/* KRONENJAGD — Musik.
   Klassisches Skript (kein Modul), legt window.KJMusik an. Keine Tondateien:
   alles WebAudio-Synthese, läuft offline. Nur im Host-Fenster laden — am
   Laptop hängen die Lautsprecher, der Beamer bekommt nur den DOM gespiegelt.

   Aufbau
     Stücke   Daten + eine Funktion schritt(s, t, I, p), die für jeden
              Sechzehntel-Schritt s zur AudioContext-Zeit t Noten einplant.
     Spieler  ein laufendes Stück: Schrittzähler, eigener Blend-Regler.
              Beim Wechsel laufen zwei Spieler kurz parallel (Überblendung).
     Takt     Vorausplanung (Lookahead): ein Zeitgeber alle 25 ms plant alles
              ein, was in den nächsten 0,2 s fällt. Ist das Fenster im
              Hintergrund (Zeitgeber gedrosselt auf ~1 s), plant er 1,6 s voraus.
     Kette    Instrument → Spieler-Blende → Musikbus → Ducking → Master
              → Kompressor → Ausgang. Hall als Send je Spieler.

   Alle Melodien, Akkordfolgen und Rhythmen sind eigene Kompositionen. */
(function () {
  'use strict';

  const LS_KEY = 'kronenjagd.musik';

  /** MIDI-Notennummer in Hz. */
  const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);

  /** @type {AudioContext|null} */
  let ctx = null;
  /** @type {GainNode|null} */ let master = null;
  /** @type {GainNode|null} */ let duckG = null;
  /** @type {GainNode|null} */ let musikBus = null;
  /** @type {GainNode|null} */ let hallIn = null;
  /** @type {AudioBuffer|null} */ let rauschBuf = null;

  let laut = 0.6, stumm = false;
  try {
    const g = JSON.parse(localStorage.getItem(LS_KEY) || '{}');
    if (typeof g.laut === 'number') laut = Math.min(1, Math.max(0, g.laut));
    if (typeof g.stumm === 'boolean') stumm = g.stumm;
  } catch (e) { /* kein localStorage: Standardwerte */ }
  function merken() { try { localStorage.setItem(LS_KEY, JSON.stringify({ laut, stumm })); } catch (e) { /* egal */ } }

  /** @type {any[]} */ const aktive = [];
  /** @type {any} */ let aktuell = null;
  /** @type {string|null} */ let vorPause = null;
  const param = { spannung: 0 };
  /** @type {any} */ let timer = null;
  const ducks = new Map(); let duckId = 0;

  /* ── Hilfen ──────────────────────────────────────────────────────────── */

  /** Muster-Zeichenkette: 'X' = betont (1), 'x' = normal (.6), sonst 0. */
  function trig(muster, s) {
    const c = muster[s % muster.length];
    return c === 'X' ? 1 : c === 'x' ? 0.6 : 0;
  }
  /** Melodie: takte = [[schritt, midi], ...] je Takt. Ruft fn(midi, dauerInSchritten). */
  function melodie(takte, ti, k, fn) {
    const zeile = takte[ti];
    if (!zeile) return;
    for (let i = 0; i < zeile.length; i++) {
      if (zeile[i][0] === k) {
        const nach = zeile[i + 1] ? zeile[i + 1][0] : 16;
        fn(zeile[i][1], nach - k);
      }
    }
  }
  function impuls(sek, abfall) {
    const c = /** @type {AudioContext} */ (ctx);
    const n = Math.max(1, Math.floor(c.sampleRate * sek));
    const b = c.createBuffer(2, n, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = b.getChannelData(ch);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, abfall);
    }
    return b;
  }

  /* ── Instrumente ─────────────────────────────────────────────────────────
     I.z ist das Ziel (Blend-Regler des Spielers, der gerade plant), I.sd die
     Dauer eines Sechzehntels in Sekunden. Jede Note räumt ihre Knoten nach
     dem Ausklingen selbst ab (Gruppe zählt die Quellen herunter). */
  const I = {
    /** @type {AudioNode|null} */ z: null,
    sd: 0.125,

    gruppe(knoten) { return { n: 0, knoten }; },
    _quelle(o, grp) {
      if (!grp) return;
      grp.n++;
      o.onended = () => {
        try { o.disconnect(); } catch (e) { /* schon weg */ }
        if (--grp.n <= 0) grp.knoten.forEach((k) => { try { k.disconnect(); } catch (e) { /* */ } });
      };
    },
    g(v, ziel) { const g = ctx.createGain(); g.gain.value = v; g.connect(ziel); return g; },
    filter(typ, f, q, ziel) {
      const b = ctx.createBiquadFilter(); b.type = typ; b.frequency.value = f;
      if (q) b.Q.value = q; b.connect(ziel); return b;
    },
    osz(typ, f, t, dauer, ziel, grp) {
      const o = ctx.createOscillator(); o.type = typ; o.frequency.setValueAtTime(f, t);
      o.connect(ziel); o.start(t); o.stop(t + dauer); this._quelle(o, grp); return o;
    },
    rausch(t, dauer, ziel, grp) {
      const s = ctx.createBufferSource(); s.buffer = rauschBuf; s.loop = true;
      s.playbackRate.value = 0.9 + Math.random() * 0.2;
      s.connect(ziel); s.start(t, Math.random()); s.stop(t + dauer); this._quelle(s, grp); return s;
    },
    /** Hüllkurve: Anstieg a, halten, exponentiell ausklingen r. */
    huelle(t, a, v, halten, r, ziel) {
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(Math.max(0.0002, v), t + a);
      g.gain.setValueAtTime(Math.max(0.0002, v), t + a + halten);
      g.gain.exponentialRampToValueAtTime(0.0001, t + a + halten + r);
      g.connect(ziel || this.z);
      return g;
    },

    /* Schlagwerk */
    kick(t, v) {
      v = v == null ? 0.8 : v;
      const g = this.huelle(t, 0.002, v, 0.02, 0.3);
      const k = this.huelle(t, 0.001, v * 0.2, 0, 0.02);
      const hp = this.filter('highpass', 3000, 0, k);
      const grp = this.gruppe([g, k, hp]);
      const o = this.osz('sine', 150, t, 0.4, g, grp); o.frequency.exponentialRampToValueAtTime(43, t + 0.12);
      this.rausch(t, 0.03, hp, grp);
    },
    snare(t, v) {
      v = v == null ? 0.4 : v;
      const g = this.huelle(t, 0.001, v, 0, 0.18);
      const hp = this.filter('highpass', 1500, 0, g);
      const g2 = this.huelle(t, 0.001, v * 0.5, 0, 0.09);
      const grp = this.gruppe([g, hp, g2]);
      this.rausch(t, 0.22, hp, grp);
      this.osz('triangle', 185, t, 0.13, g2, grp);
    },
    clap(t, v) {
      v = v == null ? 0.3 : v;
      [0, 0.011, 0.023].forEach((d, i) => {
        const g = this.huelle(t + d, 0.001, v, 0, i === 2 ? 0.14 : 0.04);
        const bp = this.filter('bandpass', 1150, 1.3, g);
        this.rausch(t + d, 0.16, bp, this.gruppe([g, bp]));
      });
    },
    hat(t, v, offen) {
      v = v == null ? 0.08 : v;
      const g = this.huelle(t, 0.001, v, 0, offen ? 0.26 : 0.04);
      const hp = this.filter('highpass', 7800, 0, g);
      this.rausch(t, offen ? 0.32 : 0.07, hp, this.gruppe([g, hp]));
    },
    /** Uhr-Ticken, Rimshot (f hoch = heller). */
    klick(t, v, f) {
      const g = this.huelle(t, 0.0005, v, 0, 0.025);
      const bp = this.filter('bandpass', f || 3200, 4, g);
      this.rausch(t, 0.04, bp, this.gruppe([g, bp]));
    },
    becken(t, v) {
      v = v == null ? 0.25 : v;
      const g = this.huelle(t, 0.002, v, 0, 1.9);
      const hp = this.filter('highpass', 5200, 0, g);
      this.rausch(t, 2.1, hp, this.gruppe([g, hp]));
    },
    pauke(t, m, v) {
      const f = hz(m);
      const g = this.huelle(t, 0.003, v, 0, 0.9);
      const g2 = this.huelle(t, 0.001, v * 0.4, 0, 0.12);
      const lp = this.filter('lowpass', 420, 0, g2);
      const grp = this.gruppe([g, g2, lp]);
      const o = this.osz('sine', f * 1.5, t, 1, g, grp); o.frequency.exponentialRampToValueAtTime(f, t + 0.06);
      this.osz('triangle', f * 2.02, t, 0.3, this.huelle(t, 0.002, v * 0.25, 0, 0.25, g), grp);
      this.rausch(t, 0.15, lp, grp);
    },
    /** Rauschen, das hochläuft — Anlauf vor einem Einsatz. */
    anstieg(t, dauer, v) {
      const g = ctx.createGain(); g.connect(this.z);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + dauer - 0.03); g.gain.setValueAtTime(0.0001, t + dauer);
      const bp = this.filter('bandpass', 250, 4, g);
      bp.frequency.setValueAtTime(250, t); bp.frequency.exponentialRampToValueAtTime(6000, t + dauer);
      this.rausch(t, dauer + 0.05, bp, this.gruppe([g, bp]));
    },
    /** Wind: gefiltertes Rauschen, Filter wandert. */
    wind(t, dauer, v, von, bis) {
      const g = this.huelle(t, dauer * 0.45, v, 0, dauer * 0.55);
      const bp = this.filter('bandpass', von, 3, g);
      bp.frequency.setValueAtTime(von, t); bp.frequency.exponentialRampToValueAtTime(bis, t + dauer);
      this.rausch(t, dauer + 0.05, bp, this.gruppe([g, bp]));
    },

    /* Tonale Stimmen */
    bass(t, m, dauer, v, hell) {
      const f = hz(m);
      const g = this.huelle(t, 0.005, v, dauer * 0.55, Math.max(0.05, dauer * 0.5));
      const lp = this.filter('lowpass', 500, 2, g);
      const sub = this.g(0.5, lp);
      lp.frequency.setValueAtTime(1300 * (hell || 1), t); lp.frequency.exponentialRampToValueAtTime(240, t + dauer + 0.05);
      const grp = this.gruppe([g, lp, sub]);
      this.osz('sawtooth', f, t, dauer + 0.12, lp, grp);
      this.osz('sine', f / 2, t, dauer + 0.12, sub, grp);
    },
    /** Weicher Sinus-Bass (dunkle Stücke, Pause). */
    sub(t, m, dauer, v) {
      const g = this.huelle(t, 0.02, v, dauer * 0.6, dauer * 0.5);
      this.osz('sine', hz(m), t, dauer * 1.15 + 0.05, g, this.gruppe([g]));
    },
    /** Marimba-artig: Grundton + schnell verklingender 4. Teilton. */
    pluck(t, m, dauer, v) {
      const f = hz(m), r = Math.min(0.7, Math.max(0.18, dauer * 1.4));
      const g = this.huelle(t, 0.002, v, 0, r);
      const g2 = this.huelle(t, 0.001, v * 0.3, 0, 0.07);
      const grp = this.gruppe([g, g2]);
      this.osz('sine', f, t, r + 0.05, g, grp);
      this.osz('triangle', f, t, r * 0.5, this.huelle(t, 0.002, v * 0.25, 0, r * 0.4, g), grp);
      this.osz('sine', f * 4, t, 0.1, g2, grp);
    },
    /** E-Piano: Sinus + kurzer Oktav-Anschlag, Akkord. */
    epiano(t, ms, dauer, v) {
      const r = Math.max(0.3, dauer);
      ms.forEach((m) => {
        const f = hz(m);
        const g = this.huelle(t, 0.004, v, dauer * 0.2, r);
        const g2 = this.huelle(t, 0.002, v * 0.35, 0, 0.18);
        const grp = this.gruppe([g, g2]);
        this.osz('sine', f, t, dauer * 0.2 + r + 0.05, g, grp);
        this.osz('sine', f * 2.001, t, 0.22, g2, grp);
      });
    },
    /** Fläche: leicht verstimmte Sägezähne durch Tiefpass. */
    pad(t, ms, dauer, v, cut, anstieg) {
      const a = anstieg == null ? Math.min(0.6, dauer * 0.3) : anstieg;
      const g = this.huelle(t, a, v / Math.sqrt(ms.length), Math.max(0, dauer - a), 0.9);
      const lp = this.filter('lowpass', cut || 1200, 0.6, g);
      const grp = this.gruppe([g, lp]);
      ms.forEach((m) => [-0.005, 0.005].forEach((d) => this.osz('sawtooth', hz(m) * (1 + d), t, dauer + 1, lp, grp)));
    },
    /** Lead: Säge + Rechteck, Vibrato setzt verzögert ein. */
    lead(t, m, dauer, v, cut) {
      const f = hz(m);
      const g = this.huelle(t, 0.01, v, Math.max(0, dauer * 0.75 - 0.01), 0.12);
      const lp = this.filter('lowpass', cut || 2600, 1, g);
      const lfoG = ctx.createGain();
      lfoG.gain.setValueAtTime(0, t); lfoG.gain.linearRampToValueAtTime(f * 0.007, t + Math.min(0.35, dauer));
      const grp = this.gruppe([g, lp, lfoG]);
      const a = this.osz('sawtooth', f, t, dauer + 0.15, lp, grp);
      const b = this.osz('square', f * 1.002, t, dauer + 0.15, this.g(0.45, lp), grp);
      const lfo = this.osz('sine', 5.6, t, dauer + 0.15, lfoG, grp);
      lfoG.connect(a.frequency); lfoG.connect(b.frequency);
      void lfo;
    },
    /** Glocke: unharmonische Teiltöne. */
    glocke(t, m, dauer, v) {
      const f = hz(m), r = Math.max(0.4, Math.min(2.5, dauer * 2));
      const g = this.huelle(t, 0.002, v, 0, r);
      const g2 = this.huelle(t, 0.002, v * 0.22, 0, r * 0.45);
      const g3 = this.huelle(t, 0.001, v * 0.08, 0, r * 0.2);
      const grp = this.gruppe([g, g2, g3]);
      this.osz('sine', f, t, r + 0.05, g, grp);
      this.osz('sine', f * 2.76, t, r * 0.5, g2, grp);
      this.osz('sine', f * 5.4, t, r * 0.25, g3, grp);
    },
    /** Bläser-Stoß: Sägezahn-Akkord, Filter öffnet und schließt. */
    stoss(t, ms, dauer, v) {
      const g = this.huelle(t, 0.015, v / Math.sqrt(ms.length), dauer * 0.35, Math.max(0.12, dauer * 0.65));
      const lp = this.filter('lowpass', 400, 1.1, g);
      lp.frequency.setValueAtTime(400, t); lp.frequency.exponentialRampToValueAtTime(3600, t + 0.06);
      lp.frequency.exponentialRampToValueAtTime(800, t + dauer + 0.1);
      const grp = this.gruppe([g, lp]);
      ms.forEach((m) => [-0.006, 0, 0.006].forEach((d) => this.osz('sawtooth', hz(m) * (1 + d), t, dauer + 0.2, lp, grp)));
    },
  };

  /* ── Stücke ──────────────────────────────────────────────────────────────
     bpm      Zahl oder Funktion(param) — wird je Schritt neu gelesen
     schleife true = Endlosschleife, false = einmal laenge Schritte, dann Ende
     laenge   Schritte bis zur Wiederholung (nur für Anzeige und Einmal-Stücke)
     hall     Anteil Hall (Send), pegel = Endlautstärke des Spielers
     einsatz  'hart' = ohne Einblenden (Fanfare) */

  /* 1 Lobby — F-Dur, warm und funky, lädt zum Ankommen ein. */
  const LOBBY = {
    ch: [[57, 60, 64, 65], [57, 60, 62, 65], [58, 62, 65, 69], [55, 60, 64, 67],
         [57, 60, 64, 65], [57, 60, 64, 67], [58, 62, 65, 69], [58, 60, 64, 67]],
    r: [41, 38, 34, 36, 41, 33, 34, 36],
    bass: { 0: 0, 3: 0, 6: 12, 8: 0, 10: 7, 14: 12 },
    mel: [
      [[0, 72], [3, 74], [6, 76], [10, 79], [12, 77]],
      [[0, 76], [4, 72], [6, 74], [8, 76], [14, 69]],
      [[0, 74], [2, 77], [6, 81], [10, 79], [12, 77]],
      [[0, 76], [4, 74], [8, 72], [12, 70]],
    ],
  };
  /* 2 Brett — C-Dur, Marimba, hüpfend; Würfeln und Laufen. */
  const BRETT = {
    r: [36, 33, 41, 43, 36, 40, 41, 43],
    akk: [[60, 64, 67], [57, 60, 64], [57, 60, 65], [59, 62, 67], [60, 64, 67], [59, 64, 67], [57, 60, 65], [59, 62, 65]],
    bass: { 0: 0, 4: 7, 8: 0, 10: 12, 12: 7 },
    mel: [
      [[0, 67], [2, 72], [4, 76], [6, 72], [8, 74], [10, 72], [12, 69], [14, 67]],
      [[0, 69], [3, 72], [6, 76], [8, 74], [12, 72]],
      [[0, 69], [2, 72], [4, 77], [7, 76], [8, 74], [10, 72], [12, 74]],
      [[0, 71], [2, 74], [4, 79], [8, 77], [10, 76], [12, 74], [14, 71]],
      [[0, 67], [2, 72], [4, 76], [6, 72], [8, 74], [10, 72], [12, 69], [14, 67]],
      [[0, 71], [3, 67], [6, 64], [8, 67], [12, 71]],
      [[0, 69], [2, 72], [4, 77], [7, 76], [8, 74], [10, 72], [12, 74]],
      [[0, 77], [2, 76], [4, 74], [6, 71], [8, 74], [12, 67]],
    ],
  };
  /* 3 Spannung — a-Moll, Puls; spannung 0..1 hebt Tempo und Schichten. */
  const SPANN = {
    r: [33, 29, 38, 40],
    ch: [[57, 60, 64], [53, 57, 60], [50, 53, 57], [52, 56, 59]],
  };
  /* 4 Abstimmung/Verrat — d-Moll mit phrygischem Es, Herzschlag. */
  const VERRAT = {
    r: [38, 38, 34, 33, 38, 39, 31, 33],
    ch: [[50, 53, 57], [50, 53, 57], [46, 50, 53], [45, 49, 52], [50, 53, 57], [51, 55, 58], [46, 50, 55], [45, 49, 52, 55]],
    mel: [
      [[0, 74], [6, 77], [12, 76]],
      [[4, 74], [10, 69]],
      [[0, 74], [6, 70], [12, 72]],
      [[0, 73], [8, 76]],
      [[0, 74], [6, 77], [10, 81]],
      [[0, 75], [8, 70]],
      [[0, 70], [6, 74], [12, 79]],
      [[0, 73], [4, 76], [8, 79], [12, 81]],
    ],
  };
  /* 5 Finale — e-Moll, treibend, Bläser und Lead. */
  const FINALE = {
    r: [40, 36, 38, 35, 40, 36, 33, 35],
    ch: [[52, 55, 59, 64], [52, 55, 60, 64], [50, 54, 57, 62], [54, 59, 63, 66],
         [52, 55, 59, 64], [52, 55, 60, 64], [52, 57, 60, 64], [51, 54, 57, 59]],
    mel: [
      [[0, 76], [4, 79], [6, 78], [8, 76], [12, 71]],
      [[0, 72], [4, 76], [8, 79], [10, 81], [12, 79]],
      [[0, 78], [4, 74], [8, 81], [12, 78]],
      [[0, 75], [4, 78], [8, 83], [12, 81]],
      [[0, 83], [2, 81], [4, 79], [8, 78], [10, 79], [12, 76]],
      [[0, 76], [4, 79], [8, 84], [12, 83]],
      [[0, 81], [4, 79], [8, 76], [12, 72]],
      [[0, 75], [2, 78], [4, 81], [8, 83], [12, 87]],
    ],
  };
  /* 6 Siegerehrung — B-Dur-Fanfare, einmalig, ~17 s. */
  const SIEG = {
    ch: [[58, 62, 65, 70], [58, 63, 67, 70], [57, 60, 65, 69], [55, 58, 62, 67], [57, 60, 63, 65]],
    r: [34, 39, 41, 43, 41],
    mel: [
      [[0, 77], [6, 77], [8, 82], [12, 81]],
      [[0, 79], [4, 77], [8, 75], [12, 79]],
      [[0, 81], [4, 82], [8, 84], [12, 81]],
      [[0, 82], [6, 79], [8, 74], [12, 79]],
      [[0, 77], [4, 81], [8, 84], [12, 87]],
    ],
  };
  /* 7 Pause — Es-Dur, Lofi, ruhig. */
  const PAUSE = {
    r: [39, 36, 32, 34],
    ch: [[55, 58, 62, 63], [55, 58, 60, 63], [56, 60, 63, 67], [56, 58, 63, 65]],
    mel: [
      [[0, 70], [6, 74], [10, 75]],
      [[2, 72], [8, 70], [12, 67]],
      [[0, 72], [4, 75], [8, 79], [14, 77]],
      [[0, 75], [8, 72]],
    ],
  };

  const STUECKE = {
    lobby: {
      titel: 'Lobby', bpm: 112, schleife: true, laenge: 128, hall: 0.22, pegel: 0.55,
      schritt(s, t, I) {
        const b = Math.floor(s / 16) % 8, k = s % 16, sd = I.sd;
        const ch = LOBBY.ch[b], r = LOBBY.r[b];
        let v;
        if ((v = trig('X...x...X...x...', s))) I.kick(t, 0.7 * v);
        if (k === 4 || k === 12) I.clap(t, 0.22);
        if (k % 4 === 2) I.hat(t, 0.08); else if (k % 2 === 1) I.hat(t, 0.03);
        if (k === 14 && b % 2 === 1) I.hat(t, 0.06, true);
        if (k in LOBBY.bass) I.bass(t, r + LOBBY.bass[k], sd * 1.6, 0.3);
        if (k === 2 || k === 7 || k === 10) I.epiano(t, ch, sd * 1.4, 0.05);
        if (k === 0) I.pad(t, ch, sd * 16, 0.05, 1000);
        if (b >= 4) melodie(LOBBY.mel, b - 4, k, (m, d) => I.glocke(t, m, d * sd, 0.08));
      },
    },
    brett: {
      titel: 'Brett / Würfeln', bpm: 120, schleife: true, laenge: 128, hall: 0.18, pegel: 0.55,
      schritt(s, t, I) {
        const b = Math.floor(s / 16) % 8, k = s % 16, sd = I.sd, r = BRETT.r[b];
        let v;
        if ((v = trig('X.......x..x....', s))) I.kick(t, 0.65 * v);
        if (k === 4 || k === 12) I.klick(t, 0.22, 1800);
        I.hat(t, k % 2 ? 0.035 : 0.06);
        if (k in BRETT.bass) I.bass(t, r + BRETT.bass[k], sd * 0.9, 0.3, 0.8);
        if (k === 2 || k === 6 || k === 10 || k === 14) I.epiano(t, BRETT.akk[b], sd * 0.8, 0.03);
        melodie(BRETT.mel, b, k, (m, d) => I.pluck(t, m, d * sd, 0.13));
        if (b >= 4 && (k === 0 || k === 8)) I.pluck(t, BRETT.akk[b][2] + 12, sd * 2, 0.04);
      },
    },
    spannung: {
      titel: 'Minispiel (Spannung)', schleife: true, laenge: 64, hall: 0.2, pegel: 0.55,
      bpm: (p) => 124 + 26 * p.spannung,
      schritt(s, t, I, p) {
        const x = p.spannung, b = Math.floor(s / 16) % 4, k = s % 16, sd = I.sd;
        const ch = SPANN.ch[b], r = SPANN.r[b];
        if (k % 2 === 0) I.bass(t, r + (k % 8 === 6 ? 12 : 0), sd * 1.3, 0.28 + 0.1 * x, 0.6 + 0.8 * x);
        if (k % 4 === 0) I.klick(t, 0.2, 3400);
        else if (x > 0.6 && k % 2 === 0) I.klick(t, 0.1, 4200);
        if (k === 0) I.pad(t, ch.map((m) => m + 12), sd * 16, 0.04 + 0.04 * x, 500 + 2600 * x, 0.2);
        if (x >= 0.25 && k % 4 === 0) I.kick(t, 0.55 + 0.3 * x);
        if (x >= 0.4 && (k === 4 || k === 12)) I.clap(t, 0.15 + 0.15 * x);
        if (x >= 0.5) {
          const folge = [0, 1, 2, 1];
          const m = ch[folge[k % 4]] + 12 + (k >= 8 ? 12 : 0);
          I.pluck(t, m, sd, 0.06 + 0.04 * x);
        }
        if (x >= 0.8) I.snare(t, 0.05 + 0.18 * (k / 16) * x);
        if (x >= 0.4 && b === 3 && k === 0) I.anstieg(t, sd * 16, 0.08 + 0.1 * x);
        if (x >= 0.95 && k % 2 === 1) I.hat(t, 0.06);
      },
    },
    verrat: {
      titel: 'Abstimmung / Verrat', bpm: 80, schleife: true, laenge: 128, hall: 0.45, pegel: 0.6,
      schritt(s, t, I) {
        const b = Math.floor(s / 16) % 8, k = s % 16, sd = I.sd, r = VERRAT.r[b];
        if (k === 0 || k === 8) I.kick(t, 0.5);
        if (k === 2 || k === 10) I.kick(t, 0.3);
        if (k === 0) {
          I.pad(t, VERRAT.ch[b], sd * 16, 0.06, 650, 0.8);
          I.sub(t, r, sd * 15, 0.3);
        }
        if (k === 0 && b % 2 === 0) I.wind(t, sd * 32, 0.05, 300, 1400);
        if (k === 6 || k === 14) I.klick(t, 0.06, 900);
        melodie(VERRAT.mel, b, k, (m, d) => I.glocke(t, m, d * sd, 0.07));
        if (b === 7 && k >= 12) I.pauke(t, 33, 0.12 + 0.05 * (k - 12));
      },
    },
    finale: {
      titel: 'Finale', bpm: 140, schleife: true, laenge: 128, hall: 0.16, pegel: 0.5,
      schritt(s, t, I) {
        const b = Math.floor(s / 16) % 8, k = s % 16, sd = I.sd, r = FINALE.r[b], ch = FINALE.ch[b];
        if (k % 4 === 0) I.kick(t, 0.85);
        if (k === 4 || k === 12) { I.snare(t, 0.42); I.clap(t, 0.15); }
        if (k === 15 && b % 4 === 3) I.snare(t, 0.3);
        I.hat(t, k % 4 === 2 ? 0.09 : 0.04, k === 14);
        if (k === 0 && b % 4 === 0) I.becken(t, 0.22);
        I.bass(t, r + (k % 2 ? 12 : 0), sd * 0.8, k % 4 === 2 ? 0.3 : 0.22, 1.2);
        if (k === 0) I.stoss(t, ch, sd * 3, 0.1);
        if (k === 6) I.stoss(t, ch, sd * 1, 0.08);
        if (k === 10) I.stoss(t, ch, sd * 2, 0.09);
        melodie(FINALE.mel, b, k, (m, d) => I.lead(t, m, d * sd * 0.9, 0.06));
      },
    },
    sieg: {
      titel: 'Siegerehrung (einmalig)', bpm: 100, schleife: false, laenge: 112, ausklang: 4,
      hall: 0.3, pegel: 0.6, einsatz: 'hart',
      schritt(s, t, I) {
        const b = Math.floor(s / 16), k = s % 16, sd = I.sd;
        if (b === 0) {
          I.pauke(t, 34, 0.1 + 0.45 * (k / 16));
          if (k === 0) I.anstieg(t, sd * 16, 0.18);
          if (k === 12 || k === 14) I.stoss(t, [65, 70, 74], sd * 1.4, 0.1 + (k - 12) * 0.01);
          return;
        }
        if (b <= 5) {
          const i = b - 1, ch = SIEG.ch[i], r = SIEG.r[i];
          if (k === 0) { I.stoss(t, ch, sd * 6, 0.14); I.kick(t, 0.9); I.becken(t, b === 1 ? 0.3 : 0.14); I.bass(t, r, sd * 6, 0.32); }
          if (k === 8) { I.stoss(t, ch, sd * 3, 0.1); I.kick(t, 0.6); I.bass(t, r, sd * 3, 0.26); }
          if (k === 4 || k === 12) I.snare(t, 0.32);
          if (k === 14 || k === 15) I.snare(t, 0.12);
          melodie(SIEG.mel, i, k, (m, d) => I.lead(t, m, d * sd * 0.92, 0.07, 3200));
          if (b === 5 && k >= 8) I.pauke(t, 41, 0.15 + 0.06 * (k - 8));
          return;
        }
        if (b === 6 && k === 0) {
          I.stoss(t, [58, 62, 65, 70, 74], sd * 16, 0.17);
          I.pad(t, [46, 58, 62, 65, 70], sd * 18, 0.07, 2400, 0.05);
          I.becken(t, 0.38); I.kick(t, 1); I.pauke(t, 34, 0.7);
          I.bass(t, 34, sd * 14, 0.32);
          I.glocke(t, 82, sd * 16, 0.07);
          I.lead(t, 82, sd * 14, 0.06, 3200);
        }
        if (b === 6 && k >= 10) I.pauke(t, 34, 0.08 + 0.04 * (k - 10));
      },
    },
    pause: {
      titel: 'Pause', bpm: 72, schleife: true, laenge: 128, hall: 0.35, pegel: 0.6,
      schritt(s, t, I) {
        const b = Math.floor(s / 16) % 8, k = s % 16, sd = I.sd, bi = b % 4;
        const ch = PAUSE.ch[bi], r = PAUSE.r[bi];
        if (k === 0 || k === 10) I.kick(t, 0.32);
        if (k === 4 || k === 12) I.klick(t, 0.12, 1600);
        if (k % 2 === 0) I.hat(t, k % 4 === 2 ? 0.035 : 0.02);
        if (k === 0) { I.epiano(t, ch, sd * 6, 0.05); I.sub(t, r, sd * 7, 0.28); I.pad(t, ch, sd * 16, 0.025, 800, 1); }
        if (k === 7) I.epiano(t, ch.slice(1), sd * 5, 0.03);
        if (k === 10) I.sub(t, r + 7, sd * 4, 0.2);
        if (b >= 4) melodie(PAUSE.mel, bi, k, (m, d) => I.glocke(t, m, d * sd, 0.05));
      },
    },
  };

  /* ── Motor ──────────────────────────────────────────────────────────── */

  function init(opt) {
    if (ctx) return true;
    opt = opt || {};
    try { ctx = opt.ctx || new (window.AudioContext || window.webkitAudioContext)(); }
    catch (e) { ctx = null; return false; }
    const c = ctx;
    rauschBuf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
    const d = rauschBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;

    const comp = c.createDynamicsCompressor();
    comp.threshold.value = -10; comp.knee.value = 6; comp.ratio.value = 3;
    comp.attack.value = 0.01; comp.release.value = 0.25;
    comp.connect(opt.ziel || c.destination);
    master = c.createGain(); master.gain.value = stumm ? 0 : laut; master.connect(comp);
    duckG = c.createGain(); duckG.gain.value = 1; duckG.connect(master);
    musikBus = c.createGain(); musikBus.gain.value = 1; musikBus.connect(duckG);
    const conv = c.createConvolver(); conv.buffer = impuls(2.4, 3.2);
    const hallAus = c.createGain(); hallAus.gain.value = 0.8;
    hallIn = c.createGain(); hallIn.connect(conv); conv.connect(hallAus); hallAus.connect(duckG);
    return true;
  }

  function wecken() {
    if (!ctx && !init()) return false;
    if (ctx.state === 'suspended' && ctx.resume) ctx.resume();
    if (!timer) timer = setInterval(takt, 25);
    return true;
  }

  function neuerSpieler(name, blende, opt) {
    const st = STUECKE[name];
    const c = ctx;
    const t = c.currentTime + 0.05;
    const fade = c.createGain();
    const ein = st.einsatz === 'hart' ? 0.02 : Math.max(0.02, blende);
    fade.gain.setValueAtTime(0.0001, t);
    fade.gain.linearRampToValueAtTime(st.pegel, t + ein);
    fade.connect(musikBus);
    const send = c.createGain(); send.gain.value = st.hall; fade.connect(send); send.connect(hallIn);
    return {
      name, stueck: st, s: 0, naechste: t, fade, send, bpm: 0,
      fertig: false, wegAb: 0, stopZeit: null,
      danach: opt.danach || null, beiEnde: typeof opt.beiEnde === 'function' ? opt.beiEnde : null,
    };
  }

  function ausblenden(sp, dauer) {
    if (sp.stopZeit != null) return;
    const t = ctx.currentTime, g = sp.fade.gain;
    g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0.0001, t + dauer);
    sp.stopZeit = t + dauer; sp.wegAb = t + dauer + 0.3;
  }

  function takt() {
    if (!ctx) return;
    const jetzt = ctx.currentTime;
    const vorlauf = (typeof document !== 'undefined' && document.hidden) ? 1.6 : 0.2;
    const bis = jetzt + vorlauf;
    for (const sp of aktive.slice()) {
      const st = sp.stueck;
      if (sp.naechste < jetzt - 0.05) sp.naechste = jetzt + 0.02; // Zeitgeber hing: aufholen statt nachspielen
      while (!sp.fertig && sp.naechste < bis) {
        if (sp.stopZeit != null && sp.naechste >= sp.stopZeit) { sp.fertig = true; break; }
        if (!st.schleife && sp.s >= st.laenge) { einmalEnde(sp); break; }
        const bpm = typeof st.bpm === 'function' ? st.bpm(param) : st.bpm;
        const sd = 60 / bpm / 4;
        I.z = sp.fade; I.sd = sd; sp.bpm = bpm;
        try { st.schritt(sp.s, sp.naechste, I, param); } catch (e) { console.error('KJMusik', sp.name, e); }
        sp.s++; sp.naechste += sd;
      }
      if (sp.fertig && jetzt > sp.wegAb) {
        aktive.splice(aktive.indexOf(sp), 1);
        try { sp.fade.disconnect(); sp.send.disconnect(); } catch (e) { /* */ }
        if (aktuell === sp) aktuell = null;
      }
    }
    if (!aktive.length && timer) { clearInterval(timer); timer = null; }
  }

  function einmalEnde(sp) {
    sp.fertig = true;
    const aus = sp.stueck.ausklang || 2;
    sp.wegAb = sp.naechste + aus;
    const ms = Math.max(0, (sp.naechste - ctx.currentTime) * 1000);
    setTimeout(() => {
      if (sp.beiEnde) { try { sp.beiEnde(sp.name); } catch (e) { console.error(e); } }
      if (sp.danach && aktuell === sp) spiele(sp.danach, { blende: 2.5 });
    }, ms + aus * 500);
  }

  /** Stück starten oder dorthin überblenden.
   *  @param {string} name  lobby|brett|spannung|verrat|finale|sieg|pause
   *  @param {{blende?:number, neu?:boolean, amTakt?:boolean, danach?:string, beiEnde?:Function}} [opt] */
  function spiele(name, opt) {
    opt = opt || {};
    if (!STUECKE[name]) { console.warn('KJMusik: unbekanntes Stück', name); return false; }
    if (!wecken()) return false;
    if (aktuell && aktuell.name === name && !aktuell.fertig && aktuell.stopZeit == null && !opt.neu) return true;
    const blende = opt.blende == null ? 1.5 : Math.max(0, opt.blende);
    const alt = aktuell;
    const sp = neuerSpieler(name, blende, opt);
    if (alt && opt.amTakt && alt.stopZeit == null && !alt.fertig) {
      const sdAlt = 60 / (alt.bpm || 120) / 4;
      const rest = (16 - (alt.s % 16)) % 16;
      const start = alt.naechste + rest * sdAlt;
      const verschub = start - sp.naechste;
      if (verschub > 0) {
        sp.naechste = start;
        sp.fade.gain.cancelScheduledValues(0);
        sp.fade.gain.setValueAtTime(0.0001, start);
        sp.fade.gain.linearRampToValueAtTime(sp.stueck.pegel, start + (sp.stueck.einsatz === 'hart' ? 0.02 : Math.max(0.02, blende)));
        setTimeout(() => ausblenden(alt, Math.max(0.05, blende)), verschub * 1000);
      } else ausblenden(alt, Math.max(0.05, blende));
    } else if (alt) {
      ausblenden(alt, Math.max(0.05, sp.stueck.einsatz === 'hart' ? Math.min(blende, 0.4) : blende));
    }
    aktive.forEach((a) => { if (a !== alt && a !== sp) ausblenden(a, 0.3); });
    aktive.push(sp);
    aktuell = sp;
    return true;
  }

  /** Alles ausblenden. */
  function stop(blende) {
    if (!ctx) return;
    const d = blende == null ? 1.5 : Math.max(0.05, blende);
    aktive.forEach((sp) => ausblenden(sp, d));
    aktuell = null; vorPause = null;
  }

  /** Spielpause: merkt das laufende Stück, blendet in die Pausenmusik. */
  function pausieren(opt) {
    if (aktuell && aktuell.name !== 'pause' && aktuell.stueck.schleife) vorPause = aktuell.name;
    return spiele('pause', opt || { blende: 1.2 });
  }
  /** Zurück zum Stück vor der Pause (fängt vorn an, Phrasen bleiben ganz). */
  function fortsetzen(opt) {
    const ziel = vorPause; vorPause = null;
    if (ziel) return spiele(ziel, opt || { blende: 1.2 });
    stop(1.2); return true;
  }

  /** Spannung 0..1 (Minispiel-Stück): Tempo 124→150 bpm, mehr Schichten. */
  function spannung(x) { param.spannung = Math.min(1, Math.max(0, Number(x) || 0)); return param.spannung; }
  /** Bequem für Timer: rest/gesamt Sekunden → spannung. */
  function countdown(rest, gesamt) { return spannung(gesamt > 0 ? 1 - rest / gesamt : 0); }

  function lautstaerke(v) {
    if (v == null) return laut;
    laut = Math.min(1, Math.max(0, Number(v) || 0)); merken();
    if (master && !stumm) master.gain.setTargetAtTime(laut, ctx.currentTime, 0.05);
    return laut;
  }
  function setzeStumm(an) {
    if (an == null) return stumm;
    stumm = !!an; merken();
    if (master) master.gain.setTargetAtTime(stumm ? 0 : laut, ctx.currentTime, 0.05);
    return stumm;
  }

  /* Ducking: mehrere Anfragen gleichzeitig möglich, die tiefste gilt. */
  function duckAnwenden(zeit) {
    if (!duckG) return;
    let ziel = 1; ducks.forEach((v) => { ziel = Math.min(ziel, v); });
    const t = ctx.currentTime, g = duckG.gain;
    g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.setTargetAtTime(ziel, t, Math.max(0.01, zeit / 3));
  }
  /** Musik absenken, bis die zurückgegebene Funktion aufgerufen wird.
   *  @param {number} [tiefe] Faktor 0..1 (Standard .3) @param {{an?:number, ab?:number}} [opt]
   *  @returns {(ab?:number) => void} loslassen */
  function duck(tiefe, opt) {
    opt = opt || {};
    const id = ++duckId;
    ducks.set(id, tiefe == null ? 0.3 : Math.min(1, Math.max(0, tiefe)));
    duckAnwenden(opt.an == null ? 0.08 : opt.an);
    let frei = false;
    return function loslassen(ab) {
      if (frei) return; frei = true;
      ducks.delete(id); duckAnwenden(ab == null ? (opt.ab == null ? 0.5 : opt.ab) : ab);
    };
  }
  /** Für eine feste Dauer absenken (z. B. ein Soundeffekt von 1,2 s). */
  function duckKurz(sek, tiefe) { const l = duck(tiefe); setTimeout(() => l(), Math.max(0, sek) * 1000); return l; }
  function duckAus() { ducks.clear(); duckAnwenden(0.4); }

  function status() {
    const sp = aktuell;
    return {
      stueck: sp ? sp.name : null,
      titel: sp ? sp.stueck.titel : null,
      takt: sp ? Math.floor((sp.s % (sp.stueck.laenge || 128)) / 16) + 1 : 0,
      schritt: sp ? sp.s : 0,
      bpm: sp ? Math.round(sp.bpm) : 0,
      spannung: param.spannung,
      laut, stumm,
      duck: duckG ? Math.round(duckG.gain.value * 100) / 100 : 1,
      laufend: aktive.length,
      kontext: ctx ? ctx.state : 'keiner',
    };
  }
  function stuecke() { return Object.keys(STUECKE).map((k) => ({ name: k, titel: STUECKE[k].titel, schleife: STUECKE[k].schleife })); }

  window.KJMusik = {
    init, spiele, stop, pausieren, fortsetzen, spannung, countdown,
    lautstaerke, stumm: setzeStumm, duck, duckKurz, duckAus,
    status, stuecke,
    get ctx() { return ctx; },
  };
})();
