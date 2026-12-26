// i18n setup: bundled locales (no HTTP backend, no language-detector plugin),
// synchronous language switching, <html lang> sync, and the typed t() export.
//
// Design notes (see Docs/i18n Plan.md §2–§3):
// - All locale files are bundled inline → zero key-flicker on frame 1 and no
//   async/HTTP risk on file:// Capacitor/Steam wrappers.
// - Language resolution order: saved tdg.lang → navigator → "en".
// - The store holds keys + params, never translated strings, so a mid-run
//   language switch re-renders every open panel/toast immediately.
import i18next from "i18next";
import en from "./locales/en.ts";
import de from "./locales/de.ts";
import {
  TOWER_DEFS,
  BUILDING_DEFS,
  ENEMY_DEFS,
  NPC_DEFS,
  CRIT_ITEMS,
  MAPS,
} from "../data/types.ts";

export const SUPPORTED_LANGS = ["en", "de"] as const;
export type Lang = (typeof SUPPORTED_LANGS)[number];

export function isSupportedLang(value: string | null | undefined): value is Lang {
  return value != null && (SUPPORTED_LANGS as readonly string[]).includes(value);
}

// Same naming pattern as tdg_controls_inverted / tdg_popup_scale etc.
const LANG_KEY = "tdg.lang";

export function loadStoredLang(): Lang | null {
  if (typeof window === "undefined") return null;
  try {
    const v = window.localStorage.getItem(LANG_KEY);
    return isSupportedLang(v ?? undefined) ? (v as Lang) : null;
  } catch {
    return null; // private mode / wrapper restriction — fall through to navigator
  }
}

export function saveStoredLang(lng: Lang): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LANG_KEY, lng);
  } catch {
    // Private mode / wrapper restriction — session still works, choice isn't kept.
  }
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

// saved preference → navigator detection → "en". Used by BOTH main.tsx init
// and the store's initial language so they always agree.
export function resolveInitialLanguage(): Lang {
  return loadStoredLang() ?? detectInitialLanguage();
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

// Synchronous in practice: all resources are bundled inline, so i18next's
// changeLanguage completes without any async load (verified against the
// installed source — loadResources calls back inline when resources are set).
export function applyI18nLanguage(lng: Lang): void {
  void i18next.changeLanguage(lng);
  syncHtmlLang(lng);
}

function syncHtmlLang(lng: Lang): void {
  if (typeof document !== "undefined") document.documentElement.lang = lng;
}

// The instance methods are closure-based, detaching is safe; if a future
// i18next version ever changes that, call i18next.t(...) at call sites.
export const t = i18next.t;

type TParams = Record<string, string | number>;

// Escape hatch for DYNAMIC keys (store messages, entities.<kind>.<defId>):
// the typed t() only accepts literal key unions, so dynamic lookups cast to a
// loose signature. A missing key renders as the key itself (visible in dev).
export function tDynamic(key: string, params?: TParams): string {
  const loose = i18next.t as unknown as (k: string, p?: TParams) => string;
  return loose(key, params);
}

// Entity display-name resolution: entities.<kind>.<defId> with a fallback to
// the raw displayName from data/types.ts (sim-facing data stays untouched and
// the dev DebugPanel keeps using it).
const ENTITY_DEFS: Record<string, Record<string, { displayName: string }>> = {
  towers: TOWER_DEFS,
  buildings: BUILDING_DEFS,
  enemies: ENEMY_DEFS,
  npcs: NPC_DEFS,
  items: CRIT_ITEMS,
  maps: MAPS,
};

export function defName(kind: string, defId: string): string {
  const key = `entities.${kind}.${defId}`;
  const value = tDynamic(key);
  if (value !== key) return value;
  return ENTITY_DEFS[kind]?.[defId]?.displayName ?? defId;
}