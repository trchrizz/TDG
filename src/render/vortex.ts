// Magic circle at the Base Core tower's feet: a glowing ground ring with
// upward light rays, like a spell being cast around the beacon.
//
// Two additive meshes parented to one group:
//   1. Ground circle — rotating magic-circle runes + pulsing outer ring.
//   2. Light rays — vertical planes with a soft vertical-fade ray shader that
//      shimmer and drift upward.
// Everything is additive with depthWrite off, and bright output pushes past
// the bloom threshold so the glow halos for free. Fades out with the run
// (hidden when the beacon breaks).
import * as THREE from "three";

export interface VortexPalette {
  /** Deep tone of the glow (ring body / ray base). */
  deep: [number, number, number];
  /** Bright tone (ring rim / ray tips). */
  bright: [number, number, number];
}

/** Hell-green spell circle around the beacon tower. */
export const VORTEX_BEACON: VortexPalette = {
  deep: [0.25, 1.0, 0.42],
  bright: [0.85, 1.0, 0.88],
};

/** Red summoning circle at the enemy spawn cave. */
export const VORTEX_SPAWN: VortexPalette = {
  deep: [1.0, 0.2, 0.16],
  bright: [1.0, 0.8, 0.72],
};

export interface Vortex {
  mesh: THREE.Group;
  /** Drive per frame with scene time. */
  update: (time: number) => void;
  /** 0..1 fade (mirrors the shrine lives ratio); 0 hides it entirely. */
  setIntensity: (ratio: number) => void;
  /** 0..1: the spell pinches together to a point, spins up and brightens (victory: the cave is sealed). */
  setPull: (pull: number) => void;
}

// ---------------------------------------------------------------------------
// Ground magic circle
// ---------------------------------------------------------------------------

const CIRCLE_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const CIRCLE_FRAG = /* glsl */ `
uniform float uTime;
uniform float uIntensity;
uniform vec3 uDeep;
uniform vec3 uBright;
varying vec2 vUv;

void main() {
  // CircleGeometry UVs are centered at (0.5, 0.5); work in polar space.
  vec2 c = vUv - 0.5;
  float r = length(c) * 2.0;          // 0 center .. 1 rim
  float ang = atan(c.y, c.x);

  // Outer boundary ring with a bright rim.
  float rim = smoothstep(0.86, 0.94, r) * (1.0 - smoothstep(0.96, 1.0, r));

  // Inner rune ring: dashes rotating one way.
  float inner = smoothstep(0.58, 0.64, r) * (1.0 - smoothstep(0.72, 0.78, r));
  float dashes = step(0.35, fract(ang * 3.8197 + uTime * 0.35)); // 12 spokes
  inner *= dashes;

  // Faint counter-rotating inner sigil ring.
  float sigil = smoothstep(0.3, 0.34, r) * (1.0 - smoothstep(0.4, 0.44, r));
  sigil *= step(0.5, fract(-ang * 2.5465 - uTime * 0.22)); // 8 spokes

  // Slow radial pulse sweeping outward.
  float pulse = 0.6 + 0.4 * sin(r * 12.0 - uTime * 2.2);

  float glow = (rim * 1.0 + inner * 0.8 + sigil * 0.5) * pulse;
  glow *= 1.0 - smoothstep(0.95, 1.0, r); // fade at the very edge

  vec3 col = mix(uDeep, uBright, rim * 0.6);
  float a = clamp(glow, 0.0, 1.0) * uIntensity;
  gl_FragColor = vec4(col * (0.7 + glow * 1.3), a);
}
`;

// ---------------------------------------------------------------------------
// Upward light rays
// ---------------------------------------------------------------------------

