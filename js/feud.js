// @ts-check
/* Family Feud samt Intros, Tutorials, Finale und den Gamemaster-Panels.

   Herausgeloest aus index.html (Zeilen 3554-5183). Die Dateien sind klassische
   Skripte, kein type="module": die App haengt an rund 330 Inline-Handlern im
   Markup, und die finden ihre Funktionen nur im globalen Scope. Die Ladereihen-
   folge in index.html entspricht exakt der frueheren Reihenfolge in der Datei. */
// ── GAME ──
function startGame() {
  if(!questions.length) return alert('Keine Fragen!');
  openBoardPopout();
  startGameActual();
}
function startGameActual() {
  jeopardyState.active = false;
  wwmState.active = false;
  wwdsState.active = false;
  state.teamCount = fieldChecked('enable-team3') ? 3 : 2;
  state.scores = new Array(state.teamCount).fill(0);
  state.teamStrikes = new Array(state.teamCount).fill(0);
  state.currentRound = 0; state.currentTeam = Math.floor(Math.random() * state.teamCount);
  feudRoundUndo = null;   // kein Ruecksprung ins vorige Spiel
  feudTieChoice = null;
  state.roundQuestions = shuffled(questions);
  finaleState.questions = shuffled(finaleQuestions);
  finaleState.active = false;
  finaleState.scores = [0, 0];
  finaleState.teamAnswers = [[], []];

  const names = [];
  for (let i = 0; i < state.teamCount; i++) {
    names.push(fieldVal(`team${i+1}-name`) || `Team ${i+1}`);
  }
  state.teamNames = names;

  buildScoreboard();
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));

  // Black backdrop stays behind all overlays so nothing flashes through
  const old = document.querySelector('.black-backdrop');
  if (old) old.remove();
  addBlackBackdrop();

  openGamemaster(); // schon jetzt öffnen, damit Intro/Tutorial vom GM-Fenster aus steuerbar sind
  activeBuzzerContext = 'feud';
  feudBuzzConnect();
  lockBuzzerJoins(feudBuzzer);
  showIntro();
}

function buildScoreboard() {
  const sb = document.getElementById('scoreboard');
  sb.innerHTML = state.teamNames.map((name, i) => `
    <div class="team-panel ${TEAM_COLORS[i]}" id="team${i}-display">
      <div class="t-name" id="team${i}-label">${escapeHtml(name)}</div>
      <div class="t-score" id="team${i}-score">0</div>
      <div class="team-strikes" id="team${i}-strikes">
        <span class="strike-pip">✕</span>
        <span class="strike-pip">✕</span>
        <span class="strike-pip">✕</span>
      </div>
    </div>
  `).join('');
}

// Flow: Star → Welcome → Tutorial → Black pause → Welcome2 → Game
function showIntro() {
  const overlay = document.createElement('div');
  overlay.className = 'intro-overlay';
  overlay.innerHTML = starSvg();
  document.body.appendChild(overlay);
  overlay.addEventListener('click', () => closeOverlay(overlay, afterStar));
}

function afterStar() { runIntroThen(showWelcomeIntro); }

// toggleIntroPicker steht in js/intro.js - die Auswahl gilt fuer alle Shows.

// Anpassbarer Show-Name im Intro: "___ Feud". Leer: "Family".
function getFeudName() {
  const v = storeGet('feudShowName');
  if (v !== null) return v.trim() || 'Family';
  return 'Family';
}
function saveFeudName() {
  const v = fieldVal('feud-show-name');
  storeSet('feudShowName', v);
}
function feudTitle() { return getFeudName() + ' Feud'; }

function showWelcomeIntro() {
  showClickOverlay('welcome-overlay overlay-enter', `
    <div class="welcome-star">${starSvg()}</div>
    <div class="welcome-line1">Willkommen zu</div>
    <div class="welcome-line2">${escapeHtml(feudTitle())}</div>
  `, 1800, showTutorialThenGame);
}

function showTutorialThenGame() {
  showTutorialFlow(() => { showBlackPause(); });
}

// Name des Geburtstagskinds im Intro (wie getFeudName: merkbar, überschreibbar)
function getBdayName() {
  const v = storeGet('bdayName');
  if (v !== null) return v.trim() || 'Geburtstagskind';
  return 'Geburtstagskind';
}
function saveBdayName() {
  storeSet('bdayName', fieldVal('bday-name'));
}

// Gemeinsame Tutorial-Engine: zeigt eine Reihe Slides (HTML-Strings), weiter
// per Klick, mit Fortschrittspunkten und Überspringen-Button. onDone (optional)
// läuft nach der letzten Slide bzw. beim Überspringen - im FF-Intro führt das
// direkt weiter ins Spiel, beim Tutorial-Button schließt es einfach.
// Solange ein Tutorial läuft, hängt hier seine Abbruchfunktion - der
// Überspringen-Knopf sitzt nur noch im Gamemaster, nicht mehr auf dem
// Bildschirm, den die Zuschauer sehen.
let activeTutorialSkip = null;

function runTutorial(slides, onDone) {
  let current = 0;
  const ov = document.createElement('div');
  ov.className = 'tut-overlay overlay-enter';
  ov.innerHTML = `
    ${slides.map((s, i) => `<div class="tut-slide ${i === 0 ? 'active' : ''}" data-idx="${i}">${s}</div>`).join('')}
    <div class="tut-progress">${slides.map((_, i) => `<div class="tut-dot ${i === 0 ? 'active' : ''}"></div>`).join('')}</div>
    <div class="tut-hint">Klicken zum Fortfahren</div>
  `;
  document.body.appendChild(ov);
  const finish = () => { activeTutorialSkip = null; closeOverlay(ov, onDone); };
  activeTutorialSkip = finish;
  ov.addEventListener('click', () => {
    const allSlides = ov.querySelectorAll('.tut-slide');
    const allDots = ov.querySelectorAll('.tut-dot');
    allSlides[current].classList.remove('active');
    allSlides[current].classList.add('exit');
    allDots[current].classList.remove('active');
    current++;
    if (current >= slides.length) { finish(); return; }
    allDots[current].classList.add('active');
    setTimeout(() => { allSlides[current].classList.add('active'); }, 100);
  });
}

const TUT_STAR = `<svg viewBox="0 0 100 100" width="100" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="tsg" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#FFE066"/><stop offset="50%" stop-color="#FFD23F"/><stop offset="100%" stop-color="#C6930A"/>
  </linearGradient></defs>
  <polygon points="50,5 61,38 96,38 68,58 79,91 50,72 21,91 32,58 4,38 39,38" fill="url(#tsg)"/>
</svg>`;

// Deckt alle Family-Feud-Regeln ab: Teams, Handy-Buzzer, Board, Strikes,
// Einblendungen, Finale, Sieg.
function feudTutorialSlides() {
  return [
    `<div class="tut-star-anim" style="margin-bottom:10px;">${TUT_STAR}</div>
     <div class="tut-big tut-gold">${escapeHtml(feudTitle())}</div>`,
    `<div class="tut-icon">⚔️</div>
     <div class="tut-big tut-white" style="font-size:3rem;">Teams treten<br>gegeneinander an</div>
     <div class="tut-sub">2 oder 3 Teams spielen um Punkte.<br>Pro Runde gibt es eine Frage mit versteckten Antworten.</div>`,
    `<div class="tut-icon">📱</div>
     <div class="tut-big tut-white" style="font-size:2.6rem;">Per Handy dabei</div>
     <div class="tut-buzz-demo"><div class="tut-buzz-btn red">BUZZ</div><div class="tut-buzz-btn blue">BUZZ</div></div>
     <div class="tut-sub">Die Spieler scannen den QR-Code und buzzern vom Handy.<br>Wer zuerst buzzert, darf für sein Team antworten.</div>`,
    `<div class="tut-big tut-gold" style="font-size:2.5rem; margin-bottom:10px;">Das Board</div>
     <div class="tut-board-demo">
       <div class="tut-tile-demo tut-tile-green"><div class="tut-tile-num">1</div><div class="tut-tile-text">Verschlafen</div><div class="tut-tile-pts">40</div></div>
       <div class="tut-tile-demo tut-tile-blue"><div class="tut-tile-num">2</div><div class="tut-tile-placeholder"></div></div>
       <div class="tut-tile-demo tut-tile-blue"><div class="tut-tile-num">3</div><div class="tut-tile-placeholder"></div></div>
       <div class="tut-tile-demo tut-tile-blue"><div class="tut-tile-num">4</div><div class="tut-tile-placeholder"></div></div>
     </div>
     <div class="tut-sub">Richtige Antwort? Feld wird aufgedeckt.<br>Je beliebter die Antwort, desto mehr Punkte.</div>`,
    `<div class="tut-big tut-red" style="font-size:3rem;">Strikes!</div>
     <div class="tut-strikes-demo"><div class="tut-x on">✕</div><div class="tut-x on">✕</div><div class="tut-x on">✕</div></div>
     <div class="tut-sub">Falsche Antwort? Strike!<br>Bei 3 Strikes ist das nächste Team dran —<br>rät es richtig, kassiert es die Punkte.</div>`,
    `<div class="tut-media-demo"><div class="tut-media-tile">🖼️</div><div class="tut-media-tile">🎬</div><div class="tut-media-tile">🖼️</div></div>
     <div class="tut-big tut-white" style="font-size:2.4rem; margin-top:14px;">Einblendungen</div>
     <div class="tut-sub">Zu manchen Fragen blendest du Bilder oder Videos ein –<br>die Zuschauer sehen sie auf dem großen Bildschirm.</div>`,
    `<div class="tut-icon tut-trophy-bounce">🔥</div>
     <div class="tut-big tut-gold" style="font-size:2.8rem;">Das große Finale</div>
     <div class="tut-sub">Zum Schluss spielen die besten Teams das Finale.<br>Bei 3 Teams scheidet das schwächste vorher aus.</div>`,
    `<div class="tut-icon tut-trophy-bounce">🏆</div>
     <div class="tut-big tut-gold" style="font-size:3rem;">Am Ende gewinnt...</div>
     <div class="tut-sub">...das Team mit den meisten Punkten!<br>Viel Spaß beim Spielen.</div>`
  ];
}

// Deckt alle Jeopardy-Regeln ab: Board/Kategorien, Buzzer & Sperre, Punkte/
// Abzug, Daily Double, zwei Runden, Sieg.
function jeopardyTutorialSlides() {
  return [
    `<div class="tut-danger">${dangerSvg()}</div>
     <div class="tut-big tut-gold">Jeopardy</div>`,
    `<div class="tut-big tut-gold" style="font-size:2.4rem; margin-bottom:12px;">Kategorien &amp; Punkte</div>
     <div class="tut-jboard">
       <div class="tut-jcat">Musik</div><div class="tut-jcat">Sport</div><div class="tut-jcat">Kino</div>
       <div class="tut-jcell">100</div><div class="tut-jcell">100</div><div class="tut-jcell pick">100</div>
       <div class="tut-jcell">300</div><div class="tut-jcell used">300</div><div class="tut-jcell">300</div>
       <div class="tut-jcell">500</div><div class="tut-jcell">500</div><div class="tut-jcell">500</div>
     </div>
     <div class="tut-sub">Wähle ein Feld aus einer Kategorie.<br>Je höher der Wert, desto schwerer die Frage.</div>`,
    `<div class="tut-icon">📱</div>
     <div class="tut-big tut-white" style="font-size:2.5rem;">Wer zuerst buzzert</div>
     <div class="tut-buzz-demo"><div class="tut-buzz-btn red">BUZZ</div><div class="tut-buzz-btn blue">BUZZ</div></div>
     <div class="tut-sub">Frage wird gezeigt, dann buzzern alle vom Handy.<br>Falsch geraten? 3 Sekunden gesperrt – die anderen dürfen.</div>`,
    `<div class="tut-big tut-white" style="font-size:2.4rem; margin-bottom:6px;">Richtig oder falsch</div>
     <div class="tut-scorerow"><div class="tut-scorechip good">✓ + Punkte</div><div class="tut-scorechip bad">✕ Abzug</div></div>
     <div class="tut-sub">Richtige Antwort gibt den Feldwert gutgeschrieben,<br>eine falsche zieht Punkte ab.</div>`,
    `<div class="tut-dd">★ Daily Double ★</div>
     <div class="tut-sub" style="margin-top:16px;">Ein Feld versteckt das Daily Double.<br>Du sagst es dramatisch an, bevor die Frage kommt.</div>`,
    `<div class="tut-icon">🎬</div>
     <div class="tut-big tut-white" style="font-size:2.4rem;">Zwei Runden</div>
     <div class="tut-sub">Nach dem ersten Board geht es mit einem<br>zweiten, schwereren Board weiter.</div>`,
    `<div class="tut-icon tut-trophy-bounce">🏆</div>
     <div class="tut-big tut-gold" style="font-size:3rem;">Am Ende gewinnt...</div>
     <div class="tut-sub">...das Team mit den meisten Punkten!<br>Viel Erfolg.</div>`
  ];
}

function wwdsTutorialSlides() {
  return [
    `<div class="tut-star-anim" style="margin-bottom:10px;">
       <svg viewBox="0 0 100 100" width="100" xmlns="http://www.w3.org/2000/svg">
         <defs><linearGradient id="wtsg" x1="0" y1="0" x2="0" y2="1">
           <stop offset="0%" stop-color="#FFE066"/><stop offset="50%" stop-color="#FFD23F"/><stop offset="100%" stop-color="#C6930A"/>
         </linearGradient></defs>
         <polygon points="50,5 61,38 96,38 68,58 79,91 50,72 21,91 32,58 4,38 39,38" fill="url(#wtsg)"/>
       </svg>
     </div>
     <div class="tut-big tut-gold" style="font-size:3.2rem;">Wer weiß<br>denn sowas?</div>`,
    `<div class="tut-big tut-gold" style="font-size:2.4rem;margin-bottom:12px;">${wwdsData.categories.length} Kategorien</div>
     <div class="tut-wwds-grid">
       ${wwdsData.categories.slice(0,8).map((c,i) => `<div class="tut-wwds-cat ${i===2?'pick':''} ${i===5?'used':''}">${escapeHtml(c.cat||'—')}</div>`).join('')}
     </div>
     <div class="tut-sub">Die Teams sind <b>abwechselnd</b> dran.<br>Wer am Zug ist, wählt eine Kategorie.</div>`,
    `<div class="tut-big tut-white" style="font-size:2.3rem;margin-bottom:4px;">Drei Antworten</div>
     <div class="tut-wwds-opts">
       <div class="tut-wwds-opt"><span>A</span>Eine davon</div>
       <div class="tut-wwds-opt right"><span>B</span>ist richtig</div>
       <div class="tut-wwds-opt"><span>C</span>Die anderen nicht</div>
     </div>
     <div class="tut-sub">Ihr habt <b>20 Sekunden</b> Beratungszeit.<br>Richtig geraten gibt <b>500 €</b>.</div>`,
    `<div class="tut-icon">👥</div>
     <div class="tut-big tut-white" style="font-size:2.4rem;">Publikumsjoker</div>
     <div class="tut-sub">Jedes Team darf <b>einmal</b> das Publikum fragen.<br>Vorsicht: das Publikum irrt sich auch mal.</div>`,
    `<div class="tut-big tut-gold" style="font-size:2.6rem;margin-bottom:6px;">Die Masterfrage</div>
     <div class="tut-scorerow">
       <div class="tut-scorechip good">✓ Einsatz dazu</div>
       <div class="tut-scorechip bad">✕ Einsatz weg</div>
     </div>
     <div class="tut-sub">Am Ende setzt jedes Team einen Teil seines Geldes.<br>Richtig verdoppelt, falsch kostet.</div>`,
    `<div class="tut-icon tut-trophy-bounce">🏆</div>
     <div class="tut-big tut-gold" style="font-size:3rem;">Am Ende gewinnt...</div>
     <div class="tut-sub">...das Team mit dem meisten Geld.<br>Bei Gleichstand entscheidet eine Schätzfrage.</div>`
  ];
}

function showTutorialFlow(onDone) { runTutorial(feudTutorialSlides(), onDone); }
function showJeopardyTutorial() { runTutorial(jeopardyTutorialSlides()); }
function showWwdsTutorial() { runTutorial(wwdsTutorialSlides()); }

function showBlackPause() {
  const ov = document.createElement('div');
  ov.className = 'intro-overlay overlay-enter';
  ov.style.cursor = 'pointer';
  document.body.appendChild(ov);
  ov.addEventListener('click', () => closeOverlay(ov, showWelcome));
}

function showWelcome() {
  showClickOverlay('welcome-overlay overlay-enter', `
    <div class="welcome-star">${starSvg()}</div>
    <div class="welcome-line1">Los geht's</div>
    <div class="welcome-line2">Runde 1</div>
  `, 1800, () => {
    showScreen('game-screen');
    loadRound();
    setTimeout(() => openGamemaster(), 120);
    fadeOutBackdrop(document.querySelector('.black-backdrop'));
  });
}


function revealQuestion() {
  const el = document.getElementById('question-display');
  if (!el.classList.contains('hidden-q')) return;
  el.classList.remove('hidden-q');
  state.questionRevealed = true;
  feudLogAdd('Frage aufgedeckt · Buzzer scharf');
  feudBuzzArm(); // Buzzer-Duell scharf: wer zuerst buzzert, darf antworten
}

