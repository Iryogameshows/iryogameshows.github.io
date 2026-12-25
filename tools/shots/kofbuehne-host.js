/* Teil „host" von kofbuehne.js: echter Host, echtes Beamerfenster, Zustaende aus tools/gemeinsam/aufbau.js.
   Dazu F5 am Beamer, „Bewegung reduzieren" und kein WebGL (dann muss die gezeichnete Halle stehen bleiben). */
'use strict';
const path = require('path'), fs = require('fs'), { AUFBAU } = require('../gemeinsam/aufbau.js'), stub = fs.readFileSync(path.join(__dirname, '../gemeinsam/fbstub.js'), 'utf8');
module.exports = async ({ browser, base, horch, meld, gut, bogen, OUT, start }) => {
  console.log('Host und Beamer');
  const auf = async (br, z, opt = {}, leise = false) => {
    const ctx = await br.newContext({ viewport: { width: 1920, height: 1080 }, ...opt });
    await ctx.route('**/firebase-database-compat.js', r => r.fulfill({ contentType: 'application/javascript', body: stub })); await ctx.route('**/firebase-app-compat.js', r => r.fulfill({ contentType: 'application/javascript', body: 'window.firebase = window.firebase || { initializeApp() { return {}; }, apps: [] };' })); await ctx.route(/firebasedatabase\.app|firebaseio\.com/, r => r.abort());
    await ctx.addInitScript(() => { try { if (!localStorage.getItem('kof3dStufe')) localStorage.setItem('kof3dStufe', 'fest:1920'); } catch (e) { /* egal */ } });
    const host = horch(await ctx.newPage(), z + ' Host'), popup = ctx.waitForEvent('page', { predicate: p => p !== host, timeout: 30000 });
    await host.goto(base + '/', { waitUntil: 'domcontentloaded' }); await host.waitForFunction(() => typeof startKof === 'function' && document.readyState !== 'loading'); await host.evaluate(() => { const g = document.getElementById('host-gate'); if (g) g.style.display = 'none'; }); await host.evaluate(AUFBAU[z]);
    const b = leise ? await popup : horch(await popup, z + ' Beamer'); await b.setViewportSize({ width: 1920, height: 1080 }); return { ctx, host, b };
  };
  const L = [];
  for (const z of ['kof', 'kof-vorschrift', 'kof-packen', 'kof-roentgen', 'kof-auf', 'kof-wer', 'kof-werauf', 'kof-stand', 'kof-debatte', 'kof-schredder', 'kof-griff', 'kof-griffauf', 'kof-letzte', 'kof-ehrung', 'kof-schau', 'kof-ende']) {
    if (!AUFBAU[z]) { meld('Zustand fehlt in aufbau.js: ' + z); continue; }
    const { ctx, b } = await auf(browser, z);
    try { await b.waitForFunction(() => window.kof3dAn && window.kofBuehne, null, { timeout: 30000 }); } catch { meld(z + ': Buehne kam nicht, Stand ' + await b.evaluate(() => window.kof3dStatus)); await ctx.close(); continue; }
    await b.waitForTimeout(2600); const f = path.join(OUT, `kofbuehne-host-${z}.jpg`); await b.screenshot({ path: f, type: 'jpeg', quality: 88 }); L.push([z, f]);
    const e = await b.evaluate(() => { const s = JSON.parse(document.getElementById('kof-buehne').dataset.spiel), c = document.querySelector('#kof3d canvas').getBoundingClientRect(); return { phase: s.phase, schritt: s.schritt, loesung: s.koffer ? s.koffer.loesung : null, voll: Math.round(c.width) + 'x' + Math.round(c.height), sicht: [...document.querySelectorAll('#kof-buehne>*')].filter(x => x.id !== 'kof3d' && getComputedStyle(x).display !== 'none').length }; });
    gut(e.voll === '1920x1080', `${z}: Bild ist ${e.voll}`); gut(!e.sicht, `${z}: die gezeichnete Halle schaut durch`); if (/rollt|roentgen/.test(e.schritt)) gut(e.loesung === null, z + ': Loesung steht vor dem Aufmachen im Attribut');
    if (z === 'kof-auf') { /* F5 am Beamer */ await b.reload(); try { await b.waitForFunction(() => window.kof3dAn && window.kofBuehne && window.kofBuehne.s, null, { timeout: 30000 }); await b.waitForTimeout(700); const g = path.join(OUT, 'kofbuehne-host-f5.jpg'); await b.screenshot({ path: g, type: 'jpeg', quality: 88 }); L.push(['F5 am Beamer', g]); } catch { meld('Nach F5 am Beamer kommt die Buehne nicht wieder'); } }
    await ctx.close();
  }
  for (const [name, args, opt] of [['ohne WebGL', ['--disable-gpu', '--disable-3d-apis'], {}], ['Bewegung reduzieren', [], { reducedMotion: 'reduce' }]]) {
    /* Dass sie sich hier abmeldet, ist erwuenscht: nur Fehler im Hauptfenster zaehlen */ const br = await start(args), { ctx, b } = await auf(br, 'kof-auf', opt, true).catch(e => { meld(name + ': ' + e.message); return {}; }); if (!b) { await br.close(); continue; }
    await b.waitForFunction(() => window.kof3dStatus === 'aus', null, { timeout: 30000 }).catch(() => meld(name + ': gibt nicht auf')); await b.waitForTimeout(1500); const f = path.join(OUT, `kofbuehne-rueckfall-${args.length ? 'gl' : 'ruhe'}.jpg`); await b.screenshot({ path: f, type: 'jpeg', quality: 88 }); L.push([name, f]);
    gut(await b.evaluate(() => !document.documentElement.classList.contains('kof3d') && !!document.querySelector('#kof-buehne .kof-kulisse')), name + ': gezeichnete Halle steht nicht'); await ctx.close(); await br.close();
  }
  await bogen('host', L, 4);
};
