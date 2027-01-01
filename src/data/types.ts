// Data-driven content schemas.
//
// Everything the game renders or simulates is described by these composable
// descriptors. Adding a new tower or enemy means writing a new descriptor —
// never touching core sim or render code.

// Canonical tower target-acquisition modes. Owned by data/ so sim and ui can
// both import it without importing from each other.
export type TargetingMode = "first" | "strongest" | "closest" | "last";

export type PayloadKind = "projectile" | "beam" | "aoe";

// Shared primitive: 0..1 RGB triple. Used by every content-def color field
// (TowerDef / EnemyDef / BuildingDef / NpcDef) — one alias instead of four
// repeated tuples (beforeScaling Step 8).
export type RGB = [number, number, number];

// --- Damage elements & status kinds (beforeScaling step 1) -----------------
// Element is the DAMAGE namespace (what a hit / DoT is made of); StatusKind is
// the EFFECT namespace (what a status applies). They are deliberately kept
// separate. HitElement below stays a compact numeric render attribution, and
// Docs/ElementWorldsPlan.md's world-theme ElementId is a THIRD, separate
// namespace — world theme ≠ damage element.
//
// Design rules (beforeScaling.md §1; matchup values updated for ElementWorlds):
// - Clean cycle: strong against = 1.3× (+30 %), resist = 0.7× (−30 %). The old
//   0.77 asymmetry is retired — every element has exactly one strength and one
//   weakness, and resists its own element (Fire resists only Fire, etc.).
// - Cycle: water → fire → ice → wind → earth → lightning → water
//   (douses / melts / freezes / erodes / grounds / conducts); light and
//   darkness oppose each other mutually.
// - "physical" stays 1.0 against everything (no weaknesses, no resists) until
//   armor exists, so Cannon/Sniper remain reliable fallback towers.
// - No 0 / 0.5 hard-blocks on normal enemies; 0.7 keeps a matched tower useful.
// - The matrix multiplies BOTH direct hits and elemental DoT ticks (burn /
//   frostbite) — see the note by FROST_RULES so tick loops don't diverge.
// - Missing pairs default to 1.0 neutral.

export type Element =
  | "physical"
  | "fire"
  | "ice"
  | "water"
  | "earth"
  | "wind"
  | "lightning"
  | "light"
  | "darkness";

export type StatusKind = "slow" | "burn" | "frostbite" | "freeze";

// Matchup matrix: attack element (outer key) × defense element (inner key).
// Strong against = 1.3, resist (own element) = 0.7, missing pairs = 1.0.
// water → fire → ice → wind → earth → lightning → water; light ↔ darkness.
export const ELEMENT_MATRIX: Partial<
  Record<Element, Partial<Record<Element, number>>>
> = Object.freeze({
  fire: { ice: 1.3, fire: 0.7 },
  ice: { wind: 1.3, ice: 0.7 },
  wind: { earth: 1.3, wind: 0.7 },
  earth: { lightning: 1.3, earth: 0.7 },
  lightning: { water: 1.3, lightning: 0.7 },
  water: { fire: 1.3, water: 0.7 },
  light: { darkness: 1.3, light: 0.7 },
  darkness: { light: 1.3, darkness: 0.7 },
});

// Safe helper — never returns undefined/NaN on missing entries.
export function elementMultiplier(atk: Element, def: Element): number {
  return ELEMENT_MATRIX[atk]?.[def] ?? 1;
}

export interface Payload {
  type: PayloadKind;
  damage: number;
  // Damage element of this payload (default "physical"; frost = "ice").
  // Drives the ELEMENT_MATRIX matchup against the target's element; burn /
  // frostbite DoT ticks scale with the same matrix (design rules above).
  element?: Element;
  // Shared / splash radius depending on payload type.
  radius?: number;
  // Projectile flight speed (world units / second). Only for `projectile`.
  speed?: number;
  // Canonical status channels (StatusNormalizationPlan.md Phase 6 cutover):
  // `slow` (non-DoT movement penalty) + `dots` (keyed DoT map) are the ONLY
  // declarations — the legacy `status` union and the `frostbite` sibling are
  // gone. `damagePerSecond` stays RAW (the resistance mode is per kind via
  // DOT_RULES.resistAt); `meterSpeedTiers` (frostbite only, index = tier 0..2)
  // scales BOTH the passive meterPerSecond and the hit-based meterPerHit.
  slow?: { factor: number; duration: number };
  dots?: Partial<Record<DotKind, DotEffect>>;
  // Declarative projectile look (rev10): render-side visual id
  // ("shell" | "bomb" | "bullet" | "frost" | ...) and the tracer-bolt flag.
  // Keeps new elemental towers data-only — the sim no longer hardcodes a
  // defId -> visual switch (registerAttack falls back to a kind-based
  // default when omitted).
  projectileVisual?: string;
  tracer?: boolean;
}

// Canonical DoT & slow schemas (StatusNormalizationPlan.md Phase 1). Since the
// Phase 6 cutover there is exactly ONE shape per channel: slow rides
// `SlowPayload`, DoTs ride the kind-keyed `DotPayload` — the data-layer
// `StatusEffect` union and the sim-internal `StatusPayload` (whose `.kind`
// forced towerStats() to translate) are retired.
// slow / freeze are NOT DoTs — they remain separate status paths.
export type DotKind = "burn" | "frostbite";

export interface DotEffect {
  damagePerSecond: number; // RAW — resistance mode is per-kind via DOT_RULES.resistAt
  duration: number;
  // Frostbite-only extra; ignored by other kinds until they ship.
  meterSpeedTiers?: readonly number[];
}

export interface DotPayload {
  kind: DotKind;
  damagePerSecond: number;
  duration: number;
  // Frostbite-only resolved extras (FROST_RULES × meterSpeedTiers[tier]);
  // ignored by kinds without freeze-meter mechanics.
  meterPerSecond?: number;
  meterPerHit?: number;
  meterSpeedMultiplier?: number;
}

export interface SlowPayload {
  factor: number;
  duration: number;
}

// Crit booster items (rev9): dropped from enemies later, stored on the run
// context like gold (counts per id) and spent on a single tower via
// applyCritItem. "chance" adds percentage points to the tower's crit rate
// (capped at 100%), "boost" adds to its crit multiplier (capped at +100%,
// i.e. a x2.0 base tower can reach x3.0).
export interface CritItemDef {
  id: string;
  displayName: string;
  kind: "chance" | "boost";
  value: number;
}

