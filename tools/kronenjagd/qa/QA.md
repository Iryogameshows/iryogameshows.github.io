# KRONENJAGD — Qualitätssicherung im Voraus

Stand 2026-12-19, Repo-Stand `c160655` (origin/master, frisch geholt). Grundlage:
`tools/kronenjagd/BRIEF.md`, `CLAUDE.md`, `BAUPLAN.md` 3 und 5, `tools/shots/ablauf.js`,
`tools/shots/geraete.js`, `relay.js`/`fbrelay.js`/`fbshared.js`, `HANDOFF.md`
(Einträge 2026-10-17 bis 2026-12-04). Nur gelesen, nichts ausgeführt, nichts an
der App geändert.

Kennzeichnung: **[belegt]** = im Code/HANDOFF nachgesehen (Fundstelle steht dabei),
**[Annahme]** = Vermutung oder Entwurfsentscheidung, die beim Einbau zu klären ist.
Namen wie `kjState`, `buzzer/kjwurf`, `screen-kjwurf` sind **Platzhalter** — die
endgültigen legt der Einbau fest.

---

## 0 · Drei Befunde vorab, die den Entwurf beeinflussen

1. **`ablauf.js` kann keine 8 eigenständigen Handys simulieren.** [belegt]
   `ablauf.js` hängt alle Tabs in *einen* Browser-Kontext, weil `fbshared.js` über
   `BroadcastChannel('fbtest')` verbindet — und der wirkt nur innerhalb eines
   Kontexts. Im selben Kontext teilen sich alle Tabs aber den `localStorage`, und
   der Handy-Buzzer hält sein Konto genau dort (`buzzer/index.html:848, 1660`,
   Schlüssel `buzzAccount`). Acht Handy-Tabs würden sich gegenseitig das Konto
   überschreiben. Außerdem ist `onDisconnect` in `fbshared.js:86` ein No-op —
   Netzabriss ist dort nicht prüfbar.
   → **Folge:** `ablauf.js` bekommt 1 echtes Handy + 7 „virtuelle“ Spieler, die
   direkt in die Ersatz-DB schreiben. Die echten 8 Handys laufen in `geraete.js`
   (eigener Kontext je Gerät, `relay.js`), siehe Teil 3.
2. **Der Spiegel steht, sobald das Hostfenster im Hintergrund ist.** [belegt]
   `scheduleBoardMirror` (`js/feud.js:1126`) hängt an `requestAnimationFrame`.
   Wechselt der Host am Laptop in einen anderen Tab oder minimiert das Fenster,
   friert die Leinwand ein (HANDOFF 2026-10-17, `f8bb712`). Bei 90 min Show und
   einem Host, der nebenbei Musik oder Regeln aufruft, ist das das
   wahrscheinlichste „Absturz“-Erlebnis, obwohl nichts abstürzt.
3. **Handy-Sperre ist nur halb abgedeckt.** [belegt] `buzzer/index.html:1619–1630`
   holt ein Wake Lock und erneuert es bei `visibilitychange`. `geraete.js` sagt
   selbst: „Nicht abgedeckt: … Bildschirmsperre/Wake-Lock, App-Wechsel“. Eine
   gesperrte Seite verliert die Verbindung → `onDisconnect` löscht die Presence →
   der Host sieht einen Spieler „weg“, der in 20 s wieder da ist. Für eine Show
   mit *Pflicht*-Eingaben jeder Runde (Würfeln, Minispiel) ist das ein
   Spielblocker, beim bisherigen Buzzer war es nur ein verpasster Buzz.

---

## 1 · Risikoliste (8 Spieler, Handys, 90 min)

Spalten: **Risiko** · **Wirkung in der Show** · **Gegenmaßnahme** · **Regel**.
Reihenfolge nach Eintrittswahrscheinlichkeit × Schaden (eigene Einschätzung).

### 1.1 Verbindung und Geräte

