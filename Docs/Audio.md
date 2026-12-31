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




STEP 2:
i found some old notice "**Audio:** Web Audio/Howler SFX pools + polyphony rate-limiting " any usefull insigfht for that?

That note is pointing directly at the #1 audio failure mode in Tower Defense games: sound stacking. With dozens of enemies, multiple towers firing, and x3 speed, playing one sound per shot/hit/death turns your audio into harsh clipping noise and causes stutter on mobile WebViews.

1. Web Audio API vs. Howler.js (Which to Pick)
You don't strictly need Howler for TDG—and understanding why clears up what "pooling" actually means in modern browsers:

Option	Best For	Pooling Reality	Trade-off
Raw Web Audio API	Recommended for TDG SFX (zero deps, instant unlock, tight pitch/bus control)	You cache decoded AudioBuffers once; AudioBufferSourceNodes are single-use and ultra-cheap (no node pool needed).	Large music files decode fully into RAM if loaded via decodeAudioData.
Howler.js	Quick setup if you want audio sprites or built-in HTML5 fallback	Uses Web Audio under the hood (html5: false) and manages its own internal sound pool automatically.	Adds a dependency; extra abstraction layer if you already want custom bus routing/compressors.
Hybrid (Best Low-RAM Setup)	Mobile/APK builds with multi-minute music loops	Raw Web Audio for SFX + a single streaming HTML5 `<audio>` element (with .loop = true and .volume) for music.	Zero extra packages, low RAM footprint, instant zero-latency SFX.
2. What "Polyphony Rate-Limiting" Means in Practice
These three guards stop audio mud even during chaotic Wave 20 bursts:

Per-sound cooldown (wall-clock, NOT sim dt): Track lastPlayedAt using performance.now() so switching to x3 speed doesn't trigger sounds 3× faster. Typical floors for TD:

High-frequency hits / splash / burn ticks: 60–90 ms

Tower shots: 50–80 ms

Enemy death pops / gold ticks: 40–70 ms

Melee vs. NPC clashes: 70–100 ms

(Result: 8 enemies hit by one Cannon blast produce 1 clean boom, not 8 stacked booms.)

Per-sound voice cap: Track active instances per SFX ID and refuse new ones above the cap (e.g., max 2–3 concurrent Cannon booms, 3–4 hits, 2 Frost shatters, 1 Wave horn).

Global voice cap + Priority: Cap total simultaneous SFX around 12–16 voices so mobile speakers don't distort. Separate priorities:

High (bypass low-priority cap): UI clicks, Build/Upgrade/Sell, Wave Start/Clear horn, Beacon hit, Defeat.

Low (rate-limited heavily): Shots, hits, deaths, melee slashes.

3. Three Extra Tricks That Make TD Audio Feel Polished
Micro pitch & volume jitter: Vary playbackRate by ±6%–10% (0.93–1.07) and gain by ±10% on every repeated shot or hit. Without this, even rate-limited sounds produce an annoying robotic "machine-gun" buzz.

Master SFX Limiter (DynamicsCompressorNode): Route sfxGain → compressor → destination. Even when several different high-priority and low-priority sounds legitimately fire together, the compressor catches peaks automatically so nothing clips.

Skip spawning while suspended or muted: If audioCtx.state !== "running" or gain is 0, return immediately—never trigger nodes while muted or backgrounded, or queued bursts can dump awkwardly on resume.

4. Minimal Drop-In Architecture (src/audio/audio.ts)
This plugs directly into the applyAudioSettings() stub you already added in src/main.tsx (sfxVolume, sfxMuted, musicVolume, musicMuted):   
main.tsx
+ 1

TypeScript
export interface SfxOptions {
  volume?: number;       // base gain multiplier (0..1+)
  cooldownMs?: number;   // min wall-clock gap before this SFX can play again
  maxVoices?: number;    // max simultaneous copies of this SFX
  pitchJitter?: number;  // e.g. 0.08 => random playbackRate 0.92..1.08
  priority?: "low" | "high";
}

export class AudioEngine {
  private ctx: AudioContext | null = null;
  private sfxGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private musicEl: HTMLAudioElement | null = null;

  private buffers = new Map<string, AudioBuffer>();
  private lastPlayed = new Map<string, number>();
  private activePerId = new Map<string, number>();
  private totalActive = 0;

  private readonly maxGlobalVoices = 14;
  private sfxVol = 0.8;
  private sfxMuted = false;
  private musicVol = 0.5;
  private musicMuted = false;

