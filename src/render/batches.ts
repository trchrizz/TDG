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

export function boxGeometry(s = 1) {
  return new THREE.BoxGeometry(s, s, s);
}

export function sphereGeometry(r = 0.35) {
  return new THREE.IcosahedronGeometry(r, 0);
}