// Sim-Systeme für Gebäude-Garnisonen (rev8, Abschnitt 2.3):
//   garrisonSystem     — Revive/Auffüllung nur bei Wellenstart-Rising-Edge
//   npcCombatSystem    — Wächter blocken (gebundener Feind), Söldner leaschen
//   blockerCombatSystem — Blocker-Registry-Bind/Unbind + Melee gegen Wächter
//
// System-Reihenfolge in index.ts: garrison → npcCombat → blockerCombat →
// movement → targeting → attack → projectile → waveSpawner → cleanup.
import type { ECSWorld } from "../ecs.ts";
import type { SimComponents } from "../world.ts";
import type { BlockerRegistry } from "../blockers.ts";
import { firstFreeGuard, probeAheadTile, pruneStaleBlockers } from "../blockers.ts";
import { npcStats, buildingStats } from "../world.ts";
import { ENEMY_DEFS, NPC_DEFS, mapRoutes, type RouteName } from "../../data/types.ts";
import { applyHit, aggroEnemyOnNpc } from "./attack.ts";
import { spawnNpcForBuilding } from "../buildings.ts";

// --- garrisonSystem ---------------------------------------------------------

/**
 * Revive/Auffüllung NUR bei Wellenstart-Rising-Edge
 * (ctx.waveActive && !prevWaveActive) — nie pro Tick. Das verhindert den
 * Unbesiegbarkeits-Bug (Wächter würde mitten in der Welle full-healen) UND
 * den Doppel-Spawn vor Welle 1 (placeBuilding hat die Garnison bereits
 * gespawnnt; npcIds.length ist unverändert, solange niemand starb).
 *
 * Zusätzlich: npcIds wird zu jedem Tickbeginn auf lebende Entities gefiltert
 * (garrisonSystem läuft VOR cleanup, da sonst die Liste Ghost-IDs behielt und
 * firstFreeGuard die Registry-Lebenszyklus-Annahme verletzen würde).
 *
 * Generation-Check: Nach Match-Neustart (world.clear → generation++) wird das
 * Rising-Edge-Flag zurückgesetzt, damit ein Mid-Wave-Restart nicht als
 * Wellenstart-Rising-Edge interpretiert wird (kein Revive/Doppel-Spawn vor
 * Welle 1). Die Registry wird NICHT blind geleert, sondern nur um stale
 * Einträge bereinigt (Entity fehlt / ist kein Gebäude / tot) — ein vor dem
 * ersten Tick nach dem Reset neu platziertes Gebäude behält seinen Eintrag.
 */
export function registerGarrison(
  world: ECSWorld,
  c: SimComponents,
  blockers: BlockerRegistry
) {
  const { Building, Dead } = c;
  let prevWaveActive = false;
  let lastGen = world.generation;

  world.defineSystem(
    (entities, { ctx }) => {
      if (world.generation !== lastGen) {
        lastGen = world.generation;
        pruneStaleBlockers(world, c, blockers);
        prevWaveActive = false;
      }
      const rising = ctx.waveActive && !prevWaveActive;
      prevWaveActive = ctx.waveActive;

      for (const b of entities) {
        const bu = b.get(Building);
        // npcIds auf lebende Entities filtern.
        bu.npcIds = bu.npcIds.filter((id: number) => {
          const npc = world.getEntity(id);
          return npc != null && !npc.has(Dead);
        });
        if (!rising) continue;
        // Wellenstart: nur FEHLENDE Slots auffüllen (Revive + Lv3-Slot 2).
        const want = buildingStats(bu.defId, bu.tier).garrisonSize;
        while (bu.npcIds.length < want) {
          if (!spawnNpcForBuilding(world, ctx, c, b)) break;
        }
      }
    },
    { with: [Building] }
  );
}

// --- npcCombatSystem --------------------------------------------------------

/**
 * Pro lebendem NPC: attackTimer -= dt; dann je nach Mode:
 *
 * blocker  — Ziel-Suche bevorzugt den gebundenen Feind
 *            (enemy.engagedNpcId === npc.id); sonst nächster Feind in 1.2
 *            Tiles. Gebundene Feinde stehen 0.6–0.85 Tiles vor dem Blocker-
 *            Tile (diagonal bis ~1.05) und werden UNABHÄNGIG von attackRange
 *            angegriffen.
 * attacker — nächster Feind in leashRange (2.2) um (homeX, homeY): Laufen
 *            Richtung Feind (Positions-Integration im System, kein Velocity-
 *            Comp), in attackRange schlagen; ohne Ziel zurück zum Heimpunkt.
 *            Retaliation-Aggro: ein getroffener Feind in Nahkampf-Reichweite
 *            bindet an GENAU diesen Söldner (aggroEnemyOnNpc) und schlägt
 *            zurück — der Feind verlässt seinen Weg nie.
 *
 * Hinweis blocker: Guards aggren bewusst NICHT zurück — deren Bind-Flow
 * läuft exklusiv über die Blocker-Registry (Phase 2) mit Engage-Cap; ein
 * zurückgeaggroter Treffer würde das getestete "Feinde laufen frei vorbei"
 * -Verhalten bei vollem Cap brechen.
 */
