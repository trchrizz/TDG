// GPU damage popups v2.
//
// Same architecture as before: every digit is ONE instance of a single
// InstancedBufferGeometry, all animation runs in the vertex shader off one
// uTime uniform, 1 draw call, zero per-hit allocations. What changed:
//
//   look      signed-distance-field glyphs: razor sharp at any zoom, tinted
//             outline, soft drop shadow, vertical gradient fill, type glow
//   motion    per-type animation in the shader: crit shake + heartbeat +
//             white-hot flash, fire flicker gradient, frost shimmer, poison
//             wobble; digits pop in one after another; sideways arc + tilt
//   numbers   12 500 -> "12.5K", 1 200 000 -> "1.2M"; "+" prefix for HEAL/GOLD
//   DoT       spawnFor(): first hit shows at once, further ticks on the same
//             target are summed into one number per interval (no digit spam)
//   matchup   spawn()'s optional effectiveness cue (beforeScaling Step 7):
//             super-effective hits land bigger + white-hot, resisted hits
//             smaller + desaturated — element color/motion stay intact
//   robust    overwriting the ring buffer kills the WHOLE old number instead
//             of leaving "35" -> "5"; colors are output-space correct
//   scale     constant on-screen size (perspective compensation) + user scale
//
// API is a superset of v1: constructor(scene, maxDigits), spawn(), update(),
// reset(), dispose(), DamageType.
//
// NOTE: the material is raw GLSL (WebGL only), isolated in createPopupMaterial().
// For WebGPURenderer, replace that one function with a TSL node material.
import * as THREE from "three";

export const DamageType = Object.freeze({
  NORMAL: 0,
  CRIT: 1,
  FIRE: 2,
  POISON: 3,
  FROST: 4,
  HEAL: 5,
  GOLD: 6,
});

interface PopupStyle {
  color: THREE.Color;
  scale: number;
  duration: number;
  floatHeight: number;
  drift: number; // sideways arc amplitude (view units)
  exclamation: boolean;
  plus: boolean;
}

const POPUP_STYLES: Record<number, PopupStyle> = {
  [DamageType.NORMAL]: { color: new THREE.Color(0xffffff), scale: 0.45, duration: 0.8, floatHeight: 1.3, drift: 0.35, exclamation: false, plus: false },
  [DamageType.CRIT]: { color: new THREE.Color(0xffb703), scale: 0.82, duration: 1.05, floatHeight: 1.9, drift: 0.5, exclamation: true, plus: false },
  [DamageType.FIRE]: { color: new THREE.Color(0xff6a10), scale: 0.5, duration: 0.85, floatHeight: 1.5, drift: 0.25, exclamation: false, plus: false },
  [DamageType.POISON]: { color: new THREE.Color(0x7fe300), scale: 0.42, duration: 0.9, floatHeight: 1.2, drift: 0.3, exclamation: false, plus: false },
  [DamageType.FROST]: { color: new THREE.Color(0x6fd2ff), scale: 0.5, duration: 0.85, floatHeight: 1.4, drift: 0.25, exclamation: false, plus: false },
  [DamageType.HEAL]: { color: new THREE.Color(0x4ade80), scale: 0.5, duration: 0.95, floatHeight: 1.3, drift: 0.15, exclamation: false, plus: true },
  [DamageType.GOLD]: { color: new THREE.Color(0xffd34e), scale: 0.45, duration: 0.9, floatHeight: 1.6, drift: 0.1, exclamation: false, plus: true },
};

// Glyph indices: 0-9 digits, then:
// index 11 ("-") is reserved but unused: spawn() rejects damage <= 0
const G_EXCL = 10, G_K = 12, G_M = 13, G_DOT = 14, G_PLUS = 15;
const GLYPHS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "!", "-", "K", "M", ".", "+"];
const GLYPH_COUNT = GLYPHS.length;
const GLYPH_CELL = 64;
const SDF_RADIUS = 10; // px of distance stored on each side of the outline
const SCRATCH = 16;
// horizontal advance per glyph, in quad widths: proportional spacing, so "1" and "." sit tight
const ADVANCE = [0.6, 0.46, 0.58, 0.58, 0.6, 0.58, 0.6, 0.54, 0.6, 0.6, 0.42, 0.5, 0.64, 0.74, 0.3, 0.58];
const AGG_SLOTS = 256;

