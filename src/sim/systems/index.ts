// Registers every sim system against a world + component bundle (Phase 3.2:
// no more module-load side effects on a singleton world).
import type { ECSWorld } from "../ecs.ts";
import type { SimComponents } from "../world.ts";
import { registerMovement } from "./movement.ts";
import { registerTargeting } from "./targeting.ts";
import { registerAttack } from "./attack.ts";
import { registerProjectile } from "./projectile.ts";
import { registerWaveSpawner } from "./waveSpawner.ts";
import { registerCleanup } from "./cleanup.ts";

export function registerAllSystems(world: ECSWorld, comps: SimComponents) {
  registerMovement(world, comps);
  registerTargeting(world, comps);
  registerAttack(world, comps);
  registerProjectile(world, comps);
  registerWaveSpawner(world, comps);
  registerCleanup(world, comps);
}