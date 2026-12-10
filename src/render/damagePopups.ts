// GPU damage popups (Docs/damage-popups.md, Phase A).
//
// Every digit of every damage number is ONE instance of a single
// InstancedBufferGeometry: the font atlas (0-9, '!', '-') is drawn once at
// startup, and the whole animation (pop-in, float-up, billboard, fade) runs
// in the vertex shader off a single uTime uniform. 100+ simultaneous hits
// (AoE towers) stay at exactly 1 draw call with zero per-hit allocations —
// spawn() writes into preallocated Float32Arrays via a ring-buffer cursor and
// overwrites the oldest digits under extreme fire.
//
// No DOM overlays, no per-hit canvas textures: the two classic breakdown
// points of sprite/DOM damage numbers are both avoided.
import * as THREE from "three";

export const DamageType = Object.freeze({
  NORMAL: 0,
  CRIT: 1,
  FIRE: 2,
  POISON: 3,
  FROST: 4,
});

interface PopupStyle {
  color: THREE.Color;
  scale: number;
  duration: number;
  floatHeight: number;
  exclamation: boolean;
}

const POPUP_STYLES: Record<number, PopupStyle> = {
  [DamageType.NORMAL]: {
    color: new THREE.Color(0xffffff),
    scale: 0.45,
    duration: 0.75,
    floatHeight: 1.4,
    exclamation: false,
  },
  [DamageType.CRIT]: {
    color: new THREE.Color(0xffb703),
    scale: 0.72,
    duration: 0.95,
    floatHeight: 1.9,
    exclamation: true,
  },
  [DamageType.FIRE]: {
    color: new THREE.Color(0xff2a10),
    scale: 0.5,
    duration: 0.8,
    floatHeight: 1.5,
    exclamation: false,
  },
  [DamageType.POISON]: {
    color: new THREE.Color(0x70e000),
    scale: 0.42,
    duration: 0.85,
    floatHeight: 1.2,
    exclamation: false,
  },
  [DamageType.FROST]: {
    color: new THREE.Color(0x6fd2ff),
    scale: 0.5,
    duration: 0.8,
    floatHeight: 1.5,
    exclamation: false,
  },
};

const GLYPHS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "!", "-"];
const GLYPH_COUNT = GLYPHS.length;
const GLYPH_CELL = 64;
const MAX_DIGITS = 10;

export class DamagePopupSystem {
  private maxDigits: number;
  private cursor = 0;
  private elapsedTime = 0;
  // Reused scratch for the zero-GC number decomposition (no toString()).
  private _digitScratch = new Uint8Array(GLYPH_COUNT);

  private origins: Float32Array;
  private metas: Float32Array; // x: startTime, y: duration, z: glyphIndex, w: charOffsetX
  private styles: Float32Array; // rgb: color, a: baseScale
  private floats: Float32Array; // max floatHeight

  private attrOrigin: THREE.InstancedBufferAttribute;
  private attrMeta: THREE.InstancedBufferAttribute;
  private attrStyle: THREE.InstancedBufferAttribute;
  private attrFloat: THREE.InstancedBufferAttribute;

  private geometry: THREE.InstancedBufferGeometry;
  private material: THREE.ShaderMaterial;
  private atlasTexture: THREE.CanvasTexture;
  private mesh: THREE.Mesh;
  private scene: THREE.Scene;

