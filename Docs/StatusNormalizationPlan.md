# Status Normalization Plan — TDG

> Un-defers the "Normalize asymmetric status fields" item from
> `Docs/beforescalingv2.md`. Goal: when a new DoT (poison / shock / bleed)
> ships, adding it is **data-only + one registry entry** — not a new flat
> field per source type (TowerDef, NpcDef, SnapshotEnemy, RunStats, render).
>
> Baseline verified 2026-12-31: `npm run typecheck` clean, `node --test`
> **61/61 green**. Every consumer below was grep-verified against the repo.
>
> **Status: plan-only, no code changes yet.** Decision 4.1 LOCKED
> (2026-12-31): preserve per-kind resistance — zero balance changes.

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
| `BURN_RULES` | :974 | `maxStacks: 3` |
| `SOFT_STATUS_RULES` | :992 | `immuneDamping: 0.5`, `resistLockout: 1.0` |
| `SnapshotEnemy` | :1000 | per-DoT bespoke fields: `status` (burn-only + stacks), `slow`, `frozen`, `freezeMeter`, `frostbiteDamagePerSecond`, `freezeResistSeq`, `slowResistSeq`, `burnResistSeq` |

### 1.2 Sim layer

| Site | What it does |
|---|---|
| `world.ts towerStats()` :100 | Converts `payload.status` (`.type`) → `StatusPayload` (`.kind`); resolves frostbite (dps × cumulative dmgMult, `meterSpeedTiers[tier]` → meterPerSecond/meterPerHit) |
| `world.ts npcStats()` :55 | Scales `npc.burn.damagePerSecond` × damageMultiplier; passes `element` |
| `world.ts` components :250–300 | `Status` (**burn-only**, `sources[]`), `Slow`, `Freeze`, `StatusResist` (`slowLockout`, `burnLockouts[]`, `slowResistSeq`, `burnResistSeq`) |
| `build.ts` :74 / :108 | Tower comp receives `status` + `frostbite` (build **and** upgrade) |
| `attack.ts registerAttack` :434 | beam → `applyHit(..., t.status, ..., t.frostbite)`; projectile comp carries `status` + `frostbite` |
| `buildings.ts` :321 | NPC ranged → Projectile `status: { kind: "burn", ... }` built from `stats.burn` |
| `projectile.ts resolveImpact` :48 | `applyHit(..., proj.status, ..., proj.frostbite)` (both splash + single-target branches) |
| `attack.ts applyHit` :283 | Dispatch: `status.kind === "burn"` → `applyBurnStatus` (per-source stacking, damped fresh-ignite roll); `"slow"` → `applySlowStatus` (res baked into factor at apply); `frostbite` → `applyFrostbite`. Gates on `statusImmunities` |
| `world.ts` burn tick :426 | `Status` component tick: `dps × elementMultiplier("fire", target) × dt` → `recordDamage(..., "fire", "burn")`. **No statusResistance applied** (see §3.2) |
| `world.ts` slow tick :452 | Countdown + delete only |
| `world.ts` StatusResist tick :463 | Lockout countdown / prune |
| `frost.ts` :30 | Frostbite tick `dps × (1−res) × elementMultiplier("ice", target)` → `recordDamage(..., "ice", "frostbite")`; freeze meter growth; freeze roll vs `immuneChance` |
| `targeting.ts` :53 | `preferUnfrozen = Boolean(t.frostbite)` |
| `snapshot.ts` :46 | Builds `SnapshotEnemy` from Status/Slow/Freeze/StatusResist comps |
| `waveSpawner.ts` :102 | Copies `statusImmunities` onto Enemy comp at spawn |

### 1.3 Stats layer (`src/sim/stats.ts`)

| Site | What it does |
|---|---|
| `DamageStats` :10 | `total / direct / dot / burn / frostbite / byElement` |
| `recordDamage` :75 | `kind: "direct" \| "burn" \| "frostbite"`; **`else` branch = frostbite** (the trap from the audit table) |
| `recordCrit` :66 | Highest landed crit (post-multiplier) |
| Hook points | `applyHit` (direct + crit), burn tick (world.ts), frostbite tick (frost.ts), `recordKill` (cleanup.ts:16), `recordTower` (build.ts:88), `recordBuilding` (buildings.ts:261), `recordGoldEarned` (main.tsx) |
| Store sync | `main.tsx:91/:534` → `ui.setRunStats(ctx.stats)` once when `ended` flips |

### 1.4 Render layer

| Site | What it does |
|---|---|
| `entitySync.ts enemyColor` :519 | slow tint (`e.slow`), burn pulse (`e.status.kind === "burn"`), freeze tint |
| `entitySync.ts` DoT popups :794 | Splits HP-drop between burn + frostbite by **raw dps ratio** (`burnDps` / `frostDps`) |
| `entitySync.ts` :922 | `burningNow` set → `firefx.burning(id, stacks)` |
| `shotfx.ts hit()` :237 | Cue union `"slow" \| "burn" \| "frostbite" \| "slowresist" \| "burnresist" \| "freezeresist" \| null` |
| `firefx.ts burning()` :152 | Flame count/size scales with burn stack count (1..3) |

