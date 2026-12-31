// Sound manifest (Docs/Audio.md §6/§8): every SFX id -> URL, plus the
// per-ID rate limits (cooldown / max voices / priority / pitch jitter) that
// the AudioEngine merges into every play() call. Limits use REAL time and are
// multiplied by engine.cooldownScale at x2/x3 speed.
//
// File conventions (Docs/Music Generation.md): mono, 80-300 ms for rapid
// sounds, no leading silence, short fade-out, peak -1 dB. .mp3/.m4a. Missing
// files fail silently — the game never breaks over a missing cue.
//
// Music/ambience tracks (default + per element) live under public/audio/
// music/ and public/audio/ambience/; only the default track is wired here —
// per-world tracks land with ElementWorlds (theme.audio), see Audio.md §7.
import type { SfxOptions } from "../audio/audio.ts";

/** Fallback music track — plays until a world theme supplies its own. */
export const MUSIC_DEFAULT = "/audio/music/default.mp3";

/** Every registered SFX id -> URL. Unknown ids in play() are silent no-ops. */
export const SOUNDS: Record<string, string> = {
  // UI
  "ui.click": "/audio/ui/click.mp3",
  "ui.build": "/audio/ui/build.mp3",
  "ui.upgrade": "/audio/ui/upgrade.mp3",
  "ui.sell": "/audio/ui/sell.mp3",
  "ui.deny": "/audio/ui/deny.mp3",
  "ui.gold": "/audio/ui/gold.mp3",
  // Tower shots & impacts
  "tower.cannon.shot": "/audio/sfx/cannon-shot.mp3",
  "tower.sniper.shot": "/audio/sfx/sniper-shot.mp3",
  "tower.bomber.launch": "/audio/sfx/bomber-launch.mp3",
  "tower.frost.shot": "/audio/sfx/frost-shot.mp3",
  "tower.cannon.boom": "/audio/sfx/cannon-boom.mp3",
  "tower.bomber.explosion": "/audio/sfx/bomber-explosion.mp3",
  "tower.frost.impact": "/audio/sfx/frost-impact.mp3",
  // Combat
  "hit.physical": "/audio/sfx/hit.mp3",
  "status.burn": "/audio/sfx/burn.mp3",
  "status.frostbite": "/audio/sfx/frostbite.mp3",
  "status.resist": "/audio/sfx/resist.mp3",
  "freeze.break": "/audio/sfx/freeze-break.mp3",
  // Deaths (enemy defId-suffixed)
  "death.grunt": "/audio/sfx/death-grunt.mp3",
  "death.runner": "/audio/sfx/death-runner.mp3",
  "death.tank": "/audio/sfx/death-tank.mp3",
  "death.boss": "/audio/sfx/death-boss.mp3",
  // NPC / melee
  "melee.slash": "/audio/sfx/melee.mp3",
  "npc.fireThrower": "/audio/sfx/firethrower.mp3",
  // Flow
  "beacon.hit": "/audio/sfx/beacon.mp3",
  "wave.horn": "/audio/sfx/horn.mp3",
  "wave.clear": "/audio/sfx/wave-clear.mp3",
  "defeat": "/audio/sfx/defeat.mp3",
  "victory": "/audio/sfx/victory.mp3",
  // NOTE: "boss.warn" is deliberately omitted until its wave-start hook
  // lands (Docs/Audio.md §6) — registering an unwired cue is dead weight.
};

/** Per-ID rate limits handed to AudioEngine.register() (merged per play()). */
export const SFX_LIMITS: Record<string, SfxOptions> = {
  // UI — high priority (bypass the low-priority reserve), short cooldowns.
  "ui.click": { priority: "high", cooldownMs: 100, maxVoices: 2 },
  "ui.build": { priority: "high", cooldownMs: 100, maxVoices: 2 },
  "ui.upgrade": { priority: "high", cooldownMs: 100, maxVoices: 2 },
  "ui.sell": { priority: "high", cooldownMs: 100, maxVoices: 2 },
  "ui.deny": { priority: "high", cooldownMs: 100, maxVoices: 2 },
  "ui.gold": { priority: "low", cooldownMs: 55, maxVoices: 3 },
  // Tower shots — rapid, jittered so bursts don't buzz.
  "tower.cannon.shot": { cooldownMs: 65, maxVoices: 3, pitchJitter: 0.07 },
  "tower.sniper.shot": { cooldownMs: 65, maxVoices: 3, pitchJitter: 0.07 },
  "tower.bomber.launch": { cooldownMs: 65, maxVoices: 3, pitchJitter: 0.07 },
  "tower.frost.shot": { cooldownMs: 65, maxVoices: 3, pitchJitter: 0.07 },
  // Impacts — heavier, fewer copies.
  "tower.cannon.boom": { cooldownMs: 75, maxVoices: 2 },
  "tower.bomber.explosion": { cooldownMs: 75, maxVoices: 2 },
  "tower.frost.impact": { cooldownMs: 75, maxVoices: 3, pitchJitter: 0.07 },
  // Combat
  "hit.physical": { cooldownMs: 75, maxVoices: 3, pitchJitter: 0.07 },
  "status.burn": { cooldownMs: 90, maxVoices: 2 },
  "status.frostbite": { cooldownMs: 90, maxVoices: 2 },
  "status.resist": { cooldownMs: 90, maxVoices: 2 },
  "freeze.break": { cooldownMs: 75, maxVoices: 2 },
  // Deaths
  "death.grunt": { cooldownMs: 55, maxVoices: 3 },
  "death.runner": { cooldownMs: 45, maxVoices: 3 },
  "death.tank": { cooldownMs: 55, maxVoices: 2 },
  "death.boss": { priority: "high", cooldownMs: 200, maxVoices: 1 },
  // NPC / melee
  "melee.slash": { cooldownMs: 85, maxVoices: 2 },
  "npc.fireThrower": { cooldownMs: 85, maxVoices: 2 },
  // Flow — long cooldowns, single voice.
  "beacon.hit": { priority: "high", cooldownMs: 500, maxVoices: 1 },
  "wave.horn": { priority: "high", cooldownMs: 500, maxVoices: 1 },
  "wave.clear": { priority: "high", cooldownMs: 500, maxVoices: 1 },
  "defeat": { priority: "high", cooldownMs: 1000, maxVoices: 1 },
  "victory": { priority: "high", cooldownMs: 1000, maxVoices: 1 },
};