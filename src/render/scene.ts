import * as THREE from "three";
import type { MapDef } from "../data/types.ts";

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

  // Floating diorama base slab centered under the playable board.
  const slabGeo = new THREE.BoxGeometry(w + 2, 1, h + 2);
  const slabMat = new THREE.MeshStandardMaterial({
    color: 0x242d44,
    roughness: 0.9,
    metalness: 0.05,
  });
  const slab = new THREE.Mesh(slabGeo, slabMat);
  slab.position.set(w / 2, -0.5, h / 2);
  slab.receiveShadow = true;
  root.add(slab);

  // Buildable ground surface.
  const groundGeo = new THREE.PlaneGeometry(w, h);
  const groundMat = new THREE.MeshStandardMaterial({
    color: groundColor,
    roughness: 0.85,
    metalness: 0.02,
  });
  const floor = new THREE.Mesh(groundGeo, groundMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(w / 2, 0.01, h / 2);
  floor.receiveShadow = true;
  root.add(floor);

  // Subtle tile grid lines so buildable cells are legible without textures.
  const grid = new THREE.GridHelper(Math.max(w, h), Math.max(w, h), 0x26422b, 0x2e4e34);
  grid.scale.set(w / Math.max(w, h), 1, h / Math.max(w, h));
  grid.position.set(w / 2, 0.015, h / 2);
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
  const pathMat = new THREE.MeshStandardMaterial({ color: pathColor, roughness: 0.92 });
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