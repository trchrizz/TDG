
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

