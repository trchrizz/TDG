// Procedural tower silhouettes, second generation.
//
// Every tower is built from up to FOUR layers, each one InstancedMesh:
//   base    static masonry (never turns), standard material
//   turret  the part that aims (yaw). For the frost spire it spins + bobs.
//   barrel  slides back along its axis on recoil (cannon, sniper, bomber)
//   lit     UNLIT glowing parts (gems, orbs, fuses) with HDR vertex colors;
//           game.ts pulses them through the instance color
// plus tier attachments (buildTierMesh) that ride on the turret: Lv2 gold,
// Lv3 radiant platinum.
//
// All palettes are baked into vertex colors, so game.ts only multiplies by a
// near-white tint. +Z is the firing direction, origin is the tile centre.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { colorizeGeometry, hash3 } from "./mountains.ts";
import { CAMPFIRE_LAYOUT } from "../data/types.ts";

const PI = Math.PI;
const TAU = PI * 2;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

type G = THREE.BufferGeometry;
type ColorFn = (x: number, y: number, z: number) => THREE.Color;

const colorCache = new Map<number, THREE.Color>();
const C = (hex: number): THREE.Color => {
  let c = colorCache.get(hex);
  if (!c) {
    c = new THREE.Color(hex);
    colorCache.set(hex, c);
  }
  return c;
};

// --- painting ---------------------------------------------------------------

function paint(g: G, color: number | ColorFn, jitter = 0.08): G {
  const fn: ColorFn = typeof color === "number" ? ((c) => () => c)(C(color)) : color;
  return setWind(colorizeGeometry(g, fn, jitter), () => 0);
}

// HDR glow color (values > 1 bloom and survive tone mapping as "hot")
function glowPaint(g: G, hex: number, k = 1.8): G {
  const c = C(hex).clone().multiplyScalar(k);
  return setWind(colorizeGeometry(g, () => c, 0), () => 0);
}

// Per-vertex wind weight: 0 = rigid (stone, merlons, palisades, poles),
// 1 = free banner tip. paint()/glowPaint() write aWind = 0 on EVERY part so
// mergeGeometries keeps the attribute valid on every layer; the shader in
// entitySync.ts only displaces vertices with aWind > 0.
function setWind(g: G, fn: (x: number, y: number, z: number) => number): G {
  const pos = g.getAttribute("position");
  const w = new Float32Array(pos.count);
  for (let i = 0; i < pos.count; i++) {
    w[i] = fn(pos.getX(i), pos.getY(i), pos.getZ(i));
  }
  g.setAttribute("aWind", new THREE.BufferAttribute(w, 1));
  return g;
}

// Pins the banner edge at the mast (0) and lets the tip flutter (1).
const flag = (g: G, mastX: number, mastZ: number, span: number): G =>
  setWind(g, (x, _y, z) => clamp01(Math.hypot(x - mastX, z - mastZ) / span));

const MOSS = C(0x58804c);
function stone(yMax: number, mossy = 0.7, lo = 0x7f858f, hi = 0xb8bdc6): ColorFn {
  const cl = C(lo), ch = C(hi);
  const out = new THREE.Color();
  return (x, y, z) => {
    out.lerpColors(cl, ch, clamp01(y / yMax));
    out.multiplyScalar(0.92 + hash3(x * 5, y * 5, z * 5) * 0.16);
    const m = (clamp01(1 - y / 0.2) * 0.55 + (hash3(x * 3, y * 4, z * 3) > 0.9 ? 0.25 : 0)) * mossy;
    out.lerp(MOSS, clamp01(m) * 0.7);
    return out;
  };
}

function gradient(yLo: number, yHi: number, lo: number, hi: number): ColorFn {
  const cl = C(lo), ch = C(hi);
  const out = new THREE.Color();
  return (_x, y) => out.lerpColors(cl, ch, clamp01((y - yLo) / (yHi - yLo)));
}

// --- primitives ---------------------------------------------------------------

const T = <P extends G>(g: P, x = 0, y = 0, z = 0): P => (g.translate(x, y, z), g);
const cyl = (rt: number, rb: number, h: number, seg = 8, hs = 1) => new THREE.CylinderGeometry(rt, rb, h, seg, hs);
const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
const sph = (r: number, w = 8, h = 6) => new THREE.SphereGeometry(r, w, h);
const cone = (r: number, h: number, seg = 5) => new THREE.ConeGeometry(r, h, seg);
const octa = (r: number, sx = 1, sy = 1, sz = 1) => {
  const g = new THREE.OctahedronGeometry(r);
  g.scale(sx, sy, sz);
  return g;
};
// Hexagonal crystal prism with a pointed tip, base at y = 0, then tilted + placed.
function shard(r: number, h: number, tip: number, tiltZ = 0, tiltY = 0, x = 0, y = 0, z = 0, seg = 6): G {
  const body = new THREE.CylinderGeometry(r * 0.8, r, h, seg);
  body.translate(0, h / 2, 0);
  const top = new THREE.ConeGeometry(r * 0.8, tip, seg);
  top.translate(0, h + tip / 2, 0);
  const g = mergeGeometries([body, top], false)!;
  g.rotateZ(tiltZ);
  g.rotateY(tiltY);
  g.translate(x, y, z);
  return g;
}

// flat ring lying in XZ
const ringY = (r: number, t: number, seg = 14) => {
  const g = new THREE.TorusGeometry(r, t, 5, seg);
  g.rotateX(PI / 2);
  return g;
};

// tube along +Z (front radius first), optionally lifted
function tube(rBack: number, rFront: number, len: number, lift = 0, seg = 8): G {
  const g = cyl(rFront, rBack, len, seg);
  g.rotateX(PI / 2 - lift);
  return g;
}
const axisOf = (lift: number): [number, number, number] => [0, Math.sin(lift), Math.cos(lift)];
function alongAxis(g: G, pivot: [number, number, number], lift: number, dist: number): G {
  const a = axisOf(lift);
  return T(g, pivot[0] + a[0] * dist, pivot[1] + a[1] * dist, pivot[2] + a[2] * dist);
}
const barrelTube = (rB: number, rF: number, len: number, lift: number, seg: number, pivot: [number, number, number], dist: number) =>
  alongAxis(tube(rB, rF, len, lift, seg), pivot, lift, dist);
const barrelRing = (r: number, t: number, lift: number, pivot: [number, number, number], dist: number, seg = 12) => {
  const g = new THREE.TorusGeometry(r, t, 5, seg);
  g.rotateX(-lift);
  return alongAxis(g, pivot, lift, dist);
};
const barrelDisc = (r: number, lift: number, pivot: [number, number, number], dist: number) => {
  const g = new THREE.CircleGeometry(r, 10);
  g.rotateX(-lift);
  return alongAxis(g, pivot, lift, dist);
};

// --- palette ---------------------------------------------------------------------

const K = {
  iron: 0x3a3f4a, ironLt: 0x5b6270, ironDk: 0x23262d,
  wood: 0x6b4a2e, wood2: 0x8a6238,
  bronze: 0xb0743a, bronzeLt: 0xc8894a, brass: 0xd9a64a,
  blue: 0x3b6fd6, red: 0xb8323a, redDk: 0x7c1f27,
  sandLo: 0xb39a68, sandHi: 0xd9c38e, sandBag: 0xcdb98a, hoop: 0x4a4438,
  ice: 0xcfeeff, iceMid: 0x7ec8f2, iceDeep: 0x3b86d6, snow: 0xf3f9ff,
  gold: 0xffcf5e, goldLo: 0xc9922e, plat: 0xe9edf5, platDim: 0xaab2c0, core: 0xffe9b0,
};

