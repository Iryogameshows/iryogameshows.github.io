# KRONENJAGD — Host-Erlebnis

Bereich: Tutorial fürs Publikum, GM-Panel je Phase, Moderationskarten.
Mockup: `gm.html` in diesem Ordner (direkt per Datei öffnen, zwei Phasen
umschaltbar, dazu der Pause-Zustand). Stand 2026-12-19.

Grundlage gelesen: `BRIEF.md`, `CLAUDE.md`, `BAUPLAN.md` 2.4 / 4.1 / 4.2 / 4.4,
`ddfTutorialSlides` / `ddfGmControlsHtml` / `updateGamemasterDdf` (`js/ddf.js`),
`runTutorial` (`js/feud.js`, nicht `core.js`), `GM_SHARED_CSS`,
`gmHeaderHtml`, `gmNotesPanelHtml` (`js/core.js`).

**Befund vorab:** Es gibt in keiner bestehenden Show einen Pause-Mechanismus
(`grep -i pause js/*.js` findet nur `showBlackPause` im Feud-Intro und
Audio-`pause()`). Die Pause ist also neu zu bauen, nicht wiederzuverwenden.

Phasen-Namen unten sind Vorschläge (`kjState.phase`). Wenn der Agent für den
Spielablauf andere wählt, gilt seine Liste; die Zuordnung Knopf → Phase bleibt.

---

## 1 · Tutorial-Folien (Publikum, Beamer)

Fünf Folien, je höchstens drei kurze Zeilen. Klassen aus `styles.css`
(`tut-big`, `tut-sub`, `tut-icon`, `tut-gold`, `tut-white`), aufgerufen wie
DDF: `runTutorial(kjTutorialSlides(), kjShowTitle)`.

Wie bei DDF zieht die Funktion ihre Zahlen aus den echten Einstellungen
(Rundenzahl, Preis der Krone, Finale-Runden) — eine Show mit 10 Runden darf
nicht mit 12 erklärt werden.

| # | Groß (Bebas) | Darunter (max. 2 Zeilen) | Bild |
|---|---|---|---|
| 1 | **Kronenjagd** | Jeder gegen jeden. `${runden}` Runden. Wer die meisten Kronen hat, gewinnt. | Krone (`gameCardIcon('kj')`, mit `tut-star-anim`) |
| 2 | **Würfeln am Handy** | Alle würfeln gleichzeitig. Dann laufen die Figuren — und das Feld zählt. | 📱 + Würfel |
| 3 | **Münzen sammeln** | Münzen gibt es auf Feldern und in Minispielen. `${preis}` Münzen = 1 Krone. | Münzstapel → Krone |
| 4 | **Die Krone wandert** | Wer das Kronenfeld erreicht, darf kaufen. Danach springt es weiter. | Mini-Brett mit leuchtendem Feld |
| 5 | **Jede Runde ein Minispiel** | Alle spielen mit, am Handy. Platz 1 kassiert am meisten. | Podest 1-2-3 |
| 6 | **Finale!** | Die letzten `${finale}` Runden zählen doppelt. Am Ende gibt es Bonuskronen. | 🏆 `tut-trophy-bounce` |

Bewusst **nicht** im Tutorial: Gegenstände, Duell, Abstimmung, Laden. Die
werden erklärt, wenn sie das erste Mal passieren (Karte „Erstes Mal …“ in
Abschnitt 3). Sechs Regeln am Stück merkt sich niemand; ein Duell, das gerade
vor allen passiert, versteht jeder.

Folie 6 entfällt, wenn der Host die Finale-Runden auf 0 stellt (wie DDF Folie 3
je nach Modus wechselt).

Schreibweise, damit es auf 3 m trägt: `tut-big` ≥ 2.4rem, `tut-sub` nie mehr
als zwei Zeilen, Zahlen in `<b>`. Keine Fließtextsätze mit Nebensatz.

