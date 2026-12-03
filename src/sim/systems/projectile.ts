// Projectile flight and impact: home toward the target, then deal damage.
// AOE payloads splash damage to all enemies near the impact point.
import { world, Position, Velocity, Projectile, Enemy, Health, Status, Movable } from "../world.ts";

world.defineSystem(
  (entities) => {
    for (const p of entities) {
      const proj = p.get(Projectile);
      const pos = p.get(Position);
      const target = proj.targetId != null ? world.getEntity(proj.targetId) : null;
      let dx = 0;
      let dy = 0;
      const hit = target != null && target.has(Enemy);

      if (hit) {
        const epos = target!.get(Position);
        dx = epos.x - pos.x;
        dy = epos.y - pos.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 0.4) {
          resolveImpact(proj, epos);
          p.delete();
          continue;
        }
        dx /= dist;
        dy /= dist;
      } else {
        if (target == null) {
          p.delete();
          continue;
        }
        const epos = target.get(Position);
        dx = epos.x - pos.x;
        dy = epos.y - pos.y;
        const d = Math.hypot(dx, dy) || 1;
        dx /= d;
        dy /= d;
      }
      const vel = p.get(Velocity);
      vel.dx = dx * proj.speed;
      vel.dy = dy * proj.speed;
    }
  },
  { with: [Position, Velocity, Projectile, Movable] }
);

function resolveImpact(proj: any, impact: { x: number; y: number }) {
  if (proj.kind === "aoe" && proj.splashRadius > 0) {
    // Splash: damage every enemy within the radius.
    const r = proj.splashRadius;
    const r2 = r * r;
    for (const e of world.query(Enemy, Health, Movable)) {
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
    if (target && target.has(Health)) {
      target.get(Health).current -= proj.damage;
      applyStatus(target, proj.status);
    }
  }
}

function applyStatus(e: any, status: any) {
  if (!status) return;
  const resistance = e.has(Enemy) ? e.get(Enemy).statusResistance : 0;
  e.add(Status, {
    kind: status.kind,
    factor: Math.max(0, status.factor * (1 - resistance)),
    damagePerSecond: status.kind === "burn" ? status.damagePerSecond : 0,
    remaining: status.duration,
  });
}
