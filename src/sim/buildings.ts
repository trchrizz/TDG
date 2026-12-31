// Gebäude-Platzierung (Guard Post / Outpost). Pures Sim (kein Three.js),
// analog build.ts. Die UI ruft diese Funktionen nach dem Raycast auf.
//
// Single-Source-of-truth-Regeln (rev8):
// - blockerTileIdx wird NUR hier gesetzt (placeBuilding) und nur hier
//   gelöscht (sellBuilding; plus Generation-Reset im garrisonSystem).
// - Garnison wird bei placeBuilding IMMER sofort gespawnnt; der
//   Wellenstart füllt in garrisonSystem nur fehlende Slots auf.
import type { Sim } from "./sim.ts";
import type { GameContext } from "./context.ts";
import type { ECSWorld } from "./ecs.ts";
import type { SimComponents } from "./world.ts";
import { BUILDING_DEFS, NPC_DEFS, CAMPFIRE_LAYOUT } from "../data/types.ts";
import { buildingStats, npcStats } from "./world.ts";
import { findBlockerTile, pruneStaleBlockers } from "./blockers.ts";
import { recordBuilding } from "./stats.ts";
import { towerAt } from "./build.ts";

export interface BuildingPlacementResult {
  ok: boolean;
  reason?: "not-enough-gold" | "invalid-tile" | "occupied" | "unknown-building" | "no-adjacent-path" | "max-tier";
  entity?: any;
}

/** Tile darf ein Gebäude tragen: Bauland, frei von Türmen und Gebäuden. */
export function canPlaceBuildingAt(
  sim: Sim,
  ctx: GameContext,
  col: number,
  row: number,
  defId: string
): boolean {
  if (col < 0 || row < 0 || col >= ctx.map.width || row >= ctx.map.height) return false;
  // Stale Registry-Einträge (z.B. nach world.clear) vor der Prüfung entfernen.
  pruneStaleBlockers(sim.world, sim.comps, sim.blockers);
  const idx = row * ctx.map.width + col;
  if (ctx.map.tiles[idx] !== 0) return false; // Weg oder Hindernis
  if (towerAt(sim, col, row)) return false;
  if (buildingAt(sim, col, row)) return false;
  const def = BUILDING_DEFS[defId];
  if (!def) return false;
  // Guard braucht einen freien, unreservierten Nachbar-Wegtile als Blocker.
  if (def.needsAdjacentPath && findBlockerTile(ctx.map, sim.blockers, col, row) == null) {
    return false;
  }
  return true;
}

/** Existierendes Gebäude-Entity auf einem Tile (für Sell/Upgrade). */
export function buildingAt(sim: Sim, col: number, row: number): any {
  const { Building, Position } = sim.comps;
  for (const b of sim.world.query(Building, Position)) {
    const pos = b.get(Position);
    if (Math.floor(pos.x) === col && Math.floor(pos.y) === row) return b;
  }
  return null;
}

// Feste Slot-Offsets um die Gebäudemitte (Outpost) — werden beim Spawnen
// direkt auf homeX/homeY addiert, damit 2-3 Söldner nach einem Leash-Einsatz
// sauber versetzt stehen statt in der Mitte ineinander zu clippen.
const OUTPOST_SLOT_OFFSETS: Array<[number, number]> = [
  [-0.22, 0.22],
  [0.22, 0.22],
  [0, -0.24],
];

/**
 * Slot-Position eines Garnison-NPCs.
 * Guard: Mitte des Blocker-Tiles — bei doppelter Garnison (Lv3) stehen die
 * zwei Wächter diagonal versetzt entlang der 45°-Linie durch die Tile-Mitte
 * (Richtung Achse + Senkrechte), einer Richtung Straße, einer Richtung
 * Gebäude, damit sie nicht in der Mitte ineinander clippen. Outpost: feste
 * Versätze um die Gebäudemitte. `null` nur falls ein Guard keinen Blocker-
 * Tile hat (defensiv — sollte nie passieren).
 */
