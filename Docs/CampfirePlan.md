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

 before compaction on step 2
 Context compaction failed right after you finished inspecting the simulation files for **Step 2 (2a–2d + headless sim tests)** of the Campfire plan (`C:/Users/Chrizz/Desktop/GAMEDEV/TDG`). Step 1 (`CAMPFIRE_LAYOUT`, `BUILDING_DEFS.campfire`, `NPC_DEFS.fireThrowerNpc`) is already done.

Do not re-explore the codebase or run tile-probe scripts—apply the implementation directly using the exact specifications and findings below, then run the test suite.

### Codebase Findings & Architectural Decisions (Already Verified)
- **Dead entity lifecycle**: `cleanup.ts` marks `Health <= 0` with `Dead` and purges dead entities every tick; `garrisonSystem` filters `Building.npcIds` to living entities at the start of every tick. Because fallen NPC entities do not persist across ticks, implement Lv3 warmth revive via a per-building timer `warmthReviveT` on `Building` that refills empty garrison slots (`npcIds.length < want`) after `reviveAfter[tier]` seconds at `revivePct` HP (`0.6`).
- **Projectile visual placeholder**: Use `visual: "shell"` and `tracer: false` for thrown embers in Step 2 (Step 3 switches this to `"ember"`).
- **Verified buildable tiles on `plain-01` with `TEST_SEED = 12`** (checked via `canPlaceBuildingAt`): `(6,5)`, `(5,5)`, `(7,5)`, `(9,5)`, `(6,7)`, `(5,7)`, `(4,7)`, `(3,7)` are free; `(8,5)`, `(10,5)`, `(11,5)` are blocked by flora. The `mid` route runs east along row 6 (`y = 6.5`, `waypointIndex = 2` heads toward `(14,6)`).

---

### Implementation Checklist (Step 2a–2d)

#### 1. `src/sim/world.ts`
- **`npcStats()`**: Pass through `projectileSpeed: npc.projectileSpeed ?? 0`, `throwWindup: npc.throwWindup ?? 0`, and `burn: npc.burn ? { damagePerSecond: npc.burn.damagePerSecond * stats.damageMultiplier, duration: npc.burn.duration } : undefined`.
- **`Npc` component**: Add `pendingThrow: number` and `throwTargetId: number | null`.
- **`Projectile` component**: Add `sourceId: number` (NPC entity ID for burn stacks; `0` for towers/melee).
- **`Status` component**: Add optional `sources?: number[]` (`"burn"` only: up to 3 distinct NPC source IDs, `0` = empty; `"slow"` leaves `sources` undefined).
- **`Building` component**: Add `warmthReviveT: number`.

#### 2. `src/sim/buildings.ts`
- Import `CAMPFIRE_LAYOUT` from `../data/types.ts`.
- **`garrisonSlotPosition`**: Before the `!def.needsAdjacentPath` fallback, add a `def.id === "campfire"` branch computing `sx = pos.x + Math.sin(a) * CAMPFIRE_LAYOUT.slotR` and `sy = pos.y + Math.cos(a) * CAMPFIRE_LAYOUT.slotR` using `CAMPFIRE_LAYOUT.slotAngles`. Check against living `b.npcIds` (skipping `excludeId` and `Dead`, distance `< 0.2`) across `(slotIndex + k) % nSlots` so revived throwers pick a free slot if an earlier slot died.
- **`spawnNpcForBuilding`**: Add optional 5th parameter `hpFraction = 1` (`Health`: `{ current: stats.health * hpFraction, max: stats.health }`) and initialize `pendingThrow: 0, throwTargetId: null` on `Npc`.
- **`placeBuilding`**: Initialize `warmthReviveT: 0` on `Building`.

#### 3. `src/sim/systems/buildings.ts` (`npcCombatSystem` — 2b)
- **Overkill protection (`reserved` map)**: At the start of each tick, build `reserved = new Map<number, number>()` summing `proj.damage` for all in-flight `Projectile` entities (`targetId != null`) plus `npcStats(bd.defId, bd.tier).damage` for all living `Npc` entities with `pendingThrow > 0 && throwTargetId != null`. **Mutate `reserved` live** inside the NPC loop when a thrower starts a windup so multiple throwers in the same tick don't pile onto the same 1-HP enemy (do not re-add on release in that same tick).
- **`ranged` branch** (`else` after `blocker` and `attacker`):
  1. **Windup & Release**: When `n.throwTargetId != null`, decrement `n.pendingThrow -= dt`. When `n.pendingThrow <= 0`:
     - Reset `n.pendingThrow = 0` and `n.throwTargetId = null`.
     - If target is alive (`Enemy`, `Position`, `!Dead`):
       - **Lead prediction**: `flight = Math.hypot(tp.x - pos.x, tp.y - pos.y) / (stats.projectileSpeed || 1)`, `aimX = tp.x + (tv?.dx ?? 0) * flight`, `aimY = tp.y + (tv?.dy ?? 0) * flight`. Normalize direction `dir` from `pos` to `(aimX, aimY)`.
       - Roll crit at release via `NPC_DEFS[n.defId].critChance` / `critBoost`.
       - Spawn `Projectile` at `pos.x + dir.x * 0.2, pos.y + dir.y * 0.2`, `Velocity` `dir * stats.projectileSpeed`, `targetId: tgt.id`, `visual: "shell"`, `tracer: false`, `sourceId: npc.id`, `crit: isCrit`, `status: stats.burn ? { kind: "burn", factor: 0, damagePerSecond: stats.burn.damagePerSecond, duration: stats.burn.duration } : undefined`.
     - If target is dead: throw expires (no projectile), cooldown continues.
  2. **Target selection**: Stationary at slot (`pos`). Pick nearest living `Enemy` within `stats.attackRange` with `hp - (reserved.get(en.id) ?? 0) > 0`; fall back to reserved-overkill targets in range only if no non-overkill targets exist. Update `n.facingX/Y` and `n.targetId`.
  3. **Start windup**: When `n.attackTimer <= 0 && n.throwTargetId == null`, set `n.pendingThrow = stats.throwWindup`, `n.throwTargetId = target.id`, `n.attackTimer = stats.attackCooldown` (flips snapshot `attacking` to `true`), and reserve `stats.damage` in `reserved`.

