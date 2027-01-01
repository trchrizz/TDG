# TDG Masterplan

> Combines the open work from `Planv2.md`, `StoragePlan.md`, `Audio.md`,
> `ElementWorlds.md`, `i18n Implementation Plan.md` (Phase 6 remainder), and
> `todo.md` (Frost backlog) into one sequenced plan. Source documents remain the detailed
> specs — this file is the index, status, and sequencing layer. Do not
> duplicate code here; implement from the referenced source doc.
>
> Status verified against code on 2026-12-27 (branch `main`, after `i18 final`).

---

## 1. Status snapshot

### Already done (do not redo — docs may be stale)

| Item | Where |
| --- | --- |
| i18n Phases 0–5 (scaffold, store keys, extraction, switcher, parity test) | `src/i18n/`, `src/ui/store.ts`, `src/i18n/i18n.test.ts` |
| Seeded `mulberry32` PRNG, resume-from-state tests | `src/sim/rng.ts` |
| Sell refund logic (100% pre-wave / 70% mid-combat) | `src/sim/build.ts` |
| GPU damage popups v2 (SDF atlas, DoT summing, effectiveness cue) | `src/render/damagePopups.ts` — Planv2 lists this as pending, it is **done** |
| DPR ≤ 2 clamp, half-res bloom/EffectComposer | `src/render/renderer.ts` |
| Headless sim + smoke tests, fixed-timestep speed control | `src/sim/` |
| Enemy hit-flash shader, path chevrons, vortex | `src/render/` |
| Frost plan (v4) | `Docs/Done/FrostPlan.md` |
| Buildings (guard/outpost/campfire), NPCs, crit items, element matrix | `src/data/types.ts` |
| Debug panel (DEV-only build gate) | `src/ui/DebugPanel.tsx`, `src/main.tsx:377` |

### Not started (confirmed empty in code)

| Item | Source spec |
| --- | --- |
| Save system `src/save/` | `StoragePlan.md` (+ its hardening section) — **DONE (M1)** |
| Audio engine + menu pause/resume + audio settings UI | `Audio.md` STEP 1 & STEP 2 |
| Dynamic quality (frame-time monitor, mobile DPR cap) | `Planv2.md` |
| Touch UX hardening + mobile locks | `Planv2.md` |
| PWA / offline precache | `Planv2.md` (`vite.config.ts` is bare) |
| Balance test suite | `Planv2.md` |
| `?debug=1` prod debug overlay | `Planv2.md` (current panel is `import.meta.env.DEV` only) |
| More maps (still only `plain-01`) | `Planv2.md` content note — outdated for towers/buildings/NPCs, still true for maps |
| Element Worlds (9 worlds, themes, mechanics) | `ElementWorlds.md` Phases 0–6 — all unchecked; consolidated & codebase-audited, replaces the archived `ElementWorldsPlan.md` |
| Elite / gold-multi / item-drop fields are **dead data** (defined + valued per enemy, zero consumers in `src/`) | `beforescalingv2.md` open item 1 → see M10 |

---

## 2. Cross-plan integration decisions (resolve once, apply everywhere)

These are the couplings between the four plans. Decide them here so the work
packages don't contradict each other:

**D1 — Settings live in `meta_v1.settings` (one source of truth).**
`StoragePlan.md` already defines `settings: { sfxVolume, musicVolume, highQuality }`.
Extend it to the full set:
```ts
settings: {
  sfxVolume: number; sfxMuted: boolean;
  musicVolume: number; musicMuted: boolean;
  highQuality: boolean;
  language: Lang;            // i18n Phase 6 integration item
}
```
localStorage keys (`tdg.lang`, `tdg_sfx_volume`, …) stay as the **fast boot
path** (synchronous, private-mode-safe); `SaveManager.loadMeta()` applies them
over the boot values at startup and re-persists on change. Audio mutators and
`setLanguage` write through to both. No second settings store.

