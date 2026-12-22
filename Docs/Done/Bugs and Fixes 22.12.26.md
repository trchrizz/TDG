1. Bugs & traps in the current filesSecond frost hit via applyHit skips applyFrostbite: In attack.ts, when target already has an active Slow (cur.remaining > 0), the refresh block ends with return;, bypassing the if (frostbite) applyFrostbite(...) line underneath. projectile.ts masks this today, but any beam, melee, or future caller using applyHit will fail to apply or refresh frostbite on an already-slowed target.   sourceId = 0 wipes burn DPS to 0 on refresh: applyBurnStatus uses 0 as the empty-slot sentinel in sources = [0, 0, 0], while registerAttack hardcodes sourceId: 0 for towers. No tower burns today, so it's dormant—but the moment you add a Fire tower, a second hit sees sources.includes(0) === true, computes n = 0, and sets cur.damagePerSecond = baseDps * 0 (even though snapshot.ts clamps stacks with Math.max(1, ...)). Passing tower.id (or checking sourceId > 0) avoids this.   status.type vs. status.kind is masked by any: StatusEffect in types_2.ts uses type: "slow" | "burn", while elementOfStatus and applyHit in attack.ts accept status: any and read status.kind. Passing a raw StatusEffect from TOWER_DEFS silently misclassifies burn as HitElement.ICE and applies a Slow with NaN factor.   Unclamped / optional statusResistance: EnemyDef.statusResistance is optional in types_2.ts, and applyHit computes status.factor * (1 - target.get(Enemy).statusResistance) with neither ?? 0 nor a [0, 1] clamp—the exact same undefined trap as the immuneChance bug from Step 10 (1 - undefined yields NaN).   Standalone frostbite hits are blocked: applyHit exits at if (!status) return; before reaching applyFrostbite, so a future frost source that deals frostbite to an already-slowed enemy without also re-applying slow won't trigger it.   Leftover Slow / Position cleanup in snapshot.ts and types_2.ts:SnapshotEnemy.status.kind is still typed "slow" | "burn" and snapshot.ts still emits status.factor even though burn sets factor: 0 and slow moved to SnapshotEnemy.slow.SnapshotBuilding.z reads pos.y ?? pos.z, while enemies, projectiles, towers, and NPCs all read pos.z ?? pos.y.e.get(Enemy) is called six separate times per enemy in the snapshot loop (minor, easy to cache as const en = e.get(Enemy)).   Hardcoded tower visuals break data-driven towers: registerAttack switches on t.defId === "cannon" | "splash" | "sniper" | "frost" for visual and tracer, contradicting the types_2.ts header note about adding towers without touching sim code. Moving optional projectileVisual?: string and tracer?: boolean onto Payload keeps new elemental towers purely declarative.   

 Verified all 7 claims against the code (note: there's no types_2.ts in the repo — that's src/data/types.ts). Verdicts and fixes:

 Verdicts

 ┌───┬───────────────────────────────┬─────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
 │ # │ Claim                         │ Verdict                                                                                                         │
 ├───┼───────────────────────────────┼─────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
 │ 1 │ Second frost via applyHit     │ TRUE — the slow-refresh branch ended with return; before the frostbite call. Masked today only because the      │
 │   │ skips applyFrostbite          │ frost tower is projectile kind (projectile.ts calls applyFrostbite separately).                                 │
 ├───┼───────────────────────────────┼─────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
 │ 2 │ sourceId = 0 wipes burn DPS   │ TRUE (dormant) — sources.includes(0) is true for the empty-slot sentinel, so n = 0 → damagePerSecond = baseDps  │
 │   │                               │ * 0. No tower burns today, so it can't fire yet.                                                                │
 ├───┼───────────────────────────────┼─────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
 │ 3 │ status.type vs .kind masked   │ PARTIALLY TRUE — real type-safety gap, but no live path: towerStats() (world.ts) already converts .type →       │
 │   │ by any                        │ .kind, and buildings.ts constructs { kind: "burn" } directly. A raw StatusEffect never reaches applyHit today.  │
 ├───┼───────────────────────────────┼─────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
 │ 4 │ Unclamped/optional            │ FALSE as stated — unlike the Step-10 immuneChance bug, the field is always written: waveSpawner.ts:91 does      │
 │   │ statusResistance NaN trap     │ enemyWaveStatusRes(def.statusResistance ?? 0, w) and the test spawner does ?? 0; the component type requires    │
 │   │                               │ number. No NaN path exists.                                                                                     │
 ├───┼───────────────────────────────┼─────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
 │ 5 │ Standalone frostbite hits     │ TRUE — if (!status) return; precedes the frostbite block.                                                       │
 │   │ blocked                       │                                                                                                                 │
 ├───┼───────────────────────────────┼─────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
 │ 6 │ Snapshot leftovers            │ TRUE — status.kind still "slow" | "burn" (Status is burn-only), factor still emitted (always 0, no consumer     │
 │   │                               │ reads it), buildings read pos.y ?? pos.z vs everyone else's pos.z ?? pos.y, and e.get(Enemy) ×6 per enemy.      │
 ├───┼───────────────────────────────┼─────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
 │ 7 │ Hardcoded tower visuals       │ TRUE — defId switch in registerAttack contradicts the data-driven header. Side note: Projectile.tracer is       │
 │   │                               │ currently write-only (render switches purely on the visual string), so it's declarative-ready but unused.       │
 └───┴───────────────────────────────┴─────────────────────────────────────────────────────────────────────────────────────────────────────────────────┘

 Fixes applied

 - systems/attack.ts — restructured applyHit: slow refresh no longer early-returns (fixes #1), frostbite gate runs for refreshed and
   standalone/no-status hits (fixes #5); burn branch kept. applyBurnStatus: n = Math.max(1, …) so a 0-source hit degrades to a plain refresh instead of
   wiping DPS (#2). registerAttack: beams and projectiles now pass tower.id as sourceId (towers stack as burn sources; no Npc comp so aggro is
   unaffected), and visual/tracer come from the component with a kind-based fallback (#7).
 - data/types.ts — new StatusPayload interface (.kind shape) used by all status-applying signatures, making a raw StatusEffect a compile error (#3);
   Payload.projectileVisual?/tracer? (#7) with all 4 towers declaring their look; SnapshotEnemy.status narrowed to kind: "burn", factor removed (#6).
 - sim/world.ts / build.ts — towerStats passes projectileVisual/tracer through; placeTower copies them onto the Tower component;
   Tower.status/Projectile.status typed as StatusPayload.
 - systems/projectile.ts — StatusPayload typing; resistance clamp added (parity hardening, see below).
 - snapshot.ts — en = e.get(Enemy) cached (6→1 lookups), factor dropped from emission, building z aligned to pos.z ?? pos.y (#6).
 - #4 hardening (premise false, but cheap): applyHit and applyStatus now do rawRes ?? 0 + Math.min(1, Math.max(0, …)) clamp, matching frost.ts:35. Zero
   behavior change today, kills the trap if a future spawn path forgets the field.

 Verification

 - tsc --noEmit: clean (was clean before too)
 - npm test: 44/44 pass (same as baseline)
 - Wrote a scratch behavioral script (since deleted) proving the fixes: frostbite lands on already-slowed + standalone no-status hits via applyHit, the
   no-slow gate still holds, sourceId-0 burn refresh keeps DPS while real sources still stack 2×, declarative visuals reach the Tower component, and
   snapshot status has no factor.
