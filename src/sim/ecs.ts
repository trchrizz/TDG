// A tiny, allocation-conscious ECS (SoA-ish) for the headless sim.
//
// The plan allows "bitECS or custom SoA arrays". A minimal custom ECS keeps
// the sim dependency-free, deterministic, and gives exact control over the
// query/step path so 500+ enemies stay under the per-tick budget.
//
// API (intentionally close to bitECS):
//   const world = createWorld();
//   const Pos = world.defineComponent("Position", () => ({ x: 0, y: 0 }));
//   const e = world.createEntity();
//   e.add(Pos, { x: 1, y: 1 });
//   e.get(Pos); e.has(Pos); e.delete(Pos); e.delete(); e.id;
//   world.query(Pos, Vel);            // -> iterable of matching entities
//   world.getEntity(id);
//   world.defineSystem(fn, { with: [Pos, Vel], without: [Dead] });
//   world.step(dt);                   // runs systems in registration order
//   world.clear();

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
  private componentMap = new Map<number, ComponentDef>();
  private systems: SystemDef[] = [];
  private dirty = true;
  private cachedQuery: Map<number, Entity[]> = new Map();

  defineComponent<T>(id: string, factory?: () => T): ComponentDef {
    const f = factory ?? (() => null);
    const def: ComponentDef = { id: this.nextCompId++, factory: f as () => any, store: new Map() };
    // Tag for debugging; the numeric id is what queries key on.
    Object.defineProperty(def, "name", { value: id, enumerable: false });
    this.invalidate();
    return def;
  }

  createEntity(): Entity {
    const id = this.nextEntityId++;
    return new Entity(this, id);
  }

  getEntity(id: EntityId): Entity | undefined {
    for (const comp of this.componentMap.values()) {
      if (comp.store.has(id)) return new Entity(this, id);
    }
    return undefined;
  }

  removeEntity(id: EntityId) {
    this.invalidate();
    for (const comp of this.componentMap.values()) comp.store.delete(id);
  }

  // Query entities that have ALL of `comps` and NONE of `without`.
  query(...comps: ComponentDef[]): Entity[] {
    if (this.dirty) this.rebuildQueries();
    return this.match(comps);
  }

  defineSystem(fn: (entities: Iterable<Entity>, ctx: { dt: number }) => void, opts: { with?: ComponentDef[]; without?: ComponentDef[] } = {}): void {
    this.systems.push({
      fn,
      with: opts.with ?? [],
      without: opts.without ?? [],
    });
  }

  step(dt: number) {
    for (const sys of this.systems) {
      const entities = this.match(sys.with);
      let filtered: Entity[] | null = null;
      if (sys.without.length) {
        filtered = [];
        for (const e of entities) if (!this.hasAll(e, sys.without)) filtered.push(e);
      }
      sys.fn(filtered ?? entities, { dt });
    }
  }

  clear() {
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

  private hasAll(e: Entity, comps: ComponentDef[]): boolean {
    for (const c of comps) if (!e.has(c)) return false;
    return true;
  }

  private match(comps: ComponentDef[]): Entity[] {
    if (comps.length === 0) return [];
    // Start from the smallest component store, intersect with the rest.
    comps = [...comps].sort((a, b) => a.store.size - b.store.size);
    const first = comps[0].store;
    const rest = comps.slice(1);
    const out: Entity[] = [];
    for (const id of first.keys()) {
      let ok = true;
      for (let i = 0; i < rest.length; i++) {
        if (!rest[i].store.has(id)) {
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
