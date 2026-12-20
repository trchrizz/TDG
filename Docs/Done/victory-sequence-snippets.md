# Sieg-Sequenz — Snippet-Pack (Kontext für externe KI)

**Projekt:** TDG (Tower Defense, TypeScript + Three.js + Preact/Zustand, Vite)
**Ziel:** Zwei-Stufen-Sieg + Kill-Cam + Blüten-Regen integrieren.

## Das Design (Kurzfassung)

**Stufe 1 — Meilenstein (alle 10 Wellen), Sim läuft weiter:**
- NPCs feiern: Wächter/Feuerwerfer springen mit hochgerissenen Armen; Feuerwerfer werfen Holzscheite in die Luft → Funkenfeuerwerk.
- Turm-Salve: alle Türme feuern einmal in den Himmel, jeder in seiner Farbe (Kanone = Feuerbälle, Sniper = rote Strahlen, Bomber = Feuerwerk, Frost = Schnee-Konfetti).
- Leuchtfeuer: Flamme schießt als Lichtsäule in den Himmel, Kristall dreht sich schneller; HUD-Banner „Welle X geschafft“.
- Aufwand: klein (Jubel-Pose im NPC-Shader + Effekte).

**Stufe 2 — echter Sieg (letzte Welle besiegt), Run endet:**
- Letzter Gegner stirbt → ~1 s Zeitlupe, Kamera zoomt auf ihn (**Kill-Cam**).
- **Akt 1 (~4 s):** Kamera fliegt zur Höhle; `spawnVortex` zieht sich mit Lichtblitz zu einem Punkt zusammen, Torbogen stürzt ein und versiegelt den Eingang, flankierende Gipfel rutschen.
- **Akt 2 (~4 s):** Kamera zurück zum Turm; NPCs jubeln, Turm-Salve, Lichtsäule, Himmel kippt in goldenes Abendlicht; Vögel kreisen einmal über dem Turm.
- **Sieg-Screen** nach ~8–9 s (Verzögerung analog zur Niederlage).
- **Blüten-Regen:** rosa Blütenblätter wehen über das Brett (nutzt das `wind`-Feld).

**Offener Punkt:** „Weiterspielen“ nach Sieg passt nur zu Stufe 1 (Teilsieg ohne Sprengung). Die Sprengung beendet den Run. Trigger: „letzter Gegner der letzten Welle tot“ → victory-Zustand analog `lives <= 0`, pausiert die Sim.

## Hinweise zum Pack

- Alle Blöcke sind **Snippets mit exakten Zeilenbereichen** (1-indiziert) — keine Komplett-Dateien.
- Nicht enthalten (auf Wunsch): `src/render/shotfx.ts` (Turm-Schüsse), die Geo-Builder in `npcs.ts` Z. 1–329 (`guardNpcGeometry` etc. — bei Bedarf nachreichen), `src/render/enemies.ts`, `src/data/types.ts`.
- Türme/Höhlen-Farben für die Salve: Tower-Definitionen liegen in `src/data/types.ts` (`TOWER_DEFS`).

---

## 1) Sim-Wiring — Sieg-Trigger & Pause

Der victory-Zustand entsteht hier: `waveSpawner` meldet das Wellenende, `context` hält den Run-State, `runner` pausiert die Sim (aktuell nur bei `lives <= 0`), `snapshot` liefert die deaths-Logs mit Positionen (Kill-Cam-Datenbasis).

### `src/sim/runner.ts` — Sim-Loop — Pause bei `lives <= 0` (Vorbild für die Sieg-Pause)

**Z. 24–63:**

```ts
export function startSim(bundle: Sim, ctx: GameContext, renderFn: () => void) {
  stopSim();
  sim = bundle;
  simCtx = ctx;
  render = renderFn;
  acc = 0;
  running = true;
  last = performance.now();
  rafId = requestAnimationFrame(frame);
}

function frame(now: number) {
  if (!running || !sim || !simCtx) return;
  rafId = requestAnimationFrame(frame);

  // Pause simulation ticks once lives reach 0, but keep rendering so the
  // beacon shatter particles, camera controls, and UI stay responsive.
  if (simCtx.lives <= 0) {
    last = now;
    acc = 0;
    render();
    return;
  }

  const frameDt = Math.min(0.25, Math.max(0, (now - last) / 1000));
  acc += frameDt * speed;
  last = now;

  let steps = 0;
  while (acc >= DT && steps < MAX_STEPS) {
    // Phase 3.1: the run context is injected per step — systems no longer
    // read it from a module-level singleton.
    sim.world.step(DT, simCtx);
    acc -= DT;
    steps++;
  }
  if (steps === MAX_STEPS) acc = 0; // avoid spiral of death after stalls

  render();
}
```

### `src/sim/context.ts` — `GameContext`, `buildContext`, `startWave`, `waveClearBonus` — hier kommt der victory-Zustand rein

**Z. 9–133:**

```ts
export interface GameContext {
  map: MapDef;
  // World-space size derived from the map grid.
  width: number;
  height: number;
  // Tile-center lookup for a tile index (row * width + col).
  tileCenterX: Float32Array;
  tileCenterY: Float32Array;
  // Economy / run state.
  gold: number;
  // Crit booster item inventory (rev9), stored like gold: counts per item id
  // (see CRIT_ITEMS in data/types). Enemies drop them later; spent on single
  // towers via applyCritItem (sim/build.ts).
  critItems: Record<string, number>;
  // Killing-blow log (rev9b): damage-application points push death events
  // here; buildSnapshot drains them into snapshot.deaths so the render can
  // spawn the popup for hits that kill (entity despawns same step).
  deathEvents: SnapshotDeath[];
  lives: number;
  waveIndex: number;
  // Active wave schedule.
  waveGroups: {
    defId: string;
    count: number;
    spacing: number;
    spawned: number;
    timer: number;
    route?: RouteName;
  }[];
  waveActive: boolean;
  betweenWaves: boolean;
  // Deterministic randomness: seed + live PRNG stream. `rngState` is the
  // serializable part (persist it with run saves; restore via buildContext).
  seed: number;
  rng: Rng;
  // Entity id counters.
  nextId: number;
  // Callbacks for the run layer to react to sim events.
  onEnemyReachesEnd: () => void;
  onGoldChange: (gold: number) => void;
  onCritItemsChange: (items: Record<string, number>) => void;
  onLivesChange: (lives: number) => void;
  onWaveCleared: () => void;
}

export function buildContext(
  mapId: string,
  opts: { gold?: number; lives?: number; seed?: number; rngState?: number } = {}
): GameContext {
  const baseMap = MAPS[mapId];
  if (!baseMap) throw new Error(`Unknown map: ${mapId}`);
  // Per-run map clone: the river is baked in first (water tiles become
  // obstacles), then the seed-driven flora scatter marks its obstacle tiles —
  // so sim placement, scatter and render scenery can never disagree.
  const seed = opts.seed ?? DEFAULT_SEED;
  const riverCells = computeRiverCells(baseMap);
  const tiles = baseMap.tiles.slice();
  const river: number[] = [];
  for (const [c, r] of riverCells) {
    const idx = r * baseMap.width + c;
    river.push(idx);
    if (baseMap.tiles[idx] !== 1) tiles[idx] = 2; // water: no towers in river
  }
  const scatter = scatterFlora({ ...baseMap, tiles }, seed);
  for (const it of scatter) tiles[it.idx] = 2;
  const map: MapDef = { ...baseMap, tiles, scatter, river };
  const tileCenterX = new Float32Array(map.width * map.height);
  const tileCenterY = new Float32Array(map.width * map.height);
  for (let row = 0; row < map.height; row++) {
    for (let col = 0; col < map.width; col++) {
      const idx = row * map.width + col;
      tileCenterX[idx] = col + 0.5;
      tileCenterY[idx] = row + 0.5;
    }
  }
  return {
    map,
    width: map.width + 1,
    height: map.height + 1,
    tileCenterX,
    tileCenterY,
    gold: opts.gold ?? 200,
    critItems: {},
    deathEvents: [],
    lives: opts.lives ?? 20,
    waveIndex: 0,
    waveGroups: [],
    waveActive: false,
    betweenWaves: true,
    seed,
    rng: createRng(seed, opts.rngState),
    nextId: 1,
    onEnemyReachesEnd: () => {},
    onGoldChange: () => {},
    onCritItemsChange: () => {},
    onLivesChange: () => {},
    onWaveCleared: () => {},
  };
}

export function startWave(ctx: GameContext) {
  if (ctx.waveActive) return;
  ctx.waveIndex++;
  // Composition + scaling live in data/scaling.ts (single source of truth
  // shared with the DEV stats panel): base groups scale with the wave, plus
  // runner rushes / tanks / bosses per the wavePlan rules.
  ctx.waveGroups = wavePlan(ctx.waveIndex, ctx.map.startWave).map((g) => ({
    defId: g.defId,
    count: g.count,
    spacing: g.spacing,
    spawned: 0,
    timer: g.leadIn,
    route: g.route,
  }));
  ctx.waveActive = true;
  ctx.betweenWaves = false;
}

// Gold awarded when a wave is fully cleared. Grows with the wave index and
// steepens after wave 5 so later waves fund the escalating difficulty (and
// tower upgrades) instead of leaving players gold-poor mid-run.
// Formula lives in data/scaling.ts (shared with the DEV stats panel).
export function waveClearBonus(ctx: GameContext): number {
  return waveClearBonusFor(ctx.waveIndex);
}
```

### `src/sim/systems/waveSpawner.ts` — Wellen-System — Wellenende / `betweenWaves` (Hook: „letzter Gegner tot“)

**Z. 13–111:**

```ts
export function registerWaveSpawner(world: ECSWorld, c: SimComponents) {
  const { Position, Velocity, Enemy, Health, Movable, Dead } = c;

  world.defineSystem(
    (_entities, { dt, ctx }) => {
      if (ctx.waveActive) {
        let allSpawned = true;
        for (const group of ctx.waveGroups) {
          if (group.spawned < group.count) {
            group.timer += dt;
            while (group.timer >= group.spacing && group.spawned < group.count) {
              group.timer -= group.spacing;
              spawnEnemy(ctx, group.defId, group.route);
              group.spawned++;
            }
            if (group.spawned < group.count) allSpawned = false;
          }
        }
        if (allSpawned && enemiesRemaining() === 0) {
          endWave(ctx);
        }
      }
    },
    {}
  );

  function enemiesRemaining() {
    let n = 0;
    for (const e of world.query(Enemy, Movable)) {
      if (e.has(Dead)) continue;
      n++;
    }
    return n;
  }

  // Roll this enemy's route from its chanceShort/chanceMid/chanceLong odds.
  // The chances are normalized (they need not sum to 1); all-zero falls back
  // to mid. Uses the run's seeded rng, so it replays identically from a
  // saved rngState.
  function rollRoute(ctx: GameContext, def: EnemyDef): RouteName {
    const total = def.chanceShort + def.chanceMid + def.chanceLong;
    if (total <= 0) return "mid";
    let roll = ctx.rng.next() * total;
    if ((roll -= def.chanceShort) < 0) return "short";
    if ((roll -= def.chanceMid) < 0) return "mid";
    return "long";
  }

  function spawnEnemy(ctx: GameContext, defId: string, route?: RouteName) {
    const def = ENEMY_DEFS[defId];
    if (!def) return;
    const w = Math.max(1, ctx.waveIndex);

    // All ramps live in data/scaling.ts (single source of truth shared with
    // the DEV stats panel): gentle linear ramp early, super-linear pressure
    // only past wave 6 — before that players haven't built their upgraded core.
    const hpMult = enemyWaveHpMult(w);
    const speedMult = enemyWaveSpeedMult(w);
    const reward = enemyWaveReward(def.reward, w);

    // Wave groups may pin a route; otherwise each enemy rolls its own
    // per-def route chances.
    const resolvedRoute: RouteName = route ?? rollRoute(ctx, def);
    const wps = mapRoutes(ctx.map)[resolvedRoute];
    const startWp = wps[0];
    const e = world.createEntity();
    e.add(Position, { x: ctx.tileCenterX[startWp], y: ctx.tileCenterY[startWp] });
    e.add(Velocity, { dx: 0, dy: 0 });
    e.add(Health, {
      current: Math.round(def.health * hpMult),
      max: Math.round(def.health * hpMult),
    });
    e.add(Enemy, {
      defId: def.id,
      route: resolvedRoute,
      waypointIndex: 0,
      reward,
      damage: def.damage,
      statusResistance: enemyWaveStatusRes(def.statusResistance ?? 0, w),
      // speedMult already includes the global -50% walk-speed debuff.
      speed: def.speed * speedMult,
      // Blocker-Bind-State: leerer Bind, Melee-Tick bereit (s. blockers.ts /
      // systems/buildings.ts).
      engagedNpcId: null,
      meleeTimer: 0,
      meleeSeq: 0,
      hitSeq: 0,
      hitElement: HitElement.PHYSICAL,
      hitCrit: 0,
    });
    e.add(Movable, null);
  }

  function endWave(ctx: GameContext) {
    ctx.waveActive = false;
    ctx.betweenWaves = true;
    ctx.waveGroups = [];
    ctx.onWaveCleared();
  }
```

### `src/sim/snapshot.ts` — Snapshot — Gegner-Liste + `deaths`-Log (Kill-Cam-Positionen, Sieg-Erkennung)

**Z. 39–62:**

```ts
  const enemies: SnapshotEnemy[] = [];
  for (const e of world.query(Enemy, Movable, Position)) {
    if (e.has(Dead)) continue;
    const pos = e.get(Position);
    const health = e.get(Health);
    const status = e.has(Status) ? e.get(Status) : null;
    enemies.push({
      id: e.id,
      defId: e.get(Enemy).defId,
      x: pos.x,
      z: pos.z ?? pos.y,
      hp: health.current,
      hpMax: health.max,
      status: status
        ? {
            kind: status.kind,
            factor: status.factor,
            damagePerSecond: status.damagePerSecond,
            // Burn-Stacks = Anzahl unterschiedlicher Quellen (Plan v2 2c);
            // slow / kein Status: 1.
            stacks:
              status.kind === "burn" && status.sources
                ? Math.max(1, status.sources.filter((s: number) => s !== 0).length)
                : 1,
```

**Z. 212–217:**

```ts

  // Drain the killing-blow log (rev9b): events pushed since the last
  // snapshot, so the render can popup damage on hits that kill.
  const deaths = ctx.deathEvents.splice(0, ctx.deathEvents.length);

  return { generation: world.generation, enemies, projectiles, towers, buildings, npcs, deaths };
```


## 2) Defeat-Sequenz = Blaupause für die Sieg-Sequenz

Die Niederlage ist das Spiegelbild: `game.ts` steuert Kameraflug + verzögerten UI-Screen über `defeatT` / `DEFEAT_COLLAPSE_DELAY` / `DEFEAT_UI_DELAY`. Die Sieg-Sequenz (Kill-Cam → Höhle → Leuchtfeuer → Screen) baut auf demselben Gerüst auf.

### `src/render/game.ts` — Game — Defeat-Felder, `beginDefeat`/`endDefeat`, `renderFrame`-Trigger

**Z. 15–46:**

```ts
export class Game {
  private scene!: Scene;
  // Injected run state (Phase 3.2): main.tsx owns the sim bundle and the
  // current GameContext; restart() swaps the context via setContext().
  private sim!: Sim;
  private ctx!: GameContext;
  private renderer!: AnyRenderer;
  private pipeline!: RenderPipeline;
  private threeScene!: THREE.Scene;
  public camera: CameraController;
  private particles!: FX;
  // Id of the map the current 3D scene was built for (main-menu world switch).
  private mapId = "";
  private bg = new THREE.Color(SKY_HORIZON); // richer twilight-azure valley atmosphere
  private simTime = 0;
  private lastFrame = 0;
  // Life-flame / beacon deterioration tracking (render-side).
  private maxLives = 20;
  private prevLives = 20;
  private flameOut = false;
  // Defeat sequence: camera flies to the beacon, the tower collapses, and the game-over screen is
  // only allowed DEFEAT_UI_DELAY seconds after the collapse began (main.tsx asks
  // isDefeatSequenceDone() before showing it). Sim is already paused at lives <= 0.
  private defeatT = -1;
  private defeatDone = false;
  /** seconds from defeat start until the tower begins to collapse. Gives the camera time to fly
   *  in from across the map, so the player sees the intact tower topple (not a half-built ruin). */
  static readonly DEFEAT_COLLAPSE_DELAY = 2.5;
  /** seconds from defeat start to the game-over screen. Leaves time for the collapse plus the
   *  smoke rising from the rubble (ambient smoke moves to the ruins at collapseT > 2.2) before it
   *  fades in. */
  static readonly DEFEAT_UI_DELAY = 6.5;
```