**D2 — One run lifecycle: `canResume` (menu) + `active_run_v1` (save) = one
"Resume / New Run" flow.** `Audio.md` STEP 1's `canResume` flag and
`Planv2.md`'s "resume flow in UI" are the same feature. Build the menu split
first (M2, no persistence needed), then wire it to `active_run_v1` (M1). Never
ship two resume systems.

**D3 — `visibilitychange` is ONE hook point with four consumers.**
Auto-pause (M2) + checkpoint flush (M1) + audio suspend (M3) + mobile save
(M5) all ride the same event. Implement the listener once; guard Android
double-fire (`visibilitychange` + Capacitor `appStateChange`) with the
per-key write queue from `StoragePlan.md` §6.

**D4 — Checkpoint rule: saves happen at wave boundaries only.**
`RunSnapshot` has no mid-wave state (enemies/projectiles/DoTs). Never snapshot
mid-wave (`StoragePlan.md` §3 critical bug). Keep an immutable
`lastSafeCheckpoint`; flush it on backgrounding, clear it + dirty flag on
`clearRun()`.

**D5 — Sim stays silent and locale-free forever.** No audio calls and no
translatable strings in `src/sim/**`. SFX fire from render diffs and UI
handlers; text flows through store keys + `t()` in the HUD only.

---

## 3. Work packages

### M1 — Save system (`src/save/`) — **L** · ✅ DONE · depends on: D1–D4 · source: `StoragePlan.md`

Port `driver.ts` + `saveManager.ts` from `StoragePlan.md`, **including every
fix from its hardening section** (revision-stamped mirror, per-key write
queue, IDB error recovery + `onabort`/`onblocked`, deep-merge migrations,
future-version guard, corrupt-save backup key, Base64URL transfer codes with
whitespace strip + checksum + shape validation, SSR-safe `typeof window`
guards, `structuredClone`-free default clone).

Tasks:
- [X] `src/save/driver.ts` + `src/save/saveManager.ts` per spec + fixes.
- [X] `RunSnapshot` extended: `mapSeed`, `balanceVersion` (rules/wave-table
      version — mismatch ⇒ discard run with one-time notice), `savedAt`,
      plus `buildings`, `critItems`, `stats`, and insertion-ordered `towers`
      (`src/sim/saveState.ts`).
- [X] `meta_v1.settings` per **D1** (incl. `language`, `highQuality`, audio).
- [X] Triggers: `saveRun()` at wave end + prep-phase build/upgrade/sell/target/item;
      flush checkpoint on `visibilitychange`/`appStateChange` (**D3/D4**);
      `clearRun()` on victory/defeat/new run; `saveMeta()` on victory stars / settings.
- [X] Resume flow in UI wired into the M2 menu (`Continue` + `savedRun` summary, **D2**);
      i18n: on load, `meta_v1.settings.language` outranks `tdg.lang` →
      `setLanguage(saved)` (closes i18n Phase 6 item).
- [X] Transfer codes: Copy/Import `TD1:` save code controls in menu (UTF-8-safe
      Base64URL, `TD1:` prefix + FNV-1a checksum + `preserveLocalSettings`).
- [X] `capacitor.config.ts`: pinned `server.androidScheme: 'https'`.
- [X] Unit tests in `src/save/save.test.ts` (9 tests covering driver queue/mirror/tombstone,
      future-version guard, corrupt backup, deep-merge migration, `TD1:` round-trip,
      and deterministic `RunSnapshot` capture/restore + `clearRun`).

Gate: `typecheck`/`build`/`test` green; manual: save → reload → resume keeps
gold/wave/rng state; save-code round-trip PC↔clipboard; corrupt raw save →
backed up, not silently wiped; v-newer save refused on older build.

### M2 — Menu pause/resume + audio settings UI — **M** · depends on: — · source: `Audio.md` STEP 1

- [ ] Store: `canResume`, `resumeGame`, `AudioSettings` mutators with
      `clamp01`/`loadBoolSetting`/`persistSetting` helpers (code in `Audio.md`).
- [ ] **Bug fix:** `startRunWithWorld()` wipes the active run — guard
      `selectWorld` and Start Game via `canResume` so the menu never destroys
      progress mid-run (`src/main.tsx:77,105,165,177,495`).
