import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { MapDef } from "../data/types.ts";
import { ruinSites } from "./ruins.ts";

const TAU = Math.PI * 2;

function makeRng(seed = 701) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

// Deterministic position hash. Positions are quantised, so vertices that share
// a location (seams, duplicated faces) always get the same jitter: no cracks.
export function hash3(x: number, y: number, z: number): number {
  let h =
    Math.imul(Math.round(x * 128) | 0, 374761393) ^
    Math.imul(Math.round(y * 128) | 0, 668265263) ^
    Math.imul(Math.round(z * 128) | 0, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967295;
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export function colorizeGeometry(
  geo: THREE.BufferGeometry,
  colorAt: (x: number, y: number, z: number) => THREE.Color,
  faceJitter = 0
): THREE.BufferGeometry {
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  g.deleteAttribute("uv");
  g.computeVertexNormals();

  const pos = g.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const c = colorAt(pos.getX(i), pos.getY(i), pos.getZ(i));
    colors[i * 3 + 0] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  if (faceJitter > 0) {
    for (let i = 0; i + 2 < pos.count; i += 3) {
      const cx = (pos.getX(i) + pos.getX(i + 1) + pos.getX(i + 2)) / 3;
      const cy = (pos.getY(i) + pos.getY(i + 1) + pos.getY(i + 2)) / 3;
      const cz = (pos.getZ(i) + pos.getZ(i + 1) + pos.getZ(i + 2)) / 3;
      const k = 1 + (hash3(cx, cy, cz) - 0.5) * 2 * faceJitter;
      for (let v = 0; v < 3; v++) {
        colors[(i + v) * 3 + 0] *= k;
        colors[(i + v) * 3 + 1] *= k;
        colors[(i + v) * 3 + 2] *= k;
      }
    }
  }
  g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return g;
}

// Height of a non-indexed triangle soup at (x, z): highest hit, -Infinity if none.
export function surfaceY(geo: THREE.BufferGeometry, x: number, z: number): number {
  const p = geo.attributes.position.array as ArrayLike<number>;
  let best = -Infinity;
  for (let i = 0; i + 8 < p.length; i += 9) {
    const ax = p[i], ay = p[i + 1], az = p[i + 2];
    const bx = p[i + 3], by = p[i + 4], bz = p[i + 5];
    const cx = p[i + 6], cy = p[i + 7], cz = p[i + 8];
    const d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz);
    if (Math.abs(d) < 1e-9) continue;
    const l1 = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / d;
    const l2 = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / d;
    const l3 = 1 - l1 - l2;
    if (l1 < 0 || l2 < 0 || l3 < 0) continue;
    best = Math.max(best, l1 * ay + l2 * by + l3 * cy);
  }
  return best;
}

// ---------------------------------------------------------------------------
// Foothills & Alpine Peaks
// ---------------------------------------------------------------------------

const P_BASE = new THREE.Color(0x3a4458);
const P_ROCK = new THREE.Color(0x66748c);
const P_ROCK2 = new THREE.Color(0x7d889c);
const P_MOSS = new THREE.Color(0x4d7046);
const P_GRASS = new THREE.Color(0x5b8c47);
const P_SNOW_EDGE = new THREE.Color(0xcfe0f5);
const P_SNOW = new THREE.Color(0xf8fafc);

// Sanfter, bewaldeter Vorgebirgs-Hügel (grüne Kuppe, ohne Schnee)
function makeHill(
  radius: number,
  height: number,
  radialSegs: number,
  rand: () => number,
  heightSegs = 5
): THREE.BufferGeometry {
  const cone = new THREE.ConeGeometry(radius, height, radialSegs, heightSegs);
  const pos = cone.attributes.position;
  const ph1 = rand() * TAU, ph2 = rand() * TAU;
  const a1 = 0.1 + rand() * 0.08, a2 = 0.06 + rand() * 0.05;
  const seed = rand() * 50;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const hNorm = clamp01((y + height * 0.5) / height);
    const ang = Math.atan2(z, x);

    const domeY = Math.sin(hNorm * (Math.PI * 0.5)) * height;
    const radialWiden = 1 + Math.sin(hNorm * Math.PI) * 0.22;
    const ridge = 1 + a1 * Math.sin(ang * 2 + ph1) + a2 * Math.sin(ang * 4 + ph2);
    const jit = 0.95 + hash3(x + seed, y, z) * 0.1;
    const k = radialWiden * ridge * jit;

    pos.setX(i, x * k);
    pos.setZ(i, z * k);
    pos.setY(
      i,
      domeY + (hNorm > 0.05 ? (hash3(x, y + seed, z) - 0.5) * height * 0.05 : 0)
    );
  }

  const tmp = new THREE.Color();
  return colorizeGeometry(
    cone,
    (x, y, z) => {
      const yN = clamp01(y / Math.max(0.1, height));
      const rockPatch = hash3(x * 0.6, y * 0.8, z * 0.6);
      tmp.lerpColors(P_GRASS, P_MOSS, clamp01(yN * 1.15));
      if (yN > 0.42 && rockPatch > 0.62) {
        tmp.lerp(P_ROCK, clamp01((rockPatch - 0.62) * 2.2) * 0.55);
      }
      return tmp;
    },
    0.07
  );
}

