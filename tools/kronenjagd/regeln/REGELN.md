# Regelwerk und Ablauf

Bereich: Regelwerk, Ablauf, Zustandsautomat. Stand 2026-12-19.
Grundlage: `tools/kronenjagd/BRIEF.md`, `BAUPLAN.md` Abschnitte 1–4.

Was hier steht, ist **die Schnittstelle** zu den anderen Bereichen. Zahlen
(Münzen, Preise, Einsätze) sind **Vorschläge**, die Ökonomie-Simulation
kalibriert sie. Konkrete Minispiele, Fragen, Gegenstände, Ereigniskarten,
Brettlayout, Handy-Gestaltung, Ton und Animation liefern die jeweiligen
Bereiche; hier steht nur, **wann** sie drankommen und **was sie zurückgeben
müssen**.

Code-Präfix für alle Bereiche: **`kj`** (`kjState`, `startKj()`, `kj-screen`),
unabhängig davon, welcher Name am Ende auf der Leinwand steht. So muss bei
einer Umbenennung keine Zeile Code und kein Inline-Handler angefasst werden
(BAUPLAN 3.3).

---

## 1 · Name und Pitch

| | Name | Warum | Schwäche |
|---|---|---|---|
| **empfohlen** | **THRONRAUB** | Kurz, ein Wort, in Bebas groß lesbar; sagt Krone *und* Verrat in einem — genau das Gefühl aus Bündnis und Dolchstoß. Keine Umlaute (Dateinamen, IDs). | Klingt härter als ein Partyspiel; die Gestaltung muss das Augenzwinkern liefern. |
| 2 | KRONENJAGD | Arbeitstitel, verständlich, freundlich. | Sagt nur „sammeln“, nichts vom Sozialen. |
| 3 | KÖNIGSMACHER | Betont, dass die Mitspieler den Sieger mitbestimmen (Abstimmungen, Pakte). | Lang (12 Zeichen), Umlaut, klingt nach Wirtschaftssimulation. |

**Pitch (für Anleitung und Intro):**
> Acht Leute, ein Thron, zwölf Runden. Würfelt übers Brett, sammelt Münzen,
> kauft Kronen — und vertraut niemandem. Wer heute dein Verbündeter ist,
> hält morgen den Dolch. Am Ende zählt nur eins: wer die meisten Kronen trägt.

---

## 2 · Grundregeln in einem Absatz

Alle spielen einzeln. Jeder startet mit **10 Münzen, 0 Kronen** auf dem
Startfeld. Eine Runde: Rat (Gegenstände, Pakte, Geschenke) → alle würfeln
gleichzeitig → Figuren laufen nacheinander, Felder wirken → ein Minispiel für
alle → Rundenende. Wer am **Kronenfeld vorbeizieht oder darauf landet**, darf
für **10 Münzen eine Krone** kaufen; danach springt das Kronenfeld weiter. Die
letzten drei Runden sind das **Finale** mit verschärften Regeln. Danach
**Bonuskronen** und **Geheimaufträge**, dann Siegerehrung. Wertung: Kronen,
bei Gleichstand Münzen, dann Stechen.

Niemand scheidet aus dem Brettspiel aus — wer rausfliegt, sitzt eine Stunde
daneben, das zerstört einen Partyabend. Ausscheiden gibt es **innerhalb**
einzelner Minispiele und im Stechen.

---

## 3 · Länge einstellen

Der Host wählt im Setup **Länge** (Kurz / Standard / Lang). Daraus wird eine
**Rundenzahl** abhängig von der Spielerzahl vorgeschlagen, die er noch frei
ändern kann (Feld `kj-runden`, 6–20). Das Finale sind immer die letzten 3
Runden.

| Spieler | Kurz ≈ 60 min | Standard ≈ 75 min | Lang ≈ 90 min |
|---|---|---|---|
| 3–4 | 11 | 14 | 17 |
| 5–6 | 9 | 12 | 15 |
| 7–8 | 8 | 10 | 13 |

Grundlage der Schätzung (Rundendauer, gemessen nur im Kopf — **ungeprüft**,
QA soll mit Stoppuhr nachmessen):

