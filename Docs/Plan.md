A fast, extensible browser tower defense game for PC and mobile relies on keeping the simulation completely headless and keeping GPU draw calls under 100 per frame via instancing and procedural geometry.   1. Software StackAvoid heavy React-Three wrappers or full physics engines; tower defense games run on grid/path math and benefit from direct control over the render loop and memory allocation.LayerChoiceWhy It FitsBuild & LanguageVite + TypeScriptInstant HMR, strict typing for tower/wave schemas, and clean tree-shaking for small mobile payloads.3D EngineVanilla Three.js (WebGPURenderer w/ WebGL 2 fallback)Direct access to InstancedMesh, BatchedMesh, and TSL (Three Shading Language) without framework reconciliation overhead.Simulation / ECSbitECS (or custom SoA arrays)Stores entity state in contiguous TypedArray buffers (Float32Array, Uint16Array), eliminating garbage-collection pauses on mobile browsers.HUD & MenusPreact or Svelte + Zustand (vanilla)Renders crisp HTML/CSS menus, build bars, and upgrade panels above the <canvas>, updating only on discrete UI events rather than every frame.AudioHowler.js or Web Audio APIHandles mobile browser audio-unlock quirks and lightweight pitch-randomized SFX pools.2. Ground Setup & Extensible ArchitectureStructure the codebase into four decoupled layers so adding new towers, enemies, or maps only requires editing data definitions—never core engine code:Plaintextsrc/
├── data/               # Pure JSON/TS configs (towers, enemies, waves, maps)
├── sim/                # Headless fixed-timestep game logic (zero Three.js imports)
│   ├── world.ts        # bitECS world, TypedArray components, object pools
│   ├── spatial.ts      # Flat 2D spatial hash grid for O(1) target queries
│   └── systems/        # pathfinding, targeting, projectile, damage, waveSpawner
├── render/             # Visual projection reading sim state
│   ├── meshes.ts       # Procedural geometry builders + vertex color palettes
│   ├── batches.ts      # InstancedMesh / BatchedMesh managers per archetype
│   └── camera.ts       # Unified pointer/touch pan, zoom, and grid raycasting
└── ui/                 # DOM overlay subscribing to throttled sim snapshots
Fixed-Timestep Simulation: Run sim on a fixed accumulator (dt = 1 / 60 sec) separate from requestAnimationFrame. Changing game speed (1x, 2x, 3x) simply steps the simulation loop multiple times per render frame with deterministic results.Data-Driven Content: Define towers and enemies as composable descriptors:TypeScriptexport interface TowerDef {
  id: string;
  cost: number;
  range: number;
  cooldown: number;
  targeting: 'first' | 'strongest' | 'closest';
  payload: { type: 'projectile' | 'beam' | 'aoe'; damage: number; splashRadius?: number };
  meshRecipe: string; // Maps to procedural builder
}
Flow-Field or Precomputed Spline Pathing: For fixed-lane maps, precompute waypoint splines at level load. For maze-building TD maps, run BFS/Dijkstra once whenever a tower is placed or sold to update a Uint16Array direction field across the grid.3. Nice Graphics Without Heavy Asset CreationYou can achieve a polished "miniature tabletop diorama" aesthetic using zero external .glb models or image textures:Procedural Kitbashing: Assemble towers and enemies from Three.js primitives (CylinderGeometry, ConeGeometry, OctahedronGeometry, LatheGeometry, ExtrudeGeometry) with slight bevels. For example, a cannon tower is a beveled octagonal base, a rotating cylinder turret, and a tapered barrel.   Vertex Colors Over Textures: Assign face/vertex colors directly to BufferGeometry and share a single MeshStandardMaterial (roughness: 0.65, metalness: 0.15) across almost every mesh. Eliminating texture files cuts download size to a few hundred kilobytes and allows single-material batching.   Diorama Lighting & Framing:Place the playable map on a thick, floating terrain slab surrounded by a soft gradient sky and matching THREE.FogExp2 so the board reads like a physical board game.Use one DirectionalLight with a tight shadow-camera frustum covering only the playable grid, paired with a warm/cool HemisphereLight for ambient bounce.Procedural Shaders & Juice:Hit Flashes & Team Tints: Drive enemy flash-on-hit and status effects (slow/burn) through InstancedMesh.setColorAt() instead of swapping materials.Range Rings & Grid Cursors: Use a lightweight TSL/fragment shader with smoothstep rings and Fresnel edge glow rather than high-poly meshes.Procedural Motion: Animate turret recoil (spring lerp along local Z), enemy walk cycles (sinusoidal bob + tilt in the instance matrix), and burst particles (pooled InstancedMesh icosahedrons scaling to zero).4. PC & Mobile Performance PipelineMobile browsers are primarily bottlenecked by CPU draw-call overhead and fragment fill rate on high-DPI screens:   Aggressive Draw-Call Batching:Merge all static ground tiles, paths, and decorative rocks at level start using BufferGeometryUtils.mergeGeometries() (1 draw call).Render all enemies of a given shape via a single THREE.InstancedMesh (or mix shapes with THREE.BatchedMesh). Update transforms directly via instanceMatrix.array without allocating THREE.Matrix4 objects inside the frame loop.Pixel Ratio & Post-Processing Caps:Clamp device pixel ratio: renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)) (or 1.5 when mobile GPU is detected).If using selective bloom for lasers and crystals, run the bloom pass at half canvas resolution to cut fragment shader load by 75%.   Include a rolling frame-time monitor that automatically disables real-time shadows if average frame time exceeds 22 ms.Unified Touch & Mouse Input:Build a custom input controller on Pointer Events (pointerdown, pointermove, pointerup):1 pointer drag (> 8px threshold): Pan camera across the board.2 pointers: Pinch-to-zoom camera distance.Tap (< 8px movement): Raycast against the flat grid plane (y = 0 math intersection—faster than mesh raycasting) to select a tile and open a radial or bottom-docked build menu sized for thumb reach (>= 48px tap targets).5. Recommended Build OrderMilestone 1 — Headless Sim + Graybox Grid: Implement the grid, pathfinding, bitECS movement/targeting systems, and basic colored boxes on a merged floor mesh. Verify 500+ active enemies + projectiles run under 3 ms per tick.Milestone 2 — Unified Camera & Touch/Mouse Placement: Wire the pointer gesture state machine, grid snapping, ghost placement preview, and Preact HUD for building/upgrading towers.Milestone 3 — Procedural Art Pass: Replace boxes with kitbashed vertex-colored geometries, add directional shadows, diorama board base, hit-flash instance colors, and recoil/particle juice.Milestone 4 — Mobile Profiling & Data Expansion: Test on mid-range mobile hardware via remote DevTools, tune the dynamic quality tier, and scale out content in src/data/.


