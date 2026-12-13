import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export class InstancedManager {
  mesh: THREE.InstancedMesh;
  private indexById = new Map<number, number>();
  private freeList: number[] = [];

  constructor(
    public geometry: THREE.BufferGeometry,
    material: THREE.Material,
    public maxInstances: number
  ) {
    this.mesh = new THREE.InstancedMesh(geometry, material, maxInstances);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.count = 0;
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
  }

  get instanceCount() {
    return this.mesh.count;
  }

  upsert(
    id: number,
    position: { x: number; y: number; z?: number },
    color: THREE.Color,
    scale = 1
  ): number {
    let slot = this.indexById.get(id);
    if (slot === undefined) {
      slot = this.freeList.length ? this.freeList.pop()! : this.mesh.count;
      if (slot >= this.maxInstances) throw new Error("InstancedManager overflow");
      this.indexById.set(id, slot);
      this.mesh.count = Math.max(this.mesh.count, slot + 1);
    }

    const m = this.mesh.instanceMatrix.array as Float32Array;
    const o = slot * 16;
    m[o + 0] = scale; m[o + 1] = 0;     m[o + 2] = 0;     m[o + 3] = 0;
    m[o + 4] = 0;     m[o + 5] = scale; m[o + 6] = 0;     m[o + 7] = 0;
    m[o + 8] = 0;     m[o + 9] = 0;     m[o + 10] = scale; m[o + 11] = 0;
    m[o + 12] = position.x;
    m[o + 13] = position.y;
    m[o + 14] = position.z ?? 0;
    m[o + 15] = 1;
    this.mesh.instanceMatrix.needsUpdate = true;

    // setColorAt lazily allocates mesh.instanceColor on first call.
    this.mesh.setColorAt(slot, color);
    if (this.mesh.instanceColor) {
      this.mesh.instanceColor.needsUpdate = true;
    }
    return slot;
  }

  // Full 4x4 TRS placement (id, position, matrix, color). Used for instances
  // that need rotation, e.g. oriented tracer bolts. Scale is baked into `m`.
  place(
    id: number,
    _position: { x: number; y: number; z?: number },
    m: THREE.Matrix4,
    color: THREE.Color
  ): number {
    let slot = this.indexById.get(id);
    if (slot === undefined) {
      slot = this.freeList.length ? this.freeList.pop()! : this.mesh.count;
      if (slot >= this.maxInstances) throw new Error("InstancedManager overflow");
      this.indexById.set(id, slot);
      this.mesh.count = Math.max(this.mesh.count, slot + 1);
    }
    const arr = this.mesh.instanceMatrix.array as Float32Array;
    const o = slot * 16;
    const ma = m.elements;
    for (let i = 0; i < 16; i++) arr[o + i] = ma[i];
    this.mesh.instanceMatrix.needsUpdate = true;
    this.mesh.setColorAt(slot, color);
    if (this.mesh.instanceColor) {
      this.mesh.instanceColor.needsUpdate = true;
    }
    return slot;
  }

  remove(id: number) {
    const slot = this.indexById.get(id);
    if (slot === undefined) return;
    this.indexById.delete(id);
    this.freeList.push(slot);

    // Collapse freed slot to scale 0 so dead entities vanish immediately.
    // NOTE: zero the full 3x3 basis — zeroing only the diagonal leaves
    // off-diagonal rotation components behind, so rotated (billboarded)
    // instances would keep rendering as ghost quads.
    const m = this.mesh.instanceMatrix.array as Float32Array;
    const o = slot * 16;
    m[o + 0] = 0; m[o + 1] = 0; m[o + 2] = 0;
    m[o + 4] = 0; m[o + 5] = 0; m[o + 6] = 0;
    m[o + 8] = 0; m[o + 9] = 0; m[o + 10] = 0;
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  syncActive(activeIds: Set<number>) {
    for (const id of this.indexById.keys()) {
      if (!activeIds.has(id)) this.remove(id);
    }
  }

  clear() {
    this.indexById.clear();
    this.freeList = [];
    this.mesh.count = 0;
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  dispose() {
    this.geometry.dispose();
    (this.mesh.material as THREE.Material).dispose();
    this.mesh.dispose();
  }
}

// --- Particles -----------------------------------------------------------

export interface Particle {
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  life: number; maxLife: number;
  size: number;
  r: number; g: number; b: number;
}

// Pooled burst particles (1 draw call). Spawned on projectile impact /
// enemy death, integrated with gravity, scaled down to 0 as life expires.
export class ParticleManager {
  mesh: THREE.InstancedMesh;
  private particles: Particle[] = [];
  private readonly gravity = -6;
  private readonly damping = 0.9;
  private readonly tmpColor = new THREE.Color();

  constructor(
    public geometry: THREE.BufferGeometry,
    material: THREE.Material,
    public maxInstances: number
  ) {
    this.mesh = new THREE.InstancedMesh(geometry, material, maxInstances);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.count = 0;
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = false;
  }

  spawn(
    x: number, y: number, z: number,
    vx: number, vy: number, vz: number,
    life: number, r: number, g: number, b: number,
    size = 1
  ) {
    if (this.particles.length >= this.maxInstances) return;
    this.particles.push({ x, y, z, vx, vy, vz, life, maxLife: life, size, r, g, b });
  }

  // Burst of N particles radiating outward in a hemisphere.
  burst(
    x: number, y: number, z: number,
    speed: number, life: number, r: number, g: number, b: number,
    count = 10,
    size = 1
  ) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const up = 0.4 + Math.random() * 0.6;
      const sp = speed * (0.5 + Math.random() * 0.5);
      this.spawn(
        x, y, z,
        Math.cos(a) * sp, up * sp, Math.sin(a) * sp,
        life * (0.6 + Math.random() * 0.4), r, g, b,
        size * (0.75 + Math.random() * 0.5)
      );
    }
  }

  update(dt: number) {
    if (this.particles.length === 0) {
      this.mesh.count = 0;
      return;
    }

    const d = Math.pow(this.damping, dt * 60);
    const m = this.mesh.instanceMatrix.array as Float32Array;
    let write = 0;

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) continue;

      p.vy += this.gravity * dt;
      p.vx *= d;
      p.vy *= d;
      p.vz *= d;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;

      const t = p.life / p.maxLife;
      const s = Math.max(0.001, t) * p.size;
      const o = write * 16;
      m[o + 0] = s; m[o + 1] = 0; m[o + 2] = 0; m[o + 3] = 0;
      m[o + 4] = 0; m[o + 5] = s; m[o + 6] = 0; m[o + 7] = 0;
      m[o + 8] = 0; m[o + 9] = 0; m[o + 10] = s; m[o + 11] = 0;
      m[o + 12] = p.x;
      m[o + 13] = p.y;
      m[o + 14] = p.z;
      m[o + 15] = 1;

      this.mesh.setColorAt(write, this.tmpColor.setRGB(p.r * t, p.g * t, p.b * t));
      this.particles[write++] = p;
    }

    this.particles.length = write;
    this.mesh.count = write;
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.mesh.instanceColor) {
      this.mesh.instanceColor.needsUpdate = true;
    }
  }

  clear() {
    this.particles.length = 0;
    this.mesh.count = 0;
  }

  dispose() {
    this.geometry.dispose();
    (this.mesh.material as THREE.Material).dispose();
    this.mesh.dispose();
  }
}