**Z. 105–145:**

```ts
  // provider closure handed to it in start().
  setContext(ctx: GameContext) {
    this.ctx = ctx;
    this.endDefeat(); // restart: camera back, tower rebuilt, HUD visible again
  }

  /** true once the collapse has played long enough for the game-over screen to appear */
  isDefeatSequenceDone(): boolean {
    return this.defeatDone;
  }

  private hookScene() {
    // every landing chunk shakes the camera a little
    this.scene.onShrineImpact = (strength) => this.camera.addShake(strength * 0.5);
  }

  private beginDefeat() {
    this.defeatT = 0;
    this.defeatDone = false;
    // no building / selecting / hovering while the beacon falls
    this.clearPlacement();
    this.clearSelected();
    this.clearHover();
    const p = this.scene.shrineWorld;
    this.camera.setLocked(true);
    this.camera.flyTo(p.x, p.z, { height: 1.0, distance: 7.2, pitch: 0.36, yawOffset: 0.55, duration: 1.8 });
    // NOTE: the collapse is NOT started here — it is deferred by DEFEAT_COLLAPSE_DELAY in
    // renderFrame() so the camera has arrived first (see below).
    document.body.classList.add("cinematic"); // CSS hides the HUD (see DefeatSequence_Wiring.md)
  }

  private endDefeat() {
    if (this.defeatT < 0) return;
    this.defeatT = -1;
    this.defeatDone = false;
    this.camera.endCinematic();
    this.scene?.resetShrineCollapse();
    document.body.classList.remove("cinematic");
    this.flameOut = false;
  }

```

**Z. 240–300:**

```ts
    if (this.lastFrame === 0) this.lastFrame = now;
    const dt = Math.min(0.05, (now - this.lastFrame) / 1000);
    this.lastFrame = now;
    this.simTime += dt;
    this.camera.updateCinematic(dt); // defeat flight, slow drift, shake (no-op otherwise)

    // 1-2-4. ECS-to-render sync (Phase 2.3 extraction): enemies + hp bars
    // (+ death-burst diffs), projectile visuals (+ impact diffs), towers
    // (+ tier attachments, turret yaw smoothing, muzzle glow, pruning).
    this.entitySync.update(dt, this.simTime);

    // 3. Particles & shockwaves
    this.particles.update(dt, this.camera.camera);

    this.placement.update(this.selection.getSelected());
    this.selection.updateFloatPanel();

    // --- Life flame & beacon deterioration -------------------------------
    // The shrine flame IS the run's lives: it burns bright at full health,
    // dims + cracks as monsters leak through, and the beacon breaks and the
    // flame goes out when the last life is lost. Restart relights it.
    const ctx = this.ctx;
    const ratio = Math.max(0, Math.min(1, ctx.lives / this.maxLives));
    const shrine = this.scene.shrine;
    const shrinePos = this.scene.shrine.group.position; // (the crystal is re-parented during the collapse)

    // A leak: dark rubble puff at the beacon + crack reveal happens below.
    if (ctx.lives < this.prevLives && shrinePos) {
      this.particles.burst(shrinePos.x, 0.5, shrinePos.z, 2.5, 0.4, 0.35, 0.33, 0.38, 8);
    }
    this.prevLives = ctx.lives;

    const lit = ratio > 0;
    // Defeat: the last life is gone -> cinematic + collapse; relit flame (restart) ends it.
    if (!lit && this.defeatT < 0) this.beginDefeat();
    else if (lit && this.defeatT >= 0) this.endDefeat();
    if (this.defeatT >= 0) {
      this.defeatT += dt;
      // Start the collapse only DEFEAT_COLLAPSE_DELAY after the defeat: the camera needs time to
      // fly in from across the map, so the player watches the intact tower fall instead of
      // arriving to a half-collapsed ruin. `shrineCollapsing` guards against re-triggering.
      if (this.defeatT >= Game.DEFEAT_COLLAPSE_DELAY && !this.scene.shrineCollapsing) {
        this.scene.startShrineCollapse();
      }
      if (this.defeatT >= Game.DEFEAT_UI_DELAY && !this.defeatDone) {
        this.defeatDone = true;
        this.camera.settle(); // end screen is due: freeze the camera behind it
      }
    }
    const flick = 0.85 + 0.15 * Math.sin(this.simTime * 13) + 0.06 * Math.sin(this.simTime * 29);
    for (const f of shrine.flames) f.visible = lit;
    if (lit) {
      const s = 0.35 + 0.65 * ratio; // flame shrinks as lives drain
      shrine.flames[0].scale.set(s, s * flick, s);
      shrine.flames[1].scale.set(s, s * (2 - flick), s);
    }
    shrine.light.intensity = lit ? (1.6 + 0.5 * flick) * (0.25 + 0.75 * ratio) : 0;

    const crystalMat = shrine.crystal.material as THREE.MeshStandardMaterial;
    crystalMat.emissiveIntensity = lit ? 0.25 + 1.15 * ratio : 0;

```

**Z. 335–347:**

```ts
          0.85,
          0.3
        );
      }
    }

    // Pre-wave path telegraphing: chevrons glow while building, fade out once
    // a wave is in progress.
    this.scene.setTelegraphActive(this.ctx.betweenWaves);

    this.scene.update?.(this.simTime, undefined, dt);

    this.selection.updateTierBadges();
```

### `src/render/camera.ts` — CameraController — Cinematic-Modus: `flyTo` / `settle` / `updateCinematic` / `endCinematic` (Wiederverwendung für Kill-Cam + Sieges-Flight)

**Z. 30–145:**

```ts
  }

  // --- Cinematic mode (defeat sequence) --------------------------------------------------------
  // flyTo() glides to a target and starts a slow push-in/drift; while `locked`, drag, pinch, wheel,
  // taps and hover are ignored. endCinematic() snaps back to the view from before the flight.
  private locked = false;
  private cine: { t: number; dur: number; from: View; to: View } | null = null;
  private saved: View | null = null;
  private arrived = false;
  // Slow orbit/push-in while holding after the flight arrived. settle() stops it
  // (e.g. once the game-over screen is due, so the view freezes behind the modal).
  private hold = true;
  private shakeAmt = 0;
  private shakeT = 0;

  setLocked(v: boolean) {
    this.locked = v;
    if (v) {
      this.pointers.clear();
      this.lastPinch = 0;
    }
  }

  isLocked() {
    return this.locked;
  }

  private view(): View {
    return { x: this.target.x, y: this.target.y, z: this.target.z, distance: this.distance, pitch: this.pitch, yaw: this.yaw };
  }

  private applyView(v: View) {
    this.target.set(v.x, v.y, v.z);
    this.distance = v.distance;
    this.pitch = v.pitch;
    this.yaw = v.yaw;
    this.update();
  }

  /** Fly to (x, z): look at `height` above the ground, from `distance`, at `pitch`, `yawOffset` rad around. */
  flyTo(
    x: number,
    z: number,
    o: { height?: number; distance?: number; pitch?: number; yawOffset?: number; duration?: number } = {}
  ) {
    if (!this.saved) this.saved = this.view();
    this.arrived = false;
    this.hold = true;
    const to: View = {
      x,
      y: o.height ?? 0.9,
      z,
      distance: o.distance ?? 7,
      pitch: o.pitch ?? 0.38,
      yaw: this.yaw + (o.yawOffset ?? 0.5),
    };
    this.cine = { t: 0, dur: Math.max(0.1, o.duration ?? 1.8), from: this.view(), to };
  }

  /** Camera shake, 0..1 (adds up, decays on its own). */
  addShake(a: number) {
    this.shakeAmt = Math.min(1, this.shakeAmt + a);
  }

  /** Stop the slow hold orbit/push-in and freeze the current view (game-over screen). */
  settle() {
    this.hold = false;
  }

  /** Once per frame (dt seconds). Cheap when nothing is going on. */
  updateCinematic(dt: number) {
    let dirty = false;
    if (this.cine) {
      const c = this.cine;
      c.t += dt;
      const u = Math.min(1, c.t / c.dur);
      const e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; // ease in-out cubic
      const L = (a: number, b: number) => a + (b - a) * e;
      this.target.set(L(c.from.x, c.to.x), L(c.from.y, c.to.y), L(c.from.z, c.to.z));
      this.distance = L(c.from.distance, c.to.distance);
      this.pitch = L(c.from.pitch, c.to.pitch);
      this.yaw = L(c.from.yaw, c.to.yaw);
      if (u >= 1) {
        this.cine = null;
        this.arrived = true;
      }
      dirty = true;
    } else if (this.locked && this.arrived && this.hold) {
      // hold: a slow orbit and push-in so the picture is never static
      this.yaw += dt * 0.045;
      this.distance = Math.max(5.2, this.distance - dt * 0.22);
      dirty = true;
    }
    if (this.shakeAmt > 0.002) {
      this.shakeT += dt;
      this.shakeAmt *= Math.exp(-dt * 5);
      dirty = true;
    } else if (this.shakeAmt !== 0) {
      this.shakeAmt = 0;
      dirty = true;
    }
    if (dirty) this.update();
  }

  /** Leave cinematic mode and restore the view from before flyTo(). */
  endCinematic() {
    this.cine = null;
    this.arrived = false;
    this.hold = true;
    this.shakeAmt = 0;
    this.locked = false;
    if (this.saved) {
      this.applyView(this.saved);
      this.saved = null;
    }
  }
```

### `src/render/collapseFx.ts` — CollapseFX — Einsturz-Partikel + Camera-Shake-Sink (Vorlage für den Höhlen-Einsturz)

**Z. 13–105:**

```ts
export interface CollapseFxSink {
  emitGlow(o: SpriteOpts): void;
  emitSmoke(o: SpriteOpts): void;
  ring(x: number, y: number, z: number, maxR: number, life: number, r: number, g: number, b: number): void;
}

const DUST0: Col = [0.82, 0.7, 0.52];
const DUST1: Col = [0.42, 0.37, 0.31];
const CHIP0: Col = [0.8, 0.74, 0.62];
const CHIP1: Col = [0.35, 0.3, 0.25];
const SMOKE0: Col = [0.5, 0.5, 0.55];
const SMOKE1: Col = [0.28, 0.28, 0.32];
const GOLD0: Col = [1, 0.93, 0.6];
const GOLD1: Col = [1, 0.55, 0.1];

export class CollapseFX {
  constructor(private fx: CollapseFxSink) {}

  /** A chunk lets go: a cloud of dust around it and a few chips. `s` ~ 0.6..1.2 (size of the chunk). */
  brk(x: number, y: number, z: number, s: number) {
    const fx = this.fx;
    for (let i = 0; i < 8; i++) {
      const a = rnd(0, TAU);
      const sp = rnd(0.5, 1.3);
      fx.emitGlow({
        x: x + Math.cos(a) * 0.3 * s, y: y - 0.15, z: z + Math.sin(a) * 0.3 * s,
        vx: Math.cos(a) * sp, vy: rnd(-0.1, 0.4), vz: Math.sin(a) * sp,
        life: rnd(0.6, 1.0), size: 0.3 * s, size1: 0.85 * s, c0: DUST0, c1: DUST1, drag: 1.8, gain: 0.32, fadeIn: 0.04, fadePow: 1.2,
        rot: rnd(0, TAU), spin: rnd(-1.5, 1.5),
      });
    }
    for (let i = 0; i < 5; i++) {
      const a = rnd(0, TAU);
      const sp = rnd(1.5, 3);
      fx.emitGlow({
        x, y, z, vx: Math.cos(a) * sp, vy: rnd(0.2, 1.6), vz: Math.sin(a) * sp,
        life: rnd(0.3, 0.6), size: 0.09, size1: 0.03, c0: CHIP0, c1: CHIP1, drag: 0.9, gravity: -8, stretch: 0.6, fadePow: 1,
      });
    }
    for (let i = 0; i < 2; i++) {
      fx.emitSmoke({
        x: x + rnd(-0.15, 0.15), y: y - 0.1, z: z + rnd(-0.15, 0.15), vy: rnd(0.3, 0.7),
        life: rnd(1.2, 1.8), size: 0.3 * s, size1: 1.0 * s, c0: SMOKE0, c1: SMOKE1, drag: 1, gain: 0.45, fadeIn: 0.1, fadePow: 1.1, rot: rnd(0, TAU),
      });
    }
  }

  /** A chunk hits the ground: shockwave, a rolling dust ring, dark smoke, chips. */
  land(x: number, y: number, z: number, s: number) {
    const fx = this.fx;
    fx.ring(x, 0.09, z, 1.5 * s, 0.5, 0.85, 0.75, 0.55);
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * TAU + rnd(-0.2, 0.2);
      const sp = rnd(1.2, 3);
      fx.emitGlow({
        x, y: y + 0.07, z, vx: Math.cos(a) * sp, vy: rnd(0.05, 0.35), vz: Math.sin(a) * sp,
        life: rnd(0.8, 1.4), size: 0.45 * s, size1: 1.3 * s, c0: DUST0, c1: DUST1, drag: 2.2, gain: 0.42, fadeIn: 0.03, fadePow: 1.2,
        rot: rnd(0, TAU), spin: rnd(-1, 1),
      });
    }
    for (let i = 0; i < 5; i++) {
      fx.emitSmoke({
        x: x + rnd(-0.25, 0.25), y: y + 0.1, z: z + rnd(-0.25, 0.25), vx: rnd(-0.2, 0.2), vy: rnd(0.5, 1.0), vz: rnd(-0.2, 0.2),
        life: rnd(1.5, 2.5), size: 0.4 * s, size1: 1.4 * s, c0: SMOKE0, c1: SMOKE1, drag: 0.8, gain: 0.6, fadeIn: 0.1, fadePow: 1.1,
        rot: rnd(0, TAU), spin: rnd(-0.6, 0.6),
      });
    }
    for (let i = 0; i < 10; i++) {
      const a = rnd(0, TAU);
      const sp = rnd(2, 4.5);
      fx.emitGlow({
        x, y: y + 0.1, z, vx: Math.cos(a) * sp, vy: rnd(1, 3), vz: Math.sin(a) * sp,
        life: rnd(0.4, 0.8), size: 0.1, size1: 0.03, c0: CHIP0, c1: CHIP1, drag: 0.8, gravity: -9, stretch: 0.6, fadePow: 1,
      });
    }
    // a faint haze that stays over the rubble for a while
    fx.emitGlow({ x, y: y + 0.4, z, vy: 0.15, life: 2.5, size: 1.2 * s, size1: 2.2 * s, c0: DUST0, gain: 0.12, drag: 1, fadeIn: 0.3, fadePow: 1.5 });
  }

  /** The goal crystal smashes on the ground: golden flash, sparks, ring. */
  crystal(x: number, y: number, z: number) {
    const fx = this.fx;
    fx.emitGlow({ x, y: y + 0.1, z, life: 0.22, size: 1.2, size1: 2.2, c0: [1, 1, 0.9], c1: GOLD0, fadePow: 1.6 });
    for (let i = 0; i < 18; i++) {
      const a = rnd(0, TAU);
      const sp = rnd(2, 5);
      fx.emitGlow({
        x, y: y + 0.1, z, vx: Math.cos(a) * sp, vy: rnd(1, 4), vz: Math.sin(a) * sp,
        life: rnd(0.5, 1.0), size: 0.1, size1: 0.02, c0: GOLD0, c1: GOLD1, drag: 0.7, gravity: -6, stretch: 0.7, fadePow: 1,
      });
    }
    fx.ring(x, 0.1, z, 1.1, 0.45, 1, 0.8, 0.3);
  }
```


