# Kronenjagd — Handy-Mechanik (Firebase-Kanäle)

Stand 2026-12-19. Technischer Teil; die Optik der Handy-Screens macht ein
anderer Agent. Gelesen und belegt gegen: `js/core.js` (`makeRoundChannel`,
Z. 174), `js/buzzer.js` (`nextRoundId` Z. 433, `RUNDEN_ZU` Z. 80,
`lockBuzzerJoins` Z. 61), `js/ddf.js` (Abstimmung Z. 391 ff.), `js/pih.js`
(Gebote Z. 430 ff.), `js/tp.js` (Rad Z. 226 ff.), `js/jeopardy.js`
(Zahlenstrahl Z. 740 ff.), `buzzer/index.html` (`refreshRoot` Z. 1126,
Kanäle Z. 1250–1480, Sperr-Takt Z. 1534, Verbindung Z. 1604).

Kürzel im Code: `kj` (keine Kollision in `js/` und `buzzer/`, geprüft per grep).

---

## 1 · Grundentscheidung: vier Knoten, ein Eingabekanal

Alle Handy-Interaktionen der Show sind **nacheinander**, nie zwei verschiedene
gleichzeitig (Würfeln → Figuren laufen → Feld → … → Minispiel). Deshalb gibt
es **einen** Eingabekanal mit einer `art`, nicht acht Kanäle. Das heißt: ein
Listener auf dem Handy, eine Rundennummer, ein Eintrag in `RUNDEN_ZU`, eine
Sende-Funktion.

| Pfad | schreibt | liest | Inhalt | Größe |
|---|---|---|---|---|
| `buzzer/kj/stand` | Host | alle Handys | Show läuft? Runde, Finale, **Pause** | < 120 B |
| `buzzer/kj/leute` | Host, **einmal** je Spielstart | alle Handys | Teilnehmer: Key → Name, Avatar, Farbe | ~60 B je Spieler |
| `buzzer/kj/p/<key>` | Host | **nur** das eigene Handy | Münzen, Kronen, Inventar, Feld, letzter Wurf, Platz | < 250 B |
| `buzzer/kj/act` | Host (`set`, ganz) | alle Handys | offene Eingabe: `art`, `round`, wer darf, Optionen, Zeit | < 1 KB |
| `buzzer/kj/act/a/<round>/<key>` | **das eine Handy** | Host | die Antwort dieses Handys | < 100 B |

Warum so geschnitten:

- **Gezielt hören** (BAUPLAN 3.6): das Handy hängt an `kj/stand`, `kj/leute`,
  `kj/act` und `kj/p/<eigener key>` — nie an `buzzer/kj` als Ganzem (sonst
  bekäme jedes Handy bei jeder Münzänderung aller acht Spieler alles neu).
- **Nur Verweise, keine Nutzlast** (3.6): `act` trägt Keys, keine Namen.
  Namen/Avatare stehen einmal in `leute`. Gegenstände kommen als kleine
  Objekte `{id, n, ic, z}` mit — der Katalog bleibt **eine Quelle beim Host**
  (3.9), das Handy hat keine eigene Gegenstandsliste.
- **`p/<key>` per `update`**, nur geänderte Felder: eine Münzänderung ist ein
  Schreibvorgang von ~20 Byte.
- **Antworten unter der Rundennummer** (`a/<round>/<key>`), nicht flach unter
  `answers/<key>` wie bei DDF/PIH. Grund steht in 4.2 (Netzabriss): ein
  verspäteter Schreibvorgang aus einer alten Runde landet so in einem fremden
  Zweig und kann die neue Runde weder verfälschen noch sperren. Der nächste
  `set` des Hosts auf `act` räumt ihn mit weg.

### 1.1 Struktur im Einzelnen

