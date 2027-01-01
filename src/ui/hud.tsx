// Preact + Zustand HUD overlay.
import { TOWER_DEFS, BUILDING_DEFS, BUILDING_LIST, CRIT_ITEMS } from "../data/types.ts";
import { WORLDS } from "../data/worlds.ts";
import { useUI, type Speed } from "./store.ts";
import { Fragment } from "preact";
import { useState, useEffect, useRef } from "preact/hooks";
import { DOT_LABEL_KEY } from "./store.ts";
import { t as tFn, tDynamic, defName, SUPPORTED_LANGS } from "../i18n/index.ts";

function shallowEqual<T>(a: T, b: T): boolean {
  if (Object.is(a, b)) return true;
  if (typeof a !== "object" || a === null || typeof b !== "object" || b === null) return false;
  const keysA = Object.keys(a) as Array<keyof T>;
  const keysB = Object.keys(b) as Array<keyof T>;
  if (keysA.length !== keysB.length) return false;
  for (let i = 0; i < keysA.length; i++) {
    const k = keysA[i];
    if (!Object.is(a[k], b[k])) return false;
  }
  return true;
}

function useStore<T>(selector: (s: ReturnType<typeof useUI.getState>) => T): T {
  const [snap, setSnap] = useState(() => selector(useUI.getState()));
  useEffect(() => {
    const unsub = useUI.subscribe(() => {
      const next = selector(useUI.getState());
      setSnap((prev) => (shallowEqual(prev, next) ? prev : next));
    });
    return unsub;
  }, []);
  return snap;
}

// Subscribes to store.language so the HUD re-renders on every language
// switch, and returns the typed t(). Rule: every component that calls t()
// must call useT() first (today that is only HUD — it covers the whole tree).
function useT() {
  useStore((s) => s.language);
  return tFn;
}

function rgbCss(c: [number, number, number]): string {
  return `rgb(${Math.round(c[0] * 255)}, ${Math.round(c[1] * 255)}, ${Math.round(c[2] * 255)})`;
}

// One-click seed sharing: Clipboard API with an execCommand fallback for
// older WebViews / non-secure contexts, plus a transient "Copied" state.
async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to the legacy path below
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

function useCopyState(): {
  copied: boolean;
  triggerCopy: (text: string, onOk?: () => void) => void;
} {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    []
  );
  const triggerCopy = (text: string, onOk?: () => void) => {
    void copyToClipboard(text).then((ok) => {
      if (!ok) return;
      setCopied(true);
      onOk?.();
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1500);
    });
  };
  return { copied, triggerCopy };
}

// Run statistics block shared by the defeat and victory end screens.
// Values come from ctx.stats via the store (docs/RunStatsPlan.md); the sim
// is paused when the run ends, so the numbers are final here.
const statFormat = new Intl.NumberFormat();
function RunStatsBlock() {
  const t = useT();
  const waveIndex = useStore((s) => s.waveIndex);
  const runStats = useStore((s) => s.runStats);
  return (
    <div className="gameover-stats" aria-label={t("death.runStatistics")}>
      <div className="gameover-stats-header">{t("death.runStatistics")}</div>
      <span className="gameover-stat-label">{t("death.wavesReached")}</span>
      <span className="gameover-stat-val">{waveIndex}</span>
      <span className="gameover-stat-label">{t("death.enemiesDefeated")}</span>
      <span className="gameover-stat-val">{statFormat.format(runStats.enemiesDefeated)}</span>
      <span className="gameover-stat-label">{t("death.towersBuilt")}</span>
      <span className="gameover-stat-val">{statFormat.format(runStats.towersBuilt)}</span>
      <span className="gameover-stat-label">{t("death.buildingsBuilt")}</span>
      <span className="gameover-stat-val">{statFormat.format(runStats.buildingsBuilt)}</span>
      <span className="gameover-stat-label">{t("death.totalDamage")}</span>
      <span className="gameover-stat-val">{statFormat.format(Math.round(runStats.damage.total))}</span>
      <span className="gameover-stat-label">{t("death.highestCrit")}</span>
      <span className="gameover-stat-val">{statFormat.format(Math.round(runStats.highestCritDamage))}</span>
      <span className="gameover-stat-label">{t("death.goldEarned")}</span>
      <span className="gameover-stat-val">{statFormat.format(runStats.goldEarned)}</span>
    </div>
  );
}

