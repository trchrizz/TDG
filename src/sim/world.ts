// Sim world factory (Phase 3.2). No module-level singletons: createSim()
// (sim/sim.ts) builds a fresh ECSWorld, its component definitions, and
// registers every system against them. Multiple independent sims can now run
// side by side (headless AI, tests, thumbnails).
import { ECSWorld, type ComponentDef } from "./ecs.ts";
import {
  TOWER_DEFS,
  BUILDING_DEFS,
  NPC_DEFS,
  FROST_RULES,
  DOT_KINDS,
  elementMultiplier,
  type RouteName,
  type StatusPayload,
  type Element,
  type StatusKind,
  type DotKind,
  type DotEffect,
  type DotPayload,
  type SlowPayload,
} from "../data/types.ts";
import { recordDamage } from "./stats.ts";

/** Resolved runtime frostbite payload on Towers and Projectiles (FrostPlan v2 + Phases 2–3). */
export interface FrostbitePayload {
  damagePerSecond: number;
  duration: number;
  meterPerSecond: number;
  meterPerHit: number;
  meterSpeedMultiplier: number;
}

// Canonical DoT resolution (StatusNormalizationPlan.md Phase 2): scales RAW
// dps by the source's damage multiplier and resolves frostbite meter extras
// (FROST_RULES × meterSpeedTiers[tier]). Shared by towerStats() / npcStats()
// dual-emit so the legacy and canonical shapes stay bit-identical.
function resolveDotEntry(
  kind: DotKind,
  effect: DotEffect,
  dmgMult: number,
  tier: number
): DotPayload {
  const resolved: DotPayload = {
    kind,
    damagePerSecond: effect.damagePerSecond * dmgMult,
    duration: effect.duration,
  };
  if (kind === "frostbite") {
    const meterSpeed = effect.meterSpeedTiers?.[tier] ?? 1;
    resolved.meterPerSecond = FROST_RULES.meterPerSecond * meterSpeed;
    resolved.meterPerHit = FROST_RULES.meterPerHit * meterSpeed;
    resolved.meterSpeedMultiplier = meterSpeed;
  }
  return resolved;
}

// Building/ NPC stat resolution — explicit tier-index resolution (rev8).
// Deviates from the cumulative multiplication in towerStats because
// garrisonSizes/maxEngaged are explicit per-tier arrays (one consistency
// model per system). Multipliers live on BuildingDef.upgradeTiers.
export function buildingStats(defId: string, tier: number) {
  const def = BUILDING_DEFS[defId];
  if (!def) throw new Error(`Unknown building def: ${defId}`);
  const up = tier > 0 ? def.upgradeTiers[tier - 1] : null; // Index 0 = Upgrade 0→1
  return {
    healthMultiplier: up?.healthMultiplier ?? 1,
    damageMultiplier: up?.damageMultiplier ?? 1,
    garrisonSize: def.garrisonSizes[tier],
    maxEngaged: def.maxEngaged?.[tier] ?? 1,
  };
}

