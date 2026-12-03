import * as THREE from "three";

// A renderer we can hand around. Both WebGLRenderer and (future) WebGPURenderer
// share the small surface we use: render(), setSize(), setPixelRatio(), scene.
export type AnyRenderer = THREE.WebGLRenderer & { scene?: THREE.Scene };

// Create a WebGL2 renderer.
//
// The plan targets WebGPURenderer with a WebGL2 fallback. In three r170 the
// WebGPU renderer lives in a separate entry point ("three/webgpu") and is not
// yet stable across browsers, so we ship WebGL2 today. To enable WebGPU, swap
// the branch below for `import WebGPURenderer from "three/webgpu"` and construct
// it, falling back to WebGLRenderer on failure.
export function createRenderer(canvas: HTMLCanvasElement): AnyRenderer {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  return renderer;
}
