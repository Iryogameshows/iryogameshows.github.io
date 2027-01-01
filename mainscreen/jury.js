/* Die 3D-Buehne von „Die Jury spinnt", vom Beamerfenster SELBST gespielt.

   Ueber den Spiegel kaeme sie nie an (BAUPLAN 4.8: WebGL ist kein Markup).
   Das Hauptfenster schreibt den Spielstand als data-spiel an #jury-buehne
   (juryRender in js/jury.js), der Spiegel bringt ihn her, hier wird gespielt
   (vendor/jury3d.js, gebaut aus tools/jury3d/). Der Ton laeuft im
   AudioContext des Hauptfensters: dort hat der Host geklickt, hier nie, und
   ohne Klick bleibt ein Browserfenster stumm.

   Rueckfall ist die CSS-Buehne, die der Spiegel ohnehin mitbringt. Sie
   bleibt stehen, wenn es kein WebGL gibt oder „Bewegung reduzieren" an ist. Die Klasse
   jury3d am <html> schaltet um (Regeln in styles.css).

   Stufe: startet auf „hoch" und geht herunter, bis es fluessig ist; gemerkt
   in localStorage.jury3dStufe. „fest:mittel" haelt eine Stufe fest,
   „aus" schaltet die 3D-Buehne ab. Beim naechsten Oeffnen geht es eine Stufe hoeher los: eine Last von gestern
   soll nicht fuer immer das Bild verschlechtern.
   Zu langsam ist kein Grund mehr, auf die gezeichnete Buehne zu fallen (David, 31.12.2026: mitten im Intro stand ploetzlich die alte
   2D-Fassung). Geht der Grafikkontext verloren, baut sich die Buehne neu auf.
   BREIT: so viele Punkte rechnet jede Stufe an einem 1920er Beamer. Untergrenze (David, 01.01.2027: „dass es die Auflösung massivst auseinander nimmt“): nie unter 1280 Punkte Breite. Gemessen bringt Kleinerrechnen darunter fast nichts,
   der groesste Teil der Arbeit haengt nicht an der Aufloesung. */