function loadRound() {
  if (state.currentRound >= state.roundQuestions.length) return endGame();
  const q = state.roundQuestions[state.currentRound];
  state.roundPoints = 0;
  state.teamStrikes = new Array(state.teamCount).fill(0);
  state.revealed = new Array(q.answers.length).fill(false);
  state.questionRevealed = false;
  state.allOut = false;
  actionHistory = [];
  feudLog = [];
  resetMediaOverlay();

  setText('round-info', `Runde ${state.currentRound+1} / ${state.roundQuestions.length}`);

  const qEl = document.getElementById('question-display');
  qEl.classList.add('hidden-q');
  qEl.querySelector('.q-inner').textContent = q.question;

  feudBuzzPrepare(); // Buzzer live, aber noch nicht scharf - Frage ist ja noch verdeckt
  updateScores(); updateRoundPts(); updateStrikes(); renderBoard(); updateActiveTeam(); updateGamemaster();
}

function renderBoard() {
  const q = state.roundQuestions[state.currentRound];
  const board = document.getElementById('answer-board');
  const twoCol = q.answers.length > 4;
  board.className = 'answers' + (twoCol ? ' split' : '');
  board.style.gridTemplateRows = twoCol ? 'repeat(4, 1fr)' : '';
  board.innerHTML = q.answers.map((a,i) => {
    const revealed = state.revealed[i];
    const missed = state.allOut && !revealed;
    let cls = '';
    if (revealed) cls = 'open';
    else if (missed) cls = 'open missed';
    const clickable = !revealed && !state.allOut;
    return `
      <div class="tile ${cls}" ${clickable ? `onclick="revealAnswer(${i})"` : ''}>
        <div class="tile-inner">
          <div class="tile-num">${i+1}</div>
          <div class="tile-center"><span class="tile-answer">${escapeHtml(a.text)}</span></div>
          <div class="tile-pts">${Number(a.points) || 0}</div>
        </div>
      </div>`;
  }).join('');
}

function revealAnswer(i) {
  if (state.revealed[i] || state.allOut) return;
  saveSnapshot();
  const q = state.roundQuestions[state.currentRound];
  state.revealed[i] = true;
  state.roundPoints += Number(q.answers[i].points) || 0;
  feudLogAdd(`„${q.answers[i].text}“ aufgedeckt`, 'gruen', `+${Number(q.answers[i].points) || 0}`);
  SFX.point();
  updateRoundPts(); renderBoard(); showFlash(); updateGamemaster();
  if (state.revealed.every(Boolean)) {
    feudLogAdd(`Alle Antworten gefunden – ${feudTeamName(state.currentTeam)} bekommt ${state.roundPoints} Punkte`, 'gold');
    state.scores[state.currentTeam] += state.roundPoints;
    state.roundPoints = 0;
    updateScores(); updateRoundPts();
  }
}
function showFlash(){const f=document.createElement('div');f.className='reveal-flash';document.body.appendChild(f);f.addEventListener('animationend',()=>f.remove());}

function revealAll() {
  saveSnapshot();
  const q = state.roundQuestions[state.currentRound];
  /* Erst die erspielten Punkte gutschreiben, dann den Rest zeigen. Vorher
     wurden sie hier auf 0 gesetzt - und nextRound() vergibt nur, solange
     nicht alles aufgedeckt ist. Wer nach der Runde dem Publikum die
     restlichen Antworten zeigte, nahm dem Team am Zug damit seine Punkte.
     Bei "alle out" sind roundPoints schon 0 (switchTeam), dort gibt es nichts. */
  if (!state.revealed.every(Boolean) && state.roundPoints) {
    feudLogAdd(`${feudTeamName(state.currentTeam)} bekommt ${state.roundPoints} Punkte`, 'gold');
    state.scores[state.currentTeam] += state.roundPoints;
    updateScores();
  }
  q.answers.forEach((a,i) => { state.revealed[i] = true; });
  feudLogAdd('Alle Antworten aufgedeckt', 'grau');
  state.roundPoints = 0;
  updateRoundPts(); renderBoard(); updateGamemaster();
}

/* Der Teamwechsel nach einem Strike kommt 750 ms spaeter (das X steht so lange).
   Solange er aussteht, zaehlt kein zweiter Strike - ein Doppelklick gab demselben
   Team zwei -, und Undo, naechste Runde und Beenden nehmen ihn mit weg. */
/** @type {any} */
let feudStrikeTimer = null;
function feudStrikeAbbrechen() { if (feudStrikeTimer) { clearTimeout(feudStrikeTimer); feudStrikeTimer = null; } }

function addStrike() {
  if (feudStrikeTimer) return;
  if (state.allOut) return;
  const t = state.currentTeam;
  if (state.teamStrikes[t] >= 3) return;
  saveSnapshot();
  state.teamStrikes[t]++;
  feudLogAdd(`Strike für ${feudTeamName(t)} (${state.teamStrikes[t]} von 3)`, 'rot');
  SFX.wrong();
  updateStrikes();
  showStrikeOverlay();
  updateGamemaster();
  // Jeder Strike gibt sofort ans nächste noch nicht ausgeschiedene Team weiter
  // (switchTeam() überspringt bereits 3x gestrikte Teams von selbst).
  feudStrikeTimer = setTimeout(() => {
    feudStrikeTimer = null;
    if (!switchTeam()) updateStrikes();
    updateGamemaster();
  }, 750);
}
function showStrikeOverlay(){
  const o=document.createElement('div');o.className='strike-overlay';
  o.innerHTML='<span class="big-x">✕</span>';
  document.body.appendChild(o);setTimeout(()=>o.remove(),750);
}
function updateStrikes(){
  for (let i = 0; i < state.teamCount; i++) {
    const el = document.getElementById(`team${i}-strikes`);
    if (!el) continue;
    el.classList.toggle('active-strikes', state.currentTeam === i);
    el.querySelectorAll('.strike-pip').forEach((pip, j) => {
      const wasLit = pip.classList.contains('lit');
      const shouldLit = j < state.teamStrikes[i];
      pip.classList.toggle('lit', shouldLit);
    });
  }
}
function updateRoundPts(){ setText('round-pts', state.roundPoints); }

function switchTeam() {
  for (let attempt = 1; attempt <= state.teamCount; attempt++) {
    const next = (state.currentTeam + attempt) % state.teamCount;
    if (state.teamStrikes[next] < 3) {
      state.currentTeam = next;
      feudLogAdd(`${feudTeamName(next)} ist dran`);
      updateActiveTeam();
      return true;
    }
  }
  // All teams out — reveal board, don't auto-advance
  feudLogAdd('Alle Teams sind raus – keine Punkte', 'rot');
  state.allOut = true;
  state.roundPoints = 0;
  updateRoundPts();
  renderBoard();
  return false;
}
function updateActiveTeam() {
  for (let i = 0; i < state.teamCount; i++) {
    setClass(`team${i}-display`, 'active-team', state.currentTeam === i);
  }
}
function updateScores() {
  for (let i = 0; i < state.teamCount; i++) {
    const el = document.getElementById(`team${i}-score`);
    const next = String(state.scores[i]);
    // Nur bei echter Aenderung anfassen: updateScores() laeuft bei jedem
    // Rendern mit, der Impuls soll aber nur bei vergebenen Punkten kommen.
    if (el.textContent === next) continue;
    el.textContent = next;
    el.classList.remove('score-bump');
    void el.offsetWidth; // Reflow erzwingen, sonst startet die Animation nicht neu
    el.classList.add('score-bump');
  }
}

/* "Naechste Runde" rueckgaengig. Der Rundenwechsel leert actionHistory
   (loadRound), ein Fehlklick vergab bis 2026-10-10 die Punkte und war nicht
   mehr zu holen. Gemerkt wird der ganze Stand VOR dem Wechsel samt Verlauf;
   undoLast() greift darauf zu, sobald die neue Runde nichts mehr zum
   Zuruecknehmen hat. Nicht beim letzten Wechsel: danach laeuft das Finale. */
/** @type {any} */
let feudRoundUndo = null;

/* Verlauf der laufenden Runde fuer das GM-Fenster (Ansatz 5, von David
   gewaehlt 2026-10-14): was passiert ist, in der Reihenfolge, in der es
   passiert ist - Frage, erster Buzz, Antworten, Strikes, Teamwechsel, Undo.
   Undo nimmt keinen Eintrag weg, sondern schreibt "Rueckgaengig" dazu: der
   Host soll sehen, dass zurueckgenommen wurde. Text ist roh, escapet wird
   beim Anzeigen. */
/** @typedef {{ zeit: string, text: string, art: ''|'gold'|'rot'|'gruen'|'grau', pts: string }} FeudLogEintrag */
/** @type {FeudLogEintrag[]} */
let feudLog = [];
/** @param {string} text
 *  @param {FeudLogEintrag['art']} [art]
 *  @param {string} [pts] */
function feudLogAdd(text, art = '', pts = '') {
  feudLog.push({ zeit: new Date().toLocaleTimeString('de-DE'), text, art, pts });
  if (feudLog.length > 80) feudLog.shift();
}
/** @param {number} i */
function feudTeamName(i) { return (state.teamNames && state.teamNames[i]) || `Team ${i + 1}`; }
function feudUndoRound() {
  const u = feudRoundUndo;
  if (!u) return false;
  feudRoundUndo = null;
  state.currentRound = u.currentRound;
  state.scores = u.scores; state.revealed = u.revealed; state.roundPoints = u.roundPoints;
  state.teamStrikes = u.teamStrikes; state.currentTeam = u.currentTeam; state.allOut = u.allOut;
  state.questionRevealed = u.questionRevealed;
  actionHistory = u.history;
  feudLog = u.log || [];
  feudLogAdd('↩ Rundenwechsel rückgängig', 'grau');
  const q = state.roundQuestions[state.currentRound];
  setText('round-info', `Runde ${state.currentRound+1} / ${state.roundQuestions.length}`);
  const qEl = document.getElementById('question-display');
  if (qEl && q) {
    qEl.classList.toggle('hidden-q', !state.questionRevealed);
    const inner = qEl.querySelector('.q-inner'); if (inner) inner.textContent = q.question;
  }
  resetMediaOverlay();
  updateScores(); updateRoundPts(); renderBoard(); updateStrikes(); updateActiveTeam(); updateGamemaster();
  return true;
}

let feudRundeTs = 0;
function nextRound() {
  // Doppelklick: uebersprang eine ganze Runde, und Undo holte nur eine zurueck.
  if (performance.now() - feudRundeTs < 400) return;
  feudRundeTs = performance.now();
  feudStrikeAbbrechen();
  feudRoundUndo = state.currentRound + 1 < state.roundQuestions.length ? {
    currentRound: state.currentRound, scores: [...state.scores], revealed: [...state.revealed],
    roundPoints: state.roundPoints, teamStrikes: [...state.teamStrikes], currentTeam: state.currentTeam,
    allOut: state.allOut, questionRevealed: state.questionRevealed, history: actionHistory.slice(),
    log: feudLog.slice(),
  } : null;
  if (!state.revealed.every(Boolean)) {
    state.scores[state.currentTeam] += state.roundPoints;
    state.roundPoints = 0; updateScores();
  }
  state.currentRound++; loadRound();
}

function endGame() {
  setClass('gm-bar', 'visible', false);
  resetMediaOverlay();
  feudBuzzDisconnect(); // ab jetzt läuft das Finale, kein Buzzer mehr nötig
  if (state.teamCount === 3) {
    const sorted = state.scores.map((s,i) => ({score:s, idx:i})).sort((a,b) => b.score - a.score);
    /* Gleichstand um Platz 2: der Host entscheidet (Entscheidung David
       2026-10-10). Vorher entschied still die Teamnummer. Gilt auch, wenn
       alle drei gleich stehen - dann ist Platz 1 der mit der kleinsten
       Nummer, um Platz 2 wird gewaehlt. */
    if (sorted[1].score === sorted[2].score) {
      finaleState.teams = [sorted[0].idx, -1];
      feudTieChoice = [sorted[1].idx, sorted[2].idx];
      showFinaleIntroScreen(feudShowTieChoice);
      return;
    }
    finaleState.teams = [sorted[0].idx, sorted[1].idx];
    showFinaleIntroScreen(() => showEliminationScreen(sorted[2].idx));
  } else {
    finaleState.teams = [0, 1];
    showFinaleIntroScreen(showFinaleMatchup);
  }
}

function showResults() {
  // Falls wir aus einer Intro-/Finale-Sequenz kommen (z.B. kein Finale, weil
  // keine Finale-Fragen angelegt sind), liegt noch der schwarze Backdrop
  // (z-index 1999) über allem - sonst bleibt das Ergebnis dahinter schwarz.
  fadeOutBackdrop(document.querySelector('.black-backdrop'));
  const maxScore = Math.max(...state.scores);
  const winners = state.teamNames.filter((_, i) => state.scores[i] === maxScore);
  setHtml('final-scores', state.teamNames.map((name, i) =>
    `${escapeHtml(name)}: <strong>${state.scores[i]}</strong> Punkte`
  ).join('<br>'));
  setText('winner-text', winners.length > 1 ? 'Unentschieden!' : `${winners[0]} gewinnt!`);
  const recordedToTournament = tournamentAutoRecordIfActive(state.teamNames, state.scores);
  showEl('tour-goto-btn', recordedToTournament);
  if (!recordedToTournament) offerTournamentResult('Family Feud', state.teamNames, state.scores);
  recordAccountGameResult(state.teamNames, state.scores);
  showScreen('result-screen');
  // Sonst blieb im GM-Fenster "Naechste Frage" stehen, und jeder Druck zaehlte
  // die Finalpunkte noch einmal.
  updateGamemaster();
  if (winners.length === 1) confetti();
}

/** Gleichstand um Platz 2: wer ins Finale kommt, waehlt der Host.
 *  @type {number[]|null} */
let feudTieChoice = null;
function feudShowTieChoice() {
  if (!feudTieChoice) return;
  const [a, b] = feudTieChoice;
  // Bewusst KEIN Klick-Overlay (GM_OVERLAY_SELECTOR): ein "Weiter" ohne
  // Wahl gaebe es hier nicht. Die Knoepfe stehen im GM-Fenster.
  const ov = document.createElement('div');
  ov.className = 'feud-tie-overlay';
  ov.innerHTML = `<div class="elim-text" style="opacity:1;animation:none;">Gleichstand um Platz 2</div>
    <div class="elim-team" style="color:var(--accent-text);opacity:1;animation:none;">${escapeHtml(state.teamNames[a])} · ${escapeHtml(state.teamNames[b])}</div>
    <div class="elim-sub" style="opacity:1;animation:none;">Der Host entscheidet, wer ins Finale kommt</div>`;
  document.body.appendChild(ov);
  updateGamemaster();
}
/** @param {number} idx */
function feudPickFinalist(idx) {
  if (!feudTieChoice || feudTieChoice.indexOf(idx) < 0) return;
  const raus = feudTieChoice[0] === idx ? feudTieChoice[1] : feudTieChoice[0];
  feudTieChoice = null;
  finaleState.teams = [finaleState.teams[0], idx];
  document.querySelectorAll('.feud-tie-overlay').forEach(e => e.remove());
  showEliminationScreen(raus);
}
function updateGamemasterFeudTie() {
  const ch = feudTieChoice || [];
  const gmHtml = `<!DOCTYPE html>
<html><head><meta charset="UTF-8">
<meta name="color-scheme" content="dark">
<link href="${FONT_BASE}inter_bebas-neue-015060.css" rel="stylesheet">
<style>${GM_SHARED_CSS}</style></head><body>
  ${gmHeaderHtml('Gamemaster', 'Family Feud · Gleichstand um Platz 2')}
  <div class="gm-body"><div class="gm-main">
    <div class="question">Wer kommt ins Finale?</div>
    <div class="hint-line">${ch.map(i => escapeHtml(state.teamNames[i]) + ': ' + state.scores[i]).join(' · ')}</div>
  </div><div class="gm-side">${gmNotesPanelHtml()}</div></div>
  <div class="gm-actions">${ch.map(i => `<button class="gm-btn gold" onclick="opener.feudPickFinalist(${i})">${escapeHtml(state.teamNames[i])} kommt weiter</button>`).join('')}</div>
</body></html>`;
  commitGamemasterHtml(gmHtml);
}

function showEliminationScreen(eliminatedIdx) {
  showClickOverlay('elim-overlay overlay-enter', `
    <div class="elim-text">Ausgeschieden</div>
    <div class="elim-team">${escapeHtml(state.teamNames[eliminatedIdx])}</div>
    <div class="elim-sub">Die besten zwei Teams spielen das Finale</div>
  `, 2500, showFinaleMatchup);
}

function showFinaleIntroScreen(onDone) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  if (!document.querySelector('.black-backdrop')) addBlackBackdrop();
  showClickOverlay('finale-click-overlay', `
    <div class="welcome-star">${starSvg()}</div>
    <div class="welcome-line1">Jetzt kommt</div>
    <div class="welcome-line2">Das große Finale</div>
  `, 2000, onDone);
}