| Abschnitt der Runde | 6 Spieler | 8 Spieler |
|---|---|---|
| Rundenkarte | 0:10 | 0:10 |
| Rat (Timer 20 s, früher weiter wenn alle fertig) | 0:20 | 0:20 |
| Wurf (Timer 15 s, gleichzeitig) | 0:15 | 0:15 |
| Züge (je Figur ≈ 4 s laufen + Ø 14 s Feld) | 1:50 | 2:25 |
| Minispiel (Erklärung 0:20, Spiel 0:50, Auflösung 0:30) | 1:40 | 1:40 |
| Rundenende (Münzen, Rangliste) | 0:20 | 0:20 |
| **Summe Normalrunde** | **≈ 4:35** | **≈ 5:10** |
| Finalrunde (+ Kronenduell / Auktion) | ≈ 5:30 | ≈ 6:10 |

**Während des Spiels** zeigt das GM-Panel eine **Prognose fürs Ende**
(Uhrzeit), gerechnet aus der bisher gemessenen Ø-Rundendauer. Bis zum Beginn
des Finales kann der Host **„Runde streichen“** oder **„Runde anhängen“**
drücken. Danach nicht mehr — das Finale ist angekündigt.

Zeitsparer für 7–8 Spieler, eingebaut statt einstellbar:
- **Laden blockiert nicht**: wer auf den Laden kommt, kauft am Handy, während
  schon die nächste Figur läuft (Timer 20 s).
- Ereignisfelder ohne Entscheidung werden nur eingeblendet, nicht moderiert.
- Duelle sind **eine** Schnellfrage, nicht mehrere.

### 3.1 Minutenplan Standard, 6 Spieler, 12 Runden

| Minute | Abschnitt | Phase(n) |
|---|---|---|
| 0–4 | Lobby: Handys verbinden, Teilnehmer wählen | Setup-Screen (Host) |
| 4–5 | Intro | `intro` |
| 5–8 | Anleitung (Folien, vom Handy weiterklickbar) | `intro` |
| 8–9 | Geheimaufträge austeilen, Startreihenfolge auswürfeln | `aufstellung` |
| 9–27 | **Akt I**: Runden 1–4 (je ≈ 4:35) | Rundenschleife |
| 27–29 | **Hofrat I** — Erlass für Akt II wählen, natürliche Pause | `hofrat` |
| 29–47 | **Akt II**: Runden 5–8 | Rundenschleife |
| 47–49 | **Hofrat II** — Erlass gilt für Runde 9 und das Finale | `hofrat` |
| 49–54 | **Akt III**: Runde 9 | Rundenschleife |
| 54–55 | Finale-Ansage | `finale` |
| 55–71 | **Finale**: Runden 10–12 (je ≈ 5:30) | Rundenschleife, verschärft |
| 71–75 | Bonuskronen + Geheimaufträge aufdecken | `bonus` |
| (75–77) | Stechen, nur bei Gleichstand um Platz 1 | `stechen` |
| 75–78 | Siegerehrung | `sieger` |

### 3.2 Minutenplan Standard, 8 Spieler, 10 Runden

| Minute | Abschnitt | Phase(n) |
|---|---|---|
| 0–5 | Lobby (mehr Handys, mehr Nachzügler) | Setup-Screen |
| 5–9 | Intro + Anleitung | `intro` |
| 9–10 | Geheimaufträge, Startreihenfolge | `aufstellung` |
| 10–31 | **Akt I**: Runden 1–4 (je ≈ 5:10) | Rundenschleife |
| 31–33 | Hofrat (bei 10 Runden nur einer, siehe 4.3) | `hofrat` |
| 33–49 | **Akt II**: Runden 5–7 | Rundenschleife |
| 49–50 | Finale-Ansage | `finale` |
| 50–68 | **Finale**: Runden 8–10 (je ≈ 6:10) | Rundenschleife, verschärft |
| 68–72 | Bonuskronen + Geheimaufträge | `bonus` |
| (72–74) | Stechen | `stechen` |
| 72–76 | Siegerehrung | `sieger` |

Bei **Lang** mit 8 Spielern (13 Runden) landet derselbe Plan bei ≈ 92 min —
deshalb steht dort 13 und nicht 14.

---

## 4 · Rundenstruktur

### 4.1 Eine Normalrunde

1. **Rundenkarte** (`runde`): „RUNDE 5 / 12“, gültiger Erlass, ggf.
   *Ereignis der Runde* (Karte aus dem Ereignis-Bereich, gilt für alle, z. B.
   „Alle Würfel +1“). Auto-weiter nach 4 s oder Host-Knopf.
