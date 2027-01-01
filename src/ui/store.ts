// Zustand store for the HUD overlay.
import { createStore } from "zustand/vanilla";
import type { TargetingMode, BuildTarget, DotKind } from "../data/types.ts";
import { WORLDS } from "../data/worlds.ts";
import { createStats, type RunStats } from "../sim/stats.ts";
import {
  applyI18nLanguage,
  resolveInitialLanguage,
  saveStoredLang,
  type Lang,
} from "../i18n/index.ts";
export type Speed = 1 | 2 | 3;
// Re-export so existing consumers can keep importing TargetingMode from the store.
export type { TargetingMode, BuildTarget };

// DoT label registry (StatusNormalizationPlan.md Phase 6): every DotKind maps to
// an EXISTING `hud.*` i18n key, so adding a new DotKind is a compile error until
// its label is registered — compile-time coverage with zero i18n churn. The
// `satisfies` keeps the Record<DotKind, string> guarantee while `as const` keeps
// the VALUES as literal key types, so `t(DOT_LABEL_KEY[kind])` still typechecks
// against i18next's key union (a widened `string` would not).
export const DOT_LABEL_KEY = {
  burn: "hud.statBurn",
  frostbite: "hud.statFrostbite",
} as const satisfies Record<DotKind, string>;

// One DoT row on a float panel: current dps + optional tier+1 preview.
export interface DotStatRow {
  kind: DotKind;
  dps: number;
  nextDps?: number;
}

// Audio settings (Docs/Audio.md §1): persisted in localStorage, mirrored to
// the future audio engine via handlers.onAudioChange.
export interface AudioSettings {
  sfxVolume: number; // 0..1
  sfxMuted: boolean;
  musicVolume: number; // 0..1
  musicMuted: boolean;
}

export interface HUDHandlers {
  onStartWave: () => void;
  onSelectWorld: (worldId: string) => void;
  onStartGame: () => void;
  // Apply a pasted seed / seed-URL / "Seed: XYZ" text without a page reload
  // (URL is updated via history.replaceState; the run restarts in-place).
  onApplySeed: (rawSeed: string) => void;
  onSelectBuildTower: (defId: string) => void;
  onSelectBuildBuilding: (defId: string) => void;
  onConfirmBuild: () => void;
  onCloseFloat: () => void;
  onSpeed: (s: Speed) => void;
  onUpgrade: () => void;
  onSell: () => void;
  onUpgradeBuilding: () => void;
  onSellBuilding: () => void;
  onCycleTarget: () => void;
  onUpgradeHover: (hovering: boolean) => void;
  onRestart: () => void;
  onControls: (inverted: boolean) => void;
  // Crit booster items (rev9): spend one item of `itemId` on the selected tower.
  onUseCritItem: (itemId: string) => void;
  // Damage-popup accessibility settings (main-menu sliders → DamagePopupSystem).
  onPopupScale: (scale: number) => void;
  onPopupPerspective: (factor: number) => void;
  // Pause/resume main menu (Docs/Audio.md): opening the menu mid-run freezes
  // the sim; resume continues it. Audio changes flow to the future audio engine.
  onOpenMenu: () => void;
  onResumeGame: () => void;
  onAudioChange: (audio: AudioSettings) => void;
  // Save system (Docs/StoragePlan.md / MasterPlan M1):
  onContinueSavedRun: () => void;
  onExportSaveCode: () => string;
  onImportSaveCode: (code: string) => void;
}

export interface SelectedTower {
  defId: string;
  tier: number;
  targeting: TargetingMode;
  range: number;
  damage: number;
  nextCost: number | null;
  nextRange: number | null;
  nextDamage: number | null;
  refund: number;
  // Effective crit stats incl. stacked item bonuses (rev9).
  critChance: number;
  critBoost: number;
  // Bonus headroom per kind (0 = capped): drives item-button disabled state.
  critCapChance: number;
  critCapBoost: number;
  // Canonical DoT rows (Phase 6 cutover): DOT_KINDS-ordered, one row per
  // declared kind (the frost tower declares frostbite only); raw dps scales
  // with the cumulative damageMultiplier, nextDps = the tier+1 value.
  // Labels come from DOT_LABEL_KEY — no per-kind field churn.
  dots?: DotStatRow[];
  // FrostPlan Phase 3: per-tier freeze meter speed multiplier (×1.0 / ×1.15 / ×1.30).
  // Stays an EXPLICIT frostbite-paired row (not part of the generic loop): the
  // freeze meter is frostbite-specific, fed from dots.frostbite.meterSpeedMultiplier.
  freezeMeterMult: number | null;
  nextFreezeMeterMult: number | null;
}

