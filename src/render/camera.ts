import * as THREE from "three";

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
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    this.last = { x: e.clientX, y: e.clientY };
  };

  private onPointerMove = (e: PointerEvent) => {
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
    this.distance = Math.max(8, Math.min(55, this.distance * (1 + e.deltaY * 0.001)));
    this.update();
  };

  private onTouchStart = (e: TouchEvent) => {
    e.preventDefault();
    if (e.touches.length === 2) {
      const [a, b] = [e.touches[0], e.touches[1]];
      this.lastPinch = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
      this.last = { x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 };
    }
  };

  private onTouchMove = (e: TouchEvent) => {
    e.preventDefault();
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
    this.camera.position.set(
      this.target.x + Math.cos(this.yaw) * cp * this.distance,
      Math.sin(this.pitch) * this.distance,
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