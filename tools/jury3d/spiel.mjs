/* Die Buehne im Spiel. Der Beamer (mainscreen/jury.js) gibt den Spielstand herein, hier wird
   daraus gespielt: Auftritt, neues Thema, Urteil fuer JEDEN Satz und JEDE Note, Entlarvung.

   - Ein Stand ist ein Ziel, keine Szene. Klickt der Host mitten im Urteil weiter, wird der
     Rest der Szene gestrichen und alles federt von dort weiter, wo es gerade ist.
   - Der erste Stand nach dem Laden (F5 am Beamer) wird gestellt, nicht gespielt.
   - Eine Note hat mehrere Lesarten, sonst sieht man beim achten Text alles zum achten Mal. */
import { Buehne } from './szene.mjs'; import { plane } from './ton.mjs'; import { einbauen } from './intro.mjs'; import { einbauenFinale } from './finale.mjs'; import { einbauenModerator } from './moderator.mjs';
const TOTALE = { p: [.55, 1.6, 15.8], z: [.12, 1.85, 0], f: 20.5, blende: 2.4 };
const NAH = [{ p: [-2.0, 1.25, 10.8], z: [-2.3, 1.09, 0], scharf: [-2.7, 1.2, .8], f: 15.2, zu: .018, blende: 1.7 }, { p: [.7, 1.1, 10.2], z: [.18, 1.32, 0], scharf: [.06, 1.2, .6], f: 17.8, zu: .024, blende: 1.7 }, { p: [1.6, 1.2, 11.2], z: [2.12, 1.24, 0], scharf: [2.66, 1.3, .6], f: 16.1, zu: .015, blende: 1.7 }];
const RUHE = { y: 0, x: 0, z: 0, neig: 0, beug: 0, dreh: 0, nick: 0, roll: 0, maul: .02, braue: 0, braueH: 0, quetsch: 0, lx: -.6, ly: .06, lz: .46, rx: .6, ry: .06, rz: .46 };
const ZAHL = ['Null.', 'Eins.', 'Zwei.', 'Drei.', 'Vier.', 'Fünf.', 'Sechs!', 'Sieben!', 'Acht!!', 'Neun!!!'];
/** Je Figur und Note: Spruch und was die Stimme dazu macht (SILBEN in ton.mjs). */
const SAGT = {
  kroko: [[['Pfui!', 'Abführen!', 'Raus!'], 'ruhe'], [['Hm.', 'Geht so.', 'Na ja.'], 'tja'], [['Zwo.', 'Nicht übel.', 'Oho.'], 'zwei'], [['Drei!', 'Freispruch!', 'Genial!'], 'boah']],
  oma: [[['Nö.', 'Schlimm.', 'Früher: nein.'], 'null'], [['Na ja.', 'Setz dich.', 'Mitleid.'], 'lies'], [['Brav.', 'Nett.', 'Iss was!'], 'na'], [['Zack!', 'Mein Schatz!', 'Herrlich!'], 'zack']],
  koenig: [[['Igitt!', 'Kerker!', 'Frechheit!'], 'huch'], [['Oh je.', 'Müde.', 'Gähn.'], 'ohoh'], [['Oh!', 'Hübsch.', 'Fürstlich.'], 'oh'], [['Drei!!', 'Jaaa!', 'Ritterschlag!'], 'drei3']],
};
const GRUSS = { kroko: ['Ruhe!', 'ruhe'], oma: ['Na?', 'na'], koenig: ['Hallo!', 'hallo'] };

export class Spiel {
  /** tonquelle(): AudioContext des Hauptfensters oder null. Dort hat der Host geklickt, hier nie. */
  constructor(canvas, w, h, tonquelle) { this.b = new Buehne(canvas, w, h); this.quelle = tonquelle || (() => null); this.alt = null; this.nr = 0; this.b.kam = [{ t: 0, ...TOTALE }]; this.b.tf.y.x = this.b.tf.y.z = 4.4; this.introBauen(); this.festBauen(); this.modBauen(); }

