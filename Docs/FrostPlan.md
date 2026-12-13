# Frost Tower Rework — Frost Damage + Freezing over Time

> Seed: `Docs/todo.md` — *"should we add ice damage? from ice tower like fire damage? but only to those which get slowed"*
> Mirror target: the burn system (Campfire ember, Plan v2 2c) — direct hit + DoT, per-source stacking, refresh-on-hit.

## What changes vs. today

| Topic | Today | After this plan |
|---|---|---|
| Frost tower damage | 3 direct, pure physical (popup already ice-tinted) | 3 direct **frost** damage + **Frostbite DoT** (frost damage over time) |
| Slow | ×0.5 for 1.5 s (only effect) | unchanged — but now the *gateway* for freezing |
| Freezing | does not exist | **Freeze meter** fills while Frostbite ticks on a slowed enemy → at 100 % the enemy is **FROZEN** (hard stop) for 1.2 s |
| Thaw | – | after a freeze: 4 s thaw window — Frostbite still damages, but the meter does not grow (no perma-lock) |
| `immuneChance` (runner 25 %, tank 50 %, boss 75 %) | declared in `EnemyDef`, **never wired** | finally used: roll on the freeze *trigger* only (v1 scope) |
| `statusResistance` (tank 0.5, +1.5 %/wave after w8, cap 0.85) | scales slow factor; **burn DPS ignores it** (quirk) | frostbite DPS **and** meter rate are reduced by resistance (intentional divergence from burn — see §7) |
| Status slots | one `Status` component per enemy (slow XOR burn) | freeze lives in a **separate `Freeze` component** → burn + slow + freeze can coexist ( prerequisite for the Steam/Shatter reactions in `Map und Element Design.md`) |

## Mechanics (final rules)

1. **Frost hit** (frost tower projectile lands):
   - direct frost damage (unchanged number for v1), popup = `HitElement.ICE` (already the case),
   - applies/refreshes **Slow** (existing pipeline, untouched),
   - applies/refreshes **Frostbite** *only if the enemy is currently slowed* (`Status.kind === "slow" && remaining > 0`) — the todo's "only to those which get slowed" rule. The frost tower always slows on the same hit, so this is self-consistent today; the explicit check matters once other frost sources exist (e.g. bomber Shatter).
2. **Frostbite DoT** (mirrors burn):
   - `dps` frost damage per second, `duration` refreshed on every hit,
   - ticks do **not** bump `hitSeq` → render bundles them into the 0.3 s DoT popup accumulator (exactly like burn ticks),
   - v1: single source (tower `sourceId = 0`) → no per-source stacking; refresh = `dps = max(cur, new)`, `remaining = max(cur, duration)`. Per-source stacking (`sources[3]`, max 3) is a copy of `applyBurnStatus` and stays a v2 option if ice NPCs ever ship.
3. **Freeze meter** ("freezing over time"):
   - while Frostbite is active **and** the enemy is slowed **and** `thawFor <= 0`: `meter += FROST_RULES.meterPerSecond * dt`,
   - meter decays to 0 when Frostbite expires (no freezing in the background),
   - at `meter >= 1`: roll `immuneChance` (deterministic via `ctx.rng`); on success → **FROZEN**.
4. **FROZEN state**:
   - enemy is hard-stopped (`vel = 0`, no waypoint progress — same branch shape as `engagedNpcId` in `movement.ts`), walk cycle stops (render already supports "stopped enemies stop walking"),
   - Frostbite keeps ticking while frozen (it is damage, not movement),
   - meter resets to 0, `frozenFor = FROST_RULES.frozenDuration`, `thawFor = FROST_RULES.thawDuration` start counting down at freeze end.
5. **Thaw window**: during `thawFor > 0` Frostbite can still be applied/refreshed (damage stays) but the meter does not grow. Prevents boss perma-freeze loops with stacked frost towers.
6. **Resistance/immunity**:
   - `frostDps_effective = dps * (1 - statusResistance)`, meter rate scaled by the same factor,
   - `immuneChance` rolls **only** on the freeze trigger (v1). Wiring it for burn/slow too is a separate balance change — explicitly out of scope.

### v1 numbers (baseline, tune after playtest)

