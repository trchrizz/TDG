// Shared mutable game state that the sim systems read and write.
// Kept as plain numbers/objects so the fixed-timestep loop stays allocation-free.

import { MAPS, scatterFlora, type MapDef, type RouteName, type SnapshotDeath } from "../data/types.ts";
import { computeRiverCells } from "../data/river.ts";
import { createRng, DEFAULT_SEED, type Rng } from "./rng.ts";

export interface GameContext {
  map: MapDef;
  // World-space size derived from the map grid.
  width: number;
  height: number;
  // Tile-center lookup for a tile index (row * width + col).
  tileCenterX: Float32Array;
  tileCenterY: Float32Array;
  // Economy / run state.
  gold: number;
  // Crit booster item inventory (rev9), stored like gold: counts per item id
  // (see CRIT_ITEMS in data/types). Enemies drop them later; spent on single
  // towers via applyCritItem (sim/build.ts).
  critItems: Record<string, number>;
  // Killing-blow log (rev9b): damage-application points push death events
  // here; buildSnapshot drains them into snapshot.deaths so the render can
  // spawn the popup for hits that kill (entity despawns same step).
  deathEvents: SnapshotDeath[];
  lives: number;
  waveIndex: number;
  // Active wave schedule.
  waveGroups: {
    defId: string;
    count: number;
    spacing: number;
    spawned: number;
    timer: number;
    route?: RouteName;
  }[];
  waveActive: boolean;
  betweenWaves: boolean;
  // Deterministic randomness: seed + live PRNG stream. `rngState` is the
  // serializable part (persist it with run saves; restore via buildContext).
  seed: number;
  rng: Rng;
  // Entity id counters.
  nextId: number;
  // Callbacks for the run layer to react to sim events.
  onEnemyReachesEnd: () => void;
  onGoldChange: (gold: number) => void;
  onCritItemsChange: (items: Record<string, number>) => void;
  onLivesChange: (lives: number) => void;
  onWaveCleared: () => void;
}

export function buildContext(
  mapId: string,
  opts: { gold?: number; lives?: number; seed?: number; rngState?: number } = {}
): GameContext {
  const baseMap = MAPS[mapId];
  if (!baseMap) throw new Error(`Unknown map: ${mapId}`);
  // Per-run map clone: the river is baked in first (water tiles become
  // obstacles), then the seed-driven flora scatter marks its obstacle tiles —
  // so sim placement, scatter and render scenery can never disagree.
  const seed = opts.seed ?? DEFAULT_SEED;
  const riverCells = computeRiverCells(baseMap);
  const tiles = baseMap.tiles.slice();
  const river: number[] = [];
  for (const [c, r] of riverCells) {
    const idx = r * baseMap.width + c;
    river.push(idx);
    if (baseMap.tiles[idx] !== 1) tiles[idx] = 2; // water: no towers in river
  }
  const scatter = scatterFlora({ ...baseMap, tiles }, seed);
  for (const it of scatter) tiles[it.idx] = 2;
  const map: MapDef = { ...baseMap, tiles, scatter, river };
  const tileCenterX = new Float32Array(map.width * map.height);
  const tileCenterY = new Float32Array(map.width * map.height);
  for (let row = 0; row < map.height; row++) {
    for (let col = 0; col < map.width; col++) {
      const idx = row * map.width + col;
      tileCenterX[idx] = col + 0.5;
      tileCenterY[idx] = row + 0.5;
    }
  }
  return {
    map,
    width: map.width + 1,
    height: map.height + 1,
    tileCenterX,
    tileCenterY,
    gold: opts.gold ?? 200,
    critItems: {},
    deathEvents: [],
    lives: opts.lives ?? 20,
    waveIndex: 0,
    waveGroups: [],
    waveActive: false,
    betweenWaves: true,
    seed,
    rng: createRng(seed, opts.rngState),
    nextId: 1,
    onEnemyReachesEnd: () => {},
    onGoldChange: () => {},
    onCritItemsChange: () => {},
    onLivesChange: () => {},
    onWaveCleared: () => {},
  };
}

export function startWave(ctx: GameContext) {
  if (ctx.waveActive) return;
  ctx.waveIndex++;
  const w = ctx.waveIndex;
  const def = ctx.map.startWave;

  const scale = 1 + (w - 1) * 0.18;
  const density = 1 + (w - 1) * 0.04;

  const groups = def.groups.map((g) => ({
    defId: g.defId,
    count: Math.round(g.count * scale),
    spacing: Math.max(0.25, g.spacing / density),
    spawned: 0,
    timer: 0,
    route: g.route,
  }));

  // Every 4th wave: dense Runner rush to test Frost slows and Bomber splash.
  if (w >= 4 && w % 4 === 0) {
    groups.push({
      defId: "runner",
      count: Math.round(5 + w * 0.8),
      spacing: Math.max(0.25, 0.5 / density),
      spawned: 0,
      timer: -0.8,
      route: undefined,
    });
  }

  if (w >= 2) {
    const isHeavyWave = w >= 5 && w % 5 === 0;
    groups.push({
      defId: "tank",
      count: Math.floor(w * (isHeavyWave ? 0.8 : 0.5)),
      spacing: Math.max(0.9, 2.2 / density),
      spawned: 0,
      timer: -1.5,
      route: undefined,
    });
  }

  // Bosses arrive at wave 6 so the early game ramps into them gradually
  // instead of dropping a 600+ HP wall on wave 3.
  if (w >= 6) {
    const bossCount = 1 + Math.floor((w - 6) / 4);
    groups.push({
      defId: "boss",
      count: bossCount,
      spacing: Math.max(2.0, 5.0 / density),
      spawned: 0,
      timer: -3.5,
      route: undefined,
    });
  }

  ctx.waveGroups = groups;
  ctx.waveActive = true;
  ctx.betweenWaves = false;
}

// Gold awarded when a wave is fully cleared. Grows with the wave index and
// steepens after wave 5 so later waves fund the escalating difficulty (and
// tower upgrades) instead of leaving players gold-poor mid-run.
export function waveClearBonus(ctx: GameContext): number {
  const w = ctx.waveIndex;
  // Base: 30 + 12/wave. Past wave 5, add an accelerating kicker (+3/wave^1.3).
  const kicker = w > 5 ? 3 * Math.pow(w - 5, 1.3) : 0;
  return Math.round(30 + w * 12 + kicker);
}