```js
// buzzer/kj/stand  (update, nur geänderte Felder)
{ aktiv: true, runde: 4, max: 12, finale: false,
  pause: false,          // true → alle Handys zeigen die Pausenkarte
  phase: 'wurf' }        // nur zur Anzeige ("Figuren laufen …"), keine Logik

// buzzer/kj/leute  (set, einmal bei Spielstart und nach Host-Reload)
{ '<key>': { n: 'Mia', a: '🦊', c: 3 }, ... }   // c = Index in die feste 8er-Palette

// buzzer/kj/p/<key>  (update)
{ m: 14,                 // Münzen
  k: 2,                  // Kronen
  it: [ {id:'dieb', n:'Dieb', ic:'🦝', z:1}, ... ],  // max. 3; z:1 = braucht Ziel
  f: 17,                 // Feld (nur Anzeige)
  pl: 3,                 // Platz (für Pause/Wartebild)
  w: { r: 1734..., z: 5, z2: 3 } }  // Wurf-Ergebnis zur Runde r (z2 bei Doppelwürfel)

// buzzer/kj/act  (set, IMMER ganz — ein halber Stand ist ein falsches Handy)
{ active: true,
  round: 1734600000123,  // nextRoundId
  art: 'wurf' | 'ziel' | 'laden' | 'krone' | 'abstimmung' | 'zahl' | 'wahl' | 'text' | 'reaktion',
  wer: ['<key>', ...] | null,   // null = alle aus leute; sonst nur diese Handys
  titel: 'Wer verliert 5 Münzen?',
  info: 'Mia steht auf dem Duellfeld',     // Text für Zuschauer-Handys
  opt: [...],            // je nach art, siehe 2
  max: 14,               // nur zahl: Obergrenze (z. B. Gebot ≤ eigene Münzen — Host prüft trotzdem)
  dauer: 20000, ab: <ServerValue.TIMESTAMP> | null,   // Zeit, siehe 3.2
  a: null }              // Antworten der vorigen Runde weg
```

---

## 2 · Die Interaktionen

Gemeinsam für alle: Host öffnet mit `kjOpen(art, …)` (neue `round`, `set`,
**danach** `attach` — der Listener darf erst hängen, wenn die neue Runde
geschrieben ist, Kommentar an `makeRoundChannel`). Handy schreibt **genau
einmal** nach `act/a/<round>/<key>` per `transaction` (siehe 3.1). Host
schließt mit `kjClose()` (`active:false`, detach).

