// @ts-check
/* Firebase, Buzzer, Lobby, Team-Verteilung, QR-Code und GM-Fernsteuerung.
   Wird von allen Spielen benutzt.

   Herausgeloest aus index.html (Zeilen 5718-6301). Die Dateien sind klassische
   Skripte, kein type="module": die App haengt an rund 330 Inline-Handlern im
   Markup, und die finden ihre Funktionen nur im globalen Scope. Die Ladereihen-
   folge in index.html entspricht exakt der frueheren Reihenfolge in der Datei. */
// ── JEOPARDY BUZZER ──
// Primär: Firebase (Handys über Internet). Fallback: lokaler Node-Server (SSE). Notfall: Tastatur.
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBuXYp1w65nR8tqJIKFS_v_9QSD7_0kR20",
  authDomain: "keller-buzzer.firebaseapp.com",
  databaseURL: "https://keller-buzzer-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "keller-buzzer",
  storageBucket: "keller-buzzer.firebasestorage.app",
  messagingSenderId: "589064661958",
  appId: "1:589064661958:web:1c1024eab161ad8e53e0c7",
};
// Wo die Seite oeffentlich liegt. Wird nur gebraucht, wenn index.html lokal per
// Doppelklick geoeffnet wurde - dann gibt es kein location.origin, aus dem sich
// die Buzzer-Adresse fuer den QR-Code ableiten liesse.
const SITE_URL = 'https://iryo.party';
const BUZZER_FALLBACK_URL = SITE_URL + '/buzzer';
let jeopardyBuzzer = {
  armed: false, start: 0, results: [], keys: ['a', 'l', 'b'],
  connected: false, joinUrl: '', mode: 'none', fbRef: null, round: 0,
  excluded: [],       // Namen, die für die aktuelle Frage gesperrt sind (falsch geantwortet)
  presenceRef: null, presence: [], // verbundene Handys (Firebase-Presence)
  hidden: false,      // manuell vom GM ausgeblendet
  poppedForQuestion: false, // true sobald der Erste bei der aktuellen Frage gebuzzert hat
  /** Angemeldete Listener [Referenz, Callback] - zum gezielten Abmelden.
   *  @type {Array<[any, Function]>} */
  subs: [],
};

function jeopardyBuzzInitFirebase(){
  if (jeopardyBuzzer.fbRef) return true;
  if (!window.firebase || !FIREBASE_CONFIG.databaseURL) return false;
  try {
    if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
    jeopardyBuzzer.fbRef = firebase.database().ref('buzzer');
    return true;
  } catch { return false; }
}

// ── LOBBY / TEAM-ZUTEILUNG (gemeinsam für Jeopardy- und Family-Feud-Buzzer) ──
// Sendet die aktuellen Teamnamen an alle verbundenen Handys, damit sie ihren
// zugeteilten Team-Namen/Farbe anzeigen können.
// Welcher Buzzer (Family Feud oder Jeopardy) gerade gemeint ist - explizit
// gesetzt beim Betreten der jeweiligen Setup- und Spiel-Screens. Verlässt
// sich NICHT auf jeopardyState.active, weil das auf den Setup-Screens vor
// dem eigentlichen Spielstart noch gar nicht gesetzt ist.
let activeBuzzerContext = 'feud';
function currentBuzzer(){ return activeBuzzerContext === 'jeopardy' ? jeopardyBuzzer : feudBuzzer; }

// Beim tatsächlichen Spielstart: alle bis dahin gejointen Namen einfrieren.
// Neue Namen können sich ab jetzt nicht mehr über /buzzer/ eintragen - nur
// wer schon in der Lobby war, darf (z.B. nach Reload) mit demselben Namen
// wieder reinkommen.
function lockBuzzerJoins(buzzer){
  if (!buzzer.fbRef) return;
  const ref = buzzer.fbRef;
  const names = buzzer.presence.map(p => p.name);
  // lobbyReset auch hier: wer ohne Einrichtung startet (Turnier, Fortsetzen),
  // steht sonst mit dem Merker der vorigen Show schon im Intro am Buzzer.
  const frisch = { ...RUNDEN_ZU, lobbyReset: firebase.database.ServerValue.TIMESTAMP };
  if (names.length) { ref.update({ joinLocked: true, lockedNames: names, ...frisch }).catch(()=>{}); return; }
  /* Leere Liste heisst meist: gerade erst verbunden, die Presence ist noch nicht
     da - so beim Direktstart aus dem Turnier, das vorige Spiel hatte getrennt.
     Sofort gesperrt stuende dann JEDES Handy auf "gesperrt" (nachgestellt
     2026-12-23). Deshalb erst die Namen holen, dann sperren. */
  ref.update(frisch).catch(()=>{});
  ref.child('presence').once('value').then(s => {
    /** @type {any[]} */
    const da = Object.values(s.val() || {});
    return ref.update({ joinLocked: true, lockedNames: da.map(p => p && p.name).filter(Boolean) });
  }).catch(()=>{});
}

/* Ein offener Runden-Zweig aus einer frueheren Show haelt die Handys fest:
   der Handy-Buzzer prueft Abstimmung (buzzer/ddfvote), Schaetzen/Bieten
   (buzzer/estimate) und das Rad (buzzer/tpspin) VOR Lobby und Buzzer, auch
   mitten in Feud. Geschlossen werden sie sonst nur von der Show selbst
   (ddfCloseVote, pihCloseBids, jeopardyEstimateClose, tpSpin, tpQuit) - wird
   die Hostseite mitten in einer offenen Runde geschlossen oder neu geladen,
   passiert das nie. Am 2026-10-13 stand tpspin so seit dem 10.10. offen
   ("Sony hat gedreht", Team Rot kam in keiner Show mehr in die Lobby).
   Deshalb schliessen das erste Verbinden einer Lobby und jeder Spielstart
   alle mit (seit 2026-12 auch buzzer/jury/kopf, buzzer/idt/kopf, buzzer/kof/kopf und buzzer/kam/kopf). Jede Show oeffnet ihre Runde danach ohnehin frisch. */
const RUNDEN_ZU = { 'tpspin/active': false, 'ddfvote/active': false, 'estimate/active': false,
  'jury/kopf/active': false, 'idt/kopf/active': false, 'kof/kopf/active': false, 'kam/kopf/active': false, 'zed/kopf/active': false, 'vsb/kopf/active': false, 'strahl/active': false };

/* Was das erste Verbinden einer Lobby schreibt: Sperre los, offene Runden zu,
   und lobbyReset neu. An lobbyReset erkennt das Handy, dass eine neue Show
   eingerichtet wird, auch wenn joinLocked schon aus war (buzzer/index.html,
   Listener auf lobbyReset). */
function lobbyFrisch(){
  return { joinLocked: false, lockedNames: null, ...RUNDEN_ZU, lobbyReset: firebase.database.ServerValue.TIMESTAMP };
}

/* Beim Betreten jeder Show-Einrichtung (showScreen in core.js), nicht nur der
   ersten der Sitzung. Davor gab es lobbyReset nur beim ersten Verbinden - ab
   der zweiten Show eines Abends blieb der Merker "Show laeuft" auf den Handys
   stehen, und sie zeigten den Buzzer schon waehrend der Intros (David,
   2026-10-13: "den Buzzer sehen sie erst, wenn die Show gestartet ist, also
   immer nach den Intros"). Mit dem Reset stehen sie in der Lobby, bis der
   Host nach dem Intro die erste Frage vorbereitet (live). */
function lobbyNeueShow(){
  try {
    if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
    firebase.database().ref('buzzer').update({ ...RUNDEN_ZU, lobbyReset: firebase.database.ServerValue.TIMESTAMP }).catch(()=>{});
  } catch { return; }
  expireStalePlayers();
}

