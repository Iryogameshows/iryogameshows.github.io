# Gegenstände und Ereigniskarten

Stand 2026-12-19. Maschinenlesbar und verbindlich: `items.json` (19 Gegenstände,
39 Ereigniskarten, Auflösungsregeln). Diese Datei erklärt das Warum und die
Abläufe. Bei Widerspruch gilt `items.json`.

Annahmen aus dem BRIEF: Krone kostet 10 Münzen, Inventar max. 3, Gegenstände
werden vor dem Würfeln eingesetzt. Die Preise sind auf ein Einkommen von grob
6–10 Münzen pro Runde (Feld + Minispiel) gerechnet — die Ökonomie-Simulation
soll sie gegenprüfen.

## 1 · Grundregeln

- **Ein aktiver Einsatz pro Spieler und Runde.** Passive Gegenstände (Schild,
  Veto, Kronengutschein) zählen nicht dazu. Grund: bei 8 Spielern wären sonst
  bis zu 24 Effekte pro Runde zu erzählen — der Beamer-Moment ginge unter.
- **Inventar max. 3.** Vierter Gegenstand (Kauf, Geschenk): Handy fragt, welcher
  weg soll, oder der neue wird abgelehnt.
- **Gezielt vs. ungezielt.** Gezielt sind nur Gegenstände, bei denen ein Spieler
  einen anderen wählt (Bremsklotz, Langfinger, Dietrich, Platztausch, Falle).
  Ereignisse, Felder, Abstimmungen sind nie gezielt → Schild/Spiegel wirken dort
  nicht, nur Veto.
- **Fehlschlag gibt zurück, Abwehr nicht.** Ziel ungültig (Pakt, 0 Münzen) →
  Gegenstand zurück ins Inventar. Von Schild/Spiegel abgewehrt → verbraucht.

## 2 · Ablauf des Einsatzfensters (Gleichzeitigkeit)

1. Rundenbeginn: Host öffnet das **Einsatzfenster, 15 s** (Pause hält den Timer an).
   Alle Handys zeigen gleichzeitig ihr Inventar. Würfeln geht parallel dazu.
2. Jeder wählt höchstens einen Gegenstand (+ Ziel/Zahl/Feld). **Ändern ist bis
   Ablauf erlaubt** — der letzte Stand zählt. Am Beamer nur: „4 von 7 haben
   gewählt" (keine Inhalte, damit niemand reagieren kann).
3. Ablauf: Host friert ein (Rundennummer sperrt, BAUPLAN 3.6). Spät Ankommendes
   wird ignoriert, der Gegenstand bleibt im Inventar.
4. **Auflösung in festen Klassen**, eine nach der anderen, jeder Effekt einzeln
   am Beamer erzählt (ca. 2 s je Effekt):

| Klasse | Name | Gegenstände |
|---|---|---|
| 1 | Schutz | Spiegel wird scharf (Schild ist ohnehin passiv) |
| 2 | Kronenfeld | Störsender |
| 3 | Pakte | Handschlag (angenommene) |
| 4 | Gezielte Angriffe | Bremsklotz, Langfinger, Dietrich, Platztausch |
| 5 | Eigene Bewegung | Doppelwürfel, Goldwürfel, Kronenkompass, Rückenwind |
| 6 | Vorbereitung | Falle, Sparschwein, Kronengutschein, Glücksklee, Sicherheitsnetz, Bestechung |

**Innerhalb einer Klasse:** wer **hinten** liegt (weniger Kronen, dann weniger
Münzen), löst zuerst auf. Dann früherer Server-Zeitstempel, dann Lobby-Reihenfolge.
Das ist bewusst ein Aufhol-Vorteil, der niemandem etwas wegnimmt.

**Konfliktfälle, alle durch die Reihenfolge entschieden:**

- A und B nehmen beide C etwas weg → nacheinander, B nimmt vom Rest.
- A beklaut B, B beklaut A → beide passieren, in Rangfolge.
- Zwei Platztausche mit demselben Ziel → nacheinander auf den jeweils aktuellen Positionen.
- Schild fängt nur den **ersten** gezielten Effekt; der zweite trifft.
- Spiegel wirft zurück; das Schild des Angreifers kann das abfangen.
  **Gespiegeltes wird nie erneut gespiegelt** (zwei Spiegel → kein Ping-Pong).
- Handschlag angenommen (Klasse 3) → Angriffe der beiden aufeinander in Klasse 4
  gehen zurück ins Inventar.
- Störsender (2) vor Kompass/Goldwürfel (5) → der Kompass zielt auf die neue Stelle.
- Bremsklotz halbiert jede Zugweite, egal woher, min. 1; zwei Bremsklötze = zweimal halbieren.
- Verdopplungen (Glücksklee, Glückspilz, Blitzrunde) addieren sich: je +100 % des Grundwerts.

**Reaktive Abfragen** (Veto, Handschlag-Annahme) laufen mit eigenem kurzen Timer
(8 bzw. 10 s), keine Antwort = Nein. Sie halten nur den betroffenen Effekt an,
nicht die ganze Runde.

