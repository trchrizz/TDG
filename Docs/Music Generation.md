########################################
Audio Generation
#######################################
Use a hybrid rather than forcing everything through one tool. The AudioEngine class from the previous step expects decoded audio files (loadSfx(id, url)), so it plugs straight into rendered .wav/.mp3/.ogg assets—while pure Web Audio code can also fill that same buffers map for instant, crisp UI sounds and zero-wait prototyping.How the Three Sources CompareSourceBest ForStrengthsMain GotchaCode-only (Web Audio synthesis)UI clicks, tower select, gold pings, upgrade chimes, rapid-fire placeholdersZero file size, instant load, trivial to tune live or pitch-shift by tower tierHeavy foley (cannon booms, crunchy explosions, metal sword clashes, monster hits) sounds arcade/beep-y without lots of manual filter layeringLocal AI workflow (Apache 2.0)Background music loops (e.g., ACE-Step 1.5), elemental ambience, wave horns, soft texturesUnique style matching your themes, zero external asset packs, runs fully offlineMusic-focused models often bake in leading silence, muddy attacks, or long reverb tails that turn into mud when repeated at x3 speed

Note: verify both the model license and the generated-output terms of whichever specific local SFX checkpoint you use before releasing commercially on Steam or Google Play.)

Practical Split for TDG's Sounds
Music & Elemental Ambience → Local AI workflow: Low-energy, replayable background loops per map theme (Fire, Ice, Wind, etc.), plus subtle ambient beds (soft wind, distant crackling fire). Keep dynamic range flat so SFX cut cleanly through.

Wave Horn, Boss Intro & Defeat → Local AI workflow (or Kokoro for sparse announcer cues): These fire rarely, so richer texture and a bit of reverb tail actually help them feel impactful.

UI Clicks, Placement, Upgrade, Sell & Gold Ping → Code-only Web Audio: Clean sine/triangle sweeps and short harmonic chimes feel snappy, never get old, and take milliseconds to adjust while playtesting.

Cannon, Sniper, Bomber, Frost & Guard/Raider Melee → Code-only for now, swap to AI/CC0 later: Starting with simple filtered-noise + pitch-drop synths lets you fix pacing and playtest feel today instead of spending a weekend wrangling audio prompts. Replace any sound that still feels flat once the combat loop feels fun.

Two Technical Details That Keep It Clean
1. Put synthesized sounds into this.buffers too
Instead of bypassing your rate-limiter with raw oscillators, generate code-only SFX once during unlock() using ctx.createBuffer(...) (or OfflineAudioContext) and drop them into this.buffers. Every sound—whether coded or generated—then automatically shares your cooldowns, voice caps, pitch jitter, compressor, and menu volume/mute sliders.

2. Post-process every local AI SFX before dropping it in public/audio/
A quick Python script (like your icon post-processing step) saves hours of mud in-game:

Trim leading silence: AI audio often leaves 50–300 ms of quiet air at the start, which makes towers feel sluggish or out of sync with projectile spawns.

Cut tails short: Keep rapid-fire shots and hits around 80–300 ms; long reverb tails stack into mush at x3 speed.

Peak-normalize + short fade-out: Normalize peaks consistently (e.g., -1 dB) and add a 10–30 ms fade-out so clips don't pop when cut off.

Export mono, watch format compatibility: Mono halves file size and plays cleanly on phones. Short SFX work safely everywhere as .wav or .mp3/.m4a (avoid relying purely on .ogg if iOS/Safari compatibility ever matters, since Android/Chromium handles .ogg fine while older Apple WebViews are pickier).





## 8. Sound inventory — what to create

Verified against actual game content: towers = cannon, sniper, bomber (splash), frost; enemies = grunt, runner, tank, boss (all `physical` today); buildings = guard post, outpost, campfire; NPCs = guard, raider, fire thrower (fire); 9 elements (physical, fire, ice, water, earth, wind, lightning, light, darkness). Limits come from §3; "high" = bypasses the 11-voice low cap.

