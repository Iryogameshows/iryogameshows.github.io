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

/* ── Packen mit echten Beruehrungen (CDP), nicht mit Mausereignissen ── */
async function ziehen(s, f) {
  const { c, p, los, antwort } = await handyseite(s, f), cdp = await c.newCDPSession(p);
  const tf = (type, l) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: l.map(([x, y], i) => ({ x, y, id: i, radiusX: 9, radiusY: 9, force: 1 })) });
  const zug = async (a, b, schritte = 8) => { await tf('touchStart', [a]); for (let i = 1; i <= schritte; i++) { await tf('touchMove', [[a[0] + (b[0] - a[0]) * i / schritte, a[1] + (b[1] - a[1]) * i / schritte]]); await warte(12); } await tf('touchEnd', []); await warte(60); };
  const tipp = async a => { await tf('touchStart', [a]); await warte(30); await tf('touchEnd', []); await warte(60); };
  const ort = sel => p.evaluate(sel => { const r = document.querySelector(sel).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, sel);
  const im = (x, y) => p.evaluate(([x, y]) => { const r = document.getElementById('kof-canvas').getBoundingClientRect(); return [r.left + (x + 8) / 117 * r.width, r.top + (y + 9) / 82 * r.height]; }, [x, y]);
  const st = () => p.evaluate(() => ({ d: kofS.dinge.map(d => [d.id, Math.round(d.x), Math.round(d.y), d.dreh, d.ebene]), wahl: kofWahl, geist: !!document.getElementById('kof-geist'), scroll: [scrollX, scrollY], zoom: kofZoom.m, text: getSelection().toString(), meld: (document.getElementById('kof-meldung') || {}).textContent, tipp: kofS.tipp, fertig: kofS.fertig, sicht: kofSicht }));
  await los('packen'); await bis(() => p.evaluate(FERTIG), 15000); await bis(() => p.evaluate(() => kofSicht === 'packen'));
  await zug(await ort('[data-ding="foehn"]'), await im(30, 30)); let x = await st();
  check('Ziehen aus der Wanne legt das Ding unter den Finger', x.d.length === 1 && x.d[0][0] === 'foehn' && Math.abs(x.d[0][1] - 30) < 3 && Math.abs(x.d[0][2] - 30) < 3 && !x.geist, x.d);
  check('Seite scrollt nicht, markiert nichts', !x.scroll[0] && !x.scroll[1] && !x.text, x.scroll);
  await tipp(await ort('[data-ding="wecker"]')); x = await st(); check('Antippen in der Wanne sucht selbst einen Platz', x.d.length === 2 && x.wahl === 'wecker', x.d);
  const w = x.d[1]; await zug(await im(w[1], w[2]), await im(85, 45)); x = await st(); check('Im Koffer verschieben', x.d.length === 2 && Math.abs(x.d.find(d => d[0] === 'wecker')[1] - 85) < 4, x.d);
  await zug(await im(85, 45), await im(140, 45)); x = await st(); check('Rand haelt: Ding klemmt oder faellt hinaus, nie halb', x.d.every(d => d[1] <= 100), x.d);
  await tipp(await ort('[data-ding="gummistiefel"]')); await tipp(await ort('[data-tun="rechts"]')); x = await st(); check('Knopf dreht um 45 Grad', x.d.find(d => d[0] === 'gummistiefel')[3] % 45 === 0 && x.wahl === 'gummistiefel', x.d);
  const g = x.d.find(d => d[0] === 'gummistiefel'); { const a = await im(g[1], g[2]); await tf('touchStart', [a]); await tf('touchEnd', []); await warte(90); await tf('touchStart', [a]); await tf('touchEnd', []); await warte(80); } const y = await st(); check('Doppeltipp dreht', y.d.find(d => d[0] === y.wahl)[3] === (x.d.find(d => d[0] === y.wahl)[3] + 45) % 360, y.d);
  await tipp(await ort('[data-tun="ebene"]')); x = await st(); check('Ebene: Reihenfolge aendert sich, Nummern bleiben lueckenlos', x.d.map(d => d[4]).sort().join() === x.d.map((_, i) => i + 1).join() && JSON.stringify(x.d.map(d => d[0])) !== JSON.stringify(y.d.map(d => d[0])), x.d);
  // Durchleuchten halten und mit dem zweiten Finger nichts verlieren
  const bild = () => p.evaluate(() => { const c = document.getElementById('kof-canvas'), d = c.getContext('2d').getImageData(c.width / 2, c.height / 2, 1, 1).data; return [...d].slice(0, 3).join(); });
  const echt = await bild(); await tf('touchStart', [await ort('#kof-strahl')]); await warte(120); const strahl = await bild(), an = await p.evaluate(() => kofRoentgenAn); await tf('touchEnd', []); await warte(120); const danach = [await bild(), await p.evaluate(() => kofRoentgenAn)]; check('Durchleuchten nur, solange der Finger drauf ist', an && strahl !== echt && danach[0].split(',').every((z, i) => Math.abs(z - echt.split(',')[i]) < 12) && !danach[1], [echt, strahl, an, danach]);
  // Verbotenes: eins geht, das zweite nicht
  const v = x.d.length; await tipp(await ort('[data-ding="dackel"]')); await tipp(await ort('[data-ding="igel"]')); x = await st(); check('Nur ein Schmuggelstueck', x.d.length === v + 1 && /Nur ein/.test(x.meld), x.meld);
  while ((await st()).d.length < 5) await tipp(await ort((await p.evaluate(() => { const b = [...document.querySelectorAll('.kof-wanne button:not(.drin)')].find(b => !b.querySelector('i')); return '[data-ding="' + b.dataset.ding + '"]'; }))));
  await tipp(await ort('.kof-wanne button:not(.drin)')); x = await st(); check('Voll ist voll', x.d.length === 5 && /Voll/.test(x.meld), x.meld);
  await p.screenshot({ path: path.join(OUT, 'kof-ziehen.png') });
  await bis(async () => ((await antwort()) || {}).dinge?.length === 5); await p.reload({ waitUntil: 'load' }); await bis(() => p.evaluate(() => kofSicht === 'packen' && kofS.dinge.length === 5)); const z = await st(); check('Neuladen verliert nichts', JSON.stringify(z.d) === JSON.stringify(x.d), z.d);
  await tipp(await ort('#kof-knopf')); await bis(() => p.evaluate(() => kofSicht === 'zettel')); await p.fill('#kof-text', 'Nur Wäsche'); await tipp(await ort('#kof-knopf')); let e = await bis(async () => { const a = await antwort(); return a && a.fertig && a; }); check('Abgabe mit Zollerklaerung', e && e.dinge.length === 5 && e.erklaerung === 'Nur Wäsche' && Object.keys(e.dinge[0]).join() === 'id,x,y,dreh,ebene', e && e.erklaerung);
  await tipp(await ort('[data-tun="oeffnen"]')); await bis(async () => (await antwort()).fertig === false); check('Wieder aufmachen nimmt die Abgabe zurueck', (await st()).sicht === 'packen');
  // Roentgen
  await los('roentgen'); await bis(() => p.evaluate(() => kofSicht === 'roentgen')); await warte(200); await tipp(await im(60, 28)); x = await st(); check('Tipp setzt den Abdruck', x.tipp && Math.abs(x.tipp.x - 60) < 1.5 && Math.abs(x.tipp.y - 28) < 1.5 && !x.fertig, x.tipp);
  await zug(await im(60, 28), await im(20, 50)); x = await st(); check('Abdruck laesst sich schieben', Math.abs(x.tipp.x - 20) < 2, x.tipp); await tipp(await ort('[data-tun="alarm"]')); e = await bis(async () => { const a = await antwort(); return a && a.fertig && a; }); check('Alarm schickt die Stelle', e && Math.abs(e.tipp.x - 20) < 2, e && e.tipp);
  { const a = await im(40, 30), b = await im(60, 30); await tf('touchStart', [a]); await tf('touchStart', [a, b]); for (let i = 1; i <= 6; i++) { await tf('touchMove', [[a[0] - i * 9, a[1]], [b[0] + i * 9, b[1]]]); await warte(14); } await tf('touchEnd', []); await warte(80); } x = await st(); check('Zwei Finger vergroessern und lassen den Abdruck, wo er war', x.zoom > 1.6 && Math.abs(x.tipp.x - 20) < 2, [x.zoom, x.tipp]);
  await p.screenshot({ path: path.join(OUT, 'kof-lupe.png') }); await tipp(await ort('[data-tun="lupe"]')); check('Lupe wieder aus', (await st()).zoom === 1); await tipp(await ort('[data-tun="durch"]')); e = await bis(async () => { const a = await antwort(); return a && a.tipp && a.tipp.durch && a; }); check('Umentscheiden: durchwinken', e && e.fertig === true);
  // Bildrate beim Ziehen
  await los('packen'); await bis(() => p.evaluate(() => kofSicht === 'packen')); await p.evaluate(() => { kofS.dinge = kofAuftrag().angebot.filter(x => !x.wert).slice(0, 4).reduce((l, x, i) => l.concat({ ...kofPlatz(x.id, l), ebene: i + 1 }), []); kofStand(); kofZeichnen(); }); await warte(150);
  const t = await p.evaluate(() => { const c = document.getElementById('kof-canvas'), o = { klein: true, modus: 'echt' }, mal = m => { const t = performance.now(); for (let i = 0; i < 40; i++) { kofS.dinge[0].x += .1; KofRoentgen.zeichne(c, kofS.dinge, { ...o, ...m }); } c.getContext('2d').getImageData(0, 0, 1, 1); return +((performance.now() - t) / 40).toFixed(2); }; return { echt: mal({}), roentgen: mal({ modus: 'roentgen' }), ohneGrafikkarte: mal({ modus: 'roentgen', ohneGl: true }) }; }); check('Ein Bild unter 16 ms (dieser Rechner)', t.echt < 16 && t.roentgen < 16, t);
  await c.close();
}

