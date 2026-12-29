import * as THREE from "three";
import type { SpriteOpts } from "./vfx.ts";
import { colorizeGeometry } from "./mountains.ts";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// ---------------------------------------------------------------------------
// Ambient life: wind, swaying vegetation, birds that fly *through* the scene,
// and smoke / embers from campfires and the beacon tower.
//
// Everything is CPU-driven (instance matrices, sprite emission), so it runs
// unchanged on WebGL2 and on WebGPURenderer later: no custom shaders.
// ---------------------------------------------------------------------------

const TAU = Math.PI * 2;
const rnd = (a: number, b: number) => a + Math.random() * (b - a);

// --- Wind ----------------------------------------------------------------------

class WindField {
  dirX = 0.8; // unit vector the wind blows toward (world x/z)
  dirZ = 0.6;
  time = 0;

  update(time: number) {
    this.time = time;
    const a = 0.55 + 0.4 * Math.sin(time * 0.05) + 0.15 * Math.sin(time * 0.13);
    this.dirX = Math.cos(a);
    this.dirZ = Math.sin(a);
  }

  /** ~0.2 .. 1.4: steady breeze plus gusts that travel across the map. */
  strengthAt(x: number, z: number): number {
    const t = this.time;
    const along = x * this.dirX + z * this.dirZ;
    const gust = Math.max(0, Math.sin(along * 0.22 - t * 1.25));
    const breeze = 0.5 + 0.25 * Math.sin(t * 0.37 + along * 0.05);
    return breeze + 0.65 * gust * gust;
  }
}

export const wind = new WindField();

// --- Instanced vegetation that bends in the wind --------------------------------

// Every instance is a yaw + uniform scale + a shear along the wind: the base
// stays planted, the tip leans downwind. `slices` > 1 updates only every n-th
// instance per frame (fine for grass: it moves slowly).
export class SwayInstances {
  readonly mesh: THREE.InstancedMesh;
  private d: Float32Array; // x, y, z, yaw, scale, phase
  private n = 0;
  private frame = 0;

  constructor(geo: THREE.BufferGeometry, mat: THREE.Material, private cap: number, private amp: number, private slices = 1) {
    this.mesh = new THREE.InstancedMesh(geo, mat, Math.max(1, cap));
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(Math.max(1, cap) * 3), 3);
    this.mesh.count = 0;
    this.mesh.frustumCulled = false;
    this.d = new Float32Array(Math.max(1, cap) * 6);
  }

  get count() { return this.n; }

  add(x: number, y: number, z: number, yaw: number, scale: number, color: THREE.Color) {
    if (this.n >= this.cap) return;
    const o = this.n * 6;
    this.d[o] = x; this.d[o + 1] = y; this.d[o + 2] = z;
    this.d[o + 3] = yaw; this.d[o + 4] = scale; this.d[o + 5] = Math.random() * TAU;
    const ca = this.mesh.instanceColor!.array as Float32Array;
    ca[this.n * 3] = color.r; ca[this.n * 3 + 1] = color.g; ca[this.n * 3 + 2] = color.b;
    this.n++;
  }

  finalize() {
    this.mesh.count = this.n;
    for (let i = 0; i < this.n; i++) this.write(i);
    this.mesh.instanceMatrix.needsUpdate = true;
    this.mesh.instanceColor!.needsUpdate = true;
  }

  update() {
    if (this.n === 0) return;
    const s = this.slices;
    const f = this.frame++ % s;
    for (let i = f; i < this.n; i += s) this.write(i);
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  private write(i: number) {
    const o = i * 6;
    const d = this.d;
    const x = d[o], y = d[o + 1], z = d[o + 2], yaw = d[o + 3], sc = d[o + 4], ph = d[o + 5];
    const g = wind.strengthAt(x, z) * this.amp * (0.85 + 0.3 * Math.sin(wind.time * 2.3 + ph));
    const shx = wind.dirX * g * sc;
    const shz = wind.dirZ * g * sc;
    const c = Math.cos(yaw) * sc;
    const s = Math.sin(yaw) * sc;
    const m = this.mesh.instanceMatrix.array as Float32Array;
    const q = i * 16;
    m[q] = c; m[q + 1] = 0; m[q + 2] = -s; m[q + 3] = 0;
    m[q + 4] = shx; m[q + 5] = sc; m[q + 6] = shz; m[q + 7] = 0;
    m[q + 8] = s; m[q + 9] = 0; m[q + 10] = c; m[q + 11] = 0;
    m[q + 12] = x; m[q + 13] = y; m[q + 14] = z; m[q + 15] = 1;
  }

  dispose() {
    this.mesh.geometry.dispose();
    (this.mesh.material as THREE.Material).dispose();
    this.mesh.dispose();
  }
}

