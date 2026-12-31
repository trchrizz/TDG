// Pure wave-scaling curves — single source of truth shared by the sim and
// the DEV-only stats panel (ui/DebugPanel.tsx, F10). Extracted from
// sim/systems/waveSpawner.ts (enemy stat ramps) and sim/context.ts (wave
// composition + clear bonus) so the panel can never drift from the sim.
// No imports besides types — keep this module side-effect free.

import type { RouteName, WaveDef } from "./types.ts";

// --- Enemy stat scaling (formerly waveSpawner.spawnEnemy) ------------------

// Global walk-speed debuff applied to EVERY enemy spawn (design decision:
// the base speeds in ENEMY_DEFS assume a faster pace; -50% keeps towers
// relevant). Applied once here so sim and panel agree.
export const ENEMY_GLOBAL_SPEED_SCALE = 0.5;

// HP: linear +16%/wave, plus a super-linear pressure kick past wave 6
// (exponent 1.6) — before wave 7 players haven't built their upgraded core.
export function enemyWaveHpMult(w: number): number {
  return (
    1 +
    (w - 1) * 0.16 +
    Math.pow(Math.max(0, w - 6), 1.6) * 0.12
  );
}

// Speed: +1.8%/wave, capped at +45% (reached from wave 26 on), then the
// global x0.5 debuff. Returns the FULL multiplier incl. the debuff.
export function enemyWaveSpeedMult(w: number): number {
  return (1 + Math.min(0.45, (w - 1) * 0.018)) * ENEMY_GLOBAL_SPEED_SCALE;
}

// Reward: a small linear wave bump (+4%/wave) so gold income tracks the HP
// ramp, minus a gentle taper (+2%/wave) to keep late-game gold from running
// away. Net: asymptotes to 2x the base reward.
export function enemyWaveReward(baseReward: number, w: number): number {
  return Math.max(
    1,
    Math.round((baseReward * (1 + (w - 1) * 0.04)) / (1 + (w - 1) * 0.02))
  );
}

// Status resistance (slow mitigation): +1.5%/wave past wave 8, capped 0.85.
export function enemyWaveStatusRes(baseRes: number, w: number): number {
  return Math.min(0.85, baseRes + Math.max(0, w - 8) * 0.015);
}

// Defense (flat armor): +5%/wave, rounded. Deliberately GENTLE next to the
// HP curve — enemyWaveHpMult is ~12x by wave 20, and mirroring it here would
// push every late hit to the 1-damage floor (applyHit) long before upgraded
// tower damage (~2.7x max) can keep up. +5%/w keeps armor relevant across
// endless waves without making it absolute. Tune the 0.05 here, nowhere else.
export function enemyWaveDefense(baseDefense: number, w: number): number {
  return Math.round(baseDefense * (1 + (w - 1) * 0.05));
}

// --- Wave composition (formerly context.startWave) -------------------------

export interface WavePlanGroup {
  defId: string;
  count: number;
  spacing: number;
  // Lead-in delay added to the group's first spawn (negative = the group
  // waits that many extra seconds before its first enemy). Base groups: 0,
  // runner rush: -0.8, tanks: -1.5, bosses: -3.5 — staggered entrances.
  leadIn: number;
  // Route pin from the map's startWave entry; added groups leave it unset
  // (each enemy then rolls its per-def route chances).
  route?: RouteName;
}

/**
 * Full spawn plan for wave `w` given the map's base wave definition:
 * base groups scale +18%/wave in count while spacing tightens -4%/wave
 * (floors: 0.25s grunt/runner, 0.9s tank, 2.0s boss), plus the special
 * groups: dense runner rush every 4th wave (w>=4), tanks from wave 2
 * (heavier every 5th), bosses from wave 6 (+1 every 4 waves).
 */
export function wavePlan(w: number, baseWave: WaveDef): WavePlanGroup[] {
  const scale = 1 + (w - 1) * 0.18;
  const density = 1 + (w - 1) * 0.04;

  const groups: WavePlanGroup[] = baseWave.groups.map((g) => ({
    defId: g.defId,
    count: Math.round(g.count * scale),
    spacing: Math.max(0.25, g.spacing / density),
    leadIn: 0,
    route: g.route,
  }));

  // Every 4th wave: dense Runner rush to test Frost slows and Bomber splash.
  if (w >= 4 && w % 4 === 0) {
    groups.push({
      defId: "runner",
      count: Math.round(5 + w * 0.8),
      spacing: Math.max(0.25, 0.5 / density),
      leadIn: -0.8,
    });
  }

  // Tanks from wave 2; every 5th wave (w>=5) is a "heavy" tank wave.
  if (w >= 2) {
    const isHeavyWave = w >= 5 && w % 5 === 0;
    groups.push({
      defId: "tank",
      count: Math.floor(w * (isHeavyWave ? 0.8 : 0.5)),
      spacing: Math.max(0.9, 2.2 / density),
      leadIn: -1.5,
    });
  }

  // Bosses arrive at wave 6 so the early game ramps into them gradually
  // instead of dropping a 600+ HP wall on wave 3; +1 boss every 4 waves.
  if (w >= 6) {
    groups.push({
      defId: "boss",
      count: 1 + Math.floor((w - 6) / 4),
      spacing: Math.max(2.0, 5.0 / density),
      leadIn: -3.5,
    });
  }

  return groups;
}

// --- Wave economy (formerly context.waveClearBonus) ------------------------

// Gold awarded when a wave is fully cleared. Grows with the wave index and
// steepens after wave 5 so later waves fund the escalating difficulty (and
// tower upgrades) instead of leaving players gold-poor mid-run.
export function waveClearBonusFor(w: number): number {
  const kicker = w > 5 ? 3 * Math.pow(w - 5, 1.3) : 0;
  return Math.round(30 + w * 12 + kicker);
}