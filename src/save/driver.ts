// Cross-platform async storage driver for TDG saves.
// Priority: Capacitor native Preferences (Android/iOS APK) -> browser (IndexedDB
// primary + localStorage mirror with monotonic revision stamps).
//
// Hardening notes (Docs/StoragePlan.md):
// - SSR/Node-safe: guards `typeof window === "undefined"` so tests can import it.
// - Per-key write queue serializes concurrent get/set/remove calls.
// - Revision-stamped entries ({ rev, value }) prevent stale-mirror rollbacks
//   and tombstones ({ rev, value: null }) prevent cleared runs from resurrecting.
// - IDB open helper resets dbPromise on error/blocked/versionchange.
// - IDB transactions reject on both onerror and onabort.
// - set()/remove() throw when ALL backends fail instead of silently succeeding.

export interface SaveDriver {
  get(key: string): Promise<string | null>;
  set(key: string, value: string): Promise<void>;
  remove(key: string): Promise<void>;
}

interface StoredEntry {
  rev: number;
  value: string | null; // null = tombstone from remove()
}

let lastRev = 0;
function nextRev(): number {
  const now = Date.now();
  lastRev = now > lastRev ? now : lastRev + 1;
  return lastRev;
}

function parseEntry(raw: string | null | undefined): StoredEntry | null {
  if (raw == null) return null;
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      !Array.isArray(parsed) &&
      typeof (parsed as StoredEntry).rev === "number" &&
      Number.isFinite((parsed as StoredEntry).rev) &&
      ((parsed as StoredEntry).value === null || typeof (parsed as StoredEntry).value === "string")
    ) {
      return parsed as StoredEntry;
    }
  } catch {
    // Legacy unwrapped string — treat as rev 0 so any stamped entry wins.
  }
  return { rev: 0, value: raw };
}

function encodeEntry(entry: StoredEntry): string {
  if (entry.rev > lastRev) lastRev = entry.rev;
  return JSON.stringify(entry);
}

function pickLatest(a: StoredEntry | null, b: StoredEntry | null): string | null {
  if (!a && !b) return null;
  if (a && !b) return a.value;
  if (!a && b) return b.value;
  const winner = a!.rev >= b!.rev ? a! : b!;
  return winner.value;
}

/** Per-key promise queue so rapid get/set/remove never race out of order. */
export function createSerializedDriver(inner: SaveDriver): SaveDriver {
  const queues = new Map<string, Promise<unknown>>();
  const enqueue = <T>(key: string, task: () => Promise<T>): Promise<T> => {
    const prev = queues.get(key) ?? Promise.resolve();
    const next = prev.catch(() => {}).then(task);
    const settled = next.catch(() => {}).finally(() => {
      if (queues.get(key) === settled) queues.delete(key);
    });
    queues.set(key, settled);
    return next;
  };
  return {
    get: (key) => enqueue(key, () => inner.get(key)),
    set: (key, value) => enqueue(key, () => inner.set(key, value)),
    remove: (key) => enqueue(key, () => inner.remove(key)),
  };
}

/** In-memory driver for unit tests and SSR environments without storage. */
export function createMemoryDriver(): SaveDriver {
  const map = new Map<string, string>();
  return {
    async get(key) {
      return map.get(key) ?? null;
    },
    async set(key, value) {
      map.set(key, value);
    },
    async remove(key) {
      map.delete(key);
    },
  };
}

interface CapacitorLike {
  isNativePlatform?: () => boolean;
  Plugins?: {
    Preferences?: {
      get(o: { key: string }): Promise<{ value: string | null }>;
      set(o: { key: string; value: string }): Promise<void>;
      remove(o: { key: string }): Promise<void>;
    };
  };
}

/** True when running inside a Capacitor native APK/iOS wrapper. */
export function isCapacitorNative(): boolean {
  if (typeof window === "undefined") return false;
  const cap = (window as unknown as { Capacitor?: CapacitorLike }).Capacitor;
  return Boolean(cap?.isNativePlatform?.());
}

// 1. Native APK Bridge (Capacitor SharedPreferences on Android / UserDefaults on iOS).
function createCapacitorDriver(): SaveDriver | null {
  if (typeof window === "undefined") return null;
  const cap = (window as unknown as { Capacitor?: CapacitorLike }).Capacitor;
  const prefs = cap?.isNativePlatform?.() ? cap.Plugins?.Preferences : undefined;
  if (!prefs) return null;

  return {
    get: async (key) => (await prefs.get({ key })).value ?? null,
    set: async (key, value) => prefs.set({ key, value }),
    remove: async (key) => prefs.remove({ key }),
  };
}