/* Teamzuteilung und Lobby-Eintrag halten 48 Stunden ab der letzten Teilnahme
   (Anweisung David, 2026-10-13). Danach: raus aus Team und Lobby, der Account
   und das Login auf dem Handy bleiben.
   "Teilnahme" schreibt das Handy selbst: players/<key>/seen und presence/<key>/ts
   beim Verbinden und alle 15 Minuten, solange die Seite offen ist (buzzer/index.html,
   registerPresence). Accounts von vor dieser Regel haben kein seen - sie werden
   nicht abgeraeumt, sondern bekommen jetzt einen Stempel; die 48 h laufen ab heute,
   statt Teams zu loeschen, deren letzte Teilnahme niemand kennt. */
const TEAM_HALTEDAUER_MS = 48 * 3600 * 1000;
function expireStalePlayers(){
  try {
    const db = firebase.database();
    Promise.all([db.ref('buzzer/players').once('value'), db.ref('buzzer/presence').once('value')]).then(([ps, pr]) => {
      const players = ps.val() || {}, presence = pr.val() || {};
      const grenze = Date.now() - TEAM_HALTEDAUER_MS;
      /** @type {Record<string, any>} */
      const up = {};
      Object.keys(presence).forEach(k => {
        const ts = presence[k] && typeof presence[k].ts === 'number' ? presence[k].ts : 0;
        if (ts < grenze) up['presence/' + k] = null;
      });
      Object.keys(players).forEach(k => {
        const p = players[k];
        if (!p || typeof p !== 'object') return;
        if (typeof p.seen !== 'number') { up['players/' + k + '/seen'] = firebase.database.ServerValue.TIMESTAMP; return; }
        if (p.seen < grenze && cleanTeamIdx(p.team) !== null) up['players/' + k + '/team'] = null;
      });
      if (Object.keys(up).length) db.ref('buzzer').update(up).catch(()=>{});
    }).catch(()=>{});
  } catch {}
}

function buzzerBroadcastTeams(names){
  const ref = currentBuzzer().fbRef;
  if (ref) ref.child('teamNames').set(names || []).catch(()=>{});
}
// Team-Zuteilungen leben jetzt am Account (buzzer/players/{key}/team), nicht
// mehr an der flüchtigen Presence - sie sind also von Haus aus permanent und
// überleben Disconnects UND das Ende eines Spiels. Ein neues Spiel setzt sie
// NICHT mehr automatisch zurück; der Host tut das explizit über einen der
// drei "Teams zurücksetzen"-Buttons (Lobby-Panel, Spielerübersicht, GM-Panel).
// Vom GM-Fenster, Setup-Screen oder der Spielerübersicht aufgerufen: weist
// einen Spieler (per Account-Key) einem Team zu. Presence wird als schnelle
// Kopie mitgeschrieben (falls der Spieler gerade online ist).
function assignPlayerTeam(key, teamIdx){
  /* Erst anzeigen, dann schreiben - und das Schreiben abgesichert.

     Die Reihenfolge war umgekehrt, und die Firebase-Zeile stand ungeschuetzt
     ganz oben. Laedt das CDN nicht (kein Netz, schlechtes WLAN im Keller,
     Firewall), ist `firebase` nicht definiert - dann warf die erste Zeile,
     und ALLES danach lief nie: auch nicht die lokale Anzeige, die genau fuer
     diesen Fall gedacht war. Der Knopf tat dann wortlos nichts, obwohl der
     Kommentar darunter das ausdruecklich verhindern sollte.

     Aufgefallen im Browser-Test, wo das CDN gesperrt ist: der Team-Klick
     blieb ohne Wirkung, "firebase is not defined" in der Konsole. */
  // Kommt auch ueber gmremote/commands, also von jedem mit Schreibrecht auf
  // Firebase: nur null oder eine kleine Ganzzahl durchlassen.
  if (teamIdx !== null && teamIdx !== undefined && cleanTeamIdx(teamIdx) === null) return;
  const wert = (teamIdx === null || teamIdx === undefined) ? null : teamIdx;
  const acc = (allPlayers || []).find(a => a.key === key);
  if (acc) acc.team = wert;
  /* Auch die Presence-Kopien mitziehen.

     Die Setup-Lobbys zeichnen ihre Zeilen aus `buzzer.presence`, nicht aus
     `allPlayers` - das sind zwei Firebase-Knoten. Solange die Zuteilung in der
     Spielerübersicht stattfand, fiel das nicht auf: die liest allPlayers. Seit
     die Knoepfe in der Lobby stehen, wuerde der Knopf ohne diese Zeilen erst
     dann reagieren, wenn Firebase die Presence zurueckspiegelt - bei
     stockender Verbindung also gar nicht.

     Beide Kontexte, weil Jeopardy eine eigene Verbindung hat, waehrend Feud,
     WWDS und Trivial Pursuit sich eine teilen. */
  [jeopardyBuzzer, feudBuzzer].forEach(bz => {
    const pp = bz && (bz.presence || []).find(x => x.id === key);
    if (pp) pp.team = wert;
  });
  try {
    firebase.database().ref('buzzer/players/' + key + '/team').set(wert).catch(e => console.error('assignPlayerTeam failed', e));
    const presenceRef = currentBuzzer().presenceRef;
    if (presenceRef) presenceRef.child(key).update({ team: wert }).catch(()=>{});
  } catch (e) { console.error('assignPlayerTeam: keine Verbindung', e); }
  // Steht gerade eine Teilnehmer-Auswahl offen (DDF, Der Preis ist heiss),
  // nimmt ein Team-Klick den Spieler zugleich in die Runde - wer ein Team hat,
  // spielt mit. Die Reihenfolge zaehlt: erst eintragen, dann neu zeichnen.
  if (typeof rosterNoteAssigned === 'function') rosterNoteAssigned(key, teamIdx);
  if (typeof refreshOpenRosterLobby === 'function') refreshOpenRosterLobby();
  refreshOpenSetupLobby();
}
// Alle Team-Zuteilungen löschen (für ein frisches Event) - wirkt auf ALLE
// jemals angelegten Accounts, nicht nur die gerade verbundenen.
function resetAllPlayerTeams(silent){
  if (!silent && !confirm('Team-Zuteilung aller Spieler zurücksetzen?')) return;
  firebase.database().ref('buzzer/players').once('value').then(snap => {
    const updates = {};
    snap.forEach(child => { updates[child.key + '/team'] = null; });
    if (Object.keys(updates).length) firebase.database().ref('buzzer/players').update(updates).catch(()=>{});
  }).catch(()=>{});
  const pr = currentBuzzer().presenceRef;
  if (pr) pr.once('value').then(s => {
    const v = s.val() || {};
    Object.keys(v).forEach(id => pr.child(id).update({ team: null }).catch(()=>{}));
  });
}
// Rückwärtskompatibler Name für alte Aufrufer.
function resetAllTeams(){ resetAllPlayerTeams(false); }

/* ── Zufallsteams (David, 2026-12-01: "Zufallsteams, die ich auch wieder
   rerollen kann") ─────────────────────────────────────────────────────────
   Gemischt (Fisher-Yates, shuffled() in core.js) und reihum verteilt: die
   Teams unterscheiden sich in der Groesse hoechstens um eins. Ein reiner
   Zufallswurf je Spieler gaebe bei sechs Leuten auch mal 5:1.

   "Neu wuerfeln" soll sichtbar etwas tun. Bei vier Spielern und zwei Teams
   kaeme sonst in jedem sechsten Wurf dieselbe Aufteilung zurueck, und der
   Knopf saehe kaputt aus. Deshalb wird bis zu 30-mal neu gemischt, bis sich
   die Aufteilung von der bisherigen unterscheidet - als Gruppen betrachtet,
   nicht nur als Etiketten: Rot/Blau zu tauschen ist kein neues Team. Gibt
   es keine andere (ein Spieler, ein Team), bleibt es beim Wurf.
   @param {string[]} keys @param {number} n Teamzahl
   @param {Record<string, number|null|undefined>} bisher
   @returns {Record<string, number>} */
