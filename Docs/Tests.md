 Step 6 — unfinished checks (completed)

 - Cannon stats confirmed (types.ts:346): cooldown 1.2 s, dmg 12, range 2.5, projectile speed 24 → grunt (20 HP) dies in 2 hits. Empirically verified
   via the new e1Bound assertion: bind happens (~frame 488) before the killing second shot (~frame 553), so Test 10 no longer has a false-pass window.
 - System order confirmed (systems/index.ts): garrison → npcCombat → warmth → blockerCombat → movement → targeting → attack → projectile → waveSpawner →
   cleanup, with early-tick systems (position integration + status decay) running before all of them — this drove the 1-frame velocity-lag handling in
   the new frost test.
 - projectile.ts read in full: recordDeath, applyStatus (resistance applied at hit time), aggroFromSource all confirmed.

 Edits applied

 Section 1 — test bugs (8 fixes):
 1. Test 15: step(sim, ctx, 120) before the hysteresis assertion + asserts for both e1→guardA and e2→guardB
 2. Test 15: new assert that e2 stays bound to guardB after e1's rebind (2 of maxEngaged 2)
 3. Test 10: e1Bound flag tracked per-frame, asserted before e1Dead
 4. Test 24 sim1: thrower current and max = 100000 (kills the 1-HP razor margin)
 5. Test 21: SnapshotDeath.id added (types.ts, pushed in attack.ts + projectile.ts); corpse check now matches en.id === d.id
 6. Test 30: th.max = 100000 too (survives a future Lv1 warmth heal clamping via Math.min)
 7. Non-null assertions: r3.entity!.id + buildingAt(sim, 6, 5)! in tests 12–15, 17
 8. Test 1: sawKill from ctx.deathEvents.length + kept final gold assertion

 Section 2: Docs/Scaling and Stats.md §1.5 critCore line corrected to ×2.1 tower max (the ×3.0 wording only fits a hypothetical ×2.0-base tower).

 Section 3 — frost trap + baseline:
 - spawnTestEnemy now reads ENEMY_DEFS[defId].statusResistance ?? 0 (grunt/runner have no field → behavior-preserving; tank gets its 0.5)
 - New frost baseline test running end-to-end through the real tower pipeline: asserts slow kind, 1.5 s duration, factor = 0.5 × (1 − res) exactly, and
   60-frame movement dx within ±2 % — grunt at 50 % speed, tank at 75 % (proves resistance isn't inverted before the FrostPlan rework)

 Section 4 — stale comments: FRAMES = 10 s, TEST_SEED comment lists the 5 verified build tiles, Test 9 ≈30 dmg, Test 17 // 12s, Test 31 "östlich".

 Verification

 - node --test src/sim/sim.test.ts: 33/33 pass (32 original + frost baseline)
 - npm run typecheck (tsc --noEmit, strict): clean

 Intentionally left out of scope (per plan): Bomber splash, Sniper strongest-targeting, startWave composition, and mid-wave sell-refund baseline tests —
 those remain as future coverage gaps alongside the actual Frost rework.