import * as THREE from "three";
import type { MapDef } from "../data/types.ts";
import { makeNoiseTexture } from "./procedural.ts";
import {
  buildBackMountainsAndCave,
  colorizeGeometry,
  makeBirchTree,
  makeBush,
  makeOakTree,
  makePineTree,
  makeRock,
  setMountainTheme,
} from "./mountains.ts";
import type { BiomeTheme } from "../data/themes.ts";
import { buildRiverAndBridges } from "./river.ts";
import { createPathTelegraph } from "./pathTelegraph.ts";
import { createVortex, VORTEX_BEACON, VORTEX_SPAWN } from "./vortex.ts";
import { buildBeaconTower } from "./beacon.ts";
import { CollapseFX, type CollapseFxSink } from "./collapseFx.ts";
import { buildRuins, ruinSites } from "./ruins.ts";
import { Ambient, SwayInstances } from "./ambient.ts";
import type { FxLike } from "./ambient.ts";
import type { RiverBuildResult } from "./river.ts";
import { buildBackdrop, buildGroundDetail, fbm, grassColorAt, setTerrainTheme, SUN_OFFSET } from "./terrain.ts";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { CaveGate } from "./cave.ts";

// scene.background and fog color: use this in game.ts so the sky dome, fog and
// background all agree (new THREE.Color(SKY_HORIZON)).
export { SKY_HORIZON } from "./terrain.ts";

function valueNoise(x: number, z: number, seed = 42): number {
  const n = Math.sin(x * 12.9898 + z * 78.233 + seed) * 43758.5453;
  return n - Math.floor(n);
}

const sstep = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export interface ShrineHandle {
  group: THREE.Group;
  crystal: THREE.Mesh;
  light: THREE.PointLight;
  flames: THREE.Mesh[];
  cracks: THREE.Mesh[];
  /** local y of the crystal when lit / when the beacon has broken */
  crystalHomeY: number;
  crystalBrokenY: number;
  /** local y of the flame (spawn embers / bursts here) */
  topY: number;
}

export interface Scene {
  /** Victory: the spawn cave collapses and seals the entrance (resetCave on restart). */
  startCaveCollapse: () => void;
  resetCave: () => void;
  readonly caveCollapsing: boolean;
  /** world position of the cave mouth (camera target) */
  caveWorld: THREE.Vector3;
  /** 0..1: the spawn vortex pinches shut; above 1 it is gone */
  setCavePull: (p: number) => void;
  /** 0..1 victory celebration: pillar of light above the beacon */
  setCelebrate: (v: number, time: number) => void;
  /** birds circle over the beacon instead of flying through */
  setBirdsCelebrate: (on: boolean) => void;
  /** cave collapse impacts, strength 0..1 (camera shake) */
  onCaveImpact?: (strength: number) => void;
  root: THREE.Group;
  floor: THREE.Mesh;
  path: THREE.InstancedMesh;
  base: THREE.Mesh;
  shrine: ShrineHandle;
  /** lives ratio 0..1: grows tower cracks, dims windows, drives smoke. Call every frame. */
  setShrineState: (ratio: number) => void;
  /** pre-wave path telegraphing: true = build phase (chevrons visible), false = wave active. */
  setTelegraphActive: (active: boolean) => void;
  /** give the ambient system the particle FX (smoke, embers, collapse dust). Call once after both exist. */
  attachFx: (fx: FxLike & CollapseFxSink) => void;
  /** Defeat: the beacon tower falls apart and leaves rubble (until resetShrineCollapse). */
  startShrineCollapse: () => void;
  /** Restart: tower stands again, rubble gone, smoke back at the flame. */
  resetShrineCollapse: () => void;
  /** true while the tower is collapsing / lying in ruins (the game must not drive the crystal then) */
  readonly shrineCollapsing: boolean;
  /** world position of the beacon tower (camera target for the defeat flight) */
  shrineWorld: THREE.Vector3;
  /** called on every collapse impact with a strength 0..1.2: use it for camera shake */
  onShrineImpact?: (strength: number) => void;
  update?: (time: number, zoomDistance?: number, dt?: number) => void;
}

const DIRT = new THREE.Color(0x9a8458);
const WET = new THREE.Color(0x3f6a3b);

