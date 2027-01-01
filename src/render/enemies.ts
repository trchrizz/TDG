import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { Element, EnemyDef } from "../data/types.ts";
import { ELEMENT_AFFIXES, type VariantElement } from "../data/elements.ts";
import { glowTexture } from "./vfx.ts";

// ---------------------------------------------------------------------------
// EnemyFleet
//
// One InstancedMesh (= one draw call) per enemy type. Each type has its own
// hand-kitbashed, vertex-colored low-poly mesh (300-700 tris). All animation
// runs in the vertex shader, driven by a per-instance phase that the CPU
// advances by *distance travelled*, so legs stay planted on the ground, slowed
// enemies walk slower, and stopped enemies stop walking.
//
// Per-vertex rig data (attribute `aRig`, vec4):
//   x = limb swing weight (sign = which leg phase, 0 = not a limb)
//   y = upper-body sway/squash weight (0 at the feet, 1 at the top)
//   z = glow weight (eyes, gems: faked emissive from the vertex color)
//   w = orbit weight around the Y axis (boss shards; sign = direction)
//
// Local forward is +Z, feet sit at y = 0.
// ---------------------------------------------------------------------------

type V3 = [number, number, number];

interface PartOpts {
  color: THREE.Color;
  swing?: number;
  sway?: number | [number, number]; // constant, or [yStart, yEnd] height ramp
  glow?: number;
  orbit?: number;
}

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _p = new THREE.Vector3();
const _s = new THREE.Vector3();

// Place a freshly created geometry (mutates it, normals included).
function xf<T extends THREE.BufferGeometry>(
  g: T,
  pos: V3 = [0, 0, 0],
  scl: V3 | number = 1,
  rot: V3 = [0, 0, 0]
): T {
  _e.set(rot[0], rot[1], rot[2]);
  _q.setFromEuler(_e);
  if (typeof scl === "number") _s.set(scl, scl, scl);
  else _s.set(scl[0], scl[1], scl[2]);
  _p.set(pos[0], pos[1], pos[2]);
  g.applyMatrix4(_m.compose(_p, _q, _s));
  return g;
}

// Bake color + rig data into per-vertex attributes (non-indexed, no uvs so
// every part merges cleanly).
function bake(g: THREE.BufferGeometry, o: PartOpts): THREE.BufferGeometry {
  const gg = g.index ? g.toNonIndexed() : g;
  if (gg.getAttribute("uv")) gg.deleteAttribute("uv");
  const pos = gg.getAttribute("position");
  const n = pos.count;
  const col = new Float32Array(n * 3);
  const rig = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) {
    col[i * 3] = o.color.r;
    col[i * 3 + 1] = o.color.g;
    col[i * 3 + 2] = o.color.b;
    let sway = 0;
    if (typeof o.sway === "number") sway = o.sway;
    else if (o.sway) {
      const t = (pos.getY(i) - o.sway[0]) / (o.sway[1] - o.sway[0]);
      sway = Math.min(1, Math.max(0, t));
    }
    rig[i * 4] = o.swing ?? 0;
    rig[i * 4 + 1] = sway;
    rig[i * 4 + 2] = o.glow ?? 0;
    rig[i * 4 + 3] = o.orbit ?? 0;
  }
  gg.setAttribute("color", new THREE.BufferAttribute(col, 3));
  gg.setAttribute("aRig", new THREE.BufferAttribute(rig, 4));
  return gg;
}

const sph = (r: number, w = 10, h = 8) => new THREE.SphereGeometry(r, w, h);
const cone = (r: number, h: number, seg = 5) => new THREE.ConeGeometry(r, h, seg);
const cyl = (rt: number, rb: number, h: number, seg = 6) => new THREE.CylinderGeometry(rt, rb, h, seg);

const hex = (c: number) => new THREE.Color(c);
const shade = (c: THREE.Color, k: number) => c.clone().multiplyScalar(k);
const mix = (a: THREE.Color, b: THREE.Color, t: number) => a.clone().lerp(b, t);

const BONE = hex(0xe8dcc0);
const WHITE = hex(0xffffff);
const INK = hex(0x14121a);
const METAL = hex(0x6b7078);

