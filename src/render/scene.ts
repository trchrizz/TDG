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
}

export interface Scene {
  root: THREE.Group;
  floor: THREE.Mesh;
  path: THREE.InstancedMesh;
  base: THREE.Mesh;
  shrine: ShrineHandle;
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

  // 6. Crystal Beacon Shrine at the end of the path
  const lastWp = map.waypoints[map.waypoints.length - 1];
  const bx = (lastWp % w) + 0.5;
  const bz = Math.floor(lastWp / w) + 0.5;

  const shrineGroup = new THREE.Group();
  shrineGroup.position.set(bx, 0, bz);

  const plinth = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.5, 0.16, 8),
    new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.8 })
  );
  plinth.position.y = 0.08;
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  shrineGroup.add(plinth);

  const base = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.26, 0),
    new THREE.MeshStandardMaterial({
      color: 0xfde047,
      emissive: 0xf59e0b,
      emissiveIntensity: 1.4,
      roughness: 0.25,
      metalness: 0.1,
    })
  );
  base.scale.set(0.85, 1.4, 0.85);
  base.position.y = 0.48;
  base.castShadow = true;
  shrineGroup.add(base);

  const goalLight = new THREE.PointLight(0xfbbf24, 1.8, 3.8, 1.5);
  goalLight.position.set(0, 0.7, 0);
  shrineGroup.add(goalLight);

  const flameMat = (color: number, opacity: number) =>
    new THREE.MeshBasicMaterial({
      color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false,
    });
  const flameOuter = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.32, 6), flameMat(0xff7b1f, 0.8));
  flameOuter.position.y = 0.98;
  const flameInner = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.2, 5), flameMat(0xffd75e, 0.9));
  flameInner.position.y = 0.92;
  shrineGroup.add(flameOuter, flameInner);

  const cracks: THREE.Mesh[] = [];
  const crackMat = new THREE.MeshBasicMaterial({ color: 0x0a0d14 });
  let cseed = 5;
  const crand = () => ((cseed = (cseed * 16807) % 2147483647) - 1) / 2147483646;
  for (let i = 0; i < 10; i++) {
    const len = 0.12 + crand() * 0.2;
    const crack = new THREE.Mesh(new THREE.BoxGeometry(0.022, len, 0.022), crackMat);
    const a = crand() * (Math.PI * 2);
    const rad = 0.28 + crand() * 0.2;
    crack.position.set(Math.cos(a) * rad, 0.12 + crand() * 0.55, Math.sin(a) * rad);
    crack.rotation.set(crand() - 0.5, crand() * (Math.PI * 2), crand() - 0.5);
    crack.visible = false;
    shrineGroup.add(crack);
    cracks.push(crack);
  }
  root.add(shrineGroup);

  // 7. Interior flora + boulders on buildable tiles (rows/cols 1..n-2 keep clear of the mountains)
  {
    const flora: THREE.BufferGeometry[] = [];
    const rocks: THREE.BufferGeometry[] = [];
    const rand = (() => {
      let s = 99;
      return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
    })();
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
          // a couple of companion pebbles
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
          const parts = kind < 0.5 ? makePineTree(sc, rand) : kind < 0.8 ? makeOakTree(sc, rand) : makeBirchTree(sc, rand);
          for (const part of parts) {
            part.translate(ox, 0, oz);
            flora.push(part);
          }
          treeCount++;
        } else if (roll >= 0.22 && roll < 0.31 && bushCount < 10) {
          map.tiles[idx] = 2;
          for (const part of makeBush(0.9 + rand() * 0.5, rand)) {
            part.translate(ox, 0, oz);
            flora.push(part);
          }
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
    if (flora.length > 0) {
      const m = new THREE.Mesh(
        mergeGeometries(flora, false),
        new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 })
      );
      m.castShadow = true;
      m.receiveShadow = true;
      root.add(m);
    }
  }

  // 8. Fence along the open edges, then grass + flowers (after tiles are final)
  const fence = buildFence(map, river);
  if (fence) root.add(fence);
  root.add(buildGroundDetail(map, backdrop.heightAt, river));

  return {
    root,
    floor,
    path,
    base,
    shrine: { group: shrineGroup, crystal: base, light: goalLight, flames: [flameOuter, flameInner], cracks },
    update: (time: number) => {
      river.update(time);
      backdrop.update(time);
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