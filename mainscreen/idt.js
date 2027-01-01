/* Die 3D-Buehne von „Identitaeter", vom Beamerfenster SELBST gespielt.

   Aufbau wie mainscreen/jury.js: das Hauptfenster schreibt den Spielstand als
   data-spiel an #idt-buehne (idtRender in js/idt.js), der Spiegel bringt ihn
   her, hier wird gespielt (vendor/idt3d.js, gebaut aus tools/idt3d/). Der Ton
   laeuft im AudioContext des Hauptfensters, denn nur dort hat jemand geklickt.

   Rueckfall ist die gezeichnete Buehne aus js/idt.js, die der Spiegel ohnehin
   mitbringt. Sie bleibt stehen, wenn es kein WebGL gibt, „Bewegung reduzieren"
   an ist oder der Grafikkontext verloren geht. Die
   Klasse idt3d am <html> schaltet um; die Regeln dazu stehen hier unten.

   Stufe: startet auf „hoch" und geht herunter, bis es fluessig ist; gemerkt in
   localStorage.idt3dStufe, beim naechsten Oeffnen geht es eine Stufe hoeher los. „fest:mittel" haelt eine Stufe fest, „aus" schaltet
   die 3D-Buehne ab.

   BREIT: so viele Punkte rechnet jede Stufe an einem 1920er Beamer. Untergrenze (David, 01.01.2027: „dass es die Auflösung massivst auseinander nimmt“): nie unter 1280 Punkte Breite. Gemessen bringt Kleinerrechnen darunter fast nichts,
   der groesste Teil der Arbeit haengt nicht an der Aufloesung.

   Verrat: hier steht nichts, was nicht auch in data-spiel steht, und dort steht
   die Loesung erst mit der Aufloesung. */
