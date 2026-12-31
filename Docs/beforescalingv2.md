# beforeScaling v2 — follow-up audit (status refresh)

> Original audit list preserved below, with a status refresh on top. Every item
> was re-verified against the current repo (grep + code read). Date of refresh:
> after the RunStats wiring pass (see docs/RunStatsPlan.md).

## Status summary

| # | Item | Status |
|---|------|--------|
| 1 | Tuning TBDs (chanceGoldMulti, chanceElite, probItem*) | ⬜ **STILL OPEN** — fields exist in `data/types.ts` only, read nowhere in `src/`; no DROP_RULES/ELITE_RULES object |
| 2 | Cannon `payload.radius` comment | ✅ **RESOLVED / doc stale** — comment at types.ts now reads "aoe makes radius: 0.8 live", and projectile.ts splashes on `kind === "aoe" && radius > 0`; cannon IS aoe, so the radius works. No fix needed |
| 3 | statusImmuneScale + slowResistSeq/burnResistSeq | ⚠️ **MOSTLY LANDED** — attack.ts rolls `immuneChance × SOFT_STATUS_RULES.immuneDamping` (×0.5) for slow AND burn, with resist lockouts + seq cues; covered by tests ("resisted slow → lockout + slowResistSeq"). A distinct `statusImmuneScale` field still doesn't exist |
| 4–9 | Remaining deferred items | ⚠️ **Mostly unchanged** — physicalResist/tank armor **LANDED** as flat `defense` (2026-12-31, see note below the deferred table); the rest still deferred as documented |

Element matrix note is also slightly stale: matrix now ships fire↔ice (1.3/0.77),
ice↔wind (1.3) and self-resistances (fire/fire, ice/ice = 0.77) — not just fire↔ice.
The "7 elements with zero gameplay content" point still stands.

