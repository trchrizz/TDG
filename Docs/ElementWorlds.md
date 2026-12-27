# Element Worlds — Unified Design & Implementation Plan

Consolidated from `Docs/Map und Element Design.md` (design) and `Docs/ElementWorldsPlan.md`
(implementation plan, audited against the codebase Dec 2025). Where the design doc and the
codebase disagreed, the **audited plan wins** (see §5 "Corrections"). Verification: `npm run typecheck`, `npm test`.

---

## 1. Goal & Core Rule

9 visually distinct worlds — **default meadow + 8 elements** (water, fire, earth, wind, ice,
lightning, light, darkness) — on **one engine with zero code duplication**: pure data configs
(`BiomeTheme` + `MapDef`) instead of 8 copied scenes.

**Core rule:** never duplicate sim/render code per world. One bug fix must fix all worlds.
Every tower, NPC and enemy works everywhere — but each world rewards different positioning and combos.

---

## 2. World Design

All worlds keep the base map's 20×20 grid structure, central trench with two bridges, beacon
tower, and the two edge landmarks (camp left, ruins right) — translating terrain palette,
liquid shader, path chevrons and ambient props consistently per element.

### Per-world overview

| Element | Visual world | Gameplay mechanic (interacts with towers, NPCs, river) |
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

## 3. Element Reactions (work on all maps)

- **Frost + Bomber (ice + explosion):** *Shatter* — breaks off armor (bonus damage).
- **Frost + Fire/Lava:** *Steam cloud* — short-lived fog that slows all enemies in radius.
- **Lightning + Water (river proximity):** *Electrified river segment* — electrifies the entire
  river segment including the bridge.

---

## 4. Architecture — data-driven, one engine

Sim/combat/waves/tower/NPC/UI code is never duplicated. One engine, 8+ pure config objects,
separated into layout (`MapDef`, gameplay) and `BiomeTheme` (visuals).

### Folder structure

```
src/data/                      # pure TS, no THREE imports
├── types.ts                   # existing types + ElementId, BiomeTheme, WorldDef, BackdropMode
│                              #   MapDef += element?: ElementId (theme key); optional spawn?/beacon?
├── themes.ts                  # THEMES: Record<ElementId, BiomeTheme> — default + 8 elements
├── maps/
│   ├── plain-01.ts            # extracted as-is (PLAIN01 routes/tiles builders untouched)
│   └── <element>-01.ts        # Phase 4: own spawn/beacon/routes/layouts
├── worlds.ts                  # WORLDS: WorldDef[] (id → mapId + themeId); MAPS derived for compat
├── river.ts                   # unchanged in phases 1–4 (free-form riverPath later)
└── scaling.ts                 # unchanged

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
  ambientParticle?: "none" | "ash" | "snow" | "embers" | "sparks" | "leaves" | "motes" | "void";
}

export interface WorldDef {
  id: string;
  mapId: string;
  themeId: string;
}
```

### MapDef facts (audited)

- Spawn = `waypoints[0]`, beacon = last waypoint. Explicit `spawn?`/`beacon?` overrides are
  **optional** (fallback = waypoints) — keep waypoint-derived until a world actually needs otherwise.
- Route names in code: `short / mid / long` (`ROUTE_ORDER`). The design doc's `medium` does not exist → use `mid`.
- Required fields that must be kept: `displayName`, `tiles`, `startWave`, `scatter`, `river`.
- Free-form/diagonal `riverPath`: current `computeRiverCells` is grid-based, axis-aligned, shape-seed `1337`.
  Sim only cares about orthogonal water tiles → diagonal rivers are a **renderer-only** change; defer to Phase 4+.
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
| `beacon.ts` / `cave.ts` / `ruins.ts` | Phase 3+: element skins (flame-bowl beacon, ice cave, tesla-spire beacon, …) — optional, lowest priority |

**Disposal / live switching — already in place:** `loadMap()` traverses the old scene and
disposes all geometry/materials; theme-driven meshes just need to live under `Scene.root`.
The main-menu world dropdown (`hud.tsx` → `store.selectWorld` → `main.tsx onSelectWorld` →
`startRunWithWorld` → `game.loadMap()`) is fully wired; the only gap is that `MAPS` has a
single entry (`plain-01`). `MAPS` (~15 importers) stays exported as a **derived index**.

### Sim layer

- **Phases 1–3: zero changes.** Sim never imports THREE or themes.
- **Phase 4:** per-element modifier systems in `src/sim/systems/<element>.ts`, gated by
  `ctx.map.element`, following the `warmth.ts` pattern (pure, headless-testable).
- **Phase 5:** element reactions as small systems/hooks in `attack.ts`/`projectile.ts`,
  reusing `HitElement` attribution + `status` stacking.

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
    darkness-world lantern mechanic needs new meshes + light sources (Phase 5).
13. `MAPS` registry has ~15 importers — keep exported as derived index.

---

## 6. Phased Implementation

### Phase 0 — Baseline (½ day)
- [ ] `npm run typecheck` + `npm test` green; note results.
- [ ] Confirm `?seed=TDG` run is reproducible (visual + test seed).

### Phase 1 — Data foundation (1 day)
- [ ] `types.ts`: add `ElementId`, `BiomeTheme`, `WorldDef`, `BackdropMode`; `MapDef += element?`.
- [ ] `themes.ts`: `default` theme = exact current hardcoded values (SKY_HORIZON `0xb9d3e6`,
      path `0xd6be94`, water `0x0e9ad8`/`0x4cc3f0`/`0xe0f2fe`, plank `0x8b5a2b`, …) + 8 element
      palettes (hex values from §2 above).
