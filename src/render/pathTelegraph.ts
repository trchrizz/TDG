// Pre-wave path telegraphing: animated glowing chevrons (> > >) on the road
// tiles that flow from the spawn cave toward the beacon during the build phase,
// then fade out once a wave starts so combat stays uncluttered.
//
// Implementation: per-instance attributes (aPathStep, aPathDir) derived from
// map.waypoints are attached to the path InstancedMesh's BoxGeometry, and a
// MeshStandardMaterial.onBeforeCompile hook injects the GLSL. That keeps all
// existing PBR lighting, bump maps, shadows, fog, and tone mapping intact,
// and feeding totalEmissiveRadiance means the chevrons bloom automatically.
//
// IMPORTANT: InstancedMesh reads InstancedBufferAttributes by gl_InstanceID
// (0 .. pathCoords.length - 1), NOT by grid index. The attribute arrays below
// are therefore written in exact pathCoords order (1:1 with instance IDs),
// with waypoint-derived direction data looked up per cell.
import * as THREE from "three";
import { mapRoutes, type MapDef } from "../data/types.ts";

export interface PathTelegraph {
  attach: (geo: THREE.BufferGeometry) => void;
  patchMaterial: (mat: THREE.MeshStandardMaterial) => void;
  setActive: (active: boolean) => void;
  update: (time: number, dt?: number) => void;
}

