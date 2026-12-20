// Fixed-timestep simulation loop.
//
// The sim runs on a constant dt = 1/60s driven by an accumulator, separate
// from requestAnimationFrame. Game speed (1x/2x/3x) simply steps the sim
// multiple times per render frame for deterministic results.
//
// Phase 3.2: no singletons — startSim receives the sim bundle and run
// context explicitly and injects both into every step.
import type { Sim } from "./sim.ts";
import type { GameContext } from "./context.ts";

const DT = 1 / 60;
const MAX_STEPS = 8;

let sim: Sim | null = null;
let simCtx: GameContext | null = null;
let acc = 0;
let last = 0;
let speed = 1;
let running = false;
let rafId = 0;
let render: () => void = () => {};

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

  // Pause simulation ticks once lives reach 0 (defeat) or the final wave is cleared (victory),
  // but keep rendering so the beacon shatter / victory sequence, camera and UI stay responsive.
  if (simCtx.lives <= 0 || simCtx.victory) {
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

export function setSpeed(s: 1 | 2 | 3) {
  speed = s;
}

export function stopSim() {
  running = false;
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = 0;
  }
}

export function isRunning() {
  return running;
}