import * as THREE from "three";
import type { MapDef } from "../data/types.ts";
import { makeNoiseTexture } from "./procedural.ts";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// Deterministic value noise for sculpting the floating-island base. Kept
// allocation-free and identical across reloads so the board is reproducible.
function valueNoise(x: number, z: number, seed = 42): number {
  const n = Math.sin(x * 12.9898 + z * 78.233 + seed) * 43758.5453;
  const f = n - Math.floor(n);
  return f;
}

export interface Scene {
  root: THREE.Group;
  floor: THREE.Mesh;
  path: THREE.InstancedMesh;
  base: THREE.Mesh;
}

export function buildScene(
  map: MapDef,
  groundColor = new THREE.Color(0x3a5f41),
  pathColor = new THREE.Color(0xc4ab7d)
): Scene {
  const root = new THREE.Group();
  const w = map.width;
  const h = map.height;

  // Sculpted floating island base centered under the playable board. A
  // subdivided box whose bottom/side vertices are displaced by deterministic
  // noise reads as a carved floating rock rather than a plain slab.
  const slabGeo = new THREE.BoxGeometry(w + 2, 1.2, h + 2, 24, 2, 24);
  {
    const pos = slabGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      // Only displace the bottom (not the top ground face),
      // so the playable surface stays flat. Sculpt the entire underside
      // evenly rather than a narrow central strip.
      if (y > 0.05) continue;
      const n = valueNoise(x * 0.6, z * 0.6);
      const drop = -(0.15 + n * 0.35);
      pos.setY(i, y + drop);
    }
    slabGeo.computeVertexNormals();
  }
  const slabMat = new THREE.MeshStandardMaterial({
    color: 0x242d44,
    roughness: 0.9,
    metalness: 0.05,
    map: makeNoiseTexture(128, 30, 2),
  });
  const slab = new THREE.Mesh(slabGeo, slabMat);
  slab.position.set(w / 2, -0.6, h / 2);
  slab.receiveShadow = true;
  root.add(slab);

  // Buildable ground surface with procedural grain so flat planes gain
  // subtle micro-surface relief under the directional light.
  const groundGeo = new THREE.PlaneGeometry(w, h);
  const groundMat = new THREE.MeshStandardMaterial({
    color: groundColor,
    roughness: 0.85,
    metalness: 0.02,
    roughnessMap: makeNoiseTexture(256, 40, 6),
    bumpMap: makeNoiseTexture(256, 40, 6),
    bumpScale: 0.02,
  });
  const floor = new THREE.Mesh(groundGeo, groundMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(w / 2, 0.01, h / 2);
  floor.receiveShadow = true;
  root.add(floor);

  // Exact 1x1 world-unit grid lines (1 draw call) aligned with tile coordinates.
  const linePositions: number[] = [];
  for (let col = 0; col <= w; col++) {
    linePositions.push(col, 0.015, 0, col, 0.015, h);
  }
  for (let row = 0; row <= h; row++) {
    linePositions.push(0, 0.015, row, w, 0.015, row);
  }
  const gridGeo = new THREE.BufferGeometry();
  gridGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
  const grid = new THREE.LineSegments(
    gridGeo,
    new THREE.LineBasicMaterial({ color: 0x2a4a30, transparent: true, opacity: 0.65 })
  );
  root.add(grid);

  // Path tiles in positive +X / +Z world space (1 draw call).
  const pathCoords: Array<[number, number]> = [];
  for (let row = 0; row < h; row++) {
    for (let col = 0; col < w; col++) {
      if (map.tiles[row * w + col] === 1) {
        pathCoords.push([col + 0.5, row + 0.5]);
      }
    }
  }
  const tileGeo = new THREE.PlaneGeometry(0.98, 0.98);
  tileGeo.rotateX(-Math.PI / 2);
  const pathMat = new THREE.MeshStandardMaterial({
    color: pathColor,
    roughness: 0.92,
    roughnessMap: makeNoiseTexture(256, 30, 4),
    bumpMap: makeNoiseTexture(256, 30, 4),
    bumpScale: 0.02,
  });
  const path = new THREE.InstancedMesh(tileGeo, pathMat, Math.max(1, pathCoords.length));
  path.receiveShadow = true;
  const dummy = new THREE.Object3D();
  pathCoords.forEach(([x, z], idx) => {
    dummy.position.set(x, 0.02, z);
    dummy.updateMatrix();
    path.setMatrixAt(idx, dummy.matrix);
  });
  path.instanceMatrix.needsUpdate = true;
  root.add(path);

  // Spawn gate (green) + Base core (gold).
  const firstWp = map.waypoints[0];
  const spawn = new THREE.Mesh(
    new THREE.BoxGeometry(0.75, 0.25, 0.75),
    new THREE.MeshStandardMaterial({ color: 0x4ade80, emissive: 0x14532d, roughness: 0.5 })
  );
  spawn.position.set((firstWp % w) + 0.5, 0.14, Math.floor(firstWp / w) + 0.5);
  root.add(spawn);

  const lastWp = map.waypoints[map.waypoints.length - 1];
  const base = new THREE.Mesh(
    new THREE.BoxGeometry(0.8, 0.45, 0.8),
    new THREE.MeshStandardMaterial({ color: 0xffcc55, emissive: 0x663c00, roughness: 0.5 })
  );
  base.position.set((lastWp % w) + 0.5, 0.24, Math.floor(lastWp / w) + 0.5);
  base.castShadow = true;
  root.add(base);

  // Decorative rocks: merge several primitives into a single geometry (1 draw
  // call) and scatter them on random buildable tiles. Deterministic so the
  // layout is reproducible.
  {
    const rockGeo = new THREE.IcosahedronGeometry(0.28, 0);
    const rocks: THREE.BufferGeometry[] = [];
    const rand = (() => {
      let s = 99;
      return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
    })();
    let placed = 0;
    for (let row = 1; row < h - 1 && placed < 18; row++) {
      for (let col = 1; col < w - 1 && placed < 18; col++) {
        const idx = row * w + col;
        if (map.tiles[idx] !== 0) continue; // skip path / obstacles
        if (rand() > 0.16) continue;
        map.tiles[idx] = 2; // mark obstacle so hover & placement respect it
        const g = rockGeo.clone();
        const s = 0.6 + rand() * 0.9;
        g.scale(s, s * (0.6 + rand() * 0.5), s);
        g.rotateY(rand() * Math.PI * 2);
        g.translate(col + 0.5, s * 0.25, row + 0.5);
        rocks.push(g.toNonIndexed());
        placed++;
      }
    }
    if (rocks.length > 0) {
      const merged = mergeGeometries(rocks, false);
      const rockMat = new THREE.MeshStandardMaterial({
        color: 0x6b6b70,
        roughness: 0.95,
        metalness: 0.02,
      });
      const rockMesh = new THREE.Mesh(merged, rockMat);
      rockMesh.castShadow = true;
      rockMesh.receiveShadow = true;
      root.add(rockMesh);
    }
  }

  return { root, floor, path, base };
}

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