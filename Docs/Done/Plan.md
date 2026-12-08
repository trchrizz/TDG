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

WebGPU: the effects use plain MeshBasicMaterial, generated textures and built-in blend modes, with no custom shaders, so they should run on WebGPU unchanged. I haven't tried them on a WebGPU renderer. The enemy animation shader is the only WebGL-specific piece left, and it now sits in one function, createEnemyMaterial(). When you switch, that function gets replaced with a TSL material. I can write it once you pick a three.js version, since the TSL API shifts between releases.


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


Each of those four techniques maps directly onto your current architecture (src/render/scene.ts, renderer.ts, game.ts, and batches.ts) without adding external .glb or .png assets—provided you apply mobile-safe settings so high-DPI phones stay locked at 60 FPS.

1. Procedural PBR Materials & Lighting (renderer.ts + scene.ts)
Right now, your board uses flat-colored MeshStandardMaterial surfaces lit only by a hemisphere and directional light. Three additions turn that into a tactile tabletop miniature look in 1 draw call:

Instant Studio Reflections (RoomEnvironment + PMREMGenerator):
Generate an environment map once at startup and assign it to threeScene.environment with environmentIntensity = 0.35. Every metallic cannon barrel, crystal tower, and glossy enemy shell immediately picks up realistic rim highlights without loading an HDRI file.

Offscreen <canvas> Bump & Roughness Maps (CanvasTexture):
Draw procedural grain/stone noise onto a 256×256 <canvas> at boot and attach it as roughnessMap and bumpMap (bumpScale: 0.03) on your floor and path materials. When directional light hits the board at an angle, flat planes gain subtle micro-surface relief.

Crystal & Glass Shaders Without Transmission Overhead (MeshPhysicalMaterial):
Avoid transmission: 1 on mobile because it triggers a second full-scene render pass every frame. Instead, use MeshPhysicalMaterial with clearcoat: 1.0, clearcoatRoughness: 0.08, and iridescence: 0.85 on your Frost towers, Base Core, and Boss enemies—zero extra render passes, full WebGL2 support, and convincing glazed-crystal reflections.

2. Procedural Kitbashing & Custom Shaders (meshes.ts + scene.ts)
You can upgrade from plain boxes and spheres to distinct silhouettes and animated surfaces while keeping your draw-call count under 30:

Kitbashed Tower & Enemy Archetypes (mergeGeometries):
Combine Three.js primitives (CylinderGeometry, ConeGeometry, LatheGeometry, OctahedronGeometry) with mergeGeometries() from three/examples/jsm/utils/BufferGeometryUtils.js so each tower/enemy type remains a single InstancedMesh:

Cannon: Octagonal pedestal + cylinder turret + tapered barrel.

Sniper: Tall tripod base + long narrow barrel + glowing scope ring.

Bomber: Wide armored drum + open mortar tube.

Frost: Floating rotating OctahedronGeometry crystal spire above a stone plinth.

Animated Path Pulse Shader (onBeforeCompile):
Inject a lightweight GLSL snippet into your pathMat in scene.ts driven by a uTime uniform to render subtle moving chevrons or energy pulses flowing from the green spawn pad to the gold base—giving players instant visual readability of enemy routes.

Sculpted Floating Island Base:
Replace the plain BoxGeometry slab in scene.ts with a subdivided box (new THREE.BoxGeometry(w + 2, 1.2, h + 2, 24, 2, 24)) and displace the bottom and side vertices using deterministic sine/simplex noise so the board looks like a carved floating rock island.

Targeted Raymarching (Hero Object Only):
Skip full-screen raymarching on mobile, and instead apply a 16-step analytical SDF fragment shader onto a single sphere hovering above your Base Core (or around Boss units) to render a swirling energy vortex inside 12 triangles.

3. GPU Instanced Particles, Status Tints & Tracers (batches.ts + game.ts)
Your InstancedManager already avoids per-frame allocations—extend it for combat feedback:

Pooled Particle Burst InstancedMesh:
Add one InstancedManager (maxInstances: 1024) using new THREE.TetrahedronGeometry(0.09, 0). Whenever a projectile hits or an enemy dies, push 8–12 lightweight particle structs { x, y, z, vx, vy, vz, life, maxLife, r, g, b } into a flat render-side array, integrate gravity, and scale each instance down to 0 as life expires (1 draw call total).

Instance-Color Hit Flashes & Status Tints:
In game.ts, modulate the RGB color passed to enemies.upsert() based on sim state:

Frost slow: Tint toward icy cyan (0.45, 0.85, 1.0).

Fire burn: Pulse warm orange (1.0, 0.45, 0.15).

Damage Flash: Boost RGB to (2.0, 2.0, 2.0) for 70 ms after taking damage (pairs with bloom for a crisp hit flash).

Stretched Tracer Bolts Instead of Spheres:
Use a tapered cylinder (CylinderGeometry(0.02, 0.07, 0.6, 6) rotated along +Z) for Sniper and Frost projectiles, oriented along (vel.dx, vel.dy) with THREE.AdditiveBlending so high-speed shots streak across the board cleanly.

4. Mobile-Safe Post-Processing (renderer.ts + game.ts)
Your projectiles (emissive: 0xffdd88, emissiveIntensity: 1.2) and Base Core (emissive: 0x663c00) are already set up for selective bloom:

Selective UnrealBloomPass:
Chain EffectComposer -> RenderPass -> UnrealBloomPass -> OutputPass with threshold: 0.85, strength: 0.45, and radius: 0.35. Because the threshold is above 0.85, grass, paths, and slabs stay sharp while projectiles, frost crystals, explosions, and the base core emit a soft cinematic glow.

Mobile Performance Guardrails:

Run UnrealBloomPass at half resolution (new THREE.Vector2(w * 0.5, h * 0.5)) to cut fragment cost by 75%.

Set antialias: false on WebGLRenderer when using EffectComposer (since EffectComposer renders to an offscreen target anyway) and attach a WebGLRenderTarget with samples: 4 on desktop or samples: 0 on mobile.

Keep your rolling frame-time check: if average frame time exceeds 22 ms on a low-end phone, bypass composer.render() and fall back to renderer.render().

Quick Drop-In Starter: src/render/procedural.ts
You can drop this helper into src/render/ and call it from game.ts to add RoomEnvironment reflections, procedural stone/grass roughness & bump maps, and a glowing crystal material immediately:

TypeScript
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export function applyStudioEnvironment(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  intensity = 0.35
): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = intensity;
  pmrem.dispose();
  return envTex;
}

// Generates a tileable grayscale noise texture for roughnessMap / bumpMap.
export function makeNoiseTexture(size = 256, contrast = 40, repeat = 4): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const img = ctx.createImageData(size, size);

  // Deterministic LCG noise so textures are identical across reloads.
  let seed = 1337;
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

  for (let i = 0; i < img.data.length; i += 4) {
    const v = 128 + (rand() - 0.5) * contrast;
    img.data[i] = v;
    img.data[i + 1] = v;
    img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  return tex;
}

// Mobile-safe physical crystal/glass material (no multi-pass transmission cost).
export function makeCrystalMaterial(color: THREE.ColorRepresentation): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.15,
    metalness: 0.1,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    iridescence: 0.85,
    iridescenceIOR: 1.3,
  });
}


---

# Next Steps — Where We Are & What's Next (Status Audit — Verified Against Code)

## Done so far (audited & moved to `Docs/Done/`)
- **Step 1 / Milestone 1** (headless sim + graybox grid): ✅ complete → `Docs/Done/Step1.md`
- **Step 2 / Milestone 2** (all 5 items + tap-twice placement, pre-wave refund, Preact/Zustand HUD): ✅ complete → `Docs/Done/Step2.md`
- **Step 3 / Milestone 3** Stages 1 & 3: ✅ verified done (`Docs/Step3.md` stays open):
  - Studio env + noise bump maps + crystal material (`src/render/procedural.ts`)
  - Sculpted floating island + merged rocks (`src/render/scene.ts`)
  - `ParticleManager`, hit-flash/slow/burn instance tints, tracer bolts (`src/render/batches.ts`, `game.ts`)

## ❌ What's Missing (verified — no code exists yet)
1. **Pre-wave path telegraphing** (Step 3 remainder) — chevrons/pulse on `pathMat`; the `uTime` shader in `river.ts` is water only.
2. **Raymarching hero vortex** over Base Core (Step 3, optional).
3. **Selective bloom** — no EffectComposer/UnrealBloomPass anywhere.
4. **Dynamic quality tier** — no rolling frame-time monitor / auto shadow-disable at >22 ms (pixel-ratio clamp `min(dpr, 2)` ✅ done in `renderer.ts`).
5. **Save system** — nothing: no IndexedDB, no `meta_v1`/`active_run_v1`, no `storage.persist()`, no schema migrations, no save-code transfer.
6. **Audio** — no Howler/Web Audio, zero SFX code, no polyphony caps.
7. **Headless determinism** — no seeded PRNG (mulberry32) in `src/sim/`; no Vitest balance tests (vitest not in deps).
8. **PWA** — no `vite-plugin-pwa`, no offline precache.
9. **Mobile hardening gaps** — `100dvh`/`touch-action`/`safe-area` ✅ done in `index.html`; missing: mobile-specific 1.5 DPR cap, wake-lock, auto-pause + save on `visibilitychange`.
10. **Instanced floating popups** — no damage/gold number atlas quads.
11. **Debug overlay** — no `?debug=1` panel (draw calls, entity counts, wave-skip, 5x/10x).
12. **Content expansion** — `src/data/` still just `types.ts` (single map, current tower/enemy set).

## Suggested order
1. Pre-wave path telegraphing → finishes Step 3 (smallest item)
2. Dynamic quality tier + frame-time monitor (Milestone 4)
3. Save system (blocks mid-match resume — core mobile feature)
4. Audio + SFX polyphony caps
5. Determinism (mulberry32 + Vitest), PWA, popups, debug overlay, content expansion


# Step 3 — Status: 🟡 PARTIAL (verified — Stages 1 & 3 done; Stage 2 shader + Stage 4 missing)

## ✅ Done (verified in code)
- `applyStudioEnvironment()`, `makeNoiseTexture()`, `makeCrystalMaterial()` — `src/render/procedural.ts`
- Sculpted floating island (subdivided `cragGeo` box, displaced bottom/sides) + merged decorative rocks — `src/render/scene.ts`
- `ParticleManager` pooled burst particles (1024 max, 1 draw call) — `src/render/batches.ts`
- Instance-color hit flashes (70 ms white flash) + slow (cyan) / burn (pulsing orange) tints — `src/render/game.ts`
- Stretched tracer bolts (additive, oriented along velocity) — `src/render/game.ts`

## ❌ Missing (still to do in this step)
- **Pre-wave path telegraphing** — animated chevrons/pulses on `pathMat` via `onBeforeCompile` `uTime` shader. (The existing `uTime` shader in `river.ts` is water flow only, not path telegraphing.)
- **Targeted raymarching hero object** — 16-step SDF vortex on a sphere over the Base Core (optional).
- **Mobile-safe selective bloom** — EffectComposer → UnrealBloomPass (threshold 0.85, half-res) + `antialias: false` + samples:4 target.

---



