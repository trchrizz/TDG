// Procedural tower silhouettes.
//
// Each tower def has a `meshRecipe` ("cannon", "sniper", "bomber", "frost").
// We build one shared BufferGeometry per recipe from Three.js primitives and
// merge them with mergeGeometries(), so all towers of a type share a single
// InstancedMesh. Two color channels combine at shading time:
//   - per-instance color (setColorAt): the tower def's faction tint,
//   - per-vertex color (baked here): stone/metal/trim detail.
// They multiply in the shader, so every recipe can read as a multi-material
// kitbash (stone base + tinted turret + dark metal bands) in ONE draw call.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const MAT_PI = Math.PI;

// Deterministic per-geometry PRNG for face-level color jitter.
function makeRand(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

// Convert to non-indexed and bake a flat vertex color. With `jitter > 0` each
// triangle gets a slight brightness variation, which reads as hand-crafted
// stonework once the material uses flatShading.
function part(
  g: THREE.BufferGeometry,
  colorHex: number,
  jitter = 0,
  seed = 1234
): THREE.BufferGeometry {
  const gg = g.toNonIndexed();
  const count = gg.attributes.position.count;
  const colors = new Float32Array(count * 3);
  const c = new THREE.Color(colorHex);
  const rand = makeRand(seed);
  for (let f = 0; f < count; f += 3) {
    const k = jitter > 0 ? 1 + (rand() - 0.5) * jitter : 1;
    for (let v = 0; v < 3; v++) {
      colors[(f + v) * 3 + 0] = c.r * k;
      colors[(f + v) * 3 + 1] = c.g * k;
      colors[(f + v) * 3 + 2] = c.b * k;
    }
  }
  gg.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return gg;
}

// Cylinder primitive shorthand: (rTop, rBottom, height, radialSegments).
function cyl(rTop: number, rBottom: number, height: number, seg = 8): THREE.BufferGeometry {
  return new THREE.CylinderGeometry(rTop, rBottom, height, seg);
}

// Barrel/cannon parts: cylinder along +Y rotated so it points along +Z.
// `lift` tilts the muzzle upward (radians) for a siege-mortar look.
function tube(rBack: number, rFront: number, length: number, lift = 0, seg = 8): THREE.BufferGeometry {
  const g = cyl(rFront, rBack, length, seg);
  g.rotateX(MAT_PI / 2 - lift);
  return g;
}

// Small sphere rivet/bollard.
function rivet(r = 0.03): THREE.BufferGeometry {
  return new THREE.SphereGeometry(r, 6, 4);
}

function merge(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  return mergeGeometries(parts, false)!;
}

// --- Shared sub-assemblies -------------------------------------------------

// Two-step stone plinth; returns the two painted parts.
function plinth(rTop: number, _rMid: number, rBot: number, seg: number, seed: number) {
  const step1 = cyl(rTop + 0.08, rBot, 0.09, seg);
  step1.translate(0, 0.045, 0);
  const step2 = cyl(rTop, rTop + 0.06, 0.11, seg);
  step2.translate(0, 0.145, 0);
  return [
    part(step1, 0x8d939e, 0.16, seed),
    part(step2, 0xc3c8d0, 0.12, seed + 7),
  ];
}

export function buildTowerMesh(recipe: string): THREE.BufferGeometry {
  switch (recipe) {
    case "cannon": {
      // Heavy octagonal fortress gun: stone plinth, drum turret with a dark
      // reinforcement band, cap ring, thick barrel with muzzle collar and
      // rivets around the drum. Tint shows through the turret + barrel.
      const parts = plinth(0.40, 0.48, 0.54, 8, 11);

      const band = cyl(0.335, 0.335, 0.05, 8);
      band.translate(0, 0.245, 0);
      parts.push(part(band, 0x3c424e, 0.1, 21));

      const drum = cyl(0.26, 0.32, 0.26, 8);
      drum.translate(0, 0.39, 0);
      parts.push(part(drum, 0xffffff));

      const cap = cyl(0.19, 0.27, 0.09, 8);
      cap.translate(0, 0.555, 0);
      parts.push(part(cap, 0xe4e8ee, 0.08, 31));

      const barrel = tube(0.135, 0.09, 0.62, 0.06);
      barrel.translate(0, 0.42, 0.42);
      parts.push(part(barrel, 0xf2f4f8, 0.06, 41));

      const muzzle = tube(0.115, 0.115, 0.09);
      muzzle.translate(0, 0.439, 0.70);
      parts.push(part(muzzle, 0x3c424e, 0.08, 51));

      const breech = new THREE.SphereGeometry(0.13, 8, 6);
      breech.translate(0, 0.42, 0.10);
      parts.push(part(breech, 0xd7dce4, 0.08, 61));

      // Rivet ring around the drum.
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * MAT_PI * 2 + 0.26;
        const r = rivet(0.028);
        r.translate(Math.cos(a) * 0.30, 0.36, Math.sin(a) * 0.30);
        parts.push(part(r, 0xeef1f6, 0, 71));
      }
      return merge(parts);
    }

    case "sniper": {
      // Elegant hexagonal precision spire: tall tinted column, dark collar,
      // angular head with scope + antenna, very long thin barrel with muzzle
      // brake. Silhouette reads "long range" from any camera angle.
      const parts = plinth(0.26, 0.32, 0.40, 6, 13);

      const column = cyl(0.12, 0.20, 0.40, 6);
      column.translate(0, 0.40, 0);
      parts.push(part(column, 0xffffff));

      const collar = cyl(0.165, 0.165, 0.045, 6);
      collar.translate(0, 0.615, 0);
      parts.push(part(collar, 0x3c424e, 0.1, 23));

      const head = new THREE.BoxGeometry(0.20, 0.15, 0.32);
      head.translate(0, 0.71, 0.02);
      parts.push(part(head, 0xeef1f6, 0.06, 33));

      const barrel = tube(0.045, 0.032, 0.85);
      barrel.translate(0, 0.71, 0.55);
      parts.push(part(barrel, 0xdfe3e9, 0.05, 43));

      const brake = tube(0.062, 0.062, 0.09);
      brake.translate(0, 0.71, 0.93);
      parts.push(part(brake, 0x3c424e, 0.08, 53));

      // Scope with a bright "lens" cap.
      const scope = new THREE.BoxGeometry(0.05, 0.055, 0.17);
      scope.translate(0, 0.815, 0.06);
      parts.push(part(scope, 0x3c424e, 0.05, 63));
      const lens = tube(0.022, 0.022, 0.02);
      lens.translate(0, 0.815, 0.15);
      parts.push(part(lens, 0x9fd8ff, 0, 73));

      // Antenna spike off the back of the head.
      const antenna = new THREE.ConeGeometry(0.016, 0.24, 4);
      antenna.rotateX(-0.35);
      antenna.translate(0, 0.90, -0.11);
      parts.push(part(antenna, 0x4a5160, 0, 83));

      // Buttress fins bracing the column.
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * MAT_PI * 2 + MAT_PI / 6;
        const fin = new THREE.BoxGeometry(0.035, 0.16, 0.10);
        fin.rotateY(-a);
        fin.rotateX(0.35);
        fin.translate(Math.cos(a) * 0.17, 0.27, Math.sin(a) * 0.17);
        parts.push(part(fin, 0xb9bfc9, 0.08, 93));
      }
      return merge(parts);
    }

    case "bomber": {
      // Dwarved siege mortar: wide sandstone base with a low rim wall, ribbed
      // dome, stubby upward-tilted barrel. Reads heavy and explosive.
      const parts = plinth(0.44, 0.47, 0.52, 12, 17);

      const rim = cyl(0.45, 0.47, 0.14, 12);
      rim.translate(0, 0.24, 0);
      parts.push(part(rim, 0xb7a98a, 0.14, 27));

      const dome = new THREE.SphereGeometry(0.29, 12, 8, 0, MAT_PI * 2, 0, MAT_PI / 2);
      dome.translate(0, 0.30, 0);
      parts.push(part(dome, 0xffffff));

      // Iron ribs hugging the dome.
      const rib1 = new THREE.TorusGeometry(0.255, 0.026, 6, 14);
      rib1.rotateX(MAT_PI / 2);
      rib1.translate(0, 0.38, 0);
      parts.push(part(rib1, 0x4a4438, 0.08, 37));
      const rib2 = new THREE.TorusGeometry(0.155, 0.022, 6, 12);
      rib2.rotateX(MAT_PI / 2);
      rib2.translate(0, 0.52, 0);
      parts.push(part(rib2, 0x4a4438, 0.08, 47));

      // Upward-tilted stubby mortar barrel.
      const barrel = tube(0.185, 0.135, 0.44, 0.5, 10);
      barrel.translate(0, 0.44, 0.30);
      parts.push(part(barrel, 0xe9ebef, 0.06, 57));

      const muzzle = tube(0.155, 0.155, 0.08, 0.5, 10);
      muzzle.translate(0, 0.545, 0.51);
      parts.push(part(muzzle, 0x4a4438, 0.08, 67));

      // Rivet ring around the dome base.
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * MAT_PI * 2;
        const r = rivet(0.026);
        r.translate(Math.cos(a) * 0.30, 0.335, Math.sin(a) * 0.30);
        parts.push(part(r, 0xf0eee6, 0, 77));
      }
      return merge(parts);
    }

    case "frost": {
      // Frozen spire: hex twin-tier base ringed with mini pillars, a tall
      // central crystal flanked by two tilted shards, and a tilted halo ring.
      // Vertex colors stay near-white so the iridescent crystal material +
      // instance tint drive the look.
      const parts = plinth(0.26, 0.32, 0.40, 6, 19);

      // Mini pillars around the rim.
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * MAT_PI * 2;
        const p = cyl(0.028, 0.048, 0.17, 4);
        p.translate(Math.cos(a) * 0.33, 0.28, Math.sin(a) * 0.33);
        parts.push(part(p, 0xd9edf8, 0.08, 87 + i));
        const tip = new THREE.OctahedronGeometry(0.045);
        tip.scale(1, 1.6, 1);
        tip.translate(Math.cos(a) * 0.33, 0.40, Math.sin(a) * 0.33);
        parts.push(part(tip, 0xeaf7ff, 0, 101 + i));
      }

      // Central crystal spire.
      const spire = new THREE.OctahedronGeometry(0.23);
      spire.scale(0.9, 1.85, 0.9);
      spire.translate(0, 0.62, 0);
      parts.push(part(spire, 0xffffff));

      // Two flanking shards, tilted outward.
      const shardL = new THREE.OctahedronGeometry(0.10);
      shardL.scale(1, 1.7, 1);
      shardL.rotateZ(0.45);
      shardL.translate(-0.185, 0.42, 0.06);
      parts.push(part(shardL, 0xd6efff, 0, 121));
      const shardR = new THREE.OctahedronGeometry(0.085);
      shardR.scale(1, 1.6, 1);
      shardR.rotateZ(-0.5);
      shardR.translate(0.17, 0.38, -0.08);
      parts.push(part(shardR, 0xd6efff, 0, 131));

      // Tilted halo ring floating around the spire.
      const halo = new THREE.TorusGeometry(0.21, 0.016, 6, 20);
      halo.rotateX(MAT_PI / 2 - 0.35);
      halo.translate(0, 0.66, 0);
      parts.push(part(halo, 0xbfe9ff, 0, 141));

      return merge(parts);
    }

    default: {
      // Fallback: a plain box so an unknown recipe still renders.
      const g = new THREE.BoxGeometry(0.65, 0.65, 0.65);
      g.translate(0, 0.325, 0);
      return part(g, 0xffffff);
    }
  }
}

