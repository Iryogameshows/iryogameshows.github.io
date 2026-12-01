// @ts-check
/* Jeopardy, Teil 2: Buzzer-Steuerung, Host-Sperre, Wertung, Editor.

   Herausgeloest aus index.html (Zeilen 6302-6881). Die Dateien sind klassische
   Skripte, kein type="module": die App haengt an rund 330 Inline-Handlern im
   Markup, und die finden ihre Funktionen nur im globalen Scope. Die Ladereihen-
   folge in index.html entspricht exakt der frueheren Reihenfolge in der Datei. */
// Question loaded but NOT armed yet — buzzers are live, an early buzz = penalty
function jeopardyBuzzPrepare(){
  jeopardyBuzzer.round = nextRoundId(jeopardyBuzzer.round); // neue Frage → Sperren zurücksetzen
  jeopardyBuzzer.excluded = [];
  jeopardyBuzzer.poppedForQuestion = false; // Anzeige wieder verdeckt, bis jemand buzzert
  if (jeopardyBuzzer.mode === 'firebase' && jeopardyBuzzer.fbRef){
    jeopardyBuzzer.fbRef.update({ round: jeopardyBuzzer.round, live: true, armed: false, armStart: 0, buzzes: null, excluded: null }).catch(()=>{});
  } else if (jeopardyBuzzer.mode === 'sse' && jeopardyBuzzer.connected){
    fetch(BUZZER_URL + '/prepare', { method:'POST' }).catch(()=>{});
  }
  jeopardyBuzzer.armed = false; jeopardyBuzzer.results = [];
  renderBuzzer();
  updateGamemaster();
}

// Question revealed for the FIRST time — fresh arm, no exclusions
function jeopardyBuzzArm(){
  if (jeopardyBuzzer.mode === 'firebase' && jeopardyBuzzer.fbRef){
    jeopardyBuzzer.fbRef.update({ round: jeopardyBuzzer.round, live: true, armed: true, armStart: firebase.database.ServerValue.TIMESTAMP, buzzes: null }).catch(()=>{});
    jeopardyBuzzer.armed = true; jeopardyBuzzer.results = [];
  } else if (jeopardyBuzzer.mode === 'sse' && jeopardyBuzzer.connected){
    fetch(BUZZER_URL + '/arm', { method:'POST' }).catch(()=>{});
    jeopardyBuzzer.armed = true; jeopardyBuzzer.results = [];
  } else {
    // Offline-Fallback: Tastatur
    jeopardyBuzzer.results = [];
    jeopardyBuzzer.armed = true;
    jeopardyBuzzer.start = performance.now();
  }
  renderBuzzer();
  updateGamemaster();
}

/* Buzzer noch einmal scharf machen. Zwei Knoepfe, ein Rumpf - der Unterschied
   ist eine einzige Frage: bleibt der Erste draussen?

   Nach einer falschen Antwort: ja. Wer schon dran war, soll nicht noch einmal
   raten duerfen - alle anderen (auch die an 2./3. Stelle) duerfen wieder ran.

   Nach einer Panne: nein. Wird die Frage zu kurz nach dem Aufdecken freigegeben
   und jemand hat in dem Moment schon gedrueckt, ist er gesperrt worden, ohne
   je geantwortet zu haben. Dasselbe, wenn ein Buzz verschluckt wurde oder der
   Host zu frueh aufgedeckt hat. Dafuer gibt es jetzt den zweiten Knopf: neue
   Runde, niemand gesperrt - auch nicht die, die vorher schon gesperrt waren.
   @param {boolean} sperreErsten */
function jeopardyBuzzReopenCore(sperreErsten){
  if (sperreErsten){
    if (jeopardyBuzzer.results.length){
      const firstName = jeopardyBuzzer.results[0].name;
      if (!jeopardyBuzzer.excluded.includes(firstName)) jeopardyBuzzer.excluded.push(firstName);
    }
  } else {
    jeopardyBuzzer.excluded = [];
  }
  jeopardyBuzzer.round = nextRoundId(jeopardyBuzzer.round);
  if (jeopardyBuzzer.mode === 'firebase' && jeopardyBuzzer.fbRef){
    /** @type {Record<string, boolean>} */
    const excludedObj = {};
    jeopardyBuzzer.excluded.forEach(n => excludedObj[n] = true);
    jeopardyBuzzer.fbRef.update({
      round: jeopardyBuzzer.round, live: true, armed: true,
      armStart: firebase.database.ServerValue.TIMESTAMP, buzzes: null,
      // null statt {} - ein leeres Objekt schreibt Firebase gar nicht erst,
      // der alte Knoten bliebe stehen und die Sperre mit ihm.
      excluded: jeopardyBuzzer.excluded.length ? excludedObj : null,
    }).catch(()=>{});
    jeopardyBuzzer.armed = true; jeopardyBuzzer.results = [];
  } else {
    // Offline-Fallback: Tastatur
    jeopardyBuzzer.results = [];
    jeopardyBuzzer.armed = true;
    jeopardyBuzzer.start = performance.now();
  }
  renderBuzzer();
  updateGamemaster();
}

// Buzzer nach falscher Antwort wieder freigeben — NUR der zuletzt Erste bleibt gesperrt,
// alle anderen (auch die, die schon an 2./3. Stelle gebuzzert haben) dürfen wieder ran.
function jeopardyBuzzReopen(){ jeopardyBuzzReopenCore(true); }

// Buzzer neu öffnen, ohne jemanden zu sperren - für Pannen, nicht für falsche
// Antworten. Hebt auch eine schon bestehende Sperre auf.
function jeopardyBuzzReopenAll(){ jeopardyBuzzReopenCore(false); }

// Question closed — buzzers off
function jeopardyBuzzClose(){
  jeopardyBuzzer.excluded = [];
  jeopardyBuzzer.poppedForQuestion = false;
  if (jeopardyBuzzer.mode === 'firebase' && jeopardyBuzzer.fbRef){
    jeopardyBuzzer.fbRef.update({ live: false, armed: false, armStart: 0, buzzes: null, excluded: null }).catch(()=>{});
  } else if (jeopardyBuzzer.mode === 'sse' && jeopardyBuzzer.connected){
    fetch(BUZZER_URL + '/close', { method:'POST' }).catch(()=>{});
  }
  jeopardyBuzzer.armed = false; jeopardyBuzzer.results = [];
  renderBuzzer();
}

// Manuelles Ein-/Ausblenden der Buzzer-Anzeige oben rechts (GM-Wunsch)
function jeopardyBuzzToggleHidden(){
  jeopardyBuzzer.hidden = !jeopardyBuzzer.hidden;
  renderBuzzer();
  updateGamemaster();
}

