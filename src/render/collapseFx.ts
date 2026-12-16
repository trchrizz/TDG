import type { SpriteOpts } from "./vfx.ts";

// ---------------------------------------------------------------------------
// Effects for the beacon collapse (defeat sequence). Driven by the events that
// beacon.ts emits: a chunk breaking loose ("brk"), landing ("land") and the
// goal crystal shattering ("crystal"). Only uses FX's public emit hooks.
// ---------------------------------------------------------------------------

type Col = readonly [number, number, number];
const TAU = Math.PI * 2;
const rnd = (a: number, b: number) => a + Math.random() * (b - a);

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
}