export function createPathTelegraph(
  map: MapDef,
  w: number,
  h: number,
  pathCoords: ReadonlyArray<readonly [number, number]>
): PathTelegraph {
  // 1. Walk all three routes (short, mid, long) to record distance step &
  //    forward direction per grid cell. Shared trunk/merge tiles keep the
  //    first route's step/direction, but remember every route crossing them so
  //    their chevrons can alternate between those route colors.
  const routes = mapRoutes(map);
  const cellData = new Map<number, { step: number; dx: number; dz: number }>();
  const cellRoutes = new Map<number, number>(); // bit 0 short, 1 mid, 2 long
  const mark = (idx: number, bit: number) =>
    cellRoutes.set(idx, (cellRoutes.get(idx) ?? 0) | bit);

  for (const [routeIndex, wps] of [routes.short, routes.mid, routes.long].entries()) {
    const bit = 1 << routeIndex;
    let step = 0;
    for (let i = 0; i < wps.length - 1; i++) {
      const a = wps[i];
      const b = wps[i + 1];
      let c = a % w;
      let r = Math.floor(a / w);
      const tc = b % w;
      const tr = Math.floor(b / w);
      const dc = Math.sign(tc - c);
      const dr = Math.sign(tr - r);
      const len = Math.hypot(dc, dr) || 1;
      const ndx = dc / len;
      const ndz = dr / len;

      while (c !== tc || r !== tr) {
        mark(r * w + c, bit);
        if (!cellData.has(r * w + c)) cellData.set(r * w + c, { step, dx: ndx, dz: ndz });
        c += dc;
        r += dr;
        step++;
      }

      // Record the final waypoint cell too, so the last tile gets a direction.
      if (i === wps.length - 2) mark(tr * w + tc, bit);
      if (i === wps.length - 2 && !cellData.has(tr * w + tc)) {
        cellData.set(tr * w + tc, { step, dx: ndx, dz: ndz });
      }
    }
  }

  // Propagate direction to any adjacent road tiles (e.g. wide roads) so no
  // tile defaults to (0, 0) — normalize(vec2(0,0)) would force a fixed +X dir.
  const queue = Array.from(cellData.keys());
  for (let qi = 0; qi < queue.length; qi++) {
    const idx = queue[qi];
    const info = cellData.get(idx)!;
    const c = idx % w;
    const r = Math.floor(idx / w);
    for (const [dc, dr] of [[-1, 0], [1, 0], [0, -1], [0, 1]] as const) {
      const nc = c + dc;
      const nr = r + dr;
      if (nc < 0 || nr < 0 || nc >= w || nr >= h) continue;
      const nIdx = nr * w + nc;
      if (map.tiles[nIdx] === 1 && !cellData.has(nIdx)) {
        cellData.set(nIdx, { ...info });
        cellRoutes.set(nIdx, cellRoutes.get(idx) ?? 0);
        queue.push(nIdx);
      }
    }
  }

  // 2. Write attributes in exact pathCoords order (matches gl_InstanceID 1:1).
  const count = Math.max(1, pathCoords.length);
  const pathSteps = new Float32Array(count);
  const pathDirs = new Float32Array(count * 2);
  const pathRoutes = new Float32Array(count * 3);

  for (let i = 0; i < pathCoords.length; i++) {
    const [x, z] = pathCoords[i];
    const col = Math.floor(x);
    const row = Math.floor(z);
    const info = cellData.get(row * w + col);
    const mask = cellRoutes.get(row * w + col) ?? 0;
    for (let k = 0; k < 3; k++) pathRoutes[i * 3 + k] = (mask >> k) & 1;
    pathSteps[i] = info ? info.step : 0;
    pathDirs[i * 2 + 0] = info ? info.dx : 0;
    pathDirs[i * 2 + 1] = info ? info.dz : 1;
  }

  const uniforms = {
    uTime: { value: 0 },
    uTelegraph: { value: 1 }, // a fresh scene starts in the build phase
  };
  let target = 1;

  return {
    attach(geo: THREE.BufferGeometry) {
      geo.setAttribute("aPathStep", new THREE.InstancedBufferAttribute(pathSteps, 1));
      geo.setAttribute("aPathDir", new THREE.InstancedBufferAttribute(pathDirs, 2));
      geo.setAttribute("aPathRoutes", new THREE.InstancedBufferAttribute(pathRoutes, 3));
    },

    patchMaterial(mat: THREE.MeshStandardMaterial) {
      mat.onBeforeCompile = (shader) => {
        shader.uniforms.uTime = uniforms.uTime;
        shader.uniforms.uTelegraph = uniforms.uTelegraph;

        shader.vertexShader = shader.vertexShader
          .replace(
            "#include <common>",
            `#include <common>
            attribute float aPathStep;
            attribute vec2 aPathDir;
            attribute vec3 aPathRoutes;
            varying vec3 vPathRoutes;
            varying float vPathStep;
            varying vec2 vPathDir;
            varying vec2 vTileUV;
            varying float vTopMask;`
          )
          .replace(
            "#include <begin_vertex>",
            `#include <begin_vertex>
            vPathStep = aPathStep;
            vPathDir = aPathDir;
            vPathRoutes = aPathRoutes;
            vTileUV = position.xz / 0.97;
            vTopMask = step(0.5, normal.y);`
          );

        shader.fragmentShader = shader.fragmentShader
          .replace(
            "#include <common>",
            `#include <common>
            uniform float uTime;
            uniform float uTelegraph;
            varying float vPathStep;
            varying vec2 vPathDir;
            varying vec3 vPathRoutes;
            varying vec2 vTileUV;
            varying float vTopMask;`
          )
          .replace(
            "#include <emissivemap_fragment>",
            `#include <emissivemap_fragment>
            if (uTelegraph > 0.001) {
              vec2 dir = normalize(vPathDir + vec2(1e-5, 0.0));
              float along = dot(vTileUV, dir);
              float across = abs(dot(vTileUV, vec2(-dir.y, dir.x)));
              float phase = (vPathStep + along) + across * 1.15 - uTime * 2.2;
              float chevron = smoothstep(0.65, 1.0, sin(phase * 6.28318));
              float edgeMask = smoothstep(0.46, 0.26, across);
              // One color per chevron; shared tiles take turns between routes.
              vec3 onRoute = step(0.5, vPathRoutes);
              float n = onRoute.x + onRoute.y + onRoute.z;
              float k = mod(floor(phase), max(n, 1.0));
              vec3 routeColor = vec3(0.1, 0.9, 0.2);               // long: green
              if (n < 0.5) routeColor = vec3(0.45, 0.85, 1.0);     // no route: cyan
              else if (onRoute.x > 0.5 && k < 0.5) routeColor = vec3(1.0, 0.05, 0.03); // short: red
              else if (onRoute.y > 0.5 && abs(k - onRoute.x) < 0.5) routeColor = vec3(1.0, 0.35, 0.0); // mid: orange
              totalEmissiveRadiance += routeColor * (chevron * edgeMask * vTopMask * uTelegraph * 0.95);
            }`
          );
      };
      // Distinct cache key so three.js never reuses the un-patched program.
      mat.customProgramCacheKey = () => "path-telegraph-v3";
    },

    setActive(active: boolean) {
      target = active ? 1 : 0;
    },

    update(time: number, dt = 1 / 60) {
      uniforms.uTime.value = time;
      // Frame-rate-independent exponential ease toward the target.
      const alpha = 1 - Math.exp(-5 * Math.max(0, dt));
      uniforms.uTelegraph.value += (target - uniforms.uTelegraph.value) * alpha;
    },
  };
}