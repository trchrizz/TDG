Viel spannender wird ein Element-System, wenn nicht die Monster das Element sind, sondern die Welt selbst: Jede Map verändert die Physik, das Terrain und die Interaktion mit deinen bestehenden Türmen, NPCs und dem Fluss. Alle Türme und Monster funktionieren überall – aber jede Map belohnt völlig andere Positionierungen und Kombos.1. Gameplay: Die Welt spielt mit (statt Schere-Stein-Papier)Statt Element-Immunitäten bekommt jede der 8 Maps eine Umwelt-Mechanik und nutzt Element-Reaktionen mit deinen bestehenden Systemen (river.ts, Brücken, guardPost, outpost, cannon, sniper, bomber, frost):ElementVisuelle Welt (nicht nur Farbe!)Spannende Spielmechanik (interagiert mit deinen Türmen & NPCs)Default (Wiese)Sanfte Hügel, Kiefern/Eichen, Büsche, klarer Bach, HolzbrückenKlassisches TD ohne Umwelt-Modifikator (Referenz-Map).Feuer (Vulkan)Zerklüftete Basalt-Klippen, verkohlte Baumstümpfe, glühende Lava statt Fluss, FunkenflugÜberhitzung & Thermik: Türme direkt an der Lava bekommen +Brand-Schaden (HitElement.BURN), überhitzen aber bei Dauerfeuer kurz. Bomben (bomber) lösen auf Lava-Brücken kleine Eruptionen aus.Wasser (Gezeiten)Tiefes Flusstal, Schilf, Seerosen, Nebelschwaden, SteinbrückenEbbe & Flut: Zwischen den Wellen steigt der Wasserpegel. Überflutete Straßen-Abschnitte verlangsamen Gegner stark, aber deine guardNpc-Soldaten können dort nicht blocken.Erde (Canyon)Steile Tafelberge, Kristalladern, Geröll, massive SteinbögenZerstörbare Felsen & Engpässe: Auf der Map liegen abbaubare Kristall-/Felsbrocken. Schießen Türme sie frei, entstehen neue High-Ground-Bauplätze – oder ein Einsturz blockiert kurz den Weg.Wind (Sturmklippen)Schwebende Felsbrocken am Horizont, schief gewachsene Birken, starker Gras-/WolkenzugWechselnde Windrichtung: Ein Windpfeil dreht sich jede Welle. Rückenwind gibt sniper & cannon +40 % Reichweite & Tempo; Gegenwind bremst Projektile ab, drückt aber leichte Gegner zurück.Blitz (Gewitter)Dunkle Schieferfelsen, verbrannte Heide, Kupfer-Monolithen, WetterleuchtenKetten-Induktion: Metallische Türme (cannon, sniper) und gepanzerte guardNpcs laden sich durch Schüsse/Treffer auf. Stehen zwei Türme nah beieinander, springt regelmäßig ein Kettenblitz dazwischen über.Eis (Gletscher)Schneebedeckte Nadelwälder, Eiszapfen, zugefrorener Fluss, PolarlichtRutsch-Physik & Eisbrücken: Getroffene Gegner schlittern bei Explosionen (bomber) weiter zurück. Der Fluss ist teils zugefroren und bildet Abkürzungen für Gegner, bis ein bomber das Eis aufsprengt.Licht (Sonnenzitadelle)Weiße Marmor-Ruinen, goldene Wiesen, strahlender Himmel, klare KristallbächeWandernde Sonnenstrahlen: Lichtkegel ziehen langsam über die Map. Türme im Licht haben erhöhte Krit-Chance (DamageType.CRIT), NPCs regenerieren HP; im Schatten sind Gegner schneller.Dunkelheit (Nachtmoor)Mondnacht, violett-schwarzes Moor, leuchtende Pilze, Geister-NebelSichtweite & Laternen: Dunkelheit begrenzt die Turm-Reichweite außerhalb von Lichtquellen. Dein Shrine und die Laternen deiner Guard Posts/Outposts leuchten Bereiche aus – Späher-Platzierung wird entscheidend.Bonus-System: Element-Reaktionen (funktioniert auf allen Maps)Frost + Bomber (Eis + Explosion): Shatter – sprengt Rüstung ab (Bonusschaden).Frost + Feuer/Lava: Dampf-Wolke – erzeugt kurzzeitig Nebel, der alle Gegner im Radius verlangsamt.Blitz + Wasser (Flussnähe): Stromschlag – elektrifiziert das gesamte Flusssegment inklusive Brücke.2. Architektur: 8 komplett unterschiedliche Visuals ohne Code-DuplikateIn deinem Projekt baut buildScene(map) in game.ts die komplette 3D-Welt aus map (MapDef) auf – und loadMap() räumt sie beim Map-Wechsel bereits sauber ab. Du musst terrain.ts und river.ts also nicht 8-mal kopieren, sondern steuerst sie über ein zentrales BiomeTheme-Objekt pro Element.   Schritt 1: MapDef um element erweitern (src/data/types.ts)TypeScriptexport type ElementId =
  | "default"
  | "fire"
  | "water"
  | "earth"
  | "wind"
  | "lightning"
  | "ice"
  | "light"
  | "darkness";