  /* ── Handwerkszeug ── */
  T(t, f) { this.b.bei(this.t0 + t, f); }
  reihe(p, ...l) { l.forEach(([t, o]) => this.T(t, () => p.z(o))); }
  L(t, art, wo, x) { const o = typeof wo === 'number' ? [[-2.7, .06, 2.7][wo], 1.2, .3] : wo; this.ton.push({ t, art, ort: o, ...x }); }
  sagt(t, i, text, wort, d = 1, g = 1) { const p = this.b.puppen[i]; this.T(t, () => this.b.blase(p, text, d)); this.L(t, 'stimme', i, { wer: p.key, wort, g }); }
  /** Aufnahme aus vendor/stimme/ zur Szenenzeit t. */
  K(t, key, g = 1) { this.dateien.push({ t, key, g }); }
  rums(x, v) { this.b.puppen.forEach(p => { if (p.p.y.z > -1) p.stoss({ y: v / (1 + Math.abs(p.x0 - x) * .45), roll: (p.x0 - x) * -.12 * v }); }); }
  schnitt(t, k) { this.b.kam.push({ t: this.t0 + t, schnitt: true, ...k }); }
  fahrt(t, d, k) { this.b.kam.push({ t: this.t0 + t, d, ...k }); }
  /** Neue Szene ab jetzt: alter Plan und alter Ton weg, Kamera startet, wo sie steht. */
  beginne() {
    const b = this.b, i = b.kam.reduce((n, k, j) => k.t <= b.t ? j : n, 0), v = b.blick(b.t, i), a = q => [q.x, q.y, q.z]; b.plan = []; if (this.req) this.req.raeume(); if (this.fest) this.fest.raeume(); this.modRaeumen(); if (this.untertitel) this.untertitel(''); this.anUhr = false; b.kegel.z = 0; b.weit.z = 0; b.halt = null; b.himmel.z = 1; b.flug = null; b.tomate.visible = false; this.t0 = b.t; this.ton = []; this.dateien = []; this.istTotale = v.p.z > 15;
    b.kam = [{ t: b.t, p: a(v.p), z: a(v.z), scharf: a(v.s), f: v.f, blende: v.b }]; b.strom.z = b.himmel.z = 1; b.konf.teile = b.konf.teile.slice(-380); b.tropfen.teile = b.tropfen.teile.slice(-60); b.blasen.forEach((x, i) => { x.ab = Math.min(x.ab, b.t); x.h = [1.72, 2.06, 2.28][i]; });
    if (this.klang) { const { aus, ctx } = this.klang; try { aus.gain.cancelScheduledValues(ctx.currentTime); aus.gain.setTargetAtTime(0, ctx.currentTime, .05); setTimeout(() => aus.disconnect(), 400); } catch { /* Fenster des Hosts neu geladen */ } this.klang = null; }
    b.puppen.forEach(p => { p.p.dreh.k = 150; p.p.dreh.d = 15; p.p.y.k = 150; p.p.y.d = 13; });
  }
  /** Szene steht: Ton einplanen. */
  los(dauer) {
    this.bis = this.t0 + dauer; this.uhr0 = performance.now() + 30; /* Stimme zum Intro (AudioBuffer aus dem Hauptfenster): laeuft auf derselben Uhr wie die Geraeusche */ const stimme = this.s && this.s.phase === 'intro' && this.stimme ? this.stimme() : null, ctx = this.stumm ? null : this.quelle(); if (!ctx || ctx.state !== 'running') return; const b = this.b, t0 = this.t0, kam = b.kam;
    this.L(0, 'keller', null, { d: dauer + .4 }); try { this.klang = { ctx, aus: plane(ctx, this.ton, { start: ctx.currentTime + .03, laut: stimme ? .5 : .8, dauer: dauer + .5, blick: t => b.blick(t0 + Math.max(0, t), kam.reduce((n, k, j) => k.t <= t0 + t ? j : n, 0)) }) }; this.dateien.forEach(({ t, key, g }) => { const buf = this.klangdatei && this.klangdatei(key); if (!buf) return; const q = ctx.createBufferSource(), v = ctx.createGain(); q.buffer = buf; v.gain.value = g; q.connect(v); v.connect(this.klang.aus); q.start(ctx.currentTime + .03 + t); }); if (stimme) { const q = ctx.createBufferSource(), g = ctx.createGain(); q.buffer = stimme; g.gain.value = 1; q.connect(g); g.connect(ctx.destination); q.start(ctx.currentTime + .03); const alt = this.klang.aus; this.klang.aus = { gain: { cancelScheduledValues: t => { alt.gain.cancelScheduledValues(t); g.gain.cancelScheduledValues(t); }, setTargetAtTime: (...a) => { alt.gain.setTargetAtTime(...a); g.gain.setTargetAtTime(...a); } }, disconnect: () => { alt.disconnect(); g.disconnect(); } }; } } catch (e) { console.warn('Jury-Ton', e); }
  }
  da(i) { return !this.s || this.s.phase !== 'entlarvung' || i >= this.s.weg; }
  ruhe(extra = {}) { this.b.puppen.forEach((p, i) => p.z({ ...RUHE, ...extra, y: this.da(i) ? extra.y || 0 : -2.7 })); }
  kellenWeg() { this.b.puppen.forEach(p => { p.p.kh.z = -2.6; }); this.T(.6, () => this.b.puppen.forEach(p => { p.kelle.visible = false; })); }
  summeWeg() { const b = this.b; b.dk.x.z = 6.5; this.T(1.1, () => { b.deckel.visible = false; }); }
  fleckenWeg() { const f = this.b.flecken; f.traverse(o => { if (o.geometry) o.geometry.dispose(); }); f.clear(); this.b.fleck = null; }
  tafelHoch() { this.b.tf.y.z = 4.4; this.b.tf.rz.z = 0; }
  /** Tafel rauscht mit neuem Text herunter. */
  tafel(t, text, autor) { const b = this.b, oben = b.tf.y.x > 3; if (!oben) this.tafelHoch(); const q = t + (oben ? 0 : .62); this.T(q - .05, () => { this.fleckenWeg(); b.schreibe(text, autor); b.tf.rz.z = 0; }); this.T(q, () => { b.tf.y.z = 0; b.tf.rz.v = .5; }); this.T(q + .35, () => { b.wackel.v += 3; b.tf.rx.v = 1.2; b.pendel.v += .42; }); this.L(q, 'seil', [-.4, 3.3, .5]); this.L(q + .36, 'pappe', [-.4, 3.3, .5]); return q; }

