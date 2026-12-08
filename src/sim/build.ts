// Tower placement logic. Pure sim (no Three.js): validates a grid cell and
// creates the tower entity. The UI calls these after raycasting a tile.
// Phase 3.2: sim + ctx are injected — no module-level singletons.
import type { Sim } from "./sim.ts";
import type { GameContext } from "./context.ts";
import { towerStats } from "./world.ts";
import { TOWER_DEFS, type TargetingMode } from "../data/types.ts";

const TARGET_MODES: TargetingMode[] = ["first", "strongest", "closest", "last"];

export interface PlacementResult {
  ok: boolean;
  reason?: "not-enough-gold" | "invalid-tile" | "occupied" | "unknown-tower" | "max-tier";
  entity?: any;
}

export function cycleTargeting(sim: Sim, tower: any): TargetingMode {
  const { Tower } = sim.comps;
  const t = tower.get(Tower);
  const idx = TARGET_MODES.indexOf(t.targeting ?? "first");
  t.targeting = TARGET_MODES[(idx + 1) % TARGET_MODES.length];
  t.targetId = null; // force immediate re-acquisition under new rule
  return t.targeting;
}

export function canPlaceAt(sim: Sim, ctx: GameContext, col: number, row: number): boolean {
  if (col < 0 || row < 0 || col >= ctx.map.width || row >= ctx.map.height) return false;
  const idx = row * ctx.map.width + col;
  const kind = ctx.map.tiles[idx];
  if (kind !== 0) return false; // path or obstacle
  return towerAt(sim, col, row) == null;
}

// Find an existing tower entity occupying a tile (for sell / upgrade).
export function towerAt(sim: Sim, col: number, row: number): any {
  const { Tower, Movable, Position } = sim.comps;
  for (const t of sim.world.query(Tower, Movable)) {
    const pos = t.get(Position);
    if (Math.floor(pos.x) === col && Math.floor(pos.y) === row) return t;
  }
  return null;
}

export function placeTower(
  sim: Sim,
  ctx: GameContext,
  col: number,
  row: number,
  defId: string
): PlacementResult {
  const { Tower, Movable, Position } = sim.comps;
  const def = TOWER_DEFS[defId];
  if (!def) return { ok: false, reason: "unknown-tower" };
  if (ctx.gold < def.cost) return { ok: false, reason: "not-enough-gold" };
  if (!canPlaceAt(sim, ctx, col, row)) return { ok: false, reason: "invalid-tile" };
  if (towerAt(sim, col, row)) return { ok: false, reason: "occupied" };
  const stats = towerStats(defId, 0);
  const e = sim.world.createEntity();
  e.add(Position, { x: col + 0.5, y: row + 0.5 });
  e.add(Tower, {
    defId: def.id,
    tier: 0,
    targeting: defId === "sniper" ? "strongest" : "first",
    cooldownTimer: 0,
    targetId: null,
    recoil: 0,
    range: stats.range,
    cooldown: stats.cooldown,
    damage: stats.damage,
    kind: stats.kind,
    projectileSpeed: stats.projectileSpeed,
    splashRadius: stats.splashRadius,
    status: stats.status,
  });
  e.add(Movable, null);
  ctx.gold -= def.cost;
  ctx.onGoldChange(ctx.gold);
  return { ok: true, entity: e };
}

export function upgradeTower(sim: Sim, ctx: GameContext, tower: any): PlacementResult {
  const { Tower } = sim.comps;
  const t = tower.get(Tower);
  const def = TOWER_DEFS[t.defId];
  const tier = t.tier;
  const up = def.upgradeTiers?.[tier];
  if (!up) return { ok: false, reason: "max-tier" };
  if (ctx.gold < up.cost) return { ok: false, reason: "not-enough-gold" };
  t.tier = tier + 1;
  const stats = towerStats(t.defId, t.tier);
  t.range = stats.range;
  t.cooldown = stats.cooldown;
  t.damage = stats.damage;
  t.kind = stats.kind;
  t.projectileSpeed = stats.projectileSpeed;
  t.splashRadius = stats.splashRadius;
  t.status = stats.status;
  ctx.gold -= up.cost;
  ctx.onGoldChange(ctx.gold);
  return { ok: true };
}

export function sellTower(sim: Sim, ctx: GameContext, tower: any): PlacementResult {
  const { Tower } = sim.comps;
  if (!tower || !tower.has(Tower)) return { ok: false, reason: "unknown-tower" };
  const t = tower.get(Tower);
  const def = TOWER_DEFS[t.defId];
  // Refund original cost plus upgrade spend. Full refund while no wave is in
  // progress (the pre-wave refund window); once a wave starts the refund drops
  // to 70% so impulsive sells during combat cost something.
  let refunded = def.cost;
  for (let i = 0; i < t.tier; i++) refunded += def.upgradeTiers?.[i]?.cost ?? 0;
  const refundFactor = ctx.betweenWaves ? 1.0 : 0.7;
  refunded = Math.floor(refunded * refundFactor);
  ctx.gold += refunded;
  ctx.onGoldChange(ctx.gold);
  tower.delete();
  return { ok: true };
}