---

 Still open (explicitly actionable)

 1. Tuning TBDs never landed. chanceGoldMulti, chanceElite, and the four probItem* fields are still
    flagged "TBD in tuning" in the audit table, and Step 8's done-list doesn't mention them. No
    DROP_RULES/ELITE_RULES object was created either (only BURN_RULES was).
    → RE-VERIFIED: still true. Grep over all of src/ finds these fields only in
    data/types.ts (enemy defs); nothing reads them. Elites, gold-multipliers and
    item-drops are dead data today.
 2. Payload.radius comment for cannon. §4 says to note in the Payload.radius comment that cannon's
    radius: 0.8 is ignored (projectile.ts only splashes on kind === "aoe"). Step 8 fixed the
    beacon, immuneChance, and WaveEntry.route comments, but this one isn't in its done-list —
    appears unaddressed.
    → RE-VERIFIED: stale. The comment now documents that "aoe" makes radius: 0.8 live, and
    projectile.ts does splash for kind === "aoe" — cannon's radius is functional. Nothing to do.

 Intentionally deferred (each has a documented trigger — not bugs, just parked)

 ┌───────────────────────────────────────────────────┬────────────────────────────────────────────┬──────────────────────────────┐
 │ Item                                              │ Trigger to un-defer                        │ Status (refresh)           │
 ├───────────────────────────────────────────────────┼────────────────────────────────────────────┼──────────────────────────────┤
 │ physicalResist / tank armor                       │ When Tanks actually get armor (recipe      │ ✅ LANDED — flat `defense`  │
 │                                                   │ already written in §6.2)                   │ landed 2026-12-31, below   │
 ├───────────────────────────────────────────────────┼────────────────────────────────────────────┼──────────────────────────────┤
 │ statusImmuneScale + slowResistSeq/burnResistSeq   │ When immuneChance gets wired for burn/slow │ ⚠️ mostly landed: burn/slow│
 │                                                   │ (currently freeze-only)                    │ immunity + lockouts + seqs │
 │                                                   │                                            │ are wired in attack.ts    │
 │                                                   │                                            │ (immuneDamping ×0.5);     │
 │                                                   │                                            │ tested. No standalone    │
 │                                                   │                                            │ statusImmuneScale field.   │
 ├───────────────────────────────────────────────────┼────────────────────────────────────────────┼──────────────────────────────┤
 │ EnemyDef.rank / isBoss / tags                     │ When a 2nd boss or tagged enemies exist    │ ⬜ still deferred           │
 ├───────────────────────────────────────────────────┼────────────────────────────────────────────┼──────────────────────────────┤
 │ flying / canTargetFlying                          │ Only if flying waves are on the roadmap    │ ⬜ still deferred           │
 │                                                   │ (explicitly excluded in Step 8)            │                          │
 ├───────────────────────────────────────────────────┼────────────────────────────────────────────┼──────────────────────────────┤
 │ ELEMENT_REACTIONS (Steam/Shatter)                 │ When that feature pass starts              │ ⬜ still deferred           │
 ├───────────────────────────────────────────────────┼────────────────────────────────────────────┼──────────────────────────────┤
 │ Enemy→NPC melee reverse matchup                   │ When elemental enemies ship; stays         │ ⬜ still deferred           │
 │ (buildings.ts:461)                                │ physical until then                        │ (no elementMultiplier     │
 │                                                   │                                            │ call in buildings.ts)    │
 ├───────────────────────────────────────────────────┼────────────────────────────────────────────┼──────────────────────────────┤
 │ SnapshotProjectile.element / thawing              │ Skipped in Steps 6–7 — only add if the     │ ⬜ still deferred           │
 │                                                   │ renderer consumes them                     │ (no element field on     │
 │                                                   │                                            │ SnapshotProjectile)     │
 ├───────────────────────────────────────────────────┼────────────────────────────────────────────┼──────────────────────────────┤
 │ Normalize asymmetric status fields                │ When more DoTs (poison/shock/bleed) are    │ ✅ DONE — no longer deferred  │
 │ (TowerDef.status+frostbite vs NpcDef.burn)        │ added                                      │  (DotKind + DOT_RULES + Dots │
 │                                                   │                                            │  comp; adding a kind is now  │
 │                                                   │                                            │  data-only: registry entry   │
 │                                                   │                                            │  + i18n label. RunStats keys │
 │                                                   │                                            │  byDot per DotKind (no enum).│
 ├───────────────────────────────────────────────────┼────────────────────────────────────────────┼──────────────────────────────┤
 │ Per-enemy elementResist table                     │ Doc recommends against ever adding it      │ ⬜ correctly absent         │
 │                                                   │ alongside ELEMENT_MATRIX                   │                          │
 └───────────────────────────────────────────────────┴──────────────────────────────┴──────────────────────────┘

 **Normalize asymmetric status fields — LANDED** (`Docs/StatusNormalizationPlan.md`,
Phases 0–8, all green). Shipped: `DotKind` / `DotEffect` / `DOT_RULES` /
`DOT_KINDS` in `data/types.ts`, one unified `Dots` ECS component (parallel
arrays per kind, zero allocations per frame), keyed `StatusResist.dotLockouts`
/ `dotResistSeq`, `SnapshotEnemy.dots` + keyed `resistSeq`, `DamageStats.byDot`,
and the UI iterating `DOT_KINDS` through a `DotKind → i18n` label registry.
The asymmetry this row described is gone: `TowerDef` and `NpcDef` both declare
`dots?: Partial<Record<DotKind, DotEffect>>`, and the flat `status` /
`frostbite` / `burn` fields plus the `applyBurnStatus` / `applyFrostbite`
wrappers are retired. The `recordDamage` note no longer applies either — it now
takes `DamageKind = "direct" | DotKind` and writes `byDot[kind]`, so a new DoT
gets its own bucket with **no enum edit** (regression-tested with a
hypothetical `"poison"` kind). Adding a DoT is data-only: one `DotKind` + one
`DOT_RULES` entry + one i18n label. Balance untouched — per-kind `resistAt` /
`softRoll` reproduce the previous behaviour exactly (§4.1). Suite **74/74**.

 **physicalResist / tank armor — LANDED (2026-12-31).** Shipped as flat
 `defense: number` on `EnemyDef` (grunt 5 · runner 2 · tank 10 · boss 20),
 wave-scaled +5%/w via `enemyWaveDefense` (data/scaling.ts, rounded). Applied
 in `applyHit` AFTER the element matchup to EVERY direct hit, rounded UP and
 floored at 1 damage (a 0.12 remainder lands as 1); DoT ticks (burn/frostbite)
 are exempt by design — they never route through `applyHit`. Enemy→NPC melee
 is unaffected (NPC targets carry no defense). Deviation from §6.2: flat
 subtraction, not percentage `physicalResist` — deliberate; the % variant
 stays the documented fallback if flat armor needs smoother endless scaling.
 Tests: "armor (defense)" + "armor wave scaling" in sim.test.ts (65/65 green).

 Vague / undecided


 - The only soft spot: the Element union lists 9 elements but the matrix only ships fire↔ice.
   That's by design ("add matchups as elements ship"), but it means 7 elements currently have zero
   gameplay content — worth deciding if you ever prune the union.
   → UPDATE: matrix now also has ice↔wind (1.3) and self-resistances (0.77); fire↔ice remains
   the only cross-family offensive matchup. Still 7 elements without content.