// @ts-check
/* KronenSfx — Soundeffekte für KRONENJAGD.
   Klassisches Skript, legt nur window.KronenSfx an. Nur WebAudio-Synthese,
   keine Tondateien (Show läuft offline).

   Name bewusst NICHT "SFX": js/core.js hat schon ein globales `const SFX`
   (Buzzer, Punkt, richtig, falsch). Zwei gleichnamige Konstanten im selben
   globalen Raum werfen einen SyntaxError und legen die ganze Seite lahm.

   Aufbau der Signalkette (einmal je AudioContext):
     Stimme (Gain je Auslösung) ─┬─> Bus ─> Kompressor ─> Limiter ─> Master ─> Ziel
                                 └─> Hall-Send ─> Faltungshall ─┘
   - Stimme: Pegel = NORM[name] * laut * Zufallsstreuung * Dichtefaktor.
   - Dichtefaktor 1/sqrt(n+1): läuft derselbe Effekt schon n-mal, wird der
     neue leiser. 8 gleichzeitige Würfel addieren sich so auf etwa +4 dB statt
     +18 dB. Darüber Kompressor (weich) und Limiter (hart, -1 dBFS).
   - NORM: gemessen, siehe SFX.md ("Normierung"). Ziel ist gleiche gefühlte
     Lautheit je Klasse (leise / normal / gross), nicht gleiche Spitze. */
