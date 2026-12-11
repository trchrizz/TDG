kann ich ein weiteres feld machen wo ich meine seed einfach pasten kann, dieser dann an die derzeitige url angehängt wird und dei seite neu lädt? oder wie handhabe ich das am besten

Beides geht – am besten ist eine Kombination aus URL-Update (URLSearchParams) und direktem Neustart des Runs ohne kompletten Page-Reload:

Weg 1 – Mit Page-Reload (window.location.assign): Am einfachsten zu bauen und garantiert einen 100 % frischen Kaltstart. Nachteil: Three.js, Shader und Assets werden komplett neu geladen (auf Mobilgeräten spürbar).

Weg 2 – Ohne Reload (history.replaceState + startRunWithWorld): Die Adresszeile im Browser bekommt trotzdem sofort ?seed=... (bleibt teilbar und überlebt F5), aber die 3D-Szene im Hintergrund wechselt ohne weißen Ladebildschirm direkt auf den neuen Seed.   
main.tsx

1. Sauberer Seed- & URL-Helper (z. B. in src/ui/store.ts)
Nicht per String-Verkettung (location.href + "?seed=...") arbeiten – sonst entstehen bei bereits gesetztem Seed kaputte URLs wie ?seed=ALT?seed=NEU. Mit URL + searchParams passiert das nicht, und du kannst eingefügte Komplett-URLs (https://.../?seed=ABC) automatisch bereinigen:

TypeScript
/** Extrahiert den reinen Seed (auch wenn eine ganze URL oder "Seed: XYZ" gepastet wurde). */
export function extractSeedInput(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  try {
    if (trimmed.includes("://") || trimmed.startsWith("?")) {
      const u = new URL(trimmed, window.location.origin);
      const fromParam = u.searchParams.get("seed");
      if (fromParam !== null) return fromParam.trim();
    }
  } catch {
    // Kein gültiges URL-Format -> als normalen Seed-Text behandeln
  }
  return trimmed.replace(/^seed:\s*/i, "").trim();
}

/** Schreibt ?seed= sauber in die aktuelle URL (wahlweise mit oder ohne Reload). */
export function applySeedToUrl(rawInput: string, reload = false): string {
  const clean = extractSeedInput(rawInput);
  const url = new URL(window.location.href);
  if (clean) url.searchParams.set("seed", clean);
  else url.searchParams.delete("seed");

  if (reload) {
    window.location.assign(url.toString());
  } else {
    window.history.replaceState(null, "", url.toString());
  }
  return clean;
}
2. main.tsx anpassen (für sofortiges Umschalten ohne Reload)
In main.tsx ist runSeed aktuell noch ein const und wird in startRunWithWorld wiederverwendet. Wenn du let runSeed verwendest und einen onApplySeed-Handler ergänzt, funktioniert sowohl Live-Wechsel als auch F5-Reload:   
main.tsx

TypeScript
// In init() in main.tsx:
let runSeed = parseSeedInfo(); // statt const

function applyNewSeed(rawSeed: string, worldId = useUI.getState().selectedWorldId) {
  applySeedToUrl(rawSeed, false); // auf `true` setzen, falls du doch einen echten Reload willst
  runSeed = parseSeedInfo();
  useUI.getState().setActiveSeed(runSeed.value);
  startRunWithWorld(worldId);
  useUI.getState().setMessage(`Seed: ${runSeed.value}`);
}
In handlers (HUDHandlers):   
main.tsx

TypeScript
onApplySeed: (rawSeed: string) => applyNewSeed(rawSeed),
onStartGame: () => {
  // Falls der User einen Seed eingetippt hat und direkt auf "Start Game" klickt,
  // ohne vorher Enter oder "Load" zu drücken, übernehmen wir ihn hier direkt mit:
  const draft = useUI.getState().seedDraft?.trim();
  if (draft && draft !== runSeed.value) {
    applyNewSeed(draft, useUI.getState().selectedWorldId);
    return;
  }
  startRunWithWorld(useUI.getState().selectedWorldId);
},
3. Eingabefeld im Hauptmenü (hud.tsx & index.html)
In index.html existiert .menu-input bereits. Wichtig ist dort nur user-select: text, weil body global user-select: none setzt und manche mobilen Browser sonst das Einfügen/Markieren im Input blockieren:   
index.html

CSS
/* In index.html ergänzen */
.menu-input {
  -webkit-user-select: text;
  user-select: text;
}

.menu-seed-row {
  display: flex;
  gap: 6px;
}

.menu-seed-row .menu-input {
  flex: 1;
  min-width: 0;
}

.menu-seed-apply {
  min-height: 42px;
  padding: 0 14px;
  border-radius: 10px;
  border: 1px solid rgba(56, 189, 248, 0.5);
  background: rgba(14, 116, 144, 0.72);
  color: #e0f2fe;
  font-family: var(--ui-font);
  font-size: 13px;
  font-weight: 800;
  cursor: pointer;
}
Und in hud.tsx direkt unter deiner bestehenden .menu-seed-box (dem Copy-Button):

TypeScript
<div class="menu-seed-row">
  <input
    class="menu-input"
    type="text"
    placeholder="Paste seed or URL…"
    value={seedDraft}
    onInput={(e) => setSeedDraft((e.target as HTMLInputElement).value)}
    onKeyDown={(e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handlers.onApplySeed(seedDraft);
      }
    }}
  />
  <button
    type="button"
    class="menu-seed-apply"
    onClick={() => handlers.onApplySeed(seedDraft)}
  >
    Load
  </button>
