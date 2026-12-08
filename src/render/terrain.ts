import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { MapDef } from "../data/types.ts";
import type { RiverBuildResult } from "./river.ts";
import { EXT_BED_Y, EXT_WATER_Y } from "./river.ts";
import { colorizeGeometry, makeBirchTree, makeOakTree, makePeak, makePineTree } from "./mountains.ts";
import { SwayInstances } from "./ambient.ts";
import { nearRuin, ruinSites } from "./ruins.ts";

// ---------------------------------------------------------------------------
// Backdrop: everything that makes the board sit *in* a world.
//
//   terrain   one continuous heightfield around the board (meadow -> forest
//             floor -> rock -> snow), a river valley, hazy rim
//   peaks     distant snow-capped ranges that fade into the fog
//   forest    ~500 instanced trees (4 draw calls, no shadows)
//   sky       gradient dome with sun glow + low-poly clouds
//   detail    grass tufts + wild flowers on and around the board
//
// Only standard materials and vertex colors: renders unchanged on WebGL2 and
// on WebGPURenderer later.
// ---------------------------------------------------------------------------

export const SKY_HORIZON = 0xb9d3e6; // also the fog + scene.background color
export const SKY_ZENITH = 0x5b95d0;
export const SUN_OFFSET = new THREE.Vector3(8, 18, 8); // same as makeLights()

const TAU = Math.PI * 2;

// --- noise -----------------------------------------------------------------