Recommended Save Setup (src/save/)
Split Meta-Progress from Active Run State

Meta-save (meta_v1): Unlocked towers, permanent upgrades, level stars, and graphics/audio settings. Write on level completion or shop purchase.

Run snapshot (active_run_v1): Current map ID, wave index, gold, lives, and the grid array of placed towers and upgrade tiers. Write automatically at the end of each wave so mobile players can close the browser and resume mid-match.

Direct Binary Serialization

Because IndexedDB stores ArrayBuffer objects natively, you can dump bitECS component TypedArray slices directly without JSON.stringify overhead or garbage collection spikes.

Prevent Mobile Browser Eviction

Call navigator.storage?.persist() on startup so mobile OS browsers (especially Android Chrome and iOS Home Screen PWAs) do not purge save data when device storage gets low.

Schema Versioning & Migrations

Always wrap saves with a schema version ({ version: 1, data: ... }) and run sequential upgrade functions (migrateV1toV2) on load so adding new towers or stats never invalidates existing saves.

Account-Free PC ↔ Mobile Transfer

Add a Copy Save Code / Import Save Code button in the settings menu that serializes the meta-save to compressed Base64. Players can move progress between PC and phone immediately without forcing sign-ups.



1. Headless Determinism & Automated Balancing
Seeded PRNG Only: Never call Math.random() inside src/sim/. Use a small deterministic generator (such as mulberry32) stored in your simulation state so crit rolls, splash spread, and wave variance behave identically across replays and resumed saves.

Headless Balance Tests: Because src/sim/ has zero Three.js or DOM imports, run Vitest scripts in Node to simulate 1,000 full matches in a few seconds. Log leaks per wave and gold-efficiency ratios across tower combinations to catch overpowered or useless towers before manual playtesting.

