// AllyFleet — rendering for friendly NPCs (guard post sentries, outpost
// raiders). Structurally the sibling of EnemyFleet (one InstancedMesh per
// NPC type, baked vertex colors, GLSL injected via onBeforeCompile), but the
// animation set is different: NPCs stand and fight instead of marching, so
// the per-instance state drives idle breathing, a one-shot attack lunge, the
// render-side death fall (the sim purges dead entities instantly — the corpse
// animation is PURELY visual) and a scale-in on spawn/revive.
//
// Per-instance attributes:
//   aState vec4 = (phase, swing, die, spawn)
//     phase : idle-breath phase, advanced CPU-side by dt
//     swing : 1 right after an attack trigger, decays to 0 (~0.3s lunge)
//     die   : 0..1 death-fall progress (0.45s), then the slot is freed
//     spawn : 0..1 scale-in on first appearance / revive (0.2s)
//   aGlow float = emissive weight (visor slits, eye slits)
//
// Local forward is +Z, feet sit at y = 0.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { NpcDef } from "../data/types.ts";

type V3 = [number, number, number];

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _p = new THREE.Vector3();
const _s = new THREE.Vector3();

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

// Bake color (+ optional glow weight) into per-vertex attributes.
function bake(g: THREE.BufferGeometry, color: THREE.Color, glow = 0): THREE.BufferGeometry {
  const gg = g.index ? g.toNonIndexed() : g;
  if (gg.getAttribute("uv")) gg.deleteAttribute("uv");
  const pos = gg.getAttribute("position");
  const n = pos.count;
  const col = new Float32Array(n * 3);
  const gl = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    col[i * 3] = color.r;
    col[i * 3 + 1] = color.g;
    col[i * 3 + 2] = color.b;
    gl[i] = glow;
  }
  gg.setAttribute("color", new THREE.BufferAttribute(col, 3));
  gg.setAttribute("aGlow", new THREE.BufferAttribute(gl, 1));
  return gg;
}

const sph = (r: number, w = 8, h = 6) => new THREE.SphereGeometry(r, w, h);
const cyl = (rt: number, rb: number, h: number, seg = 6) => new THREE.CylinderGeometry(rt, rb, h, seg);
const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
const cone = (r: number, h: number, seg = 5) => new THREE.ConeGeometry(r, h, seg);
const hex = (c: number) => new THREE.Color(c);
const shade = (c: THREE.Color, k: number) => c.clone().multiplyScalar(k);

const SKIN = hex(0xd9a066);
const IRON = hex(0x6b7078);
const IRON_DK = hex(0x3a3f4a);
const LEATHER = hex(0x5c4327);

// GUARD: blue-tunic sentry with a round shield facing +Z (the street), a
// spear in the right hand, metal shoulders and a glowing visor slit.
function guardNpcGeometry(c: THREE.Color): THREE.BufferGeometry {
  const L: THREE.BufferGeometry[] = [];
  const tunic = shade(c, 0.95);
  // boots + legs
  for (const sx of [-1, 1]) {
    L.push(bake(xf(box(0.09, 0.07, 0.14), [sx * 0.07, 0.035, 0.02]), LEATHER));
    L.push(bake(xf(cyl(0.045, 0.05, 0.16), [sx * 0.07, 0.14, 0]), shade(c, 0.5)));
  }
  // torso + belt + tabard stripe
  L.push(bake(xf(cyl(0.13, 0.16, 0.3, 7), [0, 0.36, 0]), tunic));
  L.push(bake(xf(cyl(0.165, 0.165, 0.045, 7), [0, 0.24, 0]), LEATHER));
  L.push(bake(xf(box(0.07, 0.24, 0.02), [0, 0.36, 0.15]), shade(c, 0.6)));
  // metal shoulders
  for (const sx of [-1, 1]) {
    L.push(bake(xf(sph(0.07, 6, 5), [sx * 0.16, 0.5, 0], [1.2, 0.8, 1]), IRON));
  }
  // head + helmet + glowing visor slit
  L.push(bake(xf(sph(0.095, 8, 6), [0, 0.6, 0]), SKIN));
  L.push(bake(xf(sph(0.105, 8, 6, ), [0, 0.63, 0], [1, 0.75, 1]), IRON));
  L.push(bake(xf(box(0.11, 0.025, 0.03), [0, 0.6, 0.085]), hex(0x7ec8ff), 1.4));
  // round shield on the left arm, facing +Z (toward the enemies)
  const shield = cyl(0.16, 0.16, 0.03, 10);
  shield.rotateX(Math.PI / 2);
  L.push(bake(xf(shield, [-0.19, 0.38, 0.1]), shade(c, 0.75)));
  L.push(bake(xf(sph(0.045, 6, 5), [-0.19, 0.38, 0.125]), IRON));
  L.push(bake(xf(new THREE.TorusGeometry(0.16, 0.016, 4, 12), [-0.19, 0.38, 0.1]), IRON_DK));
  // spear in the right hand, held vertical, slight forward tilt
  L.push(bake(xf(cyl(0.013, 0.013, 0.72, 4), [0.19, 0.42, 0.04], 1, [0.12, 0, 0]), LEATHER));
  L.push(bake(xf(cone(0.03, 0.1, 4), [0.19, 0.8, 0.085]), IRON));
  return mergeGeometries(L, false)!;
}