```js
function kjTutorialSlides(){
  const runden = Math.max(1, Number(fieldVal('kj-rounds')) || 12);
  const preis  = Math.max(1, Number(fieldVal('kj-crown-price')) || 10);
  const finale = Math.max(0, Number(fieldVal('kj-final-rounds')) || 3);
  const s = [
    `<div class="tut-star-anim">${gameCardIcon('kj')}</div>
     <div class="tut-big tut-gold" style="font-size:3.2rem;">Kronenjagd</div>
     <div class="tut-sub">Jeder gegen jeden. <b>${runden}</b> Runden.<br>Die meisten Kronen gewinnen.</div>`,
    `<div class="tut-icon">📱🎲</div>
     <div class="tut-big tut-white" style="font-size:2.6rem;">Würfeln am Handy</div>
     <div class="tut-sub">Alle würfeln gleichzeitig.<br>Dann laufen die Figuren — und das Feld zählt.</div>`,
    `<div class="tut-icon">🪙</div>
     <div class="tut-big tut-white" style="font-size:2.6rem;">Münzen sammeln</div>
     <div class="tut-sub">Auf Feldern und in Minispielen.<br><b>${preis} Münzen = 1 Krone.</b></div>`,
    `<div class="tut-icon">👑</div>
     <div class="tut-big tut-gold" style="font-size:2.6rem;">Die Krone wandert</div>
     <div class="tut-sub">Wer das Kronenfeld erreicht, darf kaufen.<br>Danach springt es weiter.</div>`,
    `<div class="tut-icon">🥇🥈🥉</div>
     <div class="tut-big tut-white" style="font-size:2.6rem;">Jede Runde ein Minispiel</div>
     <div class="tut-sub">Alle spielen mit, am Handy.<br>Platz 1 kassiert am meisten.</div>`,
  ];
  if (finale) s.push(
    `<div class="tut-icon tut-trophy-bounce">🏆</div>
     <div class="tut-big tut-gold" style="font-size:2.8rem;">Finale!</div>
     <div class="tut-sub">Die letzten <b>${finale}</b> Runden zählen doppelt.<br>Am Ende gibt es Bonuskronen.</div>`);
  return s;
}
```

(„Zählen doppelt“ ist Platzhalter für die Finale-Regel des Regel-Agents —
Folie 6 muss genau die Verschärfung nennen, die er festlegt.)

---

## 2 · GM-Panel

### 2.1 Gerüst (für alle Phasen gleich)

Geschnitten nach BAUPLAN 2.4: `kjGmControlsHtml(pfx)` + `updateGamemasterKj()`
mit `gmHeaderHtml`, `.gm-body` (`gm-main` + `gm-side`), `.gm-actions`. Das
Handy-Gamepad spiegelt genau dieses Dokument, also muss **alles** — auch Pause
und Notfall — darin stehen und ohne `confirm()`/`prompt()` auskommen (die
gehen am gespiegelten Gamepad nicht).

```
┌ Kopf ──────────────────────────────────────────────────────────────┐
│ GAMEMASTER · Kronenjagd · Runde 7/12 · Minispiel   [⏸ PAUSE]  ⏱ 0:18│
├ gm-main ──────────────────────────────┬ gm-side ───────────────────┤
│ Was jetzt passiert (eine Zeile)       │ Rangliste: 👑 · 🪙 · Feld   │
│ Lösung / Ergebnis IMMER sichtbar      │ (Farbe, Name, Item-Symbole) │
│ Eingänge: wer hat getippt (Raster)    │ ▸ Eingriffe (zugeklappt)    │
│ geheime Inhalte (Stimmen, Gebote)     │ ▸ Nachzügler (nur wenn da)  │
│ Moderationskarte (eine, passend)      │ ▸ Verlauf  ▸ Notizen        │
├ gm-actions ───────────────────────────┴────────────────────────────┤
│ [GOLD: der eine Weg]  [grau] [grau]               [↩ Undo (orange)] │
└────────────────────────────────────────────────────────────────────┘
```

