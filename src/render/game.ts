import * as THREE from "three";
import { createRenderer, createRenderPipeline, type AnyRenderer, type RenderPipeline } from "./renderer.ts";
import { buildScene, makeLights, makeFog, SKY_HORIZON, type Scene } from "./scene.ts";
import { applyStudioEnvironment } from "./procedural.ts";
import { CameraController } from "./camera.ts";
import { FX } from "./vfx.ts";
import type { Sim } from "../sim/sim.ts";
import type { GameContext } from "../sim/context.ts";
import { MAPS } from "../data/types.ts";
import type { BuildTarget } from "../data/types.ts";
import { PlacementController } from "./placement.ts";
import { SelectionController } from "./selection.ts";
import { EntitySyncController } from "./entitySync.ts";

export class Game {
  private scene!: Scene;
  // Injected run state (Phase 3.2): main.tsx owns the sim bundle and the
  // current GameContext; restart() swaps the context via setContext().
  private sim!: Sim;
  private ctx!: GameContext;
  private renderer!: AnyRenderer;
  private pipeline!: RenderPipeline;
  private threeScene!: THREE.Scene;
  public camera: CameraController;
  private particles!: FX;
  // Id of the map the current 3D scene was built for (main-menu world switch).
  private mapId = "";
  private bg = new THREE.Color(SKY_HORIZON); // richer twilight-azure valley atmosphere
  private simTime = 0;
  private lastFrame = 0;
  // Life-flame / beacon deterioration tracking (render-side).
  private maxLives = 20;
  private prevLives = 20;
  private flameOut = false;
  // Defeat sequence: camera flies to the beacon, the tower collapses, and the game-over screen is
  // only allowed DEFEAT_UI_DELAY seconds after the collapse began (main.tsx asks
  // isDefeatSequenceDone() before showing it). Sim is already paused at lives <= 0.
  private defeatT = -1;
  private defeatDone = false;
  /** seconds from defeat start until the tower begins to collapse. Gives the camera time to fly
   *  in from across the map, so the player sees the intact tower topple (not a half-built ruin). */
  static readonly DEFEAT_COLLAPSE_DELAY = 2.5;
  /** seconds from defeat start to the game-over screen. Leaves time for the collapse plus the
   *  smoke rising from the rubble (ambient smoke moves to the ruins at collapseT > 2.2) before it
   *  fades in. */
  static readonly DEFEAT_UI_DELAY = 6.5;

  // Placement indicator: tile highlight + range ring + hover state.
  // Lives in PlacementController (Phase 2.1 extraction); created in start().
  private placement!: PlacementController;
  // Selection state, float-panel pinning, tier badges, level-pop FX.
  // Lives in SelectionController (Phase 2.2 extraction); created in start().
  private selection!: SelectionController;
  // ECS-to-render sync: enemies + hp bars, projectile visuals, towers.
  // Lives in EntitySyncController (Phase 2.3 extraction); created in start().
  private entitySync!: EntitySyncController;

  constructor(private canvas: HTMLCanvasElement) {
    this.camera = new CameraController(this.canvas);
  }

  async start(mapId: string, sim: Sim, ctx: GameContext) {
    this.sim = sim;
    this.ctx = ctx;
    this.mapId = MAPS[mapId] ? mapId : ctx.map.id;
    this.renderer = createRenderer(this.canvas);
    this.threeScene = new THREE.Scene();
    this.threeScene.background = this.bg;
    this.threeScene.fog = makeFog(this.bg);

    // ctx.map is the per-run clone (seed scatter + obstacle tiles baked in).
    const map = this.ctx.map;
    this.threeScene.add(makeLights(map.width / 2, map.height / 2));

    // Studio reflections: one-time PMREM env map so metal/crystal parts pick
    // up rim highlights. Mobile-safe (no per-frame HDRI work).
    applyStudioEnvironment(this.renderer, this.threeScene, 0.35);
    this.pipeline = createRenderPipeline(this.renderer, this.threeScene, this.camera.camera);

    this.scene = buildScene(map);
    this.threeScene.add(this.scene.root);
    this.camera.focus(map.width / 2, map.height / 2);
    this.maxLives = Math.max(1, this.ctx.lives);
    this.prevLives = this.maxLives;
    this.flameOut = false;

    this.particles = new FX();
    this.scene.attachFx(this.particles); // smoke + embers for campfires and the beacon tower
    this.hookScene();
    this.threeScene.add(...this.particles.meshes);

    // ECS-to-render sync: enemy fleet + hp bars, projectile visuals, tower
    // instanced meshes. Owns and adds all of its own meshes to the scene.
    this.entitySync = new EntitySyncController(this.threeScene, this.camera, this.particles, this.sim, () => this.ctx);

    // Placement indicators (tile highlight + range ring) and selection
    // feedback (float panel, tier badges, level pops).
    this.placement = new PlacementController(this.threeScene, this.camera, this.sim, () => this.ctx);
    this.selection = new SelectionController(this.camera, this.canvas, this.particles, this.sim);

    this.bindResize();
  }

