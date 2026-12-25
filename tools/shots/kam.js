/* „Kamera an!" im Ganzen, nie gegen die echte Datenbank (fbshared.js).   GPU=1 node tools/shots/kam.js [regeln|spiel|handy|layout|ansagen]
   regeln   Gong, Austeilen, Wertung: zehntausendfach mit js/kam-regeln.js, ohne Browser (~5 s)
   spiel    ganze Spiele mit 3, 6 und 8 Handys: F5, Undo, Anhalten, Pause, totes Handy, Doppeldruck, Verratswaechter (~4 min)
            GEGEN=1: baut fuenf Verraete ein, der Waechter muss jeden finden
   handy    echte Handyseite in allen Zustaenden, Wischen mit echten Beruehrungen, 320 bis 430 breit (~60 s)
   layout   jeder Schritt der gezeichneten Buehne, 1280x720 und 1920x1080 (~40 s)
   ansagen  mit nachgemachten Aufnahmen: jede Ansage zur richtigen Zeit, Film, Schau (~25 s)
   Ganze Abende rechnen (Siegchancen, Finale): kamzahlen.js.   Bilder: out/kam-*.png */
'use strict';
const fs = require('fs'), path = require('path'), B = require('./basis.js'), OUT = path.join(__dirname, 'out'), DB = fs.readFileSync(path.join(__dirname, 'fbshared.js'), 'utf8');
const NUR = process.argv.slice(2).filter(x => !x.startsWith('-')), soll = n => !NUR.length || NUR.includes(n);
let ok = 0, fehl = 0; const f = [];
const check = (n, c, i) => { c ? ok++ : fehl++; console.log((c ? 'OK   ' : 'FEHL ') + n + (c || i === undefined ? '' : '  ' + JSON.stringify(i))); return !!c; };
const warte = ms => new Promise(r => setTimeout(r, ms));
const bis = async (fn, ms = 5000) => { const e = Date.now() + ms; for (;;) { try { const v = await fn(); if (v) return v; } catch {} if (Date.now() > e) return false; await warte(50); } };

