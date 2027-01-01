// Versioned Save Manager + UTF-8-safe Base64URL transfer codes.
//
// Design (Docs/StoragePlan.md + Docs/MasterPlan.md D1/D4):
// - Splits meta (`td_meta_save`) vs active run (`td_active_run`).
// - No structuredClone() (manual clone helpers work on older Android WebViews).
// - Deep-merges nested `settings` on migration and sanitizes types/ranges.
// - Future-version guard: refuses to load or overwrite saves from newer builds.
// - Corrupt-save backup: preserves raw broken payload under `*_corrupt` key.
// - Transfer codes: `TD1:<base64url>.<checksum>`, whitespace stripped, max 64 KB,
//   strict shape & version validation, optional preservation of local settings.
// - Checkpoint rule (D4): holds an immutable `lastSafeCheckpoint` captured strictly
//   at wave boundaries / clean prep phase. Backgrounding only flushes that safe
//   checkpoint; clearRun() clears both the checkpoint and dirty flag.

import { createSaveDriver, type SaveDriver } from "./driver.ts";
import type { TargetingMode } from "../data/types.ts";
import { isSupportedLang, type Lang } from "../i18n/index.ts";
import { createStats, type RunStats } from "../sim/stats.ts";

export const META_KEY = "td_meta_save";
export const RUN_KEY = "td_active_run";
export const META_CORRUPT_BACKUP_KEY = "td_meta_save_corrupt";
export const RUN_CORRUPT_BACKUP_KEY = "td_active_run_corrupt";

export const CURRENT_VERSION = 1;
// Bump when wave tables, enemy mechanics, or RNG call order change so stale
// runs are discarded cleanly with a one-time notice instead of desyncing.
export const BALANCE_VERSION = 1;

const TRANSFER_PREFIX = "TD1:";

/** Per-world run slot key: every world keeps its own saved run. */
export function runKey(worldId: string): string {
  return `${RUN_KEY}:${worldId}`;
}

function runCorruptKey(worldId: string): string {
  return `${RUN_CORRUPT_BACKUP_KEY}:${worldId}`;
}
const MAX_TRANSFER_CODE_LENGTH = 65_536; // 64 KB

export interface MetaSettings {
  sfxVolume: number;
  sfxMuted: boolean;
  musicVolume: number;
  musicMuted: boolean;
  highQuality: boolean;
  language: Lang;
}

export interface MetaSave {
  unlockedTowers: string[];
  upgrades: Record<string, number>;
  levelStars: Record<string, number>;
  settings: MetaSettings;
}

export interface PlacedTowerSave {
  col: number;
  row: number;
  defId: string;
  tier: number;
  targeting: TargetingMode;
  critBonusChance: number;
  critBonusBoost: number;
}

export interface PlacedBuildingSave {
  col: number;
  row: number;
  defId: string;
  tier: number;
  totalInvested: number;
}

export interface RunSnapshot {
  worldId: string;
  mapId: string;
  mapSeed: number;
  seedText: string;
  balanceVersion: number;
  wave: number;
  gold: number;
  lives: number;
  rngState: number; // mulberry32 uint32 state for deterministic wave resume
  towers: PlacedTowerSave[]; // insertion order preserved
  buildings: PlacedBuildingSave[];
  critItems: Record<string, number>;
  stats: RunStats;
  savedAt: number;
}

interface Envelope<T> {
  version: number;
  data: T;
}

export type LoadMetaStatus = "ok" | "empty" | "corrupt" | "future-version";
export interface LoadMetaResult {
  status: LoadMetaStatus;
  meta: MetaSave;
}

export type LoadRunStatus = "ok" | "empty" | "corrupt" | "future-version" | "incompatible";
export interface LoadRunResult {
  status: LoadRunStatus;
  run: RunSnapshot | null;
}

// Transfer-code payload: meta + optional active run. `run: null` = meta-only.
export interface TransferPayload {
  version: number;
  data: { meta: MetaSave; run: RunSnapshot | null };
}

// Result of importMetaCode — the caller persists `run` device-locally.
export interface ImportResult {
  meta: MetaSave;
  run: RunSnapshot | null;
}

export const DEFAULT_META: MetaSave = {
  unlockedTowers: ["cannon", "sniper"],
  upgrades: {},
  levelStars: {},
  settings: {
    sfxVolume: 0.8,
    sfxMuted: false,
    musicVolume: 0.5,
    musicMuted: false,
    highQuality: true,
    language: "en",
  },
};

export function cloneDefaultMeta(): MetaSave {
  return {
    unlockedTowers: [...DEFAULT_META.unlockedTowers],
    upgrades: {},
    levelStars: {},
    settings: { ...DEFAULT_META.settings },
  };
}

