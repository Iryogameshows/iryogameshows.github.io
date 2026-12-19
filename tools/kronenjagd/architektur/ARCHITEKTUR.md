# KRONENJAGD — Einbauplan (Architektur)

Stand 2026-12-19, gelesen gegen `origin/master` = `c160655`, Zeilen der elf Anmeldungen nachgeprüft gegen `504e6b9` (lokal gleichauf,
`git fetch` vor dem Lesen). Alle Zeilennummern unten sind **heutige** Zeilen
und verschieben sich, sobald eine Scheibe eingebaut ist — beim Einbau jeweils
frisch per `grep` nachsehen, nicht blind auf die Zahl springen.

Dieser Plan legt fest, **wo** was hinkommt und **in welcher Reihenfolge**.
Regeln, Feldtexte, Minispiele, Handy-Bildschirme, Animationen und Ton
entwerfen andere Agents; hier steht nur der Rahmen, in den ihre Ergebnisse
passen müssen.

## 0 · Eingearbeitete Entscheidungen (BRIEF.md, nach Runde 1)

Nachgetragen 2026-12-19. Wo der übrige Text davon abwich, ist er angepasst.

1. **Handy-Kanal nach `handy/HANDY.md`.** Vier Knoten unter `buzzer/kj/`:
   `stand`, `leute`, `p/<key>`, `act`; Antworten unter
   `kj/act/a/<round>/<key>` per `transaction`. Minispiele, Gegenstände
   (Einsatz reist mit dem Wurf) und Abstimmungen laufen alle über `kj/act`.
   Die frühere Form dieses Plans (`buzzer/kj` + `buzzer/kjstand`) ist
   ersetzt — Abschnitte 3, 5, 6, 8, 10, 11.
2. **Ausgefallenes Handy: Frist, Stellvertretung, Standardantwort.** Jede
   Eingabe hat eine Frist (`act.dauer` + `act.ab`, Server-Zeit, steht bei
   Pause). Bis dahin kann der Host im GM-Panel „Für <Name> …“ eingeben
   (`kjHostEingabe(uid, wert)`, landet in `eingabe.hostAntworten`). Läuft
   die Frist ab, setzt der Host für alle Fehlenden die feste
   Standardantwort (`KJ_STANDARDANTWORT`, Abschnitt 6). Gäste ohne Handy
   sind derselbe Fall, nur von Anfang an.
3. **Spielerfarben = `KJ_SPIELERFARBEN`** aus
   `tools/kronenjagd/brett/brett-daten.js` (8 Einträge `{key, hex, ink,
   name}`, die ersten drei = Teamfarben). Der frühere Platzhalter
   `KJ_FARBEN` entfällt; `KjSpieler.farbe` und `kj/leute/<key>/c` sind
   Indizes darin.

Nicht entschieden, aber beim Abgleich aufgefallen: das Brett
(`brett/brett-daten.js`) benutzt Feld-IDs als Zeichenkette, ein 10×8-Raster
und `next[]` mit Weiche (Schleichweg) — nicht Feldnummern im Kreis und
viewBox-Koordinaten wie `KjFeld`/`KjBrett` unten. Beim Bau gilt die
Brett-Form; `KjBrett` wird dann `typeof KJ_BRETT` + `krone: string[]`
(Balance empfiehlt 3–4 gleichzeitige Kronenfelder, `balance/BALANCE.md`).

---

## 1 · Dateischnitt

### Entscheidung: vier Host-Dateien plus eine Handy-Datei, Kürzel `kj`

| Datei | Inhalt | geschätzt |
|---|---|---|
| `js/kj.js` | Kern: Typen, Daten, Zustand, Start/Abbruch, Ablauf-Automat, Felder, Gegenstände, Laden, Wertung, Finale, Pause/Uhr, Handy-Kanäle (Host-Seite), Speichern, Intro/Anleitung, GM-Panel | 1300–1600 |
| `js/kj-spiele.js` | Minispiel-Register `KJ_SPIELE` — je Minispiel ein Objekt mit fester Schnittstelle (Abschnitt 3.4) | 600–900 |
| `js/kj-ui.js` | Anzeige (`renderKj*`: Brett, Figuren, Würfel, Feldkarte, Minispiel-Bühne, Pausenkarte, Siegerehrung) und Editor | 800–1100 |
| `js/kj-ton.js` | Musik-Sequenzer und show-eigene Effekte, nur WebAudio | 200–400 |
| `buzzer/kj.js` | Handy-Seite der Show: Bildschirme Würfeln/Wählen/Minispiel/Laden/Inventar/Pause | 600–900 |

**Warum geteilt, obwohl BAUPLAN 2 „eine Datei" sagt.** Die nächsten
Verwandten sind DDF (940 Zeilen) und PIH (1149) — beide haben *eine*
Interaktion (abstimmen bzw. bieten). Kronenjagd hat sieben Feldtypen, vier
und mehr Gegenstände, einen Laden, fünf Minispiele, Finale, Pause und einen
Editor für drei Fragensorten. Hochgerechnet am Zeilenverbrauch von PIH je
Interaktion sind das 3000–4000 Zeilen Host-Code; eine Datei dieser Größe
gibt es im Repo nicht (größte: `js/intro.js` 2548, `js/feud.js` 2196). Das
Vorbild für die Teilung steht schon da: `jeopardy.js` (Logik) +
`jeopardy-ui.js` (Brett/Overlays).

Der Schnitt folgt nicht der Größe, sondern den **Arbeitsgrenzen**: wer ein
Minispiel ergänzt, fasst nur `kj-spiele.js` an; wer die Musik baut, nur
`kj-ton.js`; der Automat in `kj.js` bleibt dabei unberührt. Das ist auch der
Grund, warum die Minispiele über eine Schnittstelle laufen statt über
`if (spiel === 'schaetzen')`-Ketten im Kern.

Der Regelbruch gegenüber BAUPLAN 2 wird im HANDOFF-Eintrag der ersten
Scheibe begründet; Vorschlag für BAUPLAN 2.1, Zusatz: „Eine Show über ~2000
Zeilen teilt sich in `xxx.js` (Kern, Reihenfolge wie unten) und
`xxx-*.js` nach Arbeitsgrenzen. Oberste Ebene einer Teildatei greift nie auf
eine Geschwisterdatei zu."

**Verworfen:**
- *Eine Datei `js/kj.js`.* 3500 Zeilen, vier parallele Arbeitsfelder in
  einer Datei — genau die Lage, in der parallele Sessions sich gegenseitig
  überschreiben (CLAUDE.md, drei Accounts).
- *Zehn kleine Dateien (je Feldtyp eine).* Die Feldtypen teilen sich
  Automat und Zustand eng; über zehn globale Dateien verteilt findet niemand
  mehr den Zugablauf.
- *Handy-Code inline in `buzzer/index.html`.* Die Datei hat heute 1684
  Zeilen; KJ würde sie um die Hälfte vergrößern, und jede andere Show müsste
  beim Lesen darüber hinweg. Der Inline-Block ist ein klassisches Skript mit
  `const ref`, `let acc`, `function refreshRoot` auf oberster Ebene
  (`buzzer/index.html:688–1684`) — eine zweite klassische Datei, die danach
  lädt, sieht diese Namen (gemeinsamer globaler Gültigkeitsbereich klassischer
  Skripte). Es braucht nur **einen Haken** in `refreshRoot` (Abschnitt 6).
