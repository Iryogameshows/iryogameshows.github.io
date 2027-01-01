/* Echte Orte als Design (Bahnhof, Jahrmarkt ...): der Beamer rechnet einen Raum, in dem das Spiel steht -
   Antworten auf einer Klapptafel, Fragen im Leuchtkasten, Teams als Pulte.

   Hier wird nur gelesen, WAS der Spiegel zeigt: SZENEN hat je Bildschirm einen Leser, der Inhalte liefert,
   keine Lagen. Wo etwas steht, entscheidet tools/orte/buehne.mjs, wie es aussieht der Ort (gebaut nach
   vendor/orte.js). Von der Seite selbst bleibt nur das Bild oder Video einer Frage stehen: es liegt passgenau
   im Bilderrahmen des Raums (--ort-x/y/w/h, Regeln in styles.css).

   Ein Ort bleibt stehen, solange das Design gilt. Bildschirme ohne Leser (Menue, Jury) zeigen das Design aus
   styles.css, ebenso Rechner ohne WebGL2, mit „Bewegung reduzieren" oder mit zu wenig Leistung.
   Klassen am <html>: ort-an und ort-szene = der Raum ist zu sehen. */
(function () {
  'use strict';
  var html = document.documentElement, ORTE = { T: 1, JM: 1, SM: 1, EL: 1, KO: 1, MU: 1, TH: 1, WS: 1, HB: 1, GH: 1 }, hier = document.currentScript.src, tot = false, laedt = false, ort = null, key = '', wrap = null, canvas = null, schmutzig = true, sig = '', faktor = 1, lang = 25, seit = 0, letzt = 0, ab = 0, erst = true, da = false;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  /* ── Lesen ── */
  function eins(q, w) { return (w || document).querySelector(q); }
  function alle(q, w) { return [].slice.call((w || document).querySelectorAll(q)); }
  function txt(el, q) { var e = q ? el && el.querySelector(q) : el; return e ? (e.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
  /* Klappen und Lack kennen keine Emojis; was davor oder dahinter steht, faellt weg */
  function rein(t) { return String(t || '').replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{1F1E6}-\u{1F1FF}]/gu, '').replace(/\s+/g, ' ').trim(); }
  function sieht(el) { return !!el && getComputedStyle(el).display !== 'none' && !!(el.offsetWidth || el.offsetHeight); }
  function farbe(el) { return el.classList.contains('red') ? 'rot' : el.classList.contains('blue') ? 'blau' : el.classList.contains('green') ? 'gruen' : 'creme'; }
  function hex(f) { var m = /rgba?\((\d+)[, ]+(\d+)[, ]+(\d+)/.exec(f || ''); return m ? '#' + [1, 2, 3].map(function (i) { return ('0' + (+m[i]).toString(16)).slice(-2); }).join('') : /^#[0-9a-f]{6}$/i.test((f || '').trim()) ? f.trim() : ''; }
  /** Teamfarbe zum Namen: Ergebnis, Finale und Marken nennen nur den Namen. */
  var REIHE = ['rot', 'blau', 'gruen', '#c98a12', '#7b3fa8', '#1f8f8a', '#c2577e', '#6b7a34'];
  function farbeVon(name, i) { var f = ''; alle('.team-panel, .jeopardy-team, .wwds-team, .tp-team').forEach(function (t) { if (!f && txt(t, '.t-name, .jt-name, .wt-name, .tp-team-name') === name) f = farbe(t); }); return f || REIHE[(i || 0) % REIHE.length]; }
  function bruch(t) { var m = /(\d+)\s*\/\s*(\d+)/.exec(t || ''); return m ? [m[1], m[2]] : null; }
  function lampe(el) { var c = el.classList; return c.contains('correct') || c.contains('right') ? 'gut' : c.contains('wrong') || c.contains('bad') ? 'falsch' : c.contains('selected') || c.contains('sel') ? 'an' : null; }
  function spieler(el, q) { var n = eins(q, el), av = n && eins('.pmini-av', n), t = txt(n), a = txt(av); return { name: rein(a && t.indexOf(a) === 0 ? t.slice(a.length) : t), farbe: av && hex(getComputedStyle(av).backgroundColor) || 'creme', knopf: false }; }
  function uhrText(q) { var e = eins(q); return sieht(e) ? (/\d+/.exec(txt(e)) || [''])[0] : ''; }

  /* Schluessel = Bildschirm. d.art waehlt den Aufbau in buehne.mjs; uhr laeuft getrennt, sonst rechnete
     der Raum jede Sekunde neu. */
  var SZENEN = {
    'game-screen': function (w) {
      var q = eins('.q-text', w), r = bruch(txt(w, '#round-info')), f = alle('.tile', w); if (!f.length) return null;
      return { art: 'feud', frage: q && !q.classList.contains('hidden-q') ? txt(q) : '', mast: { gross: r ? r[0] : '?', klein: r ? 'Runde von ' + r[1] : 'Runde', fuss: (txt(w, '#round-pts') || '0') + ' Punkte' },
        teams: alle('.team-panel', w).filter(sieht).map(function (t) { return { name: txt(t, '.t-name'), punkte: txt(t, '.t-score'), farbe: farbe(t), an: t.classList.contains('active-team'), x: alle('.strike-pip.lit', t).length }; }),
        felder: f.map(function (t, i) { var o = t.classList.contains('open'); return { id: 'a' + i, nr: txt(t, '.tile-num'), weg: t.classList.contains('missed'), text: o ? txt(t, '.tile-answer') : '', punkte: o ? txt(t, '.tile-pts') : '' }; }) };
    },
    'finale-screen': function (w) {
      var r = bruch(txt(w, '#finale-q-info')), label = txt(w, '#finale-team-label'), mast = { gross: r ? r[0] : 'F', klein: r ? 'Frage von ' + r[1] : 'Finale', fuss: label || 'Finale' }, tafel = eins('#finale-board', w), zeigt = {};
      if (!sieht(tafel)) return { art: 'frage', frage: txt(w, '#finale-question'), mast: mast, uhr: '#finale-timer', teams: [] };
      alle('.finale-reveal-team', w).forEach(function (t) { zeigt[txt(t, '.finale-reveal-name')] = txt(t, '.finale-reveal-answer'); });
      return { art: 'feud', frage: txt(w, '#finale-question'), mast: mast, uhr: '#finale-timer', teams: alle('.finale-score-card', w).filter(sieht).map(function (t, i) { var n = txt(t, '.finale-score-name'); return { name: n, punkte: txt(t, '.finale-score-pts'), farbe: farbeVon(n, i), zusatz: rein(zeigt[n]) }; }),
        felder: alle('.tile', w).map(function (t, i) { var o = t.classList.contains('open'), m = rein(txt(t, '.finale-wahl').replace('←', '')); return { id: 'f' + i, nr: txt(t, '.tile-num'), text: o ? txt(t, '.tile-answer') : '', punkte: o ? txt(t, '.tile-pts') : '', marken: m ? m.split(/\s*(?:,|&|\+| und )\s*/).map(function (n, j) { return { name: n, farbe: farbeVon(n, j) }; }) : [] }; }) };
    },
    'jeopardy-screen': function (w) {
      var T = alle('.jeopardy-team', w).map(function (t) { return { name: txt(t, '.jt-name'), punkte: txt(t, '.jt-score'), farbe: farbe(t), an: /\b(active|on|turn)\b/.test(t.className) }; }), ov = eins('#jeopardy-clue-ov');
      if (ov) { var b = alle(':scope > *', ov).some(function (e) { return !/jeopardy-(dd-banner|clue-cat|clue-pts|clue-text|clue-blank|answer-text)\b/.test(e.className) && sieht(e) && getComputedStyle(e).display !== 'none' && (!/jeopardy-answer-img/.test(e.className) || e.classList.contains('visible')); }), a = eins('.jeopardy-answer-text', ov);
        return { art: 'jfrage', kat: rein(txt(ov, '.jeopardy-clue-cat')) || 'Frage', mast: { gross: txt(ov, '.jeopardy-clue-pts'), klein: 'Punkte' }, doppel: !!eins('.jeopardy-dd-banner', ov), frage: txt(ov, '.jeopardy-clue-text'), bild: b, antwort: a && a.classList.contains('visible') ? txt(a) : '', teams: T }; }
      var k = alle('.jeopardy-cat', w), r = bruch(txt(w, '#jeopardy-board-label')); if (!k.length) return null;
      return { art: 'jeop', spalten: k.map(function (e, i) { return rein(txt(e)) || (eins('img', e) || {}).alt || 'Bild ' + (i + 1); }), bilder: k.map(function (e) { var b = eins('img', e); return b ? b.src.length + b.src.slice(-24) : ''; }), werte: alle('.jeopardy-cell', w).map(function (e) { return e.classList.contains('used') ? '' : txt(e); }), mast: { gross: r ? r[0] : '1', klein: r ? 'Board von ' + r[1] : 'Board' }, teams: T };
    },
    'wwm-screen': function (w) {
      var r = bruch(txt(w, '#wwm-info')), p = {}, a = eins('#wwm-audience', w), o = alle('.wwm-opt', w); if (!o.length) return null; if (sieht(a)) alle('.wwm-abar', a).forEach(function (b) { p[txt(b, '.wwm-alet')] = txt(b, '.wwm-apct'); });
      return { art: 'wwm', frage: txt(w, '#wwm-question'), mast: { gross: r ? r[0] : '1', klein: r ? 'Frage von ' + r[1] : 'Frage', fuss: rein(txt(w, '#wwm-name-label')) }, teams: [],
        felder: o.map(function (e, i) { var l = txt(e, '.wwm-letter'), weg = e.classList.contains('removed'); return { id: 'o' + i, nr: weg ? ' ' : l, text: weg ? '' : txt(e, '.wwm-text'), hinten: Object.keys(p).length ? p[l] || '' : null, lampe: lampe(e) }; }),
        leiter: alle('.wwm-rung', w).map(function (e) { return { nr: txt(e, '.wwm-lvl'), text: txt(e, '.wwm-amt'), sicher: e.classList.contains('safe'), an: e.classList.contains('current'), vorbei: e.classList.contains('won') }; }),
        joker: alle('.wwm-ll', w).map(function (e, i) { return { text: ['50:50', 'Anruf', 'Publikum'][i] || rein(txt(e)), weg: e.classList.contains('used') }; }) };
    },
    'wwds-screen': function (w) {
      var info = txt(w, '#wwds-info'), r = bruch(info), st = eins('#wwds-stage', w), chip = txt(st, '.wwds-cat-chip'), ein = {}, p = {};
      alle('.wwds-bet-row', st).forEach(function (z) { var s = z.children; ein[txt(s[0])] = txt(z, '.wwds-guess.shown') || (eins('.wwds-guess', z) ? 'verdeckt' : txt(s[s.length - 1])); });
      var wette = !!eins('.wwds-bet-row', st) && !eins('.wwds-guess', st), T = alle('.wwds-team', w).map(function (t) { var n = txt(t, '.wt-name'), m = txt(t, '.wt-meta'), l = txt(t, '.wt-lock'), z = ein[n] ? (wette ? 'Einsatz ' : ein[n] === 'verdeckt' ? 'hat getippt' : 'tippt ') + (ein[n] === 'verdeckt' ? '' : ein[n]) : l ? (l === '✓' ? 'hat getippt' : 'Antwort ' + l) : sieht(eins('.wt-meta', t)) ? m.split('·')[0].trim() : ''; return { name: n, punkte: txt(t, '.wt-money'), farbe: farbe(t), an: t.classList.contains('on'), zusatz: z.trim() }; });
      var mast = { gross: r ? r[0] : '!', klein: r ? 'von ' + r[1] : chip || 'Finale', fuss: r ? rein(chip) || 'Hauptrunde' : '' }, o = alle('.wwds-opt', st), k = alle('.wwds-cat', st), q = txt(st, '.wwds-q'), sub = alle('.wwds-sub', st).map(function (e) { return txt(e); }), bn = alle('.wwds-banner', st).map(function (e) { return txt(e); });
      alle('.wwds-abar', st).forEach(function (b) { p[txt(b, '.wa-let')] = txt(b, '.wa-pct'); });
      if (k.length) return { art: 'wahl', frage: sub[0] || 'Kategorie wählen', mast: mast, teams: T, felder: k.map(function (e, i) { return { id: 'k' + i, nr: txt(e, '.wc-num'), text: e.classList.contains('done') ? '' : rein(txt(e, '.wc-name')) }; }) };
      if (o.length) return { art: 'auswahl', frage: q, mast: mast, uhr: '#wwds-timer', teams: T, felder: o.map(function (e, i) { var l = txt(e, '.wo-let'); return { id: 'o' + i, nr: l, text: txt(e, '.wo-let + span'), hinten: Object.keys(p).length ? p[l] || '' : null, lampe: lampe(e), marken: alle('.wwds-tag', e).map(function (m) { return { name: txt(m), farbe: hex(getComputedStyle(m).backgroundColor) }; }) }; }) };
      return { art: 'ansage', kopf: chip, frage: q || bn[0] || info, unten: q ? 'Wer am nächsten dran ist, gewinnt.' : 'Jedes Team setzt einen Teil seines Guthabens.', antwort: q && bn.length > 1 ? bn[bn.length - 1].replace(/^Richtig:\s*/, '') : '', mast: mast, teams: T };
    },
    'ddf-screen': function (w) {
      var S = alle('.ddf-player', w), g = eins('#ddf-vote-grid', w), a = eins('#ddf-answer', w), an = txt(w, '#ddf-alive'), st = {}, hin = rein(txt(w, '#ddf-note')), v = bruch(txt(g)); if (!S.length) return null;
      alle('#ddf-vote-grid > div > div', w).forEach(function (z) { var s = z.children; if (s.length === 2) st[txt(s[0])] = txt(s[1]); }); var zeilen = alle('#ddf-vote-grid > div', w).map(function (e) { return e.children.length && e.querySelector('div') ? '' : rein(txt(e)); }).filter(Boolean), wahl = Object.keys(st).length > 0;
      if (v) hin = zeilen[0] || 'Abstimmung läuft'; else if (wahl) hin = zeilen[zeilen.length - 1]; else if (zeilen.length) hin = zeilen[0];
      var T = S.map(function (e) { var p = spieler(e, '.ddf-player-name'); p.herzen = alle('.ddf-heart', e).map(function (h) { return h.classList.contains('full') ? 1 : 0; }); p.raus = e.classList.contains('out'); p.dran = e.classList.contains('picked'); p.stern = /\b(picked|turn|asked)\b/.test(e.className) && !p.raus; p.zusatz = st[p.name] ? st[p.name] + (st[p.name] === '1' ? ' Stimme' : ' Stimmen') : ''; return p; }), lebt = T.filter(function (p) { return !p.raus; }).length;
      var f = /Frage an (.+)$/.exec(an); if (f) T.forEach(function (p) { if (p.name === f[1].trim()) p.stern = true; });
      return { art: 'ddf', frage: txt(w, '#ddf-question'), antwort: sieht(a) ? txt(a) : null, hinweis: hin, uhr: '#ddf-timer', mast: v ? { gross: v[0] + '/' + v[1], klein: 'Stimmen', fuss: lebt + ' dabei' } : { gross: String(lebt), klein: 'noch dabei', fuss: f ? f[1].trim() + ' ist dran' : '' }, teams: T };
    },
    'pih-screen': function (w) {
      var S = alle('.pih-score', w), geb = {}, G = eins('#pih-bid-grid', w), v = bruch(txt(G, '#pih-bid-progress')), pr = txt(w, '#pih-price'), z = alle('#pih-bid-grid > div', w), hin = txt(w, '#pih-note'); if (!S.length && !txt(w, '#pih-item')) return null;
      alle('.pih-bid-row', G).forEach(function (e) { var n = rein(txt(e, '.pih-bid-name')).replace(/\s*PUNKTGENAU.*$/, ''); geb[n] = { val: txt(e, '.pih-bid-val'), sieg: e.classList.contains('win') }; }); if (!pr && !hin && z.length && !z[0].classList.contains('pih-bid-row')) hin = rein(txt(z[0]));
      var T = S.map(function (e) { var p = spieler(e, '.pih-score-name'), n = txt(e, '.pih-score-pts'), g = geb[p.name]; var geld = g && /€|\d/.test(g.val) && !/Punkt/.test(g.val); p.punkte = geld ? g.val.replace(/,00/, '') : n; p.zusatz = geld ? n + (n === '1' ? ' Punkt' : ' Punkte') : n === '1' ? 'Punkt' : 'Punkte'; p.stern = e.classList.contains('picked') || !!(g && g.sieg); return p; });
      return { art: 'pih', frage: rein(txt(w, '#pih-item')) || 'Der Preis ist heiß', preis: pr, stand: v ? v[0] + ' / ' + v[1] + ' Gebote' : '', hinweis: rein(hin), bild: !!eins('#pih-stage img, #pih-stage video', w), uhr: '#pih-timer', mast: { gross: '€', klein: 'Was kostet das?' }, teams: T,
        gruppen: alle('.pih-team', w).map(function (e) { return { name: txt(e, '.pih-team-name'), punkte: txt(e, '.pih-team-pts'), farbe: hex(getComputedStyle(e).getPropertyValue('--team')) }; }) };
    },
    'tp-screen': function (w) {
      var ro = eins('#tp-wheel-rotor', w), st = eins('#tp-stage', w), chip = eins('.tp-catchip', st), a = eins('.tp-answer', st), T = alle('.tp-team', w).map(function (t) { var s = txt(t, '.tp-team-sub'); return { name: txt(t, '.tp-team-name'), farbe: farbe(t), an: t.classList.contains('turn'), zusatz: rein(s), torte: alle('.tp-pie path', t).map(function (p) { var f = p.getAttribute('fill') || ''; return /^rgba/.test(f) ? null : f; }) }; });
      var bild = alle('.tp-wlabel', w).map(function (e) { return txt(e); }), f = [], m, re = /(rgba?\([^)]*\)|#[0-9a-f]{3,8})\s+([\d.]+)deg/gi, bg = ro ? ro.style.background : ''; while ((m = re.exec(bg))) if (!f.length || f.length < bild.length * 2) f.push(hex(m[1]) || m[1]);
      if (!bild.length) return null; var teile = bild.map(function (b, i) { return { bild: b, farbe: f[i * 2] || '#888888' }; }), sieg = txt(st, '.tp-win-title'), hin = txt(st, '.tp-hint');
      return { art: 'tp', rad: { teile: teile }, kat: chip ? rein(txt(chip)) : '', katFarbe: chip ? hex(getComputedStyle(chip).backgroundColor) || hex(chip.style.background) : '', frage: sieg ? rein(sieg) + '!' : txt(st, '.tp-question') || rein(hin), antwort: a ? (a.classList.contains('hidden') ? '' : txt(a)) : null, hinweis: rein(txt(st, '.tp-steal') || txt(st, '.tp-win-sub') || txt(w, '#tp-spin-by')), teams: T };
    },
    'result-screen': function (w) {
      var z = [], fs = eins('#final-scores', w), t = ''; if (!fs || !txt(w, '#winner-text')) return null; fs.childNodes.forEach(function (n) { if (n.nodeName === 'BR') { z.push(t); t = ''; } else t += n.textContent; }); z.push(t);
      var T = z.map(function (s, i) { var m = /^(.+?):\s*(-?[\d.,]+)\s*(.*)$/.exec(s.replace(/\s+/g, ' ').trim()); return m && !/^Gewonnen/.test(s.trim()) ? { name: rein(m[1]), wert: Number(m[2].replace(/\./g, '').replace(',', '.')), punkte: m[2] + (/€/.test(m[3]) ? ' €' : ''), farbe: farbeVon(rein(m[1]), i) } : null; }).filter(Boolean), sieg = rein(txt(w, '#winner-text')); T.forEach(function (q) { q.an = sieg.indexOf(q.name) === 0; });
      return { art: 'ergebnis', sieger: sieg, zeile: T.length ? '' : rein(txt(fs)), teams: T };
    },
    'tournament-board-screen': function (w) {
      var L = alle('.q-list', w), t = L[0] ? alle('.q-list-item', L[0]) : []; if (!t.length) return null;
      return { art: 'turnier', frage: rein(txt(w, '.page-title')) || 'Turnier', teams: t.map(function (e, i) { return { nr: String(i + 1), name: txt(e, 'strong'), punkte: txt(e, '.tour-total') }; }),
        spiele: L[1] ? alle('.q-list-item', L[1]).map(function (e, i) { var s = txt(e, '.tour-stand'), p = alle('.tour-pts', e).length ? s.split('·').map(function (q) { return q.trim().replace(/^Team /, ''); }) : []; return { nr: (i + 1) + '.', name: txt(e, 'strong') || rein(txt(e, '.q-label')), gewicht: txt(e, '.tour-weight'), jetzt: e.classList.contains('tour-next'), stand: rein(s), punkte: p }; }) : [] };
    }
  };

  /* ── Zeigen ── */
  function zeigen(an) { if (an === da) return; da = an; html.classList.toggle('ort-an', an); html.classList.toggle('ort-szene', an); if (wrap) wrap.style.display = an ? '' : 'none'; }
  function pruefeSzene(n) {
    if (!schmutzig || n < ab) return; ab = n + 50; schmutzig = false; var w = eins('.screen.active'), l = w && SZENEN[w.id], d = null; try { d = l ? l(w) : null; } catch (e) { console.warn('Ort: ' + (w && w.id) + ' nicht lesbar', e); }
    if (!d) { zeigen(false); return; } var uhr = d.uhr; delete d.uhr; d.mitUhr = !!(uhr && uhrText(uhr)); /* fuer den Aufbau zaehlt nur, OB eine Uhr laeuft */ d.uhr = d.mitUhr; var s = JSON.stringify(d);
    if (s !== sig) { sig = s; ort.bilder = w.id === 'jeopardy-screen' ? alle('.jeopardy-cat', w).map(function (e) { return eins('img', e); }) : []; ort.setze(d, erst); erst = false; var f = ort.bildfeld; if (f) [['x', f[0] * innerWidth], ['y', f[1] * innerHeight], ['w', (f[2] - f[0]) * innerWidth], ['h', (f[3] - f[1]) * innerHeight]].forEach(function (q) { html.style.setProperty('--ort-' + q[0], q[1].toFixed(1) + 'px'); }); html.classList.toggle('ort-bild', !!f); }
    if (uhr) { var z = eins(uhr); ort.bau.uhr(uhrText(uhr) || null, z && /\burgent\b/.test(z.className) || +uhrText(uhr) <= 5); } else ort.bau.uhr(null);
    if (ort.bereitet) zeigen(true);
  }
  /* Rad: die Drehung laeuft als CSS-Uebergang in der Seite, der Raum liest sie je Bild ab */
  function rad() { var r = document.getElementById('tp-wheel-rotor'); if (!r || !ort.bau.radStellen || !eins('#tp-screen.active')) return; var m = /matrix\(([^)]+)\)/.exec(getComputedStyle(r).transform); if (m) { var v = m[1].split(','); ort.bau.radStellen(Math.atan2(+v[1], +v[0]) * 180 / Math.PI); } }
  /** Wo ein Element der Seite im Raum steht - fuer die grossen Momente (buehne.js), die auf ihm landen. */
  window.__ortZiel = function (el) {
    if (!da || !ort || !el) return null; var z = ort.ziele || {}, p = el.id === 'winner-text' ? z.sieger : el.id === 'pih-price' ? z.preis : el.classList.contains('wwm-amt') ? z.stufe : el.classList.contains('jeopardy-dd-banner') ? z.doppel : null; if (!p) return null;
    var a = ort.punkt(p[0], p[1], p[2]), b = ort.punkt(p[0], p[1] + p[3], p[2]); return { x: a[0] * innerWidth, y: a[1] * innerHeight, h: Math.abs(a[1] - b[1]) * innerHeight };
  };
  function mass() { var px = Math.min(window.devicePixelRatio || 1, 2) * faktor, w = Math.min(1920, /* nie unter 1280 Punkten, sonst zerfaellt das Bild */ Math.max(Math.min(1280, innerWidth), Math.round(innerWidth * px))); return [w, Math.round(w * innerHeight / innerWidth)]; }
  function aufgeben(g) { console.warn('Ort aus:', g); tot = true; ende(); }
  function ende() { zeigen(false); da = false; html.classList.remove('ort-an', 'ort-szene', 'ort-bild'); if (ort) { try { ort.weg(); } catch (e) {} } ort = window.__ort = null; key = ''; if (wrap) wrap.remove(); wrap = canvas = null; }
  function start(k) {
    try { wrap = document.createElement('div'); wrap.id = 'ort'; wrap.setAttribute('data-nur-beamer', ''); wrap.style.cssText = 'position:fixed;inset:0;z-index:-2;pointer-events:none;display:none'; canvas = document.createElement('canvas'); canvas.style.cssText = 'width:100%;height:100%;display:block'; wrap.appendChild(canvas); /* Nur der eigene Kontext zaehlt: weg() gibt den alten frei, und die Meldung dazu kommt erst an,
         wenn der naechste Ort schon steht - sie schaltete sonst den neuen fuer den ganzen Abend ab. */
      var eigene = canvas; canvas.addEventListener('webglcontextlost', function () { if (ort && canvas === eigene) aufgeben('Grafikkontext verloren'); });
      var m = mass(); ort = new window.Orte.Ort(canvas, m[0], m[1], window.Orte[k], window.__ortProben || 32); key = k; sig = ''; erst = schmutzig = true; document.body.insertBefore(wrap, document.body.firstChild); window.__ort = ort; letzt = seit = 0; lang = 25;
      /* Erst fuellen und uebersetzen, dann einblenden: bis dahin steht das Design aus styles.css. */
      ab = 0; pruefeSzene(1e9); ab = 0; var meiner = ort; ort.bereit().then(function () { if (ort !== meiner) return; ort.bereitet = true; schmutzig = true; requestAnimationFrame(bild); }); } catch (e) { aufgeben(e && e.message); }
  }
  function bild(n) {
    if (!ort) return; requestAnimationFrame(bild); if (document.getElementById('kg-overlay')) return; try { pruefeSzene(n); } catch (e) { return aufgeben(e && e.message); } if (!da) return;
    var still = ort.neu < 0 && ort.misch >= 1 && !ort.klappert && !ort.fahrt; if (still && n - letzt < 30) return; var dt = n - letzt; letzt = n; /* Bremse fuer schwache Rechner. Die ersten Sekunden zaehlen nicht: da baut der Ort Texturen, und ein
       einzelner Haenger ist kein langsamer Rechner - sonst sank die Aufloesung schon beim Laden. */
    if (!seit) seit = n; if (dt < 1000 && n - seit > 4000 && !window.__weltFest) { lang = lang * .96 + Math.min(dt, 200) * .04; if (lang > (faktor <= .5 ? 120 : 55)) { if (faktor <= .5) return aufgeben('zu langsam'); faktor *= .75; lang = 30; seit = n; var m = mass(); ort.groesse(m[0], m[1]); } } /* Luft genug: Standbild schneller fertig */ ort.proJeBild = lang < 22 ? 3 : lang < 35 ? 2 : 1;
    try { rad(); ort.bild(n / 1000); } catch (e) { aufgeben(e && e.message); }
  }
  /* Schriften der Leinwaende (Handschrift, Leuchtkasten, Klappen) muessen da sein, bevor gemalt wird. Als FontFace,
     nicht als <link>: der Spiegel raeumt fremde Stylesheets aus dem Kopf. */
  var geladen = null;
  function schriften() {
    if (!geladen) geladen = Promise.all((window.Orte.SCHRIFTEN || []).map(function (s) { return new FontFace(s[0], 'url("' + new URL('../vendor/fonts/files/' + s[1], hier).href + '")', { weight: s[2] || '400' }).load().then(function (q) { document.fonts.add(q); }, function () {}); }));
    return geladen.then(function () { return Promise.all((window.Orte.SCHRIFTEN || []).map(function (s) { return document.fonts.load((s[2] || '400') + " 40px '" + s[0] + "'", 'AÖ1').catch(function () {}); })); });
  }
  var wartet = false;
  /** @param {boolean} [fertig] Schriften sind da */
  function pruefen(fertig) {
    if (tot) return; var k = html.getAttribute('data-theme') || '', soll = ORTE[k] && eins('.screen.active') && !html.classList.contains('jury3d') && !eins('#kam-screen.active, #zed-screen.active, #vsb-screen.active') ? k : ''; if (soll === key) return; if (key) ende(); if (!soll) return;
    if (window.Orte) { if (!window.Orte[soll]) return; if (fertig === true) return start(soll); if (wartet) return; wartet = true; var bereit = false; Promise.race([schriften().then(function () { bereit = true; }), new Promise(function (ok) { setTimeout(ok, 6000); })]).then(function () { wartet = false; pruefen(true); if (!bereit) schriften().then(function () { /* kamen zu spaet: alles noch einmal malen */ if (key) { ende(); pruefen(); } }); }); return; }
    if (laedt) return; laedt = true; var s = document.createElement('script'); s.src = new URL('../vendor/orte.js', hier).href; s.onerror = function () { aufgeben('Skript nicht geladen'); }; s.onload = function () { pruefen(); }; document.head.appendChild(s);
  }
  function an() { new MutationObserver(function () { schmutzig = true; pruefen(); }).observe(html, { attributes: true, attributeFilter: ['data-theme', 'class'], subtree: true, childList: true, characterData: true }); setInterval(function () { schmutzig = true; }, 500); addEventListener('resize', function () { if (!ort) return; var m = mass(); ort.groesse(m[0], m[1]); sig = ''; schmutzig = true; }); pruefen(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', an); else an();
})();
