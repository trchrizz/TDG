import type { SpriteOpts } from "./vfx.ts";
import { wind } from "./ambient.ts";
import type { DotKind } from "../data/types.ts";

// ---------------------------------------------------------------------------
// FireFX: all the living fire of the campfire building + its fire throwers.
//
//   campfires   flames, embers, smoke and a warm halo per campfire building;
//               strength follows the garrison, colour follows the tier
//   warmth      a slow ring every few seconds on Lv2/Lv3 showing the heal /
//               revive aura (radius = the building's attack radius)
//   burning     flames + smoke on burning enemies, growing with the stack count
//               (reached through the kind-dispatched `dotFx` wrapper)
//   moments     ember grab (windup), log trail, heal sparkles, revive burst
//
// Only uses FX's public emit hooks, like shotfx.ts: nothing else to register.
// ---------------------------------------------------------------------------

type Col = readonly [number, number, number];
const TAU = Math.PI * 2;
const rnd = (a: number, b: number) => a + Math.random() * (b - a);

export interface FireFxLike {
  emitGlow(o: SpriteOpts): void;
  emitSmoke(o: SpriteOpts): void;
  ring(x: number, y: number, z: number, maxR: number, life: number, r: number, g: number, b: number): void;
}

const FIRE0: Col = [1, 0.78, 0.32];
const FIRE1: Col = [0.75, 0.14, 0.02];
const EMBER0: Col = [1, 0.7, 0.2];
const EMBER1: Col = [0.6, 0.08, 0];

// flame colour per tier: Lv1 orange, Lv2 richer gold, Lv3 white-hot core
const TIER_CORE: Col[] = [[1, 0.78, 0.32], [1, 0.86, 0.4], [1, 0.97, 0.82]];
const TIER_EDGE: Col[] = [[0.85, 0.2, 0.03], [0.95, 0.35, 0.05], [1, 0.5, 0.12]];

interface Camp {
  x: number; z: number; y: number;
  tier: number;
  alive: number; // living fire throwers (0..3)
  radius: number; // warmth aura radius
  acc: number; eacc: number; sacc: number;
  pulseT: number;
}

export class FireFX {
  private camps = new Map<number, Camp>();
  private burners = new Map<number, { acc: number; sacc: number; seen: boolean }>();
  private lastDt = 1 / 60;
  private budget = 0;
  private static readonly MAX_BURN_SPRITES = 24; // per frame, all enemies together

  constructor(private fx: FireFxLike) {}

  // --- campfire buildings -------------------------------------------------------

  /** Call whenever a campfire is built / upgraded / loses or regains a thrower. */
  setCampfire(id: number, x: number, z: number, tier: number, alive: number, radius = 2.2, y = 0) {
    const c = this.camps.get(id);
    if (c) {
      c.x = x; c.z = z; c.y = y; c.tier = tier; c.alive = alive; c.radius = radius;
    } else {
      this.camps.set(id, { x, z, y, tier, alive, radius, acc: 0, eacc: 0, sacc: 0, pulseT: rnd(0, 2) });
    }
  }

  removeCampfire(id: number) {
    this.camps.delete(id);
  }

  clear() {
    this.camps.clear();
    this.burners.clear();
  }

  /** Once per frame. */
  update(dt: number) {
    this.lastDt = Math.max(1e-3, dt);
    this.budget = FireFX.MAX_BURN_SPRITES;
    // drop burn accumulators of enemies that stopped burning (not reported this frame)
    for (const [id, b] of this.burners) {
      if (!b.seen) this.burners.delete(id);
      else b.seen = false;
    }

    for (const c of this.camps.values()) this.tickCamp(c, dt);
  }

