import * as THREE from "three";

// ---------------------------------------------------------------------------
// FX — soft-sprite effects for projectiles, impacts, AOE and deaths.
//
// Five instanced layers = five draw calls total:
//   glow   additive  camera-facing soft sprites (flashes, fire, sparks, halos)
//   smoke  subtract  camera-facing puffs (dark smoke, soot trails)
//   rings  additive  flat ground shockwaves
//   frost  additive  flat ice-crystal ground patterns
//   decals subtract  flat scorch / crater marks that linger and fade
//
// Everything is plain MeshBasicMaterial + generated textures + built-in
// blend modes: no onBeforeCompile, no custom shaders, so this runs unchanged
// on WebGLRenderer today and WebGPURenderer later. Camera-facing, velocity
// streaks and fades are computed on the CPU into the instance matrix/color.
//
// Fading works by scaling the instance color toward black, which is
// "transparent" for both additive and subtractive blending. That is why
// textures are authored as opaque black-background intensity masks.
// ---------------------------------------------------------------------------

export type Col = readonly [number, number, number];

const TAU = Math.PI * 2;
const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const mulc = (c: Col, k: number): Col => [c[0] * k, c[1] * k, c[2] * k];
const mixc = (a: Col, b: Col, t: number): Col => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

// Palette (linear values, like the rest of the game's colors).
const WHITE: Col = [1, 1, 1];
const HOT: Col = [1, 0.95, 0.75];
const FIRE0: Col = [1, 0.78, 0.32];
const FIRE1: Col = [0.75, 0.14, 0.02];
const EMBER0: Col = [1, 0.7, 0.2];
const EMBER1: Col = [0.6, 0.08, 0];
const SPARK0: Col = [1, 0.9, 0.55];
const SPARK1: Col = [0.9, 0.3, 0.05];
const ICE0: Col = [0.8, 0.97, 1];
const ICE1: Col = [0.15, 0.45, 0.95];
const MIST: Col = [0.35, 0.65, 0.85];
const DUST: Col = [0.8, 0.68, 0.5];
const SMOKE0: Col = [0.55, 0.55, 0.6];
const SMOKE1: Col = [0.3, 0.3, 0.34];
const SOOT: Col = [0.75, 0.75, 0.78];

// ---------------------------------------------------------------------------
// Procedural textures (black background, intensity in RGB, alpha = 1)
// ---------------------------------------------------------------------------

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const gray = (v: number) => {
  const n = Math.round(Math.min(1, Math.max(0, v)) * 255);
  return `rgb(${n},${n},${n})`;
};

function makeTex(size: number, aniso: number, draw: (g: CanvasRenderingContext2D, s: number) => void) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  g.fillStyle = "#000";
  g.fillRect(0, 0, size, size);
  draw(g, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.NoColorSpace; // masks, not colors
  t.anisotropy = aniso;
  t.needsUpdate = true;
  return t;
}

function radial(g: CanvasRenderingContext2D, cx: number, cy: number, r: number, stops: Array<[number, number]>) {
  const gr = g.createRadialGradient(cx, cy, 0, cx, cy, r);
  for (const [p, v] of stops) gr.addColorStop(p, gray(v));
  g.fillStyle = gr;
  g.fillRect(cx - r, cy - r, r * 2, r * 2);
}

const texCache: { [k: string]: THREE.Texture | undefined } = {};

export function glowTexture(): THREE.Texture {
  return (texCache.glow ??= makeTex(128, 1, (g, s) =>
    radial(g, s / 2, s / 2, s / 2, [[0, 1], [0.12, 0.8], [0.3, 0.38], [0.55, 0.12], [0.8, 0.03], [1, 0]])
  ));
}

// Shockwave: faint filled disc, bright leading band near the rim, sharp outer cut.
function ringTexture(): THREE.Texture {
  return (texCache.ring ??= makeTex(256, 4, (g, s) =>
    radial(g, s / 2, s / 2, s / 2, [[0, 0.12], [0.45, 0.04], [0.68, 0.3], [0.84, 0.92], [0.89, 1], [0.94, 0.4], [1, 0]])
  ));
}

// Six-armed ice crystal with branches and a rim circle.
function frostTexture(): THREE.Texture {
  return (texCache.frost ??= makeTex(256, 4, (g, s) => {
    radial(g, s / 2, s / 2, s / 2, [[0, 0.5], [0.4, 0.15], [1, 0]]);
    g.save();
    g.translate(s / 2, s / 2);
    g.globalCompositeOperation = "lighter";
    g.lineCap = "round";
    g.shadowColor = "#fff";
    g.shadowBlur = s * 0.03;
    const R = s * 0.44;
    for (let i = 0; i < 6; i++) {
      g.save();
      g.rotate((i * Math.PI) / 3);
      g.strokeStyle = gray(0.95);
      g.lineWidth = s * 0.014;
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(0, -R);
      g.stroke();
      for (const [pos, len] of [[0.38, 0.26], [0.62, 0.18], [0.8, 0.1]] as const) {
        const y = -R * pos;
        g.lineWidth = s * 0.009;
        g.beginPath();
        g.moveTo(0, y);
        g.lineTo(len * R * 0.75, y - len * R * 0.55);
        g.moveTo(0, y);
        g.lineTo(-len * R * 0.75, y - len * R * 0.55);
        g.stroke();
      }
      g.restore();
    }
    g.strokeStyle = gray(0.4);
    g.lineWidth = s * 0.008;
    g.beginPath();
    g.arc(0, 0, R * 0.96, 0, TAU);
    g.stroke();
    g.restore();
  }));
}

