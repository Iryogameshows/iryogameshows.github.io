/* Echte Orte als Design (Bahnhof ...): der Beamer rechnet den Raum selbst, das Spiel haengt als
   Ding darin - Antworten auf einer Klapptafel, Teams als Schilder, Fragen auf einem Leuchtschild.

   Hier wird nur gelesen, was der Spiegel bringt (Ort, Text, Zustand der Felder, Tabelle FELDER) und
   an den Raum weitergegeben (vendor/orte.js, gebaut aus tools/orte/). Text, der nicht auf Klappen
   steht, bleibt normaler Text aus der Show und liegt pixelgenau auf seinem Schild.

   Ohne WebGL2, mit „Bewegung reduzieren" oder auf zu langsamen Rechnern bleibt das Design aus
   styles.css stehen: die Klasse ort-an am <html> schaltet um. */
(function () {
  'use strict';
  var html = document.documentElement, ORTE = { T: 1 }, hier = document.currentScript.src, tot = false, laedt = false, ort = null, key = '', wrap = null, canvas = null, schmutzig = true, sig = '', geo = '', ruhig = 0, faktor = 1, lang = 25, letzt = 0, ab = 0, erst = true, nr = 0, ids = new WeakMap();
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  function farbe(el) { return el.classList.contains('red') ? 'rot' : el.classList.contains('blue') ? 'blau' : el.classList.contains('green') ? 'gruen' : 'creme'; }
  function txt(el, q) { var e = q ? el.querySelector(q) : el; return e ? (e.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
  function ohne(el, q) { var a = txt(el), b = txt(el, q); return b && a.indexOf(b) === 0 ? a.slice(b.length).trim() : a; }
  function lampe(el) { var c = el.classList; return c.contains('correct') || c.contains('right') ? 'gut' : c.contains('wrong') ? 'falsch' : c.contains('selected') || c.contains('sel') ? 'an' : null; }
  /* Reihenfolge = von hinten nach vorn. Rueckgabe null: kein Ding daraus machen. */
  var FELDER = [
    ['.board, .jeopardy-board, .wwm-ladder, #tournament-board-content', function () { return { art: 'tafel' }; }],
    ['.team-panel, .jeopardy-team, .wwds-team, .tp-team', function (el) { return { art: 'schild', farbe: farbe(el), haengt: 1, an: /\b(active|on|turn)\b/.test(el.className) }; }],
    ['.ddf-player, .pih-score', function (el) { return { art: 'schild', farbe: 'creme', an: /\b(picked|turn)\b/.test(el.className) }; }],
    ['.q-text, .wwm-q, .wwds-q, .ddf-question, .pih-item, .tp-question, .jeopardy-clue-text, .jeopardy-answer-text', function (el) { return txt(el) && !el.classList.contains('hidden-q') ? { art: 'leucht', eng: 1 } : null; }],
    ['.tile', function (el) { var o = el.classList.contains('open'); return { art: 'klapp', vorn: txt(el, '.tile-num'), text: o ? txt(el, '.tile-answer') : '', hinten: o ? txt(el, '.tile-pts') : '', stellen: 2 }; }],
    ['.jeopardy-cell', function (el) { return { art: 'klapp', text: el.classList.contains('used') ? '' : txt(el), mitte: 1, farbe: '#ffc53d' }; }],
    ['.jeopardy-cat', function (el) { return { art: 'klapp', text: txt(el), mitte: 1 }; }],
    ['.wwds-cat', function (el) { return { art: 'klapp', vorn: txt(el, '.wc-num'), text: el.classList.contains('done') ? '' : txt(el, '.wc-name') }; }],
    ['.wwm-opt', function (el) { return { art: 'klapp', vorn: txt(el, '.wwm-letter'), text: ohne(el, '.wwm-letter'), lampe: lampe(el) }; }],
    ['.wwds-opt', function (el) { return { art: 'klapp', vorn: txt(el, '.wo-let'), text: ohne(el, '.wo-let'), lampe: lampe(el) }; }],
  ];
  function sichtbar(el) { for (var e = el, i = 0; e && i < 8; i++, e = e.parentElement) { var s = getComputedStyle(e); if (s.visibility === 'hidden' || Number(s.opacity) < .5) return false; } return true; }
  function lesen() {
    var L = [], m = 7.2 / innerHeight, wz = document.querySelectorAll('.screen.active, #jeopardy-clue-ov'), ov = document.getElementById('jeopardy-clue-ov');
    FELDER.forEach(function (f) { wz.forEach(function (w) { if (ov && w !== ov) return; w.querySelectorAll(f[0]).forEach(function (el) {
      var r = el.getBoundingClientRect(); if (r.width < 20 || r.height < 12 || r.top > innerHeight || r.bottom < 0 || !sichtbar(el)) return; var d = f[1](el); if (!d) return;
      if (d.eng) { var g = document.createRange(); g.selectNodeContents(el); var q = g.getBoundingClientRect(), px = innerHeight * .035, py = innerHeight * .016; if (q.width < 10) return; r = { left: Math.max(6, Math.min(r.left, q.left - px)), right: Math.min(innerWidth - 6, Math.max(r.right, q.right + px)), top: Math.min(q.top - py, r.top), bottom: Math.max(q.bottom + py, r.bottom) }; if (r.right - r.left > q.width + 6 * px) { r.left = q.left - 2 * px; r.right = q.right + 2 * px; } r.width = r.right - r.left; r.height = r.bottom - r.top; }
      if (!ids.has(el)) ids.set(el, ++nr); d.id = String(ids.get(el)); d.x = (r.left + r.width / 2 - innerWidth / 2) * m; d.y = 7.2 - (r.top + r.height / 2) * m; d.w = r.width * m; d.h = r.height * m; L.push(d); }); }); });
    return L;
  }
  function pruefeFelder(n) {
    if (!schmutzig || n < ab) return; ab = n + 50; var L = lesen(), g = L.map(function (d) { return d.art + [d.x, d.y, d.w, d.h].map(function (v) { return Math.round(v * 60); }).join(); }).join('|'), s = JSON.stringify(L.map(function (d) { return [d.id, d.text, d.vorn, d.hinten, d.lampe, d.an, d.farbe]; }));
    if (g !== geo) { geo = g; ruhig = 0; return; }   /* es bewegt sich noch */
    if (++ruhig < 2 && !erst) return; schmutzig = false; if (g + s === sig) return; sig = g + s; ort.setze(L, erst); if (L.length) erst = false;
  }
  function mass() { var px = Math.min(window.devicePixelRatio || 1, 2) * faktor, w = Math.min(1920, Math.round(innerWidth * px)); return [w, Math.round(w * innerHeight / innerWidth)]; }
  function aufgeben(g) { console.warn('Ort aus:', g); tot = true; ende(); }
  function ende() { html.classList.remove('ort-an'); if (ort) { try { ort.weg(); } catch (e) {} } ort = null; key = ''; if (wrap) wrap.remove(); wrap = null; }
  function start(k) {
    try { wrap = document.createElement('div'); wrap.id = 'ort'; wrap.setAttribute('data-nur-beamer', ''); wrap.style.cssText = 'position:fixed;inset:0;z-index:-2;pointer-events:none'; canvas = document.createElement('canvas'); canvas.style.cssText = 'width:100%;height:100%;display:block'; wrap.appendChild(canvas); canvas.addEventListener('webglcontextlost', function () { if (ort) aufgeben('Grafikkontext verloren'); });
      var m = mass(); ort = new window.Orte.Ort(canvas, m[0], m[1], window.Orte[k], window.__ortProben || 32); key = k; sig = geo = ''; erst = schmutzig = true; document.body.insertBefore(wrap, document.body.firstChild); html.classList.add('ort-an'); window.__ort = ort; letzt = 0; requestAnimationFrame(bild); } catch (e) { aufgeben(e && e.message); }
  }
  function bild(n) {
    if (!ort) return; requestAnimationFrame(bild); if (document.getElementById('kg-overlay')) return; pruefeFelder(n);
    var still = ort.neu < 0 && ort.misch >= 1 && !ort.klappert; if (still && n - letzt < 30) return; var dt = n - letzt; letzt = n; if (dt < 1000 && !window.__weltFest) { lang = lang * .96 + dt * .04; ort.proJeBild = lang < 19 ? 2 : 1; if (n > 6000 && lang > 55) { if (faktor <= .5) return aufgeben('zu langsam'); faktor *= .75; lang = 30; var m = mass(); ort.groesse(m[0], m[1]); } }
    try { ort.bild(n / 1000); } catch (e) { aufgeben(e && e.message); }
  }
  function pruefen() {
    if (tot) return; var k = html.getAttribute('data-theme') || '', soll = ORTE[k] && document.querySelector('.screen.active') && !html.classList.contains('jury3d') ? k : ''; if (soll === key) return; if (key) ende(); if (!soll) return;
    if (window.Orte) return start(soll); if (laedt) return; laedt = true; var s = document.createElement('script'); s.src = new URL('../vendor/orte.js', hier).href; s.onerror = function () { aufgeben('Skript nicht geladen'); }; s.onload = function () { Promise.race([document.fonts.load("40px 'Bebas Neue'", 'AÖ1').catch(function () {}), new Promise(function (ok) { setTimeout(ok, 2500); })]).then(pruefen); }; document.head.appendChild(s);
  }
  function an() { new MutationObserver(function () { schmutzig = true; pruefen(); }).observe(html, { attributes: true, attributeFilter: ['data-theme', 'class'], subtree: true, childList: true, characterData: true }); setInterval(function () { schmutzig = true; }, 500); addEventListener('resize', function () { if (!ort) return; var m = mass(); ort.groesse(m[0], m[1]); sig = geo = ''; schmutzig = true; }); pruefen(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', an); else an();
})();
