import type { MapDef } from "./types.ts";

/**
 * Deterministic river column path for a map: a vertical water column from the
 * north edge down to the south exit, with one optional bend. Pure data-layer
 * function (no rendering) so buildContext can bake water tiles into the run
 * map — sim placement and scatter both see the river.
 *
 * Rules: the column may not touch the spawn or beacon columns, and may not
 * cross a road tile unless the road runs perpendicular there (bridge).
 */
export function computeRiverCells(map: MapDef): Array<[number, number]> {
  const w = map.width;
  const h = map.height;
  const wp0 = map.waypoints[0];
  const wpLast = map.waypoints[map.waypoints.length - 1];
  const spawnCol = wp0 % w;
  const spawnRow = Math.floor(wp0 / w);
  const baseCol = wpLast % w;
  const baseRow = Math.floor(wpLast / w);

  const isValidCol = (col: number) => {
    if (col <= 1 || col >= w - 2) return false;
    for (let r = 0; r < h; r++) {
      if (r === spawnRow && col === spawnCol) return false;
      if (r === baseRow && col === baseCol) return false;
      const idx = r * w + col;
      if (map.tiles[idx] === 1) {
        const upRoad = r > 0 && map.tiles[(r - 1) * w + col] === 1;
        const downRoad = r < h - 1 && map.tiles[(r + 1) * w + col] === 1;
        if (upRoad || downRoad) return false;
      }
    }
    return true;
  };

  let startCol = Math.floor(w * 0.45);
  if (!isValidCol(startCol)) {
    for (let offset = 1; offset < w; offset++) {
      if (isValidCol(startCol + offset)) {
        startCol += offset;
        break;
      }
      if (isValidCol(startCol - offset)) {
        startCol -= offset;
        break;
      }
    }
  }

  const cells: Array<[number, number]> = [];
  let curCol = startCol;
  const bendRow = Math.floor(h * 0.45);
  const altCol = curCol + 1;
  const canBend = isValidCol(altCol) && map.tiles[bendRow * w + curCol] === 0 && map.tiles[bendRow * w + altCol] === 0;

  for (let row = 0; row < h; row++) {
    cells.push([curCol, row]);
    if (canBend && row === bendRow) {
      curCol = altCol;
      cells.push([curCol, row]);
    }
  }
  return cells;
}