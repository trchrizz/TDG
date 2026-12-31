// Tower combat: fire projectiles / beams at the acquired target when ready.
import type { ECSWorld } from "../ecs.ts";
import type { SimComponents } from "../world.ts";
import type { GameContext } from "../context.ts";
import { effectiveCrit } from "../world.ts";
import { recordCrit, recordDamage } from "../stats.ts";
import {
  DOT_KINDS,
  DOT_RULES,
  FROST_RULES,
  SOFT_STATUS_RULES,
  elementMultiplier,
  toHitElement,
  type DotKind,
  type DotPayload,
  type Element,
  type SlowPayload,
  type StatusKind,
} from "../../data/types.ts";

/**
 * Per-source fresh-ignite roll (Plan v2 2c, StatusNormalizationPlan.md §3.4).
 *
 * ONLY kinds with `DOT_RULES[kind].softRoll === true` roll at all (burn: yes;
 * frostbite: no — it has no soft immunity). The roll target is the DAMPED
 * chance (immuneChance × SOFT_STATUS_RULES.immuneDamping — the full
 * immuneChance stays reserved for the hard Freeze trigger). Lockouts are keyed
 * by DotKind on `StatusResist.dotLockouts`, the render cue on
 * `StatusResist.dotResistSeq`, and are tracked PER SOURCE (= per open slot): a
 * failed ignite locks out only ITS OWN source and never blocks the other slots
 * („roll per open slot" — rewards 3-thrower setups). Without ctx (headless
 * fixtures) every application lands unrolled.
 */
function igniteAllowed(
  c: SimComponents,
  target: any,
  kind: DotKind,
  sourceId: number,
  ctx?: GameContext
): boolean {
  if (!ctx) return true;
  if (!DOT_RULES[kind].softRoll) return true; // frostbite & future hard kinds
  const { StatusResist, Enemy } = c;
  if (!target.has(StatusResist)) {
    target.add(StatusResist, {
      slowLockout: 0,
      dotLockouts: {},
      slowResistSeq: 0,
      dotResistSeq: {},
    });
  }
  const sr = target.get(StatusResist);
  // Defensive: tolerate a legacy-shaped component (no dot maps yet).
  let locks = sr.dotLockouts?.[kind];
  if (!locks) {
    locks = [];
    if (!sr.dotLockouts) sr.dotLockouts = {};
    sr.dotLockouts[kind] = locks;
  }
  // Lockout FIRST (a resisted source may not re-roll for
  // SOFT_STATUS_RULES.resistLockout s — no flicker under fast fire rates),
  // then the damped chance. Failure sets THIS source's lockout + bumps the
  // per-kind cue; other sources are unaffected.
  const lock = locks.find((b: { id: number; t: number }) => b.id === sourceId);
  if (lock && lock.t > 0) return false; // locked out — no roll, no cue
  const en = target.has(Enemy) ? target.get(Enemy) : null;
  const immune = (en?.immuneChance ?? 0) * SOFT_STATUS_RULES.immuneDamping;
  if (ctx.rng.next() < immune) {
    if (lock) lock.t = SOFT_STATUS_RULES.resistLockout;
    else locks.push({ id: sourceId, t: SOFT_STATUS_RULES.resistLockout });
    if (!sr.dotResistSeq) sr.dotResistSeq = {};
    sr.dotResistSeq[kind] = (sr.dotResistSeq[kind] ?? 0) + 1;
    return false;
  }
  return true;
}

/**
 * Generic per-source DoT application (StatusNormalizationPlan.md §3.4/§4.5),
 * driven by `DOT_RULES[kind]`: at most `maxStacks` distinct sources (thrower /
 * tower entity ids). A KNOWN source only refreshes the duration; a NEW source
 * takes a free slot and lifts the dps to base × source count. Downgrade
 * protection: the base dps is never pushed below the current hit's unit dps, and
 * a source beyond a full stack changes nothing.
 *
 * The ACTIVE-entry branch mirrors the legacy `applyBurnStatus` exactly —
 * including the `sourceId === 0` sentinel guard (0 is BOTH the empty-slot
 * marker and the legacy "tower" id, so `n` must stay >= 1 or the dps would be
 * wiped to `baseDps * 0`). The FRESH/EXPIRED branch rolls BEFORE anything is
 * written, so a resisted fresh ignite leaves NO zero-dps ghost entry.
 *
 * Stacking degeneracy for `maxStacks: 1` (frostbite): source A fresh →
 * sources [A]; source B while A is active has no free slot → n = 1,
 * prevCount = 1 → dps = max(A, B), remaining = max (plain refresh); A again →
 * known source → refresh, no re-roll.
 */