| # | Risiko | Wirkung | Gegenmaßnahme | Regel |
|---|---|---|---|---|
| R1 | **Bildschirmsperre / App-Wechsel** am Handy (WhatsApp, Foto) | Presence fällt weg, Würfel/Minispiel wartet auf jemanden, der „nicht da“ ist | (a) Presence-Verlust ≠ Ausstieg: Host markiert erst nach **60 s** ohne Presence „abwesend“. (b) Jede Pflicht-Eingabe hat eine **Frist**, danach handelt der Host stellvertretend (Würfel: Host würfelt; Minispiel: letzter Platz, 0 Münzen; Abstimmung: Enthaltung). (c) Handy baut seinen Screen beim Zurückkommen **nur aus der Phase in Firebase** auf, nicht aus lokalem Gedächtnis. (d) Wake Lock bleibt; zusätzlich Hinweis in der Lobby „Bildschirm-Sperre aus“. | 3.6 (Rundennummer), 3.5, geraete.js-Lücke |
| R2 | **Handy lädt neu** (Wischgeste, iOS wirft Tab aus dem Speicher) | Spieler verliert Inventar-Anzeige oder kann doppelt würfeln | **Wahrheit liegt beim Host**, nicht am Handy. Inventar, Münzen, Kronen in `buzzer/kj/spieler/{key}` (vom Host geschrieben, je Spieler ein Knoten, Handy hört nur auf den eigenen). Eigene Eingabe der laufenden Runde liegt unter `…/{round}/{key}`; das Handy prüft nach dem Laden „habe ich in *dieser* Runde schon?“ — wie `buzzedThisRound` (geraete.js prüft genau das für den Buzzer). | 3.6, 3.9 |
| R3 | **Host lädt neu (F5) / Laptop-Akku / Browser-Absturz** | Spielstand weg, oder Handys hängen in alter Sperre | `js/resume.js` (`RESUME_KEY='liveGame'`, `resumeSaveSoon` nach 400 ms) um Kronenjagd erweitern: **gesamter** Zustand inkl. Phase, Zugreihenfolge, wer schon gezogen hat, laufende `round`-IDs der Kanäle und Frist-Endzeit. **Wichtig:** nach F5 mitten in einer Eingabephase die **gespeicherte** Rundennummer wieder anhängen, *nicht* `nextRoundId` ziehen — sonst sind alle schon abgegebenen Stimmen/Gebote verloren und die Handys geben neu ab. `nextRoundId` nur für eine wirklich neue Phase. | 3.6, 3.4 (Reset), ablauf.js „F5: … ohne Klick weiter“ |
| R4 | **Netzabriss einzelnes Handy** (WLAN-Wechsel, Keller) | Eingabe geht verloren oder kommt verspätet in der nächsten Phase an | Jede Eingabe trägt die `round`; Host verwirft Eingaben mit falscher Runde (`makeRoundChannel` hängt erst nach dem Schreiben der neuen Runde an, `js/core.js:160ff`). Banner „Verbindung verloren“ gibt es schon (`#conn`, geraete.js prüft ihn). Gegenprobe: Eingabe offline abgeschickt → kommt nach Rückkehr an, **wenn** die Phase noch offen ist, sonst wird sie verworfen und das Handy zeigt „zu spät“. | 3.6 |
| R5 | **Hostfenster im Hintergrund** → Leinwand friert (Befund 0.2) | Publikum sieht Standbild, Figuren laufen nicht | (a) Hinweis im GM-Panel, solange `document.hidden` am Host: „Leinwand steht – Hauptfenster nach vorn“. (b) Ablauf-Anleitung: Beamer-Fenster auf zweitem Bildschirm, Hostfenster sichtbar lassen. (c) Wo Bewegung wichtig ist (Figurenlauf, Kronensprung), Beamer-Eigenskript nach 4.8-Ausnahme erwägen — läuft auch, wenn der Host verdeckt ist? **Nein**: es wird ja vom Spiegel ausgelöst. Also bleibt (a)+(b). | 4.8, CLAUDE „Durchgeh-Seite“ |
| R6 | **Spieler kommt zu spät** | Neues Konto wird heute **gesperrt** (`joinLocked`, `nameAllowed()`, `buzzer/index.html:944`; geraete.js „Nachzügler … gesperrt“) | Bewusste Host-Entscheidung statt Automatik: GM-Knopf „Nachzügler aufnehmen“ setzt den Namen auf `lockedNames` und legt ihn mit **Aufholpaket** an (Vorschlag: Median der Münzen, 0 Kronen, kein Gegenstand, Figur auf Start). Nur zwischen zwei Runden, nie mitten in einer Phase. | 3.4 (Phasenwache), 3.9 (eine Funktion für „Spieler anlegen“) |
| R7 | **Spieler geht früher** | Figur blockiert Zugreihenfolge, ist Duell-/Dieb-Ziel, zählt bei Abstimmungen mit | GM-Knopf „Spieler aussteigen lassen“: Status `weg`, Figur wird **übersprungen**, nicht wählbar als Ziel, zählt nicht für „alle haben abgegeben“, bleibt in der Endwertung mit Stand zum Ausstieg (ausgegraut). Kein Löschen — Undo muss es zurücknehmen können. | 3.4, 3.5 (Beamer, GM, Handy stimmen überein) |
| R8 | **Firebase-Gratiskontingent** (Spark) [Annahme, Zahlen vor Einbau in der Konsole prüfen]: RTDB 100 gleichzeitige Verbindungen, 1 GB Speicher, 10 GB/Monat Download | Bei 8 Handys + Host + Gamepad ≈ 10 Verbindungen — unkritisch. Download wird kritisch, wenn **breit** gehört wird | (a) Handys hören **gezielt**: Phase-Knoten + eigener Spielerknoten + offener Kanal. Nie `buzzer/kj` als Ganzes (sonst geht jede Figurbewegung × 8 raus). (b) **Keine Brettpositionen je Schritt** nach Firebase, nur Endfeld je Zug. (c) Größter Einzelposten ist vermutlich `gmremote/html` (ganzes GM-HTML bei jedem `updateGamemaster`, `js/buzzer.js:782`) — beim Einbau messen: Bytes je Schreibvorgang × Anzahl in einer 90-min-Probe (`relay.zaehler`). Faustrechnung: 2 000 Schreibvorgänge × 3 KB × 10 Hörer = 60 MB je Show → unkritisch; 20 KB GM-HTML × 1 500 Updates = 30 MB nur fürs Gamepad. | 3.6 („Nur Verweise, keine Nutzlast“, „gezielt hören“) |

### 1.2 Gleichzeitigkeit und Doppelungen

| # | Risiko | Wirkung | Gegenmaßnahme | Regel |
|---|---|---|---|---|
| R9 | **Doppeltipp am Handy** (Würfeln, Kaufen, Gegenstand) | Zwei Würfe, Münzen doppelt abgezogen | Dreifach: (1) Handy sperrt lokal sofort nach dem Tipp; (2) Eingabe als `set` auf **eigenen Schlüssel** (`…/{round}/{key}`), nicht `push` — zweites Schreiben überschreibt nur; (3) Host wertet je Spieler und Runde **einmal** (Merker `verarbeitet[key]=round`). | 3.4 („Jede Aktion prüft ihre Phase“), 3.6 |
| R10 | **Doppelklick / Doppelbefehl im GM-Panel oder Gamepad** („Nächster Zug“, „Minispiel auswerten“) | Zug springt zweimal, ein Spieler wird übersprungen | Jede Host-Funktion beginnt mit Phasenwache, *danach* `undoStack.save()`. Abnahme-Punkt „jeder Knopf zweimal“. Gamepad-Befehle kommen nach Netzabriss **verspätet** an (geraete.js „verspäteter Strike kommt an“) — die Phasenwache muss auch einen 10 s alten Befehl abweisen. | 3.4 |
| R11 | **Gleichzeitige Gegenstände** (zwei Diebe auf dasselbe Ziel, Dieb gegen Schild, Platztausch mit jemandem, der selbst tauscht) | Je nach Ankunftsreihenfolge anderes Ergebnis, nicht nachvollziehbar | **Gegenstände werden in der Einsetzphase nur gesammelt**, der Host löst sie danach in **fester, sichtbarer Reihenfolge** auf: Schild zuerst, dann Dieb, dann Platztausch, dann Würfel-Gegenstände; innerhalb einer Sorte nach Platzierung (Letzter zuerst) oder Sitzreihenfolge. Ankunftszeit entscheidet **nie**. Beamer zeigt die Auflösung Zeile für Zeile. Dieb auf leeres Ziel: nimmt, was da ist (`Math.min`), nie negativ. | 3.4, 3.8 (IST-Wert), 4.5 |
| R12 | **„Wer zuerst“-Mechanik** (Kronenfeld kaufen, Schnellquiz-Buzz) | Zwei Gewinner | Wo Erster gewinnt: `transaction`, nicht `set` (TP-Rad, `geraete.js` prüft „zwei Finger, genau ein Dreh“). Reihenfolge bei Schnellquiz über `ServerValue.TIMESTAMP` (HANDOFF `e5f1082`: Buzzer sortiert danach), nicht über Handy-Uhr. | 3.6 |
| R13 | **Alle würfeln gleichzeitig** — Würfelwert vom Handy | Manipulierbar (Firebase offen, HANDOFF 2026-10-22), bei Neuladen neu würfelbar | Handy sendet nur „ich würfle“, **der Host zieht die Zahl** und schreibt sie zurück. Neuladen ändert nichts am Wert. Test kann `Math.random` am Host festnageln (wie ablauf.js `Math.random = () => 0`). | 3.4, 3.9 |