function showFinaleMatchup() {
  showClickOverlay('finale-click-overlay', `
    <div class="welcome-star">${starSvg()}</div>
    <div class="welcome-line2" style="font-size:3.5rem;">${escapeHtml(state.teamNames[finaleState.teams[0]])}</div>
    <div class="welcome-line1" style="animation-delay:1s;">vs</div>
    <div class="welcome-line2" style="font-size:3.5rem;animation-delay:1.2s;">${escapeHtml(state.teamNames[finaleState.teams[1]])}</div>
  `, 2500, () => {
    if (finaleState.questions.length === 0) { showResults(); return; }
    startFinale();
  }, 'gap:16px;');
}

/* Undo im Finale. Eine falsch angeklickte Antwort war bis 2026-10-10 nicht
   zu korrigieren. Gesichert wird vor jeder Antwort bzw. jedem "Nicht auf
   dem Board"; zurueck geht es auch ueber den Teamwechsel hinweg. */
/** @type {any[]} */
let finaleUndoStack = [];
function finaleSaveUndo() {
  finaleUndoStack.push({
    currentTeamIdx: finaleState.currentTeamIdx, currentQ: finaleState.currentQ,
    scores: finaleState.scores.slice(), teamAnswers: finaleState.teamAnswers.map(a => a.slice()),
  });
}
function finaleUndo() {
  if (finaleState.phase !== 'answer' || !finaleUndoStack.length) return;
  feudFinaleAbbrechen();
  const u = finaleUndoStack.pop();
  finaleState.currentTeamIdx = u.currentTeamIdx; finaleState.currentQ = u.currentQ;
  finaleState.scores = u.scores; finaleState.teamAnswers = u.teamAnswers;
  showScreen('finale-screen');
  loadFinaleQuestion();
}

function startFinale() {
  finaleUndoStack = [];
  finaleState.active = true;
  finaleState.currentTeamIdx = 0;
  finaleState.currentQ = 0;
  finaleState.scores = [0, 0];
  finaleState.teamAnswers = [[], []];
  finaleState.phase = 'answer';
  finaleState.revealQ = 0;
  showScreen('finale-screen');
  showEl('finale-timer', false);
  renderFinaleScores();
  loadFinaleQuestion();
  fadeOutBackdrop(document.querySelector('.black-backdrop'));
  if (gamemasterWin && !gamemasterWin.closed) updateGamemaster();
}

// Punktestand, den ein Team bis einschliesslich der gerade aufgedeckten Frage
// erreicht hat. Waehrend des Antwortens steht in finaleState.scores schon die
// Endsumme - in der Aufloesung soll sie sich aber Frage fuer Frage aufbauen.
function finaleRevealedScore(idx) {
  let sum = 0;
  for (let qi = 0; qi <= finaleState.revealQ && qi < finaleState.questions.length; qi++) {
    const a = finaleState.teamAnswers[idx][qi];
    if (a >= 0 && finaleState.questions[qi].answers[a]) sum += Number(finaleState.questions[qi].answers[a].points) || 0;
  }
  return sum;
}

function renderFinaleScores() {
  const el = document.getElementById('finale-scores');
  // Fast Money: solange die Teams antworten, bleibt der Stand verborgen -
  // sonst sieht das zweite Team (und das Publikum) schon vorab, was zu
  // schlagen ist. Eingeblendet wird er erst in der Aufloesung.
  if (finaleState.phase !== 'reveal') {
    el.style.display = 'none';
    el.innerHTML = '';
    return;
  }
  el.style.display = '';
  el.innerHTML = finaleState.teams.map((ti, idx) => `
    <div class="finale-score-card active">
      <div class="finale-score-name">${escapeHtml(state.teamNames[ti])}</div>
      <div class="finale-score-pts" id="finale-pts-${idx}">${finaleRevealedScore(idx)}</div>
    </div>
  `).join('');
}

/* Zwischen Antwort und naechster Frage steht noch die alte Frage im GM-Fenster,
   gezaehlt wird aber schon die neue. Bis sie da ist, nimmt das Finale nichts an -
   ein Doppelklick beantwortete sonst eine Frage, die niemand gesehen hatte. */
/** @type {any} */
let finaleWarteTimer = null;
function feudFinaleAbbrechen() { if (finaleWarteTimer) { clearTimeout(finaleWarteTimer); finaleWarteTimer = null; } }
/** @param {number} ms */
function finaleWeiterIn(ms) { feudFinaleAbbrechen(); finaleWarteTimer = setTimeout(() => { finaleWarteTimer = null; loadFinaleQuestion(); }, ms); }

function loadFinaleQuestion() {
  if (finaleState.currentQ >= finaleState.questions.length) {
    if (finaleState.currentTeamIdx === 0) {
      finaleState.currentTeamIdx = 1;
      finaleState.currentQ = 0;
      showFinaleSwitch();
      return;
    }
    startFinaleReveal();
    return;
  }
  const q = finaleState.questions[finaleState.currentQ];
  const ti = finaleState.teams[finaleState.currentTeamIdx];
  setText('finale-team-label', state.teamNames[ti] + ' spielt');
  setText('finale-q-info', `Frage ${finaleState.currentQ + 1} / ${finaleState.questions.length}`);
  setText('finale-question', q.question);
  document.getElementById('finale-question').className = 'finale-big-q';
  showEl('finale-board', false);
  renderFinaleScores();
  updateGamemaster();
}

function finalePickAnswer(i) {
  const q = finaleState.questions[finaleState.currentQ];
  if (finaleWarteTimer || finaleState.phase !== 'answer' || !q || !q.answers[i]) return;
  // Dieselbe Antwort wie das erste Team zaehlt nicht (im GM ausgegraut;
  // hier die Wache fuer Fernbefehle).
  if (finaleState.currentTeamIdx === 1 && finaleState.teamAnswers[0][finaleState.currentQ] === i) return;
  finaleSaveUndo();
  finaleState.teamAnswers[finaleState.currentTeamIdx][finaleState.currentQ] = i;
  finaleState.scores[finaleState.currentTeamIdx] += Number(q.answers[i].points) || 0;
  // Die Punktekarte existiert waehrend des Antwortens nicht (siehe
  // renderFinaleScores) - der Stand wird erst in der Aufloesung gezeigt.
  const ptsEl = document.getElementById(`finale-pts-${finaleState.currentTeamIdx}`);
  if (ptsEl) ptsEl.textContent = String(finaleState.scores[finaleState.currentTeamIdx]);
  showFlash();
  updateGamemaster();
  finaleState.currentQ++;
  finaleWeiterIn(800);
}

function finaleMarkMiss() {
  if (finaleWarteTimer || finaleState.phase !== 'answer' || !finaleState.questions[finaleState.currentQ]) return;
  finaleSaveUndo();
  finaleState.teamAnswers[finaleState.currentTeamIdx][finaleState.currentQ] = -1;
  updateGamemaster();
  finaleState.currentQ++;
  finaleWeiterIn(500);
}

function startFinaleReveal() {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const bd = addBlackBackdrop();
  showClickOverlay('welcome-overlay overlay-enter', `
    <div class="welcome-star">${starSvg()}</div>
    <div class="welcome-line1">Und jetzt</div>
    <div class="welcome-line2">Die Auflösung</div>
  `, 1500, () => {
    finaleState.phase = 'reveal';
    finaleState.revealQ = 0;
    showScreen('finale-screen');
    setText('finale-team-label', 'Auflösung');
    loadRevealQuestion();
    fadeOutBackdrop(bd);
  });
}

function loadRevealQuestion() {
  if (finaleState.revealQ >= finaleState.questions.length) {
    showFinaleResults();
    return;
  }
  const q = finaleState.questions[finaleState.revealQ];
  const qi = finaleState.revealQ;
  setText('finale-q-info', `Auflösung · Frage ${qi + 1} / ${finaleState.questions.length}`);
  setText('finale-question', q.question);
  document.getElementById('finale-question').className = 'q-text';
  showEl('finale-board', true);
  setHtml('finale-board', q.answers.map((a, i) => {
    const team1Picked = finaleState.teamAnswers[0][qi] === i;
    const team2Picked = finaleState.teamAnswers[1][qi] === i;
    let indicator = '';
    if (team1Picked || team2Picked) {
      const names = [];
      if (team1Picked) names.push(escapeHtml(state.teamNames[finaleState.teams[0]]));
      if (team2Picked) names.push(escapeHtml(state.teamNames[finaleState.teams[1]]));
      indicator = `<span class="finale-wahl">← ${names.join(', ')}</span>`;
    }
    return `
      <div class="tile open">
        <div class="tile-inner">
          <div class="tile-num">${i+1}</div>
          <div class="tile-center"><span class="tile-answer">${escapeHtml(a.text)}</span>${indicator}</div>
          <div class="tile-pts">${Number(a.points) || 0}</div>
        </div>
      </div>`;
  }).join(''));

  let revealDiv = document.getElementById('finale-reveal-comparison');
  if (!revealDiv) {
    revealDiv = document.createElement('div');
    revealDiv.id = 'finale-reveal-comparison';
    document.getElementById('finale-screen').appendChild(revealDiv);
  }
  const team1Ans = finaleState.teamAnswers[0][qi];
  const team2Ans = finaleState.teamAnswers[1][qi];
  const team1Text = escapeHtml(team1Ans >= 0 ? q.answers[team1Ans].text : 'Nicht auf dem Board');
  const team2Text = escapeHtml(team2Ans >= 0 ? q.answers[team2Ans].text : 'Nicht auf dem Board');
  const team1Pts = team1Ans >= 0 ? (Number(q.answers[team1Ans].points) || 0) : 0;
  const team2Pts = team2Ans >= 0 ? (Number(q.answers[team2Ans].points) || 0) : 0;
  revealDiv.className = 'finale-reveal-cards';
  // Treffer/Fehlgriff als Klasse statt Inline-Farbe: Hellgruen #22C55E war auf
  // den hellen Design-Richtungen (Creme, Messing) kaum zu lesen, und eine
  // Inline-Farbe laesst sich aus styles.css nicht ueberschreiben.
  revealDiv.innerHTML = `
    <div class="finale-reveal-team">
      <div class="finale-reveal-name">${escapeHtml(state.teamNames[finaleState.teams[0]])}</div>
      <div class="finale-reveal-answer ${team1Ans >= 0 ? 'hit' : 'miss'}">${team1Text}</div>
      <div class="finale-reveal-pts">${team1Pts}</div>
    </div>
    <div class="finale-reveal-team">
      <div class="finale-reveal-name">${escapeHtml(state.teamNames[finaleState.teams[1]])}</div>
      <div class="finale-reveal-answer ${team2Ans >= 0 ? 'hit' : 'miss'}">${team2Text}</div>
      <div class="finale-reveal-pts">${team2Pts}</div>
    </div>
  `;
  renderFinaleScores();
  updateGamemaster();
}

function finaleNextReveal() {
  if (!finaleState.active || finaleState.phase !== 'reveal') return;
  finaleState.revealQ++;
  loadRevealQuestion();
}

function showFinaleResults() {
  const revealDiv = document.getElementById('finale-reveal-comparison');
  if (revealDiv) revealDiv.remove();
  finaleState.active = false;
  for (let i = 0; i < 2; i++) state.scores[finaleState.teams[i]] += finaleState.scores[i];
  showResults();
}

function showFinaleSwitch() {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const bd = addBlackBackdrop();
  showClickOverlay('welcome-overlay overlay-enter', `
    <div class="welcome-star">${starSvg()}</div>
    <div class="welcome-line1">Jetzt spielt</div>
    <div class="welcome-line2">${escapeHtml(state.teamNames[finaleState.teams[1]])}</div>
  `, 1500, () => {
    showScreen('finale-screen');
    loadFinaleQuestion();
    fadeOutBackdrop(bd);
  });
}

// ── GAMESCREEN (Zuschauer-Bildschirm als eigenes Fenster) ──
// Öffnet beim Spielstart ein zweites, ganz normales Browserfenster und
// spiegelt danach automatisch alles, was im Hauptfenster passiert (Boards,
// Overlays, Konfetti, Buzzer-Anzeige) hinein - ohne dass jede einzelne
// Render-Funktion angefasst werden muss. Das Hauptfenster bleibt dabei für
// den Host nutzbar (Menü, GM-Panel usw.).
let boardWin = null;
let popoutBlockedWarned = false;
let boardMirrorObserver = null;
let boardMirrorScheduled = false;

// Der Gamescreen ist einfach ein zweites, ganz normales Browserfenster - der
// Host zieht es selbst auf den Zuschauer-Bildschirm und macht es bei Bedarf
// per F11 im Browser fullscreen. Frühere Versionen haben versucht, Position/
// Größe/Vollbild per JS zu erzwingen (Window-Management-API, moveTo/resizeTo,
// requestFullscreen) - das war je nach Browser/Fenstermanager unzuverlässig
// und hat mehr Probleme verursacht als gelöst.
/* Was im Zuschauerfenster ueberhaupt zu sehen sein darf.

   Frueher stand hier das Gegenteil: eine Liste der Screens, die AUSgeblendet
   werden. Die hinkte jeder neuen Show hinterher - zuletzt fehlte der
   Intro-Editor, und wer waehrend der Show ein Intro nachbesserte, tat das vor
   Publikum. Eine Aufzaehlung, die man beim Anlegen eines Screens pflegen
   muss, wird irgendwann vergessen; eine, die man beim Anlegen eines
   ZUSCHAUER-Screens pflegen muss, faellt sofort auf - dann bleibt die
   Leinwand schwarz.

   Deshalb andersherum: alles aus, diese hier an. Ein neuer Editor, ein neuer
   Setup-Screen, eine neue Uebersicht ist damit von Haus aus dicht.
   @type {string[]} */
const BOARD_PUBLIC_SCREENS = [
  'game-screen', 'finale-screen', 'result-screen',
  'jeopardy-screen', 'wwm-screen', 'wwds-screen',
  'ddf-screen', 'pih-screen', 'tp-screen', 'jury-screen', 'idt-screen', 'kof-screen', 'kam-screen', 'zed-screen', 'vsb-screen',
  // Die Schaufensterfassung des Turniers - nur Tabelle und Spielplan.
  // Der Turnier-Screen selbst (mit Spielplan-Editor, Ergebnis-Eingabe und
  // Spieldaten-Depot) bleibt beim Host.
  'tournament-board-screen',
];
/** Die CSS-Regel dazu: `.screen`, die keiner der erlaubten IDs entspricht.
 *  Ausgenommen `.cs`: so heissen die Stufen der Intros (introSlideHtml), und sie sind auch
 *  `.screen`. Ohne die Ausnahme lief das Keller- und Geburtstags-Intro am Beamer ohne
 *  Text - am Host fiel es nicht auf (gefunden 2026-12-22 mit tools/shots/intros.js).
 *  @returns {string} */
function boardHiddenScreensCss(){
  const raus = BOARD_PUBLIC_SCREENS.map(id => `:not(#${id})`).join('');
  return `.screen:not(.cs)${raus}{display:none!important;}`;
}

/* Das Zuschauerfenster von Hand aufmachen, ohne ein Spiel zu starten.

   Bis dahin ging es nur zusammen mit einem Spielstart auf. Wer den Beamer vor
   der Show einrichten wollte, musste eine Show starten und wieder abbrechen.
   Zu sehen ist dann das Logo: #main-logo steht ausserhalb aller Screens und
   wird deshalb immer mitgespiegelt - auf einem Setup-Screen sogar schon das
   Logo der Show, die gleich kommt.

   Die Rueckmeldung ist der eigentliche Grund fuer die eigene Funktion: wird
   das Fenster vom Pop-up-Blocker geschluckt, passiert sonst wortlos nichts,
   und der Host klickt dreimal, bevor er auf die Idee kommt. */
/* Wie breit das Logo auf dem Wartebildschirm steht.

   Zwei Rueckmeldungen von David liegen dazwischen: bei 40% der Fensterbreite
   ("min(760px,70vw)", auf einem Beamer immer 760px) war es ihm zu klein, bei
   86% zu gross. 60% liegt dazwischen und laesst ringsum Luft, wie im Menue.
   Die zweite Schranke haelt das Bild bei einem hohen, schmalen Fenster in der
   Hoehe: das Logo ist 900:500, also ergeben 110vh Breite 61vh Hoehe. */
const BOARD_IDLE_WIDTH = 'min(60vw,110vh)';

/* Zeigt das Zuschauerfenster gerade einen Screen fuers Publikum - oder soll
   dort der Wartebildschirm stehen?

   Noetig, weil setBoardIdle() bisher NUR in showScreen() lief. Beim Laden der
   Seite ist das Hauptmenue aktiv, ohne dass showScreen() je gerufen wurde -
   die Klasse fehlte also, und wer den Mainscreen direkt aus dem frisch
   geladenen Menue aufmachte, sah dort nichts. Genau das hat David gemeldet.

   Hier wird der Zustand aus dem aktiven Screen abgelesen statt mitgefuehrt;
   damit stimmt er, egal auf welchem Weg das Fenster aufgeht. */
function boardIdleFromCurrentScreen() {
  const aktiv = document.querySelector('.screen.active');
  setBoardIdle(!aktiv || !BOARD_PUBLIC_SCREENS.includes(aktiv.id));
}

function openMainscreen() {
  popoutBlockedWarned = true;   // die Meldung kommt hier ohnehin, s. unten
  openBoardPopout();
  if (!boardWin || boardWin.closed) {
    alert('Der Browser hat das Fenster blockiert.\n\nPop-ups für diese Seite erlauben und noch einmal klicken.');
  }
}