| Constant | Value | Note |
|---|---|---|
| Frost direct damage | 3 (unchanged) | popup already ICE |
| Frostbite DPS | 1.2 | scales with tower `damageMultiplier` like burn does (Campfire v2) |
| Frostbite duration | 2.5 s | refreshed on hit; tower cd is 1.0 s → near-permanent uptime on one target |
| Meter rate | 0.28 /s | ≈ 3.6 s of continuous frostbite → first freeze |
| Frozen duration | 1.2 s | fixed (project convention: status effects don't scale with tier) |
| Thaw window | 4.0 s | fixed |

DPS comparison: frost tower Lv1 ≈ 3 direct + ~1.2 sustained ≈ 4.2 single-target DPS at cd 1.0 (vs. campfire ember 6 + 2 dps × 3 s). Frost stays the *control* tower; the freeze is the payoff, not the damage.

## Implementation steps

### Step 1 — Data (`src/data/types.ts`)

```ts
// TowerDef payload (frost only):
payload: {
  type: "projectile", damage: 3, speed: 28,
  status: { type: "slow", factor: 0.5, duration: 1.5 },   // unchanged
  frostbite?: { damagePerSecond: number; duration: number }, // NEW
}

// Global rules (single source of truth, next to HitElement):
export const FROST_RULES = Object.freeze({
  meterPerSecond: 0.28,
  frozenDuration: 1.2,
  thawDuration: 4.0,
});
```

`StatusEffect` union stays `slow | burn` — frostbite is **not** a Status kind (single-slot problem, see §3).

### Step 2 — Sim components (`src/sim/world.ts`)

```ts
Freeze: world.defineComponent<{
  dps: number;          // active frostbite dps (0 = none)
  remaining: number;    // frostbite time left (refresh on hit)
  meter: number;        // 0..1 freeze progress
  frozenFor: number;    // s until unfreeze (> 0 = FROZEN)
  thawFor: number;      // s of no-meter-growth window
}>("Freeze");
```

- `towerStats()`: pass `frostbite` through, `damagePerSecond * damageMultiplier` (same as `npcStats().burn`).
- Add `Freeze` to `SimComponents`.
- Countdown timers instead of absolute timestamps — there is no sim clock in `GameContext` and adding one is not worth it for two decrements.

### Step 3 — New system `src/sim/systems/frost.ts`

`registerFrost(world, c)`, registered in `systems/index.ts` **after** `projectile`, **before** `cleanup`:

```
query: [Freeze, Health, Enemy, Movable], without: [Dead]
per entity:
  if frozenFor > 0:
    frozenFor -= dt; if it just hit 0 → thawFor = FROST_RULES.thawDuration
    (frostbite keeps ticking while frozen)
  if thawFor > 0: thawFor -= dt
  if remaining > 0:
    hp -= dps * dt                       // frost DoT tick (no hitSeq bump)
    if (Status slow active) && thawFor <= 0 && frozenFor <= 0:
      meter += meterPerSecond * dt * (1 - statusResistance)
      if meter >= 1 && !frozen:
        meter = 0
        if (rng.next() >= enemy.immuneChance):  // freeze trigger roll
          frozenFor = FROST_RULES.frozenDuration
  if remaining <= 0 && meter <= 0 && frozenFor <= 0 && thawFor <= 0:
    delete Freeze                        // full cleanup, no ghost component
```

Death-by-DoT: the existing cleanup/HP<=0 path handles it (same as burn).

### Step 4 — Application (`attack.ts` + `projectile.ts`)

- `Tower` component + `Projectile` component: carry `frostbite?: { dps, duration }` (set from `towerStats` in `registerAttack`; towers keep `sourceId = 0`).
- Shared helper `applyFrostbite(c, target, dps, duration)` (next to `applyBurnStatus` in `attack.ts`, used by both `applyHit` and `projectile.applyStatus`):
  - guard: target has `Status` slow with `remaining > 0` (the "only slowed" rule) and is alive;
  - existing `Freeze`: `dps = max(cur.dps, dps)`, `remaining = max(cur.remaining, duration)`;
  - else `add(Freeze, { dps, remaining: duration, meter: 0, frozenFor: 0, thawFor: 0 })`.
- `elementOfStatus`: unchanged — non-burn already maps to `HitElement.ICE`.

### Step 5 — Movement (`movement.ts`)

In the per-enemy loop, before the blocker probe:

```ts
const fz = e.has(Freeze) ? e.get(Freeze) : null;
if (fz && fz.frozenFor > 0) { vel.dx = 0; vel.dy = 0; continue; }  // hard stop
```

Same shape as the `engagedNpcId` branch; frozen enemies neither walk nor get blocked-probed.

### Step 6 — Snapshot (`snapshot.ts` + `types.ts`)

`SnapshotEnemy` gains:

```ts
frozen: boolean;        // fz.frozenFor > 0
freezeMeter: number;    // 0..1 (for tint intensity / optional pip UI)
frostbiteDps: number;   // > 0 = frostbite active (render bundling + aura)
```

### Step 7 — Render (`src/render/`)

- `entitySync.ts`:
  - **Frozen**: ice-block overlay — one instanced icosahedron/crystal mesh (reuse `makeCrystalMaterial(0x9ad4ff)` from the frost tower), scaled to the enemy's `hpBarY`, placed at the body; walk cycle stops automatically (fleet already handles stopped enemies); tint lerp to pale blue-white at full meter.
  - **Meter feedback**: `particles.frostAura` intensity scales with `freezeMeter` (today: on/off for slow); optional: small frost pips over the HP bar at 2/3 and 100 % meter (skip for v1 if budget-tight).
  - **DoT popups**: extend the `burningNow`/`dotAcc` bundling branch to frostbite ticks (`frostbiteDps > 0`) — bundled popup uses `DamageType.FROST` (already exists in `damagePopups.ts`).
- `shotfx.ts`: `hit()` status union gains `"frostbite"` → reuse `ICE0/ICE1` spark colors.
- `damagePopups.ts`: **no change** (FROST type + frost shimmer shader already done).
- Frost tower mesh/bolt visuals: **no change**.

### Step 8 — UI / Debug

- `DebugPanel.tsx`: tower payload line gains the frostbite branch (`dps/s ×duration`); enemy table column for freeze meter (nice-to-have).
- Tower float panel: add a "Frostbite" row when the def has one.

### Step 9 — Tests (`src/sim/sim.test.ts`, mirror the campfire burn tests at ~line 649)

1. frost hit → slow **and** `Freeze` component present (dps/duration correct, Lv1 = 1.2 × 1.0 after `damageMultiplier`).
2. frostbite ticks damage without bumping `hitSeq` (hp drops, seq unchanged).
3. meter grows only while slowed + thaw window elapsed; freeze triggers at meter ≥ 1 (seeded rng, immuneChance 0 target).
4. frozen enemy does not move over N frames (position identical), unfreezes after `frozenDuration`, then `thawFor` blocks meter growth; after thaw the meter can grow again.
5. tank (`statusResistance 0.5`): frostbite dps and meter rate halved.
6. `immuneChance` roll: seeded rng makes a boss (0.75) skip the freeze deterministically.
7. burn + frostbite coexist: `Status.kind === "burn"` **and** `Freeze` on the same enemy simultaneously.
8. frost tower upgrades scale frostbite dps (cumulative `damageMultiplier`, per `Scaling and Stats.md` §1).
9. frostbite is NOT applied when the slow has expired (edge: slow wiped by resistance 1.0 → `factor 0` → still "slowed"? — decide: `remaining > 0` counts regardless of factor; document in test).

### Step 10 — Docs & cleanup

- `Docs/Scaling and Stats.md`: update the Frost row (frostbite dps/duration, freeze rules).
- `Docs/todo.md`: remove the ice-damage question (answered).
- Move this file to `Docs/Done/` when implemented.

## Open questions (decide before implementing)

1. **Freeze trigger shape** — meter-over-time (recommended, literal "freezing over time", culminates in a hard freeze) vs. the simpler *escalating slow* variant (frostbite ticks raise the slow factor 0.5 → 0.95, no separate frozen state)? The meter version needs the new component + render overlay; the escalating variant reuses the existing slow tint/aura almost for free but never truly stops an enemy.
2. **Direct damage** — keep 3 (recommended v1, total DPS goes up ~40 % on the tower) or drop to 2 to compensate for the DoT?
3. **`immuneChance` scope** — freeze trigger only (recommended v1) vs. all statuses (burn/slow immunity too — changes existing wave balance, needs its own playtest pass).
4. **Frozen duration scaling** — fixed 1.2 s (project convention: status effects don't scale with tier) vs. +0.2 s per tower level (makes Lv3 frost feel like a true upgrade path).

## Future synergies (out of scope, from `Map und Element Design.md`)

- **Shatter** (Frost + Bomber): bomber hits on a FROZEN enemy deal bonus damage / armor break — natural follow-up once `frozen` is a visible state.
- **Steam cloud** (Frost + Fire): enemy with burn + frostbite simultaneously → short slowing mist. Needs the coexistence this plan's separate `Freeze` component guarantees.
- **Ice NPCs / second frost source**: enables per-source stacking (copy `applyBurnStatus`), the "only slowed" guard already anticipates it.
