# Plan: Gebäude (Guard Post / Outpost) + NPC-Garnison  *(rev8 — final: Stats-Resolution (npcStats-Signatur), Leash-Targeting, HP-Bars per instanceColor, Pre-Wave-Erwartung)*

Ziel: Zwei neue Platzier-Gebäude, die NPCs spawnen. **Guard** stellt Wächter
auf einen(auto-wählten) Nachbar-Wegtile, die Feinde **blockieren UND von denen
sie angegriffen werden** (mit Engage-Limit). **Outpost** stellt Söldner, die
mit Leash-Radius aktiv auf Feide zuläufen und schlagen. NPCs haben Leben,
sterben (sofort aus dem ECS), werden **nur bei Wellenstart** am Gebäude
wiederbelebt — oder sofort bei einem Gebäude-Upgrade. Beides aufwertbar
Tier 0–2 wie Türme, Design im selben prozeduralen Low-Poly-Stil.

Architektur bleibt strikt: `data → sim → snapshot → render`, allocationsfrei,
Render liest ausschließlich den SimSnapshot.

---

## 0. Entschiedene Design-Fragen (rev1-Review aufgelöst)

1. **Feinde greifen Blocker an** (Widerspruch rev1 0.1↔2.4 aufgelöst):
   Movement stoppt den Feind VOR dem Blocker-Tile; ein eigenes
   Blocker-Kampf-System lässt jeden gebundenen Feind seinen eigenen
   Attack-Timer ticken und Schaden auf den NPC anwenden. Ohne das wären
   Guard-HP/Upgrades wirkungslos.
2. **Engage-Limit**: Ein Wächter bindet maximal `maxEngaged` Feinde
   (Default 1, Lv3 optional 2). Überschüssige Feinde laufen am gebundenen
   Wächter vorbei (kein Stop, kein Timer).
3. **Dynamischer `blockerTileIdx`** statt starrem `blockerOffset`:
   `placeBuilding` wählt automatisch den nächsten freien Nachbar-Wegtile
   (tile===1, nicht bereits in der Blocker-Registry reserviert) und legt ihn
   auf die Building-Komponente. Rally-Point-Umschalt-Button im Float-Panel
   ist optionale Ausbaustufe (nicht in Phase B).
4. **Outpost-Söldner laufen mit Leash**: `mode: "attacker"` mit
   `leashRange ≈ 2.2`: Söldner laufen per einfacher Vektorbewegung (kein
   A*) auf den nächsten Feind innerhalb des Leash-Radius zu; ohne Ziel
   kehren sie zu `homeX/homeY` zurück.
5. **Respawn-Regel eindeutig**: Revive **nur bei Wellenstart** (empfohlene
   Variante). `respawnDelay`/`respawnTimers` entfallen damit aus dem Def.
   **Sonderfall Upgrade**: Stirbt ein Garnisen-Mittelpunkt mitten in der
   Welle und wird das Gebäude aufgewertet, spawned die toten NPCs **sofort
   mit vollen HP** nach (Barracks-Prinzip — Upgrade als taktischer Hebel).
6. **Hotkeys**: `5` (Guard Post) und `6` (Outpost) — 1–4 bleiben Türme,
   Q/E/W/A/S/D kollidieren mit Kamera-Steuerung.
7. **Save-System**: `src/save/` ist aktuell **leer** (kein `active_run_v1`
   im Repo). Sobald ein Run-Snapshot gebaut wird, muss dort
   `buildings: PlacedBuildingSave[]`
   `{ col, row, defId, tier, blockerTileIdx, totalInvested }` mit. Kein
   Blocker für Phase A/B, aber im Hinterkopf behalten.

### rev3 — ECS-Stolperfallen (vor Umsetzung eingearbeitet)

8. **Registry mappt auf `buildingEntityId`, nicht `npcEntityId`** (Lv3-Guard
   hat 2 Wächter auf demselben Tile): Ein `Map<tileIdx, npcEntityId>` würde
   den zweiten Wächter überschreiben, und sein Tod würde den Weg fälschlich
   freigegeben. Lösung: `Map<tileIdx, buildingEntityId>`, gesetzt bei
   `placeBuilding`, gelöscht erst bei `sellBuilding` (nie bei Tod/Revive).
9. **`engaged` gegen Ghost-Locks absichern**: Turm erschießt gebundenen
   Feind → Zähler könnte hängen bleiben und der Wächter blockiert nie
   wieder. Lösung: **frische Berechnung pro Tick** — Feind merkt sich nur
   `engagedNpcId: number | null`; `blockerCombatSystem` zählt `npc.engaged`
   zu Tickbeginn aus den lebenden gebundenen Feinden neu (billig bei wenigen
   NPCs). Zusätzlich garantierte Systemreihenfolge (siehe 2.3).
10. **Wellenstart-Trigger über `waveActive`-Flanke** (`false→true`), nicht
    `waveIndex`-Vergleich: ein falsch initialisiertes `lastSeenWaveIndex`
    (-1) löst sonst vor Welle 1 einen Doppel-Spawn aus. Pro-Sim-Flag
    `prevWaveActive` im System-Closure, initial `false`.
11. **Gemeinsamer Pure-Helper `findBlockerTile(map, blockers, col, row)`**
    in `src/sim/buildings.ts`: wird von `canPlaceBuildingAt`,
    `placeBuilding` UND `render/placement.ts` (Vorschau-Rune) aufgerufen —
    angezeigter und tatsächlich gewählter Tile stimmen zu 100% überein.

### rev4 — Reentrancy- & Timing-Fixes

12. **movement.ts stoppt bereits gebundene Feinde VOR der Slot-Suche**
    (kritisch): Ohne dieses Ordering liefert `firstFreeGuard` in Tick 2
    `null`, weil der Cap durch den OWN绑定 von Feind A erreicht ist — Feind A
    würde an seinem eigenen Gegner vorbeifufen. Fix: erst
    `engagedNpcId != null && NPC lebt` → stop; dann erst für ungebundene
    Feinde nach freien Slots suchen (Code in 2.4).
