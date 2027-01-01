import type { BiomeTheme } from "../data/themes.ts";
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

export let SKY_HORIZON = 0xb9d3e6; // also the fog + scene.background color
export let SKY_ZENITH = 0x5b95d0;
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

/** Must run before any geometry is built. Missing fields restore the meadow. */
export function setTerrainTheme(t: BiomeTheme) {
  [SKY_HORIZON, SKY_ZENITH] = t.sky ?? [0xb9d3e6, 0x5b95d0];
  const g = t.grass ?? [0x3d7440, 0x5a9a48, 0x86bf5c, 0xa3b862, 0x4b8f55];
  [G_DARK, G_MID, G_LIGHT, G_DRY, G_CLOVER].forEach((c, i) => c.setHex(g[i]));
  FOREST_FLOOR.setHex(t.grass?.[0] ?? 0x2f5e36);
  ROCK.setHex(t.rock ?? 0x6b7280);
}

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

  // 4. stones + wind-swaying reeds along the stream banks
  {
    const stoneParts: THREE.BufferGeometry[] = [];
    const stone = new THREE.Color(0x707a8a);
    const moss = new THREE.Color(0x56784a);
    const cBark = new THREE.Color(0x694a30);
    const cWoodEnd = new THREE.Color(0xb89668);
    const cLogMoss = new THREE.Color(0x4e823c);
    const reedPts: Array<[number, number, number]> = [];

    for (let z = h + 1.0; z < h + 26; z += 0.75 + rand() * 0.5) {
      for (const side of [-1, 1]) {
        const half = 0.5 + 0.8 * sstep(h, h + 8, z);
        const x = river.extX(z) + side * (half + 0.12 + rand() * 0.75);
        const y = heightAt(x, z);
        if (rand() < 0.55) {
          const s = new THREE.IcosahedronGeometry(0.1 + rand() * 0.15, 0);
          s.scale(1.25, 0.68, 1.1);
          s.rotateY(rand() * TAU);
          s.translate(x, Math.max(y, EXT_WATER_Y - 0.03) + 0.03, z);
          stoneParts.push(colorizeGeometry(s, () => (rand() > 0.4 ? stone : moss), 0.1));
        } else if (rand() < 0.35) {
          // Driftwood log resting across the water's edge or a weathered bank stump
          const baseY = Math.max(y, EXT_WATER_Y - 0.02);
          if (rand() < 0.72) {
            const len = 0.55 + rand() * 0.35;
            const rad = 0.05 + rand() * 0.022;
            const yaw = (rand() - 0.5) * 1.1;
            const trunk = new THREE.CylinderGeometry(rad * 0.85, rad, len, 6);
            trunk.rotateZ(Math.PI / 2);
            trunk.rotateY(yaw);
            trunk.translate(x, baseY + rad * 0.65, z);
            stoneParts.push(colorizeGeometry(trunk, () => cBark, 0.1));

            for (const dir of [-1, 1]) {
              const end = new THREE.CircleGeometry(rad * (dir > 0 ? 0.84 : 0.99), 6);
              end.rotateY((dir * Math.PI) / 2 + yaw);
              end.translate(
                x + Math.cos(yaw) * dir * (len / 2 + 0.001),
                baseY + rad * 0.65,
                z - Math.sin(yaw) * dir * (len / 2 + 0.001)
              );
              stoneParts.push(colorizeGeometry(end, () => cWoodEnd, 0.06));
            }

            const patch = new THREE.IcosahedronGeometry(rad * 1.05, 0);
            patch.scale((len * 0.28) / rad, 0.42, 0.92);
            patch.rotateY(yaw);
            patch.translate(x, baseY + rad * 1.25, z);
            stoneParts.push(colorizeGeometry(patch, () => cLogMoss, 0.1));
          } else {
            const sh = 0.16 + rand() * 0.12;
            const sr = 0.075 + rand() * 0.03;
            const stump = new THREE.CylinderGeometry(sr * 0.88, sr * 1.15, sh, 6);
            stump.translate(x, baseY + sh / 2 - 0.02, z);
            stoneParts.push(colorizeGeometry(stump, () => cBark, 0.1));
            const top = new THREE.CircleGeometry(sr * 0.87, 6);
            top.rotateX(-Math.PI / 2);
            top.translate(x, baseY + sh - 0.019, z);
            stoneParts.push(colorizeGeometry(top, () => cWoodEnd, 0.06));
          }
        } else {
          reedPts.push([x, Math.max(y, EXT_WATER_Y - 0.02), z]);
        }
      }
    }

    if (stoneParts.length) {
      const m = new THREE.Mesh(
        mergeGeometries(stoneParts, false),
        new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 })
      );
      m.castShadow = false;
      group.add(m);
    }

    if (reedPts.length) {
      const reedParts: THREE.BufferGeometry[] = [];
      const reedCol = new THREE.Color(0x6d9138);
      const reedTip = new THREE.Color(0x9ab856);
      const cattailCol = new THREE.Color(0x5a3a22);
      for (let k = 0; k < 6; k++) {
        const ang = (k / 6) * TAU + k * 0.5;
        const hh = 0.34 + (k % 3) * 0.11;
        const ox = Math.cos(ang) * 0.04;
        const oz = Math.sin(ang) * 0.04;
        const blade = new THREE.ConeGeometry(0.016, hh, 4);
        blade.translate(0, hh / 2, 0);
        blade.rotateZ(0.12 + (k % 2) * 0.08);
        blade.rotateY(ang);
        blade.translate(ox, 0, oz);
        reedParts.push(
          colorizeGeometry(blade, (_x, vy) => reedCol.clone().lerp(reedTip, Math.min(1, vy / hh)), 0.06)
        );
        if (k % 3 === 0) {
          const head = new THREE.CylinderGeometry(0.017, 0.017, 0.08, 5);
          head.translate(ox + Math.cos(ang) * 0.04, hh * 0.82, oz + Math.sin(ang) * 0.04);
          reedParts.push(colorizeGeometry(head, () => cattailCol, 0.05));
        }
      }
      const reedSw = new SwayInstances(
        mergeGeometries(reedParts, false)!,
        new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88 }),
        reedPts.length,
        0.16,
        2
      );
      const rTint = new THREE.Color();
      for (const [rx, ry, rz] of reedPts) {
        const k = 0.9 + rand() * 0.25;
        rTint.setRGB(k, k, k * 0.95);
        reedSw.add(rx, ry, rz, rand() * TAU, 0.85 + rand() * 0.45, rTint);
      }
      reedSw.finalize();
      reedSw.mesh.castShadow = false;
      group.add(reedSw.mesh);
      sways.push(reedSw);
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
// Ground detail: lush grass clumps, bushes, ferns & wild flowers
// ---------------------------------------------------------------------------