// Keyboard fallback (nur wenn kein Server verbunden ist)
function jeopardyKeyHandler(e){
  if (!jeopardyState.active) return;
  const tag = (e.target && e.target.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
  const k = e.key === ' ' ? ' ' : (e.key || '').toLowerCase();
  if (jeopardyBuzzer.connected) return; // Handys übernehmen das Buzzern
  /* Leertaste = Buzzer scharf, nur im Tastatur-Ersatzbetrieb und nur bei
     offener, aufgedeckter Frage. Bis 2026-10-10 stand sie vor der Pruefung
     auf die Verbindung: mit Handys machte ein versehentlicher Druck (oder
     ein Leertaste-"Klick" auf einen Knopf) den Buzzer ohne Frage scharf. */
  if (k === ' ') {
    if (!jeopardyState.currentClue || !jeopardyState.questionRevealed) return;
    e.preventDefault(); jeopardyBuzzArm(); return;
  }
  const team = jeopardyBuzzer.keys.indexOf(k);
  if (team < 0 || team >= jeopardyState.teamCount) return;
  if (!jeopardyBuzzer.armed) return;
  const name = jeopardyState.teamNames[team];
  if (jeopardyBuzzer.excluded.includes(name)) return;
  if (jeopardyBuzzer.results.some(r => r.name === name)) return;
  const rt = (performance.now() - jeopardyBuzzer.start) / 1000;
  jeopardyBuzzer.results.push({ name, t: rt });
  recordReaction(name, rt, 'Jeopardy');
  SFX.buzz();
  if (jeopardyBuzzer.results.length === 1) jeopardyBuzzer.poppedForQuestion = true;
  renderBuzzer();
  updateGamemaster();
}
document.addEventListener('keydown', jeopardyKeyHandler);

function renderBuzzer(){
  let el = document.getElementById('jeopardy-buzzer');
  const boardShown = screenActive('jeopardy-screen');
  // Bleibt komplett unsichtbar im Main-Fenster: solange kein Feld offen ist,
  // manuell ausgeblendet wurde, oder noch niemand für diese Frage gebuzzert hat.
  const shouldShow = jeopardyState.active && boardShown && !jeopardyBuzzer.hidden
    && !!jeopardyState.currentClue && jeopardyBuzzer.poppedForQuestion;
  if (!shouldShow) { if (el) el.remove(); return; }
  if (!el) { el = document.createElement('div'); el.id = 'jeopardy-buzzer'; document.body.appendChild(el); }
  const rows = jeopardyBuzzer.results.map((r, idx) => `
    <div class="jbz-row ${idx === 0 ? 'first' : ''}">
      <span class="jbz-rank">${idx + 1}</span>
      <span class="jbz-name">${escapeHtml(r.name)}</span>
      <span class="jbz-time">${r.t.toFixed(2)}s</span>
    </div>`).join('');
  el.innerHTML = `
    <div class="jbz-title"><span>🔔 Buzzer</span><span class="${jeopardyBuzzer.armed ? 'jbz-armed' : 'jbz-idle'}">${jeopardyBuzzer.armed ? '● SCHARF' : '○ AUS'}</span></div>
    ${rows || '<div style="font-size:.7rem;color:rgba(255,255,255,.35);text-align:center;padding:6px 0;">Noch niemand</div>'}`;
}

// Buzzer-Beitritts-URL als großen QR-Code anzeigen
function jeopardyJoinUrl(){
  if (jeopardyBuzzer.joinUrl && jeopardyBuzzer.joinUrl.startsWith('http')) return jeopardyBuzzer.joinUrl;
  const origin = (location.origin && location.origin !== 'null') ? location.origin : '';
  return origin ? origin + '/buzzer' : '';
}
function showJeopardyQR(){
  const url = jeopardyJoinUrl();
  let ov = document.getElementById('qr-overlay');
  if (ov) ov.remove();
  ov = document.createElement('div');
  ov.id = 'qr-overlay';
  ov.innerHTML = `<div class="qr-card">
    <div class="qr-title">Scan zum Mitspielen</div>
    <div id="qr-box"></div>
    <div class="qr-url">${url ? escapeHtml(url) : '(Seite lokal geöffnet — bitte über ' + SITE_URL + ' öffnen)'}</div>
    <div class="qr-hint">Klicken zum Schließen</div>
  </div>`;
  document.body.appendChild(ov);
  ov.addEventListener('click', () => closeJeopardyQR());
  if (url && window.QRCode){
    const size = Math.min(window.innerWidth, window.innerHeight) * 0.62;
    new QRCode(document.getElementById('qr-box'), {
      text: url, width: size, height: size,
      colorDark: '#0b0e2c', colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.M,
    });
  }
  updateGamemaster();
}
function closeJeopardyQR(){
  const ov = document.getElementById('qr-overlay');
  if (ov) { ov.remove(); updateGamemaster(); }
}
// Ein Button im GM-Fenster für auf/zu, statt getrennter show/close-Aktionen
function toggleJeopardyQR(){
  if (document.getElementById('qr-overlay')) closeJeopardyQR();
  else showJeopardyQR();
}

// Öffnet den QR-Code als eigenes, verschiebbares Fenster (z.B. für einen
// zweiten Bildschirm/Beamer) - zusätzlich zum Vollbild-Overlay auf der Hauptseite.
let qrPopoutWin = null;
function popOutQR(){
  if (qrPopoutWin && !qrPopoutWin.closed) { qrPopoutWin.focus(); return; }
  const url = jeopardyJoinUrl();
  qrPopoutWin = window.open('', 'QRCode', 'width=380,height=480,resizable=yes');
  if (!qrPopoutWin) return; // vom Browser blockiert (kein direkter Klick als Auslöser)
  /* QR-Bibliothek aus vendor/, absolut: das Popup ist about:blank. Bis
     2026-10-25 kam sie hier noch von cdnjs - beim Umzug auf lokale Kopien
     (9f5a863) übersehen, weil die Adresse im Template-String steht. */
  qrPopoutWin.document.open();
  qrPopoutWin.document.write(`<!DOCTYPE html>
<html><head><meta charset="UTF-8">
<meta name="color-scheme" content="dark">
<title>QR-Code</title>
<script src="${escAttr(new URL('vendor/qrcode.min.js', document.baseURI).href)}"><\/script>
<style>
  :root{color-scheme:dark;}
  *{margin:0;padding:0;box-sizing:border-box;}
  body{background:#0b0e2c;color:#fff;font-family:'Inter',sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;gap:16px;padding:20px;text-align:center;}
  h2{font-family:'Bebas Neue',sans-serif;font-size:1.6rem;letter-spacing:3px;color:#FFD23F;text-transform:uppercase;margin:0;}
  #qr-box{background:#fff;padding:16px;border-radius:16px;line-height:0;}
  .url{color:#FFD23F;font-weight:700;word-break:break-all;font-size:.9rem;}
</style></head><body>
  <h2>Scan zum Mitspielen</h2>
  <div id="qr-box"></div>
  <div class="url">${url ? escapeHtml(url) : '(Seite lokal geöffnet)'}</div>
<script>
  if (window.QRCode) {
    new QRCode(document.getElementById('qr-box'), {
      text: ${JSON.stringify(url).replace(/</g, '\\u003c')},
      width: 260, height: 260,
      colorDark: '#0b0e2c', colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.M,
    });
  }
<\/script>
</body></html>`);
  qrPopoutWin.document.close();
}

// ── PASSWORT-GATE (nur Host-Seite; die /buzzer-Seite ist NICHT geschützt) ──
const HOST_PASSWORD = 'keller2024'; // hier dein Wunsch-Passwort setzen
function ensureHostGate(){
  if (storeGet('hostUnlocked') === HOST_PASSWORD) return;
  const gate = document.createElement('div');
  gate.id = 'host-gate';
  gate.innerHTML = `
    <div class="hg-title">🔒 Host-Bereich</div>
    <div class="hg-sub">Diese Seite ist die Spielsteuerung. Bitte Passwort eingeben, um fortzufahren.</div>
    <div class="hg-row">
      <input id="hg-input" type="password" placeholder="Passwort" autocomplete="off">
      <button class="btn btn-primary" id="hg-go">OK</button>
    </div>
    <a class="hg-sub" href="datenschutz/" style="color:inherit">Datenschutz</a>`;
  document.body.appendChild(gate);
  const input = /** @type {HTMLInputElement} */ (gate.querySelector('#hg-input'));
  const tryUnlock = () => {
    if (input.value === HOST_PASSWORD){
      // Merken ist Komfort, nicht Bedingung: schlägt es fehl, geht die Sperre
      // trotzdem auf - sonst käme der Host gar nicht ins Spiel.
      storeSet('hostUnlocked', HOST_PASSWORD);
      gate.remove();
    } else {
      gate.classList.add('err');
      input.value = '';
      setTimeout(() => gate.classList.remove('err'), 400);
    }
  };
  gate.querySelector('#hg-go').addEventListener('click', tryUnlock);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') tryUnlock(); });
  setTimeout(() => input.focus(), 50);
}
ensureHostGate();
renderFeudMediaSlots();

// Team-Namen-Felder auf den Setup-Screens: bei jeder Änderung sofort an die
// Lobby (Handys + Setup-Panel) weitergeben, auch das 3.-Team-Kästchen.
['team1-name','team2-name','team3-name'].forEach(id => {
  document.getElementById(id).addEventListener('input', () => { if (feudBuzzer.fbRef) broadcastFeudSetupTeamNames(); });
});
document.getElementById('enable-team3').addEventListener('change', () => { if (feudBuzzer.fbRef) broadcastFeudSetupTeamNames(); });
['jt1-name','jt2-name','jt3-name'].forEach(id => {
  document.getElementById(id).addEventListener('input', () => { if (jeopardyBuzzer.presenceRef) broadcastJeopardySetupTeamNames(); });
});
document.getElementById('jeopardy-enable-team3').addEventListener('change', () => { if (jeopardyBuzzer.presenceRef) broadcastJeopardySetupTeamNames(); });

function jeopardyToggleAnswer() {
  if (!jeopardyState.currentClue) return;
  jeopardyState.answerShown = !jeopardyState.answerShown;
  renderJeopardyClueOverlay();
  updateGamemaster();
}

/* Punkte fuer ein Team.

   Beim Buzzern ist die Frage mit der Wertung vorbei: es hat genau einer
   gebuzzert, der hat geantwortet, fertig. Bei einer Schaetzfrage oder einer
   Einzelantwort stimmt das nicht - dort tippen ALLE, und zwei Teams koennen
   gleich nah dran liegen. Die Frage schliesst sich deshalb nur beim Buzzern
   von selbst; bei getippten Fragen bleibt sie offen, bis der Host sie mit
   "Frage abschliessen" beendet.

   `scoredTeams` merkt sich, wer schon Punkte bekommen hat - der Knopf desselben
   Teams ein zweites Mal soll nicht doppelt zahlen.
   @param {number} teamIdx */
function jeopardyScore(teamIdx) {
  if (!jeopardyState.currentClue) return;
  if (!jeopardyTeamMayAnswer(teamIdx)) return;
  // Zahlenstrahl wie eine getippte Frage: bei Gleichstand bekommen zwei Teams
  // Punkte, also schliesst ein Plus die Frage nicht.
  const getippt = jeopardyOhneBuzzer(jeopardyCurrentClue());
  if (getippt && jeopardyState.scoredTeams.includes(teamIdx)) return;
  jeopardySnapshot();
  jeopardyState.scores[teamIdx] += jeopardyClueValue();
  SFX.correct();
  if (getippt){
    jeopardyState.scoredTeams.push(teamIdx);
    renderJeopardyScores();
    updateGamemaster();
    return;
  }
  jeopardyFinishClue();
}

/* Frage zu, Feld abgehakt, Board wieder frei. Stand frueher als Rumpf in
   jeopardyScore(); seit getippte Fragen mehrere Wertungen zulassen, ist es ein
   eigener Schritt, den auch der Abschluss-Knopf und "Niemand" nutzen. */
function jeopardyFinishClue() {
  if (!jeopardyState.currentClue) return;
  const { col, row } = jeopardyState.currentClue;
  jeopardyState.used[col][row] = true;
  jeopardyState.currentClue = null;
  jeopardyState.answerShown = false;
  jeopardyState.currentIsDaily = false;
  jeopardyState.ddTeam = null;
  jeopardyState.ddPending = false;
  jeopardyState.questionRevealed = false;
  jeopardyState.scoredTeams = [];
  jeopardyState.strahl = null;
  jeopardyStrahlClose();
  jeopardyStopSound(true);
  jeopardyBuzzClose();
  if (jeopardyEstimate.open) jeopardyEstimateClose();
  closeJeopardyClue();
  renderJeopardyScores();
  renderJeopardyBoard();
  updateGamemaster();
  /* Kein automatischer Boardwechsel mehr: er leerte den Undo-Verlauf, eine
     Fehlwertung bei der letzten Frage war nicht mehr zu korrigieren. Ist das
     Board voll, steht im GM-Fenster "Weiter zu Board 2" bzw. "Zum Ergebnis"
     (jeopardyAdvanceBoard). */
}

/* Der Abschluss-Knopf bei getippten Fragen. Eigener Name statt
   jeopardyFinishClue direkt am Knopf: hier gehoert ein Undo-Punkt hin, damit
   ein zu frueher Klick zurueckzunehmen ist. */
function jeopardyCloseTyped() {
  if (!jeopardyState.currentClue) return;
  jeopardySnapshot();
  jeopardyFinishClue();
}

// Deduct HALF the question value on a wrong answer
function jeopardyDeduct(teamIdx) {
  if (!jeopardyState.currentClue) return;
  if (!jeopardyTeamMayAnswer(teamIdx)) return;
  jeopardySnapshot();
  jeopardyState.scores[teamIdx] -= jeopardyDeductValue();
  SFX.wrong();
  renderJeopardyScores();
  updateGamemaster();
}

// Das Team des ersten Buzzers (aus der Lobby-Zuteilung), oder null wenn unbekannt.
function jeopardyBuzzTeam() {
  const r = jeopardyBuzzer.results[0];
  if (!r || r.team === undefined || r.team === null) return null;
  if (r.team < 0 || r.team >= jeopardyState.teamNames.length) return null;
  return r.team;
}

// Falsche Antwort des Buzzer-Teams: Hälfte abziehen und den Buzzer für die
// übrigen Teams wieder freigeben (der zuletzt Erste bleibt gesperrt).
function jeopardyWrongReopen(teamIdx) {
  jeopardyDeduct(teamIdx);
  jeopardyBuzzReopen();
}

function jeopardySkip() {
  if (!jeopardyState.currentClue) return;
  jeopardySnapshot();
  jeopardyFinishClue();
}

function closeJeopardyClue() {
  const ov = document.getElementById('jeopardy-clue-ov');
  if (ov) ov.remove();
  // Läuft gerade eine Schätzfrage, holt das die Handys zurück in den Buzzer-Screen
  if (jeopardyEstimate.open) jeopardyEstimateClose();
}

function showJeopardyBoardTransition() {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  addBlackBackdrop();
  showClickOverlay('welcome-overlay overlay-enter', `
    <div class="danger-title-sign">${dangerSvg()}</div>
    <div class="welcome-line1">Weiter geht's mit</div>
    <div class="welcome-line2" style="color:#FFD23F;">Board ${jeopardyState.currentBoard + 2}</div>
  `, 1500, () => {
    jeopardyState.currentBoard++;
    jeopardyState.used = jBoard().map(() => new Array(JEOPARDY_VALUES.length).fill(false));
    jeopardyState.currentClue = null;
    jeopardyState.answerShown = false;
    jeopardyHistory = [];
    showScreen('jeopardy-screen');
    renderJeopardyScores();
    renderJeopardyBoard();
    updateGamemaster();
    fadeOutBackdrop(document.querySelector('.black-backdrop'));
  });
}

function showJeopardyResults() {
  jeopardyBuzzDisconnect();
  const bz = document.getElementById('jeopardy-buzzer');
  if (bz) bz.remove();
  setClass('gm-bar', 'visible', false);
  const maxScore = Math.max(...jeopardyState.scores);
  const winners = jeopardyState.teamNames.filter((_, i) => jeopardyState.scores[i] === maxScore);
  setHtml('final-scores', jeopardyState.teamNames.map((name, i) =>
    `${escapeHtml(name)}: <strong>${jeopardyState.scores[i]}</strong> Punkte`).join('<br>'));
  setText('winner-text', winners.length > 1 ? 'Unentschieden!' : `${winners[0]} gewinnt!`);
  jeopardyState.active = false;
  closeJeopardyClue();
  const recordedToTournament = tournamentAutoRecordIfActive(jeopardyState.teamNames, jeopardyState.scores);
  showEl('tour-goto-btn', recordedToTournament);
  if (!recordedToTournament) offerTournamentResult('Jeopardy', jeopardyState.teamNames, jeopardyState.scores);
  recordAccountGameResult(jeopardyState.teamNames, jeopardyState.scores);
  showScreen('result-screen');
  updateGamemaster();
  if (winners.length === 1) confetti();
}

// ── JEOPARDY EDIT ──
/** Ein Feld aus einem beliebigen Board - der Editor arbeitet auch am gerade
 *  nicht bespielten.
 *  @returns {JeopardyClue} */
function jeopardyClue(b,col,row){ return jeopardyData.boards[b].categories[col].clues[row]; }
function jeopardyEditMedia(b,col,row,slot,input){
  const c = jeopardyClue(b,col,row);
  c.media = c.media || [];
  setMediaSlot(c.media, slot, input, renderJeopardyEditor);
}
function jeopardyEditImg(b,col,row,field,input){
  const f = input.files[0]; if(!f) return;
  /* Videos werden nicht verkleinert (Bilder auch nicht, die sind aber selten
     so gross). Der Spielstand geht komplett in den localStorage, der bei rund
     5 MB endet - mit einem grossen Clip schlaegt resumeSave fehl und wirft
     MITTEN IN DER SHOW den Hinweis "Spielstand zu gross" (js/resume.js).
     Lieber hier abweisen, wo die Meldung noch nuetzt. */
  if (f.type.startsWith('video') && f.size > 2000000) {
    alert(`Das Video ist ${(f.size / 1048576).toFixed(1)} MB gross - mehr als 2 MB passen nicht in den Spielstand.\n\nKuerzer schneiden oder kleiner exportieren (z. B. 720p, WebM).`);
    input.value = '';
    return;
  }
  const r = new FileReader();
  r.onload = () => {
    const c = jeopardyClue(b,col,row);
    c[field] = r.result; c[field + 'Name'] = f.name; // Dateiname zum Identifizieren merken
    renderJeopardyEditor();
  };
  r.readAsDataURL(f);
}
/** Bild als Kategorie-Kopf setzen. Der Name bleibt erhalten und dient dem
 *  Host weiter als Beschriftung.
 *  @param {number} b  @param {number} col  @param {HTMLInputElement} input */
function jeopardyEditCatImg(b, col, input){
  const f = input.files && input.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    const cat = jeopardyData.boards[b].categories[col];
    cat.img = String(r.result); cat.imgName = f.name;
    renderJeopardyEditor();
  };
  r.readAsDataURL(f);
}
/** @param {number} b  @param {number} col */
function jeopardyClearCatImg(b, col){
  const cat = jeopardyData.boards[b].categories[col];
  delete cat.img; delete cat.imgName;
  renderJeopardyEditor();
}
function jeopardyClearImg(b,col,row,field){
  const c = jeopardyClue(b,col,row);
  delete c[field]; delete c[field + 'Name'];
  renderJeopardyEditor();
}
// Kleines Thumbnail eines gesetzten Jeopardy-Bilds mit Hover-Vorschau + Löschen.
function jimgThumb(clue, field, b, col, row, label) {
  if (!clue[field]) return '';
  const name = clue[field + 'Name'] || label;
  // Beim Video zeigt das Vorschaubild den ersten Frame; stumm, damit beim
  // Bearbeiten nicht acht Clips gleichzeitig loslegen.
  const vorschau = jeopardyIstVideo(clue[field])
    ? `<video class="jimg-thumb" src="${safeSrc(clue[field])}" data-preview-name="${escAttr(name)}" muted playsinline preload="metadata"></video>`
    : `<img class="jimg-thumb" src="${safeSrc(clue[field])}" data-preview-name="${escAttr(name)}" alt="">`;
  return `<span class="je-thumb">
    ${vorschau}
    <button type="button" class="je-x" onclick="jeopardyClearImg(${b},${col},${row},'${field}')" title="${escAttr(name)} entfernen">✕</button>
  </span>`;
}
/** Eigener Punktwert einer Frage. Leer, 0 oder Unsinn loescht ihn wieder -
 *  dann gilt der Wert der Zeile.
 *  @param {number} b @param {number} col @param {number} row
 *  @param {HTMLInputElement} input */