// Soft lumpy smoke blob, edge-masked so it never shows a quad outline.
function puffTexture(): THREE.Texture {
  return (texCache.puff ??= makeTex(128, 1, (g, s) => {
    const r = rng(7);
    g.globalCompositeOperation = "lighter";
    for (let i = 0; i < 16; i++) {
      const a = r() * TAU;
      const d = r() * 0.2 * s;
      const rad = (0.14 + r() * 0.12) * s;
      radial(g, s / 2 + Math.cos(a) * d, s / 2 + Math.sin(a) * d, rad, [[0, 0.28], [0.5, 0.14], [1, 0]]);
    }
    g.globalCompositeOperation = "multiply";
    radial(g, s / 2, s / 2, s / 2, [[0, 1], [0.7, 0.85], [1, 0]]);
  }));
}

// Burnt crater: irregular soot blob plus jagged cracks.
function decalTexture(): THREE.Texture {
  return (texCache.decal ??= makeTex(256, 4, (g, s) => {
    const r = rng(11);
    g.globalCompositeOperation = "lighter";
    for (let i = 0; i < 12; i++) {
      const a = r() * TAU;
      const d = r() * 0.22 * s;
      const rad = (0.08 + r() * 0.1) * s;
      radial(g, s / 2 + Math.cos(a) * d, s / 2 + Math.sin(a) * d, rad, [[0, 0.5], [0.6, 0.25], [1, 0]]);
    }
    radial(g, s / 2, s / 2, s * 0.3, [[0, 0.9], [0.5, 0.4], [1, 0]]);
    g.strokeStyle = gray(0.7);
    g.lineCap = "round";
    for (let i = 0; i < 10; i++) {
      let a = (i / 10) * TAU + (r() - 0.5) * 0.4;
      let x = s / 2;
      let y = s / 2;
      g.lineWidth = 1.2 + r() * 1.2;
      g.beginPath();
      g.moveTo(x, y);
      const seg = 4;
      const len = (0.28 + r() * 0.18) * s;
      for (let k = 0; k < seg; k++) {
        a += (r() - 0.5) * 0.7;
        x += (Math.cos(a) * len) / seg;
        y += (Math.sin(a) * len) / seg;
        g.lineTo(x, y);
      }
      g.stroke();
    }
    g.globalCompositeOperation = "multiply";
    radial(g, s / 2, s / 2, s / 2, [[0, 1], [0.8, 1], [1, 0]]);
  }));
}

// ---------------------------------------------------------------------------
// Pools
// ---------------------------------------------------------------------------

export interface SpriteOpts {
  x: number; y: number; z: number;
  vx?: number; vy?: number; vz?: number;
  life: number;
  size: number; size1?: number; // diameter at start / end (eased)
  c0: Col; c1?: Col; // color at start / end
  drag?: number; gravity?: number;
  stretch?: number; // >0: streak along on-screen velocity
  rot?: number; spin?: number;
  gain?: number; // overall brightness
  fadeIn?: number; // seconds
  fadePow?: number; // 0 = constant, otherwise (1-t)^pow
  hold?: number; // 0..1: stay at full brightness until this life fraction
}

export interface GroundOpts {
  x: number; y?: number; z: number;
  life: number;
  size: number; size1?: number; // radius at start / end (eased out)
  c0: Col; c1?: Col;
  rot?: number; spin?: number;
  gain?: number; fadeIn?: number; fadePow?: number; hold?: number;
}

function fadeOf(t: number, age: number, fadeIn: number, pow: number, hold: number) {
  let f = 1;
  if (t > hold && pow !== 0) f = Math.pow(Math.max(0, (1 - t) / (1 - hold)), pow);
  if (fadeIn > 0 && age < fadeIn) f *= age / fadeIn;
  return f;
}

function makeMesh(
  geo: THREE.BufferGeometry, tex: THREE.Texture, blending: THREE.Blending,
  cap: number, order: number, flat: boolean
) {
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, blending, fog: false });
  if (flat) {
    mat.polygonOffset = true;
    mat.polygonOffsetFactor = -2;
    mat.polygonOffsetUnits = -2;
  }
  const mesh = new THREE.InstancedMesh(geo, mat, cap);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3);
  mesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
  mesh.count = 0;
  mesh.frustumCulled = false;
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  mesh.renderOrder = order;
  return mesh;
}

// Camera-facing sprites (struct-of-floats pool, swap-remove, zero allocation per frame).
const BS = 25;
enum B { X, Y, Z, VX, VY, VZ, AGE, LIFE, S0, S1, R0, G0, B0, R1, G1, B1, DRAG, GRAV, STRETCH, ROT, SPIN, GAIN, FADEIN, FADEPOW, HOLD }

