// Wave spawning: emit enemies on schedule and detect wave completion.
import { world, Position, Velocity, Enemy, Health, Movable, Dead } from "../world.ts";
import { getContext } from "../ctxRef.ts";
import { ENEMY_DEFS } from "../../data/types.ts";

world.defineSystem(
  (_entities, { dt }) => {
    const ctx = getContext();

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

function spawnEnemy(ctx: ReturnType<typeof getContext>, defId: string) {
  const def = ENEMY_DEFS[defId];
  if (!def) return;
  const startWp = ctx.map.waypoints[0];
  const e = world.createEntity();
  e.add(Position, { x: ctx.tileCenterX[startWp], y: ctx.tileCenterY[startWp] });
  e.add(Velocity, { dx: 0, dy: 0 });
  e.add(Health, { current: def.health, max: def.health });
  e.add(Enemy, {
    defId: def.id,
    waypointIndex: 0,
    reward: def.reward,
    damage: def.damage,
    statusResistance: def.statusResistance ?? 0,
    speed: def.speed,
  });
  e.add(Movable, null);
}

function endWave(ctx: ReturnType<typeof getContext>) {
  ctx.waveActive = false;
  ctx.betweenWaves = true;
  ctx.waveGroups = [];
  ctx.onWaveCleared();
}