function jeopardyEditPts(b,col,row,input){
  const c = jeopardyClue(b,col,row);
  const n = Math.round(Number(input.value));
  if (input.value.trim() === '' || !isFinite(n) || n <= 0) delete c.pts;
  else c.pts = n;
  renderJeopardyEditor();
}
function jeopardyEditStaged(b,col,row,cb){
  const c = jeopardyClue(b,col,row); c.staged = cb.checked;
  if(c.staged){ if(!c.stageCols) c.stageCols = 3; if(!c.stageRows) c.stageRows = 3; }
  renderJeopardyEditor();
}
function jeopardyEditGrid(b,col,row,val){
  const [cols,rows] = val.split('x').map(Number);
  const c = jeopardyClue(b,col,row); c.stageCols = cols; c.stageRows = rows;
}
function jeopardyEditSteps(b,col,row,cb){
  const c = jeopardyClue(b,col,row); c.steps = cb.checked;
  if(c.steps){ if(!c.stepTexts) c.stepTexts = []; if(!c.stepImgs) c.stepImgs = []; if(!c.stepCount) c.stepCount = 3; }
  renderJeopardyEditor();
}
function jeopardyEditStepCount(b,col,row,val){
  const c = jeopardyClue(b,col,row); c.stepCount = Math.max(2, Math.min(5, Number(val)||3));
  renderJeopardyEditor();
}
/** Text eines Schritts speichern. Bewusst ohne erneutes Rendern: sonst
 *  verliert das Feld beim Tippen den Fokus.
 *  @param {number} b @param {number} col @param {number} row
 *  @param {number} idx @param {string} val */
