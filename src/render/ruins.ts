import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { MapDef } from "../data/types.ts";
import { colorizeGeometry, hash3, makeRock } from "./mountains.ts";
import type { Campfire } from "./ambient.ts";

// ---------------------------------------------------------------------------
// Ancient ruins around the board (all outside the playable tiles):
//   east:   an overgrown arch gate, columns, fallen drums, gravestones
//   south:  a wanderer's camp: campfire (smoke + embers), tent, crates
//   north-east: a ring of standing stones around a glowing rune altar
// Sites are deterministic so terrain.ts can keep trees and grass off them.
// ---------------------------------------------------------------------------

const TAU = Math.PI * 2;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export interface RuinSite {
  x: number;
  z: number;
  r: number;
  kind: "gate" | "camp" | "stones";
}

export function ruinSites(map: MapDef): RuinSite[] {
  const w = map.width, h = map.height;
  return [
    { x: w + 3.8, z: h * 0.3, r: 2.6, kind: "gate" },
    { x: 3.4, z: h + 3.9, r: 2.6, kind: "camp" },
    { x: w + 4.8, z: -2.8, r: 2.4, kind: "stones" },
  ];
}

export function nearRuin(sites: RuinSite[], x: number, z: number, pad = 0): boolean {
  for (const s of sites) if (Math.hypot(x - s.x, z - s.z) < s.r + pad) return true;
  return false;
}

const RS_LO = new THREE.Color(0x7b808a);
const RS_HI = new THREE.Color(0xaaafb7);
const MOSS = new THREE.Color(0x58804c);
const IVY_A = new THREE.Color(0x3f7a3c);
const IVY_B = new THREE.Color(0x2f6a35);
const WOOD = new THREE.Color(0x5a3b22);
const WOOD2 = new THREE.Color(0x76502e);
const CANVAS = new THREE.Color(0xb08a5a);
const CANVAS2 = new THREE.Color(0x8a6a42);
const tmp = new THREE.Color();

function ruinStone(x: number, y: number, z: number, yMax: number, mossy = 1): THREE.Color {
  tmp.lerpColors(RS_LO, RS_HI, clamp01(y / yMax));
  tmp.multiplyScalar(0.9 + hash3(x * 4, y * 4, z * 4) * 0.2);
  const m = (clamp01(1 - y / 0.55) * 0.6 + (hash3(x * 3, y * 4, z * 3) > 0.8 ? 0.4 : 0)) * mossy;
  tmp.lerp(MOSS, clamp01(m) * 0.8);
  return tmp;
}

interface Built {
  parts: THREE.BufferGeometry[];
  extra: THREE.Object3D[]; // lit things that are not merged (flames, lights, crystals)
  camp?: { x: number; z: number; flames: THREE.Mesh[]; light: THREE.PointLight };
}

function column(b: Built, x: number, z: number, h: number, r: number, broken: boolean) {
  const g = new THREE.CylinderGeometry(r * 0.86, r, h, 8, 3);
  const p = g.attributes.position;
  if (broken) {
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i);
      if (y > h * 0.1) {
        const j = hash3(p.getX(i), y, p.getZ(i));
        p.setY(i, y - j * 0.3 * h);
        p.setX(i, p.getX(i) * (0.9 + j * 0.2));
        p.setZ(i, p.getZ(i) * (0.9 + j * 0.2));
      }
    }
  }
  g.translate(x, h / 2, z);
  b.parts.push(colorizeGeometry(g, (px, py, pz) => ruinStone(px, py, pz, h), 0.09));
  const base = new THREE.BoxGeometry(r * 2.5, 0.1, r * 2.5);
  base.translate(x, 0.05, z);
  b.parts.push(colorizeGeometry(base, (px, py, pz) => ruinStone(px, py, pz, h), 0.08));
  if (!broken) {
    const cap = new THREE.BoxGeometry(r * 2.4, 0.1, r * 2.4);
    cap.translate(x, h + 0.05, z);
    b.parts.push(colorizeGeometry(cap, (px, py, pz) => ruinStone(px, py, pz, h + 0.2, 0.4), 0.08));
  }
}

function block(b: Built, x: number, y: number, z: number, sx: number, sy: number, sz: number, yaw: number, yMax = 2.2, mossy = 1) {
  const g = new THREE.BoxGeometry(sx, sy, sz);
  g.rotateY(yaw);
  g.translate(x, y, z);
  b.parts.push(colorizeGeometry(g, (px, py, pz) => ruinStone(px, py, pz, yMax, mossy), 0.09));
}

