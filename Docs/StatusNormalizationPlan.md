# Status Normalization Plan — TDG

> Path: `Docs/StatusNormalizationPlan.md`
>
> Un-defers the "Normalize asymmetric status fields" item from
> `Docs/beforescalingv2.md`. Goal: when a new DoT (poison / shock / bleed)
> ships, adding it is **data-only + one registry entry** — not a new flat
> field per source type (TowerDef, NpcDef, SnapshotEnemy, RunStats, render).
>
> Baseline verified 2026-12-31: `npm run typecheck` clean, `node --test`
> **65/65 green** (~327 ms; grew from an earlier 61/61 snapshot). Every
> consumer below was grep-verified against the repo.
>
> **Status: ✅ COMPLETE — Phases 0–8 all implemented and committed.**
> Final state: `npm run typecheck` clean, `node --test` **74/74 green**
> (65 baseline + 9 new Phase 8 regression tests, ~0.39 s).
> Core design decisions §4.1–§4.6 held exactly as locked — no balance changes
> and no new mechanics; the Phase 4 `movement.ts` `frozenFor` quick check found
> nothing to edit. Adding a new DoT is now data-only (`DotKind` + `DOT_RULES` +
> one i18n label), as intended.

---

## 1. Audit — everything that currently touches status / DoT

### 1.1 Data layer (`src/data/types.ts`)

| Site | Line | Shape today |
|---|---|---|
| `StatusKind` | :48 | `"slow" \| "burn" \| "frostbite" \| "freeze"` |
| `Payload.status` | :76 | `StatusEffect?` — `.type`-keyed union (slow \| burn) |
| `Payload.frostbite` | :81 | sibling field `{ damagePerSecond, duration, meterSpeedTiers? }` |
| `StatusEffect` | :95 | data-layer union, discriminator `.type` |
| `StatusPayload` | :105 | sim-layer runtime shape, discriminator `.kind` |
| `EnemyDef.statusImmunities` | :180 | `StatusKind[]` (hard per-status immunity) |
| `NpcDef.burn` | :293 | flat `{ damagePerSecond, duration }` — **no union, no frostbite** |
| `FROST_RULES` | :944 | meter/freeze/thaw/lockout constants |
| `BURN_RULES` | :974 | `maxStacks: 3` (`DOT_RULES` must be declared **after** this line) |
| `SOFT_STATUS_RULES` | :992 | `immuneDamping: 0.5`, `resistLockout: 1.0` |
| `SnapshotEnemy` | :1000 | per-DoT bespoke fields: `status` (burn-only + stacks), `slow`, `frozen`, `freezeMeter`, `frostbiteDamagePerSecond`, `freezeResistSeq`, `slowResistSeq`, `burnResistSeq` |

### 1.2 Sim layer

Current per-frame execution order:
- **Early tick phase** (`defineEarlyTickSystems` in `world.ts`): movement (`Position += Velocity`), tower cooldown, `Status` (**burn tick**), `Slow` tick, `StatusResist` tick.
- **Main systems** (`src/sim/systems/index.ts`): `garrison → npcCombat → warmth → blockerCombat → movement → targeting → attack → projectile → frost → waveSpawner → cleanup`.

