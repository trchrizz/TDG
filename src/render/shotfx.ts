import type { FX, Col } from "./vfx.ts";
import { DOT_KINDS, type DotKind } from "../data/types.ts";

// Soft-status cue keys (StatusNormalizationPlan.md §3.5): "slow" is NOT a
// DotKind, but it shares the key list so callers loop ONE array instead of
// hardcoding the "…resist" strings at every call site.
export type ResistKey = "slow" | DotKind;
export const RESIST_KEYS: readonly ResistKey[] = ["slow", ...DOT_KINDS];

/**
 * Spark palette per resisted soft-status kind. "frostbite" has no soft roll
 * today (`DOT_RULES.frostbite.softRoll === false`), so the key is unreachable —
 * it maps to the icy palette because a future frostbite resist would read as
 * frost, not ash. The HARD freeze cue stays separate ("freezeresist", fed from
 * SnapshotEnemy.freezeResistSeq, never from this map).
 */
export const RESIST_CUE: Record<ResistKey, "slowresist" | "burnresist" | "freezeresist"> =
  Object.freeze({ slow: "slowresist", burn: "burnresist", frostbite: "freezeresist" });

// ---------------------------------------------------------------------------
// Muzzle flash + shot effects, one signature look per tower:
//   cannon  fireball cone, hot sparks, rolling grey smoke jet, ground thump
//   sniper  red energy streak down the barrel line, flare, backward sparks
//   bomber  upward launch plume, smoke column, arcing embers, dust shock
//   frost   icy flash toward the target, shard fan, sparkles, mist, frost ring
// Tier 1 adds gold sparks, tier 2 bigger flashes with white-blue sparks.
//
// Uses only FX's public emit hooks (emitGlow / emitSmoke / ring), so it works
// with whatever else you have added to vfx.ts.
// ---------------------------------------------------------------------------

const TAU = Math.PI * 2;
const rnd = (a: number, b: number) => a + Math.random() * (b - a);

const HOT: Col = [1, 0.95, 0.75];
const FIRE0: Col = [1, 0.78, 0.32];
const FIRE1: Col = [0.75, 0.14, 0.02];
const EMBER0: Col = [1, 0.7, 0.2];
const EMBER1: Col = [0.6, 0.08, 0];
const SPARK0: Col = [1, 0.9, 0.55];
const SPARK1: Col = [0.9, 0.3, 0.05];
const ICE0: Col = [0.8, 0.97, 1];
const ICE1: Col = [0.15, 0.45, 0.95];
// Phase 4 resist-cue palettes (FrostPlan v2): a resisted roll must NOT read
// like a landed status — one distinct spark color per soft/hard status.
//   Freeze resist = bright icy white-cyan · Slow resist = muted pale slate-
//   blue · Burn resist = smoky warm grey-ash (vs. the fire palette of a
//   landed burn hit).
const CYAN0: Col = [0.75, 1, 1];
const CYAN1: Col = [0.1, 0.75, 0.95];
const SLATE0: Col = [0.62, 0.68, 0.82];
const SLATE1: Col = [0.3, 0.36, 0.55];
const ASH0: Col = [0.72, 0.66, 0.6];
const ASH1: Col = [0.42, 0.38, 0.36];
const MIST: Col = [0.35, 0.65, 0.85];
const SMOKE0: Col = [0.55, 0.55, 0.6];
const SMOKE1: Col = [0.3, 0.3, 0.34];
const DUST: Col = [0.8, 0.68, 0.5];
const RED0: Col = [1, 0.85, 0.9];
const RED1: Col = [1, 0.2, 0.3];
const GOLD: Col = [1, 0.82, 0.3];
const PLAT: Col = [0.9, 0.95, 1];

export interface Shot {
  recipe: string;
  tier: number;
  /** muzzle in world space */
  mx: number; my: number; mz: number;
  /** unit shot direction (includes the barrel lift) */
  dx: number; dy: number; dz: number;
  /** tower centre on the ground (for dust + rings) */
  bx: number; bz: number;
}

