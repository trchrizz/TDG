// Zustand store for the HUD overlay (Milestone 2 — replaces the vanilla DOM HUD).
//
// The sim/render layers only ever mutate this store through its actions; the
// Preact HUD subscribes to the slices it renders and re-renders only when they
// change. We use zustand/vanilla (createStore) instead of the default entry so
// there is no dependency on "react" — Preact's useSyncExternalStore hook drives
// the subscription instead.

import { createStore } from "zustand/vanilla";

export type Speed = 1 | 2 | 3;

export interface HUDHandlers {
  onStartWave: () => void;
  onChoose: (defId: string) => void;
  onSpeed: (s: Speed) => void;
  onUpgrade: () => void;
  onSell: () => void;
  onUpgradeHover: (hovering: boolean) => void;
  onRestart: () => void;
}

export interface SelectedTower {
  defId: string;
  tier: number;
  range: number;
  // Next upgrade cost / resulting range (null when at max tier).
  nextCost: number | null;
  nextRange: number | null;
  // Sell refund under the current between-waves window.
  refund: number;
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
  chosen: string | null;
  selected: SelectedTower | null;
  message: string;
  // Handlers wired in by the run layer (main.ts).
  handlers: HUDHandlers;
  bindHandlers: (h: HUDHandlers) => void;
  // Mutators.
  setStats: (g: number, l: number, w: number, between: boolean, over: boolean) => void;
  setSpeed: (s: Speed) => void;
  setChosen: (id: string | null) => void;
  setSelected: (s: SelectedTower | null) => void;
  setMessage: (m: string) => void;
  // Actions that both update the store and forward to the sim.
  startWave: () => void;
  choose: (id: string) => void;
  upgrade: () => void;
  sell: () => void;
  restart: () => void;
}

const noopHandlers: HUDHandlers = {
  onStartWave: () => {},
  onChoose: () => {},
  onSpeed: () => {},
  onUpgrade: () => {},
  onSell: () => {},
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
  chosen: null,
  selected: null,
  message: "",
  handlers: noopHandlers,

  bindHandlers: (h) => set({ handlers: h }),

  setStats: (g, l, w, between, over) =>
    set({ gold: g, lives: l, waveIndex: w, betweenWaves: between, gameOver: over }),
  setSpeed: (s) => set({ speed: s }),
  setChosen: (id) => set({ chosen: id }),
  setSelected: (s) => set({ selected: s }),
  setMessage: (m) => set({ message: m }),

  startWave: () => get().handlers.onStartWave(),
  choose: (id) => {
    set({ chosen: id });
    get().handlers.onChoose(id);
  },
  upgrade: () => get().handlers.onUpgrade(),
  sell: () => get().handlers.onSell(),
  restart: () => get().handlers.onRestart(),
}));