- *Handy-Code unter `js/`.* `check.js` würde die Handy-IDs gegen
  `index.html` prüfen und lauter Falschmeldungen bringen.

**Kürzel `kj`.** Kurz, kollidiert mit nichts (`grep -rn "kj" js/` heute
leer). Es bleibt intern, auch wenn die Show umbenannt wird — so wie `pih`
nie umbenannt wurde. Screens `kj-setup-screen`, `kj-edit-screen`,
`kj-screen`; Funktionen `kj…`/`Kj…`; Speicher `kjData`, `kjSettings`.
Achtung bei `showScreen`: `id.startsWith('kj-')` mit Bindestrich prüfen.

### Ladereihenfolge

In `index.html` nach `js/tp.js` (Z. 881), **vor** `js/resume.js` (Z. 882):

```html
<script src="js/kj.js"></script>
<script src="js/kj-spiele.js"></script>
<script src="js/kj-ui.js"></script>
<script src="js/kj-ton.js"></script>
```

Regel: Oberste Ebene von `kj-spiele.js`/`kj-ui.js`/`kj-ton.js` darf
`core.js`, `feud.js`, `buzzer.js`, `roster.js` und `kj.js` benutzen, aber
nie eine Geschwisterdatei nach ihr. `kj-spiele.js` trägt sich in ein Register
ein, das `kj.js` anlegt (`const KJ_SPIELE = {}` in kj.js, Einträge in
kj-spiele.js). Alles andere läuft erst zur Laufzeit — dann sind alle
Dateien geladen. `resume.js` bleibt die letzte Datei, weil es die
Funktionen aller Shows braucht.

`check.js` und die Typprüfung sehen neue `js/*.js` von selbst
(`check.js:49`, `readdirSync(jsDir)`; `checkJs:true`). `buzzer/kj.js` sehen
sie **nicht** — dort ist `geraete.js`/`ablauf.js` die Prüfung.

---

## 2 · Reihenfolge in den Dateien (BAUPLAN 2.1)

### `js/kj.js`

```
// @ts-check
/* ═══ KRONENJAGD ═══  was, warum so, verworfene Wege, Dateischnitt  ═══ */
 1 · @typedef  KjFeldTyp, KjFeld, KjBrett, KjGegenstandId, KjGegenstandDef,
               KjSpieler, KjUhr, KjEingabe, KjSpielRunde, KjState, KjFrage…
 2 · let kjData = { schaetzfragen:[], quizfragen:[], mehrheitsfragen:[], … }
     const KJ_FELDTYPEN, KJ_GEGENSTAENDE, KJ_SPIELERFARBEN (8),
           KJ_STANDARDANTWORT, KJ_SPIELE = {}
 3 · let kjState = { active:false, phase:'brett', … }
     const kjUndoStack = makeUndo(() => kjState, [], kjNachUndo)
     /* Laufzeit-Griffe AUSSERHALB von kjState: */ let kjUhrInt, kjAblaufTimer
 4 · function startKj()            Prüfen → openBoardPopout → frischer Zustand
                                   → kjUndoStack.reset() → Verbindung → Intro
 5 · function kjQuit()
 6 · ── Spiellogik ──   Automat (kjWeiter), Würfeln, Laufen, Felder,
                        Gegenstände, Laden, Krone, Minispiel-Rahmen,
                        Rundenende, Finale, Bonuskronen, kjFinish
     ── Pause und Uhr ──  kjPause, kjFortsetzen, kjUhrStart/Stop/Rest
     ── Handy-Kanäle ──   kjCh = makeRoundChannel('buzzer/kj/act', 'a', …),
                          kjStandSenden() → kj/stand, kj/p/<key>
 7 · (Anzeige → kj-ui.js; hier nur kjRender() als Weiche)
 8 · (Editor → kj-ui.js)
 9 · ── Speichern ──  kjSave/kjLoad/exportKj/importKj (readJsonFile!),
                      kjSaveSettings/kjLoadSettings
10 · kjLoad();
11 · ── Intro und Anleitung ──  kjIntroThenGame, kjShowTitle, kjTutorialSlides
12 · ── Gamemaster-Panel ──  kjGmControlsHtml(pfx), updateGamemasterKj()
```

### `js/kj-spiele.js`

```
// @ts-check
/* Kopf: Schnittstelle KjSpiel, wie ein neues Minispiel dazukommt */
KJ_SPIELE.schaetzen = { … };  KJ_SPIELE.mehrheit = { … };  …
function kjSpielWaehlen(runde)   // welches Minispiel diese Runde (ohne Wiederholung)
function kjPlatzZuMuenzen(platz) // Platzierung → Münzen (eine Quelle, Finale ×2)
```

### `js/kj-ui.js`

```
// @ts-check
── Anzeige ──  renderKj, renderKjBrett, renderKjFiguren, renderKjWurf,
               renderKjFeldKarte, renderKjSpiel, renderKjPause, renderKjEnde,
               renderKjStandLeiste
── Editor ──   renderKjEditor, kjEdit…-Setter, Bulk-Eingabe (bulkPanelHtml),
               kjEditTab
```

### `js/kj-ton.js`

```
// @ts-check
const KjTon = (() => { eigener AudioContext, Musik(stimmung), Effekte,
                       pause()/weiter()/aus(), ehrt SFX.enabled })();
```

---

## 3 · Datenmodell (JSDoc für `js/kj.js`)

Grundsätze, jeweils mit Anlass im Bestand:

- **Spieler über `uid`, nie über den Namen** — wie DDF/PIH (`uid = key ||
  'guest:'+i`, Anzeige über `rosterLabelFor`).
- **Alles in `kjState` ist JSON-fähig.** Timer-Griffe, laufende
  `setTimeout`s und AudioNodes liegen in Modulvariablen daneben. Dann
  braucht `resumeCopy(kjState, [])` und `makeUndo(…, [])` keine
  Ausnahmeliste, und niemand vergisst ein Feld (bei PIH/DDF steht
  `['timerInt']` an drei Stellen von Hand).
- **Zustand springt sofort aufs Ergebnis, Animation ist reine Darstellung.**
  Eine Figur, die fünf Felder läuft, steht in `kjState` sofort auf dem Ziel;
  die Darstellung bekommt `kjState.anim = { seq, art, … }` und spielt den Weg
  ab. Dadurch gibt es keinen gesicherten Zwischenstand „halb gelaufen", Undo
  und Fortsetzen landen immer auf einem ganzen Schritt.
- **Pause ist ein Merker, keine Phase.** `kjState.pause = true` lässt
  `phase` unverändert; nach „Weiter" geht es exakt dort weiter.