// random direction inside a cone around (dx,dy,dz)
function cone(dx: number, dy: number, dz: number, spread: number): [number, number, number] {
  const x = dx + rnd(-spread, spread);
  const y = dy + rnd(-spread, spread) * 0.7;
  const z = dz + rnd(-spread, spread);
  const l = Math.hypot(x, y, z) || 1;
  return [x / l, y / l, z / l];
}

export class ShotFX {
  constructor(private fx: FX) {}

  fire(s: Shot) {
    switch (s.recipe) {
      case "cannon": return this.cannon(s);
      case "sniper": return this.sniper(s);
      case "bomber": return this.bomber(s);
      case "frost": return this.frost(s);
    }
  }

  private accent(s: Shot, n: number) {
    if (s.tier <= 0) return;
    const col = s.tier === 1 ? GOLD : PLAT;
    for (let i = 0; i < n * s.tier; i++) {
      const v = cone(s.dx, s.dy, s.dz, 0.45);
      const sp = rnd(4, 8);
      this.fx.emitGlow({
        x: s.mx, y: s.my, z: s.mz, vx: v[0] * sp, vy: v[1] * sp, vz: v[2] * sp,
        life: rnd(0.2, 0.4), size: 0.1, size1: 0.03, c0: col, c1: mixCol(col, 0.35),
        drag: 0.9, gravity: -6, stretch: 0.7, fadePow: 1,
      });
    }
  }

  // --- Cannon -----------------------------------------------------------------
  private cannon(s: Shot) {
    const fx = this.fx;
    const k = 1 + s.tier * 0.15;
    fx.emitGlow({ x: s.mx, y: s.my, z: s.mz, life: 0.1, size: 0.5 * k, size1: 0.95 * k, c0: HOT, c1: [1, 0.5, 0.12], fadePow: 1.6 });
    for (let i = 0; i < 6; i++) {
      const v = cone(s.dx, s.dy, s.dz, 0.35);
      const sp = rnd(2.5, 5.5);
      fx.emitGlow({
        x: s.mx + s.dx * 0.05, y: s.my, z: s.mz + s.dz * 0.05, vx: v[0] * sp, vy: v[1] * sp, vz: v[2] * sp,
        life: rnd(0.14, 0.26), size: 0.2 * k, size1: 0.5 * k, c0: FIRE0, c1: FIRE1, drag: 3, fadePow: 1.4,
        rot: rnd(0, TAU), spin: rnd(-3, 3),
      });
    }
    for (let i = 0; i < 10; i++) {
      const v = cone(s.dx, s.dy, s.dz, 0.3);
      const sp = rnd(5, 9);
      fx.emitGlow({
        x: s.mx, y: s.my, z: s.mz, vx: v[0] * sp, vy: v[1] * sp, vz: v[2] * sp,
        life: rnd(0.18, 0.34), size: 0.1, size1: 0.03, c0: SPARK0, c1: SPARK1, drag: 0.8, gravity: -7, stretch: 0.7, fadePow: 1,
      });
    }
    for (let i = 0; i < 5; i++) {
      const sp = rnd(1.2, 2.6);
      fx.emitSmoke({
        x: s.mx, y: s.my, z: s.mz, vx: s.dx * sp + rnd(-0.2, 0.2), vy: s.dy * sp + rnd(0.2, 0.5), vz: s.dz * sp + rnd(-0.2, 0.2),
        life: rnd(0.9, 1.4), size: 0.16 * k, size1: rnd(0.5, 0.8) * k, c0: SMOKE0, c1: SMOKE1,
        drag: 1.4, gain: 0.6, fadeIn: 0.05, fadePow: 1.2, rot: rnd(0, TAU), spin: rnd(-1, 1),
      });
    }
    fx.ring(s.mx + s.dx * 0.2, 0.09, s.mz + s.dz * 0.2, 0.5 * k, 0.22, 0.95, 0.8, 0.55);
    this.accent(s, 3);
  }

