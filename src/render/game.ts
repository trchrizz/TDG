import * as THREE from "three";
import { createRenderer, createRenderPipeline, type AnyRenderer, type RenderPipeline } from "./renderer.ts";
import { buildScene, makeLights, makeFog, SKY_HORIZON, type Scene } from "./scene.ts";
import { themeFor } from "../data/worlds.ts";
import type { BiomeTheme } from "../data/themes.ts";
import { applyStudioEnvironment } from "./procedural.ts";
import { CameraController } from "./camera.ts";
import { FX } from "./vfx.ts";
import type { Sim } from "../sim/sim.ts";
import type { GameContext } from "../sim/context.ts";
import { MAPS, NPC_DEFS, TOWER_DEFS, ENEMY_DEFS } from "../data/types.ts";
import type { BuildTarget } from "../data/types.ts";
import { PlacementController } from "./placement.ts";
import { SelectionController } from "./selection.ts";
import { EntitySyncController } from "./entitySync.ts";
import { TOWER_GLOW_ANCHORS } from "./meshes.ts";
import { VictoryFX } from "./victoryFx.ts";
import { EnemyFleet } from "./enemies.ts";
import type { AudioEngine } from "../audio/audio.ts";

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

  // --- Victory (stage 2: final wave cleared) and milestone waves (stage 1) ------------------------
  // Victory: kill-cam in slow motion -> camera to the cave, the spawn vortex pinches shut, the cave
  // collapses and seals the entrance -> camera back to the beacon -> NPCs cheer, towers fire a volley,
  // pillar of light, golden light, petals, circling birds -> victory screen (isVictorySequenceDone()).
  // Milestone: a short celebration (cheering NPCs, a volley, the pillar) while the run goes on.
  private victoryT = -1;
  private victoryDone = false;
  private vStep = 0; // bitmask of one-shot steps of the timeline that already ran
  private mStep = 0;
  private timeScale = 1; // < 1 = slow motion (kill-cam). Sim is paused anyway; this slows render time.
  private celebrate = 0; // 0..1, eased
  private celebrateTarget = 0;
  private golden = 0;
  private goldenTarget = 0;
  private goldenApplied = 0;
  private milestoneT = -1;
  private prevMilestoneSeq = 0;
  private tossAcc = 0;
  private crystalSpin = 0;
  private victoryFx!: VictoryFX;
  // Kill-cam: by the time the camera arrives the real last enemy is long gone, so we remember the
  // enemies alive in the previous frame and replay the last one with our own one-instance fleet.
  private ghost!: EnemyFleet;
  private lastEnemies: Array<{ id: number; defId: string; x: number; z: number; dx: number; dz: number }> = [];
  private kill: { defId: string; x: number; z: number } | null = null;
  private ghostTint = new THREE.Color();
  private readonly noIds = new Set<number>();
  private lights!: THREE.Group;
  private goldLights: Array<{ light: THREE.Light; color: THREE.Color; ground?: THREE.Color; intensity: number }> = [];
  private skyMat: THREE.MeshBasicMaterial | null = null;
  /** called when a milestone wave is cleared (main.tsx shows a banner) */
  onMilestone?: (wave: number) => void;
  /** seconds from the victory trigger; tune the choreography here */
  static readonly VICTORY = {
    death: 1.1, // the replayed last enemy bursts (slow motion), camera already there
    killCam: 2.2, // camera leaves for the cave
    pull: 3.0, // the spawn vortex starts to pinch shut
    collapse: 4.2, // flash + the cave comes down
    toTower: 6.6, // camera flies back to the beacon (wide shot)
    celebrate: 7.4, // cheering, volleys, pillar of light, petals, birds
    ui: 11.5, // victory screen allowed
  };
  static readonly MILESTONE_LEN = 6.0;
  // Placement indicator: tile highlight + range ring + hover state.
  // Lives in PlacementController (Phase 2.1 extraction); created in start().
  private placement!: PlacementController;
  // Selection state, float-panel pinning, tier badges, level-pop FX.
  // Lives in SelectionController (Phase 2.2 extraction); created in start().
  private selection!: SelectionController;
  // ECS-to-render sync: enemies + hp bars, projectile visuals, towers.
  // Lives in EntitySyncController (Phase 2.3 extraction); created in start().
  private entitySync!: EntitySyncController;

  constructor(
    private canvas: HTMLCanvasElement,
    private audio: AudioEngine
  ) {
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
    const theme = themeFor(mapId);

    // ctx.map is the per-run clone (seed scatter + obstacle tiles baked in).
    const map = this.ctx.map;
    this.lights = makeLights(map.width / 2, map.height / 2, theme);
    this.threeScene.add(this.lights);

    // Studio reflections: one-time PMREM env map so metal/crystal parts pick
    // up rim highlights. Mobile-safe (no per-frame HDRI work).
    applyStudioEnvironment(this.renderer, this.threeScene, 0.35);
    this.pipeline = createRenderPipeline(this.renderer, this.threeScene, this.camera.camera);

    this.scene = buildScene(map, theme);
    this.threeScene.add(this.scene.root);
    this.applyAtmosphere(theme);
    this.camera.focus(map.width / 2, map.height / 2);
    this.maxLives = Math.max(1, this.ctx.lives);
    this.prevLives = this.maxLives;
    this.flameOut = false;

    this.particles = new FX();
    this.scene.attachFx(this.particles); // smoke + embers for campfires and the beacon tower
    this.hookScene();
    this.threeScene.add(...this.particles.meshes);
    this.victoryFx = new VictoryFX(this.particles, map.width, map.height);
    this.threeScene.add(...this.victoryFx.meshes);
    this.ghost = new EnemyFleet(ENEMY_DEFS, 2);
    this.threeScene.add(...this.ghost.meshes);
    this.collectGolden();

    // ECS-to-render sync: enemy fleet + hp bars, projectile visuals, tower
    // instanced meshes. Owns and adds all of its own meshes to the scene.
    this.entitySync = new EntitySyncController(this.threeScene, this.camera, this.particles, this.sim, () => this.ctx, this.audio);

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
    this.endVictory();
  }

  /** true once the collapse has played long enough for the game-over screen to appear */
  isDefeatSequenceDone(): boolean {
    return this.defeatDone;
  }

  /** true once the victory choreography has played long enough for the victory screen to appear */
  isVictorySequenceDone(): boolean {
    return this.victoryDone;
  }

  // Background + fog follow the theme. buildScene() has already set SKY_HORIZON.
  private applyAtmosphere(theme: BiomeTheme) {
    this.bg.set(SKY_HORIZON);
    const fog = this.threeScene.fog as THREE.FogExp2;
    fog.color.copy(this.bg);
    fog.density = theme.fogDensity ?? 0.016;
  }

  // Remember the lights + sky dome colours so the "golden hour" can be blended in and out.
  private collectGolden() {
    this.goldLights = [];
    this.lights.traverse((o) => {
      const l = o as THREE.Light & { groundColor?: THREE.Color };
      if ((o as THREE.DirectionalLight).isDirectionalLight || (o as THREE.HemisphereLight).isHemisphereLight) {
        this.goldLights.push({ light: l, color: l.color.clone(), ground: l.groundColor?.clone(), intensity: l.intensity });
      }
    });
    this.skyMat = null;
    this.scene.root.traverse((o) => {
      const m = o as THREE.Mesh;
      const mat = m.material as THREE.MeshBasicMaterial | undefined;
      if (m.isMesh && mat && mat.side === THREE.BackSide && !this.skyMat) this.skyMat = mat;
    });
    this.goldenApplied = 0;
  }

  private applyGolden(g: number) {
    this.goldenApplied = g;
    const warm = new THREE.Color(1.0, 0.7, 0.42);
    const warmSky = new THREE.Color(1.0, 0.82, 0.62);
    for (const gl of this.goldLights) {
      const l = gl.light as THREE.Light & { groundColor?: THREE.Color };
      if ((gl.light as THREE.HemisphereLight).isHemisphereLight) {
        l.color.copy(gl.color).lerp(warmSky, g * 0.8);
        if (l.groundColor && gl.ground) l.groundColor.copy(gl.ground).lerp(new THREE.Color(0.55, 0.38, 0.25), g * 0.6);
      } else {
        l.color.copy(gl.color).lerp(warm, g);
      }
      l.intensity = gl.intensity * (1 + 0.12 * g);
    }
    if (this.skyMat) this.skyMat.color.set(0xffffff).lerp(new THREE.Color(1.0, 0.76, 0.56), g * 0.85);
    this.bg.set(SKY_HORIZON).lerp(new THREE.Color(0xf3b98a), g * 0.85);
    const fog = this.threeScene.fog as THREE.FogExp2 | null;
    if (fog) fog.color.copy(this.bg);
  }

  /** every tower fires a volley into the sky in its own colours (+ the beacon itself) */
  private volley() {
    const snap = this.entitySync.getSnapshot();
    if (snap) {
      for (const t of snap.towers) {
        const recipe = TOWER_DEFS[t.defId]?.meshRecipe;
        if (!recipe) continue;
        const a = TOWER_GLOW_ANCHORS[recipe];
        const y = (a ? a[1] : 0.9) * (1 + t.tier * 0.06) + 0.2;
        this.victoryFx.salvo(recipe, t.tier, t.x, y, t.z, Math.random() * 0.6);
      }
      this.entitySync.popTowers(); // the towers hop
    }
    const p = this.scene.shrineWorld;
    this.victoryFx.salvo("bomber", 2, p.x, 3.7, p.z, 0.2);
  }

  private startCelebration(full: boolean) {
    this.celebrateTarget = 1;
    this.entitySync.setCheering(true);
    this.tossAcc = 0;
    const p = this.scene.shrineWorld;
    if (full) {
      this.goldenTarget = 1;
      this.victoryFx.setPetals(1);
      this.victoryFx.setShow(true, p.x, p.z);
      this.scene.setBirdsCelebrate(true);
    } else {
      this.victoryFx.setPetals(0.5);
    }
  }

  private stopCelebration() {
    this.celebrateTarget = 0;
    this.goldenTarget = 0;
    this.entitySync.setCheering(false);
    this.victoryFx.setPetals(0);
    this.victoryFx.setShow(false);
    this.scene.setBirdsCelebrate(false);
  }

  // Remember who is still alive (only worth it when few are left: that is when a wave ends).
  private trackEnemies() {
    const snap = this.entitySync.getSnapshot();
    if (!snap || snap.enemies.length === 0 || snap.enemies.length > 12) return;
    this.lastEnemies = snap.enemies.map((e) => {
      const p = this.lastEnemies.find((o) => o.id === e.id);
      const moved = !!p && Math.hypot(e.x - p.x, e.z - p.z) > 1e-4;
      return { id: e.id, defId: e.defId, x: e.x, z: e.z, dx: moved ? e.x - p!.x : (p?.dx ?? 0), dz: moved ? e.z - p!.z : (p?.dz ?? 0) };
    });
  }

  /** Puts the last killed enemy back on the field for the kill-cam. False if there was no kill. */
  private setupKill(): boolean {
    const d = this.entitySync.getLastDeath();
    const beacon = this.scene.shrineWorld;
    let best: (typeof this.lastEnemies)[number] | null = null;
    let bestDist = Infinity;
    for (const e of this.lastEnemies) {
      const dist = d ? Math.hypot(e.x - d.x, e.z - d.z) : 0;
      if (dist < bestDist) {
        best = e;
        bestDist = dist;
      }
    }
    // an enemy that walked into the beacon was not killed: nothing to celebrate up close
    if (!best || Math.hypot(best.x - beacon.x, best.z - beacon.z) < 0.9) return false;
    const def = ENEMY_DEFS[best.defId];
    if (!def) return false;
    this.kill = { defId: best.defId, x: best.x, z: best.z };
    // two placements give the ghost the right heading (it derives yaw from movement)
    this.ghost.update(1 / 60);
    this.ghostTint.setRGB(1, 1, 1);
    this.ghost.upsert(1, def, best.x - best.dx, best.z - best.dz, this.ghostTint, 0);
    this.ghost.upsert(1, def, best.x, best.z, this.ghostTint, 0);
    return true;
  }

  // The replayed death: the enemy flashes white, squashes, bursts.
  private updateKill(dt: number) {
    if (!this.kill) return;
    const V = Game.VICTORY;
    const k = this.kill;
    const def = ENEMY_DEFS[k.defId];
    this.ghost.update(dt * this.timeScale);
    if (this.victoryT < V.death) {
      const f = Math.min(1, Math.max(0, (this.victoryT - (V.death - 0.3)) / 0.3));
      this.ghostTint.setScalar(1 + f * 1.8);
      this.ghost.upsert(1, def, k.x, k.z, this.ghostTint, f);
      return;
    }
    this.ghost.syncActive(this.noIds); // gone
    const big = def.health >= 300 ? 2.4 : def.health >= 60 ? 1.5 : 1.1;
    this.particles.enemyDeath(k.x, k.z, def.color[0], def.color[1], def.color[2], big);
    this.particles.burst(k.x, 0.5, k.z, 4.5, 0.9, 1.0, 0.85, 0.35, 24); // golden finishing burst
    this.particles.ring(k.x, 0.1, k.z, 2.0, 0.6, 1.0, 0.8, 0.35);
    this.camera.addShake(0.35);
    this.kill = null;
  }

  private beginVictory() {
    const V = Game.VICTORY;
    this.audio.play("victory");
    this.victoryT = 0;
    this.victoryDone = false;
    this.vStep = 0;
    this.clearPlacement();
    this.clearSelected();
    this.clearHover();
    this.camera.setLocked(true);
    if (this.setupKill()) {
      const k = this.kill!;
      // a fast whip-pan: the ghost is already standing there when we arrive
      this.camera.flyTo(k.x, k.z, { height: 0.45, distance: 4.6, pitch: 0.5, yawOffset: 0.15, duration: 0.5 });
    } else {
      this.victoryT = V.killCam; // no kill to show: go straight to the cave
    }
    document.body.classList.add("cinematic");
  }

  private beginMilestone(wave: number) {
    this.milestoneT = 0;
    this.mStep = 0;
    this.startCelebration(false);
    this.onMilestone?.(wave);
  }

  /** restart / map change: undo everything the victory + milestone celebrations changed */
  private endVictory() {
    const wasVictory = this.victoryT >= 0;
    if (!wasVictory && this.milestoneT < 0 && this.celebrate < 0.001 && this.golden < 0.001 && this.timeScale === 1) return;
    this.victoryT = -1;
    this.victoryDone = false;
    this.milestoneT = -1;
    this.vStep = 0;
    this.mStep = 0;
    this.timeScale = 1;
    this.celebrate = 0;
    this.celebrateTarget = 0;
    this.golden = 0;
    this.goldenTarget = 0;
    this.victoryFx.reset();
    this.entitySync?.setCheering(false);
    this.ghost.clear();
    this.kill = null;
    this.lastEnemies = [];
    if (this.scene) {
      this.scene.resetCave();
      this.scene.setCavePull(0);
      this.scene.setCelebrate(0, 0);
      this.scene.setBirdsCelebrate(false);
      this.applyGolden(0);
    }
    if (wasVictory) {
      this.camera.endCinematic();
      document.body.classList.remove("cinematic");
    }
  }

  // Timeline driver (called every frame with the REAL dt).
  private updateVictory(dt: number) {
    const V = Game.VICTORY;
    if (this.victoryT >= 0) {
      this.victoryT += dt;
      const t = this.victoryT;
      this.timeScale += ((t < V.killCam ? 0.3 : 1) - this.timeScale) * Math.min(1, dt * 6);
      this.updateKill(dt);
      if (!(this.vStep & 1) && t >= V.killCam) {
        this.vStep |= 1;
        const c = this.scene.caveWorld;
        this.camera.flyTo(c.x, c.z, { height: 0.6, distance: 6.8, pitch: 0.4, yawOffset: -0.2, duration: 1.4 });
      }
      if (t >= V.pull && t < V.collapse) {
        const k = (t - V.pull) / (V.collapse - V.pull);
        this.scene.setCavePull(k);
        this.camera.addShake(dt * 0.5 * k);
      }
      if (!(this.vStep & 2) && t >= V.collapse) {
        this.vStep |= 2;
        const c = this.scene.caveWorld;
        this.scene.setCavePull(1.5); // the circle is gone
        this.scene.startCaveCollapse();
        this.particles.burst(c.x, 0.7, c.z, 5, 0.8, 1.0, 0.8, 0.5, 26);
        this.camera.addShake(0.6);
      }
      if (!(this.vStep & 4) && t >= V.toTower) {
        this.vStep |= 4;
        // wide, low shot: looks a bit above the horizon so pillar, birds and volleys are in frame;
        // the target sits between beacon and board so the towers are visible too
        const p = this.scene.shrineWorld;
        const map = this.ctx.map;
        const tx = p.x + (map.width / 2 - p.x) * 0.35;
        const tz = p.z + (map.height / 2 - p.z) * 0.35;
        this.camera.flyTo(tx, tz, { height: 2.4, distance: 17, pitch: 0.32, yawOffset: 0.5, duration: 1.8 });
      }
      if (!(this.vStep & 8) && t >= V.celebrate) {
        this.vStep |= 8;
        this.startCelebration(true);
      }
      for (const [bit, at] of [[16, 0], [32, 1.2], [64, 2.4]] as const) {
        if (!(this.vStep & bit) && t >= V.celebrate + 0.2 + at) {
          this.vStep |= bit;
          this.volley();
        }
      }
      if (!this.victoryDone && t >= V.ui) {
        this.victoryDone = true;
        this.camera.settle(); // the victory screen is due: freeze the view behind it
      }
    }

    if (this.milestoneT >= 0) {
      this.milestoneT += dt;
      const m = this.milestoneT;
      if (!(this.mStep & 1) && m >= 0.4) {
        this.mStep |= 1;
        this.volley();
      }
      if (!(this.mStep & 2) && m >= 2.2) {
        this.mStep |= 2;
        this.volley();
      }
      if (m >= Game.MILESTONE_LEN) {
        this.milestoneT = -1;
        this.stopCelebration();
      }
    }

    // fire throwers toss their logs in the air while the party is on
    if (this.celebrateTarget > 0.5) {
      this.tossAcc += dt;
      if (this.tossAcc > 0.9) {
        this.tossAcc = 0;
        const snap = this.entitySync.getSnapshot();
        if (snap) {
          for (const n of snap.npcs) {
            if (NPC_DEFS[n.defId]?.mode === "ranged" && Math.random() < 0.65) this.victoryFx.logToss(n.x, n.z);
          }
        }
      }
    }

    // eased values
    this.celebrate += (this.celebrateTarget - this.celebrate) * Math.min(1, dt * 2.2);
    if (this.celebrate < 0.001 && this.celebrateTarget === 0) this.celebrate = 0;
    this.golden += (this.goldenTarget - this.golden) * Math.min(1, dt * 0.9);
    if (Math.abs(this.golden - this.goldenApplied) > 0.003) this.applyGolden(this.golden);
  }

  private hookScene() {
    // every landing chunk shakes the camera a little
    this.scene.onShrineImpact = (strength) => this.camera.addShake(strength * 0.5);
    this.scene.onCaveImpact = (strength) => this.camera.addShake(strength * 0.6);
  }

  private beginDefeat() {
    this.audio.play("defeat");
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
  loadMap(worldId: string, ctx: GameContext) {
    this.ctx = ctx;
    this.endDefeat();
    this.endVictory();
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
    const theme = themeFor(worldId);
    this.threeScene.remove(this.lights);
    this.lights.traverse((o) => (o as THREE.DirectionalLight).shadow?.dispose());
    this.lights = makeLights(map.width / 2, map.height / 2, theme);
    this.threeScene.add(this.lights);
    this.scene = buildScene(map, theme);
    this.threeScene.add(this.scene.root);
    this.applyAtmosphere(theme);
    this.scene.attachFx(this.particles);
    this.hookScene();
    this.victoryFx.setArea(map.width, map.height);
    this.collectGolden();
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
    // Slow motion (victory kill-cam) scales render time only; camera + UI timers use the real dt.
    const dtS = dt * this.timeScale;
    this.simTime += dtS;
    this.camera.updateCinematic(dt); // defeat flight, slow drift, shake (no-op otherwise)

    // 1-2-4. ECS-to-render sync (Phase 2.3 extraction): enemies + hp bars
    // (+ death-burst diffs), projectile visuals (+ impact diffs), towers
    // (+ tier attachments, turret yaw smoothing, muzzle glow, pruning).
    this.entitySync.update(dtS, this.simTime);
    this.trackEnemies();

    // 3. Particles & shockwaves
    this.particles.update(dtS, this.camera.camera);
    this.victoryFx.update(dtS);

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
    // beacon.hit is SKIPPED on the final leak (lives <= 0) so the defeat
    // sting lands cleanly instead of stacking (Docs/Audio.md §5).
    if (ctx.lives < this.prevLives && shrinePos) {
      this.particles.burst(shrinePos.x, 0.5, shrinePos.z, 2.5, 0.4, 0.35, 0.33, 0.38, 8);
      if (ctx.lives > 0) this.audio.play("beacon.hit");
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
    // Victory (final wave cleared) and milestone waves
    if (ctx.victory && this.victoryT < 0 && this.defeatT < 0) this.beginVictory();
    else if (!ctx.victory && this.victoryT >= 0) this.endVictory();
    if (ctx.milestoneSeq !== this.prevMilestoneSeq) {
      this.prevMilestoneSeq = ctx.milestoneSeq;
      if (!ctx.victory && this.victoryT < 0 && this.defeatT < 0) this.beginMilestone(ctx.milestoneWave);
    }
    this.updateVictory(dt);
    const flick = 0.85 + 0.15 * Math.sin(this.simTime * 13) + 0.06 * Math.sin(this.simTime * 29);
    for (const f of shrine.flames) f.visible = lit;
    if (lit) {
      const s = (0.35 + 0.65 * ratio) * (1 + 0.7 * this.celebrate); // flame shrinks as lives drain, flares when celebrating
      shrine.flames[0].scale.set(s, s * flick, s);
      shrine.flames[1].scale.set(s, s * (2 - flick), s);
    }
    shrine.light.intensity = lit ? (1.6 + 0.5 * flick) * (0.25 + 0.75 * ratio) + this.celebrate * 2.5 : 0;

    const crystalMat = shrine.crystal.material as THREE.MeshStandardMaterial;
    crystalMat.emissiveIntensity = lit ? 0.25 + 1.15 * ratio : 0;

    // The tower grows more cracks (and glowing ones) the more lives are lost, windows dim,
    // smoke thickens: all driven by the scene. At 0 lives the beacon "breaks":
    // crystal slumps, one last shatter, flame out for good.
    this.scene.setShrineState(ratio);
    this.scene.setCelebrate(this.celebrate, this.simTime);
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
    this.crystalSpin += dtS * 1.4 * (1 + this.celebrate * 4); // spins up while celebrating
    if (!this.scene.shrineCollapsing) this.scene.base.rotation.y = this.crystalSpin;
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
    this.scene.setTelegraphActive(this.ctx.betweenWaves && !this.ctx.victory);

    this.scene.update?.(this.simTime, undefined, dtS);

    this.selection.updateTierBadges();
    this.pipeline.render();
  }
}