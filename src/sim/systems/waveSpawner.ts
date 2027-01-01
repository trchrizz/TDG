// Wave spawning: emit enemies on schedule and detect wave completion.
import type { ECSWorld } from "../ecs.ts";
import type { SimComponents } from "../world.ts";
import { MILESTONE_EVERY, type GameContext } from "../context.ts";
import { ENEMY_DEFS, HitElement, mapRoutes, type EnemyDef, type RouteName } from "../../data/types.ts";
import {
  enemyWaveHpMult,
  enemyWaveSpeedMult,
  enemyWaveReward,
  enemyWaveStatusRes,
  enemyWaveDefense,
} from "../../data/scaling.ts";
import { rollAffix } from "../../data/elements.ts";

export function registerWaveSpawner(world: ECSWorld, c: SimComponents) {
  const { Position, Velocity, Enemy, Health, Movable, Dead } = c;

  world.defineSystem(
    (_entities, { dt, ctx }) => {
      if (ctx.waveActive) {
        let allSpawned = true;
        // Stable spawn index (group offset + index in group), independent of timing.
        let offset = 0;
        for (const group of ctx.waveGroups) {
          if (group.spawned < group.count) {
            group.timer += dt;
            while (group.timer >= group.spacing && group.spawned < group.count) {
              group.timer -= group.spacing;
              spawnEnemy(ctx, group.defId, offset + group.spawned, group.route);
              group.spawned++;
            }
            if (group.spawned < group.count) allSpawned = false;
          }
          offset += group.count;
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

  function spawnEnemy(ctx: GameContext, defId: string, spawnIndex: number, route?: RouteName) {
    const def = ENEMY_DEFS[defId];
    if (!def) return;
    const w = Math.max(1, ctx.waveIndex);

    // All ramps live in data/scaling.ts (single source of truth shared with
    // the DEV stats panel): gentle linear ramp early, super-linear pressure
    // only past wave 6 — before that players haven't built their upgraded core.
    // Bosses and enemies with their own element are never converted.
    const affix =
      def.id === "boss" || (def.element ?? "physical") !== "physical"
        ? undefined
        : rollAffix(ctx.element, ctx.seed, ctx.worldId, w, spawnIndex);
    const hpMult = enemyWaveHpMult(w) * (affix?.hpMul ?? 1);
    const speedMult = enemyWaveSpeedMult(w) * (affix?.speedMul ?? 1);
    const reward = enemyWaveReward(def.reward, w);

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
      statusResistance: enemyWaveStatusRes(def.statusResistance, w),
      // Flat armor, wave-scaled (data/scaling.ts — gentle +5%/w ramp).
      defense: enemyWaveDefense(def.defense, w),
      // Static freeze immunity (FrostPlan v2) — no wave scaling.
      immuneChance: def.immuneChance,
      // Damage element (beforeScaling Step 3): target side of ELEMENT_MATRIX;
      // copied from the def, default "physical" (grunt/runner/tank/boss).
      element: affix?.element ?? def.element ?? "physical",
      // Hard per-status immunities (beforeScaling Step 3) — passthrough of
      // EnemyDef.statusImmunities; undefined for all current defs.
      statusImmunities: def.statusImmunities,
      // speedMult already includes the global -50% walk-speed debuff.
      speed: def.speed * speedMult,
      // Blocker-Bind-State: leerer Bind, Melee-Tick bereit (s. blockers.ts /
      // systems/buildings.ts).
      engagedNpcId: null,
      meleeTimer: 0,
      meleeSeq: 0,
      hitSeq: 0,
      hitElement: HitElement.PHYSICAL,
      hitCrit: 0,
      // Neutral until the first applyHit writes the matchup (Step 4).
      hitEffectiveness: 0,
    });
    e.add(Movable, null);
  }

  function endWave(ctx: GameContext) {
    ctx.waveActive = false;
    ctx.betweenWaves = true;
    ctx.waveGroups = [];
    ctx.onWaveCleared();
    // Stage 2: the final wave is cleared -> the run is won. The sim pauses (runner.ts); the render
    // layer plays kill-cam -> cave collapse -> beacon celebration.
    if (ctx.waveIndex >= ctx.victoryWave) {
      ctx.victory = true;
      ctx.onVictory();
      return;
    }
    // Stage 1: every MILESTONE_EVERY-th wave is a celebration; the run goes on.
    if (ctx.waveIndex % MILESTONE_EVERY === 0) {
      ctx.milestoneWave = ctx.waveIndex;
      ctx.milestoneSeq++;
    }
  }
}