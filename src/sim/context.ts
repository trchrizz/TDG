// Shared mutable game state that the sim systems read and write.
// Kept as plain numbers/objects so the fixed-timestep loop stays allocation-free.

import { MAPS, type MapDef } from "../data/types.ts";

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
  lives: number;
  waveIndex: number;
  // Active wave schedule.
  waveGroups: { defId: string; count: number; spacing: number; spawned: number; timer: number }[];
  waveActive: boolean;
  betweenWaves: boolean;
  // Entity id counters.
  nextId: number;
  // Callbacks for the run layer to react to sim events.
  onEnemyReachesEnd: () => void;
  onGoldChange: (gold: number) => void;
  onLivesChange: (lives: number) => void;
  onWaveCleared: () => void;
}

export function buildContext(mapId: string, opts: { gold?: number; lives?: number }): GameContext {
  const map = MAPS[mapId];
  if (!map) throw new Error(`Unknown map: ${mapId}`);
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
    lives: opts.lives ?? 20,
    waveIndex: 0,
    waveGroups: [],
    waveActive: false,
    betweenWaves: true,
    nextId: 1,
    onEnemyReachesEnd: () => {},
    onGoldChange: () => {},
    onLivesChange: () => {},
    onWaveCleared: () => {},
  };
}

export function startWave(ctx: GameContext) {
  if (ctx.waveActive) return;
  ctx.waveIndex++;
  const w = ctx.waveIndex;
  const def = ctx.map.startWave;

  const scale = 1 + (w - 1) * 0.25;
  const density = 1 + (w - 1) * 0.05;

  const groups = def.groups.map((g) => ({
    defId: g.defId,
    count: Math.round(g.count * scale),
    spacing: Math.max(0.25, g.spacing / density),
    spawned: 0,
    timer: 0,
  }));

  // Every 4th wave: dense Runner rush to test Frost slows and Bomber splash.
  if (w >= 4 && w % 4 === 0) {
    groups.push({
      defId: "runner",
      count: Math.round(6 + w * 1.4),
      spacing: Math.max(0.22, 0.45 / density),
      spawned: 0,
      timer: -0.8,
    });
  }

  if (w >= 2) {
    const isHeavyWave = w >= 5 && w % 5 === 0;
    groups.push({
      defId: "tank",
      count: Math.floor(w * (isHeavyWave ? 1.2 : 0.8)),
      spacing: Math.max(0.85, 2.2 / density),
      spawned: 0,
      timer: -1.5,
    });
  }

  if (w >= 3) {
    const bossCount = Math.floor((w - 1) / 2) + (w >= 5 && w % 5 === 0 ? 1 : 0);
    groups.push({
      defId: "boss",
      count: bossCount,
      spacing: Math.max(1.6, 4.5 / density),
      spawned: 0,
      timer: -3.5,
    });
  }

  ctx.waveGroups = groups;
  ctx.waveActive = true;
  ctx.betweenWaves = false;
}

// Gold awarded when a wave is fully cleared. Grows with the wave index so
// later waves reward the escalating difficulty.
export function waveClearBonus(ctx: GameContext): number {
  return 20 + ctx.waveIndex * 5;
}
