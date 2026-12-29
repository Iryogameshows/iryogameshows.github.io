/* „Nicht mein Koffer!" am Beamer: die Gepaeckhalle. Geladen und gefuettert von mainscreen/kof.js.

   Alles ist ein einziger 2D-Canvas: fotografierte Kulissen (vendor/koffer/halle), davor Koffer, Klapptafel und
   Schrift; das Roentgenbild rechnet KofRoentgen auf der Grafikkarte und wird als Bild hineingelegt.

   Aufgeteilt: hier liegen Laden, Bausteine (Schrift, Klapptafel, Koffer, Roentgenbild), Finale und der Fahrplan des Films;
   Lobby, Runden, Zwischenstand und die Filmszenen stehen in kof-halle.js.

   Warum so:
   - Jede Szene ist eine Funktion der Zeit seit Beginn des Schritts (e, Sekunden). Nach F5 oder mitten in einer Szene
     steht deshalb sofort das richtige Bild da, ohne nachzuholen. Ausnahme ist die Klapptafel: sie merkt sich, was auf
     ihr stand, und klappt nur um, was sich aendert.
   - Gerechnet wird in 1920 x 1080 (B, H), der Canvas darf kleiner sein.
   - Verrat: hier steht nichts, was nicht in data-spiel steht. Vor dem Schritt 'auf' gibt es keine Loesung.
   - Toene nur aus vendor/klang.js, langsamer oder schneller abgespielt. Keine Melodien, keine Trommeln. */