export class DamagePopupSystem {
  private maxDigits: number;
  private cursor = 0;
  private elapsedTime = 0;
  private _digitScratch = new Uint8Array(SCRATCH);

  private origins: Float32Array;
  private metas: Float32Array; // x: startTime, y: duration, z: glyphIndex, w: charOffsetX
  private styles: Float32Array; // rgb: color, a: baseScale
  private extras: Float32Array; // x: type, y: seed, z: rank (digit index), w: digit count
  private motions: Float32Array; // x: floatHeight, y: drift
  private popIdx: Uint8Array; // digit index inside its popup (for whole-number eviction)
  private popLen: Uint8Array; // digit count of its popup

  // DoT aggregation (fixed table, no allocations): key = targetId * 8 + type + 1
  private aggKey = new Int32Array(AGG_SLOTS);
  private aggAcc = new Float32Array(AGG_SLOTS);
  private aggDue = new Float32Array(AGG_SLOTS);
  private aggX = new Float32Array(AGG_SLOTS);
  private aggY = new Float32Array(AGG_SLOTS);
  private aggZ = new Float32Array(AGG_SLOTS);
  private aggType = new Uint8Array(AGG_SLOTS);
  private aggInterval = new Float32Array(AGG_SLOTS);

  private attrOrigin: THREE.InstancedBufferAttribute;
  private attrMeta: THREE.InstancedBufferAttribute;
  private attrStyle: THREE.InstancedBufferAttribute;
  private attrExtra: THREE.InstancedBufferAttribute;
  private attrMotion: THREE.InstancedBufferAttribute;

  private geometry: THREE.InstancedBufferGeometry;
  private material: THREE.ShaderMaterial;
  private atlasTexture: THREE.CanvasTexture;
  private mesh: THREE.Mesh;
  private scene: THREE.Scene;

  /**
   * @param scene target scene (kept for dispose())
   * @param maxDigits simultaneous digit slots (600 ~ 120-150 popups)
   */
  constructor(scene: THREE.Scene, maxDigits = 600) {
    this.scene = scene;
    this.maxDigits = Math.max(SCRATCH, maxDigits);
    const n = this.maxDigits;

    this.origins = new Float32Array(n * 3);
    this.metas = new Float32Array(n * 4);
    this.styles = new Float32Array(n * 4);
    this.extras = new Float32Array(n * 4);
    this.motions = new Float32Array(n * 2);
    this.popIdx = new Uint8Array(n);
    this.popLen = new Uint8Array(n);

    this.atlasTexture = createSdfAtlas();

    // InstancedBufferGeometry: copy the unit quad, set instanceCount (defaults
    // to Infinity!) and hand the quad's attributes over.
    const base = new THREE.PlaneGeometry(1, 1);
    this.geometry = new THREE.InstancedBufferGeometry();
    this.geometry.index = base.index;
    this.geometry.setAttribute("position", base.attributes.position);
    this.geometry.setAttribute("uv", base.attributes.uv);
    this.geometry.instanceCount = n;
    base.dispose();

    this.attrOrigin = new THREE.InstancedBufferAttribute(this.origins, 3);
    this.attrMeta = new THREE.InstancedBufferAttribute(this.metas, 4);
    this.attrStyle = new THREE.InstancedBufferAttribute(this.styles, 4);
    this.attrExtra = new THREE.InstancedBufferAttribute(this.extras, 4);
    this.attrMotion = new THREE.InstancedBufferAttribute(this.motions, 2);
    for (const a of [this.attrOrigin, this.attrMeta, this.attrStyle, this.attrExtra, this.attrMotion]) {
      a.setUsage(THREE.DynamicDrawUsage);
    }
    this.geometry.setAttribute("aOrigin", this.attrOrigin);
    this.geometry.setAttribute("aMeta", this.attrMeta);
    this.geometry.setAttribute("aStyle", this.attrStyle);
    this.geometry.setAttribute("aExtra", this.attrExtra);
    this.geometry.setAttribute("aMotion", this.attrMotion);

    this.material = createPopupMaterial(this.atlasTexture);

    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.mesh.frustumCulled = false; // popups at (0,0,0)-ish origins must not be culled
    this.mesh.renderOrder = 999;
    this.mesh.castShadow = false;
    this.mesh.receiveShadow = false;
    scene.add(this.mesh);
  }