13. **`prevWaveActive = false` bei Generation-Bump**: Mid-Wave-Restart
    (`waveActive === true`) würde beim neuen Run sofort die Flanke
    vortäuschen. Das Generation-Reset in `garrisonSystem` setzt
    `prevWaveActive` neben `blockers.clear()` mit zurück.
14. **`attacking` im Snapshot als Zeitfenster, nicht als 1-Tick-Bolean**:
    `attacking: npc.attackTimer > cooldown - 0.15` — bei variablen
    Framerates (mobile, 30fps + Speed 3×) wird der Hieb sonst verschluckt,
    weil Snapshot und Render-Tick nicht 1:1 koinzidieren.

### rev5 — Weg-Tile-Suche (Eck-Waypoint-Falle)

15. **`aheadTileIdx` statt `wps[en.waypointIndex]`** (kritisch für 2.3/2.4):
    Routes speichern nur **Eckpunkte**, keine Einzelschritte (ein Segment
    kann 3–4 Tiles lang sein). Ein Check nur auf `blockers.get(wps[…])`
    würde Guards auf geraden Straßenstücken komplett ignorieren — und
    Feinde erst 3–4 Tiles **vor** dem Eckpunkt einfrieren, wenn dort ein
    Guard steht. Fix: aus Position + Laufrichtung den unmittelbar
    vorausliegenden Tile berechnen und `aheadTile ?? curTile` abfragen —
    so funktionieren Guards auf **jedem** Wegtile und Feinde stoppen direkt
    vor dem Schild. Gleicher Helper für movement.ts UND
    blockerCombatSystem (Phase 2), damit Bind und Stop nie divergieren.
16. **Timer-Richtung festgezurrt**: `npc.attackTimer` startet bei 0
    (sofort schlagbereit), wird nach jedem Treffer auf
    `stats.attackCooldown` gesetzt und zählt per `attackTimer -= dt`
    herunter. Damit stimmt das Zeitfenster
    `attackTimer > cooldown - 0.15` exakt: kurz nach dem Treffer ist das
    Fenster offen, verstreicht der Timer schließt es wieder — und
    `meleeTimer` (Feindseite) nutzt dieselbe Konvention.

---

## 1. Datenschicht — `src/data/types.ts` (alle Balancing-Zahlen hier)

```ts
export interface BuildingDef {
  id: string;
  displayName: string;
  cost: number;
  meshRecipe: string;
  color: [number, number, number];   // Glow-/Tint-Akzent wie Türme
  npcDefId: string;                  // Garnison-Typ
  garrisonSizes: number[];           // pro Tier: [Lv1, Lv2, Lv3] (explizit, balancierbar)
  needsAdjacentPath: boolean;        // guard: true (Blocker nötig), outpost: false
  // Nur Guard: Engage-Limit pro Tier (Feinde, die gleichzeitig gebunden werden).
  // Array wie garrisonSizes, damit Lv3 z.B. [1, 1, 2] fahren kann.
  maxEngaged?: number[];
  upgradeTiers: {                    // wie Türme: Index = aktuelles Tier
    cost: number;
    healthMultiplier: number;
    damageMultiplier: number;
  }[];
}

export interface NpcDef {
  id: string;
  displayName: string;
  health: number;
  damage: number;          // NPC-Schlag
  attackCooldown: number;  // s zwischenNPC-Schlägen
  attackRange: number;     // Nahkampf-Distanz
  mode: "blocker" | "attacker";
  // Nur attacker: wie weit der Söldner von homeX/homeY läuft
  leashRange?: number;
  moveSpeed?: number;      // nur attacker (Tiles/s)
  meshRecipe: string;
  color: [number, number, number];
}
```

**EnemyDef-Ergänzung** (Feind-Zermalmung des Blockers):

```ts
// Schaden, den ein Feind pro Nahkampf-Treffer auf einen Blocker anwendet
// (ungefähr normaler damage-Wert, ggf. leicht erhöht — Feinde sind
// Monster, keine Tadler).
meleeDamage: number;       // z.B. grunt 6, runner 4, tank 12, boss 25
meleeCooldown: number;     // s zwischen Blocker-Treffern, z.B. 1.0
```

Bestehende Enemy-Defs bekommen diese zwei Felder (Placeholder-Werte, Tune
später isolated hier).

**Export-Konstanten** (gleiches Muster wie `TOWER_DEFS`/`ENEMY_DEFS`):

```ts
export const BUILDING_DEFS: Record<string, BuildingDef>;  // guard, outpost
export const NPC_DEFS: Record<string, NpcDef>;            // guardNpc, raiderNpc
export const BUILDING_LIST: BuildingDef[];                // feste Reihenfolge für UI/Hotkeys
                                                          // (Index 0 → Taste 5, Index 1 → Taste 6)
```

**Resolve-Funktionen analog `towerStats`** in `src/sim/world.ts` —
**explizite Tier-Index-Resolution** (rev7; abweichend von der kumulativen
Multiplikation in `towerStats`, weil `garrisonSizes`/`maxEngaged` ebenfalls
explizite Tier-Arrays sind — ein Konsistenzmodell pro System):

