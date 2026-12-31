# Run Statistics Wiring Plan — TDG

> Wire the summary stats shown on the defeat/victory end screens. `RunStatsBlock`
> (`src/ui/hud.tsx`) used to show placeholders (`—`) for everything except
> "Waves Reached". This plan adds a dedicated stats module so future updates
> (per-element damage, bosses killed, streaks…) have one obvious home instead
> of scattered `ctx.stats.x++` lines.

## Status: Phases 1–5 IMPLEMENTED ✅

Implemented in one pass; `npm run typecheck` clean, `npm test` 63/63 green.
Manual play-test (defeat / victory / restart) still outstanding — see Verification.

| Phase | State | Notes |
|---|---|---|
| 1 — `src/sim/stats.ts` | ✅ done | File created exactly as specified below |
| 2 — Context wiring | ✅ done | `GameContext.stats` + `createStats()` in `buildContext` |
| 3 — Hook points | ✅ done | All 8 hooks in, at the sites in the table below |
| 4 — Store + sync | ✅ done | `runStats` + `setRunStats`; reset in `startRunWithWorld`; pushed once when `ended` flips in the frame tick |
| 5 — HUD + i18n | ✅ done | 7 real rows on both end screens, `Intl.NumberFormat`; `death.buildingsBuilt` + `death.highestCrit` added in EN + DE |
| 6 — Optional extras | ⬜ not started | `SavedRun` persistence, DebugPanel, per-element display |

Implementation deviations from the original sketch (all intentional):
- `recordGoldEarned` ignores non-positive amounts internally (`if (amount > 0)`),
  so `main.tsx` passes the raw delta `g - lastGold` instead of `Math.max(0, …)`.
- The store's initial `runStats` is `createStats()` (fresh zeros), not a shared
  constant — each run gets its own object; no aliasing risk.

**Scope:** sim-side counters + store plumbing + HUD display + i18n keys.
**Out of scope:** DebugPanel integration (future), stat animations, per-wave
breakdowns (future — the module design supports it).

**Design decisions (locked):**
- `towersBuilt` counts **towers only** (no upgrades, no sells).
- `buildingsBuilt` counts placed **buildings** (guard/outpost/campfire —
  i.e. exactly the NPC-garrison buildings). Separate stat, separate counter.
- `totalDamage` includes **all** damage dealt to enemies, with a breakdown:
  direct hits, DoT ticks, burn DoT, frostbite DoT, and per-element buckets
  (`byElement`) for future use.
- **Highest crit damage** is recorded (max single crit hit, post-element-
  multiplier — the damage that actually landed).
- `goldEarned` is tracked in the run layer (gold-delta), so kill rewards and
  wave-clear bonuses are both covered without touching the sim.

---

## Phase 1 — `src/sim/stats.ts` (new file) — ✅ DONE

Plain numbers only (consistent with `context.ts`: allocation-free fixed step).
All mutations go through hook functions so definitions live in one place.

```ts
import type { Element } from "../data/types.ts";

export interface DamageStats {
  total: number;
  direct: number;                    // applyHit: towers, splash, crits, NPC melee
  dot: number;                       // burn + frostbite ticks
  burn: number;                      // fire burn ticks
  frostbite: number;                 // ice frostbite ticks
  byElement: Partial<Record<Element, number>>;
}

export interface RunStats {
  enemiesDefeated: number;
  towersBuilt: number;
  buildingsBuilt: number;
  goldEarned: number;
  highestCritDamage: number;         // max single crit hit (landed damage)
  damage: DamageStats;
}

export function createStats(): RunStats;

export function recordKill(s: RunStats): void;
export function recordTower(s: RunStats): void;
export function recordBuilding(s: RunStats): void;
export function recordGoldEarned(s: RunStats, amount: number): void;
export function recordCrit(s: RunStats, damage: number): void; // keeps max
export function recordDamage(
  s: RunStats, amount: number, element: Element,
  kind: "direct" | "burn" | "frostbite",
): void; // updates total + kind bucket + byElement[element]
```

**Done when:** file compiles, `typecheck` green, no consumers yet.

> **Update (StatusNormalizationPlan.md Phase 7):** the `burn` / `frostbite`
> buckets are **superseded by `byDot: Partial<Record<DotKind, number>>`**, and
> `recordDamage` now takes `kind: DamageKind` where
> `type DamageKind = "direct" | DotKind`. The old `else`-branch trap (any
> non-direct kind silently landing in frostbite) is gone — a new kind lands in
> its own `byDot` slot. `dot` keeps its meaning (sum over `byDot`), `total` and
> `direct` are unchanged, so no consumer had to move.

---

## Phase 2 — Context wiring (`src/sim/context.ts`) — ✅ DONE

- [x] `GameContext` gains `stats: RunStats`.
- [x] `buildContext()` initialises `stats: createStats()`.

