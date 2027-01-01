# Element Worlds — Unified Design & Implementation Plan

Consolidated from `Docs/Map und Element Design.md` (design) and `Docs/ElementWorldsPlan.md`
(implementation plan, audited against the codebase Dec 2025). Where the design doc and the
codebase disagreed, the **audited plan wins** (see §5 "Corrections"). Verification: `npm run typecheck`, `npm test`.

**Revision (31 Dec 2026):** the core system stays as it is. This version delivers new biomes plus
elemental monsters mixed into the basic spawn pool. Custom layouts, world mechanics and element
reactions are postponed. Adds per-world music and ambience (details in `Docs/Audio.md`).

---

## 1. Goal & Core Rule

9 visually distinct worlds — **default meadow + 8 elements** (water, fire, earth, wind, ice,
lightning, light, darkness) — on **one engine with zero code duplication**: pure data configs
(`BiomeTheme` + `MapDef`) instead of 8 copied scenes.

Each element world also spawns **elemental variants** of the basic enemies.

**Core rule:** never duplicate sim/render code per world. One bug fix must fix all worlds.
Every tower, NPC and enemy works everywhere.

**In scope:** themes, theme-aware rendering, prop kits and backdrops, elemental monsters,
audio (engine, UI and game sounds, music and ambience per world).
**Postponed (§7):** custom layouts, world mechanics, element reactions.

---

## 2. World Design

All worlds keep the base map's 20×20 grid structure, central trench with two bridges, beacon
tower, and the two edge landmarks (camp left, ruins right) — translating terrain palette,
liquid shader, path chevrons and ambient props consistently per element.

### Per-world overview

The mechanics column is a **postponed** design reference (§7).

| Element | Visual world | Gameplay mechanic (postponed) |
|---|---|---|
| **Default (meadow)** | Gentle hills, pines/oaks, bushes, clear brook, wooden bridges | Classic TD, no environmental modifier (reference map) |
| **Fire (volcano)** | Cracked basalt cliffs, charred stumps, glowing lava instead of river, flying sparks | **Overheating & thermals:** towers next to lava gain +BURN damage (`HitElement.BURN`) but overheat briefly on sustained fire. Bomber on lava bridges triggers small eruptions |
| **Water (tides)** | Deep river valley, reeds, water lilies, mist, stone bridges | **Ebb & flow:** water level oscillates per wave. Flooded road segments strongly slow enemies, but guardNpcs can't block there |
| **Earth (canyon)** | Steep mesa mountains, crystal veins, scree, massive stone arches | **Destructible rocks & chokepoints:** destroyable crystal/rock chunks; shot towers open them up to create new high-ground build spots — or a collapse briefly blocks the path |
| **Wind (storm cliffs)** | Floating rocks on the horizon, leaning birches, strong grass/cloud drift | **Rotating wind:** a wind arrow rotates each wave. Tailwind: sniper & cannon +40 % range & rate; headwind slows projectiles but pushes light enemies back |
| **Lightning (storm)** | Dark slate rock, burnt heath, copper monoliths, sheet lightning | **Chain induction:** metal towers (cannon, sniper) and armored guardNpcs charge from shots/hits. Two towers close together periodically arc a chain bolt between them |
| **Ice (glacier)** | Snow-covered conifer forest, icicles, frozen river, aurora | **Slide physics & ice bridges:** hit enemies slide further back from explosions (bomber). Parts of the river are frozen, forming enemy shortcuts until a bomber shatters the ice |
| **Light (sun citadel)** | White marble ruins, golden meadows, radiant sky, clear crystal brooks | **Wandering sunbeams:** light cones slowly sweep the map. Towers in light get crit-chance bonus (hook the **existing** crit roll), NPCs regen HP; enemies are faster in shadow |
| **Darkness (night moor)** | Moonlit night, violet-black moor, glowing mushrooms, ghost fog | **Vision & lanterns:** darkness limits tower range outside light sources. Shrine + lanterns on guard posts/outposts light areas — scout placement becomes decisive |

