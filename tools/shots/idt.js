/* Identitaeter im Ganzen, nie gegen die echte Datenbank (fbshared.js).   GPU=1 node tools/shots/idt.js [regeln|spiel|handys|layout]
   regeln   10.000 Verteilungen je Spielerzahl (3 bis 10) und Rundenart, Punktevergabe Fall fuer Fall, Fragenkatalog (~20 s)
   spiel    zwei ganze Spiele mit 3 und mit 8 gespielten Handys bis zum Endstand, F5 in jeder Eingabephase, Undo,
            kein Verrat in data-spiel, kopf und fremden Auftraegen, stummes Handy (~100 s)
   handys   dasselbe mit 3 und 8 echten Handyseiten (buzzer/index.html), die sich selbst bedienen (~4 min)
   layout   jede Phase in jeder Design-Richtung, 1280x720 und 1920x1080: nichts ragt heraus, nichts wird abgeschnitten (~60 s)
   Ohne Angabe alles. Bilder: out/idt-*.png. Code 1 bei Fehlern. */
'use strict';
const path = require('path'), fs = require('fs'), B = require('./basis.js'), OUT = path.join(__dirname, 'out'), DB = fs.readFileSync(path.join(__dirname, 'fbshared.js'), 'utf8');
const was = process.argv[2] || 'alles', soll = t => was === 'alles' || was === t, warte = ms => new Promise(r => setTimeout(r, ms));
let ok = 0, fehl = 0;
const check = (n, c, i) => { c ? ok++ : fehl++; if (!c || !n.startsWith('·')) console.log((c ? 'OK   ' : 'FEHL ') + n + (i === undefined ? '' : '  ' + JSON.stringify(i).slice(0, 600))); };

