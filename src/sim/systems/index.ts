// Registers every sim system against a world + component bundle (Phase 3.2:
// no more module-load side effects on a singleton world).
import type { ECSWorld } from "../ecs.ts";
import type { SimComponents } from "../world.ts";
import type { BlockerRegistry } from "../blockers.ts";
import { registerGarrison, registerNpcCombat, registerBlockerCombat } from "./buildings.ts";
import { registerWarmth } from "./warmth.ts";
import { registerMovement } from "./movement.ts";
import { registerTargeting } from "./targeting.ts";
import { registerAttack } from "./attack.ts";
import { registerProjectile } from "./projectile.ts";
import { registerFrost } from "./frost.ts";
import { registerDots } from "./dots.ts";
import { registerWaveSpawner } from "./waveSpawner.ts";
import { registerCleanup } from "./cleanup.ts";

// Reihenfolge (rev8, bestätigt; Plan v2: warmth nach npcCombat):
// garrison → npcCombat → warmth → blockerCombat → movement → targeting →
// attack → projectile → frost → dots → waveSpawner → cleanup.
// defineEarlyTickSystems
// (Position += Velocity * dt) läuft davor; gebundene Feinde haben im Bind-Tick
// noch einen dt-Schritt (x ≈ 4.46-Beispiel) — die 1.35-Break-Hysterese fängt
// das ab.
export function registerAllSystems(
  world: ECSWorld,
  comps: SimComponents,
  blockers: BlockerRegistry
) {
  registerGarrison(world, comps, blockers);
  registerNpcCombat(world, comps);
  registerWarmth(world, comps); // Plan v2 2d: Wärme-Aura (Heil + Revive)
  registerBlockerCombat(world, comps, blockers);
  registerMovement(world, comps, blockers);
  registerTargeting(world, comps);
  registerAttack(world, comps);
  registerProjectile(world, comps);
  // FrostPlan v2: freeze meter + frozen/thaw timers. Nach projectile (Treffer
  // dieses Frames tanken sofort), vor cleanup (DoT-Tote bleiben sichtbar).
  // MUST stay immediately BEFORE registerDots: frost reads the un-decremented
  // frostbite `remaining` from `Dots` and clamps its meter step with the same
  // tickDt = min(dt, remaining) that dots.ts is about to deal — so the expiry
  // frame neither over-deals damage nor loses its last slice of meter gain.
  registerFrost(world, comps);
  // StatusNormalizationPlan.md §3.4: unified burn + frostbite DoT tick (moved
  // out of world.ts' early phase; burn's first tick now lands same-frame).
  registerDots(world, comps);
  registerWaveSpawner(world, comps);
  registerCleanup(world, comps);
}