/* Schreibzeit und Hintergrundmusik der Jury: Host, Beamer und ein Handy an EINER Ersatz-Datenbank (fbshared.js),
   die Live-Datenbank wird nie beruehrt.   node tools/shots/juryzeit.js   (rund 45 s, GPU=1 fuer die 3D-Buehne)
   Prueft: Vorgabe 90 s, Uhr auf Beamer und Handy gleich, Entwurf ohne „Abschicken" zaehlt, von selbst eingesammelt,
   Gast ohne Satz haelt an, Neuladen zaehlt weiter, Musik laeuft/wechselt/verstummt. Bilder: out/juryzeit-*.png */
'use strict';
const path = require('path'), fs = require('fs'), B = require('./basis.js'), OUT = path.join(__dirname, 'out'), DB = fs.readFileSync(path.join(__dirname, 'fbshared.js'), 'utf8');
let ok = 0, fehl = 0; const check = (n, c, i) => { c ? ok++ : fehl++; console.log((c ? 'OK   ' : 'FEHL ') + n + (i === undefined ? '' : '  ' + JSON.stringify(i))); }, warte = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const s = await B.start(), f = [], c = await s.ctx({}); fs.mkdirSync(OUT, { recursive: true });
  await c.route('**/firebase-database-compat.js', r => r.fulfill({ contentType: 'application/javascript', body: DB }));
  await c.addInitScript(() => { if (location.pathname.startsWith('/buzzer')) localStorage.setItem('buzzAccount', JSON.stringify({ key: 'anna', name: 'Anna', avatar: '🦊', color: '#22C55E' })); });
  const h = await B.host(c, s.base, '', f, 'Host'); await h.mouse.click(5, 5); h.on('dialog', d => d.accept());
  const konten = () => h.evaluate(() => firebase.database().ref('buzzer/players').set({ anna: { name: 'Anna', team: null, avatar: '🦊', color: '#22C55E', seen: Date.now(), stats: { buzzes: 0, wins: 0, games: 0 } } })); await konten();
  const vor = await h.evaluate(() => { localStorage.removeItem('jurySettings'); showScreen('jury-setup-screen'); const a = fieldVal('jury-time'); storeSetJson('jurySettings', { runden: 3, anzahl: 2, zeit: 60 }); juryLoadSettings(); const b = fieldVal('jury-time'); storeSetJson('jurySettings', { zeit: 60, v: 2 }); juryLoadSettings(); const d = fieldVal('jury-time'); localStorage.removeItem('jurySettings'); return [a, b, d]; });
  check('Vorgabe 90, alte 60 wird 90, neu gewaehlte 60 bleibt', vor.join() === '90,90,60', vor);
  const b = await B.beamer(c, h, f, ''), p = await c.newPage(); p.on('pageerror', e => f.push('Handy: ' + e.message)); await p.setViewportSize({ width: 390, height: 780 }); await p.goto(s.base + '/buzzer/', { waitUntil: 'domcontentloaded' }); await warte(1200);
  const los = (sek, gast) => h.evaluate(([sek, gast]) => {
    showScreen('jury-setup-screen'); fieldSet('jury-time', sek); const leute = [{ key: 'anna', name: 'Anna', avatar: '🦊', color: '#22C55E' }]; allPlayers = leute;
    Object.assign(roster('jury'), { selected: new Set(['anna']), guests: ['Gast'], seeded: true }); window.runIntroThen = () => {}; startJury(); document.querySelectorAll('.black-backdrop,.intro-overlay').forEach(x => x.remove()); showScreen('jury-screen'); juryPhase('thema'); juryOeffnen(); if (gast) juryHostText(juryState.players.find(x => !x.key).uid, gast); return juryState.players.length; }, [sek, gast]);
  const uhren = async () => [await h.textContent('#jury-timer'), await b.textContent('#jury-timer'), await p.textContent('#jury-uhr')];
  check('zwei Teilnehmer', await los(90, '') === 2); await warte(1300); const u = await uhren(); const sek = t => { const m = /(\d+):(\d\d)/.exec(t || ''); return m ? m[1] * 60 + +m[2] : -1; };
  check('Uhr laeuft auf Host, Beamer und Handy', u.every(t => sek(t) >= 86 && sek(t) <= 90) && Math.max(...u.map(sek)) - Math.min(...u.map(sek)) <= 1, u);
  await b.bringToFront(); await warte(2500); await b.screenshot({ path: path.join(OUT, 'juryzeit-beamer.png') }); await p.bringToFront(); await p.screenshot({ path: path.join(OUT, 'juryzeit-handy.png') });
  const m1 = await h.evaluate(() => JURY_MUSIK.lage); await warte(1500); const m2 = await h.evaluate(() => JURY_MUSIK.lage);
  check('Musik und Keller laufen', m1.laeuft && m2.zeit > m1.zeit + 1 && m2.laut > .3 && m2.keller.length === 1 && m2.keller[0][1] > .2, [m2.stueck && m2.stueck.split('/').pop(), +m2.zeit.toFixed(1), m2.laut, m2.keller]);
  // Neuladen mitten im Schreiben
  await h.evaluate(() => updateGamemaster()); await warte(700); await h.reload({ waitUntil: 'domcontentloaded' }); await h.waitForFunction(() => typeof resumeGame === 'function' && document.readyState === 'complete'); await h.mouse.click(5, 5); await konten(); await h.evaluate(() => { const g = document.getElementById('host-gate'); if (g) g.style.display = 'none'; resumeGame(); }); await warte(900);
  const r = sek(await h.textContent('#jury-timer')); check('nach Neuladen zaehlt sie weiter', r > 60 && r < 86, r);
  // Kurze Runde: Handy schreibt nur, schickt nicht ab
  await los(12, 'Der Satz vom Gast.'); await warte(1500); await p.fill('#jury-text', 'Nur ein Entwurf vom Handy'); await h.waitForFunction(() => document.getElementById('jury-timer').classList.contains('knapp'), null, { polling: 200, timeout: 9000 }); await warte(2500);
  await p.screenshot({ path: path.join(OUT, 'juryzeit-knapp.png') }); await p.evaluate(() => { const t = document.getElementById('jury-text'); t.value += ' in letzter Sekunde'; });
  await h.waitForFunction(() => juryState.phase === 'text', null, { polling: 200, timeout: 14000 }).catch(() => {});
  const e = await h.evaluate(() => [juryState.phase, juryState.texte.map(t => t.text), document.getElementById('jury-timer').textContent]);
  check('von selbst eingesammelt, Entwurf zaehlt', e[0] === 'text' && e[1].includes('Nur ein Entwurf vom Handy in letzter Sekunde') && e[1].length === 2 && !e[2], e);
  await h.evaluate(() => juryUndo()); await warte(2600); check('Undo: zurueck ins Schreiben, ohne sofort wieder einzusammeln', await h.evaluate(() => juryState.phase === 'schreiben' && !juryState.zeitEnde));
  // Gast ohne Satz: wartet auf den Host
  await los(1, ''); await warte(4200); const g = await h.evaluate(() => [juryState.phase, juryState.timeUp, document.getElementById('jury-timer').textContent]); check('Gast ohne Satz: „Zeit um!", Host entscheidet', g[0] === 'schreiben' && g[1] && /Zeit um/.test(g[2]), g);
  // Musik: Wechsel, Schalter, Ende
  const vorher = await h.evaluate(() => { const l = JURY_MUSIK.lage; return l.stueck; });
  await h.evaluate(() => juryMusikUmschalten()); await warte(2600); check('Schalter: aus', !(await h.evaluate(() => JURY_MUSIK.lage.laeuft)));
  await h.evaluate(() => juryMusikUmschalten()); await warte(1500); check('Schalter: wieder an', await h.evaluate(() => JURY_MUSIK.lage.laeuft && !!JURY_MUSIK.lage.stueck), vorher && vorher.split('/').pop());
  await h.evaluate(() => juryQuit()); await warte(2600); check('Menue: still', !(await h.evaluate(() => JURY_MUSIK.lage.laeuft)));
  check('keine JS-Fehler', !f.length, f.slice(0, 4)); console.log(`\n${ok} OK, ${fehl} FEHL`); await s.ende(); process.exit(fehl ? 1 : 0);
})().catch(e => { console.log('ABBRUCH', String(e.stack || e).slice(0, 500)); process.exit(1); });