| Interaktion | `art` | `wer` | `opt` | Antwort des Handys | Host danach |
|---|---|---|---|---|---|
| **Würfeln (alle gleichzeitig) + Gegenstand** | `wurf` | null | — (Inventar kommt aus `p/<key>/it`) | `{w:1, i:'dieb'\|null, z:'<zielKey>'\|null}` | würfelt **selbst** sofort bei Eingang, schreibt `p/<key>/w = {r, z}`; Gegenstand prüfen (besitzt er ihn? Ziel gültig?), entfernen |
| **Ziel wählen** (Duellgegner, Ereigniskarte „wähle jemanden") | `ziel` | `[einer]` | `['<key>', …]` | `{z:'<key>'}` | Feld ausführen |
| **Laden** | `laden` | `[einer]` | `[{id,n,ic,p}, …]` (Preis p) | `{id:'schild'\|null}` | Münzen und Platz im Inventar prüfen, abbuchen, `p.it` neu |
| **Kronenfeld** | `krone` | `[einer]` | `{p:10}` | `{ja:true\|false}` | prüfen, abbuchen, Krone, Feld springt |
| **Abstimmung (geheim)** | `abstimmung` | null (oder Lebende) | `['<key>', …]` | `{z:'<key>'}` | zählen wie `ddfVoteCounts`; Ergebnis nie mit Wählern zeigen |
| **Minispiel Zahl** (Schätzen, geheimes Gebot) | `zahl` | null | — | `{v:'390.000', n:390000}` | sortieren; Gebot gegen `p.m` prüfen |
| **Minispiel Wahl** (Mehrheit raten, Schnellquiz, Bluff-Abstimmung) | `wahl` | null | `['Text A', 'Text B', …]` | `{o:2, t:TS}` | Mehrheit / richtig + früheste `t` |
| **Minispiel Text** (Bluff: Antwort erfinden) | `text` | null | — | `{v:'…'}` (≤ 60 Zeichen, Handy kürzt, Host kürzt nochmal) | escapen beim Anzeigen! |
| **Minispiel Reaktion** | `reaktion` | null | `{nach: 2000..6000}` | `{ms: 312}` | kleinste ms gewinnt |
| **Duell, Schnellfrage 1:1** | `wahl` | `[a, b]` | 4 Antworten | `{o:1, t:TS}` | richtig **und** kleinste Server-Zeit `t` gewinnt |

Zuschauer-Handys (nicht in `wer`) sehen `info` und ihren eigenen Stand —
**kein** toter Knopf (Muster aus TP: „ein Knopf, der nichts tut, ist schlimmer
als kein Knopf").

Einzelheiten, die man sonst falsch baut:

- **Die Augenzahl würfelt der Host, nicht das Handy.** Die Datenbank ist offen
  beschreibbar; eine Zahl vom Handy wäre frei wählbar. Das Handy spielt beim
  Tippen eine kurze Würfel-Animation (CSS) und zeigt dann `p.w.z`, sobald
  `p.w.r === round`. Dasselbe gilt für Doppelwürfel: Host würfelt zweimal.
- **Gegenstand + Ziel + Wurf = ein Schreibvorgang.** Auf dem Handy drei
  Schritte (Gegenstand antippen → Ziel antippen → Würfeln), gesendet wird erst
  beim Würfeln. Bis dahin ist alles nur lokal; ein Neuladen verwirft die
  Auswahl, aber nichts Halbes landet in der Datenbank.
- **Schnellquiz/Duell fair:** `t` ist `ServerValue.TIMESTAMP`, nicht
  `Date.now()` des Handys (dessen Uhr kann Sekunden falsch gehen). Gleiche
  Latenz kann man nicht herstellen; das ist bei Feud-Buzzern genauso.
- **Reaktion misst lokal:** das Handy zeigt das Signal nach `opt.nach` ms
  **ab eigenem Empfang** und misst `performance.now()`-Differenz bis zum Tipp.
  Netzlaufzeit fällt damit heraus. Zu früh getippt → `{ms: null}` (raus).
- **Gäste ohne Handy** (Konto fehlt): wie `ddfState.hostVotes` /
  `pihState.hostBids` — der Host trägt für sie ein, in `kjState.hostIn[uid]`;
  zusammengeführt in **einer** Funktion `kjAllInputs()` nach Vorbild
  `ddfAllVotes()`.

---

## 3 · Sperren und ihr Ablauf (BAUPLAN 3.7)

Auf dem Handy gibt es vier Sperren. Jede hat ein definiertes Ende, und der
Takt zeichnet **einmal mehr**, wenn sie abläuft.

| Sperre | gesetzt | endet |
|---|---|---|
| `kjSent` (abgegeben) | Transaction erfolgreich, **oder** beim Laden `a/<round>/<key>` existiert | neue `round` |
| `kjSending` (unterwegs) | beim Tippen | Transaction-Rückruf **oder** nach 8 s (`kjSendUntil`) |
| Zeit abgelaufen | `restMs() <= 0` | neue `round`; Pause friert ein |
| Pause | `stand.pause === true` | `stand.pause === false` |

Die Zeitgrenze auf dem Handy ist **nur Anzeige**. Verbindlich schließt der
Host (`kjClose`); was danach ankommt, hört er nicht mehr (detach) — und
spätestens die nächste `round` macht es unsichtbar.

### 3.1 Einmal schreiben: transaction auf den eigenen Schlüssel

```js
// buzzer/index.html — eine Funktion für ALLE Arten
function kjSend(antwort){
  if (!kjMayInput() || kjSending || kjSent || !online) return;
  kjSending = true; kjSendUntil = Date.now() + 8000;
  const r = kjRound;                       // Runde zum Zeitpunkt des Tippens
  kjRender();
  ref.child('kj/act/a/' + r + '/' + acc.key).transaction(
    cur => (cur === null ? Object.assign({ ts: TS }, antwort) : undefined),
    (err, ok) => {
      kjSending = false; kjSendUntil = 0;
      if (ok && r === kjRound) kjSent = true;
      kjRender();
    }
  );
  if (navigator.vibrate) navigator.vibrate(60);
}
```

Warum `transaction` und nicht `set` wie bei DDF: hier geht es nicht um
„wer zuerst" (3.6), sondern um **genau einmal**. Ein Doppeltipp, ein zweiter
Tab desselben Kontos oder ein Neuladen während des Sendens würde mit `set`
zweimal schreiben — beim Würfeln heißt das zwei Würfe, wenn der Host den ersten
schon verarbeitet hat. Die Transaction prallt am zweiten Versuch ab.

### 3.2 Zeit: Server-Zeit, und Pause friert sie ein

Host schreibt `dauer` (Rest in ms) und `ab` (= `ServerValue.TIMESTAMP`). Keine
Uhrzeit des Host-Laptops, damit dessen Uhrabweichung nicht mitspielt.

```js
// Handy — neu: Abstand zur Server-Uhr (gibt es in buzzer/index.html noch nicht)
let kjOffset = 0;
db.ref('.info/serverTimeOffset').on('value', s => { kjOffset = Number(s.val()) || 0; });
function kjRestMs(){
  if (!kjAct.dauer) return Infinity;                  // ohne Zeitlimit
  // ab fehlt (Pause) oder ist kein echter Zeitstempel (fbstub schreibt 0):
  // stehende Zeit anzeigen, nicht herunterzählen.
  if (!kjAct.ab || kjAct.ab < 1e12) return kjAct.dauer;
  return kjAct.dauer - (Date.now() + kjOffset - kjAct.ab);
}

// Der Takt — nach 3.7: solange etwas läuft, zeichnen; beim Ablaufen EINMAL mehr.
let kjTick = 0;
setInterval(() => {
  const laeuft = kjAct.active && kjAct.dauer && kjAct.ab && !kjPause;
  if (kjSendUntil && Date.now() > kjSendUntil) { kjSending = false; kjSendUntil = 0; kjTick = 1; }
  if (laeuft) kjTick = 1;
  if (!kjTick) return;
  if (!laeuft) kjTick = 0;                 // das ist der eine Extra-Durchlauf
  kjRender();
}, 250);
```

**Pause** (Host):

```js
function kjPauseSet(an){
  kjState.pause = an;
  if (an) {
    kjState.restMs = kjHostRestMs();                         // eigener Timer steht
    kjCh.ref && kjCh.ref.update({ ab: null, dauer: kjState.restMs });
  } else {
    kjCh.ref && kjCh.ref.update({ ab: firebase.database.ServerValue.TIMESTAMP, dauer: kjState.restMs });
  }
  kjStandRef().update({ pause: an });
  updateGamemaster();                                        // 3.5
}
```

Pause **ändert die `round` nicht** — sonst wären alle Abgaben weg. Das Handy
zeigt in der Pause seine Pausenkarte (Münzen, Kronen, Platz aus `p/<key>`),
hat aber `kjSent` usw. im Speicher; nach der Pause steht derselbe Screen wieder
da. Pause und Antworten: `kjMayInput()` liefert in der Pause `false`, ein
Tippen in den letzten Millisekunden vor der Pause darf aber noch durchgehen
(der Host zählt es, die Runde ist ja offen).

---

## 4 · Ausfälle

### 4.1 Handy lädt neu

- Auto-Login aus `localStorage` (vorhanden, Z. 1665). Listener feuern mit dem
  aktuellen Stand.
- Erster `act`-Wert nach dem Laden: `kjRound` war 0 → übernehmen;
  existiert `a[round][acc.key]`, ist `kjSent = true` (Muster `estimate`
  Z. 1270, `ddfvote` Z. 1440). **Kein zweiter Wurf möglich.**
- Wurf-Ergebnis: `p.w.r === round` → Zahl steht sofort wieder da.
- Lokale Zwischenauswahl (Gegenstand gewählt, noch nicht gewürfelt) ist weg —
  gewollt, siehe 2.
- `everActive`/`markActive()` beim ersten aktiven `act` aufrufen, wie die
  anderen Kanäle (sonst Lobby-GIF zwischen zwei Phasen, Kommentar Z. 895 ff.).

### 4.2 Netzabriss

- Banner und `online` gibt es schon (Z. 1587, 1604). `kjMayInput()` verlangt
  `online`; der Knopf ist aus und sagt warum.
- Ein Tippen kurz vor dem Abriss: die Transaction wartet in der Warteschlange.
  Nach 8 s gibt `kjSendUntil` den Knopf als „nicht angekommen" wieder frei
  (der Takt zeichnet einmal mehr, 3.7). Kommt das Netz zurück und die Runde
  läuft noch, geht die alte Transaction durch und der Rückruf setzt `kjSent`.
- Kommt das Netz erst zurück, wenn der Host längst die **nächste** Runde
  geöffnet hat: die Transaction schreibt nach `a/<alteRunde>/<key>` — ein
  Zweig, auf den der Host nicht hört (er liest nur `a[kjRound]`). Die neue
  Runde bleibt unberührt und das Handy kann darin normal antworten. **Das ist
  der Grund für `a/<round>/…` statt `answers/<key>`.** Mit dem flachen Pfad
  hätte der alte Wurf die neue Abstimmung belegt und die Transaction des
  Handys dort abprallen lassen — Spieler gesperrt, niemand weiß warum.
- Presence wird nach Reconnect neu gesetzt (vorhanden, Z. 1613).

### 4.3 Nachzügler

- Neue Namen nach Spielstart: `joinLocked`/`lockedNames` sperren schon
  (vorhanden). Ein Nachzügler ohne Eintrag in `leute` sieht `screen-blocked`
  bzw. die Lobby — `kj` zeigt nur, wer in `leute` steht (`kjImSpiel()`).
- Teilnehmer, dessen Handy erst mitten in einer Runde kommt: steht in `wer`
  (bzw. `wer:null`) und hat noch nicht abgegeben → darf antworten, bis der
  Host schließt.
- Host wartet nicht ewig: Würfeln schließt, wenn alle da sind **oder** der
  Host „Rest würfeln" drückt (dann würfelt er für die Fehlenden ohne
  Gegenstand). Minispiele schließen per Zeit. Der Fortschritt `3/7` steht im
  GM-Panel (3.5: der Firebase-Rückruf ruft `updateGamemaster()`, Anlass PIH
  `66616c9`).

### 4.4 Host lädt neu

- Rundennummer: `nextRoundId` liefert nach dem Reload eine größere Zahl, weil
  sie aus `Date.now()` kommt — **genau dafür** gibt es sie (3.6).
- `kjState` (Spielstand, eingegangene Eingaben `kjState.in`, offene Phase,
  `restMs`) muss der Host selbst sichern (Sache der Spiellogik, nicht dieses
  Ordners). Beim Fortsetzen:
  1. `kj/leute` neu schreiben, `kj/p/<key>` für alle neu schreiben
     (eine `update`-Map, ein Schreibvorgang).
  2. Die offene Phase **neu öffnen** mit frischer `round` und
     `wer` = nur die, deren Eingabe in `kjState.in` noch fehlt. Wer schon
     abgegeben hatte, sieht den Zuschauer-Screen statt einer zweiten Chance.
  3. Nicht versuchen, die alte Runde zu „übernehmen": `lockBuzzerJoins`
     schließt beim Fortsetzen ohnehin alle Runden (`RUNDEN_ZU`), und eine
     Übernahme bräuchte einen zweiten Weg durch denselben Code.
- Host-Seite einfach zu (Show abgebrochen): `kj/act/active` bliebe offen und
  hielte die Handys fest (Vorfall `tpspin`, 2026-10-13). Deshalb in
  `RUNDEN_ZU` eintragen (siehe 5), dazu `kj/stand/aktiv: false`.

---

## 5 · Wiederverwendet (3.9) und was neu dazukommt

### Wiederverwendet, nicht neu gebaut

| Bestand | Wofür |
|---|---|
| `makeRoundChannel('buzzer/kj/act', 'a', cb)` (`js/core.js`) | der Eingabekanal, unverändert; `cb` bekommt alle Runden, nimmt `v[kjRound]` |
| `nextRoundId` (`js/buzzer.js`) | jede `round` |
| `RUNDEN_ZU` (`js/buzzer.js`) | `'kj/act/active': false, 'kj/stand/aktiv': false` ergänzen |
| `lockBuzzerJoins` / `lockedNames` / `joinLocked` | Spielstart, Nachzügler |
| Roster (`js/roster.js`, wie DDF/PIH) | Teilnehmerauswahl inkl. Gäste ohne Handy, `p.key` |
| Gast-Eingabe beim Host (`ddfState.hostVotes`, `pihState.hostBids`) | Muster für `kjState.hostIn` + `kjAllInputs()` |
| `ddfVoteCounts` / `ddfEvaluateVote` (Stichwahl) | Muster für Abstimmungsfeld; besser die Zählung in eine gemeinsame Funktion heben, statt sie zu kopieren |
| Handy: `parseEstimate` | Minispiel Zahl / Gebot |
| Handy: `renderVote`-Liste (Avatar + Name, `safeColor`, `esc`) | Ziel wählen, Abstimmung, Duellgegner — **eine** Listenfunktion `kjPersonList(keys, onPick)` |
| Handy: `markActive`, `online`, Banner, Presence, Wake Lock, Auto-Login | alles unverändert |
| Handy: `transaction`-Muster aus `sendSpin` / `sendStrahl` | `kjSend` |
| Sperr-Takt (Z. 1534) | Vorbild für `kjTick` |
| `tools/shots/fbshared.js`, `fbrelay.js` | können `transaction` und `ServerValue` schon → `ablauf.js`/`geraete.js` testbar |

Empfehlung beim Einbau: das in `renderVote` lokal definierte `esc` (Z. 1453)
nach oben in den Seitenkopf ziehen und überall benutzen, statt eine dritte
Kopie anzulegen.

### Neu in `buzzer/index.html`

1. Vier Listener (nach den bestehenden, vor dem Sperr-Takt):

```js
// ── KRONENJAGD ──
let kjStand = {}, kjLeute = {}, kjMe = {}, kjAct = {}, kjRound = 0,
    kjSent = false, kjSending = false, kjSendUntil = 0, kjPause = false,
    kjPick = { i: null, z: null };            // lokale Auswahl vor dem Senden
ref.child('kj/stand').on('value', s => {
  kjStand = s.val() || {}; kjPause = !!kjStand.pause; refreshRoot();
});
ref.child('kj/leute').on('value', s => { kjLeute = s.val() || {}; refreshRoot(); });
ref.child('kj/act').on('value', s => {
  const v = s.val() || {};
  const r = v.round || 0;
  if (r !== kjRound) { kjRound = r; kjSent = false; kjSending = false; kjSendUntil = 0; kjPick = { i:null, z:null }; }
  kjAct = v;
  if (v.active) markActive();
  if (acc && v.a && v.a[r] && v.a[r][acc.key]) kjSent = true;
  refreshRoot();
});
// p/<key> erst nach dem Login: in subscribeAccount() ergänzen
//   db.ref('buzzer/kj/p/' + acc.key).on('value', s => { kjMe = s.val() || {}; refreshRoot(); });
// (beim Logout/Kontowechsel off() — sonst hört das Handy auf den alten Spieler)
```

Achtung: der `kj/act`-Listener bekommt `a` mit, also alle Antworten der
Runde (max. 8 × 100 B). Das ist bewusst hingenommen — es ist der Weg, über
den das Handy nach Neuladen erfährt, dass es schon abgegeben hat, wie bei
`ddfvote`. Wer das sparen will: getrennter Listener auf
`kj/act/a/<round>/<key>`, dafür bei jedem Rundenwechsel umhängen.

2. Wachen:

```js
function kjImSpiel(){ return !!acc && !!kjStand.aktiv && !!kjLeute[acc.key]; }
function kjDran(){ return !!kjAct.active && (!kjAct.wer || kjAct.wer.indexOf(acc.key) >= 0); }
function kjMayInput(){ return kjImSpiel() && kjDran() && !kjPause && kjRestMs() > 0; }
```

3. Ein Block in `refreshRoot()` — **vor** der DDF-Abstimmung, nach
`screen-blocked`:

```js
if (kjImSpiel()) {
  if (kjPause)                     { kjShow('screen-kj-pause'); return; }
  if (kjAct.active && kjDran())    { kjShow('screen-kj-input'); return; }  // auch nach Abgabe: zeigt "abgegeben ✔" bzw. Würfelergebnis
  if (kjAct.active)                { kjShow('screen-kj-watch'); return; }  // info-Text, nicht dran
  kjShow('screen-kj-home'); return;                                        // Münzen, Kronen, Inventar, Feld
}
```

`kjShow` ruft `showScreen` nur beim **Wechsel** (Muster `showWait`, Z. 1092),
sonst startete jede Einblendung bei jedem Listener neu (BAUPLAN 4.7).

4. Vier Screens (`screen-kj-home`, `-input`, `-watch`, `-pause`), Optik vom
Gestaltungs-Agent. `-input` rendert je nach `kjAct.art`; alle Knöpfe rufen
`kjSend({...})`. Inventar und Münzen stehen als Kopfzeile auf **jedem**
kj-Screen — „Inventar ansehen" ist damit kein eigener Zustand.

### Neu beim Host (Skizze, in `js/kj.js`)

```js
let kjActRound = 0;
const kjCh = makeRoundChannel('buzzer/kj/act', 'a', alle => {
  const v = alle[kjActRound] || {};            // fremde/alte Runden ignorieren
  kjState.in = Object.assign({}, kjState.in, v);  // nur dazu, nie weg (Host-Reload!)
  kjOnInput();                                  // z. B. sofort würfeln für neue Würfe
  updateGamemaster();                           // 3.5
});

/** @param {string} art  @param {object} [o] */
function kjOpen(art, o = {}){
  kjActRound = nextRoundId(kjActRound);
  kjState.in = {};
  kjCh.detach();
  const ref = kjCh.open();
  if (!ref) return false;                      // kein Netz: Host gibt alles selbst ein
  ref.set({
    active: true, round: kjActRound, art,
    wer: o.wer && o.wer.length ? o.wer : null, // null, nie [] (3.6: leere Werte schreibt Firebase nicht)
    titel: o.titel || '', info: o.info || '',
    opt: o.opt || null, max: o.max ?? null,
    dauer: o.dauer || null,
    ab: o.dauer ? firebase.database.ServerValue.TIMESTAMP : null,
    a: null,
  }).then(() => kjCh.attach()).catch(() => {});
  return true;
}
function kjClose(){
  kjCh.detach();
  if (kjCh.ref) kjCh.ref.update({ active: false }).catch(() => {});
}
/** Nur geänderte Felder: kjPush({ [key]: { m: 12, k: 1 } }) */
function kjPush(map){
  const up = {};
  Object.keys(map).forEach(k => Object.keys(map[k]).forEach(f => up['kj/p/' + k + '/' + f] = map[k][f]));
  try { firebase.database().ref('buzzer').update(up).catch(() => {}); } catch {}
}
```

Pflicht beim Host-Code: Phasenwache in jeder Funktion, die eine Eingabe
verarbeitet (3.4) — ein Wurf, der zweimal ankommt (Rückruf feuert bei jeder
Änderung von `a`), darf nur einmal würfeln: `if (kjState.wurf[key]) return;`.

---

## 6 · Datenmenge (3.6)

| Vorgang | Häufigkeit je Runde (8 Spieler) | Größe |
|---|---|---|
| `act` öffnen | 3–6 | 0,3–1 KB |
| Antwort | ≤ 8 je Öffnen | < 100 B |
| `p/<key>` update | ~10–20 | 20–150 B |
| `stand` update | 2–4 | < 50 B |
| `leute` | 1 je Spielstart | ~500 B |

Keine Bilder über die Handy-Kanäle. Brauchen Minispiele Bilder, zeigt sie der
Beamer; das Handy bekommt nur Text/Optionen (Gegenbeispiel mit hartem Deckel:
`STRAHL_BILD_BUDGET` in `js/jeopardy.js`).

---

## 7 · Prüfung beim Einbau

- `node check.js` (IDs der neuen Screens, Handler).
- `tools/shots/ablauf.js` um eine Kronenjagd-Strecke erweitern: 3 Handys,
  gleichzeitig würfeln, einer setzt Dieb mit Ziel ein, Abstimmung,
  Minispiel Zahl, Pause mitten im Minispiel (Zeit muss stehen bleiben),
  Host-Reload in der Würfelphase.
- `geraete.js`: `relay.offline()` während der Transaction → nach Reconnect in
  der nächsten Runde antworten können (Fall 4.2).
- Zuschauerfenster: nicht betroffen, Handy-Kanäle laufen am Beamer vorbei.

## Offen / nicht geprüft

- Nichts davon ist gebaut oder gelaufen — reine Spezifikation, gegen den
  Bestand gelesen, nicht ausgeführt.
- `.info/serverTimeOffset`: `fbshared.js` und `fbrelay.js` liefern 0
  (nachgesehen), `fbstub.js` kennt nur `.info/connected` → `Number(null) || 0`
  greift. Ob die Ersatz-Datenbanken `ServerValue.TIMESTAMP` für `ab` als echte
  Zeit auflösen, ist nicht geprüft; `kjRestMs` zeigt dann stehende Zeit
  (Wache `ab < 1e12`).
- Ob `kjState` beim Host in `localStorage` gesichert wird, entscheidet die
  Spiellogik; 4.4 setzt das voraus.
- Gast ohne Handy mit Gegenständen: Host-Bedienung im GM-Panel nötig
  (Gegenstand + Ziel für den Gast wählen) — Oberfläche offen.
