// Run statistics (see docs/RunStatsPlan.md): tracked per run, shown on the
// defeat/victory screens. Plain numbers only — same rule as context.ts, so
// the fixed-timestep loop stays allocation-free. All mutations go through the
// hook functions below so every counter has exactly ONE definition site;
// future stats (per-element display, bosses killed, streaks…) extend the
// types + hooks here, nothing else.

import type { Element } from "../data/types.ts";

export interface DamageStats {
  total: number;
  /** Direct hits (applyHit: towers, splash, crits, garrison NPCs). */
  direct: number;
  /** All DoT ticks (= burn + frostbite). */
  dot: number;
  /** Fire burn ticks (world.ts Status system). */
  burn: number;
  /** Ice frostbite ticks (systems/frost.ts). */
  frostbite: number;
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
    damage: { total: 0, direct: 0, dot: 0, burn: 0, frostbite: 0, byElement: {} },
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
 * Records damage dealt to an enemy. `kind` picks the bucket (direct hit vs.
 * DoT tick); `element` is the SOURCE element (matchup already applied to
 * `amount` by the caller). Updates total + kind bucket + byElement in one call.
 */
export function recordDamage(
  s: RunStats,
  amount: number,
  element: Element,
  kind: "direct" | "burn" | "frostbite"
): void {
  if (amount <= 0) return;
  s.damage.total += amount;
  if (kind === "direct") s.damage.direct += amount;
  else {
    s.damage.dot += amount;
    if (kind === "burn") s.damage.burn += amount;
    else s.damage.frostbite += amount;
  }
  s.damage.byElement[element] = (s.damage.byElement[element] ?? 0) + amount;
}