### World layout details

**1. Water — coastal archipelago & lagoon**
Arena & paths: light sandstone tiles (`#E8DEC8`) with glowing aqua chevrons (`#38BDF8`) on a
fortified island platform with driftwood docks and shore walls.
Trench & bridges: turquoise lagoon channels and tidal pools, spanned by wooden piers.
Landmarks: lighthouse as beacon, sea cave as spawn, fisherman's pier with rowboat (left),
sunken marble columns with aquamarine crystals (right).

**2. Fire — volcanic caldera & magma flow**
Arena & paths: dark ash and cracked obsidian tiles (`#2D292E`) with glowing amber chevrons
(`#FB923C`), edged by iron-stone barricades.
Trench & bridges: brightly glowing lava flow with massive black basalt bridges before smoking
volcano cones.
Landmarks: flame-bowl beacon tower, magma cavern spawn, weapon smithy with ember basin (left),
charred ruins and fire crystals (right).

**3. Earth — terrace canyon & megaliths**
Arena & paths: moss-covered clay and cobblestone tiles (`#7C8456` / `#C9B99A`) with emerald
chevrons (`#4ADE80`) behind hefty megalith stone walls.
Trench & bridges: deep dry rock gorge with wood-stone bridges before stepped ochre/terracotta
mesa mountains.
Landmarks: runic monolith beacon, heavy stone gate spawn, quarry camp with carts (left),
mossy stone circles with emerald crystals (right).

**4. Wind — floating cloud archipelago**
Arena & paths: sunlit highland meadow on a floating rock island, white limestone paths
(`#F1F5F9`) with sky-blue chevrons (`#7DD3FC`) and wind-vane fences.
Trench & bridges: open sky gorge with swirling air currents, bridged by rope-and-wood
suspension bridges.
Landmarks: windmill lighthouse beacon, cloud-ringed rock arch spawn, two small satellite islands
for the airship dock (left) and wind-chime ruins (right).

**5. Ice — glacier valley & frost cliffs**
Arena & paths: packed snow (`#DCEEF8`) with dark blue-grey slate paths (`#5B7083`) and ice-blue
chevrons (`#67E8F9`).
Trench & bridges: frozen glacier river with bright ice cracks and iced-over wooden bridges
before pointed, translucent ice mountains.
Landmarks: ice-crystal beacon tower, ice cave spawn, arctic expedition tent (left),
snow-buried frost obelisks (right).

**6. Lightning — storm highland & tesla coils**
Arena & paths: dark storm slate (`#334155`) with copper-strapped palisade fences, coal paths
and electric-blue chevrons (`#38BDF8`) in twilight.
Trench & bridges: crackling cyan energy rift with metal truss bridges and magnetized fulgurite
crystals.
Landmarks: tesla-coil beacon tower, electrified rock cavern spawn, weather-research camp with
lightning rods (left), charged monoliths (right).

**7. Light — celestial marble sanctuary**
Arena & paths: ivory marble and sunny gold grass (`#D6C87A`) with white-gold balustrades,
cream sandstone paths and glowing gold chevrons (`#FACC15`).
Trench & bridges: shimmering gold-turquoise spring river with curved white marble arches before
alabaster terraces.
Landmarks: sun-prism beacon tower, golden temple portal spawn, pilgrim pavilion (left),
white colonnades with floating light crystals (right).

**8. Darkness — shadow rift & void crystals**
Arena & paths: dark violet slate (`#272235`) with wrought-iron spike fences, ash-grey paths
(`#94A3B8`) and neon-violet chevrons (`#C084FC`).
Trench & bridges: deep-violet glowing void rift (`#9333EA`) with dark stone bridges before
jagged obsidian peaks and violet ground fog.
Landmarks: shadow-flame beacon tower, dark abyss cavern spawn, occult lantern camp (left),
broken shadow-rune monoliths (right).

---

## 3. Elemental Monsters

A variant is an **existing enemy type + an element affix**. No duplicated enemy definitions.