(function () {
  'use strict';
  var W = /** @type {any} */ (window), B = 1920, H = 1080, PI = Math.PI;
  var klemm = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t, glatt = (a, b, x) => { const t = klemm((x - a) / (b - a)); return t * t * (3 - 2 * t); }, raus = t => 1 - Math.pow(1 - klemm(t), 3), rein = t => Math.pow(klemm(t), 2), hash = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
  /* Aufschlagen: kommt gross an, federt kurz nach */ var schlag = t => t <= 0 ? 0 : t >= 1 ? 1 : 1 + Math.pow(1 - t, 3) * 1.6 * Math.cos(t * 9);
  var F = { creme: '#ECE7D8', gelb: '#F2B632', rot: '#C4311F', gruen: '#2F9A62', tinte: '#14181C', petrol: '#12303C' };
  var FELD = [-29.6, -12.6, 159.3, 89.6];   // Ausschnitt des grossen Bilds: oben und unten bleibt Platz fuer Schrift
  var SCHRIFT = [['Kof Oswald', 'oswald_v57_TK3IWkUHHAIjg75cFRf3bXL8LICs1_Fv40pKlN4NNSeSASz7FmlWHYg', '200 700'], ['Kof Archivo', 'archivo_v25_k3kPo8UDI-1M0wlSV9XAw6lQkqWY8Q82sLydOxI', '100 900'], ['Kof Mono', 'ibmplexmono_v20_-F6qfjptAgt5VM-kVkqdyU8n3vAOwlBFgg', '600'], ['Kof Caveat', 'caveat_v23_Wnz6HAc5bAfYB2Q7ZjYY', '400 700'], ['Kof Permanent Marker', 'permanentmarker_v16_Fh4uPib9Iyv2ucM6pGQMWimMp004La2Cfw', '400'], ['Kof Patrick Hand', 'patrickhand_v25_LDI1apSQOAYtSuYWp8ZhfYe8XsLL', '400']];
  /* Der Film. Je Zeile eine Szene; die Laengen richten sich nach der Aufnahme oder, ohne sie, nach der Zeichenzahl. */
  /* Davids Aufnahme vom 25.12.2026: hier beginnt jede Filmzeile, genau statt aus den Pausen geraten. Eine andere Laenge = andere Aufnahme, dann wird gesucht. */
  var AUFNAHME = { dauer: 56.396, ab: [0, 2.64, 11.45, 16.13, 25.03, 29.84, 36.01, 38.93, 47.11, 52.96] };
  var FILM = ['Achtung, eine Durchsage.', 'Willkommen am Flughafen. Bitte lassen Sie Ihr Gepäck nie unbeaufsichtigt. Vor allem nicht bei Ihren Freunden.', 'Und so geht\'s: Sie packen einen Koffer. Mit fünf Dingen.', 'Heute verboten ist, was auf der Tafel steht. Einpacken dürfen Sie es trotzdem. Sie dürfen sich nur nicht erwischen lassen.', 'Danach geht der Koffer durchs Röntgen, und alle anderen suchen.', 'Wer das Verbotene findet, tippt drauf. Wer nichts findet, winkt durch.', 'Kommen Sie damit durch, gibt\'s Punkte.', 'Aber Vorsicht: Auch ein sauberer Koffer bringt Punkte, wenn sich alle blamieren.', 'Und irgendwann packt jemand anderes etwas in Ihren Koffer. Dann viel Spaß.', 'Der Dackel in Koffer vier wird gebeten, stillzuhalten.'];
  var L = (id, x, y, dreh, ebene) => ({ id, x, y, dreh, ebene });
  var FILMKOFFER = [L('handtuch', 27, 20, -6, 1), L('foehn', 78, 22, 20, 2), L('gummistiefel', 74, 45, 262, 3), L('wecker', 16, 48, 12, 4), L('dackel', 45, 32, 356, 5)], SAUBER = [L('schuhe', 17, 33, 270, 1), L('gartenschlauch', 55, 32, 180, 2), L('kulturbeutel', 84, 14, 8, 3), L('wecker', 88, 48, -12, 4)];

  /* ── Toene ── */
  class Ton {
    constructor(quelle) { this.quelle = quelle; this.buf = null; this.laedt = false; this.takt = 0; }
    ctx() { let c = null; try { c = this.quelle(); } catch (e) { /* Hauptfenster weg */ } if (!c || c.state !== 'running') return null; if (this.c !== c) { this.c = c; this.buf = null; this.laedt = false; } if (!this.buf && !this.laedt && W.KLANG) { this.laedt = true; const o = {}, l = ['taste', 'schreibglocke', 'klingel', 'klatschen', 'beifall', 'falsch', 'buzzer'].filter(n => W.KLANG[n]); Promise.all(l.map(n => c.decodeAudioData(Uint8Array.from(atob(W.KLANG[n]), z => z.charCodeAt(0)).buffer).then(b => { const d = b.getChannelData(0); let a = 0; while (a < d.length && Math.abs(d[a]) < .02) a++; o[n] = { b, ab: Math.max(0, a / b.sampleRate - .002) }; }).catch(() => {}))).then(() => { if (this.c === c) this.buf = o; }); } return c; }
    spiel(n, { r = 1, g = .5, x = 0, tief = 0, in: t = 0, dauer = 0 } = {}) { const c = this.ctx(); if (!c || !this.buf || !this.buf[n]) return; const q = c.createBufferSource(), v = c.createGain(), p = c.createStereoPanner(), z = c.currentTime + .005 + t; q.buffer = this.buf[n].b; q.playbackRate.value = r; v.gain.value = g; p.pan.value = klemm(x, -1, 1); if (tief) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = tief; q.connect(f); f.connect(v); } else q.connect(v); v.connect(p); p.connect(c.destination); q.start(z, this.buf[n].ab); if (dauer) { v.gain.setValueAtTime(g, z + dauer * .6); v.gain.linearRampToValueAtTime(0, z + dauer); q.stop(z + dauer + .02); } }
    klappe(uhr) { const t = uhr * 1000; if (Math.abs(t - this.takt) < 42) return; this.takt = t; this.spiel('taste', { r: 1.5 + Math.random() * .5, g: .10, x: Math.random() * 1.2 - .6, dauer: .06 }); }
    bums(x = 0, g = .6) { this.spiel('taste', { r: .30, g, x, tief: 1100 }); this.spiel('taste', { r: .5, g: g * .5, x, tief: 2200, in: .012 }); }
    finger(x = 0) { this.spiel('taste', { r: .72, g: .42, x, tief: 2600 }); }
    stempel() { this.spiel('taste', { r: .34, g: .95, tief: 1500 }); this.spiel('taste', { r: .72, g: .4, in: .01 }); }
    rolle(x = 0) { this.spiel('taste', { r: .42 + Math.random() * .06, g: .10, x, tief: 900 }); }
    lamelle(x = .8) { this.spiel('klatschen', { r: .5, g: .16, x, tief: 900, dauer: .4 }); }
    schredder(x = 0) { this.spiel('klatschen', { r: .34, g: .30, x, tief: 1500, dauer: .5 }); this.spiel('taste', { r: .4, g: .4, x, tief: 1600 }); }
    schalter() { this.spiel('taste', { r: 1.35, g: .4 }); this.spiel('taste', { r: .62, g: .24, in: .035 }); }
    klingel() { this.spiel('klingel', { g: .42 }); } glocke() { this.spiel('schreibglocke', { g: .5 }); } falsch() { this.spiel('falsch', { g: .4 }); } beifall(g = .55) { this.spiel('beifall', { g }); } klatschen(g = .35) { this.spiel('klatschen', { g }); }
  }

  class KofBuehne {
    /** @param {HTMLCanvasElement} canvas @param {{ton:() => any, huelle:(key:string) => any, basis:string}} o */
    constructor(canvas, o) { this.c = canvas; this.x = canvas.getContext('2d', { alpha: false, willReadFrequently: false /* ausdruecklich: sonst rechnet Chrome nach dem ersten Auslesen ohne Grafikkarte weiter */ }); this.o = o; this.ton = new Ton(o.ton); this.s = null; this.px = 1; this.bilder = {}; this.klappen = {}; this.uhr = 0; this.lag = {}; this.mini = new Map(); this.puffer = {}; this.fertigSeit = {}; this.e = 0; this.eAlt = -1; this.finger = {}; this.masse = new Map(); this.stelltNach = 0; }
    async bereit() {
      const O = W.KOFFER_ORTE; if (!O || !W.KOFFER_DINGE || typeof KofRoentgen === 'undefined') throw new Error('Material fehlt'); if (!KofRoentgen.gl) throw new Error('kein WebGL');
      const hol = (n, f) => new Promise((ok, no) => { const i = new Image(); i.onload = () => { (i.decode ? i.decode().catch(() => {}) : Promise.resolve()).then(() => { this.bilder[n] = i; ok(); }); }; i.onerror = () => no(new Error('Bild fehlt: ' + f)); i.src = this.o.basis + 'vendor/koffer/halle/' + f; });
      const fam = SCHRIFT.map(([n, d, w]) => new FontFace(n, `url(${this.o.basis}vendor/fonts/files/${d}.woff2)`, { weight: w }).load().then(f => { document.fonts.add(f); }).catch(() => {}));
      await Promise.all([...Object.entries(O.bilder).map(([n, b]) => hol(n, b.datei)), ...O.koffer.map((k, i) => hol('k' + i, k.datei)), ...Object.entries(O.teile).filter(([, t]) => t.datei).map(([n, t]) => hol(n, t.datei))]);
      await Promise.race([Promise.all(fam), new Promise(ok => setTimeout(ok, 4000))]);
      this.bauPuffer(); this.ids = Object.keys(W.KOFFER_DINGE.dinge); this.dingeDa = KofRoentgen.laden(this.ids);
      await Promise.race([KofRoentgen.laden(FILMKOFFER.map(d => d.id)), new Promise(ok => setTimeout(ok, 8000))]);
    }
    bauPuffer() { /* Randabdunklung und Koernung, einmal gerechnet */
      const v = document.createElement('canvas'); v.width = 480; v.height = 270; let g = v.getContext('2d'), r = g.createRadialGradient(240, 130, 90, 240, 135, 285); r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(1, 'rgba(0,0,0,.34)'); g.fillStyle = r; g.fillRect(0, 0, 480, 270); this.puffer.rand = v;
      const n = document.createElement('canvas'); n.width = n.height = 256; g = n.getContext('2d'); const d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const q = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = q; d.data[i + 3] = 13; } g.putImageData(d, 0, 0); this.puffer.korn = n;
      const s = document.createElement('canvas'); s.width = s.height = 256; g = s.getContext('2d'); r = g.createRadialGradient(128, 128, 0, 128, 128, 128); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.35, 'rgba(255,255,255,.42)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 256, 256); this.puffer.schein = s;
      /* Stempelfarbe hat Luecken */ const l = document.createElement('canvas'); l.width = 512; l.height = 256; g = l.getContext('2d'); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(0,0,0,${(.15 + hash(i) * .6).toFixed(2)})`; g.beginPath(); g.arc(hash(i * 3) * 512, hash(i * 5) * 256, .4 + Math.pow(hash(i * 7), 6) * 7, 0, 7); g.fill(); } this.puffer.luecken = l;
    }
    groesse(w, h) { const m = Math.min(w / 16, h / 9), a = Math.round(m * 16), b = Math.round(m * 9); if (this.c.width !== a || this.c.height !== b) { this.c.width = a; this.c.height = b; } this.px = a / B; this.mini.clear(); this.lag = {}; }
    /** @param {any} s Stand aus data-spiel, null = Pause */
    setze(s) { const neu = !this.s || !s || this.s.start !== s.start || this.s.phase !== s.phase || this.s.schritt !== s.schritt; if (s) { s.spieler = Array.isArray(s.spieler) ? s.spieler.filter(p => p && p.uid !== undefined) : []; s.spieler.forEach(p => { p.name = String(p.name || '?'); p.koffer = klemm(Math.round(+p.koffer || 0), 0, 10); }); } this.vor = neu ? this.s : this.vor; this.s = s; if (neu) { this.eAlt = -1; if (s) { const e = this.zeit(); if (e > .6) this.eAlt = e; this.schwung = e > 3; } } if (s && s.eingabe) s.spieler.forEach(p => { if (!p.fertig) delete this.fertigSeit[p.uid]; else if (this.fertigSeit[p.uid] === undefined) { this.fertigSeit[p.uid] = this.uhr; /* Deckel zu */ if (!neu) this.ton.bums(hash(p.koffer) * 1.4 - .7, .4); } }); else this.fertigSeit = {}; }
    jetzt() { return Date.now(); }
    zeit() { return Math.max(0, (this.jetzt() - (+this.s.start || 0)) / 1000); }
    rest() { return this.s.zeitEnde ? Math.max(0, (this.s.zeitEnde - this.jetzt()) / 1000) : -1; }
    lang(v) { return this.s.zeitEnde > this.s.start ? (this.s.zeitEnde - this.s.start) / 1000 : v; }
    person(uid) { return this.s.spieler.find(p => p.uid === uid) || { uid, name: '?', koffer: 10, color: '' }; }
    /** Einmal, wenn die Szene ueber die Stelle T laeuft */
    bei(T, tun) { if (this.eAlt < T && this.e >= T && this.e - T < .4) tun(); }

    /** Ein Bild. dt in Sekunden */
    bild(dt) {
      this.uhr += dt; const x = this.x, s = this.s; x.setTransform(this.px, 0, 0, this.px, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.imageSmoothingQuality = 'high';
      if (!s) { x.fillStyle = '#000'; x.fillRect(0, 0, B, H); return; }
      if (KofRoentgen.vorwaermen(this.ids)) this.waerme = true; const e = this.e = this.zeit(), n = 's_' + s.phase; this.randAus = false;
      (this[n] || this.s_intro).call(this, e, s);
      /* anderer Ort: kurz aus dem Dunkeln, sonst springt das Bild */ if (!this.schwung && e < .3 && (/^(intro|vorschrift|packen|stand|ehrung|schau|done)$/.test(s.phase) || s.phase === 'finale' && (/^(erklaerung|packen)$/.test(s.schritt) || s.schritt === 'debatte' && s.finale && s.finale.runde === 1))) this.dunkel(1 - glatt(0, .28, e));
      if (!this.randAus) x.drawImage(this.puffer.rand, 0, 0, B, H); this.koernung(); this.eAlt = e;
    }
    koernung() { const x = this.x, k = this.puffer.korn; x.save(); x.globalAlpha = .55; const a = Math.floor(this.uhr * 24), ox = -(hash(a) * 256), oy = -(hash(a + 9) * 256); x.fillStyle = this.kornMuster ||= x.createPattern(k, 'repeat'); x.translate(ox, oy); x.fillRect(0, 0, B + 256, H + 256); x.restore(); }

    /* ── Bausteine ── */
    kulisse(n, dunkel = 0) { const x = this.x; x.drawImage(this.bilder[n], 0, 0, B, H); if (dunkel) { x.fillStyle = `rgba(4,7,12,${dunkel})`; x.fillRect(0, 0, B, H); } }
    dunkel(a) { if (a > 0) { this.x.fillStyle = `rgba(4,7,12,${a})`; this.x.fillRect(0, 0, B, H); } }
    /** Schein: farbiges Licht, addiert */
    schein(cx, cy, r, farbe, a) { if (a <= 0) return; const x = this.x; let p = this.lag['s' + farbe]; if (!p) { p = this.lag['s' + farbe] = document.createElement('canvas'); p.width = p.height = 256; const g = p.getContext('2d'); g.drawImage(this.puffer.schein, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = farbe; g.fillRect(0, 0, 256, 256); } x.save(); x.globalCompositeOperation = 'lighter'; x.globalAlpha = klemm(a); x.drawImage(p, cx - r, cy - r, 2 * r, 2 * r); x.restore(); }
    schrift(px, fam = 'Kof Archivo', dick = 700) { return `${dick} ${px.toFixed(1)}px '${fam}', 'Arial Narrow', sans-serif`; }
    breite(t, font) { const k = font + t; let b = this.masse.get(k); if (b === undefined) { this.x.font = font; b = this.x.measureText(t).width; if (this.masse.size > 900) this.masse.clear(); this.masse.set(k, b); } return b; }
    /** Text, bei Bedarf kleiner. Gibt die Breite zurueck. */
    text(t, px, py, gr, { fam, dick, farbe = F.creme, ort = 'left', max = 0, a = 1, schatten = 0 } = {}) { const x = this.x; t = String(t); let b = this.breite(t, this.schrift(100, fam, dick)) * gr / 100; if (max && b > max) { gr *= max / b; b = max; } x.save(); x.globalAlpha *= a; x.font = this.schrift(gr, fam, dick); x.textAlign = /** @type {any} */ (ort); x.textBaseline = 'alphabetic'; if (schatten) { x.fillStyle = `rgba(0,0,0,${schatten})`; x.fillText(t, px + gr * .035, py + gr * .055); } x.fillStyle = farbe; x.fillText(t, px, py); x.restore(); return b; }
    /** Mehrzeilig in ein Feld. Gibt die Hoehe zurueck. */
    absatz(t, px, py, b, h, gr, o = {}) { const w = String(t).split(' '); let z = []; for (;; gr *= .94) { z = []; const font = this.schrift(gr, o.fam, o.dick); for (const q of w) { const l = z[z.length - 1]; if (l !== undefined && this.breite(l + ' ' + q, font) <= b) z[z.length - 1] = l + ' ' + q; else z.push(q); } if ((z.length * gr * 1.16 <= h && z.every(l => this.breite(l, font) <= b)) || gr < 14) break; } z.forEach((l, i) => this.text(l, px + (o.ort === 'center' ? b / 2 : 0), py + gr * (.9 + i * 1.16), gr, o)); return z.length * gr * 1.16; }
    kasten(x0, y0, b, h, r, farbe) { const x = this.x; x.fillStyle = farbe; x.beginPath(); x.roundRect(x0, y0, b, h, r); x.fill(); }
    /** Emailleschild, x/y = Mitte. Gibt die Breite zurueck. */
/* ohne Kasten: grund faerbt die Schrift, der dunkle Rand haelt sie auf Band und Roentgenbild lesbar */
    schild(t, mx, my, gr, { grund = '', max = 600, a = 1, s = 1, dreh = 0 } = {}) { const x = this.x, m = /^#([0-9a-f]{6})$/i.exec(grund), n = m ? parseInt(m[1], 16) : 0, k = [n >> 16, n >> 8 & 255, n & 255], z = Math.min(1.5, 255 / Math.max(1, ...k)), f = !m || Math.max(...k) - Math.min(...k) < 45 ? F.creme : `rgb(${k.map(v => Math.round(v * z)).join(',')})`, fo = q => this.schrift(q, 'Kof Oswald', 600); let q = gr * 1.12, b = this.breite(t, fo(100)) * q / 100; if (b > max) { q *= max / b; b = max; } if (a <= 0 || s <= 0) return b; x.save(); x.globalAlpha *= a; x.translate(mx, my); x.rotate(dreh); x.scale(s, s); x.font = fo(q); x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.lineJoin = 'round'; x.strokeStyle = 'rgba(8,10,12,.40)'; x.lineWidth = q * .32; x.strokeText(t, 0, q * .42); x.strokeStyle = 'rgba(8,10,12,.92)'; x.lineWidth = q * .15; x.strokeText(t, 0, q * .37); x.fillStyle = f; x.fillText(t, 0, q * .37); x.restore(); return b; }

    /* Klapptafel: merkt sich je Feld, was darauf steht. zeilen: [text | {t, gelb}] */
    zeichenNr(c) { const z = this.zNr ||= Object.fromEntries([...W.KOFFER_ORTE.teile.zeichen.zeichen].map((q, i) => [q, i])); return z[c] ?? 0; }
    sauber(t) { return String(t || '').toUpperCase().replace(/ẞ|ß/g, 'SS').replace(/…/g, '...').replace(/[−‐‑]/g, '-').replace(/[’`´]/g, "'").replace(/[ÉÈÊ]/g, 'E').replace(/[ÀÁÂ]/g, 'A').replace(/Ç/g, 'C').replace(/Ñ/g, 'N'); }
    tafel(ort, zeilen) { const o = W.KOFFER_ORTE.bilder[ort].tafel; this.felder(ort, o.map((r, i) => { const z = zeilen[i] || '', t = this.sauber(typeof z === 'string' ? z : z.t), l = [...t].slice(0, r.n), ab = Math.max(0, Math.floor((r.n - l.length) / 2)); return { ...r, y: r.y * H, x: r.x * B, dx: r.dx * B, b: r.b * B, h: r.h * H, z: Array.from({ length: r.n }, (_, j) => l[j - ab] || ' '), gelb: () => typeof z !== 'string' && z.gelb ? 1 : 0 }; }), true); }
    /** reihen: { x, y Mitte der ersten Klappe, dx, b, h, z: Zeichen[], gelb(j), licht? } leer = leere Klappen stehen schon im Bild */
    felder(name, reihen, leer) {
      const T = W.KOFFER_ORTE.teile.zeichen, bild = this.bilder.zeichen, K = this.klappen[name] ||= { f: [], neu: true, key: '' }, x = this.x, [kb, kh] = T.kachel; if (this.tafelZuletzt !== name) { /* andere Halle: faengt leer an */ K.f = []; K.neu = true; this.tafelZuletzt = name; if (this.lag.tafel) this.lag.tafel.key = ''; }
      let geht = 0, wechsel = 0; reihen.forEach((r, i) => r.z.forEach((c, j) => { const n = this.zeichenNr(c) + 100 * r.gelb(j), f = (K.f[i] ||= [])[j] ||= { n: 0, von: 0, ab: -1, zahl: 0, da: -1 }; if (f.n !== n) wechsel++; }));
      reihen.forEach((r, i) => r.z.forEach((c, j) => { const n = this.zeichenNr(c) + 100 * r.gelb(j), f = K.f[i][j]; if (f.n === n) return; if (K.neu && this.schwung) { f.n = f.von = n; f.ab = -1; return; } f.von = f.n; f.n = n; f.zahl = wechsel > 8 ? 2 + Math.floor(hash(i * 31 + j * 7 + n) * 4) : 1; f.ab = this.uhr + (wechsel > 8 ? i * .10 + j * .020 + hash(j * 3 + i) * .05 : 0); })); K.neu = false;
      /* Was still steht, liegt auf einer eigenen Schicht und wird nur beim Wechsel neu gemalt: 340 Klappen einzeln
         kosteten 25 ms je Bild. Darueber kommen nur die, die gerade fallen. */
      const D = .085, src = (n, st) => { const c = n % 100, g = n >= 100 ? 1 : 0; return [(c % T.spalten) * kb, ((g * 5 + st) * T.jeStufe + Math.floor(c / T.spalten)) * kh]; }, h2 = kh / 2, S = this.lag.tafel ||= { c: document.createElement('canvas'), key: '' }, y = S.g ||= S.c.getContext('2d'), key = name + this.px;
      if (S.key !== key) { S.key = key; S.c.width = this.c.width; S.c.height = this.c.height; K.f.forEach(z => z.forEach(f => { f.da = -1; })); }
      y.setTransform(this.px, 0, 0, this.px, 0, 0); y.imageSmoothingQuality = 'high'; const nacht = (g, r, j, px, py) => { if (!r.licht) return; const l = Math.min(1.12, Math.pow(r.licht[j] / T.leer, .45)); if (l < .98) { g.fillStyle = `rgba(6,8,11,${(1 - l).toFixed(2)})`; g.fillRect(px, py, r.b, r.h); } }, faellt = [];
      reihen.forEach((r, i) => r.z.forEach((_, j) => { const f = K.f[i][j], px = r.x + j * r.dx - r.b / 2, py = r.y - r.h / 2; let q = -1; if (f.ab >= 0) { q = (this.uhr - f.ab) / D; if (q >= f.zahl) f.ab = -1; } const steht = f.ab < 0 ? f.n : f.von; if ((f.ab < 0 || q < 0) && f.da !== steht) { f.da = steht; y.clearRect(px - 1, py - 1, r.b + 2, r.h + 2); if (!leer || steht % 100) { const [u, v] = src(steht, 0); y.drawImage(bild, u + 1, v + 1, kb - 2, kh - 2, px, py, r.b, r.h); nacht(y, r, j, px, py); } } if (f.ab >= 0) { geht++; if (q >= 0) faellt.push([r, i, j, f, q, px, py]); } }));
      x.drawImage(S.c, 0, 0, B, H);
      faellt.forEach(([r, i, j, f, q, px, py]) => { const k = Math.floor(q), z = m => m <= 0 ? f.von : m >= f.zahl ? f.n : 1 + Math.floor(hash(m * 13 + j * 5 + i * 17) * 26) + (f.n >= 100 ? 100 : 0), n0 = z(k), n1 = z(k + 1), p = q - k; if (k !== f.k) { f.k = k; this.ton.klappe(this.uhr); } const [u, v] = src(n1, 0), [m, n] = src(n0, 0), st = p < .28 ? 1 : p < .5 ? 2 : p < .74 ? 3 : 4, [c, w] = src(st < 3 ? n0 : n1, st); x.drawImage(bild, u + 1, v + 1, kb - 2, h2 - 1, px, py, r.b, r.h / 2); x.drawImage(bild, m + 1, n + h2, kb - 2, h2 - 1, px, py + r.h / 2, r.b, r.h / 2); x.drawImage(bild, c + 1, w + 1, kb - 2, kh - 2, px, py, r.b, r.h); nacht(x, r, j, px, py); });
      return !geht;
    }

    /** Ein Koffer, stehend. o = { x, y, meter } Anteile der Buehne */
    koffer(art, o, { name = '', s = 1, dreh = 0, dx = 0, dy = 0, a = 1, sx = 1, hell = 0, sch: sta = 1 } = {}) {
      const K = W.KOFFER_ORTE.koffer[art], x = this.x, b = K.meter * o.meter * B * s, h = b * K.h / K.b, X = o.x * B + dx, Y = o.y * H; if (a <= 0) return { b, h, X, Y };
      const sch = W.KOFFER_ORTE.teile.schatten, hoch = klemm(-dy / (h || 1)); x.save(); x.globalAlpha *= a; const sb = b * 1.5 * (1 + hoch * .3); x.save(); x.globalAlpha *= (1 - hoch * .7) * sta; x.drawImage(this.bilder.schatten, X - sb / 2, Y - sb * .125, sb, sb * sch.h / sch.b); x.restore();
      x.translate(X, Y + dy); x.rotate(dreh); x.scale(sx, 1); x.drawImage(this.bilder['k' + art], -K.mitte * b, -K.fuss * h, b, h); if (hell > .01) { const al = x.globalAlpha; x.globalCompositeOperation = 'lighter'; x.globalAlpha = al * hell; x.drawImage(this.bilder['k' + art], -K.mitte * b, -K.fuss * h, b, h); x.globalCompositeOperation = 'source-over'; x.globalAlpha = al; }
      const q = K.anhaenger; if (q && name && Math.abs(sx) > .2) { x.translate((q.x - K.mitte) * b, (q.y - K.fuss) * h); x.rotate(q.dreh * PI / 180); const fam = 'Kof ' + q.schrift; this.text(name, 0, q.h * h * .24, q.h * h * .82, { fam, dick: q.schrift === 'Caveat' ? 700 : 400, farbe: q.farbe, ort: 'center', max: q.b * b * .9 }); } x.restore(); return { b, h, X, Y };
    }
    /** Alle Koffer nebeneinander auf dem Band der Halle */
    lautsprecher(ort) { /* wackelt und leuchtet nur, wenn wirklich jemand spricht */
      const T = W.KOFFER_ORTE.teile.sprecher, o = (W.KOFFER_ORTE.bilder[ort] || {}).sprecher || { x: .84, y: -.01, b: .125, h: .1556 }, l = this.laut(), fest = !!(W.KOFFER_ORTE.bilder[ort] || {}).sprecher; if (!fest && !this.spricht) return; const x = this.x, b = o.b * B, h = b * T.h / T.b, X = o.x * B, Y = o.y * H, w = Math.sin(this.uhr * 31) * l * .022 + Math.sin(this.uhr * 47) * l * .012;
      x.save(); x.translate(X + T.aufhaengung[0] * b, Y); x.rotate(w); T.trichter.forEach(([u, v]) => { if (l > .02) this.schein((u - T.aufhaengung[0]) * b, v * h, b * (.45 + l * .25), '#ffb347', l * .5); }); x.drawImage(this.bilder.sprecher, -T.aufhaengung[0] * b, 0, b, h); T.trichter.forEach(([u, v]) => { if (l > .02) this.schein((u - T.aufhaengung[0]) * b, v * h, b * .16 * (1 + l * .3), '#ffd9a0', l * .75); }); x.restore();
    }
    /** Lautstaerke der laufenden Aufnahme, 0 ohne Aufnahme */
    laut() { const s = this.s; let key = '', t = this.e - .03; this.spricht = false; if (s.phase === 'film') key = 'film'; else if (s.hlStart && this.e >= s.hlStart.ab && this.e < s.hlStart.ab + s.hlStart.dauer) { key = 'hl_start'; t = this.e - s.hlStart.ab - .03; } else if (s.ansage && this.e < s.ansage.dauer) key = s.ansage.key; if (!key || s.steht) return 0; let h = null; try { h = this.o.huelle(key); } catch (e) { /* Hauptfenster weg */ } if (!h || !h.werte || t < 0) return 0; const i = t * h.rate; if (i >= h.werte.length) return 0; this.spricht = true; const a = h.werte[Math.floor(i)] || 0, b = h.werte[Math.min(h.werte.length - 1, Math.floor(i) + 1)] || 0; return klemm(mix(a, b, i % 1)); }

    /* ── Das Roentgenbild ── */
    /** Rechteck auf der Buehne; schnitt = wie viel vom 16:9-Bild links und rechts wegfaellt */
    roentgen(dinge, r, o = {}, schnitt = 0) { const g = KofRoentgen.leinwand(this.c.width, this.c.height, dinge, { feld: FELD, ...o }), x = this.x; if (!g) throw new Error('WebGL ist weg'); const c = g.width * schnitt; x.drawImage(g, c, 0, g.width - 2 * c, g.height, r[0], r[1], r[2], r[3]); }
    /** Koffereinheiten → Buehne beim bildfuellenden Bild */
    ort(x, y) { return [(x - FELD[0]) / FELD[2] * B, (y - FELD[1]) / FELD[3] * H]; }
    /** Leuchtender Rand genau um die Form eines Dings, aus der Durchsichtigkeit seines Farbbilds. Einmal je Ding und Farbe. */
    kontur(id, farbe) { const k = 'r' + id + farbe; if (this.lag[k]) return this.lag[k]; const img = KofRoentgen.foto(id), q = W.KOFFER_DINGE.dinge[id]; if (!img || !q) return null; const m = 9 /* Bildpunkte je Koffereinheit */, r = 16, c = document.createElement('canvas'), w = q.b * m, h = q.h * m, form = document.createElement('canvas'); c.width = form.width = w + 2 * r; c.height = form.height = h + 2 * r; const f = form.getContext('2d'), g = c.getContext('2d'); f.drawImage(img, r, r, w, h); f.globalCompositeOperation = 'source-in'; f.fillStyle = farbe; f.fillRect(0, 0, c.width, c.height); const ring = (d, a) => { g.globalAlpha = a; for (let i = 0; i < 28; i++) g.drawImage(form, Math.cos(i / 28 * 2 * PI) * d, Math.sin(i / 28 * 2 * PI) * d); }; ring(13, .05); ring(9, .10); ring(5.5, 1); g.globalAlpha = 1; g.globalCompositeOperation = 'destination-out'; f.globalCompositeOperation = 'source-over'; g.drawImage(form, 0, 0); c.m = m; c.r = r; return this.lag[k] = c; }
    umrissPfad(l) { const p = new Path2D(); kofUmriss(l).forEach(([a, b], i) => { const [x, y] = this.ort(a, b); i ? p.lineTo(x, y) : p.moveTo(x, y); }); p.closePath(); return p; }
    umriss(l, farbe, a, dick = 7) { if (a <= 0) return; const x = this.x, c = this.kontur(l.id, farbe); if (c) { const [X, Y] = this.ort(l.x, l.y), s = B / FELD[2] / c.m; x.save(); x.globalAlpha *= a; x.translate(X, Y); x.rotate(l.dreh * PI / 180); x.scale(s, s); x.drawImage(c, -c.width / 2, -c.height / 2); x.restore(); return; } const p = this.umrissPfad(l); x.save(); x.globalAlpha *= a; x.lineJoin = 'round'; x.strokeStyle = 'rgba(0,0,0,.45)'; x.lineWidth = dick + 5; x.stroke(p); x.strokeStyle = farbe; x.lineWidth = dick; x.stroke(p); x.restore(); }
    /** Lichtkegel auf ein Ding, drumherum wird es dunkel */
    strahler(l, a) { if (a <= 0) return; const d = W.KOFFER_DINGE.dinge[l.id], [cx, cy] = this.ort(l.x, l.y), r = Math.max(d.b, d.h) / FELD[2] * B * .62 + 60, x = this.x, g = x.createRadialGradient(cx, cy, r * .55, cx, cy, r * 1.35); g.addColorStop(0, 'rgba(6,8,12,0)'); g.addColorStop(1, `rgba(6,8,12,${(.66 * a).toFixed(3)})`); x.fillStyle = g; x.fillRect(-200, -200, B + 400, H + 400); this.schein(cx - r * .1, cy - r * .1, r * 1.1, '#ffe6b8', .13 * a); }
    /** Fingerabdruck in der Farbe des Spielers, einmal gezeichnet */
    abdruck(farbe) { let c = this.finger[farbe]; if (!c) { c = this.finger[farbe] = document.createElement('canvas'); c.width = 200; c.height = 236; const g = c.getContext('2d'); g.scale(2, 2); g.lineCap = 'round'; const m = [...kofAbdruckSvg().matchAll(/ d="([^"]+)"(?: stroke-dasharray="([^"]+)")?/g)]; for (const [st, b, a] of [['rgba(255,255,255,.85)', 5.4, 1], [farbe, 3.3, 1]]) { g.strokeStyle = st; g.lineWidth = b; g.globalAlpha = a; m.forEach(([, d, q]) => { g.setLineDash(q ? q.split(' ').map(Number) : []); g.stroke(new Path2D(d)); }); } } return c; }
    /** Rufname, wenn der volle nicht aufs Schild passt; nur, solange ihn sonst niemand traegt */
    kurz(p, n = 13) { const t = p.name; if (t.length <= n) return t; const w = t.split(/\s+/)[0]; return w.length <= n && !this.s.spieler.some(q => q !== p && q.uid !== p.uid && String(q.name).split(/\s+/)[0] === w) ? w : t.slice(0, n - 1).trim() + '…'; }
    farbe(p) { return /^#[0-9a-f]{3,8}$/i.test(p.color || '') ? p.color : ['#B3261E', '#1D5FA8', '#1F6B45', '#8A4B08', '#6B2C8F', '#0E7490', '#9D174D', '#3F6212', '#7C2D12', '#1E3A8A'][klemm(this.s.spieler.indexOf(p), 0, 9)]; }
    /** Alle Abdruecke; t = Sekunden seit dem ersten. Namen ruecken auseinander: wer da getippt hat, ist der halbe Spass. */
    abdruecke(tipps, t, a = 1) { const l = tipps.filter(q => !q.durch && isFinite(q.x) && isFinite(q.y)), takt = Math.min(.26, 2.2 / Math.max(1, l.length)), belegt = l.map(q => { const [u, v] = this.ort(q.x, q.y); return [u, v - 26, 84, 1]; }), x = this.x; l.forEach((q, i) => { const p = this.person(q.uid), k = t - i * takt, [X, Y] = this.ort(q.x, q.y), nn = this.kurz(p, 15), br = Math.min(250, this.breite(nn, this.schrift(100)) * .32) + 34, h = 50; let dx = 0, dy = 88; for (const [u, v] of [[0, 88], [0, -96], [br / 2 + 52, 0], [-br / 2 - 52, 0], [0, 138], [0, -146], [br / 2 + 52, 56], [-br / 2 - 52, 56], [br / 2 + 52, -56], [-br / 2 - 52, -56], [0, 192], [0, -200]]) if (!belegt.some(o => Math.abs(o[0] - X - u) < (o[2] + br) / 2 && Math.abs(o[1] - Y - v) < (o[3] ? 74 : h)) && X + u - br / 2 > 20 && X + u + br / 2 < B - 20 && Y + v > 110 && Y + v < H - 150) { dx = u; dy = v; break; } belegt.push([X + dx, Y + dy, br]); if (k <= 0) return; const s = schlag(k / .3), f = this.farbe(p); x.save(); x.globalAlpha *= a * klemm(k * 9); x.translate(X, Y); x.scale(s, s); x.rotate((hash(i * 7 + 3) - .5) * .7); x.drawImage(this.abdruck(f), -52, -61, 104, 123); x.restore(); this.schild(nn, X + dx, Y + dy, 36, { max: 250, a: a * klemm((k - .1) * 6) }); this.bei(this.tipAb + i * takt, () => this.ton.finger((X / B - .5) * 1.4)); }); }
    stempel(t, mx, my, gr, farbe, k, dreh = -.07, papier = 0) { if (k <= 0) return; const x = this.x, s = schlag(k / .26), c = this.lag['st' + t + farbe] || (() => { const c = document.createElement('canvas'), g = c.getContext('2d'), font = this.schrift(120, 'Kof Oswald'), b = this.breite(t, font) + 90; c.width = b; c.height = 190; g.strokeStyle = g.fillStyle = farbe; g.lineWidth = 11; g.beginPath(); g.roundRect(10, 10, b - 20, 170, 16); g.stroke(); g.lineWidth = 3; g.beginPath(); g.roundRect(22, 22, b - 44, 146, 10); g.stroke(); g.font = font; g.textAlign = 'center'; g.fillText(t, b / 2, 140); g.globalCompositeOperation = 'destination-out'; for (let i = 0; i * 512 < b; i++) g.drawImage(this.puffer.luecken, i * 512, 0, 512, 190); return this.lag['st' + t + farbe] = c; })(), h = gr * 1.6, b = h * c.width / c.height; x.save(); x.globalAlpha *= klemm(k * 12); x.translate(mx, my); x.rotate(dreh); x.scale(s, s); if (papier) this.kasten(-b / 2, -h / 2, b, h, h * .08, `rgba(244,240,228,${papier})`); x.drawImage(c, -b / 2, -h / 2, b, h); x.restore(); return b; }

    /* ── Szenen ── */
    umbruch(t, n) { return String(t).split(' ').reduce((l, w) => { const z = l[l.length - 1]; if (z !== undefined && (z + ' ' + w).length <= n) l[l.length - 1] = z + ' ' + w; else l.push(w); return l; }, []); }
    uhrzeile() { const s = this.s, r = this.rest(); return s.steht ? 'Kurze Pause' : r < 0 ? '' : `Noch ${Math.ceil(r)} ${Math.ceil(r) === 1 ? 'Sekunde' : 'Sekunden'}`; }

    plusliste(punkte, t, y, a = 1, teil = null) { const l = teil || (punkte || []).filter(q => q && q.plus).sort((q, w) => w.plus - q.plus); if (!teil && l.length > 6) { const h = Math.ceil(l.length / 2); this.plusliste(0, t, y - 32, a, l.slice(0, h)); this.plusliste(0, t - h * .12, y + 32, a, l.slice(h)); return; } const gr = 33, nn = q => this.kurz(this.person(q.uid)), br = l.map(q => this.breite(nn(q) + ' ' + (q.plus > 0 ? '+' : '−') + Math.abs(q.plus), this.schrift(100)) * gr / 100 + gr * 1.35 + 14), sum = br.reduce((q, w) => q + w, 0), f = Math.min(1, 1080 / (sum || 1)); let X = B - 40 - sum * f; l.forEach((q, i) => { const k = t - i * .12, w = br[i] * f; if (k > 0) this.schild(nn(q) + ' ' + (q.plus > 0 ? '+' : '−') + Math.abs(q.plus), X + w / 2, y, gr * f, { grund: q.plus > 0 ? F.gruen : F.rot, farbe: '#fff', s: schlag(k / .25), a }); X += w; }); }

    /* Anzeigetafel als Liste: jede Zeile ein Koffer */
    rang(s) { const l = s.stand || []; return l.map(q => ({ ...q, name: this.person(q.uid).name, platz: l.findIndex(w => w.punkte === q.punkte) + 1 })); }
    /* Finale, Ehrung, Beweisfotos und Endstand: kof-finale.js. Runden, Stand: kof-halle.js */

    /* ── Der Film ── */
    /** Grenzen der Zeilen in Sekunden. Mit Aufnahme: an den Pausen der Stimme, moeglichst nah an der erwarteten Stelle. */
    filmPlan(d) { let h = null; try { h = this.o.huelle('film'); } catch (e) { /* Hauptfenster weg */ } const key = d.toFixed(1) + (h ? h.werte.length : 0); if (this.plan && this.plan.key === key) return this.plan; const g = FILM.map(t => 14 + t.length), sum = g.reduce((a, b) => a + b, 0), ges = h ? h.werte.length / h.rate : Math.max(20, d - 2.5); let ab = [0], q = 0; g.slice(0, -1).forEach(v => { q += v; ab.push(q / sum * ges); });
      if (h && Math.abs(ges - AUFNAHME.dauer) < .6) ab = AUFNAHME.ab.slice();
      else if (h) { /* Pausen suchen */ const w = h.werte, r = h.rate, p = []; let i = 0; while (i < w.length) { if (w[i] < .12) { let j = i; while (j < w.length && w[j] < .12) j++; if (j - i > r * .16 && i > 0 && j < w.length) p.push([(i + j) / 2 / r, (j - i) / r]); i = j; } else i++; } /* jede Zeile einer Pause zuordnen, Reihenfolge bleibt (Rechnung von hinten) */ const n = ab.length - 1; if (p.length >= n) { const K = Array.from({ length: n + 1 }, () => Array(p.length + 1).fill(Infinity)), wahl = K.map(z => z.map(() => -1)); K[0].fill(0); for (let a = 1; a <= n; a++) for (let b = a; b <= p.length; b++) { const c = K[a - 1][b - 1] + Math.pow((p[b - 1][0] - ab[a]) / 2, 2) - p[b - 1][1] * 2.5; if (c < K[a][b - 1]) { K[a][b] = c; wahl[a][b] = b; } else { K[a][b] = K[a][b - 1]; wahl[a][b] = wahl[a][b - 1]; } } let b = p.length; for (let a = n; a > 0; a--) { b = wahl[a][b]; ab[a] = p[b - 1][0]; b--; } } } ab.push(h ? Math.max(ges, ab[ab.length - 1] + 1) : ges); return this.plan = { key, ab, stimme: !!h }; }
    s_film(e, s) { const P = this.filmPlan(this.lang(62)), n = FILM.length; let i = 0; while (i < n - 1 && e >= P.ab[i + 1]) i++; const a = P.ab[i], b = P.ab[i + 1], u = klemm((e - a) / (b - a)), l = e - a; this.fz = { a, d: b - a }; this['f' + i](u, l, s); const x = this.x, auf = glatt(0, .3, l), zu = i < n - 1 ? 1 - glatt(b - .22, b, e) : 1; if (i !== 5 && i !== 6) this.dunkel(1 - auf); if (i !== 4 && i !== 5) this.dunkel(1 - zu); if (!P.stimme && e < P.ab[n]) { const g = x.createLinearGradient(0, H - 210, 0, H); g.addColorStop(0, 'rgba(4,7,11,0)'); g.addColorStop(.5, 'rgba(4,7,11,.82)'); g.addColorStop(1, 'rgba(4,7,11,.95)'); x.fillStyle = g; x.fillRect(0, H - 210, B, 210); this.absatz(FILM[i], 140, H - 138, B - 280, 124, 50, { ort: 'center' }); } }
    /** Zeitpunkt innerhalb der Filmzeile fuer einen Ton */
    fbei(l, tun) { this.bei(this.fz.a + l, tun); }
    fahrt(z, cx, cy, tun) { const x = this.x; x.save(); x.translate(B / 2, H / 2); x.scale(z, z); x.translate(-klemm(cx, .5 / z, 1 - .5 / z) * B, -klemm(cy, .5 / z, 1 - .5 / z) * H); tun(); x.restore(); }
    alle(s) { return s.spieler.length >= 4 ? s.spieler : [0, 2, 5, 6, 4, 7].map((k, i) => ({ uid: 'f' + i, name: ['Anna', 'Bert', 'Carla', 'Dieter', 'Eva', 'Frank'][i], koffer: k, color: '' })); }
    bericht() { return { mini: this.mini.size, lagen: Object.keys(this.lag).length, finger: Object.keys(this.finger).length, masse: this.masse.size, gl: KofRoentgen.bericht }; }
    pause() { this.s = null; this.tafelZuletzt = ''; }
    aufraeumen() { this.s = null; this.bilder = {}; this.klappen = {}; this.lag = {}; this.mini.clear(); this.finger = {}; try { KofRoentgen.aufraeumen(); } catch (e) { /* schon weg */ } }
  }
  W.KofBuehne = KofBuehne; W.KOF_FILMZEILEN = FILM; W.KOF_FILMKOFFER = FILMKOFFER; W.KOF_SAUBER = SAUBER;
})();
