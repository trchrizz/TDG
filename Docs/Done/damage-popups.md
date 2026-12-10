# Plan: GPU Damage Popups (Instanced Numbers)

Ziel: Schadenszahlen über Gegnern — 1 Draw-Call, 100 % GPU-Animation,
Zero-GC Ring-Buffer. Skaliert auf AoE-Türme mit 100+ gleichzeitigen Treffern.
Schadens-Erkennung renderseitig via HP-Diff (`EntitySyncController.syncEnemies`,
`hp < prevHp` → Hit-Flash) — **Sim-Mechanik bleibt unverändert** (siehe
Phase-0-Punkt 3 für die eine Daten-Erweiterung im Snapshot).

---

## 0. Entschiedene Design-Fragen

1. **Kein Sim-Mechanik-Eingriff.** Schaden wird renderseitig aus dem
   HP-Diff im Snapshot abgeleitet (wie schon der Hit-Flash). Headless-Sim
   und Tests bleiben verhaltens-neutral.
   *Alternative (nur Phase 2, falls noetig):* `damageEvents`-Ringbuffer im
   Snapshot für Quellen-Attribution — erst bauen, wenn gebraucht.
2. **Schadens-Typen in Phase 1:** Alle Popups sind `NORMAL` (weiß). Es gibt
   im Sim weder Crits noch Elemente; `DamageType` + `POPUP_STYLES` sind
   vorbereitet, aber nur NORMAL/FIRE werden benutzt. (Siehe Phase 3.)
3. **DoT-Erkennung über `damagePerSecond` im Snapshot** (statt Heuristik):
   Burn ticked jeden Frame (`defineEarlyTickSystems`, `world.ts:223`).
   `SnapshotEnemy.status` trägt bisher nur `{kind, factor}` →
   **`damagePerSecond` ergänzen** (2-Zeilen-Daten-Änderung in
   `data/types.ts` + `sim/snapshot.ts`; Verhalten ist reines Flatten,
   kein Mechanik-Change, Tests passierbar). Damit ist der DoT-Test exakt
   statt geratet — Schwelle inkl. Game-Speed-Faktor (Runner läuft mit
   konstantem dt = 1/60, 1x/2x/3x sind bis zu 3 Steps pro Render-Frame):
   ```ts
   const BURN_TICK_CAP_FACTOR = (1 / 60) * 3 * 1.5;
   const isBurnTick = dps > 0 && drop <= dps * BURN_TICK_CAP_FACTOR + 1e-3;
   ```
   `SIM_DT = 1/60` (Runner läuft mit konstantem dt-Akkumulator, `runner.ts:3`).
   Eine HP-relative Schwelle (`hp * 0.02`) ist bewusst verworfen: sie kippt
   bei tiefem HP (Burn-Drop 1.2 vs. Schwelle 0.9 bei 20 HP) und spammt dann
   60 Popups/s kurz vor dem Tod.
4. **`InstancedBufferGeometry` statt `InstancedMesh`:** `instanceMatrix`
   (16 Floats/Instanz) bliebe im Custom-Shader ungenutzt. Expliziter Aufbau
   (Details Phase A), `geometry.instanceCount` **muss** gesetzt werden
   (Default `Infinity`).
5. **Ownership:** Der `DamagePopupSystem` wird vom `EntitySyncController`
   besessen (Snapshot, Positionen, Clear-Logik, Scene liegen dort schon) —
   kein neuer Top-Level-Controller, kein zweiter Snapshot-Durchlauf.
6. **`spawn()` nimmt Primitive entgegen:** `spawn(x, y, z, damage, type)`
   statt `Vector3` — kein Scratch-Vektor, keine Mutations-Fallen.
7. **Konstante Bildschirmgröße:** Kamera ist `PerspectiveCamera(40°)` mit
   begrenztem Zoom → perspektivisches Skalieren ok. Der Optionalfaktor
   (`-mvCenter.z * k`) bleibt als kommentierter Einzeiler im Shader
   vorbereitet.

---

## 1. Phase A — `src/render/damagePopups.ts` (neues Modul, TS-Port)