class BillboardPool {
  readonly mesh: THREE.InstancedMesh;
  private d: Float32Array;
  private n = 0;

  constructor(private cap: number, tex: THREE.Texture, blending: THREE.Blending, order: number) {
    this.mesh = makeMesh(new THREE.PlaneGeometry(1, 1), tex, blending, cap, order, false);
    this.d = new Float32Array(cap * BS);
  }

  emit(o: SpriteOpts) {
    if (this.n >= this.cap) return;
    const d = this.d;
    const i = this.n++ * BS;
    const c1 = o.c1 ?? o.c0;
    d[i + B.X] = o.x; d[i + B.Y] = o.y; d[i + B.Z] = o.z;
    d[i + B.VX] = o.vx ?? 0; d[i + B.VY] = o.vy ?? 0; d[i + B.VZ] = o.vz ?? 0;
    d[i + B.AGE] = 0; d[i + B.LIFE] = Math.max(0.001, o.life);
    d[i + B.S0] = o.size; d[i + B.S1] = o.size1 ?? o.size;
    d[i + B.R0] = o.c0[0]; d[i + B.G0] = o.c0[1]; d[i + B.B0] = o.c0[2];
    d[i + B.R1] = c1[0]; d[i + B.G1] = c1[1]; d[i + B.B1] = c1[2];
    d[i + B.DRAG] = o.drag ?? 0; d[i + B.GRAV] = o.gravity ?? 0;
    d[i + B.STRETCH] = o.stretch ?? 0;
    d[i + B.ROT] = o.rot ?? 0; d[i + B.SPIN] = o.spin ?? 0;
    d[i + B.GAIN] = o.gain ?? 1;
    d[i + B.FADEIN] = o.fadeIn ?? 0;
    d[i + B.FADEPOW] = o.fadePow ?? 2;
    d[i + B.HOLD] = Math.min(0.99, o.hold ?? 0);
  }

  // `e` = camera.matrixWorld.elements (right = 0..2, up = 4..6, back = 8..10).
  update(dt: number, e: ArrayLike<number>) {
    const rx = e[0], ry = e[1], rz = e[2];
    const ux = e[4], uy = e[5], uz = e[6];
    const bx = e[8], by = e[9], bz = e[10];
    const d = this.d;
    const m = this.mesh.instanceMatrix.array as Float32Array;
    const ca = this.mesh.instanceColor!.array as Float32Array;
    let i = 0;
    while (i < this.n) {
      const o = i * BS;
      const age = d[o + B.AGE] + dt;
      const life = d[o + B.LIFE];
      if (age >= life) {
        const last = --this.n;
        if (i !== last) d.copyWithin(o, last * BS, last * BS + BS);
        continue;
      }
      d[o + B.AGE] = age;

      let vx = d[o + B.VX], vy = d[o + B.VY], vz = d[o + B.VZ];
      const drag = d[o + B.DRAG];
      if (drag > 0) {
        const k = Math.exp(-drag * dt);
        vx *= k; vy *= k; vz *= k;
      }
      const grav = d[o + B.GRAV];
      vy += grav * dt;
      let x = d[o + B.X] + vx * dt;
      let y = d[o + B.Y] + vy * dt;
      let z = d[o + B.Z] + vz * dt;
      if (grav < 0 && y < 0.03) { // sparks skip off the ground
        y = 0.03; vy = -vy * 0.3; vx *= 0.6; vz *= 0.6;
      }
      d[o + B.X] = x; d[o + B.Y] = y; d[o + B.Z] = z;
      d[o + B.VX] = vx; d[o + B.VY] = vy; d[o + B.VZ] = vz;

      const t = age / life;
      const k = 1 - (1 - t) * (1 - t);
      const size = d[o + B.S0] + (d[o + B.S1] - d[o + B.S0]) * k;

      let c: number, s: number, sx = size, sy = size;
      const stretch = d[o + B.STRETCH];
      let streaked = false;
      if (stretch > 0) {
        const pr = vx * rx + vy * ry + vz * rz;
        const pu = vx * ux + vy * uy + vz * uz;
        const sp = Math.hypot(pr, pu);
        if (sp > 0.05) {
          c = pr / sp; s = pu / sp;
          sx = size * (1 + stretch * sp);
          sy = size * 0.5;
          streaked = true;
        }
      }
      if (!streaked) {
        const a = d[o + B.ROT] + d[o + B.SPIN] * age;
        c = Math.cos(a); s = Math.sin(a);
      }
      // axisX = right*c + up*s ; axisY = -right*s + up*c ; axisZ = back
      const q = i * 16;
      m[q] = (rx * c! + ux * s!) * sx; m[q + 1] = (ry * c! + uy * s!) * sx; m[q + 2] = (rz * c! + uz * s!) * sx; m[q + 3] = 0;
      m[q + 4] = (-rx * s! + ux * c!) * sy; m[q + 5] = (-ry * s! + uy * c!) * sy; m[q + 6] = (-rz * s! + uz * c!) * sy; m[q + 7] = 0;
      m[q + 8] = bx; m[q + 9] = by; m[q + 10] = bz; m[q + 11] = 0;
      m[q + 12] = x; m[q + 13] = y; m[q + 14] = z; m[q + 15] = 1;

      const f = fadeOf(t, age, d[o + B.FADEIN], d[o + B.FADEPOW], d[o + B.HOLD]) * d[o + B.GAIN];
      ca[i * 3] = (d[o + B.R0] + (d[o + B.R1] - d[o + B.R0]) * t) * f;
      ca[i * 3 + 1] = (d[o + B.G0] + (d[o + B.G1] - d[o + B.G0]) * t) * f;
      ca[i * 3 + 2] = (d[o + B.B0] + (d[o + B.B1] - d[o + B.B0]) * t) * f;
      i++;
    }
    this.mesh.count = this.n;
    this.mesh.instanceMatrix.needsUpdate = true;
    this.mesh.instanceColor!.needsUpdate = true;
  }

