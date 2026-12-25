/* Teil „host" von kambuehne.js: echter Host, echtes Beamerfenster, Zustaende aus tools/gemeinsam/aufbau.js. Dazu F5 am Beamer,
   „Bewegung reduzieren" und kein WebGL (dann muss die gezeichnete Buehne stehen bleiben). */
'use strict';
const path = require('path'), fs = require('fs'), { AUFBAU } = require('../gemeinsam/aufbau.js'), stub = fs.readFileSync(path.join(__dirname, '../gemeinsam/fbstub.js'), 'utf8');
module.exports = async ({ browser, base, horch, meld, gut, bogen, OUT, start }) => {
  console.log('Host und Beamer'); const Z = Object.keys(AUFBAU).filter(z => /^kam/.test(z)); console.log('  Zustaende:', Z.join(' '));
  const auf = async (br, z, opt = {}, leise = false) => {
    const ctx = await br.newContext({ viewport: { width: 1920, height: 1080 }, ...opt });
    await ctx.route('**/firebase-database-compat.js', r => r.fulfill({ contentType: 'application/javascript', body: stub })); await ctx.route('**/firebase-app-compat.js', r => r.fulfill({ contentType: 'application/javascript', body: 'window.firebase = window.firebase || { initializeApp() { return {}; }, apps: [] };' })); await ctx.route(/firebasedatabase\.app|firebaseio\.com/, r => r.abort());
    await ctx.addInitScript(() => { try { if (!localStorage.getItem('kam3dStufe')) localStorage.setItem('kam3dStufe', 'fest:1920'); } catch (e) { /* egal */ } });
    const host = horch(await ctx.newPage(), z + ' Host'), popup = ctx.waitForEvent('page', { predicate: p => p !== host, timeout: 30000 });
    await host.goto(base + '/', { waitUntil: 'domcontentloaded' }); await host.waitForFunction(() => typeof startKam === 'function' && document.readyState !== 'loading'); await host.evaluate(() => { const g = document.getElementById('host-gate'); if (g) g.style.display = 'none'; }); await host.evaluate(AUFBAU[z]);
    const b = leise ? await popup : horch(await popup, z + ' Beamer'); await b.setViewportSize({ width: 1920, height: 1080 }); return { ctx, host, b };
  };
  const L = [], da = b => b.waitForFunction(() => window.kam3dAn && window.kamBuehne && window.kamBuehne.s, null, { timeout: 30000 });
  for (const z of Z) {
    const { ctx, b } = await auf(browser, z);
    try { await da(b); } catch { meld(z + ': Buehne kam nicht, Stand ' + await b.evaluate(() => window.kam3dStatus)); await ctx.close(); continue; }
    await b.waitForTimeout(2200); const f = path.join(OUT, `kambuehne-host-${z}.jpg`); await b.screenshot({ path: f, type: 'jpeg', quality: 88 }); L.push([z, f]);
    const e = await b.evaluate(() => { const c = document.querySelector('#kam3d canvas').getBoundingClientRect(); return { voll: Math.round(c.width) + 'x' + Math.round(c.height), sicht: [...document.querySelectorAll('#kam-buehne>*')].some(x => x.id !== 'kam3d' && getComputedStyle(x).display !== 'none') }; });
    gut(e.voll === '1920x1080', `${z}: Bild ist ${e.voll}`); gut(!e.sicht, `${z}: die gezeichnete Buehne schaut durch`);
    if (z === Z[2]) { await b.reload(); try { await da(b); await b.waitForTimeout(700); const g = path.join(OUT, 'kambuehne-host-f5.jpg'); await b.screenshot({ path: g, type: 'jpeg', quality: 88 }); L.push(['F5 am Beamer', g]); } catch { meld('Nach F5 am Beamer kommt die Buehne nicht wieder'); } }
    await ctx.close();
  }
  for (const [name, args, opt] of [['ohne WebGL', ['--disable-gpu', '--disable-3d-apis'], {}], ['Bewegung reduzieren', [], { reducedMotion: 'reduce' }]]) {
    const br = await start(args), { ctx, b } = await auf(br, Z.find(z => /wusch|zug/.test(z)) || Z[0], opt, true).catch(e => { meld(name + ': ' + e.message); return {}; }); if (!b) { await br.close(); continue; }
    await b.waitForFunction(() => window.kam3dStatus === 'aus', null, { timeout: 30000 }).catch(() => meld(name + ': gibt nicht auf')); await b.waitForTimeout(1200); const f = path.join(OUT, `kambuehne-rueckfall-${args.length ? 'gl' : 'ruhe'}.jpg`); await b.screenshot({ path: f, type: 'jpeg', quality: 88 }); L.push([name, f]);
    gut(await b.evaluate(() => !document.documentElement.classList.contains('kam3d') && !!document.querySelector('#kam-buehne .kam-raster, #kam-buehne .kam-chef')), name + ': gezeichnete Buehne steht nicht'); await ctx.close(); await br.close();
  }
  await bogen('host', L, 4);
};