export function boxGeometry(s = 1) {
  return new THREE.BoxGeometry(s, s, s);
}

export function sphereGeometry(r = 0.35) {
  return new THREE.IcosahedronGeometry(r, 0);
}

// Tapered bolt for tracer projectiles (sniper / frost), oriented along +Y.
export function tracerGeometry(len = 0.6) {
  return new THREE.CylinderGeometry(0.02, 0.07, len, 6);
}

// Thin sliver bullet for the sniper: longer, sleeker than a tracer bolt.
export function bulletGeometry(len = 0.5) {
  return new THREE.CylinderGeometry(0.012, 0.03, len, 5);
}

// --- Shockwave rings ----------------------------------------------------

interface Ring {
  x: number; y: number; z: number;
  life: number; maxLife: number;
  maxR: number;
  r: number; g: number; b: number;
}

// Pooled expanding shockwave rings (1 draw call). Additive blending means
// fading the instance color to black fades the ring out — no per-ring
// materials needed. Rings ease-out grow to maxR then vanish.
export class RingFX {
  mesh: THREE.InstancedMesh;
  private rings: Ring[] = [];
  private tmpColor = new THREE.Color();

  constructor(public maxInstances = 32) {
    // Thin band (7% of radius) so shockwaves read as crisp energy, not hoops.
    const geo = new THREE.RingGeometry(0.93, 1, 32);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.mesh = new THREE.InstancedMesh(geo, mat, maxInstances);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.count = 0;
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = false;
    this.mesh.receiveShadow = false;
  }