export function registerNpcCombat(world: ECSWorld, c: SimComponents) {
  const { Npc, Health, Position, Enemy, Dead, Building, Projectile, Velocity, Movable } = c;

  world.defineSystem(
    (entities, { dt, ctx }) => {
      // Overkill-Schutz (Plan v2 2b): pro Gegner vorgerechneter Schaden, der
      // dessen HP-Pool schon bindet — im Flug (Projektil) und in Windup
      // (NPC). Wird während der Schleife live aktualisiert, damit mehrere
      // Werfer im selben Tick nicht alle auf denselben fast-toten Feind
      // loslassen.
      const reserved = new Map<number, number>();
      const reserveDamage = (id: number, dmg: number) =>
        reserved.set(id, (reserved.get(id) ?? 0) + dmg);
      for (const p of world.query(Projectile)) {
        const proj = p.get(Projectile);
        if (proj.targetId != null) reserveDamage(proj.targetId, proj.damage);
      }
      for (const other of world.query(Npc)) {
        if (other.has(Dead)) continue;
        const on = other.get(Npc);
        if (on.pendingThrow <= 0 || on.throwTargetId == null) continue;
        const ob = world.getEntity(on.buildingId);
        if (!ob || ob.has(Dead) || !ob.has(Building)) continue;
        const bd = ob.get(Building);
        reserveDamage(on.throwTargetId, npcStats(bd.defId, bd.tier).damage);
      }

      for (const npc of entities) {
        const n = npc.get(Npc);
        if (npc.has(Dead)) continue;

        // attackTimer-Konvention (rev4): startet bei 0, nach Treffer auf
        // cooldown gesetzt, zählt hier herunter.
        if (n.attackTimer > 0) n.attackTimer = Math.max(0, n.attackTimer - dt);

        const building = world.getEntity(n.buildingId);
        if (!building || building.has(Dead)) continue;
        const b = building.get(Building);
        const stats = npcStats(b.defId, b.tier);
        const pos = npc.get(Position);

        if (n.mode === "blocker") {
          const tileIdx = b.blockerTileIdx;
          const gx = tileIdx != null ? ctx.tileCenterX[tileIdx] : pos.x;
          const gy = tileIdx != null ? ctx.tileCenterY[tileIdx] : pos.y;

          // Ziel: bevorzugt der an DIESÜN gebundene Feind, sonst der nächste
          // Feind in 1.2 Tiles um den Blocker (für Facing/Anvisieren).
          let target: any = null;
          let targetDist = 0;
          let boundTarget = false;
          for (const en of world.query(Enemy, Position)) {
            if (en.has(Dead)) continue;
            const e = en.get(Enemy);
            const ep = en.get(Position);
            const d = Math.hypot(ep.x - gx, ep.y - gy);
            if (e.engagedNpcId === npc.id) {
              target = en;
              targetDist = d;
              boundTarget = true;
              break;
            }
            if (target == null && d <= 1.2) {
              target = en;
              targetDist = d;
            }
          }

          if (target != null) {
            const ep = target.get(Position);
            const tx = ep.x - pos.x;
            const ty = ep.y - pos.y;
            const td = Math.hypot(tx, ty) || 1;
            n.facingX = tx / td;
            n.facingY = ty / td;
            n.targetId = target.id;
            // Gebundene Feinde werden immer getroffen (sie stehen fest);
            // freie Feinde nur in attackRange.
            const inRange = boundTarget
              ? targetDist <= 1.35 // Break-Hysterese-Grenze
              : targetDist <= stats.attackRange;
            if (inRange && n.attackTimer <= 0) {
              // rev9: Guard-Crit pro Schlag (NpcDef critChance/critBoost).
              const npcDef = NPC_DEFS[n.defId];
              const isCrit = npcDef.critChance > 0 && ctx.rng.next() < npcDef.critChance;
              applyHit(
                c,
                target,
                isCrit ? stats.damage * npcDef.critBoost : stats.damage,
                // Element (beforeScaling Step 5): NPC damage element from
                // npcStats — guard/raider resolve to "physical" today.
                stats.element,
                // Canonical DoT + slow (StatusNormalizationPlan.md Phase 3):
                // NPC melee carries neither yet.
                null,
                null,
                isCrit,
                ctx
              );
              n.attackTimer = stats.attackCooldown;
              // KEIN aggroEnemyOnNpc hier: Guards binden exklusiv über die
              // Registry (Engage-Cap); ein Treffer darf den "frei vorbeilaufen-
              // den"-Feind nicht binden (siehe sim.test "engage cap = 1").
            }
          } else {
            n.targetId = null;
          }
        } else if (n.mode === "attacker") {
          // --- attacker (Outpost-Söldner, Leash-Targeting) ---
          const homeDist = Math.hypot(pos.x - n.homeX, pos.y - n.homeY);
          let target: any = null;
          let targetDist = 0;
          for (const en of world.query(Enemy, Position)) {
            if (en.has(Dead)) continue;
            const ep = en.get(Position);
            // Leash: nur Feinde, die (noch) in leashRange um den Heimpunkt
            // sind, werden verfolgt.
            const hd = Math.hypot(ep.x - n.homeX, ep.y - n.homeY);
            if (hd > stats.leashRange) continue;
            const d = Math.hypot(ep.x - pos.x, ep.y - pos.y);
            if (target == null || d < targetDist) {
              target = en;
              targetDist = d;
            }
          }

          if (target != null) {
            const ep = target.get(Position);
            const tx = ep.x - pos.x;
            const ty = ep.y - pos.y;
            const td = Math.hypot(tx, ty) || 1;
            n.facingX = tx / td;
            n.facingY = ty / td;
            n.targetId = target.id;
            if (targetDist <= stats.attackRange) {
              if (n.attackTimer <= 0) {
                // rev9: Outpost-Söldner critten wie die Türme.
                const npcDef = NPC_DEFS[n.defId];
                const isCrit = npcDef.critChance > 0 && ctx.rng.next() < npcDef.critChance;
                applyHit(
                  c,
                  target,
                  isCrit ? stats.damage * npcDef.critBoost : stats.damage,
                  // Element (beforeScaling Step 5): NPC damage element from
                  // npcStats — outpost mercenaries are "physical" today.
                  stats.element,
                  // Canonical DoT + slow (StatusNormalizationPlan.md Phase 3):
                  // NPC melee carries neither yet.
                  null,
                  null,
                  isCrit,
                  ctx
                );
                n.attackTimer = stats.attackCooldown;
                // Retaliation-Aggro: der geschlagene Feind (in Nahkampf-
                // Reichweite, lebt noch) bindet an GENAU diesen Söldner und
                // schlägt ab dem nächsten Tick zurück (blockerCombat Phase 3).
                aggroEnemyOnNpc(c, target, npc);
              }
            } else {
              // Laufen Richtung Feind — Position direkt, ohne Velocity-Comp.
              pos.x += (tx / td) * stats.moveSpeed * dt;
              pos.y += (ty / td) * stats.moveSpeed * dt;
            }
          } else {
            n.targetId = null;
            // Zurück zum Heimpunkt (direkte Positions-Integration).
            if (homeDist > 0.02) {
              const hx = (n.homeX - pos.x) / homeDist;
              const hy = (n.homeY - pos.y) / homeDist;
              n.facingX = hx;
              n.facingY = hy;
              pos.x += hx * stats.moveSpeed * dt;
              pos.y += hy * stats.moveSpeed * dt;
            }
          }
        } else {
          // --- ranged (Campfire-Werfer, Plan v2 2b) ---
          // Steht auf dem Slot, läuft nie; Windup → Projektil mit Burn.
          // 1) Release: gemerktes Ziel (throwTargetId) hat einen Windup —
          //    pendingThrow runterzählen. Bei <= 0: Ziel lebt → Projektil
          //    spawnen (mit Vorhalt); Ziel tot → Wurf verfällt, der Cooldown
          //    läuft einfach weiter.
          if (n.throwTargetId != null) {
            n.pendingThrow -= dt;
            if (n.pendingThrow <= 0) {
              n.pendingThrow = 0;
              const tgt = world.getEntity(n.throwTargetId);
              n.throwTargetId = null;
              if (tgt && tgt.has(Enemy) && tgt.has(Position) && !tgt.has(Dead)) {
                const tp = tgt.get(Position);
                const tv = tgt.has(Velocity) ? tgt.get(Velocity) : null;
                // Vorhalt: Flugzeit × Gegner-Velocity als Start-Richtung —
                // das Projektil homt danach trotzdem auf targetId.
                const flight =
                  Math.hypot(tp.x - pos.x, tp.y - pos.y) / (stats.projectileSpeed || 1);
                const aimX = tp.x + (tv?.dx ?? 0) * flight;
                const aimY = tp.y + (tv?.dy ?? 0) * flight;
                let dx = aimX - pos.x;
                let dy = aimY - pos.y;
                const d = Math.hypot(dx, dy) || 1;
                dx /= d;
                dy /= d;
                // Crit pro Wurf (bei Release), wie die Nahkampf-NPCs.
                const npcDef = NPC_DEFS[n.defId];
                const isCrit = npcDef.critChance > 0 && ctx.rng.next() < npcDef.critChance;
                const p = world.createEntity();
                // Spawn 0.2 Tiles vor dem Werfer in Zielrichtung (der Render
                // zieht den Start per handWorld sauber in die Hand).
                p.add(Position, { x: pos.x + dx * 0.2, y: pos.y + dy * 0.2 });
                p.add(Velocity, { dx: dx * stats.projectileSpeed, dy: dy * stats.projectileSpeed });
                p.add(Projectile, {
                  targetId: tgt.id,
                  targetX: aimX,
                  targetY: aimY,
                  speed: stats.projectileSpeed,
                  damage: isCrit ? stats.damage * npcDef.critBoost : stats.damage,
                  radius: 0,
                  kind: "projectile",
                  // Ember-Visual (Schritt 3): der Render zieht den Start per
                  // handWorld in die Hand und legt Bogen + Glut-Schweif dazu.
                  visual: "ember",
                  tracer: false,
                  sourceId: npc.id,
                  crit: isCrit,
                  // Damage element (beforeScaling Step 4): the thrower NPC
                  // resolves to "fire" via npcStats — ember hits carry it
                  // into resolveImpact -> applyHit (ELEMENT_MATRIX source
                  // side; burn attribution stays FIRE via toHitElement).
                  element: stats.element,
                  // Canonical DoT (StatusNormalizationPlan.md Phase 3):
                  // resolveImpact reads dots/slow; npcStats has no slow.
                  dots: stats.dots,
                });
                p.add(Movable, null);
              }
            }
          }

          // 2) Zielwahl wie attacker, aber mit Overkill-Schutz: Gegner, deren
          //    HP durch gebundenen Schaden (im Flug/Windup) <= 0 geht, nur
          //    überspringen, wenn es andere Ziele gibt.
          let target: any = null;
          let targetDist = 0;
          let fallback: any = null;
          let fallbackDist = 0;
          for (const en of world.query(Enemy, Position)) {
            if (en.has(Dead)) continue;
            const ep = en.get(Position);
            const d = Math.hypot(ep.x - pos.x, ep.y - pos.y);
            if (d > stats.attackRange) continue;
            const hp = en.has(Health) ? en.get(Health).current : 0;
            if (hp - (reserved.get(en.id) ?? 0) > 0) {
              if (target == null || d < targetDist) {
                target = en;
                targetDist = d;
              }
            } else if (fallback == null || d < fallbackDist) {
              fallback = en;
              fallbackDist = d;
            }
          }
          if (target == null) target = fallback;

          if (target != null) {
            const ep = target.get(Position);
            const tx = ep.x - pos.x;
            const ty = ep.y - pos.y;
            const td = Math.hypot(tx, ty) || 1;
            n.facingX = tx / td;
            n.facingY = ty / td;
            n.targetId = target.id;
            // 3) Windup starten statt sofort feuern: attackTimer geht auf
            //    Cooldown (Snapshot-attacking springt → Wurf-Animation), das
            //    Projektil folgt throwWindup Sekunden später. Die Reservierung
            //    wird live gesetzt, damit andere Werfer im selben Tick ausweichen.
            if (n.attackTimer <= 0 && n.throwTargetId == null) {
              n.pendingThrow = stats.throwWindup;
              n.throwTargetId = target.id;
              n.attackTimer = stats.attackCooldown;
              reserved.set(target.id, (reserved.get(target.id) ?? 0) + stats.damage);
            }
          } else {
            n.targetId = null;
          }
        }
      }
    },
    { with: [Npc, Health], without: [Dead] }
  );
}