function ivy(b: Built, x: number, y: number, z: number, n: number, spread: number, rand: () => number) {
  for (let i = 0; i < n; i++) {
    const g = new THREE.IcosahedronGeometry(0.06 + rand() * 0.07, 0);
    g.scale(1.2, 1, 1);
    g.translate(x + (rand() - 0.5) * spread, y + (rand() - 0.5) * spread * 1.6, z + (rand() - 0.5) * spread);
    b.parts.push(colorizeGeometry(g, () => (rand() < 0.5 ? IVY_A : IVY_B), 0.1));
  }
}

function flagstones(b: Built, rand: () => number, count: number, radius: number) {
  for (let i = 0; i < count; i++) {
    const a = rand() * TAU, d = Math.sqrt(rand()) * radius;
    const rr = 0.18 + rand() * 0.14;
    const g = new THREE.CylinderGeometry(rr, rr, 0.04, 6);
    g.rotateY(rand() * TAU);
    g.translate(Math.cos(a) * d, 0.02, Math.sin(a) * d);
    b.parts.push(colorizeGeometry(g, (px, py, pz) => ruinStone(px, py + 0.1, pz, 0.6, 1.4), 0.1));
  }
}

function rubble(b: Built, rand: () => number, count: number, radius: number) {
  for (let i = 0; i < count; i++) {
    const a = rand() * TAU, d = Math.sqrt(rand()) * radius;
    const rk = makeRock(0.3 + rand() * 0.45, rand);
    rk.translate(Math.cos(a) * d, 0.02, Math.sin(a) * d);
    b.parts.push(rk);
  }
}

function grave(b: Built, x: number, z: number, yaw: number, rand: () => number) {
  const lean = (rand() - 0.5) * 0.25;
  const slab = new THREE.BoxGeometry(0.4, 0.5, 0.1);
  slab.translate(0, 0.25, 0);
  const top = new THREE.CylinderGeometry(0.2, 0.2, 0.1, 10, 1, false, 0, Math.PI);
  top.rotateX(Math.PI / 2);
  top.translate(0, 0.5, 0);
  for (const g of [slab, top]) {
    g.rotateZ(lean);
    g.rotateY(yaw);
    g.translate(x, 0, z);
    b.parts.push(colorizeGeometry(g, (px, py, pz) => ruinStone(px, py, pz, 0.7), 0.1));
  }
  // carved rune strokes
  const dark = new THREE.Color(0x2c3038);
  for (let i = 0; i < 3; i++) {
    const r = new THREE.BoxGeometry(0.2 - i * 0.04, 0.02, 0.012);
    r.translate(0, 0.42 - i * 0.07, 0.055);
    r.rotateZ(lean);
    r.rotateY(yaw);
    r.translate(x, 0, z);
    b.parts.push(colorizeGeometry(r, () => dark));
  }
  const v = new THREE.BoxGeometry(0.02, 0.2, 0.012);
  v.translate(0, 0.32, 0.055);
  v.rotateZ(lean);
  v.rotateY(yaw);
  v.translate(x, 0, z);
  b.parts.push(colorizeGeometry(v, () => dark));
}

function fallenDrums(b: Built, x: number, z: number, yaw: number, rand: () => number) {
  let off = 0;
  for (let i = 0; i < 3; i++) {
    const len = 0.45 + rand() * 0.4;
    const g = new THREE.CylinderGeometry(0.2, 0.2, len, 8);
    g.rotateZ(Math.PI / 2);
    g.translate(off + len / 2, 0.2, (rand() - 0.5) * 0.12);
    g.rotateY(yaw);
    g.translate(x, 0, z);
    b.parts.push(colorizeGeometry(g, (px, py, pz) => ruinStone(px, py, pz, 0.5, 1.3), 0.09));
    off += len + 0.05 + rand() * 0.15;
  }
}

