// Tower combat: fire projectiles / beams at the acquired target when ready.
import type { ECSWorld } from "../ecs.ts";
import type { SimComponents } from "../world.ts";
import type { GameContext } from "../context.ts";
import { effectiveCrit } from "../world.ts";
import { HitElement } from "../../data/types.ts";

/** Payload status -> popup element attribution (shared with projectiles). */
export function elementOfStatus(status: any): number {
  if (!status) return HitElement.PHYSICAL;
  return status.kind === "burn" ? HitElement.BURN : HitElement.ICE;
}

/**
 * Gemeinsame Treffer-Hilfe (rev8): Health abziehen + optional Status.
 * Exportiert, damit npcCombatSystem/blockerCombatSystem dieselbe Logik
 * nutzen statt sie zu duplizieren.
 * rev9: markiert jeden Direkttreffer mit hitSeq/hitElement/hitCrit
 * (Attribution für Schadens-Popups; DoT-Ticks laufen NICHT hier durch).
 * Ein Todedurchgang (HP > 0 -> <= 0) loggt zusätzlich ein Death-Event auf
 * ctx.deathEvents, damit der Render den killenden Popup-Wert noch am
 * letzten sichtbar Position spawnen kann (rev9b — die Entity wird im
 * selben Step despawnt und der Snapshot-Diff sieht den Kill sonst nie).
 */
export function applyHit(
  c: SimComponents,
  target: any,
  damage: number,
  status: any,
  crit: boolean,
  ctx?: GameContext
) {
  const { Health, Enemy, Status, Dead, Position } = c;
  if (!target || !target.has(Health) || target.has(Dead)) return;
  const hp = target.get(Health);
  const wasAlive = hp.current > 0;
  hp.current -= damage;
  if (target.has(Enemy)) {
    const en = target.get(Enemy);
    en.hitSeq++;
    en.hitCrit = crit ? 1 : 0;
    en.hitElement = elementOfStatus(status);
    if (wasAlive && hp.current <= 0 && ctx && target.has(Position)) {
      const pos = target.get(Position);
      ctx.deathEvents.push({
        x: pos.x,
        z: pos.y,
        defId: en.defId,
        damage,
        element: en.hitElement,
        crit,
      });
    }
  }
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
    (entities, { ctx }) => {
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
          // Instant hit — crit rolled per shot (deterministic via ctx.rng).
          const crit = effectiveCrit(t.defId, t.critBonusChance, t.critBonusBoost);
          const isCrit = crit.chance > 0 && ctx.rng.next() < crit.chance;
          applyHit(c, target, isCrit ? t.damage * crit.boost : t.damage, t.status, isCrit, ctx);
          t.cooldownTimer = t.cooldown;
          continue;
        }

        // Spawn a projectile for projectile / aoe payloads. Crits roll at
        // launch; the damage already includes the boost when it lands.
        const crit = effectiveCrit(t.defId, t.critBonusChance, t.critBonusBoost);
        const isCrit = crit.chance > 0 && ctx.rng.next() < crit.chance;
        const p = world.createEntity();
        p.add(Position, { x: tpos.x, y: tpos.y });
        p.add(Velocity, { dx: dx * t.projectileSpeed, dy: dy * t.projectileSpeed });
        p.add(Projectile, {
          targetId: t.targetId,
          targetX: epos.x,
          targetY: epos.y,
          speed: t.projectileSpeed,
          damage: isCrit ? t.damage * crit.boost : t.damage,
          radius: t.splashRadius,
          kind: t.kind,
          crit: isCrit,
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