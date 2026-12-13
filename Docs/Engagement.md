> **Status-Legende (Code-Audit):** ✅ vorhanden = bereits im Code · 🟡 partial = Grundlage/Ansätze stehen · 🔴 todo = noch offen
>
> **Überblick:** Die Determinismus-Kern-Engine aus Abschnitt 2 (seedbarer PRNG, Fixed Timestep, getrennte Visuals-RNG, deterministische Map-Gen) steht und ist getestet. Offen: Wrapper-Setup (Abschnitt 1), Save-Layer, Input-Kapselung, `Math.pow`/`Math.hypot`-Härtung sowie die gesamte Chat-Integration (Abschnitt 3).

## 1. Tech-Stack, Wrapper & Plattform-Architektur

Ein HTML/Three.js-Singleplayer-Spiel lässt sich problemlos über Web-Wrapper auf Steam (Desktop) und Android (Mobile) veröffentlichen.

| Zielplattform | Empfohlene Wrapper | Vorteile | Wichtige Hinweise / Risiken | Status |
| --- | --- | --- | --- | --- |
| **Steam (Desktop)** | Electron (Empfehlung) oder Tauri | Voller Zugriff auf die Steamworks-API (Achievements, Cloud Saves, Controller-Support) über Bibliotheken wie `steamworks.js`. | Electron bündelt Chromium (~100–150 MB Basisgröße). Tauri ist deutlich leichter (~10 MB), nutzt aber die OS-WebView, was zu kleinen WebGL-Unterschieden zwischen Windows, macOS und Linux führen kann. | 🔴 todo |
| **Android (Mobile)** | Capacitor (Empfehlung) oder Cordova | Einfacher Zugriff auf native Plugins (Google Play Games, Haptik, In-App-Käufe, Dateisystem). | Mobile WebViews sind anfällig für Thermal Throttling und Garbage-Collection-Ruckler, wenn Three.js pro Frame zu viele neue Objekte erzeugt. | 🔴 todo |

> **Status:** 🔴 todo — Das Repo ist ein reiner Vite-Web-Build; in `package.json` ist weder ein Desktop-Wrapper (Electron/Tauri) noch ein Mobile-Wrapper (Capacitor/Cordova) konfiguriert.

### Vier technische Grundregeln während der Entwicklung:

1. **Save-System früh abstrahieren:** Nicht hart an `localStorage` binden, sondern eine eigene Speicher-/Lade-Abstraktionsschicht bauen, um später problemlos auf Steam Cloud Saves und das native Android-Dateisystem umzustellen. — **🟡 partial**: Die Anschlussstellen stehen (`rng.state`-Serialisierung, `buildContext({ rngState })`, Resume-Test in `sim.test.ts`), aber die eigentliche Schicht fehlt — `src/save/` ist leer und `SavedRun` (`store.ts`) ist nur ein Placeholder.
2. **Speicher & Draw-Calls im Blick behalten:** `Vector3`- und `Matrix4`-Instanzen im `requestAnimationFrame`-Loop wiederverwenden (kein `new` pro Frame) und ungenutzte Geometrien sowie Texturen konsequent mit `.dispose()` freigeben. — **✅ vorhanden**: `entitySync.ts` arbeitet mit vorallocierten tmp-Objekten (`tmpVec`, `tmpMat4`, …), Geometrie-Builder laufen one-shot (kein `new` pro Frame), und `.dispose()` ist in allen Render-Modulen konsequent belegt.
3. **Input-Manager trennen:** Spielaktionen (z. B. Platzieren, Interagieren) sauber von der Hardware-Eingabe trennen, um Maus/Tastatur, Gamepad und Touch-Steuerung parallel abzudecken. — **🟡 partial**: `HUDHandlers`-Injektion sowie Kamera-Touch/Pointer (`camera.ts`) existieren; aber Keyboard sitzt als rohe Listener in `hud.tsx`/`main.tsx`, ein Gamepad fehlt komplett, und eine gekapselte Aktions-Schicht (Spielaktion ⇄ Hardware) steht noch nicht.

