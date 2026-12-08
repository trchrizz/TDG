// Read-only snapshot of the sim world for the render layer (Phase 2.4,
// instance-based since 3.2). Lives in sim/ (not render/) so the dependency
// direction stays correct: sim knows nothing about render, render consumes
// the SimSnapshot type from data/types.ts and never touches ECS component
// stores directly.
import type { Sim } from "./sim.ts";
import type {
  SimSnapshot,
  SnapshotEnemy,
  SnapshotProjectile,
  SnapshotTower,
} from "../data/types.ts";

/**
 * Flatten the world into plain value snapshots. Mirrors exactly what the
 * render loops used to read inline: dead enemies excluded, tower targets
 * resolved to positions (living targets only), status narrowed to the two
 * fields the visuals use.
 */
export function buildSnapshot(sim: Sim): SimSnapshot {
  const { world } = sim;
  const { Position, Enemy, Projectile, Tower, Movable, Dead, Status, Health, Velocity } = sim.comps;
  const enemies: SnapshotEnemy[] = [];
  for (const e of world.query(Enemy, Movable, Position)) {
    if (e.has(Dead)) continue;
    const pos = e.get(Position);
    const health = e.get(Health);
    const status = e.has(Status) ? e.get(Status) : null;
    enemies.push({
      id: e.id,
      defId: e.get(Enemy).defId,
      x: pos.x,
      z: pos.z ?? pos.y,
      hp: health.current,
      hpMax: health.max,
      status: status ? { kind: status.kind, factor: status.factor } : null,
    });
  }

  const projectiles: SnapshotProjectile[] = [];
  for (const p of world.query(Projectile, Movable, Position)) {
    const pos = p.get(Position);
    const vel = p.get(Velocity);
    const proj = p.get(Projectile);
    projectiles.push({
      id: p.id,
      x: pos.x,
      z: pos.z ?? pos.y,
      dx: vel.dx,
      dy: vel.dy,
      visual: proj.visual,
      radius: proj.radius,
    });
  }

  const towers: SnapshotTower[] = [];
  for (const t of world.query(Tower, Position)) {
    const tw = t.get(Tower);
    const pos = t.get(Position);
    let targetX: number | null = null;
    let targetZ: number | null = null;
    if (tw.targetId != null) {
      const target = world.getEntity(tw.targetId);
      if (target && target.has(Position) && !target.has(Dead)) {
        const tp = target.get(Position);
        targetX = tp.x;
        targetZ = tp.z ?? tp.y;
      }
    }
    towers.push({
      id: t.id,
      defId: tw.defId,
      x: pos.x,
      z: pos.z ?? pos.y,
      tier: tw.tier,
      recoil: tw.recoil,
      targetX,
      targetZ,
    });
  }

  return { generation: world.generation, enemies, projectiles, towers };
}