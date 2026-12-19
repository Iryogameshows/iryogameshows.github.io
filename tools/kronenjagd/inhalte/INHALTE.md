# Kronenjagd – Startset Inhalte (`fragen.json`)

Stand 2026-12-19. Deutsch, für eine Freundesrunde junger Erwachsener.
Witzig, nichts Verletzendes: keine Fragen über Aussehen, Gewicht, Geld oder
Beziehungen einzelner Mitspieler, kein Alkohol- oder Drogenbezug.

| Sorte | Schlüssel | Anzahl | Für welches Minispiel |
|---|---|---|---|
| Schätzfragen (Zahl) | `schaetzen` | 72 | Schätzen, Duell-Stechen, Gleichstand |
| Quiz, 4 Optionen | `quiz` | 91 | Schnellquiz für alle |
| Mehrheit raten (A/B) | `mehrheit` | 42 | „Was wählt die Mehrheit?" |
| Duell-Schnellfragen, 3 Optionen | `duell` | 42 | Duellfeld 1:1 |
| „Wer von uns würde am ehesten …" | `werWuerde` | 32 | Abstimmungsfeld / Minispiel |
| Kreativ-Aufgaben | `kreativ` | 32 | Kreativrunde mit Abstimmung |

## Namen der Felder

Die Felder heißen so wie in den bestehenden Shows, damit Import und Editor
Code teilen können:

- `q` für die Frage (wie `ddfData`, `wwdsData`),
- `answers` + `correct` (Index ab 0) für Auswahlfragen (wie WWDS),
- `answer` als Zahl für Schätzfragen (wie `wwdsData.tiebreakers`),
- `note` für den Satz, den der Host nach der Auflösung vorliest.

Die richtige Antwort ist **schon gemischt** (`correct` streut über 0–3 bzw.
0–2). Der Einbau sollte trotzdem bei jeder Frage neu mischen, damit
Wiederholungen nicht auswendig gelernt werden.

## Typen (Vorschlag für `js/kronenjagd.js`)

```js
/**
 * @typedef {Object} KjSchaetzfrage
 * @property {string} id        z. B. 's01', eindeutig innerhalb der Sorte
 * @property {string} kat       Kategorie, z. B. 'Geografie', 'Jahr'
 * @property {string} q         Frage
 * @property {number} answer    Lösung als Zahl (Dezimalpunkt, z. B. 83.6)
 * @property {string} einheit   'm', 'km', 'Jahre' … – leer bei Jahreszahlen
 * @property {string} note      Zusatz nach der Auflösung (Spannweite, Datum)
 * @property {string} quelle    woher die Zahl stammt
 *
 * @typedef {Object} KjQuizfrage
 * @property {string} id        'q01' …
 * @property {string} kat
 * @property {string} q
 * @property {string[]} answers genau 4
 * @property {number} correct   0–3
 * @property {string} note
 *
 * @typedef {Object} KjMehrheitsfrage
 * @property {string} id        'm01' …
 * @property {string} q
 * @property {string} a         Option A (kurz, passt auf einen Handyknopf)
 * @property {string} b         Option B
 *
 * @typedef {Object} KjDuellfrage
 * @property {string} id        'd01' …
 * @property {string} q         sehr kurz, in 2–3 Sekunden gelesen
 * @property {string[]} answers genau 3
 * @property {number} correct   0–2
 *
 * @typedef {Object} KjWerWuerde
 * @property {string} id        'w01' …
 * @property {string} q         Handy zeigt die Mitspieler als Knöpfe
 *
 * @typedef {Object} KjKreativ
 * @property {string} id        'k01' …
 * @property {string} aufgabe
 * @property {'text'|'zeichnen'|'vortrag'} typ
 *           text: am Handy tippen; zeichnen: Zeichenfläche am Handy
 *           (falls gebaut, sonst auf Papier); vortrag: live im Raum
 * @property {number} zeit      Sekunden
 * @property {'abstimmung'} wertung  alle anderen stimmen ab, eigene Stimme gesperrt
 *
 * @typedef {Object} KjInhalte
 * @property {'kronenjagd-inhalte'} format
 * @property {number} version   1
 * @property {string} stand     ISO-Datum
 * @property {string} sprache   'de'
 * @property {KjSchaetzfrage[]} schaetzen
 * @property {KjQuizfrage[]} quiz
 * @property {KjMehrheitsfrage[]} mehrheit
 * @property {KjDuellfrage[]} duell
 * @property {KjWerWuerde[]} werWuerde
 * @property {KjKreativ[]} kreativ
 */
```

