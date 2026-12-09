// Data-driven content schemas.
//
// Everything the game renders or simulates is described by these composable
// descriptors. Adding a new tower or enemy means writing a new descriptor —
// never touching core sim or render code.

// Canonical tower target-acquisition modes. Owned by data/ so sim and ui can
// both import it without importing from each other.
export type TargetingMode = "first" | "strongest" | "closest" | "last";

export type PayloadKind = "projectile" | "beam" | "aoe";

export interface Payload {
  type: PayloadKind;
  damage: number;
  // Shared / splash radius depending on payload type.
  radius?: number;
  // Projectile flight speed (world units / second). Only for `projectile`.
  speed?: number;
  // Status effect applied on hit (optional).
  status?: StatusEffect;
}

export type StatusEffect =
  | { type: "slow"; factor: number; duration: number }
  | { type: "burn"; damagePerSecond: number; duration: number };

export interface TowerDef {
  id: string;
  displayName: string;
  cost: number;
  range: number;
  cooldown: number; // seconds between shots
  targeting: TargetingMode;
  payload: Payload;
  // Maps to a procedural mesh builder in render/meshes.ts.
  meshRecipe: string;
  // Color used for the kitbashed geometry (vertex colors, no textures).
  color: [number, number, number];
  upgradeTiers?: {
    cost: number;
    rangeMultiplier: number;
    cooldownMultiplier: number;
    damageMultiplier: number;
  }[];
}

export interface EnemyDef {
  id: string;
  displayName: string;
  // Reward paid to the player when the enemy dies.
  reward: number;
  // Health pool.
  health: number;
  // Walk speed along the path (world units / second).
  speed: number;
  // Damage dealt to the base when the enemy reaches the end.
  damage: number;
  // Status resistance (0 = fully susceptible, 1 = immune).
  statusResistance?: number;
  // --- Tuning fields (0..1 unless noted) ---------------------------------
  // Chance a hit from this enemy crits (melee/contact — wired later).
  critChance: number;
  // Damage multiplier applied when a crit lands.
  critBoost: number;
  // Route odds: the three chances are normalized against each other (they
  // need not sum to 1). If all are 0 the enemy falls back to "mid".
  chanceShort: number;
  chanceMid: number;
  chanceLong: number;
  // Chance this enemy drops multiplied gold (multiplier TBD in tuning).
  chanceGoldMulti: number;
  // Chance this enemy spawns as an elite (stats/reward scaling TBD).
  chanceElite: number;
  // Chance status effects (slow / burn) are fully immune on this enemy.
  immuneChance: number;
  // Chance this enemy drops an item of each kind on death (0..1). Effects
  // (shield amount, buff magnitude) TBD in tuning.
  probItemShield: number;
  probItemDmgBoost: number;
  probItemAtkSpeed: number;
  probItemGoldMulti: number;
  // Melee damage this enemy deals to a blocker NPC per landed hit
  // (enemies are monsters, not tapirs — slightly above normal damage).
  meleeDamage: number;
  // Seconds between melee hits on a blocker NPC.
  meleeCooldown: number;
  meshRecipe: string;
  color: [number, number, number];
}

// --- Buildings (Guard Post / Outpost) --------------------------------------
// Placeable buildings that spawn a garrison of NPC units. Tier multipliers
// live here (NOT on NpcDef) — buildingStats()/npcStats() resolve them.

export interface BuildingDef {
  id: string;
  displayName: string;
  cost: number;
  // Maps to a procedural mesh builder in render/meshes.ts.
  meshRecipe: string;
  // Glow-/Tint-Akzent wie Türme.
  color: [number, number, number];
  // Garnison-Typ (key into NPC_DEFS).
  npcDefId: string;
  // Pro Tier explizit: [Lv1, Lv2, Lv3].
  garrisonSizes: number[];
  // guard: true (benötigt benachbarten Wegtile als Blocker), outpost: false.
  needsAdjacentPath: boolean;
  // Nur Guard: Engage-Limit pro Tier (Feinde, die gleichzeitig gebunden
  // werden). Array wie garrisonSizes (Lv3 z.B. [1, 1, 2]).
  maxEngaged?: number[];
  // Index = aktuelles Tier; Eintrag 0 ist das Upgrade Tier 0 -> 1.
  upgradeTiers: {
    cost: number;
    healthMultiplier: number;
    damageMultiplier: number;
  }[];
}