export const CRIT_ITEMS: Record<string, CritItemDef> = {
  critChip: { id: "critChip", displayName: "Crit Chip", kind: "chance", value: 0.1 },
  critCore: { id: "critCore", displayName: "Crit Core", kind: "boost", value: 0.1 },
};

export interface TowerDef {
  id: string;
  displayName: string;
  cost: number;
  range: number;
  cooldown: number; // seconds between shots
  targeting: TargetingMode;
  payload: Payload;
  // Base crit stats (same format as EnemyDef.critChance/critBoost). Each
  // tower has its own set; crit-item bonuses stack on top (see CRIT_ITEMS,
  // capped at 100% chance / +100% boost by applyCritItem in sim/build.ts).
  critChance: number;
  critBoost: number;
  // Maps to a procedural mesh builder in render/meshes.ts.
  meshRecipe: string;
  // Color used for the kitbashed geometry (vertex colors, no textures).
  color: RGB;
  upgradeTiers?: {
    cost: number;
    rangeMultiplier: number;
    cooldownMultiplier: number;
    damageMultiplier: number;
  }[];
}

export interface EnemyDef {
  id: string;
  displayName: string;
  // Reward paid to the player when the enemy dies.
  reward: number;
  // Health pool.
  health: number;
  // Flat armor (defense): subtracted point-for-point from EVERY direct hit
  // (after the ELEMENT_MATRIX matchup), rounded UP and floored at 1 damage —
  // armor softens hits but never fully nullifies them (applyHit). DoT ticks
  // (burn / frostbite) are EXEMPT: they never route through applyHit. REQUIRED
  // (same rule as statusResistance): every def sets it explicitly; wave
  // scaling ramps it at spawn (enemyWaveDefense, data/scaling.ts).
  defense: number;
  // Walk speed along the path (world units / second).
  speed: number;
  // Damage dealt to the base when the enemy reaches the end.
  damage: number;
  // Damage element this enemy is made of (default "physical" — grunt/runner/
  // tank/boss stay neutral until elemental variants ship). Target side of the
  // ELEMENT_MATRIX matchup; also used for enemy melee once NPC hits read it.
  element?: Element;
  // beforeScaling §2: hard per-status immunities (e.g. a fire elemental is
  // immune to burn yet still slowable). Separate from the scalar immuneChance,
  // which only gates the freeze trigger (frost.ts). Consumers: applyHit / frost
  // (beforeScaling Steps 4–5); no enemy content uses it yet.
  statusImmunities?: StatusKind[];
  // Status resistance (0 = fully susceptible, 1 = immune). REQUIRED (Step 8):
  // every enemy def sets it explicitly — grunt/runner/boss carry 0. Wave
  // scaling adds on top at spawn (enemyWaveStatusRes, capped at 0.85).
  statusResistance: number;
  // --- Tuning fields (0..1 unless noted) ---------------------------------
  // Chance a hit from this enemy crits (melee/contact — wired later).
  critChance: number;
  // Damage multiplier applied when a crit lands.
  critBoost: number;
  // Route odds: the three chances are normalized against each other (they
  // need not sum to 1). If all are 0 the enemy falls back to "mid".
  chanceShort: number;
  chanceMid: number;
  chanceLong: number;
  // Chance this enemy drops multiplied gold (multiplier TBD in tuning).
  chanceGoldMulti: number;
  // Chance this enemy spawns as an elite (stats/reward scaling TBD).
  chanceElite: number;
  // Chance the freeze roll RESISTS (frost.ts: meter >= 1 → rng.next() <
  // immuneChance = resisted — no freeze, resist lockout instead). Does NOT
  // gate burn/slow/frostbite: those consult statusImmunities /
  // statusResistance (beforeScaling Step 5).
  immuneChance: number;
  // Chance this enemy drops an item of each kind on death (0..1). Effects
  // (shield amount, buff magnitude) TBD in tuning.
  probItemShield: number;
  probItemDmgBoost: number;
  probItemAtkSpeed: number;
  probItemGoldMulti: number;
  // Melee damage this enemy deals to a blocker NPC per landed hit
  // (enemies are monsters, not tapirs — slightly above normal damage).
  meleeDamage: number;
  // Seconds between melee hits on a blocker NPC.
  meleeCooldown: number;
  meshRecipe: string;
  color: RGB;
}

// --- Buildings (Guard Post / Outpost) --------------------------------------
// Placeable buildings that spawn a garrison of NPC units. Tier multipliers
// live here (NOT on NpcDef) — buildingStats()/npcStats() resolve them.

export interface BuildingDef {
  id: string;
  displayName: string;
  cost: number;
  // Maps to a procedural mesh builder in render/meshes.ts.
  meshRecipe: string;
  // Glow-/Tint-Akzent wie Türme.
  color: RGB;
  // Garnison-Typ (key into NPC_DEFS).
  npcDefId: string;
  // Pro Tier explizit: [Lv1, Lv2, Lv3].
  garrisonSizes: number[];
  // guard: true (benötigt benachbarten Wegtile als Blocker), outpost/campfire: false.
  needsAdjacentPath: boolean;
  // Nur Guard: Engage-Limit pro Tier (Feinde, die gleichzeitig gebunden
  // werden). Array wie garrisonSizes (Lv3 z.B. [1, 1, 2]).
  maxEngaged?: number[];
  // Index = aktuelles Tier; Eintrag 0 ist das Upgrade Tier 0 -> 1.
  upgradeTiers: {
    cost: number;
    healthMultiplier: number;
    damageMultiplier: number;
  }[];
  // Wärme-Aura (Campfire, Plan v2). Index = Tier (0..2). Der Aura-Radius ist
  // NPC_DEFS[def.npcDefId].attackRange bzw. attackRangeTiers[tier], gemessen
  // vom Feuer-Mittelpunkt, und wirkt auf ALLE Garnisons-NPCs im Radius
  // (eigene Werfer, Guard, Outpost).
  warmth?: {
    // % der Max-HP pro Sekunde: [Lv1, Lv2, Lv3] = [0, 0.03, 0.04].
    healPctPerSec: number[];
    // Sekunden bis ein gefallener NPC im Radius aufsteht (null = nie).
    reviveAfter: (number | null)[];
    // HP-Anteil beim Aufstehen (0.6 = 60 %).
    revivePct: number;
  };
}

