import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { MapDef } from "../data/types.ts";

function makeRng(seed = 701) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

// Exported so scene.ts can build interior pine trees and boulders with the
// same vertex-colored, merge-friendly geometry pipeline.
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
  rand: () => number
): THREE.BufferGeometry {
  const cone = new THREE.ConeGeometry(radius, height, radialSegs, 4);
  const pos = cone.attributes.position;
  // Give each radial angle a consistent ridge/valley multiplier so ridges run top-to-bottom.
  const ridgeWeights = Array.from({ length: radialSegs }, () => 0.72 + rand() * 0.52);

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const hNorm = (y + height * 0.5) / height; // 0 at base, 1 at tip
    if (hNorm < 0.96) {
      const angle = Math.atan2(z, x);
      const sector = Math.floor(((angle + Math.PI) / (Math.PI * 2)) * radialSegs) % radialSegs;
      const ridge = ridgeWeights[sector];
      const jitter = 0.9 + rand() * 0.2;
      pos.setX(i, x * ridge * jitter);
      pos.setZ(i, z * ridge * jitter);
    }
  }
  cone.translate(0, height * 0.5, 0);

  const cBase = new THREE.Color(0x3a4356);
  const cRock = new THREE.Color(0x647087);
  const cSnow = new THREE.Color(0xf1f5f9);
  const tmp = new THREE.Color();

  return colorizeGeometry(cone, (_x, y) => {
    const t = Math.max(0, Math.min(1, y / Math.max(0.1, height)));
    if (t < 0.62) {
      tmp.lerpColors(cBase, cRock, t / 0.62);
    } else {
      tmp.lerpColors(cRock, cSnow, (t - 0.62) / 0.38);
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

  // Spawn & base coordinates so mountains frame both without overlapping them.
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

  // 1. Clustered mountain massifs along North (z < 0) and West (x < 0) rims.
  //    Interior pine trees are spawned by scene.ts on buildable grass tiles.
  const mountainParts: THREE.BufferGeometry[] = [];

  const addMassif = (cx: number, cz: number, mainR: number, mainH: number) => {
    if (Math.hypot(cx - spawnX, cz - spawnZ) < 1.65) return;
    if (Math.hypot(cx - baseX, cz - baseZ) < 1.35) return;
    // Keep a clearing where the river exits the North rim so peaks don't plug the spring.
    if (riverColsAtNorth) {
      for (const rCol of riverColsAtNorth) {
        if (Math.hypot(cx - (rCol + 0.5), cz - 0) < 1.35) return;
      }
    }

    // Primary peak
    const main = makePeak(mainR, mainH, 7, rand);
    main.rotateY(rand() * Math.PI * 2);
    main.translate(cx, -0.05, cz);
    mountainParts.push(main);

    // 2 overlapping secondary shoulder peaks for broad massif silhouettes
    for (let s = 0; s < 2; s++) {
      const ang = rand() * Math.PI * 2;
      const dist = mainR * (0.45 + rand() * 0.35);
      const sx = cx + Math.cos(ang) * dist;
      const sz = cz + Math.sin(ang) * dist;
      if (Math.hypot(sx - spawnX, sz - spawnZ) < 1.55) continue;
      if (Math.hypot(sx - baseX, sz - baseZ) < 1.25) continue;

      const sub = makePeak(mainR * (0.55 + rand() * 0.2), mainH * (0.45 + rand() * 0.25), 6, rand);
      sub.rotateY(rand() * Math.PI * 2);
      sub.translate(sx, -0.05, sz);
      mountainParts.push(sub);
    }
  };

  // North ridge clusters
  for (let x = -0.7; x <= w + 0.3; x += 1.65) {
    addMassif(x + (rand() - 0.5) * 0.4, -0.65 + (rand() - 0.5) * 0.25, 1.35 + rand() * 0.45, 2.2 + rand() * 1.8);
  }
  // West ridge clusters
  for (let z = 0.6; z <= h + 0.3; z += 1.65) {
    addMassif(-0.65 + (rand() - 0.5) * 0.25, z + (rand() - 0.5) * 0.4, 1.35 + rand() * 0.45, 2.2 + rand() * 1.8);
  }

  // Gatekeeper peaks flanking the cave entrance without blocking the road
  for (const side of [-1, 1]) {
    const flank = makePeak(1.15, 2.75, 7, rand);
    const offset = new THREE.Vector3(side * 1.25, -0.05, -0.35).applyAxisAngle(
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

  // Horseshoe stone arch framing the opening at z = -0.05 (inner opening radius = 0.50).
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

  // Overarching cliff brow ABOVE the opening (y >= 0.72) and solid rock wall BEHIND z = -0.85
  // so the tunnel interior [z = -0.85 .. 0] remains completely hollow!
  const brow = new THREE.DodecahedronGeometry(0.88, 1);
  brow.scale(1.25, 0.65, 0.85);
  brow.translate(0, 0.98, -0.35);
  caveParts.push(colorizeGeometry(brow, () => cStoneLight));

  const backWall = new THREE.BoxGeometry(1.6, 1.2, 0.5);
  backWall.translate(0, 0.55, -1.05);
  caveParts.push(colorizeGeometry(backWall, () => cStoneDark));

  // Timber mine-shaft beams inside the stone arch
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

  // Pitch-black recessed tunnel opening so enemies emerge from deep shadow.
  const tunnel = new THREE.Mesh(
    new THREE.BoxGeometry(0.84, 0.62, 0.82),
    new THREE.MeshBasicMaterial({ color: 0x030508 })
  );
  tunnel.position.set(0, 0.31, -0.44);
  caveGroup.add(tunnel);

  // Twin glowing amber brazier crystals + warm spill light at the cave mouth.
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