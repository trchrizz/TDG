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
- Cost **70** · Targeting: `closest` · Payload: projectile, speed 28, **slow: ×0.5 speed for 1.5s (fixed)**
- Base: range 2.2 · cooldown 1.0s · damage 3

| Level | Upgrade cost | Range | Cooldown | Damage | DPS | Total invested |
|---|---|---|---|---|---|---|
| Lv1 | — | 2.20 | 1.00s | 3.00 | 3.00 | 70 |
| Lv2 | 90 | 2.42 | 0.85s | 3.60 | 4.24 | 160 |
| Lv3 | 180 | 2.78 | 0.68s | 5.04 | 7.41 | 340 |

Upgrade curve: range ×1.10 → ×1.15 · cooldown ×0.85 → ×0.80 · damage ×1.20 → ×1.40
Note: slow strength is mitigated by enemy `statusResistance` (effective slow =
`factor × (1 − resistance)`); burn is not affected by resistance.

### 1.5 Crit items (rev9)
| Item | Effect | Cap |
|---|---|---|
| Crit Chip (`critChip`) | +10 percentage points crit chance | 100% chance |
| Crit Core (`critCore`) | +0.1 crit multiplier | +100% boost (×2.0 base → ×3.0 max) |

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
| Immunity chance (slow/burn) | 0 | 25% | 50% | 75% |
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