function buildGate(rand: () => number): Built {
  const b: Built = { parts: [], extra: [] };
  const N_L = 5, N_R = 3;
  for (const side of [-1, 1]) {
    const n = side < 0 ? N_L : N_R;
    for (let i = 0; i < n; i++) {
      block(b, side * 0.95 + (rand() - 0.5) * 0.04, 0.19 + i * 0.38, (rand() - 0.5) * 0.04, 0.52, 0.38, 0.52, (rand() - 0.5) * 0.1, 2.4);
    }
  }
  // partial arch: springs from the tall pillar, the keystone and right half are gone
  for (let i = 0; i < 6; i++) {
    const th = Math.PI - i * 0.17 * Math.PI;
    const g = new THREE.BoxGeometry(0.34, 0.3, 0.52);
    g.rotateZ(th - Math.PI / 2);
    g.translate(Math.cos(th) * 0.95, 1.9 + Math.sin(th) * 0.95, 0);
    b.parts.push(colorizeGeometry(g, (px, py, pz) => ruinStone(px, py, pz, 3.0, 0.5), 0.09));
  }
  // fallen arch stones + toppled pillar block
  block(b, 0.3, 0.15, 0.9, 0.34, 0.3, 0.5, 0.7, 1);
  block(b, -0.4, 0.15, 1.1, 0.34, 0.3, 0.5, -0.4, 1);
  block(b, 1.3, 0.2, 0.6, 0.52, 0.38, 0.52, 0.9, 1);
  ivy(b, -0.95, 1.1, 0.2, 9, 0.3, rand);
  ivy(b, -0.7, 2.4, 0.1, 5, 0.5, rand);
  // flanking columns
  column(b, -2.2, -0.2, 1.7, 0.22, false);
  column(b, 2.1, 0.1, 1.1, 0.22, true);
  column(b, -1.9, 1.7, 0.6, 0.22, true);
  fallenDrums(b, 0.8, -1.1, 0.4, rand);
  for (let i = 0; i < 4; i++) grave(b, -1.6 + i * 0.75 + (rand() - 0.5) * 0.2, 2.2 + (rand() - 0.5) * 0.3, (rand() - 0.5) * 0.4, rand);
  flagstones(b, rand, 16, 2.1);
  rubble(b, rand, 7, 2.3);
  return b;
}

function buildCamp(rand: () => number): Built {
  const b: Built = { parts: [], extra: [] };
  // stone ring + logs
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * TAU;
    const rk = makeRock(0.3, rand);
    rk.translate(Math.cos(a) * 0.34, 0.02, Math.sin(a) * 0.34);
    b.parts.push(rk);
  }
  for (let i = 0; i < 3; i++) {
    const log = new THREE.CylinderGeometry(0.045, 0.05, 0.5, 6);
    log.rotateZ(Math.PI / 2 - 0.25);
    log.rotateY((i / 3) * TAU + 0.4);
    log.translate(0, 0.07, 0);
    b.parts.push(colorizeGeometry(log, () => (i % 2 ? WOOD : WOOD2), 0.1));
  }
  const ash = new THREE.CircleGeometry(0.3, 10);
  ash.rotateX(-Math.PI / 2);
  ash.translate(0, 0.012, 0);
  b.parts.push(colorizeGeometry(ash, () => new THREE.Color(0x1d1b1a)));

  // tent
  const tent = new THREE.ConeGeometry(0.62, 0.8, 4);
  tent.rotateY(Math.PI / 4);
  tent.scale(1, 1, 1.35);
  tent.translate(-1.5, 0.4, -0.5);
  b.parts.push(colorizeGeometry(tent, (_x, y) => (y > 0.7 ? CANVAS2 : CANVAS), 0.1));
  const flap = new THREE.BoxGeometry(0.28, 0.5, 0.02);
  flap.translate(-1.5, 0.27, 0.12);
  b.parts.push(colorizeGeometry(flap, () => new THREE.Color(0x1d1a18)));
  for (const s of [-1, 1]) {
    const peg = new THREE.CylinderGeometry(0.012, 0.012, 0.22, 4);
    peg.translate(-1.5 + s * 0.65, 0.11, 0.55);
    b.parts.push(colorizeGeometry(peg, () => WOOD));
  }
  // props: log seats, crates, barrel
  for (const [x, z, yaw] of [[0.8, 0.5, 0.5], [-0.3, 0.9, -0.3]] as const) {
    const seat = new THREE.CylinderGeometry(0.1, 0.1, 0.55, 7);
    seat.rotateZ(Math.PI / 2);
    seat.rotateY(yaw);
    seat.translate(x, 0.1, z);
    b.parts.push(colorizeGeometry(seat, () => WOOD2, 0.1));
  }
  block(b, 1.5, 0.15, -0.6, 0.34, 0.3, 0.34, 0.3, 1, 0);
  block(b, 1.85, 0.12, -0.35, 0.26, 0.24, 0.26, -0.2, 1, 0);
  const barrel = new THREE.CylinderGeometry(0.13, 0.13, 0.34, 9);
  barrel.translate(1.45, 0.17, -1.0);
  b.parts.push(colorizeGeometry(barrel, (_x, y) => (Math.abs(y - 0.17) > 0.12 ? new THREE.Color(0x3a3a40) : WOOD), 0.08));
  // crumbled wall piece + broken columns
  for (let i = 0; i < 3; i++) block(b, 0.2 + i * 0.5, 0.18 + (i === 1 ? 0.36 : 0), -2.0, 0.5, 0.36, 0.5, (rand() - 0.5) * 0.15, 1.2);
  column(b, -2.5, 1.4, 1.2, 0.2, true);
  column(b, 2.4, 1.0, 0.6, 0.2, true);
  flagstones(b, rand, 12, 2.0);
  rubble(b, rand, 6, 2.3);

  // fire: additive flames + warm light (animated by Ambient)
  const mat = (c: number, o: number) =>
    new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false });
  const f1 = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.34, 6), mat(0xff7b1f, 0.85));
  f1.position.y = 0.22;
  const f2 = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.22, 5), mat(0xffd75e, 0.95));
  f2.position.y = 0.17;
  const light = new THREE.PointLight(0xff8a3a, 1.4, 3.4, 1.6);
  light.position.set(0, 0.45, 0);
  b.extra.push(f1, f2, light);
  b.camp = { x: 0, z: 0, flames: [f1, f2], light };
  return b;
}

