import * as THREE from "three";

interface View {
  x: number;
  y: number;
  z: number;
  distance: number;
  pitch: number;
  yaw: number;
}

export class CameraController {
  // far must cover the sky dome (radius 300) in scene.ts, else the sky is
  // clipped and only the flat fog color shows. (The constructor already calls
  // updateProjectionMatrix(); resize() keeps it in sync.)
  camera = new THREE.PerspectiveCamera(40, 1, 0.1, 600);
  private target = new THREE.Vector3(8, 0, 6);
  private distance = 24;
  private pitch = 0.7; // lower than before: shows the valley, tower and sky, like the reference
  private yaw = Math.PI / 4;
  private last = { x: 0, y: 0 };
  private pointers = new Map<number, { x: number; y: number }>();
  private lastPinch = 0;
  // Control scheme (main-menu setting): true = Inverted (current/legacy drag
  // behaviour), false = Default (drag flips the pan on BOTH axes).
  private invertPan = true;

  setControls(inverted: boolean) {
    this.invertPan = inverted;
  }

  // --- Cinematic mode (defeat sequence) --------------------------------------------------------
  // flyTo() glides to a target and starts a slow push-in/drift; while `locked`, drag, pinch, wheel,
  // taps and hover are ignored. endCinematic() snaps back to the view from before the flight.
  private locked = false;
  private cine: { t: number; dur: number; from: View; to: View } | null = null;
  private saved: View | null = null;
  private arrived = false;
  // Slow orbit/push-in while holding after the flight arrived. settle() stops it
  // (e.g. once the game-over screen is due, so the view freezes behind the modal).
  private hold = true;
  private shakeAmt = 0;
  private shakeT = 0;

  setLocked(v: boolean) {
    this.locked = v;
    if (v) {
      this.pointers.clear();
      this.lastPinch = 0;
    }
  }

  isLocked() {
    return this.locked;
  }

  private view(): View {
    return { x: this.target.x, y: this.target.y, z: this.target.z, distance: this.distance, pitch: this.pitch, yaw: this.yaw };
  }

  private applyView(v: View) {
    this.target.set(v.x, v.y, v.z);
    this.distance = v.distance;
    this.pitch = v.pitch;
    this.yaw = v.yaw;
    this.update();
  }

  /** Fly to (x, z): look at `height` above the ground, from `distance`, at `pitch`, `yawOffset` rad around. */
  flyTo(
    x: number,
    z: number,
    o: { height?: number; distance?: number; pitch?: number; yawOffset?: number; duration?: number } = {}
  ) {
    if (!this.saved) this.saved = this.view();
    this.arrived = false;
    this.hold = true;
    const to: View = {
      x,
      y: o.height ?? 0.9,
      z,
      distance: o.distance ?? 7,
      pitch: o.pitch ?? 0.38,
      yaw: this.yaw + (o.yawOffset ?? 0.5),
    };
    this.cine = { t: 0, dur: Math.max(0.1, o.duration ?? 1.8), from: this.view(), to };
  }

  /** Camera shake, 0..1 (adds up, decays on its own). */
  addShake(a: number) {
    this.shakeAmt = Math.min(1, this.shakeAmt + a);
  }

  /** Stop the slow hold orbit/push-in and freeze the current view (game-over screen). */
  settle() {
    this.hold = false;
  }

  /** Once per frame (dt seconds). Cheap when nothing is going on. */
  updateCinematic(dt: number) {
    let dirty = false;
    if (this.cine) {
      const c = this.cine;
      c.t += dt;
      const u = Math.min(1, c.t / c.dur);
      const e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; // ease in-out cubic
      const L = (a: number, b: number) => a + (b - a) * e;
      this.target.set(L(c.from.x, c.to.x), L(c.from.y, c.to.y), L(c.from.z, c.to.z));
      this.distance = L(c.from.distance, c.to.distance);
      this.pitch = L(c.from.pitch, c.to.pitch);
      this.yaw = L(c.from.yaw, c.to.yaw);
      if (u >= 1) {
        this.cine = null;
        this.arrived = true;
      }
      dirty = true;
    } else if (this.locked && this.arrived && this.hold) {
      // hold: a slow orbit and push-in so the picture is never static
      this.yaw += dt * 0.045;
      this.distance = Math.max(5.2, this.distance - dt * 0.22);
      dirty = true;
    }
    if (this.shakeAmt > 0.002) {
      this.shakeT += dt;
      this.shakeAmt *= Math.exp(-dt * 5);
      dirty = true;
    } else if (this.shakeAmt !== 0) {
      this.shakeAmt = 0;
      dirty = true;
    }
    if (dirty) this.update();
  }

  /** Leave cinematic mode and restore the view from before flyTo(). */
  endCinematic() {
    this.cine = null;
    this.arrived = false;
    this.hold = true;
    this.shakeAmt = 0;
    this.locked = false;
    if (this.saved) {
      this.applyView(this.saved);
      this.saved = null;
    }
  }

  onTap?: (e: PointerEvent) => void;
  onHover?: (e: PointerEvent) => void;

