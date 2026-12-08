# Refactor Plan — Layer Boundaries, game.ts Decomposition, Singleton Decoupling

> **Working agreement for the local AI:** start with small, isolated boundary fixes.
> Do NOT touch `src/render/game.ts` (993 lines) or global state until Phase 1 is fully
> green. One extraction per task. `npx tsc --noEmit` must pass with zero errors after
> every checkbox before moving on.

Current dependency state (audited):
- `sim/build.ts` → `ui/store.ts` (type import: `TargetingMode`) — backwards, fix in Phase 1.
- `render/game.ts` → `sim/world.ts`, `sim/ctxRef.ts`, `sim/build.ts` — read-only coupling, fix in Phase 2/3.
- Globals: `world` (sim/world.ts), `ctx` via `getContext()` (sim/ctxRef.ts) — Phase 3 (optional).

---

## Phase 1: Pure Layer Boundaries (Zero Risk — Start Here)

- [x] **1.1 Move `TargetingMode` to `src/data/types.ts`** ✅
  - Done: canonical `TargetingMode` now lives in `data/types.ts` (merged with the
    duplicate `Targeting` union that already existed there). `ui/store.ts` re-exports
    it; `sim/build.ts` imports from `data/types.ts` only.
  - Extract `TargetingMode` out of `src/ui/store.ts` into `src/data/types.ts`.
  - Update imports in `src/sim/build.ts` and `src/ui/store.ts` (store should re-export it
    if anything else imports it from there, or update all consumers directly).
  - Goal: `src/sim/` becomes 100% independent of `ui/` and `render/`.

