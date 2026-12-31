
Step 1 moved to Docs/Done/pause-menu.md

Audio section: you can build it now. Later, the applyAudioSettings stub just becomes audio.setSettings(audio) from the V2 section below (rename the parameter so it doesn't shadow the engine).


STEP 2:
i found some old notice "**Audio:** Web Audio/Howler SFX pools + polyphony rate-limiting " any usefull insigfht for that?

That note is pointing directly at the #1 audio failure mode in Tower Defense games: sound stacking. With dozens of enemies, multiple towers firing, and x3 speed, playing one sound per shot/hit/death turns your audio into harsh clipping noise and causes stutter on mobile WebViews.

1. Web Audio API vs. Howler.js (Which to Pick)
You don't strictly need Howler for TDG—and understanding why clears up what "pooling" actually means in modern browsers:

Option	Best For	Pooling Reality	Trade-off
Raw Web Audio API	Recommended for TDG SFX (zero deps, instant unlock, tight pitch/bus control)	You cache decoded AudioBuffers once; AudioBufferSourceNodes are single-use and ultra-cheap (no node pool needed).	Large music files decode fully into RAM if loaded via decodeAudioData.
Howler.js	Quick setup if you want audio sprites or built-in HTML5 fallback	Uses Web Audio under the hood (html5: false) and manages its own internal sound pool automatically.	Adds a dependency; extra abstraction layer if you already want custom bus routing/compressors.
Hybrid (Best Low-RAM Setup)	Mobile/APK builds with multi-minute music loops	Raw Web Audio for SFX + a single streaming HTML5 `<audio>` element (with .loop = true and .volume) for music.	Zero extra packages, low RAM footprint, instant zero-latency SFX.
2. What "Polyphony Rate-Limiting" Means in Practice
These three guards stop audio mud even during chaotic Wave 20 bursts:

Per-sound cooldown (wall-clock, NOT sim dt): Track lastPlayedAt using performance.now() so switching to x3 speed doesn't trigger sounds 3× faster. Typical floors for TD:

High-frequency hits / splash / burn ticks: 60–90 ms

Tower shots: 50–80 ms

Enemy death pops / gold ticks: 40–70 ms

Melee vs. NPC clashes: 70–100 ms

(Result: 8 enemies hit by one Cannon blast produce 1 clean boom, not 8 stacked booms.)

Per-sound voice cap: Track active instances per SFX ID and refuse new ones above the cap (e.g., max 2–3 concurrent Cannon booms, 3–4 hits, 2 Frost shatters, 1 Wave horn).

Global voice cap + Priority: Cap total simultaneous SFX around 12–16 voices so mobile speakers don't distort. Separate priorities:

High (bypass low-priority cap): UI clicks, Build/Upgrade/Sell, Wave Start/Clear horn, Beacon hit, Defeat.

Low (rate-limited heavily): Shots, hits, deaths, melee slashes.

3. Three Extra Tricks That Make TD Audio Feel Polished
Micro pitch & volume jitter: Vary playbackRate by ±6%–10% (0.93–1.07) and gain by ±10% on every repeated shot or hit. Without this, even rate-limited sounds produce an annoying robotic "machine-gun" buzz.

Master SFX Limiter (DynamicsCompressorNode): Route sfxGain → compressor → destination. Even when several different high-priority and low-priority sounds legitimately fire together, the compressor catches peaks automatically so nothing clips.

Skip spawning while suspended or muted: If audioCtx.state !== "running" or gain is 0, return immediately—never trigger nodes while muted or backgrounded, or queued bursts can dump awkwardly on resume.

4. Minimal Drop-In Architecture (src/audio/audio.ts)
This plugs directly into the applyAudioSettings() stub you already added in src/main.tsx (sfxVolume, sfxMuted, musicVolume, musicMuted):   
main.tsx
+ 1

TypeScript
export interface SfxOptions {
  volume?: number;       // base gain multiplier (0..1+)
  cooldownMs?: number;   // min wall-clock gap before this SFX can play again
  maxVoices?: number;    // max simultaneous copies of this SFX
  pitchJitter?: number;  // e.g. 0.08 => random playbackRate 0.92..1.08
  priority?: "low" | "high";
}

export class AudioEngine {
  private ctx: AudioContext | null = null;
  private sfxGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private musicEl: HTMLAudioElement | null = null;

  private buffers = new Map<string, AudioBuffer>();
  private lastPlayed = new Map<string, number>();
  private activePerId = new Map<string, number>();
  private totalActive = 0;

  private readonly maxGlobalVoices = 14;
  private sfxVol = 0.8;
  private sfxMuted = false;
  private musicVol = 0.5;
  private musicMuted = false;

  /** Call once from the first pointerdown / keydown gesture (required on mobile WebViews). */
  unlock() {
    if (!this.ctx) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new Ctx();
      this.sfxGain = this.ctx.createGain();
      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -10;
      this.compressor.knee.value = 12;
      this.compressor.ratio.value = 8;

      this.sfxGain.connect(this.compressor);
      this.compressor.connect(this.ctx.destination);
      this.applySfxGain(true);
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    if (this.musicEl && this.musicEl.paused && !this.musicMuted && this.musicVol > 0) {
      void this.musicEl.play().catch(() => {});
    }
  }

  async loadSfx(id: string, url: string) {
    if (!this.ctx) return;
    const res = await fetch(url);
    const data = await res.arrayBuffer();
    this.buffers.set(id, await this.ctx.decodeAudioData(data));
  }

  setSettings(sfxVolume: number, sfxMuted: boolean, musicVolume: number, musicMuted: boolean) {
    this.sfxVol = sfxVolume;
    this.sfxMuted = sfxMuted;
    this.musicVol = musicVolume;
    this.musicMuted = musicMuted;
    this.applySfxGain(false);
    if (this.musicEl) this.musicEl.volume = musicMuted ? 0 : musicVolume;
  }

  private applySfxGain(immediate: boolean) {
    if (!this.ctx || !this.sfxGain) return;
    const target = this.sfxMuted ? 0 : this.sfxVol;
    const now = this.ctx.currentTime;
    if (immediate) this.sfxGain.gain.setValueAtTime(target, now);
    // 15 ms ramp prevents audible clicks/pops while dragging the volume slider.
    else this.sfxGain.gain.setTargetAtTime(target, now, 0.015);
  }

  play(id: string, opts: SfxOptions = {}) {
    if (!this.ctx || !this.sfxGain || this.ctx.state !== "running") return;
    if (this.sfxMuted || this.sfxVol <= 0.001) return;

    const buf = this.buffers.get(id);
    if (!buf) return;

    const nowMs = performance.now();
    const cooldown = opts.cooldownMs ?? 60;
    if (nowMs - (this.lastPlayed.get(id) ?? -Infinity) < cooldown) return;

    const active = this.activePerId.get(id) ?? 0;
    if (active >= (opts.maxVoices ?? 3)) return;

    // Reserve a couple of voice slots exclusively for high-priority cues.
    const cap = opts.priority === "high" ? this.maxGlobalVoices : this.maxGlobalVoices - 3;
    if (this.totalActive >= cap) return;

    const src = this.ctx.createBufferSource();
    src.buffer = buf;

    const jitter = opts.pitchJitter ?? 0;
    if (jitter > 0) src.playbackRate.value = 1 + (Math.random() * 2 - 1) * jitter;

    const gain = this.ctx.createGain();
    const vol = (opts.volume ?? 1) * (jitter > 0 ? 0.92 + Math.random() * 0.16 : 1);
    gain.gain.value = vol;

    src.connect(gain);
    gain.connect(this.sfxGain);

    this.lastPlayed.set(id, nowMs);
    this.activePerId.set(id, active + 1);
    this.totalActive++;

    src.onended = () => {
      this.activePerId.set(id, Math.max(0, (this.activePerId.get(id) ?? 1) - 1));
      this.totalActive = Math.max(0, this.totalActive - 1);
      src.disconnect();
      gain.disconnect();
    };

    src.start();
  }

  /** Pause/resume cleanly on tab switch or app backgrounding. */
  setSuspended(suspended: boolean) {
    if (this.ctx) {
      if (suspended && this.ctx.state === "running") void this.ctx.suspend();
      else if (!suspended && this.ctx.state === "suspended") void this.ctx.resume();
    }
    if (this.musicEl) {
      if (suspended) this.musicEl.pause();
      else if (!this.musicMuted && this.musicVol > 0) void this.musicEl.play().catch(() => {});
    }
  }
}
Where to Hook It Up in TDG
Keep src/sim/ completely silent: Never call audio from the headless simulation—it stays deterministic and testable. Fire SFX from the render diffs you already compute (damage popups, meleeSeq changes, deaths) and from UI handlers (onConfirmBuild, onUpgrade, onSell, onStartWave) in src/main.tsx.   
main.tsx

Unlock & background guard: Attach audio.unlock() to the first pointerdown / keydown event, and hook document.addEventListener("visibilitychange", () => audio.setSuspended(document.hidden)) so audio pauses when a phone user switches apps.

Bonus for x3 speed: When useUI.getState().speed === 3, gently nudge hit/shot cooldowns up (e.g., ×1.3) so rapid waves stay readable instead of turning into white noise.




#####################################
V2 refines
# Audio Plan — TDG

Companion to `Docs/ElementWorlds.md`. (Verified: there is no `ElementWorlds-UnifiedPlan.md`; the old `ElementWorldsPlan.md` lives in `Docs/Done/`.)

**Dependency check (verified against `src/`):**
- `applyAudioSettings` stub exists in `src/main.tsx` (called from `onAudioChange` and once at boot) — this plan replaces it.
- `AudioSettings` is **already exported from `src/ui/store.ts`** (sfxVolume, sfxMuted, musicVolume, musicMuted, persisted in localStorage). Reuse it; do not redefine.
- `theme.audio` (`{ music, ambience? }`) is defined in `Docs/ElementWorlds.md`'s MapDef theme but **does not exist in `src/` yet** — `WorldDef.themeId` and the theme struct are still pending. World music is wired when ElementWorlds lands; until then the engine uses the fallback track.
- `useUI.getState().speed` (`Speed = 1|2|3`) and the `onSpeed` handler exist; `src/sim/` is audio-free; render-diff sources (`damagePopups.ts`, `shotfx.ts`, `slashfx.ts`, `entitySync.ts` meleeSeq diffs) all exist.

## 1. Rules
- One `AudioEngine` for all worlds. No per-world audio code.
- Raw Web Audio for effects and ambience, one streamed HTML audio element for music. No Howler.
- `src/sim/` stays silent. Sounds come from render diffs and UI handlers.
- A missing file never breaks the game.

## 2. What plays where

| Sound | Per world? | Slider |
|---|---|---|
| UI: click, build, upgrade, sell, gold | No | Effects |
| Towers, hits, deaths, melee | No | Effects |
| Elemental monster death layer | Per element | Effects |
| Wave horn, beacon hit, defeat | No | Effects |
| Ambience | Yes | Effects |
| Music | Yes | Music |

## 3. Limits (starting values)

| Group | Cooldown | Max copies |
|---|---|---|
| Hits, splash, burn | 75 ms | 3 |
| Tower shots | 65 ms | 3 |
| Deaths, gold | 55 ms | 3 |
| Melee | 85 ms | 2 |
| Cannon boom | 75 ms | 2 |
| Wave horn, defeat | 500 ms | 1 |

- 14 voices in total, 3 of them reserved for high priority.
- Cooldowns use real time, multiplied by 1.3 at x3 speed.
- Pitch jitter 0.07 on shots and hits.
- A compressor on the effects bus catches peaks.

## 4. Engine — `src/audio/audio.ts`

```ts
// AudioSettings already exists — import it instead of redefining:
//   import type { AudioSettings } from "../ui/store.ts";
export interface SfxOptions {
  volume?: number; cooldownMs?: number; maxVoices?: number;
  pitchJitter?: number; priority?: "low" | "high";
}
export interface WorldAudio { music: string; ambience?: string }

const FADE_MS = 400;

export class AudioEngine {
  cooldownScale = 1; // 1 at x1, 1.15 at x2, 1.3 at x3
  private maxVoices = 14;  // global cap
  private highReserve = 3; // slots reserved for priority "high"
  private ctx: AudioContext | null = null;
  private sfxGain: GainNode | null = null;
  private music: HTMLAudioElement | null = null;
  private ambience: AudioBufferSourceNode | null = null;

  private urls = new Map<string, string>();
  private buffers = new Map<string, AudioBuffer>();
  private lastPlayed = new Map<string, number>();
  private active = new Map<string, number>();
  private total = 0;

  private settings: AudioSettings = {
    sfxVolume: 0.8, sfxMuted: false, musicVolume: 0.5, musicMuted: false,
  };
  private world: WorldAudio | null = null;
  private fallbackMusic: string;
  private worldToken = 0;
  private fadeTimer: ReturnType<typeof setInterval> | undefined;
  private suspended = false;

  constructor(fallbackMusic: string) {
    this.fallbackMusic = fallbackMusic;
  }

  /** Safe to call before unlock(); files load once audio is available. */
  register(id: string, url: string) {
    this.urls.set(id, url);
    if (this.ctx) void this.load(id, url);
  }

  /** Call on every pointerdown/keydown. Cheap after the first time. */
  unlock() {
    if (!this.ctx) {
      const Ctx = window.AudioContext ??
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new Ctx();
      this.sfxGain = this.ctx.createGain();
      const limiter = this.ctx.createDynamicsCompressor();
      limiter.threshold.value = -10;
      limiter.knee.value = 12;
      limiter.ratio.value = 8;
      this.sfxGain.connect(limiter);
      limiter.connect(this.ctx.destination);

      this.music = new Audio();
      this.music.loop = true;

      this.applyVolumes();
      this.urls.forEach((url, id) => void this.load(id, url));
      if (this.world) void this.startWorld(this.world);
    }
    if (this.suspended) return;
    if (this.ctx.state === "suspended") void this.ctx.resume();
    this.playMusic();
  }

  setSettings(settings: AudioSettings) {
    this.settings = { ...settings };
    this.applyVolumes();
    this.playMusic();
  }

  setWorldAudio(world: WorldAudio) {
    if (this.world?.music === world.music && this.world?.ambience === world.ambience) return;
    this.world = world;
    if (this.ctx) void this.startWorld(world);
  }

  play(id: string, opts: SfxOptions = {}) {
    const { ctx, sfxGain } = this;
    if (!ctx || !sfxGain || ctx.state !== "running") return;
    if (this.settings.sfxMuted || this.settings.sfxVolume <= 0) return;
    const buffer = this.buffers.get(id);
    if (!buffer) return;

    const now = performance.now();
    const cooldown = (opts.cooldownMs ?? 60) * this.cooldownScale;
    if (now - (this.lastPlayed.get(id) ?? -Infinity) < cooldown) return;
    const count = this.active.get(id) ?? 0;
    if (count >= (opts.maxVoices ?? 3)) return;
    if (this.total >= (opts.priority === "high" ? this.maxVoices : this.maxVoices - this.highReserve)) return;

    const src = ctx.createBufferSource();
    const gain = ctx.createGain();
    src.buffer = buffer;
    const jitter = opts.pitchJitter ?? 0;
    src.playbackRate.value = 1 + (Math.random() * 2 - 1) * jitter;
    gain.gain.value = opts.volume ?? 1;
    src.connect(gain);
    gain.connect(sfxGain);

    this.lastPlayed.set(id, now);
    this.active.set(id, count + 1);
    this.total++;
    src.onended = () => {
      this.active.set(id, Math.max(0, (this.active.get(id) ?? 1) - 1));
      this.total = Math.max(0, this.total - 1);
      src.disconnect();
      gain.disconnect();
    };
    src.start();
  }

  setSuspended(suspended: boolean) {
    this.suspended = suspended;
    if (suspended) {
      this.music?.pause();
      void this.ctx?.suspend();
    } else {
      void this.ctx?.resume();
      this.playMusic();
    }
  }

  private async fetchBuffer(url: string): Promise<AudioBuffer | null> {
    if (!this.ctx) return null;
    try {
      const res = await fetch(url);
      if (!res.ok) return null;
      return await this.ctx.decodeAudioData(await res.arrayBuffer());
    } catch {
      return null;
    }
  }

  private async load(id: string, url: string) {
    const buffer = await this.fetchBuffer(url);
    if (buffer) this.buffers.set(id, buffer);
  }

  private async startWorld(world: WorldAudio) {
    const token = ++this.worldToken;
    this.ambience?.stop();
    this.ambience = null;
    this.switchMusic(world.music);

    if (!world.ambience) return;
    const buffer = await this.fetchBuffer(world.ambience);
    // The player may have switched worlds while this was loading.
    if (token !== this.worldToken || !buffer || !this.ctx || !this.sfxGain) return;
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    src.connect(this.sfxGain);
    src.start();
    this.ambience = src;
  }

  /** Fade out, swap the track, fade in. Reuses one element (mobile autoplay rules). */
  private switchMusic(url: string) {
    const el = this.music;
    if (!el) return;
    clearInterval(this.fadeTimer);
    let next: string | null = url;
    let level = el.src ? 1 : 0;
    this.fadeTimer = setInterval(() => {
      level += (next ? -1 : 1) * (50 / FADE_MS);
      if (next && level <= 0) {
        level = 0;
        el.onerror = () => {
          el.onerror = null;
          el.src = this.fallbackMusic;
          this.playMusic();
        };
        el.src = next;
        next = null;
        this.playMusic();
      }
      level = Math.min(1, Math.max(0, level));
      el.volume = this.settings.musicVolume * level;
      if (!next && level >= 1) clearInterval(this.fadeTimer);
    }, 50);
  }

  private applyVolumes() {
    const s = this.settings;
    if (this.ctx && this.sfxGain) {
      this.sfxGain.gain.setTargetAtTime(
        s.sfxMuted ? 0 : s.sfxVolume, this.ctx.currentTime, 0.015,
      );
    }
    if (this.music) {
      this.music.volume = s.musicVolume;
      this.music.muted = s.musicMuted;
    }
  }

  private playMusic() {
    if (this.suspended || !this.music?.src || this.settings.musicMuted) return;
    if (this.music.paused) void this.music.play().catch(() => {});
  }
}
```

## 5. Wiring — `main.tsx`

```ts
const audio = new AudioEngine("/audio/music/default.mp3");
for (const [id, url] of Object.entries(SOUNDS)) audio.register(id, url);

window.addEventListener("pointerdown", () => audio.unlock());
window.addEventListener("keydown", () => audio.unlock());
document.addEventListener("visibilitychange", () => audio.setSuspended(document.hidden));

// Boot (replaces the applyAudioSettings stub) and onAudioChange:
//   audio.setSettings(audio)
// Speed — inside the existing onSpeed handler (onSpeed: (s) => setSpeed(s)):
//   audio.cooldownScale = s === 3 ? 1.3 : s === 2 ? 1.15 : 1
//   (x2 also doubles the real-time event rate, so it gets a mild scale too.)

// World music/ambience — blocked on ElementWorlds (theme.audio not in src yet):
//   later, after game.loadMap(): audio.setWorldAudio(theme.audio)
//   until then, at boot: audio.setWorldAudio({ music: "/audio/music/default.mp3" })
//   so the fallback track plays; real world switches just cross-fade.
```

**SFX firing points (all outside `src/sim/`):**

| Cue | Source |
|---|---|
| UI: build / upgrade / sell / gold | `onConfirmBuild`, `onUpgrade`/`onUpgradeBuilding`, `onSell`/`onSellBuilding` in `main.tsx` |
| Wave horn | `onStartWave` in `main.tsx` |
| Shots | `shotfx.ts` render diffs |
| Hits, deaths | `damagePopups.ts` diffs via `entitySync.ts` |
| Melee | `entitySync.ts` per-enemy `meleeSeq` diff |
| Beacon hit, defeat, victory | defeat/victory detection in the `tick()` loop (`ctx.victory || ctx.lives <= 0`) — high priority |

Note: opening the menu freezes the sim (`stopSim`), so no combat SFX fire while paused; music keeps playing, which is correct.

## 6. Files

```
public/audio/
├── ui/       click, build, upgrade, sell, gold
├── sfx/      cannon, sniper, splash, frost, hit, death, melee, horn, beacon, defeat
├── element/  fire, water, earth, wind, ice, lightning, light, darkness
├── music/    default + one per element
└── ambience/ default + one per element
```

`src/data/sounds.ts` maps IDs to these URLs and holds the limits from §3. The full ID list is §8.

- Effects: mono, 80–300 ms for rapid sounds, no leading silence, short fade-out, peak -1 dB.
- Format: `.mp3` or `.m4a`. Music and ambience must loop cleanly (check MP3 for gaps).
- Start with code-generated or CC0 placeholders. Check the license of every model and file.

## 7. Steps
1. Engine, manifest (`src/data/sounds.ts` — does not exist yet) and wiring with a few placeholder sounds. Wire the fallback music at boot (`setWorldAudio({ music: fallback })`) so music works before ElementWorlds lands.
2. UI sounds, then tower, hit and death sounds.
3. Default music and ambience.
4. Per-world tracks and element layers, Fire first. **Blocked on ElementWorlds** (`theme.audio` / `WorldDef.themeId` are not in `src/` yet) — do this when `Docs/ElementWorlds.md` lands.
5. Mix and test on a real phone: x2 and x3 speed, app switching, mute, world switching.

Asset pipeline note: `Docs/Music Generation.md` covers source choice (code-synth for UI/combat placeholders, local AI for music/ambience) and the post-processing rules (trim leading silence, short tails, -1 dB peak, mono) that §6 assumes.

################################
Here is the full agent draft distilled down without dropping any technical detail, hook, limit, or open edge case:

---

### Pre-Checks & Design Baseline

* **Scope:** 5-file wiring pass only (`audio.ts`, `sounds.ts`, `game.ts`, `entitySync.ts`, `main.tsx`); no audio files created yet and `src/sim/` stays silent.
* **Compiler flags:** Strict mode, `noUnusedLocals`, `noUnusedParameters`, and `useDefineForClassFields: true`.
* **No import cycles:** `src/audio/audio.ts` uses `import type { AudioSettings } from "../ui/store.ts"` (exported at `store.ts:36`, erased at compile time). `game.ts` and `entitySync.ts` use `import type { AudioEngine }`.
* **Kill vs. leak check:** `ctx.deathEvents.push(...)` runs **only** at `attack.ts:394` (attack kills), and `SnapshotDeath` carries `defId`. Beacon leaks decrement `lives` and remove the enemy without entering `snap.deaths`.
* **Still to check before editing:** `HUDHandlers.onSpeed` parameter type in `store.ts` (if typed as `number` rather than `1 | 2 | 3` / `Speed`, `applySpeed(s: 1 | 2 | 3)` won't compile).

---

### 1. `src/audio/audio.ts`

* **Architecture (V2 from `Docs/Audio.md` §4):** Raw Web Audio API for SFX + ambience, one streamed looping `<audio>` element for music; missing files fail silently (`fetch`/`decodeAudioData` return `null`).
* **Types & defaults:**
* Exports `SfxOptions` (`volume?`, `cooldownMs?`, `maxVoices?`, `pitchJitter?`, `priority?: "low" | "high"`) and `WorldAudio` (`music`, `ambience?`).
* `FADE_MS = 400`, `cooldownScale = 1` (`1` at ×1, `1.15` at ×2, `1.3` at ×3), `maxVoices = 14`, `highReserve = 3` (low-priority capped at `11`).
* Initial `settings`: `{ sfxVolume: 0.8, sfxMuted: false, musicVolume: 0.5, musicMuted: false }`.
* Constructor: `constructor(fallbackMusic: string)`.


* **Extension over plan:** `register(id, url, opts: SfxOptions = {})` stores per-ID defaults in a `defaults` Map (safe before `unlock()`; loads immediately if `ctx` already exists). `play()` merges per field (call-site `opts` win, no object spread):
* `cooldown = (opts.cooldownMs ?? def?.cooldownMs ?? 60) * this.cooldownScale`
* `maxVoices = opts.maxVoices ?? def?.maxVoices ?? 3`
* `priority = opts.priority ?? def?.priority`
* `pitchJitter = opts.pitchJitter ?? def?.pitchJitter ?? 0`
* `volume = opts.volume ?? def?.volume ?? 1`


* **Methods:**
* `unlock()`: creates `AudioContext` (`webkitAudioContext` fallback), `sfxGain` → `DynamicsCompressorNode` (`threshold: -10`, `knee: 12`, `ratio: 8`) → `destination`, and looping `new Audio()`; runs `applyVolumes()`, loads all registered URLs, starts pending `world` audio if set; returns early if `suspended`; resumes suspended `ctx` and calls `playMusic()`.
* `setSettings(settings)`: copies settings, calls `applyVolumes()` (`setTargetAtTime(..., currentTime, 0.015)` for SFX; sets `music.volume` and `music.muted`), calls `playMusic()`.
* `setWorldAudio(world)`: no-op if `music` and `ambience` match current `world`; otherwise saves `world` and calls `startWorld(world)` when `ctx` exists.
* `play(id, opts)`: exits early if no `ctx`/`sfxGain`, `ctx.state !== "running"`, `sfxMuted`, `sfxVolume <= 0`, or no buffer; enforces cooldown, per-ID cap, and global/priority cap; spawns `BufferSourceNode` → `GainNode` with `playbackRate = 1 + (Math.random() * 2 - 1) * jitter`; updates `lastPlayed`, `active`, `total`; `onended` decrements counters and disconnects both nodes.
* `setSuspended(suspended)`: sets flag; pauses music + suspends `ctx` when `true`, resumes `ctx` + calls `playMusic()` when `false`.
* `startWorld(world)`: increments `worldToken` (guards stale async ambience loads across world switches), stops/clears old `ambience`, calls `switchMusic(world.music)`, then fetches & loops `world.ambience` into `sfxGain` if present and token still matches.
* `switchMusic(url)`: clears `fadeTimer`, runs a 50 ms `setInterval` over `FADE_MS = 400`; `level` starts at `1` if `el.src` exists else `0`; on crossing `<= 0`, installs one-shot `el.onerror` falling back to `this.fallbackMusic`, sets `el.src = next`, calls `playMusic()`, fades volume to `settings.musicVolume`, and clears interval at `>= 1`.
* `playMusic()`: guards `!suspended && music?.src && !musicMuted && music.paused`, calls `music.play().catch(() => {})`.


* **Draft bug caught inline:** the pasted `play()` body called `performance.now()` twice instead of storing `const nowMs = performance.now()` once.

---

### 2. `src/data/sounds.ts`

* **Exports only:** `MUSIC_DEFAULT = "/audio/music/default.mp3"`, `SOUNDS`, and `SFX_LIMITS` (imports `type SfxOptions` from `../audio/audio.ts`). Uses canonical §8 IDs (`tower.bomber.*`, not §6's `splash`).
* **Deliberately omitted:** `WORLD_AUDIO` map (skipped to avoid drifting from `ElementWorlds`' future `theme.audio` shape). The 9 music + 9 ambience tracks (`default`, `water`, `fire`, `earth`, `wind`, `ice`, `lightning`, `light`, `darkness`) remain documented in `Docs/Music Generation.md`.
* **Filename notes:** fixed typo `freezeebreak.mp3` → `freeze-break.mp3`; earlier prose wrote `waveclear.mp3`, final code uses `wave-clear.mp3`.

**All 30 manifest entries (`SOUNDS` + `SFX_LIMITS`):**

| Group | ID | URL | Priority | Cooldown | Max voices | Jitter |
| --- | --- | --- | --- | --- | --- | --- |
| UI | `ui.click` | `/audio/ui/click.mp3` | high | 100 ms | 2 | — |
| UI | `ui.build` | `/audio/ui/build.mp3` | high | 100 ms | 2 | — |
| UI | `ui.upgrade` | `/audio/ui/upgrade.mp3` | high | 100 ms | 2 | — |
| UI | `ui.sell` | `/audio/ui/sell.mp3` | high | 100 ms | 2 | — |
| UI | `ui.deny` | `/audio/ui/deny.mp3` | high | 100 ms | 2 | — |
| UI | `ui.gold` | `/audio/ui/gold.mp3` | low | 55 ms | 3 | — |
| Tower | `tower.cannon.shot` | `/audio/sfx/cannon-shot.mp3` | default | 65 ms | 3 | 0.07 |
| Tower | `tower.sniper.shot` | `/audio/sfx/sniper-shot.mp3` | default | 65 ms | 3 | 0.07 |
| Tower | `tower.bomber.launch` | `/audio/sfx/bomber-launch.mp3` | default | 65 ms | 3 | 0.07 |
| Tower | `tower.frost.shot` | `/audio/sfx/frost-shot.mp3` | default | 65 ms | 3 | 0.07 |
| Tower | `tower.cannon.boom` | `/audio/sfx/cannon-boom.mp3` | default | 75 ms | 2 | — |
| Tower | `tower.bomber.explosion` | `/audio/sfx/bomber-explosion.mp3` | default | 75 ms | 2 | — |
| Tower | `tower.frost.impact` | `/audio/sfx/frost-impact.mp3` | default | 75 ms | 3 | 0.07 |
| Combat | `hit.physical` | `/audio/sfx/hit.mp3` | default | 75 ms | 3 | 0.07 |
| Combat | `status.burn` | `/audio/sfx/burn.mp3` | default | 90 ms | 2 | — |
| Combat | `status.frostbite` | `/audio/sfx/frostbite.mp3` | default | 90 ms | 2 | — |
| Combat | `status.resist` | `/audio/sfx/resist.mp3` | default | 90 ms | 2 | — |
| Combat | `freeze.break` | `/audio/sfx/freeze-break.mp3` | default | 75 ms | 2 | — |
| Death | `death.grunt` | `/audio/sfx/death-grunt.mp3` | default | 55 ms | 3 | — |
| Death | `death.runner` | `/audio/sfx/death-runner.mp3` | default | 45 ms | 3 | — |
| Death | `death.tank` | `/audio/sfx/death-tank.mp3` | default | 55 ms | 2 | — |
| Death | `death.boss` | `/audio/sfx/death-boss.mp3` | high | 200 ms | 1 | — |
| NPC/Melee | `melee.slash` | `/audio/sfx/melee.mp3` | default | 85 ms | 2 | — |
| NPC/Melee | `npc.fireThrower` | `/audio/sfx/firethrower.mp3` | default | 85 ms | 2 | — |
| Flow | `beacon.hit` | `/audio/sfx/beacon.mp3` | high | 500 ms | 1 | — |
| Flow | `wave.horn` | `/audio/sfx/horn.mp3` | high | 500 ms | 1 | — |
| Flow | `wave.clear` | `/audio/sfx/wave-clear.mp3` | high | 500 ms | 1 | — |
| Flow | `defeat` | `/audio/sfx/defeat.mp3` | high | 1000 ms | 1 | — |
| Flow | `victory` | `/audio/sfx/victory.mp3` | high | 1000 ms | 1 | — |
| Flow | `boss.warn` *(unwired, optional)* | `/audio/sfx/boss-warn.mp3` | high | 500 ms | 1 | — |

---

### 3. `src/render/game.ts`

* `constructor(private canvas: HTMLCanvasElement, private audio: AudioEngine)` — passes `this.audio` into `new EntitySyncController(...)`.
* **3 cues:**
* Leak (`ctx.lives < this.prevLives && shrinePos`): `beacon.hit` (note: also fires alongside `defeat` on the final lost life).
* `beginDefeat()` (`!lit && defeatT < 0`): `defeat`.
* `beginVictory()` (`ctx.victory && victoryT < 0 && defeatT < 0`): `victory` (no sound on `endVictory` restart).



---

### 4. `src/render/entitySync.ts`

* Adds trailing `private audio: AudioEngine` constructor parameter.
* **9 firing points** (hit/resist/freeze/melee cues deliberately sit **outside** `hitBudget < 10` so spark caps don't starve audio):
1. `update()` `snap.deaths` loop → `death.${d.defId}` (uses `snap.deaths` rather than despawn diff so leaks don't trigger death sounds; unknown IDs silently no-op).
2. `syncEnemies` direct hit (`e.hitSeq !== prevSeq`) → `hit.physical`.
3. `syncEnemies` DoT `else` branch (HP drop without `hitSeq`, inside `if (dots)`) → `if (dots?.burn) status.burn; else if (dots?.frostbite) status.frostbite` (fires per enemy per sim step; cooldown 90 ms / max 2 rate-limits).
4. `freezeResistSeq` change → `freeze.break`.
5. `resistSeq` loop (per key change) → `status.resist`.
6. `meleeSeq` change → `melee.slash` (outside `if (boundNpc)` so snapshot ordering can't drop it).
7. `syncTowers` recoil rise (`anchor && t.recoil > prev + 0.25`) → `recipe === "bomber" ? "tower.bomber.launch" : \`tower.${recipe}.shot`` (`cannon`, `sniper`, `frost`→`.shot`).
8. `syncProjectiles` disappearance diff → `bomb` → `tower.bomber.explosion`, `frost` → `tower.frost.impact`, `bullet` / `ember` → `null` (none), default (`shell`) → `tower.cannon.boom`.
9. `syncNpcs` attack rising edge (`n.attacking && !wasAttacking`) → `def.mode === "ranged"` gives `npc.fireThrower` (alongside `emberGrab`), else `melee.slash` (guards/raiders; deduped with enemy `meleeSeq`).



---

### 5. `src/main.tsx`

* **Imports:** `AudioEngine` from `./audio/audio.ts`; `SOUNDS`, `SFX_LIMITS`, `MUSIC_DEFAULT` from `./data/sounds.ts`.
* **Boot (placed before `new Game(canvas, audio)`):**
* Creates `new AudioEngine(MUSIC_DEFAULT)`, registers every `[id, url]` with `SFX_LIMITS[id] ?? {}`, calls `audio.setWorldAudio({ music: MUSIC_DEFAULT })`.
* Attaches `window` `pointerdown` and `keydown` → `audio.unlock()`, and `document` `visibilitychange` → `audio.setSuspended(document.hidden)`.
* Delegates `#hud` `pointerdown` matching `button, input[type=range]` → `audio.play("ui.click")` (canvas map taps are outside `#hud`).
* Defines `applySpeed(s: 1 | 2 | 3)` calling `setSpeed(s)` and setting `audio.cooldownScale` to `1` / `1.15` / `1.3`.


* **Settings & speed:**
* Deletes old `applyAudioSettings` stub (lines 81–94).
* `onAudioChange: (settings) => audio.setSettings(settings)` (renamed param avoids shadowing `audio`).
* Startup block (~line 459) passes persisted `{ sfxVolume, sfxMuted, musicVolume, musicMuted }` from `useUI.getState()` into `audio.setSettings(...)`.
* `onSpeed: (s) => applySpeed(s)` and `onResumeGame` switched from `setSpeed` to `applySpeed(useUI.getState().speed)` (initial speed is `1`, matching default `cooldownScale = 1`).


* **UI & flow hooks:**
* `onStartWave` (inside `if (ctx.betweenWaves)`): `wave.horn`.
* `onConfirmBuild`: `!res.ok` → `ui.deny`, success → `ui.build`.
* `onUpgrade` & `onUpgradeBuilding`: `!res.ok` → `ui.deny`, success → `ui.upgrade`.
* `onSell` & `onSellBuilding`: `ui.sell` (unconditional).
* `onUseCritItem`: `!res.ok` → `ui.deny` (no success cue).
* Camera tap case 3: `if (!hadOpen) audio.play("ui.deny")` (only when showing `errors.invalidTile`, not when closing a popover; cases 1/1b selections rely on `ui.click`).
* `bindRunCallbacks.onGoldChange`: `if (g > lastGold) audio.play("ui.gold")` (also triggers on wave-clear bonuses).
* `bindRunCallbacks.onWaveCleared`: `wave.clear` at top of callback.



---

### Edge Cases Explicitly Accepted / Noted by the Draft

* First-ever tap bubbles `#hud` → `window`, so the very first click unlocks silently; subsequent clicks play `ui.click`.
* `switchMusic` sets `el.src` inside the first 50 ms `setInterval` tick (after `unlock()` returns), so `play()` fires via sticky activation rather than synchronously inside the gesture handler.
* Disabled `<button>` elements still fire `pointerdown` in most browsers, so the delegated `#hud` listener will click on them.
* Tab hidden during a fade leaves `fadeTimer` running throttled in the background, though music stays paused.
* `beacon.hit` and `defeat` both fire on the final life loss.

Everything checks out. The implementation is complete — here's the summary:

 Audio implementation — done (per the refined draft from Audio.md line 513+)

 New files:
 - src/audio/audio.ts — AudioEngine: raw Web Audio SFX bus (sfxGain → DynamicsCompressor → destination), one reused looping HTMLAudioElement for music,
   per-ID cooldown/voice caps + 14-voice global cap with 3 high-priority reserves, pitch jitter, register(id, url, opts) with per-field merge in play(),
   unlock()/setSuspended()/setSettings()/setWorldAudio() with world-token-guarded ambience loads and 400 ms music cross-fade with one-shot fallback.
   Draft bug fixed (performance.now() stored once). TS 5.6 tweak: webkitAudioContext fallback via typeof window & {...} cast + || (avoids TS2869 on ??).
 - src/data/sounds.ts — MUSIC_DEFAULT, SOUNDS + SFX_LIMITS, all 30 canonical entries (fixed freeze-break.mp3 / wave-clear.mp3 filenames; WORLD_AUDIO map
   deliberately omitted pending ElementWorlds).

 Wired files:
 - src/render/game.ts — constructor(canvas, audio), passes audio to EntitySyncController; 3 cues: leak → beacon.hit, beginDefeat() → defeat,
   beginVictory() → victory.
 - src/render/entitySync.ts — trailing audio param; all 9 firing points: death log (death.${defId}, leaks stay silent), hit.physical, DoT
   status.burn/status.frostbite, freeze.break, status.resist, melee.slash (outside boundNpc), tower recoil shot (tower.bomber.launch vs
   tower.${recipe}.shot), projectile impact switch (bomb/frost/shell, bullet+ember silent), NPC attack edge (npc.fireThrower vs melee.slash).
   Hit/resist/freeze/melee cues sit outside the hitBudget cap as specified.
 - src/main.tsx — engine boot before new Game(canvas, audio) (register all sounds, fallback world audio, pointerdown/keydown unlock, visibilitychange
   suspend, #hud delegated ui.click), applySpeed (cooldownScale 1/1.15/1.3) replacing setSpeed in onSpeed + onResumeGame, stub deleted, onAudioChange →
   audio.setSettings, persisted settings at boot, and all UI/flow hooks (horn, build/upgrade/sell/deny, gold, wave clear, invalid-tile deny).

 Verification: tsc --noEmit clean, vite build ✓, 74/74 tests pass, zero VS Code diagnostics.

 Still open (documented, not blocking):
 - No audio files exist under public/audio/ yet — every cue is a silent no-op until files land (Step 1–3 of §7: placeholders via code-synth per
   Docs/Music Generation.md).
 - Per-world music/ambience + element death layers remain blocked on ElementWorlds (theme.audio not in src/).







polishes changes:
Proceed with wiring only (no audio files, no sim edits). The DI design (Game + EntitySyncController taking AudioEngine), register(id, url, opts?) with manifest defaults, beginVictory/beginDefeat timing, MUSIC_DEFAULT only, and skipping boss.warn in SOUNDS are all approved. Apply these adjustments:

1. src/audio/audio.ts:
   - In switchMusic(url): when !el.src, set el.src = url, el.volume = 0, and call this.playMusic() synchronously (don't delay the very first play() inside setInterval). Guard el.onerror so it only retries fallbackMusic when the failed URL !== this.fallbackMusic.
   - Use field-wise precedence in play() (no object spread allocation). Keep volume jitter optional or add the ±8% gain variation from Step 2 when pitchJitter > 0.
2. src/data/sounds.ts:
   - Export SOUNDS, SFX_LIMITS, and MUSIC_DEFAULT only (omit unwired boss.warn for now). Use clean filenames (freeze-break.mp3).
3. src/main.tsx:
   - Attach unlock() listeners with { capture: true } on window (pointerdown + keydown).
   - Delegate ui.click on document.getElementById("hud")?.addEventListener("pointerdown", ...) matching `button:not(:disabled), input[type="range"]:not(:disabled)`.
   - Suppress ui.gold during sell refunds (onSell / onSellBuilding) so selling plays ui.sell only.
   - Sync audio.cooldownScale via applySpeed() in onSpeed, onResumeGame, and at boot.
   - Fire ui.deny on the 4 !res.ok branches and case 3 when !hadOpen.
4. src/render/entitySync.ts:
   - Replace string-template/ternary SFX selection with explicit SHOT_SFX and IMPACT_SFX Record<string, string> maps (unknown visuals silently no-op, never default to tower.cannon.boom).
   - Map freezeResistSeq to status.resist (NOT freeze.break — freezeResistSeq is a failed roll, not a thaw/shatter). Add a short comment noting freeze.break should hook onto actual frozen true→false transitions later.
   - Death sounds: keep firing death.<defId> from snap.deaths for now, AND explicitly flag in a comment + report that DoT kills (cleanup.ts HP <= 0) do not push to ctx.deathEvents, so DoT kills will be silent until a kill-only/no-popup event is added later (do NOT push DoT kills into deathEvents directly, since that spawns popups).
   - In the DoT tick else-branch, check positive burn/frostbite DPS independently (not else-if) so both can trigger their own cooldowns.
   - Fire npc.fireThrower on the first frame an "ember" projectile spawns in syncProjectiles (if you want exact release sync) OR keep on attacking rising edge and note it's a windup cue.
   - In the resistSeq loop, break/flag so at most one status.resist fires per enemy per frame.
5. src/render/game.ts:
   - beacon.hit on ctx.lives < this.prevLives (optionally skip when ctx.lives <= 0 so defeat sting lands cleanly), defeat on beginDefeat(), victory on beginVictory().

Then run `npm run typecheck` and `node --test`, and report `git diff --stat` plus the final sound ID manifest.



 All polish changes applied and verified. ✅ tsc --noEmit clean, 74/74 tests pass, zero VS Code diagnostics on touched files.

 What changed

 src/audio/audio.ts
 - switchMusic: first track (!el.src) now assigns el.src, sets el.volume = 0, and calls playMusic() synchronously — the volume then fades in from 0 via
   the interval (no delayed first play()). Both the first-load and the fade-swap onerror handlers only fall back when the failed URL !==
   this.fallbackMusic (no self-retry loop); the swap handler captures the failed URL before nulling next.
 - play(): already field-wise precedence (no spread); added the Step 2 ±8% gain wobble when pitchJitter > 0, paired with the playback-rate jitter.

 src/data/sounds.ts
 - boss.warn removed from SOUNDS and SFX_LIMITS (comment notes it lands with its wave-start hook). Clean filenames kept (freeze-break.mp3,
   wave-clear.mp3).

 src/main.tsx
 - Unlock listeners on window with { capture: true }.
 - document.getElementById("hud")?.addEventListener("pointerdown", ...) matching button:not(:disabled), input[type="range"]:not(:disabled).
 - sellRefund flag: onSell/onSellBuilding wrap the sell call so the refund delta doesn't fire ui.gold — selling plays ui.sell only.
 - applySpeed(initAudio.speed) at boot (alongside the existing onSpeed/onResumeGame calls).
 - The 4 !res.ok deny branches and the !hadOpen case-3 deny were already wired — verified, unchanged.

 src/render/entitySync.ts
 - New SHOT_SFX / IMPACT_SFX Record<string, string> maps replace the template-string/ternary and the impact switch — unknown recipes/visuals are silent
   no-ops, never a default boom (IMPACT_SFX.shell → tower.cannon.boom).
 - freezeResistSeq → status.resist (failed roll, not a shatter), with a comment that freeze.break belongs on real frozen true→false transitions later.
 - Death log: death.<defId> kept, plus an explicit KNOWN GAP comment: DoT kills (cleanup.ts HP ≤ 0) never push to ctx.deathEvents, so burn/frostbite
   kills are silent until a kill-only/no-popup event exists — and a note not to push them into deathEvents (would spawn popups).
 - DoT tick: burn/frostbite checked independently (not else-if), each gated on damagePerSecond > 0.
 - npc.fireThrower moved to the ember-spawn frame in syncProjectiles (exact release sync); syncNpcs now only cues melee.slash for melee NPCs, with a
   comment that the attacking edge is just the windup.
 - Resist loop: resistCuePlayed flag → at most one status.resist per enemy per frame. Also fixed a latent bug where a second changed key in the same
   frame replaced the per-enemy seq map (losing the first key) — seqs of all changed keys are now recorded.

 src/render/game.ts
 - beacon.hit skipped when ctx.lives <= 0 (rubble burst still fires; the defeat sting lands cleanly). defeat/victory already on
   beginDefeat()/beginVictory().

 git diff --stat

 ```
    Docs/Audio.md            | 512 -----------------------------------------------
    src/main.tsx             |  82 ++++++--
    src/render/entitySync.ts |  80 +++++++-
    src/render/game.ts       |  13 +-
    4 files changed, 148 insertions(+), 539 deletions(-)
 ```

 Plus untracked: src/audio/audio.ts, src/data/sounds.ts, Docs/Done/Audio.md (the Audio.md → Done/ move predates this polish).