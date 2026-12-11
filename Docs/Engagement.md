## 1. Tech-Stack, Wrapper & Plattform-Architektur

Ein HTML/Three.js-Singleplayer-Spiel lässt sich problemlos über Web-Wrapper auf Steam (Desktop) und Android (Mobile) veröffentlichen.

| Zielplattform | Empfohlene Wrapper | Vorteile | Wichtige Hinweise / Risiken |
| --- | --- | --- | --- |
| **Steam (Desktop)** | Electron (Empfehlung) oder Tauri | Voller Zugriff auf die Steamworks-API (Achievements, Cloud Saves, Controller-Support) über Bibliotheken wie `steamworks.js`. | Electron bündelt Chromium (~100–150 MB Basisgröße). Tauri ist deutlich leichter (~10 MB), nutzt aber die OS-WebView, was zu kleinen WebGL-Unterschieden zwischen Windows, macOS und Linux führen kann. |
| **Android (Mobile)** | Capacitor (Empfehlung) oder Cordova | Einfacher Zugriff auf native Plugins (Google Play Games, Haptik, In-App-Käufe, Dateisystem). | Mobile WebViews sind anfällig für Thermal Throttling und Garbage-Collection-Ruckler, wenn Three.js pro Frame zu viele neue Objekte erzeugt. |

### Vier technische Grundregeln während der Entwicklung:

1. **Save-System früh abstrahieren:** Nicht hart an `localStorage` binden, sondern eine eigene Speicher-/Lade-Abstraktionsschicht bauen, um später problemlos auf Steam Cloud Saves und das native Android-Dateisystem umzustellen.
2. **Speicher & Draw-Calls im Blick behalten:** `Vector3`- und `Matrix4`-Instanzen im `requestAnimationFrame`-Loop wiederverwenden (kein `new` pro Frame) und ungenutzte Geometrien sowie Texturen konsequent mit `.dispose()` freigeben.
3. **Input-Manager trennen:** Spielaktionen (z. B. Platzieren, Interagieren) sauber von der Hardware-Eingabe trennen, um Maus/Tastatur, Gamepad und Touch-Steuerung parallel abzudecken.
4. **Build schützen:** Den Produktions-Build vor dem Verpacken über einen Bundler wie Vite laufen lassen (Minifizierung & Obfuskation aktivieren), damit der Quellcode nicht trivial auslesbar ist.

---

## 2. Deterministisches Seed-System (Plattformübergreifend)

Da JavaScript auf Desktop-Chromium (Steam) und mobilen WebViews (Android) identisch läuft, erzeugt ein Seed-basiertes Spiel auf jedem Gerät exakt dieselben Level, Gegnerwellen und Events – sofern die Berechnung deterministisch bleibt.

### Vier Regeln für 100 % Determinismus zwischen PC und Mobile:

1. **Kein `Math.random()`:** Jede Zufallsberechnung in der Spiellogik muss über einen seedbaren PRNG wie mulberry32 oder das npm-Paket `seedrandom` laufen.
2. **Spiellogik von der Framerate entkoppeln:** Ein Steam-PC mit 144 Hz und ein Smartphone mit 60 Hz rufen `requestAnimationFrame` unterschiedlich oft auf. Spiellogik und RNG-Aufrufe müssen auf einem festen Zeitschritt (Fixed Timestep, z. B. 60 Ticks/Sekunde) laufen, damit Framerate-Unterschiede oder Lags die RNG-Sequenz nicht verschieben.
3. **Visuelle Effekte vom Gameplay-RNG trennen:** Partikel, Camera-Shake oder Umgebungsanimationen dürfen niemals den Gameplay-RNG anzapfen, sondern brauchen einen eigenen ungeseedeten Zufallsgenerator. Sonst verändern unterschiedliche Grafik-Settings auf PC und Handy den Spielverlauf.
4. **Floating-Point-Unterschiede vermeiden:** Da x86-CPUs (PC) und ARM-CPUs (Android) bei komplexen Gleitkommazahlen minimal abweichen können, sollten Kern-Seed-Berechnungen, Grid-Generierung und Loot-Tabellen möglichst auf Ganzzahlen (Integers) basieren.