export function applyStackedDot(
  c: SimComponents,
  target: any,
  kind: DotKind,
  unitDps: number,
  duration: number,
  sourceId: number,
  ctx?: GameContext
): void {
  const { Dots } = c;
  const maxStacks = DOT_RULES[kind].maxStacks;

  const has = target.has(Dots);
  let idx = -1;
  if (has) {
    const dots = target.get(Dots);
    for (let i = 0; i < dots.kinds.length; i++) {
      if (dots.kinds[i] === kind) {
        idx = i;
        break;
      }
    }
    // An EXPIRED entry behaves like a fresh apply (no refresh path).
    if (idx >= 0 && dots.remaining[idx] <= 0) idx = -1;
  }

  if (has && idx >= 0) {
    const dots = target.get(Dots);
    const sources: number[] = dots.sources[idx];
    const known = sources.includes(sourceId);
    let added = false;
    if (!known) {
      const free = sources.indexOf(0);
      // Fresh slot → per-slot ignite roll. A KNOWN source (refresh) or a full
      // stack never re-rolls — fresh-apply-only.
      if (free >= 0 && igniteAllowed(c, target, kind, sourceId, ctx)) {
        sources[free] = sourceId;
        added = true;
      }
    }
    const n = Math.max(1, sources.filter((s: number) => s !== 0).length); // 1..maxStacks
    // prevCount = count BEFORE this hit — stops a 4th source on a full stack
    // from dividing by n-1 and inflating the dps.
    const prevCount = added ? n - 1 : n;
    const baseDps = Math.max(dots.dps[idx] / Math.max(1, prevCount), unitDps);
    dots.dps[idx] = baseDps * n;
    dots.remaining[idx] = Math.max(dots.remaining[idx], duration); // Refresh
    return;
  }

  // Fresh/expired apply → the igniting source rolls BEFORE anything is stored.
  if (!igniteAllowed(c, target, kind, sourceId, ctx)) return;
  const slots: number[] = new Array(maxStacks).fill(0);
  slots[0] = sourceId;
  if (!has) {
    target.add(Dots, {
      kinds: [kind],
      dps: [unitDps],
      remaining: [duration],
      sources: [slots],
    });
    return;
  }
  const dots = target.get(Dots);
  dots.kinds.push(kind);
  dots.dps.push(unitDps);
  dots.remaining.push(duration);
  dots.sources.push(slots);
}

/**
 * Legacy burn entry point — now a thin wrapper over the generic stacker.
 * Kept exported with its unchanged signature until Phase 6 so the direct
 * helper-based tests (and any future caller) keep working (§4.6).
 */
export function applyBurnStatus(
  c: SimComponents,
  target: any,
  unitDps: number,
  duration: number,
  sourceId: number,
  ctx?: GameContext
): void {
  applyStackedDot(c, target, "burn", unitDps, duration, sourceId, ctx);
}

/**
 * Shared slow application (FrostPlan v2 Phase 4) — the single slow path for
 * applyHit and any future caller, so the resist rules can't drift.
 *
 * Phase 4 resist rules (fresh-apply-only):
 * - ACTIVE slow (remaining > 0) → plain refresh (max factor / max duration),
 *   NO roll: punch through the soft immunity once, then maintain uptime
 *   (design trap #1 — per-hit rolling would collapse the Frostbite + Freeze
 *   chain against fast fire rates / stacked towers).
 * - FRESH apply → check the slowLockout first: a resisted roll locks the
 *   fresh-apply path for SOFT_STATUS_RULES.resistLockout s (1.0 — above
 *   Lv3 Frost's 0.68 s cd, below Campfire's 1.6 s cd), so stacked towers
 *   can't collapse into per-hit re-roll flicker (design trap #2).
 * - Then the DAMPED roll: `immuneChance × SOFT_STATUS_RULES.immuneDamping`
 *   (×0.5 — full immuneChance stays reserved for hard Freeze). Failure sets
 *   the lockout + bumps StatusResist.slowResistSeq (render cue) and applies
 *   nothing; success lands the Slow component.
 * - Without ctx (headless fixtures) the roll is skipped — everything lands.
 *
 * Returns whether a Slow component is active afterwards (landed or refreshed).
 * A RESISTED slow returns false — but per the Phase 4 rule ("resisted slow
 * does NOT block Frostbite") callers still apply frostbite regardless; only
 * the movement penalty is lost. The freeze METER stays gated on slow-active
 * (frost.ts + applyFrostbite), so resisted slows pause freeze progress
 * instead of eroding the hard-Freeze chain.
 */
