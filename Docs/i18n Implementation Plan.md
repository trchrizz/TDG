# i18n Implementation Plan — TDG

> Executable companion to `Docs/i18n Plan.md` (v2). That document is the design
> source of truth (architecture decisions, rejected alternatives, §7 deletions).
> This file turns it into ordered, checkable work packages with verification
> gates. All line references below were re-verified against the current repo.

**Scope:** English + German, bundled statically, Preact HUD only.
**Out of scope:** `DebugPanel.tsx`, `src/sim/**` (must stay locale-free),
Three.js/render layer (no translatable text — numeric GPU glyph atlas only),
RTL, additional languages (design noted in Phase 6).

---

## Phase 0 — Preparation

- [X] Create branch `feat/i18n`.
- [X] `npm i i18next` (core only — no `react-i18next`, no plugins, no backend).
- [X] Baseline gate passes before any code change:
  - `npm run typecheck` → clean
  - `npm test` → green (`src/sim/sim.test.ts`)
  - `npm run build` → clean

**Done when:** dependency installed, gates green, no source files touched.

---

## Phase 1 — Scaffold (`src/i18n/`)

Files to create (design in `i18n Plan.md` §3):

```
src/i18n/
├── index.ts            # SUPPORTED_LANGS, isSupportedLang, detectInitialLanguage,
│                       # loadStoredLang, resolveInitialLanguage, initI18n,
│                       # applyI18nLanguage, syncHtmlLang, t re-export
├── i18next.d.ts        # CustomTypeOptions typed against en (canonical)
└── locales/
    ├── en.ts           # canonical, `as const`, smoke namespace only for now
    └── de.ts           # DeepString<typeof en> mirror, smoke namespace only
```

Tasks:
- [X] `en.ts` / `de.ts`: minimal smoke namespace, e.g.
      `smoke: { hello: "Hello {{name}}", hello_other: "..." }` — enough to
      prove typing, interpolation and `count` plurals work.
- [X] `i18next.d.ts`: `declare module "i18next"` with
      `resources: { translation: typeof en }`, `returnNull: false`,
      `defaultNS: "translation"`.
- [X] `index.ts`: implement exactly per §3.1 — `i18next.init` with
      `resources`, `lng`, `supportedLngs`, `fallbackLng: "en"`,
      `returnNull: false`, `interpolation: { escapeValue: false }`;
      `syncHtmlLang()` sets `document.documentElement.lang`.
- [X] Add `resolveInitialLanguage(): Lang` here (stored `tdg.lang` ??
      `detectInitialLanguage()`), reusing `loadStoredLang()` so the store
      (§Phase 2) and `main.tsx` init agree on one implementation.
- [X] Wire init in `src/main.tsx`: call `initI18n(resolveInitialLanguage())`
      at the very top of `init()` (before any render / `setMessage`).
      ESM hoisting means no module may call `t()` at load time — currently
      none do (verified: all UI text flows through the store message or HUD).
- [X] Smoke check in dev: temporary `t("smoke.hello", { name: "x" })` render
      or `console.log` in `init()`; confirm no console warnings, `tsc` clean.

**Gate:** `npm run typecheck` + `npm run build` clean; `document.documentElement.lang`
updates on language change (manual dev check). Remove smoke code before Phase 2.

**Done when:** `src/i18n` exists, typed against `en`, initialized first in
`main.tsx`, `t()` usable from HUD code.

---

## Phase 2 — Store: language state + message refactor (highest-risk phase)

`src/ui/store.ts` changes:

- [X] Add to `UIState`: `language: Lang`, `setLanguage: (lng: Lang) => void`.
- [X] Initial state: `language: resolveInitialLanguage()` (imported from
      `../i18n/index.ts` — no cycle: i18n never imports the store).
- [X] `setLanguage(lng)`: `applyI18nLanguage(lng)` → `set({ language: lng })` →
      persist `tdg.lang` in `try/catch` (mirror the `setControls` /
      `setPopupScale` pattern already at store.ts ~370–400).
- [X] **Message refactor** — store keys, never translated strings:
      ```ts
      export interface LocalizedMessage {
        key: string;
        params?: Record<string, string | number>;
      }
      message: LocalizedMessage | null;   // was: string ("" = empty)
      setMessage: (m: LocalizedMessage | null) => void;
      ```
      Auto-clear timer unchanged (1.6 s); condition becomes `if (m !== null)`.
