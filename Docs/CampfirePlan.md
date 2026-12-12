# Campfire-Plan v2 (ersetzt CampfirePlan.md)

## Was sich gegenüber v1 ändert

| Thema | v1 | v2 |
|---|---|---|
| Brennender Boden / Brandausbreitung | Idee | **gestrichen** |
| Burn-Stacking | +1 Stack pro *Treffer* | **1 Stack pro Quelle** (max. 3 verschiedene Werfer) |
| `projectileSpeed` | 3.2 (Runner läuft 4.2 davon) | **6.5** + Vorhalt, visuell Bogen |
| Wurfbeginn | Projektil spawnt sofort | **0.15 s Windup**, dann Projektil (Animation passt) |
| Zielwahl | alle auf dasselbe Ziel | **Overkill-Schutz** (`reservedDamage`) |
| Slot-Radius | 0.31 (NPCs im Feuer) | **0.38**, Bänke 0.50, Feuerstein-Ring 0.18 |
| Aura | – | **Wärme-Aura**: Lv2 heilt, Lv3 revived nach 5 s |

## Schritt 1 — Daten (`src/data/types.ts`)

Wie v1 (1a–1d) plus:

```ts
// NpcDef (nur ranged):
projectileSpeed?: number;                       // 6.5
burn?: { damagePerSecond: number; duration: number };
throwWindup?: number;                           // 0.15 = THROW_RELEASE in render/npcs.ts

// BuildingDef:
warmth?: {
  healPctPerSec: number[];       // Index = Tier (0..2): [0, 0.03, 0.04]  (% der Max-HP pro Sekunde)
  reviveAfter: (number | null)[];// [null, null, 5]  Sekunden bis ein gefallener NPC aufsteht
  revivePct: number;             // 0.6 = steht mit 60 % HP auf
};
```

```ts
campfire: {
  id: "campfire", displayName: "Campfire", cost: 90, meshRecipe: "campfire",
  color: [1.0, 0.5, 0.12], npcDefId: "fireThrowerNpc", garrisonSizes: [1, 2, 3],
  needsAdjacentPath: false,
  upgradeTiers: [
    { cost: 75, healthMultiplier: 1.4, damageMultiplier: 1.4 },
    { cost: 150, healthMultiplier: 1.8, damageMultiplier: 1.75 },
  ],
  warmth: { healPctPerSec: [0, 0.03, 0.04], reviveAfter: [null, null, 5], revivePct: 0.6 },
},
fireThrowerNpc: { ...wie v1..., projectileSpeed: 6.5, throwWindup: 0.15,
                  burn: { damagePerSecond: 2, duration: 3 } },
```

**Aura-Radius = `NPC_DEFS[building.npcDefId].attackRange`** (2.2), vom Feuer-Mittelpunkt aus gemessen.
Annahme: die Aura wirkt auf **alle Garnisons-NPCs im Radius** (eigene Werfer, Guard, Outpost).

**Slot-Konstanten nur einmal definieren.** `render/meshes.ts` exportiert jetzt `CAMPFIRE_LAYOUT`
(`slotAngles`, `slotR: 0.38`, `benchR: 0.5`). Besser nach `data/types.ts` verschieben und in
`meshes.ts` + `sim/buildings.ts` importieren, dann können sie nie auseinanderlaufen.
Position: `x = pos.x + sin(a)·r`, `y(z) = pos.y + cos(a)·r` (wie v1).

## Schritt 2 — Sim

### 2a `world.ts`
- `Npc.mode`: `"blocker" | "attacker" | "ranged"`.
- `npcStats()`: `burn` (DPS × damageMultiplier), `projectileSpeed`, `throwWindup` durchreichen.
- `Npc` bekommt `pendingThrow: number` (Sekunden bis zum Wurf, 0 = keiner) und `throwTargetId`.
- `Projectile` bekommt `sourceId: number` (NPC-ID, für Burn-Stacks).
- `Status` (nur burn): `sources: [number, number, number]` (0 = frei).

### 2b `npcCombatSystem` — Branch `ranged`
1. Ziel wählen wie `attacker`, aber **ohne Overkill**: Gegner mit
   `hp - reservedDamage(enemy) <= 0` überspringen (nur wenn es noch andere Ziele gibt).
2. Bei `attackTimer <= 0` **nicht sofort feuern**: `n.pendingThrow = stats.throwWindup;
   n.throwTargetId = target.id; n.attackTimer = cooldown;` (Snapshot-`attacking` springt damit auf
   true, die Wurf-Animation startet genau jetzt).
