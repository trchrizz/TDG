// ECS-to-Render Sync — extracted from game.ts (Phase 2.3).
// Consumes a read-only SimSnapshot (Phase 2.4) each frame and drives all
// instanced render state:
// the enemy fleet (+ HP-bar billboards + death-burst diffs), projectile
// visuals (+ impact diffs), and towers (base mesh, tier attachments, turret
// yaw smoothing, active-ID pruning). Pure code movement from
// game.ts — behavior is byte-for-byte identical.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { InstancedManager, sphereGeometry, bulletGeometry, bombGeometry, frostBoltGeometry, emberLogGeometry } from "./batches.ts";
import { buildTowerLayer, buildTierMesh, TOWER_GLOW_ANCHORS, TOWER_LAYOUT } from "./meshes.ts";
import { EnemyFleet } from "./enemies.ts";
import { AllyFleet } from "./npcs.ts";
import { ShotFX, RESIST_CUE, RESIST_KEYS, type ResistKey } from "./shotfx.ts";
import { FireFX } from "./firefx.ts";
import { SlashFX } from "./slashfx.ts";
import { makeCrystalMaterial, makeNoiseTexture } from "./procedural.ts";
import type { CameraController } from "./camera.ts";
import type { FX } from "./vfx.ts";
import { buildSnapshot } from "../sim/snapshot.ts";
import { DamagePopupSystem, DamageType } from "./damagePopups.ts";
import type { Sim } from "../sim/sim.ts";
import type { GameContext } from "../sim/context.ts";
import type { AudioEngine } from "../audio/audio.ts";
import {
  ENEMY_DEFS,
  TOWER_DEFS,
  BUILDING_DEFS,
  NPC_DEFS,
  HitElement,
  DOT_KINDS,
  type DotKind,
  type EnemyDef,
  type SnapshotBuilding,
  type SnapshotEnemy,
  type SnapshotNpc,
  type SimSnapshot,
} from "../data/types.ts";
import type { SimSnapshot as VictorySnap } from "../data/types.ts";

// DoT popup colour per kind (StatusNormalizationPlan.md §3.5) — the keyed
// replacement for the hardcoded FIRE/FROST pair. The ?? fallback keeps a future
// DotKind from popping as `undefined`.
const DOT_POPUP_TYPE: Record<DotKind, number> = {
  burn: DamageType.FIRE,
  frostbite: DamageType.FROST,
};
const dotPopupType = (kind: DotKind): number => DOT_POPUP_TYPE[kind] ?? DamageType.NORMAL;
// Stand-in "nothing ticks right now" set for flushDotMap (zero allocation).
const NO_DOT_ACTIVE = new Set<number>();

export class EntitySyncController {
  private fleet!: EnemyFleet;
  private allyFleet!: AllyFleet;
  // Buildings: same layer scheme as towers but WITHOUT turret/barrel — the
  // whole mesh (base + lit + tier) is yaw-rotated toward the street. One
  // InstancedManager per "<recipe>|<layer>"; keys live in this.buildings so
  // they never collide with the tower managers.
  private buildings = new Map<string, InstancedManager>();
  // Rune decal on the auto-chosen blocker tile of every guard post: additive,
  // dimmed while idle, bright while any sentry has an enemy bound.
  private blockerDecals!: InstancedManager;
  private activeDecalIds = new Set<number>();
  private activeBuildingIds = new Map<string, Set<number>>();
  private activeNpcIds = new Set<number>();
  // Union of enemy + NPC ids for the SHARED hp-bg/hp-fg bar managers (rev7:
  // entity ids come from the same ECS world, so they can never collide).
  private barIds = new Set<number>();
  // Tiny billboard HP bars: dark backing plate + colored fill.
  private hpBg!: InstancedManager;
  private hpFg!: InstancedManager;
  // One InstancedMesh per projectile visual: cannon shells, tumbling bombs,
  // sniper bullets, and jagged frost lightning.
  private projectiles!: InstancedManager;
  private bombs!: InstancedManager;
  private tracers!: InstancedManager;
  private frostBolts!: InstancedManager;
  // Fire thrower: yaw-oriented burning log (ember projectile visual).
  private embers!: InstancedManager;

  private towers = new Map<string, InstancedManager>();
  private sharedTowerMaterial!: THREE.MeshStandardMaterial;
  // rev8: banner-sway is driven by an explicit per-vertex aWind attribute
  // (meshes.ts) instead of a distance-to-anchor mask — one shared material
  // for all building bases + a shared uTime uniform.
  private buildingBaseMats = new Map<string, THREE.MeshStandardMaterial>();
  private waveTime = { value: 0 };
  private frostMaterial!: THREE.MeshPhysicalMaterial;
  // FROZEN ice-block overlay (FrostPlan v2 Step 8): one glazed-crystal
  // icosahedron per frozen enemy, scaled to the enemy's body height.
  private iceBlocks!: InstancedManager;
  private iceColor = new THREE.Color(0.72, 0.89, 1.0);
  private tierGoldMaterial!: THREE.MeshStandardMaterial;
  private tierRadiantMaterial!: THREE.MeshStandardMaterial;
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
  private prevRecoil = new Map<number, number>();
  // victory sequence (read by Game): last snapshot, where the last enemy fell, cheering flag
  private lastSnap: VictorySnap | null = null;
  private lastDeath: { x: number; z: number } | null = null;
  private cheering = false;
  private prevTier = new Map<number, number>();
  private levelPop = new Map<number, number>();
  // Building-side mirror of the two above: tier rising-edge detection drives
  // the same light-pillar burst + springy size pop on upgrades (rev8 parity).
  private prevBuildingTier = new Map<number, number>();
  private buildingLevelPop = new Map<number, number>();
  private hitBudget = 0;
  // Muzzle bookkeeping: where each tower's barrel tip is RIGHT NOW (with the turret's smoothed yaw),
  // so projectiles that spawn this frame visibly leave the barrel instead of the tower centre.
  private towerMuzzle = new Map<number, { x: number; y: number; z: number; wx: number; wz: number; recoil: number; recipe: string }>();
  // Per projectile: offset from the sim position to the muzzle at spawn; it shrinks to 0 as the
  // shot travels, so it blends onto its real trajectory.
  private projOrigin = new Map<number, { sx: number; sz: number; ox: number; oy: number; oz: number; L: number }>();
  private static readonly VISUAL_RECIPE: Record<string, string> = { bullet: "sniper", bomb: "bomber", frost: "frost", ember: "fireThrowerNpc" };
  // Explicit SFX maps (Docs/Audio.md §5): unknown recipes/visuals are silent
  // no-ops — NEVER default to a generic boom (an unlisted visual would read
  // as a cannon shot). bullet/ember are deliberately absent: they have no
  // dedicated cue (the hit/death cues cover them).
  private static readonly SHOT_SFX: Record<string, string> = {
    cannon: "tower.cannon.shot",
    sniper: "tower.sniper.shot",
    bomber: "tower.bomber.launch",
    frost: "tower.frost.shot",
  };
  private static readonly IMPACT_SFX: Record<string, string> = {
    bomb: "tower.bomber.explosion",
    frost: "tower.frost.impact",
    shell: "tower.cannon.boom",
  };
  private static readonly PROJ_BASE_Y: Record<string, number> = { bomb: 0.5, bullet: 0.55, frost: 0.55, ember: 0.45 };
  private shotFx: ShotFX;
  // Campfire fire: flames/smoke/embers/warmth rings per campfire, burning
  // enemies, ember grabs, log trails, heal sparkles, revive bursts.
  private fireFx: FireFX;
  // Melee slash crescents (Variant B): pooled arcs at the attacker/defender
  // midpoint, triggered by the per-enemy meleeSeq diff — universal
  // monster-vs-NPC attack indication without per-monster animations.
  private slashFx: SlashFX;
  private activeTowerEnts = new Set<number>();
  // Seconds a turret keeps its last firing direction before idling.
  private static readonly IDLE_HOLD = 2.5;
  private static readonly TURN_RATE = 9; // rad/s max turret turn speed
  private activeEnemyIds = new Set<number>();
  private activeProjIds = new Set<number>();
  private activeTowerIds = new Map<string, Set<number>>();

