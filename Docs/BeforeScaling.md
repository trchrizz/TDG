anything i should add to my types which is missing so far? any resistanced or imunties? should i add element? which i can then setup an elemt matrix? like fire damage is strong against ice monster by x1.3 but ice wek t firce by 1.3 and so one anything other?

Yes—adding Element and a small data-driven matrix makes a lot of sense right now, before you add more towers, NPCs, or elemental enemy variants. Beyond that, there are a few specific gaps in types.ts (some resistance/immunity limitations, missing flags for bosses/tags, and a couple of leftover mismatches from the Frost rework).

---

## Verification pass (2026-12-22, audited against the codebase)

Legend: ✅ still valid / actionable. (Stale / already-done claims were audited out on 2026-12-22.)

| Claim in this doc | Status |
|---|---|
| `HitElement` mixes PHYSICAL/BURN/ICE; no `Element`/`StatusKind`/`ELEMENT_MATRIX`/`elementMultiplier` anywhere | ✅ confirmed |
| No `element` on `Payload`, `NpcDef`, `EnemyDef`, `MapDef` | ✅ confirmed |
| No `statusImmunities`, no `physicalResist`/armor, no `rank`/`isBoss`/`tags`, no `flying` | ✅ confirmed |
| `statusResistance?: number` optional while `immuneChance` required; only tank sets 0.5 | ✅ confirmed (types.ts:106/131) |
| No `hitEffectiveness` on `SnapshotEnemy`/`SnapshotDeath`; no `element` on `SnapshotProjectile` | ✅ confirmed |
| Only `freezeResistSeq` exists (no slow/burn resist seqs) | ✅ confirmed |
| Burn stack cap (3) lives in `attack.ts applyBurnStatus`, not types.ts; no `BURN_RULES` | ✅ confirmed |
| `chanceGoldMulti`, `chanceElite`, four `probItem*` still "TBD in tuning" | ✅ confirmed |
| `SnapshotEnemy.hitCrit: number` vs `SnapshotDeath.crit: boolean` mismatch | ✅ confirmed |
| `MapTile` interface unused; `MapDef.tiles` is `number[]` | ✅ confirmed |
| `immuneChance` comment still says "(slow / burn)" but only gates the freeze trigger | ✅ confirmed (frost.ts rolls `next() >= en.immuneChance` only) |
| `WaveEntry.route` comment says omitted → "long route", but `waveSpawner.rollRoute` uses per-def `chanceShort/Mid/Long` | ✅ confirmed stale comment |
| Beacon comment says (19,18) but all `PLAIN01_PATHS` end at [0,18]; beacon = last waypoint | ✅ confirmed stale comment |
| cannon `radius: 0.8` ignored (projectile.ts only splashes when `kind === "aoe"`) | ✅ confirmed |
| Asymmetric status fields (TowerDef `status`+`frostbite` vs NpcDef `burn`) | ✅ confirmed |
| `world.get()` returns `any` (ecs.ts:25) — silent-undefined risk is real | ✅ confirmed |
| `applyHit` derives `hitElement` from `elementOfStatus(status)`; no explicit `element` param | ✅ confirmed |
| `registerAttack` does not store an element on Projectile | ✅ confirmed |
| `snapshot.ts` forwards no `hitEffectiveness` | ✅ confirmed |
| `npcCombatSystem`/`blockerCombatSystem` (systems/buildings.ts) call `applyHit` with no element | ✅ confirmed |
Cross-reference note: `Docs/ElementWorldsPlan.md` already plans per-world element *themes* (`ElementId`, BiomeTheme). That audit explicitly says do NOT merge those with `HitElement` — the same separation applies to this damage-`Element` proposal: world theme ≠ damage element namespace.

> **Progress (2026-12-22):** Steps 1–8 are implemented and verified (`tsc --noEmit` green, 45/45 tests after each step; Step 6 added the pipeline test, Step 7 is render-only, Step 8 is the non-functional cleanup pass). The table above records the pre-Step-2 audit state — see the ✅ markers in §5 for what has landed since.

