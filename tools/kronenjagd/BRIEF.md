# Neue Show — gemeinsamer Auftrag für alle Agents

Arbeitstitel: **KRONENJAGD** (ein besserer Name ist willkommen, Vorschläge
ins eigene Ergebnis schreiben). Stand 2026-12-19.

## Davids Vorgaben (wörtlich bzw. aus seinen Antworten)

- Eigene Gameshow „in die Richtung Magic the Noah" (YouTuber, der mit Freunden
  selbstgebaute Gameshows spielt: Brettspiel-Gefühl, Chaos, Bündnisse,
  Ausscheiden, Social-Experiment). **Nur die Richtung** — nichts von ihm
  kopieren (keine Namen, Grafiken, konkreten Spiele aus seinen Videos).
- **Einzelspieler, mindestens 6 müssen mitspielen können** (Ziel 3–8).
- **Handys sollen aktiv sein**: tippen, abstimmen, Ziele auswählen. „Es soll
  mehr Mechanics geben."
- **60–90 Minuten**, **jederzeit pausierbar**.
- Gestaltung hat David komplett an uns abgegeben.

## Konzeptentwurf (Ausgangspunkt, darf verbessert werden)

Party-Brettspiel als Rahmen, Minispiele auf den Handys, Münzen und Kronen.

- **Brett** am Beamer: Rundkurs (~32 Felder). Feldtypen: Münzen +, Pech −,
  Ereignis (Zufallskarte), Duell (Ziel am Handy wählen, 1:1-Schnellfrage),
  Laden (Gegenstände kaufen), Abstimmung (alle stimmen geheim ab, z. B. wer
  Münzen verliert), **Kronenfeld** (wandert: 10 Münzen zahlen → 1 Krone, dann
  springt es weiter).
- **Runde**: alle würfeln **gleichzeitig** am Handy (bei 8 Spielern sonst zu
  langsam), dann laufen die Figuren der Reihe nach, Feld wird ausgeführt.
  Danach **ein Minispiel für alle** über die Handys (Schätzen, Mehrheit raten,
  Schnellquiz, geheimes Gebot, Bluff…). Platzierung → Münzen.
- **Gegenstände** im Handy-Inventar (max. 3), eingesetzt vor dem Würfeln:
  Doppelwürfel, Dieb, Schild, Platztausch, …
- **Länge**: Host stellt Rundenzahl ein (Standard etwa 12 ≈ 70 min). Letzte
  3 Runden „Finale" mit verschärften Regeln. Am Ende Bonuskronen, dann
  Siegerehrung.
- **Pause**: GM-Knopf jederzeit → Beamer zeigt Pausenkarte mit Zwischenstand,
  Handys zeigen „Pause", Timer stehen.
- **Wertung**: Kronen, bei Gleichstand Münzen.

## Technischer Rahmen (Pflicht, sonst ist die Arbeit nicht einbaubar)

Projekt: statische Seite, kein Build, klassische `<script>`-Tags, alles global.
Zuerst lesen: `CLAUDE.md`, `BAUPLAN.md` (Abschnitte 1–4 mindestens).

- Drei Clients: Host (`index.html` + `js/*.js`), Beamer (`mainscreen/`,
  bekommt den DOM **gespiegelt**, führt selbst keinen App-Code aus — Ausnahme
  eigene Beamer-Skripte wie `mainscreen/buehne.js`), Handys (`buzzer/index.html`).
- **Was das Publikum sieht, wird mit CSS animiert** (BAUPLAN 4.8). Kein Canvas,
  kein WebGL auf der Leinwand. Taktung als CSS-Variablen im `style`-Attribut.
  GSAP nur für Host-Ansichten oder als Beamer-Eigenskript nach 4.8-Ausnahme.
- Flächen über die Material-Tokens aus `styles.css` (`var(--tile, …)`,
  `var(--brd-surface, …)`, Abschnitt „Spielbrett-Material"), damit es in allen
  ~20 Design-Richtungen (`js/theme.js`) trägt. Spielerfarben brauchen eine
  feste Palette für 8 Spieler.
- **Ton**: nur WebAudio, keine Tondateien (Vorbild `Lab.Ton` in
  `tools/intros/lab.js` und die Film-Intros in `js/intro.js`). Die Show läuft
  offline vor Publikum.
- Handy-Kanäle: `makeRoundChannel(path, childKey, onData)` in `js/core.js`,
  Rundennummer per `nextRoundId` (BAUPLAN 3.6). Vorbilder: DDF-Abstimmung
  (`js/ddf.js`, `buzzer/ddfvote`), PIH-Gebote (`js/pih.js`, `buzzer/estimate`),
  TP-Dreh (`js/tp.js`, `buzzer/tpspin`, transaction). Handy-Seite
  `buzzer/index.html`.
- `prefers-reduced-motion` immer beachten. Lesbar aus 3 Metern (BAUPLAN 4.2).

## Regeln für die Agents

- **Nur in deinem eigenen Ordner unter `tools/kronenjagd/` schreiben.**
  Nicht `js/`, `index.html`, `styles.css`, `buzzer/`, `mainscreen/` ändern —
  der Einbau passiert danach zentral.
- **Keine Git-Befehle, die etwas schreiben** (kein add/commit/push/stash).
- **Nie gegen die Live-Firebase testen.** Prototypen laufen eigenständig.
- Deutsch. Ergebnis endet mit: was fertig ist, was offen ist, was du für den
  Einbau empfiehlst.
- Prototypen als eigenständige `index.html` im eigenen Ordner, im Browser
  direkt per Datei oder lokalem Server lauffähig.

## Entscheidungen nach Runde 1 (2026-12-19, verbindlich)

1. **Handy-Kanal:** der Entwurf aus `handy/HANDY.md` gilt (`buzzer/kj/stand`,
   `kj/leute`, `kj/p/<key>`, `kj/act` mit Antworten unter
   `kj/act/a/<round>/<key>` per transaction). Minispiele, Gegenstände
   (Einsatz wird mit dem Wurf geschickt) und Abstimmungen laufen darüber.
   Die abweichenden Vorschläge in `minispiele/`, `regeln/`, `items/` sind
   damit erledigt.
2. **Ausgefallenes Handy:** jede Eingabe hat eine Frist. Bis dahin kann der
   Host im GM-Panel stellvertretend eingeben („Für <Name> …"). Läuft die
   Frist ab, greift die feste Standardantwort (würfeln, kein Gegenstand,
   keine Stimme, im Minispiel letzter Platz).
3. **Spielerfarben:** `KJ_SPIELERFARBEN` aus `brett/brett-daten.js`.
4. **Name:** bleibt Arbeitstitel KRONENJAGD, Code-Kürzel `kj`. Den Namen
   entscheidet David.
5. **Sparsam lesen:** Runde 1 hat das Nutzungskontingent gesprengt. Nur den
   eigenen Ordner, diese Datei und gezielt die genannten Stellen lesen;
   nicht CLAUDE.md, BAUPLAN.md oder große js-Dateien komplett.