// Board floor: subdivided plane, per-vertex color from the same meadow palette
// the terrain uses (so board and landscape blend), subtle tile checker, packed
// dirt next to the road and damp, darker grass next to water.
function buildFloor(map: MapDef, river: RiverBuildResult, bridgeTiles: Set<number>): THREE.Mesh {
  const w = map.width, h = map.height;
  const seg = 4;
  const geo = new THREE.PlaneGeometry(w, h, w * seg, h * seg);
  const pos = geo.attributes.position;
  const col = new Float32Array(pos.count * 3);
  const c = new THREE.Color();

  const isPath = (cx: number, cz: number) => {
    if (cx < 0 || cz < 0 || cx >= w || cz >= h) return false;
    const i = cz * w + cx;
    return map.tiles[i] === 1 && !bridgeTiles.has(i);
  };
  const isRiver = (cx: number, cz: number) => cx >= 0 && cz >= 0 && cx < w && cz < h && river.riverCells.has(cz * w + cx);
  const rectDist = (px: number, pz: number, cx: number, cz: number) => {
    const dx = Math.max(cx - px, 0, px - (cx + 1));
    const dz = Math.max(cz - pz, 0, pz - (cz + 1));
    return Math.hypot(dx, dz);
  };

  for (let i = 0; i < pos.count; i++) {
    // plane is rotated -90deg about X: world x = lx + w/2, world z = h/2 - ly
    const x = pos.getX(i) + w / 2;
    const z = h / 2 - pos.getY(i);
    const c0 = Math.min(w - 1, Math.max(0, Math.floor(x)));
    const r0 = Math.min(h - 1, Math.max(0, Math.floor(z)));
    grassColorAt(x, z, c);
    c.multiplyScalar(((c0 + r0) & 1) === 0 ? 1.03 : 0.97);

    let dPath = 9, dRiver = 9;
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        const cx = c0 + dc, cz = r0 + dr;
        if (isPath(cx, cz)) dPath = Math.min(dPath, rectDist(x, z, cx, cz));
        if (isRiver(cx, cz)) dRiver = Math.min(dRiver, rectDist(x, z, cx, cz));
      }
    }
    const n = fbm(x * 3, z * 3, 21, 2);
    c.lerp(DIRT, (1 - sstep(0, 0.5, dPath - (n - 0.5) * 0.3)) * 0.5);
    c.lerp(WET, (1 - sstep(0, 0.55, dRiver)) * 0.45);
    col[i * 3] = c.r;
    col[i * 3 + 1] = c.g;
    col[i * 3 + 2] = c.b;
  }
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));

  const mat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    vertexColors: true,
    roughness: 0.88,
    metalness: 0.02,
    roughnessMap: makeNoiseTexture(256, 35, 6),
    bumpMap: makeNoiseTexture(256, 35, 6),
    bumpScale: 0.015,
  });
  const floor = new THREE.Mesh(geo, mat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(w / 2, 0.005, h / 2);
  floor.receiveShadow = true;
  return floor;
}

// Pebbles on the road and a rim of chunky stones where it meets the meadow.
function buildPathDecor(map: MapDef, bridgeTiles: Set<number>, riverCells: Set<number>): THREE.Mesh | null {
  const w = map.width, h = map.height;
  const rand = (() => {
    let s = 4711;
    return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  })();
  const stones = [0x8a8579, 0x9b9484, 0x77746c, 0xa89f8a, 0x6f7078].map((v) => new THREE.Color(v));
  const moss = new THREE.Color(0x5a7a4a);
  const parts: THREE.BufferGeometry[] = [];

  const stone = (x: number, y: number, z: number, r: number, mossy: boolean) => {
    const g = new THREE.IcosahedronGeometry(r, 0);
    g.scale(1.25, 0.6, 1.1);
    g.rotateY(rand() * Math.PI * 2);
    g.translate(x, y, z);
    const base = mossy ? moss : stones[Math.floor(rand() * stones.length)];
    parts.push(colorizeGeometry(g, () => base, 0.1));
  };

  for (let row = 0; row < h; row++) {
    for (let col = 0; col < w; col++) {
      const idx = row * w + col;
      if (map.tiles[idx] !== 1 || bridgeTiles.has(idx)) continue;
      for (let i = 0; i < 5; i++) {
        stone(col + 0.1 + rand() * 0.8, 0.048, row + 0.1 + rand() * 0.8, 0.025 + rand() * 0.03, false);
      }
      const nbs: Array<[number, number]> = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      for (const [dc, dr] of nbs) {
        const nc = col + dc, nr = row + dr;
        if (nc < 0 || nr < 0 || nc >= w || nr >= h) continue;
        const ni = nr * w + nc;
        if (map.tiles[ni] === 1 || riverCells.has(ni)) continue;
        for (let k = 0; k < 3; k++) {
          const along = -0.38 + rand() * 0.76;
          const out = 0.5 + (rand() - 0.5) * 0.05;
          const px = col + 0.5 + (dc !== 0 ? dc * out : along);
          const pz = row + 0.5 + (dr !== 0 ? dr * out : along);
          stone(px, 0.04, pz, 0.05 + rand() * 0.05, rand() < 0.2);
        }
      }
    }
  }
  if (!parts.length) return null;
  const mesh = new THREE.Mesh(
    mergeGeometries(parts, false),
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 })
  );
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