// rev8 — Signatur: npcStats nimmt die BUILDING-DefId entgegen (die
// Multiplizizer liegen auf BuildingDef.upgradeTiers, NICHT auf NpcDef) und
// holt sich def.npcDefId + buildingStats(...) intern — kein rückwärtsiger
// Lookup über die NPC-DefId nötig. Alle Aufrufer kennen das Gebäude.
export function npcStats(buildingDefId: string, tier: number) {
  const def = BUILDING_DEFS[buildingDefId];
  if (!def) throw new Error(`Unknown building def: ${buildingDefId}`);
  const npc = NPC_DEFS[def.npcDefId];
  if (!npc) throw new Error(`Unknown npc def: ${def.npcDefId}`);
  const stats = buildingStats(buildingDefId, tier);
  // Canonical DoT dual-emit (StatusNormalizationPlan.md Phase 2): `dots` is
  // resolved from NpcDef.dots first, falling back to the legacy `burn` field.
  const dots: Partial<Record<DotKind, DotPayload>> = {};
  let hasDots = false;
  if (npc.dots) {
    for (const kind of DOT_KINDS) {
      const eff = npc.dots[kind];
      if (!eff) continue;
      dots[kind] = resolveDotEntry(kind, eff, stats.damageMultiplier, tier);
      hasDots = true;
    }
  }
  if (!dots.burn && npc.burn) {
    dots.burn = resolveDotEntry("burn", npc.burn, stats.damageMultiplier, tier);
    hasDots = true;
  }
  return {
    health: npc.health * stats.healthMultiplier,
    damage: npc.damage * stats.damageMultiplier,
    attackCooldown: npc.attackCooldown,
    // Reichweite pro Gebäude-Tier (Campfire wächst mit dem Upgrade);
    // Fallback = Basiswert.
    attackRange: npc.attackRangeTiers?.[tier] ?? npc.attackRange,
    // Crit stats are def-based (no tier multipliers), like the towers' —
    // resolved here so the building float panel can show the same
    // Range/Damage/Crit rows the tower panel has.
    critChance: npc.critChance,
    critBoost: npc.critBoost,
    leashRange: npc.leashRange ?? 0,
    moveSpeed: npc.moveSpeed ?? 0,
    // Plan v2 (Campfire): Ranged-Stats durchreichen. Burn-DPS skaliert mit
    // damageMultiplier wie der Direktschaden, die Duration bleibt fix.
    projectileSpeed: npc.projectileSpeed ?? 0,
    throwWindup: npc.throwWindup ?? 0,
    burn: npc.burn
      ? {
          damagePerSecond: npc.burn.damagePerSecond * stats.damageMultiplier,
          duration: npc.burn.duration,
        }
      : undefined,
    // Canonical DoT map (Phase 2 dual-emit) — mirrors the legacy burn above.
    dots: hasDots ? dots : undefined,
    // beforeScaling §5 Step 2: Npc stores no attack stats (resolved per-hit
    // by npcStats), so the element rides along here — combat systems read
    // stats.element for the ELEMENT_MATRIX matchup instead of a component
    // field. Fire-thrower NPC resolves to "fire" so its burn scales.
    element: npc.element ?? "physical",
  };
}

// Effective crit stats for a tower: def base + stacked item bonuses
// (rev9). Chance caps at 100%, boost is uncapped here — applyCritItem
// enforces the +100% bonus cap when stacking items.
export function effectiveCrit(defId: string, bonusChance: number, bonusBoost: number) {
  const def = TOWER_DEFS[defId];
  return {
    chance: Math.min(1, def.critChance + bonusChance),
    boost: def.critBoost + bonusBoost,
  };
}

export function towerStats(defId: string, tier: number) {
  const def = TOWER_DEFS[defId];
  let range = def.range;
  let cooldown = def.cooldown;
  let damage = def.payload.damage;
  // Cumulative damage multiplier tracked alongside damage (FrostPlan v2
  // Step 3): frostbite DPS scales with it like campfire burn does.
  let dmgMult = 1;
  for (let i = 0; i < tier; i++) {
    const up = def.upgradeTiers?.[i];
    if (!up) break;
    range *= up.rangeMultiplier;
    cooldown *= up.cooldownMultiplier;
    damage *= up.damageMultiplier;
    dmgMult *= up.damageMultiplier;
  }
  const payload = def.payload;
  // Frostbite resolved once (Phase 2 dual-emit): the legacy `frostbite` field
  // and the canonical `dots.frostbite` share this exact resolution.
  const frostbite: FrostbitePayload | undefined = payload.frostbite
    ? (() => {
        const meterSpeed = payload.frostbite.meterSpeedTiers?.[tier] ?? 1;
        return {
          damagePerSecond: payload.frostbite.damagePerSecond * dmgMult,
          duration: payload.frostbite.duration,
          meterPerSecond: FROST_RULES.meterPerSecond * meterSpeed,
          meterPerHit: FROST_RULES.meterPerHit * meterSpeed,
          meterSpeedMultiplier: meterSpeed,
        };
      })()
    : undefined;

  // Canonical non-DoT slow (Phase 2 dual-emit): payload.slow first, legacy
  // payload.status slow union as fallback.
  const slow: SlowPayload | undefined = payload.slow
    ? { factor: payload.slow.factor, duration: payload.slow.duration }
    : payload.status?.type === "slow"
      ? { factor: payload.status.factor, duration: payload.status.duration }
      : undefined;

  // Canonical DoT map (Phase 2 dual-emit): payload.dots first, legacy
  // payload.status burn (1:1, unscaled) and frostbite as fallbacks.
  const dots: Partial<Record<DotKind, DotPayload>> = {};
  let hasDots = false;
  if (payload.dots) {
    for (const kind of DOT_KINDS) {
      const eff = payload.dots[kind];
      if (!eff) continue;
      dots[kind] = resolveDotEntry(kind, eff, dmgMult, tier);
      hasDots = true;
    }
  }
  if (!dots.burn && payload.status?.type === "burn") {
    // Legacy payload.status burn did not scale by dmgMult — preserve 1:1.
    dots.burn = resolveDotEntry("burn", payload.status, 1, tier);
    hasDots = true;
  }
  if (!dots.frostbite && frostbite) {
    dots.frostbite = { kind: "frostbite", ...frostbite };
    hasDots = true;
  }

  return {
    range,
    cooldown,
    damage,
    kind: payload.type,
    projectileSpeed: payload.speed ?? 0,
    splashRadius: payload.radius ?? 0,
    status: payload.status
      ? payload.status.type === "burn"
        ? {
            kind: "burn" as const,
            factor: 0,
            damagePerSecond: payload.status.damagePerSecond,
            duration: payload.status.duration,
          }
        : {
            kind: "slow" as const,
            factor: payload.status.factor,
            damagePerSecond: 0,
            duration: payload.status.duration,
          }
      : undefined,
    slow,
    // Frostbite (FrostPlan v2 + Phases 2–3): RAW dps scaled by the cumulative
    // damageMultiplier (Lv1 1.2 / Lv2 1.44 / Lv3 2.016 for frost), mirroring
    // how campfire burn scales. Duration stays fixed; meter speed scales via
    // meterSpeedTiers (×1.0 / ×1.15 / ×1.30) on both passive and hit-based gain.
    frostbite,
    dots: hasDots ? dots : undefined,
    // Declarative projectile look (rev10): flows into the Tower component and
    // from there onto spawned Projectiles — registerAttack no longer switches
    // on defId, so new elemental towers stay data-only.
    projectileVisual: payload.projectileVisual,
    tracer: payload.tracer ?? false,
    // beforeScaling §5 Step 2: damage element (ELEMENT_MATRIX source side).
    // Flows into the Tower component and from there onto spawned Projectiles;
    // frost payload resolves to "ice" (see TOWER_DEFS), default "physical".
    element: payload.element ?? "physical",
  };
}

