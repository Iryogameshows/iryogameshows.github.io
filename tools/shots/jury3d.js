/* Prueft die 3D-Buehne der Jury im ECHTEN Beamerfenster: Host oeffnet das Popup, der Spiegel
   liefert, mainscreen/jury.js spielt. Bilder zu festen Szenenzeiten statt Echtzeit - ohne
   Grafikkarte dauert ein Bild gern eine Sekunde.
     node jury3d.js                      alle Zustaende
     node jury3d.js --nur jury-stand,…   Auswahl       --stufe spar|mittel|hoch   --size 1280x720
   Ergebnis: out/jury3d-*.png und der Bogen out/bogen-jury3d.png. Code 1 bei JS-Fehlern. */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright-core'), { chromiumPfad } = require('./browser.js'), { AUFBAU } = require('../gemeinsam/aufbau.js');
const ROOT = path.resolve(__dirname, '../..'), OUT = path.join(__dirname, 'out'), arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const [W, H] = arg('size', '1280x720').split('x').map(Number), STUFE = arg('stufe', 'spar');
// Zustand: Szenenzeiten in Sekunden. Beim Urteil wird vorher derselbe Stand ohne Noten gestellt.
const ZEITEN = { jury: [2.3, 6.8], 'jury-thema': [2.6], 'jury-schreiben': [2.5], 'jury-text': [1.4, 3.2, 5, 9], 'jury-jubel': [2, 11.4], 'jury-sturz': [1.5, 3.6, 11.6], 'jury-stimmen': [2], 'jury-stand': [2], 'jury-entlarvung': [.7, 2.4], 'jury-schluss': [3.6, 7.6], 'jury-spitze': [2, 5.6], 'jury-finale': [2.6, 5, 9.9, 12.4, 21.9, 26.6], 'jury-finale-satz': [2], 'jury-ehrung': [2.2, 5.6, 8, 9.6, 12], 'jury-pfui': [3], 'jury-nase': [3.1], 'jury-herz': [3], 'jury-ende': [1.6] };
const NUR = arg('nur', Object.keys(ZEITEN).join(',')).split(','), TYP = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2' };
(async () => {
  fs.mkdirSync(OUT, { recursive: true }); const stub = fs.readFileSync(path.join(__dirname, '../gemeinsam/fbstub.js'), 'utf8');
  const srv = http.createServer((q, r) => { let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html'; const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYP[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  await new Promise(ok => srv.listen(0, '127.0.0.1', ok)); const base = 'http://127.0.0.1:' + srv.address().port, fehler = [], bilder = [], rest = [...NUR];
  const arbeiter = async () => {
    const browser = await chromium.launch({ executablePath: chromiumPfad(), args: process.env.GPU ? [] : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
    for (let z; (z = rest.shift());) {
      const ctx = await browser.newContext({ viewport: { width: W, height: H } }); await ctx.route('**/firebase-database-compat.js', r => r.fulfill({ contentType: 'application/javascript', body: stub })); await ctx.route('**/firebase-app-compat.js', r => r.fulfill({ contentType: 'application/javascript', body: 'window.firebase = window.firebase || { initializeApp() { return {}; }, apps: [] };' })); await ctx.route(/firebasedatabase\.app|firebaseio\.com/, r => r.abort());
      await ctx.addInitScript(s => { try { localStorage.setItem('jury3dStufe', 'fest:' + s); } catch (e) {} let a = 7; if (location.pathname.includes('mainscreen')) Math.random = () => (a = a * 16807 % 2147483647) / 2147483647; }, STUFE);
      const host = await ctx.newPage(), merke = wo => p => { p.on('pageerror', e => fehler.push(`${z} ${wo}: ${e.message}`)); p.on('console', m => { if (/Jury-/.test(m.text()) || (m.type() === 'error' && !/ERR_FAILED|404/.test(m.text()))) fehler.push(`${z} ${wo}: ${m.text().slice(0, 700)}`); }); }; merke('Host')(host);
      const popup = ctx.waitForEvent('page', { predicate: p => p !== host }); await host.goto(base + '/', { waitUntil: 'domcontentloaded' }); await host.waitForFunction(() => typeof startJury === 'function' && document.readyState !== 'loading'); await host.evaluate(() => { const g = document.getElementById('host-gate'); if (g) g.style.display = 'none'; });
      await host.evaluate(AUFBAU[z]); const b = await popup; merke('Beamer')(b); await b.setViewportSize({ width: W, height: H });
      try { await b.waitForFunction(() => window.jury3dSpiel && document.documentElement.classList.contains('jury3d'), null, { timeout: 60000 }); } catch { fehler.push(z + ': 3D-Buehne kam nicht'); await ctx.close(); continue; }
      await b.evaluate(() => { const s = window.jury3dSpiel; window.echt = s.bild.bind(s); s.bild = () => {}; const d = JSON.parse(document.getElementById('jury-buehne').dataset.spiel); s.alt = null; if (d.phase !== 'jury') s.setze({ ...d, noten: null, phase: d.phase === 'text' ? 'text' : 'thema' }); else s.b.auf.x = 0; for (let i = 0; i < 60; i++) s.b.schritt(1 / 120); s.setze(d); window.t0 = s.b.t; });
      for (const t of ZEITEN[z]) { await b.evaluate(t => { const s = window.jury3dSpiel; while (s.b.t < window.t0 + t - .06) { s.leben(); s.b.schritt(1 / 120); } for (let i = 0; i < 5; i++) window.echt(1 / 60); }, t); const f = path.join(OUT, `jury3d-${z}-${t}.png`); await b.screenshot({ path: f }); bilder.push([`${z} ${t}s`, f]); }
      await ctx.close();
    }
    await browser.close();
  };
  await Promise.all([0, 1, 2].map(arbeiter)); srv.close();
  const br = await chromium.launch({ executablePath: chromiumPfad() }), p = await br.newPage({ viewport: { width: 1920, height: 900 } }), rang = Object.keys(ZEITEN); bilder.sort((x, y) => rang.indexOf(x[0].split(' ')[0]) - rang.indexOf(y[0].split(' ')[0]) || x[0].localeCompare(y[0], 'de', { numeric: true }));
  await p.setContent('<style>body{margin:0;background:#666;display:grid;grid-template-columns:repeat(3,1fr);gap:4px;font:bold 16px sans-serif}figure{margin:0;position:relative}img{width:100%;display:block}figcaption{position:absolute;left:0;top:0;background:#000;color:#ff0;padding:1px 6px}</style>' + bilder.map(([n, f]) => `<figure><img src="data:image/png;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${n}</figcaption></figure>`).join('')); await p.screenshot({ path: path.join(OUT, 'bogen-jury3d.png'), fullPage: true }); await br.close();
  console.log(bilder.length + ' Bilder, ' + fehler.length + ' Fehler'); [...new Set(fehler)].forEach(f => console.log('  ' + f)); process.exit(fehler.length ? 1 : 0);
})();
