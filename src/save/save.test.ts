import { test } from "node:test";
import assert from "node:assert/strict";
import {
  createMemoryDriver,
  createMirroredDriver,
  createSerializedDriver,
  type RawKvBackend,
} from "./driver.ts";
import {
  BALANCE_VERSION,
  CURRENT_VERSION,
  META_CORRUPT_BACKUP_KEY,
  META_KEY,
  runKey,
  SaveManager,
  type RunSnapshot,
} from "./saveManager.ts";
import { createSim } from "../sim/sim.ts";
import { buildContext } from "../sim/context.ts";
import { createStats } from "../sim/stats.ts";
import { placeTower, upgradeTower, cycleTargeting } from "../sim/build.ts";
import { placeBuilding } from "../sim/buildings.ts";
import { captureRunSnapshot, restoreRunFromSnapshot } from "../sim/saveState.ts";

function createRawMapBackend(failSet = false, failGet = false): RawKvBackend & { store: Map<string, string> } {
  const store = new Map<string, string>();
  return {
    store,
    async get(key) {
      if (failGet) throw new Error("get failed");
      return store.get(key) ?? null;
    },
    async set(key, value) {
      if (failSet) throw new Error("set failed");
      store.set(key, value);
    },
  };
}

test("driver: mirrored rev stamps prevent stale-primary rollback and tombstones prevent resurrection", async () => {
  const primary = createRawMapBackend();
  const mirror = createRawMapBackend();
  const driver = createSerializedDriver(createMirroredDriver(primary, mirror));

  await driver.set("k", "v1");
  // Simulate primary failing on v2 while mirror succeeds
  const failingPrimary: RawKvBackend = {
    get: primary.get,
    async set() {
      throw new Error("IDB quota");
    },
  };
  const degraded = createSerializedDriver(createMirroredDriver(failingPrimary, mirror));
  await degraded.set("k", "v2");

  // On next launch with both backends healthy, mirror's higher rev wins over stale primary v1
  assert.equal(await driver.get("k"), "v2");

  // Now remove() while primary fails -> tombstone in mirror must beat v1 in primary
  await degraded.remove("k");
  assert.equal(await driver.get("k"), null);
});

test("driver: throws when ALL storage backends fail on set/remove", async () => {
  const badPrimary = createRawMapBackend(true, false);
  const badMirror = createRawMapBackend(true, false);
  const driver = createSerializedDriver(createMirroredDriver(badPrimary, badMirror));

  await assert.rejects(() => driver.set("k", "v1"), /set failed/);
  await assert.rejects(() => driver.remove("k"), /set failed/);
});

test("driver: per-key write queue serializes concurrent operations", async () => {
  const order: string[] = [];
  const inner = {
    async get(key: string) {
      order.push(`get:${key}`);
      return null;
    },
    async set(_key: string, value: string) {
      await new Promise((r) => setTimeout(r, value === "first" ? 20 : 2));
      order.push(`set:${value}`);
    },
    async remove(key: string) {
      order.push(`remove:${key}`);
    },
  };
  const driver = createSerializedDriver(inner);
  await Promise.all([
    driver.set("run", "first"),
    driver.set("run", "second"),
    driver.remove("run"),
  ]);
  assert.deepEqual(order, ["set:first", "set:second", "remove:run"]);
});

test("SaveManager: future-version guard blocks load and prevents overwrite", async () => {
  const mem = createMemoryDriver();
  const futurePayload = JSON.stringify({
    version: CURRENT_VERSION + 1,
    data: { unlockedTowers: ["cannon"], settings: { sfxVolume: 0.2 } },
  });
  await mem.set(META_KEY, futurePayload);

  const sm = new SaveManager(mem);
  const res = await sm.loadMetaResult();
  assert.equal(res.status, "future-version");
  assert.equal(sm.isMetaWriteBlocked(), true);

  // Attempting to saveMeta must not clobber the newer save
  await sm.saveMeta({
    unlockedTowers: ["cannon"],
    upgrades: {},
    levelStars: { "plain-01": 3 },
    settings: {
      sfxVolume: 0.9,
      sfxMuted: false,
      musicVolume: 0.9,
      musicMuted: false,
      highQuality: true,
      language: "de",
    },
  });
  assert.equal(await mem.get(META_KEY), futurePayload);
});

test("SaveManager: corrupt meta is backed up instead of silently wiped", async () => {
  const mem = createMemoryDriver();
  await mem.set(META_KEY, "{not-valid-json");

  const sm = new SaveManager(mem);
  const res = await sm.loadMetaResult();
  assert.equal(res.status, "corrupt");
  assert.equal(await mem.get(META_CORRUPT_BACKUP_KEY), "{not-valid-json");
});

test("SaveManager: deep-merge migration preserves new nested settings fields", async () => {
  const mem = createMemoryDriver();
  await mem.set(
    META_KEY,
    JSON.stringify({
      version: 1,
      data: {
        unlockedTowers: ["cannon", "frost"],
        levelStars: { "plain-01": 2 },
        settings: { sfxVolume: 0.4 }, // missing language, musicMuted, highQuality
      },
    })
  );

  const sm = new SaveManager(mem);
  const res = await sm.loadMetaResult();
  assert.equal(res.status, "ok");
  assert.equal(res.meta.settings.sfxVolume, 0.4);
  assert.equal(res.meta.settings.musicVolume, 0.5);
  assert.equal(res.meta.settings.highQuality, true);
  assert.equal(res.meta.settings.language, "en");
  assert.deepEqual(res.meta.levelStars, { "plain-01": 2 });
});