  clear() { this.n = 0; this.mesh.count = 0; }

  dispose() {
    this.mesh.geometry.dispose();
    (this.mesh.material as THREE.Material).dispose();
    this.mesh.dispose();
  }
}

// Flat ground sprites (rings, frost patterns, scorch decals).
const GS = 20;
enum G { X, Y, Z, AGE, LIFE, S0, S1, R0, G0, B0, R1, G1, B1, ROT, SPIN, GAIN, FADEIN, FADEPOW, HOLD }

class GroundPool {
  readonly mesh: THREE.InstancedMesh;
  private d: Float32Array;
  private n = 0;

  constructor(private cap: number, tex: THREE.Texture, blending: THREE.Blending, order: number) {
    const geo = new THREE.PlaneGeometry(2, 2); // radius 1, so scale = radius
    geo.rotateX(-Math.PI / 2);
    this.mesh = makeMesh(geo, tex, blending, cap, order, true);
    this.d = new Float32Array(cap * GS);
  }

  emit(o: GroundOpts) {
    if (this.n >= this.cap) return;
    const d = this.d;
    const i = this.n++ * GS;
    const c1 = o.c1 ?? o.c0;
    d[i + G.X] = o.x; d[i + G.Y] = o.y ?? 0.08; d[i + G.Z] = o.z;
    d[i + G.AGE] = 0; d[i + G.LIFE] = Math.max(0.001, o.life);
    d[i + G.S0] = o.size; d[i + G.S1] = o.size1 ?? o.size;
    d[i + G.R0] = o.c0[0]; d[i + G.G0] = o.c0[1]; d[i + G.B0] = o.c0[2];
    d[i + G.R1] = c1[0]; d[i + G.G1] = c1[1]; d[i + G.B1] = c1[2];
    d[i + G.ROT] = o.rot ?? 0; d[i + G.SPIN] = o.spin ?? 0;
    d[i + G.GAIN] = o.gain ?? 1;
    d[i + G.FADEIN] = o.fadeIn ?? 0;
    d[i + G.FADEPOW] = o.fadePow ?? 1.5;
    d[i + G.HOLD] = Math.min(0.99, o.hold ?? 0);
  }

  update(dt: number) {
    const d = this.d;
    const m = this.mesh.instanceMatrix.array as Float32Array;
    const ca = this.mesh.instanceColor!.array as Float32Array;
    let i = 0;
    while (i < this.n) {
      const o = i * GS;
      const age = d[o + G.AGE] + dt;
      const life = d[o + G.LIFE];
      if (age >= life) {
        const last = --this.n;
        if (i !== last) d.copyWithin(o, last * GS, last * GS + GS);
        continue;
      }
      d[o + G.AGE] = age;
      const t = age / life;
      const k = 1 - (1 - t) * (1 - t);
      const sz = d[o + G.S0] + (d[o + G.S1] - d[o + G.S0]) * k;
      const a = d[o + G.ROT] + d[o + G.SPIN] * age;
      const c = Math.cos(a) * sz;
      const s = Math.sin(a) * sz;
      const q = i * 16;
      m[q] = c; m[q + 1] = 0; m[q + 2] = -s; m[q + 3] = 0;
      m[q + 4] = 0; m[q + 5] = 1; m[q + 6] = 0; m[q + 7] = 0;
      m[q + 8] = s; m[q + 9] = 0; m[q + 10] = c; m[q + 11] = 0;
      m[q + 12] = d[o + G.X]; m[q + 13] = d[o + G.Y]; m[q + 14] = d[o + G.Z]; m[q + 15] = 1;

      const f = fadeOf(t, age, d[o + G.FADEIN], d[o + G.FADEPOW], d[o + G.HOLD]) * d[o + G.GAIN];
      ca[i * 3] = (d[o + G.R0] + (d[o + G.R1] - d[o + G.R0]) * t) * f;
      ca[i * 3 + 1] = (d[o + G.G0] + (d[o + G.G1] - d[o + G.G0]) * t) * f;
      ca[i * 3 + 2] = (d[o + G.B0] + (d[o + G.B1] - d[o + G.B0]) * t) * f;
      i++;
    }
    this.mesh.count = this.n;
    this.mesh.instanceMatrix.needsUpdate = true;
    this.mesh.instanceColor!.needsUpdate = true;
  }

  clear() { this.n = 0; this.mesh.count = 0; }