2. **Rat** (`rat`), gleichzeitig am Handy, Timer 20 s:
   - **einen** Gegenstand einsetzen (max. 1 je Runde, Inventar max. 3),
   - Pakt anbieten / annehmen / ablehnen (Abschnitt 5.1),
   - bis zu 10 Münzen an einen Mitspieler **schenken** (Bestechung, Abmachungen
     — was dafür versprochen wird, regelt das Spiel nicht).
   Endet, wenn alle „Fertig“ getippt haben oder der Timer abläuft.
3. **Wurf** (`wurf`): alle tippen gleichzeitig auf ihren Würfel (1–6, mit
   Gegenstand ggf. 2 Würfel). Wer nach 15 s nicht getippt hat, würfelt
   automatisch. Am Beamer fallen alle Würfel gleichzeitig.
4. **Züge** (`zug`): Reihenfolge = **höchster Wurf zuerst**, bei Gleichheit
   der in der Rangliste Hintere zuerst. Das macht den Wurf zur Entscheidung:
   wer weit würfelt, kommt auch zuerst ans Kronenfeld — ein Wettrennen.
   Je Figur: laufen → ggf. Kronen-Angebot unterwegs → Feld wirkt.
5. **Minispiel** (`spiel-erklaerung` → `spiel` → `spiel-ergebnis`): eins für
   alle, über die Handys. Platzierung → Münzen (Vorschlag 8/5/3/2/1/0…).
6. **Rundenende** (`rundenende`): Rangliste, laufende Pakte zählen herunter;
   endet ein Pakt, folgt die **Stunde der Wahrheit** (`wahrheit`).

Nach jeder 4. Runde (außer kurz vor/im Finale) tagt der **Hofrat** (4.3), nach Runde N−3 kommt die
**Finale-Ansage**.

### 4.2 Felder (Ausführung — Inhalte liefert der Brett-Bereich)

| Feld | Wirkung im Ablauf | blockiert? | Phase |
|---|---|---|---|
| Münzen + | +3 | nein | — |
| Pech − | −3 (nie unter 0) | nein | — |
| Ereignis | Zufallskarte; mit Entscheidung → Handy des Spielers | nur mit Entscheidung | `feld` |
| Duell | Landender wählt Ziel am Handy (kein Paktpartner) → 1:1-Schnellfrage, Einsatz 5 | ja | `duell-wahl`, `duell` |
| Laden | Handy zeigt Laden, Kauf parallel zum nächsten Zug | **nein** | — |
| Abstimmung | Landender zieht 1 von 2 Abstimmungskarten → alle stimmen geheim | ja | `abstimmung`, `abstimmung-ergebnis` |
| Kronenfeld | Kauf beim **Vorbeiziehen oder Landen**, 10 Münzen → 1 Krone; danach springt es | ja (kurz) | `krone` |
| Start | Vorbeiziehen +5 | nein | — |

Kronen-Angebot: Figur hält an, Handy fragt „Krone für 10 kaufen?“ (Ja/Nein,
Timer 10 s, Ablauf = Nein). Wer zu wenig Münzen hat, bekommt **kein**
Angebot, der Beamer zeigt kurz „zu arm“. Danach läuft die Figur die restlichen
Schritte weiter.

### 4.3 Akte und Hofrat

**Regel:** Der **Hofrat** tagt nach jeder **4. Runde**, aber nie nach einer
Runde, die schon zum Finale gehört oder direkt davor liegt:
`r % 4 === 0 && r < N − 3`. Die Runden zwischen zwei Hofräten heißen Akt.
Beispiele: 12 Runden → nach 4 und 8 · 10 Runden → nur nach 4 · 15 Runden →
nach 4 und 8 · 8 Runden → nach 4.

- Beamer zeigt 3 **Erlasse** (Karten aus dem Ereignis-Bereich), z. B.
  „Kronen kosten 12“, „Duelle um doppelten Einsatz“, „Pechfelder geben
  stattdessen Münzen“, „Würfel nur 1–4“.
- Alle stimmen geheim. Der Erlass gilt **bis zum nächsten Hofrat oder bis
  Spielende**, also auch im Finale.
  Gleichstand: der Letztplatzierte entscheidet zwischen den Gleichen.
- Der Hofrat ist die **eingebaute Pause**: Host-Knopf „Weiter“ erscheint erst
  nach der Abstimmung, Zeitdruck gibt es nicht.

### 4.4 Finale (letzte 3 Runden)

Ansage am Beamer: „DAS FINALE“, aktueller Stand, Bonuskronen-Ankündigung
(„3 Bonuskronen werden am Ende verteilt — welche, erfahrt ihr dann“).