/* Die Stile, die das Zuschauerfenster braucht - als ein Block.

   Sie stehen hier und nicht in mainscreen/index.html, weil die Liste der
   Zuschauer-Screens (BOARD_PUBLIC_SCREENS) hier steht. Zwei Kopien liefen
   irgendwann auseinander, und dann stuende ein Editor auf der Leinwand oder
   das Spielbrett bliebe schwarz.
   @returns {string} */
function boardStyleCss() {
  return `
body{pointer-events:none;}
/* Nur die Zuschauer-Screens, alles andere aus. */
${boardHiddenScreensCss()}
/* #stumm-balken gehoert dazu (js/core.js): die Warnung vor der
   Ersatz-Datenbank ist fuer den Host, nicht fuer die Zuschauer - und auf der
   Durchgeh-Seite verdeckte sie den oberen Rand des Beamerbilds. */
/* .result-btns: "Nochmal spielen" und "Zum Menü" sind Host-Knoepfe (BAUPLAN 4.1). */
#gm-bar,#gm-embed-overlay,#host-gate,#qr-overlay,#ms-warten,#host-quit,#stumm-balken,.result-btns{display:none!important;}
/* Wartebildschirm: solange kein Spiel-Screen laeuft, steht hier das grosse
   Logo statt einer schwarzen Flaeche. Die Klasse am <body> setzt das
   Hauptfenster (setBoardIdle), der Mirror traegt sie herueber. Das kleine
   Show-Logo oben weicht dabei - zwei Logos uebereinander sind eines zu viel. */
#board-idle{
  display:none;position:fixed;inset:0;z-index:5;
  align-items:center;justify-content:center;padding:16px;box-sizing:border-box;
}
body.board-idle #board-idle{display:flex;}
body.board-idle #main-logo{display:none;}
/* Wird gerade eine Show eingerichtet, steht statt des Logos deren Lobby da (js/spielwelt.js, styles.css "Spielwelten").
   Sie blendet ueber beiden ein und aus; beim Spielstart liegt der schwarze Vorhang (z 1999) darueber. */
#welt-lobby{display:block;}
body.welt-lobby-an #welt-lobby{opacity:1;visibility:visible;transition-delay:0s;}`;
}

/* Schriften, styles.css und die Regeln in das Zuschauerfenster einsetzen.

   Wird bei jedem Oeffnen gerufen und noch einmal, wenn die Seite dort neu
   geladen wurde (boardPageReady). Vorhandene Eintraege werden ersetzt, damit
   nichts doppelt im Kopf landet. */
function injectBoardStyles() {
  if (!boardWin || boardWin.closed) return;
  const doc = boardWin.document;
  const setzen = (id, bauen) => {
    const alt = doc.getElementById(id);
    if (alt) alt.remove();
    const el = bauen();
    el.id = id;
    doc.head.appendChild(el);
  };
  setzen('board-fonts', () => {
    const l = doc.createElement('link');
    l.rel = 'stylesheet';
    l.href = FONT_BASE + 'bebas-neue_inter_luckiest-guy_bungee_tilt-neon_press-start-2-335996.css';
    return l;
  });
  /* Bewusst die URL aus dem eigenen Dokument statt eines festen Pfades: seit
     der Deploy ein ?v=<commit> anhaengt, waere styles.css ohne Parameter eine
     ANDERE Adresse - das Zuschauerfenster holte sich die alte Fassung aus dem
     Cache, waehrend das Hauptfenster die neue zeigt. */
  setzen('board-css', () => {
    const cssLink = /** @type {HTMLLinkElement|null} */ (
      document.querySelector('link[rel="stylesheet"][href*="styles.css"]'));
    const l = doc.createElement('link');
    l.rel = 'stylesheet';
    l.href = new URL(cssLink ? cssLink.getAttribute('href') : 'styles.css', location.href).href;
    return l;
  });
  setzen('board-rules', () => {
    const st = doc.createElement('style');
    st.textContent = boardStyleCss();
    return st;
  });
  /* Die Design-Richtung steht als Variablen am <html> - der Spiegel traegt
     nur den <body> herueber, also hier eigens setzen (js/theme.js). */
  applyThemeToDoc(doc, themeKey());
}

/* Ruft die Seite im Zuschauerfenster selbst auf, sobald sie geladen ist -
   auch nach einem Neuladen dort. Ohne das spiegelte das Hauptfenster nach
   einem F5 im Zuschauerfenster in ein Dokument ohne Regeln, und es stuenden
   alle Screens auf einmal darin. */
/** Vom Beamerfenster alle 1,5 s: haengt es nach einem Neuladen des Hosts
 *  wieder an. Tut nichts, solange es schon angehaengt ist. @param {Window} win */
function boardReattach(win) {
  if (boardWin === win && !win.closed) return;
  if (boardWin && !boardWin.closed) return;
  boardWin = win;
  boardPageReady();
}
function boardPageReady() {
  injectBoardStyles();
  boardIdleFromCurrentScreen();
  renderIryoHubLogo('board-idle', BOARD_IDLE_WIDTH, 4);
  startBoardMirror();
}

function openBoardPopout() {
  /* Ein Turnierabend sind mehrere Shows hintereinander, und jede ruft hier
     herein. Steht das Fenster schon, wird es nur neu angeheftet statt neu
     geladen - sonst wuerde es zwischen zwei Spielen kurz weiss und muesste
     Schriften und styles.css erneut holen.

     Die Pruefung braucht keine Markierung im Dokument: `boardWin` steht nur
     dann, wenn dieses Fenster es selbst geoeffnet hat. Nach einem Neuladen
     des Hauptfensters ist die Variable leer, und dann wird auch neu geoeffnet -
     richtig so, denn im alten Fenster haengt noch der Stand von vorher. */
  if (boardWin && !boardWin.closed){
    boardPageReady();
    try { boardWin.focus(); } catch {}
    return;
  }
  /* Eine echte Seite statt about:blank. Sie hat damit eine Adresse, die in
     der Adressleiste steht und sich als Lesezeichen setzen laesst - und sie
     baut sich nach einem Neuladen selbst wieder auf, statt leer zu bleiben.

     Der Pfad wird gegen das eigene Dokument aufgeloest, nicht als "/mainscreen/"
     fest verdrahtet: so stimmt er auch, wenn die Seite einmal nicht im
     Wurzelverzeichnis liegt. */
  const url = new URL('mainscreen/', location.href).href;
  boardWin = window.open(url, 'Board', 'width=1280,height=720,menubar=no,toolbar=no,location=no,status=no');
  if (!boardWin) {
    /* Vom Pop-up-Blocker verhindert. Bis 2026-10-10 ohne Meldung - der Host
       merkte es erst am leeren Beamer. Einmal je Sitzung sagen, sonst kommt
       die Meldung bei jedem Spielstart. Passiert auch, wenn das Spiel vom
       Handy-Gamepad gestartet wird: dort fehlt die Nutzergeste. */
    if (!popoutBlockedWarned) {
      popoutBlockedWarned = true;
      alert('Das Zuschauerfenster (Beamer) wurde vom Pop-up-Blocker verhindert.\n\nPop-ups für diese Seite erlauben oder das Fenster über "🖥 Mainscreen öffnen" starten.');
    }
    return;
  }
  /* Die Seite meldet sich selbst ueber boardPageReady(). Der load-Haken hier
     ist der Rueckfall fuer den Fall, dass sie aus dem Cache kommt und ihr
     Skript schon gelaufen ist, bevor diese Zeile ueberhaupt erreicht wurde. */
  try {
    if (boardWin.document.readyState === 'complete') boardPageReady();
    else boardWin.addEventListener('load', boardPageReady);
  } catch { /* noch nicht zugreifbar - dann kommt die Meldung von der Seite */ }
}

// Patcht target so es source entspricht, ohne unveränderte Knoten neu zu
// erschaffen. Ein simples innerHTML-Replace (frühere Variante) hat bei JEDER
// Mutation irgendwo im Mainscreen (Score-Update, Buzzer-Ping, GM-Refresh, …)
// den kompletten Popout-DOM neu aufgebaut - das hat u.a. bereits fertige
// CSS-Animationen (Stern-Intro etc.) und laufende Videos in den Einblendungen
// bei jeder Kleinigkeit von vorn starten lassen. Reines DOM-Patching lässt
// unveränderte Knoten (und ihre Animationen/Videos) in Ruhe.
function morphMirror(target, source) {
  if (target.nodeType === 1 && source.nodeType === 1) {
    const targetAttrs = target.attributes;
    for (let i = targetAttrs.length - 1; i >= 0; i--) {
      const name = targetAttrs[i].name;
      if (!source.hasAttribute(name)) target.removeAttribute(name);
    }
    for (let i = 0; i < source.attributes.length; i++) {
      const attr = source.attributes[i];
      if (target.getAttribute(attr.name) !== attr.value) target.setAttribute(attr.name, attr.value);
    }
  }
  /* Knoten mit data-nur-beamer legt das Beamerfenster selbst an (GSAP-
     Aufdecken, mainscreen/aufdecken.js) - im Hauptfenster gibt es sie nicht.
     Der Spiegel ueberspringt sie, statt sie als "zu viel" zu entfernen. */
  const nurBeamer = (/** @type {ChildNode|null} */ n) => !!n && n.nodeType === 1 && /** @type {Element} */ (n).hasAttribute('data-nur-beamer');
  let tChild = target.firstChild;
  let sChild = source.firstChild;
  while (sChild) {
    while (nurBeamer(tChild)) tChild = tChild && tChild.nextSibling;
    if (!tChild) {
      target.appendChild(sChild.cloneNode(true));
      sChild = sChild.nextSibling;
      continue;
    }
    const nextT = tChild.nextSibling;
    if (tChild.nodeType !== sChild.nodeType || tChild.nodeName !== sChild.nodeName) {
      target.replaceChild(sChild.cloneNode(true), tChild);
    } else if (sChild.nodeType === Node.TEXT_NODE || sChild.nodeType === Node.COMMENT_NODE) {
      if (tChild.nodeValue !== sChild.nodeValue) tChild.nodeValue = sChild.nodeValue;
    } else if (sChild.nodeType === Node.ELEMENT_NODE) {
      morphMirror(tChild, sChild);
    }
    tChild = nextT;
    sChild = sChild.nextSibling;
  }
  while (tChild) {
    const next = tChild.nextSibling;
    if (!nurBeamer(tChild)) target.removeChild(tChild);
    tChild = next;
  }
}
function scheduleBoardMirror() {
  if (!boardWin || boardWin.closed || boardMirrorScheduled) return;
  boardMirrorScheduled = true;
  requestAnimationFrame(() => {
    boardMirrorScheduled = false;
    if (!boardWin || boardWin.closed) return;
    // Waehrend das Beamerfenster (neu) laedt, gibt es dort noch keinen body.
    const target = boardWin.document && boardWin.document.body;
    if (!target) return;
    morphMirror(target, document.body);
  });
}
function startBoardMirror() {
  if (boardMirrorObserver) boardMirrorObserver.disconnect();
  boardMirrorObserver = new MutationObserver(scheduleBoardMirror);
  boardMirrorObserver.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true });
  scheduleBoardMirror();
}

// ── GAMEMASTER ──
// Das GM-"Fenster" ist kein separates Popup mehr, sondern ein iframe direkt
// im Mainscreen (das Popout mit dem Board läuft ja jetzt eigenständig als
// Gamescreen - der Mainscreen ist damit frei für die Steuerung). Die ganze
// bestehende GM-Logik (commitGamemasterHtml, onclick="opener.xxx()" usw.)
// bleibt unverändert: contentWindow.opener wird manuell auf das Hauptfenster
// gesetzt, damit "opener.xxx()" in den generierten GM-Templates weiter
// funktioniert, obwohl es sich technisch nicht mehr um ein echtes Popup handelt.
function openGamemaster() {
  const overlay = document.getElementById('gm-embed-overlay');
  const frame = /** @type {HTMLIFrameElement} */ (document.getElementById('gm-embed-frame'));
  overlay.classList.add('visible');
  if (!gamemasterWin) {
    gamemasterWin = frame.contentWindow;
    gamemasterWin.opener = window;
  }
  updateGamemaster();
  startGmPoller();
  startGmRemoteCommandListener();
}
// Wird gezeigt, solange ein "Klicken zum Fortfahren"-Overlay (Intro, Tutorial,
// Zwischensequenz) den Hauptbildschirm blockiert - der Host muss dafür nicht
// an den Hauptbildschirm, sondern klickt hier "Weiter".
function updateGamemasterOverlay() {
  const hasTutSkip = !!activeTutorialSkip;
  const gmHtml = `<!DOCTYPE html>
<html><head><meta charset="UTF-8">
<meta name="color-scheme" content="dark">
<link href="${FONT_BASE}inter_bebas-neue-015060.css" rel="stylesheet">
<style>
  :root{color-scheme:dark;}
  *{margin:0;padding:0;box-sizing:border-box}
  body{font-family:'Inter',sans-serif;background:#0b0e2c;color:#fff;padding:20px;display:flex;flex-direction:column;min-height:100vh;align-items:center;justify-content:center;gap:20px;text-align:center;}
  h2{font-size:.65rem;text-transform:uppercase;letter-spacing:3px;color:rgba(255,255,255,.4);}
  .intro-hint{font-size:.85rem;color:rgba(255,255,255,.5);max-width:280px;line-height:1.5;}
  .gm-btn{padding:16px 30px;border:none;border-radius:10px;font-family:'Inter',sans-serif;font-size:1rem;font-weight:700;cursor:pointer;text-transform:uppercase;letter-spacing:1.5px;transition:transform .08s ease-out,box-shadow .12s ease-out,filter .1s;box-shadow:0 4px 0 rgba(0,0,0,.3),0 6px 16px rgba(0,0,0,.25);}
  .gm-btn:hover{filter:brightness(1.12);transform:translateY(-2px);box-shadow:0 6px 0 rgba(0,0,0,.3),0 10px 20px rgba(0,0,0,.3);}
  .gm-btn:active{transform:translateY(3px);box-shadow:0 1px 0 rgba(0,0,0,.3),0 2px 8px rgba(0,0,0,.2);filter:brightness(.96);}
  .gm-btn.gold{background:linear-gradient(180deg,#FFD23F,#F0B800);color:#1a1200;}
  .gm-btn.gray{background:rgba(255,255,255,.1);color:rgba(255,255,255,.7);border:1px solid rgba(255,255,255,.1);}
</style></head><body>
  <h2>Zwischensequenz läuft</h2>
  <div class="intro-hint">Die Zuschauer sehen gerade eine Einleitung oder Zwischensequenz. Du musst den Hauptbildschirm nicht anfassen — steuere hier weiter.</div>
  <button class="gm-btn gold" onclick="opener.gmAdvance()">Weiter ▶</button>
  ${hasTutSkip ? `<button class="gm-btn gray" onclick="opener.gmSkipTutorial()">Tutorial überspringen</button>` : ''}
</body></html>`;
  commitGamemasterHtml(gmHtml);
}
/* Keine Show laeuft: das Panel gehoert dem Menue.

   Ohne diesen Zweig behielt das GM-Fenster nach "Beenden" den Inhalt der
   gerade beendeten Show - bei Jeopardy also Spielbrett und "Frage aufdecken".
   Das Overlay wird beim Wechsel auf menu-screen nur unsichtbar geschaltet
   (core.js, showScreen), das iframe selbst nicht geleert; beim naechsten
   Oeffnen stand die alte Frage wieder da, und updateGamemaster() fand mit
   allen Flags aus keinen Zweig mehr, der sie ersetzt haette. Dasselbe gilt
   fuer das Handy-Gamepad, das dieses HTML ueber Firebase mitliest. */
