// Preact + Zustand HUD overlay.
import { TOWER_DEFS } from "../data/types.ts";
import { useUI, type Speed } from "./store.ts";
import { useState, useEffect } from "preact/hooks";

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

function rgbCss(c: [number, number, number]): string {
  return `rgb(${Math.round(c[0] * 255)}, ${Math.round(c[1] * 255)}, ${Math.round(c[2] * 255)})`;
}

export function HUD() {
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
    message: s.message,
  }));

  const startWave = useStore((s) => s.startWave);
  const selectBuildTower = useStore((s) => s.selectBuildTower);
  const confirmBuild = useStore((s) => s.confirmBuild);
  const closeFloat = useStore((s) => s.closeFloat);
  const setSpeed = useStore((s) => s.setSpeed);
  const upgrade = useStore((s) => s.upgrade);
  const sell = useStore((s) => s.sell);
  const cycleTarget = useStore((s) => s.cycleTarget);
  const upgradeHover = useStore((s) => s.handlers.onUpgradeHover);
  const restart = useStore((s) => s.restart);

  const selected = ui.selected;
  const buildMenu = ui.buildMenu;
  const floatOpen = Boolean(selected || buildMenu);
  const showNextWave = stats.betweenWaves && !stats.gameOver;
  const towers = Object.values(TOWER_DEFS);

  const previewDef = buildMenu ? TOWER_DEFS[buildMenu.previewDefId] : null;
  const canAffordPreview = previewDef ? stats.gold >= previewDef.cost : false;

  // PC keyboard shortcuts: 1-4 pick tower in build menu, Enter confirms, Space starts wave, Esc closes.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const s = useUI.getState();

      if (e.key >= "1" && e.key <= "9" && s.buildMenu) {
        const idx = Number(e.key) - 1;
        if (idx < towers.length) {
          e.preventDefault();
          selectBuildTower(towers[idx].id);
        }
      } else if (e.key === "Enter" && s.buildMenu) {
        e.preventDefault();
        confirmBuild();
      } else if (e.key === " " || e.code === "Space") {
        if (s.betweenWaves && !s.gameOver) {
          e.preventDefault();
          startWave();
        }
      } else if ((e.key === "t" || e.key === "T") && s.selected) {
        e.preventDefault();
        cycleTarget();
      } else if (e.key === "Escape" && (s.buildMenu || s.selected)) {
        e.preventDefault();
        closeFloat();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <div className="hud-shell">
        {/* Top Bar: Stats + Speed */}
        <div className="hud-top">
          <div id="stats" className="glass-pill">
            <div className="stat-item stat-gold" title="Gold">
              <svg className="stat-icon" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="12" r="9" opacity="0.25" />
                <circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" strokeWidth="2.2" />
                <path d="M12 8v8M9.5 10.5c0-1 1.1-1.5 2.5-1.5s2.5.5 2.5 1.5-1.1 1.5-2.5 1.5-2.5.5-2.5 1.5 1.1 1.5 2.5 1.5 2.5-.5 2.5-1.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              <span>{stats.gold}</span>
            </div>

            <div className="stat-divider" />

            <div className={`stat-item stat-lives ${stats.lives <= 5 ? "low" : ""}`} title="Lives">
              <svg className="stat-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
              <span>{stats.lives}</span>
            </div>

            <div className="stat-divider" />

            <div className="stat-item stat-wave" title="Wave">
              <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <span>Wave {stats.waveIndex}</span>
            </div>
          </div>

          <div id="speedcontrols" className="glass-pill" aria-label="Simulation speed">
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
        </div>

        {/* Status Toast */}
        <div id="status">{ui.message}</div>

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
            <span>{stats.waveIndex === 0 ? "Start Wave 1" : `Next Wave (${stats.waveIndex + 1})`}</span>
          </button>
        </div>
      </div>

      {/* Floating Popover: Upgrade/Sell for built towers OR Build Picker for empty tiles */}
      <div id="floatpanel" className={floatOpen ? "" : "hidden"}>
        {selected && (
          <>
            <div className="fp-card">
              <div className="fp-header">
                <span className="fp-title">
                  {TOWER_DEFS[selected.defId]?.displayName ?? selected.defId}
                </span>
                <div className="fp-header-right">
                  <span className="fp-tier">
                    {selected.nextCost != null ? `LV ${selected.tier + 1}` : "MAX"}
                  </span>
                  <button
                    type="button"
                    className="fp-close"
                    aria-label="Close"
                    onClick={() => closeFloat()}
                  >
                    ✕
                  </button>
                </div>
              </div>

              {selected.nextCost != null ? (
                <div className="fp-stats-grid">
                  <span className="fp-stat-label">Range</span>
                  <span className="fp-stat-cur">{selected.range.toFixed(1)}</span>
                  <span className="fp-stat-arrow">→</span>
                  <span className="fp-stat-next">{selected.nextRange!.toFixed(1)}</span>

                  <span className="fp-stat-label">Damage</span>
                  <span className="fp-stat-cur">{Math.round(selected.damage)}</span>
                  <span className="fp-stat-arrow">→</span>
                  <span className="fp-stat-next">{Math.round(selected.nextDamage!)}</span>
                </div>
              ) : (
                <div className="fp-stats-grid is-max">
                  <span className="fp-stat-label">Range</span>
                  <span className="fp-stat-cur">{selected.range.toFixed(1)}</span>

                  <span className="fp-stat-label">Damage</span>
                  <span className="fp-stat-cur">{Math.round(selected.damage)}</span>
                </div>
              )}

              <button
                type="button"
                className="fp-target"
                onClick={() => cycleTarget()}
              >
                Target: <strong>{selected.targeting}</strong>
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
                    Upgrade ({selected.nextCost}g)
                  </button>
                ) : (
                  <button type="button" className="max" disabled>
                    Max Tier
                  </button>
                )}
                <button type="button" className="sell" onClick={() => sell()}>
                  Sell (+{selected.refund}g)
                </button>
              </div>
            </div>
            <div className="fp-arrow" />
          </>
        )}

        {!selected && buildMenu && previewDef && (
          <>
            <div className="fp-card">
              <div className="fp-header">
                <span className="fp-title">Build Tower</span>
                <button
                  type="button"
                  className="fp-close"
                  aria-label="Close"
                  onClick={() => closeFloat()}
                >
                  ✕
                </button>
              </div>

              <div className="fp-build-grid">
                {towers.map((def, idx) => {
                  const affordable = stats.gold >= def.cost;
                  const isPreview = def.id === buildMenu.previewDefId;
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
                        <span>{def.displayName}</span>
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
                    ? `Build ${previewDef.displayName} (${previewDef.cost}g)`
                    : `Need ${previewDef.cost}g`}
                </button>
              </div>
            </div>
            <div className="fp-arrow" />
          </>
        )}
      </div>

      {/* Game Over Modal */}
      {stats.gameOver && (
        <div id="gameover">
          <div className="gameover-card">
            <div className="gameover-title">Defeat</div>
            <div className="gameover-sub">
              Your shrine fell on Wave {stats.waveIndex}
            </div>
            <button id="restart" type="button" onClick={() => restart()}>
              Play Again
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export type { Speed };