### 1.3 Zeit, Pause, Countdown

| # | Risiko | Wirkung | Gegenmaßnahme | Regel |
|---|---|---|---|---|
| R14 | **Pause während Countdown** | Handys zählen weiter, Eingaben nach „Zeit um“, oder Timer startet nach Pause neu bei voller Zeit | Countdown als **Endzeitpunkt** in Firebase (`endsAt`, Serverzeit), Handys rechnen mit `.info/serverTimeOffset` (die Stubs liefern 0, `fbrelay.js:10`). Pause schreibt `pausedLeft = endsAt − jetzt` und `endsAt = null`; Weiter schreibt `endsAt = jetzt + pausedLeft`. Eingaben während Pause: Handy gesperrt, Host verwirft. Gegenprobe: Pause bei 3 s Rest, 60 s warten, Weiter → 3 s, nicht 0 und nicht 20. | 3.7 (einmal mehr zeichnen), 4.7 |
| R15 | **Timer-Sperre zeichnet nicht nach** (Knopf bleibt grau, wenn Countdown/Sperre abläuft) | Spieler kann nach Pause nicht mehr abgeben | Intervall nach 3.7-Muster: `if (!lockUntil) return; if (!locked()) lockUntil = 0; refresh();` | 3.7 |
| R16 | **Pause trifft Animation** (Figur mitten im Lauf, Kronensprung) | Animation startet nach Pause von vorn oder springt | Laufweg als CSS-Variable am Element (Startfeld, Zielfeld, `--t0`); Pause setzt `animation-play-state: paused` über eine Klasse am Brett, nicht durch Neuschreiben. Spiegel patcht nur Attribute (`morphMirror`). | 4.7, 4.8 |
| R17 | **Handy-Uhr falsch** (Zeitzone, Uhr 2 min nach) | Countdown auf Handys ungleich | Siehe R14: nie `Date.now()` am Handy gegen eine Host-Zeit vergleichen, immer Offset. Rundennummer bleibt `Date.now()` am **Host** — das ist nur Eindeutigkeit, keine Zeitrechnung. | 3.6 |

### 1.4 Rechnen und Wertung

| # | Risiko | Wirkung | Gegenmaßnahme | Regel |
|---|---|---|---|---|
| R18 | **Gleichstand Endwertung** | Zwei Sieger ohne Regel, Host improvisiert | Feste Kette, in der Anleitung **und** auf der Siegerkarte sichtbar: Kronen → Münzen → Minispiel-Siege → geteilter Platz (kein Würfel-Stechen ohne Ansage). Siegerehrung muss geteilte Plätze darstellen können (zwei auf Platz 1, dann Platz 3). | 4.5, 3.9 |
| R19 | **Gleichstand Minispiel** (Schätzen gleich nah, Abstimmung gleich viele Stimmen) | Wer bekommt die Münzen? | Gleich nah = gleicher Platz, gleiche Münzen („1, 1, 3“). Abstimmung „wer verliert Münzen“ bei Gleichstand: **alle** Gleichstehenden verlieren, oder niemand — eine Regel, festgelegt, getestet. | 3.9 |
| R20 | **Rundungsfehler** (Hälfte der Münzen, Prozent-Bonus, Verteilen auf mehrere) | Münzen mit Komma, negative Münzen, Summe ändert sich beim Verteilen | Münzen sind **ganze Zahlen**, gerechnet wird mit `Math.floor` beim Abziehen beim Opfer und *derselbe* Betrag beim Empfänger (nie getrennt runden). Verteilen: Rest nach Platzierung. Untergrenze 0 (`Math.max(0, …)`). Geprüft wird die **Summe aller Münzen** vor/nach jedem Transfer-Feld (Invariante). | 3.8, 4.5 |
| R21 | **Eingabe mit Komma/Punkt** (Schätzen, geheimes Gebot) | „1.299,99“ wird 1,299 | Vorhandenen Parser von PIH/Zahlenstrahl benutzen, keinen zweiten (HANDOFF `b63815d`: getippte Werte wurden zu Kommazahlen; geraete.js tippt `'390.000'`, `'1.299,99'`). | 3.9 |
| R22 | **Kronenfeld springt auf belegtes/gleiches Feld** oder in Reichweite aller | Krone zu billig / nie erreichbar | Sprungziel: zufällig, aber ≥ 6 Felder von jeder Figur weg und nie dasselbe Feld; Fallback nach 20 Versuchen „irgendein anderes Feld“. Test mit festem `Math.random`. | 3.8 |
| R23 | **Positionsrechnung im Rundkurs** (Feld 31 + 4) | Figur läuft ins Leere | `(pos + n) % FELDER`, Rückwärts `((pos − n) % F + F) % F`. Platztausch tauscht IST-Positionen. | 3.8 |

### 1.5 Anzeige, Spiegel, Lesbarkeit

