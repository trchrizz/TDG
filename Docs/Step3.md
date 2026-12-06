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