```ts
function buildingStats(defId: string, tier: number) {
  const def = BUILDING_DEFS[defId];
  const up = tier > 0 ? def.upgradeTiers[tier - 1] : null;  // Index 0 = Upgrade 0→1
  return {
    healthMultiplier: up?.healthMultiplier ?? 1,
    damageMultiplier: up?.damageMultiplier ?? 1,
    garrisonSize: def.garrisonSizes[tier],
    maxEngaged: def.maxEngaged?.[tier] ?? 1,
  };
}

// rev8 — Signatur festgezurrt: healthMultiplier/damageMultiplier liegen auf
// BuildingDef.upgradeTiers (NICHT auf NpcDef). npcStats nimmt deshalb die
// BUILDING-DefId entgegen und holt sich def.npcDefId + buildingStats(...) intern —
// sonst müsste man für npcStats("guardNpc", tier) erst rückwärts das zugehörige
// Gebäude suchen. Alle Aufrufer (garrisonSystem, npcCombatSystem,
// blockerCombatSystem, upgradeBuilding) kennen das Gebäude ohnehin.
function npcStats(buildingDefId: string, tier: number) {
  const def = BUILDING_DEFS[buildingDefId];
  const npc = NPC_DEFS[def.npcDefId];
  const stats = buildingStats(buildingDefId, tier);
  return {
    health: npc.health * stats.healthMultiplier,
    damage: npc.damage * stats.damageMultiplier,
    attackCooldown: npc.attackCooldown,
    attackRange: npc.attackRange,
    leashRange: npc.leashRange ?? 0,
    moveSpeed: npc.moveSpeed ?? 0,
  };
}
```

Ein eigenes Tier-Feld am NPC ist bewusst nicht nötig — `tier` wird immer von
der Building-Referenz (`building.tier`) durchgereicht.

→ Alle Multiplizizer laufen an einem Ort zusammen (Balancing-Trennung).

**Placeholder-Zahlen:**

| Building | cost | NPC-HP | NPC-DMG | Cd | Range | Leash | Garnison (L1/L2/L3) | maxEngaged |
|---|---|---|---|---|---|---|---|---|
| guard   | 60  | 80 | 4 | 1.0 | 0.6 | –   | 1 / 1 / 2 | 1 (Lv3: 2) |
| outpost | 110 | 45 | 7 | 0.8 | 0.9 | 2.2 | 2 / 2 / 3 | – |

Upgrade-Kosten im Türme-Muster (~1.5–2× Basis pro Stufe). `meleeDamage`
Placeholder: grunt 6 / runner 4 / tank 12 / boss 25, `meleeCooldown: 1.0`.

---

## 2. Sim-Schicht

### 2.1 Komponenten — `src/sim/world.ts`

```ts
Building: { defId, tier, npcIds: number[], blockerTileIdx: number | null }
Npc:      { defId, buildingId, mode, attackTimer, targetId: number | null,
            homeX, homeY, facingX, facingY, engaged: number }
// Wiederverwendet: Position, Health, Dead, Movable
```

`engaged` ist **abgeleiteter State**: wird zu Beginn jedes Ticks von
`blockerCombatSystem` neu aus den lebenden Feinden gezählt, die diesen NPC
als `engagedNpcId` gemerkt haben (Ghost-Lock-frei, s.u. 2.3). Niemand
anders schreibt jemals auf `engaged`.

**Enemy-Komponente** bekommt zusätzlich:

```ts
engagedNpcId: number | null   // an welchen Wächter dieser Feind gebunden ist
meleeTimer: number            // Attack-Tick gegen den Blocker
```

`facingX/facingY` auf der Npc-Komponente: wird vom Sim auf den aktuellen
Ziel-/Waypoint-Feind bzw. den vorherigen Waypoint gepflegt und 1:1 in den
Snapshot gespiegelt (Render rotiert clean, siehe 3.3).

`Enemy`-Komponente bekommt ein Feld `meleeTimer: number` (Spawn = 0), für
den Blocker-Angriffs-Tick.

### 2.2 Blocker-Registry — `src/sim/blockers.ts` (neu)

- **`Map<number /*tileIdx*/, number /*buildingEntityId*/>`** pro Sim-Instanz.
  Bewusst auf Building gemappt, **nicht** auf NPC (Lv3-Guard hat 2 Wächter
  auf demselben Tile — ein NPC-Key würde den ersten überschreiben und sein
  Tod den Weg fälschlich freigegeben).
- **Lebenszygarie**: Eintrag wird bei `placeBuilding` einmalig gesetzt und
  erst bei `sellBuilding` gelöscht. Tod/Revive von Wächtern ändern die
  Registry **nie** — Wegfreigabe ergibt sich automatisch, weil movement und
  blockerCombat nur den ersten **lebenden** Wächter mit freiem Engage-Slot
  akzeptieren.
- **Reservierung**: `placeBuilding` über `findBlockerTile()` (2.6) —
  nächster freier Nachbar-Wegtile (tile===1, nicht reserviert). Slot ist
  ab Platzierung reserviert, auch bevor der erste Wächter lebt.
  `canPlaceBuildingAt` prüft: `findBlockerTile(...) != null`.
- **Slot-Suche** (Helper in `blockers.ts`):
  `firstFreeGuard(building)`: iteriert `building.npcIds`, gibt den ersten
  NPC mit `engaged < buildingStats(defId, tier).maxEngaged` zurück, sonst
  null. **Keine Dead-Prüfung nötig (rev7):** `garrisonSystem` filtert
  `npcIds` zu Tickbeginn auf lebende Entities (2.3), damit die Liste
  jederzeit sauber ist.
- Bei Generation-Bump (World-Reset) wird die Registry geleert (Muster wie
  `snapshot.generation`).

### 2.3 Neue Systeme — `src/sim/systems/buildings.ts` (neu, vor cleanup registriert)

1. **`garrisonSystem`** (order: vor cleanup):
   - **Dead-Bereinigung zu Tickbeginn (rev7):**
     `building.npcIds = building.npcIds.filter(id => {
        const e = world.getEntity(id);
        return e != null && !e.has(Dead);
     })` — läuft IMMER vor `cleanup.ts` (das Dead-Entitäten im selben Tick
     purgt). Damit enthält `npcIds` jederzeit nur lebende NPCs, `npcAlive`
     ist schlicht `npcIds.length`, und `firstFreeGuard` braucht keine
     Dead-Prüfung.
   - **Pre-Wave-Spawn vs. Wave-Revive (rev7, eindeutig):**
     `placeBuilding` spawnnt die Garnison **immer sofort** (Build-Phase
    oder mitten in der Welle). Bei der Wellenstart-Flanke füllt
     `garrisonSystem` NUR fehlende Slots auf
     (`garrisonSize - npcIds.length`) — ein Doppel-Spawn vor Welle 1 ist
     damit strukturell ausgeschlossen (gestorbene Slot-Count wird ergänzt,
     volle Garnison = No-Op).
     Frische NPCs spawnen bei `homeX/homeY` mit
     `Health = npcStats(def.buildingDefId, tier)` — Signatur s. Abschnitt 1
     (rev8: `npcStats(buildingDefId, tier)`, kein NPC-DefId-Rückwärts-Lookup).
   - **Upgrade-Revive:** `upgradeBuilding` (2.6) nutzt dieselbe Spawn-Hilfe
     für alle fehlenden Slots.