// --- Birds -------------------------------------------------------------------------

function birdBodyGeometry(): THREE.BufferGeometry {
  const body = new THREE.ConeGeometry(0.04, 0.24, 5);
  body.rotateX(Math.PI / 2); // tip points +Z
  const white = new THREE.Color(0xf4f5f7);
  const back = new THREE.Color(0x9aa1ad);
  const bodyC = colorizeGeometry(body, (_x, y) => (y > 0.01 ? back : white));
  const tail = new THREE.BufferGeometry();
  tail.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, -0.1, -0.05, 0, -0.23, 0.05, 0, -0.23], 3));
  tail.setAttribute("normal", new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0], 3));
  tail.setAttribute("color", new THREE.Float32BufferAttribute([0.9, 0.9, 0.92, 0.35, 0.37, 0.42, 0.35, 0.37, 0.42], 3));
  return mergeGeometries([bodyC, tail], false)!;
}

function birdWingGeometry(side: 1 | -1): THREE.BufferGeometry {
  // quad A(front root) D(front tip) C(tip) B(rear root), swept back
  const A = [0, 0, 0.07], D = [side * 0.17, 0, 0.05], C = [side * 0.31, 0, -0.13], B = [0, 0, -0.09];
  const pos = [...A, ...D, ...C, ...A, ...C, ...B];
  const col = [
    0.95, 0.96, 0.97, 0.7, 0.72, 0.76, 0.2, 0.22, 0.27,
    0.95, 0.96, 0.97, 0.2, 0.22, 0.27, 0.92, 0.93, 0.95,
  ];
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(new Array(18).fill(0).map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  return g;
}

interface Flock {
  orb?: { a: number; r: number; rt: number; alt: number; altT: number; w: number };
  active: boolean;
  delay: number;
  far: boolean; // far flocks are bigger, higher, faster and more numerous
  slot: number; // first bird slot
  n: number; // birds in this flock
  size: number;
  alt: number;
  speed: number;
  dirX: number; dirZ: number;
  x: number; z: number;
  travelled: number; total: number;
  seed: number;
  offs: Float32Array; // per bird: back, lateral, vertical
  phase: Float32Array;
  hz: Float32Array;
}

export class Birds {
  // victory: flocks circle above a point instead of flying through
  private circle: { x: number; z: number } | null = null;

  setCelebrate(on: boolean, x = 0, z = 0) {
    this.circle = on ? { x, z } : null;
  }

  private orbit(f: Flock, dt: number) {
    const c = this.circle!;
    if (!f.orb) {
      if (!f.active) this.spawn(f); // sets up the formation, far away: it spirals in from there
      const dx = f.x - c.x;
      const dz = f.z - c.z;
      f.orb = {
        a: Math.atan2(dz, dx),
        r: Math.hypot(dx, dz),
        rt: f.far ? rnd(6.5, 9) : rnd(2.8, 4.4),
        alt: f.alt,
        altT: f.far ? rnd(8, 11) : rnd(3.8, 5.6),
        w: (f.far ? 0.32 : 0.62) * (Math.random() < 0.5 ? -1 : 1),
      };
    }
    const o = f.orb;
    const k = Math.min(1, dt * 0.7);
    o.r += (o.rt - o.r) * k;
    o.alt += (o.altT - o.alt) * k;
    o.a += o.w * dt;
    const sgn = Math.sign(o.w);
    f.x = c.x + Math.cos(o.a) * o.r;
    f.z = c.z + Math.sin(o.a) * o.r;
    f.dirX = -Math.sin(o.a) * sgn;
    f.dirZ = Math.cos(o.a) * sgn;
    f.alt = o.alt;
    f.travelled = 0; // after the party it flies off along its tangent
  }

  readonly meshes: THREE.InstancedMesh[];
  private bodies: THREE.InstancedMesh;
  private wings: THREE.InstancedMesh;
  private wingsL: THREE.InstancedMesh;
  private flocks: Flock[] = [];
  private center: THREE.Vector3;
  private body = new THREE.Matrix4();
  private tmp = new THREE.Matrix4();
  private wingM = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private e = new THREE.Euler();
  private p = new THREE.Vector3();
  private sc = new THREE.Vector3();
  private zero = new THREE.Matrix4().makeScale(0, 0, 0);

  constructor(center: THREE.Vector3) {
    this.center = center.clone();
    // two near flocks flying over the board, one big high flock in the distance
    const defs: Array<{ far: boolean; n: number }> = [
      { far: false, n: 5 }, { far: false, n: 6 }, { far: true, n: 9 },
    ];
    let slot = 0;
    for (const d of defs) {
      this.flocks.push({
        active: false, delay: rnd(1, 6), far: d.far, slot, n: d.n,
        size: 1, alt: 6, speed: 5, dirX: 1, dirZ: 0, x: 0, z: 0, travelled: 0, total: 1, seed: Math.random() * 100,
        offs: new Float32Array(d.n * 3), phase: new Float32Array(d.n), hz: new Float32Array(d.n),
      });
      slot += d.n;
    }
    const total = slot;
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.85 });
    this.bodies = new THREE.InstancedMesh(birdBodyGeometry(), mat, total);
    // one mesh per wing so each can flap with its own matrix (right wing +a, left wing -a)
    this.wings = new THREE.InstancedMesh(birdWingGeometry(1), mat, total);
    this.wingsL = new THREE.InstancedMesh(birdWingGeometry(-1), mat, total);
    for (const m of [this.bodies, this.wings, this.wingsL]) {
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      m.count = total;
      m.frustumCulled = false;
      m.castShadow = false;
      m.receiveShadow = false;
      for (let i = 0; i < total; i++) {
        m.setMatrixAt(i, this.zero);
        const t = 0.78 + Math.random() * 0.22;
        m.setColorAt(i, new THREE.Color(t, t, t));
      }
    }
    this.meshes = [this.bodies, this.wings, this.wingsL];
  }
  private spawn(f: Flock) {
    const R = f.far ? 120 : 62;
    const ang = rnd(0, TAU);
    f.dirX = Math.cos(ang);
    f.dirZ = Math.sin(ang);
    const lateral = rnd(-(f.far ? 25 : 9), f.far ? 25 : 9);
    f.x = this.center.x - f.dirX * R - f.dirZ * lateral;
    f.z = this.center.z - f.dirZ * R + f.dirX * lateral;
    f.travelled = 0;
    f.total = R * 2;
    f.speed = f.far ? rnd(7, 10) : rnd(4.5, 6.5);
    f.alt = f.far ? rnd(14, 22) : rnd(5, 8.5);
    f.size = f.far ? 2.3 : 1;
    f.active = true;
    for (let k = 0; k < f.n; k++) {
      const row = Math.ceil(k / 2);
      const side = k === 0 ? 0 : k % 2 ? 1 : -1;
      f.offs[k * 3] = row * 0.9 * f.size + rnd(-0.2, 0.2); // trailing distance
      f.offs[k * 3 + 1] = side * row * 0.7 * f.size + rnd(-0.15, 0.15); // lateral spread: loose V
      f.offs[k * 3 + 2] = rnd(-0.25, 0.25) * f.size;
      f.phase[k] = rnd(0, TAU);
      f.hz[k] = f.far ? rnd(5, 7) : rnd(7, 10);
    }
  }

  update(time: number, dt: number) {
    for (const f of this.flocks) {
      if (this.circle) {
        this.orbit(f, dt);
      } else {
        f.orb = undefined;
        if (!f.active) {
          f.delay -= dt;
          if (f.delay <= 0) this.spawn(f);
          else continue;
        }
        f.x += f.dirX * f.speed * dt;
        f.z += f.dirZ * f.speed * dt;
        f.travelled += f.speed * dt;
        if (f.travelled > f.total) {
          f.active = false;
          f.delay = f.far ? rnd(8, 22) : rnd(5, 16);
          for (let k = 0; k < f.n; k++) this.hide(f.slot + k);
          continue;
        }
      }
      const px = -f.dirZ, pz = f.dirX; // perpendicular
      const yaw = Math.atan2(f.dirX, f.dirZ);
      const glide = Math.sin(time * 0.35 + f.seed) > 0.72 ? 0.12 : 1; // now and then they just soar
      for (let k = 0; k < f.n; k++) {
        const back = f.offs[k * 3], lat = f.offs[k * 3 + 1], vert = f.offs[k * 3 + 2];
        f.phase[k] += dt * TAU * f.hz[k] * (0.4 + 0.6 * glide);
        const bob = Math.sin(time * 1.1 + f.seed + k) * 0.18 * f.size;
        this.p.set(
          f.x - f.dirX * back + px * lat,
          f.alt + vert + bob + Math.sin(f.phase[k]) * 0.03 * f.size,
          f.z - f.dirZ * back + pz * lat
        );
        const roll = Math.sin(time * 0.7 + f.seed + k * 1.3) * 0.14;
        const pitch = Math.cos(time * 0.9 + f.seed + k) * 0.05 - Math.sin(f.phase[k]) * 0.03;
        this.e.set(pitch, yaw + Math.sin(time * 0.4 + k) * 0.04, roll, "YXZ");
        this.q.setFromEuler(this.e);
        this.sc.setScalar(f.size);
        this.body.compose(this.p, this.q, this.sc);
        const slot = f.slot + k;
        this.bodies.setMatrixAt(slot, this.body);
        const a = Math.sin(f.phase[k]) * 0.75 * (0.35 + 0.65 * glide);
        this.wingM.multiplyMatrices(this.body, this.tmp.makeRotationZ(a));
        this.wings.setMatrixAt(slot, this.wingM); // +X wing: tip up for +a
        this.wingM.multiplyMatrices(this.body, this.tmp.makeRotationZ(-a));
        this.wingsL.setMatrixAt(slot, this.wingM); // -X wing: tip up for -a
      }
    }
    for (const m of this.meshes) m.instanceMatrix.needsUpdate = true;
  }

  private hide(slot: number) {
    for (const m of this.meshes) m.setMatrixAt(slot, this.zero);
  }

  dispose() {
    for (const m of this.meshes) {
      m.geometry.dispose();
      m.dispose();
    }
    (this.bodies.material as THREE.Material).dispose();
  }
}

