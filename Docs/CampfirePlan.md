# Campfire-Plan — Lagerfeuer-Gebäude mit 1–3 Holzscheit-Werfern

## Kern-Entscheidung (wichtig, abweicht vom ersten Entwurf)

1. **Kein Tower (`TOWER_DEFS`)** — das Lagerfeuer ist ein **`BUILDING_DEFS`**-Eintrag
   (analog `guard` / `outpost`). Damit erben wir automatisch: Placement, Sell/Refund,
   Upgrade-Flow, Garnison-Spawn/Revive (`garrisonSystem`), UI + Hotkey.
2. **Feuerschaden ist schon fertig** — es muss KEIN neues Schadenssystem geben:
   - `Projectile` hat bereits ein `status`-Feld (`src/sim/world.ts:156`),
   - `registerProjectile` → `applyStatus()` wendet `"burn"` (damagePerSecond/duration)
     beim Einschlag sauber mit Resistenz + Max-Stacking an (`src/sim/systems/projectile.ts`),
   - Der Render bündelt Burn-DoT-Popups orange (`src/render/entitySync.ts:440,625,718`).
   → Der neue NPC-Wurfangriff muss nur einen **echten Projectile-Entity mit
   `status: {kind:"burn", ...}` spawnen** — der Rest läuft über das bestehende System.
3. **Neue NPC-Mode `"ranged"`** nötig: aktuell gibt es nur `"blocker"` (Guard steht
   und ballert Nahkampf) und `"attacker"` (Söldner leasht + läuft hin). Der
   Feuerwerfer soll **stationär am Feuer bleiben** und **Projektil** feuern.

---

## Schritt 1 — Daten (`src/data/types.ts`)

### 1a. `NpcDef` erweitern (near `interface NpcDef`, ~Zeile 150)

```ts
mode: "blocker" | "attacker" | "ranged";
// Nur ranged: Projektilgeschwindigkeit in Tiles/s.
projectileSpeed?: number;
// Nur ranged: DoT den das Projektil aufzieht (Direktschaden = `damage`).
burn?: { damagePerSecond: number; duration: number };
```

### 1b. `NPC_DEFS` — neuer Eintrag

```ts
fireThrowerNpc: {
  id: "fireThrowerNpc",
  displayName: "Fire Thrower",
  health: 55,
  damage: 6,
  attackCooldown: 1.6,
  attackRange: 2.2,          // Fernkampf — größer als Nahkampf
  critChance: 0.03,
  critBoost: 1.1,
  mode: "ranged",
  projectileSpeed: 3.2,
  burn: { damagePerSecond: 2, duration: 3 },  // skaliert mit damageMultiplier
  meshRecipe: "fireThrowerNpc",
  color: [1.0, 0.5, 0.12],
},
```

### 1c. `BUILDING_DEFS` — neues Gebäude

```ts
campfire: {
  id: "campfire",
  displayName: "Campfire",
  cost: 90,
  meshRecipe: "campfire",
  color: [1.0, 0.5, 0.12],
  npcDefId: "fireThrowerNpc",
  garrisonSizes: [1, 2, 3],
  needsAdjacentPath: false,   // wie Outpost — kein Wegtile-Blocker
  upgradeTiers: [
    { cost: 75, healthMultiplier: 1.4, damageMultiplier: 1.4 },
    { cost: 150, healthMultiplier: 1.8, damageMultiplier: 1.75 },
  ],
},
```

### 1d. `BUILDING_LIST` ergänzen

```ts
export const BUILDING_LIST: BuildingDef[] = [
  BUILDING_DEFS.guard, BUILDING_DEFS.outpost, BUILDING_DEFS.campfire,
];
```
→ HUD zeigt automatisch Hotkey **7** (`src/ui/hud.tsx:391` berechnet
`towers.length + idx + 1`, keine Hardcodes). Selection-Panel ist generisch
über `BUILDING_DEFS`-Lookup — nichts zu tun.

