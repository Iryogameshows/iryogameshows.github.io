/* Teil „layout" von kam.js: jeder Schritt der gezeichneten Buehne in zwei Groessen. Nichts ragt heraus, die Schrift ist aus drei Metern
   lesbar, nichts Wichtiges liegt uebereinander. */
'use strict';
const path = require('path');
const ZUST = ['kam', 'kam-drei', 'kam-zehn', 'kam-ansage', 'kam-zug', 'kam-warteraum', 'kam-wusch', 'kam-wusch-zehn', 'kam-sprung', 'kam-meinung', 'kam-an', 'kam-an-drei', 'kam-an-zehn', 'kam-gut', 'kam-schlimm', 'kam-unfall', 'kam-stand', 'kam-stand-zehn', 'kam-finale', 'kam-ruf', 'kam-ehrung', 'kam-schau', 'kam-ende'];
const MESSEN = z => {
  const b = document.getElementById('kam-buehne'), q = e => e.getBoundingClientRect(), B = q(b), bef = [], da = e => e && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden';
  if (document.documentElement.scrollHeight > innerHeight || document.documentElement.scrollWidth > innerWidth) bef.push('Seite laeuft ueber');
  b.querySelectorAll('.kam-kachel,.kam-chef,.kam-gross,.kam-neben,.kam-liste > div,.kam-pin,.kam-briefmarke,.kam-tafel > *').forEach(e => { const r = q(e); if (r.left < B.left - 1 || r.right > B.right + 1 || r.top < B.top - 1 || r.bottom > B.bottom + 1) bef.push('ragt heraus: ' + e.className + ' ' + [r.left, r.right, r.top - B.top, r.bottom - B.bottom].map(Math.round)); });
  b.querySelectorAll('h2,q,p,.kam-spricht,.kam-rueck,.kam-marke').forEach(e => { if (da(e) && (e.scrollWidth > e.clientWidth + 2)) bef.push('Text abgeschnitten: ' + e.textContent.slice(0, 40)); });
  const s = b.querySelector('.kam-spricht'), c = b.querySelector('.kam-chef'), n = c && c.querySelector('.kam-band'); if (s && (q(s).bottom > q(c).bottom || q(s).top < q(c).top)) bef.push('Chef: Text hoeher als seine Kachel'); if (s && n && q(s).right > q(n).left && q(s).bottom > q(n).top) bef.push('Chef: Text ueber dem Namen');
  b.querySelectorAll('*').forEach(e => { if (da(e) && !e.closest('.kam-briefmarke') && !e.closest('.kam-ding') && !e.closest('.kam-zimmer') && [...e.childNodes].some(x => x.nodeType === 3 && x.data.trim()) && parseFloat(getComputedStyle(e).fontSize) < innerHeight * .0175) bef.push('zu klein fuer die Leinwand: ' + e.textContent.trim().slice(0, 24) + ' ' + parseFloat(getComputedStyle(e).fontSize).toFixed(1)); });
  b.querySelectorAll('.kam-kachel').forEach(k => { const l = [...k.querySelectorAll(':scope > .kam-band, :scope > .kam-wert, :scope > .kam-fertig, :scope > .kam-marke')]; l.forEach((x, i) => l.slice(i + 1).forEach(y => { const u = q(x), v = q(y); if (Math.min(u.right, v.right) - Math.max(u.left, v.left) > 3 && Math.min(u.bottom, v.bottom) - Math.max(u.top, v.top) > 3) bef.push('uebereinander: ' + x.textContent + ' / ' + (y.textContent || y.className)); })); });
  return bef;
};
module.exports = async (s, { check, warte, OUT, f }) => {
  console.log('\n── Gezeichnete Buehne ──'); const B = require('./basis.js');
  for (const [w, h] of [[1280, 720], [1920, 1080]]) {
    const c = await s.ctx({ viewport: { width: w, height: h } }); await c.addInitScript(() => { window.open = () => null; }); const p = await B.host(c, s.base, '', f, 'Layout'), schlecht = [];
    for (const z of ZUST) { await p.evaluate(() => { try { gmQuitShow(); } catch {} }); await p.evaluate(B.AUFBAU[z]); await p.evaluate(() => { document.getElementById('gm-embed-overlay').style.display = 'none'; document.getElementById('host-quit').style.visibility = 'hidden'; }); await warte(200); const l = await p.evaluate(MESSEN, z); if (l.length) schlecht.push(z + ': ' + l.slice(0, 3).join(' | ')); await p.screenshot({ path: path.join(OUT, z + '-' + w + '.png') }); }
    check(`${ZUST.length} Zustaende in ${w}x${h}`, !schlecht.length, schlecht); await c.close();
  }
  // Namen koennen alles enthalten
  const c = await s.ctx({}); await c.addInitScript(() => { window.open = () => null; }); const p = await B.host(c, s.base, '', f, 'Layout'); await p.evaluate(B.AUFBAU['kam-zug']); check('Namen werden maskiert', await p.evaluate(() => { kamState.players[0].label = '<img src=x onerror=window.boese=1>'; kamRender(); return !document.querySelector('#kam-buehne img[onerror]'); }) && !(await p.evaluate(() => window.boese))); await c.close();
};