function h2(ix: number, iz: number, seed: number): number {
  let h = Math.imul(ix, 374761393) ^ Math.imul(iz, 668265263) ^ Math.imul(seed, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967295;
}

export function noise2(x: number, z: number, seed = 0): number {
  const ix = Math.floor(x), iz = Math.floor(z);
  const fx = x - ix, fz = z - iz;
  const u = fx * fx * (3 - 2 * fx), v = fz * fz * (3 - 2 * fz);
  const a = h2(ix, iz, seed), b = h2(ix + 1, iz, seed), c = h2(ix, iz + 1, seed), d = h2(ix + 1, iz + 1, seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

export function fbm(x: number, z: number, seed = 0, oct = 4): number {
  let amp = 0.5, f = 1, sum = 0, norm = 0;
  for (let i = 0; i < oct; i++) {
    sum += noise2(x * f, z * f, seed + i * 17) * amp;
    norm += amp;
    amp *= 0.5;
    f *= 2.03;
  }
  return sum / norm;
}

const sstep = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// --- ground palette (shared by the board floor and the terrain, so they blend) ---

const G_DARK = new THREE.Color(0x3d7440);
const G_MID = new THREE.Color(0x5a9a48);
const G_LIGHT = new THREE.Color(0x86bf5c);
const G_DRY = new THREE.Color(0xa3b862);
const G_CLOVER = new THREE.Color(0x4b8f55);

export function grassColorAt(x: number, z: number, out: THREE.Color): THREE.Color {
  const n1 = fbm(x * 0.35, z * 0.35, 1, 3);
  const n2 = fbm(x * 1.3 + 9, z * 1.3, 2, 2);
  const n3 = fbm(x * 0.12, z * 0.12, 3, 2);
  const n4 = fbm(x * 0.7 - 5, z * 0.7 + 3, 4, 2);
  out.copy(G_MID);
  out.lerp(G_DARK, sstep(0.38, 0.7, n1) * 0.85);
  out.lerp(G_LIGHT, sstep(0.52, 0.8, n2) * 0.55);
  out.lerp(G_DRY, sstep(0.6, 0.8, n3) * 0.5);
  out.lerp(G_CLOVER, sstep(0.62, 0.82, n4) * 0.4);
  return out;
}

export function forestMask(x: number, z: number): number {
  return fbm(x * 0.04, z * 0.04, 11, 3);
}

// --- height field ---------------------------------------------------------------

export function makeHeightFn(map: MapDef, river: RiverBuildResult) {
  const w = map.width, h = map.height;
  const cx = w / 2, cz = h / 2;
  return (x: number, z: number): number => {
    const dx = x < 0 ? -x : x > w ? x - w : 0;
    const dz = z < 0 ? -z : z > h ? z - h : 0;
    const d = Math.hypot(dx, dz);

    // flat plateau under the board, easing into the landscape
    let y = -0.02 + (Math.min(d, 0.6) / 0.6) * 0.02;

    // rolling hills + ridged mountains, growing with distance, fading at the rim
    const t = sstep(3, 42, d);
    const hills = (fbm(x * 0.045, z * 0.045, 5, 4) - 0.35) * 2;
    const ridged = Math.abs(fbm(x * 0.03 + 50, z * 0.03, 6, 3) * 2 - 1);
    const rim = 1 - sstep(68, 92, Math.hypot(x - cx, z - cz));
    y += t * t * (Math.max(0, hills) * 8 + ridged * 5) * rim;
    y += (fbm(x * 0.5, z * 0.5, 7, 2) - 0.5) * 0.08 * sstep(0.5, 3, d);

    // river valley south of the board
    if (z > h - 0.3) {
      const dxr = Math.abs(x - river.extX(z));
      const ramp = sstep(h - 0.3, h + 1.2, z);
      const prof = 1 - sstep(1.4, 3.0 + Math.max(y, 0) * 1.2, dxr);
      y += (EXT_BED_Y - y) * prof * ramp;
    }
    return y;
  };
}

// --- sky ------------------------------------------------------------------------

function buildSky(center: THREE.Vector3): THREE.Group {
  const g = new THREE.Group();
  g.position.copy(center);

  const R = 300;
  const geo = new THREE.SphereGeometry(R, 32, 20);
  const pos = geo.attributes.position;
  const col = new Float32Array(pos.count * 3);
  const horizon = new THREE.Color(SKY_HORIZON);
  const zenith = new THREE.Color(SKY_ZENITH);
  const sun = SUN_OFFSET.clone().normalize();
  const tmp = new THREE.Color();
  const dir = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    dir.set(pos.getX(i), pos.getY(i), pos.getZ(i)).normalize();
    const t = Math.pow(Math.max(0, dir.y), 0.55);
    tmp.copy(horizon).lerp(zenith, t);
    const s = Math.max(0, dir.dot(sun));
    const glow = Math.pow(s, 28) * 0.9 + Math.pow(s, 6) * 0.22;
    tmp.r += glow * 1.0;
    tmp.g += glow * 0.88;
    tmp.b += glow * 0.62;
    col[i * 3] = tmp.r;
    col[i * 3 + 1] = tmp.g;
    col[i * 3 + 2] = tmp.b;
  }
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const dome = new THREE.Mesh(
    geo,
    new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false })
  );
  dome.renderOrder = -10;
  dome.frustumCulled = false;
  g.add(dome);

  const discDir = sun.clone().multiplyScalar(R * 0.88);
  const disc = new THREE.Mesh(
    new THREE.CircleGeometry(11, 28),
    new THREE.MeshBasicMaterial({ color: 0xfff6d6, fog: false, depthWrite: false })
  );
  disc.position.copy(discDir);
  disc.lookAt(0, 0, 0);
  disc.renderOrder = -9;
  g.add(disc);
  const halo = new THREE.Mesh(
    new THREE.CircleGeometry(34, 28),
    new THREE.MeshBasicMaterial({
      color: 0xffe6a8, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, fog: false, depthWrite: false,
    })
  );
  halo.position.copy(discDir).multiplyScalar(0.999);
  halo.lookAt(0, 0, 0);
  halo.renderOrder = -9;
  g.add(halo);
  return g;
}

function buildClouds(center: THREE.Vector3): THREE.Group {
  const rand = (() => {
    let s = 31337;
    return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  })();
  const parts: THREE.BufferGeometry[] = [];
  const tmp = new THREE.Color();
  const top = new THREE.Color(0xffffff);
  const bottom = new THREE.Color(0xb4c4dc);
  for (let i = 0; i < 10; i++) {
    const ang = rand() * TAU;
    const dist = (58 + rand() * 50) * 0.67 * 0.67; // ring now ~55% closer than original (two rounds of -33%)
    const cx = Math.cos(ang) * dist, cz = Math.sin(ang) * dist, cy = 12 + rand() * 11;
    const blobs = 5 + Math.floor(rand() * 4);
    const spread = 3 + rand() * 3;
    for (let b = 0; b < blobs; b++) {
      const r = 2.2 + rand() * 2.6;
      const ico = new THREE.IcosahedronGeometry(r, 1);
      ico.scale(1.5, 0.6, 1);
      ico.translate(cx + (b - blobs / 2) * spread * 0.5 + (rand() - 0.5) * 2, cy + rand() * 1.2, cz + (rand() - 0.5) * spread);
      parts.push(
        colorizeGeometry(ico, (_x, y) => tmp.copy(bottom).lerp(top, Math.min(1, Math.max(0, (y - (cy - 1)) / 3))), 0.04)
      );
    }
  }
  const mesh = new THREE.Mesh(
    mergeGeometries(parts, false),
    new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 1, flatShading: true, emissive: 0x8394ad, emissiveIntensity: 0.45,
    })
  );
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  const g = new THREE.Group();
  g.position.copy(center);
  g.add(mesh);
  return g;
}