**A. UI — Effects slider, code-synth first (instant, zero files)**

| ID | Fires when | Priority |
|---|---|---|
| `ui.click` | any button / slider / mute tap | high |
| `ui.build` | `onConfirmBuild` success | high |
| `ui.upgrade` | `onUpgrade` / `onUpgradeBuilding` success | high |
| `ui.sell` | `onSell` / `onSellBuilding` | high |
| `ui.deny` | toast with a reason (not-enough-gold, invalid-tile, max-tier) | high |
| `ui.gold` | gold gained on kill (55 ms / 3, low) | low |

**B. Tower shots — Effects, jitter 0.07, code-synth placeholders → CC0/AI later**

| ID | Fires when | Group (§3) |
|---|---|---|
| `tower.cannon.shot` | cannon fires shell | shots 65 ms / 3 |
| `tower.cannon.boom` | shell impact (aoe radius 0.8) | cannon 75 ms / 2 |
| `tower.bomber.launch` | bomber drops bomb | shots 65 ms / 3 |
| `tower.bomber.explosion` | bomb detonates (radius 1.6) | cannon 75 ms / 2 |
| `tower.sniper.shot` | bullet + tracer | shots 65 ms / 3 |
| `tower.frost.shot` | frost projectile launch | shots 65 ms / 3 |
| `tower.frost.impact` | frost hit / shatter | hits 75 ms / 3 |

**C. Combat common — Effects, low priority**

| ID | Fires when | Group (§3) |
|---|---|---|
| `hit.physical` | generic enemy hit (all current enemies are physical) | hits 75 ms / 3 |
| `status.burn` | burn tick sizzle | 90 ms / 2 |
| `status.frostbite` | frostbite tick | 90 ms / 2 |
| `status.resist` | resisted slow/DoT roll — `resistSeq` cue already diffed in `entitySync.ts` | 90 ms / 2 |
| `freeze.break` | hard-freeze shatter — `freezeResistSeq` cue already diffed in `entitySync.ts` | 75 ms / 2 |

**D. Enemy deaths — Effects**

| ID | Fires when | Group (§3) |
|---|---|---|
| `death.grunt` | grunt dies (55 ms / 3) | deaths |
| `death.runner` | runner dies — quick pop (45 ms / 3) | deaths |
| `death.tank` | tank dies — heavy (55 ms / 2) | deaths |
| `death.boss` | boss dies — big, high priority (200 ms / 1) | high |
| `death.<element>` × 8 | fire, ice, water, earth, wind, lightning, light, darkness — **only when elemental enemies ship** (no enemy def has an `element` yet; only the Fire Thrower NPC does) | future |

**E. NPCs and melee — Effects, low**

| ID | Fires when | Group (§3) |
|---|---|---|
| `melee.slash` | guard/raider clash — `meleeSeq` diff in `entitySync.ts` | melee 85 ms / 2 |
| `npc.fireThrower` | fire thrower attack (fire element) | melee 85 ms / 2 |

**F. Base and run flow — Effects, high priority**

| ID | Fires when | Limits |
|---|---|---|
| `beacon.hit` | enemy reaches the beacon | 500 ms / 1 |
| `wave.horn` | `onStartWave` | 500 ms / 1 |
| `wave.clear` | `waveClearBonus` / `betweenWaves` transition | 500 ms / 1 |
| `defeat` | run lost (`ctx.lives <= 0`) | one-shot |
| `victory` | run won (`ctx.victory`, after victory sequence) | one-shot |
| `boss.warn` | optional — boss wave spawn | 500 ms / 1 |

**G. Music — Music slider, local AI (ACE-Step 1.5), must loop cleanly**

| ID | World |
|---|---|
| `music.default` | Open Fields / meadow (also the pre-ElementWorlds fallback) |
| `music.water`, `music.fire`, `music.earth`, `music.wind`, `music.ice`, `music.lightning`, `music.light`, `music.darkness` | one per ElementWorlds theme (8) |