// Pair of mirrored eyes: sclera + pupil (+ optional glow).
function eyes(
  list: THREE.BufferGeometry[],
  x: number, y: number, z: number, r: number,
  sclera: THREE.Color, pupil: THREE.Color, pupilGlow = 0, sway: PartOpts["sway"] = 0
) {
  for (const sx of [-1, 1]) {
    list.push(bake(xf(sph(r, 8, 6), [sx * x, y, z], [1, 1, 0.8]), { color: sclera, sway, glow: pupilGlow * 0.3 }));
    list.push(bake(xf(sph(r * 0.55, 6, 5), [sx * x * 1.05, y, z + r * 0.62]), { color: pupil, sway, glow: pupilGlow }));
  }
}

// ---------------------------------------------------------------------------
// Recipes
// ---------------------------------------------------------------------------

// GRUNT: chubby horned goblin-blob that waddles on two stubby feet.
function gruntGeometry(c: THREE.Color): THREE.BufferGeometry {
  const L: THREE.BufferGeometry[] = [];
  const sway: [number, number] = [0.1, 0.65];
  L.push(bake(xf(sph(0.3, 10, 8), [0, 0.32, 0], [1, 0.95, 1]), { color: c, sway }));
  L.push(bake(xf(sph(0.2, 8, 6), [0, 0.25, 0.15], [1, 1, 0.55]), { color: mix(c, WHITE, 0.4), sway }));
  for (const sx of [-1, 1]) {
    L.push(bake(xf(sph(0.09, 6, 5), [sx * 0.14, 0.06, 0.05], [1, 0.6, 1.4]), { color: shade(c, 0.55), swing: sx }));
    L.push(bake(xf(cone(0.05, 0.17), [sx * 0.16, 0.64, -0.02], 1, [0, 0, -sx * 0.4]), { color: BONE, sway }));
  }
  eyes(L, 0.1, 0.43, 0.23, 0.075, WHITE, INK, 0.2, sway);
  // little angry brow bar
  L.push(bake(xf(new THREE.BoxGeometry(0.3, 0.035, 0.05), [0, 0.52, 0.25], 1, [0.35, 0, 0]), { color: shade(c, 0.5), sway }));
  return mergeGeometries(L, false)!;
}

// RUNNER: lean, forward-leaning sprinter with a wagging tail and four fast legs.
function runnerGeometry(c: THREE.Color): THREE.BufferGeometry {
  const L: THREE.BufferGeometry[] = [];
  const sway: [number, number] = [0.1, 0.5];
  L.push(bake(xf(sph(0.2, 10, 8), [0, 0.27, 0], [0.85, 0.8, 1.5]), { color: c, sway }));
  L.push(bake(xf(new THREE.TorusGeometry(0.19, 0.022, 5, 12), [0, 0.27, 0.04], [0.88, 0.84, 1]), { color: shade(c, 0.5), sway }));
  // tail points back (-Z), wags
  L.push(bake(xf(cone(0.07, 0.34), [0, 0.27, -0.4], 1, [-Math.PI / 2, 0, 0]), { color: shade(c, 0.75), sway: 3 }));
  // dorsal fins
  for (const z of [-0.08, 0.08]) {
    L.push(bake(xf(cone(0.045, 0.16, 4), [0, 0.45, z], 1, [-0.5, 0, 0]), { color: mix(c, WHITE, 0.35), sway }));
  }
  // angry slit eyes with red glow
  for (const sx of [-1, 1]) {
    L.push(bake(xf(sph(0.06, 6, 5), [sx * 0.08, 0.34, 0.33], [1, 0.55, 0.8]), { color: hex(0xff3b2e), glow: 1.0, sway }));
  }
  // four legs, trot gait
  const legs: Array<[number, number, number]> = [[-1, 0.15, 1], [1, 0.15, -1], [-1, -0.14, -1], [1, -0.14, 1]];
  for (const [sx, z, sg] of legs) {
    L.push(bake(xf(sph(0.055, 6, 5), [sx * 0.12, 0.07, z], [1, 1.5, 1]), { color: shade(c, 0.55), swing: sg }));
  }
  return mergeGeometries(L, false)!;
}

