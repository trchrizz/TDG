import * as THREE from "three";
import { createRenderer, AnyRenderer } from "./renderer.ts";
import { buildScene, makeLights, makeFog, type Scene } from "./scene.ts";
import { applyStudioEnvironment, makeCrystalMaterial } from "./procedural.ts";
import { CameraController } from "./camera.ts";
import { InstancedManager, sphereGeometry, tracerGeometry, ParticleManager } from "./batches.ts";
import { buildTowerMesh } from "./meshes.ts";
import {
  world,
  Position,
  Enemy,
  Projectile,
  Tower,
  Movable,
  Dead,
  Status,
  Velocity,
  Health,
} from "../sim/world.ts";
import { getContext } from "../sim/ctxRef.ts";
import { canPlaceAt } from "../sim/build.ts";
import { ENEMY_DEFS, TOWER_DEFS, MAPS, type EnemyDef } from "../data/types.ts";

export class Game {
  private scene!: Scene;
  private renderer!: AnyRenderer;
  private threeScene!: THREE.Scene;
  public camera: CameraController;
  private enemies!: InstancedManager;
  private projectiles!: InstancedManager;
  private tracers!: InstancedManager;
  private particles!: ParticleManager;
  private tracerGeo!: THREE.BufferGeometry;
  private tracerMat!: THREE.MeshStandardMaterial;
  private towers = new Map<string, InstancedManager>();
  private sharedTowerMaterial!: THREE.MeshStandardMaterial;
  private frostMaterial!: THREE.MeshPhysicalMaterial;
  private bg = new THREE.Color(0x0b1020);
  private activeEnemyIds = new Set<number>();
  private activeProjIds = new Set<number>();
  private activeTowerIds = new Map<string, Set<number>>();

  // Combat-feedback bookkeeping (render-side). Previous-frame snapshots let us
  // detect enemy deaths and projectile impacts to spawn particle bursts.
  private prevEnemyMeta = new Map<number, { x: number; z: number; r: number; g: number; b: number }>();
  private prevEnemyHealth = new Map<number, number>();
  private prevProjMeta = new Map<number, { x: number; z: number; isSlow: boolean }>();
  private enemyFlash = new Map<number, number>();
  private simTime = 0;
  private lastFrame = 0;

  // Placement indicator: tile highlight + range ring (Milestone 2 item 3).
  private tileMesh!: THREE.Mesh;
  private rangeRing!: THREE.Mesh;
  private hoverCol = -1;
  private hoverRow = -1;
  private hoverValid = true;
  private previewDefId: string | null = null;
  private selectedCol = -1;
  private selectedRow = -1;
  private selectedRange = 0;

  constructor(private canvas: HTMLCanvasElement) {
    this.camera = new CameraController(this.canvas);
  }

