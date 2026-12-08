import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { colorizeGeometry, hash3, makeRock } from "./mountains.ts";
import { wind } from "./ambient.ts";

// ---------------------------------------------------------------------------
// Beacon tower: the thing the player defends.
//
//   foundation steps -> tapered octagonal masonry shaft (door + glowing
//   windows) -> corbelled balcony with merlons -> open lantern chamber with
//   the brazier flame and the goal crystal inside -> tiled roof, finial, flag.
//
// Local +Z is the door side; scene.ts rotates the group so the door faces the
// road the enemies arrive on. Origin = ground at the tile centre.
//
// Damage: 14 cracks on the walls. setState(ratio) grows them one after the
// other as lives are lost; the last ones glow like the fire inside is leaking
// out, and the windows go dark when the flame dies.
// ---------------------------------------------------------------------------

const TAU = Math.PI * 2;
const COS8 = Math.cos(Math.PI / 8);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const DECK_TOP = 2.03;
export const CRYSTAL_HOME_Y = 2.5;
export const CRYSTAL_BROKEN_Y = 2.27;
export const FLAME_TOP_Y = 2.64;

// radius of the masonry shaft at height y (corner radius of the octagon)
function shaftR(y: number): number {
  return y <= 1.0 ? lerp(0.52, 0.44, (y - 0.2) / 0.8) : lerp(0.44, 0.34, (y - 1.0) / 0.85);
}
const apothem = (y: number) => shaftR(y) * COS8;

const STONE_LO = new THREE.Color(0x7d808a);
const STONE_HI = new THREE.Color(0xb6bac2);
const MOSS = new THREE.Color(0x56784a);
const TRIM = new THREE.Color(0xc4c7cd);
const ROOF_LO = new THREE.Color(0x7a2f27);
const ROOF_HI = new THREE.Color(0xa6493a);
const WOOD = new THREE.Color(0x5a3b22);
const IRON = new THREE.Color(0x2b2d33);
const DARK = new THREE.Color(0x07080b);

export interface BeaconTower {
  group: THREE.Group;
  crystal: THREE.Mesh;
  light: THREE.PointLight;
  flames: THREE.Mesh[];
  cracks: THREE.Mesh[];
  crystalHomeY: number;
  crystalBrokenY: number;
  topY: number;
  /** lives ratio 0..1 -> cracks, window glow, crack glow, flag. Call every frame. */
  setState: (ratio: number, time: number) => void;
}

