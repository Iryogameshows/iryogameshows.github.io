/* ═══ NUR FÜR DEN PROTOTYP — beim Einbau NICHT übernehmen ═══════════════════
   Wörtliche Kopie aus js/intro.js (INTRO_TON, introNote, introZufall,
   introF) und js/core.js (escapeHtml), damit der Prototyp ohne die App
   läuft. In der Show gibt es all das schon. Stand der Kopie: 2026-12-19. */

function introZufall(a, b){ return a + Math.random() * (b - a); }
function introF(n){ return n.toFixed(2); }
const INTRO_TON = {
  ctx: null, out: null, buf: null,
  /** @type {AudioScheduledSourceNode[]} */
  nodes: [],
  /** Neuer Durchlauf; gibt die Startzeit zurück, oder -1 ohne WebAudio.
   *  @returns {number} */
  neu(){
    try {
      if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    } catch { return -1; }
    const c = this.ctx;
    if (!this.buf){
      this.buf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
      const d = this.buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    this.stop();
    if (c.state === 'suspended' && c.resume) c.resume();
    const comp = c.createDynamicsCompressor();
    comp.threshold.value = -12; comp.ratio.value = 4;
    comp.connect(c.destination);
    this.out = c.createGain();
    this.out.gain.value = .8;
    this.out.connect(comp);
    return c.currentTime + .06;
  },
  stop(){
    this.nodes.forEach(n => { try { n.stop(); } catch {} });
    this.nodes = [];
    if (this.out){ try { this.out.disconnect(); } catch {} this.out = null; }
  },
  /* Beim Wegklicken weich aus statt hart abgeschnitten. */
  ausblenden(){
    if (!this.out || !this.ctx) return;
    this.out.gain.setTargetAtTime(0, this.ctx.currentTime, .12);
    const out = this.out;
    setTimeout(() => { if (this.out === out) this.stop(); }, 900);
  },
  /** @param {number} v @param {AudioNode} [ziel] */
  gain(v, ziel){ const g = this.ctx.createGain(); g.gain.value = v; g.connect(ziel || this.out); return g; },
  /** @param {BiquadFilterType} typ @param {number} f @param {number} q @param {AudioNode} ziel */
  filter(typ, f, q, ziel){ const b = this.ctx.createBiquadFilter(); b.type = typ; b.frequency.value = f; if (q) b.Q.value = q; b.connect(ziel); return b; },
  /** @param {OscillatorType} typ @param {number} f @param {number} t @param {number} dauer @param {AudioNode} ziel */
  osz(typ, f, t, dauer, ziel){
    const o = this.ctx.createOscillator(); o.type = typ; o.frequency.setValueAtTime(f, t);
    o.connect(ziel); o.start(t); o.stop(t + dauer); this.nodes.push(o); return o;
  },
  /** @param {number} t @param {number} dauer @param {AudioNode} ziel */
  rauschen(t, dauer, ziel){
    const s = this.ctx.createBufferSource(); s.buffer = this.buf; s.loop = true;
    s.playbackRate.value = .9 + Math.random() * .2;
    s.connect(ziel); s.start(t, Math.random()); s.stop(t + dauer); this.nodes.push(s); return s;
  },
  /** Hüllkurve: Anstieg a, halten, exponentiell ausklingen r.
   *  @param {number} t @param {number} a @param {number} wert @param {number} halten @param {number} r @param {AudioNode} [ziel] */
  huelle(t, a, wert, halten, r, ziel){
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(wert, t + a);
    g.gain.setValueAtTime(wert, t + a + halten);
    g.gain.exponentialRampToValueAtTime(.0001, t + a + halten + r);
    g.connect(ziel || this.out);
    return g;
  },
  /** @param {number} t @param {number} [v] */
  kick(t, v){
    v = v == null ? 1 : v;
    const g = this.huelle(t, .002, v, .02, .34);
    const o = this.osz('sine', 160, t, .45, g); o.frequency.exponentialRampToValueAtTime(42, t + .13);
    const k = this.huelle(t, .001, v * .25, 0, .02);
    this.rauschen(t, .03, this.filter('highpass', 3000, 0, k));
  },
  /** @param {number} t @param {number} [v] */
  snare(t, v){
    v = v == null ? .55 : v;
    const g = this.huelle(t, .001, v, 0, .2);
    this.rauschen(t, .25, this.filter('highpass', 1400, 0, g));
    this.osz('triangle', 190, t, .15, this.huelle(t, .001, v * .6, 0, .1));
  },
  /** @param {number} t @param {number} [v] */
  hat(t, v){
    v = v == null ? .18 : v;
    this.rauschen(t, .08, this.filter('highpass', 7500, 0, this.huelle(t, .001, v, 0, .045)));
  },
  /** @param {number} t @param {number} [v] */
  becken(t, v){
    v = v == null ? .35 : v;
    this.rauschen(t, 2, this.filter('highpass', 5000, 0, this.huelle(t, .002, v, 0, 1.8)));
  },
  /** Tiefer Einschlag mit Grollen.
   *  @param {number} t @param {number} [v] */
  aufprall(t, v){
    v = v == null ? 1 : v;
    const g = this.huelle(t, .003, v, 0, 3);
    const o = this.osz('sine', 95, t, 3.2, g); o.frequency.exponentialRampToValueAtTime(28, t + 1.5);
    const lp = this.filter('lowpass', 1600, 0, this.huelle(t, .002, v * .65, 0, 1.6));
    lp.frequency.setValueAtTime(1600, t); lp.frequency.exponentialRampToValueAtTime(140, t + 1.4);
    this.rauschen(t, 1.8, lp);
  },
  /** Rauschen, das in der Tonhöhe hochläuft - der Anlauf vor einem Schlag.
   *  @param {number} t @param {number} dauer @param {number} [v] */
  anstieg(t, dauer, v){
    v = v == null ? .45 : v;
    const g = this.ctx.createGain(); g.connect(this.out);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + dauer - .03); g.gain.setValueAtTime(0, t + dauer);
    const bp = this.filter('bandpass', 250, 5, g);
    bp.frequency.setValueAtTime(250, t); bp.frequency.exponentialRampToValueAtTime(5500, t + dauer);
    this.rauschen(t, dauer + .05, bp);
  },
  /** Luftzug für einen Schnitt.
   *  @param {number} t @param {number} dauer @param {number} v @param {number} von @param {number} bis */
  wisch(t, dauer, v, von, bis){
    const g = this.ctx.createGain(); g.connect(this.out);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + dauer * .55); g.gain.exponentialRampToValueAtTime(.0001, t + dauer);
    const bp = this.filter('bandpass', von, 2.5, g);
    bp.frequency.setValueAtTime(von, t); bp.frequency.exponentialRampToValueAtTime(bis, t + dauer);
    this.rauschen(t, dauer + .05, bp);
  },
  /** Fläche: verstimmte Sägezähne durch einen Tiefpass.
   *  @param {number} t @param {number[]} freqs @param {number} dauer @param {number} v @param {number} cutoff @param {number} a */
  flaeche(t, freqs, dauer, v, cutoff, a){
    const g = this.huelle(t, a, v, Math.max(0, dauer - a - 1.5), 1.5);
    const lp = this.filter('lowpass', cutoff, .7, g);
    freqs.forEach(f => [-.004, .004].forEach(dt => this.osz('sawtooth', f * (1 + dt), t, dauer + .2, lp)));
  },
  /** Bläser-Stoß: Sägezahn-Akkord, Filter öffnet und schließt schnell.
   *  @param {number} t @param {number[]} freqs @param {number} v @param {number} dauer */
  stoss(t, freqs, v, dauer){
    const g = this.huelle(t, .015, v, dauer * .3, dauer * .7);
    const lp = this.filter('lowpass', 400, 1.2, g);
    lp.frequency.setValueAtTime(400, t); lp.frequency.exponentialRampToValueAtTime(3800, t + .06); lp.frequency.exponentialRampToValueAtTime(700, t + dauer);
    freqs.forEach(f => [-.006, 0, .006].forEach(dt => this.osz('sawtooth', f * (1 + dt), t, dauer + .1, lp)));
  },
  /** Glocke.
   *  @param {number} t @param {number} f @param {number} v @param {number} dauer */
  ping(t, f, v, dauer){
    this.osz('sine', f, t, dauer + .1, this.huelle(t, .002, v, 0, dauer));
    this.osz('sine', f * 2.76, t, dauer, this.huelle(t, .002, v * .25, 0, dauer * .5));
  },
  /** Chiptune: Rechteckton mit hartem Ende.
   *  @param {number} t @param {number} f @param {number} dauer @param {number} [v] @param {OscillatorType} [typ] */
  piep(t, f, dauer, v, typ){
    v = v == null ? .08 : v;
    this.osz(typ || 'square', f, t, dauer + .02, this.huelle(t, .002, v, dauer * .8, dauer * .2));
  },
  /** @param {number} t @param {number} f @param {number} dauer @param {number} v */
  bass(t, f, dauer, v){
    const lp = this.filter('lowpass', 500, 2, this.huelle(t, .005, v, dauer * .5, dauer * .5));
    lp.frequency.setValueAtTime(1400, t); lp.frequency.exponentialRampToValueAtTime(260, t + dauer);
    this.osz('sawtooth', f, t, dauer + .05, lp);
    this.osz('square', f / 2, t, dauer + .05, this.gain(.4, lp));
  },
  /** Kurzer Klick: Schalter, Ratsche, Relais.
   *  @param {number} t @param {number} v @param {number} f */
  klick(t, v, f){
    this.rauschen(t, .03, this.filter('bandpass', f, 1.5, this.huelle(t, .0005, v, 0, .018)));
  },
  /** Ton, der in der Höhe gleitet: Laser, Tom, Knarzen.
   *  @param {number} t @param {number} von @param {number} bis @param {number} dauer @param {number} v @param {OscillatorType} [typ] */
  gleit(t, von, bis, dauer, v, typ){
    const o = this.osz(typ || 'sine', von, t, dauer + .05, this.huelle(t, .004, v, dauer * .4, dauer * .6));
    o.frequency.exponentialRampToValueAtTime(bis, t + dauer);
  },
  /** Trommelwirbel, immer dichter und lauter.
   *  @param {number} t @param {number} dauer @param {number} v */
  wirbel(t, dauer, v){
    for (let s = 0; s < dauer; ){
      const p = s / dauer;
      this.snare(t + s, v * (.3 + .7 * p) * (.85 + Math.random() * .3));
      s += .07 - .035 * p;
    }
  },
};
function introNote(m){ return 440 * Math.pow(2, (m - 69) / 12); }
function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
/* In der Show: SFX.enabled (Ton-Schalter). */
const SFX = { enabled: true };
