// Headless sim smoke test — proves src/sim/ runs with zero DOM/Three.js deps.
// Run with: npm test  (node --test; Node >= 22.6 strips types natively)
import { test } from "node:test";
import assert from "node:assert";

import "./systems/index.ts"; // registers all sim systems
import { world, resetWorld, Tower, Enemy, Position, Health, Projectile } from "./world.ts";
import { buildContext, startWave } from "./context.ts";
import { setContext } from "./ctxRef.ts";
import { placeTower } from "./build.ts";
import { buildSnapshot } from "./snapshot.ts";

const DT = 1 / 60;
const FRAMES = 300; // 5 simulated seconds

test("init map, place one tower, tick 300 frames", () => {
  resetWorld();
  const ctx = buildContext("plain-01", { gold: 500, lives: 20 });
  setContext(ctx);

  // Cannon beside the row-3 corridor so enemies walk through its range.
  const res = placeTower(ctx, 5, 2, "cannon");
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
    world.step(DT);

    for (const e of world.query(Enemy, Position, Health)) {
      const p = e.get(Position);
      const hp = e.get(Health);
      assert.ok(Number.isFinite(p.x) && Number.isFinite(p.y), `NaN enemy position on frame ${frame}`);
      assert.ok(hp.current <= hp.max, "enemy HP above max");
      sawEnemy = true;
    }
    if (tower.get(Tower).targetId != null) sawTargeting = true;
    if (world.query(Projectile).length > 0) sawProjectile = true;
    // Kill rewards are the only source of gold gain in the sim (cleanup.ts),
    // so rising gold proves the tower actually killed something.
    if (ctx.gold > goldAfterBuild) sawKill = true;
  }

  assert.ok(sawEnemy, "no enemies spawned during the wave");
  assert.ok(sawTargeting, "tower never acquired a target");
  assert.ok(sawProjectile, "tower never fired a projectile");
  assert.ok(sawKill, "tower never killed an enemy");
});

test("resetWorld bumps generation and recycles entity IDs", () => {
  const genBefore = world.generation;
  resetWorld();
  assert.ok(world.generation > genBefore, "clear() must bump generation");
  // IDs restart at 1 after a reset — render-side bookkeeping keys off the
  // generation counter so stale per-ID state never leaks across a restart.
  const ctx = buildContext("plain-01", { gold: 500, lives: 20 });
  setContext(ctx);
  const res = placeTower(ctx, 5, 2, "cannon");
  assert.equal(res.ok, true);
  assert.ok(res.entity!.id < 10, "entity IDs should restart low after reset");
});

test("buildSnapshot exposes render-readable state without world access", () => {
  resetWorld();
  const ctx = buildContext("plain-01", { gold: 500, lives: 20 });
  setContext(ctx);
  const res = placeTower(ctx, 5, 2, "cannon");
  assert.equal(res.ok, true);
  startWave(ctx);
  for (let frame = 0; frame < 120; frame++) {
    world.step(DT);
    const snap = buildSnapshot();
    assert.equal(snap.generation, world.generation);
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
  assert.ok(buildSnapshot().enemies.length > 0 || ctx.lives < 20, "wave should have progressed");
});