// rev7/rev8: the build picker targets EITHER a tower OR a building — the
// kind disambiguates the defId namespace (TOWER_DEFS vs BUILDING_DEFS).
// BuildTarget lives in data/types.ts and is re-exported above.

export interface SelectedBuilding {
  defId: string;
  tier: number;
  npcAlive: number;
  npcMax: number;
  nextCost: number | null;
  refund: number;
  // Garrison stats — same rows as the tower float panel. Range is per-tier
  // (nextRange = value at the next tier, null at max; flat for non-campfire
  // buildings), crit is def-based (next = current), damage scales with the
  // building's damageMultiplier (nextDamage = value at the next tier, null at max).
  range: number;
  nextRange: number | null;
  damage: number;
  nextDamage: number | null;
  critChance: number;
  critBoost: number;
  // Canonical DoT rows (Phase 6 cutover) — same shape as the tower panel, so
  // hud.tsx renders both with one code path. Campfire declares `dots.burn`
  // only (DPS scales with the tier damageMultiplier, duration fixed); guard /
  // outpost get `undefined`, which hides the rows.
  dots?: DotStatRow[];
}

export interface BuildMenuState {
  col: number;
  row: number;
  target: BuildTarget;
}

// Seed info for the main menu: parsed from ?seed= (or the #/ hash fallback).
export interface SeedInfo {
  // Display string — the NORMALIZED seed ("TDG" when nothing usable was
  // passed in the URL). Also the value the Copy buttons put on the clipboard.
  value: string;
  source: "url" | "default";
  // Resolved uint32 seed handed to buildContext. Always set now: even the
  // default "TDG" goes through the same hashing as any text seed.
  seed?: number;
}

// Fixed fallback seed when the URL carries nothing usable.
export const DEFAULT_SEED_TEXT = "TDG";

// Seed normalization: UPPERCASE LETTERS + NUMBERS + GERMAN UMLAUTS
// (Ä Ö Ü ß→ẞ). Everything else (accents like é, spaces, dashes, symbols)
// is excluded — "tdg-2024!" becomes "TDG2024", "mäher" becomes "MÄHER".
// Length is unbounded: text seeds are hashed (FNV-1a) to a uint32,
// pure-digit seeds are used directly.
export function normalizeSeed(raw: string): string {
  return raw
    .replace(/ß/g, "ẞ") // ß has no uppercase form in toUpperCase(); fold it explicitly
    .toUpperCase()
    .replace(/[^A-Z0-9ÄÖÜẞ]/g, "");
}