  constructor(private domElement: HTMLElement) {
    this.update();
    this.bind();
  }

  focus(x: number, z: number) {
    this.target.set(x, 0, z);
    this.update();
  }

  private bind() {
    this.domElement.addEventListener("pointerdown", this.onPointerDown);
    this.domElement.addEventListener("pointermove", this.onPointerMove);
    window.addEventListener("pointerup", this.onPointerUp);
    window.addEventListener("pointercancel", this.onPointerUp);
    this.domElement.addEventListener("wheel", this.onWheel, { passive: false });
    // Bind touch events ONLY to the canvas so #hud buttons remain clickable on mobile.
    this.domElement.addEventListener("touchstart", this.onTouchStart, { passive: false });
    this.domElement.addEventListener("touchmove", this.onTouchMove, { passive: false });
    this.domElement.addEventListener("touchend", this.onTouchEnd);
  }

  private onPointerDown = (e: PointerEvent) => {
    if (this.locked) return;
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    this.last = { x: e.clientX, y: e.clientY };
  };

  private onPointerMove = (e: PointerEvent) => {
    if (this.locked) return;
    this.onHover?.(e);
    if (!this.pointers.has(e.pointerId) || this.pointers.size !== 1) return;
    const dx = e.clientX - this.last.x;
    const dy = e.clientY - this.last.y;
    this.pan(dx, dy);
    this.last = { x: e.clientX, y: e.clientY };
  };

  private onPointerUp = (e: PointerEvent) => {
    const start = this.pointers.get(e.pointerId);
    this.pointers.delete(e.pointerId);
    if (
      !this.locked &&
      start &&
      Math.hypot(e.clientX - start.x, e.clientY - start.y) < 8 &&
      this.pointers.size === 0
    ) {
      this.onTap?.(e);
    }
    if (this.pointers.size === 1) {
      const remaining = this.pointers.values().next().value!;
      this.last = { x: remaining.x, y: remaining.y };
    }
  };

  private onWheel = (e: WheelEvent) => {
    e.preventDefault();
    if (this.locked) return;
    this.distance = Math.max(8, Math.min(55, this.distance * (1 + e.deltaY * 0.001)));
    this.update();
  };

  private onTouchStart = (e: TouchEvent) => {
    e.preventDefault();
    if (this.locked) return;
    if (e.touches.length === 2) {
      const [a, b] = [e.touches[0], e.touches[1]];
      this.lastPinch = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
      this.last = { x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 };
    }
  };

  private onTouchMove = (e: TouchEvent) => {
    e.preventDefault();
    if (this.locked) return;
    if (e.touches.length === 2) {
      const [a, b] = [e.touches[0], e.touches[1]];
      const d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
      const mid = { x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 };
      if (this.lastPinch > 0 && d > 0) {
        this.distance = Math.max(8, Math.min(55, this.distance * (this.lastPinch / d)));
        this.update();
      }
      this.lastPinch = d;
      this.pan(mid.x - this.last.x, mid.y - this.last.y);
      this.last = mid;
    }
  };

  private onTouchEnd = (e: TouchEvent) => {
    if (e.touches.length < 2) this.lastPinch = 0;
  };

  pan(dx: number, dy: number) {
    if (this.locked) return;
    const speed = this.distance * 0.0016;
    const forward = new THREE.Vector3(Math.cos(this.yaw), 0, Math.sin(this.yaw)).normalize();
    const right = new THREE.Vector3(-forward.z, 0, forward.x);
    const sign = this.invertPan ? 1 : -1;
    this.target.addScaledVector(right, -dx * speed * sign);
    this.target.addScaledVector(forward, dy * speed * sign);
    this.update();
  }

  resize(w: number, h: number) {
    if (w <= 0 || h <= 0) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  private update() {
    const cp = Math.cos(this.pitch);
    let sx = 0;
    let sy = 0;
    if (this.shakeAmt > 0) {
      const k = this.shakeAmt * 0.18;
      sx = Math.sin(this.shakeT * 71) * k;
      sy = Math.cos(this.shakeT * 83) * k;
    }
    this.camera.position.set(
      this.target.x + Math.cos(this.yaw) * cp * this.distance + sx,
      this.target.y + Math.sin(this.pitch) * this.distance + sy,
      this.target.z + Math.sin(this.yaw) * cp * this.distance
    );
    this.camera.lookAt(this.target);
  }

  pickGrid(clientX: number, clientY: number) {
    const rect = this.domElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    const ndcX = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ndcY = -((clientY - rect.top) / rect.height) * 2 + 1;
    const dir = new THREE.Vector3(ndcX, ndcY, 0.5)
      .unproject(this.camera)
      .sub(this.camera.position)
      .normalize();
    if (Math.abs(dir.y) < 0.0001) return null;
    const t = -this.camera.position.y / dir.y;
    if (t < 0) return null;
    return {
      x: this.camera.position.x + dir.x * t,
      y: this.camera.position.z + dir.z * t,
    };
  }
}