// TANK: armored beetle. Dome shell, spikes, metal rim, six stomping legs.
function tankGeometry(c: THREE.Color): THREE.BufferGeometry {
  const L: THREE.BufferGeometry[] = [];
  const sway: [number, number] = [0.2, 0.8];
  L.push(bake(xf(sph(0.36, 10, 7), [0, 0.3, 0], [1.1, 0.65, 1.15]), { color: shade(c, 0.9), sway }));
  const shell = new THREE.SphereGeometry(0.4, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2);
  L.push(bake(xf(shell, [0, 0.33, -0.02], [1.05, 0.9, 1.1]), { color: shade(c, 0.55), sway }));
  L.push(bake(xf(new THREE.TorusGeometry(0.4, 0.04, 5, 16), [0, 0.33, -0.02], [1.05, 1.1, 1], [Math.PI / 2, 0, 0]), { color: METAL, sway }));
  // centre ridge + spikes
  const spikes: V3[] = [[0, 0.7, 0.02], [-0.19, 0.6, -0.1], [0.19, 0.6, -0.1], [-0.2, 0.56, 0.16], [0.2, 0.56, 0.16]];
  for (const p of spikes) L.push(bake(xf(cone(0.06, 0.2, 5), p), { color: BONE, sway }));
  // head with glowing amber eyes + mandibles
  L.push(bake(xf(sph(0.17, 8, 6), [0, 0.28, 0.4], [1, 0.9, 1]), { color: mix(c, WHITE, 0.2), sway }));
  for (const sx of [-1, 1]) {
    L.push(bake(xf(sph(0.04, 5, 4), [sx * 0.08, 0.34, 0.54]), { color: hex(0xffc83a), glow: 1.0, sway }));
    L.push(bake(xf(cone(0.03, 0.14, 4), [sx * 0.07, 0.2, 0.55], 1, [Math.PI / 2, 0, sx * 0.3]), { color: BONE, sway }));
  }
  // six legs, tripod gait
  const zs = [-0.22, 0, 0.22];
  zs.forEach((z, i) => {
    for (const sx of [-1, 1]) {
      const sg = (i % 2 === 0 ? 1 : -1) * sx;
      L.push(bake(xf(cyl(0.055, 0.07, 0.16), [sx * 0.31, 0.09, z]), { color: shade(c, 0.4), swing: sg }));
    }
  });
  return mergeGeometries(L, false)!;
}

// Orbiting shard layout shared by the boss mesh and its ground glow, so the
// glow on the floor always sits exactly under the shard it belongs to.
interface ShardRing { n: number; radius: number; y: number; orbit: number; off: number }
const BOSS_SHARDS: ShardRing[] = [
  { n: 3, radius: 0.8, y: 0.75, orbit: 1.0, off: 0 },
  { n: 3, radius: 0.65, y: 1.3, orbit: -1.4, off: 0.6 },
];

// BOSS: hovering crystal demon with a horned crown, glowing gem and two
// counter-rotating rings of orbiting shards.
function bossGeometry(c: THREE.Color): THREE.BufferGeometry {
  const L: THREE.BufferGeometry[] = [];
  const accent = mix(c, hex(0xff7bff), 0.6);
  const sway: [number, number] = [0.3, 1.6];
  L.push(bake(xf(new THREE.OctahedronGeometry(0.46, 0), [0, 0.95, 0], [1, 1.45, 1]), { color: c, sway, glow: 0.12 }));
  L.push(bake(xf(new THREE.IcosahedronGeometry(0.2, 0), [0, 1.62, 0.02]), { color: mix(c, WHITE, 0.15), sway }));
  // chest gem
  L.push(bake(xf(new THREE.OctahedronGeometry(0.1, 0), [0, 1.02, 0.28], [1, 1.3, 0.8]), { color: accent, glow: 1.2, sway }));
  // eyes
  for (const sx of [-1, 1]) {
    L.push(bake(xf(sph(0.045, 6, 5), [sx * 0.08, 1.64, 0.2]), { color: hex(0xffe14a), glow: 1.3, sway }));
  }
  // crown of horns
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.3;
    const rx = Math.cos(a) * 0.16;
    const rz = Math.sin(a) * 0.16;
    L.push(bake(xf(cone(0.045, 0.22, 4), [rx, 1.8, rz], 1, [rz * 2.2, 0, -rx * 2.2]), { color: BONE, glow: 0.25, sway }));
  }
  // shoulder spikes
  for (const sx of [-1, 1]) {
    L.push(bake(xf(cone(0.1, 0.46, 5), [sx * 0.55, 1.2, 0], 1, [0, 0, -sx * (Math.PI / 2 - 0.55)]), { color: shade(c, 0.7), sway }));
  }
  // orbiting shards: two rings, opposite directions
  for (const rg of BOSS_SHARDS) {
    for (let i = 0; i < rg.n; i++) {
      const a = (i / rg.n) * Math.PI * 2 + rg.off;
      L.push(
        bake(xf(new THREE.OctahedronGeometry(0.1, 0), [Math.cos(a) * rg.radius, rg.y, Math.sin(a) * rg.radius], [0.6, 1.5, 0.6]), {
          color: accent, glow: 0.8, orbit: rg.orbit,
        })
      );
    }
  }
  return mergeGeometries(L, false)!;
}

