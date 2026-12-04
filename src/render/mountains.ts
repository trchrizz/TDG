import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { MapDef } from "../data/types.ts";

function makeRng(seed = 701) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

// Exported so scene.ts and river.ts can build vertex-colored, merge-friendly
// geometry with zero textures.
export function colorizeGeometry(
  geo: THREE.BufferGeometry,
  colorAt: (x: number, y: number, z: number) => THREE.Color
): THREE.BufferGeometry {
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  g.deleteAttribute("uv");
  g.computeVertexNormals();

  const pos = g.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const c = colorAt(pos.getX(i), pos.getY(i), pos.getZ(i));
    colors[i * 3 + 0] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return g;
}

function makePeak(
  radius: number,
  height: number,
  radialSegs: number,
  rand: () => number,
  snowLineY = 2.05
): THREE.BufferGeometry {
  const cone = new THREE.ConeGeometry(radius, height, radialSegs, 5);
  const pos = cone.attributes.position;
  const ridgeWeights = Array.from({ length: radialSegs }, () => 0.78 + rand() * 0.42);
  const snowPhase = rand() * Math.PI * 2;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const hNorm = (y + height * 0.5) / height;
    if (hNorm < 0.96) {
      const angle = Math.atan2(z, x);
      const sector = Math.floor(((angle + Math.PI) / (Math.PI * 2)) * radialSegs) % radialSegs;
      const ridge = ridgeWeights[sector];
      const jitter = 0.92 + rand() * 0.16;
      pos.setX(i, x * ridge * jitter);
      pos.setZ(i, z * ridge * jitter);
    }
  }
  cone.translate(0, height * 0.5, 0);

  const cBase = new THREE.Color(0x364052);
  const cRock = new THREE.Color(0x647087);
  const cSnowEdge = new THREE.Color(0xdbeafe);
  const cSnow = new THREE.Color(0xf8fafc);
  const tmp = new THREE.Color();

  return colorizeGeometry(cone, (x, y, z) => {
    const angle = Math.atan2(z, x);
    const localSnowStart = snowLineY + Math.sin(angle * 3 + snowPhase) * 0.18;
    const rockEnd = Math.min(localSnowStart, height * 0.65);

    if (y < rockEnd) {
      tmp.lerpColors(cBase, cRock, Math.max(0, y / Math.max(0.1, rockEnd)));
    } else if (y < localSnowStart) {
      tmp.copy(cRock);
    } else {
      const snowT = Math.min(1, (y - localSnowStart) / 0.5);
      tmp.lerpColors(cSnowEdge, cSnow, snowT);
    }
    return tmp;
  });
}

export function makePineTree(scale: number, rand: () => number): THREE.BufferGeometry[] {
  const parts: THREE.BufferGeometry[] = [];
  const trunkColor = new THREE.Color(0x5c3d28);
  const needleDark = new THREE.Color(0x234d32);
  const needleLight = new THREE.Color(0x356e46);

  const trunk = new THREE.CylinderGeometry(0.05 * scale, 0.08 * scale, 0.32 * scale, 5);
  trunk.translate(0, 0.16 * scale, 0);
  parts.push(colorizeGeometry(trunk, () => trunkColor));

  const tiers = [
    { r: 0.32, h: 0.48, y: 0.44, col: needleDark },
    { r: 0.25, h: 0.42, y: 0.72, col: needleLight },
    { r: 0.17, h: 0.36, y: 0.96, col: needleLight },
  ];
  for (const tier of tiers) {
    const c = new THREE.ConeGeometry(tier.r * scale, tier.h * scale, 6);
    c.rotateY(rand() * Math.PI);
    c.translate(0, tier.y * scale, 0);
    parts.push(colorizeGeometry(c, () => tier.col));
  }
  return parts;
}