---

1. Element + Element Matrix - DONE
Start with a real Element union and keep it separate from status names. Right now HitElement mixes an element (ICE), a damage type (PHYSICAL), and a status (BURN). Splitting them keeps things clean if you later add non-burn Fire AoE or elemental reactions (like Steam/Shatter):   
types.ts

TypeScript
// Only put elements here that you plan to support; physical stays neutral.
export type Element =
  | "physical"
  | "fire"
  | "ice"
  | "water"
  | "earth"
  | "wind"
  | "lightning"
  | "light"
  | "darkness";

export type StatusKind = "slow" | "burn" | "frostbite" | "freeze";

// Sparse matrix: missing pairs default to 1.0 (neutral).
export const ELEMENT_MATRIX: Partial<
  Record<Element, Partial<Record<Element, number>>>
> = Object.freeze({
  fire: { ice: 1.3, fire: 0.77 },
  ice: { fire: 0.77, wind: 1.3, ice: 0.77 },
  // Add matchups only as those elements actually ship.
});

// Safe helper — never returns undefined/NaN on missing entries.
export function elementMultiplier(atk: Element, def: Element): number {
  return ELEMENT_MATRIX[atk]?.[def] ?? 1;
}
Design rules worth deciding up front:

Use 1 / 1.3 ≈ 0.77 (or 0.75) for "weak against", not 0.7. A 1.3 / 0.7 split quietly punishes wrong matchups slightly harder than it rewards good ones; 1.3 / 0.77 (or 1.3 / 0.75) feels crisp and symmetrical.

Keep "physical" at 1.0 against everything (no weaknesses, no resists) unless you explicitly add armor. That keeps Cannon/Sniper as reliable fallback towers so a player never gets hard-walled by an elemental wave.

Don't hard-block with 0 or 0.5 on normal enemies. In a TD with RNG/seeded waves, 0.75–0.8 rewards matching elements without making a placed tower feel completely dead.

Decide what the matrix multiplies: direct hits only, or elemental DoT ticks (burn / frostbite) too? Applying it to both keeps matchups intuitive—just document it alongside FROST_RULES so tick loops don't diverge.

Where to attach element:

Payload.element?: Element (default "physical", "ice" for frost) — removes guessing element from status.type.

NpcDef.element?: Element ("fire" for fireThrowerNpc, "physical" for guards/raiders) — also lets enemy melee hits use the reverse matchup if you want that later.

EnemyDef.element?: Element (default "physical" so existing grunt/runner/tank/boss stay neutral until elemental variants exist).

MapDef.element?: Element (optional) — clean place to tag elemental map themes later if lighting, visuals, or wave biases read from it.

(And if you keep HitElement for the compact numeric snapshot field, align BURN → FIRE or map Element → numeric enum in one place rather than maintaining two divergent lists.)

2. Resistances & Immunities — what's actually missing
Right now EnemyDef only has one statusResistance?: number and one immuneChance: number. That works for generic waves, but hits a ceiling as soon as you add elemental enemies:   
types.ts

Hard per-status immunities (statusImmunities?: StatusKind[]): A single scalar immuneChance can't say "this Fire Elemental is immune to burn, yet still slowable" or "this Ice Golem never freezes, yet takes 1.3× from Fire." Optional statusImmunities?: StatusKind[] expresses that cleanly without forcing immuneChance: 1 on everything.

Physical mitigation (armor): Right now there's no armor/damage-reduction field—Tanks only differentiate themselves via health: 90 and statusResistance: 0.5.   
types.ts

If you want Sniper (big single hit) to counter Tanks better than rapid/small hits (Frost, Guard), percentage physicalResist?: number scales much more smoothly across endless waves than flat armor (which gets trivialized late-game unless you wave-scale it too).

If you add armor and ELEMENT_MATRIX, resist the urge to also add a per-enemy elementResist?: Record<Element, number> table right away—ELEMENT_MATRIX (global rules) + optional statusImmunities (thematic overrides) + optional physicalResist is way easier to balance and explain to players than two overlapping element-multiplier systems.

