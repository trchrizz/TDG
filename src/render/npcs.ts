// AllyFleet — rendering for friendly NPCs (guard post sentries, outpost
// raiders). Uses per-vertex part IDs (aPart) in the vertex shader so arms,
// shield, weapons, torso and cloak articulate independently around anatomical
// pivots in a single InstancedMesh draw call per NPC type.
//
// Per-instance attributes:
//   aState vec4 = (phase, swing, die, spawn)
//   aBlock float = 1 right after a block/parry trigger, decays to 0 (~0.32s)
//
// Per-vertex attributes:
//   aGlow float = emissive weight (visor slits, eye slits)
//   aPart float = 0: legs/feet, 1: torso/head, 2: right arm/weapon,
//                 3: left arm/shield, 4: scarf/cloak tail
//
// Local forward is +Z, feet sit at y = 0.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { NpcDef } from "../data/types.ts";

type V3 = [number, number, number];

const PART_LEGS = 0;
const PART_TORSO = 1;
const PART_R_ARM = 2;
const PART_L_ARM = 3;
const PART_CLOTH = 4;
const PART_LOG = 5; // the log the fire thrower holds; it leaves the hand at release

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

function hash3(x: number, y: number, z: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

// Bake shaded vertex colors, emissive weight, and body-part ID into non-indexed geometry.
function bake(
  g: THREE.BufferGeometry,
  color: THREE.Color,
  part = PART_TORSO,
  options: { glow?: number; jitter?: number; grad?: number } = {}
): THREE.BufferGeometry {
  const { glow = 0, jitter = 0.06, grad = 0.14 } = options;
  const gg = g.index ? g.toNonIndexed() : g;
  if (gg.getAttribute("uv")) gg.deleteAttribute("uv");
  const pos = gg.getAttribute("position");
  const n = pos.count;
  const col = new Float32Array(n * 3);
  const gl = new Float32Array(n);
  const pt = new Float32Array(n);

  for (let i = 0; i < n; i++) {
    const vx = pos.getX(i);
    const vy = pos.getY(i);
    const vz = pos.getZ(i);
    // Subtle vertical lighting gradient + organic material grain
    const heightShade = 1 - grad * 0.5 + Math.min(1, Math.max(0, vy / 0.75)) * grad;
    const grain = 1 + (hash3(vx * 19, vy * 23, vz * 17) - 0.5) * jitter;
    const k = glow > 0 ? 1 : heightShade * grain;

    col[i * 3] = Math.min(1, color.r * k);
    col[i * 3 + 1] = Math.min(1, color.g * k);
    col[i * 3 + 2] = Math.min(1, color.b * k);
    gl[i] = glow;
    pt[i] = part;
  }

  gg.setAttribute("color", new THREE.BufferAttribute(col, 3));
  gg.setAttribute("aGlow", new THREE.BufferAttribute(gl, 1));
  gg.setAttribute("aPart", new THREE.BufferAttribute(pt, 1));
  return gg;
}

const sph = (r: number, w = 8, h = 6) => new THREE.SphereGeometry(r, w, h);
const cyl = (rt: number, rb: number, h: number, seg = 7) => new THREE.CylinderGeometry(rt, rb, h, seg);
const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
const cone = (r: number, h: number, seg = 5) => new THREE.ConeGeometry(r, h, seg);
const hex = (c: number) => new THREE.Color(c);
const shade = (c: THREE.Color, k: number) => c.clone().multiplyScalar(k);

const SKIN = hex(0xd9a066);
const IRON = hex(0x78808c);
const IRON_LT = hex(0xa8b0bd);
const IRON_DK = hex(0x363b45);
const BRASS = hex(0xd4a24c);
const LEATHER = hex(0x5c4126);
const LEATHER_DK = hex(0x3b2816);
const WOOD = hex(0x6e4b2c);

// GUARD: armored city sentry with articulated shield arm, spear arm,
// nasal helmet, tabard skirt, and riveted round shield.
function guardNpcGeometry(c: THREE.Color): THREE.BufferGeometry {
  const L: THREE.BufferGeometry[] = [];
  const tunic = shade(c, 0.95);
  const tunicDk = shade(c, 0.52);
  const trim = shade(c, 1.2);

  // --- PART_LEGS (0): Boots, greaves, knee guards ---
  for (const sx of [-1, 1]) {
    // Staggered combat stance (left foot slightly forward)
    const fz = sx < 0 ? 0.03 : -0.025;
    L.push(bake(xf(box(0.088, 0.065, 0.145), [sx * 0.072, 0.032, fz + 0.02]), LEATHER_DK, PART_LEGS));
    L.push(bake(xf(box(0.092, 0.022, 0.15), [sx * 0.072, 0.011, fz + 0.02]), IRON_DK, PART_LEGS));
    L.push(bake(xf(cyl(0.044, 0.048, 0.17), [sx * 0.072, 0.14, fz]), tunicDk, PART_LEGS));
    // Knee cop
    L.push(bake(xf(sph(0.036, 6, 5), [sx * 0.072, 0.18, fz + 0.036], [1, 1.1, 0.7]), IRON, PART_LEGS));
  }

  // --- PART_TORSO (1): Tunic, tabard skirt, belt, chest trim, pauldrons, helmet ---
  L.push(bake(xf(cyl(0.132, 0.158, 0.29, 8), [0, 0.365, 0]), tunic, PART_TORSO));
  // Lower tabard skirt hanging over hips
  L.push(bake(xf(cyl(0.156, 0.175, 0.11, 8), [0, 0.21, 0]), tunicDk, PART_TORSO));
  // Front & back tabard center stripe
  L.push(bake(xf(box(0.072, 0.31, 0.018), [0, 0.33, 0.148]), trim, PART_TORSO));
  L.push(bake(xf(box(0.072, 0.28, 0.018), [0, 0.33, -0.148]), tunicDk, PART_TORSO));
  // Belt + brass buckle
  L.push(bake(xf(cyl(0.163, 0.165, 0.042, 8), [0, 0.255, 0]), LEATHER, PART_TORSO));
  L.push(bake(xf(box(0.055, 0.048, 0.024), [0, 0.255, 0.162]), BRASS, PART_TORSO, { jitter: 0.02 }));
  // Collar gorget
  L.push(bake(xf(cyl(0.095, 0.125, 0.045, 8), [0, 0.515, 0]), IRON, PART_TORSO));

  // Layered metal pauldrons (shoulders)
  for (const sx of [-1, 1]) {
    L.push(bake(xf(sph(0.074, 7, 5), [sx * 0.162, 0.495, 0], [1.18, 0.82, 1.05], [0, 0, -sx * 0.22]), IRON, PART_TORSO));
    L.push(bake(xf(sph(0.064, 7, 5), [sx * 0.172, 0.455, 0], [1.12, 0.72, 1.0], [0, 0, -sx * 0.3]), IRON_DK, PART_TORSO));
  }

  // Head + kettle/spangenhelm + nasal guard + crest + glowing visor
  L.push(bake(xf(sph(0.09, 8, 6), [0, 0.605, 0]), SKIN, PART_TORSO, { jitter: 0.03 }));
  L.push(bake(xf(sph(0.106, 9, 7), [0, 0.635, -0.005], [1.02, 0.82, 1.06]), IRON, PART_TORSO));
  // Helmet brim & neck guard
  L.push(bake(xf(cyl(0.114, 0.118, 0.022, 9), [0, 0.615, -0.005]), IRON_DK, PART_TORSO));
  L.push(bake(xf(cyl(0.108, 0.116, 0.055, 7), [0, 0.585, -0.025], [1, 1, 0.85]), IRON_DK, PART_TORSO));
  // Nasal guard & crest
  L.push(bake(xf(box(0.018, 0.065, 0.022), [0, 0.59, 0.104]), IRON_LT, PART_TORSO));
  L.push(bake(xf(box(0.022, 0.045, 0.15), [0, 0.715, -0.01]), c, PART_TORSO));
  // Glowing visor slit
  L.push(bake(xf(box(0.112, 0.022, 0.028), [0, 0.605, 0.088]), hex(0x7ec8ff), PART_TORSO, { glow: 1.45 }));

  // --- PART_R_ARM (2): Right arm + braced spear (pivot ~ [0.18, 0.47, 0]) ---
  // Upper arm + forearm/gauntlet
  L.push(bake(xf(cyl(0.034, 0.038, 0.13, 6), [0.185, 0.42, 0.015], 1, [0.22, 0, -0.14]), tunicDk, PART_R_ARM));
  L.push(bake(xf(cyl(0.032, 0.036, 0.13, 6), [0.195, 0.365, 0.075], 1, [1.05, 0, -0.08]), IRON, PART_R_ARM));
  // Spear shaft (angled slightly forward in guard pose)
  L.push(bake(xf(cyl(0.013, 0.014, 0.78, 6), [0.2, 0.43, 0.11], 1, [0.24, 0, 0]), WOOD, PART_R_ARM));
  // Brass shaft collars
  L.push(bake(xf(cyl(0.018, 0.018, 0.025, 6), [0.2, 0.72, 0.182], 1, [0.24, 0, 0]), BRASS, PART_R_ARM));
  L.push(bake(xf(cyl(0.017, 0.017, 0.025, 6), [0.2, 0.22, 0.058], 1, [0.24, 0, 0]), BRASS, PART_R_ARM));
  // Butt spike
  L.push(bake(xf(cone(0.018, 0.06, 4), [0.2, 0.045, 0.014], 1, [Math.PI + 0.24, 0, 0]), IRON_DK, PART_R_ARM));
  // Leaf-bladed spearhead
  L.push(bake(xf(cone(0.032, 0.12, 4), [0.2, 0.835, 0.21], [1.2, 1, 0.55], [0.24, 0, 0]), IRON_LT, PART_R_ARM));

  // --- PART_L_ARM (3): Left arm + detailed round shield (pivot ~ [-0.18, 0.47, 0]) ---
  L.push(bake(xf(cyl(0.034, 0.038, 0.13, 6), [-0.18, 0.42, 0.03], 1, [0.35, 0, 0.16]), tunicDk, PART_L_ARM));
  L.push(bake(xf(cyl(0.032, 0.035, 0.12, 6), [-0.185, 0.37, 0.085], 1, [1.1, 0, 0.1]), IRON, PART_L_ARM));
  // Round shield facing +Z
  const shieldBody = cyl(0.168, 0.168, 0.026, 12);
  shieldBody.rotateX(Math.PI / 2);
  L.push(bake(xf(shieldBody, [-0.185, 0.375, 0.135], 1, [0, 0.18, 0]), shade(c, 0.82), PART_L_ARM));
  // Shield inner cross-stripe + iron rim + central boss
  L.push(bake(xf(box(0.31, 0.035, 0.03), [-0.185, 0.375, 0.136], 1, [0, 0.18, 0.4]), trim, PART_L_ARM));
  L.push(bake(xf(new THREE.TorusGeometry(0.168, 0.017, 5, 14), [-0.185, 0.375, 0.135], 1, [0, 0.18, 0]), IRON_DK, PART_L_ARM));
  L.push(bake(xf(sph(0.048, 7, 5), [-0.18, 0.375, 0.155], [1, 1, 0.75]), IRON_LT, PART_L_ARM));

  return mergeGeometries(L, false)!;
}

// RAIDER: agile mercenary in dark leathers, hooded cowl, red scarf with
// fluttering tail, chest bandolier, and twin curved short blades.
function raiderNpcGeometry(c: THREE.Color): THREE.BufferGeometry {
  const L: THREE.BufferGeometry[] = [];
  const cloth = shade(c, 0.34);
  const leather = shade(c, 0.24);
  const scarfCol = shade(c, 1.05);

  // --- PART_LEGS (0): Athletic wide stance ---
  for (const sx of [-1, 1]) {
    const fz = sx > 0 ? 0.035 : -0.035;
    L.push(bake(xf(box(0.078, 0.058, 0.135), [sx * 0.072, 0.029, fz + 0.018]), IRON_DK, PART_LEGS));
    L.push(bake(xf(cyl(0.042, 0.046, 0.185), [sx * 0.068, 0.145, fz], 1, [0, 0, -sx * 0.05]), cloth, PART_LEGS));
    // Shin wrap
    L.push(bake(xf(cyl(0.046, 0.048, 0.06, 6), [sx * 0.07, 0.095, fz]), LEATHER, PART_LEGS));
  }

  // --- PART_TORSO (1): Slim jerkin, bandolier, belt pouches, hooded head ---
  L.push(bake(xf(cyl(0.105, 0.132, 0.31, 8), [0, 0.385, 0], [0.95, 1, 0.78]), cloth, PART_TORSO));
  // Tunic hem
  L.push(bake(xf(cyl(0.13, 0.145, 0.08, 8), [0, 0.225, 0], [0.96, 1, 0.8]), leather, PART_TORSO));
  // Diagonal leather bandolier + brass buckle
  L.push(bake(xf(box(0.035, 0.3, 0.19), [0, 0.39, 0], 1, [0, 0, 0.48]), LEATHER, PART_TORSO));
  L.push(bake(xf(box(0.032, 0.032, 0.018), [-0.02, 0.41, 0.098]), BRASS, PART_TORSO));
  // Waist belt + side pouches
  L.push(bake(xf(cyl(0.134, 0.136, 0.038, 8), [0, 0.285, 0], [0.96, 1, 0.8]), LEATHER_DK, PART_TORSO));
  for (const sx of [-1, 1]) {
    L.push(bake(xf(box(0.045, 0.065, 0.055), [sx * 0.13, 0.265, 0.02]), LEATHER, PART_TORSO));
  }

  // Red scarf wrap around neck
  L.push(bake(xf(new THREE.TorusGeometry(0.098, 0.034, 6, 12), [0, 0.548, 0], [1.05, 0.75, 1.02], [Math.PI / 2, 0, 0.08]), scarfCol, PART_TORSO));

  // Hooded head + glowing red eye slit
  L.push(bake(xf(sph(0.084, 8, 6), [0, 0.635, 0.005]), hex(0x231f29), PART_TORSO));
  // Hood cowl
  L.push(bake(xf(sph(0.098, 8, 6), [0, 0.648, -0.012], [1.02, 1.05, 1.12]), leather, PART_TORSO));
  L.push(bake(xf(cone(0.065, 0.12, 5), [0, 0.66, -0.095], 1, [-1.15, 0, 0]), leather, PART_TORSO));
  // Glowing red eye slit
  L.push(bake(xf(box(0.098, 0.019, 0.024), [0, 0.642, 0.078]), hex(0xff3b2e), PART_TORSO, { glow: 1.55 }));

  // --- PART_CLOTH (4): Fluttering scarf tails at the back ---
  L.push(bake(xf(box(0.055, 0.18, 0.016), [0.045, 0.455, -0.095], 1, [0.28, -0.15, 0.12]), scarfCol, PART_CLOTH));
  L.push(bake(xf(box(0.042, 0.14, 0.014), [-0.015, 0.47, -0.098], 1, [0.22, 0.1, -0.08]), shade(scarfCol, 0.82), PART_CLOTH));

  // --- PART_R_ARM (2) & PART_L_ARM (3): Arms, bracers, gloved hands & twin short swords ---
  for (const sx of [-1, 1]) {
    const part = sx > 0 ? PART_R_ARM : PART_L_ARM;

    // Shoulder pad + upper arm (shoulder [sx*0.135, 0.495, 0] -> elbow [sx*0.163, 0.372, -0.031])
    L.push(bake(xf(sph(0.048, 6, 5), [sx * 0.135, 0.495, 0]), leather, part));
    L.push(bake(xf(cyl(0.03, 0.034, 0.13, 6), [sx * 0.149, 0.434, -0.016], 1, [0.25, 0, sx * 0.22]), cloth, part));
    L.push(bake(xf(sph(0.032, 6, 5), [sx * 0.163, 0.372, -0.031]), cloth, part));

    // Forearm + leather bracer (elbow -> hand [sx*0.179, 0.425, 0.087])
    L.push(bake(xf(cyl(0.032, 0.03, 0.13, 6), [sx * 0.171, 0.398, 0.028], 1, [1.15, 0, -sx * 0.12]), LEATHER, part));

    // Gloved fist gripping the hilt
    L.push(bake(xf(sph(0.033, 6, 5), [sx * 0.179, 0.425, 0.087], [1, 1, 1.15]), LEATHER_DK, part));

    // Twin short swords: all parts collinear along rot [0.78, 0, -sx * 0.18], anchored inside the fist
    const swRot: V3 = [0.78, 0, -sx * 0.18];
    // Pommel + grip (centered in hand) + brass crossguard
    L.push(bake(xf(sph(0.018, 5, 4), [sx * 0.171, 0.396, 0.058]), BRASS, part));
    L.push(bake(xf(cyl(0.013, 0.013, 0.076, 5), [sx * 0.179, 0.425, 0.087], 1, swRot), LEATHER_DK, part));
    L.push(bake(xf(box(0.056, 0.016, 0.022), [sx * 0.187, 0.454, 0.116], 1, swRot), BRASS, part));
    // Solid blade + flush tapered tip
    L.push(bake(xf(box(0.014, 0.215, 0.034), [sx * 0.207, 0.533, 0.194], 1, swRot), IRON, part));
    L.push(bake(xf(cone(0.018, 0.065, 4), [sx * 0.231, 0.629, 0.289], [0.42, 1, 0.96], swRot), IRON_LT, part));
  }

  return mergeGeometries(L, false)!;
}

// FIRE THROWER: hooded camp hand with goggles, a firewood bundle on the back and a
// glowing log in the right hand. The log is its own part (PART_LOG) so it can leave
// the hand at the moment of the throw. Arm pivot like the others: [0.18, 0.47, 0].
function fireThrowerNpcGeometry(c: THREE.Color): THREE.BufferGeometry {
  const L: THREE.BufferGeometry[] = [];
  const jerkin = shade(c, 0.5);
  const jerkinDk = shade(c, 0.36);
  const trousers = hex(0x4a3526);
  const scarf = c.clone();
  const char = hex(0x3a2616);
  const emberCol = hex(0xff7a1f);

  // --- PART_LEGS (0): boots, charred trousers, knee wraps ---
  for (const sx of [-1, 1]) {
    L.push(bake(xf(box(0.088, 0.065, 0.145), [sx * 0.072, 0.032, 0.02]), LEATHER_DK, PART_LEGS));
    L.push(bake(xf(cyl(0.044, 0.048, 0.17), [sx * 0.072, 0.145, 0]), trousers, PART_LEGS));
    L.push(bake(xf(cyl(0.05, 0.05, 0.03, 6), [sx * 0.072, 0.15, 0]), LEATHER, PART_LEGS));
  }

  // --- PART_TORSO (1): jerkin, apron, belt, strap, scarf, hood + goggles, wood bundle ---
  L.push(bake(xf(cyl(0.125, 0.15, 0.29, 8), [0, 0.365, 0]), jerkin, PART_TORSO));
  L.push(bake(xf(cyl(0.15, 0.17, 0.1, 8), [0, 0.21, 0]), jerkinDk, PART_TORSO));
  L.push(bake(xf(box(0.16, 0.26, 0.02), [0, 0.31, 0.145]), LEATHER, PART_TORSO));
  L.push(bake(xf(cyl(0.155, 0.158, 0.04, 8), [0, 0.255, 0]), LEATHER_DK, PART_TORSO));
  L.push(bake(xf(box(0.05, 0.045, 0.024), [0, 0.255, 0.16]), BRASS, PART_TORSO, { jitter: 0.02 }));
  L.push(bake(xf(box(0.045, 0.065, 0.055), [0.14, 0.25, 0.06]), LEATHER, PART_TORSO)); // ember pouch
  L.push(bake(xf(box(0.03, 0.3, 0.17), [0, 0.37, 0], 1, [0, 0, 0.48]), LEATHER_DK, PART_TORSO));
  L.push(bake(xf(new THREE.TorusGeometry(0.095, 0.033, 6, 12), [0, 0.545, 0], [1.05, 0.75, 1.02], [Math.PI / 2, 0, 0.08]), scarf, PART_TORSO));
  L.push(bake(xf(sph(0.085, 8, 6), [0, 0.605, 0]), SKIN, PART_TORSO, { jitter: 0.03 }));
  L.push(bake(xf(sph(0.1, 8, 6), [0, 0.625, -0.012], [1.02, 0.95, 1.1]), shade(c, 0.45), PART_TORSO));
  L.push(bake(xf(cone(0.06, 0.14, 5), [0, 0.61, -0.1], 1, [-1.1, 0, 0]), shade(c, 0.4), PART_TORSO));
  L.push(bake(xf(box(0.1, 0.05, 0.03), [0, 0.583, 0.078]), hex(0x2a1f1a), PART_TORSO)); // face cloth
  L.push(bake(xf(cyl(0.104, 0.104, 0.018, 9), [0, 0.65, 0]), LEATHER_DK, PART_TORSO)); // goggle strap
  for (const sx of [-1, 1]) {
    L.push(bake(xf(sph(0.026, 6, 5), [sx * 0.036, 0.622, 0.084], [1, 1, 0.7]), hex(0xffb347), PART_TORSO, { glow: 1.7 })); // lenses
    L.push(bake(xf(new THREE.TorusGeometry(0.028, 0.008, 4, 8), [sx * 0.036, 0.622, 0.086]), IRON_DK, PART_TORSO));
  }
  // firewood bundle on the back: leather rack, three logs, glowing ember tips
  L.push(bake(xf(box(0.18, 0.2, 0.09), [0, 0.4, -0.16]), LEATHER, PART_TORSO));
  for (const [x, h] of [[-0.05, 0.25], [0.05, 0.22], [0, 0.27]] as const) {
    L.push(bake(xf(cyl(0.03, 0.032, h), [x, 0.43 + h / 2, -0.2]), WOOD, PART_TORSO));
    L.push(bake(xf(sph(0.02, 5, 4), [x, 0.43 + h, -0.2]), emberCol, PART_TORSO, { glow: 1.3 }));
  }

  // --- PART_R_ARM (2): throwing arm with a heavy glove ---
  L.push(bake(xf(cyl(0.034, 0.038, 0.13, 6), [0.185, 0.42, 0.015], 1, [0.22, 0, -0.14]), jerkin, PART_R_ARM));
  L.push(bake(xf(cyl(0.032, 0.036, 0.12, 6), [0.195, 0.365, 0.075], 1, [1.05, 0, -0.08]), LEATHER_DK, PART_R_ARM));
  L.push(bake(xf(cyl(0.04, 0.04, 0.04, 6), [0.2, 0.34, 0.115], 1, [1.05, 0, 0]), LEATHER, PART_R_ARM));
  L.push(bake(xf(sph(0.04, 6, 5), [0.2, 0.31, 0.14]), LEATHER_DK, PART_R_ARM));

  // --- PART_LOG (5): the log in the hand (charred), burning at the far end ---
  L.push(bake(xf(cyl(0.028, 0.03, 0.24, 6), [0.2, 0.32, 0.17], 1, [1.35, 0, 0]), char, PART_LOG));
  L.push(bake(xf(sph(0.04, 6, 5), [0.2, 0.345, 0.285]), emberCol, PART_LOG, { glow: 1.7 }));
  L.push(bake(xf(cone(0.03, 0.09, 4), [0.2, 0.395, 0.29], 1, [0.25, 0, 0]), hex(0xffd75e), PART_LOG, { glow: 1.9 }));

  // --- PART_L_ARM (3): off hand holding a spare log ---
  L.push(bake(xf(cyl(0.034, 0.038, 0.13, 6), [-0.18, 0.42, 0.03], 1, [0.35, 0, 0.16]), jerkin, PART_L_ARM));
  L.push(bake(xf(cyl(0.032, 0.035, 0.12, 6), [-0.185, 0.37, 0.085], 1, [1.1, 0, 0.1]), LEATHER_DK, PART_L_ARM));
  L.push(bake(xf(sph(0.038, 6, 5), [-0.19, 0.335, 0.13]), LEATHER_DK, PART_L_ARM));
  L.push(bake(xf(cyl(0.026, 0.028, 0.2, 6), [-0.17, 0.35, 0.13], 1, [0.3, 0, 1.25]), WOOD, PART_L_ARM));

  // --- PART_CLOTH (4): scarf tails ---
  L.push(bake(xf(box(0.055, 0.18, 0.016), [0.045, 0.455, -0.095], 1, [0.28, -0.15, 0.12]), scarf, PART_CLOTH));
  L.push(bake(xf(box(0.042, 0.14, 0.014), [-0.015, 0.47, -0.098], 1, [0.22, 0.1, -0.08]), shade(scarf, 0.8), PART_CLOTH));

  return mergeGeometries(L, false)!;
}

interface AllyRecipe {
  build: (c: THREE.Color) => THREE.BufferGeometry;
  height: number; // for HP bar placement
  bob: number; // idle-breath amplitude
  swing: number; // attack lunge distance
  idle: number; // phase radians per second
  glow: number; // emissive multiplier
  style: number; // 0 = spear & shield (guard), 1 = dual-blade slash (raider), 2 = overhand throw (fire thrower)
  swingTime?: number; // seconds the attack animation runs (default SWING_TIME)
  handLocal?: [number, number, number]; // where a thrown projectile leaves the hand (model space)
}

export const NPC_RECIPES: Record<string, AllyRecipe> = {
  guardNpc: { build: guardNpcGeometry, height: 0.85, bob: 0.018, swing: 0.14, idle: 2.3, glow: 1.1, style: 0 },
  raiderNpc: { build: raiderNpcGeometry, height: 0.78, bob: 0.024, swing: 0.18, idle: 2.8, glow: 1.15, style: 1 },
  // The log leaves the hand at t = 0.30 of swingTime = 0.15 s after the attack trigger. The sim
  // should therefore spawn the projectile THROW_RELEASE seconds after it starts the attack.
  fireThrowerNpc: {
    build: fireThrowerNpcGeometry, height: 0.78, bob: 0.022, swing: 0.1, idle: 2.4, glow: 1.3, style: 2,
    swingTime: 0.5, handLocal: [0.15, 0.62, 0.3],
  },
};

/** Seconds between the start of a fire thrower's attack animation and the moment the log leaves the hand. */
export const THROW_RELEASE = 0.15;

// ---------------------------------------------------------------------------
// Shader: articulated limb attack & block + idle bob + death fall + spawn.
// ---------------------------------------------------------------------------

const VERT_DECL = /* glsl */ `
attribute vec4 aState;
attribute float aBlock;
attribute float aGlow;
attribute float aPart;
attribute float aPose;
attribute float aCheer;
uniform float uBob;
uniform float uSwing;
uniform float uStyle;
varying float vGlow;

vec3 rotX(vec3 p, vec3 piv, float a) {
  p -= piv;
  float c = cos(a), s = sin(a);
  p.yz = mat2(c, s, -s, c) * p.yz;
  return p + piv;
}

vec3 rotY(vec3 p, vec3 piv, float a) {
  p -= piv;
  float c = cos(a), s = sin(a);
  p.xz = mat2(c, -s, s, c) * p.xz;
  return p + piv;
}

vec3 rotZ(vec3 p, vec3 piv, float a) {
  p -= piv;
  float c = cos(a), s = sin(a);
  p.xy = mat2(c, s, -s, c) * p.xy;
  return p + piv;
}
`;

const VERT_POS = /* glsl */ `
vec3 transformed = vec3( position );
float ph = aState.x;
float swing = aState.y;
float die = aState.z;
float spawn = aState.w;
float blk = aBlock;
float cheer = aCheer;
float pose = aPose * (1.0 - cheer); // 0 = standing, 1 = seated by the fire (fire thrower)

// Combat attack timeline: t = 0 (start) -> 1 (end)
float t = 1.0 - swing;
float activeAtk = step(0.001, swing);
float windup = smoothstep(0.0, 0.22, t) * (1.0 - smoothstep(0.22, 0.34, t)) * activeAtk;
float strike = smoothstep(0.20, 0.42, t) * (1.0 - smoothstep(0.52, 1.0, t)) * activeAtk;

// Block / parry timeline: fast snap in, brief brace, smooth release
float bt = 1.0 - blk;
float activeBlk = step(0.001, blk);
float brace = smoothstep(0.0, 0.22, bt) * (1.0 - smoothstep(0.55, 1.0, bt)) * activeBlk;

// 1. Subtle idle breathing & alert weapon sway
float breath = sin(ph);
float upperMask = step(0.5, aPart); // parts 1..4
transformed.y += breath * uBob * upperMask;

if (abs(aPart - 2.0) < 0.1 || abs(aPart - 5.0) < 0.1) {
  transformed = rotX(transformed, vec3(0.18, 0.47, 0.0), breath * 0.04);
} else if (abs(aPart - 3.0) < 0.1) {
  transformed = rotX(transformed, vec3(-0.18, 0.47, 0.0), -breath * 0.035);
} else if (abs(aPart - 4.0) < 0.1) {
  // Scarf / cloak flutter
  transformed = rotX(transformed, vec3(0.0, 0.54, -0.09), sin(ph * 1.7) * 0.12 + strike * 0.35);
}

// 2. Articulated Attack & Block per fighting style
vec3 waistPiv = vec3(0.0, 0.26, 0.0);
vec3 rShoulder = vec3(0.18, 0.47, 0.0);
vec3 lShoulder = vec3(-0.18, 0.47, 0.0);

if (uStyle < 0.5) {
  // === GUARD: Spear thrust + shield cover & active shield bash/block ===
  float torsoYaw = -windup * 0.26 + strike * 0.34 - brace * 0.18;

  if (aPart > 0.5) {
    // Upper body twists into thrust or turns behind shield
    transformed = rotY(transformed, waistPiv, torsoYaw);
    transformed.y -= brace * 0.045 + strike * 0.02;
  }

  if (abs(aPart - 2.0) < 0.1) {
    // Right arm + spear: pull back on windup, level & thrust forward on strike
    float spearPitch = -windup * 0.24 + strike * 0.92 - brace * 0.28;
    transformed = rotX(transformed, rShoulder, spearPitch);
    transformed.z += -windup * 0.08 + strike * 0.24 - brace * 0.06;
  } else if (abs(aPart - 3.0) < 0.1) {
    // Left arm + shield: swing across chest during thrust, slam center-front on block
    float shieldCover = strike * 0.45 + brace * 1.0;
    transformed = rotY(transformed, lShoulder, -shieldCover * 0.42);
    transformed = rotX(transformed, lShoulder, -brace * 0.22);
    transformed.x += shieldCover * 0.13;
    transformed.z += shieldCover * 0.10;
  }
} else if (uStyle < 1.5) {
  // === RAIDER: Twin-blade scissor slash & X-parry ===
  float torsoYaw = -windup * 0.35 + strike * 0.45;
  float torsoPitch = -windup * 0.14 + strike * 0.28 - brace * 0.18;

  if (aPart > 0.5) {
    transformed = rotY(transformed, waistPiv, torsoYaw);
    transformed = rotX(transformed, waistPiv, torsoPitch);
    transformed.y -= brace * 0.055 + strike * 0.025;
  }

  if (abs(aPart - 2.0) < 0.1) {
    // Right blade: high inward slash on attack, crossed X-guard on block
    transformed = rotX(transformed, rShoulder, -windup * 0.55 + strike * 0.95 - brace * 0.45);
    transformed = rotZ(transformed, rShoulder, -windup * 0.25 + strike * 0.45 + brace * 0.55);
    transformed.x -= brace * 0.09;
    transformed.z += strike * 0.12 + brace * 0.06;
  } else if (abs(aPart - 3.0) < 0.1) {
    // Left blade: follow-up cross slash on attack, crossed X-guard on block
    transformed = rotX(transformed, lShoulder, -windup * 0.35 + strike * 0.85 - brace * 0.45);
    transformed = rotZ(transformed, lShoulder, windup * 0.25 - strike * 0.45 - brace * 0.55);
    transformed.x += brace * 0.09;
    transformed.z += strike * 0.14 + brace * 0.06;
  }
} else {
  // === FIRE THROWER: cock the arm back over the shoulder, whip the log forward, release at t ~ 0.30 ===
  float cock = smoothstep(0.0, 0.22, t) * (1.0 - smoothstep(0.22, 0.32, t)) * activeAtk;
  float whip = smoothstep(0.18, 0.34, t) * (1.0 - smoothstep(0.40, 0.80, t)) * activeAtk;
  vec3 hipPiv = vec3(0.0, 0.24, 0.0);
  vec3 handPiv = vec3(0.2, 0.31, 0.15);
  bool rArm = abs(aPart - 2.0) < 0.1 || abs(aPart - 5.0) < 0.1;

  // seated by the fire: legs stretch toward the flames
  if (aPart < 0.5) transformed = rotX(transformed, hipPiv, -pose * 1.35);
  if (aPart > 0.5) {
    transformed = rotY(transformed, waistPiv, cock * 0.5 - whip * 0.55);
    transformed = rotX(transformed, waistPiv, -cock * 0.2 + whip * 0.3 + pose * 0.2);
  }
  if (rArm) {
    if (aPart > 4.5) {
      // the thrown log leaves the hand at release; a fresh one grows back before the next throw
      float held = 1.0 - smoothstep(0.29, 0.32, t) * (1.0 - smoothstep(0.7, 0.9, t)) * activeAtk;
      transformed = handPiv + (transformed - handPiv) * held;
    }
    transformed = rotX(transformed, rShoulder, cock * 2.4 - whip * 2.0 - pose * 0.85);
    transformed.z += whip * 0.06;
  } else if (abs(aPart - 3.0) < 0.1) {
    transformed = rotX(transformed, lShoulder, -cock * 0.5 + whip * 0.35 - pose * 0.85);
  }
  // body drops onto the bench (0.12 further back than the standing slot) 
  transformed.y -= pose * 0.14;
  transformed.z -= pose * 0.12;
}

// === CHEER (victory / milestone): hop with both arms thrown up ===
if (cheer > 0.001) {
  float jp = abs(sin(ph * 3.2));
  if (abs(aPart - 2.0) < 0.1 || abs(aPart - 5.0) < 0.1) {
    transformed = rotX(transformed, vec3(0.18, 0.47, 0.0), (-3.0 + 0.3 * sin(ph * 6.0)) * cheer);
  } else if (abs(aPart - 3.0) < 0.1) {
    transformed = rotX(transformed, vec3(-0.18, 0.47, 0.0), (-3.0 + 0.3 * sin(ph * 6.0 + 1.7)) * cheer);
  }
  if (aPart > 0.5) transformed = rotX(transformed, vec3(0.0, 0.26, 0.0), -0.12 * cheer * jp);
  transformed.y += jp * 0.2 * cheer;
}

// Root step-in on strike & knockback absorb on block
transformed.z += (-windup * 0.03 + strike * uSwing) - brace * 0.045;

// 3. Death: fall backward around the feet + sink into the ground
float ang = die * 1.45;
float ca = cos(ang), sa = sin(ang);
float py = transformed.y, pz = transformed.z;
transformed.y = py * ca + pz * sa;
transformed.z = -py * sa + pz * ca;
transformed.y -= die * 0.18;

// 4. Spawn / revive: scale in from the feet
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
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.52, metalness: 0.12 });
  const bobU = { value: recipe.bob };
  const swingU = { value: recipe.swing };
  const glowU = { value: recipe.glow };
  const styleU = { value: recipe.style };
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uBob = bobU;
    shader.uniforms.uSwing = swingU;
    shader.uniforms.uGlow = glowU;
    shader.uniforms.uStyle = styleU;
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\n" + VERT_DECL)
      .replace("#include <begin_vertex>", VERT_POS);
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\n" + FRAG_DECL)
      .replace("#include <emissivemap_fragment>", FRAG_EMISSIVE);
  };
  mat.customProgramCacheKey = () => "allyfleet-v4";
  return mat;
}

const DEATH_TIME = 0.45;
const SPAWN_TIME = 0.2;
const SWING_TIME = 0.34;
const BLOCK_TIME = 0.32;

class AllyBatch {
  readonly mesh: THREE.InstancedMesh;
  private recipe: AllyRecipe;
  private indexById = new Map<number, number>();
  private freeList: number[] = [];
  private stateAttr: THREE.InstancedBufferAttribute;
  private blockAttr: THREE.InstancedBufferAttribute;
  private poseAttr: THREE.InstancedBufferAttribute;
  private cheerAttr: THREE.InstancedBufferAttribute;
  private phase: Float32Array;
  private swing: Float32Array;
  private die: Float32Array;
  private spawn: Float32Array;
  private blockVal: Float32Array;
  private pose: Float32Array;
  private poseGoal: Float32Array;
  private cheer: Float32Array;
  private cheerGoal: Float32Array;
  private swingTime: number;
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

    this.blockAttr = new THREE.InstancedBufferAttribute(new Float32Array(requested), 1);
    this.blockAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute("aBlock", this.blockAttr);

    this.poseAttr = new THREE.InstancedBufferAttribute(new Float32Array(requested), 1);
    this.poseAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute("aPose", this.poseAttr);

    this.cheerAttr = new THREE.InstancedBufferAttribute(new Float32Array(requested), 1);
    this.cheerAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute("aCheer", this.cheerAttr);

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
    this.blockVal = new Float32Array(requested);
    this.pose = new Float32Array(requested);
    this.poseGoal = new Float32Array(requested);
    this.cheer = new Float32Array(requested);
    this.cheerGoal = new Float32Array(requested);
    this.swingTime = recipe.swingTime ?? SWING_TIME;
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

    const b = this.blockAttr.array as Float32Array;
    b[slot] = this.blockVal[slot];
    this.blockAttr.needsUpdate = true;

    this.poseAttr.array[slot] = this.pose[slot];
    this.cheerAttr.array[slot] = this.cheer[slot];
    this.cheerAttr.needsUpdate = true;
    this.poseAttr.needsUpdate = true;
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
      this.blockVal[slot] = 0;
      this.pose[slot] = this.poseGoal[slot] = 0;
      this.cheer[slot] = this.cheerGoal[slot] = 0;
      this.yaw[slot] = Math.atan2(facingX, facingZ);
      this.lastX[slot] = x;
      this.lastZ[slot] = z;
    }

    const px = this.lastX[slot] + (x - this.lastX[slot]) * Math.min(1, dt * 14);
    const pz = this.lastZ[slot] + (z - this.lastZ[slot]) * Math.min(1, dt * 14);
    this.lastX[slot] = x;
    this.lastZ[slot] = z;

    const want = Math.atan2(facingX, facingZ);
    let d = want - this.yaw[slot];
    d = Math.atan2(Math.sin(d), Math.cos(d));
    this.yaw[slot] += d * Math.min(1, dt * 10);

    this.phase[slot] += dt * this.recipe.idle;
    this.swing[slot] = Math.max(0, this.swing[slot] - dt / this.swingTime);
    const pStep = dt / 0.35; // sit down / stand up in ~0.35 s
    this.pose[slot] += Math.max(-pStep, Math.min(pStep, this.poseGoal[slot] - this.pose[slot]));
    const cStep = dt / 0.25;
    this.cheer[slot] += Math.max(-cStep, Math.min(cStep, this.cheerGoal[slot] - this.cheer[slot]));
    this.blockVal[slot] = Math.max(0, this.blockVal[slot] - dt / BLOCK_TIME);
    this.spawn[slot] = Math.min(1, this.spawn[slot] + dt / SPAWN_TIME);

    this.writeMatrix(slot, px, pz);
    this.writeState(slot);
    this.writeColor(slot, tint.r, tint.g, tint.b);
  }

  /** One-shot attack trigger (rising edge of the snapshot attacking flag). */
  attack(id: number) {
    const slot = this.indexById.get(id);
    if (slot !== undefined) {
      this.swing[slot] = 1;
      this.writeState(slot);
    }
  }

  /** Fire thrower: sit by the fire (true) or stand ready (false). Smoothed over ~0.35 s. */
  setCheer(id: number, on: boolean) {
    const slot = this.indexById.get(id);
    if (slot !== undefined) this.cheerGoal[slot] = on ? 1 : 0;
  }

  setSitting(id: number, sit: boolean) {
    const slot = this.indexById.get(id);
    if (slot !== undefined) this.poseGoal[slot] = sit ? 1 : 0;
  }

  /** World position where a thrown projectile leaves the hand (writes into `out`). */
  handWorld(id: number, out: { x: number; y: number; z: number }): boolean {
    const slot = this.indexById.get(id);
    if (slot === undefined) return false;
    const [lx, ly, lz] = this.recipe.handLocal ?? [0.2, 0.42, 0.2];
    const yaw = this.yaw[slot];
    const c = Math.cos(yaw);
    const s = Math.sin(yaw);
    out.x = this.lastX[slot] + c * lx + s * lz;
    out.z = this.lastZ[slot] - s * lx + c * lz;
    out.y = ly;
    return true;
  }

  /** One-shot block / parry trigger (e.g. when taking a hit or engaging melee). */
  block(id: number) {
    const slot = this.indexById.get(id);
    if (slot !== undefined) {
      this.blockVal[slot] = 1;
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
        for (const [did, dslot] of this.dyingById) {
          if (dslot === slot) this.dyingById.delete(did);
        }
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
      let recipe = NPC_RECIPES[def.meshRecipe];
      if (!recipe) {
        console.warn(`[AllyFleet] unknown NPC meshRecipe "${def.meshRecipe}" for "${def.id}", falling back to guardNpc`);
        recipe = NPC_RECIPES.guardNpc;
      }
      const b = new AllyBatch(def.id, def, recipe, capacityPerType);
      this.batches.set(def.id, b);
      this.meshes.push(b.mesh);
    }
  }

  hpBarY(defId: string): number {
    const b = this.batches.get(defId);
    return b ? b.hpBarY() : 0.85;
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

  block(id: number) {
    const b = this.idToBatch.get(id);
    b?.block(id);
  }

  /** Fire thrower: sit by the fire when idle, stand when it has a target. */
  setSitting(id: number, sit: boolean) {
    this.idToBatch.get(id)?.setSitting(id, sit);
  }

  /** Victory / milestone: hop and cheer with both arms up. */
  setCheer(id: number, on: boolean) {
    this.idToBatch.get(id)?.setCheer(id, on);
  }

  /** World position of the throwing hand (for the projectile's visual start). */
  handWorld(id: number, out: { x: number; y: number; z: number }): boolean {
    return this.idToBatch.get(id)?.handWorld(id, out) ?? false;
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
    for (const [id] of this.idToBatch) {
      if (!active.has(id)) this.idToBatch.delete(id);
    }
  }

  clear() {
    for (const b of this.batches.values()) b.clear();
    this.idToBatch.clear();
  }
}