// Fixed-timestep simulation loop.
//
// The sim runs on a constant dt = 1/60s driven by an accumulator, separate
// from requestAnimationFrame. Game speed (1x/2x/3x) simply steps the sim
// multiple times per render frame for deterministic results.
import { world } from "./world.ts";
import { setContext } from "./ctxRef.ts";
import type { GameContext } from "./context.ts";

const DT = 1 / 60;
const MAX_STEPS = 8;

let acc = 0;
let last = 0;
let speed = 1;
let running = false;
let render: () => void = () => {};

export function startSim(ctx: GameContext, renderFn: () => void) {
  setContext(ctx);
  render = renderFn;
  running = true;
  last = performance.now();
  frame();
}

function frame() {
  if (!running) return;
  requestAnimationFrame(frame);
  const now = performance.now();
  acc += ((now - last) / 1000) * speed;
  last = now;

  let steps = 0;
  while (acc >= DT && steps < MAX_STEPS) {
    world.step(DT);
    acc -= DT;
    steps++;
  }
  if (steps === 0) acc = 0; // avoid spiral of death after stalls

  render();
}

export function setSpeed(s: 1 | 2 | 3) {
  speed = s;
}

export function isRunning() {
  return running;
}