// Component definitions live on the world instance — every sim owns its own.
// (ECS ComponentDef is untyped on the data payload, same as pre-refactor.)
export interface SimComponents {
  Position: ComponentDef;
  Velocity: ComponentDef;
  Health: ComponentDef;
  Enemy: ComponentDef;
  Status: ComponentDef;
  Slow: ComponentDef;
  Freeze: ComponentDef;
  StatusResist: ComponentDef;
  Tower: ComponentDef;
  Projectile: ComponentDef;
  Movable: ComponentDef;
  Dead: ComponentDef;
  SpawnPoint: ComponentDef;
  Building: ComponentDef;
  Npc: ComponentDef;
}

export function defineComponents(world: ECSWorld): SimComponents {
  return {
    Position: world.defineComponent<{ x: number; y: number }>("Position"),
    Velocity: world.defineComponent<{ dx: number; dy: number }>("Velocity"),
    Health: world.defineComponent<{ current: number; max: number }>("Health"),
    Enemy: world.defineComponent<{
      defId: string;
      // Named route (map.routes) this enemy walks.
      route: RouteName;
      waypointIndex: number;
      reward: number;
      damage: number;
      statusResistance: number;
      // Flat armor (defense): subtracted from EVERY direct hit in applyHit
      // (after the element matchup), rounded up + floored at 1; DoT ticks
      // (burn/frostbite) are exempt. Wave-scaled at spawn (enemyWaveDefense,
      // data/scaling.ts). Written by waveSpawner / spawnTestEnemy.
      defense: number;
      // Freeze-Immunität (FrostPlan v2): wird NUR beim Freeze-Trigger-Wurf
      // (frost.ts) gegen immuneChance gewürfelt — keine Wellen-Skalierung
      // (DebugPanel „Fixed“-Tabelle). Fehlte bis Step 10: frost.ts liest das
      // Feld, aber niemand schrieb es → `next() >= undefined` ist immer
      // false, d. h. ein Freeze konnte nie landen (nur resist-Branch).
      immuneChance: number;
      speed: number;
      // An welchen NPC dieser Feind gebunden ist (null = frei). Schreibquellen:
      // blockerCombatSystem (Phase 2, Guard-Registry-Bind) UND aggroEnemyOnNpc
      // (Retaliation: Raider-Meelee / Ember-Treffer in MELEE_ENGAGE_RANGE).
      // movement + blockerCombatSystem (Phase 3) lesen und lösen nur.
      engagedNpcId: number | null;
      // Attack-Tick gegen den gebundenen NPC (Spawn = 0).
      meleeTimer: number;
      // Render-Trigger (Variant B): hochgezählt, sobald ein Nahkampfschlag
      // auf den NPC trifft (systems/buildings.ts Phase 3). Der Renderer
      // diffed die Sequenz pro Feind und löst Ausfall + Slash-FX aus —
      // exakt pro Angreifer, ohne per-Monster-Animationen.
      meleeSeq: number;
      // Direct-hit attribution (rev9, see HitElement in data/types): each
      // direct hit bumps hitSeq and records its element; DoT ticks leave
      // both untouched so the render layer can diff hitSeq.
      hitSeq: number;
      hitElement: number;
      // 1 = the direct hit that bumped hitSeq crits (rev9, popup coloring).
      hitCrit: number;
      // beforeScaling §5 Step 2: damage element of this enemy (target side of
      // ELEMENT_MATRIX). Written at spawn from EnemyDef.element ?? "physical"
      // (waveSpawner / spawnTestEnemy); read by applyHit / frost systems.
      element: Element;
      // Hard per-status immunities (beforeScaling §2) — copied from
      // EnemyDef.statusImmunities at spawn; checked before burn/slow/frostbite
      // application in applyHit. Absent = no hard immunities.
      statusImmunities?: StatusKind[];
      // -1 resisted / 0 neutral / 1 super-effective (beforeScaling §5 Step 2):
      // set by applyHit from elementMultiplier; forwarded to SnapshotEnemy and
      // SnapshotDeath so damagePopups can render the cue without re-looking-up
      // the ELEMENT_MATRIX. Written in Step 4; render in Steps 6–7.
      hitEffectiveness: -1 | 0 | 1;
    }>("Enemy"),
    Status: world.defineComponent<{
      // Burn-only since the FrostPlan v2 split (Step 2): slow lives in its own
      // `Slow` component so burn + slow + freeze coexist (Mechanics §7).
      kind: "burn";
      factor: number;
      damagePerSecond: number;
      remaining: number;
      // Nur burn (Plan v2 2c): Quellen-IDs (NPC-IDs), max.
      // BURN_RULES.maxStacks verschieden, 0 = frei. Stack-DPS =
      // Basis-DPS × Anzahl unterschiedlicher Quellen.
      sources?: number[];
    }>("Status"),
    // Split out of Status (FrostPlan v2 Step 2): slow no longer shares a slot
    // with burn. Resistance is already baked into `factor` at apply time.
    Slow: world.defineComponent<{
      // Slow strength (0..1) — remaining > 0 counts as slowed regardless of
      // factor (a factor-0 slow from res 1.0 still gates frostbite).
      factor: number;
      // Seconds left; deleted at <= 0 by the early-tick Slow system.
      remaining: number;
    }>("Slow"),
    // Frostbite / freeze state (FrostPlan v2 Step 3). Countdown timers,
    // keine absoluten Zeitstempel — GameContext hat keine Sim-Uhr.
    Freeze: world.defineComponent<{
      // RAW frostbite dps (statusResistance wird bei jedem Tick angewandt).
      damagePerSecond: number;
      // Frostbite-Restzeit in s (Refresh bei jedem Treffer).
      remaining: number;
      // Freeze-Fortschritt 0..1; bei >= 1 wird gegen immuneChance gewürfelt.
      meter: number;
      // Passive Meter-Rate (FrostPlan Phase 3): höchster aktiver Turm gewinnt
      // (Math.max); Basis = FROST_RULES.meterPerSecond (0.12/s).
      meterPerSecond: number;
      // Sekunden bis Auftauen (>= 0 = FROZEN, Harstop).
      frozenFor: number;
      // Fenster ohne Meter-Wachstum: nach einem Freeze (Thaw) UND nach
      // gescheitertem Freeze-Roll (Resist-Lockout) — max()-Semantik.
      thawFor: number;
      // Wird bei GESCHEITERTEM Freeze-Roll hochgezählt (Render-Cue).
      resistSeq: number;
    }>("Freeze"),
    // Soft-status resist state (FrostPlan v2 Phase 4) — a DEDICATED component
    // on purpose: lockouts must NOT live inside Status/Slow (ghost-component
    // trap — every reader checks e.has(Status/Slow) for the aura/icon logic).
    // Added lazily on the first resisted roll and NEVER removed: the seq
    // counters have to survive for the render's snapshot diff.
    StatusResist: world.defineComponent<{
      // Sekunden bis ein FRISCHER Slow-Angewurf erneut würfeln darf
      // (0 = bereit). Ein gescheiterter Wurf setzt SOFT_STATUS_RULES.resistLockout.
      slowLockout: number;
      // Per-Source-Burn-Lockouts (Campfire "roll per open slot"): jeder
      // Werfer würfelt und sperrt UNABHÄNGIG — ein fehlgeschlagener Ignite
      // blockiert die anderen Slots nie. { id: Source-Entity-ID, t: Restsekunden }.
      burnLockouts: { id: number; t: number }[];
      // Render-Cue-Zähler (entitySync diffed → slate-blue / warm-ash Sparks).
      slowResistSeq: number;
      burnResistSeq: number;
    }>("StatusResist"),
    Tower: world.defineComponent<{
      defId: string;
      tier: number;
      cooldownTimer: number;
      targetId: number | null;
      recoil: number;
      range: number;
      cooldown: number;
      damage: number;
      kind: "projectile" | "beam" | "aoe";
      projectileSpeed: number;
      splashRadius: number;
      status?: StatusPayload;
      // Frostbite-DoT (FrostPlan v2 + Phases 2–3), von towerStats gescaled.
      frostbite?: FrostbitePayload;
      // Canonical DoT & slow payloads (StatusNormalizationPlan.md Phase 3).
      // Coexist with legacy `status` / `frostbite` until Phase 6.
      dots?: Partial<Record<DotKind, DotPayload>>;
      slow?: SlowPayload;
      // Declarative projectile look (rev10), von towerStats durchgereicht —
      // ersetzt den alten defId-Switch in registerAttack.
      projectileVisual?: string;
      tracer?: boolean;
      targeting: "first" | "strongest" | "closest" | "last";
      // Crit-item bonuses stacked onto this tower (rev9; applyCritItem in
      // build.ts). Effective stats: see effectiveCrit().
      critBonusChance: number;
      critBonusBoost: number;
      // Damage element (ELEMENT_MATRIX source side), from towerStats()
      // (payload.element ?? "physical"). Flows onto spawned Projectiles and
      // into registerAttack's beam applyHit call (beforeScaling Step 4).
      element: Element;
    }>("Tower"),
    Projectile: world.defineComponent<{
      targetId: number | null;
      targetX?: number;
      targetY?: number;
      speed: number;
      damage: number;
      radius: number;
      kind: "projectile" | "beam" | "aoe";
      visual: string;
      tracer: boolean;
      // Rolled at launch (registerAttack); damage already includes the boost.
      crit: boolean;
      // IDs der werfenden Entität für Burn-Stacks pro Quelle (Plan v2 2c):
      // NPC-IDs (Campfire) UND Turm-Entitäts-IDs (rev10 — Türme feuern mit
      // tower.id > 0, damit ein Brand-Payload pro Turm stapelt statt mit dem
      // 0-Sentinel zu kollidieren). Melee/Direkttreffer ohne Quelle: 0.
      sourceId: number;
      status?: StatusPayload;
      // Frostbite-DoT (FrostPlan v2 + Phases 2–3): RAW dps, Dauer + Meter-Raten,
      // von towerStats gescaled.
      frostbite?: FrostbitePayload;
      // Canonical DoT & slow payloads (StatusNormalizationPlan.md Phase 3).
      // Coexist with legacy `status` / `frostbite` until Phase 6.
      dots?: Partial<Record<DotKind, DotPayload>>;
      slow?: SlowPayload;
      // Damage element of this shot (ELEMENT_MATRIX source side), copied from
      // the Tower component in registerAttack (beforeScaling Step 4). Read
      // by projectile.ts resolveImpact — which routes through applyHit.
      element: Element;
    }>("Projectile"),
    Movable: world.defineComponent<null>("Movable"),
    Dead: world.defineComponent<null>("Dead"),
    SpawnPoint: world.defineComponent<{ mapId: string }>("SpawnPoint"),
    Building: world.defineComponent<{
      defId: string;
      tier: number;
      // Nur LEBENDE Garnison-IDs (garrisonSystem filtert zu Tickbeginn).
      npcIds: number[];
      blockerTileIdx: number | null;
      // Für Refund/Save: investiertes Gold inkl. Upgrades.
      totalInvested: number;
      // Wärme-Revive-Timer (Plan v2 2d): Sekunden, seit ein Garnison-Slot
      // leer ist (nur Campfire mit warmth-Def relevant).
      warmthReviveT: number;
    }>("Building"),
    Npc: world.defineComponent<{
      defId: string;
      buildingId: number;
      // Plan v2: "ranged" = Campfire-Werfer (Windup + Projektil + Burn).
      mode: "blocker" | "attacker" | "ranged";
      // Startet bei 0 (sofort schlagbereit), wird nach jedem Treffer auf
      // attackCooldown gesetzt und zählt per attackTimer -= dt herunter.
      attackTimer: number;
      targetId: number | null;
      // Nur ranged (Plan v2 2b): Sekunden bis zum Wurf-Release (0 = keiner)
      // und das gemerkte Ziel; der Windup startet, wenn attackTimer <= 0 ist.
      pendingThrow: number;
      throwTargetId: number | null;
      homeX: number;
      homeY: number;
      facingX: number;
      facingY: number;
      // Abgeleiteter State: wird zu Tickbeginn von blockerCombatSystem neu
      // aus den lebenden gebundenen Feinden gezählt. Niemand sonst schreibt.
      engaged: number;
    }>("Npc"),
  };
}

