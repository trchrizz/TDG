// Frostbite DoT + freeze meter (FrostPlan v2, Step 4).
//
// Registered after `projectile` and before `waveSpawner`/`cleanup`: hits
// applied this frame get their first tick the same frame, and cleanup still
// sees frostbite-dead / frozen enemies.
//
// Rules (Mechanics §2–§6):
// - frostbite ticks RAW dps × (1 − statusResistance) × ELEMENT_MATRIX("ice",
//   target element) at TICK time (dynamic resistance changes apply cleanly;
//   refresh keeps raw dps comparable; DoTs scale with the matrix like direct
//   hits — beforeScaling Step 5),
// - the final tick is clamped (tickDt = min(dt, remaining)) so the expiry
//   frame never over-deals,
// - ticks do NOT bump hitSeq — the render bundles them via the HP delta into
//   a separate frost popup accumulator (like burn ticks),
// - the freeze meter grows only while slowed + not frozen + not thawing;
//   resistance caps at meterResistCap (50 %),
// - meter >= 1 → roll against immuneChance (rng is [0, 1)): success = FROZEN,
//   failure = meter reset + resist lockout + resistSeq bump (render cue),
// - slow expiring mid-frostbite PAUSES the meter (holds), frostbite expiry
//   HARD-RESETS it (no freezing in the background),
// - frozenFor/thawFor are else-if ordered: thawFor starts ONLY when
//   frozenFor reaches 0 (no double-decrement on the unfreeze frame).
import type { ECSWorld } from "../ecs.ts";
import type { SimComponents } from "../world.ts";
import { FROST_RULES, elementMultiplier } from "../../data/types.ts";
import { recordDamage } from "../stats.ts";

export function registerFrost(world: ECSWorld, c: SimComponents) {
  const { Freeze, Health, Enemy, Movable, Slow, Dead } = c;

  world.defineSystem(
    (entities, { dt, ctx }) => {
      for (const e of entities) {
        const fz = e.get(Freeze);
        const hp = e.get(Health);
        const en = e.get(Enemy);
        const res = Math.min(1, Math.max(0, en.statusResistance));

        // --- frozen / thaw timers (else-if: no double-decrement on the
        //     unfreeze frame; thawFor starts ONLY when frozenFor hits 0) ---
        if (fz.frozenFor > 0) {
          fz.frozenFor = Math.max(0, fz.frozenFor - dt);
          if (fz.frozenFor === 0) fz.thawFor = FROST_RULES.thawDuration;
        } else if (fz.thawFor > 0) {
          fz.thawFor = Math.max(0, fz.thawFor - dt);
        }

        // --- frostbite DoT: clamped final tick, resistance at TICK time,
        //     no hitSeq bump (render bundles via HP delta) ---
        if (fz.remaining > 0) {
          const tickDt = Math.min(dt, fz.remaining);
          fz.remaining -= tickDt;
          // DoT element scaling (beforeScaling Step 5): frostbite is ICE-
          // element damage — the matchup applies at TICK time, same rule as
          // direct hits and burn ticks (documented next to FROST_RULES).
          const effDps =
            fz.damagePerSecond * (1 - res) * elementMultiplier("ice", en.element);
          if (effDps > 0) {
            hp.current -= effDps * tickDt;
            // Run stats (docs/RunStatsPlan.md §3): frostbite DoT is ICE-element.
            recordDamage(ctx.stats, effDps * tickDt, "ice", "frostbite");
          }

          // --- freeze meter: grows only while slowed, not frozen, not thawing ---
          const slowActive = e.has(Slow) && e.get(Slow).remaining > 0;
          if (slowActive && fz.frozenFor <= 0 && fz.thawFor <= 0) {
            const meterRes = 1 - Math.min(res, FROST_RULES.meterResistCap);
            const passiveRate = fz.meterPerSecond ?? FROST_RULES.meterPerSecond;
            fz.meter += passiveRate * tickDt * meterRes;
            if (fz.meter >= 1) {
              fz.meter = 0; // hard reset either way
              if (en.statusImmunities?.includes("freeze")) {
                // Hard immunity (beforeScaling Step 5): no roll at all —
                // immunity ≠ a resisted roll, so NO resist lockout and NO
                // resistSeq bump (the render cue stays silent).
              } else if (ctx.rng.next() >= en.immuneChance) {
                fz.frozenFor = FROST_RULES.frozenDuration;
              } else {
                // Failed roll: resist lockout + render cue (no silent reset).
                fz.thawFor = Math.max(fz.thawFor, FROST_RULES.resistLockout);
                fz.resistSeq++;
              }
            }
          }
          // slow inactive while frostbite runs → meter PAUSES (holds), no decay.
        } else if (fz.meter > 0) {
          fz.meter = 0; // hard reset on frostbite expiry (no decay constant)
        }

        // --- full cleanup, no ghost component ---
        if (fz.remaining <= 0 && fz.meter <= 0 && fz.frozenFor <= 0 && fz.thawFor <= 0) {
          e.delete(Freeze);
        }
      }
    },
    { with: [Freeze, Health, Enemy, Movable], without: [Dead] }
  );
}