2. **`npcCombatSystem`** (`with: [Npc, Health]`, `without: [Dead]`):
   *(Reihenfolge-Garantie: `garrisonSystem → npcCombatSystem →
   blockerCombatSystem → cleanup` — in `systems/index.ts` in dieser Folge
   registrieren; cleanup purgt Dead zuletzt, wie bestehend.)*
   - `blocker`: greift den gebundenen Feind an — Ziel-Suche über
     **`enemy.engagedNpcId === npc.id`** (bevorzugt) oder nächsten Feind
     innerhalb **1.2 Tiles** vom Blocker-Tile-Zentrum. **Nicht nur „Feind
     auf dem eigenen Tile" (rev7):** Feinde werden via aheadTile-Check
     ~0.6–0.85 Tiles VOR dem Tile gestoppt und stehen nie auf ihm — ein
     Tile-Check ließe den Wächter nie zuschlagen. `attackTimer` →
     `applyHit(feind, stats.damage)`.
   - `attacker` — **Leash-Targeting-Regel (rev7, eindeutig):**
     1. Suche nächsten Feind innerhalb **`leashRange` (2.2) um
        `(homeX, homeY)`** — NICHT um attackRange (sonst läuft der Söldner
        nie los, wenn ein Feind 1.5 Tiles entfernt steht).
     2. `dist(npc, enemy) > attackRange (0.9)`: Vektorintegration auf den
        Feind zu (`moveSpeed`, z.B. 2.8 Tiles/s).
     3. `dist <= attackRange`: stoppen + Nahkampfschlag (`attackTimer`).
     4. Kein Ziel innerhalb `leashRange`: zurück zu `(homeX, homeY)`.
     Kein A*, keine Velocity-Komponente nötig (Position-Integration im
     System, deterministisch).
   - Gemeinsame `applyHit`-Hilfe aus `attack.ts` exportieren (nicht
     duplizieren).

3. **`blockerCombatSystem`** (`with: [Enemy, Position]`, `without: [Dead]`) —
   die Antwort auf Review-Punkt 1, plus Ghost-Lock-Absicherung:
   - **Phase 1 — Engage-Neuberechnung** (Tickbeginn, ghost-lock-frei):
     Für jeden lebenden Guard-NPC `engaged = 0` setzen, dann über alle
     lebenden Feinde mit `engagedNpcId != null` die Zähler hochzählen —
     aber nur, wenn der gemerkte NPC noch lebt. Turm-tote Feinde und
     wächter-tote Feinde lösen damit automatisch Loslösung aus, ohne dass
     jemand explizit decremen muss. (Bei wenigen NPCs ~kostenlos; keine
     permanente Engage-Map nötig.)
   - **Phase 2 — Binden**: Für jeden ungebundenen Feind: Registry-Lookup
     über den **`aheadTileIdx`-Helper** (2.4, NICHT `wps[waypointIndex]` —
     sonst blockieren Guards nur auf Eck-Waypoints) → Building →
     `firstFreeGuard(building)`. Freien Slot gefunden:
     `feind.engagedNpcId = npc.id`, `meleeTimer = 0`, `vel = 0`.
     Kein freier Slot (Cap erreicht): Feind läuft einfach vorbei.
   - **Phase 3 — Häue + Break-Distanz**: Gebundene Feinde ticken
     `meleeTimer -= dt`; bei `<= 0`: `applyHit(engagedNpcId-NPC, def.meleeDamage)`
     + Reset auf `def.meleeCooldown`. Loslösung (`engagedNpcId = null`) nur,
     wenn der Wächter tot ist ODER `dist(enemy, npc) > 1.35 Tiles`
     **(rev7-Hysterese):** Gestoppte Feinde stehen 0.6–0.85 Tiles vor dem
     Blocker-Tile, diagonal gestoppt sogar ~0.78–1.05. Ein Break bei >1.0
     würde solche Feinde im Folgetick sofort wieder lösen → Endlosschleife
     (Zucken). 1.35 gibt Luft; Re-Bind passiert nahtlos über Phase 2.
   - Registry ist plain `Map<tileIdx, buildingId>` auf dem Sim — keine
     Allokation pro Frame außer bei Bind/Lose.

### 2.4 Movement — `src/sim/systems/movement.ts` (~20 Zeilen)

**Weg-Tile-Helper (rev5, geteilt mit `blockerCombatSystem`):** Routes sind
Eckpunktpfade — der nächste Waypoint kann 3–4 Tiles entfernt sein. Ein
Check nur auf `wps[en.waypointIndex]` ignoriert Guards auf geraden
Straßenstücken und friert Feinde mehrere Tiles vor dem Wächter ein. Statt
dessen: unmittelbar vorausliegenden Tile aus Position + Laufrichtung
bilden:

```ts
// directionsToWaypoint: Laufrichtung zum aktuellen Ziel-Waypoint
let dirX = 0, dirY = 0;
{
  const tx = ctx.tileCenterX[wps[en.waypointIndex]] - pos.x;
  const ty = ctx.tileCenterY[wps[en.waypointIndex]] - pos.y;
  const d = Math.hypot(tx, ty) || 1;
  dirX = tx / d; dirY = ty / d;
}
// Tile, das der Feind als Nächstes BETRITT (0.55 ≈ halbe Tile-Hälfte +
// epsilon; bei sehr hoher Speed pro Tick deckt 0.55 den Tick-Schritt
// nicht immer ab → Fallback auf aktuellen Tile):
const aheadCol = Math.floor(pos.x + dirX * 0.55);
const aheadRow = Math.floor(pos.y + dirY * 0.55);
// BOUNDS-CHECK vor der Index-Berechnung: ohne den wrappt col = -1
// mathematisch auf den rechten Rand der Vorzeile (aheadIdx wird ein
gültiger, aber FALSCHER Index → Guard blockiert auf der gegenüberliegenden
// Straßenseite).
const inBounds =
  aheadCol >= 0 && aheadCol < ctx.map.width &&
  aheadRow >= 0 && aheadRow < ctx.map.height;
const aheadIdx = inBounds ? aheadRow * ctx.map.width + aheadCol : -1;
const curIdx = Math.floor(pos.y) * ctx.map.width + Math.floor(pos.x);
const probeIdx = aheadIdx >= 0 && blockers.has(aheadIdx) ? aheadIdx : curIdx;
```

Dann die zwei Stopschritte in dieser Reihenfolge (rev4-Ordering bleibt):

```ts
// 1. Bereits an einen lebenden Wächter gebundener Feind bleibt stehen.
//    (MUSS vor der Slot-Suche passieren — sonst sieht Feind A in Tick 2
//    seinen eigenen Bind als "Cap erreicht" und läuft vorbei.)
if (en.engagedNpcId != null) {
  const boundNpc = world.getEntity(en.engagedNpcId);
  if (boundNpc && !boundNpc.has(Dead)) {
    vel.dx = 0;
    vel.dy = 0;
    continue;
  }
  en.engagedNpcId = null;   // Wächter tot → Loslösung
}

// 2. Ungebundener Feind: wartet nur, wenn auf dem VORAUSLIEGENDEN Wegtile
//    (aheadTile ?? curTile — s. Helper oben) ein FREIER Slot wartet.
const buildingId = blockers.get(probeIdx);
if (buildingId != null) {
  const building = world.getEntity(buildingId);
  const guard = building && !building.has(Dead)
    ? firstFreeGuard(building)   // erster lebender Wächter mit freiem Slot
    : null;
  if (guard) {
    vel.dx = 0; vel.dy = 0;
    continue;   // warten bis Slot frei oder alle Wächter tot
  }
  // else: Cap erreicht oder keine lebenden Wächter → weiterlaufen ("vorbei")
}
```

Das eigentliche Setzen von `engagedNpcId` passiert weiterhin ausschließlich
in `blockerCombatSystem` (Phase 2) — movement liest und löscht nur, setzt
nie. Damit bleibt eine einzige Schreibquelle für den Bind-State erhalten.

**Edge-Case Speed 3×:** Bei hoher Speed kann ein Tick weiter laufen als
0.55 Tiles. Akzeptabel: der Feind bremst im Folgetick vor dem Guard (Stop
tritt eine Positionslate verzögert ein) — kein Desync, da der Blocker-Tile
beim Betreten ohnehin via `curTile`-Fallback greift. Wer es millimeter-
genau will, extended den Vektor auf `max(0.55, speed * dt)` — bewusst
erstes Mal einfach gehalten.

### 2.5 Wave-Spawner — `src/sim/systems/waveSpawner.ts` (~8 Zeilen)

Der `garrisonSystem` merkt sich im System-Closure ein **`prevWaveActive`
(Startwert `false`)** und reviviert bei der steigenden Flanke
`ctx.waveActive && !prevWaveActive` — exakt analog zum `startWave()`-
Übergang. **Bewusst kein `waveIndex`-Vergleich**: ein falsch initialisiertes
`lastSeenWaveIndex = -1` löst sonst vor Welle 1 einen ungewollten
Doppel-Spawn aus. Kein neuer ctx-Feld, keine waveSpawner-Änderung nötig.

**Restart-Absicherung (rev4):** Im bestehenden Generation-Check des
Systems (`snap.generation !== lastGeneration`-Muster aus entitySync /
`resetBookkeeping`) wird zusätzlich **`prevWaveActive = false`** gesetzt.
Sonst startet ein Mid-Wave-Restart (`waveActive === true` beim Reset) die
Garnison beim neuen Run sofort mit einer scheinbaren Flanke — Doppel-Spawn
bzw. Revive ohne Welle.

### 2.6 Platzierung — `src/sim/buildings.ts` (neu, analog `build.ts`)

- **`findBlockerTile(map, blockers, col, row): number | null`** — reiner
  Lese-Helper (keine Side Effects): nächster freier, unreservierter
  Nachbar-Wegtile, deterministische Suchreihenfolge (N, O, S, W). Wird von
  `canPlaceBuildingAt`, `placeBuilding` UND `render/placement.ts`
  (Vorschau-Rune, 3.4) aufgerufen → Preview und Realität können nie
  divergieren (auch an Ecken zwischen mid-/long-Pfad).
- `canPlaceBuildingAt(sim, ctx, col, row, defId)`: Tile-Typ + (guard:)
  `findBlockerTile(...) != null`.
