// Enemy pathing: walk along the precomputed waypoint spline.
import { world, Position, Velocity, Enemy, Movable, Health } from "../world.ts";
import { getContext } from "../ctxRef.ts";

world.defineSystem(
  (entities) => {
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
      let dx = tx - pos.x;
      let dy = ty - pos.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 0.06) {
        en.waypointIndex++;
        if (en.waypointIndex > last) {
          // Reached the base.
          ctx.lives = Math.max(0, ctx.lives - en.damage);
          ctx.onEnemyReachesEnd();
          e.get(Health).current = 0; // despawn system handles removal
        }
      } else {
        vel.dx = (dx / dist) * en.speed;
        vel.dy = (dy / dist) * en.speed;
      }
    }
  },
  { with: [Position, Velocity, Enemy, Movable] }
);
