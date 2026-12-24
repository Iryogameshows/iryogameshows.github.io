/* David moderiert: eine vierte Puppe, die vor der Richterbank hochkommt, ins Mikrofon spricht und
   wieder abtaucht. Sie gehoert nicht zu b.puppen - die drei dort werden befragt, benotet und entlarvt.

   Er kommt nur, wenn David auch spricht: ohne Aufnahme bleibt es bei Schild und Untertitel. Der Mund
   folgt der Aufnahme (huelle: Lautstaerke je 1/50 s, vom Hauptfenster berechnet). */
import { Puppe } from './szene.mjs'; import { VERBEUGT } from './finale.mjs';
const UNTEN = -3.9, MIK = { rx: .33, ry: .4, rz: .86 }, ARM = { lx: -.62, ly: .02, lz: .5 };
/* Sein Platz neben Punktetafel, Entlarvung und Highlights: rechts vorn, dort verdeckt er niemanden und
   zeigt mit der freien Hand zur Tafel. In allen diesen Szenen derselbe, damit er stehen bleiben kann. */
const PLATZ = 4.15;
export function einbauenModerator(Spiel, { TOTALE, RUHE }) {
  /* Die Punktetafel (HTML) haengt bis 62 % der Bildhoehe, der Endstand bis 72 %: Kamera hoeher und weiter weg,
     dann sitzt die Jury mit ganzen Gesichtern darunter. */
  const TIEF = { p: [.62, 2.5, 17.6], z: [.46, 2.5, 0], scharf: [1, 1.2, 1.7], f: 21.4, blende: 2 }, ENDE = { p: [.62, 2.9, 18.2], z: [.46, 2.9, 0], scharf: [1, 1.2, 1.7], f: 21.8, blende: 2 };
  /* Entlarvung und Highlights: wie die Totale, nur Platz fuer ihn */ Spiel.SCHAU = { p: [.95, 1.75, 16.9], z: [.55, 1.98, 0], scharf: [1, 1.2, 1.7], f: 21.3, blende: 1.9 };
  const P = Spiel.prototype;
  P.modBauen = function () {
    const b = this.b, alt = b.mehr, m = this.mod = new Puppe('david', 0); b.sz.add(m.wurzel); m.wurzel.visible = false; m.p.y.x = m.p.y.z = UNTEN; m.p.z.x = m.p.z.z = 2.55; m.p.maul.k = 1500; m.p.maul.d = 62; m.z({ ...MIK, ...ARM }); ['rx', 'ry', 'rz', 'lx', 'ly', 'lz'].forEach(k => { m.p[k].x = m.p[k].z; }); b.verraumen();
    b.mehr = { schritt: dt => { alt.schritt(dt); if (!m.wurzel.visible) return; this.modMund(); m.schritt(dt); if (m.p.y.z <= UNTEN && m.p.y.x < UNTEN + .15) m.wurzel.visible = false; }, stelle: t => { alt.stelle(t); if (m.wurzel.visible) m.stelle(t); } };
  };
  P.modRaeumen = function () { this.huelle = null; if (this.mod) this.mod.z({ y: UNTEN, maul: 0, beug: 0 }); };
  /** Mund nach der Aufnahme. t0 = Beginn der Aufnahme in Szenenzeit. */
  P.modMund = function () { const h = this.huelle; if (!h) return; const i = Math.round((this.b.t - h.t0) * h.rate), e = h.werte[i] || 0; this.mod.p.maul.z = e < .08 ? .01 : Math.min(1, .12 + e * .8); if (e > .55 && Math.random() < .03) this.mod.p.nick.v += .5; };
  /** Hoch bei x. gross: naeher an der Kamera. */
  P.modHer = function (t, x = 0, o = {}) { const m = this.mod; this.T(t, () => { if (!m.wurzel.visible) { m.p.y.x = -2.9; m.p.x.x = m.p.x.v = 0; m.x0 = x; } m.wurzel.visible = true; m.p.x.z = x - m.x0; m.z({ y: -.08, neig: 0, beug: 0, dreh: 0, nick: 0, roll: 0, braue: 0, braueH: .3, ...MIK, ...ARM, ...o }).stoss({ y: 3.6, neig: x > 0 ? -.8 : .8 }); }); this.L(t, 'plopp', [x, 0, 2.5]); };
  P.modWeg = function (t) { this.T(t, () => { this.mod.z({ y: UNTEN, maul: 0, nick: .1 }); }); this.L(t, 'plopp', [this.mod.x0, 0, 2.5], { ab: true }); };
  P.modTut = function (...l) { l.forEach(([t, o]) => this.T(t, () => this.mod.z(o))); };
  /** Aufnahme fuer die laufende Szene, von Sekunde 0 an. key: 'intro', 'finale', 'runde1' … */
  P.modStimme = function (key) { const h = this.stimmhuelle ? this.stimmhuelle(key) : null; this.huelle = h ? { ...h, t0: this.t0 } : null; /* wer spricht, haengt an der Uhr: am 144-Hz-Bildschirm liefe der Mund sonst voraus */ if (h) this.anUhr = true; return !!h; };

  /* ── Neben der Tafel: er spricht, die Jury hoert zu und antwortet ── */
  /** Wo faengt ein Satz an, wann ist Schluss? Aus der Aufnahme gelesen, weil noch niemand weiss, wie David
   *  betont: Gesten und Antworten der Jury sitzen so auf seinen Saetzen und nicht auf geratenen Sekunden. */
  P.modSaetze = function (h, dauer) { const satz = []; let still = 1, ende = 0; h.werte.forEach((w, i) => { if (w < .08) { still += 1 / h.rate; return; } if (still >= .3) satz.push(i / h.rate); still = 0; ende = i / h.rate; }); return { satz: satz.length ? satz : [.2], ende: ende || Math.max(.6, dauer - .6) }; };
  P.PLATZ = PLATZ;
  /** Auf seinen Platz. Steht er schon da, bleibt er stehen. */
  P.modPlatz = function (t, o = {}) { const m = this.mod; if (m.wurzel.visible && m.p.y.x > -1.2 && Math.abs(m.x0 + m.p.x.x - PLATZ) < .5) { m.p.x.z = PLATZ - m.x0; m.z({ y: -.08, neig: 0, beug: 0, roll: 0, braue: 0, ...MIK, ...ARM, ...o }); return true; } this.modHer(t, PLATZ, o); return false; };
  /** Reden mit Haenden: je Satz eine Geste, bei langen Saetzen dazwischen noch eine, nie zweimal dieselbe hintereinander. */
  P.modRede = function (von, bis, satz, erste) {
    const R = { lx: -.62, ly: .02, lz: .5, roll: 0, neig: 0, nick: 0, y: -.08, braueH: .3 }, G = {
      tafel: [[0, { dreh: -.6, nick: -.24, lx: -1.0, ly: 1.02, lz: .62, braueH: .9 }], [.55, { ly: .86 }], [.8, { ly: 1.04 }], [1.25, { ...R, dreh: .02 }]],
      publikum: [[0, { dreh: .06, nick: .04, lx: -.46, ly: .5, lz: 1.05, neig: -.04 }], [.5, { lx: -.72, ly: .56 }], [1.2, { ...R, dreh: -.1 }]],
      achsel: [[0, { dreh: -.12, lx: -1.0, ly: .6, lz: .66, roll: .17, braueH: 1.2, y: 0 }], [.75, { roll: -.1 }], [1.15, { ...R }]],
      jury: [[0, { dreh: -.85, nick: .02, lx: -1.02, ly: .4, lz: .5 }], [.6, { ly: .54 }], [1.3, { ...R, dreh: 0 }]],
      brust: [[0, { dreh: .12, lx: -.1, ly: .3, lz: .84, roll: -.1, nick: .06 }], [1.25, { ...R }]],
      finger: [[0, { dreh: -.05, lx: -.6, ly: 1.02, lz: .7, nick: -.1, braueH: 1 }], [.3, { ly: .84 }], [.5, { ly: 1.04 }], [.7, { ly: .86 }], [1.25, { ...R }]],
      vertraut: [[0, { neig: .09, nick: .16, braue: .25, dreh: .1, lx: -.34, ly: .72, lz: .92, y: -.16 }], [1.4, { ...R, braue: 0 }]],
    }, alle = Object.keys(G); let t = von, alt = '', beutel = []; for (let n = 0; t < bis - .5 && n < 40; n++) {
      if (!beutel.length) beutel = alle.map(k => [Math.random(), k]).sort((a, b) => a[0] - b[0]).map(a => a[1]); let k = n || !erste ? beutel.pop() : erste; if (k === alt) k = alle[(alle.indexOf(k) + 1) % alle.length]; alt = k;
      const naechst = satz.find(x => x > t + 1.1), weiter = naechst && naechst - t < 3.2 ? naechst : t + 2.1 + Math.random() * .6; G[k].forEach(([d, o]) => { if (t + d < weiter - .05) this.T(t + d, () => this.mod.z(o)); }); if (n % 2) this.T(t + .1, () => this.mod.stoss({ y: .9 })); t = weiter; }
    this.T(bis, () => this.mod.z({ ...R, dreh: 0 }));
  };
  /** Die drei hoeren zu: mal zu David, mal zur Tafel, mal zueinander. Nie alle zugleich. */
  P.horchen = function (von, bis, y) { const p = this.b.puppen; for (let t = von, n = 0; t < bis - .3; t += .55 + Math.random() * .5, n++) { const i = [0, 2, 1][n % 3], w = Math.random(), o = n < 3 || w < .5 ? { dreh: [.75, .7, .6][i], nick: -.02, braueH: .35 } : w < .75 ? { dreh: [.35, .1, -.35][i], nick: -.26, braueH: .6 } : { dreh: [.6, n % 2 ? -.65 : .65, -.65][i], nick: .05, braueH: .1 }; this.T(t, () => p[i].z({ ...o, y: y + (w - .5) * .08, roll: (w - .5) * .16 })); } };
  /** Gemeinsamer Anfang: Aufnahme da? Dann David, Kamera und Uhr. Sonst null. */
  P.redeAuf = function (s, kamera, o = {}) {
    const a = s.ansage; if (!a || !this.modStimme(a.key)) return null; this.anUhr = true; this.b.weit.z = 1; const z = this.modSaetze(this.huelle, a.dauer), steht = this.modPlatz(.05, o); if (kamera) { const zu = kamera; if (this.istTotale) this.fahrt(0, 1.1, zu); else this.schnitt(0, zu); }
    return { ...z, steht, letzt: z.satz.length > 1 ? z.satz[z.satz.length - 1] : Math.max(.8, z.ende * .5), weg: Math.min(z.ende + .7, Math.max(1.6, a.dauer + .4)) };
  };

  /* ── Punktestand ── */
  P.standRede = function (s) {
    const R = this.redeAuf(s, TIEF); if (!R) return false; const b = this.b, P = b.puppen, Y = -.3, ruhig = { ...RUHE, y: Y }, nr = +s.ansage.key.slice(5) || 1;
    this.ruhe({ y: Y }); this.kellenWeg(); this.summeWeg(); this.tafelHoch(); this.L(0, 'seil', [-.4, 3.3, .5]); this.T(.8, () => this.fleckenWeg()); this.modRede(R.satz[0], R.ende, R.satz, 'tafel');
    const t = [0, R.ende - .5, R.letzt + .3, R.letzt + .5, R.letzt + .3, R.ende - .1][nr]; this.horchen(.7, t, Y); this.T(t - .02, () => P.forEach(p => p.z(ruhig)));
    const danach = { /* Achselzucken: der Reihe nach, dann noch einmal alle zusammen */
      1: () => { const zuck = (q, i, d) => this.reihe(P[i], [q, { y: Y + .14, lx: -1.04, ly: .66, lz: .66, rx: 1.04, ry: .66, rz: .66, roll: [.2, -.18, .2][i], braueH: 1.3, dreh: d, nick: -.06, maul: .14 }], [q + .34, { roll: [-.14, .14, -.14][i] }], [q + .8, { ...ruhig, dreh: d }]); [0, 2, 1].forEach((i, k) => { zuck(t + k * .42, i, [.45, 0, -.45][i]); if (k < 2) this.L(t + k * .42 + .1, 'stimme', i, { wer: P[i].key, wort: i ? 'oh' : 'tja', g: .3 }); }); [0, 1, 2].forEach(i => zuck(t + 2.0 + i * .06, i, 0)); return 3.2; },
      /* unglaeubiges Kopfschuetteln: Tempo je Puppe verschieden, Oma fasst sich an die Stirn */
      2: () => { P.forEach((p, i) => { const n = [8, 6, 9][i], d = [.27, .36, .23][i]; for (let k = 0; k < n; k++) this.T(t + i * .16 + k * d, () => p.z({ dreh: (k % 2 ? -.5 : .5) * (1 - k / n * .45), nick: .08, braue: -.12, braueH: 1.1, maul: k < 3 ? .3 : .04 })); this.reihe(p, [t + i * .16 + n * d, { dreh: 0, nick: .3, braueH: -.4, y: Y - .1 }], [t + 3.5 + i * .1, { ...ruhig }]); }); this.reihe(P[1], [t + .3, { rx: .22, ry: 1.02, rz: .84 }], [t + 2.7, { rx: .6, ry: .06, rz: .46 }]); this.L(R.ende + .3, 'stimme', 0, { wer: P[0].key, wort: 'murmel', g: .35 }); return 3.8; },
      /* erwischt: erstarren, Blicke hin und her, ganz langsam kleiner werden, dann unschuldig in die Luft schauen */
      3: () => { P.forEach((p, i) => { this.T(t + i * .05, () => p.z({ dreh: 0, nick: -.12, maul: .5, braueH: 1.6 }).stoss({ y: 2.6 })); this.reihe(p, [t + .75, { maul: .02 }], [t + 1.0 + i * .12, { dreh: [.85, -.75, -.85][i], nick: 0, braueH: 1.2 }], [t + 1.75 + i * .1, { dreh: [.3, .75, -.3][i] }], [t + 2.4 + i * .08, { dreh: 0, braueH: 1.4 }]); for (let k = 0; k < 6; k++) this.T(t + 2.5 + k * .16, () => p.z({ y: Y - .09 * (k + 1) })); this.reihe(p, [t + 3.9 + i * .2, { y: Y - .12, nick: -.42, dreh: [-.5, .3, .5][i], maul: .22, braueH: .8 }], [t + 4.5 + i * .2, { roll: .12 }], [t + 5.0 + i * .2, { roll: -.12, dreh: [-.3, -.3, .3][i] }], [t + 5.8 + i * .1, { ...ruhig }]); }); this.L(t + .05, 'stimme', 2, { wer: P[2].key, wort: 'huch', g: .3 }); return 6.2; },
      /* nicken: jeder in seinem Takt, am Ende einander zu */
      4: () => { P.forEach((p, i) => { const d = [.3, .4, .25][i]; for (let k = 0; k * d < 2.2; k++) this.T(t + i * .12 + k * d, () => p.z({ nick: k % 2 ? -.12 : .34, dreh: 0, braueH: k % 2 ? .6 : .1, y: Y + (k % 2 ? .03 : -.03) })); this.reihe(p, [t + 2.5, { dreh: [.7, .65, -.7][i], nick: 0 }], [t + 2.8 + i * .1, { nick: .28 }], [t + 3.1 + i * .1, { nick: -.04 }], [t + 3.7, { ...ruhig }]); }); return 3.9; },
      /* klatschen: ungleich, damit es nach drei Paar Haenden aussieht */
      5: () => { P.forEach((p, i) => { const d = [.17, .21, .15][i]; for (let k = 0; k * d < 3; k++) this.T(t + i * .1 + k * d, () => p.z({ lx: k % 2 ? -.1 : -.44, rx: k % 2 ? .1 : .44, ly: .62, ry: .62, lz: .84, rz: .84, y: Y + .16 + (k % 4 < 2 ? .05 : -.05), roll: k % 8 < 4 ? .1 : -.1, dreh: k * d < 1.4 ? 0 : [.4, .2, .3][i], nick: -.1, maul: k % 6 < 3 ? .5 : .15, braueH: 1 })); this.T(t + 3.15 + i * .1, () => p.z(ruhig)); }); this.T(t + .3, () => { b.knall(-2.7, -.35, -.3, 60, -1.5); b.knall(2.4, -.35, -.3, 60, 1.2); }); return 3.4; },
    }[nr]; const d = danach ? danach() : 0; this.reihe(this.mod, [R.weg - .35, { dreh: -.5, nick: 0 }]); this.modWeg(R.weg + .15); this.los(Math.max(R.weg + .8, t + d)); return true;
  };

  /* ── Vor der Entlarvung: die drei ahnen, was kommt ── */
  P.vorEntlarvung = function (s) {
    const R = this.redeAuf(s, null); if (!R) return false; const b = this.b, P = b.puppen; this.fahrt(.05, 1.2, Spiel.SCHAU); this.T(.5, () => { b.himmel.z = .5; }); this.modRede(R.satz[0], R.ende, R.satz, 'jury');
    P.forEach((p, i) => { this.T(.35 + i * .12, () => p.z({ dreh: .6, braueH: 1.4, maul: .4 }).stoss({ y: 1.6 })); this.T(.8 + i * .12, () => p.z({ maul: .03 })); });
    /* im Finale schiebt es jeder auf den Nachbarn */ const q = s.finale ? R.letzt + .2 : 1.3; if (s.finale) { this.horchen(1.2, q, 0); this.reihe(P[0], [q, { dreh: .85, rx: 1.12, ry: .7, rz: .7, braueH: .9 }], [q + 1.5, { rx: .6, ry: .06, rz: .46 }]); this.reihe(P[1], [q + .35, { dreh: .8, rx: 1.12, ry: .7, rz: .7, braueH: .9 }], [q + 1.6, { rx: .6, ry: .06, rz: .46 }]); this.reihe(P[2], [q + .7, { dreh: -.85, lx: -1.12, ly: .7, lz: .7, braueH: .9 }], [q + 1.7, { lx: -.6, ly: .06, lz: .46 }]); }
    /* zittern, Blicke wechseln, Stueck fuer Stueck hinter die Bank */ const ab = s.finale ? q + 1.6 : q, tief = [-1.12, -.95, -1.2], bis = Math.max(ab + 2.6, R.ende + .4), N = 9; P.forEach((p, i) => { for (let k = 0; k < N; k++) this.T(ab + i * .13 + (bis - ab) * k / N, () => p.z({ y: tief[i] * (k + 1) / N, dreh: [[.7, -.6, -.7], [0, .1, 0], [.5, .65, -.5]][k % 3][i], nick: k % 3 === 1 ? -.1 : .06, braueH: .8 + .5 * (k % 2), lx: -.42, ly: .3 + .25 * k / N, lz: .72, rx: .42, ry: .3 + .25 * k / N, rz: .72 })); });
    const zittern = (von, zu, w) => { for (let t = von, k = 0; t < zu; t += .065, k++) this.T(t, () => P.forEach((p, i) => p.z({ x: (k + i) % 2 ? w : -w }))); }; zittern(ab + .4, bis, .016); zittern(bis, bis + 1.2, .026); this.L(ab + .8, 'stimme', 2, { wer: P[2].key, wort: 'ohoh', g: .28 }); this.L(bis + .2, 'beben', 1, { d: .8 });
    /* danach lugt immer mal einer hervor, bis der Host den Ersten holt */ this.T(bis + 1.25, () => P.forEach(p => p.z({ x: 0 }))); for (let k = 0; k < 14; k++) { const i = [0, 2, 1, 2, 0, 1][k % 6], t = bis + 1.7 + k * 1.9; this.reihe(P[i], [t, { y: tief[i] + .5, dreh: -.5, nick: -.05, braueH: 1.3 }], [t + .55, { dreh: .55 }], [t + 1.1, { y: tief[i], dreh: 0, nick: .06 }]); }
    this.reihe(this.mod, [R.weg - .3, { dreh: -.7 }]); this.modWeg(R.weg + .2); this.los(bis + 28); return true;
  };

  /* ── Ganz am Ende: Abschied, alle verbeugen sich und winken ── */
  P.abschied = function (s) {
    const R = this.redeAuf(s, ENDE); if (!R) return false; const b = this.b, P = b.puppen, O = P.find(p => p.key === 'oma') || P[1], Y = -.42, ruhig = { ...RUHE, y: Y }, M = this.mod; this.ruhe({ y: Y }); this.kellenWeg(); this.summeWeg(); this.tafelHoch(); this.T(.2, () => { b.knall(-2.7, -.35, -.3, 70, -1.5); b.knall(2.6, -.35, -.3, 70, 1.5); });
    this.modRede(R.satz[0], R.ende, R.satz.filter(x => x < R.letzt + .1), 'publikum'); this.horchen(.6, R.letzt + .5, Y); /* im letzten Satz geht es an Oma */ const o = R.letzt + .55; P.forEach((p, i) => { if (p !== O) this.reihe(p, [o + i * .1, { dreh: p.x0 < O.x0 ? .8 : -.8, nick: .02, braueH: .9, maul: .25 }], [o + .7 + i * .1, { maul: .03 }]); }); this.reihe(O, [o + .15, { dreh: 0, braueH: 1.5, maul: .5, nick: -.12 }], [o + .6, { dreh: -.5, maul: .04 }], [o + 1.05, { dreh: .5 }]);
    /* Verbeugung */ const v = Math.max(R.ende + .35, o + 1.4), beugen = t => { [...P, M].forEach((p, i) => { const y = p === M ? -.08 : Y; this.reihe(p, [t - .4, { dreh: 0, nick: -.12, roll: 0, neig: 0, maul: .04, braueH: .5, y: y + .1, ...(p === M ? { lx: -.95, ly: .5 } : { lx: -.95, ly: .45, rx: .95, ry: .45 }) }], [t + i * .05, { ...(p === M ? { beug: .62, nick: .42 } : VERBEUGT(p)), y: p === M ? y - .02 : y + .12, ...(p === M ? { lx: -.3, ly: .28, lz: .8 } : { lx: -.95, ly: .02, rx: .95, ry: .02 }) }], [t + 1.0 + i * .05, { beug: 0, nick: -.08, y, braueH: .8, ...(p === M ? {} : { z: 0 }) }]); }); }; beugen(v);
    /* Winken, dann taucht David ab und die drei feiern noch kurz */ const w = v + 1.5, knall = Math.max(v + 1.1, s.ansage.dauer); this.T(knall, () => { b.knall(-2.7, -.35, -.3, 130, -1.5); b.knall(2.6, -.35, -.3, 130, 1.5); b.strom.z = 1.2; }); this.L(knall, 'knall', 1); this.T(knall + 1.4, () => { b.strom.z = 1; });
    for (let k = 0; k < 15; k++) this.T(w + k * .19, () => { P.forEach((p, i) => { const h = (k + i) % 2; p.z({ y: Y + .06, rx: h ? 1.14 : .78, ry: 1.12, rz: .6, roll: h ? .08 : -.08, maul: k % 5 < 2 ? .5 : .1, dreh: 0, nick: -.06, braueH: 1 }); }); if (k < 11) M.z({ lx: k % 2 ? -1.12 : -.72, ly: 1.12, lz: .66, dreh: k < 6 ? 0 : -.5, roll: k % 2 ? .06 : -.06, braueH: .9 }); });
    this.modWeg(w + 2.4); this.T(w + 3, () => P.forEach(p => p.z(ruhig))); beugen(w + 3.9); this.T(w + 5.3, () => P.forEach(p => p.z(ruhig))); this.los(w + 5.6); return true;
  };
}
