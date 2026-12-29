#!/usr/bin/env python3
"""
Victory sequence: patches the files that are not shipped as full replacements.

    python apply_victory_patches.py <project root>          # folder that contains src/ and index.html
    python apply_victory_patches.py <project root> --check  # only report, change nothing

Every edit looks for an exact anchor. If an anchor is missing or ambiguous, THAT EDIT is skipped and
reported (nothing is guessed). Re-running is safe: finished edits are detected and skipped.
A <file>.bak is written before the first change of each file. Windows line endings are preserved.
"""
import re
import sys
import pathlib

args = [a for a in sys.argv[1:] if not a.startswith("--")]
ROOT = pathlib.Path(args[0] if args else ".")
CHECK = "--check" in sys.argv
RESULTS = []


class File:
    def __init__(self, rel):
        self.rel = rel
        self.path = ROOT / rel
        raw = self.path.read_bytes().decode("utf-8")
        self.crlf = "\r\n" in raw
        self.text = raw.replace("\r\n", "\n")
        self.orig = self.text

    def log(self, status, name):
        RESULTS.append((status, self.rel, name))

    def _ok(self, name, marker, anchor, count):
        if marker and marker in self.text:
            self.log("skip (already done)", name)
            return False
        n = self.text.count(anchor) if count is None else count
        if n != 1:
            self.log("FAILED (anchor found %d times)" % n, name)
            return False
        return True

    def replace(self, name, old, new, marker):
        if self._ok(name, marker, old, None):
            self.text = self.text.replace(old, new, 1)
            self.log("ok", name)

    def after(self, name, anchor, add, marker):
        if self._ok(name, marker, anchor, None):
            self.text = self.text.replace(anchor, anchor + add, 1)
            self.log("ok", name)

    def before(self, name, anchor, add, marker):
        if self._ok(name, marker, anchor, None):
            self.text = self.text.replace(anchor, add + anchor, 1)
            self.log("ok", name)

    def after_regex(self, name, pattern, add, marker):
        if marker and marker in self.text:
            self.log("skip (already done)", name)
            return
        found = list(re.finditer(pattern, self.text, re.M))
        if len(found) != 1:
            self.log("FAILED (pattern found %d times)" % len(found), name)
            return
        end = found[0].end()
        self.text = self.text[:end] + add + self.text[end:]
        self.log("ok", name)

    def add_import(self, name, line, marker):
        """after the last top-level import statement (or at the top)"""
        if marker in self.text:
            self.log("skip (already done)", name)
            return
        imports = list(re.finditer(r'^import\b[^;]*?["\'][^"\']+["\'];[ \t]*$', self.text, re.M))
        pos = imports[-1].end() + 1 if imports else 0
        self.text = self.text[:pos] + line + "\n" + self.text[pos:]
        self.log("ok", name)

    def cut(self, name, start, end, new, marker):
        if marker and marker in self.text:
            self.log("skip (already done)", name)
            return
        if self.text.count(start) != 1 or self.text.count(end) != 1:
            self.log("FAILED (start x%d, end x%d)" % (self.text.count(start), self.text.count(end)), name)
            return
        i = self.text.index(start)
        j = self.text.index(end) + len(end)
        if j <= i:
            self.log("FAILED (end before start)", name)
            return
        self.text = self.text[:i] + new + self.text[j:]
        self.log("ok", name)

    def save(self):
        if self.text == self.orig or CHECK:
            return
        bak = self.path.with_name(self.path.name + ".bak")
        if not bak.exists():
            bak.write_bytes(self.path.read_bytes())
        out = self.text.replace("\n", "\r\n") if self.crlf else self.text
        self.path.write_bytes(out.encode("utf-8"))


def patch(rel, fn):
    if not (ROOT / rel).exists():
        RESULTS.append(("FAILED (file not found)", rel, "-"))
        return
    f = File(rel)
    fn(f)
    f.save()