function zufallsTeams(keys, n, bisher){
  /** @param {Record<string, any>} a */
  const gruppen = a => {
    /** @type {string[][]} */
    const g = Array.from({ length: n }, () => []);
    keys.forEach(k => { const t = a[k]; if (Number.isInteger(t) && t >= 0 && t < n) g[t].push(k); });
    return g.map(x => x.sort().join('|')).sort().join('/');
  };
  const alt = gruppen(bisher || {});
  /** @type {Record<string, number>} */
  let wurf = {};
  for (let versuch = 0; versuch < 30; versuch++){
    wurf = {};
    shuffled(keys).forEach((k, i) => { wurf[k] = i % n; });
    if (gruppen(wurf) !== alt) break;
  }
  return wurf;
}
/** Welche Lobby schon einmal gewuerfelt hat - der Knopf heisst danach
 *  "Neu wuerfeln". @type {Record<string, boolean>} */
const zufallGewuerfelt = {};
/** Knopf fuer eine Lobby. @param {string} game */
function zufallsTeamsKnopf(game){
  return `<button class="btn btn-secondary lobby-zufall" onclick="zufallsTeamsWuerfeln('${game}')"
    title="Alle Spieler gleichmäßig und zufällig auf die Teams verteilen">${zufallGewuerfelt[game] ? '🎲 Neu würfeln' : '🎲 Zufallsteams'}</button>`;
}
/* Wer verteilt wird: in den Setup-Lobbys die verbundenen Handys, in der
   Teilnehmer-Auswahl (DDF, Preis ist heiss) die, die mitspielen - Gaeste ohne
   Account haben keinen Platz fuer ein Team.
   @param {string} game */
function zufallsTeamsWuerfeln(game){
  let keys, namen;
  if (LOBBY_SETUP[game]){
    const bz = game === 'jeopardy' ? jeopardyBuzzer : feudBuzzer;
    keys = (bz.presence || []).map(p => p.id);
    namen = lobbyTeamNames(game);
  } else {
    keys = [...roster(game).selected];
    namen = rosterTeamNames(game);
  }
  if (!keys.length){ alert('Noch niemand da, der verteilt werden könnte.'); return; }
  /** @type {Record<string, number|null|undefined>} */
  const bisher = {};
  keys.forEach(k => {
    const acc = (allPlayers || []).find(a => a.key === k);
    const pr = [jeopardyBuzzer, feudBuzzer].map(bz => (bz.presence || []).find(x => x.id === k)).find(Boolean);
    bisher[k] = acc ? acc.team : (pr ? pr.team : null);
  });
  const wurf = zufallsTeams(keys, namen.length, bisher);
  zufallGewuerfelt[game] = true;
  keys.forEach(k => assignPlayerTeam(k, wurf[k]));
}
// Baut die kleinen Team-Zuweisungs-Buttons neben einem Spieler in der GM-Präsenzliste.
// prefix ist 'opener.' innerhalb der GM-Popup-Vorlagen, oder leer, wenn direkt
// auf der Hauptseite gerendert (z.B. im Setup-Screen-Lobby-Panel). p.id ist
// hier der Account-Key (Presence-Key == Account-Key).
function playerTeamButtonsHtml(p, teamNames, prefix){
  prefix = prefix || '';
  // Presence-Zeilen tragen den Account-Schluessel als `id`, Account-Zeilen
  // (Spielerübersicht, Teilnehmer-Auswahl) als `key`. Es ist derselbe Wert -
  // die beiden Listen kommen nur aus verschiedenen Firebase-Knoten.
  const key = p.id !== undefined && p.id !== null ? p.id : p.key;
  // escJsArg statt '…': der Account-Schluessel entsteht auf dem Handy aus dem
  // Namen und filtert nur . # $ / [ ] heraus - ein Apostroph bleibt stehen.
  // Bei einem Spieler namens O'Brien stand hier assignPlayerTeam('o'brien',0),
  // und der Knopf tat wortlos nichts.
  const btns = teamNames.map((name, i) =>
    `<button class="pr-team-btn ${p.team===i?'active':''}" onclick="${prefix}assignPlayerTeam(${escJsArg(key)},${i})">${escapeHtml(name)}</button>`).join('');
  // Zuteilung wieder wegnehmen. Gab es bisher nur in der Teilnehmer-Auswahl;
  // in den Lobbys kam man aus einem versehentlich gesetzten Team nicht mehr
  // heraus, ohne ALLE Zuteilungen zurückzusetzen.
  const weg = (p.team === undefined || p.team === null) ? ''
    : `<button class="pr-team-btn" title="Team wegnehmen" onclick="${prefix}assignPlayerTeam(${escJsArg(key)},null)">✕</button>`;
  return btns + weg;
}
// Avatar und Farbe stammen aus fremden Accounts und landen hier in einem
// style-Attribut bzw. im Markup - beides muss escaped werden.
/* Eine Presence-Zeile aus Firebase in die Form bringen, die die Lobby
   erwartet. Die Daten sind fremde Eingabe (siehe cleanPlayerAccount in
   core.js): Team nur als kleine Ganzzahl, Farbe nur als #hex, Texte als String. */
/** @param {string} id @param {any} p */
function cleanPresence(id, p){
  return {
    id,
    name: String(p.name),
    ts: cleanNum(p.ts),
    team: cleanTeamIdx(p.team),
    avatar: p.avatar == null ? p.avatar : String(p.avatar),
    color: safeColor(p.color),
  };
}
function playerAvatarHtml(p){
  return `<span class="pmini-av" style="background:${escAttr(p.color||'#888')};">${escapeHtml(p.avatar||'👤')}</span>`;
}

// Rendert die Lobby-Liste direkt auf dem Setup-Screen (nicht im GM-Popup) -
// game ist 'feud' oder 'jeopardy', bestimmt welchen Buzzer/Teamnamen-Satz wir zeigen.
// Welche Eingabefelder/Container zu welchem Spielmodus gehören. Vorher stand
// das als feud/jeopardy-Verzweigung im Code - mit dem dritten Modus wurde das
// unübersichtlich.
const LOBBY_SETUP = {
  feud:     { container:'feud-setup-lobby',     screen:'setup-screen',            names:['team1-name','team2-name','team3-name'], team3:'enable-team3' },
  jeopardy: { container:'jeopardy-setup-lobby', screen:'jeopardy-setup-screen',   names:['jt1-name','jt2-name','jt3-name'],       team3:'jeopardy-enable-team3' },
  wwds:     { container:'wwds-setup-lobby',     screen:'wwds-setup-screen',       names:['wwds-t1-name','wwds-t2-name','wwds-t3-name'], team3:'wwds-enable-team3' },
  tp:       { container:'tp-setup-lobby',       screen:'tp-setup-screen',         names:['tp-t1-name','tp-t2-name','tp-t3-name'],       team3:'tp-enable-team3' },
};
function lobbyTeamNames(game){
  const cfg = LOBBY_SETUP[game];
  const val = (id, fb) => fieldVal(id) || fb;
  const names = [val(cfg.names[0], 'Team 1'), val(cfg.names[1], 'Team 2')];
  if (fieldChecked(cfg.team3)) names.push(val(cfg.names[2], 'Team 3'));
  return names;
}

