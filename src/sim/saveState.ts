// Pure headless run-snapshot capture & restore helpers.
// Keeps src/sim/** locale-free and audio-free (MasterPlan D5).
// Only capture between waves (D4): enemies/projectiles/DoTs are not serialized.

import type { Sim } from "./sim.ts";
import type { GameContext } from "./context.ts";
import { buildingStats, towerStats } from "./world.ts";
import { findBlockerTile } from "./blockers.ts";
import { spawnNpcForBuilding } from "./buildings.ts";
import { BUILDING_DEFS, TOWER_DEFS, type TargetingMode } from "../data/types.ts";
import type {
  PlacedBuildingSave,
  PlacedTowerSave,
  RunSnapshot,
} from "../save/saveManager.ts";

/**
 * Captures the deterministic between-wave state of a run.
 * Entity iteration order matches insertion order (important if targeting
 * tie-breaks depend on tower order).
 */
export function captureRunSnapshot(
  sim: Sim,
  ctx: GameContext,
  seedText: string,
  balanceVersion: number
): RunSnapshot {
  const { Tower, Movable, Building, Position } = sim.comps;

  const towers: PlacedTowerSave[] = [];
  for (const e of sim.world.query(Tower, Movable, Position)) {
    const pos = e.get(Position);
    const t = e.get(Tower);
    towers.push({
      col: Math.floor(pos.x),
      row: Math.floor(pos.y),
      defId: t.defId,
      tier: t.tier,
      targeting: (t.targeting ?? "first") as TargetingMode,
      critBonusChance: t.critBonusChance ?? 0,
      critBonusBoost: t.critBonusBoost ?? 0,
    });
  }

  const buildings: PlacedBuildingSave[] = [];
  for (const e of sim.world.query(Building, Position)) {
    const pos = e.get(Position);
    const b = e.get(Building);
    buildings.push({
      col: Math.floor(pos.x),
      row: Math.floor(pos.y),
      defId: b.defId,
      tier: b.tier,
      totalInvested: b.totalInvested,
    });
  }

  return {
    worldId: ctx.worldId,
    mapId: ctx.map.id,
    mapSeed: ctx.seed,
    seedText,
    balanceVersion,
    wave: ctx.waveIndex,
    gold: ctx.gold,
    lives: ctx.lives,
    rngState: ctx.rng.state >>> 0,
    towers,
    buildings,
    critItems: { ...ctx.critItems },
    stats: {
      ...ctx.stats,
      damage: {
        ...ctx.stats.damage,
        byDot: { ...ctx.stats.damage.byDot },
        byElement: { ...ctx.stats.damage.byElement },
      },
    },
    savedAt: Date.now(),
  };
}

/**
 * Restores towers, buildings (with blocker registry + garrison), wave index,
 * gold, lives, crit items, and stats into a freshly cleared `sim` + `ctx`
 * created with `buildContext(snap.worldId, { gold: snap.gold, lives: snap.lives,
 * seed: snap.mapSeed, rngState: snap.rngState })`.
 */
export function restoreRunFromSnapshot(
  sim: Sim,
  ctx: GameContext,
  snap: RunSnapshot
): void {
  const { Tower, Movable, Building, Position } = sim.comps;

  ctx.gold = snap.gold;
  ctx.lives = snap.lives;
  ctx.waveIndex = snap.wave;
  ctx.waveGroups = [];
  ctx.waveActive = false;
  ctx.betweenWaves = true;
  ctx.victory = false;
  ctx.critItems = { ...snap.critItems };
  ctx.stats = {
    ...snap.stats,
    damage: {
      ...snap.stats.damage,
      byDot: { ...snap.stats.damage.byDot },
      byElement: { ...snap.stats.damage.byElement },
    },
  };

  for (const ts of snap.towers) {
    const def = TOWER_DEFS[ts.defId];
    if (!def) continue;
    const stats = towerStats(ts.defId, ts.tier);
    const e = sim.world.createEntity();
    e.add(Position, { x: ts.col + 0.5, y: ts.row + 0.5 });
    e.add(Tower, {
      defId: def.id,
      tier: ts.tier,
      targeting: ts.targeting,
      cooldownTimer: 0,
      targetId: null,
      recoil: 0,
      range: stats.range,
      cooldown: stats.cooldown,
      damage: stats.damage,
      kind: stats.kind,
      projectileSpeed: stats.projectileSpeed,
      splashRadius: stats.splashRadius,
      dots: stats.dots,
      slow: stats.slow,
      projectileVisual: stats.projectileVisual,
      tracer: stats.tracer,
      critBonusChance: ts.critBonusChance,
      critBonusBoost: ts.critBonusBoost,
      element: stats.element,
    });
    e.add(Movable, null);
  }

  for (const bs of snap.buildings) {
    const def = BUILDING_DEFS[bs.defId];
    if (!def) continue;
    const e = sim.world.createEntity();
    e.add(Position, { x: bs.col + 0.5, y: bs.row + 0.5 });
    let blockerTileIdx: number | null = null;
    if (def.needsAdjacentPath) {
      blockerTileIdx = findBlockerTile(ctx.map, sim.blockers, bs.col, bs.row);
      if (blockerTileIdx != null) {
        sim.blockers.set(blockerTileIdx, e.id);
      }
    }
    e.add(Building, {
      defId: def.id,
      tier: bs.tier,
      npcIds: [],
      blockerTileIdx,
      totalInvested: bs.totalInvested,
      warmthReviveT: 0,
    });
    const garrisonSize = buildingStats(def.id, bs.tier).garrisonSize;
    for (let i = 0; i < garrisonSize; i++) {
      spawnNpcForBuilding(sim.world, ctx, sim.comps, e);
    }
  }
}