  /** Call once from the first pointerdown / keydown gesture (required on mobile WebViews). */
  unlock() {
    if (!this.ctx) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new Ctx();
      this.sfxGain = this.ctx.createGain();
      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -10;
      this.compressor.knee.value = 12;
      this.compressor.ratio.value = 8;

      this.sfxGain.connect(this.compressor);
      this.compressor.connect(this.ctx.destination);
      this.applySfxGain(true);
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    if (this.musicEl && this.musicEl.paused && !this.musicMuted && this.musicVol > 0) {
      void this.musicEl.play().catch(() => {});
    }
  }

  async loadSfx(id: string, url: string) {
    if (!this.ctx) return;
    const res = await fetch(url);
    const data = await res.arrayBuffer();
    this.buffers.set(id, await this.ctx.decodeAudioData(data));
  }

  setSettings(sfxVolume: number, sfxMuted: boolean, musicVolume: number, musicMuted: boolean) {
    this.sfxVol = sfxVolume;
    this.sfxMuted = sfxMuted;
    this.musicVol = musicVolume;
    this.musicMuted = musicMuted;
    this.applySfxGain(false);
    if (this.musicEl) this.musicEl.volume = musicMuted ? 0 : musicVolume;
  }

  private applySfxGain(immediate: boolean) {
    if (!this.ctx || !this.sfxGain) return;
    const target = this.sfxMuted ? 0 : this.sfxVol;
    const now = this.ctx.currentTime;
    if (immediate) this.sfxGain.gain.setValueAtTime(target, now);
    // 15 ms ramp prevents audible clicks/pops while dragging the volume slider.
    else this.sfxGain.gain.setTargetAtTime(target, now, 0.015);
  }

  play(id: string, opts: SfxOptions = {}) {
    if (!this.ctx || !this.sfxGain || this.ctx.state !== "running") return;
    if (this.sfxMuted || this.sfxVol <= 0.001) return;

    const buf = this.buffers.get(id);
    if (!buf) return;

    const nowMs = performance.now();
    const cooldown = opts.cooldownMs ?? 60;
    if (nowMs - (this.lastPlayed.get(id) ?? -Infinity) < cooldown) return;

    const active = this.activePerId.get(id) ?? 0;
    if (active >= (opts.maxVoices ?? 3)) return;

    // Reserve a couple of voice slots exclusively for high-priority cues.
    const cap = opts.priority === "high" ? this.maxGlobalVoices : this.maxGlobalVoices - 3;
    if (this.totalActive >= cap) return;

    const src = this.ctx.createBufferSource();
    src.buffer = buf;

    const jitter = opts.pitchJitter ?? 0;
    if (jitter > 0) src.playbackRate.value = 1 + (Math.random() * 2 - 1) * jitter;

    const gain = this.ctx.createGain();
    const vol = (opts.volume ?? 1) * (jitter > 0 ? 0.92 + Math.random() * 0.16 : 1);
    gain.gain.value = vol;

    src.connect(gain);
    gain.connect(this.sfxGain);

    this.lastPlayed.set(id, nowMs);
    this.activePerId.set(id, active + 1);
    this.totalActive++;

    src.onended = () => {
      this.activePerId.set(id, Math.max(0, (this.activePerId.get(id) ?? 1) - 1));
      this.totalActive = Math.max(0, this.totalActive - 1);
      src.disconnect();
      gain.disconnect();
    };

    src.start();
  }

  /** Pause/resume cleanly on tab switch or app backgrounding. */
  setSuspended(suspended: boolean) {
    if (this.ctx) {
      if (suspended && this.ctx.state === "running") void this.ctx.suspend();
      else if (!suspended && this.ctx.state === "suspended") void this.ctx.resume();
    }
    if (this.musicEl) {
      if (suspended) this.musicEl.pause();
      else if (!this.musicMuted && this.musicVol > 0) void this.musicEl.play().catch(() => {});
    }
  }
}
Where to Hook It Up in TDG
Keep src/sim/ completely silent: Never call audio from the headless simulation—it stays deterministic and testable. Fire SFX from the render diffs you already compute (damage popups, meleeSeq changes, deaths) and from UI handlers (onConfirmBuild, onUpgrade, onSell, onStartWave) in src/main.tsx.   
main.tsx

Unlock & background guard: Attach audio.unlock() to the first pointerdown / keydown event, and hook document.addEventListener("visibilitychange", () => audio.setSuspended(document.hidden)) so audio pauses when a phone user switches apps.