function garrisonSlotPosition(
  world: ECSWorld,
  ctx: GameContext,
  c: SimComponents,
  b: any,
  pos: { x: number; y: number },
  slotIndex: number,
  excludeId?: number
): { x: number; y: number } | null {
  const def = BUILDING_DEFS[b.defId];
  // Campfire (Plan v2): Slots aus CAMPFIRE_LAYOUT — eine Quelle für Render
  // UND Sim. Winkel 90°/210°/330°, Radius slotR um die Feuer-Mitte; ist der
  // Ziel-Slot belegt (Revive-Nachwuchs bei Multi-Slot-Garnison), den nächsten
  // freien Winkel nehmen.
  if (def && def.id === "campfire") {
    const nSlots = CAMPFIRE_LAYOUT.slotAngles.length;
    for (let k = 0; k < nSlots; k++) {
      const a = CAMPFIRE_LAYOUT.slotAngles[(slotIndex + k) % nSlots];
      const sx = pos.x + Math.sin(a) * CAMPFIRE_LAYOUT.slotR;
      const sy = pos.y + Math.cos(a) * CAMPFIRE_LAYOUT.slotR;
      let occupied = false;
      for (const id of b.npcIds) {
        if (id === excludeId) continue;
        const other = world.getEntity(id);
        if (!other || other.has(c.Dead)) continue;
        const p = other.get(c.Position);
        if (Math.hypot(p.x - sx, p.y - sy) < 0.2) {
          occupied = true;
          break;
        }
      }
      if (!occupied) return { x: sx, y: sy };
    }
    // Alle Slots belegt (Revive-Überschuss): Basis-Slot nehmen.
    const a = CAMPFIRE_LAYOUT.slotAngles[slotIndex % nSlots];
    return {
      x: pos.x + Math.sin(a) * CAMPFIRE_LAYOUT.slotR,
      y: pos.y + Math.cos(a) * CAMPFIRE_LAYOUT.slotR,
    };
  }
  if (!def || !def.needsAdjacentPath) {
    const off = OUTPOST_SLOT_OFFSETS[slotIndex % OUTPOST_SLOT_OFFSETS.length];
    return { x: pos.x + off[0], y: pos.y + off[1] };
  }
  if (b.blockerTileIdx == null) return null;
  let x = ctx.tileCenterX[b.blockerTileIdx];
  let y = ctx.tileCenterY[b.blockerTileIdx];
  const garrisonSize = buildingStats(b.defId, b.tier).garrisonSize;
  if (garrisonSize < 2) return { x, y };
  // Diagonal-Versatz: 45°-Linie durch die Tile-Mitte entlang (Achse +
  // Senkrechte), wobei Achse = Gebäude→Blocker und Senkrechte = 90° links.
  // Jede Komponente ±0.16 → Wächter ~0.45 auseinander, noch sauber im Tile.
  const dx = x - pos.x;
  const dy = y - pos.y;
  const len = Math.hypot(dx, dy) || 1;
  const ax = dx / len;
  const ay = dy / len;
  const side = slotIndex % 2 === 0 ? -1 : 1;
  let ox = (ax - ay) * 0.16 * side;
  let oy = (ay + ax) * 0.16 * side;
  // Revive-Fallback: falls ein lebender Wächter schon auf dem Zielslot steht
  // (npcIds.length nach Tod-Filter kann denselben Slot nennen), die andere
  // Seite wählen — niemals exakt aufeinander spawnen.
  const occupied = (sx: number, sy: number) => {
    for (const id of b.npcIds) {
      if (id === excludeId) continue;
      const npc = world.getEntity(id);
      if (!npc || npc.has(c.Dead)) continue;
      const p = npc.get(c.Position);
      if (Math.abs(p.x - (x + sx)) < 0.15 && Math.abs(p.y - (y + sy)) < 0.15) return true;
    }
    return false;
  };
  if (occupied(ox, oy)) {
    ox = -ox;
    oy = -oy;
  }
  x += ox;
  y += oy;
  return { x, y };
}

