# Element Worlds — Implementation Plan

Source: `Docs/Map und Element Design.md` · Audited & refined against the codebase (Dec 2025 state).
Verification commands: `npm run typecheck`, `npm test`.

---

## 1. Goal

9 visually distinct worlds — **default meadow + 8 elements** (water, fire, earth, wind, ice,
lightning, light, darkness) — running on **one engine with zero code duplication**:
pure data configs (`BiomeTheme` + `MapDef`) instead of 8 copied scenes.
Later phases add per-world gameplay modifiers and cross-map element reactions.

**Core rule (from the design doc, kept):** never duplicate sim/render code per world.
One bug fix must fix all worlds.

---

## 2. Codebase Audit — doc claims vs. reality

### ✅ Confirmed (already in place)

| Doc claim | Reality |
|---|---|
| `buildScene(map)` builds the whole 3D world from a `MapDef` | `src/render/scene.ts:571` (called from `game.ts` — doc says "in game.ts", minor) |
| `loadMap()` disposes the old scene cleanly on map switch | `game.ts:153` — traverse + `geometry/material.dispose()`; **this already satisfies the doc's `envGroup` requirement** |
| Live world switching via main menu | **Already fully wired:** `hud.tsx` "Select World" dropdown → `store.selectWorld` → `main.tsx onSelectWorld` → `startRunWithWorld` → `game.loadMap()` when the map id changes. Only gap: `MAPS` has a single entry (`plain-01`) |
| Seed-driven determinism (`?seed=`) | `main.tsx` parses `?seed=`/hash, default `"TDG"`; `buildContext` (sim/context.ts) bakes river + flora scatter per run |
| 20×20 grid, central trench w/ two bridges, beacon tower, camp-left/ruins-right landmarks | `plain-01` is 20×20; river baked via `computeRiverCells` (data/river.ts) + auto-bridges; shrine/beacon in scene.ts; `ruins.ts` `ruinSites()` + campfires, right ruin rotated in `scene.ts rotateRightRuin()` |
| Towers `cannon, sniper, bomber, frost` | `TOWER_DEFS`: `cannon`, `sniper`, `splash` (displayName **"Bomber"**), `frost` — all exist |
| Buildings `guardPost, outpost, campfire` + `guardNpc` | `BUILDING_DEFS` / `NPC_DEFS` exist; warmth-aura system (`sim/systems/warmth.ts`) is the **existing precedent** for aura-based mechanics |
| Element attribution on hits (`HitElement.BURN`) | `HitElement {PHYSICAL, BURN, ICE}` exists (data/types.ts, used in `sim/systems/attack.ts`) |
| Tests / checks | `npm test` (node --test, headless `sim.test.ts`, all via `buildContext("plain-01")`), `npm run typecheck` |

### ❌ Corrections & mismatches (plan follows the corrected version)

1. **Route names:** codebase uses `short / mid / long` (`ROUTE_ORDER`). The doc's `medium` does not exist → keep `mid`.
2. **No `spawn`/`beacon` fields on `MapDef`:** spawn = `waypoints[0]`, beacon = last waypoint.
   `computeRiverCells`, beacon, ruins and cave all read `waypoints`.
   → Add **optional** `spawn?`/`beacon?` overrides with waypoint fallback, or keep waypoint-derived (decision below).
3. **Doc's proposed `MapDef` drops required fields:** real `MapDef` also needs
   `displayName`, `tiles`, `startWave`, `scatter`, `river`. Keep all of them.
4. **`DamageType.CRIT` does not exist.** Crits are the `hitCrit` flag on `SnapshotEnemy`/`SnapshotDeath`.
   Light-world "crit chance in sunbeams" must hook the existing crit roll, not a new type.
5. **Naming collision:** `HitElement` (damage attribution: PHYSICAL/BURN/ICE) ≠ doc's `ElementId` (world theme).
   Keep both, clearly separated namespaces — do **not** merge.
6. **`src/render/biomes.ts` (doc part 2) is superseded** by the doc's own rework section:
   themes live in the **data layer** (`src/data/themes.ts`, pure TS, no THREE imports).