```ts
export interface ElementAffix {
  element: Exclude<ElementId, "default">;
  tint: string;
  hpMul: number;
  speedMul: number;
}
```

Matchups come from the shared `ELEMENT_MATRIX` via the enemy's element (target side) — no
per-affix `damageTaken` values.

### Starting values (to be balanced)

| Element | HP | Speed | Matchup (ELEMENT_MATRIX: strong 1.3× / resist 0.7×) |
|---|---|---|---|
| Fire | 1.0 | 1.05 | strong vs Ice · weak vs Water · resists Fire |
| Ice | 1.1 | 0.95 | strong vs Wind · weak vs Fire · resists Ice |
| Water | 1.1 | 1.0 | strong vs Fire · weak vs Lightning · resists Water |
| Earth | 1.4 | 0.8 | strong vs Lightning · weak vs Wind · resists Earth |
| Wind | 0.75 | 1.35 | strong vs Earth · weak vs Ice · resists Wind |
| Lightning | 0.85 | 1.2 | strong vs Water · weak vs Earth · resists Lightning |
| Light | 1.2 | 1.0 | strong vs Darkness · weak vs Darkness · resists Light |
| Darkness | 1.0 | 1.15 | strong vs Light · weak vs Light · resists Darkness |

Cycle: water → fire → ice → wind → earth → lightning → water; light ↔ darkness.
Element resistance affects damage only; frost slow stays unchanged.

### Spawn mixing

- Elemental variants **replace** basic spawns; the enemy count per wave stays the same.
- Share by wave number `w`: `w < 3 ? 0 : min(0.5, 0.2 + 0.05 * (w - 3))`.
- Which spawns convert is decided by `hash(seed, worldId, wave, spawnIndex)`, so the existing
  RNG stream is not consumed.
- The element comes from `WorldDef.themeId`, passed into the sim context. `default` = no variants.
- Bosses stay unchanged in the first version.

### Visuals

Element tint per instance plus one small shared marker (glow or particle) per element, so
variants are readable and draw calls stay low.

---

## 4. Architecture — data-driven, one engine

Sim/combat/waves/tower/NPC/UI code is never duplicated. One engine, 8+ pure config objects,
separated into layout (`MapDef`, gameplay) and `BiomeTheme` (visuals).

### Folder structure

```
src/data/                      # pure TS, no THREE imports
├── types.ts                   # existing types + ElementId, BiomeTheme, WorldDef,
│                              #   BackdropMode, ElementAffix
├── themes.ts                  # THEMES: Record<ElementId, BiomeTheme> — default + 8 elements
├── elements.ts                # element affixes + spawn share
├── maps/
│   └── plain-01.ts            # extracted as-is (PLAIN01 routes/tiles builders untouched)
├── sounds.ts                  # sound manifest and limits (see Docs/Audio.md §8)
├── worlds.ts                  # WORLDS: WorldDef[] (id → mapId + themeId); MAPS derived for compat
├── river.ts                   # unchanged
└── scaling.ts                 # unchanged

src/audio/
└── audio.ts                   # one AudioEngine for all worlds

src/render/                    # theme consumers — one copy of each
├── meshes.ts                  # extend (or split into props.ts if > ~300 new lines)
│                              # PROP_FACTORIES[theme.propKit]
└── ...                        # everything else stays single-copy
```

`themeId` lives on `WorldDef`, not `MapDef` — map geometry and theme can vary independently
(a fire-themed meadow map stays possible).

### Types

