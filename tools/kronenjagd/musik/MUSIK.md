# KRONENJAGD — Musik (`musik.js`)

Klassisches Skript, legt nur `window.KJMusik` an. Reine WebAudio-Synthese,
keine Tondateien, läuft offline. Alle Stücke sind eigene Kompositionen.
**Nur im Host-Fenster laden** (Lautsprecher hängen am Laptop; der Beamer
bekommt nur den DOM gespiegelt).

Testseite: `tools/kronenjagd/musik/index.html` (lädt zusätzlich `../sfx/sfx.js`,
um das Ducking durch echte Effekte vorzuführen).

## Stücke

| Name | Titel | Tempo | Art | Einsatz in der Show |
|---|---|---|---|---|
| `lobby` | Lobby | 112 | Schleife, 8 Takte | Anmeldung, Spieler treten bei |
| `brett` | Brett / Würfeln | 120 | Schleife, 8 Takte | Würfeln, Figuren laufen, Felder |
| `spannung` | Minispiel | 124→150 | Schleife, 4 Takte, steuerbar | Minispiel läuft (mit Countdown koppeln) |
| `verrat` | Abstimmung / Verrat | 80 | Schleife, 8 Takte | geheime Abstimmung, Duell-Auswahl |
| `finale` | Finale | 140 | Schleife, 8 Takte | letzte 3 Runden |
| `pause` | Pause | 72 | Schleife, 8 Takte | GM-Pause |
| `sieg` | Siegerehrung | 100 | einmalig, ~17 s | Siegerehrung, danach z. B. `lobby` |

## API

```js
KJMusik.init({ ctx?, ziel? })     // optional: fremden AudioContext / Zielknoten nutzen
KJMusik.spiele(name, {
  blende: 1.5,    // Überblendzeit in s (0 = hart)
  amTakt: false,  // true: neues Stück setzt erst am nächsten Taktanfang ein
  neu: false,     // true: gleiches Stück von vorn, statt weiterlaufen zu lassen
  danach: 'lobby',// nur Einmal-Stücke: anschließend dieses Stück
  beiEnde: fn,    // nur Einmal-Stücke: Rückruf am Ende
})                // -> true/false
KJMusik.stop(blende?)             // alles ausblenden
KJMusik.pausieren(opt?)           // merkt aktuelles Stück, blendet in 'pause'
KJMusik.fortsetzen(opt?)          // zurück zum gemerkten Stück (beginnt am Phrasenanfang)
KJMusik.spannung(x)               // 0..1, nur 'spannung': Tempo + Schichten
KJMusik.countdown(rest, gesamt)   // bequem: setzt spannung = 1 - rest/gesamt
KJMusik.lautstaerke(v?)           // 0..1, ohne Argument lesen; im localStorage gemerkt
KJMusik.stumm(an?)                // true/false, ohne Argument lesen; gemerkt
KJMusik.duck(tiefe=.3, {an:.08, ab:.5}) // absenken auf Faktor tiefe; gibt loslassen(ab?) zurück
KJMusik.duckKurz(sek, tiefe=.3)   // für feste Dauer absenken
KJMusik.duckAus()                 // alle Absenkungen sofort lösen
KJMusik.status()                  // {stueck, titel, takt, bpm, spannung, laut, stumm, duck, laufend, kontext}
KJMusik.stuecke()                 // [{name, titel, schleife}]
KJMusik.ctx                       // der AudioContext (oder null vor dem ersten Ton)
```

- Erster Aufruf von `spiele` muss aus einer Nutzergeste kommen (Autoplay-Sperre).
- Ducking: mehrere Anfragen gleichzeitig möglich, die tiefste gilt. Jede
  Anfrage wird mit ihrer eigenen `loslassen`-Funktion beendet.
- `spiele` mit dem schon laufenden Stück tut nichts (ausser `neu: true`).
- Im Hintergrund-Tab plant der Takt 1,6 s voraus, damit gedrosselte
  Zeitgeber keine Lücken reißen.

## Zusammenspiel mit den Soundeffekten

`sfx/sfx.js` ruft beim Abspielen eines Effekts mit Ducking-Wert von sich aus
`KJMusik.duckKurz(dauer, 1 - 0.8 * staerke)` auf, wenn `KJMusik` geladen ist.
Reihenfolge der Skript-Tags egal (wird erst beim Abspielen nachgesehen).
Gemeinsamer Kontext ist möglich, aber nicht nötig:
`KronenSfx.verbinde({ ctx: KJMusik.ctx })` nach dem ersten Musikstart.

## Signalkette

Instrument → Spieler-Blende → Musikbus → Ducking → Master → Kompressor →
Ausgang; Hall als Send je Spieler. Beim Wechsel laufen zwei Spieler kurz
parallel (Überblendung), danach werden alle Knoten abgebaut.

## Offen

- Gehört nur in Chrome/Edge per Testseite durchgeklickt, nicht abgehört
  (Agent kann nicht hören). Klangbalance und Lautheit der Stücke zueinander
  muss David am echten Lautsprecher beurteilen.
- `fortsetzen` beginnt das Stück von vorn, nicht an der Pausenstelle (bewusst:
  Phrasen bleiben ganz).
