## Architecture & Tech Stack

* **Core Principle:** Keep simulation 100% headless (zero Three.js/DOM imports) and keep GPU draw calls **< 100/frame** using instancing and procedural geometry.
* **Stack:**
* **Build & UI:** Vite + TypeScript; Preact + vanilla Zustand (event-driven HUD over `<canvas>`, no per-frame React updates).
* **3D Engine:** Vanilla Three.js (`WebGLRenderer`; swap to `WebGPURenderer` later — only `createEnemyMaterial()`, river water, and path decor use WebGL-specific `onBeforeCompile` code that needs a TSL rewrite at migration time).
* **Sim & Audio:** SoA `TypedArray` buffers (`Float32Array`, `Uint16Array`, zero GC spikes) with a hand-rolled component store (`src/sim/ecs.ts` — no bitECS dependency); Howler.js or Web Audio API.
* **Testing:** `node --test` with native TS type-stripping (Node >= 22.6) — `npm test` runs `src/sim/sim.test.ts` headless. (Vitest only if the balance suite needs it later.)

* **4-Layer Decoupled Layout:**
* `src/data/` — Pure TS configs (`types.ts`: TowerDef/EnemyDef/WaveDef/MapDef registries + `SimSnapshot` types).
* `src/sim/` — Fixed-timestep loop (`dt = 1/60s`, deterministic 1x/2x/3x stepping via accumulator, `MAX_STEPS = 8`), seeded `mulberry32` PRNG (`src/sim/rng.ts`, serializable `ctx.rng.state`), `src/sim/spatial.ts` grid, waypoint-based lanes (maps define `waypoints: number[]` tile indices).
* `src/render/` — Visual projection (`meshes.ts`, `batches.ts`, `camera.ts`, `procedural.ts`, `scene.ts`, per-feature modules: terrain/river/mountains/ruins/beacon/vfx/enemies/…).
* `src/ui/` (Zustand store + HUD) & `src/save/` (**empty — to build**).

---

## Visuals, Performance & Mobile Rules

* **Zero External Assets (Tabletop Diorama Style):**
* **Geometry & Materials:** Procedural kitbashing (`mergeGeometries` of Three.js primitives) with baked vertex colors sharing one `MeshStandardMaterial`; 256×256 `<canvas>` noise `bumpMap`/`roughnessMap`; `MeshPhysicalMaterial` (`clearcoat: 1.0`, `iridescence: 0.85`, **never** multi-pass `transmission`).
* **Framing & Lighting:** Sculpted floating island slab + matching `FogExp2`; one `DirectionalLight` (tight shadow frustum over playable grid) + `HemisphereLight`.
* **Shaders & Juice:** `InstancedMesh.setColorAt()` for hit flashes and slow/burn tints (`src/render/enemies.ts` — done); turret recoil & sinusoidal walk cycles; pooled burst particles (`src/render/vfx.ts`); stretched additive tracer bolts; river water flow shader (`src/render/river.ts`, `uTime` via `onBeforeCompile`); **pending:** pre-wave path chevrons + SDF vortex over Base Core.

* **PC & Mobile Performance Guardrails:**
* Static geometry merged at load; dynamic entities batched via `InstancedMesh` writing directly to `instanceMatrix.array` (zero `Matrix4` allocations in loop).
* DPR clamped to `min(dpr, 2)` (done, `src/render/renderer.ts`); half-resolution `UnrealBloomPass` via `EffectComposer` (done, threshold ~0.84). **Pending:** mobile 1.5 DPR cap.
* **Pending:** rolling frame-time monitor — auto-disable shadows and post-processing if average frame time exceeds **22 ms**.

* **Touch UX, Hardening & Dev Tooling (all pending):**
* **Controls:** Unified Pointer Events (`< 8px` tap math-intersected against `y = 0`, 1-finger drag pan, 2-finger pinch zoom), `>= 48px` tap targets, mobile tap-twice ghost placement, 100% pre-wave sell refund (**sell logic done** in `src/sim/build.ts`: 100% pre-wave, 70% mid-combat — touch-specific UX still open).
* **Mobile Locks:** `touch-action: none`, `overscroll-behavior: none`, `user-select: none`, `100dvh`, `env(safe-area-inset-*)`, Screen Wake Lock during waves, auto-pause + save on `visibilitychange`, `vite-plugin-pwa` offline precache (vite.config.ts is currently bare).
* **Audio, Popups & Debug (all pending):** Per-SFX polyphony cap (max 3 within 80 ms + `0.92–1.08` pitch jitter); instanced canvas-atlas floating damage/gold quads (no DOM reflows); `?debug=1` panel (draw calls, entity counts, flow vectors, wave-skip, 5x/10x speed).

---

## Save System & Automated Balancing

**Authoritative spec: `Docs/StoragePlan.md`** (async `SaveDriver` + `SaveManager`, code included there — copy from it).

* **Format correction:** Use **small versioned JSON payloads (~2–4 KB)** serialized at wave boundaries — *not* binary `TypedArray` dumps. The sim saves between waves, so a deterministic-state snapshot (`mapId`, `wave`, `gold`, `lives`, `rngState`, `towers[]`) keeps every save under 4 KB and is schema-migratable.
* **Storage & Portability:** `src/save/driver.ts` — Capacitor native Preferences (APK) → IndexedDB + localStorage mirror (browser/PWA); `navigator.storage.persist()` at boot; versioned envelope with sequential migrations; UTF-8-safe Base64 **Copy/Import Save Code** for account-free PC ↔ Mobile ↔ APK transfer.
* **Split Saves:** `meta_v1` (unlocks, upgrades, stars, settings — saved on level end/purchase) vs `active_run_v1` (resume snapshot — saved after every wave + on `visibilitychange`/app pause; cleared on victory/defeat).
* **Prerequisite:** ✅ Done — `src/sim/rng.ts` provides seeded `mulberry32`; `buildContext(mapId, { seed, rngState })` carries it on `GameContext` with resume-from-saved-state tests.
* **Headless Balance Tests:** Vitest (or `node --test`) scripts simulating 1,000 deterministic matches in seconds to log leaks/wave and tower gold-efficiency.

---

## Current Audit: Remaining Work (Prioritized)

> Verified against code on this revision. Removed as done: bloom/EffectComposer, DPR ≤ 2 clamp, headless sim + smoke test, sell refund logic, enemy hit-flash shader, fixed-timestep speed control, seeded PRNG (`src/sim/rng.ts`).

### ❌ Remaining Work (Recommended Order)

1. **Save System (`src/save/`):** Port `driver.ts` + `saveManager.ts` from `StoragePlan.md`; serialize `ctx.rng.state` into `active_run_v1`; wire `saveRun()` after every wave and on `visibilitychange`, `clearRun()` on victory/defeat, resume flow in UI.
2. **Audio:** Web Audio/Howler SFX pools + polyphony rate-limiting (zero audio code exists today).
3. **Dynamic Quality:** Rolling frame-time monitor (>22 ms disables shadows/bloom) + mobile 1.5 DPR cap.
4. **Milestone 3 Visuals:** Pre-wave path telegraphing shader (`onBeforeCompile` on path material), optional 16-step SDF vortex over Base Core.
5. **Balance Testing:** Expand `sim.test.ts` into a headless 1,000-match deterministic balance suite (leaks/wave, gold-efficiency).
6. **PWA, Polish & Content:** Wake Lock + auto-pause/save, `vite-plugin-pwa`, instanced floating damage/gold popups, `?debug=1` overlay, and `src/data/` expansion — today there are only **4 towers, 4 enemies, 1 map** (`plain-01`).