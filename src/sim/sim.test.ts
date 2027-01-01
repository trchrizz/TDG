// Headless sim smoke tests — proves src/sim/ runs with zero DOM/Three.js deps
// and, since Phase 3.2, with fully injected sim bundles (no singletons).
// Run with: npm test  (node --test; Node >= 22.6 strips types natively)
import { test } from "node:test";
import assert from "node:assert";

import { createSim } from "./sim.ts";
import { createRng } from "./rng.ts";
import { buildContext, startWave } from "./context.ts";
import { placeTower, applyCritItem, addCritItems, critCapRemaining, upgradeTower, sellTower } from "./build.ts";
import { placeBuilding, upgradeBuilding, sellBuilding, buildingAt } from "./buildings.ts";
import { buildingStats, npcStats, effectiveCrit, towerStats } from "./world.ts";
import { applyStackedDot, applyFrostbiteMeter, applyHit } from "./systems/attack.ts";
import { buildSnapshot } from "./snapshot.ts";
import { createStats, recordDamage } from "./stats.ts";
import { ENEMY_DEFS, CAMPFIRE_LAYOUT, FROST_RULES, SOFT_STATUS_RULES, NPC_DEFS, DOT_RULES, elementMultiplier, type Element, type RouteName, type DotKind } from "../data/types.ts";
import { enemyWaveDefense } from "../data/scaling.ts";

const DT = 1 / 60;
// Fixed seed for all test contexts: the seed-driven flora scatter must not
// drop obstacles onto the tiles the tests build on. Verified free with this
// seed for every build tile used below: (5,5), (6,5), (7,5), (9,5), (12,12).
const TEST_SEED = 12;
// 600 frames at DT = 1/60 → 10 simulated seconds.
const FRAMES = 600;

test("init map, place one tower, tick 600 frames", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 20, seed: TEST_SEED });

  // Cannon beside the row-6 corridor so enemies walk through its range.
  const res = placeTower(sim, ctx, 5, 5, "cannon");
  assert.equal(res.ok, true, `placement failed: ${res.reason}`);
  const tower = res.entity!;
  // Armor (grunt defense 5) would cut the stock 12 dmg to 7 — no kill within
  // 600 frames. This smoke test proves the kill pipeline, not balance: raise
  // the damage so 30 − 5 = 25 one-shots a wave-1 grunt again.
  tower.get(sim.comps.Tower).damage = 30;
  assert.ok(ctx.gold < 500, "tower cost was deducted from gold");
  const goldAfterBuild = ctx.gold;

  startWave(ctx);
  assert.equal(ctx.waveActive, true, "wave should be active after startWave");

  let sawEnemy = false;
  let sawTargeting = false;
  let sawProjectile = false;
  let sawKill = false;

  for (let frame = 0; frame < FRAMES; frame++) {
    sim.world.step(DT, ctx);

    for (const e of sim.world.query(sim.comps.Enemy, sim.comps.Position, sim.comps.Health)) {
      const p = e.get(sim.comps.Position);
      const hp = e.get(sim.comps.Health);
      assert.ok(Number.isFinite(p.x) && Number.isFinite(p.y), `NaN enemy position on frame ${frame}`);
      assert.ok(hp.current <= hp.max, "enemy HP above max");
      sawEnemy = true;
    }
    if (tower.get(sim.comps.Tower).targetId != null) sawTargeting = true;
    if (sim.world.query(sim.comps.Projectile).length > 0) sawProjectile = true;
    // Kill rewards are the only source of gold gain in the sim (cleanup.ts).
    // deathEvents accumulates here (buildSnapshot is never called, so nothing
    // splices it) and proves a kill directly — a future wave-clear bonus would
    // also raise gold without a single kill, which the gold check alone could
    // not tell apart.
    if (ctx.deathEvents.length > 0) sawKill = true;
  }

  assert.ok(sawEnemy, "no enemies spawned during the wave");
  assert.ok(sawTargeting, "tower never acquired a target");
  assert.ok(sawProjectile, "tower never fired a projectile");
  assert.ok(sawKill, "tower never killed an enemy");
  assert.ok(ctx.gold > goldAfterBuild, "kill rewards were paid");
});

test("world.clear bumps generation and recycles entity IDs", () => {
  const sim = createSim();
  const genBefore = sim.world.generation;
  sim.world.clear();
  assert.ok(sim.world.generation > genBefore, "clear() must bump generation");
  // IDs restart at 1 after a reset — render-side bookkeeping keys off the
  // generation counter so stale per-ID state never leaks across a restart.
  const ctx = buildContext("plain-01", { gold: 500, lives: 20, seed: TEST_SEED });
  const res = placeTower(sim, ctx, 5, 5, "cannon");
  assert.equal(res.ok, true);
  assert.ok(res.entity!.id < 10, "entity IDs should restart low after clear");
});

test("buildSnapshot exposes render-readable state without world access", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 20, seed: TEST_SEED });
  const res = placeTower(sim, ctx, 5, 5, "cannon");
  assert.equal(res.ok, true);
  startWave(ctx);
  for (let frame = 0; frame < 120; frame++) {
    sim.world.step(DT, ctx);
    const snap = buildSnapshot(sim, ctx);
    assert.equal(snap.generation, sim.world.generation);
    assert.ok(snap.towers.length >= 1, "snapshot must include placed towers");
    for (const t of snap.towers) {
      assert.ok(Number.isFinite(t.x) && Number.isFinite(t.z), "tower position finite");
      assert.ok(t.targetX == null || Number.isFinite(t.targetX), "target resolved or null");
    }
    for (const e of snap.enemies) {
      assert.ok(Number.isFinite(e.x) && Number.isFinite(e.z), "enemy position finite");
      assert.ok(e.hp <= e.hpMax, "enemy hp within bounds");
    }
  }
  assert.ok(buildSnapshot(sim, ctx).enemies.length > 0 || ctx.lives < 20, "wave should have progressed");
});

test("two sims run independently (singleton decoupling proof)", () => {
  const simA = createSim();
  const simB = createSim();
  const ctxA = buildContext("plain-01", { gold: 500, lives: 20, seed: TEST_SEED });
  const ctxB = buildContext("plain-01", { gold: 500, lives: 20, seed: TEST_SEED });

  const resA = placeTower(simA, ctxA, 5, 5, "cannon");
  assert.equal(resA.ok, true);
  startWave(ctxA);

  // Step only sim A for a while; sim B must stay completely untouched.
  for (let frame = 0; frame < 120; frame++) simA.world.step(DT, ctxA);

  assert.ok(simA.world.query(simA.comps.Enemy).length > 0, "sim A should have enemies");
  assert.equal(simB.world.query(simB.comps.Enemy).length, 0, "sim B must not see sim A's enemies");
  assert.equal(simB.world.query(simB.comps.Tower).length, 0, "sim B must not see sim A's towers");
  assert.equal(ctxB.lives, 20, "sim B context untouched");
  assert.equal(ctxB.gold, 500, "sim B gold untouched");
});

test("seeded rng: same seed -> identical stream, different seeds diverge", () => {
  const a = createRng(42);
  const b = createRng(42);
  for (let i = 0; i < 100; i++) {
    assert.equal(a.next(), b.next(), "same seed must produce identical streams");
  }
  assert.notEqual(createRng(1).next(), createRng(2).next(), "different seeds diverge");
  assert.ok(a.state !== 42, "state advances as the stream is consumed");
});

test("rng resume: restoring saved state continues the exact same stream", () => {
  const a = createRng(7);
  for (let i = 0; i < 37; i++) a.next(); // simulate some gameplay consuming draws
  const savedState = a.state;

  const resumed = createRng(7, savedState); // e.g. after loading a run save
  for (let i = 0; i < 50; i++) {
    assert.equal(a.next(), resumed.next(), "resumed stream must match the original");
  }
});

// --- Buildings & NPCs (rev8) ------------------------------------------------

/**
 * Manueller Enemy-Spawn (waveSpawner.spawnEnemy ist nicht exportiert) — gibt
 * den Tests deterministische Kontrolle über Route, HP und Anzahl.
 */
function spawnTestEnemy(
  sim: ReturnType<typeof createSim>,
  ctx: ReturnType<typeof buildContext>,
  defId: string,
  route: RouteName = "mid",
  hpOverride?: number,
  speedOverride?: number
): any {
  const { Enemy, Position, Health, Velocity, Movable } = sim.comps;
  const def = ENEMY_DEFS[defId];
  const startIdx = ctx.map.routes![route][0];
  const e = sim.world.createEntity();
  e.add(Position, { x: ctx.tileCenterX[startIdx], y: ctx.tileCenterY[startIdx] });
  e.add(Velocity, { dx: 0, dy: 0 });
  const hp = hpOverride ?? def.health;
  e.add(Health, { current: hp, max: hp });
  e.add(Movable, null);
  e.add(Enemy, {
    defId,
    route,
    waypointIndex: 0,
    reward: def.reward,
    damage: def.damage,
    // From the def (tank carries 0.5) — a hardcoded 0 would silently mask
    // statusResistance scaling in tests (see Frost-baseline, FrostPlan.md).
    // Required on EnemyDef since Step 8 — no `?? 0` fallback needed.
    statusResistance: def.statusResistance,
    // Flat armor from the def. Wave scaling is a spawner concern — fixtures
    // use the base value (same as HP/speed below), so armor tests measure the
    // mechanic, not the ramp.
    defense: def.defense,
    // From the def (runner 0.25 / tank 0.5 / boss 0.75) — frost.ts rolls
    // against it on the freeze trigger (FrostPlan v2, Step 10 test 6).
    immuneChance: def.immuneChance,
    // Same passthroughs as waveSpawner (beforeScaling Step 3) so headless
    // fixtures match the real spawner.
    element: def.element ?? "physical",
    statusImmunities: def.statusImmunities,
    speed: speedOverride ?? def.speed * 0.5,
    engagedNpcId: null,
    meleeTimer: 0,
    meleeSeq: 0,
    hitSeq: 0,
    hitElement: 0,
    hitCrit: 0,
    hitEffectiveness: 0,
  });
  return e;
}

function step(sim: any, ctx: any, frames: number) {
  for (let i = 0; i < frames; i++) sim.world.step(DT, ctx);
}

// --- StatusNormalizationPlan.md Phase 4 readers -----------------------------
// DoT state lives in the unified `Dots` component (parallel arrays per kind).
// These readers report the LEGACY view (kind / damagePerSecond / remaining /
// sources) so the assertions below stay readable and shape-agnostic.
function dotEntry(e: any, comps: any, kind: string) {
  if (!e.has(comps.Dots)) return null;
  const dots = e.get(comps.Dots);
  for (let i = 0; i < dots.kinds.length; i++) {
    if (dots.kinds[i] === kind) {
      return {
        kind,
        damagePerSecond: dots.dps[i],
        remaining: dots.remaining[i],
        sources: dots.sources[i],
      };
    }
  }
  return null;
}

/** Burn entry view (null when the enemy carries no burn). */
function burnView(e: any, comps: any) {
  return dotEntry(e, comps, "burn");
}

/** Frostbite dps straight from `Dots` — `Freeze` keeps only meter + timers now. */
function frostbiteDps(e: any, comps: any): number {
  return dotEntry(e, comps, "frostbite")?.damagePerSecond ?? 0;
}

test("tier stats: buildingStats/npcStats resolve multipliers explicitly", () => {
  assert.equal(buildingStats("guard", 0).garrisonSize, 1);
  assert.equal(buildingStats("guard", 0).maxEngaged, 1);
  assert.equal(buildingStats("guard", 2).garrisonSize, 2);
  assert.equal(buildingStats("guard", 2).maxEngaged, 2);
  assert.equal(buildingStats("outpost", 2).garrisonSize, 3);

  assert.equal(npcStats("guard", 0).health, 80);
  assert.equal(npcStats("guard", 1).health, 80 * 1.4);
  assert.equal(npcStats("guard", 2).damage, 4 * 1.7);
  assert.equal(npcStats("outpost", 0).health, 45);
  assert.equal(npcStats("outpost", 1).health, 45 * 1.45);
  assert.equal(npcStats("outpost", 2).damage, 7 * 1.75);
  assert.equal(npcStats("guard", 1).attackRange, 0.6); // Keinem Multiplizierer unterworfen
});

test("guard placement rules: needs adjacent free path tile, ground only", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  // (12,12) ist Bauland, hat aber keinen Nachbar-Wegtile → invalid.
  const r1 = placeBuilding(sim, ctx, 12, 12, "guard");
  assert.equal(r1.ok, false, "guard without adjacent path must not place");
  // Wegtile selbst ist nie Platzierbar (Row-6-Korridor).
  const r2 = placeBuilding(sim, ctx, 6, 6, "guard");
  assert.equal(r2.ok, false, "path tile must not accept buildings");
  // Gerades Wegstück: (6,5) direkt nördlich der Row-6-Achse → valid.
  const r3 = placeBuilding(sim, ctx, 6, 5, "guard");
  assert.equal(r3.ok, true, `valid placement failed: ${r3.reason}`);
  assert.equal(sim.blockers.size, 1, "blocker tile must be reserved");
  assert.equal(sim.blockers.get(126), r3.entity!.id, "blocker tile = S neighbor (6,6)=126");
});

test("guard blocks enemies on a STRAIGHT segment; engage cap = 1", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  placeBuilding(sim, ctx, 6, 5, "guard");
  const guard = sim.world.query(sim.comps.Npc)[0];
  const guardPos = guard.get(sim.comps.Position);
  assert.ok(Math.abs(guardPos.x - 6.5) < 1e-6 && Math.abs(guardPos.y - 6.5) < 1e-6, "guard stands on blocker tile center");

  // 3 unverwundbare Grunts (HP-Override), damit der Guard nicht killt und der
  // Test den Bind-Zustand isoliert prüfen kann.
  const e1 = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  const e2 = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  const e3 = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);

  // 14s: Bind bei ~9.1s (6 Tiles südlich + 4 Tiles östlich), danach
  // ~5s Melee (≈30 dmg < 80 HP — Guard überlebt).
  step(sim, ctx, 840);

  const en1 = e1.get(sim.comps.Enemy);
  const p1 = e1.get(sim.comps.Position);
  assert.equal(en1.engagedNpcId, guard.id, "first enemy must bind the guard");
  // Gestoppt DIREKT vor dem Schild (Tile-Grenze x≈5.5), nicht 3 Tiles früher.
  assert.ok(p1.x > 5.2 && p1.x < 6.2, `enemy should stop right before the tile, x=${p1.x}`);
  // Engage-Cap: die anderen beiden laufen frei vorbei.
  assert.equal(e2.get(sim.comps.Enemy).engagedNpcId, null, "second enemy must not bind");
  assert.equal(e3.get(sim.comps.Enemy).engagedNpcId, null, "third enemy must not bind");
  assert.ok(e2.get(sim.comps.Position).x > 6.6, "second enemy walked past the guard");
  assert.ok(e3.get(sim.comps.Position).x > 6.6, "third enemy walked past the guard");
  // Der gebundene Feind hat den Wächter attackiert (Melee).
  assert.ok(guard.get(sim.comps.Health).current < 80, "guard took melee damage");
});