  /** Multiplies every popup (accessibility / user setting). Default 1. */
  setScale(s: number): void {
    this.material.uniforms.uScale.value = s;
  }

  /**
   * 0 = popups keep their WORLD size (shrink when the camera zooms out),
   * 1 = constant SCREEN size. Default 0.6: readable at any zoom without
   * looking glued to the glass.
   */
  setPerspectiveCompensation(p: number): void {
    this.material.uniforms.uPersp.value = p;
  }

  /**
   * Spawns a damage number at a world position (zero-GC). Every real HP loss
   * shows at least "1".
   *
   * `effectiveness` is the beforeScaling Step 7 matchup cue forwarded from
   * applyHit (1 = super-effective, -1 = resisted, 0 = neutral / no info):
   * super hits land bigger and white-hot, resisted hits smaller and
   * desaturated. The element type (color identity + shader motion) is kept,
   * and the shared POPUP_STYLES table is never mutated — the modulation is
   * computed per popup into locals.
   */
  spawn(
    x: number,
    y: number,
    z: number,
    damage: number,
    type: number = DamageType.NORMAL,
    effectiveness: -1 | 0 | 1 = 0
  ): void {
    if (!(damage > 0)) return;
    const style = POPUP_STYLES[type] ?? POPUP_STYLES[DamageType.NORMAL];
    const t = POPUP_STYLES[type] ? type : DamageType.NORMAL;
    const count = this._format(Math.max(1, Math.round(damage)), style);

    // Matchup modulation (Step 7): locals only — the style table stays shared.
    let scale = style.scale;
    let duration = style.duration;
    let cr = style.color.r;
    let cg = style.color.g;
    let cb = style.color.b;
    if (effectiveness === 1) {
      scale *= 1.3;
      duration *= 1.1;
      cr = cr * 0.65 + 0.35; // lift toward white-hot
      cg = cg * 0.65 + 0.35;
      cb = cb * 0.65 + 0.35;
    } else if (effectiveness === -1) {
      scale *= 0.7;
      duration *= 0.9;
      const lum = cr * 0.3 + cg * 0.59 + cb * 0.11; // desaturate toward gray
      cr = cr * 0.4 + lum * 0.6;
      cg = cg * 0.4 + lum * 0.6;
      cb = cb * 0.4 + lum * 0.6;
    }

    const seed = Math.random();
    const ox = x + (Math.random() - 0.5) * 0.4;
    const oz = z + (Math.random() - 0.5) * 0.4;
    let total = 0;
    for (let i = 0; i < count; i++) total += ADVANCE[this._digitScratch[i]];
    let penX = -total * 0.5;

    for (let i = 0; i < count; i++) {
      const adv = ADVANCE[this._digitScratch[i]];
      const slot = this.cursor;
      this._evict(slot);
      this.cursor = (this.cursor + 1) % this.maxDigits;

      const i2 = slot * 2;
      const i3 = slot * 3;
      const i4 = slot * 4;

      this.origins[i3] = ox;
      this.origins[i3 + 1] = y;
      this.origins[i3 + 2] = oz;

      this.metas[i4] = this.elapsedTime;
      this.metas[i4 + 1] = duration;
      this.metas[i4 + 2] = this._digitScratch[i];
      this.metas[i4 + 3] = penX + adv * 0.5; // centre of this glyph, in quad widths
      penX += adv;

      this.styles[i4] = cr;
      this.styles[i4 + 1] = cg;
      this.styles[i4 + 2] = cb;
      this.styles[i4 + 3] = scale;

      this.extras[i4] = t;
      this.extras[i4 + 1] = seed;
      this.extras[i4 + 2] = i;
      this.extras[i4 + 3] = count;

      this.motions[i2] = style.floatHeight;
      this.motions[i2 + 1] = style.drift;

      this.popIdx[slot] = i;
      this.popLen[slot] = count;
    }

    // Set here, not in update(): callers often spawn AFTER update() in a frame.
    this.attrOrigin.needsUpdate = true;
    this.attrMeta.needsUpdate = true;
    this.attrStyle.needsUpdate = true;
    this.attrExtra.needsUpdate = true;
    this.attrMotion.needsUpdate = true;
  }