- [ ] `runner.ts`: verify `stopSim()`/`startSim()` pause semantics (enemy
      mid-path test); add `setPaused(bool)` if `startSim` resets state.
- [ ] HUD: Menu button beside speed controls, Resume vs. New Run split,
      Audio section (SFX/music sliders + mute), frosted modal over frozen
      canvas, CSS per `Audio.md`.
- [ ] Auto-pause on `visibilitychange` (**D3**); audio mutators are stubs
      (`// TODO: audio.setSfxVolume`) until M3 lands.

Gate: manual — pause mid-wave with enemy halfway down path → resume, no
teleport/speed-up; world dropdown while paused doesn't wipe; menu from Game
Over works; settings persist across reload.

### M3 — Audio engine — **M–L** · depends on: M2 (settings UI), M1 (D1 persistence) · source: `Audio.md` STEP 2 + generation section

- [ ] `src/audio/audio.ts`: `AudioEngine` per spec — wall-clock cooldowns
      (not sim dt), per-ID voice caps, global cap ~14 with 3 slots reserved
      for high-priority cues, ±6–10% pitch + ±10% gain jitter,
      `DynamicsCompressorNode` master limiter, music via looping
      `HTMLAudioElement`, `unlock()` on first pointerdown/keydown,
      `setSuspended()` on `visibilitychange` (**D3**), skip while muted/
      suspended.
- [ ] Wire store audio settings → engine (replace M2 stubs); persist via **D1**.
- [ ] Code-only synth SFX rendered into `this.buffers` at unlock: UI clicks,
      placement, upgrade, sell, gold ping, placeholder tower shots/hits/deaths
      (filtered noise + pitch-drop). Everything shares cooldowns/caps/compressor.
- [ ] Fire SFX from render diffs + UI handlers only — never from `src/sim`
      (**D5**). x3 speed: nudge hit/shot cooldowns ×1.3.
- [ ] Optional/deferred: local-AI music loops + foley replacements (ACE-Step,
      Apache 2.0 — verify output license), post-process pipeline (trim leading
      silence, 80–300 ms tails, −1 dB normalize, 10–30 ms fade, mono export).

Gate: `typecheck`/`build` green; manual: sliders/mute live-affect output;
wave-20 x3 burst stays clean (no clipping mud); backgrounding pauses music and
resumes cleanly; no audio nodes spawn while muted.

### M4 — Dynamic quality — **S–M** · depends on: — · source: `Planv2.md`

- [ ] Rolling frame-time monitor: avg > 22 ms → auto-disable shadows + bloom.
- [ ] Mobile 1.5 DPR cap.
- [ ] Persist the resulting `highQuality` flag in `meta_v1.settings` (**D1**).

### M5 — Touch UX hardening + mobile locks — **M** · depends on: M1, M2 · source: `Planv2.md`

- [ ] Unified Pointer Events (< 8px tap math-intersect vs `y = 0`, 1-finger
      pan, 2-finger pinch), ≥ 48px tap targets, tap-twice ghost placement,
      touch-specific sell-refund UX.
- [ ] Locks: `touch-action: none`, `overscroll-behavior: none`,
      `user-select: none`, `100dvh`, `env(safe-area-inset-*)`, Screen Wake
      Lock during waves.
- [ ] Auto-pause + checkpoint save on `visibilitychange` (**D3/D4** — reuse
      M2's listener, don't add a second one).

### M6 — PWA & offline — **S–M** · depends on: M1 · source: `Planv2.md`

- [ ] `vite-plugin-pwa` precache + manifest (`vite.config.ts` currently bare).
- [ ] Wake Lock integration check on installed PWA.
- [ ] Capacitor boot check (closes the last i18n acceptance item): app starts
      from `file://`/`https` scheme, language = stored meta ?? navigator, no
      console errors. Pin `androidScheme: 'https'` in `capacitor.config.ts`.

### M7 — Balance test suite — **M** · depends on: — · source: `Planv2.md`