export interface Layers {
  base: G[];
  turret: G[];
  barrel: G[];
  lit: G[];
}

const mk = (): Layers => ({ base: [], turret: [], barrel: [], lit: [] });
const merge = (parts: G[]): G | null => (parts.length ? mergeGeometries(parts, false) : null);

// ================================ CANNON ======================================
// Round bastion tower with merlons and a little door, carriage-mounted bronze
// gun with brass bands and a bell muzzle, cannonball pyramid, powder barrel.
function cannon(): Layers {
  const L = mk();
  const lift = 0.06;
  const pivot: [number, number, number] = [0, 0.76, 0];

  // base
  L.base.push(paint(T(cyl(0.52, 0.54, 0.08, 8), 0, 0.04), stone(0.7, 1), 0.1));
  L.base.push(paint(T(cyl(0.47, 0.5, 0.08, 8), 0, 0.12), stone(0.7, 1), 0.1));
  L.base.push(paint(T(cyl(0.4, 0.46, 0.34, 8, 5), 0, 0.33), stone(0.6, 0.8), 0.11));
  L.base.push(paint(T(cyl(0.47, 0.41, 0.07, 8), 0, 0.535), 0xb8bdc6, 0.08));
  L.base.push(paint(T(cyl(0.44, 0.44, 0.04, 8), 0, 0.585), 0x6b7079, 0.06));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU + PI / 8;
    const m = box(0.15, 0.12, 0.09);
    m.rotateY(a);
    m.translate(Math.sin(a) * 0.435, 0.665, Math.cos(a) * 0.435);
    L.base.push(paint(m, stone(0.9, 0.2), 0.1));
  }
  L.base.push(paint(T(box(0.15, 0.17, 0.05), 0, 0.27, 0.408), 0x07080b, 0)); // door
  for (const s of [-1, 1]) L.base.push(paint(T(box(0.04, 0.19, 0.06), s * 0.095, 0.27, 0.41), 0xb8bdc6, 0.06));
  L.base.push(paint(T(box(0.22, 0.04, 0.06), 0, 0.375, 0.41), 0xb8bdc6, 0.06));
  for (const [x, z] of [[-0.36, -0.28], [-0.25, -0.28], [-0.305, -0.37]]) L.base.push(paint(T(sph(0.055), x, 0.055, z), K.iron, 0.08));
  L.base.push(paint(T(sph(0.055), -0.305, 0.13, -0.31), K.iron, 0.08));
  L.base.push(paint(T(cyl(0.06, 0.06, 0.14, 8), 0.3, 0.07, -0.36), K.wood, 0.1));
  for (const y of [0.04, 0.1]) L.base.push(paint(T(cyl(0.064, 0.064, 0.02, 8), 0.3, y, -0.36), K.iron, 0.05));

  // turret: swivel plate, wooden carriage, wheels, trunnions, banner
  L.turret.push(paint(T(cyl(0.3, 0.32, 0.04, 10), 0, 0.625), K.iron, 0.06));
  for (const s of [-1, 1]) {
    L.turret.push(paint(T(box(0.06, 0.16, 0.52), s * 0.13, 0.725, -0.02), K.wood, 0.1));
    const wheel = cyl(0.1, 0.1, 0.045, 8);
    wheel.rotateZ(PI / 2);
    L.turret.push(paint(T(wheel, s * 0.25, 0.69, -0.08), K.wood2, 0.1));
    L.turret.push(paint(T(sph(0.03), s * 0.275, 0.69, -0.08), K.iron, 0.05));
    L.turret.push(paint(T(sph(0.03), s * 0.17, 0.76, 0.05), K.brass, 0.05));
    for (const [y, z] of [[0.74, -0.18], [0.7, 0.1]]) L.turret.push(paint(T(sph(0.015, 6, 4), s * 0.165, y, z), K.brass, 0));
  }
  L.turret.push(paint(T(box(0.32, 0.05, 0.06), 0, 0.7, -0.2), K.wood2, 0.1));
  const axle = cyl(0.022, 0.022, 0.52, 6);
  axle.rotateZ(PI / 2);
  L.turret.push(paint(T(axle, 0, 0.69, -0.08), K.iron, 0.05));
  const spike = box(0.04, 0.04, 0.3);
  spike.rotateX(0.5);
  L.turret.push(paint(T(spike, 0, 0.68, -0.34), K.wood, 0.1));
  L.turret.push(paint(T(cyl(0.01, 0.01, 0.4, 4), -0.2, 0.9, -0.2), K.wood, 0));
  L.turret.push(paint(T(box(0.18, 0.11, 0.01), -0.11, 1.0, -0.2), K.blue, 0.1));
  L.turret.push(paint(T(box(0.18, 0.025, 0.012), -0.11, 0.958, -0.2), 0xf0f4ff, 0));

  // barrel (recoils)
  L.barrel.push(paint(barrelTube(0.125, 0.082, 0.66, lift, 10, pivot, 0.2), K.bronze, 0.07));
  L.barrel.push(paint(alongAxis(sph(0.135, 10, 8), pivot, lift, -0.1), 0x8d5a2c, 0.07));
  L.barrel.push(paint(barrelTube(0.04, 0.04, 0.1, lift, 6, pivot, -0.2), K.bronze, 0.07));
  L.barrel.push(paint(alongAxis(sph(0.055, 8, 6), pivot, lift, -0.29), K.bronze, 0.07));
  for (const [d, r] of [[-0.02, 0.143], [0.17, 0.123], [0.33, 0.108]]) L.barrel.push(paint(barrelRing(r, 0.02, lift, pivot, d), K.brass, 0.05));
  L.barrel.push(paint(barrelTube(0.092, 0.115, 0.1, lift, 10, pivot, 0.54), K.bronzeLt, 0.06));
  L.barrel.push(paint(barrelDisc(0.07, lift, pivot, 0.592), 0x15171c, 0));

  // lit: faction gems on the carriage
  for (const s of [-1, 1]) L.lit.push(glowPaint(T(sph(0.03, 6, 4), s * 0.13, 0.82, -0.2), 0x4aa3ff, 1.8));
  return L;
}

