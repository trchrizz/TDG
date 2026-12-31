// Run statistics (see docs/RunStatsPlan.md): tracked per run, shown on the
// defeat/victory screens. Plain numbers only — same rule as context.ts, so
// the fixed-timestep loop stays allocation-free. All mutations go through the
// hook functions below so every counter has exactly ONE definition site;
// future stats (per-element display, bosses killed, streaks…) extend the
// types + hooks here, nothing else.

import type { Element, DotKind } from "../data/types.ts";

// Damage attribution kind: a direct hit, or a DoT tick of ANY registered kind
// (StatusNormalizationPlan.md §3.6). Keyed instead of the old
// `"direct" | "burn" | "frostbite"` union, whose `else` branch silently routed
// every non-direct kind into the frostbite bucket.
export type DamageKind = "direct" | DotKind;

export interface DamageStats {
  total: number;
  /** Direct hits (applyHit: towers, splash, crits, garrison NPCs). */
  direct: number;
  /** All DoT ticks — the sum over every `byDot` entry. */
  dot: number;
  /** Per-DoT-kind buckets (final, post-matchup damage), keyed by DotKind —
   *  a new kind lands in its own slot automatically (no fallthrough). */
  byDot: Partial<Record<DotKind, number>>;
  /** Per-element buckets (final, post-matchup damage) — recorded today, displayed later. */
  byElement: Partial<Record<Element, number>>;
}

export interface RunStats {
  /** Enemies killed by damage (NOT enemies that walked into the beacon). */
  enemiesDefeated: number;
  /** Towers placed (upgrades and sells do not count). */
  towersBuilt: number;
  /** Buildings placed (guard/outpost/campfire — the NPC-garrison ones). */
  buildingsBuilt: number;
  /** Gold gained during the run (kill rewards + wave-clear bonuses). */
  goldEarned: number;
  /** Highest single crit hit that landed (post element-multiplier). */
  highestCritDamage: number;
  damage: DamageStats;
}

export function createStats(): RunStats {
  return {
    enemiesDefeated: 0,
    towersBuilt: 0,
    buildingsBuilt: 0,
    goldEarned: 0,
    highestCritDamage: 0,
    damage: { total: 0, direct: 0, dot: 0, byDot: {}, byElement: {} },
  };
}

export function recordKill(s: RunStats): void {
  s.enemiesDefeated++;
}

export function recordTower(s: RunStats): void {
  s.towersBuilt++;
}

export function recordBuilding(s: RunStats): void {
  s.buildingsBuilt++;
}

export function recordGoldEarned(s: RunStats, amount: number): void {
  if (amount > 0) s.goldEarned += amount;
}

/** Keeps the maximum — call with the LANDED crit damage (post-multiplier). */
export function recordCrit(s: RunStats, damage: number): void {
  if (damage > s.highestCritDamage) s.highestCritDamage = damage;
}

/**
 * Records damage dealt to an enemy. `kind` picks the bucket (a direct hit vs.
 * the DotKind that ticked); `element` is the SOURCE element (matchup already
 * applied to `amount` by the caller). Updates total + kind bucket + byElement
 * in one call.
 */
export function recordDamage(
  s: RunStats,
  amount: number,
  element: Element,
  kind: DamageKind
): void {
  if (amount <= 0) return;
  s.damage.total += amount;
  if (kind === "direct") s.damage.direct += amount;
  else {
    s.damage.dot += amount;
    // Keyed bucket — never a fallthrough into another kind.
    s.damage.byDot[kind] = (s.damage.byDot[kind] ?? 0) + amount;
  }
  s.damage.byElement[element] = (s.damage.byElement[element] ?? 0) + amount;
}