function jeopardyEditStepText(b,col,row,idx,val){
  const c = jeopardyClue(b,col,row);
  c.stepTexts = c.stepTexts || [];
  c.stepTexts[idx] = val;
}
/** @param {number} b @param {number} col @param {number} row
 *  @param {number} idx @param {HTMLInputElement} input */
function jeopardyEditStepImg(b,col,row,idx,input){
  const f = input.files && input.files[0]; if(!f) return;
  const r = new FileReader();
  r.onload = () => {
    const c = jeopardyClue(b,col,row);
    c.stepImgs = c.stepImgs || []; c.stepImgs[idx] = String(r.result);
    c.stepNames = c.stepNames || []; c.stepNames[idx] = f.name;
    renderJeopardyEditor();
  };
  r.readAsDataURL(f);
}
/** @param {number} b @param {number} col @param {number} row @param {number} idx */
function jeopardyClearStepImg(b,col,row,idx){
  const c = jeopardyClue(b,col,row);
  if(c.stepImgs) c.stepImgs[idx] = null;
  if(c.stepNames) c.stepNames[idx] = null;
  renderJeopardyEditor();
}
function jeopardyEditSeries(b,col,row,cb){
  const c = jeopardyClue(b,col,row); c.series = cb.checked;
  if(c.series){ if(!c.seriesImgs) c.seriesImgs = []; if(!c.seriesCount) c.seriesCount = 5; }
  renderJeopardyEditor();
}
function jeopardyEditSeriesCount(b,col,row,val){
  const c = jeopardyClue(b,col,row); c.seriesCount = Math.max(2, Math.min(5, Number(val)||5));
  renderJeopardyEditor();
}
function jeopardyEditSeriesImg(b,col,row,idx,input){
  const f = input.files[0]; if(!f) return;
  const r = new FileReader();
  r.onload = () => {
    const c = jeopardyClue(b,col,row);
    c.seriesImgs = c.seriesImgs || []; c.seriesImgs[idx] = String(r.result);
    c.seriesNames = c.seriesNames || []; c.seriesNames[idx] = f.name; // Dateiname zum Identifizieren
    renderJeopardyEditor();
  };
  r.readAsDataURL(f);
}
/* Zahlenstrahl: Dinge, die die Teams der Reihe nach einordnen. Der Wert ist
   Pflicht - er sortiert die Reihe und steht beim Einordnen auf der Leinwand.
   Zeilen ohne Text oder ohne Wert fallen beim Spielen still raus
   (jeopardyStrahlDinge), deshalb darf der Editor halb leere Zeilen zeigen. */
