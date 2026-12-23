# Stats Overview — Towers, Enemies, Buildings & NPC Garrisons

Generated from the live definitions in `src/data/types.ts` and the scaling
formulas in `src/sim/world.ts` (`towerStats`, `buildingStats`, `npcStats`),
`src/sim/systems/waveSpawner.ts` (`spawnEnemy`) and `src/sim/context.ts`
(`startWave`, `waveClearBonus`).

> **Live in-game version:** press **F10** in dev builds to open the
> `DebugPanel` (`src/ui/DebugPanel.tsx`) — same tables computed live from the
> defs, with a wave slider. DEV-only (`import.meta.env.DEV`), never in prod.
> The shared curves live in `src/data/scaling.ts`.

---

## 1. Towers

All towers share: **crit 3% chance, ×1.1 crit multiplier** (stackable with
crit items, see §1.5). Selling refunds **100% between waves / 70% during a wave**.

### Scaling model
Towers use **cumulative multipliers**: every upgrade multiplies the *current*
stat (`range *= rangeMult`, `cooldown *= cooldownMult`, `damage *= damageMult`).
Lv1 = tier 0 (base), Lv2 = base × tier-1 upgrade, Lv3 = base × both upgrades.
Splash radius, projectile speed and status effects (slow factor/duration) are
**fixed** and do not scale with level.

### 1.1 Cannon (`cannon`)
- Cost **50** · Targeting: `first` · Payload: projectile, speed 24, splash radius 0.8
- Base: range 2.5 · cooldown 1.2s · damage 12

| Level | Upgrade cost | Range | Cooldown | Damage | DPS | Total invested |
|---|---|---|---|---|---|---|
| Lv1 | — | 2.50 | 1.20s | 12.00 | 10.00 | 50 |
| Lv2 | 75 | 2.88 | 1.08s | 16.80 | 15.56 | 125 |
| Lv3 | 150 | 3.45 | 0.92s | 26.88 | 29.28 | 275 |

Upgrade curve: range ×1.15 → ×1.20 · cooldown ×0.90 → ×0.85 · damage ×1.40 → ×1.60

### 1.2 Sniper (`sniper`)
- Cost **90** · Targeting: `strongest` · Payload: projectile, speed 40, no splash
- Base: range 4.5 · cooldown 2.2s · damage 40

| Level | Upgrade cost | Range | Cooldown | Damage | DPS | Total invested |
|---|---|---|---|---|---|---|
| Lv1 | — | 4.50 | 2.20s | 40.00 | 18.18 | 90 |
| Lv2 | 120 | 5.40 | 2.02s | 60.00 | 29.64 | 210 |
| Lv3 | 260 | 6.75 | 1.82s | 108.00 | 59.29 | 470 |

Upgrade curve: range ×1.20 → ×1.25 · cooldown ×0.92 → ×0.90 · damage ×1.50 → ×1.80

### 1.3 Bomber (`splash`)
- Cost **80** · Targeting: `closest` · Payload: AoE, radius **1.6 (fixed)**, speed 18
- Base: range 2.8 · cooldown 1.8s · damage 8

| Level | Upgrade cost | Range | Cooldown | Damage | DPS | Total invested |
|---|---|---|---|---|---|---|
| Lv1 | — | 2.80 | 1.80s | 8.00 | 4.44 | 80 |
| Lv2 | 100 | 3.08 | 1.62s | 10.40 | 6.42 | 180 |
| Lv3 | 200 | 3.54 | 1.43s | 16.64 | 11.67 | 380 |

Upgrade curve: range ×1.10 → ×1.15 · cooldown ×0.90 → ×0.88 · damage ×1.30 → ×1.60

### 1.4 Frost (`frost`)
- Cost **70** · Targeting: `closest` · Payload: projectile, speed 28, **slow: ×0.5 speed for 1.5s (fixed)**, **Frostbite DoT: 1.2 frost dps for 2.5s** (refreshed on hit; scales with tier `damageMultiplier`: 1.2 / 1.44 / 2.016)
- Base: range 2.2 · cooldown 1.0s · damage 3

