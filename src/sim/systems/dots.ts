// Unified DoT tick loop (StatusNormalizationPlan.md §3.4 / §4.4).
//
// Registered AFTER `frost` and BEFORE `waveSpawner`/`cleanup`:
//   projectile → frost → dots → waveSpawner → cleanup
// Frost runs first so the frostbite expiry frame still feeds the freeze meter
// with the SAME clamped tickDt (min(dt, remaining)) that dots.ts is about to
// deal before deleting the entry — bit-for-bit compatible with the old
// frost.ts, which owned both the tick and the meter.
//
// Rules preserved from the two former tick sites (world.ts burn tick +
// frost.ts frostbite tick):
// - the final tick is CLAMPED (`tickDt = min(dt, remaining)`) so the expiry
//   frame never over-deals (burn previously subtracted an unclamped dt),
// - resistance mode is PER KIND via `DOT_RULES[kind].resistAt`: "none"
//   (burn) ignores scalar statusResistance, "tick" (frostbite) applies
//   (1 − res) at tick time — no balance change (§4.1),
// - the ELEMENT_MATRIX matchup uses `DOT_RULES[kind].element` as the source
//   side (fire / ice), applied at tick time like every other damage source,
// - ticks do NOT bump hitSeq — the render bundles them via the HP delta,
// - non-enemy targets degrade to a neutral multiplier (no recordDamage)
//   instead of NaN; the query stays `{ Dots, Health }` (NOT Enemy+Movable
//   like frost.ts) so that fallback keeps working,
// - Run stats (docs/RunStatsPlan.md §3): DoT only counts on enemies.
//
// Zero allocations per frame: entries are compacted in place through the
// write index `w`, and the component is deleted only when nothing survived.
import type { ECSWorld } from "../ecs.ts";
import type { SimComponents } from "../world.ts";
import { DOT_RULES, elementMultiplier, type DotKind } from "../../data/types.ts";
import { recordDamage } from "../stats.ts";

export function registerDots(world: ECSWorld, c: SimComponents) {
  const { Dots, Health, Enemy, Dead } = c;

  world.defineSystem(
    (entities, { dt, ctx }) => {
      for (const e of entities) {
        // ComponentDef payloads are untyped — narrow to the Dots shape so the
        // DOT_RULES lookup and the parallel arrays stay type-checked.
        const dots = e.get(Dots) as {
          kinds: DotKind[];
          dps: number[];
          remaining: number[];
          sources: number[][];
        };
        const hp = e.get(Health);
        const en = e.has(Enemy) ? e.get(Enemy) : null;

        let w = 0; // write index — surviving entries are compacted in place
        for (let i = 0; i < dots.kinds.length; i++) {
          const kind = dots.kinds[i];
          const remaining = dots.remaining[i];
          const tickDt = Math.min(dt, remaining);
          const rules = DOT_RULES[kind];
          const dps = dots.dps[i];

          if (dps > 0) {
            const res =
              rules.resistAt === "tick" && en
                ? Math.min(1, Math.max(0, en.statusResistance ?? 0))
                : 0;
            const mult = en ? elementMultiplier(rules.element, en.element) : 1;
            const dmg = dps * (1 - res) * mult * tickDt;
            if (dmg > 0) {
              hp.current -= dmg;
              if (en && ctx) recordDamage(ctx.stats, dmg, rules.element, kind);
            }
          }

          const left = remaining - tickDt;
          if (left > 0) {
            dots.kinds[w] = kind;
            dots.dps[w] = dps;
            dots.remaining[w] = left;
            dots.sources[w] = dots.sources[i];
            w++;
          }
        }

        dots.kinds.length = w;
        dots.dps.length = w;
        dots.remaining.length = w;
        dots.sources.length = w;
        if (w === 0) e.delete(Dots); // no ghost component
      }
    },
    { with: [Dots, Health], without: [Dead] }
  );
}