// Entry point: boot the headless sim + Three.js render + Preact/Zustand HUD.
import { buildContext, startWave, waveClearBonus } from "./sim/context.ts";
import { createSim } from "./sim/sim.ts";
import { startSim, setSpeed, stopSim } from "./sim/runner.ts";
import { placeTower, upgradeTower, sellTower, towerAt, canPlaceAt, cycleTargeting, applyCritItem, critCapRemaining } from "./sim/build.ts";
import {
  placeBuilding,
  upgradeBuilding,
  sellBuilding,
  buildingAt,
} from "./sim/buildings.ts";
import { buildingStats, npcStats, towerStats } from "./sim/world.ts";
import { recordGoldEarned } from "./sim/stats.ts";
import { Game } from "./render/game.ts";
import { AudioEngine } from "./audio/audio.ts";
import { SOUNDS, SFX_LIMITS, MUSIC_DEFAULT } from "./data/sounds.ts";
import { themeFor } from "./data/worlds.ts";
import { TOWER_DEFS, BUILDING_DEFS, DOT_KINDS, type DotKind, type DotPayload } from "./data/types.ts";
import { useUI, parseSeedInfo, applySeedToUrl, saveLastSeed, type BuildTarget, type HUDHandlers, type LocalizedMessage, type DotStatRow } from "./ui/store.ts";
import { initI18n, resolveInitialLanguage, defName } from "./i18n/index.ts";
import { SaveManager, BALANCE_VERSION, type RunSnapshot } from "./save/saveManager.ts";
import { captureRunSnapshot, restoreRunFromSnapshot } from "./sim/saveState.ts";
import { HUD } from "./ui/hud.tsx";
import { DebugPanel } from "./ui/DebugPanel.tsx";
import { render } from "preact";

// Canonical DoT rows for a float panel (StatusNormalizationPlan.md Phase 6):
// DOT_KINDS-ordered and stable, one row per kind present in `dots`; `next`
// supplies the tier+1 dps. undefined when nothing is declared, so hud.tsx hides
// the block instead of rendering empty cells.
function dotRows(
  dots: Partial<Record<DotKind, DotPayload>> | undefined,
  next?: Partial<Record<DotKind, DotPayload>>
): DotStatRow[] | undefined {
  if (!dots) return undefined;
  const rows: DotStatRow[] = [];
  for (let i = 0; i < DOT_KINDS.length; i++) {
    const kind = DOT_KINDS[i];
    const d = dots[kind];
    if (!d) continue;
    rows.push({ kind, dps: d.damagePerSecond, nextDps: next?.[kind]?.damagePerSecond });
  }
  return rows.length ? rows : undefined;
}

