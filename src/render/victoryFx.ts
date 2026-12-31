import * as THREE from "three";
import type { SpriteOpts } from "./vfx.ts";
import { wind } from "./ambient.ts";

// ---------------------------------------------------------------------------
// Victory / milestone effects:
//   salvo()     every tower shoots a volley into the sky in its own colours
//                 cannon  orange rocket -> fireball burst
//                 sniper  red beam straight up
//                 bomber  gold rocket -> three-colour firework
//                 frost   cyan rocket -> slowly falling snow confetti
//   logToss()   a fire thrower tosses its log up; it bursts into embers
//   setShow()   random fireworks above a point (the beacon) while on
//   setPetals() pink petal rain over the board (instanced, CPU, wind-driven)
// Only uses FX's public emit hooks plus one InstancedMesh (add `meshes` to the scene).
// ---------------------------------------------------------------------------

type Col = readonly [number, number, number];
const TAU = Math.PI * 2;
const rnd = (a: number, b: number) => a + Math.random() * (b - a);

export interface VictoryFxSink {
  emitGlow(o: SpriteOpts): void;
  emitSmoke(o: SpriteOpts): void;
  ring(x: number, y: number, z: number, maxR: number, life: number, r: number, g: number, b: number): void;
}

const GOLD: Col = [1, 0.82, 0.3];
const PLAT: Col = [0.9, 0.95, 1];
const FIRE0: Col = [1, 0.8, 0.35];
const FIRE1: Col = [0.9, 0.25, 0.04];
const EMBER0: Col = [1, 0.7, 0.2];
const EMBER1: Col = [0.6, 0.08, 0];
const RED0: Col = [1, 0.85, 0.9];
const RED1: Col = [1, 0.2, 0.3];
const ICE0: Col = [0.85, 0.98, 1];
const ICE1: Col = [0.2, 0.55, 1];
const PINK0: Col = [1, 0.75, 0.9];
const PINK1: Col = [0.9, 0.25, 0.6];
const SHOW: Array<[Col, Col]> = [
  [GOLD, [1, 0.45, 0.1]],
  [PINK0, PINK1],
  [ICE0, ICE1],
  [[1, 1, 0.9], [1, 0.6, 0.2]],
  [[0.8, 1, 0.8], [0.2, 0.8, 0.4]],
];

export class VictoryFX {
  readonly meshes: THREE.InstancedMesh[];
  private queue: Array<{ t: number; fn: () => void }> = [];

  // sky show
  private show = false;
  private showX = 0;
  private showZ = 0;
  private showAcc = 0;

  // petals
  private static readonly N = 220;
  private petals: THREE.InstancedMesh;
  private intensity = 0;
  private px = new Float32Array(VictoryFX.N);
  private py = new Float32Array(VictoryFX.N).fill(-1);
  private pz = new Float32Array(VictoryFX.N);
  private pvy = new Float32Array(VictoryFX.N);
  private pph = new Float32Array(VictoryFX.N);
  private psx = new Float32Array(VictoryFX.N);
  private psy = new Float32Array(VictoryFX.N);
  private prx = new Float32Array(VictoryFX.N);
  private pry = new Float32Array(VictoryFX.N);
  private psize = new Float32Array(VictoryFX.N);
  private time = 0;
  private dummy = new THREE.Object3D();
  private areaW: number;
  private areaH: number;