**Kopfzeile** (`gmHeaderHtml(title, subtitle, chip)` — der dritte Parameter
nimmt beides auf):
- Untertitel: `Kronenjagd · Runde 7/12 · <Phase>`; in den Finale-Runden
  `Runde 10/12 · FINALE` als `round-label warn`.
- **Pause-Knopf rechts im Kopf**, nicht in der Aktionsleiste. Grund: der Kopf
  scrollt nie weg (`flex-shrink:0`), steht immer an derselben Stelle und
  konkurriert nicht mit dem Gold-Knopf unten (BAUPLAN 4.4: ein lautester Knopf
  je Fläche). Optik: Umriss in Grau mit ⏸, 40 px hoch. Taste **Leertaste**
  im GM-Fenster und im Hauptfenster.
- Timer-Chip daneben, wenn ein Countdown läuft (`chip`, bei ≤ 5 s `chip-bad`).

**Hauptbereich** — Reihenfolge immer gleich, damit das Auge weiß, wo es sucht:
1. Statuszeile: *wer, wo, was* („Lena steht auf **Duell** (Feld 14)“).
2. Lösung bzw. Ergebnis (gold, groß) — auch wenn der Beamer sie noch verdeckt;
   Zusatz „· noch verdeckt“ / „· aufgedeckt“ wie DDF.
3. Eingänge-Raster: je Spieler eine Kachel (Spielerfarbe links), Zustand
   `wartet` (grau, pulsiert nicht) / `✓ drin` (grün) / `offline` (rot-Umriss).
   Inhalt (Tipp, Stimme, Gebot) ist **im GM sichtbar**, auf dem Beamer nicht.
4. Phase-spezifisch (Laden-Angebot, Duell-Frage …).
5. Moderationskarte: **eine** Zeile, die zur Situation passt (Abschnitt 3),
   als `.qnote`, mit Knopf „andere“ zum Durchblättern. Klein, nicht laut.

**Seitenleiste:**
- `panel` **Stand**: Rang, Farbe, Name, 👑, 🪙, Feldnummer, Item-Symbole
  (max. 3). Aktiver Spieler (läuft gerade) mit Goldrand (`score-card.active`
  -Optik). Ausgefallene grau mit „raus“.
- `details.panel` **Eingriffe** (zugeklappt, siehe 2.4).
- `details.panel` **Nachzügler** — erscheint nur, wenn ein Handy verbunden
  ist, das nicht im Spiel ist; dann offen und mit Badge.
- `details.panel` **Verlauf** (letzte 8 Ereignisse, wie `ddfLogHtml`).
- `gmNotesPanelHtml()`.

**Aktionsleiste:** links genau **ein** Gold-Knopf (der Weg nach vorn), dann
graue Nebenwege, ganz rechts `↩ Undo` (orange, nur wenn `kjUndoStack.can()`).
Rot nur für „Spieler fällt aus“ und „Spiel abbrechen“, und nie in der
Aktionsleiste neben Gold — die stehen in „Eingriffe“.

### 2.2 Phasen

Legende: **G** = Gold (einer), **g** = grau, **R** = rot, **O** = orange.