// RAIDER: lean mercenary in dark leathers with a red scarf, twin short blades
// and a glowing red eye slit.
function raiderNpcGeometry(c: THREE.Color): THREE.BufferGeometry {
  const L: THREE.BufferGeometry[] = [];
  const cloth = shade(c, 0.4);
  for (const sx of [-1, 1]) {
    L.push(bake(xf(box(0.08, 0.06, 0.13), [sx * 0.06, 0.03, 0.02]), IRON_DK));
    L.push(bake(xf(cyl(0.04, 0.045, 0.18), [sx * 0.06, 0.14, 0]), cloth));
  }
  // slim torso + wrap band
  L.push(bake(xf(cyl(0.1, 0.13, 0.32, 7), [0, 0.38, 0], [0.9, 1, 0.75]), cloth));
  L.push(bake(xf(cyl(0.125, 0.13, 0.035, 7), [0, 0.3, 0]), shade(c, 0.65)));
  // red scarf
  L.push(bake(xf(new THREE.TorusGeometry(0.095, 0.032, 5, 10), [0, 0.55, 0], [1, 0.7, 1], [Math.PI / 2, 0, 0]), c));
  L.push(bake(xf(box(0.05, 0.14, 0.02), [0.05, 0.47, -0.09], 1, [0.25, 0, 0.1]), c));
  // head + red eye slit
  L.push(bake(xf(sph(0.085, 8, 6), [0, 0.64, 0]), hex(0x2a2530)));
  L.push(bake(xf(box(0.1, 0.02, 0.025), [0, 0.645, 0.075]), hex(0xff3b2e), 1.5));
  // arms + twin short blades, angled outward
  for (const sx of [-1, 1]) {
    L.push(bake(xf(cyl(0.03, 0.035, 0.16), [sx * 0.15, 0.42, 0.03], 1, [0.3, 0, -sx * 0.5]), cloth));
    const blade = box(0.02, 0.24, 0.008);
    L.push(bake(xf(blade, [sx * 0.21, 0.42, 0.14], 1, [-0.9, 0, -sx * 0.35]), IRON));
    L.push(bake(xf(cone(0.018, 0.05, 4), [sx * 0.235, 0.5, 0.185], 1, [-0.9, 0, -sx * 0.35]), IRON));
  }
  return mergeGeometries(L, false)!;
}

interface AllyRecipe {
  build: (c: THREE.Color) => THREE.BufferGeometry;
  height: number; // for HP bar placement
  bob: number; // idle-breath amplitude
  swing: number; // attack lunge distance
  idle: number; // phase radians per second
  glow: number; // emissive multiplier
}

export const NPC_RECIPES: Record<string, AllyRecipe> = {
  guardNpc: { build: guardNpcGeometry, height: 0.82, bob: 0.02, swing: 0.16, idle: 2.2, glow: 1.1 },
  raiderNpc: { build: raiderNpcGeometry, height: 0.76, bob: 0.025, swing: 0.2, idle: 2.6, glow: 1.1 },
};

