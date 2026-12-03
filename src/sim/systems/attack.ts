// Tower combat: fire projectiles / beams at the acquired target when ready.
import { world, Position, Velocity, Tower, Projectile, Enemy, Health, Status } from "../world.ts";
import { getContext } from "../ctxRef.ts";

world.defineSystem(
  (entities) => {
    const ctx = getContext();
    for (const tower of entities) {
      const t = tower.get(Tower);
      if (t.cooldownTimer > 0 || t.targetId == null) continue;
      const target = world.getEntity(t.targetId);
      if (!target || !target.has(Enemy)) {
        t.cooldownTimer = t.cooldown;
        t.targetId = null;
        continue;
      }
      const tpos = tower.get(Position);
      const epos = target.get(Position);
      let dx = epos.x - tpos.x;
      let dy = epos.y - tpos.y;
      const dist = Math.hypot(dx, dy) || 1;
      dx /= dist;
      dy /= dist;

      // Recoil juice.
      t.recoil = 1;

      if (t.kind === "beam") {
        // Instant hit.
        applyHit(target, t.damage, t.status, ctx);
        t.cooldownTimer = t.cooldown;
        continue;
      }

      // Spawn a projectile for projectile / aoe payloads.
      const id = ctx.nextId++;
      const p = world.createEntity();
      p.add(Position, { x: tpos.x, y: tpos.y });
      p.add(Velocity, { dx: dx * t.projectileSpeed, dy: dy * t.projectileSpeed });
      p.add(Projectile, {
        targetId: t.targetId,
        speed: t.projectileSpeed,
        damage: t.damage,
        radius: t.splashRadius,
        kind: t.kind,
        status: t.status,
      });
      p.add(Movable, null);
      t.cooldownTimer = t.cooldown;
    }
  },
  { with: [Tower, Movable] }
);

function applyHit(target: any, damage: number, status: any, ctx: ReturnType<typeof getContext>) {
  if (!target || !target.has(Health)) return;
  const hp = target.get(Health);
  hp.current -= damage;
  if (status) {
    const resistance = target.has(Enemy) ? target.get(Enemy).statusResistance : 0;
    const effectiveFactor = Math.max(0, status.factor * (1 - resistance));
    target.add(Status, {
      kind: status.kind,
      factor: effectiveFactor,
      damagePerSecond: status.kind === "burn" ? status.damagePerSecond : 0,
      remaining: status.duration,
    });
  }
}