  // Swap the active run context (restart). Placement reads it lazily via the
  // provider closure handed to it in start().
  setContext(ctx: GameContext) {
    this.ctx = ctx;
    this.endDefeat(); // restart: camera back, tower rebuilt, HUD visible again
  }

  /** true once the collapse has played long enough for the game-over screen to appear */
  isDefeatSequenceDone(): boolean {
    return this.defeatDone;
  }

  private hookScene() {
    // every landing chunk shakes the camera a little
    this.scene.onShrineImpact = (strength) => this.camera.addShake(strength * 0.5);
  }

  private beginDefeat() {
    this.defeatT = 0;
    this.defeatDone = false;
    // no building / selecting / hovering while the beacon falls
    this.clearPlacement();
    this.clearSelected();
    this.clearHover();
    const p = this.scene.shrineWorld;
    this.camera.setLocked(true);
    this.camera.flyTo(p.x, p.z, { height: 1.0, distance: 7.2, pitch: 0.36, yawOffset: 0.55, duration: 1.8 });
    // NOTE: the collapse is NOT started here — it is deferred by DEFEAT_COLLAPSE_DELAY in
    // renderFrame() so the camera has arrived first (see below).
    document.body.classList.add("cinematic"); // CSS hides the HUD (see DefeatSequence_Wiring.md)
  }

  private endDefeat() {
    if (this.defeatT < 0) return;
    this.defeatT = -1;
    this.defeatDone = false;
    this.camera.endCinematic();
    this.scene?.resetShrineCollapse();
    document.body.classList.remove("cinematic");
    this.flameOut = false;
  }

  getMapId(): string {
    return this.mapId;
  }