Verschärfungen (alle drei Runden):
1. **Minispiel-Münzen doppelt.**
2. **Zweites Kronenfeld** erscheint (beide springen nach Kauf).
3. **Kronenduell**: Duellfelder dürfen um **eine Krone** statt Münzen gespielt
   werden, wenn beide mindestens eine haben (Landender entscheidet).
4. **Pechfelder werden Raubfelder**: wer drauf landet, verliert 5 an den
   Letztplatzierten (Aufholmechanik).
5. **Letzte Runde**: Rat ohne Pakte (es gibt kein Danach mehr), aber alle
   laufenden Pakte enden mit Stunde der Wahrheit **vor** der Wertung.
   Statt Minispiel: **Kronenauktion** — eine Krone, geheime Gebote am Handy,
   Höchstbieter zahlt; Gleichstand: niemand bekommt sie.

---

## 5 · Sozial- und Chaos-Elemente

Alle Elemente sind einzeln im Setup abschaltbar (Regler **Chaos**:
*Zahm* = nur Abstimmungsfelder und Hofrat, *Normal* = alles außer
Geheimaufträgen, *Wild* = alles). Standard: Normal.

### 5.1 Pakte (Bündnisse)

- Im **Rat** bietet ein Spieler einem anderen einen Pakt an; der nimmt im
  selben Rat an oder lehnt ab. Jeder höchstens **ein** Pakt gleichzeitig.
- Dauer **3 Runden**. Am Beamer: beide Figuren tragen ein gemeinsames Band in
  einer Paktfarbe, in der Rangliste stehen sie verbunden.
- Solange er läuft: kein Duell gegeneinander; kauft einer eine Krone, bekommt
  der andere **3 Münzen** von der Bank („Hofgeld“).
- **Stunde der Wahrheit** (Paktende): beide wählen geheim am Handy
  *Treu* oder *Dolch*. Aufdecken gleichzeitig am Beamer:

| A \ B | Treu | Dolch |
|---|---|---|
| **Treu** | beide +5 | A 0, B +10 (von A, soweit vorhanden) |
| **Dolch** | A +10 (von B), B 0 | beide −5 |

- Wer den Dolch gezogen hat, ist **Verräter** für 2 Runden: kein neuer Pakt,
  Abstimmungsstimmen gegen ihn zählen doppelt, Beamer zeigt ein Dolchsymbol.

### 5.2 Vorzeitiger Verrat

Im Rat kann ein Paktpartner den Pakt **sofort brechen** („Dolch ziehen“):
er stiehlt 5 Münzen und wird Verräter (wie oben). Der Betrogene erfährt es
mit großem Moment am Beamer — kein stilles Ereignis.

### 5.3 Abstimmungsfelder

- Landender wählt eine von zwei gezogenen Karten (Inhalte: Ereignis-Bereich).
  Beispiele: **Steuer** (wer zahlt 5 an die Bank), **Gnade** (wer bekommt 5),
  **Exil** (wessen Figur geht 5 Felder zurück), **Kronprinz** (wer kauft die
  nächste Krone 2 billiger).
- Alle stimmen geheim, **niemand für sich selbst**. Der Beamer zeigt nur die
  **Anzahl** je Name, nie wer wen gewählt hat — Misstrauen ist gewollt.
  Der Gegenstand „Spitzel“ (Vorschlag an Items) enthüllt eine Stimme.
- Gleichstand: Landender entscheidet. Nicht abgestimmt = Enthaltung.

### 5.4 Kopfgeld auf den Führenden

Wer allein vorne liegt (Kronen, dann Münzen), trägt die **Zielscheibe**.
Duell gegen ihn gewonnen: +3 Bonus von der Bank. Abstimmungen treffen ihn
nicht automatisch — aber jeder sieht, wer er ist.

### 5.5 Geschenke

Bis zu 10 Münzen je Rat an einen Mitspieler. Erlaubt Deals („Ich geb dir 5,
du stimmst nicht für mich“), die das Spiel weder erzwingt noch schützt.
Am Beamer sichtbar („Lena schenkt Tim 5“) — Geschenke sind öffentlich,
Abmachungen nicht.

### 5.6 Geheimaufträge (nur Chaos „Wild“)

Bei `aufstellung` bekommt jeder am Handy **einen** geheimen Auftrag
(Inhalte: Ereignis-Bereich), z. B. „Schließe einen Pakt und brich ihn“,
„Stimme nie für den Führenden“, „Gewinne ein Duell gegen jemanden mit mehr
Kronen“. Erfüllt → **1 Bonuskrone** am Ende. Aufgedeckt erst in `bonus`.
Prüfbar müssen die Aufträge **aus `kjState` heraus** sein (Statistik, 7.2) —
kein Auftrag, den der Host beurteilen muss.