  dispose() {
    this.mesh.geometry.dispose();
    (this.mesh.material as THREE.Material).dispose();
    this.mesh.dispose();
  }
}

// ---------------------------------------------------------------------------
// FX facade
// ---------------------------------------------------------------------------

interface Trail { x: number; y: number; z: number; acc: number }

const PROJ_Y: Record<string, number> = { bomb: 0.5, bullet: 0.45, frost: 0.55 };
const TRAIL_STEP: Record<string, number> = { bomb: 0.1, bullet: 0.08, frost: 0.1 };

export class FX {
  readonly meshes: THREE.InstancedMesh[];
  private glow: BillboardPool;
  private smoke: BillboardPool;
  private rings: GroundPool;
  private frost: GroundPool;
  private decals: GroundPool;
  private trails = new Map<number, Trail>();
  private lastDt = 1 / 60;

  constructor() {
    this.decals = new GroundPool(48, decalTexture(), THREE.SubtractiveBlending, 1);
    this.smoke = new BillboardPool(512, puffTexture(), THREE.SubtractiveBlending, 2);
    this.rings = new GroundPool(64, ringTexture(), THREE.AdditiveBlending, 3);
    this.frost = new GroundPool(32, frostTexture(), THREE.AdditiveBlending, 3);
    this.glow = new BillboardPool(2048, glowTexture(), THREE.AdditiveBlending, 4);
    this.meshes = [this.decals.mesh, this.smoke.mesh, this.rings.mesh, this.frost.mesh, this.glow.mesh];
  }

  /** Public emit hooks for ambient effects (campfire smoke, embers, tower smoke). */
  emitGlow(o: SpriteOpts) {
    this.glow.emit(o);
  }
  emitSmoke(o: SpriteOpts) {
    this.smoke.emit(o);
  }

  /** Call once per frame, before render. */
  update(dt: number, camera: THREE.Camera) {
    this.lastDt = Math.max(1e-3, dt);
    camera.updateMatrixWorld();
    const e = camera.matrixWorld.elements;
    this.glow.update(dt, e);
    this.smoke.update(dt, e);
    this.rings.update(dt);
    this.frost.update(dt);
    this.decals.update(dt);
  }

  // --- legacy-compatible helpers (same signatures as ParticleManager/RingFX) ---

  burst(x: number, y: number, z: number, speed: number, life: number, r: number, g: number, b: number, count = 10, size = 1) {
    for (let i = 0; i < count; i++) {
      const a = rnd(0, TAU);
      const up = rnd(0.4, 1);
      const sp = speed * rnd(0.5, 1);
      this.glow.emit({
        x, y, z, vx: Math.cos(a) * sp, vy: up * sp, vz: Math.sin(a) * sp,
        life: life * rnd(0.6, 1), size: 0.16 * size * rnd(0.75, 1.25), size1: 0.03 * size,
        c0: [r, g, b], c1: [r * 0.3, g * 0.3, b * 0.3],
        drag: 1.2, gravity: -6, stretch: 0.5, fadePow: 1.5,
      });
    }
  }

  spawn(x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, r: number, g: number, b: number, size = 1) {
    this.glow.emit({
      x, y, z, vx, vy, vz, life, size: 0.16 * size, size1: 0.03 * size,
      c0: [r, g, b], c1: [r * 0.6, g * 0.5, b * 0.4], fadePow: 1,
    });
  }

  ring(x: number, y: number, z: number, maxR: number, life: number, r: number, g: number, b: number) {
    this.rings.emit({ x, y, z, life, size: maxR * 0.15, size1: maxR, c0: [r, g, b], fadePow: 1.5, fadeIn: 0.02 });
  }

  // --- projectiles ----------------------------------------------------------

  /** Call every frame for each live projectile (halo + trail). */
  projectile(visual: string, id: number, x: number, z: number, yOverride?: number) {
    const y = yOverride ?? PROJ_Y[visual] ?? 0.45;
    const g = this.glow;
    const life = this.lastDt * 1.6; // lives exactly one rendered frame
    switch (visual) {
      case "bomb": g.emit({ x, y: y + 0.1, z, life, size: 0.34, c0: [1, 0.55, 0.15], gain: 0.8, fadePow: 0 }); break;
      case "frost": g.emit({ x, y, z, life, size: 0.5, c0: [0.5, 0.85, 1], gain: 0.7, fadePow: 0 }); break;
      case "bullet":
        g.emit({ x, y, z, life, size: 0.42, c0: [1, 0.35, 0.12], gain: 1.0, fadePow: 0 });
        g.emit({ x, y, z, life, size: 0.22, c0: HOT, gain: 1.1, fadePow: 0 });
        break;
    }

    let t = this.trails.get(id);
    if (!t) { t = { x, y, z, acc: 0 }; this.trails.set(id, t); return; }
    const dx = x - t.x, dz = z - t.z;
    const dist = Math.hypot(dx, dz);
    const step = TRAIL_STEP[visual] ?? 0.16;
    if (dist > 1e-4) {
      let dd = step - t.acc;
      let n = 0;
      while (dd <= dist && n < 8) {
        const f = dd / dist;
        this.trailPuff(visual, t.x + dx * f, y, t.z + dz * f);
        dd += step;
        n++;
      }
      t.acc = (t.acc + dist) % step;
    }
    t.x = x; t.z = z;
  }

