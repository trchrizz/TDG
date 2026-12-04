// Entry point: boot the headless sim + Three.js render + Preact/Zustand HUD.
import "./sim/systems"; // registers all sim systems
import { buildContext, startWave, waveClearBonus } from "./sim/context.ts";
import { startSim, setSpeed, stopSim } from "./sim/runner.ts";
import { placeTower, upgradeTower, sellTower, towerAt } from "./sim/build.ts";
import { resetWorld } from "./sim/world.ts";
import { getContext, setContext } from "./sim/ctxRef.ts";
import { Tower } from "./sim/world.ts";
import { Game } from "./render/game.ts";
import { TOWER_DEFS } from "./data/types.ts";
import { useUI, type HUDHandlers } from "./ui/store.ts";
import { HUD } from "./ui/hud.tsx";
import { render } from "preact";

const MAP_ID = "plain-01";

async function init() {
  const canvas = document.createElement("canvas");
  document.getElementById("app")!.appendChild(canvas);

  let ctx = buildContext(MAP_ID, { gold: 200, lives: 20 });
  setContext(ctx);

  const game = new Game(canvas);
  await game.start(MAP_ID);

  // `chosen` = tower def picked from the build bar.
  // `pending` = touch-only: the def + tile awaiting a second tap to confirm.
  let chosen: string | null = null;
  let selected: any = null;
  let pending: { defId: string; col: number; row: number } | null = null;
  // Coarse pointer => touch screen. Touch uses tap-twice placement; PC uses
  // hover + a single click.
  const isTouch = window.matchMedia('(pointer: coarse)').matches;

  const handlers: HUDHandlers = {
    onStartWave: () => {
      if (ctx.betweenWaves) startWave(ctx);
    },
    onChoose: (defId) => {
      chosen = defId;
      selected = null;
      pending = null;
      game.setPlacement(defId);
      game.clearSelected();
      useUI.getState().setMessage(`Building: ${TOWER_DEFS[defId].displayName}. Tap a tile${isTouch ? " (tap twice)" : ""}.`);
    },
    onSpeed: (s) => setSpeed(s),
    onRestart: restart,
    onUpgrade: () => {
      if (selected) {
        const res = upgradeTower(ctx, selected);
        if (!res.ok) useUI.getState().setMessage(reason(res.reason));
      }
    },
    onSell: () => {
      if (selected) {
        sellTower(ctx, selected);
        selected = null;
        game.setSelectedTile(-1, -1, 0);
        useUI.getState().setSelected(null);
        useUI.getState().setMessage("Tower sold.");
      }
    },
  };
  useUI.getState().bindHandlers(handlers);

  // Mount the Preact HUD once into the #hud overlay.
  render(<HUD />, document.getElementById("hud")!);

  game.camera.onHover = (e) => game.setHover(e.clientX, e.clientY);
  ctx.onWaveCleared = () => {
    const bonus = waveClearBonus(ctx);
    ctx.gold += bonus;
    ctx.onGoldChange(ctx.gold);
    useUI.getState().setMessage(`Wave ${ctx.waveIndex} cleared! +${bonus} gold.`);
  };

  game.camera.onTap = (e) => {
    // Keep the tile highlight + range ring at the tapped tile.
    game.setHover(e.clientX, e.clientY);
    const grid = game.camera.pickGrid(e.clientX, e.clientY);
    if (!grid) return;
    const col = Math.floor(grid.x);
    const row = Math.floor(grid.y);

    const existing = towerAt(col, row);
    if (existing) {
      selected = existing;
      chosen = null;
      pending = null;
      game.clearPlacement();
      game.clearHover();
      game.clearSelected();
      const t = existing.get(Tower);
      game.setSelectedTile(col, row, t.range);
      useUI.getState().setChosen(null);
      useUI.getState().setSelected({ defId: t.defId, tier: t.tier, range: t.range });
      useUI.getState().setMessage(`${t.defId} (tier ${t.tier}) — Upgrade or Sell.`);
      return;
    }

    // Nothing here: clear any tower selection and its range ring.
    selected = null;
    game.setSelectedTile(-1, -1, 0);
    useUI.getState().setSelected(null);

    const defId = pending?.defId ?? chosen;
    if (!defId) {
      game.clearPlacement();
      useUI.getState().setMessage("Choose a tower from the build bar, then tap.");
      return;
    }

    // PC: place on a single tap. Touch: first tap drops a ghost, second tap
    // on the same tile confirms the placement.
    const confirm = isTouch ? pending !== null && pending.col === col && pending.row === row : true;

    if (!confirm) {
      pending = { defId, col, row };
      game.setPlacement(defId);
      useUI.getState().setMessage(`Tap the tile again to place ${TOWER_DEFS[defId].displayName}.`);
      return;
    }

    pending = null;
    const res = placeTower(getContext(), col, row, defId);
    if (!res.ok) {
      // Keep the ghost so the player sees why it failed; re-arm the confirm.
      pending = { defId, col, row };
      game.setPlacement(defId);
      useUI.getState().setMessage(reason(res.reason));
    } else {
      game.clearPlacement();
      useUI.getState().setMessage(`${TOWER_DEFS[defId].displayName} placed.`);
    }
  };

  // Game over: stop the sim, rebuild a fresh run, and resume.
  function restart() {
    stopSim();
    resetWorld();
    ctx = buildContext(MAP_ID, { gold: 200, lives: 20 });
    setContext(ctx);
    chosen = null;
    selected = null;
    pending = null;
    game.clearPlacement();
    game.clearSelected();
    game.clearHover();
    useUI.getState().setChosen(null);
    useUI.getState().setSelected(null);
    useUI.getState().setStats(ctx.gold, ctx.lives, ctx.waveIndex, ctx.betweenWaves, false);
    startSim(ctx, () => game.renderFrame());
  }

  startSim(ctx, () => game.renderFrame());

  // Keep the HUD refreshed. Zustand only re-renders when a subscribed slice
  // actually changes, so this is cheap even though it runs every frame.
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

  // Expose for debugging in the console.
  (window as any).tdg = { ctx, game, startWave, getContext, useUI };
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
    default:
      return "";
  }
}