function jeopardyEditStrahl(b,col,row,cb){
  const c = jeopardyClue(b,col,row); c.strahl = cb.checked;
  if(c.strahl){ if(!c.strahlTexts) c.strahlTexts = []; if(!c.strahlValues) c.strahlValues = []; if(!c.strahlCount) c.strahlCount = 5; }
  renderJeopardyEditor();
}
function jeopardyEditStrahlCount(b,col,row,val){
  const c = jeopardyClue(b,col,row); c.strahlCount = Math.max(3, Math.min(8, Number(val)||5));
  renderJeopardyEditor();
}
function jeopardyEditStrahlUnit(b,col,row,val){
  const c = jeopardyClue(b,col,row); c.strahlUnit = String(val||'').trim();
}
/** Wie jeopardyEditStepText bewusst ohne erneutes Rendern - sonst verliert das
 *  Feld beim Tippen den Fokus.
 *  @param {number} b @param {number} col @param {number} row
 *  @param {number} idx @param {string} val */
function jeopardyEditStrahlText(b,col,row,idx,val){
  const c = jeopardyClue(b,col,row);
  c.strahlTexts = c.strahlTexts || [];
  c.strahlTexts[idx] = val;
}
/** @param {number} b @param {number} col @param {number} row
 *  @param {number} idx @param {string} val */
function jeopardyEditStrahlWert(b,col,row,idx,val){
  const c = jeopardyClue(b,col,row);
  c.strahlValues = c.strahlValues || [];
  /* Leer heisst "keine Zahl", nicht 0: ein Ding fuer 0 € waere ein gueltiger
     Wert und stuende ganz links in der Reihe.
     null statt NaN: NaN wird beim Export zu null, und Number(null) ist 0 -
     eine geleerte Zeile stuende sonst mit 0 ganz links in der Reihe.

     parseZahlDe statt replace(',','.')+Number: hier stand bis 2026-10-31 die
     halbe Fassung, die aus "1.945" die Zahl 1,945 machte und aus "2.500" die
     Zahl 2,5 (David: "WAS ZUR HOELLE HEISST DIE WERTE SIND IN
     DEZIMALZAHLEN"). Wer deutsch mit Tausenderpunkt tippt, bekam eine
     Kommazahl - und die Reihe sortierte danach. */
  c.strahlValues[idx] = parseZahlDe(val);
}
/* Bild fuer ein Ding. Es wird ZWEIMAL verkleinert:

   - 640 px fuer Leinwand und Panel. In der Reihe liegen bis zu acht Kacheln
     nebeneinander, eine davon ist auf 1920 px keine 400 px breit - mehr
     Pixel sieht niemand. Bei 1280 px (wie beim Preis ist heiss, wo ein Bild
     den halben Schirm fuellt) waeren acht Dinge gut ein Megabyte, und der
     ganze Spielstand geht in den localStorage, der bei rund 5 MB endet.
   - 128 px als Briefmarke fuer die Handys. Nur die geht durch Firebase,
     siehe STRAHL_BILD_BUDGET in js/jeopardy.js.

   Verworfen: nur ein Bild speichern und das Handy mit demselben beliefern.
   Acht Bilder a 50 KB sind bei JEDEM Zug ein Schreibvorgang von 400 KB -
   ueber eine Runde das Zehnfache dessen, was die Briefmarken kosten.
   @param {number} b @param {number} col @param {number} row
   @param {number} idx @param {HTMLInputElement} input */