export interface NpcDef {
  id: string;
  displayName: string;
  health: number;
  // NPC-Schlag (Basiswert; Tier-Multiplizizer kommen vom Gebäude).
  damage: number;
  // Damage element of this NPC's attacks (default "physical"). The campfire
  // fire-thrower is "fire" so its burn ticks scale with ELEMENT_MATRIX.
  element?: Element;
  // Sekunden zwischen NPC-Schlägen.
  attackCooldown: number;
  // Nahkampf-Distanz (Tiles) — Fallback, falls attackRangeTiers fehlt.
  attackRange: number;
  // Optional: Reichweite pro Gebäude-Tier (Index 0–2 = Lv1–Lv3). Campfire-
  // Werfer nutzen das: Lv1 deckt nur die umliegenden Tiles ab, Wurfreichweite
  // UND Wärme-Aura wachsen mit jedem Upgrade.
  attackRangeTiers?: number[];
  // NPC-Crit (rev9): Guard + Outpost-Söldner critten wie Türme — Würfel
  // pro Schlag in npcCombatSystem, Bonus geht auf den Treffer (goldener
  // "!"-Popup via hitCrit). Gleiche Starts wie die Türme: 3 % / ×1.1.
  critChance: number;
  critBoost: number;
  mode: "blocker" | "attacker" | "ranged";
  // Nur attacker: wie weit der Söldner von homeX/homeY läuft.
  leashRange?: number;
  // Nur attacker: Laufgeschwindigkeit in Tiles/s.
  moveSpeed?: number;
  // Nur ranged (Campfire-Werfer): Projektilgeschwindigkeit in Tiles/s.
  // v2: 6.5 (v1 hatte 3.2), damit ein 4.2-Runner trotz Kurven getroffen wird;
  // der Vorhalt sitzt im Sim, das ist nur die Fluggeschwindigkeit.
  projectileSpeed?: number;
  // Nur ranged: DoT über das Projektil (Campfire = Burn). DPS skaliert mit
  // dem damageMultiplier des Gebäudes (npcStats). Phase-6-Cutover: der
  // Legacy-Spaltenwert `burn` ist der Keyed-Map-Eintrag `dots.burn` —
  // identische Werte, eine einzige Form.
  dots?: Partial<Record<DotKind, DotEffect>>;
  // Nur ranged: Windup in Sekunden zwischen Angriffsbeginn und Projektil-Spawn
  // (= THROW_RELEASE in render/npcs.ts, damit die Wurf-Animation passt).
  throwWindup?: number;
  meshRecipe: string;
  color: RGB;
}

export interface WaveEntry {
  // Spawn this many enemies of `defId`, spaced `spacing` seconds apart.
  defId: string;
  count: number;
  spacing: number;
  // Route this group walks. When omitted, each enemy rolls its own route
  // from its EnemyDef chanceShort/chanceMid/chanceLong odds (normalized;
  // all-zero falls back to "mid" — waveSpawner.rollRoute).
  route?: RouteName;
}

export interface WaveDef {
  groups: WaveEntry[];
}

export interface MapDef {
  id: string;
  displayName: string;
  // Optional damage-element theme tag (default "physical"). NOTE: this is the
  // DAMAGE element namespace, NOT the world-theme ElementId planned in
  // Docs/ElementWorldsPlan.md (which keeps themes on WorldDef.themeId).
  // Lighting / wave-bias systems can read this later.
  element?: Element;
  // Grid dimensions in tiles.
  width: number;
  height: number;
  // Row-major grid of tile kinds: 0 = buildable ground, 1 = path/impassable,
  // 2 = decorative/obstacle (river water + flora scatter, baked per run in
  // buildContext). Typed as the literal union so stray tile ids can't creep
  // in (Step 8 — replaces the unused MapTile interface).
  tiles: (0 | 1 | 2)[];
  // Waypoint tile indices (row * width + col), in order. Kept as an alias of
  // `routes.mid` for legacy render helpers (spawn cave, beacon, river source).
  waypoints: number[];
  // The three named routes enemies can walk. When omitted, every enemy
  // follows `waypoints`. Use mapRoutes() to read this uniformly.
  routes?: MapRoutes;
  startWave: WaveDef;
  // Seed-driven on-board flora/boulder scatter. Computed per run in
  // buildContext (same seed -> same layout); tiles at item.idx are already
  // marked as obstacles (2) in this map's `tiles` array. Render consumes the
  // items to draw exactly the blocked tiles.
  scatter?: ScatterItem[];
  // River cell tile indices (row * width + col), north -> south, baked per
  // run in buildContext. Water cells (tiles[idx] === 2) are impassable; road
  // crossings are bridges. Render uses this to draw the exact same river the
  // sim/scatter see.
  river?: number[];
}

// --- Seeded on-board flora scatter -----------------------------------------

export type ScatterKind = "rock" | "pine" | "oak" | "birch" | "bush";

export interface ScatterItem {
  // Blocked tile index (row * width + col), tiles[idx] === 2.
  idx: number;
  kind: ScatterKind;
  // Absolute world position (tile center + jitter), rotation and scale — all
  // drawn from the same seed stream, so render and sim never disagree.
  ox: number;
  oz: number;
  rot: number;
  scale: number;
  // Rock only: two small pebbles around the boulder.
  pebbles: Array<{ dx: number; dz: number; s: number }>;
}

// Small deterministic PRNG (mulberry32) — no dependency on sim/rng so the
// data layer stays standalone.
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Deterministic flora/boulder scatter for buildable tiles, keyed by the run
 * seed: same seed -> identical layout. Caps scale with the board area (the
 * old 16x12 board yields exactly the previous 10/16/10 caps), so bigger maps
 * get proportionally more decor instead of everything clustering in the
 * first rows.
 */