  // Combat-feedback bookkeeping (render-side). Previous-frame snapshots let us
  // detect enemy deaths and projectile impacts to spawn particle bursts.
  private prevEnemyMeta = new Map<
    number,
    { x: number; z: number; r: number; g: number; b: number; defId: string }
  >();
  private prevEnemyHealth = new Map<number, number>();
  // Direct-hit sequence per enemy (sim bumps it per hit, DoT ticks don't):
  // diffing it tells "direct hit this frame" from "burn tick" exactly —
  // no damage-size heuristics.
  private prevEnemyHitSeq = new Map<number, number>();
  // Melee-vs-NPC tracking (Variant B): meleeSeq diff = "this enemy's swing
  // landed"; enemyLunge carries the 0.2 s render-only root lunge toward the
  // bound NPC; npcSnapById caches this frame's NPC positions (syncEnemies
  // runs BEFORE syncNpcs, so the snapshot is the only source).
  private prevEnemyMeleeSeq = new Map<number, number>();
  private enemyLunge = new Map<number, { t: number; dx: number; dz: number }>();
  private npcSnapById = new Map<number, SnapshotNpc>();
  // GPU damage popups + DoT bundling (Docs/damage-popups.md): burn ticks
  // arrive every sim step, so they accumulate per enemy and flush as one
  // orange number every 0.3 s. Direct hits spawn immediately.
  private popups!: DamagePopupSystem;
  // DoT tick bundling (Docs/damage-popups.md), KEYED BY DOTKIND since
  // StatusNormalizationPlan.md §3.5: ticks arrive every sim step, so they
  // accumulate per enemy AND per kind and flush as one colored number every
  // 0.3 s. Direct hits spawn immediately. Inner containers are created lazily
  // per kind and then persist, so the per-frame path allocates nothing.
  private dotAcc = new Map<DotKind, Map<number, { amount: number; since: number }>>();
  // Enemies with THAT DoT ticking right now (rebuilt every frame in
  // syncEnemies): lets flushDotPopups keep a sub-1 residue while the DoT is
  // still active instead of dropping it — Lv1 burn (2 dps) only accrues 0.6
  // per 0.3 s window and would otherwise never reach a whole number.
  private dotActiveNow = new Map<DotKind, Set<number>>();
  // FROZEN enemies this frame — drives the ice-block instanced overlay.
  private frozenNow = new Set<number>();
  // Failed-hard-freeze-roll cue: diffed per enemy like meleeSeq. Kept SEPARATE
  // from the soft-status map (§3.5) — it is diffed against Freeze.resistSeq /
  // SnapshotEnemy.freezeResistSeq, never against StatusResist.
  private prevEnemyFreezeResistSeq = new Map<number, number>();
  // Soft-status resist cues (FrostPlan v2 Phase 4, keyed since §3.5): a
  // resisted fresh slow/DoT roll bumps SnapshotEnemy.resistSeq[key] — diffed
  // per key for the distinct slate-blue / warm-ash spark cues.
  private prevEnemyResistSeq = new Map<number, Map<ResistKey, number>>();
  private prevProjMeta = new Map<number, { x: number; z: number; visual: string; radius: number }>();
  private enemyFlash = new Map<number, number>();
  // NPC bookkeeping: attacking rising-edge (one lunge per swing), hp-drop
  // flashes, death-diff positions and the revive-puff seen-set.
  private prevNpcAttacking = new Map<number, boolean>();
  private prevNpcHealth = new Map<number, number>();
  private prevNpcMeta = new Map<number, { x: number; z: number; r: number; g: number; b: number }>();
  private npcFlash = new Map<number, number>();
  private npcSeen = new Set<number>();
  // Warmth-aura heals: per-NPC accumulator, flushed as one green "+N" +
  // sparkles every 0.5 s (healing arrives as tiny per-tick hp rises).
  private npcHealAcc = new Map<number, { amount: number; since: number; barY: number }>();
  // Campfire building ids currently registered with FireFX (sell/despawn pruning).
  private campfireIds = new Set<number>();
  // Scratch: world position of a fire thrower's throwing hand (handWorld).
  private tmpHand = { x: 0, y: 0, z: 0 };

