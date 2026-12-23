# Frost Tower Rework — Frost Damage + Freezing over Time (v2, review-incorporated)

> Seed: `Docs/todo.md` — *"should we add ice damage? from ice tower like fire damage? but only to those which get slowed"* (todo.md is now empty; the question is answered below — this plan is the answer.)
> Mirror target: the burn system (Campfire ember, Plan v2 2c) — direct hit + DoT, refresh-on-hit.
> **v2 revision:** incorporates the architecture review (single-slot `Status` contradiction, Step-3 pseudocode bugs, balance surprises). All open questions are **decided** (§ Decisions), all review fixes are mapped (§ Review fix log) and folded into the steps. Facts below were verified against the repo on the revision date — see Step 0.

## What changes vs. today

| Topic | Today | After this plan |
|---|---|---|
| Frost tower damage | 3 direct, pure physical (popup already ice-tinted) | 3 direct **frost** damage + **Frostbite DoT** (frost damage over time) |
| Slow | ×0.5 for 1.5 s (only effect) | unchanged — but now the *gateway* for freezing |
| Freezing | does not exist | **Freeze meter** fills while Frostbite ticks on a slowed enemy → at 100 % a roll against `immuneChance` → **FROZEN** (hard stop) for 1.2 s |
| Thaw | – | after a freeze: 4 s thaw window — Frostbite still damages, but the meter does not grow (no perma-lock). The same window doubles as a **resist lockout** after a failed freeze roll |
| `immuneChance` (runner 25 %, tank 50 %, boss 75 %) | declared in `EnemyDef`, **never wired** | finally used: rolled on the freeze *trigger* only (v1 scope), with a visible resist cue |
| `statusResistance` (tank 0.5, +1.5 %/wave after w8, cap 0.85 — `scaling.ts`) | scales slow factor; **burn DPS ignores it** (quirk) | frostbite DPS **and** meter rate are reduced at tick time; the meter penalty is **capped at 50 %** so late bosses stay rare-freezable instead of near-unfreezable |
| Status slots | **one `Status` component per enemy — slow XOR burn; they clobber each other** (verified: `applyHit`/`applyStatus` overwrite) | **split into three independent slots**: `Status` (burn only) + new `Slow` + new `Freeze` → burn + slow + freeze genuinely coexist (prerequisite for the Steam/Shatter reactions in `Map und Element Design.md`) |

## Decisions (the old "open questions", answered)

1. **Freeze trigger shape → meter-over-time.** The literal "freezing over time" reading: frostbite on a slowed enemy fills a meter; at 100 % a roll lands a hard freeze. The escalating-slow variant was rejected: it never truly stops an enemy (no hard crowd control, which is the frost tower's identity), it has no payoff state for the Shatter/Steam synergies, and it would still need the `Slow`/`Freeze` split anyway.
2. **Direct damage → keep 3.** Frost is the *control* tower; its total Lv1 output (~4.2 single-target DPS: 3 direct + 1.2 sustained) stays far below cannon (10) while the freeze is the payoff, not the damage. Note the `Status` split makes mixed fire+frost comps strictly better (frost no longer wipes campfire burn), so a nerf here is less necessary than before. If playtesting shows it overperforms, dropping to 2 is a one-line change in `TOWER_DEFS.frost.payload.damage`.
3. **`immuneChance` scope → freeze trigger only (v1).** Wiring immunity for burn/slow too would change existing wave balance (runners would start resisting campfire burn) and needs its own playtest pass. Explicitly out of scope; listed under v2 below.
4. **Frozen duration → fixed 1.2 s.** Project convention: status effects don't scale with tier (the slow factor doesn't scale either — `Scaling and Stats.md` §1.4 flags this as a known weakness). Frost's upgrade path is instead: frostbite DPS scales with the tower's cumulative `damageMultiplier` (Lv1 1.2 → Lv2 1.44 → Lv3 2.016), plus range/cooldown. Per-tier freeze duration (+0.2 s/level) is a rejected v2 candidate — it breaks the convention and the freeze is already a discrete payoff event.

## Mechanics (final rules)

1. **Frost hit** (frost tower projectile lands):
   - direct frost damage (3 at Lv1), popup = `HitElement.ICE` (already the case; render maps it to `DamageType.FROST` — verified aligned in `entitySync.ts`),
   - applies/refreshes **Slow** (new `Slow` component, see Step 2 — no longer shares a slot with burn),
   - applies/refreshes **Frostbite** *only if the enemy is currently slowed* (`Slow.remaining > 0`, regardless of factor — a factor-0 slow still counts; see test 9). The frost tower always slows on the same hit, so this is self-consistent today; the explicit check matters once other frost sources exist (e.g. bomber Shatter). **Call order matters:** slow must be applied before `applyFrostbite` in both `applyHit` and `projectile.applyStatus` (Step 5).
2. **Frostbite DoT** (mirrors burn):
   - `damagePerSecond` frost damage per second, `remaining` refreshed on every hit (`dps = max(cur, new)`, `remaining = max(cur, duration)`),
   - ticks do **not** bump `hitSeq` → render bundles them via the HP-delta path into a 0.3 s DoT popup accumulator (exactly like burn ticks, but a **separate** `frostDotAcc` so fire and frost never mix colors),
   - **resistance is applied at tick time**, not at hit time: `effectiveDps = damagePerSecond * (1 - statusResistance)` — dynamic resistance changes work cleanly and raw dps stays comparable on refresh,
   - the final tick is clamped (`tickDt = min(dt, remaining)`) so the expiry frame doesn't over-deal damage,
   - v1: single source (tower `sourceId = 0`) → no per-source stacking; per-source stacking is a v2 option if ice NPCs ever ship.
3. **Freeze meter** ("freezing over time"):
   - while Frostbite is active **and** the enemy is slowed **and** `frozenFor <= 0` **and** `thawFor <= 0`: `meter += FROST_RULES.meterPerSecond * dt * meterResFactor`, where `meterResFactor = 1 - min(statusResistance, FROST_RULES.meterResistCap)` (**meter penalty capped at 50 %** — see balance note),
   - if slow expires while frostbite is still running, the meter **pauses** (holds its value — no decay constant); it **hard-resets to 0** when frostbite fully expires (no freezing in the background),
   - at `meter >= 1`: roll `ctx.rng.next() >= enemy.immuneChance` (rng is `[0,1)` — verified in `rng.ts`: immuneChance 0 always freezes, 1 never does). On success → **FROZEN**. On failure → meter resets to 0 **and** `thawFor = max(thawFor, FROST_RULES.resistLockout)` + `resistSeq++` (render cue) — no silent resets.