export function scatterFlora(map: MapDef, seed: number): ScatterItem[] {
  const rand = mulberry32(seed);
  const w = map.width;
  const h = map.height;
  const area = Math.max(1, (w - 2) * (h - 2));
  const rockCap = Math.ceil(area * 0.07);
  const treeCap = Math.ceil(area * 0.11);
  const bushCap = Math.ceil(area * 0.07);
  const firstWp = map.waypoints[0];
  const exitWp = map.waypoints[1] ?? firstWp;
  const lastWp = map.waypoints[map.waypoints.length - 1];

  const items: ScatterItem[] = [];
  let rocks = 0;
  let trees = 0;
  let bushes = 0;
  for (let row = 1; row < h - 1; row++) {
    for (let col = 1; col < w - 1; col++) {
      const idx = row * w + col;
      // Every interior tile consumes the stream (roll + position jitter); on
      // water/road/blocked tiles the roll simply never places an item — same
      // seed always yields the same layout, and river cells stay clear.
      const roll = rand();
      const ox = col + 0.5 + (rand() - 0.5) * 0.2;
      const oz = row + 0.5 + (rand() - 0.5) * 0.2;
      if (map.tiles[idx] !== 0) continue; // river, road or already blocked
      if (idx === firstWp || idx === exitWp || idx === lastWp) continue;

      if (roll < 0.09 && rocks < rockCap) {
        rocks++;
        const scale = 0.65 + rand() * 0.65;
        const pebbles: ScatterItem["pebbles"] = [];
        for (let k = 0; k < 2; k++) {
          pebbles.push({ dx: (rand() - 0.5) * 0.5, dz: (rand() - 0.5) * 0.5, s: 0.25 + rand() * 0.2 });
        }
        items.push({ idx, kind: "rock", ox, oz, rot: rand() * Math.PI * 2, scale, pebbles });
      } else if (roll < 0.22 && trees < treeCap) {
        trees++;
        const kindRoll = rand();
        const kind: ScatterKind = kindRoll < 0.5 ? "pine" : kindRoll < 0.8 ? "oak" : "birch";
        items.push({ idx, kind, ox, oz, rot: rand() * Math.PI * 2, scale: 0.8 + rand() * 0.4, pebbles: [] });
      } else if (roll < 0.31 && bushes < bushCap) {
        bushes++;
        items.push({ idx, kind: "bush", ox, oz, rot: rand() * Math.PI * 2, scale: 0.9 + rand() * 0.5, pebbles: [] });
      }
    }
  }
  return items;
}

// --- Routes ---------------------------------------------------------------
// Maps may define up to three named routes (short / mid / long) from the
// spawn cave to the beacon. Routes may share a trunk and merge back; every
// route starts at the spawn tile and ends at the beacon tile.

export const ROUTE_ORDER = ["short", "mid", "long"] as const;
export type RouteName = (typeof ROUTE_ORDER)[number];

export interface MapRoutes {
  short: number[];
  mid: number[];
  long: number[];
}

/** Named routes for a map, normalizing maps without `routes`. */
export function mapRoutes(map: MapDef): MapRoutes {
  return map.routes ?? { short: map.waypoints, mid: map.waypoints, long: map.waypoints };
}

export const TOWER_DEFS: Record<string, TowerDef> = {
  cannon: {
    id: "cannon",
    displayName: "Cannon",
    cost: 50,
    range: 2.5,
    cooldown: 1.2,
    targeting: "first",
    // M10a: small splash tower — "aoe" makes radius: 0.8 live (splash = full
    // damage to everyone within the radius of the impact point, no falloff).
    payload: { type: "aoe", damage: 12, speed: 24, radius: 0.8, projectileVisual: "shell" },
    critChance: 0.03,
    critBoost: 1.1,
    meshRecipe: "cannon",
    color: [0.35, 0.55, 0.8],
    upgradeTiers: [
      { cost: 75, rangeMultiplier: 1.15, cooldownMultiplier: 0.9, damageMultiplier: 1.4 },
      { cost: 150, rangeMultiplier: 1.2, cooldownMultiplier: 0.85, damageMultiplier: 1.6 },
    ],
  },
  sniper: {
    id: "sniper",
    displayName: "Sniper",
    cost: 90,
    range: 4.5,
    cooldown: 2.2,
    targeting: "strongest",
    payload: {
      type: "projectile",
      damage: 40,
      radius: 0,
      speed: 40,
      projectileVisual: "bullet",
      tracer: true,
    },
    critChance: 0.03,
    critBoost: 1.1,
    meshRecipe: "sniper",
    color: [0.75, 0.3, 0.4],
    upgradeTiers: [
      { cost: 120, rangeMultiplier: 1.2, cooldownMultiplier: 0.92, damageMultiplier: 1.5 },
      { cost: 260, rangeMultiplier: 1.25, cooldownMultiplier: 0.9, damageMultiplier: 1.8 },
    ],
  },
  splash: {
    id: "splash",
    displayName: "Bomber",
    cost: 80,
    range: 2.8,
    cooldown: 1.8,
    targeting: "closest",
    payload: { type: "aoe", damage: 8, radius: 1.6, speed: 18, projectileVisual: "bomb" },
    critChance: 0.03,
    critBoost: 1.1,
    meshRecipe: "bomber",
    color: [0.8, 0.7, 0.3],
    upgradeTiers: [
      { cost: 100, rangeMultiplier: 1.1, cooldownMultiplier: 0.9, damageMultiplier: 1.3 },
      { cost: 200, rangeMultiplier: 1.15, cooldownMultiplier: 0.88, damageMultiplier: 1.6 },
    ],
  },
  frost: {
    id: "frost",
    displayName: "Frost",
    cost: 70,
    range: 2.2,
    cooldown: 1.0,
    targeting: "closest",
    payload: {
      type: "projectile",
      damage: 3,
      element: "ice", // frost = ice element (ELEMENT_MATRIX matchup)
      speed: 28,
      // Canonical channels (Phase 6 cutover): `slow` is the movement penalty,
      // `dots.frostbite` the DoT. Frostbite scales with the tower's cumulative
      // damageMultiplier (Lv1 1.2 / Lv2 1.44 / Lv3 2.016), like campfire burn.
      // Meter speed scales ×1.0 / ×1.15 / ×1.30 per tier (both passive
      // meterPerSecond and hit-based meterPerHit).
      slow: { factor: 0.5, duration: 1.5 },
      dots: {
        frostbite: {
          damagePerSecond: 1.2,
          duration: 2.5,
          meterSpeedTiers: [1.0, 1.15, 1.3],
        },
      },
      projectileVisual: "frost",
      tracer: true,
    },
    critChance: 0.03,
    critBoost: 1.1,
    meshRecipe: "frost",
    color: [0.4, 0.75, 0.85],
    upgradeTiers: [
      { cost: 90, rangeMultiplier: 1.1, cooldownMultiplier: 0.85, damageMultiplier: 1.2 },
      { cost: 180, rangeMultiplier: 1.15, cooldownMultiplier: 0.8, damageMultiplier: 1.4 },
    ],
  },
};

