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
import { ENEMY_DEFS, TOWER_DEFS } from "../data/types.ts";

// Wires the sim to the GPU: reads entity state each frame and writes it into
// instanced meshes. Milestone 1 uses plain colored boxes (graybox).
export class Game {
  private scene!: Scene;
  private renderer!: AnyRenderer;
  private threeScene!: THREE.Scene;
  private camera = new CameraController(this.canvas);
  private enemies!: InstancedManager<any>;
  private projectiles!: InstancedManager<any>;
  private towers!: InstancedManager<any>;
  private bg = new THREE.Color(0x0b1020);
  private running = false;

  constructor(private canvas: HTMLCanvasElement) {}

  async start(mapId: string) {
    this.renderer = await createRenderer(this.canvas);

    // Obtain a THREE.Scene regardless of backend.
    const gpuScene = (this.renderer as any).scene as THREE.Scene | undefined;
    this.threeScene = gpuScene ?? new THREE.Scene();

    this.threeScene.fog = makeFog(this.bg);
    this.threeScene.add(makeLights());

    this.scene = buildScene(
      getContext().map,
      this.bg,
      new THREE.Color(0x3a5a40),
      new THREE.Color(0x8a7a5a)
    );
    this.threeScene.add(this.scene.root);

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
      boxGeometry(0.6),
      new THREE.MeshStandardMaterial({ roughness: 0.65, metalness: 0.15 }),
      512
    );
    this.threeScene.add(this.enemies.mesh);
    this.threeScene.add(this.projectiles.mesh);
    this.threeScene.add(this.towers.mesh);

    this.bindResize();
    this.running = true;
    this.loop();
  }

  private bindResize() {
    const onResize = () => {
      const w = this.canvas.clientWidth;
      const h = this.canvas.clientHeight;
      const pr = Math.min(window.devicePixelRatio, 2);
      this.canvas.width = w * pr;
      this.canvas.height = h * pr;
      this.camera.resize(w, h);
      this.renderer.setSize(w, h, false);
    };
    onResize();
    window.addEventListener("resize", onResize);
  }

  private loop = () => {
    if (!this.running) return;
    requestAnimationFrame(this.loop);
    this.renderFrame();
  };

  renderFrame() {
    for (const e of world.query(Enemy, Movable, Position)) {
      if (e.has(Dead)) continue;
      const pos = e.get(Position);
      const en = e.get(Enemy);
      const def = ENEMY_DEFS[en.defId];
      this.enemies.add(e.id, pos, new THREE.Color(def.color[0], def.color[1], def.color[2]));
    }
    for (const p of world.query(Projectile, Movable, Position)) {
      this.projectiles.add(p.id, p.get(Position), new THREE.Color(1, 0.9, 0.6));
    }
    for (const t of world.query(Tower, Movable, Position)) {
      const def = TOWER_DEFS[t.get(Tower).defId];
      this.towers.add(t.id, t.get(Position), new THREE.Color(def.color[0], def.color[1], def.color[2]));
    }

    this.renderer.render(this.threeScene, this.camera.camera);
  }
}