### Features für Streamer, Freunde & Community:

1. **Kurze, lesbare Seed-Codes:** Statt langer Zahlenkolonnen (wie 8492019482) kurze alphanumerische Codes mit 6–8 Zeichen (z. B. `DRAGON7` oder `K9X2P`) verwenden und intern in einen numerischen Seed hashen – so können Zuschauer den Code mühelos aus dem Stream-Chat abtippen.
2. **Automatischer „Daily Run"-Seed:** Täglich ein fester Seed basierend auf dem aktuellen UTC-Datum (z. B. 2026-12-10), damit alle Spieler auf Steam und Android ohne Code-Eingabe dieselbe Tages-Challenge spielen können.
3. **In-Game-Anzeige & Copy-Button:** Aktiven Seed dezent in einer Bildschirmecke anzeigen (gut sichtbar für Stream-Overlays) und einen 1-Klick-„Copy Seed"-Button auf dem Game-Over-Screen einbauen.
4. **Identisches Balancing:** Spawn-Raten, Schaden und Physik müssen auf Android und Steam exakt gleich sein, damit Highscore-Vergleiche fair bleiben.

---

## 3. Serverlose Live-Chat-Integration („Between-Waves Voting")

Für Community-Interaktion im Livestream wird kein eigener Backend-Server benötigt. Da das Steam-Spiel in einem Chromium-Wrapper (Electron/Tauri) läuft, hat der Client direkten Zugriff auf WebSockets und Node.js-Bibliotheken und liest den Chat lokal auf dem PC des Streamers aus.

### Anbindung nach Streaming-Plattform:

- **Twitch (am einfachsten, ohne Login):** Läuft über IRC via WebSockets (`wss://irc-ws.chat.twitch.tv:443`). Mit der Bibliothek `tmi.js` gibt der Streamer im Spiel nur seinen Kanalnamen ein; der Client verbindet sich anonym (als `justinfan12345`) ohne OAuth-Token oder API-Keys.
- **YouTube Live (ohne Server, etwas mehr Setup):** Erlaubt kein anonymes Mitlesen. Entweder über die offizielle `liveChatMessages` REST API (Streamer hinterlegt einen kostenlosen Google Cloud API-Key oder nutzt ein lokales OAuth-Popup) oder über eine Node.js-Scraper-Library in Electron.
- **TikTok / Kick:** Über inoffizielle Open-Source-Node.js-Bibliotheken (z. B. `tiktok-live-connector`) im Electron Main-Process, die Nachrichten per IPC an Three.js weiterleiten.

### Design & UX der Abstimmung zwischen den Wellen:

1. **Kontraststarke Grid-Koordinaten:** In der Bauphase klare Koordinaten (z. B. A1, B4, C2) auf den Spielfeldern einblenden, die auch bei komprimierten 720p-Mobile-Streams gut lesbar bleiben.
2. **Simples Chat-Kommando & Spam-Schutz:** Zuschauer tippen nur die Koordinate (z. B. B4 oder `!B4`). Auswertung über case-insensitive Regex; maximal eine Stimme pro eindeutigem Username und Welle, um Spam zu verhindern.
3. **Live-Fortschritt im 3D-Terrain:** Die Top-3-Felder während des Countdowns direkt auf der 3D-Karte hervorheben – inklusive schwebender Stimmenanzahl oder Prozentbalken, damit Chat und Streamer das Kopf-an-Kopf-Rennen live sehen.
4. **Stream-Delay ausgleichen:** Livestreams haben typischerweise 3–10 Sekunden Verzögerung. Der Abstimmungs-Timer sollte mindestens 20–30 Sekunden laufen und idealerweise einen Latenz-Schieberegler in den Streamer-Einstellungen bieten.

### Saubere Architektur & Streamer-Kontrolle:

Den Chat-Listener als isoliertes „Streamer Mode"-Modul nur im Steam-Build aktivieren (nicht auf Android). Das Gewinner-Feld als leuchtende Empfehlung auf der Karte markieren und dem Streamer einen Toggle zwischen „Auto-Build Chat's Choice" und „Streamer bestätigt selbst" geben, um Trolling zu verhindern.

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