function fnv1a(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

// Testing seed override: ?seed=TDG / ?seed=42 / #/abcds. The raw string is
// normalized first (A-Z + 0-9 + ÄÖÜẞ only); an empty result falls back to
// "TDG". Rerolling a seed = edit the URL and reload.
export function parseSeedInfo(override?: string): SeedInfo {
  let raw: string | null;
  if (override !== undefined) {
    // Explicit value (e.g. right after applySeedToUrl) — never fall back to
    // the hash, the caller already normalized the input.
    raw = override;
  } else {
    raw = new URLSearchParams(window.location.search).get("seed");
    if (raw == null || raw === "") raw = window.location.hash.replace(/^#\/?/, "");
    // App-restart fallback (APK / Steam wrappers always boot with the bare
    // index.html): reuse the last seed the player applied via the menu.
    if (raw == null || raw === "") raw = loadLastSeed();
  }
  const value = normalizeSeed(raw ?? "");
  if (!value) {
    return { value: DEFAULT_SEED_TEXT, source: "default", seed: fnv1a(DEFAULT_SEED_TEXT) };
  }
  const seed = /^\d+$/.test(value) ? Number(value) >>> 0 : fnv1a(value);
  return { value, source: "url", seed };
}

// Extracts the pure seed from whatever the user pasted: a plain seed text,
// "Seed: XYZ", a ?seed= query string, or a full share URL (…/?seed=ABC).
export function extractSeedInput(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  try {
    if (trimmed.includes("://") || trimmed.startsWith("?")) {
      const u = new URL(trimmed, window.location.origin);
      const fromParam = u.searchParams.get("seed");
      if (fromParam !== null) return fromParam.trim();
    }
  } catch {
    // Not a valid URL shape -> treat the whole string as seed text.
  }
  return trimmed.replace(/^seed:\s*/i, "").trim();
}

// Writes ?seed= cleanly into the current URL WITHOUT reloading the page.
// history.replaceState can throw on file:// inside some Android/Steam
// wrappers — that is fine, the caller keeps the cleaned seed in memory and
// passes it straight to parseSeedInfo(override).
export function applySeedToUrl(rawInput: string): string {
  const clean = extractSeedInput(rawInput);
  try {
    const url = new URL(window.location.href);
    if (clean) url.searchParams.set("seed", clean);
    else url.searchParams.delete("seed");
    window.history.replaceState(null, "", url.toString());
  } catch {
    // file:// restriction in some wrappers — in-memory seed still works.
  }
  return clean;
}

// Seed persistence across app restarts (APK / Steam wrappers boot with the
// bare index.html, so ?seed= is gone). parseSeedInfo() falls back to this
// key when the URL carries nothing; main.tsx saves it on every applied seed.
const LAST_SEED_KEY = "tdg.lastSeed";

function loadLastSeed(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(LAST_SEED_KEY);
  } catch {
    return null;
  }
}

export function saveLastSeed(seed: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LAST_SEED_KEY, seed);
  } catch {
    // Private mode / wrapper restriction — session still works in memory.
  }
}

// Placeholder for the save system in src/save/ (active_run_v1). null = no
// save game yet; the menu shows the "No saved game" box instead.
export interface SavedRun {
  mapId: string;
  seed: number;
  waveIndex: number;
  gold: number;
  lives: number;
}

// Localized toast message: the store carries keys + params, never translated
// strings, so a mid-run language switch re-renders every open toast/panel
// immediately (see Docs/i18n Plan.md §4.2).
export interface LocalizedMessage {
  key: string;
  params?: Record<string, string | number>;
}