/* ── Regeln ── */
async function regeln(h) {
  const r = await h.evaluate(() => {
    const aus = {}, N = 10000, fehler = [];
    for (let n = 3; n <= 10; n++) for (const art of ['normal', 'wort', 'finale']) {
      const uids = Array.from({ length: n }, (_, i) => 'u' + i), z = { zwei: 0, last: {}, beide: 0, platz1: 0, echte: 0 }, t0 = performance.now(); let schlimm = 0;
      const f = (w, x) => { if (fehler.length < 8) fehler.push([n, art, w, x]); };
      for (let k = 0; k < N; k++) {
        const l = idtVerteilen(uids, art, {}), auf = idtAufgaben(l), rolle = k2 => { const m = {}; l.forEach(x => { m[x[k2]] = (m[x[k2]] || 0) + 1; }); return uids.every(u => m[u] === 1); };
        if (l.length !== n) f('Zahl der Faelle', l.length);
        if (!rolle('frager') || !rolle('ziel')) f('Zeuge oder Ziel nicht genau einmal');
        const beide = l.filter(x => x.echt < 0);
        l.forEach(x => {
          const fa = x.unter.filter(Boolean);
          if (x.frager === x.ziel || fa.includes(x.frager) || fa.includes(x.ziel)) f('Rollen nicht verschieden', x);
          if (x.echt < 0 ? fa.length !== 2 || (n > 3 && fa[0] === fa[1]) : fa.length !== 1 || x.unter[x.echt] !== null) f('unter passt nicht zu echt', x);
          if (x.echt >= 0) { z.echte++; if (!x.echt) z.platz1++; }
        });
        if (art === 'finale' ? beide.length !== idtAnzahlBeide(n) || !beide.length : beide.length) f('Zahl beide falsch', beide.length);
        const m = {}; auf.forEach(a => { m[a.uid] = (m[a.uid] || 0) + 1; }); const werte = uids.map(u => m[u] || 0);
        if (Math.min(...werte) < 1 || Math.max(...werte) > 3 || auf.length !== 2 * n) f('Aufgaben je Kopf', werte);
        if (art !== 'finale' && werte.some(w => w !== 2)) f('nicht genau zwei Aufgaben', werte);
        if (art !== 'finale' && !uids.every(u => l.filter(x => x.unter.includes(u)).length === 1)) f('Faelscher nicht genau einmal');
        if (new Set(auf.map(a => a.id)).size !== auf.length) f('Aufgabennummern doppelt');
        if (werte.every(w => w === 2)) z.zwei++; schlimm = Math.max(schlimm, ...werte); z.beide += beide.length;
      }
      aus[n + ' ' + art] = [+(z.zwei / N * 100).toFixed(1), schlimm, +(z.beide / N).toFixed(2), +(z.platz1 / z.echte * 100).toFixed(1), Math.round(performance.now() - t0)];
    }
    // Drei Runden am Stueck: wie oft trifft man denselben wieder?
    const wieder = {}; for (let n = 3; n <= 10; n++) { let w = 0; for (let k = 0; k < 400; k++) { const p = {}, uids = Array.from({ length: n }, (_, i) => 'u' + i); ['normal', 'wort', 'finale'].forEach(art => idtVerteilen(uids, art, p).forEach(x => { const s = 'z ' + x.frager + ' ' + x.ziel; if (p[s]) w++; p[s] = (p[s] || 0) + 1; x.unter.forEach(u => { if (u) { const y = 'f ' + u + ' ' + x.ziel; p[y] = (p[y] || 0) + 1; } }); })); } wieder[n] = +(w / 400).toFixed(2); }
    // Punkte: jede Wahl des Zeugen gegen jede Lage, einfach und doppelt
    const fall = (echt, wahl, tipps) => ({ ziel: 'Z', frager: 'F', unter: echt < 0 ? ['A', 'B'] : echt ? ['A', null] : [null, 'A'], echt, wahl, tipps }), P = (e, w, t, x) => { const r2 = idtPunkte(fall(e, w, t || {}), x || 1); return r2.punkte.map(q => q.uid + q.plus).sort().join() + (r2.richtig ? ' ja' : ' nein'); };
    const punkte = [[P(0, 0), 'F3,Z2 ja'], [P(1, 1), 'F3,Z2 ja'], [P(0, 1), 'A3 nein'], [P(1, 0), 'A3 nein'], [P(0, null), ' nein'], [P(0, 2, {}, 2), 'A6 nein'], [P(-1, 2, {}, 2), 'F6 ja'], [P(-1, 0, {}, 2), 'A6 nein'], [P(-1, 1, {}, 2), 'B6 nein'],
      [P(0, 0, { C: 0, D: 1 }), 'C1,F3,Z2 ja'], [P(0, 1, { C: 0, D: 1 }), 'A3,C1 nein'], [P(-1, 0, { C: 2, D: 1 }, 2), 'A6,C2 nein'], [P(1, 1, { C: 1 }, 2), 'C2,F6,Z4 ja']].filter(x => x[0] !== x[1]);
    const fr = IDT_FRAGEN, wo = IDT_WOERTER;
    return { aus, fehler, wieder, punkte, katalog: [fr.length, new Set(fr).size, Math.max(...fr.map(x => x.length)), fr.filter(x => !/[?.]$/.test(x)).length, fr.filter(x => /^Wie (viel|oft|alt|lange|groß|schwer)/.test(x)).length, wo.length, new Set(wo).size],
      arten: [1, 2, 3, 4].map(x => idtArten(x).join('+')), figur: [idtFigurSauber({ haut: 'rot', kopf: 'x', haar: 'dutt' }), JSON.stringify(idtZufallsFigur('a')) === JSON.stringify(idtZufallsFigur('a')), new Set(Array.from({ length: 200 }, (_, i) => JSON.stringify(idtZufallsFigur('k' + i)))).size] };
  });
  // Figuren aus einer Datei: ueber den Namen, auch wenn der Account erst spaeter kommt (Namen hier erfunden)
  const d = await h.evaluate(async () => {
    const alt = allPlayers, f1 = { haut: '#112233', kopf: 'lang', haar: 'mittelscheitel', haarfarbe: '#221100', bart: 'henri', bartfarbe: '#334455', brille: 'rund', brillenfarbe: '#665544', nase: 'lang', augen: 'muede', augenfarbe: '#778899', brauen: 'buschig', brauenfarbe: '#221144', mund: 'schief', lippen: 'schmal', kleidung: 'jacke', farbe: '#010203', farbe2: '#a0b0c0', muster: 'kritzel', ausschnitt: 'v', rahmen: 'duenn', zerzaust: true, extra: 'kette' };
    const gl = (x, y) => JSON.stringify(x) === JSON.stringify(y), zu = n => idtFigurVon(n.toLowerCase(), n), an = l => { allPlayers = l.map(n => ({ key: n.toLowerCase(), name: n })); }, r = {};
    an(['Zora']); Object.assign(roster('idt'), { selected: new Set(['zora']), guests: [], seeded: true }); idtFigurSetzen('zora', idtZufallsFigur('x'));
    // Warten, bis die Datei wirklich gelesen ist: feste 250 ms reichten unter Last nicht immer.
    const lies = FileReader.prototype.readAsText; let gelesen = Promise.resolve(); FileReader.prototype.readAsText = function (...a) { gelesen = new Promise(ok => this.addEventListener('loadend', () => setTimeout(ok, 0))); lies.apply(this, a); };
    const lade = async text => { const t = new DataTransfer(), i = document.createElement('input'); i.type = 'file'; t.items.add(new File([text], 'f.json')); i.files = t.files; importIdtFiguren({ target: i }); await gelesen; };
    await lade(JSON.stringify({ figuren: [{ name: ' ZO ra', namen: ['Zor Eins', 'zorzwei', 'ZORA', 7, ''], figur: f1 }, { name: 'Knut  Spät', figur: { ...f1, haar: 'unbekannt', augenfarbe: 'blau', brauen: 7, zerzaust: 'ja', lippen: null } }, { name: '', figur: f1 }, { figur: f1 }, null] }));
    r.info = document.getElementById('idt-figuren-info').textContent; r.alleFelder = Object.keys(f1).every(k => zu('Zora')[k] === f1[k]);
    r.weitereNamen = gl(zu('zoreins'), zu('Zora')) && gl(zu('ZorZwei'), zu('Zora')); r.keinTeiltreffer = ['Zor', 'Zorax', 'zorzwei2', 'eins'].every(n => gl(zu(n), idtZufallsFigur(n.toLowerCase())));
    an(['Zora', 'knut spät']); const k = zu('knut spät'); r.spaeter = k.haar === 'glatze' && !('augenfarbe' in k) && k.brauen === 'normal' && !('zerzaust' in k) && k.lippen === 'normal' && k.haut === '#112233';
    idtFigurOffen = 'zora'; idtFigurFeld('bartfarbe', ''); r.angepasst = !('bartfarbe' in zu('Zora')); idtFigurZurueck(); r.zurueck = zu('Zora').bartfarbe === '#334455';
    const vor = JSON.stringify(idtEingelesen), dl = window.downloadJSON; let raus = null; await lade('{"figuren":[]}'); await lade('kaputt'); r.kaputtAendertNichts = JSON.stringify(idtEingelesen) === vor && JSON.stringify(idtFigurenAus(storeGetJson('idtFigurenNamen'))) === vor;
    window.downloadJSON = x => { raus = JSON.parse(JSON.stringify(x)); }; exportIdtFiguren(); window.downloadJSON = dl; r.export = gl(raus.figuren.map(x => [x.name, x.namen]), [['ZO ra', ['Zor Eins', 'zorzwei']], ['Knut  Spät', undefined]]) && raus.figuren.every(x => x.figur.muster === 'kritzel' && x.figur.farbe2 === '#a0b0c0');
    await lade(JSON.stringify(raus)); r.hinUndZurueck = JSON.stringify(idtEingelesen) === vor;
    await lade(JSON.stringify({ figuren: [{ name: 'Zor Eins', figur: { ...f1, haut: '#998877' } }] })); r.nameWandert = zu('ZorEins').haut === '#998877' && zu('Zora').haut === '#112233' && idtEingelesen.length === 3;
    idtEingelesen = []; idtFiguren = {}; localStorage.removeItem('idtFigurenNamen'); localStorage.removeItem('idtFiguren'); allPlayers = alt; return r;
  });
  check('Figuren einlesen: weitere Namen, kein Teiltreffer, spaeterer Account, Rangfolge, kaputte Datei, Export', Object.entries(d).every(([k, v]) => k === 'info' || v === true) && /^2 Figuren geladen, 1 davon hat/.test(d.info), d);
  console.log('     Spieler Art: % genau zwei Aufgaben, meiste Aufgaben, Faelle „beide falsch", % echt auf Platz 1, ms'); Object.entries(r.aus).forEach(([k, v]) => console.log('     ' + k.padEnd(10), v.join('  ')));
  check('240.000 Verteilungen halten alle Bedingungen', !r.fehler.length, r.fehler);
  check('Platz des Echten ist Zufall (48 bis 52 %)', Object.values(r.aus).every(v => v[3] > 48 && v[3] < 52));
  check('Finale ab fuenf Leuten: immer genau zwei Aufgaben', [5, 6, 7, 8, 9, 10].every(n => r.aus[n + ' finale'][0] === 100), [5, 6, 7, 8, 9, 10].map(n => r.aus[n + ' finale'][0]));
  check('Wiederholte Befragungen je Spiel (drei Runden), ab vier Leuten hoechstens eine', [4, 5, 6, 7, 8, 9, 10].every(n => r.wieder[n] <= 1), r.wieder);
  check('Punkte in allen 13 Lagen', !r.punkte.length, r.punkte);
  check('Katalog: ab 120 Fragen, ab 60 Woerter, keine doppelt, keine reine Zahlenfrage', r.katalog[0] >= 120 && r.katalog[1] === r.katalog[0] && r.katalog[2] <= 120 && !r.katalog[3] && !r.katalog[4] && r.katalog[5] >= 60 && r.katalog[6] === r.katalog[5], r.katalog);
  check('Rundenarten', r.arten.join(' ') === 'normal normal+finale normal+wort+finale normal+wort+wort+finale', r.arten);
  check('Figur: Unbekanntes faellt auf den ersten Wert, Zufall haengt am Schluessel', r.figur[0].haut === '#F0CDA8' && r.figur[0].kopf === 'rund' && r.figur[0].haar === 'dutt' && r.figur[1] && r.figur[2] > 190, r.figur[2]);
}

