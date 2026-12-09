// Placement & hover-preview controller — extracted from game.ts (Phase 2.1),
// slimmed in Phase 2.2: selection state now lives in SelectionController and
// is passed into update() for the range-ring priority logic.
// Owns the hovered tile highlight, the range ring (placement preview OR
// selected tower), and the build-mode def.
import * as THREE from "three";
import { canPlaceAt } from "../sim/build.ts";
import { canPlaceBuildingAt } from "../sim/buildings.ts";
import { findBlockerTile } from "../sim/blockers.ts";
import type { Sim } from "../sim/sim.ts";
import type { GameContext } from "../sim/context.ts";
import { TOWER_DEFS, BUILDING_DEFS, type BuildTarget } from "../data/types.ts";
import type { CameraController } from "./camera.ts";
import type { SelectionInfo } from "./selection.ts";

export class PlacementController {
  // Tile highlight: a flat square sitting just above the ground plane.
  private tileMesh: THREE.Mesh;
  // Range ring: a soft glowing radial-gradient disc whose outer radius is
  // scaled to the tower range.
  private rangeRing: THREE.Mesh;

  private hoverCol = -1;
  private hoverRow = -1;
  private hoverValid = true;
  // rev7/rev8: what is being placed (tower OR building namespace).
  private buildTarget: BuildTarget | null = null;
  // Guard-post blocker preview: a small additive rune ring shown on the
  // auto-chosen adjacent path tile — same findBlockerTile() the sim uses,
  // so preview and reality can never diverge.
  private blockerPreview: THREE.Mesh;

  constructor(
    private scene: THREE.Scene,
    private camera: CameraController,
    private sim: Sim,
    private ctxProvider: () => GameContext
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

    this.blockerPreview = new THREE.Mesh(
      new THREE.RingGeometry(0.16, 0.3, 20),
      new THREE.MeshBasicMaterial({
        color: 0x3b82f6,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
      })
    );
    this.blockerPreview.rotation.x = -Math.PI / 2;
    this.blockerPreview.position.y = 0.06;
    this.blockerPreview.visible = false;
    this.scene.add(this.blockerPreview);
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
    // stones, trees, and occupied tiles. Buildings use their own validity
    // (guard posts additionally need a free adjacent path tile).
    if (this.buildTarget && this.buildTarget.kind === "building") {
      this.hoverValid = canPlaceBuildingAt(
        this.sim,
        this.ctxProvider(),
        col,
        row,
        this.buildTarget.defId
      );
    } else {
      this.hoverValid = canPlaceAt(this.sim, this.ctxProvider(), col, row);
    }
  }

  clearHover() {
    this.hoverCol = this.hoverRow = -1;
  }

  setBuildTarget(target: BuildTarget | null) {
    this.buildTarget = target;
    if (!target) this.blockerPreview.visible = false;
  }

  clearBuildMode() {
    this.buildTarget = null;
    this.blockerPreview.visible = false;
  }

  // Per-frame indicator refresh: tile highlight + range ring.
  // `selection` (when non-null) wins the range ring over the build preview.
  update(selection: SelectionInfo | null) {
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
    // noRing selections (guard posts / pinned building panels) skip the ring.
    let ringVisible = false;
    let rx = 0;
    let rz = 0;
    let range = 0;
    if (selection) {
      ringVisible = !selection.noRing;
      rx = selection.col + 0.5;
      rz = selection.row + 0.5;
      range = selection.range;
    } else if (
      this.buildTarget &&
      this.buildTarget.kind === "tower" &&
      this.hoverCol >= 0
    ) {
      ringVisible = true;
      rx = this.hoverCol + 0.5;
      rz = this.hoverRow + 0.5;
      range = TOWER_DEFS[this.buildTarget.defId].range;
    }
    this.rangeRing.visible = ringVisible;
    if (ringVisible) {
      this.rangeRing.position.set(rx, 0.05, rz);
      const r = Math.max(0.5, range);
      this.rangeRing.scale.set(r, r, r);
    }

    // Guard-post blocker preview: rune ring on the auto-chosen adjacent path
    // tile (rev8). Anchored to the selected build tile while the build menu is
    // open (hover is paused then), else to the hovered tile — same
    // findBlockerTile() the sim uses, so preview and reality never diverge.
    let blockerVisible = false;
    if (
      this.buildTarget &&
      this.buildTarget.kind === "building" &&
      BUILDING_DEFS[this.buildTarget.defId]?.needsAdjacentPath
    ) {
      const anchorCol = selection ? selection.col : this.hoverCol;
      const anchorRow = selection ? selection.row : this.hoverRow;
      if (anchorCol >= 0) {
        const ctx = this.ctxProvider();
        const valid = canPlaceBuildingAt(
          this.sim,
          ctx,
          anchorCol,
          anchorRow,
          this.buildTarget.defId
        );
        const idx = valid
          ? findBlockerTile(ctx.map, this.sim.blockers, anchorCol, anchorRow)
          : null;
        if (idx != null) {
          const w = ctx.map.width;
          this.blockerPreview.position.set((idx % w) + 0.5, 0.06, Math.floor(idx / w) + 0.5);
          blockerVisible = true;
        }
      }
    }
    this.blockerPreview.visible = blockerVisible;
  }
}