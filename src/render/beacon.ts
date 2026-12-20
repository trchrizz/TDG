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
const STONE_MID = new THREE.Color(0x8a8e98);

// ---- collapse: the tower is built from stacked chunks (stump + 7 pieces) so it can fall apart ----
// Chunk boundaries (tower-local y). 0 = foundation + lower shaft (stays standing as a stump),
// 1..4 = shaft rings, 5 = balcony with merlons, 6 = lantern chamber, 7 = roof + flag.
const CHUNK_Y = [0.6, 1.0, 1.28, 1.57, 1.85, 2.17, 2.86];
const CHUNKS = CHUNK_Y.length + 1;
const chunkOfY = (y: number) => {
  let c = 0;
  for (const t of CHUNK_Y) if (y >= t) c++;
  return c;
};

export type CollapseEvent = "brk" | "land" | "crystal";
export type CollapseHandler = (kind: CollapseEvent, x: number, y: number, z: number, strength: number) => void;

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
  /** true from startCollapse() until resetCollapse() */
  readonly collapsing: boolean;
  /** seconds since the collapse began */
  readonly collapseTime: number;
  /** Defeat: the tower shakes, breaks apart from the roof down and leaves a rubble pile. */
  startCollapse: () => void;
  /** Call every frame (dt in seconds); does nothing unless collapsing. */
  updateCollapse: (dt: number) => void;
  /** Restart: tower stands again, rubble gone. */
  resetCollapse: () => void;
  /** Receives world-space events: a chunk breaking loose, landing, and the crystal shattering. */
  setImpactHandler: (cb: CollapseHandler) => void;
  /** Victory celebration 0..1: a pillar of golden light rises from the flame into the sky. */
  setCelebrate: (v: number, time: number) => void;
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

  const buckets: THREE.BufferGeometry[][] = Array.from({ length: CHUNKS }, () => []);
  // `chunk` forces a piece into a chunk (door pieces stay with the stump); otherwise by height
  const put = (g: THREE.BufferGeometry, chunk?: number) => {
    let c = chunk;
    if (c === undefined) {
      g.computeBoundingBox();
      c = chunkOfY((g.boundingBox!.min.y + g.boundingBox!.max.y) / 2);
    }
    buckets[c].push(g);
  };
  const oct = (rt: number, rb: number, h: number, yc: number, segs = 1, color?: THREE.Color) => {
    const g = new THREE.CylinderGeometry(rt, rb, h, 8, segs);
    g.rotateY(Math.PI / 8); // flat faces at 0, 45, 90 ... degrees (door face = +Z)
    g.translate(0, yc, 0);
    put(colorizeGeometry(g, color ? () => color : (x, y, z) => stone(x, y, z, 2.1), 0.07));
  };

  // --- body ---
  oct(0.7, 0.72, 0.1, 0.05);
  oct(0.62, 0.64, 0.1, 0.15);
  // shaft in rings so the tower can break apart ring by ring (radii match shaftR())
  oct(0.48, 0.52, 0.4, 0.4, 4); // lower shaft A: the stump that stays
  oct(0.44, 0.48, 0.4, 0.8, 4); // lower shaft B
  oct(0.5, 0.5, 0.06, 1.0, 1, TRIM); // cornice
  oct(0.4067, 0.44, 0.283, 1.1415, 3); // upper shaft 1
  oct(0.373, 0.4067, 0.283, 1.4245, 3); // upper shaft 2
  oct(0.34, 0.373, 0.283, 1.7075, 3); // upper shaft 3
  oct(0.52, 0.36, 0.13, 1.915, 2, TRIM); // corbels
  oct(0.55, 0.55, 0.05, 2.005, 1, TRIM); // deck

  // merlons around the deck
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * TAU;
    const m = new THREE.BoxGeometry(0.15, 0.17, 0.09);
    m.rotateY(a);
    m.translate(Math.sin(a) * 0.5, DECK_TOP + 0.085, Math.cos(a) * 0.5);
    put(colorizeGeometry(m, (x, y, z) => stone(x, y, z, 2.6), 0.08));
  }

  // brazier pedestal + bowl + rim
  oct(0.24, 0.26, 0.1, DECK_TOP + 0.05);
  const bowl = new THREE.CylinderGeometry(0.21, 0.12, 0.1, 10);
  bowl.translate(0, DECK_TOP + 0.15, 0);
  put(colorizeGeometry(bowl, () => IRON));
  const rim = new THREE.TorusGeometry(0.21, 0.02, 5, 10);
  rim.rotateX(Math.PI / 2);
  rim.translate(0, DECK_TOP + 0.2, 0);
  put(colorizeGeometry(rim, () => IRON));

  // lantern pillars + ring beam
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * TAU + Math.PI / 8;
    const x = Math.sin(a) * 0.37, z = Math.cos(a) * 0.37;
    const p = new THREE.CylinderGeometry(0.03, 0.036, 0.8, 6);
    p.translate(x, 2.43, z);
    put(colorizeGeometry(p, (px, py, pz) => stone(px, py, pz, 3.0), 0.06));
    const base = new THREE.BoxGeometry(0.09, 0.05, 0.09);
    base.rotateY(a);
    base.translate(x, DECK_TOP + 0.025, z);
    put(colorizeGeometry(base, () => TRIM), 6);
  }
  oct(0.42, 0.42, 0.06, 2.84, 1, TRIM);

  // roof, eave, finial
  const roof = new THREE.ConeGeometry(0.6, 0.5, 8, 2);
  roof.rotateY(Math.PI / 8);
  roof.translate(0, 3.12, 0);
  put(colorizeGeometry(roof, (_x, y) => tmp.lerpColors(ROOF_LO, ROOF_HI, clamp01((y - 2.87) / 0.5)), 0.13));
  oct(0.6, 0.62, 0.05, 2.89, 1, ROOF_LO);
  const finial = new THREE.IcosahedronGeometry(0.05, 0);
  finial.translate(0, 3.4, 0);
  put(colorizeGeometry(finial, () => IRON));
  const pole = new THREE.CylinderGeometry(0.012, 0.014, 0.4, 5);
  pole.translate(0, 3.58, 0);
  put(colorizeGeometry(pole, () => IRON));

  // door on the +Z face: frame, lintel + keystone, dark recess, planks, steps
  {
    const a = apothem(0.4);
    const recess = new THREE.BoxGeometry(0.22, 0.36, 0.05);
    recess.translate(0, 0.38, a);
    put(colorizeGeometry(recess, () => DARK), 0);
    const planks = new THREE.BoxGeometry(0.19, 0.33, 0.02);
    planks.translate(0, 0.37, a - 0.012);
    put(colorizeGeometry(planks, () => WOOD, 0.1), 0);
    for (const s of [-1, 1]) {
      const jamb = new THREE.BoxGeometry(0.05, 0.4, 0.075);
      jamb.translate(s * 0.15, 0.4, a + 0.01);
      put(colorizeGeometry(jamb, () => TRIM, 0.06), 0);
    }
    const lintel = new THREE.BoxGeometry(0.36, 0.07, 0.08);
    lintel.translate(0, 0.6, a + 0.01);
    put(colorizeGeometry(lintel, () => TRIM, 0.06), 0);
    const key = new THREE.BoxGeometry(0.07, 0.09, 0.09);
    key.translate(0, 0.65, a + 0.012);
    put(colorizeGeometry(key, () => STONE_HI), 0);
    const step = new THREE.BoxGeometry(0.42, 0.05, 0.17);
    step.translate(0, 0.225, 0.6);
    put(colorizeGeometry(step, (x, y, z) => stone(x, y, z, 2), 0.08), 0);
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
    put(colorizeGeometry(b, () => (rand() < 0.5 ? ivy : ivy2), 0.1));
  }
  for (let i = 0; i < 4; i++) {
    const a = rand() * TAU;
    const rk = makeRock(0.35 + rand() * 0.3, rand);
    rk.translate(Math.sin(a) * (0.82 + rand() * 0.12), 0.02, Math.cos(a) * (0.82 + rand() * 0.12));
    put(rk, 0);
  }

  // --- stone chunks: each a merged mesh inside its own pivot group, so pieces can fall independently ---
  const stoneMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0.02 });
  interface Chunk {
    i: number;
    group: THREE.Group;
    home: THREE.Vector3; // pivot at rest (tower-local)
    radius: number; // horizontal half-extent
    delay: number; // collapse: when it lets go (s)
    fall: number; // collapse: fall duration (s)
    dir: THREE.Vector3;
    restPos: THREE.Vector3;
    startQ: THREE.Quaternion;
    finalQ: THREE.Quaternion;
    state: 0 | 1 | 2; // 0 = standing, 1 = falling, 2 = landed
  }
  const chunks: Chunk[] = [];
  for (let i = 0; i < CHUNKS; i++) {
    const geo = mergeGeometries(buckets[i], false)!;
    geo.computeBoundingBox();
    const bb = geo.boundingBox!;
    const c = bb.getCenter(new THREE.Vector3());
    geo.translate(-c.x, -c.y, -c.z);
    const mesh = new THREE.Mesh(geo, stoneMat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    const g = new THREE.Group();
    g.position.copy(c);
    g.add(mesh);
    group.add(g);
    chunks.push({
      i, group: g, home: c.clone(), radius: Math.max(bb.max.x - bb.min.x, bb.max.z - bb.min.z) / 2,
      delay: 0, fall: 1, dir: new THREE.Vector3(), restPos: new THREE.Vector3(),
      startQ: new THREE.Quaternion(), finalQ: new THREE.Quaternion(), state: 0,
    });
  }

  // --- glowing windows (one mesh, animated through its material) ---
  const winBase = new THREE.Color(1.0, 0.6, 0.2);
  const windowMat = new THREE.MeshBasicMaterial({ color: winBase.clone() });
  {
    const winB: THREE.BufferGeometry[][] = Array.from({ length: CHUNKS }, () => []);
    const defs: Array<[number, number]> = [[90, 0.85], [-90, 0.85], [45, 1.3], [-45, 1.3], [135, 1.3], [-135, 1.3], [180, 0.95]];
    for (const [deg, y] of defs) {
      const phi = (deg * Math.PI) / 180;
      const g = new THREE.BoxGeometry(0.06, 0.15, 0.03);
      g.rotateY(phi);
      const r = apothem(y) + 0.012;
      g.translate(Math.sin(phi) * r, y, Math.cos(phi) * r);
      const ci = chunkOfY(y);
      winB[ci].push(g);
      const top = new THREE.BoxGeometry(0.075, 0.025, 0.035); // little arch cap
      top.rotateY(phi);
      top.translate(Math.sin(phi) * (r + 0.001), y + 0.085, Math.cos(phi) * (r + 0.001));
      winB[ci].push(top);
    }
    for (let i = 0; i < CHUNKS; i++) {
      if (!winB[i].length) continue;
      const wg = mergeGeometries(winB[i], false)!;
      wg.translate(-chunks[i].home.x, -chunks[i].home.y, -chunks[i].home.z);
      chunks[i].group.add(new THREE.Mesh(wg, windowMat)); // falls with its chunk
    }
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

  // --- victory: a pillar of light from the flame into the sky (additive, vertex-color fade) ---
  const lightColumn = (rt: number, rb: number, h: number, tint: THREE.Color) => {
    const g = new THREE.CylinderGeometry(rt, rb, h, 14, 8, true);
    const p = g.attributes.position;
    const col = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      const t = clamp01((p.getY(i) + h / 2) / h); // 0 at the base, 1 at the top
      const k = Math.pow(1 - t, 1.4); // additive: fading to black = fading out
      col[i * 3] = tint.r * k;
      col[i * 3 + 1] = tint.g * k;
      col[i * 3 + 2] = tint.b * k;
    }
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return g;
  };
  const columnMat = () =>
    new THREE.MeshBasicMaterial({
      vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
      side: THREE.DoubleSide, fog: false,
    });
  const pillarOuterMat = columnMat();
  const pillarInnerMat = columnMat();
  const pillarOuter = new THREE.Mesh(lightColumn(0.1, 0.3, 16, new THREE.Color(1.0, 0.8, 0.45)), pillarOuterMat);
  const pillarInner = new THREE.Mesh(lightColumn(0.04, 0.12, 16, new THREE.Color(1.0, 0.95, 0.85)), pillarInnerMat);
  pillarOuter.position.y = pillarInner.position.y = FLAME_TOP_Y + 8;
  pillarOuter.visible = pillarInner.visible = false;
  group.add(pillarOuter, pillarInner);

  // --- flag in the wind ---
  const flagPivot = new THREE.Group();
  flagPivot.position.set(0, 3.7, 0);
  const flagLen = 0.4;
  const flagGeo = new THREE.PlaneGeometry(flagLen, 0.16, 8, 1);
  flagGeo.translate(flagLen / 2, 0, 0);
  const flag = new THREE.Mesh(flagGeo, new THREE.MeshStandardMaterial({ color: 0xb91c1c, side: THREE.DoubleSide, roughness: 0.8 }));
  flagPivot.add(flag);
  flagPivot.position.sub(chunks[7].home);
  chunks[7].group.add(flagPivot);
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
    const ck = chunks[chunkOfY(mesh.position.y)];
    mesh.position.sub(ck.home);
    ck.group.add(mesh);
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

  // =============================== COLLAPSE ===============================
  // Authored (not simulated) so it is deterministic and robust: from the roof down every chunk first
  // creaks outward, then lets go: it slides clear of the tower, falls with gravity-like easing,
  // tips onto its side, bounces once and stays as rubble. The stump (chunk 0) remains standing.
  const UP = new THREE.Vector3(0, 1, 0);
  const tmpV = new THREE.Vector3();
  const axisV = new THREE.Vector3();
  const tipQ = new THREE.Quaternion();
  const twistQ = new THREE.Quaternion();
  const smooth = (a: number, b: number, x: number) => {
    const t = clamp01((x - a) / (b - a));
    return t * t * (3 - 2 * t);
  };
  let collapsing = false;
  let collapseT = 0;
  let crystalGoneAt = -1;
  let handler: CollapseHandler | null = null;

  // jagged broken crown on the stump (appears when the tower breaks)
  const stumpCrown = new THREE.Group();
  stumpCrown.visible = false;
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * TAU + rand() * 0.4;
    const r = 0.24 + rand() * 0.2;
    const h = 0.1 + rand() * 0.18;
    const spike = new THREE.ConeGeometry(0.045 + rand() * 0.035, h, 4);
    spike.rotateY(rand() * TAU);
    spike.translate(Math.sin(a) * r, 0.58 - chunks[0].home.y + h / 2, Math.cos(a) * r);
    const m = new THREE.Mesh(colorizeGeometry(spike, (x, y, z) => stone(x, y + chunks[0].home.y, z, 1.2), 0.1), stoneMat);
    m.castShadow = true;
    stumpCrown.add(m);
  }
  chunks[0].group.add(stumpCrown);

  // flying stone chips (ballistic, one bounce, then they lie there)
  interface Shard { mesh: THREE.Mesh; vel: THREE.Vector3; spin: THREE.Vector3; live: boolean; rest: boolean; r: number }
  const shardGeo = colorizeGeometry(new THREE.IcosahedronGeometry(1, 0), () => STONE_MID, 0.12);
  const shards: Shard[] = Array.from({ length: 28 }, () => {
    const mesh = new THREE.Mesh(shardGeo, stoneMat);
    mesh.visible = false;
    mesh.castShadow = true;
    group.add(mesh);
    return { mesh, vel: new THREE.Vector3(), spin: new THREE.Vector3(), live: false, rest: false, r: 0.05 };
  });
  let shardCursor = 0;
  const launch = (p: THREE.Vector3, n: number, speed: number) => {
    for (let i = 0; i < n; i++) {
      const sh = shards[shardCursor++ % shards.length];
      const a = Math.random() * TAU;
      const sp = speed * (0.5 + Math.random() * 0.7);
      sh.r = 0.04 + Math.random() * 0.06;
      sh.mesh.scale.setScalar(sh.r);
      sh.mesh.position.set(p.x + (Math.random() - 0.5) * 0.2, Math.max(0.1, p.y + (Math.random() - 0.5) * 0.2), p.z + (Math.random() - 0.5) * 0.2);
      sh.mesh.rotation.set(Math.random() * TAU, Math.random() * TAU, Math.random() * TAU);
      sh.vel.set(Math.cos(a) * sp, 1.5 + Math.random() * 2.5, Math.sin(a) * sp);
      sh.spin.set((Math.random() - 0.5) * 16, (Math.random() - 0.5) * 16, (Math.random() - 0.5) * 16);
      sh.live = true;
      sh.rest = false;
      sh.mesh.visible = true;
    }
  };

  // what is left of the crystal after it hits the ground
  const crystalShardMat = new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xf59e0b, emissiveIntensity: 1.4, roughness: 0.25 });
  const crystalShards: THREE.Mesh[] = Array.from({ length: 6 }, () => {
    const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.05 + Math.random() * 0.04), crystalShardMat);
    m.visible = false;
    group.add(m);
    return m;
  });

  const emit = (kind: CollapseEvent, local: THREE.Vector3, strength: number) => {
    if (!handler) return;
    group.updateWorldMatrix(true, false);
    tmpV.copy(local);
    group.localToWorld(tmpV);
    handler(kind, tmpV.x, tmpV.y, tmpV.z, strength);
  };

  const startCollapse = () => {
    if (collapsing) return;
    collapsing = true;
    collapseT = 0;
    crystalGoneAt = -1;
    const order = [7, 6, 5, 4, 3, 2, 1]; // roof first, lowest ring last
    const delays = [0.6, 0.8, 1.0, 1.2, 1.45, 1.7, 1.95];
    const a0 = Math.random() * TAU;
    order.forEach((ci, k) => {
      const ck = chunks[ci];
      const a = a0 + k * 2.4;
      ck.dir.set(Math.sin(a), 0, Math.cos(a));
      const dist = 0.72 + 0.15 * k;
      const restY = ck.radius * (ci === 7 ? 0.55 : 0.92);
      ck.restPos.set(ck.dir.x * dist, restY, ck.dir.z * dist);
      axisV.set(ck.dir.z, 0, -ck.dir.x); // rotating +Y about this axis tips it toward `dir`
      tipQ.setFromAxisAngle(axisV, (ci === 7 ? 1.9 : 1.5) + (Math.random() - 0.5) * 0.4);
      twistQ.setFromAxisAngle(UP, Math.random() * TAU);
      ck.finalQ.copy(tipQ).multiply(twistQ);
      ck.startQ.setFromAxisAngle(axisV, 0.07); // creaks outward before letting go
      ck.delay = delays[k];
      ck.fall = Math.max(0.45, Math.sqrt((2 * Math.max(0.1, ck.home.y - restY)) / 9));
      ck.state = 0;
    });
    stumpCrown.visible = true;
    chunks[6].group.attach(crystal); // the crystal rides down with the lantern
  };

  const updateCollapse = (dt: number) => {
    if (!collapsing) return;
    collapseT += dt;
    const t = collapseT;

    // last flare of the fire leaking out of the cracks + a warm flash as the beacon dies
    crackGlowMat.color.setScalar(0.05 + 2.6 * (1 - smooth(0, 1.1, t)));
    light.intensity = Math.max(light.intensity, 3.4 * (1 - smooth(0, 0.6, t)));

    for (const ck of chunks) {
      if (ck.i === 0) continue;
      if (t < ck.delay) {
        // shudder, and lean a little further outward right before letting go
        const amp = 0.014 * smooth(0, 0.5, t);
        ck.group.position.set(ck.home.x + Math.sin(t * 47 + ck.i * 3) * amp, ck.home.y, ck.home.z + Math.cos(t * 53 + ck.i * 5) * amp);
        ck.group.quaternion.identity().slerp(ck.startQ, smooth(ck.delay - 0.45, ck.delay, t));
        continue;
      }
      const v = t - ck.delay;
      const strength = Math.min(1.2, Math.max(0.6, ck.radius * 1.7));
      if (ck.state === 0) {
        ck.state = 1;
        emit("brk", ck.home, strength);
        launch(ck.home, 4, 2.2);
      }
      if (v < ck.fall) {
        const u = v / ck.fall;
        const eo = 1 - (1 - u) * (1 - u); // slides clear of the tower first...
        const ei = u * u; // ...then drops
        ck.group.position.set(
          ck.home.x + (ck.restPos.x - ck.home.x) * eo,
          ck.home.y + (ck.restPos.y - ck.home.y) * ei,
          ck.home.z + (ck.restPos.z - ck.home.z) * eo
        );
        ck.group.quaternion.copy(ck.startQ).slerp(ck.finalQ, u * u * (3 - 2 * u));
      } else {
        if (ck.state === 1) {
          ck.state = 2;
          tmpV.set(ck.restPos.x, 0.05, ck.restPos.z);
          emit("land", tmpV, strength);
          launch(ck.restPos, 3, 3);
          if (ck.i === 6 && crystalGoneAt < 0) {
            crystalGoneAt = t;
            crystal.visible = false;
            crystalShards.forEach((m, i) => {
              const a = (i / crystalShards.length) * TAU;
              m.position.set(ck.restPos.x + Math.cos(a) * 0.22, 0.05, ck.restPos.z + Math.sin(a) * 0.22);
              m.rotation.set(Math.random() * TAU, Math.random() * TAU, Math.random() * TAU);
              m.visible = true;
            });
            emit("crystal", ck.restPos, 1);
          }
        }
        const b = v - ck.fall;
        ck.group.position.set(ck.restPos.x, ck.restPos.y + 0.1 * ck.radius * Math.abs(Math.sin(b * 10)) * Math.exp(-b * 8), ck.restPos.z);
        ck.group.quaternion.copy(ck.finalQ);
      }
    }

    if (crystalGoneAt >= 0) crystalShardMat.emissiveIntensity = 1.4 * Math.exp(-(t - crystalGoneAt) * 0.5);

    for (const sh of shards) {
      if (!sh.live || sh.rest) continue;
      sh.vel.y -= 9.8 * dt;
      sh.mesh.position.addScaledVector(sh.vel, dt);
      sh.mesh.rotation.x += sh.spin.x * dt;
      sh.mesh.rotation.y += sh.spin.y * dt;
      sh.mesh.rotation.z += sh.spin.z * dt;
      if (sh.mesh.position.y < sh.r * 0.7) {
        sh.mesh.position.y = sh.r * 0.7;
        if (sh.vel.y < -0.8) {
          sh.vel.y *= -0.3;
          sh.vel.x *= 0.55;
          sh.vel.z *= 0.55;
          sh.spin.multiplyScalar(0.6);
        } else {
          sh.rest = true;
          sh.vel.set(0, 0, 0);
        }
      }
    }
  };

  const resetCollapse = () => {
    collapsing = false;
    collapseT = 0;
    crystalGoneAt = -1;
    for (const ck of chunks) {
      ck.state = 0;
      ck.group.position.copy(ck.home);
      ck.group.quaternion.identity();
    }
    stumpCrown.visible = false;
    for (const sh of shards) {
      sh.live = false;
      sh.rest = false;
      sh.mesh.visible = false;
    }
    for (const m of crystalShards) m.visible = false;
    group.attach(crystal);
    crystal.position.set(0, CRYSTAL_HOME_Y, 0);
    crystal.rotation.set(0, 0, 0);
    crystal.visible = true;
  };

  const setCelebrate = (v: number, time: number) => {
    const on = v > 0.01;
    pillarOuter.visible = pillarInner.visible = on && !collapsing;
    if (!on) return;
    const pulse = 0.85 + 0.15 * Math.sin(time * 9);
    pillarOuterMat.color.setScalar(v * pulse);
    pillarInnerMat.color.setScalar(v * (0.9 + 0.1 * Math.sin(time * 13)));
    const w = 1 + 0.12 * Math.sin(time * 5);
    pillarOuter.scale.set(w, 1, w);
    pillarInner.scale.set(w, 1, w);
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
    get collapsing() {
      return collapsing;
    },
    get collapseTime() {
      return collapseT;
    },
    startCollapse,
    updateCollapse,
    resetCollapse,
    setImpactHandler: (cb: CollapseHandler) => {
      handler = cb;
    },
    setCelebrate,
  };
}