7. **`src/render/meshes.ts` already exists** (902 lines: tower/enemy/building/NPC mesh recipes).
   The doc treats it as a new prop-factory file → **extend** it (or add `render/props.ts`) instead of replacing.
8. **Free-form/diagonal `riverPath`:** current `computeRiverCells` is grid-based, axis-aligned,
   fixed shape-seed `1337`, bounded to the center column band; bridges auto-detected where roads cross.
   Sim only cares about orthogonal water tiles → diagonal rivers are a **renderer-only** change. Defer (Phase 4+).
9. **Bug/gap found:** `loadMap()` does **not** update `background`, `fog` or `lights` — these are only set
   in `start()` (`this.bg = SKY_HORIZON`, `makeFog`, `makeLights`). World switching would leave stale
   lighting. **Must be fixed in Phase 2** before themes are meaningful.
10. `makeLights(centerX, centerZ)` has no theme parameter; `SKY_HORIZON`/`SKY_ZENITH` are hard constants in `terrain.ts`.
11. `scatterFlora` hardcodes kinds `rock/pine/oak/birch/bush`. Theme-aware `treeStyle`/`grassDensity`/`propStyle`
    needs a small **theme descriptor passed into the data layer** (no THREE imports there).
12. **No lantern meshes** on guard posts/outposts (only campfire flames + beacon light exist).
    The darkness-world "lantern radius" mechanic needs new meshes + light sources (Phase 5).
13. `MAPS` registry is imported by ~15 files (game, store, context, tests, render…).
    Keep `MAPS` exported as a **derived index** so no consumer breaks.

---

## 3. Refined Architecture

### Data layer (pure TS — no THREE imports)

```
src/data/
├── types.ts        # + ElementId, BiomeTheme, WorldDef, BackdropMode
│                   #   MapDef += element?: ElementId  (theme key)
│                   #   MapDef += spawn?/beacon? overrides (optional, fallback = waypoints)
├── themes.ts       # THEMES: Record<ElementId, BiomeTheme> — default + 8 elements
├── maps/
│   ├── plain-01.ts # extracted as-is (PLAIN01 routes/tiles builders stay untouched)
│   └── <element>-01.ts  # Phase 4: custom layouts
├── worlds.ts       # WORLDS: WorldDef[] (id → mapId + themeId); MAPS derived for compat
├── river.ts        # unchanged in phases 1–4 (free-form riverPath = later)
└── scaling.ts      # unchanged
```

`BiomeTheme` (final shape, merged from both doc sections, data-only):

```ts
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
    roughness: number;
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
  terrain: { hillScale: number; ridgeSharpness: number };
  flora: {
    treeStyle: "mixed" | "charred" | "snowPine" | "crystal" | "deadWillow" | "cypress";
    treeDensity: number;             // 0..1
    grassDensity: number;            // 0 = skip grass/flowers (fire/ice/earth)
    propStyle: "bushes" | "lavaRocks" | "iceSpikes" | "crystals" | "mushrooms" | "ruinPillars";
  };
  backdropMode: BackdropMode;
  propKit: "meadow" | "water" | "fire" | "earth" | "wind" | "ice" | "lightning" | "light" | "dark";
  ambientParticle?: "none" | "ash" | "snow" | "embers" | "sparks" | "leaves" | "motes" | "void";
}
```

### Render layer (theme consumers — single copy of each)