Sim stays plain-data; logic stays in `stats.ts`.

---

## Phase 3 — Hook points (verified choke points) — ✅ DONE

| Stat | File | Where |
|---|---|---|
| `enemiesDefeated` | `src/sim/systems/cleanup.ts` | the `e.has(Enemy)` kill-gold branch (one count per kill; enemies that walk into the beacon are NOT kills and are not counted) |
| `towersBuilt` | `src/sim/build.ts` | `placeTower()` at `ctx.gold -= def.cost` |
| `buildingsBuilt` | `src/sim/buildings.ts` | `placeBuilding()` |
| `direct` damage | `src/sim/systems/attack.ts` | `applyHit()` after `finalDamage` is computed — every direct-hit caller funnels through here (towers, projectile impact + splash, garrison NPCs) |
| DoT ticks *(superseded rows below)* | `src/sim/systems/dots.ts` | **Phase 7:** the single tick system iterating `DOT_KINDS` — `dps × (1 − res) × elementMult × tickDt` → `recordDamage(..., rules.element, kind)` (`:66`). Supersedes the old `world.ts` burn tick (~line 425) and `systems/frost.ts` tick (~line 58), both retired by the `Status` → `Dots` / meter-only-`Freeze` split |
| `highestCritDamage` | `src/sim/systems/attack.ts` | `applyHit()` when `crit === true`: `recordCrit(ctx.stats, finalDamage)` — covers towers AND any future crit source through the same funnel |
| `goldEarned` | `src/main.tsx` | `bindRunCallbacks`: keep `lastGold` per run; on `onGoldChange(g)`, `recordGoldEarned(ctx.stats, Math.max(0, g - lastGold))` |

Notes:
- Damage is counted **dealt to enemies only** (that is what all the hooks above target). Damage enemies deal to towers/NPCs is not counted.
- Crit recording uses the **landed** damage (post element-multiplier), so the number on screen matches what the damage popup would have shown.

**Done when:** all hooks in, `npm test` green, no behaviour change to gameplay.

---

## Phase 4 — Store + sync (`src/ui/store.ts`, `src/main.tsx`) — ✅ DONE

- [x] `UIState.runStats: RunStats` + initial zeros; mutator `setRunStats(stats)`.
- [x] Reset to `createStats()` on run start / restart / map load (wherever `buildContext` is called).
- [x] The sim is **paused** once `lives <= 0` or `victory` (`runner.ts`), so stats are frozen at end-of-run: push `runStats` to the store **once** when `ended` flips (main.tsx ~line 516–519), not every frame.

**Done when:** store carries live stats; end screens read real values.

---

## Phase 5 — HUD (`src/ui/hud.tsx`) + i18n — ✅ DONE

- [x] `RunStatsBlock`: replace the four `—` placeholders with store values.
- [x] Rows on both end screens:
  1. Waves Reached (existing)
  2. Enemies Defeated
  3. Towers Built
  4. Buildings Built *(new row — needs i18n key)*
  5. Total Damage
  6. Highest Crit *(new row — needs i18n key)*
  7. Gold Earned
- [x] Format with `Intl.NumberFormat` (thousands separator; damage totals get large).
- [x] DoT split (burn / frostbite) is **tracked but not shown** for now — surfaces later in the DEV stats panel or as a collapsible sub-block.
- [x] i18n: add `death.buildingsBuilt` and `death.highestCrit` to `src/i18n/locales/en.ts` + `de.ts` (deep-mirror type keeps them in sync automatically).

**Done when:** both end screens show real, formatted numbers in EN and DE.

---

## Phase 6 (optional — ⬜ NOT started, future work)

- **Persist stats in `SavedRun`** (`src/ui/store.ts` ~line 219): add
  `stats?: RunStats` (optional → backward-compatible with old saves). One
  field stabilises the save contract for all future stat additions.
- **DebugPanel**: show `ctx.stats` live during a run.
- **Per-element display**: `byElement` is already recorded; UI later.

---

## Verification

- [x] `npm run typecheck` → clean
- [x] `npm test` → green, 63/63 (`sim.test.ts` unchanged behaviour; kill-reward test still passes)
- [ ] Manual: play to defeat → stats match observed play (kill count vs. waves, gold earned ≈ spent + leftover − start 200)
- [ ] Manual: win (or force `victoryWave`) → victory screen shows same block with real numbers
- [ ] Manual: restart after a run → stats reset to zeros (no leakage from previous run)

## Risks

- Double-counting: each stat has exactly one hook site (table above) — do not add a second.
- Missed damage paths: DoT lives outside `applyHit` (world.ts burn tick, frost.ts) — both covered explicitly.
- Stat leakage across restarts: reset happens in `buildContext` consumers (Phase 4), verify with the manual restart check.