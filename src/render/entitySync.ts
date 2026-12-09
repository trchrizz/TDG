// ECS-to-Render Sync — extracted from game.ts (Phase 2.3).
// Consumes a read-only SimSnapshot (Phase 2.4) each frame and drives all
// instanced render state:
// the enemy fleet (+ HP-bar billboards + death-burst diffs), projectile
// visuals (+ impact diffs), and towers (base mesh, tier attachments, turret
// yaw smoothing, muzzle glow, active-ID pruning). Pure code movement from
// game.ts — behavior is byte-for-byte identical.
import * as THREE from "three";
import { InstancedManager, sphereGeometry, bulletGeometry, bombGeometry, frostBoltGeometry } from "./batches.ts";
import { buildTowerLayer, buildTierMesh, TOWER_GLOW_ANCHORS, TOWER_LAYOUT } from "./meshes.ts";
import { EnemyFleet } from "./enemies.ts";
import { makeCrystalMaterial, makeNoiseTexture } from "./procedural.ts";
import type { CameraController } from "./camera.ts";
import type { FX } from "./vfx.ts";
import { buildSnapshot } from "../sim/snapshot.ts";
import type { Sim } from "../sim/sim.ts";
import {
  ENEMY_DEFS,
  TOWER_DEFS,
  type EnemyDef,
  type SnapshotEnemy,
  type SimSnapshot,
} from "../data/types.ts";

export class EntitySyncController {
  private fleet!: EnemyFleet;
  // Tiny billboard HP bars: dark backing plate + colored fill.
  private hpBg!: InstancedManager;
  private hpFg!: InstancedManager;
  // One InstancedMesh per projectile visual: cannon shells, tumbling bombs,
  // sniper bullets, and jagged frost lightning.
  private projectiles!: InstancedManager;
  private bombs!: InstancedManager;
  private tracers!: InstancedManager;
  private frostBolts!: InstancedManager;

  private towers = new Map<string, InstancedManager>();
  private sharedTowerMaterial!: THREE.MeshStandardMaterial;
  private frostMaterial!: THREE.MeshPhysicalMaterial;
  private tierGoldMaterial!: THREE.MeshStandardMaterial;
  private tierRadiantMaterial!: THREE.MeshStandardMaterial;
  private glowMaterial!: THREE.MeshBasicMaterial;
  // Metal parts (barrels) get a shinier material; "lit" parts are unlit with HDR vertex
  // colors (gems, orbs, fuses) and pulse through their instance color.
  private towerMetalMaterial!: THREE.MeshStandardMaterial;
  private towerLitMaterial!: THREE.MeshBasicMaterial;
  private tmpQuatId = new THREE.Quaternion();

  // Reused scratch objects so tower tinting/placement allocates no per-frame
  // garbage (full TRS placement powers idle turret sway + tier attachments).
  private tmpColor = new THREE.Color();
  private tmpMat4 = new THREE.Matrix4();
  private tmpQuat = new THREE.Quaternion();
  private tmpScale = new THREE.Vector3();
  private tmpVec = new THREE.Vector3();
  private tmpVec2 = new THREE.Vector3();
  private tmpVec3 = new THREE.Vector3();
  private readonly UP_Y = new THREE.Vector3(0, 1, 0);

  // HP color ramp: green (full) -> yellow -> orange -> red (nearly dead).
  private readonly hpStops: Array<[number, THREE.Color]> = [
    [1.0, new THREE.Color(0x3ade5f)],
    [0.6, new THREE.Color(0xfacc15)],
    [0.3, new THREE.Color(0xfb923c)],
    [0.0, new THREE.Color(0xef4444)],
  ];
  private hpColor(ratio: number): THREE.Color {
    const s = this.hpStops;
    for (let i = 0; i < s.length - 1; i++) {
      const hi = s[i][0];
      const lo = s[i + 1][0];
      if (ratio <= hi && ratio >= lo) {
        const t = hi === lo ? 0 : (hi - ratio) / (hi - lo);
        return this.tmpColor.copy(s[i][1]).lerp(s[i + 1][1], t);
      }
    }
    return this.tmpColor.set(0xef4444);
  }
  private readonly WHITE = new THREE.Color(1, 1, 1);
  private readonly EMPTY_IDS = new Set<number>();
  // Per-tower turret state: smoothed yaw, the direction it last shot in
  // (idle sway centers on it), and time since it lost its target.
  private towerYaw = new Map<number, number>();
  private towerHoldYaw = new Map<number, number>();
  private towerIdleT = new Map<number, number>();
  private activeTowerEnts = new Set<number>();
  // Seconds a turret keeps its last firing direction before idling.
  private static readonly IDLE_HOLD = 2.5;
  private static readonly TURN_RATE = 9; // rad/s max turret turn speed
  private activeEnemyIds = new Set<number>();
  private activeProjIds = new Set<number>();
  private activeTowerIds = new Map<string, Set<number>>();