export interface NpcDef {
  id: string;
  displayName: string;
  health: number;
  // NPC-Schlag (Basiswert; Tier-Multiplizizer kommen vom Gebäude).
  damage: number;
  // Sekunden zwischen NPC-Schlägen.
  attackCooldown: number;
  // Nahkampf-Distanz (Tiles).
  attackRange: number;
  mode: "blocker" | "attacker";
  // Nur attacker: wie weit der Söldner von homeX/homeY läuft.
  leashRange?: number;
  // Nur attacker: Laufgeschwindigkeit in Tiles/s.
  moveSpeed?: number;
  meshRecipe: string;
  color: [number, number, number];
}

export interface WaveEntry {
  // Spawn this many enemies of `defId`, spaced `spacing` seconds apart.
  defId: string;
  count: number;
  spacing: number;
  // Route this group walks. When omitted, enemies take the long route
  // (per-enemy default weights come later via EnemyDef).
  route?: RouteName;
}

export interface WaveDef {
  groups: WaveEntry[];
}

export interface MapTile {
  // 0 = buildable ground, 1 = path/impassable, 2 = decorative/obstacle.
  kind: 0 | 1 | 2;
}

export interface MapDef {
  id: string;
  displayName: string;
  // Grid dimensions in tiles.
  width: number;
  height: number;
  // Row-major grid of tile kinds.
  tiles: number[];
  // Waypoint tile indices (row * width + col), in order. Kept as an alias of
  // `routes.mid` for legacy render helpers (spawn cave, beacon, river source).
  waypoints: number[];
  // The three named routes enemies can walk. When omitted, every enemy
  // follows `waypoints`. Use mapRoutes() to read this uniformly.
  routes?: MapRoutes;
  startWave: WaveDef;
}

// --- Routes ---------------------------------------------------------------
// Maps may define up to three named routes (short / mid / long) from the
// spawn cave to the beacon. Routes may share a trunk and merge back; every
// route starts at the spawn tile and ends at the beacon tile.

export const ROUTE_ORDER = ["short", "mid", "long"] as const;
export type RouteName = (typeof ROUTE_ORDER)[number];

export interface MapRoutes {
  short: number[];
  mid: number[];
  long: number[];
}

/** Named routes for a map, normalizing maps without `routes`. */
export function mapRoutes(map: MapDef): MapRoutes {
  return map.routes ?? { short: map.waypoints, mid: map.waypoints, long: map.waypoints };
}

export const TOWER_DEFS: Record<string, TowerDef> = {
  cannon: {
    id: "cannon",
    displayName: "Cannon",
    cost: 50,
    range: 2.5,
    cooldown: 1.2,
    targeting: "first",
    payload: { type: "projectile", damage: 12, speed: 24, radius: 0.8 },
    meshRecipe: "cannon",
    color: [0.35, 0.55, 0.8],
    upgradeTiers: [
      { cost: 75, rangeMultiplier: 1.15, cooldownMultiplier: 0.9, damageMultiplier: 1.4 },
      { cost: 150, rangeMultiplier: 1.2, cooldownMultiplier: 0.85, damageMultiplier: 1.6 },
    ],
  },
  sniper: {
    id: "sniper",
    displayName: "Sniper",
    cost: 90,
    range: 4.5,
    cooldown: 2.2,
    targeting: "strongest",
    payload: { type: "projectile", damage: 40, radius: 0, speed: 40 },
    meshRecipe: "sniper",
    color: [0.75, 0.3, 0.4],
    upgradeTiers: [
      { cost: 120, rangeMultiplier: 1.2, cooldownMultiplier: 0.92, damageMultiplier: 1.5 },
      { cost: 260, rangeMultiplier: 1.25, cooldownMultiplier: 0.9, damageMultiplier: 1.8 },
    ],
  },
  splash: {
    id: "splash",
    displayName: "Bomber",
    cost: 80,
    range: 2.8,
    cooldown: 1.8,
    targeting: "closest",
    payload: { type: "aoe", damage: 8, radius: 1.6, speed: 18 },
    meshRecipe: "bomber",
    color: [0.8, 0.7, 0.3],
    upgradeTiers: [
      { cost: 100, rangeMultiplier: 1.1, cooldownMultiplier: 0.9, damageMultiplier: 1.3 },
      { cost: 200, rangeMultiplier: 1.15, cooldownMultiplier: 0.88, damageMultiplier: 1.6 },
    ],
  },
  frost: {
    id: "frost",
    displayName: "Frost",
    cost: 70,
    range: 2.2,
    cooldown: 1.0,
    targeting: "closest",
    payload: {
      type: "projectile",
      damage: 3,
      speed: 28,
      status: { type: "slow", factor: 0.5, duration: 1.5 },
    },
    meshRecipe: "frost",
    color: [0.4, 0.75, 0.85],
    upgradeTiers: [
      { cost: 90, rangeMultiplier: 1.1, cooldownMultiplier: 0.85, damageMultiplier: 1.2 },
      { cost: 180, rangeMultiplier: 1.15, cooldownMultiplier: 0.8, damageMultiplier: 1.4 },
    ],
  },
};