(function(){
  'use strict';

  /** @typedef {{bei?:number, laut?:number}} Opt */
  /** @typedef {{c:BaseAudioContext, t:number, v:GainNode, verb:AudioNode, noise:AudioBuffer,
   *   r:(a:number)=>number, cent:number}} Env */

  // ── Normierung, Klasse, Ducking, Dichte ─────────────────────────────────
  // norm: Faktor auf die rohe Stimme (aus kalibrieren() übernommen, gerundet).
  // duck: wie stark Musik weichen soll (0..1), dauer in s (für den Ducking-Hook).
  // max:  höchstens so viele gleichzeitige Stimmen dieses Effekts.
  /** @type {Record<string,{norm:number, klasse:'leise'|'normal'|'gross', duck:number, dauer:number, max:number}>} */
  const TAB = {
    wuerfelRollen:     { norm:1.00, klasse:'normal', duck:.2,  dauer:1.0, max:8 },
    wuerfelLanden:     { norm:1.00, klasse:'normal', duck:.2,  dauer:.4,  max:8 },
    schritt:           { norm:1.00, klasse:'leise',  duck:0,   dauer:.25, max:4 },
    muenzePlus:        { norm:1.00, klasse:'normal', duck:.2,  dauer:.5,  max:6 },
    muenzeMinus:       { norm:1.00, klasse:'normal', duck:.2,  dauer:.6,  max:6 },
    muenzenRegen:      { norm:1.00, klasse:'normal', duck:.3,  dauer:1.2, max:3 },
    kroneGewonnen:     { norm:1.00, klasse:'gross',  duck:.8,  dauer:2.4, max:2 },
    kronenfeldSpringt: { norm:1.00, klasse:'normal', duck:.4,  dauer:1.1, max:2 },
    dieb:              { norm:1.00, klasse:'normal', duck:.5,  dauer:.9,  max:3 },
    schildBlockt:      { norm:1.00, klasse:'normal', duck:.5,  dauer:1.0, max:3 },
    tausch:            { norm:1.00, klasse:'normal', duck:.4,  dauer:.8,  max:3 },
    ereigniskarte:     { norm:1.00, klasse:'normal', duck:.4,  dauer:1.0, max:2 },
    ladenKasse:        { norm:1.00, klasse:'normal', duck:.3,  dauer:1.0, max:3 },
    abstimmung:        { norm:1.00, klasse:'leise',  duck:0,   dauer:.2,  max:8 },
    trommelwirbel:     { norm:1.00, klasse:'normal', duck:.7,  dauer:3,   max:1 },
    tusch:             { norm:1.00, klasse:'gross',  duck:.8,  dauer:2.0, max:2 },
    richtig:           { norm:1.00, klasse:'normal', duck:.5,  dauer:.9,  max:3 },
    falsch:            { norm:1.00, klasse:'normal', duck:.5,  dauer:.7,  max:3 },
    tick:              { norm:1.00, klasse:'leise',  duck:0,   dauer:.1,  max:2 },
    tickLetzte:        { norm:1.00, klasse:'normal', duck:.3,  dauer:.3,  max:2 },
    zeitUm:            { norm:1.00, klasse:'gross',  duck:.7,  dauer:1.0, max:1 },
    duellGong:         { norm:1.00, klasse:'gross',  duck:.8,  dauer:3.5, max:1 },
    verrat:            { norm:1.00, klasse:'gross',  duck:.8,  dauer:1.8, max:1 },
    pauseRein:         { norm:1.00, klasse:'normal', duck:0,   dauer:.7,  max:1 },
    pauseRaus:         { norm:1.00, klasse:'normal', duck:0,   dauer:.6,  max:1 },
    finaleSchlag:      { norm:1.00, klasse:'gross',  duck:1,   dauer:3.5, max:1 },
    applaus:           { norm:1.00, klasse:'normal', duck:.5,  dauer:3,   max:2 },
    plopp:             { norm:1.00, klasse:'leise',  duck:0,   dauer:.2,  max:4 },
    gegenstand:        { norm:1.00, klasse:'normal', duck:.3,  dauer:.8,  max:3 },
    minispielStart:    { norm:1.00, klasse:'normal', duck:.6,  dauer:1.2, max:1 },
    kroneVerloren:     { norm:1.00, klasse:'normal', duck:.5,  dauer:1.3, max:2 },
  };
  /* Messwerte aus kalibrieren() (Chrome, 44,1 kHz, RMS im lautesten 300-ms-
     Fenster, ohne Kompressor). Wird unten in TAB.norm eingetragen. */
  const NORM = /*NORM*/{
    wuerfelRollen:3.24, wuerfelLanden:1.32, schritt:1.39, muenzePlus:2.02, muenzeMinus:2.16, muenzenRegen:1.83,
    kroneGewonnen:1.1, kronenfeldSpringt:1.82, dieb:1.74, schildBlockt:0.98, tausch:2.47, ereigniskarte:1.6,
    ladenKasse:1.94, abstimmung:1.86, trommelwirbel:0.79, tusch:0.83, richtig:1.39, falsch:1.48, tick:2.73,
    tickLetzte:1.71, zeitUm:1.87, duellGong:0.66, verrat:0.71, pauseRein:1.43, pauseRaus:1.73, finaleSchlag:0.54,
    applaus:4.65, plopp:1.37, gegenstand:2.34, minispielStart:1.91, kroneVerloren:1.82,
  }/*/NORM*/;
  Object.keys(NORM).forEach(k => { if (TAB[k]) TAB[k].norm = NORM[k]; });

  // Zielpegel je Klasse (RMS); kalibrieren() rechnet daraus norm.
  const ZIEL = { leise: .07, normal: .12, gross: .17 };

  // Töne (Hz). Pentatonik für Schritte und Abstimmungen: kein Ton beisst sich.
  const N = { G3:196, A3:220, Bb3:233.08, C4:261.63, Db4:277.18, D4:293.66, E4:329.63, Fs4:369.99,
    G4:392, Ab4:415.3, A4:440, B4:493.88, C5:523.25, D5:587.33, E5:659.25, G5:783.99, Gs5:830.61,
    A5:880, B5:987.77, C6:1046.5, D6:1174.7, E6:1318.5, G6:1567.98, A6:1760, C7:2093, E7:2637 };
  const PENTA = [0, 2, 4, 7, 9];
  /** @param {number} grund @param {number} stufe */
  const penta = (grund, stufe) => grund * Math.pow(2, (PENTA[stufe % 5] + 12 * Math.floor(stufe / 5)) / 12);

  // ── Zustand ─────────────────────────────────────────────────────────────
  /** @type {AudioContext|null} */ let ctx = null;
  /** @type {{bus:GainNode, verb:AudioNode, master:GainNode, noise:AudioBuffer}|null} */ let kette = null;
  /** @type {AudioNode|null} */ let fremdZiel = null;
  let lautstaerke = .8, stumm = false, folgeKern = true;
  /** @type {Record<string, {ende:number, stop:()=>void}[]>} laufende Stimmen je Effekt */
  const laufend = {};
  /** @type {Set<GainNode[]>} */ const stimmen = new Set();
  /** @type {((staerke:number, dauer:number, name:string)=>void)|null} */ let duckHook = null;

  /** @param {BaseAudioContext} c @param {number} sek */
  function rauschBuffer(c, sek){
    const b = c.createBuffer(1, Math.floor(c.sampleRate * sek), c.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return b;
  }
  /** Kurzer Raum: abklingendes Rauschen als Impulsantwort (wie SFX in core.js).
   *  @param {BaseAudioContext} c */
  function hallBuffer(c, sek, abfall){
    const n = Math.floor(c.sampleRate * sek), b = c.createBuffer(2, n, c.sampleRate);
    for (let ch = 0; ch < 2; ch++){
      const d = b.getChannelData(ch);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, abfall);
    }
    return b;
  }
  /** Signalkette für einen Kontext bauen.
   *  @param {BaseAudioContext} c @param {AudioNode} ziel @param {boolean} mitDynamik */
  function baueKette(c, ziel, mitDynamik){
    const master = c.createGain(); master.gain.value = mitDynamik ? (stumm ? 0 : lautstaerke) : 1;
    master.connect(ziel);
    const bus = c.createGain(); bus.gain.value = 1;
    const sum = c.createGain();
    if (mitDynamik){
      const comp = c.createDynamicsCompressor();
      comp.threshold.value = -16; comp.knee.value = 8; comp.ratio.value = 3.5;
      comp.attack.value = .004; comp.release.value = .22;
      const lim = c.createDynamicsCompressor();
      lim.threshold.value = -2; lim.knee.value = 0; lim.ratio.value = 20;
      lim.attack.value = .001; lim.release.value = .12;
      sum.connect(comp); comp.connect(lim); lim.connect(master);
    } else sum.connect(master);
    bus.connect(sum);
    const conv = c.createConvolver(); conv.buffer = hallBuffer(c, 1.6, 2.8);
    const hg = c.createGain(); hg.gain.value = .5;
    conv.connect(hg); hg.connect(sum);
    return { bus, verb: conv, master, noise: rauschBuffer(c, 2) };
  }
  function ac(){
    if (!ctx){
      const AC = window.AudioContext || /** @type {any} */ (window).webkitAudioContext;
      ctx = new AC();
    }
    if (!kette) kette = baueKette(/** @type {AudioContext} */ (ctx), fremdZiel || /** @type {AudioContext} */ (ctx).destination, true);
    // Nur ein Live-Kontext wird geweckt; ein OfflineAudioContext (Prüfung) startet per startRendering.
    if (ctx && ctx.state === 'suspended' && typeof ctx.resume === 'function' && !(typeof OfflineAudioContext !== 'undefined' && ctx instanceof OfflineAudioContext)) ctx.resume();
    return /** @type {AudioContext} */ (ctx);
  }

  // ── Bausteine (alle auf einer Env, Zeiten relativ zu env.t) ──────────────
  /** Ton mit Teiltönen und Hüllkurve.
   * @param {Env} E @param {number} f @param {number} at @param {number} dur
   * @param {{g?:number, a?:number, typ?:OscillatorType, p?:number[][], hell?:number,
   *   send?:number, glide?:number, glideZeit?:number, halten?:number, lp?:number, cent?:number}} [o] */
  function ton(E, f, at, dur, o){
    o = o || {};
    const c = E.c, t = E.t + at, g = o.g == null ? .3 : o.g;
    const cent = (o.cent == null ? E.cent : o.cent);
    const out = c.createGain();
    const a = o.a == null ? .006 : o.a, h = o.halten || 0;
    out.gain.setValueAtTime(.0001, t);
    out.gain.linearRampToValueAtTime(g, t + a);
    if (h) out.gain.setValueAtTime(g, t + a + h);
    out.gain.exponentialRampToValueAtTime(.0001, t + Math.max(dur, a + h + .01));
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = .7;
    const hell = o.hell || 8;
    lp.frequency.setValueAtTime(o.lp || Math.min(16000, f * hell), t);
    if (!o.lp) lp.frequency.exponentialRampToValueAtTime(Math.max(250, f * 1.5), t + dur);
    out.connect(lp); lp.connect(E.v);
    const send = o.send == null ? .2 : o.send;
    if (send > 0){ const sg = c.createGain(); sg.gain.value = send; lp.connect(sg); sg.connect(E.verb); }
    (o.p || [[1, 1]]).forEach(([m, pg]) => {
      const osc = c.createOscillator(); osc.type = o.typ || 'sine';
      osc.frequency.setValueAtTime(f * m, t);
      osc.detune.value = cent;
      if (o.glide) osc.frequency.exponentialRampToValueAtTime(o.glide * m, t + (o.glideZeit || dur));
      const gg = c.createGain();
      gg.gain.setValueAtTime(pg, t);
      if (m > 1.01) gg.gain.exponentialRampToValueAtTime(Math.max(.0001, pg * .01), t + dur * .55);
      osc.connect(gg); gg.connect(out);
      osc.start(t); osc.stop(t + dur + .05);
    });
    return out;
  }
  /** Gefiltertes Rauschen mit Hüllkurve.
   * @param {Env} E @param {number} at @param {number} dur
   * @param {{g?:number, a?:number, typ?:BiquadFilterType, f?:number, f2?:number, q?:number,
   *   send?:number, halten?:number, lin?:boolean}} [o] */
  function rausch(E, at, dur, o){
    o = o || {};
    const c = E.c, t = E.t + at, g = o.g == null ? .3 : o.g, a = o.a == null ? .002 : o.a;
    const src = c.createBufferSource(); src.buffer = E.noise; src.loop = true;
    src.playbackRate.value = E.r(.08);
    const fl = c.createBiquadFilter(); fl.type = o.typ || 'bandpass';
    fl.frequency.setValueAtTime(o.f || 2000, t);
    if (o.f2) fl.frequency.exponentialRampToValueAtTime(o.f2, t + dur);
    fl.Q.value = o.q == null ? 1 : o.q;
    const env = c.createGain();
    env.gain.setValueAtTime(.0001, t);
    env.gain.linearRampToValueAtTime(g, t + a);
    if (o.halten) env.gain.setValueAtTime(g, t + a + o.halten);
    if (o.lin) env.gain.linearRampToValueAtTime(.0001, t + dur);
    else env.gain.exponentialRampToValueAtTime(.0001, t + Math.max(dur, a + (o.halten || 0) + .005));
    src.connect(fl); fl.connect(env); env.connect(E.v);
    const send = o.send == null ? .1 : o.send;
    if (send > 0){ const sg = c.createGain(); sg.gain.value = send; env.connect(sg); sg.connect(E.verb); }
    src.start(t, Math.random() * 1.5); src.stop(t + dur + .05);
    return fl;
  }
  /** Dumpfer Schlag (Sinus mit fallender Tonhöhe). @param {Env} E */
  function schlag(E, at, f0, f1, dur, g){
    ton(E, f0, at, dur, { g, glide: f1, glideZeit: dur * .35, a: .002, send: .05, lp: 2000 });
  }
  /** Holz-/Würfelklick. @param {Env} E */
  function klick(E, at, f, g){
    rausch(E, at, .025, { f, q: 2.5, g, send: .04 });
    ton(E, f * .32, at, .04, { g: g * .5, typ: 'triangle', send: 0, cent: 0, lp: 4000 });
  }

  // ── Effekte ─────────────────────────────────────────────────────────────
  // Jeder Effekt bekommt (E, o) und gibt seine Länge in s zurück.
  /** @type {Record<string,(E:Env, o:any)=>number>} */
  const FX = {
    // Würfel im Becher: Klicks, die sich verlangsamen, dazu leises Grollen.
    wuerfelRollen(E, o){
      const dauer = (o.dauer || .85) * E.r(.12);
      let t = 0, abstand = .028;
      while (t < dauer){
        klick(E, t, 1800 + Math.random() * 2800, .22 + Math.random() * .2);
        t += abstand * (.7 + Math.random() * .6);
        abstand *= 1.09;
      }
      rausch(E, 0, dauer, { typ: 'lowpass', f: 500, q: .5, g: .1, a: .05, send: 0 });
      return dauer + .1;
    },
    // Aufschlag: dumpf + Klack, zwei kleine Nachhüpfer.
    wuerfelLanden(E, o){
      const f = 150 * E.r(.15);
      schlag(E, 0, f, 55, .14, .55);
      klick(E, 0, 2600 * E.r(.2), .45);
      klick(E, .075 * E.r(.2), 3000 * E.r(.2), .22);
      klick(E, .13 * E.r(.2), 3300 * E.r(.2), .1);
      return .4;
    },
    // Figur setzt ein Feld weiter: Marimba, Tonhöhe steigt mit o.n (0, 1, 2 …).
    schritt(E, o){
      const n = Math.max(0, Math.min(14, o.n | 0));
      const f = penta(N.C5, n);
      ton(E, f, 0, .2, { g: .32 + n * .01, p: [[1, 1], [3.98, .18], [9.2, .04]], hell: 6, send: .12, cent: E.cent * .2 });
      klick(E, 0, 1500, .08);
      return .25;
    },
    // Münze +: der klassische Zweiklang, metallisch.
    muenzePlus(E){
      const p = [[1, 1], [2.4, .25], [5.1, .08]];
      ton(E, N.B5, 0, .08, { g: .22, p, hell: 5, send: .1 });
      ton(E, N.E6, .07, .42, { g: .24, p, hell: 5, send: .25 });
      rausch(E, .07, .05, { f: 7000, q: 1.5, g: .05 });
      return .5;
    },
    // Münze −: fallendes, gedämpftes Rutschen mit dumpfem Klirr.
    muenzeMinus(E){
      ton(E, N.E5, 0, .35, { g: .25, typ: 'triangle', glide: N.A4 * .75, glideZeit: .32, lp: 1800, send: .1 });
      ton(E, N.B4, .14, .4, { g: .14, p: [[1, 1], [2.4, .2]], hell: 2.5, send: .12 });
      klick(E, .02, 1200, .12);
      return .6;
    },
    // Viele Münzen: o.anzahl (Standard 12) Klirrer, verteilt über ~1 s.
    muenzenRegen(E, o){
      const n = Math.max(3, Math.min(40, o.anzahl || 12));
      const lang = Math.min(1.3, .4 + n * .04);
      for (let i = 0; i < n; i++){
        const at = Math.pow(Math.random(), .8) * lang;
        const f = 1800 + Math.random() * 2600;
        ton(E, f, at, .12 + Math.random() * .12, { g: .1 + Math.random() * .08, p: [[1, 1], [2.32, .35], [4.25, .12]], hell: 4, send: .2, cent: 0 });
      }
      ton(E, N.E6, lang, .5, { g: .14, p: [[1, 1], [2.4, .25]], hell: 5, send: .3 });
      return lang + .5;
    },
    // Krone: Blech-Fanfare (Sägezahn durch Tiefpass) + Glitzer + Pauke.
    kroneGewonnen(E){
      const blech = { typ: /** @type {OscillatorType} */ ('sawtooth'), lp: 2600, send: .3, a: .02 };
      ton(E, N.G4, 0, .14, { ...blech, g: .14 });
      ton(E, N.G4, .15, .14, { ...blech, g: .14 });
      [N.C5, N.E5, N.G5].forEach(f => ton(E, f, .3, 1.8, { ...blech, g: .1, halten: .6, a: .03 }));
      ton(E, N.C4, .3, 1.8, { ...blech, g: .1, halten: .6, lp: 1200 });
      schlag(E, .3, 110, 45, .6, .5);
      rausch(E, .3, 1.6, { typ: 'highpass', f: 6000, g: .08, send: .3 });
      [N.C6, N.E6, N.G6, N.C7, N.E7].forEach((f, i) =>
        ton(E, f, .45 + i * .07, .6, { g: .08, p: [[1, 1], [2.76, .2]], send: .45, cent: 0 }));
      return 2.4;
    },
    // Kronenfeld springt weiter: Wusch hoch, dann Glitzer bei der Landung.
    kronenfeldSpringt(E){
      rausch(E, 0, .45, { f: 400, f2: 5000, q: 4, g: .3, a: .2, lin: true, send: .2 });
      [N.G5, N.C6, N.E6, N.G6].forEach((f, i) =>
        ton(E, f, .42 + i * .05, .5, { g: .13, p: [[1, 1], [2.76, .22], [5.4, .08]], send: .4 }));
      return 1.1;
    },
    // Dieb: Schleich-Pizzicato chromatisch abwärts, dann Wegschnappen.
    dieb(E){
      [N.A4, N.Ab4, N.G4, N.Fs4].forEach((f, i) =>
        ton(E, f, i * .085, .09, { g: .26, typ: 'triangle', lp: 2200, send: .06 }));
      rausch(E, .36, .16, { typ: 'highpass', f: 900, f2: 7000, g: .25, a: .08, lin: true });
      ton(E, N.E6, .48, .25, { g: .12, p: [[1, 1], [2.4, .3]], glide: N.A6, glideZeit: .1, send: .2 });
      return .9;
    },
    // Schild blockt: metallischer Klang (unharmonische Teiltöne) + Aufprall.
    schildBlockt(E){
      const f = 420 * E.r(.05);
      ton(E, f, 0, .95, { g: .3, p: [[1, 1], [2.32, .6], [4.25, .35], [6.63, .2], [8.9, .1]], hell: 12, a: .001, send: .3 });
      rausch(E, 0, .08, { f: 3200, q: 1.2, g: .4 });
      schlag(E, 0, 120, 60, .18, .4);
      return 1.0;
    },
    // Platztausch: zwei Gleittöne kreuzen sich, darunter ein Wusch.
    tausch(E){
      ton(E, 300, 0, .38, { g: .17, typ: 'triangle', glide: 900, glideZeit: .34, lp: 3000, send: .2, a: .03 });
      ton(E, 900, 0, .38, { g: .17, typ: 'triangle', glide: 300, glideZeit: .34, lp: 3000, send: .2, a: .03 });
      rausch(E, 0, .38, { f: 800, f2: 2500, q: 2, g: .12, a: .15, lin: true });
      ton(E, N.C6, .36, .35, { g: .14, p: [[1, 1], [2.76, .2]], send: .3 });
      ton(E, N.G6, .36, .35, { g: .08, p: [[1, 1]], send: .3 });
      return .8;
    },
    // Ereigniskarte: Karte umdrehen (zwei Schnipser) + rätselhafter Glockenlauf (übermäßig).
    ereigniskarte(E){
      rausch(E, 0, .03, { f: 3500, q: 2, g: .35 });
      rausch(E, .06, .04, { f: 2600, q: 2, g: .3 });
      [N.C5, N.E5, N.Gs5, N.C6].forEach((f, i) =>
        ton(E, f, .12 + i * .09, .6, { g: .15, p: [[1, 1], [2.76, .25], [5.4, .08]], send: .4 }));
      return 1.0;
    },
    // Laden-Kasse: Mechanik-Rattern, dann Glocke "Ka-tsching".
    ladenKasse(E){
      for (let i = 0; i < 5; i++) klick(E, i * .028, 1400 + i * 200, .18);
      rausch(E, .14, .08, { f: 1800, q: 1, g: .2 });
      ton(E, N.C7, .2, .9, { g: .16, p: [[1, 1], [2.76, .3], [5.4, .1]], send: .3, a: .001 });
      ton(E, N.E7, .2, .7, { g: .11, p: [[1, 1], [2.76, .2]], send: .3, a: .001 });
      return 1.1;
    },
    // Abstimmung eingegangen: weicher Plopp nach oben. o.index (0..7) wählt
    // die Stufe, so ergeben acht Stimmen eine kleine Melodie statt Gleichklang.
    abstimmung(E, o){
      const i = o.index == null ? Math.floor(Math.random() * 5) : o.index;
      const f = penta(N.G4, i % 8);
      ton(E, f * .7, 0, .12, { g: .3, glide: f, glideZeit: .04, send: .1, p: [[1, 1], [2, .15]], cent: 0 });
      klick(E, 0, 2500, .06);
      return .2;
    },
    // Trommelwirbel mit Crescendo. o.dauer (s, Standard 2.5), o.tusch (Standard true).
    trommelwirbel(E, o){
      const d = o.dauer || 2.5;
      let t = 0, i = 0;
      while (t < d){
        const st = .18 + .55 * Math.pow(t / d, 1.6);
        const g = st * (i % 2 ? .85 : 1) * E.r(.15);
        rausch(E, t, .07, { typ: 'highpass', f: 1500, g, send: .1 });
        ton(E, 185, t, .05, { g: g * .35, typ: 'triangle', send: 0, cent: 0, lp: 1200 });
        t += .032 * E.r(.12); i++;
      }
      if (o.tusch !== false) FX.tusch(Object.assign({}, E, { t: E.t + d }), {});
      return d + (o.tusch !== false ? 2 : .1);
    },
    // Tusch / Auflösung: Pauke + Becken + Akkord.
    tusch(E){
      schlag(E, 0, 140, 42, .5, .7);
      rausch(E, 0, 1.8, { typ: 'highpass', f: 5000, g: .25, send: .3 });
      rausch(E, 0, .12, { f: 1800, q: .8, g: .3 });
      [N.C4, N.G4, N.C5, N.E5].forEach(f => ton(E, f, 0, 1.4, { g: .1, typ: 'sawtooth', lp: 2400, send: .3, a: .01 }));
      return 2.0;
    },
    // Richtig: Dur-Lauf aufwärts, Glocke + Glitzer.
    richtig(E){
      [N.C5, N.E5, N.G5, N.C6].forEach((f, i) =>
        ton(E, f, i * .07, i === 3 ? .8 : .3, { g: .2, p: [[1, 1], [2, .25], [3.01, .08]], send: .3 }));
      ton(E, N.E7, .28, .4, { g: .05, send: .5 });
      return .9;
    },
    // Falsch: zwei dumpfe, schnarrende Töne abwärts.
    falsch(E){
      ton(E, N.E4 * .5, 0, .2, { g: .24, typ: 'square', lp: 700, send: .08 });
      ton(E, N.C4 * .5, .2, .42, { g: .26, typ: 'square', lp: 600, glide: N.C4 * .48, glideZeit: .4, send: .08 });
      return .7;
    },
    // Countdown-Tick: Holzblock; o.tock wechselt die Tonhöhe.
    tick(E, o){
      const f = o.tock ? 900 : 1200;
      ton(E, f, 0, .06, { g: .3, p: [[1, 1], [2.7, .25]], a: .001, send: .05, cent: E.cent * .3 });
      klick(E, 0, 2200, .1);
      return .1;
    },
    // Letzte 3 Sekunden: heller Piepton, steigt mit sinkendem Rest (o.rest 3/2/1).
    tickLetzte(E, o){
      const rest = o.rest || 3;
      const f = rest >= 3 ? N.A5 : rest === 2 ? N.B5 : N.D6;
      ton(E, f, 0, .2, { g: .22, typ: 'triangle', halten: .08, a: .004, lp: 5000, send: .12, cent: 0 });
      return .3;
    },
    // Zeit um: Summer.
    zeitUm(E){
      [150, 151.5, 225].forEach((f, i) =>
        ton(E, f, 0, .9, { g: i === 2 ? .06 : .12, typ: 'sawtooth', lp: 1400, halten: .55, a: .01, glide: f * .92, glideZeit: .9, send: .1, cent: 0 }));
      return 1.0;
    },
    // Duell-Gong: tiefe unharmonische Teiltöne, langer Ausklang, Schlegel.
    duellGong(E){
      const f = 98 * E.r(.03);
      ton(E, f, 0, 3.4, { g: .38, p: [[1, 1], [1.48, .7], [2.03, .5], [2.74, .4], [3.76, .3], [4.4, .2], [5.9, .1]],
        hell: 30, a: .015, glide: f * .97, glideZeit: 3, send: .45 });
      rausch(E, 0, 2.5, { typ: 'lowpass', f: 900, f2: 200, q: .5, g: .1, a: .05, send: .3 });
      schlag(E, 0, 80, 40, .3, .4);
      return 3.5;
    },
    // Verrat: Anschwellen, dann dissonanter Stich (kleine Sekunde + Tritonus) + Tiefschlag.
    verrat(E){
      rausch(E, 0, .3, { f: 300, f2: 3000, q: 3, g: .2, a: .28, lin: true, send: .2 });
      [N.C4, N.Db4, N.Fs4, N.C5].forEach(f => ton(E, f, .3, 1.3, { g: .12, typ: 'sawtooth', lp: 1800, a: .005, send: .35 }));
      schlag(E, .3, 70, 32, 1.2, .7);
      rausch(E, .3, .1, { f: 1500, q: .8, g: .25 });
      return 1.8;
    },
    // Pause rein: Bandbremse, Akkord sackt eine Oktave ab und verstummt.
    pauseRein(E){
      [N.C4, N.E4, N.G4].forEach(f => ton(E, f, 0, .6, { g: .1, typ: 'sawtooth', lp: 1600, glide: f * .5, glideZeit: .55, halten: .3, a: .01, send: .1, cent: 0 }));
      return .7;
    },
    // Pause raus: Gegenstück, steigt in den Akkord, dann ein Ping.
    pauseRaus(E){
      [N.C4, N.E4, N.G4].forEach(f => ton(E, f * .5, 0, .45, { g: .1, typ: 'sawtooth', lp: 1600, glide: f, glideZeit: .35, halten: .15, a: .08, send: .1, cent: 0 }));
      ton(E, N.C6, .38, .3, { g: .14, p: [[1, 1], [2.76, .2]], send: .3, cent: 0 });
      return .7;
    },
    // Finale-Schlag: Aufprall + Moll-Akkord im Blech + Becken.
    finaleSchlag(E){
      ton(E, 95, 0, 3, { g: .6, glide: 28, glideZeit: 1.5, a: .003, send: .1, lp: 1200 });
      rausch(E, 0, 1.8, { typ: 'lowpass', f: 1600, f2: 140, q: .5, g: .35, send: .3 });
      rausch(E, 0, 2.2, { typ: 'highpass', f: 4500, g: .16, send: .4 });
      [N.C4 * .5, N.G3, N.C4, 311.13].forEach(f => ton(E, f, 0, 2.4, { g: .1, typ: 'sawtooth', lp: 1500, halten: .4, a: .01, send: .4, cent: 0 }));
      return 3.5;
    },
    // Applaus: viele Einzelklatscher + Rauschteppich. o.dauer (s, Standard 3), o.dichte (Klatscher/s).
    applaus(E, o){
      const d = o.dauer || 3, dichte = o.dichte || 45;
      const n = Math.min(400, Math.round(d * dichte));
      for (let i = 0; i < n; i++){
        const at = Math.random() * d;
        // Hüllkurve des Ganzen: schnell rein, hinten ausdünnen.
        const env = Math.min(1, at / .25) * (at > d * .6 ? 1 - (at - d * .6) / (d * .4) : 1);
        const f = 900 + Math.random() * 1600;
        rausch(E, at, .05, { f, q: 1 + Math.random(), g: (.15 + Math.random() * .2) * env, send: .25 });
      }
      rausch(E, 0, d, { f: 1500, q: .6, g: .08, a: .25, halten: d * .45, send: .2 });
      return d + .2;
    },
    // Fehler-Plopp: weich, kurz, nach unten.
    plopp(E){
      ton(E, 420 * E.r(.08), 0, .14, { g: .38, glide: 170, glideZeit: .09, send: .05, lp: 1500, cent: 0 });
      return .2;
    },
    // Gegenstand einsetzen: magisches Aufsteigen + Ping.
    gegenstand(E){
      rausch(E, 0, .35, { f: 1200, f2: 6000, q: 6, g: .18, a: .2, lin: true, send: .3 });
      [N.E5, N.A5, N.E6].forEach((f, i) => ton(E, f, .05 + i * .08, .45, { g: .12, p: [[1, 1], [2.76, .2]], send: .4 }));
      return .8;
    },
    // Minispiel startet: kurzer Jingle (Quart-Quint, punktiert).
    minispielStart(E){
      const seq = [[N.G4, 0, .12], [N.C5, .12, .12], [N.E5, .24, .12], [N.G5, .36, .5]];
      seq.forEach(([f, at, d]) => ton(E, f, at, d + .1, { g: .17, p: [[1, 1], [2, .3], [3.01, .1]], send: .25 }));
      seq.forEach(([f, at, d]) => ton(E, f * .5, at, d + .05, { g: .08, typ: 'square', lp: 1200, send: .05 }));
      klick(E, .36, 3000, .15);
      return 1.2;
    },
    // Krone verloren: Glitzer abwärts, dann gedämpfter Fall.
    kroneVerloren(E){
      [N.G6, N.E6, N.C6, N.A5, N.E5].forEach((f, i) =>
        ton(E, f, i * .07, .4, { g: .12, p: [[1, 1], [2.76, .2]], send: .35 }));
      ton(E, N.C4, .35, .8, { g: .2, typ: 'triangle', glide: N.G3 * .8, glideZeit: .7, lp: 1200, send: .2 });
      return 1.3;
    },
  };

  // ── Abspielen ───────────────────────────────────────────────────────────
  /** @param {number} a Streuung (0.1 = ±10 %) */
  const rnd = a => 1 + (Math.random() * 2 - 1) * a;

  /** Effekt auslösen.
   * @param {string} name @param {Opt & Record<string, any>} [o]
   * @returns {{name:string, dauer:number, stop:()=>void}|null} null, wenn stumm/unbekannt/Stimmen voll */
  function spiele(name, o){
    o = o || {};
    const def = TAB[name], fx = FX[name];
    if (!def || !fx) { console.warn('KronenSfx: unbekannter Effekt', name); return null; }
    if (stumm) return null;
    const kern = /** @type {any} */ (window).SFX;
    if (folgeKern && kern && kern.enabled === false) return null;
    const c = ac(); if (!kette) return null;
    const jetzt = c.currentTime;
    // Laufende Stimmen dieses Effekts: Klang-Ende (ohne Hallfahne) zählt für die Dichte.
    const liste = (laufend[name] = (laufend[name] || []).filter(h => h.ende > jetzt));
    // Voll: die älteste Stimme weich ausblenden statt den neuen Auslöser zu
    // verschlucken - ein zweiter Druck auf Gong soll auch klingen.
    while (liste.length >= def.max) { const alt = liste.shift(); if (alt) alt.stop(); }
    // Mehrere gleichzeitig: leicht versetzt (gegen Phasen-Auslöschung), leiser.
    const dicht = 1 / Math.sqrt(liste.length + 1);
    const versatz = liste.length ? Math.random() * .035 : 0;
    const pegel = def.norm * (o.laut == null ? 1 : o.laut) * rnd(.08) * dicht;
    const v = c.createGain(); v.gain.value = pegel; v.connect(kette.bus);
    // Hall-Sends hängen hinter einem eigenen Gain mit gleichem Pegel, damit
    // stop() und alleStoppen() auch die Hallfahne mitnehmen.
    const vs = c.createGain(); vs.gain.value = pegel; vs.connect(kette.verb);
    /** @type {Env} */
    const E = { c, t: jetzt + .005 + (o.bei || 0) + versatz, v, verb: vs, noise: kette.noise,
      r: rnd, cent: (Math.random() * 2 - 1) * 25 };
    const dauer = fx(E, o);
    const ausklang = E.t + dauer + 1.8;   // + Hallfahne
    /** @type {GainNode[]} */ const paar = [v, vs];
    stimmen.add(paar);
    const aufraeumen = () => { try { v.disconnect(); vs.disconnect(); } catch (_) {} stimmen.delete(paar); };
    let timer = setTimeout(aufraeumen, (ausklang - jetzt) * 1000 + 100);
    if (def.duck > 0) {
      const d = name === 'trommelwirbel' || name === 'applaus' ? dauer : def.dauer;
      melde(def.duck, d, name);
    }
    const handle = {
      name, dauer, ende: E.t + dauer,
      stop(){
        ausblenden(c, paar);
        const i = liste.indexOf(handle); if (i >= 0) liste.splice(i, 1);
        clearTimeout(timer); timer = setTimeout(aufraeumen, 120);
      },
    };
    liste.push(handle);
    return { name, dauer, stop: handle.stop };
  }
  /** @param {BaseAudioContext} c @param {GainNode[]} paar */
  function ausblenden(c, paar){
    const n = c.currentTime;
    paar.forEach(g => { g.gain.cancelScheduledValues(n); g.gain.setValueAtTime(g.gain.value, n); g.gain.linearRampToValueAtTime(0, n + .06); });
  }
  /** @param {number} staerke @param {number} dauer @param {string} name */
  function melde(staerke, dauer, name){
    try {
      if (duckHook) duckHook(staerke, dauer, name);
      else {
        // Standard: Musik aus ../musik/musik.js (window.KJMusik), falls geladen.
        // staerke 1 = Musik weicht ganz -> KJMusik-Tiefe = Restpegel (1 = unveraendert).
        // Untergrenze .2, damit die Musik nie ganz wegbricht.
        const m = /** @type {any} */ (window).KJMusik;
        if (m && typeof m.duckKurz === 'function') m.duckKurz(dauer, 1 - .8 * Math.max(0, Math.min(1, staerke)));
      }
      window.dispatchEvent(new CustomEvent('kronensfx:duck', { detail: { staerke, dauer, name } }));
    } catch (e) { console.warn('KronenSfx: Ducking-Hook warf', e); }
  }

  // ── Messen (Entwicklungswerkzeug) ───────────────────────────────────────
  /** Effekt offline rendern, ohne Kompressor, norm = 1.
   * @param {string} name @param {any} [o] */
  async function messe(name, o){
    o = o || {};
    const sr = 44100, sek = 6;
    const oc = new OfflineAudioContext(1, sr * sek, sr);
    const k = baueKette(oc, oc.destination, false);
    const v = oc.createGain(); v.connect(k.bus);
    const vs = oc.createGain(); vs.connect(k.verb);
    /** @type {Env} */
    const E = { c: oc, t: .01, v, verb: vs, noise: k.noise, r: () => 1, cent: 0 };
    FX[name](E, o);
    const buf = await oc.startRendering();
    const d = buf.getChannelData(0);
    let spitze = 0; for (let i = 0; i < d.length; i++) spitze = Math.max(spitze, Math.abs(d[i]));
    const fen = Math.floor(sr * .3), schritt = Math.floor(sr * .05);
    let rms = 0;
    for (let s = 0; s + fen < d.length; s += schritt){
      let q = 0; for (let i = s; i < s + fen; i++) q += d[i] * d[i];
      rms = Math.max(rms, Math.sqrt(q / fen));
    }
    return { name, spitze, rms };
  }
  /** Alle Effekte messen und norm-Vorschläge liefern (Ziel je Klasse). */
  async function kalibrieren(){
    /** @type {Record<string, number>} */ const vorschlag = {};
    const zeilen = [];
    for (const name of Object.keys(TAB)){
      const opt = name === 'trommelwirbel' ? { tusch: false, dauer: 2 } : {};
      const m = await messe(name, opt);
      const ziel = ZIEL[TAB[name].klasse];
      let f = m.rms > 0 ? ziel / m.rms : 1;
      // Spitze nach Normierung höchstens .9, sonst arbeitet der Limiter dauernd.
      if (m.spitze * f > .9) f = .9 / m.spitze;
      vorschlag[name] = Math.round(f * 100) / 100;
      zeilen.push({ name, klasse: TAB[name].klasse, rms: +m.rms.toFixed(3), spitze: +m.spitze.toFixed(3), norm: vorschlag[name] });
    }
    return { vorschlag, zeilen };
  }

  // ── Öffentliche API ─────────────────────────────────────────────────────
  /** @type {any} */
  const API = {
    /** Effekt per Name. Siehe SFX.md. */
    spiele,
    /** Namen aller Effekte. */
    liste: () => Object.keys(TAB),
    /** Tabelle (Klasse, Ducking, Stimmen) - nur lesen. */
    info: (/** @type {string} */ n) => TAB[n] ? { ...TAB[n] } : null,
    /** Einmal bei einer Nutzergeste aufrufen (Autoplay-Sperre der Browser). */
    entsperren(){ ac(); },
    /** Gemeinsamen AudioContext und/oder Ziel-Knoten nutzen (z. B. Musik-Mischpult).
     *  Vor dem ersten Abspielen aufrufen. @param {{ctx?:AudioContext, ziel?:AudioNode}} o */
    verbinde(o){
      if (kette) { try { kette.master.disconnect(); } catch (_) {} kette = null; }
      Object.keys(laufend).forEach(k => { laufend[k] = []; });
      stimmen.clear();
      if (o.ctx) ctx = o.ctx;
      fremdZiel = o.ziel || null;
    },
    /** Gesamtlautstärke 0..1. */
    lautstaerke(/** @type {number} */ x){
      if (x != null){ lautstaerke = Math.max(0, Math.min(1, x)); if (kette && ctx) kette.master.gain.setTargetAtTime(stumm ? 0 : lautstaerke, ctx.currentTime, .03); }
      return lautstaerke;
    },
    /** Stumm schalten. */
    stumm(/** @type {boolean} */ an){
      if (an != null){ stumm = !!an; if (kette && ctx) kette.master.gain.setTargetAtTime(stumm ? 0 : lautstaerke, ctx.currentTime, .03); }
      return stumm;
    },
    /** Soll der Ton-Schalter der App (globales SFX.enabled aus core.js) mitgelten? Standard ja. */
    folgeKernSchalter(/** @type {boolean} */ an){ folgeKern = !!an; },
    /** Ducking-Rückruf setzen: fn(staerke 0..1, dauerSek, name). null = Standard. */
    beiDucking(/** @type {any} */ fn){ duckHook = typeof fn === 'function' ? fn : null; },
    /** Alles sofort ausblenden (z. B. Show-Abbruch). */
    alleStoppen(){
      if (!ctx) return;
      const c = ctx;
      stimmen.forEach(paar => ausblenden(c, paar));
      Object.keys(laufend).forEach(k => { laufend[k] = []; });
    },
    /** Anzahl gerade klingender Stimmen. */
    aktiv: () => stimmen.size,
    messe, kalibrieren,
  };

  // Kurzformen: KronenSfx.muenzePlus({laut:.5}) statt spiele('muenzePlus', …)
  Object.keys(TAB).forEach(n => { if (!(n in API)) API[n] = (/** @type {any} */ o) => spiele(n, o); });
  // Wiederkehrende Abläufe als Helfer.
  /** Schrittfolge einer Figur: n Felder im Abstand ms. Gibt Gesamtdauer (ms) zurück. */
  API.schritte = (/** @type {number} */ n, /** @type {number} */ ms) => {
    ms = ms || 260;
    for (let i = 0; i < n; i++) spiele('schritt', { n: i, bei: i * ms / 1000 });
    return n * ms;
  };
  /** Countdown-Sekunde: ab rest <= 3 der helle Ton, sonst Tick/Tock, bei 0 zeitUm. */
  API.countdown = (/** @type {number} */ rest) => {
    if (rest <= 0) return spiele('zeitUm');
    if (rest <= 3) return spiele('tickLetzte', { rest });
    return spiele('tick', { tock: rest % 2 === 1 });
  };

  /** @type {any} */ (window).KronenSfx = API;
})();
