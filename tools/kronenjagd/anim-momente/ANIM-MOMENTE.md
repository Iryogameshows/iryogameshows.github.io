# Große Momente (Prototyp)

Zehn Momente als reines CSS: Krone gewonnen, Diebstahl, Verrat aufgedeckt,
Duell, Minispiel-Titel, Minispiel-Ergebnis, Abstimmung (Säulen + Urteil),
Finale beginnt, Pausenkarte mit Zwischenstand, Siegerehrung (Podest, Konfetti).

Öffnen: `http://localhost:3000/tools/kronenjagd/anim-momente/` (lädt
`styles.css`, `js/theme.js`, Schriften aus `vendor/fonts`).
Adresse: `?mo=<art>` `&t=<sekunden>` (alle Animationen dort anhalten)
`&n=3..8` (Spielerzahl) `&r=<Richtung>`.

## Aufbau

- `momente.js`: `kjMomentHtml(art, daten)` liefert fertiges Markup; Taktung
  steht als CSS-Variablen im `style` (`--d`, `--von/--bis` für Zähler). Kein
  Timer, kein Frame-Code → läuft über den Spiegel (BAUPLAN 4.8). Neuer Moment
  = neue `data-n`, damit `morphMirror` ersetzt statt patcht und die Animation
  neu startet. `KJ_DAUER` sagt dem Host, wann das Endbild steht.
- `momente.css`: alle Animationen; Flächen über Material-Tokens mit Rückfall.
- Spielerfarben `KJ_FARBEN` = `KJ_SPIELERFARBEN` (hex/ink).
- `prefers-reduced-motion` (und Schalter „Bewegung reduzieren"): keine
  Animation, Blitz/Konfetti weg, Endbild steht sofort (geprüft: 0 laufende
  Animationen, Siegerehrung vollständig).

## Geprüft (2026-12-19, 1280×720, Browser-Pane)

Alle 10 Momente im Endbild angesehen, Krone zusätzlich mitten im Lauf
(t = 0,8 s), Verrat mit 3 Spielern. Keine Konsolenfehler.

## Behoben in diesem Durchgang

- Finale: das gelbe Band lag fest auf 33–67 cqh und verdeckte die goldenen
  Rundenkreise (Gold auf Gold), „FINALE" stand halb darüber. Band hängt jetzt
  als `::before` am Wort.
- Bühne ragte unten aus dem Fenster (Leiste bricht um) → `--leiste-h`.
- Farben 3/6/8 an `KJ_SPIELERFARBEN` angeglichen.

## Offen

- Verrat: der Stempel liegt bewusst über Name und Text; aus 3 m prüfen, ob der
  Name noch lesbar genug ist.
- Nicht über einen echten Spiegel (mainscreen/) geprüft, nur im Hauptfenster.
- Design-Richtungen außer Studio-Blau nicht durchgesehen.
- Kein Ton (WebAudio) — gehört beim Einbau in den Host.