// ---------------------------------------------------------------------------
// Recipe registry (keyed by EnemyDef.meshRecipe)
// ---------------------------------------------------------------------------

interface Recipe {
  build: (c: THREE.Color) => THREE.BufferGeometry;
  height: number; // for HP bar placement
  // Shader anim: [bobAmp, swingAmp, swayAmp, hoverMix(0..1)]
  anim: [number, number, number, number];
  stride: number; // phase radians per world unit travelled
  idle: number; // phase radians per second while standing / hovering
  glow: number; // emissive multiplier for glow-weighted vertices
  y: number; // ground offset
  cap?: number; // per-type instance cap override (boss needs far fewer than grunts)
  shards?: ShardRing[]; // orbiting parts that cast a glow on the ground
}

export const ENEMY_RECIPES: Record<string, Recipe> = {
  grunt: { build: gruntGeometry, height: 0.72, anim: [0.04, 0.08, 0.05, 0], stride: 6, idle: 1.5, glow: 1, y: 0 },
  runner: { build: runnerGeometry, height: 0.52, anim: [0.03, 0.1, 0.04, 0], stride: 4.5, idle: 1.5, glow: 1, y: 0 },
  tank: { build: tankGeometry, height: 0.8, anim: [0.025, 0.06, 0.02, 0], stride: 6, idle: 1.0, glow: 1, y: 0 },
  boss: { build: bossGeometry, height: 2.05, anim: [0.12, 0, 0.03, 1], stride: 0, idle: 2.0, glow: 1.2, y: 0.12, cap: 24, shards: BOSS_SHARDS },
};
// Legacy recipe name used by all enemies in the current data file.
ENEMY_RECIPES.blob = ENEMY_RECIPES.grunt;

// ---------------------------------------------------------------------------
// One batch = one enemy type = one draw call
// ---------------------------------------------------------------------------

const VERT_DECL = /* glsl */ `
attribute vec4 aRig;
attribute float aPhase;
uniform vec4 uAnim;
varying float vGlow;
varying float vPh;
mat2 orbitRot(float w, float ph) {
  float a = w * ph * 0.45;
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}
`;

const VERT_NORMAL = /* glsl */ `
#include <beginnormal_vertex>
if (aRig.w != 0.0) objectNormal.xz = orbitRot(aRig.w, aPhase) * objectNormal.xz;
`;

const VERT_POS = /* glsl */ `
vec3 transformed = vec3( position );
float ph = aPhase;
float sw = abs(aRig.x);
float bobWave = mix(abs(sin(ph)), 0.5 + 0.5 * sin(ph), uAnim.w);
transformed.y += bobWave * uAnim.x * (1.0 - sw);
// limb stepping: swing fore/aft, lift on the forward stroke
float lp = ph + (aRig.x < 0.0 ? 3.14159265 : 0.0);
transformed.z += sin(lp) * sw * uAnim.y;
transformed.y += max(0.0, cos(lp)) * sw * uAnim.y * 0.7;
// jelly squash + waddle on the upper body
float sq = sin(ph * 2.0) * uAnim.z;
float sy = clamp(aRig.y, 0.0, 1.0);
transformed.y *= 1.0 + sq * sy;
transformed.xz *= 1.0 - sq * 0.5 * sy;
transformed.x += sin(ph) * uAnim.z * aRig.y * 0.6;
if (aRig.w != 0.0) transformed.xz = orbitRot(aRig.w, ph) * transformed.xz;
vGlow = aRig.z;
vPh = ph;
`;

const FRAG_DECL = /* glsl */ `
varying float vGlow;
varying float vPh;
uniform float uGlow;
`;

const FRAG_EMISSIVE = /* glsl */ `
#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vGlow * uGlow * (0.8 + 0.25 * sin(vPh * 1.7));
`;