// ---------------------------------------------------------------------------
// Shader: idle bob + attack lunge + death fall + spawn scale-in + emissive.
// ---------------------------------------------------------------------------

const VERT_DECL = /* glsl */ `
attribute vec4 aState;
attribute float aGlow;
uniform float uBob;
uniform float uSwing;
varying float vGlow;
`;

const VERT_POS = /* glsl */ `
vec3 transformed = vec3( position );
float ph = aState.x;
float swing = aState.y;
float die = aState.z;
float spawn = aState.w;
// idle breathing bob (upper body only)
float ramp = clamp(position.y * 1.6, 0.0, 1.0);
transformed.y += sin(ph) * uBob * ramp;
// attack lunge: one-shot forward thrust
float s = sin(swing * 3.14159265);
transformed.z += s * uSwing;
transformed.y -= s * 0.03;
// death: fall backward around the feet + sink into the ground
float ang = die * 1.45;
float ca = cos(ang), sa = sin(ang);
float py = transformed.y, pz = transformed.z;
transformed.y = py * ca + pz * sa;
transformed.z = -py * sa + pz * ca;
transformed.y -= die * 0.18;
// spawn / revive: scale in from the feet
transformed *= spawn;
vGlow = aGlow;
`;

const FRAG_DECL = /* glsl */ `
varying float vGlow;
uniform float uGlow;
`;

const FRAG_EMISSIVE = /* glsl */ `
#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vGlow * uGlow;
`;

function createAllyMaterial(recipe: AllyRecipe): THREE.Material {
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.08 });
  const bobU = { value: recipe.bob };
  const swingU = { value: recipe.swing };
  const glowU = { value: recipe.glow };
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uBob = bobU;
    shader.uniforms.uSwing = swingU;
    shader.uniforms.uGlow = glowU;
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\n" + VERT_DECL)
      .replace("#include <begin_vertex>", VERT_POS);
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\n" + FRAG_DECL)
      .replace("#include <emissivemap_fragment>", FRAG_EMISSIVE);
  };
  mat.customProgramCacheKey = () => "allyfleet-v1";
  return mat;
}

const DEATH_TIME = 0.45;
const SPAWN_TIME = 0.2;
const SWING_TIME = 0.3;

class AllyBatch {
  readonly mesh: THREE.InstancedMesh;
  private recipe: AllyRecipe;
  private indexById = new Map<number, number>();
  private freeList: number[] = [];
  private stateAttr: THREE.InstancedBufferAttribute;
  private phase: Float32Array;
  private swing: Float32Array;
  private die: Float32Array;
  private spawn: Float32Array;
  private dyingById = new Map<number, number>();
  private dyingSlots: number[] = [];
  private yaw: Float32Array;
  private lastX: Float32Array;
  private lastZ: Float32Array;
  readonly capacity: number;

