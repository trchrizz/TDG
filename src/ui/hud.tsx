// Preact + Zustand HUD overlay (Milestone 2 — replaces the vanilla DOM HUD).
//
// Renders run stats, a build bar, a speed toggle, an upgrade/sell panel for the
// selected tower, and the next-wave / restart buttons. It re-renders only when
// the subscribed Zustand slices change, so there is no per-frame DOM reflow.
import { TOWER_DEFS } from "../data/types.ts";
import { useUI, type Speed } from "./store.ts";
import { useState, useEffect } from "preact/hooks";

// Tiny Preact-compatible selector hook over the vanilla zustand store.
// Subscribes to store changes and re-renders only when the selected slice
// reference changes (zustand returns a new object from the selector).
function useStore<T>(selector: (s: ReturnType<typeof useUI.getState>) => T): T {
  const [snap, setSnap] = useState(() => selector(useUI.getState()));
  useEffect(() => {
    const unsub = useUI.subscribe(() => {
      const next = selector(useUI.getState());
      if (next !== snap) setSnap(next);
    });
    return unsub;
  }, [snap]);
  return snap;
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
    chosen: s.chosen,
    selected: s.selected,
    message: s.message,
  }));
  const startWave = useStore((s) => s.startWave);
  const choose = useStore((s) => s.choose);
  const setSpeed = useStore((s) => s.setSpeed);
  const upgrade = useStore((s) => s.upgrade);
  const sell = useStore((s) => s.sell);
  const upgradeHover = useStore((s) => s.handlers.onUpgradeHover);
  const restart = useStore((s) => s.restart);

  const selected = ui.selected;
  const showNextWave = stats.betweenWaves && !stats.gameOver;

  return (
    <>
      <div id="stats">
        <span>Gold: {stats.gold}</span>
        <span>Lives: {stats.lives}</span>
        <span>Wave: {stats.waveIndex}</span>
      </div>

      {/* Floating tower panel: positioned over the selected tower every
          frame by the render layer (Game pins #floatpanel via CSS transform). */}
      <div id="floatpanel" className={selected ? "" : "hidden"}>
        {selected && (
          <>
            <div className="fp-card">
              <div className="fp-info">
                {TOWER_DEFS[selected.defId]?.displayName ?? selected.defId} Lv {selected.tier + 1} — range {selected.range.toFixed(1)}
                {selected.nextRange != null ? ` → ${selected.nextRange.toFixed(1)}` : " (max)"}
              </div>
              <div className="fp-buttons">
                {selected.nextCost != null ? (
                  <button
                    className={`upgrade ${stats.gold >= selected.nextCost ? "can" : "cant"}`}
                    onMouseEnter={() => upgradeHover(true)}
                    onMouseLeave={() => upgradeHover(false)}
                    onClick={() => upgrade()}
                  >
                    Upgrade ({selected.nextCost})
                  </button>
                ) : (
                  <button className="max" disabled>
                    Max
                  </button>
                )}
                <button className="sell" onClick={() => sell()}>
                  Sell (+{selected.refund})
                </button>
              </div>
            </div>
            <div className="fp-arrow" />
          </>
        )}
      </div>

      <div id="status">{ui.message}</div>

      <div id="buildbar">
        {Object.values(TOWER_DEFS).map((def) => (
          <button
            key={def.id}
            className={def.id === ui.chosen ? "tower-btn selected" : "tower-btn"}
            onClick={() => choose(def.id)}
          >
            {def.displayName} ({def.cost})
          </button>
        ))}
      </div>

      <div id="speedcontrols">
        <span>Speed: </span>
        {[1, 2, 3].map((s) => (
          <button
            key={s}
            className={s === ui.speed ? "selected" : ""}
            onClick={() => setSpeed(s as Speed)}
          >
            {s}x
          </button>
        ))}
      </div>

      <button id="nextwave" className={showNextWave ? "" : "hidden"} onClick={() => startWave()}>
        Next Wave
      </button>

      <button id="restart" className={!stats.gameOver ? "hidden" : ""} onClick={() => restart()}>
        Restart
      </button>
    </>
  );
}

// Re-export Speed for callers that need the type.
export type { Speed };