// --- backdrop -------------------------------------------------------------------

export interface Backdrop {
  group: THREE.Group;
  heightAt: (x: number, z: number) => number;
  update: (time: number, zoomDistance?: number) => void;
}

const FOREST_FLOOR = new THREE.Color(0x2f5e36);
const ROCK = new THREE.Color(0x6b7280);
const SNOW = new THREE.Color(0xf1f5f9);
const MUD = new THREE.Color(0x7a6a4a);
const SAND = new THREE.Color(0xa89870);
const PAVE = new THREE.Color(0x8b8a7a);

export function buildBackdrop(map: MapDef, river: RiverBuildResult): Backdrop {
  const group = new THREE.Group();
  const w = map.width, h = map.height;
  const center = new THREE.Vector3(w / 2, 0, h / 2);
  const heightAt = makeHeightFn(map, river);
  const sites = ruinSites(map);
  const distToBoard = (x: number, z: number) => {
    const dx = x < 0 ? -x : x > w ? x - w : 0;
    const dz = z < 0 ? -z : z > h ? z - h : 0;
    return Math.hypot(dx, dz);
  };
  const rand = (() => {
    let s = 20260;
    return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  })();

  // 1. terrain: dense near the board, sparse toward the rim
  {
    const S = 190, N = 120, EXP = 1.8;
    const pos = new Float32Array((N + 1) * (N + 1) * 3);
    const gridAt = (u: number) => Math.sign(u) * Math.pow(Math.abs(u), EXP) * (S / 2);
    for (let iz = 0; iz <= N; iz++) {
      for (let ix = 0; ix <= N; ix++) {
        const x = center.x + gridAt((ix / N) * 2 - 1);
        const z = center.z + gridAt((iz / N) * 2 - 1);
        const o = (iz * (N + 1) + ix) * 3;
        pos[o] = x;
        pos[o + 1] = heightAt(x, z);
        pos[o + 2] = z;
      }
    }
    const idx: number[] = [];
    for (let iz = 0; iz < N; iz++) {
      for (let ix = 0; ix < N; ix++) {
        const a = iz * (N + 1) + ix, b = a + 1, c = a + (N + 1), d = c + 1;
        idx.push(a, c, b, b, c, d);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const nor = geo.attributes.normal;
    const col = new Float32Array((N + 1) * (N + 1) * 3);
    const c = new THREE.Color();
    for (let i = 0; i < (N + 1) * (N + 1); i++) {
      const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2];
      const d = distToBoard(x, z);
      const far = sstep(6, 40, d);
      grassColorAt(x, z, c);
      c.lerp(FOREST_FLOOR, sstep(0.45, 0.62, forestMask(x, z)) * far * 0.8);
      const steep = 1 - nor.getY(i);
      c.lerp(ROCK, sstep(0.16, 0.36, steep) * Math.max(far, 0.35));
      c.lerp(ROCK, sstep(7, 12, y));
      c.lerp(SNOW, sstep(15, 20, y));
      for (const st of sites) {
        const dd = Math.hypot(x - st.x, z - st.z);
        if (dd < st.r) c.lerp(PAVE, (1 - sstep(st.r * 0.45, st.r, dd)) * 0.55);
      }
      if (y < -0.04) c.lerp(MUD, sstep(-0.04, -0.2, y));
      else if (z > h - 0.5 && y < 0.05) c.lerp(SAND, 0.35);
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const mesh = new THREE.Mesh(
      geo,
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0 })
    );
    mesh.receiveShadow = true;
    group.add(mesh);
  }

  // 2. distant mountain ranges, taller toward the north-west
  const peakFootprints: Array<{ x: number; z: number; r: number }> = [];
  {
    const peaks: THREE.BufferGeometry[] = [];
    const n = 38;
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * TAU + (rand() - 0.5) * 0.12;
      const dist = 56 + rand() * 34;
      const x = center.x + Math.cos(ang) * dist;
      const z = center.z + Math.sin(ang) * dist;
      const nw = Math.min(1, Math.max(0, 0.5 - (Math.cos(ang) + Math.sin(ang)) * 0.35)); // 1 toward -x,-z
      const r = 8 + rand() * 8;
      const H = (14 + rand() * 18) * (0.5 + 0.5 * nw);
      const p = makePeak(r, H, 9, rand, H * 0.6, 7);
      p.rotateY(rand() * TAU);
      p.translate(x, heightAt(x, z) - 1.5, z);
      peaks.push(p);
      peakFootprints.push({ x, z, r });
    }
    const mesh = new THREE.Mesh(
      mergeGeometries(peaks, false),
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 })
    );
    group.add(mesh);
  }

  // 3. instanced forest (4 draw calls), swaying in the wind
  const sways: SwayInstances[] = [];
  {
    const mergeTree = (parts: THREE.BufferGeometry[]) => mergeGeometries(parts, false)!;
    const geos = [
      mergeTree(makePineTree(1, rand)),
      mergeTree(makePineTree(1.25, rand)),
      mergeTree(makeOakTree(1, rand, 0)),
      mergeTree(makeBirchTree(1, rand, 0)),
    ];
    const treeMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88 });
    const inst = geos.map((g) => new SwayInstances(g, treeMat, 400, 0.03, 1));
    const taken = new Set<number>();
    const cell = 1.5;
    const target = 500;
    const tint = new THREE.Color();
    let placed = 0;
    for (let attempt = 0; attempt < 6000 && placed < target; attempt++) {
      const x = -70 + rand() * (w + 140);
      const z = -70 + rand() * (h + 140);
      const d = distToBoard(x, z);
      const nwSide = x < 0 || z < 0;
      // Mehr Abstand zum Nord-/West-Gebirgsmassiv halten
      if (d < (nwSide ? 15.0 : 3.4)) continue;
      if (nearRuin(sites, x, z, 1.0)) continue;
      if (z > h - 1 && Math.abs(x - river.extX(z)) < 4.2) continue; // river corridor
      // Keine Bäume in oder an den großen Bergkegeln
      if (peakFootprints.some((pk) => Math.hypot(x - pk.x, z - pk.z) < pk.r * 1.15)) continue;

      const mask = forestMask(x, z);
      const near = 1 - sstep(2.4, 30, d) * 0.55;
      if (rand() > sstep(0.4, 0.62, mask) * near) continue;

      // Baumgrenze deutlich unterhalb der Felszone (Fels startet ab y = 7)
      const y = heightAt(x, z);
      if (y < -0.02 || y > 4.2) continue;

      // Steigung in alle 4 Richtungen prüfen, damit kein Baum am Hang/Fels steht
      const maxSlope = Math.max(
        Math.abs(heightAt(x + 1, z) - y),
        Math.abs(heightAt(x - 1, z) - y),
        Math.abs(heightAt(x, z + 1) - y),
        Math.abs(heightAt(x, z - 1) - y)
      );
      if (maxSlope > 0.45) continue;

      const key = Math.floor(x / cell) * 100003 + Math.floor(z / cell);
      if (taken.has(key)) continue;
      taken.add(key);

      const alt = sstep(1.5, 4.2, y);
      const r = rand();
      const kind = alt > 0.55 ? (r < 0.8 ? 1 : 0) : r < 0.38 ? 0 : r < 0.5 ? 1 : r < 0.82 ? 2 : 3;
      const sc = 0.85 + rand() * 0.7 + sstep(10, 60, d) * 0.4;
      const t = 0.88 + rand() * 0.22;
      tint.setRGB(t, t * (0.97 + rand() * 0.06), t);
      inst[kind].add(x, y - 0.04, z, rand() * TAU, sc, tint);
      placed++;
    }
    for (const s of inst) {
      s.finalize();
      s.mesh.castShadow = false;
      s.mesh.receiveShadow = false;
      group.add(s.mesh);
      sways.push(s);
    }
  }

  // 4. stones + reeds along the stream banks
  {
    const parts: THREE.BufferGeometry[] = [];
    const stone = new THREE.Color(0x707a8a);
    const moss = new THREE.Color(0x56784a);
    const reed = new THREE.Color(0x7a9a3c);
    for (let z = h + 1.2; z < h + 26; z += 0.9 + rand() * 0.6) {
      for (const side of [-1, 1]) {
        const half = 0.5 + 0.8 * sstep(h, h + 8, z);
        const x = river.extX(z) + side * (half + 0.15 + rand() * 0.7);
        const y = heightAt(x, z);
        if (rand() < 0.6) {
          const s = new THREE.IcosahedronGeometry(0.1 + rand() * 0.14, 0);
          s.scale(1.2, 0.7, 1.1);
          s.rotateY(rand() * TAU);
          s.translate(x, Math.max(y, EXT_WATER_Y - 0.03) + 0.03, z);
          parts.push(colorizeGeometry(s, () => (rand() > 0.4 ? stone : moss), 0.1));
        } else {
          for (let k = 0; k < 4; k++) {
            const hh = 0.3 + rand() * 0.25;
            const r = new THREE.ConeGeometry(0.014, hh, 4);
            r.translate(x + (rand() - 0.5) * 0.1, Math.max(y, EXT_WATER_Y) + hh / 2 - 0.02, z + (rand() - 0.5) * 0.1);
            parts.push(colorizeGeometry(r, () => reed));
          }
        }
      }
    }
    if (parts.length) {
      const m = new THREE.Mesh(
        mergeGeometries(parts, false),
        new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: THREE.DoubleSide })
      );
      m.castShadow = false;
      group.add(m);
    }
  }

  // 5. sky + clouds
  const sky = buildSky(center);
  const clouds = buildClouds(center);
  group.add(sky, clouds);

  return {
    group,
    heightAt,
    update: (time: number, _zoomDistance?: number) => {
      clouds.rotation.y = time * 0.006; // slow drift around the valley
      for (const sw of sways) sw.update();
    },
  };
}

