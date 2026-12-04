// Minimal DOM HUD overlay. Milestone 2 swaps this for Preact + Zustand.
// Shows run stats, a build bar, speed toggle, and the "next wave" button.
import { TOWER_DEFS } from "../data/types.ts";

export interface HUDHandlers {
  onStartWave: () => void;
  onChoose: (defId: string) => void;
  onPlace: (defId: string, col: number, row: number) => void;
  onSpeed: (s: 1 | 2 | 3) => void;
  onUpgrade: () => void;
  onSell: () => void;
  onRestart: () => void;
}

export class HUD {
  private root: HTMLElement;
  private goldEl: HTMLElement;
  private livesEl: HTMLElement;
  private waveEl: HTMLElement;
  private statusEl: HTMLElement;
  private chosenId: string | null = null;
  private restartEl: HTMLElement;

  constructor(private handlers: HUDHandlers) {
    this.root = document.createElement("div");
    this.root.id = "hud-root";
    this.root.innerHTML = `
      <div id="stats">
        <span id="gold">Gold: 0</span>
        <span id="lives">Lives: 0</span>
        <span id="wave">Wave: 0</span>
      </div>
      <div id="status"></div>
      <div id="buildbar"></div>
    <div id="speedcontrols"></div>
      <button id="nextwave">Next Wave</button>
      <button id="restart">Restart</button>
    `;
    document.getElementById("hud")!.appendChild(this.root);
    this.goldEl = this.root.querySelector<HTMLElement>("#gold")!;
    this.livesEl = this.root.querySelector<HTMLElement>("#lives")!;
    this.waveEl = this.root.querySelector<HTMLElement>("#wave")!;
    this.statusEl = this.root.querySelector<HTMLElement>("#status")!;
    this.restartEl = this.root.querySelector<HTMLElement>("#restart")!;
    this.restartEl.addEventListener("click", () => this.handlers.onRestart());

    this.renderBuildBar();
    this.renderSpeedControls();
    this.root.querySelector<HTMLElement>("#nextwave")!.addEventListener("click", () => this.handlers.onStartWave());
  }

  update(ctx: {
    gold: number;
    lives: number;
    waveIndex: number;
    betweenWaves: boolean;
    gameOver: boolean;
  }) {
    this.goldEl.textContent = `Gold: ${ctx.gold}`;
    this.livesEl.textContent = `Lives: ${ctx.lives}`;
    this.waveEl.textContent = `Wave: ${ctx.waveIndex}`;
    const nextWave = this.root.querySelector<HTMLElement>("#nextwave")!;
    nextWave.style.display = ctx.betweenWaves && !ctx.gameOver ? "" : "none";
    this.restartEl.style.display = ctx.gameOver ? "" : "none";
  }

  setMessage(msg: string) {
    this.statusEl.textContent = msg;
  }

  select(defId: string | null) {
    this.chosenId = defId;
    this.renderBuildBar();
  }

  private renderBuildBar() {
    const bar = this.root.querySelector<HTMLElement>("#buildbar")!;
    bar.innerHTML = "";
    for (const def of Object.values(TOWER_DEFS)) {
      const btn = document.createElement("button");
      btn.className = "tower-btn";
      if (this.chosenId === def.id) btn.classList.add("selected");
      btn.textContent = `${def.displayName} (${def.cost})`;
      btn.addEventListener("click", () => this.handlers.onChoose(def.id));
      bar.appendChild(btn);
    }
  }

  private renderSpeedControls() {
    const box = this.root.querySelector<HTMLElement>("#speedcontrols")!;
    box.innerHTML = "Speed: ";
    for (const s of [1, 2, 3] as const) {
      const btn = document.createElement("button");
      btn.textContent = `${s}x`;
      btn.dataset.speed = String(s);
      btn.addEventListener("click", () => this.handlers.onSpeed(s));
      box.appendChild(btn);
    }
  }
}