  constructor(defId: string, def: NpcDef, recipe: AllyRecipe, requested: number) {
    this.recipe = recipe;
    this.capacity = requested;
    const geo = recipe.build(new THREE.Color(def.color[0], def.color[1], def.color[2]));
    this.stateAttr = new THREE.InstancedBufferAttribute(new Float32Array(requested * 4), 4);
    this.stateAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute("aState", this.stateAttr);
    const mat = createAllyMaterial(recipe);
    this.mesh = new THREE.InstancedMesh(geo, mat, requested);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(requested * 3).fill(1), 3);
    this.mesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
    this.mesh.count = 0;
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = false;
    this.phase = new Float32Array(requested);
    this.swing = new Float32Array(requested);
    this.die = new Float32Array(requested);
    this.spawn = new Float32Array(requested);
    this.yaw = new Float32Array(requested);
    this.lastX = new Float32Array(requested);
    this.lastZ = new Float32Array(requested);
    void defId;
  }

  hpBarY(): number {
    return this.recipe.height + 0.1;
  }

  private writeMatrix(slot: number, x: number, z: number) {
    const yaw = this.yaw[slot];
    const c = Math.cos(yaw);
    const s = Math.sin(yaw);
    const m = this.mesh.instanceMatrix.array as Float32Array;
    const o = slot * 16;
    m[o] = c; m[o + 1] = 0; m[o + 2] = -s; m[o + 3] = 0;
    m[o + 4] = 0; m[o + 5] = 1; m[o + 6] = 0; m[o + 7] = 0;
    m[o + 8] = s; m[o + 9] = 0; m[o + 10] = c; m[o + 11] = 0;
    m[o + 12] = x; m[o + 13] = 0; m[o + 14] = z; m[o + 15] = 1;
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  private writeState(slot: number) {
    const a = this.stateAttr.array as Float32Array;
    a[slot * 4] = this.phase[slot];
    a[slot * 4 + 1] = this.swing[slot];
    a[slot * 4 + 2] = this.die[slot];
    a[slot * 4 + 3] = this.spawn[slot];
    this.stateAttr.needsUpdate = true;
  }

  private writeColor(slot: number, r: number, g: number, b: number) {
    const ca = this.mesh.instanceColor!.array as Float32Array;
    ca[slot * 3] = r;
    ca[slot * 3 + 1] = g;
    ca[slot * 3 + 2] = b;
    this.mesh.instanceColor!.needsUpdate = true;
  }

  /** Live NPC appears (or a dying one is revived — e.g. instant upgrade revive). */
  upsert(id: number, x: number, z: number, facingX: number, facingZ: number, dt: number, tint: THREE.Color) {
    let slot = this.indexById.get(id);
    if (slot === undefined) {
      // Revive of a slot that is mid-death-fall: cancel the fall, scale back in.
      const dyingSlot = this.dyingById.get(id);
      if (dyingSlot !== undefined) {
        slot = dyingSlot;
        this.dyingById.delete(id);
        this.dyingSlots = this.dyingSlots.filter((s) => s !== slot);
        this.die[slot] = 0;
      } else {
        slot = this.freeList.length ? this.freeList.pop()! : this.mesh.count;
        if (slot >= this.capacity) return;
        this.indexById.set(id, slot);
        this.mesh.count = Math.max(this.mesh.count, slot + 1);
        this.phase[slot] = ((id * 0.6180339887) % 1) * Math.PI * 2;
      }
      this.spawn[slot] = 0.001;
      this.yaw[slot] = Math.atan2(facingX, facingZ);
      this.lastX[slot] = x;
      this.lastZ[slot] = z;
    }
    // Smooth the position (raiders walk; guards are static).
    const px = this.lastX[slot] + (x - this.lastX[slot]) * Math.min(1, dt * 14);
    const pz = this.lastZ[slot] + (z - this.lastZ[slot]) * Math.min(1, dt * 14);
    this.lastX[slot] = x;
    this.lastZ[slot] = z;
    // Yaw smoothing toward the facing vector.
    const want = Math.atan2(facingX, facingZ);
    let d = want - this.yaw[slot];
    d = Math.atan2(Math.sin(d), Math.cos(d));
    this.yaw[slot] += d * Math.min(1, dt * 10);
    // Advance animation state.
    this.phase[slot] += dt * this.recipe.idle;
    this.swing[slot] = Math.max(0, this.swing[slot] - dt / SWING_TIME);
    this.spawn[slot] = Math.min(1, this.spawn[slot] + dt / SPAWN_TIME);
    this.writeMatrix(slot, px, pz);
    this.writeState(slot);
    this.writeColor(slot, tint.r, tint.g, tint.b);
  }

  /** One-shot attack lunge trigger (rising edge of the snapshot attacking flag). */
  attack(id: number) {
    const slot = this.indexById.get(id);
    if (slot !== undefined) {
      this.swing[slot] = 1;
      this.writeState(slot);
    }
  }

  /** Start the render-side death fall. The slot stays occupied until it ends. */
  markDead(id: number) {
    const slot = this.indexById.get(id);
    if (slot === undefined) return;
    this.indexById.delete(id);
    this.dyingById.set(id, slot);
    this.dyingSlots.push(slot);
    this.die[slot] = 0.001;
    this.writeState(slot);
  }

  /** Per-frame: advance death falls, gray-tint the corpses, free finished slots. */
  update(dt: number) {
    for (let i = this.dyingSlots.length - 1; i >= 0; i--) {
      const slot = this.dyingSlots[i];
      this.die[slot] = Math.min(1, this.die[slot] + dt / DEATH_TIME);
      this.writeState(slot);
      const gray = 0.5 - this.die[slot] * 0.25;
      this.writeColor(slot, gray, gray, gray * 1.05);
      if (this.die[slot] >= 1) {
        this.dyingSlots.splice(i, 1);
        // Remove any dyingById entry pointing at this slot.
        for (const [did, dslot] of this.dyingById) {
          if (dslot === slot) this.dyingById.delete(did);
        }
        // Collapse the instance so it vanishes immediately.
        const m = this.mesh.instanceMatrix.array as Float32Array;
        const o = slot * 16;
        m[o] = 0; m[o + 1] = 0; m[o + 2] = 0;
        m[o + 4] = 0; m[o + 5] = 0; m[o + 6] = 0;
        m[o + 8] = 0; m[o + 9] = 0; m[o + 10] = 0;
        this.mesh.instanceMatrix.needsUpdate = true;
        this.freeList.push(slot);
      }
    }
  }

  /** Remove ids that vanished WITHOUT markDead (generation reset etc.). */
  syncActive(active: Set<number>) {
    for (const [id, slot] of this.indexById) {
      if (!active.has(id)) {
        this.indexById.delete(id);
        this.freeList.push(slot);
        const m = this.mesh.instanceMatrix.array as Float32Array;
        const o = slot * 16;
        m[o] = 0; m[o + 1] = 0; m[o + 2] = 0;
        m[o + 4] = 0; m[o + 5] = 0; m[o + 6] = 0;
        m[o + 8] = 0; m[o + 9] = 0; m[o + 10] = 0;
        this.mesh.instanceMatrix.needsUpdate = true;
      }
    }
  }

  clear() {
    this.indexById.clear();
    this.dyingById.clear();
    this.dyingSlots.length = 0;
    this.freeList.length = 0;
    this.mesh.count = 0;
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

export class AllyFleet {
  readonly meshes: THREE.InstancedMesh[] = [];
  private batches = new Map<string, AllyBatch>();
  private idToBatch = new Map<number, AllyBatch>();

  constructor(defs: Record<string, NpcDef>, capacityPerType = 64) {
    for (const def of Object.values(defs)) {
      const recipe = NPC_RECIPES[def.meshRecipe] ?? NPC_RECIPES.guardNpc;
      const b = new AllyBatch(def.id, def, recipe, capacityPerType);
      this.batches.set(def.id, b);
      this.meshes.push(b.mesh);
    }
  }

  hpBarY(defId: string): number {
    const b = this.batches.get(defId);
    return b ? b.hpBarY() : 0.8;
  }

  upsert(id: number, defId: string, x: number, z: number, facingX: number, facingZ: number, dt: number, tint: THREE.Color) {
    const b = this.batches.get(defId);
    if (!b) return;
    b.upsert(id, x, z, facingX, facingZ, dt, tint);
    this.idToBatch.set(id, b);
  }

  attack(id: number) {
    const b = this.idToBatch.get(id);
    b?.attack(id);
  }

  markDead(id: number) {
    const b = this.idToBatch.get(id);
    if (!b) return;
    b.markDead(id);
    this.idToBatch.delete(id);
  }

  /** Advance death animations. Call once per frame. */
  update(dt: number) {
    for (const b of this.batches.values()) b.update(dt);
  }

  syncActive(active: Set<number>) {
    for (const [id, b] of this.idToBatch) {
      if (!active.has(id)) b.syncActive(active);
    }
    // Drop batch bookkeeping for ids no longer active anywhere.
    for (const [id] of this.idToBatch) {
      if (!active.has(id)) this.idToBatch.delete(id);
    }
  }

  clear() {
    for (const b of this.batches.values()) b.clear();
    this.idToBatch.clear();
  }
}