  /**
   * Damage-over-time friendly spawn. The first hit on a target shows at once;
   * further hits on the same target (same type) within `interval` seconds are
   * summed and shown as ONE number when the interval is over. Use spawn() for
   * crits, they should never be merged.
   */
  spawnFor(
    targetId: number,
    x: number,
    y: number,
    z: number,
    damage: number,
    type: number = DamageType.NORMAL,
    interval = 0.22
  ): void {
    if (!(damage > 0)) return;
    const key = targetId * 8 + type + 1;
    let free = -1;
    for (let i = 0; i < AGG_SLOTS; i++) {
      const k = this.aggKey[i];
      if (k === key) {
        if (this.elapsedTime >= this.aggDue[i] && this.aggAcc[i] === 0) {
          // cooldown over and nothing pending: show immediately, restart cooldown
          this.spawn(x, y, z, damage, type);
          this.aggDue[i] = this.elapsedTime + interval;
        } else {
          this.aggAcc[i] += damage;
          this.aggX[i] = x;
          this.aggY[i] = y;
          this.aggZ[i] = z;
        }
        return;
      }
      if (k === 0 && free < 0) free = i;
    }
    this.spawn(x, y, z, damage, type);
    if (free >= 0) {
      this.aggKey[free] = key;
      this.aggAcc[free] = 0;
      this.aggDue[free] = this.elapsedTime + interval;
      this.aggInterval[free] = interval;
      this.aggType[free] = type;
      this.aggX[free] = x;
      this.aggY[free] = y;
      this.aggZ[free] = z;
    }
  }

  /** Call every frame (advances time, flushes merged DoT numbers). */
  update(dt: number): void {
    // Defensive clamp: a tab-switch jump must not make fresh popups vanish.
    this.elapsedTime += Math.min(dt, 0.1);
    this.material.uniforms.uTime.value = this.elapsedTime;

    for (let i = 0; i < AGG_SLOTS; i++) {
      const k = this.aggKey[i];
      if (k === 0 || this.elapsedTime < this.aggDue[i]) continue;
      if (this.aggAcc[i] > 0) {
        this.spawn(this.aggX[i], this.aggY[i], this.aggZ[i], this.aggAcc[i], this.aggType[i]);
        this.aggAcc[i] = 0;
        this.aggDue[i] = this.elapsedTime + this.aggInterval[i];
      } else if (this.elapsedTime > this.aggDue[i] + 1.0) {
        this.aggKey[i] = 0; // idle for a second: free the slot
      }
    }
  }

  /** Restart / map change: clear all slots and pending merges at once. */
  reset(): void {
    this.metas.fill(0);
    this.cursor = 0;
    this.aggKey.fill(0);
    this.aggAcc.fill(0);
    this.attrMeta.needsUpdate = true;
  }

  dispose(): void {
    this.scene.remove(this.mesh);
    this.geometry.dispose();
    this.material.dispose();
    this.atlasTexture.dispose();
  }

  // When the ring buffer wraps onto a slot that still shows part of an older
  // number, kill the rest of that number too (otherwise "35" would shrink to "5").
  private _evict(slot: number): void {
    const i4 = slot * 4;
    const dur = this.metas[i4 + 1];
    if (dur <= 0) return;
    if (this.elapsedTime - this.metas[i4] >= dur) return; // already gone
    const k = this.popIdx[slot];
    const len = this.popLen[slot];
    const n = this.maxDigits;
    const first = (slot - k + n) % n;
    for (let j = 0; j < len; j++) {
      const s2 = (first + j) % n;
      if (s2 !== slot) this.metas[s2 * 4 + 1] = 0;
    }
  }

