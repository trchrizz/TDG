import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { MapDef } from "../data/types.ts";
import { colorizeGeometry } from "./mountains.ts";

// Water level of the stream once it has left the board (a small weir drops it
// from the board's 0.017). terrain.ts carves its valley around these numbers.
export const EXT_WATER_Y = -0.11;
export const EXT_BED_Y = -0.4;
const EXT_LENGTH = 70;

export interface RiverBuildResult {
  group: THREE.Group;
  bridgeTiles: Set<number>;
  riverColsAtNorth: Set<number>;
  /** every board tile the river occupies (roads that cross it included) */
  riverCells: Set<number>;
  /** x centre of the river where it leaves the south edge of the board */
  exitX: number;
  /** x centre of the stream at world z (z >= map.height) */
  extX: (z: number) => number;
  update: (time: number) => void;
}

function makeRng(seed = 808) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

const sstep = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// Pick river cells from row 0 (north mountain spring) to row h - 1 (south exit).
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

  for (const side of [-0.46, 0.46]) {
    const abutment = new THREE.BoxGeometry(0.14, 0.08, 0.88);
    abutment.translate(side, 0.03, 0);
    parts.push(colorizeGeometry(abutment, () => cStone, 0.06));
  }

  const plankCount = 7;
  for (let i = 0; i < plankCount; i++) {
    const t = i / (plankCount - 1) - 0.5;
    const archY = 0.052 + (0.25 - t * t) * 0.05;
    const plank = new THREE.BoxGeometry(0.115, 0.026, 0.84);
    plank.translate(t * 0.86, archY, 0);
    parts.push(colorizeGeometry(plank, () => (i % 2 === 0 ? cPlankA : cPlankB), 0.05));
  }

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