3. Jeden Tick `pendingThrow -= dt`. Bei `<= 0`:
   - Ziel lebt noch → Projektil spawnen, `reservedDamage(target) += damage`.
   - Ziel tot → Wurf verfällt (kein Projektil), Cooldown läuft weiter.
4. **Vorhalt** (sonst verfehlt ein 4.2-Runner trotz Speed 6.5 Kurven):
   `flight = dist / speed; aim = enemyPos + enemyVelocity * flight` (Enemy-Velocity oder Wegrichtung
   × Speed). Projektil homt trotzdem auf `targetId`; Vorhalt nur für Start-Richtung.
5. Spawn-Position: Slot-Position + `dir * 0.2` (Render zieht den Start per `handWorld` sauber in die Hand).
6. `reservedDamage` beim Treffen/Verfallen des Projektils wieder abziehen (`projectile.ts`).

### 2c Burn pro Quelle (`projectile.ts` UND `attack.ts`, nur `burn`-Zweig)
```ts
const unitDps = proj.status.damagePerSecond;
const cur = target.get(Status);
if (cur && cur.kind === "burn") {
  const known = cur.sources.includes(proj.sourceId);
  if (!known) {
    const free = cur.sources.indexOf(0);
    if (free >= 0) cur.sources[free] = proj.sourceId;
  }
  const n = cur.sources.filter((s) => s !== 0).length;            // 1..3
  const baseDps = Math.max(cur.damagePerSecond / Math.max(1, n - (known ? 0 : 1)), unitDps); // Downgrade-Schutz
  cur.damagePerSecond = baseDps * n;
  cur.remaining = Math.max(cur.remaining, proj.status.duration);  // Refresh
} else {
  // neuer Status: sources = [sourceId, 0, 0], damagePerSecond = unitDps
}
```
`slow` bleibt unverändert. Snapshot-Gegner um `stacks` ergänzen (= Anzahl `sources != 0`).

### 2d Wärme-Aura (`sim/systems/warmth.ts`, neu, nach `npcCombatSystem`)
```ts
for (const camp of buildings with BUILDING_DEFS[defId].warmth) {
  const w = def.warmth; const R = NPC_DEFS[def.npcDefId].attackRange;
  const heal = w.healPctPerSec[camp.tier]; const revive = w.reviveAfter[camp.tier];
  for (const npc of allGarrisonNpcs(world)) {                 // lebende UND gefallene (Slot-Position)
    if (dist(npc.homeOrPos, camp.pos) > R) { npc.auraReviveT = 0; continue; }
    if (npc.alive && heal) npc.hp = Math.min(npc.hpMax, npc.hp + npc.hpMax * heal * dt);
    if (!npc.alive && revive != null) {
      npc.auraReviveT += dt;
      if (npc.auraReviveT >= revive) reviveNpc(npc, w.revivePct); // vorhandene garrisonSystem-Funktion nutzen
    }
  }
}
```
Mehrere Feuer: nicht stapeln (höchste Heilrate gewinnt, Revive-Timer läuft einfach weiter).
`allGarrisonNpcs` und `reviveNpc` aus `garrisonSystem` wiederverwenden.

## Schritt 3 — Render (bereits geliefert)

| Datei | Inhalt |
|---|---|
| `render/meshes.ts` | `campfire()` (Base + lit-Glut), Tier-Meshes (Lv2 Gold: Ring, Dreibein + Kessel, vergoldete Bänke; Lv3 Platin: Runenring, Kessel, Feder-Totem), `CAMPFIRE_LAYOUT` |
| `render/npcs.ts` | `fireThrowerNpc` (Style 2): Wurf-Animation, Holzscheit-Part, Sitz-Pose, `setSitting()`, `handWorld()`, `THROW_RELEASE` |
| `render/fireFx.ts` | `FireFX`: Lagerfeuer-Flammen/Rauch/Glut, Wärme-Ring, brennende Gegner, Heil-Funken, Revive-Burst, Ember-Grab, Holzscheit-Schweif |

