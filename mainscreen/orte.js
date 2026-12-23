/* Echte Orte als Design (Bahnhof ...): der Beamer rechnet den Raum selbst, das Spiel haengt als
   Ding darin - Antworten auf einer Klapptafel, Teams als Schilder, Fragen auf einem Leuchtschild.

   Hier wird nur gelesen, was der Spiegel bringt (Ort, Text, Zustand der Felder, Tabelle FELDER) und
   an den Raum weitergegeben (vendor/orte.js, gebaut aus tools/orte/). Text, der nicht auf Klappen
   steht, bleibt normaler Text aus der Show und liegt pixelgenau auf seinem Schild.

   Ohne WebGL2, mit „Bewegung reduzieren" oder auf zu langsamen Rechnern bleibt das Design aus
   styles.css stehen: die Klasse ort-an am <html> schaltet um. */
(function () {
  'use strict';
  var html = document.documentElement, ORTE = { T: 1 }, hier = document.currentScript.src, tot = false, laedt = false, ort = null, key = '', wrap = null, canvas = null, schmutzig = true, sig = '', geo = '', ruhig = 0, faktor = 1, lang = 25, seit = 0, letzt = 0, ab = 0, erst = true, nr = 0, ids = new WeakMap(), raum = '';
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
    ['.q-text, .finale-big-q, .wwm-q, .wwds-q, .ddf-question, .pih-item, .tp-question, .jeopardy-clue-text, .jeopardy-answer-text', function (el) { return txt(el) && !el.classList.contains('hidden-q') ? { art: 'leucht', eng: 1 } : null; }],
    ['.winner-text', function (el) { return txt(el) ? { art: 'klapp', eng: 1, text: txt(el).replace(/[^\p{L}\p{N}\p{P} ]/gu, ''), mitte: 1, farbe: '#ffc53d' } : null; }],
    ['.tile', function (el) { var o = el.classList.contains('open'); return { art: 'klapp', vorn: txt(el, '.tile-num'), text: o ? txt(el, '.tile-answer') : '', hinten: o ? txt(el, '.tile-pts') : '', stellen: 2 }; }],
    ['.jeopardy-cell', function (el) { return { art: 'klapp', text: el.classList.contains('used') ? '' : txt(el), mitte: 1, farbe: '#ffc53d' }; }],
    ['.jeopardy-cat', function (el) { return { art: 'klapp', text: txt(el), mitte: 1 }; }],
    ['.wwds-cat', function (el) { return { art: 'klapp', vorn: txt(el, '.wc-num'), text: el.classList.contains('done') ? '' : txt(el, '.wc-name') }; }],
    ['.wwm-opt', function (el) { return { art: 'klapp', vorn: txt(el, '.wwm-letter'), text: ohne(el, '.wwm-letter'), lampe: lampe(el) }; }],
    ['.wwds-opt', function (el) { return { art: 'klapp', vorn: txt(el, '.wo-let'), text: txt(el, '.wo-let + span'), lampe: lampe(el) }; }],
  ];
  /* Text, der sonst frei vor dem hellen Fenster staende: je Zeile ein Anzeigefeld um alle Treffer
     zusammen, aus demselben Metall wie die Abfahrtstafel. Der Name der Show bekommt keins. */
  var TAFELN = ['.round-bar', '#ddf-alive', '#pih-timer', '#ddf-answer, #ddf-note, #ddf-vote-grid', '#pih-teams', '#pih-price, #pih-note, #pih-bid-grid', '.jeopardy-clue-cat, .jeopardy-clue-pts', '.tp-catchip', '.tp-answer', '#final-scores', '.finale-header', '.finale-timer', '.finale-scores', '.finale-reveal-cards'];
  function umriss(el) {
    if (!txt(el)) return null; var g = document.createRange(); g.selectNodeContents(el); var q = g.getBoundingClientRect(); return q.width > 4 ? q : null;
  }
  function sichtbar(el) { for (var e = el, i = 0; e && i < 8; i++, e = e.parentElement) { var s = getComputedStyle(e); if (s.visibility === 'hidden' || Number(s.opacity) < .5) return false; } return true; }
  function lesen() {
    var L = [], m = 7.2 / innerHeight, wz = document.querySelectorAll('.screen.active, #jeopardy-clue-ov'), ov = document.getElementById('jeopardy-clue-ov');
    FELDER.forEach(function (f) { wz.forEach(function (w) { if (ov && w !== ov) return; w.querySelectorAll(f[0]).forEach(function (el) {
      var r = el.getBoundingClientRect(); if (r.width < 20 || r.height < 12 || r.top > innerHeight || r.bottom < 0 || !sichtbar(el)) return; var d = f[1](el); if (!d) return;
      if (d.eng) { var g = document.createRange(); g.selectNodeContents(el); var q = g.getBoundingClientRect(), px = innerHeight * .035, py = innerHeight * .016; if (q.width < 10) return; r = { left: Math.max(6, Math.min(r.left, q.left - px)), right: Math.min(innerWidth - 6, Math.max(r.right, q.right + px)), top: Math.min(q.top - py, r.top), bottom: Math.max(q.bottom + py, r.bottom) }; if (r.right - r.left > q.width + 6 * px) { r.left = q.left - 2 * px; r.right = q.right + 2 * px; } r.width = r.right - r.left; r.height = r.bottom - r.top; }
      if (!ids.has(el)) ids.set(el, ++nr); d.id = String(ids.get(el)); d.x = (r.left + r.width / 2 - innerWidth / 2) * m; d.y = 7.2 - (r.top + r.height / 2) * m; d.w = r.width * m; d.h = r.height * m; L.push(d); }); }); });
    /* Antwortreihen enden vor einem Kasten, der daneben haengt (Gewinnleiter) */
    L.forEach(function (k) { if (k.art !== 'klapp') return; L.forEach(function (t) { var l = t.x - t.w / 2 - .28; if (t.art !== 'tafel' || k.x > l || k.x + k.w / 2 <= l || Math.abs(k.y - t.y) > (k.h + t.h) / 2) return; var a = k.x - k.w / 2; k.w = l - a; k.x = a + k.w / 2; }); });
    if (L.length) TAFELN.forEach(function (sel, i) { var r = null; document.querySelectorAll(sel).forEach(function (el) { var p = el.closest('.screen'); if (p && !p.classList.contains('active') || !sichtbar(el)) return; var q = umriss(el); if (q) r = r ? { left: Math.min(r.left, q.left), right: Math.max(r.right, q.right), top: Math.min(r.top, q.top), bottom: Math.max(r.bottom, q.bottom) } : { left: q.left, right: q.right, top: q.top, bottom: q.bottom }; }); if (!r || r.top > innerHeight || r.bottom < 0) return;
      var hoch = r.bottom - r.top > innerHeight * .045, px = innerHeight * (hoch ? .03 : .022), py = innerHeight * (hoch ? .015 : .009), w = r.right - r.left + 2 * px, h = r.bottom - r.top + 2 * py; L.push({ id: 't' + i, art: 'feld', z: hoch ? -.06 : .14, x: ((r.left + r.right) / 2 - innerWidth / 2) * m, y: 7.2 - (r.top + r.bottom) / 2 * m, w: w * m, h: h * m }); });
    /* Leuchtschilder tragen Rand um ihren Text: nie in Klappen oder Schilder darunter oder darueber ragen */
    L.forEach(function (d) { if (d.art !== 'leucht') return; var halb = d.h / 2; L.forEach(function (k) { if (k.art !== 'klapp' && k.art !== 'schild' || Math.abs(k.x - d.x) > (k.w + d.w) / 2) return; halb = Math.min(halb, Math.max(.12, Math.abs(k.y - d.y) - k.h / 2 - .12)); }); d.h = 2 * halb; });
    return L;
  }
  /* Shows, in denen das Spiel als Ding im Raum steht statt auf den Feldern der Seite: nur der Inhalt zaehlt,
     wo er haengt, entscheidet der Ort (tools/orte/bahnsteig.mjs). Schluessel = Bildschirm. */
  var SZENEN = {
    'game-screen': function (w) {
      var q = w.querySelector('.q-text'), r = txt(w, '#round-info').match(/(\d+)\s*\/\s*(\d+)/);
      return { frage: q && !q.classList.contains('hidden-q') ? txt(q) : '', runde: r ? [r[1], 'Runde von ' + r[2]] : ['?', 'Runde'], topf: (txt(w, '#round-pts') || '0') + ' Punkte',
        teams: [].map.call(w.querySelectorAll('.team-panel'), function (t) { return t.offsetWidth ? { name: txt(t, '.t-name'), punkte: txt(t, '.t-score'), farbe: farbe(t), an: t.classList.contains('active-team'), x: t.querySelectorAll('.strike-pip.lit').length } : null; }).filter(Boolean),
        felder: [].map.call(w.querySelectorAll('.tile'), function (t, i) { var o = t.classList.contains('open'); return { id: 'a' + i, nr: txt(t, '.tile-num'), weg: t.classList.contains('missed'), text: o ? txt(t, '.tile-answer') : '', punkte: o ? txt(t, '.tile-pts') : '' }; }) };
    }
  };
  function szene(k) { var w = document.querySelector('.screen.active'); return w && window.Orte && window.Orte[k + ':' + w.id] && SZENEN[w.id] ? w.id : ''; }
  function pruefeSzene(n) { if (!schmutzig || n < ab) return; ab = n + 50; schmutzig = false; var w = document.getElementById(raum); if (!w) return; var d = SZENEN[raum](w), s = JSON.stringify(d); if (s === sig || !d.felder.length) return; sig = s; ort.setze(d, erst); erst = false; }
  function pruefeFelder(n) {
    if (raum) return pruefeSzene(n); if (!schmutzig || n < ab) return; ab = n + 50; var L = lesen(), g = L.map(function (d) { return d.art + [d.x, d.y, d.w, d.h].map(function (v) { return Math.round(v * 60); }).join(); }).join('|'), s = JSON.stringify(L.map(function (d) { return [d.id, d.text, d.vorn, d.hinten, d.lampe, d.an, d.farbe]; }));
    if (g !== geo) { geo = g; ruhig = 0; return; }   /* es bewegt sich noch */
    if (++ruhig < 2 && !erst) return; schmutzig = false; if (g + s === sig) return; sig = g + s; ort.setze(L, erst); if (L.length) erst = false;
  }
  function mass() { var px = Math.min(window.devicePixelRatio || 1, 2) * faktor, w = Math.min(1920, Math.round(innerWidth * px)); return [w, Math.round(w * innerHeight / innerWidth)]; }
  function aufgeben(g) { console.warn('Ort aus:', g); tot = true; ende(); }
  function ende() { html.classList.remove('ort-an', 'ort-szene'); raum = ''; if (ort) { try { ort.weg(); } catch (e) {} } ort = window.__ort = null; key = ''; if (wrap) wrap.remove(); wrap = canvas = null; }
  function start(k) {
    try { wrap = document.createElement('div'); wrap.id = 'ort'; wrap.setAttribute('data-nur-beamer', ''); wrap.style.cssText = 'position:fixed;inset:0;z-index:-2;pointer-events:none'; canvas = document.createElement('canvas'); canvas.style.cssText = 'width:100%;height:100%;display:block'; wrap.appendChild(canvas); /* Nur der eigene Kontext zaehlt: weg() gibt den alten frei, und die Meldung dazu kommt erst an,
         wenn der naechste Ort schon steht - sie schaltete sonst den neuen fuer den ganzen Abend ab. */
      var eigene = canvas; canvas.addEventListener('webglcontextlost', function () { if (ort && canvas === eigene) aufgeben('Grafikkontext verloren'); });
      var m = mass(); raum = szene(k); ort = new window.Orte.Ort(canvas, m[0], m[1], window.Orte[raum ? k + ':' + raum : k], window.__ortProben || 32); key = k; sig = geo = ''; erst = schmutzig = true; document.body.insertBefore(wrap, document.body.firstChild); window.__ort = ort; letzt = seit = 0; lang = 25;
      /* Erst fuellen und uebersetzen, dann einblenden: bis dahin steht das Design aus styles.css. */
      ab = 0; if (raum) pruefeSzene(1e9); var meiner = ort; ort.bereit().then(function () { if (ort !== meiner) return; html.classList.toggle('ort-szene', !!raum); html.classList.add('ort-an'); ab = 0; schmutzig = true; requestAnimationFrame(bild); }); } catch (e) { aufgeben(e && e.message); }
  }
  function bild(n) {
    if (!ort) return; requestAnimationFrame(bild); if (document.getElementById('kg-overlay')) return; pruefeFelder(n);
    var still = ort.neu < 0 && ort.misch >= 1 && !ort.klappert; if (still && n - letzt < 30) return; var dt = n - letzt; letzt = n; /* Bremse fuer schwache Rechner. Die ersten Sekunden zaehlen nicht: da baut der Ort Texturen, und ein
       einzelner Haenger ist kein langsamer Rechner - sonst sank die Aufloesung schon beim Laden. */
    if (!seit) seit = n; if (dt < 1000 && n - seit > 4000 && !window.__weltFest) { lang = lang * .96 + Math.min(dt, 200) * .04; ort.proJeBild = lang < 19 ? 2 : 1; if (lang > 55) { if (faktor <= .5) return aufgeben('zu langsam'); faktor *= .75; lang = 30; seit = n; var m = mass(); ort.groesse(m[0], m[1]); } }
    try { ort.bild(n / 1000); } catch (e) { aufgeben(e && e.message); }
  }
  /* Handschrift auf den Zetteln, Leuchtkasten fett: muessen da sein, bevor auf Leinwand gemalt wird */
  var handschrift = null;
  function schriften() { /* als FontFace, nicht als <link>: der Spiegel raeumt fremde Stylesheets aus dem Kopf */ var h = new FontFace('Permanent Marker', 'url("' + new URL('../vendor/fonts/files/permanentmarker_v16_Fh4uPib9Iyv2ucM6pGQMWimMp004La2Cfw.woff2', hier).href + '")'); handschrift = handschrift || h.load().then(function (q) { document.fonts.add(q); }, function () {}); return handschrift.then(function () { return Promise.all(["40px 'Bebas Neue'", "40px 'Permanent Marker'", "800 40px 'Inter'"].map(function (f) { return document.fonts.load(f, 'AÖ1').catch(function () {}); })); }); }
  var wartet = false;
  /** @param {boolean} [fertig] Schriften sind da */
  function pruefen(fertig) {
    if (tot) return; var k = html.getAttribute('data-theme') || '', soll = ORTE[k] && document.querySelector('.screen.active') && !html.classList.contains('jury3d') ? k : ''; if (soll === key && (!key || raum === szene(key))) return; if (key) ende(); if (!soll) return;
    /* Vor jedem Start auf die Schriften warten: nach einem Designwechsel ist Bebas Neue noch nicht wieder da,
       und die Klappen wurden in einer Serifenschrift gemalt. */
    if (window.Orte) { if (fertig === true) return start(soll); if (wartet) return; wartet = true; Promise.race([schriften(), new Promise(function (ok) { setTimeout(ok, 2500); })]).then(function () { wartet = false; pruefen(true); }); return; }
    if (laedt) return; laedt = true; var s = document.createElement('script'); s.src = new URL('../vendor/orte.js', hier).href; s.onerror = function () { aufgeben('Skript nicht geladen'); }; s.onload = function () { pruefen(); }; document.head.appendChild(s);
  }
  function an() { new MutationObserver(function () { schmutzig = true; pruefen(); }).observe(html, { attributes: true, attributeFilter: ['data-theme', 'class'], subtree: true, childList: true, characterData: true }); setInterval(function () { schmutzig = true; }, 500); addEventListener('resize', function () { if (!ort) return; var m = mass(); ort.groesse(m[0], m[1]); sig = geo = ''; schmutzig = true; }); pruefen(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', an); else an();
})();