---

## 6 · Ende und Wertung

### 6.1 Bonuskronen

In `bonus` werden **3** von 6 Kategorien zufällig gezogen und einzeln
aufgedeckt (je ≈ 40 s mit Trommelwirbel):

| Kategorie | Wer |
|---|---|
| Minispielkönig | meiste Minispiel-Siege |
| Duellant | meiste gewonnene Duelle |
| Pechvogel | meiste Pech-/Raubfelder |
| Treue Seele | meiste „Treu“-Wahlen in Stunden der Wahrheit |
| Wanderer | meiste gelaufene Felder |
| Krösus | meiste Münzen ausgegeben |

Gleichstand in einer Kategorie: alle Gleichstehenden bekommen die Krone.
Steht dort für alle 0 (z. B. niemand hatte ein Duell), wird die Kategorie
übersprungen und eine andere gezogen (BAUPLAN 4.5: Null ist kein Erfolg).
Danach Geheimaufträge, Spieler für Spieler aufgedeckt.

### 6.2 Rangfolge und Gleichstand

1. Kronen, 2. Münzen.
3. Gleichstand **um Platz 1** → **Stechen** (`stechen`): eine Schätzfrage
   nur für die Gleichstehenden am Handy, wer näher liegt, gewinnt; bei
   erneutem Gleichstand die nächste Frage (höchstens 3, dann teilen sie sich
   den Titel).
4. Gleichstand auf anderen Plätzen: geteilter Platz (1, 2, 2, 4).

### 6.3 Siegerehrung

`sieger`: Podest 3–2–1 nacheinander, dann komplette Rangliste mit Kronen,
Münzen und je einem Titel aus der Statistik („Größter Verräter“, …).
Endet in eigenem Endzustand `done` mit `tournamentEndButtonHtml(pfx)`
(BAUPLAN 1.6).

### 6.4 Turnier-Wertung

Teamlose Show → `tournamentReportTeamless('Thronraub', spieler, punkteVon, modus)`
(`js/tournament.js:437`).

- `punkteVon(p)` = **Platzpunkte**: `anzahl + 1 − platz` (Erster bei 8
  Spielern 8 Punkte, Letzter 1). Rohe Kronen wären bei einem Spiel mit
  Bonuskronen und Auktion zu zufällig verteilt; Platzpunkte sind in jeder
  Partie gleich groß.
- `modus`: `'summe'` (Standard, wie DDF/PIH); Host kann im Setup `'einzel'`
  wählen, wenn die Teams verschieden groß sind.
- Gewicht in `TOURNAMENT_DEFAULT_WEIGHTS`: **2** (lange Show, wie Jeopardy/TP).
- Anmeldung in `ROSTERS` (`js/roster.js`), nicht `LOBBY_SETUP`.

---

## 7 · Zustandsautomat

### 7.1 `kjState` (Kern, nur was der Ablauf braucht)

```js
/** @typedef {'intro'|'aufstellung'|'runde'|'rat'|'wurf'|'zug'|'krone'|'feld'
 *   |'duell-wahl'|'duell'|'abstimmung'|'abstimmung-ergebnis'
 *   |'spiel-erklaerung'|'spiel'|'spiel-ergebnis'|'rundenende'|'wahrheit'
 *   |'hofrat'|'finale'|'bonus'|'stechen'|'sieger'|'done'} KjPhase */
let kjState = {
  active: false,
  phase: /** @type {KjPhase} */ ('intro'),
  runde: 0, rundenGesamt: 12, erlass: null,
  finale: false,
  zugReihe: [],        // Spielerschlüssel in Zugreihenfolge dieser Runde
  zugIndex: 0,         // wer gerade läuft
  busy: 0,             // Zeitstempel: bis dahin läuft eine Animation, Knöpfe tot
  deadline: 0,         // Ablauf des aktuellen Phasen-Timers (ms), 0 = keiner
  paused: false, pauseRest: 0,   // Restzeit beim Pausieren
  kanalRunde: 0,       // nextRoundId() je Handy-Eingabe (BAUPLAN 3.6)
  spieler: [],         // {key,name,farbe,muenzen,kronen,feld,items[],pakt,verraeterBis,auftrag,stat:{}}
  pakte: [],           // {a,b,bisRunde,farbe}
  log: [],             // Ereignisse für Statistik/Bonus
};
```