function cloneMeta(meta: MetaSave): MetaSave {
  return {
    unlockedTowers: [...meta.unlockedTowers],
    upgrades: { ...meta.upgrades },
    levelStars: { ...meta.levelStars },
    settings: { ...meta.settings },
  };
}

function cloneRunSnapshot(snap: RunSnapshot): RunSnapshot {
  return {
    ...snap,
    towers: snap.towers.map((t) => ({ ...t })),
    buildings: snap.buildings.map((b) => ({ ...b })),
    critItems: { ...snap.critItems },
    stats: {
      ...snap.stats,
      damage: {
        ...snap.stats.damage,
        byDot: { ...snap.stats.damage.byDot },
        byElement: { ...snap.stats.damage.byElement },
      },
    },
  };
}

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function clamp01(n: unknown, fallback: number): number {
  return typeof n === "number" && Number.isFinite(n)
    ? Math.min(1, Math.max(0, n))
    : fallback;
}

function sanitizeNumberRecord(raw: unknown): Record<string, number> {
  if (!isPlainObject(raw)) return {};
  const out: Record<string, number> = {};
  for (const [k, v] of Object.entries(raw)) {
    if (typeof v === "number" && Number.isFinite(v)) out[k] = v;
  }
  return out;
}

function sanitizeStringArray(raw: unknown, fallback: string[]): string[] {
  if (!Array.isArray(raw)) return [...fallback];
  return raw.filter((v): v is string => typeof v === "string");
}

function sanitizeSettings(raw: unknown): MetaSettings {
  const s = isPlainObject(raw) ? raw : {};
  const d = DEFAULT_META.settings;
  return {
    sfxVolume: clamp01(s.sfxVolume, d.sfxVolume),
    sfxMuted: typeof s.sfxMuted === "boolean" ? s.sfxMuted : d.sfxMuted,
    musicVolume: clamp01(s.musicVolume, d.musicVolume),
    musicMuted: typeof s.musicMuted === "boolean" ? s.musicMuted : d.musicMuted,
    highQuality: typeof s.highQuality === "boolean" ? s.highQuality : d.highQuality,
    language:
      typeof s.language === "string" && isSupportedLang(s.language)
        ? s.language
        : d.language,
  };
}

function sanitizeStats(raw: unknown): RunStats {
  const base = createStats();
  if (!isPlainObject(raw)) return base;
  const num = (v: unknown, fb = 0) => (typeof v === "number" && Number.isFinite(v) ? v : fb);
  const dmgRaw = isPlainObject(raw.damage) ? raw.damage : {};
  const byDotRaw = isPlainObject(dmgRaw.byDot) ? dmgRaw.byDot : {};
  const byDot: RunStats["damage"]["byDot"] = {};
  for (const [k, v] of Object.entries(byDotRaw)) {
    if (typeof v === "number" && Number.isFinite(v)) {
      (byDot as Record<string, number>)[k] = v;
    }
  }
  const byElRaw = isPlainObject(dmgRaw.byElement) ? dmgRaw.byElement : {};
  const byElement: RunStats["damage"]["byElement"] = {};
  for (const [k, v] of Object.entries(byElRaw)) {
    if (typeof v === "number" && Number.isFinite(v)) {
      (byElement as Record<string, number>)[k] = v;
    }
  }
  return {
    enemiesDefeated: num(raw.enemiesDefeated),
    towersBuilt: num(raw.towersBuilt),
    buildingsBuilt: num(raw.buildingsBuilt),
    goldEarned: num(raw.goldEarned),
    highestCritDamage: num(raw.highestCritDamage),
    damage: {
      total: num(dmgRaw.total),
      direct: num(dmgRaw.direct),
      dot: num(dmgRaw.dot),
      byDot,
      byElement,
    },
  };
}

const VALID_TARGETING = new Set<string>(["first", "strongest", "closest", "last"]);

function isValidTowerSave(v: unknown): v is PlacedTowerSave {
  if (!isPlainObject(v)) return false;
  return (
    typeof v.col === "number" &&
    Number.isInteger(v.col) &&
    typeof v.row === "number" &&
    Number.isInteger(v.row) &&
    typeof v.defId === "string" &&
    typeof v.tier === "number" &&
    Number.isInteger(v.tier) &&
    v.tier >= 0 &&
    typeof v.targeting === "string" &&
    VALID_TARGETING.has(v.targeting) &&
    typeof v.critBonusChance === "number" &&
    Number.isFinite(v.critBonusChance) &&
    typeof v.critBonusBoost === "number" &&
    Number.isFinite(v.critBonusBoost)
  );
}