| File | Change |
|---|---|
| `game.ts` | `start()` **and** `loadMap()` read `BIOME theme` → background/fog/lights (fixes gap #9). `makeLights(cx, cz, theme)` |
| `scene.ts` | `buildScene(map, theme)`: floor palette (`grassColorAt` + `DIRT`/`WET` lerps), path color (already a param), fence style, grid-line tint |
| `terrain.ts` | `makeHeightFn` × `terrain.hillScale/ridgeSharpness`; sky/clouds from theme; `buildGroundDetail` respects `grassDensity`/`propStyle` |
| `river.ts` | `buildRiverAndBridges(map, theme)`: liquid colors/emissive/flowSpeed from `theme.liquid`; `makeBridgeGeometry` style switch; `createWaterMaterial` emissive path for lava/energy/void |
| `mountains.ts` | Peak palette per theme; `backdropMode` switch: `mountains` (existing ring) · `ocean` (water plane + shore islands) · `sky-islands` (island underside + clouds, no ground ring) |
| `meshes.ts` (extend) or new `props.ts` | `PROP_FACTORIES[theme.propKit]` — 80 % are recolors of existing builders (snow pine, charred tree, gold-leaf…), few real new shapes (palm, crystal spike, wind turbine, tesla coil) |
| `beacon.ts` / `cave.ts` / `ruins.ts` | Phase 3+: element skins (flame bowl beacon, ice cave, etc.) — optional, lowest priority |

`envGroup` + dispose: **already done** — `Scene.root` group + `loadMap()` traverse-dispose.
No new disposal machinery needed; just make sure theme-driven meshes are added under `Scene.root`.

### Sim layer

- **Phases 1–3: zero changes.** Sim never imports THREE or themes.
- **Phase 4:** per-element modifier systems in `src/sim/systems/<element>.ts`,
  gated by `ctx.map.element`, following the `warmth.ts` pattern (pure, headless-testable).
- **Phase 5:** element reactions (shatter / steam / electrify) as small systems or hooks in
  `attack.ts`/`projectile.ts`, reusing `HitElement` attribution + `status` stacking.

---

## 4. Phased Implementation

### Phase 0 — Baseline (½ day)
- [ ] `npm run typecheck` + `npm test` green; note results.
- [ ] Confirm `?seed=TDG` run is reproducible (visual + test seed).

### Phase 1 — Data foundation (1 day)
- [ ] `types.ts`: add `ElementId`, `BiomeTheme`, `WorldDef`, `BackdropMode`; `MapDef += element?`.
- [ ] `themes.ts`: `default` theme = **exact current hardcoded values** (SKY_HORIZON `0xb9d3e6`,
      path `0xd6be94`, water `0x0e9ad8`/`0x4cc3f0`/`0xe0f2fe`, plank `0x8b5a2b`, …) + 8 element palettes
      (use the hex values from the design doc's world descriptions).
- [ ] Extract `maps/plain-01.ts` (move PLAIN01 constants + builders verbatim); `MAPS` stays exported (derived).
- [ ] `worlds.ts`: 9 worlds, initially **all on plain-01 geometry** → every theme testable immediately.
- [ ] `store.ts`/`hud.tsx`: world dropdown lists `WORLDS` (displayName + accent swatch); `selectedWorldId` stays valid.
- **Accept:** typecheck + tests green; plain-01 renders **pixel-identical**; menu lists 9 worlds.

### Phase 2 — Theme-aware rendering, the visible breakthrough (2–3 days)
- [ ] `game.ts`: apply bg/fog/lights from theme in **both** `start()` and `loadMap()` (fixes stale-lighting gap).
- [ ] Thread theme through `buildScene` → `buildFloor`, `buildPathDecor`, `buildFence`, `buildSky`, `buildClouds`.
- [ ] `river.ts`: liquid + bridge style from theme.
- [ ] `terrain.ts`: height profile + ground detail from theme (default = unchanged output).
- [ ] `mountains.ts`: peak palette from theme (`backdropMode: "mountains"` for all 9 for now).
- **Accept:** switch all 9 worlds live in the menu; default identical to before; no stale lighting;
      draw calls stay under the Planv2 guardrail (<100/frame).

### Phase 3 — Prop kits & special backdrops (2 days)
- [ ] `PROP_FACTORIES` per `propKit` (recolors first: snowPine/charred/crystal/gold-leaf/deadWillow).
- [ ] `scatterFlora(map, seed, floraDescriptor)`: theme-aware kinds/densities (data-layer descriptor, no THREE).
- [ ] `backdropMode: "ocean"` (water world) and `"sky-islands"` (wind world) variants.
- [ ] Ambient particles: ash (fire), snow (ice), embers, sparks (lightning), motes (light), void (dark).
- **Accept:** water = archipelago look, wind = floating islands; fire/ice read instantly at a glance.

### Phase 4 — Custom layouts (per world, ~1 day each)
- [ ] `maps/<element>-01.ts`: own spawn/beacon/route corners (axis-aligned as today), own `startWave`.
- [ ] Optional: explicit `spawn`/`beacon` fields (fallback waypoints); `landmarks` array for camp/ruins placement.
- [ ] Optional sub-project: free-form `riverPath` (renderer-only diagonal mesh; sim tiles stay orthogonal).
- [ ] Extend `sim.test.ts` pattern: route/blocker sanity test per new map (`buildContext` + walk routes).
- **Accept:** each world playable with its own layout; all tests green.

### Phase 5 — World mechanics & element reactions (sim, 1–2 days each)
Order suggestion (cross-map reactions first, then per-world):
- [ ] **Reactions:** frost+bomber → *Shatter* (armor bonus dmg); frost+fire/lava → *Steam cloud* (slow mist);
      lightning+water-adjacency → *Electrified river segment* (incl. bridge).
- [ ] **Water:** tide — water level oscillates per wave; flooded road segments slow enemies, guardNpcs can't block there.
- [ ] **Wind:** direction rotates per wave; tailwind +40 % range/rate for sniper+cannon, headwind slows projectiles / pushes light enemies.
- [ ] **Fire:** overheating — towers near lava gain BURN-element bonus dmg but overheat on sustained fire; bomber on lava bridges triggers eruptions.
- [ ] **Ice:** slide physics (explosions knock enemies back further); frozen river shortcuts until bomber breaks ice.
- [ ] **Earth:** destructible crystal rocks open new high-ground build spots; occasional collapse blocks path briefly.
- [ ] **Lightning:** chain induction — metal towers/armored NPCs charge on shots; nearby towers arc chain lightning.
- [ ] **Light:** wandering sunbeam cones — towers in light get crit-chance bonus (hook existing crit roll), NPCs regen; enemies faster in shadow.
- [ ] **Darkness:** range limited outside light sources; shrine + **new** guard-post/outpost lantern meshes light areas (gap #12).
- **Accept:** each mechanic headless-testable (`node --test`), gated by `map.element`, default map has **no** modifiers.

### Phase 6 — Polish
- [ ] Element skins for beacon/cave/ruins (flame-bowl tower, ice cave, tesla-spire beacon, …).
- [ ] UI accent swatches, world-select thumbnails, balance pass on modifiers.

---

## 5. Risks & Guardrails

1. **Determinism:** plain-01 behavior must stay byte-identical (tests + `?seed=TDG` reproducibility).
   Themes are render-only until Phase 5; sim changes are strictly gated by `map.element`.
2. **Naming:** `ElementId` (world theme) vs `HitElement` (damage attribution) — keep separate, document both.
3. **Data purity:** `themes.ts`/`types.ts` stay THREE-free (plain numbers/strings), like the rest of `data/`.
4. **MAPS compat:** keep `MAPS` exported (derived from worlds) — ~15 importers.
5. **loadMap lighting gap (#9)** must be fixed **before** Phase 2, else world switches look broken.
6. **Perf:** new prop variants via instancing/merging as today; watch the <100 draw-call budget;
   `ocean`/`sky-islands` backdrops must not add unbounded meshes.
7. **River scope creep:** keep `computeRiverCells` grid-based through Phase 4; free-form rivers are opt-in later.

---

## 6. Open Decisions

| # | Question | Recommendation |
|---|---|---|
| 1 | Explicit `spawn`/`beacon` on MapDef now, or keep waypoint-derived? | Keep waypoint-derived until a world actually needs otherwise (less churn) |
| 2 | Free-form/diagonal `riverPath` in scope? | Defer — renderer-only payoff, sim stays orthogonal |
| 3 | All 8 world mechanics + 3 reactions, or reactions first? | Reactions first (cross-map value, small systems), then per-world in Phase-5 order |
| 4 | New `render/props.ts` vs extend `meshes.ts`? | Extend `meshes.ts` if < ~300 new lines, else split |
| 5 | Theme keys on `MapDef.element` or separate `themeId` on WorldDef only? | `themeId` on WorldDef only — map geometry and theme can then vary independently (a fire-themed meadow map stays possible) |

---

## 7. Definition of Done (whole project)

- 9 worlds selectable live in the main menu, each visually distinct, zero duplicated engine code.
- `npm run typecheck` + `npm test` green at every phase boundary.
- Default world pixel-identical to pre-refactor state.
- Per-world mechanics (Phase 5) each covered by a headless sim test.