// Faceted mountain: wenn snowLineY > height, bleibt der Gipfel reiner Fels (lila Zone)
export function makePeak(
  radius: number,
  height: number,
  radialSegs: number,
  rand: () => number,
  snowLineY = 2.05,
  heightSegs = 6
): THREE.BufferGeometry {
  const cone = new THREE.ConeGeometry(radius, height, radialSegs, heightSegs);
  const pos = cone.attributes.position;
  const ph1 = rand() * TAU, ph2 = rand() * TAU, ph3 = rand() * TAU;
  const a1 = 0.14 + rand() * 0.1, a2 = 0.08 + rand() * 0.08;
  const snowPhase = rand() * TAU;
  const seed = rand() * 50;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const hNorm = (y + height * 0.5) / height;
    if (hNorm < 0.96) {
      const ang = Math.atan2(z, x);
      const ridge =
        1 +
        a1 * Math.sin(ang * 3 + ph1) +
        a2 * Math.sin(ang * 5 + ph2) +
        0.05 * Math.sin(ang * 8 + ph3);
      const ledge = hNorm * 5.0;
      const terrace = 1 + (ledge - Math.floor(ledge) - 0.5) * 0.09;
      const jit = 0.93 + hash3(x + seed, y, z) * 0.14;
      const k = ridge * terrace * jit;
      pos.setX(i, x * k);
      pos.setZ(i, z * k);
      if (hNorm > 0.04) pos.setY(i, y + (hash3(x, y + seed, z) - 0.5) * height * 0.035);
    }
  }
  cone.translate(0, height * 0.5, 0);

  const tmp = new THREE.Color();
  return colorizeGeometry(
    cone,
    (x, y, z) => {
      const ang = Math.atan2(z, x);
      const snowStart = snowLineY + Math.sin(ang * 3 + snowPhase) * 0.25 * (height / 4.5);
      const rockEnd = Math.min(snowStart, height * 0.68);
      const yN = y / height;

      if (y < rockEnd) {
        tmp.lerpColors(P_BASE, P_ROCK, Math.max(0, y / Math.max(0.1, rockEnd)));
      } else if (y < snowStart) {
        tmp.lerpColors(P_ROCK, P_ROCK2, clamp01((y - rockEnd) / Math.max(0.2, height - rockEnd)));
      } else {
        const t = Math.min(1, (y - snowStart) / (0.65 * (height / 4.5)));
        tmp.lerpColors(P_SNOW_EDGE, P_SNOW, t);
        return tmp;
      }
      if (yN < 0.3) tmp.lerp(P_MOSS, (1 - yN / 0.3) * 0.85);
      tmp.multiplyScalar(0.95 + 0.05 * Math.sin(y * 11 + snowPhase));
      return tmp;
    },
    0.09
  );
}

// ---------------------------------------------------------------------------
// Vegetation + rocks (all vertex-colored, mergeable)
// ---------------------------------------------------------------------------

function raggedCone(r: number, h: number, seg: number, jitter: number): THREE.BufferGeometry {
  const c = new THREE.ConeGeometry(r, h, seg, 1);
  const p = c.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i);
    if (y < 0) {
      const k = 1 + (hash3(p.getX(i), y, p.getZ(i)) - 0.5) * 2 * jitter;
      p.setX(i, p.getX(i) * k);
      p.setZ(i, p.getZ(i) * k);
      p.setY(i, y + (hash3(p.getZ(i), y, p.getX(i)) - 0.5) * h * 0.08);
    }
  }
  return c;
}

function lumpy(r: number, detail: number, jitter: number, flatten = 1): THREE.BufferGeometry {
  const g = new THREE.IcosahedronGeometry(r, detail);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const k = 1 + (hash3(x, y, z) - 0.5) * 2 * jitter;
    p.setXYZ(i, x * k, y * k * flatten, z * k);
  }
  return g;
}