---

## Schritt 2 — Sim

### 2a. `src/sim/world.ts`
- `Npc`-Component: `mode`-Union auf `"blocker" | "attacker" | "ranged"` erweitern (~Zeile 192).
- `npcStats()`: `burn`-Werte durchreichen und mit `damageMultiplier` skalieren:
  ```ts
  burn: npc.burn
    ? { damagePerSecond: npc.burn.damagePerSecond * stats.damageMultiplier,
        duration: npc.burn.duration }
    : null,
  projectileSpeed: npc.projectileSpeed ?? 0,
  ```

### 2b. `src/sim/systems/buildings.ts` — `npcCombatSystem`
Dritter Branch `else if (n.mode === "ranged")` (analog `attacker`, aber):
- Targeting wie attacker (nächster Feind in `attackRange` um `(homeX, homeY)`),
- **kein Lauf-Verhalten** — NPC bleibt auf dem Slot (nur `facingX/facingY` +
  `targetId` setzen),
- bei `attackTimer <= 0` **eigene Projectile-Entity spawnen** statt `applyHit`:
  ```ts
  const npcDef = NPC_DEFS[n.defId];
  const isCrit = npcDef.critChance > 0 && ctx.rng.next() < npcDef.critChance;
  const damage = isCrit ? stats.damage * npcDef.critBoost : stats.damage;
  // Expliziter Guard + Spawn leicht VOR den NPC (statt aus der Brustmitte).
  const invD = td > 1e-6 ? 1 / td : 0;
  const dirX = tx * invD;
  const dirY = ty * invD;
  const p = world.createEntity();
  p.add(Position, { x: pos.x + dirX * 0.18, y: pos.y + dirY * 0.18 });
  p.add(Velocity, { dx: dirX * stats.projectileSpeed, dy: dirY * stats.projectileSpeed });
  p.add(Projectile, {
    targetId: target.id, targetX: ep.x, targetY: ep.y,
    speed: stats.projectileSpeed,
    damage, radius: 0, kind: "direct", crit: isCrit,
    visual: "ember",            // neuer Render-Visual-Key (Schritt 3c)
    tracer: false,
    status: npcDef.burn
      ? { kind: "burn", factor: 1,
          damagePerSecond: stats.burn!.damagePerSecond,
          duration: stats.burn!.duration }
      : null,
  });
  p.add(Movable, null);
  n.attackTimer = stats.attackCooldown;
  ```
  (`Projectile`/`Velocity`/`Movable` aus `c` holen — Signaturen wie in
  `systems/attack.ts:110-131` kopieren.)

### 2c. `src/sim/buildings.ts` — Radial-Slots ums Feuer
Neues Array + Branch in `garrisonSlotPosition()` (vor dem `needsAdjacentPath`-Check).
**Winkel/Radius MÜSSEN identisch mit den Sitzstämmen in meshes.ts (3a) sein**
(x = sin(a)·r, z/y = cos(a)·r in beiden Dateien):

```ts
const CAMPFIRE_SLOT_ANGLES = [Math.PI * 0.5, Math.PI * (7/6), Math.PI * (11/6)];
const CAMPFIRE_SLOT_R = 0.31;  // Bänke (meshes.ts) dahinter bei r = 0.43

// im Branch: def.meshRecipe === "campfire"
const a = CAMPFIRE_SLOT_ANGLES[slotIndex % 3];
return { x: pos.x + Math.sin(a) * CAMPFIRE_SLOT_R, y: pos.y + Math.cos(a) * CAMPFIRE_SLOT_R };
```
→ NPCs sitzen im Halmkreis um die Feuergrube (Stamm-Platzierung in Schritt 3a
muss zu diesen Winkeln passen!). Revive/Upgrade-Slot-Logik (`upgradeBuilding`)
läuft automatisch über denselben Helper — 1 → 2 → 3 NPCs gratis.