  constructor(private fx: VictoryFxSink, boardW: number, boardH: number) {
    this.areaW = boardW;
    this.areaH = boardH;
    const N = VictoryFX.N;
    const geo = new THREE.CircleGeometry(0.5, 6);
    geo.scale(0.12, 0.075, 1);
    const mat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, fog: false });
    this.petals = new THREE.InstancedMesh(geo, mat, N);
    this.petals.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    const pinks = [0xffb7d0, 0xff8fb8, 0xffe1ea, 0xffc4dd].map((c) => new THREE.Color(c));
    for (let i = 0; i < N; i++) {
      this.petals.setColorAt(i, pinks[i % pinks.length]);
      this.psize[i] = rnd(0.8, 1.5);
      this.pph[i] = rnd(0, TAU);
      this.hide(i);
    }
    this.petals.instanceColor!.needsUpdate = true;
    this.petals.frustumCulled = false;
    this.petals.castShadow = false;
    this.petals.receiveShadow = false;
    this.meshes = [this.petals];
  }

  /** map size changed (loadMap) */
  setArea(boardW: number, boardH: number) {
    this.areaW = boardW;
    this.areaH = boardH;
  }

  // --- scheduler -------------------------------------------------------------------

  schedule(delay: number, fn: () => void) {
    this.queue.push({ t: delay, fn });
  }

  // --- building blocks --------------------------------------------------------------

  /** 3D radial burst. */
  burst(x: number, y: number, z: number, c0: Col, c1: Col, n: number, speed: number, gravity: number, life: number, size: number, drag = 0.9) {
    const count = Math.round(n * 1.25);
    const big = size * 1.9; // readable from the wide victory shot
    for (let i = 0; i < count; i++) {
      const th = rnd(0, TAU);
      const cp = rnd(-1, 1);
      const sp = Math.sqrt(1 - cp * cp);
      const s = speed * rnd(0.7, 1.3);
      this.fx.emitGlow({
        x, y, z, vx: sp * Math.cos(th) * s, vy: cp * s, vz: sp * Math.sin(th) * s,
        life: life * rnd(0.8, 1.2), size: big, size1: big * 0.3, c0, c1, drag, gravity, stretch: 0.45, gain: 1.4, fadePow: 0.9,
      });
    }
  }

  /**
   * A rocket climbing `h` units in `dur` seconds, then `onBurst`. Built to read against a bright,
   * golden scene: big HDR head with a white core, plus a DARK smoke trail (subtractive) for contrast.
   */
  private rocket(x: number, y: number, z: number, c0: Col, c1: Col, h: number, dur: number, onBurst: (x: number, y: number, z: number) => void) {
    // launch flash: makes clear which tower fired
    this.fx.emitGlow({ x, y, z, life: 0.18, size: 0.7, size1: 1.3, c0, c1, gain: 1.4, fadePow: 1.4 });
    this.fx.ring(x, 0.09, z, 0.8, 0.35, c0[0], c0[1], c0[2]);
    const n = 16;
    for (let k = 0; k <= n; k++) {
      this.schedule((dur * k) / n, () => {
        const py = y + h * (k / n);
        this.fx.emitGlow({ x, y: py, z, life: 0.32, size: 0.55, size1: 0.14, c0, c1, gain: 1.6, fadePow: 1.1 });
        this.fx.emitGlow({ x, y: py, z, life: 0.14, size: 0.24, c0: [1, 1, 0.95], gain: 1.5, fadePow: 1 });
        if (k % 2 === 0) {
          this.fx.emitSmoke({
            x, y: py - 0.15, z, vx: rnd(-0.1, 0.1), vy: rnd(-0.1, 0.2), vz: rnd(-0.1, 0.1),
            life: 1.1, size: 0.22, size1: 0.6, c0: [0.6, 0.6, 0.65], c1: [0.35, 0.35, 0.4], gain: 0.55, fadePow: 1,
          });
        }
      });
    }
    this.schedule(dur, () => onBurst(x, y + h, z));
  }

  private accent(x: number, y: number, z: number, tier: number) {
    if (tier <= 0) return;
    this.burst(x, y, z, tier === 1 ? GOLD : PLAT, tier === 1 ? [1, 0.5, 0.1] : [0.5, 0.7, 1], 14 * tier, 2.8, -2.5, 1.2, 0.08);
  }

  // --- tower volley ---------------------------------------------------------------------

  /** One tower's volley into the sky. (x, y, z) = the top of the tower; `delay` staggers the volley. */
  salvo(recipe: string, tier: number, x: number, y: number, z: number, delay = 0) {
    this.schedule(delay, () => {
      switch (recipe) {
        case "cannon":
          return this.rocket(x, y, z, [1, 0.8, 0.35], FIRE1, 5.5, 0.85, (bx, by, bz) => {
            this.fx.emitGlow({ x: bx, y: by, z: bz, life: 0.22, size: 1.4, size1: 2.4, c0: [1, 0.95, 0.75], c1: FIRE0, fadePow: 1.6 });
            this.burst(bx, by, bz, FIRE0, FIRE1, 16, 2.8, -1.5, 0.7, 0.4, 2.2);
            this.burst(bx, by, bz, EMBER0, EMBER1, 14, 4, -4, 0.9, 0.1);
            this.accent(bx, by, bz, tier);
          });
        case "sniper": {
          for (let i = 0; i < 24; i++) {
            const fade = 1 - i * 0.022;
            this.fx.emitGlow({ x, y: y + i * 0.3, z, life: 0.45 + i * 0.008, size: 0.5 * fade, c0: [1, 0.25, 0.35], gain: 1.6, fadePow: 1.2 });
            this.fx.emitGlow({ x, y: y + i * 0.3, z, life: 0.3, size: 0.22 * fade, c0: [1, 0.92, 0.92], gain: 1.5, fadePow: 1 });
          }
          this.fx.ring(x, 0.09, z, 0.5, 0.3, 1, 0.3, 0.4);
          this.schedule(0.1, () => {
            this.fx.emitGlow({ x, y: y + 7.0, z, life: 0.25, size: 0.7, size1: 1.4, c0: RED0, c1: RED1, fadePow: 1.5 });
            this.accent(x, y + 7.0, z, tier);
          });
          return;
        }
        case "bomber":
          return this.rocket(x, y, z, GOLD, [1, 0.5, 0.1], 5, 0.8, (bx, by, bz) => {
            this.burst(bx, by, bz, GOLD, [1, 0.45, 0.1], 26, 3.3, -3, 1.1, 0.12);
            this.schedule(0.12, () => this.burst(bx, by, bz, PINK0, PINK1, 18, 2.4, -3, 1.0, 0.11));
            this.schedule(0.25, () => this.burst(bx, by, bz, [1, 1, 0.95], [0.8, 0.8, 1], 14, 1.6, -3, 0.9, 0.1));
            this.fx.emitGlow({ x: bx, y: by, z: bz, life: 0.2, size: 1.3, size1: 2.2, c0: [1, 1, 0.9], c1: GOLD, fadePow: 1.6 });
            this.accent(bx, by, bz, tier);
          });
        case "frost":
          return this.rocket(x, y, z, ICE0, ICE1, 5, 0.85, (bx, by, bz) => {
            this.fx.emitGlow({ x: bx, y: by, z: bz, life: 0.22, size: 1.2, size1: 2.2, c0: [0.9, 1, 1], c1: ICE1, fadePow: 1.6 });
            // snow confetti: drifts down slowly
            this.burst(bx, by, bz, ICE0, ICE1, 34, 2.2, -0.5, 2.4, 0.07, 1.3);
            this.accent(bx, by, bz, tier);
          });
      }
    });
  }

  /** A fire thrower throws its glowing log straight up; it bursts into embers. */
  logToss(x: number, z: number) {
    this.rocket(x, 0.9, z, EMBER0, EMBER1, 2.6, 0.45, (bx, by, bz) => {
      this.burst(bx, by, bz, EMBER0, EMBER1, 14, 2.2, -3.5, 0.8, 0.09);
      this.fx.emitGlow({ x: bx, y: by, z: bz, life: 0.14, size: 0.7, size1: 1.2, c0: [1, 0.95, 0.75], c1: FIRE0, fadePow: 1.6 });
    });
  }

  // --- sky show ------------------------------------------------------------------------------

  /** Random fireworks above (x, z) while on. */
  setShow(on: boolean, x = 0, z = 0) {
    this.show = on;
    this.showX = x;
    this.showZ = z;
  }

  private firework() {
    const [c0, c1] = SHOW[Math.floor(Math.random() * SHOW.length)];
    const x = this.showX + rnd(-3.5, 3.5);
    const z = this.showZ + rnd(-3.5, 3.5);
    const y = rnd(4.5, 7.5);
    this.fx.emitGlow({ x, y, z, life: 0.18, size: 1.0, size1: 1.8, c0: [1, 1, 0.9], c1, fadePow: 1.6 });
    this.burst(x, y, z, c0, c1, 28, rnd(2.4, 3.4), -2.2, 1.2, 0.1);
  }

  // --- petals ----------------------------------------------------------------------------------

  /** 0..1: how much petal rain falls over the board. */
  setPetals(v: number) {
    this.intensity = Math.max(0, Math.min(1, v));
  }

  private hide(i: number) {
    this.dummy.position.set(0, -50, 0);
    this.dummy.scale.setScalar(0);
    this.dummy.updateMatrix();
    this.petals.setMatrixAt(i, this.dummy.matrix);
  }

  private respawn(i: number, first: boolean) {
    this.px[i] = rnd(-4, this.areaW + 4);
    this.pz[i] = rnd(-4, this.areaH + 4);
    this.py[i] = first ? rnd(0.5, 8) : rnd(6, 9);
    this.pvy[i] = rnd(0.45, 0.95);
    this.psx[i] = rnd(-2, 2);
    this.psy[i] = rnd(-2, 2);
    this.prx[i] = rnd(0, TAU);
    this.pry[i] = rnd(0, TAU);
  }

  // --- frame -------------------------------------------------------------------------------------

  update(dt: number) {
    this.time += dt;
    // scheduled one-shots
    if (this.queue.length) {
      for (let i = this.queue.length - 1; i >= 0; i--) {
        const q = this.queue[i];
        q.t -= dt;
        if (q.t <= 0) {
          this.queue.splice(i, 1);
          q.fn();
        }
      }
    }
    if (this.show) {
      this.showAcc += dt;
      if (this.showAcc > 0.38) {
        this.showAcc = 0;
        this.firework();
      }
    }

    // petals
    const N = VictoryFX.N;
    const active = Math.floor(this.intensity * N);
    if (active === 0 && !this.petals.visible) return;
    let any = false;
    const w = wind.strengthAt(this.areaW / 2, this.areaH / 2);
    for (let i = 0; i < N; i++) {
      if (this.py[i] < 0) {
        if (i < active) this.respawn(i, true);
        else {
          this.hide(i);
          continue;
        }
      }
      this.py[i] -= this.pvy[i] * dt;
      this.px[i] += (wind.dirX * (0.5 + w * 0.7) + Math.sin(this.time * 1.3 + this.pph[i]) * 0.35) * dt;
      this.pz[i] += (wind.dirZ * (0.5 + w * 0.7) + Math.cos(this.time * 1.1 + this.pph[i]) * 0.35) * dt;
      this.prx[i] += this.psx[i] * dt;
      this.pry[i] += this.psy[i] * dt;
      if (this.py[i] < 0.04) {
        if (i < active) this.respawn(i, false);
        else {
          this.py[i] = -1;
          this.hide(i);
          continue;
        }
      }
      any = true;
      this.dummy.position.set(this.px[i], this.py[i], this.pz[i]);
      this.dummy.rotation.set(this.prx[i], this.pry[i], 0);
      this.dummy.scale.setScalar(this.psize[i]);
      this.dummy.updateMatrix();
      this.petals.setMatrixAt(i, this.dummy.matrix);
    }
    this.petals.instanceMatrix.needsUpdate = true;
    this.petals.visible = any || active > 0;
  }

  /** Restart: stop everything. */
  reset() {
    this.queue.length = 0;
    this.show = false;
    this.intensity = 0;
    for (let i = 0; i < VictoryFX.N; i++) {
      this.py[i] = -1;
      this.hide(i);
    }
    this.petals.instanceMatrix.needsUpdate = true;
    this.petals.visible = false;
  }

  dispose() {
    this.petals.geometry.dispose();
    (this.petals.material as THREE.Material).dispose();
    this.petals.dispose();
  }
}