export interface MapDef {
  // ... bestehende Felder (id, width, height, tiles, river, ...)
  element?: ElementId;
}
Schritt 2: Zentrales BIOME_THEMES (src/render/biomes.ts)Damit sich die Maps wirklich komplett unterschiedlich anfühlen (nicht nur „grün“ vs. „rot“), steuert das Theme vier Ebenen gleichzeitig:TypeScriptexport interface BiomeTheme {
  id: ElementId;
  // 1. Himmel, Nebel & Beleuchtung
  skyHorizon: number;
  skyZenith: number;
  sunColor: number;
  sunIntensity: number;
  ambientIntensity: number;
  cloudTint: number;

  // 2. Terrain-Form & Boden-Palette (für terrain.ts)
  terrain: {
    groundDark: number;
    groundMid: number;
    groundLight: number;
    groundDry: number;
    rock: number;
    peakCap: number;       // Schnee, Asche, Kristall oder Goldspitzen
    hillScale: number;     // z. B. 0.4 für flache Eis-/Salzebene, 1.8 für schroffe Vulkane
    ridgeSharpness: number;// 0 = sanfte Hügel, 1 = scharfe Grate/Canyons
  };

  // 3. Fluss-Shader & Brücken-Stil (für river.ts)
  river: {
    deep: number;
    shallow: number;
    foam: number;
    flowSpeed: number;
    emissive: number;      // 0 für Wasser, > 0 für glühende Lava / Licht- / Schattenstrom
    emissiveIntensity: number;
    roughness: number;     // 0.12 für Wasser, 0.35 für Eis, 0.75 für zähe Lava
    bridgeStyle: "wood" | "stone" | "basalt" | "ice";
  };

  // 4. Vegetation & Props (steuert, WAS in terrain.ts spawnt!)
  flora: {
    treeStyle: "mixed" | "charred" | "snowPine" | "crystal" | "deadWillow" | "cypress";
    treeDensity: number;   // 0..1 (Vulkan/Eis hat weniger Bäume, Wald/Wasser mehr)
    grassDensity: number;  // 0 auf Vulkan/Eis, 1 auf Wiese/Wind
    hasFlowers: boolean;
    propStyle: "bushes" | "lavaRocks" | "iceSpikes" | "crystals" | "mushrooms" | "ruinPillars";
  };
}
3. So greifen deine bestehenden Dateien auf das Theme zuA. game.ts (Himmel, Nebel & Licht pro Map anpassen)In game.ts sind SKY_HORIZON und makeLights() aktuell fest verdrahtet. In start() und loadMap() liest du das Theme aus ctx.map.element:   TypeScriptconst theme = BIOME_THEMES[map.element ?? "default"];
this.bg.setHex(theme.skyHorizon);
this.threeScene.background = this.bg;
this.threeScene.fog = makeFog(this.bg);
// makeLights(map.width / 2, map.height / 2, theme) setzt Sonnenfarbe & -intensität
B. river.ts (Lava, Eis, Sumpf oder Kristallwasser)In buildRiverAndBridges(map) ersetzt du die festen Farben (cWaterDeep, cWaterShallow, cFoam) und die Flussgeschwindigkeit durch theme.river:   Feuer-Map: deep: 0x991b1b, shallow: 0xf97316, foam: 0xfef08a, emissive: 0xff4500, emissiveIntensity: 1.4, flowSpeed: 0.35 – im Fragment-Shader von createWaterMaterial() nutzt du foam als glühende Lavakruste.   Eis-Map: deep: 0x38bdf8, shallow: 0xbae6fd, foam: 0xffffff, flowSpeed: 0.0 (gefrorenes Eis mit Rissen statt Wellen).Dunkelheit-Map: deep: 0x1e1b4b, shallow: 0x4c1d95, foam: 0xc084fc, emissive: 0x6b21a8, emissiveIntensity: 0.6.Brücken (makeBridgeGeometry): Je nach theme.river.bridgeStyle färbst du die Planken entweder als Holz (0x8b5a2b), dunklen Basalt (0x27272a), weißen Marmor (0xe2e8f0) oder Eisblöcke (0x7dd3fc).   C. terrain.ts (Komplett andere Silhouetten & Props statt nur anderer Farben)Damit die 8 Maps sofort auf den ersten Blick erkennbar sind, variierst du in terrain.ts drei Dinge anhand von theme:   Höhenprofil (makeHeightFn): Multipliziere hills und ridged mit theme.terrain.hillScale und theme.terrain.ridgeSharpness. Dadurch hat Feuer spitze Vulkankegel, Erde schroffe Canyons, Wasser ein tiefes Flusstal und Eis/Wind weite, offene Ebenen.   Vegetation austauschen (buildGroundDetail):Bei grassDensity === 0 (Feuer, Eis, Erde) überspringst du Grasbüschel und Blumen komplett.   Statt bushGeometry() instanzierst du je nach theme.flora.propStyle eine andere Prozedural-Geometrie in SwayInstances (oder statisch für Steine/Kristalle):"lavaRocks" -> dunkle Basaltbrocken mit glühenden Rissen"iceSpikes" -> schräge, leicht transparente Eiskristalle"crystals" -> leuchtende Sechskant-Kristallcluster (Erde / Blitz)"mushrooms" -> biolumineszente Pilzgruppen (Dunkelheit / Wasser)"ruinPillars" -> gebrochene weiße Marmorsäulen (Licht)Bäume (mountains.ts / terrain.ts): Bei treeStyle === "charred" (Feuer) baust du nur dunkle, blattlose Stämme mit glühender Glut-Spitze; bei "snowPine" (Eis) Fichten mit weißen Schneehauben; bei "crystal" (Licht/Blitz) schwebende Kristall-Monolithen.Empfohlene Reihenfolge beim Einbaubiomes.ts anlegen mit default + 2 kontraststarken Test-Biomen (Feuer und Eis).terrain.ts, river.ts, scene.ts, game.ts auf BIOME_THEMES[map.element ?? "default"] umstellen, sodass default optisch 1:1 bleibt.Die übrigen 6 Biome in biomes.ts eintragen und danach die Map-Modifikatoren (z. B. Windrichtung, Gezeiten, Überhitzung) in der Simulation (sim.ts) ergänzen.Soll ich dir direkt das fertige biomes.ts mit allen 9 Themes und den angepassten Hooks für terrain.ts und river.ts schreiben, oder wollen wir zuerst eine der Spielmechaniken (z. B. Gezeiten, Wind oder Element-Reaktionen) für deine Simulation ausarbeiten?





