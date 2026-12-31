// Freeze meter + frozen/thaw timers (FrostPlan v2 Step 4, meter-only since
// StatusNormalizationPlan.md Phase 4).
//
// Registered after `projectile` and IMMEDIATELY BEFORE `dots`: the frostbite
// DoT (dps + remaining) now lives in the unified `Dots` component and is
// dealt by systems/dots.ts. Frost still runs FIRST so that on the expiry
// frame it reads the UN-decremented `remaining` and clamps its meter step with
// the very same `tickDt = min(dt, remaining)` — dots.ts then deals that clamped
// tick and drops the entry, so neither the meter nor the damage over-deal.
//
// Rules (Mechanics §2–§6, unchanged):
// - the freeze meter grows only while frostbite is ACTIVE + slowed + not
//   frozen + not thawing; resistance caps at meterResistCap (50 %),
// - meter >= 1 → roll against immuneChance (rng is [0, 1)): success = FROZEN,
//   failure = meter reset + resist lockout + resistSeq bump (render cue),
// - slow expiring mid-frostbite PAUSES the meter (holds), frostbite expiry
//   HARD-RESETS it (no freezing in the background),
// - frozenFor/thawFor are else-if ordered: thawFor starts ONLY when
//   frozenFor reaches 0 (no double-decrement on the unfreeze frame),
// - DoT ticks do NOT bump hitSeq (the render bundles them via the HP delta);
//   that now happens in dots.ts, not here.
import type { ECSWorld } from "../ecs.ts";
import type { SimComponents } from "../world.ts";
import { FROST_RULES } from "../../data/types.ts";

export function registerFrost(world: ECSWorld, c: SimComponents) {
  const { Freeze, Dots, Enemy, Movable, Slow, Dead } = c;

  world.defineSystem(
    (entities, { dt, ctx }) => {
      for (const e of entities) {
        const fz = e.get(Freeze);
        const en = e.get(Enemy);
        const res = Math.min(1, Math.max(0, en.statusResistance ?? 0));

        // --- frozen / thaw timers (else-if: no double-decrement on the
        //     unfreeze frame; thawFor starts ONLY when frozenFor hits 0) ---
        if (fz.frozenFor > 0) {
          fz.frozenFor = Math.max(0, fz.frozenFor - dt);
          if (fz.frozenFor === 0) fz.thawFor = FROST_RULES.thawDuration;
        } else if (fz.thawFor > 0) {
          fz.thawFor = Math.max(0, fz.thawFor - dt);
        }

        // --- frostbite LIFETIME lives in Dots now (parallel arrays; scan for
        //     the kind, no allocation). Read BEFORE dots.ts decrements it. ---
        let fbRemaining = 0;
        if (e.has(Dots)) {
          const dots = e.get(Dots);
          for (let i = 0; i < dots.kinds.length; i++) {
            if (dots.kinds[i] === "frostbite") {
              fbRemaining = dots.remaining[i];
              break;
            }
          }
        }
        const fbActive = fbRemaining > 0;

        if (fbActive) {
          // Same clamp as the DoT tick, so meter and damage stay in lockstep.
          const tickDt = Math.min(dt, fbRemaining);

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
        if (!fbActive && fz.meter <= 0 && fz.frozenFor <= 0 && fz.thawFor <= 0) {
          e.delete(Freeze);
        }
      }
    },
    { with: [Freeze, Enemy, Movable], without: [Dead] }
  );
}