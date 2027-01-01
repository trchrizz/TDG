// Shared mutable game state that the sim systems read and write.
// Kept as plain numbers/objects so the fixed-timestep loop stays allocation-free.

import { MAPS, scatterFlora, type MapDef, type RouteName, type SnapshotDeath } from "../data/types.ts";
import { wavePlan, waveClearBonusFor } from "../data/scaling.ts";
import type { ElementId } from "../data/themes.ts";
import { WORLDS } from "../data/worlds.ts";
import { computeRiverCells } from "../data/river.ts";
import { createRng, DEFAULT_SEED, type Rng } from "./rng.ts";
import { createStats, type RunStats } from "./stats.ts";

// --- Victory (two stages) ---------------------------------------------------
// Stage 1: every MILESTONE_EVERY-th cleared wave is a celebration; the run goes on.
export const MILESTONE_EVERY = 5;
// Stage 2: clearing this wave WINS the run: `victory` flips, the sim pauses (runner.ts) and
// the render layer plays the victory sequence (kill-cam, cave collapse, beacon celebration).
export const VICTORY_WAVE = 20;

export interface GameContext {
  map: MapDef;
  // World identity for elemental variants ("default" = none).
  worldId: string;
  element: ElementId;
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
  // Run statistics (docs/RunStatsPlan.md): plain counters, mutated only via
  // the hooks in sim/stats.ts. Shown on the defeat/victory screens.
  stats: RunStats;
  lives: number;
  waveIndex: number;
  // Victory state (waveSpawner.endWave). `victory` is derived like `lives <= 0` for defeat.
  victory: boolean;
  victoryWave: number;
  // Bumped every time a milestone wave is cleared; the render diffs it to start the celebration.
  milestoneSeq: number;
  milestoneWave: number;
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
  onVictory: () => void;
}

export function buildContext(
  mapId: string,
  opts: { gold?: number; lives?: number; seed?: number; rngState?: number; victoryWave?: number } = {}
): GameContext {
  // Accepts a world id (or a plain map id).
  const baseMap = MAPS[WORLDS[mapId]?.mapId ?? mapId];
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
    worldId: mapId,
    element: WORLDS[mapId]?.themeId ?? "default",
    width: map.width + 1,
    height: map.height + 1,
    tileCenterX,
    tileCenterY,
    gold: opts.gold ?? 200,
    critItems: {},
    deathEvents: [],
    stats: createStats(),
    lives: opts.lives ?? 20,
    waveIndex: 0,
    victory: false,
    victoryWave: opts.victoryWave ?? VICTORY_WAVE,
    milestoneSeq: 0,
    milestoneWave: 0,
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
    onVictory: () => {},
  };
}

export function startWave(ctx: GameContext) {
  if (ctx.waveActive) return;
  ctx.waveIndex++;
  // Composition + scaling live in data/scaling.ts (single source of truth
  // shared with the DEV stats panel): base groups scale with the wave, plus
  // runner rushes / tanks / bosses per the wavePlan rules.
  ctx.waveGroups = wavePlan(ctx.waveIndex, ctx.map.startWave).map((g) => ({
    defId: g.defId,
    count: g.count,
    spacing: g.spacing,
    spawned: 0,
    timer: g.leadIn,
    route: g.route,
  }));
  ctx.waveActive = true;
  ctx.betweenWaves = false;
}

// Gold awarded when a wave is fully cleared. Grows with the wave index and
// steepens after wave 5 so later waves fund the escalating difficulty (and
// tower upgrades) instead of leaving players gold-poor mid-run.
// Formula lives in data/scaling.ts (shared with the DEV stats panel).
export function waveClearBonus(ctx: GameContext): number {
  return waveClearBonusFor(ctx.waveIndex);
}