// --- Upgrade-tier attachments -------------------------------------------
//
// Level is readable at a glance WITHOUT clicking a tower:
//   tier 1 (Lv2) -> GOLD trim: bands, pauldrons, ammo crates, satellite
//                   crystals. Metalness-heavy warm gold vertex colors.
//   tier 2 (Lv3) -> RADIANT platinum: twin side guns, crown spikes, halo
//                   rings. Rendered with an emissive material so Lv3 towers
//                   visibly GLOW. Distinct silhouettes per recipe.
// Attachments live in the same local space as the base mesh and are placed
// with the identical matrix, so they sway/squash with the tower.

const GOLD_HI = 0xffcf5e;
const GOLD_LO = 0xc9922e;
const PLATINUM = 0xe9edf5;
const PLATINUM_DIM = 0xaab2c0;

// Flat ring (torus lying in XZ).
function ring(radius: number, tube: number, seg = 18): THREE.BufferGeometry {
  const g = new THREE.TorusGeometry(radius, tube, 6, seg);
  g.rotateX(MAT_PI / 2);
  return g;
}

// Upright spike.
function spike(r: number, h: number, seg = 4): THREE.BufferGeometry {
  return new THREE.ConeGeometry(r, h, seg);
}

// Ring of n spikes at radius `rad`, height `y`.
function spikeCrown(parts: THREE.BufferGeometry[], n: number, rad: number, y: number, r: number, h: number, color: number) {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * MAT_PI * 2 + 0.3;
    const s = spike(r, h);
    s.translate(Math.cos(a) * rad, y, Math.sin(a) * rad);
    parts.push(part(s, color, 0.06, 300 + i * 13));
  }
}