test("tower kill frees the bind: next enemy binds (no ghost-lock)", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  placeBuilding(sim, ctx, 6, 5, "guard");
  placeTower(sim, ctx, 7, 5, "cannon"); // range 2.5 deckt die Blocker-Stelle
  const e1 = spawnTestEnemy(sim, ctx, "grunt", "mid");

  // Feind 1 bindet und wird vom Cannon getötet (2 Treffer à 12 >= 20 HP).
  // cleanup purge't tote Entities pro Tick → has(Health) wird false.
  // e1Bound wird mitgelesen: ohne diese Prüfung könnte der Test fälschlich
  // grün laufen, falls der Cannon e1 schon VOR dem Bind töten sollte — dann
  // würde die Bind-Freigabe nie ausprobiert.
  let e1Dead = false;
  let e1Bound = false;
  for (let frame = 0; frame < 1200 && !e1Dead; frame++) {
    sim.world.step(DT, ctx);
    if (e1.has(sim.comps.Enemy) && e1.get(sim.comps.Enemy).engagedNpcId != null) e1Bound = true;
    if (!e1.has(sim.comps.Health) || e1.get(sim.comps.Health).current <= 0) e1Dead = true;
  }
  assert.ok(e1Bound, "enemy must bind the guard before the cannon kills it");
  assert.ok(e1Dead, "cannon must kill the bound enemy");

  // Erst NACH dem Tod einen zweiten Feind spawnen. Der Guard muss wieder
  // binden können — zählt der tote Bind-Zähler weiter (Ghost-Lock), läuft
  // dieser Feind einfach vorbei.
  const e2 = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  let bound = false;
  for (let frame = 0; frame < 1500 && !bound; frame++) {
    sim.world.step(DT, ctx);
    if (e2.get(sim.comps.Enemy).engagedNpcId != null) bound = true;
  }
  assert.ok(bound, "after the bound enemy died, the next enemy must bind (no ghost-lock)");
});

test("guard death frees the path immediately", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  placeBuilding(sim, ctx, 6, 5, "guard");
  const guard = sim.world.query(sim.comps.Npc)[0];
  const e1 = spawnTestEnemy(sim, ctx, "grunt", "mid");

  // Bis zum Bind warten.
  for (let frame = 0; frame < 720; frame++) {
    sim.world.step(DT, ctx);
    if (e1.get(sim.comps.Enemy).engagedNpcId != null) break;
  }
  assert.equal(e1.get(sim.comps.Enemy).engagedNpcId, guard.id, "enemy bound");

  // Wächter auf 1 HP setzen — der nächste Melee-Hitz (6) tötet ihn.
  guard.get(sim.comps.Health).current = 1;
  let guardDead = false;
  for (let frame = 0; frame < 180; frame++) {
    sim.world.step(DT, ctx);
    if (!guard.has(sim.comps.Health) || guard.get(sim.comps.Health).current <= 0) {
      guardDead = true;
      break;
    }
  }
  assert.ok(guardDead, "guard must die to melee");

  // Weg frei: Feind läuft weiter (x wächst über die Tile-Grenze hinaus).
  const xBefore = e1.get(sim.comps.Position).x;
  step(sim, ctx, 120);
  assert.equal(e1.get(sim.comps.Enemy).engagedNpcId, null, "bind must be released");
  assert.ok(e1.get(sim.comps.Position).x > xBefore + 0.5, "enemy walks on after guard death");
});

test("pre-wave: no double spawn at wave 1; refill only from wave 2 on", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  placeBuilding(sim, ctx, 6, 5, "guard");
  const b = buildingAt(sim, 6, 5)!;
  assert.equal(b.get(sim.comps.Building).npcIds.length, 1, "garrison spawns immediately at placement");

  startWave(ctx);
  step(sim, ctx, 5);
  assert.equal(b.get(sim.comps.Building).npcIds.length, 1, "wave 1 start must NOT double-spawn");

  // Wächter mitten in Welle 1 töten → Slot bleibt leer, bis Welle 2 startet.
  const guard = sim.world.getEntity(b.get(sim.comps.Building).npcIds[0])!;
  guard.get(sim.comps.Health).current = 0;
  step(sim, ctx, 5);
  assert.equal(b.get(sim.comps.Building).npcIds.length, 0, "dead guard filtered out mid-wave");

  // Welle zu Ende warten (alle Feinde geleakt/getötet), dann Welle 2 starten.
  let frames = 0;
  while (ctx.waveActive && frames < 8000) {
    sim.world.step(DT, ctx);
    frames++;
  }
  assert.equal(ctx.waveActive, false, "wave must end without towers");
  // Ein Tick mit waveActive=false, damit das Rising-Edge-Flag im
  // garrisonSystem sauber zurückgesetzt wird (wie im echten Spiel).
  step(sim, ctx, 2);
  startWave(ctx);
  step(sim, ctx, 3);
  assert.equal(b.get(sim.comps.Building).npcIds.length, 1, "wave 2 start refills the missing slot");
  const revived = sim.world.getEntity(b.get(sim.comps.Building).npcIds[0])!;
  assert.ok(revived && !revived.has(sim.comps.Dead), "revived guard is alive");
  assert.equal(revived.get(sim.comps.Health).current, 80, "revive spawns with full HP");
});

test("mid-wave restart: no phantom revive / double spawn before wave 1", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  placeBuilding(sim, ctx, 6, 5, "guard");
  startWave(ctx);
  step(sim, ctx, 60);

  // Mid-Wave-Restart: world.clear + frischer Context (wie main.tsx restart).
  sim.world.clear();
  const ctx2 = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  const res = placeBuilding(sim, ctx2, 6, 5, "guard");
  assert.equal(res.ok, true, `re-placing after restart failed: ${res.reason}`);
  startWave(ctx2);
  step(sim, ctx2, 5);

  const b = buildingAt(sim, 6, 5)!;
  assert.equal(b.get(sim.comps.Building).npcIds.length, 1, "no double spawn after restart");
  assert.equal(sim.blockers.size, 1, "registry holds exactly the new guard's tile");
  assert.equal(sim.blockers.get(b.get(sim.comps.Building).blockerTileIdx), b.id, "registry entry points at the new building");
});

test("upgrade revives instantly and adds the Lv3 second guard", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  placeBuilding(sim, ctx, 6, 5, "guard");
  const b = buildingAt(sim, 6, 5)!;
  const guard = sim.world.getEntity(b.get(sim.comps.Building).npcIds[0])!;

  // Wächter töten (Slot leer), dann Upgrade mitten in der "Phase".
  guard.get(sim.comps.Health).current = 0;
  step(sim, ctx, 3);
  assert.equal(b.get(sim.comps.Building).npcIds.length, 0);

  const up1 = upgradeBuilding(sim, ctx, b);
  assert.equal(up1.ok, true);
  assert.equal(b.get(sim.comps.Building).tier, 1);
  assert.equal(b.get(sim.comps.Building).npcIds.length, 1, "upgrade revives the missing slot instantly");
  const revived = sim.world.getEntity(b.get(sim.comps.Building).npcIds[0])!;
  assert.equal(revived.get(sim.comps.Health).current, npcStats("guard", 1).health, "revive uses tier-scaled max HP");

  // Zweites Upgrade → Lv3 mit 2 Wächtern auf dem Blocker-Tile.
  const up2 = upgradeBuilding(sim, ctx, b);
  assert.equal(up2.ok, true);
  assert.equal(b.get(sim.comps.Building).tier, 2);
  assert.equal(b.get(sim.comps.Building).npcIds.length, 2, "Lv3 garrison size = 2");
  // Zwei Wächter stehen diagonal versetzt (45°-Linie durch die Tile-Mitte:
  // hier Achse sülich → Komponenten ±0.16 in x UND y).
  const xs: number[] = [];
  const ys: number[] = [];
  for (const id of b.get(sim.comps.Building).npcIds) {
    const p = sim.world.getEntity(id)!.get(sim.comps.Position);
    assert.ok(Math.abs(Math.abs(p.x - 6.5) - 0.16) < 1e-6, "guard diagonal offset ±0.16 in x");
    assert.ok(Math.abs(Math.abs(p.y - 6.5) - 0.16) < 1e-6, "guard diagonal offset ±0.16 in y");
    xs.push(p.x);
    ys.push(p.y);
  }
  assert.notEqual(xs[0], xs[1], "the two guards stand side by side, not stacked");
  assert.notEqual(ys[0], ys[1], "the two guards stand side by side, not stacked");
});

test("Lv3: two enemies bind two guards; guard death rebinds; sell clears registry", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  placeBuilding(sim, ctx, 6, 5, "guard");
  const b = buildingAt(sim, 6, 5)!;
  upgradeBuilding(sim, ctx, b);
  upgradeBuilding(sim, ctx, b);
  const ids = b.get(sim.comps.Building).npcIds.slice();
  const guardA = sim.world.getEntity(ids[0])!;
  const guardB = sim.world.getEntity(ids[1])!;

  const e1 = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  const e2 = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  step(sim, ctx, 900);

  assert.equal(e1.get(sim.comps.Enemy).engagedNpcId, guardA.id, "enemy 1 binds guard A");
  assert.equal(e2.get(sim.comps.Enemy).engagedNpcId, guardB.id, "enemy 2 binds guard B");

  // Break-Hysterese: der gebundene Feind darf nicht aus eigenem Willen
  // loslassen (er steht fest, Distanz << 1.35). 2 s weitersteppen — die
  // Hysterese muss auch zum späteren Zeitpunkt halten, nicht nur direkt
  // nach dem Bind (beide Gegner melee'n weiter; Lv3-Guards mit 144 HP
  // überleben 2 s × 2 Treffer à 6 dmg locker).
  step(sim, ctx, 120);
  assert.equal(e1.get(sim.comps.Enemy).engagedNpcId, guardA.id, "bound enemy stays bound (hysteresis)");
  assert.equal(e2.get(sim.comps.Enemy).engagedNpcId, guardB.id, "bound enemy 2 stays bound (hysteresis)");

  // Wächter A töten → Feind 1 muss zu Wächter B rebinden.
  guardA.get(sim.comps.Health).current = 0;
  step(sim, ctx, 5);
  let rebindFrames = 0;
  while (e1.get(sim.comps.Enemy).engagedNpcId !== guardB.id && rebindFrames < 300) {
    sim.world.step(DT, ctx);
    rebindFrames++;
  }
  assert.equal(e1.get(sim.comps.Enemy).engagedNpcId, guardB.id, "orphaned enemy rebinds the free guard");
  // Rebind darf e2 nicht verdrängen: guardB trägt jetzt 2 von maxEngaged 2.
  assert.equal(e2.get(sim.comps.Enemy).engagedNpcId, guardB.id, "enemy 2 stays bound to guard B after the rebind");
  assert.equal(sim.blockers.size, 1, "registry survives guard death until sell");

  // Sell: Registry leer, Garnison weg.
  const sell = sellBuilding(sim, ctx, b);
  assert.equal(sell.ok, true);
  assert.equal(sim.blockers.size, 0, "sell clears the registry entry");
  assert.equal(sim.world.query(sim.comps.Npc).length, 0, "garrison removed on sell");
});

test("snapshot attacking flag holds a 0.15s window, not a 1-tick boolean", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  placeBuilding(sim, ctx, 6, 5, "guard");
  spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);

  let sawAttack = false;
  let consecutive = 0;
  let maxConsecutive = 0;
  for (let frame = 0; frame < 900; frame++) {
    sim.world.step(DT, ctx);
    const snap = buildSnapshot(sim, ctx);
    if (snap.npcs.length > 0 && snap.npcs[0].attacking) {
      sawAttack = true;
      consecutive++;
      maxConsecutive = Math.max(maxConsecutive, consecutive);
    } else {
      consecutive = 0;
    }
  }
  assert.ok(sawAttack, "guard must attack the bound enemy");
  // 0.15s Fenster bei 60fps ≈ 9 Frames; tolerance 5..14.
  assert.ok(maxConsecutive >= 5 && maxConsecutive <= 14, `attack window frames = ${maxConsecutive}`);
});

test("outpost raiders chase within leash and return home", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  const res = placeBuilding(sim, ctx, 6, 5, "outpost");
  assert.equal(res.ok, true);
  const b = buildingAt(sim, 6, 5)!;
  assert.equal(b.get(sim.comps.Building).npcIds.length, 2, "outpost garrison = 2");
  const raider = sim.world.getEntity(b.get(sim.comps.Building).npcIds[0])!;
  const raiderPos = raider.get(sim.comps.Position);
  const homeX = raider.get(sim.comps.Npc).homeX;
  const homeY = raider.get(sim.comps.Npc).homeY;
  // Slot-Offset direkt im Heimpunkt verankert.
  assert.ok(Math.abs(raiderPos.x - homeX) < 1e-6 && Math.abs(raiderPos.y - homeY) < 1e-6);

  const enemy = spawnTestEnemy(sim, ctx, "grunt", "mid");
  // 12s: Feind marschiert bis in die Leash-Zone, Raider schlägt 3x.
  // (Der Raider TÖTET ihn ggf. — Distanz deshalb pro Frame mitlesen.)
  let minDistToHome = Infinity;
  let maxChase = 0;
  for (let frame = 0; frame < 720; frame++) {
    sim.world.step(DT, ctx);
    if (enemy.has(sim.comps.Position)) {
      const ep = enemy.get(sim.comps.Position);
      minDistToHome = Math.min(minDistToHome, Math.hypot(ep.x - homeX, ep.y - homeY));
    }
    // Der Raider kehrt nach dem Kill schnell zurück — die max. Verfolgungs-
    // distanz über die ganze Zeit messen, nicht den Endzustand.
    maxChase = Math.max(maxChase, Math.hypot(raiderPos.x - homeX, raiderPos.y - homeY));
  }

  assert.ok(
    minDistToHome < npcStats("outpost", 0).leashRange,
    `enemy entered the leash radius (minDist=${minDistToHome.toFixed(2)})`
  );
  assert.ok(maxChase > 0.3, `raider left home to chase (maxDist=${maxChase.toFixed(2)})`);
  // Raider-Schaden (7/Schlag) hat den 20-HP-Grunt-getötet oder beschädigt.
  const enemyDamaged =
    !enemy.has(sim.comps.Health) || enemy.get(sim.comps.Health).current < ENEMY_DEFS.grunt.health;
  assert.ok(enemyDamaged, "raider damaged the enemy");

  // Feind restlos entfernen → Raider kehrt zum (versetzten) Heimpunkt zurück.
  if (enemy.has(sim.comps.Health)) enemy.get(sim.comps.Health).current = 0;
  step(sim, ctx, 240);
  assert.ok(
    Math.hypot(raiderPos.x - homeX, raiderPos.y - homeY) < 0.05,
    "raider returns to its home slot"
  );
});

