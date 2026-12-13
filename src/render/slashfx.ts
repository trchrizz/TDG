import * as THREE from "three";

// ---------------------------------------------------------------------------
// Melee slash FX (Variant B): pooled crescent arcs that mark monster-vs-NPC
// melee without per-monster attack animations. Each slot is a flat ring
// segment (126°) tilted ±32° (alternating per swing) and aimed along the
// attack direction — spawned at the midpoint between attacker and defender
// whenever the sim's per-enemy meleeSeq ticks. 16 slots, 0.16 s life,
// scale 0.6 → 1.25, opacity 0.95 → 0.
// ---------------------------------------------------------------------------

const POOL = 16;
const LIFE = 0.16;

interface SlashSlot {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  t: number;
}

export class SlashFX {
  readonly group = new THREE.Group();
  private slots: SlashSlot[] = [];
  private next = 0;
  private static readonly UP = new THREE.Vector3(0, 1, 0);
  private static readonly FWD = new THREE.Vector3(1, 0, 0);
  private tmpQ1 = new THREE.Quaternion();
  private tmpQ2 = new THREE.Quaternion();

  constructor() {
    // Crescent: a 126° ring segment, flattened into XZ (rotateX(-π/2)) so
    // the arc lies in the ground plane, centered on local +X — the axis the
    // yaw then aims at the defender.
    const geo = new THREE.RingGeometry(0.16, 0.32, 12, 1, -1.1, 2.2);
    geo.rotateX(-Math.PI / 2);
    for (let i = 0; i < POOL; i++) {
      // Per-slot material: every slash fades its own opacity.
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffe4b5,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.visible = false;
      mesh.renderOrder = 3;
      this.group.add(mesh);
      this.slots.push({ mesh, mat, t: 0 });
    }
  }

  /** One slash at the impact midpoint, aimed along (dx, dz); `seq` alternates the tilt. */
  slash(x: number, z: number, dx: number, dz: number, seq: number) {
    const slot = this.slots[this.next];
    this.next = (this.next + 1) % POOL;
    slot.t = LIFE;
    const m = slot.mesh;
    m.visible = true;
    m.position.set(x, 0.42, z);
    // Yaw local +X (the arc's center direction) onto the attack direction,
    // then roll ±32° around that same axis — alternating per swing so
    // consecutive hits don't stack into one identical arc.
    const yaw = Math.atan2(-dz, dx);
    const roll = (seq % 2 === 0 ? 1 : -1) * 0.55;
    this.tmpQ1.setFromAxisAngle(SlashFX.UP, yaw);
    this.tmpQ2.setFromAxisAngle(SlashFX.FWD, roll);
    m.quaternion.copy(this.tmpQ1).multiply(this.tmpQ2);
    m.scale.setScalar(0.6);
    slot.mat.opacity = 0.95;
  }

  update(dt: number) {
    for (const slot of this.slots) {
      if (slot.t <= 0) continue;
      slot.t -= dt;
      if (slot.t <= 0) {
        slot.mesh.visible = false;
        continue;
      }
      const k = 1 - slot.t / LIFE; // 0 → 1 over the life
      slot.mesh.scale.setScalar(0.6 + k * 0.65); // 0.6 → 1.25
      slot.mat.opacity = 0.95 * (1 - k);
    }
  }

  /** Hide every live slash (world reset / generation change). */
  reset() {
    for (const slot of this.slots) {
      slot.t = 0;
      slot.mesh.visible = false;
    }
  }
}