export function applySlowStatus(
  c: SimComponents,
  target: any,
  factor: number,
  duration: number,
  ctx?: GameContext
): boolean {
  const { Slow, StatusResist, Enemy } = c;

  // Refresh path: an active slow never re-rolls (fresh-apply-only).
  if (target.has(Slow) && target.get(Slow).remaining > 0) {
    const cur = target.get(Slow);
    cur.factor = Math.max(cur.factor, factor);
    cur.remaining = Math.max(cur.remaining, duration);
    return true;
  }

  if (ctx) {
    if (!target.has(StatusResist)) {
      target.add(StatusResist, {
        slowLockout: 0,
        dotLockouts: {},
        slowResistSeq: 0,
        dotResistSeq: {},
      });
    }
    const sr = target.get(StatusResist);
    if (sr.slowLockout > 0) return false; // locked out — no roll, no cue
    const en = target.has(Enemy) ? target.get(Enemy) : null;
    const immune = (en?.immuneChance ?? 0) * SOFT_STATUS_RULES.immuneDamping;
    if (ctx.rng.next() < immune) {
      sr.slowLockout = SOFT_STATUS_RULES.resistLockout;
      sr.slowResistSeq++;
      return false;
    }
  }

  target.add(Slow, { factor, remaining: duration });
  return true;
}

/**
 * Frostbite freeze-meter step (StatusNormalizationPlan.md §4.5 — kept as a
 * small dedicated helper instead of forcing Freeze logic into DOT_RULES).
 * Called by `applyDot` right after the generic `applyStackedDot`.
 *
 * - `Freeze.meterPerSecond` keeps the MAXIMUM (highest active tower wins),
 * - the hit burst adds `meterPerHit × (1 − min(res, meterResistCap))` ONLY
 *   while slowed + not frozen + not thawing (same gate as frost.ts),
 * - it NEVER runs the immuneChance roll — frost.ts owns the single
 *   `meter >= 1` check and roll later on the same frame.
 *
 * There is no Slow requirement for the DoT itself (Phase 4): a resisted slow
 * costs only the movement penalty; slowActive gates the METER alone (an
 * independent Factor-0 slow from res 1.0 still counts — same rule as frost.ts).
 */
export function applyFrostbiteMeter(
  c: SimComponents,
  target: any,
  meterPerSecond?: number,
  meterPerHit?: number
): void {
  const { Freeze, Slow, Health, Enemy, Dead } = c;
  if (!target || target.has(Dead) || !target.has(Health)) return;
  const slowActive = target.has(Slow) && target.get(Slow).remaining > 0;

  const en = target.has(Enemy) ? target.get(Enemy) : null;
  const res = Math.min(1, Math.max(0, en?.statusResistance ?? 0));
  const meterRes = 1 - Math.min(res, FROST_RULES.meterResistCap);
  const hitMeter = slowActive ? (meterPerHit ?? FROST_RULES.meterPerHit) * meterRes : 0;
  const rate = meterPerSecond ?? FROST_RULES.meterPerSecond;

  if (target.has(Freeze)) {
    const cur = target.get(Freeze);
    cur.meterPerSecond = Math.max(cur.meterPerSecond ?? FROST_RULES.meterPerSecond, rate);
    if (slowActive && cur.frozenFor <= 0 && cur.thawFor <= 0 && hitMeter > 0) {
      cur.meter += hitMeter;
    }
    return;
  }
  target.add(Freeze, {
    meter: Math.max(0, hitMeter),
    meterPerSecond: rate,
    frozenFor: 0,
    thawFor: 0,
    resistSeq: 0,
  });
}

/**
 * Legacy frostbite entry point — thin wrapper over the generic stacker plus the
 * freeze-meter step. The DoT lifetime (dps/remaining) now lives in `Dots`;
 * `Freeze` keeps only the meter + frozen/thaw timers. Kept exported with its
 * unchanged signature until Phase 6 so the direct helper-based tests stay
 * intact (§4.6).
 */
export function applyFrostbite(
  c: SimComponents,
  target: any,
  damagePerSecond: number,
  duration: number,
  meterPerHit: number = FROST_RULES.meterPerHit,
  meterPerSecond: number = FROST_RULES.meterPerSecond
): void {
  // No soft roll for frostbite (DOT_RULES.frostbite.softRoll === false) and no
  // per-source stacking (maxStacks 1) — the legacy caller had no source id.
  applyStackedDot(c, target, "frostbite", damagePerSecond, duration, 0, undefined);
  applyFrostbiteMeter(c, target, meterPerSecond, meterPerHit);
}

/**
 * Canonical DoT application entry point (StatusNormalizationPlan.md §3.4).
 * Phase 4: writes the unified `Dots` component (per-source stacking via
 * `applyStackedDot`) and, for frostbite only, the meter-only `Freeze` step.
 * The per-kind rules (resist mode, stacking cap, soft roll) all come from
 * `DOT_RULES` — no hardcoded kind branches beyond the frostbite meter pair.
 */
