import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { MapDef } from "../data/types.ts";
import { colorizeGeometry } from "./mountains.ts";

export interface RiverBuildResult {
  group: THREE.Group;
  bridgeTiles: Set<number>;
  riverColsAtNorth: Set<number>;
  update: (time: number) => void;
}

function makeRng(seed = 808) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

// Pick river cells from row 0 (north mountain spring) to row h - 1 (south waterfall).
// On maps like plain-01, includes a gentle 1-tile bend in open grass while crossing
// horizontal road rows cleanly at right angles for bridges.
function computeRiverCells(map: MapDef): Array<[number, number]> {
  const w = map.width;
  const h = map.height;
  const wp0 = map.waypoints[0];
  const wpLast = map.waypoints[map.waypoints.length - 1];
  const spawnCol = wp0 % w;
  const spawnRow = Math.floor(wp0 / w);
  const baseCol = wpLast % w;
  const baseRow = Math.floor(wpLast / w);

  const isValidCol = (col: number) => {
    if (col <= 1 || col >= w - 2) return false;
    for (let r = 0; r < h; r++) {
      if (r === spawnRow && col === spawnCol) return false;
      if (r === baseRow && col === baseCol) return false;
      const idx = r * w + col;
      // Avoid running lengthwise along a vertical road segment.
      if (map.tiles[idx] === 1) {
        const upRoad = r > 0 && map.tiles[(r - 1) * w + col] === 1;
        const downRoad = r < h - 1 && map.tiles[(r + 1) * w + col] === 1;
        if (upRoad || downRoad) return false;
      }
    }
    return true;
  };

  let startCol = Math.floor(w * 0.45);
  if (!isValidCol(startCol)) {
    for (let offset = 1; offset < w; offset++) {
      if (isValidCol(startCol + offset)) {
        startCol += offset;
        break;
      }
      if (isValidCol(startCol - offset)) {
        startCol -= offset;
        break;
      }
    }
  }

  const cells: Array<[number, number]> = [];
  let curCol = startCol;
  const bendRow = Math.floor(h * 0.45);
  const altCol = curCol + 1;
  const canBend = isValidCol(altCol) && map.tiles[bendRow * w + curCol] === 0 && map.tiles[bendRow * w + altCol] === 0;

  for (let row = 0; row < h; row++) {
    cells.push([curCol, row]);
    if (canBend && row === bendRow) {
      curCol = altCol;
      cells.push([curCol, row]);
    }
  }
  return cells;
}

function makeBridgeGeometry(eastWest: boolean): THREE.BufferGeometry[] {
  const parts: THREE.BufferGeometry[] = [];
  const cStone = new THREE.Color(0x64748b);
  const cPlankA = new THREE.Color(0x8b5a2b);
  const cPlankB = new THREE.Color(0x744720);
  const cRail = new THREE.Color(0x5c3616);

  // Stone abutments at both riverbanks
  for (const side of [-0.46, 0.46]) {
    const abutment = new THREE.BoxGeometry(0.14, 0.08, 0.88);
    abutment.translate(side, 0.03, 0);
    parts.push(colorizeGeometry(abutment, () => cStone));
  }

  // Slightly arched wooden deck planks
  const plankCount = 7;
  for (let i = 0; i < plankCount; i++) {
    const t = i / (plankCount - 1) - 0.5; // -0.5 .. +0.5
    const archY = 0.052 + (0.25 - t * t) * 0.05;
    const plank = new THREE.BoxGeometry(0.115, 0.026, 0.84);
    plank.translate(t * 0.86, archY, 0);
    parts.push(colorizeGeometry(plank, () => (i % 2 === 0 ? cPlankA : cPlankB)));
  }

  // Side posts + handrails
  for (const zSide of [-0.39, 0.39]) {
    for (const xPos of [-0.36, 0, 0.36]) {
      const post = new THREE.BoxGeometry(0.055, 0.16, 0.055);
      post.translate(xPos, 0.12, zSide);
      parts.push(colorizeGeometry(post, () => cRail));
    }
    const rail = new THREE.BoxGeometry(0.86, 0.035, 0.045);
    rail.translate(0, 0.19, zSide);
    parts.push(colorizeGeometry(rail, () => cRail));
  }

  if (!eastWest) {
    for (const p of parts) p.rotateY(Math.PI / 2);
  }
  return parts;
}