/* ── Regeln ── */
function regeln() {
  console.log('\n── Regeln ──');
  const k = require('./kamzahlen.js').laden(), r = Math.random, W = n => Math.floor(r() * n), mal = {}, dazu = x => { mal[x] = (mal[x] || 0) + 1; }, schlecht = {}, sag = (n, i) => { schlecht[n] = schlecht[n] || i; };
  const N = 40000; let voll8 = 0, tausch = 0;
  for (let t = 0; t < N; t++) {
    const n = [4, 6, 8, 10][t % 4], sp = k.kamBrett(n).spalten, uids = Array.from({ length: n }, (_, i) => 'u' + i), raeume = {}, neben = {}, zuege = {}, punkte = {}; let nr = 0;
    // Mal normal, mal bis zum Rand voll: dort liegen die Fehler
    const dicht = r() < .5 ? .4 : .93; uids.forEach((u, p) => { raeume[u] = Array.from({ length: 8 }, () => r() < dicht ? { nr: nr++, id: Object.keys(k.KAM_DINGE)[W(24)] } : null); neben[u] = Object.fromEntries(Object.entries(k.kamNachbarn(p, sp)).map(([a, q]) => [a, uids[q]])); punkte[u] = W(4) * 50; });
    const vorige = uids.filter(() => r() < .2);
    uids.forEach(u => { const art = ['schieben', 'schieben', 'schieben', 'klauen', 'klauen', 'tuer', 'nichts', 'ruf'][W(8)], ri = Object.keys(neben[u])[W(Object.keys(neben[u]).length)]; zuege[u] = r() < .03 ? { art: 'schieben', platz: 99, richtung: 'quer' } : { art, richtung: ri, platz: W(8), selbst: art === 'tuer' && r() < .3 }; });
    const vorher = JSON.stringify(raeume), e = k.kamGong(raeume, neben, zuege, vorige, punkte, r);
    if (JSON.stringify(raeume) !== vorher) sag('Eingabe veraendert', t);
    const alt = uids.flatMap(u => raeume[u].filter(Boolean).map(d => d.nr + d.id)).sort().join(), neu = uids.flatMap(u => e.raeume[u].filter(Boolean).map(d => d.nr + d.id)).sort().join();
    if (alt !== neu) sag('verschwunden oder verdoppelt', [zuege, e.wege]);
    if (uids.some(u => e.raeume[u].length !== 8)) sag('Zimmer hat nicht acht Plaetze', t);
    e.tuer.forEach(u => { if (vorige.includes(u)) sag('Tuer zweimal nacheinander', u); if (raeume[u].some((d, i) => d && (!e.raeume[u][i] || e.raeume[u][i].nr !== d.nr)) || e.raeume[u].filter(Boolean).length !== raeume[u].filter(Boolean).length) sag('Tuer zu, und trotzdem hat sich etwas bewegt', u); });
    e.wege.forEach(w => {
      dazu(w.art + ' ' + w.ergebnis + ' ' + w.grund); const wer = w.art === 'klauen' ? w.nach : w.von, opfer = w.art === 'klauen' ? w.von : w.nach;
      if (w.art === 'tuer') return; if (neben[wer][w.richtung] !== opfer) sag('Weg zum falschen Nachbarn', w);
      if (w.ergebnis === 'ok') { const hin = e.raeume[w.nach][w.nachPlatz], her = raeume[w.von][w.vonPlatz]; if (!her || her.nr !== w.nr) sag('Weg beginnt am falschen Platz', w); if ((!hin || hin.nr !== w.nr) && !e.wege.some(x => x !== w && x.nr === w.nr && x.ergebnis === 'ok')) sag('Weg endet am falschen Platz', [w, e.wege]); if (e.tuer.includes(opfer)) sag('durch die geschlossene Tuer', w); }
      if (w.ergebnis === 'prall') { const d = e.raeume[w.von][w.vonPlatz]; if (!e.wege.some(x => x.art === 'klauen' && x.nr === w.nr) && (!d || d.nr !== w.nr)) sag('Abgepralltes steht woanders', w); if (w.grund === 'tuer' && !e.tuer.includes(w.nach)) sag('Abpraller ohne Tuer', w); if (w.grund === 'voll') { voll8++; if (raeume[w.nach].filter(Boolean).length < 6) sag('voll, obwohl Platz war', w); } }
    });
    // Nur einer bekommt ein Ding, und zwar wer weniger Punkte hat
    const griffe = {}; uids.forEach(u => { const z = zuege[u]; if (z.art === 'klauen' && neben[u][z.richtung] && !e.tuer.includes(neben[u][z.richtung])) { const d = raeume[neben[u][z.richtung]][z.platz]; if (d) (griffe[d.nr] = griffe[d.nr] || []).push(u); } });
    Object.entries(griffe).forEach(([d, l]) => { const g = e.wege.filter(w => w.art === 'klauen' && w.ergebnis === 'ok' && w.nr === +d); if (g.length > 1) sag('zwei haben dasselbe', d); if (g.length && l.length > 1) { dazu('Streit entschieden'); const leer = l.filter(u => e.raeume[u].filter(Boolean).length === 8 && u !== g[0].nach); if (l.some(u => punkte[u] < punkte[g[0].nach] && !leer.includes(u) && !e.wege.some(w => w.nach === u && w.grund === 'voll'))) sag('Streit: der mit mehr Punkten bekam es', [l.map(u => punkte[u]), g[0].nach]); } });
    if (e.wege.some(w => w.art === 'schieben' && w.ergebnis === 'ok' && e.wege.some(x => x.art === 'schieben' && x.ergebnis === 'ok' && x.von === w.nach && x.nach === w.von))) tausch++;
    // Punkte: jede Tuer 20 je Versuch, von selbst zugefallen nichts; Finger 20 weg
    const p = Object.fromEntries(uids.map(u => [u, 0])); e.wege.forEach(w => { if (w.ergebnis === 'finger') { p[w.nach] -= 20; if (!zuege[w.von].selbst) p[w.von] += 20; } if (w.ergebnis === 'prall' && w.grund === 'tuer' && !zuege[w.nach].selbst) p[w.nach] += 20; }); if (uids.some(u => p[u] !== e.plus[u])) sag('Punkte stimmen nicht', [p, e.plus]);
  }
  ['Eingabe veraendert', 'verschwunden oder verdoppelt', 'Zimmer hat nicht acht Plaetze', 'Tuer zweimal nacheinander', 'Tuer zu, und trotzdem hat sich etwas bewegt', 'Weg zum falschen Nachbarn', 'Weg beginnt am falschen Platz', 'Weg endet am falschen Platz', 'durch die geschlossene Tuer', 'Abgepralltes steht woanders', 'Abpraller ohne Tuer', 'voll, obwohl Platz war', 'zwei haben dasselbe', 'Streit: der mit mehr Punkten bekam es', 'Punkte stimmen nicht'].forEach(n => check(`${N} Gongs, nie: ${n}`, !(n in schlecht), schlecht[n]));
  check('jeder Fall kam wirklich vor', ['schieben ok ', 'schieben prall tuer', 'schieben prall voll', 'klauen ok ', 'klauen finger tuer', 'klauen leer weg', 'klauen leer schneller', 'klauen leer voll', 'Streit entschieden'].every(x => mal[x] > 100) && tausch > 100, mal); console.log('     ' + JSON.stringify(mal) + ', gegenseitig beschoben ' + tausch);
  // Einzelfaelle zum Nachlesen
  const D = (nr, id) => ({ nr, id }), R = (...l) => Array.from({ length: 8 }, (_, i) => l[i] || null), nb = { a: { rechts: 'b' }, b: { links: 'a' }, c: { links: 'a' } }, g = (raeume, zuege, vor = [], pkt = {}) => k.kamGong(raeume, nb, zuege, vor, pkt, r), wo = (e, nr) => Object.keys(e.raeume).filter(u => e.raeume[u].some(d => d && d.nr === nr)).join();
  const basis = () => ({ a: R(D(1, 'ziege')), b: R(D(2, 'pokal')), c: R() });
  let e = g(basis(), { a: { art: 'schieben', platz: 0, richtung: 'rechts' }, b: { art: 'schieben', platz: 0, richtung: 'links' } }); check('zwei beschieben sich: beide Dinge wechseln', wo(e, 1) === 'b' && wo(e, 2) === 'a');
  e = g(basis(), { a: { art: 'schieben', platz: 0, richtung: 'rechts' }, c: { art: 'klauen', platz: 0, richtung: 'links' } }); check('geschoben und gleichzeitig geklaut: weg ist weg', wo(e, 1) === 'b' && e.wege.some(w => w.ergebnis === 'leer' && w.grund === 'weg'));
  e = g(basis(), { a: { art: 'schieben', platz: 0, richtung: 'rechts' }, b: { art: 'tuer' }, c: { art: 'klauen', platz: 0, richtung: 'links' } }); check('prallt es ab, bekommt es der Dieb', wo(e, 1) === 'c' && e.plus.b === 20);
  const drei = { x: { rechts: 'a' }, y: { links: 'a' }, a: {} }; e = k.kamGong({ a: R(D(1, 'pokal')), x: R(), y: R() }, drei, { x: { art: 'klauen', platz: 0, richtung: 'rechts' }, y: { art: 'klauen', platz: 0, richtung: 'links' } }, [], { x: 200, y: 40 }, r); check('zwei klauen dasselbe: wer weniger Punkte hat', wo(e, 1) === 'y' && e.wege.some(w => w.nach === 'x' && w.grund === 'schneller'));
  const bummvoll = () => Array.from({ length: 8 }, (_, i) => D(10 + i, 'heu')); e = g({ a: R(D(1, 'ziege')), b: bummvoll(), c: R() }, { a: { art: 'schieben', platz: 0, richtung: 'rechts' } }); check('volles Zimmer: bleibt beim Absender, ohne Punkte', wo(e, 1) === 'a' && e.wege[0].grund === 'voll' && e.plus.b === 0);
  e = g({ a: R(D(1, 'ziege')), b: bummvoll(), c: R() }, { a: { art: 'schieben', platz: 0, richtung: 'rechts' }, b: { art: 'schieben', platz: 3, richtung: 'links' } }); check('volles Zimmer, das selbst schiebt: geht auf', wo(e, 1) === 'b' && wo(e, 13) === 'a');
  e = g(basis(), { b: { art: 'tuer' }, a: { art: 'schieben', platz: 0, richtung: 'rechts' } }, ['b']); check('eben zugehalten: Tuer bleibt offen', wo(e, 1) === 'b' && !e.tuer.length);
  // Wert eines Zimmers
  const w = (l, kombi = true) => k.kamWert(l.map(id => ({ id, w: k.kamDingWert(id, null) })), kombi).wert;
  check('Bauernhof +120, Ziege allein frisst, zwei Ziegen ein Heu', w(['ziege', 'heu']) === 120 && w(['ziege', 'pokal', 'diplom']) === -60 + 40 && w(['ziege', 'ziege', 'heu', 'pokal']) === 120 - 60 && w(['ziege', 'heu', 'pokal'], false) === -40, [w(['ziege', 'heu']), w(['ziege', 'pokal', 'diplom']), w(['ziege', 'ziege', 'heu', 'pokal'])]);
  const gedreht = k.kamWert(['ziege', 'heu', 'torte'].map(id => ({ id, w: k.kamDingWert(id, 'weiss') })), true).wert; check('Meinung Weiss: Bauernhof bleibt +120, Torte kostet', gedreht === 120 - 40, gedreht);
  // Austeilen
  let spanne = 0, max = 0, hof = 0, doppelt = 0, ohneTier = 0, kaputt = 0; for (let t = 0; t < 6000; t++) { const n = [4, 6, 8, 10][t % 4], regel = { kombi: t % 3 > 0, meinung: t % 5 === 0 ? Object.keys(k.KAM_SORTEN)[W(6)] : null }, l = k.kamAusteilen(n, regel, r), v = l.map(x => k.kamRaumWert(x, regel).wert), s = Math.max(...v) - Math.min(...v), ids = l.map(x => x.filter(Boolean).map(d => d.id)); spanne += s; max = Math.max(max, s); if (l.some(x => k.kamRaumWert(x, regel).hof)) hof++; doppelt += ids.filter(x => new Set(x).size < 3).length; if (ids.some(x => x.length !== 3) || new Set(l.flat().filter(Boolean).map(d => d.nr)).size !== n * 3) kaputt++; if (regel.kombi && !(ids.flat().includes('ziege') && ids.flat().includes('heu'))) ohneTier++; }
  check('6000-mal ausgeteilt: jeder drei Dinge, nie ein Bauernhof geschenkt, ab Runde drei immer Ziege und Heu', !kaputt && !hof && !ohneTier, [kaputt, hof, ohneTier]); check(`Startpakete ausgeglichen: Spanne im Schnitt ${Math.round(spanne / 6000)}, hoechstens ${max}`, spanne / 6000 < 90 && max <= 200, [spanne / 6000, max, doppelt]);
  // Brett
  check('Nachbarn sind gegenseitig, zu viert zwei, sonst drei', [4, 6, 8, 10].every(n => { const s = k.kamBrett(n).spalten; return Array.from({ length: n }, (_, p) => k.kamNachbarn(p, s)).every((x, p, alle) => Object.keys(x).length === (n === 4 ? 2 : 3) && new Set(Object.values(x)).size === Object.values(x).length && !Object.values(x).includes(p) && Object.entries(x).every(([a, q]) => alle[q][k.KAM_GEGEN[a]] === p)); }));
  check('jede Farbe hat Schoenes und Peinliches', Object.keys(k.KAM_SORTEN).every(s => { const l = Object.values(k.KAM_DINGE).filter(d => d.sorte === s); return l.some(d => d.wert > 0) && l.some(d => d.wert < 0); }));
  check('Wertung: Rufer +100 oder -50, sonst +50 fuers beste', (() => { const x = { a: R(D(1, 'pokal')), b: R(D(2, 'ziege')) }, re = { kombi: true, meinung: null }, n = k.kamWertung(x, re, { a: 20 }, null), m = k.kamWertung(x, re, {}, ['a', 'b']); return n[0].gesamt === 130 && n[1].gesamt === -60 && m[0].gesamt === 160 && m[1].gesamt === -110; })());
  check('ohne Eingabe: erst offen, dann von selbst zu', k.kamOhneEingabe(0, true).art === 'nichts' && k.kamOhneEingabe(1, true).selbst === true && k.kamOhneEingabe(1, false).art === 'nichts');
}