// ================================ SNIPER ======================================
// Runic stone pylon with a spiked crown; the head is a brass gimbal ring with a
// red power orb between two caps and a long gunmetal lance.
function sniper(): Layers {
  const L = mk();
  const pivot: [number, number, number] = [0, 0.98, 0];

  L.base.push(paint(T(cyl(0.36, 0.4, 0.08, 6), 0, 0.04), stone(0.7, 1), 0.1));
  L.base.push(paint(T(cyl(0.3, 0.34, 0.08, 6), 0, 0.12), stone(0.7, 1), 0.1));
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * TAU + PI / 6;
    const f = box(0.05, 0.3, 0.14);
    f.rotateX(0.3);
    f.rotateY(PI / 2 - a);
    f.translate(Math.cos(a) * 0.2, 0.31, Math.sin(a) * 0.2);
    L.base.push(paint(f, stone(0.6, 0.5), 0.1));
  }
  L.base.push(paint(T(cyl(0.15, 0.21, 0.58, 6, 4), 0, 0.45), stone(0.8, 0.6), 0.11));
  L.base.push(paint(T(cyl(0.225, 0.225, 0.035, 6), 0, 0.22), 0x4b515c, 0.06));
  L.base.push(paint(T(cyl(0.165, 0.165, 0.035, 6), 0, 0.68), 0x4b515c, 0.06));
  for (let k = 0; k < 3; k++) {
    const th = PI / 6 + k * ((PI * 2) / 3);
    const r = box(0.05, 0.12, 0.02);
    r.rotateY(th);
    r.translate(Math.sin(th) * 0.158, 0.45, Math.cos(th) * 0.158);
    L.base.push(paint(r, K.redDk, 0.05));
  }
  L.base.push(paint(T(cyl(0.27, 0.2, 0.06, 6), 0, 0.75), stone(0.9, 0.2), 0.08));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU;
    L.base.push(paint(T(cone(0.03, 0.17, 4), Math.sin(a) * 0.23, 0.865, Math.cos(a) * 0.23), stone(1, 0.1, 0x9aa0aa, 0xcfd3da), 0.08));
  }

  // turret: stem, yoke, gimbal ring with spikes, housing caps, scope, vanes
  L.turret.push(paint(T(cyl(0.06, 0.08, 0.14, 6), 0, 0.85), K.iron, 0.06));
  for (const s of [-1, 1]) L.turret.push(paint(T(box(0.03, 0.2, 0.07), s * 0.14, 0.93, 0), K.ironLt, 0.06));
  const ring = new THREE.TorusGeometry(0.18, 0.02, 5, 16);
  ring.rotateY(PI / 2);
  L.turret.push(paint(T(ring, 0, 0.98, 0), K.brass, 0.06));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU;
    const sp = cone(0.018, 0.1, 4);
    sp.rotateX(a);
    sp.translate(0, 0.98 + Math.cos(a) * 0.22, Math.sin(a) * 0.22);
    L.turret.push(paint(sp, K.brass, 0.06));
  }
  const backCap = cyl(0.095, 0.105, 0.1, 8);
  backCap.rotateX(PI / 2);
  L.turret.push(paint(T(backCap, 0, 0.98, -0.1), K.ironDk, 0.06));
  const frontCap = cyl(0.085, 0.095, 0.1, 8);
  frontCap.rotateX(PI / 2);
  L.turret.push(paint(T(frontCap, 0, 0.98, 0.1), K.bronze, 0.06));
  L.turret.push(paint(T(box(0.05, 0.055, 0.2), 0, 1.12, 0.03), K.iron, 0.06));
  for (const s of [-1, 1]) {
    const vane = box(0.02, 0.12, 0.22);
    vane.rotateZ(-s * 0.3);
    L.turret.push(paint(T(vane, s * 0.13, 0.98, -0.1), K.red, 0.08));
  }
  L.turret.push(paint(T(sph(0.07), 0, 0.98, -0.2), K.iron, 0.06));
  const ant = cone(0.012, 0.26, 4);
  ant.rotateX(-0.35);
  L.turret.push(paint(T(ant, 0, 1.12, -0.17), 0x4a5160, 0));

  // barrel (recoils): long lance + brake
  L.barrel.push(paint(barrelTube(0.042, 0.03, 0.9, 0, 8, pivot, 0.58), 0x50565f, 0.05));
  L.barrel.push(paint(barrelTube(0.058, 0.058, 0.1, 0, 8, pivot, 0.99), K.ironDk, 0.06));
  for (const z of [0.3, 0.5, 0.7]) L.barrel.push(paint(T(new THREE.TorusGeometry(0.046, 0.009, 4, 10), 0, 0.98, z), K.brass, 0.05));
  L.barrel.push(paint(T(box(0.15, 0.012, 0.07), 0, 0.98, 0.99), K.ironDk, 0));
  L.barrel.push(paint(T(box(0.012, 0.15, 0.07), 0, 0.98, 0.99), K.ironDk, 0));

  // lit: the power orb (between the caps) + scope lens
  L.lit.push(glowPaint(T(new THREE.IcosahedronGeometry(0.08, 1), 0, 0.98, 0), 0xff3a45, 2.0));
  const lens = cyl(0.02, 0.02, 0.02, 8);
  lens.rotateX(PI / 2);
  L.lit.push(glowPaint(T(lens, 0, 1.12, 0.14), 0x6fd0ff, 1.8));
  return L;
}

// ================================ BOMBER ======================================
// Sandstone fort with iron hoops and a sandbag ring; wooden A-frame holds a
// fat mortar tilted 46 degrees; a pile of fused bombs sits behind it.
function bomber(): Layers {
  const L = mk();
  const lift = 0.8;
  const pivot: [number, number, number] = [0, 0.88, -0.02];
  const sand = stone(0.7, 0.4, K.sandLo, K.sandHi);

  // sandstone fort: stepped foundation, tapered drum with thin iron hoops, corbel, crenellations
  L.base.push(paint(T(cyl(0.55, 0.57, 0.08, 12), 0, 0.04), sand, 0.06));
  L.base.push(paint(T(cyl(0.5, 0.54, 0.08, 12), 0, 0.12), sand, 0.06));
  L.base.push(paint(T(cyl(0.44, 0.5, 0.3, 12, 6), 0, 0.31), stone(0.6, 0.3, K.sandLo, K.sandHi), 0.07));
  for (const y of [0.24, 0.38]) L.base.push(paint(T(cyl(0.488, 0.488, 0.018, 12), 0, y), K.hoop, 0.04));
  L.base.push(paint(T(cyl(0.5, 0.45, 0.07, 12), 0, 0.5), 0xe3d4a6, 0.05)); // corbel
  L.base.push(paint(T(cyl(0.45, 0.45, 0.04, 12), 0, 0.555), 0x7a6a48, 0.05)); // deck (top .575)
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU + PI / 12;
    const m = box(0.14, 0.13, 0.08);
    m.rotateY(a);
    m.translate(Math.sin(a) * 0.465, 0.64, Math.cos(a) * 0.465);
    L.base.push(paint(m, stone(0.8, 0.1, K.sandLo, 0xe3d4a6), 0.07));
  }
  // arched gate on the front face + three entry steps
  L.base.push(paint(T(box(0.17, 0.2, 0.05), 0, 0.25, 0.47), 0x07080b, 0));
  for (const s of [-1, 1]) L.base.push(paint(T(box(0.045, 0.22, 0.07), s * 0.105, 0.25, 0.475), 0xe3d4a6, 0.05));
  L.base.push(paint(T(box(0.26, 0.045, 0.07), 0, 0.365, 0.475), 0xe3d4a6, 0.05));
  L.base.push(paint(T(box(0.36, 0.06, 0.14), 0, 0.03, 0.62), sand, 0.06));
  L.base.push(paint(T(box(0.3, 0.06, 0.12), 0, 0.09, 0.56), sand, 0.06));
  // banner on the front-left merlon in the bomber's sand/crimson
  L.base.push(paint(T(cyl(0.008, 0.008, 0.3, 4), -0.34, 0.8, 0.3), K.wood, 0));
  L.base.push(paint(T(box(0.012, 0.1, 0.16), -0.34, 0.9, 0.23), K.red, 0.08));

  // turret
  L.turret.push(paint(T(cyl(0.26, 0.3, 0.05, 12), 0, 0.625), K.iron, 0.06));
  for (const s of [-1, 1]) {
    const brace = box(0.05, 0.28, 0.05);
    brace.rotateZ(s * 0.25);
    L.turret.push(paint(T(brace, s * 0.16, 0.78, 0.0), K.wood, 0.1));
    L.turret.push(paint(T(box(0.05, 0.05, 0.14), s * 0.2, 0.9, -0.02), K.wood2, 0.1));
  }
  L.turret.push(paint(T(box(0.4, 0.05, 0.07), 0, 0.88, -0.02), K.iron, 0.06));
  for (const [x, y, z] of [[-0.12, 0.73, -0.3], [0.06, 0.73, -0.32], [-0.03, 0.835, -0.27]]) {
    L.turret.push(paint(T(sph(0.08, 8, 6), x, y, z), K.ironDk, 0.08));
    L.turret.push(paint(T(ringY(0.082, 0.01, 10), x, y, z), K.brass, 0.05));
    L.turret.push(paint(T(cone(0.012, 0.06, 4), x, y + 0.095, z), K.wood2, 0));
  }
  const ram = cyl(0.012, 0.012, 0.55, 4);
  ram.rotateX(PI / 2 - 0.4);
  L.turret.push(paint(T(ram, 0.22, 0.74, -0.1), K.wood, 0.06));

  // barrel (recoils): fat mortar + bell
  L.barrel.push(paint(barrelTube(0.19, 0.13, 0.46, lift, 10, pivot, 0.18), K.hoop, 0.07));
  L.barrel.push(paint(alongAxis(sph(0.17, 10, 8), pivot, lift, -0.05), 0x37312a, 0.07));
  for (const [d, r] of [[0.0, 0.2], [0.2, 0.17], [0.36, 0.15]]) L.barrel.push(paint(barrelRing(r + 0.006, 0.02, lift, pivot, d, 12), K.brass, 0.05));
  L.barrel.push(paint(barrelTube(0.135, 0.17, 0.1, lift, 10, pivot, 0.46), 0x6a5a3a, 0.06));
  L.barrel.push(paint(barrelDisc(0.12, lift, pivot, 0.515), 0x15171c, 0));

  // lit: fuse sparks + amber lamps on the A-frame
  for (const [x, y, z] of [[-0.12, 0.73, -0.3], [0.06, 0.73, -0.32], [-0.03, 0.835, -0.27]]) {
    L.lit.push(glowPaint(T(sph(0.022, 6, 4), x, y + 0.13, z), 0xff8a2a, 2.2));
  }
  for (const s of [-1, 1]) L.lit.push(glowPaint(T(sph(0.03, 6, 4), s * 0.2, 0.96, -0.02), 0xffb347, 1.8));
  return L;
}

