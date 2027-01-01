// Read-only snapshot of the sim world for the render layer (Phase 2.4,
// instance-based since 3.2). Lives in sim/ (not render/) so the dependency
// direction stays correct: sim knows nothing about render, render consumes
// the SimSnapshot type from data/types.ts and never touches ECS component
// stores directly.
import type { Sim } from "./sim.ts";
import type { GameContext } from "./context.ts";
import { npcStats, buildingStats } from "./world.ts";
import { DOT_KINDS, type DotKind } from "../data/types.ts";
import type {
  SimSnapshot,
  SnapshotEnemy,
  SnapshotProjectile,
  SnapshotTower,
  SnapshotBuilding,
  SnapshotNpc,
} from "../data/types.ts";

/**
 * Flatten the world into plain value snapshots. Mirrors exactly what the
 * render loops used to read inline: dead enemies excluded, tower targets
 * resolved to positions (living targets only), DoT state narrowed to the
 * per-kind `dots` record the visuals use (§3.5).
 */
export function buildSnapshot(sim: Sim, ctx: GameContext): SimSnapshot {
  const { world } = sim;
  const {
    Position,
    Enemy,
    Projectile,
    Tower,
    Movable,
    Dead,
    Dots,
    Slow,
    Freeze,
    StatusResist,
    Health,
    Velocity,
    Building,
    Npc,
  } = sim.comps;
  const enemies: SnapshotEnemy[] = [];
  for (const e of world.query(Enemy, Movable, Position)) {
    if (e.has(Dead)) continue;
    const pos = e.get(Position);
    const health = e.get(Health);
    // Cached once per enemy (rev10): the loop used to call e.get(Enemy) six
    // times (defId + the five attribution fields below).
    const en = e.get(Enemy);
    // Phase 5 (StatusNormalizationPlan.md §3.5): ONE `dots` record built from
    // the parallel `Dots` arrays. Stack counting is a plain loop (no `.filter`
    // allocation) and the record is only created when an entry survives.
    // ComponentDef payloads are untyped (ecs.ts) — narrow like systems/dots.ts.
    const dotComp = e.has(Dots)
      ? (e.get(Dots) as {
          kinds: DotKind[];
          dps: number[];
          remaining: number[];
          sources: number[][];
        })
      : null;
    let dots: SnapshotEnemy["dots"];
    if (dotComp) {
      for (let i = 0; i < dotComp.kinds.length; i++) {
        if (dotComp.remaining[i] <= 0) continue; // expired entry → not emitted
        let stacks = 0;
        const src: number[] = dotComp.sources[i];
        for (let s = 0; s < src.length; s++) if (src[s] !== 0) stacks++;
        if (!dots) dots = {};
        dots[dotComp.kinds[i]] = {
          damagePerSecond: dotComp.dps[i],
          stacks: Math.max(1, stacks),
        };
      }
    }
    const slow = e.has(Slow) ? e.get(Slow) : null;
    const fz = e.has(Freeze) ? e.get(Freeze) : null;
    // Phase 4: soft-status resist cues (0 until the first resisted roll).
    const sr = e.has(StatusResist) ? e.get(StatusResist) : null;
    // Sparse keyed cue map (§3.5): "slow" comes from the scalar, the DoT kinds
    // from `dotResistSeq`. Only seqs > 0 are emitted — readers use `?? 0`.
    let resistSeq: SnapshotEnemy["resistSeq"];
    if (sr) {
      if (sr.slowResistSeq > 0) {
        if (!resistSeq) resistSeq = {};
        resistSeq.slow = sr.slowResistSeq;
      }
      const dotSeq = sr.dotResistSeq;
      if (dotSeq) {
        for (const kind of DOT_KINDS) {
          const seq = dotSeq[kind];
          if (seq && seq > 0) {
            if (!resistSeq) resistSeq = {};
            resistSeq[kind] = seq;
          }
        }
      }
    }
    enemies.push({
      id: e.id,
      defId: en.defId,
      // ElementWorlds §3: target side of ELEMENT_MATRIX (affix or def element).
      element: en.element,
      x: pos.x,
      z: pos.z ?? pos.y,
      hp: health.current,
      hpMax: health.max,
      dots,
      // Slow seit dem Status-Split ein eigenes Slot (FrostPlan v2 Step 2).
      slow: slow ? { factor: slow.factor, remaining: slow.remaining } : null,
      // FrostPlan v2 (Step 7): Freeze-Sicht für den Render-Layer.
      frozen: fz != null && fz.frozenFor > 0,
      freezeMeter: fz ? fz.meter : 0,
      // Hard-Freeze-roll cue — stays a dedicated field (§3.5): it is diffed
      // against Freeze.resistSeq, NOT the soft-status cue map.
      freezeResistSeq: fz ? fz.resistSeq : 0,
      // Soft-status resist cues (keyed, sparse — §3.5).
      resistSeq,
        hitSeq: en.hitSeq,
        hitElement: en.hitElement,
        hitCrit: en.hitCrit,
        // Matchup cue (beforeScaling Step 6): the render layer reads this
        // for super-effective/resisted popup styling without importing
        // ELEMENT_MATRIX or looking up EnemyDef.
        hitEffectiveness: en.hitEffectiveness,
        engagedNpcId: en.engagedNpcId,
        meleeSeq: en.meleeSeq,
      });
  }

  const projectiles: SnapshotProjectile[] = [];
  for (const p of world.query(Projectile, Movable, Position)) {
    const pos = p.get(Position);
    const vel = p.get(Velocity);
    const proj = p.get(Projectile);
    projectiles.push({
      id: p.id,
      x: pos.x,
      z: pos.z ?? pos.y,
      dx: vel.dx,
      dy: vel.dy,
      visual: proj.visual,
      radius: proj.radius,
    });
  }

  const towers: SnapshotTower[] = [];
  for (const t of world.query(Tower, Position)) {
    const tw = t.get(Tower);
    const pos = t.get(Position);
    let targetX: number | null = null;
    let targetZ: number | null = null;
    if (tw.targetId != null) {
      const target = world.getEntity(tw.targetId);
      if (target && target.has(Position) && !target.has(Dead)) {
        const tp = target.get(Position);
        targetX = tp.x;
        targetZ = tp.z ?? tp.y;
      }
    }
    towers.push({
      id: t.id,
      defId: tw.defId,
      x: pos.x,
      z: pos.z ?? pos.y,
      tier: tw.tier,
      recoil: tw.recoil,
      targetX,
      targetZ,
    });
  }

  // --- Buildings (rev8) ---
  // facingX/Z = Vektor Gebäude → Blocker-Tile; ohne Blocker-Tile der nächste
  // Nachbar-Wegtile (N,O,S,W); Fallback (0,1).
  const buildings: SnapshotBuilding[] = [];
  const npcs: SnapshotNpc[] = [];
  for (const b of world.query(Building, Position)) {
    if (b.has(Dead)) continue;
    const bu = b.get(Building);
    const pos = b.get(Position);
    let blockerX: number | null = null;
    let blockerZ: number | null = null;
    let facingX = 0;
    let facingZ = 1;
    if (bu.blockerTileIdx != null) {
      blockerX = ctx.tileCenterX[bu.blockerTileIdx];
      blockerZ = ctx.tileCenterY[bu.blockerTileIdx];
      const dx = blockerX - pos.x;
      const dz = blockerZ - pos.y;
      const d = Math.hypot(dx, dz);
      if (d > 1e-4) {
        facingX = dx / d;
        facingZ = dz / d;
      }
    } else {
      // Ausrichtung zur nächstgelegenen Straße (für Render-Rotation).
      const col = Math.floor(pos.x);
      const row = Math.floor(pos.y);
      const neighbors: Array<[number, number]> = [
        [col, row - 1],
        [col + 1, row],
        [col, row + 1],
        [col - 1, row],
      ];
      for (const [c2, r2] of neighbors) {
        if (c2 < 0 || r2 < 0 || c2 >= ctx.map.width || r2 >= ctx.map.height) continue;
        if (ctx.map.tiles[r2 * ctx.map.width + c2] !== 1) continue;
        const dx = ctx.tileCenterX[r2 * ctx.map.width + c2] - pos.x;
        const dz = ctx.tileCenterY[r2 * ctx.map.width + c2] - pos.y;
        const d = Math.hypot(dx, dz);
        if (d > 1e-4) {
          facingX = dx / d;
          facingZ = dz / d;
        }
        break;
      }
    }
    const stats = npcStats(bu.defId, bu.tier);

    // Garnison-Slots: slotIndex/slotCount direkt aus npcIds (kein Extra-Feld
    // am NPC, kein ECS-Lookup im Render). npcAlive/engagedAny zählen NUR
    // lebende NPCs — die Liste kann kurz Tote enthalten (cleanup purge't
    // erst am Tick-Ende, garrison filtert beim nächsten Tick).
    let npcAlive = 0;
    let engagedAny = false;
    const slotCount = bu.npcIds.length;
    for (let i = 0; i < slotCount; i++) {
      const npcEntity = world.getEntity(bu.npcIds[i]);
      if (!npcEntity || npcEntity.has(Dead) || !npcEntity.has(Npc)) continue;
      const n = npcEntity.get(Npc);
      const npos = npcEntity.get(Position);
      const nhealth = npcEntity.get(Health);
      npcAlive++;
      if (n.engaged > 0) engagedAny = true;
      npcs.push({
        id: npcEntity.id,
        defId: n.defId,
        x: npos.x,
        z: npos.z ?? npos.y,
        hp: nhealth.current,
        hpMax: nhealth.max,
        facingX: n.facingX,
        facingZ: n.facingY,
        // Attack-Fenster (rev4): attackTimer > cooldown - 0.15.
        attacking: n.attackTimer > stats.attackCooldown - 0.15,
        // Sitz-Logik im Render: Werfer sitzen nur ohne Ziel + ohne Windup.
        hasTarget: n.targetId != null,
        slotIndex: i,
        slotCount,
        blockerX,
        blockerZ,
      });
    }
    buildings.push({
      id: b.id,
      defId: bu.defId,
      x: pos.x,
      // Same read order as every other snapshot entity (rev10 — buildings
      // used to read pos.y ?? pos.z while enemies/projectiles/towers/npcs
      // read pos.z ?? pos.y; Position is {x, y} so both yield pos.y, but
      // the inconsistency invited drift).
      z: pos.z ?? pos.y,
      tier: bu.tier,
      blockerX,
      blockerZ,
      facingX,
      facingZ,
      npcAlive,
      npcMax: buildingStats(bu.defId, bu.tier).garrisonSize,
      engagedAny,
    });
  }

  // Drain the killing-blow log (rev9b): events pushed since the last
  // snapshot, so the render can popup damage on hits that kill.
  const deaths = ctx.deathEvents.splice(0, ctx.deathEvents.length);

  return { generation: world.generation, enemies, projectiles, towers, buildings, npcs, deaths };
}