</div>
UX-Tipp: Sobald jemand etwas einfügt und Enter drückt, auf Load tippt oder direkt auf Start Game drückt, wird der Seed in die URL geschrieben und die Map im Hintergrund sofort neu gebaut – ganz ohne dass ein zweiter Klick nötig ist.   
main.tsx
+ 1

das funktioniert dann auch wenn ich es im android wrapper für apk habe und in steam wrapper? mit dem reload ohne page reload?

Ja – ohne Page-Reload funktioniert das in Android-Wrappers (Capacitor, Cordova, WebView) und Steam-Wrappers (Electron, Tauri) nicht nur problemlos, sondern ist dort sogar deutlich stabiler als ein echter Reload:

Kein WebGL-Context-Reset: Ein echter Reload zerstört den Three.js-Canvas und baut den WebGL-Kontext neu auf – genau das verursacht in Android-WebViews oft kurzes Flackern oder Kontext-Verluste.

Native Bridges bleiben aktiv: Steamworks-Bindings, Controller-Fokus oder Android-Interfaces werden nicht unterbrochen.

Damit es in beiden Wrappern (egal ob http://localhost, capacitor://, tauri:// oder file://) garantiert knallhart stabil läuft, solltest du drei kleine Schutzmechanismen einbauen:

1. history.replaceState mit try/catch absichern
Wenn ein Wrapper über file:// lädt, wirft history.replaceState in Chromium/WebView manchmal eine SecurityError-Exception. Außerdem darfst du dich danach nicht blind darauf verlassen, dass window.location.search den neuen Wert tatsächlich übernommen hat – übergib den bereinigten Seed lieber direkt an parseSeedInfo:

TypeScript
export function applySeedToUrl(rawInput: string): string {
  const clean = extractSeedInput(rawInput);
  try {
    const url = new URL(window.location.href);
    if (clean) url.searchParams.set("seed", clean);
    else url.searchParams.delete("seed");
    window.history.replaceState(null, "", url.toString());
  } catch {
    // Auf file:// in manchen Wrappern blockiert – kein Problem,
    // da wir `clean` direkt im Speicher weitergeben.
  }
  return clean;
}
Und in main.tsx verarbeitest du clean direkt statt nochmal die URL zu parsen:   
main.tsx

TypeScript
function applyNewSeed(rawSeed: string, worldId = useUI.getState().selectedWorldId) {
  const clean = applySeedToUrl(rawSeed);
  runSeed = parseSeedInfo(clean); // direkt den bereinigten String parsen
  useUI.getState().setActiveSeed(runSeed.value);
  startRunWithWorld(worldId);
  useUI.getState().setMessage(`Seed: ${runSeed.value}`);
}
(Falls parseSeedInfo bisher keinen optionalen Parameter nimmt: export function parseSeedInfo(override?: string) und dort const raw = override !== undefined ? override : new URLSearchParams(window.location.search).get("seed") ?? ""; verwenden.)

2. Copy-Button für Android WebView & Steam absichern
Da Spieler in der APK und im Steam-Fenster keine sichtbare Browser-Adresszeile haben, ist dein Copy-Button im HUD/Menü die einzige Möglichkeit, den Seed zu teilen. In Android-WebViews oder Steam-Overlays schlägt navigator.clipboard.writeText() manchmal fehl – ein kleiner Fallback löst das überall:   
index.html

TypeScript
export async function copyTextSafe(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback unten nutzen
  }
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  const ok = document.execCommand("copy");
  ta.remove();
  return ok;
}
3. Verhalten beim App-Neustart (APK / Steam)
Beim Schließen und erneuten Starten der APK oder Steam-App startet der Wrapper immer wieder bei der Standard-index.html (ohne ?seed= in der URL). Falls du möchtest, dass ein eingegebener Seed auch nach einem App-Neustart erhalten bleibt, kannst du ihn zusätzlich in localStorage.setItem("tdg.lastSeed", clean) sichern – und nur dann löschen, wenn der Spieler auf "Random / Reset" klickt.