## Hinweise für den Einbau

- **Import tolerant wie bei den anderen Shows** (`importDdf`, `importWwds`):
  fehlende Sorten aus den Vorgaben behalten, `q || question || frage`
  akzeptieren, `answers` auf 4 bzw. 3 kürzen/auffüllen, `correct` begrenzen.
  `downloadJSON` / `readJsonFile` aus `core.js` wiederverwenden, Speicher über
  `storeGetJson('kjInhalte', …)`.
- **Bereits gespielte IDs merken** (pro Show-Abend), damit in 12 Runden
  nichts doppelt kommt. Bei 72/91/42 Einträgen reicht der Vorrat für mehrere
  Abende.
- **Escapen:** Alle Texte gehen durch `escapeHtml`, bevor sie in `setHtml`
  landen – auch die Startinhalte, weil der Host sie im Editor ändern kann.
  Einige Fragen enthalten `„"`, `'` und Sonderzeichen (`H₂O`, `km²`) –
  die Schrift auf dem Beamer muss sie tragen.
- **Arbeitstitel im Text:** `d27` („Wie viele Buchstaben hat
  „Kronenjagd"?", Lösung 10) und `k32` (Siegerrede) nennen den Namen. Wird
  die Show umbenannt, beide anpassen.
- **Schätzwertung:** absolute Abweichung zu `answer`. Bei Jahreszahlen
  liegen alle Tipps eng beisammen, bei Pixel-/Sekundenfragen weit – deshalb
  nach Rang werten, nicht nach Prozent.
- **„Wer würde am ehesten"**: Ergebnis als Rangliste zeigen, nicht als
  Strafe. Wer die meisten Stimmen bekommt, bekommt höchstens einen
  harmlosen Effekt (z. B. darf das nächste Minispiel wählen).
- **Kreativ, Typ `vortrag`**: braucht keine Handy-Eingabe, nur Abstimmung
  danach. Typ `zeichnen` nur anbieten, wenn das Handy eine Zeichenfläche
  bekommt; sonst rausfiltern.
- **Zeitbezogene Fakten** (Einwohner, Autobahnnetz, Weltbevölkerung, Mont
  Blanc, Eiffelturm) ändern sich. In `note` steht der Stichtag; einmal im Jahr
  prüfen.

## Prüfung der Fakten

Alle Zahlen und Antworten sind Werte, die in Lexika und bei den genannten
Stellen einheitlich stehen. Einzeln im Netz nachgesehen wurden:
Einwohner Deutschland (Destatis: Ende 2024 rund 83,6 Mio.), Höhe
Elbphilharmonie (110 m, hamburg.de), Länge Autobahnnetz (13 259 km am
1.1.2026, Fernstraßen-Bundesamt). **Verworfen**, weil die Quellen
auseinandergehen: Höhe Brandenburger Tor (20,3 m oder 26 m je nach Quadriga),
Döner als Berliner Erfindung, Länge der Chinesischen Mauer, Kammern im
Herzen, Mägen der Kuh.

Bei Werten mit natürlicher Spannweite (Rhein, Nil, Marianengraben, Blut,
Wasseranteil, Elefant) steht die Spannweite in `note`; der Host sollte das
bei der Auflösung vorlesen, damit niemand über drei Meter Rhein streitet.