async function init() {
  // i18n must be initialized before anything renders or calls t().
  initI18n(resolveInitialLanguage());
  const canvas = document.createElement("canvas");
  document.getElementById("app")!.appendChild(canvas);

  // Phase 3.2: the sim bundle (world + components + systems) and the run
  // context are created here and injected everywhere — no singletons.
  const sim = createSim();
  const Tower = sim.comps.Tower;
  // Seed comes from the store (single parse of ?seed= / #/ hash) so the main
  // menu display and the run always agree.
  let runSeed = parseSeedInfo();
  let ctx = buildContext(useUI.getState().selectedWorldId, {
    gold: 200,
    lives: 20,
    seed: runSeed.seed,
  });
  // The shareable value is the NORMALIZED seed string ("TDG" without a
  // usable ?seed=), not the resolved uint32 — ?seed=TDG reproduces the run.
  useUI.getState().setActiveSeed(runSeed.value);

  // Audio engine (Docs/Audio.md): one engine for all worlds. Register every
  // sound with its rate limits; the fallback track plays until ElementWorlds
  // supplies per-world music. Unlock on the first gesture (mobile WebView
  // autoplay rules); pause when the tab/app is backgrounded.
  const audio = new AudioEngine(MUSIC_DEFAULT);
  for (const [id, url] of Object.entries(SOUNDS)) {
    audio.register(id, url, SFX_LIMITS[id] ?? {});
  }
  // Per-world music/ambience (ElementWorlds §4): the selected world's theme.audio,
  // default track when a world has none. Re-applied on every world switch below.
  audio.setWorldAudio(themeFor(useUI.getState().selectedWorldId).audio ?? { music: MUSIC_DEFAULT });
  // Capture phase: unlock before any HUD handler can swallow the gesture.
  window.addEventListener("pointerdown", () => audio.unlock(), { capture: true });
  window.addEventListener("keydown", () => audio.unlock(), { capture: true });

  // Save system (Docs/StoragePlan.md, MasterPlan M1/D1/D3/D4):
  const saveManager = new SaveManager();
  let pendingSavedRun: RunSnapshot | null = null;
  let runClearedOnEnd = false;

  // D3: Single visibilitychange hook point for audio suspend + checkpoint flush.
  document.addEventListener("visibilitychange", () => {
    audio.setSuspended(document.hidden);
    if (document.hidden) {
      void saveManager.flushCheckpoint().catch(() => {});
    }
  });
  // Capacitor Android/iOS backgrounding also fires appStateChange.
  const capApp = (window as unknown as {
    Capacitor?: {
      Plugins?: {
        App?: { addListener?: (ev: string, cb: (s: { isActive: boolean }) => void) => void };
      };
    };
  }).Capacitor?.Plugins?.App;
  capApp?.addListener?.("appStateChange", (state) => {
    if (!state.isActive) {
      audio.setSuspended(true);
      void saveManager.flushCheckpoint().catch(() => {});
    }
  });
  // UI click cue: #hud is pointer-events:none except its controls, so only
  // real (enabled) buttons/sliders bubble through this delegated listener.
  document
    .getElementById("hud")
    ?.addEventListener("pointerdown", (e) => {
      const el = e.target as Element | null;
      if (el?.closest('button:not(:disabled), input[type="range"]:not(:disabled)')) {
        audio.play("ui.click");
      }
    });
  // Game speed scales every SFX cooldown (real time): x2 mild, x3 stronger,
  // so rapid waves stay readable instead of turning into white noise.
  function applySpeed(s: 1 | 2 | 3) {
    setSpeed(s);
    audio.cooldownScale = s === 3 ? 1.3 : s === 2 ? 1.15 : 1;
  }

  const game = new Game(canvas, audio);
  await game.start(useUI.getState().selectedWorldId, sim, ctx);

  let selected: any = null;
  let selectedTile: { col: number; row: number } | null = null;
  // Selected building entity (rev8) — mutually exclusive with `selected`.
  let selectedBuilding: any = null;
  let selectedBuildingTile: { col: number; row: number } | null = null;
  let buildTile: { col: number; row: number; target: BuildTarget } | null = null;
  let lastBuildDefId = "cannon";
  // Docs/Audio.md: opening the menu mid-run freezes the sim (stopSim); this
  // flag tells onResumeGame whether the loop has to be restarted.
  let pausedByMenu = false;
  // Refinement 2: remember the WORLD of the active run — ctx.map.id is the
  // map, not the world (all worlds may share one map). onResumeGame restores
  // this instead of ctx.map.id.
  let activeWorldId = useUI.getState().selectedWorldId;
  // The scenery depends on world (theme) and seed (flora); rebuild when either changes.
  let sceneKey = `${activeWorldId}:${runSeed.seed}`;
  // Sell refunds flow through onGoldChange — suppress the gold cue there so
  // selling plays ui.sell only (Docs/Audio.md).
  let sellRefund = false;

  function pickDefaultTower(): string {
    const last = TOWER_DEFS[lastBuildDefId];
    if (last && ctx.gold >= last.cost) return last.id;
    const affordable = Object.values(TOWER_DEFS).find((d) => ctx.gold >= d.cost);
    return affordable ? affordable.id : "cannon";
  }

  function closeAllPopovers() {
    selected = null;
    selectedTile = null;
    selectedBuilding = null;
    selectedBuildingTile = null;
    buildTile = null;
    game.clearPlacement();
    game.clearSelected();
    game.clearHover();
    useUI.getState().setSelected(null);
    useUI.getState().setSelectedBuilding(null);
    useUI.getState().setBuildMenu(null);
  }

  function persistBetweenWavesCheckpoint() {
    // D4: never snapshot mid-wave (enemies/projectiles/DoTs are not saved).
    if (!ctx.betweenWaves || ctx.victory || ctx.lives <= 0) return;
    const snap = captureRunSnapshot(sim, ctx, runSeed.value, BALANCE_VERSION);
    pendingSavedRun = snap;
    useUI.getState().setSavedRun({
      mapId: snap.worldId,
      seed: snap.mapSeed,
      waveIndex: snap.wave,
      gold: snap.gold,
      lives: snap.lives,
    });
    void saveManager.saveRun(snap).catch(() => {
      useUI.getState().setMessage({ key: "toasts.saveFailed" });
    });
  }

function clearActiveRunSave() {
  pendingSavedRun = null;
  useUI.getState().setSavedRun(null);
  void saveManager.clearRun(activeWorldId).catch(() => {
    // Save errors must never break gameplay.
  });
}

/** Loads a world's saved run and refreshes the menu's Saved Run display. */
function reloadSavedRunForWorld(worldId: string) {
  void saveManager
    .loadRunResult(worldId)
    .then((res) => {
      if (res.status === "ok" && res.run) {
        pendingSavedRun = res.run;
        useUI.getState().setSavedRun({
          mapId: res.run.worldId,
          seed: res.run.mapSeed,
          waveIndex: res.run.wave,
          gold: res.run.gold,
          lives: res.run.lives,
        });
      } else {
        pendingSavedRun = null;
        useUI.getState().setSavedRun(null);
      }
    })
    .catch(() => {});
}

  // (Re)build the run for the given world + seed and (re)start the loop.
  // Used by the main menu (world switch / Start Game) and by restart().
  function startRunWithWorld(worldId: string) {
    stopSim();
    runClearedOnEnd = false;
    activeWorldId = worldId;
    // Per-world music/ambience (ElementWorlds §4): runs on EVERY world switch
    // (menu select, Start Game, restart, seed apply). setWorldAudio() dedupes
    // identical music+ambience, and AudioEngine.switchMusic() keeps a shared
    // track running when only the ambience differs.
    audio.setWorldAudio(themeFor(worldId).audio ?? { music: MUSIC_DEFAULT });
    sim.world.clear();
    ctx = buildContext(worldId, { gold: 200, lives: 20, seed: runSeed.seed });
    const key = `${worldId}:${runSeed.seed}`;
    if (key !== sceneKey) game.loadMap(worldId, ctx);
    else game.setContext(ctx);
    sceneKey = key;
    bindRunCallbacks(ctx);
    lastBuildDefId = "cannon";
    closeAllPopovers();
    useUI.getState().setMessage(null);
    useUI.getState().setStats(ctx.gold, ctx.lives, ctx.waveIndex, ctx.betweenWaves, false);
    useUI.getState().setEnded(false, false);
    // Fresh run: reset the end-screen statistics (docs/RunStatsPlan.md §4).
    useUI.getState().setRunStats(ctx.stats);
    startSim(sim, ctx, () => game.renderFrame());
  }

  // Apply a pasted seed / seed-URL in-place: update the address bar via
  // history.replaceState (no page reload — stays stable in Android/Steam
  // wrappers), re-parse the cleaned seed and rebuild the run. The cleaned
  // value is handed to parseSeedInfo directly so a blocked replaceState
  // (file:// in some WebViews) cannot desync the run from the UI.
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
    // Keep the menu input in sync and persist for the next app start
    // (APK / Steam wrappers restart without ?seed= in the URL).
    useUI.getState().setSeedDraft(runSeed.value);
    saveLastSeed(clean);
    startRunWithWorld(worldId);
    if (!startImmediately) {
      useUI.getState().setMessage({ key: "toasts.seedApplied", params: { seed: runSeed.value } });
    }
  }

  const handlers: HUDHandlers = {
    onStartWave: () => {
      if (ctx.betweenWaves) {
        audio.play("wave.horn");
        startWave(ctx);
        refreshSelected();
        // rev8: garrison revive on wave start — keep the building panel live.
        refreshSelectedBuilding();
      }
    },
    onSelectBuildTower: (defId) => {
      if (!buildTile || !TOWER_DEFS[defId]) return;
      lastBuildDefId = defId;
      buildTile = { ...buildTile, target: { kind: "tower", defId } };
      useUI.getState().setBuildMenu(buildTile);
      game.setPlacement(buildTile.target);
      game.setSelectedTile(buildTile.col, buildTile.row, TOWER_DEFS[defId].range);
    },
    onSelectBuildBuilding: (defId) => {
      if (!buildTile || !BUILDING_DEFS[defId]) return;
      buildTile = { ...buildTile, target: { kind: "building", defId } };
      useUI.getState().setBuildMenu(buildTile);
      game.setPlacement(buildTile.target);
      // Range-ring preview: campfire shows its warmth/throw range (Lv1 — it
      // scales with tier once built/selected), outpost its leash. Guard: no
      // ring (the blocker-tile decal preview in the placement controller is
      // the indicator instead).
      const s0 = npcStats(defId, 0);
      const ringRange = defId === "campfire" ? s0.attackRange : s0.leashRange;
      game.setSelectedTile(buildTile.col, buildTile.row, ringRange, ringRange <= 0);
    },
    onConfirmBuild: () => {
      if (!buildTile) return;
      const { col, row, target } = buildTile;
      const res =
        target.kind === "tower"
          ? placeTower(sim, ctx, col, row, target.defId)
          : placeBuilding(sim, ctx, col, row, target.defId);
      if (!res.ok) {
        audio.play("ui.deny");
        useUI.getState().setMessage(reasonMessage(res.reason));
        return;
      }
      audio.play("ui.build");
      if (target.kind === "tower") lastBuildDefId = target.defId;
      closeAllPopovers();
      persistBetweenWavesCheckpoint();
      useUI.getState().setMessage({
        key: "toasts.built",
        params: { name: defName(target.kind, target.defId) },
      });
    },
    onCloseFloat: () => {
      closeAllPopovers();
      useUI.getState().setMessage(null);
    },
    onSpeed: (s) => applySpeed(s),
    onControls: (inverted) => {
      game.camera.setControls(inverted);
    },
      onSelectWorld: (worldId: string) => {
        pausedByMenu = false;
        startRunWithWorld(worldId);
        reloadSavedRunForWorld(worldId);
      },
    onApplySeed: (rawSeed) => {
      // Refinement 1: loading a seed mid-run would wipe the live run — the
      // Load button is disabled while paused; this guard covers Enter-submit.
      if (useUI.getState().canResume) return;
      applyNewSeed(rawSeed, useUI.getState().selectedWorldId, false);
    },
    onStartGame: () => {
      pausedByMenu = false;
      clearActiveRunSave();
      // Apply whatever sits in the seed field before starting. An EMPTY
      // field is an explicit reset to the default seed "TDG"
      // (parseSeedInfo("") falls back to DEFAULT_SEED_TEXT) — not "keep the
      // previous seed".
      const draft = useUI.getState().seedDraft?.trim() ?? "";
      if (draft !== runSeed.value) {
        applyNewSeed(draft, useUI.getState().selectedWorldId, true);
        return;
      }
      startRunWithWorld(useUI.getState().selectedWorldId);
    },
    onOpenMenu: () => {
      closeAllPopovers();
      if (useUI.getState().canResume && !useUI.getState().gameOver) {
        pausedByMenu = true;
        // Stops the sim loop and the render loop behind the modal (saves
        // mobile battery). If ambient 3D motion while paused is wanted, add
        // setPaused(bool) in src/sim/runner.ts instead.
        stopSim();
      }
    },
    onResumeGame: () => {
      // Discard unapplied world/seed edits if the player resumes instead of
      // starting a New Run (Refinement 2: activeWorldId, not ctx.map.id).
      useUI.setState({ selectedWorldId: activeWorldId, seedDraft: runSeed.value });
      if (pausedByMenu) {
        pausedByMenu = false;
        // startSim() re-injects sim/ctx without resetting world state — the
        // sim continues from the same spot (verified in src/sim/runner.ts).
        startSim(sim, ctx, () => game.renderFrame());
        applySpeed(useUI.getState().speed);
      }
    },
    onAudioChange: (settings) => {
      audio.setSettings(settings);
      void saveManager.updateMetaSettings(settings).catch(() => {});
    },
    onContinueSavedRun: () => {
      if (!pendingSavedRun) return;
      const snap = pendingSavedRun;
      stopSim();
      pausedByMenu = false;
      runClearedOnEnd = false;
      activeWorldId = snap.worldId;
      runSeed = {
        value: snap.seedText || String(snap.mapSeed),
        source: "url",
        seed: snap.mapSeed,
      };
      audio.setWorldAudio(themeFor(snap.worldId).audio ?? { music: MUSIC_DEFAULT });
      sim.world.clear();
      ctx = buildContext(snap.worldId, {
        gold: snap.gold,
        lives: snap.lives,
        seed: snap.mapSeed,
        rngState: snap.rngState,
      });
      restoreRunFromSnapshot(sim, ctx, snap);
      const key = `${snap.worldId}:${snap.mapSeed}`;
      if (key !== sceneKey) game.loadMap(snap.worldId, ctx);
      else game.setContext(ctx);
      sceneKey = key;
      bindRunCallbacks(ctx);
      closeAllPopovers();
      useUI.setState({
        selectedWorldId: snap.worldId,
        activeSeed: runSeed.value,
        seedDraft: runSeed.value,
        canResume: true,
      });
      useUI.getState().setMessage(null);
      useUI.getState().setStats(ctx.gold, ctx.lives, ctx.waveIndex, ctx.betweenWaves, false);
      useUI.getState().setEnded(false, false);
      useUI.getState().setRunStats(ctx.stats);
      saveManager.captureCheckpoint(snap);
      startSim(sim, ctx, () => game.renderFrame());
      applySpeed(useUI.getState().speed);
    },
    onExportSaveCode: () => {
      // Embed the active run when safe to snapshot (between waves, not
      // victory/defeat); otherwise fall back to the last stored checkpoint;
      // otherwise meta-only. seed + rngState ride along inside RunSnapshot.
      let run: RunSnapshot | null = null;
      if (ctx && ctx.betweenWaves && !ctx.victory && ctx.lives > 0) {
        run = captureRunSnapshot(sim, ctx, runSeed.value, BALANCE_VERSION);
      } else if (pendingSavedRun) {
        run = pendingSavedRun;
      }
      return saveManager.exportMetaCode(undefined, run);
    },
    onImportSaveCode: (code) => {
      void saveManager
        .importMetaCode(code)
        .then((res) => {
        if (res.run) {
          pendingSavedRun = res.run;
          useUI.setState({ selectedWorldId: res.run.worldId });
          useUI.getState().setSavedRun({
              mapId: res.run.worldId,
              seed: res.run.mapSeed,
              waveIndex: res.run.wave,
              gold: res.run.gold,
              lives: res.run.lives,
            });
            saveManager.captureCheckpoint(res.run);
          }
          useUI.getState().setMessage({
            key: res.run ? "toasts.saveCodeImportedRun" : "toasts.saveCodeImported",
          });
        })
        .catch(() => {
          useUI.getState().setMessage({ key: "toasts.saveCodeInvalid" });
        });
    },
    onRestart: () => {
      clearActiveRunSave();
      restart();
    },
    onUpgrade: () => {
      if (selected) {
        const res = upgradeTower(sim, ctx, selected);
        if (!res.ok) {
          audio.play("ui.deny");
          useUI.getState().setMessage(reasonMessage(res.reason));
        } else {
          audio.play("ui.upgrade");
          refreshSelected();
          const t = selected.get(Tower);
          if (selectedTile) game.spawnLevelPop(selectedTile.col, selectedTile.row);
          persistBetweenWavesCheckpoint();
          useUI.getState().setMessage({ key: "toasts.upgraded", params: { level: t.tier + 1 } });
        }
      }
    },
    onSell: () => {
      if (selected) {
        audio.play("ui.sell");
        sellRefund = true;
        sellTower(sim, ctx, selected);
        sellRefund = false;
        closeAllPopovers();
        persistBetweenWavesCheckpoint();
        useUI.getState().setMessage({ key: "toasts.towerSold" });
      }
    },
    onUpgradeBuilding: () => {
      if (selectedBuilding) {
        const res = upgradeBuilding(sim, ctx, selectedBuilding);
        if (!res.ok) {
          audio.play("ui.deny");
          useUI.getState().setMessage(reasonMessage(res.reason));
        } else {
          audio.play("ui.upgrade");
          refreshSelectedBuilding();
          const b = selectedBuilding.get(sim.comps.Building);
          if (selectedBuildingTile) game.spawnLevelPop(selectedBuildingTile.col, selectedBuildingTile.row);
          persistBetweenWavesCheckpoint();
          useUI.getState().setMessage({ key: "toasts.upgraded", params: { level: b.tier + 1 } });
        }
      }
    },
    onSellBuilding: () => {
      if (selectedBuilding) {
        audio.play("ui.sell");
        sellRefund = true;
        sellBuilding(sim, ctx, selectedBuilding);
        sellRefund = false;
        closeAllPopovers();
        persistBetweenWavesCheckpoint();
        useUI.getState().setMessage({ key: "toasts.buildingSold" });
      }
    },
    onCycleTarget: () => {
      if (selected) {
        cycleTargeting(sim, selected);
        refreshSelected();
        persistBetweenWavesCheckpoint();
      }
    },
    onUseCritItem: (itemId) => {
      if (!selected) return;
      const res = applyCritItem(sim, ctx, selected, itemId);
      if (!res.ok) {
        audio.play("ui.deny");
        useUI.getState().setMessage(reasonMessage(res.reason));
        return;
      }
      refreshSelected();
      persistBetweenWavesCheckpoint();
      useUI.getState().setMessage({
        key: "toasts.critApplied",
        params: {
          item: defName("items", itemId),
          tower: defName("towers", selected.get(Tower).defId),
        },
      });
    },
    onPopupScale: (scale) => {
      game.setPopupScale(scale);
    },
    onPopupPerspective: (factor) => {
      game.setPopupPerspective(factor);
    },
    onUpgradeHover: (hovering) => {
      if (selectedTile && selected) {
        const t = selected.get(Tower);
        const next = useUI.getState().selected?.nextRange;
        game.setSelectedTile(
          selectedTile.col,
          selectedTile.row,
          hovering && next != null ? next : t.range
        );
      } else if (selectedBuildingTile && selectedBuilding) {
        // Building ring hover-preview (same as towers): the campfire ring
        // previews the NEXT tier's range; outpost/guard rings don't scale
        // with tier (leash / no ring), so they stay put.
        const b = selectedBuilding.get(sim.comps.Building);
        const stats = npcStats(b.defId, b.tier);
        const next = useUI.getState().selectedBuilding?.nextRange;
        let ringRange = stats.leashRange;
        if (b.defId === "campfire") {
          ringRange = hovering && next != null ? next : stats.attackRange;
        }
        game.setSelectedTile(
          selectedBuildingTile.col,
          selectedBuildingTile.row,
          ringRange,
          ringRange <= 0
        );
      }
    },
  };

  function refreshSelected() {
    if (!selected || !selected.has(Tower)) return;
    const t = selected.get(Tower);
    const def = TOWER_DEFS[t.defId];
    const up = def.upgradeTiers?.[t.tier];
    const nextCost = up ? up.cost : null;
    // Canonical DoT rows (Phase 6 cutover): iterate DOT_KINDS over stats.dots so
    // a new DotKind surfaces automatically; nextDps comes from towerStats(tier+1)
    // (frostbite dps scales with the cumulative damageMultiplier, like burn).
    const stats = towerStats(t.defId, t.tier);
    const nextStats = up ? towerStats(t.defId, t.tier + 1) : null;
    const nextRange = up ? t.range * up.rangeMultiplier : null;
    const nextDamage = up ? t.damage * up.damageMultiplier : null;
    let refunded = def.cost;
    for (let i = 0; i < t.tier; i++) refunded += def.upgradeTiers?.[i]?.cost ?? 0;
    const refund = Math.floor(refunded * (ctx.betweenWaves ? 1.0 : 0.7));
    // rev9: effective crit stats incl. stacked item bonuses + cap headroom.
    const eff = {
      chance: Math.min(1, def.critChance + t.critBonusChance),
      boost: def.critBoost + t.critBonusBoost,
    };
    const caps = critCapRemaining(sim, selected);
    useUI.getState().setSelected({
      defId: t.defId,
      tier: t.tier,
      targeting: t.targeting ?? "first",
      range: t.range,
      damage: t.damage,
      nextCost,
      nextRange,
      nextDamage,
      refund,
      critChance: eff.chance,
      critBoost: eff.boost,
      critCapChance: caps.chance,
      critCapBoost: caps.boost,
      dots: dotRows(stats.dots, nextStats?.dots),
      // Freeze meter stays explicitly frostbite-paired (not part of the DoT loop).
      freezeMeterMult: stats.dots?.frostbite?.meterSpeedMultiplier ?? null,
      nextFreezeMeterMult: nextStats?.dots?.frostbite?.meterSpeedMultiplier ?? null,
    });
    if (selectedTile) game.setSelectedTile(selectedTile.col, selectedTile.row, t.range);
  }

  // rev8: building float panel state — garrison occupancy + upgrade/sell info.
  function refreshSelectedBuilding() {
    if (!selectedBuilding || !selectedBuilding.has(sim.comps.Building)) return;
    const b = selectedBuilding.get(sim.comps.Building);
    const def = BUILDING_DEFS[b.defId];
    if (!def) return;
    let npcAlive = 0;
    for (const id of b.npcIds) {
      const npc = sim.world.getEntity(id);
      if (npc && !npc.has(sim.comps.Dead)) npcAlive++;
    }
    const up = def.upgradeTiers[b.tier];
    const refund = Math.floor(b.totalInvested * (ctx.betweenWaves ? 1.0 : 0.7));
    // Garrison stats for the float panel — same rows as the tower panel.
    // Range + crit are def-based (next = current); damage scales with the
    // building's tier damageMultiplier, so nextDamage comes from tier+1.
    const stats = npcStats(b.defId, b.tier);
    const nextStats = up ? npcStats(b.defId, b.tier + 1) : null;
    useUI.getState().setSelectedBuilding({
      defId: b.defId,
      tier: b.tier,
      npcAlive,
      npcMax: buildingStats(b.defId, b.tier).garrisonSize,
      nextCost: up ? up.cost : null,
      refund,
      range: stats.attackRange,
      nextRange: nextStats ? nextStats.attackRange : null,
      damage: stats.damage,
      nextDamage: nextStats ? nextStats.damage : null,
      critChance: stats.critChance,
      critBoost: stats.critBoost,
      dots: dotRows(stats.dots, nextStats?.dots),
    });
    // Keep the float panel pinned to the building tile. Range ring: campfire
    // shows its current-tier warmth/throw range (rescales on upgrade),
    // outpost its leash, guard posts stay ring-less.
    if (selectedBuildingTile) {
      const ringRange = b.defId === "campfire" ? stats.attackRange : stats.leashRange;
      game.setSelectedTile(selectedBuildingTile.col, selectedBuildingTile.row, ringRange, ringRange <= 0);
    }
  }
  useUI.getState().bindHandlers(handlers);
  // Apply the persisted control scheme (main-menu "Controls") to the camera.
  game.camera.setControls(useUI.getState().controlsInverted);
  // Apply the persisted damage-popup settings (menu sliders) to the renderer.
  game.setPopupScale(useUI.getState().popupScale);
  game.setPopupPerspective(useUI.getState().popupPerspective);

  // Apply the persisted audio settings (menu sliders) to the audio engine.
  const initAudio = useUI.getState();
  audio.setSettings({
    sfxVolume: initAudio.sfxVolume,
    sfxMuted: initAudio.sfxMuted,
    musicVolume: initAudio.musicVolume,
    musicMuted: initAudio.musicMuted,
  });
  // Boot-time cooldown sync (same mapping as onSpeed / onResumeGame).
  applySpeed(initAudio.speed);

  // D1: Load meta_v1 + active_run_v1 asynchronously; localStorage already
  // supplied fast synchronous boot values.
  let suppressLangSync = false;
  let lastLang = useUI.getState().language;
  useUI.subscribe((state) => {
    if (state.language !== lastLang) {
      lastLang = state.language;
      if (!suppressLangSync) {
        void saveManager.updateMetaSettings({ language: state.language }).catch(() => {});
      }
    }
  });

  void (async () => {
    const metaRes = await saveManager.loadMetaResult();
    if (metaRes.status === "ok") {
      const s = metaRes.meta.settings;
      audio.setSettings({
        sfxVolume: s.sfxVolume,
        sfxMuted: s.sfxMuted,
        musicVolume: s.musicVolume,
        musicMuted: s.musicMuted,
      });
      useUI.setState({
        sfxVolume: s.sfxVolume,
        sfxMuted: s.sfxMuted,
        musicVolume: s.musicVolume,
        musicMuted: s.musicMuted,
      });
      // i18n Phase 6: saved meta_v1.settings.language outranks tdg.lang.
      if (s.language !== useUI.getState().language) {
        suppressLangSync = true;
        useUI.getState().setLanguage(s.language);
        suppressLangSync = false;
      }
    } else if (metaRes.status === "empty") {
      // Seed initial meta_v1 from current boot settings.
      const cur = useUI.getState();
      await saveManager.updateMetaSettings({
        sfxVolume: cur.sfxVolume,
        sfxMuted: cur.sfxMuted,
        musicVolume: cur.musicVolume,
        musicMuted: cur.musicMuted,
        language: cur.language,
      }).catch(() => {});
    } else if (metaRes.status === "corrupt") {
      useUI.getState().setMessage({ key: "toasts.saveCorruptBackup" });
    } else if (metaRes.status === "future-version") {
      useUI.getState().setMessage({ key: "toasts.saveFutureVersion" });
    }

    const bootWorldId = useUI.getState().selectedWorldId;
    const runRes = await saveManager.loadRunResult(bootWorldId);
    if (runRes.status === "ok" && runRes.run) {
      pendingSavedRun = runRes.run;
      useUI.getState().setSavedRun({
        mapId: runRes.run.worldId,
        seed: runRes.run.mapSeed,
        waveIndex: runRes.run.wave,
        gold: runRes.run.gold,
        lives: runRes.run.lives,
      });
    } else if (runRes.status === "incompatible") {
      await saveManager.clearRun(bootWorldId).catch(() => {});
      useUI.getState().setMessage({ key: "toasts.saveDiscardedOldVersion" });
    } else if (runRes.status === "corrupt") {
      await saveManager.clearRun(bootWorldId).catch(() => {});
      useUI.getState().setMessage({ key: "toasts.saveCorruptBackup" });
    } else if (runRes.status === "future-version") {
      useUI.getState().setMessage({ key: "toasts.saveFutureVersion" });
    }
  })();

  render(
    <>
      <HUD />
      {/* F10: DEV-only stats-overview panel. In production builds
          import.meta.env.DEV compiles to `false`, so the branch is
          dead-code eliminated and DebugPanel never ships — same gating as
          the F9 damage-popup stress test below. getMap() reads the live run
          context so the wave-composition section follows restarts. */}
      {import.meta.env.DEV && <DebugPanel getMap={() => ctx.map} />}
    </>,
    document.getElementById("hud")!
  );
  if (runSeed.source === "url") {
    useUI.getState().setMessage({ key: "toasts.seedApplied", params: { seed: runSeed.value } });
  }

  game.camera.onHover = (e) => {
    if (!buildTile) game.setHover(e.clientX, e.clientY);
  };

  function bindRunCallbacks(runCtx: typeof ctx) {
    // Gold earned (docs/RunStatsPlan.md §3): track positive deltas here —
    // kill rewards (cleanup.ts) and the wave-clear bonus (below) both flow
    // through onGoldChange; spends are negative and ignored.
    let lastGold = runCtx.gold;
    runCtx.onGoldChange = (g) => {
      if (g > lastGold && !sellRefund) audio.play("ui.gold");
      recordGoldEarned(runCtx.stats, g - lastGold);
      lastGold = g;
    };
    runCtx.onWaveCleared = () => {
      audio.play("wave.clear");
      const bonus = waveClearBonus(runCtx);
      runCtx.gold += bonus;
      runCtx.onGoldChange(runCtx.gold);
      refreshSelected();
      persistBetweenWavesCheckpoint();
      useUI.getState().setMessage({
        key: "toasts.waveCleared",
        params: { wave: runCtx.waveIndex, bonus },
      });
    };
    // rev9: crit-item inventory mirrors ctx.critItems into the store.
    runCtx.onCritItemsChange = (items) => useUI.getState().setCritItems(items);
    useUI.getState().setCritItems(runCtx.critItems);
  }
  bindRunCallbacks(ctx);

  game.camera.onTap = (e) => {
    const grid = game.camera.pickGrid(e.clientX, e.clientY);
    if (!grid) {
      closeAllPopovers();
      return;
    }
    const col = Math.floor(grid.x);
    const row = Math.floor(grid.y);

    // 1. Existing tower -> open Upgrade / Sell popover
    const existing = towerAt(sim, col, row);
    if (existing) {
      buildTile = null;
      useUI.getState().setBuildMenu(null);
      game.clearPlacement();
      game.clearHover();
      // Mutual exclusion (rev7): tower selection closes the building panel.
      selectedBuilding = null;
      selectedBuildingTile = null;
      useUI.getState().setSelectedBuilding(null);
      selected = existing;
      selectedTile = { col, row };
      const t = existing.get(Tower);
      refreshSelected();
      useUI
        .getState()
        .setMessage({
          key: "toasts.selected",
          params: { name: defName("towers", t.defId), level: t.tier + 1 },
        });
      return;
    }

    // 1b. Existing building -> open its Upgrade / Sell popover (rev8).
    const existingBuilding = buildingAt(sim, col, row);
    if (existingBuilding) {
      buildTile = null;
      useUI.getState().setBuildMenu(null);
      game.clearPlacement();
      game.clearHover();
      selected = null;
      selectedTile = null;
      useUI.getState().setSelected(null);
      selectedBuilding = existingBuilding;
      selectedBuildingTile = { col, row };
      refreshSelectedBuilding();
      const b = existingBuilding.get(sim.comps.Building);
      useUI
        .getState()
        .setMessage({
          key: "toasts.selected",
          params: { name: defName("buildings", b.defId), level: b.tier + 1 },
        });
      return;
    }

    // 2. Empty buildable tile -> open floating Build Picker + range preview
    if (canPlaceAt(sim, ctx, col, row)) {
      if (buildTile && buildTile.col === col && buildTile.row === row) {
        closeAllPopovers();
        useUI.getState().setMessage(null);
        return;
      }
      selected = null;
      selectedTile = null;
      selectedBuilding = null;
      selectedBuildingTile = null;
      useUI.getState().setSelected(null);
      useUI.getState().setSelectedBuilding(null);

      const previewDefId = pickDefaultTower();
      buildTile = { col, row, target: { kind: "tower", defId: previewDefId } };
      useUI.getState().setBuildMenu(buildTile);
      game.setPlacement(buildTile.target);
      game.setHover(e.clientX, e.clientY);
      game.setSelectedTile(col, row, TOWER_DEFS[previewDefId].range);
      useUI.getState().setMessage(null);
      return;
    }

    // 3. Path / obstacle -> dismiss any open popover, but keep the tile
    // highlighted red (like the hover indicator) until the next tap/move.
    const hadOpen = Boolean(selected || buildTile);
    closeAllPopovers();
    // Only when the invalid-tile toast is shown, not when closing a popover.
    if (!hadOpen) audio.play("ui.deny");
    useUI.getState().setMessage(hadOpen ? null : { key: "errors.invalidTile" });
    game.setHover(e.clientX, e.clientY);
  };

  function restart() {
    startRunWithWorld(useUI.getState().selectedWorldId);
  }

  startSim(sim, ctx, () => game.renderFrame());

  game.onMilestone = (wave) => useUI.getState().showBanner(`Wave ${wave} cleared!`);
  const tick = () => {
    const s = useUI.getState();
    // Game over erst, wenn die Kamerafahrt + der Einsturz durchgelaufen sind (Game.DEFEAT_UI_DELAY, 4.5 s)
    const over = ctx.lives <= 0 && game.isDefeatSequenceDone();
    if (
      s.gold !== ctx.gold ||
      s.lives !== ctx.lives ||
      s.waveIndex !== ctx.waveIndex ||
      s.betweenWaves !== ctx.betweenWaves ||
      s.gameOver !== over
    ) {
      s.setStats(ctx.gold, ctx.lives, ctx.waveIndex, ctx.betweenWaves, over);
    }
    // victory: wave controls close at once, the screen waits for the choreography
    const ended = ctx.victory || ctx.lives <= 0;
    const won = ctx.victory && game.isVictorySequenceDone();
    const ui = useUI.getState();
    if (ui.ended !== ended || ui.victory !== won) {
      ui.setEnded(ended, won);
      // Run over (defeat or victory): the sim is paused from here on, so the
      // stats are final — hand the (live) stats object to the store once.
      if (ended) {
        ui.setRunStats(ctx.stats);
        if (!runClearedOnEnd) {
          runClearedOnEnd = true;
          clearActiveRunSave();
          if (ctx.victory) {
            const meta = saveManager.getMetaSnapshot();
            const stars = ctx.lives >= 20 ? 3 : ctx.lives >= 10 ? 2 : 1;
            const prev = meta.levelStars[activeWorldId] ?? 0;
            if (stars > prev) {
              meta.levelStars[activeWorldId] = stars;
              void saveManager.saveMeta(meta).catch(() => {});
            }
          }
        }
      }
    }
    requestAnimationFrame(tick);
  };
  tick();

  // F9: DEV-only damage-popup stress test (rev9). In production builds
  // import.meta.env.DEV compiles to `false`, so this handler is dead-code
  // eliminated and F9 does nothing.
  if (import.meta.env.DEV) {
    window.addEventListener("keydown", (e) => {
      if (e.key === "F9") {
        e.preventDefault();
        game.debugSpawnPopups();
        useUI.getState().setMessage({ key: "toasts.debugPopups" });
      }
    });
  }

  // Debug handle for live inspection in dev (ctx/sim/game/useUI). In
  // production builds import.meta.env.DEV compiles to `false`, so this is
  // dead-code eliminated and `window.tdg` never exists — players can't
  // mutate game state from the console.
  if (import.meta.env.DEV) {
    (window as any).tdg = { ctx, sim, game, startWave, getCtx: () => ctx, useUI };
  }
}

init();

// Map sim error codes to localized message keys. The sim emits clean codes
// (locale-free); translation happens at render time via the store message.
const ERROR_KEYS: Record<string, string> = {
  "not-enough-gold": "errors.notEnoughGold",
  "invalid-tile": "errors.invalidTile",
  "occupied": "errors.occupied",
  "max-tier": "errors.maxTier",
  "unknown-building": "errors.unknownBuilding",
  "no-adjacent-path": "errors.noAdjacentPath",
  "no-items": "errors.noItems",
  "capped": "errors.capped",
  "unknown-item": "errors.unknownItem",
};

function reasonMessage(r?: string): LocalizedMessage | null {
  const key = r ? ERROR_KEYS[r] : undefined;
  return key ? { key } : null;
}