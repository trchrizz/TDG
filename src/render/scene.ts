import * as THREE from "three";
import type { MapDef } from "../data/types.ts";

// Builds the static diorama: floating terrain slab, merged floor tiles, path
// overlay, decorative edge, fog, and directional + hemisphere lighting.
// Everything static is merged into as few draw calls as possible.

export interface Scene {
  root: THREE.Group;
  floor: THREE.Mesh;
  path: THREE.Mesh;
  base: THREE.Mesh;
  renderer: {
    setPixelRatio(r: number): void;
  };
}

const TILE = 1; // world units per tile

export function buildScene(map: MapDef, groundColor: THREE.Color, pathColor: THREE.Color): Scene {
  const root = new THREE.Group();
  const w = map.width;
  const h = map.height;

  // Base slab (thick floating board).
  const slabGeo = new THREE.BoxGeometry(w + 4, 1, h + 4);
  const slabMat = new THREE.MeshStandardMaterial({ color: 0x2a3350, roughness: 0.9, metalness: 0.05 });
  const slab = new THREE.Mesh(slabGeo, slabMat);
  slab.position.set(w / 2 + 1, -0.6, h / 2 + 1);
  slab.receiveShadow = true;
  root.add(slab);

  // Ground plane (top of slab).
  const groundGeo = new THREE.PlaneGeometry(w, h);
  const groundMat = new THREE.MeshStandardMaterial({ color: groundColor, roughness: 0.85, metalness: 0.02 });
  const floor = new THREE.Mesh(groundGeo, groundMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(w / 2, 0.01, h / 2);
  floor.receiveShadow = true;
  root.add(floor);

  // Path overlay: draw path tiles as a single merged geometry.
  const pathShapes: THREE.Shape[] = [];
  for (let row = 0; row < h; row++) {
    for (let col = 0; col < w; col++) {
      const idx = row * w + col;
      if (map.tiles[idx] === 1) {
        const shape = new THREE.Shape();
        shape.moveTo(-0.5, -0.5);
        shape.lineTo(0.5, -0.5);
        shape.lineTo(0.5, 0.5);
        shape.lineTo(-0.5, 0.5);
        shape.closePath();
        shape.translate(col + 0.5, row + 0.5);
        pathShapes.push(shape);
      }
    }
  }
  const pathGeo = new THREE.ShapeGeometry(pathShapes);
  const pathMat = new THREE.MeshStandardMaterial({ color: pathColor, roughness: 0.95 });
  const path = new THREE.Mesh(pathGeo, pathMat);
  path.rotation.x = -Math.PI / 2;
  path.position.set(0, 0.02, 0);
  path.receiveShadow = true;
  root.add(path);

  // Spawn marker + base marker.
  const baseGeo = new THREE.BoxGeometry(0.8, 0.4, 0.8);
  const baseMat = new THREE.MeshStandardMaterial({ color: 0xffcc55, emissive: 0x553300, roughness: 0.6 });
  const base = new THREE.Mesh(baseGeo, baseMat);
  const lastWp = map.waypoints[map.waypoints.length - 1];
  base.position.set((lastWp % w) + 0.5, 0.2, Math.floor(lastWp / w) + 0.5);
  root.add(base);

  return {
    root,
    floor,
    path,
    base,
    renderer: { setPixelRatio() {} },
  };
}

export function makeLights(): THREE.Group {
  const lights = new THREE.Group();
  const hemi = new THREE.HemisphereLight(0xbcd4ff, 0x2b2f36, 0.7);
  lights.add(hemi);

  const dir = new THREE.DirectionalLight(0xfff3d9, 1.6);
  dir.position.set(12, 18, 8);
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
  return lights;
}

export function makeFog(color: THREE.Color): THREE.FogExp2 {
  return new THREE.FogExp2(color, 0.018);
}
