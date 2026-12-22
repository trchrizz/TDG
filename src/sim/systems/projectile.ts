// Projectile flight and impact: home toward the target, then deal damage.
// AOE payloads splash damage to all enemies near the impact point.
import type { ECSWorld } from "../ecs.ts";
import type { SimComponents } from "../world.ts";
import type { GameContext } from "../context.ts";
import { elementOfStatus, applyBurnStatus, applyFrostbite, aggroEnemyOnNpc } from "./attack.ts";
import type { StatusPayload } from "../../data/types.ts";

export function registerProjectile(world: ECSWorld, c: SimComponents) {
  const { Position, Velocity, Projectile, Enemy, Health, Slow, Movable, Dead, Npc } = c;

  // Killing-blow log (rev9b): direct hits that drop HP to <= 0 push a death
  // event — the entity despawns inside the same step, so the render layer
  // would never see the killing hit in a snapshot diff.
  function recordDeath(
    ctx: GameContext,
    e: any,
    damage: number,
    status: StatusPayload | null | undefined,
    crit: boolean
  ) {
    if (!e.has(Enemy) || !e.has(Position)) return;
    const pos = e.get(Position);
    ctx.deathEvents.push({
      id: e.id,
      x: pos.x,
      z: pos.y,
      defId: e.get(Enemy).defId,
      damage,
      element: elementOfStatus(status),
      crit,
    });
  }

  world.defineSystem(
    (entities, { dt, ctx }) => {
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
          resolveImpact(proj, { x: proj.targetX, y: proj.targetY }, ctx);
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

  function resolveImpact(proj: any, impact: { x: number; y: number }, ctx: GameContext) {
    if (proj.kind === "aoe" && proj.radius > 0) {
      // Splash: damage every enemy within the radius.
      const r2 = proj.radius * proj.radius;
      for (const e of world.query(Enemy, Health, Movable)) {
        if (e.has(Dead)) continue;
        const epos = e.get(Position);
        const dx = epos.x - impact.x;
        const dy = epos.y - impact.y;
        if (dx * dx + dy * dy <= r2) {
          const hp = e.get(Health);
          const wasAlive = hp.current > 0;
          hp.current -= proj.damage;
          markHit(e, proj.status, proj.crit);
          if (wasAlive && hp.current <= 0) recordDeath(ctx, e, proj.damage, proj.status, proj.crit);
          applyStatus(e, proj.status, proj.sourceId ?? 0);
          // Frostbite (FrostPlan v2): NACH applyStatus — der Slow muss
          // zuerst landen (applyFrostbite verlangt einen aktiven Slow).
          if (proj.frostbite) {
            applyFrostbite(c, e, proj.frostbite.damagePerSecond, proj.frostbite.duration);
          }
          // Retaliation-Aggro (NPC-Quelle): der überlebende Feind bindet an
          // den Werfer, wenn er in Nahkampf-Reichweite ist.
          aggroFromSource(proj, e);
        }
      }
    } else {
      const target = proj.targetId != null ? world.getEntity(proj.targetId) : null;
      if (target && target.has(Health) && !target.has(Dead)) {
        const hp = target.get(Health);
        const wasAlive = hp.current > 0;
        hp.current -= proj.damage;
        markHit(target, proj.status, proj.crit);
        if (wasAlive && hp.current <= 0) recordDeath(ctx, target, proj.damage, proj.status, proj.crit);
        applyStatus(target, proj.status, proj.sourceId ?? 0);
        // Frostbite (FrostPlan v2): NACH applyStatus (Call-Order: Slow zuerst).
        if (proj.frostbite) {
          applyFrostbite(c, target, proj.frostbite.damagePerSecond, proj.frostbite.duration);
        }
        // Retaliation-Aggro (NPC-Quelle): Ember-Treffer bindet den überlebenden
        // Feind an den Werfer (aggroFromSource prüft sourceId/Reichweite/Leben).
        aggroFromSource(proj, target);
      }
    }
  }

  /**
   * Retaliation-Aggro für Projektil-Treffer: nur bei NPC-Quellen (sourceId > 0,
   * d.h. Campfire-Ember — Türme feuern mit sourceId 0 und aggren bewusst nicht)
   * und nur wenn die Quellen-Entität eine Npc-Komponente trägt. aggroEnemyOnNpc
   * prüft Reichweite/Leben/Already-Bound selbst.
   */
  function aggroFromSource(proj: any, enemy: any) {
    const sourceId = proj.sourceId ?? 0;
    if (sourceId <= 0) return;
    const src = world.getEntity(sourceId);
    if (!src || !src.has(Npc)) return;
    aggroEnemyOnNpc(c, enemy, src);
  }

  // Direct-hit attribution for render-side damage popups (rev9): bump the
  // seq + record the payload element and crit flag. Crits were rolled at
  // launch (registerAttack).
  function markHit(e: any, status: StatusPayload | null | undefined, crit: boolean) {
    if (!e.has(Enemy)) return;
    const en = e.get(Enemy);
    en.hitSeq++;
    en.hitCrit = crit ? 1 : 0;
    en.hitElement = elementOfStatus(status);
  }

  function applyStatus(e: any, status: StatusPayload | null | undefined, sourceId: number) {
    if (!status) return;
    // Burn-Stacking pro Quelle (Plan v2 2c) — geteilte Hilfe (attack.ts).
    if (status.kind === "burn") {
      applyBurnStatus(c, e, status.damagePerSecond, status.duration, sourceId);
      return;
    }
    // Clamp like frost.ts / applyHit (rev10): undefined or out-of-range
    // resistance must not NaN the factor.
    const rawRes = e.has(Enemy) ? e.get(Enemy).statusResistance : 0;
    const factor = Math.max(0, status.factor * (1 - Math.min(1, Math.max(0, rawRes ?? 0))));

    // Slow lives in its own component (FrostPlan v2 Step 2) — burn and slow
    // no longer clobber each other.
    if (e.has(Slow)) {
      const cur = e.get(Slow);
      if (cur.remaining > 0) {
        cur.factor = Math.max(cur.factor, factor);
        cur.remaining = Math.max(cur.remaining, status.duration);
        return;
      }
    }

    e.add(Slow, {
      factor,
      remaining: status.duration,
    });
  }
}