- [ ] Headless deterministic 1,000-match suite (`node --test` or Vitest):
      leaks/wave, tower gold-efficiency, log outliers.

### M8 — `?debug=1` prod debug overlay — **S–M** · depends on: — · source: `Planv2.md`

- [ ] Draw calls, entity counts, flow vectors, wave-skip, 5x/10x speed.
      Current `DebugPanel` is DEV-gated; ship behind `?debug=1` (obfuscator
      only touches `src/sim/**`, so this is safe).

### M9 — Element Worlds & content expansion — **L, ongoing** · source: `ElementWorlds.md` (authoritative spec) + `Planv2.md`

`Docs/ElementWorlds.md` is the consolidated, codebase-audited plan for the
9 worlds (meadow + 8 elements) — data-driven `BiomeTheme`/`WorldDef` configs,
zero duplicated engine code. It **supersedes** Planv2's generic "more maps"
note. Its own phases map onto the masterplan like this:

| EW phase | Scope | Masterplan coupling |
| --- | --- | --- |
| 0 Baseline | typecheck/test/`?seed=TDG` repro | ½ day |
| 1 Data foundation | `themes.ts`, `worlds.ts`, 9 worlds on plain-01 geometry, menu dropdown | render-only, determinism-safe → **can run in parallel with M1–M3** |
| 2 Theme-aware rendering | bg/fog/lights in `start()` **and** `loadMap()` (fixes stale-lighting gap #9) | keep <100 draw calls — same budget as **M4** |
| 3 Prop kits & backdrops | `PROP_FACTORIES`, flora, ocean/sky-islands, ambient particles | — |
| 4 Custom layouts | `maps/<element>-01.ts` own routes/waves + route/blocker sanity tests | = the "new maps" item; feeds **M7** |
| 5 World mechanics & reactions | Shatter, Steam cloud, Electrified river + 8 per-world modifiers | headless test per mechanic (**M7** pattern); **Shatter/Steam cloud = the todo.md Frost synergies (§5.1) — implement once, here** |
| 6 Polish | element skins, UI swatches, balance pass | — |

Cross-plan hooks:
- [ ] i18n: world names + every new map/def need `entities.*`/`worlds.*` keys
      in en **and** de (parity test enforces the DE mirror).
- [ ] Saves (**D4**): `RunSnapshot.mapId` already covers new worlds; bump
      `balanceVersion` when wave tables/enemy mechanics change so stale runs
      are discarded with a one-time notice, not silently resumed.
- [ ] Menu: world dropdown lists `WORLDS` with displayName + accent swatch
      (EW Phase 1); German expansion check per i18n guardrail #4.

### M10 — Pre-scaling leftovers — source: `beforescalingv2.md` (audit of `Docs/Done/beforeScaling.md`)

The two genuinely open items from the beforeScaling audit (everything else
there is properly deferred — see §5.2). Both decisions made 2026-12-27:

#### M10a — Cannon → AOE (small splash) — **S** · Phase B · ✅ DONE (2026-12-27)

Make the cannon the "fast small splash" tower (bomber stays "slow big
splash"). Engine needs **no code changes** — `resolveImpact` branches on
`proj.kind === "aoe"` (`projectile.ts:54`), the payload type flows straight
from `types.ts`, and the render side already passes `radius` into the impact
FX (`entitySync.ts:1219`; shell impact = dust/sparks/ring/crater, `vfx.ts:734`).

- [X] `types.ts`: cannon payload `type: "projectile"` → `"aoe"` — `radius: 0.8`
      becomes live (currently dead; `projectile.ts` ignores it for
      non-aoe projectiles).
- [X] Gate: `npm run typecheck` clean + `npm test` 63/63 green.
- [X] Added the **first headless splash test** (`sim.test.ts` "M10a: aoe
      splash") — the AOE branch had zero coverage before, not even for the
      bomber.
- [ ] Tuning flag (open, → M7): splash = full damage to **everyone** within
      0.8 tiles of the lead target's impact point, no falloff → solo fights
      unchanged, clustered waves buffed. Decide 12 vs ~10 damage in the M7
      balance pass.
- [ ] Manual check (open): clustered grunt wave → several popups from one
      shell impact; optional polish: shockwave ring so splash reads clearly.

#### M10b — Wire elite / gold-multi / item drops — **M** · Phase C · **DECIDED: wire, not strip**

`chanceGoldMulti`, `chanceElite`, `probItemShield/DmgBoost/AtkSpeed/GoldMulti`
exist in `EnemyDef` with per-enemy values but **zero consumers in `src/`** —
elite spawns, gold-multi drops and item rolls never happen. `DROP_RULES`/
`ELITE_RULES` were never created (only FROST/BURN/SOFT_STATUS_RULES exist).

**Drop semantics (decided 2026-12-27):**
- **Gold-multi (`chanceGoldMulti`)** — instant: the multiplied gold goes
  straight into the gold stack as usual, no field entity.
- **Item drops (`probItem*`)** — the item appears **on the field at the
  enemy's death position**; the player **clicks it to collect** it into a
  new **inventory** (HUD element next to the gold display — the inventory
  system itself still has to be built).
- **Elite (`chanceElite`)** — instant at spawn: stat/reward scaling.

**Still open (design before wiring):**
- What inventory items *do* once collected (consumable / equip / passive).
- Tuning values: gold-multi multiplier, elite scaling, item effects.
- Pickup lifetime/despawn rules; whether `probItemGoldMulti` is a field item
  or folds into the instant gold-multi path.
- Save hook: inventory contents belong in `active_run_v1` (RunSnapshot) —
  coordinate with M1's schema before `CURRENT_VERSION` bumps.

Tasks:
- [ ] Inventory system: store state + HUD panel next to gold.
- [ ] Field pickups: sim-side drop entities (seeded `ctx.rng` rolls on death)
      + render meshes + click hit-test → collect.
- [ ] `DROP_RULES` + `ELITE_RULES` constants, mirroring the `FROST_RULES` /
      `BURN_RULES` pattern; replace the TBD comments in `types.ts`.
- [ ] `waveSpawner`: elite roll at spawn (stat + reward scaling).
- [ ] i18n: pickup tooltips/toasts with `toasts.*` keys (en + de mirror,
      parity test enforces).
- [ ] Headless tests (paired with **M7** balance pass; feeds **M9** content).

---

## 4. Recommended order

```
Phase A (parallel):   M1 save system  ∥  M2 menu pause/resume + audio UI
Phase B:              M3 audio engine (needs M2; persists via M1/D1)
                      M4 dynamic quality ∥ M5 touch hardening ∥ M6 PWA
                      M9/EW Phases 0–3 (render-only, determinism-safe — parallel)
                      M10a cannon → AOE ✅ (done 2026-12-27)
Phase C (ongoing):    M7 balance suite · M8 debug overlay
                      M10b elite/gold-multi/item-drop wiring (design + feature)
                      M9/EW Phases 4–6 (layouts, mechanics, polish — after M7 pattern)
Backlog:              everything in §5
```

M2 before M1's resume wiring is deliberate (**D2**): the menu split is
self-contained, persistence slots into it afterwards.

---

## 5. Backlog / deferred (do NOT block any package)

| Item | From | Note |
| --- | --- | --- |
| `legal.*` i18n namespace | i18n Phase 6 | DE authoritative (Austrian operator); EN needs human review; ~150 lines in `hud.tsx` privacy modal |
| `Intl.NumberFormat` HUD numbers | i18n Phase 6 | Cosmetic; **never** on damage-popup atlas (no comma/letters) |
| Steam wrapper language setting | i18n Phase 6 | Insert between saved meta pref and navigator |
| 15+ languages (dynamic imports) | i18n Phase 6 | Pointless at 2–5 languages |
| RTL layouts | i18n Phase 6 | Only if Arabic/Hebrew ever added |
| Frost Phase 3 synergies | `todo.md` | See **§5.1** — two items overlap with M9/EW Phase 5, don't double-implement |
| AI-generated foley + music loops | Audio generation | Replace code-only placeholders once combat feel is fun; verify licenses before commercial release |
| Replays / big snapshots → `@capacitor/filesystem` | StoragePlan | Only if SharedPreferences (<100 KB) ever overflows |

### 5.1 Frost Phase 3 synergies (from `todo.md`, design in `Map und Element Design.md`)

Out of scope until a second frost source ships — but two of the four are
**already planned in M9/EW Phase 5 reactions**, so implement them there once,
not twice:

- **Per-source frostbite stacking** (`sources[3]`, max 3) — copy of
  `applyBurnStatus`; needed only if ice NPCs / a second frost source ship.
  The "only slowed" guard already anticipates it. *(Frost-only — not in EW.)*
- **Shatter** (Frost + Bomber): bomber hits on a FROZEN enemy deal bonus
  damage / armor break — natural follow-up once `frozen` is a visible state.
  *(= EW §3 reaction → **M9 Phase 5**.)*
- **Steam cloud** (Frost + Fire): enemy with burn + frostbite simultaneously →
  short slowing mist. Needs the coexistence the separate `Status`/`Slow`/`Freeze`
  slots guarantee (FrostPlan Step 2). *(= EW §3 reaction → **M9 Phase 5**.)*
- **Ice NPCs / second frost source**: enables per-source stacking (copy
  `applyBurnStatus`), the "only slowed" guard already anticipates it.
  *(Frost-only — pairs with the stacking item above.)*

### 5.2 Pre-scaling deferrals (`beforescalingv2.md`, audit of `Docs/Done/beforeScaling.md`)

Mostly still parked with valid triggers — `physicalResist`/tank armor **landed 2026-12-31**; rest checked against code 2026-12-27:

| Deferred item | Trigger | Status today |
| --- | --- | --- |
| `physicalResist` / tank armor | Tanks get armor | **LANDED 2026-12-31** as flat `defense` (grunt 5 · runner 2 · tank 10 · boss 20; +5%/w ramp via `enemyWaveDefense`; subtracted in `applyHit` after the matchup, min 1 + round up; DoT exempt) — §6.2 % recipe superseded |
| Scalar `immuneChance` extended to burn/slow (+ `statusImmuneScale`) | When wired | Hard `statusImmunities` **are shipped and consumed** (`attack.ts:329`, `frost.ts:68`); only the scalar freeze-gate extension is parked |
| `EnemyDef.rank` / `isBoss` / `tags` | 2nd boss or tagged enemies | Absent; boss still identified by `defId === "boss"` only |
| `flying` / `canTargetFlying` | Flying waves on roadmap | Absent, explicitly excluded in Step 8 |
| `ELEMENT_REACTIONS` (Steam/Shatter) | Feature pass starts | **Trigger FIRED** → home is M9/EW Phase 5 (§5.1); don't re-implement here |
| Enemy→NPC melee reverse matchup | Elemental enemies ship | Melee stays physical (`buildings.ts`); all enemies neutral until elemental variants |
| `SnapshotProjectile.element` / thawing | Renderer consumes them | Fields absent; renderer doesn't need them |
| Normalize asymmetric status fields | More DoTs (poison/shock/bleed) | Parked |
| Per-enemy `elementResist` table | — | Permanent non-goal — docs recommend against it alongside `ELEMENT_MATRIX` |

**Vague point — the `Element` union (9 members) vs the sparse matrix:** the
matrix only ships `fire↔ice` + `ice→wind` (7 elements have zero gameplay
content). By design ("add matchups as elements ship") — revisit the union
when M9/EW Phase 5 elemental enemies ship. Never merge it with the world-theme
`ElementId` namespace (EW audit correction #5).

---

## 6. Standing gates (every package)

1. `npm run typecheck`, `npm test`, `npm run build` green before merge.
2. `src/sim/**` stays headless, locale-free, audio-free (**D5**).
3. No user-facing string literal outside `t()` keys (parity test catches drift).
4. Saves only at wave boundaries (**D4**); one `visibilitychange` listener (**D3**).
5. Settings written to both localStorage (boot) and `meta_v1` (persistence) (**D1**).