// ---------------------------------------------------------------------------
// Ground detail: grass tufts + wild flowers (board and a ring around it)
// ---------------------------------------------------------------------------

function tuftGeometry(): THREE.BufferGeometry {
  const pos: number[] = [];
  const nor: number[] = [];
  const col: number[] = [];
  const blades = 5;
  const push = (x: number, y: number, z: number, shade: number) => {
    pos.push(x, y, z);
    nor.push(0, 1, 0);
    col.push(shade, shade, shade);
  };
  for (let b = 0; b < blades; b++) {
    const ang = (b / blades) * TAU + b * 0.7;
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const r = 0.015 + (b % 2) * 0.012;
    const ox = Math.cos(ang * 2.1) * r, oz = Math.sin(ang * 2.1) * r;
    const hgt = 0.1 + (b % 3) * 0.04;
    const wd = 0.02;
    const lean = 0.035;
    // blade profile in its own plane (x along width, y up), rotated by `ang`
    const v = (lx: number, ly: number, shade: number) => {
      const lz = ly * ly * lean * 6;
      push(ox + lx * ca + lz * sa, ly, oz - lx * sa + lz * ca, shade);
    };
    const bl: [number, number, number] = [-wd, 0, 0.5];
    const br: [number, number, number] = [wd, 0, 0.5];
    const ml: [number, number, number] = [-wd * 0.6, hgt * 0.55, 0.8];
    const mr: [number, number, number] = [wd * 0.6, hgt * 0.55, 0.8];
    const tip: [number, number, number] = [0, hgt, 1];
    for (const tri of [[bl, br, ml], [br, mr, ml], [ml, mr, tip]]) {
      for (const p of tri) v(p[0], p[1], p[2]);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  return g;
}

export function buildGroundDetail(
  map: MapDef,
  heightAt: (x: number, z: number) => number,
  river: RiverBuildResult
): { group: THREE.Group; update: () => void } {
  const group = new THREE.Group();
  const sites = ruinSites(map);
  const w = map.width, h = map.height;
  const rand = (() => {
    let s = 7777;
    return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  })();
  const inRiverCorridor = (x: number, z: number) => z > h - 1.2 && Math.abs(x - river.extX(z)) < 2.2;

  // ---- tufts
  const pts: Array<[number, number]> = [];
  for (let row = 0; row < h; row++) {
    for (let col = 0; col < w; col++) {
      const t = map.tiles[row * w + col];
      if (t === 0) {
        const n = 6 + Math.floor(rand() * 4);
        for (let i = 0; i < n; i++) pts.push([col + 0.08 + rand() * 0.84, row + 0.08 + rand() * 0.84]);
      } else if (t === 1) {
        // grass fringe leaning into the road from the neighbouring meadow
        const nb: Array<[number, number, number, number]> = [
          [-1, 0, 0.02, 0.5], [1, 0, 0.98, 0.5], [0, -1, 0.5, 0.02], [0, 1, 0.5, 0.98],
        ];
        for (const [dc, dr, ex, ez] of nb) {
          const nc = col + dc, nr = row + dr;
          if (nc < 0 || nr < 0 || nc >= w || nr >= h) continue;
          if (map.tiles[nr * w + nc] !== 0) continue;
          for (let i = 0; i < 2; i++) {
            pts.push([col + ex + (dc === 0 ? (rand() - 0.5) * 0.8 : 0), row + ez + (dr === 0 ? (rand() - 0.5) * 0.8 : 0)]);
          }
        }
      }
    }
  }
  for (let a = 0; a < 2600; a++) {
    const x = -9 + rand() * (w + 18);
    const z = -9 + rand() * (h + 18);
    if (x >= 0 && x <= w && z >= 0 && z <= h) continue;
    const dx = x < 0 ? -x : x > w ? x - w : 0;
    const dz = z < 0 ? -z : z > h ? z - h : 0;
    const d = Math.hypot(dx, dz);
    if ((x < 0 || z < 0) && d < 6.5) continue; // inside the massifs
    if (inRiverCorridor(x, z)) continue;
    if (sites.some((st) => Math.hypot(x - st.x, z - st.z) < st.r * 0.6)) continue; // keep the paving clear
    if (rand() > 1 - d / 12) pts.push([x, z]);
  }
  const maxTufts = 4200;
  const count = Math.min(maxTufts, pts.length);
  const tuft = new SwayInstances(
    tuftGeometry(),
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide }),
    Math.max(1, count),
    0.3, // lean amount in the wind
    3 // update every 3rd tuft per frame: grass moves slowly, this is plenty
  );
  const tint = new THREE.Color();
  for (let i = 0; i < count; i++) {
    const [x, z] = pts[i];
    grassColorAt(x, z, tint).multiplyScalar(1.1 + rand() * 0.35);
    tuft.add(x, heightAt(x, z) - 0.005, z, rand() * TAU, 0.8 + rand() * 0.7, tint);
  }
  tuft.finalize();
  tuft.mesh.castShadow = false;
  tuft.mesh.receiveShadow = true;
  group.add(tuft.mesh);

  // ---- wild flowers (one merged mesh)
  const petals = [0xf8f4ea, 0xffd84a, 0xf0709a, 0xa77be6, 0xff9a3c].map((c) => new THREE.Color(c));
  const stemCol = new THREE.Color(0x4f8a3c);
  const flowers: THREE.BufferGeometry[] = [];
  const addCluster = (cx: number, cz: number) => {
    const petal = petals[Math.floor(rand() * petals.length)];
    const n = 3 + Math.floor(rand() * 4);
    for (let i = 0; i < n; i++) {
      const x = cx + (rand() - 0.5) * 0.5;
      const z = cz + (rand() - 0.5) * 0.5;
      const y = heightAt(x, z);
      const stemH = 0.06 + rand() * 0.05;
      const stem = new THREE.BoxGeometry(0.008, stemH, 0.008);
      stem.translate(x, y + stemH / 2, z);
      flowers.push(colorizeGeometry(stem, () => stemCol));
      const head = new THREE.IcosahedronGeometry(0.026 + rand() * 0.01, 0);
      head.scale(1, 0.55, 1);
      head.translate(x, y + stemH + 0.008, z);
      flowers.push(colorizeGeometry(head, () => petal, 0.08));
    }
  };
  let boardClusters = 0;
  for (let a = 0; a < 400 && boardClusters < 42; a++) {
    const col = Math.floor(rand() * w), row = Math.floor(rand() * h);
    if (map.tiles[row * w + col] !== 0) continue;
    addCluster(col + 0.15 + rand() * 0.7, row + 0.15 + rand() * 0.7);
    boardClusters++;
  }
  let outClusters = 0;
  for (let a = 0; a < 400 && outClusters < 30; a++) {
    const east = rand() < 0.5;
    const px = east ? w + 0.8 + rand() * 8 : rand() * w;
    const pz = east ? rand() * (h + 8) : h + 0.8 + rand() * 8;
    if (inRiverCorridor(px, pz)) continue;
    addCluster(px, pz);
    outClusters++;
  }
  if (flowers.length) {
    const fm = new THREE.Mesh(
      mergeGeometries(flowers, false),
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 })
    );
    fm.castShadow = false;
    group.add(fm);
  }
  return { group, update: () => tuft.update() };
}