  /**
   * Writes the glyph indices for `value` into _digitScratch, left to right,
   * and returns their count. Large numbers are compacted (12.5K, 1.2M).
   * No allocations, no toString().
   */
  private _format(value: number, style: PopupStyle): number {
    const s = this._digitScratch;
    let len = 0;
    if (style.plus) s[len++] = G_PLUS;

    let v = value;
    let suffix = 0;
    if (v >= 1e6) {
      v /= 1e6;
      suffix = G_M;
    } else if (v >= 1e4) {
      v /= 1e3;
      suffix = G_K;
    }

    const whole = Math.floor(v);
    const start = len;
    let w = whole;
    let digits = 0;
    do {
      s[len++] = w % 10;
      w = (w / 10) | 0;
      digits++;
    } while (w > 0 && digits < 7);
    for (let l = start, r = len - 1; l < r; l++, r--) {
      const tmp = s[l];
      s[l] = s[r];
      s[r] = tmp;
    }

    if (suffix) {
      const dec = whole < 100 ? Math.floor((v - whole) * 10) : 0;
      if (dec > 0) {
        s[len++] = G_DOT;
        s[len++] = dec;
      }
      s[len++] = suffix;
    }
    if (style.exclamation) s[len++] = G_EXCL;
    return len;
  }
}

// ---------------------------------------------------------------------------
// Signed-distance-field font atlas (generated once at startup)
// ---------------------------------------------------------------------------

const INF = 1e20;

// 1-D squared distance transform (Felzenszwalb & Huttenlocher), in place on a
// strided slice of `grid`.
function edt1d(grid: Float32Array, offset: number, stride: number, length: number, f: Float64Array, v: Uint16Array, z: Float64Array) {
  v[0] = 0;
  z[0] = -INF;
  z[1] = INF;
  f[0] = grid[offset];
  for (let q = 1, k = 0, s = 0; q < length; q++) {
    f[q] = grid[offset + q * stride];
    const q2 = q * q;
    do {
      const r = v[k];
      s = (f[q] - f[r] + q2 - r * r) / (q - r) / 2;
    } while (s <= z[k] && --k > -1);
    k++;
    v[k] = q;
    z[k] = s;
    z[k + 1] = INF;
  }
  for (let q = 0, k = 0; q < length; q++) {
    while (z[k + 1] < q) k++;
    const r = v[k];
    const qr = q - r;
    grid[offset + q * stride] = f[r] + qr * qr;
  }
}

function edt2d(grid: Float32Array, n: number, f: Float64Array, v: Uint16Array, z: Float64Array) {
  for (let x = 0; x < n; x++) edt1d(grid, x, n, n, f, v, z);
  for (let y = 0; y < n; y++) edt1d(grid, y * n, 1, n, f, v, z);
}

function createSdfAtlas(): THREE.CanvasTexture {
  const W = GLYPH_CELL * GLYPH_COUNT;
  const H = GLYPH_CELL;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;

  ctx.clearRect(0, 0, W, H);
  ctx.font = "900 40px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ffffff";
  for (let i = 0; i < GLYPH_COUNT; i++) {
    ctx.fillText(GLYPHS[i], i * GLYPH_CELL + GLYPH_CELL * 0.5, GLYPH_CELL * 0.54);
  }
  const src = ctx.getImageData(0, 0, W, H).data;

  const n = GLYPH_CELL;
  const outer = new Float32Array(n * n);
  const inner = new Float32Array(n * n);
  const f = new Float64Array(n);
  const v = new Uint16Array(n);
  const z = new Float64Array(n + 1);
  const out = ctx.createImageData(W, H);

  for (let cell = 0; cell < GLYPH_COUNT; cell++) {
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        const a = src[(y * W + cell * n + x) * 4 + 3] / 255;
        const i = y * n + x;
        if (a === 1) {
          outer[i] = 0;
          inner[i] = INF;
        } else if (a === 0) {
          outer[i] = INF;
          inner[i] = 0;
        } else {
          const d = 0.5 - a; // sub-pixel edge from the anti-aliased coverage
          outer[i] = d > 0 ? d * d : 0;
          inner[i] = d < 0 ? d * d : 0;
        }
      }
    }
    edt2d(outer, n, f, v, z);
    edt2d(inner, n, f, v, z);
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        const i = y * n + x;
        const dist = Math.sqrt(outer[i]) - Math.sqrt(inner[i]); // > 0 outside
        const value = Math.min(1, Math.max(0, 0.5 - dist / (2 * SDF_RADIUS)));
        const o = (y * W + cell * n + x) * 4;
        const b = Math.round(value * 255);
        out.data[o] = b;
        out.data[o + 1] = b;
        out.data[o + 2] = b;
        out.data[o + 3] = 255;
      }
    }
  }
  ctx.putImageData(out, 0, 0);

  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  texture.colorSpace = THREE.NoColorSpace; // distance data, not color
  return texture;
}

