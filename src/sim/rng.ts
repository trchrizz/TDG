// Seeded PRNG (mulberry32) with explicit, serializable state.
//
// Single responsibility: produce deterministic uniform floats in [0, 1) from a
// 32-bit integer state, and expose helpers to snapshot/restore that state so
// runs can be saved, resumed, and balance-tested reproducibly.
//
// Usage:
//   const rng = createRng(12345);        // seeded run
//   rng.next();                          // consume
//   rng.state                            // persist alongside the run save
//   createRng(0, savedState);           // resume — continues the same stream

/** Default seed for fresh runs. Override per-run (e.g. from a save or URL). */
export const DEFAULT_SEED = 0x9e3779b9;

/**
 * A mulberry32 generator. The generator is a pure function of its integer
 * state, so `state` is the *only* thing worth serializing: restoring it and
 * constructing a fresh generator resumes the exact same number stream.
 */
export interface Rng {
  /** Current 32-bit state — serialize this with run saves. */
  state: number;
  /** Uniform float in [0, 1). */
  next(): number;
  /** Uniform integer in [0, max). */
  int(max: number): number;
  /** Uniform float in [min, max). */
  range(min: number, max: number): number;
}

export function createRng(seed: number = DEFAULT_SEED, state?: number): Rng {
  // Allow resuming from a saved state; sanitize to a uint32 either way.
  let s = (state ?? seed) >>> 0;

  const next = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  return {
    get state() {
      return s;
    },
    next,
    int: (max: number) => Math.floor(next() * max),
    range: (min: number, max: number) => min + next() * (max - min),
  };
}