import * as THREE from "three";
import type { MapDef } from "../data/types.ts";
import { makeNoiseTexture } from "./procedural.ts";
import { buildBackMountainsAndCave, makePineTree, colorizeGeometry } from "./mountains.ts";
import { buildRiverAndBridges } from "./river.ts";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

function valueNoise(x: number, z: number, seed = 42): number {
  const n = Math.sin(x * 12.9898 + z * 78.233 + seed) * 43758.5453;
  return n - Math.floor(n);
}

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

export function buildScene(
  map: MapDef,
  groundColor = new THREE.Color(0x4b7d47),
  pathColor = new THREE.Color(0xd6be94)
): Scene {
  const root = new THREE.Group();
  const w = map.width;
  const h = map.height;

  // 1. Three-layer floating sky-island base
  const turfRim = new THREE.Mesh(
    new THREE.BoxGeometry(w + 1.5, 0.16, h + 1.5),
    new THREE.MeshStandardMaterial({ color: 0x3f6e3c, roughness: 0.88 })
  );
  turfRim.position.set(w / 2, -0.08, h / 2);
  turfRim.receiveShadow = true;
  root.add(turfRim);

  const soilBand = new THREE.Mesh(
    new THREE.BoxGeometry(w + 1.35, 0.24, h + 1.35),
    new THREE.MeshStandardMaterial({ color: 0x6b4c35, roughness: 0.95 })
  );
  soilBand.position.set(w / 2, -0.28, h / 2);
  root.add(soilBand);

  const cragGeo = new THREE.BoxGeometry(w + 1.25, 1.8, h + 1.25, 20, 4, 20);
  {
    const pos = cragGeo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const cTop = new THREE.Color(0x475569);
    const cBot = new THREE.Color(0x1e293b);
    const tmp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const t = Math.max(0, Math.min(1, (0.9 - y) / 1.8));
      const taper = 1 - t * 0.48;
      const n = valueNoise(x * 0.45, z * 0.45);
      const jitter = 1 + (n - 0.5) * 0.14 * t;

      pos.setX(i, x * taper * jitter);
      pos.setZ(i, z * taper * jitter);
      if (t > 0.1) pos.setY(i, y - n * 0.45 * t);

      tmp.lerpColors(cTop, cBot, t);
      colors[i * 3 + 0] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;
    }
    cragGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    cragGeo.computeVertexNormals();
  }
  const crag = new THREE.Mesh(
    cragGeo,
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 })
  );
  crag.position.set(w / 2, -1.3, h / 2);
  root.add(crag);

  // 2. Playable grass surface
  const groundMat = new THREE.MeshStandardMaterial({
    color: groundColor,
    roughness: 0.85,
    metalness: 0.02,
    roughnessMap: makeNoiseTexture(256, 35, 6),
    bumpMap: makeNoiseTexture(256, 35, 6),
    bumpScale: 0.015,
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(w, h), groundMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(w / 2, 0.005, h / 2);
  floor.receiveShadow = true;
  root.add(floor);

  // 3. Soft 1x1 tile grid lines
  const linePositions: number[] = [];
  for (let col = 0; col <= w; col++) {
    linePositions.push(col, 0.012, 0, col, 0.012, h);
  }
  for (let row = 0; row <= h; row++) {
    linePositions.push(0, 0.012, row, w, 0.012, row);
  }
  const gridGeo = new THREE.BufferGeometry();
  gridGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
  const grid = new THREE.LineSegments(
    gridGeo,
    new THREE.LineBasicMaterial({ color: 0xdcfce7, transparent: true, opacity: 0.14 })
  );
  root.add(grid);

  // 4. River, stone banks, waterfall, and bridges (marks non-road river tiles as obstacle 2)
  const river = buildRiverAndBridges(map);
  root.add(river.group);

  // 5. Raised 3D path slabs (skipping bridge tiles so wooden planks span the water cleanly)
  const pathCoords: Array<[number, number]> = [];
  for (let row = 0; row < h; row++) {
    for (let col = 0; col < w; col++) {
      const idx = row * w + col;
      if (map.tiles[idx] === 1 && !river.bridgeTiles.has(idx)) {
        pathCoords.push([col + 0.5, row + 0.5]);
      }
    }
  }
  const tileGeo = new THREE.BoxGeometry(0.95, 0.035, 0.95);
  const pathMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.9,
    bumpMap: makeNoiseTexture(128, 28, 3),
    bumpScale: 0.015,
  });
  const path = new THREE.InstancedMesh(tileGeo, pathMat, Math.max(1, pathCoords.length));
  path.receiveShadow = true;
  const dummy = new THREE.Object3D();
  const tileTint = new THREE.Color();
  pathCoords.forEach(([x, z], idx) => {
    dummy.position.set(x, 0.018, z);
    dummy.updateMatrix();
    path.setMatrixAt(idx, dummy.matrix);
    const shade = 0.93 + valueNoise(x, z, 11) * 0.12;
    tileTint.copy(pathColor).multiplyScalar(shade);
    path.setColorAt(idx, tileTint);
  });
  path.instanceMatrix.needsUpdate = true;
  if (path.instanceColor) path.instanceColor.needsUpdate = true;
  root.add(path);

  // 6. Back-edge mountain massifs and open spawn cavern
  const firstWp = map.waypoints[0];
  const exitWp = map.waypoints[1] ?? firstWp;
  root.add(buildBackMountainsAndCave(map, river.riverColsAtNorth));

  // 7. Crystal Beacon Shrine at the end of the path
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

  // The defended life flame: additive fire tongues burning above the crystal.
  // The render layer scales/flickers them with the remaining lives and puts
  // them out when the run ends.
  const flameMat = (color: number, opacity: number) =>
    new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
  const flameOuter = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.32, 6), flameMat(0xff7b1f, 0.8));
  flameOuter.position.y = 0.98;
  const flameInner = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.2, 5), flameMat(0xffd75e, 0.9));
  flameInner.position.y = 0.92;
  shrineGroup.add(flameOuter, flameInner);

  // Crack decals: dark shards embedded around the plinth, revealed one by
  // one (visible flags) as lives are lost. Hidden again on restart since the
  // render layer drives them purely from the current lives ratio.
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

  // 8. Interior boulders & pine trees scattered on buildable grass tiles
  //    (row 1..h-2, col 1..w-2 keeps them well clear of the back mountains).
  {
    const rockGeo = new THREE.DodecahedronGeometry(0.24, 0);
    const rocks: THREE.BufferGeometry[] = [];
    const trees: THREE.BufferGeometry[] = [];
    const cRock = new THREE.Color(0x787c85);
    const rand = (() => {
      let s = 99;
      return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
    })();

    let rockCount = 0;
    let treeCount = 0;

    for (let row = 1; row < h - 1; row++) {
      for (let col = 1; col < w - 1; col++) {
        const idx = row * w + col;
        if (map.tiles[idx] !== 0) continue; // skips path, river, and existing obstacles
        if (idx === firstWp || idx === exitWp || idx === lastWp) continue;

        const roll = rand();
        if (roll < 0.09 && rockCount < 10) {
          map.tiles[idx] = 2;
          const g = rockGeo.clone();
          const s = 0.65 + rand() * 0.65;
          g.scale(s, s * (0.55 + rand() * 0.35), s);
          g.rotateY(rand() * Math.PI * 2);
          g.translate(col + 0.5, s * 0.18, row + 0.5);
          rocks.push(colorizeGeometry(g, () => cRock));
          rockCount++;
        } else if (roll >= 0.09 && roll < 0.21 && treeCount < 14) {
          map.tiles[idx] = 2;
          const treeParts = makePineTree(0.75 + rand() * 0.4, rand);
          const ox = col + 0.5 + (rand() - 0.5) * 0.2;
          const oz = row + 0.5 + (rand() - 0.5) * 0.2;
          for (const part of treeParts) {
            part.translate(ox, 0, oz);
            trees.push(part);
          }
          treeCount++;
        }
      }
    }

    if (rocks.length > 0) {
      const rockMesh = new THREE.Mesh(
        mergeGeometries(rocks, false),
        new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 })
      );
      rockMesh.castShadow = true;
      rockMesh.receiveShadow = true;
      root.add(rockMesh);
    }

    if (trees.length > 0) {
      const treeMesh = new THREE.Mesh(
        mergeGeometries(trees, false),
        new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 })
      );
      treeMesh.castShadow = true;
      treeMesh.receiveShadow = true;
      root.add(treeMesh);
    }
  }

  return {
    root,
    floor,
    path,
    base,
    shrine: { group: shrineGroup, crystal: base, light: goalLight, flames: [flameOuter, flameInner], cracks },
    update: river.update,
  };
}

// Key + fill lighting for the whole island. Re-exported so game.ts can add the
// directional key light (with shadow mapping) to the scene graph.
export function makeLights(centerX = 8, centerZ = 6): THREE.Group {
  const lights = new THREE.Group();
  lights.add(new THREE.HemisphereLight(0xdbeafe, 0x283044, 0.95));

  const dir = new THREE.DirectionalLight(0xfff5e0, 1.7);
  dir.position.set(centerX + 8, 18, centerZ + 8);
  dir.target.position.set(centerX, 0, centerZ);
  dir.castShadow = true;
  dir.shadow.mapSize.set(2048, 2048);
  const d = 14;
  dir.shadow.camera.left = -d;
  dir.shadow.camera.right = d;
  dir.shadow.camera.top = d;
  dir.shadow.camera.bottom = -d;
  dir.shadow.camera.near = 1;
  dir.shadow.camera.far = 50;
  dir.shadow.bias = -0.0005;
  lights.add(dir);
  lights.add(dir.target);
  return lights;
}

export function makeFog(color: THREE.Color): THREE.FogExp2 {
  return new THREE.FogExp2(color, 0.012);
}