function updateGamemasterMenu() {
  const gmHtml = `<!DOCTYPE html>
<html><head><meta charset="UTF-8">
<meta name="color-scheme" content="dark">
<link href="${FONT_BASE}inter_bebas-neue-015060.css" rel="stylesheet">
<style>${GM_SHARED_CSS}
  /* Schmale mittige Spalte statt des gm-body-Rasters: das ist fuer ein volles
     Spielpanel gebaut, hier blieben zwei Drittel der Flaeche leer (gesehen auf
     bogen-gm-menu.png). Vorbild ist updateGamemasterOverlay, ebenfalls ein
     Zustands- und kein Steuerpanel. */
  .mitte{min-height:calc(100vh - 86px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:20px;}
  .mitte>*{width:100%;max-width:400px;}
  /* Farbe ueber opacity, NICHT als festes Weiss: die hellen Richtungen setzen
     color-scheme:light (themeGmHtml), dort stand weisser Text auf Creme und war
     kaum zu lesen - C, F, L, N und Q im Kontaktbogen. */
  .leer{text-align:center;padding:24px 16px;font-size:.9rem;line-height:1.6;}
  .leer b{display:block;font-family:'Bebas Neue',sans-serif;font-size:2rem;letter-spacing:3px;margin-bottom:8px;}
  .leer span{display:block;opacity:.62;}
  .mitte .gm-actions{position:static;display:flex;flex-wrap:wrap;gap:8px;justify-content:center;background:none;border:none;padding:0;}
</style></head><body>
  ${gmHeaderHtml('Gamemaster', 'Keine Show')}
  <div class="mitte">
    <div class="panel leer">
      <b>Bereit</b>
      <span>Wähle am Hauptbildschirm die nächste Show. Die Steuerung erscheint hier, sobald sie läuft.</span>
    </div>
    ${gmNotesPanelHtml()}
    <div class="gm-actions">
      <button class="gm-btn gray sm" onclick="opener.toggleJeopardyQR()">${document.getElementById('qr-overlay') ? '✕ QR schließen' : '📱 QR-Code'}</button>
      ${tournament ? `<button class="gm-btn gold sm" onclick="opener.tournamentShowBoard()">📊 Turnierstand</button>` : ''}
    </div>
  </div>
</body></html>`;
  commitGamemasterHtml(gmHtml, true);
}
// Solange die Turnierübersicht offen ist, kann der Host geheime Spiele im
// Spielplan vom GM-Panel aus live für die Zuschauer aufdecken.
function updateGamemasterTournament() {
  const rows = !tournament ? '' : tournament.games.map((g, i) => {
    const hidden = g.secret && !g.done;
    const label = hidden ? '??? (geheim)' : g.game;
    return `<div class="panel-row" style="justify-content:space-between;align-items:center;">
      <span>${i+1}. ${escapeHtml(label)}${g.done ? ' ✓' : ''}</span>
      ${hidden ? `<button class="gm-btn gold sm" onclick="opener.tournamentRevealSecret(${i})">🔓 Aufdecken</button>` : ''}
    </div>`;
  }).join('');
  const naechste = tournament ? tournamentNextGameIndex() : -1;
  const gmHtml = `<!DOCTYPE html>
<html><head><meta charset="UTF-8">
<meta name="color-scheme" content="dark">
<link href="${FONT_BASE}inter_bebas-neue-015060.css" rel="stylesheet">
<style>${GM_SHARED_CSS}</style></head><body>
  ${gmHeaderHtml('Gamemaster', tournament ? `Turnier · ${escapeHtml(tournament.name)}` : 'Turnier')}
  <div class="gm-body">
  <div class="gm-main">
  ${tournament
    ? `<div class="panel"><div class="panel-head"><span>📋 Spielplan</span></div>${rows || '<div class="hint-line">Noch keine Spiele geplant.</div>'}</div>`
    : `<div class="hint-line">Noch kein Turnier angelegt.</div>`}
  </div>
  <div class="gm-side">${gmNotesPanelHtml()}</div>
  </div>
  <div class="gm-actions">
    ${naechste >= 0 ? `<button class="gm-btn gold" onclick="opener.tournamentStartNext()">▶ Nächstes Spiel starten</button>` : ''}
    ${tournament ? `<button class="gm-btn blue" onclick="opener.tournamentCheckData()">📦 Nächste Spieldaten überprüfen</button>` : ''}
    ${tournament ? `<button class="gm-btn gray" onclick="opener.tournamentShowBoard()">📊 Turnierstand anzeigen</button>` : ''}
    <button class="gm-btn gray" onclick="opener.gmBackToMenu()">🏠 Zum Menü</button>
  </div>
</body></html>`;
  commitGamemasterHtml(gmHtml);
}
function updateGamemaster() {
  // Spielstand sichern (js/resume.js) - fast jeder Spielschritt kommt hier vorbei.
  if (typeof resumeSaveSoon === 'function') resumeSaveSoon();
  updateGMBar();
  if (!gamemasterWin || gamemasterWin.closed) return;
  if (gmActiveOverlay()) return updateGamemasterOverlay();
  /* Steht das Menue, laeuft keine Show - egal, welche Flags noch gesetzt sind.
     Muss vor den Spiel-Flags stehen, damit das Panel nach "Beenden" nicht auf
     der Steuerung der beendeten Show haengen bleibt (updateGamemasterMenu). */
  if (screenActive('menu-screen')) return updateGamemasterMenu();
  /* Bewusst VOR den Spiel-Flags: der Turnierstand wird zwischen zwei Shows
     gezeigt, und ob das Flag der eben beendeten Show schon zurueckgesetzt ist,
     haengt daran, wie sie geendet hat (regulaer, abgebrochen, per Undo). Steht
     dieser Screen, gehoert das Panel ihm - sonst stuende der Host vor der
     Steuerung eines Spiels, das gar nicht mehr laeuft. */
  if (screenActive('tournament-board-screen')) return updateGamemasterTournamentBoard();
  if (wwmState.active) return updateGamemasterWwm();
  if (wwdsState.active) return updateGamemasterWwds();
  if (jeopardyState.active) return updateGamemasterJeopardy();
  if (ddfState.active) return updateGamemasterDdf();
  if (pihState.active) return updateGamemasterPih();
  if (tpState.active) return updateGamemasterTp();
  if (juryState.active) return updateGamemasterJury();
  if (idtState.active) return updateGamemasterIdt();
  if (kofState.active) return updateGamemasterKof();
  if (kamState.active) return updateGamemasterKam();
  { const g = partieLaeuft(); if (g) return g.gm(); }
  /* DDF und PIH enden auf ihrem eigenen Screen und schalten dabei active
     aus. Ohne diese Zeilen fand das GM-Fenster danach nicht mehr zu ihnen
     und blieb auf "Weiter ->" stehen - der Knopf rief das Spielende ein
     zweites Mal auf. */
  if (screenActive('ddf-screen')) return updateGamemasterDdf();
  if (screenActive('pih-screen')) return updateGamemasterPih();
  if (screenActive('tp-screen')) return updateGamemasterTp();
  if (screenActive('jury-screen')) return updateGamemasterJury();
  if (screenActive('idt-screen')) return updateGamemasterIdt();
  if (screenActive('kof-screen')) return updateGamemasterKof();
  if (screenActive('kam-screen')) return updateGamemasterKam();
  { const g = partieLaeuft(true); if (g) return g.gm(); }
  if (feudTieChoice && !gmActiveOverlay()) return updateGamemasterFeudTie();
  if (finaleState.active) return updateGamemasterFinale();
  if (screenActive('tournament-screen')) return updateGamemasterTournament();
  // Ohne diesen Zweig bleibt das GM-Fenster am Spielende auf dem letzten Stand
  // stehen: alle Modus-Flags sind aus, und der Feud-Fallback unten steigt bei
  // fehlender Frage wortlos aus - der Host kam nicht mehr zurück ins Menü.
  if (screenActive('result-screen')) return updateGamemasterResult();
  const q = state.roundQuestions[state.currentRound];
  if (!q) return;

  /* Lage auf einen Blick: je Team Name, Stand und Strikes in einer Karte,
     das Team am Zug hervorgehoben, daneben der Rundentopf. Vorher standen
     "Am Zug", die Strike-Kaestchen und der Stand an drei Stellen verteilt,
     der Stand fehlte ganz. */
  const teamsHtml = state.teamNames.map((name, i) => {
    const am = !state.allOut && state.currentTeam === i;
    const dots = [0,1,2].map(j => `<span class="ff-pip ${j < state.teamStrikes[i] ? 'on' : ''}">✕</span>`).join('');
    return `<div class="score-card ff-team ${am ? 'active' : ''}">
      <div class="ff-team-head"><span class="score-name">${escapeHtml(name)}</span>${am ? '<span class="ff-turn">Am Zug</span>' : ''}</div>
      <div class="ff-team-row"><span class="score-val">${Number(state.scores[i]) || 0}</span><span class="ff-pips">${dots}</span></div>
    </div>`;
  }).join('') + `<div class="score-card ff-pot">
      <div class="ff-team-head"><span class="score-name">Rundenpunkte</span></div>
      <div class="ff-team-row"><span class="score-val">${Number(state.roundPoints) || 0}</span></div>
    </div>`;

  /* Verlauf (Ansatz 5, von David gewaehlt 2026-10-14; loest die
     "Jetzt"-Karte aus 7c113b4 ab): statt zu raten, was als Naechstes dran
     ist, steht da, was in der Runde passiert ist. Die Liste ist
     column-reverse und wird umgekehrt ausgegeben: sie liest sich von oben
     nach unten in Zeitfolge, und beim Ueberlaufen bleibt der neueste
     Eintrag unten sichtbar, ohne dass jemand scrollen muss. */
  /** @param {FeudLogEintrag} e */
  const logZeile = (e) => `<div class="ff-ev ${e.art}"><span class="ff-ev-zeit">${escapeHtml(e.zeit)}</span><span class="ff-ev-text">${escapeHtml(e.text)}</span>${e.pts ? `<span class="ff-ev-pts">${escapeHtml(e.pts)}</span>` : ''}</div>`;
  const logLeer = `<div class="ff-ev grau"><span class="ff-ev-text">${state.questionRevealed ? 'Noch nichts passiert.' : 'Frage anklicken – sie erscheint auf der Leinwand, der Buzzer wird scharf.'}</span></div>`;
  const logHtml = `<div class="panel ff-log">
    <span class="ff-label">Verlauf dieser Runde</span>
    <div class="ff-log-list">${feudLog.length ? feudLog.slice().reverse().map(logZeile).join('') : logLeer}</div>
  </div>`;
  const logMiniHtml = `<div class="panel ff-log-mini">
    <span class="ff-label">Zuletzt</span>
    ${feudLog.length ? feudLog.slice(-2).map(logZeile).join('') : logLeer}
  </div>`;

  const feudPresenceCount = feudBuzzer.presence.length;
  const feudPresenceRows = feudBuzzer.presence.length
    ? feudBuzzer.presence.map(p => `<div class="pr-row" style="flex-wrap:wrap;gap:6px;"><span class="pr-dot"></span>${playerAvatarHtml(p)}<span style="flex:1;">${escapeHtml(p.name)}</span>${playerTeamButtonsHtml(p, state.teamNames, 'opener.')}</div>`).join('')
    : `<div class="pr-empty">Noch niemand verbunden</div>`;
  const feudConnChip = feudBuzzer.connected
    ? `<span class="chip chip-ok">● Server verbunden</span>`
    : `<span class="chip chip-bad">● Offline</span>`;
  const feudConnectPanel = `
    <details class="panel">
      <summary class="panel-head">
        <span>👥 Verbunden</span>
        <span class="badge">${feudPresenceCount}</span>
        <span class="car">▸</span>
      </summary>
      <div class="pr-list" style="margin-top:8px;">${feudPresenceRows}</div>
      <div class="panel-row">
        <button class="gm-btn gray sm" onclick="opener.toggleJeopardyQR()">${document.getElementById('qr-overlay') ? '✕ QR schließen' : '📱 QR-Code'}</button>
        <button class="gm-btn gray sm" onclick="opener.popOutQR()">🗗 QR als Fenster</button>
        <button class="gm-btn gray sm" onclick="opener.feudBuzzToggleHidden();opener.updateGamemaster();">${feudBuzzer.hidden ? '👁 Anzeige einblenden' : '🙈 Anzeige ausblenden'}</button>
      </div>
    </details>`;
  const feudBuzzPanel = `
    <details class="panel" ${feudBuzzer.results.length ? 'open' : ''}>
      <summary class="panel-head"><span>🔔 Buzzer-Duell</span>${feudConnChip}<span class="car">▸</span></summary>
      <div style="margin-top:8px;">
      ${feudBuzzer.results.length
        ? feudBuzzer.results.map((r,idx) => `<div class="pr-row buzz-row ${idx===0?'first':''}"><span class="pr-rank">${idx+1}.</span>${escapeHtml(r.name)}<span class="buzz-time">${r.t.toFixed(2)}s</span></div>`).join('')
        : `<div class="hint-line">🔔 Buzzer ${feudBuzzer.armed?'scharf — warte auf Buzz…':'aus'}</div>`}
      <div class="panel-row" style="margin-top:8px;">
        ${state.teamNames.map((name,i) => `<button class="gm-btn gray sm" onclick="opener.feudSetStartTeam(${i})">→ ${escapeHtml(name)} beginnt</button>`).join('')}
      </div>
      </div>
    </details>`;

  const controlsHtml = `
    ${!state.allOut ? `<button class="gm-btn red" onclick="opener.addStrike()">Strike</button>` : ''}
    ${!state.allOut ? `<button class="gm-btn gray" onclick="opener.switchTeam();opener.updateActiveTeam();opener.updateGamemaster();">Team wechseln</button>` : ''}
    <button class="gm-btn gray" onclick="opener.revealAll()">Alle aufdecken</button>
    <button class="gm-btn orange" onclick="opener.undoLast()">↩ Undo</button>
    <button class="gm-btn gold" onclick="opener.nextRound()">Nächste Runde</button>`;

  const gmHtml = `<!DOCTYPE html>
<html><head><meta charset="UTF-8">
<meta name="color-scheme" content="dark">
<link href="${FONT_BASE}inter_bebas-neue-015060.css" rel="stylesheet">
<style>${GM_SHARED_CSS}
  .ff-teams{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;}
  .ff-team,.ff-pot{display:flex;flex-direction:column;gap:6px;padding:10px 14px;}
  .ff-pot{border-style:dashed;}
  .ff-team-head{display:flex;align-items:center;justify-content:space-between;gap:6px;min-height:1.2rem;}
  .ff-team-row{display:flex;align-items:center;justify-content:space-between;gap:8px;}
  .ff-team .score-val{color:#fff;}
  .ff-team.active .score-val,.ff-pot .score-val{color:#FFD23F;}
  .ff-team.active .score-name{color:#FFD23F;}
  .ff-turn{font-size:.58rem;font-weight:800;letter-spacing:1px;text-transform:uppercase;padding:2px 8px;border-radius:99px;background:#FFD23F;color:var(--on-accent,#1a1200);white-space:nowrap;}
  .ff-pips{display:flex;gap:5px;}
  .ff-pip{display:inline-flex;align-items:center;justify-content:center;width:1.5rem;height:1.5rem;border-radius:50%;font-size:.7rem;font-weight:900;background:rgba(255,255,255,.04);border:2px solid rgba(255,255,255,.12);color:rgba(255,255,255,.15);transition:all .25s ease;}
  .ff-pip.on{background:radial-gradient(circle, rgba(232,69,60,.35), rgba(198,40,40,.45));border-color:#E8453C;color:#FF6B6B;box-shadow:0 0 10px rgba(232,69,60,.25);}
  .ff-q{cursor:pointer;padding:14px 18px;}
  .ff-label{display:block;font-size:.62rem;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:rgba(255,255,255,.45);margin-bottom:4px;}
  /* Verlauf */
  .ff-log,.ff-log-mini{padding:12px 16px;display:flex;flex-direction:column;}
  .ff-log-list{display:flex;flex-direction:column-reverse;overflow-y:auto;min-height:0;}
  .ff-ev{display:flex;align-items:baseline;gap:10px;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.06);font-size:.85rem;font-weight:600;line-height:1.35;}
  .ff-ev-zeit{font-family:monospace;font-size:.72rem;color:rgba(255,255,255,.4);flex-shrink:0;}
  .ff-ev-text{flex:1;min-width:0;}
  .ff-ev-pts{font-weight:800;color:#4ADE80;}
  .ff-ev.gold .ff-ev-text{color:#FFD23F;}
  .ff-ev.rot .ff-ev-text{color:#FF8A80;}
  .ff-ev.grau .ff-ev-text{color:rgba(255,255,255,.55);}
  .ff-log{display:none;}
  /* Ab 760 px: Teamleiste ueber die ganze Breite, links Frage + Antworten,
     rechts der Verlauf (fuellt die Hoehe), die Panels darunter. Darunter
     (Gamepad-Handy) steht statt des Verlaufs "Zuletzt" mit zwei Eintraegen
     ganz oben. */
  @media (min-width: 760px) {
    .gm-body.ff-body{grid-template-columns:minmax(0,1.5fr) minmax(300px,1fr);grid-template-rows:auto minmax(0,1fr);align-items:stretch;}
    .ff-body>.ff-teams{grid-column:1/-1;}
    .ff-log-mini{display:none;}
    .ff-log{display:flex;flex:1 1 12rem;min-height:12rem;}
    .ff-body .gm-side{min-height:0;}
  }
  /* Grosses Fenster: die Antworten fuellen die Hoehe (vorher blieb die untere
     Haelfte leer, 08b1425). */
  @media (min-width: 1200px) {
    .ff-body .gm-main{min-height:0;}
    .ff-body .answer-list{flex:1;display:grid;grid-auto-rows:minmax(3rem,1fr);}
    .ff-body .answer{font-size:1.2rem;gap:16px;}
    .ff-ev{font-size:.95rem;padding:10px 0;}
  }
</style></head><body>
  ${gmHeaderHtml('Gamemaster', `Family Feud · Runde ${state.currentRound+1} / ${state.roundQuestions.length}`)}
  <div class="gm-body ff-body">
  ${logMiniHtml}
  <div class="ff-teams">${teamsHtml}</div>
  <div class="gm-main">
  <div class="panel ff-q" onclick="opener.revealQuestion()">
    <span class="ff-label">Frage ${state.currentRound+1} von ${state.roundQuestions.length}</span>
    <div class="question">${escapeHtml(q.question)}</div>
  </div>
  ${qNoteHtml(q.note)}
  <div class="ff-label">Antworten · anklicken zum Aufdecken</div>
  <div class="answer-list">
  ${q.answers.map((a,i) => `<div class="answer ${state.revealed[i]?'shown':'hidden'}" ${!state.revealed[i] ? `onclick="opener.revealAnswer(${i})"` : ''}>
    <span><span class="num">${i+1}.</span> <span class="text">${escapeHtml(a.text)}</span></span>
    <span class="pts">${Number(a.points) || 0}</span>
  </div>`).join('')}
  </div>
  ${mediaControlButtonsHtml(q.media, 'feudToggleMedia')}
  </div>
  <div class="gm-side">
  ${logHtml}
  ${feudBuzzPanel}
  ${feudConnectPanel}
  <details class="panel">
    <summary class="panel-head"><span>📜 Reihenfolge</span><span class="car">▸</span></summary>
    <div class="order-list">
    ${state.roundQuestions.map((rq,i) => `<div class="order-item ${i===state.currentRound?'current':(i<state.currentRound?'done':'')}">
      <span class="order-num">${i+1}.</span> <span>${escapeHtml(rq.question)}</span>
    </div>`).join('')}
    </div>
  </details>
  ${gmNotesPanelHtml()}
  </div>
  </div>
  <div class="gm-actions">${controlsHtml}</div>
</body></html>`;
  commitGamemasterHtml(gmHtml);
}

