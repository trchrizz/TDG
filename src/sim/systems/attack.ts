// Tower combat: fire projectiles / beams at the acquired target when ready.
import type { ECSWorld } from "../ecs.ts";
import type { SimComponents } from "../world.ts";
import type { GameContext } from "../context.ts";
import { effectiveCrit } from "../world.ts";
import {
  BURN_RULES,
  FROST_RULES,
  elementMultiplier,
  toHitElement,
  type Element,
  type StatusKind,
  type StatusPayload,
} from "../../data/types.ts";

/**
 * Burn-Stacking pro Quelle (Plan v2 2c, geteilt von attack.ts +
 * projectile.ts): Max. BURN_RULES.maxStacks verschiedene Quellen
 * (Werfer-IDs). Ein bekannter Source refresht nur die Duration; ein neuer
 * belegt einen freien Slot und hebt die DPS auf Basis-DPS × Anzahl.
 * Downgrade-Schutz: die Basis-DPS wird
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
      const sources: number[] =
        cur.sources ?? new Array(BURN_RULES.maxStacks).fill(0);
      const known = sources.includes(sourceId);
      let added = false;
      if (!known) {
        const free = sources.indexOf(0);
        if (free >= 0) {
          sources[free] = sourceId;
          added = true;
        }
      }
      // >= 1 guards the sentinel collision (rev10): sourceId 0 is BOTH the
      // empty-slot marker and the legacy "tower" id — a 0-source hit used to
      // compute n = 0 and wipe DPS to baseDps * 0. Real sources always pass a
      // > 0 entity id (npc.id / tower.id); a 0 hit now degrades to a plain
      // refresh instead of killing the burn.
      const n = Math.max(1, sources.filter((s) => s !== 0).length); // 1..3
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
    sources: [sourceId, ...new Array(BURN_RULES.maxStacks - 1).fill(0)],
  });
}

/**
 * Frostbite-DoT application (FrostPlan v2 Step 5 + Phases 2–3, geteilt von
 * attack.ts + projectile.ts). Refresh-Semantik wie Burn: dps = max(cur, new),
 * remaining = max(cur, duration), meterPerSecond = max(cur, new). Die
 * "only to those which get slowed"-Regel: der Slow muss AKTIV sein
 * (remaining > 0, unabhängig vom Factor — ein Factor-0-Slow aus res 1.0 zählt
 * weiterhin). Therefore slow must land BEFORE this call.
 *
 * Hit-based meter (Phase 2): adds `meterPerHit × (1 − min(res, meterResistCap))`
 * ONLY while slowed + not frozen + not thawing (same gate as frost.ts). Never
 * runs the immuneChance roll here — frost.ts handles the single meter >= 1
 * check and roll later on the same frame.
 */