### 1.5 UI layer

| Site | What it does |
|---|---|
| `store.ts` :59–92 | `SelectedTower.frostbiteDps / nextFrostbiteDps / freezeMeterMult`; `SelectedBuilding.burnDps / nextBurnDps` |
| `hud.tsx` :383 / :654 | Float-panel DoT rows (frostbite dps, campfire burn dps) |
| `hud.tsx` :101–118 | **End-screen `RunStatsBlock`**: enemiesDefeated, towersBuilt, buildingsBuilt, `damage.total`, `highestCritDamage`, goldEarned |
| `DebugPanel.tsx` :203 | Reads `payload.status.type` + `payload.frostbite`; :516 burn row from `npcStats` |

### 1.6 Tests (`src/sim/sim.test.ts`, 61 tests)

Status-relevant: campfire burn stacking (:797, :825), frost baseline/slow/frostbite/freeze (:1182–1479), Phase-4 resist (:1708–1846), burn+frostbite coexistence (:1385, :1479), fixture `status: null, frostbite: null` (:1891), `statusImmunities` (:196, :618).

---

## 2. The three asymmetries

1. **Declaration asymmetry** — the same concept, three shapes:
   - Towers: `payload.status` (`.type` union) **+** `payload.frostbite` (sibling).
   - NPCs: `npcDef.burn` (flat field).
   - Runtime: `StatusPayload` (`.kind`) vs data `StatusEffect` (`.type`) — manual conversion in `towerStats()` / `buildings.ts`.
   - Consequence: a 3rd DoT means new fields on *every* source type + a new conversion branch.

2. **Resistance asymmetry (found during this audit — DECIDED, §4.1)**:
   - `slow`: `statusResistance` applied at **apply time** (`factor × (1−res)`, attack.ts:361).
   - `frostbite`: applied at **tick time** (`dps × (1−res) × matrix`, frost.ts:41).
   - `burn`: **never applied** — tick is raw `dps × matrix` (world.ts:434). Against the doc'd meaning of `statusResistance` ("0 = fully susceptible, 1 = immune"), burn ignoring it looks like a latent bug — but **decision (2026-12-31): preserve per-kind** (option b), zero balance change; encoded explicitly in `DOT_RULES[kind].resistAt` instead of left accidental.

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

Adding poison later = `DotKind += "poison"` + one `DOT_RULES.poison` entry + data. No new fields anywhere.

### 3.2 One rules registry (replaces BURN_RULES + frost meter constants)

```ts
export interface DotRules {
  element: Element;          // matchup source side at tick time
  maxStacks: number;         // per-source stacking cap (1 = no stacking)
  // §4.1 LOCKED (per-kind): "none" = statusResistance ignored (burn, preserved);
  // "tick" = applied at tick time (frostbite); "apply"/"roll" reserved for slow/freeze.
  resistAt: "none" | "tick" | "apply" | "roll";
}
export const DOT_RULES: Record<DotKind, DotRules> = Object.freeze({
  burn:      { element: "fire", maxStacks: BURN_RULES.maxStacks, resistAt: "none" },
  frostbite: { element: "ice",  maxStacks: 1, resistAt: "tick" },
});
// FROST_RULES keeps the freeze-meter/thaw constants (freeze is a hard status, not a DoT).
```

### 3.3 Runtime shapes

```ts
export interface DotPayload { kind: DotKind; damagePerSecond: number; duration: number; }
export interface SlowPayload { factor: number; duration: number; }
```

`applyHit` signature becomes `dots?: Partial<Record<DotKind, DotPayload>>, slow?: SlowPayload | null` (replaces `status` + `frostbite` trailer params). `towerStats()` / `npcStats()` emit `dots` directly — **the `.type`→`.kind` conversion layer disappears**.

### 3.4 ECS — one `Dots` component replaces burn-only `Status`

Allocation-free (project rule), fixed-size, kind-indexed:

```ts
Dots: world.defineComponent<{
  kinds: DotKind[];        // active kinds (ordered)
  dps: number[];           // stack-scaled dps, parallel to kinds
  remaining: number[];     // parallel
  sources: number[][];     // per kind, source entity ids (stacking)
}>("Dots")
```

- Tick system iterates `kinds`, reads `DOT_RULES[kind].element` for the matchup → **one tick loop for all DoTs** (replaces the burn-only system in world.ts + the frostbite half of frost.ts).
- `Freeze` component stays as-is (meter/frozen/thaw are genuinely frostbite-pair mechanics); frost.ts keeps freeze logic, loses the DoT tick.
- `StatusResist` generalizes: `lockouts: Partial<Record<DotKind, {id,t[]}>>` + `resistSeq: Partial<Record<DotKind, number>>` (or keep slowLockout separate; seqs keyed by kind).

### 3.5 Snapshot

```ts
SnapshotEnemy.dots?: Partial<Record<DotKind, { damagePerSecond: number; stacks: number }>>;
// slow / frozen / freezeMeter / freezeResistSeq stay; slowResistSeq/burnResistSeq → resistSeq keyed by kind
```