// --- Smoke / embers / campfires ---------------------------------------------------

export interface FxLike {
  emitGlow(o: SpriteOpts): void;
  emitSmoke(o: SpriteOpts): void;
}

export interface Campfire {
  x: number; y: number; z: number;
  flames: THREE.Mesh[];
  light: THREE.PointLight;
}

const EMBER0: readonly [number, number, number] = [1, 0.7, 0.2];
const EMBER1: readonly [number, number, number] = [0.6, 0.08, 0];

export class Ambient {
  /** victory: birds circle above (x, z) */
  setCelebrate(on: boolean, x: number, z: number) {
    this.birds.setCelebrate(on, x, z);
  }

  readonly group = new THREE.Group();
  private birds: Birds;
  private fx: FxLike | null = null;
  private camps: Array<Campfire & { acc: number; eacc: number }> = [];
  private tower: { x: number; y: number; z: number; acc: number; eacc: number } | null = null;
  private ratio = 1;
  private lastTime = -1;

  constructor(center: THREE.Vector3) {
    this.birds = new Birds(center);
    for (const m of this.birds.meshes) this.group.add(m);
  }

  attachFx(fx: FxLike) {
    this.fx = fx;
  }

  addCampfire(c: Campfire) {
    this.camps.push({ ...c, acc: 0, eacc: 0 });
  }