/* Die EINE Quelle fuer "wie heissen die Teams gerade".

   Vorher hatte jede Ecke ihre eigene: die Setup-Lobbys lasen LOBBY_SETUP, die
   Teilnehmer-Auswahl von "Der Preis ist heiss" und "Der Duemmste fliegt"
   hatte in roster.js eine zweite Fassung mit fest zwei Teams, und die
   Spielerübersicht baute sich aus currentTeamLabel() drei Knoepfe - immer
   drei, auch wenn nur zwei Teams spielten.

   Das war Davids Beschwerde: bei "Der Preis ist heiss" liess sich niemand
   sinnvoll zuteilen, weil dort ein drittes Team gar nicht vorgesehen war -
   wer ueber die Spielerübersicht in Team 3 gelegt wurde, galt in der
   Teilnehmer-Auswahl als "ohne Team" und tauchte in keiner Wertung auf.

   Jetzt fragt jede Ecke hier. Ein Spiel, das keine eigenen Namensfelder hat,
   nimmt die Turnier-Teams - das ist der Fall, in dem die Zuteilung ueberhaupt
   etwas bedeutet.
   @param {string} game @returns {string[]} */
function contextTeamNames(game){
  if (LOBBY_SETUP[game]) return lobbyTeamNames(game);
  if (game === 'pih' && typeof pihTeamNames === 'function') return pihTeamNames();
  const t = (typeof tournament !== 'undefined' && tournament && tournament.teams) || [];
  return t.length >= 2 ? t.slice(0, 3) : ['Team 1', 'Team 2'];
}

/* Die gerade offene Setup-Lobby neu zeichnen - Gegenstueck zu
   refreshOpenRosterLobby() in roster.js. */
function refreshOpenSetupLobby(){
  Object.keys(LOBBY_SETUP).forEach(game => {
    if (screenActive(LOBBY_SETUP[game].screen)) renderSetupLobby(game);
  });
}

function renderSetupLobby(game){
  const cfg = LOBBY_SETUP[game];
  if (!cfg) return;
  const isJeopardy = game === 'jeopardy';
  const container = document.getElementById(cfg.container);
  if (!container) return;
  // Wer weiss denn sowas buzzert nicht - es braucht nur Presence und
  // Teamzuteilung, deshalb läuft es über dieselbe Verbindung wie Feud.
  const buzzer = isJeopardy ? jeopardyBuzzer : feudBuzzer;
  const teamNames = lobbyTeamNames(game);
  /* Die Teams werden HIER zugeteilt, direkt an der Zeile.

     Bis hierher stand in jeder Zeile nur ein Merkzettel ("kein Team"), und
     zugeteilt wurde in der Spielerübersicht - einem eigenen Screen, auf den
     der Knopf "Teams zuteilen" führte. Der Host musste also weg von dem
     Bildschirm, den er gerade einrichtet, dort zuteilen und zurück. Bei "Der
     Dümmste fliegt" und "Der Preis ist heiß" ging es längst an der Zeile;
     dieselben Knöpfe stehen jetzt in allen Lobbys.

     playerTeamButtonsHtml() ist dieselbe Funktion wie dort und in der
     Spielerübersicht - ein Bauplatz, nicht drei. */
  const rows = buzzer.presence.length
    ? buzzer.presence.map(p =>
        `<div class="pr-row${(p.team === undefined || p.team === null) ? '' : ' mit'}">
          <span class="pr-dot"></span>${playerAvatarHtml(p)}
          <span class="pr-name">${escapeHtml(p.name)}</span>
          <span class="roster-teams">${playerTeamButtonsHtml(p, teamNames, '')}</span>
        </div>`).join('')
    : `<div class="pr-empty">
         <b>Noch niemand verbunden</b>
         <span>QR-Code zeigen und scannen lassen — verbundene Handys erscheinen hier von selbst.</span>
       </div>`;
  container.innerHTML = `
    <div class="panel-head"><span>👥 Lobby</span><span class="badge${buzzer.presence.length ? '' : ' leer'}">${buzzer.presence.length}</span></div>
    <div class="pr-list">${rows}</div>
    <div class="panel-row">
      <button class="btn btn-secondary" onclick="toggleJeopardyQR()">${document.getElementById('qr-overlay') ? '✕ QR schließen' : '📱 QR-Code zeigen'}</button>
      <button class="btn btn-secondary" onclick="popOutQR()">🗗 QR als Fenster</button>
      <button class="btn btn-secondary lobby-main" onclick="openPlayersScreen('${cfg.screen}')">👥 Accounts verwalten</button>
      <button class="btn btn-secondary lobby-reset" onclick="resetAllTeams()">↺ Teams zurücksetzen</button>
      ${buzzer.presence.length ? zufallsTeamsKnopf(game) : ''}
    </div>`;
}

// Hängt die Spiel-Listener eines Buzzer-Kontexts an - gezielt auf die einzelnen
// Felder statt auf den ganzen /buzzer-Knoten. Der enthält nämlich auch players
// (sämtliche Accounts inklusive PIN-Hashes) und presence. Ein Listener darauf
// lud all das mit und feuerte bei JEDER fremden Änderung: lud ein Spieler nur
// seine Seite neu, ging deshalb das komplette Gamemaster-HTML erneut nach
// Firebase und das Handy-Panel des Hosts baute sich neu auf.
// Feud und Jeopardy hatten dafür zwei fast identische Kopien dieses Blocks.
// Rundennummer für Buzzer, Schätzfrage und Abstimmung. Die Handys setzen ihre
// Sperre ("schon gebuzzert/abgegeben/gewählt") zurück, sobald diese Zahl sich
// ÄNDERT - sie muss also nur eindeutig sein, nicht fortlaufend.
// Vorher war es ein Zähler, der bei 0 startete. Lud der Host seine Seite mitten
// in der Show neu, fing er wieder von vorn an: die nächste Runde bekam erneut
// die 1, und jedes Handy, das die 1 schon gesehen hatte, hielt seine Sperre
// weiter - der Spieler konnte nicht mehr buzzern und niemand wusste warum.
// Die Uhrzeit ist über Neuladen und Geräte hinweg eindeutig; das Maximum
// verhindert Gleichstand bei zwei Runden in derselben Millisekunde.
function nextRoundId(prev){ return Math.max(Date.now(), (prev || 0) + 1); }

function attachBuzzerGameListeners(bz, label, render, onFirstBuzz){
  let armStart = 0, armStartKnown = false, raw = {};
  const refresh = () => { render(); updateGamemaster(); };
  const apply = () => {
    // Ohne armStart wäre die Reaktionszeit gegen 0 gerechnet - das landet in
    // der Bestenliste und ist dort nicht mehr zu unterscheiden.
    if (!armStartKnown) return;
    const seen = {};
    const prev = bz.results;
    const wasEmpty = prev.length === 0;
    bz.results = Object.values(raw)
      .filter(b => b && b.name && b.ts)
      .sort((a, b) => a.ts - b.ts)
      .filter(b => { if (seen[b.name]) return false; seen[b.name] = 1; return true; })
      .map(b => ({ name: b.name, t: Math.max(0, (b.ts - armStart) / 1000), team: b.team, account: b.account }));
    noteNewBuzzes(prev, bz.results, label);
    if (wasEmpty && bz.results.length > 0) {
      bz.poppedForQuestion = true;
      if (onFirstBuzz) onFirstBuzz(bz.results[0]);
    }
    refresh();
  };
  buzzerListen(bz, bz.fbRef.child('armed'), s => { bz.armed = !!s.val(); refresh(); });
  buzzerListen(bz, bz.fbRef.child('excluded'), s => { bz.excluded = Object.keys(s.val() || {}); refresh(); });
  buzzerListen(bz, bz.fbRef.child('armStart'), s => { armStart = s.val() || 0; armStartKnown = true; apply(); });
  buzzerListen(bz, bz.fbRef.child('buzzes'), s => { raw = s.val() || {}; apply(); });
}

/* Listener anmelden und merken - abgemeldet wird gezielt mit genau diesem
   Callback. Vorher stand beim Trennen ref.off() ohne Argumente: das liess
   (gemessen mit der echten SDK am Emulator) Listener stehen, die Buzzes
   doppelt zaehlten, und riss zugleich fremde Listener auf derselben Stelle
   mit (die Online-Anzeige der Spielerliste auf buzzer/presence).
   @param {any} bz @param {any} ref @param {(s:any) => void} cb */