| # | Risiko | Wirkung | Gegenmaßnahme | Regel |
|---|---|---|---|---|
| R24 | **Spiegel-Last bei 8 laufenden Figuren** | Wird je Frame `style` geschrieben (JS-Animation), läuft je Frame ein `morphMirror` über den ganzen `body` → Ruckeln, Stillstand bei verdecktem Host | Figurenlauf **nur CSS**: Host setzt einmal je Zug `style="--von:3;--nach:7;--start:…"` und eine Klasse; Feldkoordinaten als CSS-Variablen je Feld (`--x`, `--y`), Bewegung per `transition`/`@keyframes` mit `calc()`. Acht Figuren nacheinander, nicht acht parallele JS-Schleifen. **Messbar:** Anzahl Mutationen am Brett pro Sekunde während eines Zugs (Abnahme A11). | 4.8, 4.7 |
| R25 | **Spielernamen mit Sonderzeichen** in Brett, Abstimmungsliste, Ziel-Auswahl (`onclick`-Strings) | Knopf tut wortlos nichts (O'Brien) | `escapeHtml` / `escAttr` / `escJsArg`, Ziel-Knöpfe über Schlüssel (`key`), nicht über Namen. `import-auditor` vor dem Push laufen lassen. | 3.2, 3.3 |
| R26 | **8 Namen + Münzen + Kronen am Beamer** nicht lesbar aus 3 m | Publikum kann Stand nicht verfolgen | Fest 8 Farben (Palette, kontrastgeprüft in allen ~20 Richtungen), Kürzel/Avatar an der Figur, Stand-Leiste mit max. 8 Zeilen, kein Kleingedrucktes. `shots.js` Höhenprüfung bei 1280×720. | 4.1, 4.2, 4.6 |
| R27 | **Setup/Spielerliste/Inventar auf dem Beamer sichtbar** | Geheime Gebote/Inventar verraten | Geheimes nur aufs Handy; Host-Ansichten in `boardStyleCss` ausblenden (wie `#stumm-balken`). Abnahme 5 „Zuschauerfenster: Setup … nicht zu sehen“. | 4.1, 5 |
| R28 | **GM-Panel zeigt alten Stand** (z. B. „5/8 gewürfelt“) | Host wartet auf etwas, das längst da ist | Jeder Firebase-Handler ruft `updateGamemaster()` (PIH-Anlass `66616c9`). | 3.5 |
| R29 | **Globales `querySelector`** in Tests/Code | Trifft unsichtbares Element einer anderen Show | Immer vom Screen aus: `getElementById('kj-screen').querySelector(…)`. | 5.1 |

### 1.6 Lange Laufzeit (90 min)

| # | Risiko | Wirkung | Gegenmaßnahme | Regel |
|---|---|---|---|---|
| R30 | **Listener stapeln sich** (je Runde neu `on('value')`) | Nach 12 Runden 12-facher Handler, Münzen 12× gutgeschrieben | `makeRoundChannel.attach()` ruft selbst `detach()` (`js/core.js:186`) — benutzen, nicht eigene `on()`. Test: nach 12 Runden Zahl der Handler-Aufrufe je Eingabe = 1. | 3.9 |
| R31 | **Undo-Stapel und Resume-Speicher wachsen** | `localStorage` voll → Absturzsicherung schweigt | Undo-Tiefe begrenzen; Resume speichert nur den Zustand, keine Historie. `storeSaveData`-Warnung greift (HANDOFF `e5f1082`, `ecff8bd`). | 3.4 |
| R32 | **Neues Spiel nach Abbruch** erbt alten Stand | Münzen/Inventar aus voriger Partie | `kjReset()` setzt **alles** zurück: Zustand, Undo, Kanäle, `buzzer/kj/spieler/*` auf `null` (nicht `{}` — schreibt Firebase nicht, 3.6). | 3.4, 3.6 |
| R33 | **Abbruch mitten im Zug** | Handys bleiben im Würfel-Screen | Beenden schließt alle Kanäle, setzt Phase auf `null`, Handys → Lobby (ablauf.js prüft das für alle Shows). | 5 |

---

## 2 · Abnahmeliste KRONENJAGD (ergänzt BAUPLAN 5, ersetzt sie nicht)

Alles aus BAUPLAN 5 gilt weiter. Zusätzlich, jeweils mit Ersatz-DB, **nie** Live:

**Ablauf**
- [ ] A1 Start mit < 3 Spielern → saubere Meldung; mit 3, 6 und 8 Spielern startbar.
- [ ] A2 Eine **volle Partie** mit 8 (simulierten) Spielern läuft von Lobby bis Siegerehrung durch, ohne Host-Eingriff außer „Weiter“ (Rundenzahl im Test auf 4 inkl. 3 Finalrunden, sonst zu lang).
- [ ] A3 Rundenzahl-Einstellung wirkt: 12 Runden → genau 12, Finale ab Runde 10.
- [ ] A4 Jeder Feldtyp wird mindestens einmal ausgelöst (Test nagelt Würfel fest): Münzen+, Pech−, Ereignis, Duell, Laden, Abstimmung, Kronenfeld (mit genug **und** mit zu wenig Münzen).
- [ ] A5 Jeder Gegenstand einmal eingesetzt, dazu die Kollisionen aus R11 (2× Dieb auf ein Ziel, Dieb gegen Schild, Tausch gegen Tausch) — Ergebnis entspricht der festgelegten Reihenfolge, unabhängig von der Ankunftsreihenfolge (zweimal mit vertauschter Reihenfolge laufen lassen, Ergebnis gleich).
- [ ] A6 Inventar voll (3) → vierter Kauf abgewiesen, keine Münzen abgezogen.

**Rechnen**
- [ ] A7 Invariante: Summe aller Münzen ändert sich nur an Feldern/Minispielen, die Münzen erzeugen/vernichten; bei Transfers (Dieb, Duell, Abstimmung) bleibt sie gleich. Keine negativen Münzen, keine Kommazahlen.
- [ ] A8 Gleichstand Minispiel (2 gleich nah) und Endwertung (gleiche Kronen, gleiche Münzen) → festgelegte Regel, Siegerkarte zeigt geteilten Platz.

**Pause und Zeit**
- [ ] A9 Pause in **jeder** Phase (Einsetzen, Würfeln, Figurenlauf, Feldaktion, Minispiel-Countdown, Auswertung, Siegerehrung): Beamer Pausenkarte mit Zwischenstand, alle Handys „Pause“, Countdown steht; Weiter → Restzeit stimmt (± 1 s).
- [ ] A10 Eingabe während Pause wird nicht gewertet; Handy zeigt das.

**Spiegel / Beamer**
- [ ] A11 Während ein Zug mit 8 Figuren läuft: Zahl der `style`-Mutationen am Brett im Hauptfenster ≤ ~2 je Figur und Zug (nicht ~60/s). Messung per `MutationObserver` im Test.
- [ ] A12 Beamer zeigt nach F5 am Host wieder das Brett mit allen 8 Figuren auf ihren Feldern (ablauf.js-Muster „Beamerfenster wieder angehängt“).
- [ ] A13 Inventar, geheime Gebote, Abstimmungsstand vor Auflösung: **nicht** im Zuschauerfenster.

**Handys**
- [ ] A14 Jeder Handy-Screen der Show (Einsetzen, Würfeln, Ziel wählen, Laden, Abstimmung, jedes Minispiel, Pause, Warten, Ergebnis) bei 320 px Breite (iPhone SE) ohne Querüberlauf (`passt()` aus geraete.js).
- [ ] A15 Doppeltipp auf jeden Handy-Knopf → genau eine Wirkung (R9).
- [ ] A16 Handy neu geladen in jeder Eingabephase → gleicher Screen, eigene Abgabe bleibt, kein zweites Mal möglich.
- [ ] A17 Handy 30 s offline während Minispiel → Host handelt nach Frist stellvertretend; Handy kommt zurück und ist in der **aktuellen** Phase, nicht in der alten.
- [ ] A18 Handy 90 s offline (Sperre simuliert) → GM zeigt „abwesend“, Zug wird übersprungen/stellvertretend gespielt; bei Rückkehr wieder „da“.
- [ ] A19 Nachzügler: ohne Host-Freigabe gesperrt; mit Freigabe zwischen zwei Runden aufgenommen, Aufholpaket korrekt.
- [ ] A20 Ausstieg eines Spielers: Figur übersprungen, kein Ziel mehr, Abstimmung wartet nicht auf ihn, Undo holt ihn zurück.

**Host**
- [ ] A21 Host-F5 in jeder Phase → gleiche Phase, abgegebene Eingaben der laufenden Runde **bleiben** (R3: gespeicherte Rundennummer, keine neue).
- [ ] A22 Gamepad-Befehl nach Netzabriss verspätet → nur ausgeführt, wenn Phase noch passt.
- [ ] A23 Jeder GM-Knopf in `GM_REMOTE_ALLOWED_FNS`, jeder zweimal gedrückt, Undo an jeder Stelle (BAUPLAN 5, hier ausdrücklich auch „Nachzügler aufnehmen“, „Aussteigen“, „Pause“).
- [ ] A24 Ton: nur WebAudio, keine Netzanfrage außer Firebase (Offline-Lauf wie HANDOFF `1495dfb`: alles außer 127.0.0.1 abgewiesen → Show läuft, Siegerbildschirm erscheint).
- [ ] A25 `prefers-reduced-motion` (`shots.js --reduced`): Figuren springen statt zu laufen, nichts läuft endlos.
- [ ] A26 Firebase-Verkehr einer Testpartie gemessen (`relay.zaehler` + Bytes) und hochgerechnet auf 90 min — Zahl steht im HANDOFF.
- [ ] A27 Alle ~20 Richtungen + Studio-Blau: Brett, 8 Spielerfarben unterscheidbar, Kontaktbogen **angesehen** (`/design-pruefung`).

**Ehrlich als ungeprüft zu benennen**, bis zum ersten echten Abend: echte iPhones mit
Sperre, echte Funklöcher, Wake Lock auf iOS, Lautstärke/Ton im Raum, wie lange eine
echte Runde mit 8 Menschen dauert (die 70-min-Schätzung ist ungemessen).

---

## 3 · Entwurf: die Show in `ablauf.js` und `geraete.js`

### 3.1 Aufteilung

| Werkzeug | Was es prüft | Handys |
|---|---|---|
| `ablauf.js` (fbshared, ein Kontext) | Spiellogik und Screenwechsel einer **ganzen Partie**, Pause, Host-F5, Gleichstand, Invariante, Spiegel-Last | **1 echtes Handy** (`Sony`) + **7 virtuelle** (schreiben über `firebase.database()` im Host-Tab direkt in die Kanäle — derselbe Pfad, den ein Handy nimmt) |
| `geraete.js` (relay, Kontext je Gerät) | Echte Touch-Bedienung, gleichzeitige Eingaben, Netzabriss, Neuladen, Nachzügler, Überlauf auf kleinen Geräten | **8 echte Handys**: 3 WebKit (iPhone 15, iPhone SE, iPhone 13 mini) + 5 Chromium (Pixel 7, Galaxy S9+, Pixel 5, Galaxy A55 o. ä., Moto G) + Gamepad |

Warum nicht 8 in `ablauf.js`: Befund 0.1 (gemeinsamer `localStorage`, kein
`onDisconnect`). Laufzeit `geraete.js` heute ~1,5 min mit 5 Geräten [belegt, CLAUDE.md];
mit 9 Geräten geschätzt 3–4 min [Annahme] — eigener Schalter `--nur kronenjagd`,
damit die Altlauf-Zeit nicht wächst.

### 3.2 Gemeinsame Bausteine (in beiden Dateien bzw. als `kj-helfer.js` daneben)

```js
// Platzhalter-Namen: kjStart, kjState, kjNextPhase, Kanäle buzzer/kj*, Screens screen-kj*
const SPIELER = ['sony','anna','bert','carla','dora','emil','fiona','gus'];

/** Accounts fuer 8 Spieler anlegen (Ersatz-DB). */
const konten = now => Object.fromEntries(SPIELER.map((k, i) => [k, {
  name: k[0].toUpperCase() + k.slice(1) + (k === 'gus' ? " O'Brien" : ''),   // R25: Sonderzeichen
  team: null, avatar: '🙂', color: '#888', seen: now, stats: { buzzes: 0, wins: 0, games: 0 } }]));

/** Host bis zum ersten Zug bringen, Intro/Tutorial weg, Wuerfel festnageln. */
async function kjBisZumZug(host, { runden = 4, wuerfel = [3,1,4,1,5,2,6,2] } = {}) {
  await host.evaluate(({ runden, wuerfel }) => {
    showScreen('kj-setup-screen');
    Object.assign(roster('kj'), { selected: new Set(SPIELER_IM_TEST), guests: [], seeded: true });
    fieldSet('kj-runden', runden);
    let i = 0; window.__kjWuerfel = () => wuerfel[i++ % wuerfel.length];   // Test-Haken im Host [Annahme]
    kjStart();
  }, { runden, wuerfel });
  await weg();   // Overlays wie in ablauf.js entfernen
  await host.evaluate(() => kjNachIntro());
}

/** Zustand lesen, den alle Pruefungen brauchen. */
const kjStand = host => host.evaluate(() => ({
  phase: kjState.phase, runde: kjState.runde,
  muenzen: Object.fromEntries(kjState.spieler.map(s => [s.key, s.muenzen])),
  kronen: Object.fromEntries(kjState.spieler.map(s => [s.key, s.kronen])),
  pos: Object.fromEntries(kjState.spieler.map(s => [s.key, s.pos])),
  summe: kjState.spieler.reduce((a, s) => a + s.muenzen, 0),
}));

/** Invariante R20/A7 nach jedem Transfer-Schritt. */
function invariante(vor, nach, erlaubteAenderung = 0) {
  check('Muenzsumme stimmt', nach.summe === vor.summe + erlaubteAenderung, { vor: vor.summe, nach: nach.summe, erlaubteAenderung });
  check('Keine negativen/Komma-Muenzen', Object.values(nach.muenzen).every(m => Number.isInteger(m) && m >= 0), nach.muenzen);
}
```

### 3.3 `ablauf.js` — neuer Block „Show 6: Kronenjagd“

```js
// ── Show 6: Kronenjagd (1 echtes Handy + 7 virtuelle) ──
// Virtuelle Spieler schreiben genau dorthin, wohin ein Handy schreibt.
const virtuell = (pfad, key, wert) => host.evaluate(([p, k, w]) =>
  firebase.database().ref(p).once('value').then(s => {
    const r = (s.val() || {}).round;                    // aktuelle Rundennummer lesen
    return firebase.database().ref(p + '/eingaben/' + k).set({ ...w, round: r });
  }), [pfad, key, wert]);
const ANDERE = SPIELER.filter(k => k !== 'sony');

await host.evaluate(n => firebase.database().ref('buzzer/players').update(n), konten(Date.now()));
await kjBisZumZug(host);
check('KJ: Handy im Einsetz-/Wuerfel-Screen', ['screen-kjitem','screen-kjwurf'].includes(await screen()), await screen());

// Wuerfeln: Sony tippt doppelt (R9), 7 virtuelle wuerfeln
await handy.click('#kjwurf-btn'); await handy.click('#kjwurf-btn', { force: true }).catch(() => {});
for (const k of ANDERE) await virtuell('buzzer/kjwurf', k, { los: true });
await warte(500);
check('KJ: 8 Wuerfe beim Host, Sony genau einmal', await host.evaluate(() =>
  Object.keys(kjState.wuerfe).length === 8 && kjState.wurfZaehler.sony === 1));

// Host-F5 mitten in der Eingabephase (R3/A21): Abgaben bleiben
await host.evaluate(() => kjTestPhase('minispiel-schaetzen'));   // [Annahme] Testhaken
await handy.fill('#est-input', '1.299,99'); await handy.click('#est-send');   // R21
for (const k of ANDERE.slice(0, 3)) await virtuell('buzzer/kjspiel', k, { wert: 1300 }); // Gleichstand (R19)
await warte(900);
await host.reload({ waitUntil: 'load' }); await host.evaluate(hideGate);
await warte(1500);
check('KJ F5: gleiche Phase, 4 Abgaben noch da', await host.evaluate(() =>
  kjState.phase === 'minispiel' && Object.keys(kjState.minispiel.eingaben).length === 4));
check('KJ F5: Handy nicht erneut im Eingabefeld (schon abgegeben)', (await screen()) !== 'screen-estimate', await screen());

// Pause bei laufendem Countdown (R14/A9)
const rest = await host.evaluate(() => { kjPause(); return kjState.pausedLeft; });
await warte(3000);
check('KJ Pause: Handy zeigt Pause', (await screen()) === 'screen-wait' || (await screen()) === 'screen-kjpause');
await virtuell('buzzer/kjspiel', 'emil', { wert: 5 });
check('KJ Pause: Eingabe waehrend Pause verworfen', await host.evaluate(() => !kjState.minispiel.eingaben.emil));
const nachWeiter = await host.evaluate(() => { kjWeiter(); return kjState.endsAt - Date.now(); });
check('KJ Weiter: Restzeit wie vor der Pause (±1 s)', Math.abs(nachWeiter - rest) < 1000, { rest, nachWeiter });

// Gleichstand-Auswertung, Invariante
const vor = await kjStand(host);
await host.evaluate(() => kjMinispielAuswerten());
const nach = await kjStand(host);
check('KJ Gleichstand: gleich nah = gleiche Muenzen', nach.muenzen.anna - vor.muenzen.anna === nach.muenzen.bert - vor.muenzen.bert);
invariante(vor, nach, await host.evaluate(() => kjState.letzteAusschuettung));

// Spiegel-Last bei 8 laufenden Figuren (R24/A11)
await host.evaluate(() => openBoardPopout()); await warte(1500);
const mutationen = await host.evaluate(async () => {
  const brett = document.getElementById('kj-brett'); let n = 0;
  const mo = new MutationObserver(l => { n += l.filter(m => m.attributeName === 'style').length; });
  mo.observe(brett, { attributes: true, subtree: true });
  kjAlleZiehen();                      // 8 Figuren nacheinander [Annahme]
  await new Promise(r => setTimeout(r, 8000)); mo.disconnect(); return n;
});
check('KJ Spiegel: <= 2 style-Mutationen je Figur', mutationen <= 16, { mutationen });
check('KJ Beamer: 8 Figuren gespiegelt', await host.evaluate(() =>
  boardWin.document.querySelectorAll('#kj-brett .kj-figur').length === 8));

// Ganze Partie (4 Runden) im Schnelllauf, Wuerfel festgenagelt
for (let r = 0; r < 4; r++) await host.evaluate(() => kjTestRundeAutomatisch());   // alle virtuell, Felder ausfuehren
check('KJ: Siegerehrung erreicht', await host.evaluate(() => screenActive('kj-sieger-screen')));
check('KJ: Handy zeigt Ergebnis', ['screen-kjergebnis','screen-lobby'].includes(await screen()));
await host.evaluate(() => kjQuit());
check('KJ Beenden: Handy in der Lobby', (await screen()) === 'screen-lobby');
```

### 3.4 `geraete.js` — Block „Kronenjagd mit 8 Handys“

```js
// ── Kronenjagd: 8 Geraete, echte Touch-Eingaben ──
const KJ_GERAETE = [
  ['iphone15', 'webkit',   'iPhone 15',        'sony'],
  ['iphoneSE', 'webkit',   'iPhone SE',        'anna'],    // 320 px: Ueberlauf (A14)
  ['iphone13m','webkit',   'iPhone 13 Mini',   'bert'],
  ['pixel7',   'chromium', 'Pixel 7',          'carla'],
  ['galaxyS9', 'chromium', 'Galaxy S9+',       'dora'],
  ['pixel5',   'chromium', 'Pixel 5',          'emil'],
  ['moto',     'chromium', 'Moto G4',          'fiona'],
  ['galaxyA',  'chromium', 'Galaxy S8',        'gus'],
].map(([name, engine, profil, key]) => ({ name, engine, profil: devices[profil], key }));
relay.set('buzzer/players', konten(Date.now()));
for (const h of KJ_GERAETE) {
  h.page = await geraet(h.name, h.engine, h.profil, { konto: { key: h.key, name: relay.get(`buzzer/players/${h.key}/name`), avatar: '🙂', color: '#888', pin: '1' } });
  await h.page.goto(base + '/buzzer/', { waitUntil: 'domcontentloaded' });
}
const kjScreens = async () => Object.fromEntries(await Promise.all(KJ_GERAETE.map(async h => [h.name, await screen(h)])));
check('KJ: 8 Handys in der Presence', await bis(() => Object.keys(relay.get('buzzer/presence') || {}).length >= 8, 8000));

await kjBisZumZug(host);

// 1) Alle 8 wuerfeln GLEICHZEITIG (Promise.all), zwei mit langer Leitung
relay.delay('iphoneSE', 700); relay.delay('moto', 400);
await Promise.all(KJ_GERAETE.map(h => h.page.locator('#kjwurf-btn').tap({ force: true, timeout: 3000 }).catch(() => {})));
check('KJ: 8 Wuerfe angekommen', await bis(() => host.evaluate(() => Object.keys(kjState.wuerfe).length === 8), 6000));
relay.delay('iphoneSE', 0); relay.delay('moto', 0);
const wuerfe = await host.evaluate(() => kjState.wuerfe);
const angezeigt = await Promise.all(KJ_GERAETE.map(h => h.page.evaluate(() => document.getElementById('kjwurf-zahl').textContent.trim())));
check('KJ: jedes Handy zeigt den Wurf, den der Host gezogen hat (R13)', KJ_GERAETE.every((h, i) => String(wuerfe[h.key]) === angezeigt[i]), { wuerfe, angezeigt });

// 2) Doppeltipp auf Kaufen (R9/A15)
await host.evaluate(() => kjTestFeld('sony', 'laden'));
const m0 = relay.get('buzzer/kj/spieler/sony/muenzen');
const kauf = KJ_GERAETE[0].page.locator('.kj-laden-item').first();
await kauf.tap({ force: true }); await kauf.tap({ force: true }).catch(() => {});
await warte(800);
check('KJ: Doppeltipp Kaufen = ein Kauf', m0 - relay.get('buzzer/kj/spieler/sony/muenzen') === await host.evaluate(() => KJ_LADEN[0].preis));

// 3) Zwei Diebe gleichzeitig auf dasselbe Ziel, einmal je Reihenfolge (R11/A5)
async function zweiDiebe(erst, dann) {
  await host.evaluate(() => kjTestSetup({ items: { anna: ['dieb'], bert: ['dieb'] }, muenzen: { carla: 7 } }));
  for (const n of [erst, dann]) { const p = KJ_GERAETE.find(h => h.name === n).page;
    await p.locator('.kj-item[data-item="dieb"]').tap(); await p.locator('.kj-ziel[data-key="carla"]').tap(); }
  await host.evaluate(() => kjItemsAufloesen());
  return host.evaluate(() => ({ anna: kjState.m('anna'), bert: kjState.m('bert'), carla: kjState.m('carla') }));
}
relay.delay('iphoneSE', 500);  const a = await zweiDiebe('iphoneSE', 'iphone13m');
relay.delay('iphoneSE', 0); relay.delay('iphone13m', 500); const b = await zweiDiebe('iphoneSE', 'iphone13m');
relay.delay('iphone13m', 0);
check('KJ: Diebe-Kollision unabhaengig von der Ankunft', JSON.stringify(a) === JSON.stringify(b), { a, b });

// 4) Duell: Ziel waehlen auf dem Handy, Ziel geht offline (R7)
await host.evaluate(() => kjTestFeld('carla', 'duell'));
relay.offline('galaxyS9', true);   // dora weg
check('KJ Duell: offline-Spieler nach Frist nicht waehlbar', await bis(() =>
  KJ_GERAETE[3].page.evaluate(() => !document.querySelector('.kj-ziel[data-key="dora"]:not([disabled])')), 70000));
relay.offline('galaxyS9', false);

// 5) Bildschirmsperre simuliert: Seite versteckt + Netz weg, 30 s (R1/A17)
const sp = KJ_GERAETE[0];
await sp.page.evaluate(() => { Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true }); document.dispatchEvent(new Event('visibilitychange')); });
relay.offline(sp.name, true);
await host.evaluate(() => kjTestPhase('minispiel-schaetzen', { frist: 5000 }));
await warte(6000);
check('KJ Sperre: Host wertet sony stellvertretend (letzter Platz)', await host.evaluate(() => kjState.minispiel.stellvertretend.includes('sony')));
relay.offline(sp.name, false);
await sp.page.evaluate(() => { Object.defineProperty(document, 'visibilityState', { value: 'visible', configurable: true }); document.dispatchEvent(new Event('visibilitychange')); });
check('KJ Sperre: Handy zurueck in der AKTUELLEN Phase', await bis(async () => (await screen(sp)) === (await host.evaluate(() => kjErwarteterHandyScreen('sony'))), 6000));

// 6) Neuladen jedes Handys in der Abstimmung (A16)
await host.evaluate(() => kjTestFeld('emil', 'abstimmung'));
for (const h of KJ_GERAETE.slice(0, 4)) await h.page.locator('.vote-opt').first().tap();
await Promise.all(KJ_GERAETE.map(h => h.page.reload({ waitUntil: 'domcontentloaded' })));
check('KJ: nach Neuladen haben die 4 Abstimmer keinen Knopf mehr, die 4 anderen schon', await bis(async () => {
  const r = await Promise.all(KJ_GERAETE.map(h => h.page.evaluate(() => !!document.querySelector('.vote-opt:not([disabled])'))));
  return r.slice(0, 4).every(x => !x) && r.slice(4).every(x => x);
}, 6000));
check('KJ: 4 Stimmen beim Host, nicht 8', await host.evaluate(() => Object.keys(kjState.stimmen).length === 4));

// 7) Pause vom Gamepad waehrend Countdown (A9)
await gpKnopf('Pause').first().tap();
check('KJ Pause vom Gamepad: alle 8 Handys Pause', await bis(async () => Object.values(await kjScreens()).every(s => s === 'screen-kjpause'), 5000), await kjScreens());
await gpKnopf('Weiter').first().tap();

// 8) Nachzuegler mit Freigabe (R6/A19) und Ausstieg (R7/A20)
// ... wie bestehender Nachzuegler-Block, dann host.evaluate(() => kjNachzueglerAufnehmen('hanna'))
// ... host.evaluate(() => kjAussteigen('fiona')); pruefen: Zug uebersprungen, nicht Ziel, Undo holt zurueck

// 9) Je Zustand: kein Querueberlauf, Bilder
for (const h of KJ_GERAETE) { const r = await h.page.evaluate(() => ({ b: document.documentElement.scrollWidth, f: innerWidth }));
  if (r.b > r.f + 1) check(`KJ: ${h.name} ohne waagerechtes Scrollen`, false, r); }
for (const h of KJ_GERAETE) await h.page.screenshot({ path: `${OUT}/geraete-kj-${h.name}.png` });

// 10) Firebase-Verkehr messen (R8/A26)
console.log('KJ Schreibvorgaenge:', ['buzzer/kjwurf', 'buzzer/kjspiel', 'buzzer/kj/phase', 'gmremote/html']
  .map(p => p + '=' + relay.zaehler('set', p)).join(' '));
```

### 3.5 Was der Einbau dafür an Haken braucht [Annahme]

Damit die Tests nicht 12 echte Runden abwarten müssen, braucht die Show wenige,
klar benannte Test-Einstiege — Vorbild sind die direkten Aufrufe in `ablauf.js`
(`loadRound()`, `ddfBeginVote()`, `pihBeginBids()`):

- Würfelquelle austauschbar (eine Funktion `kjWuerfelZiehen()`, die der Test über `Math.random` oder einen Haken festnagelt).
- `kjTestFeld(key, typ)`, `kjTestPhase(name, opts)`, `kjTestSetup({...})` — dürfen nur unter `?stumm=1` bzw. mit Ersatz-DB existieren, oder als normale Funktionen, die zufällig auch der Test benutzt (wie `ddfBeginVote`). Keine eigenen Spielwege nur für den Test (BAUPLAN 5.1: „die Wege nehmen, die der Host nimmt“).
- Eine Funktion `kjErwarteterHandyScreen(key)`, die aus dem Host-Zustand sagt, welchen Screen das Handy haben müsste — dieselbe Logik, die der Host zum Schreiben der Phase benutzt (3.9: eine Quelle).
- Gegenprobe nach 5.1 bei jedem Testpunkt: wäre er rot gewesen, wenn die Wache fehlte? Für R9/R11/A21 deshalb einmal bewusst mit ausgebauter Wache laufen lassen und rot sehen.

---

## 4 · Ergebnis

**Fertig:** Risikoliste (33 Punkte, je mit Gegenmaßnahme und Regelverweis),
Abnahmeliste (27 Punkte zusätzlich zu BAUPLAN 5), Testentwurf für `ablauf.js`
(1 echtes + 7 virtuelle Handys) und `geraete.js` (8 echte Geräte + Gamepad) als Skizze.

**Offen / ungeprüft:**
- Kein Code ausgeführt; alle Skizzen sind ungetestet und hängen an Platzhalternamen.
- Firebase-Spark-Grenzen aus dem Gedächtnis, nicht nachgesehen.
- Ob `fbrelay.js`/`relay.js` mit 9 gleichzeitigen EventSource-Verbindungen sauber laufen (HTTP/1.1-Grenze je Herkunft betrifft getrennte Kontexte nicht, ist aber ungemessen).
- `Moto G4`/`Galaxy S8`/`iPhone 13 Mini` als Playwright-Geräteprofile nicht in der installierten Version nachgesehen.
- Bildschirmsperre bleibt auch mit Skizze 3.4/5 nur simuliert (`visibilityState` + Netz weg) — echtes iOS-Verhalten erst am Abend.

**Empfehlung für den Einbau:**
1. Datenmodell zuerst festlegen: Host ist Wahrheit, je Spieler ein Firebase-Knoten, Phase-Knoten mit `round` und `endsAt` — daran hängen R1–R4, R9, R13, R14.
2. Stellvertreter-Regel mit Frist (R1) und Gegenstands-Reihenfolge (R11) als Spielregel in die Anleitung, nicht nur in den Code.
3. Figurenlauf ausschließlich CSS mit Variablen (R24); A11 als harte Testgrenze.
4. `resume.js` so erweitern, dass F5 die laufende Rundennummer **behält** (R3).
5. `geraete.js` hinter Schalter `--nur kronenjagd`, damit der Pflichtlauf nicht 4 min länger wird.
