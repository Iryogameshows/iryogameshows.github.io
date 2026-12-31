# Iryo Gameshows

> ## ⛔ VOR JEDEM ABSENDEN PRÜFEN
>
> **Beginnt JEDER Absatz dieser Nachricht mit einem Backslash `\` ?**
>
> Nicht nur der erste. Auch:
> - die eine kurze Zeile vor einem Werkzeugaufruf ← **hier fällt er weg**
> - die Rückfrage, die Fehlermeldung, der letzte Satz
> - die Einleitungszeile über einer Liste, Tabelle oder einem Code-Block
> - der Satz nach einer Tabelle, Liste oder Überschrift
>
> Keinen bekommen nur: Überschriften, Code-Blöcke, Tabellenzeilen, einzelne
> Listenpunkte.
>
> Nach dem Backslash folgt ein Buchstabe, eine Ziffer oder ein Leerzeichen —
> nie direkt `*`, `_`, `` ` ``, `[`, `#`, `>`, sonst frisst Markdown ihn auf.
>
> Das Warum steht unten unter „Antwortformat".

## ZUERST: Repo-Stand prüfen — nicht verhandelbar

**Vor jeder Aussage über die Struktur und vor der ersten Änderung:**

```bash
git fetch origin && git status -sb && git log --oneline -3 origin/master
```

Bei `behind`: `git merge --ff-only origin/master`.

Am Repo arbeiten parallele Sessions und drei GitHub-Accounts (`Iryogameshows`,
`IryoRun`, `iryoof`; in der History als `Iryo`, `iryoof`, `Iryogameshows`). Der
lokale Stand ist regelmäßig mehrere Commits alt.

Warum so scharf: Am 2026-09-16 kam eine Strukturauskunft aus einer
Zusammenfassung — beschrieben wurde ein Monolith `index.html`, der längst in
`styles.css` + `js/`-Module aufgeteilt war, eine ganze Show fehlte, und
vorgeschlagen wurde, die vorhandene Aufteilung zu bauen. Auf veraltetem Stand
editieren überschreibt fremde Arbeit.

- **Niemals** aus Gedächtnis, Zusammenfassung oder früherem Tool-Ergebnis über
  Dateien reden. Nach einer Kompaktierung gilt jede Datei-Information als veraltet.
- `git ls-files` ohne vorheriges `git fetch` ist für Struktur-Aussagen wertlos.
- Vor dem ersten Edit die Datei frisch lesen.
- Bevor etwas als „fehlt" gilt: nachsehen, ob es existiert.

## Geräte-Setup — Skills prüfen und selbst nachladen

Skills liegen lokal in `~/.claude/skills` und kommen nicht per Git mit. Am
Anfang jeder Session, nach dem Repo-Stand:

```bash
ls ~/.claude/skills/frontend-design ~/.claude/skills/caveman ~/.claude/skills/using-agent-skills
```

Fehlt eines: ohne Rückfrage nachladen (Anweisung 2026-10-09), erst dann weiter:

```bash
npx --yes skills add anthropics/claude-code --skill frontend-design -g -a claude-code -y
npx --yes skills add JuliusBrussee/caveman -g -a claude-code -y
npx --yes skills add addyosmani/agent-skills -g -a claude-code -y
```

Neue Skills erscheinen erst in der nächsten Session; bis dahin die `SKILL.md`
direkt aus `~/.claude/skills/<name>/` lesen. Am Ende sagen, dass nachinstalliert
wurde.

### Wann was benutzen

- **frontend-design**: jede Arbeit an Oberfläche, Intro, Logo, Layout,
  Animation. Erst Gestaltungsplan, dann Code. Bei Widerspruch gilt `BAUPLAN.md`.
- **agent-skills** (Osmani): `spec-driven-development` /
  `planning-and-task-breakdown` vor größeren Vorhaben,
  `debugging-and-error-recovery` bei Fehlern, `code-review-and-quality` /
  `security-and-hardening` vor größeren Pushes, `incremental-implementation`
  bei Umbauten.
- **caveman** (David will es, 2026-10-09) und **ponytail** (seit 2026-10-21,
  Stufe `full`): beide als Plugin in `.claude/settings.json`
  (`extraKnownMarketplaces` + `enabledPlugins`), kommen per Git mit; beim ersten
  Öffnen fragt Claude Code nach Vertrauen. Ausschalten: `/caveman off`.
  Claude darf die eigene Plugin-Konfiguration nicht erweitern (die Umgebung
  verweigert es) — bei einem weiteren Plugin David die zwei Stellen nennen.
- **Caveman kürzt nur den Chat.** Backslash, Deutsch, Belege mit Zahlen bleiben.
  HANDOFF, Commit-Nachrichten und diese Datei im normalen, ausführlichen Stil.

#### ponytail × CLAUDE.md — was gilt

Ponytail regelt den **Code**, diese Datei **Prüfen, Melden, Protokoll**:

- Kürzen gilt für den Code, nicht für die Prüfung: `node check.js` vor jedem
  Commit, `shots.js` nach Änderungen an Aussehen/Layout, `--types` vor Größerem.
  Die Seite läuft vor Publikum ohne Netz.