/**
 * Spawn-Hilfe: einen Garnison-NPC für `building` erzeugen und an(hängen).
 * Genutzt von placeBuilding, upgradeBuilding (fehlende Slots) UND
 * garrisonSystem (Wellenstart-Auffüllung). Frische NPCs spawnen mit vollen
 * HP (npcStats-Skalierung) und attackTimer = 0 (sofort schlagbereit).
 */
export function spawnNpcForBuilding(
  world: ECSWorld,
  ctx: GameContext,
  c: SimComponents,
  building: any,
  hpFraction = 1
): boolean {
  const { Position, Health, Npc, Building: BuildingComp, Dead } = c;
  const b = building.get(BuildingComp);
  const def = BUILDING_DEFS[b.defId];
  const npcDef = NPC_DEFS[def.npcDefId];
  if (!def || !npcDef) return false;

  const pos = building.get(Position);
  const stats = npcStats(b.defId, b.tier);
  const slotIndex = b.npcIds.length;

  // Position/Heimpunkt: Guard auf dem Blocker-Tile (bei doppelter Garnison
  // diagonal versetzt), Outpost um die Gebäudemitte versetzt.
  const slot = garrisonSlotPosition(world, ctx, c, b, pos, slotIndex);
  const x = slot ? slot.x : pos.x;
  const y = slot ? slot.y : pos.y;

  const e = world.createEntity();
  e.add(Position, { x, y });
  // hpFraction: Wärme-Revive (Plan v2 2d) spawnen mit revivePct Max-HP;
  // normale Spawns (place/upgrade/garrison) bleiben bei 1.
  e.add(Health, { current: stats.health * hpFraction, max: stats.health });
  e.add(Npc, {
    defId: npcDef.id,
    buildingId: building.id,
    mode: npcDef.mode,
    attackTimer: 0,
    targetId: null,
    pendingThrow: 0,
    throwTargetId: null,
    homeX: x,
    homeY: y,
    // Initiale Blickrichtung: Guard zum (kommenden) Weg, Söldner nach außen.
    facingX: def.needsAdjacentPath ? 1 : (x - pos.x),
    facingY: def.needsAdjacentPath ? 0 : (y - pos.y),
    engaged: 0,
  });
  // Dead-Check defensiv: garrisonSystem hält npcIds sauber, aber die Spawns
  // dürfen die Liste nie mit Ghost-IDs füllen.
  if (e.has(Dead)) return false;
  b.npcIds.push(e.id);
  return true;
}

export function placeBuilding(
  sim: Sim,
  ctx: GameContext,
  col: number,
  row: number,
  defId: string
): BuildingPlacementResult {
  const { Building: BuildingComp, Position } = sim.comps;
  const def = BUILDING_DEFS[defId];
  if (!def) return { ok: false, reason: "unknown-building" };
  if (ctx.gold < def.cost) return { ok: false, reason: "not-enough-gold" };
  if (!canPlaceBuildingAt(sim, ctx, col, row, defId)) return { ok: false, reason: "invalid-tile" };

  const e = sim.world.createEntity();
  e.add(Position, { x: col + 0.5, y: row + 0.5 });

  // Nur bei needsAdjacentPath wird ein Wegtile reserviert — sonst reserviert
  // ein neben der Straße gebauter Outpost versehentlich einen Wegtile, der
  // für jeden anderen Guard unnutzbar wäre.
  let blockerTileIdx: number | null = null;
  if (def.needsAdjacentPath) {
    blockerTileIdx = findBlockerTile(ctx.map, sim.blockers, col, row);
    if (blockerTileIdx == null) return { ok: false, reason: "no-adjacent-path" };
    // Einziger Ort, der die Registry setzt (Lifecycle s. blockers.ts).
    sim.blockers.set(blockerTileIdx, e.id);
  }

  e.add(BuildingComp, {
    defId: def.id,
    tier: 0,
    npcIds: [],
    blockerTileIdx,
    totalInvested: def.cost,
    warmthReviveT: 0,
  });

  // Garnison SOFORT spawnen (Build-Phase oder mitten in der Welle). Der
  // Wellenstart füllt in garrisonSystem nur fehlende Slots auf — ein
  // Doppel-Spawn vor Welle 1 ist damit strukturell ausgeschlossen.
  const garrisonSize = buildingStats(def.id, 0).garrisonSize;
  for (let i = 0; i < garrisonSize; i++) {
    if (!spawnNpcForBuilding(sim.world, ctx, sim.comps, e)) break;
  }

  ctx.gold -= def.cost;
  ctx.onGoldChange(ctx.gold);
  recordBuilding(ctx.stats); // NPC-garrison buildings counted separately from towers
  return { ok: true, entity: e };
}