export const ENEMY_DEFS: Record<string, EnemyDef> = {
  grunt: {
    id: "grunt",
    displayName: "Grunt",
    reward: 5,
    health: 20,
    defense: 5,
    speed: 2.2,
    damage: 1,
    statusResistance: 0,
    critChance: 0.05,
    critBoost: 2,
    chanceShort: 0.25,
    chanceMid: 0.5,
    chanceLong: 0.25,
    chanceGoldMulti: 0.05,
    chanceElite: 0.03,
    immuneChance: 0,
    probItemShield: 0,
    probItemDmgBoost: 0.02,
    probItemAtkSpeed: 0.02,
    probItemGoldMulti: 0.03,
    meleeDamage: 6,
    meleeCooldown: 1.0,
    meshRecipe: "grunt",
    color: [0.75, 0.35, 0.35],
  },
  runner: {
    id: "runner",
    displayName: "Runner",
    reward: 7,
    health: 12,
    defense: 2,
    speed: 4.2,
    damage: 1,
    statusResistance: 0,
    critChance: 0.1,
    critBoost: 2,
    chanceShort: 0.05,
    chanceMid: 0.1,
    chanceLong: 0.85,
    chanceGoldMulti: 0.1,
    chanceElite: 0.05,
    immuneChance: 0.25,
    probItemShield: 0.02,
    probItemDmgBoost: 0.05,
    probItemAtkSpeed: 0.05,
    probItemGoldMulti: 0.08,
    meleeDamage: 4,
    meleeCooldown: 1.0,
    meshRecipe: "runner",
    color: [0.85, 0.6, 0.25],
  },
  tank: {
    id: "tank",
    displayName: "Tank",
    reward: 18,
    health: 90,
    defense: 10,
    speed: 1.4,
    damage: 3,
    statusResistance: 0.5,
    critChance: 0,
    critBoost: 2,
    chanceShort: 0.05,
    chanceMid: 0.7,
    chanceLong: 0.25,
    chanceGoldMulti: 0.15,
    chanceElite: 0.1,
    immuneChance: 0.5,
    probItemShield: 0.1,
    probItemDmgBoost: 0.1,
    probItemAtkSpeed: 0.05,
    probItemGoldMulti: 0.15,
    meleeDamage: 12,
    meleeCooldown: 1.0,
    meshRecipe: "tank",
    color: [0.45, 0.6, 0.4],
  },
  boss: {
    id: "boss",
    displayName: "Boss",
    reward: 60,
    health: 600,
    defense: 20,
    speed: 1.2,
    damage: 10,
    statusResistance: 0,
    critChance: 0.25,
    critBoost: 2.5,
    chanceShort: 0.03,
    chanceMid: 0.91,
    chanceLong: 0.06,
    chanceGoldMulti: 1,
    chanceElite: 0.5,
    immuneChance: 0.75,
    probItemShield: 0.5,
    probItemDmgBoost: 0.5,
    probItemAtkSpeed: 0.25,
    probItemGoldMulti: 1,
    meleeDamage: 25,
    meleeCooldown: 1.0,
    meshRecipe: "boss",
    color: [0.6, 0.25, 0.7],
  },
};

// --- Buildings & NPCs (Guard Post / Outpost / Campfire garrisons) ---------

export const BUILDING_DEFS: Record<string, BuildingDef> = {
  guard: {
    id: "guard",
    displayName: "Guard Post",
    cost: 60,
    meshRecipe: "guardPost",
    color: [0.23, 0.51, 0.96],
    npcDefId: "guardNpc",
    garrisonSizes: [1, 1, 2],
    needsAdjacentPath: true,
    maxEngaged: [1, 1, 2],
    upgradeTiers: [
      { cost: 55, healthMultiplier: 1.4, damageMultiplier: 1.35 },
      { cost: 110, healthMultiplier: 1.8, damageMultiplier: 1.7 },
    ],
  },
  outpost: {
    id: "outpost",
    displayName: "Outpost",
    cost: 110,
    meshRecipe: "outpost",
    color: [0.85, 0.25, 0.22],
    npcDefId: "raiderNpc",
    garrisonSizes: [2, 2, 3],
    needsAdjacentPath: false,
    upgradeTiers: [
      { cost: 90, healthMultiplier: 1.45, damageMultiplier: 1.4 },
      { cost: 180, healthMultiplier: 1.9, damageMultiplier: 1.75 },
    ],
  },
  campfire: {
    id: "campfire",
    displayName: "Campfire",
    cost: 90,
    meshRecipe: "campfire",
    color: [1.0, 0.5, 0.12],
    npcDefId: "fireThrowerNpc",
    garrisonSizes: [1, 2, 3],
    needsAdjacentPath: false, // wie Outpost — kein Wegtile-Blocker
    upgradeTiers: [
      { cost: 75, healthMultiplier: 1.4, damageMultiplier: 1.4 },
      { cost: 150, healthMultiplier: 1.8, damageMultiplier: 1.75 },
    ],
    // Wärme-Aura (Radius = attackRange pro Tier: 1.5/2.2/3.0): Lv2 heilt
    // 3 %/s, Lv3 weckt gefallene Garnison-NPCs nach 5 s mit 60 % HP auf.
    warmth: { healPctPerSec: [0, 0.03, 0.04], reviveAfter: [null, null, 5], revivePct: 0.6 },
  },
};

export const NPC_DEFS: Record<string, NpcDef> = {
  guardNpc: {
    id: "guardNpc",
    displayName: "Guard",
    health: 80,
    damage: 4,
    attackCooldown: 1.0,
    attackRange: 0.6,
    critChance: 0.03,
    critBoost: 1.1,
    mode: "blocker",
    meshRecipe: "guardNpc",
    color: [0.23, 0.51, 0.96],
  },
  raiderNpc: {
    id: "raiderNpc",
    displayName: "Raider",
    health: 45,
    damage: 7,
    attackCooldown: 0.8,
    attackRange: 0.9,
    critChance: 0.03,
    critBoost: 1.1,
    mode: "attacker",
    leashRange: 2.2,
    moveSpeed: 2.8,
    meshRecipe: "raiderNpc",
    color: [0.94, 0.27, 0.27],
  },
  fireThrowerNpc: {
    id: "fireThrowerNpc",
    displayName: "Fire Thrower",
    health: 55,
    damage: 6,
    attackCooldown: 1.6,
    // Fernkampf — größer als Nahkampf; zugleich der Wärme-Aura-Radius.
    // Pro Tier: Lv1 deckt nur die umliegenden Tiles ab (Diagonale √2 ≈ 1.41
    // < 1.5), Lv2 ≈ 2 Tiles, Lv3 ≈ 3 Tiles. Rand-/Ecken-Tiles können außerhalb
    // des Kreis-Radius liegen — gewollt (Radius, kein Tile-Muster).
    attackRange: 1.5,
    attackRangeTiers: [1.5, 2.2, 3.0],
    critChance: 0.03,
    critBoost: 1.1,
    mode: "ranged",
    element: "fire", // fire element: burn ticks + hits scale via ELEMENT_MATRIX
    projectileSpeed: 6.5,
    throwWindup: 0.15, // = THROW_RELEASE in render/npcs.ts
    dots: { burn: { damagePerSecond: 2, duration: 3 } }, // skaliert mit damageMultiplier
    meshRecipe: "fireThrowerNpc",
    color: [1.0, 0.5, 0.12],
  },
};

