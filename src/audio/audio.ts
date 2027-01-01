// Audio engine (Docs/Audio.md): one engine for all worlds. Raw Web Audio for
// effects + ambience, one streamed looping HTML audio element for music.
// No Howler. `src/sim/` stays silent — sounds come from render diffs and UI
// handlers. A missing file never breaks the game (fetch/decode return null).
//
// Failure modes guarded against (the TD audio classics):
// - sound stacking: per-ID cooldowns (REAL time, scaled by game speed),
//   per-ID voice caps, and a global voice cap with 3 slots reserved for
//   high-priority cues (UI, horns, beacon, defeat/victory).
// - clipping: a compressor on the effects bus catches peaks.
// - robotic repetition: pitch jitter on shots/hits.
// - mobile WebView autoplay rules: unlock() on the first gesture; music is a
//   single reused element (never recreated), so sticky activation survives.
import type { AudioSettings } from "../ui/store.ts";

export interface SfxOptions {
  volume?: number; // base gain multiplier (0..1+)
  cooldownMs?: number; // min wall-clock gap before this SFX can play again
  maxVoices?: number; // max simultaneous copies of this SFX
  pitchJitter?: number; // e.g. 0.08 => random playbackRate 0.92..1.08
  priority?: "low" | "high"; // "high" bypasses the low-priority reserve
}

/** Per-world music + optional looping ambience (ElementWorlds theme.audio). */
export interface WorldAudio {
  music: string;
  ambience?: string;
}

/** Cross-fade length when the music track changes (ms). */
const FADE_MS = 400;

export class AudioEngine {
  /** Multiplies every cooldown: 1 at x1, 1.15 at x2, 1.3 at x3 (main.tsx). */
  cooldownScale = 1;

  private readonly maxVoices = 14; // global simultaneous-voice cap
  private readonly highReserve = 3; // slots reserved for priority "high" cues

  private ctx: AudioContext | null = null;
  private sfxGain: GainNode | null = null;
  private music: HTMLAudioElement | null = null;
  /** URL of the currently assigned music track. switchMusic() no-ops on the
   *  same URL: two worlds may share a track while their ambience differs —
   *  restarting the music on every such switch would be wrong. */
  private musicUrl: string | null = null;
  private ambience: AudioBufferSourceNode | null = null;

  private urls = new Map<string, string>();
  private defaults = new Map<string, SfxOptions>();
  private buffers = new Map<string, AudioBuffer>();
  private lastPlayed = new Map<string, number>();
  private active = new Map<string, number>();
  private total = 0;

  private settings: AudioSettings = {
    sfxVolume: 0.8,
    sfxMuted: false,
    musicVolume: 0.5,
    musicMuted: false,
  };
  private world: WorldAudio | null = null;
  /** Guards stale async ambience loads when the player switches worlds mid-load. */
  private worldToken = 0;
  private fadeTimer: ReturnType<typeof setInterval> | undefined;
  private suspended = false;

  constructor(private readonly fallbackMusic: string) {}

  /** Safe to call before unlock(); files load once audio is available. */
  register(id: string, url: string, opts: SfxOptions = {}) {
    this.urls.set(id, url);
    this.defaults.set(id, opts);
    if (this.ctx) void this.load(id, url);
  }

  /** Call on every pointerdown/keydown. Cheap after the first time. */
  unlock() {
    if (!this.ctx) {
      // webkitAudioContext fallback for older iOS WebViews (TS2869-safe ||).
      const w = window as typeof window & { webkitAudioContext?: typeof AudioContext };
      const Ctor = w.AudioContext || w.webkitAudioContext;
      if (!Ctor) return; // no Web Audio at all — the game stays silent
      this.ctx = new Ctor();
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
    if (!buffer) return; // unknown id or missing file — silent no-op

    // Per-field merge: call-site opts win over the registered per-ID defaults.
    const def = this.defaults.get(id);
    const nowMs = performance.now();
    const cooldown = (opts.cooldownMs ?? def?.cooldownMs ?? 60) * this.cooldownScale;
    if (nowMs - (this.lastPlayed.get(id) ?? -Infinity) < cooldown) return;
    const count = this.active.get(id) ?? 0;
    if (count >= (opts.maxVoices ?? def?.maxVoices ?? 3)) return;
    const priority = opts.priority ?? def?.priority;
    if (this.total >= (priority === "high" ? this.maxVoices : this.maxVoices - this.highReserve)) return;

    const src = ctx.createBufferSource();
    const gain = ctx.createGain();
    src.buffer = buffer;
    const jitter = opts.pitchJitter ?? def?.pitchJitter ?? 0;
    src.playbackRate.value = 1 + (Math.random() * 2 - 1) * jitter;
    const base = opts.volume ?? def?.volume ?? 1;
    // Step 2: pair pitch jitter with a ±8% gain wobble so repeated shots
    // never sound like the same sample at the same level.
    gain.gain.value = jitter > 0 ? base * (1 + (Math.random() * 2 - 1) * 0.08) : base;
    src.connect(gain);
    gain.connect(sfxGain);

    this.lastPlayed.set(id, nowMs);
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

  /** Pause/resume cleanly on tab switch or app backgrounding. */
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
      return null; // missing/corrupt file — never break the game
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
    // Already playing this exact track — skip the fade cycle entirely (same
    // music + different ambience across worlds must not restart the track).
    if (!el || url === this.musicUrl) return;
    this.musicUrl = url;
    clearInterval(this.fadeTimer);
    let next: string | null = url;
    let level = el.src ? 1 : 0;
    if (!el.src) {
      // Very first track: nothing to fade OUT of — assign the src and start
      // playback IMMEDIATELY (delaying the first play() inside the fade
      // interval loses the gesture unlock), then fade the volume in from 0.
      el.onerror = () => {
        el.onerror = null;
        // Never retry a broken track with the fallback if it IS the fallback.
        if (url !== this.fallbackMusic) {
          el.src = this.fallbackMusic;
          this.playMusic();
        }
      };
      el.src = url;
      el.volume = 0;
      this.playMusic();
      next = null; // fade IN from 0
    }
    this.fadeTimer = setInterval(() => {
      level += (next ? -1 : 1) * (50 / FADE_MS);
      if (next && level <= 0) {
        level = 0;
        const failed = next;
        // One-shot: a broken track falls back to the default music once —
        // but not when the failed track already IS the fallback.
        el.onerror = () => {
          el.onerror = null;
          if (failed !== this.fallbackMusic) {
            el.src = this.fallbackMusic;
            this.playMusic();
          }
        };
        el.src = failed;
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
      // 15 ms ramp prevents audible clicks/pops while dragging the slider.
      this.sfxGain.gain.setTargetAtTime(
        s.sfxMuted ? 0 : s.sfxVolume,
        this.ctx.currentTime,
        0.015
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