  private tickCamp(c: Camp, dt: number) {
    const fx = this.fx;
    const lit = c.alive > 0;
    const k = lit ? 0.4 + 0.6 * (c.alive / 3) : 0.12; // an empty camp only smoulders
    const core = TIER_CORE[Math.min(2, c.tier)];
    const edge = TIER_EDGE[Math.min(2, c.tier)];
    const wx = wind.dirX * wind.strengthAt(c.x, c.z);
    const wz = wind.dirZ * wind.strengthAt(c.x, c.z);
    const baseY = c.y + 0.12;

    // warm halo: one sprite that lives exactly one frame, flickering
    const flick = 0.85 + 0.15 * Math.sin(wind.time * 11 + c.x * 3) + 0.08 * Math.sin(wind.time * 23 + c.z);
    fx.emitGlow({
      x: c.x, y: c.y + 0.22, z: c.z, life: this.lastDt * 1.6, size: (0.9 + 0.25 * c.tier) * flick * (0.6 + 0.4 * k),
      c0: [1, 0.5, 0.15], gain: 0.2 * k, fadePow: 0,
    });

    // flames
    c.acc += dt * 16 * k;
    while (c.acc >= 1) {
      c.acc -= 1;
      fx.emitGlow({
        x: c.x + rnd(-0.06, 0.06), y: baseY + rnd(0, 0.08), z: c.z + rnd(-0.06, 0.06),
        vx: wx * 0.3 + rnd(-0.05, 0.05), vy: rnd(0.7, 1.3) * (0.6 + 0.6 * k), vz: wz * 0.3 + rnd(-0.05, 0.05),
        life: rnd(0.35, 0.6), size: (0.16 + 0.03 * c.tier) * (0.7 + 0.5 * k), size1: 0.04,
        c0: core, c1: edge, drag: 1.1, gain: 0.9, fadePow: 1.3, rot: rnd(0, TAU), spin: rnd(-2, 2),
      });
    }
    // embers carried by the wind
    c.eacc += dt * 4 * k;
    while (c.eacc >= 1) {
      c.eacc -= 1;
      fx.emitGlow({
        x: c.x + rnd(-0.08, 0.08), y: baseY + 0.1, z: c.z + rnd(-0.08, 0.08),
        vx: wx * rnd(0.6, 1.2) + rnd(-0.2, 0.2), vy: rnd(0.9, 1.6), vz: wz * rnd(0.6, 1.2) + rnd(-0.2, 0.2),
        life: rnd(0.9, 1.7), size: 0.05, size1: 0.01, c0: EMBER0, c1: EMBER1, drag: 0.3, gravity: 0.2, fadePow: 1,
      });
    }
    // smoke
    c.sacc += dt * 3 * k;
    while (c.sacc >= 1) {
      c.sacc -= 1;
      fx.emitSmoke({
        x: c.x + rnd(-0.05, 0.05), y: baseY + 0.3, z: c.z + rnd(-0.05, 0.05),
        vx: wx * rnd(0.6, 1), vy: rnd(0.5, 0.8), vz: wz * rnd(0.6, 1),
        life: rnd(2, 3), size: 0.2, size1: rnd(0.7, 1.1), c0: [0.5, 0.5, 0.52], c1: [0.3, 0.3, 0.33],
        drag: 0.35, gain: lit ? 0.45 : 0.3, fadeIn: 0.25, fadePow: 1.1, rot: rnd(0, TAU), spin: rnd(-0.4, 0.4),
      });
    }

    // warmth pulse: Lv2 (heals) soft gold, Lv3 (revives) brighter with a pale second ring
    if (lit && c.tier >= 1) {
      c.pulseT -= dt;
      if (c.pulseT <= 0) {
        c.pulseT = c.tier >= 2 ? 2.2 : 2.8;
        fx.ring(c.x, 0.09, c.z, c.radius, 1.1, c.tier >= 2 ? 0.5 : 0.35, c.tier >= 2 ? 0.34 : 0.24, 0.08);
        if (c.tier >= 2) fx.ring(c.x, 0.1, c.z, c.radius * 0.6, 0.8, 0.35, 0.35, 0.3);
      }
    }
  }

  // --- burning enemies --------------------------------------------------------------

  /**
   * Kind-dispatched body FX for one active DoT (StatusNormalizationPlan.md
   * §3.5). `"burn"` keeps the flame/smoke emitter; `"frostbite"` is a deliberate
   * no-op today — frostbite has no body FX, its visual signal is the frost aura
   * + ice block, both driven by the snapshot's `slow` / `frozen` fields in
   * entitySync. Callers loop `DOT_KINDS` and never branch on a kind string.
   */
  dotFx(kind: DotKind, enemyId: number, x: number, y: number, z: number, stacks: number, dt: number) {
    if (kind === "burn") this.burning(enemyId, x, y, z, stacks, dt);
  }