## 3) Akt 1 — Die Höhle (Spawn-Strudel + Torbogen)

Beim Sieg: `spawnVortex` zieht sich zusammen, der Torbogen stürzt ein. Die Höhle steckt in `buildBackMountainsAndCave` und muss wie der Turm in einsturzfähige Stücke zerlegt werden (Vorbild: Chunk-System in `beacon.ts`).

### `src/render/vortex.ts` — Vortex — Spawn-Strudel (`setIntensity`/`update` — für das Zusammenziehen zum Punkt)

**Z. 13–210:**

```ts
export interface VortexPalette {
  /** Deep tone of the glow (ring body / ray base). */
  deep: [number, number, number];
  /** Bright tone (ring rim / ray tips). */
  bright: [number, number, number];
}

/** Hell-green spell circle around the beacon tower. */
export const VORTEX_BEACON: VortexPalette = {
  deep: [0.25, 1.0, 0.42],
  bright: [0.85, 1.0, 0.88],
};

/** Red summoning circle at the enemy spawn cave. */
export const VORTEX_SPAWN: VortexPalette = {
  deep: [1.0, 0.2, 0.16],
  bright: [1.0, 0.8, 0.72],
};

export interface Vortex {
  mesh: THREE.Group;
  /** Drive per frame with scene time. */
  update: (time: number) => void;
  /** 0..1 fade (mirrors the shrine lives ratio); 0 hides it entirely. */
  setIntensity: (ratio: number) => void;
}

// ---------------------------------------------------------------------------
// Ground magic circle
// ---------------------------------------------------------------------------

const CIRCLE_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const CIRCLE_FRAG = /* glsl */ `
uniform float uTime;
uniform float uIntensity;
uniform vec3 uDeep;
uniform vec3 uBright;
varying vec2 vUv;

void main() {
  // CircleGeometry UVs are centered at (0.5, 0.5); work in polar space.
  vec2 c = vUv - 0.5;
  float r = length(c) * 2.0;          // 0 center .. 1 rim
  float ang = atan(c.y, c.x);

  // Outer boundary ring with a bright rim.
  float rim = smoothstep(0.86, 0.94, r) * (1.0 - smoothstep(0.96, 1.0, r));

  // Inner rune ring: dashes rotating one way.
  float inner = smoothstep(0.58, 0.64, r) * (1.0 - smoothstep(0.72, 0.78, r));
  float dashes = step(0.35, fract(ang * 3.8197 + uTime * 0.35)); // 12 spokes
  inner *= dashes;

  // Faint counter-rotating inner sigil ring.
  float sigil = smoothstep(0.3, 0.34, r) * (1.0 - smoothstep(0.4, 0.44, r));
  sigil *= step(0.5, fract(-ang * 2.5465 - uTime * 0.22)); // 8 spokes

  // Slow radial pulse sweeping outward.
  float pulse = 0.6 + 0.4 * sin(r * 12.0 - uTime * 2.2);

  float glow = (rim * 1.0 + inner * 0.8 + sigil * 0.5) * pulse;
  glow *= 1.0 - smoothstep(0.95, 1.0, r); // fade at the very edge

  vec3 col = mix(uDeep, uBright, rim * 0.6);
  float a = clamp(glow, 0.0, 1.0) * uIntensity;
  gl_FragColor = vec4(col * (0.7 + glow * 1.3), a);
}
`;

// ---------------------------------------------------------------------------
// Upward light rays
// ---------------------------------------------------------------------------

const RAY_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const RAY_FRAG = /* glsl */ `
uniform float uTime;
uniform float uIntensity;
uniform float uPhase;
uniform vec3 uDeep;
uniform vec3 uBright;
varying vec2 vUv;

void main() {
  // vUv.y: 0 bottom .. 1 top. Rays are strongest at the ground and fade out
  // upward; u (around/along the plane) drives the shimmer.
  float up = vUv.y;
  float vertical = pow(1.0 - up, 1.6);            // bright at the base
  float horizontal = smoothstep(0.0, 0.25, vUv.x) * (1.0 - smoothstep(0.75, 1.0, vUv.x));

  // Upward drift: bright bands climb the ray over time.
  float climb = sin(up * 14.0 - uTime * 3.2 + uPhase) * 0.5 + 0.5;
  float bands = 0.55 + 0.45 * pow(climb, 2.0);

  // Per-ray flicker so neighbouring rays pulse out of sync.
  float flicker = 0.75 + 0.25 * sin(uTime * 2.6 + uPhase * 3.1);

  float a = vertical * horizontal * bands * flicker * uIntensity;
  vec3 col = mix(uDeep, uBright, vertical * 0.6);
  gl_FragColor = vec4(col * (0.8 + bands * 0.8), a);
}
`;

const RAY_COUNT = 10;
const RAY_HEIGHT = 1.5;
const RAY_WIDTH = 0.16;
const RING_RADIUS = 0.95;

export function createVortex(palette: VortexPalette = VORTEX_BEACON): Vortex {
  const group = new THREE.Group();
  const deep = new THREE.Color(...palette.deep);
  const bright = new THREE.Color(...palette.bright);

  const circleUniforms = {
    uTime: { value: 0 },
    uIntensity: { value: 1 },
    uDeep: { value: deep },
    uBright: { value: bright },
  };
  const circleMat = new THREE.ShaderMaterial({
    uniforms: circleUniforms,
    vertexShader: CIRCLE_VERT,
    fragmentShader: CIRCLE_FRAG,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const circle = new THREE.Mesh(new THREE.CircleGeometry(RING_RADIUS, 48), circleMat);
  circle.rotation.x = -Math.PI / 2; // lie flat on the ground
  circle.position.y = 0.06; // just above the road slabs
  circle.renderOrder = 10;
  group.add(circle);

  // Vertical ray planes arranged in a ring around the tower.
  const rayUniforms: { uTime: { value: number }; uIntensity: { value: number }; uPhase: { value: number } }[] = [];
  const rayGeo = new THREE.PlaneGeometry(RAY_WIDTH, RAY_HEIGHT);
  rayGeo.translate(0, RAY_HEIGHT / 2, 0); // pivot at the bottom so rays grow from the ground
  for (let i = 0; i < RAY_COUNT; i++) {
    const uniforms = {
      uTime: { value: 0 },
      uIntensity: { value: 1 },
      uPhase: { value: (i / RAY_COUNT) * Math.PI * 2 },
      uDeep: { value: deep },
      uBright: { value: bright },
    };
    rayUniforms.push(uniforms);
    const mat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: RAY_VERT,
      fragmentShader: RAY_FRAG,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const ray = new THREE.Mesh(rayGeo, mat);
    const a = (i / RAY_COUNT) * Math.PI * 2;
    ray.position.set(Math.cos(a) * (RING_RADIUS - 0.12), 0.05, Math.sin(a) * (RING_RADIUS - 0.12));
    ray.rotation.y = -a + Math.PI / 2; // face outward from the circle center
    ray.renderOrder = 11;
    group.add(ray);
  }

  let intensity = 1;

  return {
    mesh: group,
    update(time) {
      circleUniforms.uTime.value = time;
      circleUniforms.uIntensity.value = intensity;
      for (const u of rayUniforms) {
        u.uTime.value = time;
        u.uIntensity.value = intensity;
      }
      // The whole spell breathes: rays grow/shrink slightly, circle rotates.
      const s = 1 + 0.06 * Math.sin(time * 1.7);
      group.scale.set(s, 1 + 0.12 * Math.sin(time * 1.7 + 1.2), s);
      group.rotation.y = time * 0.15;
      group.visible = intensity > 0.01;
    },
    setIntensity(ratio) {
      intensity = Math.max(0, Math.min(1, ratio));
    },
  };
```

### `src/render/mountains.ts` — `buildBackMountainsAndCave` — die Höhle (caveGroup, Torbogen, flankierende Gipfel) + Helper `makeRng`/`colorizeGeometry`

**Z. 8–14:**

```ts
function makeRng(seed = 701) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

// Deterministic position hash. Positions are quantised, so vertices that share
// a location (seams, duplicated faces) always get the same jitter: no cracks.
```

**Z. 27–61:**

```ts
export function colorizeGeometry(
  geo: THREE.BufferGeometry,
  colorAt: (x: number, y: number, z: number) => THREE.Color,
  faceJitter = 0
): THREE.BufferGeometry {
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  g.deleteAttribute("uv");
  g.computeVertexNormals();

  const pos = g.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const c = colorAt(pos.getX(i), pos.getY(i), pos.getZ(i));
    colors[i * 3 + 0] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  if (faceJitter > 0) {
    for (let i = 0; i + 2 < pos.count; i += 3) {
      const cx = (pos.getX(i) + pos.getX(i + 1) + pos.getX(i + 2)) / 3;
      const cy = (pos.getY(i) + pos.getY(i + 1) + pos.getY(i + 2)) / 3;
      const cz = (pos.getZ(i) + pos.getZ(i + 1) + pos.getZ(i + 2)) / 3;
      const k = 1 + (hash3(cx, cy, cz) - 0.5) * 2 * faceJitter;
      for (let v = 0; v < 3; v++) {
        colors[(i + v) * 3 + 0] *= k;
        colors[(i + v) * 3 + 1] *= k;
        colors[(i + v) * 3 + 2] *= k;
      }
    }
  }
  g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return g;
}

// Height of a non-indexed triangle soup at (x, z): highest hit, -Infinity if none.
```

**Z. 394–865:**