Keine weiteren Sim-Änderungen: `placeBuilding`, `garrisonSystem`, `sellBuilding`
sind defId-generisch.

---

## Schritt 3 — Render

### 3a. `src/render/meshes.ts`
- `campfire()`-Recipe (Steinring, Log-Pyramide, Glut im `lit`-Layer mit
  `glowPaint` HDR, 3 Sitz-Stämme **bei exakt denselben Winkeln wie
  `CAMPFIRE_SLOT_ANGLES`** aus sim/buildings.ts, r = 0.43, dahinter/hinter den
  NPC-Füßen bei r = 0.31; tangential rotiert: `bench.rotateZ(PI/2); bench.rotateY(a)`).
  Vorlage steht im ersten Entwurf — Helper (`paint, glowPaint, T, cyl, sph,
  octa, ringY, K`) passen 1:1.
- `buildTierMesh` case `"campfire"`: Lv2 goldener Feuerring + Kessel-Dreibein,
  Lv3 Platin-Runenring (wie im Entwurf).
- In `design(recipe)` registrieren: `recipe === "campfire" ? campfire() : ...`.

### 3b. `src/render/npcs.ts`
- `fireThrowerNpcGeometry(c)` — wie im Entwurf (Kapuze, Wurfarm mit glühendem
  Holzscheit via `bake(..., glow > 0)` für `aGlow`).
- `NPC_RECIPES` ergänzen:
  ```ts
  fireThrowerNpc: { build: fireThrowerNpcGeometry, height: 0.78, bob: 0.022,
                    swing: 0.22, idle: 2.4, glow: 1.3 },
  ```
  `entitySync.ts:421` picktRecipes automatisch über `def.meshRecipe` — der
  `swing`-Lunge animiert den Wurf. **Geprüft — keine Änderung nötig:**
  `snapshot.ts:176` ist mode-agnostisch
  (`attacking: n.attackTimer > stats.attackCooldown - 0.15`), und das
  Countdown-Tick in npcCombatSystem läuft für alle Modes → der Ranged-Branch
  (attackTimer = Cooldown beim Feuer) triggert die Rising-Edge-Lunge in
  `entitySync.ts:1083` automatisch.

### 3c. Projektil-Visual `"ember"` (klein, optional aber empfohlen)
- `src/render/batches.ts`: `emberLogGeometry()` — kurze Zylinder-Log + glühende
  Spitze (analog `bombGeometry()`/`frostBoltGeometry()`, ~Zeile 365-382).
  **Geometrie entlang +Z bauen** (analog tube()-Konvention), damit die Glutspitze
  in Flugrichtung zeigt — nicht quer.
- `src/render/entitySync.ts`: neuen `InstancedManager this.embers` anlegen; im
  `"ember"`-Case des Projectile-Switches die Instance **yaw-orientiert entlang
  `(vel.dx, 0, vel.dy)`** setzen — gleiches Muster wie `renderBolt()`
  (Quaternion aus Flugvektor, ~Zeile 455); kein Tumble wie bei Bomben.
  **MVP-Fallback:** zuerst `visual: "shell"` verwenden und den ember-Mesh
  nachziehen — funktioniert sofort.

---

## Schritt 4 — Verifikation

1. `npm run typecheck` + `npm run test`
2. `src/sim/sim.test.ts` — neue Tests (analog Guard/Outpost-Tests):
   - `placeBuilding("campfire")` → genau 1 NPC auf Radial-Slot
     (r === `CAMPFIRE_SLOT_R` = 0.31, Winkel [90°, 210°, 330°]),
   - Upgrade ×2 → `npcIds.length === 2` dann `3`, HP/full-heal greift,
   - Welle starten, Feind in Range → nach ein paar Ticks hat der Feind
     `Status { kind: "burn" }` und verlorene HP über Direkttreffer hinaus,
   - `sellBuilding` → NPCs weg, Refund ok.