// ---------------------------------------------------------------------------
// Enemy material factory.
//
// This is the ONLY WebGL-specific piece of the enemy renderer (GLSL injected
// with onBeforeCompile). When the game moves to WebGPURenderer, replace the
// body of this function with a MeshStandardNodeMaterial whose positionNode /
// normalNode / emissiveNode implement the same math (see VERT_POS above):
// everything else in this file stays untouched.
// ---------------------------------------------------------------------------
function createEnemyMaterial(recipe: Recipe): THREE.Material {
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.05 });
  const animU = { value: new THREE.Vector4(...recipe.anim) };
  const glowU = { value: recipe.glow };
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uAnim = animU;
    shader.uniforms.uGlow = glowU;
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\n" + VERT_DECL)
      .replace("#include <beginnormal_vertex>", VERT_NORMAL)
      .replace("#include <begin_vertex>", VERT_POS);
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\n" + FRAG_DECL)
      .replace("#include <emissivemap_fragment>", FRAG_EMISSIVE);
  };
  // All materials share one compiled program.
  mat.customProgramCacheKey = () => "enemyfleet-v1";
  return mat;
}

class EnemyBatch {
  readonly mesh: THREE.InstancedMesh;
  readonly recipe: Recipe;
  private indexById = new Map<number, number>();
  private freeList: number[] = [];
  private phaseAttr: THREE.InstancedBufferAttribute;
  // Per-slot render state (no per-frame allocations).
  private lastX: Float32Array;
  private lastZ: Float32Array;
  private yaw: Float32Array;
  private speed: Float32Array;
  private hasYaw: Uint8Array;
  readonly capacity: number;
  // Optional ground glow under orbiting shards (+1 aura disc per enemy).
  readonly glowMesh?: THREE.InstancedMesh;
  private glowPer = 0;
  private glowColor = new THREE.Color();

  constructor(readonly defId: string, def: EnemyDef, recipe: Recipe, requested: number) {
    const capacity = recipe.cap ?? requested;
    this.capacity = capacity;
    this.recipe = recipe;
    const geo = recipe.build(new THREE.Color(def.color[0], def.color[1], def.color[2]));
    this.phaseAttr = new THREE.InstancedBufferAttribute(new Float32Array(capacity), 1);
    this.phaseAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute("aPhase", this.phaseAttr);

    const mat = createEnemyMaterial(recipe);

    this.mesh = new THREE.InstancedMesh(geo, mat, capacity);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    const colors = new Float32Array(capacity * 3).fill(1);
    this.mesh.instanceColor = new THREE.InstancedBufferAttribute(colors, 3);
    this.mesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
    this.mesh.count = 0;
    this.mesh.frustumCulled = false; // vertex shader moves vertices; no bounding sphere per instance
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = false;

    this.lastX = new Float32Array(capacity);
    this.lastZ = new Float32Array(capacity);
    this.yaw = new Float32Array(capacity);
    this.speed = new Float32Array(capacity);
    this.hasYaw = new Uint8Array(capacity);

    if (recipe.shards) {
      let shardCount = 0;
      for (const rg of recipe.shards) shardCount += rg.n;
      this.glowPer = shardCount + 1; // shards + one aura disc
      // Same accent as the shard color in bossGeometry().
      this.glowColor.setRGB(def.color[0], def.color[1], def.color[2]).lerp(new THREE.Color(0xff7bff), 0.6);
      const flat = new THREE.PlaneGeometry(2, 2); // radius 1
      flat.rotateX(-Math.PI / 2);
      const gmat = new THREE.MeshBasicMaterial({
        map: glowTexture(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
        polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      });
      const cap = capacity * this.glowPer;
      const gm = new THREE.InstancedMesh(flat, gmat, cap);
      gm.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      gm.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3);
      gm.instanceColor.setUsage(THREE.DynamicDrawUsage);
      gm.count = 0;
      gm.frustumCulled = false;
      gm.castShadow = false;
      gm.receiveShadow = false;
      gm.renderOrder = 3;
      this.glowMesh = gm;
    }
  }