export interface UIState {
  // Main menu.
  menuOpen: boolean;
  selectedWorldId: string;
  seedInfo: SeedInfo;
  savedRun: SavedRun | null;
  // Resolved seed of the ACTIVE run (uint32 as string) — the shareable value
  // shown in HUD, menu and death screen (one-click copy). Set by main.tsx
  // from ctx.seed after every buildContext().
  activeSeed: string;
  // Draft text of the "paste seed / URL" input in the main menu (not applied
  // until Enter / Load / Start Game).
  seedDraft: string;
  // Damage-popup settings (menu sliders): uScale + perspective compensation.
  popupScale: number;
  popupPerspective: number;
  // Main-menu control scheme: true = Inverted (legacy), false = Default.
  controlsInverted: boolean;
  // true while a run is active (before Wave 1, between waves, or mid-wave)
  // so opening the menu shows Resume / New Run instead of wiping the board.
  canResume: boolean;
  // Audio settings (persisted in localStorage; wired to the future audio engine).
  sfxVolume: number;
  sfxMuted: boolean;
  musicVolume: number;
  musicMuted: boolean;
  // Run stats.
  gold: number;
  // Crit booster item inventory (rev9): counts per item id, like gold.
  critItems: Record<string, number>;
  lives: number;
  waveIndex: number;
  betweenWaves: boolean;
  gameOver: boolean;
  // Run statistics for the end screens (docs/RunStatsPlan.md). Mirrors
  // ctx.stats; pushed once when the run ends (sim is paused then).
  runStats: RunStats;
  // victory sequence
  ended: boolean; // run is over (defeat or victory): wave controls are closed
  victory: boolean; // show the victory screen
  banner: string | null; // milestone banner
  setEnded: (ended: boolean, victory: boolean) => void;
  showBanner: (text: string, ms?: number) => void;
  // UI state.
  speed: Speed;
  buildMenu: BuildMenuState | null;
  selected: SelectedTower | null;
  selectedBuilding: SelectedBuilding | null;
  message: LocalizedMessage | null;
  // Active UI language (saved tdg.lang → navigator → "en").
  language: Lang;
  // Handlers wired in by the run layer (main.tsx).
  handlers: HUDHandlers;
  bindHandlers: (h: HUDHandlers) => void;
  // Mutators.
  setStats: (g: number, l: number, w: number, between: boolean, over: boolean) => void;
  setRunStats: (stats: RunStats) => void;
  setCritItems: (items: Record<string, number>) => void;
  setSpeed: (s: Speed) => void;
  setBuildMenu: (b: BuildMenuState | null) => void;
  setSelected: (s: SelectedTower | null) => void;
  setSelectedBuilding: (s: SelectedBuilding | null) => void;
  setMessage: (m: LocalizedMessage | null) => void;
  setLanguage: (lng: Lang) => void;
  setControls: (inverted: boolean) => void;
  setActiveSeed: (seed: string) => void;
  setSeedDraft: (draft: string) => void;
  setPopupScale: (scale: number) => void;
  setPopupPerspective: (factor: number) => void;
  setCanResume: (v: boolean) => void;
  setSavedRun: (run: SavedRun | null) => void;
  setSfxVolume: (volume: number) => void;
  setSfxMuted: (muted: boolean) => void;
  setMusicVolume: (volume: number) => void;
  setMusicMuted: (muted: boolean) => void;
  // Actions.
  startWave: () => void;
  selectWorld: (worldId: string) => void;
  startGame: () => void;
  // Opens the main menu on top of the running/dead game (death-screen "Menu").
  openMenu: () => void;
  // Closes the pause menu and continues the frozen run (Docs/Audio.md).
  resumeGame: () => void;
  continueSavedRun: () => void;
  exportSaveCode: () => string;
  importSaveCode: (code: string) => void;
  selectBuildTower: (defId: string) => void;
  selectBuildBuilding: (defId: string) => void;
  confirmBuild: () => void;
  closeFloat: () => void;
  useCritItem: (itemId: string) => void;
  upgrade: () => void;
  cycleTarget: () => void;
  sell: () => void;
  upgradeBuilding: () => void;
  sellBuilding: () => void;
  restart: () => void;
}

// Auto-clear timer for transient toast messages.
let msgTimer: ReturnType<typeof setTimeout> | null = null;

const noopHandlers: HUDHandlers = {
  onStartWave: () => {},
  onSelectWorld: () => {},
  onStartGame: () => {},
  onApplySeed: (_rawSeed: string) => {},
  onSelectBuildTower: () => {},
  onSelectBuildBuilding: () => {},
  onConfirmBuild: () => {},
  onCloseFloat: () => {},
  onSpeed: () => {},
  onUpgrade: () => {},
  onSell: () => {},
  onUpgradeBuilding: () => {},
  onSellBuilding: () => {},
  onCycleTarget: () => {},
  onUpgradeHover: () => {},
  onRestart: () => {},
  onControls: () => {},
  onUseCritItem: () => {},
  onPopupScale: () => {},
  onPopupPerspective: () => {},
  onOpenMenu: () => {},
  onResumeGame: () => {},
  onAudioChange: () => {},
  onContinueSavedRun: () => {},
  onExportSaveCode: () => "",
  onImportSaveCode: () => {},
};

// Control scheme persistence (main-menu "Controls": Default vs. Inverted).
// localStorage key tdg_controls_inverted — "1" = Inverted, absent or "0" =
// Default. Both axes flip together in Default mode.
function loadControlsInverted(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem("tdg_controls_inverted") === "1";
  } catch {
    return false;
  }
}