Render (`entitySync.ts`) iterates `e.dots` instead of hard-coded burn/frostbite branches; the dps-ratio popup split generalizes to "split by each active kind's raw dps". `firefx.burning(stacks)` becomes `firefx.dotFx(kind, stacks)` with per-kind palette (burn=fire, poison=green, …) — visuals registry-keyed.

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

### 4.1 Burn resistance — ✅ LOCKED: preserve per-kind (option b, 2026-12-31)
- Burn keeps raw `dps × matrix` (statusResistance ignored) — **zero balance change**.
- Frostbite keeps tick-time `(1−res)`; slow keeps apply-time.
- Encoded explicitly as `DOT_RULES[kind].resistAt` (`"none"` / `"tick"`) so the asymmetry is documented, not accidental.
- (Option (a) — unify to tick-time — rejected: would weaken burn vs tank (0.5) / boss (0.85) and require re-tuning `fireThrowerNpc.burn`.)

### 4.2 `meterSpeedTiers` placement
Keep as optional field on `DotEffect` (frostbite-only, ignored elsewhere) — pragmatic, no new type. Alternative: a `FrostbiteExtra` sub-object. Recommend the former.

### 4.3 Migration style
Dual-emit for one step (old fields + new `dots` both written, consumers switched incrementally) vs hard cutover. Recommend **dual-emit** so every phase stays green and revertable.

---

## 5. Migration phases (each ends green: typecheck + 61/61)

| Phase | Change | Files |
|---|---|---|
| 0 | Baseline: typecheck clean, 61/61 (verified) | — |
| 1 | Add `DotKind` / `DotEffect` / `DOT_RULES` / `DotPayload` / `SlowPayload` (additive only) | types.ts |
| 2 | `towerStats()` + `npcStats()` emit `dots` **and** keep old fields (dual-emit) | world.ts |
| 3 | `applyHit` accepts `dots`/`slow`; generic `applyDot` (stacking + resist roll driven by `DOT_RULES`); old `status`/`frostbite` params kept as shims | attack.ts, projectile.ts, buildings.ts, registerAttack |
| 4 | ECS `Status` → `Dots` (kind-indexed); unified tick loop; frost.ts loses DoT tick, keeps Freeze; StatusResist keyed by kind; per-kind `resistAt` encoded (burn: `"none"`, frostbite: `"tick"` — §4.1 locked) | world.ts, frost.ts |
| 5 | `SnapshotEnemy.dots`; snapshot.ts; render reads the map (popups split generalized, firefx per-kind, shotfx cues keyed) | snapshot.ts, entitySync.ts, firefx.ts, shotfx.ts |
| 6 | UI float panel + DebugPanel iterate `dots`; **remove** old fields from defs (frost tower, fireThrowerNpc) + remove shims | store.ts, hud.tsx, DebugPanel.tsx, types.ts |
| 7 | `DamageStats.byDot` + `recordDamage(DamageKind)`; drop `burn`/`frostbite` buckets | stats.ts, RunStatsPlan.md note |
| 8 | Tests: add regression tests (§6); full green | sim.test.ts |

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
| **statusImmunities** (hard, per kind) | checked before burn/slow/frostbite in `applyHit` | Moves into generic `applyDot`: `immunities?.includes(kind)` — same semantics, data-driven |
| **statusResistance** (soft) | slow at apply, frostbite at tick, burn nowhere (§4.1 LOCKED: per-kind) | Encoded in `DOT_RULES[kind].resistAt` — explicit per kind, behavior unchanged |
| **recordKill / recordTower / recordBuilding / recordGoldEarned** | cleanup.ts / build.ts / buildings.ts / main.tsx | Zero interaction with status — untouched |
| **Store sync** (`main.tsx:534` → `setRunStats`) | pushes `ctx.stats` once on `ended` | Object shape only gains `byDot` — store/HUD read by field, unaffected |

### New regression tests (Phase 8)
1. `recordDamage` with a hypothetical new kind lands in `byDot[kind]`, **not** frostbite (the old `else`-trap).
2. `dots` declaration end-to-end: frost tower data → `towerStats().dots.frostbite` → projectile → `Dots` comp → tick damage + `byDot.frostbite`.
3. NpcDef `dots.burn` → campfire ember → burn stacks (replaces old `burn` path; existing :797/:825 tests re-pointed).
4. Per-kind resistance test (§4.1 locked): burn ignores `statusResistance` (preserved), frostbite applies `(1−res)` at tick time.
5. All 61 existing tests stay green (they are the behavioral contract for burn stacking, frostbite/freeze, slow, resist, coexistence).

### Manual check (after Phase 6)
- Defeat + victory screens show the same six rows with correct numbers.
- Crit: land a crit, confirm golden "!" popup + `highestCritDamage` increments.
- Campfire burn stacks + frost slow/frostbite/freeze visuals unchanged.

---

## 7. Out of scope
- New DoT content (poison/shock/bleed) itself — this plan only makes adding them cheap.
- `ELEMENT_REACTIONS`, per-enemy `elementResist` (correctly absent per audit).
- SnapshotProjectile.element/thawing (separate deferred item).