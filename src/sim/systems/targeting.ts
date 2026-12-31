import type { ECSWorld } from "../ecs.ts";
import type { SimComponents } from "../world.ts";
import { mapRoutes, type RouteName } from "../../data/types.ts";
import { SpatialHash } from "../spatial.ts";

// Per-sim scratch (was module-level when a single world was assumed).
export function registerTargeting(world: ECSWorld, c: SimComponents) {
  const { Position, Tower, Health, Enemy, Freeze, Dead } = c;

  const hash = new SpatialHash(4);
  let px = new Float32Array(4096);
  let py = new Float32Array(4096);
  const candidates: number[] = [];

  function ensureCapacity(id: number) {
    if (id < px.length) return;
    let next = px.length * 2;
    while (next <= id) next *= 2;
    const npx = new Float32Array(next);
    const npy = new Float32Array(next);
    npx.set(px);
    npy.set(py);
    px = npx;
    py = npy;
  }

  // Populate the spatial hash from every enemy position (runs each tick).
  world.defineSystem(
    (_entities, { ctx }) => {
      hash.resize(ctx.width, ctx.height);
      for (const e of world.query(Position, Enemy)) {
        if (e.has(Dead)) continue;
        const pos = e.get(Position);
        ensureCapacity(e.id);
        px[e.id] = pos.x;
        py[e.id] = pos.y;
        hash.insert(e.id, pos.x, pos.y);
      }
      hash.setPositions(px, py);
    },
    {}
  );

  world.defineSystem(
    (entities, { ctx }) => {
      const routes = mapRoutes(ctx.map);
      hash.setPositions(px, py);

      for (const tower of entities) {
        const t = tower.get(Tower);
        const pos = tower.get(Position);
        const rangeSq = t.range * t.range;
        // Frost towers prefer unfrozen targets: the frostbite DoT is the
        // marker for "this tower feeds the freeze chain" (Phase 6 cutover —
        // the legacy top-level `frostbite` field is gone).
        const preferUnfrozen = Boolean(t.dots?.frostbite);

        // Keep tracking the current target as long as it is alive and still in range
        // (unless a frostbite tower prefers unfrozen targets and the current target froze).
        if (t.targetId != null) {
          const current = world.getEntity(t.targetId);
          if (current && current.has(Enemy) && current.has(Position) && !current.has(Dead)) {
            const frozenLock =
              preferUnfrozen && current.has(Freeze) && current.get(Freeze).frozenFor > 0;
            if (!frozenLock) {
              const cpos = current.get(Position);
              const cdx = cpos.x - pos.x;
              const cdy = cpos.y - pos.y;
              if (cdx * cdx + cdy * cdy <= rangeSq) {
                continue;
              }
            }
          }
        }

        candidates.length = 0;
        hash.query(pos.x, pos.y, t.range, candidates);
        let bestUnfrozen: number | null = null;
        let bestUnfrozenScore = Infinity;
        let bestFallback: number | null = null;
        let bestFallbackScore = Infinity;

        for (let i = 0; i < candidates.length; i++) {
          const e = world.getEntity(candidates[i]);
          if (!e || !e.has(Enemy) || e.has(Dead)) continue;
          const en = e.get(Enemy);
          const epos = e.get(Position);
          const dx = epos.x - pos.x;
          const dy = epos.y - pos.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > rangeSq) continue;

          let score: number;
          switch (t.targeting) {
            case "closest":
              score = d2;
              break;
            case "strongest":
              score = -e.get(Health).current;
              break;
            case "last": {
              const wps = routes[en.route as RouteName] ?? routes.mid;
              const wpIdx = wps[Math.min(en.waypointIndex, wps.length - 1)];
              const wpDist = Math.hypot(ctx.tileCenterX[wpIdx] - epos.x, ctx.tileCenterY[wpIdx] - epos.y);
              score = en.waypointIndex - wpDist * 0.01;
              break;
            }
            case "first":
            default: {
              const wps = routes[en.route as RouteName] ?? routes.mid;
              const wpIdx = wps[Math.min(en.waypointIndex, wps.length - 1)];
              const wpDist = Math.hypot(ctx.tileCenterX[wpIdx] - epos.x, ctx.tileCenterY[wpIdx] - epos.y);
              score = -en.waypointIndex + wpDist * 0.01;
              break;
            }
          }
          if (preferUnfrozen && e.has(Freeze) && e.get(Freeze).frozenFor > 0) {
            if (score < bestFallbackScore) {
              bestFallbackScore = score;
              bestFallback = e.id;
            }
          } else {
            if (score < bestUnfrozenScore) {
              bestUnfrozenScore = score;
              bestUnfrozen = e.id;
            }
          }
        }
        t.targetId = bestUnfrozen ?? bestFallback;
      }
    },
    { with: [Position, Tower] }
  );
}