  // Ground glow: a soft disc under every orbiting shard (tracking the same
  // orbit math as the vertex shader) plus a pulsing aura under the body.
  private writeGlow(slot: number, x: number, z: number, yaw: number, phase: number) {
    const gm = this.glowMesh;
    const shards = this.recipe.shards;
    if (!gm || !shards) return;
    const per = this.glowPer;
    const m = gm.instanceMatrix.array as Float32Array;
    const ca = gm.instanceColor!.array as Float32Array;
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const col = this.glowColor;
    let k = 0;
    const put = (wx: number, wz: number, radius: number, gain: number) => {
      const gi = slot * per + k++;
      const o = gi * 16;
      m[o] = radius; m[o + 1] = 0; m[o + 2] = 0; m[o + 3] = 0;
      m[o + 4] = 0; m[o + 5] = 1; m[o + 6] = 0; m[o + 7] = 0;
      m[o + 8] = 0; m[o + 9] = 0; m[o + 10] = radius; m[o + 11] = 0;
      m[o + 12] = wx; m[o + 13] = 0.05; m[o + 14] = wz; m[o + 15] = 1;
      ca[gi * 3] = col.r * gain; ca[gi * 3 + 1] = col.g * gain; ca[gi * 3 + 2] = col.b * gain;
    };
    // aura under the boss
    const pulse = 0.85 + 0.15 * Math.sin(phase * 1.3);
    put(x, z, 1.15 * pulse, 0.55);
    for (const rg of shards) {
      const ang = rg.orbit * phase * 0.45;
      const c = Math.cos(ang), s = Math.sin(ang);
      // lower shards throw a brighter, tighter glow
      const low = 1 - Math.min(1, Math.max(0, (rg.y - 0.75) / 0.8)) * 0.45;
      for (let i = 0; i < rg.n; i++) {
        const a = (i / rg.n) * Math.PI * 2 + rg.off;
        const lx = Math.cos(a) * rg.radius, lz = Math.sin(a) * rg.radius;
        const ox = c * lx + s * lz, oz = -s * lx + c * lz; // orbit rotation (matches orbitRot)
        const wx = x + cy * ox + sy * oz, wz = z - sy * ox + cy * oz; // instance yaw
        const flick = 0.85 + 0.15 * Math.sin(phase * 2.1 + k * 1.7);
        put(wx, wz, 0.42 * low * flick, 0.95 * low);
      }
    }
    gm.count = Math.max(gm.count, (slot + 1) * per);
    gm.instanceMatrix.needsUpdate = true;
    gm.instanceColor!.needsUpdate = true;
  }

  get ids(): IterableIterator<number> {
    return this.indexById.keys();
  }

  has(id: number) {
    return this.indexById.has(id);
  }