function buzzerListen(bz, ref, cb){
  ref.on('value', cb);
  bz.subs.push([ref, cb]);
}
/** @param {any} bz */
function buzzerUnlisten(bz){
  bz.subs.forEach(([ref, cb]) => { try { ref.off('value', cb); } catch {} });
  bz.subs = [];
}

/* Jeopardy und Feud/WWDS/TP lauschen beide auf 'buzzer'. Waren beide
   verbunden (erst die eine Lobby, dann die andere), wurde jeder Buzz doppelt
   gezaehlt - Bestenliste, Account-Statistik, Ton (gemessen 2026-10-10 mit der
   echten SDK am Emulator: 2 statt 1). Es laeuft immer nur ein Spiel, also
   haengt sich der eine ab, bevor der andere sich anmeldet. */
function jeopardyBuzzConnect(){
  if (feudBuzzer.fbRef) feudBuzzDisconnect();
  // 1) Firebase
  if (jeopardyBuzzInitFirebase()){
    jeopardyBuzzer.mode = 'firebase';
    jeopardyBuzzer.connected = true;
    const origin = (location.origin && location.origin !== 'null') ? location.origin : '';
    jeopardyBuzzer.joinUrl = origin ? origin + '/buzzer' : BUZZER_FALLBACK_URL;
    // Sauberer Start: Board ist sichtbar, also muss der Buzzer beim Verbinden
    // deaktiviert sein - auch wenn von einer vorherigen Session noch "live"
    // in Firebase hängengeblieben ist.
    jeopardyBuzzer.fbRef.update({ live: false, armed: false, armStart: 0, buzzes: null, excluded: null }).catch(()=>{});
    if (jeopardyBuzzer.presenceRef) {
      // Schon verbunden (z.B. seit dem Setup-Screen) - keine zweiten Listener anhängen.
      renderBuzzer();
      updateGamemaster();
      return;
    }
    // Sobald der Erste buzzert, ploppt die Anzeige auf (in poppedForQuestion).
    attachBuzzerGameListeners(jeopardyBuzzer, 'Jeopardy', renderBuzzer);
    // Presence: welche Handys sind gerade verbunden (inkl. Team-Zuteilung)
    jeopardyBuzzer.presenceRef = firebase.database().ref('buzzer/presence');
    buzzerListen(jeopardyBuzzer, jeopardyBuzzer.presenceRef, (snap) => {
      const v = snap.val() || {};
      jeopardyBuzzer.presence = Object.entries(v)
        .filter(([id, p]) => p && p.name)
        .map(([id, p]) => cleanPresence(id, p))
        .sort((a, b) => (a.ts || 0) - (b.ts || 0));
      renderSetupLobby('jeopardy');
      updateGamemaster();
    });
    renderBuzzer();
    updateGamemaster();
    return;
  }
  // 2) Ohne Firebase (kein Netz): mode bleibt 'none', gebuzzert wird per Tastatur.
  // Hier stand bis 2026-12 ein Pfad zu einem lokalen Node-Server (SSE an
  // localhost:3777) - den Server gab es im Repo nie.
}

function jeopardyBuzzDisconnect(){
  buzzerUnlisten(jeopardyBuzzer);   // gezielt, siehe buzzerListen
  jeopardyBuzzer.connected = false;
  jeopardyBuzzer.mode = 'none';
  jeopardyBuzzer.presence = [];
  // Refs zurücksetzen, damit ein späterer connect() wieder frische Listener anhängt
  // (sonst hält das idempotente Connect-Guard fälschlich für "schon verbunden").
  jeopardyBuzzer.fbRef = null;
  jeopardyBuzzer.presenceRef = null;
}

// ── FAMILY FEUD BUZZER ──
// Nutzt dieselbe Firebase-"buzzer"-Anbindung und dieselbe /buzzer-Beitrittsseite
// wie Jeopardy - entscheidet, welches Team pro Runde zuerst antworten darf.
let feudBuzzer = {
  armed: false, results: [], connected: false, joinUrl: '', fbRef: null, round: 0,
  excluded: [],       // wer bei diesem Buzz-Duell schon draußen ist (falls neu geöffnet wird)
  presenceRef: null, presence: [],
  hidden: false,      // manuell vom GM ausgeblendet
  poppedForQuestion: false,
  /** @type {Array<[any, Function]>} siehe jeopardyBuzzer.subs */
  subs: [],
};

function feudBuzzConnect(){
  if (jeopardyBuzzer.fbRef) jeopardyBuzzDisconnect();   // siehe jeopardyBuzzConnect
  if (feudBuzzer.fbRef) {
    // Schon verbunden (z.B. seit dem Setup-Screen) - nur den Buzzer für die
    // neue Runde sauber zurücksetzen, keine zweiten Firebase-Listener anhängen.
    feudBuzzer.connected = true;
    feudBuzzer.fbRef.update({ live: false, armed: false, armStart: 0, buzzes: null, excluded: null }).catch(()=>{});
    renderFeudBuzzer();
    updateGamemaster();
    return;
  }
  if (!jeopardyBuzzInitFirebase()){ feudBuzzer.connected = false; return; }
  feudBuzzer.connected = true;
  feudBuzzer.fbRef = firebase.database().ref('buzzer');
  const origin = (location.origin && location.origin !== 'null') ? location.origin : '';
  feudBuzzer.joinUrl = origin ? origin + '/buzzer' : BUZZER_FALLBACK_URL;
  // Sauberer Start: neue Runde beginnt immer mit deaktiviertem Buzzer.
  feudBuzzer.fbRef.update({ live: false, armed: false, armStart: 0, buzzes: null, excluded: null }).catch(()=>{});
  // Team des Spielers, der zuerst gebuzzert hat, ist schon bekannt (vom Host
  // zugeteilt) → automatisch als Startteam übernehmen, kein manueller GM-Klick
  // nötig, keine Verwechslungsgefahr bei den Strikes. Schließt den Buzzer NICHT
  // - das Zeiten-Fenster bleibt stehen, bis die nächste Runde vorbereitet wird
  // (feudBuzzPrepare() setzt es dann zurück).
  attachBuzzerGameListeners(feudBuzzer, 'Family Feud', renderFeudBuzzer, (first) => {
    // Trivial Pursuit und WWDS teilen sich diese Verbindung: ein Buzz beim
    // Nachfassen darf nicht das Startteam von Feud setzen.
    if (activeBuzzerContext !== 'feud') { updateGamemaster(); return; }
    const winnerTeam = first.team;
    const teamOk = Number.isInteger(winnerTeam) && winnerTeam >= 0 && winnerTeam < state.teamCount;
    feudLogAdd(`${first.name}${teamOk ? ` (${feudTeamName(winnerTeam)})` : ''} buzzert zuerst · ${first.t.toFixed(2).replace('.', ',')} s`, 'gold');
    if (winnerTeam !== undefined && winnerTeam !== null && winnerTeam >= 0 && winnerTeam < (state.teamNames || []).length) {
      feudAutoSetStartTeam(winnerTeam);
    }
  });
  feudBuzzer.presenceRef = firebase.database().ref('buzzer/presence');
  buzzerListen(feudBuzzer, feudBuzzer.presenceRef, (snap) => {
    const v = snap.val() || {};
    feudBuzzer.presence = Object.entries(v)
      .filter(([id, p]) => p && p.name)
      .map(([id, p]) => cleanPresence(id, p))
      .sort((a, b) => (a.ts||0) - (b.ts||0));
    refreshOpenSetupLobby();   // Feud, WWDS und TP teilen sich diese Verbindung
    updateGamemaster();
  });
  renderFeudBuzzer();
  updateGamemaster();
}

