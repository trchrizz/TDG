// Entry point: boot the headless sim + Three.js render + Preact/Zustand HUD.
import { buildContext, startWave, waveClearBonus } from "./sim/context.ts";
import { createSim } from "./sim/sim.ts";
import { startSim, setSpeed, stopSim } from "./sim/runner.ts";
import { placeTower, upgradeTower, sellTower, towerAt, canPlaceAt, cycleTargeting } from "./sim/build.ts";
import { Game } from "./render/game.ts";
import { TOWER_DEFS } from "./data/types.ts";
import { useUI, type HUDHandlers } from "./ui/store.ts";
import { HUD } from "./ui/hud.tsx";
import { render } from "preact";

const MAP_ID = "plain-01";

// Testing seed override: ?seed=42 (numeric) or ?seed=abcds / #/abcds (any
// string, FNV-1a hashed to a uint32). Omit both to keep the fixed default
// seed. Rerolling a seed = edit the URL and reload.
function seedFromUrl(): { seed?: number; label?: string } {
  let raw = new URLSearchParams(window.location.search).get("seed");
  if (raw == null || raw === "") raw = window.location.hash.replace(/^#\/?/, "");
  if (!raw) return {};
  if (/^\d+$/.test(raw)) return { seed: Number(raw) >>> 0, label: raw };
  let h = 0x811c9dc5;
  for (let i = 0; i < raw.length; i++) {
    h ^= raw.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return { seed: h >>> 0, label: raw };
}

async function init() {
  const canvas = document.createElement("canvas");
  document.getElementById("app")!.appendChild(canvas);

  // Phase 3.2: the sim bundle (world + components + systems) and the run
  // context are created here and injected everywhere — no singletons.
  const sim = createSim();
  const Tower = sim.comps.Tower;
  const runSeed = seedFromUrl();
  let ctx = buildContext(MAP_ID, { gold: 200, lives: 20, seed: runSeed.seed });

  const game = new Game(canvas);
  await game.start(MAP_ID, sim, ctx);

  let selected: any = null;
  let selectedTile: { col: number; row: number } | null = null;
  let buildTile: { col: number; row: number; previewDefId: string } | null = null;
  let lastBuildDefId = "cannon";

  function pickDefaultTower(): string {
    const last = TOWER_DEFS[lastBuildDefId];
    if (last && ctx.gold >= last.cost) return last.id;
    const affordable = Object.values(TOWER_DEFS).find((d) => ctx.gold >= d.cost);
    return affordable ? affordable.id : "cannon";
  }

  function closeAllPopovers() {
    selected = null;
    selectedTile = null;
    buildTile = null;
    game.clearPlacement();
    game.clearSelected();
    game.clearHover();
    useUI.getState().setSelected(null);
    useUI.getState().setBuildMenu(null);
  }

  const handlers: HUDHandlers = {
    onStartWave: () => {
      if (ctx.betweenWaves) {
        startWave(ctx);
        refreshSelected();
      }
    },
    onSelectBuildTower: (defId) => {
      if (!buildTile || !TOWER_DEFS[defId]) return;
      lastBuildDefId = defId;
      buildTile = { ...buildTile, previewDefId: defId };
      useUI.getState().setBuildMenu(buildTile);
      game.setSelectedTile(buildTile.col, buildTile.row, TOWER_DEFS[defId].range);
    },
    onConfirmBuild: () => {
      if (!buildTile) return;
      const { col, row, previewDefId } = buildTile;
      const res = placeTower(sim, ctx, col, row, previewDefId);
      if (!res.ok) {
        useUI.getState().setMessage(reason(res.reason));
        return;
      }
      lastBuildDefId = previewDefId;
      closeAllPopovers();
      useUI.getState().setMessage(`${TOWER_DEFS[previewDefId].displayName} built.`);
    },
    onCloseFloat: () => {
      closeAllPopovers();
      useUI.getState().setMessage("");
    },
    onSpeed: (s) => setSpeed(s),
    onRestart: restart,
    onUpgrade: () => {
      if (selected) {
        const res = upgradeTower(sim, ctx, selected);
        if (!res.ok) {
          useUI.getState().setMessage(reason(res.reason));
        } else {
          refreshSelected();
          const t = selected.get(Tower);
          if (selectedTile) game.spawnLevelPop(selectedTile.col, selectedTile.row);
          useUI.getState().setMessage(`Upgraded to Lv ${t.tier + 1}!`);
        }
      }
    },
    onSell: () => {
      if (selected) {
        sellTower(sim, ctx, selected);
        closeAllPopovers();
        useUI.getState().setMessage("Tower sold.");
      }
    },
    onCycleTarget: () => {
      if (selected) {
        cycleTargeting(sim, selected);
        refreshSelected();
      }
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
      }
    },
  };

  function refreshSelected() {
    if (!selected || !selected.has(Tower)) return;
    const t = selected.get(Tower);
    const def = TOWER_DEFS[t.defId];
    const up = def.upgradeTiers?.[t.tier];
    const nextCost = up ? up.cost : null;
    const nextRange = up ? t.range * up.rangeMultiplier : null;
    const nextDamage = up ? t.damage * up.damageMultiplier : null;
    let refunded = def.cost;
    for (let i = 0; i < t.tier; i++) refunded += def.upgradeTiers?.[i]?.cost ?? 0;
    const refund = Math.floor(refunded * (ctx.betweenWaves ? 1.0 : 0.7));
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
    });
    if (selectedTile) game.setSelectedTile(selectedTile.col, selectedTile.row, t.range);
  }
  useUI.getState().bindHandlers(handlers);

  render(<HUD />, document.getElementById("hud")!);
  if (runSeed.label != null) {
    useUI.getState().setMessage(`Seed: ${runSeed.label}`);
  }

  game.camera.onHover = (e) => {
    if (!buildTile) game.setHover(e.clientX, e.clientY);
  };

  function bindRunCallbacks(runCtx: typeof ctx) {
    runCtx.onWaveCleared = () => {
      const bonus = waveClearBonus(runCtx);
      runCtx.gold += bonus;
      runCtx.onGoldChange(runCtx.gold);
      refreshSelected();
      useUI.getState().setMessage(`Wave ${runCtx.waveIndex} cleared! +${bonus}g bonus.`);
    };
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
      selected = existing;
      selectedTile = { col, row };
      const t = existing.get(Tower);
      refreshSelected();
      useUI
        .getState()
        .setMessage(`${TOWER_DEFS[t.defId]?.displayName ?? t.defId} (Lv ${t.tier + 1}) selected.`);
      return;
    }

    // 2. Empty buildable tile -> open floating Build Picker + range preview
    if (canPlaceAt(sim, ctx, col, row)) {
      if (buildTile && buildTile.col === col && buildTile.row === row) {
        closeAllPopovers();
        useUI.getState().setMessage("");
        return;
      }
      selected = null;
      selectedTile = null;
      useUI.getState().setSelected(null);

      const previewDefId = pickDefaultTower();
      buildTile = { col, row, previewDefId };
      useUI.getState().setBuildMenu(buildTile);
      game.setHover(e.clientX, e.clientY);
      game.setSelectedTile(col, row, TOWER_DEFS[previewDefId].range);
      useUI.getState().setMessage("");
      return;
    }

    // 3. Path / obstacle -> dismiss any open popover, but keep the tile
    // highlighted red (like the hover indicator) until the next tap/move.
    const hadOpen = Boolean(selected || buildTile);
    closeAllPopovers();
    useUI.getState().setMessage(hadOpen ? "" : "Cannot build there.");
    game.setHover(e.clientX, e.clientY);
  };

  function restart() {
    stopSim();
    sim.world.clear();
    ctx = buildContext(MAP_ID, { gold: 200, lives: 20, seed: runSeed.seed });
    game.setContext(ctx);
    bindRunCallbacks(ctx);
    lastBuildDefId = "cannon";
    closeAllPopovers();
    useUI.getState().setMessage("");
    useUI.getState().setStats(ctx.gold, ctx.lives, ctx.waveIndex, ctx.betweenWaves, false);
    startSim(sim, ctx, () => game.renderFrame());
  }

  startSim(sim, ctx, () => game.renderFrame());

  const tick = () => {
    const s = useUI.getState();
    const over = ctx.lives <= 0;
    if (
      s.gold !== ctx.gold ||
      s.lives !== ctx.lives ||
      s.waveIndex !== ctx.waveIndex ||
      s.betweenWaves !== ctx.betweenWaves ||
      s.gameOver !== over
    ) {
      s.setStats(ctx.gold, ctx.lives, ctx.waveIndex, ctx.betweenWaves, over);
    }
    requestAnimationFrame(tick);
  };
  tick();

  (window as any).tdg = { ctx, sim, game, startWave, getCtx: () => ctx, useUI };
}

init();

function reason(r?: string) {
  switch (r) {
    case "not-enough-gold":
      return "Not enough gold.";
    case "invalid-tile":
      return "Cannot build there.";
    case "occupied":
      return "Tile occupied.";
    case "max-tier":
      return "Already at max tier.";
    default:
      return "";
  }
}