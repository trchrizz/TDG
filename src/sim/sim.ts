// Sim bundle factory (Phase 3.2): one call = one fully independent
// simulation (world + components + all systems registered). main.tsx creates
// the single runtime sim here and injects it into the runner, the render
// layer, and the build/snapshot helpers.
import { createWorld, type ECSWorld } from "./ecs.ts";
import { defineComponents, defineEarlyTickSystems, type SimComponents } from "./world.ts";
import { registerAllSystems } from "./systems/index.ts";
import { createBlockerRegistry, type BlockerRegistry } from "./blockers.ts";

export interface Sim {
  world: ECSWorld;
  comps: SimComponents;
  // Blocker-Registry pro Sim-Instanz (rev8): tileIdx → buildingEntityId.
  // Wird von garrisonSystem bei Generation-Wechsel geleert; sonst nur bei
  // placeBuilding gesetzt und bei sellBuilding gelöscht.
  blockers: BlockerRegistry;
}

export function createSim(): Sim {
  const world = createWorld();
  const comps = defineComponents(world);
  defineEarlyTickSystems(world, comps);
  const blockers = createBlockerRegistry();
  registerAllSystems(world, comps, blockers);
  return { world, comps, blockers };
}