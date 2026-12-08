// Placement & hover-preview controller — extracted from game.ts (Phase 2.1).
// Owns everything ground-indicator related: the hovered tile highlight, the
// range ring (placement preview OR selected tower), the build-mode def, the
// selected tile, and the floating upgrade/sell panel pinning. Behavior is
// identical to the previous inline implementation in game.ts.
import * as THREE from "three";
import { canPlaceAt } from "../sim/build.ts";
import { getContext } from "../sim/ctxRef.ts";
import { TOWER_DEFS } from "../data/types.ts";
import type { CameraController } from "./camera.ts";

export class PlacementController {
  // Tile highlight: a flat square sitting just above the ground plane.
  private tileMesh: THREE.Mesh;
  // Range ring: a soft glowing radial-gradient disc whose outer radius is
  // scaled to the tower range.
  private rangeRing: THREE.Mesh;

  private hoverCol = -1;
  private hoverRow = -1;
  private hoverValid = true;
  private previewDefId: string | null = null;
  private selectedCol = -1;
  private selectedRow = -1;
  private selectedRange = 0;

  // Scratch so per-frame projection allocates nothing.
  private tmpVec = new THREE.Vector3();

  constructor(
    private scene: THREE.Scene,
    private camera: CameraController,
    private canvas: HTMLCanvasElement
  ) {
    this.tileMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.06, 0.95),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.6,
        emissive: 0xffffff,
        emissiveIntensity: 0.35,
      })
    );
    this.tileMesh.position.y = 0.03;
    this.scene.add(this.tileMesh);

    this.rangeRing = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.MeshBasicMaterial({
        map: this.makeRangeRingTexture(),
        color: 0x7dd3fc,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
      })
    );
    this.rangeRing.rotation.x = -Math.PI / 2;
    this.scene.add(this.rangeRing);
  }

  private makeRangeRingTexture(): THREE.CanvasTexture {
    const size = 256;
    const c = document.createElement("canvas");
    c.width = c.height = size;
    const g = c.getContext("2d")!;
    const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0.0, "rgba(255,255,255,0.03)");
    grad.addColorStop(0.78, "rgba(255,255,255,0.08)");
    grad.addColorStop(0.92, "rgba(255,255,255,0.35)");
    grad.addColorStop(0.965, "rgba(255,255,255,0.95)");
    grad.addColorStop(0.99, "rgba(255,255,255,0.4)");
    grad.addColorStop(1.0, "rgba(255,255,255,0.0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  // --- Public API ---------------------------------------------------------

  updateHover(clientX: number, clientY: number) {
    const grid = this.camera.pickGrid(clientX, clientY);
    if (!grid) {
      this.hoverCol = this.hoverRow = -1;
      this.hoverValid = true;
      return;
    }
    const col = Math.floor(grid.x);
    const row = Math.floor(grid.y);
    this.hoverCol = col;
    this.hoverRow = row;
    // Always reflect buildability: green on free tiles, red on paths,
    // stones, trees, and occupied tiles.
    this.hoverValid = canPlaceAt(getContext(), col, row);
  }

  clearHover() {
    this.hoverCol = this.hoverRow = -1;
  }

  setBuildMode(defId: string | null) {
    this.previewDefId = defId;
  }

  clearBuildMode() {
    this.previewDefId = null;
  }

  setSelectedTile(col: number, row: number, range: number) {
    this.selectedCol = col;
    this.selectedRow = row;
    this.selectedRange = range;
  }

  clearSelected() {
    this.selectedCol = -1;
    this.selectedRow = -1;
    this.selectedRange = 0;
  }

  // Per-frame indicator refresh: tile highlight, range ring, float panel pin.
  update() {
    // Tile highlight follows the hover tile.
    if (this.hoverCol >= 0) {
      this.tileMesh.visible = true;
      this.tileMesh.position.set(this.hoverCol + 0.5, 0.03, this.hoverRow + 0.5);
      const tint = this.hoverValid
        ? new THREE.Color(0x44dd66)
        : new THREE.Color(0xdd4433);
      const mat = this.tileMesh.material as THREE.MeshStandardMaterial;
      mat.color.copy(tint);
      mat.emissive.copy(tint);
    } else {
      this.tileMesh.visible = false;
    }

    // Range ring: prefer the selected tower, else the tower being placed.
    let ringVisible = false;
    let rx = 0;
    let rz = 0;
    let range = 0;
    if (this.selectedCol >= 0) {
      ringVisible = true;
      rx = this.selectedCol + 0.5;
      rz = this.selectedRow + 0.5;
      range = this.selectedRange;
    } else if (this.previewDefId && this.hoverCol >= 0) {
      ringVisible = true;
      rx = this.hoverCol + 0.5;
      rz = this.hoverRow + 0.5;
      range = TOWER_DEFS[this.previewDefId].range;
    }
    this.rangeRing.visible = ringVisible;
    if (ringVisible) {
      this.rangeRing.position.set(rx, 0.05, rz);
      const r = Math.max(0.5, range);
      this.rangeRing.scale.set(r, r, r);
    }

    // Floating upgrade/sell panel: pin it above the selected tower by
    // projecting its world position to screen space every frame, so it tracks
    // the tower while the camera pans/zooms. (Preact toggles its content.)
    const el = document.getElementById("floatpanel");
    if (el && this.selectedCol >= 0) {
      this.tmpVec
        .set(this.selectedCol + 0.5, 1.15, this.selectedRow + 0.5)
        .project(this.camera.camera);
      const cw = this.canvas.clientWidth || window.innerWidth;
      const ch = this.canvas.clientHeight || window.innerHeight;
      const rawX = (this.tmpVec.x * 0.5 + 0.5) * cw;
      const rawY = (-this.tmpVec.y * 0.5 + 0.5) * ch;
      const halfW = (el.offsetWidth || 230) * 0.5 + 10;
      const clampedX = Math.max(halfW, Math.min(cw - halfW, rawX));
      const flipBelow = rawY < (el.offsetHeight || 190) + 56;
      el.classList.toggle("flipped", flipBelow);
      const yOffset = flipBelow ? "18px" : "-100%";
      el.style.transform = `translate(${clampedX.toFixed(1)}px, ${rawY.toFixed(1)}px) translate(-50%, ${yOffset})`;
    }
  }
}