// ================================ FROST =======================================
// Snow-capped hex pedestal with icicles; a crystal cluster floats above it,
// spinning and bobbing (game.ts), with glowing tips, a halo and orbiting shards.
function frost(): Layers {
  const L = mk();
  L.base.push(paint(T(cyl(0.44, 0.48, 0.08, 6), 0, 0.04), stone(0.6, 0.2, 0x7d8896, 0xaeb9c6), 0.1));
  L.base.push(paint(T(cyl(0.38, 0.44, 0.1, 6), 0, 0.13), stone(0.6, 0.1, 0x8c97a5, 0xc2ccd8), 0.1));
  L.base.push(paint(T(cyl(0.36, 0.37, 0.04, 6), 0, 0.2), K.snow, 0.05));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU + 0.25;
    const d = sph(0.09, 6, 4);
    d.scale(1.3, 0.6, 1);
    d.translate(Math.sin(a) * 0.3, 0.225, Math.cos(a) * 0.3);
    L.base.push(paint(d, K.snow, 0.05));
  }
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU;
    const ic = cone(0.026, 0.1 + hash3(i, 1, 2) * 0.08, 4);
    ic.rotateX(PI);
    ic.translate(Math.sin(a) * 0.405, 0.1, Math.cos(a) * 0.405);
    L.base.push(paint(ic, gradient(0.0, 0.2, K.iceMid, K.snow), 0.08));
  }
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU;
    L.base.push(paint(shard(0.035, 0.07 + hash3(i, 5, 1) * 0.06, 0.09, 0.25, a + PI, Math.sin(a) * 0.33, 0.22, Math.cos(a) * 0.33), gradient(0.2, 0.45, K.iceDeep, K.ice), 0.12));
  }
  L.base.push(paint(T(cyl(0.12, 0.17, 0.16, 6), 0, 0.28), stone(0.5, 0.0, 0x5d6878, 0x8793a4), 0.1));
  L.base.push(paint(T(cyl(0.175, 0.175, 0.025, 6), 0, 0.25), K.iceDeep, 0.05));

  // turret = crystal cluster (spins/bobs): hex prisms with pointed tips
  const crystal = gradient(0.3, 1.2, K.iceDeep, K.ice);
  L.turret.push(paint(shard(0.13, 0.5, 0.3, 0, 0.3, 0, 0.4, 0), crystal, 0.12)); // main spire, top at y 1.2
  for (const s of [-1, 1]) {
    L.turret.push(paint(shard(0.085, 0.3, 0.2, -s * 0.38, 0.5 * s, s * 0.14, 0.36, 0.03 * s), crystal, 0.12));
  }
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * TAU + 0.5;
    L.turret.push(paint(shard(0.06, 0.16 + (i % 2) * 0.08, 0.14, 0.55, a, Math.sin(a) * 0.12, 0.34, Math.cos(a) * 0.12), crystal, 0.12));
  }
  L.turret.push(paint(shard(0.07, 0.22, 0.16, 0.2, 2.2, 0.03, 0.42, -0.1), crystal, 0.12));

  // lit: glowing tip, halo, orbiting shards
  L.lit.push(glowPaint(T(octa(0.045, 1, 1.9, 1), 0, 1.19), 0x9fe8ff, 2.0));
  const halo = new THREE.TorusGeometry(0.27, 0.014, 5, 24);
  halo.rotateX(PI / 2 - 0.3);
  L.lit.push(glowPaint(T(halo, 0, 0.78), 0x7fd8ff, 1.6));
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * TAU;
    L.lit.push(glowPaint(T(octa(0.05, 1, 1.7, 1), Math.sin(a) * 0.36, 0.78 + (i - 1) * 0.07, Math.cos(a) * 0.36), 0xbff2ff, 1.8));
  }
  return L;
}