# --------------------------------------------------------------------------- mountains.ts
def mountains(f):
    f.add_import("import cave", 'import { buildCaveGate } from "./cave.ts";', "buildCaveGate } from")
    f.after(
        "flank list",
        "  const foothills: Array<{ x: number; z: number; r: number }> = [];",
        "\n  // flanking cave peaks: separate meshes (cave.ts) so they can slide when the cave collapses\n"
        "  const flankPeaks: Array<{ geo: THREE.BufferGeometry; x: number; y: number; z: number }> = [];",
        "const flankPeaks",
    )
    f.replace(
        "flank peaks leave the merged mesh",
        "      mountainParts.push(flank);",
        "      flankPeaks.push({ geo: flank, x: fx, y: offset.y, z: fz });",
        "flankPeaks.push(",
    )
    # the foothill entry of the flanks (trees would float once the peaks slide away)
    f.replace(
        "no trees on the flank peaks",
        "      flankPeaks.push({ geo: flank, x: fx, y: offset.y, z: fz });\n      foothills.push({ x: fx, z: fz, r: 1.3 });",
        "      flankPeaks.push({ geo: flank, x: fx, y: offset.y, z: fz });",
        None,
    ) if "      foothills.push({ x: fx, z: fz, r: 1.3 });" in f.text else f.log("skip (nothing to do)", "no trees on the flank peaks")
    f.cut(
        "cave block -> cave.ts",
        "  // 2. Open Hollow Cave",
        "  group.add(caveGroup);\n  return group;\n}",
        "  // 2. Open Hollow Cave: collapsible pieces (cave.ts); handle exposed for the victory sequence\n"
        "  const cave = buildCaveGate({ x: caveX, z: caveZ, yaw: caveYaw, flanks: flankPeaks });\n"
        "  group.add(cave.group);\n"
        "  group.userData.cave = cave;\n"
        "  return group;\n}",
        "group.userData.cave",
    )


# --------------------------------------------------------------------------- scene.ts
def scene(f):
    f.add_import("import cave type", 'import type { CaveGate } from "./cave.ts";', "type { CaveGate }")
    f.after_regex(
        "Scene interface",
        r"^export interface Scene \{$",
        """
  /** Victory: the spawn cave collapses and seals the entrance (resetCave on restart). */
  startCaveCollapse: () => void;
  resetCave: () => void;
  readonly caveCollapsing: boolean;
  /** world position of the cave mouth (camera target) */
  caveWorld: THREE.Vector3;
  /** 0..1: the spawn vortex pinches shut; above 1 it is gone */
  setCavePull: (p: number) => void;
  /** 0..1 victory celebration: pillar of light above the beacon */
  setCelebrate: (v: number, time: number) => void;
  /** birds circle over the beacon instead of flying through */
  setBirdsCelebrate: (on: boolean) => void;
  /** cave collapse impacts, strength 0..1 (camera shake) */
  onCaveImpact?: (strength: number) => void;""",
        "startCaveCollapse: () => void;",
    )
    f.replace(
        "keep the cave handle",
        "  root.add(buildBackMountainsAndCave(map, river.riverColsAtNorth));",
        "  const backGroup = buildBackMountainsAndCave(map, river.riverColsAtNorth);\n"
        "  root.add(backGroup);\n"
        "  const cave = backGroup.userData.cave as CaveGate;",
        "const cave = backGroup.userData.cave",
    )
    f.after(
        "Scene API",
        "    shrineWorld: new THREE.Vector3(bx, 0, bz),",
        """
    caveWorld: cave.world,
    startCaveCollapse: () => cave.startCollapse(),
    resetCave: () => {
      cave.reset();
      spawnVortex.setPull(0);
      spawnVortex.setIntensity(1);
    },
    get caveCollapsing() {
      return cave.collapsing;
    },
    setCavePull: (p: number) => {
      spawnVortex.setPull(Math.min(1, p));
      spawnVortex.setIntensity(p >= 1.0 ? 0 : 1);
    },
    setCelebrate: (v: number, time: number) => tower.setCelebrate(v, time),
    setBirdsCelebrate: (on: boolean) => ambient.setCelebrate(on, bx, bz),""",
        "caveWorld: cave.world",
    )
    f.after(
        "update the cave",
        "      tower.updateCollapse(dt ?? 1 / 60);",
        "\n      cave.update(dt ?? 1 / 60);",
        "cave.update(dt",
    )
    f.before(
        "cave dust + shake",
        "  return sceneApi;",
        """  cave.setImpactHandler((kind, x, y, z, s) => {
    if (kind === "brk") collapseFx?.brk(x, y, z, s * 0.9);
    else collapseFx?.land(x, y, z, s * 0.9);
    sceneApi.onCaveImpact?.(kind === "land" ? s : s * 0.3);
  });
""",
        "cave.setImpactHandler",
    )