/* ── Regeln ── */
async function regeln(s, f) {
  const c = await s.ctx({}), h = await B.host(c, s.base, '', f, 'Host');
  const r = await h.evaluate(() => {
    const D = kofDinge(), ids = Object.keys(D), aus = { zahl: ids.length }, fehler = [], P = (n, w, x) => { if (fehler.length < 12) fehler.push([n, w, x]); };
    // Dinge: jede Vorschrift spielbar, Umrisse in Ordnung, alles passt in den Koffer, die Mitte trifft sich selbst
    aus.regeln = KOF_VORSCHRIFTEN.map(v => [v.id, ids.filter(i => kofVerboten(v, i)).length, kofSpielbar(v)]);
    ids.forEach(id => { for (let d = 0; d < 360; d += 45) { const l = kofKlemme({ id, x: 0, y: 64, dreh: d, ebene: 1 }), u = kofUmriss(l), g = [0, 1].map(k => [Math.min(...u.map(p => p[k])), Math.max(...u.map(p => p[k]))]); if (g[0][0] < -.02 || g[0][1] > 100.02) P(id, 'ragt seitlich heraus', g); if (g[1][1] - g[1][0] <= 64 && (g[1][0] < -.02 || g[1][1] > 64.02)) P(id, 'ragt oben oder unten heraus', g); const n = kofKlemme(l); if (Math.abs(n.x - l.x) + Math.abs(n.y - l.y) > .05) P(id, 'Klemmen wandert', [l, n]); }
      const l = { id, x: 50, y: 32, dreh: 0, ebene: 1 }, u = kofUmriss(l); if (!u.every(([x, y]) => kofTrifft(l, x, y))) P(id, 'Rand trifft nicht'); if (kofTrifft(l, 50 + D[id].b, 32)) P(id, 'trifft daneben'); });
    // Angebote
    const reg = KOF_VORSCHRIFTEN.filter(kofSpielbar); let paare = 0;
    for (let k = 0; k < 3000; k++) { const v = reg[k % reg.length], a = kofAngebot(v, 3, 6), b = kofAngebot(v, 0, 8), u = kofAngebot(v, 3, 2, b.slice(0, 4)), g = kofAngebot(null, 0, 12), n = l => l.filter(i => kofVerboten(v, i)).length;
      if (a.length !== 9 || new Set(a).size !== 9 || n(a) !== 3) P(v.id, 'Angebot 1', a); if (b.length !== 8 || n(b)) P(v.id, 'Angebot 2', b); if (u.length !== 5 || u.some(i => b.slice(0, 4).includes(i)) || n(u) < 1) P(v.id, 'Angebot unterschieben', u); if (g.length !== 12 || new Set(g).size !== 12) P('', 'Angebot Finale', g); if (a.some(i => kofVerboten(v, i) && kofDoppel(i).some(j => a.includes(j) && !kofVerboten(v, j)))) paare++;
      const l = kofAutoPacken(a, 5, [], v); if (l.length !== 5 || n(l.map(x => x.id)) > 1) P(v.id, 'packt sich falsch', l); }
    aus.doppelgaenger = Math.round(paare / 30);
    // Ring: jeder genau einmal, nie selbst, beim zweiten Mal moeglichst jemand anderes
    const wieder = {}; for (let n = 3; n <= 10; n++) { wieder[n] = 0; for (let k = 0; k < 400; k++) { const l = Array.from({ length: n }, (_, i) => 'u' + i), a = kofRing(l, {}), p = Object.fromEntries(l.map(u => [u + ' ' + a[u], 1])), b = kofRing(l, p); [a, b].forEach(q => { if (new Set(Object.values(q)).size !== n || l.some(u => q[u] === u || !q[u])) P(n, 'Ring', q); }); wieder[n] += l.filter(u => a[u] === b[u]).length / 400; } } aus.wieder = wieder;
    // Punkte Fall fuer Fall. Dackel gross 140, liegt links; Handtuch rechts
    const dinge = [{ id: 'dackel', x: 34, y: 20, dreh: 0, ebene: 1 }, { id: 'handtuch', x: 80, y: 45, dreh: 0, ebene: 2 }], auf = { x: 34, y: 20 }, da = { x: 80, y: 45 }, w = { durch: true };
    const fall = (tipps, verb, unter, werTipp) => { const k = { wem: 'O', dinge, unter: unter || null, tipps, werTipp: werTipp || null }; k.erg = kofRechne(k, verb); return kofPunkte(k).map(x => x.uid + x.plus).sort().join(' ') + ' | ' + k.erg.getaeuscht + '/' + k.erg.zaehlt.length; };
    aus.punkte = [['Beispiel Uli: 4 von 5 getaeuscht', fall({ N: da, B: da, T: w, J: w, F: auf }, [0]), 'B-15 F50 J0 N-15 O112 T0 | 4/5'], ['Beispiel Jana: sauber, 3 Alarme', fall({ A: da, B: da, C: auf, D: w, E: w }, []), 'A-15 B-15 C-15 D25 E25 O84 | 3/5'],
      ['alle finden es', fall({ A: auf, B: auf }, [0]), 'A50 B50 O0 | 0/2'], ['niemand tippt', fall({}, [0]), 'O0 | 0/0'], ['wer nicht tippt, zaehlt nicht', fall({ A: auf }, [0]), 'A50 O0 | 0/1'],
      ['untergeschoben, nicht erwischt', fall({ A: da, B: w, C: da, D: auf, U: auf }, [0], 'U', 'A'), 'A-15 B0 C-15 D50 O105 U105 | 3/4'], ['untergeschoben, erwischt', fall({ A: da, B: w, C: da, D: auf, U: auf }, [0], 'U', 'U'), 'A-15 B0 C-15 D50 O210 U0 | 3/4'], ['harmlos untergeschoben', fall({ A: da, B: w, U: w }, [], 'U', null), 'A-15 B25 O70 U70 | 1/2'],
      ['Beute geteilt', JSON.stringify(kofBeute({ A: 0, B: 0, C: 1, D: 2 }, [3, 2, 0])), '{"A":225,"B":225,"C":300,"D":0}']].filter(x => x[1] !== x[2]);
    aus.arten = ['kurz', 'normal', 'lang'].map(l => [3, 5, 6, 7, 8, 10].map(n => kofArten(n, l).join('')).join(' '));
    aus.minuten = [3, 4, 6, 8, 10].map(n => [n].concat(['kurz', 'normal', 'lang'].map(l => kofMinuten(n, kofArten(n, l), true, kofState.zeiten))));
    // Texte
    aus.texte = [KOF_ERKLAERUNGEN.length, new Set(KOF_ERKLAERUNGEN).size, Math.max(...KOF_ERKLAERUNGEN.map(t => t.length)), KOF_VORSCHRIFTEN.every(v => kofUmbruch(v.text, 18).length < 3 && kofUmbruch(v.text, 18).every(z => z.length <= 18) && v.unter.length <= 36)];
    return { ...aus, fehler };
  });
  check('30 Dinge, alle zehn Vorschriften spielbar', r.zahl === 30 && r.regeln.length === 10 && r.regeln.every(x => x[2]), r.regeln.map(x => x[0] + ' ' + x[1]).join(', '));
  check('Umrisse, Klemmen, Treffer, 12.000 Angebote, 6.400 Ringe', !r.fehler.length, r.fehler.length ? r.fehler : undefined);
  check('Doppelgaenger im Angebot, in Prozent', r.doppelgaenger >= 60, r.doppelgaenger); check('Zweimal derselbe Unterschieber, je Abend', Object.entries(r.wieder).every(([n, x]) => Number(n) < 5 || x < .2), r.wieder);
  check('Punkte in allen neun Lagen (samt Beispielen aus dem Konzept)', !r.punkte.length, r.punkte.length ? r.punkte : undefined); check('Rundenfolge', r.arten.join(' / ') === '122 122 12 12 2 2 / 1122 1122 122 122 12 12 / 11222 11222 1122 1122 122 122', r.arten);
  console.log('     Minuten (Spieler: kurz, normal, lang): ' + r.minuten.map(m => m[0] + ': ' + m.slice(1).join('/')).join('  ')); check('Normale Laenge 20 bis 40 Minuten', r.minuten.every(m => m[2] >= 20 && m[2] <= 40)); check('Texte: 40 Erklaerungen, passen auf Tafel und Anhaenger', r.texte[0] === 40 && r.texte[1] === 40 && r.texte[2] <= 60 && r.texte[3], r.texte);
  /* Ganze Abende gegen die echten Punktregeln: kofRechne, kofPunkte, kofBeute und die echten Dinge. Nur das Verhalten der Leute
     ist angenommen (Erkennen 30/50/68 % nach Groesse, 40 % sehen etwas Harmloses als verdaechtig). 1,00 = fairer Anteil Siege. */
  const e = await h.evaluate(() => {
    const Z = Math.random, D = kofDinge(), reg = KOF_VORSCHRIFTEN.filter(kofSpielbar), SEH = { klein: .3, mittel: .5, gross: .68 }, nimm = l => l[Math.floor(Z() * l.length)], mensch = () => ({ s: .2 + Z() * .5, gr: null, a: .5 + Z() * .45, b: Z() * .35, kn: (Z() - .5) * .24, f: nimm(['zufall', 'ich', 'schlau']), g: Z() < .45 ? 'eigener' : nimm(['voll', 'zufall']) });
    const mitte = l => ({ x: l.x, y: l.y }), ort = i => ({ x: 14 + i * 24, y: 32 });
    const koffer = (ps, e, u, v, sum) => { const pk = u >= 0 ? ps[u] : ps[e], boese = Object.keys(D).filter(i => kofVerboten(v, i)), brav = Object.keys(D).filter(i => !kofVerboten(v, i)), cl = Z() < pk.s, gr = pk.gr && boese.some(i => D[i].groesse === pk.gr) ? boese.filter(i => D[i].groesse === pk.gr) : boese, id = nimm(gr);
      // Ein Punkt je Ding reicht: getroffen wird der Mittelpunkt des Umrisses selbst (Rand), Lage spielt hier keine Rolle
      const l = [cl ? nimm(brav) : id, nimm(brav), nimm(brav), nimm(brav)].map((id, i) => ({ id, ...ort(i), dreh: 0, ebene: i })), punkt = i => { const q = kofUmriss(l[i])[0]; return { x: q[0], y: q[1] }; }, tipps = {}; let trifft = false;
      ps.forEach((p, i) => { if (i === e || i === u) return; const echt = !cl && Z() < Math.max(0, Math.min(1, SEH[D[id].groesse] + p.kn - pk.kn)), harm = !echt && Z() < .4; tipps[i] = (echt || harm ? Z() < p.a : Z() < p.b) ? { ...punkt(echt ? 0 : 2), echt } : { durch: true }; });
      // Treffer nach Absicht, nicht nach Zufallslage: dafuer das Ergebnis der Lage gegenpruefen
      const k = { wem: String(e), dinge: l.map((x, i) => i ? { ...x, x: x.x } : x), unter: u >= 0 ? String(u) : null, tipps, werTipp: null }; Object.values(tipps).forEach(t => { if (!t.durch && !t.echt) { t.x = -99; t.y = -99; } }); k.erg = kofRechne(k, cl ? [] : [0]); if (u >= 0 && Z() < 1 / (ps.length - 1) + .12) k.werTipp = String(u); kofPunkte(k).forEach(x => { sum[x.uid] += x.plus; }); };
    const finale = (ps, sum) => { let K = ps.map(p => { const a = kofAngebot(null, 0, 12); return a.slice(0, 6); }); const n = ps.length; let frei = shuffled(reg);
      for (let r = 0; r < 3; r++) { const opt = frei.slice(0, 3), st = [0, 0, 0]; ps.forEach((p, i) => { let w = 0, b = -1e9; opt.forEach((o, j) => { const z = k => k.filter(d => kofVerboten(o, d)).length, wert = p.f === 'zufall' ? Z() : (p.f === 'ich' ? 0 : K.reduce((s, k, q) => q === i ? s : s + z(k) * .7, 0) / (n - 1)) - z(K[i]) + Z() * .3; if (wert > b) { b = wert; w = j; } }); st[w]++; }); const m = Math.max(...st), o = nimm(opt.filter((_, j) => st[j] === m)); frei = shuffled(frei.filter(x => x !== o)); K = K.map(k => k.filter(d => !kofVerboten(o, d))); }
      const griffe = {}, voll = Math.max(...K.map(k => k.length)); ps.forEach((p, i) => { griffe[i] = p.g === 'eigener' ? i : p.g === 'voll' ? nimm(K.map((k, j) => k.length === voll ? j : -1).filter(j => j >= 0)) : Math.floor(Z() * n); }); const summe = K.flat().length || 1, an = frei.map(v => ({ v, a: K.flat().filter(d => kofVerboten(v, d)).length / summe })), gut = an.filter(x => x.a >= .12 && x.a <= .45), v = (gut.length ? nimm(gut) : an.sort((a, b) => Math.abs(a.a - .27) - Math.abs(b.a - .27))[0]).v; const rest = K.map(k => k.filter(d => !kofVerboten(v, d)).length); Object.entries(kofBeute(griffe, rest)).forEach(([u, x]) => { sum[u] += x; });
      return [K.flat().length / n, rest.reduce((a, b) => a + b, 0) / n, ps.filter((_, i) => Object.values(griffe).filter(g => g === griffe[i]).length > 1).length / n]; };
    const F = { sauber: { s: 1 }, schmuggelt: { s: 0 }, 'nur gross': { s: 0, gr: 'gross' }, 'winkt durch': { a: 0, b: 0 }, 'tippt immer': { a: 1, b: 1 }, 'traut dem Auge': { a: 1, b: 0 } }, aus = {};
    for (const n of [4, 6, 8]) { const arten = kofArten(n, 'normal'), z = aus[n] = { strategie: {} }, N = 700; let vor = 0, letzter = 0, m = 0, vs = 0, dinge = [0, 0, 0];
      const abend = ps => { const sum = ps.map(() => 0); arten.forEach(a => { const v = nimm(reg), l = ps.map((_, i) => i), ring = kofRing(l.map(String), {}), von = {}; Object.entries(ring).forEach(([u, w]) => { von[w] = Number(u); }); l.forEach(e => koffer(ps, e, a === 2 ? von[e] : -1, v, sum)); }); return sum; };
      for (const [k, fest] of Object.entries(F)) { let x = 0; for (let i = 0; i < N; i++) { const s = abend([{ ...mensch(), ...fest }, ...Array.from({ length: n - 1 }, mensch)]), b = Math.max(...s); if (s[0] === b) x += 1 / s.filter(y => y === b).length; } z.strategie[k] = +(x / N * n).toFixed(2); }
      for (let i = 0; i < N; i++) { const ps = Array.from({ length: n }, mensch), s = abend(ps), v = s.indexOf(Math.max(...s)), l = s.indexOf(Math.min(...s)), sort = [...s].sort((a, b) => b - a); m += sort.reduce((a, b) => a + b, 0) / n; vs += sort[0] - sort[1]; finale(ps, s).forEach((x, j) => { dinge[j] += x / N; }); const g = s.indexOf(Math.max(...s)); if (g === v) vor++; if (g === l) letzter++; }
      Object.assign(z, { vorFinale: Math.round(m / N), vorsprung: Math.round(vs / N), fuehrender: Math.round(100 * vor / N), letzter: Math.round(100 * letzter / N), dingeNachDrei: +dinge[0].toFixed(1), dingeAmEnde: +dinge[1].toFixed(1), streit: Math.round(100 * dinge[2]) }); }
    return aus;
  });
  Object.entries(e).forEach(([n, z]) => console.log(`     ${n} Spieler: ` + Object.entries(z.strategie).map(([k, v]) => k + ' ' + v).join(', ') + ` | vor dem Finale ${z.vorFinale}, Vorsprung ${z.vorsprung}; Fuehrender gewinnt ${z.fuehrender} %, Letzter ${z.letzter} %; Dinge ${z.dingeNachDrei} → ${z.dingeAmEnde} von 6, Streit ${z.streit} %`));
  check('Keine dumme Dauerstrategie gewinnt mehr als das 1,35-Fache', Object.values(e).every(z => ['sauber', 'schmuggelt', 'nur gross', 'winkt durch', 'tippt immer'].every(k => z.strategie[k] < 1.35))); check('Das Finale entscheidet mit, der Fuehrende bleibt vorn dran (30 bis 75 %)', Object.values(e).every(z => z.fuehrender >= 30 && z.fuehrender <= 75), Object.values(e).map(z => z.fuehrender));
  await c.close();
}
//TEILE
(async () => {
  fs.mkdirSync(OUT, { recursive: true }); const s = await B.start(), f = [], t0 = Date.now();
  if (soll('regeln')) await regeln(s, f);
  if (soll('ziehen')) await ziehen(s, f);
  if (soll('handy')) await handy(s, f);
  check('keine Fehler in der Konsole', !f.length, f.slice(0, 5)); await s.ende();
  console.log(`\n${ok} in Ordnung, ${fehl} Fehler, ${Math.round((Date.now() - t0) / 1000)} s`); process.exit(fehl ? 1 : 0);
})();