// ---------------------------------------------------------------------------
// Water material.
//
// WebGL-only (GLSL injected with onBeforeCompile). When moving to
// WebGPURenderer, replace the body with a MeshPhysicalNodeMaterial using a
// colorNode that mixes in the same foam + glint terms; callers are unaffected.
// ---------------------------------------------------------------------------
function createWaterMaterial(uTime: { value: number }): THREE.Material {
  const waterMat = new THREE.MeshPhysicalMaterial({
    vertexColors: true,
    roughness: 0.12,
    metalness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });
  waterMat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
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
        float glint = pow(max(0.0, sin(vWorldPos.x * 23.0 + uTime * 1.7) * sin(vWorldPos.z * 19.0 - uTime * 1.3)), 18.0);
        gl_FragColor.rgb += vec3(1.0, 0.97, 0.85) * glint * 0.45;
        #include <dithering_fragment>
        `
      );
  };
  return waterMat;
}

// Ribbon of water that carries the river off the board as a stream.
function buildExtensionRibbon(
  h: number,
  extX: (z: number) => number,
  cShallow: THREE.Color,
  cDeep: THREE.Color,
  cFoam: THREE.Color
): THREE.BufferGeometry {
  const step = 0.5;
  const n = Math.ceil(EXT_LENGTH / step);
  const pos: number[] = [];
  const col: number[] = [];
  const idx: number[] = [];
  const tmp = new THREE.Color();
  for (let i = 0; i <= n; i++) {
    const z = h + i * step;
    const cx = extX(z);
    const half = 0.5 + 0.8 * sstep(h, h + 8, z);
    const drop = sstep(h, h + 2.2, z);
    const y = 0.017 + (EXT_WATER_Y - 0.017) * drop;
    const foam = Math.max(0, 1 - Math.abs(z - (h + 1.5)) / 1.1); // weir foam band
    for (const side of [-1, 0, 1]) {
      pos.push(cx + side * half, y, z);
      tmp.copy(side === 0 ? cDeep : cShallow).lerp(cFoam, foam * 0.8);
      col.push(tmp.r, tmp.g, tmp.b);
    }
  }
  for (let i = 0; i < n; i++) {
    for (let k = 0; k < 2; k++) {
      const a = i * 3 + k;
      const b = a + 1;
      const c = (i + 1) * 3 + k;
      const d = c + 1;
      idx.push(a, c, b, b, c, d); // counter-clockwise seen from above (+Y normal)
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g.toNonIndexed();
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

  const cWaterDeep = new THREE.Color(0x0e9ad8);
  const cWaterShallow = new THREE.Color(0x4cc3f0);
  const cFoam = new THREE.Color(0xe0f2fe);
  const cBankStone = new THREE.Color(0x6b7688);
  const cBankMoss = new THREE.Color(0x4d7c47);
  const cReed = new THREE.Color(0x7a9a3c);
  const cReed2 = new THREE.Color(0x93a64a);
  const cCattail = new THREE.Color(0x5b3a22);
  const cPad = new THREE.Color(0x3e8f4e);
  const cLily = new THREE.Color(0xf4a6c8);

  const exitCol = cells[cells.length - 1][0];
  const exitX = exitCol + 0.5;
  // Gentle meander once the river has left the board (0 at the edge).
  const extX = (z: number): number => {
    const t = sstep(h + 1, h + 12, z);
    return exitX + Math.sin((z - h) * 0.17 + 0.6) * 1.6 * t;
  };

  for (const [col, row] of cells) {
    const idx = row * w + col;
    if (row === 0) riverColsAtNorth.add(col);

    const isRoad = map.tiles[idx] === 1;
    if (isRoad) {
      bridgeTiles.add(idx);
    } else {
      map.tiles[idx] = 2; // impassable: no towers in water
    }

    const wTile = new THREE.PlaneGeometry(1.02, 1.02, 2, 2);
    wTile.rotateX(-Math.PI / 2);
    wTile.translate(col + 0.5, 0.017, row + 0.5);
    waterParts.push(
      colorizeGeometry(wTile, (x) => (Math.abs(x - (col + 0.5)) > 0.36 ? cWaterShallow : cWaterDeep))
    );

    // North mountain spring culvert arch at row === 0
    if (row === 0) {
      for (const side of [-0.45, 0.45]) {
        const pillar = new THREE.DodecahedronGeometry(0.24, 0);
        pillar.scale(0.9, 1.3, 1.2);
        pillar.translate(col + 0.5 + side, 0.2, 0.05);
        bankParts.push(colorizeGeometry(pillar, () => cBankStone, 0.08));
      }
      const cap = new THREE.DodecahedronGeometry(0.32, 0);
      cap.scale(1.8, 0.65, 1.0);
      cap.translate(col + 0.5, 0.44, 0.02);
      bankParts.push(colorizeGeometry(cap, () => cBankStone, 0.08));
    }

    // Lily pads drifting on open water
    if (!isRoad && rand() < 0.3) {
      const px = col + 0.5 + (rand() - 0.5) * 0.4;
      const pz = row + 0.5 + (rand() - 0.5) * 0.4;
      const pad = new THREE.CircleGeometry(0.06 + rand() * 0.04, 8);
      pad.rotateX(-Math.PI / 2);
      pad.translate(px, 0.024, pz);
      waterParts.push(colorizeGeometry(pad, () => cPad));
      if (rand() < 0.5) {
        const bloom = new THREE.ConeGeometry(0.025, 0.04, 5);
        bloom.translate(px, 0.045, pz);
        waterParts.push(colorizeGeometry(bloom, () => cLily));
      }
    }

    // Stone & moss bank pebbles + reeds along edges bordering non-river tiles
    const neighbors: Array<[number, number, number, number]> = [
      [col - 1, row, col + 0.03, row + 0.5],
      [col + 1, row, col + 0.97, row + 0.5],
      [col, row - 1, col + 0.5, row + 0.03],
      [col, row + 1, col + 0.5, row + 0.97],
    ];
    for (const [nc, nr, bx, bz] of neighbors) {
      if (nc < 0 || nr < 0 || nc >= w || nr >= h) continue;
      if (cellSet.has(nr * w + nc)) continue;
      if (isRoad && map.tiles[nr * w + nc] === 1) continue;

      const alongX = nc === col;
      for (let s = -1; s <= 1; s++) {
        const stone = new THREE.DodecahedronGeometry(0.085 + rand() * 0.04, 0);
        stone.scale(1.2, 0.65, 1.2);
        const px = bx + (alongX ? s * 0.3 + (rand() - 0.5) * 0.08 : (rand() - 0.5) * 0.04);
        const pz = bz + (!alongX ? s * 0.3 + (rand() - 0.5) * 0.08 : (rand() - 0.5) * 0.04);
        stone.rotateY(rand() * Math.PI);
        stone.translate(px, 0.028, pz);
        bankParts.push(colorizeGeometry(stone, () => (rand() > 0.35 ? cBankStone : cBankMoss), 0.1));
      }
      if (!isRoad && rand() < 0.45) {
        // reed + cattail cluster
        const rx = bx + (alongX ? (rand() - 0.5) * 0.5 : (rand() - 0.5) * 0.05);
        const rz = bz + (!alongX ? (rand() - 0.5) * 0.5 : (rand() - 0.5) * 0.05);
        for (let k = 0; k < 4; k++) {
          const hh = 0.28 + rand() * 0.22;
          const reed = new THREE.ConeGeometry(0.012, hh, 4);
          reed.rotateZ((rand() - 0.5) * 0.3);
          reed.rotateX((rand() - 0.5) * 0.3);
          reed.translate(rx + (rand() - 0.5) * 0.08, hh / 2, rz + (rand() - 0.5) * 0.08);
          bankParts.push(colorizeGeometry(reed, () => (rand() < 0.5 ? cReed : cReed2)));
          if (k === 0) {
            const head = new THREE.CylinderGeometry(0.014, 0.014, 0.07, 5);
            head.translate(rx, hh * 0.85, rz);
            bankParts.push(colorizeGeometry(head, () => cCattail));
          }
        }
      }
    }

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

  // The river keeps going: a stream through the landscape instead of a
  // waterfall off the edge of a floating island.
  waterParts.push(buildExtensionRibbon(h, extX, cWaterShallow, cWaterDeep, cFoam));

  const uniforms = { uTime: { value: 0 } };
  const waterMat = createWaterMaterial(uniforms.uTime);

  if (waterParts.length > 0) {
    const waterMesh = new THREE.Mesh(mergeGeometries(waterParts, false), waterMat);
    waterMesh.receiveShadow = true;
    group.add(waterMesh);
  }

  if (bankParts.length > 0) {
    const bankMesh = new THREE.Mesh(
      mergeGeometries(bankParts, false),
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: THREE.DoubleSide })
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
    riverCells: cellSet,
    exitX,
    extX,
    update: (time: number) => {
      uniforms.uTime.value = time;
    },
  };
}