  /** Call every frame for each burning enemy. `stacks` 1..3 raises the number and size of flames. */
  burning(enemyId: number, x: number, y: number, z: number, stacks: number, dt: number) {
    let b = this.burners.get(enemyId);
    if (!b) {
      b = { acc: 0, sacc: 0, seen: true };
      this.burners.set(enemyId, b);
    }
    b.seen = true;
    b.acc += dt * (5 + 4 * stacks);
    while (b.acc >= 1) {
      b.acc -= 1;
      if (this.budget <= 0) continue;
      this.budget--;
      this.fx.emitGlow({
        x: x + rnd(-0.1, 0.1), y: y + rnd(-0.05, 0.1), z: z + rnd(-0.1, 0.1),
        vx: rnd(-0.15, 0.15), vy: rnd(0.5, 1.1), vz: rnd(-0.15, 0.15),
        life: rnd(0.25, 0.4), size: 0.1 + 0.03 * stacks, size1: 0.02, c0: FIRE0, c1: FIRE1, drag: 1, fadePow: 1.2,
        rot: rnd(0, TAU), spin: rnd(-2, 2),
      });
    }
    b.sacc += dt * 1.5 * stacks;
    while (b.sacc >= 1) {
      b.sacc -= 1;
      if (this.budget <= 0) continue;
      this.budget--;
      this.fx.emitSmoke({
        x, y: y + 0.15, z, vx: wind.dirX * 0.4, vy: rnd(0.4, 0.7), vz: wind.dirZ * 0.4,
        life: rnd(0.7, 1.1), size: 0.1, size1: 0.3, c0: [0.35, 0.35, 0.38], gain: 0.4, drag: 0.8, fadePow: 1, rot: rnd(0, TAU),
      });
    }
  }

  // --- single moments ---------------------------------------------------------------

  /** The thrower grabs a glowing log: tiny ember puff at the hand when the windup starts. */
  emberGrab(x: number, y: number, z: number) {
    for (let i = 0; i < 5; i++) {
      this.fx.emitGlow({
        x, y, z, vx: rnd(-0.6, 0.6), vy: rnd(0.4, 1.2), vz: rnd(-0.6, 0.6),
        life: rnd(0.25, 0.45), size: 0.06, size1: 0.01, c0: EMBER0, c1: EMBER1, drag: 1, gravity: -2, stretch: 0.5, fadePow: 1,
      });
    }
  }

  /** Call every frame per flying log: a short ember tail (low rate, hand-tuned to look like thrown fire). */
  trail(x: number, y: number, z: number) {
    if (Math.random() > 0.7) return;
    this.fx.emitGlow({
      x, y, z, vx: rnd(-0.2, 0.2), vy: rnd(0.1, 0.5), vz: rnd(-0.2, 0.2),
      life: rnd(0.2, 0.4), size: 0.09, size1: 0.01, c0: FIRE0, c1: FIRE1, drag: 1, gravity: -1.5, fadePow: 1.2,
    });
  }

  /** A garrison NPC got healed by the aura: a few green-gold sparkles rising off it. */
  healSparkles(x: number, y: number, z: number) {
    for (let i = 0; i < 3; i++) {
      this.fx.emitGlow({
        x: x + rnd(-0.1, 0.1), y: y + rnd(0, 0.2), z: z + rnd(-0.1, 0.1), vy: rnd(0.6, 1.1),
        life: rnd(0.6, 0.9), size: 0.07, size1: 0.01, c0: [0.5, 1, 0.55], c1: [0.9, 0.9, 0.3], drag: 0.6, fadeIn: 0.05, fadePow: 1,
      });
    }
  }

  /** A fallen NPC rises again after the 5 s aura revive: ember spiral, column of light, ring. */
  reviveBurst(x: number, z: number) {
    const fx = this.fx;
    for (let i = 0; i < 9; i++) {
      fx.emitGlow({
        x: x + rnd(-0.06, 0.06), y: 0.1 + i * 0.1, z: z + rnd(-0.06, 0.06), vy: rnd(0.5, 1.1),
        life: rnd(0.5, 0.8), size: 0.34, size1: 0.1, c0: [1, 0.95, 0.75], c1: [1, 0.45, 0.1], drag: 1.1, gain: 0.9, fadeIn: 0.04, fadePow: 1.3,
      });
    }
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * TAU * 2;
      fx.emitGlow({
        x: x + Math.cos(a) * 0.3, y: 0.1 + (i / 16) * 0.4, z: z + Math.sin(a) * 0.3,
        vx: -Math.sin(a) * 1.4, vy: rnd(1.2, 2), vz: Math.cos(a) * 1.4,
        life: rnd(0.7, 1.1), size: 0.08, size1: 0.01, c0: [1, 0.85, 0.4], c1: EMBER1, drag: 0.5, fadeIn: 0.03, fadePow: 1,
      });
    }
    fx.emitGlow({ x, y: 0.5, z, life: 0.2, size: 0.8, size1: 1.5, c0: [1, 1, 0.9], c1: [1, 0.6, 0.2], fadePow: 1.6 });
    fx.ring(x, 0.09, z, 0.9, 0.5, 1, 0.7, 0.3);
  }
}