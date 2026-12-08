import type { GameContext } from "./context.ts";

export type EntityId = number;

export interface ComponentDef {
  id: number;
  factory: () => any;
  store: Map<EntityId, any>;
}

export class Entity {
  private world: ECSWorld;
  public id: EntityId;

  constructor(world: ECSWorld, id: EntityId) {
    this.world = world;
    this.id = id;
  }

  add(comp: ComponentDef, value?: any): this {
    this.world.addComponent(comp, this.id, value);
    return this;
  }

  get(comp: ComponentDef): any {
    return this.world.getComponent(comp, this.id);
  }

  has(comp: ComponentDef): boolean {
    return this.world.hasComponent(comp, this.id);
  }

  delete(compOrNothing?: ComponentDef): this {
    if (compOrNothing === undefined) {
      this.world.removeEntity(this.id);
    } else {
      this.world.deleteComponent(compOrNothing, this.id);
    }
    return this;
  }
}

// Per-step context handed to every system (Phase 3.1): the fixed timestep,
// the world being stepped, and the run's GameContext. Systems receive these
// by injection instead of importing module-level singletons.
export interface StepContext {
  dt: number;
  world: ECSWorld;
  ctx: GameContext;
}

interface SystemDef {
  fn: (entities: Iterable<Entity>, step: StepContext) => void;
  with: ComponentDef[];
  without: ComponentDef[];
}

export class ECSWorld {
  private nextCompId = 0;
  private nextEntityId = 1;
  // Bumped on every clear(): lets render-side bookkeeping detect a world
  // reset (IDs restart at 1, so stale per-ID state must not leak across).
  public generation = 0;
  private entities = new Map<EntityId, Entity>();
  private componentMap = new Map<number, ComponentDef>();
  private systems: SystemDef[] = [];

  defineComponent<T>(id: string, factory?: () => T): ComponentDef {
    const f = factory ?? (() => null);
    const def: ComponentDef = { id: this.nextCompId++, factory: f as () => any, store: new Map() };
    Object.defineProperty(def, "name", { value: id, enumerable: false });
    this.componentMap.set(def.id, def);
    return def;
  }

  createEntity(): Entity {
    const id = this.nextEntityId++;
    const entity = new Entity(this, id);
    this.entities.set(id, entity);
    return entity;
  }

  getEntity(id: EntityId): Entity | undefined {
    return this.entities.get(id);
  }

  removeEntity(id: EntityId) {
    if (!this.entities.delete(id)) return;
    for (const comp of this.componentMap.values()) comp.store.delete(id);
  }

  // Query entities that have ALL of `comps`.
  query(...comps: ComponentDef[]): Entity[] {
    return this.match(comps);
  }

  defineSystem(
    fn: (entities: Iterable<Entity>, step: StepContext) => void,
    opts: { with?: ComponentDef[]; without?: ComponentDef[] } = {}
  ): void {
    this.systems.push({
      fn,
      with: opts.with ? [...opts.with] : [],
      without: opts.without ? [...opts.without] : [],
    });
  }

  step(dt: number, ctx: GameContext) {
    const step: StepContext = { dt, world: this, ctx };
    for (const sys of this.systems) {
      const entities = this.match(sys.with);
      if (entities.length > 0 && sys.without.length > 0) {
        let write = 0;
        for (const e of entities) {
          if (!this.hasAny(e.id, sys.without)) {
            entities[write++] = e;
          }
        }
        entities.length = write;
      }
      sys.fn(entities, step);
    }
  }

  clear() {
    this.entities.clear();
    this.nextEntityId = 1;
    this.generation++;
    for (const comp of this.componentMap.values()) comp.store.clear();
  }

  // --- internals (used by Entity) ---

  addComponent(comp: ComponentDef, id: EntityId, value?: any) {
    if (!this.entities.has(id)) return;
    const d = this.componentMap.get(comp.id)!;
    d.store.set(id, value === undefined ? d.factory() : value);
  }

  getComponent(comp: ComponentDef, id: EntityId): any {
    return this.componentMap.get(comp.id)!.store.get(id);
  }

  hasComponent(comp: ComponentDef, id: EntityId): boolean {
    return this.componentMap.get(comp.id)!.store.has(id);
  }

  deleteComponent(comp: ComponentDef, id: EntityId) {
    this.componentMap.get(comp.id)!.store.delete(id);
  }

  // --- internals ---

  private hasAny(id: EntityId, comps: ComponentDef[]): boolean {
    for (let i = 0; i < comps.length; i++) {
      if (comps[i].store.has(id)) return true;
    }
    return false;
  }

  private match(comps: ComponentDef[]): Entity[] {
    const len = comps.length;
    if (len === 0) return [];
    let smallest = comps[0];
    for (let i = 1; i < len; i++) {
      if (comps[i].store.size < smallest.store.size) smallest = comps[i];
    }
    const first = smallest.store;
    if (first.size === 0) return [];

    const out: Entity[] = [];
    for (const id of first.keys()) {
      let ok = true;
      for (let i = 0; i < len; i++) {
        const c = comps[i];
        if (c !== smallest && !c.store.has(id)) {
          ok = false;
          break;
        }
      }
      if (ok) {
        const entity = this.entities.get(id);
        if (entity) out.push(entity);
      }
    }
    return out;
  }
}

export function createWorld(): ECSWorld {
  return new ECSWorld();
}