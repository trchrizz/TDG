import * as THREE from "three";
import { colorizeGeometry, makeRock } from "./mountains.ts";

// ---------------------------------------------------------------------------
// The enemy spawn cave as a collapsible gate (victory: "the way is sealed").
//
// Same look as before (stone arch, brow rock, wooden frame, dark tunnel, two glowing crystals),
// but built from individual pieces so it can come down:
//   t = 0.0   rumble, dust trickles, the crystals flicker out
//   t = 0.35+ arch stones drop from the keystone outwards into the entrance
//   t = 0.5+  lintel and posts fall in
//   t = 0.7+  the two flanking peaks slide toward the gate, boulders roll into the entrance
//   t = 1.3   the heavy brow rock slams down on top of the pile
// Authored kinematics (deterministic, robust), like the beacon collapse. Events go out as
// world-space callbacks so scene.ts can attach dust FX and camera shake.
// ---------------------------------------------------------------------------

const TAU = Math.PI * 2;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export type CaveEvent = "brk" | "land";
export type CaveHandler = (kind: CaveEvent, x: number, y: number, z: number, strength: number) => void;

/** A flanking peak in WORLD coordinates (geometry already translated to x/y/z). */
export interface CaveFlank {
  geo: THREE.BufferGeometry;
  x: number;
  y: number;
  z: number;
}

export interface CaveGate {
  /** add this to the scene (it sits at the origin and holds the gate + the flank peaks) */
  group: THREE.Group;
  /** world position of the cave mouth */
  world: THREE.Vector3;
  readonly collapsing: boolean;
  readonly collapseTime: number;
  startCollapse: () => void;
  update: (dt: number) => void;
  reset: () => void;
  setImpactHandler: (cb: CaveHandler) => void;
}

interface Piece {
  mesh: THREE.Mesh;
  home: THREE.Vector3;
  delay: number;
  fall: number;
  rest: THREE.Vector3;
  startQ: THREE.Quaternion;
  finalQ: THREE.Quaternion;
  state: 0 | 1 | 2;
  size: number;
}

interface Boulder {
  mesh: THREE.Mesh;
  start: THREE.Vector3;
  rest: THREE.Vector3;
  delay: number;
  fall: number;
  apex: number;
  axis: THREE.Vector3;
  spin: number;
  state: 0 | 1 | 2;
  r: number;
}

interface Flank {
  mesh: THREE.Mesh;
  home: THREE.Vector3;
  slide: THREE.Vector3;
  tiltAxis: THREE.Vector3;
  state: 0 | 1 | 2;
}