```ts
export function buildBackMountainsAndCave(
  map: MapDef,
  riverColsAtNorth?: Set<number>
): THREE.Group {
  const group = new THREE.Group();
  const w = map.width;
  const h = map.height;
  const rand = makeRng(4242);
  const sites = ruinSites(map);

  const wp0 = map.waypoints[0];
  const wp1 = map.waypoints[1] ?? wp0;
  const spawnX = (wp0 % w) + 0.5;
  const spawnZ = Math.floor(wp0 / w) + 0.5;
  const nextX = (wp1 % w) + 0.5;
  const nextZ = Math.floor(wp1 / w) + 0.5;
  const dirX = nextX - spawnX;
  const dirZ = nextZ - spawnZ;

  const lastWp = map.waypoints[map.waypoints.length - 1];
  const baseX = (lastWp % w) + 0.5;
  const baseZ = Math.floor(lastWp / w) + 0.5;

  let caveX = spawnX;
  let caveZ = spawnZ;
  let caveYaw = 0;
  if (Math.abs(dirX) >= Math.abs(dirZ)) {
    caveYaw = dirX >= 0 ? Math.PI / 2 : -Math.PI / 2;
    caveX = spawnX - Math.sign(dirX || 1) * 0.25;
  } else {
    caveYaw = dirZ >= 0 ? 0 : Math.PI;
    caveZ = spawnZ - Math.sign(dirZ || 1) * 0.25;
  }

  const mountainParts: THREE.BufferGeometry[] = [];
  const foothills: Array<{ x: number; z: number; r: number }> = [];
  const allPeaks: PeakInfo[] = [];

  const distToBoard = (x: number, z: number): number => {
    const dx = x < 0 ? -x : x > w ? x - w : 0;
    const dz = z < 0 ? -z : z > h ? z - h : 0;
    return Math.hypot(dx, dz);
  };

  // Strenge Spielfeld-Grenze: ragt nicht weiter ins Spielfeld hinein
  const MAX_EDGE_OVERLAP = 0.35;
  const isOutsideBoard = (x: number, z: number, radius: number, spread = 1.32): boolean => {
    return distToBoard(x, z) >= radius * spread - MAX_EDGE_OVERLAP;
  };

  // Ruinen-Schutz (hält u.a. die Ruine im roten Bereich rechts & Lagerfeuer-Ruine frei)
  const hitsRuin = (x: number, z: number, radius: number, extraBuffer = 0.85): boolean => {
    for (const st of sites) {
      if (Math.hypot(x - st.x, z - st.z) < st.r + radius + extraBuffer) return true;
    }
    return false;
  };

  const hitsFrontClearing = (x: number, z: number, extraMargin = 0): boolean => {
    if (Math.hypot(x - spawnX, z - spawnZ) < 1.7 + extraMargin) return true;
    if (Math.hypot(x - baseX, z - baseZ) < 1.5 + extraMargin) return true;
    if (riverColsAtNorth) {
      for (const rCol of riverColsAtNorth) {
        if (Math.hypot(x - (rCol + 0.5), z - 0) < 1.5 + extraMargin) return true;
      }
    }
    return false;
  };

  // Stufe 1: Grüne Vorgebirgs-Hügel (grüne Markierung -> hier wachsen Laubbäume)
  const addFoothill = (cx: number, cz: number, mainR: number, mainH: number) => {
    if (!isOutsideBoard(cx, cz, mainR, 1.24)) return;
    if (hitsFrontClearing(cx, cz)) return;
    if (hitsRuin(cx, cz, mainR * 1.15, 0.95)) return;

    const hill = makeHill(mainR, mainH, 9, rand, 5);
    hill.rotateY(rand() * TAU);
    hill.translate(cx, -0.06, cz);
    mountainParts.push(hill);
    foothills.push({ x: cx, z: cz, r: mainR });

    const ang = rand() * TAU;
    const sx = cx + Math.cos(ang) * mainR * 0.45;
    const sz = cz + Math.sin(ang) * mainR * 0.45;
    const subR = mainR * 0.72;
    if (
      isOutsideBoard(sx, sz, subR, 1.24) &&
      !hitsFrontClearing(sx, sz) &&
      !hitsRuin(sx, sz, subR * 1.15, 0.95)
    ) {
      const sub = makeHill(subR, mainH * 0.68, 7, rand, 4);
      sub.rotateY(rand() * TAU);
      sub.translate(sx, -0.06, sz);
      mountainParts.push(sub);
    }
  };

  // Stufe 2 & 3: Felsige Kämme & Alpengipfel
  // snowRatio === null -> reiner Felsgipfel ohne Schnee!
  const addAlpinePeak = (
    cx: number,
    cz: number,
    mainR: number,
    mainH: number,
    snowRatio: number | null,
    withConiferSlope = true
  ) => {
    if (!isOutsideBoard(cx, cz, mainR, 1.32)) return;
    if (hitsRuin(cx, cz, mainR * 1.1, 0.7)) return;

    const yBase = -0.18;
    const localSnowY = snowRatio !== null ? mainH * snowRatio : mainH + 10;
    const main = makePeak(mainR, mainH, 9, rand, localSnowY, 7);
    main.rotateY(rand() * TAU);
    main.translate(cx, yBase, cz);
    mountainParts.push(main);
    allPeaks.push({
      x: cx,
      z: cz,
      r: mainR * 1.35,
      height: mainH,
      snowLineY: yBase + localSnowY,
    });

    if (withConiferSlope) {
      foothills.push({ x: cx, z: cz, r: mainR });
    }

    for (let s = 0; s < 2; s++) {
      const ang = rand() * TAU;
      const dist = mainR * (0.42 + rand() * 0.24);
      const sx = cx + Math.cos(ang) * dist;
      const sz = cz + Math.sin(ang) * dist;
      const subR = mainR * (0.62 + rand() * 0.16);
      if (!isOutsideBoard(sx, sz, subR, 1.32)) continue;
      if (hitsRuin(sx, sz, subR * 1.1, 0.7)) continue;

      const subH = mainH * (0.56 + rand() * 0.22);
      const subSnowY = snowRatio !== null ? subH * (snowRatio + 0.06) : subH + 10;
      const sub = makePeak(subR, subH, 8, rand, subSnowY, 6);
      sub.rotateY(rand() * TAU);
      sub.translate(sx, yBase, sz);
      mountainParts.push(sub);
      allPeaks.push({
        x: sx,
        z: sz,
        r: subR * 1.35,
        height: subH,
        snowLineY: yBase + subSnowY,
      });
    }
  };

  // -------------------------------------------------------------------------
  // A) STUFE 1: Grüne Vorgebirgs-Hügel (grüne Markierung)
  // -------------------------------------------------------------------------
  // Nord-Vorgebirge
  for (let x = -3.8; x <= w - 0.6; x += 1.5) {
    const r = 1.35 + rand() * 0.32;
    const hHill = 1.35 + rand() * 0.7;
    const zPos = -(r * 1.18 - 0.25) - rand() * 0.35;
    addFoothill(x + (rand() - 0.5) * 0.32, zPos, r, hHill);
  }
  // West-Vorgebirge
  for (let z = -2.2; z <= h + 1.2; z += 1.5) {
    const r = 1.35 + rand() * 0.32;
    const hHill = 1.35 + rand() * 0.7;
    const xPos = -(r * 1.18 - 0.25) - rand() * 0.35;
    addFoothill(xPos, z + (rand() - 0.5) * 0.32, r, hHill);
  }

  // 1 kleiner Wiesenhügel im rot markierten Bereich (zwischen Ecke, Felsen und Ruine)
  {
    const hx = w + 1.15;
    const hz = -1.55;
    const hr = 1.05;
    const hh = 1.0;
    if (isOutsideBoard(hx, hz, hr, 1.2) && !hitsRuin(hx, hz, 0.35, 0.15)) {
      const meadowHill = makeHill(hr, hh, 8, rand, 4);
      meadowHill.rotateY(rand() * TAU);
      meadowHill.translate(hx, -0.06, hz);
      mountainParts.push(meadowHill);
      foothills.push({ x: hx, z: hz, r: hr });
    }
  }

  // -------------------------------------------------------------------------
  // B) STUFE 2: Vordere/mittlere Felskette (lila Markierung)
  // -------------------------------------------------------------------------
  // Nord-Mittelkamm
  for (let x = -7.5; x <= w + 1.5; x += 2.2) {
    const r = 2.1 + rand() * 0.45;
    const hMid = 3.7 + rand() * 1.5;
    const zPos = -3.5 - rand() * 1.0;
    const hasSnow = rand() < 0.28 && hMid > 4.4;
    addAlpinePeak(
      x + (rand() - 0.5) * 0.45,
      zPos,
      r,
      hMid,
      hasSnow ? 0.78 + rand() * 0.08 : null
    );
  }
  // West-Mittelkamm
  for (let z = -4.8; z <= h + 1.5; z += 2.2) {
    const r = 2.1 + rand() * 0.45;
    const hMid = 3.7 + rand() * 1.5;
    const xPos = -3.5 - rand() * 1.0;
    const hasSnow = rand() < 0.28 && hMid > 4.4;
    addAlpinePeak(
      xPos,
      z + (rand() - 0.5) * 0.45,
      r,
      hMid,
      hasSnow ? 0.78 + rand() * 0.08 : null
    );
  }

  // -------------------------------------------------------------------------
  // C) STUFE 3: Tiefes, breites Alpen-Hauptmassiv im Hintergrund
  // -------------------------------------------------------------------------
  // Nord-Hauptkette
  for (let x = -12.5; x <= w + 3.5; x += 3.1) {
    const r = 3.2 + rand() * 0.8;
    const hHigh = 6.8 + rand() * 2.5;
    const zPos = -7.4 - rand() * 2.3;
    addAlpinePeak(x + (rand() - 0.5) * 0.65, zPos, r, hHigh, 0.52, false);
  }
  // West-Hauptkette
  for (let z = -9.0; z <= h + 3.0; z += 3.1) {
    const r = 3.2 + rand() * 0.8;
    const hHigh = 6.8 + rand() * 2.5;
    const xPos = -7.4 - rand() * 2.3;
    addAlpinePeak(xPos, z + (rand() - 0.5) * 0.65, r, hHigh, 0.52, false);
  }

  // Mächtiges Nord-West-Eckmassiv im Hintergrund
  addAlpinePeak(-7.8, -7.8, 4.4, 9.8, 0.48, false);
  addAlpinePeak(-11.2, -5.2, 3.8, 8.6, 0.5, false);
  addAlpinePeak(-5.2, -11.2, 3.8, 8.6, 0.5, false);

  // -------------------------------------------------------------------------
  // D) ORANGE LINIEN: Geschwungene Gebirgs-Ausläufer links & rechts
  // -------------------------------------------------------------------------
  // 1. Linker Ausläufer
  {
    const steps = 7;
    for (let i = 0; i < steps; i++) {
      const t = i / (steps - 1);
      const sx = -3.4 - t * 10.5 - Math.sin(t * Math.PI) * 2.2;
      const sz = (h - 0.8) + t * 10.2 + Math.sin(t * Math.PI * 0.8) * 1.5;
      const taper = 1 - t * 0.62;
      const r = (2.6 * taper) + rand() * 0.35;
      const hSpur = (5.6 * taper) + rand() * 0.8;
      const snow = t < 0.45 && rand() < 0.55 ? 0.68 + t * 0.2 : null;
      addAlpinePeak(sx + (rand() - 0.5) * 0.4, sz + (rand() - 0.5) * 0.4, r, hSpur, snow);

      if (i % 2 === 0) {
        addFoothill(sx + r * 0.72, sz - r * 0.35, 1.25 * taper + 0.4, 1.3 * taper + 0.4);
      }
    }
  }

  // 2. Rechter Ausläufer
  {
    const steps = 8;
    for (let i = 0; i < steps; i++) {
      const t = i / (steps - 1);
      const sx = (w - 0.5) + t * 14.5;
      const sz = -4.8 + Math.sin(t * Math.PI * 0.85) * 1.4 + t * 1.5;
      const taper = 1 - t * 0.58;
      const r = (2.75 * taper) + rand() * 0.4;
      const hSpur = (6.0 * taper) + rand() * 0.9;
      const snow = t < 0.5 && rand() < 0.6 ? 0.64 + t * 0.22 : null;
      addAlpinePeak(sx + (rand() - 0.5) * 0.4, sz + (rand() - 0.5) * 0.4, r, hSpur, snow);

      if (i < steps - 1) {
        const backR = (3.1 * taper) + rand() * 0.45;
        const backH = (7.2 * taper) + rand() * 1.1;
        addAlpinePeak(sx + 0.8, sz - 3.2 - rand() * 1.1, backR, backH, 0.56, false);
      }

      if (i % 2 === 1 && sz + r * 0.68 <= -2.2) {
        addFoothill(sx, sz + r * 0.68, 1.2 * taper + 0.45, 1.25 * taper + 0.4);
      }
    }
  }

  // Flankierende Felsgipfel links & rechts der Spawn-Höhle
  for (const side of [-1, 1]) {
    const flank = makePeak(1.3, 2.7, 7, rand, 10, 5);
    const offset = new THREE.Vector3(side * 1.4, -0.08, -1.35).applyAxisAngle(
      new THREE.Vector3(0, 1, 0),
      caveYaw
    );
    const fx = caveX + offset.x;
    const fz = caveZ + offset.z;
    if (isOutsideBoard(fx, fz, 1.3, 1.25) && !hitsRuin(fx, fz, 1.3, 0.7)) {
      flank.translate(fx, offset.y, fz);
      mountainParts.push(flank);
      foothills.push({ x: fx, z: fz, r: 1.3 });
    }
  }

  // -------------------------------------------------------------------------
  // BÄUME:
  //   1. Grüne Zone (Vorgebirgs-Hügel & Fuß): Laubbäume (Eiche & Birke)
  //   2. Berghänge (unterhalb der Schneegrenze): Nadelbäume (~30% ausgedünnt)
  // -------------------------------------------------------------------------
  if (mountainParts.length > 0) {
    const mergedTerrain = mergeGeometries(mountainParts, false)!;
    const placedTrees: Array<[number, number]> = [];

    const isBelowSnowLine = (tx: number, tz: number, treeTopY: number): boolean => {
      for (const pk of allPeaks) {
        const d = Math.hypot(tx - pk.x, tz - pk.z);
        if (d < pk.r * 1.15) {
          const lowestSnow = pk.snowLineY - 0.28 * (pk.height / 4.5) - 0.2;
          if (treeTopY >= lowestSnow) return false;
        }
      }
      return true;
    };

    // 1) LAUBBÄUME im grünen Bereich (Vorgebirge & Fuß)
    for (const fh of foothills) {
      let deciduousPlaced = 0;
      for (let attempt = 0; attempt < 26 && deciduousPlaced < 4; attempt++) {
        const a = rand() * TAU;
        const rho = fh.r * (0.35 + rand() * 0.72);
        const tx = fh.x + Math.cos(a) * rho;
        const tz = fh.z + Math.sin(a) * rho;

        if (distToBoard(tx, tz) < 0.3) continue;
        if (hitsFrontClearing(tx, tz, 0.1)) continue;
        if (hitsRuin(tx, tz, 0.45, 0.5)) continue;
        if (placedTrees.some(([px, pz]) => Math.hypot(tx - px, tz - pz) < 0.56)) continue;

        const y = surfaceY(mergedTerrain, tx, tz);
        if (!Number.isFinite(y) || y < -0.04 || y > 0.72) continue;

        const s = 0.52 + rand() * 0.36;
        if (!isBelowSnowLine(tx, tz, y + 1.05 * s)) continue;

        const parts = rand() < 0.62 ? makeOakTree(s, rand, 1) : makeBirchTree(s * 1.05, rand, 1);
        for (const p of parts) {
          p.translate(tx, y - 0.03, tz);
          mountainParts.push(p);
        }
        placedTrees.push([tx, tz]);
        deciduousPlaced++;
      }
    }

    // 2) NADELBÄUME auf den Bergen & Ausläufern (~30% weniger am Gebirgsfuß)
    for (const pk of allPeaks) {
      let conifersPlaced = 0;
      const targetConifers = pk.height > 5 ? 4 : 3;
      for (let attempt = 0; attempt < 30 && conifersPlaced < targetConifers; attempt++) {
        const a = rand() * TAU;
        const rho = pk.r * (0.32 + rand() * 0.55);
        const tx = pk.x + Math.cos(a) * rho;
        const tz = pk.z + Math.sin(a) * rho;

        if (distToBoard(tx, tz) < 0.45) continue;
        if (hitsFrontClearing(tx, tz, 0.25)) continue;
        if (hitsRuin(tx, tz, 0.5, 0.6)) continue;
        if (placedTrees.some(([px, pz]) => Math.hypot(tx - px, tz - pz) < 0.62)) continue;

        const y = surfaceY(mergedTerrain, tx, tz);
        if (!Number.isFinite(y) || y < 0.32 || y > 3.6) continue;

        // Am unteren Gebirgsfuß ~35% der Tannen ausdünnen
        if (y < 1.15 && rand() < 0.35) continue;

        const s = 0.5 + rand() * 0.42;
        const treeTopY = y + 1.18 * s;
        if (!isBelowSnowLine(tx, tz, treeTopY)) continue;

        const parts = makePineTree(s, rand);
        for (const p of parts) {
          p.translate(tx, y - 0.04, tz);
          mountainParts.push(p);
        }
        placedTrees.push([tx, tz]);
        conifersPlaced++;
      }
    }

    const mountainMesh = new THREE.Mesh(
      mergeGeometries(mountainParts, false),
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88, metalness: 0.04 })
    );
    mountainMesh.castShadow = true;
    mountainMesh.receiveShadow = true;
    group.add(mountainMesh);
  }

  // 2. Open Hollow Cave
  const caveGroup = new THREE.Group();
  caveGroup.position.set(caveX, 0, caveZ);
  caveGroup.rotation.y = caveYaw;

  const cStoneDark = new THREE.Color(0x374151);
  const cStoneLight = new THREE.Color(0x64748b);
  const cWood = new THREE.Color(0x4a321f);
  const caveParts: THREE.BufferGeometry[] = [];

  const archStones = 11;
  const archR = 0.58;
  for (let i = 0; i < archStones; i++) {
    const theta = (i / (archStones - 1)) * Math.PI;
    const stone = new THREE.DodecahedronGeometry(0.22, 0);
    stone.scale(1.15, 0.95, 1.5);
    stone.rotateZ(theta - Math.PI / 2);
    stone.translate(Math.cos(theta) * archR, Math.sin(theta) * archR + 0.06, -0.05);
    caveParts.push(colorizeGeometry(stone, (_x, y) => (y > 0.45 ? cStoneLight : cStoneDark), 0.08));
  }

  const brow = new THREE.DodecahedronGeometry(0.88, 1);
  brow.scale(1.25, 0.65, 0.85);
  brow.translate(0, 0.98, -0.35);
  caveParts.push(colorizeGeometry(brow, () => cStoneLight, 0.08));

  const backWall = new THREE.BoxGeometry(1.6, 1.2, 0.5);
  backWall.translate(0, 0.55, -1.05);
  caveParts.push(colorizeGeometry(backWall, () => cStoneDark));

  for (const side of [-1, 1]) {
    const post = new THREE.BoxGeometry(0.11, 0.62, 0.14);
    post.translate(side * 0.44, 0.31, -0.08);
    caveParts.push(colorizeGeometry(post, () => cWood));
  }
  const lintel = new THREE.BoxGeometry(1.02, 0.11, 0.16);
  lintel.translate(0, 0.63, -0.08);
  caveParts.push(colorizeGeometry(lintel, () => cWood));

  const caveMesh = new THREE.Mesh(
    mergeGeometries(caveParts, false),
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 })
  );
  caveMesh.castShadow = true;
  caveMesh.receiveShadow = true;
  caveGroup.add(caveMesh);

  const tunnel = new THREE.Mesh(
    new THREE.BoxGeometry(0.84, 0.62, 0.82),
    new THREE.MeshBasicMaterial({ color: 0x030508 })
  );
  tunnel.position.set(0, 0.31, -0.44);
  caveGroup.add(tunnel);

  const crystalGeo = new THREE.OctahedronGeometry(0.09, 0);
  const crystalMat = new THREE.MeshStandardMaterial({
    color: 0xffb347,
    emissive: 0xff6b00,
    emissiveIntensity: 2.0,
    roughness: 0.25,
  });
  for (const side of [-1, 1]) {
    const crystal = new THREE.Mesh(crystalGeo, crystalMat);
    crystal.position.set(side * 0.56, 0.48, 0.12);
    caveGroup.add(crystal);
  }

  const caveLight = new THREE.PointLight(0xff8833, 2.2, 4.0, 1.5);
  caveLight.position.set(0, 0.55, 0.35);
  caveGroup.add(caveLight);

  group.add(caveGroup);
  return group;
}
```

### `src/render/scene.ts` — Scene — Berge/Höhle + Vortex eingehängt; `sceneApi` mit Per-Frame-Update (`vortex.update`)

**Z. 644–666:**

```ts
  // 5. Back mountains + spawn cave
  root.add(buildBackMountainsAndCave(map, river.riverColsAtNorth));

  // 6. Beacon tower at the end of the road, door facing the road the enemies arrive on
  const lastWp = map.waypoints[map.waypoints.length - 1];
  const bx = (lastWp % w) + 0.5;
  const bz = Math.floor(lastWp / w) + 0.5;
  const tower = buildBeaconTower();
  tower.group.position.set(bx, 0, bz);
  // Magic circle at the tower's feet: glowing ground runes + upward light rays.
  const vortex = createVortex(VORTEX_BEACON);
  vortex.mesh.position.set(bx, 0.02, bz);
  root.add(vortex.mesh);
  // Red summoning circle at the spawn cave: enemies pour out of here.
  const spawnVortex = createVortex(VORTEX_SPAWN);
  {
    const sx = (map.waypoints[0] % w) + 0.5;
    const sz = Math.floor(map.waypoints[0] / w) + 0.5;
    spawnVortex.mesh.position.set(sx, 0.02, sz);
  }
  root.add(spawnVortex.mesh);
  {
    const lc = lastWp % w, lr = Math.floor(lastWp / w);
```

**Z. 750–825:**