  private trailPuff(visual: string, x: number, y: number, z: number) {
    switch (visual) {
      case "bomb":
        this.glow.emit({
          x, y: y + rnd(-0.02, 0.06), z, vx: rnd(-0.3, 0.3), vy: rnd(0.2, 0.7), vz: rnd(-0.3, 0.3),
          life: rnd(0.25, 0.45), size: 0.12, size1: 0.02, c0: EMBER0, c1: EMBER1, gravity: -2, drag: 1,
        });
        if (Math.random() < 0.5) {
          this.smoke.emit({
            x, y, z, vy: 0.4, life: 0.5, size: 0.12, size1: 0.36, c0: [0.3, 0.3, 0.33], gain: 0.6, fadePow: 1,
            rot: rnd(0, TAU), spin: rnd(-1, 1),
          });
        }
        break;
      case "frost":
        this.glow.emit({
          x, y, z, vx: rnd(-0.25, 0.25), vy: rnd(0, 0.3), vz: rnd(-0.25, 0.25),
          life: rnd(0.35, 0.55), size: 0.08, size1: 0.01, c0: [0.9, 1, 1], c1: ICE1, drag: 1,
        });
        break;
      case "bullet":
        this.glow.emit({
          x, y, z, life: 0.16, size: 0.24, size1: 0.04,
          c0: [1, 0.28, 0.08], c1: [0.85, 0.08, 0.02], gain: 0.95, fadePow: 1.2,
        });
        this.glow.emit({
          x, y, z, life: 0.12, size: 0.11, size1: 0.02,
          c0: HOT, c1: SPARK0, gain: 1.0, fadePow: 1.3,
        });
        break;
      default:
        this.smoke.emit({
          x, y, z, life: 0.35, size: 0.1, size1: 0.28, c0: [0.3, 0.3, 0.32], gain: 0.5, fadePow: 1,
          rot: rnd(0, TAU),
        });
    }
  }

  /** Drop trail state of projectiles that no longer exist. */
  syncProjectiles(active: Set<number>) {
    for (const id of this.trails.keys()) if (!active.has(id)) this.trails.delete(id);
  }

  // --- impacts -------------------------------------------------------------

  impact(visual: string, x: number, z: number, radius = 0) {
    switch (visual) {
      case "bomb": return this.explosion(x, z, Math.max(1, radius));
      case "frost": return this.frostNova(x, z);
      case "bullet": return this.bulletHit(x, z);
      default: return this.cannonHit(x, z, radius > 0 ? radius : 0.8);
    }
  }

  /** Bomber AOE: flash, rolling fireball, embers, soot smoke, shockwave, scorch. */
  explosion(x: number, z: number, R: number) {
    const g = this.glow;
    g.emit({ x, y: 0.45, z, life: 0.16, size: R * 1.4, size1: R * 2.3, c0: HOT, c1: [1, 0.55, 0.15], fadePow: 1.6 });
    g.emit({ x, y: 0.4, z, life: 0.1, size: R * 0.8, size1: R * 1.2, c0: WHITE, fadePow: 1 });
    for (let i = 0; i < 9; i++) {
      const a = rnd(0, TAU), off = rnd(0, R * 0.3), sp = rnd(0.4, 1.6);
      g.emit({
        x: x + Math.cos(a) * off, y: rnd(0.2, 0.45), z: z + Math.sin(a) * off,
        vx: Math.cos(a) * sp, vy: rnd(0.8, 2.2), vz: Math.sin(a) * sp,
        life: rnd(0.45, 0.8), size: rnd(0.35, 0.5), size1: rnd(0.8, 1.2) * R * 0.6,
        c0: FIRE0, c1: FIRE1, drag: 2.6, gravity: 1.4, rot: rnd(0, TAU), spin: rnd(-2, 2), gain: 0.85, fadePow: 1.5,
      });
    }
    for (let i = 0; i < 16; i++) {
      const a = rnd(0, TAU), sp = rnd(3, 6.5);
      g.emit({
        x, y: 0.4, z, vx: Math.cos(a) * sp, vy: rnd(1.5, 4.5), vz: Math.sin(a) * sp,
        life: rnd(0.5, 0.95), size: 0.12, size1: 0.04, c0: EMBER0, c1: EMBER1,
        drag: 1, gravity: -7, stretch: 0.7, fadePow: 1.3,
      });
    }
    for (let i = 0; i < 6; i++) {
      const a = rnd(0, TAU), off = rnd(0, R * 0.4), sp = rnd(0.2, 0.7);
      this.smoke.emit({
        x: x + Math.cos(a) * off, y: 0.3, z: z + Math.sin(a) * off,
        vx: Math.cos(a) * sp, vy: rnd(0.5, 1.1), vz: Math.sin(a) * sp,
        life: rnd(1, 1.6), size: 0.5, size1: rnd(1.1, 1.7) * R * 0.8, c0: SMOKE0, c1: SMOKE1,
        drag: 1.4, gain: 0.75, fadeIn: 0.15, fadePow: 1.2, rot: rnd(0, TAU), spin: rnd(-0.8, 0.8),
      });
    }
    this.ring(x, 0.09, z, R * 0.95, 0.42, 1, 0.62, 0.25);
    this.ring(x, 0.1, z, R * 0.55, 0.26, 1, 0.9, 0.6);
    this.decals.emit({
      x, y: 0.04, z, life: 4.5, size: R * 0.85, size1: R * 0.95, c0: SOOT,
      rot: rnd(0, TAU), fadeIn: 0.04, fadePow: 1, hold: 0.45,
    });
  }

