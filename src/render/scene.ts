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
} from "./mountains.ts";
import { buildRiverAndBridges } from "./river.ts";
import { buildBeaconTower } from "./beacon.ts";
import { buildRuins } from "./ruins.ts";
import { Ambient, SwayInstances } from "./ambient.ts";
import type { FxLike } from "./ambient.ts";
import type { RiverBuildResult } from "./river.ts";
import { buildBackdrop, buildGroundDetail, fbm, grassColorAt, SUN_OFFSET } from "./terrain.ts";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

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
  root: THREE.Group;
  floor: THREE.Mesh;
  path: THREE.InstancedMesh;
  base: THREE.Mesh;
  shrine: ShrineHandle;
  /** lives ratio 0..1: grows tower cracks, dims windows, drives smoke. Call every frame. */
  setShrineState: (ratio: number) => void;
  /** give the ambient system the particle FX (smoke, embers). Call once after both exist. */
  attachFx: (fx: FxLike) => void;
  update?: (time: number) => void;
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
function buildFence(map: MapDef, river: RiverBuildResult): THREE.Mesh | null {
  const w = map.width, h = map.height;
  const parts: THREE.BufferGeometry[] = [];
  const woodA = new THREE.Color(0x7a5636);
  const woodB = new THREE.Color(0x6a4a2e);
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

export function buildScene(
  map: MapDef,
  _groundColor = new THREE.Color(0x4b7d47), // kept for API compatibility; the meadow palette lives in terrain.ts
  pathColor = new THREE.Color(0xd6be94)
): Scene {
  const root = new THREE.Group();
  const w = map.width;
  const h = map.height;

  // 1. River first: it marks water tiles as obstacles before anything is scattered.
  const river = buildRiverAndBridges(map);

  // 2. The world around the board: terrain, peaks, forest, sky, clouds.
  const backdrop = buildBackdrop(map, river);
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
  const firstWp = map.waypoints[0];
  const exitWp = map.waypoints[1] ?? firstWp;
  root.add(buildBackMountainsAndCave(map, river.riverColsAtNorth));

  // 6. Beacon tower at the end of the road, door facing the road the enemies arrive on
  const lastWp = map.waypoints[map.waypoints.length - 1];
  const bx = (lastWp % w) + 0.5;
  const bz = Math.floor(lastWp / w) + 0.5;
  const tower = buildBeaconTower();
  tower.group.position.set(bx, 0, bz);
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

  // 7. Interior flora (instanced, swaying) + boulders on buildable tiles
  //    (rows/cols 1..n-2 keep clear of the mountains)
  const sways: SwayInstances[] = [];
  {
    const rocks: THREE.BufferGeometry[] = [];
    const rand = (() => {
      let s = 99;
      return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
    })();
    const mk = (parts: THREE.BufferGeometry[]) => mergeGeometries(parts, false)!;
    const floraMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 });
    const pineI = new SwayInstances(mk(makePineTree(1, rand)), floraMat, 24, 0.03, 1);
    const oakI = new SwayInstances(mk(makeOakTree(1, rand, 1)), floraMat, 24, 0.03, 1);
    const birchI = new SwayInstances(mk(makeBirchTree(1, rand, 1)), floraMat, 24, 0.035, 1);
    const bushI = new SwayInstances(mk(makeBush(1, rand)), floraMat, 24, 0.06, 1);
    const white = new THREE.Color(1, 1, 1);
    let rockCount = 0, treeCount = 0, bushCount = 0;

    for (let row = 1; row < h - 1; row++) {
      for (let col = 1; col < w - 1; col++) {
        const idx = row * w + col;
        if (map.tiles[idx] !== 0) continue;
        if (idx === firstWp || idx === exitWp || idx === lastWp) continue;

        const roll = rand();
        const ox = col + 0.5 + (rand() - 0.5) * 0.2;
        const oz = row + 0.5 + (rand() - 0.5) * 0.2;
        if (roll < 0.09 && rockCount < 10) {
          map.tiles[idx] = 2;
          const s = 0.65 + rand() * 0.65;
          const rk = makeRock(s, rand);
          rk.translate(ox, 0.1 * s, oz);
          rocks.push(rk);
          for (let k = 0; k < 2; k++) {
            const pb = makeRock(0.25 + rand() * 0.2, rand);
            pb.translate(ox + (rand() - 0.5) * 0.5, 0.02, oz + (rand() - 0.5) * 0.5);
            rocks.push(pb);
          }
          rockCount++;
        } else if (roll >= 0.09 && roll < 0.22 && treeCount < 16) {
          map.tiles[idx] = 2;
          const kind = rand();
          const sc = 0.8 + rand() * 0.4;
          (kind < 0.5 ? pineI : kind < 0.8 ? oakI : birchI).add(ox, 0, oz, rand() * Math.PI * 2, sc, white);
          treeCount++;
        } else if (roll >= 0.22 && roll < 0.31 && bushCount < 10) {
          map.tiles[idx] = 2;
          bushI.add(ox, 0, oz, rand() * Math.PI * 2, 0.9 + rand() * 0.5, white);
          bushCount++;
        }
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
  root.add(ruins.group);

  // 8. Fence along the open edges, then grass + flowers (after tiles are final)
  const fence = buildFence(map, river);
  if (fence) root.add(fence);
  const detail = buildGroundDetail(map, backdrop.heightAt, river);
  root.add(detail.group);

  // 9. Ambient life: wind, birds flying through, smoke + embers
  const ambient = new Ambient(new THREE.Vector3(w / 2, 0, h / 2));
  root.add(ambient.group);
  for (const camp of ruins.campfires) ambient.addCampfire(camp);
  ambient.setTower(bx, tower.topY, bz);
  let ratio = 1;

  return {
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
    },
    attachFx: (fx: FxLike) => ambient.attachFx(fx),
    update: (time: number) => {
      ambient.update(time); // advances the wind first
      river.update(time);
      backdrop.update(time);
      detail.update();
      for (const sw of sways) sw.update();
      for (const rn of ruins.runes) rn.rotation.y = time * 1.2;
      tower.setState(ratio, time);
    },
  };
}

// Key + fill lighting. Re-exported so game.ts can add the directional key
// light (with shadow mapping) to the scene graph.
export function makeLights(centerX = 8, centerZ = 6): THREE.Group {
  const lights = new THREE.Group();
  lights.add(new THREE.HemisphereLight(0xcfe6ff, 0x5d7a4a, 0.85));

  const dir = new THREE.DirectionalLight(0xfff1d6, 1.8);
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