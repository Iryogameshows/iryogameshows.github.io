// Aufbau je Show: welcher Bildschirm mit welchem Inhalt gezeigt wird.
//
// Steht in einer eigenen Datei, weil ZWEI Seiten sie brauchen:
//   - tools/shots/shots.js  (Screenshots, per require)
//   - tools/durchgang/      (Durchgeh-Seite, per <script src> im iframe)
// Doppelt gepflegt waeren die Zustaende frueher oder spaeter verschieden,
// und dann prueft die eine Seite etwas anderes als die andere.
//
// Jede Funktion laeuft IM KONTEXT DER HOSTSEITE (index.html) - sie darf
// deshalb showScreen, startJeopardyActual, jeopardyState usw. direkt
// benutzen. Kein require, kein import: der Browser laedt die Datei als
// klassisches Script.

// ── Aufbau je Show, laeuft in der Seite ──
// Spielstart wie im echten Ablauf, Intro und Overlays danach weggeraeumt.
// Math.random steht beim Start auf 0, damit Startteam und Reihenfolge der
// Fragen in jedem Lauf gleich sind (fuer --vergleich).
const AUFBAU = {
  // Host-Seiten seit dem Design-Rework 2026-10-14: Menue und Feud-Setup
  // (Teamkarten, Lobby, Knoepfe) - vorher in keiner Richtung angesehen.
  menu: () => { showScreen('menu-screen'); },
  setup: () => { showScreen('setup-screen'); },
  // Die Editoren hinter "Fragen bearbeiten" (2026-12-01: David fand sie in
  // vielen Richtungen unuebersichtlich - vorher in keinem Lauf angesehen).
  // Host-Seiten, kommen nie auf den Beamer.
  'edit-feud': () => { showScreen('edit-screen'); },
  'edit-jeop': () => { showScreen('jeopardy-edit-screen'); },
  'edit-wwm':  () => { showScreen('wwm-edit-screen'); },
  'edit-wwds': () => { showScreen('wwds-edit-screen'); },
  'edit-ddf':  () => { showScreen('ddf-edit-screen'); },
  'edit-jury': () => { showScreen('jury-edit-screen'); },
  'setup-jury': () => { showScreen('jury-setup-screen'); },
  'edit-pih':  () => { showScreen('pih-edit-screen'); },
  'edit-tp':   () => { showScreen('tp-edit-screen'); },
  // Feud mit offenem Formular, Jeopardy mit gewaehlter Sorte samt Einstellungen.
  'edit-feud-form': () => { showScreen('edit-screen'); editQuestion(0); },
  'edit-jeop-sorte': () => {
    showScreen('jeopardy-edit-screen');
    const c = jeopardyClue(0, 0, 0);
    c.strahl = true; c.strahlUnit = '€';
    renderJeopardyEditor();
  },
  feud: () => {
    const mr = Math.random; Math.random = () => 0; startGameActual(); Math.random = mr;
    document.querySelectorAll('.intro-overlay,.black-backdrop,.welcome-overlay').forEach(e => e.remove());
    showScreen('game-screen'); loadRound(); revealQuestion(); revealAnswer(0); revealAnswer(2);
  },
  jeop: () => {
    const mr = Math.random; Math.random = () => 0; startJeopardyActual(); Math.random = mr;
    document.querySelectorAll('.intro-overlay,.black-backdrop,.welcome-overlay').forEach(e => e.remove());
    showScreen('jeopardy-screen');
    jeopardyState.used[0][0] = true; jeopardyState.used[2][1] = true;
    renderJeopardyScores(); renderJeopardyBoard();
  },
  // Jeopardy-Frage offen und aufgedeckt, bzw. mit Antwort (2026-10-15: das
  // Aufdecken war in keinem Zustand zu sehen). Ein Daily Double wird
  // uebersprungen, damit es ein normales Feld ist.
  'jeop-frage': () => {
    const mr = Math.random; Math.random = () => 0; startJeopardyActual(); Math.random = mr;
    document.querySelectorAll('.intro-overlay,.black-backdrop,.welcome-overlay').forEach(e => e.remove());
    showScreen('jeopardy-screen');
    let c = 3; while (c > 0 && jeopardyIsDaily(c, 2)) c--;
    openJeopardyClue(c, 2); jeopardyRevealQuestion();
  },
  /* Zahlenstrahl mit zwei gelegten Dingen, eins davon falsch - so sind beide
     Rueckmeldungen (gruen, rot) im Bild. Die Dinge werden hier in das leere
     Feld geschrieben: im mitgelieferten Board steht keine Strahl-Frage, und
     die Pruefung soll nicht an Davids Fragen haengen.
     Math.random bleibt die ganze Zeit auf 0 - die Reihenfolge der Dinge wird
     gemischt, und --vergleich braucht in jedem Lauf dasselbe Bild. */
  'jeop-strahl': () => {
    const mr = Math.random; Math.random = () => 0;
    startJeopardyActual();
    document.querySelectorAll('.intro-overlay,.black-backdrop,.welcome-overlay').forEach(e => e.remove());
    showScreen('jeopardy-screen');
    let c = 3; while (c > 0 && jeopardyIsDaily(c, 2)) c--;
    const clue = jBoard()[c].clues[2];
    clue.q = 'Was kostet mehr?';
    clue.strahl = true;
    clue.strahlUnit = '€';
    clue.strahlCount = 4;
    clue.strahlTexts = ['Kinokarte', 'Döner', 'Monat Streaming', 'Tankfüllung'];
    clue.strahlValues = [12, 7, 18, 95];
    openJeopardyClue(c, 2);
    jeopardyRevealQuestion();
    jeopardyStrahlPlatz(0, 'Anna');     // irgendwohin - richtig oder falsch entscheidet der Wert
    jeopardyStrahlPlatz(2, 'Ben');
    Math.random = mr;
  },
  /* Zahlenstrahl mit Bildern: dieselbe Lage wie oben, nur tragen zwei der
     vier Dinge ein Bild. So stehen beschriftete und bebilderte Kacheln
     NEBENEINANDER in einem Bild - genau die Mischung, an der die Reihe
     frueher eine Treppe bekam (verschieden hohe Kacheln, styles.css
     .jeopardy-strahl-item.bild).

     Die Bilder sind eingebettete SVG, keine Dateien: der Prueflauf soll ohne
     Beiwerk auskommen, und zwei Rechtecke zeigen die Groesse und den
     Beschnitt genauso wie ein Foto. Echte Fotos kommen aus dem Editor als
     JPEG-Daten-URL - fuer die Anzeige ist das derselbe Weg. 160x120 quer
     gegen den Beschnitt in der quadratischen Handy-Briefmarke.

     Die beiden Daten-URLs stehen IN der Funktion, nicht daneben: shots.js
     gibt den Aufbau mit page.evaluate(AUFBAU[show]) in den Browser, und
     dabei geht nur der Rumpf mit. Eine Konstante aus dem Dateikopf ist dort
     nicht definiert ("BILD_A is not defined", 20 Befunde). */
  'jeop-strahl-bild': () => {
    const bildA = 'data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27160%27%20height%3D%27120%27%3E%3Crect%20width%3D%27160%27%20height%3D%27120%27%20fill%3D%27%231f4ea8%27%2F%3E%3Ctext%20x%3D%2780%27%20y%3D%2778%27%20font-size%3D%2764%27%20text-anchor%3D%27middle%27%20fill%3D%27%23fff%27%20font-family%3D%27sans-serif%27%3EA%3C%2Ftext%3E%3C%2Fsvg%3E';
    const bildB = 'data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27160%27%20height%3D%27120%27%3E%3Crect%20width%3D%27160%27%20height%3D%27120%27%20fill%3D%27%23a8471f%27%2F%3E%3Ctext%20x%3D%2780%27%20y%3D%2778%27%20font-size%3D%2764%27%20text-anchor%3D%27middle%27%20fill%3D%27%23fff%27%20font-family%3D%27sans-serif%27%3EB%3C%2Ftext%3E%3C%2Fsvg%3E';
    const mr = Math.random; Math.random = () => 0;
    startJeopardyActual();
    document.querySelectorAll('.intro-overlay,.black-backdrop,.welcome-overlay').forEach(e => e.remove());
    showScreen('jeopardy-screen');
    let c = 3; while (c > 0 && jeopardyIsDaily(c, 2)) c--;
    const clue = jBoard()[c].clues[2];
    clue.q = 'Welches Bauwerk ist älter?';
    clue.strahl = true;
    clue.strahlUnit = 'Jahre';
    clue.strahlCount = 4;
    // Ding 2 hat KEINEN Namen, nur ein Bild - es muss als "Bild 2" auftauchen
    // (jeopardyStrahlDinge), sonst faellt die Zeile still aus der Runde.
    clue.strahlTexts = ['Kolosseum', '', 'Eiffelturm', 'Brandenburger Tor'];
    clue.strahlValues = [1945, 800, 136, 234];
    clue.strahlImgs = [bildA, bildB, null, null];
    clue.strahlThumbs = [bildA, bildB, null, null];
    openJeopardyClue(c, 2);
    jeopardyRevealQuestion();
    jeopardyStrahlPlatz(0, 'Anna');
    jeopardyStrahlPlatz(2, 'Ben');
    Math.random = mr;
  },
  'jeop-antwort': () => {
    const mr = Math.random; Math.random = () => 0; startJeopardyActual(); Math.random = mr;
    document.querySelectorAll('.intro-overlay,.black-backdrop,.welcome-overlay').forEach(e => e.remove());
    showScreen('jeopardy-screen');
    let c = 3; while (c > 0 && jeopardyIsDaily(c, 2)) c--;
    openJeopardyClue(c, 2); jeopardyRevealQuestion(); jeopardyToggleAnswer();
  },
  wwm: () => {
    startWwmActual();
    document.querySelectorAll('.intro-overlay,.black-backdrop,.welcome-overlay').forEach(e => e.remove());
    showScreen('wwm-screen'); loadWwmQuestion();
  },
  wwds: () => {
    const mr = Math.random; Math.random = () => 0; startWwdsActual(); Math.random = mr;
    document.querySelectorAll('.intro-overlay,.black-backdrop,.welcome-overlay').forEach(e => e.remove());
  },
  // WWDS mit offener Frage und eingeloggter Antwort (2026-10-15: bis dahin
  // war nur die Kategorie-Auswahl im Bild).
  'wwds-frage': () => {
    const mr = Math.random; Math.random = () => 0; startWwdsActual(); Math.random = mr;
    document.querySelectorAll('.intro-overlay,.black-backdrop,.welcome-overlay').forEach(e => e.remove());
    wwdsPick(0); wwdsSelect(1); wwdsStopTimer();
  },
  // Hoechster WWDS-Fall: Frage offen plus Publikumsjoker.
  'wwds-joker': () => {
    const mr = Math.random; Math.random = () => 0; startWwdsActual(); Math.random = mr;
    document.querySelectorAll('.intro-overlay,.black-backdrop,.welcome-overlay').forEach(e => e.remove());
    wwdsPick(0); wwdsStopTimer();
    const mr2 = Math.random; Math.random = () => 0.5; wwdsAudience(); Math.random = mr2;
  },
  // Masterfrage aufgeloest: beide Teams haben getippt, Team-Marken an den
  // Antworten und die Zeile darunter - der hoechste Fall dieser Phase.
  'wwds-master': () => {
    const mr = Math.random; Math.random = () => 0; startWwdsActual(); Math.random = mr;
    document.querySelectorAll('.intro-overlay,.black-backdrop,.welcome-overlay').forEach(e => e.remove());
    wwdsState.scores = wwdsState.scores.map(() => 1500);
    wwdsToBetting(); wwdsStartMaster();
    wwdsMasterSet(0, 1); wwdsMasterSet(1, 2); wwdsRevealMaster(); wwdsStopTimer();
  },
  // Die drei Zustaende, die bis 73803b1 nicht gemessen waren (HANDOFF dort).
  // Jeweils der hoechste Fall: die Runde mit den meisten Antworten, eine
  // Frage ueber zwei Zeilen, Publikumsjoker eingeblendet.
  'feud-lang': () => {
    const mr = Math.random; Math.random = () => 0; startGameActual(); Math.random = mr;
    document.querySelectorAll('.intro-overlay,.black-backdrop,.welcome-overlay').forEach(e => e.remove());
    const rq = state.roundQuestions;
    const i = rq.reduce((b, q, k) => q.answers.length > rq[b].answers.length ? k : b, 0);
    rq[i] = Object.assign({}, rq[i], { question: 'Nennt etwas, das man auf einer langen Autofahrt mit der ganzen Familie unbedingt dabeihaben sollte!' });
    state.currentRound = i;
    showScreen('game-screen'); loadRound(); revealQuestion(); revealAnswer(0); revealAnswer(2);
  },
  'feud-finale': () => {
    const mr = Math.random; Math.random = () => 0; startGameActual(); Math.random = mr;
    document.querySelectorAll('.intro-overlay,.black-backdrop,.welcome-overlay').forEach(e => e.remove());
    // Finalfragen gibt es nur per Import (finaleQuestions startet leer) -
    // dann die Rundenfragen nehmen, sie haben dieselbe Form.
    if (!finaleState.questions.length) finaleState.questions = state.roundQuestions.slice();
    const fq = finaleState.questions;
    const i = fq.reduce((b, q, k) => q.answers.length > fq[b].answers.length ? k : b, 0);
    finaleState.teams = [0, 1];
    finaleState.teamAnswers = [fq.map(() => 0), fq.map(() => -1)];
    finaleState.scores = [0, 0];
    finaleState.phase = 'reveal';
    finaleState.revealQ = i;
    showScreen('finale-screen');
    showEl('finale-timer', false); // wie startFinale(), das hier uebersprungen wird
    setText('finale-team-label', 'Auflösung');
    loadRevealQuestion();
  },
  // Finale, Antwortphase: Team spielt, grosse Frage, Uhr sichtbar
  // (2026-10-15, vorher nur die Aufloesung gemessen).
  'feud-finale-frage': () => {
    const mr = Math.random; Math.random = () => 0; startGameActual(); Math.random = mr;
    document.querySelectorAll('.intro-overlay,.black-backdrop,.welcome-overlay').forEach(e => e.remove());
    if (!finaleState.questions.length) finaleState.questions = state.roundQuestions.slice();
    finaleState.teams = [0, 1];
    startFinale();
    document.querySelectorAll('.intro-overlay,.black-backdrop,.welcome-overlay').forEach(e => e.remove());
    showEl('finale-timer', true); setText('finale-timer', 20);
  },
  // DDF, PIH, TP, Ergebnis, Turnier: bis c9fbea7 nie gemessen. Je der hoechste
  // uebliche Zustand - acht Spieler mit Handy-Account (Gaeste ohne Handy
  // bekommen zusaetzlich Eingabezeilen fuer den Host, das ist ein eigener
  // Fall), DDF in der Abstimmung, PIH mit allen Geboten aufgeloest, TP mit
  // gezogener Frage und Loesung, Turnierstand mit vier Teams und sechs Spielen.
  ddf: () => {
    allPlayers = ['Anna', 'Bert', 'Carla', 'Dieter', 'Eva', 'Frank', 'Gina', 'Hugo'].map((name, i) => ({ key: 'p' + i, name, avatar: '🦊', color: '#E8453C' }));
    Object.assign(roster('ddf'), { selected: new Set(allPlayers.map(p => p.key)), guests: [], seeded: true });
    const mr = Math.random; Math.random = () => 0; startDdf(); Math.random = mr;
    document.querySelectorAll('.intro-overlay,.black-backdrop,.welcome-overlay').forEach(e => e.remove());
    showScreen('ddf-screen'); ddfReveal(); ddfBeginVote();
  },
  // DDF nach der Abstimmung, spaeter im Spiel: Hugo ist raus, Gina auf dem
  // letzten Herz, Dieter verliert gerade eins (2026-10-15, vorher nur die
  // laufende Abstimmung gemessen).
  'ddf-ergebnis': () => {
    allPlayers = ['Anna', 'Bert', 'Carla', 'Dieter', 'Eva', 'Frank', 'Gina', 'Hugo'].map((name, i) => ({ key: 'p' + i, name, avatar: '🦊', color: '#E8453C' }));
    Object.assign(roster('ddf'), { selected: new Set(allPlayers.map(p => p.key)), guests: [], seeded: true });
    const mr = Math.random; Math.random = () => 0; startDdf(); Math.random = mr;
    document.querySelectorAll('.intro-overlay,.black-backdrop,.welcome-overlay').forEach(e => e.remove());
    showScreen('ddf-screen'); ddfReveal(); ddfBeginVote();
    const pl = ddfState.players;
    pl[7].lives = 0; pl[7].out = true; pl[6].lives = 1;
    ddfState.lastCounts = { [pl[3].uid]: 4, [pl[1].uid]: 2, [pl[0].uid]: 1 };
    ddfVoteOut(pl[3].uid);
  },
  // DDF im Reihum-Modus (2026-11-28): drei Fragen gewertet, vierte an Dieter
  // offen - Frage an, vorige Antwort samt Wertung, Protokoll im GM-Panel.
  'ddf-reihum': () => {
    allPlayers = ['Anna', 'Bert', 'Carla', 'Dieter', 'Eva', 'Frank', 'Gina', 'Hugo'].map((name, i) => ({ key: 'p' + i, name, avatar: '🦊', color: '#E8453C' }));
    Object.assign(roster('ddf'), { selected: new Set(allPlayers.map(p => p.key)), guests: [], seeded: true });
    fieldSet('ddf-mode', 'anzahl'); fieldSet('ddf-per-player', 2);
    const mr = Math.random; Math.random = () => 0; startDdf(); Math.random = mr;
    document.querySelectorAll('.intro-overlay,.black-backdrop,.welcome-overlay').forEach(e => e.remove());
    showScreen('ddf-screen'); ddfMark(true); ddfMark(false); ddfMark(true);
    fieldSet('ddf-mode', 'alle');
  },
  pih: () => {
    allPlayers = ['Anna', 'Bert', 'Carla', 'Dieter', 'Eva', 'Frank', 'Gina', 'Hugo'].map((name, i) => ({ key: 'p' + i, name, avatar: '🦊', color: '#E8453C' }));
    Object.assign(roster('pih'), { selected: new Set(allPlayers.map(p => p.key)), guests: [], seeded: true });
    const mr = Math.random; Math.random = () => 0; startPih(); Math.random = mr;
    document.querySelectorAll('.intro-overlay,.black-backdrop,.welcome-overlay').forEach(e => e.remove());
    // Artikel mit Foto (4:3) - der uebliche Fall, das Bild teilt sich die Hoehe mit der Gebotsliste.
    const it = pihCurrentItem();
    if (it) it.media = [{ type: 'image', data: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="#8a8f99"/><circle cx="400" cy="300" r="160" fill="#c9ccd2"/></svg>') }];
    showScreen('pih-screen'); pihRenderRound(); pihBeginBids();
    pihState.players.forEach((p, i) => { pihState.bids[p.uid] = { name: p.name, value: String(10 + i * 7), num: 10 + i * 7, ts: i }; });
    pihEvaluate();
  },
  // Bietphase: Foto gross, darunter nur Hinweis und Zaehler.
  'pih-gebot': () => {
    allPlayers = ['Anna', 'Bert', 'Carla', 'Dieter', 'Eva', 'Frank', 'Gina', 'Hugo'].map((name, i) => ({ key: 'p' + i, name, avatar: '🦊', color: '#E8453C' }));
    Object.assign(roster('pih'), { selected: new Set(allPlayers.map(p => p.key)), guests: [], seeded: true });
    const mr = Math.random; Math.random = () => 0; startPih(); Math.random = mr;
    document.querySelectorAll('.intro-overlay,.black-backdrop,.welcome-overlay').forEach(e => e.remove());
    // Artikel mit Foto (4:3) - der uebliche Fall, das Bild teilt sich die Hoehe mit der Gebotsliste.
    const it = pihCurrentItem();
    if (it) it.media = [{ type: 'image', data: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="#8a8f99"/><circle cx="400" cy="300" r="160" fill="#c9ccd2"/></svg>') }];
    showScreen('pih-screen'); pihRenderRound(); pihBeginBids();
  },
  // Die Jury spinnt: jede Phase der Buehne mit acht Spielern und langen Texten.
  // Feste Besetzung (Kroko/Oma/Koenig), damit --vergleich nichts wuerfelt.
  // new Function: shots.js schickt nur den Quelltext der Funktion in die Seite,
  // der Zustand z muss deshalb darin stehen und nicht im Umfeld.
  ...Object.fromEntries(['jury', 'jury-thema', 'jury-schreiben', 'jury-text', 'jury-jubel', 'jury-sturz', 'jury-stimmen', 'jury-stand', 'jury-entlarvung', 'jury-finale', 'jury-finale-satz', 'jury-ehrung', 'jury-pfui', 'jury-schluss', 'jury-nase', 'jury-herz', 'jury-spitze', 'jury-ende', 'gm-jury'].map(z => [z, new Function('(' + (function (z) {
    allPlayers = ['Anna', 'Bert', 'Carla', 'Dieter', 'Eva', 'Frank', 'Gina', 'Maximilian'].map((name, i) => ({ key: 'p' + i, name, avatar: '🦊', color: '#E8453C' }));
    Object.assign(roster('jury'), { selected: new Set(allPlayers.map(p => p.key)), guests: [], seeded: true });
    startJury();
    document.querySelectorAll('.intro-overlay,.black-backdrop,.welcome-overlay').forEach(e => e.remove());
    const satz = ['Mein Dackel hat den Wecker gefressen und danach die Kuckucksuhr geheiratet.', 'Oma, Onkel und Tante Käthe kamen mit Kartoffelsalat!', 'Nö.', 'Weil Montag ist.',
      'Entschuldigung, ich habe im Treppenhaus einen Drachen getroffen, und der wollte bitte sehr lange über seine Steuererklärung reden, wirklich wahr.', 'Kaffee kaputt, Kopf kaputt, Karren kaputt.', 'Fragen Sie meinen Anwalt?', 'Sieben Zwerge haben mich zum Frühstück eingeladen.'];
    juryState.order = ['Warum kommst du schon wieder zu spät?'];
    juryState.jury = [['kroko', 'liebtK'], ['oma', 'kurz'], ['koenig', 'tiere']].map(([figur, regel]) => ({ figur, regel, optionen: [regel, 'lang', 'umlaut', 'zahl', 'echo', 'komma'] }));
    juryState.finalThemen = ['Dein letztes Wort an die Jury.'];
    showScreen('jury-screen'); juryRender();
    if (z === 'jury') return;
    juryZeigeThema(); if (z === 'jury-thema') return;
    const runde = () => {
      juryOeffnen(); juryState.players.forEach((p, i) => juryHostText(p.uid, satz[i])); juryEinsammeln();
      juryState.texte.sort((a, b) => a.uid.localeCompare(b.uid)); juryRender();
      const ziel = z === 'jury-jubel' ? 5 : z === 'jury-sturz' ? 6 : 4;
      if (z === 'jury-jubel') { juryState.jury[2].regel = 'komma'; }
      if (z === 'jury-sturz') { juryState.jury[1].regel = 'lang'; }
      for (let i = 0; i < 8; i++) {
        if (i) juryNaechsterText();
        juryUrteil();
        if (i === ziel && ['jury-text', 'jury-jubel', 'jury-sturz', 'gm-jury'].includes(z)) return false;
      }
      juryStimmenAuf(); if (z === 'jury-stimmen') return false;
      juryState.players.forEach((p, i) => { juryState.eingaben[p.key] = { runde: juryState.round, fertig: true, liebling: i === 4 ? 'p0' : 'p4', tipps: { j0: i % 2 ? 'liebtK' : 'umlaut', j1: 'kurz' } }; });
      juryStandZeigen(); return z !== 'jury-stand';
    };
    if (!runde()) return;
    juryNaechsteRunde();
    if (z === 'jury-schreiben') { juryOeffnen(); juryHostText('p1', 'x'); juryHostText('p4', 'x'); return; }
    if (!runde()) return; juryNaechsteRunde(); if (!runde()) return; juryNaechsteRunde();
    juryEntlarven(0); if (z === 'jury-entlarvung') return;
    juryEntlarven(1); juryEntlarven(2); juryState.juryAnzahl = 1; juryNaechsteJury();
    // Finale mit fester Besetzung: K wird B, kurz wird sieben, Tiere wird Essen
    juryState.jury = juryState.jury.map((j, i) => ({ ...j, regel: ['liebtB', 'sieben', 'essen'][i], optionen: [['liebtB', 'liebtZ', 'liebtM', 'liebtF'], ['sieben', 'zehn', 'gerade', 'voll'], ['essen', 'natur', 'wetter', 'ort']][i] })); juryRender();
    if (z === 'jury-finale') return;
    juryZeigeThema(); if (z === 'jury-finale-satz') { juryOeffnen(); return; }
    if (!runde()) return; juryNaechsteRunde(); juryZeigeThema(); if (!runde()) return; juryNaechsteRunde();
    // Die Schau liefe von selbst weiter, waehrend das Bild gemacht wird: ihre Uhr anhalten
    const halt = () => jurySchau.timer.forEach(clearTimeout);
    [0, 1, 2].forEach(i => juryEntlarven(i)); juryNaechsteJury(); if (z === 'jury-ehrung') { halt(); return; }
    for (let i = 0; i < juryState.highlights.length; i++) { juryHighlight(i); if (z === 'jury-' + juryState.highlights[i].art) { halt(); return; } }
    juryHighlight(juryState.highlights.length);
  }).toString() + ')(' + JSON.stringify(z) + ')')])),
  // Identitaeter: jede Phase mit zehn Spielern und langen Texten, -drei mit der kleinsten Runde, -4 bis -9 dazwischen.
  // Feste Folge statt Zufall, damit --vergleich nichts wuerfelt. new Function wie bei der Jury.
  ...Object.fromEntries(['idt', 'idt-drei', 'idt-regel', 'idt-wort', 'idt-doppelt', 'idt-fragen', 'idt-antworten', 'idt-frage', 'idt-fall', 'idt-fall-lang', 'idt-fall-drei', 'idt-aufloesung', 'idt-reingefallen', 'idt-beide', 'idt-stand', 'idt-ehrung', 'idt-pfusch', 'idt-kenner', 'idt-faelschung', 'idt-ende', 'gm-idt', 'gm-idt-schreiben', 'setup-idt',
    'idt-ring', 'idt-ring-schreiben', 'idt-ring-sichtung', 'idt-ring-tafel', 'idt-ring-zuordnen', 'idt-ring-vorlauf', 'idt-ring-kette', 'idt-ring-schluss', 'idt-ring-selbst', 'idt-ring-ganz', 'idt-hl-ring', 'gm-idt-ring',
    ...['idt-ring', 'idt-ring-tafel', 'idt-ring-zuordnen', 'idt-ring-kette', 'idt-ring-schluss', 'idt-ring-ganz'].flatMap(z => ['drei', 4, 5, 6, 7, 8, 9].map(n => z + '-' + n))].map(z => [z, new Function('(' + (function (z) {
    let n = 7; const mr = Math.random; Math.random = () => { n = (n * 16807) % 2147483647; return n / 2147483647; };
    const drei = z.endsWith('-drei'), namen = ['Anna', 'Bert', 'Carla', 'Dieter', 'Eva', 'Frank', 'Gina', 'Maximilian', 'Kai', 'Lena'].slice(0, drei ? 3 : Number((z.match(/-(\d)$/) || [])[1]) || 10), ring = /^(gm-)?idt-(hl-)?ring/.test(z), art0 = z.replace(/-(drei|\d)$/, '');
    allPlayers = namen.map((name, i) => ({ key: 'p' + i, name, avatar: '🦊', color: '#E8453C', team: i % 2 }));
    Object.assign(roster('idt'), { selected: new Set(allPlayers.map(p => p.key)), guests: [], seeded: true });
    // Beim ersten Verbinden kommt die leere Liste der Ersatz-Datenbank nach: die Leute danach noch einmal setzen.
    if (z === 'setup-idt') { const l = allPlayers; showScreen('idt-setup-screen'); Math.random = mr; setTimeout(() => { allPlayers = l; renderRosterLobby('idt'); if (idtFigurOffen !== 'p2') idtFigurWahl('p2'); }, 120); return; }
    fieldSet('idt-rounds', ring ? 1 : 3); fieldSet('idt-finale', ring ? 'an' : 'aus');
    startIdt();
    const weg = () => document.querySelectorAll('.intro-overlay,.black-backdrop,.welcome-overlay,.tut-overlay').forEach(e => e.remove());
    weg(); idtLos(); weg();
    const s = idtState, lang = z === 'idt-fall-lang';
    s.woerter = ['Zahnzusatzversicherung'];
    const satz = ['Meinen Kindern erzähle ich, das war so geplant, und dann gehe ich ganz langsam rückwärts aus dem Raum, bis mich keiner mehr sieht. Klappt jedes Mal. Fast immer.', 'Nö.', 'Den Bademantel. Immer den Bademantel.', 'Kaffee, dann reden wir weiter.', 'Ich würde sagen, der Drucker war es, und der Drucker hat kein Alibi.', 'Frag meine Mutter, die lügt besser.', 'Donaudampfschifffahrtsgesellschaftskapitänsmützenabzeichen'];
    const frage = ['Du hast eine Leiche im Kofferraum. Wen rufst du an, und wie fängst du das Gespräch an? Bitte ehrlich und ohne Ausreden, ja?', 'Was isst du im Stehen am Kühlschrank, wenn keiner zusieht?', 'Womit nervst du alle?'];
    const texte = () => s.faelle.forEach((f, i) => { f.frage = frage[lang ? 0 : (i + 1) % 3]; f.texte = lang ? [satz[0], satz[0].split('').reverse().join('').slice(0, 157) + ' ab'] : [satz[(i + 4) % 7], satz[(i + 2) % 7]]; });
    /** Einen Fall bis zur Aufloesung bringen. w: 'echt' | 'falsch' | 'beide' */
    const fall = w => {
      idtTippenAuf(); const f = s.faelle[s.nr], echt = f.echt < 0 ? 2 : f.echt;
      s.hostEin[f.frager] = { wahl: w === 'beide' ? 2 : w === 'echt' ? echt : f.echt === 0 ? 1 : 0 };
      idtMuss().forEach((p, i) => { if (p.uid !== f.frager) s.eingaben[p.key] = { runde: s.round, fertig: true, wahl: i % 3 === (w === 'echt' ? 2 : 1) ? echt : f.echt === 0 ? 1 : 0 }; });
      idtAufloesen();
    };
    const fertig = () => { Math.random = mr; if (/^(idt-(aufloesung|reingefallen|beide|ehrung)|gm-idt)$/.test(z)) { s.start -= 60000; idtRender(); } };
    if (z === 'idt' || z === 'idt-drei') return fertig();
    idtRegelZeigen(); if (z === 'idt-regel') return fertig();
    const schreiben = nr => { idtMuss().forEach((p, i) => { if (i % 3) s.hostEin[p.uid] = { text: 'Was machst du, wenn keiner guckt?', texte: Object.fromEntries(idtAufgaben(s.faelle).map(a => [a.id, 'x'])) }; }); s.zeitEnde = Date.now() + nr * 1000; idtFortschrittZeigen(); updateGamemaster(); };
    for (let r = 0; r < s.runden; r++) {
      const art = idtArt();
      if (art === 'wort' && z === 'idt-wort') return fertig();
      if (art === 'doppelt' && z === 'idt-doppelt') return fertig();
      idtFragenAuf(); if (z === 'idt-fragen') { schreiben(42); return fertig(); }
      idtFragenZu(); if ((z === 'idt-antworten' && art === 'wort') || z === 'gm-idt-schreiben') { schreiben(98); return fertig(); }
      idtAntwortenZu(); texte(); idtRender();
      if (z === 'idt-frage') return fertig();
      if (z.startsWith('idt-fall')) { idtTippenAuf(); if (lang) idtHostWahl(1); return fertig(); }
      for (let i = 0; i < s.faelle.length; i++) {
        if (art === 'doppelt' && z === 'idt-beide' && s.faelle[i].echt >= 0) { fall('echt'); idtNaechsterFall(s.nr); continue; }
        fall(z === 'idt-aufloesung' || z === 'idt-beide' ? 'echt' : z === 'idt-reingefallen' ? 'falsch' : (i + r) % 2 ? 'echt' : 'falsch');
        if (['idt-aufloesung', 'idt-reingefallen', 'gm-idt', 'idt-beide'].includes(z) && (z !== 'idt-beide' || art === 'doppelt')) return fertig();
        idtNaechsterFall(s.nr);
      }
      if (s.phase === 'stand') { if (z === 'idt-stand') return fertig(); if (!ring) idtNaechsteRunde(); }
    }
    if (ring) {
      s.ringFragen = ['Du verkaufst dein altes Sofa im Internet, obwohl du weißt, was darauf alles passiert ist. Wie lautet deine Anzeige?' + (/-(drei|7)$/.test(z) ? ' Bitte.' : '')];   // mit 121 Zeichen die laengste Stufe s.ringPos = 0;
      // Mit eigenem Ausweis, wo er gebraucht wird: der Wuerfel ist fest, also so lange austeilen, bis es passt.
      const will = z === 'idt-ring-selbst' ? 1 : art0 === 'idt-ring-kette' ? 0 : -1;
      idtRingAuf();
      for (let i = 0; will >= 0 && i < 60 && s.ring.karten.filter(k => k.als === k.von).length !== will; i++) idtRingAusteilen(s.dabei);
      const steht = () => { s.start -= 60000; s.ring.seit -= 60000; if (s.ring.kettenStart) s.ring.kettenStart -= 60000; idtTimerWeg(); s.ring.weiter = Date.now() + 9e6; Math.random = mr; idtRender(); };
      if (art0 === 'idt-ring') return steht();
      idtRingSchreiben(); if (art0 === 'idt-ring-schreiben') { idtMuss().forEach((p, i) => { if (i % 3) s.hostEin[p.uid] = { texte: { ring: 'x' } }; }); s.zeitEnde = Date.now() + 71000; idtFortschrittZeigen(); return fertig(); }
      idtRingSammeln(); s.ring.karten.forEach((k, i) => { k.text = [satz[0], 'Nö.', satz[4], satz[0].split('').reverse().join('').slice(0, 157) + ' ab', satz[6], satz[5], 'Sofa, kaum besessen. Flecken sind Muster. Abholung nachts, bitte keine Fragen stellen.'][i % 7]; });
      if (art0 === 'idt-ring-sichtung') return steht();
      idtRingVorlesen(0); if (art0 === 'idt-ring-tafel') return steht();
      idtRingZuordnen(); const w = s.ring.namen;
      idtMuss().forEach((p, i) => { const paare = {}, frei = w.map((_, j) => j).filter(j => w[j] !== p.uid); s.ring.karten.forEach((k, j) => { if (k.von === p.uid) return; const x = w.indexOf((i * 3 + j) % 4 < 2 ? k.von : k.als), y = frei.includes(x) ? x : frei[(i + j) % frei.length]; frei.splice(frei.indexOf(y), 1); paare['k' + j] = y; }); if (art0 !== 'idt-ring-zuordnen' && z !== 'gm-idt-ring' || i % 3) s.eingaben[p.key] = { runde: s.round, fertig: true, paare }; });
      if (z === 'gm-idt-ring') { idtRingHostFuer(idtMuss()[0].uid); return fertig(); }
      if (art0 === 'idt-ring-zuordnen') { s.zeitEnde = Date.now() + 88000; idtRender(); clearTimeout(idtFertigTimer); return fertig(); }
      idtRingAufloesen(); if (art0 === 'idt-ring-vorlauf') return steht();
      const k = s.ring.kette, bis = art0 === 'idt-ring-kette' ? Math.floor(k.length / 2) : art0 === 'idt-ring-schluss' ? k.filter(x => x.als !== x.war).length - 1 : k.length - 1;
      for (let i = 0; i <= bis; i++) idtRingSchritt(i);
      if (/kette|schluss|selbst/.test(art0)) return steht();
      idtRingSchritt(k.length); if (art0 === 'idt-ring-ganz') return steht();
      idtRingEhrung(); idtSchauAus(); const h = s.highlights.findIndex(x => x.art === 'ring'); for (let i = 0; i <= h; i++) idtHighlight(i); return fertig();
    }
    if (z === 'idt-ehrung') return fertig();
    for (let i = 0; i < s.highlights.length; i++) { idtHighlight(i); if (z === 'idt-' + s.highlights[i].art) return fertig(); }
    idtHighlight(s.highlights.length); fertig();
  }).toString() + ')(' + JSON.stringify(z) + ')')])),
  'edit-idt': () => { showScreen('idt-edit-screen'); },
  // Nicht mein Koffer: jeder Schritt mit zehn Koffern, -drei mit dreien (window.kofLeute: andere Zahl). Feste Folge
  // statt Zufall, die Uhr steht. Die Kofferbilder rechnet die Seite selbst, sie kommen einen Moment spaeter.
  ...Object.fromEntries(['kof', 'kof-drei', 'kof-vorschrift', 'kof-packen', 'kof-unter', 'kof-rollt', 'kof-roentgen', 'kof-auf', 'kof-sauber', 'kof-wer', 'kof-werauf', 'kof-stand', 'kof-finale', 'kof-finalpacken', 'kof-debatte', 'kof-schredder', 'kof-griff', 'kof-griffauf', 'kof-letzte', 'kof-ehrung', 'kof-schau', 'kof-schau-letzte', 'kof-ende', 'gm-kof', 'gm-kof-packen', 'setup-kof'].map(z => [z, new Function('(' + (function (z) {
    let n = 11; const mr = Math.random; Math.random = () => { n = (n * 16807) % 2147483647; return n / 2147483647; };
    const farben = ['#E8453C', '#F97316', '#D9A400', '#22A04C', '#3B82F6', '#8B5CF6', '#EC4899', '#14B8A6', '#7A4B2A', '#4A5560'];
    allPlayers = ['Anna', 'Bert', 'Carla', 'Dieter', 'Eva', 'Frank', 'Gina', 'Maximilian', 'Kai', 'Lena'].slice(0, window.kofLeute || (z.endsWith('-drei') ? 3 : 10)).map((name, i) => ({ key: 'p' + i, name, avatar: '🦊', color: farben[i], team: i % 2 }));
    Object.assign(roster('kof'), { selected: new Set(allPlayers.map(p => p.key)), guests: [], seeded: true });
    if (z === 'setup-kof') { const l = allPlayers; showScreen('kof-setup-screen'); Math.random = mr; setTimeout(() => { allPlayers = l; renderRosterLobby('kof'); }, 120); return; }
    fieldSet('kof-laenge', 'normal'); localStorage.removeItem('kofKoffer');
    // Unterwegs nicht zeichnen: jeder Schritt rechnete sonst seine Kofferbilder.
    const zeichnen = kofRender; kofRender = () => {};
    startKof();
    const weg = () => document.querySelectorAll('.intro-overlay,.black-backdrop,.welcome-overlay,.tut-overlay').forEach(e => e.remove());
    weg(); kofLos(); weg();
    const s = kofState, w = () => { kofWeiter(s.start); kofStopUhr(); };
    s.arten = [1, 2]; s.regeln.sort((a, b) => (b.id === 'lebt' ? 2 : b.id === 'krach' ? 1 : 0) - (a.id === 'lebt' ? 2 : a.id === 'krach' ? 1 : 0));
    const spruch = ['Dienstkleidung, bitte nicht wecken', 'Nichts. Wirklich nichts. Weiterfahren.', 'Geschenk für meine Schwiegermutter, bitte nicht rütteln'];
    /** Alle Handys geben etwas ab, jedes n-te bleibt offen. */
    const alle = offen => {
      const art = kofEingabeArt(), k = kofJetzt();
      kofMuss().forEach((p, i) => {
        if (offen && i % offen === offen - 1) return;
        const e = { runde: s.round, fertig: true };
        if (art === 'packen') { const v = s.phase === 'packen' ? s.vorschrift : null; const an = s.angebote[p.uid], boese = an.filter(id => kofVerboten(v, id)), l = (i % 3 && boese.length ? [boese[i % boese.length]] : []).concat(an.filter(id => !kofVerboten(v, id))).slice(0, kofZahl()); e.dinge = kofAutoPacken(l, l.length, l.slice(0, 1).map(id => kofPlatz(id, [])), null); e.erklaerung = spruch[i % 3]; }
        if (art === 'unter') e.ding = kofPlatz(s.unter[p.uid].angebot.find(id => i % 4 === 3 || kofVerboten(s.vorschrift, id)), s.koffer[s.unter[p.uid].koffer].dinge);
        if (art === 'roentgen') { const b = k.dinge.findIndex(l => kofVerboten(s.vorschrift, l.id)), l = k.dinge[i % 4 === 0 && b >= 0 ? b : i % 2]; const u = kofUmriss(l); e.tipp = i % 3 === 1 ? { durch: true } : { x: (u[0][0] * 2 + l.x) / 3 + i % 5, y: (u[0][1] + l.y * 2) / 3 + i % 4 }; }
        if (art === 'wer') e.wer = s.dabei.find(u => u !== p.uid && u !== k.unter);
        if (art === 'debatte') e.stimme = s.fin.verbote[i % 5 ? 0 : 1].id;
        if (art === 'griff') e.griff = i % 4 === 3 ? 0 : (i + 1) % s.dabei.length;
        s.hostEin[p.uid] = e;
      });
    };
    const fertig = () => {
      Math.random = mr; kofStopUhr(); kofRender = zeichnen;
      if (kofEingabeArt()) alle(z === 'kof-wer' ? 1 : 3);
      if (/^(kof-(auf|sauber|wer|werauf|ehrung|schau|letzte|griffauf|schredder)|kof-schau-letzte|gm-kof)$/.test(z) || z === 'kof') s.start -= 60000;
      kofRender(); if (kofEingabeArt()) kofUhrZeigen(12);
      clearTimeout(kofFertigTimer); kofTimerWeg();
    };
    if (z === 'kof' || z === 'kof-drei') return fertig();
    w(); if (z === 'kof-vorschrift') return fertig();
    w(); if (z === 'kof-packen' || z === 'gm-kof-packen') return fertig();
    alle(); w();
    const schmuggel = () => s.koffer[s.nr].dinge.some(l => kofVerboten(s.vorschrift, l.id));
    for (let i = 0; i < 140 && s.phase !== 'finale'; i++){
      if (z === 'kof-rollt' && s.schritt === 'rollt') return fertig();
      if (z === 'kof-roentgen' && s.schritt === 'roentgen' && schmuggel()) return fertig();
      if ((z === 'kof-auf' || z === 'gm-kof') && s.schritt === 'auf' && schmuggel()) return fertig();
      if (z === 'kof-sauber' && s.schritt === 'auf' && !schmuggel()) return fertig();
      if ((z === 'kof-' + s.schritt && ['wer', 'werauf'].includes(s.schritt)) || z === 'kof-' + s.phase || (z === 'kof-unter' && s.phase === 'unterschieben')) return fertig();
      alle(); w();
    }
    if (z === 'kof-finale') return fertig();
    for (let i = 0; i < 14 && s.phase === 'finale'; i++) { w(); if (z === 'kof-' + s.schritt || (z === 'kof-finalpacken' && s.schritt === 'packen')) return fertig(); alle(); }
    if (z === 'kof-ehrung') return fertig();
    w(); if (z === 'kof-schau') return fertig();
    while (s.phase === 'schau') { if (z === 'kof-schau-letzte' && s.hl === s.highlights.length - 1) return fertig(); w(); }
    fertig();
  }).toString() + ')(' + JSON.stringify(z) + ')')])),
  'edit-kof': () => { showScreen('kof-edit-screen'); },
  /* Kamera an!: jeder Schritt mit acht Leuten, -drei mit dem Praktikanten, -zehn mit dem vollen Raster. Feste Folge statt Zufall. Alle
     ziehen wie der Praktikant; was von selbst weiterliefe, steht am Ende still, damit ein Bild immer dasselbe zeigt. */
  ...Object.fromEntries(['kam', 'kam-drei', 'kam-zehn', 'kam-ansage', 'kam-zug', 'kam-warteraum', 'kam-wusch', 'kam-wusch-zehn', 'kam-sprung', 'kam-meinung', 'kam-an', 'kam-an-drei', 'kam-an-zehn', 'kam-gut', 'kam-schlimm', 'kam-unfall', 'kam-stand', 'kam-stand-zehn', 'kam-finale', 'kam-ruf', 'kam-ehrung', 'kam-schau', 'kam-ende', 'gm-kam', 'gm-kam-begehung', 'setup-kam'].map(z => [z, new Function('(' + (function (z) {
    let n = 11; const mr = Math.random; Math.random = () => { n = (n * 16807) % 2147483647; return n / 2147483647; };
    allPlayers = ['Anna', 'Bert', 'Carla', 'Dieter', 'Eva', 'Frank', 'Maximiliane-Alexandra', 'Hugo', 'Kai', 'Lena'].slice(0, z.endsWith('-drei') ? 3 : z.endsWith('-zehn') ? 10 : 8).map((name, i) => ({ key: 'p' + i, name, avatar: '🦊', color: '#E8453C', team: i % 2 }));
    Object.assign(roster('kam'), { selected: new Set(allPlayers.map(p => p.key)), guests: [], seeded: true });
    if (z === 'setup-kam') { const l = allPlayers; showScreen('kam-setup-screen'); Math.random = mr; setTimeout(() => { allPlayers = l; renderRosterLobby('kam'); }, 120); return; }
    fieldSet('kam-rounds', z === 'kam-ehrung' || z === 'kam-schau' || z === 'kam-ende' ? 3 : 5); fieldSet('kam-finale', 'an');
    startKam();
    const weg = () => document.querySelectorAll('.intro-overlay,.black-backdrop,.welcome-overlay,.tut-overlay').forEach(e => e.remove());
    weg(); kamLos(); weg();
    const s = kamState, was = z.replace(/-(drei|zehn)$/, '');
    /** Still stehen: ab Sekunde, Bewegung angehalten. */
    const fertig = (ab, haken) => { kamWeckerWeg(); Math.random = mr; s.start -= (ab === undefined ? 50 : ab) * 1000; if (s.bis) s.bis = Date.now() + 9000; if (haken) kamDabei().forEach((p, i) => { if (i % 3 && p.key) s.eingaben[p.key] = { runde: s.round, art: 'nichts' }; }); kamRender(); kamWeckerWeg(); document.getElementById('kam-buehne').classList.add('steht'); };
    const ziehen = () => kamDabei().forEach(p => { if (p.key) { const nb = kamNebenan(p.uid); s.eingaben[p.key] = { runde: s.round, ...kamPraktikant(s.raeume[p.uid], Object.fromEntries(Object.keys(nb).map(r => [r, s.raeume[nb[r]].map((d, i) => d ? i : -1).filter(i => i >= 0)])), { klauen: kamKlauenOffen(), tuer: kamTuerFrei(p.uid) }, id => kamDingWert(id, s.meinung, s.werte), Math.random) }; } });
    /** Weiter bis zu einem Schritt. */
    const bis = (phase, schritt, wenn) => { for (let i = 0; i < 900; i++) { if (s.phase === phase && s.schritt === schritt && (!wenn || wenn())) return; if (s.phase === 'intro') kamRundeAuf(); else if (s.schritt === 'stand') { if (s.runde + 1 < s.runden) kamRundeAuf(); else kamFinaleAuf(); } else { if (s.schritt === 'zug') { ziehen(); if (s.phase === 'finale' && s.gong === 3) s.eingaben[kamDabei().find(p => p.key).key] = { runde: s.round, art: 'ruf' }; } kamSchrittEnde(); } } };
    if (was === 'kam') return fertig();
    if (was === 'kam-ansage') { bis('runde', 'ansage'); return fertig(); }
    if (was === 'kam-zug') { bis('runde', 'zug', () => s.runde === 1 && s.gong === 3); return fertig(50, true); }
    if (was === 'gm-kam') { bis('runde', 'zug', () => s.runde === 2 && s.gong === 3); ziehen(); return fertig(); }
    if (was === 'kam-warteraum') { bis('runde', 'zug', () => s.gong === 5); return fertig(1, true); }
    if (was === 'kam-wusch') { bis('runde', 'wusch', () => s.runde === 1 && s.tuer.length && s.wege.some(w => w.art === 'klauen' && w.ergebnis === 'ok')); return fertig(1.45); }
    if (was === 'kam-sprung') { bis('runde', 'sprung'); return fertig(.95); }
    if (was === 'kam-meinung') { bis('runde', 'ansage', () => s.meinung); return fertig(); }
    if (was === 'kam-an') { bis('runde', 'an', () => s.runde === 2); return fertig(); }
    if (['kam-gut', 'kam-schlimm', 'kam-unfall', 'gm-kam-begehung'].includes(was)) { bis('runde', 'begehung', () => s.runde === 2 && s.karten.length === 3); return fertig(5.5 + 6 * Math.max(0, ['kam-gut', 'kam-schlimm', 'kam-unfall'].indexOf(was))); }
    if (was === 'kam-stand') { bis('runde', 'stand', () => s.runde === 1); return fertig(); }
    if (was === 'kam-finale') { bis('finale', 'ansage'); return fertig(); }
    if (was === 'kam-ruf') { bis('finale', 'an'); return fertig(); }
    bis('ehrung', '');
    if (was === 'kam-ehrung') return fertig();
    kamHighlight(0);
    if (was === 'kam-schau') return fertig();
    for (let i = 1; i <= s.highlights.length; i++) kamHighlight(i);
    fertig();
  }).toString() + ')(' + JSON.stringify(z) + ')')])),
  'edit-kam': () => { showScreen('kam-edit-screen'); },
  tp: () => {
    const mr = Math.random; Math.random = () => 0; startTp(); Math.random = mr;
    document.querySelectorAll('.intro-overlay,.black-backdrop,.welcome-overlay').forEach(e => e.remove());
    showScreen('tp-screen'); tpBuildWheel(); tpRender();
    const mr2 = Math.random; Math.random = () => 0; tpDrawQuestion(0); Math.random = mr2;
    tpShowAnswer();
  },
  ergebnis: () => {
    const mr = Math.random; Math.random = () => 0; startGameActual(); Math.random = mr;
    document.querySelectorAll('.intro-overlay,.black-backdrop,.welcome-overlay').forEach(e => e.remove());
    state.scores = state.scores.map((_, i) => 180 - i * 45);
    showResults();
    document.querySelectorAll('.confetti-p').forEach(e => e.remove());
  },
  turnier: () => {
    const spiele = Object.keys(TOURNAMENT_GAMES);
    tournament = tournamentClean({
      name: 'Spieleabend', teams: ['Team Rot', 'Team Blau', 'Team Grün', 'Team Gelb'],
      games: spiele.concat(spiele).slice(0, 6).map((game, i) => ({
        game, weight: 1 + (i % 2), date: '2026-10-10', secret: false,
        done: i < 4, scores: i < 4 ? [300 - i * 20, 250, 180 + i * 30, 120] : null,
      })),
    });
    tournamentShowBoard();
  },
  // Host-Seite des Turniers (Spielplan-Editor, Depot offen). Kommt nicht auf
  // die Leinwand und darf scrollen - deshalb ohne Hoehenpruefung
  // (HOST_SEITEN). Da fuer die Farben in hellen Richtungen (56de705 ff.).
  'turnier-host': () => {
    const spiele = Object.keys(TOURNAMENT_GAMES);
    tournament = tournamentClean({
      name: 'Spieleabend', teams: ['Team Rot', 'Team Blau', 'Team Grün', 'Team Gelb'],
      games: spiele.concat(spiele).slice(0, 6).map((game, i) => ({
        game, weight: 1 + (i % 2), date: 'Freitag', secret: i === 5,
        done: i < 3, scores: i < 3 ? [300 - i * 20, 250, 180 + i * 30, 120] : null,
      })),
    });
    tournamentDataOpen = true;
    showScreen('tournament-screen'); renderTournament();
  },
  'wwm-joker': () => {
    startWwmActual();
    document.querySelectorAll('.intro-overlay,.black-backdrop,.welcome-overlay').forEach(e => e.remove());
    showScreen('wwm-screen'); loadWwmQuestion();
    const mr = Math.random; Math.random = () => 0.5; wwmAudience(); Math.random = mr;
  },
};
AUFBAU.gm = AUFBAU.feud;
// gm-menu baut Jeopardy auf; beendet wird danach in hostSeite().
AUFBAU['gm-menu'] = AUFBAU.jeop;
/* gm-strahl zeigt dasselbe Spiel wie jeop-strahl-bild, nur wird davon das
   GM-Panel abgelichtet statt der Leinwand: 'gm' baut Feud auf, die
   Strahl-Reihe mit Bildern, die Lueckenknoepfe und richtig/falsch standen
   deshalb in keinem Bild.

   Als Alias, nicht als eigene Funktion, die die andere aufruft: shots.js
   gibt den Aufbau mit page.evaluate(AUFBAU[show]) in den Browser, und dabei
   geht nur der Rumpf mit - ein Aufruf von AUFBAU[...] darin faende dort
   nichts. Ein Alias zeigt auf dieselbe Funktion und ist damit genauso
   geschlossen wie das Original. */
AUFBAU['gm-strahl'] = AUFBAU['jeop-strahl-bild'];

// Node (shots.js) und Browser (Durchgeh-Seite) aus einer Datei bedienen.
// Im Browser muss AUFBAU ausdruecklich ans window: ein const auf oberster
// Ebene eines klassischen Scripts landet dort NICHT von allein (anders als
// var), und die Durchgeh-Seite greift aus ihrem Rahmen darauf zu.
if (typeof module !== 'undefined' && module.exports) module.exports = { AUFBAU };
else if (typeof window !== 'undefined') window.AUFBAU = AUFBAU;