test("context carries seed and resumable rngState", () => {
  const ctx = buildContext("plain-01", { gold: 500, seed: 99 });
  ctx.rng.next();
  ctx.rng.next();
  const resumed = buildContext("plain-01", { gold: 500, seed: 99, rngState: ctx.rng.state });
  assert.equal(resumed.seed, 99);
  for (let i = 0; i < 20; i++) {
    assert.equal(ctx.rng.next(), resumed.rng.next(), "context rng resumes identically");
  }
});
test("applyCritItem stacks bonuses and enforces the caps (rev9)", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 20, seed: TEST_SEED });
  const tower = placeTower(sim, ctx, 5, 5, "cannon").entity!;
  const t = tower.get(sim.comps.Tower);
  const eff = () => effectiveCrit(t.defId, t.critBonusChance, t.critBonusBoost);

  // Empty inventory -> rejected, nothing consumed.
  assert.equal(applyCritItem(sim, ctx, tower, "critChip").reason, "no-items");

  // Chance items: cannon base 3% + 10 × 10% snaps onto exactly 100%; an
  // 11th is rejected as capped (and NOT consumed).
  addCritItems(ctx, "critChip", 11);
  for (let i = 0; i < 10; i++) {
    assert.equal(applyCritItem(sim, ctx, tower, "critChip").ok, true, `apply ${i}`);
  }
  assert.equal(eff().chance, 1, "chance must snap onto exactly 100%");
  assert.equal(applyCritItem(sim, ctx, tower, "critChip").reason, "capped");
  assert.equal(ctx.critItems.critChip, 1, "capped apply must not consume");

  // Boost items: bonus caps at +1.0 (cannon ×1.1 base -> ×2.1 max).
  addCritItems(ctx, "critCore", 20);
  for (let i = 0; i < 10; i++) {
    assert.equal(applyCritItem(sim, ctx, tower, "critCore").ok, true, `apply ${i}`);
  }
  assert.equal(t.critBonusBoost, 1);
  assert.ok(Math.abs(eff().boost - 2.1) < 1e-9, `boost ${eff().boost}`);
  assert.equal(applyCritItem(sim, ctx, tower, "critCore").reason, "capped");

  // Headroom helper reports both kinds fully stacked.
  const caps = critCapRemaining(sim, tower);
  assert.equal(caps.chance, 0);
  assert.equal(caps.boost, 0);
});

test("element matchup: ELEMENT_MATRIX damage + hitEffectiveness snapshot forwarding (beforeScaling Steps 4–6)", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 20, seed: TEST_SEED });
  const { Enemy, Health } = sim.comps;
  const EPS = 1e-6;

  // Wind enemy: ice is super-effective (1.3×). Ice enemy: resisted (0.7×).
  const weak = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  weak.get(Enemy).element = "wind";
  const strong = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  strong.get(Enemy).element = "ice";
  // Burn-immune enemy: the burn status must not stick (direct hit still lands).
  const immune = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  immune.get(Enemy).statusImmunities = ["burn"];

  applyHit(sim.comps, weak, 100, "ice", null, null, false, ctx);
  applyHit(sim.comps, strong, 100, "ice", null, null, false, ctx);
  applyHit(
    sim.comps,
    immune,
    50,
    "fire",
    { burn: { kind: "burn", damagePerSecond: 5, duration: 3 } },
    null,
    false,
    ctx
  );

  // Armor (grunt defense 5) subtracts AFTER the matchup: 130 − 5 / 70 − 5.
  assert.ok(
    Math.abs(weak.get(Health).current - (100000 - 125)) < EPS,
    "ice vs wind must deal 1.3× then −5 defense"
  );
  assert.ok(
    Math.abs(strong.get(Health).current - (100000 - 65)) < EPS,
    "ice vs ice must deal 0.7× then −5 defense"
  );
  assert.equal(burnView(immune, sim.comps), null, "burn immunity blocks the burn status");

  const snap = buildSnapshot(sim, ctx);
  const sWeak = snap.enemies.find((x) => x.id === weak.id);
  const sStrong = snap.enemies.find((x) => x.id === strong.id);
  assert.equal(sWeak?.hitEffectiveness, 1, "snapshot forwards the super-effective cue");
  assert.equal(sStrong?.hitEffectiveness, -1, "snapshot forwards the resisted cue");

  // Killing blow: the death event carries the SAME hitEffectiveness key and
  // the post-multiplier damage (snapshot.ts drains deathEvents into deaths).
  applyHit(sim.comps, strong, 200000, "ice", null, null, false, ctx);
  const snap2 = buildSnapshot(sim, ctx);
  const death = snap2.deaths.find((d) => d.id === strong.id);
  assert.ok(death, "killing blow logged a death event");
  assert.equal(death?.hitEffectiveness, -1);
  assert.ok(
    Math.abs((death?.damage ?? 0) - 139995) < EPS,
    "death damage is the post-multiplier, post-armor value (140000 − 5)"
  );
});

test("elemental variants (ElementWorlds §3): fire-world wave-3 spawn share end-to-end; matchup + snapshot forwarding; default world stays physical", () => {
  const sim = createSim();
  const ctx = buildContext("fire", { gold: 500, lives: 20, seed: TEST_SEED });
  const { Enemy, Health } = sim.comps;
  const EPS = 1e-6;

  // Negative wiring case: the default world never converts.
  assert.equal(buildContext("plain-01", { seed: TEST_SEED }).element, "default");

  // Wave 3 is the first wave with variants (share 0.2); start from wave 2 so
  // startWave() lands on wave 3.
  ctx.waveIndex = 2;
  startWave(ctx);

  const spawned = new Map<number, Element>();
  let fireTarget: any = null;
  for (let frame = 0; frame < 600; frame++) {
    sim.world.step(DT, ctx);
    for (const e of sim.world.query(sim.comps.Enemy, sim.comps.Position)) {
      if (spawned.has(e.id)) continue;
      spawned.set(e.id, e.get(Enemy).element);
      if (!fireTarget && e.get(Enemy).element === "fire") {
        // First fire variant — hit it immediately while it is still on the path.
        fireTarget = e;
        const hp = e.get(Health);
        hp.current = 100000;
        hp.max = 100000;
        applyHit(sim.comps, fireTarget, 100, "water", null, null, false, ctx);
        applyHit(sim.comps, fireTarget, 100, "fire", null, null, false, ctx);
        // Snapshot forwarding — the render layer reads e.element for tint + gem.
        assert.equal(
          buildSnapshot(sim, ctx).enemies.find((x) => x.id === fireTarget.id)?.element,
          "fire"
        );
      }
    }
  }

  // End-to-end share for seed 12: 7 of the 17 wave-3 spawns convert to fire.
  const elements = [...spawned.values()];
  assert.equal(elements.length, 17, "wave 3 spawns 17 enemies");
  assert.equal(elements.filter((el) => el === "fire").length, 7, "7 fire variants (seed 12)");
  assert.ok(fireTarget, "a fire variant spawned");

  // Matchup on the converted enemy. Defense is wave-scaled by waveSpawner
  // (grunt 5 → round(5 × 1.10) = 6 at wave 3) and subtracted AFTER the
  // matrix. The matrix is directional (cycle water → fire → ice → …): water
  // is strong vs fire (1.3×), fire resists fire (0.7×); ice vs fire is
  // neutral. So: water → ceil(100 × 1.3 − 6) = 124, fire → ceil(100 × 0.7 − 6) = 64.
  assert.equal(fireTarget.get(Enemy).defense, 6, "wave-3 grunt defense is wave-scaled (5 → 6)");
  assert.ok(
    Math.abs(fireTarget.get(Health).current - (100000 - 124 - 64)) < EPS,
    "fire variant took 124 (water 1.3×) + 64 (fire 0.7×), each minus 6 defense"
  );
  assert.equal(fireTarget.get(Enemy).hitEffectiveness, -1, "last hit (fire vs fire) reads as resisted");
});

test("armor (defense): flat subtraction on every direct hit — DoT exempt, min 1, rounds up", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  const { Enemy, Health } = sim.comps;

  // Grunt defense 5 — flat subtraction AFTER the element matchup.
  const e = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  applyHit(sim.comps, e, 100, "physical", null, null, false, ctx);
  assert.equal(e.get(Health).current, 100000 - 95, "100 physical − 5 defense = 95");

  // Matchup first, then armor: ice vs ice = 0.7×, then −5.
  const e2 = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  e2.get(Enemy).element = "ice";
  applyHit(sim.comps, e2, 100, "ice", null, null, false, ctx);
  assert.equal(e2.get(Health).current, 100000 - 65, "0.7× matchup then −5 defense");

  // Floor: a hit the armor fully absorbs (5 − 5 = 0) still lands as exactly 1.
  const e3 = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  applyHit(sim.comps, e3, 5, "physical", null, null, false, ctx);
  assert.equal(e3.get(Health).current, 100000 - 1, "armor floor: minimum 1 damage");

  // Fractional remainder rounds UP (5.5 − 5 = 0.5 → 1).
  const e4 = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  applyHit(sim.comps, e4, 5.5, "physical", null, null, false, ctx);
  assert.equal(e4.get(Health).current, 100000 - 1, "0.5 remainder rounds up to 1");

  // DoT exempt: burn ticks bypass applyHit entirely — defense does not apply.
  const e5 = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  applyStackedDot(sim.comps, e5, "burn", 5, 10, 7, ctx); // grunt immuneChance 0 → lands
  const before = e5.get(Health).current;
  step(sim, ctx, 60); // 1.0 s → exactly 5 damage if defense is ignored
  assert.ok(Math.abs(before - e5.get(Health).current - 5) < 1e-6, "burn tick ignores defense");
});

test("armor wave scaling: enemyWaveDefense ramps +5%/wave, rounded", () => {
  assert.equal(enemyWaveDefense(10, 1), 10);
  assert.equal(enemyWaveDefense(50, 1), 50);
  assert.equal(enemyWaveDefense(10, 3), 11); // 10 × 1.10
  assert.equal(enemyWaveDefense(10, 10), 15); // 10 × 1.45
  assert.equal(enemyWaveDefense(10, 20), 20); // 10 × 1.95 = 19.5 → 20
  assert.equal(enemyWaveDefense(50, 20), 98); // 50 × 1.95 = 97.5 → 98
  assert.equal(enemyWaveDefense(25, 5), 30); // 25 × 1.20
});

test("crit hits flow through projectiles and surface as snapshot hitCrit (rev9)", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 20, seed: TEST_SEED });
  const tower = placeTower(sim, ctx, 5, 5, "cannon").entity!;
  // Force 100% crit chance (bypassing item caps — the sim rolls every shot).
  tower.get(sim.comps.Tower).critBonusChance = 1;
  // Low base damage: full-crit hits must NOT one-shot wave-1 enemies, or the
  // killed entity is despawned inside the same step and hitCrit is never
  // observable in a post-step snapshot.
  tower.get(sim.comps.Tower).damage = 1;

  startWave(ctx);
  let sawCrit = false;
  let sawNormal = false;
  for (let frame = 0; frame < FRAMES && !sawCrit; frame++) {
    sim.world.step(DT, ctx);
    for (const en of buildSnapshot(sim, ctx).enemies) {
      if (en.hitCrit === 1) sawCrit = true;
      else if (en.hitSeq > 0) sawNormal = true;
    }
  }
  assert.ok(sawCrit, "no crit-marked enemy hit during the wave");
  // Sanity: crit-flag never replaces the hitSeq attribution channel.
  void sawNormal;
});

test("killing direct hit logs a snapshot death event (rev9b)", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 20, seed: TEST_SEED });
  const tower = placeTower(sim, ctx, 5, 5, "cannon").entity!;
  // Armor math (grunt defense 5): 30 − 5 = 25 one-shots a wave-1 grunt —
  // the stock 12 dmg would only deal 7 and never kill within FRAMES.
  tower.get(sim.comps.Tower).damage = 30;
  startWave(ctx);
  let deathCount = 0;
  for (let frame = 0; frame < FRAMES; frame++) {
    sim.world.step(DT, ctx);
    const snap = buildSnapshot(sim, ctx);
    for (const d of snap.deaths) {
      assert.ok(Number.isFinite(d.x) && Number.isFinite(d.z), "death position finite");
      assert.ok(d.damage > 0, "death event carries the killing damage");
      assert.ok(
        d.crit === 0 || d.crit === 1,
        "death crit flag is numeric 0/1 (Step 8 unification with hitCrit)"
      );
      // The killed entity must already be gone — that is exactly why the
      // render needs this event instead of a hitSeq diff. Matched by entity
      // ID (unique per run), not defId+x: two living same-type enemies could
      // share an x coordinate and false-fail a position match.
      assert.ok(!snap.enemies.some((en) => en.id === d.id), "corpse still in snapshot");
      deathCount++;
    }
  }
  assert.ok(deathCount >= 1, "cannon should have killed at least one enemy in 600 frames");
});

// --- Campfire (Plan v2) ------------------------------------------------------

test("campfire: throwers spawn on CAMPFIRE_LAYOUT slots; upgrades add throwers", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  const res = placeBuilding(sim, ctx, 6, 5, "campfire");
  assert.equal(res.ok, true, `campfire placement failed: ${res.reason}`);
  const b = buildingAt(sim, 6, 5)!;
  const slotPos = (i: number) => {
    const a = CAMPFIRE_LAYOUT.slotAngles[i];
    return {
      x: 6.5 + Math.sin(a) * CAMPFIRE_LAYOUT.slotR,
      y: 5.5 + Math.cos(a) * CAMPFIRE_LAYOUT.slotR,
    };
  };
  const assertSlot = (npcId: number, slot: number) => {
    const p = sim.world.getEntity(npcId)!.get(sim.comps.Position);
    const s = slotPos(slot);
    assert.ok(
      Math.abs(p.x - s.x) < 1e-9 && Math.abs(p.y - s.y) < 1e-9,
      `slot ${slot} at angle/r=${CAMPFIRE_LAYOUT.slotR}`
    );
  };

  const ids = b.get(sim.comps.Building).npcIds as number[];
  assert.equal(ids.length, 1, "Lv1: 1 thrower");
  assertSlot(ids[0], 0);
  assert.equal(upgradeBuilding(sim, ctx, b).ok, true);
  assert.equal(b.get(sim.comps.Building).npcIds.length, 2, "Lv2: 2 throwers");
  assertSlot(b.get(sim.comps.Building).npcIds[1], 1);
  assert.equal(upgradeBuilding(sim, ctx, b).ok, true);
  assert.equal(b.get(sim.comps.Building).npcIds.length, 3, "Lv3: 3 throwers");
  assertSlot(b.get(sim.comps.Building).npcIds[2], 2);
});

test("campfire: throw winds up 0.15 s, then lands direct damage + burn (1 source)", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  placeBuilding(sim, ctx, 6, 5, "campfire");
  const e = spawnTestEnemy(sim, ctx, "grunt", "mid", 500);
  const ep = e.get(sim.comps.Position);
  ep.x = 6.5;
  ep.y = 6.5; // direkt unter dem Campfire auf der Straße (row 6)
  e.get(sim.comps.Enemy).waypointIndex = 2; // läuft ostwärts entlang row 6

  // Vor Ende des Windups (0.15 s) darf nichts gelandet sein.
  step(sim, ctx, 5);
  assert.equal(e.get(sim.comps.Health).current, 500, "no hit before windup ends");

  step(sim, ctx, 45);
  const st = burnView(e, sim.comps);
  assert.ok(st, "burn status after windup + flight");
  assert.equal(st!.kind, "burn");
  assert.equal(st!.damagePerSecond, 2, "Lv1 burn = 2 dps × 1.0");
  assert.equal(st!.sources!.filter((s: number) => s !== 0).length, 1, "exactly one source");
  const hp = e.get(sim.comps.Health).current;
  // Direkttreffer (6, ggf. Crit 6.6) trifft aufgrunt defense 5 → 6 − 5 = 1
  // (Crit: 6.6 − 5 = 1.6 → round-up 2); Burn-Ticks ~1.2 bei 2 dps (fire vs
  // physical = 1.0×). Armor gilt NUR für Direkttreffer — die DoT-Ticks
  // laufen ungemindert.
  assert.ok(hp <= 498 && hp >= 496, `hp after hit + burn ticks: ${hp}`);
});