Port des Drafts `DamagePopupSystem.js` nach TypeScript:

- Export: `DamageType` (NORMAL/CRIT/FIRE/POISON), `POPUP_STYLES`,
  `DamagePopupSystem`-Klasse.
- Konstruktor: `constructor(scene: THREE.Scene, maxDigits = 600)`.
- **Geometrie-Aufbau explizit** (InstancedBufferGeometry erbt nichts):
  ```ts
  const base = new THREE.PlaneGeometry(1, 1);
  const geometry = new THREE.InstancedBufferGeometry();
  geometry.index = base.index;
  geometry.attributes.position = base.attributes.position;
  geometry.attributes.uv = base.attributes.uv;
  geometry.instanceCount = maxDigits; // Default wäre Infinity!
  base.dispose();
  ```
  Dazu die 4 Instanz-Attribute (`aOrigin` 3, `aMeta` 4, `aStyle` 4,
  `aFloat` 1, alle `DynamicDrawUsage`), Mesh mit `frustumCulled = false`,
  `renderOrder = 999`, `depthTest/depthWrite = false`.
- **Atlas-Fix — Inset pro Glyphenzelle, nicht über den ganzen Atlas**
  (sonst clippen `0` und `-` ihre Außenkanten):
  ```glsl
  float cellWidth = 1.0 / ${GLYPH_COUNT.toFixed(1)};
  float halfTexel = 0.5 / ${(GLYPH_COUNT * 64).toFixed(1)};
  float u = vGlyphIndex * cellWidth + clamp(vUv.x * cellWidth, halfTexel, cellWidth - halfTexel);
  vec2 atlasUv = vec2(u, vUv.y);
  ```
- Atlas: `0–9`, `!`, `-` (12 Glyphen), 64-px-Zellen, schwarze Kontur +
  weiße Füllung (Shader-Tinting), einmalig beim Konstruktor.
- Vertex-Shader wie im Draft: `uTime`, Pop-In mit Overshoot, Ease-Out,
  View-Space-Billboarding, Alpha-Fade; abgelaufene Instanzen →
  `gl_Position = vec4(2.0)`.
- Zero-GC-Zerlegung (`_digitScratch: Uint8Array`, kein `toString()`),
  Ring-Buffer-Cursor, 10-Ziffer-Cap.
- **API:**
  - `spawn(x: number, y: number, z: number, damage: number, type = DamageType.NORMAL)`
    — mit Mindest-Darstellung gegen „0“-Popups bei Sub-1.0-Treffern
    (Schnellthurm/Rüstung): `if (damage <= 0) return;`
    `const displayValue = Math.max(1, Math.round(damage));`
  - `update(dt)` — `uTime` + Dirty-Upload, einziger CPU-Kostenpunkt.
    Defensive `Math.min`-Klemme: `this.elapsedTime += Math.min(dt, 0.1)`
    (Haupt-Loop deckelt `dt` bereits auf 0.05 in `game.ts`; die Klemme ist
    Absicherung, falls das System anderswo mit ungeklemmtem `dt` läuft).
  - `reset(): void` — Slot-State sofort leer (Pflicht in `clear()`, siehe
    Phase B; alten Zahlen sonst ~0.8 s über die leere Karte):
    ```ts
    reset(): void {
      this.metas.fill(0); // duration = 0 → Vertex-Shader verwirft alle Slots
      this.cursor = 0;
      this.dirty = true;
    }
    ```
  - `dispose()` — Geometry, Material, Textur.

Kein DOM, keine Sprites, keine Canvas-Texturen pro Treffer.

## 2. Phase B — Einbau in `EntitySyncController`

Dateien: `src/data/types.ts` + `src/sim/snapshot.ts` (je 1–2 Zeilen:
`damagePerSecond` im Status-Flatten) und `src/render/entitySync.ts`.

1. **Feld & Initialisierung:** `private popups = new DamagePopupSystem(scene, 600)`
   im Konstruktor; `private dotAcc = new Map<number, { amount: number; since: number }>()`.