- `placeBuilding`: Kosten, dann **nur bei `def.needsAdjacentPath === true`**
  `blockerTileIdx = findBlockerTile(...)` + **Registry-Eintrag
  `tileIdx → buildingEntityId`** (einziger Ort, der sie setzt). Ohne das
  Gate reserviert ein neben der Straße gebauter **Outpost versehentlich
  einen Wegtile** — der wird für jeden anderen Guard unnutzbar.
  - **Guard** (`needsAdjacentPath: true`): Garnison spawnen
    (`garrisonSizes[tier]`), Positionen: alle auf dem Blocker-Tile,
    **optisch versetzt** — Versatz wird NICHT im Sim gespeichert, sondern
    vom Render senkrecht zur Wegrichtung berechnet (±0.22), damit der Sim
    tidy bleibt.
  - **Outpost** (`needsAdjacentPath: false`): `blockerTileIdx = null`;
    Garnison startet an der Gebäudemitte (`homeX/homeY = col + 0.5,
    row + 0.5`) — aber **nicht alle NPCs auf denselben Punkt (rev7):**
    leichte feste Slot-Offsets um die Mitte, z.B.
    `(-0.22, +0.22)`, `(+0.22, +0.22)`, `(0, -0.24)` (dritter Slot ab
    Lv3); sonst stehen 2–3 Söldner exakt übereinander. Leash-Bewegung
    regelt den Rest (2.3).
- `upgradeBuilding` — **expliziter Ablauf (rev7):**
  1. Gold abziehen (`ctx.gold -= up.cost`, `onGoldChange`).
  2. `building.tier++`, `building.totalInvested += up.cost`.
  3. Bestehende lebende NPCs in `npcIds` auf neue
     `npcStats(defId, newTier)` aktualisieren: `Health.max` skalieren UND
     `Health.current = Health.max` (full heal — sonst wirkt das Upgrade
     halb kaputt bei halb HP).
  4. Fehlende Slots sofort nachspawnen
     (`newGarrisonSize - npcIds.length`) — ersetzt tote NPCs und fügt beim
     Lv3-Guard den 2. Wächter hinzu (Sofort-Revive, Barracks-Prinzip).
- `sellBuilding`: NPCs löschen + **Registry-Eintrag löschen** (einziger
  Ort, der ihn löscht, außer Generation-Reset); Refund wie Türme (100%
  zwischen Wellen / 70% in Welle), `totalInvested` auf der
  Building-Komponente für Save/Zukunft mitzählen.

### 2.7 Snapshot — `src/data/types.ts` + `src/sim/snapshot.ts`

```ts
SnapshotBuilding { id, defId, x, z, tier,
                   blockerX: number | null, blockerZ: number | null,
                   // Ausrichtung zur Straße (rev7): Vektor Gebäude →
                   // blockerTile (Guard) bzw. Gebäude → nächster Nachbar-
                   // Wegtile (Outpost), Fallback (0, 1). Der Render rotiert
                   // das Mesh (offene Palisade / Torbogen zeigt zur Straße).
                   facingX: number, facingZ: number,
                   npcAlive: number, npcMax: number }
SnapshotNpc { id, defId, x, z, hp, hpMax,
              facingX: number, facingZ: number,  // aus Npc.facingX/facingY
              attacking: boolean,               // Zeitfenster, s.u.
              // Render-Versatz für mehrere Wächter auf einem Blocker-Tile
              // (Lv3-Guard) OHNE ECS-Lookup (rev7): Position =
              // blockerTile ± 0.22 senkrecht zur Wegrichtung.
              slotIndex: number,                // 0..slotCount-1 in npcIds
              slotCount: number,                // npcIds.length
              blockerX: number | null, blockerZ: number | null }
```

**`attacking` als Zeitfenster statt 1-Tick-Bolean (rev4):**
`attacking: npc.attackTimer > cooldown - 0.15`. Ein reines Flanken-Bolean
(war-Tick vs. nicht-war-Tick) wird bei variablen Framerates verschluckt —
bei 30fps auf Mobile oder 3×-Speed passt ein ganzer Hieb zwischen zwei
Snapshots durch. Das 0.15s-Fenster übersteht garantiert jeden Frame und der
Render triggert die Hieb-Anim einmalig pro Fenster (Edge-Detection im
`AllyFleet`).

`blockerX/blockerZ` im Snapshot, damit der Render die Wegrichtung für den
optischen Versatz der Wächter ableiten kann (Vektor Gebäude→Blocker-Tile).

---

## 3. Render-Schicht

### 3.1 Meshes — `src/render/meshes.ts` (Erweiterung)

**`guardPost`** (~400–600 Tris): Stein-Fundament + Sandsteinsockel;
halbrunde Holz-Palisade (Wegseite offen); Sandbags + Schild-Ständer;
Laterne am Pfahl (LIT-Layer, warmer HDR-Orb, pulsiert); blaues Banner
(Blau = defensiv); Rune am Boden auf dem auto-gewählten Blocker-Tile
(wird als separates kleines Decal-Mesh gerendert, s. 3.3).

**`outpost`** (~700–900 Tris): Sandstein-Festung wie Bomber (Zinnen,
Eisenreifen, Torbogen zur Wegseite); Cabane + Lagerfeuer (rote Ember als
LIT-Layer); **rotes** Banner (Rot = aggressiv); Speerständer; Truhen.

**Tier-Ansätze** (`buildTierMesh`-Muster): Lv1 Gold-Beschlag (Ring am
Sockel, goldne Pfahllspitzen), Lv2 radiant Platin (Platin-Zinnen, Zusatz-
Fahnen, emissive Rune). Keys `<recipe>|1` / `<recipe>|2`, Materialien wie
bei Türmen (`tierGoldMaterial` / `tierRadiantMaterial`).

### 3.2 NPCs — `src/render/npcs.ts` (neu)

Analog `enemies.ts`/`EnemyFleet`:

- **`guardNpc`** (~250 Tris): Wächter mit runden Schild (zeigt zur
  Wegrichtung), Spear, blaue Tunic, Metallschultern, LIT-Visor.
- **`raiderNpc`**: schlanke Silhouette, Rot-Schal, zweishort-Blades,
  roter LIT-Augenschlitz.
- **Tod rein renderseitig**: `cleanup.ts` entfernt Dead-Entitäten sofort im
  selben Tick (bestehendes Muster) — der Snapshot zeigt nie „halb-tote"
  NPCs. `AllyFleet` erkennt verschwundene IDs zwischen zwei Snapshots und
  spielt Partikel-Burst + kurze Umfall-Anim (Rotation-X + Sink + grauer
  Tint über ~0.4s) auf einer kleinen Dead-List, danach Instance frei.
  Exakt das Death-Diff-Muster aus `syncEnemies`.