- [ ] Extract `maps/plain-01.ts` verbatim; `MAPS` stays exported (derived).
- [ ] `worlds.ts`: 9 worlds, initially **all on plain-01 geometry** → every theme testable immediately.
- [ ] `store.ts`/`hud.tsx`: world dropdown lists `WORLDS` (displayName + accent swatch).
- **Accept:** typecheck + tests green; plain-01 renders pixel-identical; menu lists 9 worlds.

### Phase 2 — Theme-aware rendering (2–3 days)
- [ ] `game.ts`: apply bg/fog/lights from theme in **both** `start()` and `loadMap()` (fixes gap #9).
- [ ] Thread theme through `buildScene` → `buildFloor`, `buildPathDecor`, `buildFence`, `buildSky`, `buildClouds`.
- [ ] `river.ts`: liquid + bridge style from theme.
- [ ] `terrain.ts`: height profile + ground detail from theme (default = unchanged output).
- [ ] `mountains.ts`: peak palette from theme (`backdropMode: "mountains"` for all 9 for now).
- **Accept:** all 9 worlds switchable live; default identical to before; no stale lighting;
      draw calls stay under <100/frame.

### Phase 3 — Prop kits & special backdrops (2 days)
- [ ] `PROP_FACTORIES` per `propKit` (recolors first: snowPine/charred/crystal/gold-leaf/deadWillow).
- [ ] `scatterFlora(map, seed, floraDescriptor)`: theme-aware kinds/densities.
- [ ] `backdropMode: "ocean"` (water) and `"sky-islands"` (wind) variants.
- [ ] Ambient particles: ash (fire), snow (ice), embers, sparks (lightning), motes (light), void (dark).
- **Accept:** water = archipelago look, wind = floating islands; fire/ice read instantly.

### Phase 4 — Custom layouts (~1 day each)
- [ ] `maps/<element>-01.ts`: own spawn/beacon/route corners (axis-aligned as today), own `startWave`.
- [ ] Optional: explicit `spawn`/`beacon` fields (fallback waypoints); `landmarks` array for camp/ruins.
- [ ] Optional sub-project: free-form `riverPath` (renderer-only diagonal mesh; sim tiles orthogonal).
- [ ] Extend test pattern: route/blocker sanity test per new map (`buildContext` + walk routes).
- **Accept:** each world playable with its own layout; all tests green.

### Phase 5 — World mechanics & element reactions (sim; reactions first)
- [ ] **Reactions:** Shatter, Steam cloud, Electrified river segment (see §3).
- [ ] **Water:** tide — flooded segments slow enemies, guardNpcs can't block.
- [ ] **Wind:** rotating direction; tailwind/headwind effects on sniper, cannon, projectiles, light enemies.
- [ ] **Fire:** overheating; bomber-on-lava eruptions.
- [ ] **Ice:** slide physics; frozen shortcuts until bomber breaks ice.
- [ ] **Earth:** destructible rocks open high-ground spots; occasional collapse.
- [ ] **Lightning:** charge/chain induction between nearby metal towers & armored NPCs.
- [ ] **Light:** wandering sunbeam cones; crit bonus via existing crit roll; NPC regen; shadow speed buff.
- [ ] **Darkness:** range limited outside light; shrine + **new** guard-post/outpost lantern meshes.
- **Accept:** each mechanic headless-testable (`node --test`), gated by `map.element`;
      default map has **no** modifiers.

### Phase 6 — Polish
- [ ] Element skins for beacon/cave/ruins.
- [ ] UI accent swatches, world-select thumbnails, balance pass on modifiers.

---

## 7. Risks & Guardrails

1. **Determinism:** plain-01 behavior stays byte-identical (tests + `?seed=TDG`). Themes are
   render-only until Phase 5; sim changes strictly gated by `map.element`.
2. **Naming:** `ElementId` (world theme) vs `HitElement` (damage attribution) — keep separate, document both.
3. **Data purity:** `themes.ts`/`types.ts` stay THREE-free (plain numbers/strings).
4. **MAPS compat:** keep `MAPS` exported (derived) — ~15 importers.
5. **loadMap lighting gap (#9)** must be fixed before Phase 2.
6. **Perf:** instancing/merging as today; <100 draw-call budget; `ocean`/`sky-islands` backdrops
   must not add unbounded meshes.
7. **River scope creep:** `computeRiverCells` stays grid-based through Phase 4.

---

## 8. Open Decisions

| # | Question | Recommendation |
|---|---|---|
| 1 | Explicit `spawn`/`beacon` on MapDef now, or waypoint-derived? | Waypoint-derived until a world needs otherwise |
| 2 | Free-form/diagonal `riverPath` in scope? | Defer — renderer-only payoff, sim stays orthogonal |
| 3 | All 8 mechanics + 3 reactions, or reactions first? | Reactions first (cross-map value, small systems), then per-world Phase-5 order |
| 4 | New `render/props.ts` vs extend `meshes.ts`? | Extend if < ~300 new lines, else split |
| 5 | Theme key on `MapDef.element` or `WorldDef.themeId`? | `themeId` on `WorldDef` only — geometry and theme vary independently |

---

## 9. Definition of Done

- 9 worlds selectable live in the main menu, each visually distinct, zero duplicated engine code.
- `npm run typecheck` + `npm test` green at every phase boundary.
- Default world pixel-identical to pre-refactor state.
- Per-world mechanics (Phase 5) each covered by a headless sim test.