export type EntityId = number;

interface ComponentDef {
  id: number;
  factory: () => any;
  store: Map<EntityId, any>;
}

export class Entity {
  constructor(private world: ECSWorld, public id: EntityId) {}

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

interface SystemDef {
  fn: (entities: Iterable<Entity>, ctx: { dt: number }) => void;
  with: ComponentDef[];
  without: ComponentDef[];
}

export class ECSWorld {
  private nextCompId = 0;
  private nextEntityId = 1;
  private alive = new Set<EntityId>();
  private componentMap = new Map<number, ComponentDef>();
  private systems: SystemDef[] = [];
  private dirty = true;
  private cachedQuery: Map<number, Entity[]> = new Map();

  defineComponent<T>(id: string, factory?: () => T): ComponentDef {
    const f = factory ?? (() => null);
    const def: ComponentDef = { id: this.nextCompId++, factory: f as () => any, store: new Map() };
    Object.defineProperty(def, "name", { value: id, enumerable: false });
    this.componentMap.set(def.id, def);
    this.invalidate();
    return def;
  }

  createEntity(): Entity {
    const id = this.nextEntityId++;
    this.alive.add(id);
    return new Entity(this, id);
  }

  getEntity(id: EntityId): Entity | undefined {
    return this.alive.has(id) ? new Entity(this, id) : undefined;
  }

  removeEntity(id: EntityId) {
    this.alive.delete(id);
    this.invalidate();
    for (const comp of this.componentMap.values()) comp.store.delete(id);
  }

  // Query entities that have ALL of `comps`.
  query(...comps: ComponentDef[]): Entity[] {
    if (this.dirty) this.rebuildQueries();
    return this.match(comps);
  }

  defineSystem(
    fn: (entities: Iterable<Entity>, ctx: { dt: number }) => void,
    opts: { with?: ComponentDef[]; without?: ComponentDef[] } = {}
  ): void {
    this.systems.push({
      fn,
      with: opts.with ? [...opts.with] : [],
      without: opts.without ? [...opts.without] : [],
    });
  }

  step(dt: number) {
    for (const sys of this.systems) {
      const entities = this.match(sys.with);
      if (entities.length > 0 && sys.without.length > 0) {
        let write = 0;
        for (let i = 0; i < entities.length; i++) {
          const e = entities[i];
          if (!this.hasAny(e.id, sys.without)) {
            entities[write++] = e;
          }
        }
        entities.length = write;
      }
      sys.fn(entities, { dt });
    }
  }

  clear() {
    this.alive.clear();
    for (const comp of this.componentMap.values()) comp.store.clear();
    this.cachedQuery.clear();
    this.dirty = true;
  }

  // --- internals (used by Entity) ---

  addComponent(comp: ComponentDef, id: EntityId, value?: any) {
    const d = this.componentMap.get(comp.id)!;
    d.store.set(id, value === undefined ? d.factory() : value);
    this.invalidate();
  }

  getComponent(comp: ComponentDef, id: EntityId): any {
    return this.componentMap.get(comp.id)!.store.get(id);
  }

  hasComponent(comp: ComponentDef, id: EntityId): boolean {
    return this.componentMap.get(comp.id)!.store.has(id);
  }

  deleteComponent(comp: ComponentDef, id: EntityId) {
    this.componentMap.get(comp.id)!.store.delete(id);
    this.invalidate();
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
      if (ok) out.push(new Entity(this, id));
    }
    return out;
  }

  private rebuildQueries() {
    this.cachedQuery.clear();
    this.dirty = false;
  }

  private invalidate() {
    this.dirty = true;
    this.cachedQuery.clear();
  }
}

export function createWorld(): ECSWorld {
  return new ECSWorld();
}