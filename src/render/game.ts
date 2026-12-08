import * as THREE from "three";
import { createRenderer, createRenderPipeline, type AnyRenderer, type RenderPipeline } from "./renderer.ts";
import { buildScene, makeLights, makeFog, SKY_HORIZON, type Scene } from "./scene.ts";
import { applyStudioEnvironment, makeCrystalMaterial, makeNoiseTexture } from "./procedural.ts";
import { CameraController } from "./camera.ts";
import { InstancedManager, sphereGeometry, bulletGeometry, bombGeometry, frostBoltGeometry } from "./batches.ts";
import { buildTowerMesh, buildTierMesh, TOWER_GLOW_ANCHORS } from "./meshes.ts";
import { EnemyFleet } from "./enemies.ts";
import { FX } from "./vfx.ts";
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
  private pipeline!: RenderPipeline;
  private tierBadges = new Map<number, HTMLDivElement>();
  private threeScene!: THREE.Scene;
  public camera: CameraController;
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
  private particles!: FX;

  private towers = new Map<string, InstancedManager>();
  private sharedTowerMaterial!: THREE.MeshStandardMaterial;
  private frostMaterial!: THREE.MeshPhysicalMaterial;
  private tierGoldMaterial!: THREE.MeshStandardMaterial;
  private tierRadiantMaterial!: THREE.MeshStandardMaterial;
  private glowMaterial!: THREE.MeshBasicMaterial;
  private bg = new THREE.Color(SKY_HORIZON); // richer twilight-azure valley atmosphere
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
  private simTime = 0;
  private lastFrame = 0;
  // Life-flame / beacon deterioration tracking (render-side).
  private maxLives = 20;
  private prevLives = 20;
  private flameOut = false;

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
    this.pipeline = createRenderPipeline(this.renderer, this.threeScene, this.camera.camera);

    this.scene = buildScene(map);
    this.threeScene.add(this.scene.root);
    this.camera.focus(map.width / 2, map.height / 2);
    this.maxLives = Math.max(1, getContext().lives);
    this.prevLives = this.maxLives;
    this.flameOut = false;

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
    this.particles = new FX();
    this.scene.attachFx(this.particles); // smoke + embers for campfires and the beacon tower
    // One InstancedMesh per tower recipe,
    // four tower types render in 4 draw calls total. Vertex colors bake the
    // stone/metal/trim detail; per-instance colors apply the faction tint on
    // top. Flat shading + a bump map keep the faceted look crisp.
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
    // Manager keys: "cannon" (base), "cannon|1", "cannon|2" (tier parts),
    // and "glow" (one shared additive orb mesh for every tower's muzzle glow).
    for (const recipe of ["cannon", "sniper", "bomber", "frost"]) {
      this.towers.set(
        recipe,
        new InstancedManager(
          buildTowerMesh(recipe),
          recipe === "frost" ? this.frostMaterial : this.sharedTowerMaterial,
          256
        )
      );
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
    this.threeScene.add(
      ...this.fleet.meshes,
      this.hpBg.mesh,
      this.hpFg.mesh,
      this.projectiles.mesh,
      this.bombs.mesh,
      this.tracers.mesh,
      this.frostBolts.mesh,
      ...this.particles.meshes,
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

    // Range ring: a soft glowing radial-gradient disc whose outer radius is
    // scaled to the tower range.
    this.rangeRing = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.MeshBasicMaterial({
        map: this.makeRangeRingTexture(),
        color: 0x7dd3fc,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
      })
    );
    this.rangeRing.rotation.x = -Math.PI / 2;
    this.threeScene.add(this.rangeRing);

    this.bindResize();
  }

  private makeRangeRingTexture(): THREE.CanvasTexture {
    const size = 256;
    const c = document.createElement("canvas");
    c.width = c.height = size;
    const g = c.getContext("2d")!;
    const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0.0, "rgba(255,255,255,0.03)");
    grad.addColorStop(0.78, "rgba(255,255,255,0.08)");
    grad.addColorStop(0.92, "rgba(255,255,255,0.35)");
    grad.addColorStop(0.965, "rgba(255,255,255,0.95)");
    grad.addColorStop(0.99, "rgba(255,255,255,0.4)");
    grad.addColorStop(1.0, "rgba(255,255,255,0.0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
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
    // Always reflect buildability: green on free tiles, red on paths,
    // stones, trees, and occupied tiles.
    this.hoverValid = canPlaceAt(getContext(), col, row);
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

  // Smoothly rotate `yaw` toward `desired` along the shortest arc, at most
  // `maxStep` radians this call.
  private turnToward(yaw: number, desired: number, maxStep: number): number {
    let d = desired - yaw;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    return yaw + Math.max(-maxStep, Math.min(maxStep, d));
  }

  // Upgrade feedback: golden sparkle burst on the tile + a floating "+1"
  // label that rises and fades (CSS animation; removed when it ends).
  spawnLevelPop(col: number, row: number) {
    this.particles.burst(col + 0.5, 0.7, row + 0.5, 2.8, 0.7, 1.0, 0.85, 0.35);
    const hud = document.getElementById("hud");
    if (!hud) return;
    const el = document.createElement("div");
    el.className = "tierpop";
    el.textContent = "+1";
    this.tmpVec.set(col + 0.5, 1.1, row + 0.5).project(this.camera.camera);
    const cw = this.canvas.clientWidth || window.innerWidth;
    const ch = this.canvas.clientHeight || window.innerHeight;
    el.style.setProperty("--tx", `${((this.tmpVec.x * 0.5 + 0.5) * cw).toFixed(1)}px`);
    el.style.setProperty("--ty", `${((-this.tmpVec.y * 0.5 + 0.5) * ch).toFixed(1)}px`);
    hud.appendChild(el);
    setTimeout(() => el.remove(), 1050);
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

    // Floating upgrade/sell panel: pin it above the selected tower by
    // projecting its world position to screen space every frame, so it tracks
    // the tower while the camera pans/zooms. (Preact toggles its content.)
    const el = document.getElementById("floatpanel");
    if (el && this.selectedCol >= 0) {
      this.tmpVec
        .set(this.selectedCol + 0.5, 1.15, this.selectedRow + 0.5)
        .project(this.camera.camera);
      const cw = this.canvas.clientWidth || window.innerWidth;
      const ch = this.canvas.clientHeight || window.innerHeight;
      const rawX = (this.tmpVec.x * 0.5 + 0.5) * cw;
      const rawY = (-this.tmpVec.y * 0.5 + 0.5) * ch;
      const halfW = (el.offsetWidth || 230) * 0.5 + 10;
      const clampedX = Math.max(halfW, Math.min(cw - halfW, rawX));
      const flipBelow = rawY < (el.offsetHeight || 190) + 56;
      el.classList.toggle("flipped", flipBelow);
      const yOffset = flipBelow ? "18px" : "-100%";
      el.style.transform = `translate(${clampedX.toFixed(1)}px, ${rawY.toFixed(1)}px) translate(-50%, ${yOffset})`;
    }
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

  private enemyColor(e: any, _def?: EnemyDef): THREE.Color {
    const color = new THREE.Color(1, 1, 1);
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

      this.fleet.upsert(
        e.id,
        def,
        pos.x,
        z,
        this.enemyColor(e, def),
        (this.enemyFlash.get(e.id) ?? 0) / 0.07
      );

      // Tiny hp bar floating over the head, billboarded to the camera.
      const hpE = e.get(Health);
      const ratio = Math.max(0, Math.min(1, hpE.current / Math.max(1, hpE.max)));
      this.tmpVec.set(pos.x, this.fleet.hpBarY(def.id), z).addScaledVector(camFwd, 0.015);
      this.tmpScale.set(0.64, 0.15, 1);
      this.tmpMat4.compose(this.tmpVec, camQ, this.tmpScale);
      this.hpBg.place(e.id, this.tmpVec, this.tmpMat4, this.WHITE);
      // Fill grows from the left edge of the backing plate, right in front.
      this.tmpVec.addScaledVector(camFwd, -0.015).addScaledVector(screenRight, -0.25);
      this.tmpScale.set(Math.max(0.0001, 0.5 * ratio), 0.07, 1);
      this.tmpMat4.compose(this.tmpVec, camQ, this.tmpScale);
      this.hpFg.place(e.id, this.tmpVec, this.tmpMat4, this.hpColor(ratio));

      // Frosted shimmer around enemies slowed by the Frost tower.
      if (e.has(Status) && e.get(Status).kind === "slow") {
        this.particles.frostAura(pos.x, z, dt);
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

    // 2. Projectiles — each tower's payload gets its own visual:
    // cannon = iron shell, bomber = tumbling bomb, sniper = bullet bolt,
    // frost = flickering icy lightning.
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
        visual: proj.visual,
        radius: proj.radius,
      });

      switch (proj.visual) {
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
          this.tmpVec.set(pos.x, 0.5, z);
          this.tmpMat4.compose(this.tmpVec, this.tmpQuat, this.tmpScale);
          this.bombs.place(p.id, this.tmpVec, this.tmpMat4, this.WHITE);
          break;
        }
        case "bullet":
          // Fiery crimson-gold bolt for the red-gold sniper beam.
          this.renderBolt(this.tracers, p.id, { x: pos.x, z }, vel, 0.55, 1.8, 0.38, 0.14);
          break;
        case "frost":
          this.renderBolt(this.frostBolts, p.id, { x: pos.x, z }, vel, 0.55, 0.55, 0.85, 1, true);
          break;
        default:
          // Cannon shell: dark iron ball on a flat arc height.
          this.projectiles.upsert(p.id, { x: pos.x, y: 0.45, z }, this.WHITE);
          break;
      }
      this.particles.projectile(proj.visual, p.id, pos.x, z);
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

    // 3. Particles & shockwaves
    this.particles.update(dt, this.camera.camera);

    // 4. Towers (base mesh + tier attachments + muzzle glow).
    // Every part of a tower shares one TRS matrix so attachments stay glued
    // through idle sway and recoil squash.
    for (const set of this.activeTowerIds.values()) set.clear();
    this.activeTowerEnts.clear();
    for (const t of world.query(Tower, Position)) {
      const tw = t.get(Tower);
      const pos = t.get(Position);
      const def = TOWER_DEFS[tw.defId];
      const recipe = def.meshRecipe;
      const manager = this.towers.get(recipe);
      if (!manager) continue;

      const track = (key: string) => {
        let set = this.activeTowerIds.get(key);
        if (!set) {
          set = new Set<number>();
          this.activeTowerIds.set(key, set);
        }
        set.add(t.id);
      };
      track(recipe);

      const wx = pos.x;
      const wz = pos.z ?? pos.y;

      // Scale combines a slight upgrade growth + firing recoil squash.
      const tierScale = 1 + tw.tier * 0.06;
      const scale = tierScale + tw.recoil * 0.15;

      // Aim: swing the turret toward the current target (barrels point along
      // local +Z), smoothed with a max turn rate. After losing the target the
      // turret HOLDS its last firing direction for IDLE_HOLD seconds, then a
      // gentle sway fades in, centered on that direction.
      // The frost spire is a fixed beacon: its crystal/halo read best from a
      // single angle, so it never turns.
      if (recipe === "frost") {
        this.tmpQuat.identity();
        this.tmpVec.set(wx, 0.02, wz);
        this.tmpScale.set(scale, scale, scale);
        this.tmpMat4.compose(this.tmpVec, this.tmpQuat, this.tmpScale);
        this.activeTowerEnts.add(t.id);

        const tierBoost0 = 1 + tw.tier * 0.14;
        this.tmpColor.setRGB(
          Math.min(1.5, def.color[0] * tierBoost0),
          Math.min(1.5, def.color[1] * tierBoost0),
          Math.min(1.5, def.color[2] * tierBoost0)
        );
        manager.place(t.id, { x: wx, y: 0.02, z: wz }, this.tmpMat4, this.tmpColor);
        if (tw.tier > 0) {
          const key0 = `${recipe}|${tw.tier}`;
          const tierManager0 = this.towers.get(key0);
          if (tierManager0) {
            tierManager0.place(t.id, { x: wx, y: 0.02, z: wz }, this.tmpMat4, this.WHITE);
            track(key0);
          }
        }
        const anchor0 = TOWER_GLOW_ANCHORS[recipe];
        const glow0 = this.towers.get("glow");
        if (anchor0 && glow0) {
          const pulse0 = 0.75 + 0.25 * Math.sin(this.simTime * 3.1 + (t.id % 7));
          this.tmpVec.set(anchor0[0], anchor0[1] * scale + 0.02, anchor0[2]);
          const gs0 = pulse0 * (1 + tw.recoil * 1.2);
          this.tmpScale.set(gs0, gs0, gs0);
          this.tmpMat4.compose(this.tmpVec, this.tmpQuat, this.tmpScale);
          this.tmpColor.setRGB(
            Math.min(2, def.color[0] * 1.6),
            Math.min(2, def.color[1] * 1.6),
            Math.min(2, def.color[2] * 1.6)
          );
          glow0.place(t.id, { x: wx, y: 0.02, z: wz }, this.tmpMat4, this.tmpColor);
          track("glow");
        }
        continue;
      }

      const targetEnt = tw.targetId != null ? world.getEntity(tw.targetId) : null;
      const hasTarget = !!(targetEnt && targetEnt.has(Position) && !targetEnt.has(Dead));
      let yaw = this.towerYaw.get(t.id);
      if (hasTarget) {
        const tp = targetEnt!.get(Position);
        const desiredYaw = Math.atan2(tp.x - wx, (tp.z ?? tp.y) - wz);
        if (yaw === undefined) yaw = desiredYaw;
        yaw = this.turnToward(yaw, desiredYaw, Game.TURN_RATE * dt);
        this.towerHoldYaw.set(t.id, yaw);
        this.towerIdleT.set(t.id, 0);
      } else {
        const idle = (this.towerIdleT.get(t.id) ?? 0) + dt;
        this.towerIdleT.set(t.id, idle);
        const base = this.towerHoldYaw.get(t.id) ?? 0;
        // Sway amplitude ramps in smoothly after the idle hold delay.
        const ramp = Math.min(1, Math.max(0, (idle - Game.IDLE_HOLD) / 0.8));
        const desiredYaw = base + Math.sin(this.simTime * 1.25 + (t.id % 10) * 0.73) * 0.13 * ramp;
        yaw = yaw === undefined ? desiredYaw : this.turnToward(yaw, desiredYaw, Game.TURN_RATE * dt);
        this.towerHoldYaw.set(t.id, base);
      }
      this.towerYaw.set(t.id, yaw);
      this.tmpQuat.setFromAxisAngle(this.UP_Y, yaw);
      this.tmpVec.set(wx, 0.02, wz);
      this.tmpScale.set(scale, scale, scale);
      this.tmpMat4.compose(this.tmpVec, this.tmpQuat, this.tmpScale);
      this.activeTowerEnts.add(t.id);

      // Brighten tint slightly for each upgrade tier.
      const tierBoost = 1 + tw.tier * 0.14;
      this.tmpColor.setRGB(
        Math.min(1.5, def.color[0] * tierBoost),
        Math.min(1.5, def.color[1] * tierBoost),
        Math.min(1.5, def.color[2] * tierBoost)
      );
      manager.place(t.id, { x: wx, y: 0.02, z: wz }, this.tmpMat4, this.tmpColor);

      // Tier attachments (Lv2 gold / Lv3 radiant), same transform.
      if (tw.tier > 0) {
        const key = `${recipe}|${tw.tier}`;
        const tierManager = this.towers.get(key);
        if (tierManager) {
          tierManager.place(t.id, { x: wx, y: 0.02, z: wz }, this.tmpMat4, this.WHITE);
          track(key);
        }
      }

      // Pulsing muzzle glow, flaring with recoil. Anchor is in tower-local
      // space, so sway-rotate and scale it like every other part.
      const anchor = TOWER_GLOW_ANCHORS[recipe];
      const glowManager = this.towers.get("glow");
      if (anchor && glowManager) {
        const pulse = 0.75 + 0.25 * Math.sin(this.simTime * 3.1 + (t.id % 7));
        const flare = 1 + tw.recoil * 1.6;
        this.tmpVec
          .set(anchor[0], anchor[1], anchor[2])
          .applyQuaternion(this.tmpQuat)
          .multiplyScalar(scale);
        this.tmpVec.x += wx;
        this.tmpVec.y += 0.02;
        this.tmpVec.z += wz;
        const gs = pulse * (1 + tw.recoil * 1.2);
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

    // 4b. Sync hp bars with live enemies.
    this.hpBg.syncActive(this.activeEnemyIds);
    this.hpFg.syncActive(this.activeEnemyIds);

    this.updatePlacementIndicators();

    // --- Life flame & beacon deterioration -------------------------------
    // The shrine flame IS the run's lives: it burns bright at full health,
    // dims + cracks as monsters leak through, and the beacon breaks and the
    // flame goes out when the last life is lost. Restart relights it.
    const ctx = getContext();
    const ratio = Math.max(0, Math.min(1, ctx.lives / this.maxLives));
    const shrine = this.scene.shrine;
    const shrinePos = this.scene.base.parent?.position;

    // A leak: dark rubble puff at the beacon + crack reveal happens below.
    if (ctx.lives < this.prevLives && shrinePos) {
      this.particles.burst(shrinePos.x, 0.5, shrinePos.z, 2.5, 0.4, 0.35, 0.33, 0.38, 8);
    }
    this.prevLives = ctx.lives;

    const lit = ratio > 0;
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
      shrine.crystal.rotation.z = 0.5;
      shrine.crystal.position.y = shrine.crystalBrokenY;
      if (shrinePos) {
        this.particles.burst(shrinePos.x, shrine.topY, shrinePos.z, 4, 0.8, 0.6, 0.62, 0.7, 24);
      }
    }

    // Gently rotate (and hover, while lit) the goal crystal above its shrine.
    this.scene.base.rotation.y = this.simTime * 1.4;
    if (lit) this.scene.base.position.y = shrine.crystalHomeY + Math.sin(this.simTime * 3) * 0.04;

    // Occasional floating golden mote around the goal crystal (only while lit).
    if (lit && Math.random() < dt * 4) {
      const bp = this.scene.base.parent?.position;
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

    this.scene.update?.(this.simTime);

    this.updateTierBadges();
    this.pipeline.render();
  }

  // Projected "Lv N" badges above upgraded towers (gold-rimmed pills).
  private updateTierBadges() {
    const hud = document.getElementById("hud");
    if (!hud) return;
    const cw = this.canvas.clientWidth || window.innerWidth;
    const ch = this.canvas.clientHeight || window.innerHeight;
    const liveUpgraded = new Set<number>();

    for (const t of world.query(Tower, Position)) {
      const tw = t.get(Tower);
      if (tw.tier <= 0) continue;
      liveUpgraded.add(t.id);

      let badge = this.tierBadges.get(t.id);
      if (!badge) {
        badge = document.createElement("div");
        badge.className = "tower-lvl-badge";
        hud.appendChild(badge);
        this.tierBadges.set(t.id, badge);
      }
      const label = `Lv ${tw.tier + 1}`;
      if (badge.textContent !== label) badge.textContent = label;

      const pos = t.get(Position);
      this.tmpVec.set(pos.x, 1.48, pos.z ?? pos.y).project(this.camera.camera);
      const sx = (this.tmpVec.x * 0.5 + 0.5) * cw;
      const sy = (-this.tmpVec.y * 0.5 + 0.5) * ch;
      badge.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -100%)`;
    }

    for (const [id, badge] of this.tierBadges) {
      if (!liveUpgraded.has(id)) {
        badge.remove();
        this.tierBadges.delete(id);
      }
    }
  }
}