/* ── Unterbau fuer Host und Handys ── */
const ZUSTAND = { M: { anna: ['Anna', '🦊'], bert: ['Bert', '🐻'], carla: ['Carla', '🦄'], dieter: ['Dieter', '🐸'], eva: ['Eva', '🐙'], frank: ['Frank', '🦖'], gina: ['Gina', '🐝'], hugo: ['Hugo', '🐢'] } };
async function hostAuf(c, s, keys) {
  await c.route('**/firebase-database-compat.js', r => r.fulfill({ contentType: 'application/javascript', body: DB }));
  const h = await c.newPage(); h.on('pageerror', e => f.push('Host: ' + e.message)); await h.addInitScript(() => { window.open = () => null; });
  const bereit = async () => { await h.waitForFunction(() => typeof kamState === 'object' && document.readyState === 'complete'); await h.evaluate(() => { const g = document.getElementById('host-gate'); if (g) g.style.display = 'none'; SFX.enabled = false; window.runIntroThen = () => {}; }); };
  await h.goto(s.base + '/', { waitUntil: 'domcontentloaded' }); await bereit();
  await h.evaluate(M => firebase.database().ref('buzzer/players').set(Object.fromEntries(Object.entries(M).map(([k, [name, avatar]], i) => [k, { name, avatar, color: '#3B82F6', team: i % 2 }]))), ZUSTAND.M);
  await h.evaluate(keys => { showScreen('kam-setup-screen'); }, keys); await bis(() => h.evaluate(n => (allPlayers || []).length >= n, 8));
  return { h, bereit };
}
const starten = (h, keys, o = {}) => h.evaluate(([keys, o]) => {
  Object.assign(roster('kam'), { selected: new Set(keys), guests: [], seeded: true }); fieldSet('kam-rounds', o.runden || 5); fieldSet('kam-finale', o.finale || 'an'); fieldSet('kam-t-zug', o.zug || 12);
  if (o.turnier) { tournament = tournamentClean({ name: 'T', teams: ['Rot', 'Blau'], games: [{ game: 'Kamera an!', weight: 1, done: false, scores: null }] }); saveTournament(); activeTournamentGameIndex = 0; }
  startKam(); kamLos(); document.querySelectorAll('.black-backdrop,.intro-overlay,.tut-overlay').forEach(x => x.remove());
}, [keys, o]);