  spawn(x: number, y: number, z: number, maxR: number, life: number, r: number, g: number, b: number) {
    if (this.rings.length >= this.maxInstances) this.rings.shift();
    this.rings.push({ x, y, z, life, maxLife: life, maxR, r, g, b });
  }

  update(dt: number) {
    if (this.rings.length === 0) {
      this.mesh.count = 0;
      return;
    }
    const m = this.mesh.instanceMatrix.array as Float32Array;
    let write = 0;
    for (let i = 0; i < this.rings.length; i++) {
      const ring = this.rings[i];
      ring.life -= dt;
      if (ring.life <= 0) continue;

      const t = ring.life / ring.maxLife; // 1 -> 0
      const elapsed = 1 - t;
      // Ease-out growth: snaps open fast, settles at the edge.
      const rad = ring.maxR * (1 - (1 - elapsed) * (1 - elapsed));

      const o = write * 16;
      m[o + 0] = rad;  m[o + 1] = 0;    m[o + 2] = 0;    m[o + 3] = 0;
      m[o + 4] = 0;    m[o + 5] = 1;    m[o + 6] = 0;    m[o + 7] = 0;
      m[o + 8] = 0;    m[o + 9] = 0;    m[o + 10] = rad; m[o + 11] = 0;
      m[o + 12] = ring.x;
      m[o + 13] = ring.y;
      m[o + 14] = ring.z;
      m[o + 15] = 1;

      this.mesh.setColorAt(write, this.tmpColor.setRGB(ring.r * t, ring.g * t, ring.b * t));
      this.rings[write++] = ring;
    }
    this.rings.length = write;
    this.mesh.count = write;
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }

  clear() {
    this.rings.length = 0;
    this.mesh.count = 0;
  }

  dispose() {
    this.mesh.geometry.dispose();
    (this.mesh.material as THREE.Material).dispose();
    this.mesh.dispose();
  }
}

