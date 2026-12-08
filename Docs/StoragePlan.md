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