#####################################
#####################################
4. **Build schützen:** Den Produktions-Build vor dem Verpacken über einen Bundler wie Vite laufen lassen (Minifizierung & Obfuskation aktivieren), damit der Quellcode nicht trivial auslesbar ist. — **🟡 partial**: Minifizierung läuft über den Vite-Default (esbuild), Obfuskation ist aber nicht konfiguriert. Kritisch: `main.tsx:419` setzt `window.tdg` (ctx/sim/useUI) **nicht** DEV-gegate — in Production über die Console zugreifbar; auf `import.meta.env.DEV` umstellen.
Protection Level	Recommended Approach	Why It Works
Baseline (Recommended)	Vite Default Minification (esbuild or terser)	Strips comments, removes whitespace, and renames local variables to single letters (a, b, c) with zero performance cost.
targeted Obfuscation	Obfuscate Specific Files Only	If you have a proprietary algorithm (like custom procedural generation), use vite-plugin-javascript-obfuscator only on that specific module—never on your render loop or Three.js library code
Since your game is 100% procedural code with zero external assets, targeted obfuscation does help against "copy-paste" cloners—as long as you keep it out of your Three.js render loop.
Because all of your gameplay, procedural geometry, and mechanics live directly in your JavaScript, standard Vite minification leaves your structural logic relatively easy to read and re-skin. However, you don't want to tank your framerate by obfuscating everything.

How to Protect Pure-Code Games Without Killing FPS

1. Separate Your Code into "Hot" and "Cold" Modules
	• Hot Code (Do NOT Obfuscate): Your requestAnimationFrame loop, Three.js mesh updates, camera movement, and physics step. Leave these to Vite's standard fast minification.
	• Cold Code (Obfuscate): Level/map generation formulas, enemy AI rules, scoring/economy math, progression curves, and state machines. Obfuscating functions that only run once per level or on specific events has zero impact on your FPS.
