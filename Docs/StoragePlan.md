The best approach is a small async Storage Driver (SaveDriver) that writes compact, versioned JSON payloads (~2–4 KB) to IndexedDB + localStorage mirror in browsers, and automatically switches to native Android storage when running inside an APK wrapper.

Why Raw Browser Storage Alone Isn't Enough for an APK
How your save data behaves depends on how you package the APK:

Capacitor / Cordova / Tauri (Embedded Android WebView): Android's WebView supports IndexedDB and localStorage, but it ignores navigator.storage.persist(), some OEM devices clear WebView storage when users tap "Clear Cache," and switching local server schemes (http://localhost vs https://localhost) changes the origin and orphans saves.

TWA / PWABuilder (Trusted Web Activity): Runs full Chrome, so IndexedDB + storage.persist() work normally—but requires your game to be hosted over HTTPS.

Routing saves through a 3-method driver solves both: in the browser it uses IndexedDB, and inside a Capacitor APK it uses @capacitor/preferences (which writes to native Android SharedPreferences, survives cache clears, and automatically syncs via Android Auto Backup).

Recommended src/save/ Architecture
Because your simulation saves between waves (not mid-frame), you don't need to dump raw multi-megabyte bitECS buffers. Storing the deterministic state (mapId, wave, gold, lives, rngState, and the placed towers[] list) keeps every save under 4 KB:

Plaintext
src/save/
├── driver.ts       # Platform bridge: Capacitor Native -> IndexedDB -> localStorage
└── saveManager.ts  # meta_v1, active_run_v1, migrations, Base64 transfer codes
1. Cross-Platform Storage Driver (src/save/driver.ts)
Zero external dependencies required to start—it runs in PC/mobile browsers immediately and automatically activates native Android storage once @capacitor/preferences is installed:

TypeScript
export interface SaveDriver {
  get(key: string): Promise<string | null>;
  set(key: string, value: string): Promise<void>;
  remove(key: string): Promise<void>;
}

// 1. Native APK Bridge (Capacitor SharedPreferences on Android)
function createCapacitorDriver(): SaveDriver | null {
  const cap = (window as unknown as {
    Capacitor?: {
      isNativePlatform?: () => boolean;
      Plugins?: {
        Preferences?: {
          get(o: { key: string }): Promise<{ value: string | null }>;
          set(o: { key: string; value: string }): Promise<void>;
          remove(o: { key: string }): Promise<void>;
        };
      };
    };
  }).Capacitor;

  const prefs = cap?.isNativePlatform?.() ? cap.Plugins?.Preferences : undefined;
  if (!prefs) return null;

  return {
    get: async (key) => (await prefs.get({ key })).value ?? null,
    set: async (key, value) => prefs.set({ key, value }),
    remove: async (key) => prefs.remove({ key }),
  };
}