export function applyFrostbite(
  c: SimComponents,
  target: any,
  damagePerSecond: number,
  duration: number,
  meterPerHit: number = FROST_RULES.meterPerHit,
  meterPerSecond: number = FROST_RULES.meterPerSecond
) {
  const { Freeze, Slow, Health, Enemy, Dead } = c;
  if (!target || target.has(Dead) || !target.has(Health)) return;
  if (!target.has(Slow) || target.get(Slow).remaining <= 0) return;

  const en = target.has(Enemy) ? target.get(Enemy) : null;
  const res = Math.min(1, Math.max(0, en?.statusResistance ?? 0));
  const meterRes = 1 - Math.min(res, FROST_RULES.meterResistCap);
  const hitMeter = meterPerHit * meterRes;

  if (target.has(Freeze)) {
    const cur = target.get(Freeze);
    cur.damagePerSecond = Math.max(cur.damagePerSecond, damagePerSecond);
    cur.remaining = Math.max(cur.remaining, duration);
    cur.meterPerSecond = Math.max(
      cur.meterPerSecond ?? FROST_RULES.meterPerSecond,
      meterPerSecond
    );
    if (cur.frozenFor <= 0 && cur.thawFor <= 0 && hitMeter > 0) {
      cur.meter += hitMeter;
    }
    return;
  }
  target.add(Freeze, {
    damagePerSecond,
    remaining: duration,
    meter: Math.max(0, hitMeter),
    meterPerSecond,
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
 * rev10: Status-Typung (StatusPayload statt `any`); der Slow-Refresh bricht
 * nicht mehr mit `return` ab, damit Frostbite AUCH bei aktivem Slow landet
 * (und standalone-Frostbite ohne Status-Payload nicht blockiert wird);
 * statusResistance wird wie in frost.ts auf 0..1 geklemmt (?? 0).
 * beforeScaling §5 Step 4: explizites `element`-Param (NIEMALS aus `status`
 * abgeleitet) — ELEMENT_MATRIX-Matchup gegen den Ziel-Element, Status-
 * Immunitäten (statusImmunities) vor Burn/Slow/Frostbite, und kein Early-
 * Return im Burn-Zweig mehr (burn + frostbite können koexistieren).
 * Step 5: `element` ist Pflicht (direkt nach `damage`) — TS erzwingt es für
 * jeden Caller; optionale Trailer-Params (ctx/sourceId/frostbite) bleiben
 * dahinter, weil ein Pflicht-Param nach optionalen nicht gelten darf.
 */
export function applyHit(
  c: SimComponents,
  target: any,
  damage: number,
  // Damage element (ELEMENT_MATRIX source side) — REQUIRED since Step 5:
  // every caller passes it explicitly; never derived from `status` (a
  // frostbite-only hit with status null must stay "ice", not fall back to
  // physical).
  element: Element,
  status: StatusPayload | null | undefined,
  crit: boolean,
  ctx?: GameContext,
  sourceId = 0,
  // Frostbite-DoT (FrostPlan v2): optionales Sibling-Payload; wird NACH dem
  // Slow applied (applyFrostbite verlangt einen aktiven Slow).
  frostbite?: {
    damagePerSecond: number;
    duration: number;
    meterPerHit?: number;
    meterPerSecond?: number;
  }
) {
  const { Health, Enemy, Slow, Dead, Position } = c;
  if (!target || !target.has(Health) || target.has(Dead)) return;

  const hp = target.get(Health);
  const en = target.has(Enemy) ? target.get(Enemy) : null;
  const defElement: Element = en?.element ?? "physical";
  const mult = elementMultiplier(element, defElement);
  const finalDamage = damage * mult;
  const wasAlive = hp.current > 0;

  hp.current -= finalDamage;
  if (en) {
    en.hitSeq++;
    en.hitCrit = crit ? 1 : 0;
    en.hitElement = toHitElement(element);
    en.hitEffectiveness = mult > 1 ? 1 : mult < 1 ? -1 : 0;
    if (wasAlive && hp.current <= 0 && ctx && target.has(Position)) {
      const pos = target.get(Position);
      ctx.deathEvents.push({
        id: target.id,
        x: pos.x,
        z: pos.y,
        defId: en.defId,
        damage: finalDamage,
        element: en.hitElement,
        // Numeric 0/1 — unified with SnapshotEnemy.hitCrit (Step 8); the
        // snapshot contract keeps its flags numeric.
        crit: crit ? 1 : 0,
        hitEffectiveness: en.hitEffectiveness, // same key as SnapshotDeath
      });
    }
  }

  const immunities: StatusKind[] | undefined = en?.statusImmunities;

  if (status) {
    if (status.kind === "burn") {
      // Burn-Stacking pro Quelle (Plan v2 2c): geteilte Hilfe — projectile.ts
      // routet jetzt durch diesen Helper statt eigene Helfer zu duplizieren.
      if (!immunities?.includes("burn")) {
        applyBurnStatus(c, target, status.damagePerSecond, status.duration, sourceId);
      }
    } else if (status.kind === "slow") {
      if (!immunities?.includes("slow")) {
        // Clamp like frost.ts: resistance is 0..1 by contract; a missing or
        // out-of-range value must not NaN the factor (rev10 hardening).
        const rawRes = en?.statusResistance ?? 0;
        const resistance = Math.min(1, Math.max(0, rawRes));
        const factor = Math.max(0, status.factor * (1 - resistance));

        // Slow lives in its own component (FrostPlan v2 Step 2) — no longer
        // shares the burn slot, so campfire burn + frost slow coexist.
        if (target.has(Slow) && target.get(Slow).remaining > 0) {
          const cur = target.get(Slow);
          cur.factor = Math.max(cur.factor, factor);
          cur.remaining = Math.max(cur.remaining, status.duration);
        } else {
          target.add(Slow, { factor, remaining: status.duration });
        }
      }
    }
  }

  // Runs after slow (freshly added OR refreshed) AND works without `status`
  // (e.g. a frostbite-only hit). No early return above, so a burn + frostbite
  // hit can coexist on one hit (future reactions).
  if (frostbite && !immunities?.includes("frostbite")) {
    applyFrostbite(
      c,
      target,
      frostbite.damagePerSecond,
      frostbite.duration,
      frostbite.meterPerHit,
      frostbite.meterPerSecond
    );
  }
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
          // Source = this tower's entity id (> 0): burn stacks per source
          // entity (Plan v2 2c). Towers carry no Npc comp, so the projectile
          // system's aggroFromSource ignores them (rev10).
          applyHit(c, target, isCrit ? t.damage * crit.boost : t.damage, t.element, t.status, isCrit, ctx, tower.id, t.frostbite);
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
          // Declarative projectile look (rev10): Payload.projectileVisual /
          // Payload.tracer flow through towerStats -> Tower component. The
          // kind-based fallback keeps towers without an explicit visual
          // rendering (aoe = bomb, else shell).
          visual: t.projectileVisual ?? (t.kind === "aoe" ? "bomb" : "shell"),
          tracer: t.tracer ?? false,
          // Source = this tower's entity id (> 0, rev10) so a future burn
          // payload stacks per tower instead of colliding with the 0
          // empty-slot sentinel. Towers carry no Npc comp — aggro unaffected.
          sourceId: tower.id,
          status: t.status,
          // Frostbite-DoT (FrostPlan v2) — eine Quelle pro Turm
          // (sourceId = tower.id, rev10), kein per-source Stacking.
          frostbite: t.frostbite,
          // Damage element (beforeScaling Step 4): copied from the Tower
          // component — resolveImpact routes through applyHit with it.
          element: t.element,
        });
        p.add(Movable, null);
        t.cooldownTimer = t.cooldown;
      }
    },
    { with: [Tower, Movable] }
  );
}