  upsert(
    id: number,
    x: number,
    z: number,
    dt: number,
    moveSpeed: number,
    tint: THREE.Color,
    hit: number,
    faceYaw: number | null = null,
    yOff = 0,
    frozen = false
  ): boolean {
    let slot = this.indexById.get(id);
    if (slot === undefined) {
      slot = this.freeList.length ? this.freeList.pop()! : this.mesh.count;
      if (slot >= this.capacity) return false; // full: drop the visual, never crash the game
      this.indexById.set(id, slot);
      this.mesh.count = Math.max(this.mesh.count, slot + 1);
      this.lastX[slot] = x;
      this.lastZ[slot] = z;
      this.yaw[slot] = 0;
      this.hasYaw[slot] = 0;
      this.speed[slot] = 1;
      // De-synchronise the crowd.
      this.phaseAttr.array[slot] = ((id * 0.6180339887) % 1) * Math.PI * 2;
    }

    // Heading + distance travelled this frame.
    const dx = x - this.lastX[slot];
    const dz = z - this.lastZ[slot];
    this.lastX[slot] = x;
    this.lastZ[slot] = z;
    const dist = Math.sqrt(dx * dx + dz * dz);
    if (faceYaw !== null) {
      // Engaged in melee with an NPC: face the target instead of the travel
      // heading — a bound enemy is frozen (dist ≈ 0), so the movement branch
      // below would never fire and the yaw would stall mid-stride.
      if (!this.hasYaw[slot]) {
        this.yaw[slot] = faceYaw;
        this.hasYaw[slot] = 1;
      } else {
        let d = faceYaw - this.yaw[slot];
        d = Math.atan2(Math.sin(d), Math.cos(d)); // shortest arc
        this.yaw[slot] += d * Math.min(1, dt * 12);
      }
    } else if (dist > 1e-5 && dt > 1e-4) {
      const want = Math.atan2(dx, dz);
      if (!this.hasYaw[slot]) {
        this.yaw[slot] = want;
        this.hasYaw[slot] = 1;
      } else {
        let d = want - this.yaw[slot];
        d = Math.atan2(Math.sin(d), Math.cos(d)); // shortest arc
        this.yaw[slot] += d * Math.min(1, dt * 12);
      }
    }
    // Smoothed speed ratio (1 = full speed, 0.5 = frost-slowed, 0 = stopped).
    if (dt > 1e-4) {
      const ratio = Math.min(1.5, dist / dt / Math.max(0.01, moveSpeed));
      this.speed[slot] += (ratio - this.speed[slot]) * Math.min(1, dt * 8);
    }
    const r = this.recipe;
    const sp = this.speed[slot];
    // Frozen (FrostPlan Step 0 watch item): hard stop — pause the whole phase
    // (stride + idle bob/breathing + glow wobble) so the enemy reads as a
    // statue under the ice block instead of breathing in place.
    if (!frozen) {
      (this.phaseAttr.array as Float32Array)[slot] += dist * r.stride + dt * r.idle * (0.4 + 0.6 * Math.min(1, sp));
    }
    this.phaseAttr.needsUpdate = true;

    // Matrix: yaw rotation * hit squash, translated. Column-major.
    const yaw = this.yaw[slot];
    const c = Math.cos(yaw);
    const s = Math.sin(yaw);
    const sxz = 1 + 0.12 * hit;
    const sy = 1 - 0.18 * hit;
    const m = this.mesh.instanceMatrix.array as Float32Array;
    const o = slot * 16;
    m[o] = c * sxz; m[o + 1] = 0; m[o + 2] = -s * sxz; m[o + 3] = 0;
    m[o + 4] = 0; m[o + 5] = sy; m[o + 6] = 0; m[o + 7] = 0;
    m[o + 8] = s * sxz; m[o + 9] = 0; m[o + 10] = c * sxz; m[o + 11] = 0;
    m[o + 12] = x; m[o + 13] = r.y + yOff; m[o + 14] = z; m[o + 15] = 1;
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.glowMesh) this.writeGlow(slot, x, z, yaw, (this.phaseAttr.array as Float32Array)[slot]);

    const ca = this.mesh.instanceColor!.array as Float32Array;
    ca[slot * 3] = tint.r;
    ca[slot * 3 + 1] = tint.g;
    ca[slot * 3 + 2] = tint.b;
    this.mesh.instanceColor!.needsUpdate = true;
    return true;
  }

  remove(id: number) {
    const slot = this.indexById.get(id);
    if (slot === undefined) return;
    this.indexById.delete(id);
    this.freeList.push(slot);
    // Collapse the full 3x3 basis so the freed instance vanishes immediately.
    const m = this.mesh.instanceMatrix.array as Float32Array;
    const o = slot * 16;
    m[o] = 0; m[o + 1] = 0; m[o + 2] = 0;
    m[o + 4] = 0; m[o + 5] = 0; m[o + 6] = 0;
    m[o + 8] = 0; m[o + 9] = 0; m[o + 10] = 0;
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.glowMesh) {
      const gm = this.glowMesh;
      const gmA = gm.instanceMatrix.array as Float32Array;
      for (let k = 0; k < this.glowPer; k++) {
        const g0 = (slot * this.glowPer + k) * 16;
        gmA[g0] = 0; gmA[g0 + 5] = 0; gmA[g0 + 10] = 0; // flat plane: scale 0 hides it
      }
      gm.instanceMatrix.needsUpdate = true;
    }
  }

  clear() {
    this.indexById.clear();
    this.freeList.length = 0;
    this.mesh.count = 0;
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.glowMesh) this.glowMesh.count = 0;
  }

  dispose() {
    this.mesh.geometry.dispose();
    (this.mesh.material as THREE.Material).dispose();
    this.mesh.dispose();
    if (this.glowMesh) {
      this.glowMesh.geometry.dispose();
      (this.glowMesh.material as THREE.Material).dispose();
      this.glowMesh.dispose();
    }
  }
}

// ---------------------------------------------------------------------------
// Public facade: what game.ts talks to
// ---------------------------------------------------------------------------