```ts
  if (fence) root.add(fence);
  const detail = buildGroundDetail(map, backdrop.heightAt, river);
  root.add(detail.group);

  // 9. Ambient life: wind, birds flying through, smoke + embers
  const ambient = new Ambient(new THREE.Vector3(w / 2, 0, h / 2));
  root.add(ambient.group);
  for (const camp of ruins.campfires) ambient.addCampfire(camp);
  ambient.setTower(bx, tower.topY, bz);
  let ratio = 1;
  let collapseFx: CollapseFX | null = null;
  let smokeMoved = false;

  const sceneApi: Scene = {
    root,
    floor,
    path,
    base: tower.crystal,
    shrine: {
      group: tower.group,
      crystal: tower.crystal,
      light: tower.light,
      flames: tower.flames,
      cracks: tower.cracks,
      crystalHomeY: tower.crystalHomeY,
      crystalBrokenY: tower.crystalBrokenY,
      topY: tower.topY,
    },
    setShrineState: (r: number) => {
      ratio = r;
      ambient.setShrineRatio(r);
      vortex.setIntensity(r); // vortex dies with the beacon flame
    },
    setTelegraphActive: (active: boolean) => telegraph.setActive(active),
    attachFx: (fx: FxLike & CollapseFxSink) => {
      ambient.attachFx(fx);
      collapseFx = new CollapseFX(fx);
    },
    startShrineCollapse: () => tower.startCollapse(),
    resetShrineCollapse: () => {
      tower.resetCollapse();
      smokeMoved = false;
      ambient.setTower(bx, tower.topY, bz);
    },
    get shrineCollapsing() {
      return tower.collapsing;
    },
    shrineWorld: new THREE.Vector3(bx, 0, bz),
    update: (time: number, zoomDistance = 24, dt?: number) => {
      ambient.update(time); // advances the wind first
      telegraph.update(time, dt);
      river.update(time);
      backdrop.update(time, zoomDistance);
      detail.update();
      for (const sw of sways) sw.update();
      for (const rn of ruins.runes) rn.rotation.y = time * 1.2;
      mysticShrine.crystal.rotation.y = time * 1.35;
      mysticShrine.crystal.position.y = shrineCrystalBaseY + Math.sin(time * 2.4) * 0.05;
      tower.setState(ratio, time);
      tower.updateCollapse(dt ?? 1 / 60);
      // once the tower lies in ruins the smoke rises from the rubble, not from the vanished flame
      if (tower.collapsing && !smokeMoved && tower.collapseTime > 2.2) {
        ambient.setTower(bx, 0.7, bz);
        smokeMoved = true;
      }
      vortex.update(time);
      spawnVortex.update(time);
    },
  };

  // dust + debris effects and camera shake for the collapse events
  tower.setImpactHandler((kind, x, y, z, s) => {
    if (kind === "brk") {
      collapseFx?.brk(x, y, z, s);
      sceneApi.onShrineImpact?.(s * 0.3);
    } else if (kind === "land") {
```


## 4) Stufe 1 — NPC-Jubel (+ Turm-Salve)

Jubel = neue Pose im Ally-Limb-Shader (`aPose`-Attribut) + `AllyBatch.upsert`/`update`; der Feuerwerfer wirft dabei Holzscheite (`THROW_RELEASE`, `PART_LOG`). `entitySync` liefert die Death-/Fleet-Hooks, an denen Jubel & Kill-Cam ansetzen.

### `src/render/npcs.ts` — NPC-Kern — Recipes, Limb-Shader (VERT/FRAG + `createAllyMaterial`), `AllyBatch`, `AllyFleet`

**Z. 330–356:**

```ts
interface AllyRecipe {
  build: (c: THREE.Color) => THREE.BufferGeometry;
  height: number; // for HP bar placement
  bob: number; // idle-breath amplitude
  swing: number; // attack lunge distance
  idle: number; // phase radians per second
  glow: number; // emissive multiplier
  style: number; // 0 = spear & shield (guard), 1 = dual-blade slash (raider), 2 = overhand throw (fire thrower)
  swingTime?: number; // seconds the attack animation runs (default SWING_TIME)
  handLocal?: [number, number, number]; // where a thrown projectile leaves the hand (model space)
}

export const NPC_RECIPES: Record<string, AllyRecipe> = {
  guardNpc: { build: guardNpcGeometry, height: 0.85, bob: 0.018, swing: 0.14, idle: 2.3, glow: 1.1, style: 0 },
  raiderNpc: { build: raiderNpcGeometry, height: 0.78, bob: 0.024, swing: 0.18, idle: 2.8, glow: 1.15, style: 1 },
  // The log leaves the hand at t = 0.30 of swingTime = 0.15 s after the attack trigger. The sim
  // should therefore spawn the projectile THROW_RELEASE seconds after it starts the attack.
  fireThrowerNpc: {
    build: fireThrowerNpcGeometry, height: 0.78, bob: 0.022, swing: 0.1, idle: 2.4, glow: 1.3, style: 2,
    swingTime: 0.5, handLocal: [0.15, 0.62, 0.3],
  },
};

/** Seconds between the start of a fire thrower's attack animation and the moment the log leaves the hand. */
export const THROW_RELEASE = 0.15;

// ---------------------------------------------------------------------------
```

**Z. 356–561:**

```ts
// ---------------------------------------------------------------------------
// Shader: articulated limb attack & block + idle bob + death fall + spawn.
// ---------------------------------------------------------------------------

const VERT_DECL = /* glsl */ `
attribute vec4 aState;
attribute float aBlock;
attribute float aGlow;
attribute float aPart;
attribute float aPose;
uniform float uBob;
uniform float uSwing;
uniform float uStyle;
varying float vGlow;

vec3 rotX(vec3 p, vec3 piv, float a) {
  p -= piv;
  float c = cos(a), s = sin(a);
  p.yz = mat2(c, s, -s, c) * p.yz;
  return p + piv;
}

vec3 rotY(vec3 p, vec3 piv, float a) {
  p -= piv;
  float c = cos(a), s = sin(a);
  p.xz = mat2(c, -s, s, c) * p.xz;
  return p + piv;
}

vec3 rotZ(vec3 p, vec3 piv, float a) {
  p -= piv;
  float c = cos(a), s = sin(a);
  p.xy = mat2(c, s, -s, c) * p.xy;
  return p + piv;
}
`;

const VERT_POS = /* glsl */ `
vec3 transformed = vec3( position );
float ph = aState.x;
float swing = aState.y;
float die = aState.z;
float spawn = aState.w;
float blk = aBlock;
float pose = aPose; // 0 = standing, 1 = seated by the fire (fire thrower)

// Combat attack timeline: t = 0 (start) -> 1 (end)
float t = 1.0 - swing;
float activeAtk = step(0.001, swing);
float windup = smoothstep(0.0, 0.22, t) * (1.0 - smoothstep(0.22, 0.34, t)) * activeAtk;
float strike = smoothstep(0.20, 0.42, t) * (1.0 - smoothstep(0.52, 1.0, t)) * activeAtk;

// Block / parry timeline: fast snap in, brief brace, smooth release
float bt = 1.0 - blk;
float activeBlk = step(0.001, blk);
float brace = smoothstep(0.0, 0.22, bt) * (1.0 - smoothstep(0.55, 1.0, bt)) * activeBlk;

// 1. Subtle idle breathing & alert weapon sway
float breath = sin(ph);
float upperMask = step(0.5, aPart); // parts 1..4
transformed.y += breath * uBob * upperMask;

if (abs(aPart - 2.0) < 0.1 || abs(aPart - 5.0) < 0.1) {
  transformed = rotX(transformed, vec3(0.18, 0.47, 0.0), breath * 0.04);
} else if (abs(aPart - 3.0) < 0.1) {
  transformed = rotX(transformed, vec3(-0.18, 0.47, 0.0), -breath * 0.035);
} else if (abs(aPart - 4.0) < 0.1) {
  // Scarf / cloak flutter
  transformed = rotX(transformed, vec3(0.0, 0.54, -0.09), sin(ph * 1.7) * 0.12 + strike * 0.35);
}

// 2. Articulated Attack & Block per fighting style
vec3 waistPiv = vec3(0.0, 0.26, 0.0);
vec3 rShoulder = vec3(0.18, 0.47, 0.0);
vec3 lShoulder = vec3(-0.18, 0.47, 0.0);

if (uStyle < 0.5) {
  // === GUARD: Spear thrust + shield cover & active shield bash/block ===
  float torsoYaw = -windup * 0.26 + strike * 0.34 - brace * 0.18;

  if (aPart > 0.5) {
    // Upper body twists into thrust or turns behind shield
    transformed = rotY(transformed, waistPiv, torsoYaw);
    transformed.y -= brace * 0.045 + strike * 0.02;
  }

  if (abs(aPart - 2.0) < 0.1) {
    // Right arm + spear: pull back on windup, level & thrust forward on strike
    float spearPitch = -windup * 0.24 + strike * 0.92 - brace * 0.28;
    transformed = rotX(transformed, rShoulder, spearPitch);
    transformed.z += -windup * 0.08 + strike * 0.24 - brace * 0.06;
  } else if (abs(aPart - 3.0) < 0.1) {
    // Left arm + shield: swing across chest during thrust, slam center-front on block
    float shieldCover = strike * 0.45 + brace * 1.0;
    transformed = rotY(transformed, lShoulder, -shieldCover * 0.42);
    transformed = rotX(transformed, lShoulder, -brace * 0.22);
    transformed.x += shieldCover * 0.13;
    transformed.z += shieldCover * 0.10;
  }
} else if (uStyle < 1.5) {
  // === RAIDER: Twin-blade scissor slash & X-parry ===
  float torsoYaw = -windup * 0.35 + strike * 0.45;
  float torsoPitch = -windup * 0.14 + strike * 0.28 - brace * 0.18;

  if (aPart > 0.5) {
    transformed = rotY(transformed, waistPiv, torsoYaw);
    transformed = rotX(transformed, waistPiv, torsoPitch);
    transformed.y -= brace * 0.055 + strike * 0.025;
  }

  if (abs(aPart - 2.0) < 0.1) {
    // Right blade: high inward slash on attack, crossed X-guard on block
    transformed = rotX(transformed, rShoulder, -windup * 0.55 + strike * 0.95 - brace * 0.45);
    transformed = rotZ(transformed, rShoulder, -windup * 0.25 + strike * 0.45 + brace * 0.55);
    transformed.x -= brace * 0.09;
    transformed.z += strike * 0.12 + brace * 0.06;
  } else if (abs(aPart - 3.0) < 0.1) {
    // Left blade: follow-up cross slash on attack, crossed X-guard on block
    transformed = rotX(transformed, lShoulder, -windup * 0.35 + strike * 0.85 - brace * 0.45);
    transformed = rotZ(transformed, lShoulder, windup * 0.25 - strike * 0.45 - brace * 0.55);
    transformed.x += brace * 0.09;
    transformed.z += strike * 0.14 + brace * 0.06;
  }
} else {
  // === FIRE THROWER: cock the arm back over the shoulder, whip the log forward, release at t ~ 0.30 ===
  float cock = smoothstep(0.0, 0.22, t) * (1.0 - smoothstep(0.22, 0.32, t)) * activeAtk;
  float whip = smoothstep(0.18, 0.34, t) * (1.0 - smoothstep(0.40, 0.80, t)) * activeAtk;
  vec3 hipPiv = vec3(0.0, 0.24, 0.0);
  vec3 handPiv = vec3(0.2, 0.31, 0.15);
  bool rArm = abs(aPart - 2.0) < 0.1 || abs(aPart - 5.0) < 0.1;

  // seated by the fire: legs stretch toward the flames
  if (aPart < 0.5) transformed = rotX(transformed, hipPiv, -pose * 1.35);
  if (aPart > 0.5) {
    transformed = rotY(transformed, waistPiv, cock * 0.5 - whip * 0.55);
    transformed = rotX(transformed, waistPiv, -cock * 0.2 + whip * 0.3 + pose * 0.2);
  }
  if (rArm) {
    if (aPart > 4.5) {
      // the thrown log leaves the hand at release; a fresh one grows back before the next throw
      float held = 1.0 - smoothstep(0.29, 0.32, t) * (1.0 - smoothstep(0.7, 0.9, t)) * activeAtk;
      transformed = handPiv + (transformed - handPiv) * held;
    }
    transformed = rotX(transformed, rShoulder, cock * 2.4 - whip * 2.0 - pose * 0.85);
    transformed.z += whip * 0.06;
  } else if (abs(aPart - 3.0) < 0.1) {
    transformed = rotX(transformed, lShoulder, -cock * 0.5 + whip * 0.35 - pose * 0.85);
  }
  // body drops onto the bench (0.12 further back than the standing slot) 
  transformed.y -= pose * 0.14;
  transformed.z -= pose * 0.12;
}

// Root step-in on strike & knockback absorb on block
transformed.z += (-windup * 0.03 + strike * uSwing) - brace * 0.045;

// 3. Death: fall backward around the feet + sink into the ground
float ang = die * 1.45;
float ca = cos(ang), sa = sin(ang);
float py = transformed.y, pz = transformed.z;
transformed.y = py * ca + pz * sa;
transformed.z = -py * sa + pz * ca;
transformed.y -= die * 0.18;

// 4. Spawn / revive: scale in from the feet
transformed *= spawn;
vGlow = aGlow;
`;

const FRAG_DECL = /* glsl */ `
varying float vGlow;
uniform float uGlow;
`;

const FRAG_EMISSIVE = /* glsl */ `
#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vGlow * uGlow;
`;

function createAllyMaterial(recipe: AllyRecipe): THREE.Material {
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.52, metalness: 0.12 });
  const bobU = { value: recipe.bob };
  const swingU = { value: recipe.swing };
  const glowU = { value: recipe.glow };
  const styleU = { value: recipe.style };
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uBob = bobU;
    shader.uniforms.uSwing = swingU;
    shader.uniforms.uGlow = glowU;
    shader.uniforms.uStyle = styleU;
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\n" + VERT_DECL)
      .replace("#include <begin_vertex>", VERT_POS);
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\n" + FRAG_DECL)
      .replace("#include <emissivemap_fragment>", FRAG_EMISSIVE);
  };
  mat.customProgramCacheKey = () => "allyfleet-v3";
  return mat;
}

const DEATH_TIME = 0.45;
const SPAWN_TIME = 0.2;
const SWING_TIME = 0.34;
const BLOCK_TIME = 0.32;

```

**Z. 562–885:**