2. Mobile Browser & PWA Hardening
Mobile web games often feel fragile unless you lock down browser defaults:

Kill Browser Gestures: Set touch-action: none, overscroll-behavior: none, and user-select: none on html, body, and canvas. This prevents pull-to-refresh, edge-swipe back navigation, and accidental text selection during frantic wave micro.

Dynamic Viewport & Notch Padding: Size your root container to 100dvh (not 100vh) so mobile browser address bars never clip bottom build bars, and pad edge controls with CSS env(safe-area-inset-*) variables.

Wake Lock & Background Auto-Pause: Request navigator.wakeLock.request('screen') while a wave is running so phones do not dim mid-wave when the player is watching rather than tapping. Listen to document.visibilitychange to immediately pause the simulation and flush a save snapshot when the user switches tabs or locks their phone.

Offline PWA Support: Bundle vite-plugin-pwa with a precache manifest. After the first load, the game boots instantaneously and plays offline on flights or commutes.

3. High-FPS Audio & World Feedback
SFX Polyphony Caps: In late waves, 30 towers firing at once will clip audio output and spike mobile CPU usage. Enforce a per-sound rate limiter (for example, max 3 overlapping instances of the same shot or hit sound within 80 ms) paired with slight pitch jitter (0.92 to 1.08).

Instanced Floating Popups: Never create HTML/DOM elements for floating damage numbers or +10g kill popups—DOM reflows cause micro-stutters on mobile. Draw digits onto an offscreen 2D canvas texture atlas at startup and render popups using a single pooled InstancedMesh of camera-facing quads.

Pre-Wave Path Telegraphing: During the build phase, animate subtle moving chevrons or pulses along the upcoming wave's path so players can read spawn gates, lane splits, and choke points at a glance without checking a minimap.

4. Forgiving Touch UX & Built-In Dev Tooling
100% Pre-Wave Refund Window: Let players sell a newly placed tower for a full refund until the next wave starts (dropping to 70–80% afterward). On touchscreens, mis-taps happen constantly; a penalty-free undo window removes frustration.

Tap-Twice Placement on Mobile: On touch devices, tapping a tile should place a translucent ghost preview with its range ring first, requiring a second tap (or confirm button) to spend gold—while PC players can hover to preview and click once to build.

Query-Flagged Debug Overlay (?debug=1): Gate a lightweight debug panel behind a URL parameter that exposes renderer.info.render.calls, active entity counts, flow-field direction vectors, wave-skipping controls, and game-speed overrides (5x / 10x) for fast visual verification.



---

# Next Steps — Where We Are & What's Next

## Done so far
- **Milestone 1** (headless sim + graybox grid): complete.
- **Step 2** (all 5 items): complete — system order/kill rewards, ECS hot-path fix, range ring + tile preview + recoil, multi-wave scaling + game over/restart, and distinct procedural tower silhouettes. Type-checked and building.

## Recommended order for the remaining work

### Milestone 2 — Unified Camera & Touch/Mouse Placement (refinement) [DONE]
1. ✅ **Tap-Twice Placement on Mobile** — done in `src/main.tsx` (`pending` buffer; touch uses ghost+range ring on first tap, second tap confirms; PC single-click). `isTouch = matchMedia('(pointer: coarse)')`.
2. ✅ **100% Pre-Wave Refund Window** — done in `src/sim/build.ts` (`sellTower`: `refundFactor = ctx.betweenWaves ? 1.0 : 0.7`; refunds original cost + upgrades).
3. ✅ **Preact + Zustand HUD** — done in `src/ui/hud.tsx` + `src/ui/store.ts` (zustand/vanilla, re-renders only on subscribed slices). Type-checks clean.

### Milestone 3 — Procedural Art Pass (build on Step 2 item 5)
Implemented in stages; type-checks and builds clean.

