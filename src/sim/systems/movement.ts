import type { ECSWorld } from "../ecs.ts";
import type { SimComponents } from "../world.ts";
import { mapRoutes, type RouteName } from "../../data/types.ts";

export function registerMovement(world: ECSWorld, c: SimComponents) {
  const { Position, Velocity, Enemy, Movable, Status, Dead } = c;

  world.defineSystem(
    (entities, { dt, ctx }) => {
      const routes = mapRoutes(ctx.map);

      for (const e of entities) {
        const pos = e.get(Position);
        const vel = e.get(Velocity);
        const en = e.get(Enemy);
        const wps = routes[en.route as RouteName] ?? routes.mid;
        const last = wps.length - 1;

        let speed = en.speed;
        if (e.has(Status)) {
          const s = e.get(Status);
          if (s.kind === "slow" && s.remaining > 0) {
            speed *= Math.max(0.1, 1 - s.factor);
          }
        }

        let remaining = speed * dt;
        while (remaining > 0 && en.waypointIndex <= last) {
          const wpIdx = wps[en.waypointIndex];
          const tx = ctx.tileCenterX[wpIdx];
          const ty = ctx.tileCenterY[wpIdx];
          const dx = tx - pos.x;
          const dy = ty - pos.y;
          const dist = Math.hypot(dx, dy);

          if (dist <= Math.max(0.06, remaining)) {
            pos.x = tx;
            pos.y = ty;
            remaining -= dist;
            en.waypointIndex++;
            if (en.waypointIndex > last) {
              vel.dx = 0;
              vel.dy = 0;
              ctx.lives = Math.max(0, ctx.lives - en.damage);
              ctx.onLivesChange(ctx.lives);
              ctx.onEnemyReachesEnd();
              e.add(Dead, null);
              break;
            }
          } else {
            vel.dx = (dx / dist) * speed;
            vel.dy = (dy / dist) * speed;
            break;
          }
        }
      }
    },
    { with: [Position, Velocity, Enemy, Movable], without: [Dead] }
  );
}