export function buildBackMountainsAndCave(
  map: MapDef,
  riverColsAtNorth?: Set<number>
): THREE.Group {
  const group = new THREE.Group();
  const w = map.width;
  const h = map.height;
  const rand = makeRng(4242);

  // Spawn & base coordinates so front mountains frame both without overlapping them.
  const wp0 = map.waypoints[0];
  const wp1 = map.waypoints[1] ?? wp0;
  const spawnX = (wp0 % w) + 0.5;
  const spawnZ = Math.floor(wp0 / w) + 0.5;
  const nextX = (wp1 % w) + 0.5;
  const nextZ = Math.floor(wp1 / w) + 0.5;
  const dirX = nextX - spawnX;
  const dirZ = nextZ - spawnZ;

  const lastWp = map.waypoints[map.waypoints.length - 1];
  const baseX = (lastWp % w) + 0.5;
  const baseZ = Math.floor(lastWp / w) + 0.5;

  let caveX = spawnX;
  let caveZ = spawnZ;
  let caveYaw = 0;
  if (Math.abs(dirX) >= Math.abs(dirZ)) {
    caveYaw = dirX >= 0 ? Math.PI / 2 : -Math.PI / 2;
    caveX = spawnX - Math.sign(dirX || 1) * 0.25;
  } else {
    caveYaw = dirZ >= 0 ? 0 : Math.PI;
    caveZ = spawnZ - Math.sign(dirZ || 1) * 0.25;
  }

  const mountainParts: THREE.BufferGeometry[] = [];
  const cShelfTop = new THREE.Color(0x334155);
  const cShelfBot = new THREE.Color(0x1e293b);

  // Rocky cliff shelf flush with x = 0 and z = 0 supporting both mountain tiers.
  const northShelf = new THREE.BoxGeometry(w + 4.6, 0.9, 4.1);
  northShelf.translate(w / 2 - 2.05, -0.46, -2.05);
  mountainParts.push(colorizeGeometry(northShelf, (_x, y) => (y > -0.35 ? cShelfTop : cShelfBot)));

  const westShelf = new THREE.BoxGeometry(4.1, 0.9, h + 0.6);
  westShelf.translate(-2.05, -0.46, h / 2 - 0.3);
  mountainParts.push(colorizeGeometry(westShelf, (_x, y) => (y > -0.35 ? cShelfTop : cShelfBot)));

  // Distance from a point (x, z) outside the board to the playable [0..w] x [0..h] rect.
  const distToBoard = (x: number, z: number): number => {
    const dx = x < 0 ? -x : x > w ? x - w : 0;
    const dz = z < 0 ? -z : z > h ? z - h : 0;
    return Math.hypot(dx, dz);
  };

  // Max radial bulge of makePeak is ~1.22 * radius; allow up to 0.5 units (half a tile)
  // overlap onto the outer edge so mountains seat firmly onto the board border.
  const MAX_EDGE_OVERLAP = 0.5;
  const isWithinEdgeOverlap = (x: number, z: number, radius: number): boolean => {
    const maxFootprint = radius * 1.22;
    return distToBoard(x, z) >= maxFootprint - MAX_EDGE_OVERLAP;
  };

  const addMassif = (
    cx: number,
    cz: number,
    mainR: number,
    mainH: number,
    checkFrontClearings: boolean
  ) => {
    if (!isWithinEdgeOverlap(cx, cz, mainR)) return;

    if (checkFrontClearings) {
      if (Math.hypot(cx - spawnX, cz - spawnZ) < 1.65) return;
      if (Math.hypot(cx - baseX, cz - baseZ) < 1.45) return;
      if (riverColsAtNorth) {
        for (const rCol of riverColsAtNorth) {
          if (Math.hypot(cx - (rCol + 0.5), cz - 0) < 1.45) return;
        }
      }
    }

    const main = makePeak(mainR, mainH, 8, rand, 2.05);
    main.rotateY(rand() * Math.PI * 2);
    main.translate(cx, -0.05, cz);
    mountainParts.push(main);

    // 2 wide overlapping shoulder peaks (also capped at 0.5 tile edge overlap)
    for (let s = 0; s < 2; s++) {
      const ang = rand() * Math.PI * 2;
      const dist = mainR * (0.4 + rand() * 0.25);
      const sx = cx + Math.cos(ang) * dist;
      const sz = cz + Math.sin(ang) * dist;
      const subR = mainR * (0.65 + rand() * 0.16);

      if (!isWithinEdgeOverlap(sx, sz, subR)) continue;
      if (checkFrontClearings) {
        if (Math.hypot(sx - spawnX, sz - spawnZ) < 1.55) continue;
        if (Math.hypot(sx - baseX, sz - baseZ) < 1.35) continue;
      }

      const sub = makePeak(subR, mainH * (0.55 + rand() * 0.2), 7, rand, 2.05);
      sub.rotateY(rand() * Math.PI * 2);
      sub.translate(sx, -0.05, sz);
      mountainParts.push(sub);
    }
  };

  // Front North foothills (~0.35–0.45 tile overlap onto the North edge)
  for (let x = -0.9; x <= w + 0.1; x += 1.45) {
    const r = 1.1 + rand() * 0.25;
    addMassif(
      x + (rand() - 0.5) * 0.3,
      -(r * 1.22 - 0.42) - rand() * 0.1,
      r,
      1.65 + rand() * 0.85,
      true
    );
  }
  // Front West foothills (~0.35–0.45 tile overlap onto the West edge)
  for (let z = 0.7; z <= h + 0.1; z += 1.45) {
    const r = 1.1 + rand() * 0.25;
    addMassif(
      -(r * 1.22 - 0.42) - rand() * 0.1,
      z + (rand() - 0.5) * 0.3,
      r,
      1.65 + rand() * 0.85,
      true
    );
  }

  // Back North higher snow-capped range nested right behind the front foothills
  for (let x = -2.0; x <= w - 0.2; x += 1.75) {
    const r = 1.85 + rand() * 0.35;
    addMassif(
      x + (rand() - 0.5) * 0.35,
      -(r * 1.22 - 0.12) - rand() * 0.18,
      r,
      3.3 + rand() * 1.35,
      false
    );
  }
  // Back West higher snow-capped range
  for (let z = -0.2; z <= h - 0.2; z += 1.75) {
    const r = 1.85 + rand() * 0.35;
    addMassif(
      -(r * 1.22 - 0.12) - rand() * 0.18,
      z + (rand() - 0.5) * 0.35,
      r,
      3.3 + rand() * 1.35,
      false
    );
  }

  // Grand snow-capped corner summit in the North-West
  addMassif(-2.05, -2.05, 2.55, 4.6, false);

  // Gatekeeper peaks framing the cave entrance snugly
  for (const side of [-1, 1]) {
    const flank = makePeak(1.15, 2.55, 7, rand, 2.05);
    const offset = new THREE.Vector3(side * 1.35, -0.05, -1.25).applyAxisAngle(
      new THREE.Vector3(0, 1, 0),
      caveYaw
    );
    flank.translate(caveX + offset.x, offset.y, caveZ + offset.z);
    mountainParts.push(flank);
  }

  if (mountainParts.length > 0) {
    const mountainMesh = new THREE.Mesh(
      mergeGeometries(mountainParts, false),
      new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.88,
        metalness: 0.04,
      })
    );
    mountainMesh.castShadow = true;
    mountainMesh.receiveShadow = true;
    group.add(mountainMesh);
  }

  // 2. Open Hollow Cave
  const caveGroup = new THREE.Group();
  caveGroup.position.set(caveX, 0, caveZ);
  caveGroup.rotation.y = caveYaw;

  const cStoneDark = new THREE.Color(0x374151);
  const cStoneLight = new THREE.Color(0x64748b);
  const cWood = new THREE.Color(0x4a321f);
  const caveParts: THREE.BufferGeometry[] = [];

  const archStones = 11;
  const archR = 0.58;
  for (let i = 0; i < archStones; i++) {
    const theta = (i / (archStones - 1)) * Math.PI;
    const stone = new THREE.DodecahedronGeometry(0.22, 0);
    stone.scale(1.15, 0.95, 1.5);
    stone.rotateZ(theta - Math.PI / 2);
    stone.translate(Math.cos(theta) * archR, Math.sin(theta) * archR + 0.06, -0.05);
    caveParts.push(colorizeGeometry(stone, (_x, y) => (y > 0.45 ? cStoneLight : cStoneDark)));
  }

  const brow = new THREE.DodecahedronGeometry(0.88, 1);
  brow.scale(1.25, 0.65, 0.85);
  brow.translate(0, 0.98, -0.35);
  caveParts.push(colorizeGeometry(brow, () => cStoneLight));

  const backWall = new THREE.BoxGeometry(1.6, 1.2, 0.5);
  backWall.translate(0, 0.55, -1.05);
  caveParts.push(colorizeGeometry(backWall, () => cStoneDark));

  for (const side of [-1, 1]) {
    const post = new THREE.BoxGeometry(0.11, 0.62, 0.14);
    post.translate(side * 0.44, 0.31, -0.08);
    caveParts.push(colorizeGeometry(post, () => cWood));
  }
  const lintel = new THREE.BoxGeometry(1.02, 0.11, 0.16);
  lintel.translate(0, 0.63, -0.08);
  caveParts.push(colorizeGeometry(lintel, () => cWood));

  const caveMesh = new THREE.Mesh(
    mergeGeometries(caveParts, false),
    new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.9,
    })
  );
  caveMesh.castShadow = true;
  caveMesh.receiveShadow = true;
  caveGroup.add(caveMesh);

  const tunnel = new THREE.Mesh(
    new THREE.BoxGeometry(0.84, 0.62, 0.82),
    new THREE.MeshBasicMaterial({ color: 0x030508 })
  );
  tunnel.position.set(0, 0.31, -0.44);
  caveGroup.add(tunnel);

  const crystalGeo = new THREE.OctahedronGeometry(0.09, 0);
  const crystalMat = new THREE.MeshStandardMaterial({
    color: 0xffb347,
    emissive: 0xff6b00,
    emissiveIntensity: 2.0,
    roughness: 0.25,
  });
  for (const side of [-1, 1]) {
    const crystal = new THREE.Mesh(crystalGeo, crystalMat);
    crystal.position.set(side * 0.56, 0.48, 0.12);
    caveGroup.add(crystal);
  }

  const caveLight = new THREE.PointLight(0xff8833, 2.2, 4.0, 1.5);
  caveLight.position.set(0, 0.55, 0.35);
  caveGroup.add(caveLight);

  group.add(caveGroup);
  return group;
}