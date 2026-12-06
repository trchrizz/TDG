# Step 1 — Status: ✅ DONE (verified)

> Audited against the codebase: folder structure, headless sim, fixed-timestep runner,
> spatial hash, ECS and systems all present; `npx tsc --noEmit` clean.
> Moved to `Docs/Done/`.

 Scaffolding is complete and building cleanly. Here's where things stand.

 Done

 Folder structure from plan.md created under src/, plus a working Vite + TypeScript project:

 ```
   src/
   ├── data/types.ts        # tower/enemy/wave/map schemas + content
   ├── sim/                 # headless sim (zero Three.js imports)
   │   ├── ecs.ts           # tiny allocation-conscious ECS (the "custom SoA" option)
   │   ├── world.ts         # bitECS-style world, components, systems
   │   ├── spatial.ts       # flat 2D spatial hash for O(1) target queries
   │   ├── context.ts       # run state (gold/lives/wave) + map loading
   │   ├── build.ts         # place / upgrade / sell towers
   │   ├── runner.ts        # fixed-timestep accumulator (1/60s, 1x/2x/3x)
   │   └── systems/         # movement, targeting, attack, projectile, waveSpawner
   ├── render/              # visual projection (only place Three.js is imported)
   │   ├── renderer.ts      # WebGL2 renderer
   │   ├── scene.ts         # diorama board, floor, path, lights, fog
   │   ├── batches.ts       # InstancedMesh managers per archetype
   │   ├── camera.ts        # pan/zoom/tap-to-grid raycasting
   │   └── game.ts          # reads sim state each frame → instanced meshes
   └── ui/hud.ts            # DOM overlay (Preact/Zustand is Milestone 2)
 ```

 Fixes applied this session

 - ECS encapsulation: Entity now delegates to ECSWorld methods (addComponent(comp, id, value)) instead of touching private fields; made defineComponent's
   factory optional for marker components.
 - Type errors: narrowed the StatusEffect union in towerStats, removed unused imports/vars, fixed querySelector<HTMLElement> typing, corrected tsconfig
   (noUncheckedSideEffectImports, dropped missing vite-config.d.ts).
 - Three.js typing: InstancedMesh low-level access via instanceMatrix.array + maxCount cast; Raycaster via ray.set().
 - Build: WebGPU isn't exported by three r170's main module (it's a separate three/webgpu entry), so renderer.ts ships WebGL2 with a documented swap path.
   Wrapped main.ts boot in an async init() to avoid top-level-await target errors.

 Verification

 - npx tsc --noEmit → clean
 - npx vite build → succeeds (521 kB, mostly three.js — expected)