2. **`prevEnemyMeta` um `defId` erweitern** (der Flush unten braucht
   `hpBarY(defId)`; bestehendes Record hat nur `{x, z, r, g, b}`):
   `Map<number, { x, z, r, g, b, defId: string }>`.
3. **Diff-Hook in `syncEnemies()`** am bestehenden Hit-Flash-Stelle:
   ```ts
   const drop = prevHp - hp;
   const isBurnTick = burnTick > 0 && drop <= burnTick; // Schwelle aus Phase 0.3
   if (isBurnTick) {
     const existing = this.dotAcc.get(e.id);
     if (existing) existing.amount += drop;
     else this.dotAcc.set(e.id, { amount: drop, since: this.simTime });
   } else {
     this.popups.spawn(e.x, this.fleet.hpBarY(e.defId) + 0.35, e.z, drop, DamageType.NORMAL);
   }
   ```
4. **Flush in `update(dt)`** — nur ganze Zahlen, Restanteil bleibt stehen
   (schwacher Burn: 0.4 Schaden in 0.3 s würde sonst als „0“ poppen):
   ```ts
   for (const [id, acc] of this.dotAcc) {
     if (this.simTime - acc.since < 0.3) continue;
    const whole = Math.floor(acc.amount);
     if (whole >= 1) {
       const meta = this.prevEnemyMeta.get(id);
       if (meta) {
         this.popups.spawn(meta.x, this.fleet.hpBarY(meta.defId) + 0.35, meta.z, whole, DamageType.FIRE);
       }
       acc.amount -= whole;
       acc.since = this.simTime;
     } else {
       // Burn ausgelaufen, Restwert < 1 nicht darstellbar → Eintrag verwerfen.
       // Otherwise: stale `since` triggert beim naechsten Burn sofort einen
       // vorgefuellten Popup, und der Eintrag wird jeden Frame geprueft.
       this.dotAcc.delete(id);
     }
   }
   ```
5. **Death-Diff-Sweep** (vor `prevEnemyMeta.delete(id)`): letzte Burn-Reste
   als killenden Popup zeigen, sonst verschluckt der Tod die letzten 0.3 s:
   ```ts
   const pendingDot = this.dotAcc.get(id);
   if (pendingDot) {
     const finalBurn = Math.round(pendingDot.amount);
     if (finalBurn >= 1) {
       this.popups.spawn(meta.x, this.fleet.hpBarY(meta.defId) + 0.35, meta.z, finalBurn, DamageType.FIRE);
     }
     this.dotAcc.delete(id);
   }
   ```
6. **`clear()` (Restart, Generation-Wechsel):** `this.dotAcc.clear()` **und
   `this.popups.reset()`** (Pflicht — siehe Phase-A-`reset()`; alten Zahlen
   sonst ~0.8 s ueber der leeren Karte).
   **`reset()` vs. `dispose()` — klar getrennt:**
   - `Game.loadMap()` baut den `EntitySyncController` **nicht** neu auf
     (Instanziierung nur in `Game.start()`); das System ueberlebt jeden
     Map-Wechsel. Auf diesem Pfad daher **niemals** `dispose()` —
     das wuerde Geometrie/Shader/Textur dauerhaft freigegeben und die
     naechste Karte haette keine Zahlen mehr. Map-Wechsel = nur `reset()`
     via `clear()`.
   - `dispose()` existiert nur fuer einen echten Teardown der kompletten
     Instanz (derzeit gibt es keinen; die Methode bleibt fuer zukuendilige
     Lebenszyklen reserviert, kein Aufrufer im Map-/Restart-Pfad).
7. **Reihenfolge:** `this.popups.update(dt)` zusammen mit `this.fleet.update(dt)`
   am Anfang von `EntitySyncController.update`.

## 3. Phase C — Politur (optional, separat)

