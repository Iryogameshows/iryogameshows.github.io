# KRONENJAGD — Spielbrett (Prototyp)

Stand 2026-12-19. Öffnen über einen lokalen Server, z. B.
`http://localhost:3000/tools/kronenjagd/brett/` (per `file://` laufen die
Skripte im Browser-Pane nicht; im normalen Browser geht es auch per Datei).

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Prototyp: SVG-Symbole (`<symbol>` im `<body>`), Render-Logik `renderBrett()` / `renderLeiste()`, Probe-Leiste |
| `brett.css` | alles mit Präfix `kj-`, Maßeinheit `--u` (1px bei 1280×720, skaliert per Container-Query mit) |
| `brett-daten.js` | `KJ_SPIELERFARBEN` (8 feste Farben, verbindlich laut BRIEF Entscheidung 3), `KJ_BRETT`, `kjWeg()` |
| `brett.json` | `KJ_BRETT` als reine JSON-Datei (aus `brett-daten.js` erzeugt — Quelle bleibt die .js) |

URL-Parameter: `?sauber` blendet die Probe-Leiste aus, `?alle` stellt alle 8
auf Start, `?richtung=K` setzt eine Design-Richtung aus `js/theme.js`.

## Was drin ist

- **Brett** 10×8-Raster, Rundkurs 32 Felder (`r0`–`r31`) plus Schleichweg
  6 Felder (`s1`–`s6`, Weiche an `r4`, Maut 5, mündet in `r21`: 7 statt 17
  Schritte, dafür nur Pech/Duell/Ereignis).
- Feldverteilung Rundkurs: Start 1, Münzen 11, Ereignis 6, Pech 5, Duell 4,
  Abstimmung 3, Laden 2.
- **Kronenfeld**: Klasse `kj-krone`, goldene Glut (CSS-Animation, bei
  `prefers-reduced-motion` aus), Preis-Plakette. Kandidaten in
  `kronenfeld.kandidaten`, `mindestAbstand` 8 für das Weiterspringen.
- **Figuren**: 1, 2, 3–4 (2×2), 5–8 (3 Spalten mittig, Symbol blass dahinter,
  Klasse `kj-voll`). Geprüft: 8 auf Start (Eckfeld) und 7 auf dem Kronenfeld
  bleiben je 3px innerhalb des Feldes.
- **Seitenleiste**: 8 Zeilen, Platz · Figur · Name (32px Bebas) · 3
  Gegenstand-Plätze · Kronen (40px) · Münzen (26px). Sortiert nach Kronen,
  dann Münzen; 0 Kronen grau (BAUPLAN 4.5). Lange Namen werden mit „…“
  gekürzt.
- **Mitte**: Runde x/y, „Finale in n“, Legende; rechts die Bühne für das
  aktuelle Feld („Lena — Krone für 10 Münzen?“).
- Flächen über `--tile`, `--panel`, `--brd-surface` usw. mit
  Studio-Rückfallwerten; Sonderregeln für Richtung B (Press Start).

## Geprüft (2026-12-19, Browser-Pane, Viewport 1280×720)

- Bühne 1280×720, Brett 860×688, Leiste 364×688 — nichts ragt heraus.
- Demo-Stand, 8 auf Start, Richtung K angesehen. Keine Konsolenfehler
  gesehen. Brett-Graph per Node geprüft: alle `next`-Ziele existieren, keine
  doppelte Rasterposition, Rundkurs schließt nach 32 Schritten.
- Behoben in dieser Runde: 5–8 Figuren liefen mit 4 Spalten über den
  Feldrand (am Start aus dem Brett); Namenszeile war vertikal 5px
  abgeschnitten (Zeilenhöhe 0.95 → 1.1).
- **Nicht geprüft:** übrige Richtungen, 1920×1080, echte 3-m-Probe am Beamer,
  Spiegelung in `mainscreen/`.

## Datenstruktur (`KJ_BRETT`)

- `raster {spalten, zeilen}`, `start` (Feld-ID), `richtung`.
- `typen.<typ>`: `name`, `farbe`, `symbol` (ID des `<symbol>`), optional
  `muenzen` (fester Betrag beim Landen), `beimUeberqueren` (nur Start).
- `kronenfeld`: `preis`, `erstesFeld`, `kandidaten[]`, `mindestAbstand`.
- `felder[]`: `id`, `typ`, `x`, `y` (Rasterzelle, 0-basiert), `next[]`
  (Nachfolger; mehr als einer nur mit `weiche`), optional
  `weiche {abzweig, maut, frage}`, `weg: "schleich"`.
- `bereiche`: Rasterflächen für die Mitte (`links`, `rechts`,
  `ohneSchleichweg` für Bretter ohne Abzweig).
- Münzbeträge (`muenzen` 3 / −3, Maut 5, Preis 10) sind Platzhalter — die
  Empfehlung steht in `../balance/BALANCE.md`.

## Für den Einbau

- `renderBrett`/`renderLeiste` → `renderKjBoard()` in `js/kj.js`; die
  Markup-Form (Klassen, `data-feld`, `data-typ`, `data-n`) beibehalten.
- SVG-`<symbol>`-Block in `index.html` in den `<body>` (der Spiegel muss ihn
  mittragen, `<use href>` braucht das Ziel im selben Dokument).
- `brett.css` nach `styles.css` übernehmen; feste Pixel gibt es nicht, alles
  hängt an `--u`.
- Figurenbewegung (Feld für Feld) fehlt noch: CSS-Übergang über die
  Rasterposition oder ein Beamer-Eigenskript nach BAUPLAN 4.8.