export function buildCaveGate(o: { x: number; z: number; yaw: number; flanks: CaveFlank[] }): CaveGate {
  const root = new THREE.Group();
  const gate = new THREE.Group();
  gate.position.set(o.x, 0, o.z);
  gate.rotation.y = o.yaw;
  root.add(gate);

  const rand = (() => {
    let s = 5150;
    return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  })();

  const cStoneDark = new THREE.Color(0x374151);
  const cStoneLight = new THREE.Color(0x64748b);
  const cWood = new THREE.Color(0x4a321f);
  const stoneMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 });
  const mk = (g: THREE.BufferGeometry, mat: THREE.Material = stoneMat) => {
    const m = new THREE.Mesh(g, mat);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  };

  const pieces: Piece[] = [];
  const addPiece = (mesh: THREE.Mesh, size: number) => {
    gate.add(mesh);
    pieces.push({
      mesh,
      home: mesh.position.clone(),
      delay: 0,
      fall: 0.6,
      rest: new THREE.Vector3(),
      startQ: new THREE.Quaternion(),
      finalQ: new THREE.Quaternion(),
      state: 0,
      size,
    });
  };

  // --- the arch: 11 stones around a half circle (index 5 = keystone) ---
  const archStones = 11;
  const archR = 0.58;
  const arch: Piece[] = [];
  for (let i = 0; i < archStones; i++) {
    const theta = (i / (archStones - 1)) * Math.PI;
    const stone = new THREE.DodecahedronGeometry(0.22, 0);
    stone.scale(1.15, 0.95, 1.5);
    stone.rotateZ(theta - Math.PI / 2);
    const py = Math.sin(theta) * archR + 0.06;
    const g = colorizeGeometry(stone, (_x, y) => (y + py > 0.45 ? cStoneLight : cStoneDark), 0.08);
    const m = mk(g);
    m.position.set(Math.cos(theta) * archR, py, -0.05);
    addPiece(m, 0.45);
    arch.push(pieces[pieces.length - 1]);
  }

  // --- brow rock above the arch ---
  const browGeo = new THREE.DodecahedronGeometry(0.88, 1);
  browGeo.scale(1.25, 0.65, 0.85);
  const brow = mk(colorizeGeometry(browGeo, () => cStoneLight, 0.08));
  brow.position.set(0, 0.98, -0.35);
  addPiece(brow, 1.0);
  const browPiece = pieces[pieces.length - 1];

  // --- wooden frame ---
  const postPieces: Piece[] = [];
  for (const side of [-1, 1]) {
    const m = mk(colorizeGeometry(new THREE.BoxGeometry(0.11, 0.62, 0.14), () => cWood));
    m.position.set(side * 0.44, 0.31, -0.08);
    addPiece(m, 0.4);
    postPieces.push(pieces[pieces.length - 1]);
  }
  const lintelMesh = mk(colorizeGeometry(new THREE.BoxGeometry(1.02, 0.11, 0.16), () => cWood));
  lintelMesh.position.set(0, 0.63, -0.08);
  addPiece(lintelMesh, 0.45);
  const lintelPiece = pieces[pieces.length - 1];

  // --- what stays: back wall, the dark tunnel, the two crystals + light ---
  const backWall = mk(colorizeGeometry(new THREE.BoxGeometry(1.6, 1.2, 0.5), () => cStoneDark));
  backWall.position.set(0, 0.55, -1.05);
  gate.add(backWall);

  const tunnel = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.62, 0.82), new THREE.MeshBasicMaterial({ color: 0x030508 }));
  tunnel.position.set(0, 0.31, -0.44);
  gate.add(tunnel);

  const crystalMat = new THREE.MeshStandardMaterial({ color: 0xffb347, emissive: 0xff6b00, emissiveIntensity: 2.0, roughness: 0.25 });
  const crystalGeo = new THREE.OctahedronGeometry(0.09, 0);
  const crystals: THREE.Mesh[] = [];
  for (const side of [-1, 1]) {
    const c = new THREE.Mesh(crystalGeo, crystalMat);
    c.position.set(side * 0.56, 0.48, 0.12);
    gate.add(c);
    crystals.push(c);
  }
  const light = new THREE.PointLight(0xff8833, 2.2, 4.0, 1.5);
  light.position.set(0, 0.55, 0.35);
  gate.add(light);
  const LIGHT_BASE = 2.2;

  // --- flanking peaks: own meshes pivoting at their base, so they can slide ---
  const flanks: Flank[] = [];
  const mid = new THREE.Vector3(o.x, 0, o.z);
  for (const f of o.flanks) {
    f.geo.translate(-f.x, -f.y, -f.z);
    const m = mk(f.geo);
    m.position.set(f.x, f.y, f.z);
    root.add(m);
    const dir = new THREE.Vector3(mid.x - f.x, 0, mid.z - f.z).normalize();
    flanks.push({
      mesh: m,
      home: m.position.clone(),
      slide: dir.clone().multiplyScalar(0.5).setY(-0.55),
      tiltAxis: new THREE.Vector3(dir.z, 0, -dir.x), // rotating +Y about this tips it toward the gate
      state: 0,
    });
  }

  // --- boulders that roll in from the flanks (hidden until the collapse) ---
  const boulders: Boulder[] = [];
  const boulderCount = o.flanks.length ? 10 : 0;
  for (let i = 0; i < boulderCount; i++) {
    const r = 0.5 + rand() * 0.6;
    const m = mk(makeRock(r, rand));
    m.visible = false;
    gate.add(m);
    boulders.push({
      mesh: m, start: new THREE.Vector3(), rest: new THREE.Vector3(), delay: 0, fall: 0.7, apex: 1,
      axis: new THREE.Vector3(1, 0, 0), spin: 0, state: 0, r: 0.22 * r,
    });
  }

  // ===================================== collapse =====================================
  let collapsing = false;
  let t = 0;
  let handler: CaveHandler | null = null;
  const UP = new THREE.Vector3(0, 1, 0);
  const tmpV = new THREE.Vector3();
  const tmpQ = new THREE.Quaternion();
  const tiltQ = new THREE.Quaternion();
  const bQ = new THREE.Quaternion();

  const emitLocal = (kind: CaveEvent, local: THREE.Vector3, s: number) => {
    if (!handler) return;
    gate.updateWorldMatrix(true, false);
    tmpV.copy(local);
    gate.localToWorld(tmpV);
    handler(kind, tmpV.x, tmpV.y, tmpV.z, s);
  };
  const emitWorld = (kind: CaveEvent, x: number, y: number, z: number, s: number) => handler?.(kind, x, y, z, s);

  const randQ = (q: THREE.Quaternion, ex = 1, ez = 1) =>
    q.setFromEuler(new THREE.Euler((rand() - 0.5) * ex * 2, rand() * TAU, (rand() - 0.5) * ez * 2));

  const startCollapse = () => {
    if (collapsing) return;
    collapsing = true;
    t = 0;

    // arch stones: keystone first, then outwards
    const ranked = arch
      .map((p, i) => ({ p, k: Math.abs(i - 5) + (i > 5 ? 0.5 : 0) }))
      .sort((a, b) => a.k - b.k);
    ranked.forEach(({ p }, rank) => {
      p.delay = 0.35 + rank * 0.07;
      p.fall = 0.5 + rand() * 0.15;
      p.rest.set((rand() - 0.5) * 0.95, 0.12 + (rank % 3) * 0.12 + rand() * 0.04, 0.05 + rand() * 0.5);
      randQ(p.finalQ, 1.2, 1.2);
      p.startQ.identity();
      p.state = 0;
    });
    // wooden frame
    lintelPiece.delay = 0.55;
    lintelPiece.fall = 0.5;
    lintelPiece.rest.set(0.05, 0.17, 0.5);
    lintelPiece.finalQ.setFromEuler(new THREE.Euler(0.3, rand() * TAU, 0.18));
    postPieces.forEach((p, i) => {
      p.delay = 0.5 + i * 0.15;
      p.fall = 0.5;
      p.rest.set(i === 0 ? -0.55 : 0.55, 0.09, 0.4 + rand() * 0.1);
      p.finalQ.setFromEuler(new THREE.Euler(0, rand() * TAU, i === 0 ? 1.5 : -1.5));
    });
    // the brow slams down last and seals the entrance
    browPiece.delay = 1.3;
    browPiece.fall = 0.65;
    browPiece.rest.set(0, 0.42, 0.2);
    browPiece.finalQ.setFromEuler(new THREE.Euler(0.25, 0.3, -0.2));
    for (const p of pieces) p.state = 0;

    // flanks slide toward the gate
    flanks.forEach((f) => (f.state = 0));

    // boulders: from above the flank peaks into the entrance
    gate.updateWorldMatrix(true, false);
    boulders.forEach((b, i) => {
      const f = o.flanks[i % o.flanks.length];
      b.start.copy(gate.worldToLocal(new THREE.Vector3(f.x, f.y + 1.3, f.z)));
      b.rest.set((rand() - 0.5) * 2.6, b.r * 0.65, 0.3 + rand() * 0.8);
      b.delay = 0.9 + rand() * 0.9;
      b.fall = 0.55 + rand() * 0.3;
      b.apex = 0.8 + rand() * 0.6;
      b.axis.set(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize();
      b.spin = 4 + rand() * 4;
      b.state = 0;
      b.mesh.visible = true;
      b.mesh.position.copy(b.start);
    });
    // a first rumble of dust right away
    emitLocal("brk", browPiece.home, 0.35);
  };

  const update = (dt: number) => {
    if (!collapsing) return;
    t += dt;

    // crystals flicker out, the glow dies
    const glow = clamp01(1 - (t - 0.1) / 0.45) * (0.7 + 0.3 * Math.sin(t * 40));
    crystals.forEach((c) => c.scale.setScalar(Math.max(0.001, glow)));
    crystalMat.emissiveIntensity = 2.0 * Math.max(0, glow);
    light.intensity = LIGHT_BASE * Math.max(0, glow);

    // pieces
    for (const p of pieces) {
      if (t < p.delay) {
        const amp = 0.012 * smooth(0, 0.3, t);
        p.mesh.position.set(p.home.x + Math.sin(t * 61 + p.home.x * 9) * amp, p.home.y, p.home.z + Math.cos(t * 57 + p.home.y * 7) * amp);
        continue;
      }
      const v = t - p.delay;
      if (p.state === 0) {
        p.state = 1;
        emitLocal("brk", p.home, Math.min(0.9, p.size * 0.8));
      }
      if (v < p.fall) {
        const u = v / p.fall;
        const eo = 1 - (1 - u) * (1 - u);
        p.mesh.position.set(
          p.home.x + (p.rest.x - p.home.x) * eo,
          p.home.y + (p.rest.y - p.home.y) * u * u,
          p.home.z + (p.rest.z - p.home.z) * eo
        );
        p.mesh.quaternion.copy(p.startQ).slerp(p.finalQ, u * u * (3 - 2 * u));
      } else {
        if (p.state === 1) {
          p.state = 2;
          tmpV.set(p.rest.x, 0.05, p.rest.z);
          emitLocal("land", tmpV, Math.min(1.0, p.size));
        }
        const b = v - p.fall;
        p.mesh.position.set(p.rest.x, p.rest.y + 0.05 * p.size * Math.abs(Math.sin(b * 11)) * Math.exp(-b * 8), p.rest.z);
        p.mesh.quaternion.copy(p.finalQ);
      }
    }

    // flanking peaks: slide and tilt toward the gate
    flanks.forEach((f) => {
      const start = 0.7;
      const dur = 1.8;
      if (t < start) return;
      if (f.state === 0) {
        f.state = 1;
        emitWorld("brk", f.home.x, f.home.y + 1.0, f.home.z, 0.9);
      }
      const e = smooth(start, start + dur, t);
      f.mesh.position.set(f.home.x + f.slide.x * e, f.home.y + f.slide.y * e, f.home.z + f.slide.z * e);
      tiltQ.setFromAxisAngle(f.tiltAxis, 0.22 * e);
      f.mesh.quaternion.copy(tiltQ);
      if (f.state === 1 && t >= start + dur) {
        f.state = 2;
        emitWorld("land", f.mesh.position.x, 0.05, f.mesh.position.z, 1.0);
      }
    });

    // boulders: arc in, tumble, settle
    for (const b of boulders) {
      if (t < b.delay) continue;
      const v = t - b.delay;
      if (b.state === 0) b.state = 1;
      if (v < b.fall) {
        const u = v / b.fall;
        b.mesh.position.set(
          b.start.x + (b.rest.x - b.start.x) * u,
          b.start.y + (b.rest.y - b.start.y) * u + b.apex * 4 * u * (1 - u),
          b.start.z + (b.rest.z - b.start.z) * u
        );
        b.mesh.quaternion.setFromAxisAngle(b.axis, b.spin * u);
      } else {
        if (b.state === 1) {
          b.state = 2;
          tmpV.set(b.rest.x, 0.05, b.rest.z);
          emitLocal("land", tmpV, 0.55);
        }
        const k = v - b.fall;
        bQ.setFromAxisAngle(b.axis, b.spin + k * 0.5 * Math.exp(-k * 3));
        tmpQ.copy(bQ);
        b.mesh.position.set(b.rest.x, b.rest.y + 0.08 * Math.abs(Math.sin(k * 9)) * Math.exp(-k * 7), b.rest.z);
        b.mesh.quaternion.copy(tmpQ);
      }
    }
  };

  const reset = () => {
    collapsing = false;
    t = 0;
    for (const p of pieces) {
      p.state = 0;
      p.mesh.position.copy(p.home);
      p.mesh.quaternion.identity();
    }
    flanks.forEach((f) => {
      f.state = 0;
      f.mesh.position.copy(f.home);
      f.mesh.quaternion.identity();
    });
    for (const b of boulders) {
      b.state = 0;
      b.mesh.visible = false;
    }
    crystals.forEach((c) => c.scale.setScalar(1));
    crystalMat.emissiveIntensity = 2.0;
    light.intensity = LIGHT_BASE;
  };

  void UP;
  return {
    group: root,
    world: new THREE.Vector3(o.x, 0, o.z),
    get collapsing() {
      return collapsing;
    },
    get collapseTime() {
      return t;
    },
    startCollapse,
    update,
    reset,
    setImpactHandler: (cb: CaveHandler) => {
      handler = cb;
    },
  };
}