/** Key-value backend interface used to test revision-stamped mirror logic. */
export interface RawKvBackend {
  get(key: string): Promise<string | null>;
  set(key: string, value: string): Promise<void>;
}

/**
 * Combines a fast synchronous-friendly mirror (localStorage) with an async
 * primary store (IndexedDB) using monotonic revision stamps and tombstones.
 */
export function createMirroredDriver(primary: RawKvBackend, mirror: RawKvBackend): SaveDriver {
  const writeEntry = async (key: string, value: string | null): Promise<void> => {
    const encoded = encodeEntry({ rev: nextRev(), value });
    let mirrorOk = false;
    let primaryOk = false;
    let lastError: unknown = null;

    try {
      await mirror.set(key, encoded);
      mirrorOk = true;
    } catch (err) {
      lastError = err;
    }

    try {
      await primary.set(key, encoded);
      primaryOk = true;
    } catch (err) {
      lastError = err;
    }

    if (!mirrorOk && !primaryOk) {
      throw lastError ?? new Error(`Save failed for key "${key}"`);
    }
  };

  return {
    async get(key) {
      let primaryEntry: StoredEntry | null = null;
      let mirrorEntry: StoredEntry | null = null;

      try {
        primaryEntry = parseEntry(await primary.get(key));
      } catch {
        // Fall back to mirror (e.g. private browsing / IDB locked)
      }

      try {
        mirrorEntry = parseEntry(await mirror.get(key));
      } catch {
        // Ignore mirror read error
      }

      const bestRev = Math.max(primaryEntry?.rev ?? 0, mirrorEntry?.rev ?? 0);
      if (bestRev > lastRev) lastRev = bestRev;
      return pickLatest(primaryEntry, mirrorEntry);
    },

    async set(key, value) {
      await writeEntry(key, value);
    },

    async remove(key) {
      await writeEntry(key, null);
    },
  };
}

// 2. Browser Driver (IndexedDB primary + localStorage mirror with revision stamps).
function createBrowserDriver(dbName = "td_save_db", storeName = "kv"): SaveDriver {
  let dbPromise: Promise<IDBDatabase> | null = null;

  const openDb = (): Promise<IDBDatabase> => {
    if (typeof indexedDB === "undefined") {
      return Promise.reject(new Error("IndexedDB unavailable"));
    }
    if (!dbPromise) {
      dbPromise = new Promise<IDBDatabase>((resolve, reject) => {
        let req: IDBOpenDBRequest;
        try {
          req = indexedDB.open(dbName, 1);
        } catch (err) {
          dbPromise = null;
          reject(err);
          return;
        }
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(storeName)) {
            db.createObjectStore(storeName);
          }
        };
        req.onsuccess = () => {
          const db = req.result;
          db.onversionchange = () => {
            db.close();
            dbPromise = null;
          };
          resolve(db);
        };
        req.onerror = () => {
          dbPromise = null;
          reject(req.error);
        };
        req.onblocked = () => {
          dbPromise = null;
          reject(new Error("IndexedDB open blocked"));
        };
      });
    }
    return dbPromise;
  };

  const idbBackend: RawKvBackend = {
    async get(key) {
      const db = await openDb();
      return await new Promise<string | null>((resolve, reject) => {
        const tx = db.transaction(storeName, "readonly");
        const req = tx.objectStore(storeName).get(key);
        req.onsuccess = () => resolve((req.result as string | undefined) ?? null);
        req.onerror = () => reject(req.error);
        tx.onabort = () => reject(tx.error ?? new Error("IndexedDB read aborted"));
      });
    },
    async set(key, value) {
      const db = await openDb();
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(storeName, "readwrite");
        tx.objectStore(storeName).put(value, key);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error ?? new Error("IndexedDB write aborted"));
      });
    },
  };

  const localStorageBackend: RawKvBackend = {
    async get(key) {
      return window.localStorage.getItem(key);
    },
    async set(key, value) {
      window.localStorage.setItem(key, value);
    },
  };

  return createMirroredDriver(idbBackend, localStorageBackend);
}

export function createSaveDriver(): SaveDriver {
  if (typeof window === "undefined") {
    return createSerializedDriver(createMemoryDriver());
  }
  // Request persistent storage on web/PWA (harmless no-op in WebView).
  if (typeof navigator !== "undefined") {
    navigator.storage?.persist?.().catch(() => {});
  }
  return createSerializedDriver(createCapacitorDriver() ?? createBrowserDriver());
}