| Phase | Hauptbereich | Knöpfe |
|---|---|---|
| `lobby` (Setup-Screen) | QR, verbundene Handys mit Farbe, Spielerzahl „6/8 bereit“ | **G** Spiel starten (ab 3) · g Tutorial zeigen · g Spieler ohne Handy hinzufügen |
| `tutorial` | Folie n/6, Text der Folie zum Mitlesen | **G** Nächste Folie · g Tutorial überspringen |
| `roll` (alle würfeln) | Raster „wer hat gewürfelt“ + Augenzahl (Beamer zeigt sie erst beim Ziehen). Wer vorher ein Item einsetzt, steht mit Symbol dabei | **G** Figuren laufen lassen (`(5/6)` solange nicht alle — dann würfelt das System für den Rest) · g Für \<Name\> würfeln (je Fehlender, für Handy-Ausfall) |
| `move` (Figur n läuft, Feld wird ausgeführt) | „Lena: 4 → Feld 14 **Duell**“, Ergebnis des Feldes vorab (z. B. „+3 🪙“) | **G** Nächste Figur (`Ben ▶`) · g Feld nochmal zeigen |
| `duel-pick` | „Lena wählt am Handy ein Ziel“, Liste der möglichen Ziele | **G** Zufälliges Ziel (wenn sie trödelt) · g Für Lena wählen: \<Ziele\> |
| `duel` | Frage + **Lösung gold**, zwei Kacheln: wer hat was getippt, Zeit | **G** Auflösen · g Neue Frage |
| `vote` (Abstimmungsfeld) | Frage („Wer verliert 5 Münzen?“), **geheime Stimmen** als Tabelle Wähler → Ziel, Zwischenzählung, `done/total` | **G** Auswerten (`(vorzeitig)` wenn nicht alle) · g Gäste stimmen: \<Wähler → Ziel\> (wie `ddfHostVote`) |
| `vote-tie` | Gleichstand: Namen | je Kandidat **g** „\<Name\> trifft es“ (Host entscheidet, wie DDF-Stichwahl, aber grau — kein Ziel ist „der Weg“) · **G** Zufall entscheidet |
| `shop` | Angebot (3 Items mit Preis), Münzen des Käufers, Inventar 2/3 | **G** Weiter (wenn gekauft oder abgelehnt) · g Für \<Name\> kaufen: \<Item\> · g Nichts kaufen |
| `crown` | „Lena hat 14 🪙 — Krone kaufen?“, Antwort vom Handy | **G** Weiter · g Für Lena: Kaufen / Nicht kaufen |
| `event` | Text der Ereigniskarte, Wirkung pro Spieler vorab | **G** Ereignis ausführen · g Andere Karte ziehen |
| `mini-intro` | Name + Regel des Minispiels (2 Zeilen, Host liest vor), **Lösung schon sichtbar** | **G** Minispiel starten · g Anderes Minispiel |
| `mini` | Lösung gold, Raster „wer hat getippt“ **mit Inhalt**, Timer | **G** Auflösen (`(vorzeitig)`) · g Zeit +10 s · g Für \<Name\> eintragen |
| `mini-result` | Platzierung, Münzen je Platz | **G** Weiter zum Stand · g Platzierung korrigieren (öffnet Eingriffe) |
| `standings` (Rundenende) | Rangliste, Veränderung zur Vorrunde (▲▼) | **G** Runde 8 starten / **G** Finale ansagen (vor der ersten Finale-Runde) |
| `final-intro` | Finale-Regel, Kurzansage | **G** Finale starten |
| `bonus` | Bonuskronen einzeln: Titel, Gewinner, noch verdeckt | **G** Nächste Bonuskrone (`2/3`) |
| `ceremony` (Siegerehrung) | Platz 3 → 2 → 1, einzeln | **G** Platz aufdecken (`3. → 2. → 1.`) |
| `done` | Endstand | `tournamentEndButtonHtml(pfx)` · **G** Nochmal · g Zum Menü |
| `paused` (über jeder Phase) | siehe 2.3 | **G** Weiter spielen · sonst nichts außer Eingriffen |

Regeln, die durch alle Phasen gehen:
- **Ein Gold-Knopf je Zustand.** Wo zwei gleichwertige Wege sind
  (Gleichstand), ist der Zufall Gold und die Host-Entscheidung grau.
- **Vorzeitig weiter geht immer** — kein Zustand wartet auf ein Handy, das
  nicht antwortet. Der Gold-Knopf trägt dann die Zählung `(5/6)`; fehlende
  Spieler bekommen den neutralen Ausfallwert (Würfel: Zufall; Tipp: kein Tipp,
  letzter Platz; Stimme: Enthaltung).
- **„Für \<Name\> …“-Knöpfe** (grau, `sm`) gibt es in jeder Eingabephase für
  jeden, der noch fehlt — das ist der Ersatz für ein totes Handy und für
  Gäste ohne Handy, Muster `ddfGuestVoters` / `ddfHostVote`.
