# Bewegung auf dem Brett (Prototyp)

Würfel, Figur läuft, Münzflug, Kronenfeld springt, Kamera, Pause.
Öffnen: `http://localhost:3000/tools/kronenjagd/anim-brett/` (Schriften aus
`vendor/fonts`, darum über den Server). `?spiegel=1` zeigt daneben einen
Beamer-Rahmen, der nur per `morphMirror` (1:1 aus `js/feud.js`) gespiegelt wird.

## Aufbau

- `anim.js` (`window.KJBrett`) schreibt **nur Klassen und CSS-Variablen**, je
  Ereignis einmal gerechnet, nie je Frame (BAUPLAN 4.8).
- `anim.css` spielt alles: Würfel (3D-Taumeln, Wert per `--rx/--ry`),
  Hüpfer je Feld mit Klassenpaar `-a/-b` (neuer Name = Neustart, auch im
  Spiegel), Münzschwarm über `--x0/--y0/--x1/--y1/--d`, Krone springt in einem
  Bogen mit Welle, Kamera-Zoom über `--kz/--kx/--ky`.
- Spielerfarben `--kj-p0..7` = `KJ_SPIELERFARBEN` (brett/brett-daten.js).
- `prefers-reduced-motion`: kein Zoom, kein Hüpfen, keine Münzen, Zahlen
  springen direkt.

## Geprüft (2026-12-19, 1280×720, Browser-Pane)

- 8 Würfel rollen und zeigen danach die Werte; Figur läuft 5 Felder;
  +6 Münzen (6 Münzen im DOM, Zahl 10 → 16); Krone springt auf ein neues Feld;
  ganze Runde läuft ohne Konsolenfehler.
- Spiegel-Probe: nach einer ganzen Runde 20 Spiegel-Durchläufe, größte
  Abweichung der Figuren Host ↔ Beamer 0,007 % der Bühne.

## Behoben in diesem Durchgang

- Spiegel-Probe: `morphMirror` glich die Attribute der Wurzel ab, `#ziel`
  bekam `id="quelle"`, verlor die Breite → Beamer schwarz, Probe `NaN`.
  Jetzt `morphMirror(ziel, quelle, true)` (nur Kinder).
- Bühne ragte unten aus dem Fenster, weil die Leiste umbricht: Höhe der
  Leiste kommt jetzt als `--pult-h`.
- Spielerfarben auf `KJ_SPIELERFARBEN` umgestellt.

## Offen

- `reduced-motion` nur im Code nachgesehen, nicht im Browser emuliert.
- Münzflug im Standbild nicht eingefangen (die Pane-Screenshots hinken der
  Animation hinterher); nur im DOM nachgewiesen.
- Feldtypen sind Platzhalter, die echten kommen aus `brett/brett-daten.js`.
- Material-Tokens (`--tile` usw.) nur mit Rückfallwerten, nicht in den
  Design-Richtungen geprüft.