  /* ── Vom Spiel ── */
  setze(s) {
    const b = this.b, a = this.alt; /* verglichen wird, wer wirklich dasitzt: nach dem Menue ist alt leer, und ein Neubau liess je 64 Texturen liegen */ const neu = s.figuren.join() !== b.puppen.map(p => p.key).join(); if (neu) { b.puppen.forEach(p => { b.sz.remove(p.wurzel); p.wurzel.traverse(o => { if (o.geometry) o.geometry.dispose(); }); [p.kelleT].forEach(t => t.dispose()); }); (b.blasen || []).forEach(x => b.sz.remove(x.g)); b.besetze(s.figuren.map((k, i) => [k, s.namen[i]])); }
    this.alt = s; this.s = s; this.nr++; this.beginne(); const f = this['p_' + s.phase] || this.p_stand; if (!a && s.phase !== 'jury' && s.phase !== 'intro') return this.stelle(s); f.call(this, s, a);
  }
  /** Fertiges Bild ohne Szene: nach dem Neuladen und bei „Bewegung reduzieren". */
  stelle(s) {
    const b = this.b; b.auf.x = b.auf.z = 1; this.ruhe(); b.puppen.forEach(p => { p.p.y.x = p.p.y.z; }); b.kam = [{ t: b.t, ...TOTALE }]; const text = s.phase === 'text' ? s.text : s.phase === 'thema' || s.phase === 'schreiben' ? s.thema : '';
    if (text) { b.schreibe(text, s.phase === 'text' ? s.autor : ''); b.tf.y.x = b.tf.y.z = 0; } if (s.noten) { s.noten.forEach((n, i) => { const p = b.puppen[i]; p.zeigeNote(n); p.p.kh.x = 0; p.z(HALTEN); }); b.summe(s.noten.reduce((x, y) => x + y, 0) * (s.faktor || 1)); b.dk.x.x = b.dk.x.v = 0; b.dk.h.x = b.dk.h.z = 0; } this.stelleFest(s); this.los(.5);
  }
  p_jury() {
    const b = this.b; this.tafelHoch(); this.kellenWeg(); this.summeWeg(); b.auf.z = 0; b.puppen.forEach(p => p.z({ ...RUHE, y: -2.7 })); const z = b.auf.x > .2 ? 1.1 : .1, [K, O, R] = b.puppen; this.fahrt(0, 1, TOTALE); this.T(z, () => { this.fleckenWeg(); b.auf.z = 1; }); this.L(z, 'laken', [0, .1, 1]);
    [K, O, R].forEach((p, i) => { const t = z + .75 + i * .85; this.T(t, () => p.z({ y: 0, maul: .3 }).stoss({ y: 4, neig: 1.4 - i, roll: i * 1.4 })); this.L(t, 'plopp', i); this.sagt(t + .3, i, ...GRUSS[p.key], 1.15, .85); this.reihe(p, [t + .3, { maul: .8, nick: -.15, rx: .95, ry: .95 }], [t + .55, { maul: .15 }], [t + .7, { maul: .6 }], [t + .95, { maul: .02, nick: 0, rx: .6, ry: .06, dreh: i < 1 ? .5 : i > 1 ? -.5 : 0 }]); });
    this.L(z, 'noten', null, { bpm: 132, g: .5, trommel: [0, 2, 4, 6], dose: [[1, 700], [3, 700], [5, 700], [5.5, 900], [6.5, 700]], kamm: [[2, 65, .45], [2.5, 67, .45], [3, 68, .9], [4, 65, .45], [4.5, 63, .45], [5, 60, .9]] });
    const q = this.tafel(z + 4.1, VORSTELLUNG, ''); this.schreck(q + .3); this.los(z + 6.6);
  }
  /** Tafel kracht herunter: jeder erschrickt auf seine Art. */
  schreck(t) {
    this.b.puppen.forEach((p, i) => { if (p.key === 'oma') return this.reihe(p, [t + .4, { dreh: -.3 }], [t + .85, { dreh: .1, nick: -.3, braueH: .8 }], [t + 1.6, { nick: -.12, braueH: .2 }]);
      this.T(t, () => p.z({ braueH: 1.3, nick: -.2, maul: .8 }).stoss({ y: p.key === 'koenig' ? 3 : 0, quetsch: -1.4, neig: 2 })); this.L(t + .03, 'stimme', i, { wer: p.key, wort: p.key === 'koenig' ? 'huch' : 'schreck', g: .6 });
      if (p.key === 'koenig') this.reihe(p, [t + .2, { y: -1, maul: 0 }], [t + .8, { y: -.6, dreh: -.5, braueH: .9 }], [t + 1.3, { y: 0, nick: -.2, dreh: -.4, braueH: .3 }]); else this.reihe(p, [t + .25, { maul: .02 }], [t + .5, { dreh: .3, nick: -.12, braueH: .3 }]); });
  }
  p_thema(s, a) { this.b.auf.z = 1; /* Intro in den ersten Sekunden uebersprungen: Vorhang war noch zu */ this.ruhe(); this.kellenWeg(); this.summeWeg(); this.totale(); const z = s.ansage && !(a && a.phase === 'thema') ? this.rundenschild(s.ansage) : .1; if (z > 1) this.tafelHoch(); const q = this.tafel(z, s.thema, ''); if (z > 1) this.T(z - .1, () => { this.b.tf.y.x = 4.4; }); this.schreck(q + .3); this.altKarten(s); this.los(q + 2.6); }
  totale() { if (this.istTotale) this.fahrt(0, .8, TOTALE); else this.schnitt(0, TOTALE); }
  p_schreiben(s, a) { this.ruhe({ y: s.runde ? -.62 : 0 }); this.kellenWeg(); this.summeWeg(); this.totale(); if (a.phase !== 'thema') this.tafel(.1, s.thema, ''); [0, 1, 2].forEach(i => this.L(.05 + i * .09, 'plopp', i, { ab: true })); this.altKarten(s, a.phase !== 'thema'); this.gast = this.b.t + 24; this.los(1.4); }
  p_stimmen() { this.liste(); } p_stand(s) { if (!this.standRede(s)) this.liste(); }
  liste() { this.ruhe({ y: -.35 }); this.kellenWeg(); this.summeWeg(); this.totale(); this.tafelHoch(); this.L(0, 'seil', [-.4, 3.3, .5]); this.T(.8, () => this.fleckenWeg()); this.los(1.4); }