| Site | What it does |
|---|---|
| `world.ts towerStats()` :100 | Converts `payload.status` (`.type`) → `StatusPayload` (`.kind`); resolves frostbite (dps × cumulative dmgMult, `meterSpeedTiers[tier]` → `meterPerSecond`/`meterPerHit`/`meterSpeedMultiplier`) |
| `world.ts npcStats()` :55 | Scales `npc.burn.damagePerSecond` × damageMultiplier; passes `element` |
| `world.ts` components :250–300 | `Status` (**burn-only**, `sources[]`), `Slow`, `Freeze`, `StatusResist` (`slowLockout`, `burnLockouts[]`, `slowResistSeq`, `burnResistSeq`) |
| `build.ts` :74 / :108 | Tower comp receives `status` + `frostbite` (build **and** upgrade) |
| `systems/index.ts` | Registers main system order (new `registerDotTicks` goes between `registerFrost` and `registerWaveSpawner`; see §4.4) |
| `attack.ts registerAttack` :434 | beam → `applyHit(..., t.status, ..., t.frostbite)`; projectile comp carries `status` + `frostbite` |
| `buildings.ts` :321 | NPC ranged → Projectile `status: { kind: "burn", ... }` built from `stats.burn` |
| `projectile.ts resolveImpact` :48 | `applyHit(..., proj.status, ..., proj.frostbite)` (both splash + single-target branches) |
| `attack.ts applyHit` :283 | Dispatch: `status.kind === "burn"` → `applyBurnStatus` (per-source stacking, damped fresh-ignite roll); `"slow"` → `applySlowStatus` (res baked into factor at apply, :361); `frostbite` → `applyFrostbite`. Gates on `statusImmunities` |
| `world.ts` burn tick :426 | Early-phase `Status` tick: `dps × elementMultiplier("fire", target) × dt` → `recordDamage(..., "fire", "burn")`. Burns applied on frame N tick starting frame N+1. **No statusResistance applied** (§3.2 / §4.1) |
| `world.ts` slow tick :452 | Early-phase countdown + delete only |
| `world.ts` StatusResist tick :463 | Early-phase lockout countdown / prune |
| `frost.ts` :30 | Post-`projectile` frostbite tick `dps × (1−res) × elementMultiplier("ice", target)` (:41) → `recordDamage(..., "ice", "frostbite")`; shares clamped `tickDt = min(dt, remaining)` with freeze meter growth; freeze roll vs `immuneChance`; hits this frame get their first tick on the same frame |
| `targeting.ts` :53 | `preferUnfrozen = Boolean(t.frostbite)` |
| `snapshot.ts` :46 | Builds `SnapshotEnemy` from `Status`/`Slow`/`Freeze`/`StatusResist` comps |
| `waveSpawner.ts` :102 | Copies `statusImmunities` onto Enemy comp at spawn |
| `movement.ts` | *(Quick check before Phase 4)* Confirm `Freeze.frozenFor` hard-stop read is untouched when `damagePerSecond`/`remaining` leave `Freeze` |

### 1.3 Stats layer (`src/sim/stats.ts`)

| Site | What it does |
|---|---|
| `DamageStats` :10 | `total / direct / dot / burn / frostbite / byElement` |
| `recordDamage` :75 | `kind: "direct" \| "burn" \| "frostbite"`; **`else` branch = frostbite** (the trap from the audit table) |
| `recordCrit` :66 | Highest landed crit (post-multiplier) |
| Hook points | `applyHit` (direct + crit), burn tick (world.ts → dots.ts), frostbite tick (frost.ts → dots.ts), `recordKill` (cleanup.ts:16), `recordTower` (build.ts:88), `recordBuilding` (buildings.ts:261), `recordGoldEarned` (main.tsx) |
| Store sync | `main.tsx:91/:534` → `ui.setRunStats(ctx.stats)` once when `ended` flips |

### 1.4 Render layer

| Site | What it does |
|---|---|
| `entitySync.ts enemyColor` :519 | slow tint (`e.slow`), burn pulse (`e.status.kind === "burn"`), freeze tint |
| `entitySync.ts` DoT popups :794 | Splits HP-drop between burn + frostbite by **raw dps ratio** (`burnDps` / `frostDps`); flushes via `flushDotMap` (:1061) |
| `entitySync.ts` :922 | `burningNow` set → `firefx.burning(id, stacks)`; frostbite currently has **no** enemy-body particle FX (only popups + freeze tint) |
| `shotfx.ts hit()` :237 | Cue union `"slow" \| "burn" \| "frostbite" \| "slowresist" \| "burnresist" \| "freezeresist" \| null` (icy/fire tinting :248–253) |
| `firefx.ts burning()` :152 | Flame count/size scales with burn stack count (1..3) |

### 1.5 UI & i18n layer