export function makePineTree(scale: number, rand: () => number): THREE.BufferGeometry[] {
  const parts: THREE.BufferGeometry[] = [];
  const shade = 0.88 + rand() * 0.25;
  const trunkColor = new THREE.Color(0x5c3d28);
  const trunkDark = new THREE.Color(0x3e2a1c);
  const tmp = new THREE.Color();

  const trunk = new THREE.CylinderGeometry(0.04 * scale, 0.075 * scale, 0.36 * scale, 5);
  trunk.translate(0, 0.18 * scale, 0);
  parts.push(colorizeGeometry(trunk, (_x, y) => tmp.copy(trunkColor).lerp(trunkDark, 1 - clamp01(y / (0.36 * scale)))));
  const flare = new THREE.ConeGeometry(0.11 * scale, 0.09 * scale, 5);
  flare.translate(0, 0.045 * scale, 0);
  parts.push(colorizeGeometry(flare, () => trunkDark));

  const dark = new THREE.Color(0x1d4a31).multiplyScalar(shade);
  const light = new THREE.Color(0x3c7c4a).multiplyScalar(shade);
  const tiers = [
    { r: 0.36, h: 0.44, y: 0.4 },
    { r: 0.29, h: 0.4, y: 0.62 },
    { r: 0.22, h: 0.36, y: 0.83 },
    { r: 0.14, h: 0.32, y: 1.03 },
  ];
  for (const t of tiers) {
    const c = raggedCone(t.r * scale, t.h * scale, 7, 0.16);
    c.rotateY(rand() * Math.PI);
    c.translate((rand() - 0.5) * 0.03 * scale, t.y * scale, (rand() - 0.5) * 0.03 * scale);
    const yBase = (t.y - t.h / 2) * scale;
    parts.push(
      colorizeGeometry(c, (_x, y) => tmp.copy(dark).lerp(light, clamp01((y - yBase) / (t.h * scale))), 0.07)
    );
  }
  return parts;
}

export function makeOakTree(scale: number, rand: () => number, detail = 1): THREE.BufferGeometry[] {
  const parts: THREE.BufferGeometry[] = [];
  const bark = new THREE.Color(0x5a3f2a);
  const barkDark = new THREE.Color(0x432e1e);
  const tmp = new THREE.Color();

  const trunkH = 0.68 * scale;
  const trunk = new THREE.CylinderGeometry(0.05 * scale, 0.105 * scale, trunkH, 6);
  trunk.translate(0, trunkH * 0.5, 0);
  parts.push(
    colorizeGeometry(trunk, (_x, y) => tmp.copy(barkDark).lerp(bark, clamp01(y / (0.25 * scale))))
  );

  const root = new THREE.ConeGeometry(0.135 * scale, 0.1 * scale, 6);
  root.translate(0, 0.05 * scale, 0);
  parts.push(colorizeGeometry(root, () => barkDark));

  const base = new THREE.Color().setHSL(0.27 + rand() * 0.06, 0.45, 0.28 + rand() * 0.06);
  const dark = base.clone().multiplyScalar(0.62);
  const light = base.clone().multiplyScalar(1.3);

  const blobs = 5 + Math.floor(rand() * 2);
  for (let i = 0; i < blobs; i++) {
    const isTop = i === 0;
    const a = ((i - 1) / Math.max(1, blobs - 1)) * TAU + rand() * 0.45;
    const rr = (isTop ? 0.31 : 0.25 + rand() * 0.06) * scale;
    const b = lumpy(rr, detail, 0.14, 0.84);
    const rad = isTop ? 0.03 * scale : (0.16 + rand() * 0.04) * scale;
    const bx = Math.cos(a) * rad;
    const bz = Math.sin(a) * rad;
    const by = (isTop ? 0.84 : 0.63 + rand() * 0.12) * scale;
    b.translate(bx, by, bz);
    parts.push(
      colorizeGeometry(b, (_x, y) => tmp.copy(dark).lerp(light, clamp01((y - 0.42 * scale) / (0.65 * scale))), 0.06)
    );
  }
  return parts;
}

export function makeBirchTree(scale: number, rand: () => number, detail = 1): THREE.BufferGeometry[] {
  const parts: THREE.BufferGeometry[] = [];
  const white = new THREE.Color(0xe9e5d8);
  const mark = new THREE.Color(0x2b2a28);
  const tmp = new THREE.Color();

  const th = 0.86 * scale;
  const trunk = new THREE.CylinderGeometry(0.03 * scale, 0.058 * scale, th, 6);
  trunk.translate(0, th / 2, 0);
  parts.push(
    colorizeGeometry(trunk, (_x, y, z) => {
      const band = y * 11 + z * 40;
      return band - Math.floor(band) < 0.14 ? mark : white;
    })
  );

  const base = new THREE.Color().setHSL(0.19 + rand() * 0.06, 0.55, 0.42 + rand() * 0.06);
  const dark = base.clone().multiplyScalar(0.7);
  const light = base.clone().multiplyScalar(1.25);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * TAU + rand() * 0.6;
    const rr = (i === 3 ? 0.18 : 0.21 + rand() * 0.05) * scale;
    const b = lumpy(rr, detail, 0.16, 1.08);
    const spread = i === 0 || i === 3 ? 0.03 * scale : 0.1 * scale;
    b.translate(
      Math.cos(a) * spread,
      (0.65 + i * 0.15) * scale,
      Math.sin(a) * spread
    );
    parts.push(
      colorizeGeometry(b, (_x, y) => tmp.copy(dark).lerp(light, clamp01((y - 0.5 * scale) / (0.65 * scale))), 0.06)
    );
  }
  return parts;
}