# --------------------------------------------------------------------------- ambient.ts
def ambient(f):
    f.after(
        "Flock orbit state",
        "interface Flock {",
        "\n  orb?: { a: number; r: number; rt: number; alt: number; altT: number; w: number };",
        "orb?: {",
    )
    f.after(
        "Birds: orbit mode",
        "export class Birds {",
        """
  // victory: flocks circle above a point instead of flying through
  private circle: { x: number; z: number } | null = null;

  setCelebrate(on: boolean, x = 0, z = 0) {
    this.circle = on ? { x, z } : null;
  }

  private orbit(f: Flock, dt: number) {
    const c = this.circle!;
    if (!f.orb) {
      if (!f.active) this.spawn(f); // sets up the formation, far away: it spirals in from there
      const dx = f.x - c.x;
      const dz = f.z - c.z;
      f.orb = {
        a: Math.atan2(dz, dx),
        r: Math.hypot(dx, dz),
        rt: f.far ? rnd(6.5, 9) : rnd(2.8, 4.4),
        alt: f.alt,
        altT: f.far ? rnd(8, 11) : rnd(3.8, 5.6),
        w: (f.far ? 0.32 : 0.62) * (Math.random() < 0.5 ? -1 : 1),
      };
    }
    const o = f.orb;
    const k = Math.min(1, dt * 0.7);
    o.r += (o.rt - o.r) * k;
    o.alt += (o.altT - o.alt) * k;
    o.a += o.w * dt;
    const sgn = Math.sign(o.w);
    f.x = c.x + Math.cos(o.a) * o.r;
    f.z = c.z + Math.sin(o.a) * o.r;
    f.dirX = -Math.sin(o.a) * sgn;
    f.dirZ = Math.cos(o.a) * sgn;
    f.alt = o.alt;
    f.travelled = 0; // after the party it flies off along its tangent
  }
""",
        "private orbit(f: Flock",
    )
    f.replace(
        "Birds: movement uses orbit mode",
        """      if (!f.active) {
        f.delay -= dt;
        if (f.delay <= 0) this.spawn(f);
        else continue;
      }
      f.x += f.dirX * f.speed * dt;
      f.z += f.dirZ * f.speed * dt;
      f.travelled += f.speed * dt;
      if (f.travelled > f.total) {
        f.active = false;
        f.delay = f.far ? rnd(8, 22) : rnd(5, 16);
        for (let k = 0; k < f.n; k++) this.hide(f.slot + k);
        continue;
      }
""",
        """      if (this.circle) {
        this.orbit(f, dt);
      } else {
        f.orb = undefined;
        if (!f.active) {
          f.delay -= dt;
          if (f.delay <= 0) this.spawn(f);
          else continue;
        }
        f.x += f.dirX * f.speed * dt;
        f.z += f.dirZ * f.speed * dt;
        f.travelled += f.speed * dt;
        if (f.travelled > f.total) {
          f.active = false;
          f.delay = f.far ? rnd(8, 22) : rnd(5, 16);
          for (let k = 0; k < f.n; k++) this.hide(f.slot + k);
          continue;
        }
      }
""",
        "this.orbit(f, dt);",
    )
    f.after_regex(
        "Ambient.setCelebrate",
        r"^export class Ambient \{$",
        """
  /** victory: birds circle above (x, z) */
  setCelebrate(on: boolean, x: number, z: number) {
    this.birds.setCelebrate(on, x, z);
  }
""",
        "victory: birds circle above (x, z)",
    )


