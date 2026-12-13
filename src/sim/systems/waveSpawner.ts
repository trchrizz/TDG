// Wave spawning: emit enemies on schedule and detect wave completion.
import type { ECSWorld } from "../ecs.ts";
import type { SimComponents } from "../world.ts";
import type { GameContext } from "../context.ts";
import { ENEMY_DEFS, HitElement, mapRoutes, type EnemyDef, type RouteName } from "../../data/types.ts";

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
              spawnEnemy(ctx, group.defId, group.route);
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

  // Roll this enemy's route from its chanceShort/chanceMid/chanceLong odds.
  // The chances are normalized (they need not sum to 1); all-zero falls back
  // to mid. Uses the run's seeded rng, so it replays identically from a
  // saved rngState.
  function rollRoute(ctx: GameContext, def: EnemyDef): RouteName {
    const total = def.chanceShort + def.chanceMid + def.chanceLong;
    if (total <= 0) return "mid";
    let roll = ctx.rng.next() * total;
    if ((roll -= def.chanceShort) < 0) return "short";
    if ((roll -= def.chanceMid) < 0) return "mid";
    return "long";
  }

  function spawnEnemy(ctx: GameContext, defId: string, route?: RouteName) {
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

    // Wave groups may pin a route; otherwise each enemy rolls its own
    // per-def route chances.
    const resolvedRoute: RouteName = route ?? rollRoute(ctx, def);
    const wps = mapRoutes(ctx.map)[resolvedRoute];
    const startWp = wps[0];
    const e = world.createEntity();
    e.add(Position, { x: ctx.tileCenterX[startWp], y: ctx.tileCenterY[startWp] });
    e.add(Velocity, { dx: 0, dy: 0 });
    e.add(Health, {
      current: Math.round(def.health * hpMult),
      max: Math.round(def.health * hpMult),
    });
    e.add(Enemy, {
      defId: def.id,
      route: resolvedRoute,
      waypointIndex: 0,
      reward,
      damage: def.damage,
      statusResistance: Math.min(0.85, (def.statusResistance ?? 0) + Math.max(0, w - 8) * 0.015),
      speed: def.speed * speedMult * 0.5, // global -50% enemy walk speed
      // Blocker-Bind-State: leerer Bind, Melee-Tick bereit (s. blockers.ts /
      // systems/buildings.ts).
      engagedNpcId: null,
      meleeTimer: 0,
      meleeSeq: 0,
      hitSeq: 0,
      hitElement: HitElement.PHYSICAL,
      hitCrit: 0,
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