Statistik je Spieler (`stat`), damit Bonuskronen und Aufträge ohne Host-Urteil
auswertbar sind: `minispielSiege, duelleGew, duelleVerl, pech, felder,
ausgegeben, treu, dolch, stimmenFuerFuehrenden, geschenkt`.

### 7.2 Übergänge

```
intro ─► aufstellung ─► runde ─► rat ─► wurf ─► zug ─┬─► (krone) ─► zug
                                                    ├─► feld / duell-wahl ─► duell / abstimmung ─► abstimmung-ergebnis ─► zug
                                                    └─(alle gezogen)─► spiel-erklaerung ─► spiel ─► spiel-ergebnis ─► rundenende
rundenende ─┬─(Pakt endet)─► wahrheit ─► (weiter wie unten)
            ├─(Akt-Ende)───► hofrat ─► runde
            ├─(Runde N−3)──► finale ─► runde
            ├─(letzte)─────► bonus ─► (stechen) ─► sieger ─► done
            └──────────────► runde
```

`paused` ist **kein** Phasenwert, sondern liegt quer über allem (7.4).

### 7.3 Je Phase

Gold = der eine Weg nach vorn (BAUPLAN 4.4). „Wache“ = was ein zweiter
Klick / doppelt ankommender Fernbefehl bewirkt. Jede Funktion prüft zuerst
`kjState.phase`, dann `Date.now() < kjState.busy`, dann `paused` — erst
danach `kjUndo.save()` (BAUPLAN 3.4).

