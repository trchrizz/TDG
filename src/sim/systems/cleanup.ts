import type { ECSWorld } from "../ecs.ts";
import type { SimComponents } from "../world.ts";

export function registerCleanup(world: ECSWorld, c: SimComponents) {
  const { Health, Enemy, Dead } = c;

  // Convert lethal health into Dead and award kill gold once per enemy.
  world.defineSystem(
    (entities, { ctx }) => {
      let goldChanged = false;
      for (const e of entities) {
        if (e.get(Health).current <= 0) {
          if (e.has(Enemy)) {
            ctx.gold += e.get(Enemy).reward;
            goldChanged = true;
          }
          e.add(Dead, null);
        }
      }
      if (goldChanged) ctx.onGoldChange(ctx.gold);
    },
    { with: [Health], without: [Dead] }
  );

  // Purge all dead entities at the end of the tick.
  world.defineSystem(
    (entities) => {
      for (const e of entities) e.delete();
    },
    { with: [Dead] }
  );
}