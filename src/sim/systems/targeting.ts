// Tower targeting: acquire the best enemy within range based on the tower's
// targeting mode. Uses a shared spatial hash for O(1) candidate queries.
import { world, Position, Tower, Health, Enemy } from "../world.ts";
import { getContext } from "../ctxRef.ts";
import { SpatialHash } from "../spatial.ts";

const hash = new SpatialHash(4);
const px = new Float32Array(4096);
const py = new Float32Array(4096);
const candidates: number[] = [];

// Populate the spatial hash from every enemy position (runs each tick).
world.defineSystem(
  () => {
    const ctx = getContext();
    hash.resize(ctx.width, ctx.height);
    let n = 0;
    for (const e of world.query(Position, Enemy)) {
      const pos = e.get(Position);
      // Positions are looked up in SpatialHash.query() by the stored entity
      // id (`_px[id]`), so index the scratch arrays by id too — not by the
      // sequential counter `n`, which would read back the wrong slot.
      if (e.id < px.length) {
        px[e.id] = pos.x;
        py[e.id] = pos.y;
      }
      hash.insert(e.id, pos.x, pos.y);
      n++;
    }
    hash.setPositions(px, py);
  },
  {}
);

world.defineSystem(
  (entities) => {
    hash.setPositions(px, py);
    for (const tower of entities) {
      const t = tower.get(Tower);
      const pos = tower.get(Position);
      candidates.length = 0;
      hash.query(pos.x, pos.y, t.range, candidates);
      let best: number | null = null;
      let bestScore = Infinity;
      for (let i = 0; i < candidates.length; i++) {
        const e = world.getEntity(candidates[i]);
        if (!e || !e.has(Enemy)) continue;
        const en = e.get(Enemy);
        const epos = e.get(Position);
        const dx = epos.x - pos.x;
        const dy = epos.y - pos.y;
        const d2 = dx * dx + dy * dy;
        if (d2 > t.range ** 2) continue;
        let score: number;
        switch (t.targeting) {
          case "closest":
            score = d2;
            break;
          case "strongest":
            score = -e.get(Health).current;
            break;
          case "last":
            score = en.waypointIndex;
            break;
          case "first":
          default:
            score = -en.waypointIndex;
            break;
        }
        if (score < bestScore) {
          bestScore = score;
          best = e.id;
        }
      }
      t.targetId = best;
    }
  },
  { with: [Position, Tower] }
);