- **Revive-FX**: goldener Spawn-Puff (wie `spawnLevelPop`) + Scale-In 0.2s.
- **Idle**: Y-Bob-Atmen; Yaw smoothes zu `facingX/facingZ` aus dem Snapshot
  (Wächter schauen zum kommenden Weg, Söldner zum Ziel) — gleiches
  Turn-Toward-Muster wie Turm-Aim.
- **Angriff**: kurzer Hieb (Waffen-Roll) + Kick, getriggert durch das
  `attacking`-**Zeitfenster** aus dem Snapshot (`attackTimer > cooldown -
  0.15`, s. 2.7). Der Render merkt die steigende Flanke
  (`attacking && !warAttacking`) und spielt den Hieb einmalig — bei
  30fps/3×-Speed wird kein Hieb verschluckt.

### 3.3 Anbindung — `src/render/entitySync.ts` (Erweiterung)

- `syncBuildings(snap)`: InstancedManager je Recipe + Tier-Overlays —
  Turm-Muster (Lit-Part pulsierend, keine Aim-Rotation), aber **mit
  Y-Rotation aus `facingX/facingZ`** (rev7):
  `Math.atan2(b.facingX, b.facingZ)`, gerastert auf 90°-Schritte —
  Torbogen (Outpost) und offene Palisade (Guard) zeigen immer zur Straße.
  0 Extra-Draw-Calls (Rotation ist Teil der Instance-Matrix).