// Aufgerufen, sobald der Family-Feud-Setup-Screen erscheint: verbindet die
// Lobby schon vor dem eigentlichen Spielstart, damit Spieler per QR-Code
// beitreten und der Host sie schon hier den Teams zuteilen kann. Teams
// bleiben zwischen Spielen bestehen (Accounts sind permanent) - der Host
// setzt sie nur explizit über einen der "Teams zurücksetzen"-Buttons zurück.
// Alle drei Lobbys laufen gleich an: Kontext setzen, verbinden, beim ersten
// Mal die Beitrittssperre loesen, Teamnamen an die Handys schicken, Liste
// zeichnen. Unterschiedlich ist nur, welche Verbindung dahintersteckt -
// Jeopardy hat eine eigene, Feud und "Wer weiss denn sowas" teilen sich eine
// (dort wird nicht gebuzzert, es braucht nur Presence und Teamzuteilung).
// Welche Eingabefelder die Teamnamen liefern, steht in LOBBY_SETUP. Das las
// vorher nur die WWDS-Fassung aus; Feud und Jeopardy hatten dieselben IDs
// noch einmal fest verdrahtet.
function ensureLobbyConnected(game){
  activeBuzzerContext = game;
  const isJeopardy = game === 'jeopardy';
  const buzzer = isJeopardy ? jeopardyBuzzer : feudBuzzer;
  // Vor dem Verbinden pruefen - danach steht die Referenz immer.
  const isFresh = !buzzer.fbRef;
  (isJeopardy ? jeopardyBuzzConnect : feudBuzzConnect)();
  // Nur beim ersten Verbinden: eine noch offene Sperre aus der letzten Show
  // wuerde sonst neue Gaeste aussperren, eine offene Runde die Handys
  // festhalten (RUNDEN_ZU).
  if (isFresh && buzzer.fbRef) buzzer.fbRef.update(lobbyFrisch()).catch(()=>{});
  broadcastSetupTeamNames(game);
}
function broadcastSetupTeamNames(game){
  buzzerBroadcastTeams(lobbyTeamNames(game));
  renderSetupLobby(game);
}

// Diese Namen ruft das Markup direkt auf (oninput=...) und showScreen() waehlt
// nach ihnen aus - sie bleiben als Einstiegspunkte bestehen.
function ensureFeudLobbyConnected(){ ensureLobbyConnected('feud'); }
function ensureWwdsLobbyConnected(){ ensureLobbyConnected('wwds'); }
function ensureJeopardyLobbyConnected(){ ensureLobbyConnected('jeopardy'); }
function broadcastFeudSetupTeamNames(){ broadcastSetupTeamNames('feud'); }
function broadcastWwdsSetupTeamNames(){ broadcastSetupTeamNames('wwds'); }
function broadcastJeopardySetupTeamNames(){ broadcastSetupTeamNames('jeopardy'); }

function feudBuzzDisconnect(){
  buzzerUnlisten(feudBuzzer);   // gezielt, siehe buzzerListen
  feudBuzzer.connected = false;
  feudBuzzer.presence = [];
  const el = document.getElementById('feud-buzzer');
  if (el) el.remove();
  // Refs zurücksetzen, damit ein späterer connect() wieder frische Listener anhängt
  // (sonst hält das idempotente Connect-Guard fälschlich für "schon verbunden").
  feudBuzzer.fbRef = null;
  feudBuzzer.presenceRef = null;
}

// Neue Runde geladen, Frage noch verdeckt - Buzzer live, aber noch nicht scharf
function feudBuzzPrepare(){
  feudBuzzer.round = nextRoundId(feudBuzzer.round);
  feudBuzzer.excluded = [];
  feudBuzzer.poppedForQuestion = false;
  if (feudBuzzer.fbRef) feudBuzzer.fbRef.update({ round: feudBuzzer.round, live: true, armed: false, armStart: 0, buzzes: null, excluded: null }).catch(()=>{});
  feudBuzzer.armed = false; feudBuzzer.results = [];
  renderFeudBuzzer();
}

// GM deckt die Frage auf → Buzzer-Duell scharf: wer zuerst buzzert, darf antworten
function feudBuzzArm(){
  if (feudBuzzer.fbRef) feudBuzzer.fbRef.update({ round: feudBuzzer.round, live: true, armed: true, armStart: firebase.database.ServerValue.TIMESTAMP, buzzes: null }).catch(()=>{});
  feudBuzzer.armed = true; feudBuzzer.results = [];
  renderFeudBuzzer();
  updateGamemaster();
}

// Runde vorbei - Buzzer wieder aus
function feudBuzzClose(){
  feudBuzzer.excluded = [];
  feudBuzzer.poppedForQuestion = false;
  if (feudBuzzer.fbRef) feudBuzzer.fbRef.update({ live: false, armed: false, armStart: 0, buzzes: null, excluded: null }).catch(()=>{});
  feudBuzzer.armed = false; feudBuzzer.results = [];
  renderFeudBuzzer();
}

/* Buzzer aus UND Runde weiterzaehlen. Ohne den Rundenwechsel bleibt auf dem
   Handy dessen, der gebuzzert hat, "Gebuzzert! ✔" stehen - buzzedThisRound
   wird erst bei einer neuen Runde zurueckgesetzt. In Family Feud ist das
   gewollt (man soll seinen Platz noch sehen), bei Trivial Pursuit nicht: dort
   geht es danach sofort ans Rad, und auf dem Handy stand weiter, man habe
   gebuzzert. */
function feudBuzzEndRound(){
  feudBuzzClose();
  feudBuzzer.round = nextRoundId(feudBuzzer.round);
  if (feudBuzzer.fbRef) feudBuzzer.fbRef.update({ round: feudBuzzer.round }).catch(()=>{});
}

function feudBuzzToggleHidden(){
  feudBuzzer.hidden = !feudBuzzer.hidden;
  renderFeudBuzzer();
  updateGamemaster();
}

// GM entscheidet anhand der Buzz-Reihenfolge, welches Team zuerst antwortet
function feudSetStartTeam(i){
  saveSnapshot();
  state.currentTeam = i;
  feudLogAdd(`${feudTeamName(i)} beginnt (vom Host gewählt)`);
  feudBuzzClose();
  updateActiveTeam();
  updateGamemaster();
}

function feudToggleMedia(slot) {
  const q = state.roundQuestions[state.currentRound];
  if (!q) return;
  toggleMediaSlot(q.media || [], slot);
}

// Wie feudSetStartTeam(), aber ohne den Buzzer zu schließen - das Buzzer-
// Zeiten-Fenster bleibt sichtbar stehen, bis die nächste Frage vorbereitet
// wird (feudBuzzPrepare() setzt Ergebnisse/Anzeige dann zurück).
function feudAutoSetStartTeam(i){
  // Duell entschieden, keine weiteren Buzzes werten - auch wenn das Team schon dran war
  feudBuzzer.armed = false;
  if (feudBuzzer.fbRef) feudBuzzer.fbRef.update({ armed: false }).catch(()=>{});
  if (state.currentTeam === i) { updateGamemaster(); return; }   // schon gesetzt, z.B. durch GM-Klick
  saveSnapshot();
  state.currentTeam = i;
  feudLogAdd(`${feudTeamName(i)} beginnt`);
  updateActiveTeam();
  updateGamemaster();
}