### Hooks in `entitySync.ts`
```ts
// Konstruktor
this.fireFx = new FireFX(this.particles);
// pro Frame, vor den sync-Funktionen:
this.fireFx.update(dt);

// Gebäude (Snapshot): defId === "campfire"
this.fireFx.setCampfire(b.id, b.x, b.z, b.tier, aliveCount, NPC_DEFS.fireThrowerNpc.attackRange);
// beim Verkaufen / Verschwinden: this.fireFx.removeCampfire(id);   Neustart: this.fireFx.clear();

// Gegner mit Burn:
if (e.status?.kind === "burn") this.fireFx.burning(e.id, e.x, hpBarY * 0.5, e.z, e.status.stacks ?? 1, dt);

// NPC (ranged): sitzen, wenn nichts zu tun ist; im Sitzen zum Feuer schauen
this.allies.setSitting(n.id, !n.attacking && !hasTarget);
// Wurfbeginn (Rising-Edge von attacking):
if (this.allies.handWorld(n.id, this.tmpHand)) this.fireFx.emberGrab(this.tmpHand.x, this.tmpHand.y, this.tmpHand.z);

// Heilung (hp steigt, Campfire tier >= 1 in Reichweite): healSparkles(x, 0.3, z) + DamageType.HEAL-Popup
//   über damagePopups.spawnFor(npcId, ..., DamageType.HEAL) (summiert die Ticks).
// Revive (alive false -> true): this.fireFx.reviveBurst(x, z)
```

### Projektil-Visual `"ember"`
- `batches.ts`: `emberLogGeometry()`: kurzer Zylinder entlang **+Z**, glühende Spitze vorn (Vertex-Farbe + HDR).
- `entitySync.ts` Projektil-Switch: Instanz **yaw-orientiert** (wie `renderBolt`), Start aus der Hand
  (`allies.handWorld(npcId)` statt Turm-Mündung; gleiche Offset-Logik wie `projOrigin`), plus Bogen:
  `py += Math.sin(Math.min(1, dTrav / 2.4) * Math.PI) * 0.3;` und `this.fireFx.trail(px, py, pz)`.
- `PROJ_BASE_Y.ember = 0.45`, `VISUAL_RECIPE.ember = "fireThrowerNpc"` (nur für die Zuordnung zum werfenden NPC).

## Schritt 4 — Tests (`sim.test.ts`)
- `placeBuilding("campfire")` → 1 NPC auf Slot (r = 0.38, Winkel 90°/210°/330°); Upgrade ×2 → 2, dann 3 NPCs.
- Feind in Range → nach Windup + Flug: `Status{burn}`, HP unter Direkttreffer.
- **Quellen-Stacks:** 1 Werfer, 5 Treffer → `sources` bleibt 1, DPS = 1×; 3 Werfer → DPS = 3×, Cap 3.
- **Runner-Test:** Runner (4.2) auf geradem Weg wird von einem Wurf (6.5) getroffen.
- **Overkill:** 3 Werfer, Feind mit 1 HP + weiterer Feind in Reichweite → nur 1 Wurf auf den ersten.
- **Aura:** Lv1 heilt nicht; Lv2 heilt NPC im Radius (3 %/s), nicht außerhalb; Lv3: gefallener NPC steht nach 5 s mit 60 % HP auf, Reset bei Verlassen des Radius.
- `sellBuilding` → NPCs, Feuer-Emitter weg, Refund ok.

## Balance (Einzelziel, Direktschaden + Burn mit Quellen-Stacks)

| Stufe | Werfer | DPS Campfire | Cannon gleicher Stufe |
|---|---|---|---|
| Lv1 | 1 | 5.8 | 10 |
| Lv2 | 2 | 16 | 15.6 |
| Lv3 | 3 | 30 | 18.8 |

Kostet 315 Gold (Lv3) gegen 275 bei der Kanone. Lv3 ist stark, dafür nur Einzelziel, 2.2 Reichweite,
NPCs sterben. Zu viel? `damage` 6 → 5 senken; der Burn bleibt der Hauptpunkt.

## Reihenfolge
1. Daten (Schritt 1) → 2. Sim 2a–2c mit Tests (Platzhalter-Visual `"shell"`) → 3. Warmth 2d →
4. Render-Hooks (Schritt 3) → 5. Balance-Feinschliff.

##################################