test("campfire burn: 1 source stays 1x; 3 sources stack to 3x (cap)", () => {
  // Ein-Lv1-Campfire (1 Werfer), 6 Volleys à 1.6 s: derselbe Source stapelt nie.
  const sim1 = createSim();
  const ctx1 = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  placeBuilding(sim1, ctx1, 6, 5, "campfire");
  // Der 100000-HP-Grunt melee't den Lv1-Werfer (55 HP) 9 s lang mit
  // 6 dmg / 1.0 s ≈ 54 dmg — nur 1 HP Restmargin ohne Crit. current UND
  // max hochsetzen (wie im Aggro-Test), damit kein Seed-Shift / Crit / eine
  // spätere Lv1-Wärme-Heilung (rechnet Math.min(max, ...)) den Werfer
  // vor dem Ende der Messung killt.
  const thrower1 = sim1.world
    .getEntity(buildingAt(sim1, 6, 5)!.get(sim1.comps.Building).npcIds[0])!;
  thrower1.get(sim1.comps.Health).current = 100000;
  thrower1.get(sim1.comps.Health).max = 100000;
  const e1 = spawnTestEnemy(sim1, ctx1, "grunt", "mid", 100000, 0.2);
  e1.get(sim1.comps.Position).x = 6.5;
  e1.get(sim1.comps.Position).y = 6.5;
  e1.get(sim1.comps.Enemy).waypointIndex = 2;
  step(sim1, ctx1, 60 * 9);
  const b1 = burnView(e1, sim1.comps);
  assert.ok(b1, "burn applied");
  assert.equal(b1!.sources!.filter((s: number) => s !== 0).length, 1, "one source only");
  assert.equal(b1!.damagePerSecond, 2, "same source repeated: DPS stays 1x");

  // Zwei Lv3-Campfires (6 Werfer) auf einen Gegner: Cap bei 3 Sources.
  const sim2 = createSim();
  const ctx2 = buildContext("plain-01", { gold: 2000, lives: 50, seed: TEST_SEED });
  for (const col of [6, 9]) {
    assert.equal(placeBuilding(sim2, ctx2, col, 5, "campfire").ok, true, `campfire at (${col},5)`);
    const b = buildingAt(sim2, col, 5)!;
    upgradeBuilding(sim2, ctx2, b);
    upgradeBuilding(sim2, ctx2, b);
    assert.equal(b.get(sim2.comps.Building).npcIds.length, 3);
  }
  const e2 = spawnTestEnemy(sim2, ctx2, "grunt", "mid", 100000, 0.2);
  e2.get(sim2.comps.Position).x = 7.6; // zwischen beiden Feuern, in deren Reichweite
  e2.get(sim2.comps.Position).y = 6.5;
  e2.get(sim2.comps.Enemy).waypointIndex = 2;
  step(sim2, ctx2, 90);
  const st2 = burnView(e2, sim2.comps);
  assert.ok(st2, "burn applied");
  assert.equal(st2!.sources!.filter((s: number) => s !== 0).length, 3, "cap: 3 sources");
  assert.equal(st2!.damagePerSecond, 10.5, "3 × 3.5 dps (Lv3 burn 2 × 1.75)");
});

test("campfire: 4.2 runner gets hit by 6.5 throw (lead + homing)", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  placeBuilding(sim, ctx, 6, 5, "campfire");
  const e = spawnTestEnemy(sim, ctx, "runner", "mid", 1000, 4.2);
  e.get(sim.comps.Position).x = 5.5; // knapp in Reichweite, läuft mit voller Speed ostwärts
  e.get(sim.comps.Position).y = 6.5;
  e.get(sim.comps.Enemy).waypointIndex = 2;

  let burned = false;
  for (let f = 0; f < 180 && !burned; f++) {
    sim.world.step(DT, ctx);
    if (!e.has(sim.comps.Dead) && burnView(e, sim.comps)?.kind === "burn") {
      burned = true;
    }
  }
  assert.ok(burned, "runner (4.2) must be hit by the throw (6.5 + lead/homing)");
});

test("campfire: overkill protection sends only one volley at 1-HP enemy", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  placeBuilding(sim, ctx, 6, 5, "campfire");
  const b = buildingAt(sim, 6, 5)!;
  upgradeBuilding(sim, ctx, b);
  upgradeBuilding(sim, ctx, b); // Lv3 = 3 Werfer
  assert.equal(b.get(sim.comps.Building).npcIds.length, 3);

  const A = spawnTestEnemy(sim, ctx, "grunt", "mid", 1); // fast tot
  const B = spawnTestEnemy(sim, ctx, "grunt", "mid", 500);
  A.get(sim.comps.Position).x = 6.5;
  A.get(sim.comps.Position).y = 6.5;
  A.get(sim.comps.Enemy).waypointIndex = 2;
  B.get(sim.comps.Position).x = 8.0;
  B.get(sim.comps.Position).y = 6.5;
  B.get(sim.comps.Enemy).waypointIndex = 2;

  // Frame fuer Frame mitzaehlen, wie viele Projektile A zielen.
  const seen = new Set<number>();
  let volleysAtA = 0;
  for (let f = 0; f < 60; f++) {
    sim.world.step(DT, ctx);
    for (const p of sim.world.query(sim.comps.Projectile)) {
      const pr = p.get(sim.comps.Projectile);
      if (pr.targetId === A.id && !seen.has(p.id)) {
        seen.add(p.id);
        volleysAtA++;
      }
    }
  }
  assert.equal(volleysAtA, 1, "only one throw reserves the 1-HP enemy");
  assert.ok(!sim.world.getEntity(A.id) || A.has(sim.comps.Dead), "the 1-HP enemy dies to the single volley");
  assert.ok(B.get(sim.comps.Health).current < 500, "the other throwers hit the healthy enemy");
});

test("campfire: throw/warmth range grows with tier (1.5 / 2.2 / 3.0)", () => {
  // Data-Plumbing: npcStats löst attackRangeTiers nach Gebäude-Tier auf.
  assert.equal(npcStats("campfire", 0).attackRange, 1.5);
  assert.equal(npcStats("campfire", 1).attackRange, 2.2);
  assert.equal(npcStats("campfire", 2).attackRange, 3.0);
  // Andere NPCs haben keine Tier-Range (flacher Fallback).
  assert.equal(npcStats("guard", 2).attackRange, 0.6);
  assert.equal(npcStats("outpost", 2).attackRange, 0.9);
});

test("campfire warmth aura: Lv1 none, Lv2 heals in radius only, Lv3 revives at 60% HP", () => {
  // Lv1: kein Heil (healPctPerSec[0] = 0, reviveAfter[0] = null).
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  placeBuilding(sim, ctx, 6, 5, "campfire");
  const b = buildingAt(sim, 6, 5)!;
  const h1 = sim.world.getEntity(b.get(sim.comps.Building).npcIds[0])!.get(sim.comps.Health);
  h1.current = h1.max - 10;
  step(sim, ctx, 60);
  assert.equal(h1.current, h1.max - 10, "Lv1 aura does not heal");

  // Lv2: heilt im Radius (3 %/s), Guard außerhalb (9,5) bleibt unberührt.
  upgradeBuilding(sim, ctx, b);
  assert.equal(placeBuilding(sim, ctx, 9, 5, "guard").ok, true);
  const g = buildingAt(sim, 9, 5)!;
  const th = sim.world.getEntity(b.get(sim.comps.Building).npcIds[0])!.get(sim.comps.Health);
  const gh = sim.world.getEntity(g.get(sim.comps.Building).npcIds[0])!.get(sim.comps.Health);
  th.current = th.max - 10;
  gh.current = gh.max - 10;
  step(sim, ctx, 60);
  assert.ok(
    th.current > th.max - 10 && th.current <= th.max - 10 + th.max * 0.03 + 1e-6,
    `thrower healed ~3%/s: ${th.current}`
  );
  assert.equal(gh.current, gh.max - 10, "guard outside radius is not healed");

  // Lv3: getöteter Werfer steht nach 5 s (300 Frames) mit 60 % HP auf.
  upgradeBuilding(sim, ctx, b);
  const victim = sim.world.getEntity(b.get(sim.comps.Building).npcIds[0])!;
  victim.get(sim.comps.Health).current = 0;
  step(sim, ctx, 1); // cleanup purgt den Leichnam
  step(sim, ctx, 310); // 5 s Revive-Fenster (+ Puffer: der Timer erreicht 5.0
  //   erst bei Frame 301 wegen 1/60-Float-Akkumulation)
  const idsAfter = b.get(sim.comps.Building).npcIds as number[];
  assert.equal(idsAfter.length, 3, "slot refilled by warmth revive");
  const revived = sim.world.getEntity(idsAfter[2])!.get(sim.comps.Health);
  // Revive spawnpt bei 60 %; die restlichen ~9 Frames des Schritts heilen mit
  // Lv3-Aura (4 %/s → max ~60.1 HP). Toleranz: [60 %, 62 %) statt exakt 60 %.
  assert.ok(
    revived.current >= revived.max * 0.6 && revived.current < revived.max * 0.62,
    `revived at ~60% HP (aura drift tolerated): ${revived.current}`
  );
});

// --- Retaliation-Aggro (todo.md: "outpost members need to get damage") -----
// Ein NPC-Schaden (Raider-Meelee oder Campfire-Ember) bindet den getroffenen
// Feind an GENAU diesen NPC — der Feind verlässt seinen Weg nie (kein
// Approach, kein Rückwärtslaufen), schlägt aber zurück. Guards aggren
// bewusst NICHT (Registry-Flow + Engage-Cap; siehe "engage cap = 1"-Test).

test("aggro: Raider-Treffer bindet den Grunt — er steht, melee't zurück, bleibt am Weg", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  assert.equal(placeBuilding(sim, ctx, 6, 5, "outpost").ok, true);

  const e = spawnTestEnemy(sim, ctx, "grunt", "mid");
  // Grunt marschiert row 6 ostwärts in die Leash-Zone; der Raider schlägt ihn
  // aus attackRange 0.9 (≤ 1.3) → Bind im Treffer-Tick.
  let boundFrame = -1;
  for (let f = 0; f < 1800 && boundFrame < 0; f++) {
    sim.world.step(DT, ctx);
    if (e.has(sim.comps.Dead)) break;
    if (e.get(sim.comps.Enemy).engagedNpcId != null) boundFrame = f;
  }
  assert.ok(boundFrame >= 0, "grunt binds a raider after the first hit");
  const boundRaider = sim.world.getEntity(e.get(sim.comps.Enemy).engagedNpcId)!;
  assert.equal(boundRaider.get(sim.comps.Npc).mode, "attacker", "bound to a raider, not a guard");

  // Gebunden = eingefroren: exakt dieselbe Weg-Position über 30 Frames —
  // kein Approach zum NPC, kein Rückwärtslaufen (movement.ts friert ein).
  const px = e.get(sim.comps.Position).x;
  const py = e.get(sim.comps.Position).y;
  step(sim, ctx, 30);
  assert.ok(
    Math.abs(e.get(sim.comps.Position).x - px) < 1e-9 &&
      Math.abs(e.get(sim.comps.Position).y - py) < 1e-9,
    "bound enemy holds its exact path position"
  );

  // Rückenschlag: Grunt-Meelee (6 dmg / 1.0 s) trifft den Raider — der erste
  // Schlag sitzt im Bind-Tick selbst (npcCombat läuft vor blockerCombat).
  const rh = boundRaider.get(sim.comps.Health);
  assert.ok(rh.current < rh.max, `raider took retaliation damage (${rh.current}/${rh.max})`);
});

test("aggro: ember bindet; zwei Grunts melee'n denselben Werfer; sein Tod befreit sie", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  assert.equal(placeBuilding(sim, ctx, 6, 5, "campfire").ok, true); // Lv1 = 1 Werfer
  const b = buildingAt(sim, 6, 5)!;
  const thrower = sim.world.getEntity(b.get(sim.comps.Building).npcIds[0])!;
  // Der Werfer muss die Messung überleben (2 Grunts × 6 dmg/s) — HP rauf.
  // current UND max: eine Lv1-Wärme-Heilung rechnet Math.min(max, ...),
  // würde den Werfer sonst auf 55 zurückschneiden und er stirbt mid-test.
  const th = thrower.get(sim.comps.Health);
  th.current = 100000;
  th.max = 100000;

  // e1 steht in Reichweite und wird zuerst geworfen (bindet + friert ein).
  // e2 kriecht langsam von Westen nach und wird irgendwann NäHER als der
  // freezende e1 → Zielwechsel → auch e2 wird geworfen. Beide binden am
  // SELBEN Werfer — Retaliation-Aggro hat keinen Cap pro NPC.
  const e1 = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000, 0.2);
  const e2 = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000, 0.5);
  e1.get(sim.comps.Position).x = 6.2;
  e1.get(sim.comps.Position).y = 6.5;
  e1.get(sim.comps.Enemy).waypointIndex = 2;
  e2.get(sim.comps.Position).x = 4.5;
  e2.get(sim.comps.Position).y = 6.5;
  e2.get(sim.comps.Enemy).waypointIndex = 2;

  let bothBound = false;
  for (let f = 0; f < 900 && !bothBound; f++) {
    sim.world.step(DT, ctx);
    bothBound =
      e1.get(sim.comps.Enemy).engagedNpcId === thrower.id &&
      e2.get(sim.comps.Enemy).engagedNpcId === thrower.id;
  }
  assert.ok(bothBound, "both grunts bind the same thrower (no per-NPC cap on aggro)");

  // Melee beider Feinde (je 6 dmg / 1.0 s) trifft den Werfer.
  const before = th.current;
  step(sim, ctx, 120);
  assert.ok(th.current < before, `thrower took melee from both grunts (${before} → ${th.current})`);
  // Variant-B-Trigger: jeder landende Nahkampfschlag zählt meleeSeq hoch —
  // der Renderer diffed die Sequenz pro Angreifer (Ausfall + Slash-FX).
  assert.ok(e1.get(sim.comps.Enemy).meleeSeq > 0, "e1 melee bumps meleeSeq");
  assert.ok(e2.get(sim.comps.Enemy).meleeSeq > 0, "e2 melee bumps meleeSeq");

  // Werfer-Tod löst beide Binds: die Feinde laufen den Weg fort (Lv1 hat
  // keinen Revive; keine Welle → kein Garrisons-Refill).
  th.current = 0;
  step(sim, ctx, 2); // cleanup purgt den Leichnam; Phase 3 löst beide Binds.
  assert.equal(e1.get(sim.comps.Enemy).engagedNpcId, null, "e1 unbound after thrower death");
  assert.equal(e2.get(sim.comps.Enemy).engagedNpcId, null, "e2 unbound after thrower death");
  const x1 = e1.get(sim.comps.Position).x;
  const x2 = e2.get(sim.comps.Position).x;
  step(sim, ctx, 120);
  assert.ok(e1.get(sim.comps.Position).x > x1 + 0.2, "e1 resumes walking east");
  assert.ok(e2.get(sim.comps.Position).x > x2 + 0.2, "e2 resumes walking east");
});