function renderFeudBuzzer(){
  let el = document.getElementById('feud-buzzer');
  const boardShown = screenActive('game-screen');
  const shouldShow = state.roundQuestions && state.roundQuestions.length && boardShown
    && !feudBuzzer.hidden && feudBuzzer.poppedForQuestion;
  if (!shouldShow) { if (el) el.remove(); return; }
  if (!el) { el = document.createElement('div'); el.id = 'feud-buzzer'; document.body.appendChild(el); }
  const rows = feudBuzzer.results.map((r, idx) => `
    <div class="jbz-row ${idx === 0 ? 'first' : ''}">
      <span class="jbz-rank">${idx + 1}</span>
      <span class="jbz-name">${escapeHtml(r.name)}</span>
      <span class="jbz-time">${r.t.toFixed(2)}s</span>
    </div>`).join('');
  el.innerHTML = `
    <div class="jbz-title"><span>🔔 Buzzer</span><span class="${feudBuzzer.armed ? 'jbz-armed' : 'jbz-idle'}">${feudBuzzer.armed ? '● SCHARF' : '○ AUS'}</span></div>
    ${rows || '<div style="font-size:.7rem;color:rgba(255,255,255,.35);text-align:center;padding:6px 0;">Noch niemand</div>'}`;
}

// ── GM-GAMEPAD (Handy-Fernbedienung für das Gamemaster-Fenster) ──
// Spiegelt den Inhalt des GM-Popups per Firebase auf /gm/ (Handy), und nimmt
// von dort Befehle entgegen. Nur Funktionen aus dieser Liste dürfen per
// Fernbefehl ausgeführt werden (kein beliebiger window[name]-Aufruf).
const GM_REMOTE_ALLOWED_FNS = new Set([
  'addStrike','assignPlayerTeam','feudBuzzToggleHidden','feudSetStartTeam','feudToggleMedia','finaleMarkMiss','finaleNextReveal',
  'finalePickAnswer','gmAdvance','gmSkipTutorial',
  'jeopardyAnnounceDaily','jeopardySetDdTeam','jeopardyBuzzReopen','jeopardyBuzzReopenAll','jeopardyBuzzToggleHidden','jeopardyDeduct',
  'jeopardyPlaySound','jeopardyRevealQuestion','jeopardyScore','jeopardySeriesReveal','jeopardySkip','jeopardyStageReveal',
  'jeopardyStopSound','jeopardyToggleAnswer','jeopardyToggleMedia','jeopardyUndo','jeopardyWrongReopen','jeopardyCloseTyped','nextRound','openJeopardyClue',
  'jeopardyEstimateOpen','jeopardyEstimateClose','jeopardyEstimateReopen',
  'jeopardyStrahlPlatz','jeopardyStrahlUrteil','jeopardyStrahlWeiter',
  'wwdsAdjustBet','wwdsSetGuess','wwdsShowTieGuesses','wwdsStartMaster','wwdsMasterSet','wwdsRevealMaster','wwdsAfterMaster',
  'wwdsPick','wwdsSelect','wwdsLock','wwdsReveal','wwdsNext','wwdsAudience','wwdsStartTimer',
  'wwdsRevealTie','wwdsToggleMedia','gmBackToMenu','gmQuitShow','gmPlayAgain','gmGotoTournament',
  'revealAll','revealAnswer','revealQuestion','setGmFeudTab','toggleJeopardyQR','popOutQR','switchTeam',
  'undoLast','updateActiveTeam','updateGamemaster','wwmSelect','wwmToggleMedia','saveHostNotesRemote',
  'tournamentStartGame','tournamentStartAt','tournamentStartNext','tournamentRevealSecret',
  'tournamentShowBoard','tournamentCheckData','tournamentRecordPending',
  // Der Duemmste fliegt
  'ddfReveal','ddfStartTimer','ddfBeginVote','ddfNext','ddfEvaluateVote','ddfStartRunoff',
  'ddfAfterResult','ddfQuit','ddfHostVote','ddfGmMedia','ddfMark','ddfEndRound',
  // Der Preis ist heiss
  'pihBeginBids','pihEvaluate','pihSkip','pihAfterResult','pihQuit','pihStartTimer',
  'pihHostBidValue','pihShowMedia',
  // Die Jury spinnt
  'juryIntroWeiter','juryHighlight','juryMusikUmschalten','juryZeigeThema','juryAnderesThema','juryOeffnen','juryStartTimer','juryEinsammeln','juryTextWeg','juryHostText',
  'juryUrteil','juryNaechsterText','juryStimmenAuf','juryStandZeigen','juryNaechsteRunde','juryEntlarven','juryNaechsteJury','juryUndo','juryQuit',
  // Identitaeter
  'idtRegelZeigen','idtAnderesWort','idtFragenAuf','idtFragenZu','idtAntwortenZu','idtTippenAuf','idtAufloesen','idtNaechsterFall','idtFallWeg',
  'idtZensieren','idtFrageTauschen','idtHostText','idtHostWahl','idtPause','idtStartTimer','idtNaechsteRunde','idtHighlight','idtUndo','idtQuit',
  // Nicht mein Koffer!
  'kofWeiter','kofAnhalten','kofMehrZeit','kofAndereVorschrift','kofKofferWeg','kofZensieren','kofFuerIhn','kofHostWer','kofPause','kofUndo','kofQuit',
  'idtFilmWeiter','idtRingAuf','idtOhneFinale','idtRingSchreiben','idtRingAndereFrage','idtRingSammeln','idtRingVorlesen','idtRingKarte','idtRingZuordnen','idtRingAufloesen','idtRingSchritt','idtRingEhrung',
  'idtRingZensieren','idtRingHostFuer','idtRingHostTipp',
  // Kamera an!
  'partieWeiter','partieHalt','partiePause','partieMusik',
  'kamWeiter','kamHalt','kamJetztAn','kamRundeAuf','kamFinaleAuf','kamOhneFinale','kamPause','kamHighlight','kamUndo','kamQuit',
  // Trivial Pursuit
  'tpSpin','tpShowAnswer','tpJudge','tpStealAward','tpStealNobody','tpQuit',
  /* Bis 2026-10-10 fehlten diese, obwohl ihre Knoepfe im GM-Fenster stehen:
     vom Handy-Gamepad taten sie wortlos nichts. WWM war vom Gamepad aus
     praktisch nicht spielbar, kein Undo ausser Feud/Jeopardy. Abgleich:
     alle opener.X( und ${pfx}X( in js/ gegen diese Liste. */
  'wwmLock','wwmReveal','wwmNext','wwmWalkAway','wwmFifty','wwmPhone','wwmAudience','wwmUndo',
  'wwdsUndo','ddfUndo','pihUndo','tpUndo','ddfVoteOut','jeopardyStepsReveal','gmShowScreen','wwdsEndDraw','jeopardyAdvanceBoard','finaleUndo','feudPickFinalist',
]);

function gmRemoteInitFirebase() {
  if (!window.firebase || !FIREBASE_CONFIG.databaseURL) return false;
  try {
    if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
    return true;
  } catch { return false; }
}

let gmRemoteHtmlRef = null;
function gmRemoteRef() {
  if (!gmRemoteHtmlRef) { gmRemoteInitFirebase(); gmRemoteHtmlRef = firebase.database().ref('gmremote/html'); }
  return gmRemoteHtmlRef;
}

// Baut das Skript, das die per Firebase empfangene GM-Seite auf dem Handy
// lauffähig macht: läuft dort kein window.opener (kein echtes Popup), wird
// ein Proxy eingesetzt, der jeden "opener.xxx(...)"-Aufruf per Firebase an
// den Host zurücksendet - die GM-HTML selbst bleibt dadurch unverändert.
function gmRemoteBridgeScript() {
  return `
<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js"><\/script>
<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-database-compat.js"><\/script>
<script>
(function(){
  if (window.opener) return;
  try {
    if (!firebase.apps.length) firebase.initializeApp(${JSON.stringify(FIREBASE_CONFIG)});
    const cmdRef = firebase.database().ref('gmremote/commands');
    window.opener = new Proxy({}, { get(t, prop) {
      return function(...args) { cmdRef.push({ fn: String(prop), args, t: Date.now() }); };
    }});
  } catch(e) {}
})();
<\/script>`;
}

