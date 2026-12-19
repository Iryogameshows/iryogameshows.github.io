/* KRONENJAGD · Bewegung auf dem Brett - Host-Seite (Prototyp).

   Diese Datei schreibt NUR Klassen und CSS-Variablen. Gerechnet wird je
   Ereignis einmal (Feldmitte, Kameraziel, Muenzbahn), nie je Frame - so
   kommt alles ueber den Spiegel auf den Beamer (BAUPLAN 4.8), und der
   Beamer spielt die Bewegung selbst.

   Beim Einbau in js/kronenjagd.js: Element-Zugriffe ueber die Helfer aus
   core.js (fieldEl, setClass, setHtml ...), Namen escapen (escapeHtml).
   Hier im Prototyp roh, damit die Datei allein laeuft.

   Klassisches Skript, alles unter window.KJBrett. */
(function () {
  'use strict';

  var FELDER = 32, SPALTEN = 10, ZEILEN = 8;
  var SCHRITT_MS = 340;          // = --schritt in anim.css
  var LUECKE_MS = 90;            // display:none-Luecke, damit der Spiegel sie sieht (>= 2 Frames)
  var MUENZ_MS = 800;            // = --mdauer
  var KRONE = '<svg viewBox="0 0 48 40" aria-hidden="true"><path fill="currentColor" d="M4 34 1 9l12 10L24 2l11 17L47 9l-3 25z"/><rect fill="currentColor" x="4" y="35" width="40" height="5" rx="1.5"/></svg>';

  var B = {};                    // DOM-Bezug: buehne, kamera, brett, leiste, wbank, figuren[], zeilen[], krone
  var S = { spieler: [], krone: 0, kamera: null, pause: false };
  var naechsterHop = {};         // je Spieler: 'a' oder 'b'
  var naechsterPuls = {};
  var kronePaar = 'a';

  function ruhig() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
  function F(n) { return (Math.round(n * 100) / 100).toString(); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function warte(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  /* Klassenpaar wechseln: entfernt -a und -b, setzt das naechste. Ein neuer
     Name startet die Animation neu - auch im Spiegel, der nur Attribute
     abgleicht. */
  function paar(el, stamm, merker, key) {
    var n = merker[key] === 'a' ? 'b' : 'a';
    merker[key] = n;
    el.classList.remove(stamm + '-a', stamm + '-b');
    el.classList.add(stamm + '-' + n);
  }

  /* Feld i -> Mitte in % des Bretts. Rundkurs im Uhrzeigersinn ab oben links. */
  function feldPunkt(i) {
    i = ((i % FELDER) + FELDER) % FELDER;
    var c, r;
    if (i < 10) { c = i; r = 0; }
    else if (i < 16) { c = 9; r = i - 9; }
    else if (i < 26) { c = 25 - i; r = 7; }
    else { c = 0; r = 32 - i; }
    return { x: (c + .5) / SPALTEN * 100, y: (r + .5) / ZEILEN * 100 };
  }

  /* Punkt im Brett (%) -> Punkt auf der Buehne (cqw/cqh), mit Kamera. Fuer die
     Muenzbahn, die ausserhalb der Kamera fliegt. Rahmenmasse wie anim.css. */
  var RAHMEN = { l: 1.4, t: 3, w: 71, h: 94 };
  function aufBuehne(p) {
    var k = S.kamera && !ruhig() ? S.kamera : { x: 50, y: 50, z: 1 };
    var bx = 50 + k.z * (p.x - k.x), by = 50 + k.z * (p.y - k.y);
    return { x: RAHMEN.l + bx / 100 * RAHMEN.w, y: RAHMEN.t + by / 100 * RAHMEN.h };
  }
  /* Muenz-Symbol der Leistenzeile (cqw/cqh). Die Leiste hat 8 gleiche Zeilen. */
  function leistenPunkt(s) {
    var hoehe = (94 - 7) / 8;                         // 8 Zeilen, 7 Luecken a 1cqh
    return { x: 74.2 + 24.4 - 9.5, y: 3 + s * (hoehe + 1) + hoehe / 2 };
  }

  /* ── Aufbau (einmal) ──────────────────────────────────────────────────── */
  function aufbauen(wurzel, spieler, typen) {
    S.spieler = spieler.map(function (p, i) { return { name: p.name, feld: p.feld || 0, muenzen: p.muenzen || 0, kronen: p.kronen || 0, farbe: 'var(--kj-p' + i + ')', hell: i === 3 }; });
    var felder = '';
    for (var i = 0; i < FELDER; i++) {
      var p = feldPunkt(i);
      felder += '<div class="kj-feld" data-typ="' + (typen[i] || '') + '" style="--x:' + F(p.x) + '%;--y:' + F(p.y) + '%">' + (i === 0 ? 'Start' : '') + '</div>';
    }
    /* Feste Plaetze: 8 Figuren, 8 Zeilen, 8 Wuerfel - auch bei weniger
       Spielern (die uebrigen hidden). Der Spiegel vergleicht nach Position. */
    var figuren = '', zeilen = '', wuerfel = '';
    for (var s = 0; s < 8; s++) {
      var sp = S.spieler[s];
      var farbe = 'var(--kj-p' + s + ')';
      figuren += '<div class="kj-figur" data-s="' + s + '" style="--farbe:' + farbe + '"' + (sp ? '' : ' hidden') + '><i class="kj-ring"></i><i class="kj-schatten"></i><b class="kj-koerper"></b></div>';
      zeilen += '<div class="kj-zeile" data-s="' + s + '" style="--farbe:' + farbe + '"' + (sp ? '' : ' hidden') + '>'
        + '<i class="kj-punkt"></i><span class="kj-name">' + (sp ? esc(sp.name) : '') + '</span>'
        + '<span class="kj-wert"><i class="kj-ico-muenze"></i><span class="kj-zahl" style="--zahl:' + (sp ? sp.muenzen : 0) + '">' + (sp ? sp.muenzen : 0) + '</span></span>'
        + '<span class="kj-wert"><i class="kj-ico-krone">' + KRONE + '</i><span class="kj-zahl" style="--zahl:' + (sp ? sp.kronen : 0) + '">' + (sp ? sp.kronen : 0) + '</span></span>'
        + '</div>';
      wuerfel += '<div class="kj-wurf' + (s === 3 ? ' hell' : '') + '" data-s="' + s + '" style="--farbe:' + farbe + '"' + (sp ? '' : ' hidden') + '>'
        + '<div class="kj-wbahn"><div class="kj-wuerfel"><i class="f1"></i><i class="f2"></i><i class="f3"></i><i class="f4"></i><i class="f5"></i><i class="f6"></i></div></div>'
        + '<i class="kj-wschatten"></i><b class="kj-wzahl"></b><span class="kj-wname">' + (sp ? esc(sp.name) : '') + '</span></div>';
    }
    wurzel.innerHTML =
      '<div class="kj-buehne">'
      + '<div class="kj-rahmen"><div class="kj-kamera"><div class="kj-brett">'
      + '<div class="kj-brett-mitte"><div>Kronenjagd<small>Runde 4 von 12</small></div></div>'
      + felder + figuren
      + '<div class="kj-krone"><i class="kj-kfeld"></i><i class="kj-kwelle"></i><b class="kj-ksym">' + KRONE + '</b></div>'
      + '</div></div></div>'
      + '<div class="kj-leiste">' + zeilen + '</div>'
      + '<div class="kj-wbank" style="--anzahl:' + S.spieler.length + '">' + wuerfel + '</div>'
      + '</div>';
    B.buehne = wurzel.querySelector('.kj-buehne');
    B.kamera = wurzel.querySelector('.kj-kamera');
    B.brett = wurzel.querySelector('.kj-brett');
    B.leiste = wurzel.querySelector('.kj-leiste');
    B.wbank = wurzel.querySelector('.kj-wbank');
    B.krone = wurzel.querySelector('.kj-krone');
    B.figuren = [].slice.call(wurzel.querySelectorAll('.kj-figur'));
    B.zeilen = [].slice.call(wurzel.querySelectorAll('.kj-zeile'));
    B.wuerfel = [].slice.call(wurzel.querySelectorAll('.kj-wurf'));
    figurenStellen();
    kroneSetzen(S.krone);
  }

  /* ── Figuren: Position + Ausweichen ───────────────────────────────────
     Je Feld zaehlen, wer dort steht; --k = Platz, --n = Anzahl. CSS stellt
     sie im Kreis auf und gleitet bei jeder Aenderung hinueber. Die
     Reihenfolge auf dem Feld ist stabil (Spielernummer), sonst tauschten
     Figuren bei jedem Zug ihre Plaetze. */
  function figurenStellen(ausser) {
    var proFeld = {};
    S.spieler.forEach(function (sp, s) { (proFeld[sp.feld] = proFeld[sp.feld] || []).push(s); });
    S.spieler.forEach(function (sp, s) {
      var el = B.figuren[s], liste = proFeld[sp.feld], p = feldPunkt(sp.feld);
      el.style.setProperty('--k', String(liste.indexOf(s)));
      el.style.setProperty('--n', String(liste.length));
      if (s !== ausser) { el.style.setProperty('--x', F(p.x) + '%'); el.style.setProperty('--y', F(p.y) + '%'); }
    });
  }

  /* ── Laufen: Feld fuer Feld ───────────────────────────────────────────
     Je Feld EIN Schreibvorgang (--x/--y + hop-a/-b) = ein Spiegeldurchlauf.
     Unterwegs steht die Figur allein (--n 1), damit sie mittig hopst; die
     anderen ruecken schon zusammen, sobald sie das Startfeld verlaesst. */
  async function laufen(s, schritte) {
    var sp = S.spieler[s], el = B.figuren[s];
    if (!sp || !schritte) return;
    var ziel = sp.feld + schritte;
    el.classList.remove('gelandet');
    if (ruhig()) { sp.feld = ((ziel % FELDER) + FELDER) % FELDER; figurenStellen(); return; }
    sp.feld = -1;                                  // vom Feld genommen: die anderen ruecken nach
    figurenStellen(s);
    el.style.setProperty('--k', '0'); el.style.setProperty('--n', '1');
    var richtung = schritte > 0 ? 1 : -1;
    var hier = ziel - schritte;
    for (var i = 0; i < Math.abs(schritte); i++) {
      while (S.pause) await warte(120);
      hier += richtung;
      var p = feldPunkt(hier);
      el.style.setProperty('--x', F(p.x) + '%');
      el.style.setProperty('--y', F(p.y) + '%');
      paar(el, 'hop', naechsterHop, s);
      if (S.kamera && S.kamera.s === s) kamera(s, true);   // Kamera geht mit
      await warte(SCHRITT_MS);
    }
    sp.feld = ((ziel % FELDER) + FELDER) % FELDER;
    el.classList.add('gelandet');
    figurenStellen();                              // jetzt erst ausweichen
    await warte(260);
  }

  /* ── Wuerfel: alle gleichzeitig ───────────────────────────────────────
     Endrotation je Augenzahl + 2-3 Extra-Umdrehungen, zufaellige Neigung
     und Startversatz. Bank aus -> Werte schreiben -> Luecke -> an. */
  var DREH = { 1: [0, 0], 2: [0, -90], 3: [-90, 0], 4: [90, 0], 5: [0, 90], 6: [0, 180] };
  async function wuerfeln(werte) {
    B.wbank.classList.remove('an', 'weg');
    await warte(LUECKE_MS);
    werte.forEach(function (w, s) {
      var el = B.wuerfel[s]; if (!el) return;
      var d = DREH[w], umX = 360 * (2 + Math.floor(Math.random() * 2)), umY = 360 * (1 + Math.floor(Math.random() * 2));
      var st = el.style;
      st.setProperty('--rx', (d[0] + (Math.random() < .5 ? umX : -umX)) + 'deg');
      st.setProperty('--ry', (d[1] + (Math.random() < .5 ? umY : -umY)) + 'deg');
      st.setProperty('--rz', F((Math.random() - .5) * 14) + 'deg');
      st.setProperty('--d', F(Math.random() * .28) + 's');
      st.setProperty('--sx', F((Math.random() - .5) * 18) + 'cqw');
      el.querySelector('.kj-wzahl').textContent = String(w);
    });
    B.wbank.classList.add('an');
    await warte(ruhig() ? 600 : 2300);
  }
  async function wuerfelWeg() {
    B.wbank.classList.add('weg');
    await warte(450);
    B.wbank.classList.remove('an', 'weg');
  }

  /* ── Zahl in der Leiste ───────────────────────────────────────────────
     Schreibt den Endwert; CSS zaehlt hoch. verz = Wartezeit in ms. */
  function zahl(s, art, wert, verz) {
    var z = B.zeilen[s]; if (!z) return;
    var el = z.querySelectorAll('.kj-zahl')[art === 'kronen' ? 1 : 0];
    var alt = S.spieler[s][art];
    S.spieler[s][art] = wert;
    var dauer = Math.min(1.6, .35 + Math.abs(wert - alt) * .08);
    z.style.setProperty('--zverz', F((verz || 0) / 1000) + 's');
    el.style.setProperty('--zdauer', F(dauer) + 's');
    el.style.setProperty('--zahl', String(wert));
    el.textContent = String(wert);
    z.classList.remove('plus-a', 'plus-b', 'minus-a', 'minus-b');
    paar(z, wert >= alt ? 'plus' : 'minus', naechsterPuls, s);
  }

  /* ── Muenzen: vom Feld zur Leiste (oder bei Pech zurueck) ─────────────
     Ein Schwarm, als letztes Kind der Buehne; nach dem Flug als Ganzes weg.
     Die Zahl zaehlt hoch, wenn die erste Muenze ankommt. */
  async function muenzen(s, betrag) {
    var sp = S.spieler[s]; if (!sp || !betrag) return;
    var von = aufBuehne(feldPunkt(sp.feld)), nach = leistenPunkt(s);
    var pech = betrag < 0;
    if (pech) { var t = von; von = nach; nach = t; }
    var n = Math.min(Math.abs(betrag), 12), html = '';
    for (var i = 0; i < n; i++) {
      var streu = (Math.random() - .5) * 3;
      html += '<i class="kj-mz" style="--x0:' + F(von.x + streu) + ';--y0:' + F(von.y + streu) + ';--x1:' + F(nach.x) + ';--y1:' + F(nach.y)
        + ';--d:' + F(i * .07) + 's;--h:' + F(10 + Math.random() * 8) + '"><b><u></u></b></i>';
    }
    var schwarm = document.createElement('div');
    schwarm.className = 'kj-schwarm' + (pech ? ' pech' : '');
    schwarm.innerHTML = html;
    if (!ruhig()) B.buehne.appendChild(schwarm);
    var ankunft = ruhig() ? 0 : MUENZ_MS * .9;
    zahl(s, 'muenzen', Math.max(0, sp.muenzen + betrag), pech ? 0 : ankunft);
    await warte(ruhig() ? 500 : MUENZ_MS + n * 70 + 150);
    schwarm.remove();
  }

  /* ── Kronenfeld springt ─────────────────────────────────────────────── */
  function kroneSetzen(feld) {
    var p = feldPunkt(feld);
    S.krone = feld;
    B.krone.style.setProperty('--x', F(p.x) + '%');
    B.krone.style.setProperty('--y', F(p.y) + '%');
  }
  async function kroneSpringt(feld) {
    kroneSetzen(feld);
    var m = { k: kronePaar }; paar(B.krone, 'springt', m, 'k'); kronePaar = m.k;
    await warte(ruhig() ? 300 : 1900);
  }

  /* ── Kamera ───────────────────────────────────────────────────────────
     Fokus auf Spieler s (oder null = ganzes Brett). Der Punkt wird geklemmt,
     damit nie ueber den Rand gezeigt wird: bei Zoom z darf der Mittelpunkt
     nur zwischen 50/z und 100-50/z liegen. */
  function kamera(s, mit) {
    var z = 1.75;
    if (s == null) {
      S.kamera = null;
      B.kamera.style.setProperty('--kz', '1'); B.kamera.style.setProperty('--kx', '50'); B.kamera.style.setProperty('--ky', '50');
      B.buehne.classList.remove('fokus');
      B.figuren.forEach(function (f) { f.classList.remove('aktiv'); });
      B.zeilen.forEach(function (f) { f.classList.remove('aktiv'); });
      return;
    }
    var el = B.figuren[s];
    var x = parseFloat(el.style.getPropertyValue('--x')), y = parseFloat(el.style.getPropertyValue('--y'));
    var rand = 50 / z;
    x = Math.min(100 - rand, Math.max(rand, x)); y = Math.min(100 - rand, Math.max(rand, y));
    S.kamera = { s: s, x: x, y: y, z: z };
    var st = B.kamera.style;
    st.setProperty('--kz', String(z)); st.setProperty('--kx', F(x)); st.setProperty('--ky', F(y));
    st.setProperty('--kdauer', mit ? (SCHRITT_MS / 1000 * 1.6) + 's' : '1.1s');
    if (!mit) {
      B.buehne.classList.add('fokus');
      B.figuren.forEach(function (f, i) { f.classList.toggle('aktiv', i === s); });
      B.zeilen.forEach(function (f, i) { f.classList.toggle('aktiv', i === s); });
    }
  }

  function pause(an) { S.pause = !!an; B.buehne.classList.toggle('pause', S.pause); }

  window.KJBrett = {
    aufbauen: aufbauen, laufen: laufen, wuerfeln: wuerfeln, wuerfelWeg: wuerfelWeg,
    muenzen: muenzen, zahl: zahl, kroneSpringt: kroneSpringt, kamera: kamera, pause: pause,
    figurenStellen: figurenStellen, feldPunkt: feldPunkt, zustand: S, warte: warte,
    SCHRITT_MS: SCHRITT_MS
  };
})();