Compiled check: only one minor error (meshes.ts:848 unused var dark), everything else is fine.

 Status vs. CampfirePlan v2

 ### ✅ Done — Schritt 3 (Render-Assets, deine 3 Dateien)

 ┌──────────────────┬─────────────────────────────────────────────────────────────────────────────────────┬────────┐
 │ Datei            │ Inhalt                                                                              │ Status │
 ├──────────────────┼─────────────────────────────────────────────────────────────────────────────────────┼────────┤
 │ render/meshes.ts │ campfire() mesh, Tier-Varianten (Lv2/Lv3), CAMPFIRE_LAYOUT (slotR 0.38, benchR 0.5) │ ✅     │
 ├──────────────────┼─────────────────────────────────────────────────────────────────────────────────────┼────────┤
 │ render/npcs.ts   │ fireThrowerNpc (Style 2), THROW_RELEASE = 0.15, setSitting(), handWorld()           │ ✅     │
 ├──────────────────┼─────────────────────────────────────────────────────────────────────────────────────┼────────┤
 │ render/firefx.ts │ FireFX mit setCampfire/burning/emberGrab/trail/healSparkles/reviveBurst/clear       │ ✅     │
 └──────────────────┴─────────────────────────────────────────────────────────────────────────────────────┴────────┘

 Schon vorhandene地基, auf die der Plan aufbaut: Burn-Status-Typ existiert (types.ts:26), Snapshot-attacking-Fenster ist bereits 0.15 s
 (snapshot.ts:176), garrisonSystem + npcCombatSystem (blocker/attacker) existieren.

 ### ❌ Missing — alles andere

 Schritt 1 — Daten (data/types.ts):
 - Kein campfire in BUILDING_DEFS (nur guard + outpost), nicht in BUILDING_LIST
 - Kein fireThrowerNpc in NPC_DEFS
 - BuildingDef.warmth fehlt; NpcDef hat kein projectileSpeed / throwWindup / burn

 Schritt 2 — Sim:
 - world.ts: Npc.mode ist nur "blocker" | "attacker" — kein "ranged", kein pendingThrow/throwTargetId, kein sourceId am Projectile, keine sources[] am
   Status
 - npcCombatSystem (sim/systems/buildings.ts): kein ranged-Branch → kein Windup, kein reservedDamage/Overkill-Schutz, kein Vorhalt
 - projectile.ts/attack.ts: Burn ist reiner DPS-Tick, kein Quellen-Stacking (max 3)
 - sim/systems/warmth.ts: existiert nicht (Datei fehlt komplett)
 - npcStats() gibt burn/projectileSpeed/throwWindup nicht durch

 Schritt 3 — Wiring (Render-Assets da, aber unverbunden):
 - entitySync.ts: FireFX wird nirgends instanziiert/aufgerufen — kein setCampfire, burning(), setSitting(), emberGrab(), healSparkles(), reviveBurst()
 - batches.ts: kein emberLogGeometry()
 - Kein PROJ_BASE_Y.ember / VISUAL_RECIPE.ember, kein Bogen/Trail für Ember-Projektile

 Schritt 4 — Tests:
 - sim.test.ts: null campfire/Burn/Overkill/Aura-Tests

 ################################################

  Schritt 1 fertig. ✅ Typecheck clean, alle 21 Tests grün (npm test).

 Geändert

 src/data/types.ts (Kern von Schritt 1):
 - BuildingDef.warmth? — { healPctPerSec, reviveAfter, revivePct }, Index = Tier
 - NpcDef.mode → "blocker" | "attacker" | "ranged", plus projectileSpeed?, burn?, throwWindup?
 - BUILDING_DEFS.campfire — cost 90, garrisonSizes [1,2,3], Upgrade-Tiers wie Plan, warmth: { [0, 0.03, 0.04], [null, null, 5], 0.6 },
   needsAdjacentPath: false
 - NPC_DEFS.fireThrowerNpc — v1-Stats (55 HP, 6 dmg, CD 1.6, Range 2.2, Crit 3 %/×1.1) + v2-Änderungen: projectileSpeed: 6.5, throwWindup: 0.15, burn: {
   2 dps, 3 s }, mode: "ranged"
 - BUILDING_LIST + campfire → HUD-Hotkey 7 entsteht automatisch (hud.tsx berechnet towers.length + idx + 1, keine Hardcodes — verifiziert)
 - CAMPFIRE_LAYOUT wie im Plan empfohlen von meshes.ts nach types.ts verschoben (eine Quelle für Render + Sim)

 Nebenbei ( kompil necessary ):
 - src/sim/world.ts: Npc.mode-Union um "ranged" erweitert — sonst bricht mode: npcDef.mode in spawnNpcForBuilding (das ist der erste Teil von Schritt
   2a)
 - src/render/meshes.ts: Import von CAMPFIRE_LAYOUT statt lokaler Definition + ungenutztes dark-Vektor entfernt (der bestehende TS6133-Fehler)

 #########################################################