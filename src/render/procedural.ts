// Procedural art helpers for Milestone 3 — no external .glb/.png assets.
//
// Everything here is generated at boot (one-time cost) and is mobile-safe:
//   - RoomEnvironment + PMREM builds an env map once, not every frame.
//   - CanvasTexture noise maps are generated once and reused.
//   - MeshPhysicalMaterial clearcoat/iridescence needs no multi-pass transmission.
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export interface StudioEnv {
  texture: THREE.Texture;
}

// Generate a studio environment map once and assign it to the scene.
// environmentIntensity scales the reflections so metal/crystal parts pick up
// rim highlights without loading an HDRI. One PMREM pass at startup only.
export function applyStudioEnvironment(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  intensity = 0.35
): StudioEnv {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = intensity;
  pmrem.dispose();
  return { texture: envTex };
}

// Deterministic LCG noise so the texture is identical across reloads.
function noiseSeed() {
  let seed = 1337;
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

// Tileable grayscale noise for roughnessMap / bumpMap. `contrast` controls the
// light/dark spread; higher = more visible micro-surface relief.
// Cached: scenes are rebuilt on world/seed changes and material.dispose() does
// not free textures, so identical noise maps are created only once.
const noiseCache = new Map<string, THREE.CanvasTexture>();

export function makeNoiseTexture(
  size = 256,
  contrast = 40,
  repeat = 4
): THREE.CanvasTexture {
  const key = `${size}:${contrast}:${repeat}`;
  const cached = noiseCache.get(key);
  if (cached) return cached;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const rand = noiseSeed();
  const img = ctx.createImageData(size, size);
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
  tex.colorSpace = THREE.SRGBColorSpace;
  noiseCache.set(key, tex);
  return tex;
}

// Mobile-safe crystal/glass material (no multi-pass transmission cost).
// Clearcoat + iridescence give a glazed-crystal look on any WebGL2 device.
export function makeCrystalMaterial(color: THREE.ColorRepresentation): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.15,
    metalness: 0.1,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    iridescence: 0.85,
    iridescenceIOR: 1.3,
    envMapIntensity: 1.2,
  });
}