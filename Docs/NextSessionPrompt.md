# Handoff Prompt — paste this into the next session

Continue the refactor of this Tower Defense codebase (C:/Users/Chrizz/Desktop/GAMEDEV/TDG).
The full plan with checkboxes lives in **Docs/RefactorPlan.md** — read it first.

## Status so far (do not redo)
- **Phase 1 ✅ DONE.** `TargetingMode` now lives in `src/data/types.ts` (merged with
  the old duplicate `Targeting` union). `src/sim/` has zero imports from `ui/` or
  `render/`. Headless test exists at `src/sim/sim.test.ts`, run with `npm test`
  (node --test, no vitest). Note: `src/sim/ecs.ts` had its constructor parameter
  property expanded to explicit fields because Node's strip-only TS mode rejects
  `constructor(private ...)` — don't reintroduce parameter properties in sim files.
- **Balance change (intentional, not refactor):** kill reward curve in
  `src/sim/systems/waveSpawner.ts` changed from pure taper to
  `reward * (1 + (w-1)*0.04) / (1 + (w-1)*0.02)` — waves pay slightly more mid/late game.
- **Phase 2.1 ✅ DONE, browser-verified.** `src/render/placement.ts` (`PlacementController`)
  owns hover raycasting, tile highlight, range ring, build mode. `game.ts` keeps thin
  delegation wrappers (`setHover`, `setPlacement`, ...) so `main.tsx` never changed.
- **Phase 2.2 ✅ DONE, pending browser check.** `src/render/selection.ts`
  (`SelectionController`) owns selected-tile state, float-panel pinning
  (`updateFloatPanel`), "Lv N" tier badges (`updateTierBadges`), and `spawnLevelPop`.
  `PlacementController.update(selectionInfo | null)` — selection wins the range ring
  over the build preview (single shared ring mesh, preserved priority).

Current sizes: game.ts 816 lines, placement.ts 148, selection.ts 123.

## Next task: Phase 2.3 — extract ECS-to-Render Sync → `src/render/entitySync.ts`

Extract from `src/render/game.ts` (read it fully first):
1. The enemy loop in `renderFrame()` (section "1. Enemies"): world.query over
   Enemy/Movable/Position, fleet.upsert, enemyColor/flash logic, HP-bar billboard
   placement, frost aura particles, death-burst detection via prevEnemyMeta diffs.
2. The projectile loop (section "2. Projectiles"): per-visual switch
   (bomb/bullet/frost/shell), renderBolt helper, impact VFX via prevProjMeta diffs.
3. The tower loop (section "4. Towers"): instanced tower meshes, tier attachments,
   turret yaw smoothing (towerYaw/towerHoldYaw/towerIdleT maps, turnToward,
   IDLE_HOLD/TURN_RATE constants), muzzle glow, activeTowerIds tracking + pruning.

Rules (strict):
- ONE extraction per step. Pure code movement only — behavior must be identical.
- Keep `main.tsx` untouched; `game.ts` may keep delegation wrappers.
- game.ts should end as a ~300–400 line lifecycle & frame-loop coordinator that
  creates controllers, owns scene/renderer setup, and calls the sync modules.
- Optional per the plan: introduce a read-only `SimSnapshot` interface in
  `src/data/types.ts` (Phase 2.4) — only if it doesn't complicate 2.3.
- After the edit, ALL gates must pass: `npx tsc --noEmit`, `npm test`,
  `npm run build`. Then update the checkbox in Docs/RefactorPlan.md and ask the
  user for a browser check before Phase 2.4/3.

## Verification gates (every step)
`npx tsc --noEmit` → `npm test` → `npm run build`. Zero errors before moving on.
Browser test is the user's job; ask, don't assume.