  /** Frost nova: icy flash, shards, drifting sparkles, mist, crystal ground patch. */
  frostNova(x: number, z: number, R = 1.2) {
    const g = this.glow;
    g.emit({ x, y: 0.45, z, life: 0.16, size: R * 1.1, size1: R * 1.5, c0: ICE0, c1: [0.3, 0.7, 1], fadePow: 1.6 });
    for (let i = 0; i < 14; i++) {
      const a = rnd(0, TAU), sp = rnd(2.5, 4.5);
      g.emit({
        x, y: 0.4, z, vx: Math.cos(a) * sp, vy: rnd(0.6, 2.5), vz: Math.sin(a) * sp,
        life: rnd(0.45, 0.8), size: 0.12, size1: 0.04, c0: ICE0, c1: ICE1,
        drag: 1.3, gravity: -4, stretch: 0.7, fadePow: 1.3,
      });
    }
    for (let i = 0; i < 10; i++) {
      const a = rnd(0, TAU), d = rnd(0, R * 0.9);
      g.emit({
        x: x + Math.cos(a) * d, y: rnd(0.1, 0.4), z: z + Math.sin(a) * d,
        vx: rnd(-0.1, 0.1), vy: rnd(0.2, 0.6), vz: rnd(-0.1, 0.1),
        life: rnd(0.7, 1.2), size: 0.1, size1: 0.02, c0: [0.9, 1, 1], c1: ICE1, drag: 0.5, fadeIn: 0.05, fadePow: 1,
      });
    }
    for (let i = 0; i < 5; i++) {
      const a = rnd(0, TAU), d = rnd(0, R * 0.5);
      g.emit({
        x: x + Math.cos(a) * d, y: 0.25, z: z + Math.sin(a) * d, vy: 0.3,
        life: 0.8, size: 0.5, size1: 1.1, c0: MIST, gain: 0.35, drag: 1.5, rot: rnd(0, TAU), spin: rnd(-0.5, 0.5), fadeIn: 0.05,
      });
    }
    this.frost.emit({
      x, y: 0.07, z, life: 1.3, size: 0.35, size1: R * 1.7, c0: ICE0, c1: ICE1,
      rot: rnd(0, TAU), spin: 0.5, fadeIn: 0.03, fadePow: 1.4, hold: 0.15,
    });
    this.ring(x, 0.09, z, R, 0.38, 0.5, 0.9, 1);
    this.ring(x, 0.1, z, R * 0.45, 0.2, 0.8, 0.97, 1);
  }

  /** Continuous icy shimmer around enemies affected by Frost slow.
   *  `intensity` (FrostPlan v2 Step 8) scales the emit rates with the
   *  freeze meter — default 1 keeps the old on/off look for other callers. */
  frostAura(x: number, z: number, dt: number, intensity = 1) {
    if (Math.random() < dt * 7 * intensity) {
      const a = rnd(0, TAU), d = rnd(0.08, 0.36);
      this.glow.emit({
        x: x + Math.cos(a) * d, y: rnd(0.12, 0.55), z: z + Math.sin(a) * d,
        vx: rnd(-0.08, 0.08), vy: rnd(0.25, 0.55), vz: rnd(-0.08, 0.08),
        life: rnd(0.45, 0.75), size: 0.11, size1: 0.02,
        c0: ICE0, c1: ICE1, gain: 0.85, fadeIn: 0.06, fadePow: 1.2,
      });
    }
    if (Math.random() < dt * 2.2 * intensity) {
      this.frost.emit({
        x, y: 0.06, z, life: 0.55, size: 0.42, size1: 0.56,
        c0: ICE0, c1: ICE1, rot: rnd(0, TAU), spin: 0.4, gain: 0.55, fadeIn: 0.05, fadePow: 1.3,
      });
    }
  }

  /** Sniper hit: crisp flash, fast sparks, tiny ring, wisp of smoke. */
  bulletHit(x: number, z: number) {
    const g = this.glow;
    g.emit({ x, y: 0.45, z, life: 0.09, size: 0.5, size1: 0.85, c0: [1, 0.97, 0.8], c1: [1, 0.7, 0.3], fadePow: 1.5 });
    for (let i = 0; i < 7; i++) {
      const a = rnd(0, TAU), sp = rnd(3, 6.5);
      g.emit({
        x, y: 0.45, z, vx: Math.cos(a) * sp, vy: rnd(0.5, 3), vz: Math.sin(a) * sp,
        life: rnd(0.14, 0.28), size: 0.1, size1: 0.03, c0: SPARK0, c1: SPARK1,
        drag: 1, gravity: -7, stretch: 0.8, fadePow: 1,
      });
    }
    this.ring(x, 0.09, z, 0.38, 0.16, 1, 0.85, 0.5);
    this.smoke.emit({
      x, y: 0.4, z, vy: 0.5, life: 0.45, size: 0.15, size1: 0.38, c0: [0.35, 0.35, 0.38], gain: 0.6,
      fadePow: 1, rot: rnd(0, TAU),
    });
  }

