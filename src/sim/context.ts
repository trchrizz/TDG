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
  ctx.waveIndex++;
  const def = ctx.map.startWave;
  ctx.waveGroups = def.groups.map((g) => ({
    defId: g.defId,
    count: g.count,
    spacing: g.spacing,
    spawned: 0,
    timer: 0,
  }));
  ctx.waveActive = true;
  ctx.betweenWaves = false;
}
