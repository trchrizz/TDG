// Tower combat: fire projectiles / beams at the acquired target when ready.
import type { ECSWorld } from "../ecs.ts";
import type { SimComponents } from "../world.ts";

/**
 * Gemeinsame Treffer-Hilfe (rev8): Health abziehen + optional Status.
 * Exportiert, damit npcCombatSystem/blockerCombatSystem dieselbe Logik
 * nutzen statt sie zu duplizieren.
 */
export function applyHit(c: SimComponents, target: any, damage: number, status: any) {
  const { Health, Enemy, Status, Dead } = c;
  if (!target || !target.has(Health) || target.has(Dead)) return;
  target.get(Health).current -= damage;
  if (!status) return;

  const resistance = target.has(Enemy) ? target.get(Enemy).statusResistance : 0;
  const factor = Math.max(0, status.factor * (1 - resistance));
  const dps = status.kind === "burn" ? status.damagePerSecond : 0;

  if (target.has(Status)) {
    const cur = target.get(Status);
    if (cur.remaining > 0 && cur.kind === status.kind) {
      cur.factor = Math.max(cur.factor, factor);
      cur.damagePerSecond = Math.max(cur.damagePerSecond, dps);
      cur.remaining = Math.max(cur.remaining, status.duration);
      return;
    }
  }

  target.add(Status, {
    kind: status.kind,
    factor,
    damagePerSecond: dps,
    remaining: status.duration,
  });
}

export function registerAttack(world: ECSWorld, c: SimComponents) {
  const { Position, Velocity, Tower, Projectile, Enemy, Movable, Dead } = c;

  world.defineSystem(
    (entities) => {
      for (const tower of entities) {
        const t = tower.get(Tower);
        if (t.cooldownTimer > 0 || t.targetId == null) continue;
        const target = world.getEntity(t.targetId);
        if (!target || !target.has(Enemy) || target.has(Dead)) {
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
          applyHit(c, target, t.damage, t.status);
          t.cooldownTimer = t.cooldown;
          continue;
        }

        // Spawn a projectile for projectile / aoe payloads.
        const p = world.createEntity();
        p.add(Position, { x: tpos.x, y: tpos.y });
        p.add(Velocity, { dx: dx * t.projectileSpeed, dy: dy * t.projectileSpeed });
        p.add(Projectile, {
          targetId: t.targetId,
          targetX: epos.x,
          targetY: epos.y,
          speed: t.projectileSpeed,
          damage: t.damage,
          radius: t.splashRadius,
          kind: t.kind,
          // Per-tower projectile visual for the render layer.
          visual:
            t.defId === "cannon" ? "shell"
            : t.defId === "splash" ? "bomb"
            : t.defId === "sniper" ? "bullet"
            : t.defId === "frost" ? "frost"
            : t.kind === "aoe" ? "bomb"
            : "shell",
          tracer: t.defId === "sniper" || t.defId === "frost",
          status: t.status,
        });
        p.add(Movable, null);
        t.cooldownTimer = t.cooldown;
      }
    },
    { with: [Tower, Movable] }
  );
}