test("SaveManager: TD1 transfer code round-trip with whitespace strip, checksum, and preserveLocalSettings", async () => {
  const memA = createMemoryDriver();
  const smA = new SaveManager(memA);
  await smA.saveMeta({
    unlockedTowers: ["cannon", "sniper", "frost"],
    upgrades: { cannon: 2 },
    levelStars: { "plain-01": 3, fire: 2 },
    settings: {
      sfxVolume: 0.25,
      sfxMuted: true,
      musicVolume: 0.1,
      musicMuted: false,
      highQuality: false,
      language: "de",
    },
  });

  const code = smA.exportMetaCode();
  assert.ok(code.startsWith("TD1:"));
  // Insert line breaks / spaces like chat apps do
  const messyCode = `${code.slice(0, 16)}\n  ${code.slice(16, 40)}\r\n${code.slice(40)} `;

  const memB = createMemoryDriver();
  const smB = new SaveManager(memB);
  await smB.saveMeta({
    unlockedTowers: ["cannon"],
    upgrades: {},
    levelStars: {},
    settings: {
      sfxVolume: 0.9,
      sfxMuted: false,
      musicVolume: 0.8,
      musicMuted: false,
      highQuality: true,
      language: "en",
    },
  });

  const imported = await smB.importMetaCode(messyCode);
  // Meta-only export (no live run passed) → run is null
  assert.equal(imported.run, null);
  assert.deepEqual(imported.meta.levelStars, { "plain-01": 3, fire: 2 });
  assert.deepEqual(imported.meta.upgrades, { cannon: 2 });
  // Local device settings preserved by default
  assert.equal(imported.meta.settings.highQuality, true);
  assert.equal(imported.meta.settings.language, "en");
  assert.equal(imported.meta.settings.sfxVolume, 0.9);

  // Tampered checksum rejected
  const tampered = `${code.slice(0, -1)}${code.endsWith("0") ? "1" : "0"}`;
  await assert.rejects(() => smB.importMetaCode(tampered), /checksum/i);
});

test("SaveManager: TD1 transfer code carries the active run (seed, rngState, towers, wave/gold/lives)", async () => {
  const memA = createMemoryDriver();
  const smA = new SaveManager(memA);
  await smA.saveMeta({
    unlockedTowers: ["cannon", "sniper", "frost"],
    upgrades: { cannon: 2 },
    levelStars: { fire: 2 },
    settings: {
      sfxVolume: 0.5,
      sfxMuted: false,
      musicVolume: 0.5,
      musicMuted: false,
      highQuality: true,
      language: "en",
    },
  });

  const run: RunSnapshot = {
    worldId: "plain-01",
    mapId: "plain-01",
    mapSeed: 424242,
    seedText: "424242",
    balanceVersion: BALANCE_VERSION,
    wave: 4,
    gold: 500,
    lives: 18,
    rngState: 123456789,
    towers: [
      {
        col: 3,
        row: 4,
        defId: "cannon",
        tier: 2,
        targeting: "first",
        critBonusChance: 0.1,
        critBonusBoost: 0.2,
      },
    ],
    buildings: [],
    critItems: { critChip: 2 },
    stats: createStats(),
    savedAt: Date.now(),
  };

  const code = smA.exportMetaCode(undefined, run);
  assert.ok(code.startsWith("TD1:"));

  const memB = createMemoryDriver();
  const smB = new SaveManager(memB);
  const imported = await smB.importMetaCode(code);

  // Meta came through
  assert.deepEqual(imported.meta.upgrades, { cannon: 2 });
  // Run came through with seed + rng + towers intact
  assert.ok(imported.run);
  assert.equal(imported.run.mapSeed, 424242);
  assert.equal(imported.run.seedText, "424242");
  assert.equal(imported.run.rngState, 123456789);
  assert.equal(imported.run.wave, 4);
  assert.equal(imported.run.gold, 500);
  assert.equal(imported.run.lives, 18);
  assert.equal(imported.run.towers.length, 1);
  assert.equal(imported.run.towers[0].defId, "cannon");
  assert.equal(imported.run.towers[0].tier, 2);
});

