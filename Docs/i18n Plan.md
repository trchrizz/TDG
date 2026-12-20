# i18n Plan — TDG (v2, rewritten after repo verification)

> Replaces the earlier draft (mixed DE/EN, three stacked review passes). Everything
> below was checked against the actual codebase. Wrong or superseded suggestions
> from the old draft are listed in §7 with the reason they were deleted.

## 1. Verified facts (checked against the repo)

- **Stack is Preact 11 + Zustand vanilla store**, not React. `src/ui/hud.tsx`
  subscribes through a custom `useStore(selector)` hook on `useUI`
  (`createStore` from `zustand/vanilla`). Only two components render UI text:
  `hud.tsx` and `DebugPanel.tsx`.
- **No i18n library is installed yet.** Dependencies to add: `i18next` only.
- **Build/type gate exists:** `npm run build` = `tsc && vite build`; tsconfig has
  `strict`, `resolveJsonModule: true`, `allowImportingTsExtensions` (imports use
  explicit `.ts` extensions — snippets below follow that style).
- **String inventory (what needs translating):**
  - `src/ui/hud.tsx` (~1000 lines): HUD labels ("Start Wave 1", "Next Wave (N)",
    "MAX", "LV", "Copy", "No saved game"), menu rows, sliders, death screen,
    and the long legal/privacy modal (Vercel analytics, GDPR, Austrian DSB).
  - `src/main.tsx`: `reason()` (8 build-error strings) and all `setMessage(...)`
    toasts ("Not enough gold.", "Upgraded to Lv N!", "Wave N cleared! +Xg bonus.",
    "… built.", "… selected.", "Seed: …", "Cannot build there.", "Tower sold." …).
    The dev-only "Debug: spawned 150 popups." is dead-code-eliminated in prod.
  - `src/data/types.ts`: `displayName` for towers (Cannon/Sniper/Bomber/Frost),
    buildings (Guard Post/Outpost/Campfire), enemies (Grunt/Runner/Tank/Boss),
    NPCs (Guard/Raider/Fire Thrower), crit items (Crit Chip/Crit Core), maps
    (Open Fields, …). No `description` fields exist today.
  - `index.html`: `<html lang="en">` — must be kept in sync.
- **`src/sim` is locale-free** (verified): only IDs, enums, component names and
  numeric values; sim error codes like `"not-enough-gold"` are already clean
  keys. Test assertion strings in `sim.test.ts` never ship.
- **Three.js has no translatable text.** Damage popups are a GPU glyph atlas with
  digits + `! - K M . +` only (`src/render/damagePopups.ts`) — **no comma, no
  letters**. `spawnLevelPop`, range rings and all other CanvasTextures draw
  shapes/numbers, never words.
- **Persistence patterns already exist:** `tdg_controls_inverted`,
  `tdg_popup_scale`, `tdg_popup_perspective`, `tdg.lastSeed` — plain
  `localStorage` with `try/catch` (private-mode safe).
- **`StoragePlan.md` (SaveDriver, `meta_v1`) is planned but NOT implemented** —
  `src/save/` does not exist; the store has a `savedRun: null` placeholder.
- **Deployment targets:** web build, Capacitor APK (`webDir: dist`), Steam
  wrapper (per `Docs/Android ios steam.md`). Some wrappers boot from `file://`
  or restricted contexts — anything async/HTTP-based at startup is a risk.
- **FrostPlan** (future) will add FROZEN/resist states — relevant for popups,
  see §6.

## 2. Architecture decisions

1. **Library: `i18next` core only.** No `react-i18next` (Preact 11 — it would
   need a `preact/compat` alias for zero benefit), no `i18next-http-backend`,
   no `i18next-browser-languagedetector`. All locale files are bundled statically.