Bonus for x3 speed: When useUI.getState().speed === 3, gently nudge hit/shot cooldowns up (e.g., ×1.3) so rapid waves stay readable instead of turning into white noise.


########################################
Audio Generation
#######################################
Use a hybrid rather than forcing everything through one tool. The AudioEngine class from the previous step expects decoded audio files (loadSfx(id, url)), so it plugs straight into rendered .wav/.mp3/.ogg assets—while pure Web Audio code can also fill that same buffers map for instant, crisp UI sounds and zero-wait prototyping.How the Three Sources CompareSourceBest ForStrengthsMain GotchaCode-only (Web Audio synthesis)UI clicks, tower select, gold pings, upgrade chimes, rapid-fire placeholdersZero file size, instant load, trivial to tune live or pitch-shift by tower tierHeavy foley (cannon booms, crunchy explosions, metal sword clashes, monster hits) sounds arcade/beep-y without lots of manual filter layeringLocal AI workflow (Apache 2.0)Background music loops (e.g., ACE-Step 1.5), elemental ambience, wave horns, soft texturesUnique style matching your themes, zero external asset packs, runs fully offlineMusic-focused models often bake in leading silence, muddy attacks, or long reverb tails that turn into mud when repeated at x3 speed

Note: verify both the model license and the generated-output terms of whichever specific local SFX checkpoint you use before releasing commercially on Steam or Google Play.)

Practical Split for TDG's Sounds
Music & Elemental Ambience → Local AI workflow: Low-energy, replayable background loops per map theme (Fire, Ice, Wind, etc.), plus subtle ambient beds (soft wind, distant crackling fire). Keep dynamic range flat so SFX cut cleanly through.

Wave Horn, Boss Intro & Defeat → Local AI workflow (or Kokoro for sparse announcer cues): These fire rarely, so richer texture and a bit of reverb tail actually help them feel impactful.

UI Clicks, Placement, Upgrade, Sell & Gold Ping → Code-only Web Audio: Clean sine/triangle sweeps and short harmonic chimes feel snappy, never get old, and take milliseconds to adjust while playtesting.

Cannon, Sniper, Bomber, Frost & Guard/Raider Melee → Code-only for now, swap to AI/CC0 later: Starting with simple filtered-noise + pitch-drop synths lets you fix pacing and playtest feel today instead of spending a weekend wrangling audio prompts. Replace any sound that still feels flat once the combat loop feels fun.

Two Technical Details That Keep It Clean
1. Put synthesized sounds into this.buffers too
Instead of bypassing your rate-limiter with raw oscillators, generate code-only SFX once during unlock() using ctx.createBuffer(...) (or OfflineAudioContext) and drop them into this.buffers. Every sound—whether coded or generated—then automatically shares your cooldowns, voice caps, pitch jitter, compressor, and menu volume/mute sliders.

2. Post-process every local AI SFX before dropping it in public/audio/
A quick Python script (like your icon post-processing step) saves hours of mud in-game:

Trim leading silence: AI audio often leaves 50–300 ms of quiet air at the start, which makes towers feel sluggish or out of sync with projectile spawns.

Cut tails short: Keep rapid-fire shots and hits around 80–300 ms; long reverb tails stack into mush at x3 speed.

Peak-normalize + short fade-out: Normalize peaks consistently (e.g., -1 dB) and add a 10–30 ms fade-out so clips don't pop when cut off.

Export mono, watch format compatibility: Mono halves file size and plays cleanly on phones. Short SFX work safely everywhere as .wav or .mp3/.m4a (avoid relying purely on .ogg if iOS/Safari compatibility ever matters, since Android/Chromium handles .ogg fine while older Apple WebViews are pickier).

#####################################
refines
# Audio Plan — TDG

Companion to `ElementWorlds-UnifiedPlan.md`.

## 1. Rules
- One `AudioEngine` for all worlds. No per-world audio code.
- Raw Web Audio for effects and ambience, one streamed HTML audio element for music. No Howler.
- `src/sim/` stays silent. Sounds come from render diffs and UI handlers.
- A missing file never breaks the game.

## 2. What plays where

| Sound | Per world? | Slider |
|---|---|---|
| UI: click, build, upgrade, sell, gold | No | Effects |
| Towers, hits, deaths, melee | No | Effects |
| Elemental monster death layer | Per element | Effects |
| Wave horn, beacon hit, defeat | No | Effects |
| Ambience | Yes | Effects |
| Music | Yes | Music |