export class EnemyFleet {
  readonly meshes: THREE.InstancedMesh[] = [];
  private batches = new Map<string, EnemyBatch>();
  private idToBatch = new Map<number, EnemyBatch>();
  private dt = 0;
  // One shared draw call: a small gem above every elemental variant.
  private marker = new THREE.InstancedMesh(
    new THREE.OctahedronGeometry(0.09),
    new THREE.MeshBasicMaterial(),
    512
  );
  private markerMatrix = new THREE.Matrix4();
  private markerColor = new THREE.Color();
  private variantTint = new THREE.Color();

  constructor(defs: Record<string, EnemyDef>, capacityPerType = 1024) {
    for (const def of Object.values(defs)) {
      const recipe = ENEMY_RECIPES[def.meshRecipe] ?? ENEMY_RECIPES.grunt;
      const b = new EnemyBatch(def.id, def, recipe, capacityPerType);
      this.batches.set(def.id, b);
      this.meshes.push(b.mesh);
      if (b.glowMesh) this.meshes.push(b.glowMesh);
    }
    this.marker.frustumCulled = false;
    this.marker.setColorAt(0, this.markerColor); // allocate instance colors up front
    this.marker.count = 0;
    this.meshes.push(this.marker);
  }

  /** Call once per frame before upserting (frame delta in seconds). */
  update(dt: number) {
    this.dt = dt;
    this.marker.count = 0; // refilled by this frame's upserts
  }

  /** Toggle enemy shadow casting (disable on low-end mobile). */
  setShadows(on: boolean) {
    for (const b of this.batches.values()) b.mesh.castShadow = on;
  }

  /** Y position for the HP bar above this enemy type. */
  hpBarY(defId: string) {
    const b = this.batches.get(defId);
    return (b ? b.recipe.height + b.recipe.y : 0.7) + 0.12;
  }

  /**
   * @param tint multiplies the baked vertex colors (white = unchanged).
   * @param hit  0..1 hit-squash amount.
   * @param faceYaw optional override heading (melee: face the bound NPC).
   * @param yOff vertical offset (melee lunge hop).
   * @param frozen hard-stop (Freeze component): pauses the walk cycle and idle
   *               bob/breathing so a frozen enemy holds its pose.
   * @param element target-side element of the snapshot (ElementWorlds §3):
   *               differs from the def's own element → apply the affix tint
   *               and the gem marker. Same as the def (or undefined) → plain.
   */
  upsert(
    id: number,
    def: EnemyDef,
    x: number,
    z: number,
    tint: THREE.Color,
    hit = 0,
    faceYaw: number | null = null,
    yOff = 0,
    frozen = false,
    element?: Element
  ) {
    const b = this.batches.get(def.id);
    if (!b) return;
    const affix =
      element && element !== (def.element ?? "physical")
        ? ELEMENT_AFFIXES[element as VariantElement]
        : undefined;
    if (affix) {
      const [r, g, bl] = affix.tint;
      // Keep the incoming status tint (frost, burn) and multiply the element on top.
      tint = this.variantTint.setRGB(tint.r * r, tint.g * g, tint.b * bl);
      const i = this.marker.count;
      if (i < 512) {
        this.markerMatrix.makeTranslation(x, this.hpBarY(def.id) + 0.18 + yOff, z);
        this.marker.setMatrixAt(i, this.markerMatrix);
        this.marker.setColorAt(i, this.markerColor.setRGB(r / 1.6, g / 1.6, bl / 1.6));
        this.marker.count = i + 1;
        this.marker.instanceMatrix.needsUpdate = true;
        this.marker.instanceColor!.needsUpdate = true;
      }
    }
    if (b.upsert(id, x, z, this.dt, def.speed, tint, hit, faceYaw, yOff, frozen))
      this.idToBatch.set(id, b);
  }

  syncActive(active: Set<number>) {
    for (const [id, b] of this.idToBatch) {
      if (!active.has(id)) {
        b.remove(id);
        this.idToBatch.delete(id);
      }
    }
  }

  clear() {
    for (const b of this.batches.values()) b.clear();
    this.idToBatch.clear();
    this.marker.count = 0;
  }

  dispose() {
    for (const b of this.batches.values()) b.dispose();
    this.batches.clear();
    this.idToBatch.clear();
    this.marker.geometry.dispose();
    (this.marker.material as THREE.Material).dispose();
    this.marker.dispose();
    this.meshes.length = 0;
  }
}