// Wooden fence along the east and south edges (mountains close the other two),
// with gaps wherever a road or the river leaves the board.
function buildFence(map: MapDef, river: RiverBuildResult, tint?: number): THREE.Mesh | null {
  const w = map.width, h = map.height;
  const parts: THREE.BufferGeometry[] = [];
  const woodA = new THREE.Color(tint ?? 0x7a5636);
  const woodB = new THREE.Color(tint ?? 0x6a4a2e);
  if (tint !== undefined) woodB.multiplyScalar(0.82);
  const posts = new Set<string>();
  const rand = (() => {
    let s = 91;
    return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  })();

  const open = (col: number, row: number) => {
    const i = row * w + col;
    return map.tiles[i] === 1 || river.riverCells.has(i);
  };
  const post = (x: number, z: number) => {
    const key = `${x.toFixed(2)},${z.toFixed(2)}`;
    if (posts.has(key)) return;
    posts.add(key);
    const g = new THREE.BoxGeometry(0.06, 0.3 + rand() * 0.04, 0.06);
    g.rotateY(rand() * 0.6);
    g.translate(x, 0.15, z);
    parts.push(colorizeGeometry(g, () => (rand() < 0.5 ? woodA : woodB), 0.08));
  };
  const rail = (x0: number, z0: number, x1: number, z1: number) => {
    const len = Math.hypot(x1 - x0, z1 - z0);
    const alongX = Math.abs(x1 - x0) > Math.abs(z1 - z0);
    for (const y of [0.12, 0.24]) {
      const g = alongX ? new THREE.BoxGeometry(len, 0.028, 0.03) : new THREE.BoxGeometry(0.03, 0.028, len);
      g.translate((x0 + x1) / 2, y, (z0 + z1) / 2);
      parts.push(colorizeGeometry(g, () => woodB, 0.08));
    }
  };

  const off = 0.07;
  for (let i = 0; i < w * 2; i++) { // south edge
    const x0 = i * 0.5, x1 = x0 + 0.5;
    if (open(Math.min(w - 1, Math.floor(x0 + 0.25)), h - 1)) continue;
    post(x0, h + off); post(x1, h + off); rail(x0, h + off, x1, h + off);
  }
  for (let i = 0; i < h * 2; i++) { // east edge
    const z0 = i * 0.5, z1 = z0 + 0.5;
    if (open(w - 1, Math.min(h - 1, Math.floor(z0 + 0.25)))) continue;
    post(w + off, z0); post(w + off, z1); rail(w + off, z0, w + off, z1);
  }
  if (!parts.length) return null;
  const mesh = new THREE.Mesh(
    mergeGeometries(parts, false),
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 })
  );
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

// Dreht die rechte Tempel-/Säulenruine (rot markiert) um ihr eigenes Zentrum,
// sodass Säulen, Bogen und Trümmer schön zur Kamera zeigen.
function rotateRightRuin(
  ruins: ReturnType<typeof buildRuins>,
  map: MapDef,
  yawDelta = Math.PI * 0.72
) {
  const sites = ruinSites(map);
  const rightSites = sites.filter((s) => s.x > map.width);
  if (rightSites.length === 0) return;

  // Die große Tempel-/Säulenruine liegt weiter südlich (+Z) als der nördliche Runenkreis
  const targetSite = rightSites.reduce((best, cur) => (cur.z > best.z ? cur : best));
  const cos = Math.cos(yawDelta);
  const sin = Math.sin(yawDelta);
  const maxR = targetSite.r + 2.2;

  const rotatePoint = (x: number, z: number): [number, number] => {
    const dx = x - targetSite.x;
    const dz = z - targetSite.z;
    return [targetSite.x + dx * cos + dz * sin, targetSite.z - dx * sin + dz * cos];
  };

  const protectedObjs = new Set<THREE.Object3D>(ruins.runes);
  for (const camp of ruins.campfires) {
    for (const fl of camp.flames) protectedObjs.add(fl);
    protectedObjs.add(camp.light);
  }

  ruins.group.updateMatrixWorld(true);
  const tmpPos = new THREE.Vector3();

  ruins.group.traverse((obj) => {
    if (protectedObjs.has(obj)) return;
    if (!(obj instanceof THREE.Mesh) || !obj.geometry) return;

    obj.getWorldPosition(tmpPos);
    // Falls die Ruine ein eigenes Objekt mit Weltposition nahe targetSite ist:
    if (tmpPos.lengthSq() > 0.5) {
      if (Math.hypot(tmpPos.x - targetSite.x, tmpPos.z - targetSite.z) <= maxR) {
        const [nx, nz] = rotatePoint(obj.position.x, obj.position.z);
        obj.position.set(nx, obj.position.y, nz);
        obj.rotation.y += yawDelta;
      }
      return;
    }

    // Falls alle Ruinen in einer gemeinsamen Welt-Geometrie gemerged wurden:
    // nur die Vertices innerhalb des rechten Ruinen-Radius drehen
    const geo = obj.geometry.clone();
    const pos = geo.attributes.position;
    const nor = geo.attributes.normal;
    if (!pos) return;

    let changed = false;
    for (let i = 0; i + 2 < pos.count; i += 3) {
      const cx = (pos.getX(i) + pos.getX(i + 1) + pos.getX(i + 2)) / 3;
      const cz = (pos.getZ(i) + pos.getZ(i + 1) + pos.getZ(i + 2)) / 3;
      if (Math.hypot(cx - targetSite.x, cz - targetSite.z) > maxR) continue;

      changed = true;
      for (let v = 0; v < 3; v++) {
        const idx = i + v;
        const [nx, nz] = rotatePoint(pos.getX(idx), pos.getZ(idx));
        pos.setX(idx, nx);
        pos.setZ(idx, nz);

        if (nor) {
          const nX = nor.getX(idx);
          const nZ = nor.getZ(idx);
          nor.setX(idx, nX * cos + nZ * sin);
          nor.setZ(idx, -nX * sin + nZ * cos);
        }
      }
    }

    if (changed) {
      pos.needsUpdate = true;
      if (nor) nor.needsUpdate = true;
      geo.computeBoundingSphere();
      obj.geometry = geo;
    }
  });
}