export function buildBeaconTower(): BeaconTower {
  const group = new THREE.Group();
  const tmp = new THREE.Color();
  const rand = (() => {
    let s = 4242;
    return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  })();

  const stone = (x: number, y: number, z: number, yMax: number): THREE.Color => {
    tmp.lerpColors(STONE_LO, STONE_HI, clamp01(y / yMax));
    tmp.multiplyScalar(0.92 + hash3(x * 4, y * 4, z * 4) * 0.16);
    const m = clamp01(1 - y / 0.6) * 0.75 + (hash3(x * 2, y * 3, z * 2) > 0.88 ? 0.3 : 0);
    tmp.lerp(MOSS, clamp01(m) * 0.75);
    return tmp;
  };

  const parts: THREE.BufferGeometry[] = [];
  const oct = (rt: number, rb: number, h: number, yc: number, segs = 1, color?: THREE.Color) => {
    const g = new THREE.CylinderGeometry(rt, rb, h, 8, segs);
    g.rotateY(Math.PI / 8); // flat faces at 0, 45, 90 ... degrees (door face = +Z)
    g.translate(0, yc, 0);
    parts.push(
      colorizeGeometry(g, color ? () => color : (x, y, z) => stone(x, y, z, 2.1), 0.07)
    );
  };

  // --- body ---
  oct(0.7, 0.72, 0.1, 0.05);
  oct(0.62, 0.64, 0.1, 0.15);
  oct(0.44, 0.52, 0.8, 0.6, 8); // lower shaft
  oct(0.5, 0.5, 0.06, 1.0, 1, TRIM); // cornice
  oct(0.34, 0.44, 0.85, 1.425, 8); // upper shaft
  oct(0.52, 0.36, 0.13, 1.915, 2, TRIM); // corbels
  oct(0.55, 0.55, 0.05, 2.005, 1, TRIM); // deck

  // merlons around the deck
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * TAU;
    const m = new THREE.BoxGeometry(0.15, 0.17, 0.09);
    m.rotateY(a);
    m.translate(Math.sin(a) * 0.5, DECK_TOP + 0.085, Math.cos(a) * 0.5);
    parts.push(colorizeGeometry(m, (x, y, z) => stone(x, y, z, 2.6), 0.08));
  }

  // brazier pedestal + bowl + rim
  oct(0.24, 0.26, 0.1, DECK_TOP + 0.05);
  const bowl = new THREE.CylinderGeometry(0.21, 0.12, 0.1, 10);
  bowl.translate(0, DECK_TOP + 0.15, 0);
  parts.push(colorizeGeometry(bowl, () => IRON));
  const rim = new THREE.TorusGeometry(0.21, 0.02, 5, 10);
  rim.rotateX(Math.PI / 2);
  rim.translate(0, DECK_TOP + 0.2, 0);
  parts.push(colorizeGeometry(rim, () => IRON));

  // lantern pillars + ring beam
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * TAU + Math.PI / 8;
    const x = Math.sin(a) * 0.37, z = Math.cos(a) * 0.37;
    const p = new THREE.CylinderGeometry(0.03, 0.036, 0.8, 6);
    p.translate(x, 2.43, z);
    parts.push(colorizeGeometry(p, (px, py, pz) => stone(px, py, pz, 3.0), 0.06));
    const base = new THREE.BoxGeometry(0.09, 0.05, 0.09);
    base.rotateY(a);
    base.translate(x, DECK_TOP + 0.025, z);
    parts.push(colorizeGeometry(base, () => TRIM));
  }
  oct(0.42, 0.42, 0.06, 2.84, 1, TRIM);

  // roof, eave, finial
  const roof = new THREE.ConeGeometry(0.6, 0.5, 8, 2);
  roof.rotateY(Math.PI / 8);
  roof.translate(0, 3.12, 0);
  parts.push(colorizeGeometry(roof, (_x, y) => tmp.lerpColors(ROOF_LO, ROOF_HI, clamp01((y - 2.87) / 0.5)), 0.13));
  oct(0.6, 0.62, 0.05, 2.89, 1, ROOF_LO);
  const finial = new THREE.IcosahedronGeometry(0.05, 0);
  finial.translate(0, 3.4, 0);
  parts.push(colorizeGeometry(finial, () => IRON));
  const pole = new THREE.CylinderGeometry(0.012, 0.014, 0.4, 5);
  pole.translate(0, 3.58, 0);
  parts.push(colorizeGeometry(pole, () => IRON));

  // door on the +Z face: frame, lintel + keystone, dark recess, planks, steps
  {
    const a = apothem(0.4);
    const recess = new THREE.BoxGeometry(0.22, 0.36, 0.05);
    recess.translate(0, 0.38, a);
    parts.push(colorizeGeometry(recess, () => DARK));
    const planks = new THREE.BoxGeometry(0.19, 0.33, 0.02);
    planks.translate(0, 0.37, a - 0.012);
    parts.push(colorizeGeometry(planks, () => WOOD, 0.1));
    for (const s of [-1, 1]) {
      const jamb = new THREE.BoxGeometry(0.05, 0.4, 0.075);
      jamb.translate(s * 0.15, 0.4, a + 0.01);
      parts.push(colorizeGeometry(jamb, () => TRIM, 0.06));
    }
    const lintel = new THREE.BoxGeometry(0.36, 0.07, 0.08);
    lintel.translate(0, 0.6, a + 0.01);
    parts.push(colorizeGeometry(lintel, () => TRIM, 0.06));
    const key = new THREE.BoxGeometry(0.07, 0.09, 0.09);
    key.translate(0, 0.65, a + 0.012);
    parts.push(colorizeGeometry(key, () => STONE_HI));
    const step = new THREE.BoxGeometry(0.42, 0.05, 0.17);
    step.translate(0, 0.225, 0.6);
    parts.push(colorizeGeometry(step, (x, y, z) => stone(x, y, z, 2), 0.08));
  }

  // ivy on one side + fallen stones at the foot
  const ivy = new THREE.Color(0x3f7a3c);
  const ivy2 = new THREE.Color(0x2f6a35);
  for (let i = 0; i < 7; i++) {
    const y = 0.28 + rand() * 0.75;
    const a = -Math.PI / 2 + (rand() - 0.5) * 1.1;
    const r = apothem(y) + 0.02;
    const b = new THREE.IcosahedronGeometry(0.05 + rand() * 0.05, 0);
    b.scale(1.2, 1, 0.7);
    b.translate(Math.sin(a) * r, y, Math.cos(a) * r);
    parts.push(colorizeGeometry(b, () => (rand() < 0.5 ? ivy : ivy2), 0.1));
  }
  for (let i = 0; i < 4; i++) {
    const a = rand() * TAU;
    const rk = makeRock(0.35 + rand() * 0.3, rand);
    rk.translate(Math.sin(a) * (0.82 + rand() * 0.12), 0.02, Math.cos(a) * (0.82 + rand() * 0.12));
    parts.push(rk);
  }

  const towerMesh = new THREE.Mesh(
    mergeGeometries(parts, false)!,
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0.02 })
  );
  towerMesh.castShadow = true;
  towerMesh.receiveShadow = true;
  group.add(towerMesh);

  // --- glowing windows (one mesh, animated through its material) ---
  const winBase = new THREE.Color(1.0, 0.6, 0.2);
  const windowMat = new THREE.MeshBasicMaterial({ color: winBase.clone() });
  {
    const wins: THREE.BufferGeometry[] = [];
    const defs: Array<[number, number]> = [[90, 0.85], [-90, 0.85], [45, 1.3], [-45, 1.3], [135, 1.3], [-135, 1.3], [180, 0.95]];
    for (const [deg, y] of defs) {
      const phi = (deg * Math.PI) / 180;
      const g = new THREE.BoxGeometry(0.06, 0.15, 0.03);
      g.rotateY(phi);
      const r = apothem(y) + 0.012;
      g.translate(Math.sin(phi) * r, y, Math.cos(phi) * r);
      wins.push(g);
      const top = new THREE.BoxGeometry(0.075, 0.025, 0.035); // little arch cap
      top.rotateY(phi);
      top.translate(Math.sin(phi) * (r + 0.001), y + 0.085, Math.cos(phi) * (r + 0.001));
      wins.push(top);
    }
    group.add(new THREE.Mesh(mergeGeometries(wins, false)!, windowMat));
  }

  // --- the fire inside the lantern chamber ---
  const flameMat = (color: number, opacity: number) =>
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false });
  const bowlTop = DECK_TOP + 0.2;
  const flameOuter = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.38, 7), flameMat(0xff7b1f, 0.85));
  flameOuter.position.y = bowlTop + 0.19;
  const flameInner = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.25, 6), flameMat(0xffd75e, 0.95));
  flameInner.position.y = bowlTop + 0.125;
  const emberBed = new THREE.Mesh(new THREE.CircleGeometry(0.16, 12), flameMat(0xff7a1f, 0.9));
  emberBed.rotation.x = -Math.PI / 2;
  emberBed.position.y = bowlTop + 0.012;
  group.add(flameOuter, flameInner, emberBed);

  // goal crystal floating in the flame
  const crystal = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.13, 0),
    new THREE.MeshStandardMaterial({
      color: 0xfde047, emissive: 0xf59e0b, emissiveIntensity: 1.4, roughness: 0.25, metalness: 0.1,
    })
  );
  crystal.scale.set(0.85, 1.4, 0.85);
  crystal.position.y = CRYSTAL_HOME_Y;
  crystal.castShadow = false;
  group.add(crystal);

  const light = new THREE.PointLight(0xffa640, 1.8, 5.5, 1.5);
  light.position.set(0, 2.45, 0);
  group.add(light);

  // --- flag in the wind ---
  const flagPivot = new THREE.Group();
  flagPivot.position.set(0, 3.7, 0);
  const flagLen = 0.4;
  const flagGeo = new THREE.PlaneGeometry(flagLen, 0.16, 8, 1);
  flagGeo.translate(flagLen / 2, 0, 0);
  const flag = new THREE.Mesh(flagGeo, new THREE.MeshStandardMaterial({ color: 0xb91c1c, side: THREE.DoubleSide, roughness: 0.8 }));
  flagPivot.add(flag);
  group.add(flagPivot);
  const flagPos = flagGeo.attributes.position as THREE.BufferAttribute;
  const flagBaseX = Float32Array.from({ length: flagPos.count }, (_, i) => flagPos.getX(i));

  // --- cracks ---
  const N = 14;
  type CrackDef = [deg: number, y: number, u: number, len: number, width: number];
  const defs: CrackDef[] = [
    [45, 0.35, 0.0, 0.22, 0.012], [-45, 0.45, -0.05, 0.26, 0.012], [0, 0.75, 0.12, 0.3, 0.013],
    [90, 0.55, 0.0, 0.3, 0.013], [-90, 0.9, 0.06, 0.34, 0.013], [135, 0.5, -0.05, 0.34, 0.013],
    [-135, 0.7, 0.05, 0.38, 0.014], [45, 0.95, 0.08, 0.4, 0.014], [0, 1.15, -0.1, 0.42, 0.014],
    [-45, 1.2, 0.0, 0.5, 0.017], [90, 1.1, -0.08, 0.55, 0.017], [45, 1.4, 0.05, 0.6, 0.018],
    [-90, 0.3, 0.0, 0.9, 0.021], [0, 1.0, 0.1, 0.8, 0.022],
  ];
  const crackDarkMat = new THREE.MeshBasicMaterial({ vertexColors: true });
  const crackGlowMat = new THREE.MeshBasicMaterial({ vertexColors: true });
  const GLOW_FROM = 9;

  const makeCrack = (len: number, width: number, glow: boolean): THREE.BufferGeometry => {
    const outer = new THREE.Color(0.035, 0.04, 0.055);
    const inner = glow ? new THREE.Color(1.7, 0.55, 0.12) : new THREE.Color(0.09, 0.1, 0.13);
    const pieces: THREE.BufferGeometry[] = [];
    const seg = (x0: number, y0: number, x1: number, y1: number, w: number, core: boolean) => {
      const L = Math.hypot(x1 - x0, y1 - y0);
      const ang = Math.atan2(y1 - y0, x1 - x0);
      const b = new THREE.BoxGeometry(w, L * 1.06, core ? 0.016 : 0.012);
      b.rotateZ(ang - Math.PI / 2);
      b.translate((x0 + x1) / 2, (y0 + y1) / 2, core ? 0.003 : 0);
      pieces.push(colorizeGeometry(b, () => (core ? inner : outer)));
    };
    const pts: Array<[number, number]> = [[0, 0]];
    let x = 0, y = 0, a = Math.PI / 2 + (rand() - 0.5) * 0.5;
    const n = 6;
    for (let i = 0; i < n; i++) {
      a = Math.min(Math.PI / 2 + 0.9, Math.max(Math.PI / 2 - 0.9, a + (rand() - 0.5) * 1.1));
      x += Math.cos(a) * (len / n);
      y += Math.sin(a) * (len / n);
      pts.push([x, y]);
    }
    for (let i = 0; i < n; i++) {
      seg(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], width, false);
      seg(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], width * 0.42, true);
    }
    for (const bi of [2, 4]) { // side branches
      const [bx, by] = pts[bi];
      const side = rand() < 0.5 ? -1 : 1;
      const ba = Math.PI / 2 + side * (0.7 + rand() * 0.5);
      const bl = len * 0.28;
      seg(bx, by, bx + Math.cos(ba) * bl, by + Math.sin(ba) * bl, width * 0.7, false);
      seg(bx, by, bx + Math.cos(ba) * bl, by + Math.sin(ba) * bl, width * 0.3, true);
    }
    for (let i = 0; i < 2; i++) { // chipped stone
      const [cx, cy] = pts[1 + Math.floor(rand() * n)];
      const chip = new THREE.BoxGeometry(width * 1.6, width * 1.3, 0.014);
      chip.rotateZ(rand() * 3);
      chip.translate(cx + (rand() - 0.5) * width * 3, cy, 0.001);
      pieces.push(colorizeGeometry(chip, () => outer));
    }
    return mergeGeometries(pieces, false)!;
  };

  const cracks: THREE.Mesh[] = [];
  const basis = new THREE.Matrix4();
  const tilt = 0.11;
  defs.forEach(([deg, y, u, len, width], i) => {
    const phi = (deg * Math.PI) / 180;
    const glow = i >= GLOW_FROM;
    const mesh = new THREE.Mesh(makeCrack(len, width, glow), glow ? crackGlowMat : crackDarkMat);
    const n = new THREE.Vector3(Math.sin(phi), 0, Math.cos(phi));
    const t = new THREE.Vector3(Math.cos(phi), 0, -Math.sin(phi));
    const up = new THREE.Vector3(0, 1, 0);
    const nT = n.clone().multiplyScalar(Math.cos(tilt)).addScaledVector(up, Math.sin(tilt));
    const upT = up.clone().multiplyScalar(Math.cos(tilt)).addScaledVector(n, -Math.sin(tilt));
    basis.makeBasis(t, upT, nT);
    mesh.quaternion.setFromRotationMatrix(basis);
    mesh.position.copy(n).multiplyScalar(apothem(y) + 0.008).addScaledVector(up, y).addScaledVector(t, u);
    mesh.visible = false;
    group.add(mesh);
    cracks.push(mesh);
  });

  const setState = (ratio: number, time: number) => {
    const dmg = 1 - clamp01(ratio);
    for (let i = 0; i < N; i++) {
      const g = clamp01((dmg * N - i) / 1.4); // each crack creeps out over ~1.4 "steps"
      cracks[i].visible = dmg * N > i;
      cracks[i].scale.setScalar(Math.max(0.06, g));
    }
    const lit = ratio > 0;
    const fl = 0.9 + 0.1 * Math.sin(time * 9) + 0.05 * Math.sin(time * 21);
    windowMat.color.copy(winBase).multiplyScalar(lit ? (0.35 + 0.9 * ratio) * fl : 0.02);
    crackGlowMat.color.setScalar(lit ? (0.35 + 0.9 * dmg) * fl : 0.05);

    flagPivot.rotation.y = Math.atan2(-wind.dirZ, wind.dirX);
    const s = wind.strengthAt(group.position.x, group.position.z);
    const amp = 0.02 + 0.04 * s;
    for (let i = 0; i < flagPos.count; i++) {
      const bx = flagBaseX[i];
      flagPos.setZ(i, Math.sin(bx * 12 - time * (7 + 3 * s)) * amp * (bx / flagLen));
    }
    flagPos.needsUpdate = true;
  };

  return {
    group,
    crystal,
    light,
    flames: [flameOuter, flameInner, emberBed],
    cracks,
    crystalHomeY: CRYSTAL_HOME_Y,
    crystalBrokenY: CRYSTAL_BROKEN_Y,
    topY: FLAME_TOP_Y,
    setState,
  };
}