| Site | What it does |
|---|---|
| `src/main.tsx` :316–318, :355–356 | Builds UI view-model fields (`frostbiteDps`, `nextFrostbiteDps`, `freezeMeterMult`, `burnDps`, `nextBurnDps`) from `towerStats()` and `npcStats()` |
| `store.ts` :59–92 | `SelectedTower.frostbiteDps / nextFrostbiteDps / freezeMeterMult`; `SelectedBuilding.burnDps / nextBurnDps` |
| `hud.tsx` :383 / :654 | Float-panel DoT rows (frostbite dps, campfire burn dps) |
| `hud.tsx` :101–118 | **End-screen `RunStatsBlock`**: enemiesDefeated, towersBuilt, buildingsBuilt, `damage.total`, `highestCritDamage`, goldEarned |
| `DebugPanel.tsx` :203 | Reads `payload.status.type` + `payload.frostbite`; :516 burn row from `npcStats` |
| `src/i18n/locales/de.ts` (:28–29, :32) & `en.ts` | Label keys `statFrostbite`, `statFreeze`, `statBurn` (used by a `DotKind → i18n key` map when HUD iterates `dots`) |

### 1.6 Tests (`src/sim/sim.test.ts`, 65 tests)

Status-relevant & direct-coupling sites:
- `statusImmunities`: `:196`, `:618`
- Armor DoT exemption: `:690` (5 dps × 60 frames = exact 5 dmg)
- Campfire burn stacking & windup: `:797` (lenient `hp ∈ [496, 498]`, survives 1-frame tick shift), `:825` (stack counts / dps, phase-independent)
- Frost baseline / slow / frostbite / freeze: `:1182–1479`
  - Reads `Freeze.damagePerSecond` / `Freeze.remaining`: `:1213` (5×DT slack), `:1385`, `:1428` (10 s duration, doesn't expire within 60 frames), `:1479`
  - Timing-checked damage/meter tests (compatible with §4.4 order): `:1247` (60 frames, `(1.0, 1.4)`), `:1272`, `:1300`, `:1342` (`0.6 ± 0.02`, meter `0.06 ± 0.01`), `:1357`, `:1467` (DoT kill on frame 1)
- Phase-4 resist tests: `:1708–1846`
  - Direct `StatusResist` reads: `sr.slowResistSeq` (`:1765`, `:1801`), `sr.burnLockouts` (`:1818–1819`, `:1842`), `sr.burnResistSeq` (`:1727`, `:1817`, `:1838`, `:1843`, `:1858–1860`)
  - Direct `Freeze.damagePerSecond` read: `:1727`
  - Direct `SnapshotEnemy` resistSeq reads: `:1737–1738`
- Splash fixture: `:1891` (`status: null, frostbite: null, element: "physical"`)
- Helpers kept exported: `applyBurnStatus`, `applyFrostbite`, `applySlowStatus` (tests like `frostSetup` call these directly; keep signatures stable and write to the new components).

---

## 2. The three asymmetries

1. **Declaration asymmetry** — the same concept, three shapes:
   - Towers: `payload.status` (`.type` union) **+** `payload.frostbite` (sibling).
   - NPCs: `npcDef.burn` (flat field).
   - Runtime: `StatusPayload` (`.kind`) vs data `StatusEffect` (`.type`) — manual conversion in `towerStats()` / `buildings.ts`.
   - Consequence: a 3rd DoT means new fields on *every* source type + a new conversion branch.

2. **Resistance & tick-phase asymmetry (DECIDED, §4.1 & §4.4)**:
   - `slow`: `statusResistance` applied at **apply time** (`factor × (1−res)`, attack.ts:361), plus `SOFT_STATUS_RULES` damped roll.
   - `frostbite`: `statusResistance` applied at **tick time** (`dps × (1−res) × matrix`, frost.ts:41), **no** damped fresh-apply roll; ticks post-`projectile`.
   - `burn`: `statusResistance` **never applied** — tick is raw `dps × matrix` (world.ts:434), **with** per-source damped fresh-ignite roll; ticks in the early phase.
   - Decision (2026-12-31): preserve per-kind resistance (zero balance change), encoded explicitly in `DOT_RULES[kind].resistAt` and `DOT_RULES[kind].softRoll` instead of left accidental.

3. **Snapshot/render asymmetry** — burn = stacked `status` field, slow = dedicated field, frostbite = dedicated `frostbiteDamagePerSecond` field; popups hard-code the burn-vs-frostbite split. A 3rd DoT needs yet another field + another split branch.

---

## 3. Target design

### 3.1 Canonical DoT declaration (data layer)

```ts
// data/types.ts — replaces StatusEffect-union-for-DoTs + Payload.frostbite + NpcDef.burn
export type DotKind = "burn" | "frostbite"; // extends per new DoT; slow/freeze are NOT dots

export interface DotEffect {
  damagePerSecond: number; // RAW — resistance mode is PER KIND via DOT_RULES.resistAt (§4.1, locked)
  duration: number;
  // Frostbite-only extras; ignored by other kinds until they ship.
  meterSpeedTiers?: readonly number[];
}

export interface Payload {
  // ...unchanged...
  slow?: { factor: number; duration: number };        // non-DoT status, own field
  dots?: Partial<Record<DotKind, DotEffect>>;         // burn / frostbite / poison / ...
}

export interface NpcDef {
  // ...unchanged...
  dots?: Partial<Record<DotKind, DotEffect>>;         // replaces `burn`
}
```

Adding poison later = `DotKind += "poison"` + one `DOT_RULES.poison` entry + `DOT_KINDS` entry + data (plus i18n label key if shown in UI). No new flat fields anywhere.

### 3.2 One rules registry (placed **after** `BURN_RULES` in `src/data/types.ts`)

```ts
export interface DotRules {
  element: Element;          // matchup source side at tick time
  maxStacks: number;         // per-source stacking cap (1 = no stacking / max-refresh)
  // §4.1 LOCKED (per-kind): "none" = scalar statusResistance ignored (burn);
  // "tick" = applied at tick time (frostbite); "apply"/"roll" reserved for slow/freeze.
  resistAt: "none" | "tick" | "apply" | "roll";
  // Separate from scalar statusResistance: whether fresh applies run the
  // SOFT_STATUS_RULES damped immuneChance roll + lockout + resistSeq bump.
  softRoll: boolean;
}

export const DOT_RULES: Record<DotKind, DotRules> = Object.freeze({
  burn:      { element: "fire", maxStacks: BURN_RULES.maxStacks, resistAt: "none", softRoll: true },
  frostbite: { element: "ice",  maxStacks: 1,                    resistAt: "tick", softRoll: false },
});

// Frozen iteration order for allocation-free loops (do NOT use Object.keys in hot paths).
export const DOT_KINDS: readonly DotKind[] = Object.freeze(["burn", "frostbite"]);
// FROST_RULES keeps the freeze-meter/thaw constants (freeze is a hard status, not a DoT).
```

### 3.3 Runtime shapes

```ts
export interface DotPayload {
  kind: DotKind;
  damagePerSecond: number;
  duration: number;
  // Frostbite-only resolved extras (computed once in towerStats from
  // FROST_RULES × meterSpeedTiers[tier]); ignored by kinds without meter mechanics.
  meterPerSecond?: number;
  meterPerHit?: number;
  meterSpeedMultiplier?: number; // forwarded to main.tsx for UI freezeMeterMult row
}

export interface SlowPayload { factor: number; duration: number; }
```

- `applyHit` signature becomes:
  `applyHit(c, target, damage, element, dots?: Partial<Record<DotKind, DotPayload>> | null, slow?: SlowPayload | null, crit, ctx?, sourceId = 0)`
  (replaces `status` + `frostbite` trailing params; see §4.6 on why positional shims don't work here).
- **Dispatch order inside `applyHit`:** apply `slow` **before** iterating `DOT_KINDS`, because `applyFrostbiteMeter` gates `hitMeter` on active `Slow`. Check `immunities?.includes(kind)` before each `applyDot` call (allocation-free loop over `DOT_KINDS`).
- `towerStats()` / `npcStats()` emit `dots` directly — **the `.type`→`.kind` conversion layer disappears**.

### 3.4 ECS — one `Dots` component replaces burn-only `Status`

```ts
Dots: world.defineComponent<{
  kinds: DotKind[];        // active kinds (ordered)
  dps: number[];           // stack-scaled dps, parallel to kinds
  remaining: number[];     // parallel
  sources: number[][];     // per kind, source entity ids (stacking slots; 0 = empty sentinel)
}>("Dots");

Freeze: world.defineComponent<{
  meter: number;
  meterPerSecond: number;  // passive rate (FROST_RULES × tier)
  frozenFor: number;
  thawFor: number;
  resistSeq: number;
}>("Freeze");              // drops damagePerSecond + remaining (moved to Dots)

StatusResist: world.defineComponent<{
  slowLockout: number;     // slow isn't a DoT or per-source stacked
  dotLockouts: Partial<Record<DotKind, { id: number; t: number }[]>>;
  slowResistSeq: number;
  dotResistSeq: Partial<Record<DotKind, number>>;
}>("StatusResist");
```

*(Note: component/array creation happens only at apply time, matching existing `Status` behavior; the per-frame tick loop performs zero allocations.)*

**`applyDot` lifecycle rules (critical for zero behavior change):**
1. **Generic `applyStackedDot` driven by `DOT_RULES`:**
   - **Active entry branch:** only enter stacking/refresh if `existing && idx >= 0 && existing.remaining[idx] > 0`. This mirrors legacy `applyBurnStatus` and prevents the `sourceId === 0` default from colliding with empty `[0, 0, 0]` slot sentinels via `sources.includes(0)`.
   - **Fresh/expired branch:** run `igniteAllowed(...)` (only rolls when `DOT_RULES[kind].softRoll === true`) **before** adding the `Dots` component or pushing the kind entry — a resisted fresh ignite must leave **no** zero-DPS entry.
   - **Stacking degeneracy for `maxStacks: 1` (frostbite):**
     - Source A fresh → `sources: [A]`, `dps = A.dps`, `remaining = A.dur`.
     - Source B while A active → `known = false`, `free = -1` (slot occupied) → `n = 1`, `prevCount = 1`, `dps = max(A.dps, B.dps)`, `remaining = max` (matches refresh semantics). Even if A used sentinel `0` and B takes slot 0 (`added = true`, `prevCount = 0`), `Math.max(1, prevCount)` keeps `baseDps = max(A.dps, B.dps)`.
     - Source A again → `known = true` → refresh, no re-roll.
2. **Frostbite meter step (`applyFrostbiteMeter`):** runs immediately after `applyStackedDot` when `payload.kind === "frostbite"`. Updates `Freeze.meterPerSecond` (max) and adds `hitMeter` if `slowActive && frozenFor <= 0 && thawFor <= 0`.

**Unified tick loop (`src/sim/systems/dots.ts`, `registerDotTicks`):**
- Order in `src/sim/systems/index.ts`: `projectile → frost → dots tick → waveSpawner → cleanup` (§4.4).
- `frost.ts` keeps frozen/thaw timers, meter growth (reading un-decremented frostbite `remaining` from `Dots` so expiry-frame `tickDt = min(dt, remaining)` matches exactly), freeze roll (gated on active frostbite), meter hard-reset when frostbite is inactive, and `Freeze` deletion when inactive + all timers/meter ≤ 0.
- `dots.ts` iterates `DOT_KINDS` entries on each entity: computes `tickDt = Math.min(dt, remaining)`, decrements `remaining`, applies `resist = rules.resistAt === "tick" && en ? clamp01(en.statusResistance) : 0` and `elementMultiplier(rules.element, en.element)`, subtracts HP, calls `recordDamage(ctx.stats, tick, rules.element, kind)` if `en && ctx`, compacts surviving entries in place via write index `w` (`length = w`), and deletes `Dots` when `w === 0`.
- Early phase in `world.ts` keeps `Slow` tick and `StatusResist` lockout tick (iterating `DOT_KINDS` for `dotLockouts`).

### 3.5 Snapshot & render

```ts
SnapshotEnemy.dots?: Partial<Record<DotKind, { damagePerSecond: number; stacks: number }>>;
// slow / frozen / freezeMeter / freezeResistSeq stay as-is.
SnapshotEnemy.resistSeq?: Partial<Record<"slow" | DotKind, number>>; // "slow" is NOT a DotKind
```

- `entitySync.ts` iterates `e.dots` instead of hard-coded burn/frostbite branches; the dps-ratio popup split generalizes to "split HP drop by each active kind's raw dps". Diffs `e.resistSeq?.slow ?? 0` and `e.resistSeq?.burn ?? 0` (keeping existing prev-seq maps or generalizing later).
- `firefx.ts`: `burning(stacks)` gains a registry-backed `dotFx(kind, ...)` wrapper — `"burn"` delegates to existing flame FX; `"frostbite"` is a no-op today (no body FX exists currently).

### 3.6 Stats — kill the `else`-trap

```ts
export type DamageKind = "direct" | DotKind;
export interface DamageStats {
  total: number; direct: number; dot: number;
  byDot: Partial<Record<DotKind, number>>;   // replaces burn + frostbite fields
  byElement: Partial<Record<Element, number>>;
}
recordDamage(s, amount, element, kind: DamageKind) {
  s.damage.total += amount;
  if (kind === "direct") s.damage.direct += amount;
  else { s.damage.dot += amount; s.damage.byDot[kind] = (s.damage.byDot[kind] ?? 0) + amount; }
  s.damage.byElement[element] = (s.damage.byElement[element] ?? 0) + amount;
}
```

No bucket fallthrough: a new kind lands in its own `byDot` slot automatically.

---

## 4. Decision points

### 4.1 Burn resistance — LOCKED: preserve per-kind (2026-12-31)
- Burn keeps raw `dps × matrix` (scalar `statusResistance` ignored) — **zero balance change**.
- Frostbite keeps tick-time `(1−res)`; slow keeps apply-time.
- Encoded explicitly as `DOT_RULES[kind].resistAt` (`"none"` / `"tick"`) plus `DOT_RULES[kind].softRoll` (`true` / `false`).
- (Unifying burn to tick-time rejected: would weaken burn vs tank (0.5) / boss (0.85) and force re-tuning `fireThrowerNpc.burn`.)

### 4.2 `meterSpeedTiers` placement — LOCKED
Keep as optional field on `DotEffect` (frostbite-only, ignored elsewhere).

### 4.3 Migration style — LOCKED
**Dual-emit** for data/stats (`towerStats`/`npcStats` emit both old and new shapes through Phase 5, old fields removed in Phase 6).

### 4.4 Unified tick loop placement — LOCKED: post-`projectile`, after `frost`
- Registration order: `projectile → frost → dots tick → waveSpawner → cleanup`.
- Preserves frostbite behavior bit-for-bit (same-frame first tick, expiry-frame partial meter growth, freeze roll before expiry cleanup).
- Shifts burn's **first tick 1 frame earlier** (same frame as application instead of frame N+1); total ticks/damage over the duration are identical. Verified compatible with `:797` (`hp ∈ [496, 498]`, ~0.033 HP shift) and `:825`.

### 4.5 Frostbite runtime meter fields & `applyDot` split — LOCKED
- Keep optional `meterPerSecond?`, `meterPerHit?`, `meterSpeedMultiplier?` on `DotPayload` so `registerAttack` stays generic.
- Keep `applyFrostbiteMeter` as a small dedicated frostbite-pair helper called by `applyDot` after generic `applyStackedDot`. Do not try to force `Freeze` meter logic into `DOT_RULES`.

### 4.6 `applyHit` shims vs. phase-aligned test updates — LOCKED
Because inserting `dots, slow` before `crit` breaks existing positional calls (`applyHit(..., status, crit, ctx)`), update `applyHit`'s signature directly in Phase 3 and re-point callers + positional test calls in the same phase. Keep `applyBurnStatus` / `applyFrostbite` / `applySlowStatus` exported with their existing signatures so helper-based tests stay intact.

---

## 5. Migration phases (each ends green: typecheck + 65/65)

| Phase | Change | Files |
|---|---|---|
| 0 | Baseline verified: typecheck clean, **65/65** green | — |
| 1 | Add `DotKind` / `DotEffect` / `DOT_RULES` (after `BURN_RULES`) / `DOT_KINDS` / `DotPayload` (with optional frostbite meter fields) / `SlowPayload` (additive only); declare optional `dots?` on `Payload` & `NpcDef` | `src/data/types.ts` |
| 2 | `towerStats()` + `npcStats()` emit `dots` **and** keep old fields (dual-emit) | `src/sim/world.ts` |
| 3 | Switch `applyHit` to `(dots, slow, crit, ...)`, `slow` before `dots`; add generic `applyDot` + `applyStackedDot` (active-entry vs. fresh-roll guards) + `applyFrostbiteMeter`; update callers + positional `applyHit` test calls | `src/sim/systems/attack.ts`, `projectile.ts`, `buildings.ts`, `src/sim/build.ts`, `src/sim/sim.test.ts` |
| 4 | Quick-check `movement.ts` (`frozenFor`); ECS `Status` → `Dots`; shrink `Freeze` (drop `damagePerSecond`/`remaining`); key `StatusResist` (`dotLockouts`/`dotResistSeq`, keep `slowLockout`/`slowResistSeq`); move burn tick out of `world.ts` early phase into new `systems/dots.ts`; update `frost.ts` (meter-only, reads `Dots`) & `systems/index.ts` order (`projectile → frost → dots → waveSpawner → cleanup`); **minimal re-point of `snapshot.ts`** (read `Dots` / meter-only `Freeze` / keyed `StatusResist`, emit the *identical* `SnapshotEnemy` shape so `entitySync.ts` stays untouched until Phase 5); re-point direct ECS reads in tests (`Status`, `Freeze.damagePerSecond/remaining`, `StatusResist.burn*`) | `src/sim/world.ts`, `src/sim/systems/dots.ts` *(new)*, `src/sim/systems/frost.ts`, `src/sim/systems/index.ts`, `src/sim/systems/attack.ts`, `src/sim/snapshot.ts`, `src/sim/systems/movement.ts` *(verify — no edits)*, `src/sim/sim.test.ts` |
| 5 | `SnapshotEnemy.dots` + `resistSeq: Partial<Record<"slow" \| DotKind, number>>`; render iterates `dots` (popup split generalized, `firefx.dotFx` with frostbite no-op, `shotfx` cues keyed); re-point snapshot resistSeq assertions (`:1737–1738`) | `src/data/types.ts`, `src/sim/snapshot.ts`, `src/render/entitySync.ts`, `src/render/firefx.ts`, `src/render/shotfx.ts`, `src/sim/sim.test.ts` |
| 6 | UI view-model, float panel & DebugPanel iterate `dots` (using a `DotKind → i18n key` registry; the frost-battery `freezeMeterMult` row stays explicitly frostbite-paired); **remove** old fields from defs (`frost` tower, `fireThrowerNpc`), the dual-emit shims in `towerStats()`/`npcStats()`, the `Payload.status` / `Payload.frostbite` / `NpcDef.burn` fields + the `StatusEffect` / `StatusPayload` / `FrostbitePayload` types, the legacy `Tower`/`Projectile` fields, **and retire the `applyBurnStatus` / `applyFrostbite` wrappers** (§4.6 is superseded here: the 21 helper-based test calls move to `applyStackedDot` / `applyFrostbiteMeter`, no expected value changes) + fixture `status: null, frostbite: null` (`:1930`) | `src/main.tsx`, `src/ui/store.ts`, `src/ui/hud.tsx`, `src/ui/DebugPanel.tsx`, `src/i18n/locales/en.ts`, `src/i18n/locales/de.ts`, `src/data/types.ts`, `src/sim/world.ts`, `src/sim/build.ts`, `src/sim/systems/attack.ts`, `src/sim/systems/targeting.ts`, `src/sim/sim.test.ts` |
| 7 | `DamageStats.byDot` + `recordDamage(DamageKind = "direct" \| DotKind)`; drop the `burn`/`frostbite` buckets. `src/sim/systems/dots.ts` needed **no code edits** — it already passes the `DotKind` variable to `recordDamage`, so it compiles unchanged under `DamageKind` (the `else`-branch narrows cleanly to `DotKind`) | `src/sim/stats.ts`, `Docs/RunStatsPlan.md` note |
| 8 | ✅ DONE — **test-only**, no production code touched. 9 regression tests for §6 items 1–5: `recordDamage` keyed-bucket isolation with a hypothetical `"poison"` kind (the old `else`-trap), frost tower → `Dots` → `byDot.frostbite` end-to-end, `NpcDef.dots.burn` → campfire ember → `byDot.burn`, per-kind resistance / `softRoll` isolation (§4.1), and the `applyStackedDot` + frostbite expiry-frame edge cases. Suite **74/74** green, typecheck clean | `src/sim/sim.test.ts` |

---

## 6. Verification — stats / crit / end screen keep working

Traced hook-by-hook (this is the contract the refactor must preserve):

| Feature | Where it lives | Why it survives |
|---|---|---|
| **End-screen summary** (`hud.tsx` RunStatsBlock :101–118) | reads `runStats.damage.total`, `highestCritDamage`, `enemiesDefeated`, `towersBuilt`, `buildingsBuilt`, `goldEarned` | Only `recordDamage` internals change (`byDot` replaces `burn`/`frostbite`); `total`/`dot` semantics identical. HUD reads `total` only → **no HUD change needed** |
| **Crit recording** | `recordCrit` inside `applyHit` when `crit` lands (post-multiplier) | `applyHit` keeps its `crit` param + the `recordCrit` call; status dispatch is downstream of it |
| **Crit rolls** | towers (`effectiveCrit`, registerAttack), NPC melee + ranged (`buildings.ts` isCrit), crit items (`applyCritItem`, build.ts) | None touch status fields — untouched by the refactor |
| **Death events** (killing-blow popups) | `applyHit` pushes `ctx.deathEvents` | Inside the `if (en)` block, before status dispatch — preserved |
| **Hit attribution** (`hitSeq`/`hitCrit`/`hitElement`/`hitEffectiveness`) | `applyHit` | Unaffected by status shape |
| **Armor (defense)** | `applyHit` direct hits only; DoT ticks exempt | `Dots` tick loop also bypasses `applyHit` → exemption preserved by design |
| **statusImmunities** (hard, per kind) | checked before burn/slow/frostbite in `applyHit` | Checked before `applyDot` per `DOT_KINDS` — same semantics, data-driven |
| **statusResistance** (soft) | slow at apply, frostbite at tick, burn nowhere (§4.1 LOCKED) | Encoded in `DOT_RULES[kind].resistAt` — explicit per kind, behavior unchanged |
| **Damped `immuneChance` roll** | burn (per-source fresh slot) & slow (fresh apply); frostbite unrolled | Encoded in `DOT_RULES[kind].softRoll` — explicit per kind, behavior unchanged |
| **recordKill / recordTower / recordBuilding / recordGoldEarned** | cleanup.ts / build.ts / buildings.ts / main.tsx | Zero interaction with status — untouched |
| **Store sync** (`main.tsx:534` → `setRunStats`) | pushes `ctx.stats` once on `ended` | Object shape only gains `byDot` — store/HUD read by field, unaffected |

### New regression tests (Phase 8)
1. `recordDamage` with a hypothetical new kind lands in `byDot[kind]`, **not** frostbite (the old `else`-trap).
2. `dots` declaration end-to-end: frost tower data → `towerStats().dots.frostbite` → projectile → `Dots` comp → tick damage + `byDot.frostbite`.
3. NpcDef `dots.burn` → campfire ember → burn stacks (replaces old `burn` path; existing `:797`/`:825` tests re-pointed).
4. Per-kind resistance & roll test (§4.1 locked): burn ignores scalar `statusResistance` and runs `softRoll`; frostbite applies `(1−res)` at tick time and never runs `softRoll`.
5. `applyStackedDot` edge cases:
   - `sourceId === 0` fresh ignite still runs `softRoll` (no `[0]` sentinel collision).
   - Resisted fresh ignite creates no `Dots` entry / zero-DPS ghost.
   - `maxStacks: 1` multi-source refresh takes `max(dps)` / `max(duration)` without stacking.
   - Frostbite expiry frame clamps meter growth to `min(dt, remaining)` before `dots.ts` deletes the entry.
6. All 65 existing tests stay green (behavioral contract for burn stacking, frostbite/freeze, slow, resist, coexistence).

### Manual check (after Phase 6)
- Defeat + victory screens show the same six rows with correct numbers.
- Crit: land a crit, confirm golden "!" popup + `highestCritDamage` increments.
- Campfire burn stacks + frost slow/frostbite/freeze visuals unchanged (and float panel labels match `de`/`en` locales).

---

## 7. Out of scope
- New DoT content (poison/shock/bleed) itself — this plan only makes adding them cheap.
- `ELEMENT_REACTIONS`, per-enemy `elementResist` (correctly absent per audit).
- `SnapshotProjectile.element` / `thawing` (separate deferred item).