2. **Locales live in `.ts` files with `as const`**, canonical locale = `en`
   (= `fallbackLng`). Reason: JSON imports widen every value to `string`, so
   TypeScript checks keys but **not** `{{placeholders}}`. With `as const` literal
   types survive and i18next enforces required interpolation params at compile
   time. (`resolveJsonModule` stays on for anything else; don't use it for locales.)
3. **Language resolution order:**
   saved setting (future `meta_v1.settings.language` via SaveDriver) →
   `localStorage["tdg.lang"]` → `navigator.languages`/`navigator.language` →
   `"en"`. No URL `?lng=` param (`?seed=` already owns the query string, and
   `history.replaceState` throws on `file://` in some wrappers). No detector
   plugin — a direct `navigator` read is 10 lines and avoids the plugin writing
   its own `i18nextLng` key next to our settings.
4. **The store holds keys + params, never translated strings** (see §4.2).
5. **Rendering goes through a `useT()` hook** that subscribes to
   `store.language`, so the Preact HUD re-renders on language switch. Sim and
   render layer never call `t()` (they render no translatable text today).
6. **Steam nicety (optional, later):** if the wrapper exposes a game-language
   setting, insert it between saved preference and `navigator` detection.

### Rejected alternative: zero-dependency helper
A ~40–80 line custom helper (`Intl.PluralRules` + `Intl.NumberFormat` + `as const`
objects) is viable and would remove all i18next typing boilerplate. Not chosen
because: i18next gives battle-tested CLDR plural rules for future languages
(Slavic/CJK/Arabic), standard interpolation edge cases, translator-tooling
compatibility (Weblate/Crowdin), and built-in placeholder enforcement for ~30 KB
minified. Revisit only if bundle size ever becomes critical.

## 3. Files to create

```
src/i18n/
├── index.ts            # init, detection, t re-export, html lang sync
├── i18next.d.ts        # typed resources (canonical = en)
└── locales/
    ├── en.ts           # canonical, `as const`
    └── de.ts           # typed against en's shape (see below)
```

### 3.1 `src/i18n/index.ts`

```ts
import i18next from "i18next";
import en from "./locales/en.ts";
import de from "./locales/de.ts";

export const SUPPORTED_LANGS = ["en", "de"] as const;
export type Lang = (typeof SUPPORTED_LANGS)[number];

export function isSupportedLang(value: string | null | undefined): value is Lang {
  return value != null && (SUPPORTED_LANGS as readonly string[]).includes(value);
}

export function detectInitialLanguage(): Lang {
  const candidates =
    typeof navigator !== "undefined"
      ? navigator.languages?.length
        ? navigator.languages
        : [navigator.language]
      : [];
  for (const raw of candidates) {
    const code = raw?.toLowerCase().split("-")[0];
    if (isSupportedLang(code)) return code;
  }
  return "en";
}

export function initI18n(initial: Lang): void {
  i18next.init({
    resources: {
      en: { translation: en },
      de: { translation: de },
    },
    lng: initial,
    supportedLngs: [...SUPPORTED_LANGS],
    fallbackLng: "en",
    returnNull: false, // t() returns string, never string | null — strict-TS friendly
    interpolation: { escapeValue: false }, // safe for Preact JSX + canvas fillText, NOT innerHTML
  });
  syncHtmlLang(initial);
}

export function applyI18nLanguage(lng: Lang): void {
  // Synchronous: all resources are bundled inline, no async load.
  void i18next.changeLanguage(lng);
  syncHtmlLang(lng);
}

function syncHtmlLang(lng: Lang): void {
  if (typeof document !== "undefined") document.documentElement.lang = lng;
}

// The instance methods are closure-based, detaching is safe; if a future
// i18next version ever changes that, call i18next.t(...) at call sites.
export const t = i18next.t;
```

Notes:
- `escapeValue: false` is fine because every render path is Preact JSX (auto-
  escapes) or `canvas.fillText`. It becomes unsafe the moment any `t()` output
  touches `innerHTML` — no such code exists; keep it that way.
- `supportedLngs`/`load` guards are cheap insurance even though `lng` is set
  explicitly; they protect against a future caller passing `"de-DE"`.
- When there are 15+ languages someday, switch to dynamic imports
  (`import(\`./locales/${lng}.ts\`)` + `i18next.addResourceBundle(lng, "translation", mod.default)`
  before `changeLanguage`) and keep `en` bundled synchronously so frame 1 never
  flickers. At 2–5 languages this is pointless.

### 3.2 `src/i18n/locales/en.ts` (canonical — skeleton, not the full list)

```ts
export default {
  hud: {
    startWave1: "Start Wave 1",
    nextWave: "Next Wave ({{wave}})",
    max: "MAX",
    levelShort: "LV {{level}}",
    // … every label from hud.tsx
  },
  menu: {
    title: "…",
    noSavedGame: "No saved game",
    copy: "Copy",
    // …
  },
  errors: {
    notEnoughGold: "Not enough gold.",
    invalidTile: "Cannot build there.",
    occupied: "Tile occupied.",
    maxTier: "Already at max tier.",
    // … exactly the 8 cases of reason() in main.tsx
  },
  toasts: {
    built: "{{name}} built.",
    upgraded: "Upgraded to Lv {{level}}!",
    waveCleared: "Wave {{wave}} cleared! +{{bonus}}g bonus.",
    selected: "{{name}} (Lv {{level}}) selected.",
    towerSold: "Tower sold.",
    buildingSold: "Building sold.",
    critApplied: "{{item}} applied to {{tower}}.",
    seedApplied: "Seed: {{seed}}",
    // …
  },
  entities: {
    // Convention-based lookup: entities.<kind>.<defId> — keeps data/types.ts
    // untouched (it stays sim-facing data) while HUD code resolves display
    // names via t(`entities.${kind}.${defId}`).
    towers: { cannon: "Cannon", sniper: "Sniper", bomber: "Bomber", frost: "Frost" },
    buildings: { guardPost: "Guard Post", outpost: "Outpost", campfire: "Campfire" },
    enemies: { grunt: "Grunt", runner: "Runner", tank: "Tank", boss: "Boss" },
    npcs: { guard: "Guard", raider: "Raider", fireThrower: "Fire Thrower" },
    maps: { openFields: "Open Fields" /* … */ },
    items: { critChip: "Crit Chip", critCore: "Crit Core" },
  },
  death: { /* … */ },
  legal: { /* later — see §6 */ },
} as const;
```

Plurals use the `count` convention (i18next triggers pluralization **only** on
an option/key literally named `count` — not `wave`/`amount`):

```ts
wavesIncoming_one: "{{count}} wave incoming",
wavesIncoming_other: "{{count}} waves incoming",
```

### 3.3 `src/i18n/locales/de.ts` — compile-time key parity

```ts
import type en from "./en.ts";

// Structural mirror of en: same keys, string values. Missing or extra keys in
// de become compile errors; value typos inside {{tokens}} are caught by the
// parity test (§5).
type DeepString<T> = {
  [K in keyof T]: T[K] extends string ? string : DeepString<T[K]>;
};

const de: DeepString<typeof en> = {
  hud: { startWave1: "Welle 1 starten", /* … */ },
  // …
};

export default de;
```

### 3.4 `src/i18n/i18next.d.ts` — typed keys + placeholders

```ts
import "i18next";
import type en from "./locales/en.ts"; // canonical = fallbackLng, NOT de

declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "translation";
    returnNull: false;
    resources: {
      translation: typeof en;
    };
  }
}
```

This makes `tsc` reject typos like `t("hud.wavve")` **and** missing/misnamed
`{{placeholders}}` (because `en.ts` preserves literal types via `as const`).
The old draft's claim that plain JSON imports check placeholders was wrong —
JSON values widen to `string`.

## 4. Changes to existing code

### 4.1 `src/main.tsx` — init first

```ts
import { initI18n, resolveInitialLanguage } from "./i18n/index.ts";
// …
initI18n(resolveInitialLanguage()); // top of init(), before anything renders
```

`resolveInitialLanguage()` = stored `tdg.lang` ?? `detectInitialLanguage()`
(small helper living next to the store or in the i18n module; the store's
initial `language` uses the same function so both agree). ESM imports hoist, so
nothing may call `t()` at module-load time — after the refactor below, no module
does (toasts carry keys; only the HUD renders text).

### 4.2 `src/ui/store.ts` — language state + message refactor

```ts
import { applyI18nLanguage, detectInitialLanguage, isSupportedLang, type Lang } from "../i18n/index.ts";

const LANG_KEY = "tdg.lang"; // same naming pattern as tdg_controls_inverted etc.

function loadStoredLang(): Lang | null {
  if (typeof window === "undefined") return null;
  try {
    const v = window.localStorage.getItem(LANG_KEY);
    return isSupportedLang(v ?? undefined) ? (v as Lang) : null;
  } catch {
    return null; // private mode / wrapper restriction — fall through to navigator
  }
}

// UIState additions:
//   language: Lang;
//   setLanguage: (lng: Lang) => void;

// store body:
language: loadStoredLang() ?? detectInitialLanguage(),
setLanguage: (lng) => {
  applyI18nLanguage(lng);
  set({ language: lng });
  try {
    window.localStorage.setItem(LANG_KEY, lng);
  } catch {
    // Private mode etc. — session still works, the choice just isn't kept.
  }
},
```

When StoragePlan lands: on save load, if `meta_v1.settings.language` is set and
supported, call `setLanguage(saved)` — it then outranks localStorage/navigator.
No separate save-state to sync (that was the LanguageDetector trap).

**Message refactor — store keys, never translated strings:**

```ts
export interface LocalizedMessage {
  key: string; // see note below
  params?: Record<string, string | number>;
}

// UIState:
message: LocalizedMessage | null;   // was: string
setMessage: (m: LocalizedMessage | null) => void; // auto-clear timer unchanged (1.6 s)
```

Why: if the player switches language mid-match, already-stored English strings
would stay English. Keys re-render in the new language immediately.

Call-site migration (all in `main.tsx` unless noted):

| Current | New |
| --- | --- |
| `setMessage(reason(res.reason))` | `setMessage({ key: "errors." + reasonKey(res.reason) })` — `reason()` becomes a code→key mapper (it already receives clean sim codes) |
| `` setMessage(`${name} built.`) `` | `{ key: "toasts.built", params: { name: defName(target) } }` |
| `` setMessage(`Upgraded to Lv ${n}!`) `` | `{ key: "toasts.upgraded", params: { level: n } }` |
| `` setMessage(`Wave ${w} cleared! +${b}g bonus.`) `` | `{ key: "toasts.waveCleared", params: { wave: w, bonus: b } }` |
| `` setMessage(`… (Lv ${n}) selected.`) `` | `{ key: "toasts.selected", params: { name, level: n } }` |
| `` setMessage(`Seed: ${v}`) `` | `{ key: "toasts.seedApplied", params: { seed: v } }` |
| `setMessage("Cannot build there.")` etc. | `{ key: "errors.invalidTile" }` … |

HUD render site: `{ui.message ? t(ui.message.key, ui.message.params) : ""}`.

Typing note: `key: string` is the pragmatic choice (i18next renders a missing
key as the key itself — visible in dev). If compile-time key checking for
messages is wanted, derive a deep-key union from `typeof en` with a ~6-line
recursive type. Do **not** hand-write key unions (the old draft's
`'hud.waveIncoming' | 'hud.notEnoughGold'` duplicates the schema and rots);
`ParseKeys<'translation'>` from the old draft is not a stable public API — skip
it. The parity test (§5) covers drift either way.

`defName(kind, defId)` helper: `t(\`entities.${kind}.${defId}\`)` with a
fallback to the raw `displayName` from `data/types.ts` (which stays as-is —
it's sim-facing data and the dev DebugPanel uses it).

### 4.3 `src/ui/hud.tsx` — `useT()` hook

```tsx
import { t } from "../i18n/index.ts";
import { useUI } from "./store.ts";

function useT() {
  // Subscribing to store.language re-renders the HUD on every switch —
  // no Provider, no compat layer needed.
  useStore((s) => s.language);
  return t;
}
```

**Rule: every component (or hook) that calls `t()` must call `useT()` first** —
otherwise it renders stale text after a language switch. Today that's only
`HUD` itself (one call site covers the whole tree since everything renders
inside it).

### 4.4 Language switcher UI

One row in the main menu (same markup pattern as the Controls row): `EN | DE`
buttons calling `useUI.getState().setLanguage(lng)`. Live-switches even while a
run is paused; thanks to the key-based store, every open panel/toast updates.

### 4.5 `index.html`

`<html lang="en">` stays as the static default; `initI18n`/`applyI18nLanguage`
keep `document.documentElement.lang` in sync at runtime (screen readers; also
prevents browsers offering to machine-translate the canvas page).

## 5. Locale parity test (`src/i18n/i18n.test.ts`, `node --test`)

`tsc` can't catch a typo inside a `{{token}}` in `de.ts` (values are plain
strings there) or a dropped plural variant. A ~30-line test, same runner as
`sim.test.ts`:

1. Flatten both locale trees to dotted key paths; assert the key sets are
   identical in both directions (catches missing/extra keys and `_one`/`_other`
   drift).
2. For every key, extract `{{token}}` names via `/\{\{(\w+)\}\}/g`; assert the
   token sets match between en and de.
3. Assert no empty-string values.

## 6. Guardrails & specifics

- **Damage-popup glyph atlas is ASCII-numbers-only** (`0-9 ! - K M . +`). It has
  **no comma and no letters**: never run popup numbers through
  `Intl.NumberFormat` — German `1,5K` / `1.200` would render missing glyphs or
  flip decimal/thousand separators. Keep compact ASCII formatting (`1.5K`) in
  the GPU path, explicitly.
- **Future word popups** (FrostPlan's FROZEN / resist cue, any "IMMUNE") belong
  in the Preact HUD overlay, **not** in the numeric atlas.
- **`escapeValue: false` boundary:** JSX and `fillText` are safe; `innerHTML`
  would not be. No current or planned code path does this.
- **Legal/privacy modal** (~150 lines of GDPR text in `hud.tsx`): put it in a
  `legal.*` namespace LAST. German is the authoritative locale (Austrian
  operator); any English translation of legal text should be reviewed. Low
  priority, do not block on it.
- **German text expansion:** DE strings run ~20–35 % longer than EN. Check HUD
  badges/buttons/float panels once with DE active; add padding or let CSS wrap
  where needed.
- **Number formatting (optional, later):** HUD shows `toFixed(1)` ranges and
  integer gold/lives. `Intl.NumberFormat` with the resolved language is a nice
  touch (1,5 vs 1.5) but purely cosmetic — not in the first pass.
- **Obfuscation:** the obfuscator only touches `src/sim/**` (verified in
  `vite.config.ts`). `src/i18n` and `src/ui` stay clean, so dynamic key lookups
  and locale objects are never mangled. Keep `src/sim` locale-free forever:
  it emits IDs/enums/codes + numeric params only (already true today).
- **Out of scope:** `DebugPanel.tsx` (dev-only, dead-code eliminated via
  `import.meta.env.DEV`), seed normalization (already umlaut-aware: ÄÖÜẞ),
  RTL layouts (a future concern only if Arabic/Hebrew is added — would need a
  `dir` attribute + layout pass).

## 7. Deleted from the old draft (and why)

| Old suggestion | Verdict |
| --- | --- |
| `react-i18next` + "React-HUD" throughout | **Wrong stack.** Project is Preact 11; compat aliasing would add overhead and version-skew risk for zero gain. Dropped; `useT()` replaces it. |
| `i18next-browser-languagedetector` | **Dropped.** Direct `navigator` read + explicit store persistence is simpler, avoids the plugin's separate `i18nextLng` storage key, and avoids cookie/query probing friction in file:// WebViews, Capacitor and Steam wrappers. |
| `i18next-http-backend` for lazy loading | **Dropped (old draft already rejected it — conclusion kept).** Full string set is ~10–25 KB JSON; fetching from `public/` breaks path/CORS assumptions on itch.io-style static hosts and definitely on file:// wrappers; inline bundling means zero key-flicker on frame 1. |
| Three.js section: `rebuildLabels()`, CanvasTexture disposal, MSDF atlases, `languageChanged` listeners in render code | **Not applicable.** There is no translatable 3D text; popups are a numeric GPU glyph atlas. Replaced by the atlas comma/letter trap (§6) + "future word popups go to the HUD" rule. |
| "JSON imports type-check `{{placeholders}}`" | **Factually wrong** — JSON values widen to `string`. Fixed via `.ts` + `as const` (§3.2/§3.4) + parity test (§5). |
| `i18next.d.ts` typed against `de` while `fallbackLng: 'en'` | **Wrong canonical.** Typed against `en` now; `de` gets structural parity via `DeepString<typeof en>`. |
| Hand-written `GameNotice` key union; `ParseKeys<'translation'>` | **Dropped.** Manual unions duplicate the schema; `ParseKeys` is not a stable public export. `key: string` + parity test instead. |
| `?lng=` URL syncing | **Dropped.** Settings persistence covers it; `?seed=` already owns the query string and `replaceState` throws on some file:// wrappers. |
| `document.fonts.ready` before baking CanvasTexture labels | **N/A today** (no text textures). Revisit only if 3D word labels ever appear. |
| `/public/locales/...` path claim, "drei Details" vs 4 points, `store.tsx` (file is `store.ts`) | Minor inaccuracies — moot after this rewrite. |

**Kept from the old draft** (verified still correct): bundle locales instead of
HTTP-fetching; store keys not strings (now concretely applied to `message`);
language switch must re-render non-React UI (solved by `useT()` + store);
`returnNull: false`; `<html lang>` sync; German-expansion caution; `escapeValue`
boundary; init before anything calls `t()`.

## 8. Work phases

1. **Scaffold** — `npm i i18next`; create `src/i18n/` (index, d.ts, en.ts,
   de.ts with a minimal smoke namespace); `initI18n()` at the top of `main.tsx`;
   verify `tsc` passes and a debug `t()` render works.
2. **Store** — `language`/`setLanguage` + `tdg.lang` persistence; message
   refactor to `{ key, params }`; migrate every `setMessage` call site and
   `reason()` to keys.
3. **String extraction** — move all `hud.tsx` strings into `en.ts` namespaces
   (`hud.*`, `menu.*`, `death.*`, `errors.*`, `toasts.*`, `entities.*`); add
   `useT()`; replace literals; add `defName()` helper.
4. **Switcher** — EN/DE row in the main menu; confirm live switch mid-run
   (open panels, toasts, death screen all update).
5. **Tests** — parity test (§5) wired into `npm test`.
6. **Optional / later** — `legal.*` namespace (reviewed translation),
   `Intl.NumberFormat` for HUD numbers, SaveDriver `meta_v1` integration,
   additional languages (dynamic `addResourceBundle` path, §3.1), Steam
   wrapper language setting.