  p_text(s) {
    if (s.noten) return this.urteil(s); this.ruhe(); this.kellenWeg(); this.summeWeg(); this.totale(); const q = this.tafel(.1, s.text, s.autor); this.b.puppen.forEach((p, i) => { this.reihe(p, [q + .45, { nick: -.24, dreh: [.5, 0, -.45][i], braueH: .5 }], [q + 1.1 + i * .2, { dreh: [.3, -.25, -.2][i], maul: .2 }], [q + 1.3 + i * .2, { maul: .02 }], [q + 1.8 + i * .2, { dreh: [.6, .25, -.6][i], maul: .18 }], [q + 2 + i * .2, { maul: .02 }]); if (i < 2) this.L(q + 1.1 + i * .5, 'stimme', i, { wer: p.key, wort: p.key === 'koenig' ? 'oh' : p.key === 'oma' ? 'lies' : 'murmel', g: .35 }); }); this.los(q + 2.8);
  }
  urteil(s) {
    const b = this.b, w = n => Math.floor(Math.random() * n); this.ruhe(); b.puppen.forEach(p => { p.kelle.visible = false; p.p.kh.x = p.p.kh.z = -2.6; }); let t = .15, tomate = false;
    s.noten.forEach((n, i) => { const p = b.puppen[i], andere = b.puppen.filter(q => q !== p), [sp, wort] = SAGT[p.key][n], text = sp[w(sp.length)], hin = q => q.x0 < p.x0 ? .7 : -.7; andere.forEach(q => this.T(t + .15 + w(3) * .1, () => q.z({ dreh: hin(q), nick: 0, maul: .02 })));
      const wirft = n === 0 && !tomate && w(3) > 0; if (wirft) { tomate = true; t = this.wurf(t, i); } else this.schnitt(t, NAH[i]); t = this['n' + n](t, i, p, text, wort, wirft); });
    this.summe(t, s.noten.reduce((x, y) => x + y, 0));
  }
  kelle(t, i, n, o) { const p = this.b.puppen[i]; this.T(t, () => { p.zeigeNote(n); p.z({ ...HALTEN, ...o }); }); this.L(t, 'kelle', i); }
  /** Tomate unter der Bank hervor, ausholen, auf die Tafel. */
  wurf(t, i) {
    const b = this.b, p = b.puppen[i], x = i === 2 ? 2.42 : -2.48, y = -.6; /* untere Ecken: sonst klebt sie auf dem letzten Wort */ this.schnitt(t, NAH[i]); this.reihe(p, [t, { nick: .2, braue: .5, braueH: -.6 }], [t + .5, { rx: .7, ry: -.75, neig: -.08 }]); this.L(t + .5, 'kram', i); this.T(t + .76, () => { b.greif(p); p.z({ rx: .92, ry: .62, rz: .62, neig: .02, dreh: .4, nick: .1 }); }); this.L(t + .8, 'matsch', i); const q = t + 1.25;
    this.schnitt(q, { p: [.3, 1.45, 14.6], z: [-.3, 2.2, 0], f: 19.4, blende: 2.2 }); this.reihe(p, [q + .05, { dreh: .3, neig: -.3, rx: 1.12, ry: 1.0, rz: -.2, nick: -.1, y: -.08 }]); this.T(q + .42, () => p.z({ dreh: -.35, neig: .3, rx: .84, ry: 1.18, rz: 1.1, maul: .72, y: .1 }).stoss({ rx: -1.5, rz: 5, neig: 1.2 })); this.T(q + .5, () => b.wirf(p, { x, y })); this.L(q + .46, 'wurf', i); this.L(q + .88, 'platsch', [-.4, 3.3, .5]); this.L(q + .9, 'pappe', [-.4, 3.3, .5]);
    this.reihe(p, [q + .65, { rx: .74, ry: .3, neig: .2, y: 0 }], [q + .85, { rx: .7, ry: -.55, rz: .5, neig: 0, maul: .1, nick: -.2, dreh: 0 }]); b.puppen.forEach(o => { if (o !== p) { this.T(q + .92, () => o.z({ nick: -.3, maul: .75, braueH: 1.2, y: -.25 }).stoss({ y: -3 })); this.reihe(o, [q + 1.2, { maul: .04, y: 0, nick: 0, braueH: .3 }]); } }); return q + 1.15;
  }
  n0(t, i, p, text, wort, nachWurf) { const q = t + (nachWurf ? .05 : .7); if (!nachWurf) { this.reihe(p, [t, { nick: .22, braue: .5, braueH: -.6 }]); for (let k = 0; k < 4; k++) this.T(t + .2 + k * .13, () => p.z({ dreh: k % 2 ? .28 : -.28 })); const st = this.b.strom; [[.3, .5], [.38, .95], [.46, .55], [.6, 1]].forEach(([d, z]) => this.T(t + d, () => { st.z = z; })); this.L(t + .3, 'flacker', [-3.45, 4.1, 1.1]); this.L(t + .46, 'flacker', [-3.45, 4.1, 1.1]); }
    this.kelle(q, i, 0, { dreh: 0, nick: .08, maul: .5, braue: .3, braueH: -.3 }); this.T(q + .28, () => p.z({ maul: 0 })); this.sagt(q + .08, i, text, wort, 1.05); this.L(q + .55, 'punkte', i, { wer: p.key, n: 0 }); return q + 1.6; }
  n1(t, i, p, text, wort) { this.reihe(p, [t, { roll: .22, nick: .05 }], [t + .45, { roll: -.2, braueH: .5 }]); const q = t + .85; this.kelle(q, i, 1, { roll: .12, neig: .06, maul: .4, braueH: .5, ry: .34, lx: -.8, ly: .4 }); this.reihe(p, [q + .25, { maul: .05 }], [q + .45, { lx: -.6, ly: .06, roll: 0 }]); this.sagt(q + .08, i, text, wort, 1); this.L(q + .62, 'punkte', i, { wer: p.key, n: 1 }); return q + 1.4; }
  n2(t, i, p, text, wort) { this.reihe(p, [t, { roll: .16, nick: .1 }], [t + .4, { roll: -.12, dreh: .1 }], [t + .7, { roll: 0, nick: .3, y: -.5, rx: .78, ry: -.1, maul: 0 }]); const q = t + 1.05; this.kelle(q, i, 2, { y: .06, nick: -.12, dreh: -.1, maul: .85, braueH: .9 }); this.reihe(p, [q + .27, { maul: .12, y: 0 }], [q + .42, { maul: .6 }], [q + .62, { maul: .02, nick: 0 }], [q + .8, { nick: .16 }], [q + .95, { nick: -.05 }]); this.sagt(q + .06, i, text, wort, 1.1); this.L(q + .7, 'punkte', i, { wer: p.key, n: 2, takt: .27 }); return q + 1.6; }
  n3(t, i, p, text, wort) { const b = this.b; for (let k = 0; k < 6; k++) this.T(t + .1 + k * .07, () => p.z({ x: k % 2 ? .025 : -.025 })); this.T(t + .55, () => p.z({ y: -.8, x: 0, nick: .25, rx: .85, ry: -.2 })); this.L(t + .15, 'beben', i, { d: .4 }); this.L(t + .57, 'plopp', i, { ab: true }); const q = t + .9;
    this.kelle(q, i, 3, { y: .16, nick: -.12, maul: 1, braueH: 1.4, lx: -.92, ly: 1.05, ry: .66 }); this.T(q, () => { p.stoss({ y: 4.5 }); b.wackel.v += 3; b.pendel.v += .5; b.strom.z = 1.32; b.strom.v += 6; b.knall(p.x0 - .04, -.35, -.3, 170, p.x0 - 1.1 * Math.sign(p.x0 || 1)); this.rums(p.x0, 1.8); }); this.T(q + 1.2, () => { b.strom.z = 1; }); this.L(q, 'knall', i); for (let k = 0; k < 6; k++) this.T(q + .34 + k * .2, () => p.z({ y: k % 2 ? .16 : -.04, lx: k % 2 ? -.78 : -1.05, roll: k % 2 ? .12 : -.12, maul: k % 2 ? .95 : .3 }));
    this.T(q + 1.6, () => p.z({ y: 0, roll: 0, maul: .1, lx: -.6, ly: .06 })); this.sagt(q + .1, i, text, wort, 1.35); this.L(q + .08, 'punkte', i, { wer: p.key, n: 3, takt: .3 }); return q + 1.85; }
  summe(t, n) {
    const b = this.b, K = b.puppen[0], mal = this.s.faktor || 1; this.fahrt(t, .9, TOTALE); this.T(t + .5, () => { b.dk.x.x = 5.5; b.dk.h.x = -1.02; b.summe(n * mal); b.puppen.forEach(p => p.z({ dreh: p.x0 < 0 ? -.6 : -.65, nick: -.15, braueH: .9, roll: 0 })); }); this.L(t + .53, 'deckel', [-3.6, 3, 1.3]); this.T(t + .79, () => K.z({ y: -1.05, nick: .1, maul: 0 }).stoss({ y: -5 })); this.L(t + .79, 'plopp', 0, { ab: true }); this.T(t + 1.17, () => b.deckelHoch()); this.T(t + 1.35, () => { b.tf.rz.v -= .35; b.wackel.v += 3; b.pendel.v += .2; }); this.L(t + 1.17, 'seil', [-3.6, 3, 1.3]); this.L(t + 1.5, 'scheppern', [-3.6, 3, 1.3]); this.L(t + 1.57, 'auslauf', [-3.6, 3, 1.3]); this.reihe(K, [t + 1.45, { y: 0, dreh: -.4, nick: -.25, maul: .4 }], [t + 1.75, { maul: .05, dreh: .15, nick: 0, braueH: .2 }]);
    const q = t + 1.8, sprecher = Math.random() < .5 ? 0 : 2 /* Omas Blase haengt hinter Krokos Kelle */, P = b.puppen[sprecher];
    if (n >= 8) { this.T(q, () => { b.knall(-2.7, -.35, -.3, 120, -1.5); b.knall(2.6, -.35, -.3, 120, 1.5); b.strom.z = 1.3; }); this.L(q, 'knall', 1); this.L(q + .1, 'flaschen', null, { bpm: 150, g: .6, noten: [[0, 41, .7], [.5, [60, 65], .35], [1, 36, .7], [1.5, [60, 64], .35], [2, 41, .7], [2.5, [60, 65, 69], .35], [3, [48, 60, 65, 69], 1.1]] }); this.L(q + .1, 'noten', null, { bpm: 150, g: .7, trommel: [0, 1, 2, 3], dose: [[.5, 760], [1.5, 760], [2.5, 760], [3, 900]] }); for (let k = 0; k < 12; k++) this.T(q + k * .2, () => b.puppen.forEach((p, i) => { const h = (k + i) % 2; p.z({ y: h ? .16 : -.04, lx: h ? -.78 : -1.05, ly: 1.05, roll: h ? .12 : -.12, maul: h ? .9 : .3, dreh: 0, braueH: 1.2 }); })); this.T(q + 2.4, () => { b.strom.z = 1; b.puppen.forEach(p => p.z({ ...HALTEN, y: 0, roll: 0, maul: .05, lx: -.6, ly: .06 })); }); }
    else if (n <= 1) { this.T(q, () => { b.tf.rz.z = -.16; b.tf.rz.v -= 1.4; b.wackel.v += 4; }); this.L(q, 'pappe', [-.4, 3.3, .5]); this.L(q + .02, 'seil', [2, 3.3, .5]); [[.1, .4], [.18, .9], [.26, .3], [.4, .8]].forEach(([d, z]) => this.T(q + d, () => { b.strom.z = z; })); this.L(q + .1, 'flacker', [-3.45, 4.1, 1.1]); this.L(q + .26, 'flacker', [-3.45, 4.1, 1.1]); b.puppen.forEach((p, i) => { this.reihe(p, [q + .1, { nick: -.3, maul: .5, braueH: 1.2, dreh: [.4, 0, -.4][i] }], [q + .5, { maul: .02 }], [q + 1.1, { nick: .22, dreh: 0, braueH: -.3 }]); }); this.T(q + 2, () => { b.strom.z = 1; }); }
    else b.puppen.forEach((p, i) => this.reihe(p, [q + .2 + i * .1, { dreh: [.1, 0, -.1][i], nick: .04, braueH: .1 }]));
    this.sagt(q + .35, sprecher, mal > 1 ? 'Doppelt: ' + n * mal + (n > 5 ? '!' : '.') : ZAHL[n], n >= 8 ? 'drei2' : P.key === 'oma' ? 'na' : P.key === 'koenig' ? 'ohoh' : n > 4 ? 'fuenf' : 'tja', 1.3, .8); this.T(q + .35, () => P.z({ maul: .7 })); this.T(q + .6, () => P.z({ maul: .05 })); this.los(q + 2.9);
  }
  p_entlarvung(s) {
    const b = this.b, i = s.weg - 1; this.ruhe(); this.kellenWeg(); this.summeWeg(); this.totale(); this.tafelHoch(); if (i < 0 && this.vorEntlarvung(s)) return; if (i < 0) { b.puppen.forEach((p, k) => this.T(.3 + k * .15, () => p.z({ maul: .5, braueH: 1.3, dreh: [.6, 0, -.6][k] }).stoss({ y: 2 }))); this.L(.3, 'stimme', 2, { wer: b.puppen[2].key, wort: 'ohoh', g: .8 }); this.reihe(b.puppen[0], [.8, { maul: .02 }]); this.reihe(b.puppen[1], [.8, { maul: .02 }]); this.reihe(b.puppen[2], [.9, { maul: .02 }]); return this.los(2); }
    const p = b.puppen[i]; p.z({ y: 0 }); for (let k = 0; k < 8; k++) this.T(.1 + k * .1, () => p.z({ x: k % 2 ? .05 : -.05, lx: -.92, ly: k % 2 ? 1.1 : .8, rx: .92, ry: k % 2 ? .8 : 1.1, maul: .8, braueH: 1.5 })); this.L(.1, 'stimme', i, { wer: p.key, wort: p.key === 'oma' ? 'zack' : p.key === 'koenig' ? 'huch' : 'schreck', g: 1 }); this.L(.15, 'beben', i, { d: .7 }); this.T(.95, () => p.z({ y: .3 })); this.T(1.12, () => { p.p.y.k = 260; p.z({ y: -2.7, ly: 1.4, ry: 1.4 }); this.rums(p.x0, 1.5); b.wackel.v += 2; }); this.L(1.12, 'plopp', i, { ab: true }); this.L(1.2, 'kram', i); this.L(1.35, 'matsch', i);
    b.puppen.forEach((q, k) => { if (k !== i && this.da(k)) this.reihe(q, [.2, { dreh: q.x0 < p.x0 ? .7 : -.7, braueH: 1 }], [1.3, { nick: .25, maul: .5 }], [1.7, { maul: .02, nick: .1 }], [2.4, { dreh: 0, nick: 0, y: -.3 }]); }); this.los(2.8);
  }
  p_done(s) { if (this.abschied(s)) return; const b = this.b; this.ruhe(); this.kellenWeg(); this.summeWeg(); this.totale(); this.tafelHoch(); this.T(.2, () => { b.knall(-2.7, -.35, -.3, 130, -1.5); b.knall(2.6, -.35, -.3, 130, 1.5); }); this.L(.2, 'knall', 1); for (let k = 0; k < 14; k++) this.T(.2 + k * .22, () => b.puppen.forEach((p, i) => { const h = (k + i) % 2; p.z({ y: h ? .1 : -.1, lx: h ? -.78 : -1.05, ly: 1.05, rx: h ? 1.05 : .78, ry: 1.05, maul: h ? .8 : .2 }); })); this.T(3.4, () => this.ruhe()); this.los(3.6); }