async function jeopardyEditStrahlImg(b,col,row,idx,input){
  const f = input.files && input.files[0]; if(!f) return;
  const gross = await shrinkImageToDataUrl(f, 640, 0.82);
  if (!gross){
    alert(`"${f.name}" liess sich nicht als Bild lesen.`);
    input.value = '';
    return;
  }
  const klein = await shrinkImageToDataUrl(f, 128, 0.62);
  const c = jeopardyClue(b,col,row);
  c.strahlImgs = c.strahlImgs || []; c.strahlImgs[idx] = gross;
  // Rueckfall auf das grosse Bild: ohne Briefmarke zeigte das Handy nichts.
  c.strahlThumbs = c.strahlThumbs || []; c.strahlThumbs[idx] = klein || gross;
  c.strahlNames = c.strahlNames || []; c.strahlNames[idx] = f.name;
  renderJeopardyEditor();
}
/** @param {number} b @param {number} col @param {number} row @param {number} idx */
function jeopardyClearStrahlImg(b,col,row,idx){
  const c = jeopardyClue(b,col,row);
  if(c.strahlImgs) c.strahlImgs[idx] = null;
  if(c.strahlThumbs) c.strahlThumbs[idx] = null;
  if(c.strahlNames) c.strahlNames[idx] = null;
  renderJeopardyEditor();
}
function jeopardyClearSeriesImg(b,col,row,idx){
  const c = jeopardyClue(b,col,row);
  if(c.seriesImgs) c.seriesImgs[idx] = null;
  if(c.seriesNames) c.seriesNames[idx] = null;
  renderJeopardyEditor();
}

// Welches Feld im Board-Editor gerade zum Bearbeiten offen ist.
let jeopardyEditSel = { b: 0, col: 0, row: 0 };
function jeopardySelectClue(b, col, row){ jeopardyEditSel = { b, col, row }; renderJeopardyEditor(); }

// Kleine Status-Icons einer Frage fürs Board-Gitter.
function jeopardyCellBadges(clue){
  // Bild und Video getrennt zaehlen: eine Frage mit Bild zur Frage und Video
  // zur Loesung zeigte vorher nur 🎬, das Bild war im Raster nicht zu sehen.
  const istBild = (/** @type {string|undefined} */ s) => !!s && !jeopardyIstVideo(s);
  const hasVid = jeopardyIstVideo(clue.qImg) || jeopardyIstVideo(clue.aImg);
  const hasImg = istBild(clue.qImg) || istBild(clue.aImg) || clue.stageImg
    || (clue.seriesImgs || []).some(Boolean) || (clue.strahlImgs || []).some(Boolean);
  let b = '';
  if (hasVid)        b += '<span title="Video">🎬</span>';
  if (hasImg)        b += '<span title="Bild">🖼</span>';
  if (clue.sound)    b += '<span title="Sound">🔊</span>';
  if (clue.staged)   b += '<span title="Staffeln">🧩</span>';
  if (clue.series)   b += '<span title="Bilder-Reihe">🎴</span>';
  if (clue.steps)    b += '<span title="Schritte nacheinander">📜</span>';
  if (clue.strahl)   b += '<span title="Zahlenstrahl">📏</span>';
  if (clue.estimate) b += '<span title="Schätzfrage">📊</span>';
  if (clue.single)   b += '<span title="Einzelantwort">📝</span>';
  return b;
}

// Das komplette Bearbeiten-Formular EINER Frage (unter dem Board-Gitter).
/* Umbau 2026-12-01 (David: "unuebersichtlich und nicht cool"). Vorher stand
   alles als Inline-Style mit den Farben des Studio-Blau im Code: Kasten
   #0F1436, Schrift weiss, Punkte #FFD23F. In den hellen Richtungen stand
   damit ein dunkelblauer Kasten auf Creme und die Werte im Raster waren
   hellgelb auf Weiss. Jetzt Klassen (styles.css, "Jeopardy-Editor") auf den
   Variablen der Richtung.

   Die sechs Fragensorten lagen als Haken zwischen Upload-Knoepfen und den
   Einstellungen der gerade gewaehlten Sorte - alles in einer Umbruchzeile, die
   je nach Auswahl anders brach. Jetzt: Medien in einer Zeile, Sorten in einem
   festen Raster aus drei Spalten (BAUPLAN 4.3), und was eine gewaehlte Sorte
   braucht, steht in einem eigenen Block darunter. */