- Ponytails „kleiner Test" sind hier `check.js` und `tools/shots`. Kein neues
  Testwerkzeug; neue Zustände in `tools/gemeinsam/aufbau.js`.
- HANDOFF-Eintrag bleibt vollständig (Gemacht · Warum · Geprüft · Offen ·
  Fallstricke).
- Kommentardichte: Haus-Stil. In `js/` steht das *Warum* samt verworfener Wege
  am Code, oft mehrzeilig.
- Ponytails Abschlusszeile geht in die Liste **Offen**.

### Projekt-Skills, Plugins, Hooks

Liegen im Repo:

- **`/design-pruefung`**: `tools/shots` laufen lassen, Kontaktbögen ansehen,
  Studio-Blau vergleichen. Nach jeder Änderung an Aussehen oder Layout.
- **`/neue-show`**: neue Show entlang BAUPLAN — sieben Fragen, Skelett, elf
  Anmeldungen, Design, Abnahme.
- **`/abschluss`**: check.js, Commit, HANDOFF, Push, Deploy-Nachweis, Antwort.
  `/handoff`: nur der HANDOFF-Eintrag.
- **Hook `design-reminder.js`**: erinnert bei `git commit` mit `styles.css`,
  `js/theme.js`, `js/core.js` oder Handy-/Mainscreen-Seite an
  `/design-pruefung`. Sperrt nicht.
- **Hook `commit-gate.js`**: lässt Commits über das Bash-Werkzeug nur nach
  bestandenem `node check.js` durch.
- **Plugins**: `code-review@claude-plugins-official` (`/code-review` vor großen
  Pushes), `design@knowledge-work-plugins` (seine Slack/Figma/Notion-Konnektoren
  bleiben unangemeldet), `firebase@claude-plugins-official` (braucht einmal
  `npx firebase-tools login` durch David). **Firebase-MCP nur lesend** —
  Schreiben in Live-Daten erst nach Frage.
- `gh` für den Deploy-Nachweis (`gh run list`).

### Stupide Arbeit an Codex abgeben (seit 2026-10-22)

Mechanische Arbeit ohne Abwägung (gleichförmige Ersetzungen, Daten abtippen,
Fragen-Sets befüllen, Umbenennen nach Muster, Verschieben) **nicht selbst
machen**, sondern David einen Prompt für Codex schreiben — spart Tokens.

Der Prompt steht in einem Code-Block und ist ohne diese Unterhaltung verständlich:

- **Erste Zeile wörtlich: „Nicht committen, nicht pushen — alles nur lokal."**
  (David, 2026-10-22). Am Ende noch einmal.
- Dateien und Stellen mit Pfad, Muster mit Vorher-/Nachher-Beispiel.
- Was **nicht** angefasst wird.
- `node check.js` am Ende, Ergebnis melden.

Danach prüft Claude den Diff selbst, committet und schreibt den HANDOFF-Eintrag.
Codex liest `AGENTS.md`; die verweist nur hierher (eine Kopie veraltete).
Design, Spiellogik, Fehlersuche, Firebase bleiben hier.

## Bibliotheken in `vendor/`