export function upgradeBuilding(
  sim: Sim,
  ctx: GameContext,
  building: any
): BuildingPlacementResult {
  const { Building: BuildingComp, Health } = sim.comps;
  const b = building.get(BuildingComp);
  const def = BUILDING_DEFS[b.defId];
  if (!def) return { ok: false, reason: "unknown-building" };
  const up = def.upgradeTiers[b.tier];
  if (!up) return { ok: false, reason: "max-tier" };
  if (ctx.gold < up.cost) return { ok: false, reason: "not-enough-gold" };

  // Expliziter Ablauf (rev7/rev8):
  ctx.gold -= up.cost;
  b.tier++;
  b.totalInvested += up.cost;
  ctx.onGoldChange(ctx.gold);

  // Bestehende lebende NPCs auf neue Stats: max skalieren UND full heal —
  // sonst wirkt das Upgrade halb kaputt bei halb HP. Zusätzlich Slot-
  // Umpositionierung: beim Lv3-Guard rutscht der erste Wächter von der
  // Tile-Mitte auf den diagonalen linken Slot, damit beide nebeneinander
  // stehen statt einer mittig / einer versetzt.
  const stats = npcStats(b.defId, b.tier);
  const bpos = building.get(sim.comps.Position);
  b.npcIds.forEach((id: number, i: number) => {
    const npc = sim.world.getEntity(id);
    if (!npc || npc.has(sim.comps.Dead)) return;
    const h = npc.get(Health);
    h.max = stats.health;
    h.current = stats.health;
    const slot = garrisonSlotPosition(sim.world, ctx, sim.comps, b, bpos, i, id);
    if (slot) {
      const p = npc.get(sim.comps.Position);
      p.x = slot.x;
      p.y = slot.y;
      const n = npc.get(sim.comps.Npc);
      n.homeX = slot.x;
      n.homeY = slot.y;
    }
  });

  // Fehlende Slots sofort nachspawnen (Sofort-Revive, Barracks-Prinzip):
  // ersetzt tote NPCs und fügt beim Lv3-Guard den 2. Wächter hinzu.
  const target = buildingStats(b.defId, b.tier).garrisonSize;
  while (b.npcIds.length < target) {
    if (!spawnNpcForBuilding(sim.world, ctx, sim.comps, building)) break;
  }
  return { ok: true };
}

export function sellBuilding(
  sim: Sim,
  ctx: GameContext,
  building: any
): BuildingPlacementResult {
  const { Building: BuildingComp } = sim.comps;
  if (!building || !building.has(BuildingComp)) return { ok: false, reason: "unknown-building" };
  const b = building.get(BuildingComp);

  // Garnison löschen.
  for (const id of b.npcIds) {
    const npc = sim.world.getEntity(id);
    if (npc) npc.delete();
  }
  // Registry-Eintrag löschen (einziger Ort außer dem Generation-Reset).
  if (b.blockerTileIdx != null) {
    sim.blockers.delete(b.blockerTileIdx);
  }

  // Refund wie Türme: 100% zwischen Wellen / 70% in Welle.
  const refundFactor = ctx.betweenWaves ? 1.0 : 0.7;
  ctx.gold += Math.floor(b.totalInvested * refundFactor);
  ctx.onGoldChange(ctx.gold);
  building.delete();
  return { ok: true };
}