export const ENEMY_DEFS: Record<string, EnemyDef> = {
  grunt: {
    id: "grunt",
    displayName: "Grunt",
    reward: 5,
    health: 20,
    speed: 2.2,
    damage: 1,
    critChance: 0.05,
    critBoost: 2,
    chanceShort: 0.25,
    chanceMid: 0.5,
    chanceLong: 0.25,
    chanceGoldMulti: 0.05,
    chanceElite: 0.03,
    immuneChance: 0,
    probItemShield: 0,
    probItemDmgBoost: 0.02,
    probItemAtkSpeed: 0.02,
    probItemGoldMulti: 0.03,
    meleeDamage: 6,
    meleeCooldown: 1.0,
    meshRecipe: "grunt",
    color: [0.75, 0.35, 0.35],
  },
  runner: {
    id: "runner",
    displayName: "Runner",
    reward: 7,
    health: 12,
    speed: 4.2,
    damage: 1,
    critChance: 0.1,
    critBoost: 2,
    chanceShort: 0.05,
    chanceMid: 0.1,
    chanceLong: 0.85,
    chanceGoldMulti: 0.1,
    chanceElite: 0.05,
    immuneChance: 0.25,
    probItemShield: 0.02,
    probItemDmgBoost: 0.05,
    probItemAtkSpeed: 0.05,
    probItemGoldMulti: 0.08,
    meleeDamage: 4,
    meleeCooldown: 1.0,
    meshRecipe: "runner",
    color: [0.85, 0.6, 0.25],
  },
  tank: {
    id: "tank",
    displayName: "Tank",
    reward: 18,
    health: 90,
    speed: 1.4,
    damage: 3,
    statusResistance: 0.5,
    critChance: 0,
    critBoost: 2,
    chanceShort: 0.05,
    chanceMid: 0.7,
    chanceLong: 0.25,
    chanceGoldMulti: 0.15,
    chanceElite: 0.1,
    immuneChance: 0.5,
    probItemShield: 0.1,
    probItemDmgBoost: 0.1,
    probItemAtkSpeed: 0.05,
    probItemGoldMulti: 0.15,
    meleeDamage: 12,
    meleeCooldown: 1.0,
    meshRecipe: "tank",
    color: [0.45, 0.6, 0.4],
  },
  boss: {
    id: "boss",
    displayName: "Boss",
    reward: 60,
    health: 600,
    speed: 1.2,
    damage: 10,
    critChance: 0.25,
    critBoost: 2.5,
    chanceShort: 0.03,
    chanceMid: 0.91,
    chanceLong: 0.06,
    chanceGoldMulti: 1,
    chanceElite: 0.5,
    immuneChance: 0.75,
    probItemShield: 0.5,
    probItemDmgBoost: 0.5,
    probItemAtkSpeed: 0.25,
    probItemGoldMulti: 1,
    meleeDamage: 25,
    meleeCooldown: 1.0,
    meshRecipe: "boss",
    color: [0.6, 0.25, 0.7],
  },
};

