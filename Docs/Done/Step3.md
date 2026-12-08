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