Separate chance vs. mitigation per status (only if Phase 4 needs it): If you later wire immuneChance for burn/slow too, you may want statusImmuneScale?: Partial<Record<StatusKind, number>> (or separate freezeImmuneChance vs. statusImmuneChance) so bosses can resist hard freeze at 75% without being 75% immune to slow and burn as well.

Keep "burn" / "frostbite" immunity separate from damage resistance: An Ice enemy taking 0.77× direct ice damage + being immune to freeze usually feels much better than making every ice source deal 0.

3. Other useful additions to consider
Only add these as the features actually get wired—don't bloat types.ts with unused scaffolding:

EnemyDef.rank?: "normal" | "elite" | "boss" (or isBoss?: boolean): Right now there is no way to tell a boss from a normal enemy except checking defId === "boss", which breaks as soon as you add a second boss (e.g. an ice/fire boss). Same idea for optional tags?: string[] if you ever want bonus damage vs. "armored", "flying", etc.

NO FLYING flying?: boolean on EnemyDef + canTargetFlying?: boolean on TowerDef / NpcDef: Only if flying waves are on your roadmap.

Snapshot feedback fields for the matrix & future Phase 4:

SnapshotEnemy & SnapshotDeath: add hitEffectiveness?: -1 | 0 | 1 (weak / neutral / strong) so damagePopups.ts can render a super-effective or resisted cue without importing ELEMENT_MATRIX or looking up EnemyDef.

SnapshotProjectile: add element (or derive FX tint from it) once more than one element fires projectiles.

When you wire immuneChance for burn/slow, you'll need slowResistSeq and burnResistSeq (or a generic resistSeq + resistKind) alongside freezeResistSeq.

Mirror FROST_RULES with BURN_RULES (and later ELITE_RULES / DROP_RULES): FROST_RULES lives cleanly in types.ts, whereas burn's stack cap (3, noted in a SnapshotEnemy comment) lives outside types.ts, and chanceGoldMulti, chanceElite, and the four probItem* fields all still say TBD in tuning. Centralizing those frozen rule objects in types.ts prevents silent magic-number drift.   
types.ts

Data-driven ELEMENT_REACTIONS (later, not now): Since burn, slow, and freeze already have separate slots, keep an eye out for a small declarative reaction table when you implement Steam/Shatter—no need to define it until that pass starts.

4. Existing mismatches & cleanup catches in types.ts
Good things to tighten while you're already editing the file:

EnemyDef.statusResistance?: number is optional, whereas immuneChance is required—only tank sets statusResistance: 0.5. Making statusResistance: number required (0 on grunt/runner/boss) removes silent undefined traps like the immuneChance bug from the Frost rework.

SnapshotEnemy.hitCrit: number vs. SnapshotDeath.crit: boolean — minor mismatch between 0/1 and boolean for the same concept.

Unused MapTile interface: MapTile defines kind: 0 | 1 | 2, but MapDef.tiles is typed as number[] instead of (0 | 1 | 2)[].

Stale comments:

MapDef.waypoints mentions the beacon at (19,18), while PLAIN01_PATHS all end at [0, 18].

EnemyDef.immuneChance comment still says (slow / burn), though right now it only gates the freeze trigger.

WaveEntry.route says omitted routes take "the long route", worth checking against chanceShort/Mid/Long.

TOWER_DEFS.cannon specifies radius: 0.8 on a projectile payload (and sniper has radius: 0) — worth noting in the Payload.radius comment whether cannon uses splash or ignores it.

Asymmetric status fields: TowerDef.payload uses status (burn/slow) + frostbite, while NpcDef uses a standalone burn field. Totally workable today, but worth normalizing if you add more DoTs (poison, shock, bleed) later.

Optional polish: Alias type RGB = [number, number, number] for the repeated color tuples across towers, enemies, buildings, and NPCs.   
types.ts

5. Corrected implementation order (Steps 2–8)