// --- blockerCombatSystem ----------------------------------------------------

/**
 * Verwaltet den Lebenszyklus der Feind-Bindings und den Nahkampf der Feinde
 * gegen die Wächter. Drei Phasen (rev8, 2.3):
 *
 * 1. Counter-Reset: Alle Npc.engaged = 0, dann Neuzählung aus den LEBENDEN,
 *    gebundenen Feinden (NUR wenn der gemerkte NPC noch lebt — sonst zählen
 *    die Toten nicht und der nächste Wächter wird sofort gebunden: der
 *    "Ghost-Lock"-Bug aus dem 3-Feinde-Test ist damit strukturell
 *    ausgeschlossen).
 * 2. Binden: Ungebundene lebende Feinde → probeAheadTile → Registry-Lookup →
 *    buildingAt → firstFreeGuard → gebunden.
 * 3. Melee: gebundene Feinde ticken meleeTimer, schlagen den Wächter
 *    (ENEMY_DEFS[defId].meleeDamage), und lösen sich, wenn der Wächter tot
 *    ist ODER die Distanz > 1.35 Tiles ist (Break-Hysterese gegen Zucken).
 */
export function registerBlockerCombat(world: ECSWorld, c: SimComponents, blockers: BlockerRegistry) {
  const { Npc, Position, Enemy, Dead } = c;

  world.defineSystem(
    (entities, { dt, ctx }) => {
      const routes = mapRoutes(ctx.map);
      // --- Phase 1: Counter-Reset + Neuzählung ---
      for (const npc of world.query(Npc)) {
        if (!npc.has(Dead)) npc.get(Npc).engaged = 0;
      }
      for (const en of entities) {
        if (en.has(Dead)) continue;
        const e = en.get(Enemy);
        if (e.engagedNpcId == null) continue;
        const npc = world.getEntity(e.engagedNpcId);
        if (npc && !npc.has(Dead)) npc.get(Npc).engaged++;
      }

      // --- Phase 2: Binden neuer Feinde ---
      for (const en of entities) {
        if (en.has(Dead)) continue;
        const e = en.get(Enemy);
        if (e.engagedNpcId != null) continue;
        const pos = en.get(Position);
        // Waypoint-Ziel mit Clamp (waypointIndex kann über last hinaus).
        const route = routes[e.route as RouteName] ?? routes.mid;
        const last = route.length - 1;
        const wpIdx = route[Math.min(e.waypointIndex, last)];
        const probeIdx = probeAheadTile(ctx.map, pos, wpIdx, ctx.tileCenterX, ctx.tileCenterY);
        if (probeIdx < 0) continue;
        const buildingId = blockers.get(probeIdx);
        if (buildingId == null) continue;
        const building = world.getEntity(buildingId);
        if (!building || building.has(Dead)) continue;
        const npc = firstFreeGuard(building, world, c);
        if (npc == null) continue;
        e.engagedNpcId = npc.id;
        e.meleeTimer = 0;
        // Direkt mitzählen, damit zwei Feinde im selben Tick nicht beide
        // denselben (noch nicht aufgezählten) Wächter binden.
        npc.get(Npc).engaged++;
      }

      // --- Phase 3: Melee der gebundenen Feinde + Break-Regeln ---
      for (const en of entities) {
        if (en.has(Dead)) continue;
        const e = en.get(Enemy);
        if (e.engagedNpcId == null) continue;
        const npc = world.getEntity(e.engagedNpcId);
        const enPos = en.get(Position);

        // Break: Wächter tot ODER zu weit weg (Hysterese 1.35 Tiles).
        if (!npc || npc.has(Dead)) {
          e.engagedNpcId = null;
          continue;
        }
        const npcPos = npc.get(Position);
        if (Math.hypot(enPos.x - npcPos.x, enPos.y - npcPos.y) > 1.35) {
          e.engagedNpcId = null;
          continue;
        }

        // Melee-Tick gegen den Wächter.
        const melee = ENEMY_DEFS[e.defId];
        e.meleeTimer -= dt;
        if (e.meleeTimer <= 0) {
          e.meleeTimer = melee.meleeCooldown;
          // Enemy→NPC melee stays PHYSICAL until elemental enemies ship
          // (beforeScaling Step 5): the target is an NPC (no Enemy comp), so
          // the matchup would be neutral anyway — explicit for the required
          // applyHit param.
          applyHit(c, npc, melee.meleeDamage, "physical", null, null, false, ctx);
          // Render-Trigger (Variant B): der Renderer diffed meleeSeq pro
          // Feind und spielt Ausfall-in-Ziel + Slash-FX — exakt pro Angreifer.
          e.meleeSeq++;
        }
      }
    },
    { with: [Enemy, Position], without: [Dead] }
  );
}