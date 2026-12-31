i need the posibility to go back t the main menu before i start a wave and while i am in the wave. i am still not sure if opening the main menu should pause the game or only overlay it. and while we are wroling on the the menu il want an additional sektion for Audio where i can change volume or mute effects and music.

Pause the game when opening the menu mid-run, while keeping the modal frosted over the frozen canvas—and split the menu action into Resume vs. New Run.

Why not overlay-only: On phones and in fast x2/x3 waves, players open the menu to change volume, switch controls, or answer an interruption. Losing lives or dying behind a blurred modal feels unfair.

Before Wave 1 / between waves: Nothing is moving anyway, so pausing has no downside and avoids wasting battery on background ticks.

One important bug to fix at the same time: Right now, pressing Start Game always calls startRunWithWorld(), which runs sim.world.clear() and wipes your active run. Changing the World dropdown also calls startRunWithWorld() immediately. Adding a canResume flag fixes both so opening the menu mid-run never destroys your progress.   
main.tsx

(Note on runner.ts: only startSim, setSpeed, and stopSim are visible from main.tsx. The snippet below uses stopSim() / startSim() directly, with a note on adding setPaused(bool) if you want the 3D scene to keep animating behind the modal without advancing the sim.)   
main.tsx

1. src/ui/store.ts — Add canResume, Menu Actions & Audio Settings
Add AudioSettings, boolean/clamp persistence helpers (mirroring your existing loadNumberSetting), canResume, and the audio mutators. Also guard selectWorld so picking a dropdown option while paused does not wipe your live run.   
store.ts

TypeScript
export interface AudioSettings {
  sfxVolume: number;   // 0..1
  sfxMuted: boolean;
  musicVolume: number; // 0..1
  musicMuted: boolean;
}
Add to HUDHandlers:   
store.ts

TypeScript
  onOpenMenu: () => void;
  onResumeGame: () => void;
  onAudioChange: (audio: AudioSettings) => void;
Add to UIState:   
store.ts

TypeScript
  // true while a run is active (before Wave 1, between waves, or mid-wave)
  // so opening the menu shows Resume / New Run instead of wiping the board.
  canResume: boolean;
  // Audio settings (persisted in localStorage; wired to your future audio engine).
  sfxVolume: number;
  sfxMuted: boolean;
  musicVolume: number;
  musicMuted: boolean;
  // New mutators / actions:
  setCanResume: (v: boolean) => void;
  resumeGame: () => void;
  setSfxVolume: (volume: number) => void;
  setSfxMuted: (muted: boolean) => void;
  setMusicVolume: (volume: number) => void;
  setMusicMuted: (muted: boolean) => void;
Add to noopHandlers:   
store.ts

TypeScript
  onOpenMenu: () => {},
  onResumeGame: () => {},
  onAudioChange: () => {},
Add helpers next to loadNumberSetting:   
store.ts

TypeScript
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
Add initial state values inside createStore<UIState>((set, get) => ({ ... })):   
store.ts

TypeScript
  canResume: false,
  sfxVolume: clamp01(loadNumberSetting("tdg_sfx_volume", 0.8)),
  sfxMuted: loadBoolSetting("tdg_sfx_muted", false),
  musicVolume: clamp01(loadNumberSetting("tdg_music_volume", 0.5)),
  musicMuted: loadBoolSetting("tdg_music_muted", false),
Update setStats, openMenu, selectWorld, and add the new actions:   
store.ts