function jeopardyClueEditorHtml(b, col, row){
  const clue = jeopardyClue(b, col, row);
  const esc = s => escAttr(s);
  const cat = jeopardyData.boards[b].categories[col];
  const catName = cat.name || ('Kategorie ' + (col + 1));
  const gridOpts = [[2,2],[3,2],[4,2],[3,3],[5,1]];
  const sorte = (an, icon, name, title, onchange) =>
    `<label class="je-type${an ? ' on' : ''}" title="${title}"><input type="checkbox" ${an ? 'checked' : ''} onchange="${onchange}"><span>${icon} ${name}</span></label>`;
  const x = (onclick, title) => `<button type="button" class="je-x" onclick="${onclick}" title="${title}">✕</button>`;
  const opts = (titel, inhalt) => `<div class="je-opts"><span class="je-opts-title">${titel}</span>${inhalt}</div>`;
  return `<div class="je-clue">
    <div class="je-clue-head">
      <span class="je-clue-title">${escAttr(catName)} · ${jeopardyValueOf(clue, row)}</span>
      <label class="je-pts${clue.pts ? ' on' : ''}" title="Punkte nur für diese Frage. Leer lassen = Wert der Zeile (${JEOPARDY_VALUES[row]}).">
        Eigene Punkte
        <input type="number" min="1" step="10" placeholder="${JEOPARDY_VALUES[row]}" value="${clue.pts != null && clue.pts !== 0 ? escAttr(String(clue.pts)) : ''}"
               onchange="jeopardyEditPts(${b},${col},${row},this)">
      </label>
    </div>
    <input type="text" placeholder="Frage / Clue" value="${esc(clue.q)}" onchange="jeopardyData.boards[${b}].categories[${col}].clues[${row}].q=this.value;renderJeopardyEditor()">
    <input type="text" placeholder="Lösung" value="${esc(clue.a)}" onchange="jeopardyData.boards[${b}].categories[${col}].clues[${row}].a=this.value;renderJeopardyEditor()">

    <div class="je-label">Bild, Video, Ton</div>
    <div class="je-row">
      <label class="je-chip">🖼 Frage<input type="file" accept="image/*,video/mp4,video/webm" style="display:none;" onchange="jeopardyEditImg(${b},${col},${row},'qImg',this)"></label>
      ${jimgThumb(clue,'qImg',b,col,row,'Frage-Bild')}
      <label class="je-chip">🖼 Lösung<input type="file" accept="image/*,video/mp4,video/webm" style="display:none;" onchange="jeopardyEditImg(${b},${col},${row},'aImg',this)"></label>
      ${jimgThumb(clue,'aImg',b,col,row,'Lösungs-Bild')}
      <label class="je-chip">🔊 Ton<input type="file" accept="audio/*" style="display:none;" onchange="jeopardyEditImg(${b},${col},${row},'sound',this)"></label>
      ${clue.sound ? `<span class="je-sound">🔊 ${escAttr(clue.soundName||'Sound')}${x(`jeopardyClearImg(${b},${col},${row},'sound')`, 'Ton entfernen')}</span>` : ''}
    </div>

    <div class="je-label">Fragensorte <span class="je-label-hint">ohne Haken: normale Buzzer-Frage</span></div>
    <div class="je-types">
      ${sorte(clue.staged, '🧩', 'Staffelbild', 'Ein Bild, das Feld für Feld aufgedeckt wird', `jeopardyEditStaged(${b},${col},${row},this)`)}
      ${sorte(clue.series, '🎴', 'Bilder-Reihe', 'Mehrere Bilder, die von links nach rechts aufgehen', `jeopardyEditSeries(${b},${col},${row},this)`)}
      ${sorte(clue.steps, '📜', 'Nacheinander', 'Die Frage in Schritten zeigen, die du einzeln einblendest - je Schritt Zeile, Bild oder beides', `jeopardyEditSteps(${b},${col},${row},this)`)}
      ${sorte(clue.estimate, '📊', 'Schätzfrage', 'Kein Buzzer: alle Handys tippen eine ZAHL ein. Der Host sieht sie der Größe nach sortiert.', `jeopardyEditTyped(${b},${col},${row},'estimate',this)`)}
      ${sorte(clue.strahl, '📏', 'Zahlenstrahl', 'Kein Buzzer: die Teams ordnen die Dinge abwechselnd in eine Reihe ein (klein → groß). Wer am Zug ist, legt auf dem Handy.', `jeopardyEditStrahl(${b},${col},${row},this)`)}
      ${sorte(clue.single, '📝', 'Einzelantwort', 'Kein Buzzer: auf jedem Handy geht ein Textfeld mit normaler Tastatur auf. Jeder tippt seine eine Antwort, der Host sieht sie in Eingangsreihenfolge.', `jeopardyEditTyped(${b},${col},${row},'single',this)`)}
    </div>

    ${clue.staged ? opts('🧩 Staffelbild', `
      <label class="je-chip">Bild wählen<input type="file" accept="image/*" style="display:none;" onchange="jeopardyEditImg(${b},${col},${row},'stageImg',this)"></label>
      ${clue.stageImg ? jimgThumb(clue,'stageImg',b,col,row,'Staffel-Bild') : '<span class="je-missing">noch kein Bild</span>'}
      <select class="je-select" onchange="jeopardyEditGrid(${b},${col},${row},this.value)" title="Aufteilung">
        ${gridOpts.map(([c2,r2])=>`<option value="${c2}x${r2}" ${(clue.stageCols||3)===c2&&(clue.stageRows||3)===r2?'selected':''}>${c2}×${r2} = ${c2*r2} Felder</option>`).join('')}
      </select>`) : ''}

    ${clue.series ? opts('🎴 Bilder-Reihe', `
      <select class="je-select" onchange="jeopardyEditSeriesCount(${b},${col},${row},this.value)" title="Anzahl Bilder">
        ${[2,3,4,5].map(n=>`<option value="${n}" ${jeopardySeriesCount(clue)===n?'selected':''}>${n} Bilder</option>`).join('')}
      </select>
      ${Array.from({length: jeopardySeriesCount(clue)}, (_,idx)=>{
        const has = clue.seriesImgs && clue.seriesImgs[idx];
        if (!has) return `<label class="je-chip" title="Bild ${idx+1}">＋ ${idx+1}<input type="file" accept="image/*" style="display:none;" onchange="jeopardyEditSeriesImg(${b},${col},${row},${idx},this)"></label>`;
        const nm = (clue.seriesNames && clue.seriesNames[idx]) || ('Bild ' + (idx+1));
        return `<span class="je-thumb"><span class="je-nr">${idx+1}</span><img class="jimg-thumb" src="${safeSrc(clue.seriesImgs[idx])}" data-preview-name="${escAttr(nm)}" alt="">${x(`jeopardyClearSeriesImg(${b},${col},${row},${idx})`, escAttr(nm) + ' entfernen')}</span>`;
      }).join('')}`) : ''}

    ${clue.steps ? opts('📜 Nacheinander', `
      <select class="je-select" onchange="jeopardyEditStepCount(${b},${col},${row},this.value)" title="Anzahl Schritte">
        ${[2,3,4,5].map(n=>`<option value="${n}" ${jeopardyStepCount(clue)===n?'selected':''}>${n} Schritte</option>`).join('')}
      </select>
      <span class="je-hint">Du blendest die Schritte einzeln ein. Je Schritt Zeile, Bild oder beides; leere Schritte werden übersprungen.</span>
      ${Array.from({length: jeopardyStepCount(clue)}, (_,idx)=>{
        const img = (clue.stepImgs||[])[idx];
        const nm = (clue.stepNames||[])[idx] || ('Bild ' + (idx+1));
        return `
        <div class="je-line">
          <span class="je-nr">${idx+1}</span>
          <input type="text" placeholder="Zeile ${idx+1} (oder leer lassen)" value="${esc((clue.stepTexts||[])[idx]||'')}" oninput="jeopardyEditStepText(${b},${col},${row},${idx},this.value)">
          ${img
            ? `<img class="jimg-thumb" src="${safeSrc(img)}" data-preview-name="${esc(nm)}" alt="">${x(`jeopardyClearStepImg(${b},${col},${row},${idx})`, esc(nm) + ' entfernen')}`
            : `<label class="je-chip" title="Bild für Schritt ${idx+1}">🖼<input type="file" accept="image/*" style="display:none;" onchange="jeopardyEditStepImg(${b},${col},${row},${idx},this)"></label>`}
        </div>`;
      }).join('')}`) : ''}

    ${clue.strahl ? opts('📏 Zahlenstrahl', `
      <select class="je-select" onchange="jeopardyEditStrahlCount(${b},${col},${row},this.value)" title="Anzahl Dinge">
        ${[3,4,5,6,7,8].map(n=>`<option value="${n}" ${jeopardyStrahlCount(clue)===n?'selected':''}>${n} Dinge</option>`).join('')}
      </select>
      <input class="je-unit" type="text" placeholder="Einheit (€, Jahre)" value="${esc(clue.strahlUnit||'')}" onchange="jeopardyEditStrahlUnit(${b},${col},${row},this.value)">
      <span class="je-hint">Je Zeile Wert und entweder Name, Bild oder beides. Die Frage oben sagt, wonach sortiert wird („Was kostet mehr?"). Zeilen ohne Wert werden übersprungen; unter drei vollständigen Zeilen läuft die Runde nicht. Ein Bild ohne Namen heißt auf dem Handy „Bild 1", „Bild 2" …</span>
      ${Array.from({length: jeopardyStrahlCount(clue)}, (_,idx)=>{
        // unknown, siehe jeopardyStrahlDinge: hier kann auch null oder ""
        // stehen, obwohl der Typ number sagt.
        const wert = /** @type {unknown} */ ((clue.strahlValues||[])[idx]);
        const bild = (clue.strahlImgs||[])[idx];
        const bnm = (clue.strahlNames||[])[idx] || ('Bild ' + (idx+1));
        return `
        <div class="je-line">
          <span class="je-nr">${idx+1}</span>
          <input type="text" placeholder="Ding ${idx+1} (oder nur Bild)" value="${esc((clue.strahlTexts||[])[idx]||'')}" oninput="jeopardyEditStrahlText(${b},${col},${row},${idx},this.value)">
          ${bild
            ? `<img class="jimg-thumb" src="${safeSrc(bild)}" data-preview-name="${esc(bnm)}" alt="">${x(`jeopardyClearStrahlImg(${b},${col},${row},${idx})`, esc(bnm) + ' entfernen')}`
            : `<label class="je-chip" title="Bild für Ding ${idx+1} - zum Zuordnen auf Leinwand und Handy">🖼<input type="file" accept="image/*" style="display:none;" onchange="jeopardyEditStrahlImg(${b},${col},${row},${idx},this)"></label>`}
          <input class="je-wert" type="text" inputmode="decimal" placeholder="Wert" value="${wert===null||wert===undefined||wert===''?'':esc(String(wert))}" oninput="jeopardyEditStrahlWert(${b},${col},${row},${idx},this.value)">
        </div>`;
      }).join('')}`) : ''}

    <div class="je-label">Einblendungen (0-3 Bilder/Videos)</div>
    ${mediaSlotsHtml(clue.media || (clue.media = []), (slot, inputExpr) => `jeopardyEditMedia(${b},${col},${row},${slot},${inputExpr})`)}
    <input class="je-note" type="text" placeholder="📝 Notiz für den Host" value="${esc(clue.note)}" onchange="jeopardyData.boards[${b}].categories[${col}].clues[${row}].note=this.value">
  </div>`;
}

function renderJeopardyEditor() {
  const grid = document.getElementById('jeopardy-editor-grid');
  const esc = s => escAttr(s);
  const sel = jeopardyEditSel;
  const cols = JEOPARDY_CATS;
  const spalten = `style="grid-template-columns:repeat(${cols},minmax(0,1fr));"`;
  let html = '';
  jeopardyData.boards.forEach((board, b) => {
    html += `<div class="page-title je-board-title"><em>Board ${b+1}</em></div>`;
    // Kopfzeile: Kategorienamen, Bild statt Name, Daily-Double-Schalter -
    // die beiden Schalter in EINER Zeile unter dem Namen statt gestapelt.
    html += `<div class="je-cats" ${spalten}>`;
    board.categories.forEach((cat, col) => {
      html += `<div class="je-cat">
        <input class="je-cat-name" type="text" value="${esc(cat.name)}" placeholder="Kategorie ${col+1}" onchange="jeopardyData.boards[${b}].categories[${col}].name=this.value;renderJeopardyEditor()">
        <div class="je-cat-tools">
          ${cat.img
            ? `<span class="je-thumb"><img class="jimg-thumb" src="${safeSrc(cat.img)}" data-preview-name="${esc(cat.imgName || 'Kategorie-Bild')}" alt=""><button type="button" class="je-x" onclick="jeopardyClearCatImg(${b},${col})" title="Bild entfernen, wieder Name anzeigen">✕</button></span>`
            : `<label class="je-mini" title="Bild statt Name im Kategorie-Kopf zeigen - der Name bleibt für dich als Beschriftung">🖼 Bild<input type="file" accept="image/*" style="display:none;" onchange="jeopardyEditCatImg(${b},${col},this)"></label>`}
          <label class="je-mini${cat.noDD ? ' off' : ''}" title="Daily Double in dieser Kategorie erlauben">
            <input type="checkbox" ${cat.noDD?'':'checked'} onchange="jeopardyData.boards[${b}].categories[${col}].noDD=!this.checked;renderJeopardyEditor()"> ★ DD
          </label>
        </div>
      </div>`;
    });
    html += `</div>`;
    // Spielbrett: eine Zeile pro Wert, ein Feld pro Kategorie. Knopf statt
    // div: mit der Tastatur anspringbar.
    html += `<div class="je-board" ${spalten}>`;
    for (let row = 0; row < JEOPARDY_VALUES.length; row++){
      for (let col = 0; col < cols; col++){
        const clue = board.categories[col].clues[row];
        const filled = !!(clue.q || clue.a);
        const isSel = sel.b === b && sel.col === col && sel.row === row;
        html += `<button type="button" class="je-cell${filled ? ' filled' : ''}${isSel ? ' sel' : ''}" onclick="jeopardySelectClue(${b},${col},${row})" aria-pressed="${isSel}">
          <span class="je-val${clue.pts ? ' own' : ''}" ${clue.pts?`title="Eigener Punktwert statt ${JEOPARDY_VALUES[row]}"`:''}>${jeopardyValueOf(clue, row)}</span>
          <span class="je-badges">${jeopardyCellBadges(clue)}</span>
          <span class="je-state" title="${filled ? 'Frage eingetragen' : 'noch leer'}">${filled?'✓':'○'}</span>
        </button>`;
      }
    }
    html += `</div>`;
    // Bearbeiten-Panel unter dem Board, dem die Auswahl gehört
    if (sel.b === b) html += jeopardyClueEditorHtml(b, sel.col, sel.row);
  });
  grid.innerHTML = html;
}

/* Schätzfrage und Einzelantwort sind zwei Sorten derselben Sache und teilen
   sich einen Kanal - beide gleichzeitig gesetzt hiesse: welche Tastatur denn
   nun? Deshalb nimmt der eine Haken dem anderen das Kreuz weg, statt das dem
   Host zu ueberlassen. `estimateText` faellt dabei mit raus: das ist die alte
   Schreibweise, und sie wuerde bei einer reinen Schaetzfrage weiter den
   Buchstaben-Modus erzwingen.
   @param {number} b @param {number} col @param {number} row
   @param {'estimate'|'single'} feld @param {HTMLInputElement} input */
function jeopardyEditTyped(b, col, row, feld, input){
  const clue = jeopardyClue(b, col, row);
  const an = !!input.checked;
  clue.estimate = (feld === 'estimate') && an;
  clue.single   = (feld === 'single')   && an;
  delete clue.estimateText;
  renderJeopardyEditor();
}

function exportJeopardy() { downloadJSON(jeopardyData, 'jeopardy-boards.json'); }

/* Boards aus der Zeit vor der Einzelantwort: dort war sie ein Unterhaken der
   Schaetzfrage (`estimate` + `estimateText`). Beim Laden wird daraus die eigene
   Sorte - sonst laege eine alte Datei weiter in der Zahlen-Sortierung, obwohl
   nur Woerter drinstehen.
   @param {{categories?: JeopardyCategory[]}} board */
function jeopardyMigrateBoard(board){
  (board && board.categories || []).forEach(cat => {
    (cat.clues || []).forEach(clue => {
      if (clue.estimateText){
        clue.single = true;
        clue.estimate = false;
        delete clue.estimateText;
      }
    });
  });
}

function importJeopardy(e) {
  readJsonFile(e, d => {
    let boards = null;
    if (Array.isArray(d.boards)) boards = d.boards;
    else if (Array.isArray(d.categories)) boards = [d, makeEmptyBoard(2)]; // legacy single-board file
    else if (Array.isArray(d)) boards = d; // bare array of boards
    if (!boards) throw new Error('Ungültiges Format');
    // Normalise to exactly 2 boards
    while (boards.length < JEOPARDY_BOARDS) boards.push(makeEmptyBoard(boards.length + 1));
    boards = boards.slice(0, JEOPARDY_BOARDS);
    boards.forEach(jeopardyMigrateBoard);
    jeopardyData = { boards };
    renderJeopardyEditor();
  });
}