#### 4. `src/sim/systems/attack.ts` & `src/sim/systems/projectile.ts` (2c)
- Set `sourceId: 0` when towers spawn projectiles in `registerAttack` (`attack.ts`).
- Export `applyBurnStatus(c, target, unitDps, duration, sourceId)` from `attack.ts` and call it in both `applyHit` (add optional `sourceId = 0`) and `projectile.ts`'s `applyStatus(e, proj.status, proj.sourceId ?? 0)`:
  - If `cur && cur.remaining > 0 && cur.kind === "burn"`:
    - `sources = cur.sources ?? [0, 0, 0]`, `known = sources.includes(sourceId)`, `added = false`.
    - If `!known`, write `sourceId` into the first `0` slot (`added = true`).
    - `n = sources.filter(s => s !== 0).length` (`1..3`).
    - Use `prevCount = added ? n - 1 : n` (prevents a 4th distinct thrower hitting a full 3-stack from dividing by `n - 1` and inflating DPS).
    - `baseDps = Math.max(cur.damagePerSecond / Math.max(1, prevCount), unitDps)`, `cur.damagePerSecond = baseDps * n`, `cur.remaining = Math.max(cur.remaining, duration)`, `cur.sources = sources`.
  - Otherwise add `Status` with `{ kind: "burn", factor: 0, damagePerSecond: unitDps, remaining: duration, sources: [sourceId, 0, 0] }`.
  - Leave `"slow"` unchanged.

#### 5. `src/sim/snapshot.ts` & `src/data/types.ts`
- Add `stacks: number` to `SnapshotEnemy.status` in `src/data/types.ts` and populate it in `src/sim/snapshot.ts`:
  `stacks: status.kind === "burn" && status.sources ? Math.max(1, status.sources.filter(s => s !== 0).length) : 1`.

#### 6. `src/sim/systems/warmth.ts` (new) & `src/sim/systems/index.ts` (2d)
- Create `src/sim/systems/warmth.ts` exporting `registerWarmth(world, c)` and register it in `src/sim/systems/index.ts` **right after `registerNpcCombat`** (before `registerBlockerCombat`).
- **Healing**: Query all living NPCs (`world.query(Npc, Position, Health)` without `Dead`)—covering campfire throwers as well as nearby Guard/Outpost NPCs. For each NPC, find the maximum `healPctPerSec[tier]` among campfires within `R = NPC_DEFS[def.npcDefId].attackRange` (no stacking; highest heal rate wins) and heal `Math.min(h.max, h.current + h.max * best * dt)`.
- **Revive**: For each campfire with `reviveAfter[tier] != null`, if `bu.npcIds.length < buildingStats(bu.defId, bu.tier).garrisonSize`, increment `bu.warmthReviveT += dt` and at `>= revive` reset to `0` and call `spawnNpcForBuilding(world, ctx, c, building, def.warmth.revivePct)` (`0.6`). Reset `warmthReviveT = 0` when full.

#### 7. `src/sim/sim.test.ts` (Headless Simulation Tests)
- Add optional `speedOverride?: number` to `spawnTestEnemy` (`speed: speedOverride ?? def.speed * 0.5`).
- Add tests for:
  1. `placeBuilding("campfire")` at `(6,5)` places throwers on `CAMPFIRE_LAYOUT` slots (`90°`, `210°`, `330°` at `r = 0.38`) across Lv1–Lv3 upgrades.
  2. Windup (`0.15s` — no damage at 5 frames) + flight applies direct hit (`6` dmg) + `burn` (`2` DPS, 1 source).
  3. Burn stacking: 1 thrower hitting 5+ times (`speedOverride = 0.2`) keeps `sources` at 1 and DPS at `2`; two Lv3 campfires at `(6,5)` and `(9,5)` (6 throwers) hitting an enemy at `(7.6, 6.5)` cap `sources` at 3 and DPS at `10.5`.
  4. Lead + homing: full-speed `runner` (`speedOverride = 4.2`) moving east on row 6 is hit by a projectile (`6.5`) and gets `burn`.
  5. Overkill protection: Lv3 campfire (3 throwers) with Enemy A (`1 HP` at `(6.5, 6.5)`) and Enemy B (`500 HP` at `(8.0, 6.5)`) sends only 1 projectile at A and directs the rest at B.
  6. Warmth aura: Lv1 does not heal; Lv2 heals damaged thrower inside radius (`3%/s`) while a Guard outside radius (`> 2.2`, e.g. at `(9,5)`) is not healed; Lv3 revives a killed thrower after `5s` (`300` frames) at `60%` HP (`59.4`).
  7. `sellBuilding` between waves refunds 100% (`315` gold) and removes building and NPCs.

Read only the exact target regions if needed for clean anchors, apply all changes, and run the test suite to verify everything passes.
###############################################################