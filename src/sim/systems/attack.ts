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
 * Burn-Stacking pro Quelle (Plan v2 2c, geteilt von attack.ts +
 * projectile.ts): Max. 3 verschiedene Quellen (Werfer-IDs). Ein bekannter
 * Source refresht nur die Duration; ein neuer belegt einen freien Slot und
 * hebt die DPS auf Basis-DPS × Anzahl. Downgrade-Schutz: die Basis-DPS wird
 * nie unter das Unit-DPS des aktuellen Treffers gedrückt; ein voll besetzter
 * Stack (4. Quelle) ändert nichts.
 */
export function applyBurnStatus(
  c: SimComponents,
  target: any,
  unitDps: number,
  duration: number,
  sourceId: number
) {
  const { Status } = c;
  if (target.has(Status)) {
    const cur = target.get(Status);
    if (cur.remaining > 0 && cur.kind === "burn") {
      const sources: number[] = cur.sources ?? [0, 0, 0];
      const known = sources.includes(sourceId);
      let added = false;
      if (!known) {
        const free = sources.indexOf(0);
        if (free >= 0) {
          sources[free] = sourceId;
          added = true;
        }
      }
      const n = sources.filter((s) => s !== 0).length; // 1..3
      // prevCount = Anzahl VOR diesem Treffer — verhindert, dass eine 4.
      // Quelle bei vollem Stack durch n-1 dividiert und die DPS aufbläht.
      const prevCount = added ? n - 1 : n;
      const baseDps = Math.max(cur.damagePerSecond / Math.max(1, prevCount), unitDps);
      cur.sources = sources;
      cur.damagePerSecond = baseDps * n;
      cur.remaining = Math.max(cur.remaining, duration); // Refresh
      return;
    }
  }
  target.add(Status, {
    kind: "burn",
    factor: 0,
    damagePerSecond: unitDps,
    remaining: duration,
    sources: [sourceId, 0, 0],
  });
}

/**
 * Frostbite-DoT application (FrostPlan v2 Step 5, geteilt von attack.ts +
 * projectile.ts). Refresh-Semantik wie Burn: dps = max(cur, new),
 * remaining = max(cur, duration). Die "only to those which get slowed"-
 * Regel (todo-Seed): der Slow muss AKTIV sein (remaining > 0, unabhängig
 * vom Factor — ein Factor-0-Slow aus res 1.0 zählt weiterhin). Therefore
 * slow must land BEFORE this call (Call-Order-Falle aus dem Review).
 */
export function applyFrostbite(
  c: SimComponents,
  target: any,
  damagePerSecond: number,
  duration: number
) {
  const { Freeze, Slow, Health, Dead } = c;
  if (!target || target.has(Dead) || !target.has(Health)) return;
  if (!target.has(Slow) || target.get(Slow).remaining <= 0) return;
  if (target.has(Freeze)) {
    const cur = target.get(Freeze);
    cur.damagePerSecond = Math.max(cur.damagePerSecond, damagePerSecond);
    cur.remaining = Math.max(cur.remaining, duration);
    return;
  }
  target.add(Freeze, {
    damagePerSecond,
    remaining: duration,
    meter: 0,
    frozenFor: 0,
    thawFor: 0,
    resistSeq: 0,
  });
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
  ctx?: GameContext,
  sourceId = 0,
  // Frostbite-DoT (FrostPlan v2): optionales Sibling-Payload; wird NACH dem
  // Slow applied (applyFrostbite verlangt einen aktiven Slow).
  frostbite?: { damagePerSecond: number; duration: number }
) {
  const { Health, Enemy, Slow, Dead, Position } = c;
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
        id: target.id,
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

  // Burn-Stacking pro Quelle (Plan v2 2c): geteilte Hilfe mit projectile.ts.
  if (status.kind === "burn") {
    applyBurnStatus(c, target, status.damagePerSecond, status.duration, sourceId);
    return;
  }

  const resistance = target.has(Enemy) ? target.get(Enemy).statusResistance : 0;
  const factor = Math.max(0, status.factor * (1 - resistance));

  // Slow lives in its own component (FrostPlan v2 Step 2) — no longer shares
  // the burn slot, so campfire burn + frost slow coexist.
  if (target.has(Slow)) {
    const cur = target.get(Slow);
    if (cur.remaining > 0) {
      cur.factor = Math.max(cur.factor, factor);
      cur.remaining = Math.max(cur.remaining, status.duration);
      return;
    }
  }

  target.add(Slow, {
    factor,
    remaining: status.duration,
  });

  // Slow landed first (Call-Order) — now the frostbite gate can pass.
  if (frostbite) applyFrostbite(c, target, frostbite.damagePerSecond, frostbite.duration);
}