Suggestions:
Your numbers are already very clean for Waves 1–8, but running the math through Wave 20 reveals five structural bottlenecks—most notably a steep HP-vs-gold divergence after Wave 10 and upgrade curves where spamming Lv1 towers beats upgrading to Lv3.1. Fix the Wave 10–20 HP Wall & Lv3 Upgrade EfficiencyBetween Wave 1 and Wave 20, total wave HP increases by 294× (208 HP $\to$ 61,213 HP), while wave gold income increases by only 14.6× (110g $\to$ 1,608g). At the same time, upgrading towers reduces DPS per gold invested:TowerLv1 DPS/gLv2 DPS/gLv3 DPS/gIssueCannon0.200 (10.0 / 50g)0.124 (15.6 / 125g)0.106 (29.3 / 275g)3× Lv1 Cannons (150g) deal 30 DPS vs. 1× Lv3 (275g) at 29.3 DPSSniper0.202 (18.2 / 90g)0.141 (29.6 / 210g)0.126 (59.3 / 470g)Upgrading costs 5.2× base gold for only 3.26× DPSBomber0.056 (4.44 / 80g)0.036 (6.42 / 180g)0.031 (11.67 / 380g)Needs 4+ tightly clumped targets per shot just to match CannonFrost0.043 (3.00 / 70g)0.027 (4.24 / 160g)0.022 (7.41 / 340g)Slow (×0.5, 1.5s) does not scale at all with levelSoften the super-linear HP kicker (spawnEnemy): Delay the kick from Wave 7 to Wave 9 and lower the exponent from 1.6 to 1.35:1 + (w - 1) * 0.15 + Math.max(0, w - 8) ** 1.35 * 0.08Wave 10 hpMult: 3.54 $\to$ 2.55 (Boss: 1,532 HP instead of 2,126)Wave 15 hpMult: 7.28 $\to$ 4.21 (Boss: 2,524 HP instead of 4,366)Wave 20 hpMult: 12.22 $\to$ 6.14 (Boss: 3,685 HP instead of 7,335, while Endless Wave 30 still hits 10.54×)Reward tall upgrades (Lv3): Bump Lv3 damage multipliers (Cannon 1.60 $\to$ 1.85, Sniper 1.80 $\to$ 2.05, Bomber 1.60 $\to$ 1.90) so slot-constrained Lv3 towers compete with Lv1 spam.Give Frost & Bomber upgrade utility: Scale Frost's slow factor by tier (×0.50 $\to$ ×0.42 $\to$ ×0.35, or add a 0.9 splash radius at Lv3), and increase Bomber's base damage from 8 $\to$ 10 (or scale splash radius 1.6 $\to$ 1.85 $\to$ 2.1).2. Smooth the Wave 6 Boss & Wave 20 Triple-Modifier PileupWave 5 $\to$ Wave 6 Back-to-Back Spike: Wave 5 already introduces a Heavy wave (4 Tanks), and Wave 6 immediately drops the first Boss (10 beacon damage = instant loss if leaked) plus 3 Tanks. Move the first Boss to Wave 7 (1 + floor((w - 7) / 4)), giving players one breather wave after the Wave 5 tank test to spend their 90g bonus.Wave 20 Collision (w % 5 === 0 AND w % 4 === 0): Because 20 is divisible by both 4 and 5, Wave 20 simultaneously triggers Heavy Tanks (16) + Runner Rush (21 extra runners) + 4 Bosses. Skip the Runner Rush on Heavy waves (w % 4 === 0 && w % 5 !== 0), or treat Wave 20 as a scripted climax wave (e.g., 1 Mega-Boss at 2.5× HP + 2 regular Bosses) for a memorable mobile/stream finale.3. Prevent Blocker One-Shots & Give Lv1 Campfire Its IdentityBoss Crits One-Shot Garrison NPCs: Enemies have fixed melee damage (Boss: 25), which is great, except Bosses have 25% crit chance at ×2.5 multiplier (62.5 damage). That instantly one-shots a Lv1 Raider (45 HP) and two-shots a Lv3 Guard (144 HP). Lower Boss crit to 15% chance / ×1.75 multiplier (43.75 dmg) and Runner crit to ×1.5.Scale Blocker HP Harder at Lv3: Raising Guard Lv3 HP multiplier from ×1.8 (144 HP) to ×2.2 (176 HP) and Raider Lv3 HP from ×1.9 (85.5 HP) to ×2.3 (103.5 HP) keeps melee frontlines viable through Waves 15–20 when paired with Campfire healing.Turn on Lv1 Campfire Warmth: Currently Lv1 Campfire (90g) has no warmth heal (–), making it a 5.75 DPS tower (0.064 DPS/g). Give Lv1 a gentle 1.5%/s warmth heal (1.5% $\to$ 3% $\to$ 4.5% + revive) so players immediately see and understand the building's core synergy at Lv1.4. Make Base Crits Readable & Wire Unused Enemy ModifiersBump Base Crit (3% / ×1.1 $\to$ 5% / ×1.5): At ×1.1, a 12 damage Cannon shot crits for 13.2 (13), which is visually indistinguishable from normal hits. A ×1.5 base crit makes crit popups immediately noticeable on Wave 1 while keeping critChip and critCore rewarding.Wire chanceGoldMulti & Boss Item Drops First: You already have chanceGoldMulti and probItem* defined in ENEMY_DEFS (including 100% on Bosses). Wiring just Gold-Multi enemies (+50% gold reward + golden tint) and guaranteed Boss item drops injects ~15–25% extra late-game gold and item scaling into Waves 10–20 without touching core wave formulas.5. Wave 1–20 Arc Comparison (Current vs. Adjusted)MilestoneCurrent Wave HPAdjusted Wave HPCurrent Gold EarnedPacing FeelWave 1208208110gFast, crisp opener (~14s at x1, ~5s at x3)Wave 5 (Heavy)1,1941,168292gFirst Tank armor check (4 Tanks)Wave 7 (First Boss)~1,850~2,150~445gClean mini-boss climax after 1 wave to prepWave 10 (Heavy + Boss)8,7256,340686gDemands Lv2 upgrades + Frost/Campfire synergyWave 15 (Heavy + Bosses)26,26415,4901,047gFull board online; Lv3 power spikes shineWave 20 (Finale)61,213~27,800~1,420gHard, dramatic climax without hitting a math wall