```ts
class AllyBatch {
  readonly mesh: THREE.InstancedMesh;
  private recipe: AllyRecipe;
  private indexById = new Map<number, number>();
  private freeList: number[] = [];
  private stateAttr: THREE.InstancedBufferAttribute;
  private blockAttr: THREE.InstancedBufferAttribute;
  private poseAttr: THREE.InstancedBufferAttribute;
  private phase: Float32Array;
  private swing: Float32Array;
  private die: Float32Array;
  private spawn: Float32Array;
  private blockVal: Float32Array;
  private pose: Float32Array;
  private poseGoal: Float32Array;
  private swingTime: number;
  private dyingById = new Map<number, number>();
  private dyingSlots: number[] = [];
  private yaw: Float32Array;
  private lastX: Float32Array;
  private lastZ: Float32Array;
  readonly capacity: number;

  constructor(defId: string, def: NpcDef, recipe: AllyRecipe, requested: number) {
    this.recipe = recipe;
    this.capacity = requested;
    const geo = recipe.build(new THREE.Color(def.color[0], def.color[1], def.color[2]));
    this.stateAttr = new THREE.InstancedBufferAttribute(new Float32Array(requested * 4), 4);
    this.stateAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute("aState", this.stateAttr);

    this.blockAttr = new THREE.InstancedBufferAttribute(new Float32Array(requested), 1);
    this.blockAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute("aBlock", this.blockAttr);

    this.poseAttr = new THREE.InstancedBufferAttribute(new Float32Array(requested), 1);
    this.poseAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute("aPose", this.poseAttr);

    const mat = createAllyMaterial(recipe);
    this.mesh = new THREE.InstancedMesh(geo, mat, requested);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(requested * 3).fill(1), 3);
    this.mesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
    this.mesh.count = 0;
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = false;
    this.phase = new Float32Array(requested);
    this.swing = new Float32Array(requested);
    this.die = new Float32Array(requested);
    this.spawn = new Float32Array(requested);
    this.blockVal = new Float32Array(requested);
    this.pose = new Float32Array(requested);
    this.poseGoal = new Float32Array(requested);
    this.swingTime = recipe.swingTime ?? SWING_TIME;
    this.yaw = new Float32Array(requested);
    this.lastX = new Float32Array(requested);
    this.lastZ = new Float32Array(requested);
    void defId;
  }

  hpBarY(): number {
    return this.recipe.height + 0.1;
  }

  private writeMatrix(slot: number, x: number, z: number) {
    const yaw = this.yaw[slot];
    const c = Math.cos(yaw);
    const s = Math.sin(yaw);
    const m = this.mesh.instanceMatrix.array as Float32Array;
    const o = slot * 16;
    m[o] = c; m[o + 1] = 0; m[o + 2] = -s; m[o + 3] = 0;
    m[o + 4] = 0; m[o + 5] = 1; m[o + 6] = 0; m[o + 7] = 0;
    m[o + 8] = s; m[o + 9] = 0; m[o + 10] = c; m[o + 11] = 0;
    m[o + 12] = x; m[o + 13] = 0; m[o + 14] = z; m[o + 15] = 1;
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  private writeState(slot: number) {
    const a = this.stateAttr.array as Float32Array;
    a[slot * 4] = this.phase[slot];
    a[slot * 4 + 1] = this.swing[slot];
    a[slot * 4 + 2] = this.die[slot];
    a[slot * 4 + 3] = this.spawn[slot];
    this.stateAttr.needsUpdate = true;

    const b = this.blockAttr.array as Float32Array;
    b[slot] = this.blockVal[slot];
    this.blockAttr.needsUpdate = true;

    this.poseAttr.array[slot] = this.pose[slot];
    this.poseAttr.needsUpdate = true;
  }

  private writeColor(slot: number, r: number, g: number, b: number) {
    const ca = this.mesh.instanceColor!.array as Float32Array;
    ca[slot * 3] = r;
    ca[slot * 3 + 1] = g;
    ca[slot * 3 + 2] = b;
    this.mesh.instanceColor!.needsUpdate = true;
  }

  /** Live NPC appears (or a dying one is revived — e.g. instant upgrade revive). */
  upsert(id: number, x: number, z: number, facingX: number, facingZ: number, dt: number, tint: THREE.Color) {
    let slot = this.indexById.get(id);
    if (slot === undefined) {
      const dyingSlot = this.dyingById.get(id);
      if (dyingSlot !== undefined) {
        slot = dyingSlot;
        this.dyingById.delete(id);
        this.dyingSlots = this.dyingSlots.filter((s) => s !== slot);
        this.die[slot] = 0;
      } else {
        slot = this.freeList.length ? this.freeList.pop()! : this.mesh.count;
        if (slot >= this.capacity) return;
        this.indexById.set(id, slot);
        this.mesh.count = Math.max(this.mesh.count, slot + 1);
        this.phase[slot] = ((id * 0.6180339887) % 1) * Math.PI * 2;
      }
      this.spawn[slot] = 0.001;
      this.blockVal[slot] = 0;
      this.pose[slot] = this.poseGoal[slot] = 0;
      this.yaw[slot] = Math.atan2(facingX, facingZ);
      this.lastX[slot] = x;
      this.lastZ[slot] = z;
    }

    const px = this.lastX[slot] + (x - this.lastX[slot]) * Math.min(1, dt * 14);
    const pz = this.lastZ[slot] + (z - this.lastZ[slot]) * Math.min(1, dt * 14);
    this.lastX[slot] = x;
    this.lastZ[slot] = z;

    const want = Math.atan2(facingX, facingZ);
    let d = want - this.yaw[slot];
    d = Math.atan2(Math.sin(d), Math.cos(d));
    this.yaw[slot] += d * Math.min(1, dt * 10);

    this.phase[slot] += dt * this.recipe.idle;
    this.swing[slot] = Math.max(0, this.swing[slot] - dt / this.swingTime);
    const pStep = dt / 0.35; // sit down / stand up in ~0.35 s
    this.pose[slot] += Math.max(-pStep, Math.min(pStep, this.poseGoal[slot] - this.pose[slot]));
    this.blockVal[slot] = Math.max(0, this.blockVal[slot] - dt / BLOCK_TIME);
    this.spawn[slot] = Math.min(1, this.spawn[slot] + dt / SPAWN_TIME);

    this.writeMatrix(slot, px, pz);
    this.writeState(slot);
    this.writeColor(slot, tint.r, tint.g, tint.b);
  }

  /** One-shot attack trigger (rising edge of the snapshot attacking flag). */
  attack(id: number) {
    const slot = this.indexById.get(id);
    if (slot !== undefined) {
      this.swing[slot] = 1;
      this.writeState(slot);
    }
  }

  /** Fire thrower: sit by the fire (true) or stand ready (false). Smoothed over ~0.35 s. */
  setSitting(id: number, sit: boolean) {
    const slot = this.indexById.get(id);
    if (slot !== undefined) this.poseGoal[slot] = sit ? 1 : 0;
  }

  /** World position where a thrown projectile leaves the hand (writes into `out`). */
  handWorld(id: number, out: { x: number; y: number; z: number }): boolean {
    const slot = this.indexById.get(id);
    if (slot === undefined) return false;
    const [lx, ly, lz] = this.recipe.handLocal ?? [0.2, 0.42, 0.2];
    const yaw = this.yaw[slot];
    const c = Math.cos(yaw);
    const s = Math.sin(yaw);
    out.x = this.lastX[slot] + c * lx + s * lz;
    out.z = this.lastZ[slot] - s * lx + c * lz;
    out.y = ly;
    return true;
  }

  /** One-shot block / parry trigger (e.g. when taking a hit or engaging melee). */
  block(id: number) {
    const slot = this.indexById.get(id);
    if (slot !== undefined) {
      this.blockVal[slot] = 1;
      this.writeState(slot);
    }
  }

  /** Start the render-side death fall. The slot stays occupied until it ends. */
  markDead(id: number) {
    const slot = this.indexById.get(id);
    if (slot === undefined) return;
    this.indexById.delete(id);
    this.dyingById.set(id, slot);
    this.dyingSlots.push(slot);
    this.die[slot] = 0.001;
    this.writeState(slot);
  }

  /** Per-frame: advance death falls, gray-tint the corpses, free finished slots. */
  update(dt: number) {
    for (let i = this.dyingSlots.length - 1; i >= 0; i--) {
      const slot = this.dyingSlots[i];
      this.die[slot] = Math.min(1, this.die[slot] + dt / DEATH_TIME);
      this.writeState(slot);
      const gray = 0.5 - this.die[slot] * 0.25;
      this.writeColor(slot, gray, gray, gray * 1.05);
      if (this.die[slot] >= 1) {
        this.dyingSlots.splice(i, 1);
        for (const [did, dslot] of this.dyingById) {
          if (dslot === slot) this.dyingById.delete(did);
        }
        const m = this.mesh.instanceMatrix.array as Float32Array;
        const o = slot * 16;
        m[o] = 0; m[o + 1] = 0; m[o + 2] = 0;
        m[o + 4] = 0; m[o + 5] = 0; m[o + 6] = 0;
        m[o + 8] = 0; m[o + 9] = 0; m[o + 10] = 0;
        this.mesh.instanceMatrix.needsUpdate = true;
        this.freeList.push(slot);
      }
    }
  }

  /** Remove ids that vanished WITHOUT markDead (generation reset etc.). */
  syncActive(active: Set<number>) {
    for (const [id, slot] of this.indexById) {
      if (!active.has(id)) {
        this.indexById.delete(id);
        this.freeList.push(slot);
        const m = this.mesh.instanceMatrix.array as Float32Array;
        const o = slot * 16;
        m[o] = 0; m[o + 1] = 0; m[o + 2] = 0;
        m[o + 4] = 0; m[o + 5] = 0; m[o + 6] = 0;
        m[o + 8] = 0; m[o + 9] = 0; m[o + 10] = 0;
        this.mesh.instanceMatrix.needsUpdate = true;
      }
    }
  }

  clear() {
    this.indexById.clear();
    this.dyingById.clear();
    this.dyingSlots.length = 0;
    this.freeList.length = 0;
    this.mesh.count = 0;
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

export class AllyFleet {
  readonly meshes: THREE.InstancedMesh[] = [];
  private batches = new Map<string, AllyBatch>();
  private idToBatch = new Map<number, AllyBatch>();

  constructor(defs: Record<string, NpcDef>, capacityPerType = 64) {
    for (const def of Object.values(defs)) {
      let recipe = NPC_RECIPES[def.meshRecipe];
      if (!recipe) {
        console.warn(`[AllyFleet] unknown NPC meshRecipe "${def.meshRecipe}" for "${def.id}", falling back to guardNpc`);
        recipe = NPC_RECIPES.guardNpc;
      }
      const b = new AllyBatch(def.id, def, recipe, capacityPerType);
      this.batches.set(def.id, b);
      this.meshes.push(b.mesh);
    }
  }

  hpBarY(defId: string): number {
    const b = this.batches.get(defId);
    return b ? b.hpBarY() : 0.85;
  }

  upsert(id: number, defId: string, x: number, z: number, facingX: number, facingZ: number, dt: number, tint: THREE.Color) {
    const b = this.batches.get(defId);
    if (!b) return;
    b.upsert(id, x, z, facingX, facingZ, dt, tint);
    this.idToBatch.set(id, b);
  }

  attack(id: number) {
    const b = this.idToBatch.get(id);
    b?.attack(id);
  }

  block(id: number) {
    const b = this.idToBatch.get(id);
    b?.block(id);
  }

  /** Fire thrower: sit by the fire when idle, stand when it has a target. */
  setSitting(id: number, sit: boolean) {
    this.idToBatch.get(id)?.setSitting(id, sit);
  }

  /** World position of the throwing hand (for the projectile's visual start). */
  handWorld(id: number, out: { x: number; y: number; z: number }): boolean {
    return this.idToBatch.get(id)?.handWorld(id, out) ?? false;
  }

  markDead(id: number) {
    const b = this.idToBatch.get(id);
    if (!b) return;
    b.markDead(id);
    this.idToBatch.delete(id);
  }

  /** Advance death animations. Call once per frame. */
  update(dt: number) {
    for (const b of this.batches.values()) b.update(dt);
  }

  syncActive(active: Set<number>) {
    for (const [id, b] of this.idToBatch) {
      if (!active.has(id)) b.syncActive(active);
    }
    for (const [id] of this.idToBatch) {
      if (!active.has(id)) this.idToBatch.delete(id);
    }
  }

  clear() {
    for (const b of this.batches.values()) b.clear();
    this.idToBatch.clear();
  }
```

### `src/render/entitySync.ts` — EntitySync — Klassenkopf/Bookkeeping, Death-Log-Popups, Death-Burst-Diff, Ally-Fleet-Sync + NPC-Death-Diff

**Z. 37–165:**

```ts
export class EntitySyncController {
  private fleet!: EnemyFleet;
  private allyFleet!: AllyFleet;
  // Buildings: same layer scheme as towers but WITHOUT turret/barrel — the
  // whole mesh (base + lit + tier) is yaw-rotated toward the street. One
  // InstancedManager per "<recipe>|<layer>"; keys live in this.buildings so
  // they never collide with the tower managers.
  private buildings = new Map<string, InstancedManager>();
  // Rune decal on the auto-chosen blocker tile of every guard post: additive,
  // dimmed while idle, bright while any sentry has an enemy bound.
  private blockerDecals!: InstancedManager;
  private activeDecalIds = new Set<number>();
  private activeBuildingIds = new Map<string, Set<number>>();
  private activeNpcIds = new Set<number>();
  // Union of enemy + NPC ids for the SHARED hp-bg/hp-fg bar managers (rev7:
  // entity ids come from the same ECS world, so they can never collide).
  private barIds = new Set<number>();
  // Tiny billboard HP bars: dark backing plate + colored fill.
  private hpBg!: InstancedManager;
  private hpFg!: InstancedManager;
  // One InstancedMesh per projectile visual: cannon shells, tumbling bombs,
  // sniper bullets, and jagged frost lightning.
  private projectiles!: InstancedManager;
  private bombs!: InstancedManager;
  private tracers!: InstancedManager;
  private frostBolts!: InstancedManager;
  // Fire thrower: yaw-oriented burning log (ember projectile visual).
  private embers!: InstancedManager;

  private towers = new Map<string, InstancedManager>();
  private sharedTowerMaterial!: THREE.MeshStandardMaterial;
  // rev8: banner-sway is driven by an explicit per-vertex aWind attribute
  // (meshes.ts) instead of a distance-to-anchor mask — one shared material
  // for all building bases + a shared uTime uniform.
  private buildingBaseMats = new Map<string, THREE.MeshStandardMaterial>();
  private waveTime = { value: 0 };
  private frostMaterial!: THREE.MeshPhysicalMaterial;
  private tierGoldMaterial!: THREE.MeshStandardMaterial;
  private tierRadiantMaterial!: THREE.MeshStandardMaterial;
  // Metal parts (barrels) get a shinier material; "lit" parts are unlit with HDR vertex
  // colors (gems, orbs, fuses) and pulse through their instance color.
  private towerMetalMaterial!: THREE.MeshStandardMaterial;
  private towerLitMaterial!: THREE.MeshBasicMaterial;
  private tmpQuatId = new THREE.Quaternion();

  // Reused scratch objects so tower tinting/placement allocates no per-frame
  // garbage (full TRS placement powers idle turret sway + tier attachments).
  private tmpColor = new THREE.Color();
  private tmpMat4 = new THREE.Matrix4();
  private tmpQuat = new THREE.Quaternion();
  private tmpScale = new THREE.Vector3();
  private tmpVec = new THREE.Vector3();
  private tmpVec2 = new THREE.Vector3();
  private tmpVec3 = new THREE.Vector3();
  private readonly UP_Y = new THREE.Vector3(0, 1, 0);

  // HP color ramp: green (full) -> yellow -> orange -> red (nearly dead).
  private readonly hpStops: Array<[number, THREE.Color]> = [
    [1.0, new THREE.Color(0x3ade5f)],
    [0.6, new THREE.Color(0xfacc15)],
    [0.3, new THREE.Color(0xfb923c)],
    [0.0, new THREE.Color(0xef4444)],
  ];
  private hpColor(ratio: number): THREE.Color {
    const s = this.hpStops;
    for (let i = 0; i < s.length - 1; i++) {
      const hi = s[i][0];
      const lo = s[i + 1][0];
      if (ratio <= hi && ratio >= lo) {
        const t = hi === lo ? 0 : (hi - ratio) / (hi - lo);
        return this.tmpColor.copy(s[i][1]).lerp(s[i + 1][1], t);
      }
    }
    return this.tmpColor.set(0xef4444);
  }
  private readonly WHITE = new THREE.Color(1, 1, 1);
  private readonly EMPTY_IDS = new Set<number>();
  // Per-tower turret state: smoothed yaw, the direction it last shot in
  // (idle sway centers on it), and time since it lost its target.
  private towerYaw = new Map<number, number>();
  private towerHoldYaw = new Map<number, number>();
  private towerIdleT = new Map<number, number>();
  private prevRecoil = new Map<number, number>();
  private prevTier = new Map<number, number>();
  private levelPop = new Map<number, number>();
  // Building-side mirror of the two above: tier rising-edge detection drives
  // the same light-pillar burst + springy size pop on upgrades (rev8 parity).
  private prevBuildingTier = new Map<number, number>();
  private buildingLevelPop = new Map<number, number>();
  private hitBudget = 0;
  // Muzzle bookkeeping: where each tower's barrel tip is RIGHT NOW (with the turret's smoothed yaw),
  // so projectiles that spawn this frame visibly leave the barrel instead of the tower centre.
  private towerMuzzle = new Map<number, { x: number; y: number; z: number; wx: number; wz: number; recoil: number; recipe: string }>();
  // Per projectile: offset from the sim position to the muzzle at spawn; it shrinks to 0 as the
  // shot travels, so it blends onto its real trajectory.
  private projOrigin = new Map<number, { sx: number; sz: number; ox: number; oy: number; oz: number; L: number }>();
  private static readonly VISUAL_RECIPE: Record<string, string> = { bullet: "sniper", bomb: "bomber", frost: "frost", ember: "fireThrowerNpc" };
  private static readonly PROJ_BASE_Y: Record<string, number> = { bomb: 0.5, bullet: 0.55, frost: 0.55, ember: 0.45 };
  private shotFx: ShotFX;
  // Campfire fire: flames/smoke/embers/warmth rings per campfire, burning
  // enemies, ember grabs, log trails, heal sparkles, revive bursts.
  private fireFx: FireFX;
  // Melee slash crescents (Variant B): pooled arcs at the attacker/defender
  // midpoint, triggered by the per-enemy meleeSeq diff — universal
  // monster-vs-NPC attack indication without per-monster animations.
  private slashFx: SlashFX;
  private activeTowerEnts = new Set<number>();
  // Seconds a turret keeps its last firing direction before idling.
  private static readonly IDLE_HOLD = 2.5;
  private static readonly TURN_RATE = 9; // rad/s max turret turn speed
  private activeEnemyIds = new Set<number>();
  private activeProjIds = new Set<number>();
  private activeTowerIds = new Map<string, Set<number>>();

  // Combat-feedback bookkeeping (render-side). Previous-frame snapshots let us
  // detect enemy deaths and projectile impacts to spawn particle bursts.
  private prevEnemyMeta = new Map<
    number,
    { x: number; z: number; r: number; g: number; b: number; defId: string }
  >();
  private prevEnemyHealth = new Map<number, number>();
  // Direct-hit sequence per enemy (sim bumps it per hit, DoT ticks don't):
  // diffing it tells "direct hit this frame" from "burn tick" exactly —
  // no damage-size heuristics.
  private prevEnemyHitSeq = new Map<number, number>();
  // Melee-vs-NPC tracking (Variant B): meleeSeq diff = "this enemy's swing
  // landed"; enemyLunge carries the 0.2 s render-only root lunge toward the
  // bound NPC; npcSnapById caches this frame's NPC positions (syncEnemies
  // runs BEFORE syncNpcs, so the snapshot is the only source).
```

