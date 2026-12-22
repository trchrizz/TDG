 Still open (explicitly actionable)

 1. Tuning TBDs never landed. chanceGoldMulti, chanceElite, and the four probItem* fields are still
    flagged "TBD in tuning" in the audit table, and Step 8's done-list doesn't mention them. No
    DROP_RULES/ELITE_RULES object was created either (only BURN_RULES was).
 2. Payload.radius comment for cannon. §4 says to note in the Payload.radius comment that cannon's
    radius: 0.8 is ignored (projectile.ts only splashes on kind === "aoe"). Step 8 fixed the
    beacon, immuneChance, and WaveEntry.route comments, but this one isn't in its done-list —
    appears unaddressed.

 Intentionally deferred (each has a documented trigger — not bugs, just parked)

 ┌───────────────────────────────────────────────────┬────────────────────────────────────────────┐
 │ Item                                              │ Trigger to un-defer                        │
 ├───────────────────────────────────────────────────┼────────────────────────────────────────────┤
 │ physicalResist / tank armor                       │ When Tanks actually get armor (recipe      │
 │                                                   │ already written in §6.2)                   │
 ├───────────────────────────────────────────────────┼────────────────────────────────────────────┤
 │ statusImmuneScale + slowResistSeq/burnResistSeq   │ When immuneChance gets wired for burn/slow │
 │                                                   │ (currently freeze-only)                    │
 ├───────────────────────────────────────────────────┼────────────────────────────────────────────┤
 │ EnemyDef.rank / isBoss / tags                     │ When a 2nd boss or tagged enemies exist    │
 ├───────────────────────────────────────────────────┼────────────────────────────────────────────┤
 │ flying / canTargetFlying                          │ Only if flying waves are on the roadmap    │
 │                                                   │ (explicitly excluded in Step 8)            │
 ├───────────────────────────────────────────────────┼────────────────────────────────────────────┤
 │ ELEMENT_REACTIONS (Steam/Shatter)                 │ When that feature pass starts              │
 ├───────────────────────────────────────────────────┼────────────────────────────────────────────┤
 │ Enemy→NPC melee reverse matchup                   │ When elemental enemies ship; stays         │
 │ (buildings.ts:461)                                │ physical until then                        │
 ├───────────────────────────────────────────────────┼────────────────────────────────────────────┤
 │ SnapshotProjectile.element / thawing              │ Skipped in Steps 6–7 — only add if the     │
 │                                                   │ renderer consumes them                     │
 ├───────────────────────────────────────────────────┼────────────────────────────────────────────┤
 │ Normalize asymmetric status fields                │ When more DoTs (poison/shock/bleed) are    │
 │ (TowerDef.status+frostbite vs NpcDef.burn)        │ added                                      │
 ├───────────────────────────────────────────────────┼────────────────────────────────────────────┤
 │ Per-enemy elementResist table                     │ Doc recommends against ever adding it      │
 │                                                   │ alongside ELEMENT_MATRIX                   │
 └───────────────────────────────────────────────────┴────────────────────────────────────────────┘

 Vague / undecided

 - Nothing structurally vague left — the four §6 plan mismatches were all resolved, design rules
   (1.3/0.77, DoT scaling, physical-neutral) are locked, and the ordering inversion was fixed.
 - The only soft spot: the Element union lists 9 elements but the matrix only ships fire↔ice.
   That's by design ("add matchups as elements ship"), but it means 7 elements currently have zero
   gameplay content — worth deciding if you ever prune the union.

 Bottom line: the element/immunity pipeline is complete and verified. The only genuinely open work
 is (1) the drop/gold/elite tuning TBDs and (2) the cannon-radius comment; everything else is
 deliberately parked behind feature triggers.