// Füllt den gelb markierten südlichen Bereich mit einem verwitterten Steinplatten-Pfad
// vom Flussufer hinüber zur rechten Ruine sowie einem mystischen Wegschrein.
function buildSouthMysticPathAndShrine(
  map: MapDef,
  heightAt: (x: number, z: number) => number,
  river: RiverBuildResult
): { group: THREE.Group; crystal: THREE.Mesh } {
  const group = new THREE.Group();
  const w = map.width;
  const h = map.height;
  const rand = (() => {
    let s = 5150;
    return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  })();

  const sites = ruinSites(map);
  const rightSite = sites
    .filter((s) => s.x > w)
    .reduce<typeof sites[number] | null>((best, cur) => (!best || cur.z > best.z ? cur : best), null);

  const riverXAtSouth = river.extX(h + 2.2);
  const start = new THREE.Vector3(riverXAtSouth + 1.5, 0, h + 2.1);
  const mid1 = new THREE.Vector3((riverXAtSouth + w) * 0.52, 0, h + 3.35);
  const mid2 = new THREE.Vector3(w + 1.55, 0, h + 1.55);
  const end = rightSite
    ? new THREE.Vector3(rightSite.x - 1.35, 0, rightSite.z + 1.35)
    : new THREE.Vector3(w + 2.2, 0, h * 0.62);

  const curve = new THREE.CatmullRomCurve3([start, mid1, mid2, end]);

  const parts: THREE.BufferGeometry[] = [];
  const stonePalette = [0x8b867b, 0x9b9587, 0x76756e, 0xa39c8b].map((hex) => new THREE.Color(hex));
  const mossCol = new THREE.Color(0x567a48);
  const woodCol = new THREE.Color(0x5c3e26);
  const darkStone = new THREE.Color(0x585e6b);

  // 1. Alter, leicht überwucherter Steinplatten-Pfad zur Ruine
  const slabCount = 26;
  for (let i = 0; i <= slabCount; i++) {
    const t = i / slabCount;
    const pt = curve.getPoint(t);
    const tangent = curve.getTangent(t);
    const perpX = -tangent.z;
    const perpZ = tangent.x;

    const sideJitter = (rand() - 0.5) * 0.42;
    const px = pt.x + perpX * sideJitter;
    const pz = pt.z + perpZ * sideJitter;
    const py = heightAt(px, pz);

    const slab = new THREE.IcosahedronGeometry(0.24 + rand() * 0.09, 0);
    slab.scale(1.35, 0.24, 1.05);
    slab.rotateY(Math.atan2(tangent.x, tangent.z) + (rand() - 0.5) * 0.45);
    slab.translate(px, py + 0.025, pz);

    const baseCol = stonePalette[Math.floor(rand() * stonePalette.length)];
    parts.push(
      colorizeGeometry(
        slab,
        (_x, y) => (y < py + 0.028 && rand() < 0.35 ? mossCol : baseCol),
        0.09
      )
    );

    // Kleine Begleit-Kiesel am Wegrand
    if (rand() < 0.65) {
      const side = rand() < 0.5 ? -1 : 1;
      const kx = pt.x + perpX * side * (0.42 + rand() * 0.25);
      const kz = pt.z + perpZ * side * (0.42 + rand() * 0.25);
      const ky = heightAt(kx, kz);
      const pebble = new THREE.IcosahedronGeometry(0.06 + rand() * 0.05, 0);
      pebble.scale(1.2, 0.6, 1.1);
      pebble.translate(kx, ky + 0.03, kz);
      parts.push(colorizeGeometry(pebble, () => (rand() < 0.3 ? mossCol : stonePalette[2]), 0.1));
    }
  }

  // 2. Hölzerne Weglaterne am Pfadanfang (verbindet das Lagerfeuer-Thema mit dem Pfad)
  {
    const lx = start.x - 0.35;
    const lz = start.z - 0.45;
    const ly = heightAt(lx, lz);

    const post = new THREE.BoxGeometry(0.08, 0.72, 0.08);
    post.translate(lx, ly + 0.36, lz);
    parts.push(colorizeGeometry(post, () => woodCol, 0.08));

    const arm = new THREE.BoxGeometry(0.28, 0.06, 0.06);
    arm.translate(lx + 0.11, ly + 0.68, lz);
    parts.push(colorizeGeometry(arm, () => woodCol, 0.08));

    const cap = new THREE.ConeGeometry(0.11, 0.1, 4);
    cap.translate(lx + 0.21, ly + 0.61, lz);
    parts.push(colorizeGeometry(cap, () => darkStone, 0.08));

    const lanternGlass = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.065, 0),
      new THREE.MeshStandardMaterial({
        color: 0xffd27d,
        emissive: 0xff8c24,
        emissiveIntensity: 1.9,
        roughness: 0.2,
      })
    );
    lanternGlass.position.set(lx + 0.21, ly + 0.51, lz);
    group.add(lanternGlass);

    const lanternLight = new THREE.PointLight(0xff9933, 1.3, 4.5, 1.6);
    lanternLight.position.set(lx + 0.21, ly + 0.55, lz);
    group.add(lanternLight);
  }

  // 3. Mystischer Wegschrein / Runenkreis im Zentrum des gelben Bereichs
  const sx = mid1.x + 0.35;
  const sz = mid1.z - 0.45;
  const sy = heightAt(sx, sz);

  // Zweistufiges bemoostes Steinpodest
  const baseStep = new THREE.CylinderGeometry(0.72, 0.84, 0.11, 8);
  baseStep.translate(sx, sy + 0.055, sz);
  parts.push(
    colorizeGeometry(
      baseStep,
      (_x, y) => (y < sy + 0.07 ? mossCol : stonePalette[0]),
      0.12
    )
  );

  const topStep = new THREE.CylinderGeometry(0.42, 0.52, 0.14, 8);
  topStep.translate(sx, sy + 0.17, sz);
  parts.push(colorizeGeometry(topStep, () => stonePalette[1], 0.1));

  // 4 verwitterte Runen-Monolithen im Kreis um den Schrein
  const runeShardMat = new THREE.MeshStandardMaterial({
    color: 0x7dd3fc,
    emissive: 0x0ea5e9,
    emissiveIntensity: 2.1,
    roughness: 0.2,
  });

  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + 0.45;
    const rad = 1.05 + (i % 2) * 0.12;
    const mx = sx + Math.cos(ang) * rad;
    const mz = sz + Math.sin(ang) * rad;
    const my = heightAt(mx, mz);
    const mh = 0.52 + (i % 2) * 0.18;

    const pillar = new THREE.CylinderGeometry(0.08, 0.13, mh, 5);
    pillar.rotateZ((rand() - 0.5) * 0.18);
    pillar.rotateX((rand() - 0.5) * 0.18);
    pillar.rotateY(ang);
    pillar.translate(mx, my + mh * 0.48, mz);
    parts.push(
      colorizeGeometry(
        pillar,
        (_x, y) => (y < my + 0.14 ? mossCol : darkStone),
        0.12
      )
    );

    // Leuchtender Runensplitter an der Innenseite jedes Monolithen
    const shard = new THREE.Mesh(new THREE.OctahedronGeometry(0.055, 0), runeShardMat);
    shard.scale.set(0.8, 1.6, 0.8);
    shard.position.set(
      mx - Math.cos(ang) * 0.09,
      my + mh * 0.58,
      mz - Math.sin(ang) * 0.09
    );
    group.add(shard);
  }

  // 4. Schwebender mystischer Wegstein-Kristall über dem Altar
  const crystal = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.17, 0),
    new THREE.MeshStandardMaterial({
      color: 0xbae6fd,
      emissive: 0x38bdf8,
      emissiveIntensity: 2.2,
      roughness: 0.15,
      metalness: 0.1,
    })
  );
  crystal.scale.set(0.85, 1.55, 0.85);
  crystal.position.set(sx, sy + 0.62, sz);
  group.add(crystal);

  const shrineLight = new THREE.PointLight(0x38bdf8, 1.6, 5.2, 1.5);
  shrineLight.position.set(sx, sy + 0.68, sz);
  group.add(shrineLight);

  // 5. Dekorative Felsen, Büsche & eine Birke zur natürlichen Einbettung
  const floraMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88 });
  const decorOffsets: Array<[number, number, "rock" | "bush" | "birch"]> = [
    [-1.45, 0.55, "rock"],
    [1.35, -0.65, "bush"],
    [-0.95, -1.25, "bush"],
    [1.65, 0.85, "birch"],
  ];
  for (const [dx, dz, kind] of decorOffsets) {
    const fx = sx + dx;
    const fz = sz + dz;
    const fy = heightAt(fx, fz);
    if (kind === "rock") {
      const rk = makeRock(0.75, rand);
      rk.translate(fx, fy + 0.06, fz);
      parts.push(rk);
    } else if (kind === "bush") {
      for (const bp of makeBush(1.05, rand)) {
        bp.translate(fx, fy, fz);
        parts.push(bp);
      }
    } else {
      for (const tp of makeBirchTree(0.95, rand, 1)) {
        tp.translate(fx, fy, fz);
        parts.push(tp);
      }
    }
  }

  const staticMesh = new THREE.Mesh(
    mergeGeometries(parts, false)!,
    floraMat
  );
  staticMesh.castShadow = true;
  staticMesh.receiveShadow = true;
  group.add(staticMesh);

  return { group, crystal };
}