| Phase | Host-Knöpfe (GM-Panel) | Handy | Beamer | Wache | Pause |
|---|---|---|---|---|---|
| `intro` | gold „Weiter“ (Intro/Folien) | „Gleich geht's los“, Weiter-Tipp wie bei anderen Shows | Intro, Anleitung | `runTutorial` hat eigene Wache | Folien stehen ohnehin |
| `aufstellung` | gold „Reihenfolge würfeln“, dann „Los“ | Geheimauftrag lesen (aufklappbar), Würfel tippen | Figuren am Start, Würfel fallen | „Los“ nur wenn alle gewürfelt oder auto | Timer friert |
| `runde` | gold „Weiter“ | „Runde 5 / 12“, eigener Stand | Rundenkarte, Erlass, Ereignis der Runde | Auto-Weiter-Timer und Knopf rufen dieselbe Funktion, zweiter Aufruf prallt an Phase ab | Auto-Weiter friert |
| `rat` | gold „Rat beenden“ (vorzeitig), grau „+15 s“ | Inventar (1 einsetzen), Pakt anbieten/annehmen, Schenken, „Fertig“ | Leiste „Rat tagt“, Häkchen je Fertigem, öffentliche Geschenke/Pakte/Dolche erscheinen live | Eingaben je Spielerschlüssel überschreiben, nie addieren; Item gilt als verbraucht erst bei Phasenende | Timer friert, Handy-Eingabe gesperrt, bereits Abgegebenes bleibt |
| `wurf` | gold „Alle würfeln“ (Rest automatisch) | großer Würfelknopf, danach Ergebnis | alle Würfel gleichzeitig, dann Zugreihenfolge | Wurf je Spieler per `transaction` (BAUPLAN 3.6), zweiter Tipp prallt ab | Timer friert |
| `zug` | gold „Nächste Figur“ (nur wenn Figur steht), grau „Spieler überspringen“ | „Du bist dran“ / „X läuft“ | Figur läuft Feld für Feld (CSS, Taktung als Variable), Feldwirkung | `busy` bis Laufanimation fertig; „Nächste Figur“ prüft `zugIndex` mit, damit zwei Klicks nicht zwei Figuren starten | Pause greift **am nächsten Halt** (Feld erreicht); Beamer zeigt „Pause angefordert“ |
| `krone` | grau „Ablehnen für Spieler“ | Ja/Nein, Timer 10 s | Kronenfeld leuchtet, Preis groß | Kauf nur, wenn Spieler noch `muenzen ≥ preis` **zum Zeitpunkt des Kaufs**; zweites Ja prallt ab | Timer friert |
| `feld` | gold „Weiter“ | Entscheidung, falls Karte eine verlangt | Ereigniskarte | wie `runde` | Timer friert |
| `duell-wahl` | grau „Zufälliges Ziel“ | Ziel-Liste (ohne Paktpartner, ohne sich), bei Finale „um Krone?“ | Landender + „wählt …“ | erste gültige Wahl zählt (`transaction`) | Timer friert |
| `duell` | gold „Auflösen“, grau „Frage tauschen“ | nur die zwei: Antwort-Knöpfe; andere: zuschauen | Frage, zwei Figuren, Lösung erst nach Auflösen | Antwortzeit = Serverzeit des Eintrags; „Auflösen“ einmal | Reaktionsfrage wird nach Pause **neu gestellt** (Fairness) |
| `abstimmung` | gold „Auszählen“ (vorzeitig) | Namen-Liste ohne sich, Enthalten | Karte, Zähler „5/8 abgestimmt“ | eine Stimme je Spieler, überschreibbar bis Auszählen | Timer friert |
| `abstimmung-ergebnis` | gold „Weiter“ | Ergebnis, ob man getroffen ist | Balken je Name, nur Anzahl | wie `runde` | — |
| `spiel-erklaerung` | gold „Start“ | Spielname, kurze Regel | Erklärkarte des Minispiels | „Start“ einmal | steht ohnehin |
| `spiel` | gold „Beenden“ (vorzeitig), grau „Abbrechen (keine Münzen)“ | vom Minispiel-Modul | vom Minispiel-Modul | Modul meldet Ergebnis **einmal** (`kjSpielFertig(platzierung)`), zweiter Aufruf prallt ab | Modul muss `pause()`/`resume()` können (Schnittstelle 8) |
| `spiel-ergebnis` | gold „Weiter“ | Platz, Münzen | Platzierung, Münzen fliegen | wie `runde` | — |
| `rundenende` | gold „Nächste Runde“ / „Zum Hofrat“ / „Zum Finale“ | Stand, Platz | Rangliste, Pakt-Countdown | wie `runde` | — |
| `wahrheit` | gold „Aufdecken“ (erst wenn beide gewählt oder Timer) | nur die zwei: Treu / Dolch; andere: „Stunde der Wahrheit“ | zwei verdeckte Karten, Aufdecken gleichzeitig | Wahl nicht änderbar nach Abgabe | Timer friert |
| `hofrat` | gold „Auszählen“, danach „Weiter“ | 3 Erlass-Karten | 3 Erlasse, Zähler, dann Sieger-Erlass | eine Stimme je Spieler | **ist die Pause**; kein Timer |
| `finale` | gold „Finale starten“ | „FINALE“ | Ansage, Stand | wie `runde` | — |
| `bonus` | gold „Nächste Bonuskrone“ | eigene Bonuskronen | Kategorie, Trommel, Gewinner | Index wird vor der Animation erhöht | — |
| `stechen` | gold „Auflösen“ | nur Gleichstehende: Schätzung | Schätzfrage, Zahlen | wie `duell` | wie `duell` |
| `sieger` | gold „Nächster Platz“ | eigener Platz | Podest | wie `bonus` | — |
| `done` | `tournamentEndButtonHtml(pfx)`, „Zum Menü“ | Endstand | Endrangliste | — | — |

Immer vorhanden (außer `intro`/`done`): grau **„⏸ Pause“**, orange
**„↩ Undo“** (nur zwischen Phasen, nicht mitten im Minispiel), rot
**„Spiel beenden“** mit Rückfrage.

### 7.4 Pause

Ein Knopf, jede Phase, vom GM-Panel **und** vom Handy-Gamepad.

- **Host:** `kjPause()` setzt `paused = true`, rechnet `pauseRest =
  deadline − Date.now()`, stoppt alle Timer. `kjWeiter()` setzt `deadline =
  Date.now() + pauseRest`. Nie die alte Deadline weiterverwenden (BAUPLAN 3.8).
- **Beamer:** Pausenkarte über dem Brett: „PAUSE“, Runde x/N, Rangliste mit
  Kronen und Münzen, laufende Pakte, gültiger Erlass. CSS-Animationen des
  Bretts mit `animation-play-state: paused` (Klasse am Screen).
- **Handy:** Overlay „Pause“, eigener Stand; alle Eingaben gesperrt;
  bereits Abgegebenes bleibt gültig.
- **Laufende Figur:** Pause greift am nächsten Halt (7.3 `zug`).
- **Reaktionsspiele** (wer zuerst …): die laufende Frage wird nach der Pause
  **neu gestellt**, nicht fortgesetzt — sonst gewinnt, wer während der Pause
  schon die Antwort weiß.