// --- Buildings & NPCs (Guard Post / Outpost garrisons) ---------------------

export const BUILDING_DEFS: Record<string, BuildingDef> = {
  guard: {
    id: "guard",
    displayName: "Guard Post",
    cost: 60,
    meshRecipe: "guardPost",
    color: [0.23, 0.51, 0.96],
    npcDefId: "guardNpc",
    garrisonSizes: [1, 1, 2],
    needsAdjacentPath: true,
    maxEngaged: [1, 1, 2],
    upgradeTiers: [
      { cost: 55, healthMultiplier: 1.4, damageMultiplier: 1.35 },
      { cost: 110, healthMultiplier: 1.8, damageMultiplier: 1.7 },
    ],
  },
  outpost: {
    id: "outpost",
    displayName: "Outpost",
    cost: 110,
    meshRecipe: "outpost",
    color: [0.85, 0.25, 0.22],
    npcDefId: "raiderNpc",
    garrisonSizes: [2, 2, 3],
    needsAdjacentPath: false,
    upgradeTiers: [
      { cost: 90, healthMultiplier: 1.45, damageMultiplier: 1.4 },
      { cost: 180, healthMultiplier: 1.9, damageMultiplier: 1.75 },
    ],
  },
};

export const NPC_DEFS: Record<string, NpcDef> = {
  guardNpc: {
    id: "guardNpc",
    displayName: "Guard",
    health: 80,
    damage: 4,
    attackCooldown: 1.0,
    attackRange: 0.6,
    mode: "blocker",
    meshRecipe: "guardNpc",
    color: [0.23, 0.51, 0.96],
  },
  raiderNpc: {
    id: "raiderNpc",
    displayName: "Raider",
    health: 45,
    damage: 7,
    attackCooldown: 0.8,
    attackRange: 0.9,
    mode: "attacker",
    leashRange: 2.2,
    moveSpeed: 2.8,
    meshRecipe: "raiderNpc",
    color: [0.94, 0.27, 0.27],
  },
};

// Feste Reihenfolge für UI/Hotkeys (Index 0 → Taste 5, Index 1 → Taste 6).
// rev7/rev8: the build picker targets EITHER a tower OR a building — the
// kind disambiguates the defId namespace (TOWER_DEFS vs BUILDING_DEFS).
export interface BuildTarget {
  kind: "tower" | "building";
  defId: string;
}

export const BUILDING_LIST: BuildingDef[] = [BUILDING_DEFS.guard, BUILDING_DEFS.outpost];

// plain-01 routes (tile index = row * 16 + col). All three share the trunk
// (0,2) -> (3,2), split at the row-3 junction, and re-merge at (10,4) ->
// (10,1) -> (8,1) -> (8,0) for the final approach to the beacon.
const PLAIN01_ROUTES: MapRoutes = {
  // 24 tiles: row 3 east to col 6, dip to row 5, cut south down col 4 to
  // row 10, west to col 1, north into the beacon.
  short: [2, 50, 54, 86, 84, 164, 161, 129, 128],
  // 33 tiles: row 3 east to col 10, south to row 6, west one, south to row 8,
  // west to col 4, then the shared merge tail.
  mid: [2, 50, 58, 106, 105, 137, 132, 164, 161, 129, 128],
  // 40 tiles: row 3 east to col 10, north to row 1, east along row 1 to
  // col 14, south to row 6, west one to col 13, south to row 9, west to
  // col 10, north to row 8, west to col 4, then the shared merge tail.
  long: [2, 50, 58, 26, 30, 110, 109, 157, 154, 138, 132, 164, 161, 129, 128],
};