TypeScript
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

  setCanResume: (v) => set({ canResume: v }),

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

  selectWorld: (worldId) => {
    if (!MAPS[worldId]) return;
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
  restart: () => {
    set({ menuOpen: false, canResume: true });
    get().handlers.onRestart();
  },
2. src/main.tsx — Pause/Resume & Audio Hook
Track pausedByMenu, update applyNewSeed so Start Game / New Run honors an edited seed while Load stays on the menu with canResume: false, and apply persisted audio settings once at boot right beside your popup settings.   
main.tsx

Add right below let lastBuildDefId = "cannon";:   
main.tsx

TypeScript
  let pausedByMenu = false;

  // Hook for your future audio engine (Web Audio / Howler / HTMLAudioElement).
  // Effective gain per channel = muted ? 0 : volume.
  function applyAudioSettings(audio: {
    sfxVolume: number;
    sfxMuted: boolean;
    musicVolume: number;
    musicMuted: boolean;
  }) {
    const _sfxGain = audio.sfxMuted ? 0 : audio.sfxVolume;
    const _musicGain = audio.musicMuted ? 0 : audio.musicVolume;
    // TODO: audio.setSfxVolume(_sfxGain); audio.setMusicVolume(_musicGain);
    void _sfxGain;
    void _musicGain;
  }
Update applyNewSeed and handlers (onSelectWorld, onApplySeed, onStartGame, onOpenMenu, onResumeGame, onAudioChange):   
main.tsx

TypeScript
  function applyNewSeed(
    rawSeed: string,
    worldId = useUI.getState().selectedWorldId,
    startImmediately = false
  ) {
    const clean = applySeedToUrl(rawSeed);
    runSeed = parseSeedInfo(clean);
    pausedByMenu = false;
    useUI.getState().setActiveSeed(runSeed.value);
    useUI.setState({ seedInfo: runSeed, canResume: startImmediately });
    useUI.getState().setSeedDraft(runSeed.value);
    saveLastSeed(clean);
    startRunWithWorld(worldId);
    if (!startImmediately) {
      useUI.getState().setMessage(`Seed: ${runSeed.value}`);
    }
  }
Inside const handlers: HUDHandlers = { ... }:

TypeScript
    onSelectWorld: (worldId) => {
      pausedByMenu = false;
      startRunWithWorld(worldId);
    },
    onApplySeed: (rawSeed) => applyNewSeed(rawSeed, useUI.getState().selectedWorldId, false),
    onStartGame: () => {
      pausedByMenu = false;
      const draft = useUI.getState().seedDraft?.trim() ?? "";
      if (draft !== runSeed.value) {
        applyNewSeed(draft, useUI.getState().selectedWorldId, true);
        return;
      }
      useUI.setState({ canResume: true });
      startRunWithWorld(useUI.getState().selectedWorldId);
    },
    onOpenMenu: () => {
      closeAllPopovers();
      if (useUI.getState().canResume && !useUI.getState().gameOver) {
        pausedByMenu = true;
        // Stops the sim loop and pauses rendering behind the modal (saves mobile battery).
        // If you want ambient 3D motion while paused, add setPaused(bool) in src/sim/runner.ts.
        stopSim();
      }
    },
    onResumeGame: () => {
      // Discard unapplied world/seed edits if the player resumes instead of starting a New Run.
      useUI.setState({ selectedWorldId: ctx.map.id, seedDraft: runSeed.value });
      if (pausedByMenu) {
        pausedByMenu = false;
        // Verify in src/sim/runner.ts that startSim() preserves sim/ctx without resetting timers.
        startSim(sim, ctx, () => game.renderFrame());
        setSpeed(useUI.getState().speed);
      }
    },
    onAudioChange: (audio) => {
      applyAudioSettings(audio);
    },
And right after game.setPopupPerspective(useUI.getState().popupPerspective);:   
main.tsx

TypeScript
  const initAudio = useUI.getState();
  applyAudioSettings({
    sfxVolume: initAudio.sfxVolume,
    sfxMuted: initAudio.sfxMuted,
    musicVolume: initAudio.musicVolume,
    musicMuted: initAudio.musicMuted,
  });
3. src/ui/hud.tsx — Menu Button, Escape Layering, Resume / New Run & Audio Section
A. Pull the new store fields & actions inside HUD()
TypeScript
  const resumeGame = useStore((s) => s.resumeGame);
  const setSfxVolume = useStore((s) => s.setSfxVolume);
  const setSfxMuted = useStore((s) => s.setSfxMuted);
  const setMusicVolume = useStore((s) => s.setMusicVolume);
  const setMusicMuted = useStore((s) => s.setMusicMuted);
Extend the menu selector:   
hud.tsx

TypeScript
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
    sfxVolume: s.sfxVolume,
    sfxMuted: s.sfxMuted,
    musicVolume: s.musicVolume,
    musicMuted: s.musicMuted,
  }));
B. Update the keydown handler so Escape peels one layer at a time
Order: Privacy Policy 
→
→ Paused Main Menu 
→
→ Float Popover 
→
→ Open Menu.

