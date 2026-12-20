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
- **`immuneChance` wiring** — coordinate with the Frost rework so the Freeze
  roll doesn't double-dip against `statusResistance` (review's warning).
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