## 3 · Konter-Kreislauf

```
Langfinger (5 Münzen) ──schlägt──▶ Ungeschützte
Schild      ──fängt ab──▶ Langfinger, Bremsklotz, Platztausch, Falle
Dietrich (3 Münzen) ──geht durch──▶ Schild (Schild bleibt sogar heil)
Spiegel     ──wirft zurück──▶ alles Gezielte, auch Dietrich
Spiegel     ──verliert gegen──▶ Nicht-Angreifen (verfällt wirkungslos)
```

Jede Stufe hat einen Preis: Dietrich bringt weniger als Langfinger, Spiegel ist
teuer (7) und wirkt nur eine Runde, das Schild ist billig aber einmalig.
Zweiter Kreis rund ums Kronenfeld: **Kronenkompass/Goldwürfel** (gezielt hinlaufen)
← **Störsender** (Feld verschieben) ← niemand plant mehr → Kompass lohnt wieder.
Social-Kreis: **Bestechung** (doppelte Stimme) ← **Veto** (Ergebnis für sich aufheben).

## 4 · Aufholen ohne den Führenden zu bestrafen

Grundsatz: **das System nimmt dem Ersten nie gezielt etwas weg.** Spieler dürfen
ihn angreifen (das ist Social-Experiment), aber keine Karte und kein Feld zielt
auf Platz 1.

- **Rückenwind** (3 Münzen): nur in der unteren Hälfte einsetzbar, +4 Felder +3 Münzen.
- **Sicherheitsnetz** (3): untere Hälfte im Minispiel bekommt Münzen der Mitte.
- **Auflösungsvorrang** für Hintere (Abschnitt 2).
- **Aufholtopf**, **Erntedank**, **Spendenaufruf** (Geld kommt von der Bank bzw. vom zufällig Ziehenden, nicht vom Führenden).
- **Zweite Chance beim Ereignis:** wer in der unteren Hälfte eine **negative**
  Karte zieht, darf einmal neu ziehen (Handy-Knopf „Neu ziehen", 8 s). Beamer
  zeigt die erste Karte zerreißen.
- **Laden-Rabatt:** untere Hälfte zahlt 1 Münze weniger (min. 1).
- Kein Gegenstand kann Kronen stehlen. Bewusst verworfen: ein „Kronenhaken" —
  das hätte den Führenden zur Dauerzielscheibe gemacht und in 70 Minuten zu
  einem Gleichstands-Brei geführt.

„Untere Hälfte" = Rangplätze `> ceil(n/2)`, bei 7 Spielern Platz 5–7.

## 5 · Gegenstände (Übersicht)

Exakte Wirkung, Sonderfälle und SVG-Symbol je Gegenstand in `items.json`.
Alle SVGs: `viewBox 0 0 24 24`, `stroke="currentColor"` → erben die Farbe der
Design-Richtung, keine Emojis.

| Gegenstand | Preis | Wann | Ziel am Handy | Kurz | Konter |
|---|---|---|---|---|---|
| Doppelwürfel | 5 | Fenster | nein | 2 Würfel, Summe | Bremsklotz, Störsender |
| Goldwürfel | 6 | Fenster | Zahl 1–6 | Augenzahl wählen | Bremsklotz, Störsender |
| Bremsklotz | 4 | Fenster | Spieler | Zugweite halbiert | Schild, Spiegel |
| Langfinger | 6 | Fenster | Spieler | 5 Münzen nehmen | Schild, Spiegel |
| Schild | 5 | passiv | nein | fängt 1. Angriff | Dietrich |
| Spiegel | 7 | Fenster | nein | Angriffe zurück, 1 Runde | – |
| Dietrich | 6 | Fenster | Spieler | 3 Münzen, durch Schild | Spiegel |
| Platztausch | 7 | Fenster | Spieler | Positionen tauschen | Schild, Spiegel |
| Kronenkompass | 12 | Fenster | nein | direkt zur Krone (≤12) | Störsender, Bremsklotz |
| Störsender | 5 | Fenster | nein | Kronenfeld springt | – |
| Glücksklee | 5 | Fenster | nein | Minispiel-Münzen x2 | – |
| Sicherheitsnetz | 3 | Fenster | nein | Boden im Minispiel | – |
| Sparschwein | 3 | Fenster | Betrag 1–10 | 3 Runden sicher, +50 % | – |
| Rückenwind | 3 | Fenster | nein | nur untere Hälfte: +4 Felder +3 | Bremsklotz |
| Falle | 4 | Fenster | Feld | verdeckt, 4 Münzen an dich | Schild, Spiegel |
| Veto | 6 | reaktiv | ja/nein | Ereignis/Abstimmung abwehren | – |
| Handschlag | 3 | Fenster | Spieler | Pakt: beide +3, 2 Runden Frieden | Ablehnen |
| Kronengutschein | 3 | am Kronenfeld | nein | Krone −4 | Störsender |
| Bestechung | 4 | Fenster | nein | nächste Stimme doppelt | Veto |

**Laden:** zeigt 3 zufällige Gegenstände, gewichtet nach Seltenheit
(häufig 3 : normal 2 : selten 1), keine Dopplung im Angebot. Kronenkompass und
Spiegel höchstens einmal je Ladenbesuch. Ab dem Finale +1 Münze auf alles.

## 6 · Ereigniskarten (39)

| Kategorie | Anzahl | Karten |
|---|---|---|
| positiv | 8 | Fundstück, Geschenkpaket, Frische Brise, Kronenbote, Zinsen, Aufholtopf, Ladengutschein, Glückspilz |
| negativ | 7 | Loch in der Tasche, Falsche Abzweigung, Verlegt, Spendenaufruf, Ausgesperrt, Müde Beine, Abkürzung ins Pech |
| chaotisch | 9 | Karussell, Kronenbeben, Münzregen, Verkehrte Würfel, Gegenverkehr, Taschentausch, Glücksrad, Alles oder nichts, Verdrehte Welt |
| sozial | 7 | Karma, Volksentscheid, Sündenbock, Vertrauensfrage, Zweckbündnis, Bürgschaft, Tribunal |
| alle | 8 | Kronentopf, Erntedank, Ausverkauf, Blitzrunde, Inventur, Stromausfall, Großer Wurf, Einzelgänger |

**Stapel:** gemischt, gezogene Karten kommen auf einen Ablagestapel, erst bei
leerem Stapel neu mischen (keine Wiederholung in einem 70-Minuten-Spiel bei
~25 Ereignisfeld-Treffern). Karten mit Wirkung „nächste Runde" (Stromausfall,
Verkehrte Würfel, Gegenverkehr, Großer Wurf, Verdrehte Welt) **stapeln nicht**:
liegt schon eine solche Rundenregel an, wird neu gezogen. Am Beamer steht eine
aktive Rundenregel dauerhaft als Banner am Brettrand.