- **Speichern:** `kjSave()` bei jedem Phasenwechsel und bei Pause in den
  `localStorage`. Lädt der Host neu, bietet der Setup-Screen „Spiel
  fortsetzen (Runde 7, Phase rat)“ an; die Kanäle bekommen dabei eine neue
  `nextRoundId`, nie eine alte (BAUPLAN 3.6).
- **Handy weg:** Spieler gilt als *abwesend* (Lobby-Status). Automatisch:
  würfelt, setzt nichts ein, enthält sich, Kronen-Angebot = Nein, Minispiel =
  geteilter letzter Platz, Stunde der Wahrheit = Treu. Host kann ihn mit
  „Spieler überspringen“ sofort weiterschalten. Kommt das Handy zurück,
  spielt er ab der nächsten Eingabe normal weiter.

---

## 8 · Schnittstellen zu den anderen Bereichen

Vorschläge — die Architektur entscheidet endgültig.

**Handy-Kanäle** (Vorbild `makeRoundChannel`, `js/core.js:174`):
- Host schreibt `buzzer/kj/view` = `{ phase, kanalRunde, paused, deadline,
  ziele:[keys], daten }` — eine Quelle, das Handy zeigt nur, was dort steht.
- Handys schreiben `buzzer/kj/eingaben/{playerKey}` = `{ runde: kanalRunde,
  typ, wert }`. Host verwirft alles mit falscher `runde`. Wettläufe
  (Wurf, Duell-Ziel) per `transaction`.
- Gezielt auf diese Knoten hören, nie auf `/buzzer` (PIN-Hashes).

**Minispiel-Modul** — jedes Minispiel ist ein Objekt:
```js
{ id, name, regel /* 1 Satz */, dauer /* s */, art: 'reaktion'|'eingabe'|'raten',
  start(spieler, api), pause(), resume(), abbrechen(),
  /* ruft genau einmal: */ api.fertig(platzierung /* [[key,key],[key],…] Gleichplatzierte gruppiert */) }
```
`art:'reaktion'` → nach Pause neu stellen (7.4).

**Duell / Stechen** brauchen vom Fragen-Bereich: Schnellfrage mit 2–4
Antworten und Schätzfrage mit Zahlenlösung.

**Ereignis-/Item-Bereich** liefert: Ereignis der Runde, Ereigniskarten,
Abstimmungskarten, Erlasse (Hofrat), Geheimaufträge, Gegenstände. Jede Karte
ist eine reine Funktion `wirkung(kjState, beteiligte) → Änderungen`, damit
Undo und Speichern funktionieren und die Ökonomie-Simulation sie ohne DOM
durchrechnen kann.

**Konstanten** in einem Objekt `KJ_REGELN` (Startmünzen 10, Kronenpreis 10,
Duelleinsatz 5, Münz-/Pechfeld ±3, Startbonus 5, Minispiel-Münzen
[8,5,3,2,1,0,0,0], Paktdauer 3, Hofgeld 3, Wahrheit-Matrix, Bonuskronen 3,
Timer je Phase). Ökonomie-Simulation schreibt nur dort.

**Spielerfarben:** 8 feste Farben, Index = Reihenfolge der Teilnehmer-
Auswahl; Paktbänder brauchen eine **zweite** Palette, die sich von den
Spielerfarben unterscheidet (Gestaltung).

---

## 9 · Offen

- Rundendauern in 3. sind geschätzt, nicht gemessen — QA mit Stoppuhr.
- Zahlen (Preise, Münzen, Wahrheit-Matrix) unkalibriert — Ökonomie-Simulation.
- Ob 3 Spieler mit Pakten/Dolch Spaß machen, ist ungeklärt; Vorschlag: bei
  ≤ 4 Spielern Pakte standardmäßig aus.
- Name: Entscheidung bei David.

## 10 · Empfehlung für den Einbau

1. `kjState`, `KJ_REGELN` und den Automaten (7.2) zuerst als reine Logik ohne
   DOM bauen — dann kann die Ökonomie-Simulation ihn direkt treiben.
2. Pause und Speichern von Anfang an mitbauen, nicht nachrüsten: jede Phase
   mit Timer braucht `deadline`/`pauseRest`.
3. Erst eine spielbare Runde (rat → wurf → zug ohne Sonderfelder → ein
   Minispiel → rundenende), dann Felder, dann Pakte/Hofrat, dann Finale.
4. `ablauf.js` (tools/shots) um eine Kronenjagd-Runde mit 6 Handys erweitern.