  /** world position of the flame at the top of the beacon tower */
  setTower(x: number, y: number, z: number) {
    this.tower = { x, y, z, acc: 0, eacc: 0 };
  }

  /** 1 = full lives ... 0 = flame out */
  setShrineRatio(r: number) {
    this.ratio = r;
  }

  update(time: number) {
    const dt = this.lastTime < 0 ? 0 : Math.min(0.1, Math.max(0, time - this.lastTime));
    this.lastTime = time;
    wind.update(time);
    this.birds.update(time, dt);

    // campfires: flickering flame, light, smoke, embers
    for (const c of this.camps) {
      const fl = 0.85 + 0.15 * Math.sin(time * 11 + c.x) + 0.08 * Math.sin(time * 23 + c.z);
      c.flames[0]?.scale.set(1, fl, 1);
      if (c.flames[1]) c.flames[1].scale.set(1, 2 - fl, 1);
      c.light.intensity = 1.3 + 0.5 * fl;
      if (!this.fx || dt <= 0) continue;
      const s = wind.strengthAt(c.x, c.z);
      c.acc += dt * 6;
      while (c.acc >= 1) {
        c.acc -= 1;
        this.fx.emitSmoke({
          x: c.x + rnd(-0.04, 0.04), y: c.y + 0.35, z: c.z + rnd(-0.04, 0.04),
          vx: wind.dirX * s * rnd(0.5, 0.9), vy: rnd(0.55, 0.85), vz: wind.dirZ * s * rnd(0.5, 0.9),
          life: rnd(2.2, 3.4), size: 0.22, size1: rnd(0.8, 1.2), c0: [0.5, 0.5, 0.52], c1: [0.3, 0.3, 0.33],
          drag: 0.35, gain: 0.55, fadeIn: 0.25, fadePow: 1.1, rot: rnd(0, TAU), spin: rnd(-0.4, 0.4),
        });
      }
      c.eacc += dt * 3;
      while (c.eacc >= 1) {
        c.eacc -= 1;
        this.fx.emitGlow({
          x: c.x + rnd(-0.06, 0.06), y: c.y + 0.3, z: c.z + rnd(-0.06, 0.06),
          vx: wind.dirX * s * 0.8 + rnd(-0.2, 0.2), vy: rnd(0.9, 1.5), vz: wind.dirZ * s * 0.8 + rnd(-0.2, 0.2),
          life: rnd(0.8, 1.5), size: 0.05, size1: 0.01, c0: EMBER0, c1: EMBER1, drag: 0.3, gravity: 0.2, fadePow: 1,
        });
      }
    }

    // beacon tower: bright embers + wisp while healthy, heavier dark smoke as it is damaged,
    // thick black smoke once the flame is out
    const t = this.tower;
    if (t && this.fx && dt > 0) {
      const r = this.ratio;
      const s = wind.strengthAt(t.x, t.z);
      const lit = r > 0;
      if (lit) {
        t.eacc += dt * (3 + 5 * r);
        while (t.eacc >= 1) {
          t.eacc -= 1;
          this.fx.emitGlow({
            x: t.x + rnd(-0.08, 0.08), y: t.y, z: t.z + rnd(-0.08, 0.08),
            vx: wind.dirX * s * rnd(0.6, 1.1), vy: rnd(0.7, 1.4), vz: wind.dirZ * s * rnd(0.6, 1.1),
            life: rnd(1.5, 2.6), size: 0.055, size1: 0.01, c0: EMBER0, c1: EMBER1, drag: 0.25, gravity: 0.15, fadePow: 1,
          });
        }
      }
      const smokeRate = lit ? 2 + (1 - r) * 9 : 9;
      t.acc += dt * smokeRate;
      while (t.acc >= 1) {
        t.acc -= 1;
        const dark = lit ? 0.25 + (1 - r) * 0.6 : 0.9;
        const c = 0.55 - dark * 0.25;
        this.fx.emitSmoke({
          x: t.x + rnd(-0.07, 0.07), y: t.y + 0.05, z: t.z + rnd(-0.07, 0.07),
          vx: wind.dirX * s * rnd(0.7, 1.2), vy: rnd(0.6, 1.0), vz: wind.dirZ * s * rnd(0.7, 1.2),
          life: lit ? rnd(2.2, 3.2) : rnd(3, 4.5), size: lit ? 0.14 : 0.2, size1: lit ? rnd(0.5, 0.8) : rnd(1.1, 1.7),
          c0: [c, c, c + 0.02], c1: [c * 0.55, c * 0.55, c * 0.6],
          drag: 0.3, gain: 0.3 + dark * 0.55, fadeIn: 0.3, fadePow: 1.1, rot: rnd(0, TAU), spin: rnd(-0.4, 0.4),
        });
      }
    }
  }

  dispose() {
    this.birds.dispose();
  }
}