export function makeBush(scale: number, rand: () => number): THREE.BufferGeometry[] {
  const parts: THREE.BufferGeometry[] = [];
  const base = new THREE.Color().setHSL(0.28 + rand() * 0.05, 0.5, 0.26 + rand() * 0.05);
  const dark = base.clone().multiplyScalar(0.65);
  const light = base.clone().multiplyScalar(1.3);
  const tmp = new THREE.Color();
  const n = 3;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + rand();
    const b = lumpy((0.13 + rand() * 0.05) * scale, 1, 0.16, 0.8);
    b.translate(Math.cos(a) * 0.1 * scale, 0.1 * scale, Math.sin(a) * 0.1 * scale);
    parts.push(colorizeGeometry(b, (_x, y) => tmp.copy(dark).lerp(light, clamp01(y / (0.25 * scale))), 0.06));
  }
  if (rand() < 0.5) {
    const berry = new THREE.Color(rand() < 0.5 ? 0xc0392b : 0x7c3aed);
    for (let i = 0; i < 5; i++) {
      const s = new THREE.IcosahedronGeometry(0.018 * scale, 0);
      const a = rand() * TAU;
      s.translate(Math.cos(a) * 0.17 * scale, (0.1 + rand() * 0.12) * scale, Math.sin(a) * 0.17 * scale);
      parts.push(colorizeGeometry(s, () => berry));
    }
  }
  return parts;
}

export function makeRock(scale: number, rand: () => number): THREE.BufferGeometry {
  const g = lumpy(0.22 * scale, 1, 0.22, 0.72);
  g.rotateY(rand() * Math.PI * 2);
  const tint = 0.85 + rand() * 0.3;
  const stone = new THREE.Color(0x7a7e88).multiplyScalar(tint);
  const moss = new THREE.Color(0x56784a);
  const tmp = new THREE.Color();
  return colorizeGeometry(
    g,
    (_x, y) => tmp.copy(stone).lerp(moss, clamp01((y / (0.22 * scale) - 0.1) * 0.9) * 0.6),
    0.1
  );
}

// ---------------------------------------------------------------------------
// Back mountains + spawn cave
// ---------------------------------------------------------------------------

interface PeakInfo {
  x: number;
  z: number;
  r: number;
  height: number;
  snowLineY: number; // Welt-Y ab dem Schnee beginnt
}