TypeScript
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const s = useUI.getState();

      if (e.key === "Escape") {
        // Privacy modal sits above the main menu — let its own Esc listener close it first.
        if (document.getElementById("privacy-overlay")) return;
        e.preventDefault();
        if (s.menuOpen) {
          if (s.canResume) resumeGame();
        } else if (s.buildMenu || s.selected || s.selectedBuilding) {
          closeFloat();
        } else if (!s.gameOver) {
          openMenu();
        }
        return;
      }

      if (s.menuOpen) return;

      if (e.key >= "1" && e.key <= "9" && s.buildMenu) {
        const idx = Number(e.key) - 1;
        if (idx < towers.length) {
          e.preventDefault();
          selectBuildTower(towers[idx].id);
        } else if (idx >= towers.length && idx < towers.length + buildings.length) {
          e.preventDefault();
          selectBuildBuilding(buildings[idx - towers.length].id);
        }
      } else if (e.key === "Enter" && s.buildMenu) {
        e.preventDefault();
        confirmBuild();
      } else if (e.key === " " || e.code === "Space") {
        if (s.betweenWaves && !s.gameOver && s.lives > 0) {
          e.preventDefault();
          startWave();
        }
      } else if ((e.key === "t" || e.key === "T") && s.selected) {
        e.preventDefault();
        cycleTarget();
      }
    };
C. Add the Menu button next to #speedcontrols
Replace #speedcontrols in .hud-top with:

TypeScript
          <div className="hud-top-right">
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

            <button
              id="hud-menu-btn"
              type="button"
              className="glass-pill hud-menu-btn"
              aria-label="Open menu"
              title="Menu (Esc)"
              onClick={() => openMenu()}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
D. Update .menu-header, add the Audio section, and swap Start / Resume buttons
In .menu-header (adds ✕ only while canResume is true and updates the subtitle):

TypeScript
            <div className="menu-header">
              <div>
                <div className="menu-title">TDG — Tower Defense</div>
                <div className="menu-subtitle">{menu.canResume ? "Paused" : "Main Menu"}</div>
              </div>
              {menu.canResume && (
                <button
                  type="button"
                  className="fp-close"
                  aria-label="Resume game"
                  onClick={() => resumeGame()}
                >
                  ✕
                </button>
              )}
            </div>
Add the Audio section right after Controls:

TypeScript
              {/* Audio: Sound Effects & Music volume + mute */}
              <div className="menu-section">
                <span className="menu-label">Audio</span>
                <div className="menu-slider-group">
                  <div className={`menu-slider-row ${menu.sfxMuted ? "is-muted" : ""}`}>
                    <div className="menu-slider-head">
                      <span>Sound Effects</span>
                      <div className="menu-audio-right">
                        <span className="menu-slider-val">
                          {menu.sfxMuted ? "Muted" : `${Math.round(menu.sfxVolume * 100)}%`}
                        </span>
                        <button
                          type="button"
                          className={`menu-mute-btn ${menu.sfxMuted ? "muted" : ""}`}
                          aria-pressed={menu.sfxMuted}
                          aria-label={menu.sfxMuted ? "Unmute sound effects" : "Mute sound effects"}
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
                      aria-label="Sound effects volume"
                      min="0"
                      max="1"
                      step="0.05"
                      value={menu.sfxVolume}
                      onInput={(e) => setSfxVolume(Number((e.target as HTMLInputElement).value))}
                    />
                  </div>

                  <div className={`menu-slider-row ${menu.musicMuted ? "is-muted" : ""}`}>
                    <div className="menu-slider-head">
                      <span>Music</span>
                      <div className="menu-audio-right">
                        <span className="menu-slider-val">
                          {menu.musicMuted ? "Muted" : `${Math.round(menu.musicVolume * 100)}%`}
                        </span>
                        <button
                          type="button"
                          className={`menu-mute-btn ${menu.musicMuted ? "muted" : ""}`}
                          aria-pressed={menu.musicMuted}
                          aria-label={menu.musicMuted ? "Unmute music" : "Mute music"}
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
                      aria-label="Music volume"
                      min="0"
                      max="1"
                      step="0.05"
                      value={menu.musicVolume}
                      onInput={(e) => setMusicVolume(Number((e.target as HTMLInputElement).value))}
                    />
                  </div>
                </div>
              </div>
Replace the #menu-start button at the bottom of .menu-body:   
hud.tsx

