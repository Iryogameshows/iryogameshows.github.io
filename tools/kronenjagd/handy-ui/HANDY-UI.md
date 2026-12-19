# Handy-UI (Prototyp)

Klickbarer Handy-Prototyp für KRONENJAGD, eigenständig, ohne Firebase.

Öffnen über den lokalen Server: `http://localhost:3000/tools/kronenjagd/handy-ui/`
(lädt `../../../js/theme.js` und `../brett/brett-daten.js`; per `file://`
fehlen die Design-Richtungen).

## Adresse

- `#zustand` — `warten`, `wuerfeln`, `gegenstand`, `laden`, `abstimmung`,
  `schaetzen`, `quiz`, `mehrheit`, `duell-ziel`, `duell`, `dran`, `pause`, `endstand`
- `?p=0..7` wer ich bin, `?r=K` Design-Richtung, `?bild` ohne Prototyp-Leiste

## Was geht

- Alle 13 Zustände bei 375×812 per Screenshot geprüft (2026-12-19), keine
  Konsolenfehler, nichts ragt unter den Rand.
- Ablauf Gegenstand → Ziel (Schild-Geschützte gesperrt) → Würfeln mit
  Ergebnis geklickt und geprüft.
- Fristen je Zustand (Abstimmung 25 s, Schätzen 30 s, Quiz 15 s, Mehrheit 20 s,
  Duell 10 s); Ablauf → Standardantwort, Hinweis „Zeit ist um".
- Knopf **Host** in der Leiste: stellvertretende Eingabe durch den Host
  (BRIEF, Entscheidung 2) → Handy zeigt den Fertig-Zustand, Hinweis
  „Der Host hat für dich eingetragen".
- Spielerfarben aus `KJ_SPIELERFARBEN` (Entscheidung 3), Schriftfarbe auf der
  Farbe wird berechnet (Gelb mit dunkler Schrift geprüft).
- `prefers-reduced-motion` beachtet (Würfel springt direkt aufs Ergebnis).

## Offen

- Keine Anbindung an `kj/stand`, `kj/p/<key>`, `kj/act` (HANDY.md) — Daten sind fest.
- Login/Lobby fehlen bewusst, die kommen aus `buzzer/index.html`.
- Nicht auf echten Geräten (iOS/WebKit) geprüft.