function tuftGeometry(): THREE.BufferGeometry {
  const pos: number[] = [];
  const nor: number[] = [];
  const col: number[] = [];
  const blades = 9;

  const push = (
    x: number, y: number, z: number,
    nx: number, ny: number, nz: number,
    shade: number
  ) => {
    pos.push(x, y, z);
    nor.push(nx, ny, nz);
    col.push(shade, shade, shade);
  };

  for (let b = 0; b < blades; b++) {
    const ang = (b / blades) * TAU + (b % 3) * 0.42;
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const ring = b < 4 ? 0.012 : 0.032;
    const ox = ca * ring, oz = sa * ring;

    // Mix shorter full blades with a few taller seed-grass blades
    const tall = b === 1 || b === 5;
    const hgt = tall ? 0.23 + (b % 2) * 0.05 : 0.13 + (b % 3) * 0.035;
    const wd = tall ? 0.022 : 0.028;
    const lean = tall ? 0.055 : 0.042;

    // Outward-tilted normal so directional sunlight models each blade distinctly
    const nx = ca * 0.45, ny = 0.89, nz = -sa * 0.45;

    const v = (lx: number, ly: number, shade: number) => {
      const t = ly / hgt;
      const lz = t * t * lean;
      push(ox + lx * ca + lz * sa, ly, oz - lx * sa + lz * ca, nx, ny, nz, shade);
    };

    const bl: [number, number, number] = [-wd, 0, 0.38];
    const br: [number, number, number] = [wd, 0, 0.38];
    const ml: [number, number, number] = [-wd * 0.62, hgt * 0.55, 0.82];
    const mr: [number, number, number] = [wd * 0.62, hgt * 0.55, 0.82];
    const tip: [number, number, number] = [0, hgt, 1.12];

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

// Multi-lobe low-poly leafy shrub with dark interior AO, sunlit crown & optional berries
function bushGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const leafDark = new THREE.Color(0x2d5e32);
  const leafMid = new THREE.Color(0x46853c);
  const leafTop = new THREE.Color(0x74b349);
  const wood = new THREE.Color(0x543a24);
  const berry = new THREE.Color(0xe84855);
  const tmp = new THREE.Color();

  // Short woody base stems
  for (let s = 0; s < 3; s++) {
    const a = (s / 3) * TAU + 0.4;
    const stem = new THREE.CylinderGeometry(0.016, 0.024, 0.14, 5);
    stem.rotateZ(0.22);
    stem.rotateY(a);
    stem.translate(Math.cos(a) * 0.03, 0.06, Math.sin(a) * 0.03);
    parts.push(colorizeGeometry(stem, () => wood, 0.08));
  }

  // Overlapping sculpted foliage puffs
  const lobes: Array<[number, number, number, number, number]> = [
    [0, 0.21, 0, 0.22, 0.88],
    [-0.14, 0.15, 0.08, 0.16, 0.82],
    [0.15, 0.16, 0.06, 0.165, 0.84],
    [0.02, 0.15, -0.14, 0.155, 0.8],
    [-0.08, 0.24, -0.06, 0.14, 0.9],
    [0.09, 0.23, 0.09, 0.135, 0.9],
  ];

  for (let i = 0; i < lobes.length; i++) {
    const [lx, ly, lz, r, sy] = lobes[i];
    const puff = new THREE.IcosahedronGeometry(r, 1);
    puff.scale(1.08, sy, 1.04);
    puff.rotateY(i * 1.1);
    puff.translate(lx, ly, lz);
    parts.push(
      colorizeGeometry(
        puff,
        (vx, vy, vz) => {
          const hNorm = Math.min(1, Math.max(0, (vy - 0.04) / 0.34));
          const radial = Math.min(1, Math.hypot(vx, vz) / 0.3);
          tmp.copy(leafDark).lerp(leafMid, sstep(0.05, 0.55, hNorm));
          tmp.lerp(leafTop, sstep(0.5, 0.95, hNorm) * 0.85);
          tmp.multiplyScalar(0.82 + radial * 0.24);
          return tmp;
        },
        0.09
      )
    );
  }

  // Tiny wild berry clusters peeking out of outer leaves
  const berrySpots: Array<[number, number, number]> = [
    [-0.19, 0.21, 0.14],
    [0.18, 0.22, 0.12],
    [0.04, 0.31, 0.14],
    [-0.06, 0.23, -0.19],
  ];
  for (const [bx, by, bz] of berrySpots) {
    const b = new THREE.IcosahedronGeometry(0.022, 0);
    b.translate(bx, by, bz);
    parts.push(colorizeGeometry(b, () => berry, 0.06));
  }

  return mergeGeometries(parts, false)!;
}

// Low fanning fern rosette for road edges, damp hollows & bush undergrowth
function fernGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const baseCol = new THREE.Color(0x2f6938);
  const tipCol = new THREE.Color(0x6eb049);
  const fronds = 7;

  for (let i = 0; i < fronds; i++) {
    const ang = (i / fronds) * TAU + (i % 2) * 0.25;
    const len = 0.2 + (i % 3) * 0.035;
    const frond = new THREE.ConeGeometry(0.045, len, 4);
    frond.scale(1.3, 1, 0.22);
    frond.translate(0, len * 0.5, 0);
    frond.rotateX(0.95 + (i % 2) * 0.18);
    frond.rotateY(ang);
    frond.translate(Math.sin(ang) * 0.02, 0.01, Math.cos(ang) * 0.02);
    parts.push(
      colorizeGeometry(
        frond,
        (vx, _vy, vz) => {
          const t = Math.min(1, Math.hypot(vx, vz) / (len * 0.9));
          return baseCol.clone().lerp(tipCol, t);
        },
        0.06
      )
    );
  }

  return mergeGeometries(parts, false)!;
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

  const inRiverCorridor = (x: number, z: number) => z > h - 1.2 && Math.abs(x - river.extX(z)) < 2.3;
  const onRuin = (x: number, z: number, pad = 0.65) =>
    sites.some((st) => Math.hypot(x - st.x, z - st.z) < st.r * pad);
  const boardDist = (x: number, z: number) => {
    const dx = x < 0 ? -x : x > w ? x - w : 0;
    const dz = z < 0 ? -z : z > h ? z - h : 0;
    return Math.hypot(dx, dz);
  };

  // ---- 1. Grass tufts (clumped organically via fbm noise)
  const pts: Array<[number, number]> = [];
  for (let row = 0; row < h; row++) {
    for (let col = 0; col < w; col++) {
      const t = map.tiles[row * w + col];
      if (t === 0) {
        // Organic patchiness: lush dense patches + lighter trimmed patches
        const lush = fbm(col * 0.45, row * 0.45, 31, 2);
        const n = 7 + Math.floor(lush * 7);
        for (let i = 0; i < n; i++) {
          pts.push([col + 0.06 + rand() * 0.88, row + 0.06 + rand() * 0.88]);
        }
      } else if (t === 1) {
        // Grass fringe leaning into the road from neighbouring meadow tiles
        const nb: Array<[number, number, number, number]> = [
          [-1, 0, 0.03, 0.5], [1, 0, 0.97, 0.5], [0, -1, 0.5, 0.03], [0, 1, 0.5, 0.97],
        ];
        for (const [dc, dr, ex, ez] of nb) {
          const nc = col + dc, nr = row + dr;
          if (nc < 0 || nr < 0 || nc >= w || nr >= h) continue;
          if (map.tiles[nr * w + nc] !== 0) continue;
          for (let i = 0; i < 3; i++) {
            pts.push([
              col + ex + (dc === 0 ? (rand() - 0.5) * 0.85 : 0),
              row + ez + (dr === 0 ? (rand() - 0.5) * 0.85 : 0),
            ]);
          }
        }
      }
    }
  }

  for (let a = 0; a < 3600; a++) {
    const x = -11 + rand() * (w + 22);
    const z = -11 + rand() * (h + 22);
    if (x >= 0 && x <= w && z >= 0 && z <= h) continue;
    const d = boardDist(x, z);
    if ((x < 0 || z < 0) && d < 6.5) continue;
    if (inRiverCorridor(x, z) || onRuin(x, z, 0.6)) continue;
    const patch = fbm(x * 0.35, z * 0.35, 41, 2);
    if (rand() < (1 - d / 14) * (0.45 + patch * 0.75)) pts.push([x, z]);
  }

  const maxTufts = 6400;
  const count = Math.min(maxTufts, pts.length);
  const tuft = new SwayInstances(
    tuftGeometry(),
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, side: THREE.DoubleSide }),
    Math.max(1, count),
    0.26,
    3
  );
  const tint = new THREE.Color();
  for (let i = 0; i < count; i++) {
    const [x, z] = pts[i];
    grassColorAt(x, z, tint).multiplyScalar(1.05 + rand() * 0.35);
    // All grass renders ~25% shorter so it doesn't tower over the trees
    const sc =
      (x >= 0 && x <= w && z >= 0 && z <= h ? 0.78 + rand() * 0.52 : 0.9 + rand() * 0.75) * 0.75;
    tuft.add(x, heightAt(x, z) - 0.006, z, rand() * TAU, sc, tint);
  }
  tuft.finalize();
  tuft.mesh.castShadow = false;
  tuft.mesh.receiveShadow = true;
  group.add(tuft.mesh);

  // ---- 2. Lush bushes & shrubs (framing board borders, meadow & riverbanks)
  const bushPts: Array<[number, number, number]> = [];
  const bushCells = new Set<number>();
  const tryAddBush = (x: number, z: number, scale: number) => {
    if (inRiverCorridor(x, z) || onRuin(x, z, 0.9)) return;
    const y = heightAt(x, z);
    if (y < -0.02 || y > 3.2) return;
    const key = Math.floor(x * 1.4) * 10007 + Math.floor(z * 1.4);
    if (bushCells.has(key)) return;
    bushCells.add(key);
    bushPts.push([x, z, scale]);
  };

  // Ring framing the outer edge of the board (keeps all playable tiles 100% clear)
  for (let a = 0; a < 220; a++) {
    const side = Math.floor(rand() * 4);
    const pad = 0.45 + rand() * 1.1;
    let x = 0, z = 0;
    if (side === 0) { x = -pad + rand() * (w + pad * 2); z = -pad; }
    else if (side === 1) { x = -pad + rand() * (w + pad * 2); z = h + pad; }
    else if (side === 2) { x = -pad; z = rand() * h; }
    else { x = w + pad; z = rand() * h; }
    if ((x < 0 || z < 0) && boardDist(x, z) > 5.5) continue;
    const clump = fbm(x * 0.28, z * 0.28, 53, 2);
    if (rand() < 0.35 + clump * 0.65) {
      tryAddBush(x, z, 0.72 + rand() * 0.55);
    }
  }

  // Wider meadow & hillside shrub clusters
  for (let a = 0; a < 650 && bushPts.length < 180; a++) {
    const x = -14 + rand() * (w + 28);
    const z = -14 + rand() * (h + 28);
    if (x >= -0.35 && x <= w + 0.35 && z >= -0.35 && z <= h + 0.35) continue;
    const d = boardDist(x, z);
    if ((x < 0 || z < 0) && d > 7.5) continue;
    const clump = fbm(x * 0.22, z * 0.22, 61, 3);
    if (clump < 0.48) continue;
    tryAddBush(x, z, 0.8 + rand() * 0.75);
  }

  const bushes = new SwayInstances(
    bushGeometry(),
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.86, flatShading: true }),
    Math.max(1, bushPts.length),
    0.055,
    4
  );
  for (const [bx, bz, sc] of bushPts) {
    grassColorAt(bx, bz, tint);
    // Blend natural grass hue with rich shrub green so bushes match the terrain
    tint.lerp(new THREE.Color(0xffffff), 0.55).multiplyScalar(0.95 + rand() * 0.22);
    bushes.add(bx, heightAt(bx, bz) - 0.02, bz, rand() * TAU, sc, tint);
  }
  bushes.finalize();
  bushes.mesh.castShadow = true;
  bushes.mesh.receiveShadow = true;
  group.add(bushes.mesh);

  // ---- 3. Low ferns along road edges, corners & around bushes
  const fernPts: Array<[number, number, number]> = [];
  for (const [bx, bz, sc] of bushPts) {
    if (rand() < 0.65) {
      const ang = rand() * TAU;
      const dist = 0.28 * sc + rand() * 0.22;
      const fx = bx + Math.cos(ang) * dist;
      const fz = bz + Math.sin(ang) * dist;
      if (fx < 0 || fx > w || fz < 0 || fz > h) {
        fernPts.push([fx, fz, 0.75 + rand() * 0.45]);
      }
    }
  }
  for (let a = 0; a < 160 && fernPts.length < 190; a++) {
    const col = Math.floor(rand() * w), row = Math.floor(rand() * h);
    if (map.tiles[row * w + col] !== 0) continue;
    // Only tuck small ferns into tile corners so tower placement stays uncluttered
    const cx = col + (rand() < 0.5 ? 0.12 : 0.88);
    const cz = row + (rand() < 0.5 ? 0.12 : 0.88);
    fernPts.push([cx, cz, 0.52 + rand() * 0.24]);
  }

  const ferns = new SwayInstances(
    fernGeometry(),
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88, side: THREE.DoubleSide }),
    Math.max(1, fernPts.length),
    0.12,
    3
  );
  for (const [fx, fz, sc] of fernPts) {
    grassColorAt(fx, fz, tint).lerp(new THREE.Color(0xffffff), 0.5);
    ferns.add(fx, heightAt(fx, fz) - 0.005, fz, rand() * TAU, sc, tint);
  }
  ferns.finalize();
  ferns.mesh.castShadow = false;
  ferns.mesh.receiveShadow = true;
  group.add(ferns.mesh);

  // ---- 4. Multi-petal wild flowers (one merged mesh)
  const petals = [0xf8f4ea, 0xffd84a, 0xf0709a, 0xa77be6, 0xff9a3c].map((c) => new THREE.Color(c));
  const stemCol = new THREE.Color(0x478236);
  const centerCol = new THREE.Color(0xffb82e);
  const flowers: THREE.BufferGeometry[] = [];

  const addCluster = (cx: number, cz: number) => {
    const petal = petals[Math.floor(rand() * petals.length)];
    const n = 4 + Math.floor(rand() * 4);
    for (let i = 0; i < n; i++) {
      const x = cx + (rand() - 0.5) * 0.55;
      const z = cz + (rand() - 0.5) * 0.55;
      const y = heightAt(x, z);
      const stemH = 0.08 + rand() * 0.07;

      const stem = new THREE.BoxGeometry(0.009, stemH, 0.009);
      stem.translate(x, y + stemH / 2, z);
      flowers.push(colorizeGeometry(stem, () => stemCol));

      // 5 small petals around a golden flower center
      const yaw = rand() * TAU;
      for (let p = 0; p < 5; p++) {
        const pa = yaw + (p / 5) * TAU;
        const pet = new THREE.BoxGeometry(0.018, 0.006, 0.026);
        pet.rotateX(0.25);
        pet.rotateY(pa);
        pet.translate(x + Math.sin(pa) * 0.018, y + stemH + 0.004, z + Math.cos(pa) * 0.018);
        flowers.push(colorizeGeometry(pet, () => petal, 0.07));
      }
      const core = new THREE.IcosahedronGeometry(0.012, 0);
      core.translate(x, y + stemH + 0.008, z);
      flowers.push(colorizeGeometry(core, () => centerCol));
    }
  };

  let boardClusters = 0;
  for (let a = 0; a < 450 && boardClusters < 55; a++) {
    const col = Math.floor(rand() * w), row = Math.floor(rand() * h);
    if (map.tiles[row * w + col] !== 0) continue;
    addCluster(col + 0.14 + rand() * 0.72, row + 0.14 + rand() * 0.72);
    boardClusters++;
  }
  let outClusters = 0;
  for (let a = 0; a < 450 && outClusters < 45; a++) {
    const east = rand() < 0.5;
    const px = east ? w + 0.6 + rand() * 9 : rand() * w;
    const pz = east ? rand() * (h + 9) : h + 0.6 + rand() * 9;
    if (inRiverCorridor(px, pz) || onRuin(px, pz, 0.7)) continue;
    addCluster(px, pz);
    outClusters++;
  }

  if (flowers.length) {
    const fm = new THREE.Mesh(
      mergeGeometries(flowers, false),
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78 })
    );
    fm.castShadow = false;
    group.add(fm);
  }

  return {
    group,
    update: () => {
      tuft.update();
      bushes.update();
      ferns.update();
    },
  };
}