# --------------------------------------------------------------------------- npcs.ts
def npcs(f):
    f.after("shader attribute", "attribute float aPose;", "\nattribute float aCheer;", "attribute float aCheer;")
    f.replace(
        "shader: cheer overrides sitting",
        "float pose = aPose; // 0 = standing, 1 = seated by the fire (fire thrower)",
        "float cheer = aCheer;\nfloat pose = aPose * (1.0 - cheer); // 0 = standing, 1 = seated by the fire (fire thrower)",
        "float cheer = aCheer;",
    )
    f.before(
        "shader: jump + arms up",
        "// Root step-in on strike",
        """// === CHEER (victory / milestone): hop with both arms thrown up ===
if (cheer > 0.001) {
  float jp = abs(sin(ph * 3.2));
  if (abs(aPart - 2.0) < 0.1 || abs(aPart - 5.0) < 0.1) {
    transformed = rotX(transformed, vec3(0.18, 0.47, 0.0), (-3.0 + 0.3 * sin(ph * 6.0)) * cheer);
  } else if (abs(aPart - 3.0) < 0.1) {
    transformed = rotX(transformed, vec3(-0.18, 0.47, 0.0), (-3.0 + 0.3 * sin(ph * 6.0 + 1.7)) * cheer);
  }
  if (aPart > 0.5) transformed = rotX(transformed, vec3(0.0, 0.26, 0.0), -0.12 * cheer * jp);
  transformed.y += jp * 0.2 * cheer;
}

""",
        "=== CHEER (victory",
    )
    f.replace("shader cache key", 'mat.customProgramCacheKey = () => "allyfleet-v3";', 'mat.customProgramCacheKey = () => "allyfleet-v4";', '"allyfleet-v4"')
    f.after("cheer attribute field", "  private poseAttr: THREE.InstancedBufferAttribute;", "\n  private cheerAttr: THREE.InstancedBufferAttribute;", "private cheerAttr")
    f.after(
        "cheer attribute",
        '    geo.setAttribute("aPose", this.poseAttr);',
        "\n\n    this.cheerAttr = new THREE.InstancedBufferAttribute(new Float32Array(requested), 1);\n"
        "    this.cheerAttr.setUsage(THREE.DynamicDrawUsage);\n"
        '    geo.setAttribute("aCheer", this.cheerAttr);',
        'geo.setAttribute("aCheer"',
    )
    f.after("cheer state fields", "  private pose: Float32Array;\n  private poseGoal: Float32Array;", "\n  private cheer: Float32Array;\n  private cheerGoal: Float32Array;", "private cheerGoal")
    f.after(
        "cheer state arrays",
        "    this.pose = new Float32Array(requested);\n    this.poseGoal = new Float32Array(requested);",
        "\n    this.cheer = new Float32Array(requested);\n    this.cheerGoal = new Float32Array(requested);",
        "this.cheerGoal = new Float32Array",
    )
    f.after("write cheer", "    this.poseAttr.array[slot] = this.pose[slot];", "\n    this.cheerAttr.array[slot] = this.cheer[slot];\n    this.cheerAttr.needsUpdate = true;", "this.cheerAttr.array[slot]")
    f.after(
        "ease cheer",
        "    this.pose[slot] += Math.max(-pStep, Math.min(pStep, this.poseGoal[slot] - this.pose[slot]));",
        "\n    const cStep = dt / 0.25;\n    this.cheer[slot] += Math.max(-cStep, Math.min(cStep, this.cheerGoal[slot] - this.cheer[slot]));",
        "const cStep",
    )
    f.after("reset on spawn", "      this.pose[slot] = this.poseGoal[slot] = 0;", "\n      this.cheer[slot] = this.cheerGoal[slot] = 0;", "this.cheer[slot] = this.cheerGoal[slot] = 0;")
    f.before(
        "AllyBatch.setCheer",
        "  setSitting(id: number, sit: boolean) {\n    const slot = this.indexById.get(id);",
        """  setCheer(id: number, on: boolean) {
    const slot = this.indexById.get(id);
    if (slot !== undefined) this.cheerGoal[slot] = on ? 1 : 0;
  }

""",
        "this.cheerGoal[slot] = on",
    )
    f.after(
        "AllyFleet.setCheer",
        "  setSitting(id: number, sit: boolean) {\n    this.idToBatch.get(id)?.setSitting(id, sit);\n  }",
        """

  /** Victory / milestone: hop and cheer with both arms up. */
  setCheer(id: number, on: boolean) {
    this.idToBatch.get(id)?.setCheer(id, on);
  }""",
        "this.idToBatch.get(id)?.setCheer",
    )