function isValidBuildingSave(v: unknown): v is PlacedBuildingSave {
  if (!isPlainObject(v)) return false;
  return (
    typeof v.col === "number" &&
    Number.isInteger(v.col) &&
    typeof v.row === "number" &&
    Number.isInteger(v.row) &&
    typeof v.defId === "string" &&
    typeof v.tier === "number" &&
    Number.isInteger(v.tier) &&
    v.tier >= 0 &&
    typeof v.totalInvested === "number" &&
    Number.isFinite(v.totalInvested)
  );
}

function isValidRunSnapshotShape(v: unknown): v is RunSnapshot {
  if (!isPlainObject(v)) return false;
  return (
    typeof v.worldId === "string" &&
    typeof v.mapId === "string" &&
    typeof v.mapSeed === "number" &&
    Number.isFinite(v.mapSeed) &&
    typeof v.seedText === "string" &&
    typeof v.balanceVersion === "number" &&
    Number.isInteger(v.balanceVersion) &&
    typeof v.wave === "number" &&
    Number.isInteger(v.wave) &&
    v.wave >= 0 &&
    typeof v.gold === "number" &&
    Number.isFinite(v.gold) &&
    typeof v.lives === "number" &&
    Number.isFinite(v.lives) &&
    typeof v.rngState === "number" &&
    Number.isFinite(v.rngState) &&
    Array.isArray(v.towers) &&
    v.towers.every(isValidTowerSave) &&
    Array.isArray(v.buildings) &&
    v.buildings.every(isValidBuildingSave) &&
    typeof v.savedAt === "number" &&
    Number.isFinite(v.savedAt)
  );
}

function migrateMeta(raw: Envelope<unknown>): MetaSave {
  const data = isPlainObject(raw.data) ? raw.data : {};
  // Add sequential migrations here when CURRENT_VERSION increments:
  // if (version === 1) { ... version = 2; }
  return {
    unlockedTowers: sanitizeStringArray(data.unlockedTowers, DEFAULT_META.unlockedTowers),
    upgrades: sanitizeNumberRecord(data.upgrades),
    levelStars: sanitizeNumberRecord(data.levelStars),
    settings: sanitizeSettings(data.settings),
  };
}

// --- UTF-8-safe Base64URL + FNV-1a checksum --------------------------------