// ================================ GUARD POST =================================
function guardPost(): Layers {
  const L = mk();

  // footing + plinth (top at y = 0.21)
  L.base.push(paint(T(cyl(0.5, 0.54, 0.07, 8), 0, 0.035), stone(0.6, 0.9), 0.1));
  L.base.push(paint(T(cyl(0.44, 0.5, 0.09, 8), 0, 0.115), stone(0.6, 0.7), 0.1));
  L.base.push(paint(T(cyl(0.4, 0.42, 0.05, 8), 0, 0.185), 0xcfc4a6, 0.06));

  // palisade: all 9 stakes capped at y = 0.70 (no random height spikes into the wind zone)
  for (let i = 0; i < 9; i++) {
    const a = PI * 0.25 + (i / 8) * PI * 1.5;
    const x = Math.sin(a) * 0.36;
    const z = Math.cos(a) * 0.36;
    const h = 0.42;
    L.base.push(paint(T(cyl(0.045, 0.055, h, 5), x, 0.21 + h / 2, z), K.wood, 0.12));
    L.base.push(paint(T(cone(0.045, 0.07, 5), x, 0.21 + h + 0.035, z), K.wood2, 0.08));
  }
  for (const y of [0.33, 0.48]) {
    const rail = new THREE.TorusGeometry(0.36, 0.02, 4, 14, PI * 1.5);
    rail.rotateX(PI / 2);
    rail.rotateY(PI * 0.75);
    L.base.push(paint(T(rail, 0, y, 0), K.wood2, 0.1));
  }

  // sandbag corners flanking the open gate
  for (const s of [-1, 1]) {
    for (const [dx, dy, dz] of [[0, 0, 0], [s * 0.11, 0, 0.05], [s * 0.05, 0.09, -0.02]]) {
      const bag = sph(0.07, 6, 5);
      bag.scale(1.3, 0.75, 1);
      L.base.push(paint(T(bag, s * 0.3 + dx, 0.25 + dy, 0.3 + dz), K.sandBag, 0.09));
    }
  }

  // shield rack on the left
  L.base.push(paint(T(box(0.05, 0.3, 0.05), -0.2, 0.36, 0.12), K.wood, 0.08));
  const shield = cyl(0.14, 0.14, 0.035, 10);
  shield.rotateX(PI / 2);
  L.base.push(paint(T(shield, -0.2, 0.42, 0.16), K.blue, 0.1));
  L.base.push(paint(T(sph(0.045, 6, 5), -0.2, 0.42, 0.185), K.ironLt, 0.05));

  // sturdy spear rack on the right + 2 lower spears (kept below flag height so they stay static)
  L.base.push(paint(T(box(0.05, 0.28, 0.12), 0.22, 0.35, 0.1), K.wood, 0.08));
  L.base.push(paint(T(box(0.065, 0.03, 0.15), 0.22, 0.46, 0.1), K.wood2, 0.06));
  for (const dz of [-0.035, 0.035]) {
    const spear = cyl(0.011, 0.012, 0.44, 5);
    spear.rotateX(0.14);
    L.base.push(paint(T(spear, 0.22, 0.425, 0.1 + dz), K.wood2, 0.06));
    const head = cone(0.022, 0.07, 4);
    head.rotateX(0.14);
    L.base.push(paint(T(head, 0.22, 0.675, 0.135 + dz), K.ironLt, 0.05));
  }

  // dedicated sturdy flagpole on the rear-left + blue banner attached directly to it
  L.base.push(paint(T(cyl(0.02, 0.024, 0.86, 6), -0.2, 0.64, -0.22), K.wood, 0.06));
  L.base.push(paint(T(sph(0.032, 6, 5), -0.2, 1.08, -0.22), K.brass, 0));
  // 4 width subdivisions along the banner for a smooth cloth wave
  L.base.push(flag(paint(T(new THREE.BoxGeometry(0.2, 0.14, 0.012, 4, 1, 1), -0.1, 0.96, -0.22), K.blue, 0.1), -0.2, -0.22, 0.2));
  L.base.push(flag(paint(T(new THREE.BoxGeometry(0.2, 0.028, 0.014, 4, 1, 1), -0.1, 0.9, -0.22), 0xf0f4ff, 0), -0.2, -0.22, 0.2));

  // lantern on a post at the gate corner (LIT orb)
  L.base.push(paint(T(cyl(0.014, 0.018, 0.44, 4), -0.3, 0.42, 0.28), K.wood, 0));
  L.base.push(paint(T(box(0.07, 0.09, 0.07), -0.3, 0.68, 0.28), K.ironDk, 0.05));
  L.lit.push(glowPaint(T(sph(0.045, 6, 5), -0.3, 0.66, 0.28), 0xffb347, 2.0));
  return L;
}

// ================================ OUTPOST =====================================
// Aggressive mercenary camp: sandstone fort like the bomber (drum, hoops,
// merlons, arched gate toward +Z), a wooden cabana with a campfire (red LIT
// embers), a red banner, spear rack and a chest.
function outpost(): Layers {
  const L = mk();
  const sand = stone(0.7, 0.4, K.sandLo, K.sandHi);

  // fort drum
  L.base.push(paint(T(cyl(0.52, 0.56, 0.08, 10), 0, 0.04), sand, 0.06));
  L.base.push(paint(T(cyl(0.46, 0.52, 0.26, 10, 4), 0, 0.21), stone(0.6, 0.3, K.sandLo, K.sandHi), 0.07));
  for (const y of [0.16, 0.3]) L.base.push(paint(T(cyl(0.505, 0.505, 0.016, 10), 0, y), K.hoop, 0.04));
  L.base.push(paint(T(cyl(0.5, 0.46, 0.06, 10), 0, 0.37), 0xe3d4a6, 0.05));
  L.base.push(paint(T(cyl(0.46, 0.46, 0.035, 10), 0, 0.415), 0x7a6a48, 0.05));
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * TAU + PI / 10;
    const m = box(0.13, 0.12, 0.075);
    m.rotateY(a);
    m.translate(Math.sin(a) * 0.42, 0.49, Math.cos(a) * 0.42);
    L.base.push(paint(m, stone(0.8, 0.1, K.sandLo, 0xe3d4a6), 0.07));
  }
  // arched gate toward the street (+Z)
  L.base.push(paint(T(box(0.16, 0.19, 0.05), 0, 0.2, 0.45), 0x07080b, 0));
  for (const s of [-1, 1]) L.base.push(paint(T(box(0.04, 0.21, 0.06), s * 0.1, 0.2, 0.455), 0xe3d4a6, 0.05));
  L.base.push(paint(T(box(0.24, 0.04, 0.06), 0, 0.31, 0.455), 0xe3d4a6, 0.05));

  // cabana: placed cleanly outside the fort footprint & merlons (x = -0.84 .. -0.58)
  for (const [x, z] of [[-0.84, -0.1], [-0.58, -0.1], [-0.84, 0.22], [-0.58, 0.22]]) {
    L.base.push(paint(T(cyl(0.02, 0.025, 0.42, 4), x, 0.21, z), K.wood, 0.08));
  }
  const roof = box(0.36, 0.035, 0.46);
  roof.rotateX(-0.18);
  L.base.push(paint(T(roof, -0.71, 0.44, 0.06), K.wood2, 0.1));
  // campfire centered under the cabana (x = -0.71)
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU;
    const log = cyl(0.025, 0.025, 0.16, 4);
    log.rotateZ(PI / 2);
    log.rotateY(a);
    L.base.push(paint(T(log, -0.71 + Math.cos(a) * 0.07, 0.035, 0.06 + Math.sin(a) * 0.07), K.wood, 0.1));
  }
  L.lit.push(glowPaint(T(sph(0.07, 6, 5), -0.71, 0.07, 0.06), 0xff5a1f, 2.4));
  L.lit.push(glowPaint(T(octa(0.045, 1, 1.6, 1), -0.71, 0.14, 0.06), 0xffb347, 1.8));

  // red (aggressive) banner on the fort — matched to guardPost flagpole & banner proportions
  L.base.push(paint(T(cyl(0.02, 0.024, 0.68, 6), 0.3, 0.76, 0.24), K.wood, 0.06));
  L.base.push(paint(T(sph(0.032, 6, 5), 0.3, 1.11, 0.24), K.brass, 0));
  // 4 width subdivisions along the banner for a smooth cloth wave
  L.base.push(flag(paint(T(new THREE.BoxGeometry(0.2, 0.14, 0.012, 4, 1, 1), 0.4, 0.99, 0.24), K.red, 0.1), 0.3, 0.24, 0.2));
  L.base.push(flag(paint(T(new THREE.BoxGeometry(0.2, 0.028, 0.014, 4, 1, 1), 0.4, 0.93, 0.24), 0x1a1410, 0), 0.3, 0.24, 0.2));

  // spear rack + chest on the right flank
  L.base.push(paint(T(box(0.05, 0.26, 0.05), 0.52, 0.13, -0.18), K.wood, 0.08));
  for (const dz of [-0.05, 0.02]) {
    const spear = cyl(0.011, 0.011, 0.56, 4);
    spear.rotateX(-0.2);
    L.base.push(paint(T(spear, 0.55, 0.3, -0.18 + dz), K.wood2, 0.06));
    L.base.push(paint(T(cone(0.022, 0.07, 4), 0.55, 0.58, -0.235 + dz), K.ironLt, 0.05));
  }
  const chest = box(0.2, 0.13, 0.14);
  L.base.push(paint(T(chest, 0.42, 0.065, 0.3), K.wood, 0.1));
  L.base.push(paint(T(box(0.21, 0.03, 0.15), 0.42, 0.14, 0.3), K.wood2, 0.08));
  L.base.push(paint(T(box(0.03, 0.05, 0.02), 0.42, 0.1, 0.375), K.brass, 0));
  return L;
}