export function HUD() {
  const t = useT();
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const stats = useStore((s) => ({
    gold: s.gold,
    lives: s.lives,
    waveIndex: s.waveIndex,
    betweenWaves: s.betweenWaves,
    gameOver: s.gameOver,
  }));
  const ui = useStore((s) => ({
    speed: s.speed,
    buildMenu: s.buildMenu,
    selected: s.selected,
    selectedBuilding: s.selectedBuilding,
    message: s.message,
  }));

  const startWave = useStore((s) => s.startWave);
  const selectBuildTower = useStore((s) => s.selectBuildTower);
  const selectBuildBuilding = useStore((s) => s.selectBuildBuilding);
  const confirmBuild = useStore((s) => s.confirmBuild);
  const closeFloat = useStore((s) => s.closeFloat);
  const setSpeed = useStore((s) => s.setSpeed);
  const upgrade = useStore((s) => s.upgrade);
  const sell = useStore((s) => s.sell);
  const upgradeBuilding = useStore((s) => s.upgradeBuilding);
  const sellBuilding = useStore((s) => s.sellBuilding);
  const cycleTarget = useStore((s) => s.cycleTarget);
  const upgradeHover = useStore((s) => s.handlers.onUpgradeHover);
  const restart = useStore((s) => s.restart);
  const openMenu = useStore((s) => s.openMenu);
  const resumeGame = useStore((s) => s.resumeGame);
  // rev9: crit booster item inventory + spend action (tower float panel).
  const critItems = useStore((s) => s.critItems);
  const useCritItem = useStore((s) => s.useCritItem);

  // Main menu state.
  const menu = useStore((s) => ({
    menuOpen: s.menuOpen,
    canResume: s.canResume,
    selectedWorldId: s.selectedWorldId,
    activeSeed: s.activeSeed,
    seedDraft: s.seedDraft,
    savedRun: s.savedRun,
    controlsInverted: s.controlsInverted,
    popupScale: s.popupScale,
    popupPerspective: s.popupPerspective,
    language: s.language,
    sfxVolume: s.sfxVolume,
    sfxMuted: s.sfxMuted,
    musicVolume: s.musicVolume,
    musicMuted: s.musicMuted,
  }));
  const selectWorld = useStore((s) => s.selectWorld);
  const setControls = useStore((s) => s.setControls);
  const setLanguage = useStore((s) => s.setLanguage);
  const setPopupScale = useStore((s) => s.setPopupScale);
  const setPopupPerspective = useStore((s) => s.setPopupPerspective);
  const setMessage = useStore((s) => s.setMessage);
  const startGame = useStore((s) => s.startGame);
  const setSeedDraft = useStore((s) => s.setSeedDraft);
  const applySeed = useStore((s) => s.handlers.onApplySeed);
  const setSfxVolume = useStore((s) => s.setSfxVolume);
  const setSfxMuted = useStore((s) => s.setSfxMuted);
  const setMusicVolume = useStore((s) => s.setMusicVolume);
  const setMusicMuted = useStore((s) => s.setMusicMuted);
  const continueSavedRun = useStore((s) => s.continueSavedRun);
  const exportSaveCode = useStore((s) => s.exportSaveCode);
  const importSaveCode = useStore((s) => s.importSaveCode);
  const worldList = Object.values(WORLDS);

  // Seed copy-to-clipboard states: HUD row, menu box, death and victory screens.
  const menuSeedCopy = useCopyState();
  const hudSeedCopy = useCopyState();
  const overSeedCopy = useCopyState();
  const victorySeedCopy = useCopyState();
  const saveCodeCopy = useCopyState();
  const [saveCodeDraft, setSaveCodeDraft] = useState("");

  // Refinement 3 (Docs/Audio.md): New Run needs a second tap — one accidental
  // tap must not delete the live run. The arm state auto-disarms after 3 s and
  // whenever the pause menu closes or the run ends.
  const [newRunArmed, setNewRunArmed] = useState(false);
  const newRunTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (newRunTimer.current) clearTimeout(newRunTimer.current);
    },
    []
  );
  useEffect(() => {
    if (!menu.menuOpen || !menu.canResume) {
      setNewRunArmed(false);
      if (newRunTimer.current) {
        clearTimeout(newRunTimer.current);
        newRunTimer.current = null;
      }
    }
  }, [menu.menuOpen, menu.canResume]);
  const handleNewRun = () => {
    if (!newRunArmed) {
      setNewRunArmed(true);
      if (newRunTimer.current) clearTimeout(newRunTimer.current);
      newRunTimer.current = setTimeout(() => setNewRunArmed(false), 3000);
      return;
    }
    if (newRunTimer.current) clearTimeout(newRunTimer.current);
    setNewRunArmed(false);
    startGame();
  };

  const selected = ui.selected;
  const selectedBuilding = ui.selectedBuilding;
  const buildMenu = ui.buildMenu;
  const floatOpen = Boolean(selected || selectedBuilding || buildMenu);
  const ended = useStore((s) => s.ended);
  const victory = useStore((s) => s.victory);
  const banner = useStore((s) => s.banner);
  const showNextWave = stats.betweenWaves && !stats.gameOver && stats.lives > 0 && !ended;
  const towers = Object.values(TOWER_DEFS);
  const buildings = BUILDING_LIST;

  // rev7/rev8: the picker target decides which def namespace the preview uses.
  const previewDef = buildMenu
    ? buildMenu.target.kind === "tower"
      ? TOWER_DEFS[buildMenu.target.defId]
      : BUILDING_DEFS[buildMenu.target.defId]
    : null;
  const canAffordPreview = previewDef ? stats.gold >= previewDef.cost : false;

  // PC keyboard shortcuts: Esc peels one layer at a time, 1-4 pick tower in
  // build menu, Enter confirms, Space starts wave.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const s = useUI.getState();

      // Esc peels one layer at a time:
      // Privacy Policy → paused Main Menu → float popover → open Menu.
      if (e.key === "Escape") {
        // Privacy modal sits above the main menu — let its own Esc listener
        // close it first (the overlay is still in the DOM at keydown time).
        if (document.getElementById("privacy-overlay")) return;
        e.preventDefault();
        if (s.menuOpen) {
          // Paused mid-run: Esc resumes. Main menu / Game Over: Esc stays put.
          if (s.canResume) resumeGame();
        } else if (s.buildMenu || s.selected || s.selectedBuilding) {
          closeFloat();
        } else if (!s.gameOver) {
          openMenu();
        }
        return;
      }

      // Main menu is up: no game hotkeys (Privacy-Esc läuft separat).
      if (s.menuOpen) return;

      if (e.key >= "1" && e.key <= "9" && s.buildMenu) {
        const idx = Number(e.key) - 1;
        if (idx < towers.length) {
          e.preventDefault();
          selectBuildTower(towers[idx].id);
        } else if (idx >= towers.length && idx < towers.length + buildings.length) {
          // rev8: hotkeys after the tower block pick buildings (5/6).
          e.preventDefault();
          selectBuildBuilding(buildings[idx - towers.length].id);
        }
      } else if (e.key === "Enter" && s.buildMenu) {
        e.preventDefault();
        confirmBuild();
      } else if (e.key === " " || e.code === "Space") {
        if (s.betweenWaves && !s.gameOver && s.lives > 0 && !s.ended) {
          e.preventDefault();
          startWave();
        }
      } else if ((e.key === "t" || e.key === "T") && s.selected) {
        e.preventDefault();
        cycleTarget();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Escape closes the privacy modal.
  useEffect(() => {
    if (!privacyOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setPrivacyOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [privacyOpen]);

  return (
    <>
      <div className={`hud-shell ${menu.menuOpen ? "hidden" : ""}`}>
        {/* Top Bar: Stats + Speed */}
        <div className="hud-top">
          <div id="stats" className="glass-pill">
            {/* Row 1: the run seed — click/tap copies it for easy sharing. */}
            <button
              type="button"
              className={`hud-seed-btn ${hudSeedCopy.copied ? "copied" : ""}`}
              title={t("hud.seedCopyTitle")}
              onClick={() =>
                hudSeedCopy.triggerCopy(menu.activeSeed, () =>
                  setMessage({ key: "toasts.seedCopied" })
                )
              }
            >
              <span className="hud-seed-label">
                {t("hud.seedLabel")} <strong className="hud-seed-value">{menu.activeSeed}</strong>
              </span>
              <span className="hud-seed-action">
                {hudSeedCopy.copied ? t("hud.seedCopied") : t("hud.seedCopy")}
              </span>
            </button>

            {/* Row 2: gold | lives | wave. */}
            <div className="hud-stats-row">
              <div className="stat-item stat-gold" title={t("hud.goldTitle")}>
                <svg className="stat-icon" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="12" cy="12" r="9" opacity="0.25" />
                  <circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" strokeWidth="2.2" />
                  <path d="M12 8v8M9.5 10.5c0-1 1.1-1.5 2.5-1.5s2.5.5 2.5 1.5-1.1 1.5-2.5 1.5-2.5.5-2.5 1.5 1.1 1.5 2.5 1.5 2.5-.5 2.5-1.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
                <span>{stats.gold}</span>
              </div>

              <div className="stat-divider" />

              <div className={`stat-item stat-lives ${stats.lives <= 5 ? "low" : ""}`} title={t("hud.livesTitle")}>
                <svg className="stat-icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                <span>{stats.lives}</span>
              </div>

              <div className="stat-divider" />

              <div className="stat-item stat-wave" title={t("hud.waveTitle")}>
                <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <span>{t("hud.wave", { wave: stats.waveIndex })}</span>
              </div>
            </div>
          </div>

          <div className="hud-top-right">
            <div id="speedcontrols" className="glass-pill" aria-label={t("hud.speedAria")}>
              {([1, 2, 3] as Speed[]).map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`speed-btn ${s === ui.speed ? "selected" : ""}`}
                  onClick={() => setSpeed(s)}
                >
                  {s}x
                </button>
              ))}
            </div>

            {/* Menu button (Docs/Audio.md): opens the main menu / pause menu.
                Hidden automatically during the defeat cinematic —
                body.cinematic hides .hud-shell. */}
            <button
              id="hud-menu-btn"
              type="button"
              className="glass-pill hud-menu-btn"
              aria-label={t("menu.openAria")}
              title={t("menu.openTitle")}
              onClick={() => openMenu()}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Status Toast */}
        <div id="status">{ui.message ? tDynamic(ui.message.key, ui.message.params) : ""}</div>

        {/* Bottom Dock: Wave CTA */}
        <div className="hud-bottom">
          <button
            id="nextwave"
            type="button"
            className={showNextWave ? "" : "hidden"}
            onClick={() => startWave()}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
            <span>
              {stats.waveIndex === 0 ? t("hud.startWave1") : t("hud.nextWave", { wave: stats.waveIndex + 1 })}
            </span>
          </button>
        </div>
      </div>

      {/* Floating Popover: Upgrade/Sell for built towers OR Build Picker for empty tiles */}
      <div id="floatpanel" className={floatOpen ? "" : "hidden"}>
        {selected && (
          <>
            <div className="fp-card">
              <div className="fp-header">
                <span className="fp-title">{defName("towers", selected.defId)}</span>
                <div className="fp-header-right">
                  <span className="fp-tier">
                    {selected.nextCost != null ? t("hud.level", { level: selected.tier + 1 }) : t("hud.max")}
                  </span>
                  <button
                    type="button"
                    className="fp-close"
                    aria-label={t("hud.closeAria")}
                    onClick={() => closeFloat()}
                  >
                    ✕
                  </button>
                </div>
              </div>

              {selected.nextCost != null ? (
                <div className="fp-stats-grid">
                  <span className="fp-stat-label">{t("hud.statRange")}</span>
                  <span className="fp-stat-cur">{selected.range.toFixed(1)}</span>
                  <span className="fp-stat-arrow">→</span>
                  <span className="fp-stat-next">{selected.nextRange!.toFixed(1)}</span>

                  <span className="fp-stat-label">{t("hud.statDamage")}</span>
                  <span className="fp-stat-cur">{Math.round(selected.damage)}</span>
                  <span className="fp-stat-arrow">→</span>
                  <span className="fp-stat-next">{Math.round(selected.nextDamage!)}</span>

                  {/* Canonical DoT rows (Phase 6): one row per DotKind, labelled
                      via DOT_LABEL_KEY; the next cell previews tier+1. */}
                  {selected.dots?.map((row) => (
                    <Fragment key={row.kind}>
                      <span className="fp-stat-label">{t(DOT_LABEL_KEY[row.kind])}</span>
                      <span className="fp-stat-cur">{row.dps.toFixed(1)}/s</span>
                      <span className="fp-stat-arrow">→</span>
                      <span className="fp-stat-next">
                        {row.nextDps != null ? `${row.nextDps.toFixed(1)}/s` : "—"}
                      </span>
                    </Fragment>
                  ))}
                  {selected.freezeMeterMult != null && (
                    <>
                      <span className="fp-stat-label">{t("hud.statFreeze")}</span>
                      <span className="fp-stat-cur">×{selected.freezeMeterMult.toFixed(2)}</span>
                      <span className="fp-stat-arrow">→</span>
                      <span className="fp-stat-next">
                        {selected.nextFreezeMeterMult != null
                          ? `×${selected.nextFreezeMeterMult.toFixed(2)}`
                          : "—"}
                      </span>
                    </>
                  )}

                  {/* rev9: crit preview — crit stats are def-based (no tier
                      scaling yet), so next = current. */}
                  <span className="fp-stat-label">{t("hud.statCrit")}</span>
                  <span className="fp-stat-cur">
                    {Math.round(selected.critChance * 100)}% · ×{selected.critBoost.toFixed(1)}
                  </span>
                  <span className="fp-stat-arrow">→</span>
                  <span className="fp-stat-next">
                    {Math.round(selected.critChance * 100)}% · ×{selected.critBoost.toFixed(1)}
                  </span>
                </div>
              ) : (
                <div className="fp-stats-grid is-max">
                  <span className="fp-stat-label">{t("hud.statRange")}</span>
                  <span className="fp-stat-cur">{selected.range.toFixed(1)}</span>

                  <span className="fp-stat-label">{t("hud.statDamage")}</span>
                  <span className="fp-stat-cur">{Math.round(selected.damage)}</span>

                  {/* Canonical DoT rows (max tier: no next preview). */}
                  {selected.dots?.map((row) => (
                    <Fragment key={row.kind}>
                      <span className="fp-stat-label">{t(DOT_LABEL_KEY[row.kind])}</span>
                      <span className="fp-stat-cur">{row.dps.toFixed(1)}/s</span>
                    </Fragment>
                  ))}
                  {selected.freezeMeterMult != null && (
                    <>
                      <span className="fp-stat-label">{t("hud.statFreeze")}</span>
                      <span className="fp-stat-cur">×{selected.freezeMeterMult.toFixed(2)}</span>
                    </>
                  )}

                  {/* rev9: effective crit incl. stacked item bonuses. */}
                  <span className="fp-stat-label">{t("hud.statCrit")}</span>
                  <span className="fp-stat-cur">
                    {Math.round(selected.critChance * 100)}% · ×{selected.critBoost.toFixed(1)}
                  </span>
                </div>
              )}

              {/* rev9: spent crit items on this tower. Hidden until the player
                  actually owns one; capped items stay visible but disabled. */}
              {Object.values(CRIT_ITEMS).some((d) => (critItems[d.id] ?? 0) > 0) ? (
                <div className="fp-buttons">
                  {Object.values(CRIT_ITEMS).map((d) => {
                    const count = critItems[d.id] ?? 0;
                    if (count <= 0) return null;
                    const capped =
                      d.kind === "chance" ? selected.critCapChance <= 0 : selected.critCapBoost <= 0;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        className="fp-target"
                        disabled={capped}
                        onClick={() => useCritItem(d.id)}
                      >
                        {capped
                          ? t("hud.critMaxed", { name: defName("items", d.id) })
                          : t("hud.critUse", { name: defName("items", d.id), count })}
                      </button>
                    );
                  })}
                </div>
              ) : null}

              <button
                type="button"
                className="fp-target"
                onClick={() => cycleTarget()}
              >
                {t("hud.targetingPrefix")} <strong>{t(`hud.targeting.${selected.targeting}`)}</strong>
              </button>

              <div className="fp-buttons">
                {selected.nextCost != null ? (
                  <button
                    type="button"
                    className={`upgrade ${stats.gold >= selected.nextCost ? "can" : "cant"}`}
                    onMouseEnter={() => upgradeHover(true)}
                    onMouseLeave={() => upgradeHover(false)}
                    onClick={() => upgrade()}
                  >
                    {t("hud.upgrade", { cost: selected.nextCost })}
                  </button>
                ) : (
                  <button type="button" className="max" disabled>
                    {t("hud.maxTier")}
                  </button>
                )}
                <button type="button" className="sell" onClick={() => sell()}>
                  {t("hud.sell", { refund: selected.refund })}
                </button>
              </div>
            </div>
            <div className="fp-arrow" />
          </>
        )}

        {!selected && !selectedBuilding && buildMenu && previewDef && (
          <>
            <div className="fp-card">
              <div className="fp-header">
                <span className="fp-title">{t("hud.buildTower")}</span>
                <button
                  type="button"
                  className="fp-close"
                  aria-label={t("hud.closeAria")}
                  onClick={() => closeFloat()}
                >
                  ✕
                </button>
              </div>

              <div className="fp-build-grid">
                {towers.map((def, idx) => {
                  const affordable = stats.gold >= def.cost;
                  const isPreview =
                    buildMenu.target.kind === "tower" && buildMenu.target.defId === def.id;
                  return (
                    <button
                      key={def.id}
                      type="button"
                      className={`fp-tower-opt ${isPreview ? "selected" : ""} ${!affordable ? "unaffordable" : ""}`}
                      onClick={() => selectBuildTower(def.id)}
                    >
                      <span className="hotkey-badge">{idx + 1}</span>
                      <span className="fp-opt-top">
                        <span
                          className="tower-swatch"
                          style={{ color: rgbCss(def.color), backgroundColor: rgbCss(def.color) }}
                        />
                        <span>{defName("towers", def.id)}</span>
                      </span>
                      <span className="fp-opt-cost">{def.cost}g</span>
                    </button>
                  );
                })}
              </div>

              {/* rev8: Buildings section — same popover, own swatches. */}
              <div className="fp-section-label">{t("hud.buildings")}</div>
              <div className="fp-build-grid">
                {buildings.map((def, idx) => {
                  const affordable = stats.gold >= def.cost;
                  const isPreview =
                    buildMenu.target.kind === "building" && buildMenu.target.defId === def.id;
                  return (
                    <button
                      key={def.id}
                      type="button"
                      className={`fp-tower-opt ${isPreview ? "selected" : ""} ${!affordable ? "unaffordable" : ""}`}
                      onClick={() => selectBuildBuilding(def.id)}
                    >
                      <span className="hotkey-badge">{towers.length + idx + 1}</span>
                      <span className="fp-opt-top">
                        <span
                          className="tower-swatch"
                          style={{ color: rgbCss(def.color), backgroundColor: rgbCss(def.color) }}
                        />
                        <span>{defName("buildings", def.id)}</span>
                      </span>
                      <span className="fp-opt-cost">{def.cost}g</span>
                    </button>
                  );
                })}
              </div>

              <div className="fp-buttons">
                <button
                  type="button"
                  className={`confirm-build ${canAffordPreview ? "can" : "cant"}`}
                  disabled={!canAffordPreview}
                  onClick={() => confirmBuild()}
                >
                  {canAffordPreview
                    ? t("hud.buildConfirm", {
                        name: defName(buildMenu.target.kind, buildMenu.target.defId),
                        cost: previewDef.cost,
                      })
                    : t("hud.needGold", { cost: previewDef.cost })}
                </button>
              </div>
            </div>
            <div className="fp-arrow" />
          </>
        )}

        {/* rev8: Upgrade / Sell popover for a selected BUILDING. */}
        {selectedBuilding && !selected && !buildMenu && (
          <>
            <div className="fp-card">
              <div className="fp-header">
                <span className="fp-title">{defName("buildings", selectedBuilding.defId)}</span>
                <div className="fp-header-right">
                  <span className="fp-tier">
                    {selectedBuilding.nextCost != null ? t("hud.level", { level: selectedBuilding.tier + 1 }) : t("hud.max")}
                  </span>
                  <button
                    type="button"
                    className="fp-close"
                    aria-label={t("hud.closeAria")}
                    onClick={() => closeFloat()}
                  >
                    ✕
                  </button>
                </div>
              </div>

              {/* Garrison + the same stat rows the tower panel has. Range is
                  per-tier (nextRange from the next tier's stats; flat for
                  non-campfire buildings), crit is def-based (next = current).
                  Damage scales with the building's tier damageMultiplier. */}
              {selectedBuilding.nextCost != null ? (
                <div className="fp-stats-grid">
                  <span className="fp-stat-label">{t("hud.statGarrison")}</span>
                  <span className="fp-stat-cur fp-stat-wide">
                    {selectedBuilding.npcAlive} / {selectedBuilding.npcMax}
                  </span>

                  <span className="fp-stat-label">{t("hud.statRange")}</span>
                  <span className="fp-stat-cur">{selectedBuilding.range.toFixed(1)}</span>
                  <span className="fp-stat-arrow">→</span>
                  <span className="fp-stat-next">
                    {selectedBuilding.nextRange != null ? selectedBuilding.nextRange.toFixed(1) : "—"}
                  </span>

                  <span className="fp-stat-label">{t("hud.statDamage")}</span>
                  <span className="fp-stat-cur">{Math.round(selectedBuilding.damage)}</span>
                  <span className="fp-stat-arrow">→</span>
                  <span className="fp-stat-next">
                    {selectedBuilding.nextDamage != null ? Math.round(selectedBuilding.nextDamage) : "—"}
                  </span>

                  <span className="fp-stat-label">{t("hud.statCrit")}</span>
                  <span className="fp-stat-cur">
                    {Math.round(selectedBuilding.critChance * 100)}% · ×{selectedBuilding.critBoost.toFixed(1)}
                  </span>
                  <span className="fp-stat-arrow">→</span>
                  <span className="fp-stat-next">
                    {Math.round(selectedBuilding.critChance * 100)}% · ×{selectedBuilding.critBoost.toFixed(1)}
                  </span>

                  {/* Canonical DoT rows (Campfire = burn): one row per DotKind,
                      duration fixed, dps scales with the tier damageMultiplier. */}
                  {selectedBuilding.dots?.map((row) => (
                    <Fragment key={row.kind}>
                      <span className="fp-stat-label">{t(DOT_LABEL_KEY[row.kind])}</span>
                      <span className="fp-stat-cur">{row.dps.toFixed(1)}/s</span>
                      <span className="fp-stat-arrow">→</span>
                      <span className="fp-stat-next">
                        {row.nextDps != null ? `${row.nextDps.toFixed(1)}/s` : "—"}
                      </span>
                    </Fragment>
                  ))}
                </div>
              ) : (
                <div className="fp-stats-grid is-max">
                  <span className="fp-stat-label">{t("hud.statGarrison")}</span>
                  <span className="fp-stat-cur">
                    {selectedBuilding.npcAlive} / {selectedBuilding.npcMax}
                  </span>

                  <span className="fp-stat-label">{t("hud.statRange")}</span>
                  <span className="fp-stat-cur">{selectedBuilding.range.toFixed(1)}</span>

                  <span className="fp-stat-label">{t("hud.statDamage")}</span>
                  <span className="fp-stat-cur">{Math.round(selectedBuilding.damage)}</span>

                  <span className="fp-stat-label">{t("hud.statCrit")}</span>
                  <span className="fp-stat-cur">
                    {Math.round(selectedBuilding.critChance * 100)}% · ×{selectedBuilding.critBoost.toFixed(1)}
                  </span>

                  {/* Canonical DoT rows (max tier: current dps only). */}
                  {selectedBuilding.dots?.map((row) => (
                    <Fragment key={row.kind}>
                      <span className="fp-stat-label">{t(DOT_LABEL_KEY[row.kind])}</span>
                      <span className="fp-stat-cur">{row.dps.toFixed(1)}/s</span>
                    </Fragment>
                  ))}
                </div>
              )}

              {/* Campfire warmth hint — deliberately vague: no heal strength
                  or revive numbers, just "may benefit nearby troops". */}
              {BUILDING_DEFS[selectedBuilding.defId]?.warmth && (
                <div className="fp-note">{t("hud.campfireNote")}</div>
              )}

              <div className="fp-buttons">
                {selectedBuilding.nextCost != null ? (
                  <button
                    type="button"
                    className={`upgrade ${stats.gold >= selectedBuilding.nextCost ? "can" : "cant"}`}
                    onMouseEnter={() => upgradeHover(true)}
                    onMouseLeave={() => upgradeHover(false)}
                    onClick={() => upgradeBuilding()}
                  >
                    {t("hud.upgrade", { cost: selectedBuilding.nextCost })}
                  </button>
                ) : (
                  <button type="button" className="max" disabled>
                    {t("hud.maxTier")}
                  </button>
                )}
                <button type="button" className="sell" onClick={() => sellBuilding()}>
                  {t("hud.sell", { refund: selectedBuilding.refund })}
                </button>
              </div>
            </div>
            <div className="fp-arrow" />
          </>
        )}
      </div>

      {/* Main Menu Modal (im Stil der Privacy-Card) */}
      {menu.menuOpen && (
        <div id="mainmenu-overlay">
          <div className="menu-card" role="dialog" aria-modal="true" aria-label={t("menu.ariaLabel")}>
            <div className="menu-header">
              <div>
                <div className="menu-title">{t("menu.title")}</div>
                <div className="menu-subtitle">
                  {menu.canResume ? t("menu.paused") : t("menu.subtitle")}
                </div>
              </div>
              {menu.canResume && (
                <button
                  type="button"
                  className="fp-close"
                  aria-label={t("menu.resumeAria")}
                  onClick={() => resumeGame()}
                >
                  ✕
                </button>
              )}
            </div>
            <div className="menu-body">
              {/* 1. Select World */}
              <div className="menu-section">
                <label className="menu-label" htmlFor="menu-world">{t("menu.selectWorld")}</label>
                <select
                  id="menu-world"
                  className="menu-select"
                  value={menu.selectedWorldId}
                  onChange={(e) => selectWorld((e.target as HTMLSelectElement).value)}
                >
                  {worldList.map((m) => (
                    <option key={m.id} value={m.id}>{defName("maps", m.id)}</option>
                  ))}
                </select>
              </div>

              {/* 2. Seed — merged row: editable field (pre-filled with the
                  active seed) + Copy + Load. Load / Enter writes ?seed= into
                  the URL and rebuilds the run in-place (no page reload;
                  stable in Android + Steam wrappers). */}
              <div className="menu-section">
                <span className="menu-label">{t("menu.seedLabel")}</span>
                <div className="menu-seed-row">
                  <input
                    class="menu-input menu-seed-input"
                    type="text"
                    inputmode="text"
                    autocomplete="off"
                    spellcheck={false}
                    placeholder={t("menu.seedPlaceholder")}
                    value={menu.seedDraft}
                    onInput={(e) => setSeedDraft((e.target as HTMLInputElement).value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        // Paused mid-run: loading a seed would wipe the live
                        // run (Refinement 1) — the Load button is disabled too.
                        if (menu.canResume) return;
                        applySeed(menu.seedDraft);
                      }
                    }}
                  />
                  <button
                    type="button"
                    class={`menu-seed-copy ${menuSeedCopy.copied ? "copied" : ""}`}
                    title={t("menu.seedCopyTitle")}
                    onClick={() => menuSeedCopy.triggerCopy(menu.activeSeed)}
                  >
                    {menuSeedCopy.copied ? t("menu.seedCopied") : t("menu.seedCopy")}
                  </button>
                  <button
                    type="button"
                    class="menu-seed-apply"
                    disabled={menu.canResume}
                    onClick={() => applySeed(menu.seedDraft)}
                  >
                    {t("menu.seedLoad")}
                  </button>
                </div>
              </div>

              {/* 3. Save / Continue + TD1 transfer code (src/save/) */}
              <div className="menu-section">
                <span className="menu-label">{t("menu.savedRun")}</span>
                <div className="menu-save-box">
                  <span>
                    {menu.savedRun
                      ? t("menu.savedRunSummary", {
                          wave: menu.savedRun.waveIndex,
                          gold: menu.savedRun.gold,
                          map: defName("maps", menu.savedRun.mapId),
                        })
                      : t("menu.noSavedGame")}
                  </span>
                  {menu.savedRun && (
                    <button type="button" className="menu-mini-btn" onClick={() => continueSavedRun()}>
                      {t("menu.continue")}
                    </button>
                  )}
                </div>
                <div className="menu-seed-row">
                  <input
                    className="menu-input"
                    type="text"
                    spellcheck={false}
                    autocomplete="off"
                    placeholder={t("menu.saveCodePlaceholder")}
                    value={saveCodeDraft}
                    onInput={(e) => setSaveCodeDraft((e.target as HTMLInputElement).value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && saveCodeDraft.trim()) {
                        importSaveCode(saveCodeDraft);
                        setSaveCodeDraft("");
                      }
                    }}
                  />
                  <button
                    type="button"
                    className="menu-mini-btn"
                    onClick={() => {
                      const code = exportSaveCode();
                      if (code) saveCodeCopy.triggerCopy(code, () => setMessage({ key: "toasts.saveCodeCopied" }));
                    }}
                  >
                    {saveCodeCopy.copied ? t("menu.saveCodeCopied") : t("menu.saveCodeCopy")}
                  </button>
                  <button
                    type="button"
                    className="menu-mini-btn"
                    disabled={!saveCodeDraft.trim()}
                    onClick={() => {
                      importSaveCode(saveCodeDraft);
                      setSaveCodeDraft("");
                    }}
                  >
                    {t("menu.saveCodeImport")}
                  </button>
                </div>
              </div>

              <div className="menu-section">
                <span className="menu-label">{t("menu.controls")}</span>
                <div className="menu-controls-row">
                  <button
                    type="button"
                    className={`speed-btn ${menu.controlsInverted ? "" : "selected"}`}
                    onClick={() => setControls(false)}
                  >
                    {t("menu.controlsDefault")}
                  </button>
                  <button
                    type="button"
                    className={`speed-btn ${menu.controlsInverted ? "selected" : ""}`}
                    onClick={() => setControls(true)}
                  >
                    {t("menu.controlsInverted")}
                  </button>
                </div>
              </div>

              {/* Audio: Sound Effects & Music volume + mute (Docs/Audio.md).
                  Wired to the future audio engine via handlers.onAudioChange. */}
              <div className="menu-section">
                <span className="menu-label">{t("menu.audio")}</span>
                <div className="menu-slider-group">
                  <div className={`menu-slider-row ${menu.sfxMuted ? "is-muted" : ""}`}>
                    <div className="menu-slider-head">
                      <span>{t("menu.sfx")}</span>
                      <div className="menu-audio-right">
                        <span className="menu-slider-val">
                          {menu.sfxMuted ? t("menu.muted") : `${Math.round(menu.sfxVolume * 100)}%`}
                        </span>
                        <button
                          type="button"
                          className={`menu-mute-btn ${menu.sfxMuted ? "muted" : ""}`}
                          aria-pressed={menu.sfxMuted}
                          aria-label={menu.sfxMuted ? t("menu.unmuteSfx") : t("menu.muteSfx")}
                          onClick={() => setSfxMuted(!menu.sfxMuted)}
                        >
                          {menu.sfxMuted ? (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M11 5L6 9H2v6h4l5 4V5z" />
                              <path d="M23 9l-6 6M17 9l6 6" />
                            </svg>
                          ) : (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M11 5L6 9H2v6h4l5 4V5z" />
                              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                            </svg>
                          )}
                        </button>
                      </div>
                    </div>
                    <input
                      type="range"
                      className="menu-range"
                      aria-label={t("menu.sfx")}
                      min="0"
                      max="1"
                      step="0.05"
                      value={menu.sfxVolume}
                      onInput={(e) => setSfxVolume(Number((e.target as HTMLInputElement).value))}
                    />
                  </div>

                  <div className={`menu-slider-row ${menu.musicMuted ? "is-muted" : ""}`}>
                    <div className="menu-slider-head">
                      <span>{t("menu.music")}</span>
                      <div className="menu-audio-right">
                        <span className="menu-slider-val">
                          {menu.musicMuted ? t("menu.muted") : `${Math.round(menu.musicVolume * 100)}%`}
                        </span>
                        <button
                          type="button"
                          className={`menu-mute-btn ${menu.musicMuted ? "muted" : ""}`}
                          aria-pressed={menu.musicMuted}
                          aria-label={menu.musicMuted ? t("menu.unmuteMusic") : t("menu.muteMusic")}
                          onClick={() => setMusicMuted(!menu.musicMuted)}
                        >
                          {menu.musicMuted ? (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M11 5L6 9H2v6h4l5 4V5z" />
                              <path d="M23 9l-6 6M17 9l6 6" />
                            </svg>
                          ) : (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M11 5L6 9H2v6h4l5 4V5z" />
                              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                            </svg>
                          )}
                        </button>
                      </div>
                    </div>
                    <input
                      type="range"
                      className="menu-range"
                      aria-label={t("menu.music")}
                      min="0"
                      max="1"
                      step="0.05"
                      value={menu.musicVolume}
                      onInput={(e) => setMusicVolume(Number((e.target as HTMLInputElement).value))}
                    />
                  </div>
                </div>
              </div>

              <div className="menu-section">
                <span className="menu-label">{t("menu.language")}</span>
                <div className="menu-controls-row">
                  {SUPPORTED_LANGS.map((lng) => (
                    <button
                      key={lng}
                      type="button"
                      className={`speed-btn ${menu.language === lng ? "selected" : ""}`}
                      onClick={() => setLanguage(lng)}
                    >
                      {lng.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <div className="menu-section">
                <span className="menu-label">{t("menu.damagePopups")}</span>
                <div className="menu-slider-group">
                  <div className="menu-slider-row">
                    <div className="menu-slider-head">
                      <span>{t("menu.popupScale")}</span>
                      <span className="menu-slider-val">{menu.popupScale.toFixed(1)}×</span>
                    </div>
                    <input
                      type="range"
                      className="menu-range"
                      min="0.5"
                      max="2"
                      step="0.1"
                      value={menu.popupScale}
                      onInput={(e) => setPopupScale(Number((e.target as HTMLInputElement).value))}
                    />
                  </div>

                  <div className="menu-slider-row">
                    <div className="menu-slider-head">
                      <span>{t("menu.popupPerspective")}</span>
                      <span className="menu-slider-val">{menu.popupPerspective.toFixed(1)}</span>
                    </div>
                    <input
                      type="range"
                      className="menu-range"
                      min="0"
                      max="1"
                      step="0.1"
                      value={menu.popupPerspective}
                      onInput={(e) => setPopupPerspective(Number((e.target as HTMLInputElement).value))}
                    />
                  </div>

                  {(Math.abs(menu.popupScale - 1) > 0.001 ||
                    Math.abs(menu.popupPerspective - 0.6) > 0.001) && (
                    <button
                      type="button"
                      className="menu-reset-link"
                      onClick={() => {
                        setPopupScale(1);
                        setPopupPerspective(0.6);
                      }}
                    >
                      {t("menu.resetDefaults")}
                    </button>
                  )}
                </div>
              </div>

              {menu.canResume ? (
                <div className="menu-actions">
                  <button
                    type="button"
                    className="menu-btn-secondary"
                    onClick={handleNewRun}
                  >
                    {newRunArmed ? t("menu.newRunConfirm") : t("menu.newRun")}
                  </button>
                  <button id="menu-start" type="button" onClick={() => resumeGame()}>
                    {t("menu.resume")}
                  </button>
                </div>
              ) : (
                <button id="menu-start" type="button" onClick={() => startGame()}>
                  {t("menu.startGame")}
                </button>
              )}
            </div>
            <div className="menu-footer">
              <button
                type="button"
                className="menu-privacy-btn"
                onClick={() => setPrivacyOpen(true)}
              >
                {t("menu.privacyPolicy")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Privacy Policy Modal */}
      {privacyOpen && (
        <div
          id="privacy-overlay"
          onClick={() => setPrivacyOpen(false)}
        >
          <div
            className="privacy-card"
            role="dialog"
            aria-modal="true"
            aria-label="Privacy Policy"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="privacy-header">
              <span className="privacy-title">Privacy Policy</span>
              <button
                type="button"
                className="fp-close"
                aria-label="Close"
                onClick={() => setPrivacyOpen(false)}
              >
                ✕
              </button>
            </div>
            <div className="privacy-body">
              <h3>1. General Information &amp; Controller</h3>
              <p>
                Protecting your personal data is a top priority for us. This browser game is a purely private hobby
                project with no commercial intent. The operator does not actively collect any personal data such as
                names or email addresses.
              </p>
              <p>
                Responsible for this website: Christopher Kendler<br />
                Email: <a href="mailto:trsatoshi@gmail.com">trsatoshi@gmail.com</a>
              </p>

              <h3>2. Hosting (Vercel)</h3>
              <p>
                This website is hosted via the service provider Vercel Inc. (440 N Barranca Ave #4133, Covina, CA
                91723, USA).
              </p>
              <p>
                When you access this game, Vercel's web server automatically collects technically necessary connection
                data (server log files), including your IP address, the time of access, and information about your
                browser and operating system. This processing is technically required to deliver the game to you safely
                and reliably (legal basis: Art. 6(1)(f) GDPR – legitimate interest in the secure provision of the
                website).
              </p>
              <p>
                Vercel also processes data in the USA and is certified under the EU-US Data Privacy Framework, ensuring
                an adequate level of data protection. Further information can be found in the{" "}
                <a
                  href="https://vercel.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Vercel Privacy Policy
                </a>
                .
              </p>

              <h3>3. Web Analytics (Vercel Web Analytics)</h3>
              <p>
                To understand how often the game is accessed and on which devices it is played, this website uses
                Vercel Web Analytics (provided by Vercel Inc.).
              </p>
              <p>
                Vercel Web Analytics does not use cookies and does not store persistent identifiers on your device.
                Instead, an anonymous hash is generated from the technical data of your request (such as IP address and
                browser information), which is automatically discarded after 24 hours. As a result, visitors cannot be
                recognized or tracked across multiple days or across different websites. Only aggregated, anonymous
                statistics are collected (e.g., page views, approximate location at the country level, device type, and
                browser). This processing is based on our legitimate interest in the statistical analysis and
                improvement of this hobby project (Art. 6(1)(f) GDPR). More details can be found in the{" "}
                <a
                  href="https://vercel.com/docs/analytics"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Vercel Web Analytics Documentation
                </a>
                .
              </p>

              <h3>4. Local Storage</h3>
              <p>
                If game progress or settings are saved, this happens exclusively locally in your own browser (Local
                Storage). This data never leaves your device and cannot be viewed by us.
              </p>

              <h3>5. Your Rights</h3>
              <p>
                In principle, you have the right to access, rectification, erasure, restriction of processing, data
                portability, withdrawal of consent, and objection. If you believe that the processing of your data
                violates data protection law, you can lodge a complaint with the Austrian Data Protection Authority
                (Österreichische Datenschutzbehörde, Barichgasse 40–42, 1030 Vienna,{" "}
                <a href="mailto:dsb@dsb.gv.at">dsb@dsb.gv.at</a>).
              </p>

              <h3>6. Disclosure (Offenlegung gemäß § 25 Mediengesetz)</h3>
              <p>
                This website is a purely private, non-commercial hobby project (Kleines Medium ohne
                Gewinnerzielungsabsicht).
              </p>
              <p>
                Media Owner &amp; Operator (Medieninhaber): Christopher Kendler
                <br />
                Location (Wohnort): Bischofshofen, Austria
                <br />
                Contact: <a href="mailto:trsatoshi@gmail.com">trsatoshi@gmail.com</a>
                <br />
                Purpose (Blattlinie): Non-commercial private browser game project.
              </p>

              <h3>7. Copyright &amp; Third-Party Assets</h3>
              <p>
                All code, game mechanics, and original content are created by the operator unless stated
                otherwise. Third-party 3D models, textures, icons, and audio used in this hobby project are
                sourced under CC0 (Public Domain) or compatible open licenses.
              </p>
              <p>
                If you believe any asset was included in error or infringes upon your copyright, please contact{" "}
                <a href="mailto:trsatoshi@gmail.com">trsatoshi@gmail.com</a> and it will be removed
                immediately.
              </p>
              <p>
                Open-source software notices and third-party licenses can be viewed{" "}
                <a href="/third-party-licenses.txt" target="_blank" rel="noopener noreferrer">
                  here
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      )}

      {banner && <div id="milestone-banner">{banner}</div>}

      {/* Victory Modal */}
      {victory && (
        <div id="gameover" className="victory">
          <div className="gameover-card">
            <div className="gameover-title">{t("victory.title")}</div>
            <p>{t("victory.subtitle", { wave: stats.waveIndex })}</p>

            {/* Seed of the run just played — one click/tap copies it. */}
            <button
              type="button"
              className={`menu-seed-box ${victorySeedCopy.copied ? "copied" : ""}`}
              title={t("victory.seedCopyTitle")}
              onClick={() => victorySeedCopy.triggerCopy(menu.activeSeed)}
            >
              <span className="menu-seed-value">{t("victory.seedLabel", { seed: menu.activeSeed })}</span>
              <span className="menu-seed-right">
                <span className="menu-copy-hint">
                  {victorySeedCopy.copied ? t("victory.copied") : t("victory.copy")}
                </span>
              </span>
            </button>

            <RunStatsBlock />

            <div className="gameover-actions">
              <button id="gameover-menu" type="button" onClick={() => openMenu()}>
                {t("victory.menu")}
              </button>
              <button id="restart" type="button" onClick={() => restart()}>
                {t("victory.playAgain")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Game Over Modal */}
      {stats.gameOver && (
        <div id="gameover">
          <div className="gameover-card">
            <div className="gameover-title">{t("death.title")}</div>
            <div className="gameover-sub">
              {t("death.subtitle", { wave: stats.waveIndex })}
            </div>

            {/* Seed of the run just played — one click/tap copies it. */}
            <button
              type="button"
              className={`menu-seed-box ${overSeedCopy.copied ? "copied" : ""}`}
              title={t("death.seedCopyTitle")}
              onClick={() => overSeedCopy.triggerCopy(menu.activeSeed)}
            >
              <span className="menu-seed-value">{t("death.seedLabel", { seed: menu.activeSeed })}</span>
              <span className="menu-seed-right">
                <span className="menu-copy-hint">
                  {overSeedCopy.copied ? t("death.copied") : t("death.copy")}
                </span>
              </span>
            </button>

            <RunStatsBlock />

            <div className="gameover-actions">
              <button id="gameover-menu" type="button" onClick={() => openMenu()}>
                {t("death.menu")}
              </button>
              <button id="restart" type="button" onClick={() => restart()}>
                {t("death.playAgain")}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export type { Speed };