// Numeric setting persistence (popup scale / perspective compensation):
// missing or non-finite values fall back to the engine defaults (1 / 0.6).
function loadNumberSetting(key: string, fallback: number): number {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw == null) return fallback;
    const n = Number(raw);
    return Number.isFinite(n) ? n : fallback;
  } catch {
    return fallback;
  }
}

// Audio-setting persistence helpers (Docs/Audio.md §1), mirroring
// loadNumberSetting: clamp + bool read + guarded write, plus the snapshot
// handed to handlers.onAudioChange.
function clamp01(n: number): number {
  return Number.isFinite(n) ? Math.min(1, Math.max(0, n)) : 0;
}

function loadBoolSetting(key: string, fallback: boolean): boolean {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw == null) return fallback;
    return raw === "1";
  } catch {
    return fallback;
  }
}

function persistSetting(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Private mode / WebView restriction — session still works in memory.
  }
}

function readAudio(s: UIState): AudioSettings {
  return {
    sfxVolume: s.sfxVolume,
    sfxMuted: s.sfxMuted,
    musicVolume: s.musicVolume,
    musicMuted: s.musicMuted,
  };
}

export const useUI = createStore<UIState>((set, get) => ({
  menuOpen: true,
  selectedWorldId: "plain-01",
  seedInfo: typeof window !== "undefined" ? parseSeedInfo() : { value: DEFAULT_SEED_TEXT, source: "default" },
  savedRun: null,
  activeSeed: typeof window !== "undefined" ? parseSeedInfo().value : DEFAULT_SEED_TEXT,
  seedDraft: typeof window !== "undefined" ? parseSeedInfo().value : DEFAULT_SEED_TEXT,
  popupScale: loadNumberSetting("tdg_popup_scale", 1),
  popupPerspective: loadNumberSetting("tdg_popup_perspective", 0.6),
  controlsInverted: loadControlsInverted(),
  canResume: false,
  sfxVolume: clamp01(loadNumberSetting("tdg_sfx_volume", 0.8)),
  sfxMuted: loadBoolSetting("tdg_sfx_muted", false),
  musicVolume: clamp01(loadNumberSetting("tdg_music_volume", 0.5)),
  musicMuted: loadBoolSetting("tdg_music_muted", false),
  gold: 200,
  critItems: {},
  lives: 20,
  waveIndex: 0,
  betweenWaves: true,
  gameOver: false,
  runStats: createStats(),
  ended: false,
  victory: false,
  banner: null,
  setEnded: (ended, victory) => set({ ended, victory }),
  showBanner: (text, ms = 3500) => {
    set({ banner: text });
    setTimeout(() => set((s) => (s.banner === text ? { banner: null } : {})), ms);
  },
  speed: 1,
  buildMenu: null,
  selected: null,
  selectedBuilding: null,
  message: null,
  language: resolveInitialLanguage(),
  handlers: noopHandlers,

  bindHandlers: (h) => set({ handlers: h }),

  setStats: (g, l, w, between, over) =>
    set((s) => ({
      gold: g,
      lives: l,
      waveIndex: w,
      betweenWaves: between,
      gameOver: over,
      // Defeat ends the run — menu should offer Start Game, not Resume.
      canResume: over ? false : s.canResume,
    })),
  setRunStats: (stats) => set({ runStats: stats }),
  setCritItems: (items) => set({ critItems: { ...items } }),
  setSpeed: (s) => {
    set({ speed: s });
    get().handlers.onSpeed(s);
  },
  setControls: (inverted) => {
    set({ controlsInverted: inverted });
    try {
      window.localStorage.setItem("tdg_controls_inverted", inverted ? "1" : "0");
    } catch {
      // Private mode etc. — the run still works, the choice just isn't kept.
    }
    get().handlers.onControls(inverted);
  },
  setActiveSeed: (seed) => set({ activeSeed: seed }),
  setSeedDraft: (draft) => set({ seedDraft: draft }),
  setPopupScale: (scale) => {
    set({ popupScale: scale });
    try {
      window.localStorage.setItem("tdg_popup_scale", String(scale));
    } catch {
      // Private mode etc. — the run still works, the choice just isn't kept.
    }
    get().handlers.onPopupScale(scale);
  },
  setPopupPerspective: (factor) => {
    set({ popupPerspective: factor });
    try {
      window.localStorage.setItem("tdg_popup_perspective", String(factor));
    } catch {
      // Private mode etc.
    }
    get().handlers.onPopupPerspective(factor);
  },
  setCanResume: (v) => set({ canResume: v }),
  setSavedRun: (savedRun) => set({ savedRun }),

  setSfxVolume: (volume) => {
    const v = clamp01(volume);
    // Dragging a muted slider above 0 auto-unmutes for intuitive feedback.
    const nextMuted = v > 0 ? false : get().sfxMuted;
    set({ sfxVolume: v, sfxMuted: nextMuted });
    persistSetting("tdg_sfx_volume", String(v));
    persistSetting("tdg_sfx_muted", nextMuted ? "1" : "0");
    get().handlers.onAudioChange(readAudio(get()));
  },
  setSfxMuted: (muted) => {
    set({ sfxMuted: muted });
    persistSetting("tdg_sfx_muted", muted ? "1" : "0");
    get().handlers.onAudioChange(readAudio(get()));
  },
  setMusicVolume: (volume) => {
    const v = clamp01(volume);
    const nextMuted = v > 0 ? false : get().musicMuted;
    set({ musicVolume: v, musicMuted: nextMuted });
    persistSetting("tdg_music_volume", String(v));
    persistSetting("tdg_music_muted", nextMuted ? "1" : "0");
    get().handlers.onAudioChange(readAudio(get()));
  },
  setMusicMuted: (muted) => {
    set({ musicMuted: muted });
    persistSetting("tdg_music_muted", muted ? "1" : "0");
    get().handlers.onAudioChange(readAudio(get()));
  },
  setBuildMenu: (b) => set({ buildMenu: b }),
  setSelected: (s) => set({ selected: s }),
  setSelectedBuilding: (s) => set({ selectedBuilding: s }),
  setMessage: (m) => {
    if (msgTimer) clearTimeout(msgTimer);
    set({ message: m });
    // Auto-fade transient toasts (e.g. errors.invalidTile) after 1.6s.
    if (m !== null) {
      msgTimer = setTimeout(() => {
        msgTimer = null;
        set({ message: null });
      }, 1600);
    }
  },
  setLanguage: (lng) => {
    applyI18nLanguage(lng);
    set({ language: lng });
    saveStoredLang(lng);
  },

  startWave: () => get().handlers.onStartWave(),
  selectWorld: (worldId) => {
    if (!WORLDS[worldId]) return;
    set({ selectedWorldId: worldId });
    // Live-preview worlds on boot / Game Over, but don't wipe a paused run.
    if (!get().canResume) {
      get().handlers.onSelectWorld(worldId);
    }
  },
  startGame: () => {
    set({ menuOpen: false, canResume: true });
    get().handlers.onStartGame();
  },
  openMenu: () => {
    set({ menuOpen: true });
    get().handlers.onOpenMenu();
  },
  resumeGame: () => {
    set({ menuOpen: false });
    get().handlers.onResumeGame();
  },
  continueSavedRun: () => {
    set({ menuOpen: false, canResume: true });
    get().handlers.onContinueSavedRun();
  },
  exportSaveCode: () => get().handlers.onExportSaveCode(),
  importSaveCode: (code) => get().handlers.onImportSaveCode(code),
  selectBuildTower: (defId) => get().handlers.onSelectBuildTower(defId),
  selectBuildBuilding: (defId) => get().handlers.onSelectBuildBuilding(defId),
  confirmBuild: () => get().handlers.onConfirmBuild(),
  closeFloat: () => get().handlers.onCloseFloat(),
  useCritItem: (itemId) => get().handlers.onUseCritItem(itemId),
  upgrade: () => get().handlers.onUpgrade(),
  sell: () => get().handlers.onSell(),
  cycleTarget: () => get().handlers.onCycleTarget(),
  upgradeBuilding: () => get().handlers.onUpgradeBuilding(),
  sellBuilding: () => get().handlers.onSellBuilding(),
  restart: () => {
    set({ menuOpen: false, canResume: true });
    get().handlers.onRestart();
  },
}));