- **Element-Attribution — IMPLEMENTIERT (rev9):** Der HP-Diff kennt die
  Quelle nicht; deshalb markiert das Sim jeden **Direkttreffer** auf der
  Enemy-Komponente mit `hitSeq++` + `hitElement` (PHYSICAL/BURN/ICE —
  `applyHit` für Beam/NPC-Treffer, `markHit` in `projectile.ts` für
  Projektil+Splash; DoT-Ticks erhöhen `hitSeq` **nicht**). Der Snapshot
  flattened beide Felder; der Render differnt `hitSeq` → Treffer exakt
  vs. DoT-Tick (ohne Schwellen-Heuristik) und färbt nach Element:
  Frost-Treffer → `DamageType.FROST` (frostblau), Burn-Direkttreffer +
  DoT-Bündel → `DamageType.FIRE` (rot), Rest → NORMAL (weiß).
- **Crits — IMPLEMENTIERT (rev9):** Render-seitige Erkennung über „Drop ≥ 2×
  Referenzwert“ gab Falsch-Positive (HP-Diff summiert alle Schäden eines
  Ticks). Richtige Lösung ist Sim-seitige Markierung:
  - `TowerDef.critChance`/`critBoost` (Pflichtfelder, gleiches Format wie
    bei `EnemyDef`). Startwerte (rev9b, absichtlich niedrig): **alle Türme
    3 % / ×1.1**. Auch **Gebäude critten** (rev9b): `NpcDef.critChance/
    critBoost` (Guard + Raider 3 % / ×1.1), Wurf pro Schlag in
    `npcCombatSystem` (beide Modi), Damage-Boost geht auf den Treffer.
    Enemy→NPC-Melea crittet weiterhin NICHT (keine Popups dort, out of scope).
  - `registerAttack` würfelt pro Schuss (`ctx.rng` → deterministisch):
    Beam sofort, Projektil beim Launch (Damage bereits gebufft, `crit`-Flag
    auf der Projectile-Komponente). `applyHit`/`markHit` setzen
    `hitCrit = 1` auf der Enemy-Komponente; Snapshot flattened es; der
    Render showt bei `hitCrit === 1` den goldenen `DamageType.CRIT`-
    Popup („!“), sonst Element-Färbung.
- **Kill-Popups — IMPLEMENTIERT (rev9b):** Ein Direkttreffer, der den Rest-
  HP auf ≤ 0 bringt, despawnt die Entity im selben Step — der hitSeq-Diff
  sieht ihn nie. Deshalb loggen `applyHit` + Projektil-Impact (direkt &
  Splash) bei HP-Überschreitung ein `SnapshotDeath`-Event auf
  `ctx.deathEvents` (x/z = letzte Render-Position, damage, element, crit);
  `buildSnapshot` drainnt die Liste in `snap.deaths`, `entitySync` spawnnt
  den Popup-Wert daran (Crit/Element-Färbung wie üblich). DoT-Kills laufen
  weiterhin über den Death-Sweep-Flush der Burn-Bündel.
- **Crit-Booster-Items — IMPLEMENTIERT (rev9):** `CRIT_ITEMS` in
  `data/types.ts` (`critChip` +10 % Chance, `critCore` +10 % Boost).
  Inventar liegt auf dem Run-Context (`ctx.critItems`, Zählungen pro Id,
  gespeichert wie Gold; `onCritItemsChange`-Callback → UI-Store).
  `applyCritItem` (sim/build.ts) konsumiert ein Item auf einem einzelnen
  Turm: Chance-Cap 100 %, Boost-Cap +100 % Bonus (×2.0-Basis → max ×3.0);
  Snapping auf exakt 100 % gegen Float-Drift. `addCritItems()` ist der
  Drop-Helper fürEnemies (Drop-Wiring folgt später). UI: Turm-Float-Panel
  zeigt `Crit: X % · ×Y` + „Use …“-Buttons (disabled bei Cap).
- **Debug-Toggle — IMPLEMENTIERT (rev9, DEV-only):** `F9` spawnnt 150
  Popups auf zufälligen Gegnern (`EntitySyncController.debugSpawnPopups`).
  Der Keydown-Handler in `main.tsx` ist hinter `import.meta.env.DEV` —
  im Prod-Build ist der Block toter Code (verifiziert: Bundle enthält
  weder Handler noch Toast-String).

## 4. Verifikation

- `npm run typecheck`, `npm run test` (Sim-Mechanik unverändert; Snapshot nur
  um ein Feld erweitert).