- Phasenwechsel durch den Host ist **immer** ein Knopf, nie automatisch nach
  Zeit. Timer schließen die Eingabe, aber das Auflösen drückt der Host — er
  braucht den Moment für die Ansage.

### 2.3 Pause

- Knopf im Kopf (immer sichtbar, auch am Gamepad oben), Leertaste.
- Wirkung: `kjState.paused = true` (eigene Flagge, **keine** eigene Phase —
  sonst geht beim Weiterspielen verloren, wo man war). Alle Timer speichern
  ihre Restzeit (`remainMs`) statt weiterzulaufen; Handy-Kanäle bekommen
  `paused:true` im Rundenknoten, die Handys zeigen „Pause“ und sperren
  Eingaben. Beamer: Pausenkarte mit Zwischenstand (Rangliste, Runde n/N).
- GM im Pause-Zustand: Kopf wird gelb umrandet, Hauptbereich zeigt
  „⏸ Pausiert seit 3:12 — Runde 7, Minispiel läuft, Timer bei 0:18 angehalten“,
  Aktionsleiste nur **G** „▶ Weiter spielen“. Eingriffe bleiben erreichbar —
  in der Pause wird typischerweise korrigiert.
- Weiterspielen: Timer laufen mit `remainMs` weiter (relativ rechnen, BAUPLAN
  3.8); ein Timer unter 5 s wird auf 5 s angehoben, damit niemand mit
  „0:01“ aus der Pause kommt.
- Pause und Undo schließen sich nicht aus, aber Undo wirkt erst nach
  „Weiter spielen“ sichtbar auf dem Beamer — einfacher: Undo-Knopf in der
  Pause ausblenden.

### 2.4 Undo und Eingriffe

**Undo** (`kjUndoStack`, wie `ddfUndoStack`): ein Schritt = ein Gold-Knopf.
Gesichert wird vor jeder Feld-Ausführung, jeder Auswertung (Abstimmung,
Duell, Minispiel), jedem Kauf, jeder Bonuskrone. Nicht rückgängig: Würfeln
selbst (das Ergebnis bleibt, sonst würfelt man so lange, bis es passt) —
Undo vor `move` setzt auf „Würfel stehen fest“ zurück, nicht auf „neu
würfeln“. Beschriftung sagt, was zurückgeht: `↩ Undo: Abstimmung`.

**Eingriffe** (`details.panel`, zugeklappt; geöffnet je Spieler eine Zeile im
`score-row`-Muster aus `GM_SHARED_CSS`, Knöpfe ≥ 32 px):

| Eingriff | Bedienung | Anmerkung |
|---|---|---|
| Münzen korrigieren | `−5` `−1` `+1` `+5` | sofort, landet im Verlauf und auf dem Undo-Stapel |
| Kronen korrigieren | `−1` `+1` | ebenso |
| Gegenstand entfernen | Klick auf Item-Symbol → „✕ entfernen“ | |
| Figur versetzen | `◀` `▶` (ein Feld) | ohne Feld-Ausführung |
| Diese Runde aussetzen | grauer Schalter | Spieler würfelt nicht, nimmt am Minispiel nicht teil; bleibt im Stand |
| **Fällt aus** | **rot**, zwei Klicks: erst „Fällt aus?“, dann „Ja, raus“ (3 s scharf, dann zurück) | Figur bleibt grau stehen, Kronen zählen im Endstand weiter (Vorschlag), keine Eingaben mehr erwartet. Kein `confirm()`, geht am Gamepad nicht |
| Zurückholen | grau, bei Ausgefallenen | macht „Fällt aus“ rückgängig |

**Nachzügler** (`details.panel`, nur sichtbar, wenn ein verbundenes Handy
nicht im Spiel ist; dann `open` und mit Badge):
- Zeile je Handy: Name, „**Aufnehmen**“ (grau).
- Startwerte (Vorschlag): Feld = Start, 0 Kronen, Münzen = Median der anderen
  abgerundet, keine Items. Grund: mit 0 Münzen in Runde 6 ist er nur
  Zuschauer; mit dem Durchschnitt würde er Spieler überholen, die seit einer
  Stunde spielen.