> **Supersedes the earlier (inverted) §5/§6 ordering.** The old plan listed `attack.ts` / `snapshot.ts` *before* `world.ts` / the spawners. Because `world.get()` / `entity.get()` returns `any` (ecs.ts), TypeScript cannot catch a missing component field: `en.element`, `en.statusImmunities`, `t.element` would silently read as `undefined` and fall back to defaults, making the element/immunity wiring a silent no-op with **zero compile errors**. The component schemas and the spawn sites must land **before** their consumers. Work top-to-bottom; every step keeps `tsc --noEmit` green.

**Step 2 — `world.ts`: component schemas & stat builders first.** ✅ DONE (2026-12-22)

> Completed as planned: Enemy/Tower/Projectile schemas, `towerStats`/`npcStats` element passthrough, `toHitElement()` in types.ts. Additionally added `EnemyDef.statusImmunities?: StatusKind[]` here (Step 3 copies it from the def).
- `Enemy` component: add `element: Element`, `statusImmunities?: StatusKind[]`, and `hitEffectiveness: -1 | 0 | 1` (0 = neutral).
- `Tower` component: add `element: Element`. `Projectile` component: add `element: Element`.
- The `Npc` component does **not** store attack stats (they are resolved per-hit by `npcStats()`), so it needs **no** new field — instead wire `element` through the `npcStats()` return (`element: npc.element ?? "physical"`).
- `towerStats()`: pass through `element: payload.element ?? "physical"` — this flows into the Tower component and from there onto spawned Projectiles.
- Prerequisite helper for Step 4: add `toHitElement(element: Element): number` to `types.ts` next to `HitElement` (physical→PHYSICAL, fire→FIRE, ice→ICE; future elements→PHYSICAL until popups support them). Pure mapping, no deps.

**Step 3 — Spawners & creation sites.** ✅ DONE (2026-12-22)

> `waveSpawner` + `spawnTestEnemy` now copy `element` / `statusImmunities` (+ `hitEffectiveness: 0`). Deviation: `placeTower` copies stats field-by-field (no spread), so `element: stats.element` was added explicitly — it would otherwise have been silently dropped.
- `waveSpawner.ts` (`e.add(Enemy, { … })`, ~line 85): copy `element: def.element ?? "physical"` and `statusImmunities: def.statusImmunities` from `EnemyDef` (the existing `statusResistance: enemyWaveStatusRes(def.statusResistance ?? 0, w)` stays).
- Tests' `spawnTestEnemy`: same two fields, so headless fixtures match the real spawner.
- `placeTower` (`build.ts:44`): the Tower component is built from `towerStats()`, so `element` arrives automatically once Step 2 wires `towerStats` — confirm no separate field is dropped.
- `placeBuilding` (`buildings.ts:214`): NPC combat stats come from `npcStats()`, so the NPC element arrives via Step 2's `npcStats` wiring; there is no direct field on the Npc component to update.

