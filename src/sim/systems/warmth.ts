// Wärme-Aura des Campfires (Plan v2, 2d). Läuft NACH npcCombatSystem
// (Register-Reihenfolge in systems/index.ts).
//
// Heilung: alle LEBENDEN Garnison-NPCs im Aura-Radius (eigene Werfer, Guard,
// Outpost) heilen um healPctPerSec[tier] × Max-HP pro Sekunde. Mehrere Feuer
// stapeln nicht — die höchste Heilrate im Radius gewinnt.
// Revive: gefallene NPC-Entitäten werden pro Tick von cleanup gepurget, ein
// "gefallener Werfer" ist damit der LEERE SLOT seiner Feuer-Mitte. Bleibt der
// Slot länger als reviveAfter[tier] Sekunden leer, steht ein neuer Werfer mit
// revivePct Max-HP auf (garrisonSystem füllt den Slot sonst erst zum
// Wellenstart). Der Timer lebt am Gebäude (Building.warmthReviveT) und
// überlebt das Despawnen der NPC-Entity.
import type { ECSWorld } from "../ecs.ts";
import type { SimComponents } from "../world.ts";
import { BUILDING_DEFS, NPC_DEFS } from "../../data/types.ts";
import { buildingStats } from "../world.ts";
import { spawnNpcForBuilding } from "../buildings.ts";

export function registerWarmth(world: ECSWorld, c: SimComponents) {
  const { Building, Position, Npc, Health, Dead } = c;

  world.defineSystem(
    (entities, { dt, ctx }) => {
      // Campfires mit aktiver Aura (Lv1: heal 0 + revive null → übersprungen).
      const camps: Array<{
        building: any;
        bu: any;
        cx: number;
        cy: number;
        radius: number;
        heal: number;
        revive: number | null;
        revivePct: number;
      }> = [];
      for (const b of entities) {
        const bu = b.get(Building);
        const def = BUILDING_DEFS[bu.defId];
        if (!def || !def.warmth) continue;
        const heal = def.warmth.healPctPerSec[bu.tier] ?? 0;
        const revive = def.warmth.reviveAfter[bu.tier] ?? null;
        if (heal <= 0 && revive == null) continue;
        const npcDef = NPC_DEFS[def.npcDefId];
        const pos = b.get(Position);
        camps.push({
          building: b,
          bu,
          cx: pos.x,
          cy: pos.y,
          // Aura-Radius = attackRange des Werfers (Plan: 2.2).
          radius: npcDef.attackRange,
          heal,
          revive,
          revivePct: def.warmth.revivePct,
        });
      }
      if (camps.length === 0) return;

      // --- Heilung: ein Pass über ALLE lebenden NPCs (einschließlich fremder
      // Garnisons), höchster Heil-Rate im Radius gewinnt (kein Stapeln).
      for (const npc of world.query(Npc, Position, Health)) {
        if (npc.has(Dead)) continue;
        const npos = npc.get(Position);
        let best = 0;
        for (const camp of camps) {
          const d = Math.hypot(npos.x - camp.cx, npos.y - camp.cy);
          if (d <= camp.radius && camp.heal > best) best = camp.heal;
        }
        if (best <= 0) continue;
        const h = npc.get(Health);
        h.current = Math.min(h.max, h.current + h.max * best * dt);
      }

      // --- Revive: leere Slots des Feuers nach reviveAfter Sekunden füllen.
      for (const camp of camps) {
        if (camp.revive == null) continue;
        const want = buildingStats(camp.bu.defId, camp.bu.tier).garrisonSize;
        if (camp.bu.npcIds.length >= want) {
          camp.bu.warmthReviveT = 0;
          continue;
        }
        camp.bu.warmthReviveT += dt;
        if (camp.bu.warmthReviveT >= camp.revive) {
          camp.bu.warmthReviveT = 0;
          spawnNpcForBuilding(world, ctx, c, camp.building, camp.revivePct);
        }
      }
    },
    { with: [Building, Position] }
  );
}