function updateGamemasterFinale() {
  if (finaleState.phase === 'reveal') { updateGamemasterFinaleReveal(); return; }
  const q = finaleState.questions[finaleState.currentQ];
  if (!q) return;
  const ti = finaleState.teams[finaleState.currentTeamIdx];

  const scoresHtml = finaleState.teams.map((t, idx) => `
    <span style="color:${idx===finaleState.currentTeamIdx?'#FFD23F':'rgba(255,255,255,.4)'};font-weight:700;">
      ${escapeHtml(state.teamNames[t])}: ${finaleState.scores[idx]}
    </span>`).join(' · ');

  const otherIdx = finaleState.currentTeamIdx === 0 ? 1 : 0;
  const otherAnswer = finaleState.teamAnswers[otherIdx] != null ? finaleState.teamAnswers[otherIdx][finaleState.currentQ] : undefined;

  const answersHtml = q.answers.map((a, i) => {
    const taken = otherAnswer === i;
    if (taken) return `
      <div class="answer" style="background:rgba(100,100,100,.1);border:1px solid rgba(100,100,100,.2);opacity:.4;cursor:default;">
        <span><span class="num">${i+1}.</span> <span class="text">${escapeHtml(a.text)}</span> <span style="font-size:.7rem;color:rgba(255,255,255,.3);margin-left:6px;">(vergeben)</span></span>
        <span class="pts" style="color:rgba(255,215,0,.3);">${Number(a.points) || 0}</span>
      </div>`;
    return `
      <div class="answer hidden" style="cursor:pointer" onclick="opener.finalePickAnswer(${i})">
        <span><span class="num">${i+1}.</span> <span class="text">${escapeHtml(a.text)}</span></span>
        <span class="pts">${Number(a.points) || 0}</span>
      </div>`;
  }).join('');

  const gmHtml = `<!DOCTYPE html>
<html><head><meta charset="UTF-8">
<meta name="color-scheme" content="dark">
<link href="${FONT_BASE}inter_bebas-neue-015060.css" rel="stylesheet">
<style>${GM_SHARED_CSS}</style></head><body>
  ${gmHeaderHtml('Gamemaster', `Finale · Frage ${finaleState.currentQ+1} / ${finaleState.questions.length}`)}
  <div class="gm-body">
  <div class="gm-main">
  <div class="active-team-label">Am Zug: ${escapeHtml(state.teamNames[ti])}</div>
  <div style="font-size:.85rem;">${scoresHtml}</div>
  <div class="question">${escapeHtml(q.question)}</div>
  <div class="answer-list">${answersHtml}</div>
  </div>
  <div class="gm-side">${gmNotesPanelHtml()}</div>
  </div>
  <div class="gm-actions">
    <button class="gm-btn red" onclick="opener.finaleMarkMiss()">Nicht auf dem Board</button>
    ${finaleUndoStack.length ? `<button class="gm-btn orange" onclick="opener.finaleUndo()">↩ Undo</button>` : ''}
  </div>
</body></html>`;
  commitGamemasterHtml(gmHtml);
}

function updateGamemasterFinaleReveal() {
  const q = finaleState.questions[finaleState.revealQ];
  if (!q) return;
  const qi = finaleState.revealQ;
  const team1Ans = finaleState.teamAnswers[0][qi];
  const team2Ans = finaleState.teamAnswers[1][qi];
  const team1Text = escapeHtml(team1Ans >= 0 ? q.answers[team1Ans].text : 'Nicht auf dem Board');
  const team2Text = escapeHtml(team2Ans >= 0 ? q.answers[team2Ans].text : 'Nicht auf dem Board');
  const team1Pts = team1Ans >= 0 ? (Number(q.answers[team1Ans].points) || 0) : 0;
  const team2Pts = team2Ans >= 0 ? (Number(q.answers[team2Ans].points) || 0) : 0;

  const scoresHtml = finaleState.teams.map((t, idx) => `
    <span style="color:#FFD23F;font-weight:700;">
      ${escapeHtml(state.teamNames[t])}: ${finaleState.scores[idx]}
    </span>`).join(' · ');

  const gmHtml = `<!DOCTYPE html>
<html><head><meta charset="UTF-8">
<meta name="color-scheme" content="dark">
<link href="${FONT_BASE}inter_bebas-neue-015060.css" rel="stylesheet">
<style>${GM_SHARED_CSS}
  .team-result{padding:10px 14px;border-radius:8px;font-weight:600;font-size:.9rem;display:flex;justify-content:space-between;align-items:center;}
</style></head><body>
  ${gmHeaderHtml('Gamemaster', `Auflösung · Frage ${qi+1} / ${finaleState.questions.length}`)}
  <div class="gm-body">
  <div class="gm-main">
  <div style="font-size:.85rem;">${scoresHtml}</div>
  <div class="question">${escapeHtml(q.question)}</div>
  <div class="team-result" style="background:rgba(${team1Ans>=0?'34,197,94':'232,69,60'},.1);border:1px solid rgba(${team1Ans>=0?'34,197,94':'232,69,60'},.3);">
    <span>${escapeHtml(state.teamNames[finaleState.teams[0]])}: <strong>${team1Text}</strong></span>
    <span style="color:#FFD23F;font-weight:700;">${team1Pts} Pkt</span>
  </div>
  <div class="team-result" style="background:rgba(${team2Ans>=0?'34,197,94':'232,69,60'},.1);border:1px solid rgba(${team2Ans>=0?'34,197,94':'232,69,60'},.3);">
    <span>${escapeHtml(state.teamNames[finaleState.teams[1]])}: <strong>${team2Text}</strong></span>
    <span style="color:#FFD23F;font-weight:700;">${team2Pts} Pkt</span>
  </div>
  </div>
  <div class="gm-side">${gmNotesPanelHtml()}</div>
  </div>
  <div class="gm-actions">
    <button class="gm-btn gold" onclick="opener.finaleNextReveal()">Nächste Frage</button>
  </div>
</body></html>`;
  commitGamemasterHtml(gmHtml);
}