- Aufgenommen wird **zur nächsten Würfelphase**, nicht mitten in einer
  Abstimmung (sonst ändert sich `total` während der Zählung). Bis dahin steht
  er als „ab Runde 8“ im Stand.
- Höchstens 8 — bei 8 Spielern ist der Knopf aus und sagt „Spiel voll (8)“.

**Weitere Notfälle**, alle grau in „Eingriffe“ unten:
- „Minispiel abbrechen (keine Münzen)“ — wenn ein Minispiel klemmt.
- „Runde beenden“ — springt zu `standings`.
- „Spiel jetzt beenden“ — rot, zwei Klicks; geht zu `bonus` (Bonuskronen
  werden trotzdem vergeben, das Ende soll ein Ende sein).

---

## 3 · Moderationskarten

Stehen im GM als **eine** `.qnote`-Zeile unter dem Hauptinhalt, passend zur
Phase; Knopf „andere“ blättert. Platzhalter in `{}` füllt das Spiel ein.
Kurz genug, um nach einmal Hinschauen frei gesprochen zu werden.

### Ablauf

| Phase | Ansagen (eine auswählen) |
|---|---|
| Start | „Acht Leute, eine Krone nach der anderen — und am Ende zählt nur, wer sie hat.“ · „Freundschaften enden heute Abend. Vorübergehend.“ |
| Würfeln | „Handys raus — würfeln!“ · „{Name}, wir warten …“ (wenn einer fehlt) · „Wer noch einen Gegenstand einsetzen will: jetzt oder nie.“ |
| Figuren laufen | „{Name} läuft … {n} Felder … und landet auf — {Feld}!“ |
| Münzfeld | „Zahltag für {Name}!“ |
| Pechfeld | „Autsch. {Name}, das tut weh.“ · „Das Brett gibt, das Brett nimmt.“ |
| Ereignis | „Ereigniskarte! Keiner weiß, was jetzt kommt — ich auch nicht.“ |
| Laden | „Willkommen im Laden. {Name} hat {m} Münzen — und Pläne.“ |
| Kronenfeld | „{Name} steht vor der Krone. {preis} Münzen. Kauft sie — oder kneift sie?“ |
| Minispiel-Ansage | „Minispiel! Alle machen mit — und wer gewinnt, wird reich.“ |
| Minispiel läuft | „Noch {s} Sekunden!“ · „{n} von {N} sind drin.“ |
| Auflösung | „Die richtige Antwort ist …“ (Pause!) „… {Lösung}!“ · „Am nächsten dran: {Name}!“ |
| Rundenende | „Nach Runde {r}: an der Spitze {Name} mit {k} Kronen.“ · „{Name} rutscht ab — noch ist nichts verloren.“ |
| Pause | „Kurze Pause! Getränke holen, Bündnisse schmieden — in fünf Minuten geht’s weiter.“ |
| Nach der Pause | „Alle wieder da? Wir waren bei Runde {r} — und {Name} führt.“ |

### Große Momente

