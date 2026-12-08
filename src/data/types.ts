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
  meshRecipe: string;
  color: [number, number, number];
}

export interface WaveEntry {
  // Spawn this many enemies of `defId`, spaced `spacing` seconds apart.
  defId: string;
  count: number;
  spacing: number;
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
  // Waypoint tile indices (row * width + col) the enemies follow, in order.
  // Reference path: used by the render layer for scenery placement (spawn
  // cave, beacon, river source). Sim gameplay uses `paths` below instead.
  waypoints: number[];
  // Alternate routes to the base, in order. Routes may share a trunk and
  // merge back (plain-01 splits at the row-3 junction); they need not start
  // at the same tile, but the first waypoint of each route is the spawn tile
  // and the last is the beacon tile. When omitted, every enemy follows
  // `waypoints`. Use mapPaths() to read this uniformly.
  paths?: number[][];
  startWave: WaveDef;
}

/** All enemy routes for a map, normalizing maps without `paths`. */
export function mapPaths(map: MapDef): readonly number[][] {
  return map.paths ?? [map.waypoints];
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
    meshRecipe: "boss",
    color: [0.6, 0.25, 0.7],
  },
};

export const MAPS: Record<string, MapDef> = {
  "plain-01": {
    id: "plain-01",
    displayName: "Open Fields",
    width: 16,
    height: 12,
    // Build a simple looping path through a 16x12 grid.
    tiles: /* prettier-ignore */ new Array(16 * 12).fill(0).map((_, i) => {
      const col = i % 16;
      const row = Math.floor(i / 16);
      // Three routes share a trunk down col 2 (rows 0-3), split at the row-3
      // junction, and merge back before the beacon at (row 8, col 0):
      //   short:  col 2 straight down to row 8, west to the beacon.
      //   medium: row 3 east to col 13, col 13 south to row 8, row 8 west.
      //   long:   row 3 east to col 14, col 14 south to row 10, row 10 west,
      //           col 0 north into the beacon.
      const onPath =
        (col === 2 && row <= 8) ||
        (row === 3 && col >= 2 && col <= 14) ||
        (col === 13 && row >= 3 && row <= 8) ||
        (row === 8 && col >= 0 && col <= 13) ||
        (col === 14 && row >= 3 && row <= 10) ||
        (row === 10 && col >= 0 && col <= 14) ||
        (col === 0 && row >= 8 && row <= 10);
      return onPath ? 1 : 0;
    }),
    // Reference path for scenery (== the medium route).
    waypoints: [2, 50, 61, 141, 128],
    paths: [
      // Short — 10 tiles: trunk, straight down col 2, west to the beacon.
      [2, 50, 130, 128],
      // Medium — 32 tiles: trunk, row 3 east, col 13 south, row 8 west.
      [2, 50, 61, 141, 128],
      // Long — 38 tiles: trunk, row 3 east to col 14, col 14 south to row 10,
      // row 10 west, col 0 north into the beacon.
      [2, 50, 62, 174, 160, 128],
    ],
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

export interface SimSnapshot {
  // Bumped by the sim on every world reset — render drops per-ID bookkeeping
  // when it changes (entity IDs recycle from 1 after a reset).
  generation: number;
  enemies: SnapshotEnemy[];
  projectiles: SnapshotProjectile[];
  towers: SnapshotTower[];
}