  // Rebuild the 3D scene for a different map (main-menu world switch): the
  // old scene root is disposed, the new one takes its place, FX emitters are
  // re-attached and the camera re-focuses on the new board center.
  loadMap(_mapId: string, ctx: GameContext) {
    this.ctx = ctx;
    this.endDefeat();
    const map = ctx.map;
    this.mapId = map.id;
    if (this.scene) {
      this.threeScene.remove(this.scene.root);
      this.scene.root.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else if (mat) mat.dispose();
      });
    }
    this.scene = buildScene(map);
    this.threeScene.add(this.scene.root);
    this.scene.attachFx(this.particles);
    this.hookScene();
    this.camera.focus(map.width / 2, map.height / 2);
    this.maxLives = Math.max(1, ctx.lives);
    this.prevLives = this.maxLives;
    this.flameOut = false;
  }

  // --- Placement/selection API (delegates to the extracted controllers) ---

  setHover(clientX: number, clientY: number) {
    this.placement.updateHover(clientX, clientY);
  }

  clearHover() {
    this.placement.clearHover();
  }

  setPlacement(target: BuildTarget | null) {
    this.placement.setBuildTarget(target);
  }

  clearPlacement() {
    this.placement.clearBuildMode();
  }

  setSelectedTile(col: number, row: number, range: number, noRing = false) {
    this.selection.setSelected(col, row, range, noRing);
  }

  clearSelected() {
    this.selection.clearSelected();
  }

  spawnLevelPop(col: number, row: number) {
    this.selection.spawnLevelPop(col, row);
  }

  // Damage-popup settings (main-menu sliders) — forwarded to EntitySyncController.
  setPopupScale(scale: number) {
    this.entitySync.setPopupScale(scale);
  }

  setPopupPerspective(factor: number) {
    this.entitySync.setPopupPerspective(factor);
  }

  // DEV-only damage-popup stress test — only reachable from the F9 handler
  // in main.tsx, which is gated behind import.meta.env.DEV and dead-code
  // eliminated in production builds.
  debugSpawnPopups() {
    this.entitySync.debugSpawnPopups(150);
  }

  private bindResize() {
    const syncSize = () => {
      const w = this.canvas.clientWidth || window.innerWidth;
      const h = this.canvas.clientHeight || window.innerHeight;
      if (w <= 0 || h <= 0) return;
      this.camera.resize(w, h);
      this.renderer.setSize(w, h, false);
      this.pipeline?.setSize(w, h);
    };
    syncSize();
    new ResizeObserver(syncSize).observe(this.canvas);
    window.addEventListener("resize", syncSize);
  }

  renderFrame() {
    const now = performance.now();
    if (this.lastFrame === 0) this.lastFrame = now;
    const dt = Math.min(0.05, (now - this.lastFrame) / 1000);
    this.lastFrame = now;
    this.simTime += dt;
    this.camera.updateCinematic(dt); // defeat flight, slow drift, shake (no-op otherwise)

    // 1-2-4. ECS-to-render sync (Phase 2.3 extraction): enemies + hp bars
    // (+ death-burst diffs), projectile visuals (+ impact diffs), towers
    // (+ tier attachments, turret yaw smoothing, muzzle glow, pruning).
    this.entitySync.update(dt, this.simTime);

    // 3. Particles & shockwaves
    this.particles.update(dt, this.camera.camera);

    this.placement.update(this.selection.getSelected());
    this.selection.updateFloatPanel();

    // --- Life flame & beacon deterioration -------------------------------
    // The shrine flame IS the run's lives: it burns bright at full health,
    // dims + cracks as monsters leak through, and the beacon breaks and the
    // flame goes out when the last life is lost. Restart relights it.
    const ctx = this.ctx;
    const ratio = Math.max(0, Math.min(1, ctx.lives / this.maxLives));
    const shrine = this.scene.shrine;
    const shrinePos = this.scene.shrine.group.position; // (the crystal is re-parented during the collapse)

    // A leak: dark rubble puff at the beacon + crack reveal happens below.
    if (ctx.lives < this.prevLives && shrinePos) {
      this.particles.burst(shrinePos.x, 0.5, shrinePos.z, 2.5, 0.4, 0.35, 0.33, 0.38, 8);
    }
    this.prevLives = ctx.lives;

    const lit = ratio > 0;
    // Defeat: the last life is gone -> cinematic + collapse; relit flame (restart) ends it.
    if (!lit && this.defeatT < 0) this.beginDefeat();
    else if (lit && this.defeatT >= 0) this.endDefeat();
    if (this.defeatT >= 0) {
      this.defeatT += dt;
      // Start the collapse only DEFEAT_COLLAPSE_DELAY after the defeat: the camera needs time to
      // fly in from across the map, so the player watches the intact tower fall instead of
      // arriving to a half-collapsed ruin. `shrineCollapsing` guards against re-triggering.
      if (this.defeatT >= Game.DEFEAT_COLLAPSE_DELAY && !this.scene.shrineCollapsing) {
        this.scene.startShrineCollapse();
      }
      if (this.defeatT >= Game.DEFEAT_UI_DELAY && !this.defeatDone) {
        this.defeatDone = true;
        this.camera.settle(); // end screen is due: freeze the camera behind it
      }
    }
    const flick = 0.85 + 0.15 * Math.sin(this.simTime * 13) + 0.06 * Math.sin(this.simTime * 29);
    for (const f of shrine.flames) f.visible = lit;
    if (lit) {
      const s = 0.35 + 0.65 * ratio; // flame shrinks as lives drain
      shrine.flames[0].scale.set(s, s * flick, s);
      shrine.flames[1].scale.set(s, s * (2 - flick), s);
    }
    shrine.light.intensity = lit ? (1.6 + 0.5 * flick) * (0.25 + 0.75 * ratio) : 0;

    const crystalMat = shrine.crystal.material as THREE.MeshStandardMaterial;
    crystalMat.emissiveIntensity = lit ? 0.25 + 1.15 * ratio : 0;

    // The tower grows more cracks (and glowing ones) the more lives are lost, windows dim,
    // smoke thickens: all driven by the scene. At 0 lives the beacon "breaks":
    // crystal slumps, one last shatter, flame out for good.
    this.scene.setShrineState(ratio);
    if (lit) {
      this.flameOut = false;
      shrine.crystal.rotation.z = 0;
      shrine.crystal.position.y = shrine.crystalHomeY;
    } else if (!this.flameOut) {
      this.flameOut = true;
      if (shrinePos) {
        this.particles.burst(shrinePos.x, shrine.topY, shrinePos.z, 4, 0.8, 0.6, 0.62, 0.7, 24);
      }
    }

    // Gently rotate (and hover, while lit) the goal crystal above its shrine.
    if (!this.scene.shrineCollapsing) this.scene.base.rotation.y = this.simTime * 1.4;
    if (lit) this.scene.base.position.y = shrine.crystalHomeY + Math.sin(this.simTime * 3) * 0.04;

    // Occasional floating golden mote around the goal crystal (only while lit).
    if (lit && Math.random() < dt * 4) {
      const bp = this.scene.shrine.group.position;
      if (bp) {
        const ang = Math.random() * Math.PI * 2;
        const rad = 0.06 + Math.random() * 0.14;
        this.particles.spawn(
          bp.x + Math.cos(ang) * rad,
          shrine.topY - 0.3,
          bp.z + Math.sin(ang) * rad,
          0,
          0.65,
          0,
          0.7,
          1.0,
          0.85,
          0.3
        );
      }
    }

    // Pre-wave path telegraphing: chevrons glow while building, fade out once
    // a wave is in progress.
    this.scene.setTelegraphActive(this.ctx.betweenWaves);

    this.scene.update?.(this.simTime, undefined, dt);

    this.selection.updateTierBadges();
    this.pipeline.render();
  }
}