- [X] Migrate **every** `setMessage` call site in `src/main.tsx`
      (verified inventory, 21 sites):

      | main.tsx line(s) | Current | New |
      | --- | --- | --- |
      | 83, 157, 451, 467 | `setMessage("")` | `setMessage(null)` |
      | 103, 375 | `` `Seed: ${…}` `` | `{ key: "toasts.seedApplied", params: { seed } }` |
      | 144, 182, 202, 228 | `reason(res.reason)` | `{ key: reasonKey(res.reason) }` — `reason()` becomes a code→key mapper (9 codes: `not-enough-gold`, `invalid-tile`, `occupied`, `max-tier`, `unknown-building`, `no-adjacent-path`, `no-items`, `capped`, `unknown-item`; default → `null`/empty) |
      | 153 | `` `${name} built.` `` | `{ key: "toasts.built", params: { name: defName(...) } }` |
      | 187, 207 | `` `Upgraded to Lv ${n}!` `` | `{ key: "toasts.upgraded", params: { level: n } }` |
      | 195 | `"Tower sold."` | `{ key: "toasts.towerSold" }` |
      | 215 | `"Building sold."` | `{ key: "toasts.buildingSold" }` |
      | 233 | `` `${item} applied to ${tower}.` `` | `{ key: "toasts.critApplied", params: { item, tower } }` |
      | 388 | `` `Wave ${w} cleared! +${b}g bonus.` `` | `{ key: "toasts.waveCleared", params: { wave, bonus } }` |
      | 422 | `` `${name} (Lv ${n}) selected.` `` | `{ key: "toasts.selected", params: { name, level } }` |
      | 443 | same pattern (building) | `{ key: "toasts.selected", params: { name, level } }` |
      | 475 | `"Cannot build there."` | `{ key: "errors.invalidTile" }` |
      | 510 | dev-only debug toast | leave as-is (dead-code eliminated in prod; or key it too — optional) |

      Note: the plan doc says "8 build-error strings"; the actual `reason()`
      has **9** codes + empty default. Extract all 9.
- [X] Add `defName(kind, defId)` helper: `t(\`entities.${kind}.${defId}\`)`
      with fallback to `displayName` from `data/types.ts` (untouched — sim-facing,
      used by DebugPanel).
- [X] HUD render site `hud.tsx:282`:
      `{ui.message ? t(ui.message.key, ui.message.params) : ""}` — but `t` here
      must come through `useT()` (Phase 3); for Phase 2 a direct `t` import is
      fine since the HUD already re-renders on message change. Wire `useT()`
      in the same pass to avoid a second edit.

**Gate:** `npm run typecheck` clean (no `string` message left anywhere);
`npm run build` clean; manual: build tower → toast shows; switch
`localStorage.tdg.lang` + reload → language applied; kill a run → death
screen renders (message null-safety).

**Done when:** zero translated strings in the store; all toasts are
`{ key, params }`; language persisted under `tdg.lang` (private-mode safe).

---

## Phase 3 — String extraction (`src/ui/hud.tsx`)

- [X] Build out `en.ts` namespaces (full inventory — extract by grep, don't
      hand-type from memory):
      - `hud.*` — `"Start Wave 1"` / `"Next Wave ({{wave}})"` (hud.tsx:295),
        `"MAX"` / `"LV {{level}}"` (hud.tsx:311), `"Copy"` / `"✓ Copied"`
        (hud.tsx:233 + menu/death seed buttons), speed pills, seed row,
        float-panel labels (`→`, stat arrows are symbols — keep as literals).
      - `menu.*` — title, `"No saved game"`, world selection, controls row,
        seed box, privacy button label.
      - `death.*` — game-over screen strings.
      - `errors.*` — the 9 `reason()` codes (from Phase 2).
      - `toasts.*` — all toast strings (from Phase 2).
      - `entities.*` — convention lookup `entities.<kind>.<defId>` for
        towers/buildings/enemies/npcs/maps/items (ids from `data/types.ts`:
        cannon/sniper/bomber/frost, guardPost/outpost/campfire,
        grunt/runner/tank/boss, guard/raider/fireThrower, critChip/critCore,
        map ids). **Do not rename or restructure `data/types.ts`.**
      - `legal.*` — deferred to Phase 6 (do not block on it).
- [X] Add `useT()` hook in `hud.tsx` (per §4.3): subscribes
      `useStore((s) => s.language)` and returns `t`. **Rule:** every component
      calling `t()` calls `useT()` first. Today that's only `HUD` (single
      call site covers the tree) — verify no other component renders text.
- [X] Replace every literal string in `hud.tsx` with `t(...)` calls. Keep
      `data/types.ts` `displayName` values as the fallback source.
- [X] Mirror `de.ts` for every new key (typed by `DeepString<typeof en>` —
      missing/extra keys are compile errors).
- [X] Plurals: only where a count is user-visible (e.g. waves incoming), using
      the `count` convention (`_one` / `_other`), never `wave`/`amount`.

**Gate:** `npm run typecheck` clean; `tsc` rejects a deliberate typo like
`t("hud.wavve")` (prove it, then revert); `npm run build` clean; visual diff
of EN HUD vs. pre-change (nothing missing, nothing double-rendered).

**Done when:** no user-facing string literal remains in `hud.tsx` outside
symbols/arrows; `de.ts` mirrors `en.ts` exactly.

---

## Phase 4 — Language switcher UI

- [X] One row in the main menu mirroring the controls-row pattern
      (`hud.tsx:767` `menu-controls-row`, `setControls` at :132):
      `EN | DE` buttons → `useUI.getState().setLanguage(lng)`.
- [X] Highlight active language (same `selected` class pattern as speed buttons).
- [X] Verify **live switch mid-run**: pause a run, open a tower float panel,
      trigger a toast, open the death screen, switch language — every open
      surface re-renders in the new language (guaranteed by key-based store +
      `useT()`).
