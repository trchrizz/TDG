import type { MapDef } from "./types.ts";

// Small deterministic PRNG — the river shape is fixed decor, same on every
// seed (like the rest of the backdrop).
function makeRiverRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Deterministic meandering river path for a map: a water column from the
 * north edge down to the south exit that curves side to side (max one tile
 * per row, with momentum so it forms smooth S-bends instead of zig-zags).
 * Pure data-layer function (no rendering) so buildContext can bake water
 * tiles into the run map — sim placement and scatter both see the river.
 *
 * Rules: the river keeps clear of the spawn and beacon tiles, stays off the
 * outer two columns, and never runs *along* a vertical road segment;
 * perpendicular road crossings are bridges (fine).
 */
export function computeRiverCells(map: MapDef): Array<[number, number]> {
  const w = map.width;
  const h = map.height;
  const rand = makeRiverRng(1337);
  const wp0 = map.waypoints[0];
  const wpLast = map.waypoints[map.waypoints.length - 1];
  const spawnCol = wp0 % w;
  const spawnRow = Math.floor(wp0 / w);
  const baseCol = wpLast % w;
  const baseRow = Math.floor(wpLast / w);

  const isBad = (col: number, row: number): boolean => {
    if (col < 2 || col > w - 3) return true; // keep off the outer border
    if (row === spawnRow && col === spawnCol) return true;
    if (row === baseRow && col === baseCol) return true;
    const idx = row * w + col;
    if (map.tiles[idx] === 1) {
      const upRoad = row > 0 && map.tiles[(row - 1) * w + col] === 1;
      const downRoad = row < h - 1 && map.tiles[(row + 1) * w + col] === 1;
      if (upRoad || downRoad) return true; // would run along a vertical road
    }
    return false;
  };

  // The river hugs the middle of the field: it starts on the center column
  // and never drifts more than one tile away from it.
  const centerCol = Math.floor(w / 2);
  let col = centerCol;
  if (isBad(col, 0)) {
    for (let offset = 1; offset < w; offset++) {
      if (!isBad(col + offset, 0)) {
        col += offset;
        break;
      }
      if (!isBad(col - offset, 0)) {
        col -= offset;
        break;
      }
    }
  }

  const cells: Array<[number, number]> = [];
  let dir = rand() < 0.5 ? -1 : 1;
  for (let row = 0; row < h; row++) {
    cells.push([col, row]);
    if (row === h - 1) break;
    if (rand() < 0.4) continue; // straight stretch
    // Try the current direction first, then the mirrored one; candidates
    // outside the center band (centerCol ± 1) are skipped.
    for (const step of [dir, -dir]) {
      const cand = col + step;
      if (Math.abs(cand - centerCol) > 1) continue;
      // A sideways step is only taken when the diagonal gap cell is valid
      // too, so water never touches itself at a single corner — every bend
      // is a 2-wide step (both cells become river).
      if (isBad(cand, row + 1) || isBad(col, row + 1)) continue;
      cells.push([col, row + 1]);
      col = cand;
      dir = step;
      break;
    }
    if (rand() < 0.35) dir = -dir; // occasional S-curve flip
  }
  return cells;
}