function fnv1aHex(text: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, "0");
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlToBytes(b64url: string): Uint8Array {
  if (!/^[A-Za-z0-9\-_]+$/.test(b64url)) {
    throw new Error("Invalid Base64URL characters");
  }
  const padded = b64url.replace(/-/g, "+").replace(/_/g, "/");
  const padLen = (4 - (padded.length % 4)) % 4;
  const bin = atob(padded + "=".repeat(padLen));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

export class SaveManager {
  private driver: SaveDriver;
  // When a save from a newer build is detected, lock writes so older code
  // never silently clobbers future fields.
  private metaVersionBlocked = false;
  private runVersionBlocked = false;
  // Immutable clean checkpoint captured strictly at wave boundaries / prep phase.
  private lastSafeCheckpoint: RunSnapshot | null = null;
  private checkpointDirty = false;
  private currentMeta: MetaSave = cloneDefaultMeta();

  constructor(driver?: SaveDriver) {
    this.driver = driver ?? createSaveDriver();
  }

  isMetaWriteBlocked(): boolean {
    return this.metaVersionBlocked;
  }

  isRunWriteBlocked(): boolean {
    return this.runVersionBlocked;
  }

  getMetaSnapshot(): MetaSave {
    return cloneMeta(this.currentMeta);
  }

  async loadMetaResult(): Promise<LoadMetaResult> {
    const raw = await this.driver.get(META_KEY);
    if (!raw) {
      this.currentMeta = cloneDefaultMeta();
      return { status: "empty", meta: cloneMeta(this.currentMeta) };
    }
    try {
      const parsed = JSON.parse(raw) as unknown;
      if (
        !isPlainObject(parsed) ||
        typeof parsed.version !== "number" ||
        !Number.isInteger(parsed.version) ||
        parsed.version < 1 ||
        !isPlainObject(parsed.data)
      ) {
        await this.backupCorrupt(META_CORRUPT_BACKUP_KEY, raw);
        this.currentMeta = cloneDefaultMeta();
        return { status: "corrupt", meta: cloneMeta(this.currentMeta) };
      }
      if (parsed.version > CURRENT_VERSION) {
        this.metaVersionBlocked = true;
        this.currentMeta = cloneDefaultMeta();
        return { status: "future-version", meta: cloneMeta(this.currentMeta) };
      }
      this.metaVersionBlocked = false;
      const migrated = migrateMeta(parsed as unknown as Envelope<unknown>);
      this.currentMeta = cloneMeta(migrated);
      return { status: "ok", meta: cloneMeta(migrated) };
    } catch {
      await this.backupCorrupt(META_CORRUPT_BACKUP_KEY, raw);
      this.currentMeta = cloneDefaultMeta();
      return { status: "corrupt", meta: cloneMeta(this.currentMeta) };
    }
  }

  async loadMeta(): Promise<MetaSave> {
    return (await this.loadMetaResult()).meta;
  }

  async saveMeta(data: MetaSave): Promise<void> {
    this.currentMeta = cloneMeta(data);
    if (this.metaVersionBlocked) return;
    const payload: Envelope<MetaSave> = {
      version: CURRENT_VERSION,
      data: cloneMeta(data),
    };
    await this.driver.set(META_KEY, JSON.stringify(payload));
  }

  async updateMetaSettings(partial: Partial<MetaSettings>): Promise<void> {
    const next: MetaSave = {
      ...this.currentMeta,
      settings: sanitizeSettings({ ...this.currentMeta.settings, ...partial }),
    };
    await this.saveMeta(next);
  }

  async loadRunResult(worldId: string): Promise<LoadRunResult> {
    const raw = await this.driver.get(runKey(worldId));
    if (!raw) return { status: "empty", run: null };
    try {
      const parsed = JSON.parse(raw) as unknown;
      if (
        !isPlainObject(parsed) ||
        typeof parsed.version !== "number" ||
        !Number.isInteger(parsed.version) ||
        parsed.version < 1 ||
        !isPlainObject(parsed.data)
      ) {
        await this.backupCorrupt(runCorruptKey(worldId), raw);
        return { status: "corrupt", run: null };
      }
      if (parsed.version > CURRENT_VERSION) {
        this.runVersionBlocked = true;
        return { status: "future-version", run: null };
      }
      this.runVersionBlocked = false;
      if (parsed.version !== CURRENT_VERSION) {
        return { status: "incompatible", run: null };
      }
      if (!isValidRunSnapshotShape(parsed.data)) {
        await this.backupCorrupt(runCorruptKey(worldId), raw);
        return { status: "corrupt", run: null };
      }
      if (parsed.data.balanceVersion !== BALANCE_VERSION) {
        return { status: "incompatible", run: null };
      }
      const clean: RunSnapshot = {
        ...cloneRunSnapshot(parsed.data),
        rngState: parsed.data.rngState >>> 0,
        critItems: sanitizeNumberRecord(parsed.data.critItems),
        stats: sanitizeStats(parsed.data.stats),
      };
      return { status: "ok", run: clean };
    } catch {
      await this.backupCorrupt(runCorruptKey(worldId), raw);
      return { status: "corrupt", run: null };
    }
  }

  async loadRun(worldId: string): Promise<RunSnapshot | null> {
    return (await this.loadRunResult(worldId)).run;
  }

  /**
   * Stores an immutable between-wave checkpoint and marks it dirty.
   * Safe to call after wave end or prep-phase build/sell/upgrade.
   */
  captureCheckpoint(snapshot: RunSnapshot): void {
    this.lastSafeCheckpoint = cloneRunSnapshot(snapshot);
    this.checkpointDirty = true;
  }

  /** Immediately persists a between-wave run snapshot and marks checkpoint clean. */
  async saveRun(data: RunSnapshot): Promise<void> {
    const clean = cloneRunSnapshot(data);
    this.lastSafeCheckpoint = clean;
    if (this.runVersionBlocked) return;
    const payload: Envelope<RunSnapshot> = { version: CURRENT_VERSION, data: clean };
    await this.driver.set(runKey(clean.worldId), JSON.stringify(payload));
    this.checkpointDirty = false;
  }

  /** Flushes the last safe between-wave checkpoint (no-op if clean or cleared). */
  async flushCheckpoint(): Promise<void> {
    if (!this.checkpointDirty || !this.lastSafeCheckpoint || this.runVersionBlocked) return;
    const snap = this.lastSafeCheckpoint;
    const payload: Envelope<RunSnapshot> = { version: CURRENT_VERSION, data: snap };
    await this.driver.set(runKey(snap.worldId), JSON.stringify(payload));
    if (this.lastSafeCheckpoint === snap) this.checkpointDirty = false;
  }

  async clearRun(worldId: string): Promise<void> {
    // Clear checkpoint + dirty flag first so a concurrent visibilitychange
    // cannot resurrect a finished/abandoned run. Only reset when the checkpoint
    // belongs to the world being cleared.
    if (this.lastSafeCheckpoint?.worldId === worldId) {
      this.lastSafeCheckpoint = null;
      this.checkpointDirty = false;
    }
    this.runVersionBlocked = false;
    await this.driver.remove(runKey(worldId));
  }

  /**
   * Exports meta progress AND the current saved run as a UTF-8-safe
   * Base64URL transfer code: `TD1:<base64url>.<checksum>`. Pass `liveMeta`
   * to include unsaved meta changes; pass `liveRun` to embed the active run
   * (mapSeed, seedText, rngState, towers, buildings, wave/gold/lives, stats)
   * so it can be resumed on another device. `liveRun` may be null/omitted
   * (meta-only export).
   */
  exportMetaCode(liveMeta?: MetaSave, liveRun?: RunSnapshot | null): string {
    const meta = liveMeta ? cloneMeta(liveMeta) : cloneMeta(this.currentMeta);
    const run = liveRun ? cloneRunSnapshot(liveRun) : null;
    const json = JSON.stringify({ version: CURRENT_VERSION, data: { meta, run } });
    const bytes = new TextEncoder().encode(json);
    const payload = bytesToBase64Url(bytes);
    const checksum = fnv1aHex(payload);
    return `${TRANSFER_PREFIX}${payload}.${checksum}`;
  }

  /**
   * Imports a `TD1:` transfer code. Validates length, checksum, version, and
   * the `{ meta, run }` payload shape. By default preserves device-local
   * settings (audio, graphics quality, language) so PC->mobile transfers
   * don't clobber them. Returns `{ meta, run }`; the caller is responsible
   * for persisting `run` device-locally (saveRun/captureCheckpoint) so it can
   * be resumed via Continue. `run` is null for meta-only codes.
   */
  async importMetaCode(
    code: string,
    opts: { preserveLocalSettings?: boolean } = {}
  ): Promise<ImportResult> {
    const preserveLocal = opts.preserveLocalSettings ?? true;
    const compact = code.replace(/\s+/g, "");
    if (!compact || compact.length > MAX_TRANSFER_CODE_LENGTH) {
      throw new Error("Invalid save code length");
    }
    if (!compact.startsWith(TRANSFER_PREFIX)) {
      throw new Error("Invalid save code prefix");
    }
    const body = compact.slice(TRANSFER_PREFIX.length);
    const dotIdx = body.lastIndexOf(".");
    if (dotIdx <= 0 || dotIdx === body.length - 1) {
      throw new Error("Invalid save code format");
    }
    const payload = body.slice(0, dotIdx);
    const checksum = body.slice(dotIdx + 1).toLowerCase();
    if (fnv1aHex(payload) !== checksum) {
      throw new Error("Save code checksum mismatch");
    }
    const bytes = base64UrlToBytes(payload);
    const decoded = JSON.parse(new TextDecoder().decode(bytes)) as unknown;
    if (
      !isPlainObject(decoded) ||
      typeof decoded.version !== "number" ||
      !Number.isInteger(decoded.version) ||
      decoded.version < 1 ||
      !isPlainObject(decoded.data)
    ) {
      throw new Error("Invalid save code payload");
    }
    if (decoded.version > CURRENT_VERSION) {
      throw new Error("Save code is from a newer version");
    }
    const data = decoded.data as Record<string, unknown>;
    const metaRaw = data.meta;
    if (!isPlainObject(metaRaw)) {
      throw new Error("Invalid save code meta payload");
    }
    // run is optional: null/absent = meta-only code; otherwise it must be a
    // valid RunSnapshot (mapSeed, seedText, rngState, towers, buildings, ...).
    let run: RunSnapshot | null = null;
    const runRaw = data.run;
    if (runRaw !== null && runRaw !== undefined) {
      if (!isValidRunSnapshotShape(runRaw)) {
        throw new Error("Invalid save code run payload");
      }
      run = cloneRunSnapshot(runRaw);
    }
    const migrated = migrateMeta({ version: decoded.version, data: metaRaw });
    const merged: MetaSave = preserveLocal
      ? {
          ...migrated,
          settings: { ...this.currentMeta.settings },
        }
      : migrated;
    this.metaVersionBlocked = false;
    await this.saveMeta(merged);
    return { meta: cloneMeta(merged), run };
  }

  private async backupCorrupt(backupKey: string, raw: string): Promise<void> {
    try {
      await this.driver.set(backupKey, raw);
    } catch {
      // Best-effort backup only
    }
  }
}