const RAY_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const RAY_FRAG = /* glsl */ `
uniform float uTime;
uniform float uIntensity;
uniform float uPhase;
uniform vec3 uDeep;
uniform vec3 uBright;
varying vec2 vUv;

void main() {
  // vUv.y: 0 bottom .. 1 top. Rays are strongest at the ground and fade out
  // upward; u (around/along the plane) drives the shimmer.
  float up = vUv.y;
  float vertical = pow(1.0 - up, 1.6);            // bright at the base
  float horizontal = smoothstep(0.0, 0.25, vUv.x) * (1.0 - smoothstep(0.75, 1.0, vUv.x));

  // Upward drift: bright bands climb the ray over time.
  float climb = sin(up * 14.0 - uTime * 3.2 + uPhase) * 0.5 + 0.5;
  float bands = 0.55 + 0.45 * pow(climb, 2.0);

  // Per-ray flicker so neighbouring rays pulse out of sync.
  float flicker = 0.75 + 0.25 * sin(uTime * 2.6 + uPhase * 3.1);

  float a = vertical * horizontal * bands * flicker * uIntensity;
  vec3 col = mix(uDeep, uBright, vertical * 0.6);
  gl_FragColor = vec4(col * (0.8 + bands * 0.8), a);
}
`;

const RAY_COUNT = 10;
const RAY_HEIGHT = 1.5;
const RAY_WIDTH = 0.16;
const RING_RADIUS = 0.95;

export function createVortex(palette: VortexPalette = VORTEX_BEACON): Vortex {
  const group = new THREE.Group();
  const deep = new THREE.Color(...palette.deep);
  const bright = new THREE.Color(...palette.bright);

  const circleUniforms = {
    uTime: { value: 0 },
    uIntensity: { value: 1 },
    uDeep: { value: deep },
    uBright: { value: bright },
  };
  const circleMat = new THREE.ShaderMaterial({
    uniforms: circleUniforms,
    vertexShader: CIRCLE_VERT,
    fragmentShader: CIRCLE_FRAG,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const circle = new THREE.Mesh(new THREE.CircleGeometry(RING_RADIUS, 48), circleMat);
  circle.rotation.x = -Math.PI / 2; // lie flat on the ground
  circle.position.y = 0.06; // just above the road slabs
  circle.renderOrder = 10;
  group.add(circle);

  // Vertical ray planes arranged in a ring around the tower.
  const rayUniforms: { uTime: { value: number }; uIntensity: { value: number }; uPhase: { value: number } }[] = [];
  const rayGeo = new THREE.PlaneGeometry(RAY_WIDTH, RAY_HEIGHT);
  rayGeo.translate(0, RAY_HEIGHT / 2, 0); // pivot at the bottom so rays grow from the ground
  for (let i = 0; i < RAY_COUNT; i++) {
    const uniforms = {
      uTime: { value: 0 },
      uIntensity: { value: 1 },
      uPhase: { value: (i / RAY_COUNT) * Math.PI * 2 },
      uDeep: { value: deep },
      uBright: { value: bright },
    };
    rayUniforms.push(uniforms);
    const mat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: RAY_VERT,
      fragmentShader: RAY_FRAG,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const ray = new THREE.Mesh(rayGeo, mat);
    const a = (i / RAY_COUNT) * Math.PI * 2;
    ray.position.set(Math.cos(a) * (RING_RADIUS - 0.12), 0.05, Math.sin(a) * (RING_RADIUS - 0.12));
    ray.rotation.y = -a + Math.PI / 2; // face outward from the circle center
    ray.renderOrder = 11;
    group.add(ray);
  }

  let intensity = 1;
  let pull = 0;

  return {
    mesh: group,
    update(time) {
      circleUniforms.uTime.value = time;
      const boost = intensity * (1 + pull * 2.5);
      circleUniforms.uIntensity.value = boost;
      for (const u of rayUniforms) {
        u.uTime.value = time;
        u.uIntensity.value = boost;
      }
      // The whole spell breathes: rays grow/shrink slightly, circle rotates. While pulled it pinches
      // to a point (xz), the rays stretch tall and it spins up.
      const k = Math.max(0.02, 1 - pull * pull);
      const s = (1 + 0.06 * Math.sin(time * 1.7)) * k;
      group.scale.set(s, (1 + 0.12 * Math.sin(time * 1.7 + 1.2)) * (1 + pull * 1.2), s);
      group.rotation.y = time * 0.15 + pull * pull * 9;
      group.visible = intensity > 0.01;
    },
    setIntensity(ratio) {
      intensity = Math.max(0, Math.min(1, ratio));
    },
    setPull(p) {
      pull = Math.max(0, Math.min(1, p));
    },
  };
}