// Das GM-HTML ist je nach Modus 20-40 KB gross. updateGamemaster() läuft aber
// bei jeder Kleinigkeit - Buzz, Punkt, Presence -, teilweise mehrfach in
// derselben Aktion. Deshalb zwei Bremsen: identisches HTML gar nicht erst
// senden, und schnell aufeinanderfolgende Änderungen zu einem Schreibvorgang
// zusammenfassen. Es zählt immer der letzte Stand, nie ein übersprungener.
const GM_PUSH_MS = 120;
let gmPushTimer = null, gmPushPending = null, gmLastPush = 0, gmLastPushedHtml = null;
function pushGamemasterHtmlToFirebase(html) {
  if (!gmRemoteInitFirebase()) return;
  if (html === gmLastPushedHtml) return;
  gmPushPending = html;
  if (gmPushTimer) return;
  const wait = Math.max(0, GM_PUSH_MS - (Date.now() - gmLastPush));
  gmPushTimer = setTimeout(() => {
    gmPushTimer = null;
    const pending = gmPushPending;
    gmPushPending = null;
    if (pending === null) return;
    gmLastPush = Date.now();
    gmLastPushedHtml = pending;
    try {
      gmRemoteRef().set(pending.replace('<head>', '<head>' + gmRemoteBridgeScript()));
    } catch (e) {}
  }, wait);
}

// Ersetzt document.open()/write()/close() an allen GM-Render-Stellen: schreibt
// wie bisher ins Popup UND spiegelt dieselbe HTML nach Firebase fürs Handy.
/* Der Beenden-Knopf steht in JEDEM GM-Panel und damit auch auf dem Gamepad
   (beide bekommen dieses HTML). Eine Stelle statt eines Knopfes in jeder der
   rund zwanzig Panel-Vorlagen. Die Rueckfrage laeuft im Panel bzw. auf dem
   Handy, nicht auf dem Host (gmQuitShow in js/resume.js).
   Hat das Panel eine .gm-header, sitzt der Knopf rechts IN der Kopfzeile,
   neben dem Status-Chip (Jeopardy: Verbindung). Bis 2026-10-13 schwebte er
   fest oben rechts darueber, verdeckte den Chip und sass nicht auf der Linie
   der Kopfzeile. Nur Panels ohne Kopfzeile (Zwischensequenz) bekommen ihn
   weiter fest in die Ecke.
   Farbe ueber light-dark(): helle Richtungen setzen color-scheme:light
   (themeGmHtml), dort war Hellrot auf Creme kaum lesbar. */
const GM_QUIT_CSS = `.gm-quit{flex-shrink:0;padding:6px 12px;border-radius:8px;border:1px solid rgba(232,69,60,.6);background:color-mix(in srgb,#E8453C 16%,var(--panel,#101538));color:light-dark(#B42318,#FF8A80);font:inherit;font-size:.78rem;font-weight:700;cursor:pointer;white-space:nowrap;}
.gm-quit.fix{position:fixed;top:8px;right:8px;z-index:50;}
.gm-quit:hover,.gm-quit:focus-visible{background:rgba(232,69,60,.32);outline:2px solid light-dark(#B42318,#FF8A80);outline-offset:1px;}
.gm-head-right{display:flex;align-items:center;gap:8px;flex-shrink:0;}`;
const GM_QUIT_ONCLICK = "if(confirm('Show beenden und zurück ins Menü?'))opener.gmQuitShow()";
/** @param {Document} doc */
function gmInsertQuit(doc) {
  const style = doc.createElement('style');
  style.textContent = GM_QUIT_CSS;
  doc.head.appendChild(style);
  const btn = doc.createElement('button');
  btn.className = 'gm-quit';
  btn.setAttribute('onclick', GM_QUIT_ONCLICK);
  btn.textContent = '⏹ Beenden';
  const header = doc.querySelector('.gm-header');
  if (!header) { btn.classList.add('fix'); doc.body.appendChild(btn); return; }
  // Titel bleibt links; alles rechts davon (Chip) kommt mit dem Knopf in eine Gruppe.
  const right = doc.createElement('div');
  right.className = 'gm-head-right';
  while (header.children.length > 1) right.appendChild(header.children[1]);
  right.appendChild(btn);
  header.appendChild(right);
}
/* ohneQuit: fuer Panels, zu denen kein "Beenden" gehoert, weil gerade keine
   Show laeuft (updateGamemasterMenu). Ein Beenden-Knopf im Menue-Panel haette
   nichts zu beenden und wuerde nur die Rueckfrage stellen.
   @param {string} html @param {boolean} [ohneQuit] */
function commitGamemasterHtml(html, ohneQuit) {
  // Design-Richtung einsetzen (js/theme.js) - vor dem Anzeigen UND vor dem
  // Verschicken, damit das Gamepad dasselbe Bild zeigt wie das GM-Fenster.
  html = themeGmHtml(html);
  // Statt jedes Mal das ganze iframe-Dokument neu zu schreiben (document.write),
  // wird nur reingepatcht was sich wirklich geändert hat (per morphMirror, siehe
  // Board-Popout weiter oben). Das lässt z.B. das Notizen-Textfeld beim Tippen
  // in Ruhe, statt es bei jedem GM-Update (Buzz, Punktestand, …) zu resetten.
  const doc = new DOMParser().parseFromString(html, 'text/html');
  if (!ohneQuit) gmInsertQuit(doc);
  html = '<!DOCTYPE html>\n' + doc.documentElement.outerHTML;
  morphMirror(gamemasterWin.document.head, doc.head);
  morphMirror(gamemasterWin.document.body, doc.body);
  pushGamemasterHtmlToFirebase(html);
}

// ── Design-Richtung an die Handys ──
// Buzzer und Gamepad laufen auf fremden Geraeten und kennen den localStorage
// des Show-Rechners nicht. Die Richtung steht deshalb zusaetzlich unter
// design in Firebase; beide Seiten lesen sie dort (buzzer/index.html,
// gamepad/index.html). Eigener Knoten statt buzzer/theme: buzzer wird beim
// Aufbau mehrerer Spiele teilweise neu gesetzt. Geschrieben wird beim Laden
// der Hostseite und bei jedem Wechsel (applyTheme).
function designPushToPhones() {
  if (!gmRemoteInitFirebase()) return;
  try { firebase.database().ref('design').set(themeKey()).catch(() => {}); } catch {}
}
window.addEventListener('load', designPushToPhones);

let gmRemoteListenerStarted = false;
function startGmRemoteCommandListener() {
  if (gmRemoteListenerStarted) return;
  if (!gmRemoteInitFirebase()) return;
  gmRemoteListenerStarted = true;
  const startedAt = Date.now();
  const ref = firebase.database().ref('gmremote/commands');
  ref.on('child_added', (snap) => {
    const cmd = snap.val();
    snap.ref.remove().catch(() => {});
    if (!cmd || !cmd.fn || !cmd.t || cmd.t < startedAt - 5000) return;
    if (!GM_REMOTE_ALLOWED_FNS.has(cmd.fn)) return;
    // Die Argumente stammen aus Firebase. Erlaubt sind nur einfache Werte:
    // keine Objekte. Texte bis 5000 Zeichen, weil saveHostNotesRemote die
    // Notizen des Hosts als ein Argument bekommt.
    if (cmd.args !== undefined && (!Array.isArray(cmd.args) || cmd.args.length > 6
        || !cmd.args.every(a => a === null || typeof a === 'boolean'
            || (typeof a === 'number' && isFinite(a))
            || (typeof a === 'string' && a.length <= 5000)))) return;
    // Der Zugriff ueber den Namen kann alles Moegliche liefern. Erst
    // unknown, dann engt die typeof-Pruefung darunter auf etwas Aufrufbares
    // ein - das ist zugleich die eigentliche Absicherung zur Laufzeit.
    const fn = /** @type {unknown} */ (window[cmd.fn]);
    if (typeof fn === 'function') { try { fn(...(cmd.args || [])); } catch (e) {} }
  });
}

