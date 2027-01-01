/* Die Gepaeckhalle von „Nicht mein Koffer!", vom Beamerfenster SELBST gespielt.

   Aufbau wie mainscreen/idt.js: das Hauptfenster schreibt den Spielstand als data-spiel an #kof-buehne
   (kofRender in js/kof.js), der Spiegel bringt ihn her, hier wird gespielt (mainscreen/kof-buehne.js).
   Der Ton laeuft im AudioContext des Hauptfensters, denn nur dort hat jemand geklickt.

   Rueckfall ist die gezeichnete Halle aus js/kof.js, die der Spiegel ohnehin mitbringt. Sie bleibt stehen,
   wenn es kein WebGL gibt, „Bewegung reduzieren" an ist oder der Grafikkontext verloren geht. Die Klasse kof3d
   am <html> schaltet um; die Regeln dazu stehen hier unten.

   Stufe: rechnet mit bis zu 1920 Punkten Breite und geht herunter, bis es fluessig ist; gemerkt in
   localStorage.kof3dStufe. Untergrenze (David, 01.01.2027: „dass es die Auflösung massivst auseinander nimmt“): nie unter 1280 Punkte Breite. Gemessen bringt Kleinerrechnen darunter fast nichts,
   der groesste Teil der Arbeit haengt nicht an der Aufloesung. „fest:1280" haelt eine Breite fest, „aus" schaltet die Buehne ab.

   Verrat: hier steht nichts, was nicht auch in data-spiel steht, und dort steht die Loesung erst ab 'auf'. */