```ts
export type ElementId = "default" | "fire" | "water" | "earth" | "wind" | "lightning" | "ice" | "light" | "darkness";

export type BackdropMode = "mountains" | "ocean" | "sky-islands";

export interface BiomeTheme {
  id: ElementId;
  displayName: string;
  accent: string;                    // UI swatch in world-select menu

  // Terrain / paths / liquid
  groundColors: [string, string];    // grid-tile variation
  pathColor: string;
  chevronColor: string;
  chevronEmissive: string;
  liquid: {
    kind: "water" | "lava" | "ice" | "chasm" | "wind" | "energy" | "void";
    color: string;
    emissive: string;
    emissiveIntensity: number;       // > 0 for lava / energy rift / void
    flowSpeed: number;               // 0 = frozen
    roughness: number;               // 0.12 water, 0.35 ice, 0.75 thick lava
  };
  bridgeStyle: "wood" | "stone" | "basalt" | "ice" | "metal" | "marble" | "rope";
  fenceStyle: "wood" | "stone" | "iron" | "marble" | "copper" | "banner";

  // Lighting & atmosphere
  skyHorizon: string;
  skyZenith: string;
  fogColor: string;
  fogDensity: number;
  sunColor: string;
  sunIntensity: number;
  ambientIntensity: number;
  hemiSkyColor: string;
  hemiGroundColor: string;

  // World style
  terrain: { hillScale: number; ridgeSharpness: number };  // 0.4 flat ice/salt, 1.8 jagged volcano
  flora: {
    treeStyle: "mixed" | "charred" | "snowPine" | "crystal" | "deadWillow" | "cypress";
    treeDensity: number;             // 0..1
    grassDensity: number;            // 0 = skip grass/flowers (fire/ice/earth), 1 meadow/wind
    propStyle: "bushes" | "lavaRocks" | "iceSpikes" | "crystals" | "mushrooms" | "ruinPillars";
  };
  backdropMode: BackdropMode;
  propKit: "meadow" | "water" | "fire" | "earth" | "wind" | "ice" | "lightning" | "light" | "dark";
  audio: { music: string; ambience?: string };  // URLs under public/audio/
  ambientParticle?: "none" | "ash" | "snow" | "embers" | "sparks" | "leaves" | "motes" | "void";
}

export interface WorldDef {
  id: string;
  mapId: string;
  themeId: ElementId;
}
```

### MapDef facts (audited)

- Spawn = `waypoints[0]`, beacon = last waypoint. Explicit `spawn?`/`beacon?` overrides are
  **optional** (fallback = waypoints) — keep waypoint-derived until a world actually needs otherwise.
- Route names in code: `short / mid / long` (`ROUTE_ORDER`). The design doc's `medium` does not exist → use `mid`.
- Required fields that must be kept: `displayName`, `tiles`, `startWave`, `scatter`, `river`.
- Free-form/diagonal `riverPath`: current `computeRiverCells` is grid-based, axis-aligned, shape-seed `1337`.
  Sim only cares about orthogonal water tiles → diagonal rivers are a **renderer-only** change; postponed.
  Bridges auto-appear where roads cross the trench (optional `bridges` array later).
- Determinism: seed via `?seed=` (default `"TDG"`); decor can use `hash(seed, worldId, col, row)`
  so new seeds give slightly different decor with zero extra code.

### How the render layer consumes themes (single copy of each file)

| File | Change |
|---|---|
| `game.ts` | `start()` **and** `loadMap()` read theme → `background`, `fog`, `lights` (fixes the stale-lighting bug); `makeLights(cx, cz, theme)` |
| `scene.ts` | `buildScene(map, theme)`: floor palette (`grassColorAt` + `DIRT`/`WET` lerps), path color, fence style, grid-line tint |
| `terrain.ts` | `makeHeightFn` × `hillScale`/`ridgeSharpness`; sky/clouds from theme; `buildGroundDetail` respects `grassDensity`/`propStyle` |
| `river.ts` | `buildRiverAndBridges(map, theme)`: liquid colors/emissive/flowSpeed from `theme.liquid`; `makeBridgeGeometry` style switch; `createWaterMaterial` emissive path for lava/energy/void (foam color = glowing lava crust in fire; ice cracks instead of waves in ice) |
| `mountains.ts` | Peak palette per theme; `backdropMode` switch: `mountains` (existing ring, recolored: basalt, glacier, terracotta, obsidian, alabaster) · `ocean` (water plane + shore islands, no valley) · `sky-islands` (no ground ring; island underside + low-poly clouds + floating rocks) |
| `meshes.ts` / `props.ts` | `PROP_FACTORIES[theme.propKit]`. ~80 % are recolors of existing builders (snow pine, charred tree, gold-leaf, twisted dead willow — same mesh, different vertex colors). Few real new shapes: palm (water), crystal spike (ice/fire/lightning/light/dark), wind turbine (wind), tesla coil (lightning) |
| `enemies.ts` / `batches.ts` | Per-instance element tint and shared element marker |
| `beacon.ts` / `cave.ts` / `ruins.ts` | Polish phase: element skins (flame-bowl beacon, ice cave, tesla-spire beacon, …) — optional, lowest priority |