export function buildBackMountainsAndCave(
  map: MapDef,
  riverColsAtNorth?: Set<number>
): THREE.Group {
  const group = new THREE.Group();
  const w = map.width;
  const h = map.height;
  const rand = makeRng(4242);
  const sites = ruinSites(map);

  const wp0 = map.waypoints[0];
  const wp1 = map.waypoints[1] ?? wp0;
  const spawnX = (wp0 % w) + 0.5;
  const spawnZ = Math.floor(wp0 / w) + 0.5;
  const nextX = (wp1 % w) + 0.5;
  const nextZ = Math.floor(wp1 / w) + 0.5;
  const dirX = nextX - spawnX;
  const dirZ = nextZ - spawnZ;

  const lastWp = map.waypoints[map.waypoints.length - 1];
  const baseX = (lastWp % w) + 0.5;
  const baseZ = Math.floor(lastWp / w) + 0.5;

  let caveX = spawnX;
  let caveZ = spawnZ;
  let caveYaw = 0;
  if (Math.abs(dirX) >= Math.abs(dirZ)) {
    caveYaw = dirX >= 0 ? Math.PI / 2 : -Math.PI / 2;
    caveX = spawnX - Math.sign(dirX || 1) * 0.25;
  } else {
    caveYaw = dirZ >= 0 ? 0 : Math.PI;
    caveZ = spawnZ - Math.sign(dirZ || 1) * 0.25;
  }

  const mountainParts: THREE.BufferGeometry[] = [];
  const foothills: Array<{ x: number; z: number; r: number }> = [];
  const allPeaks: PeakInfo[] = [];

  const distToBoard = (x: number, z: number): number => {
    const dx = x < 0 ? -x : x > w ? x - w : 0;
    const dz = z < 0 ? -z : z > h ? z - h : 0;
    return Math.hypot(dx, dz);
  };

  // Strenge Spielfeld-Grenze: ragt nicht weiter ins Spielfeld hinein
  const MAX_EDGE_OVERLAP = 0.35;
  const isOutsideBoard = (x: number, z: number, radius: number, spread = 1.32): boolean => {
    return distToBoard(x, z) >= radius * spread - MAX_EDGE_OVERLAP;
  };

  // Ruinen-Schutz (hält u.a. die Ruine im roten Bereich rechts & Lagerfeuer-Ruine frei)
  const hitsRuin = (x: number, z: number, radius: number, extraBuffer = 0.85): boolean => {
    for (const st of sites) {
      if (Math.hypot(x - st.x, z - st.z) < st.r + radius + extraBuffer) return true;
    }
    return false;
  };

  const hitsFrontClearing = (x: number, z: number, extraMargin = 0): boolean => {
    if (Math.hypot(x - spawnX, z - spawnZ) < 1.7 + extraMargin) return true;
    if (Math.hypot(x - baseX, z - baseZ) < 1.5 + extraMargin) return true;
    if (riverColsAtNorth) {
      for (const rCol of riverColsAtNorth) {
        if (Math.hypot(x - (rCol + 0.5), z - 0) < 1.5 + extraMargin) return true;
      }
    }
    return false;
  };

  // Stufe 1: Grüne Vorgebirgs-Hügel (grüne Markierung -> hier wachsen Laubbäume)
  const addFoothill = (cx: number, cz: number, mainR: number, mainH: number) => {
    if (!isOutsideBoard(cx, cz, mainR, 1.24)) return;
    if (hitsFrontClearing(cx, cz)) return;
    if (hitsRuin(cx, cz, mainR * 1.15, 0.95)) return;

    const hill = makeHill(mainR, mainH, 9, rand, 5);
    hill.rotateY(rand() * TAU);
    hill.translate(cx, -0.06, cz);
    mountainParts.push(hill);
    foothills.push({ x: cx, z: cz, r: mainR });

    const ang = rand() * TAU;
    const sx = cx + Math.cos(ang) * mainR * 0.45;
    const sz = cz + Math.sin(ang) * mainR * 0.45;
    const subR = mainR * 0.72;
    if (
      isOutsideBoard(sx, sz, subR, 1.24) &&
      !hitsFrontClearing(sx, sz) &&
      !hitsRuin(sx, sz, subR * 1.15, 0.95)
    ) {
      const sub = makeHill(subR, mainH * 0.68, 7, rand, 4);
      sub.rotateY(rand() * TAU);
      sub.translate(sx, -0.06, sz);
      mountainParts.push(sub);
    }
  };

  // Stufe 2 & 3: Felsige Kämme & Alpengipfel
  // snowRatio === null -> reiner Felsgipfel ohne Schnee!
  const addAlpinePeak = (
    cx: number,
    cz: number,
    mainR: number,
    mainH: number,
    snowRatio: number | null,
    withConiferSlope = true
  ) => {
    if (!isOutsideBoard(cx, cz, mainR, 1.32)) return;
    if (hitsRuin(cx, cz, mainR * 1.1, 0.7)) return;

    const yBase = -0.18;
    const localSnowY = snowRatio !== null ? mainH * snowRatio : mainH + 10;
    const main = makePeak(mainR, mainH, 9, rand, localSnowY, 7);
    main.rotateY(rand() * TAU);
    main.translate(cx, yBase, cz);
    mountainParts.push(main);
    allPeaks.push({
      x: cx,
      z: cz,
      r: mainR * 1.35,
      height: mainH,
      snowLineY: yBase + localSnowY,
    });

    if (withConiferSlope) {
      foothills.push({ x: cx, z: cz, r: mainR });
    }

    for (let s = 0; s < 2; s++) {
      const ang = rand() * TAU;
      const dist = mainR * (0.42 + rand() * 0.24);
      const sx = cx + Math.cos(ang) * dist;
      const sz = cz + Math.sin(ang) * dist;
      const subR = mainR * (0.62 + rand() * 0.16);
      if (!isOutsideBoard(sx, sz, subR, 1.32)) continue;
      if (hitsRuin(sx, sz, subR * 1.1, 0.7)) continue;

      const subH = mainH * (0.56 + rand() * 0.22);
      const subSnowY = snowRatio !== null ? subH * (snowRatio + 0.06) : subH + 10;
      const sub = makePeak(subR, subH, 8, rand, subSnowY, 6);
      sub.rotateY(rand() * TAU);
      sub.translate(sx, yBase, sz);
      mountainParts.push(sub);
      allPeaks.push({
        x: sx,
        z: sz,
        r: subR * 1.35,
        height: subH,
        snowLineY: yBase + subSnowY,
      });
    }
  };

  // -------------------------------------------------------------------------
  // A) STUFE 1: Grüne Vorgebirgs-Hügel (grüne Markierung)
  //    Rechts vor der Ruine (x > w - 0.6) stoppen sie, damit der rote Bereich
  //    komplett frei bleibt.
  // -------------------------------------------------------------------------
  // Nord-Vorgebirge
  for (let x = -3.8; x <= w - 0.6; x += 1.5) {
    const r = 1.35 + rand() * 0.32;
    const hHill = 1.35 + rand() * 0.7;
    const zPos = -(r * 1.18 - 0.25) - rand() * 0.35;
    addFoothill(x + (rand() - 0.5) * 0.32, zPos, r, hHill);
  }
  // West-Vorgebirge
  for (let z = -2.2; z <= h + 1.2; z += 1.5) {
    const r = 1.35 + rand() * 0.32;
    const hHill = 1.35 + rand() * 0.7;
    const xPos = -(r * 1.18 - 0.25) - rand() * 0.35;
    addFoothill(xPos, z + (rand() - 0.5) * 0.32, r, hHill);
  }

  // -------------------------------------------------------------------------
  // B) STUFE 2: Vordere/mittlere Felskette (lila Markierung)
  //    NICHT auf jedem Gipfel Schnee: ~70% reiner Fels, nur ~30% leicht angezuckert
  // -------------------------------------------------------------------------
  // Nord-Mittelkamm
  for (let x = -7.5; x <= w + 1.5; x += 2.2) {
    const r = 2.1 + rand() * 0.45;
    const hMid = 3.7 + rand() * 1.5;
    const zPos = -3.5 - rand() * 1.0;
    const hasSnow = rand() < 0.28 && hMid > 4.4;
    addAlpinePeak(
      x + (rand() - 0.5) * 0.45,
      zPos,
      r,
      hMid,
      hasSnow ? 0.78 + rand() * 0.08 : null
    );
  }
  // West-Mittelkamm
  for (let z = -4.8; z <= h + 1.5; z += 2.2) {
    const r = 2.1 + rand() * 0.45;
    const hMid = 3.7 + rand() * 1.5;
    const xPos = -3.5 - rand() * 1.0;
    const hasSnow = rand() < 0.28 && hMid > 4.4;
    addAlpinePeak(
      xPos,
      z + (rand() - 0.5) * 0.45,
      r,
      hMid,
      hasSnow ? 0.78 + rand() * 0.08 : null
    );
  }

  // -------------------------------------------------------------------------
  // C) STUFE 3: Tiefes, breites Alpen-Hauptmassiv im Hintergrund (doppelt so groß)
  // -------------------------------------------------------------------------
  // Nord-Hauptkette
  for (let x = -12.5; x <= w + 3.5; x += 3.1) {
    const r = 3.2 + rand() * 0.8;
    const hHigh = 6.8 + rand() * 2.5;
    const zPos = -7.4 - rand() * 2.3;
    addAlpinePeak(x + (rand() - 0.5) * 0.65, zPos, r, hHigh, 0.52, false);
  }
  // West-Hauptkette
  for (let z = -9.0; z <= h + 3.0; z += 3.1) {
    const r = 3.2 + rand() * 0.8;
    const hHigh = 6.8 + rand() * 2.5;
    const xPos = -7.4 - rand() * 2.3;
    addAlpinePeak(xPos, z + (rand() - 0.5) * 0.65, r, hHigh, 0.52, false);
  }

  // Mächtiges Nord-West-Eckmassiv im Hintergrund
  addAlpinePeak(-7.8, -7.8, 4.4, 9.8, 0.48, false);
  addAlpinePeak(-11.2, -5.2, 3.8, 8.6, 0.5, false);
  addAlpinePeak(-5.2, -11.2, 3.8, 8.6, 0.5, false);

  // -------------------------------------------------------------------------
  // D) ORANGE LINIEN: Geschwungene Gebirgs-Ausläufer links & rechts
  // -------------------------------------------------------------------------
  // 1. Linker Ausläufer (schwingt vom linken Gebirgsende in S-Kurve nach außen-unten)
  {
    const steps = 7;
    for (let i = 0; i < steps; i++) {
      const t = i / (steps - 1);
      const sx = -3.4 - t * 10.5 - Math.sin(t * Math.PI) * 2.2;
      const sz = (h - 0.8) + t * 10.2 + Math.sin(t * Math.PI * 0.8) * 1.5;
      const taper = 1 - t * 0.62;
      const r = (2.6 * taper) + rand() * 0.35;
      const hSpur = (5.6 * taper) + rand() * 0.8;
      // Vordere Ausläufer-Gipfel teils felsig, teils leicht verschneit
      const snow = t < 0.45 && rand() < 0.55 ? 0.68 + t * 0.2 : null;
      addAlpinePeak(sx + (rand() - 0.5) * 0.4, sz + (rand() - 0.5) * 0.4, r, hSpur, snow);

      // Sanfter grüner Vorhügel entlang der Innenseite des Ausläufers
      if (i % 2 === 0) {
        addFoothill(sx + r * 0.72, sz - r * 0.35, 1.25 * taper + 0.4, 1.3 * taper + 0.4);
      }
    }
  }

  // 2. Rechter Ausläufer (verläuft hinter dem roten Ruinen-Bereich geschwungen nach rechts)
  {
    const steps = 8;
    for (let i = 0; i < steps; i++) {
      const t = i / (steps - 1);
      const sx = (w - 0.5) + t * 14.5;
      // Bleibt klar hinter der Ruine (z <= -3.0) und schwingt sanft nach rechts aus
      const sz = -4.8 + Math.sin(t * Math.PI * 0.85) * 1.4 + t * 1.5;
      const taper = 1 - t * 0.58;
      const r = (2.75 * taper) + rand() * 0.4;
      const hSpur = (6.0 * taper) + rand() * 0.9;
      const snow = t < 0.5 && rand() < 0.6 ? 0.64 + t * 0.22 : null;
      addAlpinePeak(sx + (rand() - 0.5) * 0.4, sz + (rand() - 0.5) * 0.4, r, hSpur, snow);

      // Hintere Begleitkette für Tiefe im rechten Ausläufer
      if (i < steps - 1) {
        const backR = (3.1 * taper) + rand() * 0.45;
        const backH = (7.2 * taper) + rand() * 1.1;
        addAlpinePeak(sx + 0.8, sz - 3.2 - rand() * 1.1, backR, backH, 0.56, false);
      }

      // Flache Vorgebirgs-Hügel nur hinter der Ruine (z <= -2.3)
      if (i % 2 === 1 && sz + r * 0.68 <= -2.2) {
        addFoothill(sx, sz + r * 0.68, 1.2 * taper + 0.45, 1.25 * taper + 0.4);
      }
    }
  }

  // Flankierende Felsgipfel links & rechts der Spawn-Höhle (felsig ohne Schnee)
  for (const side of [-1, 1]) {
    const flank = makePeak(1.3, 2.7, 7, rand, 10, 5);
    const offset = new THREE.Vector3(side * 1.4, -0.08, -1.35).applyAxisAngle(
      new THREE.Vector3(0, 1, 0),
      caveYaw
    );
    const fx = caveX + offset.x;
    const fz = caveZ + offset.z;
    if (isOutsideBoard(fx, fz, 1.3, 1.25) && !hitsRuin(fx, fz, 1.3, 0.7)) {
      flank.translate(fx, offset.y, fz);
      mountainParts.push(flank);
      foothills.push({ x: fx, z: fz, r: 1.3 });
    }
  }

  // -------------------------------------------------------------------------
  // BÄUME:
  //   1. Grüne Zone (Vorgebirgs-Hügel & Fuß): Laubbäume (Eiche & Birke)
  //   2. Berghänge (unterhalb der Schneegrenze): Nadelbäume (Kiefer)
  // -------------------------------------------------------------------------
  if (mountainParts.length > 0) {
    const mergedTerrain = mergeGeometries(mountainParts, false)!;
    const placedTrees: Array<[number, number]> = [];

    // Hilfsfunktion: prüft, ob die Baumspitze (y + treeH) sicher unter der Schneegrenze liegt
    const isBelowSnowLine = (tx: number, tz: number, treeTopY: number): boolean => {
      for (const pk of allPeaks) {
        const d = Math.hypot(tx - pk.x, tz - pk.z);
        if (d < pk.r * 1.15) {
          // Tiefster möglicher Schneerand des Gipfels minus Sicherheitsabstand
          const lowestSnow = pk.snowLineY - 0.28 * (pk.height / 4.5) - 0.2;
          if (treeTopY >= lowestSnow) return false;
        }
      }
      return true;
    };

    // 1) LAUBBÄUME im grünen Bereich (Vorgebirge & Fuß)
    for (const fh of foothills) {
      let deciduousPlaced = 0;
      for (let attempt = 0; attempt < 26 && deciduousPlaced < 4; attempt++) {
        const a = rand() * TAU;
        const rho = fh.r * (0.35 + rand() * 0.72);
        const tx = fh.x + Math.cos(a) * rho;
        const tz = fh.z + Math.sin(a) * rho;

        if (distToBoard(tx, tz) < 0.3) continue;
        if (hitsFrontClearing(tx, tz, 0.1)) continue;
        if (hitsRuin(tx, tz, 0.45, 0.5)) continue;
        if (placedTrees.some(([px, pz]) => Math.hypot(tx - px, tz - pz) < 0.56)) continue;

        const y = surfaceY(mergedTerrain, tx, tz);
        // Laubbäume nur auf den grünen Vorgebirgshügeln & am Fuß (y <= 0.72)
        if (!Number.isFinite(y) || y < -0.04 || y > 0.72) continue;

        const s = 0.52 + rand() * 0.36;
        if (!isBelowSnowLine(tx, tz, y + 1.05 * s)) continue;

        const parts = rand() < 0.62 ? makeOakTree(s, rand, 1) : makeBirchTree(s * 1.05, rand, 1);
        for (const p of parts) {
          p.translate(tx, y - 0.03, tz);
          mountainParts.push(p);
        }
        placedTrees.push([tx, tz]);
        deciduousPlaced++;
      }
    }

    // 2) NADELBÄUME auf den Bergen & Ausläufern unterhalb der Schneegrenze
    for (const pk of allPeaks) {
      let conifersPlaced = 0;
      const targetConifers = pk.height > 5 ? 5 : 4;
      for (let attempt = 0; attempt < 34 && conifersPlaced < targetConifers; attempt++) {
        const a = rand() * TAU;
        const rho = pk.r * (0.32 + rand() * 0.55);
        const tx = pk.x + Math.cos(a) * rho;
        const tz = pk.z + Math.sin(a) * rho;

        if (distToBoard(tx, tz) < 0.45) continue;
        if (hitsFrontClearing(tx, tz, 0.25)) continue;
        if (hitsRuin(tx, tz, 0.5, 0.6)) continue;
        if (placedTrees.some(([px, pz]) => Math.hypot(tx - px, tz - pz) < 0.52)) continue;

        const y = surfaceY(mergedTerrain, tx, tz);
        // Berghänge oberhalb der Talsohle, aber strikt unter der Schneegrenze
        if (!Number.isFinite(y) || y < 0.25 || y > 3.6) continue;

        const s = 0.5 + rand() * 0.42;
        const treeTopY = y + 1.18 * s;
        if (!isBelowSnowLine(tx, tz, treeTopY)) continue;

        const parts = makePineTree(s, rand);
        for (const p of parts) {
          p.translate(tx, y - 0.04, tz);
          mountainParts.push(p);
        }
        placedTrees.push([tx, tz]);
        conifersPlaced++;
      }
    }

    const mountainMesh = new THREE.Mesh(
      mergeGeometries(mountainParts, false),
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88, metalness: 0.04 })
    );
    mountainMesh.castShadow = true;
    mountainMesh.receiveShadow = true;
    group.add(mountainMesh);
  }

  // 2. Open Hollow Cave
  const caveGroup = new THREE.Group();
  caveGroup.position.set(caveX, 0, caveZ);
  caveGroup.rotation.y = caveYaw;

  const cStoneDark = new THREE.Color(0x374151);
  const cStoneLight = new THREE.Color(0x64748b);
  const cWood = new THREE.Color(0x4a321f);
  const caveParts: THREE.BufferGeometry[] = [];

  const archStones = 11;
  const archR = 0.58;
  for (let i = 0; i < archStones; i++) {
    const theta = (i / (archStones - 1)) * Math.PI;
    const stone = new THREE.DodecahedronGeometry(0.22, 0);
    stone.scale(1.15, 0.95, 1.5);
    stone.rotateZ(theta - Math.PI / 2);
    stone.translate(Math.cos(theta) * archR, Math.sin(theta) * archR + 0.06, -0.05);
    caveParts.push(colorizeGeometry(stone, (_x, y) => (y > 0.45 ? cStoneLight : cStoneDark), 0.08));
  }

  const brow = new THREE.DodecahedronGeometry(0.88, 1);
  brow.scale(1.25, 0.65, 0.85);
  brow.translate(0, 0.98, -0.35);
  caveParts.push(colorizeGeometry(brow, () => cStoneLight, 0.08));

  const backWall = new THREE.BoxGeometry(1.6, 1.2, 0.5);
  backWall.translate(0, 0.55, -1.05);
  caveParts.push(colorizeGeometry(backWall, () => cStoneDark));

  for (const side of [-1, 1]) {
    const post = new THREE.BoxGeometry(0.11, 0.62, 0.14);
    post.translate(side * 0.44, 0.31, -0.08);
    caveParts.push(colorizeGeometry(post, () => cWood));
  }
  const lintel = new THREE.BoxGeometry(1.02, 0.11, 0.16);
  lintel.translate(0, 0.63, -0.08);
  caveParts.push(colorizeGeometry(lintel, () => cWood));

  const caveMesh = new THREE.Mesh(
    mergeGeometries(caveParts, false),
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 })
  );
  caveMesh.castShadow = true;
  caveMesh.receiveShadow = true;
  caveGroup.add(caveMesh);

  const tunnel = new THREE.Mesh(
    new THREE.BoxGeometry(0.84, 0.62, 0.82),
    new THREE.MeshBasicMaterial({ color: 0x030508 })
  );
  tunnel.position.set(0, 0.31, -0.44);
  caveGroup.add(tunnel);

  const crystalGeo = new THREE.OctahedronGeometry(0.09, 0);
  const crystalMat = new THREE.MeshStandardMaterial({
    color: 0xffb347,
    emissive: 0xff6b00,
    emissiveIntensity: 2.0,
    roughness: 0.25,
  });
  for (const side of [-1, 1]) {
    const crystal = new THREE.Mesh(crystalGeo, crystalMat);
    crystal.position.set(side * 0.56, 0.48, 0.12);
    caveGroup.add(crystal);
  }

  const caveLight = new THREE.PointLight(0xff8833, 2.2, 4.0, 1.5);
  caveLight.position.set(0, 0.55, 0.35);
  caveGroup.add(caveLight);

  group.add(caveGroup);
  return group;
}