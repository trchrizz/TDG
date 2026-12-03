import * as THREE from "three";

// Create a renderer, preferring WebGPU and falling back to WebGL2.
// The render layer is the only place Three.js is imported; the sim stays pure.
export async function createRenderer(canvas: HTMLCanvasElement): Promise<THREE.WebGPURenderer | THREE.WebGLRenderer> {
  // WebGPU path.
  if (navigator.gpu) {
    try {
      const adapter = await navigator.gpu.getAdapter();
      if (adapter) {
        const renderer = new THREE.WebGPURenderer({
          canvas,
          antialias: true,
          powerPreference: "high-performance",
        });
        await renderer.init();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        return renderer;
      }
    } catch {
      // fall through to WebGL2
    }
  }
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

export type AnyRenderer = THREE.WebGPURenderer | THREE.WebGLRenderer;
