Frost Phase 3:

## Future synergies (out of scope, from `Map und Element Design.md`)

- **Per-source frostbite stacking** (`sources[3]`, max 3) — copy of `applyBurnStatus`; needed only if ice NPCs / a second frost source ship. The "only slowed" guard already anticipates it.

- **Shatter** (Frost + Bomber): bomber hits on a FROZEN enemy deal bonus damage / armor break — natural follow-up once `frozen` is a visible state.
- **Steam cloud** (Frost + Fire): enemy with burn + frostbite simultaneously → short slowing mist. Needs the coexistence this plan's separate `Status`/`Slow`/`Freeze` slots guarantee (Step 2).
- **Ice NPCs / second frost source**: enables per-source stacking (copy `applyBurnStatus`), the "only slowed" guard already anticipates it.






1. Bugs & traps in the current filesSecond frost hit via applyHit skips applyFrostbite: In attack.ts, when target already has an active Slow (cur.remaining > 0), the refresh block ends with return;, bypassing the if (frostbite) applyFrostbite(...) line underneath. projectile.ts masks this today, but any beam, melee, or future caller using applyHit will fail to apply or refresh frostbite on an already-slowed target.   sourceId = 0 wipes burn DPS to 0 on refresh: applyBurnStatus uses 0 as the empty-slot sentinel in sources = [0, 0, 0], while registerAttack hardcodes sourceId: 0 for towers. No tower burns today, so it's dormant—but the moment you add a Fire tower, a second hit sees sources.includes(0) === true, computes n = 0, and sets cur.damagePerSecond = baseDps * 0 (even though snapshot.ts clamps stacks with Math.max(1, ...)). Passing tower.id (or checking sourceId > 0) avoids this.   status.type vs. status.kind is masked by any: StatusEffect in types_2.ts uses type: "slow" | "burn", while elementOfStatus and applyHit in attack.ts accept status: any and read status.kind. Passing a raw StatusEffect from TOWER_DEFS silently misclassifies burn as HitElement.ICE and applies a Slow with NaN factor.   Unclamped / optional statusResistance: EnemyDef.statusResistance is optional in types_2.ts, and applyHit computes status.factor * (1 - target.get(Enemy).statusResistance) with neither ?? 0 nor a [0, 1] clamp—the exact same undefined trap as the immuneChance bug from Step 10 (1 - undefined yields NaN).   Standalone frostbite hits are blocked: applyHit exits at if (!status) return; before reaching applyFrostbite, so a future frost source that deals frostbite to an already-slowed enemy without also re-applying slow won't trigger it.   Leftover Slow / Position cleanup in snapshot.ts and types_2.ts:SnapshotEnemy.status.kind is still typed "slow" | "burn" and snapshot.ts still emits status.factor even though burn sets factor: 0 and slow moved to SnapshotEnemy.slow.SnapshotBuilding.z reads pos.y ?? pos.z, while enemies, projectiles, towers, and NPCs all read pos.z ?? pos.y.e.get(Enemy) is called six separate times per enemy in the snapshot loop (minor, easy to cache as const en = e.get(Enemy)).   Hardcoded tower visuals break data-driven towers: registerAttack switches on t.defId === "cannon" | "splash" | "sniper" | "frost" for visual and tracer, contradicting the types_2.ts header note about adding towers without touching sim code. Moving optional projectileVisual?: string and tracer?: boolean onto Payload keeps new elemental towers purely declarative.   




