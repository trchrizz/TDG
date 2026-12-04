import * as THREE from "three";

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
    const m = this.mesh.instanceMatrix.array as Float32Array;
    const o = slot * 16;
    m[o + 0] = 0;
    m[o + 5] = 0;
    m[o + 10] = 0;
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
    life: number, r: number, g: number, b: number
  ) {
    if (this.particles.length >= this.maxInstances) return;
    this.particles.push({ x, y, z, vx, vy, vz, life, maxLife: life, r, g, b });
  }

  // Burst of N particles radiating outward in a hemisphere.
  burst(
    x: number, y: number, z: number,
    speed: number, life: number, r: number, g: number, b: number
  ) {
    for (let i = 0; i < 10; i++) {
      const a = Math.random() * Math.PI * 2;
      const up = 0.4 + Math.random() * 0.6;
      const sp = speed * (0.5 + Math.random() * 0.5);
      this.spawn(
        x, y, z,
        Math.cos(a) * sp, up * sp, Math.sin(a) * sp,
        life * (0.6 + Math.random() * 0.4), r, g, b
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
      const s = Math.max(0.001, t);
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