  constructor(
    threeScene: THREE.Scene,
    private camera: CameraController,
    private particles: FX,
    private sim: Sim,
    // Getter, weil game.ts beim Restart einen neuen ctx erzeugt.
    private getCtx: () => GameContext,
    // Audio cues fire from these render diffs (Docs/Audio.md §5) — sim stays silent.
    private audio: AudioEngine
  ) {
    this.fleet = new EnemyFleet(ENEMY_DEFS, 1024);
    this.allyFleet = new AllyFleet(NPC_DEFS, 64);
    this.shotFx = new ShotFX(this.particles);
    this.fireFx = new FireFX(this.particles);
    this.slashFx = new SlashFX();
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
    // Fire thrower: short charred log with an HDR glowing tip; unlit so the
    // vertex colors read as fire (same trick as the towers' lit layers).
    this.embers = new InstancedManager(
      emberLogGeometry(),
      new THREE.MeshBasicMaterial({ vertexColors: true }),
      256
    );
    this.embers.mesh.frustumCulled = false;
    this.embers.mesh.castShadow = false;
    this.embers.mesh.receiveShadow = false;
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
    // (def.color no longer tints the tower).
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
    // Tier attachments: Lv2 reads as warm polished GOLD, Lv3 as bright
    // RADIANT platinum — no emissive, so dark vertex colors (K.ironDk) stay
    // dark instead of being lifted by the glow.
    this.tierGoldMaterial = new THREE.MeshStandardMaterial({
      vertexColors: true,
      metalness: 0.85,
      roughness: 0.32,
      flatShading: true,
      envMapIntensity: 1.4,
    });
    this.tierRadiantMaterial = new THREE.MeshStandardMaterial({
      vertexColors: true,
      metalness: 0.85,
      roughness: 0.24,
      flatShading: true,
      envMapIntensity: 1.45,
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

    // Explicit per-vertex aWind attribute drives the banner flutter: only
    // vertices tagged with aWind > 0 (the flag cloth) move, so merlons,
    // palisades and poles stay absolutely rigid. The same hook rides the
    // gold/radiant tier materials so the banner trim flutters in sync with
    // the cloth beneath it (base and tier share one instance transform).
    const applyBannerWind = (mat: THREE.MeshStandardMaterial, cacheKey: string) => {
      mat.onBeforeCompile = (shader) => {
        shader.uniforms.uTime = this.waveTime;
        shader.vertexShader = shader.vertexShader
          .replace(
            "#include <common>",
            `#include <common>\nattribute float aWind;\nuniform float uTime;`
          )
          .replace(
            "#include <begin_vertex>",
            `#include <begin_vertex>
            if (aWind > 0.0) {
              float bph = uTime * 3.2 - aWind * 3.5 + transformed.y * 5.0 + instanceMatrix[3][0] * 1.7 + instanceMatrix[3][2] * 2.3;
              transformed.z += sin(bph) * 0.028 * aWind;
              transformed.x += cos(bph * 0.85) * 0.014 * aWind;
              transformed.y += sin(bph * 1.3) * 0.006 * aWind;
            }`
          );
      };
      mat.customProgramCacheKey = () => cacheKey;
    };

    applyBannerWind(this.tierGoldMaterial, "tdg-tier-gold-wind");
    applyBannerWind(this.tierRadiantMaterial, "tdg-tier-radiant-wind");

    const buildingWaveMat = this.sharedTowerMaterial.clone();
    applyBannerWind(buildingWaveMat, "tdg-building-wind");

    // --- Buildings (rev8): guardPost + outpost, base/lit/tier layers only ---
    for (const def of Object.values(BUILDING_DEFS)) {
      const recipe = def.meshRecipe;
      this.buildingBaseMats.set(recipe, buildingWaveMat);

      const baseGeo = buildTowerLayer(recipe, "base");
      if (baseGeo) {
        this.buildings.set(
          `${recipe}|base`,
          new InstancedManager(baseGeo, buildingWaveMat, 64)
        );
      }
      const litGeo = buildTowerLayer(recipe, "lit");
      if (litGeo) {
        const mgr = new InstancedManager(litGeo, this.towerLitMaterial, 64);
        mgr.mesh.castShadow = false;
        mgr.mesh.receiveShadow = false;
        this.buildings.set(`${recipe}|lit`, mgr);
      }
      for (let tier = 1; tier <= 2; tier++) {
        const geo = buildTierMesh(recipe, tier);
        if (!geo) continue;
        this.buildings.set(
          `${recipe}|${tier}`,
          new InstancedManager(
            geo,
            tier === 1 ? this.tierGoldMaterial : this.tierRadiantMaterial,
            64
          )
        );
      }
    }
    // Blocker-tile rune decal: flat ring + center stud, additive.
    // NOTE: mergeGeometries requires a CONSISTENT index state — the torus is
    // indexed while the octahedron is not, so de-index the ring first
    // (otherwise the merge returns null and the manager renders garbage).
    const decalRing = new THREE.TorusGeometry(0.26, 0.028, 4, 18).toNonIndexed();
    decalRing.rotateX(Math.PI / 2);
    const decalStud = new THREE.OctahedronGeometry(0.09);
    decalStud.scale(1, 0.25, 1);
    this.blockerDecals = new InstancedManager(
      mergeGeometries([decalRing, decalStud], false)!,
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
      }),
      64
    );
    this.blockerDecals.mesh.castShadow = false;
    this.blockerDecals.mesh.receiveShadow = false;
    this.blockerDecals.mesh.renderOrder = 2;

    // FROZEN ice blocks (FrostPlan v2 Step 8): fresh crystal material —
    // this.frostMaterial has vertexColors enabled for tower geometry, which
    // an icosahedron without color attributes cannot use.
    this.iceBlocks = new InstancedManager(
      new THREE.IcosahedronGeometry(1, 0),
      makeCrystalMaterial(0x9ad4ff),
      256
    );
    this.iceBlocks.mesh.castShadow = false;
    this.iceBlocks.mesh.receiveShadow = false;

    threeScene.add(
      ...this.fleet.meshes,
      ...this.allyFleet.meshes,
      this.slashFx.group,
      this.hpBg.mesh,
      this.hpFg.mesh,
      this.projectiles.mesh,
      this.bombs.mesh,
      this.tracers.mesh,
      this.frostBolts.mesh,
      this.embers.mesh,
      this.blockerDecals.mesh,
      this.iceBlocks.mesh,
      ...[...this.towers.values()].map((m) => m.mesh),
      ...[...this.buildings.values()].map((m) => m.mesh)
    );

    // Damage popups: one InstancedBufferGeometry for all digits of all
    // numbers (1 draw call). Lives here because syncEnemies() already owns
    // the hp-diff detection that spawns them.
    this.popups = new DamagePopupSystem(threeScene, 600);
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
    // Slow tint reads the dedicated `slow` snapshot field (FrostPlan v2
    // Step 2 split).
    if (e.slow) {
      color.lerp(new THREE.Color(0.45, 0.85, 1.0), Math.min(1, e.slow.factor * 0.8));
    }
    // Burning pulse reads the unified `dots` record (§3.5). Only the fire kind
    // tints the body — frostbite's visual signal is the freeze tint below.
    if (e.dots?.burn) {
      const pulse = 0.5 + 0.5 * Math.sin(this.simTime * 12 + e.id);
      color.lerp(new THREE.Color(1.0, 0.45, 0.15), 0.55 * pulse);
    }
    // Freeze-meter tint (FrostPlan v2 Step 8): enemies build toward a
    // freeze visibly — pale blue-white grows with the meter, full when
    // FROZEN.
    if (e.frozen || e.freezeMeter > 0) {
      color.lerp(
        new THREE.Color(0.82, 0.93, 1.0),
        e.frozen ? 0.75 : Math.min(1, e.freezeMeter) * 0.55
      );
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
    this.prevEnemyHitSeq.clear();
    this.prevEnemyMeleeSeq.clear();
    this.enemyLunge.clear();
    this.npcSnapById.clear();
    this.prevProjMeta.clear();
    this.enemyFlash.clear();
    this.towerYaw.clear();
    this.towerHoldYaw.clear();
    this.towerIdleT.clear();
    this.prevRecoil.clear();
    this.prevTier.clear();
    this.levelPop.clear();
    this.prevBuildingTier.clear();
    this.buildingLevelPop.clear();
    this.towerMuzzle.clear();
    this.projOrigin.clear();
    this.activeTowerEnts.clear();
    this.prevNpcAttacking.clear();
    this.prevNpcHealth.clear();
    this.prevNpcMeta.clear();
    this.npcFlash.clear();
    this.npcSeen.clear();
    this.activeNpcIds.clear();
    this.activeDecalIds.clear();
    // Damage popups: drop pending DoT residue and clear all live slots —
    // old numbers would otherwise hover ~0.8 s over the empty map.
    this.dotAcc.clear();
    this.dotActiveNow.clear();
    this.frozenNow.clear();
    this.prevEnemyFreezeResistSeq.clear();
    this.prevEnemyResistSeq.clear();
    this.popups.reset();
    // Campfire fire + heal accumulators: world reset drops every emitter.
    this.npcHealAcc.clear();
    this.campfireIds.clear();
    this.fireFx.clear();
    this.slashFx.reset();
    for (const set of this.activeBuildingIds.values()) set.clear();
    this.allyFleet.clear();
  }

  update(dt: number, simTime: number) {
    this.simTime = simTime;
    // Advance the GPU popup clock (single uTime uniform; buffer uploads are
    // triggered directly by popups.spawn/reset).
    this.popups.update(dt);
    // Campfire flames/smoke/embers/warmth rings. Burning enemies, ember
    // grabs, trails and sparkles are fed by the sync passes below.
    this.fireFx.update(dt);
    // Melee slash crescents decay on their own clock (spawned by syncEnemies).
    this.slashFx.update(dt);
    const snap = buildSnapshot(this.sim, this.getCtx());
    if (snap.generation !== this.lastGeneration) {
      this.lastGeneration = snap.generation;
      this.resetBookkeeping();
    }

    this.hitBudget = 0; // cap hit sparks per frame so a swarm cannot flood the FX pools

    // Decay active hit flashes.
    for (const [id, remaining] of this.enemyFlash) {
      const next = remaining - dt;
      if (next <= 0) this.enemyFlash.delete(id);
      else this.enemyFlash.set(id, next);
    }

    this.lastSnap = snap;
    // where did the last enemy fall? (victory kill-cam; read BEFORE syncEnemies forgets the enemy)
    for (const d of snap.deaths) {
      const dd = d as { id?: number; enemyId?: number; x?: number; z?: number };
      const meta = this.prevEnemyMeta.get(dd.id ?? dd.enemyId ?? -1);
      const x = dd.x ?? meta?.x;
      const z = dd.z ?? meta?.z;
      if (x !== undefined && z !== undefined) this.lastDeath = { x, z };
    }
    this.syncEnemies(snap, dt);
    // rev9b: killing blows — the entity is gone from snap.enemies (despawned
    // in the same step), so spawn the popup from the death log at the
    // enemy's last position instead. The death log carries the matchup cue
    // (beforeScaling Step 7), so a super/resisted kill reads on the number.
    for (const d of snap.deaths) {
      // Death SFX keyed by enemy defId (death.grunt / runner / tank / boss).
      // Uses the death log, NOT the despawn diff, so beacon leaks stay silent;
      // unknown ids are silent no-ops inside the engine.
      // KNOWN GAP (report): DoT kills — cleanup.ts turns HP <= 0 into Dead
      // WITHOUT pushing to ctx.deathEvents — never reach this log, so
      // burn/frostbite kills stay silent until a kill-only/no-popup death
      // event is added. Do NOT push DoT kills into deathEvents here: those
      // entries spawn damage popups.
      this.audio.play(`death.${d.defId}`);
      const type = d.crit
        ? DamageType.CRIT
        : d.element === HitElement.FIRE
          ? DamageType.FIRE
          : d.element === HitElement.ICE
            ? DamageType.FROST
            : DamageType.NORMAL;
      this.popups.spawn(
        d.x,
        this.fleet.hpBarY(d.defId) + 0.35,
        d.z,
        d.damage,
        type,
        d.hitEffectiveness ?? 0
      );
    }
    this.flushDotPopups();

    // 4. Towers. Layers: static stone BASE, aiming TURRET (+ tier attachments and unlit LIT
    // parts), BARREL that slides back on recoil. Runs BEFORE the projectile sync: new shots
    // start at this frame's muzzle position.
    this.syncTowers(snap, dt);
    this.syncProjectiles(snap);

    // 4a. Buildings (rev8): guard posts + outposts, rotated toward the street.
    this.waveTime.value = this.simTime;
    this.syncBuildings(snap, dt);

    // 4b. Friendly NPCs (rev8): sentries + raiders with shared HP bars.
    this.syncNpcs(snap, dt);

    // 4c. Sync hp bars with live enemies AND npcs (shared managers, rev7).
    this.barIds.clear();
    for (const id of this.activeEnemyIds) this.barIds.add(id);
    for (const id of this.activeNpcIds) this.barIds.add(id);
    this.hpBg.syncActive(this.barIds);
    this.hpFg.syncActive(this.barIds);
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
    // Rebuild the per-kind "ticking now" membership. The inner sets persist
    // across frames, so clearing them by iteration allocates nothing.
    for (const set of this.dotActiveNow.values()) set.clear();
    this.frozenNow.clear();
    // This frame's NPC positions: syncEnemies runs BEFORE syncNpcs, and the
    // melee facing/lunge needs the bound NPC's current spot.
    this.npcSnapById.clear();
    for (const n of snap.npcs) this.npcSnapById.set(n.id, n);
    for (const e of snap.enemies) {
      this.activeEnemyIds.add(e.id);
      const def = ENEMY_DEFS[e.defId];

      const hp = e.hp;
      const prevHp = this.prevEnemyHealth.get(e.id);
      if (prevHp !== undefined && hp < prevHp) {
        this.enemyFlash.set(e.id, 0.07);
        // Damage popup (Docs/damage-popups.md): the sim marks every direct
        // hit with hitSeq/hitElement/hitEffectiveness; DoT ticks leave
        // hitSeq untouched, so a seq change means "direct hit this frame"
        // (colored by element: frost = ice blue, burn = fire red; the
        // hitEffectiveness cue — beforeScaling Step 7 — lands super hits
        // bigger/whiter and resisted hits smaller/grayer), anything else on
        // a burning enemy is a DoT tick bundled into the 0.3 s accumulator.
        const drop = prevHp - hp;
        const prevSeq = this.prevEnemyHitSeq.get(e.id) ?? 0;
        if (e.hitSeq !== prevSeq) {
          // Direct-hit SFX (deliberately outside the hitBudget cap so spark
          // limits never starve audio — the engine's cooldown/voice caps do).
          this.audio.play("hit.physical");
          const type =
            e.hitCrit === 1
              ? DamageType.CRIT
              : e.hitElement === HitElement.FIRE
                ? DamageType.FIRE
                : e.hitElement === HitElement.ICE
                  ? DamageType.FROST
                  : DamageType.NORMAL;
          this.popups.spawn(
            e.x,
            this.fleet.hpBarY(e.defId) + 0.35,
            e.z,
            drop,
            type,
            e.hitEffectiveness ?? 0
          );
          // Hit sparks at the enemy mid-body: only on direct hits (hitSeq
          // change), never on bundled DoT ticks, and budget-capped per frame.
          // Element-aware tint: a direct hit landing on a burning enemy keeps
          // the fire palette; frost direct hits carry HitElement.ICE instead.
          if (this.hitBudget < 10) {
            this.hitBudget++;
            this.shotFx.hit(
              e.x,
              this.fleet.hpBarY(e.defId) * 0.55,
              e.z,
              drop / Math.max(1, e.hpMax),
              e.dots?.burn ? "burn" : e.hitElement === HitElement.ICE ? "frostbite" : null
            );
          }
        } else {
          // DoT ticks (hitSeq untouched): bundle per kind. An enemy with
          // several active dots splits the drop by each kind's RAW dps ratio,
          // so fire and frost keep their own colored popups (review fix #8).
          // EXACT REMAINDER on the last positive entry (`drop - assigned`) —
          // identical arithmetic to the old 2-kind split and drift-free for N.
          const dots = e.dots;
          if (dots) {
            // DoT tick SFX: burn sizzles, frostbite crackles. Checked
            // INDEPENDENTLY (not else-if) so an enemy with both dots ticking
            // triggers each cue's own cooldown; the 90 ms / 2-voice limits
            // keep bursts readable.
            if (dots.burn && dots.burn.damagePerSecond > 0) this.audio.play("status.burn");
            if (dots.frostbite && dots.frostbite.damagePerSecond > 0) this.audio.play("status.frostbite");
            let total = 0;
            let positives = 0;
            for (const kind of DOT_KINDS) {
              const d = dots[kind];
              if (d && d.damagePerSecond > 0) {
                total += d.damagePerSecond;
                positives++;
              }
            }
            if (total > 0) {
              let assigned = 0;
              let seen = 0;
              for (const kind of DOT_KINDS) {
                const d = dots[kind];
                if (!d || d.damagePerSecond <= 0) continue;
                seen++;
                if (seen === positives) {
                  this.addDotAmount(this.dotAccFor(kind), e.id, drop - assigned);
                } else {
                  const share = drop * (d.damagePerSecond / total);
                  assigned += share;
                  this.addDotAmount(this.dotAccFor(kind), e.id, share);
                }
              }
            }
          }
        }
      }
      this.prevEnemyHitSeq.set(e.id, e.hitSeq);

      this.prevEnemyMeta.set(e.id, {
        x: e.x,
        z: e.z,
        r: def.color[0],
        g: def.color[1],
        b: def.color[2],
        defId: e.defId,
      });
      this.prevEnemyHealth.set(e.id, hp);

      // Failed freeze roll (FrostPlan v2 Step 8): the sim bumps resistSeq
      // and pauses the meter — diff it for a visible ICE spark cue instead
      // of a silent meter reset. Phase 4: dedicated bright icy white-cyan
      // palette ("freezeresist") so the cue never reads like a landed hit.
      const prevResist = this.prevEnemyFreezeResistSeq.get(e.id) ?? 0;
      if (e.freezeResistSeq !== prevResist) {
        this.prevEnemyFreezeResistSeq.set(e.id, e.freezeResistSeq);
        // A failed freeze roll is a RESIST, not a thaw/shatter. freeze.break
        // belongs on real frozen true→false transitions (not diffed yet —
        // hook it onto the ice-block disappearance later); status.resist is
        // the correct cue here.
        this.audio.play("status.resist"); // outside the spark budget cap
        if (this.hitBudget < 10) {
          this.hitBudget++;
          this.shotFx.hit(e.x, this.fleet.hpBarY(e.defId) * 0.55, e.z, 0.15, "freezeresist");
        }
      }

      // Soft-status resist cues (FrostPlan v2 Phase 4, keyed since
      // StatusNormalizationPlan.md §3.5): a resisted fresh slow/DoT roll bumps
      // its seq — diff every key for the muted slate-blue (slow) / smoky
      // warm-ash (burn) spark cues. The map is SPARSE (a key appears only once
      // its seq > 0), so `?? 0` on both sides keeps the diff exact. Budget-
      // capped like every hit cue.
      const prevCues = this.prevEnemyResistSeq.get(e.id);
      // At most ONE status.resist per enemy per frame (several keys can bump
      // in the same tick; the cooldown/voice caps would swallow the rest,
      // but an explicit flag keeps the intent clear). Seqs of ALL changed
      // keys are still recorded so nothing re-fires next frame.
      let resistCuePlayed = false;
      for (const key of RESIST_KEYS) {
        const seq = e.resistSeq?.[key] ?? 0;
        if (seq === (prevCues?.get(key) ?? 0)) continue;
        let cues = prevCues;
        if (!cues) {
          cues = new Map();
          this.prevEnemyResistSeq.set(e.id, cues);
        }
        cues.set(key, seq);
        if (!resistCuePlayed) {
          resistCuePlayed = true;
          this.audio.play("status.resist"); // outside the spark budget cap
        }
        if (this.hitBudget < 10) {
          this.hitBudget++;
          this.shotFx.hit(e.x, this.fleet.hpBarY(e.defId) * 0.55, e.z, 0.15, RESIST_CUE[key]);
        }
      }

      // Melee-vs-NPC (Variant B): the sim bumps meleeSeq on every landed
      // swing — diffing it is an exact per-attacker trigger (several
      // monsters can hit one NPC). The lunge is a render-only offset toward
      // the bound NPC; sim positions stay untouched, and while bound the
      // enemy faces its target instead of its (frozen) travel heading.
      let renderX = e.x;
      let renderZ = e.z;
      let yOff = 0;
      let faceYaw: number | null = null;
      const boundNpc =
        e.engagedNpcId != null ? this.npcSnapById.get(e.engagedNpcId) : undefined;
      if (boundNpc) faceYaw = Math.atan2(boundNpc.x - e.x, boundNpc.z - e.z);
      const prevMelee = this.prevEnemyMeleeSeq.get(e.id) ?? 0;
      if (e.meleeSeq !== prevMelee) {
        this.prevEnemyMeleeSeq.set(e.id, e.meleeSeq);
        // Outside `if (boundNpc)` so snapshot ordering can't drop the swing cue.
        this.audio.play("melee.slash");
        if (boundNpc) {
          const dx = boundNpc.x - e.x;
          const dz = boundNpc.z - e.z;
          const d = Math.hypot(dx, dz) || 1;
          this.enemyLunge.set(e.id, { t: 1, dx: dx / d, dz: dz / d });
          // Slash crescent + impact sparks at the attacker/defender midpoint.
          const mx = (e.x + boundNpc.x) * 0.5;
          const mz = (e.z + boundNpc.z) * 0.5;
          this.slashFx.slash(mx, mz, dx / d, dz / d, e.meleeSeq);
          this.shotFx.hit(mx, 0.42, mz, 0.12, null);
        }
      }
      const lunge = this.enemyLunge.get(e.id);
      if (lunge) {
        lunge.t -= dt / 0.2; // 0.20 s out-and-back
        if (lunge.t <= 0) {
          this.enemyLunge.delete(e.id);
        } else {
          const arc = Math.sin(lunge.t * Math.PI); // 0 → 1 → 0
          renderX += lunge.dx * arc * 0.28;
          renderZ += lunge.dz * arc * 0.28;
          yOff = arc * 0.09;
        }
      }

      this.fleet.upsert(
        e.id,
        def,
        renderX,
        renderZ,
        this.enemyColor(e, def),
        (this.enemyFlash.get(e.id) ?? 0) / 0.07,
        faceYaw,
        yOff,
        e.frozen,
        e.element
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

      // DoT membership + body FX, rebuilt every frame from the keyed record
      // (§3.5). burn + slow + frostbite can all be active at once, and
      // flushDotPopups needs the per-kind sets to decide whether to keep a
      // sub-1 residue. fireFx.dotFx is a deliberate no-op for kinds without
      // body FX, so a future DotKind needs ZERO changes here.
      if (e.dots) {
        for (const kind of DOT_KINDS) {
          const d = e.dots[kind];
          if (!d || d.damagePerSecond <= 0) continue;
          this.dotActiveFor(kind).add(e.id);
          this.fireFx.dotFx(kind, e.id, e.x, this.fleet.hpBarY(e.defId) * 0.5, e.z, d.stacks, dt);
        }
      }

      // Frosted shimmer around slowed enemies (dedicated `slow` field since
      // the Status split); emit intensity scales with the freeze meter so
      // the freeze payoff builds visually (FrostPlan v2 Step 8).
      if (e.slow) {
        this.particles.frostAura(e.x, e.z, dt, 0.35 + 0.65 * Math.min(1, e.freezeMeter));
      }
      // FROZEN: glazed-crystal ice block over the body. The walk cycle
      // stops automatically (positions stop changing); the block scales
      // with the enemy's hpBarY so big enemies get big blocks.
      if (e.frozen) {
        this.frozenNow.add(e.id);
        const barY = this.fleet.hpBarY(e.defId);
        this.iceBlocks.upsert(e.id, { x: e.x, y: barY * 0.5, z: e.z }, this.iceColor, barY * 0.62);
      }
    }
    this.fleet.syncActive(this.activeEnemyIds);
    this.iceBlocks.syncActive(this.frozenNow);

    // Spawn death burst when an enemy disappears from the active set.
    for (const [id, meta] of this.prevEnemyMeta) {
      if (!this.activeEnemyIds.has(id)) {
        this.particles.enemyDeath(meta.x, meta.z, meta.r, meta.g, meta.b);
        // Pending DoT residue PER KIND (FrostPlan v2 Step 8 + §3.5): show the
        // killing number in its own color instead of swallowing the last 0.3 s
        // of tick damage.
        for (const kind of DOT_KINDS) {
          const acc = this.dotAcc.get(kind);
          const pending = acc?.get(id);
          if (!pending) continue;
          const final = Math.round(pending.amount);
          if (final >= 1) {
            this.popups.spawn(
              meta.x,
              this.fleet.hpBarY(meta.defId) + 0.35,
              meta.z,
              final,
              dotPopupType(kind)
            );
          }
          acc!.delete(id);
        }
        this.prevEnemyMeta.delete(id);
        this.prevEnemyHealth.delete(id);
        this.prevEnemyHitSeq.delete(id);
        this.prevEnemyMeleeSeq.delete(id);
        this.prevEnemyFreezeResistSeq.delete(id);
        this.prevEnemyResistSeq.delete(id);
        this.enemyLunge.delete(id);
        this.enemyFlash.delete(id);
      }
    }
  }

  // --- victory sequence API (used by Game) ---
  getSnapshot(): VictorySnap | null {
    return this.lastSnap;
  }

  getLastDeath(): { x: number; z: number } | null {
    return this.lastDeath;
  }

  setCheering(on: boolean) {
    this.cheering = on;
  }

  /** every tower hops once (re-uses the level-up spring) */
  popTowers() {
    if (!this.lastSnap) return;
    for (const t of this.lastSnap.towers) this.levelPop.set(t.id, 0);
  }

  // Damage-popup accessibility settings (main-menu sliders): forwarded from
  // Game.setPopupScale / Game.setPopupPerspective.
  setPopupScale(scale: number): void {
    this.popups.setScale(scale);
  }

  setPopupPerspective(factor: number): void {
    this.popups.setPerspectiveCompensation(factor);
  }

  // DEV-only stress test (F9, gated in main.tsx): spawn `count` popups over
  // random live enemies with mixed types — verifies the single-draw-call
  // path under AoE-level fire without needing an actual wave. Falls back to
  // the map center when no enemies are alive.
  debugSpawnPopups(count = 150): void {
    const types = [DamageType.NORMAL, DamageType.CRIT, DamageType.FIRE, DamageType.FROST];
    const metas = [...this.prevEnemyMeta.values()];
    const cx = this.getCtx().map.width / 2;
    const cz = this.getCtx().map.height / 2;
    for (let i = 0; i < count; i++) {
      const meta = metas.length > 0 ? metas[(Math.random() * metas.length) | 0] : null;
      const x = meta ? meta.x : cx;
      const z = meta ? meta.z : cz;
      const y = meta ? this.fleet.hpBarY(meta.defId) + 0.35 : 1.5;
      const damage = 5 + Math.floor(Math.random() * 995);
      this.popups.spawn(x, y, z, damage, types[(Math.random() * types.length) | 0]);
    }
  }

  // Per-kind inner containers — created lazily, then persistent (one Map/Set
  // per DotKind for the whole session, so nothing allocates per frame).
  private dotAccFor(kind: DotKind) {
    let m = this.dotAcc.get(kind);
    if (!m) {
      m = new Map();
      this.dotAcc.set(kind, m);
    }
    return m;
  }
  private dotActiveFor(kind: DotKind) {
    let s = this.dotActiveNow.get(kind);
    if (!s) {
      s = new Set();
      this.dotActiveNow.set(kind, s);
    }
    return s;
  }

  // Flush bundled DoT popups for EVERY active kind (details on flushDotMap
  // below). FrostPlan v2 Step 8 + §3.5: fire and frost ticks never mix colors.
  private flushDotPopups() {
    for (const kind of DOT_KINDS) {
      const acc = this.dotAcc.get(kind);
      if (!acc) continue;
      this.flushDotMap(acc, this.dotActiveNow.get(kind) ?? NO_DOT_ACTIVE, dotPopupType(kind));
    }
  }

  // Shared flush for every per-kind DoT accumulator: whole numbers only (a 0.4
  // residue would pop as "0"), remainder stays for the next window. A sub-1
  // residue is kept WHILE the DoT is still active (`activeNow`) — low-dps
  // ticks like frostbite (1.2 dps = 0.36 per 0.3 s window) would otherwise
  // never reach a whole number. The entry is only dropped once the DoT is
  // gone: keeping it past expiry would let a stale `since` timestamp
  // instantly flush an inflated popup on the next episode.
  private flushDotMap(
    acc: Map<number, { amount: number; since: number }>,
    activeNow: Set<number>,
    type: number
  ) {
    for (const [id, acc2] of acc) {
      if (this.simTime - acc2.since < 0.3) continue;
      const whole = Math.floor(acc2.amount);
      if (whole >= 1) {
        const meta = this.prevEnemyMeta.get(id);
        if (meta) {
          this.popups.spawn(
            meta.x,
            this.fleet.hpBarY(meta.defId) + 0.35,
            meta.z,
            whole,
            type
          );
        }
        acc2.amount -= whole;
        acc2.since = this.simTime;
      } else if (!activeNow.has(id)) {
        // DoT expired: the sub-1 residue is real damage but not worth a
        // popup — drop it (and the stale `since` with it).
        acc.delete(id);
      }
      // Still ticking with < 1 accrued: keep the residue — the window check
      // re-runs every frame and the amount grows until it can flush.
    }
  }

  // Shared DoT accumulator add (one per-kind map).
  private addDotAmount(
    acc: Map<number, { amount: number; since: number }>,
    id: number,
    amount: number
  ) {
    const cur = acc.get(id);
    if (cur) cur.amount += amount;
    else acc.set(id, { amount, since: this.simTime });
  }

  private syncProjectiles(snap: SimSnapshot) {
    // 2. Projectiles — each tower's payload gets its own visual:
    // cannon = iron shell, bomber = tumbling bomb, sniper = bullet bolt,
    // frost = flickering icy lightning.
    this.activeProjIds.clear();
    for (const p of snap.projectiles) {
      this.activeProjIds.add(p.id);
      const z = p.z;

      // Where does this shot start visually? The sim spawns it at the tower centre; we pin the
      // first frame to the barrel tip of the tower that just fired (nearest tower of the matching
      // type, preferring one with fresh recoil) and let the offset fade out over the first
      // stretch of flight. Also fixes the start height (the sniper's barrel is far above 0.55).
      const baseY = EntitySyncController.PROJ_BASE_Y[p.visual] ?? 0.45;
      let origin = this.projOrigin.get(p.id);
      if (!origin) {
        const recipe = EntitySyncController.VISUAL_RECIPE[p.visual] ?? "cannon";
        if (p.visual === "ember") {
          // Release sync: the heave plays on the frame the log actually
          // spawns — the NPC "attacking" rising edge is only the 0.15 s
          // windup, so syncNpcs deliberately does NOT cue here.
          this.audio.play("npc.fireThrower");
          // Thrown log: the visual start is the THROWING HAND, not a tower
          // muzzle — the nearest fire-thrower NPC (VISUAL_RECIPE maps the
          // visual to its NPC defId), same offset blend as the tower path.
          // The hand slot exists from the previous frame's upsert; if the
          // thrower is brand new, fall back to the sim start position.
          let thrower: SnapshotNpc | null = null;
          let bestD = 1.2;
          for (const n of snap.npcs) {
            if (n.defId !== recipe) continue;
            const d = Math.hypot(n.x - p.x, n.z - z);
            if (d < bestD) {
              bestD = d;
              thrower = n;
            }
          }
          if (thrower && this.allyFleet.handWorld(thrower.id, this.tmpHand)) {
            origin = {
              sx: p.x,
              sz: z,
              ox: this.tmpHand.x - p.x,
              oy: this.tmpHand.y - baseY,
              oz: this.tmpHand.z - z,
              L: 0.8 + 0.8 * bestD,
            };
          } else {
            origin = { sx: p.x, sz: z, ox: 0, oy: 0, oz: 0, L: 1 };
          }
        } else {
          let best: { x: number; y: number; z: number } | null = null;
          let bestScore = Infinity;
          for (const m of this.towerMuzzle.values()) {
            if (m.recipe !== recipe) continue;
            const d = Math.hypot(m.wx - p.x, m.wz - z);
            if (d > 3.2) continue; // the sim may already have advanced the shot a tick or two
            const score = d - (m.recoil > 0.5 ? 1.5 : 0);
            if (score < bestScore) {
              bestScore = score;
              best = m;
            }
          }
          origin = best
            ? {
                sx: p.x,
                sz: z,
                ox: best.x - p.x,
                oy: best.y - baseY,
                oz: best.z - z,
                L: 0.8 + 0.8 * Math.hypot(best.x - p.x, best.z - z),
              }
            : { sx: p.x, sz: z, ox: 0, oy: 0, oz: 0, L: 1 };
        }
        this.projOrigin.set(p.id, origin);
      }
      const u = Math.min(1, Math.hypot(p.x - origin.sx, z - origin.sz) / origin.L);
      const k = 1 - u * u * (3 - 2 * u); // 1 at the muzzle -> 0 on the real path
      const px = p.x + origin.ox * k;
      const pz = z + origin.oz * k;
      const py = baseY + origin.oy * k;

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
          this.tmpVec.set(px, py, pz);
          this.tmpMat4.compose(this.tmpVec, this.tmpQuat, this.tmpScale);
          this.bombs.place(p.id, this.tmpVec, this.tmpMat4, this.WHITE);
          break;
        }
        case "bullet":
          // Fiery crimson-gold bolt for the red-gold sniper beam.
          this.renderBolt(this.tracers, p.id, { x: px, z: pz }, { dx: p.dx, dy: p.dy }, py, 1.8, 0.38, 0.14);
          break;
        case "frost":
          this.renderBolt(this.frostBolts, p.id, { x: px, z: pz }, { dx: p.dx, dy: p.dy }, py, 0.55, 0.85, 1, true);
          break;
        case "ember": {
          // Thrown burning log: yaw-aligned to the flight direction (the
          // geometry's +Z is the glowing tip), half-sine arc over the first
          // 2.4 tiles of travel, ember tail behind it.
          const dTrav = Math.hypot(p.x - origin.sx, z - origin.sz);
          const pyArc = py + Math.sin(Math.min(1, dTrav / 2.4) * Math.PI) * 0.3;
          this.tmpQuat.setFromAxisAngle(this.UP_Y, Math.atan2(p.dx, p.dy));
          this.tmpScale.set(1, 1, 1);
          this.tmpVec.set(px, pyArc, pz);
          this.tmpMat4.compose(this.tmpVec, this.tmpQuat, this.tmpScale);
          this.embers.place(p.id, this.tmpVec, this.tmpMat4, this.WHITE);
          this.fireFx.trail(px, pyArc, pz);
          break;
        }
        default:
          // Cannon shell: dark iron ball on a flat arc height.
          this.projectiles.upsert(p.id, { x: px, y: py, z: pz }, this.WHITE);
          break;
      }
      this.particles.projectile(p.visual, p.id, px, pz, py);
    }
    this.projectiles.syncActive(this.activeProjIds);
    this.bombs.syncActive(this.activeProjIds);
    this.tracers.syncActive(this.activeProjIds);
    this.frostBolts.syncActive(this.activeProjIds);
    this.embers.syncActive(this.activeProjIds);
    this.particles.syncProjectiles(this.activeProjIds);

    // Impact VFX when a projectile disappears from the active set — each
    // tower's payload gets its own signature hit effect.
    for (const [id, meta] of this.prevProjMeta) {
      if (!this.activeProjIds.has(id)) {
        this.particles.impact(meta.visual, meta.x, meta.z, meta.radius);
        // Impact SFX per payload via the explicit IMPACT_SFX map: bomb
        // explodes, frost cracks, the cannon shell booms. Bullets, thrown
        // embers and any unknown visual are silent no-ops — never a default.
        const impactSfx = EntitySyncController.IMPACT_SFX[meta.visual];
        if (impactSfx) this.audio.play(impactSfx);
        this.prevProjMeta.delete(id);
        this.projOrigin.delete(id);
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

      // Upgrade: burst of light + a springy size pop that settles into the new tier size
      const prevT = this.prevTier.get(t.id);
      this.prevTier.set(t.id, t.tier);
      if (prevT !== undefined && t.tier > prevT) {
        this.levelPop.set(t.id, 0);
        this.shotFx.levelUp(wx, wz, t.tier);
      }
      let pop = 1;
      const popT = this.levelPop.get(t.id);
      if (popT !== undefined) {
        const nt = popT + dt;
        if (nt > 0.9) this.levelPop.delete(t.id);
        else this.levelPop.set(t.id, nt);
        pop = 1 + 0.2 * Math.exp(-5 * nt) * Math.sin(16 * nt);
      }
      const tierScale = (1 + t.tier * 0.06) * pop;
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

      // Muzzle glow orb removed (anchor kept for shot effects below)
      const anchor = TOWER_GLOW_ANCHORS[recipe];

      // Remember where the barrel tip is right now (turret yaw as displayed, scaled by tier/pop),
      // so projectiles spawning this frame can start at the muzzle instead of the tower centre.
      if (anchor) {
        this.tmpVec3.set(anchor[0], anchor[1], anchor[2]).applyQuaternion(this.tmpQuat).multiplyScalar(tierScale);
        let mu = this.towerMuzzle.get(t.id);
        if (!mu) {
          mu = { x: 0, y: 0, z: 0, wx, wz, recoil: 0, recipe };
          this.towerMuzzle.set(t.id, mu);
        }
        mu.x = tx + this.tmpVec3.x;
        mu.y = ty + this.tmpVec3.y;
        mu.z = tz + this.tmpVec3.z;
        mu.wx = wx;
        mu.wz = wz;
        mu.recoil = t.recoil;
        mu.recipe = recipe;
      }

      // Shot effects: a fresh shot is a sharp rise of the recoil value. The muzzle is the glow
      // anchor (turret-local); frost has no barrel, so it fires toward its target instead.
      const prev = this.prevRecoil.get(t.id) ?? 0;
      this.prevRecoil.set(t.id, t.recoil);
      if (anchor && t.recoil > prev + 0.25) {
        // Shot SFX on the recoil rising edge (same trigger as the muzzle FX),
        // via the explicit SHOT_SFX map — unknown recipes are silent no-ops.
        const shotSfx = EntitySyncController.SHOT_SFX[recipe];
        if (shotSfx) this.audio.play(shotSfx);
        const lift = layout?.lift ?? 0;
        let dx = Math.sin(yaw) * Math.cos(lift);
        let dy = Math.sin(lift);
        let dz = Math.cos(yaw) * Math.cos(lift);
        if (layout?.spin && t.targetX != null) {
          const ax = t.targetX - wx;
          const az = t.targetZ! - wz;
          const l = Math.hypot(ax, az) || 1;
          dx = (ax / l) * 0.98;
          dy = 0.15;
          dz = (az / l) * 0.98;
        }
        this.tmpVec3.set(anchor[0], anchor[1], anchor[2]).applyQuaternion(this.tmpQuat).multiplyScalar(tierScale);
        this.shotFx.fire({
          recipe,
          tier: t.tier,
          mx: tx + this.tmpVec3.x,
          my: ty + this.tmpVec3.y,
          mz: tz + this.tmpVec3.z,
          dx,
          dy,
          dz,
          bx: wx,
          bz: wz,
        });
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
        this.prevRecoil.delete(id);
        this.prevTier.delete(id);
        this.levelPop.delete(id);
        this.towerMuzzle.delete(id);
      }
    }
  }

  // --- Buildings (rev8) ------------------------------------------------------
  // Same layer scheme as towers, but the WHOLE mesh turns: yaw from the
  // snapshot facing vector, rasterized to 90° steps so the gate arch (outpost)
  // and the open palisade (guard post) always face the road. No aim logic, no
  // recoil — just a tier brightening and a pulsing lit layer (lantern/embers).
  private syncBuildings(snap: SimSnapshot, dt: number) {
    for (const set of this.activeBuildingIds.values()) set.clear();
    this.activeDecalIds.clear();
    const seenBuildingIds = new Set<number>();
    const seenCampfireIds = new Set<number>();

    for (const b of snap.buildings) {
      const def = BUILDING_DEFS[b.defId];
      const recipe = def.meshRecipe;
      seenBuildingIds.add(b.id);

      // Upgrade: same burst of light + springy size pop that settles into the
      // new tier size as the towers get (tier rising edge on the snapshot).
      const prevB = this.prevBuildingTier.get(b.id);
      this.prevBuildingTier.set(b.id, b.tier);
      if (prevB !== undefined && b.tier > prevB) {
        this.buildingLevelPop.set(b.id, 0);
        this.shotFx.levelUp(b.x, b.z, b.tier);
      }
      let pop = 1;
      const popT = this.buildingLevelPop.get(b.id);
      if (popT !== undefined) {
        const nt = popT + dt;
        if (nt > 0.9) this.buildingLevelPop.delete(b.id);
        else this.buildingLevelPop.set(b.id, nt);
        pop = 1 + 0.2 * Math.exp(-5 * nt) * Math.sin(16 * nt);
      }
      const tierScale = (1 + b.tier * 0.06) * pop;
      const bright = 1 + b.tier * 0.1;

      const track = (key: string) => {
        let set = this.activeBuildingIds.get(key);
        if (!set) {
          set = new Set<number>();
          this.activeBuildingIds.set(key, set);
        }
        set.add(b.id);
      };

      // 90°-rasterized facing: atan2(facingX, facingZ) snapped to quadrants.
      const yaw = Math.round(Math.atan2(b.facingX, b.facingZ) / (Math.PI / 2)) * (Math.PI / 2);
      this.tmpQuat.setFromAxisAngle(this.UP_Y, yaw);
      this.tmpVec.set(b.x, 0.02, b.z);
      this.tmpScale.set(tierScale, tierScale, tierScale);
      this.tmpMat4.compose(this.tmpVec, this.tmpQuat, this.tmpScale);
      this.tmpColor.setRGB(bright, bright, bright);

      const baseMgr = this.buildings.get(`${recipe}|base`);
      if (baseMgr) {
        baseMgr.place(b.id, { x: b.x, y: 0.02, z: b.z }, this.tmpMat4, this.tmpColor);
        track(`${recipe}|base`);
      }
      if (b.tier > 0) {
        const tierMgr = this.buildings.get(`${recipe}|${b.tier}`);
        if (tierMgr) {
          tierMgr.place(b.id, { x: b.x, y: 0.02, z: b.z }, this.tmpMat4, this.WHITE);
          track(`${recipe}|${b.tier}`);
        }
      }
      const litMgr = this.buildings.get(`${recipe}|lit`);
      if (litMgr) {
        // Phase E polish: lantern/ember flicker — slow breathing plus a fast
        // two-frequency jitter so the light reads as fire, not a pulse lamp.
        const t = this.simTime;
        const flick =
          0.06 * Math.sin(t * 12.7 + b.id * 3.1) * Math.sin(t * 7.9 + b.id);
        const p = Math.max(
          0.55,
          0.82 + 0.12 * Math.sin(t * 3.1 + (b.id % 7)) + flick
        );
        this.tmpColor.setRGB(p, p, p);
        litMgr.place(b.id, { x: b.x, y: 0.02, z: b.z }, this.tmpMat4, this.tmpColor);
        track(`${recipe}|lit`);
      }

      // Blocker-tile rune decal (guard posts only): dimmed while no enemy is
      // bound, bright + fast pulse while the engage is live.
      if (b.blockerX != null && b.blockerZ != null) {
        const active = b.engagedAny;
        const pulse = active
          ? 1.4 + 0.5 * Math.sin(this.simTime * 9 + b.id)
          : 0.55 + 0.1 * Math.sin(this.simTime * 2 + b.id);
        this.tmpQuat.identity();
        this.tmpVec.set(b.blockerX, 0.05, b.blockerZ);
        this.tmpScale.set(1, 1, 1);
        this.tmpMat4.compose(this.tmpVec, this.tmpQuat, this.tmpScale);
        this.tmpColor.setRGB(
          Math.min(2, def.color[0] * pulse),
          Math.min(2, def.color[1] * pulse),
          Math.min(2, def.color[2] * pulse)
        );
        this.blockerDecals.place(b.id, { x: b.blockerX, y: 0.05, z: b.blockerZ }, this.tmpMat4, this.tmpColor);
        this.activeDecalIds.add(b.id);
      }

      // FireFX: the living fire follows the building — flames/smoke/embers
      // scale with the tier, the warmth ring with the garrison's per-tier
      // attack range (Lv1 1.5 / Lv2 2.2 / Lv3 3.0).
      if (b.defId === "campfire") {
        const ranges = NPC_DEFS.fireThrowerNpc.attackRangeTiers;
        this.fireFx.setCampfire(
          b.id,
          b.x,
          b.z,
          b.tier,
          b.npcAlive,
          ranges?.[b.tier] ?? NPC_DEFS.fireThrowerNpc.attackRange
        );
        seenCampfireIds.add(b.id);
      }
    }

    for (const [key, mgr] of this.buildings) {
      mgr.syncActive(this.activeBuildingIds.get(key) ?? this.EMPTY_IDS);
    }
    this.blockerDecals.syncActive(this.activeDecalIds);

    // Prune upgrade-fx state for buildings that no longer exist (sold, etc.).
    for (const id of [...this.prevBuildingTier.keys()]) {
      if (!seenBuildingIds.has(id)) {
        this.prevBuildingTier.delete(id);
        this.buildingLevelPop.delete(id);
      }
    }

    // Sold/despawned campfires: drop their FireFX emitters.
    for (const id of this.campfireIds) {
      if (!seenCampfireIds.has(id)) this.fireFx.removeCampfire(id);
    }
    this.campfireIds = seenCampfireIds;
  }

  // --- Friendly NPCs (rev8) ---------------------------------------------------
  // AllyFleet handles the visuals (idle bob, yaw smoothing, attack lunge, death
  // fall, spawn scale-in). Here we drive it from the snapshot: attacking rising
  // edge -> one lunge per swing, hp drops -> white flash, vanished ids -> death
  // burst + corpse animation, freshly seen ids -> golden revive puff. HP bars
  // reuse the ENEMY bar managers (rev7) tinted by faction color.
  private syncNpcs(snap: SimSnapshot, dt: number) {
    this.allyFleet.update(dt);
    this.activeNpcIds.clear();

    const camQ = this.camera.camera.quaternion;
    const screenRight = this.tmpVec2.set(1, 0, 0).applyQuaternion(camQ);
    const camFwd = this.tmpVec3.set(0, 0, -1).applyQuaternion(camQ);

    // Decay hit flashes.
    for (const [id, remaining] of this.npcFlash) {
      const next = remaining - dt;
      if (next <= 0) this.npcFlash.delete(id);
      else this.npcFlash.set(id, next);
    }

    // Campfires for the sit-facing override: seated throwers look at the
    // flames (the bench sits BEHIND the slot, so the sim's idle outward
    // facing would put a seated NPC into the pit).
    const campfires: SnapshotBuilding[] = [];
    for (const b of snap.buildings) {
      if (b.defId === "campfire") campfires.push(b);
    }

    for (const n of snap.npcs) {
      this.activeNpcIds.add(n.id);
      const def = NPC_DEFS[n.defId];

      // Attack rising edge: the snapshot flag is a 0.15s window, so at 30fps /
      // 3x speed exactly one lunge plays per swing.
      const wasAttacking = this.prevNpcAttacking.get(n.id) ?? false;
      if (n.attacking && !wasAttacking) {
        this.allyFleet.attack(n.id);
        // Windup start (rising edge): ember puff at the throwing hand —
        // fire throwers only. The hand slot exists from the last frame;
        // the 0.15 s windup spans ~9 frames, so a missed first frame is fine.
        if (def.mode === "ranged" && this.allyFleet.handWorld(n.id, this.tmpHand)) {
          this.fireFx.emberGrab(this.tmpHand.x, this.tmpHand.y, this.tmpHand.z);
        }
        // Attack SFX: guards/raiders slash here (the enemy meleeSeq cue
        // covers monster-vs-NPC clashes; this covers NPC swings). Fire
        // throwers do NOT cue here — this rising edge is only the windup;
        // their heave plays from syncProjectiles on the ember-spawn frame.
        if (def.mode !== "ranged") this.audio.play("melee.slash");
      }
      this.prevNpcAttacking.set(n.id, n.attacking);

      // Hit flash on hp drop. An hp RISE can only be the warmth aura (the
      // only heal source in the sim): accumulate it and flush as one green
      // "+N" every 0.5 s with sparkles — summed ticks, like the burn DoT.
      const prevHp = this.prevNpcHealth.get(n.id);
      if (prevHp !== undefined) {
        if (n.hp > prevHp) {
          const acc = this.npcHealAcc.get(n.id);
          if (acc) acc.amount += n.hp - prevHp;
          else
            this.npcHealAcc.set(n.id, {
              amount: n.hp - prevHp,
              since: this.simTime,
              barY: this.allyFleet.hpBarY(n.defId) + 0.2,
            });
        } else if (n.hp < prevHp) {
          this.npcFlash.set(n.id, 0.07);
          // Defender reaction: enemy melee is the ONLY hp-drop source for
          // NPCs, so this fires exactly on landed swings — block/parry
          // shader (guard braces shield, raider crosses blades, thrower
          // flinches), an orange damage number and impact sparks.
          this.allyFleet.block(n.id);
          const drop = prevHp - n.hp;
          this.popups.spawn(
            n.x,
            this.allyFleet.hpBarY(n.defId) + 0.3,
            n.z,
            drop,
            DamageType.FIRE
          );
          this.shotFx.hit(
            n.x,
            this.allyFleet.hpBarY(n.defId) * 0.55,
            n.z,
            drop / Math.max(1, n.hpMax),
            null
          );
        }
      }
      this.prevNpcHealth.set(n.id, n.hp);
      this.prevNpcMeta.set(n.id, { x: n.x, z: n.z, r: def.color[0], g: def.color[1], b: def.color[2] });

      const flash = this.npcFlash.get(n.id) ?? 0;
      const tint = this.tmpColor.setRGB(1, 1, 1);
      if (flash > 0) tint.lerp(this.WHITE, Math.min(1, flash / 0.07) * 0.8);

      // Fire throwers: sit by the fire while idle (no target, no windup) and
      // look at the flames while seated; stand ready as soon as anything is
      // in range. The pose attribute only affects style-2 NPCs.
      let facingX = n.facingX;
      let facingZ = n.facingZ;
      if (def.mode === "ranged") {
        const sit = !n.attacking && !n.hasTarget;
        this.allyFleet.setSitting(n.id, sit);
        if (sit) {
          let best: SnapshotBuilding | null = null;
          let bestD2 = Infinity;
          for (const c of campfires) {
            const dx = c.x - n.x;
            const dz = c.z - n.z;
            const d2 = dx * dx + dz * dz;
            if (d2 < bestD2) {
              bestD2 = d2;
              best = c;
            }
          }
          if (best) {
            const d = Math.sqrt(bestD2) || 1;
            facingX = (best.x - n.x) / d;
            facingZ = (best.z - n.z) / d;
          }
        }
      }

      this.allyFleet.upsert(n.id, n.defId, n.x, n.z, facingX, facingZ, dt, tint);

      // HP bar over the head — faction-colored fill on a dark faction-tinted
      // backing (instanceColor on the SHARED enemy bar managers, rev7).
      const ratio = Math.max(0, Math.min(1, n.hp / Math.max(1, n.hpMax)));
      const barColor = this.hpColor(ratio);
      const fr = def.color[0];
      const fg = def.color[1];
      const fb = def.color[2];
      const barY = this.allyFleet.hpBarY(n.defId);
      this.tmpVec.set(n.x, barY, n.z).addScaledVector(camFwd, 0.015);
      this.tmpScale.set(0.5, 0.12, 1);
      this.tmpMat4.compose(this.tmpVec, camQ, this.tmpScale);
      this.hpBg.place(n.id, this.tmpVec, this.tmpMat4, this.tmpColor.setRGB(fr * 0.4, fg * 0.4, fb * 0.4));
      this.tmpVec.addScaledVector(camFwd, -0.015).addScaledVector(screenRight, -0.2);
      this.tmpScale.set(Math.max(0.0001, 0.4 * ratio), 0.06, 1);
      this.tmpMat4.compose(this.tmpVec, camQ, this.tmpScale);
      this.hpFg.place(n.id, this.tmpVec, this.tmpMat4, this.tmpColor.setRGB(fr, fg, fb).lerp(barColor, 0.25));
    }
    this.allyFleet.syncActive(this.activeNpcIds);

    // Flush summed aura-heal numbers: one green "+N" per 0.5 s window with
    // sparkles; residue < 1 carries into the next heal episode (mirrors
    // flushDotPopups, but nothing is ever dropped — healing is slow).
    for (const [id, acc] of this.npcHealAcc) {
      if (this.simTime - acc.since < 0.5) continue;
      const whole = Math.floor(acc.amount);
      if (whole < 1) continue;
      const meta = this.prevNpcMeta.get(id);
      if (meta) {
        this.popups.spawnFor(id, meta.x, acc.barY, meta.z, whole, DamageType.HEAL);
        this.fireFx.healSparkles(meta.x, 0.3, meta.z);
      }
      acc.amount -= whole;
      acc.since = this.simTime;
    }

    // Death diff: ids that vanished -> corpse fall + burst (render-side only;
    // the sim purged them long ago).
    for (const [id, meta] of this.prevNpcMeta) {
      if (!this.activeNpcIds.has(id)) {
        this.allyFleet.markDead(id);
        this.particles.enemyDeath(meta.x, meta.z, meta.r * 0.7, meta.g * 0.7, meta.b * 0.7, 0.6);
        this.prevNpcMeta.delete(id);
        this.prevNpcHealth.delete(id);
        this.prevNpcAttacking.delete(id);
        this.npcFlash.delete(id);
        this.npcHealAcc.delete(id);
      }
    }

    // Revive/spawn puff: freshly seen ids get a golden burst + ring. Fire
    // throwers get the campfire's ember spiral + light column instead — this
    // also covers the Lv3 warmth revive (the fallen entity is purged and the
    // revived thrower respawns as a fresh entity, so "newly seen" is the only
    // rising edge the render can diff).
    for (const id of this.activeNpcIds) {
      if (!this.npcSeen.has(id)) {
        const n = snap.npcs.find((x) => x.id === id);
        if (n) {
          if (NPC_DEFS[n.defId]?.mode === "ranged") {
            this.fireFx.reviveBurst(n.x, n.z);
          } else {
            this.particles.burst(n.x, 0.4, n.z, 1.6, 0.5, 1.6, 1.2, 0.45, 10, 0.8);
            this.particles.ring(n.x, 0.06, n.z, 0.7, 0.45, 1.4, 1.1, 0.5);
          }
        }
      }
    }
    for (const n of snap.npcs) this.allyFleet.setCheer(n.id, this.cheering);
    this.npcSeen.clear();
    for (const id of this.activeNpcIds) this.npcSeen.add(id);
  }
}