| Level | Upgrade cost | Range | Cooldown | Damage | DPS | Total invested |
|---|---|---|---|---|---|---|
| Lv1 | — | 2.20 | 1.00s | 3.00 | 3.00 | 70 |
| Lv2 | 90 | 2.42 | 0.85s | 3.60 | 4.24 | 160 |
| Lv3 | 180 | 2.78 | 0.68s | 5.04 | 7.41 | 340 |

Upgrade curve: range ×1.10 → ×1.15 · cooldown ×0.85 → ×0.80 · damage ×1.20 → ×1.40
DPS column is direct damage only; with Frostbite at ~100 % uptime on a single
target, sustained output is ≈ 4.2 / 5.7 / 9.4 (Lv1–3). Frost stays the
*control* tower — the freeze is the payoff, not the damage.

**Freeze (Frostbite DoT + Freeze rework, FrostPlan v2 + Phases 1–4):** while
Frostbite ticks on a *slowed* enemy, a freeze meter fills from a hit-dominant
split of **0.12/s passive + 0.18/hit** (1× Lv1 Frost ≈ 0.30/s → ~3.3 s; 2× Lv1
overlapping ≈ 0.48/s → ~2.1 s). Meter speed scales per tier (**×1.00 / ×1.15 /
×1.30**) on both passive and hit-based gain — paired with cooldown upgrades
(1.00s → 0.85s → 0.68s), solo fill rate ramps **0.30/s (~3.3 s) → 0.38/s
(~2.6 s) → 0.50/s (~2.0 s)**. Frost towers also deprioritize frozen targets
(`frozenFor > 0`, keeping thawing at normal priority) and fall back to them if
none are unfrozen. At 100 % a roll against the enemy's `immuneChance`
(freeze trigger only, v1) lands a **FROZEN** hard stop for 1.2 s (fixed —
statuses don't scale with tier), followed by a 4 s thaw window that pauses
meter growth (no perma-lock). A failed roll resets the meter and applies a
1.5 s resist lockout (same pause) + a visible ICE spark cue. The meter
pauses while the slow lapses and hard-resets when Frostbite expires.

**Phase 4 (soft-status resists):** burn and slow now also roll — **fresh
applies only** (refreshes of an active status never re-roll) — against the
*damped* `immuneChance × 0.5` (`SOFT_STATUS_RULES.immuneDamping`; Grunt 0 % ·
Runner 12.5 % · Tank 25 % · Boss 37.5 %). Full `immuneChance` stays reserved
for the hard freeze trigger. A failed roll locks that status path for 1.0 s
(`resistLockout` — above Lv3 Frost's 0.68 s cd, below Campfire's 1.6 s cd, so
stacked towers can't flicker) and shows a distinct spark cue (slate-blue slow /
warm-ash burn); campfire burn rolls **per source** — each open slot locks out
independently. A resisted slow only removes the movement penalty — frostbite
still lands — but the freeze meter stays gated on an active slow.

Note: slow strength is mitigated by enemy `statusResistance` — slow amount =
`factor × (1 − resistance)`, then speed ×= `max(0.1, 1 − amount)` (10 %
floor; Tank res 0.5 → 0.75× speed). Frostbite dps is mitigated at tick time
by the full `statusResistance`; the meter-rate penalty is **capped at 50 %**
(`FROST_RULES.meterResistCap`) so late bosses stay rare-freezable. Burn is
not affected by resistance. Burn + slow + frostbite coexist (separate
`Status` / `Slow` / `Freeze` slots).

### 1.5 Crit items (rev9)
| Item | Effect | Cap |
|---|---|---|
| Crit Chip (`critChip`) | +10 percentage points crit chance | 100% chance |
| Crit Core (`critCore`) | +0.1 crit multiplier | +100% boost, +1.0 absolute cap → tower max **×2.1** (base ×1.1; "×2.0 → ×3.0" only describes a hypothetical ×2.0-base tower — see Final Plan §1.5 note) |

---

## 2. Enemies

### 2.1 Base stats (`ENEMY_DEFS`)

| Stat | Grunt | Runner | Tank | Boss |
|---|---|---|---|---|
| Reward (base) | 5 | 7 | 18 | 60 |
| Health (base) | 20 | 12 | 90 | 600 |
| Speed (tiles/s, base) | 2.2 | 4.2 | 1.4 | 1.2 |
| Damage to beacon | 1 | 1 | 3 | 10 |
| Status resistance (base) | 0 | 0 | 0.5 | 0 |
| Crit chance / boost | 5% / ×2.0 | 10% / ×2.0 | 0 / ×2.0 | 25% / ×2.5 |
| Route odds short/mid/long | 25/50/25 | 5/10/85 | 5/70/25 | 3/91/6 |
| Melee dmg / cooldown (vs blocker NPC) | 6 / 1.0s | 4 / 1.0s | 12 / 1.0s | 25 / 1.0s |
| Immunity chance (freeze: full · burn/slow: ×0.5 damped, fresh-apply only) | 0 | 25% | 50% | 75% |
| Gold-multi chance | 5% | 10% | 15% | 100% |
| Elite chance | 3% | 5% | 10% | 50% |
| Item drop: shield / dmg / atkspd / gold | 0 / 2% / 2% / 3% | 2% / 5% / 5% / 8% | 10% / 10% / 5% / 15% | 50% / 50% / 25% / 100% |

> **Not wired yet (TBD in defs):** `chanceElite`, `chanceGoldMulti` and all
> `probItem*` fields exist in the data but are not used by the sim yet.
> Beacon damage and melee damage/cooldown are **fixed** — they do not scale
> with waves.

### 2.2 Wave scaling curves (`spawnEnemy`)

| Stat | Formula | Notes |
|---|---|---|
| **HP** | `1 + (w−1)·0.16 + max(0, w−6)^1.6 · 0.12` | linear +16%/wave; super-linear kick (exponent 1.6) from wave 7 on |
| **Speed** | `(1 + min(0.45, (w−1)·0.018)) · 0.5` | +1.8%/wave, **capped at +45% (wave 26+)**; global −50% walk-speed debuff applied to everything |
| **Reward** | `max(1, round(base · (1+(w−1)·0.04) / (1+(w−1)·0.02)))` | +4%/wave tapering against +2%/wave; asymptotes to **2× base** |
| **Status resistance** | `min(0.85, base + max(0, w−8)·0.015)` | +1.5%/wave from wave 9; caps at 0.85 (Tank w32, others w65) |

HP per wave (rounded):

| Wave | hpMult | Grunt | Runner | Tank | Boss |
|---|---|---|---|---|---|
| 1 | 1.00 | 20 | 12 | 90 | 600 |
| 2 | 1.16 | 23 | 14 | 104 | 696 |
| 3 | 1.32 | 26 | 16 | 119 | 792 |
| 4 | 1.48 | 30 | 18 | 133 | 888 |
| 5 | 1.64 | 33 | 20 | 148 | 984 |
| 6 | 1.80 | 36 | 22 | 162 | 1080 |
| 8 | 2.48 | 50 | 30 | 224 | 1490 |
| 10 | 3.54 | 71 | 43 | 319 | 2126 |
| 12 | 4.87 | 97 | 58 | 438 | 2922 |
| 15 | 7.28 | 146 | 87 | 655 | 4366 |
| 20 | 12.22 | 244 | 147 | 1100 | 7335 |
| 25 | 18.18 | 364 | 218 | 1636 | 10909 |
| 30 | 25.03 | 501 | 300 | 2252 | 15016 |

Effective speed per wave (tiles/s, incl. the global ×0.5):

| Wave | speedMult | Grunt | Runner | Tank | Boss |
|---|---|---|---|---|---|
| 1 | 1.00 | 1.10 | 2.10 | 0.70 | 0.60 |
| 5 | 1.07 | 1.18 | 2.25 | 0.75 | 0.64 |
| 10 | 1.16 | 1.28 | 2.44 | 0.81 | 0.70 |
| 15 | 1.25 | 1.38 | 2.63 | 0.88 | 0.75 |
| 20 | 1.34 | 1.48 | 2.82 | 0.94 | 0.81 |
| 26+ | 1.45 (cap) | 1.60 | 3.05 | 1.02 | 0.87 |

Reward per wave:

| Wave | Grunt | Runner | Tank | Boss |
|---|---|---|---|---|
| 1 | 5 | 7 | 18 | 60 |
| 5 | 5 | 8 | 19 | 64 |
| 10 | 6 | 8 | 21 | 69 |
| 15 | 6 | 9 | 22 | 73 |
| 20 | 6 | 9 | 23 | 77 |
| 30 | 7 | 10 | 25 | 82 |

Status resistance per wave (slow mitigation; 0 = full slow effect):

| Wave | Grunt/Runner/Boss | Tank |
|---|---|---|
| ≤8 | 0 | 0.50 |
| 10 | 0.03 | 0.53 |
| 15 | 0.11 | 0.61 |
| 20 | 0.18 | 0.68 |
| 25 | 0.26 | 0.76 |
| 30 | 0.33 | 0.83 |
| cap | 0.85 (w65+) | 0.85 (w32+) |

---

## 3. Wave composition & economy (`startWave`, `waveClearBonus`)

Base wave = map `startWave`: **8 grunts (0.8s spacing) + 4 runners (0.5s spacing)**.
Per wave:

| Rule | Formula |
|---|---|
| Count scaling (grunts/runners) | `count × (1 + (w−1)·0.18)` |
| Density (spacing divisor) | `spacing ÷ (1 + (w−1)·0.04)`, floors: grunt/runner 0.25s, tank 0.9s, boss 2.0s |
| Runner rush (every 4th wave, w≥4) | `round(5 + w·0.8)` runners |
| Tanks (w≥2) | `floor(w · 0.5)`, heavy waves (w≥5, w%5=0): `floor(w · 0.8)` |
| Bosses (w≥6) | `1 + floor((w−6)/4)` |
| Wave-clear bonus | `round(30 + 12w)`; past wave 5 add `3·(w−5)^1.3` |

| Wave | Grunts | Runners | Rush | Tanks | Bosses | Grunt spacing | Tank spacing | Boss spacing | Clear bonus |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 8 | 4 | – | – | – | 0.80 | 2.20 | 5.00 | 42 |
| 2 | 9 | 5 | – | 1 | – | 0.77 | 2.12 | 4.81 | 54 |
| 4 | 12 | 6 | 8 | 2 | – | 0.71 | 1.96 | 4.46 | 78 |
| 5 | 14 | 7 | – | 4 | – | 0.69 | 1.90 | 4.31 | 90 |
| 6 | 15 | 8 | – | 3 | 1 | 0.67 | 1.83 | 4.17 | 105 |
| 8 | 18 | 9 | 11 | 4 | 1 | 0.63 | 1.72 | 3.91 | 139 |
| 10 | 21 | 10 | – | 8 | 2 | 0.59 | 1.62 | 3.68 | 174 |
| 12 | 24 | 12 | 15 | 6 | 2 | 0.56 | 1.53 | 3.47 | 212 |
| 15 | 28 | 14 | – | 12 | 3 | 0.51 | 1.41 | 3.21 | 270 |
| 20 | 35 | 18 | 21 | 16 | 4 | 0.45 | 1.25 | 2.84 | 371 |
| 25 | 43 | 21 | – | 20 | 5 | 0.41 | 1.12 | 2.55 | 477 |
| 30 | 50 | 25 | – | 24 | 7 | 0.37 | 1.02 | 2.31 | 587 |

---

## 4. Buildings & NPC garrisons

### Scaling model (differs from towers!)
Building/NPC stats use **direct tier lookup, NOT cumulative**: the tier entry
`upgradeTiers[tier−1]` gives the *absolute* multiplier for that level
(Lv3 Guard = ×1.8 HP, not ×1.4×1.8). Garrison sizes and engage limits are
explicit per-tier arrays. NPC crit (3% / ×1.1) never scales. Upgrading
full-heals all living garrison NPCs and re-spawns missing slots instantly.
Sell refund: 100% between waves / 70% in wave.

### 4.1 Guard Post (`guard`) — blocker, needs adjacent path tile
- Cost **60** · Garrison NPC: **Guard** (hp 80, dmg 4, cooldown 1.0s, range 0.6, melee blocker)

| Level | Upgrade cost | HP | Damage | DPS | Garrison | Max engaged | Total invested |
|---|---|---|---|---|---|---|---|
| Lv1 | — | 80 | 4.00 | 4.00 | 1 | 1 | 60 |
| Lv2 | 55 | 112 (×1.4) | 5.40 (×1.35) | 5.40 | 1 | 1 | 115 |
| Lv3 | 110 | 144 (×1.8) | 6.80 (×1.7) | 6.80 | **2** | **2** | 225 |

Lv3 total garrison DPS: 13.6 (both guards can engage simultaneously).

### 4.2 Outpost (`outpost`) — attacker roammers, no path requirement
- Cost **110** · Garrison NPC: **Raider** (hp 45, dmg 7, cooldown 0.8s, range 0.9, leash 2.2 tiles, move speed 2.8)

| Level | Upgrade cost | HP | Damage | DPS (each) | Garrison | Total DPS | Total invested |
|---|---|---|---|---|---|---|---|
| Lv1 | — | 45 | 7.00 | 8.75 | 2 | 17.50 | 110 |
| Lv2 | 90 | 65.25 (×1.45) | 9.80 (×1.4) | 12.25 | 2 | 24.50 | 200 |
| Lv3 | 180 | 85.5 (×1.9) | 12.25 (×1.75) | 15.31 | **3** | 45.94 | 380 |

### 4.3 Campfire (`campfire`) — ranged throwers + warmth aura
- Cost **90** · Garrison NPC: **Fire Thrower** (hp 55, dmg 6, cooldown 1.6s, projectile speed 6.5, throw windup 0.15s)
- Burn on hit: base 2 dmg/s for 3s — **DPS scales with the building's damage multiplier**, duration fixed. Burn stacks per source.

| Level | Upgrade cost | HP | Damage | DPS (each) | Range (= warmth aura) | Garrison | Burn DPS | Warmth | Total invested |
|---|---|---|---|---|---|---|---|---|---|
| Lv1 | — | 55 | 6.00 | 3.75 | 1.5 | 1 | 2.0 | – | 90 |
| Lv2 | 75 | 77 (×1.4) | 8.40 (×1.4) | 5.25 | 2.2 | 2 | 2.8 | heal 3%/s | 165 |
| Lv3 | 150 | 99 (×1.8) | 10.50 (×1.75) | 6.56 | 3.0 | **3** | 3.5 | heal 4%/s + revive after 5s @ 60% HP | 315 |

Warmth aura heals **all** garrison NPCs of the campfire (own throwers, guards,
outposts) within the radius; revived NPCs come back at 60% max HP.

---

## 5. Scaling-curve summary (breakpoints)

| Curve | Behavior | Key breakpoints |
|---|---|---|
| Tower range/dmg/cd | cumulative per upgrade | Lv2 → Lv3 multipliers usually stronger than Lv1 → Lv2 |
| Enemy HP | linear → super-linear | kick from wave 7 (`(w−6)^1.6·0.12`); ×2.48 @ w8, ×3.54 @ w10, ×12.2 @ w20 |
| Enemy speed | linear, capped | +1.8%/wave, cap +45% at wave 26 |
| Enemy reward | tapering linear | asymptote 2× base; ≈ +23% @ w10, +41% @ w20 vs base |
| Status resistance | linear after grace | +1.5%/wave from w9, cap 0.85 (Tank w32, others w65) |
| Wave count | linear | +18%/wave; spacing −4%/wave with floors |
| Tanks | step | 0.5/wave, 0.8/wave on heavy waves (every 5th) |
| Bosses | step | 1 @ w6, +1 every 4 waves |
| Clear bonus | linear + kicker | `30+12w`, kicker `3(w−5)^1.3` past w5 |
| Building HP/dmg | direct tier lookup | **not** cumulative (unlike towers) |



######################################################

# Final Plan — Scaling & Stats Adjustments

Merges the **initial suggestion** (5 blocks at the bottom of `Scaling and Stats.md`)
with the **critical review** (verdicts, math corrections, design blind spots),
plus **code-verified facts** checked against the live repo:

| Check | Result |
|---|---|
| Slow formula (§1.4 "inverted?") | **Code is correct, doc wording is confusing.** `attack.ts:113` / `projectile.ts:139` compute slow *amount* = `factor × (1 − resistance)`; `movement.ts:68` then applies `speed ×= max(0.1, 1 − amount)`. Grunt (res 0) → 0.5× speed; Tank (res 0.5) → 0.75× speed. Resistant enemies resist the slow correctly; 10% speed floor exists. No code change, doc fix only. |
| Crit cap (§1.5 "×2.0 → ×3.0"?) | **Tower max is ×2.1, not ×3.0.** Base is 3% / ×1.1 (`types.ts`), and `applyCritItem` (`build.ts:155`) caps the *bonus* at +1.0 absolute. The "×2.0 → ×3.0" line describes the generic mechanism, not the actual towers. Doc §1.5 is wrong for towers. |
| Enemy melee crits | **Not wired.** `registerBlockerCombat` Phase 3 (`buildings.ts:459`) calls `applyHit(..., meleeDamage, null, false, ctx)` — no crit roll. `types.ts:84` confirms "wired later". So "Boss crits one-shot garrisons" is **not a live problem** — the nerf is a data-only pre-fix. |
| Wave formulas | Live in `src/data/scaling.ts`: `wavePlan` (rush `w%4===0`, heavy `w%5===0`, boss `w≥6: 1+floor((w−6)/4)`), `enemyWaveHpMult` (`1 + (w−1)·0.16 + max(0,w−6)^1.6·0.12`). Wave 20 collision confirmed. |

---

## Guiding principles (how the review changed the approach)

1. **Towers persist across waves.** Comparing single-wave HP (294×) against
   single-wave gold (14.6×) is the review's biggest catch: by wave 20 the player
   has ~12,300g cumulative ≈ ~1,440 DPS at 0.12 DPS/g — enough to clear 61k HP
   in ~42.5s *before* AoE, slows, burn, crits. **No HP halving.**
2. **Raw DPS/g ignores range-area and slot value.** Lv1 *should* win on raw
   DPS/g (Cannon area ×1.90, Sniper ×2.25 by Lv3); upgrading compresses DPS +
   uptime into scarce tiles. Marginal DPS/g already improves Lv2→Lv3
   (Cannon 0.074→0.091, Sniper 0.096→0.114). Don't flatten this curve.
3. **Don't stack six buffs at once.** Clean no-regret pass → wire content →
   playtest → *then* touch curves with real clear-time data.
4. **Respect existing conventions.** Fixed splash radii; Frost slow stays ×0.5
   (the Frostbite DoT + Freeze rework owns Frost's upgrade payoff).

---

## Phase 0 — Doc consistency fixes (no gameplay change)

- **§1.4 slow wording:** state the two-step math (slow amount → `1 − amount`
  speed multiplier, 10% floor). Tank = 0.75× speed, not "slower than Grunts".
- **§1.5 critCore cap:** correct to "bonus +1.0 absolute → tower max ×2.1"
  (×3.0 only applies to a hypothetical ×2.0-base tower).
- **Note that enemy `critChance`/`critBoost` are currently unused** (melee
  crits unwired), so §2.1's crit rows are future-facing data.

## Phase 1 — No-regret pass (ship together, low risk)

| # | Change | Where | Detail |
|---|---|---|---|
| 1 | **Wave 20 rush/heavy collision fix** | `wavePlan`, `scaling.ts:82` | Rush condition `w % 4 === 0` → `w % 4 === 0 && w % 5 !== 0`. Also fixes w = 40, 60, … |
| 2 | **First Boss W6 → W7** | `wavePlan`, `scaling.ts:104–107` | Gate `w ≥ 7`, count `1 + floor((w − 7) / 4)`. Breather wave after Wave 5's tank check. **Side effect:** Wave 10 now has **1** boss, not 2 (the review caught that the initial suggestion's Wave-10 HP figure still counted 2). |
| 3 | **Tower base crit 3%/×1.1 → 5%/×1.5** | `types.ts` (4 tower defs) | Makes crits readable from Wave 1 (12 × 1.5 = 18 pops). Consequence: critCore max becomes **×2.5** (cap is +1.0 absolute) — see open question Q7. |
| 4 | **Enemy crit data pre-fix** | `types.ts` ENEMY_DEFS | Boss 25%/×2.5 → **15%/×1.75**; Runner ×2.0 → ×1.5. Data-only until melee crits are wired; prevents future one-shots on Lv1 Raider (45 HP) / Fire Thrower (55 HP). Note: two Boss crits (125) still leave a Lv3 Guard (144) alive at 19 HP — three-shot, fine. |
| 5 | **Lv1 Campfire warmth heal** | `buildingStats` / campfire tiers | Add 1.5%/s at Lv1 so the core synergy is visible immediately. This is onboarding, not a power buff — Campfire is already strong at Lv2–3 (0.098 DPS/g at Lv2; Lv3 ≈ 30 DPS + 4%/s heal + revives). **Verify radius 1.5 actually reaches adjacent blocker tiles before shipping** (Q8). |
| 6 | **Cannon vs Bomber identity** | tower defs / splash config | Shrink Cannon splash **0.8 → 0.45** or remove it; optionally bump Bomber base dmg 8 → 10. Rationale: Bomber's 3.2-tile blast already clips 4–5 grunts at Wave-1 spacing (0.88 tiles); Cannon's built-in splash is what eats Bomber's lunch. **Do NOT** scale Bomber radius (breaks fixed-radius convention). |

## Phase 2 — Wire unused modifiers (content, no formula changes)

- **`chanceGoldMulti`** (+50% gold + golden tint) — natural late-game gold
  scaling for Waves 10–20 without touching wave formulas.
- **Boss item drops** (`probItem*` 50/50/25/100%) — guaranteed drops.
- **`immuneChance` wiring** — ✅ shipped (FrostPlan v2 Phase 4): full
  `immuneChance` on the freeze trigger only; burn/slow roll against the damped
  `×0.5` scale, fresh-apply-only with a 1.0 s lockout — the intended soft-status
  penalty, no double-dip with `statusResistance` beyond that.
- Combined effect: ~15–25% extra late-game gold/items.

## Phase 3 — Playtest gate (Waves 10–20)

Only after Phases 1–2 ship **and** the Frost rework (Frostbite DoT 1.2 DPS
scaling with damageMultiplier + Freeze meter 1.2s hard stop) is in. Collect:
end-of-wave clear times, gold surplus/deficit, leaks/deaths per wave.
Tuning requires four numbers currently missing from the doc: **starting gold,
beacon max HP, typical path length, buildable slot count** (+ intended victory
wave) — see Q1–Q4.

## Phase 4 — Data-driven curve tuning (only if playtest shows a real wall)

- **HP exponent:** 1.6 → **1.45 or 1.4** — *not* the initial suggestion's
  1.35 + coefficient drop to 0.08, and *not* a 50% cut (that premise was
  flawed, see principle 1). Delay kick w−6 → w−8 only if data shows Waves 7–9
  are already the problem.
- **Lv3 damage bumps** (Cannon 1.60→1.85, Sniper 1.80→2.05, Bomber 1.60→1.90):
  tune cautiously, only if slot-constrained Lv3 *still* loses to Lv1 spam
  after Phases 1–3 (principle 2).
- **Guard/Raider Lv3 HP buffs** (×1.8→×2.2, ×1.9→×2.3): **hold.** Review:
  widening Lv3 widens the awkward Lv2 Guard gap (115g, still 1 blocker)
  instead of smoothing it. Reconsider only if melee frontlines die in
  Waves 15–20 during playtest.

## Dropped / on hold (from the initial suggestion)

| Dropped item | Why |
|---|---|
| Halve Wave 20 HP (12.22× → 6.14×) | Flawed premise (persistent towers). Soften later with data, never halve blind. |
| Frost slow ×0.50→×0.35 + Lv3 splash 0.9 | Clashes with Frostbite DoT + Freeze rework; turns one 340g tower into an AoE root machine that invalidates Bomber. Slow stays ×0.5. |
| Bomber splash radius scaling (1.6→1.85→2.1) | Breaks fixed-radius convention; Cannon splash shrink fixes the role overlap instead. |
| Wave 20 scripted Mega-Boss climax | Optional alternative to the simple rush-skip — decision pending (Q5). |

## Corrected reference numbers (replace initial suggestion §5 where wrong)

- **Wave 7** (with W7-first-Boss): ~2,443–2,481 HP, ~406–413g — *not* ~2,150 / ~445.
- **Wave 10** (1 boss after the shift): ~4,750 HP — *not* 6,340 (which still counted 2 bosses).
- **Wave 20 gold:** 1,608g with the 21 rush runners — the initial §5's ~1,420g silently subtracted them (21 × 9 = 189g) while keeping their HP.
- **Boss crit vs Lv3 Guard:** three crits to kill (125 < 144), not two — but still one-shots Lv1 Raider/Thrower, so the data pre-fix stands.

---

## Open questions

**Missing data (needed before Phase 4 tuning):**
1. Starting gold? (needed for Wave 1–5 economy feel)
2. Beacon max HP? (needed to grade "Boss leak = 10 dmg" severity)
3. Typical map path length + buildable slot count? (needed for DPS-coverage math)
4. Intended victory wave — and is Wave 30+ meant to be endless, or is there a cap?

**Design decisions:**
5. Wave 20 treatment: simple rush-skip (Phase 1 #1) vs scripted Mega-Boss climax (2.5× HP + 2 regular bosses)?
6. Cannon splash: shrink to 0.45 or remove entirely? Bomber dmg 8→10 now or defer?
7. Base crit ×1.5: does the critCore cap stay "+1.0 absolute" (→ ×2.5 max) or become relative? Do NPC garrison crits (3%/×1.1, "same starts as towers" per `types.ts:171`) move to 5%/×1.5 too?
8. Lv1 Campfire: does warmth radius 1.5 actually reach adjacent Guard/Outpost tiles? Heal curve 1.5→3→4.5%/s or 1.5→3→4%/s?
9. Guard Post Lv2 awkwardness (115g for still 1 blocker): cost/HP tweak, or accept as an upgrade-tease tier?

**Sequencing / dependencies:**
10. When do enemy melee crits get wired? The Boss crit nerf (Phase 1 #4) is inert until then — does wiring ride along with Phase 2's modifier work?
11. Frost rework timeline: is Frostbite DoT + Freeze already scheduled? Phase 2's `immuneChance` wiring and Phase 3's playtest gate both depend on it.
12. After the rush-skip fix, w = 40/60/… still get heavy tanks + bosses with no rush — confirm that's the intended pacing, or do multiples of 20 need their own treatment?