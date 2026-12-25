/* Nicht mein Koffer! im Ganzen, nie gegen die echte Datenbank (fbshared.js).   GPU=1 node tools/shots/kof.js [regeln|spiel3|spiel6|spiel8|handy|ziehen|layout]
   regeln   Umrisse, Treffer, Angebote, Ringe, Punkte Fall fuer Fall, dazu tausende Abende gegen die echten Punktregeln (~25 s)
   spiel3/6/8  ganze Spiele mit 3, 6 und 8 gespielten Handys bis zum Endstand: F5 in jeder Eingabephase, Undo, Anhalten, totes
            Handy, Verratswaechter samt Gegenprobe (je ~50 s); „spiel" macht alle drei
   handy    jeder Handyzustand in 320, 390 und 430 Punkten Breite: nichts ragt heraus, nichts ist zu klein (~50 s)
   ziehen   Packen mit echten Beruehrungen: ziehen, drehen, herausnehmen, durchleuchten, neu laden, tippen, aufziehen (~20 s)
   layout   jeder Schritt im Hauptfenster, 1280x720 und 1920x1080, mit 3 bis 10 Leuten (~60 s)
   Ohne Angabe alles. Bilder: out/kof-*.png. Code 1 bei Fehlern. */
'use strict';
const path = require('path'), fs = require('fs'), B = require('./basis.js'), OUT = path.join(__dirname, 'out'), DB = fs.readFileSync(path.join(__dirname, 'fbshared.js'), 'utf8');
const was = process.argv[2] || 'alles', soll = t => was === 'alles' || was === t || (was === 'spiel' && t.startsWith('spiel')), warte = ms => new Promise(r => setTimeout(r, ms));
let ok = 0, fehl = 0;
const check = (n, c, i) => { c ? ok++ : fehl++; if (!c || !n.startsWith('·')) console.log((c ? 'OK   ' : 'FEHL ') + n + (i === undefined ? '' : '  ' + JSON.stringify(i).slice(0, 700))); };
const bis = async (fn, ms = 5000) => { const ende = Date.now() + ms; for (;;) { try { const v = await fn(); if (v) return v; } catch { /* Seite laedt gerade */ } if (Date.now() > ende) return false; await warte(50); } };
const NAMEN = ['anna', 'bert', 'carla', 'dieter', 'eva', 'frank', 'gina', 'hugo', 'ida', 'jan'], FARBEN = ['#E8453C', '#F97316', '#D9A400', '#22A04C', '#3B82F6', '#8B5CF6', '#EC4899', '#14B8A6', '#7A4B2A', '#4A5560'];
const gross = k => k[0].toUpperCase() + k.slice(1);

