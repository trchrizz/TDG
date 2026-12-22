// Projectile flight and impact: home toward the target, then deal damage.
// AOE payloads splash damage to all enemies near the impact point.
import type { ECSWorld } from "../ecs.ts";
import type { SimComponents } from "../world.ts";
import type { GameContext } from "../context.ts";
import { applyHit, aggroEnemyOnNpc } from "./attack.ts";

export function registerProjectile(world: ECSWorld, c: SimComponents) {
  const { Position, Velocity, Projectile, Enemy, Health, Movable, Dead, Npc } = c;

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
    // beforeScaling §5 Step 4: BOTH branches route through applyHit — the
    // element multiplier, status immunities and hit/death attribution live in
    // exactly one place now (the old duplicated markHit/applyStatus/
    // recordDeath helpers are gone). Killing-blow death events (rev9b) are
    // pushed by applyHit itself.
    if (proj.kind === "aoe" && proj.radius > 0) {
      // Splash: damage every enemy within the radius.
      const r2 = proj.radius * proj.radius;
      for (const e of world.query(Enemy, Health, Movable)) {
        if (e.has(Dead)) continue;
        const epos = e.get(Position);
        const dx = epos.x - impact.x;
        const dy = epos.y - impact.y;
        if (dx * dx + dy * dy <= r2) {
          applyHit(
            c,
            e,
            proj.damage,
            proj.element ?? "physical",
            proj.status,
            proj.crit,
            ctx,
            proj.sourceId ?? 0,
            proj.frostbite
          );
          // Retaliation-Aggro (NPC-Quelle): der überlebende Feind bindet an
          // den Werfer, wenn er in Nahkampf-Reichweite ist.
          aggroFromSource(proj, e);
        }
      }
    } else {
      const target = proj.targetId != null ? world.getEntity(proj.targetId) : null;
      if (target && target.has(Health) && !target.has(Dead)) {
        applyHit(
          c,
          target,
          proj.damage,
          proj.element ?? "physical",
          proj.status,
          proj.crit,
          ctx,
          proj.sourceId ?? 0,
          proj.frostbite
        );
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
}