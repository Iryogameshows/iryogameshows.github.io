# KRONENJAGD — Soundeffekte (`sfx.js`)

Klassisches Skript, legt nur `window.KronenSfx` an (bewusst nicht `SFX`:
`js/core.js` hat schon ein globales `const SFX`). Reine WebAudio-Synthese,
keine Tondateien. Nur im Host-Fenster laden.

Testseite: `tools/kronenjagd/sfx/index.html` (lädt zusätzlich
`../musik/musik.js`; Haken „Musik dazu" macht das Ducking hörbar).

## Effekte (31)

| Name | Klasse | Optionen | Wofür |
|---|---|---|---|
| `wuerfelRollen` | normal | `dauer` | Würfel im Becher |
| `wuerfelLanden` | normal | | Aufschlag + Nachhüpfer |
| `schritt` | leise | `n` (0..14, Tonhöhe steigt) | Figur ein Feld weiter |
| `muenzePlus` | normal | | Münze bekommen |
| `muenzeMinus` | normal | | Münze verloren |
| `muenzenRegen` | normal | `anzahl` (3..40) | viele Münzen |
| `kroneGewonnen` | groß | | Krone gekauft |
| `kroneVerloren` | normal | | Krone gestohlen/verloren |
| `kronenfeldSpringt` | normal | | Kronenfeld wandert |
| `dieb` | normal | | Dieb-Gegenstand |
| `schildBlockt` | normal | | Schild wehrt ab |
| `tausch` | normal | | Platztausch |
| `gegenstand` | normal | | Gegenstand eingesetzt |
| `ereigniskarte` | normal | | Ereignisfeld |
| `ladenKasse` | normal | | Kauf im Laden |
| `abstimmung` | leise | `index` (0..7) | eine Stimme geht ein |
| `trommelwirbel` | normal | `dauer` (2,5), `tusch` (true) | vor Auflösung; Rückgabe `.stop()` |
| `tusch` | groß | | Auflösung |
| `richtig` / `falsch` | normal | | Antwort |
| `tick` | leise | `tock` | Countdown-Sekunde |
| `tickLetzte` | normal | `rest` (3/2/1) | letzte 3 Sekunden |
| `zeitUm` | groß | | Frist abgelaufen |
| `duellGong` | groß | | Duell beginnt |
| `verrat` | groß | | Abstimmungs-Ergebnis, Verrat |
| `minispielStart` | normal | | Minispiel-Jingle |
| `pauseRein` / `pauseRaus` | normal | | GM-Pause |
| `finaleSchlag` | groß | | Finale beginnt |
| `applaus` | normal | `dauer` (3), `dichte` (45/s) | Siegerehrung |
| `plopp` | leise | | Fehleingabe |

Jede Auslösung streut: Pegel ±8 %, Verstimmung ±25 Cent, bei Würfeln,
Schlägen und Klicks auch Tonhöhe und Abstände.

## API

```js
KronenSfx.entsperren()               // einmal aus einer Nutzergeste (Autoplay-Sperre)
KronenSfx.spiele(name, { bei, laut, ...effektOptionen })
                                     // bei = Verzögerung s, laut = Faktor
                                     // -> {name, dauer, stop()} oder null (stumm/unbekannt)
KronenSfx.<name>(opt)                // Kurzform, z. B. KronenSfx.muenzePlus()
KronenSfx.schritte(n, ms=260)        // Figur läuft n Felder, gibt Gesamtdauer ms zurück
KronenSfx.countdown(rest)            // >3: tick/tock, 1..3: tickLetzte, 0: zeitUm
KronenSfx.lautstaerke(x?)            // 0..1
KronenSfx.stumm(an?)                 // true/false
KronenSfx.folgeKernSchalter(an)      // globales SFX.enabled aus core.js beachten (Standard ja)
KronenSfx.beiDucking(fn)             // eigener Ducking-Rückruf fn(staerke, dauer, name); null = Standard
KronenSfx.verbinde({ ctx?, ziel? })  // gemeinsamen AudioContext / Zielknoten nutzen
KronenSfx.alleStoppen()              // alles in 60 ms ausblenden
KronenSfx.aktiv()                    // Zahl klingender Stimmen
KronenSfx.liste() / info(name)       // Namen / {norm, klasse, duck, dauer, max}
KronenSfx.kalibrieren()              // Entwicklung: alle Effekte offline messen -> norm-Vorschläge
```

## Ducking

Jeder Effekt hat in `TAB` einen Wert `duck` (0..1, wie stark die Musik
weicht) und `dauer`. Beim Abspielen:

1. `beiDucking(fn)` gesetzt → `fn(staerke, dauer, name)`.
2. sonst, wenn `window.KJMusik` geladen ist →
   `KJMusik.duckKurz(dauer, 1 - 0.8 * staerke)` (Musik nie unter 20 %).
3. immer: Ereignis `kronensfx:duck` auf `window` (`detail: {staerke, dauer, name}`).

Bei `trommelwirbel` und `applaus` gilt die tatsächliche Länge. Ein per
`stop()` abgebrochener Wirbel hält das Ducking bis zum Ende der
ursprünglich geplanten Dauer (bekannt, harmlos).

## Viele gleichzeitig (8 Würfel)

- Dichtefaktor `1/sqrt(n+1)`: läuft derselbe Effekt schon n-mal, wird der neue
  leiser; dazu bis 35 ms Versatz gegen Phasenauslöschung.
- `max` Stimmen je Effekt (Würfel 8); bei vollem Stimmenkontingent wird die
  älteste weich ausgeblendet statt die neue zu verschlucken.
- Summe: Kompressor (−16 dB, 3,5:1) und Limiter (−2 dB, 20:1) vor dem Master.

## Normierung

`NORM` in `sfx.js` stammt aus `kalibrieren()` (RMS im lautesten 300-ms-Fenster,
Ziel je Klasse leise .07 / normal .12 / groß .17, Spitze höchstens .9).
Nach einer Klangänderung auf der Testseite „Alle Effekte offline messen"
drücken und die `NORM`-Zeile übernehmen.

## Offen

- Nicht abgehört (Agent kann nicht hören), nur fehlerfreies Auslösen geprüft.
