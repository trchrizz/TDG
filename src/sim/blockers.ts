// Blocker-Registry für Guard-Post-Gebäude (rev8, Abschnitt 2.2).
//
// Map<tileIdx, buildingEntityId> pro Sim-Instanz. Bewusst auf BUILDING
// gemappt, nicht auf NPC: Ein Lv3-Guard hat 2 Wächter auf demselben Tile —
// ein NPC-Key würde den ersten überschreiben und sein Tod den Weg
// fälschlich freigegeben.
//
// Lebenszyklus: Eintrag wird bei placeBuilding einmalig gesetzt und erst bei
// sellBuilding gelöscht (plus Generation-Reset im garrisonSystem). Tod/Revive
// von Wächtern ändern die Registry NIE — Wegfreigabe ergibt sich automatisch,
// weil movement und blockerCombat nur den ersten LEBENDEN Wächter mit
// freiem Engage-Slot akzeptieren.
import type { MapDef } from "../data/types.ts";
import type { ECSWorld } from "./ecs.ts";
import type { SimComponents } from "./world.ts";
import { buildingStats } from "./world.ts";

export type BlockerRegistry = Map<number, number>;

export function createBlockerRegistry(): BlockerRegistry {
  return new Map();
}

/**
 * Nächstes freies, unreserviertes Nachbars-Wegtile (tile === 1),
 * deterministische Suchreihenfolge N, O, S, W. Reiner Lese-Helper ohne Side
 * Effects — wird von canPlaceBuildingAt, placeBuilding UND
 * render/placement.ts (Vorschau-Rune) aufgerufen, damit Preview und Realität
 * zu 100% übereinstimmen.
 */
export function findBlockerTile(
  map: MapDef,
  blockers: BlockerRegistry,
  col: number,
  row: number
): number | null {
  const candidates: Array<[number, number]> = [
    [col, row - 1], // N
    [col + 1, row], // O
    [col, row + 1], // S
    [col - 1, row], // W
  ];
  for (const [c, r] of candidates) {
    if (c < 0 || r < 0 || c >= map.width || r >= map.height) continue;
    const idx = r * map.width + c;
    if (map.tiles[idx] !== 1) continue;
    if (blockers.has(idx)) continue;
    return idx;
  }
  return null;
}

/**
 * Unmittelbar VORAUSLIEGENDER Wegtile eines Feindes (rev5/rev8): Routes
 * speichern nur Eckpunkte, ein Check nur auf wps[waypointIndex] würde Guards
 * auf geraden Straßenstücken ignorieren. Aus Position + Laufrichtung zum
 * Ziel-Waypoint wird der als Nächstes betretene Tile gebildet. movement.ts
 * UND blockerCombatSystem rufen diesen Pure-Helper auf — Bind und Stop können
 * nie divergieren.
 */
export function probeAheadTile(
  map: MapDef,
  pos: { x: number; y: number },
  targetTileIdx: number,
  tileCenterX: Float32Array,
  tileCenterY: Float32Array
): number {
  // Laufrichtung zum aktuellen Ziel-Waypoint.
  const tx = tileCenterX[targetTileIdx] - pos.x;
  const ty = tileCenterY[targetTileIdx] - pos.y;
  const d = Math.hypot(tx, ty) || 1;
  const dirX = tx / d;
  const dirY = ty / d;
  // 0.55 ≈ halbe Tile-Hälfte + epsilon. BOUNDS-CHECK vor der Index-
  // Berechnung: ohne den wrappt col = -1 mathematisch auf den rechten Rand
  // der Vorzeile (gültiger, aber FALSCHER Index).
  const aheadCol = Math.floor(pos.x + dirX * 0.55);
  const aheadRow = Math.floor(pos.y + dirY * 0.55);
  const inBounds =
    aheadCol >= 0 && aheadCol < map.width && aheadRow >= 0 && aheadRow < map.height;
  const aheadIdx = inBounds ? aheadRow * map.width + aheadCol : -1;
  const curCol = Math.floor(pos.x);
  const curRow = Math.floor(pos.y);
  const curIdx =
    curCol >= 0 && curCol < map.width && curRow >= 0 && curRow < map.height
      ? curRow * map.width + curCol
      : -1;
  return aheadIdx >= 0 ? aheadIdx : curIdx;
}

/**
 * Erster LEBENDER Wächter des Gebäudes mit freiem Engage-Slot
 * (engaged < maxEngaged). Keine Dead-Prüfung nötig: garrisonSystem filtert
 * npcIds zu Tickbeginn auf lebende Entities, damit die Liste jederzeit sauber
 * ist. Nur für Gebäude mit Blocker-Tile relevant (Registry-Lookup).
 *
 * Bei mehreren Wächtern (Lv3-Guard) wird der WÄCHTER MIT DEN WENIGSTEN
 * engaged-Zuweisungen gewählt — so verteilt sich der Melee-Schaden auf beide
 * statt dass der erste alle Feinde schluckt.
 */
export function firstFreeGuard(building: any, world: ECSWorld, c: SimComponents): any | null {
  const { Npc, Dead } = c;
  const b = building.get(c.Building);
  const maxEngaged = buildingStats(b.defId, b.tier).maxEngaged;
  let best: any = null;
  let bestEngaged = Infinity;
  for (const id of b.npcIds) {
    const npc = world.getEntity(id);
    if (!npc || npc.has(Dead)) continue;
    const engaged = npc.get(Npc).engaged;
    if (engaged < maxEngaged && engaged < bestEngaged) {
      best = npc;
      bestEngaged = engaged;
    }
  }
  return best;
}

/**
 * Stale Registry-Einträge entfernen (Entity fehlt / ist kein Gebäude / tot /
 * owns das Tile nicht). Wird zu jedem garrison-Tick UND vor jeder
 * Platzierungs-Prüfung aufgerufen — nach einem world.clear() (IDs recyceln
 * ab 1) überleben so keine Ghost-Einträge, die einen neuen Guard am eigenen
 * Blocker-Tile hindern.
 */
export function pruneStaleBlockers(world: ECSWorld, c: SimComponents, blockers: BlockerRegistry) {
  for (const [tileIdx, id] of blockers) {
    const b = world.getEntity(id);
    if (!b || !b.has(c.Building) || b.has(c.Dead) || b.get(c.Building).blockerTileIdx !== tileIdx) {
      blockers.delete(tileIdx);
    }
  }
}