**Disposal / live switching — already in place:** `loadMap()` traverses the old scene and
disposes all geometry/materials; theme-driven meshes just need to live under `Scene.root`.
The main-menu world dropdown (`hud.tsx` → `store.selectWorld` → `main.tsx onSelectWorld` →
`startRunWithWorld` → `game.loadMap()`) is fully wired; the only gap is that `MAPS` has a
single entry (`plain-01`). `MAPS` (~15 importers) stays exported as a **derived index**.

### Sim layer

The only sim changes are for elemental monsters. Sim still never imports THREE or themes.

| File | Change |
|---|---|
| `context.ts` | Receives the world's element |
| Wave spawning (`systems/`, exact file to be confirmed) | Applies spawn share and affix (HP, speed) |
| `ecs.ts` (to be confirmed) | Stores the enemy's element |
| `systems/attack.ts` / `projectile.ts` | Applies `damageTaken` |

---

## 5. Audit Corrections (design doc vs. codebase reality)

Confirmed in code: `buildScene(map)` builds the world from a `MapDef`; `loadMap()` disposes cleanly;
live world switching is wired; seed determinism; 20×20 plain-01 with river/bridges/beacon/ruins/camp;
towers `cannon, sniper, splash ("Bomber"), frost`; `guardPost, outpost, campfire` + `guardNpc`;
`HitElement {PHYSICAL, BURN, ICE}`; warmth-aura system as precedent for aura mechanics.

Corrections the plan follows:

1. Route names are `short / mid / long` — the doc's `medium` does not exist.
2. No `spawn`/`beacon` fields on `MapDef`; spawn/beacon are waypoint-derived.
3. Real `MapDef` also needs `displayName`, `tiles`, `startWave`, `scatter`, `river` — keep all.
4. `DamageType.CRIT` **does not exist** — crits are the `hitCrit` flag on `SnapshotEnemy`/`SnapshotDeath`.
   Light-world crit chance hooks the existing crit roll, not a new type.
5. **Naming collision:** `HitElement` (damage attribution PHYSICAL/BURN/ICE) ≠ `ElementId` (world theme).
   Keep both in clearly separated namespaces — do **not** merge.
