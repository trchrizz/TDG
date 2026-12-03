// Module-level holder for the active game context.
//
// BeastECS systems only receive (entities, dt), so systems read the current
// context from this module-level reference. The run layer calls setContext()
// when loading a new map.

import type { GameContext } from "./context.ts";

let current: GameContext | null = null;

export function setContext(ctx: GameContext) {
  current = ctx;
}

export function getContext(): GameContext {
  if (!current) throw new Error("Sim context not set. Call setContext before stepping.");
  return current;
}