function updateGamemasterJeopardy() {
  const teamColors = [['#E8453C','#C62828'],['#3B82F6','#1D4ED8'],['#22C55E','#16a34a']];
  const scoresHtml = jeopardyState.teamNames.map((name, i) => `
    <div class="score-card" style="border-left:4px solid ${teamColors[i][0]};">
      <div class="score-name">${escapeHtml(name)}</div>
      <div class="score-val">${jeopardyState.scores[i]}</div>
    </div>`).join('');

  // ── Verbunden-Panel (Presence) + Steuerung — immer sichtbar, unabhängig vom Frage-Status ──
  const presenceCount = jeopardyBuzzer.presence.length;
  const presenceRows = jeopardyBuzzer.presence.length
    ? jeopardyBuzzer.presence.map(p => `<div class="pr-row" style="flex-wrap:wrap;gap:6px;"><span class="pr-dot"></span>${playerAvatarHtml(p)}<span style="flex:1;">${escapeHtml(p.name)}</span>${playerTeamButtonsHtml(p, jeopardyState.teamNames, 'opener.')}</div>`).join('')
    : `<div class="pr-empty">Noch niemand verbunden</div>`;
  const connChip = jeopardyBuzzer.connected
    ? `<span class="chip chip-ok">● Server verbunden</span>`
    : `<span class="chip chip-bad">● Offline</span>`;
  const connectPanel = `
    <details class="panel">
      <summary class="panel-head">
        <span>👥 Verbunden</span>
        <span class="badge">${presenceCount}</span>
        <span class="car">▸</span>
      </summary>
      <div class="pr-list" style="margin-top:8px;">${presenceRows}</div>
      <div class="panel-row">
        <button class="gm-btn gray sm" onclick="opener.toggleJeopardyQR()">${document.getElementById('qr-overlay') ? '✕ QR schließen' : '📱 QR-Code'}</button>
        <button class="gm-btn gray sm" onclick="opener.popOutQR()">🗗 QR als Fenster</button>
        <button class="gm-btn gray sm" onclick="opener.jeopardyBuzzToggleHidden();opener.updateGamemaster();">${jeopardyBuzzer.hidden ? '👁 Anzeige einblenden' : '🙈 Anzeige ausblenden'}</button>
      </div>
    </details>`;

  let body;
  let sideHtml;
  let controlsHtml;
  if (jeopardyState.currentClue && jeopardyState.ddPending) {
    // Daily Double — private warning before it pops on the main screen
    body = `
      <div class="round-label warn">⚠ Achtung — Daily Double</div>
      <div class="scores-row">${scoresHtml}</div>
      <div class="dd-card">
        <div class="dd-title">★ DAILY DOUBLE ★</div>
        <div class="dd-sub">Dieses Feld ist das versteckte Daily Double.<br>
          Nur das Team, das es gewählt hat, darf antworten — es gibt <b>doppelte Punkte</b>
          (${jeopardyCellValue(jeopardyState.currentClue.col, jeopardyState.currentClue.row) * 2}), bei falscher Antwort
          −${Math.round(jeopardyCellValue(jeopardyState.currentClue.col, jeopardyState.currentClue.row) / 2)}.</div>
        <div class="dd-sub" style="margin-top:10px;">Welches Team hat das Feld gewählt?</div>
        <div class="btn-grid" style="margin-top:6px;">
          ${jeopardyState.teamNames.map((name, i) => `
            <button class="gm-btn" style="background:${jeopardyState.ddTeam === i
                ? `linear-gradient(180deg,${teamColors[i][0]},${teamColors[i][1]})`
                : 'rgba(255,255,255,.06)'};color:#fff;border:1px solid ${teamColors[i][0]};"
              onclick="opener.jeopardySetDdTeam(${i})">${jeopardyState.ddTeam === i ? '✓ ' : ''}${escapeHtml(name)}</button>`).join('')}
        </div>
      </div>`;
    sideHtml = connectPanel;
    controlsHtml = `
        ${jeopardyState.ddTeam === null
          ? `<span class="hint-line">Erst das Team wählen, dann ansagen.</span>`
          : `<button class="gm-btn gold" onclick="opener.jeopardyAnnounceDaily()">★ Ansagen &amp; Frage aufdecken</button>`}
        <button class="gm-btn orange" onclick="opener.jeopardyUndo()">↩ Undo</button>`;
  } else if (jeopardyState.currentClue) {
    // Clue control view
    const { col, row } = jeopardyState.currentClue;
    const cat = jBoard()[col];
    const clue = cat.clues[row];
    const val = jeopardyClueValue();
    const minus = jeopardyDeductValue();
    const ddBadge = jeopardyState.currentIsDaily ? ` <span class="dd-inline">★ DAILY DOUBLE</span>` : '';
    // Automatische Wertung: das Team des ersten Buzzers ist aus der Lobby bekannt.
    // Beim Daily Double wird nicht gebuzzert - dort zählt nur das wählende Team.
    const buzzTeam = jeopardyState.currentIsDaily ? null : jeopardyBuzzTeam();
    const buzzName = buzzTeam !== null && jeopardyBuzzer.results[0] ? jeopardyBuzzer.results[0].name : '';
    // Eine Zeile pro Team: Name, Punktestand und beide Knöpfe an einem Ort.
    // Beim Daily Double bleibt nur das wählende Team übrig - so können die
    // Punkte gar nicht erst beim falschen Team landen.
    // Wer gebuzzert hat, steht oben und ist hervorgehoben; sein Minus-Knopf
    // öffnet den Buzzer gleich wieder für die anderen.
    const wertbar = jeopardyState.teamNames
      .map((name, i) => ({ name, i }))
      .filter(t => jeopardyTeamMayAnswer(t.i))
      .sort((a, b) => Number(b.i === buzzTeam) - Number(a.i === buzzTeam));
    /* Bei Schätzfrage und Einzelantwort schließt ein Plus die Frage NICHT -
       zwei Teams dürfen gleich nah dranliegen und beide Punkte bekommen. Wer
       schon gewertet wurde, bekommt statt des Knopfs ein Häkchen; sonst
       klickt der Host im Eifer zweimal und zahlt doppelt. */
    const getipptScore = jeopardyOhneBuzzer(clue);
    const scoreRows = `<div class="score-rows">${wertbar.map(({ name, i }) => {
      const dran = i === buzzTeam;
      const schon = getipptScore && jeopardyState.scoredTeams.includes(i);
      return `
      <div class="score-row${dran ? ' buzzed' : ''}" style="--team:${teamColors[i][0]};">
        <span class="sr-name">${escapeHtml(name)}</span>
        <span class="sr-val">${jeopardyState.scores[i]}</span>
        ${dran ? `<span class="sr-buzz">🔔 ${escapeHtml(buzzName)}</span>` : ''}
        <span class="sr-gap"></span>
        <span class="sr-btns">
          ${schon
            ? `<span class="hint-ok">✓ +${val}</span>`
            : `<button class="sr-btn plus" onclick="opener.jeopardyScore(${i})">+${val}</button>`}
          <button class="sr-btn minus" onclick="opener.${dran ? `jeopardyWrongReopen(${i})` : `jeopardyDeduct(${i})`}">−${minus}</button>
        </span>
      </div>`;
    }).join('')}</div>`;
    const staged = clue.staged && clue.stageImg;
    let stageBtn = '';
    if (staged){
      const g = jeopardyStageGrid(clue);
      const done = jeopardyState.stageRevealed.length;
      stageBtn = done < g.total
        ? `<button class="gm-btn gold" onclick="opener.jeopardyStageReveal()">🧩 Feld aufdecken (${done}/${g.total})</button>`
        : `<span class="hint-ok">✓ Bild komplett aufgedeckt</span>`;
    }
    const series = clue.series && jeopardySeriesImgs(clue).length > 0;
    let seriesBtn = '';
    if (series){
      const total = jeopardySeriesImgs(clue).length;
      const done = jeopardyState.seriesRevealed;
      seriesBtn = done < total
        ? `<button class="gm-btn gold" onclick="opener.jeopardySeriesReveal()">🎴 Nächstes Bild (${done}/${total})</button>`
        : `<span class="hint-ok">✓ Alle Bilder aufgedeckt</span>`;
    }
    const steps = clue.steps && jeopardyStepItems(clue).length > 0;
    let stepsBtn = '';
    if (steps){
      const total = jeopardyStepItems(clue).length;
      const done = jeopardyState.stepsRevealed;
      stepsBtn = done < total
        ? `<button class="gm-btn gold" onclick="opener.jeopardyStepsReveal()">📜 Nächster Schritt (${done}/${total})</button>`
        : `<span class="hint-ok">✓ Alle Schritte eingeblendet</span>`;
    }
    // Der Host liest den naechsten Schritt vor, bevor er ihn zeigt - deshalb
    // steht die ganze Folge hier im Panel, nicht nur auf der Leinwand.
    const stepsPreview = steps
      ? `<div class="info-card" style="text-align:left;">${jeopardyStepItems(clue).map((it,i) =>
          `<div style="opacity:${i < jeopardyState.stepsRevealed ? '1' : '.45'};">${i+1}. ${it.text ? escapeHtml(it.text) : ''}${it.img ? ' 🖼' : ''}</div>`).join('')}</div>`
      : '';
    const media = [
      clue.qImg ? `<span class="tag tag-blue">${jeopardyIstVideo(clue.qImg) ? '🎬 Frage-Video' : '🖼 Frage-Bild'}</span>` : '',
      steps ? `<span class="tag tag-gold">📜 Nacheinander (${jeopardyStepItems(clue).length})</span>` : '',
      staged ? '<span class="tag tag-gold">🧩 Staffel-Bild</span>' : '',
      series ? `<span class="tag tag-gold">🎴 Bilder-Reihe (${jeopardySeriesImgs(clue).length})</span>` : '',
      jeopardyIstStrahl(clue) ? `<span class="tag tag-gold">📏 Zahlenstrahl (${jeopardyStrahlDinge(clue).length})</span>` : '',
      clue.aImg ? `<span class="tag tag-green">${jeopardyIstVideo(clue.aImg) ? '🎬 Lösungs-Video' : '🖼 Lösungs-Bild'}</span>` : '',
      clue.sound ? '<span class="tag tag-purple">🔊 Sound</span>' : '',
    ].filter(Boolean).join(' ');
    const soundBtn = clue.sound
      ? (jeopardySoundPlaying()
          ? `<button class="gm-btn purple" onclick="opener.jeopardyStopSound()">⏹ Sound stoppen</button>`
          : `<button class="gm-btn purple" onclick="opener.jeopardyPlaySound()">🔊 Sound abspielen</button>`)
      : '';
    const excludedTag = jeopardyBuzzer.excluded.length
      ? `<div class="excl-tag">🚫 Gesperrt: ${jeopardyBuzzer.excluded.map(escapeHtml).join(', ')}</div>` : '';
    /* Zahlenstrahl: das Panel ist hier das Ersatzhandy. Es zeigt die Reihe
       mit den Lücken als Knöpfe - hängt ein Handy oder hat ein Team gar
       keines, legt der Host an seiner Stelle, ohne dass die Runde steht. */
    const strahl = jeopardyIstStrahl(clue) ? jeopardyState.strahl : null;
    let strahlPanel = '';
    if (strahl){
      const dinge = jeopardyStrahlDinge(clue);
      /* Was jedes Team in diesem Zahlenstrahl schon auf dem Konto hat. Seit
         2026-10-31 wird je richtig eingeordnetem Ding sofort gutgeschrieben
         (STRAHL_PUNKTE) - der Host muss am Ende nichts mehr verteilen. */
      const strahlKonto = jeopardyState.teamNames
        .map((n, i) => jeopardyStrahlPunkte(i) ? `<b>${escapeHtml(n || ('Team ' + (i+1)))} +${jeopardyStrahlPunkte(i)}</b>` : '')
        .filter(Boolean).join(' · ');
      const zugName = strahl.spieler ? strahl.spieler.name : 'niemand verbunden';
      // Die Reihe liest sich wie auf der Leinwand: Kachel, Luecke, Kachel.
      // Die Luecke ist ein schmaler Schlitz, keine Beschriftung - sonst ist
      // die Zeile bei sechs Dingen breiter als das Fenster.
      const luecke = (p) => `<button class="strahl-luecke" title="Hier einordnen" onclick="opener.jeopardyStrahlPlatz(${p},'Host')">+</button>`;
      const reiheHtml = strahl.reihe.map((i, p) => `
        ${strahl.fertig ? '' : luecke(p)}
        <span class="strahl-chip${strahl.letzter && strahl.letzter.idx === i ? (strahl.letzter.richtig ? ' richtig' : ' falsch') : ''}">${
          dinge[i].img ? `<img src="${safeSrc(dinge[i].img)}" alt="">` : ''
        }<b>${escapeHtml(dinge[i].text)}</b><i>${escapeHtml(jeopardyStrahlWert(dinge[i].wert, clue))}</i></span>`).join('');
      const stand = strahl.fertig
        ? (strahlKonto
            ? `Reihe komplett — ${strahlKonto}. <b>Schon gutgeschrieben</b>, die Plus-Knöpfe unten sind hier nicht nötig.`
            : `Reihe komplett — <b>kein Ding</b> richtig eingeordnet, also keine Punkte.`)
        : `Einzuordnen: ${strahl.offen.length && dinge[strahl.offen[0]].img
             ? `<img class="su-mini" src="${safeSrc(dinge[strahl.offen[0]].img)}" alt="">` : ''}<b>${
             strahl.offen.length ? escapeHtml(dinge[strahl.offen[0]].text) : '—'}</b>
           · am Zug: <b>${escapeHtml(jeopardyState.teamNames[strahl.team] || ('Team ' + (strahl.team+1)))}</b>
           (${escapeHtml(zugName)})`;
      /* Der letzte Zug mit Urteil zum Umstellen. Die Seite hat ihn schon
         bewertet (sie kennt die Werte) - der angeklickte Knopf zeigt, wie es
         gerade zaehlt, der andere stellt um. Warum es den Knopf gibt, steht
         bei jeopardyStrahlUrteil: an einem einzigen "falsch" haengt die
         Wertung der ganzen Reihe, und Undo nimmt den Zug selbst zurueck. */
      const l = strahl.letzter;
      const urteilHtml = !l ? '' : `
        <div class="strahl-urteil">
          <span class="su-txt">${dinge[l.idx].img
              ? `<img class="su-mini" src="${safeSrc(dinge[l.idx].img)}" alt="">` : ''}<b>${escapeHtml(dinge[l.idx].text)}</b>${
            l.wer ? ` von ${escapeHtml(l.wer)}` : ''} — ${l.richtig ? 'richtig' : 'falsch'}${
            l.vomHost ? ', von dir gesetzt' : ''}</span>
          <button class="su-btn gut${l.richtig ? ' an' : ''}" onclick="opener.jeopardyStrahlUrteil(true)" title="Diesen Zug als richtig zählen">✓ richtig</button>
          <button class="su-btn schlecht${l.richtig ? '' : ' an'}" onclick="opener.jeopardyStrahlUrteil(false)" title="Diesen Zug als falsch zählen">✗ falsch</button>
        </div>`;
      strahlPanel = `<div class="panel fit strahl-panel">
        <div class="panel-head"><span>📏 Zahlenstrahl — klein ➜ groß</span><span class="badge">${strahl.reihe.length}/${strahl.reihe.length + strahl.offen.length}</span></div>
        <div class="strahl-reihe">${reiheHtml}${strahl.fertig ? '' : luecke(strahl.reihe.length)}</div>
        ${urteilHtml}
        <div class="hint-line">${stand}</div>
        ${!strahl.fertig && strahlKonto
          /* Eigene Zeile, kein <br> in der Zeile darueber: die traegt eine
             Briefmarke und bricht selbst schon um - "Bisher:" landete dann
             mitten im Satz (Screenshot 2026-10-31). */
          ? `<div class="hint-line">Bisher: ${strahlKonto} — je richtigem Ding <b>+${STRAHL_PUNKTE}</b>, sofort gutgeschrieben.</div>`
          : ''}
      </div>`;
    }
    // Schätzfrage/Einzelantwort: statt der Buzzer-Reihenfolge die Eingaben
    const getippt = jeopardyTyped(clue);
    const eingabeTitel = clue.single ? '📝 Antworten' : '📊 Schätzungen';
    const buzzHtml = getippt
      ? `<div class="panel">
          <div class="panel-head">
            <span>${eingabeTitel}</span>
            <span class="badge">${jeopardyEstimate.answers.length}</span>
          </div>
          <div class="answer-list est-list">${jeopardyEstimateListHtml()}</div>
          <div class="hint-line">${jeopardyEstimate.open
            ? 'Eingabe auf den Handys ist <b>offen</b>.'
            : 'Eingabe ist <b>geschlossen</b>.'}</div>
        </div>`
      : jeopardyBuzzer.results.length
      ? `<div class="panel">
          <div class="panel-head"><span>🔔 Buzzer-Reihenfolge</span></div>
          <div class="buzz-liste">${jeopardyBuzzer.results.map((r,idx)=>`<div class="pr-row buzz-row ${idx===0?'first':''}"><span class="pr-rank">${idx+1}.</span>${escapeHtml(r.name)}<span class="buzz-time">${r.t.toFixed(2)}s</span></div>`).join('')}</div>
          ${excludedTag}
        </div>`
      // Beim Zahlenstrahl steht der Stand im eigenen Panel darüber.
      : strahl
      ? ''
      : jeopardyState.currentIsDaily
      // Beim Daily Double wird nicht gebuzzert - ein Hinweis auf den Buzzer
      // wäre hier schlicht falsch.
      ? `<div class="hint-line">★ Daily Double — kein Buzzer, nur <b>${escapeHtml(jeopardyState.teamNames[jeopardyState.ddTeam] || '')}</b> antwortet ${connChip}</div>`
      // Kein connChip hier: der steht schon in der Kopfzeile (David,
      // 2026-10-30 - zweimal "Server verbunden" im selben Bild).
      : `<div class="hint-line">🔔 Buzzer ${jeopardyBuzzer.armed?'scharf — warte auf Buzz…':'aus'}${excludedTag}</div>`;
    const revealed = jeopardyState.questionRevealed;
    body = `
      <div class="round-label">${revealed ? 'Frage offen' : 'Frage verdeckt'} · ${escapeHtml(cat.name)} · ${val}${ddBadge}</div>
      ${revealed ? '' : `<div class="scores-row">${scoresHtml}</div>`}
      ${media?`<div class="media-row">${media}</div>`:''}
      <div class="clue-box">
        ${clue.q?`<div class="clue-q">${escapeHtml(clue.q)}</div>`:''}
        <div class="clue-a">Lösung: <strong>${escapeHtml(clue.a||'(nur Bild)')}</strong></div>
      </div>
      ${qNoteHtml(clue.note)}
      ${mediaControlButtonsHtml(clue.media, 'jeopardyToggleMedia')}
      ${!revealed ? `
        <div class="info-card">
          Frage ist noch <b>verdeckt</b> (nur du siehst sie oben).<br>${getippt
            ? `Auf den Handys steht das ${clue.single ? 'Textfeld' : 'Schätzfeld'} schon —
               <b>gesperrt</b>, mit Schloss. Beim Aufdecken geht es auf.`
            : jeopardyIstStrahl(clue)
            // Beim Zahlenstrahl geht auf den Handys vor dem Aufdecken nichts
            // auf: das erste Ding waere schon die halbe Loesung.
            ? `📏 Zahlenstrahl mit ${jeopardyStrahlDinge(clue).length} Dingen. Beim Aufdecken
               liegt das erste von allein, dann sind die Teams abwechselnd dran.`
            : 'Buzzer sind <b>live</b> — wer jetzt buzzert, wird 3&nbsp;Sek. gesperrt.'}
        </div>
      ` : `
        ${stepsPreview}
        ${(staged||series||steps||soundBtn)?`<div class="btn-grid">${stageBtn}${seriesBtn}${stepsBtn}${soundBtn}</div>`:''}
        ${strahlPanel}
        ${buzzHtml}
        ${scoreRows}
      `}`;
    /* Was zur Frage gehoert - Zahlenstrahl, Buzzer-Reihenfolge, Eingaben -
       steht in der Hauptspalte, nicht in der Nebenspalte. Dort war es auf
       280 px zusammengequetscht (David, 2026-10-30). Rechts bleibt nur, was
       mit der Frage nichts zu tun hat: wer verbunden ist. */
    sideHtml = connectPanel;
    controlsHtml = !revealed ? `
          <button class="gm-btn gold" onclick="opener.jeopardyRevealQuestion()">👁 Frage aufdecken</button>
          <button class="gm-btn gray" onclick="opener.jeopardySkip()">Überspringen</button>
          <button class="gm-btn orange" onclick="opener.jeopardyUndo()">↩ Undo</button>` : `
          <button class="gm-btn blue" onclick="opener.jeopardyToggleAnswer()">${jeopardyState.answerShown ? 'Lösung verbergen' : 'Lösung zeigen'}</button>
          ${getippt
            ? (jeopardyEstimate.open
                ? `<button class="gm-btn gray" onclick="opener.jeopardyEstimateClose()">${clue.single?'📝':'📊'} Eingabe schließen</button>`
                : `<button class="gm-btn gray" onclick="opener.jeopardyEstimateReopen()">${clue.single?'📝':'📊'} Eingabe neu öffnen</button>`)
            // Zahlenstrahl: kein Buzzer. Haengt ein Handy, reicht der Host
            // den Zug weiter - legen kann er in der Reihe darueber.
            : strahl
            ? (strahl.fertig ? '' : `<button class="gm-btn gray" onclick="opener.jeopardyStrahlWeiter()">📏 Zug überspringen</button>`)
            : jeopardyState.currentIsDaily
            // Kein "Buzzer neu" beim Daily Double: es hat nie jemand gebuzzert,
            // und ein zweiter Versuch für die anderen wäre gegen die Regel.
            ? ''
            // Zwei Knöpfe, weil es zwei verschiedene Lagen sind: nach einer
            // falschen Antwort bleibt der Erste draußen, nach einer Panne
            // (Fehlstart, verschluckter Buzz, versehentlich zu früh
            // aufgedeckt) darf niemand dafür büßen.
            : `<button class="gm-btn gray" onclick="opener.jeopardyBuzzReopen()">🔔 Buzzer neu (1. gesperrt)</button>
               <button class="gm-btn gray" onclick="opener.jeopardyBuzzReopenAll()">🔔 Buzzer neu (alle dürfen)</button>`}
          ${getippt || strahl
            ? `<button class="gm-btn gold" onclick="opener.jeopardyCloseTyped()">✔ Frage abschließen${
                jeopardyState.scoredTeams.length ? ` (${jeopardyState.scoredTeams.length} gewertet)` : ''}</button>`
            : ''}
          <button class="gm-btn gray" onclick="opener.jeopardySkip()">Niemand / Überspringen</button>
          <button class="gm-btn orange" onclick="opener.jeopardyUndo()">↩ Undo</button>`;
  } else {
    // Board mirror view
    const cats = jBoard();
    const cols = cats.length;
    let boardHtml = `<div class="jboard" style="grid-template-columns:repeat(${cols},1fr);">`;
    cats.forEach(cat => {
      boardHtml += `<div class="jcat">${jeopardyCatHeadHtml(cat, 'jcat-img')}</div>`;
    });
    JEOPARDY_VALUES.forEach((_, row) => {
      cats.forEach((cat, col) => {
        const used = jeopardyState.used[col][row];
        const val = jeopardyValueOf(cat.clues[row], row);
        boardHtml += used
          ? `<div class="jcell used"></div>`
          // Ohne escAttr zerlegt ein Anfuehrungszeichen in der Frage
          // ("Ich bin ein Berliner") das title-Attribut und damit die Zelle.
          : `<div class="jcell" onclick="opener.openJeopardyClue(${col},${row})" title="${escAttr(cat.clues[row].q)}">${val}</div>`;
      });
    });
    boardHtml += `</div>`;
    const voll = jeopardyBoardComplete();
    body = `
      <div class="round-label">Board ${jeopardyState.currentBoard + 1} / ${JEOPARDY_BOARDS} · ${voll ? 'Board fertig' : 'Feld wählen'}</div>
      <div class="scores-row">${scoresHtml}</div>
      ${boardHtml}`;
    sideHtml = connectPanel;
    controlsHtml = (voll
      ? `<button class="gm-btn gold" onclick="opener.jeopardyAdvanceBoard()">${jeopardyState.currentBoard < JEOPARDY_BOARDS - 1
          ? '▶ Weiter zu Board ' + (jeopardyState.currentBoard + 2) : '🏁 Zum Ergebnis'}</button>` : '')
      + `<button class="gm-btn orange" onclick="opener.jeopardyUndo()">↩ Undo</button>`;
  }

  const gmHtml = `<!DOCTYPE html>
<html><head><meta charset="UTF-8">
<meta name="color-scheme" content="dark">
<link href="${FONT_BASE}inter_bebas-neue-ea6c01.css" rel="stylesheet">
<style>${GM_SHARED_CSS}
  .dd-card{background:linear-gradient(180deg,rgba(255,210,63,.14),rgba(245,158,11,.06));border:1px solid rgba(255,210,63,.4);border-radius:12px;padding:20px;text-align:center;}
  .dd-title{font-family:'Bebas Neue',sans-serif;font-size:1.9rem;color:#FFD23F;letter-spacing:3px;}
  .dd-sub{font-size:.8rem;color:rgba(255,255,255,.7);margin-top:8px;line-height:1.55;}
  .jboard{display:grid;gap:3px;}
  .jcat{background:linear-gradient(180deg,#1a2a8a,#111d6e);text-align:center;padding:6px 3px;font-size:.5rem;font-weight:900;text-transform:uppercase;letter-spacing:1px;color:#fff;display:flex;align-items:center;justify-content:center;min-height:36px;line-height:1.2;border-radius:5px;}
  .jcat-img{display:block;width:100%;height:34px;object-fit:contain;border-radius:3px;}
  .jcell{background:linear-gradient(180deg,#1a2a8a,#111d6e);text-align:center;font-family:'Bebas Neue',sans-serif;font-size:1.25rem;color:#FFD23F;display:flex;align-items:center;justify-content:center;min-height:40px;cursor:pointer;border-radius:5px;transition:background .12s, transform .1s;}
  .jcell:hover{background:linear-gradient(180deg,#2a3eb0,#1a2e8a);transform:scale(1.03);}
  .jcell.used{background:#080c1e;cursor:default;}
  /* Frage und Loesung sind die Hauptsache im Panel - der Host liest beides
     laut ab, waehrend er steht (David, 2026-10-30: „mach die wichtigen
     Sachen, die speziell auf die Fragen bezogen sind, schöner, übersichtlicher
     hin"). Vorher: 1 rem Frage, 0,92 rem Loesung, beides so gross wie die
     Plus-Minus-Knoepfe daneben. */
  .clue-box{
    background:linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,.03));
    border:1px solid rgba(255,255,255,.13);border-radius:16px;padding:20px 26px;
    box-shadow:0 10px 30px rgba(0,0,0,.25);
    /* So breit wie die Frage, nicht so breit wie das Fenster - eine kurze
       Frage stand sonst in einem leeren Kasten ueber 1180 px. */
    width:fit-content;max-width:100%;min-width:min(100%,440px);
  }
  .clue-q{font-size:clamp(1.5rem,2.6vw,2.4rem);font-weight:800;line-height:1.25;letter-spacing:-.01em;margin-bottom:16px;}
  .clue-a{
    font-size:clamp(1.1rem,1.5vw,1.5rem);color:#4ADE80;font-weight:800;
    padding-top:14px;border-top:1px dashed rgba(255,255,255,.14);
  }
  /* Das Wort "Lösung:" ist nur die Beschriftung, die Antwort zaehlt. */
  .clue-a{color:rgba(255,255,255,.4);}
  .clue-a strong{color:#4ADE80;}
  /* Die Reihe des Zahlenstrahls, wie auf der Leinwand: Kachel - Schlitz -
     Kachel. Der Schlitz ist der Knopf zum Einordnen. */
  .strahl-panel{border-color:rgba(255,210,63,.25);}
  .strahl-reihe{display:flex;align-items:stretch;flex-wrap:wrap;gap:5px;margin:4px 0 10px;}
  /* justify-content: die Reihe zieht alle Chips auf dieselbe Hoehe. Ohne das
     klebte der Name eines Chips ohne Bild oben, darunter stand Leere in
     Bildhoehe (Screenshot 2026-10-31, wie auf der Leinwand). */
  .strahl-chip{display:flex;flex-direction:column;justify-content:center;gap:2px;padding:9px 14px;border-radius:10px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);}
  .strahl-chip b{font-size:.95rem;font-weight:800;}
  .strahl-chip i{font-style:normal;font-size:.75rem;color:rgba(255,255,255,.5);}
  .strahl-chip.richtig{border-color:rgba(34,197,94,.55);background:rgba(34,197,94,.1);}
  .strahl-chip.falsch{border-color:rgba(232,69,60,.55);background:rgba(232,69,60,.1);}
  .strahl-luecke{
    width:32px;border-radius:10px;cursor:pointer;
    border:1px dashed rgba(255,210,63,.45);background:rgba(255,210,63,.07);
    color:#FFD23F;font-family:inherit;font-size:1rem;font-weight:800;
    transition:background .12s;
  }
  .strahl-luecke:hover{background:rgba(255,210,63,.2);}
  /* Bilder im Panel klein halten: der Host braucht sie zum Wiedererkennen,
     nicht zum Ansehen - gross gezogen passte die Reihe bei acht Dingen nicht
     mehr ins Fenster, und angeschnitten sieht aus wie kaputt (BAUPLAN 4.6). */
  .strahl-chip img{
    width:100%;max-width:92px;height:52px;object-fit:cover;
    border-radius:6px;margin-bottom:3px;background:rgba(0,0,0,.35);
  }
  .su-mini{
    width:26px;height:26px;object-fit:cover;border-radius:5px;
    vertical-align:middle;margin-right:5px;background:rgba(0,0,0,.35);
  }
  /* Urteilszeile: zwei Knoepfe, der geltende ist gefuellt. Mindestens 32 px
     hoch, der Host trifft sie im Halbdunkel (BAUPLAN 4.2). */
  .strahl-urteil{
    display:flex;align-items:center;gap:8px;flex-wrap:wrap;
    margin:2px 0 8px;padding:8px 10px;border-radius:10px;
    background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);
  }
  .strahl-urteil .su-txt{flex:1 1 150px;font-size:.78rem;color:rgba(255,255,255,.65);}
  .strahl-urteil .su-txt b{color:#fff;}
  .su-btn{
    min-height:32px;padding:0 13px;border-radius:9px;cursor:pointer;
    font-family:inherit;font-size:.78rem;font-weight:800;
    border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.05);
    color:rgba(255,255,255,.6);transition:background .12s,color .12s,border-color .12s;
  }
  .su-btn:hover{background:rgba(255,255,255,.12);color:#fff;}
  .su-btn.gut.an{background:rgba(34,197,94,.22);border-color:rgba(34,197,94,.65);color:#4ADE80;}
  .su-btn.schlecht.an{background:rgba(232,69,60,.22);border-color:rgba(232,69,60,.65);color:#FF8A80;}
</style></head><body>
  <div class="gm-header">
    <div class="gm-title">JEOPARDY<small>Gamemaster</small></div>
    ${connChip}
  </div>
  <div class="gm-body${jeopardyState.currentClue && !jeopardyState.ddPending ? ' solo' : ''}">
    <div class="gm-main">${body}</div>
    <div class="gm-side">${gmNotesPanelHtml()}${sideHtml}</div>
  </div>
  <div class="gm-actions">${controlsHtml}</div>
</body></html>`;
  commitGamemasterHtml(gmHtml);
}