test("SaveManager + saveState: run snapshot capture/restore preserves towers, buildings, gold, wave, and rngState", async () => {
  const sim1 = createSim();
  const ctx1 = buildContext("plain-01", { gold: 500, lives: 18, seed: 424242 });
  ctx1.waveIndex = 4;
  ctx1.critItems = { critChip: 2 };

  // Find a valid buildable tile and a tile adjacent to path for a guard post
  let towerTile: [number, number] | null = null;
  let guardTile: [number, number] | null = null;
  for (let r = 0; r < ctx1.map.height; r++) {
    for (let c = 0; c < ctx1.map.width; c++) {
      const idx = r * ctx1.map.width + c;
      if (ctx1.map.tiles[idx] !== 0) continue;
      if (!towerTile) {
        towerTile = [c, r];
        continue;
      }
      if (!guardTile) {
        const res = placeBuilding(sim1, ctx1, c, r, "guard");
        if (res.ok) guardTile = [c, r];
      }
    }
  }
  assert.ok(towerTile, "expected a buildable tile");
  const placed = placeTower(sim1, ctx1, towerTile[0], towerTile[1], "cannon");
  assert.equal(placed.ok, true);
  upgradeTower(sim1, ctx1, placed.entity);
  cycleTargeting(sim1, placed.entity);

  // Advance RNG a few steps before checkpoint
  ctx1.rng.next();
  ctx1.rng.next();
  const expectedNext = [ctx1.rng.next(), ctx1.rng.next(), ctx1.rng.next()];

  // Capture at the exact state before those 3 rolls by restoring rngState first
  const sim1b = createSim();
  const ctx1b = buildContext("plain-01", { gold: 500, lives: 18, seed: 424242 });
  ctx1b.waveIndex = 4;
  ctx1b.critItems = { critChip: 2 };
  ctx1b.rng.next();
  ctx1b.rng.next();
  const p1b = placeTower(sim1b, ctx1b, towerTile[0], towerTile[1], "cannon");
  upgradeTower(sim1b, ctx1b, p1b.entity);
  cycleTargeting(sim1b, p1b.entity);
  if (guardTile) placeBuilding(sim1b, ctx1b, guardTile[0], guardTile[1], "guard");

  const snap = captureRunSnapshot(sim1b, ctx1b, "424242", BALANCE_VERSION);

  const mem = createMemoryDriver();
  const sm = new SaveManager(mem);
  await sm.saveRun(snap);

  const loaded = await sm.loadRunResult(snap.worldId);
  assert.equal(loaded.status, "ok");
  assert.ok(loaded.run);

  const sim2 = createSim();
  const ctx2 = buildContext(loaded.run.worldId, {
    gold: loaded.run.gold,
    lives: loaded.run.lives,
    seed: loaded.run.mapSeed,
    rngState: loaded.run.rngState,
  });
  restoreRunFromSnapshot(sim2, ctx2, loaded.run);

  assert.equal(ctx2.waveIndex, 4);
  assert.equal(ctx2.gold, ctx1b.gold);
  assert.equal(ctx2.lives, 18);
  assert.deepEqual(ctx2.critItems, { critChip: 2 });
  assert.deepEqual(
    [ctx2.rng.next(), ctx2.rng.next(), ctx2.rng.next()],
    expectedNext
  );
  assert.equal(sim2.world.query(sim2.comps.Tower).length, 1);
  if (guardTile) {
    assert.equal(sim2.world.query(sim2.comps.Building).length, 1);
    assert.ok(sim2.blockers.size >= 1);
  }
});

test("SaveManager: clearRun clears checkpoint so flushCheckpoint cannot resurrect it; balanceVersion mismatch returns incompatible", async () => {
  const mem = createMemoryDriver();
  const sm = new SaveManager(mem);

  const sim = createSim();
  const ctx = buildContext("plain-01", { gold: 200, lives: 20, seed: 123 });
  const snap = captureRunSnapshot(sim, ctx, "TDG", BALANCE_VERSION);

  sm.captureCheckpoint(snap);
  await sm.clearRun(snap.worldId);
  await sm.flushCheckpoint();
  assert.equal(await sm.loadRun(snap.worldId), null);

  // Stale balanceVersion -> incompatible
  await mem.set(
    runKey(snap.worldId),
    JSON.stringify({
      version: CURRENT_VERSION,
      data: { ...snap, balanceVersion: BALANCE_VERSION + 99 },
    })
  );
  const res = await sm.loadRunResult(snap.worldId);
  assert.equal(res.status, "incompatible");
  assert.equal(res.run, null);
});

test("SaveManager: per-world run slots are independent", async () => {
  const mem = createMemoryDriver();
  const sm = new SaveManager(mem);
  const snapFor = (worldId: string, wave: number): RunSnapshot => ({
    worldId,
    mapId: "plain-01",
    mapSeed: 424242,
    seedText: "424242",
    balanceVersion: BALANCE_VERSION,
    wave,
    gold: 200,
    lives: 20,
    rngState: 1234,
    towers: [],
    buildings: [],
    critItems: {},
    stats: createStats(),
    savedAt: 1700000000000,
  });

  await sm.saveRun(snapFor("plain-01", 3));
  await sm.saveRun(snapFor("fire", 7));

  const a = await sm.loadRun("plain-01");
  const b = await sm.loadRun("fire");
  assert.ok(a);
  assert.ok(b);
  assert.equal(a.wave, 3);
  assert.equal(b.wave, 7);

  // Clearing one world's slot must not touch the other.
  await sm.clearRun("plain-01");
  assert.equal(await sm.loadRun("plain-01"), null);
  const b2 = await sm.loadRun("fire");
  assert.ok(b2);
  assert.equal(b2.wave, 7);
});
