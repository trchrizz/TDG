import * as THREE from "three";

// Generic instanced manager. Keeps a stable instance index per entity id so
// per-frame updates are just matrix + color writes — no Three.js object
// allocation inside the frame loop.

export class InstancedManager<T> {
  mesh: THREE.InstancedMesh;
  private indexById = new Map<number, number>();
  private freeList: number[] = [];
  private countByColor: Map<string, number> = new Map();

  constructor(
    public geometry: THREE.BufferGeometry,
    material: THREE.Material,
    public maxInstances: number
  ) {
    this.mesh = new THREE.InstancedMesh(geometry, material, maxInstances);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.count = 0;
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
  }

  get instanceCount() {
    return this.mesh.count;
  }

  add(id: number, position: { x: number; y: number; z?: number }, color: THREE.Color): number {
    let slot = this.indexById.get(id);
    if (slot === undefined) {
      slot = this.freeList.length ? this.freeList.pop()! : this.mesh.count;
      this.indexById.set(id, slot);
      if (slot >= this.mesh.maxCount) throw new Error("InstancedManager overflow");
      this.mesh.count = Math.max(this.mesh.count, slot + 1);
    }
    const m = this.mesh.matrixArray[slot];
    m[12] = position.x;
    m[13] = position.y;
    m[14] = position.z ?? 0;
    if (this.mesh.instanceColor) {
      this.mesh.setColorAt(slot, color);
    }
    return slot;
  }

  remove(id: number) {
    const slot = this.indexById.get(id);
    if (slot === undefined) return;
    this.indexById.delete(id);
    this.freeList.push(slot);
  }

  clear() {
    this.indexById.clear();
    this.freeList = [];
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

export function sphereGeometry(r = 0.35, seg = 12) {
  return new THREE.IcosahedronGeometry(r, 0);
}