test("aggro: ohne Treffer kein Bind — Werfer deckt die short-Route nie", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  assert.equal(placeBuilding(sim, ctx, 6, 5, "campfire").ok, true);
  const thrower = sim.world.getEntity(
    buildingAt(sim, 6, 5)!.get(sim.comps.Building).npcIds[0]
  )!;

  // Die short-Route führt östlich an col 8 am Campfire vorbei — nächster Punkt
  // (8.5, ~5.5) ist ≥ 1.62 Tiles vom Werfer entfernt > Reichweite 1.5. Der
  // Feind wird nie getroffen und bindet daher nie (Retaliation-only).
  const e = spawnTestEnemy(sim, ctx, "grunt", "short");
  let everBound = false;
  let everHit = false;
  for (let f = 0; f < 900; f++) {
    sim.world.step(DT, ctx);
    if (e.get(sim.comps.Enemy).engagedNpcId != null) { everBound = true; break; }
    if (e.get(sim.comps.Enemy).hitSeq > 0) everHit = true;
  }
  assert.ok(!everHit, "thrower never reached the enemy on the short route");
  assert.ok(!everBound, "enemy never binds an NPC that never hit it");
  assert.ok(!thrower.has(sim.comps.Dead), "thrower untouched");
});

test("campfire: sell refunds full investment between waves", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  placeBuilding(sim, ctx, 6, 5, "campfire");
  const b = buildingAt(sim, 6, 5)!;
  upgradeBuilding(sim, ctx, b);
  upgradeBuilding(sim, ctx, b);
  const goldBefore = ctx.gold;
  const res = sellBuilding(sim, ctx, b);
  assert.equal(res.ok, true);
  assert.equal(ctx.gold, goldBefore + 315, "100% refund between waves (90+75+150)");
  assert.equal(buildingAt(sim, 6, 5), null);
  assert.equal(sim.world.query(sim.comps.Npc).length, 0, "garrison removed on sell");
});

// --- Frost slow baseline (pre-rework) ----------------------------------------
// Fixiert den IST-Zustand, bevor die Frost-Rework (Docs/FrostPlan.md) den
// Slow in einen eigenen Slow-Component aufspaltet und Frostbite/Freeze
// dazukommen: der Frost-Turm wirkt heute NUR über den Slow (×0.5 für 1.5 s),
// gemildert durch statusResistance (effektiv = factor × (1 − res)). Gemessen
// wird end-to-end durch den echten Turm (towerStats → Projectile.slow →
// applySlowStatus), nicht direkt über applyHit — so ist auch die Projektil-
// Pipeline abgedeckt.

/**
 * Läuft einen Feind-Typ gegen einen echten Frost-Turm (7,5) und prüft:
 * - erster Treffer applied kind "slow", duration 1.5 s,
 *   factor = 0.5 × (1 − statusResistance),
 * - die gemessene Bewegung über 60 Frames entspricht speed × (1 − factor) ±2 %.
 */
function assertFrostSlow(defId: string, expectedFactor: number) {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  assert.equal(placeTower(sim, ctx, 7, 5, "frost").ok, true, "frost tower placement");

  // Ostwärts auf row 6, beim Spawn schon in Reichweite: (6.0, 6.5) ist
  // hypot(1.5, 1.0) = 1.80 < 2.2 vom Turmzentrum (7.5, 5.5) entfernt;
  // waypointIndex 2 = Ostlauf entlang row 6 (wie die Campfire-Tests).
  const e = spawnTestEnemy(sim, ctx, defId, "mid", 100000);
  e.get(sim.comps.Position).x = 6.0;
  e.get(sim.comps.Position).y = 6.5;
  e.get(sim.comps.Enemy).waypointIndex = 2;

  const baseSpeed = ENEMY_DEFS[defId].speed * 0.5; // spawnTestEnemy halbiert die def-Speed
  assert.ok(Math.abs(e.get(sim.comps.Enemy).speed - baseSpeed) < 1e-9);

  // 1) Ersten Treffer abwarten (Slow wird im Projectile-System applied).
  let hitFrame = -1;
  for (let f = 0; f < 300; f++) {
    sim.world.step(DT, ctx);
    if (e.has(sim.comps.Slow)) { hitFrame = f; break; }
  }
  assert.ok(hitFrame >= 0, `${defId}: frost tower must land a hit within 300 frames`);
  // Seit dem Status-Split (FrostPlan v2 Step 2) lebt der Slow im eigenen
  // `Slow`-Component — kein `kind`-Feld mehr, burn und slow koexistieren.
  const st = e.get(sim.comps.Slow);
  // Detektion im selben Frame wie der Treffer → keine Decay-Drift; 1.5 s.
  assert.ok(
    st.remaining > 1.5 - 5 * DT && st.remaining <= 1.5 + 1e-9,
    `${defId}: slow duration ~1.5 s (got ${st.remaining})`
  );
  assert.ok(
    Math.abs(st.factor - expectedFactor) < 1e-9,
    `${defId}: slow factor must be 0.5 × (1 − res) = ${expectedFactor} (got ${st.factor})`
  );

  // 2) Gedämpfte Geschwindigkeit messen. Ein Frame wird verworfen: der Slow
  //    landet im Projectile-System NACH dem movement-System, die erste
  //    verlangsamte Verschiebung sitzt einen Frame später (Velocity-Lag).
  //    Danach 60 Frames reiner Slow — die 1.0 s cd des Turms refresht den
  //    1.5 s Slow innerhalb des Fensters, also läuft er durchgehend.
  step(sim, ctx, 1);
  const x0 = e.get(sim.comps.Position).x;
  step(sim, ctx, 60);
  const dx = e.get(sim.comps.Position).x - x0;
  const expectedDx = 60 * DT * baseSpeed * (1 - expectedFactor);
  assert.ok(
    Math.abs(dx - expectedDx) <= expectedDx * 0.02,
    `${defId}: slowed dx ${dx.toFixed(4)} vs expected ${expectedDx.toFixed(4)}`
  );
}

test("frost baseline (pre-rework): slow ×0.5 / 1.5 s; tank's 0.5 resistance halves the factor", () => {
  // Grunt (res 0): voller Factor 0.5 → läuft mit 50 % Speed.
  assertFrostSlow("grunt", 0.5);
  // Tank (res 0.5): Factor 0.25 → läuft mit 75 % Speed. Wäre die
  // Resistenz-Formel invertiert, würde der Tank STÄRKER gebremst (Factor
  // 0.75) und der Test würde fehlschlagen — die Baseline pinnt die Richtung,
  // bevor FrostPlan.md den Slow in einen eigenen Component aufspaltet.
  assertFrostSlow("tank", 0.25);
});

// --- FrostPlan v2: Frostbite-DoT, Freeze-Meter, Freeze (Step 10) -------------
// Spiegelt die Campfire-Burn-Tests: End-to-End durch den echten Turm, wo es
// auf die Pipeline ankommt (Anwendung, Koexistenz), direkte Component-
// Manipulation wo der Plan exakte Meter-/Timer-Semantik pinnt.

/** Legt manuell Slow + Frostbite auf einen Enemy (umgeht die Turm-Pipeline).
 *  Der Meter-Schritt (applyFrostbiteMeter) verlangt einen aktiven Slow — daher erst Slow, dann DoT.
 *  Standardmäßig meterPerHit = 0, damit reine Passiv-/Timer-Tests bei 0 starten. */
function frostSetup(
  sim: ReturnType<typeof createSim>,
  e: any,
  dps = 1.2,
  duration = 30,
  slowRemaining = 30,
  meterPerHit = 0
) {
  e.add(sim.comps.Slow, { factor: 0.5, remaining: slowRemaining });
  applyStackedDot(sim.comps, e, "frostbite", dps, duration, 0);
  applyFrostbiteMeter(sim.comps, e, FROST_RULES.meterPerSecond, meterPerHit);
  return e.get(sim.comps.Freeze);
}

test("frost: hit applies Slow AND Freeze (Lv1 frostbite = 1.2 dps × 2.5 s)", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  assert.equal(placeTower(sim, ctx, 7, 5, "frost").ok, true, "frost tower placement");
  // Wie assertFrostSlow: beim Spawn in Reichweite, Ostlauf entlang row 6.
  const e = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  e.get(sim.comps.Position).x = 6.0;
  e.get(sim.comps.Position).y = 6.5;
  e.get(sim.comps.Enemy).waypointIndex = 2;

  let hitFrame = -1;
  for (let f = 0; f < 300; f++) {
    sim.world.step(DT, ctx);
    if (e.has(sim.comps.Freeze)) { hitFrame = f; break; }
  }
  assert.ok(hitFrame >= 0, "frost tower must land a hit within 300 frames");
  // Seit dem Step-2-Split lebt der Slow im eigenen Component — landet
  // denselben Frame wie Freeze (Projectile applied erst Slow, dann Frostbite).
  assert.ok(e.has(sim.comps.Slow), "slow applied in its own component");
  const fz = e.get(sim.comps.Freeze); // meter + frozen/thaw timers only (Phase 4)
  const fb = dotEntry(e, sim.comps, "frostbite"); // DoT lifetime lives in `Dots`
  assert.ok(fb, "frostbite entry present");
  assert.equal(fb!.damagePerSecond, 1.2, "Lv1 frostbite = 1.2 × damageMultiplier 1.0");
  assert.ok(
    fb!.remaining > 2.5 - 5 * DT && fb!.remaining <= 2.5 + 1e-9,
    `frostbite duration ~2.5 s (got ${fb!.remaining})`
  );
  // Der erste Treffer fügt meterPerHit (0.18) hinzu + ein Tick passives
  // Wachstum im selben Frame (0.12 × DT ≈ 0.002).
  assert.ok(
    fz.meter >= FROST_RULES.meterPerHit && fz.meter < FROST_RULES.meterPerHit + 0.02,
    `meter starts with hit burst ~${FROST_RULES.meterPerHit} (got ${fz.meter})`
  );
  assert.ok(e.get(sim.comps.Health).current < 100000, "direct damage landed");
});

test("frost: frostbite ticks damage without bumping hitSeq", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  const res = placeTower(sim, ctx, 7, 5, "frost");
  assert.equal(res.ok, true);
  const e = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  e.get(sim.comps.Position).x = 6.0;
  e.get(sim.comps.Position).y = 6.5;
  e.get(sim.comps.Enemy).waypointIndex = 2;
  for (let f = 0; f < 300; f++) {
    sim.world.step(DT, ctx);
    if (e.has(sim.comps.Freeze)) break;
  }
  assert.ok(e.has(sim.comps.Freeze), "frostbite active");
  // Turm verkaufen → keine weiteren Direkttreffer, nur noch DoT-Ticks.
  assert.equal(sellTower(sim, ctx, res.entity!).ok, true, "sell after first hit");

  const hitSeqBefore = e.get(sim.comps.Enemy).hitSeq;
  const hpBefore = e.get(sim.comps.Health).current;
  step(sim, ctx, 60); // 1 s reiner Frostbite (Grunt res 0)
  const drop = hpBefore - e.get(sim.comps.Health).current;
  assert.ok(drop > 1.0 && drop < 1.4, `frostbite ≈ 1.2 hp in 1 s (got ${drop.toFixed(3)})`);
  assert.equal(e.get(sim.comps.Enemy).hitSeq, hitSeqBefore, "DoT ticks must not bump hitSeq");
});

test("frost: meter grows only while slowed; freeze triggers at meter >= 1 (immuneChance 0)", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  const e = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000); // immuneChance 0
  const fz = frostSetup(sim, e, 1.2, 30, 30);

  // 1 s passives Wachstum: 0.12/s (Grunt res 0 → Meter-Faktor 1.0).
  step(sim, ctx, 60);
  assert.ok(Math.abs(fz.meter - 0.12) < 0.01, `meter ≈ 0.12 after 1 s (got ${fz.meter.toFixed(3)})`);

  // Slow weg → Meter PAUSET (hält), kein Decay.
  e.delete(sim.comps.Slow);
  const held = fz.meter;
  step(sim, ctx, 60);
  assert.equal(fz.meter, held, "meter holds while slow inactive");

  // Slow wieder drauf → Wachstum läuft weiter.
  e.add(sim.comps.Slow, { factor: 0.5, remaining: 30 });
  step(sim, ctx, 60);
  assert.ok(fz.meter > held + 0.1, "meter grows again once slowed");

  // Bis zum Trigger füllen → Freeze landet deterministisch (immuneChance 0).
  fz.meter = 0.999;
  step(sim, ctx, 2);
  assert.ok(fz.frozenFor > 0, `freeze must trigger at meter >= 1 (frozenFor=${fz.frozenFor})`);
  assert.equal(fz.meter, 0, "meter hard-resets at the trigger");
});

test("frost: frozen enemy hard-stops; thaw window blocks meter growth", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  const e = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  e.get(sim.comps.Position).x = 6.0;
  e.get(sim.comps.Position).y = 6.5;
  e.get(sim.comps.Enemy).waypointIndex = 2;
  const fz = frostSetup(sim, e, 1.2, 30, 30);

  // Freeze natürlich triggern (Meter füllen, immuneChance 0).
  fz.meter = 0.999;
  step(sim, ctx, 2);
  assert.ok(fz.frozenFor > 0, "freeze triggered");

  // Harstop: movement läuft VOR frost in der System-Reihenfolge, über die
  // vollen 1.2 s Freeze muss die Position bit-identisch bleiben. 70 Frames
  // (1.167 s < 1.2 s) lassen Float-Epsilon-Spielraum unterhalb der Grenze.
  const x0 = e.get(sim.comps.Position).x;
  const y0 = e.get(sim.comps.Position).y;
  for (let f = 0; f < 70; f++) {
    sim.world.step(DT, ctx);
    assert.equal(e.get(sim.comps.Position).x, x0, `frozen enemy must not move (frame ${f})`);
    assert.equal(e.get(sim.comps.Position).y, y0, `frozen enemy must not move (frame ${f})`);
  }
  // Zwei weitere Frames: frozenFor klemmt auf exakt 0, thawFor startet.
  step(sim, ctx, 2);
  assert.equal(fz.frozenFor, 0, "frozenFor expired");
  assert.ok(fz.thawFor > 0, "thaw window started when frozenFor hit 0");

  // thawFor (4.0 s) blockiert das Meter-Wachstum — 200 Frames ≈ 3.33 s
  // bleiben klar darin.
  const meterAtUnfreeze = fz.meter;
  step(sim, ctx, 200);
  assert.ok(fz.thawFor > 0, "still thawing");
  assert.equal(fz.meter, meterAtUnfreeze, "meter blocked during thaw");

  // Thaw läuft ab → Meter darf wieder wachsen.
  step(sim, ctx, 60);
  assert.equal(fz.thawFor, 0, "thaw window expired");
  assert.ok(fz.meter > meterAtUnfreeze, "meter grows again after thaw");
});

test("frost: tank's 0.5 resistance halves frostbite dps and meter rate", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  const e = spawnTestEnemy(sim, ctx, "tank", "mid", 100000);
  assert.equal(e.get(sim.comps.Enemy).statusResistance, 0.5, "tank carries 0.5 res from def");
  const fz = frostSetup(sim, e, 1.2, 30, 30);
  const hp0 = e.get(sim.comps.Health).current;
  step(sim, ctx, 60);
  const drop = hp0 - e.get(sim.comps.Health).current;
  // RAW 1.2 dps × (1 − 0.5) = 0.6 hp in 1 s.
  assert.ok(Math.abs(drop - 0.6) < 0.02, `frostbite dps halved: 0.6 hp in 1 s (got ${drop.toFixed(3)})`);
  // Meter-Penalty ebenfalls halbiert — hier deckt sich res mit dem Cap 0.5 (0.12 × 0.5 = 0.06).
  assert.ok(Math.abs(fz.meter - 0.06) < 0.01, `meter rate halved: 0.06 after 1 s (got ${fz.meter.toFixed(3)})`);
});

