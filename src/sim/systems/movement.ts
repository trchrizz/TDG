import type { ECSWorld } from "../ecs.ts";
import type { SimComponents } from "../world.ts";
import type { BlockerRegistry } from "../blockers.ts";
import { firstFreeGuard, probeAheadTile } from "../blockers.ts";
import { mapRoutes, type RouteName } from "../../data/types.ts";

export function registerMovement(world: ECSWorld, c: SimComponents, blockers: BlockerRegistry) {
  const { Position, Velocity, Enemy, Movable, Slow, Freeze, Dead } = c;

  world.defineSystem(
    (entities, { dt, ctx }) => {
      const routes = mapRoutes(ctx.map);

      for (const e of entities) {
        const pos = e.get(Position);
        const vel = e.get(Velocity);
        const en = e.get(Enemy);
        const wps = routes[en.route as RouteName] ?? routes.mid;
        const last = wps.length - 1;

        // --- FROZEN (FrostPlan v2 Step 6): Harstop ganz oben — vor dem
        // engagedNpcId-Branch und dem Blocker-Probe. Gleiche Branch-Form wie
        // der Engage-Branch: kein Wegschritt, kein Blocker-Probe; ein
        // bestehender engagedNpcId bleibt erhalten (Meelee setzt nach Thaw
        // automatisch wieder ein). Der Walk-Cycle stoppt im Render automatisch,
        // weil sich die Position nicht mehr ändert.
        const fz = e.has(Freeze) ? e.get(Freeze) : null;
        if (fz && fz.frozenFor > 0) {
          vel.dx = 0;
          vel.dy = 0;
          continue;
        }

        // --- Blocker-Stop (rev8, 2.4) ---
        // 1) Gebundener Feind: steht und schaut seinen Wächter an.
        if (en.engagedNpcId != null) {
          const boundNpc = world.getEntity(en.engagedNpcId);
          if (boundNpc != null && !boundNpc.has(Dead)) {
            vel.dx = 0;
            vel.dy = 0;
            continue;
          }
          // Wächter tot → Bind lösen, danach normal weiterlaufen.
          en.engagedNpcId = null;
        } else {
          // 2) Ungebunden: VORAUSLIEGENDER Wegtile (nicht nur der
          // waypointIndex-Tile — sonst würden Guards auf geraden
          // Straßenstücken ignoriert). probeAheadTile ist derselbe
          // Pure-Helper wie in blockerCombatSystem.
          const wpIdx = wps[Math.min(en.waypointIndex, last)];
          const probeIdx = probeAheadTile(
            ctx.map,
            pos,
            wpIdx,
            ctx.tileCenterX,
            ctx.tileCenterY
          );
          if (probeIdx >= 0) {
            const buildingId = blockers.get(probeIdx);
            if (buildingId != null) {
              const building = world.getEntity(buildingId);
              const guard =
                building != null && !building.has(Dead)
                  ? firstFreeGuard(building, world, c)
                  : null;
              if (guard != null) {
                // Freier Wächter wartet auf diesem Tile → stoppen, bevor der
                // Feind das Tile betritt.
                vel.dx = 0;
                vel.dy = 0;
                continue;
              }
            }
          }
        }

        let speed = en.speed;
        if (e.has(Slow)) {
          const s = e.get(Slow);
          if (s.remaining > 0) {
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