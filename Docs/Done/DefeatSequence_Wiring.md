# Defeat-Sequenz: Anschluss in main.tsx / hud.tsx / CSS

Die Render-Seite (game.ts, scene.ts, camera.ts, beacon.ts, collapseFx.ts) ist fertig.
Damit der Game-Over-Screen wirklich erst nach dem Einsturz kommt, brauchen drei Stellen je eine kleine Änderung.

## 1. `src/main.tsx` (tick-Loop, ca. Zeile 465-477)

Vorher (sinngemäß):
```ts
const over = ctx.lives <= 0;
```
Nachher (`game` = deine Game-Instanz):
```ts
// Game over erst, wenn die Kamerafahrt + der Einsturz durchgelaufen sind (Game.DEFEAT_UI_DELAY, 4.5 s)
const over = ctx.lives <= 0 && game.isDefeatSequenceDone();
```
`setStats(..., over)` bleibt wie es ist: es feuert nur bei Änderung, also genau einmal nach der Verzögerung.

## 2. `src/ui/hud.tsx` (Zeile ~150 `showNextWave` und ~184 Space-Shortcut)

Während der Sequenz ist `stats.gameOver` noch false, aber die Sim steht schon. Damit niemand per Space
eine Welle startet:
```ts
// vorher: if (stats.gameOver) return;
if (stats.gameOver || stats.lives <= 0) return;
```
(`stats.lives` ist schon im Store, `setStats(gold, lives, ...)`.)

## 3. CSS (index.html oder deine HUD-CSS)

`Game` setzt während der Sequenz `document.body.classList.add("cinematic")`:
```css
#hud { transition: opacity 0.6s ease; }
body.cinematic #hud { opacity: 0; pointer-events: none; }

/* Game-Over-Screen weich einblenden (optional) */
#gameover { animation: gameoverFade 0.9s ease both; }
@keyframes gameoverFade { from { opacity: 0; } to { opacity: 1; } }
```
Wenn dein HUD nicht `#hud` heißt, den Selektor anpassen (`camera.ts` erwähnt `#hud`).

## Einstellungen zum Feintuning

| Wert | Datei | Standard |
|---|---|---|
| Zeit bis zum Game-Over-Screen (3-6 s) | `game.ts` `Game.DEFEAT_UI_DELAY` | 4.5 |
| Kamera: Abstand / Neigung / Seitenwinkel / Dauer | `game.ts` `beginDefeat()` | 7.2 / 0.36 / 0.55 / 1.8 s |
| Wann welches Teil abbricht | `beacon.ts` `startCollapse()` `delays` | Dach 0.6 s ... letzter Ring 1.95 s |
| Kamera-Wackeln pro Aufprall | `game.ts` `hookScene()` | Stärke × 0.5 |

Ablauf (Sekunden ab Verlust): 0-1.8 Kamerafahrt · 0.6 Dach löst sich · 1.5 Kristall zerplatzt ·
2.4 letzter Ring liegt · danach Rauch aus dem Trümmerhaufen · 4.5 Game-Over-Screen.
Neustart: `game.setContext(...)` bzw. `loadMap(...)` beenden die Sequenz (Kamera zurück, Turm steht wieder, HUD sichtbar).