(function () {
  'use strict';
  var html = document.documentElement, STUFEN = ['hoch', 'mittel', 'spar'], BREIT = /** @type {Record<string,number>} */ ({ hoch: 1920, mittel: 1632, spar: 1440 }), KLEIN = /** @type {Record<string,number>} */ ({ hoch: 1, mittel: .8, spar: .62 }) /* STUFEN.f in tools/idt3d/bild.mjs */, hier = /** @type {HTMLScriptElement} */ (document.currentScript).src, W = /** @type {any} */ (window);
  /** @type {any} */ var buehne = null; /** @type {HTMLElement|null} */ var wrap = null;
  var laedt = false, tot = false, stand = '', stufe = 'hoch', fest = false, letzt = 0, ab = 0, laeuft = false, zieht = false, knapp = false, lahm = 0;
  /** @type {number[]} */ var zeiten = [];

  /** @param {string} [v] @returns {string} */
  function merk(v) { try { if (v === undefined) return localStorage.getItem('idt3dStufe') || ''; localStorage.setItem('idt3dStufe', v); } catch (e) { /* gesperrt */ } return ''; }
  var g = merk();
  /* 'laedt' | 'da' | 'aus', fuer das Hauptfenster */
  W.idt3dStatus = 'aus'; W.idt3dAn = false;
  if (g === 'aus' || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  W.idt3dStatus = 'laedt';
  if (g.indexOf('fest:') === 0) { fest = true; g = g.slice(5); }
  if (STUFEN.indexOf(g) >= 0) stufe = fest ? g : STUFEN[Math.max(0, STUFEN.indexOf(g) - 1)];

  /* Die gezeichnete Buehne bleibt im Dokument (der Spiegel braucht sie), nur zu sehen ist sie nicht. */
  var CSS = 'html.idt3d #idt-screen#idt-screen#idt-screen.active{position:fixed;inset:0;z-index:60;max-width:none;width:auto;padding:0;margin:0;background:#000}'
    + 'html.idt3d body>:not(#idt-screen):is(.screen,header,.logo,#iryo-hub-logo){visibility:hidden}'
    + 'html.idt3d #idt-screen .idt-kopf{display:none}'
    + 'html.idt3d #idt-buehne#idt-buehne{position:absolute;inset:0;width:auto;height:auto;max-width:none;max-height:none;margin:0;border:0;border-radius:0;box-shadow:none;background:#000;overflow:hidden;transform:none;filter:none}'
    + 'html.idt3d #idt-buehne>:not(#idt3d){display:none!important}'
    + 'html:not(.idt3d) #idt3d{display:none}';
  function stilRein() { if (document.getElementById('idt3d-stil')) return; var st = document.createElement('style'); st.id = 'idt3d-stil'; st.textContent = CSS; document.head.appendChild(st); }

  /** @param {any} grund */
  function aufgeben(grund) {
    if (tot) return;
    console.warn('Identitaeter-Buehne in 3D aus:', grund); tot = true; html.classList.remove('idt3d'); W.idt3dAn = false; W.idt3dStatus = 'aus';
    if (wrap) wrap.remove(); if (buehne) { try { buehne.aufraeumen(); } catch (e) { /* Kontext schon weg */ } } buehne = null; W.idt3dBuehne = null;
  }
  function tonquelle() { try { var o = /** @type {any} */ (window.opener); return !o ? null : o.idtTonquelle ? o.idtTonquelle() : o.juryTonquelle ? o.juryTonquelle() : null; } catch (e) { return null; } }
  /** Moderator: Huellkurve und Klang einer Aufnahme aus dem Hauptfenster. Ohne Aufnahme null, dann kommt er nicht.
   *  @param {string} was @param {string} key */
  function vomHost(was, key) { try { var o = /** @type {any} */ (window.opener); return o && o[was] ? o[was](key) : null; } catch (e) { return null; } }
  function mass() { var px = Math.min(window.devicePixelRatio || 1, 2), w = Math.max(320, innerWidth), h = Math.max(180, innerHeight), f = Math.min(px, (knapp ? 1280 : BREIT[stufe]) / w) / KLEIN[stufe]; return [Math.round(w * f), Math.round(h * f)]; }
  function groesse() { if (!buehne) return; var m = mass(); buehne.stufe(stufe, m[0], m[1]); zeiten = []; ab = performance.now() + 1500; }
  /** @param {string} datei @param {() => void} dann @param {() => void} [sonst] */
  function skript(datei, dann, sonst) { var s = document.createElement('script'); s.src = new URL(datei, hier).href; s.onload = dann; s.onerror = sonst || dann; document.head.appendChild(s); }

  function laden() {
    if (laedt || tot) return; laedt = true; stilRein();
    /* Die Aufnahmen: im Hauptfenster sind sie nach dem Entpacken weg, hier kommen sie frisch. */
    skript('../vendor/klang.js', function () {});
    skript('../vendor/idt3d.js', function () {
      if (tot) return;
      var warte = W.IdtBuehne && W.IdtBuehne.schriften ? W.IdtBuehne.schriften(new URL('../vendor/fonts/files/', hier).href) : Promise.reject(new Error('Buendel unvollstaendig'));
      Promise.race([warte, new Promise(function (ok) { setTimeout(ok, 4000); })]).then(bauen).catch(function (e) { aufgeben(e && e.message); });
    }, function () { aufgeben('Skript nicht geladen'); });
  }
  function bauen() {
    if (tot) return;
    wrap = document.createElement('div'); wrap.id = 'idt3d'; wrap.setAttribute('data-nur-beamer', ''); wrap.setAttribute('aria-hidden', 'true');
    var canvas = document.createElement('canvas'); wrap.appendChild(canvas);
    canvas.addEventListener('webglcontextlost', function () { if (!tot) aufgeben('Grafikkontext verloren'); });
    var m = mass(), b = new W.IdtBuehne(canvas, wrap, m[0], m[1], { ton: tonquelle, klang: function () { return W.KLANG || null; },
      huelle: function (/** @type {string} */ k) { return vomHost('idtStimmhuelle', k); }, datei: function (/** @type {string} */ k) { return vomHost('idtKlangdatei', k); } });
    return b.bereit(stufe).then(function () { if (tot) { b.aufraeumen(); return; } buehne = b; W.idt3dBuehne = b; W.idt3dStatus = 'da'; stand = ''; groesse(); /* Fenster inzwischen gross gezogen? Jetzt umstellen, nicht beim Auftakt */ schau(); });
  }

  /* Was der Spiegel gebracht hat. */
  function schau() {
    if (tot) return;
    var b = document.getElementById('idt-buehne'), sch = document.getElementById('idt-screen'), an = !!(b && sch && sch.classList.contains('active') && b.dataset.spiel);
    /* Schon waehrend der Einrichtung bauen, nicht erst mitten im Auftritt. */
    if (!laedt && (an || document.querySelector('#idt-setup-screen.active, .game-intro-sign[data-idt]'))) laden();
    if (!buehne || !wrap) return;
    if (!an || !b) { if (zieht) { zieht = false; html.classList.remove('idt3d'); W.idt3dAn = false; stand = ''; buehne.pause(); } return; }
    if (wrap.parentNode !== b) b.appendChild(wrap);
    if (!zieht) { zieht = true; stilRein(); html.classList.add('idt3d'); W.idt3dAn = true; groesse(); }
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
    var s = zeiten.slice().sort(function (x, y) { return x - y; }), mitte = s[s.length >> 1], i = STUFEN.indexOf(stufe); zeiten = []; ab = t;
    if (mitte <= (i < 2 ? 24 : 42)) { lahm = 0; return; }
    if (++lahm < 2) return; lahm = 0;   // ein einzelner Haenger zaehlt nicht
    if (i < 2) { stufe = mitte > 50 ? 'spar' : STUFEN[i + 1]; merk(stufe); groesse(); }
    else if (!knapp) { knapp = true; groesse(); }   // danach bleibt es dabei: lieber weniger Bilder als Matsch oder die gezeichnete Buehne
  }
  /** @type {any} */ var gr; window.addEventListener('resize', function () { clearTimeout(gr); gr = setTimeout(groesse, 250); });

  var faellig = false;
  new MutationObserver(function () { if (!faellig) { faellig = true; requestAnimationFrame(function () { faellig = false; schau(); }); } })
    .observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'data-spiel'] });
  schau();
})();