export function buildTierMesh(recipe: string, tier: number): THREE.BufferGeometry | null {
  if (tier <= 0) return null;
  switch (recipe) {
    case "cannon": {
      const parts: THREE.BufferGeometry[] = [];
      if (tier === 1) {
        // Gold reinforcement band + twin pauldrons + gold muzzle collar.
        const band = ring(0.335, 0.036);
        band.translate(0, 0.44, 0);
        parts.push(part(band, GOLD_HI, 0.08, 211));

        for (const sx of [-1, 1]) {
          const pauldron = new THREE.BoxGeometry(0.09, 0.14, 0.18);
          pauldron.rotateZ(-sx * 0.28);
          pauldron.translate(sx * 0.31, 0.53, -0.02);
          parts.push(part(pauldron, GOLD_LO, 0.1, 221 + sx));
        }

        const collar = tube(0.125, 0.125, 0.05);
        collar.translate(0, 0.436, 0.60);
        parts.push(part(collar, GOLD_HI, 0, 231));
      } else {
        // Twin side autocannons + radiant crown of spikes on the cap.
        for (const sx of [-1, 1]) {
          const gun = tube(0.055, 0.042, 0.44, 0.06, 6);
          gun.translate(sx * 0.17, 0.47, 0.40);
          parts.push(part(gun, PLATINUM, 0.05, 241 + sx));
        }
        spikeCrown(parts, 3, 0.15, 0.65, 0.032, 0.16, PLATINUM);
        const core = spike(0.04, 0.22);
        core.translate(0, 0.70, 0);
        parts.push(part(core, 0xffe9b0, 0, 251));
      }
      return merge(parts);
    }

    case "sniper": {
      const parts: THREE.BufferGeometry[] = [];
      if (tier === 1) {
        // Gold column collar, twin antennae, gold muzzle brake ring.
        const collar = ring(0.185, 0.03, 12);
        collar.translate(0, 0.475, 0);
        parts.push(part(collar, GOLD_HI, 0.08, 261));

        for (const sx of [-1, 1]) {
          const ant = spike(0.013, 0.32);
          ant.rotateZ(-sx * 0.16);
          ant.translate(sx * 0.08, 0.92, -0.10);
          parts.push(part(ant, GOLD_LO, 0, 271 + sx));
        }

        const brake = tube(0.058, 0.058, 0.05);
        brake.translate(0, 0.71, 0.84);
        parts.push(part(brake, GOLD_HI, 0, 281));
      } else {
        // Twin rail-gun barrels flanking the main one + radiant halo + crown.
        for (const sx of [-1, 1]) {
          const rail = tube(0.028, 0.022, 0.52);
          rail.translate(sx * 0.085, 0.755, 0.52);
          parts.push(part(rail, PLATINUM, 0.04, 291 + sx));
        }
        const halo = new THREE.TorusGeometry(0.15, 0.018, 6, 20);
        halo.rotateX(MAT_PI / 2 - 0.35);
        halo.translate(0, 0.96, 0);
        parts.push(part(halo, PLATINUM, 0, 301));

        const crown = spike(0.035, 0.18);
        crown.translate(0, 0.90, 0);
        parts.push(part(crown, 0xffe9b0, 0, 311));
      }
      return merge(parts);
    }

    case "bomber": {
      const parts: THREE.BufferGeometry[] = [];
      if (tier === 1) {
        // Gold rim band + twin ammo crates with gold lids.
        const band = ring(0.465, 0.036, 22);
        band.translate(0, 0.29, 0);
        parts.push(part(band, GOLD_HI, 0.08, 321));

        for (const sx of [-1, 1]) {
          const crate = new THREE.BoxGeometry(0.13, 0.11, 0.18);
          crate.rotateY(sx * 0.3);
          crate.translate(sx * 0.36, 0.295, -0.06);
          parts.push(part(crate, GOLD_LO, 0.1, 331 + sx));
          const lid = new THREE.BoxGeometry(0.145, 0.03, 0.195);
          lid.rotateY(sx * 0.3);
          lid.translate(sx * 0.36, 0.365, -0.06);
          parts.push(part(lid, GOLD_HI, 0, 341 + sx));
        }
      } else {
        // Twin angled bombard mortars + radiant crown over the dome.
        for (const sx of [-1, 1]) {
          const mortar = tube(0.095, 0.075, 0.34, 0.55, 8);
          mortar.translate(sx * 0.16, 0.42, 0.16);
          parts.push(part(mortar, PLATINUM, 0.05, 351 + sx));
        }
        spikeCrown(parts, 4, 0.10, 0.63, 0.028, 0.15, PLATINUM);
        const core = spike(0.036, 0.2);
        core.translate(0, 0.68, 0);
        parts.push(part(core, 0xffe9b0, 0, 361));
      }
      return merge(parts);
    }

    case "frost": {
      const parts: THREE.BufferGeometry[] = [];
      if (tier === 1) {
        // Three gold satellite crystals orbiting the spire.
        for (let i = 0; i < 3; i++) {
          const a = (i / 3) * MAT_PI * 2 + 0.5;
          const c = new THREE.OctahedronGeometry(0.055);
          c.scale(1, 1.7, 1);
          c.translate(Math.cos(a) * 0.30, 0.80, Math.sin(a) * 0.30);
          parts.push(part(c, GOLD_HI, 0, 371 + i));
        }
        const band = ring(0.29, 0.026, 14);
        band.translate(0, 0.235, 0);
        parts.push(part(band, GOLD_LO, 0.08, 381));
      } else {
        // Radiant crown crystal + tilted second halo + gold base band.
        const crown = new THREE.OctahedronGeometry(0.09);
        crown.scale(1, 1.9, 1);
        crown.translate(0, 1.18, 0);
        parts.push(part(crown, 0xffe9b0, 0, 391));

        const halo = new THREE.TorusGeometry(0.13, 0.016, 6, 18);
        halo.rotateX(MAT_PI / 2 + 0.4);
        halo.translate(0, 1.10, 0);
        parts.push(part(halo, PLATINUM, 0, 401));

        const band = ring(0.29, 0.028, 14);
        band.translate(0, 0.235, 0);
        parts.push(part(band, PLATINUM_DIM, 0.08, 411));
      }
      return merge(parts);
    }

    default:
      return null;
  }
}

// Where each recipe's muzzle/core glow orb sits in tower-local space.
export const TOWER_GLOW_ANCHORS: Record<string, [number, number, number]> = {
  cannon: [0, 0.44, 0.78],
  sniper: [0, 0.71, 1.02],
  bomber: [0, 0.58, 0.58],
  frost: [0, 1.10, 0],
};