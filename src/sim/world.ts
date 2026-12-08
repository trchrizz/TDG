// Sim world factory (Phase 3.2). No module-level singletons: createSim()
// (sim/sim.ts) builds a fresh ECSWorld, its component definitions, and
// registers every system against them. Multiple independent sims can now run
// side by side (headless AI, tests, thumbnails).
import { ECSWorld, type ComponentDef } from "./ecs.ts";
import { TOWER_DEFS } from "../data/types.ts";

export function towerStats(defId: string, tier: number) {
  const def = TOWER_DEFS[defId];
  if (!def) throw new Error(`Unknown tower def: ${defId}`);
  let range = def.range;
  let cooldown = def.cooldown;
  let damage = def.payload.damage;
  for (let i = 0; i < tier; i++) {
    const up = def.upgradeTiers?.[i];
    if (!up) break;
    range *= up.rangeMultiplier;
    cooldown *= up.cooldownMultiplier;
    damage *= up.damageMultiplier;
  }
  const payload = def.payload;
  return {
    range,
    cooldown,
    damage,
    kind: payload.type,
    projectileSpeed: payload.speed ?? 0,
    splashRadius: payload.radius ?? 0,
    status: payload.status
      ? payload.status.type === "burn"
        ? {
            kind: "burn" as const,
            factor: 0,
            damagePerSecond: payload.status.damagePerSecond,
            duration: payload.status.duration,
          }
        : {
            kind: "slow" as const,
            factor: payload.status.factor,
            damagePerSecond: 0,
            duration: payload.status.duration,
          }
      : undefined,
  };
}

// Component definitions live on the world instance — every sim owns its own.
// (ECS ComponentDef is untyped on the data payload, same as pre-refactor.)
export interface SimComponents {
  Position: ComponentDef;
  Velocity: ComponentDef;
  Health: ComponentDef;
  Enemy: ComponentDef;
  Status: ComponentDef;
  Tower: ComponentDef;
  Projectile: ComponentDef;
  Movable: ComponentDef;
  Dead: ComponentDef;
  SpawnPoint: ComponentDef;
}

export function defineComponents(world: ECSWorld): SimComponents {
  return {
    Position: world.defineComponent<{ x: number; y: number }>("Position"),
    Velocity: world.defineComponent<{ dx: number; dy: number }>("Velocity"),
    Health: world.defineComponent<{ current: number; max: number }>("Health"),
    Enemy: world.defineComponent<{
      defId: string;
      // Index into mapPaths(ctx.map) — which route this enemy walks.
      pathIndex: number;
      waypointIndex: number;
      reward: number;
      damage: number;
      statusResistance: number;
      speed: number;
    }>("Enemy"),
    Status: world.defineComponent<{
      kind: "slow" | "burn";
      factor: number;
      damagePerSecond: number;
      remaining: number;
    }>("Status"),
    Tower: world.defineComponent<{
      defId: string;
      tier: number;
      cooldownTimer: number;
      targetId: number | null;
      recoil: number;
      range: number;
      cooldown: number;
      damage: number;
      kind: "projectile" | "beam" | "aoe";
      projectileSpeed: number;
      splashRadius: number;
      status?: { kind: "slow" | "burn"; factor: number; damagePerSecond: number; duration: number };
      targeting: "first" | "strongest" | "closest" | "last";
    }>("Tower"),
    Projectile: world.defineComponent<{
      targetId: number | null;
      targetX?: number;
      targetY?: number;
      speed: number;
      damage: number;
      radius: number;
      kind: "projectile" | "beam" | "aoe";
      visual: string;
      tracer: boolean;
      status?: { kind: "slow" | "burn"; factor: number; damagePerSecond: number; duration: number };
    }>("Projectile"),
    Movable: world.defineComponent<null>("Movable"),
    Dead: world.defineComponent<null>("Dead"),
    SpawnPoint: world.defineComponent<{ mapId: string }>("SpawnPoint"),
  };
}

// --- Early-Tick Systems ---------------------------------------------------
// Registered per world (were module-level singleton registrations before).

export function defineEarlyTickSystems(world: ECSWorld, c: SimComponents) {
  const { Position, Velocity, Tower, Health, Status, Dead } = c;

  // Advance every movable entity along its velocity vector.
  world.defineSystem(
    (entities, { dt }) => {
      for (const e of entities) {
        const pos = e.get(Position);
        const vel = e.get(Velocity);
        pos.x += vel.dx * dt;
        pos.y += vel.dy * dt;
      }
    },
    { with: [Position, Velocity] }
  );

  // Tick down cooldowns on towers.
  world.defineSystem(
    (entities, { dt }) => {
      for (const e of entities) {
        const t = e.get(Tower);
        if (t.cooldownTimer > 0) t.cooldownTimer = Math.max(0, t.cooldownTimer - dt);
        // Decay firing recoil so the render layer can squash the turret on shot.
        if (t.recoil > 0) t.recoil = Math.max(0, t.recoil - dt * 6);
      }
    },
    { with: [Tower] }
  );

  // Tick status effects on enemies.
  world.defineSystem(
    (entities, { dt }) => {
      for (const e of entities) {
        const s = e.get(Status);
        s.remaining -= dt;
        if (s.kind === "burn" && s.damagePerSecond > 0) {
          e.get(Health).current -= s.damagePerSecond * dt;
        }
        if (s.remaining <= 0) e.delete(Status);
      }
    },
    { with: [Status, Health], without: [Dead] }
  );
}