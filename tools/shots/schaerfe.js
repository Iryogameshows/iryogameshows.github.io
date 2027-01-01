/* Stellt einen langsamen Rechner nach und prueft, wie fein die vier 3D-Buehnen dort noch rechnen: nie unter 1280 Punkten Breite und nie
   zurueck auf die gezeichnete Buehne.   GPU=1 node tools/shots/schaerfe.js [jury,idt,kam,kof] [Bremse 6] [Sekunden 24]
   Gebremst wird im Verhaeltnis: jedes Bild dauert so viel laenger, wie es hier wirklich gebraucht hat (Koffer: feste 60 ms, dort laesst sich
   die Grafikzeit nicht messen, ohne sie zu verfaelschen). REPO=<Ordner> prueft einen anderen Stand.
   Ergebnis: out/schaerfe-*.png. Code 1, wenn es zu grob wird. */
'use strict';
const B = require('./basis.js'), path = require('path'), warte = ms => new Promise(r => setTimeout(r, ms)), [welche = 'jury,idt,kam,kof', bremse = '6', sek = '24'] = process.argv.slice(2), START = { jury: 'startJury', idt: 'startIdt', kam: 'startKam', kof: 'startKof' };
(async () => {
  const s = await B.start(); let schlecht = 0;
  for (const k of welche.split(',')) {
    const c = await s.ctx({ viewport: { width: 1920, height: 1080 } }), f = [], h = await c.newPage(); h.on('pageerror', e => f.push('Host ' + e.message));
    await h.goto(s.base + '/', { waitUntil: 'domcontentloaded' }); await h.waitForFunction(() => typeof juryState === 'object' && document.readyState === 'complete');
    await h.evaluate(k => { document.getElementById('host-gate').style.display = 'none'; SFX.enabled = false; showScreen(k + '-setup-screen'); }, k);
    const nb = c.waitForEvent('page'); await h.evaluate(() => openBoardPopout()); const b = await nb; b.on('pageerror', e => f.push('Beamer ' + e.message)); b.on('console', m => { if (m.type() === 'warning' && / aus:|neu auf/.test(m.text())) f.push(m.text().slice(0, 120)); });
    await b.setViewportSize({ width: 1920, height: 1080 }); await b.waitForLoadState('load'); await warte(1200);
    await h.evaluate(([k, fn]) => { window.runIntroThen = f => f(); allPlayers = ['Anna', 'Bert', 'Carla', 'Dieter'].map((n, i) => ({ key: 'p' + i, name: n, avatar: '🦊', color: '#22C55E', team: i % 2 })); Object.assign(roster(k), { selected: new Set(allPlayers.map(p => p.key)), guests: [], seeded: true }); window[fn](); }, [k, START[k]]);
    for (let i = 0; i < 60 && !await b.evaluate(k => !!window[k + '3dAn'], k); i++) { await h.evaluate(() => { const o = document.querySelector('.intro-overlay, .tut-overlay'); if (o) o.click(); }).catch(() => {}); await warte(400); }
    await b.evaluate(([k, faktor]) => {
      const o = k === 'jury' ? window.jury3dSpiel : k === 'idt' ? window.idt3dBuehne : k === 'kam' ? window.kamBuehne : window.kofBuehne; if (!o) return; const G = k === 'kam' ? o.haus.B : o.b, gl = k === 'kof' ? null : G.r.getContext(), px = new Uint8Array(4), echt = o.bild; window.takte = [];
      o.bild = function (dt) { const t = performance.now(); echt.call(o, dt); if (gl) { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); } const d = performance.now() - t, bis = t + (gl ? d * faktor : 60); while (performance.now() < bis); window.takte.push(performance.now()); (window.echtzeit = window.echtzeit || []).push(d); };
      window.breite = () => gl ? gl.drawingBufferWidth : o.c.width;
    }, [k, +bremse]);
    const weg = []; for (let t = 0; t < +sek; t += 2) { await warte(2000); weg.push(await b.evaluate(k => window[k + '3dAn'] ? window.breite ? window.breite() : 0 : '2D', k)); }
    const bps = await b.evaluate(() => { const a = (window.takte || []).slice(-30); return a.length > 2 ? +((a.length - 1) * 1000 / (a[a.length - 1] - a[0])).toFixed(1) : 0; }), ende = weg[weg.length - 1], ok = typeof ende === 'number' && ende >= 1280 && !f.length; if (!ok) schlecht++;
    await b.screenshot({ path: path.join(__dirname, `out/schaerfe-${process.env.NAME || 'neu'}-${k}.png`) }); console.log(`${ok ? 'OK    ' : 'BEFUND'} ${k}: Breite ${weg.join(' ')}, am Ende ${bps} Bilder/s, ein Bild braucht hier ungebremst ${await b.evaluate(() => { const a = (window.echtzeit || [0]).slice(-15).sort((x, y) => x - y); return a[a.length >> 1].toFixed(1); })} ms ${f.slice(0, 3).join(' | ')}`); await c.close();
  }
  await s.ende(); process.exit(schlecht ? 1 : 0);
})().catch(e => { console.log(e.message.slice(0, 500)); process.exit(1); });