export function buildScene(
  map: MapDef,
  theme: BiomeTheme = { id: "default" }
): Scene {
  // Palettes first: every builder below reads them.
  setTerrainTheme(theme);
  setMountainTheme(theme);
  DIRT.setHex(theme.dirt ?? 0x9a8458);
  WET.setHex(theme.grass?.[0] ?? 0x3f6a3b);
  const pathColor = new THREE.Color(theme.path ?? 0xd6be94);
  const floraTint = theme.floraTint ?? 0xffffff;
  const tintInstances = (o: THREE.Object3D) =>
    o.traverse((c) => {
      const m = c as THREE.InstancedMesh;
      if (m.isInstancedMesh) (m.material as THREE.MeshStandardMaterial).color?.setHex(floraTint);
    });
  const root = new THREE.Group();
  const w = map.width;
  const h = map.height;

  // 1. River first: it marks water tiles as obstacles before anything is scattered.
  const river = buildRiverAndBridges(map, theme);

  // 2. The world around the board: terrain, peaks, forest, sky, clouds.
  const backdrop = buildBackdrop(map, river);
  if (theme.floraTint !== undefined) tintInstances(backdrop.group);
  root.add(backdrop.group);

  // 3. Board floor + soft grid
  const floor = buildFloor(map, river, river.bridgeTiles);
  root.add(floor);

  const linePositions: number[] = [];
  for (let col = 0; col <= w; col++) linePositions.push(col, 0.012, 0, col, 0.012, h);
  for (let row = 0; row <= h; row++) linePositions.push(0, 0.012, row, w, 0.012, row);
  const gridGeo = new THREE.BufferGeometry();
  gridGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
  root.add(
    new THREE.LineSegments(
      gridGeo,
      new THREE.LineBasicMaterial({ color: 0xdcfce7, transparent: true, opacity: 0.1 })
    )
  );

  root.add(river.group);

  // 4. Road: raised slabs (instanced, tinted) + pebbles and a stone rim
  const pathCoords: Array<[number, number]> = [];
  for (let row = 0; row < h; row++) {
    for (let col = 0; col < w; col++) {
      const idx = row * w + col;
      if (map.tiles[idx] === 1 && !river.bridgeTiles.has(idx)) pathCoords.push([col + 0.5, row + 0.5]);
    }
  }
  const tileGeo = new THREE.BoxGeometry(0.97, 0.05, 0.97);
  const pathMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.92,
    bumpMap: makeNoiseTexture(128, 28, 3),
    bumpScale: 0.02,
  });
  // Pre-wave telegraph: glowing chevrons flow along the road toward the beacon.
  const telegraph = createPathTelegraph(map, w, h, pathCoords);
  telegraph.attach(tileGeo);
  telegraph.patchMaterial(pathMat);
  const path = new THREE.InstancedMesh(tileGeo, pathMat, Math.max(1, pathCoords.length));
  path.receiveShadow = true;
  const dummy = new THREE.Object3D();
  const tileTint = new THREE.Color();
  pathCoords.forEach(([x, z], idx) => {
    dummy.position.set(x, 0.022, z);
    dummy.rotation.set(0, (valueNoise(x, z, 5) - 0.5) * 0.04, 0);
    dummy.updateMatrix();
    path.setMatrixAt(idx, dummy.matrix);
    const shade = 0.88 + valueNoise(x, z, 11) * 0.22;
    tileTint.copy(pathColor).multiplyScalar(shade);
    path.setColorAt(idx, tileTint);
  });
  path.instanceMatrix.needsUpdate = true;
  if (path.instanceColor) path.instanceColor.needsUpdate = true;
  root.add(path);

  const pathDecor = buildPathDecor(map, river.bridgeTiles, river.riverCells);
  if (pathDecor) root.add(pathDecor);

  // 5. Back mountains + spawn cave
  const backGroup = buildBackMountainsAndCave(map, river.riverColsAtNorth);
  root.add(backGroup);
  const cave = backGroup.userData.cave as CaveGate;

  // 6. Beacon tower at the end of the road, door facing the road the enemies arrive on
  const lastWp = map.waypoints[map.waypoints.length - 1];
  const bx = (lastWp % w) + 0.5;
  const bz = Math.floor(lastWp / w) + 0.5;
  const tower = buildBeaconTower();
  tower.group.position.set(bx, 0, bz);
  // Magic circle at the tower's feet: glowing ground runes + upward light rays.
  const vortex = createVortex(VORTEX_BEACON);
  vortex.mesh.position.set(bx, 0.02, bz);
  root.add(vortex.mesh);
  // Red summoning circle at the spawn cave: enemies pour out of here.
  const spawnVortex = createVortex(VORTEX_SPAWN);
  {
    const sx = (map.waypoints[0] % w) + 0.5;
    const sz = Math.floor(map.waypoints[0] / w) + 0.5;
    spawnVortex.mesh.position.set(sx, 0.02, sz);
  }
  root.add(spawnVortex.mesh);
  {
    const lc = lastWp % w, lr = Math.floor(lastWp / w);
    let yaw = Math.PI / 2;
    for (const [dc, dr] of [[1, 0], [0, 1], [0, -1], [-1, 0]] as const) {
      const nc = lc + dc, nr = lr + dr;
      if (nc < 0 || nr < 0 || nc >= w || nr >= h) continue;
      if (map.tiles[nr * w + nc] === 1) {
        yaw = Math.atan2(dc, dr);
        break;
      }
    }
    tower.group.rotation.y = yaw;
  }
  root.add(tower.group);

  // 7. Interior flora (instanced, swaying) + boulders on buildable tiles.
  //    Positions come from the seed-driven scatter items baked into the map
  //    by buildContext (same seed -> same layout, sim obstacles included).
  const sways: SwayInstances[] = [];
  {
    const scatter = map.scatter ?? [];
    const rocks: THREE.BufferGeometry[] = [];
    const rand = (() => {
      let s = 99;
      return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
    })();
    const mk = (parts: THREE.BufferGeometry[]) => mergeGeometries(parts, false)!;
    // Color only: positions and density come from the sim (scatter blocks tiles).
    const floraMat = new THREE.MeshStandardMaterial({ color: floraTint, vertexColors: true, roughness: 0.85 });
    // Capacity scales with the scatter so big boards never overflow the pools.
    const cap = Math.max(24, scatter.length + 1);
    const pineI = new SwayInstances(mk(makePineTree(1, rand)), floraMat, cap, 0.03, 1);
    const oakI = new SwayInstances(mk(makeOakTree(1, rand, 1)), floraMat, cap, 0.03, 1);
    const birchI = new SwayInstances(mk(makeBirchTree(1, rand, 1)), floraMat, cap, 0.035, 1);
    const bushI = new SwayInstances(mk(makeBush(1, rand)), floraMat, cap, 0.06, 1);
    const white = new THREE.Color(1, 1, 1);

    for (const item of scatter) {
      if (item.kind === "rock") {
        const rk = makeRock(item.scale, rand);
        rk.rotateY(item.rot);
        rk.translate(item.ox, 0.1 * item.scale, item.oz);
        rocks.push(rk);
        for (const p of item.pebbles) {
          const pb = makeRock(p.s, rand);
          pb.translate(item.ox + p.dx, 0.02, item.oz + p.dz);
          rocks.push(pb);
        }
      } else if (item.kind === "bush") {
        bushI.add(item.ox, 0, item.oz, item.rot, item.scale, white);
      } else {
        const inst = item.kind === "pine" ? pineI : item.kind === "oak" ? oakI : birchI;
        inst.add(item.ox, 0, item.oz, item.rot, item.scale, white);
      }
    }

    if (rocks.length > 0) {
      const m = new THREE.Mesh(
        mergeGeometries(rocks, false),
        new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 })
      );
      m.castShadow = true;
      m.receiveShadow = true;
      root.add(m);
    }
    for (const si of [pineI, oakI, birchI, bushI]) {
      si.finalize();
      si.mesh.castShadow = true;
      si.mesh.receiveShadow = true;
      root.add(si.mesh);
      sways.push(si);
    }
  }

  // 7b. Ancient ruins around the board (outside the playable tiles)
  const ruins = buildRuins(map, backdrop.heightAt);
  rotateRightRuin(ruins, map, Math.PI * 0.72);
  root.add(ruins.group);

  // 7c. Verwitterter Steinpfad & mystischer Wegschrein im südlichen Bereich
  const mysticShrine = buildSouthMysticPathAndShrine(map, backdrop.heightAt, river);
  root.add(mysticShrine.group);
  const shrineCrystalBaseY = mysticShrine.crystal.position.y;

  // 8. Fence along the open edges, then grass + flowers (after tiles are final)
  const fence = buildFence(map, river, theme.fence);
  if (fence) root.add(fence);
  const detail = buildGroundDetail(map, backdrop.heightAt, river);
  detail.group.visible = theme.groundDetail ?? true;
  if (theme.floraTint !== undefined) tintInstances(detail.group);
  root.add(detail.group);

  // 9. Ambient life: wind, birds flying through, smoke + embers
  const ambient = new Ambient(new THREE.Vector3(w / 2, 0, h / 2));
  root.add(ambient.group);
  for (const camp of ruins.campfires) ambient.addCampfire(camp);
  ambient.setTower(bx, tower.topY, bz);
  let ratio = 1;
  let collapseFx: CollapseFX | null = null;
  let smokeMoved = false;

  const sceneApi: Scene = {
    root,
    floor,
    path,
    base: tower.crystal,
    shrine: {
      group: tower.group,
      crystal: tower.crystal,
      light: tower.light,
      flames: tower.flames,
      cracks: tower.cracks,
      crystalHomeY: tower.crystalHomeY,
      crystalBrokenY: tower.crystalBrokenY,
      topY: tower.topY,
    },
    setShrineState: (r: number) => {
      ratio = r;
      ambient.setShrineRatio(r);
      vortex.setIntensity(r); // vortex dies with the beacon flame
    },
    setTelegraphActive: (active: boolean) => telegraph.setActive(active),
    attachFx: (fx: FxLike & CollapseFxSink) => {
      ambient.attachFx(fx);
      collapseFx = new CollapseFX(fx);
    },
    startShrineCollapse: () => tower.startCollapse(),
    resetShrineCollapse: () => {
      tower.resetCollapse();
      smokeMoved = false;
      ambient.setTower(bx, tower.topY, bz);
    },
    get shrineCollapsing() {
      return tower.collapsing;
    },
    shrineWorld: new THREE.Vector3(bx, 0, bz),
    caveWorld: cave.world,
    startCaveCollapse: () => cave.startCollapse(),
    resetCave: () => {
      cave.reset();
      spawnVortex.setPull(0);
      spawnVortex.setIntensity(1);
    },
    get caveCollapsing() {
      return cave.collapsing;
    },
    setCavePull: (p: number) => {
      spawnVortex.setPull(Math.min(1, p));
      spawnVortex.setIntensity(p >= 1.0 ? 0 : 1);
    },
    setCelebrate: (v: number, time: number) => tower.setCelebrate(v, time),
    setBirdsCelebrate: (on: boolean) => ambient.setCelebrate(on, bx, bz),
    update: (time: number, zoomDistance = 24, dt?: number) => {
      ambient.update(time); // advances the wind first
      telegraph.update(time, dt);
      river.update(time);
      backdrop.update(time, zoomDistance);
      detail.update();
      for (const sw of sways) sw.update();
      for (const rn of ruins.runes) rn.rotation.y = time * 1.2;
      mysticShrine.crystal.rotation.y = time * 1.35;
      mysticShrine.crystal.position.y = shrineCrystalBaseY + Math.sin(time * 2.4) * 0.05;
      tower.setState(ratio, time);
      tower.updateCollapse(dt ?? 1 / 60);
      cave.update(dt ?? 1 / 60);
      // once the tower lies in ruins the smoke rises from the rubble, not from the vanished flame
      if (tower.collapsing && !smokeMoved && tower.collapseTime > 2.2) {
        ambient.setTower(bx, 0.7, bz);
        smokeMoved = true;
      }
      vortex.update(time);
      spawnVortex.update(time);
    },
  };

  // dust + debris effects and camera shake for the collapse events
  tower.setImpactHandler((kind, x, y, z, s) => {
    if (kind === "brk") {
      collapseFx?.brk(x, y, z, s);
      sceneApi.onShrineImpact?.(s * 0.3);
    } else if (kind === "land") {
      collapseFx?.land(x, y, z, s);
      sceneApi.onShrineImpact?.(s);
    } else {
      collapseFx?.crystal(x, y, z);
      sceneApi.onShrineImpact?.(0.7);
    }
  });
  cave.setImpactHandler((kind, x, y, z, s) => {
    if (kind === "brk") collapseFx?.brk(x, y, z, s * 0.9);
    else collapseFx?.land(x, y, z, s * 0.9);
    sceneApi.onCaveImpact?.(kind === "land" ? s : s * 0.3);
  });
  return sceneApi;
}