```js
/** @typedef {'start'|'muenzen'|'pech'|'ereignis'|'duell'|'laden'|'abstimmung'|'krone'} KjFeldTyp */

/** Ein Feld des Rundkurses. x/y in Einheiten der Brett-viewBox (0..1600 × 0..900),
 *  nicht in Prozent: der Laufweg wird als SVG-Pfad gebaut (Abschnitt 8).
 *  @typedef {{ typ: KjFeldTyp, x: number, y: number }} KjFeld */

/** @typedef {{
 *    layout: string,          // Schlüssel der Brettvorlage ('rund32' …)
 *    felder: KjFeld[],        // Index = Feldnummer, im Kreis
 *    krone: number,           // Feldnummer, auf dem das Kronenfeld gerade liegt
 *    kronePreis: number       // im Finale ggf. anders
 *  }} KjBrett */

/** @typedef {'doppel'|'dieb'|'schild'|'tausch'} KjGegenstandId
 *  Erweiterbar - wer einen neuen einbaut, trägt ihn HIER ein (BAUPLAN 3.10). */

/** @typedef {{
 *    id: KjGegenstandId, name: string, icon: string, preis: number,
 *    wann: 'vorWurf'|'passiv',   // vorWurf: wird mit dem Würfeln eingesetzt
 *    ziel: boolean,              // braucht einen Mitspieler als Ziel
 *    text: string                // eine Zeile für Handy und Anleitung
 *  }} KjGegenstandDef */

/** @typedef {{
 *    uid: string,            // key oder 'guest:i'
 *    key: string|null,       // Account-Schlüssel, null = Gast ohne Handy
 *    label: string,          // eindeutiger Anzeigename (rosterLabelFor)
 *    name: string, avatar: string|null,
 *    farbe: number,          // Index in KJ_SPIELERFARBEN (0..7), fest ab Start
 *    feld: number,           // Feldnummer
 *    muenzen: number, kronen: number,
 *    inventar: KjGegenstandId[],   // max. 3
 *    schild: boolean,              // aktiver Schild bis zum nächsten Treffer
 *    stat: { duelle: number, gewonnen: number, gekauft: number, gestohlen: number,
 *            spielSiege: number, gelaufen: number }   // für Bonuskronen
 *  }} KjSpieler */

/** Uhr ohne Intervall im Zustand: bis = Ablaufzeit (ms) solange sie läuft,
 *  rest = Restsekunden solange sie steht (Pause, gesichert).
 *  @typedef {{ dauer: number, bis: number|null, rest: number, um: boolean }} KjUhr */

/** Die gerade offene Handy-Eingabe (eine zur Zeit, Abschnitt 6).
 *  art wie kj/act/art in handy/HANDY.md 1.1.
 *  @typedef {{
 *    art: 'wurf'|'ziel'|'laden'|'krone'|'abstimmung'|'zahl'|'wahl'|'text'|'reaktion',
 *    runde: number,                 // nextRoundId = kj/act/round
 *    wer: string[],                 // uids, die antworten dürfen
 *    antworten: Record<string, any>,     // von den Handys (kj/act/a/<round>/<key>)
 *    hostAntworten: Record<string, any>, // "Für <Name> …" im GM-Panel (Entscheidung 2)
 *    dauer: number, ab: number|null,     // Frist; ab = Server-Zeit des Öffnens, null in Pause
 *    daten: any                     // art-spezifisch: Optionen, Frage, Grenzen
 *  }} KjEingabe */

/** @typedef {{
 *    key: string,                   // Schlüssel in KJ_SPIELE
 *    frage: any,                    // aus kjData gezogen
 *    platz: Record<string, number>|null,   // uid → Rang (1 = bester), nach Auswertung
 *    zeilen: any[]|null             // Auflösung für Leinwand und GM
 *  }} KjSpielRunde */

/** @typedef {'brett'|'wurf'|'zug'|'feld'|'spielIntro'|'spiel'|'spielAufloesung'
 *           |'rundenende'|'bonus'|'done'} KjPhase */

/** @typedef {{
 *    active: boolean,
 *    phase: KjPhase,
 *    feldSchritt: string|null,      // Unterphase im Feld: 'duellWahl','duellFrage',
 *                                   //  'laden','abstimmung','kroneAngebot','ereignis'
 *    runde: number, rundenZahl: number, finaleAb: number,
 *    spieler: KjSpieler[],
 *    brett: KjBrett,
 *    zugFolge: string[], zugIdx: number,   // Reihenfolge der Figuren dieser Runde
 *    wuerfe: Record<string, number[]>,     // uid → gewürfelte Augen (Doppelwürfel: 2)
 *    einsaetze: Record<string, { id: KjGegenstandId, ziel: string|null }>,
 *    feld: any,                     // Daten des gerade ausgeführten Feldes
 *    eingabe: KjEingabe|null,
 *    spiel: KjSpielRunde|null,
 *    gespielt: string[],            // Minispiel-Schlüssel, für Abwechslung
 *    gezogen: Record<string, number[]>,   // benutzte Fragen je Sorte
 *    log: { runde: number, text: string }[],   // Ereigniszeile, GM und Leinwand
 *    pause: boolean,
 *    uhr: KjUhr|null,
 *    anim: { seq: number, art: string, daten: any }|null,
 *    musik: boolean
 *  }} KjState */

/** Inhalte, die der Editor schreibt (localStorage 'kjData', Import/Export).
 *  @typedef {{
 *    schaetzfragen:  { q: string, a: number, einheit?: string }[],
 *    quizfragen:     { q: string, antworten: string[], richtig: number }[],
 *    mehrheitsfragen:{ q: string, optionen: string[] }[],
 *    duellfragen:    { q: string, a: string }[]
 *  }} KjData */
```

