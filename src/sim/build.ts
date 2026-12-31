// Tower placement logic. Pure sim (no Three.js): validates a grid cell and
// creates the tower entity. The UI calls these after raycasting a tile.
// Phase 3.2: sim + ctx are injected — no module-level singletons.
import type { Sim } from "./sim.ts";
import type { GameContext } from "./context.ts";
import { towerStats } from "./world.ts";
import { recordTower } from "./stats.ts";
import { TOWER_DEFS, CRIT_ITEMS, type TargetingMode } from "../data/types.ts";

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
    frostbite: stats.frostbite,
    // Canonical DoT & slow (StatusNormalizationPlan.md Phase 3) — dual-emitted
    // alongside the legacy fields; towerStats fills both from one resolution.
    dots: stats.dots,
    slow: stats.slow,
    projectileVisual: stats.projectileVisual,
    tracer: stats.tracer,
    critBonusChance: 0,
    critBonusBoost: 0,
    // Damage element (beforeScaling Step 3) — towerStats resolves it from
    // payload.element (frost = "ice"); def-level static, upgrades never
    // change it (same pattern as projectileVisual/tracer).
    element: stats.element,
  });
  e.add(Movable, null);
  ctx.gold -= def.cost;
  ctx.onGoldChange(ctx.gold);
  recordTower(ctx.stats); // towers only — upgrades/sells do not count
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
  t.frostbite = stats.frostbite;
  t.dots = stats.dots;
  t.slow = stats.slow;
  ctx.gold -= up.cost;
  ctx.onGoldChange(ctx.gold);
  return { ok: true };
}

// --- Crit booster items (rev9) ------------------------------------------------
// Inventory lives on the run context (counts per item id, like gold). Drops
// from enemies come later via addCritItems; players spend items on a single
// tower with applyCritItem. Caps: crit chance 100%, crit-boost bonus +100%
// (a x2.0 base tower can reach x3.0). The last item that would overshoot is
// clamped exactly onto the cap and still consumed.

export interface ApplyCritItemResult {
  ok: boolean;
  reason?: "unknown-item" | "no-items" | "capped" | "unknown-tower";
}

/** Current crit bonus headroom of a tower (0 = fully stacked). */
export function critCapRemaining(
  sim: Sim,
  tower: any
): { chance: number; boost: number } {
  const { Tower } = sim.comps;
  const t = tower.get(Tower);
  const def = TOWER_DEFS[t.defId];
  return {
    chance: Math.max(0, 1 - (def.critChance + t.critBonusChance)),
    boost: Math.max(0, 1 - t.critBonusBoost),
  };
}

export function applyCritItem(
  sim: Sim,
  ctx: GameContext,
  tower: any,
  itemId: string
): ApplyCritItemResult {
  const { Tower } = sim.comps;
  const item = CRIT_ITEMS[itemId];
  if (!item) return { ok: false, reason: "unknown-item" };
  if (!tower || !tower.has(Tower)) return { ok: false, reason: "unknown-tower" };
  if ((ctx.critItems[itemId] ?? 0) <= 0) return { ok: false, reason: "no-items" };
  const t = tower.get(Tower);
  const def = TOWER_DEFS[t.defId];

  // Epsilon: repeated 0.1 additions can undershoot the cap by ~1e-16; snap
  // onto it so "stacked to 100%" is exact (and the next apply reports
  // capped instead of offering another 0.0000000001%).
  const EPS = 1e-9;

  if (item.kind === "chance") {
    const cap = 1 - def.critChance;
    if (t.critBonusChance >= cap - EPS) return { ok: false, reason: "capped" };
    t.critBonusChance = t.critBonusChance + item.value >= cap - EPS ? cap : t.critBonusChance + item.value;
  } else {
    if (t.critBonusBoost >= 1 - EPS) return { ok: false, reason: "capped" };
    t.critBonusBoost = t.critBonusBoost + item.value >= 1 - EPS ? 1 : t.critBonusBoost + item.value;
  }

  ctx.critItems[itemId]--;
  ctx.onCritItemsChange(ctx.critItems);
  return { ok: true };
}

/** Grant crit items (enemy drops, wave rewards, ...). Counts stack. */
export function addCritItems(ctx: GameContext, itemId: string, count: number): void {
  if (!CRIT_ITEMS[itemId] || count <= 0) return;
  ctx.critItems[itemId] = (ctx.critItems[itemId] ?? 0) + count;
  ctx.onCritItemsChange(ctx.critItems);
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