**Z. 612–633:**

```ts
      const next = remaining - dt;
      if (next <= 0) this.enemyFlash.delete(id);
      else this.enemyFlash.set(id, next);
    }

    this.syncEnemies(snap, dt);
    // rev9b: killing blows — the entity is gone from snap.enemies (despawned
    // in the same step), so spawn the popup from the death log at the
    // enemy's last position instead.
    for (const d of snap.deaths) {
      const type = d.crit
        ? DamageType.CRIT
        : d.element === HitElement.BURN
          ? DamageType.FIRE
          : d.element === HitElement.ICE
            ? DamageType.FROST
            : DamageType.NORMAL;
      this.popups.spawn(d.x, this.fleet.hpBarY(d.defId) + 0.35, d.z, d.damage, type);
    }
    this.flushDotPopups();

    // 4. Towers. Layers: static stone BASE, aiming TURRET (+ tier attachments and unlit LIT
```

**Z. 815–848:**

```ts

    // Spawn death burst when an enemy disappears from the active set.
    for (const [id, meta] of this.prevEnemyMeta) {
      if (!this.activeEnemyIds.has(id)) {
        this.particles.enemyDeath(meta.x, meta.z, meta.r, meta.g, meta.b);
        // Pending DoT residue: show the killing burn number instead of
        // swallowing the last 0.3 s of tick damage.
        const pendingDot = this.dotAcc.get(id);
        if (pendingDot) {
          const finalBurn = Math.round(pendingDot.amount);
          if (finalBurn >= 1) {
            this.popups.spawn(
              meta.x,
              this.fleet.hpBarY(meta.defId) + 0.35,
              meta.z,
              finalBurn,
              DamageType.FIRE
            );
          }
          this.dotAcc.delete(id);
        }
        this.prevEnemyMeta.delete(id);
        this.prevEnemyHealth.delete(id);
        this.prevEnemyHitSeq.delete(id);
        this.prevEnemyMeleeSeq.delete(id);
        this.enemyLunge.delete(id);
        this.enemyFlash.delete(id);
      }
    }
  }

  // Damage-popup accessibility settings (main-menu sliders): forwarded from
  // Game.setPopupScale / Game.setPopupPerspective.
  setPopupScale(scale: number): void {
```

**Z. 1528–1581:**

```ts
    this.allyFleet.syncActive(this.activeNpcIds);

    // Flush summed aura-heal numbers: one green "+N" per 0.5 s window with
    // sparkles; residue < 1 carries into the next heal episode (mirrors
    // flushDotPopups, but nothing is ever dropped — healing is slow).
    for (const [id, acc] of this.npcHealAcc) {
      if (this.simTime - acc.since < 0.5) continue;
      const whole = Math.floor(acc.amount);
      if (whole < 1) continue;
      const meta = this.prevNpcMeta.get(id);
      if (meta) {
        this.popups.spawnFor(id, meta.x, acc.barY, meta.z, whole, DamageType.HEAL);
        this.fireFx.healSparkles(meta.x, 0.3, meta.z);
      }
      acc.amount -= whole;
      acc.since = this.simTime;
    }

    // Death diff: ids that vanished -> corpse fall + burst (render-side only;
    // the sim purged them long ago).
    for (const [id, meta] of this.prevNpcMeta) {
      if (!this.activeNpcIds.has(id)) {
        this.allyFleet.markDead(id);
        this.particles.enemyDeath(meta.x, meta.z, meta.r * 0.7, meta.g * 0.7, meta.b * 0.7, 0.6);
        this.prevNpcMeta.delete(id);
        this.prevNpcHealth.delete(id);
        this.prevNpcAttacking.delete(id);
        this.npcFlash.delete(id);
        this.npcHealAcc.delete(id);
      }
    }

    // Revive/spawn puff: freshly seen ids get a golden burst + ring. Fire
    // throwers get the campfire's ember spiral + light column instead — this
    // also covers the Lv3 warmth revive (the fallen entity is purged and the
    // revived thrower respawns as a fresh entity, so "newly seen" is the only
    // rising edge the render can diff).
    for (const id of this.activeNpcIds) {
      if (!this.npcSeen.has(id)) {
        const n = snap.npcs.find((x) => x.id === id);
        if (n) {
          if (NPC_DEFS[n.defId]?.mode === "ranged") {
            this.fireFx.reviveBurst(n.x, n.z);
          } else {
            this.particles.burst(n.x, 0.4, n.z, 1.6, 0.5, 1.6, 1.2, 0.45, 10, 0.8);
            this.particles.ring(n.x, 0.06, n.z, 0.7, 0.45, 1.4, 1.1, 0.5);
          }
        }
      }
    }
    this.npcSeen.clear();
    for (const id of this.activeNpcIds) this.npcSeen.add(id);
  }
}
```


## 5) Akt 2 — Leuchtfeuer & Ambiente

Lichtsäule setzt an der Beacon-Flamme an (`setState` = Flacker-Logik, `flames`-Meshes). Der Vogel-Kreis nutzt die `Birds`-Flocks, der Blüten-Regen das `wind`-Feld aus `ambient.ts`.

### `src/render/beacon.ts` — Beacon — Flamme (Meshes) + `setState` (Flacker/Scale — Anker für die Lichtsäule)

**Z. 285–300:**

```ts

  // --- the fire inside the lantern chamber ---
  const flameMat = (color: number, opacity: number) =>
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false });
  const bowlTop = DECK_TOP + 0.2;
  const flameOuter = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.38, 7), flameMat(0xff7b1f, 0.85));
  flameOuter.position.y = bowlTop + 0.19;
  const flameInner = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.25, 6), flameMat(0xffd75e, 0.95));
  flameInner.position.y = bowlTop + 0.125;
  const emberBed = new THREE.Mesh(new THREE.CircleGeometry(0.16, 12), flameMat(0xff7a1f, 0.9));
  emberBed.rotation.x = -Math.PI / 2;
  emberBed.position.y = bowlTop + 0.012;
  group.add(flameOuter, flameInner, emberBed);

  // goal crystal floating in the flame
  const crystal = new THREE.Mesh(
```

**Z. 407–427:**

```ts
  const setState = (ratio: number, time: number) => {
    const dmg = 1 - clamp01(ratio);
    for (let i = 0; i < N; i++) {
      const g = clamp01((dmg * N - i) / 1.4); // each crack creeps out over ~1.4 "steps"
      cracks[i].visible = dmg * N > i;
      cracks[i].scale.setScalar(Math.max(0.06, g));
    }
    const lit = ratio > 0;
    const fl = 0.9 + 0.1 * Math.sin(time * 9) + 0.05 * Math.sin(time * 21);
    windowMat.color.copy(winBase).multiplyScalar(lit ? (0.35 + 0.9 * ratio) * fl : 0.02);
    crackGlowMat.color.setScalar(lit ? (0.35 + 0.9 * dmg) * fl : 0.05);

    flagPivot.rotation.y = Math.atan2(-wind.dirZ, wind.dirX);
    const s = wind.strengthAt(group.position.x, group.position.z);
    const amp = 0.02 + 0.04 * s;
    for (let i = 0; i < flagPos.count; i++) {
      const bx = flagBaseX[i];
      flagPos.setZ(i, Math.sin(bx * 12 - time * (7 + 3 * s)) * amp * (bx / flagLen));
    }
    flagPos.needsUpdate = true;
  };
```

### `src/render/ambient.ts` — Ambient — `WindField`/`wind` (für Blüten-Regen) + Vogel-Geometrie & `Birds`-Klasse (für den Kreisflug)

**Z. 1–48:**

```ts
import * as THREE from "three";
import type { SpriteOpts } from "./vfx.ts";
import { colorizeGeometry } from "./mountains.ts";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// ---------------------------------------------------------------------------
// Ambient life: wind, swaying vegetation, birds that fly *through* the scene,
// and smoke / embers from campfires and the beacon tower.
//
// Everything is CPU-driven (instance matrices, sprite emission), so it runs
// unchanged on WebGL2 and on WebGPURenderer later: no custom shaders.
// ---------------------------------------------------------------------------

const TAU = Math.PI * 2;
const rnd = (a: number, b: number) => a + Math.random() * (b - a);

// --- Wind ----------------------------------------------------------------------

class WindField {
  dirX = 0.8; // unit vector the wind blows toward (world x/z)
  dirZ = 0.6;
  time = 0;

  update(time: number) {
    this.time = time;
    const a = 0.55 + 0.4 * Math.sin(time * 0.05) + 0.15 * Math.sin(time * 0.13);
    this.dirX = Math.cos(a);
    this.dirZ = Math.sin(a);
  }

  /** ~0.2 .. 1.4: steady breeze plus gusts that travel across the map. */
  strengthAt(x: number, z: number): number {
    const t = this.time;
    const along = x * this.dirX + z * this.dirZ;
    const gust = Math.max(0, Math.sin(along * 0.22 - t * 1.25));
    const breeze = 0.5 + 0.25 * Math.sin(t * 0.37 + along * 0.05);
    return breeze + 0.65 * gust * gust;
  }
}

export const wind = new WindField();

// --- Instanced vegetation that bends in the wind --------------------------------

// Every instance is a yaw + uniform scale + a shear along the wind: the base
// stays planted, the tip leans downwind. `slices` > 1 updates only every n-th
// instance per frame (fine for grass: it moves slowly).
export class SwayInstances {
```

**Z. 114–297:**

```ts
// --- Birds -------------------------------------------------------------------------

function birdBodyGeometry(): THREE.BufferGeometry {
  const body = new THREE.ConeGeometry(0.04, 0.24, 5);
  body.rotateX(Math.PI / 2); // tip points +Z
  const white = new THREE.Color(0xf4f5f7);
  const back = new THREE.Color(0x9aa1ad);
  const bodyC = colorizeGeometry(body, (_x, y) => (y > 0.01 ? back : white));
  const tail = new THREE.BufferGeometry();
  tail.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, -0.1, -0.05, 0, -0.23, 0.05, 0, -0.23], 3));
  tail.setAttribute("normal", new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0], 3));
  tail.setAttribute("color", new THREE.Float32BufferAttribute([0.9, 0.9, 0.92, 0.35, 0.37, 0.42, 0.35, 0.37, 0.42], 3));
  return mergeGeometries([bodyC, tail], false)!;
}

function birdWingGeometry(side: 1 | -1): THREE.BufferGeometry {
  // quad A(front root) D(front tip) C(tip) B(rear root), swept back
  const A = [0, 0, 0.07], D = [side * 0.17, 0, 0.05], C = [side * 0.31, 0, -0.13], B = [0, 0, -0.09];
  const pos = [...A, ...D, ...C, ...A, ...C, ...B];
  const col = [
    0.95, 0.96, 0.97, 0.7, 0.72, 0.76, 0.2, 0.22, 0.27,
    0.95, 0.96, 0.97, 0.2, 0.22, 0.27, 0.92, 0.93, 0.95,
  ];
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(new Array(18).fill(0).map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  return g;
}

interface Flock {
  active: boolean;
  delay: number;
  far: boolean; // far flocks are bigger, higher, faster and more numerous
  slot: number; // first bird slot
  n: number; // birds in this flock
  size: number;
  alt: number;
  speed: number;
  dirX: number; dirZ: number;
  x: number; z: number;
  travelled: number; total: number;
  seed: number;
  offs: Float32Array; // per bird: back, lateral, vertical
  phase: Float32Array;
  hz: Float32Array;
}

export class Birds {
  readonly meshes: THREE.InstancedMesh[];
  private bodies: THREE.InstancedMesh;
  private wings: THREE.InstancedMesh;
  private wingsL: THREE.InstancedMesh;
  private flocks: Flock[] = [];
  private center: THREE.Vector3;
  private body = new THREE.Matrix4();
  private tmp = new THREE.Matrix4();
  private wingM = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private e = new THREE.Euler();
  private p = new THREE.Vector3();
  private sc = new THREE.Vector3();
  private zero = new THREE.Matrix4().makeScale(0, 0, 0);

  constructor(center: THREE.Vector3) {
    this.center = center.clone();
    // two near flocks flying over the board, one big high flock in the distance
    const defs: Array<{ far: boolean; n: number }> = [
      { far: false, n: 5 }, { far: false, n: 6 }, { far: true, n: 9 },
    ];
    let slot = 0;
    for (const d of defs) {
      this.flocks.push({
        active: false, delay: rnd(1, 6), far: d.far, slot, n: d.n,
        size: 1, alt: 6, speed: 5, dirX: 1, dirZ: 0, x: 0, z: 0, travelled: 0, total: 1, seed: Math.random() * 100,
        offs: new Float32Array(d.n * 3), phase: new Float32Array(d.n), hz: new Float32Array(d.n),
      });
      slot += d.n;
    }
    const total = slot;
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.85 });
    this.bodies = new THREE.InstancedMesh(birdBodyGeometry(), mat, total);
    // one mesh per wing so each can flap with its own matrix (right wing +a, left wing -a)
    this.wings = new THREE.InstancedMesh(birdWingGeometry(1), mat, total);
    this.wingsL = new THREE.InstancedMesh(birdWingGeometry(-1), mat, total);
    for (const m of [this.bodies, this.wings, this.wingsL]) {
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      m.count = total;
      m.frustumCulled = false;
      m.castShadow = false;
      m.receiveShadow = false;
      for (let i = 0; i < total; i++) {
        m.setMatrixAt(i, this.zero);
        const t = 0.78 + Math.random() * 0.22;
        m.setColorAt(i, new THREE.Color(t, t, t));
      }
    }
    this.meshes = [this.bodies, this.wings, this.wingsL];
  }
  private spawn(f: Flock) {
    const R = f.far ? 120 : 62;
    const ang = rnd(0, TAU);
    f.dirX = Math.cos(ang);
    f.dirZ = Math.sin(ang);
    const lateral = rnd(-(f.far ? 25 : 9), f.far ? 25 : 9);
    f.x = this.center.x - f.dirX * R - f.dirZ * lateral;
    f.z = this.center.z - f.dirZ * R + f.dirX * lateral;
    f.travelled = 0;
    f.total = R * 2;
    f.speed = f.far ? rnd(7, 10) : rnd(4.5, 6.5);
    f.alt = f.far ? rnd(14, 22) : rnd(5, 8.5);
    f.size = f.far ? 2.3 : 1;
    f.active = true;
    for (let k = 0; k < f.n; k++) {
      const row = Math.ceil(k / 2);
      const side = k === 0 ? 0 : k % 2 ? 1 : -1;
      f.offs[k * 3] = row * 0.9 * f.size + rnd(-0.2, 0.2); // trailing distance
      f.offs[k * 3 + 1] = side * row * 0.7 * f.size + rnd(-0.15, 0.15); // lateral spread: loose V
      f.offs[k * 3 + 2] = rnd(-0.25, 0.25) * f.size;
      f.phase[k] = rnd(0, TAU);
      f.hz[k] = f.far ? rnd(5, 7) : rnd(7, 10);
    }
  }

  update(time: number, dt: number) {
    for (const f of this.flocks) {
      if (!f.active) {
        f.delay -= dt;
        if (f.delay <= 0) this.spawn(f);
        else continue;
      }
      f.x += f.dirX * f.speed * dt;
      f.z += f.dirZ * f.speed * dt;
      f.travelled += f.speed * dt;
      if (f.travelled > f.total) {
        f.active = false;
        f.delay = f.far ? rnd(8, 22) : rnd(5, 16);
        for (let k = 0; k < f.n; k++) this.hide(f.slot + k);
        continue;
      }
      const px = -f.dirZ, pz = f.dirX; // perpendicular
      const yaw = Math.atan2(f.dirX, f.dirZ);
      const glide = Math.sin(time * 0.35 + f.seed) > 0.72 ? 0.12 : 1; // now and then they just soar
      for (let k = 0; k < f.n; k++) {
        const back = f.offs[k * 3], lat = f.offs[k * 3 + 1], vert = f.offs[k * 3 + 2];
        f.phase[k] += dt * TAU * f.hz[k] * (0.4 + 0.6 * glide);
        const bob = Math.sin(time * 1.1 + f.seed + k) * 0.18 * f.size;
        this.p.set(
          f.x - f.dirX * back + px * lat,
          f.alt + vert + bob + Math.sin(f.phase[k]) * 0.03 * f.size,
          f.z - f.dirZ * back + pz * lat
        );
        const roll = Math.sin(time * 0.7 + f.seed + k * 1.3) * 0.14;
        const pitch = Math.cos(time * 0.9 + f.seed + k) * 0.05 - Math.sin(f.phase[k]) * 0.03;
        this.e.set(pitch, yaw + Math.sin(time * 0.4 + k) * 0.04, roll, "YXZ");
        this.q.setFromEuler(this.e);
        this.sc.setScalar(f.size);
        this.body.compose(this.p, this.q, this.sc);
        const slot = f.slot + k;
        this.bodies.setMatrixAt(slot, this.body);
        const a = Math.sin(f.phase[k]) * 0.75 * (0.35 + 0.65 * glide);
        this.wingM.multiplyMatrices(this.body, this.tmp.makeRotationZ(a));
        this.wings.setMatrixAt(slot, this.wingM); // +X wing: tip up for +a
        this.wingM.multiplyMatrices(this.body, this.tmp.makeRotationZ(-a));
        this.wingsL.setMatrixAt(slot, this.wingM); // -X wing: tip up for -a
      }
    }
    for (const m of this.meshes) m.instanceMatrix.needsUpdate = true;
  }

  private hide(slot: number) {
    for (const m of this.meshes) m.setMatrixAt(slot, this.zero);
  }

  dispose() {
    for (const m of this.meshes) {
      m.geometry.dispose();
      m.dispose();
    }
    (this.bodies.material as THREE.Material).dispose();
  }
}

// --- Smoke / embers / campfires ---------------------------------------------------
```