// Key + fill lighting. Re-exported so game.ts can add the directional key
// light (with shadow mapping) to the scene graph.
export function makeLights(centerX = 8, centerZ = 6, theme?: BiomeTheme): THREE.Group {
  const lights = new THREE.Group();
  lights.add(new THREE.HemisphereLight(...(theme?.hemi ?? [0xcfe6ff, 0x5d7a4a, 0.85])));

  const dir = new THREE.DirectionalLight(...(theme?.sun ?? [0xfff1d6, 1.8]));
  dir.position.set(centerX + SUN_OFFSET.x, SUN_OFFSET.y, centerZ + SUN_OFFSET.z);
  dir.target.position.set(centerX, 0, centerZ);
  dir.castShadow = true;
  dir.shadow.mapSize.set(2048, 2048);
  const d = 15;
  dir.shadow.camera.left = -d;
  dir.shadow.camera.right = d;
  dir.shadow.camera.top = d;
  dir.shadow.camera.bottom = -d;
  dir.shadow.camera.near = 1;
  dir.shadow.camera.far = 60;
  dir.shadow.bias = -0.0004;
  dir.shadow.normalBias = 0.02;
  lights.add(dir);
  lights.add(dir.target);
  return lights;
}

// Haze: dense enough that the distant ranges melt into the sky and the rim of
// the terrain is invisible, light enough to leave the board crisp.
export function makeFog(color: THREE.Color): THREE.FogExp2 {
  return new THREE.FogExp2(color, 0.016);
}