// ---------------------------------------------------------------------------
// Material (WebGL / GLSL). The only renderer-specific part of this file.
// ---------------------------------------------------------------------------

function createPopupMaterial(atlas: THREE.Texture): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uAtlas: { value: atlas },
      uScale: { value: 1 },
      uPersp: { value: 0.6 },
    },
    vertexShader: /* glsl */ `
      attribute vec3 aOrigin;
      attribute vec4 aMeta;   // x start, y duration, z glyph, w glyph centre offset (quad widths)
      attribute vec4 aStyle;  // rgb color, a base scale
      attribute vec4 aExtra;  // x type, y seed, z rank, w count
      attribute vec2 aMotion; // x float height, y sideways drift

      uniform float uTime;
      uniform float uScale;
      uniform float uPersp;

      varying vec2 vUv;
      varying float vGlyph;
      varying vec3 vColor;
      varying float vAlpha;
      varying float vType;
      varying float vAge;
      varying float vT;
      varying float vRank;
      varying float vSeed;

      void main() {
        float type = aExtra.x;
        float seed = aExtra.y;
        float rank = aExtra.z;
        float duration = aMeta.y;
        // digits pop in one after another
        float age = uTime - aMeta.x - rank * 0.022;

        if (duration <= 0.0 || age < 0.0 || age >= duration) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          return;
        }
        float t = age / duration;
        bool isCrit = abs(type - 1.0) < 0.5;
        bool isFire = abs(type - 2.0) < 0.5;
        bool isPoison = abs(type - 3.0) < 0.5;
        bool isFrost = abs(type - 4.0) < 0.5;

        // pop-in with overshoot (crit: bigger and punchier), settle, shrink out
        float from = isCrit ? 0.2 : 0.4;
        float peak = isCrit ? 1.65 : 1.25;
        float popIn = mix(from, peak, smoothstep(0.0, 0.12, t));
        float settle = mix(popIn, 1.0, smoothstep(0.12, 0.30, t));
        if (isCrit) settle *= 1.0 + 0.06 * sin(age * 22.0) * (1.0 - t); // heartbeat
        float endShrink = 1.0 - 0.25 * smoothstep(0.8, 1.0, t);
        float scale = aStyle.a * settle * endShrink * uScale;

        // rise (ease-out, tiny sag at the end) + sideways arc
        float rise = 1.0 - pow(1.0 - t, 3.0);
        float yOff = rise * aMotion.x - t * t * 0.12 * aMotion.x;
        float xOff = (seed - 0.5) * 2.0 * aMotion.y * rise;

        vec2 jitter = vec2(0.0);
        if (isCrit) {
          float k = 1.0 - smoothstep(0.0, 0.2, t);
          jitter = vec2(sin(age * 95.0 + rank * 4.0), cos(age * 110.0 + rank * 3.0)) * 0.05 * k;
        } else if (isFire) {
          jitter = vec2(sin(age * 24.0 + rank * 2.0 + seed * 6.0) * 0.015, abs(sin(age * 15.0 + seed * 9.0)) * 0.04);
        } else if (isPoison) {
          xOff += sin(age * 8.0 + rank * 1.2 + seed * 6.28) * 0.06 * rise;
        } else if (isFrost) {
          jitter = vec2(sin(age * 40.0 + rank) * 0.006, 0.0);
        }

        // tilt the whole number a little, straightening out as it rises
        float rot = (seed - 0.5) * (isCrit ? 0.5 : 0.28) * (1.0 - 0.6 * smoothstep(0.0, 0.4, t));
        float cr = cos(rot);
        float sr = sin(rot);
        vec2 q = vec2(position.x + aMeta.w, position.y);
        vec2 rq = vec2(cr * q.x - sr * q.y, sr * q.x + cr * q.y);

        vec4 mv = modelViewMatrix * vec4(aOrigin, 1.0);
        // perspective compensation: 0 = world size, 1 = constant screen size
        float persp = clamp(pow(max(0.001, -mv.z) / 24.0, uPersp), 0.5, 2.5);
        mv.xy += rq * scale * persp + (vec2(xOff, yOff) + jitter) * persp;
        gl_Position = projectionMatrix * mv;

        vUv = uv;
        vGlyph = aMeta.z;
        vColor = aStyle.rgb;
        vAlpha = 1.0 - smoothstep(0.6, 1.0, t);
        vType = type;
        vAge = age;
        vT = t;
        vRank = rank;
        vSeed = seed;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uAtlas;

      varying vec2 vUv;
      varying float vGlyph;
      varying vec3 vColor;
      varying float vAlpha;
      varying float vType;
      varying float vAge;
      varying float vT;
      varying float vRank;
      varying float vSeed;

      const float GLYPHS = ${GLYPH_COUNT.toFixed(1)};
      const float CELL = ${GLYPH_CELL.toFixed(1)};
      // distance stored per side is ${SDF_RADIUS}px: this edge is ~4px outside the glyph
      const float OUTLINE_EDGE = 0.30;

      float sdf(vec2 uv) {
        float cellW = 1.0 / GLYPHS;
        float ht = 0.5 / (GLYPHS * CELL);
        float u = vGlyph * cellW + clamp(uv.x * cellW, ht, cellW - ht);
        float v = clamp(uv.y, 0.5 / CELL, 1.0 - 0.5 / CELL);
        return texture2D(uAtlas, vec2(u, v)).r;
      }

      void main() {
        bool isCrit = abs(vType - 1.0) < 0.5;
        bool isFire = abs(vType - 2.0) < 0.5;
        bool isPoison = abs(vType - 3.0) < 0.5;
        bool isFrost = abs(vType - 4.0) < 0.5;

        float d = sdf(vUv);
        float aa = max(fwidth(d) * 0.75, 0.004);
        float fill = smoothstep(0.5 - aa, 0.5 + aa, d);
        float outline = smoothstep(OUTLINE_EDGE - aa, OUTLINE_EDGE + aa, d);
        // soft drop shadow, down and to the right
        float shadow = smoothstep(0.30, 0.42, sdf(vUv + vec2(-0.04, 0.05))) * 0.5;

        // fill color: vertical gradient + per-type effect
        vec3 base = vColor;
        vec3 fillCol = mix(base * 0.78, mix(base, vec3(1.0), 0.35), vUv.y);
        if (isFire) {
          float fl = 0.5 + 0.5 * sin(vAge * 14.0 + vUv.y * 4.0 + vSeed * 6.0);
          fillCol = mix(vec3(1.0, 0.15, 0.03), vec3(1.0, 0.85, 0.25), clamp(vUv.y * 0.9 + fl * 0.25, 0.0, 1.0));
        } else if (isFrost) {
          fillCol = mix(base * 0.75, vec3(0.9, 0.98, 1.0), vUv.y);
          float sh = smoothstep(0.92, 1.0, sin((vUv.x + vAge * 2.2 + vRank * 0.37) * 5.0));
          fillCol = mix(fillCol, vec3(1.0), sh * 0.8);
        } else if (isCrit) {
          fillCol = mix(base * 0.8, vec3(1.0, 0.97, 0.7), vUv.y);
          float flash = 1.0 - smoothstep(0.0, 0.22, vT); // white-hot at the moment of impact
          fillCol = mix(fillCol, vec3(1.0), flash * 0.85);
        } else if (isPoison) {
          fillCol = mix(base * 0.7, vec3(0.8, 1.0, 0.3), vUv.y);
        }

        vec3 outCol = mix(vec3(0.02), base * 0.2, 0.7);
        vec3 rgb = mix(vec3(0.0), outCol, outline);
        rgb = mix(rgb, fillCol, fill);
        float a = max(outline, shadow);

        // glow halo for the loud types
        float glowAmt = (isCrit ? 0.7 : (isFire || isFrost) ? 0.35 : 0.0) * (1.0 - vT);
        if (glowAmt > 0.0) {
          float g = smoothstep(0.05, 0.4, d) * glowAmt;
          rgb += base * g * 0.6;
          a = max(a, g * 0.5);
        }

        a *= vAlpha;
        if (a < 0.01) discard;
        gl_FragColor = vec4(rgb, a);
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    depthWrite: false,
    depthTest: false,
  });
}