/* ── Handy: der Host ist hier eine leere Seite, die Kopf und Auftrag selbst schreibt ── */
const LEUTE = NAMEN.map((k, i) => ({ uid: k, name: i === 7 ? 'Maximiliane-Alexandra' : gross(k), koffer: i }));
const PACKEN = [['foehn', 0], ['dackel', 140], ['salami', 0], ['gummistiefel', 0], ['igel', 80], ['handtuch', 0], ['karpfen', 140], ['wecker', 0], ['blockfloete', 0]].map(([id, wert]) => ({ id, wert }));
const INHALT = [['handtuch', 24, 22, 0], ['gummistiefel', 70, 42, 90], ['foehn', 26, 44, 315], ['wecker', 86, 18, 0], ['dackel', 54, 28, 0]].map(([id, x, y, dreh], i) => ({ id, x, y, dreh, ebene: i + 1 }));
const SECHS = INHALT.concat({ id: 'ananas', x: 50, y: 50, dreh: 45, ebene: 6 }), V = { id: 'lebt', text: 'Alles, was lebt' }, LANG = { id: 'krach', text: 'Alles, was Krach macht' }, ERKL = 'Geschenk für meine Schwiegermutter, bitte vorsichtig rütteln';
const koffer = { nr: 3, von: 8, wem: LEUTE[2], erklaerung: 'Dienstkleidung, bitte nicht wecken', dinge: INHALT };
const Z = {
  anhaenger: { a: { art: 'schau', was: 'anhaenger', frei: [1, 4, 6, 8] }, dauer: 0 },
  vorschrift: { a: { art: 'schau', was: 'vorschrift' }, v: V, dauer: 0 },
  packen: { a: { art: 'packen', zahl: 5, erklaeren: true, vorgabe: 'Nichts. Wirklich nichts. Weiterfahren.', max: 60, angebot: PACKEN }, v: V },
  finalpacken: { a: { art: 'packen', zahl: 6, erklaeren: false, max: 60, angebot: ['ananas', 'melone', 'hummer', 'toaster', 'wischmopp', 'gebiss', 'kaese', 'schildkroete', 'gartenschlauch', 'schlange', 'banane', 'kanonenkugel'].map(id => ({ id, wert: 0 })) }, art: 'finale' },
  unter: { a: { art: 'unter', wem: LEUTE[7], dinge: INHALT.slice(0, 4), angebot: [['hummer', 110], ['dackel', 140], ['igel', 80], ['gartenschlauch', 0], ['haarbuerste', 0]].map(([id, wert]) => ({ id, wert })) }, v: V, art: 2 },
  rollt: { a: { art: 'schau', was: 'rollt', rolle: 'tippen', ...koffer }, v: V, dauer: 0 },
  roentgen: { a: { art: 'roentgen', rolle: 'tippen', ...koffer }, v: V, dauer: 15 },
  roentgenlang: { a: { art: 'roentgen', rolle: 'unter', ...koffer, wem: LEUTE[7], erklaerung: ERKL }, v: LANG, dauer: 15, art: 2 },
  besitzer: { a: { art: 'roentgen', rolle: 'besitzer', ...koffer, wem: LEUTE[0], erklaerung: ERKL }, v: LANG, dauer: 15, art: 2 },
  ergebnis: { a: { art: 'roentgen', rolle: 'tippen', ...koffer, ergebnis: { gut: false, plus: -15, titel: 'Fehlalarm', text: 'Verboten war: Dackel.', verboten: [4], tipps: [{ uid: 'eva', name: 'Eva', x: 60, y: 27 }, { uid: 'bert', name: 'Bert', x: 24, y: 42 }] } }, v: V, dauer: 0, zu: true },
  wer: { a: { art: 'wer', rolle: 'besitzer', ...koffer, wem: LEUTE[0], fremd: 4, leute: LEUTE.slice(1) }, v: V, dauer: 8, art: 2 },
  werauf: { a: { art: 'wer', rolle: 'tippen', ...koffer, leute: null, ergebnis: { gut: true, plus: 0, titel: 'Es war Gina', text: 'Und du hattest den Ärger.' } }, v: V, dauer: 0, art: 2, zu: true },
  stand: { a: { art: 'schau', was: 'stand', plus: 138 }, dauer: 0 },
  erklaerung: { a: { art: 'schau', was: 'erklaerung' }, dauer: 0, art: 'finale' },
  debatte: { a: { art: 'debatte', runde: 1, dinge: SECHS, verbote: [{ ...LANG, trifft: [2, 3, 4] }, { id: 'stinkt', text: 'Alles, was stinkt', trifft: [1] }, { id: 'rund', text: 'Alles Runde', trifft: [] }] }, dauer: 25, art: 'finale' },
  schredder: { a: { art: 'schau', was: 'schredder', verbot: LANG.text, dinge: SECHS, raus: [2, 3, 4] }, dauer: 0, art: 'finale' },
  griff: { a: { art: 'griff', koffer: LEUTE.map((_, i) => ({ dinge: SECHS.slice(i % 4, 2 + i % 5) })) }, dauer: 20, art: 'finale' },
  griffauf: { a: { art: 'schau', was: 'griffauf', wem: LEUTE[3], eigen: false, dinge: SECHS, mit: ['Bert', 'Carla'], raus: [] }, dauer: 0, art: 'finale' },
  letzte: { a: { art: 'schau', was: 'letzte', wem: LEUTE[3], dinge: SECHS, mit: ['Maximiliane-Alexandra'], raus: [5], verbot: 'Alles Stachelige', plus: 375 }, dauer: 0, art: 'finale' },
  ende: { a: { art: 'schau', was: 'ende' }, dauer: 0, art: 'finale' },
};
async function handyseite(s, f, o = {}) {
  const c = await s.ctx({ viewport: { width: 390, height: 664 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2, ...o });
  await c.route('**/firebase-database-compat.js', r => r.fulfill({ contentType: 'application/javascript', body: DB }));
  await c.addInitScript(() => { if (!localStorage.getItem('buzzAccount')) localStorage.setItem('buzzAccount', JSON.stringify({ key: 'anna', name: 'Anna', avatar: '🦊', color: '#22C55E' })); });
  const h = await c.newPage(); await h.route('**/leitung.html', r => r.fulfill({ contentType: 'text/html', body: '<script>window.firebase={apps:[],initializeApp(){return {}}}</script><script>' + DB + '</script>' })); await h.goto(s.base + '/leitung.html'); await warte(450);
  await h.evaluate(() => firebase.database().ref('buzzer/players').set(Object.fromEntries(['anna', 'bert'].map(k => [k, { name: k[0].toUpperCase() + k.slice(1), avatar: '🦊', color: '#22C55E', seen: Date.now(), stats: { buzzes: 0, wins: 0, games: 0 } }]))));
  const p = await c.newPage(); p.on('pageerror', e => { f.push('Handy: ' + e.message); if (process.env.LAUT) console.log(e.stack); }); await p.goto(s.base + '/buzzer/', { waitUntil: 'load' });
  let r = Date.now();
  /** Einen Zustand einspielen. */
  const los = async (z, extra = {}) => { r = Math.max(Date.now(), r + 1); const q = Z[z]; await h.evaluate(([r, q, extra]) => { const db = firebase.database(), a = { ...q.a, ...extra, round: r, ich: { koffer: 7, punkte: 435, platz: 2, leute: 8 } }; window.letzt = { r, q, a };
      return db.ref('buzzer/kof/auftrag/anna').set(a).then(() => db.ref('buzzer/kof/kopf').set({ active: true, round: r, phase: 'x', zeit: q.dauer === 0 ? null : { start: Date.now(), dauer: q.dauer || 60 }, runde: 1, runden: 3, art: q.art || 1, wer: ['anna', 'bert'], vorschrift: q.v || null, zu: !!q.zu })); }, [r, q, extra]); return r; };
  await bis(() => p.evaluate(() => typeof kofDran === 'function' && !!acc)); return { c, h, p, los, antwort: () => h.evaluate(() => __fbGet('buzzer/kof/answers/anna')) };
}
const FERTIG = () => ![...document.querySelectorAll('#screen-kof img')].some(i => !i.complete) && KofRoentgen.bereit(Object.keys(kofDinge()), { klein: true });
/** Was ragt heraus, was ist zu klein, was wird abgeschnitten? */
const MESSEN = () => {
  const s = document.getElementById('screen-kof'), bef = [], da = e => e.getClientRects().length > 0, r = e => e.getBoundingClientRect();
  if (!s.classList.contains('active')) return ['nicht sichtbar'];
  s.querySelectorAll('*').forEach(e => { if (!da(e) || e.closest('svg') || e.closest('#kof-blatt') || e.closest('.kof-steht') || e.closest('.kof-wanne button *')) return; const q = r(e); if (q.left < -1 || q.right > innerWidth + 1 || q.bottom > innerHeight + 1 || q.top < -1) bef.push('ragt heraus: ' + (e.id || e.className || e.tagName) + ' ' + [q.left, q.right, q.top, q.bottom].map(Math.round)); });
  s.querySelectorAll('button').forEach(b => { if (da(b) && (r(b).height < 43.5 || r(b).width < 43.5)) bef.push('zu klein: ' + (b.className || b.id || b.dataset.ding || b.textContent) + ' ' + Math.round(r(b).width) + 'x' + Math.round(r(b).height)); });
  s.querySelectorAll('h2,h3,p,button,span,strong,textarea,.kof-zeile').forEach(e => { if (da(e) && !e.closest('.kof-wanne') && (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline')) bef.push('Text breiter als Kasten: ' + e.textContent.slice(0, 30)); });
  s.querySelectorAll('*').forEach(e => { if (da(e) && !e.closest('svg') && !e.closest('.kof-steht') && [...e.childNodes].some(n => n.nodeType === 3 && n.data.trim()) && parseFloat(getComputedStyle(e).fontSize) < 12) bef.push('Schrift unter 12: ' + e.textContent.slice(0, 20)); });
  const st = [...s.children].filter(da).map(e => [e, r(e)]); st.forEach(([e, q], i) => st.slice(i + 1).forEach(([g, w]) => { if (e.className !== g.className && Math.min(q.bottom, w.bottom) - Math.max(q.top, w.top) > 1.5 && Math.min(q.right, w.right) - Math.max(q.left, w.left) > 1.5) bef.push('ueberlappt: ' + (e.id || e.className) + ' / ' + (g.id || g.className)); }));
  return bef;
};
async function handy(s, f) {
  const nur = process.argv[3], { c, p, los } = await handyseite(s, f), l = Object.keys(Z).filter(z => !nur || nur.split(',').includes(z)); let schlecht = 0;
  await los('vorschrift'); await bis(() => p.evaluate(FERTIG), 15000);
  for (const [w, h] of [[320, 454], [390, 664], [430, 740], [667, 331]]) {
    await p.setViewportSize({ width: w, height: h }); const bilder = [];
    for (const z of l) {
      await los(z); await bis(() => p.evaluate(z => { const a = kofAuftrag(); return a && a.round === kofK.round && screenActive('screen-kof') && kofGebaut; }, z)); await warte(z === 'ergebnis' ? 1900 : 230);
      if (z === 'packen' || z === 'finalpacken') await p.evaluate(() => { const a = kofAuftrag(); kofS.dinge = a.angebot.slice(0, a.zahl === 5 ? 3 : 6).reduce((l, x, i) => l.concat({ ...kofPlatz(x.id, l), ebene: i + 1 }), []); kofWahl = kofS.dinge[1].id; kofStand(); kofZeichnen(); });
      if (z === 'unter') await p.evaluate(() => { kofS.ding = { ...kofPlatz('hummer', kofAuftrag().dinge), ebene: 99 }; kofWahl = 'hummer'; kofStand(); kofZeichnen(); });
      if (z === 'roentgen') await p.evaluate(() => { kofS.tipp = { x: 60, y: 28 }; kofStand(); kofZeichnen(); });
      if (z === 'debatte') await p.evaluate(() => { kofS.stimme = 'krach'; kofStand(); kofZeichnen(); });
      if (z === 'griff') await p.evaluate(() => { kofGriffWahl = 3; kofStand(); });
      await bis(() => p.evaluate(FERTIG)); await warte(130); const m = await p.evaluate(MESSEN); if (m.length) { schlecht++; console.log('     ' + w + 'x' + h + ' ' + z + ': ' + m.slice(0, 4).join(' | ')); }
      bilder.push([z, (await p.screenshot()).toString('base64')]);
      if (z === 'packen' && !nur) { await p.evaluate(() => { kofS.schritt = 1; kofGebaut = ''; showKof(); }); await warte(200); const m2 = await p.evaluate(MESSEN); if (m2.length) { schlecht++; console.log('     ' + w + ' zettel: ' + m2.slice(0, 4).join(' | ')); } bilder.push(['zettel', (await p.screenshot()).toString('base64')]); await p.evaluate(() => { kofS.fertig = true; kofGebaut = ''; showKof(); }); await warte(200); const m3 = await p.evaluate(MESSEN); if (m3.length) { schlecht++; console.log('     ' + w + ' zu: ' + m3.slice(0, 4).join(' | ')); } bilder.push(['zu', (await p.screenshot()).toString('base64')]); }
    }
    const b = await c.newPage(); await b.setViewportSize({ width: Math.min(6, bilder.length) * (w + 8), height: 200 }); await b.setContent('<body style="margin:0;background:#777;font:14px sans-serif">' + bilder.map(([z, d]) => `<div style="display:inline-block;margin:3px;vertical-align:top"><img src="data:image/png;base64,${d}" style="width:${w}px;display:block">${z}</div>`).join('')); await warte(200); await b.screenshot({ path: path.join(OUT, `kof-handy-${w}.png`), fullPage: true, scale: 'css' }); await b.close();
  }
  check(`Handy: ${l.length + (nur ? 0 : 2)} Zustaende in 320, 390, 430 Punkten und quer`, !schlecht, schlecht || undefined);
  await c.close();
}
//TEILE
(async () => {
  fs.mkdirSync(OUT, { recursive: true }); const s = await B.start(), f = [], t0 = Date.now();
  if (soll('handy')) await handy(s, f);
  check('keine Fehler in der Konsole', !f.length, f.slice(0, 5)); await s.ende();
  console.log(`\n${ok} in Ordnung, ${fehl} Fehler, ${Math.round((Date.now() - t0) / 1000)} s`); process.exit(fehl ? 1 : 0);
})();
