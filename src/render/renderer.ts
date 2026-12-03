import * as THREE from "three";

// A renderer we can hand around without depending on which backend is active.
// Both WebGLRenderer and WebGPURenderer share the small surface we use.
export type AnyRenderer = THREE.WebGLRenderer & { scene?: THREE.Scene };

// Create a renderer, preferring WebGPU and falling back to WebGL2.
// The render layer is the only place Three.js is imported; the sim stays pure.
export async function createRenderer(canvas: HTMLCanvasElement): Promise<AnyRenderer> {
  // WebGPU path.
  const nav = navigator as unknown as { gpu?: { getAdapter: () => Promise<unknown> } };
  if (nav.gpu) {
    try {
      const adapter = await nav.gpu.getAdapter();
      if (adapter) {
        const renderer = new (THREE as any).WebGPURenderer({
          canvas,
          antialias: true,
          powerPreference: "high-performance",
        }) as unknown as AnyRenderer;
        await (renderer as any).init();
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
