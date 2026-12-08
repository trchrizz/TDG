// Projectile flight and impact: home toward the target, then deal damage.
// AOE payloads splash damage to all enemies near the impact point.
import type { ECSWorld } from "../ecs.ts";
import type { SimComponents } from "../world.ts";

export function registerProjectile(world: ECSWorld, c: SimComponents) {
  const { Position, Velocity, Projectile, Enemy, Health, Status, Movable, Dead } = c;

  world.defineSystem(
    (entities, { dt }) => {
      for (const p of entities) {
        const proj = p.get(Projectile);
        const pos = p.get(Position);
        const target = proj.targetId != null ? world.getEntity(proj.targetId) : null;

        if (target && target.has(Enemy) && target.has(Position) && !target.has(Dead)) {
          const epos = target.get(Position);
          proj.targetX = epos.x;
          proj.targetY = epos.y;
        }

        if (proj.targetX == null || proj.targetY == null) {
          p.delete();
          continue;
        }

        const dx = proj.targetX - pos.x;
        const dy = proj.targetY - pos.y;
        const dist = Math.hypot(dx, dy);
        const hitRadius = Math.max(0.4, proj.speed * dt);

        if (dist <= hitRadius) {
          resolveImpact(proj, { x: proj.targetX, y: proj.targetY });
          p.delete();
          continue;
        }

        const vel = p.get(Velocity);
        vel.dx = (dx / dist) * proj.speed;
        vel.dy = (dy / dist) * proj.speed;
      }
    },
    { with: [Position, Velocity, Projectile, Movable] }
  );

  function resolveImpact(proj: any, impact: { x: number; y: number }) {
    if (proj.kind === "aoe" && proj.radius > 0) {
      // Splash: damage every enemy within the radius.
      const r2 = proj.radius * proj.radius;
      for (const e of world.query(Enemy, Health, Movable)) {
        if (e.has(Dead)) continue;
        const epos = e.get(Position);
        const dx = epos.x - impact.x;
        const dy = epos.y - impact.y;
        if (dx * dx + dy * dy <= r2) {
          e.get(Health).current -= proj.damage;
          applyStatus(e, proj.status);
        }
      }
    } else {
      const target = proj.targetId != null ? world.getEntity(proj.targetId) : null;
      if (target && target.has(Health) && !target.has(Dead)) {
        target.get(Health).current -= proj.damage;
        applyStatus(target, proj.status);
      }
    }
  }

  function applyStatus(e: any, status: any) {
    if (!status) return;
    const resistance = e.has(Enemy) ? e.get(Enemy).statusResistance : 0;
    const factor = Math.max(0, status.factor * (1 - resistance));
    const dps = status.kind === "burn" ? status.damagePerSecond : 0;

    if (e.has(Status)) {
      const cur = e.get(Status);
      if (cur.remaining > 0 && cur.kind === status.kind) {
        cur.factor = Math.max(cur.factor, factor);
        cur.damagePerSecond = Math.max(cur.damagePerSecond, dps);
        cur.remaining = Math.max(cur.remaining, status.duration);
        return;
      }
    }

    e.add(Status, {
      kind: status.kind,
      factor,
      damagePerSecond: dps,
      remaining: status.duration,
    });
  }
}