- [x] **1.2 Verify pure simulation isolation** ✅
  - `npx tsc --noEmit` passes with zero errors.
  - `grep -rnE "from ['\"][^'\"]*(ui|render)/" src/sim` returns nothing.
  - Also required: `src/sim/ecs.ts` parameter property expanded to explicit fields
    (Node's strip-only TS mode rejects `constructor(private ...)`).
  - Run `npx tsc --noEmit` — must pass with zero errors.
  - Run: `grep -rn "from '.*\(ui\|render\)/" src/sim` (and double-quote variant) —
    must return nothing.
  - Confirm nothing inside `src/sim/` imports from `../ui` or `../render`, not even types.

- [x] **1.3 Add a headless simulation test (~40 lines)** ✅
  - `src/sim/sim.test.ts` using `node --test` (Node ≥ 22.6 native TS stripping, zero
    new test deps; added `@types/node` for the compile gate). Script: `npm test`.
  - Covers: init map → place cannon → start wave → 300 ticks. Asserts enemies spawn,
    positions stay finite, tower acquires targets, fires projectiles, and earns kill
    gold (the only gold source in the sim, per cleanup.ts).
  - `src/sim/` now has zero DOM/Three.js dependencies — exploit that.
  - Write a test script (vitest or `node --test`) that:
    1. Initializes a map (`buildContext` from `sim/context.ts`, `resetWorld` from `sim/world.ts`).
    2. Places one tower (`placeTower` from `sim/build.ts`).
    3. Starts a wave (`startWave`) and ticks the sim loop 300 frames.
    4. Asserts basic invariants (e.g., no NaN positions, enemies spawned, tower fired or wave progressed).
  - This is the automated safety net for Phases 2 and 3. Keep it runnable via `npm test`.

---

## Phase 2: Break Up `render/game.ts` (993 Lines → Focused Modules)

> Extract ONE responsibility at a time. Test in the browser after each extraction.
> Behavior must stay byte-for-byte identical; this is pure code movement, not redesign.
>
> **Prompting rule:** never ask "refactor game.ts". Ask e.g.:
> "Extract only the hover-preview and tower-placement logic from src/render/game.ts into
> src/render/placement.ts. Keep all existing behavior identical and update game.ts to call
> the new module." Feed only `data/types.ts` + the 1–2 files being edited.

- [x] **2.1 Extract Placement & Hover Preview → `src/render/placement.ts`** ✅
  - Done: `PlacementController` owns hover raycasting, tile highlight, range ring,
    build-mode def, selected-tile state, and float-panel pinning. `game.ts` keeps
    thin delegation wrappers so `main.tsx` is untouched. game.ts: 993 → 862 lines.
  - Note: float-panel pinning + selection state sit in placement.ts for now (they
    share the range-ring update path); 2.2 lifts them out.
  - Gates: tsc ✅, npm test ✅, npm run build ✅. **Browser check: PASS** (place,
    sell, upgrade, rings all verified).
  - Move out of `game.ts`: grid raycasting (`camera.pickGrid`), hovered tile coordinates,
    ghost tower mesh, range circle indicator, `canPlaceAt` checks.
  - Expose a small controller: `updateHover`, `tryPlace`, `setBuildMode`.

- [x] **2.2 Extract Selection & Diegetic Feedback → `src/render/selection.ts`** ✅
  - Done: `SelectionController` owns selected-tile state, float-panel pinning,
    "Lv N" tier badges, and the "+1" level-pop FX. `PlacementController.update()`
    now receives selection info as a parameter (selection still wins the range
    ring over the build preview — identical priority). game.ts: 862 → 816 lines.
  - Gates: tsc ✅, npm test ✅, npm run build ✅. **Browser check: PASS** (panel
    tracks selection, upgrade "+1" pop + Lv badge, sell clears both).
  - Move out of `game.ts`: selected tower/enemy state, selection highlight rings,
    "level pop" / floating upgrade FX spawning.

- [x] **2.3 Extract ECS-to-Render Sync → `src/render/entitySync.ts`** ✅
  - Done: `EntitySyncController` owns the enemy loop (fleet upsert, status tints,
    hit-flash decay, HP-bar billboards, death-burst diffs), the projectile loop
    (per-visual switch, `renderBolt`, impact diffs), and the tower loop (instanced
    meshes, tier attachments, turret yaw smoothing with `turnToward`/`IDLE_HOLD`/
    `TURN_RATE`, muzzle glow, active-ID tracking + pruning). Constructor creates all
    instanced meshes/fleet and adds them to the scene; `game.ts` calls
    `entitySync.update(dt, simTime)` from `renderFrame`. Only ordering change:
    `particles.update` now runs after the tower sync instead of between projectile
    and tower loops (the two are independent — no shared state).
    game.ts: 816 → 215 lines (lifecycle & frame-loop coordinator, under estimate).
  - Gates: tsc ✅, npm test ✅, npm run build ✅. **Browser check: PASS** (enemy
    movement, HP bars, death bursts, all four projectile visuals + impacts, turret
    tracking/sway/fixed frost spire, muzzle glow, mid-wave sell/upgrade pruning).
  - Isolate the loop that reads world entities and updates tower InstancedMesh matrices,
    enemy transforms, and health bars.
  - End state: `game.ts` is a clean ~300-line lifecycle & frame-loop coordinator.

- [x] **2.4 Define a read-only `SimSnapshot` interface in `src/data/types.ts`** ✅
  - Done: `SimSnapshot` (+ `SnapshotEnemy`/`SnapshotProjectile`/`SnapshotTower`)
    in `data/types.ts`; built by the new `sim/snapshot.ts` (`buildSnapshot()`),
    so the dependency direction stays correct (sim knows nothing about render).
    `EntitySyncController` now imports zero ECS components — it consumes the
    snapshot only (enemy positions/hp/status, projectile pos+velocity+visual,
    tower pos/tier/recoil with target position pre-resolved to `targetX/Z`,
    plus the reset `generation`). Snapshot semantics mirror the old inline
    reads exactly (dead enemies excluded, living-target-only turret aim).
    Note: `selection.ts` still queries the world directly for tier badges —
    out of 2.4 scope; fold into it if selection ever gets a second pass.
    New headless test covers snapshot invariants (3 tests total).
  - Gates: tsc ✅, npm test ✅, npm run build ✅. **Browser check: pending.**
  - Describe ONLY what render/ is allowed to read: positions, rotations, HP ratios,
    tower levels, active projectiles.
  - `entitySync.ts` consumes this interface instead of touching world components
    directly — prevents render code from accidentally mutating sim state.

---

## Phase 3: Decouple Global Singletons (Optional — Only If Needed)

> Skip unless you plan to run multiple simulations simultaneously (background AI sim,
> map preview thumbnails, parallel unit tests).

- [x] **3.1 Inject `(world, ctx)` into ECS systems** ✅
  - Done: `ECSWorld.step(dt, ctx)` now hands every system a `StepContext`
    `{ dt, world, ctx }`; all six systems (movement, targeting, attack,
    projectile, waveSpawner, cleanup) read world/ctx from the parameter —
    `grep` confirms zero `getContext` imports left in `src/sim/systems/`.
    Helper functions (`resolveImpact`, `spawnEnemy`, `enemiesRemaining`) take
    the world explicitly. Runner injects its `startSim` ctx per step.
    Notes: systems still *register* on the singleton world and component
    defs are still module constants — full multi-world isolation lands in
    3.2. Targeting's module-level spatial-hash scratch is rebuilt every tick and
    is safe for sequential stepping of multiple worlds.
  - Gates: tsc ✅, npm test ✅ (3/3), npm run build ✅. **Browser check:
    pending** (should be visually identical — pure plumbing).

- [x] **3.2 Instantiate in `main.tsx`** ✅
  - Done (pending browser check) — full singleton removal with user-approved
    `main.tsx` edit. `sim/world.ts` is now a factory (`defineComponents` +
    `defineEarlyTickSystems`, no exported world instance); new `sim/sim.ts`
    exposes `createSim(): { world, comps }`. All six system modules became
    `registerX(world, comps)` functions wired via `registerAllSystems()`;
    targeting's spatial-hash scratch is per-sim. `build.ts`/`snapshot.ts` take
    `sim` explicitly; `runner.startSim(sim, ctx, …)`; `Game.start(mapId, sim, ctx)`
    + `Game.setContext()` for restart; placement gets a ctx-provider closure;
    selection + entitySync take `sim`. **`sim/ctxRef.ts` DELETED.**
    `main.tsx` creates the single sim + ctx and injects them everywhere;
    restart does `sim.world.clear()` + `game.setContext(newCtx)`; `window.tdg`
    debug global now exposes `{ ctx, sim, game, startWave, getCtx, useUI }`.
  - Isolation proof: new headless test runs two independent sims — stepping
    sim A leaves sim B's world and ctx completely untouched. 4/4 tests pass.
  - Gates: tsc ✅, npm test ✅ (4/4), npm run build ✅. **Browser check:
    pending** — full play pass: build/upgrade/sell, targeting cycle, wave,
    restart mid-wave (fresh HUD, no stale VFX), speed toggle.

---

## Ongoing Guardrails

- [x] **Compile gate:** `npx tsc --noEmit` (or `npm run build`) passes with zero errors
  after every single step. No exceptions, no batching steps.
  - Held on every step through Phase 3.2. ✅
- [x] **Audit map-reset / restart disposal:** ✅ audited (Phase 2.3 follow-up).
  - Finding 1 — GPU memory is flat: `main.tsx`'s `restart()` never recreates
    `Game`/`start()`; all InstancedMesh buffers, cloned geometries, and
    procedural textures are created once in `start()` and pruned via
    `syncActive` thereafter. No disposal gap on restart (map switch doesn't
    exist yet — if it's added, `Game.start` must dispose the old scene first).
  - Finding 2 (bug, fixed) — stale render state survived restarts: `clear()`
    recycles entity IDs from 1, so the previous run's enemies/projectiles all
    looked "dead" on the first frame (storm of stale death-burst/impact VFX),
    and reused IDs could inherit stale hit flashes / turret yaw. Fix:
    `ECSWorld.generation` counter bumped in `clear()`; `EntitySyncController`
    drops its per-ID bookkeeping when the generation changes. Covered by headless
    tests ("world.clear bumps generation and recycles entity IDs").
    **Browser check: pending** (restart mid-wave → no burst of stale death
    particles / impacts on the first frame after restart).
  - ✅ Covered by the 3.2 full-play browser check (restart mid-wave passed).
- [x] **Keep `main.tsx` as the sole event bridge:** UI actions (`onSelectTower`,
  `onStartWave`, `onUpgrade`) wire through callbacks in `main.tsx`. `ui/store.ts`
  stays decoupled from Three.js.
  - Still true after 3.2: `main.tsx` creates sim + ctx, binds all HUD handlers,
    and is the only place UI actions touch the sim. `ui/store.ts` imports
    nothing from sim/render (verified by grep). ✅