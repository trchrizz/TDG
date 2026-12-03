import { world, Position, Velocity, Enemy, Movable, Status, Dead } from "../world.ts";
import { getContext } from "../ctxRef.ts";

world.defineSystem(
  (entities, { dt }) => {
    const ctx = getContext();
    const wps = ctx.map.waypoints;
    const last = wps.length - 1;
    for (const e of entities) {
      const pos = e.get(Position);
      const vel = e.get(Velocity);
      const en = e.get(Enemy);
      const wpIdx = wps[en.waypointIndex];
      const tx = ctx.tileCenterX[wpIdx];
      const ty = ctx.tileCenterY[wpIdx];
      const dx = tx - pos.x;
      const dy = ty - pos.y;
      const dist = Math.hypot(dx, dy);

      let speed = en.speed;
      if (e.has(Status)) {
        const s = e.get(Status);
        if (s.kind === "slow") speed *= Math.max(0.1, 1 - s.factor);
      }

      const step = speed * dt;
      if (dist <= Math.max(0.06, step)) {
        pos.x = tx;
        pos.y = ty;
        vel.dx = 0;
        vel.dy = 0;
        en.waypointIndex++;
        if (en.waypointIndex > last) {
          ctx.lives = Math.max(0, ctx.lives - en.damage);
          ctx.onEnemyReachesEnd();
          e.add(Dead, null);
        }
      } else {
        vel.dx = (dx / dist) * speed;
        vel.dy = (dy / dist) * speed;
      }
    }
  },
  { with: [Position, Velocity, Enemy, Movable], without: [Dead] }
);