test("frost: failed immuneChance roll → resist lockout + resistSeq, no freeze", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  const e = spawnTestEnemy(sim, ctx, "boss", "mid", 100000);
  assert.equal(e.get(sim.comps.Enemy).immuneChance, 0.75, "boss immuneChance from def");
  const fz = frostSetup(sim, e, 1.2, 30, 30);
  // Deterministischer Wurf: Run-rng stubben, damit next() = 0.5 < 0.75 → FAIL.
  const realRng = ctx.rng;
  ctx.rng = { next: () => 0.5 } as any;
  fz.meter = 0.999;
  step(sim, ctx, 2);
  ctx.rng = realRng;
  assert.equal(fz.frozenFor, 0, "boss must NOT freeze on a failed roll");
  assert.equal(fz.resistSeq, 1, "resist cue bumped exactly once");
  assert.equal(fz.meter, 0, "meter reset on the failed roll");
  assert.ok(
    fz.thawFor > 0 && fz.thawFor <= FROST_RULES.resistLockout,
    `resist lockout ~${FROST_RULES.resistLockout} s (got ${fz.thawFor.toFixed(3)})`
  );
  // Lockout blockiert das Meter-Wachstum (gleiche Semantik wie der Thaw).
  const held = fz.meter;
  step(sim, ctx, 60); // 1 s < 1.5 s Lockout
  assert.ok(fz.thawFor > 0, "still inside the lockout");
  assert.equal(fz.meter, held, "meter paused during resist lockout");
  step(sim, ctx, 60); // Lockout läuft mitten im Fenster ab → Meter wächst
  assert.ok(fz.meter > held, "meter grows after the lockout expires");
});

test("frost: burn + slow + freeze coexist — fire-then-frost and frost-then-fire", () => {
  for (const frostFirst of [true, false]) {
    const label = frostFirst ? "frost→fire" : "fire→frost";
    const sim = createSim();
    const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
    const e = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
    if (frostFirst) {
      frostSetup(sim, e, 1.2, 30, 30);
      applyStackedDot(sim.comps, e, "burn", 2, 10, 7); // 7 = fremde Quell-ID (Stack-Slot)
    } else {
      applyStackedDot(sim.comps, e, "burn", 2, 10, 7);
      frostSetup(sim, e, 1.2, 30, 30);
    }
    step(sim, ctx, 30);
    const st = burnView(e, sim.comps);
    assert.ok(st, `${label}: burn slot survives`);
    assert.equal(st!.kind, "burn", `${label}: the burn entry is the only burn`);
    assert.ok(e.has(sim.comps.Slow), `${label}: slow survives`);
    assert.ok(e.has(sim.comps.Freeze), `${label}: frostbite survives`);
    assert.equal(st!.damagePerSecond, 2, `${label}: burn dps untouched`);
    assert.equal(frostbiteDps(e, sim.comps), 1.2, `${label}: frostbite dps untouched`);
  }
});

test("frost: upgrades scale frostbite dps with the cumulative damageMultiplier", () => {
  // towerStats (Scaling and Stats.md §1: Lv2 ×1.2, Lv3 ×1.4 kumulativ).
  assert.equal(towerStats("frost", 0).dots!.frostbite!.damagePerSecond, 1.2);
  assert.ok(Math.abs(towerStats("frost", 1).dots!.frostbite!.damagePerSecond - 1.44) < 1e-9);
  assert.ok(Math.abs(towerStats("frost", 2).dots!.frostbite!.damagePerSecond - 2.016) < 1e-9);
  for (const tier of [0, 1, 2]) {
    assert.equal(towerStats("frost", tier).dots!.frostbite!.duration, 2.5, "duration stays fixed");
  }
  // End-to-End: placeTower/upgradeTower refreshen die live Tower-Component.
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  const res = placeTower(sim, ctx, 7, 5, "frost");
  assert.equal(res.ok, true);
  assert.equal(res.entity!.get(sim.comps.Tower).dots!.frostbite!.damagePerSecond, 1.2);
  assert.equal(upgradeTower(sim, ctx, res.entity!).ok, true);
  assert.ok(Math.abs(res.entity!.get(sim.comps.Tower).dots!.frostbite!.damagePerSecond - 1.44) < 1e-9);
  assert.equal(upgradeTower(sim, ctx, res.entity!).ok, true);
  assert.ok(Math.abs(res.entity!.get(sim.comps.Tower).dots!.frostbite!.damagePerSecond - 2.016) < 1e-9);
});

test("frost: frostbite lands without slow (Phase 4: resisted slow blocks movement only); factor-0 slow still meters; effDps 0 stays silent", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });

  // A) Phase 4: Gar kein Slow (z. B. resistiert) → der Frostbite-DoT landet
  //    trotzdem ("resisted slow does NOT block Frostbite"), aber der Meter
  //    bleibt bei 0 — das Slow-Gate für Frost-Fortschritt bleibt.
  const e1 = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  applyStackedDot(sim.comps, e1, "frostbite", 1.2, 10, 0);
  applyFrostbiteMeter(sim.comps, e1);
  assert.ok(e1.has(sim.comps.Freeze), "no slow → frostbite DoT still lands (Phase 4)");
  assert.equal(frostbiteDps(e1, sim.comps), 1.2, "frostbite dps intact without slow");
  assert.equal(e1.get(sim.comps.Freeze).meter, 0, "meter stays 0 without an active slow");

  // B) Abgelaufener Slow (Early-Tick löscht die Component) → Frostbite
  //    landet/refreshed weiter, Meter pausiert bei 0.
  const e2 = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  e2.add(sim.comps.Slow, { factor: 0.5, remaining: DT });
  step(sim, ctx, 2);
  assert.ok(!e2.has(sim.comps.Slow), "expired slow deleted by its system");
  applyStackedDot(sim.comps, e2, "frostbite", 1.2, 10, 0);
  applyFrostbiteMeter(sim.comps, e2);
  assert.ok(e2.has(sim.comps.Freeze), "expired slow → frostbite still lands (Phase 4)");
  assert.equal(e2.get(sim.comps.Freeze).meter, 0, "meter 0 after slow expiry");

  // C) Injectierte res 1.0 (Wellen cappen bei 0.85): Factor-0-Slow zählt
  //    weiterhin als slowed, aber effDps = 0 → hp unberührt (nichts zu
  //    bundlen für die Popups), Meter wächst mit der gecappten 50 %-Rate.
  const e3 = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  e3.get(sim.comps.Enemy).statusResistance = 1.0;
  e3.add(sim.comps.Slow, { factor: 0.5 * (1 - 1.0), remaining: 30 }); // factor 0
  applyStackedDot(sim.comps, e3, "frostbite", 1.2, 10, 0);
  applyFrostbiteMeter(sim.comps, e3);
  assert.ok(e3.has(sim.comps.Freeze), "factor-0 slow still counts as slowed");
  const hp0 = e3.get(sim.comps.Health).current;
  const fz3 = e3.get(sim.comps.Freeze);
  step(sim, ctx, 60);
  assert.equal(e3.get(sim.comps.Health).current, hp0, "effDps 0 → hp untouched");
  // Capped 50 % meter penalty applies to both hit (0.18 × 0.5 = 0.09) and 1 s passive (0.12 × 0.5 = 0.06).
  assert.ok(Math.abs(fz3.meter - 0.15) < 0.01, `meter at capped 50 % rate (got ${fz3.meter.toFixed(3)})`);
});

test("frost: DoT kill is credited — enemy despawned with reward (cleanup path)", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  const e = spawnTestEnemy(sim, ctx, "grunt", "mid", 0.001); // stirbt am ersten Frostbite-Tick
  const id = e.id;
  const gold0 = ctx.gold;
  frostSetup(sim, e, 1.2, 10, 30);
  step(sim, ctx, 3);
  assert.ok(sim.world.getEntity(id) === undefined, "frostbite-dead enemy purged by cleanup");
  assert.equal(ctx.gold, gold0 + ENEMY_DEFS.grunt.reward, "kill reward paid exactly once");
});

test("frost: campfire burn and frost hit coexist end-to-end (no slot clobbering)", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  assert.equal(placeBuilding(sim, ctx, 6, 5, "campfire").ok, true);
  assert.equal(placeTower(sim, ctx, 7, 5, "frost").ok, true);
  const e = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  e.get(sim.comps.Position).x = 6.5;
  e.get(sim.comps.Position).y = 6.5;
  e.get(sim.comps.Enemy).waypointIndex = 2;

  let sawBurn = false;
  let sawFrost = false;
  for (let f = 0; f < 300; f++) {
    sim.world.step(DT, ctx);
    if (!sawBurn && burnView(e, sim.comps)?.kind === "burn") sawBurn = true;
    if (!sawFrost && e.has(sim.comps.Freeze)) sawFrost = true;
    if (sawBurn && sawFrost) {
      // Wie auch immer die Reihenfolge war: der andere Slot muss intakt sein.
      assert.equal(burnView(e, sim.comps)?.kind, "burn", "burn slot survives the frost hit");
      assert.ok(e.has(sim.comps.Slow), "slow present alongside burn");
      break;
    }
  }
  assert.ok(sawBurn, "campfire burn landed");
  assert.ok(sawFrost, "frost hit landed");
  assert.equal(burnView(e, sim.comps)!.damagePerSecond, 2, "Lv1 burn 2 dps untouched");
  assert.equal(frostbiteDps(e, sim.comps), 1.2, "Lv1 frostbite 1.2 dps untouched");
});

// --- FrostPhase2 Step 1: Frost tower targeting (prefer unfrozen) -------------

test("frost targeting: two enemies in range, closer/first one frozen → frost tower picks the unfrozen one (and releases lock)", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  const placed = placeTower(sim, ctx, 7, 5, "frost");
  assert.equal(placed.ok, true);
  const tower = placed.entity!;
  const tw = tower.get(sim.comps.Tower);

  // A is ahead of B on the mid route (row 6 corridor) and closer to (7.5, 5.5).
  const a = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  a.get(sim.comps.Position).x = 7.4;
  a.get(sim.comps.Position).y = 6.5;
  a.get(sim.comps.Enemy).waypointIndex = 2;

  const b = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  b.get(sim.comps.Position).x = 6.2;
  b.get(sim.comps.Position).y = 6.5;
  b.get(sim.comps.Enemy).waypointIndex = 2;

  // Step 1 tick: neither is frozen yet, so frost tower acquires A (first/closest) and locks onto A.
  tw.cooldownTimer = 999; // keep tower from firing so we test pure targeting
  step(sim, ctx, 1);
  assert.equal(tw.targetId, a.id, "initially locks onto lead enemy A");

  // Freeze A while it is still locked: next tick must release the sticky lock and switch to B.
  const fzA = frostSetup(sim, a, 1.2, 30, 30);
  fzA.frozenFor = 1.2;
  step(sim, ctx, 1);
  assert.equal(tw.targetId, b.id, "frost tower releases lock on frozen A and switches to unfrozen B");
});

test("frost targeting: only one enemy in range, frozen → frost tower still shoots it", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  const placed = placeTower(sim, ctx, 7, 5, "frost");
  assert.equal(placed.ok, true);
  const tower = placed.entity!;
  const tw = tower.get(sim.comps.Tower);

  const a = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  a.get(sim.comps.Position).x = 7.2;
  a.get(sim.comps.Position).y = 6.5;
  a.get(sim.comps.Enemy).waypointIndex = 2;
  const fzA = frostSetup(sim, a, 1.2, 30, 30);
  fzA.frozenFor = 1.2;

  const hp0 = a.get(sim.comps.Health).current;
  step(sim, ctx, 20);
  assert.equal(tw.targetId, a.id, "falls back to the frozen enemy when alone in range");
  assert.ok(a.get(sim.comps.Health).current < hp0 - 1.0, "frost tower keeps shooting the lone frozen target");
});

test("frost targeting: non-frost tower (cannon) still picks the frozen enemy normally", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  const placed = placeTower(sim, ctx, 7, 5, "cannon");
  assert.equal(placed.ok, true);
  const tw = placed.entity!.get(sim.comps.Tower);
  tw.cooldownTimer = 999;

  const a = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  a.get(sim.comps.Position).x = 7.4;
  a.get(sim.comps.Position).y = 6.5;
  a.get(sim.comps.Enemy).waypointIndex = 2;
  const fzA = frostSetup(sim, a, 1.2, 30, 30);
  fzA.frozenFor = 1.2;

  const b = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  b.get(sim.comps.Position).x = 6.2;
  b.get(sim.comps.Position).y = 6.5;
  b.get(sim.comps.Enemy).waypointIndex = 2;

  step(sim, ctx, 1);
  assert.equal(tw.targetId, a.id, "cannon ignores frozen deprioritization and targets lead enemy A");
});

test("frost targeting: thawing enemy (thawFor > 0) stays at normal priority", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  const placed = placeTower(sim, ctx, 7, 5, "frost");
  assert.equal(placed.ok, true);
  const tw = placed.entity!.get(sim.comps.Tower);
  tw.cooldownTimer = 999;

  const a = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  a.get(sim.comps.Position).x = 7.4;
  a.get(sim.comps.Position).y = 6.5;
  a.get(sim.comps.Enemy).waypointIndex = 2;
  const fzA = frostSetup(sim, a, 1.2, 30, 30);
  fzA.frozenFor = 0;
  fzA.thawFor = 3.0;

  const b = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  b.get(sim.comps.Position).x = 6.2;
  b.get(sim.comps.Position).y = 6.5;
  b.get(sim.comps.Enemy).waypointIndex = 2;

  step(sim, ctx, 1);
  assert.equal(tw.targetId, a.id, "thawing enemy A is NOT deprioritized; frost tower targets lead A");
});

// --- FrostPhase2 Step 2 & 3: Hit-based meter growth + per-tier meter scaling -

test("frost phase 2: two simultaneous hits grow meter by 2 × meterPerHit × meterRes", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  const grunt = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  const tank = spawnTestEnemy(sim, ctx, "tank", "mid", 100000); // res 0.5 → meterRes 0.5

  grunt.add(sim.comps.Slow, { factor: 0.5, remaining: 30 });
  applyStackedDot(sim.comps, grunt, "frostbite", 1.2, 2.5, 0);
  applyFrostbiteMeter(sim.comps, grunt);
  assert.ok(Math.abs(grunt.get(sim.comps.Freeze).meter - 0.18) < 1e-9, "1st hit adds 0.18");
  applyStackedDot(sim.comps, grunt, "frostbite", 1.2, 2.5, 0);
  applyFrostbiteMeter(sim.comps, grunt);
  assert.ok(Math.abs(grunt.get(sim.comps.Freeze).meter - 0.36) < 1e-9, "2nd hit adds another 0.18");

  tank.add(sim.comps.Slow, { factor: 0.25, remaining: 30 });
  applyStackedDot(sim.comps, tank, "frostbite", 1.2, 2.5, 0);
  applyFrostbiteMeter(sim.comps, tank);
  assert.ok(Math.abs(tank.get(sim.comps.Freeze).meter - 0.09) < 1e-9, "tank 1st hit adds 0.18 × 0.5 = 0.09");
  applyStackedDot(sim.comps, tank, "frostbite", 1.2, 2.5, 0);
  applyFrostbiteMeter(sim.comps, tank);
  assert.ok(Math.abs(tank.get(sim.comps.Freeze).meter - 0.18) < 1e-9, "tank 2nd hit adds another 0.09");
});