// Paint a flat vertex color onto a (non-indexed) geometry.
function paint(g: THREE.BufferGeometry, hex: number): THREE.BufferGeometry {
  const gg = g.toNonIndexed();
  const count = gg.attributes.position.count;
  const colors = new Float32Array(count * 3);
  const c = new THREE.Color(hex);
  for (let i = 0; i < count; i++) {
    colors[i * 3 + 0] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  gg.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return gg;
}

// Like paint(), but multiplies the color by `mul` so values > 1 are baked in.
// On an unlit material (MeshBasicMaterial) those HDR vertices read as glow —
// same trick the towers' "lit" layers use for gems/orbs/fuses.
function paintGlow(g: THREE.BufferGeometry, hex: number, mul: number): THREE.BufferGeometry {
  const gg = g.toNonIndexed();
  const count = gg.attributes.position.count;
  const colors = new Float32Array(count * 3);
  const c = new THREE.Color(hex).multiplyScalar(mul);
  for (let i = 0; i < count; i++) {
    colors[i * 3 + 0] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  gg.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return gg;
}

// Thrown burning log for the fire thrower (campfire "ember" projectile):
// a short charred cylinder along +Z with a dark binding ring near the tail,
// a glowing ember collar and a bright HDR tip at the front end. The instance
// is yaw-rotated toward the flight direction, so the tip always leads.
export function emberLogGeometry(): THREE.BufferGeometry {
  // Charred body: cylinder axis rotated from +Y to +Z, slightly tapered
  // toward the tip end.
  const body = new THREE.CylinderGeometry(0.024, 0.032, 0.26, 6);
  body.rotateX(Math.PI / 2);
  // Dark binding ring near the tail (torus hole already faces +Z, no
  // rotation needed). Ring radius sits just under the body radius there
  // (~0.0295 at z=-0.05) so the band bites into the log and protrudes.
  const band = new THREE.TorusGeometry(0.028, 0.008, 4, 8);
  band.translate(0, 0, -0.05);
  // Ember collar around the hot half of the log.
  const collar = new THREE.SphereGeometry(0.03, 6, 5);
  collar.scale(1, 1, 1.4);
  collar.translate(0, 0, 0.09);
  // Bright flame tip (cone apex points +Y -> rotated to +Z, i.e. forward).
  const tip = new THREE.ConeGeometry(0.024, 0.08, 5);
  tip.rotateX(Math.PI / 2);
  tip.translate(0, 0, 0.16);
  return mergeGeometries(
    [
      paint(body, 0x3a2616),
      paint(band, 0x1e130b),
      paintGlow(collar, 0xff7a1f, 1.8),
      paintGlow(tip, 0xffd75e, 2.4),
    ],
    false
  )!;
}

// Round black powder bomb: dark iron ball, grey fuse stub, ember spark tip.
// Vertex-colored so one material covers all three parts.
export function bombGeometry(): THREE.BufferGeometry {
  const body = new THREE.SphereGeometry(0.13, 10, 8);
  const band = new THREE.TorusGeometry(0.128, 0.018, 5, 12);
  band.rotateX(Math.PI / 2);
  const fuse = new THREE.CylinderGeometry(0.018, 0.026, 0.09, 5);
  fuse.translate(0, 0.16, 0);
  const spark = new THREE.SphereGeometry(0.032, 6, 4);
  spark.translate(0, 0.215, 0);
  return mergeGeometries(
    [paint(body, 0x2b2e35), paint(band, 0x4a4438), paint(fuse, 0x8a8f98), paint(spark, 0xffa640)],
    false
  )!;
}

// Jagged zig-zag lightning bolt along +Y for the frost tower. A random walk
// of thin tapered cylinder segments with lateral jitter reads as a frost
// crackle; deterministic so every reload looks the same.
export function frostBoltGeometry(len = 0.6, segments = 5): THREE.BufferGeometry {
  let seed = 777;
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

  // Walk from -len/2 to +len/2 with lateral jitter on X/Z.
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const jx = i === 0 || i === segments ? 0 : (rand() - 0.5) * 0.14;
    const jz = i === 0 || i === segments ? 0 : (rand() - 0.5) * 0.14;
    pts.push(new THREE.Vector3(jx, -len / 2 + t * len, jz));
  }

  const up = new THREE.Vector3(0, 1, 0);
  const parts: THREE.BufferGeometry[] = [];
  const mid = new THREE.Vector3();
  const dir = new THREE.Vector3();
  const q = new THREE.Quaternion();
  const one = new THREE.Vector3(1, 1, 1);
  const m = new THREE.Matrix4();
  for (let i = 0; i < segments; i++) {
    dir.subVectors(pts[i + 1], pts[i]);
    const segLen = dir.length();
    dir.normalize();
    // Taper slightly toward the tip (last segment).
    const r = i === segments - 1 ? 0.012 : 0.02;
    const g = new THREE.CylinderGeometry(r, r * 1.2, segLen, 4);
    q.setFromUnitVectors(up, dir);
    mid.addVectors(pts[i], pts[i + 1]).multiplyScalar(0.5);
    m.compose(mid, q, one);
    g.applyMatrix4(m);
    parts.push(g);
  }
  return mergeGeometries(parts, false)!;
}