  async start(mapId = "plain-01") {
    this.renderer = createRenderer(this.canvas);
    this.threeScene = new THREE.Scene();
    this.threeScene.background = this.bg;
    this.threeScene.fog = makeFog(this.bg);

    const map = MAPS[mapId] ?? getContext().map;
    this.threeScene.add(makeLights(map.width / 2, map.height / 2));

    // Studio reflections: one-time PMREM env map so metal/crystal parts pick
    // up rim highlights. Mobile-safe (no per-frame HDRI work).
    applyStudioEnvironment(this.renderer, this.threeScene, 0.35);

    this.scene = buildScene(map);
    this.threeScene.add(this.scene.root);
    this.camera.focus(map.width / 2, map.height / 2);

    this.enemies = new InstancedManager(
      sphereGeometry(0.32),
      new THREE.MeshStandardMaterial({ roughness: 0.6, metalness: 0.1 }),
      2048
    );
    this.projectiles = new InstancedManager(
      sphereGeometry(0.12),
      new THREE.MeshStandardMaterial({
        emissive: 0xffdd88,
        emissiveIntensity: 1.2,
        roughness: 0.4,
      }),
      2048
    );
    // Pooled burst particles: 1 draw call for all impacts/deaths.
    this.particles = new ParticleManager(
      new THREE.TetrahedronGeometry(0.09, 0),
      new THREE.MeshStandardMaterial({
        emissive: 0xffcc66,
        emissiveIntensity: 1.0,
        roughness: 0.5,
      }),
      1024
    );
    this.particles.mesh.castShadow = false;
    // Tapered bolt geometry + additive material for tracer projectiles.
    this.tracerGeo = tracerGeometry(0.6);
    this.tracerMat = new THREE.MeshStandardMaterial({
      emissive: 0xffffff,
      emissiveIntensity: 1.4,
      color: 0xffffff,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false,
    });
    this.tracers = new InstancedManager(this.tracerGeo, this.tracerMat, 512);
    this.tracers.mesh.frustumCulled = false;
    this.tracers.mesh.castShadow = false;
    // One InstancedMesh per tower recipe, sharing a single material so all
    // four tower types render in 4 draw calls total (vertex colors per instance).
    this.sharedTowerMaterial = new THREE.MeshStandardMaterial({
      roughness: 0.65,
      metalness: 0.15,
    });
    // Frost towers get a mobile-safe glazed-crystal material (clearcoat +
    // iridescence, no multi-pass transmission cost).
    this.frostMaterial = makeCrystalMaterial(0x9ad4ff);
    for (const recipe of ["cannon", "sniper", "bomber", "frost"]) {
      this.towers.set(
        recipe,
        new InstancedManager(
          buildTowerMesh(recipe),
          recipe === "frost" ? this.frostMaterial : this.sharedTowerMaterial,
          256
        )
      );
    }
    this.threeScene.add(
      this.enemies.mesh,
      this.projectiles.mesh,
      this.tracers.mesh,
      this.particles.mesh,
      ...[...this.towers.values()].map((m) => m.mesh)
    );

    // Tile highlight: a flat square sitting just above the ground plane.
    this.tileMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.06, 0.95),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.6,
        emissive: 0xffffff,
        emissiveIntensity: 0.35,
      })
    );
    this.tileMesh.position.y = 0.03;
    this.threeScene.add(this.tileMesh);

    // Range ring: a flat ring whose outer radius is scaled to the tower range.
    this.rangeRing = new THREE.Mesh(
      new THREE.RingGeometry(0.9, 1.0, 48),
      new THREE.MeshStandardMaterial({
        color: 0x88ccff,
        transparent: true,
        opacity: 0.55,
        side: THREE.DoubleSide,
        emissive: 0x3366aa,
        emissiveIntensity: 0.5,
      })
    );
    this.rangeRing.rotation.x = -Math.PI / 2;
    this.threeScene.add(this.rangeRing);

    this.bindResize();
  }

  // --- Placement indicator API ---

  setHover(clientX: number, clientY: number) {
    const grid = this.camera.pickGrid(clientX, clientY);
    if (!grid) {
      this.hoverCol = this.hoverRow = -1;
      this.hoverValid = true;
      return;
    }
    const col = Math.floor(grid.x);
    const row = Math.floor(grid.y);
    this.hoverCol = col;
    this.hoverRow = row;
    this.hoverValid = this.previewDefId
      ? canPlaceAt(getContext(), col, row)
      : true;
  }

  clearHover() {
    this.hoverCol = this.hoverRow = -1;
  }

  setPlacement(defId: string | null) {
    this.previewDefId = defId;
  }

  clearPlacement() {
    this.previewDefId = null;
  }

  setSelectedTile(col: number, row: number, range: number) {
    this.selectedCol = col;
    this.selectedRow = row;
    this.selectedRange = range;
  }

  clearSelected() {
    this.selectedCol = -1;
    this.selectedRow = -1;
    this.selectedRange = 0;
  }

  private updatePlacementIndicators() {
    // Tile highlight follows the hover tile.
    if (this.hoverCol >= 0) {
      this.tileMesh.visible = true;
      this.tileMesh.position.set(this.hoverCol + 0.5, 0.03, this.hoverRow + 0.5);
      const tint = this.hoverValid
        ? new THREE.Color(0x44dd66)
        : new THREE.Color(0xdd4433);
      const mat = this.tileMesh.material as THREE.MeshStandardMaterial;
      mat.color.copy(tint);
      mat.emissive.copy(tint);
    } else {
      this.tileMesh.visible = false;
    }

    // Range ring: prefer the selected tower, else the tower being placed.
    let ringVisible = false;
    let rx = 0;
    let rz = 0;
    let range = 0;
    if (this.selectedCol >= 0) {
      ringVisible = true;
      rx = this.selectedCol + 0.5;
      rz = this.selectedRow + 0.5;
      range = this.selectedRange;
    } else if (this.previewDefId && this.hoverCol >= 0) {
      ringVisible = true;
      rx = this.hoverCol + 0.5;
      rz = this.hoverRow + 0.5;
      range = TOWER_DEFS[this.previewDefId].range;
    }
    this.rangeRing.visible = ringVisible;
    if (ringVisible) {
      this.rangeRing.position.set(rx, 0.05, rz);
      const r = Math.max(0.5, range);
      this.rangeRing.scale.set(r, r, r);
    }
  }

  private bindResize() {
    const syncSize = () => {
      const w = this.canvas.clientWidth || window.innerWidth;
      const h = this.canvas.clientHeight || window.innerHeight;
      if (w <= 0 || h <= 0) return;
      this.camera.resize(w, h);
      this.renderer.setSize(w, h, false);
    };
    syncSize();
    new ResizeObserver(syncSize).observe(this.canvas);
    window.addEventListener("resize", syncSize);
  }

  private enemyColor(e: any, def: EnemyDef): THREE.Color {
    const color = new THREE.Color(def.color[0], def.color[1], def.color[2]);
    if (e.has(Status)) {
      const s = e.get(Status);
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

  // Render a tracer projectile as a stretched, velocity-oriented bolt.
  private renderTracer(id: number, pos: { x: number; y: number; z?: number }, vel: { dx: number; dy: number }) {
    const dir = new THREE.Vector3(vel.dx, 0, vel.dy);
    const speed = dir.length();
    const pos3 = new THREE.Vector3(pos.x, 0.45, pos.z ?? pos.y);
    if (speed < 1e-4) {
      this.tracers.place(id, pos3, new THREE.Matrix4().compose(pos3, new THREE.Quaternion(), new THREE.Vector3(1, 0.25, 1)), new THREE.Color(1, 0.9, 0.6));
      return;
    }
    dir.normalize();
    const up = new THREE.Vector3(0, 1, 0);
    const axis = new THREE.Vector3().crossVectors(up, dir);
    let q = new THREE.Quaternion();
    if (axis.lengthSq() > 1e-6) {
      axis.normalize();
      q.setFromAxisAngle(axis, Math.acos(Math.max(-1, Math.min(1, up.dot(dir)))));
    }
    const boltLen = Math.min(1.0, Math.max(0.3, speed * 0.06));
    this.tracers.place(
      id,
      pos3,
      new THREE.Matrix4().compose(pos3, q, new THREE.Vector3(1, boltLen, 1)),
      new THREE.Color(1, 0.9, 0.6)
    );
  }

  renderFrame() {
    const now = performance.now();
    if (this.lastFrame === 0) this.lastFrame = now;
    const dt = Math.min(0.05, (now - this.lastFrame) / 1000);
    this.lastFrame = now;
    this.simTime += dt;

    // Decay active hit flashes.
    for (const [id, remaining] of this.enemyFlash) {
      const next = remaining - dt;
      if (next <= 0) this.enemyFlash.delete(id);
      else this.enemyFlash.set(id, next);
    }

    // 1. Enemies
    this.activeEnemyIds.clear();
    for (const e of world.query(Enemy, Movable, Position)) {
      if (e.has(Dead)) continue;
      this.activeEnemyIds.add(e.id);
      const pos = e.get(Position);
      const z = pos.z ?? pos.y;
      const def = ENEMY_DEFS[e.get(Enemy).defId];

      const hp = e.get(Health).current;
      const prevHp = this.prevEnemyHealth.get(e.id);
      if (prevHp !== undefined && hp < prevHp) {
        this.enemyFlash.set(e.id, 0.07);
      }

      this.prevEnemyMeta.set(e.id, {
        x: pos.x,
        z,
        r: def.color[0],
        g: def.color[1],
        b: def.color[2],
      });
      this.prevEnemyHealth.set(e.id, hp);

      this.enemies.upsert(
        e.id,
        { x: pos.x, y: 0.35, z },
        this.enemyColor(e, def)
      );
    }
    this.enemies.syncActive(this.activeEnemyIds);

    // Spawn death burst when an enemy disappears from the active set.
    for (const [id, meta] of this.prevEnemyMeta) {
      if (!this.activeEnemyIds.has(id)) {
        this.particles.burst(meta.x, 0.35, meta.z, 3.5, 0.35, meta.r, meta.g, meta.b);
        this.prevEnemyMeta.delete(id);
        this.prevEnemyHealth.delete(id);
        this.enemyFlash.delete(id);
      }
    }

    // 2. Projectiles & Tracers
    this.activeProjIds.clear();
    for (const p of world.query(Projectile, Movable, Position)) {
      this.activeProjIds.add(p.id);
      const pos = p.get(Position);
      const z = pos.z ?? pos.y;
      const vel = p.get(Velocity);
      const proj = p.get(Projectile);

      this.prevProjMeta.set(p.id, {
        x: pos.x,
        z,
        isSlow: proj.status?.kind === "slow",
      });

      if (proj.tracer) {
        this.renderTracer(p.id, pos, vel);
      } else {
        this.projectiles.upsert(
          p.id,
          { x: pos.x, y: 0.45, z },
          new THREE.Color(1, 0.9, 0.6)
        );
      }
    }
    this.projectiles.syncActive(this.activeProjIds);
    this.tracers.syncActive(this.activeProjIds);

    // Spawn impact burst when a projectile disappears from the active set.
    for (const [id, meta] of this.prevProjMeta) {
      if (!this.activeProjIds.has(id)) {
        if (meta.isSlow) {
          this.particles.burst(meta.x, 0.45, meta.z, 2.5, 0.25, 0.45, 0.85, 1.0);
        } else {
          this.particles.burst(meta.x, 0.45, meta.z, 2.5, 0.25, 1, 0.9, 0.6);
        }
        this.prevProjMeta.delete(id);
      }
    }

    // 3. Particles
    this.particles.update(dt);

    // Towers do not have Movable; query Tower + Position directly.
    for (const set of this.activeTowerIds.values()) set.clear();
    for (const t of world.query(Tower, Position)) {
      const tw = t.get(Tower);
      const pos = t.get(Position);
      const def = TOWER_DEFS[tw.defId];
      const recipe = def.meshRecipe;
      const manager = this.towers.get(recipe);
      if (!manager) continue;
      // Lazily create the per-recipe set so the first tower of a type doesn't
      // hit undefined.add() (the map is seeded on first use, not at construction).
      let set = this.activeTowerIds.get(recipe);
      if (!set) {
        set = new Set<number>();
        this.activeTowerIds.set(recipe, set);
      }
      set.add(t.id);
      // Recoil squash: 1 + recoil * 0.15 gives instant firing feedback.
      const scale = 1 + tw.recoil * 0.15;
      manager.upsert(
        t.id,
        { x: pos.x, y: 0.35, z: pos.z ?? pos.y },
        new THREE.Color(def.color[0], def.color[1], def.color[2]),
        scale
      );
    }
    for (const [recipe, set] of this.activeTowerIds) {
      this.towers.get(recipe)!.syncActive(set);
    }

    this.updatePlacementIndicators();

    this.renderer.render(this.threeScene, this.camera.camera);
  }
}