(function () {
  'use strict';
  var html = document.documentElement, STUFEN = [1920, 1600, 1280], hier = /** @type {HTMLScriptElement} */ (document.currentScript).src, W = /** @type {any} */ (window);
  /** @type {any} */ var buehne = null; /** @type {HTMLElement|null} */ var wrap = null;
  var laedt = false, tot = false, stand = '', stufe = 1920, fest = false, letzt = 0, ab = 0, laeuft = false, zieht = false, lahm = 0;
  /** @type {number[]} */ var zeiten = [];

  /** @param {string} [v] @returns {string} */
  function merk(v) { try { if (v === undefined) return localStorage.getItem('kof3dStufe') || ''; localStorage.setItem('kof3dStufe', v); } catch (e) { /* gesperrt */ } return ''; }
  /* 'laedt' | 'da' | 'aus' und an/aus, fuer das Hauptfenster (js/kof-stimme.js liest kofStatus und kofAn) */
  function melde(status, an) { W.kofStatus = W.kof3dStatus = status; W.kofAn = W.kof3dAn = an; }
  var g = merk();
  melde('aus', false);
  if (g === 'aus' || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  melde('laedt', false);
  if (g.indexOf('fest:') === 0) { fest = true; g = g.slice(5); }
  if (+g >= 320) stufe = fest ? +g : STUFEN.filter(function (x) { return x > +g; }).pop() || 1920;   // eine Stufe hoeher als gemerkt

  /* Die gezeichnete Halle bleibt im Dokument (der Spiegel braucht sie), nur zu sehen ist sie nicht. */
  var CSS = 'html.kof3d #kof-screen#kof-screen#kof-screen.active{position:fixed;inset:0;z-index:60;max-width:none;width:auto;height:auto;padding:0;margin:0;background:#000;display:block}'
    + 'html.kof3d body>:not(#kof-screen):is(.screen,header,.logo,#iryo-hub-logo){visibility:hidden}'
    + 'html.kof3d #kof-screen>:not(#kof-buehne){display:none!important}'
    + 'html.kof3d #kof-buehne#kof-buehne{position:absolute;inset:0;width:auto;height:auto;max-width:none;max-height:none;margin:0;border:0;border-radius:0;box-shadow:none;background:#000;overflow:hidden;transform:none;filter:none;aspect-ratio:auto}'
    + 'html.kof3d #kof-buehne>:not(#kof3d){display:none!important}'
    + '#kof3d{position:absolute;inset:0;display:grid;place-items:center;background:#000}#kof3d canvas{display:block;width:min(100vw,177.778vh);height:min(100vh,56.25vw)}'
    + 'html:not(.kof3d) #kof3d{display:none}';
  function stilRein() { if (document.getElementById('kof3d-stil')) return; var st = document.createElement('style'); st.id = 'kof3d-stil'; st.textContent = CSS; document.head.appendChild(st); }

  /** @param {any} grund */
  function aufgeben(grund) {
    if (tot) return;
    console.warn('Gepaeckhalle am Beamer aus:', grund); tot = true; html.classList.remove('kof3d'); melde('aus', false);
    if (wrap) wrap.remove(); if (buehne) { try { buehne.aufraeumen(); } catch (e) { /* Kontext schon weg */ } } buehne = null; W.kofBuehne = null;
  }
  function vomHaupt(/** @type {string} */ name, /** @type {any[]} */ args) { try { var o = /** @type {any} */ (window.opener); return o && o[name] ? o[name].apply(o, args) : null; } catch (e) { return null; } }
  function groesse() { if (!buehne) return; var px = Math.min(window.devicePixelRatio || 1, 2), w = Math.min(innerWidth, innerHeight * 16 / 9), b = Math.max(320, Math.min(Math.round(w * px), stufe)); buehne.groesse(b, b * 9 / 16); zeiten = []; ab = performance.now() + 1500; }
  /** @param {string[]} l @param {() => void} dann */
  function skripte(l, dann) { if (!l.length) { dann(); return; } var s = document.createElement('script'); s.src = new URL(l[0], hier).href; s.onload = function () { skripte(l.slice(1), dann); }; s.onerror = function () { if (/klang/.test(l[0])) skripte(l.slice(1), dann); else aufgeben('Skript nicht geladen: ' + l[0]); }; document.head.appendChild(s); }

  function laden() {
    if (laedt || tot) return; laedt = true; stilRein();
    skripte(['../vendor/klang.js', '../vendor/koffer/dinge.js', '../vendor/koffer/halle/orte.js', '../js/kof-form.js', '../js/kof-roentgen.js', '../vendor/koffer/halle/leben.js', '../vendor/koffer/halle/finale.js', 'kof-buehne.js', 'kof-halle.js', 'kof-finale.js'], function () {
      if (tot) return;
      /* const in einem klassischen Script haengt nicht am window, ist aber fuer alle Scripte da */
      try { W.eval('KofRoentgen').pfad = new URL('../', hier).href; } catch (e) { aufgeben(e && /** @type {any} */ (e).message); return; }
      bauen().catch(function (/** @type {any} */ e) { aufgeben(e && e.message); });
    });
  }
  function bauen() {
    wrap = document.createElement('div'); wrap.id = 'kof3d'; wrap.setAttribute('data-nur-beamer', ''); wrap.setAttribute('aria-hidden', 'true');
    var canvas = document.createElement('canvas'); wrap.appendChild(canvas);
    var b = new W.KofBuehne(canvas, { basis: new URL('../', hier).href, ton: function () { return vomHaupt('kofTonquelle', []); }, huelle: function (/** @type {string} */ k) { return vomHaupt('kofStimmhuelle', [k]); } });
    return b.bereit().then(function () { if (tot) { b.aufraeumen(); return; } buehne = b; W.kofBuehne = b; melde('da', false); stand = ''; groesse(); schau(); });
  }

  /* Was der Spiegel gebracht hat. */
  function schau() {
    if (tot) return;
    var b = document.getElementById('kof-buehne'), sch = document.getElementById('kof-screen'), an = !!(b && sch && sch.classList.contains('active') && b.dataset.spiel);
    /* Schon waehrend der Einrichtung laden, nicht erst mitten im Auftritt. */
    if (!laedt && (an || document.querySelector('#kof-setup-screen.active, .game-intro-sign[data-kof]'))) laden();
    if (!buehne || !wrap) return;
    if (!an || !b) { if (zieht) { zieht = false; html.classList.remove('kof3d'); melde('da', false); stand = ''; buehne.pause(); } return; }
    if (wrap.parentNode !== b) b.appendChild(wrap);
    if (!zieht) { zieht = true; stilRein(); html.classList.add('kof3d'); melde('da', true); groesse(); }
    if (b.dataset.spiel !== stand) { stand = b.dataset.spiel || ''; try { buehne.setze(JSON.parse(stand)); } catch (e) { aufgeben(e && /** @type {any} */ (e).stack); return; } }
    if (!laeuft) { laeuft = true; letzt = 0; ab = performance.now() + 2500; zeiten = []; requestAnimationFrame(bild); }
  }
  /** @param {number} t */
  function bild(t) {
    if (!buehne || !zieht) { laeuft = false; return; }
    requestAnimationFrame(bild);
    var d = letzt ? t - letzt : 16; letzt = t;
    try { buehne.bild(Math.min(d, 116) / 1000); } catch (e) { aufgeben(e && /** @type {any} */ (e).stack); return; }
    if (fest || t < ab || d > 1000) return;   // d > 1000: Fenster war verdeckt
    zeiten.push(d); if (zeiten.length < 40 && t < ab + 2000) return;
    var s = zeiten.slice().sort(function (x, y) { return x - y; }), mitte = s[s.length >> 1], i = STUFEN.findIndex(function (x) { return x < stufe; }); zeiten = []; ab = t;
    if (mitte <= 24) { lahm = 0; return; }
    if (++lahm < 2) return; lahm = 0;   // ein einzelner Haenger zaehlt nicht
    if (i > 0) { stufe = STUFEN[mitte > 50 ? STUFEN.length - 1 : i]; merk(String(stufe)); groesse(); }   // auf der kleinsten Stufe bleibt es dabei: lieber weniger Bilder als Matsch oder die gezeichnete Buehne
  }
  /** @type {any} */ var gr; window.addEventListener('resize', function () { clearTimeout(gr); gr = setTimeout(groesse, 250); });

  var faellig = false;
  new MutationObserver(function () { if (!faellig) { faellig = true; requestAnimationFrame(function () { faellig = false; schau(); }); } })
    .observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'data-spiel'] });
  schau();
})();