  // --- Sniper -----------------------------------------------------------------
  private sniper(s: Shot) {
    const fx = this.fx;
    const k = 1 + s.tier * 0.15;
    // a hot streak laid down the barrel line, gone in ~70 ms
    for (let i = 0; i < 9; i++) {
      const p = 0.2 + i * 0.38;
      const x = s.mx + s.dx * p, y = s.my + s.dy * p, z = s.mz + s.dz * p;
      const fade = 1 - i * 0.07;
      fx.emitGlow({ x, y, z, life: 0.07 + i * 0.004, size: 0.22 * k * fade, c0: [1, 0.3, 0.38], gain: 1, fadePow: 1 });
      fx.emitGlow({ x, y, z, life: 0.055, size: 0.1 * k * fade, c0: [1, 0.92, 0.92], gain: 1, fadePow: 1 });
    }
    fx.emitGlow({ x: s.mx, y: s.my, z: s.mz, life: 0.12, size: 0.4 * k, size1: 0.85 * k, c0: RED0, c1: RED1, fadePow: 1.5 });
    for (let i = 0; i < 5; i++) {
      const sp = rnd(1.5, 3);
      fx.emitGlow({
        x: s.mx - s.dx * 0.5, y: s.my + 0.05, z: s.mz - s.dz * 0.5,
        vx: -s.dx * sp + rnd(-0.6, 0.6), vy: rnd(0.8, 2), vz: -s.dz * sp + rnd(-0.6, 0.6),
        life: rnd(0.2, 0.4), size: 0.08, size1: 0.02, c0: [1, 0.6, 0.65], c1: RED1, drag: 1, gravity: -6, stretch: 0.6, fadePow: 1,
      });
    }
    fx.emitSmoke({
      x: s.mx, y: s.my, z: s.mz, vx: s.dx * 0.8, vy: 0.4, vz: s.dz * 0.8, life: 0.7, size: 0.1, size1: 0.3,
      c0: [0.5, 0.5, 0.55], gain: 0.35, drag: 1.2, fadePow: 1, rot: rnd(0, TAU),
    });
    fx.ring(s.mx + s.dx * 0.3, 0.09, s.mz + s.dz * 0.3, 0.32 * k, 0.16, 1, 0.3, 0.4);
    this.accent(s, 2);
  }

