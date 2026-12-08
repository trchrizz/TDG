// Wave spawning: emit enemies on schedule and detect wave completion.
import type { ECSWorld } from "../ecs.ts";
import type { SimComponents } from "../world.ts";
import type { GameContext } from "../context.ts";
import { ENEMY_DEFS, mapPaths } from "../../data/types.ts";

export function registerWaveSpawner(world: ECSWorld, c: SimComponents) {
  const { Position, Velocity, Enemy, Health, Movable, Dead } = c;

  world.defineSystem(
    (_entities, { dt, ctx }) => {
      if (ctx.waveActive) {
        let allSpawned = true;
        for (const group of ctx.waveGroups) {
          if (group.spawned < group.count) {
            group.timer += dt;
            while (group.timer >= group.spacing && group.spawned < group.count) {
              group.timer -= group.spacing;
              spawnEnemy(ctx, group.defId);
              group.spawned++;
            }
            if (group.spawned < group.count) allSpawned = false;
          }
        }
        if (allSpawned && enemiesRemaining() === 0) {
          endWave(ctx);
        }
      }
    },
    {}
  );

  function enemiesRemaining() {
    let n = 0;
    for (const e of world.query(Enemy, Movable)) {
      if (e.has(Dead)) continue;
      n++;
    }
    return n;
  }

  function spawnEnemy(ctx: GameContext, defId: string) {
    const def = ENEMY_DEFS[defId];
    if (!def) return;
    const w = Math.max(1, ctx.waveIndex);

    // Gentle linear ramp early, super-linear pressure only past wave 6 —
    // before that players haven't built their upgraded core yet.
    const hpMult = 1 + (w - 1) * 0.16 + Math.pow(Math.max(0, w - 6), 1.6) * 0.12;
    const speedMult = 1 + Math.min(0.45, (w - 1) * 0.018);
    // Reward curve: a small linear wave bump (+4%/wave) so gold income tracks the
    // HP ramp, minus a gentle taper to keep late-game gold from running away.
    // Net effect: ~+4% at wave 2, +23% at wave 10, +41% at wave 20 vs the old
    // taper-only curve — mid-game used to fall hard behind enemy hardness.
    const reward = Math.max(
      1,
      Math.round((def.reward * (1 + (w - 1) * 0.04)) / (1 + (w - 1) * 0.02))
    );

    // Pick this enemy's route with the run's seeded rng, so path choice is
    // deterministic per save (rngState resumes identically). Later tuning can
    // swap this for per-enemy weights (e.g. runners favor the short route).
    // All routes share the spawn tile today, but read it from the chosen
    // route so future maps may give each route its own entrance.
    const paths = mapPaths(ctx.map);
    const pathIndex = ctx.rng.int(paths.length);
    const startWp = paths[pathIndex][0];
    const e = world.createEntity();
    e.add(Position, { x: ctx.tileCenterX[startWp], y: ctx.tileCenterY[startWp] });
    e.add(Velocity, { dx: 0, dy: 0 });
    e.add(Health, {
      current: Math.round(def.health * hpMult),
      max: Math.round(def.health * hpMult),
    });
    e.add(Enemy, {
      defId: def.id,
      pathIndex,
      waypointIndex: 0,
      reward,
      damage: def.damage,
      statusResistance: Math.min(0.85, (def.statusResistance ?? 0) + Math.max(0, w - 8) * 0.015),
      speed: def.speed * speedMult * 0.5, // global -50% enemy walk speed
    });
    e.add(Movable, null);
  }

  function endWave(ctx: GameContext) {
    ctx.waveActive = false;
    ctx.betweenWaves = true;
    ctx.waveGroups = [];
    ctx.onWaveCleared();
  }
}