// Paint tile === 1 on every cell walked by any route (waypoints are connected
// by axis-aligned runs, so walking each segment covers the whole road).
function buildRouteTiles(width: number, height: number, routes: MapRoutes): number[] {
  const tiles = new Array(width * height).fill(0);
  for (const wps of [routes.short, routes.mid, routes.long]) {
    for (let i = 0; i < wps.length - 1; i++) {
      let c = wps[i] % width;
      let r = Math.floor(wps[i] / width);
      const tc = wps[i + 1] % width;
      const tr = Math.floor(wps[i + 1] / width);
      const dc = Math.sign(tc - c);
      const dr = Math.sign(tr - r);
      while (c !== tc || r !== tr) {
        tiles[r * width + c] = 1;
        c += dc;
        r += dr;
      }
    }
    tiles[wps[wps.length - 1]] = 1;
  }
  return tiles;
}

export const MAPS: Record<string, MapDef> = {
  "plain-01": {
    id: "plain-01",
    displayName: "Open Fields",
    width: 16,
    height: 12,
    // Tiles are painted from the union of the three routes below, so the road
    // can never drift out of sync with the waypoints. Shared trunk/merge
    // segments are simply painted once.
    tiles: buildRouteTiles(16, 12, PLAIN01_ROUTES),
    // Legacy render helpers read this; it aliases the mid route.
    waypoints: PLAIN01_ROUTES.mid,
    routes: PLAIN01_ROUTES,
    startWave: {
      groups: [
        { defId: "grunt", count: 8, spacing: 0.8 },
        { defId: "runner", count: 4, spacing: 0.5 },
      ],
    },
  },
};
// --- Render-side read-only simulation view (Phase 2.4) ---------------------
// SimSnapshot describes ONLY what render/ is allowed to read: positions, HP
// ratios, tower levels, active projectiles. Built by sim/snapshot.ts from the
// ECS world; render code must never mutate it (all fields are plain values).

export interface SnapshotEnemy {
  id: number;
  defId: string;
  x: number;
  z: number;
  hp: number;
  hpMax: number;
  status: { kind: "slow" | "burn"; factor: number } | null;
}

export interface SnapshotProjectile {
  id: number;
  x: number;
  z: number;
  dx: number; // velocity x component
  dy: number; // velocity z component
  visual: string;
  radius: number;
}

export interface SnapshotTower {
  id: number;
  defId: string;
  x: number;
  z: number;
  tier: number;
  recoil: number;
  // Resolved world position of the current target (turret aim), or null when
  // the tower has no living target. Render never looks the target up itself.
  targetX: number | null;
  targetZ: number | null;
}

export interface SnapshotBuilding {
  id: number;
  defId: string;
  x: number;
  z: number;
  tier: number;
  // Center of the auto-chosen blocker tile (guard) — null for outposts.
  blockerX: number | null;
  blockerZ: number | null;
  // Ausrichtung zur Straße (Gebäude → Blocker-Tile bzw. → nächster Nachbar-
  // Wegtile, Fallback (0, 1)). Der Render rotiert das Mesh damit zur Straße.
  facingX: number;
  facingZ: number;
  npcAlive: number;
  npcMax: number;
  // Irgendein Wächter bindet gerade einen Feind? Treibt die Helligkeit des
  // Blocker-Tile-Decals (gedimmt = idle, hell = Engage aktiv).
  engagedAny: boolean;
}

export interface SnapshotNpc {
  id: number;
  defId: string;
  x: number;
  z: number;
  hp: number;
  hpMax: number;
  facingX: number;
  facingZ: number;
  // Zeitfenster (attackTimer > cooldown - 0.15), kein 1-Tick-Bolean.
  attacking: boolean;
  // Render-Versatz für mehrere Wächter auf einem Blocker-Tile (Lv3-Guard)
  // OHNE ECS-Lookup: Position = blockerTile ± 0.22 senkrecht zur Wegrichtung.
  slotIndex: number;
  slotCount: number;
  blockerX: number | null;
  blockerZ: number | null;
}

export interface SimSnapshot {
  // Bumped by the sim on every world reset — render drops per-ID bookkeeping
  // when it changes (entity IDs recycle from 1 after a reset).
  generation: number;
  enemies: SnapshotEnemy[];
  projectiles: SnapshotProjectile[];
  towers: SnapshotTower[];
  buildings: SnapshotBuilding[];
  npcs: SnapshotNpc[];
}
