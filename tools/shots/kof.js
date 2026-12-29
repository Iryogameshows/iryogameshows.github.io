/* Nicht mein Koffer! im Ganzen, nie gegen die echte Datenbank (fbshared.js).   GPU=1 node tools/shots/kof.js [regeln|spiel3|spiel6|spiel8|drumherum|ziehen|handy|layout]
   regeln   Umrisse, Treffer, Angebote, Ringe, Punkte Fall fuer Fall, dazu tausende Abende gegen die echten Punktregeln (~25 s)
   spiel3/6/8  ganze Spiele mit 3, 6 und 8 gespielten Handys bis zum Endstand: F5 in jeder Eingabephase, Undo, Anhalten, totes
            Handy, Verratswaechter samt Gegenprobe (je ~70 s); „spiel" macht alle drei
   drumherum  Start mit zu wenig, Editor, Dateien, Durchsagen, Film, Beenden, Rueckfall im echten Beamerfenster (~15 s)
   handy    jeder Handyzustand in 320, 390 und 430 Punkten Breite: nichts ragt heraus, nichts ist zu klein (~65 s)
   ziehen   Packen mit echten Beruehrungen: ziehen, drehen, herausnehmen, durchleuchten, neu laden, tippen, aufziehen; dazu WebKit wie auf dem iPhone (~25 s)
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

/* ── Ein ganzes Spiel ── */
/** Der Verratswaechter: jeder Stand der Leinwand, bevor es alle wissen duerfen. Laeuft in der Hostseite. */
const WAECHTER = () => {
  window.verrat = window.verrat || []; window.gesehen = window.gesehen || {}; let punkte = null, fall = '';
  const pruefe = () => {
    const d = JSON.parse(document.getElementById('kof-buehne').dataset.spiel || '{}'), roh = JSON.stringify(d), s = kofState, k = s.koffer[s.nr], sag = (w, x) => { if (verrat.length < 20) verrat.push(w + ' ' + JSON.stringify(x || '').slice(0, 160)); }, art = d.phase + '/' + d.schritt;
    gesehen[art] = (gesehen[art] || 0) + 1;
    if (['packen', 'unterschieben', 'vorschrift'].includes(d.phase) && /"dinge"|"unter":"(?!A-Z)[a-z]/.test(roh.replace(/"vorschrift":\{[^}]*\}/, ''))) sag('Kofferinhalt schon beim Packen', art);
    if (d.koffer){
      const l = d.koffer.loesung, da = d.phase + d.koffer.nr + d.runde;
      if (fall !== da) { fall = da; punkte = d.spieler.map(p => p.punkte).join(); }
      if (d.schritt === 'rollt' && d.koffer.dinge.length) sag('Inhalt vor dem Roentgen');
      if (['rollt', 'roentgen'].includes(d.schritt) && (l || /verboten|"unter":"|fremd|werTipp/.test(JSON.stringify(d.koffer)))) sag('Loesung vor dem Oeffnen', d.koffer);
      if (d.schritt === 'roentgen' && d.spieler.some(p => p.fertig)) sag('wer getippt hat'); if (d.koffer.tipper !== s.dabei.length - 1) sag('Zahl der Tipper', d.koffer.tipper);
      if (['auf', 'wer'].includes(d.schritt) && l && l.gefragt){
        if (l.unter !== null || l.werTipp !== null) sag('Unterschieber vor „Wer war das?"', l.unter); if (d.spieler.map(p => p.punkte).join() !== punkte) sag('Punktestand verraet ihn');
        if (k.tipps[k.unter] && (!l.tipps.some(t => t.uid === k.unter) || !l.punkte.some(p => p.uid === k.unter))) sag('Luecke in Abdruecken oder Punkten'); gesehen.geheim = (gesehen.geheim || 0) + 1;
      }
    }
    if (d.finale){ if (d.schritt === 'debatte' && (d.finale.gewaehlt || d.finale.verbote.some(v => v.stimmen !== null))) sag('Stimmen waehrend der Abstimmung'); if (d.schritt === 'griff' && (d.finale.griffe || d.finale.koffer.some(x => x.wem !== null))) sag('Besitzer an der Gepaeckausgabe'); }
    if (document.querySelector('#kof-buehne :is(.boese, .fremd, .kof-finger)') && ['rollt', 'roentgen'].includes(d.schritt)) sag('Buehne verraet');
  };
  new MutationObserver(pruefe).observe(document.getElementById('kof-buehne'), { attributes: true, childList: true }); pruefe();
};
async function spiel(s, n, f) {
  const c = await s.ctx({}), j = `Spiel zu ${n}: `; await c.route('**/firebase-database-compat.js', r => r.fulfill({ contentType: 'application/javascript', body: DB }));
  const h = await B.host(c, s.base, '', f, 'Host ' + n), keys = NAMEN.slice(0, n), echt = n === 3; await h.mouse.click(5, 5);
  const p = await c.newPage(); p.on('pageerror', e => f.push('Handys: ' + e.message));
  await p.route('**/handys', r => r.fulfill({ contentType: 'text/html', body: '<script>window.firebase={apps:[],initializeApp(){return {}}}</script><script>' + DB + '</script><script src="/vendor/koffer/dinge.js"></script><script src="/js/kof-form.js"></script>' })); await p.goto(s.base + '/handys'); await warte(500);
  // Gespielte Handys: lesen nur, was ein Handy lesen darf, und antworten von selbst. Zu dritt sind es echte Handyseiten.
  await p.evaluate(([keys, farben, echt]) => {
    const db = firebase.database(), H = window.H = { kopf: null, auf: {}, an: !echt, stumm: new Set(), log: [], fertig: {}, rollen: [] };
    db.ref('buzzer/players').set(Object.fromEntries(keys.map((k, i) => [k, { name: k[0].toUpperCase() + k.slice(1), avatar: '🦊', color: farben[i], team: i % 2, seen: Date.now(), stats: { buzzes: 0, wins: 0, games: 0 } }])));
    const nimm = l => l[Math.floor(Math.random() * l.length)];
    const tu = k => { const a = H.auf[k], t = H.kopf; if (!H.an || !a || !t || !t.active || t.zu || a.round !== t.round || a.ergebnis || H.stumm.has(k)) return; const id = k + t.round; if (H.fertig[id]) return;
      const e = { runde: a.round, fertig: true }; if (a.art === 'packen') { const b = a.angebot.filter(x => x.wert), g = a.angebot.filter(x => !x.wert), l = (b.length && Math.random() < .65 ? [nimm(b)] : []).concat(g).slice(0, a.zahl); e.dinge = l.reduce((m, x) => m.concat(kofPlatz(x.id, m, 4)), []); if (Math.random() < .6) e.erklaerung = 'Spruch von ' + k; }
      else if (a.art === 'unter') e.ding = kofPlatz(nimm(a.angebot).id, a.dinge, 4); else if (a.art === 'roentgen') { if (a.rolle === 'besitzer') return; const l = nimm(a.dinge); e.tipp = Math.random() < .35 ? { durch: true } : { x: kofUmriss(l)[0][0], y: kofUmriss(l)[0][1] }; }
      else if (a.art === 'wer') { if (!a.leute) return; e.wer = nimm(a.leute).uid; } else if (a.art === 'debatte') e.stimme = nimm(a.verbote).id; else if (a.art === 'griff') e.griff = Math.floor(Math.random() * a.koffer.length); else return;
      H.fertig[id] = 1; setTimeout(() => { if (H.an) db.ref('buzzer/kof/answers/' + k).set(e); else delete H.fertig[id]; }, 30 + Math.random() * 150); };
    window.alle = () => keys.forEach(tu); db.ref('buzzer/kof/kopf').on('value', x => { H.kopf = x.val(); H.log.push(JSON.stringify(H.kopf)); alle(); });
    keys.forEach(k => db.ref('buzzer/kof/auftrag/' + k).on('value', x => { H.auf[k] = x.val(); if (H.auf[k] && ['roentgen', 'wer', 'schau'].includes(H.auf[k].art)) H.rollen.push([k, H.auf[k].rolle || '', H.auf[k].art, JSON.stringify(H.auf[k])]); tu(k); }));
  }, [keys, FARBEN, echt]);
  await h.evaluate(() => showScreen('kof-setup-screen')); await h.waitForFunction(n => allPlayers.length === n, n, { polling: 100, timeout: 6000 });
  const ps = []; if (echt) for (const k of keys) { const q = await c.newPage(); q.on('pageerror', e => f.push('Handy ' + k + ': ' + e.message)); await q.setViewportSize({ width: 390, height: 664 }); await q.addInitScript(k => { localStorage.setItem('buzzAccount', JSON.stringify({ key: k, name: k[0].toUpperCase() + k.slice(1), avatar: '🦊', color: '#22C55E' })); }, k); await q.goto(s.base + '/buzzer/', { waitUntil: 'load' }); await bis(() => q.evaluate(() => typeof kofDran === 'function' && !!acc)); ps.push(q); }
  // Wie ein Mensch, nur schneller: Knoepfe druecken, Dinge antippen
  const bediene = async () => { for (const [i, q] of ps.entries()) await q.evaluate(i => { window.__an = true; window.__sicht = window.__sicht || {}; const klick = e => e && e.click(), $ = x => document.querySelector('#screen-kof ' + x);
    if (window.__lauf) return; window.__lauf = setInterval(() => { if (!window.__an || !document.querySelector('#screen-kof.active')) return; const a = kofAuftrag(); __sicht[kofSicht] = 1; if (!a) return;
      if (kofSicht === 'packen') { if (kofS.dinge.length < a.zahl) { const frei = a.angebot.filter(x => !kofS.dinge.some(d => d.id === x.id)), w = i % 2 && !kofS.dinge.length ? frei.find(x => x.wert) || frei[0] : frei.find(x => !x.wert) || frei[0]; kofS.dinge = kofS.dinge.concat({ ...kofPlatz(w.id, kofS.dinge, 4), ebene: kofS.dinge.length + 1 }); kofGeaendert(); kofStand(); } else klick($('#kof-knopf')); }
      else if (kofSicht === 'zettel') { if (!kofS.text && i) { $('#kof-text').value = 'Handy ' + i; $('#kof-text').dispatchEvent(new Event('input', { bubbles: true })); } klick($('#kof-knopf')); }
      else if (kofSicht === 'unter') { if (!kofS.ding) { kofS.ding = { ...kofPlatz(a.angebot[i].id, a.dinge, 4), ebene: 99 }; kofGeaendert(); kofStand(); } else klick($('#kof-knopf')); }
      else if (kofSicht === 'roentgen') { if (kofS.fertig) return; if (i && !kofS.tipp) { const u = kofUmriss(a.dinge[i])[0]; kofTippen({ x: u[0], y: u[1] }); } else klick($(i ? '[data-tun="alarm"]' : '[data-tun="durch"]')); }
      else if (kofSicht === 'wer' && !kofS.fertig) klick($('[data-wer]')); else if (kofSicht === 'debatte' && !kofS.fertig) klick(document.querySelectorAll('#screen-kof [data-stimme]')[i]); else if (kofSicht === 'griff' && !kofS.fertig) { if (kofGriffWahl < 0) klick(document.querySelectorAll('#screen-kof [data-griff]')[i]); else klick($('#kof-knopf')); } }, 90); }, i); };
  const ruhe = async an => { await p.evaluate(an => { H.an = an; if (an) alle(); }, an && !echt); for (const q of ps) await q.evaluate(an => { window.__an = an; }, an); };
  await h.evaluate(keys => { window.runIntroThen = () => {}; fieldSet('kof-laenge', 'normal'); Object.assign(roster('kof'), { selected: new Set(keys), guests: [], seeded: true }); tournament = tournamentClean({ name: 'T', teams: ['Rot', 'Blau'], games: [{ game: 'Nicht mein Koffer!', weight: 1, done: false, scores: null }] }); saveTournament(); activeTournamentGameIndex = 0; startKof(); kofLos(); document.querySelectorAll('.black-backdrop,.intro-overlay').forEach(x => x.remove()); }, keys);
  await h.evaluate(WAECHTER);
  const st = () => h.evaluate(() => ({ phase: kofState.phase, schritt: kofState.schritt, start: kofState.start, art: kofEingabeArt(), round: kofState.round, nr: kofState.nr, runde: kofState.runde, da: kofFortschritt(), punkte: kofState.players.map(q => q.score).join(), steht: !!kofState.steht, undo: kofUndoStack.can() }));
  const gold = () => h.evaluate(() => { const d = document.createElement('div'); d.innerHTML = kofGmControlsHtml(''); const g = d.querySelectorAll('.gm-gold'); if (g.length !== 1) return 'Goldknoepfe: ' + g.length; const w = g[0].getAttribute('onclick'); (0, eval)(w); (0, eval)(w); return w; });
  const weiter = (x, ms = 9000) => h.waitForFunction(a => kofState.start !== a, x.start, { polling: 40, timeout: ms }).then(() => true, () => false), verrat = [], gesehen = {};
  const neuladen = async () => { const [v, g] = await h.evaluate(() => [window.verrat, window.gesehen]); verrat.push(...v); Object.keys(g).forEach(k => { gesehen[k] = (gesehen[k] || 0) + g[k]; }); await h.reload({ waitUntil: 'domcontentloaded' }); await h.waitForFunction(() => typeof kofState === 'object' && document.readyState === 'complete' && kofState.active, null, { polling: 80, timeout: 9000 }); await h.evaluate(() => { const g = document.getElementById('host-gate'); if (g) g.style.display = 'none'; if (window.SFX) SFX.enabled = false; window.runIntroThen = () => {}; }); await h.evaluate(WAECHTER); await warte(450); };

  check('· ' + j + 'Start', (await st()).phase === 'intro');
  if (echt) { await ps[1].waitForSelector('[data-koffer="1"]', { timeout: 5000 }); const v = await h.evaluate(() => kofState.players[1].koffer); await ps[1].click('[data-koffer="1"]'); check(j + 'Koffer am Handy tauschen', await bis(() => h.evaluate(v => kofState.players[1].koffer !== v, v)), v); }
  await gold(); let x = await st(); check(j + 'Doppeldruck auf Gold macht nur einen Schritt', x.phase === 'vorschrift', x.phase);
  if (n === 6) { const t = Date.now(); check(j + 'Vorschrift laeuft von selbst weiter', await weiter(x, 11000) && Date.now() - t > 5000, Date.now() - t); await bediene(); } else { await bediene(); }
  // F5 in jeder Eingabephase, einmal. Die Haelfte hat schon abgegeben.
  const offen = new Set(['packen', 'unter', 'roentgen', 'wer', 'debatte', 'griff']); let undo = false, halt = false, erg = false, fin = new Set(), tot = false, weg = false, pause = false, gegen = false, sack = ''; const zahl = {}, von = {};
  for (let i = 0; i < 600; i++) {
    x = await st(); if (x.phase === 'done') break; zahl[x.phase + (x.schritt ? '/' + x.schritt : '')] = (zahl[x.phase + (x.schritt ? '/' + x.schritt : '')] || 0) + 1;
    if (x.art) {
      if (offen.has(x.art) && !(n === 8 && x.art === 'packen')) {
        offen.delete(x.art); await bis(async () => (await st()).da.done >= Math.min(1, x.da.total - 1), 3000); await ruhe(false); await warte(90); const vor = await st();
        if (vor.start === x.start) { await neuladen(); const nach = await st(); check(j + 'F5 bei „' + x.art + '": gleicher Schritt, gleiche Runde, Abgaben da', (vor.da.done >= vor.da.total && nach.start > vor.start) /* alle hatten schon: dann schaltet das Spiel zu Recht weiter */ || (nach.phase === vor.phase && nach.schritt === vor.schritt && nach.round === vor.round && nach.da.done >= vor.da.done && nach.da.total === vor.da.total && nach.punkte === vor.punkte), [vor.da, nach.da]); }
        if (x.art === 'packen' && echt) { const l = await ps[0].evaluate(() => kofS.dinge.length); await ps[0].reload({ waitUntil: 'load' }); await bis(() => ps[0].evaluate(() => typeof kofDran === 'function' && kofDran() && kofGebaut)); check(j + 'Handy laedt mitten im Packen neu', (await ps[0].evaluate(() => kofS.dinge.length)) === l, l); await bediene(); }
        await ruhe(true);
      }
      if (tot && x.phase === 'finale') await h.evaluate(() => { if (kofState.zeitEnde > Date.now() + 2500) kofState.zeitEnde = Date.now() + 2500; });
      // Zweimal von selbst eingesammelt reicht als Beweis, danach drueckt der Host, sobald alle fertig sind.
      von[x.art] = (von[x.art] || 0) + 1; if (von[x.art] > 2 && x.art !== 'debatte' && await bis(async () => { const y = await st(); return y.start !== x.start || y.da.done >= y.da.total; }, 6000) && (await st()).start === x.start) { await gold(); continue; }
      if (!await weiter(x, 16000)) { sack = JSON.stringify(await st()) + JSON.stringify(await h.evaluate(() => kofMuss().filter(p => !kofEingabe(p).fertig).map(p => [p.uid, kofState.eingaben[p.key]]))); break; } continue;
    }
    if (x.schritt === 'rollt' && !halt) { halt = true; await h.evaluate(() => kofAnhalten()); await warte(4600); const y = await st(); check(j + 'Anhalten haelt', y.schritt === 'rollt' && y.steht, y.schritt); await h.evaluate(() => kofAnhalten()); check(j + 'und laeuft danach weiter', await weiter(x, 6000)); continue; }
    if (x.schritt === 'auf' && !erg) { erg = true; check('· ' + j + 'Handys wissen es nicht vor der Leinwand', await p.evaluate(() => Object.values(H.auf).every(a => !a.ergebnis))); check(j + 'Ergebnis kommt nach der Leinwand aufs Handy', await bis(() => p.evaluate(() => Object.values(H.auf).every(a => a.ergebnis && a.ergebnis.titel && Number.isFinite(a.ergebnis.plus))), 9000)); }
    if (x.phase === 'finale' && ['schredder', 'griffauf', 'letzte'].includes(x.schritt) && !fin.has(x.schritt)) { fin.add(x.schritt); check('· ' + j + x.schritt + ': Handys wissen es nicht vor der Leinwand', await p.evaluate(() => Object.values(H.auf).filter(Boolean).every(a => a.was === 'leinwand' && !a.ich.platz))); check(j + x.schritt + ': danach kommt es aufs Handy', await bis(() => p.evaluate(s => Object.values(H.auf).filter(Boolean).every(a => a.was === s), x.schritt), 11000)); }
    if (x.schritt === 'auf' && !undo) { undo = true; await ruhe(false); const punkte = x.punkte; await h.evaluate(() => kofUndo()); await warte(1900); const y = await st(); check(j + 'Undo zurueck ins Roentgen: steht, Tipps da, Punkte weg', y.schritt === 'roentgen' && y.steht && y.da.done === y.da.total && /^0(,0)*$/.test(y.punkte), [punkte, y.punkte, y.da]); await gold(); check('· ' + j + 'noch einmal geoeffnet, gleiche Punkte', (await st()).punkte === punkte); await ruhe(true); continue; }
    if (n > 3 && x.schritt === 'rollt' && x.nr === 1 && !weg) { weg = true; const w = await h.evaluate(() => { kofZensieren(2); kofKofferWeg(3); const o = kofState.koffer[3].weg; kofKofferWeg(1); return [o, kofState.nr, kofState.koffer[2].zensiert, JSON.parse(document.getElementById('kof-buehne').dataset.spiel).koffer.erklaerung]; }); check(j + 'Ueberspringen und Schwaerzen', w[0] && w[1] === 2 && w[2] && /geschwärzt/.test(w[3]), w); continue; }
    if (n === 8 && x.phase === 'stand' && !pause) { pause = true; await h.evaluate(k => kofPause(k), keys[7]); }
    if (x.phase === 'finale' && x.schritt === 'erklaerung' && n > 3) { tot = true; await p.evaluate(k => H.stumm.add(k), keys[0]); }
    if (x.schritt === 'auf' && x.runde > 0 && !gegen && n === 6) { gegen = await h.evaluate(() => { const k = kofJetzt(); if (!k.gefragt) return false; const alt = window.kofLoesung, vor = verrat.length; window.kofLoesung = q => ({ ...alt(q), unter: q.unter }); kofRender(); window.kofLoesung = alt; return new Promise(ok => setTimeout(() => { const m = verrat.splice(vor); kofRender(); ok(m.length ? m[0] : 'nichts gemerkt'); }, 60)); }); if (gegen) check(j + 'Gegenprobe: der Waechter schlaegt an, wenn der Unterschieber durchsickert', /Unterschieber/.test(gegen), gegen); }
    const g = await gold(); if (g.startsWith('Goldknoepfe')) { sack = g + ' ' + x.phase; break; } await warte(15);
  }
  const e = await h.evaluate(() => ({ phase: kofState.phase, aktiv: kofState.active, dabei: kofState.dabei.length, archiv: kofState.archiv.length, unter: kofState.archiv.filter(k => k.unter).length, eigen: kofState.archiv.filter(k => k.eigen).length, hl: kofState.highlights.map(x => x.art), bericht: kofState.bericht, t: tournament.games[0], summe: kofState.players.reduce((a, q) => a + q.score, 0), fin: kofState.fin, voll: kofState.archiv.every(k => k.dinge.length === 5 && new Set(k.dinge.map(d => d.id)).size === 5 && k.erg.verboten.length <= 1), arten: kofState.arten }));
  const soll2 = e.arten.length * n - (n > 3 ? 2 : 0) - (pause && e.arten.length > 1 ? 1 : 0);
  check(j + 'bis zum Endstand ohne Sackgasse', e.phase === 'done' && !e.aktiv && !sack, sack || [e.archiv, 'Koffer']); check(j + 'alle Koffer gespielt, je fuenf Dinge, hoechstens eins verboten', e.archiv === soll2 && e.voll && e.unter > 0 && e.eigen > 0, [e.archiv, soll2, e.unter, e.eigen]);
  check(j + 'jeder Schritt kam vor', ['packen', 'unterschieben', 'koffer/roentgen', 'koffer/auf', 'koffer/werauf', 'stand', 'finale/packen', 'finale/debatte', 'finale/schredder', 'finale/griff', 'finale/griffauf', 'finale/letzte', 'ehrung'].every(k => zahl[k]), zahl); check(j + 'F5 in allen sechs Eingabephasen', offen.size === (n === 8 ? 1 : 0), [...offen]);
  check(j + 'Finale: jeder hat gegriffen' + (tot ? ', das tote Handy den eigenen' : ''), Object.keys(e.fin.griffe).length === e.dabei && (!tot || e.fin.koffer[e.fin.griffe[keys[0]]].wem === keys[0]) && Object.values(e.fin.beute).every(z => z >= 0 && z <= 900), e.fin.beute); check(j + 'Beweisfotos: hoechstens sechs, keins doppelt', e.hl.length > 0 && e.hl.length <= 6 && new Set(e.hl).size === e.hl.length, e.hl);
  check(j + 'Turnier hat das Ergebnis', e.t.done === true && e.t.scores.reduce((a, b) => a + b, 0) === e.summe && /eingetragen/.test(e.bericht), [e.t.scores, e.summe]);
  const [rest, g2] = await h.evaluate(() => [window.verrat, window.gesehen]); verrat.push(...rest); Object.keys(g2).forEach(k => { gesehen[k] = (gesehen[k] || 0) + g2[k]; }); check(j + 'nichts verraten: Leinwand', !verrat.length && gesehen.geheim > 0 && gesehen['koffer/roentgen'] > 0 && gesehen['finale/griff'] > 0, verrat.length ? verrat.slice(0, 4) : gesehen);
  const log = await p.evaluate(() => [H.log, H.rollen, H.kopf, __fbGet('buzzer/kof/auftrag')]), leck = log[1].filter(([k, r, a, roh]) => a === 'roentgen' && !/"ergebnis"/.test(roh) && (/verboten|"wert"|fremd|"unter"/.test(r === 'unter' ? roh.replace('"rolle":"unter"', '') : roh))); check(j + `nichts verraten: ${log[0].length} Koepfe, ${log[1].length} Auftraege`, log[0].every(l => !/dinge|"unter":|loesung|verboten"|wem|rolle/.test(l)) && !leck.length && log[1].filter(q => q[1] === 'unter').length > 0, leck.slice(0, 2)); check(j + 'am Ende ist der Kanal zu', log[2].active === false && !log[3]);
  if (echt) { const l = await Promise.all(ps.map(q => q.evaluate(() => Object.keys(window.__sicht || {})))); check(j + 'echte Handyseiten waren in jedem Zustand', ['packen', 'zettel', 'zu', 'unter', 'roentgen', 'besitzer', 'debatte', 'griff', 'schau'].every(z => l.flat().includes(z)), [...new Set(l.flat())]); }
  await c.close();
}

/* ── Hauptfenster ── */
const BUEHNE = () => {
  const b = document.getElementById('kof-buehne'), g = b.getBoundingClientRect(), bef = [], r = e => e.getBoundingClientRect(), da = e => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden';
  if (Math.abs(g.width / g.height - 16 / 9) > .01 || g.bottom > innerHeight + 1 || g.right > innerWidth + 1 || g.top < 0 || g.width < innerWidth * .8) bef.push('Buehne ' + [g.width, g.height].map(Math.round));
  b.querySelectorAll('b,span,q,p,strong,em,h3,small,.kof-titel,.kof-zeile i,#kof-uhr,#kof-getippt,.kof-zaehler').forEach(e => { if (!da(e) || !e.textContent.trim()) return; const q = r(e); if (q.width && (q.left < g.left - 1 || q.right > g.right + 1 || q.top < g.top - 1 || q.bottom > g.bottom + 1)) bef.push('ragt heraus: ' + e.textContent.slice(0, 30)); if (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline' && getComputedStyle(e).overflow !== 'visible') bef.push('abgeschnitten: ' + e.textContent.slice(0, 40)); if (parseFloat(getComputedStyle(e).fontSize) < 12 && !e.closest('.kof-koffer')) bef.push('Schrift unter 12: ' + e.textContent.slice(0, 20)); });
  const eng = (sel, was) => { const l = [...b.querySelectorAll(sel)].filter(da).map(e => [e, r(e)]); l.forEach(([e, p], i) => l.slice(i + 1).forEach(([f, q]) => { if (Math.min(p.right, q.right) - Math.max(p.left, q.left) > 2 && Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top) > 2) bef.push(was + ': ' + e.textContent + ' / ' + f.textContent); })); };
  eng('.kof-koffer > em', 'Namen uebereinander'); eng('.kof-unter b', 'Schilder uebereinander'); eng('.kof-finger b', 'Abdrucknamen uebereinander'); eng('.kof-schild', 'Verbote uebereinander'); eng('.kof-zettel > *', 'Zettel');
  const uhr = document.getElementById('kof-uhr'); if (da(uhr) && uhr.textContent) b.querySelectorAll('.kof-schild, .kof-ruf, #kof-getippt, .kof-titel').forEach(e => { const p = r(uhr), q = r(e); if (Math.min(p.right, q.right) - Math.max(p.left, q.left) > 1 && Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top) > 1) bef.push('Uhr liegt auf: ' + e.textContent.slice(0, 20)); });
  if ([...b.querySelectorAll('img')].some(i => !i.getAttribute('src') || !i.naturalWidth)) bef.push('Bild fehlt');
  return [...new Set(bef)];
};
async function layout(s, f) {
  const c = await s.ctx({}), alle = Object.keys(B.AUFBAU).filter(z => /^kof/.test(z) && z !== 'kof-drei'), bilder = []; let schlecht = 0, n = 0;
  const h = await B.host(c, s.base, '', f, 'layout'); await h.mouse.click(5, 5); await h.addStyleTag({ content: '#gm-embed-overlay{display:none!important}' }); await h.evaluate(() => KofRoentgen.laden(Object.keys(kofDinge())).then(() => KofRoentgen.laden(Object.keys(kofDinge()), { klein: true })));
  for (const [w, leute, l] of [[1280, 10, alle], [1920, 8, alle], [1280, 3, alle], ...[4, 5, 6, 7, 9].map(k => [1280, k, ['kof', 'kof-debatte', 'kof-griffauf', 'kof-ehrung', 'kof-stand']])]) {
    await h.setViewportSize({ width: w, height: w * 9 / 16 });
    for (const z of l) {
      await h.evaluate(k => { kofTimerWeg(); kofStopUhr(); kofBilder.clear(); window.kofLeute = k; }, leute); await h.evaluate('(' + B.AUFBAU[z].toString() + ')()'); await bis(() => h.evaluate(() => ![...document.querySelectorAll('#kof-buehne img')].some(i => !i.getAttribute('src') || !i.complete)), 6000);
      await h.evaluate(() => document.getElementById('kof-buehne').getAnimations({ subtree: true }).forEach(a => a.finish())); await warte(40); n++;
      const m = await h.evaluate(BUEHNE); if (m.length) { schlecht++; console.log(`     ${w} ${leute} Leute ${z}: ` + m.slice(0, 3).join(' | ')); }
      if (leute !== 8) { if (leute === 10 || l !== alle || /^(kof|kof-debatte|kof-letzte)$/.test(z)) bilder.push([z + ' ' + leute, (await h.screenshot({ type: 'jpeg', quality: 80 })).toString('base64')]); }
    }
  }
  for (const [name, teil] of [['kof-layout', bilder.filter(x => / 10$/.test(x[0]))], ['kof-leute', bilder.filter(x => !/ 10$/.test(x[0]))]]) { const b = await c.newPage(); await b.setViewportSize({ width: 1960, height: 300 }); await b.setContent('<body style="margin:0;background:#777;font:14px sans-serif">' + teil.map(([z, d]) => `<div style="display:inline-block;margin:3px"><img src="data:image/jpeg;base64,${d}" style="width:480px;display:block">${z}</div>`).join('')); await warte(250); await b.screenshot({ path: path.join(OUT, name + '.png'), fullPage: true }); await b.close(); }
  check(`Hauptfenster: ${n} Bilder, 3 bis 10 Leute, 1280x720 und 1920x1080`, !schlecht, schlecht || undefined); await c.close();
}

/* ── Drumherum: Start, Editor, Durchsagen, Beamer, Beenden ── */
async function drumherum(s, f) {
  const c = await s.ctx({}), h = await B.host(c, s.base, '', f, 'Host'); await h.mouse.click(5, 5);
  const a = await h.evaluate(async () => {
    const r = {}, meld = []; window.alert = t => meld.push(t); window.runIntroThen = () => {}; let auf = 0; const op = window.openBoardPopout; window.openBoardPopout = () => { auf++; };
    const leute = n => { allPlayers = Array.from({ length: n }, (_, i) => ({ key: 'p' + i, name: 'N' + i, avatar: '🦊', color: '#E8453C', team: i % 2 })); Object.assign(roster('kof'), { selected: new Set(allPlayers.map(p => p.key)), guests: [], seeded: true }); };
    leute(2); startKof(); leute(11); startKof(); leute(4); kofData.vorschriften.forEach(v => { v.an = false; }); startKof(); const D = window.KOFFER_DINGE; window.KOFFER_DINGE = null; startKof(); window.KOFFER_DINGE = D;
    r.meldungen = meld.length === 4 && !auf && !kofState.active; kofData.vorschriften.forEach(v => { v.an = true; });
    // Editor: eigene Vorschrift aus drei Dingen, Datei hin und zurueck, kaputte Datei aendert nichts
    renderKofEditor(); r.knoepfe = document.querySelectorAll('#kof-editor .kof-regel > button').length === 10 && document.querySelectorAll('#kof-editor .kof-dingwahl').length === 0; document.querySelector('#kof-editor .kof-regel > button').click(); r.dingwahl = document.querySelectorAll('#kof-editor .kof-dingwahl button.an').length === 6; kofRegelAuf('lebt'); kofRegelNeu(); const i = kofData.vorschriften.length - 1; kofSetRegel(i, 'text', 'Alles vom Flohmarkt'); r.leer = !kofSpielbar(kofData.vorschriften[i]); ['wecker', 'toaster', 'gebiss'].forEach(id => kofRegelDing(i, id)); r.eigene = kofSpielbar(kofData.vorschriften[i]) && kofVerboten(kofData.vorschriften[i], 'gebiss') && !kofVerboten(kofData.vorschriften[i], 'dackel');
    kofRegelDing(0, 'gebiss'); r.erweitert = kofVerboten(kofData.vorschriften[0], 'gebiss') && kofVerboten(kofData.vorschriften[0], 'dackel');
    const lies = FileReader.prototype.readAsText; let gelesen = Promise.resolve(); FileReader.prototype.readAsText = function (...x) { gelesen = new Promise(ok => this.addEventListener('loadend', () => setTimeout(ok, 0))); lies.apply(this, x); };
    const lade = async t => { const d = new DataTransfer(), e = document.createElement('input'); e.type = 'file'; d.items.add(new File([t], 'x.json')); e.files = d.files; importKof({ target: e }); await gelesen; }; const vor = JSON.stringify(kofData);
    await lade('kaputt'); await lade('{"x":1}'); r.kaputt = JSON.stringify(kofData) === vor; await lade(vor); r.rund = JSON.stringify(kofData.vorschriften.map(v => [v.id, v.text, v.dinge || null])) === JSON.stringify(JSON.parse(vor).vorschriften.map(v => [v.id, v.text, v.dinge || null]));
    await lade(JSON.stringify({ vorschriften: [{ id: '<b>', text: 'x' }, { id: 'eigenx', text: '<img src=x onerror=alert(1)>', dinge: ['foehn', 7] }, null], erklaerungen: ['a'.repeat(99), 5] })); r.sauber = kofData.vorschriften.length === 11 && kofData.erklaerungen.length === 1 && kofData.erklaerungen[0].length === 60 && !document.querySelector('#kof-editor img[src="x"]'); r.gespeichert = JSON.stringify(storeGetJson('kofData')) === JSON.stringify(kofData);
    kofData = { vorschriften: KOF_VORSCHRIFTEN.map(v => ({ ...v })), erklaerungen: [] }; window.openBoardPopout = op; return r;
  });
  check('Start ohne genug Leute, Regeln oder Dinge: Meldung, kein leeres Fenster', a.meldungen); check('Editor: eigene Vorschrift, erweiterte Vorschrift, Datei hin und zurueck, kaputte und boesartige Datei', Object.entries(a).every(([k, v]) => v === true), a);
  // Durchsagen: ohne Aufnahme null; mit einer erzeugten laeuft sie, verlaengert den Schritt und faellt weg, wenn der Satz nicht stimmt
  const b = await h.evaluate(async () => {
    const r = {}, ton = sek => { const c = new OfflineAudioContext(1, 1, 44100), q = c.createBuffer(1, 44100 * sek, 44100), d = q.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.sin(i / 20) * (i % 9000 < 5000 ? .4 : .02); return q; }; SFX.enabled || SFX.toggle(); const an = []; const alt = window.kofStimmeAn; window.kofStimmeAn = k => { an.push(k); alt(k); };
    const op = window.openBoardPopout; window.openBoardPopout = () => {}; startKof(); kofLos(); const w = () => kofWeiter(kofState.start); w(); r.ohne = kofState.ansage === null && kofState.zeitEnde - kofState.start === 8000; kofUndo(); r.stehtNachUndo = !!kofState.steht && kofState.phase === 'intro';
    kofStimmen.runde1 = ton(12); kofStimmen.film = ton(2); kofStimmen.letzte = ton(3); w(); r.mit = kofState.ansage && kofState.ansage.key === 'runde1' && Math.abs(kofState.ansage.dauer - 12.3) < .01 && kofState.zeitEnde - kofState.start === 13300 && an.includes('runde1'); r.huelle = (() => { const x = kofStimmhuelle('runde1'); return x.rate === 50 && Math.abs(x.werte.length - 600) < 3 && Math.max(...x.werte) <= 1; })();
    const d = JSON.parse(document.getElementById('kof-buehne').dataset.spiel); r.daten = d.ansage.key === 'runde1'; kofState.zeiten.packen = 45; r.falscheZahl = kofAnsageKey() === ''; kofState.zeiten.packen = 60;
    // Verdecktes Fenster: das Intervall schlaeft, der Worker stoesst die Uhr trotzdem an
    w(); kofUndo(); kofAnhalten(); clearInterval(kofState.timerInt); const vorher = kofState.start; kofState.zeitEnde = Date.now() + 300; await new Promise(ok => setTimeout(ok, 1200)); r.wecker = kofState.start !== vorher;
    gmQuitShow(); r.beendet = !kofState.active && !kofState.timerInt && kofStimmeLaeuft === null && screenActive('menu-screen') && !resumeCurrentShow(); const schreibt = window.__fbWrites.filter(x => /kof/.test(x[1])).slice(-3).map(x => x[1]).join(); r.zu = /kopf/.test(schreibt);
    startKof(); kofFilmStart(); r.film = kofState.phase === 'film' && kofState.filmStart === kofState.start && Math.abs(kofState.zeitEnde - kofState.start - (kofStimmen.film.duration + 3) * 1000) < 2 && an.includes('film'); const stand = resumeCopy(kofState, ['timerInt']); kofFortsetzen(stand); r.filmNachF5 = kofState.phase === 'intro' && !kofState.zeitEnde; gmQuitShow(); window.kofStimmeAn = alt; window.openBoardPopout = op; return r;
  });
  check('Durchsagen, Film und Beenden', Object.values(b).every(v => v === true), b);
  // Der Rueckfall im echten Beamerfenster: alle Bilder und Schriften kommen an
  const w = await B.beamer(c, h, f, 'Beamer'); await h.evaluate('(' + B.AUFBAU['kof-auf'].toString() + ')()'); await h.bringToFront(); const da = await bis(() => w.evaluate(() => { const l = [...document.querySelectorAll('#kof-buehne img')]; return l.length > 3 && l.every(i => i.complete && i.naturalWidth) && document.fonts.check("700 20px 'Archivo'") && l.length; }), 9000);
  check('Beamer spiegelt die Halle mit allen Bildern', !!da, da || await w.evaluate(() => [...document.querySelectorAll('#kof-buehne img')].filter(i => !i.naturalWidth).map(i => i.src.slice(0, 90)))); await w.screenshot({ path: path.join(OUT, 'kof-beamer.png') });
  check('Beamer zeigt weder Einrichtung noch Editor', await h.evaluate(() => BOARD_PUBLIC_SCREENS.includes('kof-screen') && !BOARD_PUBLIC_SCREENS.includes('kof-setup-screen') && !BOARD_PUBLIC_SCREENS.includes('kof-edit-screen'))); check('Jeder Knopf im GM-Panel darf vom Gamepad kommen', await h.evaluate(() => { const l = [...new Set([...updateGamemasterKof.toString().concat(kofGmHaupt, kofGmKoffer, kofGmFehlt, kofGmControlsHtml).matchAll(/(?:opener\.|gold\([`']|grau\([`']|\$\{pfx\})(kof\w+)/g)].map(x => x[1]))]; return l.length >= 9 && l.every(x => GM_REMOTE_ALLOWED_FNS.has(x)); }));
  await c.close();
}

/* ── Dasselbe Handy in Safaris Maschine (WebKit), hochkant und als kleines iPhone ── */
async function safari(s, f) {
  const { webkit } = require('playwright-core'); let br; try { br = await webkit.launch(); } catch { console.log('     WebKit fehlt (npx playwright@1.64.1 install webkit), Safari nicht geprueft'); return; }
  for (const [name, w, h] of [['iphone', 390, 664], ['se', 320, 454]]) {
    const c = await br.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }), p = await c.newPage(); p.on('pageerror', e => f.push('Safari: ' + e.message));
    await c.route('**/firebase-database-compat.js', r => r.fulfill({ contentType: 'application/javascript', body: DB })); await c.route('**/firebase-app-compat.js', r => r.fulfill({ contentType: 'application/javascript', body: 'window.firebase={apps:[],initializeApp(){return {}}};' })); await c.route(/firebasedatabase\.app|firebaseio\.com|gstatic\.com\/(?!firebasejs)/, r => r.abort());
    await p.goto(s.base + '/buzzer/', { waitUntil: 'load' });
    // Ohne zweite Seite: das Handy schreibt sich Kopf und Auftrag selbst in seine Ersatz-Datenbank.
    const los = z => p.evaluate(([q, r]) => { acc = { key: 'anna', name: 'Anna', avatar: '🦊', color: '#22C55E' }; const d = firebase.database(); d.ref('buzzer/kof/auftrag/anna').set({ ...q.a, round: r, ich: { koffer: 7, punkte: 1, platz: 1, leute: 3 } }); d.ref('buzzer/kof/kopf').set({ active: true, round: r, zeit: { start: Date.now(), dauer: 60 }, art: q.art || 1, wer: ['anna'], vorschrift: q.v || null, zu: false }); }, [Z[z], Date.now()]);
    await warte(700); await los('packen'); await bis(() => p.evaluate(() => kofSicht === 'packen')); await bis(() => p.evaluate(FERTIG), 20000);
    const m = async z => { await warte(250); const l = await p.evaluate(MESSEN); await p.screenshot({ path: path.join(OUT, `kof-safari-${name}-${z}.png`) }); return l; }, ort = sel => p.evaluate(sel => { const r = document.querySelector(sel).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, sel);
    for (const id of ['foehn', 'wecker']) await p.touchscreen.tap(...await ort(`[data-ding="${id}"]`));
    await p.evaluate(() => { const b = document.querySelector('[data-ding="handtuch"]'), r = b.getBoundingClientRect(), k = document.getElementById('kof-canvas').getBoundingClientRect(), s = document.getElementById('screen-kof'), e = (t, x, y, z) => z.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: 9, pointerType: 'touch', isPrimary: true, clientX: x, clientY: y })); e('pointerdown', r.left + 20, r.top + 20, b); for (let i = 1; i < 7; i++) e('pointermove', r.left + 20 + (k.left + k.width / 2 - r.left - 20) * i / 6, r.top + 20 + (k.top + k.height / 2 - r.top - 20) * i / 6, s); e('pointerup', k.left + k.width / 2, k.top + k.height / 2, s); });
    const d = await p.evaluate(() => kofS.dinge.map(x => x.id)), l = await m('packen'); check(`Safari ${name}: tippen und ziehen`, d.join() === 'foehn,wecker,handtuch', d);
    await los('roentgen'); const bunt = await bis(() => p.evaluate(() => { const c = document.getElementById('kof-canvas'); if (!c || !c.width) return false; const d = c.getContext('2d').getImageData(0, c.height >> 1, c.width, 1).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i] - d[i + 2] > 40) n++; return n > 20 && n; }), 6000), r = await m('roentgen'); await los('griff'); const g = await m('griff');
    check(`Safari ${name}: Roentgenbild in Farbe, nichts ragt heraus`, bunt && !l.length && !r.length && !g.length, [bunt, ...l, ...r, ...g].slice(0, 4)); await c.close();
  }
  await br.close();
}
(async () => {
  fs.mkdirSync(OUT, { recursive: true }); const s = await B.start(), f = [], t0 = Date.now();
  if (soll('regeln')) await regeln(s, f);
  for (const n of [3, 6, 8]) if (soll('spiel' + n)) await spiel(s, n, f);
  if (soll('drumherum')) await drumherum(s, f);
  if (soll('ziehen')) { await ziehen(s, f); await safari(s, f); }
  if (soll('handy')) await handy(s, f);
  if (soll('layout')) await layout(s, f);
  check('keine Fehler in der Konsole', !f.length, f.slice(0, 5)); await s.ende();
  console.log(`\n${ok} in Ordnung, ${fehl} Fehler, ${Math.round((Date.now() - t0) / 1000)} s`); process.exit(fehl ? 1 : 0);
})();
