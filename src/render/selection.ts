// Selection & diegetic feedback controller — extracted from game.ts (Phase 2.2).
// Owns the selected-tower state, the floating upgrade/sell panel pinning, the
// projected "Lv N" tier badges, and the upgrade "+1" level-pop FX. Behavior is
// identical to the previous inline implementation in game.ts / placement.ts.
import * as THREE from "three";
import type { Sim } from "../sim/sim.ts";
import type { CameraController } from "./camera.ts";
import type { FX } from "./vfx.ts";

export interface SelectionInfo {
  col: number;
  row: number;
  range: number;
  // rev8: pin the float panel WITHOUT drawing a range ring (guard posts use
  // the blocker-tile decal preview instead of a ring).
  noRing?: boolean;
}

export class SelectionController {
  private selected: SelectionInfo | null = null;
  private tierBadges = new Map<number, HTMLDivElement>();

  // Scratch so per-frame projection allocates nothing.
  private tmpVec = new THREE.Vector3();

  constructor(
    private camera: CameraController,
    private canvas: HTMLCanvasElement,
    private fx: FX,
    private sim: Sim
  ) {}

  // --- Public API ---------------------------------------------------------

  setSelected(col: number, row: number, range: number, noRing = false) {
    this.selected = { col, row, range, noRing };
  }

  clearSelected() {
    this.selected = null;
  }

  /** Selection for the placement range ring (null when nothing is selected). */
  getSelected(): SelectionInfo | null {
    return this.selected;
  }

  /** Pin the floating upgrade/sell panel above the selected tower. */
  updateFloatPanel() {
    // Floating upgrade/sell panel: pin it above the selected tower by
    // projecting its world position to screen space every frame, so it tracks
    // the tower while the camera pans/zooms. (Preact toggles its content.)
    const el = document.getElementById("floatpanel");
    if (!el || !this.selected) return;
    const { col, row } = this.selected;
    this.tmpVec
      .set(col + 0.5, 1.15, row + 0.5)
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

  /** Projected "Lv N" badges above upgraded towers (gold-rimmed pills). */
  updateTierBadges() {
    const hud = document.getElementById("hud");
    if (!hud) return;
    const cw = this.canvas.clientWidth || window.innerWidth;
    const ch = this.canvas.clientHeight || window.innerHeight;
    const liveUpgraded = new Set<number>();
    const { Tower, Position } = this.sim.comps;

    for (const t of this.sim.world.query(Tower, Position)) {
      const tw = t.get(Tower);
      if (tw.tier <= 0) continue;
      liveUpgraded.add(t.id);

      let badge = this.tierBadges.get(t.id);
      if (!badge) {
        badge = document.createElement("div");
        badge.className = "tower-lvl-badge";
        hud.appendChild(badge);
        this.tierBadges.set(t.id, badge);
      }
      const label = `Lv ${tw.tier + 1}`;
      if (badge.textContent !== label) badge.textContent = label;

      const pos = t.get(Position);
      this.tmpVec.set(pos.x, 1.48, pos.z ?? pos.y).project(this.camera.camera);
      const sx = (this.tmpVec.x * 0.5 + 0.5) * cw;
      const sy = (-this.tmpVec.y * 0.5 + 0.5) * ch;
      badge.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -100%)`;
    }

    for (const [id, badge] of this.tierBadges) {
      if (!liveUpgraded.has(id)) {
        badge.remove();
        this.tierBadges.delete(id);
      }
    }
  }

  /**
   * Upgrade feedback: golden sparkle burst on the tile + a floating "+1"
   * label that rises and fades (CSS animation; removed when it ends).
   */
  spawnLevelPop(col: number, row: number) {
    this.fx.burst(col + 0.5, 0.7, row + 0.5, 2.8, 0.7, 1.0, 0.85, 0.35);
    const hud = document.getElementById("hud");
    if (!hud) return;
    const el = document.createElement("div");
    el.className = "tierpop";
    el.textContent = "+1";
    this.tmpVec.set(col + 0.5, 1.1, row + 0.5).project(this.camera.camera);
    const cw = this.canvas.clientWidth || window.innerWidth;
    const ch = this.canvas.clientHeight || window.innerHeight;
    el.style.setProperty("--tx", `${((this.tmpVec.x * 0.5 + 0.5) * cw).toFixed(1)}px`);
    el.style.setProperty("--ty", `${((-this.tmpVec.y * 0.5 + 0.5) * ch).toFixed(1)}px`);
    hud.appendChild(el);
    setTimeout(() => el.remove(), 1050);
  }
}