**Stage 1 — PBR materials & lighting (DONE ✅)**
1. ✅ **Studio reflections** — `applyStudioEnvironment()` in `src/render/procedural.ts` (RoomEnvironment + PMREM, one-time at boot; `environmentIntensity = 0.35`).
2. ✅ **Procedural roughness/bump maps** — `makeNoiseTexture()` (deterministic LCG) on floor, ground, and path materials (`bumpScale: 0.02`).
3. ✅ **Mobile-safe crystal material** — `makeCrystalMaterial()` (`MeshPhysicalMaterial` clearcoat + iridescence, no multi-pass transmission); Frost towers use it.
4. ✅ **Sculpted floating island base** — subdivided `BoxGeometry` with deterministic noise displaced on bottom/sides only (top stays flat).
5. ✅ **Decorative rocks** — merged via `mergeGeometries()` (1 draw call), scattered deterministically on buildable tiles.

**Stage 3 — Combat feedback (DONE ✅)**
1. ✅ **Pooled burst particles** — `ParticleManager` (1024 max, 1 draw call, TetrahedronGeometry, gravity + fade-to-zero). Spawned on enemy death / projectile impact.
2. ✅ **Instance-color hit flashes + status tints** — `enemyColor()`: slow→cyan, burn→pulsing orange, damage flash→white (70 ms). Driven via `setColorAt`.
3. ✅ **Stretched tracer bolts** — `renderTracer()`: tapered cylinder oriented along velocity (quaternion compose), additive blending, for Sniper/Frost.

**Remaining (next)**
1. ⬜ **Pre-wave path telegraphing** — animated chevrons/pulses along the upcoming wave's path (onBeforeCompile `uTime` shader on `pathMat`).
2. ⬜ **Targeted raymarching hero object** — 16-step SDF vortex shader on a single sphere over the Base Core (optional, hero-only).
3. ⬜ **Mobile-safe selective bloom** — EffectComposer → UnrealBloomPass (threshold 0.85, half-res) + dynamic shadow toggle (see Milestone 4).

### Milestone 4 — Mobile Profiling & Data Expansion
1. Dynamic quality tier: auto-disable real-time shadows when avg frame time > 22 ms.
2. Clamp pixel ratio (`min(devicePixelRatio, 2)`), half-res bloom if added.
3. Scale content in `src/data/` (more towers, enemies, maps).

### Save System (from "Recommended Save Setup")
1. Split meta-save (`meta_v1`) from run snapshot (`active_run_v1`).
2. Direct ArrayBuffer/IndexedDB binary serialization of bitECS TypedArray slices.
3. `navigator.storage?.persist()` on startup; schema versioning + migrations.
4. Copy/Import Save Code (compressed Base64) for PC ↔ mobile transfer.

### Hardening & Polish (from "Mobile Browser & PWA Hardening", "High-FPS Audio", "Dev Tooling")
1. **PWA**: `vite-plugin-pwa` precache manifest for offline boot.
2. **Browser defaults**: `touch-action: none`, `overscroll-behavior: none`, `user-select: none`; `100dvh` root; `env(safe-area-inset-*)` padding; `navigator.wakeLock` during waves; auto-pause + save on `visibilitychange`.
3. **Audio**: SFX polyphony cap (max 3 overlapping instances / 80 ms) + pitch jitter (0.92–1.08).
4. **Instanced floating popups**: draw damage/gold numbers onto an offscreen 2D canvas texture atlas, render via a pooled camera-facing quad InstancedMesh (no DOM reflow).
5. **Headless determinism**: seeded PRNG (mulberry32) in `src/sim/`, no `Math.random()` in sim; Vitest balance tests (1,000 simulated matches).
6. **Debug overlay** gated behind `?debug=1`: `renderer.info.render.calls`, entity counts, wave-skip + 5x/10x speed overrides.

## Suggested immediate next item — DONE ✅
Tap-Twice Mobile Placement → 100% pre-wave refund window → Preact/Zustand HUD. All three implemented and type-checking clean.

### Next: **Milestone 3 — Procedural Art Pass** (see `Docs/Step3.md`)
✅ Stages 1 & 3 done (studio env, crystal material, sculpted island, rocks, particles, hit-flash/status tints, tracer bolts).

### Suggested immediate next item
**Pre-wave path telegraphing** — animated chevrons/pulses along the upcoming wave's path via an `onBeforeCompile` `uTime` shader injected into `pathMat` in `scene.ts`. Builds on the existing InstancedMesh path tiles. Then optional: raymarching hero vortex over the Base Core, then Milestone 4 selective bloom + dynamic quality tier.