- `syncNpcs(snap)`: `AllyFleet.upsert` + HP-Bars. **Keine neuen Meshes
  (rev7):** die bestehenden `hpBg`/`hpFg`-Manager werden mitbenutzt —
  Feind- und NPC-Entity-IDs stammen aus derselben ECS-Welt und sind
  damit garantiert unikat; `instanceColor` färbt pro Instanz
  (#3b82f6 Blau für guardNpc, #ef4444 Rot für raiderNpc). `syncActive`
  bekommt die Vereinigung aus `activeEnemyIds ∪ activeNpcIds`. Spart
  2 Draw-Calls; Capacity der Bar-Manager (2048) reicht bei Weitem.
- **Blocker-Tile-Indikator**: pro Guard-Gebäude ein kleines Rune-/Schild-
  Decal auf `blockerX/blockerZ` (additive, gedimmt solange kein Feind
  gebunden, hell wenn Engage aktiv) — gleiche InstancedManager-Strategie
  wie der Glow-Orb.
- IDs in `activeIds`-Sets, Pruning wie Türme, Generation-Reset wie
  `resetBookkeeping`.

### 3.4 Placement-Preview — `src/render/placement.ts`

Wenn im Store ein **Gebäude** aktiv ist (`buildTarget.kind === "building"`,
s. Abschnitt 4):

- Validierung über `canPlaceBuildingAt(sim, ctx, col, row, defId)` statt
  `canPlaceAt` (Türme bleiben beim alten Pfad).
- **Guard:** `findBlockerTile(ctx.map, sim.blockers, col, row)` aufrufen
  und auf dem zurückgegebenen Wegtile das Vorschau-Schild-/Runen-Decal
  einblenden — gleicher Pure-Helper wie `placeBuilding`, also 100% deckung-
  gleich mit der Realität.
- **Outpost:** `leashRange` als dünnen Bodenring um das Gebäude.

### 3.5 Draw-Call-Budget

| Mesh | Calls |
|---|---|
| guardPost base + 2 Tiers | 3 |
| outpost base + 2 Tiers | 3 |
| guardNpc body + glow | 2 |
| raiderNpc body + glow | 2 |
| NPC-HP-Bars (hpBg/hpFg-Wiederverwendung, s. 3.3) | 0 |
| Blocker-Decal | 1 |

≈ **11 winzige Calls**, <1k Tris pro Typ — im Rahmen (Türme: ~21).
**rev8:** Keine separaten NPC-HP-Bar-Meshes anlegen — die bestehenden
`hpBg`/`hpFg`-Manager werden per `instanceColor` mitbenutzt (0 Extra-Calls,
details in 3.3).

---

## 4. UI — `src/ui/hud.tsx` + `src/ui/store.ts` + `src/main.tsx`

- **Einheitlicher Build-Selection-State (rev7):**
  `buildTarget: { kind: "tower" | "building"; defId: string } | null`
  ersetzt das reine `previewDefId` — eindeutig unterscheidbar, ob Turm
  oder Gebäude gebaut wird.
- **Selektion gegenseitig ausgeschlossen:** beim Auswählen eines Gebäudes
  `selectedTower = null` und umgekehrt (`selectedBuilding: SelectedBuilding
  | null` analog `SelectedTower`).
- **Map-Klick/Tap (main.tsx):** im Build-Modus wie bisher; außerhalb
  erst `towerAt(sim, col, row)`, dann (falls null) `buildingAt(sim, col,
  row)` prüfen und `selectedBuilding` öffnen.
- Build-Menu: Sektion „Buildings" unter Türme, gleiche Popover-Komponente,
  eigene Swatches (Schild / Kreuzbogen); Buttons bei `gold < cost`
  deaktiviert (disabled/ausgegraut, wie bei Türmen). Iteration über
  `BUILDING_LIST` (feste Reihenfolge für stabile Hotkey-Zuordnung).
- **Hotkeys `5`/`6`** mit demselben Input-Focus-Guard wie 1–4.
- Float-Panel für `selectedBuilding`: Name, Tier (Lv 1–3), Garnison-Status
  (`npcAlive`/`npcMax`), Upgrade-Button (Kosten + Affordability, bei
  `tier >= 2` → „Max"), Sell-Button (Refund-Betrag).
- Optional (Ausbaustufe): Rally-Point-Button im Float-Panel, um
  `blockerTileIdx` auf einen anderen freien Nachbar-Wegtile umzuschalten.

---

## 5. Balancing-Trennung

| Concern | Ort |
|---|---|
| Alle Zahlen (Kosten, HP, DMG, Cd, Garnison, meleeDamage/Cooldown, Leash) | `data/types.ts` |
| Multiplizizer-Auflösung | `sim/world.ts`: `buildingStats` / `npcStats` |
| Regeln/Verhalten | `sim/systems/*` (keine Zahlen) |
| Visuals | `render/*` (nur Snapshot) |

---

## 6. Phasen (jeweils lauffähig + testbar)

1. **Phase A — Daten & Stats** (~1h): Defs + EnemyDef-Felder + Stats-
   Resolver + `sim.test.ts`-Tier-Test.
2. **Phase B — Sim-Kern** (~3h): Komponenten (inkl. `engagedNpcId`/
   `meleeTimer` am Enemy), `blockers.ts` (Building-Keyed + `firstFreeGuard`),
   `systems/buildings.ts` (garrison + npcCombat + **blockerCombat** mit
   frischer Engage-Berechnung), `findBlockerTile()`-Helper, movement-Stop,
   `buildings.ts`-Platzierung, Wave-Revive via `waveActive`-Flanke
   (`prevWaveActive` im Closure), Snapshot-Erweiterung.
   Systemreihenfolge in `index.ts`: garrison → npcCombat → blockerCombat
   → … → cleanup (zuletzt, wie bestehend).
    **Pre-Wave-Test-Erwartung (rev8, eindeutig):** Da `placeBuilding` die
    Garnison sofort spawnnt und der Wellenstart nur fehlende Slots
    (`garrisonSize - npcIds.length`) auffüllt, gilt:
    - Nach `placeBuilding`: `npcIds.length === garrisonSize` (Sofort-Spawn).
    - Start von Welle 1: `npcIds.length` **unverändert** — kein Doppel-Spawn.
    - Erst wenn in Welle 1 ein Wächter stirbt, füllt der Start von Welle 2
      die Garnison wieder auf Sollstärke auf.
    Der Test prüft `npcIds.length` explizit an allen drei Punkten.

    **Headless-Test** (erweitert): Guard platziert → 3 Feinde kommen →
   nur 1 gebunden (Engage-Limit), andere laufen vorbei → Turm erschießt
   gebundenen Feind → **nächster Feind bindet nahtlos** (kein Ghost-Lock) →
   gebundener Feind zerhackt Wächter → Wächter tot, Weg frei, alle laufen
   weiter → Welle 2 startet → Wächter wieder da (einmalig, kein
   Doppel-Spawn vor Welle 1: `npcIds.length` bleibt beim Welle-1-Start
   unverändert, Auffüllung erst ab Welle-2-Start nach Tod) →
   Upgrade in Welle → Sofort-Revive.
   **Lv3-Test**: 2 Wächter binden 2 Feinde parallel; stirbt Wächter #1,
   übernimmt #2; Registry bleibt bis sellBuilding intakt.
   **rev4-Regressions-Tests**:
   - gebundener Feind läuft NICHT vorbei, obwohl sein eigener Bind den Cap
     füllt (2 Ticks lang stehen + schlagen);
   - Mid-Wave-Restart (`waveActive=true` → Reset) → kein Revive/Doppel-
     Spawn vor Welle 1 des neuen Runs;
   - Hieb-Anim triggert bei 30fps-Snapshot-Rate genau einmal pro Hieb;
   - **rev5**: Guard auf geradem Straßenmittelstück (nicht auf einem
     Eck-Waypoint) → Feind stoppt direkt vor dem Schild, NICHT 3 Tiles
     vorher; und umgekehrt: Guard auf Eckwaypoint-Tile blockiert weiterhin.
   - **rev7**: Wächter schlägt gestoppten Feind (steht 0.6–0.85 Tiles vor
     dem Blocker-Tile) ⇒ kein „nie zuschlagender" Wächter; diagonal
     gestoppter Feind zuckt nicht (Break-Hysterese 1.35); Outpost-Söldner
     läuft auf Feind in 1.5 Tiles zu (Leash > attackRange) und kehrt ohne
     Ziel zurück; `buildingStats(guard, 2).maxEngaged === 2`.
3. **Phase C — Render** (~2–3h): Recipes + Tier-Ansätze, `npcs.ts`,
   entitySync (buildings/npcs/decal/HP-Bars), Death/Revive-FX, facing-Smoothing.
4. **Phase D — UI** (~1–2h): Build-Sektion, Hotkeys 5/6, Float-Panel,
   Blocker-Tile-Preview im Placement-Controller.
5. **Phase E — Polish** (~1h): Banner-Winken, Laterne-Flicker, Mobile-Check.

Gesamt ~8–10h, 4 Commits (A+B Sim, C Render, D UI, E Polish).

---

## 7. Datei-Übersicht

**Neu:** `src/sim/blockers.ts`, `src/sim/buildings.ts`,
`src/sim/systems/buildings.ts`, `src/render/npcs.ts`

**Geändert:** `src/data/types.ts`, `src/sim/world.ts`, `src/sim/snapshot.ts`,
`src/sim/systems/index.ts` (Reihenfolge + Registrierung),
`src/sim/systems/movement.ts`, `src/sim/systems/attack.ts` (applyHit export),
`src/render/meshes.ts`, `src/render/entitySync.ts`, `src/render/placement.ts`
(`findBlockerTile`-Preview), `src/ui/store.ts`, `src/ui/hud.tsx`,
`src/main.tsx`, `src/sim/sim.test.ts`

**Nicht mehr geändert:** `src/sim/systems/waveSpawner.ts` — Revive läuft
über die `waveActive`-Flanke im `garrisonSystem` (rev3, Punkt 10).

**Zukunft (kein Blocker):** `src/save/` ist leer — beim ersten
RunSnapshot `buildings: PlacedBuildingSave[]` mitnehmen.