(function () {
  'use strict';
  var html = document.documentElement, STUFEN = ['hoch', 'mittel', 'spar'], BREIT = { hoch: 1920, mittel: 1632, spar: 1440 }, KLEIN = { hoch: 1, mittel: .8, spar: .66 } /* so viel nimmt guete() in tools/jury3d/szene.mjs selbst weg */, hier = document.currentScript.src;
  var spiel = null, wrap = null, canvas = null, laedt = false, tot = false, stand = '', stufe = 'hoch', fest = false, letzt = 0, zeiten = [], ab = 0, laeuft = false, knapp = false, lahm = 0, versuche = 0, zuletztNeu = 0;

  function merk(v) { try { if (v === undefined) return localStorage.getItem('jury3dStufe') || ''; localStorage.setItem('jury3dStufe', v); } catch (e) {} return ''; }
  var g = merk();
  /* 'laedt' | 'da' | 'aus': das Hauptfenster fragt, ob es das Intro zeigen kann (juryIntroBereit) */
  window.jury3dStatus = 'aus';
  if (g === 'aus' || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  window.jury3dStatus = 'laedt';
  if (g.indexOf('fest:') === 0) { fest = true; g = g.slice(5); }
  if (STUFEN.indexOf(g) >= 0) stufe = fest ? g : STUFEN[Math.max(0, STUFEN.indexOf(g) - 1)];

  function aufgeben(grund) {
    console.warn('Jury-Buehne in 3D aus:', grund); tot = true; filmTonAus(); html.classList.remove('jury3d'); window.jury3dAn = false; window.jury3dStatus = 'aus';
    if (wrap) wrap.remove(); if (spiel) { try { spiel.stumm = true; spiel.beginne(); spiel.b.r.dispose(); } catch (e) {} } spiel = null;
  }
  /* Kontext weg oder ein Bild geplatzt: neue Leinwand, neue Buehne, derselbe Spielstand. Die Klasse jury3d bleibt an, dazwischen ist es schwarz. */
  function neuAuf(grund) {
    if (tot) return; var n = performance.now(); if (n - zuletztNeu > 60000) versuche = 0; zuletztNeu = n;
    if (++versuche > 4) { aufgeben(grund); return; }
    console.warn('Jury-Buehne baut sich neu auf:', grund); var alt = spiel, w = wrap; filmTonAus(); spiel = null; wrap = null; window.jury3dSpiel = null; stand = ''; window.jury3dStatus = 'laedt';
    if (alt) { try { alt.stumm = true; alt.beginne(); alt.b.r.dispose(); } catch (e) {} } if (w) w.remove();
    setTimeout(bauen, 400 * versuche);
  }
  function tonquelle() { try { return window.opener && window.opener.juryTonquelle ? window.opener.juryTonquelle() : null; } catch (e) { return null; } }
  function mass() { var px = Math.min(window.devicePixelRatio || 1, 2), w = Math.max(320, innerWidth), h = Math.max(180, innerHeight), f = Math.min(px, (knapp ? 1280 : BREIT[stufe]) / w) / KLEIN[stufe]; return [Math.round(w * f), Math.round(h * f)]; }
  function groesse() { if (!spiel) return; var m = mass(); spiel.b.guete(stufe, m[0], m[1]); breit(); zeiten = []; ab = performance.now() + 500; }
  /* Schmaler als 16:9: Bildwinkel aufziehen, sonst fehlen links und rechts Puppen. */
  function breit() { var k = spiel.b.k, a = innerWidth / innerHeight; spiel.zoom = a < 16 / 9 ? a / (16 / 9) : 1; k.zoom = spiel.zoom; k.updateProjectionMatrix(); }

  function laden() {
    if (laedt || tot) return; laedt = true; kellerLaden();
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = new URL('../vendor/fonts/permanent-marker_patrick-hand-ace58c.css', hier).href; document.head.appendChild(l);
    var s = document.createElement('script'); s.src = new URL('../vendor/jury3d.js', hier).href; s.onerror = function () { aufgeben('Skript nicht geladen'); };
    s.onload = function () {
      var schrift = new Promise(function (ok) { l.onload = ok; if (l.sheet) ok(); setTimeout(ok, 3000); }).then(function () { return document.fonts.load("40px 'Permanent Marker'", 'AÖ'); }).catch(function () {});
      schrift.then(function () { setTimeout(bauen, 60); });
    };
    document.head.appendChild(s);
  }
  function bauen() {
    if (tot || spiel) return;
    try {
      wrap = document.createElement('div'); wrap.id = 'jury3d'; wrap.setAttribute('data-nur-beamer', ''); canvas = document.createElement('canvas'); wrap.appendChild(canvas);
      canvas.addEventListener('webglcontextlost', function () { if (canvas === this) neuAuf('Grafikkontext verloren'); });
      var m = mass(); spiel = new window.JuryBuehne(canvas, m[0], m[1], tonquelle); groesse(); window.jury3dSpiel = spiel;
      /* Stimme zum Intro kommt aus dem Hauptfenster; solange es keine gibt, stehen Untertitel im Bild */
      spiel.stimme = function () { try { return window.opener && window.opener.juryStimmeBuffer ? window.opener.juryStimmeBuffer() : null; } catch (e) { return null; } };
      var ut = document.createElement('div'); ut.className = 'jury-ut'; wrap.appendChild(ut);
      spiel.untertitel = function (text, nur) { if (text ? !spiel.stimme() : !nur || ut.textContent === nur) ut.textContent = text; };
      /* Untertitel zu den Ansagen: der Text kommt im Spielstand mit, solange es keine Stimme gibt */
      spiel.ansagetext = function (text) { ut.textContent = text; };
      /* Mundbewegung und Klopfen aufs Mikrofon fuer die Moderatorpuppe */
      spiel.stimmhuelle = function (key) { try { return window.opener && window.opener.juryStimmhuelle ? window.opener.juryStimmhuelle(key) : null; } catch (e) { return null; } };
      spiel.klangdatei = function (key) { try { return window.opener && window.opener.juryKlangdatei ? window.opener.juryKlangdatei(key) : null; } catch (e) { return null; } };
      window.jury3dStatus = 'da'; schau();
    } catch (e) { neuAuf(e && e.message); }
  }

  /* Was der Spiegel gebracht hat. */
  function schau() {
    if (tot) return;
    var b = document.getElementById('jury-buehne'), sch = document.getElementById('jury-screen'), an = !!(b && sch && sch.classList.contains('active') && b.dataset.spiel);
    /* Bauen dauert ein, zwei Sekunden und haelt dabei auch das Hauptfenster an: deshalb schon,
       waehrend die Einrichtung oder eine Anleitungstafel steht, nicht erst mitten im Auftritt. */
    if (!laedt && (an || document.querySelector('#jury-setup-screen.active, .tut-overlay .jury-tut-reihe, .game-intro-sign[data-jury]'))) laden();
    if (!spiel) return;
    if (!an) { if (html.classList.contains('jury3d')) { html.classList.remove('jury3d'); window.jury3dAn = false; spiel.alt = null; spiel.b.auf.x = 0; stand = ''; filmTonAus(); spiel.beginne(); } return; }
    if (wrap.parentNode !== b) b.appendChild(wrap);
    html.classList.add('jury3d'); window.jury3dAn = true;
    if (b.dataset.spiel !== stand) { stand = b.dataset.spiel; try { var s = JSON.parse(stand); if (s.phase === 'intro') filmStart(s); else { filmTonAus(); spiel.setze(s); } if (s.phase === 'entlarvung' && s.weg) verdecken(b); } catch (e) { neuAuf(e && e.stack); return; } }
    if (!laeuft) { laeuft = true; letzt = 0; ab = performance.now() + 900; zeiten = []; requestAnimationFrame(bild); }
  }
  /* Die Regel erst zeigen, wenn die Puppe weg ist (1,3 s, p_entlarvung in spiel.mjs). */
  function verdecken(b) { b.querySelectorAll('.jury-blatt > :not(.jury-klein)').forEach(function (e) { e.animate([{ opacity: 0 }, { opacity: 0, offset: .99 }, { opacity: 1 }], 1350); }); }
  /* ── Ton des Intros ── Stimme und Geraeusche laufen hier als zwei fertige Aufnahmen, nicht mehr als tausend einzelne Klaenge in Echtzeit: auf einem
     schwachen Rechner kam sonst kurz Ton und dann nichts mehr (David, 31.12.2026). Die Geraeusche sind einmal
     vorgerechnet (vendor/stimme/jury-intro-keller.mp3, die Tonliste aus tools/jury3d/intro.mjs; wer den Film aendert, rechnet sie neu). Alle 250 ms wird nachgesehen: spaeter freigegebener, spaeter geladener oder haengengebliebener Ton setzt an der richtigen Stelle ein. */
  var film = null, keller = null;
  function kellerLaden() { var O = window.OfflineAudioContext; if (keller || !O) return; fetch(new URL('../vendor/stimme/jury-intro-keller.mp3?v=1', hier).href).then(function (a) { return a.ok ? a.arrayBuffer() : Promise.reject(new Error('HTTP ' + a.status)); }).then(function (a) { return new O(1, 1, 48000).decodeAudioData(a); }).then(function (x) { keller = x; }).catch(function (e) { console.warn('Jury-Buehne: Geraeusche', e && e.message); }); }
  function filmTonAus() {
    if (!film) return; var f = film; film = null; clearInterval(f.uhr);
    ['stimme', 'keller'].forEach(function (k) { var q = f[k]; if (q) { try { q.v.gain.setTargetAtTime(0, q.c.currentTime, .05); q.q.stop(q.c.currentTime + .4); } catch (e) {} } });
  }
  function filmSpielen(k, buf, laut) {
    var c = tonquelle(), q = film[k], da = (performance.now() - spiel.uhr0) / 1000; if (!c || c.state !== 'running' || !buf || da < 0 || da > buf.duration - .2) return;
    if (q && q.c === c && Math.abs(c.currentTime - q.ab - da) < .7) return;   // laeuft und ist auf der Zeit
    if (q) { try { q.q.stop(); } catch (e) {} }
    var s = c.createBufferSource(), v = c.createGain(); s.buffer = buf; s.connect(v); v.connect(c.destination); v.gain.setValueAtTime(0, c.currentTime); v.gain.linearRampToValueAtTime(laut, c.currentTime + .06); s.start(c.currentTime, da); film[k] = { q: s, v: v, c: c, ab: c.currentTime - da };
  }
  function filmTakt() { if (!film || !spiel || !spiel.s || spiel.s.phase !== 'intro') { filmTonAus(); return; } filmSpielen('stimme', spiel.stimme(), 1); filmSpielen('keller', keller, .62); }
  function filmStart(s) {
    filmTonAus(); s.start = Date.now();   // sonst springt der Film nach vier Sekunden Verzug ans Ende (p_intro in tools/jury3d/intro.mjs)
    var st = spiel.stimme; spiel.quelle = function () { return null; }; spiel.stimme = function () { return null; };   // die Szene selbst plant nichts mehr ein
    try { spiel.setze(s); } finally { spiel.quelle = tonquelle; spiel.stimme = st; }
    film = { uhr: setInterval(filmTakt, 250) }; window.juryFilmTon = film; filmTakt();
  }
  function bild(t) {
    if (!spiel || !html.classList.contains('jury3d')) { laeuft = false; return; }
    requestAnimationFrame(bild);
    /* Schwacher Rechner: hoechstens 30 Bilder je Sekunde. Ohne Luft dazwischen setzt der Ton aus (David, 31.12.2026) */
    if (stufe !== 'hoch' && letzt && t - letzt < 30) return;
    var d = letzt ? t - letzt : 16; letzt = t;
    try { spiel.bild(Math.min(d, 116) / 1000); } catch (e) { laeuft = false; neuAuf(e && e.stack); return; }
    if (fest || t < ab || d > 1000) return;   // d > 1000: Fenster war verdeckt
    zeiten.push(d); if (zeiten.length < 24 && t < ab + 1200) return;
    var s = zeiten.slice().sort(function (x, y) { return x - y; }), mitte = s[s.length >> 1], i = STUFEN.indexOf(stufe); zeiten = []; ab = t;
    if (mitte <= (stufe === 'hoch' ? 24 : 42)) { lahm = 0; return; }
    if (++lahm < 2) return; lahm = 0;   // ein einzelner Haenger (Nachladen, neue Szene) zaehlt nicht
    if (i < 2) { stufe = mitte > 60 ? 'spar' : STUFEN[i + 1]; merk(stufe); groesse(); }
    else if (!knapp) { knapp = true; console.warn('Jury-Buehne rechnet mit 1280 Punkten,', Math.round(1000 / mitte), 'Bilder je Sekunde'); groesse(); }
  }
  var gr; window.addEventListener('resize', function () { clearTimeout(gr); gr = setTimeout(groesse, 250); });

  var faellig = false;
  new MutationObserver(function () { if (!faellig) { faellig = true; requestAnimationFrame(function () { faellig = false; schau(); }); } })
    .observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'data-spiel'] });
  schau();
})();