/* ── Ganze Spiele ──
   Ein zweiter Tab spielt alle Handys: er hoert wie ein Handy auf Kopf und Auftraege und zieht nur mit dem, was dort steht. */
async function spiel(s, n, verrat = 0) {
  const keys = Object.keys(ZUSTAND.M).slice(0, n), c = await s.ctx({}), { h, bereit } = await hostAuf(c, s, keys), j = `Spiel zu ${n}: `, bilder = {};
  // Zeitraffer: alle langen Wecker laufen schneller, die Reihenfolge bleibt
  const raffer = () => h.evaluate(() => { if (window.uhrEcht) return; Object.assign(KAM_DAUER, { ansage: .5, anlauf: .5, wusch: .3, sprung: .3, an: .5, karte: .25, vor: 0, bereit: .25 }); window.uhrEcht = 1; });
  const waechter = () => h.evaluate(v => {
    window.verrat = window.verrat || []; window.staende = window.staende || {};
    const sag = (w, x) => { if (verrat.length < 12) verrat.push(w + ' ' + JSON.stringify(x === undefined ? '' : x).slice(0, 160)); };
    if (v === 1) { const alt = kamStandFuer3d; window.kamStandFuer3d = () => { const d = JSON.parse(alt()); d.ende = kamState.ende; return JSON.stringify(d); }; }
    if (v === 2) { const alt = kamStandFuer3d; window.kamStandFuer3d = () => { const d = JSON.parse(alt()); if (d.schritt === 'zug') d.spieler.forEach(p => { const q = kamByUid(p.uid), z = kamEingabe(q); if (z) p.zug = z.art; }); return JSON.stringify(d); }; }
    if (v === 3) { const alt = kamAuftrag; window.kamAuftrag = p => { const a = alt(p); if (a.nachbarn) Object.keys(a.nachbarn).forEach(r => { const u = kamNebenan(p.uid)[r]; a.nachbarn[r].flecken = kamListe(kamState.raeume[u]).map(d => ({ platz: d.platz, sorte: KAM_DINGE[d.id].sorte, id: d.id })); }); return a; }; }
    if (v === 4) window.kamPunkteZeigen = p => p.score;
    if (v === 5) { const alt = kamKopf; window.kamKopf = () => ({ ...alt(), noch: kamState.ende - kamState.gong }); }
    /* Die Leinwand: was sie erst spaeter wissen darf */
    const felder = 'phase,schritt,start,halt,runde,runden,anlauf,anlaeufe,regel,gong,warteraum,brett,spieler,zimmer,zimmerVor,zuege,tuer,offen,meinung,begehung,rufer,zeitEnde,ansage,filmStart,hlStart,zeiten,stand,podium,schlimmstes,hl', sp = 'uid,name,platz,platzVor,zimmer,stuhl,tasse,figur,farbe,aermel,punkte,fertig,computer,instabil';
    new MutationObserver(() => { const b = document.getElementById('kam-buehne'), d = JSON.parse(b.dataset.spiel), s = kamState; staende[d.phase + ' ' + d.schritt] = (staende[d.phase + ' ' + d.schritt] || 0) + 1;
      if (Object.keys(d).join() !== felder) sag('unbekannte Felder', Object.keys(d).filter(x => !felder.split(',').includes(x))); if (d.spieler.some(p => Object.keys(p).join() !== sp)) sag('Spieler weiss zu viel', d.spieler[0]);
      if (!['an', 'begehung', 'stand'].includes(d.schritt)) { if (d.begehung) sag('Begehung zu frueh', d.schritt); if (['runde', 'finale'].includes(d.phase)) { if (!b.classList.contains('unscharf')) sag('Bild scharf bei ' + d.schritt); if (b.querySelector('.kam-wert')) sag('Werte zu frueh'); } }
      if (d.schritt !== 'wusch' && (d.zuege || d.tuer.length)) sag('Zuege ausserhalb der Aufloesung'); if (d.phase === 'finale' && JSON.stringify(d.spieler.map(p => p.punkte)) !== JSON.stringify(s.sitz.map(u => kamByUid(u).computer ? s.vorher[u] || 0 : s.vorher[u]))) sag('Stand bewegt sich im Finale', d.spieler.map(p => p.punkte)); if (d.schritt === 'zug' && d.rufer) sag('Rufer zu frueh');
    }).observe(document.getElementById('kam-buehne'), { attributes: true, attributeFilter: ['data-spiel'], childList: true });
  }, verrat);
  await raffer(); await starten(h, keys, { turnier: true, zug: 8 }); await waechter();
  const p = await c.newPage(); p.on('pageerror', e => f.push('Handys: ' + e.message)); await p.goto(s.base + '/404.html'); await p.addScriptTag({ content: 'window.firebase={apps:[1],initializeApp(){return {}}};' }); await p.addScriptTag({ content: DB }); await p.addScriptTag({ content: ['js/kam-daten.js'].map(x => fs.readFileSync(path.join(__dirname, '../..', x), 'utf8')).join('\n') });
  await p.evaluate(keys => {
    window.H = { an: true, stumm: new Set(), kopf: {}, auf: {}, log: [], alog: [], zuege: 0, art: {}, tempo: 60, ruf: true }; const ref = firebase.database().ref('buzzer/kam'), letzte = {};
    const zieh = k => { const a = H.auf[k], o = H.kopf; if (!H.an || H.stumm.has(k) || !a || !o.active || a.nr !== o.nr) return; const marke = o.round + a.sicht; if (letzte[k] === marke) return;
      if (a.sicht === 'intro') { letzte[k] = marke; ref.child('answers/' + k).set({ runde: o.round, aermel: Object.keys(KAM_AERMEL)[keys.indexOf(k) % 6] }); return; }
      if (a.sicht !== 'zug') return; letzte[k] = marke; const nb = Object.keys(a.nachbarn), eins = l => l[Math.floor(Math.random() * l.length)], mist = a.dinge.filter(d => d.w < 0), wert = kamWert(a.dinge, a.kombi).wert, voll = nb.filter(r => (a.nachbarn[r].flecken || []).length), x = Math.random(); let z;
      if (a.ruf && H.ruf && wert >= 100) z = { art: 'ruf' }; else if (a.tuerFrei && x < .2) z = { art: 'tuer' }; else if (a.klauen && voll.length && x < .5) { const r = eins(voll); z = { art: 'klauen', richtung: r, platz: eins(a.nachbarn[r].flecken).platz }; } else if (mist.length) z = { art: 'schieben', platz: eins(mist).platz, richtung: eins(nb) }; else z = { art: 'nichts' };
      H.zuege++; H.art[z.art] = (H.art[z.art] || 0) + 1; setTimeout(() => ref.child('answers/' + k).set({ runde: o.round, ...z }), Math.random() * H.tempo); };
    window.alle = () => keys.forEach(zieh); window.nochmal = () => { Object.keys(letzte).forEach(k => delete letzte[k]); alle(); };
    ref.child('kopf').on('value', x => { H.kopf = x.val() || {}; H.log.push(JSON.stringify(H.kopf)); alle(); }); keys.forEach(k => ref.child('auftrag/' + k).on('value', x => { H.auf[k] = x.val(); if (H.auf[k]) H.alog.push([k, JSON.stringify(H.auf[k])]); zieh(k); }));
  }, keys);
  const st = () => h.evaluate(() => ({ phase: kamState.phase, schritt: kamState.schritt, runde: kamState.runde, anlauf: kamState.anlauf, gong: kamState.gong, round: kamState.round, halt: kamState.haltRest >= 0, start: kamState.start, punkte: kamState.players.map(q => q.score).join(), raeume: JSON.stringify(kamState.raeume), sitz: kamState.sitz.join(), undo: kamUndoStack.can(), da: Object.keys(kamState.eingaben).length }));
  const wart = (w, ms, a) => h.waitForFunction(w, a, { polling: 40, timeout: ms || 9000 }).then(() => true, () => false);
  const gold = (zweimal = true) => h.evaluate(z => { const d = document.createElement('div'); d.innerHTML = kamGmControlsHtml(''); const g = d.querySelectorAll('.gm-gold'); if (g.length !== 1) return 'Goldknoepfe: ' + g.length + ' bei ' + kamState.phase + kamState.schritt; const w = g[0].getAttribute('onclick'); (0, eval)(w); if (z) { (0, eval)(w); d.innerHTML = kamGmControlsHtml(''); const x = d.querySelector('.gm-gold'); if (x && !x.disabled) (0, eval)(x.getAttribute('onclick')); } return ''; }, zweimal);
  const verratene = []; const neuladen = async () => { verratene.push(...await h.evaluate(() => window.verrat || [])); Object.entries(await h.evaluate(() => window.staende || {})).forEach(([k, x]) => { bilder[k] = (bilder[k] || 0) + x; }); await h.reload({ waitUntil: 'domcontentloaded' }); await bereit(); await wart(() => kamState.active); await raffer(); await waechter(); };
  const sack = [];

  check(j + 'Start: alle im Call, Brett und Praktikant', await h.evaluate(n => kamState.phase === 'intro' && JSON.parse(document.getElementById('kam-buehne').dataset.spiel).spieler.length === n + n % 2, n));
  check(j + 'Aermel vom Handy kommen an', await wart(n => kamMenschen().filter(q => q.wunsch).length === Math.min(n, 8), 5000, n), await h.evaluate(() => kamMenschen().map(q => q.aermel)));
  await warte(750); await neuladen(); check('· ' + j + 'F5 in der Aufstellung', (await st()).phase === 'intro'); await warte(750);
  await gold(); let a = await st(); check(j + 'Doppeldruck auf Gold startet nur die Runde', a.phase === 'runde' && a.schritt === 'ansage' && a.runde === 0, a);

  await wart(() => kamState.schritt === 'zug');
  // Undo: Anfang der Runde, Punkte weg, neue Zimmer
  await p.evaluate(() => { H.an = false; }); await h.evaluate(() => kamUndo()); let b = await st(); check(j + 'Undo mitten in Runde 1: zurueck in die Aufstellung', b.phase === 'intro' && /^0(,0)*$/.test(b.punkte), b); await p.evaluate(() => { H.an = true; nochmal(); }); await warte(750); await gold();

  /* Runde 1: jeder Schritt mit F5, langsam gestellt */
  await p.evaluate(() => { H.an = false; }); await h.evaluate(() => { if (kamState.haltRest < 0) kamHalt(); }); a = await st(); await neuladen(); b = await st(); check(j + 'F5 in der Ansage, angehalten bleibt angehalten', b.schritt === 'ansage' && b.halt && b.raeume === a.raeume && b.sitz === a.sitz, b); check('· ' + j + 'Handys wissen vom Anhalten', await bis(() => p.evaluate(() => H.kopf.halt === true)));
  await h.evaluate(() => kamHalt()); check(j + 'laeuft von selbst zum ersten Gong', await wart(() => kamState.schritt === 'zug'));
  await p.evaluate(l => { H.stumm = new Set(l); H.an = true; nochmal(); }, keys.slice(1)); check('· ' + j + 'erster Zug kommt an', await wart(() => Object.keys(kamState.eingaben).length === 1)); await warte(500);
  a = await st(); await p.evaluate(() => { H.an = false; }); await neuladen(); b = await st(); check(j + 'F5 mitten im Gong: gleiche Runde, Zimmer, Zug noch da', await wart(() => Object.keys(kamState.eingaben).length === 1) && b.round === a.round && b.raeume === a.raeume && b.schritt === 'zug', [a.da, b.da]);
  const rest = await h.evaluate(() => (kamState.bis - Date.now()) / 1000); check('· ' + j + 'danach noch genug Zeit (' + rest.toFixed(1) + ' s)', rest > 5);
  await p.evaluate(() => { H.stumm.clear(); H.an = true; nochmal(); }); check(j + 'haben alle gewaehlt, kommt der Gong frueher', await wart(() => kamState.schritt === 'wusch', 6500), await st());
  a = await st(); await h.evaluate(() => kamHalt()); await neuladen(); b = await st(); check(j + 'F5 in der Aufloesung: gleicher Stand', b.schritt === 'wusch' && b.raeume === a.raeume, b.schritt); const meld = await p.evaluate(() => Object.values(H.auf).filter(x => x && x.sicht === 'wusch').map(x => x.meldungen)); check(j + 'jedes Handy bekommt seine Meldungen', meld.length === n && meld.every(x => x && x.length && x.every(y => y.text && !/undefined|\?\?|NaN/.test(y.text))), meld);
  await h.evaluate(() => kamHalt()); check('· ' + j + 'weiter mit Gong 2', await wart(() => kamState.gong === 2 && kamState.schritt === 'zug'));
  // Der Bildschirm verschwindet
  await wart(() => kamState.schritt === 'zug'); await h.evaluate(() => showScreen('tournament-screen')); await warte(300); a = await st(); check(j + 'anderer Bildschirm: Spiel haelt an', a.halt); await warte(900); b = await st(); check('· ' + j + 'und bleibt stehen', b.start === a.start); await h.evaluate(() => { showScreen('kam-screen'); kamHalt(); });
  // Kaputte und boese Eingaben
  const boese = await h.evaluate(k => { const q = kamByUid(k), alt = kamState.eingaben[k], s = kamState.schritt, zu = kamState.tuer; kamState.schritt = 'zug'; kamState.tuer = []; const p = z => { kamState.eingaben[k] = z; return kamEingabe(q); }, r = [p({ art: 'klauen', platz: 0, richtung: 'rechts' }), p({ art: 'schieben', platz: 77, richtung: 'rechts' }), p({ art: 'schieben', platz: 0, richtung: 'constructor' }), p({ art: 'schieben', platz: '0', richtung: ['rechts'] }), p({ art: 'ruf' }), p('x'), p({}), p({ art: 'tuer' })]; if (alt) kamState.eingaben[k] = alt; else delete kamState.eingaben[k]; kamState.schritt = s; kamState.tuer = zu; return r.map(x => x && x.art); }, keys[0]); check(j + 'Unsinn vom Handy zaehlt nicht', boese.slice(0, 7).every(x => x === null) && boese[7] === 'tuer', boese);

  /* Der Rest im Schnelldurchlauf: nur Gold an den Haltepunkten. Ab Runde drei ist ein Handy tot, in Runde vier hat einer Pause. */
  const tot = keys[n - 1], weg = keys[1]; let pausiert = false, sprung = 0, meinung = 0, stand = 0, auto = 0, rufe = 0, undoF = false, letzter = Date.now(), alt = ''; const ende = Date.now() + 260000;
  while (Date.now() < ende) {
    const x = await st(); const m = x.phase + x.schritt + x.runde + x.gong + x.anlauf; if (m !== alt) { alt = m; letzter = Date.now(); } if (Date.now() - letzter > 26000) {   // die Finale-Ansage dauert 18 s
      sack.push('haengt bei ' + m); break; }
    if (x.phase === 'done' || x.phase === 'ehrung') break;
    if (x.schritt === 'sprung') { sprung++; await wart(() => kamState.schritt !== 'sprung'); continue; }
    if (x.schritt === 'ansage' && x.runde === 4 && x.phase === 'runde' && await h.evaluate(() => !!kamState.meinung)) meinung++;
    if (x.schritt === 'stand') {
      stand++; if (x.runde === 1) { await p.evaluate(k => H.stumm.add(k), tot); }  await h.evaluate(() => { kamState.zugSek = .7; });
      if (x.runde === 2 && !pausiert && n > 3) { pausiert = true; await h.evaluate(k => kamPause(k), weg); }
      if (x.runde === 3 && pausiert) await h.evaluate(k => kamPause(k), weg);
      if (x.runde === 4) { await h.evaluate(k => { window.vorFinale = JSON.stringify(Object.fromEntries(kamState.players.map(p => [p.uid, p.score]))); }, 0); }
      await warte(720); const g = await gold(); if (g) { sack.push(g); break; } if (x.runde === 3 - 0 || x.runde === 2) { const y = await st(); if (x.runde === 2 && n > 3) check(j + 'Pause: Runde vier ohne ihn, Brett passt', !y.sitz.split(',').includes(weg) && y.sitz.split(',').length === (n - 1) + (n - 1) % 2, y.sitz); }
      continue;
    }
    if (x.schritt === 'zug' && x.runde >= 2) auto += await h.evaluate(k => kamState.verpasst[k] || 0, tot) ? 1 : 0;
    if (x.phase === 'finale' && x.schritt === 'an') { rufe += await h.evaluate(() => (kamState.rufer || []).length); if (x.anlauf === 1 && !undoF) { undoF = true; await warte(150); await neuladen(); const y = await st(); check(j + 'F5 bei „Kamera an" im Finale: Punkte nur einmal', y.punkte === x.punkte || y.schritt !== 'an', [x.punkte, y.punkte]); } await wart(() => kamState.schritt !== 'an'); continue; }
    if (x.phase === 'finale' && x.anlauf === 2 && x.schritt === 'zug' && undoF === true) { undoF = 2; await h.evaluate(() => kamUndo()); const y = await st(); check(j + 'Undo im zweiten Anlauf: zurueck ans Ende des ersten, angehalten', y.phase === 'finale' && y.anlauf === 1 && y.schritt === 'begehung' && y.halt, y); await h.evaluate(() => kamHalt()); }
    await warte(60);
  }
  const e = await h.evaluate(() => ({ phase: kamState.phase, archiv: kamState.archiv.length, bericht: kamState.bericht, hl: kamState.highlights.map(x => x.art), turnier: tournament.games[0], summe: kamMenschen().reduce((a, q) => a + q.score, 0), nach: kamState.archiv.reduce((l, x) => { x.wertung.forEach(y => { l[y.uid] = (l[y.uid] || 0) + y.gesamt; }); return l; }, {}), punkte: Object.fromEntries(kamState.players.map(q => [q.uid, q.score])), bilanz: kamState.bilanz }));
  check(j + 'fuenf Runden und drei Anlaeufe ohne Sackgasse', e.phase === 'ehrung' && !sack.length && e.archiv === 8, [e.phase, sack, e.archiv]);
  check(j + 'jeder Punkt ist im Archiv belegt', Object.keys(e.nach).every(u => e.nach[u] === e.punkte[u]), [e.nach, e.punkte]); check(j + 'Kacheln sind umgesprungen, der Chef hatte eine Meinung', sprung >= 1 && meinung >= 1, [sprung, meinung]); check(j + 'totes Handy haelt niemanden auf, Tuer fiel von selbst zu', auto > 0);
  check(j + 'Turnier hat das Ergebnis', e.turnier.done === true && e.turnier.scores.reduce((x, y) => x + y, 0) === e.summe && /eingetragen/.test(e.bericht), [e.turnier.scores, e.summe]);
  check(j + 'Highlights ohne Doppel, letztes ist das schoenste Zimmer', e.hl.length > 0 && e.hl.length <= 6 && new Set(e.hl).size === e.hl.length && e.hl[e.hl.length - 1] === 'schoen', e.hl); check('· ' + j + 'nach der Ehrung kein Undo', !(await st()).undo);
  await warte(400); await neuladen(); check(j + 'F5 in der Siegerehrung', (await st()).phase === 'ehrung'); for (let i = 0; i <= e.hl.length + 1 && (await st()).phase !== 'done'; i++) { await warte(740); await gold(); } check(j + 'Schau bis zum Endstand', (await st()).phase === 'done');
  verratene.push(...await h.evaluate(() => window.verrat)); Object.entries(await h.evaluate(() => window.staende)).forEach(([k, x]) => { bilder[k] = (bilder[k] || 0) + x; });
  // Was die Handys je bekommen haben
  const { log, alog, zuege, art } = await p.evaluate(() => H), kopfFelder = ['active', 'nr', 'round', 'phase', 'schritt', 'zeit', 'halt', 'runde', 'runden', 'anlauf', 'gong', 'warteraum', 'wer'], hv = [];
  log.forEach(l => { const k = JSON.parse(l); if (Object.keys(k).some(x => !kopfFelder.includes(x))) hv.push('Kopf ' + l); }); alog.forEach(([, l]) => { const x = JSON.parse(l); Object.values(x.nachbarn || {}).forEach(q => { if (Object.keys(q).some(y => !['name', 'zimmer', 'flecken', 'offen'].includes(y)) || (q.flecken || []).some(y => Object.keys(y).sort().join() !== 'platz,sorte')) hv.push('Auftrag ' + JSON.stringify(q)); }); if (/"(ende|spruenge|wert|computer|rufer|sitz|raeume)":/.test(l)) hv.push('Auftrag ' + l.slice(0, 100)); if (!['an', 'begehung', 'stand'].includes(x.sicht) && (x.ergebnis || x.herkunft)) hv.push('Ergebnis zu frueh'); });
  await c.close();
  const alles = verratene.concat(hv);
  if (verrat) return alles;
  check(j + `nichts verraten: ${Object.values(bilder).reduce((x, y) => x + y, 0)} Staende der Leinwand, ${log.length} Koepfe, ${alog.length} Auftraege`, !alles.length, alles.slice(0, 4)); const pflicht = ['runde ansage', 'runde zug', 'runde wusch', 'runde sprung', 'runde an', 'runde begehung', 'runde stand', 'finale ansage', 'finale zug', 'finale wusch', 'finale an', 'finale begehung', 'ehrung ', 'schau ', 'done ']; check('· ' + j + 'Waechter hat jeden Schritt gesehen', pflicht.every(k => bilder[k] > 0), pflicht.filter(k => !bilder[k]));
  console.log(`     ${zuege} Zuege ${JSON.stringify(art)}, Rufe im Finale ${rufe}, Punkte ${Object.values(e.punkte).join(' ')}`);
  return alles;
}
module.exports = { check, warte, bis, hostAuf, starten, ZUSTAND };

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  if (soll('regeln')) regeln();
  if (['spiel', 'handy', 'layout', 'ansagen'].some(soll)) {
    const s = await B.start();
    try {
      if (soll('spiel')) { console.log('\n── Ganze Spiele ──'); for (const n of (process.env.N || '3,6,8').split(',').map(Number)) await spiel(s, n); if (process.env.GEGEN) for (const v of [1, 2, 3, 4, 5]) { const l = await spiel(s, 6, v); check(`Gegenprobe ${v}: der Waechter findet den eingebauten Verrat`, l.length > 0, l); if (l.length) console.log('     ' + l[0].slice(0, 140)); } }
      for (const teil of ['handy', 'layout', 'ansagen']) if (soll(teil)) await require('./kam-' + teil + '.js')(s, { check, warte, bis, hostAuf, starten, ZUSTAND, OUT, DB, f });
    } finally { await s.ende(); }
  }
  check('keine Fehler in der Konsole', !f.length, f.slice(0, 6));
  console.log(`\n${ok} bestanden, ${fehl} gefallen`); process.exit(fehl ? 1 : 0);
})();