**H. Ambience — Effects slider, local AI, loopable, low-energy**

| ID | World |
|---|---|
| `ambience.default` | Open Fields / meadow |
| `ambience.<theme>` × 8 | same themes as music |

**Totals:** ~47 files now (6 UI + 7 tower + 5 combat + 4 deaths + 2 NPC + 5 flow + 9 music + 9 ambience), +8 elemental death layers later. Per `Docs/Music Generation.md`: A–E start as code-synth via `ctx.createBuffer()` into the same `buffers` map (they inherit cooldowns/caps/compressor); F horn/defeat/victory from local AI; G–H from local AI with the post-processing rules from §6.


 Final sound ID manifest (29 wired SFX + 1 music track)

 ┌────────────────────────┬─────────────────────────────────┬─────────────────────────────────────────────────────────────┐
 │ ID                     │ URL                             │ Limits                                                      │
 ├────────────────────────┼─────────────────────────────────┼─────────────────────────────────────────────────────────────┤
 │ ui.click               │ /audio/ui/click.mp3             │ high, 100 ms, 2v                                            │
 ├────────────────────────┼─────────────────────────────────┼─────────────────────────────────────────────────────────────┤
 │ ui.build               │ /audio/ui/build.mp3             │ high, 100 ms, 2v                                            │
 ├────────────────────────┼─────────────────────────────────┼─────────────────────────────────────────────────────────────┤
 │ ui.upgrade             │ /audio/ui/upgrade.mp3           │ high, 100 ms, 2v                                            │
 ├────────────────────────┼─────────────────────────────────┼─────────────────────────────────────────────────────────────┤
 │ ui.sell                │ /audio/ui/sell.mp3              │ high, 100 ms, 2v                                            │
 ├────────────────────────┼─────────────────────────────────┼─────────────────────────────────────────────────────────────┤
 │ ui.deny                │ /audio/ui/deny.mp3              │ high, 100 ms, 2v                                            │
 ├────────────────────────┼─────────────────────────────────┼─────────────────────────────────────────────────────────────┤
 │ ui.gold                │ /audio/ui/gold.mp3              │ low, 55 ms, 3v                                              │
 ├────────────────────────┼─────────────────────────────────┼─────────────────────────────────────────────────────────────┤
 │ tower.cannon.shot      │ /audio/sfx/cannon-shot.mp3      │ 65 ms, 3v, jitter 0.07                                      │
 ├────────────────────────┼─────────────────────────────────┼─────────────────────────────────────────────────────────────┤
 │ tower.sniper.shot      │ /audio/sfx/sniper-shot.mp3      │ 65 ms, 3v, jitter 0.07                                      │
 ├────────────────────────┼─────────────────────────────────┼─────────────────────────────────────────────────────────────┤
 │ tower.bomber.launch    │ /audio/sfx/bomber-launch.mp3    │ 65 ms, 3v, jitter 0.07                                      │
 ├────────────────────────┼─────────────────────────────────┼─────────────────────────────────────────────────────────────┤
 │ tower.frost.shot       │ /audio/sfx/frost-shot.mp3       │ 65 ms, 3v, jitter 0.07                                      │
 ├────────────────────────┼─────────────────────────────────┼─────────────────────────────────────────────────────────────┤
 │ tower.cannon.boom      │ /audio/sfx/cannon-boom.mp3      │ 75 ms, 2v                                                   │
 ├────────────────────────┼─────────────────────────────────┼─────────────────────────────────────────────────────────────┤
 │ tower.bomber.explosion │ /audio/sfx/bomber-explosion.mp3 │ 75 ms, 2v                                                   │
 ├────────────────────────┼─────────────────────────────────┼─────────────────────────────────────────────────────────────┤
 │ tower.frost.impact     │ /audio/sfx/frost-impact.mp3     │ 75 ms, 3v, jitter 0.07                                      │
 ├────────────────────────┼─────────────────────────────────┼─────────────────────────────────────────────────────────────┤
 │ hit.physical           │ /audio/sfx/hit.mp3              │ 75 ms, 3v, jitter 0.07                                      │
 ├────────────────────────┼─────────────────────────────────┼─────────────────────────────────────────────────────────────┤
 │ status.burn            │ /audio/sfx/burn.mp3             │ 90 ms, 2v                                                   │
 ├────────────────────────┼─────────────────────────────────┼─────────────────────────────────────────────────────────────┤
 │ status.frostbite       │ /audio/sfx/frostbite.mp3        │ 90 ms, 2v                                                   │
 ├────────────────────────┼─────────────────────────────────┼─────────────────────────────────────────────────────────────┤
 │ status.resist          │ /audio/sfx/resist.mp3           │ 90 ms, 2v                                                   │
 ├────────────────────────┼─────────────────────────────────┼─────────────────────────────────────────────────────────────┤
 │ freeze.break           │ /audio/sfx/freeze-break.mp3     │ 75 ms, 2v (registered, hook pending frozen true→false diff) │
 ├────────────────────────┼─────────────────────────────────┼─────────────────────────────────────────────────────────────┤
 │ death.grunt            │ /audio/sfx/death-grunt.mp3      │ 55 ms, 3v                                                   │
 ├────────────────────────┼─────────────────────────────────┼─────────────────────────────────────────────────────────────┤
 │ death.runner           │ /audio/sfx/death-runner.mp3     │ 45 ms, 3v                                                   │
 ├────────────────────────┼─────────────────────────────────┼─────────────────────────────────────────────────────────────┤
 │ death.tank             │ /audio/sfx/death-tank.mp3       │ 55 ms, 2v                                                   │
 ├────────────────────────┼─────────────────────────────────┼─────────────────────────────────────────────────────────────┤
 │ death.boss             │ /audio/sfx/death-boss.mp3       │ high, 200 ms, 1v                                            │
 ├────────────────────────┼─────────────────────────────────┼─────────────────────────────────────────────────────────────┤
 │ melee.slash            │ /audio/sfx/melee.mp3            │ 85 ms, 2v                                                   │
 ├────────────────────────┼─────────────────────────────────┼─────────────────────────────────────────────────────────────┤
 │ npc.fireThrower        │ /audio/sfx/firethrower.mp3      │ 85 ms, 2v                                                   │
 ├────────────────────────┼─────────────────────────────────┼─────────────────────────────────────────────────────────────┤
 │ beacon.hit             │ /audio/sfx/beacon.mp3           │ high, 500 ms, 1v                                            │
 ├────────────────────────┼─────────────────────────────────┼─────────────────────────────────────────────────────────────┤
 │ wave.horn              │ /audio/sfx/horn.mp3             │ high, 500 ms, 1v                                            │
 ├────────────────────────┼─────────────────────────────────┼─────────────────────────────────────────────────────────────┤
 │ wave.clear             │ /audio/sfx/wave-clear.mp3       │ high, 500 ms, 1v                                            │
 ├────────────────────────┼─────────────────────────────────┼─────────────────────────────────────────────────────────────┤
 │ defeat                 │ /audio/sfx/defeat.mp3           │ high, 1000 ms, 1v                                           │
 ├────────────────────────┼─────────────────────────────────┼─────────────────────────────────────────────────────────────┤
 │ victory                │ /audio/sfx/victory.mp3          │ high, 1000 ms, 1v                                           │
 ├────────────────────────┼─────────────────────────────────┼─────────────────────────────────────────────────────────────┤
 │ MUSIC_DEFAULT          │ /audio/music/default.mp3        │ looping HTMLAudio, 400 ms cross-fade                        │
 └────────────────────────┴─────────────────────────────────┴─────────────────────────────────────────────────────────────┘

 Open items unchanged: no files under public/audio/ yet (all cues silent no-ops until placeholders land), freeze.break hook and DoT-kill events
 deferred, per-world audio blocked on ElementWorlds.