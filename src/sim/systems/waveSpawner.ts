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
  const w = Math.max(1, ctx.waveIndex);

  // Gentle linear ramp early, super-linear pressure only past wave 6 —
  // before that players haven't built their upgraded core yet.
  const hpMult = 1 + (w - 1) * 0.16 + Math.pow(Math.max(0, w - 6), 1.6) * 0.12;
  const speedMult = 1 + Math.min(0.45, (w - 1) * 0.018);
  // Taper kill bounties in larger waves to prevent runaway gold inflation.
  const reward = Math.max(1, Math.round(def.reward / (1 + (w - 1) * 0.05)));

  const startWp = ctx.map.waypoints[0];
  const e = world.createEntity();
  e.add(Position, { x: ctx.tileCenterX[startWp], y: ctx.tileCenterY[startWp] });
  e.add(Velocity, { dx: 0, dy: 0 });
  e.add(Health, {
    current: Math.round(def.health * hpMult),
    max: Math.round(def.health * hpMult),
  });
  e.add(Enemy, {
    defId: def.id,
    waypointIndex: 0,
    reward,
    damage: def.damage,
    statusResistance: Math.min(0.85, (def.statusResistance ?? 0) + Math.max(0, w - 8) * 0.015),
    speed: def.speed * speedMult * 0.5, // global -50% enemy walk speed
  });
  e.add(Movable, null);
}

function endWave(ctx: ReturnType<typeof getContext>) {
  ctx.waveActive = false;
  ctx.betweenWaves = true;
  ctx.waveGroups = [];
  ctx.onWaveCleared();
}