# --------------------------------------------------------------------------- entitySync.ts
def entity(f):
    f.add_import("snapshot type", 'import type { SimSnapshot as VictorySnap } from "../data/types.ts";', "SimSnapshot as VictorySnap")
    f.after(
        "victory fields",
        "  private prevRecoil = new Map<number, number>();",
        "\n  // victory sequence (read by Game): last snapshot, where the last enemy fell, cheering flag\n"
        "  private lastSnap: VictorySnap | null = null;\n"
        "  private lastDeath: { x: number; z: number } | null = null;\n"
        "  private cheering = false;",
        "private lastSnap",
    )
    f.before(
        "remember snapshot + last death",
        "    this.syncEnemies(snap, dt);",
        """    this.lastSnap = snap;
    // where did the last enemy fall? (victory kill-cam; read BEFORE syncEnemies forgets the enemy)
    for (const d of snap.deaths) {
      const dd = d as { id?: number; enemyId?: number; x?: number; z?: number };
      const meta = this.prevEnemyMeta.get(dd.id ?? dd.enemyId ?? -1);
      const x = dd.x ?? meta?.x;
      const z = dd.z ?? meta?.z;
      if (x !== undefined && z !== undefined) this.lastDeath = { x, z };
    }
""",
        "where did the last enemy fall?",
    )
    f.before("NPCs cheer", "    this.npcSeen.clear();", "    for (const n of snap.npcs) this.allyFleet.setCheer(n.id, this.cheering);\n", "this.allyFleet.setCheer(")
    f.before(
        "public victory API",
        "  // Damage-popup accessibility settings",
        """  // --- victory sequence API (used by Game) ---
  getSnapshot(): VictorySnap | null {
    return this.lastSnap;
  }

  getLastDeath(): { x: number; z: number } | null {
    return this.lastDeath;
  }

  setCheering(on: boolean) {
    this.cheering = on;
  }

  /** every tower hops once (re-uses the level-up spring) */
  popTowers() {
    if (!this.lastSnap) return;
    for (const t of this.lastSnap.towers) this.levelPop.set(t.id, 0);
  }

""",
        "getLastDeath()",
    )


# --------------------------------------------------------------------------- main.tsx
def main(f):
    f.before(
        "milestone banner hook",
        "  const tick = () => {",
        "  game.onMilestone = (wave) => useUI.getState().showBanner(`Wave ${wave} cleared!`);\n",
        "game.onMilestone",
    )
    f.before(
        "victory flags in tick",
        "    requestAnimationFrame(tick);\n  };\n  tick();",
        """    // victory: wave controls close at once, the screen waits for the choreography
    const ended = ctx.victory || ctx.lives <= 0;
    const won = ctx.victory && game.isVictorySequenceDone();
    const ui = useUI.getState();
    if (ui.ended !== ended || ui.victory !== won) ui.setEnded(ended, won);
""",
        "ui.setEnded(ended, won)",
    )
    f.after(
        "reset flags on a new run",
        "useUI.getState().setStats(ctx.gold, ctx.lives, ctx.waveIndex, ctx.betweenWaves, false);",
        "\n    useUI.getState().setEnded(false, false);",
        "useUI.getState().setEnded(false, false);",
    )


# --------------------------------------------------------------------------- store.ts
def store(f):
    f.after(
        "state types",
        "  gameOver: boolean;",
        "\n  // victory sequence\n"
        "  ended: boolean; // run is over (defeat or victory): wave controls are closed\n"
        "  victory: boolean; // show the victory screen\n"
        "  banner: string | null; // milestone banner\n"
        "  setEnded: (ended: boolean, victory: boolean) => void;\n"
        "  showBanner: (text: string, ms?: number) => void;",
        "setEnded: (ended: boolean",
    )
    f.after(
        "initial state + actions",
        "  gameOver: false,",
        "\n  ended: false,\n"
        "  victory: false,\n"
        "  banner: null,\n"
        "  setEnded: (ended, victory) => set({ ended, victory }),\n"
        "  showBanner: (text, ms = 3500) => {\n"
        "    set({ banner: text });\n"
        "    setTimeout(() => set((s) => (s.banner === text ? { banner: null } : {})), ms);\n"
        "  },",
        "banner: null,",
    )