test("frost phase 2: hits during thawFor or frozenFor add 0 meter (still refresh frostbite)", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  const e = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  const fz = frostSetup(sim, e, 1.2, 1.0, 30, 0);

  // During frozenFor: 0 meter added, frostbite dps/duration still refreshed
  // (Phase 4: the DoT lifetime is read from `Dots`, the meter from `Freeze`).
  fz.frozenFor = 1.0;
  fz.meter = 0;
  applyStackedDot(sim.comps, e, "frostbite", 2.0, 2.5, 0);
  applyFrostbiteMeter(sim.comps, e);
  let fb = dotEntry(e, sim.comps, "frostbite")!;
  assert.equal(fz.meter, 0, "no meter added while frozen");
  assert.equal(fb.damagePerSecond, 2.0, "frostbite dps refreshed while frozen");
  assert.equal(fb.remaining, 2.5, "frostbite duration refreshed while frozen");

  // During thawFor: 0 meter added, frostbite still refreshed.
  fz.frozenFor = 0;
  fz.thawFor = 2.0;
  applyStackedDot(sim.comps, e, "frostbite", 2.5, 3.0, 0);
  applyFrostbiteMeter(sim.comps, e);
  fb = dotEntry(e, sim.comps, "frostbite")!;
  assert.equal(fz.meter, 0, "no meter added while thawing");
  assert.equal(fb.damagePerSecond, 2.5, "frostbite dps refreshed while thawing");
  assert.equal(fb.remaining, 3.0, "frostbite duration refreshed while thawing");
});

test("frost phase 2: hit pushing meter >= 1 triggers freeze on the same frame via frost.ts (single roll)", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  const e = spawnTestEnemy(sim, ctx, "boss", "mid", 100000); // immuneChance 0.75
  const fz = frostSetup(sim, e, 1.2, 30, 30, 0);
  fz.meter = 0.9; // + 0.18 * 1.0 = 1.08 >= 1

  let rolls = 0;
  const realRng = ctx.rng;
  ctx.rng = { next: () => { rolls++; return 0.99; } } as any; // >= 0.75 → freeze lands

  applyStackedDot(sim.comps, e, "frostbite", 1.2, 2.5, 0);
  applyFrostbiteMeter(sim.comps, e);
  assert.equal(rolls, 0, "applyStackedDot must NOT roll immuneChance itself");
  assert.ok(fz.meter >= 1, "meter pushed above 1 before frost.ts runs");

  step(sim, ctx, 1);
  ctx.rng = realRng;
  assert.equal(rolls, 1, "frost.ts performs exactly one roll on the same frame");
  assert.equal(fz.meter, 0, "meter hard-reset after roll");
  assert.ok(fz.frozenFor > 0, "freeze landed on the same frame");
});

test("frost phase 3: towerStats scales passive and hit meter by ×1.0 / ×1.15 / ×1.30", () => {
  const s0 = towerStats("frost", 0).dots!.frostbite!;
  const s1 = towerStats("frost", 1).dots!.frostbite!;
  const s2 = towerStats("frost", 2).dots!.frostbite!;

  assert.equal(s0.meterSpeedMultiplier, 1.0);
  assert.equal(s1.meterSpeedMultiplier, 1.15);
  assert.equal(s2.meterSpeedMultiplier, 1.3);

  // `!` narrows the OPTIONAL DotPayload meter fields — resolveDotEntry always
  // sets both for frostbite, so these are runtime-guaranteed.
  assert.ok(Math.abs(s0.meterPerSecond! - 0.12) < 1e-9);
  assert.ok(Math.abs(s1.meterPerSecond! - 0.12 * 1.15) < 1e-9);
  assert.ok(Math.abs(s2.meterPerSecond! - 0.12 * 1.3) < 1e-9);

  assert.ok(Math.abs(s0.meterPerHit! - 0.18) < 1e-9);
  assert.ok(Math.abs(s1.meterPerHit! - 0.18 * 1.15) < 1e-9);
  assert.ok(Math.abs(s2.meterPerHit! - 0.18 * 1.3) < 1e-9);

  // Max-wins merge: Lv1 hit must not downgrade Lv3 passive meterPerSecond.
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  const e = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  e.add(sim.comps.Slow, { factor: 0.5, remaining: 30 });
  applyStackedDot(sim.comps, e, "frostbite", s2.damagePerSecond, s2.duration, 0);
  applyFrostbiteMeter(sim.comps, e, s2.meterPerSecond, s2.meterPerHit);
  applyStackedDot(sim.comps, e, "frostbite", s0.damagePerSecond, s0.duration, 0);
  applyFrostbiteMeter(sim.comps, e, s0.meterPerSecond, s0.meterPerHit);
  const fz = e.get(sim.comps.Freeze);
  assert.ok(Math.abs(fz.meterPerSecond - s2.meterPerSecond!) < 1e-9, "max wins: Lv3 rate kept");
  assert.ok(Math.abs(fz.meter - (s2.meterPerHit! + s0.meterPerHit!)) < 1e-9, "both hit bursts added");
});

// --- FrostPlan v2 Phase 4: damped soft-status immunities (burn & slow) -------

test("phase 4: resisted slow → no Slow component, lockout + slowResistSeq cue; frostbite still lands; snapshot forwards the seq", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  // Tank: immuneChance 0.5 → damped 0.25; rng 0.1 < 0.25 → RESIST.
  const e = spawnTestEnemy(sim, ctx, "tank", "mid", 100000);
  const realRng = ctx.rng;
  ctx.rng = { next: () => 0.1 } as any;

  // Frost-shaped hit: slow payload + frostbite sibling (tower payload shape).
  applyHit(
    sim.comps, e, 10, "ice",
    { frostbite: { kind: "frostbite", damagePerSecond: 1.2, duration: 2.5 } },
    { factor: 0.5, duration: 1.5 },
    false, ctx, 0
  );

  assert.ok(!e.has(sim.comps.Slow), "resisted slow must NOT land");
  const sr = e.get(sim.comps.StatusResist);
  assert.equal(sr.slowResistSeq, 1, "slowResistSeq bumped exactly once");
  assert.ok(sr.slowLockout > 0 && sr.slowLockout <= SOFT_STATUS_RULES.resistLockout, "resistLockout set");
  assert.equal(sr.dotResistSeq?.burn ?? 0, 0, "burn seq untouched");
  // "Resisted slow does NOT block Frostbite": DoT landed, meter stayed at 0.
  assert.ok(e.has(sim.comps.Freeze), "frostbite lands despite resisted slow");
  assert.equal(frostbiteDps(e, sim.comps), 1.2, "frostbite dps intact");
  assert.equal(e.get(sim.comps.Freeze).meter, 0, "no meter without an active slow");
  // Snapshot forwards the cue counters through the keyed, sparse map
  // (StatusNormalizationPlan.md §3.5 — readers use `?? 0`).
  const snapE = buildSnapshot(sim, ctx).enemies.find((x) => x.id === e.id);
  assert.ok(snapE, "enemy present in snapshot");
  assert.equal(snapE!.resistSeq?.slow ?? 0, 1, "slow cue forwarded");
  assert.equal(snapE!.resistSeq?.burn ?? 0, 0, "unresisted kind stays sparse");
  ctx.rng = realRng;
});

test("phase 4: slow lockout blocks fresh re-rolls (no flicker); refresh of an active slow never re-rolls", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  const e = spawnTestEnemy(sim, ctx, "tank", "mid", 100000);
  const realRng = ctx.rng;
  let rollValue = 0.1; // < 0.25 (tank damped) → resist
  let rolls = 0;
  ctx.rng = { next: () => { rolls++; return rollValue; } } as any;
  const slow = { factor: 0.5, duration: 1.5 } as const;

  // 1) Fresh apply rolls once and resists → lockout.
  applyHit(sim.comps, e, 10, "ice", null, slow, false, ctx, 0);
  assert.equal(rolls, 1, "fresh apply rolls once");
  assert.ok(!e.has(sim.comps.Slow), "resisted slow lands nothing");

  // 2) During the lockout a fresh apply neither rolls nor lands (no flicker).
  applyHit(sim.comps, e, 10, "ice", null, slow, false, ctx, 0);
  assert.equal(rolls, 1, "locked-out fresh apply must NOT roll");
  assert.ok(!e.has(sim.comps.Slow), "locked-out fresh apply lands nothing");

  // 3) Lockout expires after resistLockout s → re-roll allowed (fails again).
  step(sim, ctx, 66); // 1.1 s > 1.0 s lockout
  applyHit(sim.comps, e, 10, "ice", null, slow, false, ctx, 0);
  assert.equal(rolls, 2, "re-rolls after the lockout expires");
  assert.equal(e.get(sim.comps.StatusResist).slowResistSeq, 2, "second resist cue");

  // 4) A passing roll lands the Slow (lockout from step 3 must expire first).
  step(sim, ctx, 66);
  rollValue = 0.9;
  applyHit(sim.comps, e, 10, "ice", null, slow, false, ctx, 0);
  assert.ok(e.has(sim.comps.Slow), "slow lands once the roll passes");
  assert.equal(e.get(sim.comps.Slow).factor, 0.25, "tank res 0.5 scales factor 0.5 → 0.25");

  // 5) Refresh bypass: active slow + hostile rng → refreshed, NO roll.
  rollValue = 0.0;
  step(sim, ctx, 30); // 0.5 s → remaining ~1.0
  applyHit(sim.comps, e, 10, "ice", null, slow, false, ctx, 0);
  assert.equal(rolls, 3, "refresh of an active slow must NOT roll (fresh-apply-only)");
  assert.equal(e.get(sim.comps.Slow).remaining, 1.5, "duration refreshed");
  ctx.rng = realRng;
});

test("phase 4: damped immunity — runner rolls against 12.5 % (immuneChance × 0.5), not 25 %", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  const realRng = ctx.rng;
  const slow = { factor: 0.5, duration: 1.5 } as const;

  // 0.15 < 0.25 (full chance) but >= 0.125 (damped) → the DAMPED roll LANDS.
  const e1 = spawnTestEnemy(sim, ctx, "runner", "mid", 100000);
  ctx.rng = { next: () => 0.15 } as any;
  applyHit(sim.comps, e1, 10, "ice", null, slow, false, ctx, 0);
  assert.ok(e1.has(sim.comps.Slow), "damped roll lands where the full roll would resist");
  assert.equal(e1.get(sim.comps.Slow).factor, 0.5, "runner res 0 → factor unchanged");

  // 0.11 < 0.125 (damped) → resisted even on the damped scale.
  const e2 = spawnTestEnemy(sim, ctx, "runner", "mid", 100000);
  ctx.rng = { next: () => 0.11 } as any;
  applyHit(sim.comps, e2, 10, "ice", null, slow, false, ctx, 0);
  assert.ok(!e2.has(sim.comps.Slow), "0.11 < 12.5 % damped chance → resisted");
  assert.equal(e2.get(sim.comps.StatusResist).slowResistSeq, 1);
  ctx.rng = realRng;
});

test("phase 4: burn rolls per source — resisted source locks out, other slots roll independently; known-source refresh never rolls; lockout expires", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  // Tank: immuneChance 0.5 → damped 0.25.
  const e = spawnTestEnemy(sim, ctx, "tank", "mid", 100000);
  const realRng = ctx.rng;

  // Source 7 rolls FAIL (0.1 < 0.25): no burn, own lockout + cue.
  ctx.rng = { next: () => 0.1 } as any;
  applyStackedDot(sim.comps, e, "burn", 3, 4, 7, ctx);
  assert.equal(burnView(e, sim.comps), null, "resisted ignite lands no burn");
  const sr = e.get(sim.comps.StatusResist);
  assert.equal(sr.dotResistSeq?.burn ?? 0, 1);
  assert.equal(sr.dotLockouts.burn?.length, 1);
  assert.equal(sr.dotLockouts.burn![0].id, 7);

  // Source 8 (other open slot) rolls INDEPENDENTLY and passes (0.9 >= 0.25).
  ctx.rng = { next: () => 0.9 } as any;
  applyStackedDot(sim.comps, e, "burn", 3, 4, 8, ctx);
  const st = burnView(e, sim.comps);
  assert.ok(st, "second source ignites despite the first failing");
  assert.deepEqual(st!.sources!.filter((s: number) => s !== 0), [8]);

  // Known-source refresh under a HOSTILE rng: no roll, duration refreshed.
  let rolls = 0;
  ctx.rng = { next: () => { rolls++; return 0.0; } } as any;
  applyStackedDot(sim.comps, e, "burn", 3, 4, 8, ctx);
  assert.equal(rolls, 0, "known source must not roll (fresh-apply-only)");
  assert.equal(st!.remaining, 4, "duration refreshed");
  assert.equal(sr.dotResistSeq?.burn ?? 0, 1, "no new cue");

  // After the 1.0 s lockout expires, source 7 may roll again (fails again).
  ctx.rng = { next: () => 0.1 } as any;
  step(sim, ctx, 66); // 1.1 s > 1.0 s lockout (burn DoT keeps ticking)
  applyStackedDot(sim.comps, e, "burn", 3, 4, 7, ctx);
  assert.equal(sr.dotResistSeq?.burn ?? 0, 2, "re-rolls after the lockout expires");
  assert.deepEqual(st!.sources!.filter((s: number) => s !== 0), [8], "resisted source stays out");
  assert.equal(sr.dotLockouts.burn?.length, 1, "fresh lockout for source 7");
  ctx.rng = realRng;
});

test("phase 4: grunt (immuneChance 0) never resists slow/burn, even with rng at 0", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  const e = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  const realRng = ctx.rng;
  ctx.rng = { next: () => 0.0 } as any;

  applyHit(sim.comps, e, 10, "ice", null, { factor: 0.5, duration: 1.5 }, false, ctx, 0);
  assert.ok(e.has(sim.comps.Slow), "0 % immune → slow always lands");
  applyStackedDot(sim.comps, e, "burn", 3, 4, 7, ctx);
  assert.ok(burnView(e, sim.comps), "0 % immune → burn always lands");
  const sr = e.get(sim.comps.StatusResist);
  assert.equal(sr.slowResistSeq, 0, "no resist cue at 0 % immune");
  assert.equal(sr.dotResistSeq?.burn ?? 0, 0, "no resist cue at 0 % immune");
  ctx.rng = realRng;
});

test("M10a: aoe splash — everyone within the impact radius takes full damage, outside stays untouched", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  const { Position, Health, Projectile, Velocity, Movable } = sim.comps;

  // Impact point at the mid-route start: one enemy exactly on it, one 0.5
  // tiles away (inside cannon radius 0.8), one 3 tiles away (outside).
  const startIdx = ctx.map.routes!.mid[0];
  const sx = ctx.tileCenterX[startIdx];
  const sy = ctx.tileCenterY[startIdx];
  const atPoint = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  const inRadius = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  const outside = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  atPoint.get(Position).x = sx; atPoint.get(Position).y = sy;
  inRadius.get(Position).x = sx + 0.5; inRadius.get(Position).y = sy;
  outside.get(Position).x = sx + 3; outside.get(Position).y = sy;

  // Shell spawned already at the impact point → resolveImpact fires on the
  // first step. Mirrors the shape attack.ts spawns for aoe payloads
  // (sourceId 0 = towerless test shot; aggroFromSource no-ops on 0).
  const p = sim.world.createEntity();
  p.add(Position, { x: sx, y: sy });
  p.add(Velocity, { dx: 0, dy: 0 });
  p.add(Movable, null);
  p.add(Projectile, {
    targetId: null, targetX: sx, targetY: sy,
    speed: 24, damage: 12, radius: 0.8, kind: "aoe",
    crit: false, visual: "shell", tracer: false, sourceId: 0,
    element: "physical",
  });

  sim.world.step(DT, ctx);

  // Splash damage routes through applyHit → grunt defense 5 applies: 12 − 5 = 7.
  assert.equal(atPoint.get(Health).current, 100000 - 7, "enemy at the impact point takes full (post-armor) damage");
  assert.equal(inRadius.get(Health).current, 100000 - 7, "enemy within splash radius takes full (post-armor) damage");
  assert.equal(outside.get(Health).current, 100000, "enemy outside splash radius untouched");
  assert.equal(sim.world.query(Projectile).length, 0, "projectile removed after impact");
});

