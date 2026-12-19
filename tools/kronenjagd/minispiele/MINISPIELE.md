# KRONENJAGD — Minispiele über die Handys

Bereich: Minispiele für alle Spieler (Agent „Minispiele"), Stand 2026-12-19.
Grundlage gelesen: `tools/kronenjagd/BRIEF.md`, `CLAUDE.md`, `BAUPLAN.md`
(1, 3.6, 4.8), `js/core.js` (`makeRoundChannel`), `js/ddf.js` (Abstimmung),
`js/pih.js` (Gebote über `buzzer/estimate`), `js/tp.js` (Dreh per
transaction), `buzzer/index.html` (Listener, `parseEstimate`, `ServerValue.TIMESTAMP`),
`database.rules.json` (offen: `.read`/`.write` true).

Alles hier ist Entwurf. Münzbeträge für die Plätze legt die Ökonomie fest;
hier steht nur, **wie** ein Minispiel eine Rangfolge erzeugt.

---

## 0 · Gemeinsamer Unterbau (gilt für alle Minispiele)

### 0.1 Ein Kanal für alle Minispiele, nicht 18

Jedes Minispiel einen eigenen Zweig zu geben (wie `ddfvote`, `tpspin`,
`estimate`) hieße 18 Listener im Handy und 18 Bildschirme. Stattdessen:

```
buzzer/kj/state        ← schreibt nur der Host, alle Handys hören zu
  active    bool
  round     number      nextRoundId(prev) — BAUPLAN 3.6
  game      'nebel' | 'herde' | …            welches Minispiel
  step      number      Unterschritt (Frage 3 von 5, Durchgang 2 von 3)
  input     'choice' | 'number' | 'text' | 'tap' | 'stop' | 'draw' | 'none'
  prompt    string      Frage/Aufgabe (darf fehlen, solange locked)
  options   [{key,label,color?,avatar?}]   bei choice
  who       [accKey]    wer tippen darf (fehlt = alle Mitspieler)
  roles     {accKey: 'duo'|'rest'|'a'|'b'|'impostor'|…}  optional
  secret    {accKey: string}               Pro-Spieler-Info (siehe 0.3!)
  endsAt    number      Serverzeit, wann die Eingabe zugeht
  goAt      number      Serverzeit für Reaktionsspiele
  paused    bool        + remainMs, solange pausiert
  locked    bool        Feld steht schon da, Frage kommt gleich (wie estimate)

buzzer/kj/in/{accKey}  ← schreibt das Handy, nur seinen eigenen Schlüssel
  r   number   round, für die die Eingabe gilt
  s   number   step
  v   any      Wert (Optionsschlüssel, Zahl, Text, Millisekunden, Zeichnung)
  t   ServerValue.TIMESTAMP
```

- Host: `const kjIn = makeRoundChannel('buzzer/kj', 'in', onInputs)`,
  Zustand über `kjIn.open().child('state').set(…)`.
- **Der Host verwirft jede Eingabe mit `r !== round` oder `s !== step`.** Damit
  braucht es zwischen zwei Fragen kein Löschen, und ein Handy mit altem Stand
  schreibt ins Leere (dieselbe Idee wie die Rundennummer in 3.6).
- Rundenwechsel: `in` mit `null` leeren, nie mit `{}` (BAUPLAN 3.6, leeres
  Objekt löscht nicht).
- Handy hört **gezielt** auf `buzzer/kj/state` und auf `buzzer/kj/in/{eigener
  key}` (für „schon abgegeben" nach Neuladen), nie auf `buzzer/kj` als Ganzes.

### 0.2 Sechs Eingabearten decken alle Minispiele ab

Ein einziger Handy-Bildschirm `screen-kj` mit sechs Unteransichten. Neue
Minispiele brauchen dann meist **keinen** neuen Handy-Code, nur Host-Logik.

| input | Handy zeigt | schickt `v` |
|---|---|---|
| `choice` | 2–8 große Knöpfe (Text oder Spieler mit Avatar/Farbe), ein Tipp = Abgabe | Optionsschlüssel |
| `number` | Zahlenfeld + „Abgeben", Ziffernblock (`inputmode=decimal`) | Rohtext; Host wandelt mit `parseEstimate` (aus `buzzer/index.html` übernehmen, kann „390.000") |
| `text` | Textfeld, max. 60 Zeichen, Zeichenzähler | String (Host escapt beim Anzeigen!) |
| `tap` | Fläche wartet, wird zum Signal, ein Tipp | gemessene ms (lokal, siehe 0.4) oder `-1` = Fehlstart |
| `stop` | laufende Uhr, verschwindet nach x s, Knopf „Stopp" | gestoppte ms |
| `draw` | Zeichenfläche (Canvas **auf dem Handy** ist erlaubt — nur der Beamer darf keins), 3 Farben, Rückgängig | SVG-Pfad als String, gekürzt (siehe Kritzelkunst) |

`choice` gibt es zusätzlich als **Mehrfach-Tipp** (`multi: n`, z. B.
Reihenfolge: vier Knöpfe nacheinander antippen). Abgabe = alle n getippt.

### 0.3 Geheimes bleibt nicht geheim, wenn es im `state` steht

Die Regeln sind offen, und jedes Handy liest `buzzer/kj/state` komplett. Was
in `secret` steht, kann ein Spieler mit Entwicklerwerkzeugen am Handy lesen.
Für eine Party unter Freunden reicht das, aber:

- Bei **Hochstapler** (wer kennt das Wort nicht?) wäre das Spiel kaputt, wenn
  `secret` alle Wörter offen enthält. Deshalb dort: je Spieler ein eigener
  Knoten `buzzer/kj/geheim/{accKey}`, das Handy hört nur auf seinen.
  Auslesbar bleibt es trotzdem — als bekannte Grenze benennen, nicht so tun,
  als wäre es sicher.
- Eingaben anderer (Gebote, Teilen/Plündern) liegen unter `in`; das Handy
  hört dort nur auf den eigenen Schlüssel. Auch das: Schutz gegen Versehen,
  nicht gegen Absicht.

### 0.4 Zeit: Serverzeit für Fristen, Handyzeit für Reaktion

- **Fristen** (`endsAt`) in Serverzeit. Handy rechnet über
  `.info/serverTimeOffset` auf seine Uhr um. Der Host nimmt Eingaben bis
  `endsAt + 1500 ms` Kulanz an (Funkverzögerung).
- **Reaktionsspiele** (Lichtschranke, Blindzähler, Zündschnur) **nicht** über
  Server-Zeitstempel werten: unterschiedliche Funkwege machen 50–400 ms aus,
  mehr als der Abstand zwischen Spielern. Stattdessen misst das Handy selbst
  mit `performance.now()` vom Zeigen des Signals bis zum Tipp und schickt die
  Dauer. Mogeln lässt sich das per Entwicklerwerkzeug — Partyspiel, bewusst
  in Kauf genommen. Das Signal kommt zum Zeitpunkt `goAt` (Serverzeit) auf
  allen Handys gleichzeitig; den Zufall zieht der Host.
- **Pause** (BRIEF): Host schreibt `paused: true, remainMs`, Handys frieren
  Uhr und Knöpfe ein. Weiter: neues `endsAt = jetzt + remainMs`. Reaktions-
  durchgänge, die mitten im Signal pausiert wurden, werden wiederholt.

### 0.5 Spieler ohne Handy

Wie DDF (`ddfGuestVoters`): für jeden Mitspieler ohne Account zeigt das
GM-Panel dieselbe Eingabe (Knöpfe/Feld), der Host trägt ein. Reaktions- und
Zeichenspiele gehen ohne Handy nicht — dort bekommt der Gast den Median-Platz
und das GM-Panel sagt das.

### 0.6 Wertung → Platzierung

Jedes Minispiel liefert eine **Punktzahl je Spieler**, eine gemeinsame
Funktion macht daraus Plätze mit Wettkampf-Rangfolge (gleiche Punkte =
gleicher Platz, danach wird übersprungen: 1, 1, 3). Wer nichts abgegeben hat,
landet hinter allen, die abgegeben haben — auch hinter einer schlechten
Abgabe. Auf dem Beamer nie „0 ✓" feiern (BAUPLAN 4.5).

Ausnahmen, die **direkt** Münzen/Gegenstände verteilen statt Plätze:
Kronenauktion, Tresor, Rettungsboot, Zündschnur. Dort steht beides dabei.

### 0.7 Beamer

Alles als gespiegeltes Markup mit CSS-Animation (BAUPLAN 4.8). Gemeinsamer
Aufbau jedes Minispiels auf der Leinwand:

1. **Titelkarte** (Name, eine Zeile Regel, Symbol) — 4 s.
2. **Eingabephase**: Aufgabe groß, darunter die Spielerleiste (8 Farbmarken);
   eine Marke füllt sich, sobald der Spieler abgegeben hat — nie *was*.
   Restzeit als CSS-Balken (`--dur` im `style`-Attribut, keine JS-Taktung).
3. **Auflösung**: nacheinander aufdecken (`--i` für die Verzögerung je Zeile).
4. **Platzierung**: Treppchen/Liste mit Münzen, dann zurück zum Brett.

Spielerfarben aus der festen 8er-Palette (macht der Design-Agent); hier nur
die Vorgabe, dass jede Beamer-Anzeige eines Spielers Farbe **und** Avatar
**und** Name trägt (Farbe allein reicht im Halbdunkel und für Farbschwache nicht).

---

## Legende

- **Dauer**: reine Spielzeit inkl. Auflösung, ohne Titelkarte.
- **Machbarkeit** auf dem bestehenden Stack: **3** = mit vorhandenen Mustern
  direkt baubar (Abstimmung/Gebote/Schätzen), **2** = braucht eine neue
  Handy-Eingabeart oder Zeitlogik, **1** = aufwendig oder riskant.
- **Fragen**: Bedarf für eine Show mit 12 Runden, falls das Spiel zweimal drankommt.

| # | Name | Art | Spieler | Eingabe | Machb. | Erste Fassung |
|---|---|---|---|---|---|---|
| 1 | Zahlennebel | Schätzen | alle | number | 3 | **ja** |
| 2 | Herdentrieb | Mehrheit raten | alle | choice | 3 | **ja** |
| 3 | Blitzrunde | Wissen, Tempo | alle | choice | 3 | **ja** |
| 4 | Einzelgänger | geheimes Bieten (Zahl) | alle | choice/number | 3 | **ja** |
| 5 | Tresor | Verrat/Kooperation | Paare | choice | 3 | **ja** |
| 6 | Spiegelbild | Mehrheit über Mitspieler | alle | choice ×2 | 3 | **ja** |
| 7 | Lichtschranke | Reaktion | alle | tap | 2 | **ja** |
| 8 | Zündschnur | Risiko/Nerven | alle | tap | 2 | **ja** |
| 9 | Kronenauktion | geheimes Bieten (Münzen) | alle | number | 3 | später |
| 10 | Rettungsboot | Kooperation/Verrat (Gruppe) | alle | choice | 3 | später |
| 11 | Hochstapler | Bluff, sozial | alle | choice | 2 | später |
| 12 | Fälscherwerkstatt | Bluff, kreativ | alle | text + choice | 2 | später |
| 13 | Schlagzeile | Tippen-kreativ + Publikum | alle | text + choice | 3 | später |
| 14 | Kritzelkunst | Zeichnen + Publikum | alle | draw + choice | 2 | später |
| 15 | Schnellziehen | 1:1-Duell (+ Wetten) | 2 + Rest | choice | 3 | später |
| 16 | Pokerface | 1:1-Duell, Bieten | 2 + Rest | number/choice | 3 | später |
| 17 | Gleichklang | 2 gegen Rest | 2 + Rest | choice | 3 | später |
| 18 | Blindzähler | Zeitgefühl | alle | stop | 2 | später |
| 19 | Rangordnung | Wissen, sortieren | alle | choice multi | 2 | später |

---

## 1 · Zahlennebel (Schätzen)

**Regeln:** Eine Schätzfrage mit Zahlenantwort („Wie viele Stufen hat der
Kölner Dom bis zur Aussichtsplattform?"), jeder tippt geheim eine Zahl. Wer am
nächsten liegt, gewinnt; wer **exakt** trifft, bekommt einen Platz-Bonus.

- **Handy:** `number`. Frage steht oben, Zahlenfeld, „Abgeben". Danach
  „Schätzung abgegeben ✔ — 41 s".
- **Beamer:** Frage groß; Auflösung als waagrechter Zahlenstrahl, Marken der
  Spieler fallen nacheinander auf ihre Position (CSS `left: calc(var(--p)*1%)`),
  zuletzt fällt die rote Lösungsmarke. Abstand je Spieler darunter.
- **Host:** Frage starten, Lösung steht im GM-Panel immer sichtbar
  (BAUPLAN 1.4); bei Unklarheiten („5 Mio" → 5) die gewandelte Zahl im Panel
  prüfen und korrigieren können.
- **Dauer:** 45 s Eingabe, ~1,5 min gesamt.
- **Wertung:** Punkte = relativer Abstand |Schätzung−Lösung|/Lösung, kleiner =
  besser. Exakt = eigener erster Platz vor allen anderen.
- **Daten:** Schätzfragen mit Zahl + Einheit + Quelle (für den Host). ~6 Stück.
- **Firebase:** `buzzer/kj`, `input:'number'`. Keine transaction.
- **Machbarkeit 3:** Das ist `buzzer/estimate` + PIH-Auswertung. Man könnte
  sogar direkt `buzzer/estimate` wiederverwenden; empfohlen ist trotzdem der
  gemeinsame Kanal, damit das Handy nur einen KJ-Bildschirm kennt.

## 2 · Herdentrieb (Mehrheit raten)

**Regeln:** Eine Frage ohne richtige Antwort mit 2–4 Möglichkeiten („Was ist
schlimmer: kalter Kaffee oder warmes Bier?"). Punkte bekommt, wer mit der
**Mehrheit** stimmt — wer allein dasteht, ist Letzter.

- **Handy:** `choice` mit 2–4 Textknöpfen.
- **Beamer:** Frage, danach Balken je Option wachsen auf (CSS-Höhe als
  `--h`), Avatare der Wähler stapeln sich im Balken.
- **Host:** liest vor, moderiert die Minderheit („Erklär dich!").
- **Dauer:** 3 Fragen à 20 s, ~2 min.
- **Wertung:** je Frage: größte Gruppe 2 Punkte, zweitgrößte 1, wer allein
  ist 0. Gleich große Spitzengruppen bekommen beide 2. Summe → Plätze.
- **Daten:** Entweder-oder-/Vierer-Fragen, ~9 Stück (3 je Durchgang).
- **Firebase:** `buzzer/kj`, `input:'choice'`, `step` 1–3. Keine transaction.
- **Machbarkeit 3:** Abstimmung wie DDF, nur Text statt Spieler.

## 3 · Blitzrunde (Wissen, Tempo)

**Regeln:** Fünf Multiple-Choice-Fragen hintereinander, je 10 Sekunden. Richtig
gibt Punkte, wer schneller richtig ist, bekommt mehr.

- **Handy:** `choice` mit vier farbigen Knöpfen A–D, Frage steht **auch** am
  Handy (wer hinten sitzt, liest nicht gut).
- **Beamer:** Frage + vier Antworten, Restzeitbalken; Auflösung: richtige
  Antwort leuchtet, Zahl der Richtigen; nach Frage 5 Rangliste.
- **Host:** nichts zu urteilen, nur „Weiter" (oder Automatik mit 3 s Pause).
- **Dauer:** ~1,5 min.
- **Wertung:** richtig = 100 + bis 50 Tempo-Bonus (lineare Abnahme über die
  10 s, gemessen an `t` relativ zum Server-Start der Frage — ungenau um die
  Funkzeit, deshalb nur Bonus, nie Hauptwertung).
- **Daten:** MC-Fragen mit 4 Antworten, ~10 (Fragen-Agent).
- **Firebase:** `buzzer/kj`, `step` 1–5. Keine transaction.
- **Machbarkeit 3.**

## 4 · Einzelgänger (geheimes Bieten, Zahl)

**Regeln:** Jeder wählt geheim eine Zahl von 1 bis 12. Es gewinnt die
**kleinste Zahl, die nur einer gewählt hat** — wer sich mit jemandem
überschneidet, fliegt aus der Wertung.

- **Handy:** `choice` als 3×4-Raster mit den Zahlen 1–12 (große Felder statt
  Tastatur — schneller, kein Tippfehler).
- **Beamer:** Zahlenreihe 1–12 als Kacheln; Auflösung von 1 aufwärts: Kachel
  mit mehreren Avataren zerbricht (CSS), die erste Kachel mit genau einem
  Avatar leuchtet golden.
- **Host:** Spannung beim Aufdecken — Knopf „nächste Zahl".
- **Dauer:** 30 s Eingabe, ~1,5 min. Zwei Durchgänge möglich.
- **Wertung:** Einzelstücke aufsteigend = Plätze 1, 2, 3 …; alle Doppelten
  teilen sich den Platz danach.
- **Daten:** keine.
- **Firebase:** `buzzer/kj`, `input:'choice'`. Keine transaction.
- **Machbarkeit 3.** Bei 3 Spielern Zahlenraum auf 1–6 verkleinern (sonst
  zu leicht), bei 8 auf 1–12.

## 5 · Tresor (Verrat/Kooperation, paarweise)

**Regeln:** Die Spieler werden ausgelost zu Paaren; jedes Paar steht vor einem
Tresor und jeder wählt geheim **Teilen** oder **Plündern**. Beide teilen: je
+4; einer plündert: Plünderer +7, der andere 0; beide plündern: beide −2.

- **Handy:** `choice` mit zwei Knöpfen (Schloss offen / Brecheisen), darüber
  „Dein Partner: [Avatar Name]". 30 s Bedenkzeit, **vorher** 60 s Reden
  erlaubt (Host-Ansage, auf dem Beamer Uhr „Verhandeln").
- **Beamer:** Paare nebeneinander, je zwei geschlossene Türen; Auflösung Paar
  für Paar, Türen klappen auf (CSS 3D-`rotateY`, bei reduced motion
  Überblendung).
- **Host:** Paare auslosen (oder Brettfeld bestimmt), Verhandlung anmoderieren,
  Paar für Paar aufdecken.
- **Dauer:** ~3 min.
- **Wertung:** direkt in Münzen (Werte = Vorschlag für die Ökonomie).
  Platzierung, falls gebraucht, nach Gewinn. Ungerade Spielerzahl: der
  Übrige spielt gegen die „Bank", die zufällig 70 % teilt — der Spieler weiß
  das.
- **Daten:** keine.
- **Firebase:** `buzzer/kj`, `roles: {key: partnerKey}`, `input:'choice'`.
  Keine transaction.
- **Machbarkeit 3.**

## 6 · Spiegelbild (Mehrheit über Mitspieler)

**Regeln:** „Wer von uns würde am ehesten …?" — alle stimmen für einen
Mitspieler. Zusätzlich schätzt jeder, **wie viele Stimmen er selbst bekommt**;
Punkte gibt es für richtige Selbsteinschätzung, nicht fürs Gewähltwerden.

- **Handy:** Schritt 1 `choice` mit Spielerknöpfen (Avatar+Name, sich selbst
  nicht wählbar); Schritt 2 `choice` mit 0 … (N−1).
- **Beamer:** Aussage groß; Auflösung: Spieler werden der Reihe nach mit
  ihrer Stimmenzahl gezeigt, daneben ihr eigener Tipp — Treffer leuchtet.
  **Nie zeigen, wer wen gewählt hat** (wie DDF).
- **Host:** liest vor, moderiert den Meistgewählten.
- **Dauer:** 2 Aussagen, ~2,5 min.
- **Wertung:** exakt = 3, um 1 daneben = 1, sonst 0. Summe → Plätze.
- **Daten:** „Wer würde am ehesten"-Aussagen, harmlos-lustig, ~6. Vorsicht
  vor verletzenden Aussagen — die Liste kuratiert der Host vorab.
- **Firebase:** `buzzer/kj`, `step` 1 = Stimme, 2 = Selbsteinschätzung (oder
  beides in einem `v: {pick, self}` — dann nur ein Schritt). Keine transaction.
- **Machbarkeit 3.**

## 7 · Lichtschranke (Reaktion)

**Regeln:** Das Handy ist dunkel und wird nach einer zufälligen Wartezeit
grell; wer zuerst tippt, gewinnt. Wer vor dem Signal tippt, hat einen
Fehlstart und ist für diesen Durchgang Letzter.

- **Handy:** `tap`. Ganze Fläche ist der Knopf. Zustände: „Warten …" (dunkel,
  leicht pulsierend), Signal (volle Spielerfarbe + Vibration, wenn verfügbar),
  danach „213 ms".
- **Beamer:** acht Startbahnen; Auflösung: Zeiten fallen ein, schnellste
  zuerst; Fehlstarts mit rotem Blitz.
- **Host:** Durchgänge starten.
- **Dauer:** 3 Durchgänge, ~1,5 min.
- **Wertung:** Median der drei Zeiten (ein Ausrutscher zählt nicht); Fehlstart
  zählt als 2000 ms.
- **Daten:** keine.
- **Firebase:** `buzzer/kj`, `input:'tap'`, `goAt` = Serverzeit + 2–6 s zufällig.
  Das Handy zeigt das Signal bei `goAt` (umgerechnet mit
  `.info/serverTimeOffset`) und **misst lokal** (0.4). Keine transaction.
- **Machbarkeit 2:** neue Eingabeart, Zeitumrechnung. Prüfen: iOS-Safari
  liefert Tipps mit ~0–30 ms Versatz; ein Gerät im Stromsparmodus kann das
  Signal mit Verzögerung zeichnen. Für die Wertung egal genug, im Test messen.

## 8 · Zündschnur (Risiko, Nerven)

**Regeln:** Ein Topf wächst jede Sekunde um eine Münze, alle sind „drin".
Jeder kann jederzeit **Aussteigen** drücken und bekommt den aktuellen Stand —
irgendwann explodiert die Bombe, und wer noch drin ist, bekommt nichts.

- **Handy:** `tap` mit großem Knopf „Aussteigen — 7 Münzen" (Zahl zählt mit).
  Nach dem Tipp „Ausgestiegen bei 7".
- **Beamer:** Bombe mit brennender Lunte (CSS-Animation), Topfzähler, Avatare
  der noch Drinnen um die Bombe; wer aussteigt, springt mit seiner Zahl weg.
  Explosion als CSS-Blitz + Wackeln (reduced motion: nur Blitz).
- **Host:** startet; der Explosionszeitpunkt ist geheim und vom Host
  gezogen (z. B. 6–20 s, nicht gleichverteilt, damit späte Explosionen selten
  sind). Steht im GM-Panel, **nicht** im `state`.
- **Dauer:** ~1 min. Kurz und laut — gut als Abwechslung zwischen Denkspielen.
- **Wertung:** direkt Münzen = Stand beim Aussteigen. Plätze nach Münzen;
  Explodierte teilen den letzten Platz.
- **Daten:** keine.
- **Firebase:** `buzzer/kj`, `input:'tap'`, `goAt` = Start. Handy schickt ms
  seit Start (lokal gemessen, 0.4), der Host rechnet in Münzen um. Der
  Explosionszeitpunkt verlässt den Host nie — so kann ihn kein Handy lesen.
  Die Explosion wird durch `step: 2` (Ende) ausgelöst; Eingaben mit ms ≥
  Explosionszeit zählen als explodiert, egal wann sie ankommen.
- **Machbarkeit 2.**

## 9 · Kronenauktion (geheimes Bieten, Münzen)

**Regeln:** Ein Preis wird versteigert (Gegenstand aus dem Laden oder ein
Kronen-Rabatt), jeder bietet geheim Münzen aus seinem Vorrat. Der Höchstbieter
gewinnt, zahlt aber nur das **zweithöchste** Gebot.

- **Handy:** `number`, darunter „Du hast 14 Münzen"; Gebote über dem Vorrat
  lehnt das Handy ab.
- **Beamer:** Preis groß (Gegenstandskarte); Auflösung: Gebote von unten nach
  oben aufdecken, das höchste zuletzt.
- **Host:** Preis wählen; Gleichstand → Münzwurf auf dem Beamer.
- **Dauer:** ~1,5 min.
- **Wertung:** keine Platzierung; Gewinner bekommt den Preis, zahlt zweites
  Gebot. Variante „alle zahlen" (jeder verliert sein Gebot) für die
  Finalrunden — härter.
- **Daten:** Gegenstandsliste vom Items-Agent.
- **Firebase:** `buzzer/kj`, `input:'number'`, `options` leer, Vorrat je
  Spieler in `secret` (harmlos, Münzstände sieht ohnehin jeder am Beamer).
- **Machbarkeit 3.**

## 10 · Rettungsboot (Gruppen-Kooperation mit Trittbrett)

**Regeln:** Alle werfen geheim 0–4 Münzen in einen gemeinsamen Topf. Erreicht
der Topf die Zielmarke (Spielerzahl × 2), wird er verdoppelt und **gleichmäßig
an alle** verteilt — auch an die, die nichts gegeben haben; sonst ist er weg.

- **Handy:** `choice` mit fünf Knöpfen 0 1 2 3 4.
- **Beamer:** Boot mit Wasserlinie (Zielmarke); Münzen fallen anonym hinein,
  Boot steigt oder sinkt. Danach — optional, Host entscheidet — „Wer hat
  nichts gegeben?" aufdecken für das Chaos.
- **Host:** Zielmarke ansagen, Diskussion zulassen (30 s), aufdecken.
- **Dauer:** ~2 min.
- **Wertung:** direkt Münzen (Ertrag − Einsatz). Platzierung nach Ertrag.
- **Daten:** keine.
- **Firebase:** `buzzer/kj`, `input:'choice'`. Keine transaction.
- **Machbarkeit 3.** Spieler mit weniger als 4 Münzen: Knöpfe über dem Vorrat
  deaktiviert.

## 11 · Hochstapler (Bluff, sozial)

**Regeln:** Alle bekommen am Handy dasselbe Wort („Leuchtturm"), nur einer
bekommt stattdessen die Kategorie („Gebäude"). Reihum sagt jeder ein
passendes Wort laut, dann stimmen alle am Handy ab, wer der Hochstapler ist.

- **Handy:** Phase 1: großes Geheimwort, Knopf „Verdecken" (Spieler hält das
  Handy nicht offen). Phase 2: `choice` mit Mitspielern.
- **Beamer:** Phase 1: Reihenfolge der Sprecher als Avatarkette, aktiver
  Sprecher hervorgehoben (Host klickt weiter). Phase 2: Abgabestand.
  Auflösung: Stimmen je Spieler, dann Enthüllung + Wort.
- **Host:** Reihenfolge weiterklicken, nach der Abstimmung darf der enttarnte
  Hochstapler das Wort raten (Host urteilt mündlich, Knopf richtig/falsch).
- **Dauer:** ~3,5 min (2 Wortrunden reihum).
- **Wertung:** Hochstapler unentdeckt oder Wort erraten → Hochstapler Platz 1,
  alle anderen teilen Platz 2. Entdeckt und Wort falsch → alle, die richtig
  gestimmt haben, Platz 1, Hochstapler Letzter.
- **Daten:** Wort + Kategorie-Paare, ~6.
- **Firebase:** `buzzer/kj` + **`buzzer/kj/geheim/{accKey}`** (0.3) für das
  Wort, Handy hört nur auf den eigenen Knoten. Abstimmung `input:'choice'`.
- **Machbarkeit 2:** zusätzlicher Pro-Spieler-Knoten, Geheimhaltung nur gegen
  Versehen. Erst ab 4 Spielern sinnvoll.

## 12 · Fälscherwerkstatt (Bluff, kreativ)

**Regeln:** Eine Frage mit wenig bekannter, echter Antwort („Wofür wurde
Klebeband ursprünglich erfunden?"); jeder tippt eine **erfundene**, glaubhafte
Antwort. Dann sehen alle die echte zwischen den Fälschungen und tippen, welche
echt ist — Punkte für Treffen **und** fürs Täuschen.

- **Handy:** Schritt 1 `text` (max. 60 Zeichen). Schritt 2 `choice` mit allen
  Antworten außer der eigenen.
- **Beamer:** Schritt 1 Frage + Abgabestand; Schritt 2 nummerierte Antworten
  (gemischt); Auflösung je Fälschung: wer darauf hereinfiel, dann Autor, zum
  Schluss die echte.
- **Host:** Kontrollblick auf die Fälschungen vor der Anzeige (Knopf
  „ausblenden" für Unpassendes); tippt jemand die echte Antwort, ersetzt der
  Host sie oder der Spieler bekommt den Treffer direkt.
- **Dauer:** ~3 min.
- **Wertung:** echte gefunden 2, je getäuschter Mitspieler 1.
- **Daten:** obskure Fragen mit echter Antwort, ~4.
- **Firebase:** `buzzer/kj`, `step` 1 = text, 2 = choice (Optionen erst nach
  Schritt 1 in `options`). Keine transaction.
- **Machbarkeit 2:** zwei Schritte, Gleichheitsprüfung „echte Antwort
  getippt" bleibt Host-Urteil. Mechanik ist als Partyspiel-Genre bekannt;
  eigener Name, eigene Fragen.

## 13 · Schlagzeile (Tippen-kreativ, Publikumsabstimmung)

**Regeln:** Der Beamer zeigt eine absurde Situation („Ein Hamster sitzt im
Cockpit eines Linienflugs") — jeder tippt die passende Zeitungsschlagzeile.
Alle stimmen anonym für die beste (nicht die eigene).

- **Handy:** Schritt 1 `text`; Schritt 2 `choice` mit allen fremden
  Schlagzeilen (eigene ausgeblendet).
- **Beamer:** Situation als großer Text (oder Bild); Schritt 2 Schlagzeilen im
  Zeitungslayout; Auflösung Stimmen je Schlagzeile, dann Autor.
- **Host:** Freigabe der Texte (ausblenden), Gewinner vorlesen.
- **Zuschauer:** Wer im Raum ist, aber nicht spielt, kann mit Gast-Account
  (`who` ohne ihn, aber in einer Abstimmungsliste) mitstimmen —
  „Publikumsstimme" zählt doppelt. Optional.
- **Dauer:** ~2,5 min.
- **Wertung:** Stimmenzahl → Plätze.
- **Daten:** Situationen, ~6 (Text reicht; Bilder als Dateiname im Repo,
  nie in Firebase — BAUPLAN 3.6 „nur Verweise").
- **Firebase:** wie 12.
- **Machbarkeit 3.**

## 14 · Kritzelkunst (Zeichnen, Publikumsabstimmung)

**Regeln:** Jeder bekommt am Handy einen eigenen Begriff aus derselben
Kategorie („Tiere im Urlaub") und zeichnet ihn in 45 Sekunden. Alle Bilder
erscheinen anonym am Beamer, jeder stimmt für sein Lieblingsbild und rät
optional, was es zeigt.

- **Handy:** Schritt 1 `draw` (Zeichenfläche quadratisch, 3 Farben + Radierer,
  „Rückgängig"); Schritt 2 `choice` mit Bildnummern.
- **Beamer:** Galerie 2×4 als **SVG** (Markup, wird gespiegelt — kein Canvas
  auf der Leinwand, BAUPLAN 4.8). Striche zeichnen sich mit
  `stroke-dasharray`-CSS-Animation nach.
- **Host:** Galerie freigeben (Bild ausblenden können), Gewinner vorstellen.
- **Dauer:** ~3 min.
- **Wertung:** Stimmen → Plätze; leeres Bild = letzter Platz.
- **Daten:** Begriffe in Kategorien, ~8 je Kategorie.
- **Firebase:** `buzzer/kj`, `input:'draw'`, `v` = Pfadstring
  `"M12 40L14 42…|M…"` in einem 100×100-Raster, ganze Zahlen, **Obergrenze
  ~4 KB je Bild** (Handy vereinfacht Striche, Punkte im Abstand < 1,5 werden
  ausgelassen). 8 Bilder ≈ 32 KB — vertretbar; mehr nicht.
  Host muss den Pfad gegen `^[ML0-9 |]*$` prüfen, bevor er ins Markup geht
  (offene Regeln, BAUPLAN 3.2).
- **Machbarkeit 2:** neue Eingabeart mit Touch-Handling (iOS-Scrollen
  unterbinden: `touch-action: none`), Pfadvereinfachung, SVG-Darstellung.

## 15 · Schnellziehen (1:1-Duell, Rest wettet)

**Regeln:** Zwei Spieler (vom Duellfeld oder ausgelost) bekommen dieselbe
Multiple-Choice-Frage; wer zuerst **richtig** tippt, gewinnt die Runde, drei
Runden. Alle anderen setzen vorher am Handy auf den Sieger.

- **Handy Duellanten:** `choice` A–D, Frage steht am Handy. Falsch getippt =
  für diese Frage gesperrt.
- **Handy Rest:** Schritt 0 `choice` mit den zwei Duellanten („Wer gewinnt?"),
  danach Live-Anzeige des Stands — so steht kein Handy still.
- **Beamer:** zwei Hälften in den Spielerfarben, Frage mittig, Treffer
  blinkt auf der Seite des Schnelleren; Rundenpunkte als Kerben.
- **Host:** Duellanten bestimmen (wenn nicht vom Brett), starten.
- **Dauer:** ~2 min.
- **Wertung:** Sieger Platz 1, Verlierer letzter; richtige Wetter teilen
  Platz 2, falsche Wetter den Platz davor.
- **Daten:** MC-Fragen, ~6 je Duell.
- **Firebase:** `buzzer/kj`, `roles: {a, b, rest}`. „Wer zuerst richtig"
  entscheidet der **Host** nach Eingangsreihenfolge der Server-Zeitstempel —
  keine transaction nötig, weil falsche Antworten das Rennen nicht beenden.
  (Bei nur einem Tipp je Spieler könnte man `buzzer/kj/first` per
  transaction belegen wie `tpspin/by`; hier nicht nötig.) Ungenauigkeit der
  Funkzeit (0.4) ist bei Wissensfragen tragbar, bei Gleichstand < 150 ms
  zählt die Runde für beide.
- **Machbarkeit 3.**

## 16 · Pokerface (1:1-Duell, Bieten)

**Regeln:** Beide Duellanten haben 10 unsichtbare Chips und spielen drei
Runden; jede Runde setzen beide geheim Chips, der höhere Einsatz gewinnt die
Runde, gesetzte Chips sind weg. Wer zwei Runden gewinnt, gewinnt das Duell.

- **Handy Duellanten:** `choice` mit 0 … Restchips (Raster), Anzeige „Noch 6
  Chips".
- **Handy Rest:** vor jeder Runde `choice` „Wer gewinnt diese Runde?".
- **Beamer:** zwei Spieler, zwischen ihnen verdeckte Chipstapel, die
  gleichzeitig umklappen; Restchips **nicht** zeigen (sonst ist es
  ausrechenbar) — nur die gewonnenen Runden.
- **Host:** anmoderieren, Bluff-Sprüche provozieren.
- **Dauer:** ~2 min.
- **Wertung:** wie 15; Wetter je richtiger Runde einen Punkt.
- **Daten:** keine.
- **Firebase:** `buzzer/kj`, `roles`, `step` = Runde. Keine transaction.
- **Machbarkeit 3.**

## 17 · Gleichklang (2 gegen den Rest)

**Regeln:** Ein Duo (z. B. die zwei Führenden) muss ohne Absprache dasselbe
antworten: „Ein Haustier?" – Hund/Katze/Fisch/Vogel. Gleichzeitig tippt der
Rest, was das Duo wählt; das Duo punktet, wenn es übereinstimmt **und** der
Rest danebenliegt.

- **Handy:** alle `choice` mit denselben vier Optionen; die Überschrift
  unterscheidet sich je Rolle („Stimm mit deinem Partner überein" / „Was
  wählt das Duo?").
- **Beamer:** Duo links, Rest rechts als Avatarwolke; Auflösung: zwei Duo-
  Karten drehen um, dann die Rest-Tipps.
- **Host:** Duo bestimmen (Ausgleichsmechanik: das Duo sind die beiden
  Führenden — der Rest kann sie gemeinsam ausbremsen).
- **Dauer:** 5 Fragen, ~2 min.
- **Wertung:** je Frage: Duo gleich und Mehrheit des Rests falsch → Duo +1;
  sonst jeder Rest-Spieler mit richtigem Tipp +1. Duo-Spieler bekommen beide
  die Duo-Punkte; Plätze aus allen Punkten.
- **Daten:** Vier-Optionen-Fragen mit naheliegender und abwegiger Wahl, ~10.
- **Firebase:** `buzzer/kj`, `roles: {key:'duo'|'rest'}`. Keine transaction.
- **Machbarkeit 3.**

## 18 · Blindzähler (Zeitgefühl)

**Regeln:** Auf dem Handy läuft eine Stoppuhr, die nach drei Sekunden
verschwindet; ziel ist, bei genau **10,00 Sekunden** zu stoppen. Wer am
nächsten dran ist, gewinnt.

- **Handy:** `stop`. Uhr läuft sichtbar 0–3 s, dann „???", Knopf „Stopp".
- **Beamer:** Zielwert groß; Auflösung als Zeitstrahl um die 10,00 mit den
  Marken der Spieler.
- **Host:** nur starten. Zielwert variierbar (7,5 s / 13 s).
- **Dauer:** ~1 min.
- **Wertung:** Abstand zum Ziel → Plätze; nicht gestoppt bis 20 s = Letzter.
- **Daten:** keine.
- **Firebase:** `buzzer/kj`, `input:'stop'`, `goAt`. Lokal gemessen (0.4).
- **Machbarkeit 2.** Gute Lückenfüller-Wahl, wenn Fragen ausgehen.

## 19 · Rangordnung (Wissen, sortieren)

**Regeln:** Vier Dinge erscheinen („Eiffelturm, Kölner Dom, Big Ben, Burj
Khalifa") und jeder tippt sie in die richtige Reihenfolge (z. B. nach Höhe).
Punkte je richtig platziertem Ding, schnellere Abgabe entscheidet Gleichstände.

- **Handy:** `choice` mit `multi: 4` — vier Knöpfe nacheinander antippen,
  getippte bekommen die Nummer 1–4, „Zurücksetzen".
- **Beamer:** vier Karten, Auflösung: Karten ordnen sich auf einer Skala mit
  Wert, darunter je Spieler 0–4 Treffer.
- **Host:** nur „Weiter".
- **Dauer:** 2 Durchgänge, ~2 min.
- **Wertung:** Treffer je Position; Gleichstand nach Abgabezeit.
- **Daten:** Vierersätze mit Wert und Einheit, ~4.
- **Firebase:** `buzzer/kj`, `v` = Array der Optionsschlüssel.
- **Machbarkeit 2:** Mehrfach-Tipp ist eine kleine Erweiterung von `choice`.

---

## Empfehlung erste Fassung (8 Minispiele)

1. **Zahlennebel** — erprobtes Muster (PIH/Schätzfrage), sofort spielbar.
2. **Herdentrieb** — Abstimmung wie DDF, macht Stimmung, keine richtige Antwort.
3. **Blitzrunde** — Wissen, braucht nur Fragen.
4. **Einzelgänger** — null Daten, sofort verständlich, gutes Aufdeck-Drama.
5. **Tresor** — die Verrat-Komponente, die der Brief verlangt („Bündnisse").
6. **Spiegelbild** — sozial, über die Mitspieler, null Faktenwissen.
7. **Lichtschranke** — Reaktion; baut die Eingabeart `tap` + `goAt`, die
   Zündschnur und Blindzähler danach fast geschenkt bekommen.
8. **Zündschnur** — kurz, laut, Risiko; Gegengewicht zu den Denkspielen.

Damit sind abgedeckt: Schätzen, Mehrheit, Wissen, geheimes Bieten,
Verrat/Kooperation, Reaktion, Risiko. Benötigte Handy-Eingabearten nur
`choice`, `number`, `tap` — also **drei** statt sechs für die erste Fassung.

**Zweite Welle:** Schlagzeile (nur `text` dazu), dann Kronenauktion,
Rettungsboot, Gleichklang, Schnellziehen/Pokerface (Duellfeld des Bretts),
Hochstapler, Kritzelkunst (`draw` ist der größte Einzelbrocken), Blindzähler,
Rangordnung, Fälscherwerkstatt.

**Duelle (15, 16)** gehören vermutlich nicht in den Minispiel-Topf, sondern
ans **Duellfeld** des Bretts — dort sind sie genau der 1:1-Moment, und der
Rest hat über das Wetten trotzdem etwas am Handy. Abstimmen mit dem Brett-
und Regel-Agent.

## Auswahl je Runde (Vorschlag)

- Der Host zieht nicht frei, sondern der Code zieht aus einem Beutel ohne
  Wiederholung, bis alle einmal dran waren; derselbe Typ (z. B. zwei
  Reaktionsspiele) nie zweimal hintereinander.
- Finalrunden (letzte 3): doppelte Münzen und nur Spiele mit klarer Wertung
  (keine Publikumsabstimmung, die bei Gleichstand an Freundschaften hängt).
- Host kann im GM-Panel das gezogene Spiel tauschen („Neu ziehen").
- Bei 3 Spielern ausschließen: Hochstapler, Gleichklang (Rest = 1 Person),
  Tresor (nur ein Paar + Bank) wird schwach.

## Fallstricke für den Einbau

- **Ein Kanal, aber `step` mitschicken** — ohne `step` würde eine Antwort auf
  Frage 2 noch als Antwort auf Frage 3 zählen, wenn sie spät ankommt.
- **Leeren mit `null`**, nicht `{}` (BAUPLAN 3.6).
- **Texte und Zeichnungen sind fremde Eingaben**: `escapeHtml` vor `setHtml`,
  Zeichenpfade per Regex prüfen, Spielerfarben per `safeColor`.
- **Antworten anderer nie im `state`** spiegeln, solange die Eingabe läuft;
  der Host schreibt Ergebnisse erst in der Auflösung dorthin.
- **Spieler ohne Abgabe** nicht still auf Platz 1 rutschen lassen (z. B. Abstand
  `NaN` sortiert unberechenbar) — vorher aussortieren, hinten anhängen.
- **Zündschnur-Zeitpunkt** und andere Geheimnisse des Hosts nie in Firebase.
- **Pause** muss jedes Minispiel einfrieren können, auch mitten in der
  Auflösung (Auflösung ist CSS mit `--i`-Verzögerungen →
  `animation-play-state: paused` über eine Klasse am Minispiel-Container).

## Namensvorschlag für die Show

„KRONENJAGD" passt. Alternativen aus Minispiel-Sicht: **„Kronkorken"**
(Münzen = Kronkorken, Party-Ton), **„Thronräuber"**, **„Krönchen klauen"**.

---

## Stand dieses Beitrags

- **Fertig:** dieses Dokument — 19 Minispiele mit Regeln, Eingabe, Beamer,
  Host, Dauer, Wertung, Daten, Firebase-Kanal, Machbarkeit; gemeinsamer
  Kanal- und Eingabe-Unterbau; Empfehlung für die erste Fassung.
- **Offen:** kein Prototyp gebaut; Münzbeträge je Platz (Ökonomie);
  Fragenpools (Fragen-Agent); Zeitmessung `tap` auf echten iPhones
  ungeprüft; ob der Architektur-Agent den Kanal `buzzer/kj` so übernimmt.
- **Empfehlung für den Einbau:** zuerst `buzzer/kj` mit `choice`/`number`
  und eine gemeinsame Rangfunktion bauen, daran Zahlennebel und Herdentrieb
  als Probe; dann `tap`; erst danach weitere Spiele — jedes ist dann
  hauptsächlich Host-Logik plus Beamer-Markup.