Feste Kopien statt CDN: die Show muss ohne Netz laufen. Eingebunden ist **noch
nichts** — wer eine nutzt, trägt das `<script>`-Tag in `index.html` ein
(klassisch, siehe „Scripts").

| Datei | Version | Zweck |
|---|---|---|
| `vendor/gsap.min.js`, `ScrollTrigger.min.js` | GSAP 3.15.0 | Animation für Host und Intro-Labor — nicht für die Leinwand |
| `vendor/lenis.min.js`, `lenis.css` | Lenis 1.3.26 | weiches Scrollen (MIT) |
| `vendor/reactbits.js`, `reactbits.css` | gebaut aus `tools/reactbits/` | React-Bits-Komponenten |
| `vendor/fonts/` | geholt mit `tools/fonts/hol.js` | alle Google-Schriften, nur latin/latin-ext (OFL/Apache) |
| `vendor/jury3d.js` | gebaut mit `tools/jury3d/baue.mjs` | 3D-Bühne der Jury samt three.js (MIT) — nie von Hand ändern |
| `vendor/idt3d.js` | gebaut mit `tools/idt3d/baue.mjs` | 3D-Bühne von Identitäter samt three.js (MIT) — nie von Hand ändern |
| `vendor/klang.js`, `vendor/musik/` | gebaut mit `tools/klang/baue.mjs` | Spielgeräusche und Intro-Musik, echte Aufnahmen, von David nach Gehör ausgesucht; Quellen und Lizenzen im Bauwerkzeug — nie von Hand ändern |
| `vendor/qrcode.min.js` | qrcodejs 1.0.0 (MIT) | QR-Codes für die Handy-Anmeldung |

- GSAP: GreenSock-Standardlizenz. Beim Aktualisieren Version hier mitziehen.
- **Was das Publikum sieht, wird mit CSS animiert.** `mainscreen/` bekommt nur
  den DOM gespiegelt; GSAP-`style`-Schreibungen stünden still, sobald das
  Hauptfenster im Hintergrund ist, Canvas/WebGL kommen gar nicht an
  (BAUPLAN 4.8). Ausnahme: Skripte, die der Beamer selbst ausführt
  (`mainscreen/aufdecken.js`, `buehne.js`). Immer `prefers-reduced-motion`.
- `check.js` und `jsconfig.json` prüfen `vendor/` bewusst nicht.
- **Nichts von fremden Servern laden** (seit 2026-10-23): keine Google-Fonts-,
  CDN- oder Bild-Adressen im Code. Neue Schrift: Google-Adresse eintragen und
  `node tools/fonts/hol.js` laufen lassen — es holt die Dateien und ersetzt die
  Adresse (`FONT_BASE` aus `js/theme.js` in `js/`, relativer Pfad in HTML).
  Einzige Ausnahme ist Firebase (`www.gstatic.com`, Datenbank). Wer neue Daten
  speichert oder einen Dienst einbindet, ergänzt `datenschutz/index.html`.

**React Bits** (https://reactbits.dev): vorab mit esbuild gebündelt und
eingecheckt, enthält React 19 (~223 KB mit einer Komponente — nur laden, wo
eine vorkommt). Lizenz MIT + Commons Clause.

```bash
cd tools/reactbits && npm install   # einmal pro Gerät
node add.js ShinyText BlurText      # Komponente(n) holen (Variante JS-CSS) und bauen
node build.js                       # nur neu bauen
```

`add.js` meldet `registryDependencies`, die man mitholen muss. Nutzung:
`ReactBits.mount('ShinyText', el, { text: '…' })`, `ReactBits.unmount(el)`,
`ReactBits.list()`; Beispiel in `tools/reactbits/demo.html`.
**`vendor/reactbits.js` nie von Hand ändern**, nach jedem Bau mit committen.

## Struktur

Statische Seite, **kein Build-Step**. GitHub Pages liefert die Dateien direkt.

```
index.html      Markup: alle Screens + die <script>-Tags am Ende
styles.css      gesamtes CSS
js/
  theme.js      Design-Richtung (24 Variablensätze)  ← lädt im <head>, vor allem anderen
  core.js       Logo-Rendering, showScreen(), Gemeinsames  ← lädt zuerst im <body>
  intro.js      Alle Intros: playIntro(), drei Bühnen, Vorlagen (Keller, Tag 2,
                Geburtstag), Film-Intros Arcade und Primetime (playFilmIntro,
                reines CSS, Musik per INTRO_MUSIK), Intro-Editor, Intro-Auswahl
                je Show (INTRO_SLOTS)
  feud.js       Family Feud
  jeopardy.js   Jeopardy-Logik
  jeopardy-ui.js Jeopardy-Board/Overlays
  wwm.js        Wer wird Millionär
  wwds.js       Wer weiß denn sowas
  ddf.js        Der Dümmste fliegt
  pih.js        Der Preis ist heiß
  tp.js         Trivial Pursuit (Glücksrad statt Brett, Tortenstücke, Finalfrage)
  jury-regeln.js  die 100 geheimen Regeln der Jury samt Wortlisten; geprüft mit tools/shots/juryregeln.js
  jury.js       Die Jury spinnt (Ablauf, Handytexte, Schreibzeit; 3D siehe mainscreen/jury.js)
  jury-musik.js Hintergrundmusik der Jury: fünf Stücke im Wechsel, darunter die Waschmaschine; geprüft mit tools/shots/juryzeit.js
  idt.js        Identitäter: Zeuge, Echter, Fälscher (Ablauf, Rollenverteilung, CSS-Bühne; 3D siehe mainscreen/idt.js); geprüft mit tools/shots/idt.js
  idt-fragen.js Fragevorschläge und Pflichtwörter dazu
  idt-figur.js  Aussehen der Spieler als Häkelfigur (Schema, SVG, Editor, Import); echte Personen stehen nie im Repo
  idt-ring.js   Finale von Identitäter: Der Ringtausch; idt-stimme.js Ansagen, Intro-Film und Highlight-Schau dazu
  spiel-musik.js  Musik von Kamera an!, Koffer und Identitäter (ein Laufwerk, Stücke je Phase); geprüft mit tools/shots/musik.js
  kof.js        Nicht mein Koffer! (Ablauf, Wertung, gezeichnete Bühne); kof-daten.js Vorschriften und Texte, kof-form.js Umrisse und Treffer,
                kof-roentgen.js Zusammensetzer für Röntgen und Echtbild (auch am Handy), kof-stimme.js Durchsagen; geprüft mit tools/shots/kof.js
  kam.js        Kamera an! (Ablauf, Finale); kam-daten.js Dinge und Punkte, kam-regeln.js der Gong als reine Rechnung, kam-anzeige.js Bühne,
                kam-stimme.js Ansagen; geprüft mit tools/shots/kam.js
                kam-musik.js Musik je Phase (Kevin MacLeod, CC BY 4.0: sein Name steht beim Endstand am Beamer und muss dort bleiben)
  partie.js     gemeinsamer Unterbau der zwei Spiele darunter (Schritte mit Uhr, Handy-Kanal, Anhalten, F5, Pause, Steuerfenster, Ansagen in PARTIE_STIMMEN);
                Handyseite buzzer/partie.js + partie.css; geprüft mit tools/shots/partie.js zed|vsb [3|4|8], Film mit partie-film.js
  zed.js        Zum Ersten, zum Dümmsten! (Kisten, eine Wahrheit und eine Lüge je Kopf); zed-daten.js Inhalte und Werte. Krimi: alles schwarz-weiß, nur Zettel gelb
  vsb.js        Verschlimmbessert! (malen, versauen, Titel raten); vsb-daten.js Aufträge und Zeichnungen, lädt auch das Handy. Atelier voller Farbkleckse
  mitspielen.js Schalter „Ich spiele mit“ (Steuerfenster ohne Geheimnisse, wartende Schritte laufen von selbst); geprüft mit tools/shots/mitspielen.js
  spielwelt.js  eigenes Aussehen jeder Show VOR dem Start (Einrichtung, Beamer-Lobby, Handy); geprüft mit tools/shots/spielwelt.js
  tournament.js Turnier-Modus
  buzzer.js     Firebase-Buzzer, GM-Remote
  roster.js     Teilnehmer-Auswahl (DDF, Preis ist heiß)
  resume.js     Spielstand sichern und fortsetzen
buzzer/index.html   Handy-Buzzer
datenschutz/index.html  Datenschutzhinweis (verlinkt: Host-Sperre, Hauptmenü, Buzzer-Login)
gamepad/index.html  Handy-Gamepad
mainscreen/index.html  Zuschauerfenster (bekommt den DOM gespiegelt, führt selbst nichts aus)
  jury.js       3D-Buehne von „Die Jury spinnt", vom Beamer selbst gespielt; laedt
                vendor/jury3d.js, Rueckfall ist die CSS-Buehne aus js/jury.js
  idt.js        3D-Bühne von „Identitäter", vom Beamer selbst gespielt; lädt vendor/idt3d.js, Rückfall ist die CSS-Bühne aus js/idt.js
  kam.js        Bühne von „Kamera an!“: Videocall-Fenster mit Häkelpuppen; lädt vendor/puppenhaus.js (gebaut mit tools/puppenhaus/baue.mjs,
                nie von Hand ändern), kam-buehne.js malt Tücher, Schrift und Töne darüber. Zimmer und Gegenstände sind gerechnete Bilder: tools/kamera/ebenen.cjs
                rechnet je Zimmer das leere Bild, eine Bewegungskarte (leben-*.webp) und jedes Ding an jedem Platz als Ebene mit Licht und Schatten dieses
                Zimmers (vendor/kamera/e/, Plätze in vendor/kamera/ebenen.js); licht.cjs misst das Licht für die Puppen, dingbilder.cjs rechnet die
                Einzelbilder und das Lobbybild. Dafür braucht es die Vorlagen von Poly Haven (CC0, tools/kamera/vorlagen.cjs), die nur lokal liegen.
                Beamer und Handy wählen den Platz mit kamEinrichten (js/kam-daten.js). Geprüft mit tools/shots/kambuehne.js
  kof.js        Bühne von „Nicht mein Koffer!“ (kof-buehne.js Unterbau und Film, kof-halle.js Runden, kof-finale.js Finale bis Endstand): setzt vorgerechnete Bilder aus vendor/koffer zusammen, Röntgen per WebGL
  orte.js       zehn Designs als echte Räume (T Bahnhof, JM, SM, EL, KO, MU, TH, WS, HB, GH): liest je Bildschirm
                den Inhalt (`SZENEN`) und gibt ihn an vendor/orte.js (gebaut mit tools/orte/baue.mjs, nie von Hand ändern)
  welt.js       echtes Material und Licht fuer alle Richtungen (WebGL2): liest aus dem DOM,
                was leuchtet und was eine Flaeche hat; aendert an styles.css nichts
  stoffe.js     die Stoffe dazu, je Richtung ein Eintrag (Relief, Farbe, Bewegung als GLSL)
  stoffe3d.js   vier Welten mit 3D-Körpern: Tiefsee W, Weltraum G, Zuckerladen Y, Lava Z
  introwelt.js  räumliche Kulissen hinter allen zehn Intros (WebGL2, folgt der Uhr des Intros)
  introkulissen.js  die Kulissen dazu, je Intro eine GLSL-Szene; `T_<name>` = Zeit aus film.takt
  aufdecken.js  Jeopardy-Flug, vom Beamer selbst gespielt (GSAP, BAUPLAN 4.8)
  buehne.js     grosse Momente je Richtung (Antwort, X, Runde, Punkte) + lebende
                Stadt in Late Night - ebenfalls vom Beamer selbst
tools/
  intros/       Intro-Labor: 18 Intro-Prototypen, NICHT Teil der Show
  reactbits/    Bauwerkzeug für vendor/reactbits.js
  jury3d/       3D-Bühne der Jury: szene.mjs (Puppen, Keller), intro.mjs (Film zum Start, Sprechtext in introtext.mjs), finale.mjs (Rundenschild, Finale, Siegerehrung, Highlights; Text in finaletext.mjs), moderator.mjs (David als Puppe, kommt nur mit Aufnahme), spiel.mjs (Regie je
                Spielstand), ton.mjs (Klänge), baue.mjs → vendor/jury3d.js;
                probe.mjs/film.mjs nur für Probefilme
  idt3d/        3D-Bühne von Identitäter: haekel.mjs (Aussehen), puppe.mjs (Bewegung), enthuellung.mjs, raum.mjs, regie.mjs (Unterbau), regie-faelle.mjs, regie-schau.mjs, tafeln.mjs (Schilder), ring.mjs, baue.mjs → vendor/idt3d.js; probe.html spielt die Zustände durch
  koffer/       Dinge und Halle für Nicht mein Koffer!, gerechnet nach vendor/koffer/
  kulissen/     Hintergründe der Spielwelten, gerechnet nach vendor/welten/
                dazu krimi.mjs, krimi-ding.mjs (vendor/zed) und klecks.mjs (vendor/vsb); formenholen.cjs zieht vorher die 3D-Formen aus kamera/ und koffer/
  shots/        Screenshot-Prüfung aller Design-Richtungen (siehe unten)
  klang/        baue.mjs: Aufnahmen holen, schneiden, nach vendor/klang.js und vendor/musik/ (braucht ffmpeg)
  fonts/        hol.js: Google-Schriften nach vendor/fonts/ spiegeln und Adressen umstellen
  durchgang/    Durchgeh-Seite: jede Richtung × jeden Zustand anklickbar
                ansehen, Urteil und Notiz, Bericht zum Kopieren (siehe unten)
  gemeinsam/    was Werkzeug UND ausgelieferte Seite brauchen (aufbau.js,
                fbstub.js) — tools/shots wird vom Deploy entfernt, dieser
                Ordner nicht. Siehe tools/gemeinsam/LIESMICH.md
```

Eine Änderung an einem Spiel geht in die jeweilige `js/`-Datei, nicht in `index.html`.

### Intro-Labor (`tools/intros/`)

Eigenständige Seiten zum Ausprobieren, live unter
https://iryo.party/tools/intros/. Je Intro ein Ordner mit
`index.html`; gemeinsam nur `lab.js`/`lab.css` (Texte `Lab.SHOW`, Bedienleiste,
Ton-Baukasten `Lab.Ton` per WebAudio, Explosions-Baustein).

- Nutzen GSAP, Canvas, WebGL — laufen deshalb **nicht** im Zuschauerfenster.
  Wer eins in die Show holt, schreibt es auf CSS um oder lässt den Beamer es
  selbst abspielen.
- `check.js` und Typprüfung sehen `tools/` nicht.
- Ohne Ton an eine Stelle springen: `lab.zeige(sekunden)`. Ein ausgeblendetes
  Browser-Pane liefert keine Animationsbilder.
- Dramaturgie: Anlauf, Logo als Höhepunkt mit Schlag, stehende Titelkarte.

## BAUPLAN.md — bevor eine Show angefasst oder gebaut wird

Das Skelett jeder Show: Reihenfolge in der Spieldatei, die elf
Anmeldestellen, Code- und Design-Regeln. Jede Regel hat einen Anlass (Hash
dabei, Vorgang in der HANDOFF). Vor einer neuen Show ganz lesen, sonst
mindestens die berührten Abschnitte. Wer eine Regel bricht, begründet es in der
HANDOFF; ist sie falsch, wird sie im BAUPLAN geändert.

## Scripts

Klassische `<script src>`-Tags, **keine** ES-Module. Alles global, Reihenfolge
in `index.html` zählt: `core.js` vor den Spielen. Kein `import`/`export` ohne
Umstellung auf `type="module"`.

## Nach Änderungen — Pflicht

```bash
node check.js
```

Muss fehlerfrei durchlaufen, bevor committet wird. Prüft:

1. **Syntax** aller `js/`-Dateien.
2. **Inline-Handler**: jeder Funktionsname aus `onclick=`/`onchange=` usw.
   existiert im JavaScript.
3. **Element-IDs**: zu jeder festen ID im Code (`setText('round-pts', …)`)
   gibt es ein Element, im Markup oder zur Laufzeit erzeugt.
4. **styles.css**: Klammern gehen auf.

Warum 2 und 3: rund 320 Inline-Handler, etwa 230 davon als Zeichenkette gebaut
(`onclick="resetPlayerPassword('${p.key}', ${escJsArg(p.name)})"`). Kein Editor
und kein TypeScript sieht dort einen Namen — eine Umbenennung fällt sonst erst
auf, wenn in der Show jemand drückt. Fehlende IDs fallen nie auf, weil die
Helfer still bleiben. Handler mit eingesetztem Funktionsnamen
(`opener.${togglerName}(...)`) meldet der Prüfer als „nicht prüfbar".

## Typprüfung

```bash
node check.js --types
```

Rund eine halbe Minute; nach größeren Änderungen und vor größeren Pushes.
**Kein Build-Step**: TypeScript liest nur (`noEmit`), ausgeliefert wird
unverändertes JavaScript.

**Alle 15 Dateien in `js/` melden nichts** — eine neue Meldung gehört also zur
gerade gemachten Änderung. `checkJs` steht auf `true`, die `// @ts-check`-Marker
bleiben. **Nie Marker entfernen oder `checkJs` zurückdrehen**, um Meldungen
loszuwerden; wer eine nicht auflösen kann, fragt.

Typen als JSDoc am Code. Jeopardy-Daten: `@typedef JeopardyClue` /
`JeopardyCategory` oben in `js/jeopardy.js` — **neue Fragensorte dort
eintragen**. CDN-Globale (`firebase`, `QRCode`) in `types/globals.d.ts`.

### Felder und Anzeigen

Für DOM-Zugriffe immer die Helfer aus `core.js` — sie geben bei fehlendem
Element `false`/`null`/Rückfallwert zurück statt zu werfen. Ein fehlender Knopf
darf keine Show abbrechen.

```js
fieldVal('ddf-lives')             // Inhalt, oder '' wenn es das Feld nicht gibt
fieldChecked('enable-team3')      // Haken gesetzt? Fehlt das Feld: false
fieldSet('tour-game-weight', 2)   // schreibt; Rückgabe sagt, ob es das Feld gab
fieldEl('ddf-bulk-text')          // das Element selbst, oder null
setText('round-pts', 123)         // textContent, Zahl wird umgewandelt
setHtml('wwm-ladder', markup)     // innerHTML — Eingaben vorher escapen!
showEl('team3-card', on)          // ein- und ausblenden
screenActive('result-screen')     // ist dieser Screen gerade sichtbar?
setClass('gm-bar', 'visible', on) // Klasse setzen oder wegnehmen
```

- `setHtml` escapt nicht: Spielernamen, getippte Schätzungen vorher durch
  `escapeHtml` bzw. `escAttr`.
- `showEl` blendet mit `''` ein, nicht `'block'`/`'flex'` — sonst schlägt der
  Inline-Wert still jede Regel in `styles.css`.

## Screenshot-Prüfung

```bash
cd tools/shots && npm install      # einmal pro Gerät
node shots.js                      # alle Shows x alle Richtungen, 1280x720
node shots.js --basis              # vor einer Änderung: Studio-Blau merken
node shots.js --vergleich          # danach: Studio-Blau unverändert?
node shots.js --reduced            # mit „Bewegung reduzieren“: läuft noch etwas?
node juryregeln.js                 # jede Jury-Regel gegen Beispieltexte, unter 1 s
node jury3d.js                     # 3D-Bühne der Jury im echten Beamerfenster (Standbilder, ~2 min ohne Grafikkarte)
node idt.js                        # Identitäter: Rollen, Punkte, ganze Spiele mit 3 und 8 Handys, F5, Undo (Teile einzeln aufrufbar)
node idthandy.js                   # Identitäter: Handyseite in allen Zuständen und Größen (~3 min)
GPU=1 node idt3d.js                # Identitäter: 3D-Bühne, Enthüllung, Bildrate
node beamer.js --shows feud --themes K  # echtes Beamerfenster je Show und Richtung (welt.js, buehne.js)
GPU=1 node orte.js --themes T,KO       # Orte in Bewegung: 23 Wechsel hintereinander in EINEM Beamerfenster
node intros.js --nur tresor --zeiten 1,2.5  # Intros im echten Beamerfenster, Standbilder je Sekunde
node ablauf.js                     # Host + Handy + Gamepad: welcher Screen wann (48 Punkte)
GPU=1 node rueckfall.js            # Spiellogik: Doppelklick, Undo, Beenden, Turnierplatz (15 Faelle, 40 s)
GPU=1 node kontrast.js pih "" beamer  # Schrift gegen die echten Bildpunkte dahinter, alle Richtungen
node geraete.js                    # echte Geräteprofile, iPhones in WebKit (55–57 Punkte, ~1,5 min)
npx playwright@1.64.1 install webkit   # einmal pro Gerät, für geraete.js
```

**`shots.js` ist Pflicht nach jeder Änderung an CSS, Design-Richtungen,
GM-Panel oder Handy-Seiten**, vor dem Commit. Kontaktbögen nach
`tools/shots/out/`; Befunde: JS-Fehler, Richtung nicht angekommen, Screen höher
als das Fenster (Code 1). Kontaktbogen ansehen, nicht nur Befunde lesen. Voller
Lauf gut 6 Minuten je Größe — im Hintergrund. GM-Panel, Turnier-Host-Seite,
`menu`, `setup` ohne Höhenprüfung (`HOST_SEITEN`), sie kommen nicht auf den Beamer.
Firebase ist ersetzt (`fbstub.js`), kein Lauf erreicht Live-Daten. Browser:
Chrome/Edge, sonst Umgebungsvariable `CHROME`. Einzelheiten: BAUPLAN 5.

- `ablauf.js`: Host, Handy, Gamepad über gemeinsame Ersatz-DB (`fbshared.js`),
  fünf Shows (Feud, TP, Jeopardy, DDF, PIH). Nach Änderungen an Lobby,
  Buzzer-Logik, Spielstart, Teams.
- `geraete.js`: Host (Chrome), iPhone 15/SE (WebKit), Pixel 7/Galaxy S9+,
  Gamepad per Touch — Login, Buzzer-Wettlauf, Netzabriss, Neuladen, Nachzügler,
  TP-Rad, DDF, PIH. Ersatz-DB als Server im Testprozess (`relay.js` +
  `fbrelay.js`), je Gerät `relay.offline()` / `relay.delay()`. Nicht abgedeckt:
  echtes iOS, Bildschirmsperre, App-Wechsel.

**Automatische Prüfung bei Push gibt es nicht.** Ein Workflow
`pruefungen.yml` ist gebaut, liegt aber nicht auf GitHub: Dateien unter
`.github/workflows/` brauchen ein Token mit `workflow`-Recht, das weder Git-
noch `gh`-Anmeldung hat. David einmal: `gh auth refresh -h github.com -s workflow`,
dann
`git -c credential.helper= -c "credential.helper=!gh auth git-credential" push origin master`.
Bis dahin auch `pages.yml` nicht ändern — der Push würde abgelehnt.

## Durchgeh-Seite (`tools/durchgang/`)

`http://localhost:3000/tools/durchgang/` oder live unter
https://iryo.party/tools/durchgang/; nicht per `file://`.
Oben das Zuschauerfenster, unten die echte Hostseite, anklickbar; je Schritt
Urteil und Notiz (`←` `→` `1` `2`, Stand im `localStorage`), Knopf **Bericht**.

- **Was eine Seite lädt, muss in einem Ordner liegen, den der Deploy behält.**
  `pages.yml` entfernt `tools/shots` und `tools/reactbits`; am 2026-10-17 war
  deshalb live alles 404. Nach Deploy prüfen:
  `curl -s -o /dev/null -w "%{http_code}\n" https://iryo.party/tools/gemeinsam/aufbau.js`
- Beamer-Animationen (`aufdecken.js`, Bauchbinde, `buehne.js`) sieht man nur im
  oberen Rahmen. Angeheftet über `opener` + `boardReattach`.
- Die Spiegelung hängt an `requestAnimationFrame` (`scheduleBoardMirror`,
  `js/feud.js`) — im ausgeblendeten Browser-Pane steht sie still. Kein Fehler.
- Zustände aus `tools/gemeinsam/aufbau.js` (dieselbe Tabelle wie `shots.js`).
  Neuer Zustand dort → auch in `ZUSTAENDE` der Durchgeh-Seite eintragen.
- **`?stumm=1`** lädt `tools/gemeinsam/fbstub.js` statt Firebase, roter Balken
  zeigt es. Ohne das setzte ein Durchgang echte Buzzer-Zustände. Kein Handy
  verbunden — für eine echte Show nie mit `?stumm=1`.
- Nicht dabei: Handy-Zustände (`buzzer`, `buzzer-pause`, `buzzer-login`).

## Deploy

Push auf `master` → `.github/workflows/pages.yml` → **https://iryo.party/**

Eigene Domain seit 2026-10-22. `iryogameshows.github.io` leitet per 301 dorthin
um, alte QR-Codes und Links gehen weiter. Eingetragen in den Pages-Einstellungen
(`gh api repos/Iryogameshows/iryogameshows.github.io/pages` → `cname`), **nicht**
per `CNAME`-Datei — die wirkt bei `build_type: workflow` nicht.

DNS liegt bei **Cloudflare**: 4× `A` und 4× `AAAA` auf die GitHub-Pages-Adressen
(`185.199.108–111.153`, `2606:50c0:8000–8003::153`), `CNAME www` →
`iryogameshows.github.io`. Alle **DNS only** (graue Wolke) — mit Cloudflare-Proxy
stellt GitHub kein Zertifikat aus. API-Token „Edit zone DNS", nur Zone
`iryo.party`, liegt auf Davids Rechner als Benutzervariable
`CLOUDFLARE_API_TOKEN`. Nie in Chat, Datei oder Commit schreiben.

Domain bei GitHub verifiziert (Konto `Iryogameshows`, `protected_domain_state:
verified`) über TXT `_github-pages-challenge-iryogameshows.iryo.party`. **Den
TXT-Eintrag nicht löschen** — GitHub prüft ihn wiederholt; fehlt er, verfällt
der Schutz vor fremden Pages-Repos auf dieser Domain.

`localStorage` gilt je Domain: was der Host-Browser unter github.io gespeichert
hatte (`designTheme`, `hostNotes`, `liveGame`, lokal angelegte Sets), ist unter
`iryo.party` nicht da. Laut David 2026-10-22 unkritisch — Fragen kamen nicht aus
dem Browser, Intros gehen. Bei einem weiteren Domainwechsel vorher daran denken.

## Commit und Push — automatisch, ohne Rückfrage

Anweisung von David (2026-10-08, bekräftigt 2026-10-13): Commit und Push ohne
Rückfrage, sobald ein Arbeitsschritt fertig ist — auch bei `CLAUDE.md` und
`.claude/`.

1. `git fetch origin && git status -sb`; bei `behind` erst `git merge --ff-only origin/master`.
2. `node check.js` muss durchlaufen.
3. Code committen, HANDOFF-Eintrag mit Hash als eigenen Commit hinterher,
   `git push origin master`.
4. Deploy-Lauf prüfen (`gh run list`) und melden. Fehlgeschlagen = nicht fertig.

Vorher kurz Bescheid geben nur bei: Verlauf umschreiben (`--force`,
`reset --hard`, `rebase`, Branches löschen) und Löschen von Dateien/Daten.
Gilt für `master` in diesem Repo, nicht für andere Projekte.

## Session-Tokens knapp — kontrolliert abbrechen

Anweisung 2026-10-13. Maßstab ist der `<total_tokens>`-Zähler je Zug (Davids
Abo-Kontingent ist nicht sichtbar). Unter **~300 000**: den Schritt an der
nächsten sauberen Stelle beenden, HANDOFF-Eintrag mit Stopppunkt (Datei,
Funktion, Zeile, letzter geprüfter Stand) und konkreten nächsten Schritten,
David sagen, dass abgebrochen wurde und es in der HANDOFF steht. Geprüft wird zu
Beginn jedes Zuges.

## HANDOFF.md — bei JEDER Änderung, ohne Ausnahme

Wird **mitgeschrieben, nicht nachgepflegt**; gehört zur Änderung wie Code und
Prüfung. Kein Eintrag = Arbeitsschritt nicht fertig.

`HANDOFF.md` hält die jüngsten Einträge und die TODO-Liste; ältere stehen in
`HANDOFF-archiv.md` (getrennt 2026-10-22, vorher 588 KB). Wird die HANDOFF
wieder deutlich über ~30 Einträge lang, die ältesten ins Archiv verschieben —
das ist ein Codex-Auftrag.

1. Eintrag **oben**, Datum und Commit-Hash in der Überschrift. Hash erst nach
   dem Commit bekannt → Code committen, dann Eintrag als eigener Commit.
2. Je Eintrag: **Gemacht · Warum so (samt verworfener Wege) · Geprüft (mit
   Zahlen) · Offen · Fallstricke**. Ungeprüftes als ungeprüft benennen.
3. **In der Antwort sagen: „Steht in der HANDOFF.md."** David sieht die Datei
   sonst nicht.

Bei Themenwechsel oder Abbruch einer komplexen Aufgabe, auch ohne Commit:
Übersicht in die HANDOFF — aktueller Stand, Stopppunkt, kreative Ansätze und
Design-Ideen (auch verworfene), nächste Schritte.

Warum: Nach Sessionende oder Kompaktierung bleibt nur die Git-History. Sie sagt
*was*, nicht was gemessen, verworfen oder liegen gelassen wurde. Nach einer
Kompaktierung ist die HANDOFF die erste Datei, die gelesen wird — ihre Aussagen
gelten trotzdem als veraltet, bis sie gegen das Repo geprüft sind.

## Antwortformat

**Jeder Absatz beginnt mit einem Backslash `\`** — jeder, bis zum Ende der
Nachricht, auch Zwischenzeilen, Rückfragen, Fehlermeldungen, der letzte Satz.

\ Davids Kontrollzeichen: Es kann nur aus einer echten, frisch erzeugten Antwort
stammen. Über alle Absätze verteilt deckt es die ganze Nachricht ab, nicht nur
den Anfang. Ausgenommen sind nur Überschriften, Code-Blöcke, Tabellen und
einzelne Listenpunkte.

### Abschluss jeder Ergebnis-Nachricht

Endet mit zwei Listen, in dieser Reihenfolge (Anweisung 2026-10-10):

- **Offen:** was nicht behoben oder nicht geprüft ist, ein Punkt je Zeile.
- **Nächste Schritte:** nummeriert in vorgeschlagener Reihenfolge.

Leere Liste: „keine", nicht weglassen.

## Ton

Deutsch. Keine Füllwörter, keine gespiegelten Umgangswörter. Keine Behauptung
ohne Beleg: Geprüftes als geprüft, Vermutetes als Vermutung, nicht Nachgesehenes
als nicht nachgesehen benennen.

## TODO / Offene Punkte

- **2026-10-17 — Durchgeh-Seite: David unzufrieden** („nicht zufrieden mit
  deiner Umsetzung aber das passt schon so", Gründe „zu viel um zu erklären").
  **Nicht aus eigenem Antrieb umbauen**, nicht raten. Vermutungen am Ende der
  `HANDOFF.md` unter „TODO / Offene Punkte".
