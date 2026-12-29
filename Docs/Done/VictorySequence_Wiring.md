# Sieg-Sequenz einbauen

## 1. Dateien kopieren (ersetzen bzw. neu)

| Datei | Ziel | Art |
|---|---|---|
| `context.ts`, `runner.ts` | `src/sim/` | ersetzen |
| `waveSpawner.ts` | `src/sim/systems/` | ersetzen |
| `game.ts`, `beacon.ts`, `vortex.ts` | `src/render/` | ersetzen |
| `cave.ts`, `victoryFx.ts` | `src/render/` | **neu** |

## 2. Restliche Dateien patchen

```bash
python apply_victory_patches.py . --check   # nur prüfen
python apply_victory_patches.py .           # anwenden (legt *.bak an)
```
Patcht `mountains.ts`, `scene.ts`, `ambient.ts`, `npcs.ts`, `entitySync.ts`, `main.tsx`, `store.ts`,
`hud.tsx`, `index.html`. Fehlt ein Anker, wird nur dieser Schritt übersprungen und als `FAILED` gemeldet:
dann schick mir die Ausgabe und die Datei.

## 3. Einmal von Hand (`src/ui/hud.tsx`, Space-Shortcut, ca. Zeile 184)

Neben `stats.gameOver` auch `useUI.getState().ended` prüfen, sonst startet Space nach dem Sieg eine Welle:
```ts
if (stats.gameOver || useUI.getState().ended) return;
```

## 4. Schnell testen (ohne 30 Wellen)

In `src/sim/context.ts` vorübergehend:
```ts
export const MILESTONE_EVERY = 1;
export const VICTORY_WAVE = 3;
```
Welle 1 und 2 feiern den Meilenstein, Welle 3 löst den Sieg aus. Danach wieder auf 10 / 30.

## 5. Stellschrauben

| Was | Wo | Standard |
|---|---|---|
| Sieg-Welle / Meilenstein-Abstand | `sim/context.ts` | 30 / 10 |
| Zeitpunkte (Kill-Cam, Höhle, Turm, Feier, Screen) | `game.ts` `Game.VICTORY` | 1.4 / 3.6 / 6.0 / 7.2 / 10.5 s |
| Zeitlupe der Kill-Cam | `game.ts` `updateVictory` (`0.3`) | 30 % Tempo |
| Dauer der Meilenstein-Feier | `game.ts` `MILESTONE_LEN` | 6 s |
| Einsturz-Reihenfolge der Höhle | `render/cave.ts` `startCollapse()` | Schlussstein zuerst, Brauenfels zuletzt |

## Ablauf (Sekunden ab letztem Gegner)

0 Kill-Cam in Zeitlupe · 1.4 Flug zur Höhle · 2.4 Spawn-Strudel zieht sich zusammen · 3.6 Blitz, Höhle
stürzt ein und versiegelt den Eingang · 6.0 Flug zum Leuchtfeuer · 7.2 Jubel, Turm-Salven (3×), Lichtsäule,
goldenes Licht, Blüten, kreisende Vögel · 10.5 Sieg-Screen. „Play again" setzt alles zurück.