2. Use Vite's vite-plugin-javascript-obfuscator Selectively
Configure the plugin in your vite.config.js to only target your game logic folder (e.g., src/logic/**), excluding node_modules (Three.js) and your main render loop.
	• Enable: stringArray (hides text/keys), renameGlobals (if safe), and moderate controlFlowFlattening (set threshold to 0.5 instead of 1.0).
	• Disable: debugProtection (this constantly triggers debugger statements, which lags the browser and annoys legitimate players) and selfDefending (can break strict-mode Vite builds).
3. Move Core Math to WebAssembly (WASM) — The Best Defense
If you want the strongest protection without sacrificing speed, compile your core game logic or procedural generation algorithms into WebAssembly (using Rust, C++, or AssemblyScript).
	• Instead of readable JavaScript, copy-pasters only see compiled binary machine instructions, which are vastly harder to reverse-engineer than obfuscated JS.
	• It often runs faster than standard JavaScript for heavy procedural math.
4. Lock Down vite.config.js Basics
Make sure you aren't accidentally handing over the clean source code alongside your build:js
export default defineConfig({
  build: {
    sourcemap: false, // Prevents DevTools from reconstructing your original files
    minify: 'terser', // Slightly more aggressive variable mangling than default esbuild
    terserOptions: {
      compress: { drop_console: true }, // Removes helpful debug logs
    },
  },
});
Audit item 4 is now fully done — including the critical finding, which was real. Status:

 ✅ What was already complete (this session)

 - Targeted obfuscation — vite-plugin-javascript-obfuscator on src/sim/** only, render loop + Three.js excluded, stringArray + renameGlobals +
   controlFlowFlattening@0.5, debugProtection/selfDefending off
 - build.sourcemap: false — 0 .map files shipped
 - minify: 'terser' + drop_console: true — installed terser (Vite 5 needs it separately); verified zero console.* in bundle

 🔴 The critical window.tdg finding — real, and now fixed

 The audit's line number was stale, but the finding was valid: src/main.tsx:507 (not 419) had

 ```ts
   (window as any).tdg = { ctx, sim, game, startWave, getCtx: () => ctx, useUI };
 ```

 outside the DEV block — in production anyone could open DevTools and run window.tdg.ctx.gold = 999999, mutate the ECS via sim, or force waves. My
 earlier grep had missed it (the line also contained requestAnimationFrame, which my filter excluded). Fixed by wrapping it in if (import.meta.env.DEV)
 { ... } — terser dead-code-eliminates it entirely. Verified: window.tdg is gone from the production bundle (0 matches), dev still gets the handle.
 Nothing else in the codebase read it, so no breakage.

 Status vs. the recommendation table

 ┌───────────────────────┬─────────────────────────────────────────────────────────────────────────────────────────┐
 │ Approach              │ Status                                                                                  │
 ├───────────────────────┼─────────────────────────────────────────────────────────────────────────────────────────┤
 │ Baseline minification │ ✅ Exceeded — terser > esbuild default                                                  │
 ├───────────────────────┼─────────────────────────────────────────────────────────────────────────────────────────┤
 │ Targeted obfuscation  │ ✅ src/sim/** only, hot render loop untouched                                           │
 ├───────────────────────┼─────────────────────────────────────────────────────────────────────────────────────────┤
 │ WASM core math        │ ⬜ Not done — optional next step if you want stronger protection for the procedural gen │
 └───────────────────────┴─────────────────────────────────────────────────────────────────────────────────────────┘

 One nuance on hot/cold separation: src/sim/ contains both cold logic (economy, placement, world gen) and per-tick systems (movement, projectile,
 targeting) — those are obfuscated at the moderate 0.5 threshold per your earlier spec. If FPS profiling ever shows cost there, exclude just those two
 files from include; happy to set that up if you want.
#####################################
#######################################

---

## 2. Deterministisches Seed-System (Plattformübergreifend)

Da JavaScript auf Desktop-Chromium (Steam) und mobilen WebViews (Android) identisch läuft, erzeugt ein Seed-basiertes Spiel auf jedem Gerät exakt dieselben Level, Gegnerwellen und Events – sofern die Berechnung deterministisch bleibt.

### Vier Regeln für 100 % Determinismus zwischen PC und Mobile:

1. **Kein `Math.random()`:** Jede Zufallsberechnung in der Spiellogik muss über einen seedbaren PRNG wie mulberry32 oder das npm-Paket `seedrandom` laufen. — **✅ vorhanden**: `src/sim/rng.ts` (mulberry32, serialisierbarer State + Resume); `Math.random()` kommt ausschließlich in `src/render/*` vor; abgesichert durch die Tests „seeded rng“ & „rng resume“ (`sim.test.ts`).
2. **Spiellogik von der Framerate entkoppeln:** Ein Steam-PC mit 144 Hz und ein Smartphone mit 60 Hz rufen `requestAnimationFrame` unterschiedlich oft auf. Spiellogik und RNG-Aufrufe müssen auf einem festen Zeitschritt (Fixed Timestep, z. B. 60 Ticks/Sekunde) laufen, damit Framerate-Unterschiede oder Lags die RNG-Sequenz nicht verschieben. — **✅ vorhanden**: `src/sim/runner.ts` — `DT = 1/60`, Akkumulator, `MAX_STEPS = 8` mit Spiral-of-Death-Schutz; Spiel-Geschwindigkeit (1x/2x/3x) = Mehrfach-Steps pro Renderframe; `performance.now()` fließt nie in die Sim.
3. **Visuelle Effekte vom Gameplay-RNG trennen:** Partikel, Camera-Shake oder Umgebungsanimationen dürfen niemals den Gameplay-RNG anzapfen, sondern brauchen einen eigenen ungeseedeten Zufallsgenerator. Sonst verändern unterschiedliche Grafik-Settings auf PC und Handy den Spielverlauf. — **✅ vorhanden**: Alle `Math.random()`-Aufrufe liegen in `src/render/*` (VFX, Partikel, Popups, Ambient); Gameplay-Zufall läuft nur über `ctx.rng` (`waveSpawner.ts:49`, `attack.ts:106,115`, `buildings.ts:151,196`).
4. **Floating-Point-Unterschiede vermeiden:** Da x86-CPUs (PC) und ARM-CPUs (Android) bei komplexen Gleitkommazahlen minimal abweichen können, sollten Kern-Seed-Berechnungen, Grid-Generierung und Loot-Tabellen möglichst auf Ganzzahlen (Integers) basieren. — **🔴 todo**: Die Grid-Generierung ist bereits integer-sicher (`scatterFlora`-Entscheidungen deterministisch), aber zwei implementation-defined Funktionen stecken in gameplay-kritischen Pfaden: `Math.pow` in der Wave-Skalierung (`context.ts:175`, `waveSpawner.ts:62`) und `Math.hypot` in ~15 Stellen (Targeting, Movement, Projectile, Attack, NPC-Garrison). Nicht plattformgarantiert bit-identisch — schon eine 1-ulp-Abweichung lässt einen Run auf ARM vs. x86 divergieren. Fix: Wave-HP als Integer-Tabelle (Basispunkte) und Reichweiten-Checks als `dx² + dy² ≤ range²` (nur exakte IEEE-754-Operationen).

### Features für Streamer, Freunde & Community:

1. **Kurze, lesbare Seed-Codes:** Statt langer Zahlenkolonnen (wie 8492019482) kurze alphanumerische Codes mit 6–8 Zeichen (z. B. `DRAGON7` oder `K9X2P`) verwenden und intern in einen numerischen Seed hashen – so können Zuschauer den Code mühelos aus dem Stream-Chat abtippen. — **🟡 partial**: Der Hash-Weg steht bereits — jeder String (`?seed=DRAGON7` bzw. `#/DRAGON7`) wird per FNV-1a auf uint32 gehasht (`store.ts`, `parseSeedInfo`). Es fehlt aber jede Seed-Ausgabe im Spiel, sodass Zuschauer aktuell keine Codes weitergeben können.
2. **Automatischer „Daily Run"-Seed:** Täglich ein fester Seed basierend auf dem aktuellen UTC-Datum (z. B. 2026-12-10), damit alle Spieler auf Steam und Android ohne Code-Eingabe dieselbe Tages-Challenge spielen können. — **🔴 todo**: Im Code bisher nicht vorhanden (kein datumsbasierter Seed).
3. **In-Game-Anzeige & Copy-Button:** Aktiven Seed dezent in einer Bildschirmecke anzeigen (gut sichtbar für Stream-Overlays) und einen 1-Klick-„Copy Seed"-Button auf dem Game-Over-Screen einbauen. — **🔴 todo**: Existiert nur als transienter Toast, wenn der Seed aus der URL kommt (`main.tsx:279`); dauerhafte Ecken-Anzeige, Copy-Button und Game-Over-Integration fehlen.
4. **Identisches Balancing:** Spawn-Raten, Schaden und Physik müssen auf Android und Steam exakt gleich sein, damit Highscore-Vergleiche fair bleiben. — **🟡 partial**: Alle Systeme laufen plattformunabhängig über dieselben Code-Pfade, aber solange die `Math.pow`/`Math.hypot`-Punkte aus Regel 4 offen sind, ist „exakt gleich auf PC & Mobile“ nicht garantiert.

---

## 3. Serverlose Live-Chat-Integration („Between-Waves Voting")

Für Community-Interaktion im Livestream wird kein eigener Backend-Server benötigt. Da das Steam-Spiel in einem Chromium-Wrapper (Electron/Tauri) läuft, hat der Client direkten Zugriff auf WebSockets und Node.js-Bibliotheken und liest den Chat lokal auf dem PC des Streamers aus.

> **Status:** 🔴 todo — komplette Sektion offen: kein Chat-/Streaming-Code im Repo, keine WebSocket- oder `tmi.js`-Dependencies in `package.json`.

### Anbindung nach Streaming-Plattform:

- **Twitch (am einfachsten, ohne Login):** Läuft über IRC via WebSockets (`wss://irc-ws.chat.twitch.tv:443`). Mit der Bibliothek `tmi.js` gibt der Streamer im Spiel nur seinen Kanalnamen ein; der Client verbindet sich anonym (als `justinfan12345`) ohne OAuth-Token oder API-Keys. — **🔴 todo**
- **YouTube Live (ohne Server, etwas mehr Setup):** Erlaubt kein anonymes Mitlesen. Entweder über die offizielle `liveChatMessages` REST API (Streamer hinterlegt einen kostenlosen Google Cloud API-Key oder nutzt ein lokales OAuth-Popup) oder über eine Node.js-Scraper-Library in Electron. — **🔴 todo**
- **TikTok / Kick:** Über inoffizielle Open-Source-Node.js-Bibliotheken (z. B. `tiktok-live-connector`) im Electron Main-Process, die Nachrichten per IPC an Three.js weiterleiten. — **🔴 todo**

### Design & UX der Abstimmung zwischen den Wellen:

1. **Kontraststarke Grid-Koordinaten:** In der Bauphase klare Koordinaten (z. B. A1, B4, C2) auf den Spielfeldern einblenden, die auch bei komprimierten 720p-Mobile-Streams gut lesbar bleiben. — **🔴 todo**
2. **Simples Chat-Kommando & Spam-Schutz:** Zuschauer tippen nur die Koordinate (z. B. B4 oder `!B4`). Auswertung über case-insensitive Regex; maximal eine Stimme pro eindeutigem Username und Welle, um Spam zu verhindern. — **🔴 todo**
3. **Live-Fortschritt im 3D-Terrain:** Die Top-3-Felder während des Countdowns direkt auf der 3D-Karte hervorheben – inklusive schwebender Stimmenanzahl oder Prozentbalken, damit Chat und Streamer das Kopf-an-Kopf-Rennen live sehen. — **🔴 todo**
4. **Stream-Delay ausgleichen:** Livestreams haben typischerweise 3–10 Sekunden Verzögerung. Der Abstimmungs-Timer sollte mindestens 20–30 Sekunden laufen und idealerweise einen Latenz-Schieberegler in den Streamer-Einstellungen bieten. — **🔴 todo**

### Saubere Architektur & Streamer-Kontrolle:

Den Chat-Listener als isoliertes „Streamer Mode"-Modul nur im Steam-Build aktivieren (nicht auf Android). Das Gewinner-Feld als leuchtende Empfehlung auf der Karte markieren und dem Streamer einen Toggle zwischen „Auto-Build Chat's Choice" und „Streamer bestätigt selbst“ geben, um Trolling zu verhindern. — **🔴 todo**

---

## 4. Markt-Nische, Wachstums-Loop & Stolperfallen

Die Kombination aus plattformübergreifendem Seed-Sharing + serverloser Chat-Integration + rundenbasiertem Wave-Builder bildet eine starke, organische Wachstums-Nische unter dem Leitmotiv: **„Play Along With Your Favorite Streamer"**.

### Warum diese Kombination funktioniert:

1. **Viraler Akquise-Loop:** Streamer lieben Chat-Integrationen, weil sie Watchtime und Interaktion steigern. Zuschauer auf dem Smartphone oder PC können sich das Spiel sofort holen, den Seed des Streamers eingeben und beweisen, dass sie dieselbe Karte besser meistern.
2. **„Backseat Gaming" konstruktiv nutzen:** Bei Wave-Buildern und Tower-Defense-Spielen wollen Zuschauer dem Streamer ohnehin ständig sagen, wo er bauen soll. Das Grid-Voting macht aus diesem Impuls eine offizielle Spielmechanik.
3. **Null Serverkosten:** Du bekommst das soziale Gefühl eines Live-Service-Spiels zu den Betriebskosten eines reinen Singleplayer-Titels.

### Markt-Beweise & dein Alleinstellungsmerkmal:

- Thronefall & Islanders belegen die hohe Nachfrage nach minimalistischen Low-Poly-3D-Wave-Defense-/Grid-Buildern.
- Cult of the Lamb & Choice Chamber zeigen den Reichweiten-Boost durch Twitch-Integration.
- Balatro & Slay the Spire beweisen, wie stark teilbare Seed-Codes Community-Challenges und YouTube-Content antreiben.
- **Dein Vorteil:** Fast alle Steam-Spiele mit Twitch-Integration sind reine PC-Titel für 15–20 $, was für mobile Zuschauer eine hohe Hürde darstellt. Eine günstige/kostenlose Android-Companion-Version zum sofortigen Mitspielen des Streamer-Seeds senkt diese Einstiegshürde drastisch.

### Drei typische Fehler, die du vermeiden solltest:

1. **Kein reines Streamer-Gimmick bauen:** Das Spiel muss sich im Kern als knackiger, belohnender Singleplayer-Loop auf PC und Android großartig spielen – auch für Spieler, die Twitch nie nutzen.
2. **Soft-Locks & Chat-Trolling abfangen:** Eine einzige schlechte Platzierung kann in Wave-Buildern den ganzen Run ruinieren. Lasse das Chat-Voting entweder als visuelle Empfehlung wirken (und belohne den Streamer mit einem kleinen Ressourcen-Bonus, wenn er dem Rat des Chats folgt) oder beschränke das Voting auf gültige, sichere Felder.
3. **Reibungsloses Android-Onboarding:** Wenn ein Zuschauer mitten im Stream die Android-App herunterlädt, um den Seed nachzuspielen, darf die „Custom Seed"-Eingabe nicht hinter einem 20-Minuten-Tutorial versteckt sein, sondern muss direkt vom Hauptmenü aus erreichbar sein.

################################################
Target 15 to 20 waves (~5–8 minutes at x2/x3 speed, ~10–14 minutes at x1) for a standard run, and pair between-wave auto-save with a Wave 20 Victory + optional Endless Mode instead of forcing a full restart when the app closes.1. Ideal Wave Count & Session LengthCasual smartphone players play in 4–8 minute bursts (commutes, breaks, waiting in line), whereas streamers want fast action, escalating chaos, and a clear finish line to beat.AudienceTarget WavesReal-Time Length (x2–x3)Pacing ArcCasual Mobile15–20 waves5–8 minStart with enough gold for 2–3 towers immediately -> mid-game upgrades/elemental synergies (Waves 6–14) -> climax boss wave (Wave 15 or 20).Streamers & Core Players20 waves + Endless6–8 min (core) + 10–20 min (endless)Beat Wave 20 for an official win/time score, then push Endless waves until overwhelmed.Front-load Wave 1: Skip slow "place one tower and wait 40 seconds" openings. Give enough starting gold to place 2–3 towers before Wave 1 starts so both mobile players and stream viewers see action within 10 seconds.Keep wave durations tight: Aim for 15–25 seconds per wave at x1 (under 10 seconds at x3), with an optional early-send wave button or auto-wave toggle so there is zero dead air.2. Save & Continue vs. Restart on Next OpenDo not use "no save + restart on next open" on smartphones. Unlike desktop players who keep a game window open, iOS and Android aggressively purge backgrounded WebViews, browser tabs, and APKs from RAM the moment a player answers a message or locks their screen. Losing a 12-minute run at Wave 18 because of an OS memory kill feels like a crash, not roguelike difficulty, and drives immediate uninstalls.At the same time, letting players endlessly save and reload removes tension. Use a roguelike auto-save hybrid (which fits directly into your .menu-save-box slot):Auto-save at the start of every wave: Since your simulation is seed-driven, you only need to serialize lightweight state (seed, wave, gold, lives, and placed towers/buildings + upgrades) whenever a wave finishes.Offer "Continue Run" on open: If an active save exists when the app opens, show a prominent Continue (Wave X) button alongside New Run.Delete the active save on Victory or Game Over: Clearing the save the moment a run ends prevents players from force-closing to undo leaks while still protecting them against phone interruptions.Cap the main run at Wave 20, then unlock Endless: Casual players get a satisfying Victory screen in one sitting, while players who want a long, multi-session climb can click "Continue into Endless" right from the Victory screen.3. Hooking Streamers & ViewersYour seed system (?seed=...) and x1/x2/x3 speed controls are already two of the best tools for stream watchability. Lean into them with four low-scope additions:Put "Copy Seed" on the Game Over & Victory Screen: You already have a seed copy button in the top HUD and a run stats grid on the death screen. Adding a Copy Seed button right next to the final wave stats lets streamers challenge chat ("Beat my seed") and lets viewers copy the exact seed from a stream or VOD to play the identical map and wave layout.Every-5-Waves Risk/Reward Choices: At Waves 5, 10, and 15, pause briefly (or show a non-intrusive card) with 2–3 modifiers—for example: "+35% Enemy Speed for +50% Gold" or "Enemies gain Fire resistance, Towers gain +20% Crit". Streamers naturally poll chat ("Left or right?") every couple of minutes, turning passive viewers into backseat players without needing Twitch API integration.Distinct Boss Milestones & Elemental Spectacle: Viewers judge a tower defense game by how readable and chaotic the screen looks at peak intensity. Give Wave 10 a mini-boss and Wave 20 a large elemental boss with distinct silhouettes and clear visual effects so 15-second clips look exciting on TikTok, Shorts, and Twitch.Screenshot-Ready End Card: On Victory or Game Over, display Map Theme + Seed + Wave Reached + Total Kills / MVP Tower in one clean card so players and streamers can screenshot and share runs directly on Discord or social feeds.


########################################################




Right now, your game is a solid playable alpha / vertical slice, not ready for a commercial Steam or App Store release. If you launch it in its current state, players will see every tower, building, and enemy within 25 minutes, hit an unfinished save slot with no victory condition, and either refund on Steam or bounce off mobile.That said, the core mechanics are genuinely worth finishing. With 4–6 weeks of focused feature completion, this has a realistic shot as a $3.99–$5.99 roguelite tower defense on Steam or a mobile release on Google Play first.What You Already Have That WorksA real tactical hook: Combining classic towers (Cannon, Sniper, Bomber, Frost) with physical blocker and roamer garrisons (Guards, Raiders, Campfire warmth + revive) gives the game genuine spatial positioning rather than feeling like a barebones path-only clone.Strong technical bones: Deterministic seeds (?seed=), instanced 3D rendering (EnemyFleet, AllyFleet), custom shaders, x1/x2/x3 pacing, and a clean mobile-ready HUD give you a smooth, lightweight engine to build on.Why It Would Struggle If Shipped TodayContent runs out too fast: Four towers, three buildings, and four enemy types are fully solved in one or two runs. On Steam, where players can refund within 2 hours, thin content kills launch momentum immediately.No progression or finish line: Your save slot is still a placeholder, there is no Wave 20 Victory state (only infinite scaling until death), and there is no meta-progression, unlock tree, or difficulty tier to pull players into a second session.Your best roguelite hooks aren't wired yet: Elite enemies, gold multipliers, and item drops (critChip, critCore, shields, attack speed) already exist in ENEMY_DEFS, but until they drop mid-run and change player builds, runs feel too repetitive.Missing sensory polish & map identity: Sound effects, music, and real mechanical differences across your elemental map themes (beyond visual reskins) are mandatory before asking players for money.Platform Reality Check for Your Stack (Three.js + React)PlatformEntry Cost & RulesFit for Your Game TodayRealistic OutcomeSteam (PC)$100 one-time fee (recoupable after $1,000 gross revenue)Too thin right now, but best long-term fit if you lean into roguelite items, seed challenges, and achievementsNiche indie roguelite TDs with crisp visuals and seed sharing sell decently at $3.99–$5.99 if replayability is strong.Google Play (Android)$25 one-time fee (new personal accounts require 12 testers for 14 days)Closest to ready—your touch HUD and x1–x3 pacing already suit 5–8 minute mobile sessionsGood low-risk place to test real mobile retention, though paid mobile games rarely sell without an audience.Apple App Store (iOS)$99/year recurring fee + strict App ReviewHigh rejection risk—Apple routinely rejects HTML5/WebView wrappers under Guideline 4.2 unless they feel deeply native and content-completeHardest storefront to recoup fees on for a solo indie web-wrapped game.The Smartest Path Before Paying Any Store FeesValidate for free on itch.io and Reddit first ($0): Export a free web demo with a Wave 20 Victory screen and share it on r/TowerDefense and r/roguelites. Watch whether strangers finish a run, replay a second time, or share seeds—if they don't do it for free, paying Steam or Apple fees won't change that.Finish the roguelite loop: Wire up elites, gold-multi enemies, and item drops; add between-wave auto-save; and build a lightweight permanent unlock screen (starting gold, extra starting items, new map themes) funded by run points.Give each elemental map one real gameplay rule: Even a simple rule per theme (e.g., Ice boosts slow duration, Fire boosts burn DPS, Wind increases projectile speed) turns your 8 themes from cosmetics into strategic replayability.Add sound effects and music: Crisp hit sounds, upgrade chimes, wave horns, and a subtle ambient loop will double the perceived quality of the game overnight.Ship Steam + Android first, hold off on iOS: Package desktop via Tauri or Electron with Steamworks (achievements + Steam Cloud saves) and Android via Capacitor. Only pay the recurring $99/year Apple fee once Steam or Android proves players actually stick around.