##############################################
Alle acht Elementar-Welten behalten die 20×20-Grid-Struktur, den zentralen Graben mit zwei Brücken, den Beacon-Turm sowie die beiden Rand-Landmarks (Camp links, Ruinen rechts) deiner Basis-Map bei, übersetzen aber Terrain-Palette, Flüssigkeits-Shader, Weg-Chevrons und Umgebungs-Props konsequent in das jeweilige Element:1. Wasser — Küsten-Archipel & LaguneArena & Wege: Helle Sandstein-Tiles (#E8DEC8) mit leuchtenden Aqua-Chevrons (#38BDF8) auf einer befestigten Inselplattform mit Treibholz-Docks und Ufermauern.Graben & Brücken: Türkisfarbene Lagunenkanäle und Gezeitentümpel, überspannt von Holzstegen.Landmarks: Leuchtturm als Beacon, Meeresgrotte als Spawn, Fischerpier mit Ruderboot links sowie versunkene Marmorsäulen mit Aquamarin-Kristallen rechts.2. Feuer — Vulkan-Caldera & MagmastromArena & Wege: Dunkle Asche- und Riss-Obsidian-Tiles (#2D292E) mit glühenden Bernstein-Chevrons (#FB923C), eingefasst von Eisen-Stein-Barrikaden.Graben & Brücken: Hell glühender Lavafluss mit massiven schwarzen Basaltbrücken vor rauchigen Vulkankegeln.Landmarks: Flammenschalen-Turm als Beacon, Magma-Kaverne als Spawn, Waffenschmiede mit Glutbecken links sowie verkohlte Ruinen und Feuerkristalle rechts.3. Erde — Terrassen-Canyon & MegalithenArena & Wege: Moosbewachsene Lehm- und Kopfstein-Tiles (#7C8456 / #C9B99A) mit smaragdgrünen Chevrons (#4ADE80) hinter wuchtigen Megalith-Steinmauern.Graben & Brücken: Tiefe trockene Felsschlucht mit Holz-Stein-Brücken vor gestuften Ocker- und Terrakotta-Tafelbergen.Landmarks: Runen-Monolith als Beacon, schweres Steintor als Spawn, Steinbruch-Camp mit Loren links sowie bemooste Steinkreise mit Smaragdkristallen rechts.4. Wind — Schwebendes Wolken-ArchipelArena & Wege: Sonnenbeschienene Hochland-Wiese auf einer schwebenden Felsinsel, weiße Kalkstein-Pfade (#F1F5F9) mit himmelblauen Chevrons (#7DD3FC) und Windfahnen-Zäunen.Graben & Brücken: Offene Himmelsschlucht mit wirbelnden Luftströmungen, überbrückt von Hängebrücken aus Seil und Holz.Landmarks: Windrad-Leuchtturm als Beacon, wolkenumkränzter Felsbogen als Spawn sowie zwei kleine Satelliteninseln für Luftschiff-Dock (links) und Windspiel-Ruinen (rechts).5. Eis — Gletschertal & FrostklippenArena & Wege: Festgetretener Schnee (#DCEEF8) mit dunkelblaugrauen Schiefer-Pfaden (#5B7083) und eisblauen Chevrons (#67E8F9).Graben & Brücken: Zugefrorener Gletscherfluss mit hellen Eisrissen und vereisten Holzbrücken vor spitzen, transluzenten Eisbergen.Landmarks: Eiskristall-Turm als Beacon, Eishöhle als Spawn, Arktis-Expeditionszelt links sowie eingeschneite Frost-Obelisken rechts.6. Blitz — Sturmhochland & Tesla-SpulenArena & Wege: Dunkler Sturmschiefer (#334155) mit kupferbeschlagenen Leiterzäunen, Kohle-Pfaden und elektrisch blauen Chevrons (#38BDF8) im Dämmerlicht.Graben & Brücken: Knisternder Cyan-Energieriss mit Metallfachwerk-Brücken und magnetisierten Fulgurit-Kristallen.Landmarks: Tesla-Spulen-Turm als Beacon, stromgeladene Felskaverne als Spawn, Wetterforschungs-Camp mit Blitzableitern links sowie unter Spannung stehende Monolithen rechts.7. Licht — Himmlisches Marmor-SanktuariumArena & Wege: Elfenbein-Marmor und sonniges Goldgras (#D6C87A) mit weiß-goldenen Balustraden, Creme-Sandstein-Pfaden und leuchtenden Gold-Chevrons (#FACC15).Graben & Brücken: Schimmernder gold-türkiser Quellfluss mit geschwungenen weißen Marmorbögen vor Alabaster-Terrassen.Landmarks: Sonnenprismen-Turm als Beacon, goldenes Tempelportal als Spawn, Pilger-Pavillon links sowie weiße Kolonnaden mit schwebenden Lichtkristallen rechts.8. Dunkelheit — Schattenkluft & LeerenkristalleArena & Wege: Dunkler Violett-Schiefer (#272235) mit schmiedeeisernen Spitzenzäunen, aschgrauen Pfaden (#94A3B8) und neon-violetten Chevrons (#C084FC).Graben & Brücken: Tiefviolett leuchtender Leerenriss (#9333EA) mit dunklen Steinbrücken vor zerklüfteten Obsidiangipfeln und violettem Bodennebel.Landmarks: Schattenflammen-Turm als Beacon, dunkle Abgrundkaverne als Spawn, okkultes Laternenlager links sowie zerbrochene Schattenrunen-Monolithen rechts.Für die technische Umsetzung im Spiel reicht ein Theme-Config-Objekt pro Welt (groundColor, pathColor, chevronEmissive, riverColor, fogColor, ambientLight, propSet), da Layout, Grid-Koordinaten und Wegfindung auf allen acht Maps identisch bleiben









additions / rework:

Definitiv keine 8 Ordner mit kopiertem Code. Wenn du später einen Bug fixt, einen neuen Turm baust oder etwas an der Kamera drehst, müsstest du das sonst 8× pflegen.Die saubere Lösung (passend zu deiner Architektur data → sim → snapshot → render) ist datengetrieben: 1 gemeinsame Engine, aber 8 reine Konfigurations-Objekte – getrennt in Layout (Gameplay) und BiomeTheme (Optik).1. Empfohlene Ordnerstruktursrc/data/
├── types.ts               # Bestehende Typen + BiomeTheme, MapDef, WorldDef
├── themes.ts              # Die 8+ Element-Paletten (Farben, Licht, Nebel, Prop-Kit, Backdrop)
├── maps/
│   ├── plain-01.ts        # Basis-Map (nur Koordinaten, Routen, Flusslauf, Props-Zonen)
│   ├── water-01.ts        # Eigener Verlauf, Spawn, Beacon, Kanal
│   ├── fire-01.ts         # Diagonaler Lavagraben, eigene 3 Routen
│   ├── earth-01.ts
│   ├── wind-01.ts
│   ├── ice-01.ts
│   ├── lightning-01.ts
│   ├── light-01.ts
│   └── dark-01.ts
└── worlds.ts              # WORLD_LIST: verknüpft MapDef + BiomeTheme für Menü & Loader

src/render/
├── environment.ts         # (Neu oder gebündelt aus mountains/procedural): baut 1 Map aus WorldDef
├── meshes.ts              # Wiederverwendbare Prop-Factories pro Element (z. B. tree, crystal, bridge)
└── ...                    # Alles andere (enemies, npcs, entitySync, towers, placement) bleibt 1×!
Dein Simulations-, Kampf-, Wellen-, Turm-, NPC- und UI-Code wird dabei kein einziges Mal dupliziert.2. Trennung in BiomeTheme und MapDefSo musst du nie Code anfassen, wenn du eine neue Welt baust – nur noch Werte eintragen:TypeScriptexport type BackdropMode = "mountains" | "ocean" | "sky-islands";

export interface BiomeTheme {
  id: string;
  displayName: string;
  accent: string;                  // UI-Swatch im World-Select-Menü

  // Farben (Terrain, Wege, Graben)
  groundColors: [string, string];  // Variation für die Grid-Tiles
  pathColor: string;
  chevronColor: string;
  chevronEmissive: string;
  liquid: {
    color: string;
    emissive: string;
    emissiveIntensity: number;     // > 0 für Lava, Energieriss, Leerenfluss
    flowSpeed: number;
    kind: "water" | "lava" | "ice" | "chasm" | "wind" | "energy" | "void";
  };

  // Beleuchtung & Atmosphäre
  skyColor: string;
  fogColor: string;
  fogDensity: number;
  sunColor: string;
  sunIntensity: number;
  hemiSkyColor: string;
  hemiGroundColor: string;

  // Architektur & Welt-Stil (einmalig als Factories registriert)
  backdropMode: BackdropMode;      // mountains | ocean (Wasser) | sky-islands (Wind)
  propKit: "meadow" | "water" | "fire" | "earth" | "wind" | "ice" | "lightning" | "light" | "dark";
  fenceStyle: "wood" | "stone" | "iron" | "marble" | "copper" | "banner";
  bridgeStyle: "wood" | "stone" | "metal" | "marble" | "rope";
  ambientParticle?: "none" | "ash" | "snow" | "embers" | "sparks" | "leaves" | "motes" | "void";
}

export interface MapDef {
  id: string;
  width: number;                   // z. B. 16
  height: number;                  // z. B. 12
  spawn: { col: number; row: number };
  beacon: { col: number; row: number };
  routes: {
    short: number[];               // Tile-Indizes (Eckpunkte wie bisher)
    medium: number[];
    long: number[];
  };
  // Statt fest verdrahtetem Graben: Stützpunkte (läuft auch diagonal / gedreht)
  riverPath: Array<{ x: number; z: number }>;
  // Optional: explizite Stellen für die 2 Deko-Landmarks (Camp/Schmiede, Ruinen)
  landmarks: Array<{ kind: "camp" | "ruins"; x: number; z: number; rotY?: number }>;
}

export interface WorldDef {
  id: string;
  mapId: string;
  themeId: string;
}
Tipp zu diagonalen Gräben: Das logische Grid bleibt einfach orthogonal (20×20). Dein Fluss/Lava-/Windgraben wird in riverPath aber als freie 2D-Punktfolge definiert und wie bisher als glattes Mesh/Band über die Karte gelegt – so sind diagonale, geschwungene oder umgekehrte Gräben möglich, ohne die Tile-Logik umzubauen. Brücken setzt der Environment-Builder einfach automatisch dort, wo ein Weg-Tile den Graben schneidet (oder optional über ein bridges-Array in MapDef).3. Wie der Renderer das umschaltet (ohne 8× Code)Farben & Licht aus theme statt hartcodiert: Alles, was aktuell fest im Code steht (Wiesenfarbe, Pfadfarbe, Chevron-Emissive, Wasserfarbe, Nebel, Sonnenlicht), wird beim Erzeugen über theme.* gelesen.Einmalige Factory-Map für Props (propKit):80 % sind nur Umfärbungen: Nadelbaum → Schneebaum (Eis), verkohlter Baum (Feuer), Goldlaub (Licht), verdrehter Baum (Dunkelheit). Das ist dasselbe Mesh mit anderen Vertex-Farben aus theme.Nur wenige echte Sonderformen: Palme (Wasser), Kristallspitze (Eis/Feuer/Blitz/Dunkelheit/Licht), Windrad (Wind), Tesla-Spule (Blitz). Die kommen einmalig als kleine Builder-Funktionen in src/render/meshes.ts und werden über PROP_FACTORIES[theme.propKit] gewählt.Sonderfall backdropMode (für Wasser & Wind):"mountains" → dein bestehender Gebirgsring aus src/render/mountains.ts (nur mit theme-Farben: Basalt, Gletscher, Terrakotta, Obsidian, Alabaster)."ocean" → flache Wasser-Ebene + Strandinseln/Felsbögen statt Tal."sky-islands" → kein Boden/Berg außerhalb der Arena, sondern verjüngte Insel-Unterseite + Low-Poly-Wolken + schwebende Felsinseln.Dadurch deckt eine einzige switch (theme.backdropMode)-Weiche alle 8 Designs inklusive deiner Spezial-Welten sauber ab.Live-Wechsel im Hauptmenü (loadWorld(worldId)):Wird im Menü (onSelectWorld(worldId)) eine andere Welt gewählt:Alte Environment-Gruppe (envGroup: Terrain, Graben, Brücken, Zäune, Props, Backdrop, Spawn-Tor, Beacon-Sockel) aus der Szene entfernen und per .traverse(...) alle geometry/material sauber per .dispose() freigeben.Neue envGroup aus WorldDef (bestehend aus MapDef + BiomeTheme) aufbauen.Nebel, Licht und scene.background auf theme aktualisieren.Die komplette Spiel-Logik (sim, Türme, NPCs, Gegner, Placement, Kamera) bleibt unangetastet – auch findBlockerTile und blockerTileIdx funktionieren mit jeder Route und jedem Spawn/Beacon sofort weiter, solange Spawn- und Beacon-Meshes ihre Position aus map.spawn / map.beacon lesen.Deterministische Deko über deinen ?seed=: Bäume, Felsen, Kristalle und Blumen kannst du im Environment-Builder über deinen Seed (hash(seed, worldId, col, row)) platzieren – dann sehen sogar neue Seeds pro Map automatisch leicht anders aus, bei 0 Zeilen Extra-Code.Empfohlene Reihenfolge (damit du schnell Ergebnisse siehst)Schritt 1 (Fundament): BiomeTheme, MapDef, WorldDef in src/data/types.ts + alle 8 Themes in src/data/themes.ts + die bestehende Basis-Map als maps/plain-01.ts herauslösen.Schritt 2 (Sichtbarer Durchbruch): Environment-Builder auf theme + loadWorld(worldId) umstellen und ins World-Select-Menü (WORLD_LIST) hängen. Ab hier kannst du bereits alle 8 Element-Looks live im Menü umschalten.Schritt 3 (Layouts variieren): Nacheinander die 8 eigenen src/data/maps/<element>-01.ts anlegen (andere spawn/beacon-Positionen, neue short/medium/long-Routen, diagonale riverPath-Verläufe).Schritt 4 (Element-Polish): Eigene backdropMode-Varianten für "ocean" (Wasser) und "sky-islands" (Wind), die speziellen Beacon-/Spawn-Tops und die ambienten Partikel (Asche, Schnee, Funken, Wolken) ergänzen.Direkt-Prompt für deine lokale KIRefactore das Map- und Biome-System datengetrieben, sodass wir 8 Elementar-Welten (Wasser, Feuer, Erde, Wind, Eis, Blitz, Licht, Dunkelheit) plus die Basis-Map ohne Code-Duplikation über eine gemeinsame Engine betreiben können:src/data/types.ts: Ergänze BackdropMode ("mountains" | "ocean" | "sky-islands"), BiomeTheme, MapDef (width, height, spawn, beacon, routes: { short, medium, long }, riverPath, landmarks) und WorldDef.src/data/themes.ts: Definiere die Basis-Palette (meadow) und die 8 Element-Themes (water, fire, earth, wind, ice, lightning, light, dark) mit Farben, liquid-Config, Nebel/Licht, backdropMode, propKit, fenceStyle, bridgeStyle und ambientParticle.src/data/maps/plain-01.ts & src/data/worlds.ts: Extrahiere die bestehende Map-Definition nach plain-01.ts und exportiere WORLD_LIST (anfangs alle 8 Element-Welten auf der bestehenden plain-01-Geometrie, damit sofort alle 8 Themes testbar sind – spätere Schritt-für-Schritt-Ergänzung um eigene maps/<element>-01.ts mit eigenen Routen, Spawns, Beacons und diagonalen riverPath-Verläufen).Renderer & main.tsx: Ersetze hartcodierte Terrain-/Pfad-/Chevron-/Fluss-/Licht-/Nebel-Farben sowie feste Spawn-/Beacon-Positionen durch Werte aus der aktiven WorldDef. Kapsele Terrain, Graben, Brücken, Zäune, Props und Backdrop in einer austauschbaren envGroup mit sauberem .dispose() beim Weltwechsel und verdrahte loadWorld(worldId) an onSelectWorld im Hauptmenü. Prüfe danach mit npx tsc --noEmit und npm test