  // Combat-feedback bookkeeping (render-side). Previous-frame snapshots let us
  // detect enemy deaths and projectile impacts to spawn particle bursts.
  private prevEnemyMeta = new Map<number, { x: number; z: number; r: number; g: number; b: number }>();
  private prevEnemyHealth = new Map<number, number>();
  private prevProjMeta = new Map<number, { x: number; z: number; visual: string; radius: number }>();
  private enemyFlash = new Map<number, number>();

  constructor(
    threeScene: THREE.Scene,
    private camera: CameraController,
    private particles: FX,
    private sim: Sim
  ) {
    this.fleet = new EnemyFleet(ENEMY_DEFS, 1024);
    // HP bars: left-anchored unit plane for the fill (scaled by hp ratio),
    // plain plane for the dark backing. Unlit so the color ramp reads clearly.
    const hpFillGeo = new THREE.PlaneGeometry(1, 1);
    hpFillGeo.translate(0.5, 0, 0);
    this.hpFg = new InstancedManager(
      hpFillGeo,
      new THREE.MeshBasicMaterial({ color: 0xffffff }),
      2048
    );
    // Unit plane — the world size (0.64 x 0.15) comes from the instance
    // scale only, matching how the fill plane works. (Baking the size into
    // the geometry AND scaling would double-shrink the plate.)
    this.hpBg = new InstancedManager(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({ color: 0x0b1020, transparent: true, opacity: 0.85 }),
      2048
    );
    for (const m of [this.hpFg, this.hpBg]) {
      m.mesh.castShadow = false;
      m.mesh.receiveShadow = false;
    }
    // Cannon: dark iron cannonball.
    this.projectiles = new InstancedManager(
      sphereGeometry(0.09),
      new THREE.MeshStandardMaterial({
        color: 0x4a4e57,
        metalness: 0.85,
        roughness: 0.35,
      }),
      1024
    );
    // Bomber: round black-powder bomb with fuse + ember (vertex-colored).
    this.bombs = new InstancedManager(
      bombGeometry(),
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.4 }),
      1024
    );
    // Sniper: slim fast bullet bolt, additive crimson-gold beam core.
    this.tracers = new InstancedManager(
      bulletGeometry(0.65),
      new THREE.MeshStandardMaterial({
        emissive: 0xff4d1a,
        emissiveIntensity: 2.2,
        color: 0xffe0b2,
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false,
      }),
      512
    );
    this.tracers.mesh.frustumCulled = false;
    this.tracers.mesh.castShadow = false;
    // Frost: jagged icy-blue lightning, additive + flickering brightness.
    this.frostBolts = new InstancedManager(
      frostBoltGeometry(0.6),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
      512
    );
    this.frostBolts.mesh.frustumCulled = false;
    this.frostBolts.mesh.castShadow = false;
    // Tower stone/turret layers: vertex colors bake the stone/metal/trim detail
    // (def.color no longer tints the tower — only the glow orb picks it up).
    // Flat shading + a bump map keep the faceted look crisp.
    this.sharedTowerMaterial = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.6,
      metalness: 0.18,
      flatShading: true,
      envMapIntensity: 1.1,
      bumpMap: makeNoiseTexture(128, 22, 2),
      bumpScale: 0.008,
    });
    // Frost towers get a mobile-safe glazed-crystal material (clearcoat +
    // iridescence, no multi-pass transmission cost).
    this.frostMaterial = makeCrystalMaterial(0x9ad4ff);
    this.frostMaterial.vertexColors = true;
    this.frostMaterial.flatShading = true;
    // Tier attachments: Lv2 reads as warm polished GOLD, Lv3 as emissive
    // RADIANT platinum so max-level towers visibly glow.
    this.tierGoldMaterial = new THREE.MeshStandardMaterial({
      vertexColors: true,
      metalness: 0.85,
      roughness: 0.32,
      flatShading: true,
      envMapIntensity: 1.4,
    });
    this.tierRadiantMaterial = new THREE.MeshStandardMaterial({
      vertexColors: true,
      metalness: 0.65,
      roughness: 0.28,
      flatShading: true,
      envMapIntensity: 1.2,
      emissive: 0xff5a1f,
      emissiveIntensity: 0.45,
    });
    this.towerMetalMaterial = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.38,
      metalness: 0.55,
      flatShading: true,
      envMapIntensity: 1.3,
    });
    this.towerLitMaterial = new THREE.MeshBasicMaterial({ vertexColors: true });
    // Per recipe: "<recipe>|base" (static stone), "<recipe>" (aiming turret), "<recipe>|barrel"
    // (slides back on recoil), "<recipe>|lit" (glowing parts), plus tier attachments.
    for (const recipe of ["cannon", "sniper", "bomber", "frost"]) {
      for (const layer of ["base", "turret", "barrel", "lit"] as const) {
        const geo = buildTowerLayer(recipe, layer);
        if (!geo) continue;
        const key = layer === "turret" ? recipe : `${recipe}|${layer}`;
        const mat =
          layer === "lit"
            ? this.towerLitMaterial
            : layer === "barrel"
              ? this.towerMetalMaterial
              : layer === "turret" && recipe === "frost"
                ? this.frostMaterial
                : this.sharedTowerMaterial;
        const mgr = new InstancedManager(geo, mat, 256);
        if (layer === "lit") {
          mgr.mesh.castShadow = false;
          mgr.mesh.receiveShadow = false;
        }
        this.towers.set(key, mgr);
      }
      for (let tier = 1; tier <= 2; tier++) {
        const geo = buildTierMesh(recipe, tier);
        if (!geo) continue;
        this.towers.set(
          `${recipe}|${tier}`,
          new InstancedManager(
            geo,
            tier === 1 ? this.tierGoldMaterial : this.tierRadiantMaterial,
            256
          )
        );
      }
    }
    // Pulsing muzzle/core glow: additive unlit orbs, tinted per tower def
    // color, flaring on recoil. Single draw call for all towers.
    this.glowMaterial = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.towers.set(
      "glow",
      new InstancedManager(new THREE.IcosahedronGeometry(0.085, 1), this.glowMaterial, 256)
    );
    const glowManager = this.towers.get("glow")!;
    glowManager.mesh.castShadow = false;
    glowManager.mesh.receiveShadow = false;
    threeScene.add(
      ...this.fleet.meshes,
      this.hpBg.mesh,
      this.hpFg.mesh,
      this.projectiles.mesh,
      this.bombs.mesh,
      this.tracers.mesh,
      this.frostBolts.mesh,
      ...[...this.towers.values()].map((m) => m.mesh)
    );
  }

  // Smoothly rotate `yaw` toward `desired` along the shortest arc, at most
  // `maxStep` radians this call.
  private turnToward(yaw: number, desired: number, maxStep: number): number {
    let d = desired - yaw;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    return yaw + Math.max(-maxStep, Math.min(maxStep, d));
  }

  private enemyColor(e: SnapshotEnemy, _def?: EnemyDef): THREE.Color {
    const color = new THREE.Color(1, 1, 1);
    if (e.status) {
      const s = e.status;
      if (s.kind === "slow") {
        color.lerp(new THREE.Color(0.45, 0.85, 1.0), Math.min(1, s.factor * 0.8));
      } else if (s.kind === "burn") {
        const pulse = 0.5 + 0.5 * Math.sin(this.simTime * 12 + e.id);
        color.lerp(new THREE.Color(1.0, 0.45, 0.15), 0.55 * pulse);
      }
    }
    const flash = this.enemyFlash.get(e.id) ?? 0;
    if (flash > 0) {
      color.lerp(new THREE.Color(2, 2, 2), Math.min(1, flash / 0.07));
    }
    return color;
  }

  // Render a velocity-oriented bolt (sniper bullet / frost lightning) in the
  // given manager. `flicker` adds a high-frequency brightness/stiffness
  // shimmer for the frost arc; bolts stretch with speed.
  private renderBolt(
    mgr: InstancedManager,
    id: number,
    pos: { x: number; z: number },
    vel: { dx: number; dy: number },
    y: number,
    r: number, g: number, b: number,
    flicker = false
  ) {
    const dir = this.tmpVec.set(vel.dx, 0, vel.dy);
    const speed = dir.length();
    const pos3 = new THREE.Vector3(pos.x, y, pos.z);
    let q = this.tmpQuat.identity();
    let boltLen = 0.35;
    if (speed > 1e-4) {
      dir.normalize();
      const axis = new THREE.Vector3().crossVectors(this.UP_Y, dir);
      if (axis.lengthSq() > 1e-6) {
        axis.normalize();
        q = new THREE.Quaternion().setFromAxisAngle(
          axis,
          Math.acos(Math.max(-1, Math.min(1, this.UP_Y.dot(dir))))
        );
      }
      boltLen = Math.min(1.0, Math.max(0.3, speed * 0.06));
    }
    // Frost arcs shimmer: brightness + girth jitter every few frames.
    let thick = 1;
    let bright = 1;
    if (flicker) {
      const f = Math.sin(this.simTime * 41 + id * 3.7) * 0.5 + 0.5;
      thick = 0.75 + f * 0.5;
      bright = 0.7 + f * 0.6;
    }
    this.tmpScale.set(thick, boltLen, thick);
    this.tmpMat4.compose(pos3, q, this.tmpScale);
    mgr.place(id, pos3, this.tmpMat4, this.tmpColor.setRGB(r * bright, g * bright, b * bright));
  }

  private simTime = 0;
  // World-reset detection: restart() clears the world and IDs restart at 1,
  // so stale per-ID bookkeeping must be dropped instead of firing spurious
  // death-burst/impact diffs or leaking hit flashes / turret yaw onto reused IDs.
  private lastGeneration = -1;

  private resetBookkeeping() {
    this.prevEnemyMeta.clear();
    this.prevEnemyHealth.clear();
    this.prevProjMeta.clear();
    this.enemyFlash.clear();
    this.towerYaw.clear();
    this.towerHoldYaw.clear();
    this.towerIdleT.clear();
    this.activeTowerEnts.clear();
  }

  update(dt: number, simTime: number) {
    this.simTime = simTime;
    const snap = buildSnapshot(this.sim);
    if (snap.generation !== this.lastGeneration) {
      this.lastGeneration = snap.generation;
      this.resetBookkeeping();
    }

    // Decay active hit flashes.
    for (const [id, remaining] of this.enemyFlash) {
      const next = remaining - dt;
      if (next <= 0) this.enemyFlash.delete(id);
      else this.enemyFlash.set(id, next);
    }

    this.syncEnemies(snap, dt);
    this.syncProjectiles(snap);

    // 4. Towers. Layers: static stone BASE, aiming TURRET (+ tier attachments and unlit LIT
    // parts), BARREL that slides back on recoil, and the pulsing muzzle glow orb.
    this.syncTowers(snap, dt);

    // 4b. Sync hp bars with live enemies.
    this.hpBg.syncActive(this.activeEnemyIds);
    this.hpFg.syncActive(this.activeEnemyIds);
  }

  private syncEnemies(snap: SimSnapshot, dt: number) {
    // 1. Enemies
    // Billboard quaternion for the hp bars + screen-right vector so the fill
    // drains from the right edge toward the left.
    const camQ = this.camera.camera.quaternion;
    const screenRight = this.tmpVec2.set(1, 0, 0).applyQuaternion(camQ);
    // View direction (away from camera). The dark backing plate is pushed
    // slightly along it so it sits BEHIND the colored fill — otherwise the
    // transparent backing renders after the opaque fill (transparent pass)
    // and at equal depth paints its black over the fill.
    const camFwd = this.tmpVec3.set(0, 0, -1).applyQuaternion(camQ);

    this.fleet.update(dt);
    this.activeEnemyIds.clear();
    for (const e of snap.enemies) {
      this.activeEnemyIds.add(e.id);
      const def = ENEMY_DEFS[e.defId];

      const hp = e.hp;
      const prevHp = this.prevEnemyHealth.get(e.id);
      if (prevHp !== undefined && hp < prevHp) {
        this.enemyFlash.set(e.id, 0.07);
      }

      this.prevEnemyMeta.set(e.id, {
        x: e.x,
        z: e.z,
        r: def.color[0],
        g: def.color[1],
        b: def.color[2],
      });
      this.prevEnemyHealth.set(e.id, hp);

      this.fleet.upsert(
        e.id,
        def,
        e.x,
        e.z,
        this.enemyColor(e, def),
        (this.enemyFlash.get(e.id) ?? 0) / 0.07
      );

      // Tiny hp bar floating over the head, billboarded to the camera.
      const ratio = Math.max(0, Math.min(1, hp / Math.max(1, e.hpMax)));
      this.tmpVec.set(e.x, this.fleet.hpBarY(def.id), e.z).addScaledVector(camFwd, 0.015);
      this.tmpScale.set(0.64, 0.15, 1);
      this.tmpMat4.compose(this.tmpVec, camQ, this.tmpScale);
      this.hpBg.place(e.id, this.tmpVec, this.tmpMat4, this.WHITE);
      // Fill grows from the left edge of the backing plate, right in front.
      this.tmpVec.addScaledVector(camFwd, -0.015).addScaledVector(screenRight, -0.25);
      this.tmpScale.set(Math.max(0.0001, 0.5 * ratio), 0.07, 1);
      this.tmpMat4.compose(this.tmpVec, camQ, this.tmpScale);
      this.hpFg.place(e.id, this.tmpVec, this.tmpMat4, this.hpColor(ratio));

      // Frosted shimmer around enemies slowed by the Frost tower.
      if (e.status?.kind === "slow") {
        this.particles.frostAura(e.x, e.z, dt);
      }
    }
    this.fleet.syncActive(this.activeEnemyIds);

    // Spawn death burst when an enemy disappears from the active set.
    for (const [id, meta] of this.prevEnemyMeta) {
      if (!this.activeEnemyIds.has(id)) {
        this.particles.enemyDeath(meta.x, meta.z, meta.r, meta.g, meta.b);
        this.prevEnemyMeta.delete(id);
        this.prevEnemyHealth.delete(id);
        this.enemyFlash.delete(id);
      }
    }
  }

  private syncProjectiles(snap: SimSnapshot) {
    // 2. Projectiles — each tower's payload gets its own visual:
    // cannon = iron shell, bomber = tumbling bomb, sniper = bullet bolt,
    // frost = flickering icy lightning.
    this.activeProjIds.clear();
    for (const p of snap.projectiles) {
      this.activeProjIds.add(p.id);
      const z = p.z;

      this.prevProjMeta.set(p.id, {
        x: p.x,
        z,
        visual: p.visual,
        radius: p.radius,
      });

      switch (p.visual) {
        case "bomb": {
          // Tumble through the air: yaw spin + rocking roll, fuse spark up.
          const spin = this.simTime * 6 + p.id;
          this.tmpQuat.setFromAxisAngle(this.UP_Y, spin);
          const qz = new THREE.Quaternion().setFromAxisAngle(
            new THREE.Vector3(0, 0, 1),
            Math.sin(spin * 0.7) * 0.9
          );
          this.tmpQuat.premultiply(qz);
          this.tmpScale.set(1, 1, 1);
          this.tmpVec.set(p.x, 0.5, z);
          this.tmpMat4.compose(this.tmpVec, this.tmpQuat, this.tmpScale);
          this.bombs.place(p.id, this.tmpVec, this.tmpMat4, this.WHITE);
          break;
        }
        case "bullet":
          // Fiery crimson-gold bolt for the red-gold sniper beam.
          this.renderBolt(this.tracers, p.id, { x: p.x, z }, { dx: p.dx, dy: p.dy }, 0.55, 1.8, 0.38, 0.14);
          break;
        case "frost":
          this.renderBolt(this.frostBolts, p.id, { x: p.x, z }, { dx: p.dx, dy: p.dy }, 0.55, 0.55, 0.85, 1, true);
          break;
        default:
          // Cannon shell: dark iron ball on a flat arc height.
          this.projectiles.upsert(p.id, { x: p.x, y: 0.45, z }, this.WHITE);
          break;
      }
      this.particles.projectile(p.visual, p.id, p.x, z);
    }
    this.projectiles.syncActive(this.activeProjIds);
    this.bombs.syncActive(this.activeProjIds);
    this.tracers.syncActive(this.activeProjIds);
    this.frostBolts.syncActive(this.activeProjIds);
    this.particles.syncProjectiles(this.activeProjIds);

    // Impact VFX when a projectile disappears from the active set — each
    // tower's payload gets its own signature hit effect.
    for (const [id, meta] of this.prevProjMeta) {
      if (!this.activeProjIds.has(id)) {
        this.particles.impact(meta.visual, meta.x, meta.z, meta.radius);
        this.prevProjMeta.delete(id);
      }
    }
  }

  private syncTowers(snap: SimSnapshot, dt: number) {
    for (const set of this.activeTowerIds.values()) set.clear();
    this.activeTowerEnts.clear();
    for (const t of snap.towers) {
      const def = TOWER_DEFS[t.defId];
      const recipe = def.meshRecipe;
      const manager = this.towers.get(recipe); // turret layer
      if (!manager) continue;
      const layout = TOWER_LAYOUT[recipe];

      const track = (key: string) => {
        let set = this.activeTowerIds.get(key);
        if (!set) {
          set = new Set<number>();
          this.activeTowerIds.set(key, set);
        }
        set.add(t.id);
      };
      track(recipe);

      const wx = t.x;
      const wz = t.z;
      const tierScale = 1 + t.tier * 0.06;
      const bright = 1 + t.tier * 0.1; // colors are baked; tiers only brighten a little
      this.activeTowerEnts.add(t.id);

      // Aim: swing the turret toward the target at a capped turn rate; after losing it, hold
      // the last firing direction for IDLE_HOLD seconds, then fade in a gentle sway. The frost
      // spire never aims: its crystal cluster turns slowly and bobs instead.
      let yaw: number;
      let bob = 0;
      if (layout?.spin) {
        yaw = this.simTime * 0.55 + (t.id % 9) * 0.7;
        bob = 0.03 + Math.sin(this.simTime * 1.7 + (t.id % 7)) * 0.035 + t.recoil * 0.04;
      } else {
        let y0 = this.towerYaw.get(t.id);
        if (t.targetX != null) {
          const desiredYaw = Math.atan2(t.targetX - wx, t.targetZ! - wz);
          if (y0 === undefined) y0 = desiredYaw;
          y0 = this.turnToward(y0, desiredYaw, EntitySyncController.TURN_RATE * dt);
          this.towerHoldYaw.set(t.id, y0);
          this.towerIdleT.set(t.id, 0);
        } else {
          const idle = (this.towerIdleT.get(t.id) ?? 0) + dt;
          this.towerIdleT.set(t.id, idle);
          const base = this.towerHoldYaw.get(t.id) ?? 0;
          const ramp = Math.min(1, Math.max(0, (idle - EntitySyncController.IDLE_HOLD) / 0.8));
          const desiredYaw = base + Math.sin(this.simTime * 1.25 + (t.id % 10) * 0.73) * 0.13 * ramp;
          y0 = y0 === undefined ? desiredYaw : this.turnToward(y0, desiredYaw, EntitySyncController.TURN_RATE * dt);
          this.towerHoldYaw.set(t.id, base);
        }
        yaw = y0;
      }
      this.towerYaw.set(t.id, yaw);
      this.tmpQuat.setFromAxisAngle(this.UP_Y, yaw);

      // BASE: never turns
      this.tmpQuatId.identity();
      this.tmpVec.set(wx, 0.02, wz);
      this.tmpScale.set(tierScale, tierScale, tierScale);
      this.tmpMat4.compose(this.tmpVec, this.tmpQuatId, this.tmpScale);
      this.tmpColor.setRGB(bright, bright, bright);
      const baseMgr = this.towers.get(`${recipe}|base`);
      if (baseMgr) {
        baseMgr.place(t.id, { x: wx, y: 0.02, z: wz }, this.tmpMat4, this.tmpColor);
        track(`${recipe}|base`);
      }

      // TURRET frame: yaw, plus a small kick back along the facing direction on recoil
      const kick = t.recoil * 0.03 * tierScale;
      const tx = wx - Math.sin(yaw) * kick;
      const tz = wz - Math.cos(yaw) * kick;
      const ty = 0.02 + bob;
      this.tmpVec.set(tx, ty, tz);
      this.tmpMat4.compose(this.tmpVec, this.tmpQuat, this.tmpScale);
      manager.place(t.id, { x: tx, y: ty, z: tz }, this.tmpMat4, this.tmpColor);

      // Tier attachments (Lv2 gold / Lv3 radiant) ride on the turret
      if (t.tier > 0) {
        const key = `${recipe}|${t.tier}`;
        const tierManager = this.towers.get(key);
        if (tierManager) {
          tierManager.place(t.id, { x: tx, y: ty, z: tz }, this.tmpMat4, this.WHITE);
          track(key);
        }
      }

      // Unlit glowing parts pulse, and flare on every shot
      const litMgr = this.towers.get(`${recipe}|lit`);
      if (litMgr) {
        const p = (0.8 + 0.2 * Math.sin(this.simTime * 3.1 + (t.id % 7))) * (1 + t.recoil * 0.9);
        this.tmpColor.setRGB(p, p, p);
        litMgr.place(t.id, { x: tx, y: ty, z: tz }, this.tmpMat4, this.tmpColor);
        track(`${recipe}|lit`);
      }

      // BARREL slides back along its own axis on recoil
      const barrelMgr = this.towers.get(`${recipe}|barrel`);
      if (barrelMgr && layout) {
        const back = t.recoil * layout.recoilBack * tierScale;
        this.tmpVec2
          .set(0, -Math.sin(layout.lift) * back, -Math.cos(layout.lift) * back)
          .applyQuaternion(this.tmpQuat);
        this.tmpVec.set(tx + this.tmpVec2.x, ty + this.tmpVec2.y, tz + this.tmpVec2.z);
        this.tmpMat4.compose(this.tmpVec, this.tmpQuat, this.tmpScale);
        this.tmpColor.setRGB(bright, bright, bright);
        barrelMgr.place(t.id, { x: tx, y: ty, z: tz }, this.tmpMat4, this.tmpColor);
        track(`${recipe}|barrel`);
      }

      // Pulsing muzzle/core glow orb (anchor is turret-local)
      const anchor = TOWER_GLOW_ANCHORS[recipe];
      const glowManager = this.towers.get("glow");
      if (anchor && glowManager) {
        const pulse = 0.75 + 0.25 * Math.sin(this.simTime * 3.1 + (t.id % 7));
        const flare = 1 + t.recoil * 1.6;
        this.tmpVec.set(anchor[0], anchor[1], anchor[2]).applyQuaternion(this.tmpQuat).multiplyScalar(tierScale);
        this.tmpVec.x += tx;
        this.tmpVec.y += ty;
        this.tmpVec.z += tz;
        const gs = pulse * (1 + t.recoil * 1.2);
        this.tmpScale.set(gs, gs, gs);
        this.tmpMat4.compose(this.tmpVec, this.tmpQuat, this.tmpScale);
        this.tmpColor.setRGB(
          Math.min(2, def.color[0] * 1.6 * flare),
          Math.min(2, def.color[1] * 1.6 * flare),
          Math.min(2, def.color[2] * 1.6 * flare)
        );
        glowManager.place(t.id, { x: wx, y: 0.02, z: wz }, this.tmpMat4, this.tmpColor);
        track("glow");
      }
    }
    for (const [key, mgr] of this.towers) {
      mgr.syncActive(this.activeTowerIds.get(key) ?? this.EMPTY_IDS);
    }

    // Prune particle state for towers that no longer exist.
    for (const id of [...this.towerYaw.keys()]) {
      if (!this.activeTowerEnts.has(id)) {
        this.towerYaw.delete(id);
        this.towerHoldYaw.delete(id);
        this.towerIdleT.delete(id);
      }
    }
  }
}