## 3. Limits (starting values)

| Group | Cooldown | Max copies |
|---|---|---|
| Hits, splash, burn | 75 ms | 3 |
| Tower shots | 65 ms | 3 |
| Deaths, gold | 55 ms | 3 |
| Melee | 85 ms | 2 |
| Cannon boom | 75 ms | 2 |
| Wave horn, defeat | 500 ms | 1 |

- 14 voices in total, 3 of them reserved for high priority.
- Cooldowns use real time, multiplied by 1.3 at x3 speed.
- Pitch jitter 0.07 on shots and hits.
- A compressor on the effects bus catches peaks.

## 4. Engine — `src/audio/audio.ts`

```ts
export interface AudioSettings {
  sfxVolume: number; sfxMuted: boolean;
  musicVolume: number; musicMuted: boolean;
}
export interface SfxOptions {
  volume?: number; cooldownMs?: number; maxVoices?: number;
  pitchJitter?: number; priority?: "low" | "high";
}
export interface WorldAudio { music: string; ambience?: string }

const FADE_MS = 400;

export class AudioEngine {
  cooldownScale = 1; // set to 1.3 at x3 speed

  private ctx: AudioContext | null = null;
  private sfxGain: GainNode | null = null;
  private music: HTMLAudioElement | null = null;
  private ambience: AudioBufferSourceNode | null = null;

  private urls = new Map<string, string>();
  private buffers = new Map<string, AudioBuffer>();
  private lastPlayed = new Map<string, number>();
  private active = new Map<string, number>();
  private total = 0;

  private settings: AudioSettings = {
    sfxVolume: 0.8, sfxMuted: false, musicVolume: 0.5, musicMuted: false,
  };
  private world: WorldAudio | null = null;
  private fallbackMusic: string;
  private worldToken = 0;
  private fadeTimer: ReturnType<typeof setInterval> | undefined;
  private suspended = false;

  constructor(fallbackMusic: string) {
    this.fallbackMusic = fallbackMusic;
  }

  /** Safe to call before unlock(); files load once audio is available. */
  register(id: string, url: string) {
    this.urls.set(id, url);
    if (this.ctx) void this.load(id, url);
  }

  /** Call on every pointerdown/keydown. Cheap after the first time. */
  unlock() {
    if (!this.ctx) {
      this.ctx = new AudioContext();
      this.sfxGain = this.ctx.createGain();
      const limiter = this.ctx.createDynamicsCompressor();
      limiter.threshold.value = -10;
      limiter.knee.value = 12;
      limiter.ratio.value = 8;
      this.sfxGain.connect(limiter);
      limiter.connect(this.ctx.destination);

      this.music = new Audio();
      this.music.loop = true;

      this.applyVolumes();
      this.urls.forEach((url, id) => void this.load(id, url));
      if (this.world) void this.startWorld(this.world);
    }
    if (this.suspended) return;
    if (this.ctx.state === "suspended") void this.ctx.resume();
    this.playMusic();
  }

  setSettings(settings: AudioSettings) {
    this.settings = { ...settings };
    this.applyVolumes();
    this.playMusic();
  }

  setWorldAudio(world: WorldAudio) {
    if (this.world?.music === world.music && this.world?.ambience === world.ambience) return;
    this.world = world;
    if (this.ctx) void this.startWorld(world);
  }

  play(id: string, opts: SfxOptions = {}) {
    const { ctx, sfxGain } = this;
    if (!ctx || !sfxGain || ctx.state !== "running") return;
    if (this.settings.sfxMuted || this.settings.sfxVolume <= 0) return;
    const buffer = this.buffers.get(id);
    if (!buffer) return;

    const now = performance.now();
    const cooldown = (opts.cooldownMs ?? 60) * this.cooldownScale;
    if (now - (this.lastPlayed.get(id) ?? -Infinity) < cooldown) return;
    const count = this.active.get(id) ?? 0;
    if (count >= (opts.maxVoices ?? 3)) return;
    if (this.total >= (opts.priority === "high" ? 14 : 11)) return;

    const src = ctx.createBufferSource();
    const gain = ctx.createGain();
    src.buffer = buffer;
    const jitter = opts.pitchJitter ?? 0;
    src.playbackRate.value = 1 + (Math.random() * 2 - 1) * jitter;
    gain.gain.value = opts.volume ?? 1;
    src.connect(gain);
    gain.connect(sfxGain);

    this.lastPlayed.set(id, now);
    this.active.set(id, count + 1);
    this.total++;
    src.onended = () => {
      this.active.set(id, Math.max(0, (this.active.get(id) ?? 1) - 1));
      this.total = Math.max(0, this.total - 1);
      src.disconnect();
      gain.disconnect();
    };
    src.start();
  }

  setSuspended(suspended: boolean) {
    this.suspended = suspended;
    if (suspended) {
      this.music?.pause();
      void this.ctx?.suspend();
    } else {
      void this.ctx?.resume();
      this.playMusic();
    }
  }

  private async fetchBuffer(url: string): Promise<AudioBuffer | null> {
    if (!this.ctx) return null;
    try {
      const res = await fetch(url);
      if (!res.ok) return null;
      return await this.ctx.decodeAudioData(await res.arrayBuffer());
    } catch {
      return null;
    }
  }

  private async load(id: string, url: string) {
    const buffer = await this.fetchBuffer(url);
    if (buffer) this.buffers.set(id, buffer);
  }

  private async startWorld(world: WorldAudio) {
    const token = ++this.worldToken;
    this.ambience?.stop();
    this.ambience = null;
    this.switchMusic(world.music);

    if (!world.ambience) return;
    const buffer = await this.fetchBuffer(world.ambience);
    // The player may have switched worlds while this was loading.
    if (token !== this.worldToken || !buffer || !this.ctx || !this.sfxGain) return;
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    src.connect(this.sfxGain);
    src.start();
    this.ambience = src;
  }

  /** Fade out, swap the track, fade in. Reuses one element (mobile autoplay rules). */
  private switchMusic(url: string) {
    const el = this.music;
    if (!el) return;
    clearInterval(this.fadeTimer);
    let next: string | null = url;
    let level = el.src ? 1 : 0;
    this.fadeTimer = setInterval(() => {
      level += (next ? -1 : 1) * (50 / FADE_MS);
      if (next && level <= 0) {
        level = 0;
        el.onerror = () => {
          el.onerror = null;
          el.src = this.fallbackMusic;
          this.playMusic();
        };
        el.src = next;
        next = null;
        this.playMusic();
      }
      level = Math.min(1, Math.max(0, level));
      el.volume = this.settings.musicVolume * level;
      if (!next && level >= 1) clearInterval(this.fadeTimer);
    }, 50);
  }

  private applyVolumes() {
    const s = this.settings;
    if (this.ctx && this.sfxGain) {
      this.sfxGain.gain.setTargetAtTime(
        s.sfxMuted ? 0 : s.sfxVolume, this.ctx.currentTime, 0.015,
      );
    }
    if (this.music) {
      this.music.volume = s.musicVolume;
      this.music.muted = s.musicMuted;
    }
  }

  private playMusic() {
    if (this.suspended || !this.music?.src || this.settings.musicMuted) return;
    if (this.music.paused) void this.music.play().catch(() => {});
  }
}
```