| Moment | Ansage | Hinweis für den Host |
|---|---|---|
| **Duell** | „{A} fordert {B} heraus! Eins gegen eins, eine Frage.“ → nach Auflösung: „{Sieger} nimmt {B} {m} Münzen ab!“ | Beide Namen laut, kurz Blickkontakt zu beiden |
| **Abstimmung** | „Geheime Wahl. Niemand sieht, wer wen wählt. {Frage}“ → „Die Mehrheit hat gesprochen …“ (Pause) „… {Name}!“ | Den Getroffenen fragen: „Hast du das kommen sehen?“ |
| **Gleichstand** | „Gleichstand! Jetzt entscheidet …“ (Host oder Zufall) | |
| **Krone gekauft** | „DIE KRONE GEHT AN {Name}!“ · „Und das Kronenfeld … springt weiter!“ | Applaus einfordern |
| **Krone ausgeschlagen** | „Sie lässt die Krone liegen! Mutig — oder dumm?“ | |
| **Dieb / Platztausch** | „{A} greift in {B}s Tasche!“ · „Plätze tauschen — {A} steht jetzt dort, wo {B} war.“ | Bei Item-Einsatz immer laut sagen, wer es war |
| **Schild hält** | „Abgeprallt! {Name} hatte ein Schild.“ | |
| **Führungswechsel** | „Neue Nummer eins: {Name}!“ | Kommt aus dem Stand-Vergleich, nicht raten |
| **Erstes Mal Duell / Laden / Abstimmung / Gegenstand** | Ein-Satz-Regel: „Duell heißt: du suchst dir einen aus, ihr bekommt dieselbe Frage, der Schnellere gewinnt.“ | Ersetzt die fehlenden Tutorial-Folien (siehe 1) |
| **Finale-Ansage** | „Noch {f} Runden. Ab jetzt {Finale-Regel}. Wer hinten liegt: jetzt ist eure Chance.“ | Licht/Ton-Moment, Beamer-Stinger |
| **Letzte Runde** | „Letzte Runde. Letzter Wurf. Alles oder nichts.“ | |
| **Bonuskronen** | „Es gibt noch Kronen zu verteilen. Die erste geht an … wer die meisten Münzen hat: {Name}!“ | Langsam, einzeln, jede mit Pause |
| **Siegerehrung** | „Platz drei …“ — „Platz zwei …“ — „Und die Krone des Abends geht an …“ (lange Pause) „… {Name}!“ | Sieger nach vorn holen |
| **Spieler fällt aus** | „{Name} muss leider weg — seine Kronen bleiben auf dem Brett.“ | |
| **Nachzügler** | „Wir haben Verstärkung! {Name} steigt ab Runde {r} ein.“ | |

---

## 4 · Für den Einbau

- `kjGmControlsHtml(pfx)` / `updateGamemasterKj()` genau nach BAUPLAN 2.4;
  Pause im dritten Parameter von `gmHeaderHtml`. Alle Knöpfe mit `${pfx}`,
  alle Namen durch `escapeHtml` / `escJsArg` (BAUPLAN 3.2/3.3).
- Neue CSS nur für: Eingänge-Raster (`.kj-in`), Spielerfarbpunkt,
  Pause-Knopf im Kopf, Pause-Rahmen, zwei-Klick-Rot. Alles andere ist
  `GM_SHARED_CSS`. Siehe `gm.html` (dort als `<style>`-Block `/* NEU */`
  getrennt markiert).
- Spielerfarben im Mockup (Vorschlag, bis der Design-Agent eine Palette
  festlegt): 0 `#E8453C` · 1 `#3B82F6` · 2 `#22C55E` (= Team-Farben,
  BAUPLAN 4.4) · 3 `#FACC15` · 4 `#A855F7` · 5 `#F97316` · 6 `#14B8A6` ·
  7 `#EC4899`.
- Leertaste für Pause nur, wenn kein Eingabefeld Fokus hat (Notizen!).
- Moderationskarten als Tabelle `KJ_ANSAGEN = { phase: [..] }` in der
  Spieldatei, Platzhalter per Ersetzen; nie auf den Beamer.
- Namensvorschläge: **Kronenjagd** passt; Alternativen „Thronraub“,
  „Krone & Chaos“, „Kronenfieber“.

## Fertig / Offen

- Fertig: Tutorial (6 Folien, Code-Entwurf), GM-Gerüst, Knöpfe je Phase (20
  Zustände), Pause, Undo, Eingriffe, Nachzügler, Moderationskarten,
  `gm.html` mit Phase „Minispiel läuft“ und „Abstimmung“ plus Pausen-Zustand.
- Offen: Phasenliste und Finale-Regel müssen mit dem Regel-/Ablauf-Agent
  abgeglichen werden; Startwerte für Nachzügler und „Kronen zählen nach
  Ausfall weiter“ sind Vorschläge, nicht entschieden; Mockup nicht im
  Gamepad (Handy-Breite) geprüft außer per schmalem Browserfenster.