**Finale (letzte 3 Runden):** Karten mit Feld `finale` nutzen den höheren Wert.

**Handy-Interaktion je Karte** steht im Feld `handy`. Jede Eingabe hat einen
Timer und einen Standard bei Nicht-Antwort — keine Karte darf die Show auf ein
schlafendes Handy warten lassen.

## 7 · Beamer-Momente

Jeder Gegenstand und jede Karte hat in `items.json` einen Eintrag `beamer`. Alle
sind als **reine CSS-Animation** gedacht (BAUPLAN 4.8): Klassenwechsel am Element,
Taktung als CSS-Variable im `style`, bei `prefers-reduced-motion` nur Einblenden
mit Text. Gemeinsames Muster für die Auflösung: links das Symbol des Gegenstands
groß, Pfeil vom Verursacher zum Ziel, Ergebnis als Zahl am Spielerstand.
Geheimes bleibt geheim: Falle zeigt nur „?" am Feld, Bestechung nur den
springenden Balken, Goldwürfel-Zahl erst bei der Auflösung.

## 8 · Handy-Kanäle (Vorschlag für den Einbau)

- `buzzer/kjitem` mit `round` (nextRoundId) und je Spieler
  `{ item, ziel, wert, t: ServerValue.TIMESTAMP }` — `set` auf den **eigenen**
  Schlüssel genügt (kein Wettlauf, jeder schreibt nur sich), Ändern bis Ablauf.
- `buzzer/kjreact` für Veto / Handschlag-Annahme / Neu ziehen, eigene `round` je Abfrage.
- Host liest beim Einfrieren **einmal** (`once`), nicht laufend, und rechnet die
  Auflösung allein — die Handys rechnen nichts. Damit gibt es keine zwei
  Wahrheiten bei gleichzeitigem Einsatz.
- Inventar liegt im Host-Zustand und wird pro Spieler gespiegelt
  (`buzzer/kjinv/<key>`), nur Kennungen, keine Texte (BAUPLAN 3.6, „nur Verweise").

## 9 · Offen

- Preise und Münzwerte nicht simuliert — an die Ökonomie-Simulation geben.
- Abhängig von den anderen Bereichen: Feldtypen (Pech-, Münzfeld, Abstimmung),
  Minispiel-Platzierung → Münzen, Finale-Kronenpreis.
- Sicherheitsnetz „mittlerer Platz" bei Gleichständen im Minispiel nicht definiert.
- Kein Prototyp gebaut; die Regeln sind nur auf dem Papier durchgespielt.

## 10 · Empfehlung für den Einbau

1. `items.json` als JS-Konstante übernehmen (Texte gekürzt, `sonderfaelle` als
   GM-Panel-Hilfe), Symbole als Inline-SVG.
2. Auflösung als **eine** reine Funktion `kjResolveItems(state, einsaetze)` →
   Liste von Schritten; der Beamer spielt die Schritte nacheinander ab. Gut
   testbar mit festen Fällen aus Abschnitt 2.
3. Für die erste Testrunde reichen 10 Gegenstände (Doppelwürfel, Goldwürfel,
   Bremsklotz, Langfinger, Schild, Spiegel, Dietrich, Platztausch, Störsender,
   Rückenwind) und 20 Karten ohne Handy-Abfrage; Rest danach.
