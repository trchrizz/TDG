// Entry point: boot the headless sim + Three.js render + HUD.
import "./sim/systems"; // registers all sim systems
import { buildContext, startWave, waveClearBonus } from "./sim/context.ts";
import { startSim, setSpeed, stopSim } from "./sim/runner.ts";
import { placeTower, upgradeTower, sellTower, towerAt } from "./sim/build.ts";
import { resetWorld } from "./sim/world.ts";
import { getContext, setContext } from "./sim/ctxRef.ts";
import { Tower } from "./sim/world.ts";
import { Game } from "./render/game.ts";
import { HUD } from "./ui/hud.ts";

const MAP_ID = "plain-01";

async function init() {
  const canvas = document.createElement("canvas");
  document.getElementById("app")!.appendChild(canvas);

  let ctx = buildContext(MAP_ID, { gold: 200, lives: 20 });
  setContext(ctx);

  const game = new Game(canvas);
  await game.start(MAP_ID);

  let chosen: string | null = null;
  let selected: any = null;

  const hud = new HUD({
  onStartWave: () => {
    if (ctx.betweenWaves) startWave(ctx);
  },
  onChoose: (defId) => {
    chosen = defId;
    selected = null;
    game.setPlacement(defId);
    game.clearSelected();
    hud.setMessage(`Building: ${defId}. Tap an empty tile.`);
  },
  onPlace: (defId, col, row) => {
    const res = placeTower(ctx, col, row, defId);
    if (!res.ok) hud.setMessage(reason(res.reason));
  },
  onSpeed: (s) => setSpeed(s),
  onRestart: restart,
  onUpgrade: () => {
    if (selected) {
      const res = upgradeTower(ctx, selected);
      if (!res.ok) hud.setMessage(reason(res.reason));
    }
  },
  onSell: () => {
    if (selected) {
      sellTower(ctx, selected);
      selected = null;
      hud.setMessage("Tower sold.");
    }
  },
});

game.camera.onHover = (e) => game.setHover(e.clientX, e.clientY);
ctx.onWaveCleared = () => {
  const bonus = waveClearBonus(ctx);
  ctx.gold += bonus;
  ctx.onGoldChange(ctx.gold);
  hud.setMessage(`Wave ${ctx.waveIndex} cleared! +${bonus} gold.`);
};

game.camera.onTap = (e) => {
  const grid = game.camera.pickGrid(e.clientX, e.clientY);
  if (!grid) return;
  const col = Math.floor(grid.x);
  const row = Math.floor(grid.y);

  const existing = towerAt(col, row);
  if (existing) {
    selected = existing;
    chosen = null;
    game.clearPlacement();
    game.clearHover();
    hud.select(null);
    const t = existing.get(Tower);
    game.setSelectedTile(col, row, t.range);
    hud.setMessage(`${t.defId} (tier ${t.tier}) — Upgrade or Sell.`);
    return;
  }
  selected = null;
  if (chosen) {
  const res = placeTower(ctx, col, row, chosen);
    if (!res.ok) hud.setMessage(reason(res.reason));
  } else {
    game.clearPlacement();
    hud.setMessage("Choose a tower from the build bar, then tap.");
  }
};

// Game over: stop the sim, rebuild a fresh run, and resume.
function restart() {
  stopSim();
  resetWorld();
  ctx = buildContext(MAP_ID, { gold: 200, lives: 20 });
  setContext(ctx);
  game.clearPlacement();
  game.clearSelected();
  game.clearHover();
  startSim(ctx, () => game.renderFrame());
}

startSim(ctx, () => game.renderFrame());

// Keep the HUD refreshed each frame (throttled updates are Milestone 2).
const tick = () => {
  hud.update({ ...ctx, gameOver: ctx.lives <= 0 });
  requestAnimationFrame(tick);
};
tick();

// Expose for debugging in the console.
(window as any).tdg = { ctx, game, startWave, getContext };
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