# --------------------------------------------------------------------------- hud.tsx
def hud(f):
    if "const victory = useStore(" not in f.text:
        found = re.findall(r"^([ \t]*)(const showNextWave =[^\n]*);$", f.text, re.M)
        if len(found) == 1:
            indent, stmt = found[0]
            f.text = f.text.replace(
                indent + stmt + ";",
                f"{indent}const ended = useStore((s) => s.ended);\n"
                f"{indent}const victory = useStore((s) => s.victory);\n"
                f"{indent}const banner = useStore((s) => s.banner);\n"
                f"{indent}{stmt} && !ended;",
                1,
            )
            f.log("ok", "selectors + next-wave button")
        else:
            f.log("FAILED (showNextWave line found %d times)" % len(found), "selectors + next-wave button")
    else:
        f.log("skip (already done)", "selectors + next-wave button")
    f.before(
        "victory screen + banner",
        "      {/* Game Over Modal */}",
        """      {banner && <div id="milestone-banner">{banner}</div>}

      {/* Victory Modal */}
      {victory && (
        <div id="gameover" className="victory">
          <div className="gameover-card">
            <div className="gameover-title">Victory!</div>
            <p>The cave is sealed. You survived wave {stats.waveIndex}.</p>
            <div className="gameover-actions">
              <button id="gameover-menu" type="button" onClick={() => openMenu()}>
                Main menu
              </button>
              <button id="restart" type="button" onClick={() => restart()}>
                Play again
              </button>
            </div>
          </div>
        </div>
      )}

""",
        "{/* Victory Modal */}",
    )


# --------------------------------------------------------------------------- index.html
def html(f):
    f.before(
        "victory + banner CSS",
        "/* --- Game Over Modal --- */",
        """/* --- Victory / milestone --- */
      #gameover { animation: gameoverFade 0.9s ease both; }
      @keyframes gameoverFade { from { opacity: 0; } to { opacity: 1; } }
      #gameover.victory .gameover-title { color: #ffd76a; text-shadow: 0 0 18px rgba(255, 190, 80, 0.65); }
      #milestone-banner {
        position: fixed; top: 18%; left: 50%; transform: translateX(-50%); z-index: 40;
        padding: 10px 22px; border-radius: 12px; background: rgba(20, 24, 40, 0.8); color: #ffd76a;
        font: 800 22px system-ui, sans-serif; letter-spacing: 0.04em; pointer-events: none;
        white-space: nowrap; animation: bannerIn 3.5s ease both;
      }
      @keyframes bannerIn {
        0% { opacity: 0; transform: translate(-50%, -12px) scale(0.9); }
        10%, 85% { opacity: 1; transform: translate(-50%, 0) scale(1); }
        100% { opacity: 0; }
      }
      body.cinematic #milestone-banner { display: none; }

      """,
        "#milestone-banner {",
    )


patch("src/render/mountains.ts", mountains)
patch("src/render/scene.ts", scene)
patch("src/render/ambient.ts", ambient)
patch("src/render/npcs.ts", npcs)
patch("src/render/entitySync.ts", entity)
patch("src/main.tsx", main)
patch("src/ui/store.ts", store)
patch("src/ui/hud.tsx", hud)
patch("index.html", html)

width = max(len(r[1]) for r in RESULTS) if RESULTS else 10
for status, rel, name in RESULTS:
    print(f"{rel:<{width}}  {name:<38} {status}")
failed = [r for r in RESULTS if r[0].startswith("FAILED")]
print(f"\n{'CHECK ONLY - nothing written. ' if CHECK else ''}{len(RESULTS) - len(failed)} fine, {len(failed)} failed.")
sys.exit(1 if failed else 0)