TypeScript
              {menu.canResume ? (
                <div className="menu-actions">
                  <button
                    type="button"
                    className="menu-btn-secondary"
                    onClick={() => startGame()}
                  >
                    New Run
                  </button>
                  <button id="menu-start" type="button" onClick={() => resumeGame()}>
                    Resume
                  </button>
                </div>
              ) : (
                <button id="menu-start" type="button" onClick={() => startGame()}>
                  Start Game
                </button>
              )}
4. CSS Additions (into index.html <style> or src/styles.css)
Add these rules to your latest stylesheet (the version with Roboto + body.cinematic). Also add touch-scroll properties to .menu-body—matching .privacy-body—since the Audio section adds vertical height on smaller phone screens.   
index.html

CSS
      /* --- HUD Top-Right Wrapper & Menu Button --- */
      .hud-top-right {
        display: flex;
        align-items: stretch;
        gap: 8px;
      }

      .hud-menu-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 48px;
        min-height: 48px;
        padding: 0 12px;
        color: var(--text-primary);
        cursor: pointer;
        transition: background 0.15s ease, border-color 0.15s ease, transform 0.1s ease;
      }

      .hud-menu-btn:hover {
        background: rgba(30, 41, 59, 0.9);
        border-color: rgba(56, 189, 248, 0.5);
      }

      .hud-menu-btn:active {
        transform: scale(0.96);
      }

      /* Mobile touch scroll inside the taller menu (body sets touch-action: none). */
      .menu-body {
        overscroll-behavior: contain;
        -webkit-overflow-scrolling: touch;
        touch-action: pan-y;
      }

      .menu-header .fp-close {
        min-width: 32px;
        min-height: 32px;
        padding: 0;
        border-radius: 8px;
        border: 1px solid rgba(148, 163, 184, 0.22);
        background: rgba(30, 41, 59, 0.7);
        color: var(--text-secondary);
        font-size: 14px;
        line-height: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }

      .menu-header .fp-close:hover {
        color: var(--text-primary);
        border-color: rgba(148, 163, 184, 0.45);
      }

      /* --- Audio Controls --- */
      .menu-audio-right {
        display: inline-flex;
        align-items: center;
        gap: 8px;
      }

      .menu-mute-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 30px;
        min-height: 28px;
        padding: 0 6px;
        border-radius: 7px;
        border: 1px solid rgba(148, 163, 184, 0.24);
        background: rgba(51, 65, 85, 0.65);
        color: var(--text-primary);
        cursor: pointer;
        transition: border-color 0.14s ease, background 0.14s ease, color 0.14s ease;
      }

      .menu-mute-btn:hover {
        border-color: rgba(56, 189, 248, 0.55);
      }

      .menu-mute-btn.muted {
        border-color: rgba(248, 113, 113, 0.55);
        background: rgba(127, 29, 29, 0.65);
        color: #fca5a5;
      }

      .menu-slider-row.is-muted .menu-range {
        opacity: 0.42;
      }

      .menu-slider-row.is-muted .menu-slider-val {
        color: #fca5a5;
      }

      /* --- Paused Menu Actions: New Run (secondary) + Resume (primary) --- */
      .menu-actions {
        display: flex;
        gap: 10px;
        margin-top: 2px;
      }

      .menu-actions #menu-start {
        flex: 1;
        width: auto;
        margin-top: 0;
      }

      .menu-btn-secondary {
        flex: 0 0 auto;
        min-height: 48px;
        padding: 0 18px;
        border-radius: 12px;
        border: 1px solid rgba(148, 163, 184, 0.4);
        background: rgba(51, 65, 85, 0.72);
        color: var(--text-primary);
        font-family: var(--ui-font);
        font-size: 15px;
        font-weight: 800;
        cursor: pointer;
        transition: transform 0.14s ease, filter 0.15s ease;
      }

      .menu-btn-secondary:hover {
        filter: brightness(1.15);
        transform: translateY(-1px);
      }

      .menu-btn-secondary:active {
        transform: scale(0.97);
      }
   
hud.tsx
Quick Edge-Case Check Before Testing
Defeat cinematic: body.cinematic already hides .hud-shell and #floatpanel while keeping #mainmenu-overlay visible, so the HUD Menu button disappears automatically during the collapse sequence and opening the menu from Game Over works normally.   
index.html