// --- Retaliation-Aggro (todo.md: "outpost members need to get damage") -----

/**
 * Nahkampf-Reichweite für Retaliation-Binds. 1.3 liegt bewusst UNTER der
 * Break-Hysterese von 1.35 (blockerCombatSystem Phase 3), damit ein Bind nie
 * sofort wieder bricht. Ein Feind, der einen NPC in dieser Reichweite direkt
 * verletzt, bindet an genau diesen NPC und schlägt zurück.
 */
export const MELEE_ENGAGE_RANGE = 1.3;

/**
 * Retaliation-Bind: Verletzt ein NPC (Raider-Meelee, Campfire-Ember) einen
 * lebenden Feind innerhalb MELEE_ENGAGE_RANGE, bindet der Feind an diesen NPC
 * (`engagedNpcId`). Der Feind verlässt NIEMALS seinen Weg — kein Approach,
 * kein Rückwärtslaufen: movement.ts friert gebundene Feinde ein (wie beim
 * Guard-Flow), blockerCombatSystem Phase 3 melee't sie gegenseitig.
 *
 * Regeln:
 * - Nur bei `engagedNpcId == null`: bestehende Binds (z.B. Guard über die
 *   Blocker-Registry) werden nie überschrieben.
 * - KEIN Cap pro NPC: mehrere Feinde dürfen gleichzeitig am selben Werfer
 *   melee'n (Campfire-Risiko/Belohnung; der Lv3-Revive füllt die Lücken).
 * - Tote Feinde binden nicht (hp <= 0 vor dem Cleanup-Purge).
 * - Guard-NPCs rufen diesen Helper NICHT: deren Bind-Flow läuft exklusiv über
 *   die Blocker-Registry (Engage-Cap + "Feinde laufen frei vorbei"-Verhalten,
 *   siehe sim.test "engage cap = 1").
 */
export function aggroEnemyOnNpc(c: SimComponents, enemy: any, npc: any): void {
  const { Enemy, Position, Health, Dead } = c;
  if (!enemy || !npc) return;
  if (enemy.has(Dead) || npc.has(Dead)) return;
  if (!enemy.has(Enemy) || !enemy.has(Position) || !npc.has(Position)) return;
  // Nur wer überlebt, schlägt zurück — ein fast-Toter bindet nicht mehr.
  if (enemy.has(Health) && enemy.get(Health).current <= 0) return;
  const e = enemy.get(Enemy);
  if (e.engagedNpcId != null) return;
  const ep = enemy.get(Position);
  const np = npc.get(Position);
  const dx = np.x - ep.x;
  const dy = np.y - ep.y;
  if (dx * dx + dy * dy > MELEE_ENGAGE_RANGE * MELEE_ENGAGE_RANGE) return;
  e.engagedNpcId = npc.id;
  e.meleeTimer = 0;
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
          applyHit(c, target, isCrit ? t.damage * crit.boost : t.damage, t.status, isCrit, ctx, 0, t.frostbite);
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
          // Türme feuern keine Brand-Quellen — Burn-Stacks brauchen
          // sourceId > 0 (Plan v2 2c), hier immer 0.
          sourceId: 0,
          status: t.status,
          // Frostbite-DoT (FrostPlan v2) — v1: einzelne Quelle (sourceId 0),
          // kein per-source Stacking.
          frostbite: t.frostbite,
        });
        p.add(Movable, null);
        t.cooldownTimer = t.cooldown;
      }
    },
    { with: [Tower, Movable] }
  );
}