// =============================================================================
// StatusNormalizationPlan.md §6 — regression tests for the completed plan.
// They pin the four invariants the rework must never lose: the keyed DoT state,
// the per-kind resistance/roll rules (§4.1), the stats attribution, and the
// frostbite expiry-frame edge cases.
// =============================================================================

test("phase 8: recordDamage keys byDot per DotKind — a new kind never falls into frostbite", () => {
  // The old recordDamage had an `else` branch that silently routed EVERY
  // non-direct kind into the frostbite bucket. With DamageKind = "direct" |
  // DotKind a third kind gets its own slot instead of poisoning frostbite.
  const stats = createStats();
  const alienKind = "poison" as unknown as DotKind; // not a real DotKind — runtime proof only

  recordDamage(stats, 10, "physical", alienKind);
  assert.equal(stats.damage.byDot[alienKind], 10, "the alien kind lands in its own bucket");
  assert.equal(stats.damage.byDot.frostbite ?? 0, 0, "frostbite bucket stays untouched");
  assert.equal(stats.damage.dot, 10, "dot is the sum over byDot");
  assert.equal(stats.damage.total, 10);
  assert.equal(stats.damage.direct, 0);
  assert.equal(stats.damage.byElement.physical, 10, "byElement still tracks the source element");

  // A real kind alongside it — both buckets coexist, nothing overwrites.
  recordDamage(stats, 4, "fire", "burn");
  assert.equal(stats.damage.byDot.burn, 4);
  assert.equal(stats.damage.byDot[alienKind], 10);
  assert.equal(stats.damage.dot, 14);
  assert.equal(stats.damage.total, 14);
  assert.equal(stats.damage.direct, 0, "DoT damage never counts as direct");

  recordDamage(stats, 5, "ice", "direct");
  assert.equal(stats.damage.direct, 5);
  assert.equal(stats.damage.dot, 14, "direct hits stay out of the DoT sum");
  assert.equal(stats.damage.total, 19);
});

test("phase 8: end-to-end frost hit → Dots.frostbite ticks into stats.damage.byDot.frostbite", () => {
  assert.ok(towerStats("frost", 0).dots?.frostbite, "frost tower declares dots.frostbite");

  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  const placed = placeTower(sim, ctx, 7, 5, "frost");
  assert.equal(placed.ok, true, "frost tower placement");
  const e = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  e.get(sim.comps.Position).x = 6.0;
  e.get(sim.comps.Position).y = 6.5;
  e.get(sim.comps.Enemy).waypointIndex = 2;

  let hitFrame = -1;
  for (let f = 0; f < 300; f++) {
    sim.world.step(DT, ctx);
    if (dotEntry(e, sim.comps, "frostbite")) {
      hitFrame = f;
      break;
    }
  }
  assert.ok(hitFrame >= 0, "frost tower must land a hit within 300 frames");
  assert.ok((ctx.stats.damage.byDot.frostbite ?? 0) > 0, "the first DoT tick is already recorded");

  // Sell → no further direct hits, so the HP drop measures frostbite alone.
  assert.equal(sellTower(sim, ctx, placed.entity!).ok, true, "sell after the first hit");
  const hpBefore = e.get(sim.comps.Health).current;
  step(sim, ctx, 60); // 1 s of pure frostbite (grunt statusResistance 0)
  const mult = elementMultiplier(DOT_RULES.frostbite.element, e.get(sim.comps.Enemy).element);
  const drop = hpBefore - e.get(sim.comps.Health).current;
  assert.ok(Math.abs(drop - 1.2 * mult) < 1e-6, `1 s of frostbite ≈ ${1.2 * mult} hp (got ${drop.toFixed(4)})`);

  assert.ok((ctx.stats.damage.byDot.frostbite ?? 0) > 0, "frostbite ticks attributed to byDot.frostbite");
  assert.ok(ctx.stats.damage.dot >= ctx.stats.damage.byDot.frostbite!, "dot is the sum over byDot");
  assert.equal(ctx.stats.damage.direct > 0, true, "the direct hit is still counted separately");
});

test("phase 8: NpcDef.dots.burn → campfire ember → burn ticks into stats.damage.byDot.burn", () => {
  assert.ok(NPC_DEFS.fireThrowerNpc.dots?.burn, "fire thrower declares dots.burn");
  assert.equal("burn" in NPC_DEFS.fireThrowerNpc, false, "no legacy status field left on the def");

  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  assert.equal(placeBuilding(sim, ctx, 6, 5, "campfire").ok, true);
  const e = spawnTestEnemy(sim, ctx, "grunt", "mid", 500);
  e.get(sim.comps.Position).x = 6.5;
  e.get(sim.comps.Position).y = 6.5;
  e.get(sim.comps.Enemy).waypointIndex = 2;

  step(sim, ctx, 60); // windup 0.15 s + flight + ~0.85 s of burn ticks
  const b = burnView(e, sim.comps);
  assert.ok(b, "campfire ember applied burn");
  assert.equal(b!.kind, "burn");
  assert.ok((ctx.stats.damage.byDot.burn ?? 0) > 0, "burn ticks attributed to byDot.burn");
  assert.ok(ctx.stats.damage.dot >= ctx.stats.damage.byDot.burn!, "dot is the sum over byDot");
  assert.equal(ctx.stats.damage.byDot.frostbite ?? 0, 0, "campfire never records frostbite");
});

test("phase 8: burn ignores scalar statusResistance (resistAt none) and ticks at full dps", () => {
  assert.equal(DOT_RULES.burn.resistAt, "none", "§4.1: burn must NOT read statusResistance at tick");
  assert.equal(DOT_RULES.burn.softRoll, true);

  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  const e = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  const en = e.get(sim.comps.Enemy);
  en.statusResistance = 0.8; // would cut a resistAt:"tick" DoT down to 20 %
  en.immuneChance = 0;
  const mult = elementMultiplier(DOT_RULES.burn.element, en.element);

  const hp0 = e.get(sim.comps.Health).current;
  applyStackedDot(sim.comps, e, "burn", 5, 3, 7, ctx);
  assert.ok(burnView(e, sim.comps), "burn landed despite statusResistance 0.8");

  step(sim, ctx, 6); // 0.1 s
  const dealt = hp0 - e.get(sim.comps.Health).current;
  const expected = 5 * mult * 0.1; // NO (1 − 0.8) factor
  assert.ok(Math.abs(dealt - expected) < 1e-9, `burn ticks at full 5 dps × mult (got ${dealt}, expected ${expected})`);
});

test("phase 8: burn softRoll resist → no Dots entry, dotResistSeq.burn bumped, own source locked out", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  const e = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  e.get(sim.comps.Enemy).immuneChance = 0.5; // damped → 0.25

  const realRng = ctx.rng;
  ctx.rng = { next: () => 0 } as any; // 0 < 0.25 → resist
  try {
    applyStackedDot(sim.comps, e, "burn", 5, 3, 7, ctx);
  } finally {
    ctx.rng = realRng;
  }

  assert.equal(burnView(e, sim.comps), null, "resisted burn leaves no entry");
  const sr = e.get(sim.comps.StatusResist);
  assert.equal(sr.dotResistSeq.burn ?? 0, 1, "resist cue bumped per kind");
  assert.ok((sr.dotLockouts.burn?.length ?? 0) > 0, "burn lockout populated");
  assert.ok(
    sr.dotLockouts.burn.some((b: { id: number; t: number }) => b.id === 7 && b.t > 0),
    "the ignite's own source is locked out for resistLockout"
  );
  assert.equal((sr.dotLockouts.frostbite?.length ?? 0), 0, "no lockout leaks into another kind");
});

test("phase 8: frostbite never softRolls — immuneChance 1 still lands, ticks at (1 − statusResistance)", () => {
  assert.equal(DOT_RULES.frostbite.resistAt, "tick", "§4.1: frostbite applies (1 − res) at tick time");
  assert.equal(DOT_RULES.frostbite.softRoll, false, "§4.1: frostbite must NOT run the soft roll");

  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  const e = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  const en = e.get(sim.comps.Enemy);
  en.statusResistance = 0.5;
  en.immuneChance = 1; // 100 % — blocks a softRoll kind every single time

  let rolls = 0;
  const realRng = ctx.rng;
  ctx.rng = { next: () => { rolls++; return 0; } } as any;
  try {
    applyStackedDot(sim.comps, e, "frostbite", 4, 3, 9, ctx);
  } finally {
    ctx.rng = realRng;
  }

  assert.equal(rolls, 0, "frostbite must not consume the run rng");
  assert.ok(dotEntry(e, sim.comps, "frostbite"), "frostbite lands despite immuneChance 1");
  const sr = e.has(sim.comps.StatusResist) ? e.get(sim.comps.StatusResist) : null;
  assert.equal(sr?.dotResistSeq?.frostbite ?? 0, 0, "no resist cue for a non-rolling kind");
  assert.equal(sr?.dotLockouts?.frostbite?.length ?? 0, 0, "no lockout for a non-rolling kind");

  const mult = elementMultiplier(DOT_RULES.frostbite.element, en.element);
  const hp0 = e.get(sim.comps.Health).current;
  step(sim, ctx, 6); // 0.1 s
  const dealt = hp0 - e.get(sim.comps.Health).current;
  const expected = 4 * (1 - 0.5) * mult * 0.1;
  assert.ok(Math.abs(dealt - expected) < 1e-9, `frostbite ticks at 50 % dps (got ${dealt}, expected ${expected})`);
});

test("phase 8: applyStackedDot with sourceId 0 still softRolls; a resisted fresh ignite leaves no ghost", () => {
  // sourceId 0 is the empty-slot sentinel — it must NOT be mistaken for
  // "already applied" (applyStackedDot comment: "never treat 0 as applied").
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });

  // Resisted: immuneChance 0.5 → damped 0.25 > 0.1 → resist.
  const e = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  e.get(sim.comps.Enemy).immuneChance = 0.5;
  const realRng = ctx.rng;
  ctx.rng = { next: () => 0.1 } as any;
  try {
    applyStackedDot(sim.comps, e, "burn", 5, 3, 0, ctx);
  } finally {
    ctx.rng = realRng;
  }
  assert.equal(burnView(e, sim.comps), null, "resisted fresh ignite leaves no entry");
  assert.equal(e.has(sim.comps.Dots), false, "no ghost Dots component at all");
  const sr = e.get(sim.comps.StatusResist);
  assert.equal(sr.dotResistSeq.burn ?? 0, 1);
  assert.ok(
    sr.dotLockouts.burn.some((b: { id: number; t: number }) => b.id === 0 && b.t > 0),
    "the sentinel source 0 is locked out like any source");

  // Lands: 0.9 >= 0.25 → applies.
  const e2 = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);
  e2.get(sim.comps.Enemy).immuneChance = 0.5;
  ctx.rng = { next: () => 0.9 } as any;
  try {
    applyStackedDot(sim.comps, e2, "burn", 5, 3, 0, ctx);
  } finally {
    ctx.rng = realRng;
  }
  const b = burnView(e2, sim.comps);
  assert.ok(b, "unresisted fresh ignite applies");
  assert.equal(b!.damagePerSecond, 5);
  assert.equal(b!.remaining, 3);
  assert.equal(e2.get(sim.comps.StatusResist)?.dotResistSeq?.burn ?? 0, 0, "no cue when it lands");
});

test("phase 8: frostbite maxStacks 1 — a second source refreshes dps and extends remaining, never stacks", () => {
  assert.equal(DOT_RULES.frostbite.maxStacks, 1);

  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  const e = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000);

  applyStackedDot(sim.comps, e, "frostbite", 2, 1.0, 1, ctx);
  let fb = dotEntry(e, sim.comps, "frostbite")!;
  assert.equal(fb.damagePerSecond, 2);
  assert.equal(fb.remaining, 1.0);

  // No free slot (maxStacks 1) → the refresh path runs WITHOUT a roll.
  applyStackedDot(sim.comps, e, "frostbite", 5, 0.5, 2, ctx);
  fb = dotEntry(e, sim.comps, "frostbite")!;
  assert.equal(fb.damagePerSecond, 5, "max(dps/prevCount, unitDps) → 5, NOT 7");
  assert.equal(fb.remaining, 1.0, "remaining = max(1.0, 0.5) — the shorter source never shortens it");

  applyStackedDot(sim.comps, e, "frostbite", 1, 3.0, 3, ctx);
  fb = dotEntry(e, sim.comps, "frostbite")!;
  assert.equal(fb.damagePerSecond, 5, "max(5/1, 1) → 5 (a weaker source cannot dilute a strong one)");
  assert.equal(fb.remaining, 3.0, "remaining = max(1.0, 3.0) — a longer source extends it");
  assert.equal(dotEntry(e, sim.comps, "burn"), null, "other kinds untouched");
});

test("phase 8: frostbite expiry frame clamps the meter step — no false freeze on the last frame", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 50, seed: TEST_SEED });
  const e = spawnTestEnemy(sim, ctx, "grunt", "mid", 100000, 0); // speed 0 → stays put
  const en = e.get(sim.comps.Enemy);
  en.statusResistance = 0;
  en.immuneChance = 0;

  e.add(sim.comps.Slow, { factor: 0.5, remaining: 30 }); // slow outlives both frames
  e.add(sim.comps.Dots, {
    kinds: ["frostbite" as DotKind],
    dps: [1.2],
    remaining: [0.05], // < dt → the clamp path
    sources: [[0]],
  });
  e.add(sim.comps.Freeze, { meter: 0.9, meterPerSecond: 1.0, frozenFor: 0, thawFor: 0, resistSeq: 0 });

  // Frame 1: dt 0.2 > remaining 0.05. frost.ts runs IMMEDIATELY BEFORE dots.ts
  // and must clamp with the very same min(dt, remaining) the tick uses.
  sim.world.step(0.2, ctx);
  const fz = e.get(sim.comps.Freeze);
  assert.ok(Math.abs(fz.meter - 0.95) < 1e-9, `meter = 0.90 + 1.0 × 0.05 = 0.95 (got ${fz.meter})`);
  assert.ok(fz.meter < 1, "an unclamped dt would have reached 1.10 and triggered a freeze");
  assert.equal(fz.frozenFor, 0, "no false freeze on the expiry frame");
  assert.equal(e.has(sim.comps.Dots), false, "frostbite expired → entry dropped, Dots deleted");
  assert.ok((ctx.stats.damage.byDot.frostbite ?? 0) > 0, "the clamped tick still dealt damage");

  // Frame 2: no frostbite left → hard meter reset, then full component cleanup.
  sim.world.step(0.05, ctx);
  assert.equal(e.has(sim.comps.Freeze), false, "Freeze deleted once meter + timers are all zero");
});