// ================================ CAMPFIRE ====================================
// Garrison building: up to three fire throwers sit on log benches around a
// stone-ringed fire pit. Teepee logs, a woodpile (their ammo), an orange banner.
// Lit layer = the glowing coals + core flame (the living fire itself comes from
// the fire emitters in fireFx.ts).
//
// SLOT GEOMETRY IS SHARED WITH THE SIM: CAMPFIRE_LAYOUT lives in data/types.ts
// (imported above) so sim/buildings.ts uses the same angles and radius
// (x = sin(a)*r, z = cos(a)*r). The bench sits slightly BEHIND the standing
// slot (benchR - slotR = 0.12), which is exactly how far a seated NPC shifts
// back in the shader.

function campfire(): Layers {
  const L = mk();
  const earth = stone(0.2, 0.8, 0x6b5f4c, 0x8a7d66);
  const { slotAngles, benchR } = CAMPFIRE_LAYOUT;

  // packed-earth camp floor + a few flagstones (kept clear of the benches)
  L.base.push(paint(T(cyl(0.56, 0.58, 0.04, 12), 0, 0.02), earth, 0.08));
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * TAU + 0.35;
    const r = 0.3 + hash3(i, 3, 7) * 0.05;
    const g = cyl(0.075 + hash3(i, 9, 2) * 0.03, 0.08, 0.025, 6);
    g.rotateY(hash3(i, 1, 1) * TAU);
    L.base.push(paint(T(g, Math.sin(a) * r, 0.045, Math.cos(a) * r), stone(0.3, 0.9), 0.1));
  }

  // fire pit: stone ring, ash bed, teepee logs + two crossed base logs (charred tops)
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * TAU;
    const rock = sph(0.052, 6, 5);
    rock.scale(1.15, 0.8, 1);
    rock.rotateY(a);
    L.base.push(paint(T(rock, Math.sin(a) * 0.18, 0.055, Math.cos(a) * 0.18), stone(0.15, 0.4, 0x6d727c, 0x9aa0aa), 0.1));
  }
  const ash = new THREE.CircleGeometry(0.17, 10);
  ash.rotateX(-PI / 2);
  L.base.push(paint(T(ash, 0, 0.044), 0x1d1b1a, 0));
  const charred = gradient(0.05, 0.3, K.wood2, 0x2b1b12);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU + 0.2;
    const log = cyl(0.026, 0.03, 0.3, 5);
    log.translate(0, 0.15, 0);
    log.rotateX(-0.5); // tops lean toward the centre
    log.rotateY(a);
    L.base.push(paint(T(log, Math.sin(a) * 0.12, 0.045, Math.cos(a) * 0.12), charred, 0.1));
  }
  for (const a of [0.4, 1.9]) {
    const log = cyl(0.03, 0.03, 0.34, 5);
    log.rotateZ(PI / 2);
    log.rotateY(a);
    L.base.push(paint(T(log, 0, 0.075, 0), gradient(0.04, 0.12, 0x3a2616, K.wood), 0.1));
  }

  // benches behind the three slots: tangential logs on stubby feet
  for (const a of slotAngles) {
    const bench = cyl(0.055, 0.055, 0.32, 6);
    bench.rotateZ(PI / 2);
    bench.rotateY(a); // axis along the tangent (cos a, -sin a)
    L.base.push(paint(T(bench, Math.sin(a) * benchR, 0.1, Math.cos(a) * benchR), K.wood2, 0.1));
    for (const s of [-1, 1]) {
      const foot = box(0.05, 0.07, 0.07);
      foot.rotateY(a);
      L.base.push(paint(T(foot, Math.sin(a) * benchR + Math.cos(a) * s * 0.12, 0.05, Math.cos(a) * benchR - Math.sin(a) * s * 0.12), K.wood, 0.1));
    }
  }

  // woodpile at 270 degrees (the fire throwers' ammunition): 3 + 2 + 1 logs, pale cut ends
  const cutEnd = C(0xc9a36a);
  const logWood = C(K.wood);
  const cut = (_x: number, _y: number, z: number): THREE.Color => (Math.abs(z) > 0.125 ? cutEnd : logWood);
  const rows: Array<[number, number]> = [[-0.085, 0.05], [0, 0.05], [0.085, 0.05], [-0.042, 0.125], [0.042, 0.125], [0, 0.2]];
  for (const [dx, y] of rows) {
    const log = cyl(0.04, 0.04, 0.28, 6);
    log.rotateX(PI / 2); // axis along z, so rows are spread along x
    L.base.push(paint(T(log, -0.52 + dx, y, 0), cut, 0.06));
  }

  // orange banner on a pole at 150 degrees (wind-animated like the other buildings)
  const px = Math.sin(PI * (5 / 6)) * 0.52;
  const pz = Math.cos(PI * (5 / 6)) * 0.52;
  L.base.push(paint(T(cyl(0.02, 0.024, 0.76, 6), px, 0.42, pz), K.wood, 0.06));
  L.base.push(paint(T(sph(0.03, 6, 5), px, 0.82, pz), K.brass, 0));
  L.base.push(flag(paint(T(new THREE.BoxGeometry(0.2, 0.14, 0.012, 4, 1, 1), px + 0.1, 0.7, pz), 0xd9621a, 0.1), px, pz, 0.2));
  L.base.push(flag(paint(T(new THREE.BoxGeometry(0.2, 0.028, 0.014, 4, 1, 1), px + 0.1, 0.64, pz), 0x2a1a10, 0), px, pz, 0.2));

  // lit: coal bed, core flame, flame tip, scattered coals
  const bed = sph(0.1, 6, 4);
  bed.scale(1, 0.35, 1);
  L.lit.push(glowPaint(T(bed, 0, 0.075), 0xff4a14, 2.4));
  L.lit.push(glowPaint(T(octa(0.075, 1, 1.9, 1), 0, 0.19), 0xffb347, 2.0));
  L.lit.push(glowPaint(T(octa(0.04, 1, 2.2, 1), 0, 0.32), 0xffe9b0, 2.0));
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU + 0.6;
    L.lit.push(glowPaint(T(octa(0.03, 1, 1, 1), Math.sin(a) * 0.11, 0.065, Math.cos(a) * 0.11), 0xff6a1f, 2.2));
  }
  return L;
}

