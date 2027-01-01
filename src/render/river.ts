import type { BiomeTheme } from "../data/themes.ts";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { MapDef } from "../data/types.ts";
import { computeRiverCells } from "../data/river.ts";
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


let bridgeTint: number | undefined;

function makeBridgeGeometry(eastWest: boolean, span = 1): THREE.BufferGeometry[] {
  const parts: THREE.BufferGeometry[] = [];
  const cStone = new THREE.Color(0x64748b);
  const cPlankA = new THREE.Color(0x8b5a2b);
  const cPlankB = new THREE.Color(0x744720);
  const cRail = new THREE.Color(0x5c3616);
  const cTimber = new THREE.Color(0x4a2c12);
  if (bridgeTint !== undefined) {
    [cPlankA, cPlankB, cRail, cTimber].forEach((c, i) => c.setHex(bridgeTint!).multiplyScalar([1, 0.82, 0.6, 0.45][i]));
  }

  // Deck length across `span` tiles; planks/rails span continuously so a
  // 2-tile crossing reads as one long bridge instead of two small ones.
  const L = span - 0.14;
  const half = L / 2;
  // Same arch profile as the old single-tile bridge: peak stays low (~0.065)
  // so units never clip into the center planks.
  const archY = (t: number) => 0.052 + (0.25 - t * t) * 0.05;

  // Stone abutments only at the two riverbanks (outer ends of the span).
  for (const side of [-1, 1]) {
    const abutment = new THREE.BoxGeometry(0.14, 0.08, 0.88);
    abutment.translate(side * (span / 2 - 0.04), 0.03, 0);
    parts.push(colorizeGeometry(abutment, () => cStone, 0.06));
  }

  // Continuous planking across the whole span (one smooth overarching curve).
  const plankCount = Math.max(7, Math.round(span * 7));
  for (let i = 0; i < plankCount; i++) {
    const t = i / (plankCount - 1) - 0.5;
    const plank = new THREE.BoxGeometry(0.115, 0.026, 0.84);
    plank.translate(t * L, archY(t), 0);
    parts.push(colorizeGeometry(plank, () => (i % 2 === 0 ? cPlankA : cPlankB), 0.05));
  }

  // Under-deck stringer beams give the deck visible thickness from angled views.
  for (const zSide of [-0.34, 0.34]) {
    const stringer = new THREE.BoxGeometry(L, 0.035, 0.05);
    stringer.translate(0, 0.028, zSide);
    parts.push(colorizeGeometry(stringer, () => cTimber, 0.05));
  }

  // Posts evenly spaced across the deck; the four entry corners get chunky
  // stone bollards instead of plain wood posts.
  const postCount = span * 2 + 1;
  const postSpan = L - 0.14;
  for (const zSide of [-0.39, 0.39]) {
    for (let i = 1; i < postCount - 1; i++) {
      const xPos = -postSpan / 2 + (postSpan * i) / (postCount - 1);
      const post = new THREE.BoxGeometry(0.055, 0.16, 0.055);
      post.translate(xPos, 0.12, zSide);
      parts.push(colorizeGeometry(post, () => cRail));
    }
    for (const railY of [0.19, 0.125]) {
      const rail = new THREE.BoxGeometry(L, 0.035, 0.045);
      rail.translate(0, railY, zSide);
      parts.push(colorizeGeometry(rail, () => cRail));
    }
  }
  for (const xEnd of [-postSpan / 2, postSpan / 2]) {
    for (const zSide of [-0.39, 0.39]) {
      const bollard = new THREE.CylinderGeometry(0.05, 0.06, 0.13, 6);
      bollard.translate(xEnd, 0.105, zSide);
      parts.push(colorizeGeometry(bollard, () => cStone, 0.06));
      const cap = new THREE.DodecahedronGeometry(0.055, 0);
      cap.scale(1, 0.65, 1);
      cap.translate(xEnd, 0.175, zSide);
      parts.push(colorizeGeometry(cap, () => cStone, 0.06));
    }
  }

  if (span >= 2) {
    // River pilings + cross-beam caps at every interior tile seam.
    for (let k = 1; k < span; k++) {
      const seamX = -span / 2 + k;
      const crossBeam = new THREE.BoxGeometry(0.05, 0.035, 0.86);
      crossBeam.translate(seamX, 0.012, 0);
      parts.push(colorizeGeometry(crossBeam, () => cTimber, 0.05));
      for (const zSide of [-0.38, 0.38]) {
        const piling = new THREE.CylinderGeometry(0.045, 0.05, 0.2, 6);
        piling.translate(seamX, -0.05, zSide);
        parts.push(colorizeGeometry(piling, () => cTimber, 0.06));
      }
    }

    // Curved side arch ribs outside the deck make long spans read as major
    // crossings rather than stretched footbridges.
    const segs = span * 6;
    const segLen = L / segs;
    for (const zSide of [-0.44, 0.44]) {
      for (let i = 0; i < segs; i++) {
        const xm = -half + (i + 0.5) * segLen;
        const t = xm / L;
        const slope = Math.atan((-0.1 * t) / L); // d(archY)/dx
        const rib = new THREE.BoxGeometry(segLen * 1.15, 0.045, 0.035);
        rib.rotateZ(slope);
        rib.translate(xm, archY(t) - 0.028, zSide);
        parts.push(colorizeGeometry(rib, () => cRail, 0.05));
      }
    }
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
function createWaterMaterial(uTime: { value: number }, liquid: BiomeTheme["liquid"]): THREE.Material {
  const waterMat = new THREE.MeshPhysicalMaterial({
    vertexColors: true,
    roughness: liquid?.roughness ?? 0.12,
    emissive: liquid?.emissive ?? 0x000000,
    emissiveIntensity: liquid?.glow ?? 0,
    metalness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });
  waterMat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.uniforms.uFlow = { value: liquid?.flow ?? 1 };
    shader.uniforms.uFoam = { value: liquid ? new THREE.Color(liquid.foam) : new THREE.Color(0.88, 0.97, 1.0) };
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vWorldPos;")
      .replace(
        "#include <worldpos_vertex>",
        "#include <worldpos_vertex>\nvWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;"
      );
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform float uTime;\nuniform float uFlow;\nuniform vec3 uFoam;\nvarying vec3 vWorldPos;")
      .replace(
        "#include <dithering_fragment>",
        `
        float flow = vWorldPos.z - vWorldPos.y - uTime * 0.85 * uFlow;
        float ripple = sin(flow * 9.0 + sin(vWorldPos.x * 7.0 + uTime * 0.6) * 1.6);
        float foam = smoothstep(0.82, 0.98, ripple);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, uFoam, foam * 0.35);
        float glint = pow(max(0.0, sin(vWorldPos.x * 23.0 + uTime * 0.7) * sin(vWorldPos.z * 19.0 - uTime * 0.55)), 18.0);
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

function makeDriftwoodParts(
  rand: () => number,
  len: number,
  rad: number
): THREE.BufferGeometry[] {
  const parts: THREE.BufferGeometry[] = [];
  const cBark = new THREE.Color(0x694a30);
  const cBarkDk = new THREE.Color(0x4f3622);
  const cWoodEnd = new THREE.Color(0xb89668);
  const cMoss = new THREE.Color(0x4e823c);
  const cShroom = new THREE.Color(0xd98a3c);

  const y0 = rad * 0.82;

  // Main weathered trunk along X
  const trunk = new THREE.CylinderGeometry(rad * 0.88, rad, len, 6);
  trunk.rotateZ(Math.PI / 2);
  trunk.translate(0, y0, 0);
  parts.push(
    colorizeGeometry(trunk, (_x, y) => (y > y0 ? cBark : cBarkDk), 0.1)
  );

  // Light inner-wood end caps so it reads as a log from above
  for (const dir of [-1, 1]) {
    const end = new THREE.CircleGeometry(rad * (dir > 0 ? 0.87 : 0.99), 6);
    end.rotateY((dir * Math.PI) / 2);
    end.translate(dir * (len / 2 + 0.001), y0, 0);
    parts.push(colorizeGeometry(end, () => cWoodEnd, 0.06));
  }

  // Broken side-branch stub
  const branchLen = len * (0.3 + rand() * 0.12);
  const branch = new THREE.CylinderGeometry(rad * 0.36, rad * 0.58, branchLen, 5);
  branch.translate(0, branchLen / 2, 0);
  branch.rotateZ((rand() > 0.5 ? 1 : -1) * (0.45 + rand() * 0.25));
  branch.rotateX(0.55 + rand() * 0.35);
  branch.translate((rand() - 0.5) * len * 0.25, y0 + rad * 0.2, rad * 0.35);
  parts.push(colorizeGeometry(branch, () => cBark, 0.08));

  // Moss cushion along the damp upper side
  const moss = new THREE.IcosahedronGeometry(rad * 1.05, 0);
  moss.scale((len * 0.26) / rad, 0.42, 0.92);
  moss.translate((rand() - 0.5) * len * 0.2, y0 + rad * 0.68, 0);
  parts.push(colorizeGeometry(moss, () => cMoss, 0.1));

  // Occasional tiny amber shelf mushroom on larger logs
  if (len > 0.5 && rand() < 0.55) {
    const cap = new THREE.CylinderGeometry(rad * 0.45, rad * 0.2, rad * 0.28, 5);
    cap.translate(len * 0.18, y0 + rad * 0.55, -rad * 0.72);
    parts.push(colorizeGeometry(cap, () => cShroom, 0.06));
  }

  return parts;
}

export function buildRiverAndBridges(map: MapDef, theme?: BiomeTheme): RiverBuildResult {
  bridgeTint = theme?.bridge;
  const group = new THREE.Group();
  const w = map.width;
  const h = map.height;
  const rand = makeRng(909);

  // Prefer the river baked into the run map by buildContext (sim + scatter
  // see the exact same cells); fall back to computing it for preview maps.
  const cells: Array<[number, number]> = map.river
    ? map.river.map((idx) => [idx % w, Math.floor(idx / w)] as [number, number])
    : computeRiverCells(map);
  const cellSet = new Set<number>(cells.map(([c, r]) => r * w + c));
  const bridgeTiles = new Set<number>();
  const riverColsAtNorth = new Set<number>();

  const waterParts: THREE.BufferGeometry[] = [];
  const bankParts: THREE.BufferGeometry[] = [];
  const bridgeParts: THREE.BufferGeometry[] = [];

  const cWaterDeep = new THREE.Color(theme?.liquid?.deep ?? 0x0e9ad8);
  const cWaterShallow = new THREE.Color(theme?.liquid?.shallow ?? 0x4cc3f0);
  const cFoam = new THREE.Color(theme?.liquid?.foam ?? 0xe0f2fe);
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

    // Water tiles are already obstacles (=== 2) in the run map; road
    // crossings are bridges. No tile mutation here anymore.
    const isRoad = map.tiles[idx] === 1;
    if (isRoad) {
      bridgeTiles.add(idx);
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
      if (!isRoad && rand() < 0.16) {
        const len = 0.34 + rand() * 0.16;
        const rad = 0.036 + rand() * 0.012;
        const lx = bx + (alongX ? (rand() - 0.5) * 0.35 : (nc < col ? 0.05 : -0.05));
        const lz = bz + (!alongX ? (rand() - 0.5) * 0.35 : (nr < row ? 0.05 : -0.05));
        // Align roughly along the bank with a slight natural angle into the water
        const yaw = (alongX ? 0 : Math.PI / 2) + (rand() - 0.5) * 0.45;
        const tilt = (rand() - 0.5) * 0.08;
        for (const p of makeDriftwoodParts(rand, len, rad)) {
          p.rotateZ(tilt);
          p.rotateY(yaw);
          p.translate(lx, 0.018, lz);
          bankParts.push(p);
        }
      }
    }

  }

  // Merge contiguous bridge tiles into single spans so a road crossing a
  // multi-tile-wide river gets ONE long bridge instead of several small ones.
  const visited = new Set<number>();
  for (const idx of bridgeTiles) {
    if (visited.has(idx)) continue;
    const col = idx % w;
    const row = Math.floor(idx / w);

    // Check horizontal (east-west) run first, then vertical (north-south).
    let endCol = col;
    while (endCol + 1 < w && bridgeTiles.has(row * w + (endCol + 1))) endCol++;
    let endRow = row;
    while (endRow + 1 < h && bridgeTiles.has((endRow + 1) * w + col)) endRow++;

    if (endCol > col) {
      const span = endCol - col + 1;
      for (let c = col; c <= endCol; c++) visited.add(row * w + c);
      // Mark the perpendicular run too so a corner tile never spawns a
      // second, overlapping bridge.
      for (let r = row; r <= endRow; r++) visited.add(r * w + col);
      for (const part of makeBridgeGeometry(true, span)) {
        part.translate((col + endCol + 1) / 2, 0, row + 0.5);
        bridgeParts.push(part);
      }
    } else if (endRow > row) {
      const span = endRow - row + 1;
      for (let r = row; r <= endRow; r++) visited.add(r * w + col);
      for (const part of makeBridgeGeometry(false, span)) {
        part.translate(col + 0.5, 0, (row + endRow + 1) / 2);
        bridgeParts.push(part);
      }
    } else {
      visited.add(idx);
      const eastWest =
        (col > 0 && map.tiles[row * w + (col - 1)] === 1) ||
        (col < w - 1 && map.tiles[row * w + (col + 1)] === 1);
      for (const part of makeBridgeGeometry(eastWest, 1)) {
        part.translate(col + 0.5, 0, row + 0.5);
        bridgeParts.push(part);
      }
    }
  }

  // The river keeps going: a stream through the landscape instead of a
  // waterfall off the edge of a floating island.
  waterParts.push(buildExtensionRibbon(h, extX, cWaterShallow, cWaterDeep, cFoam));

  const uniforms = { uTime: { value: 0 } };
  const waterMat = createWaterMaterial(uniforms.uTime, theme?.liquid);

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