6. `src/render/biomes.ts` (design doc's placement) is superseded — themes live in the **data layer**
   (`src/data/themes.ts`, pure TS, no THREE imports).
7. `src/render/meshes.ts` already exists (902 lines) — **extend** it, don't replace.
8. Diagonal rivers are renderer-only; sim tiles stay orthogonal. Defer.
9. **Bug/gap:** `loadMap()` does not update background/fog/lights (only `start()` does) → stale
   lighting on world switch. **Must be fixed in Phase 2** before themes are meaningful.
10. `makeLights(centerX, centerZ)` has no theme parameter; `SKY_HORIZON`/`SKY_ZENITH` are hard
    constants in `terrain.ts`.
11. `scatterFlora` hardcodes `rock/pine/oak/birch/bush` — needs a theme descriptor passed into the
    data layer (no THREE imports there).
12. **No lantern meshes** on guard posts/outposts (only campfire flames + beacon light). The
    postponed darkness mechanic needs new meshes + light sources.
13. `MAPS` registry has ~15 importers — keep exported as derived index.

---

## 6. Phased Implementation

> **Status (working tree, uncommitted):** Phases 0–3 implemented (Phase 3 delivered by the external
> agent, snapshot/sync wiring completed here). `npm run typecheck` clean, `npm test` 78/78 green.
> **Visual check still pending:** run the game, check default first, then switch through all 9 worlds;
> fire world from wave 3 (elemental variants + gem marker readable).
>
> **Deviations from §4 (types):**
> - `ElementId`/`BiomeTheme` live in `src/data/themes.ts`, `WorldDef`/`WORLDS`/`themeFor()` in
>   `src/data/worlds.ts`; `types.ts` untouched (matches open decision #5: theme on WorldDef only).
>   `ElementAffix`/`BackdropMode` come with Phases 3/4.
> - Implemented `BiomeTheme` is slimmer than the §4 sketch: every field optional, missing fields fall
>   back to the hardcoded meadow values. No `accent`/`displayName` (dropdown labels come from i18n
>   `maps.<id>`); `bridge`/`fence` are colors, not style enums; no `chevron*`, `terrain.*`,
>   `flora.treeStyle`/`propStyle`, `backdropMode`, `propKit`, `ambientParticle`. Those fields are
>   added when their phase needs them — §4 stays the target shape.
> - `SKY_HORIZON`/`SKY_ZENITH` are mutable (`let`) in `terrain.ts`, set via `setTerrainTheme()`.
>   `applyAtmosphere()` and `applyGolden()` read them, so golden hour blends from the *current*
>   theme sky instead of resetting to the default color (gap from the audit).
> - `MAPS` stays in `types.ts` (not derived from worlds); `buildContext()` resolves world id → map id.
> - Flora stays in place (scatter blocks tiles): themes only tint/remove vegetation (`floraTint`,
>   `groundDetail`); theme-aware flora kinds are Phase 4.
>
> **Fixes beyond the plan:** a new seed on the same map now rebuilds the scenery (`sceneKey` in
> `main.tsx`, so trees/rocks match the blocked tiles); `procedural.ts` caches noise textures
> (scene rebuilds no longer leak textures).
>
> **Open items left over from Phases 1–2:**
> - i18n: `maps.*` keys for all 8 worlds added to en + de ✅ (dropdown shows localized names).
> - Leftover `src/render/themes.ts` (unused duplicate of `src/data/themes.ts`) — deleted ✅.
> - Decide whether the uncommitted `pathTelegraph.ts` route-chevron coloring (not part of this plan)
>   stays; it is unrelated to the world themes.
> - Fire monster matrix: **decided** — clean cycle matrix implemented in `ELEMENT_MATRIX`
>   (strong 1.3× / resist 0.7×; every element has one strength + one weakness; Fire resists
>   only Fire). See §3.

### Phase 0 — Baseline
- [x] `npm run typecheck` + `npm test` green — typecheck clean, 74/74 pass (working tree, uncommitted).
- [ ] Confirm `?seed=TDG` run is reproducible — code path verified (seed → `buildContext`), visual check pending.

### Phase 1 — Data foundation
- [x] Types: `ElementId`/`BiomeTheme` in `src/data/themes.ts`, `WorldDef`/`WORLDS` in `src/data/worlds.ts`
      (`types.ts` untouched; `ElementAffix`/`BackdropMode` deferred to Phases 3/4).
- [x] `themes.ts`: `default` theme = exact current hardcoded values (all fields optional, fallbacks are
      the old constants: SKY_HORIZON `0xb9d3e6`, path `0xd6be94`, water `0x0e9ad8`/`0x4cc3f0`/`0xe0f2fe`,
      plank `0x8b5a2b`, …) + 8 element palettes.
- [ ] ~~Extract `maps/plain-01.ts` verbatim~~ — postponed; `MAPS` stays in `types.ts` and keeps working
      (`buildContext` resolves world id → map id).
- [x] `worlds.ts`: 9 worlds, **all on plain-01 geometry** → every theme testable immediately.
- [x] `store.ts`/`hud.tsx`: world dropdown lists `WORLDS`; `selectWorld` validates against `WORLDS`.
      Accent swatches postponed to Phase 5; names via i18n `maps.<id>` (8 keys pending — manual).
- **Accept:** typecheck + tests green ✅; plain-01 pixel-identical ✅ by construction (default theme =
      old fallbacks; visual confirmation pending); menu lists 9 worlds ✅ (localized names in en + de).

### Phase 1b — Audio engine
- [x] `src/audio/audio.ts` and `src/data/sounds.ts` (commit `ed9d5ae`; see `Docs/Audio.md`).
- [x] Wire unlock, visibility and volume settings in `main.tsx`.
- [x] Default UI and game sounds, default music (`audio.setWorldAudio({ music: MUSIC_DEFAULT })`).
- **Accept:** volume and mute work; no noise buildup at x3; missing files cause no errors.
      Per-world music is Phase 4.

### Phase 2 — Theme-aware rendering (Fire first)
- [x] `game.ts`: theme applied in **both** `start()` and `loadMap()` — lights rebuilt via
      `makeLights(cx, cz, theme)`, background/fog via `applyAtmosphere(theme)` (fixes gap #9, incl.
      stale lighting on world switch).
- [x] Thread theme through `buildScene(map, theme)` → floor (`DIRT`/`WET`/grass palette), path color,
      fence tint, sky/clouds (`setTerrainTheme`), flora tint (`floraTint` on instanced meshes).
- [x] `river.ts`: liquid deep/shallow/foam + emissive/glow/flow from theme; bridge tint from theme.
- [x] `terrain.ts`: sky + ground palette from theme; `groundDetail` hides grass tufts/flowers.
      Height profile (`hillScale`/`ridgeSharpness`) **not** implemented — postponed (field not in theme yet).
- [x] `mountains.ts`: peak palette from theme `rock` color (`setMountainTheme`); all 9 use the existing
      mountain ring (`backdropMode` field comes with Phase 4).
- [x] Fire palette defined and wired end to end (lava river, charred flora, dark sky); visual confirmation pending.
- **Accept:** Fire and default switch live ✅ (wired; visual test pending); default identical to before ✅;
      no stale lighting ✅; draw calls not measured yet (<100/frame guardrail).

### Phase 3 — Elemental monsters (Fire first)
- [x] `elements.ts`: affixes and spawn share (§3) — `src/data/elements.ts`: `ELEMENT_AFFIXES` (values per
      §3 table), `variantShare(w)`, `rollAffix` via FNV-1a `hash(seed|worldId|wave|spawnIndex)` so the run
      RNG stream stays untouched.
- [x] Pass the world's element into the sim context — `GameContext.worldId`/`element` (from
      `WORLDS[mapId].themeId`); `buildContext` accepts a world id.
- [x] Mix variants into wave spawns; apply HP, speed and `damageTaken` — `waveSpawner.ts` rolls per stable
      spawn index; bosses and defs with their own element never convert. Matchups flow through the existing
      `Enemy.element` → `ELEMENT_MATRIX` path (no new damage code, per §3 "no per-affix damageTaken").
- [x] Tint and marker in `enemies.ts`/`batches.ts` — `EnemyFleet`: one shared instanced gem mesh above each
      variant + affix tint multiplied over the status tint; `entitySync` forwards `SnapshotEnemy.element`
      (`types.ts` field, `snapshot.ts` build, 10th `upsert` arg). `batches.ts` untouched — the marker lives
      in `enemies.ts`.
- [x] Headless tests: share per wave, same seed = same result, default world has no variants
      (`src/sim/elements.test.ts`, 3 tests); resistances apply end-to-end (fire world wave 3, seed 12:
      7/17 spawns convert; water 1.3× / fire 0.7× through the real spawn path + snapshot forwarding,
      in `sim.test.ts`).
- **Accept:** Fire spawns readable variants; default run is identical to the Phase 0 baseline.
      — wiring + headless ✅; in-game visual check pending (fire world from wave 3).

### Phase 4 — Remaining worlds, prop kits & backdrops
- [ ] Tune the other 7 themes and affixes.
- [ ] `PROP_FACTORIES` per `propKit` (recolors first: snowPine/charred/crystal/gold-leaf/deadWillow).
- [ ] `scatterFlora(map, seed, floraDescriptor)`: theme-aware kinds/densities.
- [ ] `backdropMode: "ocean"` (water) and `"sky-islands"` (wind) variants.
- [x] `setWorldAudio()` wiring: `BiomeTheme.audio?` field (`{ music, ambience? }`);
      `startRunWithWorld()` in `main.tsx` applies `themeFor(worldId).audio ?? { music: MUSIC_DEFAULT }`
      on **every** world switch (menu select, Start Game, restart, seed apply) and at boot;
      `AudioEngine.switchMusic()` skips an unchanged URL, so two worlds sharing a track
      (different ambience) keep the music running instead of restarting it.
- [ ] `theme.audio` per world: music/ambience files under `public/audio/` + theme entries
      (worlds without audio keep the default track until then).
- [ ] Element layer on the death sound of elemental monsters.
- [ ] Ambient particles: ash (fire), snow (ice), embers, sparks (lightning), motes (light), void (dark).
- **Accept:** all 9 worlds switchable and playable; water = archipelago look, wind = floating
      islands; fire/ice read instantly.

### Phase 5 — Polish
- [ ] Element skins for beacon/cave/ruins.
- [ ] UI accent swatches, world-select thumbnails, balance pass on affixes and spawn share.
- [ ] Audio mix pass on a phone.

---

## 7. Postponed

Not part of this iteration.

**Custom layouts**
- `maps/<element>-01.ts` with own spawn/beacon/route corners and `startWave`; optional
  `landmarks` array and free-form `riverPath`; route/blocker test per new map.

**World mechanics** (see the table in §2), gated by the world's element, following the
`warmth.ts` pattern.

**Element reactions** (work on all maps)
- **Frost + Bomber:** *Shatter* — breaks off armor (bonus damage).
- **Frost + Fire/Lava:** *Steam cloud* — short-lived fog that slows all enemies in radius.
- **Lightning + Water:** *Electrified river segment* — electrifies the entire segment
  including the bridge.

---

## 8. Risks & Guardrails

1. **Determinism:** plain-01 behavior stays byte-identical (tests + `?seed=TDG`). Sim changes only
   act when the world's element is not `default`.
2. **Naming:** `ElementId` (world theme) vs `HitElement` (damage attribution) — keep separate, document both.
3. **Data purity:** `themes.ts`/`types.ts`/`elements.ts` stay THREE-free (plain numbers/strings).
4. **MAPS compat:** keep `MAPS` exported (derived) — ~15 importers.
5. **loadMap lighting gap (#9)** must be fixed in Phase 2.
6. **Perf:** instancing/merging as today; <100 draw-call budget; `ocean`/`sky-islands` backdrops
   must not add unbounded meshes.
7. **Balance:** higher HP and resistances make element worlds harder. Check that each world
   stays winnable with every tower mix.
8. **River scope creep:** `computeRiverCells` stays grid-based.
9. **Audio:** only the current world's music and ambience are loaded. No audio calls in `src/sim/`.

---

## 9. Open Decisions

| # | Question | Recommendation |
|---|---|---|
| 1 | Elemental monsters: look and stats only, or also special abilities? | Look and stats first |
| 2 | Bosses with element affixes? | Not in the first version |
| 3 | Explicit `spawn`/`beacon` on MapDef? | Keep waypoint-derived |
| 4 | New `render/props.ts` vs extend `meshes.ts`? | Extend if < ~300 new lines, else split |

---

## 10. Definition of Done

- 9 worlds selectable live in the main menu, each visually distinct, zero duplicated engine code.
- All 8 element worlds mix elemental variants into the basic spawn pool.
- `npm run typecheck` + `npm test` green at every phase boundary.
- Default world pixel-identical and behaving as before.
- Elemental spawning and resistances covered by headless sim tests.
- Each world has its own music and ambience, or falls back to the default.