// 2. Browser Driver (IndexedDB primary + localStorage mirror for crash safety)
function createBrowserDriver(dbName = "td_save_db", storeName = "kv"): SaveDriver {
  let dbPromise: Promise<IDBDatabase> | null = null;

  const openDb = () => {
    if (!dbPromise) {
      dbPromise = new Promise((resolve, reject) => {
        const req = indexedDB.open(dbName, 1);
        req.onupgradeneeded = () => req.result.createObjectStore(storeName);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    }
    return dbPromise;
  };

  return {
    async get(key) {
      try {
        const db = await openDb();
        const val = await new Promise<string | undefined>((resolve, reject) => {
          const tx = db.transaction(storeName, "readonly");
          const req = tx.objectStore(storeName).get(key);
          req.onsuccess = () => resolve(req.result as string | undefined);
          req.onerror = () => reject(req.error);
        });
        if (val !== undefined) return val;
      } catch {
        // Fall through to localStorage (e.g. private browsing)
      }
      try {
        return localStorage.getItem(key);
      } catch {
        return null;
      }
    },

    async set(key, value) {
      // Mirror to localStorage synchronously so sudden tab/app kills don't lose meta progress
      try {
        localStorage.setItem(key, value);
      } catch {
        // Ignore quota errors on restricted webviews
      }
      try {
        const db = await openDb();
        await new Promise<void>((resolve, reject) => {
          const tx = db.transaction(storeName, "readwrite");
          tx.objectStore(storeName).put(value, key);
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
      } catch {
        // Already mirrored to localStorage
      }
    },

    async remove(key) {
      try {
        localStorage.removeItem(key);
      } catch {}
      try {
        const db = await openDb();
        await new Promise<void>((resolve, reject) => {
          const tx = db.transaction(storeName, "readwrite");
          tx.objectStore(storeName).delete(key);
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
      } catch {}
    },
  };
}

export function createSaveDriver(): SaveDriver {
  // Request persistent storage on web/PWA (harmless no-op in WebView)
  navigator.storage?.persist?.().catch(() => {});
  return createCapacitorDriver() ?? createBrowserDriver();
}
2. Versioned Save Manager + Transfer Codes (src/save/saveManager.ts)
Handles meta vs. active_run, schema migrations, and UTF-8-safe Base64 export/import so players can move progress between PC browser, mobile browser, and APK without accounts:

TypeScript
import { createSaveDriver } from "./driver.ts";
import type { TargetingMode } from "../data/types.ts";

const META_KEY = "td_meta_save";
const RUN_KEY = "td_active_run";
const CURRENT_VERSION = 1;

export interface MetaSave {
  unlockedTowers: string[];
  upgrades: Record<string, number>;
  levelStars: Record<string, number>;
  settings: { sfxVolume: number; musicVolume: number; highQuality: boolean };
}

export interface PlacedTowerSave {
  col: number;
  row: number;
  defId: string;
  tier: number;
  targeting: TargetingMode;
  totalInvested: number;
}

export interface RunSnapshot {
  mapId: string;
  wave: number;
  gold: number;
  lives: number;
  rngState: number; // mulberry32 seed/state for deterministic wave resume
  towers: PlacedTowerSave[];
  savedAt: number;
}

interface Envelope<T> {
  version: number;
  data: T;
}

const DEFAULT_META: MetaSave = {
  unlockedTowers: ["cannon", "sniper"],
  upgrades: {},
  levelStars: {},
  settings: { sfxVolume: 0.8, musicVolume: 0.5, highQuality: true },
};

function migrateMeta(raw: Envelope<unknown>): MetaSave {
  // Add sequential migrations here when CURRENT_VERSION increments:
  // if (raw.version === 1) { ... raw.version = 2; }
  return { ...DEFAULT_META, ...(raw.data as Partial<MetaSave>) };
}

export class SaveManager {
  private driver = createSaveDriver();

  async loadMeta(): Promise<MetaSave> {
    const raw = await this.driver.get(META_KEY);
    if (!raw) return structuredClone(DEFAULT_META);
    try {
      const parsed = JSON.parse(raw) as Envelope<unknown>;
      return migrateMeta(parsed);
    } catch {
      return structuredClone(DEFAULT_META);
    }
  }

  async saveMeta(data: MetaSave): Promise<void> {
    const payload: Envelope<MetaSave> = { version: CURRENT_VERSION, data };
    await this.driver.set(META_KEY, JSON.stringify(payload));
  }

  async loadRun(): Promise<RunSnapshot | null> {
    const raw = await this.driver.get(RUN_KEY);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw) as Envelope<RunSnapshot>;
      return parsed.version === CURRENT_VERSION ? parsed.data : null;
    } catch {
      return null;
    }
  }

  async saveRun(data: RunSnapshot): Promise<void> {
    const payload: Envelope<RunSnapshot> = { version: CURRENT_VERSION, data };
    await this.driver.set(RUN_KEY, JSON.stringify(payload));
  }

  async clearRun(): Promise<void> {
    await this.driver.remove(RUN_KEY);
  }

  // Account-free transfer between PC browser <-> Mobile browser <-> Android APK
  async exportMetaCode(): Promise<string> {
    const meta = await this.loadMeta();
    const json = JSON.stringify({ version: CURRENT_VERSION, data: meta });
    const bytes = new TextEncoder().encode(json);
    let bin = "";
    for (const b of bytes) bin += String.fromCharCode(b);
    return btoa(bin);
  }

  async importMetaCode(code: string): Promise<MetaSave> {
    const bin = atob(code.trim());
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    const parsed = JSON.parse(new TextDecoder().decode(bytes)) as Envelope<unknown>;
    if (typeof parsed.version !== "number" || !parsed.data) {
      throw new Error("Invalid save code");
    }
    const migrated = migrateMeta(parsed);
    await this.saveMeta(migrated);
    return migrated;
  }
}
Packaging Checklist When You Build the APK
Best Wrapper Choice: Use Capacitor (@capacitor/core, @capacitor/android, @capacitor/preferences nstall the haptic feedback plugin for Capacitor). It wraps your existing dist/ Vite output offline with zero changes to your Three.js/Preact code, and createCapacitorDriver() above activates automatically.

Lock androidScheme: 'https' in capacitor.config.ts: Even with native Preferences, keeping server: { androidScheme: 'https' } ensures WebGL2/WebGPU, audio unlock, and IndexedDB all run in a secure context inside the APK.

Save Triggers:

Call saveRun() at the end of every wave and inside document.addEventListener("visibilitychange", ...) (plus Capacitor's appStateChange pause event on Android).

Call clearRun() on victory or defeat so completed matches don't prompt to resume.

Call saveMeta() immediately on level completion, star gain, or upgrade purchase.


addition improvement suggestion:

The core architecture is solid—splitting meta vs. active_run, keeping saves deterministic and tiny (~2–4 KB), and routing through a 3-method async SaveDriver is the right pattern for Web + Android APK. However, there are several real bugs in both snippets and one gameplay-breaking trigger bug in the checklist that you should fix before implementing.

1. Bugs in src/save/driver.ts
Stale-mirror rollback bug (defeats the mirror's purpose): Suppose set() writes v2 to localStorage, then the browser kills the tab before IndexedDB finishes tx.oncomplete (or IDB fails). Next launch, get() reads IDB first, gets val !== undefined (the older v1 save), and silently drops v2. Same thing on remove() if localStorage.removeItem() succeeds and IDB fails—the cleared run resurrects.

Fix: Stamp every write with a monotonic revision/timestamp (e.g. a small wrapper { rev, value }), read both IDB and localStorage on get(), and return whichever has the higher rev (using a { rev, deleted: true } tombstone on remove() instead of deleting the key outright—or skip IDB entirely while payloads stay ~4 KB, since localStorage handles 2–4 KB reliably on its own).

Permanently rejected dbPromise: If indexedDB.open() rejects once (transient lock, blocked upgrade, private mode hiccup), dbPromise stays rejected for the entire session. Reset dbPromise = null inside onerror, and handle onblocked plus db.onversionchange = () => { db.close(); dbPromise = null; }.

Missing tx.onabort: In set() and remove(), an aborted IDB transaction (e.g., quota error) doesn't always reject via tx.onerror alone, which can leave the returned Promise hanging. Reject on tx.onabort too.

Silent total write failure: set() swallows errors from both localStorage and IndexedDB and resolves cleanly, so the game thinks progress saved even when storage is completely blocked. Track whether at least one backend succeeded and throw if both failed so the UI can warn the player.

No per-key write serialization: Rapid calls (saveRun() → clearRun() on victory, or back-to-back upgrade purchases) run concurrently. If an older write resolves after a newer one (or after remove()), it silently overwrites newer progress or resurrects a cleared run. Add a small per-key promise queue.

Unstable Capacitor detection & SSR/test safety:

Accessing window, navigator, indexedDB, and localStorage directly throws ReferenceError if a Vitest/Node unit test ever imports saveManager.ts. Guard typeof window === "undefined".

Probing window.Capacitor.Plugins.Preferences only works once the native bridge has injected it and @capacitor/preferences is synced (npx cap sync android). Once you add the package, preferring import { Preferences } from "@capacitor/preferences" (when Capacitor.isNativePlatform()) avoids fragile duck-typing and gives real TS types.

2. Bugs in src/save/saveManager.ts
Shallow merge in migrateMeta() wipes new nested fields:

TypeScript
return { ...DEFAULT_META, ...(raw.data as Partial<MetaSave>) };
If v2 adds settings.showDamageNumbers or settings.language, loading a v1 save replaces the whole settings object with the v1 object, making new fields undefined. Merge nested objects explicitly (settings: { ...DEFAULT_META.settings, ...raw.settings }) and sanitize field types/ranges (Array.isArray, clamping volumes 0..1).

No future-version guard: If a user rolls back or loads a v2 save on a v1 build, migrateMeta() silently loads it as v1—and the next saveMeta() overwrites the v2 save, destroying new fields. Check parsed.version > CURRENT_VERSION and refuse to load/overwrite it.

Corrupted saves get silently wiped: If JSON.parse() fails once, loadMeta() returns DEFAULT_META; the next volume tweak or wave finish overwrites the raw save forever. Back up the raw broken string under a separate key (e.g. td_meta_save_corrupt) or return a status flag so the UI can warn the user before overwriting.

exportMetaCode() / importMetaCode() hardening:

Standard Base64 (+, /, =) breaks easily in chat apps/URLs, and .trim() won't strip line breaks inserted in the middle of a pasted code. Strip all whitespace (code.replace(/\s+/g, "")) and consider Base64URL + a short prefix/checksum (TD1:<payload>.<checksum>) plus a max input length check (e.g., 64 KB).

!parsed.data allows parsed.data to be an array ([]), number, or string. Verify typeof parsed.data === "object" && parsed.data !== null && !Array.isArray(parsed.data) and Number.isInteger(parsed.version) && parsed.version >= 1.

Device-local settings on import: Importing a transfer code from PC → phone will overwrite mobile highQuality: false and phone audio volumes with PC settings. Consider letting import preserve local settings by default.

Stale export: exportMetaCode() reads from disk via loadMeta() rather than taking the live in-memory meta, so unsaved changes wouldn't be included.

Compatibility & TS details:

structuredClone() works on modern Chrome/WebView, but older Android WebViews can lack it—a small manual clone helper (cloneDefaultMeta()) removes that risk completely.

Check your .ts import extensions ("./driver.ts", "../data/types.ts"): they require allowImportingTsExtensions in tsconfig.json and may conflict with the rest of src/ if it uses extensionless imports.

3. Critical Gameplay Bug: Mid-Wave visibilitychange Saves
Your RunSnapshot only stores between-wave state (mapId, wave, gold, lives, rngState, towers[]—no active enemies, projectiles, or DoTs). Yet the checklist says:

Call saveRun() at the end of every wave and inside document.addEventListener("visibilitychange", ...) (plus Capacitor's appStateChange).

If you snapshot the live simulation on visibilitychange mid-wave, the player saves mid-wave gold/lives/towers with the current wave number—replaying the wave on resume either dupes gold/upgrades or double-penalizes lost lives.

Fix: Maintain an immutable lastSafeCheckpoint: RunSnapshot | null (captured strictly at wave end / clean prep phase). On visibilitychange / appStateChange, only flush that clean checkpoint (if dirty)—and clear both the checkpoint and dirty flag on clearRun() so a subsequent background event doesn't re-write a completed run. Note also that async IDB writes started inside visibilitychange are frequently killed on tab close before completing; saving immediately at every wave end (and prep-phase build/sell) is your real safety net, with the localStorage mirror helping during sudden kills.

4. Missing Fields in RunSnapshot & MetaSave
mapSeed / generation seed: If your maps support procedural/shareable ?seed= URLs, mapId alone can't recreate the map.

balanceVersion / rulesVersion: A single rngState (rngState >>> 0) only resumes deterministically if the sim makes the exact same RNG calls in the exact same order. Changing a wave table or enemy mechanic breaks rngState resume—version-check it (and notify the player once if an old run is intentionally discarded on update).

Tower determinism details: Placement order (if targeting tie-breaks depend on insertion order), upgrade branch/path (if any), and separate rngState streams if mapgen and combat use different RNGs.

settings.language: Keep the chosen i18next language inside MetaSave.settings (or sync explicitly) so it transfers with the save code instead of splitting across two storage keys.

No migrateRun(): Returning null when parsed.version !== CURRENT_VERSION is reasonable for ephemeral active runs—just state that explicitly and show a one-time notice instead of silently dropping an unfinished run.

5. Packaging Checklist Corrections
Typos: "your Three.js/Preact code" (confirm whether you meant React), and @capacitor/preferences nstall the haptic feedback plugin for Capacitor.

Capacitor androidScheme: 'https': Good to pin explicitly in capacitor.config.ts—just note changing it after launch orphans WebView storage (while native Preferences survives scheme changes).

SharedPreferences reality check: @capacitor/preferences survives Android "Clear Cache", not "Clear Storage / Clear Data" or uninstalls unless Android Auto Backup succeeds (which is best-effort, requires cloud backup enabled, and is disabled if android:allowBackup="false"). Keep the transfer code as your real backup/cross-device path. Also keep SharedPreferences payloads small (<100 KB total), since Android loads the XML file into memory on first read—switch to @capacitor/filesystem if you ever add replays or big snapshots.

Double-firing on Android: Backgrounding fires both visibilitychange and appStateChange({ isActive: false }). Your per-key write queue + dirty flag keeps that harmless.

6. Tightened Core Fixes
TypeScript
// 1. Per-key write queue + revision-aware mirror helper (driver.ts)
interface StoredEntry {
  rev: number;
  value: string | null; // null = tombstone from remove()
}

export function createSerializedDriver(inner: SaveDriver): SaveDriver {
  const queues = new Map<string, Promise<unknown>>();
  const enqueue = <T>(key: string, task: () => Promise<T>): Promise<T> => {
    const prev = queues.get(key) ?? Promise.resolve();
    const next = prev.catch(() => {}).then(task);
    queues.set(key, next.finally(() => {
      if (queues.get(key) === next) queues.delete(key);
    }));
    return next;
  };
  return {
    get: (key) => enqueue(key, () => inner.get(key)),
    set: (key, value) => enqueue(key, () => inner.set(key, value)),
    remove: (key) => enqueue(key, () => inner.remove(key)),
  };
}

// 2. IDB open helper that recovers from errors & version changes
const openDb = () => {
  if (!dbPromise) {
    dbPromise = new Promise<IDBDatabase>((resolve, reject) => {
      const req = indexedDB.open(dbName, 1);
      req.onupgradeneeded = () => req.result.createObjectStore(storeName);
      req.onsuccess = () => {
        const db = req.result;
        db.onversionchange = () => { db.close(); dbPromise = null; };
        resolve(db);
      };
      req.onerror = () => { dbPromise = null; reject(req.error); };
      req.onblocked = () => { dbPromise = null; reject(new Error("IDB blocked")); };
    });
  }
  return dbPromise;
};
(Note: in set() and remove(), store JSON.stringify({ rev: ++lastRevOrNow, value }) in both backends—using Math.max(Date.now(), lastRev + 1) so same-millisecond writes stay ordered—compare rev on get(), attach tx.onabort, and throw if both backends fail. On importMetaCode, reject parsed.version > CURRENT_VERSION, strip whitespace with code.replace(/\s+/g, ""), validate plain object shape, and deep-merge settings.)

---

## Implementation Status (MasterPlan M1 — Completed)

- `src/save/driver.ts`: Implemented `SaveDriver` with `createSerializedDriver` (per-key promise queue), `createCapacitorDriver`, `createBrowserDriver` (IndexedDB primary + localStorage mirror via `createMirroredDriver` with monotonic `rev` stamps and `null` tombstones), IDB `onerror`/`onblocked`/`onversionchange`/`tx.onabort` recovery, SSR/Node `typeof window` guards, and error propagation when all backends fail.
- `src/save/saveManager.ts`: Implemented `SaveManager` with `MetaSave` (`settings` incl. `language` & `highQuality`), `RunSnapshot` (`worldId`, `mapId`, `mapSeed`, `seedText`, `balanceVersion`, `towers`, `buildings`, `critItems`, `stats`, `rngState`), deep-merge migration, future-version write lock, corrupt-save backup (`*_corrupt`), `TD1:<base64url>.<checksum>` transfer codes, and `lastSafeCheckpoint` / `flushCheckpoint()` / `clearRun()`.
- `src/sim/saveState.ts`: Implemented headless `captureRunSnapshot` and `restoreRunFromSnapshot` (preserves tower insertion order, targeting, crit bonuses, buildings, blocker registry, garrison, crit items, stats, and `rngState`).
- `src/main.tsx`, `src/ui/store.ts`, `src/ui/hud.tsx`, `src/i18n/locales/{en,de}.ts`: Wired boot load (`meta_v1` + `active_run_v1`), `D1` settings/language sync, `D3` single `visibilitychange` + Capacitor `appStateChange` checkpoint flush, `D4` wave-boundary & prep-phase saves, `Continue` button + `TD1:` copy/import UI.
- `capacitor.config.ts`: Pinned `server.androidScheme: 'https'`.
- `src/save/save.test.ts`: Added 9 unit tests; `npm run typecheck`, `npm test` (87/87), and `npm run build` all pass.

---

## Transfer Code Extension — Run-in-Code (TD1, no backward compat)

### Goal
Extend the `TD1:` transfer code so it carries the **active run** alongside meta
progress, enabling cross-device resume (PC browser → mobile browser → APK).
Keep the `TD1:` prefix and `CURRENT_VERSION = 1`; old meta-only codes are
**not** backward-compatible (they are rejected as invalid — intentional).

### What the code now carries
Payload shape changes from `{ version, data: meta }` to:
```json
{ "version": 1, "data": { "meta": MetaSave, "run": RunSnapshot | null } }
```
`RunSnapshot` already holds the full deterministic resume state, so **seed and
RNG are included**:
- `mapSeed` (numeric seed) + `seedText` (shareable seed string)
- `rngState` (mulberry32 uint32 — deterministic wave resume)
- `worldId`, `mapId`, `balanceVersion`
- `wave`, `gold`, `lives`
- `towers[]` (insertion order, tier, targeting, crit bonuses)
- `buildings[]` (tier, totalInvested)
- `critItems`, `stats` (damage by dot/element, crit chance/boost, …)
- `savedAt`

### Design decisions
1. **Prefix stays `TD1:`** — no `TD2:`. The payload shape change is internal;
   the prefix/checksum scheme is unchanged.
2. **No backward compat** — meta-only v1 codes (`data` = meta directly) fail the
   new `data.meta` shape check and throw `"Invalid save code meta payload"`.
3. **`run` is nullable** — exporting with no safe run yields `run: null`
   (meta-only export still works). Import treats `null`/absent run as meta-only.
4. **Version stays 1** — `CURRENT_VERSION` is not bumped, so device-local
   `meta_v1` / `active_run_v1` saves are unaffected (no migration churn).
5. **Settings preserved on import** — `preserveLocalSettings` defaults `true`,
   so imported meta keeps the *device's* audio/graphics/language settings.

### Implementation

#### `src/save/saveManager.ts`
- New types:
  ```ts
  export interface TransferPayload {
    version: number;
    data: { meta: MetaSave; run: RunSnapshot | null };
  }
  export interface ImportResult {
    meta: MetaSave;
    run: RunSnapshot | null;
  }
  ```
- `exportMetaCode(liveMeta?: MetaSave, liveRun?: RunSnapshot | null): string`
  — serializes `{ version, data: { meta, run } }`; clones the run via the
  existing `cloneRunSnapshot`. `liveRun` optional (null → meta-only).
- `importMetaCode(code, opts)` → returns `ImportResult` (was `Promise<MetaSave>`):
  - validates the `{ meta, run }` shape: `data.meta` must be a plain object
    (→ `migrateMeta`); `data.run` must be `null`/absent or pass
    `isValidRunSnapshotShape` (→ `cloneRunSnapshot`).
  - still saves meta (`saveMeta`), still preserves local settings by default.
  - returns `{ meta, run }`; the **caller** persists `run` device-locally.

#### `src/main.tsx`
- `onExportSaveCode`: build the run to embed —
  - if mid-run and safe (`ctx.betweenWaves && !ctx.victory && ctx.lives > 0`):
    `captureRunSnapshot(sim, ctx, runSeed.value, BALANCE_VERSION)` (fresh);
  - else fall back to `pendingSavedRun` (last safe checkpoint);
  - else `null`.
  Pass to `saveManager.exportMetaCode(undefined, run)`.
- `onImportSaveCode`: on success with `res.run`:
  - `pendingSavedRun = res.run`;
  - `useUI.getState().setSavedRun({ mapId, seed, waveIndex, gold, lives })`
    so the main-menu "Saved Run" row + **Continue** button appear;
  - `saveManager.captureCheckpoint(res.run)` so a later background flush
    re-saves it;
  - toast `toasts.saveCodeImportedRun` (or `saveCodeImported` when meta-only).

#### `src/i18n/locales/{en,de}.ts`
- Add `toasts.saveCodeImportedRun`:
  - en: "Save code imported — run ready. Tap Continue to resume."
  - de: "Speichercode importiert — Spielstand bereit. Tippe auf Fortsetzen."

### UX after import
1. User copies code on device A (mid-run) → `TD1:…` includes meta + run.
2. User pastes + imports on device B → meta applied (unlocks/upgrades/stars),
   run stored device-locally, **"Saved Run: Wave X · Yg · Map" + Continue**
   appears in the main menu.
3. User taps **Continue** → `onContinueSavedRun` rebuilds `ctx` with
   `buildContext(worldId, { gold, lives, seed: mapSeed, rngState })` +
   `restoreRunFromSnapshot` → all towers, buildings, wave, gold, and RNG state
   are restored exactly.

### Tests (`src/save/save.test.ts`)
- Round-trip test updated for the `ImportResult` shape (`imported.meta.*`), and
  asserts `imported.run === null` for a meta-only export.
- New test: export with a `RunSnapshot` → import preserves `mapSeed`, `seedText`,
  `rngState`, `wave`, `gold`, `lives`, and `towers[]` (defId/tier).
- Checksum / prefix / length guards unchanged.

### Checklist
- [x] `npm run typecheck`
- [x] `npm test` (88/88)
- [x] `npm run build`
- [ ] Rebuild `dist/` + `npx cap sync android` for the APK (run after build).
---

## Per-World Save Slots (run saved independently per world)

### Goal
Previously a single `td_active_run` slot held the one active run, so switching
worlds clobbered the run of the world you left. Each world now keeps its own
saved run; switching worlds no longer overwrites another world's progress.

### Key scheme (`src/save/saveManager.ts`)
- `runKey(worldId) = ${RUN_KEY}:${worldId}` (exported so tests can build keys).
- Corrupt backup is per-world too: `runCorruptKey(worldId) = ${RUN_CORRUPT_BACKUP_KEY}:${worldId}`.
- `RUN_KEY` / `RUN_CORRUPT_BACKUP_KEY` constants unchanged (now only used as
  prefixes inside the helpers).

### SaveManager API
- `loadRunResult(worldId)` / `loadRun(worldId)` — read `runKey(worldId)`.
- `clearRun(worldId)` — remove `runKey(worldId)`; resets `lastSafeCheckpoint` /
  `checkpointDirty` **only** when `lastSafeCheckpoint?.worldId === worldId`
  (so clearing one world never drops another world's checkpoint).
- `saveRun(snap)` / `flushCheckpoint()` — signatures unchanged; the storage key
  is derived from the snapshot's `worldId` (`runKey(snap.worldId)` /
  `runKey(lastSafeCheckpoint.worldId)`).
- `captureCheckpoint(snap)` unchanged.

### `src/main.tsx`
- `clearActiveRunSave()` → `saveManager.clearRun(activeWorldId)`.
- Boot: `loadRunResult(bootWorldId)` where `bootWorldId = selectedWorldId`
  (default `"plain-01"`); incompatible/corrupt branches `clearRun(bootWorldId)`.
- New `reloadSavedRunForWorld(worldId)`: loads that world's run and refreshes
  `pendingSavedRun` + `setSavedRun` (the menu "Saved Run" row / Continue).
- `onSelectWorld(worldId)`: after `startRunWithWorld(worldId)` it calls
  `reloadSavedRunForWorld(worldId)` so the Saved Run row reflects the newly
  selected world.
- `onImportSaveCode`: on success with a run, also
  `useUI.setState({ selectedWorldId: res.run.worldId })` so the menu matches the
  imported run's world (Continue then resumes that world).

### Boot / world-switch behaviour
- Boot loads the run of the currently selected world (`plain-01` by default);
  there is **no** persisted "last world", so a run saved in another world is
  reached by switching to that world in the menu (its Saved Run row + Continue
  then appear). Deliberate: avoids a boot world vs. initial-`ctx` mismatch.
- Mid-run (paused) world change does not restart or reload (`store.selectWorld`
  only fires `onSelectWorld` when `!canResume`) — unchanged.

### Tests (`src/save/save.test.ts`)
- Existing run tests updated to pass `snap.worldId` to
  `loadRunResult` / `loadRun` / `clearRun`, and the stale-balanceVersion seed now
  writes to `runKey(snap.worldId)`.
- New test: "per-world run slots are independent" — save runs for `plain-01` and
  `fire`, verify each loads its own wave, and clearing one slot leaves the other
  untouched.

### Checklist
- [x] `npm run typecheck`
- [x] `npm test` (89/89)
- [x] `npm run build`
- [ ] Rebuild `dist/` + `npx cap sync android` for the APK (run after build).