  /** Zwischen den Szenen: niemand sitzt still. Ab und zu geht draussen der Dackel vorbei. */
  leben() {
    const b = this.b; if (!this.s || b.t < Math.max(this.bis || 0, this.naechst || 0)) return; this.naechst = b.t + .9 + Math.random() * 2.2; const i = Math.floor(Math.random() * 3), p = b.puppen[i]; if (!this.da(i)) return; const r = Math.random();
    p.z({ dreh: (Math.random() - .5) * 1.1, nick: (Math.random() - .5) * .2, braueH: r > .7 ? .7 : 0, roll: r < .2 ? .12 : 0 }); if (r > .8) { p.z({ maul: .35 }); b.bei(b.t + .18, () => p.z({ maul: .02 })); }
    if (this.s.phase === 'schreiben' && b.t > this.gast) { this.gast = b.t + 40; b.hinten.gast = b.t; }
  }
  /** Ein Bild. dt in Sekunden, darf ruckeln. */
  bild(dt) { this.leben(); const b = this.b; let n = Math.min(14, Math.max(1, Math.round(dt * 120)));
    /* Das Intro haengt an der Uhr, nicht an der Bildrate: sonst liefe die Stimme einem langsamen Rechner davon. Ebenso die langen Ansagen (anUhr). */ if (this.uhr0 && this.s && (this.s.phase === 'intro' || this.anUhr)) { const fehlt = (performance.now() - this.uhr0) / 1000 - (b.t - this.t0); n = Math.min(240, Math.max(0, Math.round(fehlt * 120))); } while (n--) b.schritt(1 / 120); b.bild(); }
}
const HALTEN = { rx: 1.02, ry: .5, rz: .3 }, VORSTELLUNG = 'Jede Puppe hat eine geheime Regel.';
einbauen(Spiel, { TOTALE, NAH, RUHE, HALTEN }); einbauenFinale(Spiel, { TOTALE, NAH, RUHE, HALTEN }); einbauenModerator(Spiel, { TOTALE, RUHE });
window.JuryBuehne = Spiel;
