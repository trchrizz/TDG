// Fixed-timestep simulation loop.
//
// The sim runs on a constant dt = 1/60s driven by an accumulator, separate
// from requestAnimationFrame. Game speed (1x/2x/3x) simply steps the sim
// multiple times per render frame for deterministic results.
import { world } from "./world.ts";
import { getContext, setContext } from "./ctxRef.ts";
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
  // Game over: lives are exhausted. Stop stepping but leave the final frame
  // rendered so the player can see the loss and hit Restart.
  if (getContext().lives <= 0) {
    running = false;
    return;
  }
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

export function stopSim() {
  running = false;
}

export function isRunning() {
  return running;
}