// Campfire-Slot-Geometrie — EINE Definition für Render UND Sim:
// render/meshes.ts (Mesh, Bänke, Tier-Attachments) und sim/buildings.ts
// (Garnison-Slots) importieren von hier, damit die Konstanten nie
// auseinanderlaufen. Position: x = pos.x + sin(a)·r, y(z) = pos.y + cos(a)·r.
export const CAMPFIRE_LAYOUT = {
  // 90° / 210° / 330° — ein Slot pro Garnison-Stufe (max. 3).
  slotAngles: [Math.PI * 0.5, Math.PI * (7 / 6), Math.PI * (11 / 6)],
  // Steh-Slot der Werfer; die Bank sitzt 0.12 dahinter (Sitz-Pose im Shader).
  slotR: 0.38,
  benchR: 0.5,
  // Wo Rauch/Glut starten soll (fireFx).
  flameTopY: 0.36,
};

// Feste Reihenfolge für UI/Hotkeys (Index 0 → Taste 5, Index 1 → Taste 6,
// Index 2 → Taste 7).
// rev7/rev8: the build picker targets EITHER a tower OR a building — the
// kind disambiguates the defId namespace (TOWER_DEFS vs BUILDING_DEFS).
export interface BuildTarget {
  kind: "tower" | "building";
  defId: string;
}

export const BUILDING_LIST: BuildingDef[] = [
  BUILDING_DEFS.guard,
  BUILDING_DEFS.outpost,
  BUILDING_DEFS.campfire,
];

// plain-01 routes — authored as [col, row] corner points and converted to
// flat tile indices (row * width + col) below, so the board size lives in ONE
// place (PLAIN01_WIDTH/HEIGHT). Consecutive points must share a row or a col
// (axis-aligned runs). All three routes start at the spawn (2,0) and end at
// the beacon (0,18). short + long share the row-0 / col-8 upper stretch,
// diverge below row 9 (short: straight down col 8; long: row 9 / col 17),
// re-merge on row 15 and share the col-5 / row-18 run into the beacon; mid
// runs its own col-2 / row-6 / col-14 line and converges on the final
// row-18 approach.
const PLAIN01_WIDTH = 20;
const PLAIN01_HEIGHT = 20;

/** Route authoring format: corner points as [col, row] pairs. */
type RoutePath = Array<[number, number]>;

/** Convert a [col, row] path to flat tile indices for the sim/render. */
function routeIndices(width: number, path: RoutePath): number[] {
  return path.map(([c, r]) => r * width + c);
}

const PLAIN01_PATHS: Record<"short" | "mid" | "long", RoutePath> = {
  // 33 tiles: follows the long route east along row 0 and south down col 8 —
  // two tiles before the long route's first river bridge — then cuts straight
  // down col 8 and merges back onto the long route's row-15 stretch to the
  // beacon. No straight col-2 trunk anymore.
  short: [
    [2, 0],
    [8, 0],
    [8, 9],
    [8, 15],
    [5, 15],
    [5, 18],
    [0, 18],
  ],
  // 45 tiles: trunk to row 6, east along row 6, south down col 14, west into
  // the beacon. Parallel segments keep >= 2 free tiles of distance.
  mid: [
    [2, 0],
    [2, 6],
    [14, 6],
    [14, 18],
    [0, 18],
  ],
  // 51 tiles: east along row 0, south down col 8, east along row 9, south down
  // col 17, west along row 15, south down col 5, west into the beacon — the
  // scenic loop through the whole valley.
  long: [
    [2, 0],
    [8, 0],
    [8, 9],
    [17, 9],
    [17, 15],
    [5, 15],
    [5, 18],
    [0, 18],
  ],
};

const PLAIN01_ROUTES: MapRoutes = {
  short: routeIndices(PLAIN01_WIDTH, PLAIN01_PATHS.short),
  mid: routeIndices(PLAIN01_WIDTH, PLAIN01_PATHS.mid),
  long: routeIndices(PLAIN01_WIDTH, PLAIN01_PATHS.long),
};

// Paint tile === 1 on every cell walked by any route (waypoints are connected
// by axis-aligned runs, so walking each segment covers the whole road).
function buildRouteTiles(
  width: number,
  height: number,
  routes: MapRoutes
): (0 | 1 | 2)[] {
  const tiles = new Array(width * height).fill(0);
  for (const wps of [routes.short, routes.mid, routes.long]) {
    for (let i = 0; i < wps.length - 1; i++) {
      let c = wps[i] % width;
      let r = Math.floor(wps[i] / width);
      const tc = wps[i + 1] % width;
      const tr = Math.floor(wps[i + 1] / width);
      const dc = Math.sign(tc - c);
      const dr = Math.sign(tr - r);
      while (c !== tc || r !== tr) {
        tiles[r * width + c] = 1;
        c += dc;
        r += dr;
      }
    }
    tiles[wps[wps.length - 1]] = 1;
  }
  return tiles;
}

export const MAPS: Record<string, MapDef> = {
  "plain-01": {
    id: "plain-01",
    displayName: "Open Fields",
    width: PLAIN01_WIDTH,
    height: PLAIN01_HEIGHT,
    // Tiles are painted from the union of the three routes below, so the road
    // can never drift out of sync with the waypoints. Shared trunk/merge
    // segments are simply painted once.
    tiles: buildRouteTiles(PLAIN01_WIDTH, PLAIN01_HEIGHT, PLAIN01_ROUTES),
    // Legacy render helpers read this; it aliases the mid route.
    waypoints: PLAIN01_ROUTES.mid,
    routes: PLAIN01_ROUTES,
    startWave: {
      groups: [
        { defId: "grunt", count: 8, spacing: 0.8 },
        { defId: "runner", count: 4, spacing: 0.5 },
      ],
    },
  },
};
// --- Render-side read-only simulation view (Phase 2.4) ---------------------
// SimSnapshot describes ONLY what render/ is allowed to read: positions, HP
// ratios, tower levels, active projectiles. Built by sim/snapshot.ts from the
// ECS world; render code must never mutate it (all fields are plain values).

// Damage-element attribution for render-side damage popups (rev9).
// Direct hits bump Enemy.hitSeq and record their element; DoT ticks do NOT
// bump the seq, so the render layer distinguishes "hit this frame" (diff of
// hitSeq) from "burn tick" precisely — no damage-size heuristics.
// beforeScaling §1: BURN renamed to FIRE to align with the Element namespace
// (burn is a STATUS, fire is the ELEMENT); numeric values are unchanged.
export const HitElement = Object.freeze({
  PHYSICAL: 0,
  FIRE: 1,
  ICE: 2,
});