- [X] Verify persistence: reload → language kept (`tdg.lang`).

**Gate:** manual checklist above passes in `npm run dev`; `npm run build` clean.

**Done when:** player can switch EN/DE from the menu, live, persisted.

---

## Phase 5 — Locale parity test (`src/i18n/i18n.test.ts`)

`tsc` cannot catch `{{token}}` typos in `de.ts` values or dropped plural
variants. ~30-line test, same runner as `sim.test.ts` (`node --test`, picked
up automatically by the `*.test.ts` convention):

- [X] Flatten both locale trees to dotted key paths; assert identical key sets
      in both directions (catches missing/extra keys and `_one`/`_other` drift).
- [X] Extract `{{token}}` names via `/\{\{(\w+)\}\}/g` per key; assert token
      sets match between `en` and `de`.
- [X] Assert no empty-string values.
- [X] Wire into `npm test` (automatic — no script change needed).

**Gate:** `npm test` green; deliberately break `de.ts` (drop a key / typo a
token) → test fails; restore.

**Done when:** parity enforced by CI-less local gate; drift is impossible to
ship silently.

---

## Phase 6 — Deferred / optional (do NOT block the feature on these)

- [ ] `legal.*` namespace — German is authoritative (Austrian operator);
      English legal text needs human review. ~150 lines in `hud.tsx`
      (privacy modal, :854+). Lowest priority.
- [ ] `Intl.NumberFormat` for HUD numbers (1,5 vs 1.5) — cosmetic only.
      **Never** apply to damage-popup numbers (GPU atlas has no comma/letters;
      keep compact ASCII `1.5K` in the render path — §6 guardrail).
- [ ] SaveDriver `meta_v1` integration (when `StoragePlan.md` lands):
      on save load, `meta_v1.settings.language` outranks `tdg.lang` →
      call `setLanguage(saved)`. No extra state to sync.
- [ ] Steam wrapper language setting (insert between saved pref and navigator).
- [ ] 15+ languages: dynamic `import(\`./locales/${lng}.ts\`)` +
      `addResourceBundle` before `changeLanguage`; keep `en` bundled
      synchronously (no frame-1 flicker). Pointless at 2–5 languages.
- [ ] RTL layouts — only if Arabic/Hebrew ever added (`dir` attribute + layout pass).

---

## Guardrails (carry into every phase)

1. **`src/sim` stays locale-free forever** — IDs/enums/codes + numeric params
   only. Obfuscator only touches `src/sim/**` (vite.config.ts:41–53), so
   dynamic key lookups in `src/i18n`/`src/ui` are never mangled. Keep it that way.
2. **`escapeValue: false` boundary** — safe for Preact JSX (auto-escape) and
   `canvas.fillText`; unsafe for `innerHTML`. No code path does this; keep it.
3. **No async/HTTP at startup** — all locales bundled inline; zero risk on
   `file://` Capacitor/Steam wrappers. No `?lng=` param (`?seed=` owns the
   query string; `replaceState` throws on some wrappers).
4. **German expansion (~20–35 %)** — once DE is active, check HUD badges,
   buttons, float panels, menu rows; pad or let CSS wrap.
5. **Damage popups** — numeric atlas only (`0-9 ! - K M . +`, no comma, no
   letters). Future word popups (FrostPlan FROZEN/IMMUNE) go to the Preact HUD
   overlay, never the atlas.
6. **`index.html`** — keep static `lang="en"`; runtime sync via
   `syncHtmlLang()` only.
7. **Init order** — `initI18n()` before anything renders; no module-level `t()`.
8. **Missing keys** render as the key itself (visible in dev) — the parity
   test + `tsc` typed keys cover drift; do not hand-write key unions
   (`ParseKeys` is not a stable public API — skip, per §7).

---

## Final acceptance criteria (feature complete)

- [X] `npm run typecheck`, `npm test`, `npm run build` all green.
- [X] EN and DE render every user-facing string; switcher works live and persists.
- [X] Store contains zero translated strings (keys + params only).
- [X] `src/sim` untouched; `data/types.ts` untouched (except nothing).
- [X] Parity test fails on deliberate drift; passes on clean tree.
- [X] Manual pass on a built artifact (`npm run preview`): menu → run →
      build/upgrade/sell toasts → death screen → privacy modal (EN only for now).
- [ ] Capacitor/Steam boot check: app starts, language = navigator or stored,
      no console errors from `file://` context.

## Suggested order & effort

| Phase | Effort | Depends on |
| --- | --- | --- |
| 0 Prep | S | — |
| 1 Scaffold | S | 0 |
| 2 Store + messages | M (riskiest — 21 call sites) | 1 |
| 3 Extraction | M (largest diff, mechanical) | 1, 2 |
| 4 Switcher | S | 2, 3 |
| 5 Parity test | S | 3 |
| 6 Deferred | — | separate tickets |

Phases 1→5 are strictly sequential; 3 and 4 can overlap slightly (switcher
needs only `setLanguage` from Phase 2).