**Step 4 — `attack.ts` + `projectile.ts` together (consolidate, don't duplicate).** ✅ DONE (2026-12-22)

> `applyHit` rebuilt per the §6 sketch; `resolveImpact` routed through `applyHit` (duplicated `markHit`/`applyStatus`/`recordDeath` deleted). Additions beyond the plan: campfire ember Projectile spawn (buildings.ts ~296) got `element: stats.element` (a creation site the plan missed — keeps ember attribution FIRE once routed through `applyHit`), and `SnapshotDeath.hitEffectiveness?` landed here (`applyHit` pushes the key; tsc requires the field). `elementOfStatus` is now dead code → Step 8.
- `applyHit`: add an explicit `element: Element = "physical"` param (see the fixed sketch in §6 — **no** legacy-status fallback). Apply `elementMultiplier(element, defElement)` **before** `hp.current -= …` and **before** `deathEvents.push(…)`. Set `en.hitEffectiveness` from `mult`. Check `en.statusImmunities` before `applyBurnStatus`, Slow, and `applyFrostbite`. Remove the early `return` in the burn branch so a burn + frostbite hit can coexist (future reactions).
- `registerAttack`: store `element: t.element` on the spawned `Projectile` (`p.add(Projectile, { … })`) and pass `t.element` into the beam branch's direct `applyHit` call.
- `projectile.ts resolveImpact`: **route it through `applyHit` in this same step** (both AoE and single-target branches) instead of duplicating `markHit`/`applyStatus`/`recordDeath` — keeps the element/immunity math in exactly one place.

**Step 5 — Remaining combat & DoT callers.** ✅ DONE (2026-12-22)

> NPC combat (guard + attacker) passes `stats.element`; enemy→NPC melee passes `"physical"` explicitly; freeze trigger skips on `statusImmunities` "freeze" without a `resistSeq` bump; burn (world.ts Status tick) + frostbite (frost.ts) ticks scale via `ELEMENT_MATRIX` at tick time. Deviation: `applyHit`'s `element` param moved to directly after `damage` (TS1016 — a required param cannot follow the optional `ctx`/`sourceId`/`frostbite` tail); it is now required at every call site.
- `npcCombatSystem` / `blockerCombatSystem` (`buildings.ts`, the `applyHit` call sites ~182 / ~230): pass the resolved `npc.element` (from `npcStats()`) into `applyHit`.
- `frost.ts`: skip the freeze trigger when `en.statusImmunities?.includes("freeze")` — **without** bumping `resistSeq` (immunity ≠ a resisted roll).
- Burn & frostbite tick loops: apply `elementMultiplier("fire" | "ice", en.element)` at tick time (DoTs scale with the matrix — the Step 1 design rule, documented next to `FROST_RULES`).
- Once **every** caller passes `element` explicitly, tighten `applyHit`'s `element` param to **required** (drop the `= "physical"` default) so TS enforces it everywhere.
- Optional / later: the enemy→NPC melee hit (`buildings.ts:461`) could use the enemy's element for the reverse matchup; leave it physical until elemental enemies ship.

**Step 6 — `snapshot.ts`: forward the new read-only fields.** ✅ DONE (2026-12-22)

> `SnapshotEnemy.hitEffectiveness?` added + forwarded from `Enemy.hitEffectiveness`. `deaths` needed no code change (already drained via `splice`, and `SnapshotDeath.hitEffectiveness?` landed in Step 4). `thawing` / `SnapshotProjectile.element` **skipped** — verified the renderer consumes neither (shotfx keys off `visual`/defId; entitySync only diffs `freezeResistSeq`). New headless test proves the Steps 4–6 pipeline end-to-end (1.3×/0.77× damage, burn immunity blocks the status, `hitEffectiveness` in snapshot + death event, post-multiplier death damage): 45/45 green.
- `SnapshotEnemy`: forward `hitEffectiveness: en.hitEffectiveness` (next to the existing `hitElement` at `snapshot.ts:78`).
- `deaths` drains `ctx.deathEvents` directly (`splice`, `snapshot.ts:231`) and `ctx.deathEvents` is typed `SnapshotDeath[]` (`context.ts:33`), so the key pushed in `applyHit` **must** match `SnapshotDeath`'s field — this is why §6 standardizes on `hitEffectiveness` everywhere.
- Only add `thawing` / `SnapshotProjectile.element` here if the renderer will consume them in Step 7.

**Verify (headless):** `npx tsc --noEmit && npm test` — update `buildSnapshot` assertions / `spawnTestEnemy` fixtures as needed — **before** touching visuals.

**Step 7 — Render / UI pass.** ✅ DONE (2026-12-22)

> `DamagePopupSystem.spawn()` gained an optional trailing `effectiveness: -1 | 0 | 1 = 0` cue: super-effective = ×1.3 scale, ×1.1 duration, color lifted toward white-hot; resisted = ×0.7 scale, ×0.9 duration, desaturated toward gray. The element `type` (color identity + shader motion) is untouched and the shared `POPUP_STYLES` table is never mutated — modulation is per-popup locals, so no shader/attribute changes and no new `DamageType`. Both consumption sites forward the key with `?? 0`: the direct-hit popup (`entitySync.ts` hitSeq-diff path, `e.hitEffectiveness`) and the killing-blow popup (`snap.deaths`, `d.hitEffectiveness`). `thawing` / `SnapshotProjectile.element` stay skipped — the Step 6 condition (renderer consumes them) is unmet, as verified. Bundled DoT popups stay neutral by design: ticks bypass `applyHit` (`frost.ts` / `world.ts` apply the multiplier raw, no `hitSeq` bump), so they carry no cue. Render-only change — no new test; tsc clean, 45/45 green.
- `damagePopups.ts`: consume `hitEffectiveness` (super-effective / resisted cue), plus `thawing` / projectile element if added in Step 6.
- Run `npx tsc --noEmit && npm test` again.

**Step 8 — Cleanup pass (separate commit).** ✅ DONE (2026-12-22)

> Non-functional `types.ts` tidying: added `type RGB = [number, number, number]` (used by all four def interfaces — Tower/Enemy/Building/Npc). Removed the unused `MapTile` interface and retyped `MapDef.tiles` as `(0 | 1 | 2)[]` — the kind encoding (0 = ground, 1 = path, 2 = obstacle) now lives in the `tiles` field comment; every write site is a literal (`buildRouteTiles`, the river/scatter bake in `context.ts`), tsc-verified. Stale comments fixed: beacon is at **(0,18)** and the trunk description now matches the actual route geometry (short+long share the row-0/col-8 upper stretch and re-merge on row 15; mid runs its own line); `immuneChance` only gates the **freeze roll** (frost.ts), not slow/burn; `WaveEntry.route` omission now documented as the per-def `chanceShort/Mid/Long` roll (`waveSpawner.rollRoute`). `SnapshotDeath.crit` unified to **`0 | 1`** matching `SnapshotEnemy.hitCrit` — `applyHit` pushes `crit ? 1 : 0`, the `entitySync` ternary works unchanged, test assertion updated. Added **`BURN_RULES`** beside `FROST_RULES` (`maxStacks: 3`) and consumed it in `applyBurnStatus` (sentinel array + initial stack derived from the constant instead of `[0, 0, 0]`); `world.ts` Status comment updated. `EnemyDef.statusResistance` is now **required** with `0` on grunt/runner/boss (tank keeps 0.5); the now-dead `?? 0` fallbacks removed at waveSpawner / DebugPanel / the test helper. Deleted dead `elementOfStatus` (Step 4's note) and fixed the `StatusPayload` comment that referenced it. Confirmed absent and left out: `ELEMENT_REACTIONS`, `flying`/`canTargetFlying`, `statusImmuneScale`, `physicalResist` (§6.2 deferral). tsc clean, 45/45 green.
- Non-functional `types.ts` tidying: `type RGB` alias, `MapTile`, stale comments (beacon "(19,18)", `immuneChance` "(slow / burn)", `WaveEntry.route`), `hitCrit: number` vs `crit: boolean`, and `BURN_RULES` mirroring `FROST_RULES`.
- Making `EnemyDef.statusResistance: number` **required** lands here (not Step 2). Step 1 kept it optional; when you make it required, set `0` on grunt/runner/boss so nothing misses it (waveSpawner already does `def.statusResistance ?? 0`).
- Leave `ELEMENT_REACTIONS`, `flying`/`canTargetFlying`, and `statusImmuneScale` **out** until those features are actually built.

6. applyHit sketch (fixed) — resolved plan mismatches

Four mismatches in the earlier plan, resolved before Step 2:

1. **Field name unified → `hitEffectiveness`.** The old sketch pushed `effectiveness: en.hitEffectiveness` into `ctx.deathEvents`, while §3/§5 named the snapshot field `hitEffectiveness`. `snapshot.ts` drains `deathEvents` straight into `deaths` (and `deathEvents` is typed `SnapshotDeath[]`), so both sides must use the **same** key. Standardized on `hitEffectiveness` across the `Enemy` component, `SnapshotEnemy`, and the death event / `SnapshotDeath`.
2. **`physicalResist` deferred — not added now.** No step stores or multiplies it and no content uses armor yet. Leave it **out** of `types.ts` until Tanks get armor (consistent with "no unused scaffolding" and Step 8's deferral list). If added later: `physicalResist?: number` on `EnemyDef` + `world.ts` passthrough + `if (element === "physical") finalDamage *= 1 - physRes` in `applyHit`.
3. **No legacy-status fallback.** `elementFromLegacyStatus(status)` would misclassify a frostbite-only hit (status `null`) as `"physical"`. `applyHit` now takes `element` defaulting to `"physical"` — **never** derived from status. Every caller passes `element` explicitly (Steps 4–5), and once all are updated the param becomes required.
4. **No early return on burn.** The old sketch `return`ed inside the burn branch, skipping the frostbite block. Restructured to `if burn / else if slow`, with frostbite always able to run — behaviorally neutral today (no caller passes burn + frostbite together) and future-proofs dual-status hits.

```typescript
export function applyHit(
  c: SimComponents,
  target: any,
  damage: number,
  status: StatusPayload | null | undefined,
  crit: boolean,
  ctx?: GameContext,
  sourceId = 0,
  frostbite?: { damagePerSecond: number; duration: number },
  element: Element = "physical", // explicit at every caller; never derived from status
) {
  const { Health, Enemy, Slow, Dead, Position } = c;
  if (!target || !target.has(Health) || target.has(Dead)) return;

  const hp = target.get(Health);
  const en = target.has(Enemy) ? target.get(Enemy) : null;
  const defElement: Element = en?.element ?? "physical";
  const mult = elementMultiplier(element, defElement);
  const finalDamage = damage * mult;
  const wasAlive = hp.current > 0;

  hp.current -= finalDamage;
  if (en) {
    en.hitSeq++;
    en.hitCrit = crit ? 1 : 0;
    en.hitElement = toHitElement(element);
    en.hitEffectiveness = mult > 1 ? 1 : mult < 1 ? -1 : 0;
    if (wasAlive && hp.current <= 0 && ctx && target.has(Position)) {
      const pos = target.get(Position);
      ctx.deathEvents.push({
        id: target.id,
        x: pos.x,
        z: pos.y,
        defId: en.defId,
        damage: finalDamage,
        element: en.hitElement,
        crit,
        hitEffectiveness: en.hitEffectiveness, // same key as SnapshotDeath
      });
    }
  }

  const immunities: StatusKind[] | undefined = en?.statusImmunities;

  if (status) {
    if (status.kind === "burn") {
      if (!immunities?.includes("burn")) {
        applyBurnStatus(c, target, status.damagePerSecond, status.duration, sourceId);
      }
    } else if (status.kind === "slow") {
      if (!immunities?.includes("slow")) {
        const rawRes = en?.statusResistance ?? 0;
        const resistance = Math.min(1, Math.max(0, rawRes));
        const factor = Math.max(0, status.factor * (1 - resistance));
        if (target.has(Slow) && target.get(Slow).remaining > 0) {
          const cur = target.get(Slow);
          cur.factor = Math.max(cur.factor, factor);
          cur.remaining = Math.max(cur.remaining, status.duration);
        } else {
          target.add(Slow, { factor, remaining: status.duration });
        }
      }
    }
  }

  // Runs after slow (freshly added OR refreshed) AND works without `status`
  // (e.g. a frostbite-only hit). No early return above, so a burn + frostbite
  // hit can coexist on one hit (future reactions).
  if (frostbite && !immunities?.includes("frostbite")) {
    applyFrostbite(c, target, frostbite.damagePerSecond, frostbite.duration);
  }
}
```

`toHitElement` (Step 2 prerequisite) maps `Element` → `HitElement` numeric; `SnapshotDeath` gains `hitEffectiveness?: -1 | 0 | 1` in Step 6, matching the key pushed above.