## 5. Wiring — `main.tsx`

```ts
const audio = new AudioEngine("/audio/music/default.mp3");
for (const [id, url] of Object.entries(SOUNDS)) audio.register(id, url);

window.addEventListener("pointerdown", () => audio.unlock());
window.addEventListener("keydown", () => audio.unlock());
document.addEventListener("visibilitychange", () => audio.setSuspended(document.hidden));

// boot and onAudioChange:  audio.setSettings(settings)
// after game.loadMap():    audio.setWorldAudio(theme.audio)
// on speed change:         audio.cooldownScale = speed === 3 ? 1.3 : 1
```

## 6. Files

```
public/audio/
├── ui/       click, build, upgrade, sell, gold
├── sfx/      cannon, sniper, splash, frost, hit, death, melee, horn, beacon, defeat
├── element/  fire, water, earth, wind, ice, lightning, light, darkness
├── music/    default + one per element
└── ambience/ default + one per element
```

`src/data/sounds.ts` maps IDs to these URLs and holds the limits from §3.

- Effects: mono, 80–300 ms for rapid sounds, no leading silence, short fade-out, peak -1 dB.
- Format: `.mp3` or `.m4a`. Music and ambience must loop cleanly (check MP3 for gaps).
- Start with code-generated or CC0 placeholders. Check the license of every model and file.

## 7. Steps
1. Engine, manifest and wiring with a few placeholder sounds.
2. UI sounds, then tower, hit and death sounds.
3. Default music and ambience.
4. Per-world tracks and element layers, Fire first.
5. Mix and test on a real phone: x3 speed, app switching, mute, world switching.