// --- design registry --------------------------------------------------------------

const designs = new Map<string, Layers>();
const BUILDERS: Record<string, () => Layers> = {
  cannon,
  sniper,
  bomber,
  frost,
  guardPost,
  outpost,
  campfire,
};
function design(recipe: string): Layers {
  let d = designs.get(recipe);
  if (!d) {
    d = (BUILDERS[recipe] ?? mk)();
    if (!d.base.length && !d.turret.length) {
      d.base.push(paint(T(box(0.65, 0.65, 0.65), 0, 0.325), 0xffffff, 0));
    }
    designs.set(recipe, d);
  }
  return d;
}

export type TowerLayer = "base" | "turret" | "barrel" | "lit";

/** One merged geometry for a layer of a tower recipe (null when the recipe has none). */
export function buildTowerLayer(recipe: string, layer: TowerLayer): G | null {
  return merge(design(recipe)[layer]);
}

/** Everything in its rest pose as one mesh (compat with the old single-mesh renderer). */
export function buildTowerMesh(recipe: string): G {
  const d = design(recipe);
  return mergeGeometries([...d.base, ...d.turret, ...d.barrel], false)!;
}

/** How game.ts animates each recipe. */
export const TOWER_LAYOUT: Record<string, { lift: number; recoilBack: number; spin: boolean }> = {
  cannon: { lift: 0.06, recoilBack: 0.14, spin: false },
  sniper: { lift: 0, recoilBack: 0.1, spin: false },
  bomber: { lift: 0.8, recoilBack: 0.12, spin: false },
  frost: { lift: 0, recoilBack: 0, spin: true },
};

// --- upgrade attachments ---------------------------------------------------------------
//
// Level reads at a glance: Lv2 = polished GOLD trim, Lv3 = radiant PLATINUM with
// extra weapons / crowns (rendered with a bright metallic material). They ride on the
// turret transform (so on frost they spin and bob with the crystal).

function spikeCrown(parts: G[], n: number, rad: number, y: number, r: number, h: number, color: number) {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + 0.3;
    parts.push(paint(T(cone(r, h, 4), Math.cos(a) * rad, y, Math.sin(a) * rad), color, 0.06));
  }
}