  /**
   * @param scene target scene (kept for dispose())
   * @param maxDigits simultaneous digit slots (600 ≈ 120–150 popups)
   */
  constructor(scene: THREE.Scene, maxDigits = 600) {
    this.scene = scene;
    this.maxDigits = maxDigits;

    this.origins = new Float32Array(maxDigits * 3); // xyz world position
    this.metas = new Float32Array(maxDigits * 4);
    this.styles = new Float32Array(maxDigits * 4);
    this.floats = new Float32Array(maxDigits);

    this.atlasTexture = this._createFontAtlas();

    // Explicit InstancedBufferGeometry setup: copy the unit quad, set
    // instanceCount (defaults to Infinity!), and keep the base geometry alive
    // only until its attributes are handed over. (An InstancedMesh would also
    // upload an unused 16-float instanceMatrix per instance.)
    const base = new THREE.PlaneGeometry(1, 1);
    this.geometry = new THREE.InstancedBufferGeometry();
    this.geometry.index = base.index;
    this.geometry.setAttribute("position", base.attributes.position);
    this.geometry.setAttribute("uv", base.attributes.uv);
    this.geometry.instanceCount = maxDigits;
    base.dispose();

    this.attrOrigin = new THREE.InstancedBufferAttribute(this.origins, 3);
    this.attrMeta = new THREE.InstancedBufferAttribute(this.metas, 4);
    this.attrStyle = new THREE.InstancedBufferAttribute(this.styles, 4);
    this.attrFloat = new THREE.InstancedBufferAttribute(this.floats, 1);
    this.attrOrigin.setUsage(THREE.DynamicDrawUsage);
    this.attrMeta.setUsage(THREE.DynamicDrawUsage);
    this.attrStyle.setUsage(THREE.DynamicDrawUsage);
    this.attrFloat.setUsage(THREE.DynamicDrawUsage);

    this.geometry.setAttribute("aOrigin", this.attrOrigin);
    this.geometry.setAttribute("aMeta", this.attrMeta);
    this.geometry.setAttribute("aStyle", this.attrStyle);
    this.geometry.setAttribute("aFloat", this.attrFloat);

    this.material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uAtlas: { value: this.atlasTexture },
      },
      vertexShader: /* glsl */ `
        attribute vec3 aOrigin;
        attribute vec4 aMeta;
        attribute vec4 aStyle;
        attribute float aFloat;

        uniform float uTime;

        varying vec2 vUv;
        varying float vGlyphIndex;
        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          float age = uTime - aMeta.x;
          float duration = aMeta.y;

          // Inaktive oder abgelaufene Ziffern außerhalb des Clip-Spaces verwerfen.
          if (duration <= 0.0 || age < 0.0 || age >= duration) {
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            return;
          }

          float t = age / duration;

          // Pop-In Scale mit leichtem Overshoot, dann Ease-Out auf 1.0.
          float popIn = mix(0.4, 1.25, smoothstep(0.0, 0.14, t));
          float settle = mix(popIn, 1.0, smoothstep(0.14, 0.32, t));
          float currentScale = aStyle.a * settle;

          // Sanfte Aufwärtsbewegung (Ease-Out).
          float yOffset = (1.0 - pow(1.0 - t, 3.0)) * aFloat;

          // View-Space Billboarding: richtet jede Ziffer zur Kamera aus.
          // (Konstante Bildschirmgröße bei starkem Zoom, falls je nötig:
          //  currentScale *= -mvCenter.z * 0.08;)
          vec4 mvCenter = modelViewMatrix * vec4(aOrigin, 1.0);
          mvCenter.y += yOffset;
          mvCenter.xy += vec2(position.x + aMeta.w * 0.58, position.y) * currentScale;

          gl_Position = projectionMatrix * mvCenter;

          vUv = uv;
          vGlyphIndex = aMeta.z;
          vColor = aStyle.rgb;
          vAlpha = 1.0 - smoothstep(0.55, 1.0, t);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D uAtlas;

        varying vec2 vUv;
        varying float vGlyphIndex;
        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          // Inset PRO Glyphenzelle (nicht über den ganzen Atlas), sonst
          // clippst du bei LinearFilter die Außenkanten von "0" und "-".
          float cellWidth = 1.0 / ${GLYPH_COUNT.toFixed(1)};
          float halfTexel = 0.5 / ${(GLYPH_COUNT * GLYPH_CELL).toFixed(1)};
          float u = vGlyphIndex * cellWidth + clamp(vUv.x * cellWidth, halfTexel, cellWidth - halfTexel);
          vec4 tex = texture2D(uAtlas, vec2(u, vUv.y));

          if (tex.a < 0.05 || vAlpha <= 0.01) discard;

          // Weiße Füllung wird eingefärbt, schwarze Outline bleibt schwarz.
          gl_FragColor = vec4(vColor * tex.rgb, tex.a * vAlpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      depthTest: false,
    });

    this.mesh = new THREE.Mesh(this.geometry, this.material);
    // Popups an (0,0,0)-Origins dürfen nicht weggecullt werden.
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 999;
    this.mesh.castShadow = false;
    this.mesh.receiveShadow = false;

    scene.add(this.mesh);
  }

  /**
   * Spawnt eine Schadenszahl an einer Weltposition (Zero-GC).
   * Primitive-Koordinaten statt Vector3: kein Scratch-Mutieren, keine
   * Aliasing-Fallen. Jeder echte HP-Verlust zeigt mindestens "1".
   */
  spawn(
    x: number,
    y: number,
    z: number,
    damage: number,
    type: number = DamageType.NORMAL
  ): void {
    if (!(damage > 0)) return;
    const style = POPUP_STYLES[type] ?? POPUP_STYLES[DamageType.NORMAL];
    const displayValue = Math.max(1, Math.round(damage));
    const count = this._decomposeNumber(displayValue, style.exclamation);

    // Leichter horizontaler Versatz, damit gestapelte Treffer lesbar bleiben.
    const ox = x + (Math.random() - 0.5) * 0.55;
    const oz = z + (Math.random() - 0.5) * 0.55;

    const centerOffset = (count - 1) * 0.5;

    for (let i = 0; i < count; i++) {
      const slot = this.cursor;
      this.cursor = (this.cursor + 1) % this.maxDigits;

      const i3 = slot * 3;
      const i4 = slot * 4;

      this.origins[i3] = ox;
      this.origins[i3 + 1] = y;
      this.origins[i3 + 2] = oz;

      this.metas[i4] = this.elapsedTime;
      this.metas[i4 + 1] = style.duration;
      this.metas[i4 + 2] = this._digitScratch[i];
      this.metas[i4 + 3] = i - centerOffset;

      this.styles[i4] = style.color.r;
      this.styles[i4 + 1] = style.color.g;
      this.styles[i4 + 2] = style.color.b;
      this.styles[i4 + 3] = style.scale;

      this.floats[slot] = style.floatHeight;
    }

    // Direkt hier setzen (kein Dirty-Flag in update()): Aufrufer spawnen oft
    // NACH dem popups.update(dt)-Aufruf im Frame — so ist der Upload immer
    // im selben Render-Frame aktiv. Three.js coalesced mehrfache Flags pro
    // Frame automatisch zu einem einzigen GPU-Upload.
    this.attrOrigin.needsUpdate = true;
    this.attrMeta.needsUpdate = true;
    this.attrStyle.needsUpdate = true;
    this.attrFloat.needsUpdate = true;
  }

  /** Im Render-Loop aufrufen (setzt nur die Zeit-Uniform; Uploads laufen über spawn/reset). */
  update(dt: number): void {
    // Defensive Klemme: der Haupt-Loop deckelt dt bereits auf 0.05, hier
    // zusätzlich für jeden anderen (ungeclampften) Aufrufer — sonst
    // lässt ein Tab-Wechsel-Sprung alle frischen Popups sofort verschwinden.
    this.elapsedTime += Math.min(dt, 0.1);
    this.material.uniforms.uTime.value = this.elapsedTime;
  }

  /** Slot-State sofort leer (Restart/Map-Wechsel): sonst schweben Alt-Zahlen
   *  ~0.8 s über der leeren Karte. duration = 0 → Shader verwirft alles. */
  reset(): void {
    this.metas.fill(0);
    this.cursor = 0;
    this.attrMeta.needsUpdate = true;
  }

  dispose(): void {
    this.scene.remove(this.mesh);
    this.geometry.dispose();
    this.material.dispose();
    this.atlasTexture.dispose();
  }

  /** Zerlegt value rückwärts in Ziffern-Indizes (LSB→MSB in _digitScratch),
   *  optional mit '!' (Index 10) / '-' (Index 11) angehängt; kehrt die
   *  Reihenfolge für links-nach-rechts-Lesart. Keine Allokationen. */
  private _decomposeNumber(value: number, appendExclamation: boolean): number {
    let len = 0;
    let v = Math.abs(value);

    do {
      this._digitScratch[len++] = v % 10;
      v = (v / 10) | 0;
    } while (v > 0 && len < MAX_DIGITS);

    if (value < 0 && len < GLYPH_COUNT) {
      this._digitScratch[len++] = 11; // '-'
    }

    for (let l = 0, r = len - 1; l < r; l++, r--) {
      const tmp = this._digitScratch[l];
      this._digitScratch[l] = this._digitScratch[r];
      this._digitScratch[r] = tmp;
    }

    if (appendExclamation && len < GLYPH_COUNT) {
      this._digitScratch[len++] = 10; // '!'
    }

    return len;
  }

  /** Font-Atlas einmalig beim Start: 12 Glyphen à 64 px, schwarze Kontur
   *  (Lesbarkeit auf jedem Terrain) + weiße Füllung (Shader-Tinting). */
  private _createFontAtlas(): THREE.CanvasTexture {
    const canvas = document.createElement("canvas");
    canvas.width = GLYPH_CELL * GLYPH_COUNT;
    canvas.height = GLYPH_CELL;

    const ctx = canvas.getContext("2d")!;
    ctx.font = "900 46px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";

    for (let i = 0; i < GLYPH_COUNT; i++) {
      const cx = i * GLYPH_CELL + GLYPH_CELL * 0.5;
      const cy = GLYPH_CELL * 0.52;

      ctx.lineWidth = 7;
      ctx.strokeStyle = "#000000";
      ctx.strokeText(GLYPHS[i], cx, cy);

      ctx.fillStyle = "#ffffff";
      ctx.fillText(GLYPHS[i], cx, cy);
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = false;
    return texture;
  }
}