Ereigniskarten, Brettvorlagen, Gegenstände und Feldtypen sind **feste
Tabellen im Code**, nicht im Editor: sie sind Spielregel, nicht Inhalt, und
ein Import darf die Regel nicht verändern. Welche Fragensorten es am Ende
gibt, hängt von den Minispielen ab (Agent „minispiele") — `KjData` wird dann
angepasst, die Form `{ sorte: Eintrag[] }` bleibt.

### 3.4 Schnittstelle eines Minispiels

```js
/** @typedef {{
 *    key: string, name: string, icon: string,
 *    sorte: keyof KjData | null,      // woraus es eine Frage zieht, null = keine
 *    eingabe: 'zahl'|'wahl'|'text'|'gebot'|'ziel',
 *    vorbereiten(s: KjState): any,    // Frage ziehen, Optionen bauen → spiel.frage
 *    handy(frage: any): any,          // was in buzzer/kj/act/opt steht (KEINE Lösung!)
 *    auswerten(frage: any, antworten: Record<string, any>, s: KjState)
 *              : { platz: Record<string, number>, zeilen: any[] },
 *    buehne(sr: KjSpielRunde, phase: KjPhase): string,   // Markup für #kj-stage
 *    gm(sr: KjSpielRunde): string,                       // Lösung IMMER sichtbar
 *    anleitung: string                                   // eine Folie
 *  }} KjSpiel */
```

`handy()` liefert nie die Lösung — `buzzer/kj/act` ist offen lesbar
(`database.rules.json`: `.read: true`).

---

## 4 · Ablauf-Automat (Kurzform)

Jede Aktion prüft ihre Phase zuerst und sichert den Undo-Stand erst **nach**
der Wache (BAUPLAN 3.4). Ein Doppeltipp aus GM-Fenster und Gamepad ruft
dieselbe Funktion zweimal — die zweite prallt an der Phase ab.

```
brett ──kjWurfOeffnen──▶ wurf ──alle da / Host "Auflösen"──▶ zug
zug: je Figur in zugFolge: laufen (anim) → feld (feldSchritt …) → nächste
     letzte Figur fertig ──▶ spielIntro ──▶ spiel ──▶ spielAufloesung
spielAufloesung ──▶ rundenende ──(runde < rundenZahl)──▶ brett
                                 └─(letzte Runde)──▶ bonus ──▶ done
Querschnitt: pause (Merker), Undo nur in brett/zug-zwischen-Figuren/
             rundenende, nicht während offener Handy-Eingabe.
```

Ein einziger Vorwärts-Knopf im GM-Panel (`kjWeiter()`) schaltet je nach
Phase/Feldschritt weiter; Sonderknöpfe nur dort, wo der Host wirklich
entscheidet (Duell-Urteil, Krone kaufen ja/nein für Gäste, Zeit neu).
Das hält das Gamepad bedienbar: ein großer Goldknopf.

---

## 5 · Die elf Anmeldungen — konkret, mit heutigen Zeilen

| # | Datei → Stelle (heute) | Eintrag |
|---|---|---|
| 1 | `index.html:880–882` (Skript-Tags `pih.js`, `tp.js`, `resume.js`) | vier Tags aus Abschnitt 1 zwischen `tp.js` (881) und `resume.js` (882) |
| 2 | `index.html:684` (nach dem PIH-Spiel-Screen `670–682`, vor `<!-- EIGENES INTRO - EDITOR -->`) | `kj-setup-screen`, `kj-edit-screen` (`class="screen wide-editor"`), `kj-screen` |
| 3 | `index.html:137–141` (PIH-Menükachel) | Kachel danach: `onclick="showScreen('kj-setup-screen')"`, `<div class="menu-card-icon" data-game="kj">`; im Setup-Screen `<div class="intro-slot" id="kj-intro-slot">` (Vorbild `index.html:643`) |
| 4 | `js/core.js:560` `logoIconMarkup()`, neuer `case 'kj':` nach `case 'pih'` (596) | Krone als 80×80-SVG mit `url(#goldGrad)` — `gameCardIcon` (698) ersetzt die ID dann selbst |
| 5 | `js/core.js:950` `showScreen()` | nach Z. 967: `if (id === 'kj-edit-screen') renderKjEditor();` und `if (id === 'kj-setup-screen') { kjLoadSettings(); renderRosterInputs('kj'); ensureRosterConnected('kj'); }`; Logo-Zweig nach Z. 1010 (TP-Zweig, vor dem `else` in 1011) `else if (id.startsWith('kj-')) renderLogo('KRONEN', 'JAGD', 22, 'kj');`; `kj-setup-screen`,`kj-edit-screen` in `bigLogo` (1015) |
| 6 | `js/intro.js:2478` `INTRO_SLOTS` | `'kj-setup-screen': 'kj-intro-slot',` |
| 7 | `js/feud.js:884` `BOARD_PUBLIC_SCREENS` | **nur** `'kj-screen'` (Z. 887 dazu) |
| 8 | `js/feud.js:1272` `updateGamemaster()` | nach 1293: `if (kjState.active) return updateGamemasterKj();` — und nach 1299: `if (screenActive('kj-screen')) return updateGamemasterKj();` (sonst hängt das Panel nach `kjFinish` auf dem letzten Knopf, Anlass steht im Kommentar 1294–1297) |
| 9 | `js/feud.js:2045` `updateGMBar()` | nach dem WWDS-Zweig (2062–2065): `if (kjState.active) { bar.innerHTML = '<span class="gm-label">Kronenjagd</span>' + kjGmControlsHtml(''); return; }`. DDF und PIH haben hier keinen Zweig (geprüft) — die Leiste geht bei ihnen nie auf, weil das Öffnen in `handleLogoClick()` (Z. 2190–2195) nur Feud/Jeopardy/WWM kennt. Für KJ empfohlen: `kjActive` dort aufnehmen, damit der Host auch ohne GM-Fenster weiterkommt |
| 10 | `js/buzzer.js:742` `GM_REMOTE_ALLOWED_FNS` | Block `// Kronenjagd` nach Z. 763 (Ende TP-Block; PIH 760–761): `kjWeiter, kjWurfOeffnen, kjAufloesen, kjPause, kjFortsetzen, kjUndo, kjQuit, kjHostEingabe, kjDuellUrteil, kjKroneKaufen, kjSpielUeberspringen, kjUhrNeu, kjMusik` — endgültige Liste beim Bau per `grep -o "pfx}kj[A-Za-z]*\|opener\.kj[A-Za-z]*" js/kj*.js` abgleichen (Anlass im Kommentar 764–767) |
| 11 | `js/roster.js:13` `ROSTERS` | `kj: { lobby: 'kj-setup-lobby', inputs: 'kj-player-inputs', screen: 'kj-setup-screen' },` |

**Was die elf nicht abdecken, aber nötig ist** (das sind die Stellen, die
bei PIH nachträglich auffielen):

| Datei → Stelle | Eintrag |
|---|---|
| `js/resume.js` | fünf Stellen, Abschnitt 7 |
| `js/buzzer.js:80` `RUNDEN_ZU` | `'kj/act/active': false, 'kj/stand/aktiv': false, 'kj/stand/pause': false` — sonst hält ein beim Neuladen offener KJ-Kanal (oder eine stehen gebliebene Pause) die Handys in der nächsten Show fest (Anlass im Kommentar davor, Z. 77 „Sony hat gedreht") |
| `js/buzzer.js:356` `contextTeamNames` | nichts: ohne Eintrag fällt `kj` auf die Turnier-Teams zurück — genau richtig für eine teamlose Show |
| `buzzer/index.html:18–22` | `<script src="kj.js" defer>`? — **nein, ohne `defer`, am Ende nach dem Inline-Block** (Z. 1684: zwischen `</script>` und `</body>`), damit `ref`, `acc`, `refreshRoot` schon stehen |
| `buzzer/index.html:1126` `refreshRoot` | ein Haken vor dem Schätz-Zweig (Z. 1137): `if (typeof kjHandyVorrang === 'function' && kjHandyVorrang()) return;` |
| `.github/workflows/pages.yml:41–45` | Cache-Buster für `buzzer/kj.js` (Abschnitt 9) |
| `styles.css` | eigener Abschnitt `/* ── KRONENJAGD ── */`, Flächen nur über `var(--tile, …)`, `var(--brd-surface, …)` (Doku `styles.css:75–101`); **keine** Regeln je Richtung, wenn es sich vermeiden lässt — PIH hat heute über 200 Zeilen je-Richtung-Regeln in `styles.css` |
| `CLAUDE.md` „Struktur", BAUPLAN 0 („sieben Shows", „14 Dateien") | Zahlen und Liste nachziehen |

### Turnier (`js/tournament.js`)

| Stelle (heute) | Eintrag |
|---|---|
| `TOURNAMENT_GAMES` 111–134 | `'Kronenjagd': { setup:'kj-setup-screen', start:'startKj', lobby:null, roster:true, import:'importKj', info:() => \`${kjFragenZahl()} Fragen\` }` — `roster:true` zwingt den Halt im Setup (Anlass Kommentar 97–109) |
| `TOURNAMENT_AUTO_RESULT` 150–152 | **nicht** eintragen: teamlos, meldet über `tournamentReportTeamless` wie PIH |
| `TOURNAMENT_DEFAULT_WEIGHTS` 462–465 | `'Kronenjagd': 2` (60–90 min, länger als jede andere Show) |
| `tournamentGameIcon()` 159–167 | `if (name === 'Kronenjagd') return '👑';` |
| `<option>` im Spielplan-Formular — steht in **tournament.js:660–667**, nicht in index.html | `<option>Kronenjagd</option>` vor „Sonstiges" |
| `kjFinish()` | `tournamentReportTeamless('Kronenjagd', kjState.spieler, p => p.kronen, fieldVal('kj-tour-mode'))` und `tournamentEndButtonHtml(pfx)` im Endzustand |

Wertung fürs Turnier: **Kronen**, nicht Kronen×100+Münzen — die Summe je
Team würde sonst von Münzständen dominiert. Setup-Feld `kj-tour-mode`
(Team-Summe / bester Einzelspieler) wie `pih-tour-mode` (`index.html:617`).
Wie die Wertung genau aussieht, entscheidet der Regel-Agent; die Stelle ist
die eine Zeile in `kjFinish`.

---

## 6 · Handy-Kanäle (Entscheidung 1 und 2; Einzelheiten `handy/HANDY.md`)

**Vier Knoten unter `buzzer/kj/`**, das Handy hört gezielt auf jeden
einzeln, nie auf `buzzer/kj` als Ganzes (BAUPLAN 3.6):

| Pfad | Wer schreibt | Was |
|---|---|---|
| `kj/stand` | Host (`update`) | `{ aktiv, runde, max, finale, pause, phase }` — `pause:true` schlägt auf jedem Handy alles |
| `kj/leute` | Host, einmal je Spielstart / Host-Reload | `{ <key>: { n, a, c } }`, `c` = Index in `KJ_SPIELERFARBEN` |
| `kj/p/<key>` | Host (`update`) | nur fürs eigene Handy: Münzen, Kronen, Inventar, Feld, Platz, letzter Wurf |
| `kj/act` | Host (`set`, immer ganz) | die **eine** offene Eingabe: `{ active, round, art, wer, titel, info, opt, max, dauer, ab, a:null }` |
| `kj/act/a/<round>/<key>` | **nur das eine Handy**, per `transaction` (einmal schreiben) | die Antwort |

Host-Seite: `makeRoundChannel('buzzer/kj/act', 'a', cb)`,
`round = nextRoundId(…)`. Warum **ein** Eingabe-Kanal statt einer je
Interaktion: im Ablauf ist immer nur eine Eingabe offen (Würfeln — Feld —
Minispiel folgen nacheinander). Ein Kanal heißt ein Listener, ein
`RUNDEN_ZU`-Eintrag, eine Rundennummer-Logik auf dem Handy.
**Gegenstand-Einsatz reist mit dem Wurf** (`art:'wurf'`, Antwort
`{ wurf:true, gegenstand, ziel }`) — sonst bei 8 Spielern zwei Wartephasen
pro Runde. Minispiele und Abstimmungen sind weitere `art`-Werte.

**Der Host würfelt, das Handy tippt nur.** Die Augen zieht der Host beim
Eingang des Tipps und schreibt sie nach `kj/p/<key>/w`. Ein Handy, das
selbst würfelt, wäre offen beschreibbar und damit fälschbar.

### Frist, Stellvertretung, Standardantwort (Entscheidung 2)

- Jede Eingabe hat eine Frist: `act.dauer` (ms) ab `act.ab`
  (`ServerValue.TIMESTAMP`). Pause setzt `ab:null` und merkt den Rest;
  Fortsetzen schreibt `act` mit **derselben** `round` und neuem `ab`
  neu (keine neue Runde, sonst verlieren die Handys ihre Eingabe).
- Bis zum Ablauf zeigt das GM-Panel je fehlendem Spieler „Für <Name> …“
  (`kjHostEingabe(uid, wert)`, Vorbild `pihHostBidValue`,
  `js/pih.js:1039`). Die Host-Antwort landet in `eingabe.hostAntworten`
  und schlägt eine später eintreffende Handy-Antwort desselben Spielers
  nicht — wer zuerst da ist, zählt; der Host sieht, was gilt.
- Bei Ablauf (Host-Uhr, `kjAblaufTimer`) füllt `kjFristAus()` alle
  Fehlenden mit `KJ_STANDARDANTWORT[art]`:

| `art` | Standardantwort |
|---|---|
| `wurf` | würfeln, kein Gegenstand |
| `ziel`, `laden`, `krone` | nichts (kein Ziel → Feld verfällt, kein Kauf) |
| `abstimmung` | keine Stimme |
| `zahl`, `wahl`, `text`, `reaktion` (Minispiel) | letzter Platz |

- Gäste ohne Handy sind derselbe Fall von Anfang an: für sie zeigt das GM
  die Eingabe sofort. Knopf „für alle Gäste würfeln“. Das Setup zählt und
  warnt („3 von 7 ohne Handy“).

Wer-zuerst-Fälle (z. B. „schnellster Finger“): `transaction` wie
`tpspin/by` — `fbshared.js:70` kann das schon für `ablauf.js`.

Beitrittssperre: **keine** `lockBuzzerJoins` — PIH und DDF sperren auch
nicht; wer mitspielt, steht in `kj/leute` und `act.wer`. Ein nicht
beteiligtes Handy sieht `act.info` bzw. `screen-wait`.

**Handy-Vorrang** (`buzzer/kj.js`): `kjHandyVorrang()` liefert `true`, wenn
`kj/stand/pause` steht (Pausenbild, schlägt alles) oder eine KJ-Eingabe für
mich offen ist; dann hat sie den Screen gesetzt. Sonst `false`, und
`refreshRoot` macht weiter wie heute — die übrigen Shows bleiben unberührt.

`excluded: {}`-Falle (BAUPLAN 3.6): leere Listen als `null` schreiben, z. B.
`wer: keys.length ? keys : null`.

---

## 7 · Fortsetzen nach Neuladen (`js/resume.js`)

| Stelle (heute) | Eintrag |
|---|---|
| `resumeCurrentShow()` 38–48 | `if (kjState.active) return 'kj';` vor der Feud-Zeile |
| `resumeSave()` 79–85 | `if (show === 'kj') d.state = resumeCopy(kjState, []);` — keine Ausnahmen nötig (Abschnitt 3) |
| `resumeOffer()` 100–101 | `kj:'Kronenjagd'` in `namen` |
| `resumeGame()` nach dem PIH-Zweig 200–205 | Zweig `d.show === 'kj'` (unten) |
| `gmQuitShow()` 236–252 | `else if (show === 'kj') kjQuit();` und `kjState.active = false;` |

**Was gesichert wird:** der ganze `kjState` — Spieler, Münzen, Kronen,
Inventar, Brett samt Kronenfeld, Runde, Zugfolge und -index, gezogene
Fragen, gespielte Minispiele, Log. Ein KJ-Stand ist klein (geschätzt
< 30 KB bei 8 Spielern), die 5-MB-Grenze von localStorage spielt keine
Rolle.

**Was nicht gesichert wird / zurückfällt:**

| gesichert in Phase | nach dem Fortsetzen |
|---|---|
| `wurf` (Eingabe offen) | `brett`, `wuerfe`/`einsaetze` leer, Host öffnet neu. Schon eingesetzte Gegenstände sind nicht verbraucht (Verbrauch erst beim Auflösen buchen!) |
| `feld` mit offener Eingabe (Duell-Wahl, Abstimmung, Laden) | derselbe `feldSchritt` **vor** dem Öffnen, `eingabe = null` |
| `spiel` (Eingabe offen) | `spielIntro`, dieselbe Frage (`spiel.frage` bleibt), Antworten leer |
| alle anderen | unverändert |
| laufende Uhr | `uhr.bis` → `null`, `uhr.rest = uhr.dauer` (Zeit läuft beim Neuöffnen frisch) |
| `anim` | `null` — Figuren stehen auf ihrem Feld (stand ja schon im Zustand) |

Danach **`kjState.pause = true`**: das Spiel kommt pausiert zurück, Beamer
zeigt die Pausenkarte, Handys das Pausenbild, der Host drückt „Weiter",
wenn er sortiert ist. Das ist dieselbe Mechanik wie die Pause, kein
Sonderweg — und nach F5 wird automatisch fortgesetzt (`resume.js:270ff`,
Anweisung David 2026-10-13), da ist ein Halt ehrlicher als ein Spiel, das
ungefragt weiterläuft.

```js
if (d.show === 'kj'){
  Object.assign(kjState, s);
  kjNachNeuladen();          // Rückfall-Tabelle oben + pause=true + anim=null
  activeBuzzerContext = 'kj';
  feudBuzzConnect();
  showScreen('kj-screen');
  kjStandSenden();           // Handys bekommen Stand und Pause
  renderKj();
}
```

Undo-Stapel wird beim Fortsetzen geleert (`kjUndoStack.reset()`); er lag
nur im Speicher.

---

## 8 · Pause, Uhr, Animation, Ton

### Pause

`kjPause()` — erlaubt in jeder Phase außer `done` und solange keine Show
läuft; Wache: `if (!kjState.active || kjState.pause) return;`.

1. `kjState.pause = true`; Uhr einfrieren: `uhr.rest = max(0,
   ceil((uhr.bis - now)/1000))`, `uhr.bis = null`, `clearInterval(kjUhrInt)`.
2. Ablauf-Kette anhalten: jeder geplante Schritt (`kjAblaufTimer`, z. B.
   „nächste Figur läuft in 1,2 s") prüft beim Feuern `kjState.pause` und
   parkt sich, statt weiterzumachen (`kjGeparkt = fn`). Kein Abbrechen nötig.
3. Leinwand: Klasse `kj-pausiert` an `#kj-screen` → CSS
   `#kj-screen.kj-pausiert * { animation-play-state: paused }`, darüber die
   Pausenkarte (Zwischenstand) als Teil von `kj-screen` — der Spiegel trägt
   beides zum Beamer, kein Eigenskript nötig.
4. Handys: `kj/stand/pause = true` → Vorrang-Bildschirm „Pause".
   Eingaben werden auf dem Handy gesperrt; was in der Sekunde davor noch
   ankommt, zählt (der Host schließt nicht).
5. Ton: `KjTon.pause()` (Musik ausblenden, nicht stoppen).
6. `updateGamemaster()` — GM zeigt nur noch „▶ Weiter" und „Beenden".

`kjFortsetzen()` spiegelt das: `uhr.bis = now + rest*1000`, Intervall neu,
geparkten Schritt ausführen, Klasse weg, `kj/stand/pause = false`,
`KjTon.weiter()`. Handys bekommen die neue Frist über `kj/act` (`ab` neu)
mit derselben `round` (keine neue Runde, sonst verlieren sie ihre Eingabe).

**Warum eine eigene Uhr statt `startRoundClock`** (`core.js:93`): die setzt
bei jedem Start auf `roundTime` zurück und zählt im Zustand hoch; einfrieren
und mit Rest weiterlaufen kann sie nicht. Sie bleibt unverändert für
DDF/PIH. Die KJ-Uhr rechnet gegen eine Ablaufzeit (`bis`) statt zu zählen —
ein gedrosseltes Hintergrundfenster verliert damit keine Sekunden. Im
GM-Panel steht keine Sekundenzahl (das Gamepad lädt bei jeder Änderung neu,
Kommentar `core.js:107–108`), nur „läuft / steht / um".

### Figuren laufen — CSS, kein Eigenskript

Brett als SVG mit fester `viewBox="0 0 1600 900"` (skaliert von selbst, auf
Host und Beamer gleich, obwohl die Fenster verschieden groß sind). Eine
Figur bekommt **einen** Schreibvorgang: `style="offset-path:path('M…L…L…');
--n:5"` plus Klasse `kj-lauf`; `@keyframes` laufen `offset-distance`
0→100 % in `calc(var(--n) * 320ms)` mit `steps()`-artiger Hüpf-Ebene am
inneren Element. Das ist BAUPLAN 4.8 wörtlich: Taktung als Variable, CSS
spielt, der Spiegel überträgt ein Attribut, nicht 60 pro Sekunde.

**Ungeprüft:** `offset-path` auf SVG-Kindern mit Pfadkoordinaten in
viewBox-Einheiten. Der Animations-Agent soll es im Prototyp messen.
Rückfall, falls es nicht trägt: HTML-Ebene über dem SVG, Felder in
`left/top` in `%`, Schritt für Schritt umsetzen (je Feld ein Schreibvorgang,
`transition: left .28s, top .28s`) — läuft ebenfalls über den Spiegel,
hängt aber am `requestAnimationFrame` des Hauptfensters.

### Musik und Effekte

- Ton spielt **nur der Host-Rechner** (Lautsprecher hängen dort; der Beamer
  führt keinen Code aus).
- `js/kj-ton.js` mit eigenem `AudioContext` wie die Film-Intros
  (`js/intro.js:550–562`) — `SFX` (`core.js:340`) hat keinen Musikweg und
  soll keinen bekommen. Kurze Standardtöne (Münze, falsch, Punkt) weiter über
  `SFX.point()/wrong()/correct()/tick()/fanfare()`.
- Gestartet nach der ersten Nutzergeste (Klick „Spiel starten" reicht).
- Ehrt `SFX.enabled` (globaler Ton-Schalter) **und** einen eigenen
  Musik-Schalter `kjState.musik` im GM-Panel.
- `prefers-reduced-motion` betrifft den Ton nicht.
- Pause/Fortsetzen/Beenden rufen `KjTon.pause/weiter/aus`; `kjQuit` und
  `gmQuitShow` müssen `KjTon.aus()` treffen, sonst spielt die Musik im Menü
  weiter.

### Beamer-Eigenskript — erst in der letzten Scheibe, und nur wenn nötig

Pflicht ist es nicht: Brett, Figuren, Würfel, Pausenkarte gehen über CSS und
Spiegel. Für **große Momente** (Krone gekauft, Siegerehrung) kann ein
`mainscreen/kronenjagd.js` nach dem Muster `buehne.js` kommen: Auslöser ist
ein gespiegeltes Element mit `data-*` (z. B. `#kj-moment[data-art="krone"]
[data-seq="17"]`), eigene Elemente mit `data-nur-beamer`, zwei Frames
warten, `prefers-reduced-motion` → nichts. Eingebunden in
`mainscreen/index.html` nach Z. 70 (`buehne.js`).

---

## 9 · Deploy: Cache-Buster (`.github/workflows/pages.yml`)

Heute (Z. 38–45) bekommen `?v=` nur `js/*.js` und `styles.css` in
`index.html` und **`aufdecken.js`** in `mainscreen/index.html`.

- **Befund nebenbei:** `mainscreen/buehne.js` fehlt dort (Z. 43 nennt nur
  `aufdecken\.js`). Eine Änderung an `buehne.js` bleibt bei Besuchern mit
  Cache hängen. Nicht Teil dieses Auftrags, aber beim KJ-Einbau mit
  erledigen, weil dieselbe Zeile angefasst wird:
  `sed -i -E "s#(src=\"(aufdecken|buehne|kronenjagd)\.js)\"#\1?v=$V\"#g" mainscreen/index.html`
- Neu für `buzzer/kj.js`:
  `sed -i -E "s#(src=\"kj\.js)\"#\1?v=$V\"#g" buzzer/index.html`
  — ohne das lädt ein Handy, das die Seite gestern offen hatte, die alte
  Handy-Logik zur neuen Host-Logik. Genau dieser Fall wäre am Abend nicht zu
  erkennen.
- `tools/kronenjagd/` wird **mit** ausgeliefert (die Zeile `rm -rf` in
  Z. 52 nimmt nur `tools/shots tools/reactbits` heraus). Die Prototypen
  laufen dann live unter `/tools/kronenjagd/…`; schadet nicht, kostet aber
  Upload. Nach dem Einbau entweder entfernen oder in die `rm`-Zeile.

---

## 10 · Prüfwerkzeuge

### `tools/gemeinsam/aufbau.js` (Zustände, Vorbild `pih`, Z. 246–268)

Gemeinsamer Vorspann (in jede Funktion kopieren — `shots.js` gibt nur den
Rumpf in den Browser, Kommentar Z. 323–329; Aliase erlaubt, Aufrufe nicht):

```js
allPlayers = ['Anna','Bert','Carla','Dieter','Eva','Frank','Gina','Hugo']
  .map((name, i) => ({ key: 'p' + i, name, avatar: '🦊', color: '#E8453C' }));
Object.assign(roster('kj'), { selected: new Set(allPlayers.map(p => p.key)), guests: [], seeded: true });
const mr = Math.random; Math.random = () => 0; startKj(); Math.random = mr;
document.querySelectorAll('.intro-overlay,.black-backdrop,.welcome-overlay').forEach(e => e.remove());
showScreen('kj-screen');
```

| Schlüssel | Zustand | Beamer? |
|---|---|---|
| `edit-kj` | `showScreen('kj-edit-screen')` | Host (`HOST_SEITEN`) |
| `kj` | Runde 3, Figuren verteilt, Kronenfeld sichtbar, Stand-Leiste mit 8 Spielern | ja |
| `kj-wurf` | Würfelphase, 5 von 8 haben getippt | ja |
| `kj-feld` | Feldkarte „Abstimmung" offen | ja |
| `kj-spiel` | Minispiel-Auflösung mit Platzierung und Münzen | ja |
| `kj-pause` | Pausenkarte mit Zwischenstand | ja |
| `kj-ende` | Siegerehrung | ja |
| `gm-kj` | Alias auf `kj`, GM-Panel abgelichtet (in `GM_SHOWS` aufnehmen) | Host |

### `tools/shots/shots.js`

- `ALLE_SHOWS` (Z. 52): die Schlüssel oben anhängen.
- `HOST_SEITEN` (Z. 48): `edit-kj`, `gm-kj`.
- `GM_SHOWS` (Z. 50): `gm-kj`.
- Handy-Zustände `buzzer-kj-wurf`, `buzzer-kj-wahl`, `buzzer-kj-pause`:
  eigene Zweige in `handySeite()` (Z. 118–143) — sie setzen per `__fbSet`
  die Knoten `kj/stand`, `kj/act`, `kj/p/<key>` statt Screens von Hand, damit der echte
  Vorrang-Weg in `refreshRoot` mitgeprüft wird (BAUPLAN 5.1, zweite Regel).

### `tools/durchgang/index.html`

`ZUSTAENDE` (Z. 306–347): je eine Zeile für die Beamer-Zustände und
`edit-kj`, dritte Spalte `1` (neu gebaut, Vorauswahl), z. B.
`['kj', 'Kronenjagd — Brett', 1, 'neu']`. `gm-kj` zusätzlich in
`GM_ZUSTAENDE` (Z. 349). Die Handy-Zustände fehlen dort wie bei den
anderen Shows (CLAUDE.md, „Nicht dabei").

### `tools/shots/ablauf.js`

Sechste Show nach „Show 5: Der Preis ist heiss" (Z. 286): Host startet KJ
mit 3 Handys, alle tippen Würfeln, eine Figur trifft ein Abstimmungsfeld,
ein Minispiel, Pause → Handys zeigen Pause, Weiter, F5 am Host mitten in der
Würfelphase → kommt pausiert zurück, Handys bekommen neue `round`,
Beenden → `kj/active` false. Danach muss die nächste Show (Feud) die Handys
in der Lobby finden (Gegenprobe zu `RUNDEN_ZU`).

---

## 11 · Bauplan in neun Scheiben

Jede Scheibe ist allein committbar, hinterlässt eine startbare Show und hat
einen eigenen HANDOFF-Eintrag. Pflicht in jeder: `node check.js`; ab
Scheibe 2 `node check.js --types`. „Gegenprobe" heißt: der Test wäre mit
dem Fehler rot geworden (BAUPLAN 5.1).

### S1 · Skelett und Anmeldungen

- `js/kj.js` mit Kopf, Typen, `kjData`, `kjState`, `startKj`, `kjQuit`,
  Intro/Anleitung (Platzhalter-Folien), GM-Panel mit „Weiter" und „Beenden";
  `js/kj-ui.js` mit `renderKj` (statisches Brett aus einer Vorlage, Figuren
  auf Start).
- Alle elf Anmeldungen, Logo-Icon, `resume.js`-Einträge (Zustand nur
  sichern/laden), `RUNDEN_ZU`.
- Prüfen: Start ohne Teilnehmer → Meldung, **kein** Popout. Menükachel,
  Logo, Intro → Anleitung → Titel → `kj-screen`, auch vom GM-Fenster aus
  weitergeklickt. Zuschauerfenster zeigt Setup und Editor **nicht**.
  `aufbau.js` `kj` + `shots.js --shows kj --themes Studio,E,D` ohne Befund.

### S2 · Brett, Würfeln durch den Host, Laufen, einfache Felder

- Automat `brett → wurf → zug → rundenende`, Würfeln per GM-Knopf (alle auf
  einmal, Host zieht), Figuren laufen (CSS-Weg aus Abschnitt 8), Felder
  Münzen+/Pech−/Start, Kronenfeld kaufen/ablehnen über GM, Kronenfeld
  springt weiter, Rundenzähler, `kjFinish` mit Endstand.
- Undo (`makeUndo`, Sicherung **nach** der Wache), `resume.js` voll
  (Rückfall-Tabelle).
- Prüfen: komplette Runde mit 8 Spielern nur über GM; jeden Knopf doppelt
  gedrückt → kein zweiter Schritt; Undo an jeder Stelle ändert sichtbar
  etwas; F5 mitten im Zug → Figuren auf ihren Feldern, Phase stimmt.
  Spiel ist ab hier **ohne Handys** spielbar.

### S3 · Pause und Uhr

- `kjPause/kjFortsetzen`, KJ-Uhr mit `bis/rest`, geparkte Ablaufschritte,
  Pausenkarte, `kj-pausiert`, Fortsetzen nach F5 = pausiert.
- Prüfen: Pause mitten im Laufen einer Figur → Animation steht auf der
  Leinwand, nächste Figur startet nicht; Pause bei 12 s Rest → nach 1 min
  Weiter → 12 s, nicht 0; Pause → Beenden → Menü ohne Reste.
  `shots` `kj-pause`.

### S4 · Handy-Grundkanal

- `kj/stand`, `kj/leute`, `kj/p/<key>`, `kj/act` (Host), `buzzer/kj.js` mit Würfeln-Tippen,
  Stand-/Inventaranzeige, Pausenbild; Haken in `refreshRoot`; Script-Tag;
  Frist mit Standardantwort und „Für <Name> …“ im GM (Entscheidung 2).
- Prüfen: `ablauf.js` (Teil Würfeln, Pause, F5 Host, Beenden →
  Folgeshow in der Lobby); `geraete.js` mit iPhone/WebKit für das Tippen;
  Handy neu laden mitten in der Würfelphase → kann noch tippen;
  `shots` `buzzer-kj-wurf`, `buzzer-kj-pause` in allen Richtungen.

### S5 · Felder mit Handy-Entscheidung

- Duell (Ziel wählen am Handy, 1:1-Schnellfrage, Host urteilt),
  Abstimmung (geheim, Vorbild `ddfBeginVote`), Laden (Kauf am Handy),
  Ereigniskarten.
- Prüfen: Duell gegen Gast ohne Handy; Abstimmung mit Gleichstand;
  Laden mit vollem Inventar (4. Gegenstand abgelehnt); Undo nach jedem
  Feldtyp. `shots` `kj-feld`.

### S6 · Gegenstände

- Inventar max. 3, Einsatz mit dem Würfeln, Effekte Doppelwürfel, Dieb,
  Schild, Platztausch; Verbrauch erst beim Auflösen buchen.
- Prüfen: Dieb gegen Schild; Tausch mit jemandem, der gerade selbst
  tauscht; F5 nach Einsatz, vor Auflösen → Gegenstand noch da.

### S7 · Minispiele

- `js/kj-spiele.js` mit Register und den ersten drei Minispielen (Vorschlag:
  Schätzen, Mehrheit raten, Schnellquiz), Platzierung → Münzen, dann die
  übrigen.
- Prüfen: jedes Minispiel einmal mit 3 Handys + 1 Gast; Gleichstand in der
  Platzierung; Minispiel ohne passende Fragen → wird übersprungen, nicht
  hängen. `shots` `kj-spiel`.

### S8 · Editor, Finale, Siegerehrung, Turnier

- Editor (Tabs je Fragensorte, Bulk, `readJsonFile`-Import, Export),
  Finale ab `rundenZahl-2` mit verschärften Regeln, Bonuskronen,
  Siegerehrung, Turnier-Anmeldung (Abschnitt 5).
- Prüfen: Import einer kaputten Datei → lesbare Meldung; Turnier gestartet
  → Halt im Setup (roster) → Ergebnis eingetragen, Stand stimmt; 400 px
  Breite im Editor ohne Querüberlauf. `shots` `edit-kj`, `kj-ende`.

### S9 · Ton, große Momente, Gesamtabnahme

- `js/kj-ton.js`, Musik-Schalter; optional `mainscreen/kronenjagd.js`;
  Cache-Buster in `pages.yml` (samt `buehne.js`-Nachtrag); `durchgang`-
  Einträge; `CLAUDE.md`/`BAUPLAN.md` nachziehen.
- Prüfen: `/design-pruefung` voll (alle Richtungen, `--reduced`,
  `--vergleich` Studio-Blau = 0 Abweichungen); ganze Show 12 Runden am
  Stück mit Uhr messen (Ziel 60–90 min, hochgerechnet aus 3 Runden);
  Konsole leer; nach Deploy `curl` auf `buzzer/kj.js?v=…` = 200.

---

## 12 · Fallstricke, die beim Lesen aufgefallen sind

1. **`updateGMBar` hat für DDF/PIH keinen Zweig** (`feud.js:2045–2170`),
   obwohl BAUPLAN 2.3 #9 ihn verlangt — die Leiste öffnet sich für sie
   nie (`handleLogoClick`, `feud.js:2190–2195`). Für KJ nicht abschreiben, sondern einbauen.
2. **`buehne.js` fehlt im Cache-Buster** (`pages.yml:43`).
3. **Globales `querySelector` trifft fremde Screens** (BAUPLAN 5.1) — in
   `kj-ui.js` immer von `#kj-screen` aus suchen; das Brett-SVG hat feste
   IDs nur einmal im Dokument.
4. **Gradient-IDs im Brett-SVG** müssen je Rendern eindeutig sein oder in
   `<defs>` einmalig außerhalb liegen — sonst trifft `url(#…)` das erste
   Vorkommen (Anlass `core.js:701–704`).
5. **Teamfarben sind belegt** (BAUPLAN 4.4: 0 rot, 1 blau, 2 grün).
   Entschieden (BRIEF 3): `KJ_SPIELERFARBEN` übernimmt sie bewusst als
   Plätze 0–2. Im Turnier deshalb Spieler nie nur über die Farbe einem Team
   zuordnen — Name/Figurnummer steht immer dabei.
6. **`excluded: {}` schreibt Firebase nicht** — leere Listen als `null`.
7. **Handy-Code ist für `check.js` unsichtbar.** Umbenennungen in
   `buzzer/kj.js` fallen nur in `geraete.js`/`ablauf.js` auf.

---

## Ergebnis dieses Agents

**Fertig:** dieser Einbauplan — Dateischnitt mit Begründung, Ladereihenfolge,
Datenmodell als JSDoc, Automat, elf Anmeldungen plus die zusätzlich nötigen
Stellen mit heutigen Zeilennummern, Turnier, Fortsetzen, Pause/Uhr, Ton,
Beamer-Skript, Cache-Buster, Prüfwerkzeuge, neun Scheiben mit Prüfschritten.

**Offen / ungeprüft:**
- `offset-path` auf SVG-Kindern in viewBox-Einheiten — nur gelesen, nicht
  im Browser gemessen; Rückfallweg steht in Abschnitt 8.
- Die Zeilengrößen in Abschnitt 1 sind Hochrechnungen aus DDF/PIH, nicht
  gemessen.
- Welche Fragensorten, Gegenstände, Minispiele und Feldregeln es am Ende
  gibt, kommt von den anderen Agents; `KjData`, `KjGegenstandId` und das
  GM-Allowlist-Set sind entsprechend nachzuziehen.
- Kanalform: erledigt, Entscheidung 1 (Abschnitt 0 und 6).
- Zeilennummern der elf Anmeldungen am 2026-12-19 per `grep` gegen
  `origin/master` = `504e6b9` geprüft; korrigiert: #5 Logo-Zweig 1010,
  #9 `handleLogoClick` 2190–2195, #10 nach 763 / Kommentar 764–767,
  `RUNDEN_ZU` 80, `refreshRoot` 1126.

**Empfehlung für den Einbau:** Scheiben S1–S3 zuerst und am Stück — danach
ist die Show ohne einzigen Handy-Code spielbar und pausierbar, und jede
weitere Scheibe (Handy, Felder, Gegenstände, Minispiele) hängt sich an
einen funktionierenden Automaten statt an einen halben.