  /** Cannon shell: thump with dust, sparks, ring and a cracked crater. */
  cannonHit(x: number, z: number, R: number) {
    const g = this.glow;
    g.emit({ x, y: 0.35, z, life: 0.12, size: R * 1.1, size1: R * 1.5, c0: [1, 0.85, 0.55], c1: [1, 0.55, 0.2], fadePow: 1.5 });
    for (let i = 0; i < 6; i++) {
      const a = rnd(0, TAU), sp = rnd(0.8, 1.8);
      g.emit({
        x, y: 0.2, z, vx: Math.cos(a) * sp, vy: rnd(0.2, 0.6), vz: Math.sin(a) * sp,
        life: rnd(0.45, 0.7), size: 0.3, size1: 0.7, c0: DUST, c1: mulc(DUST, 0.5),
        drag: 2.5, gain: 0.35, fadePow: 1.2, rot: rnd(0, TAU), spin: rnd(-1, 1),
      });
    }
    for (let i = 0; i < 8; i++) {
      const a = rnd(0, TAU), sp = rnd(2.5, 5);
      g.emit({
        x, y: 0.3, z, vx: Math.cos(a) * sp, vy: rnd(1, 3.5), vz: Math.sin(a) * sp,
        life: rnd(0.22, 0.4), size: 0.1, size1: 0.03, c0: SPARK0, c1: SPARK1,
        drag: 1, gravity: -9, stretch: 0.7, fadePow: 1,
      });
    }
    this.ring(x, 0.08, z, R * 1.05, 0.28, 0.95, 0.8, 0.55);
    this.decals.emit({
      x, y: 0.04, z, life: 3, size: R * 0.7, size1: R * 0.75, c0: [0.6, 0.6, 0.62],
      rot: rnd(0, TAU), fadeIn: 0.03, fadePow: 1, hold: 0.4,
    });
  }

  /** Enemy death: colored flash + chunks + soul puff + small ring. `scale` for bosses. */
  enemyDeath(x: number, z: number, r: number, g: number, b: number, scale = 1) {
    const col: Col = [Math.min(1, r * 1.4 + 0.15), Math.min(1, g * 1.4 + 0.15), Math.min(1, b * 1.4 + 0.15)];
    const gl = this.glow;
    gl.emit({ x, y: 0.35 * scale, z, life: 0.12, size: 0.8 * scale, size1: 1.3 * scale, c0: mixc(WHITE, col, 0.4), c1: col, fadePow: 1.5 });
    const chunks = Math.round(10 + 6 * (scale - 1));
    for (let i = 0; i < chunks; i++) {
      const a = rnd(0, TAU), sp = rnd(1.6, 3.4) * Math.sqrt(scale);
      gl.emit({
        x, y: 0.3 * scale, z, vx: Math.cos(a) * sp, vy: rnd(0.8, 3) * Math.sqrt(scale), vz: Math.sin(a) * sp,
        life: rnd(0.35, 0.6), size: rnd(0.14, 0.2) * scale, size1: 0.02, c0: col, c1: mulc(col, 0.25),
        drag: 1.4, gravity: -7, stretch: 0.5, fadePow: 1.3,
      });
    }
    for (let i = 0; i < 6; i++) {
      const a = rnd(0, TAU), sp = rnd(3, 5.5);
      gl.emit({
        x, y: 0.35 * scale, z, vx: Math.cos(a) * sp, vy: rnd(1, 3), vz: Math.sin(a) * sp,
        life: rnd(0.2, 0.35), size: 0.1, size1: 0.03, c0: HOT, c1: col, drag: 1, gravity: -7, stretch: 0.8,
      });
    }
    gl.emit({
      x, y: 0.4 * scale, z, vy: 1, life: 0.5, size: 0.4 * scale, size1: 0.9 * scale,
      c0: mulc(col, 0.8), c1: mulc(col, 0.2), gain: 0.5, drag: 2, fadePow: 1.5,
    });
    this.ring(x, 0.08, z, 0.55 * scale, 0.3, col[0] * 0.9, col[1] * 0.9, col[2] * 0.9);
    for (let i = 0; i < 2; i++) {
      this.smoke.emit({
        x, y: 0.3, z, vy: rnd(0.4, 0.8), life: 0.7, size: 0.3 * scale, size1: 0.7 * scale,
        c0: [0.35, 0.35, 0.4], gain: 0.5, drag: 1, fadeIn: 0.05, fadePow: 1, rot: rnd(0, TAU),
      });
    }
  }

  clear() {
    this.glow.clear(); this.smoke.clear(); this.rings.clear(); this.frost.clear(); this.decals.clear();
    this.trails.clear();
  }

  dispose() {
    this.glow.dispose(); this.smoke.dispose(); this.rings.dispose(); this.frost.dispose(); this.decals.dispose();
  }
}