## 6) Wiring & UI

`main.tsx` verdrahtet Run-Start + HUD-Sync (Sieg-Erkennung analog zu `lives <= 0 && isDefeatSequenceDone()`), der Store bekommt ein victory-/Banner-Flag, das Game-Over-Modal in `hud.tsx` + dessen CSS in `index.html` sind die Templates für den Sieg-Screen.

### `src/main.tsx` — main — `startRunWithWorld` + `restart`/`tick`-Loop (HUD-Sync, wo das victory-Flag gesetzt wird)

**Z. 70–87:**

```ts
  }

  // (Re)build the run for the given world + seed and (re)start the loop.
  // Used by the main menu (world switch / Start Game) and by restart().
  function startRunWithWorld(worldId: string) {
    stopSim();
    sim.world.clear();
    ctx = buildContext(worldId, { gold: 200, lives: 20, seed: runSeed.seed });
    if (ctx.map.id !== game.getMapId()) game.loadMap(ctx.map.id, ctx);
    else game.setContext(ctx);
    bindRunCallbacks(ctx);
    lastBuildDefId = "cannon";
    closeAllPopovers();
    useUI.getState().setMessage("");
    useUI.getState().setStats(ctx.gold, ctx.lives, ctx.waveIndex, ctx.betweenWaves, false);
    startSim(sim, ctx, () => game.renderFrame());
  }

```

**Z. 472–495:**

```ts
  function restart() {
    startRunWithWorld(useUI.getState().selectedWorldId);
  }

  startSim(sim, ctx, () => game.renderFrame());

  const tick = () => {
    const s = useUI.getState();
    // Game over erst, wenn die Kamerafahrt + der Einsturz durchgelaufen sind (Game.DEFEAT_UI_DELAY, 4.5 s)
    const over = ctx.lives <= 0 && game.isDefeatSequenceDone();
    if (
      s.gold !== ctx.gold ||
      s.lives !== ctx.lives ||
      s.waveIndex !== ctx.waveIndex ||
      s.betweenWaves !== ctx.betweenWaves ||
      s.gameOver !== over
    ) {
      s.setStats(ctx.gold, ctx.lives, ctx.waveIndex, ctx.betweenWaves, over);
    }
    requestAnimationFrame(tick);
  };
  tick();

  // F9: DEV-only damage-popup stress test (rev9). In production builds
```

### `src/ui/store.ts` — UI-Store — `SavedRun`/`UIState` (Stats-Felder) + Initial-State & `setStats`

**Z. 205–265:**

```ts
// save game yet; the menu shows the "No saved game" box instead.
export interface SavedRun {
  mapId: string;
  seed: number;
  waveIndex: number;
  gold: number;
  lives: number;
}

export interface UIState {
  // Main menu.
  menuOpen: boolean;
  selectedWorldId: string;
  seedInfo: SeedInfo;
  savedRun: SavedRun | null;
  // Resolved seed of the ACTIVE run (uint32 as string) — the shareable value
  // shown in HUD, menu and death screen (one-click copy). Set by main.tsx
  // from ctx.seed after every buildContext().
  activeSeed: string;
  // Draft text of the "paste seed / URL" input in the main menu (not applied
  // until Enter / Load / Start Game).
  seedDraft: string;
  // Damage-popup settings (menu sliders): uScale + perspective compensation.
  popupScale: number;
  popupPerspective: number;
  // Main-menu control scheme: true = Inverted (legacy), false = Default.
  controlsInverted: boolean;
  // Run stats.
  gold: number;
  // Crit booster item inventory (rev9): counts per item id, like gold.
  critItems: Record<string, number>;
  lives: number;
  waveIndex: number;
  betweenWaves: boolean;
  gameOver: boolean;
  // UI state.
  speed: Speed;
  buildMenu: BuildMenuState | null;
  selected: SelectedTower | null;
  selectedBuilding: SelectedBuilding | null;
  message: string;
  // Handlers wired in by the run layer (main.tsx).
  handlers: HUDHandlers;
  bindHandlers: (h: HUDHandlers) => void;
  // Mutators.
  setStats: (g: number, l: number, w: number, between: boolean, over: boolean) => void;
  setCritItems: (items: Record<string, number>) => void;
  setSpeed: (s: Speed) => void;
  setBuildMenu: (b: BuildMenuState | null) => void;
  setSelected: (s: SelectedTower | null) => void;
  setSelectedBuilding: (s: SelectedBuilding | null) => void;
  setMessage: (m: string) => void;
  setControls: (inverted: boolean) => void;
  setActiveSeed: (seed: string) => void;
  setSeedDraft: (draft: string) => void;
  setPopupScale: (scale: number) => void;
  setPopupPerspective: (factor: number) => void;
  // Actions.
  startWave: () => void;
  selectWorld: (worldId: string) => void;
  startGame: () => void;
```

**Z. 340–365:**

```ts
  popupScale: loadNumberSetting("tdg_popup_scale", 1),
  popupPerspective: loadNumberSetting("tdg_popup_perspective", 0.6),
  controlsInverted: loadControlsInverted(),
  gold: 200,
  critItems: {},
  lives: 20,
  waveIndex: 0,
  betweenWaves: true,
  gameOver: false,
  speed: 1,
  buildMenu: null,
  selected: null,
  selectedBuilding: null,
  message: "",
  handlers: noopHandlers,

  bindHandlers: (h) => set({ handlers: h }),

  setStats: (g, l, w, between, over) =>
    set({ gold: g, lives: l, waveIndex: w, betweenWaves: between, gameOver: over }),
  setCritItems: (items) => set({ critItems: { ...items } }),
  setSpeed: (s) => {
    set({ speed: s });
    get().handlers.onSpeed(s);
  },
  setControls: (inverted) => {
```

### `src/ui/hud.tsx` — HUD — Banner-Anker (`showNextWave`) + Game-Over-Modal (Template für den Sieg-Screen)

**Z. 140–155:**

```ts

  // Seed copy-to-clipboard states: HUD row, menu box, death screen.
  const menuSeedCopy = useCopyState();
  const hudSeedCopy = useCopyState();
  const overSeedCopy = useCopyState();

  const selected = ui.selected;
  const selectedBuilding = ui.selectedBuilding;
  const buildMenu = ui.buildMenu;
  const floatOpen = Boolean(selected || selectedBuilding || buildMenu);
  const showNextWave = stats.betweenWaves && !stats.gameOver && stats.lives > 0;
  const towers = Object.values(TOWER_DEFS);
  const buildings = BUILDING_LIST;

  // rev7/rev8: the picker target decides which def namespace the preview uses.
  const previewDef = buildMenu
```

**Z. 948–1002:**

```ts

      {/* Game Over Modal */}
      {stats.gameOver && (
        <div id="gameover">
          <div className="gameover-card">
            <div className="gameover-title">Defeat</div>
            <div className="gameover-sub">
              Your shrine fell on Wave {stats.waveIndex}
            </div>

            {/* Seed of the run just played — one click/tap copies it. */}
            <button
              type="button"
              className={`menu-seed-box ${overSeedCopy.copied ? "copied" : ""}`}
              title="Click or tap to copy the seed you played"
              onClick={() => overSeedCopy.triggerCopy(menu.activeSeed)}
            >
              <span className="menu-seed-value">Seed: {menu.activeSeed}</span>
              <span className="menu-seed-right">
                <span className="menu-copy-hint">
                  {overSeedCopy.copied ? "✓ Copied!" : "Copy"}
                </span>
              </span>
            </button>

            {/* Run statistics — placeholder values until the sim tracks them. */}
            <div className="gameover-stats" aria-label="Run Statistics">
              <div className="gameover-stats-header">Run Statistics</div>
              <span className="gameover-stat-label">Waves Reached</span>
              <span className="gameover-stat-val">{stats.waveIndex}</span>
              <span className="gameover-stat-label">Enemies Defeated</span>
              <span className="gameover-stat-val">—</span>
              <span className="gameover-stat-label">Towers Built</span>
              <span className="gameover-stat-val">—</span>
              <span className="gameover-stat-label">Total Damage</span>
              <span className="gameover-stat-val">—</span>
              <span className="gameover-stat-label">Gold Earned</span>
              <span className="gameover-stat-val">—</span>
            </div>

            <div className="gameover-actions">
              <button id="gameover-menu" type="button" onClick={() => openMenu()}>
                Menu
              </button>
              <button id="restart" type="button" onClick={() => restart()}>
                Play Again
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

```

### `index.html` — CSS — `body.cinematic` (HUD ausblenden) + `#gameover`-Styles (Template für Sieg-Screen/Banner)

**Z. 82–91:**

```html
      /* Defeat cinematic: game.ts setzt body.cinematic waehrend der Kamerafahrt/Einsturz.
         Nur das Spiel-HUD ausblenden (Top/Bottom-Bar + Floating-Popovers). Die Modals
         (#gameover, #mainmenu-overlay, #privacy-overlay) MUSS sichtbar bleiben — das
         Main-Menue wird naemlich vom Game-Over-Screen geoeffnet, waehrend body.cinematic
         noch gesetzt ist (sonst wirkt der "Menu"-Button tot). */
      body.cinematic .hud-shell,
      body.cinematic #floatpanel {
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.6s ease;
```

**Z. 668–826:**

```html

      /* --- Game Over Modal --- */
      #gameover {
        position: fixed;
        inset: 0;
        z-index: 20;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
        background: rgba(2, 6, 23, 0.55);
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
        pointer-events: auto;
        animation: gameoverFade 0.9s ease both;
      }

      @keyframes gameoverFade {
        from { opacity: 0; }
        to { opacity: 1; }
      }

      @keyframes fade-in {
        from { opacity: 0; }
        to { opacity: 1; }
      }

      .gameover-card {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 12px;
        width: min(92vw, 380px);
        padding: 26px 24px;
        border-radius: 20px;
        background: var(--glass-bg-strong);
        border: 1px solid rgba(248, 113, 113, 0.4);
        box-shadow: var(--shadow-lg), 0 0 40px rgba(239, 68, 68, 0.2);
        text-align: center;
      }

      .gameover-title {
        font-size: 24px;
        font-weight: 900;
        letter-spacing: 0.02em;
        color: #fca5a5;
      }

      .gameover-sub {
        font-size: 14px;
        color: var(--text-secondary);
        font-weight: 600;
      }

      /* Run statistics placeholder grid (death screen). */
      .gameover-stats {
        display: grid;
        grid-template-columns: 1fr auto;
        row-gap: 6px;
        column-gap: 12px;
        width: 100%;
        padding: 10px 12px;
        border-radius: 12px;
        background: rgba(30, 41, 59, 0.55);
        border: 1px solid rgba(148, 163, 184, 0.16);
        font-size: 12.5px;
        font-variant-numeric: tabular-nums;
        text-align: left;
      }

      .gameover-stats-header {
        grid-column: 1 / -1;
        font-size: 10.5px;
        font-weight: 800;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--text-secondary);
        padding-bottom: 4px;
        border-bottom: 1px solid rgba(148, 163, 184, 0.12);
      }

      .gameover-stat-label {
        color: var(--text-secondary);
        font-weight: 600;
      }

      .gameover-stat-val {
        color: #e2e8f0;
        font-weight: 800;
        text-align: right;
      }

      #restart {
        width: 100%;
        min-height: 48px;
        margin-top: 4px;
        border-radius: 12px;
        border: 1px solid rgba(125, 211, 252, 0.65);
        background: linear-gradient(135deg, #0284c7 0%, #2563eb 100%);
        color: #ffffff;
        font-family: var(--ui-font);
        font-size: 15px;
        font-weight: 800;
        cursor: pointer;
        pointer-events: auto;
        box-shadow: 0 8px 20px rgba(2, 132, 199, 0.4);
        transition: transform 0.14s ease, filter 0.15s ease;
      }

      #restart:hover {
        filter: brightness(1.1);
        transform: translateY(-1px);
      }

      #restart:active {
        transform: scale(0.97);
      }

      /* Death screen: Menu (secondary) + Play Again (primary) side by side. */
      .gameover-actions {
        display: flex;
        gap: 10px;
        margin-top: 4px;
      }

      .gameover-actions #restart {
        flex: 1;
        width: auto;
        margin-top: 0;
      }

      #gameover-menu {
        flex: 0 0 auto;
        min-height: 48px;
        padding: 0 18px;
        border-radius: 12px;
        border: 1px solid rgba(148, 163, 184, 0.4);
        background: rgba(51, 65, 85, 0.72);
        color: var(--text-primary);
        font-family: var(--ui-font);
        font-size: 15px;
        font-weight: 800;
        cursor: pointer;
        pointer-events: auto;
        transition: transform 0.14s ease, filter 0.15s ease;
      }

      #gameover-menu:hover {
        filter: brightness(1.15);
        transform: translateY(-1px);
      }

      #gameover-menu:active {
        transform: scale(0.97);
      }

      .hidden {
        display: none !important;
      }
```