- Manuell: Welle mit Frost+Bomber (AoE) → Zahlen stapeln lesbar (Jitter);
  Burn-Zahlen bündeln alle 0.3 s orange, Restanteil fließt weiter;
  **Burn-Kill zeigt die killende Zahl**; Burn-Ausklang mit Rest < 1
  erzeugt keinen „Vorphase-Popup“ beim naechsten Burn (Eintrag verworfen);
  Sub-1.0-Treffer zeigen mindestens `1`; DevTools-Renderer-Info:
  **1 Draw-Call**, keine GC-Spikes.
- Restart-Midwave-Check: keine Alt-Zahlen über der leeren Karte (`reset()` greift).
- Zoom-Check: falls störend, Optionalfaktor aus Phase-0-Punkt 7 aktiveren.

## 5. Dateiliste

| Datei | Änderung |
| --- | --- |
| `src/render/damagePopups.ts` | **neu** — Atlas (Inset pro Zelle), Shader, Ring-Buffer, `spawn(x,y,z,…)/update/reset/dispose`; Typen NORMAL/CRIT/FIRE(rot)/POISON/FROST(blau) |
| `src/render/entitySync.ts` | Popup-System + `dotAcc` + `prevEnemyHitSeq` besitzen, Diff-Hook (hitSeq-Attribution), Flush mit Restanteil, Kill-Flush, `prevEnemyMeta.defId`, `clear()` mit `reset()` |
| `src/data/types.ts` | `HitElement`-Konstanten; `SnapshotEnemy.status` += `damagePerSecond`; `hitSeq`/`hitElement` |
| `src/sim/snapshot.ts` | `damagePerSecond`, `hitSeq`, `hitElement` mitflattenern (Daten-only) |
| `src/sim/world.ts` | Enemy-Komponente: `hitSeq`/`hitElement` |
| `src/sim/systems/attack.ts` | `applyHit`: hitSeq++/hitElement bei Direkttreffer |
| `src/sim/systems/projectile.ts` | `markHit` bei Direkttreffer + Splash |
| `src/sim/systems/waveSpawner.ts` | Enemy-Spawn initialisiert hitSeq/hitElement/hitCrit |
| `src/data/types.ts` | `TowerDef.critChance/critBoost`; `CRIT_ITEMS`; `SnapshotEnemy.hitCrit` |
| `src/sim/world.ts` | Tower += `critBonusChance/critBonusBoost`; Projectile += `crit`; Enemy += `hitCrit`; `effectiveCrit()` |
| `src/sim/context.ts` | `ctx.critItems` + `onCritItemsChange` |
| `src/sim/build.ts` | `applyCritItem` (Caps: 100 % / +100 %, Snap gegen Float-Drift), `addCritItems`, `critCapRemaining` |
| `src/sim/systems/attack.ts` | Crit-Wurf pro Schuss (Beam sofort, Projektil beim Launch); `applyHit(..., crit)` |
| `src/sim/systems/projectile.ts` | `markHit(..., crit)`; Death-Events bei Kill (rev9b) |
| `src/sim/systems/buildings.ts` | NPC-Crit-Wurf (Guard/Raider, rev9b); `applyHit`-Signatur |
| `src/sim/snapshot.ts` | `hitCrit` mitflattenern; `deaths`-Drain (rev9b) |
| `src/sim/context.ts` | `ctx.critItems` + `onCritItemsChange`; `ctx.deathEvents` (rev9b) |
| `src/ui/store.ts` | `SelectedTower` += Crit-Felder + Cap-Headroom; `critItems`-State; `onUseCritItem` |
| `src/ui/hud.tsx` | Crit-Zeile **mit Upgrade-Preview** + Item-Buttons im Turm-Float-Panel |
| `src/main.tsx` | Item-Handler, Inventar-Sync, F9-Debug (DEV-gated) |
| `src/render/game.ts` | `debugSpawnPopups()`-Delegat (nur DEV-Pfad) |

Aufwand: Phase A ~1 Tag, Phase B ~0.5 Tag, Phase C bei Bedarf.