// beforeScaling §5 Step 2: map the damage Element namespace onto the compact
// numeric HitElement used for snapshot/render attribution. Physical stays 0;
// fire/ice are direct; any future element falls back to PHYSICAL until
// damagePopups supports more (no silent NaN/undefined in the render layer).
export function toHitElement(element: Element): number {
  switch (element) {
    case "fire":
      return HitElement.FIRE;
    case "ice":
      return HitElement.ICE;
    default:
      return HitElement.PHYSICAL;
  }
}

// Frost rules (FrostPlan v2) — single source of truth for the freeze meter,
// FROZEN duration, thaw window and resist lockout. Consumed by
// sim/systems/frost.ts; render only reads the resulting snapshot fields.
// Element matchup (beforeScaling §1): frostbite DoT ticks scale with
// ELEMENT_MATRIX ("ice" vs the target's element) alongside direct hits — keep
// the tick loop in sync with that rule.
export const FROST_RULES = Object.freeze({
  // Passive freeze-meter growth per second while frostbite ticks on a slowed
  // enemy (before capped resistance & tier meter multiplier). Paired with
  // meterPerHit = 0.18 (hit-dominant split, FrostPlan Phase 2):
  //   1× Lv1 Frost (1.00 s cd) = 0.12 + 0.18 = 0.30/s (~3.3 s to freeze)
  //   2× Lv1 Frost (overlapping) = 0.12 + 0.36 = 0.48/s (~2.1 s, +60 %)
  meterPerSecond: 0.12,
  // Freeze-meter added per landed frostbite hit while slowed, not frozen, and
  // not thawing (before capped resistance & tier meter multiplier). Never runs
  // the immuneChance roll itself — frost.ts performs the single roll later on
  // the same frame.
  meterPerHit: 0.18,
  // Meter-rate resistance penalty caps at 50 % (DPS keeps full resistance),
  // so late bosses stay rare-freezable instead of near-unfreezable.
  meterResistCap: 0.5,
  // Hard-stop duration of a landed freeze (fixed — statuses don't scale with
  // tier, project convention).
  frozenDuration: 1.2,
  // Window after a freeze during which the meter does not grow (no perma-
  // lock loops with stacked frost towers).
  thawDuration: 4.0,
  // Meter pause after a FAILED freeze roll (feedback + no instant re-roll).
  resistLockout: 1.5,
});

// Burn rules (Plan v2 2c) — single source of truth for burn stacking,
// mirroring FROST_RULES. Consumed by sim/systems/attack.ts (applyStackedDot —
// the legacy applyBurnStatus wrapper was retired in Phase 6); render only reads
// the resulting snapshot entry (SnapshotEnemy.dots.burn — §3.5).
// Burn DoT ticks scale with the ELEMENT_MATRIX ("fire" vs the target's
// element) like every other damage source — see the note above FROST_RULES.
export const BURN_RULES = Object.freeze({
  // Max distinct burn sources (source entity ids) on one enemy: a known
  // source only refreshes duration, a new source takes a free slot and lifts
  // the DPS to base × source count. A 4th source on a full stack changes
  // nothing (downgrade-protected — see applyStackedDot).
  maxStacks: 3,
});

// Canonical DoT rules registry (StatusNormalizationPlan.md §3.2).
// Must stay below BURN_RULES (runtime reference to maxStacks).
export interface DotRules {
  element: Element; // matchup source side at tick time
  maxStacks: number; // per-source stacking cap (1 = no stacking / max-refresh)
  // §4.1 LOCKED (per-kind): "none" = scalar statusResistance ignored (burn);
  // "tick" = applied at tick time (frostbite); "apply"/"roll" reserved for slow/freeze.
  resistAt: "none" | "tick" | "apply" | "roll";
  // Separate from scalar statusResistance: whether fresh applies run the
  // SOFT_STATUS_RULES damped immuneChance roll + lockout + resistSeq bump.
  softRoll: boolean;
}

export const DOT_RULES: Record<DotKind, DotRules> = Object.freeze({
  burn: { element: "fire", maxStacks: BURN_RULES.maxStacks, resistAt: "none", softRoll: true },
  frostbite: { element: "ice", maxStacks: 1, resistAt: "tick", softRoll: false },
});

// Frozen iteration order for allocation-free loops (avoid Object.keys in hot paths).
export const DOT_KINDS: readonly DotKind[] = Object.freeze(["burn", "frostbite"] as const);

// Soft-status rules (FrostPlan v2 Phase 4) — single source of truth for the
// damped immunity roll on burn & slow. Full `immuneChance` stays strictly
// reserved for the hard Freeze trigger (frost.ts); burn and slow roll against
// `immuneChance × immuneDamping` (Grunt 0 % · Runner 12.5 % · Tank 25 % ·
// Boss 37.5 %), and a failed roll locks that status path for `resistLockout`
// seconds — above Lv3 Frost's 0.68 s cd, below Campfire's 1.6 s cd, so stacked
// towers can't collapse into per-hit re-roll flicker. Refreshes of an ACTIVE
// status never roll (fresh-apply-only). Consumed by sim/systems/attack.ts
// (applySlowStatus / igniteAllowed); the render only reads the resulting
// snapshot cue map (SnapshotEnemy.resistSeq, keyed by "slow" | DotKind).
export const SOFT_STATUS_RULES = Object.freeze({
  // Damped scale: soft statuses roll against immuneChance × 0.5.
  immuneDamping: 0.5,
  // Resist lockout after a FAILED fresh-apply roll (s), per status kind
  // (burn: per source — see StatusResist.dotLockouts.burn).
  resistLockout: 1.0,
});