function confetti(big){
  SFX.fanfare(big);
  const c=['#FFD23F','#E8453C','#3B82F6','#22C55E','#F97316','#fff'];
  const count = big ? 160 : 80;
  for(let i=0;i<count;i++){
    const p=document.createElement('div');p.className='confetti-p';
    p.style.cssText=`left:${Math.random()*100}vw;width:${5+Math.random()*8}px;height:${5+Math.random()*8}px;background:${c[Math.floor(Math.random()*c.length)]};animation-duration:${1.5+Math.random()*2.5}s;animation-delay:${Math.random()*(big?1.2:1)}s;border-radius:${Math.random()>.5?'50%':'2px'}`;
    document.body.appendChild(p);p.addEventListener('animationend',()=>p.remove());
  }
  if (big){
    // Zweite Konfetti-Welle für den großen Moment (Jackpot / Turniersieger)
    setTimeout(() => {
      for(let i=0;i<100;i++){
        const p=document.createElement('div');p.className='confetti-p';
        p.style.cssText=`left:${Math.random()*100}vw;width:${5+Math.random()*8}px;height:${5+Math.random()*8}px;background:${c[Math.floor(Math.random()*c.length)]};animation-duration:${1.5+Math.random()*2.5}s;animation-delay:${Math.random()}s;border-radius:${Math.random()>.5?'50%':'2px'}`;
        document.body.appendChild(p);p.addEventListener('animationend',()=>p.remove());
      }
    }, 500);
  }
}

// ── TUTORIAL ──
function showTutorial() { runTutorial(feudTutorialSlides()); }

function toggleGMBar() {
  const bar = document.getElementById('gm-bar');
  const gameActive = screenActive('game-screen');
  const finaleActive = screenActive('finale-screen');
  const jeopardyActive = screenActive('jeopardy-screen');
  const wwmActive = screenActive('wwm-screen');
  const wwdsActive = screenActive('wwds-screen');
  const resultActive = screenActive('result-screen');
  const idtActive = screenActive('idt-screen') || screenActive('kof-screen') || screenActive('kam-screen') || screenActive('zed-screen') || screenActive('vsb-screen');
  // Während eines Tutorials ist kein Screen aktiv - die Leiste soll sich aber
  // öffnen lassen, weil dort jetzt der Überspringen-Knopf sitzt.
  if (!gameActive && !finaleActive && !jeopardyActive && !wwmActive && !wwdsActive && !resultActive && !idtActive && !activeTutorialSkip) return;
  bar.classList.toggle('visible');
  if (bar.classList.contains('visible')) updateGMBar();
}

function updateGMBar() {
  const bar = document.getElementById('gm-bar');
  if (!bar.classList.contains('visible')) return;

  // Zuerst prüfen: ein laufendes Tutorial liegt über allem anderen
  if (activeTutorialSkip) {
    bar.innerHTML = `<span class="gm-label">Tutorial</span>
      <button class="gm-btn gm-gold" onclick="gmAdvance()">Weiter ▶</button>
      <button class="gm-btn gm-gray" onclick="gmSkipTutorial();updateGMBar();">Überspringen</button>`;
    return;
  }

  if (wwmState.active) {
    bar.innerHTML = `<span class="gm-label">Millionär</span>` + wwmBarButtons();
    return;
  }

  if (wwdsState.active) {
    bar.innerHTML = `<span class="gm-label">Sowas</span>` + wwdsBarButtons();
    return;
  }

  if (juryState.active) {
    bar.innerHTML = `<span class="gm-label">Jury</span>` + juryGmControlsHtml('');
    return;
  }

  // Auch am Spielende: dort ist active schon aus, die Knoepfe braucht es trotzdem.
  if (idtState.active || screenActive('idt-screen')) {
    bar.innerHTML = `<span class="gm-label">Identitäter</span>` + idtGmControlsHtml('');
    return;
  }

  if (kofState.active || screenActive('kof-screen')) {
    bar.innerHTML = `<span class="gm-label">Koffer</span>` + kofGmControlsHtml('');
    return;
  }
  if (kamState.active || screenActive('kam-screen')) {
    bar.innerHTML = `<span class="gm-label">Kamera an!</span>` + kamGmControlsHtml('');
    return;
  }
  { const g = partieLaeuft(true); if (g) { bar.innerHTML = `<span class="gm-label">${g.spiel.kurz}</span>` + g.knoepfe(''); return; } }

  if (screenActive('result-screen')) {
    bar.innerHTML = `<span class="gm-label">Spiel beendet</span>
      <button class="gm-btn gm-gold" onclick="gmBackToMenu()">🏠 Zum Menü</button>
      <button class="gm-btn gm-blue" onclick="gmPlayAgain()">↻ Nochmal spielen</button>`;
    return;
  }

  if (jeopardyState.active) {
    if (jeopardyState.ddPending) {
      bar.innerHTML = `
        <span class="gm-label" style="color:#FFD23F;">★ Daily Double</span>
        <button class="gm-btn gm-gold" onclick="jeopardyAnnounceDaily();updateGMBar();">★ Ansagen &amp; aufdecken</button>
        <button class="gm-btn gm-blue" onclick="jeopardyUndo();updateGMBar();">↩ Undo</button>
      `;
      return;
    }
    if (jeopardyState.currentClue && !jeopardyState.questionRevealed) {
      bar.innerHTML = `
        <span class="gm-label">Jeopardy</span>
        <button class="gm-btn gm-gold" onclick="jeopardyRevealQuestion();updateGMBar();">👁 Frage aufdecken</button>
        <button class="gm-btn gm-gray" onclick="jeopardySkip();updateGMBar();">Überspringen</button>
        <button class="gm-btn gm-blue" onclick="jeopardyUndo();updateGMBar();">↩ Undo</button>
      `;
      return;
    }
    if (jeopardyState.currentClue) {
      // Beim Daily Double bleibt auch in der Sternleiste nur das wählende Team.
      const cc = jBoard()[jeopardyState.currentClue.col].clues[jeopardyState.currentClue.row];
      // Schon gewertete Teams (nur bei getippten Fragen möglich) werden
      // abgeblendet statt weggelassen - sonst springt die Leiste um, während
      // der Host hinschaut, und der nächste Knopf liegt unter seinem Finger.
      const teamBtns = jeopardyState.teamNames.map((name, i) => ({ name, i }))
        .filter(t => jeopardyTeamMayAnswer(t.i))
        .map(({ name, i }) => {
          const schon = jeopardyOhneBuzzer(cc) && jeopardyState.scoredTeams.includes(i);
          return `<button class="gm-btn" ${schon ? 'disabled' : ''} style="background:linear-gradient(180deg,${['#E8453C','#3B82F6','#22C55E'][i]},${['#C62828','#1D4ED8','#16a34a'][i]});color:#fff;${schon ? 'opacity:.45;' : ''}" onclick="jeopardyScore(${i})">${schon ? '✔' : '✓'} ${escapeHtml(name)} +${jeopardyClueValue()}</button>`;
        }).join('');
      let stageBtn = '';
      if (cc.staged && cc.stageImg){
        const g = jeopardyStageGrid(cc); const done = jeopardyState.stageRevealed.length;
        if (done < g.total) stageBtn = `<button class="gm-btn gm-gold" onclick="jeopardyStageReveal();updateGMBar();">🧩 Feld (${done}/${g.total})</button>`;
      }
      let stepsBtn = '';
      if (cc.steps){
        const total = jeopardyStepItems(cc).length; const done = jeopardyState.stepsRevealed;
        if (done < total) stepsBtn = `<button class="gm-btn gm-gold" onclick="jeopardyStepsReveal();updateGMBar();">📜 Schritt (${done}/${total})</button>`;
      }
      let soundBtn = '';
      if (cc.sound) soundBtn = jeopardySoundPlaying()
        ? `<button class="gm-btn" style="background:linear-gradient(180deg,#8B5CF6,#6D28D9);color:#fff;" onclick="jeopardyStopSound();updateGMBar();">⏹ Sound</button>`
        : `<button class="gm-btn" style="background:linear-gradient(180deg,#8B5CF6,#6D28D9);color:#fff;" onclick="jeopardyPlaySound();updateGMBar();">🔊 Sound</button>`;
      bar.innerHTML = `
        <span class="gm-label">Jeopardy</span>
        ${stageBtn}
        ${stepsBtn}
        ${soundBtn}
        ${teamBtns}
        ${jeopardyOhneBuzzer(cc) ? `<button class="gm-btn gm-gold" onclick="jeopardyCloseTyped();updateGMBar();">✔ Frage abschließen</button>` : ''}
        <button class="gm-btn gm-blue" onclick="jeopardyToggleAnswer();updateGMBar();">${jeopardyState.answerShown ? 'Lösung verbergen' : 'Lösung zeigen'}</button>
        ${jeopardyTyped(cc)
          ? (jeopardyEstimate.open
              ? `<button class="gm-btn gm-gray" onclick="jeopardyEstimateClose();updateGMBar();">${cc.single?'📝':'📊'} Eingabe schließen (${jeopardyEstimate.answers.length})</button>`
              : `<button class="gm-btn gm-gray" onclick="jeopardyEstimateReopen();updateGMBar();">${cc.single?'📝':'📊'} Eingabe neu öffnen</button>`)
          : jeopardyIstStrahl(cc)
          // Kein Buzzer-Knopf beim Zahlenstrahl. Haengt ein Handy, reicht der
          // Host den Zug weiter - legen kann er im GM-Panel.
          ? (jeopardyState.strahl && !jeopardyState.strahl.fertig
              ? `<button class="gm-btn gm-gray" onclick="jeopardyStrahlWeiter();updateGMBar();">📏 Zug überspringen</button>`
              : '')
          : jeopardyState.currentIsDaily
          ? ''
          : `<button class="gm-btn gm-gray" onclick="jeopardyBuzzReopen();updateGMBar();">🔔 Buzzer neu (1. gesperrt)</button>
             <button class="gm-btn gm-gray" onclick="jeopardyBuzzReopenAll();updateGMBar();">🔔 Buzzer neu (alle)</button>`}
        <button class="gm-btn gm-gray" onclick="jeopardySkip();updateGMBar();">Überspringen</button>
        <button class="gm-btn gm-blue" onclick="jeopardyUndo();updateGMBar();">↩ Undo</button>
      `;
    } else {
      bar.innerHTML = `
        <span class="gm-label">Jeopardy</span>
        <button class="gm-btn gm-blue" onclick="jeopardyUndo();updateGMBar();">↩ Undo</button>
      `;
    }
    return;
  }

  if (finaleState.active) {
    const isReveal = finaleState.phase === 'reveal';
    bar.innerHTML = `
      <span class="gm-label">${isReveal ? 'Auflösung' : 'Finale'}</span>
      ${isReveal
        ? `<button class="gm-btn gm-gold" onclick="finaleNextReveal()">Nächste Frage</button>`
        : `<button class="gm-btn gm-red" onclick="finaleMarkMiss()">Nicht auf dem Board</button>`
      }
    `;
    return;
  }

  const q = state.roundQuestions[state.currentRound];
  if (!q) return;
  bar.innerHTML = `
    <span class="gm-label">Runde ${state.currentRound+1}</span>
    ${!state.allOut ? `<button class="gm-btn gm-red" onclick="addStrike()">Strike</button>` : ''}
    ${!state.allOut ? `<button class="gm-btn gm-gray" onclick="switchTeam();updateActiveTeam();updateGamemaster();updateGMBar();">Team wechseln</button>` : ''}
    <button class="gm-btn gm-gray" onclick="revealAll();updateGMBar();">Alle aufdecken</button>
    <button class="gm-btn gm-blue" onclick="undoLast();updateGMBar();">↩ Undo</button>
    <button class="gm-btn gm-gold" onclick="nextRound()">Nächste Runde</button>
  `;
}

loadFromStorage();
loadReactionBoard();
loadHostNotes();
loadTournament();
ensureImgHoverPreview();
ensureEditorTopBtn();
renderMenuIcons();
renderIryoHubLogo();
// Schriftart „Luckiest Guy" ist evtl. beim ersten Zeichnen noch nicht geladen -> danach neu rendern.
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (screenActive('menu-screen')) renderIryoHubLogo(); });
setText('sfx-toggle', SFX.enabled ? '🔊 Sound an' : '🔇 Sound aus');

// ── MENU ──
function handleLogoClick() {
  const gameActive = screenActive('game-screen');
  const finaleActive = screenActive('finale-screen');
  const jeopardyActive = screenActive('jeopardy-screen');
  const wwmActive = screenActive('wwm-screen');
  const idtActive = screenActive('idt-screen') || screenActive('kof-screen') || screenActive('kam-screen') || screenActive('zed-screen') || screenActive('vsb-screen');
  if (gameActive || finaleActive || jeopardyActive || wwmActive || idtActive) toggleGMBar();
}