  // --- Bomber (mortar, fires up and forward) -----------------------------------
  private bomber(s: Shot) {
    const fx = this.fx;
    const k = 1 + s.tier * 0.15;
    fx.emitGlow({ x: s.mx, y: s.my, z: s.mz, life: 0.14, size: 0.8 * k, size1: 1.5 * k, c0: HOT, c1: [1, 0.5, 0.12], fadePow: 1.6 });
    for (let i = 0; i < 8; i++) {
      const v = cone(s.dx, s.dy, s.dz, 0.3);
      const sp = rnd(2.5, 5);
      fx.emitGlow({
        x: s.mx, y: s.my, z: s.mz, vx: v[0] * sp, vy: v[1] * sp, vz: v[2] * sp,
        life: rnd(0.22, 0.4), size: 0.25 * k, size1: 0.75 * k, c0: FIRE0, c1: FIRE1, drag: 2.2, fadePow: 1.4,
        rot: rnd(0, TAU), spin: rnd(-2, 2),
      });
    }
    for (let i = 0; i < 7; i++) {
      const sp = rnd(1.2, 2.6);
      fx.emitSmoke({
        x: s.mx, y: s.my, z: s.mz, vx: s.dx * sp + rnd(-0.2, 0.2), vy: s.dy * sp + 0.5, vz: s.dz * sp + rnd(-0.2, 0.2),
        life: rnd(1.3, 2.0), size: 0.25 * k, size1: rnd(0.8, 1.1) * k, c0: SMOKE0, c1: SMOKE1,
        drag: 1.1, gain: 0.7, fadeIn: 0.06, fadePow: 1.2, rot: rnd(0, TAU), spin: rnd(-0.8, 0.8),
      });
    }
    for (let i = 0; i < 12; i++) {
      const v = cone(s.dx, s.dy, s.dz, 0.5);
      const sp = rnd(3, 7);
      fx.emitGlow({
        x: s.mx, y: s.my, z: s.mz, vx: v[0] * sp, vy: v[1] * sp, vz: v[2] * sp,
        life: rnd(0.5, 0.9), size: 0.11, size1: 0.03, c0: EMBER0, c1: EMBER1, drag: 0.7, gravity: -6, stretch: 0.6, fadePow: 1.2,
      });
    }
    // the whole fort shudders: dust rolls out from its base
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU + rnd(-0.2, 0.2);
      const sp = rnd(0.9, 1.6);
      fx.emitGlow({
        x: s.bx + Math.cos(a) * 0.45, y: 0.12, z: s.bz + Math.sin(a) * 0.45, vx: Math.cos(a) * sp, vy: 0.2, vz: Math.sin(a) * sp,
        life: rnd(0.5, 0.8), size: 0.3, size1: 0.75, c0: DUST, c1: [0.4, 0.34, 0.25], drag: 2.4, gain: 0.35, fadePow: 1.2,
        rot: rnd(0, TAU), spin: rnd(-1, 1),
      });
    }
    fx.ring(s.bx, 0.09, s.bz, 0.95 * k, 0.3, 1, 0.7, 0.3);
    this.accent(s, 3);
  }

  // --- Frost (aims at the target, but the crystal itself spins) -------------------
  private frost(s: Shot) {
    const fx = this.fx;
    const k = 1 + s.tier * 0.15;
    fx.emitGlow({ x: s.mx, y: s.my, z: s.mz, life: 0.13, size: 0.45 * k, size1: 0.95 * k, c0: ICE0, c1: [0.3, 0.7, 1], fadePow: 1.6 });
    for (let i = 0; i < 9; i++) {
      const v = cone(s.dx, s.dy, s.dz, 0.5);
      const sp = rnd(5, 8);
      fx.emitGlow({
        x: s.mx, y: s.my, z: s.mz, vx: v[0] * sp, vy: v[1] * sp, vz: v[2] * sp,
        life: rnd(0.25, 0.4), size: 0.12, size1: 0.04, c0: ICE0, c1: ICE1, drag: 1.2, gravity: -2, stretch: 0.7, fadePow: 1.2,
      });
    }
    for (let i = 0; i < 8; i++) {
      const a = rnd(0, TAU);
      fx.emitGlow({
        x: s.mx + Math.cos(a) * rnd(0.05, 0.25), y: s.my + rnd(-0.15, 0.2), z: s.mz + Math.sin(a) * rnd(0.05, 0.25),
        vx: Math.cos(a) * 0.4, vy: rnd(0.2, 0.6), vz: Math.sin(a) * 0.4,
        life: rnd(0.8, 1.2), size: 0.08, size1: 0.01, c0: [0.9, 1, 1], c1: ICE1, drag: 0.6, fadeIn: 0.04, fadePow: 1,
      });
    }
    for (let i = 0; i < 3; i++) {
      fx.emitGlow({
        x: s.mx + rnd(-0.1, 0.1), y: s.my - 0.1, z: s.mz + rnd(-0.1, 0.1), vy: 0.3, life: 0.6,
        size: 0.4, size1: 0.9, c0: MIST, gain: 0.3, drag: 1.5, rot: rnd(0, TAU), spin: rnd(-0.5, 0.5), fadeIn: 0.04,
      });
    }
    fx.ring(s.bx, 0.09, s.bz, 0.7 * k, 0.3, 0.5, 0.9, 1);
    this.accent(s, 2);
  }

  // --- Enemy hit sparks ---------------------------------------------------------
  /** `frac` = damage as a fraction of the enemy's max hp; `status` tints the sparks.
   *  Phase 4 adds explicit resist-cue tints (`slowresist` / `burnresist` /
   *  `freezeresist`) with their own palettes — a resisted roll must never
   *  read like a landed hit. `slow` / `frostbite` keep the ice palette for
   *  landed frost hits, `burn` the fire palette. Resist cues are selected via
   *  the exported RESIST_CUE map (StatusNormalizationPlan.md §3.5) so callers
   *  never hardcode the "…resist" strings. */
  hit(x: number, y: number, z: number, frac: number, status: "slow" | "burn" | "frostbite" | "slowresist" | "burnresist" | "freezeresist" | null) {
    const fx = this.fx;
    const n = Math.max(3, Math.min(9, Math.round(3 + frac * 40)));
    let c0: Col;
    let c1: Col;
    switch (status) {
      // Phase 4 resist cues (FrostPlan v2): distinct spark colors.
      case "freezeresist": c0 = CYAN0; c1 = CYAN1; break;
      case "slowresist": c0 = SLATE0; c1 = SLATE1; break;
      case "burnresist": c0 = ASH0; c1 = ASH1; break;
      default: {
        // Landed-hit tints: ice palette for slow/frostbite, fire for burn,
        // default sparks otherwise ("frostbite" = failed-freeze-roll cue
        // used the ice palette since FrostPlan v2 Step 8).
        const icy = status === "slow" || status === "frostbite";
        c0 = icy ? ICE0 : status === "burn" ? FIRE0 : SPARK0;
        c1 = icy ? ICE1 : status === "burn" ? FIRE1 : SPARK1;
      }
    }
    fx.emitGlow({ x, y, z, life: 0.07, size: 0.18 + frac * 0.8, size1: 0.3 + frac * 1.2, c0: HOT, c1, fadePow: 1.4 });
    for (let i = 0; i < n; i++) {
      const a = rnd(0, TAU);
      const sp = rnd(2, 4.5);
      fx.emitGlow({
        x, y, z, vx: Math.cos(a) * sp, vy: rnd(0.8, 2.6), vz: Math.sin(a) * sp,
        life: rnd(0.14, 0.3), size: 0.08, size1: 0.02, c0, c1, drag: 1.2, gravity: -8, stretch: 0.6, fadePow: 1,
      });
    }
  }

  // --- Tower upgrade ------------------------------------------------------------
  /** `tier` = the NEW tier (1 = gold, 2 = radiant platinum). */
  levelUp(x: number, z: number, tier: number) {
    const fx = this.fx;
    const col: Col = tier >= 2 ? PLAT : GOLD;
    const deep: Col = tier >= 2 ? [0.4, 0.75, 1] : [0.95, 0.55, 0.1];
    // pillar of light: glow puffs rising from the foundation
    for (let i = 0; i < 9; i++) {
      fx.emitGlow({
        x: x + rnd(-0.08, 0.08), y: 0.15 + i * 0.16, z: z + rnd(-0.08, 0.08), vy: rnd(0.6, 1.3),
        life: rnd(0.45, 0.7), size: 0.42, size1: 0.14, c0: col, c1: deep, drag: 1.2, gain: 0.9, fadeIn: 0.04, fadePow: 1.3,
      });
    }
    fx.emitGlow({ x, y: 0.7, z, life: 0.2, size: 0.9, size1: 1.7, c0: HOT, c1: col, fadePow: 1.6 });
    // spiral of sparkles
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * TAU * 2;
      const r = 0.38;
      const w = 1.6; // tangential speed gives the swirl
      fx.emitGlow({
        x: x + Math.cos(a) * r, y: 0.1 + (i / 18) * 0.5, z: z + Math.sin(a) * r,
        vx: -Math.sin(a) * w, vy: rnd(1.2, 2.2), vz: Math.cos(a) * w,
        life: rnd(0.7, 1.1), size: 0.09, size1: 0.01, c0: col, c1: deep, drag: 0.5, fadeIn: 0.03, fadePow: 1,
      });
    }
    for (let i = 0; i < 10; i++) {
      const a = rnd(0, TAU);
      const sp = rnd(2.5, 5);
      fx.emitGlow({
        x, y: 0.5, z, vx: Math.cos(a) * sp, vy: rnd(1, 3), vz: Math.sin(a) * sp,
        life: rnd(0.3, 0.55), size: 0.1, size1: 0.03, c0: col, c1: deep, drag: 1.1, gravity: -6, stretch: 0.7, fadePow: 1,
      });
    }
    fx.ring(x, 0.09, z, 1.15, 0.5, col[0], col[1], col[2]);
    fx.ring(x, 0.1, z, 0.7, 0.32, 1, 1, 0.9);
  }
}

function mixCol(c: Col, k: number): Col {
  return [c[0] * k, c[1] * k, c[2] * k];
}