export interface SnapshotEnemy {
  id: number;
  defId: string;
  x: number;
  z: number;
  hp: number;
  hpMax: number;
  // Unified DoT view (StatusNormalizationPlan.md §3.5): ONE record per ACTIVE
  // DotKind, built from the parallel `Dots` arrays. Only entries with
  // `remaining > 0` are present; the record is omitted entirely when the
  // enemy carries no dots. `stacks` = distinct source entity ids for kinds
  // that stack per source (burn, Plan v2 2c, capped at BURN_RULES.maxStacks;
  // always 1 for maxStacks-1 kinds like frostbite). New DotKinds need zero
  // render changes — readers loop DOT_KINDS.
  dots?: Partial<Record<DotKind, { damagePerSecond: number; stacks: number }>>;
  // Slow-Aura (FrostPlan v2 Step 2): eigenes Feld seit dem Status-Split —
  // `status` ist burn-only, slow + burn koexistieren jetzt.
  slow: { factor: number; remaining: number } | null;
  // --- FrostPlan v2 (Step 7) ---
  // FROZEN = Harstop (frozenFor > 0).
  frozen: boolean;
  // Freeze-Meter 0..1 (Tint-Intensität / optionale Pip-UI).
  freezeMeter: number;
  // Hard-Freeze-roll cue (NOT a DoT cue — it lives on Freeze.resistSeq, not
  // StatusResist) → deliberately kept OUTSIDE the keyed map below (§3.5).
  // Wird bei GESCHEITERTEM Freeze-Roll hochgezählt (Render-Cue: ICE-Spark).
  freezeResistSeq: number;
  // Soft-status resist cues (FrostPlan v2 Phase 4, keyed since
  // StatusNormalizationPlan.md §3.5): bumped on a RESISTED fresh slow/burn
  // roll — the render diffs them for the distinct slate-blue (slow) /
  // warm-ash (burn) spark cues. "slow" is NOT a DotKind but shares the map so
  // readers loop ONE key list. SPARSE: a key is only present once its seq is
  // > 0 (no StatusResist component yet, or a kind never resisted → absent),
  // so every reader uses `?? 0`.
  resistSeq?: Partial<Record<"slow" | DotKind, number>>;
  // Direct-hit attribution (see HitElement above): bumped per direct hit.
  hitSeq: number;
  hitElement: number;
  // 1 = the hit that bumped hitSeq was a crit (golden "!" popup).
  hitCrit: number;
  // beforeScaling §5 Step 6: matchup cue for the hit that bumped hitSeq
  // (1 = super-effective, -1 = resisted, 0 = neutral) — forwarded from
  // Enemy.hitEffectiveness; the renderer consumes it in Step 7. Optional
  // per §3, same shape as SnapshotDeath.hitEffectiveness.
  hitEffectiveness?: -1 | 0 | 1;
  // ElementWorlds §3: target side of ELEMENT_MATRIX for this enemy — set at
  // spawn from the element affix (e.g. "fire" in the fire world) or from the
  // EnemyDef. Optional like the rest of §3: fixtures may omit it, readers
  // fall back to "physical" (same convention as Enemy.element).
  element?: Element;
  // Retaliation-aggro (NPC combat): the NPC this enemy is bound to and
  // meleeing (null = walking free). meleeSeq increments on every landed
  // melee swing — the renderer diffs it per enemy to trigger the lunge +
  // slash FX exactly per attacker (no nearest-enemy guesswork; several
  // monsters can hit the same NPC at once).
  engagedNpcId: number | null;
  meleeSeq: number;
}

export interface SnapshotProjectile {
  id: number;
  x: number;
  z: number;
  dx: number; // velocity x component
  dy: number; // velocity z component
  visual: string;
  radius: number;
}

// Killing-blow record (rev9): a direct hit that dropped an enemy to 0 HP.
// The entity is despawned inside the same sim step, so the render layer can
// never diff it — the sim pushes these events onto the run context and the
// snapshot drains them, letting the render spawn the popup at the enemy's
// last position (what was on screen when it died).
export interface SnapshotDeath {
  // Entity-ID des Getöteten (eindeutig pro Run — Recyling nur bei world.clear).
  // Der Render/Tests matchen Deaths damit über die ID statt über Position.
  id: number;
  x: number;
  z: number;
  defId: string;
  damage: number;
  element: number; // HitElement
  // Numeric 0/1 like SnapshotEnemy.hitCrit — the snapshot contract keeps its
  // flags numeric (Step 8 unification; applyHit pushes crit ? 1 : 0).
  crit: 0 | 1;
  // beforeScaling §5 Steps 4/6: matchup cue pushed by applyHit (1 = super-
  // effective, -1 = resisted, 0 = neutral); the renderer consumes it in
  // Step 7. Optional so death pushes from paths that haven't computed a
  // matchup stay valid.
  hitEffectiveness?: -1 | 0 | 1;
}

export interface SnapshotTower {
  id: number;
  defId: string;
  x: number;
  z: number;
  tier: number;
  recoil: number;
  // Resolved world position of the current target (turret aim), or null when
  // the tower has no living target. Render never looks the target up itself.
  targetX: number | null;
  targetZ: number | null;
}

export interface SnapshotBuilding {
  id: number;
  defId: string;
  x: number;
  z: number;
  tier: number;
  // Center of the auto-chosen blocker tile (guard) — null for outposts.
  blockerX: number | null;
  blockerZ: number | null;
  // Ausrichtung zur Straße (Gebäude → Blocker-Tile bzw. → nächster Nachbar-
  // Wegtile, Fallback (0, 1)). Der Render rotiert das Mesh damit zur Straße.
  facingX: number;
  facingZ: number;
  npcAlive: number;
  npcMax: number;
  // Irgendein Wächter bindet gerade einen Feind? Treibt die Helligkeit des
  // Blocker-Tile-Decals (gedimmt = idle, hell = Engage aktiv).
  engagedAny: boolean;
}

export interface SnapshotNpc {
  id: number;
  defId: string;
  x: number;
  z: number;
  hp: number;
  hpMax: number;
  facingX: number;
  facingZ: number;
  // Zeitfenster (attackTimer > cooldown - 0.15), kein 1-Tick-Bolean.
  attacking: boolean;
  // Hat gerade ein Ziel (Npc.targetId != null)? Der Render lässt Campfire-
  // Werfer nur sitzen, wenn KEIN Ziel vorhanden ist und kein Windup läuft.
  hasTarget: boolean;
  // Render-Versatz für mehrere Wächter auf einem Blocker-Tile (Lv3-Guard)
  // OHNE ECS-Lookup: Position = blockerTile ± 0.22 senkrecht zur Wegrichtung.
  slotIndex: number;
  slotCount: number;
  blockerX: number | null;
  blockerZ: number | null;
}

export interface SimSnapshot {
  // Bumped by the sim on every world reset — render drops per-ID bookkeeping
  // when it changes (entity IDs recycle from 1 after a reset).
  generation: number;
  enemies: SnapshotEnemy[];
  projectiles: SnapshotProjectile[];
  towers: SnapshotTower[];
  buildings: SnapshotBuilding[];
  npcs: SnapshotNpc[];
  // Drained per snapshot build (rev9): killing blows of this step.
  deaths: SnapshotDeath[];
}