// --- Early-Tick Systems ---------------------------------------------------
// Registered per world (were module-level singleton registrations before).

export function defineEarlyTickSystems(world: ECSWorld, c: SimComponents) {
  const { Position, Velocity, Tower, Health, Status, Slow, Dead, Enemy, StatusResist } = c;

  // Advance every movable entity along its velocity vector.
  world.defineSystem(
    (entities, { dt }) => {
      for (const e of entities) {
        const pos = e.get(Position);
        const vel = e.get(Velocity);
        pos.x += vel.dx * dt;
        pos.y += vel.dy * dt;
      }
    },
    { with: [Position, Velocity] }
  );

  // Tick down cooldowns on towers.
  world.defineSystem(
    (entities, { dt }) => {
      for (const e of entities) {
        const t = e.get(Tower);
        if (t.cooldownTimer > 0) t.cooldownTimer = Math.max(0, t.cooldownTimer - dt);
        // Decay firing recoil so the render layer can squash the turret on shot.
        if (t.recoil > 0) t.recoil = Math.max(0, t.recoil - dt * 6);
      }
    },
    { with: [Tower] }
  );

  // Tick status effects on enemies (burn-only since the Slow split).
  world.defineSystem(
    (entities, { dt, ctx }) => {
      for (const e of entities) {
        const s = e.get(Status);
        s.remaining -= dt;
        if (s.damagePerSecond > 0) {
          // DoT element scaling (beforeScaling Step 5): burn is FIRE-element
          // damage, so the ELEMENT_MATRIX matchup applies at TICK time — same
          // rule as direct hits (documented next to FROST_RULES). Non-enemy
          // targets (none today) degrade to neutral instead of NaN.
          const en = e.has(Enemy) ? e.get(Enemy) : null;
          const mult = en ? elementMultiplier("fire", en.element) : 1;
          const tick = s.damagePerSecond * mult * dt;
          e.get(Health).current -= tick;
          // Run stats (docs/RunStatsPlan.md §3): burn DoT only counts on enemies.
          if (en && ctx) recordDamage(ctx.stats, tick, "fire", "burn");
        }
        if (s.remaining <= 0) e.delete(Status);
      }
    },
    { with: [Status, Health], without: [Dead] }
  );

  // Tick the Slow component (FrostPlan v2 Step 2): countdown + delete on
  // expiry, no damage. Symmetric to the burn tick above.
  world.defineSystem(
    (entities, { dt }) => {
      for (const e of entities) {
        const s = e.get(Slow);
        s.remaining -= dt;
        if (s.remaining <= 0) e.delete(Slow);
      }
    },
    { with: [Slow], without: [Dead] }
  );

  // Tick soft-status resist lockouts (FrostPlan v2 Phase 4): countdown the
  // slow lockout and prune expired per-source burn lockouts. The component
  // itself is NEVER removed — the seq counters must survive for the render's
  // snapshot diff (removing + re-adding would reset them and false-fire cues).
  world.defineSystem(
    (entities, { dt }) => {
      for (const e of entities) {
        const sr = e.get(StatusResist);
        if (sr.slowLockout > 0) sr.slowLockout = Math.max(0, sr.slowLockout - dt);
        if (sr.burnLockouts.length > 0) {
          let w = 0;
          for (let i = 0; i < sr.burnLockouts.length; i++) {
            const b = sr.burnLockouts[i];
            b.t -= dt;
            if (b.t > 0) sr.burnLockouts[w++] = b;
          }
          sr.burnLockouts.length = w;
        }
      }
    },
    { with: [StatusResist], without: [Dead] }
  );
}