4. **FROZEN state**:
   - enemy is hard-stopped (`vel = 0`, no waypoint progress, no blocker probe — same branch shape as `engagedNpcId` in `movement.ts`), walk cycle stops (fleet already handles stopped enemies — verify in render pass),
   - Frostbite keeps ticking while frozen (it is damage, not movement),
   - meter was already reset to 0 at the trigger roll, `frozenFor = FROST_RULES.frozenDuration` counts down immediately; **`thawFor` starts counting when `frozenFor` reaches 0** (else-if ordering in Step 4 prevents a double-decrement on the unfreeze frame).
5. **Thaw window**: during `thawFor > 0` Frostbite can still be applied/refreshed (damage stays) but the meter does not grow. Prevents boss perma-freeze loops with stacked frost towers. `thawFor` is also the resist-lockout window after a failed roll (same "meter does not grow" semantics, `max()` when both could apply — they can't overlap in practice since rolls only happen at `thawFor <= 0`).
6. **Resistance/immunity**:
   - frostbite DPS: full `statusResistance` applies at tick time,
   - meter rate: `statusResistance` applies but **capped at 50 % reduction** (`meterResistCap`) — without the cap, a wave-20 boss (res 0.85) needs ~24 s per fill + a 25 % roll ≈ 95 s average to first freeze, i.e. effectively unfreezable, which contradicts the design intent that freeze is the frost tower's payoff. With the cap: ~7.1 s fill + roll ≈ 28.6 s average — rare but real,
   - `immuneChance` rolls **only** on the freeze trigger (v1). Wiring it for burn/slow too is a separate balance change — explicitly out of scope.
7. **Coexistence (the architectural fix)**: burn lives in `Status` (burn-only after the split), slow lives in `Slow`, frostbite/freeze/meter live in `Freeze`. Fire and frost never clobber each other; a campfire-burned enemy can be frostbitten and frozen, and vice versa. This is what makes the future Steam (burn+frostbite → mist) and Shatter (frost+bomber → bonus damage) reactions from `Map und Element Design.md` possible without further refactors.

### v1 numbers (baseline, tune after playtest)

| Constant | Value | Note |
|---|---|---|
| Frost direct damage | 3 (unchanged) | popup already ICE |
| Frostbite DPS | 1.2 | scales with tower `damageMultiplier` like burn does (Campfire v2): Lv1 1.2 / Lv2 1.44 / Lv3 2.016 |
| Frostbite duration | 2.5 s | refreshed on hit; tower cd is 1.0 s → near-permanent uptime on one target |
| Meter rate | 0.28 /s | ≈ 3.6 s of continuous frostbite → first freeze roll (res 0) |
| `meterResistCap` | 0.5 | meter-rate resistance penalty capped at 50 % (DPS keeps full resistance) |
| Frozen duration | 1.2 s | fixed (project convention: status effects don't scale with tier) |
| Thaw window | 4.0 s | fixed |
| Resist lockout | 1.5 s | meter pause after a **failed** freeze roll (feedback + no instant re-roll) |

DPS comparison: frost tower Lv1 ≈ 3 direct + ~1.2 sustained ≈ 4.2 single-target DPS at cd 1.0 (vs. campfire ember 6 + 2 dps × 3 s). Frost stays the *control* tower; the freeze is the payoff, not the damage.

### Freeze timing table (with the meter-resist cap)

| Target | statusRes | immuneChance | meter factor | time to fill | roll success | expected time to first freeze |
|---|---|---|---|---|---|---|
| Base enemy | 0 % | 0 % | 1.00 | 3.57 s | 100 % | 3.6 s (~13.7 % freeze uptime per cycle) |
| Runner | 0 % | 25 % | 1.00 | 3.57 s | 75 % | 4.8 s |
| Tank | 50 % | 50 % | 0.50 (cap) | 7.14 s | 50 % | 14.3 s |
| Boss (early, res 0) | 0 % | 75 % | 1.00 | 3.57 s | 25 % | 14.3 s |
| Boss (late, res cap 0.85) | 85 % | 75 % | 0.50 (cap) | 7.14 s | 25 % | 28.6 s (~4 % uptime — rare but achievable) |

Cycle = fill + 1.2 s frozen + 4.0 s thaw. **Stacking note:** the meter is purely time-based, so two or three frost towers do **not** fill it faster than one — they only guarantee 100 % slow/frostbite uptime on a target (which one tower already achieves at cd 1.0 < slow 1.5 s). Hit-based meter growth ("+0.02 per frost hit") is a v2 knob if playtesting shows freezes feel unearned in multi-tower setups; the thaw window stays regardless as safety for future second frost sources.

## Review fix log (traceability)

| # | Review finding | Resolution | Where |
|---|---|---|---|
| 1 | single-slot `Status`: slow XOR burn breaks burn+slow+freeze coexistence (frost wipes campfire burn and vice versa; meter gate flips off) | **Split `Slow` out of `Status`**; `Status` becomes burn-only; `Freeze` stays separate | Step 2 |
| 2 | Step-3 pseudocode never decrements `remaining` → frostbite never expires | `fz.remaining -= tickDt` in the system | Step 4 |
| 3 | missing `statusResistance` on the HP tick (§6 said it, pseudocode didn't) | applied at **tick time** (`effDps = dps * (1 - res)`), not at hit time | Step 4 |
| 4 | ambiguous meter decay ("decays to 0" vs. no decay logic) | **hard reset** when frostbite expires; **pause** (hold) while slow is merely inactive — no new decay constant | Mechanics §3, Step 4 |
| 5 | double-tick of `thawFor` on the unfreeze frame | `else if` ordering | Step 4 |
| 6 | §4 wording "thawFor starts counting down at freeze end" | reworded: frozenFor counts down immediately; thawFor starts when frozenFor reaches 0 | Mechanics §4 |
| 7 | hit call-order trap: `applyFrostbite` requires an active slow → slow must land first | slow branch runs before `applyFrostbite` in both `applyHit` and `projectile.applyStatus` | Step 5 |
| 8 | popup accumulator collision: one `dotAcc` would mix fire/frost ticks | separate `frostDotAcc` + `frostbiteNow` set, mirrored flush logic | Step 8 |
| 9 | snapshot `frostbiteDps` raw-vs-effective ambiguity | documented: snapshot carries **raw** dps (aura on/off + bundling key only); popup amounts always come from the HP delta (`drop = prevHp - hp`, verified), so raw is safe; wave resistance caps at 0.85 so the aura never fully lies | Step 7 |
| 10 | naming mismatch `damagePerSecond` (def) vs `dps` (component) | standardized on **`damagePerSecond`** everywhere (def, Tower, Projectile, Freeze) — matches the burn payload naming | Steps 1, 3 |
| 11 | `HitElement.ICE` vs `DamageType.FROST` alignment | verified aligned: `entitySync` maps `hitElement === ICE → DamageType.FROST`; no change needed | Step 0 |
| 12 | multi-tower stacking doesn't speed up freezing | documented as inherent to a time-based meter; hit-based growth listed as v2 knob | Numbers §stacking note |
| 13 | failed `immuneChance` rolls feel broken (silent meter reset, instant re-roll) | resist lockout (`thawFor = max(thawFor, 1.5 s)`) + `resistSeq` bump → render ICE spark cue | Steps 3, 4, 8 |
| 14 | high resistance double-punishes late-wave freezing (~95 s per freeze on capped bosses) | `meterResistCap = 0.5` (DPS keeps full resistance) | Mechanics §6, numbers |
| 15 | frost tower targeting (glued to frozen/thawing enemies) not flagged | added to Out of scope / v2 | Out of scope |
| 16 | five "verify against the repo" items | all verified — see Step 0 | Step 0 |

## Implementation steps

### Step 0 — Verified against the repo (no longer open items)

The review's five verification questions, answered from the code:

1. **Burn-vs-slow overwrite:** confirmed real. `Status` is one slot (`world.ts` — `kind: "slow" | "burn"`); `applyHit`'s slow branch and `projectile.applyStatus` both `add(Status, …)`, overwriting a burn; `applyBurnStatus` only refreshes when `cur.kind === "burn"` and otherwise overwrites with burn. → Fixed by the Step-2 split.
2. **DoT kill credit:** burn already kills via a raw `Health.current -= dps * dt` in the early-tick status system (`world.ts`) with no `hitSeq` bump, and cleanup/wave counters handle it in production. The frost system uses the exact same decrement path, so kill credit/despawn/rewards carry over. Insurance test 10 below anyway.
3. **What `continue` skips in `movement.ts`:** below the `engagedNpcId` branch there is only the blocker probe, the slow-factor read and the waypoint walk loop — nothing else (no rotation/bounds/separation). A frozen enemy skipping all of it is correct. Engagement note: freezing does **not** clear `engagedNpcId`; a frozen enemy that was melee-binding an NPC stays bound and resumes melee after thaw (the engaged branch takes over again).
4. **RNG range:** `ctx.rng.next()` returns `[0, 1)` (mulberry32, `rng.ts`) → `next() >= immuneChance` freezes deterministically at immuneChance 0, never at 1.
5. **`dotAcc` logic in `entitySync.ts`:** popups accumulate the **HP delta** (`drop = prevHp - hp`), gated on `e.status?.kind === "burn" && damagePerSecond > 0` — they do *not* reconstruct from `dps * dt`. Raw snapshot dps is therefore only an on/off signal; exact popup amounts are immune to resistance. Also: no save serialization of components exists (`src/save/` is empty; only rng state is serializable), so the Step-2 component split has no migration constraints.

Remaining watch items (render-only, check during Step 8): the enemy fleet must visibly stop its walk cycle for a frozen enemy (positions stop changing, so it should follow automatically); `particles.frostAura` currently takes no intensity argument — it needs an optional one.

**Watch-item resolution (Step 8):** stride stops automatically via `dist ≈ 0`, but the idle term (`dt * r.idle * …`) kept advancing `aPhase`, so frozen enemies kept bobbing/breathing and wobbling their glow. Fixed: `EnemyFleet.upsert` / `EnemyBatch.upsert` gained a `frozen = false` flag that pauses phase advance entirely (statue pose under the ice block); `entitySync` passes `e.frozen`. `frostAura` gained `intensity = 1` (default preserves old on/off look for other callers).

### Step 1 — Data (`src/data/types.ts`) — ✅ DONE

```ts
// TowerDef payload (frost only) — frostbite is an optional sibling of `status`:
payload: {
  type: "projectile", damage: 3, speed: 28,
  status: { type: "slow", factor: 0.5, duration: 1.5 },   // unchanged
  frostbite?: { damagePerSecond: number; duration: number }, // NEW
}

// Global rules (single source of truth, next to HitElement):
export const FROST_RULES = Object.freeze({
  meterPerSecond: 0.28,
  meterResistCap: 0.5,    // meter-rate resistance penalty caps at 50 %
  frozenDuration: 1.2,
  thawDuration: 4.0,
  resistLockout: 1.5,     // meter pause after a FAILED freeze roll
});
```

`SnapshotEnemy` gains (full list in Step 7): `frozen`, `freezeMeter`, `frostbiteDamagePerSecond`, `freezeResistSeq`, `slow`.

Naming: **`damagePerSecond` everywhere** — def payload, Tower/Projectile components and the Freeze component (fixes the review's `dps` vs `damagePerSecond` mismatch; matches the existing burn payload naming).

### Step 2 — Split `Slow` out of `Status` (`src/sim/world.ts`) — the architectural fix — ✅ DONE

The single-slot `Status` makes burn and slow clobber each other, which breaks both the "only to those which get slowed" rule under mixed fire+frost compositions and the future Steam/Shatter reactions. Fix:

```ts
Slow: world.defineComponent<{
  factor: number;      // slow strength (0..1), resistance already applied
  remaining: number;   // s left
}>("Slow");
```

- `Status` becomes **burn-only**: keep the `kind` field but narrow its type to the literal `"burn"` so TypeScript rejects any slow write while every existing burn reader (`applyBurnStatus`, snapshot, `entitySync`, campfire tests asserting `kind === "burn"`) keeps compiling unchanged. Minimal diff, zero runtime change for fire.
- Early-tick systems (`defineEarlyTickSystems`): the existing status system stays (burn tick + delete on expiry); add a symmetric `Slow` tick (`remaining -= dt`, delete at `<= 0`, no damage).
- Call sites to redirect from `Status` to `Slow` (complete list, verified by grep):
  - `attack.ts` `applyHit`: the non-burn (slow) branch writes/refreshes the `Slow` component instead of `Status` (same refresh semantics: `factor = max(cur.factor, factor)`, `remaining = max(cur.remaining, duration)`).
  - `projectile.ts` `applyStatus`: same change in its local slow branch.
  - `movement.ts`: slow speed read (`s.kind === "slow"` → `e.has(Slow)`).
  - `snapshot.ts`: build the new `SnapshotEnemy.slow` field from `Slow`; `status` stays burn-only.
  - `entitySync.ts`: frost aura (`e.status?.kind === "slow"` → `e.slow`), status-icon/aura branching where it tests `kind === "slow"`.
  - `DebugPanel.tsx`: enemy/status display where it tests `kind === "slow"`.
- `elementOfStatus` is untouched — it reads the **payload** (`status.type`), not the component, so frost direct hits still attribute `HitElement.ICE`.
- Result: `Status` (burn) + `Slow` + `Freeze` are three independent slots → full coexistence (Mechanics §7).

### Step 3 — Sim components (`src/sim/world.ts`) — ✅ DONE

```ts
Freeze: world.defineComponent<{
  damagePerSecond: number; // RAW frostbite dps (resistance applied at tick time)
  remaining: number;       // frostbite time left (refresh on hit)
  meter: number;           // 0..1 freeze progress
  frozenFor: number;       // s until unfreeze (> 0 = FROZEN)
  thawFor: number;         // s window with no meter growth (post-freeze thaw
                           //   AND post-resist lockout — max() semantics)
  resistSeq: number;       // bumped on a FAILED freeze roll (render cue)
}>("Freeze");
```

- `towerStats()`: pass `frostbite` through, scaled by the **cumulative** `damageMultiplier` (track the running multiplier in the existing tier loop, same one that scales `damage`):
  ```ts
  frostbite: payload.frostbite
    ? { damagePerSecond: payload.frostbite.damagePerSecond * dmgMult,
        duration: payload.frostbite.duration }
    : undefined,
  ```
  (Lv1 1.2 / Lv2 1.44 / Lv3 2.016 — mirrors how campfire burn scales, test 8.)
- `Tower` and `Projectile` components gain `frostbite?: { damagePerSecond: number; duration: number }` (set from `towerStats` in `registerAttack`; towers keep `sourceId = 0`).
- Add `Freeze` and `Slow` to `SimComponents`.
- Countdown timers instead of absolute timestamps — there is no sim clock in `GameContext` and adding one is not worth it for a few decrements.

### Step 4 — New system `src/sim/systems/frost.ts` — ✅ DONE

`registerFrost(world, c)`, registered in `systems/index.ts` **after `projectile`, before `waveSpawner`/`cleanup`** (hits applied this frame get their first tick the same frame; cleanup still sees frozen/DoT-dead enemies):

```ts
// query: [Freeze, Health, Enemy, Movable], without: [Dead]
for (const e of entities) {
  const fz = e.get(Freeze);
  const hp = e.get(Health);
  const en = e.get(Enemy);
  const res = Math.min(1, Math.max(0, en.statusResistance));

  // --- frozen / thaw timers (else-if: no double-decrement on the
  //     unfreeze frame; thawFor starts ONLY when frozenFor reaches 0) ---
  if (fz.frozenFor > 0) {
    fz.frozenFor = Math.max(0, fz.frozenFor - dt);
    if (fz.frozenFor === 0) fz.thawFor = FROST_RULES.thawDuration;
  } else if (fz.thawFor > 0) {
    fz.thawFor = Math.max(0, fz.thawFor - dt);
  }

  // --- frostbite DoT: clamped final tick, resistance at TICK time,
  //     no hitSeq bump (render bundles via HP delta) ---
  if (fz.remaining > 0) {
    const tickDt = Math.min(dt, fz.remaining);
    fz.remaining -= tickDt;
    const effDps = fz.damagePerSecond * (1 - res);
    if (effDps > 0) hp.current -= effDps * tickDt;

    // --- freeze meter: grows only while slowed, not frozen, not thawing ---
    const slowActive = e.has(Slow) && e.get(Slow).remaining > 0;
    if (slowActive && fz.frozenFor <= 0 && fz.thawFor <= 0) {
      const meterRes = 1 - Math.min(res, FROST_RULES.meterResistCap);
      fz.meter += FROST_RULES.meterPerSecond * tickDt * meterRes;
      if (fz.meter >= 1) {
        fz.meter = 0; // hard reset either way
        if (ctx.rng.next() >= en.immuneChance) {
          fz.frozenFor = FROST_RULES.frozenDuration;
        } else {
          // Failed roll: resist lockout + render cue (no silent reset).
          fz.thawFor = Math.max(fz.thawFor, FROST_RULES.resistLockout);
          fz.resistSeq++;
        }
      }
    }
    // slow inactive while frostbite runs → meter PAUSES (holds), no decay.
  } else if (fz.meter > 0) {
    fz.meter = 0; // hard reset on frostbite expiry (no decay constant)
  }

  // --- full cleanup, no ghost component ---
  if (fz.remaining <= 0 && fz.meter <= 0 && fz.frozenFor <= 0 && fz.thawFor <= 0) {
    e.delete(Freeze);
  }
}
```

Notes:
- `Health.current` is the field (not `.hp` — the review pseudocode had it wrong).
- Death-by-DoT: same raw decrement path as the burn early-tick system → existing cleanup/HP<=0 handling (rewards, despawn, wave counters) applies unchanged; insurance test 10.
- A frozen enemy keeps taking frostbite damage and keeps its `Freeze` component; the meter gate (`frozenFor <= 0`) blocks growth while frozen.

### Step 5 — Application (`attack.ts` + `projectile.ts`) — ✅ DONE

Shared helper `applyFrostbite(c, target, damagePerSecond, duration)` (next to `applyBurnStatus` in `attack.ts`, used by both `applyHit` and `projectile.resolveImpact`):

```ts
export function applyFrostbite(c: SimComponents, target: any, damagePerSecond: number, duration: number) {
  const { Freeze, Slow, Health, Dead } = c;
  if (!target || target.has(Dead) || !target.has(Health)) return;
  // "only to those which get slowed" rule (todo seed): slow must be active.
  // factor-0 slow (res 1.0) still counts — remaining > 0 regardless of factor.
  if (!target.has(Slow) || target.get(Slow).remaining <= 0) return;
  if (target.has(Freeze)) {
    const cur = target.get(Freeze);
    cur.damagePerSecond = Math.max(cur.damagePerSecond, damagePerSecond);
    cur.remaining = Math.max(cur.remaining, duration);
    return;
  }
  target.add(Freeze, { damagePerSecond, remaining: duration, meter: 0, frozenFor: 0, thawFor: 0, resistSeq: 0 });
}
```

Wiring — **slow first, frostbite second** (the call-order trap from the review; the frostbite guard requires an active slow, so the same hit must land slow before frostbite is attempted):

- `applyHit` (attack.ts): extend the signature with an optional trailing `frostbite?: { damagePerSecond: number; duration: number }`. The slow branch (Step 2) runs first, then `if (frostbite) applyFrostbite(...)` before the `return`. The beam branch in `registerAttack` passes `t.frostbite` (no frost beam exists today, but the wiring stays generic).
- `projectile.ts` `resolveImpact`: after `applyStatus(...)` (which applies slow/burn) in **both** the AOE-splash and single-target branches, call `if (proj.frostbite) applyFrostbite(c, e, proj.frostbite.damagePerSecond, proj.frostbite.duration)`.
- `registerAttack`: projectile spawn carries `frostbite: t.frostbite` (towers keep `sourceId = 0`).
- `elementOfStatus`: unchanged — non-burn payload already maps to `HitElement.ICE`.

### Step 6 — Movement (`movement.ts`) — ✅ DONE

In the per-enemy loop, **at the very top** (before the `engagedNpcId` branch / blocker probe):

```ts
const fz = e.has(Freeze) ? e.get(Freeze) : null;
if (fz && fz.frozenFor > 0) { vel.dx = 0; vel.dy = 0; continue; }  // hard stop
```

Same shape as the `engagedNpcId` branch. Consequences (verified against the loop body): frozen enemies neither walk nor get blocker-probed; an existing `engagedNpcId` is preserved and melee resumes after thaw; the slow-factor read below switches to the `Slow` component (Step 2).

### Step 7 — Snapshot (`snapshot.ts` + `types.ts`) — ✅ DONE

`SnapshotEnemy` gains:

```ts
frozen: boolean;              // fz.frozenFor > 0
freezeMeter: number;          // 0..1 (tint intensity / optional pip UI)
frostbiteDamagePerSecond: number; // RAW dps; > 0 = frostbite active.
                                  // Aura/bundling on-off signal ONLY — popup
                                  // amounts come from the HP delta, so raw is
                                  // safe even under resistance (cap 0.85).
freezeResistSeq: number;      // bumped on a FAILED freeze roll (render cue)
slow: { factor: number; remaining: number } | null; // from the new Slow comp
```

`snapshot.ts` fills these from `Freeze` + `Slow`; the existing `status` field stays burn-only.

### Step 8 — Render (`src/render/`) — ✅ DONE

- `entitySync.ts`:
  - **Frozen**: ice-block overlay — one instanced icosahedron/crystal mesh (`makeCrystalMaterial(0x9ad4ff)` — already imported in entitySync for `this.frostMaterial`), scaled to the enemy's `hpBarY`, placed at the body; walk cycle stops automatically (positions stop changing — verify fleet behavior per Step 0 watch item); tint lerp to pale blue-white at full meter.
  - **Meter feedback**: `particles.frostAura` intensity scales with `freezeMeter` (today: on/off, keyed on `status.kind === "slow"` → re-key to `e.slow` + optional intensity arg, default 1); optional: small frost pips over the HP bar at 2/3 and 100 % meter (skip for v1 if budget-tight).
  - **DoT popups**: mirror the `burningNow`/`dotAcc` bundling with a **separate** `frostDotAcc` map + `frostbiteNow` set, gated on `e.frostbiteDamagePerSecond > 0` (never on `status`), bundled popup uses `DamageType.FROST`. An enemy with burn + frostbite gets two independent accumulators → two correctly-colored popups (fixes the review's collision point). `flushDotPopups` gets the mirrored branch (keep sub-1 residue while `frostbiteNow`, flush once when gone).
  - **Resist cue**: diff `freezeResistSeq` per enemy (same pattern as `meleeSeq`) → ICE spark burst at the enemy (e.g. `shotFx.hit(..., "frostbite")`) so a failed freeze roll is visible instead of a silent meter reset.
- `shotfx.ts`: `hit()` status union gains `"frostbite"` → reuse `ICE0/ICE1` spark colors (identical to `"slow"` today).
- `damagePopups.ts`: **no change** (FROST type + frost shimmer shader already done; ICE→FROST mapping verified aligned).
- Frost tower mesh/bolt visuals: **no change**.

### Step 9 — UI / Debug — ✅ DONE

- `DebugPanel.tsx`: tower payload line (currently the `payload.status` ternary at ~line 199) gains a frostbite suffix (`frostbite {dps}/s ×{duration}s`); enemy table column for freeze meter (nice-to-have) — **skipped**: the meter is per-enemy runtime state, not a def property, and the static table already has an `Immune` column; the meter is visible in-game via aura intensity + ice block.
- Tower float panel: add a "Frostbite" row when the def has one.

### Step 10 — Tests (`src/sim/sim.test.ts`, mirror the campfire burn tests at ~line 649; helpers: `createSim`, `buildContext`, `placeBuilding`, `spawnTestEnemy`, `step`, `upgradeBuilding`) — ✅ DONE (11 tests, all green; 44 total)

**Bug found & fixed while writing test 6:** `immuneChance` was declared in `EnemyDef` but never copied onto the `Enemy` component (neither `waveSpawner.spawnEnemy` nor the test helper set it), while `frost.ts` rolls `ctx.rng.next() >= en.immuneChance`. ECS `get()` returns `any`, so tsc never flagged it — and `next() >= undefined` is always `false`, meaning **every freeze roll took the resist branch and no freeze could ever land**. Fixed: `immuneChance: number` added to the `Enemy` component (world.ts), populated from `def.immuneChance` in `waveSpawner.spawnEnemy` and `spawnTestEnemy` (static — no wave scaling, per the DebugPanel "Fixed" table). Test 6 pins the def value (boss 0.75) and stubs `ctx.rng` for a deterministic failed roll.

1. frost hit → `Slow` **and** `Freeze` present (`damagePerSecond`/`remaining` correct; Lv1 = 1.2 × 1.0 after `damageMultiplier`).
2. frostbite ticks damage without bumping `hitSeq` (hp drops, seq unchanged).
3. meter grows only while slowed + no thaw/frozen window; freeze triggers at meter ≥ 1 (seeded rng, immuneChance 0 target).
4. frozen enemy does not move over N frames (position identical), unfreezes after `frozenDuration`, then `thawFor` blocks meter growth; after thaw the meter can grow again.
5. tank (`statusResistance 0.5`): frostbite dps and meter rate halved (meter factor 0.5).
6. `immuneChance` roll: seeded rng makes a boss (0.75) skip the freeze deterministically; `resistSeq` bumps; meter paused for `resistLockout` afterwards.
7. **coexistence regression (the Step-2 fix):** burn + slow + freeze on the same enemy simultaneously (`Status.kind === "burn"` AND `Slow` AND `Freeze`); fire-then-frost and frost-then-fire orders both keep all three.
8. frost tower upgrades scale frostbite dps (cumulative `damageMultiplier`: Lv2 1.44, Lv3 2.016; per `Scaling and Stats.md` §1).
9. frostbite is NOT applied when the slow has expired; edge: factor-0 slow (resistance 1.0 injected — waves cap at 0.85) still counts as slowed (`remaining > 0` regardless of factor), and `effDps === 0` produces no popup noise (hp delta is 0 → nothing bundles).
10. DoT kill credit (insurance): an enemy killed purely by frostbite ticks is despawned by cleanup with rewards/wave progress (same path as burn).
11. campfire regression: existing burn tests (lines ~649–706) pass unchanged; a frost hit no longer wipes a burn `Status` and vice versa.

### Step 11 — Docs & cleanup — ✅ DONE

- `Docs/Scaling and Stats.md` §1.4 Frost: payload row gained the Frostbite DoT (1.2 dps / 2.5 s, tier-scaled 1.2/1.44/2.016) + sustained-DPS note; new Freeze block (meter 0.28/s, 1.2 s frozen, 4 s thaw, 1.5 s resist lockout, `immuneChance` on the trigger only); slow note rewritten with the two-step math + 10 % floor (also clears the Final Plan Phase-0 §1.4 wording item) and the meter-resist cap. Extra: §2.1 immunity row re-labelled "(slow/burn)" → "(freeze trigger only)" — the rework wired `immuneChance` for the freeze trigger only.
- `Docs/todo.md`: already empty — the seed ice-damage question is answered by this plan; nothing to remove.
- This file moved to `Docs/Done/FrostPlan.md`.

## Out of scope / v2 candidates

> The four candidates above are expanded into the sequenced roadmap below (Phases 1–4) — each phase is its own isolated, playtest-gated change.

- **`immuneChance` for burn/slow too** — changes existing wave balance; own playtest pass (Decision 3).
- **Per-tier frozen duration** (+0.2 s/level) — rejected for v1 by convention (Decision 4); revisit only if frost's upgrade path feels flat.
- **Hit-based meter growth** (e.g. +0.02 per frost hit) — makes multi-tower setups freeze faster; v1 meter is purely time-based (see stacking note).
- **Frost tower targeting** — once an enemy is frozen/thawing, a tower glued to it instead of retargeting an active runner wastes its control value. Flag explicitly for the playtest; candidate: deprioritize `frozen` targets in `targeting.ts` for `closest`/`first` modes.







## Phase 2 — Frost follow-up roadmap

> Treat these as **four separate, sequential changes** — don't bundle them into one pass. Each one
> changes a different lever (targeting changes hit distribution, hit-based meter changes multi-tower
> scaling, frozen duration changes tier scaling, and immuneChance reshapes baseline wave balance).
> Shipping them together makes playtest feedback unreadable.

### Recommended rollout order

| Order | Item | Risk | Why here |
|---|---|---|---|
| 1 | Frost tower targeting | Low | Pure control-feel fix; doesn't inflate single-target stats, and changes how often towers split vs. stack (which informs #2). |
| 2 | Playtest gate (baseline v1 + targeting) | — | Observe whether the real weakness is multi-tower frost or Lv2/Lv3 feeling flat before touching numbers. |
| 3a | Hit-based meter growth | Low–Med | Pull if building 2–3 frost towers feels pointless on tanks/bosses. |
| 3b | Per-tier frozen duration (or faster meter/tier) | Low–Med | Pull only if Lv2/Lv3 upgrades still feel flat after #1 (and #3a, if taken). |
| 4 | immuneChance for burn & slow | High | Own isolated balance PR. Directly couples to campfire DPS and the "only slowed enemies get frostbitten" rule. |

### Phase 1 — Frost tower targeting (do first)  DONE

- Shipped in `src/sim/systems/targeting.ts` (`preferUnfrozen = Boolean(t.frostbite)`), releasing sticky lock on `frozenFor > 0` and ranking `(isFrozen ? 1 : 0, score)` in a single zero-allocation pass. Thawing stays at normal priority.
- 4 unit tests added in `src/sim/sim.test.ts`.

**Decisions to lock before coding:**

- **Deprioritize frozen only, or thawing too?** Recommend frozen only (`fz.frozenFor > 0`).
  - Trace the timers: when an enemy freezes, Slow (1.5 s) and Frostbite (2.5 s) are already near expiry by the time the 1.2 s freeze ends. If the tower also skips thawing (`fz.thawFor > 0`), the enemy immediately walks at 100% speed for most of its 4 s thaw window while the tower chases something behind it — bad feel on leaks and bosses.
  - Keeping thawing at normal priority means the tower retargets fresh enemies during the 1.2 s statue pause, then snaps back to keep the thawed target slowed and frostbitten.
- **Tiered fallback, never hard exclusion:** If a frozen enemy is the only target in range, keep shooting it (refreshes frostbite/slow). Rank candidates as `(isFrozen ? 1 : 0, modeMetric)` instead of filtering frozen enemies out.
- **Which target modes opt in?** Definitely `closest` and `first`. For `strong`, deprioritizing frozen is also usually right (the boss isn't moving for 1.2 s anyway, and frostbite still ticks); deprioritizing thawing would actively fight a player who manually set Strong on a boss.

**Repo touchpoints & trap to verify:**

- `targeting.ts`: Derive the preference from tower data (e.g., `Boolean(t.frostbite)` or a small `preferUnfrozen` flag) rather than hardcoding "frost". Do a single-pass best-unfrozen / best-fallback selection (zero allocations).
- **Target-lock check:** Verify whether towers keep a sticky/locked target ID until death or out-of-range. If they do, deprioritizing frozen only fires on reacquire unless you explicitly release the lock when the locked target becomes frozen.
- **Note for playtest:** A tower switching off a low-HP frozen enemy slightly delays finishing it by ~1 s. That's intended for a control tower, just expect it.

**Tests to add:**

- Two enemies in range, closer/first one frozen → frost tower picks the unfrozen one.
- Only one enemy in range, frozen → frost tower still shoots it.
- Non-frost tower (e.g. cannon) still picks the frozen enemy normally.

### Phase 2 — Hit-based meter growth — ✅ DONE (`0.12/s` passive + `0.18/hit`)

- Shipped hit-dominant split: `FROST_RULES.meterPerSecond = 0.12`, `FROST_RULES.meterPerHit = 0.18` (1× Lv1 ≈ 0.30/s / ~3.3 s; 2× Lv1 ≈ 0.48/s / ~2.1 s, +60 %).
- Applied in `applyFrostbite` with the same `slowActive && frozenFor <= 0 && thawFor <= 0` gate and capped resistance penalty; single RNG roll stays in `frost.ts`.
- 3 unit tests added in `src/sim/sim.test.ts`.

- **Fix the number before you write code: +0.02 per hit won't be felt.** At `meterPerSecond = 0.28` and cd = 1.0 s (res 0):
  - +0.02/hit: 1 tower = 0.30/s (3.33 s), 2 towers = 0.32/s (3.13 s), 3 towers = 0.34/s (2.94 s) — barely a 0.4 s difference for doubling your spend.
  - Rebalanced example (0.22/s passive + 0.08/hit): 1 tower = 0.30/s (3.33 s), 2 towers = 0.38/s (2.63 s), 3 towers = 0.46/s (2.17 s). Single-tower pacing stays identical while extra towers produce a visible speedup.
- **Bonus:** if frost cooldown decreases at Lv2/Lv3, hit-based meter automatically improves tier scaling too — it may remove the need for Phase 3.
- **Boss sanity check:** 5 stacked frost towers on a late boss (res = 0.85, capped penalty 0.5) at 0.22 + 0.08/hit reach 0.31/s → 3.23 s per fill vs. 7.14 s today (~12.9 s expected fill time at 25% roll vs. 28.6 s today, before counting lockouts). Check your wave economy to decide if 5 towers locking down a boss that often is acceptable.

**Architecture rules (avoid duplicate triggers):**

- Add `meterPerHit` to `FROST_RULES` (or `payload.frostbite`), and apply the exact same gate in `applyFrostbite` as in `frost.ts`: `slowActive && fz.frozenFor <= 0 && fz.thawFor <= 0`, multiplied by `1 - Math.min(res, FROST_RULES.meterResistCap)`. Otherwise hits during `thawFor` pre-load the meter and defeat the anti-perma-lock window.
- Don't run the `immuneChance` roll inside `applyFrostbite`. Only add to `fz.meter` there; let `frost.ts` (which already runs after projectile on the same frame) handle the single `fz.meter >= 1` check, RNG roll, reset, and `resistSeq++`.
- **Future-proofing:** Never call `applyFrostbite` per-frame from a beam without a hit-interval guard, or +0.08/frame becomes an instant freeze.
- **Note the interaction with Phase 1:** once an enemy freezes, frost towers split off it — so stacked hit-based meter naturally concentrates on high-HP runners/tanks/bosses while they're moving, and spreads across packs once they lock.

**Tests to add:**

- Two simultaneous frost hits in the same second grow the meter more than one hit by `meterPerHit * meterRes`.
- Frost hits during `thawFor` or `frozenFor` add 0 meter (still refresh frostbite damage/duration).
- Hit pushing meter >= 1 triggers freeze on the same frame via `frost.ts` (no missed frame, no double roll).

### Phase 3 — Per-tier meter speed scaling — ✅ DONE (`×1.0 / ×1.15 / ×1.30`)

- Chose **meter speed scaling** (`meterSpeedTiers: [1.0, 1.15, 1.3]` on `TOWER_DEFS.frost.payload.frostbite`) instead of longer `frozenDuration` (kept fixed at `1.2 s`).
- Scales both passive `meterPerSecond` and hit-based `meterPerHit` in `towerStats()` with max-wins merging on `Freeze.meterPerSecond`. Paired with cooldown upgrades (1.00s → 0.85s → 0.68s): Lv1 `0.30/s (~3.3 s)` → Lv2 `0.38/s (~2.6 s)` → Lv3 `0.50/s (~2.0 s)`.
- Surfaced in Tower float panel (`Freeze` row: `×1.00 → ×1.15`) and `DebugPanel.tsx`.
- Unit test added in `src/sim/sim.test.ts`.

Before breaking the "status effects don't scale with tier" convention, check two things:

- **+0.2 s/level is barely visible:** On a base enemy (fill 3.57 s + thaw 4.0 s), uptime moves from 13.7% (1.2 s) → 15.6% (1.4 s) → 17.4% (1.6 s). At ×3 speed, 0.2 s sim time is ~0.067 s wall-clock (~4 frames at 60 fps).

**Stronger alternatives to compare in the doc before breaking convention:**

- Scale `meterPerSecond` per tier instead (e.g., ×1.0 / ×1.15 / ×1.3) — keeps frozen duration fixed per convention, stays bounded by the 4 s thaw window, and feels much more responsive when upgrading.
- Or if you do scale duration, use a perceptible step (e.g., 1.2 / 1.6 / 2.0 s — still can't perma-lock because `thawDuration = 4.0 s` stays fixed).

**Architecture rules if you implement duration scaling:**

- Add `frozenDuration: number` to `Freeze` (and `payload.frostbite`), scaled in `towerStats()` and merged with `Math.max(cur.frozenDuration, incomingDuration)` in `applyFrostbite` so mixed Lv1 + Lv3 towers follow your existing "max wins" rule.
- Apply the new duration only when a freeze triggers, never by extending an active `frozenFor` (otherwise hitting a frozen enemy would stretch it indefinitely).
- Update Tower float panel, `DebugPanel.tsx`, and `Scaling and Stats.md` §1.4 to record the explicit exception to the convention.

### Phase 4 — immuneChance for burn & slow — ✅ DONE (damped ×0.5, fresh-apply-only, 1.0 s lockout)

- Shipped as locked below: `SOFT_STATUS_RULES` (`immuneDamping: 0.5`,
  `resistLockout: 1.0`) in `src/data/types.ts`; dedicated `StatusResist`
  component + lockout tick system in `src/sim/world.ts` (ghost-component trap
  avoided — lockouts never live in `Status`/`Slow`).
- `src/sim/systems/attack.ts`: shared `applySlowStatus` helper (refresh
  bypasses the roll; fresh → lockout check → damped roll); `applyBurnStatus`
  rolls **per source** with independent `burnLockouts` ("roll per open slot");
  `applyFrostbite` no longer hard-requires an active slow — a resisted slow
  only blocks the movement penalty, while the freeze meter stays gated on
  `slowActive`.
- Render cues: resisted rolls bump `slowResistSeq` / `burnResistSeq` on
  `SnapshotEnemy`; `entitySync.ts` diffs them into distinct spark palettes in
  `shotfx.ts` (slate-blue slow / warm-ash burn), and the freeze cue was
  retinted to bright icy white-cyan (`freezeresist`).
- 5 new Phase 4 tests + 2 updated frost tests in `src/sim/sim.test.ts`
  (damped thresholds, lockout expiry, refresh bypass, per-source burn, hostile
  rng); `Scaling and Stats.md` §1.4 + §2.1 updated.

**Locked choices (all shipped as listed):**
- **Roll only on fresh applications** (not refreshes).
- **Short resist lockout:** `1.0 s` (above Lv3 Frost 0.68 s cd, below Campfire 1.6 s cd).
- **Damped scale:** `×0.5` for burn and slow; full `immuneChance` strictly for hard Freeze (Grunt 0% · Runner 12.5% · Tank 25% · Boss 37.5%).
- **Resisted slow does NOT block Frostbite** — only blocks the movement slow.
- **Campfire burn (`sources[3]`):** roll & lockout **per source** (open slot).
- **Distinct resist spark colors in `shotfx.ts`** (no floating "RESIST" text): Freeze = bright icy white-cyan; Slow = muted pale slate-blue; Burn = smoky warm grey-ash.

This has **three design traps** that will quietly break your game if you wire it up directly like `frost.ts`:

1. **Slow immunity breaks the entire Frostbite + Freeze chain.**
   - `applyFrostbite` requires `Slow.remaining > 0`. On a boss (`immuneChance = 0.75`), if every slow attempt rolls:
     - First slow takes an average of 4 hits (~4 s) just to land.
     - Once slow lands (1.5 s duration), the next hit at 1.0 s fails 75% of the time → slow drops right after 1.5 s, pausing the freeze meter and blocking frostbite refresh.
     - Then, even if you nurse the meter to 100%, you still face a second 25% freeze roll.
   - Fix by picking one explicit rule:
     - **(Recommended)** Roll only on fresh applications, not refreshes. Once Slow or burn is active, hits refresh it freely without re-rolling. You have to punch through resistance once, then maintain uptime.
     - And/or split or damp the immunity values: 0.25 / 0.50 / 0.75 was never playtested as a multiplier on burn and slow and hard freeze simultaneously. Remember tanks already take 50% less slow/burn via `statusResistance` — stacking binary 50% `immuneChance` on top creates a double penalty that favors pure physical (Cannon) massively. Consider separate multipliers (e.g., `slowBurnImmuneScale = 0.5`, full `immuneChance` only on hard freeze).
2. **Per-hit rolling collapses against fast fire rates / stacked towers.**
   - Three towers hitting inside 1 s turn 75% immune into 0.75^3 = 42% immune per second — plus spammy resist sparks every second.
   - Decision: Add a short resist lockout per status (e.g., 0.8–1.0 s) mirroring `FROST_RULES.resistLockout`, OR accept that stacked towers brute-force soft statuses faster.
3. **Ghost-component trap (don't store lockouts inside `Status` or `Slow`!).**
   - In `frost.ts`, keeping `Freeze` alive during `thawFor > 0` works because every reader checks `fz.frozenFor > 0` / `fz.damagePerSecond > 0`.
   - For `Status` and `Slow`, keeping the component alive after expiry just to hold a `resistFor` timer risks breaking any `e.has(Status)` / `e.has(Slow)` checks (and entitySync icons/auras).
   - Cleaner placement: Put `burnResistUntil`/`burnLockout` and `slowLockout` (plus `resistSeq` / `lastResistKind`, or keep separate `slowResistSeq` / `burnResistSeq` on `SnapshotEnemy`) either on a dedicated tiny `StatusResist` component or directly on `Enemy`. And extract a shared `applySlow(c, target, factor, duration)` helper in `attack.ts` so `applyHit` and `projectile.ts` can't drift.

**Decision list (all resolved — shipped as listed above):**

- Fresh-apply-only vs. every-hit roll?
- Resist lockout duration for burn/slow (yes/no, and value)?
- Separate/scaled immunity for soft statuses vs. full `immuneChance`?
- Does a resisted slow still block Frostbite (literal rule) or only block the slow speed penalty?
- For campfire burn (`sources[3]`): roll per source, or per fresh burn on the enemy?
- Spark feedback in `shotfx.ts`: distinct color for burn resist (amber/orange) vs. slow resist (ice), plus existing freeze resist cue.

**Balance & regression checks:**

- Waves 1–8 (before `statusResistance` ramps): campfire ember loses 25% of fresh ignites on runners and 50% on tanks if full `immuneChance` applies — re-check early leak rates and Cannon vs. Campfire vs. Frost effective DPS curves.
- Existing campfire and slow unit tests will need seeded RNG or `immuneChance = 0` fixtures so they stay deterministic.
- Add tests mirroring your Frost test 6: deterministic resisted slow (no Slow, lockout active, `resistSeq` bumps, verify your chosen frostbite rule), deterministic resisted burn, and refresh-bypasses-roll (if chosen).
- Update `Scaling and Stats.md` §2.1 from "(freeze trigger only)" once landed.

### What to watch during the playtest gate (between Phase 1 and Phases 2–3)

Track these four signals so you only implement what the game actually needs:

- Does a single frost tower waste shots on frozen enemies near a leak? → Solved by Phase 1.
- Do you avoid building a 2nd frost tower covering the same choke because "one already keeps slow up"? → Pull Phase 2 (hit-based meter).
- Do you leave frost towers at Lv1 all game because Lv2/Lv3 DPS feels irrelevant next to Cannon? → Pull Phase 3 (prefer scaling `meterPerSecond` or a bigger duration step over +0.2 s).
- Does Campfire + Frost dominate Runners/Tanks/Bosses so hard that Cannon feels pointless? → Pull Phase 4 (`immuneChance` for burn/slow, starting with damped values and fresh-apply-only rolls).