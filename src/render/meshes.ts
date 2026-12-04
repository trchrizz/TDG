// Procedural tower silhouettes.
//
// Each tower def has a `meshRecipe` ("cannon", "sniper", "bomber", "frost").
// We build one shared BufferGeometry per recipe from Three.js primitives and
// merge them with mergeGeometries(), so all towers of a type share a single
// InstancedMesh. Colors are still applied per-instance via setColorAt, so a
// single shared material works for every recipe. Result: 4 draw calls total
// for all towers, no external .glb models or textures.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const MAT_PI = Math.PI;

// Cone points along +Y by default; rotate so the barrel points along +Z.
function barrelCone(radiusTop: number, radiusBottom: number, height: number, segments = 8): THREE.BufferGeometry {
  const g = new THREE.ConeGeometry(radiusTop, radiusBottom, height, segments);
  g.rotateX(-MAT_PI / 2);
  return g.toNonIndexed();
}

export function buildTowerMesh(recipe: string): THREE.BufferGeometry {
  switch (recipe) {
    case "cannon": {
      // Fat octagonal base + wider turret + short thick cone barrel.
      const base = new THREE.CylinderGeometry(0.42, 0.46, 0.22, 8);
      base.translate(0, 0.11, 0);
      const turret = new THREE.CylinderGeometry(0.26, 0.3, 0.28, 8);
      turret.translate(0, 0.36, 0);
      const barrel = barrelCone(0.18, 0.14, 0.5, 8);
      barrel.translate(0, 0.36, 0.55);
      return mergeGeometries([base.toNonIndexed(), turret.toNonIndexed(), barrel], false);
    }
    case "sniper": {
      // Tall thin base + tall thin turret + long thin barrel.
      const base = new THREE.CylinderGeometry(0.22, 0.26, 0.4, 8);
      base.translate(0, 0.2, 0);
      const turret = new THREE.CylinderGeometry(0.13, 0.17, 0.35, 8);
      turret.translate(0, 0.575, 0);
      const barrel = barrelCone(0.09, 0.06, 0.9, 6);
      barrel.translate(0, 0.575, 1.0);
      return mergeGeometries([base.toNonIndexed(), turret.toNonIndexed(), barrel], false);
    }
    case "bomber": {
      // Wide short base + wide dome + short fat barrel.
      const base = new THREE.CylinderGeometry(0.46, 0.48, 0.2, 12);
      base.translate(0, 0.1, 0);
      const dome = new THREE.SphereGeometry(0.3, 12, 8, 0, MAT_PI * 2, 0, MAT_PI / 2);
      dome.translate(0, 0.35, 0);
      const barrel = barrelCone(0.2, 0.16, 0.4, 10);
      barrel.translate(0, 0.35, 0.55);
      return mergeGeometries([base.toNonIndexed(), dome.toNonIndexed(), barrel], false);
    }
    case "frost": {
      // Small base + octahedron crystal spire.
      const base = new THREE.CylinderGeometry(0.28, 0.3, 0.18, 6);
      base.translate(0, 0.09, 0);
      const spire = new THREE.OctahedronGeometry(0.3);
      spire.translate(0, 0.48, 0);
      return mergeGeometries([base.toNonIndexed(), spire.toNonIndexed()], false);
    }
    default: {
      // Fallback: a plain box so an unknown recipe still renders.
      const g = new THREE.BoxGeometry(0.65, 0.65, 0.65);
      g.translate(0, 0.325, 0);
      return g.toNonIndexed();
    }
  }
}
