// Headless sim smoke tests — proves src/sim/ runs with zero DOM/Three.js deps
// and, since Phase 3.2, with fully injected sim bundles (no singletons).
// Run with: npm test  (node --test; Node >= 22.6 strips types natively)
import { test } from "node:test";
import assert from "node:assert";

import { createSim } from "./sim.ts";
import { createRng } from "./rng.ts";
import { buildContext, startWave } from "./context.ts";
import { placeTower } from "./build.ts";
import { buildSnapshot } from "./snapshot.ts";

const DT = 1 / 60;
const FRAMES = 300; // 5 simulated seconds

test("init map, place one tower, tick 300 frames", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 20 });

  // Cannon beside the row-3 corridor so enemies walk through its range.
  const res = placeTower(sim, ctx, 5, 2, "cannon");
  assert.equal(res.ok, true, `placement failed: ${res.reason}`);
  const tower = res.entity!;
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
    // Kill rewards are the only source of gold gain in the sim (cleanup.ts),
    // so rising gold proves the tower actually killed something.
    if (ctx.gold > goldAfterBuild) sawKill = true;
  }

  assert.ok(sawEnemy, "no enemies spawned during the wave");
  assert.ok(sawTargeting, "tower never acquired a target");
  assert.ok(sawProjectile, "tower never fired a projectile");
  assert.ok(sawKill, "tower never killed an enemy");
});

test("world.clear bumps generation and recycles entity IDs", () => {
  const sim = createSim();
  const genBefore = sim.world.generation;
  sim.world.clear();
  assert.ok(sim.world.generation > genBefore, "clear() must bump generation");
  // IDs restart at 1 after a reset — render-side bookkeeping keys off the
  // generation counter so stale per-ID state never leaks across a restart.
  const ctx = buildContext("plain-01", { gold: 500, lives: 20 });
  const res = placeTower(sim, ctx, 5, 2, "cannon");
  assert.equal(res.ok, true);
  assert.ok(res.entity!.id < 10, "entity IDs should restart low after clear");
});

test("buildSnapshot exposes render-readable state without world access", () => {
  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 500, lives: 20 });
  const res = placeTower(sim, ctx, 5, 2, "cannon");
  assert.equal(res.ok, true);
  startWave(ctx);
  for (let frame = 0; frame < 120; frame++) {
    sim.world.step(DT, ctx);
    const snap = buildSnapshot(sim);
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
  assert.ok(buildSnapshot(sim).enemies.length > 0 || ctx.lives < 20, "wave should have progressed");
});

test("two sims run independently (singleton decoupling proof)", () => {
  const simA = createSim();
  const simB = createSim();
  const ctxA = buildContext("plain-01", { gold: 500, lives: 20 });
  const ctxB = buildContext("plain-01", { gold: 500, lives: 20 });

  const resA = placeTower(simA, ctxA, 5, 2, "cannon");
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