# Step 2 — Status: ✅ DONE (verified)

> Audited against the codebase: all 5 items confirmed in code
> (`cleanup.ts`, ECS `alive` set, range ring/recoil in `game.ts`, wave scaling + restart,
> tower silhouettes in `meshes.ts`), plus tap-twice mobile placement (`main.tsx`),
> 100% pre-wave refund (`build.ts`), and Preact/Zustand HUD (`hud.tsx` + `store.ts`).
> Moved to `Docs/Done/`.

# Step 2 — Simulation & Render Improvements

All 5 items below are **implemented, type-checked (`npx tsc --noEmit` clean), and building (`npx vite build` succeeds)**.

---

## 1. Fix System Execution Order & Centralize Kill Rewards — ✅ DONE

**Files:** `src/sim/systems/cleanup.ts` (new), `src/sim/systems/index.ts`, `src/sim/systems/movement.ts`, `src/sim/world.ts`

- `movement.ts` marks leaked enemies `Dead` directly (`e.add(Dead, null)`) instead of setting `Health.current = 0`, so towers can't target enemies that already reached the base.
- `cleanup.ts` (imported **last** in `systems/index.ts`) holds the `Health <= 0` check — awards `ctx.gold += e.get(Enemy).reward` once when `!e.has(Dead)`, then adds `Dead` — plus the `Dead` purge system.

## 2. Eliminate Hot-Path Allocations in `src/sim/ecs.ts` — ✅ DONE

- `ECSWorld` tracks a private `alive = new Set<EntityId>()` (populated in `createEntity()`, removed in `removeEntity()`, cleared in `clear()`), so `getEntity(id)` is O(1) via `alive.has(id)`.
- `match()` no longer copies/sorts the component array; `with`/`without` opts are spread once inside `defineSystem()`.

## 3. Add Range Ring, Tile Placement Preview & Firing Recoil — ✅ DONE

**Files:** `src/render/game.ts`, `src/sim/world.ts`, `src/render/camera.ts`, `src/main.ts`

- **Tile highlight** (`tileMesh`): a flat `BoxGeometry` just above the ground, tinted **green** when `canPlaceAt(ctx, col, row)` is true and **red** when blocked.
- **Range ring** (`rangeRing`): a flat `RingGeometry` whose outer radius scales to the tower `range`. Priority: selected tower's own ring, else the ring follows the hover tile when a tower is chosen for placement.
- **Recoil decay** in `world.ts`'s tower cooldown system: `t.recoil = Math.max(0, t.recoil - dt * 6)`.
- **Recoil render** in `game.ts`: towers upsert with `scale = 1 + recoil * 0.15` for instant firing feedback, zero extra draw calls.
- `camera.ts` gained an `onHover` pointer-move hook; `main.ts` wires `setHover`, `setPlacement`, `clearPlacement`, `setSelectedTile`, `clearSelected`.

## 4. Multi-Wave Scaling & Game Over State — ✅ DONE

**Files:** `src/sim/context.ts`, `src/sim/runner.ts`, `src/ui/hud.ts`, `src/main.ts`

- **Wave scaling** in `startWave()`: each group's count is scaled by `Math.round(g.count * (1 + (ctx.waveIndex - 1) * 0.25))` (wave 2 = +25%, wave 3 = +50%, …).
- **Wave-clear bonus** via new `waveClearBonus(ctx)` = `20 + ctx.waveIndex * 5`, awarded in `ctx.onWaveCleared` (wired in `main.ts`).
- **Game over**: `runner.ts` stops stepping when `ctx.lives <= 0` (final frame stays rendered) and exports `stopSim()`.
- **Restart**: `hud.ts` gained a Restart button (shown only on game over); `main.ts` `restart()` stops the sim, `resetWorld()`, rebuilds a fresh ctx (gold 200 / lives 20), resets placement/selection, and resumes.

## 5. Distinct Procedural Tower Silhouettes — ✅ DONE

**Files:** `src/render/meshes.ts` (new), `src/render/game.ts`

- New `buildTowerMesh(recipe)` builds each tower from Three.js primitives and merges them with `mergeGeometries()` (from `three/examples/jsm/utils/BufferGeometryUtils.js`):
  - **cannon**: fat octagonal base + wider turret + short thick cone barrel
  - **sniper**: tall thin base + tall thin turret + long thin barrel
  - **bomber**: wide short base + dome + short fat barrel
  - **frost**: small base + octahedron crystal spire
  - fallback box for unknown recipes
- `game.ts` now uses a per-recipe `Map<string, InstancedManager>` (cannon/sniper/bomber/frost), all sharing one `MeshStandardMaterial`. Colors are still applied per-instance via `setColorAt`, so all four tower types render in **4 draw calls total**.

---

### Status: Step 2 complete. Next → Milestone 3+ in `Docs/Plan.md`.