export function applyDot(
  c: SimComponents,
  target: any,
  payload: DotPayload,
  sourceId: number,
  ctx?: GameContext
): void {
  applyStackedDot(
    c,
    target,
    payload.kind,
    payload.damagePerSecond,
    payload.duration,
    sourceId,
    ctx
  );
  if (payload.kind === "frostbite") {
    applyFrostbiteMeter(c, target, payload.meterPerSecond, payload.meterPerHit);
  }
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
 * Phase 4 (FrostPlan): Burn/Slow laufen über die gemeinsamen Helfer
 * (applySlowStatus / applyBurnStatus + ctx) mit gedämpfter Fresh-Apply-
 * Immunisierung (immuneChance × 0.5, 1.0 s Lockout, StatusResist-Component,
 * slowResistSeq/burnResistSeq Render-Cues); ein resistierter Slow blockt den
 * Frostbite-DoT NICHT mehr (applyFrostbite verlangt keinen aktiven Slow).
 * Phase 3 (StatusNormalizationPlan.md §4.6): `status` + the trailing
 * `frostbite` sibling are replaced by the canonical `dots` map and `slow`
 * payload (no positional shims). Dispatch runs slow FIRST (applyFrostbite
 * gates hitMeter on an active Slow), then iterates DOT_KINDS in a fixed,
 * allocation-free order; immunities are checked per kind before applyDot.
 * Armor (defense): flat subtraction from EVERY direct hit AFTER the element
 * matchup, rounded UP and floored at 1 damage — DoT ticks (burn/frostbite)
 * never route through applyHit, so they stay exempt by design. Non-enemy
 * targets (enemy→NPC melee) carry no defense and keep the raw value.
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
  // Canonical DoT map + slow (Phase 3): replaces the legacy `status` payload
  // and the trailing `frostbite` sibling param — no positional shims, every
  // caller is re-pointed in the same phase (§4.6).
  dots: Partial<Record<DotKind, DotPayload>> | null | undefined,
  slow: SlowPayload | null | undefined,
  crit: boolean,
  ctx?: GameContext,
  sourceId = 0
) {
  const { Health, Enemy, Dead, Position } = c;
  if (!target || !target.has(Health) || target.has(Dead)) return;

  const hp = target.get(Health);
  const en = target.has(Enemy) ? target.get(Enemy) : null;
  const defElement: Element = en?.element ?? "physical";
  const mult = elementMultiplier(element, defElement);
  // Flat armor (defense): subtracted AFTER the matchup; rounded UP and
  // floored at 1 so armor can never fully nullify a hit (a 0.12 remainder
  // lands as 1). `?? 0` hardening: the Enemy comp is untyped `any` data, so
  // a fixture missing the field must not NaN the damage (rev10 rule).
  const defense = en?.defense ?? 0;
  const rawDamage = damage * mult;
  const finalDamage = en ? Math.max(1, Math.ceil(rawDamage - defense)) : rawDamage;
  const wasAlive = hp.current > 0;

  hp.current -= finalDamage;
  if (en) {
    // Run stats (docs/RunStatsPlan.md §3): every direct hit funnels through
    // applyHit — towers, splash, crits and garrison NPCs all land here.
    // Only damage dealt TO enemies counts; record the landed (post-matchup) value.
    if (ctx) {
      recordDamage(ctx.stats, finalDamage, element, "direct");
      if (crit) recordCrit(ctx.stats, finalDamage); // highest crit that landed
    }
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

  // Apply slow BEFORE dots: applyFrostbite gates hitMeter on active Slow.
  if (slow && !immunities?.includes("slow")) {
    // Clamp like frost.ts: resistance is 0..1 by contract; a missing or
    // out-of-range value must not NaN the factor (rev10 hardening).
    const rawRes = en?.statusResistance ?? 0;
    const resistance = Math.min(1, Math.max(0, rawRes));
    const factor = Math.max(0, slow.factor * (1 - resistance));
    applySlowStatus(c, target, factor, slow.duration, ctx);
  }

  // Deterministic, allocation-free iteration over DOT_KINDS.
  if (dots) {
    for (const kind of DOT_KINDS) {
      const payload = dots[kind];
      if (!payload) continue;
      if (immunities?.includes(kind)) continue;
      applyDot(c, target, payload, sourceId, ctx);
    }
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
          applyHit(
            c,
            target,
            isCrit ? t.damage * crit.boost : t.damage,
            t.element,
            t.dots,
            t.slow,
            isCrit,
            ctx,
            tower.id
          );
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
          // Canonical DoT + slow (StatusNormalizationPlan.md Phase 3) — the
          // projectile carries both shapes until Phase 6 retires the legacy
          // `status` / `frostbite` fields.
          dots: t.dots,
          slow: t.slow,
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