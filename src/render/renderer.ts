import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";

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
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  return renderer;
}

export interface RenderPipeline {
  render: () => void;
  setSize: (w: number, h: number) => void;
  dispose: () => void;
}

export function createRenderPipeline(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.Camera
): RenderPipeline {
  const size = renderer.getSize(new THREE.Vector2());
  const w = Math.max(1, size.x);
  const h = Math.max(1, size.y);

  const composer = new EffectComposer(renderer);
  composer.setPixelRatio(renderer.getPixelRatio());
  composer.setSize(w, h);

  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);

  // Half-resolution bloom keeps mobile GPUs fast while giving emissives a lush halo.
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(Math.max(1, Math.floor(w * 0.5)), Math.max(1, Math.floor(h * 0.5))),
    0.23, // strength
    0.28, // radius
    0.84  // threshold (only emissives > 1 and additive FX bloom)
  );
  composer.addPass(bloomPass);

  const outputPass = new OutputPass();
  composer.addPass(outputPass);

  return {
    render: () => composer.render(),
    setSize: (nw: number, nh: number) => {
      composer.setPixelRatio(renderer.getPixelRatio());
      composer.setSize(nw, nh);
      bloomPass.resolution.set(
        Math.max(1, Math.floor(nw * 0.5)),
        Math.max(1, Math.floor(nh * 0.5))
      );
    },
    dispose: () => composer.dispose(),
  };
}
