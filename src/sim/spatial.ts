export class SpatialHash {
  private cellSize: number;
  private cellW: number;
  private cellH: number;
  private map = new Map<number, Set<number>>();

  constructor(cellSize = 4) {
    this.cellSize = cellSize;
    this.cellW = 0;
    this.cellH = 0;
  }

  resize(worldW: number, worldH: number) {
    const nextW = Math.max(1, Math.ceil(worldW / this.cellSize));
    const nextH = Math.max(1, Math.ceil(worldH / this.cellSize));
    if (nextW !== this.cellW || nextH !== this.cellH) {
      this.cellW = nextW;
      this.cellH = nextH;
      this.map.clear();
    } else {
      this.clear();
    }
  }

  private key(cx: number, cy: number) {
    return cy * this.cellW + cx;
  }

  private clampCell(cx: number, cy: number) {
    cx = Math.max(0, Math.min(this.cellW - 1, cx));
    cy = Math.max(0, Math.min(this.cellH - 1, cy));
    return { cx, cy };
  }

  insert(id: number, x: number, y: number) {
    const { cx, cy } = this.clampCell(
      Math.floor(x / this.cellSize),
      Math.floor(y / this.cellSize)
    );
    let bucket = this.map.get(this.key(cx, cy));
    if (!bucket) {
      bucket = new Set();
      this.map.set(this.key(cx, cy), bucket);
    }
    bucket.add(id);
  }

  clear() {
    for (const bucket of this.map.values()) {
      bucket.clear();
    }
  }

  // Query every candidate within `radius` of (x, y).
  query(x: number, y: number, radius: number, out: number[]) {
    out.length = 0;
    const minCx = Math.max(0, Math.floor((x - radius) / this.cellSize));
    const maxCx = Math.min(this.cellW - 1, Math.floor((x + radius) / this.cellSize));
    const minCy = Math.max(0, Math.floor((y - radius) / this.cellSize));
    const maxCy = Math.min(this.cellH - 1, Math.floor((y + radius) / this.cellSize));
    const r2 = radius * radius;
    for (let cy = minCy; cy <= maxCy; cy++) {
      for (let cx = minCx; cx <= maxCx; cx++) {
        const bucket = this.map.get(this.key(cx, cy));
        if (!bucket) continue;
        for (const id of bucket) out.push(id);
      }
    }
    // Filter by actual squared distance (buckets are square, query is round).
    let n = out.length;
    for (let i = 0; i < n; i++) {
      const dx = this._px[out[i]] - x;
      const dy = this._py[out[i]] - y;
      if (dx * dx + dy * dy > r2) {
        out[i] = out[--n];
        i--;
      }
    }
    out.length = n;
  }

  // Temp buffers so query() never allocates. Callers pass in px/py scratch arrays.
  private _px: Float32Array = new Float32Array(0);
  private _py: Float32Array = new Float32Array(0);
  setPositions(px: Float32Array, py: Float32Array) {
    this._px = px;
    this._py = py;
  }
}