export function buildTierMesh(recipe: string, tier: number): G | null {
  if (tier <= 0) return null;
  const P: G[] = [];
  switch (recipe) {
    case "cannon":
      if (tier === 1) {
        P.push(paint(T(ringY(0.32, 0.03, 20), 0, 0.65), K.gold, 0.08));
        for (const s of [-1, 1]) {
          const p = box(0.08, 0.13, 0.22);
          p.rotateZ(-s * 0.3);
          P.push(paint(T(p, s * 0.19, 0.78, -0.02), K.goldLo, 0.1));
          P.push(paint(T(sph(0.042), s * 0.2, 0.76, 0.05), K.gold, 0.05));
        }
        P.push(paint(T(box(0.2, 0.012, 0.012), -0.11, 1.04, -0.2), K.gold, 0));
      } else {
        for (const s of [-1, 1]) {
          const gun = tube(0.055, 0.04, 0.46, 0.05, 6);
          gun.translate(s * 0.22, 0.83, 0.28);
          P.push(paint(gun, K.plat, 0.05));
          P.push(paint(T(sph(0.06, 6, 5), s * 0.22, 0.83, 0.05), K.platDim, 0.05));
        }
        spikeCrown(P, 3, 0.1, 0.96, 0.03, 0.16, K.plat);
        P.push(paint(T(cone(0.04, 0.22, 4), 0, 1.04, 0), K.core, 0));
        P.push(paint(T(ringY(0.36, 0.025, 20), 0, 0.615), K.ironDk, 0)); // dark skirt so the plat ring separates from grey stone
        P.push(paint(T(ringY(0.33, 0.03, 20), 0, 0.65), K.plat, 0.06));
      }
      break;
    case "sniper":
      if (tier === 1) {
        P.push(paint(T(cyl(0.27, 0.27, 0.03, 6), 0, 0.735), K.gold, 0.06));
        for (const s of [-1, 1]) {
          const ant = cone(0.013, 0.32, 4);
          ant.rotateZ(-s * 0.16);
          P.push(paint(T(ant, s * 0.08, 1.24, -0.12), K.goldLo, 0));
        }
        const brake = tube(0.062, 0.062, 0.04, 0, 8);
        P.push(paint(T(brake, 0, 0.98, 0.9), K.gold, 0));
      } else {
        for (const s of [-1, 1]) {
          const rail = tube(0.028, 0.022, 0.55, 0, 6);
          rail.translate(s * 0.1, 1.03, 0.5);
          P.push(paint(rail, K.plat, 0.04));
        }
        const halo = new THREE.TorusGeometry(0.26, 0.016, 5, 24);
        halo.rotateX(PI / 2 - 0.35);
        P.push(paint(T(halo, 0, 1.12, 0), K.plat, 0));
        P.push(paint(T(cone(0.035, 0.2, 4), 0, 1.3, 0), K.core, 0));
        P.push(paint(T(cyl(0.28, 0.28, 0.03, 6), 0, 0.735), K.plat, 0.06));
      }
      break;
    case "bomber":
      if (tier === 1) {
        P.push(paint(T(ringY(0.47, 0.035, 22), 0, 0.605), K.gold, 0.08));
        for (const s of [-1, 1]) {
          const crate = box(0.14, 0.12, 0.2);
          crate.rotateY(s * 0.3);
          P.push(paint(T(crate, s * 0.34, 0.71, -0.05), K.goldLo, 0.1));
          const lid = box(0.155, 0.03, 0.215);
          lid.rotateY(s * 0.3);
          P.push(paint(T(lid, s * 0.34, 0.785, -0.05), K.gold, 0));
        }
      } else {
        for (const s of [-1, 1]) {
          const mortar = tube(0.095, 0.075, 0.34, 0.8, 8);
          mortar.translate(s * 0.22, 0.88, 0.1);
          P.push(paint(mortar, K.plat, 0.05));
        }
        spikeCrown(P, 4, 0.12, 1.0, 0.028, 0.16, K.plat);
        P.push(paint(T(cone(0.036, 0.22, 4), 0, 1.04, -0.1), K.core, 0));
        P.push(paint(T(ringY(0.48, 0.035, 22), 0, 0.605), K.plat, 0.06));
      }
      break;
    case "frost":
      if (tier === 1) {
        for (let i = 0; i < 3; i++) {
          const a = (i / 3) * TAU + 0.5;
          P.push(paint(T(octa(0.055, 1, 1.7, 1), Math.cos(a) * 0.34, 0.98, Math.sin(a) * 0.34), K.gold, 0));
        }
        P.push(paint(T(ringY(0.31, 0.026, 14), 0, 0.2), K.goldLo, 0.08));
      } else {
        P.push(paint(T(octa(0.09, 1, 1.9, 1), 0, 1.42), K.core, 0));
        const halo = new THREE.TorusGeometry(0.15, 0.016, 5, 18);
        halo.rotateX(PI / 2 + 0.4);
        P.push(paint(T(halo, 0, 1.3), K.plat, 0));
        P.push(paint(T(ringY(0.31, 0.028, 14), 0, 0.2), K.platDim, 0.08));
        for (let i = 0; i < 4; i++) {
          const a = (i / 4) * TAU;
          P.push(paint(T(octa(0.045, 1, 1.8, 1), Math.cos(a) * 0.26, 1.02, Math.sin(a) * 0.26), K.plat, 0));
        }
      }
      break;
    case "guardPost":
      if (tier === 1) {
        P.push(paint(T(ringY(0.42, 0.03, 18), 0, 0.21), K.gold, 0.08));
        for (let i = 0; i < 9; i++) {
          const a = PI * 0.25 + (i / 8) * PI * 1.5;
          P.push(paint(T(cone(0.032, 0.06, 4), Math.sin(a) * 0.36, 0.67, Math.cos(a) * 0.36), K.goldLo, 0));
        }
        P.push(flag(paint(T(new THREE.BoxGeometry(0.2, 0.02, 0.014, 4, 1, 1), -0.1, 1.035, -0.22), K.gold, 0), -0.2, -0.22, 0.2));
      } else {
        P.push(paint(T(ringY(0.42, 0.032, 18), 0, 0.21), K.plat, 0.06));
        for (let i = 0; i < 9; i++) {
          const a = PI * 0.25 + (i / 8) * PI * 1.5;
          P.push(paint(T(cone(0.034, 0.08, 4), Math.sin(a) * 0.36, 0.68, Math.cos(a) * 0.36), K.plat, 0));
        }
        P.push(paint(T(ringY(0.2, 0.014, 12), 0, 0.235), K.core, 0));
      }
      break;
    case "outpost":
      if (tier === 1) {
        P.push(paint(T(ringY(0.46, 0.032, 20), 0, 0.44), K.gold, 0.08));
        for (const s of [-1, 1]) {
          P.push(paint(T(box(0.13, 0.09, 0.012), s * 0.36, 0.62, 0.3), K.goldLo, 0.08));
        }
        P.push(flag(paint(T(new THREE.BoxGeometry(0.2, 0.02, 0.014, 4, 1, 1), 0.4, 1.065, 0.24), K.gold, 0), 0.3, 0.24, 0.2));
        P.push(paint(T(box(0.21, 0.026, 0.15), 0.42, 0.155, 0.3), K.gold, 0));
      } else {
        for (let i = 0; i < 4; i++) {
          const a = (i / 4) * TAU + PI / 4;
          P.push(paint(T(cone(0.03, 0.15, 4), Math.sin(a) * 0.42, 0.6, Math.cos(a) * 0.42), K.plat, 0));
        }
        P.push(flag(paint(T(new THREE.BoxGeometry(0.2, 0.022, 0.015, 4, 1, 1), 0.4, 1.065, 0.24), K.plat, 0), 0.3, 0.24, 0.2));
        P.push(paint(T(ringY(0.46, 0.034, 20), 0, 0.44), K.plat, 0.06));
        P.push(paint(T(octa(0.05, 1, 1.6, 1), -0.71, 0.2, 0.06), K.core, 0));
      }
      break;
    case "campfire": {
      // Lv2 gold (heals), Lv3 platinum (revives). Not cumulative: tier 2 is the full upgraded set.
      const metal = tier === 1 ? K.gold : K.plat;
      const px = Math.sin(PI * (5 / 6)) * 0.52;
      const pz = Math.cos(PI * (5 / 6)) * 0.52;
      // tripod with hanging cauldron over the fire
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * TAU + 0.5;
        const leg = cyl(0.012, 0.014, 0.62, 5);
        leg.translate(0, 0.31, 0);
        leg.rotateX(-0.363);
        leg.rotateY(a);
        P.push(paint(T(leg, Math.sin(a) * 0.22, 0.02, Math.cos(a) * 0.22), K.ironDk, 0.06));
      }
      P.push(paint(T(sph(0.025, 5, 4), 0, 0.62), metal, 0));
      P.push(paint(T(cyl(0.004, 0.004, 0.1, 4), 0, 0.565), K.ironDk, 0));
      const pot = sph(0.085, 8, 6);
      pot.scale(1, 0.85, 1);
      P.push(paint(T(pot, 0, 0.47), K.ironDk, 0.06));
      P.push(paint(T(ringY(0.078, 0.012, 12), 0, 0.525), metal, 0.05));
      if (tier === 1) {
        P.push(paint(T(ringY(0.25, 0.022, 16), 0, 0.05), K.gold, 0.08)); // gold ring round the pit
        P.push(flag(paint(T(new THREE.BoxGeometry(0.2, 0.02, 0.014, 4, 1, 1), px + 0.1, 0.77, pz), K.gold, 0), px, pz, 0.2));
        for (const a of CAMPFIRE_LAYOUT.slotAngles) {
          for (const s of [-1, 1]) {
            P.push(paint(T(sph(0.03, 5, 4), Math.sin(a) * 0.5 + Math.cos(a) * s * 0.16, 0.1, Math.cos(a) * 0.5 - Math.sin(a) * s * 0.16), K.gold, 0)); // gilded bench ends
          }
        }
      } else {
        // rune ring between pit and benches with a rune stone between every pair of slots
        P.push(paint(T(ringY(0.3, 0.02, 24), 0, 0.05), K.plat, 0.06));
        for (let i = 0; i < 3; i++) {
          const a = CAMPFIRE_LAYOUT.slotAngles[i] + PI / 3;
          P.push(paint(T(octa(0.034, 1, 1.9, 1), Math.sin(a) * 0.3, 0.1, Math.cos(a) * 0.3), K.core, 0));
        }
        for (const a of CAMPFIRE_LAYOUT.slotAngles) {
          for (const s of [-1, 1]) {
            P.push(paint(T(sph(0.03, 5, 4), Math.sin(a) * 0.5 + Math.cos(a) * s * 0.16, 0.1, Math.cos(a) * 0.5 - Math.sin(a) * s * 0.16), K.plat, 0)); // silver bench ends
          }
        }
        P.push(flag(paint(T(new THREE.BoxGeometry(0.2, 0.022, 0.015, 4, 1, 1), px + 0.1, 0.77, pz), K.plat, 0), px, pz, 0.2));
        // feather totem at 30 degrees: the sign that fallen friends rise again
        const tx = Math.sin(PI / 6) * 0.52;
        const tz = Math.cos(PI / 6) * 0.52;
        P.push(paint(T(cyl(0.016, 0.02, 0.62, 5), tx, 0.35, tz), K.wood, 0.06));
        for (let i = 0; i < 3; i++) {
          const f = cone(0.028, 0.2, 4);
          f.scale(1, 1, 0.35);
          f.rotateZ((i - 1) * 0.4);
          P.push(paint(T(f, tx + (i - 1) * 0.05, 0.78 - Math.abs(i - 1) * 0.04, tz), i === 1 ? K.plat : K.platDim, 0.04));
          P.push(paint(T(sph(0.014, 4, 3), tx + (i - 1) * 0.095, 0.86 - Math.abs(i - 1) * 0.07, tz), K.goldLo, 0));
        }
      }
      break;
    }
    default:
      return null;
  }
  return merge(P);
}

/** Muzzle / core glow anchor in turret-local space (the orb flares on recoil). */
export const TOWER_GLOW_ANCHORS: Record<string, [number, number, number]> = {
  cannon: [0, 0.8, 0.62],
  sniper: [0, 0.98, 1.07],
  bomber: [0, 1.24, 0.33],
  frost: [0, 0.78, 0],
};