/* ── Ein ganzes Spiel ── */
async function spiel(s, n, f) {
  const c = await s.ctx({}); await c.route('**/firebase-database-compat.js', r => r.fulfill({ contentType: 'application/javascript', body: DB }));
  const h = await B.host(c, s.base, '', f, 'Host ' + n); await h.mouse.click(5, 5);
  // Die Handys: eine zweite Seite an derselben Datenbank, die nur liest, was ein Handy lesen darf.
  const p = await c.newPage(); p.on('pageerror', e => f.push('Handys: ' + e.message));
  await p.route('**/handys', r => r.fulfill({ contentType: 'text/html', body: '<script>window.firebase={apps:[],initializeApp(){return {}}}</script><script>' + DB + '</script>' })); await p.goto(s.base + '/handys'); await warte(500);
  const keys = ['anna', 'bert', 'carla', 'dieter', 'eva', 'frank', 'gina', 'hugo'].slice(0, n);
  await p.evaluate(keys => {
    const db = firebase.database(), H = window.H = { kopf: null, auf: {}, an: true, stumm: new Set(), log: [], fertig: {}, falschRund: 0 };
    db.ref('buzzer/players').set(Object.fromEntries(keys.map((k, i) => [k, { name: k[0].toUpperCase() + k.slice(1), avatar: '🦊', color: '#22C55E', team: i % 2, seen: Date.now() }])));
    const tu = k => {
      const a = H.auf[k], t = H.kopf; if (!H.an || !a || !t || !t.active || a.round !== t.round || a.ergebnis || H.stumm.has(k)) return; const id = k + t.round; if (H.fertig[id]) return; H.fertig[id] = 1;
      setTimeout(() => { if (!H.an) { delete H.fertig[id]; return; } const e = { runde: a.round, fertig: true };
        if (a.art === 'fragen') e.text = 'Frage von ' + k + '?'; if (a.art === 'antworten') e.texte = Object.fromEntries(a.aufgaben.map(x => [x.id, (x.rolle === 'echt' ? 'wahr' : 'gelogen') + ' von ' + k + ' ' + (x.wort || '')])); if (a.art === 'tippen') { if (a.rolle === 'echt' || a.rolle === 'faelscher') return; e.wahl = Math.floor(Math.random() * (a.beide ? 3 : 2)); }
        db.ref('buzzer/idt/answers/' + k).set(e); }, 60 + Math.random() * 250); };
    window.alle = () => keys.forEach(tu);
    db.ref('buzzer/idt/kopf').on('value', x => { H.kopf = x.val(); H.log.push(JSON.stringify(H.kopf)); alle(); });
    keys.forEach(k => db.ref('buzzer/idt/auftrag/' + k).on('value', x => { H.auf[k] = x.val(); tu(k); }));
  }, keys);
  await h.evaluate(() => showScreen('idt-setup-screen')); await h.waitForFunction(n => allPlayers.length === n, n, { polling: 100, timeout: 6000 });
  await h.evaluate(([keys, n]) => {
    fieldSet('idt-rounds', 3); window.runIntroThen = () => {}; Object.assign(roster('idt'), { selected: new Set(keys), guests: [], seeded: true });
    tournament = tournamentClean({ name: 'T', teams: ['Rot', 'Blau'], games: [{ game: 'Identitäter', weight: 1, done: false, scores: null }] }); saveTournament(); activeTournamentGameIndex = 0;
    startIdt(); idtLos(); document.querySelectorAll('.black-backdrop,.intro-overlay').forEach(x => x.remove());
  }, [keys, n]);
  // Jeder Stand der Leinwand vor der Aufloesung muss dicht sein. Nach jedem Neuladen neu anhaengen, sonst prueft es nichts.
  const waechter = () => h.evaluate(() => { window.verrat = window.verrat || []; window.gesehen = [0, 0]; new MutationObserver(() => { const d = JSON.parse(document.getElementById('idt-buehne').dataset.spiel), g = idtState.faelle[idtState.nr]; if (!d.fall || d.fall.schritt === 'aufloesung') return; gesehen[g.echt < 0 ? 1 : 0]++;
      const roh = JSON.stringify(d.fall); if (d.fall.loesung || /"unter"|echt"|"rolle|"art"/.test(roh)) verrat.push('loesung ' + roh); if (d.fall.schritt === 'frage' && d.fall.antworten.some(Boolean)) verrat.push('Antwort zu frueh'); if (d.fall.tipper !== idtState.dabei.length - 2) verrat.push('tipper ' + d.fall.tipper);
      if (d.spieler.some(q => q.fertig && q.uid !== g.frager)) verrat.push('fertig verraet Rollen'); if (d.fall.schritt === 'antworten' && document.querySelector('#idt-buehne :is(.idf-maske, .idt-stempel, .idt-wahrheit, .falsch, .echt)')) verrat.push('Buehne verraet'); }).observe(document.getElementById('idt-buehne'), { attributes: true, childList: true }); });
  await waechter();
  const st = () => h.evaluate(() => ({ phase: idtState.phase, schritt: idtState.schritt, nr: idtState.nr, runde: idtState.runde, art: idtEingabeArt(), round: idtState.round, da: idtFortschritt(), punkte: idtState.players.map(q => q.score).join(), undo: idtUndoStack.can() }));
  const bis = (w, ms) => h.waitForFunction(w, null, { polling: 100, timeout: ms || 9000 }).then(() => true, () => false), gold = () => h.evaluate(() => { const d = document.createElement('div'); d.innerHTML = idtGmControlsHtml(''); const g = d.querySelectorAll('.gm-gold'); if (g.length !== 1) return 'Goldknoepfe: ' + g.length; const w = g[0].getAttribute('onclick'); (0, eval)(w); (0, eval)(w); return w; });
  const verrat = [], neuladen = async () => { const schon = await h.evaluate(() => window.verrat || []); await h.reload({ waitUntil: 'domcontentloaded' }); await h.waitForFunction(() => typeof idtState === 'object' && document.readyState === 'complete' && idtState.active, null, { polling: 100, timeout: 8000 }); await h.evaluate(() => { const g = document.getElementById('host-gate'); if (g) g.style.display = 'none'; window.runIntroThen = () => {}; }); verrat.push(...schon); await waechter(); await warte(700); };
  const j = 'Spiel zu ' + n + ': ';
  check('· ' + j + 'Start', (await st()).phase === 'intro'); await gold(); check(j + 'Doppeldruck auf Gold macht nur einen Schritt', (await st()).phase === 'regel', await st());

  // F5 in jeder Eingabephase: die Haelfte hat abgegeben, der Rest gibt erst danach ab
  const halb = keys.slice(0, Math.ceil(n / 2)), f5 = async name => {
    await warte(900); const vor = await st(); await p.evaluate(() => { H.an = false; }); const entwurf = await p.evaluate(k => { const a = H.auf[k]; if (!a || a.art !== 'antworten') return false; firebase.database().ref('buzzer/idt/answers/' + k).set({ runde: a.round, fertig: false, texte: { [a.aufgaben[0].id]: 'Entwurf waehrend F5' } }); return true; }, keys[n - 1]);
    await neuladen(); const nach = await st(); check(j + 'F5 bei „' + name + '": gleiche Phase, gleiche Runde, Abgaben da', nach.phase === vor.phase && nach.round === vor.round && nach.art === vor.art && nach.da.done >= vor.da.done && nach.da.total === vor.da.total, [vor.da, nach.da]);
    if (entwurf) check(j + 'Entwurf von waehrend des Neuladens ist nicht verloren', await h.evaluate(k => JSON.stringify(idtState.eingaben[k] || {}).includes('Entwurf waehrend F5'), keys[n - 1])); await p.evaluate(() => { H.an = true; H.stumm.clear(); alle(); });
  };
  await p.evaluate(l => l.forEach(k => H.stumm.add(k)), keys.slice(halb.length)); await gold(); await f5('Fragen');
  check(j + 'Fragen von selbst eingesammelt', await bis(() => idtState.phase === 'antworten')); check('· ' + j + 'Fragen kommen an', await h.evaluate(() => idtState.faelle.every(x => x.frage === 'Frage von ' + x.frager + '?')), await h.evaluate(() => idtState.faelle.map(x => x.frage)));
  // Undo aus dem Schreiben zurueck: sammelt nicht sofort wieder ein, Gold geht weiter
  await p.evaluate(() => { H.an = false; }); await h.evaluate(() => idtUndo()); await warte(2200); const u1 = await st(); check(j + 'Undo zurueck zu den Fragen, bleibt stehen, Eingaben da', u1.phase === 'fragen' && u1.da.done === n, u1);
  await p.evaluate(l => { H.stumm = new Set(l); H.an = true; }, keys.slice(halb.length)); await gold(); await warte(200); check('· ' + j + 'danach weiter', (await st()).phase === 'antworten');
  await f5('Antworten'); check(j + 'Antworten von selbst eingesammelt', await bis(() => idtState.phase === 'fall')); const texte = await h.evaluate(() => idtState.faelle.every(x => x.texte.every((t, i) => t.startsWith((x.unter[i] ? 'gelogen von ' : 'wahr von ') + (x.unter[i] || x.ziel))))); check(j + 'jede Antwort liegt beim richtigen Schreiber', texte);
  // Erster Fall: F5 beim Tippen, Undo nach der Aufloesung
  await p.evaluate(l => l.forEach(k => H.stumm.add(k)), keys); await gold(); await warte(300);
  const auftrag = await p.evaluate(() => Object.values(H.auf).filter(Boolean).map(a => [a.rolle, JSON.stringify(a)])); check(j + 'Zeuge und Zuschauer bekommen keine Loesung', auftrag.filter(a => a[0] === 'zeuge').length === 1 && auftrag.filter(a => ['zeuge', 'zuschauer'].includes(a[0])).every(a => !/unter|loesung|ergebnis|"echt|faelscher/.test(a[1])) && auftrag.length === n, auftrag.map(a => a[0]));
  await f5('Tippen'); check(j + 'Tippen von selbst aufgeloest', await bis(() => idtState.schritt === 'aufloesung')); const a1 = await st(); const art = await h.evaluate(() => [JSON.parse(document.getElementById('idt-buehne').dataset.spiel).fall.loesung.art, Object.keys(IDT_ENTHUELLUNG)]); check('· ' + j + 'die Art der Enthuellung steht in der Loesung', art[1].includes(art[0]), art); await warte(300); check('· ' + j + 'Handys wissen es nicht vor der Leinwand', await p.evaluate(() => Object.values(H.auf).every(a => !a.ergebnis)));
  check(j + 'Ergebnis kommt nach der Leinwand aufs Handy', await p.waitForFunction(() => Object.values(H.auf).filter(a => a && a.ergebnis && typeof a.ergebnis.richtig === 'boolean' && typeof a.ergebnis.plus === 'number' && a.ergebnis.text).length === Object.keys(H.auf).length, null, { polling: 100, timeout: 8000 }).then(() => true, () => false));
  await p.evaluate(() => { H.an = false; }); await h.evaluate(() => idtUndo()); await warte(2000); const a2 = await st(); check(j + 'Undo nimmt Aufloesung und Punkte zurueck', a2.schritt === 'antworten' && /^0(,0)*$/.test(a2.punkte) && a2.da.done === a2.da.total, [a1.punkte, a2]);
  await gold(); check('· ' + j + 'noch einmal aufgeloest, gleiche Punkte', (await st()).punkte === a1.punkte); await p.evaluate(() => { H.an = true; });
  // Streichen und Zensieren
  if (n > 3) { const w = await h.evaluate(() => { const i = idtState.nr + 1; idtZensieren(i, 0); idtFallWeg(i + 1); return [idtTexte(idtState.faelle[i])[0], idtState.faelle[i + 1].weg]; }); check(j + 'Zensieren und Streichen vorab', /zensiert/.test(w[0]) && w[1], w); }
  // Der Rest im Schnelldurchlauf, nur Gold und Handys; ein Handy ist im Finale tot
  let runden = 0, tot = false, faelle = 0, sack = ''; for (let i = 0; i < 400; i++) {
    const x = await st(); if (x.phase === 'done') break;
    if (x.runde === 2 && x.phase === 'regel' && !tot) { tot = true; await p.evaluate(k => H.stumm.add(k), keys[0]); await h.evaluate(() => { idtState.zeiten = { fragen: 2, antworten: 3, tippen: 2 }; }); }
    if (x.art) { if (!await h.waitForFunction(r => idtState.round !== r || !idtEingabeArt(), x.round, { polling: 60, timeout: 14000 }).then(() => true, () => false)) { sack = JSON.stringify(x); break; } continue; }
    if (x.phase === 'stand') runden++; if (x.schritt === 'aufloesung') faelle++;
    const g = await gold(); if (g.startsWith('Goldknoepfe')) { sack = g + ' ' + x.phase; break; } await warte(20);
  }
  const e = await h.evaluate(() => ({ phase: idtState.phase, aktiv: idtState.active, archiv: idtState.archiv.length, art: idtState.archiv.filter(x => x.echt < 0).length, hl: idtState.highlights.map(x => x.art), bericht: idtState.bericht, turnier: tournament.games[0], summe: idtState.players.reduce((a, q) => a + q.score, 0), gm: document.getElementById('idt-buehne').innerText.length, still: idtState.archiv.flatMap(x => x.texte).filter(t => t === IDT_SCHWEIGEN).length, wort: idtState.wort }));
  check(j + 'bis zum Endstand ohne Sackgasse, auch mit totem Handy im Finale', e.phase === 'done' && !e.aktiv && !sack, sack || [e.archiv, 'Faelle', runden, 'Zwischenstaende']);
  check(j + 'alle Faelle gespielt, „beide falsch" im Finale, Schweigen fuers tote Handy', e.archiv === n * 3 - (n > 3 ? 1 : 0) && e.art === Math.max(1, Math.round(n / 3)) && e.still >= 1, [e.archiv, e.art, e.still]);
  check(j + 'Highlights hoechstens fuenf, keins doppelt', e.hl.length <= 5 && e.hl.length > 0 && new Set(e.hl).size === e.hl.length, e.hl);
  check(j + 'Turnier hat das Ergebnis', e.turnier.done === true && e.turnier.scores.reduce((a, b) => a + b, 0) === e.summe && /eingetragen/.test(e.bericht), [e.turnier.scores, e.summe]);
  const [rest, gesehen] = await h.evaluate(() => [window.verrat, window.gesehen]); verrat.push(...rest); check(j + 'nichts verraten: Leinwand, auch nicht bei „beide falsch"', !verrat.length && gesehen[0] > 0 && gesehen[1] > 0, verrat.length ? verrat.slice(0, 3) : gesehen);
  const log = await p.evaluate(() => H.log); check(j + 'nichts verraten: kopf (' + log.length + ' Staende)', log.every(l => !/unter|loesung|echt|falsch|rolle|frage"|antworten":/.test(l)) && log.filter(l => l.includes('"active":true')).every(l => { const k = JSON.parse(l); return k.wer.length === n && ['fragen', 'antworten', 'tippen'].includes(k.phase) && k.round && k.runden === 3; }), log[log.length - 1]);
  check(j + 'am Ende ist der Kanal zu', await p.evaluate(() => H.kopf.active === false && !__fbGet('buzzer/idt/auftrag')));
  await c.close();
}

/* ── Dasselbe mit den echten Handyseiten (buzzer/index.html) ── */
async function echt(s, n, f) {
  const c = await s.ctx({}), j = 'Echte Handys (' + n + '): '; await c.route('**/firebase-database-compat.js', r => r.fulfill({ contentType: 'application/javascript', body: DB }));
  const h = await B.host(c, s.base, '', f, 'Host echt'); await h.mouse.click(5, 5); const keys = ['anna', 'bert', 'carla', 'dieter', 'eva', 'frank', 'gina', 'hugo'].slice(0, n), konto = (k, i) => ({ key: k, name: k[0].toUpperCase() + k.slice(1), avatar: '🦊🐻🐸🐼🐯🐷🐵🐔'.match(/./gu)[i], color: '#22C55E' });
  await h.evaluate(l => firebase.database().ref('buzzer/players').set(Object.fromEntries(l.map((k, i) => [k.key, { name: k.name, avatar: k.avatar, color: k.color, team: i % 2, seen: Date.now(), stats: { buzzes: 0, wins: 0, games: 0 } }]))), keys.map(konto));
  await h.evaluate(() => showScreen('idt-setup-screen')); await h.waitForFunction(n => allPlayers.length === n, n, { polling: 100, timeout: 6000 });
  const ps = []; for (let i = 0; i < n; i++) { const p = await c.newPage(); p.on('pageerror', e => f.push('Handy ' + keys[i] + ': ' + e.message)); await p.setViewportSize({ width: 390, height: 780 }); await p.addInitScript(k => { localStorage.setItem('buzzAccount', JSON.stringify(k)); }, konto(keys[i], i)); await p.goto(s.base + '/buzzer/', { waitUntil: 'domcontentloaded' }); await p.waitForFunction(() => !!document.querySelector('.screen.active') && typeof acc === 'object' && acc, null, { polling: 100, timeout: 9000 }); ps.push(p); }
  await h.evaluate(([keys]) => { fieldSet('idt-rounds', 3); window.runIntroThen = () => {}; Object.assign(roster('idt'), { selected: new Set(keys), guests: [], seeded: true }); startIdt(); idtLos(); document.querySelectorAll('.black-backdrop,.intro-overlay').forEach(x => x.remove()); }, [keys]);
  // Wie ein Mensch: Karte ausfuellen, Knopf druecken, tippen
  for (const [i, p] of ps.entries()) await p.evaluate(i => { const q = x => document.querySelector(x), sicht = window.__sicht = {}, erg = window.__erg = []; let alt = '';
    setInterval(() => { if (!q('#screen-idt.active')) return; const kn = q('#idt-knopf'), titel = [...document.querySelectorAll('#screen-idt .idt-titel')].filter(e => e.offsetWidth).map(e => e.textContent)[0] || ''; sicht[titel.replace(/(Frage an|Fälsche) .*/, '$1')] = 1;
      const e = q('.idt-urteil'); if (e && e.textContent !== alt) { alt = e.textContent; erg.push(alt); } if (!e) alt = '';
      if (q('#idt-schreiben') && !q('#idt-schreiben').hidden) { const t = q('#idt-text'); if (t.disabled) return; if (!t.value.trim()) { const v = document.querySelectorAll('[data-vor]'), w = q('#idt-wort'); if (v.length && i % 2) v[i % v.length].click(); else { t.value = 'Text ' + i + ' ' + Math.random().toString(36).slice(2, 6) + (w.hidden ? '' : ' ' + w.querySelector('b').textContent); t.dispatchEvent(new Event('input', { bubbles: true })); } return; } if (!kn.hidden && !kn.disabled) kn.click(); return; }
      const w = [...document.querySelectorAll('#screen-idt [data-wahl]')].filter(b => !b.hidden && !b.disabled && b.offsetWidth); if (!w.length) return; if (!w.some(b => b.getAttribute('aria-pressed') === 'true')) w[Math.floor(Math.random() * w.length)].click(); else if (!kn.hidden && !kn.disabled) kn.click(); }, 350); }, i);
  const st = () => h.evaluate(() => ({ phase: idtState.phase, schritt: idtState.schritt, art: idtEingabeArt(), round: idtState.round, um: idtState.timeUp, runde: idtState.runde, ende: idtState.zeitEnde - Date.now() })); let sack = '', um = 0;
  for (let i = 0; i < 500; i++) { const x = await st(); if (x.phase === 'done') break; if (x.art) { if (!await h.waitForFunction(r => { if (idtState.timeUp) window.__um = 1; return idtState.round !== r || !idtEingabeArt(); }, x.round, { polling: 60, timeout: 40000 }).then(() => true, () => false)) { sack = JSON.stringify(x) + JSON.stringify(await h.evaluate(() => idtMuss().filter(p => !idtEingabe(p).fertig).map(p => [p.uid, idtState.eingaben[p.key]]))); break; } um += await h.evaluate(() => { const u = window.__um || 0; window.__um = 0; return u; }); continue; }
    if (x.schritt === 'aufloesung' && !x.runde) await warte(7400); /* laengste Enthuellung: 5,2 + 1,1 s, dann erst weiss es das Handy */ await h.evaluate(() => { const d = document.createElement('div'); d.innerHTML = idtGmControlsHtml(''); (0, eval)(d.querySelector('.gm-gold').getAttribute('onclick')); }); await warte(60); }
  const e = await h.evaluate(() => ({ phase: idtState.phase, archiv: idtState.archiv.length, still: idtState.archiv.flatMap(x => x.texte).filter(t => t === IDT_SCHWEIGEN).length, ohne: idtState.archiv.filter(x => x.wahl === null).length, wort: idtState.archiv.slice(idtState.dabei.length, 2 * idtState.dabei.length).every(x => x.texte.every(t => idtGlatt(t).includes(idtGlatt(idtState.wort)))) }));
  check(j + 'ganzes Spiel bis zum Endstand, alles von selbst eingesammelt', e.phase === 'done' && e.archiv === 3 * n && !sack && !um, sack || [e, 'Zeit abgelaufen: ' + um]); check(j + 'kein Schweigen, jeder Zeuge hat entschieden, Pflichtwort ueberall drin', !e.still && !e.ohne && e.wort);
  const hs = await Promise.all(ps.map(p => p.evaluate(() => [Object.keys(__sicht), __erg.length, __erg[0]]))); check(j + 'jedes Handy sah Frage, Antwort, Faelschung, Pokerface und Ergebnis', hs.every(x => ['Deine Frage an', 'Antworte als du selbst', 'Fälsche', 'Pokerface'].every(t => x[0].includes(t)) && x[1] >= n), [hs[0], hs.map(x => x[1])]);
  await c.close();
}

/* ── Layout ── */
async function layout(s, f) {
  const T = (process.argv[3] || ',A,B,C,D,E,F,H,I,J,K,L,M,N,O,P,Q,R,S,U,V,W,G,Y,Z,T,JM,SM,EL,KO,MU,TH,WS,HB,GH').split(','), Z = ['idt', 'idt-drei', 'idt-regel', 'idt-wort', 'idt-finale', 'idt-antworten', 'idt-frage', 'idt-fall-lang', 'idt-fall', 'idt-reingefallen', 'idt-beide', 'idt-stand', 'idt-ehrung', 'idt-pfusch', 'idt-kenner', 'idt-ende'], funde = {};
  await Promise.all([[1280, 720], [1920, 1080]].flatMap(g => [0, 1].map(async teil => { const c = await s.ctx({ viewport: { width: g[0], height: g[1] }, reducedMotion: 'reduce' }), h = await B.host(c, s.base, '', f, 'Layout'); await h.evaluate(() => { window.open = () => null; });
    for (const z of Z.filter((_, i) => i % 2 === teil)) { await h.evaluate(B.AUFBAU[z]); await warte(400);
      for (const t of T) { const m = await h.evaluate(async t => { applyTheme(t); /* erst messen, wenn die Schrift der Richtung wirklich da ist: mit der Ersatzschrift passt alles */ for (let i = 0; i < 80 && ![...document.querySelectorAll('link[rel=stylesheet]')].every(l => l.sheet); i++) await new Promise(r => setTimeout(r, 25)); for (let i = 0; i < 3; i++) { document.body.offsetWidth; await new Promise(r => setTimeout(r, 15)); await document.fonts.ready; } const b = document.getElementById('idt-buehne').getBoundingClientRect(), aus = [], tol = 1.5, name = e => String(e.className.baseVal || e.className || e.tagName).split(' ').slice(0, 2).join('.');
        if (document.documentElement.scrollHeight > innerHeight + 1 || document.documentElement.scrollWidth > innerWidth + 1) aus.push('Seite rollt'); if (b.height < innerHeight * .8) aus.push('Buehne klein ' + Math.round(b.height));
        const text = [...document.querySelectorAll('#idt-screen *')].filter(e => !e.closest('svg') && [...e.childNodes].some(n => n.nodeType === 3 && n.data.trim()) && e.checkVisibility({ opacityProperty: true }));
        for (const e of text) { if (e.matches('.idt-stempel')) continue; const r = document.createRange(); r.selectNodeContents(e); const q = r.getBoundingClientRect(), px = parseFloat(getComputedStyle(e).fontSize), in_ = e.closest('.idt-tafel, .idt-frage, .idt-zettel, .idt-klotz, .idt-liste > div') || e.closest('.idt-buehne') || document.getElementById('idt-screen'), k = in_.getBoundingClientRect();
          if (px < 12) aus.push(name(e) + ' nur ' + px + ' px'); if (q.left < k.left - tol || q.right > k.right + tol || q.top < k.top - tol * 3 || q.bottom > k.bottom + tol * 3) if (!(getComputedStyle(e).textOverflow === 'ellipsis' && q.right > k.right)) aus.push(name(e) + ' ragt aus ' + name(in_)); if (q.left < b.left - tol || q.right > b.right + tol || q.bottom > b.bottom + tol) aus.push(name(e) + ' ausserhalb');
          if (getComputedStyle(e).textOverflow === 'ellipsis' && e.scrollWidth > e.clientWidth + 1) aus.push(name(e) + ' abgeschnitten: ' + e.textContent.slice(0, 20)); }
        const stoss = (a, c2) => { const A = document.querySelector(a), C = document.querySelector(c2); if (!A || !C) return; const x = A.getBoundingClientRect(), y = C.getBoundingClientRect(); if (x.width && y.width && x.left < y.right - 2 && y.left < x.right - 2 && x.top < y.bottom - 2 && y.top < x.bottom - 2) aus.push(a + ' auf ' + c2); };
        stoss('#idt-runde', '.idt-zeuge'); stoss('#idt-timer', '.idt-frage q'); stoss('#idt-timer', '.idt-titel h2'); stoss('#idt-runde', '.idt-titel h2'); stoss('.idt-titel p', '.idt-zaehler'); stoss('.idt-fuss', '.idt-wahrheit'); stoss('.idt-titel p', '.idt-reihe'); stoss('.idt-titel', '.idt-liste'); stoss('.idt-titel h2', '.idt-podium .s1 .leute'); return aus; }, t);
        m.forEach(x => { (funde[x] ??= new Set()).add((t || 'Studio') + '/' + z.replace('idt-', '') + '/' + g[1]); }); } }
    await c.close(); })));
  const l = Object.entries(funde); l.slice(0, 25).forEach(([k, v]) => console.log('     ' + k + ' (' + v.size + '): ' + [...v].slice(0, 6).join(' '))); check(`Layout: ${T.length} Richtungen x ${Z.length} Zustaende x 2 Groessen`, !l.length, l.length + ' Arten von Funden');
}

(async () => {
  const s = await B.start(), f = []; fs.mkdirSync(OUT, { recursive: true });
  if (soll('regeln')) { const c = await s.ctx({}), h = await B.host(c, s.base, '', f, 'Regeln'); await regeln(h); await c.close(); }
  if (soll('spiel')) await Promise.all([3, 8].map(n => spiel(s, n, f)));
  if (soll('handys')) for (const n of [3, 8]) await echt(s, n, f);
  if (soll('layout')) await layout(s, f);
  check('keine JS-Fehler', !f.length, f.slice(0, 5)); console.log(`\n${ok} OK, ${fehl} FEHL`); await s.ende(); process.exit(fehl ? 1 : 0);
})().catch(e => { console.log('ABBRUCH', String(e.stack || e).slice(0, 700)); process.exit(1); });
