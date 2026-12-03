import * as THREE from "three";
import { createRenderer, AnyRenderer } from "./renderer.ts";
import { buildScene, makeLights, makeFog, type Scene } from "./scene.ts";
import { CameraController } from "./camera.ts";
import { InstancedManager, boxGeometry, sphereGeometry } from "./batches.ts";
import {
  world,
  Position,
  Enemy,
  Projectile,
  Tower,
  Movable,
  Dead,
} from "../sim/world.ts";
import { getContext } from "../sim/ctxRef.ts";
import { ENEMY_DEFS, TOWER_DEFS, MAPS } from "../data/types.ts";

export class Game {
  private scene!: Scene;
  private renderer!: AnyRenderer;
  private threeScene!: THREE.Scene;
  public camera: CameraController;
  private enemies!: InstancedManager;
  private projectiles!: InstancedManager;
  private towers!: InstancedManager;
  private bg = new THREE.Color(0x0b1020);
  private activeEnemyIds = new Set<number>();
  private activeProjIds = new Set<number>();
  private activeTowerIds = new Set<number>();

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
    this.towers = new InstancedManager(
      boxGeometry(0.65),
      new THREE.MeshStandardMaterial({ roughness: 0.65, metalness: 0.15 }),
      512
    );
    this.threeScene.add(this.enemies.mesh, this.projectiles.mesh, this.towers.mesh);

    this.bindResize();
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

  renderFrame() {
    this.activeEnemyIds.clear();
    for (const e of world.query(Enemy, Movable, Position)) {
      if (e.has(Dead)) continue;
      this.activeEnemyIds.add(e.id);
      const pos = e.get(Position);
      const def = ENEMY_DEFS[e.get(Enemy).defId];
      this.enemies.upsert(
        e.id,
        { x: pos.x, y: 0.35, z: pos.z ?? pos.y },
        new THREE.Color(def.color[0], def.color[1], def.color[2])
      );
    }
    this.enemies.syncActive(this.activeEnemyIds);

    this.activeProjIds.clear();
    for (const p of world.query(Projectile, Movable, Position)) {
      this.activeProjIds.add(p.id);
      const pos = p.get(Position);
      this.projectiles.upsert(
        p.id,
        { x: pos.x, y: 0.45, z: pos.z ?? pos.y },
        new THREE.Color(1, 0.9, 0.6)
      );
    }
    this.projectiles.syncActive(this.activeProjIds);

    // Towers do not have Movable; query Tower + Position directly.
    this.activeTowerIds.clear();
    for (const t of world.query(Tower, Position)) {
      this.activeTowerIds.add(t.id);
      const pos = t.get(Position);
      const def = TOWER_DEFS[t.get(Tower).defId];
      this.towers.upsert(
        t.id,
        { x: pos.x, y: 0.35, z: pos.z ?? pos.y },
        new THREE.Color(def.color[0], def.color[1], def.color[2])
      );
    }
    this.towers.syncActive(this.activeTowerIds);

    this.renderer.render(this.threeScene, this.camera.camera);
  }
}