export function buildRiverAndBridges(map: MapDef): RiverBuildResult {
  const group = new THREE.Group();
  const w = map.width;
  const h = map.height;
  const rand = makeRng(909);

  const cells = computeRiverCells(map);
  const cellSet = new Set<number>(cells.map(([c, r]) => r * w + c));
  const bridgeTiles = new Set<number>();
  const riverColsAtNorth = new Set<number>();

  const waterParts: THREE.BufferGeometry[] = [];
  const bankParts: THREE.BufferGeometry[] = [];
  const bridgeParts: THREE.BufferGeometry[] = [];

  const cWaterDeep = new THREE.Color(0x0ea5e9);
  const cWaterShallow = new THREE.Color(0x38bdf8);
  const cFoam = new THREE.Color(0xe0f2fe);
  const cBankStone = new THREE.Color(0x64748b);
  const cBankMoss = new THREE.Color(0x4d7c47);

  for (const [col, row] of cells) {
    const idx = row * w + col;
    if (row === 0) riverColsAtNorth.add(col);

    const isRoad = map.tiles[idx] === 1;
    if (isRoad) {
      bridgeTiles.add(idx);
    } else {
      // Mark river cells impassable so towers cannot be placed in water.
      map.tiles[idx] = 2;
    }

    // Water surface tile
    const wTile = new THREE.PlaneGeometry(1.02, 1.02, 2, 2);
    wTile.rotateX(-Math.PI / 2);
    wTile.translate(col + 0.5, 0.017, row + 0.5);
    waterParts.push(
      colorizeGeometry(wTile, (x, _y, _z) => {
        const edgeDist = Math.abs(x - (col + 0.5));
        return edgeDist > 0.36 ? cWaterShallow : cWaterDeep;
      })
    );

    // Waterfall cascading off the south rim of the floating island
    if (row === h - 1) {
      const lip = new THREE.PlaneGeometry(1.02, 0.82, 2, 2);
      lip.rotateX(-Math.PI / 2);
      lip.translate(col + 0.5, 0.016, h + 0.41);
      waterParts.push(colorizeGeometry(lip, (_x, _y, z) => (z > h + 0.65 ? cFoam : cWaterShallow)));

      const fall = new THREE.PlaneGeometry(1.0, 2.05, 3, 6);
      fall.translate(col + 0.5, -1.0, h + 0.81);
      waterParts.push(
        colorizeGeometry(fall, (_x, y) => (y < -1.65 || y > -0.12 ? cFoam : cWaterDeep))
      );
    }

    // North mountain spring culvert arch at row === 0
    if (row === 0) {
      for (const side of [-0.45, 0.45]) {
        const pillar = new THREE.DodecahedronGeometry(0.24, 0);
        pillar.scale(0.9, 1.3, 1.2);
        pillar.translate(col + 0.5 + side, 0.2, 0.05);
        bankParts.push(colorizeGeometry(pillar, () => cBankStone));
      }
      const cap = new THREE.DodecahedronGeometry(0.32, 0);
      cap.scale(1.8, 0.65, 1.0);
      cap.translate(col + 0.5, 0.44, 0.02);
      bankParts.push(colorizeGeometry(cap, () => cBankStone));
    }

    // Stone & moss bank pebbles along edges bordering non-river tiles
    const neighbors: Array<[number, number, number, number]> = [
      [col - 1, row, col + 0.03, row + 0.5],
      [col + 1, row, col + 0.97, row + 0.5],
      [col, row - 1, col + 0.5, row + 0.03],
      [col, row + 1, col + 0.5, row + 0.97],
    ];
    for (const [nc, nr, bx, bz] of neighbors) {
      if (nc < 0 || nr < 0 || nc >= w || nr >= h) continue;
      if (cellSet.has(nr * w + nc)) continue;
      if (isRoad && map.tiles[nr * w + nc] === 1) continue; // keep bridge approaches open

      for (let s = -1; s <= 1; s++) {
        const stone = new THREE.DodecahedronGeometry(0.085 + rand() * 0.035, 0);
        stone.scale(1.2, 0.65, 1.2);
        const alongX = nc === col;
        const px = bx + (alongX ? s * 0.3 + (rand() - 0.5) * 0.08 : (rand() - 0.5) * 0.04);
        const pz = bz + (!alongX ? s * 0.3 + (rand() - 0.5) * 0.08 : (rand() - 0.5) * 0.04);
        stone.rotateY(rand() * Math.PI);
        stone.translate(px, 0.028, pz);
        bankParts.push(colorizeGeometry(stone, () => (rand() > 0.35 ? cBankStone : cBankMoss)));
      }
    }

    // Bridge over road intersections
    if (isRoad) {
      const eastWest =
        (col > 0 && map.tiles[row * w + (col - 1)] === 1) ||
        (col < w - 1 && map.tiles[row * w + (col + 1)] === 1);
      const bridge = makeBridgeGeometry(eastWest);
      for (const part of bridge) {
        part.translate(col + 0.5, 0, row + 0.5);
        bridgeParts.push(part);
      }
    }
  }

  // Animated water material with procedural ripple highlights
  const uniforms = { uTime: { value: 0 } };
  const waterMat = new THREE.MeshPhysicalMaterial({
    vertexColors: true,
    roughness: 0.14,
    metalness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
  });
  waterMat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uniforms.uTime;
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vWorldPos;")
      .replace(
        "#include <worldpos_vertex>",
        "#include <worldpos_vertex>\nvWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;"
      );
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform float uTime;\nvarying vec3 vWorldPos;")
      .replace(
        "#include <dithering_fragment>",
        `
        float flow = vWorldPos.z - vWorldPos.y - uTime * 2.2;
        float ripple = sin(flow * 9.0 + sin(vWorldPos.x * 7.0 + uTime * 1.5) * 1.6);
        float foam = smoothstep(0.82, 0.98, ripple);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.88, 0.97, 1.0), foam * 0.35);
        #include <dithering_fragment>
        `
      );
  };

  if (waterParts.length > 0) {
    const waterMesh = new THREE.Mesh(mergeGeometries(waterParts, false), waterMat);
    waterMesh.receiveShadow = true;
    group.add(waterMesh);
  }

  if (bankParts.length > 0) {
    const bankMesh = new THREE.Mesh(
      mergeGeometries(bankParts, false),
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 })
    );
    bankMesh.castShadow = true;
    bankMesh.receiveShadow = true;
    group.add(bankMesh);
  }

  if (bridgeParts.length > 0) {
    const bridgeMesh = new THREE.Mesh(
      mergeGeometries(bridgeParts, false),
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82 })
    );
    bridgeMesh.castShadow = true;
    bridgeMesh.receiveShadow = true;
    group.add(bridgeMesh);
  }

  return {
    group,
    bridgeTiles,
    riverColsAtNorth,
    update: (time: number) => {
      uniforms.uTime.value = time;
    },
  };
}