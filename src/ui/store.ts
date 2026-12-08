// Zustand store for the HUD overlay.
import { createStore } from "zustand/vanilla";
import type { TargetingMode } from "../data/types.ts";

export type Speed = 1 | 2 | 3;
// Re-export so existing consumers can keep importing TargetingMode from the store.
export type { TargetingMode };

export interface HUDHandlers {
  onStartWave: () => void;
  onSelectBuildTower: (defId: string) => void;
  onConfirmBuild: () => void;
  onCloseFloat: () => void;
  onSpeed: (s: Speed) => void;
  onUpgrade: () => void;
  onSell: () => void;
  onCycleTarget: () => void;
  onUpgradeHover: (hovering: boolean) => void;
  onRestart: () => void;
}

export interface SelectedTower {
  defId: string;
  tier: number;
  targeting: TargetingMode;
  range: number;
  damage: number;
  nextCost: number | null;
  nextRange: number | null;
  nextDamage: number | null;
  refund: number;
}

export interface BuildMenuState {
  col: number;
  row: number;
  previewDefId: string;
}

export interface UIState {
  // Run stats.
  gold: number;
  lives: number;
  waveIndex: number;
  betweenWaves: boolean;
  gameOver: boolean;
  // UI state.
  speed: Speed;
  buildMenu: BuildMenuState | null;
  selected: SelectedTower | null;
  message: string;
  // Handlers wired in by the run layer (main.tsx).
  handlers: HUDHandlers;
  bindHandlers: (h: HUDHandlers) => void;
  // Mutators.
  setStats: (g: number, l: number, w: number, between: boolean, over: boolean) => void;
  setSpeed: (s: Speed) => void;
  setBuildMenu: (b: BuildMenuState | null) => void;
  setSelected: (s: SelectedTower | null) => void;
  setMessage: (m: string) => void;
  // Actions.
  startWave: () => void;
  selectBuildTower: (defId: string) => void;
  confirmBuild: () => void;
  closeFloat: () => void;
  upgrade: () => void;
  cycleTarget: () => void;
  sell: () => void;
  restart: () => void;
}

// Auto-clear timer for transient toast messages.
let msgTimer: ReturnType<typeof setTimeout> | null = null;

const noopHandlers: HUDHandlers = {
  onStartWave: () => {},
  onSelectBuildTower: () => {},
  onConfirmBuild: () => {},
  onCloseFloat: () => {},
  onSpeed: () => {},
  onUpgrade: () => {},
  onSell: () => {},
  onCycleTarget: () => {},
  onUpgradeHover: () => {},
  onRestart: () => {},
};

export const useUI = createStore<UIState>((set, get) => ({
  gold: 200,
  lives: 20,
  waveIndex: 0,
  betweenWaves: true,
  gameOver: false,
  speed: 1,
  buildMenu: null,
  selected: null,
  message: "",
  handlers: noopHandlers,

  bindHandlers: (h) => set({ handlers: h }),

  setStats: (g, l, w, between, over) =>
    set({ gold: g, lives: l, waveIndex: w, betweenWaves: between, gameOver: over }),
  setSpeed: (s) => {
    set({ speed: s });
    get().handlers.onSpeed(s);
  },
  setBuildMenu: (b) => set({ buildMenu: b }),
  setSelected: (s) => set({ selected: s }),
  setMessage: (m) => {
    if (msgTimer) clearTimeout(msgTimer);
    set({ message: m });
    // Auto-fade transient toasts (e.g. "Cannot build there.") after 1.6s.
    if (m) {
      msgTimer = setTimeout(() => {
        msgTimer = null;
        set({ message: "" });
      }, 1600);
    }
  },

  startWave: () => get().handlers.onStartWave(),
  selectBuildTower: (defId) => get().handlers.onSelectBuildTower(defId),
  confirmBuild: () => get().handlers.onConfirmBuild(),
  closeFloat: () => get().handlers.onCloseFloat(),
  upgrade: () => get().handlers.onUpgrade(),
  sell: () => get().handlers.onSell(),
  cycleTarget: () => get().handlers.onCycleTarget(),
  restart: () => get().handlers.onRestart(),
}));