Verify runner.ts: Before trusting stopSim() / startSim() for mid-wave pause, pause mid-wave while an enemy is halfway down the path, resume, and verify enemies continue from the same spot without teleporting or speeding up. If startSim() resets internal state in runner.ts, replace stopSim()/startSim() in onOpenMenu/onResumeGame with a setPaused(boolean) guard inside runner.ts.


1. Loading a seed wipes your run
"Load" still calls startRunWithWorld() while you're paused. Disable that button when canResume is true, and add the same guard in onApplySeed in case the seed field submits on Enter. New Run already uses the typed seed, so you lose nothing.

2. Resume breaks once you add worlds
onResumeGame sets selectedWorldId: ctx.map.id. In the biome plan all 9 worlds share plain-01, so that returns the map, not your world. Store the world instead:

ts
let activeWorldId = useUI.getState().selectedWorldId;
// in startRunWithWorld(worldId):
activeWorldId = worldId;
// in onResumeGame:
useUI.setState({ selectedWorldId: activeWorldId, seedDraft: runSeed.value });

3. New Run has no confirmation
One accidental tap deletes the run. Change the label to "Tap again to restart" and only restart on the second tap.

Test these two things

Resume mid-wave: enemies should continue from the same spot, with no jump. If not, add setPaused() in runner.ts.
New Run while paused: the game must actually run again. stopSim() stopped the loop, so startRunWithWorld() has to call startSim().

Audio section: you can build it now. Later, the applyAudioSettings stub just becomes audio.setSettings(audio) from AudioPlan.md (rename the parameter so it doesn't shadow the engine).


#######################################


Everything is in place and verified. Here's what I implemented from Docs/Audio.md (lines 1–677):

 Changes

 src/ui/store.ts
 - AudioSettings interface; canResume, sfxVolume/sfxMuted, musicVolume/musicMuted state + mutators (setSfxVolume, setSfxMuted, setMusicVolume,
   setMusicMuted, setCanResume, resumeGame)
 - Persistence helpers clamp01, loadBoolSetting, persistSetting, readAudio next to loadNumberSetting
 - setStats now clears canResume on defeat; selectWorld no longer wipes a paused run; openMenu/startGame/restart wired to new handlers (onOpenMenu,
   onResumeGame, onAudioChange)
 - Dragging a muted slider above 0 auto-unmutes

 src/main.tsx
 - pausedByMenu + activeWorldId (refinement 2 — restores the world, not ctx.map.id)
 - applyAudioSettings stub (TODO for the future AudioEngine), applied once at boot beside the popup settings
 - onOpenMenu → stopSim() mid-run; onResumeGame → restores world/seed draft + startSim() + setSpeed()
 - applyNewSeed gains startImmediately; onApplySeed guarded while paused (refinement 1)

 src/ui/hud.tsx
 - Hamburger Menu button next to #speedcontrols (auto-hidden during defeat cinematic via body.cinematic)
 - Escape layering: Privacy → paused menu (resume) → float popover → open menu
 - Menu header shows "Paused" + ✕ (resume) while canResume; bottom swaps Start Game ↔ New Run + Resume
 - New Run two-tap confirmation (refinement 3): first tap → "Tap again to restart", auto-disarms after 3 s
 - Audio section (after Controls): SFX + Music sliders with mute toggles and speaker icons
 - Seed Load disabled + Enter guarded while paused (refinement 1)

 index.html — all CSS from the doc (.hud-top-right, .hud-menu-btn, .menu-header .fp-close, .menu-mute-btn, .menu-actions, .menu-btn-secondary, muted-row
 dimming) + touch-scroll props on .menu-body

 src/i18n/locales/en.ts + de.ts — new keys (menu.paused, resume, newRun, newRunConfirm, audio, sfx, music, muted, mute/unmute aria labels,
 openAria/openTitle). The project uses typed i18n with an en/de key-parity test, so I used keys instead of the doc's hardcoded English strings.

 Verification

 - tsc --noEmit ✅ clean
 - 74 tests pass, incl. the en/de key-set parity test ✅
 - Production build ✅

 Runner check (doc's edge case): startSim() in src/sim/runner.ts only resets the accumulator/timer and re-injects sim/ctx — it never clears the world,
 so resuming mid-wave continues enemies from the same spot. New Run while paused works because startRunWithWorld() ends with startSim(). Still worth a
 quick manual mid-wave pause/resume on a phone build, as the doc suggests