function buildStones(rand: () => number): Built {
  const b: Built = { parts: [], extra: [] };
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU + 0.3;
    const h = 1.05 + rand() * 0.65;
    const g = new THREE.CylinderGeometry(0.13, 0.22, h, 4);
    g.rotateY(rand() * TAU);
    g.rotateZ((rand() - 0.5) * 0.12);
    g.translate(Math.cos(a) * 1.35, h / 2, Math.sin(a) * 1.35);
    b.parts.push(colorizeGeometry(g, (px, py, pz) => ruinStone(px, py, pz, 1.7), 0.1));
    ivy(b, Math.cos(a) * 1.35, 0.35, Math.sin(a) * 1.35, 2, 0.2, rand);
  }
  block(b, 0, 0.13, 0, 0.8, 0.26, 0.8, 0.2, 1, 0.6);
  block(b, 0, 0.32, 0, 0.55, 0.12, 0.55, -0.1, 1, 0.3);
  // lintel resting on two stones
  block(b, 2.0, 0.25, 0.9, 0.9, 0.2, 0.34, 0.7, 1);
  flagstones(b, rand, 10, 1.9);
  rubble(b, rand, 5, 2.2);

  const rune = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.1, 0),
    new THREE.MeshStandardMaterial({ color: 0x9be7ff, emissive: 0x38bdf8, emissiveIntensity: 2.2, roughness: 0.2 })
  );
  rune.scale.set(0.8, 1.4, 0.8);
  rune.position.set(0, 0.62, 0);
  const l = new THREE.PointLight(0x5bc8ff, 0.9, 3.2, 1.6);
  l.position.set(0, 0.7, 0);
  b.extra.push(rune, l);
  return b;
}

export interface RuinsResult {
  group: THREE.Group;
  campfires: Campfire[];
  runes: THREE.Mesh[];
}

export function buildRuins(map: MapDef, heightAt: (x: number, z: number) => number): RuinsResult {
  const group = new THREE.Group();
  const campfires: Campfire[] = [];
  const runes: THREE.Mesh[] = [];
  const w = map.width, h = map.height;
  const rand = (() => {
    let s = 1357;
    return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  })();

  for (const site of ruinSites(map)) {
    const built = site.kind === "gate" ? buildGate(rand) : site.kind === "camp" ? buildCamp(rand) : buildStones(rand);
    const y0 = heightAt(site.x, site.z);
    const yaw = Math.atan2(w / 2 - site.x, h / 2 - site.z); // local +Z faces the board
    const m = new THREE.Matrix4().makeRotationY(yaw).setPosition(site.x, y0, site.z);
    for (const p of built.parts) p.applyMatrix4(m);
    const mesh = new THREE.Mesh(
      mergeGeometries(built.parts, false)!,
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 })
    );
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);

    for (const o of built.extra) {
      o.position.applyMatrix4(m);
      if ((o as THREE.Mesh).isMesh) {
        o.rotation.y += yaw;
        if ((o as THREE.Mesh).material instanceof THREE.MeshStandardMaterial) runes.push(o as THREE.Mesh);
      }
      group.add(o);
    }
    if (built.camp) {
      campfires.push({ x: site.x, y: y0, z: site.z, flames: built.camp.flames, light: built.camp.light });
    }
  }
  return { group, campfires, runes };
}