3. Manuell: Hotkey 7 → platzieren → Upgrades sehen 1/2/3 NPC + Mesh-Tier-Wechsel,
   orange DoT-Popups bündeln.

## Reihenfolge / Risiken
1. Data (1a–1d) → 2. Sim (2a–2c) → Tests grün (mit `visual:"shell"`) →
5. Burn-Stacking → 3. Render (3a–3c).
- ~~Swing/Anim-Risiko~~ **augeräumt**: snapshot `attacking` ist mode-agnostisch.
- Burn-Stacking (Schritt 5) ist der einzige Punkt, der geteilte Logik
  (projectile.ts + attack.ts) anfasst — Frost/slow bleibt unberührt.
- `burn.factor` fest auf 1 (Burn nutzt nur `damagePerSecond`, `factor` ist
  Slow-Overlay) — Konsistenz mit `TOWER_DEFS.frost`-Payload prüfen.

---

## Schritt 5 — Burn-Stacking (Balance-Falle Lv2/Lv3)

**Problem (bestätigt):** `Status` ist eine einzelne Component pro Entity
(`world.ts:138`); `applyStatus()` (projectile.ts UND attack.ts) macht nur
Max-Refresh + Dauer-Auffrischen. Alle 2–3 Werfer fokussieren dasselbe Ziel →
Lv3 hat exakt die DPS von Lv1, nur mehr Direktschaden.

**Minimal-Erweiterung:** `stacks`-Feld auf `Status` (nur für `burn`):

```ts
// world.ts — Status-Component:
Status: world.defineComponent<{
  kind: "slow" | "burn";
  factor: number;
  damagePerSecond: number;
  remaining: number;
  stacks: number;   // NEU: nur burn nutzt das (1..3), slow bleibt 1
}>..."Status")

// Tick unverändert — damagePerSecond wird bei Stack-Änderung hochgerechnet.
```

- In **beiden** `applyStatus`/Refresh-Stellen (projectile.ts, attack.ts),
  nur im `kind === "burn"`-Zweig — mit **Downgrade-Schutz** (höchste
  Einzel-DPS bleibt Basis, ein schwächeres Feuer "rechnet" keinen starken
  Stack runter):
  ```ts
  const unitDps = Math.max(cur.damagePerSecond / cur.stacks, dps);
  cur.stacks = Math.min(3, cur.stacks + 1);
  cur.damagePerSecond = unitDps * cur.stacks;
  // Refresh der Dauer bleibt wie bisher (max).
  ```
  Neuer Status startet mit `stacks: 1`.
  Bei `slow` unverändert (`stacks: 1`, nie hochgezählt).
- Frost-Tower betroffen? Nein — slow ignoriert stacks komplett.
- Render: `entitySync` liest nur `damagePerSecond` → automatisch korrekt
  (auch die DoT-Bündelung rechnet mit dem gestackten Wert).
- Save/Snapshot: `Status` wird nicht persistiert (nur Live-Enemy-State) —
  prüfen, ob snapshot.ts Status-Felder exportiert und dort `stacks` ergänzt
  wird, falls nötig.
- Test: 3 Werfer treffen dasselbe Ziel → `Status.damagePerSecond === 3× Basis`
  nach dem dritten Treffer, Cap bei 3. Zusätzlich Downgrade-Test: schwacher
  Treffer (niedrigere Einzel-DPS) nach starkem Stack senkt
  `damagePerSecond` nicht (unitDps-Max-Logik).

**Alternative (falls Stacks zu viel Eingriff):** Refresh-Modell akzeptieren und
stattdessen `burn.damagePerSecond` + `damageMultiplier` der upgradeTiers
höher tun — dann ist Lv3 "mehr Schaden pro Wurf" statt "mehr DoT". Empfehlung:
Stacks, weil die Upgrade-Fantasie (3 Werfer = mehr Feuer) sonst nicht spürbar wird.
