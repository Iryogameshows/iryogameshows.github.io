/* Der Moderator: David als Häkelfigur. Er kommt nur, wenn David auch spricht; ohne Aufnahme bleibt die
   Bühne, wie sie ohne Sprecher ist. Er läuft ins Bild, redet mit Händen und Karten, geht wieder.

   Wer spricht, hängt an der Uhr (anUhr in regie.mjs): der Mund folgt der Hüllkurve der Aufnahme an der
   Stelle, die laut Uhr dran ist, egal wie viele Bilder der Rechner schafft. Gesten sitzen auf den
   Satzanfängen, die aus der Aufnahme gelesen werden - niemand weiß vorher, wie David betont. */
import { THREE, V } from './werk.mjs'; import { Puppe, Feder } from './puppe.mjs'; import { HL, kopfBauen, leibBauen } from './haekel.mjs'; import { DAVID, mikrofon, karten, aufkleber } from './david.mjs'; import { Garn } from './enthuellung.mjs'; import { zwirn } from './haekel.mjs'; import { STENCIL } from './raum.mjs';
const kl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, mi = (a, b, t) => a + (b - a) * t, UP = V(0, 1, 0), INV = new THREE.Matrix4().makeTranslation(0, -.95, 0), Q = new THREE.Quaternion(), E = new THREE.Euler();
/* Mikrofonhand vor dem Kinn, Kartenhand vor dem Bauch. Im Maß des Häkelkörpers. */
const MIK = [.33, 1.53, .80], KARTE = [-.50, 1.04, .50]; export const GROESSE = 1.14;

export class Moderator {
  /** kante = das kalte Streiflicht des Raums. Solange er da ist, leuchtet es ihn warm von vorn an: ein weiteres Licht
      müsste jeder Shader mitrechnen, auch wenn er gar nicht auf der Bühne steht. */
  constructor(sz, kante) { const p = this.p = new Puppe(sz); p.f.maul.k = 1500; p.f.maul.d = 62; p.gross = GROESSE; p.name = 'David'; p.zeig(false); this.mik = mikrofon(); this.kar = karten(STENCIL); this.auf = aufkleber(STENCIL); this.auf.matrixAutoUpdate = false; this.kabel = new Garn(sz, zwirn('#1d1e22', 60, { side: THREE.DoubleSide }), 34, 6); this.teile = [this.mik, this.kar, this.auf]; this.teile.forEach(o => { o.visible = false; sz.add(o); }); this.licht = kante; this.ruhe = { p: kante.position.clone(), z: kante.target.position.clone(), c: kante.color.clone(), w: kante.angle }; this.warm = new THREE.Color('#ffdcae'); this.hell = new Feder(0, 40); this.stimme = null; }
  *bauen(guete = .68) { const leib = yield* leibBauen(DAVID, guete), kopf = yield* kopfBauen(DAVID, guete); this.geos = { leib, kopf }; this.p.kleide(DAVID, this.geos); this.p.zeig(false); }
  /** Haltung zwischen den Gesten */
  haltung() { const p = this.p; p.hand('R', MIK, { roh: true, pol: [1, -.55, -.15] }).hand('L', KARTE, { roh: true, pol: [-1, -.4, -.3] }); return p.z({ tn: .02, tr: 0, td: 0, nick: 0, dreh: 0, roll: 0, hals: 0, hoehe: 0, hr: 0, hx: 0, lid: 0, braue: .15, zorn: 0, lach: .4 }); }
  weg() { this.p.zeig(false); this.p.gehen = 0; this.hell.setz(0); this.stimme = null; this.teile.forEach(o => { o.visible = false; }); this.kabel.weg(); }
  schritt(dt, zeit) {
    const p = this.p; this.hell.z = p.w.visible ? 1 : 0; this.hell.schritt(dt); if (!p.w.visible) return; const s = this.stimme; if (s) { const e = s.werte[Math.round((zeit - s.ab) * s.rate)] || 0; p.f.maul.z = e < .08 ? 0 : Math.min(1, .16 + e * .84); if (e > .55 && Math.random() < dt * 3.6) p.f.nick.v += .8; } p.schritt(dt);
  }
  /** fuell = Licht für eine Szene ohne ihn: {p, z, st} */
  stelle(t, fuell = null) {
    const p = this.p, an = p.w.visible, l = this.licht, ru = this.ruhe, h0 = kl(this.hell.x); l.position.copy(ru.p); l.target.position.copy(ru.z); l.color.copy(ru.c); l.angle = ru.w; this.teile.forEach(o => { o.visible = an; }); if (!an) { this.kabel.weg(); if (fuell) { l.color.copy(this.warm); l.angle = .30; l.position.set(...fuell.p); l.target.position.set(...fuell.z); l.intensity = fuell.st; } return; } const G = p.w.scale.x, x = p.f.x.x, z = p.f.z.x, y = p.f.y.x; l.position.set(x - .6, y + 4.6, z + 5.6); l.target.position.set(x, y + 1.9 * G, z); l.color.copy(this.warm); l.angle = .30; l.intensity = 60 * (this.staerke || 1) * h0;
    /* Mikrofon: in der Faust, auf den Mund gerichtet */ const h = p.handOrt('R', V(-.02, -.10, .07)), mund = p.kopfOrt(V(.03, -.36, 1.02)), d = mund.sub(h).normalize(); this.mik.position.copy(h); this.mik.quaternion.setFromUnitVectors(UP, d); this.mik.scale.setScalar(G);
    const u = V(0, -.21, 0).applyQuaternion(this.mik.quaternion).multiplyScalar(G).add(h), f = V(x + .55 * G, y + .03, z - .10), k = 34; this.kabel.bahn((i, o) => { const q = i / k, r = 1 - q; return o.set(u.x * r * r * r + 3 * r * r * q * (u.x + .10) + 3 * r * q * q * (f.x + .25) + q * q * q * (f.x + 1.1), Math.max(y + .025, u.y * r * r * r + 3 * r * r * q * (u.y - 1.15) + 3 * r * q * q * (f.y) + q * q * q * f.y), u.z * r * r * r + 3 * r * r * q * u.z + 3 * r * q * q * (f.z + .15) + q * q * q * (f.z - .9) + .02 * Math.sin(q * 9 + t)); }, .017 * G);
    /* Karten: zeigen zu ihm, leicht gekippt */ const L = p.leib.kn[HL.haL]; L.getWorldQuaternion(Q); this.kar.position.copy(p.handOrt('L', V(.05, -.17, .10))); this.kar.quaternion.setFromEuler(E.set(-.35, p.f.ry.x + .25, .10 + (p.f.lx.x + .3) * .5)); this.kar.scale.setScalar(G);
    const B = p.leib.kn[HL.brust]; B.updateWorldMatrix(true, false); this.auf.matrix.multiplyMatrices(B.matrixWorld, INV); this.auf.matrixWorldNeedsUpdate = true;
  }
}

/* ── Auf der Bühne ── */
export function einbauenModerator(Buehne) {
  const P = Buehne.prototype;
  /** Läuft die Aufnahme key? Dann Mund, Uhr und Satzanfänge bereitstellen. ab = Beginn der Aufnahme in Szenensekunden */
  P.stimmeAn = function (key, ab = 0) {
    let h = null; try { h = this.huelle(key); } catch (e) { /* Hauptfenster weg */ } if (!h || !h.werte || !h.werte.length) return false; const satz = []; let still = 1, ende = 0; h.werte.forEach((w, i) => { if (w < .08) { still += 1 / h.rate; return; } if (still >= .3) satz.push(ab + i / h.rate); still = 0; ende = i / h.rate; }); ende += ab; if (!satz.length) satz.push(ab + .2); this.mod.stimme = { ...h, ab }; this.stimme = { satz, ende, letzt: satz[satz.length - 1], weg: ende + .45 }; this.anUhr = true; return true;
  };
  /** Herein: läuft von der Seite `von` (-1 links, 1 rechts) auf seinen Platz. gleich = steht schon da */
  P.modHer = function (t, { x = 0, z = 1.6, ry = 0, y = 0, von = -1, weit = 5.2, gleich = false, dauer = .95, licht = 1 } = {}) {
    const M = this.mod, p = M.p; this.bei(t, () => { M.staerke = licht; p.ruhe(); p.setz({ x: gleich ? x : x + von * weit, y, z, ry: gleich ? ry : -von * 1.1 }); M.haltung(); p.leben = .5; p.gehen = gleich ? 0 : 2.9; for (const n of ['rx', 'ry2', 'rz', 'lx', 'ly', 'lz']) p.f[n].setz(p.f[n].z); p.zeig(true); }); if (gleich) return;
    this.zug(t, dauer, u => { const e = u < .75 ? u * 1.12 : 1 - (1 - u) * (1 - u) * 2.56; p.f.x.setz(mi(x + von * weit, x, kl(e))); }); this.bei(t + dauer * .72, () => { p.z({ ry }); this.ton.schritt(x / 5, .3); }); this.bei(t + dauer, () => { p.gehen = 0; p.stoss({ hoehe: -.8 }); }); for (let k = 0; k < 3; k++) this.bei(t + .12 + k * .22, () => this.ton.schritt((x + von * (3 - k)) / 5, .28));
  };
  P.modWeg = function (t, zu = 1, weit = 6) { const p = this.mod.p; let x0 = 0; this.bei(t, () => { x0 = p.f.x.x; p.gehen = 2.9; p.z({ ry: zu * 1.15, dreh: 0, nick: 0, lach: .6 }); this.ton.schritt(x0 / 5, .25); }); this.zug(t + .08, .95, u => { p.f.x.setz(x0 + zu * weit * u * u); }); this.bei(t + 1.05, () => { p.gehen = 0; p.zeig(false); }); };
  /** Reden mit Händen: je Satz eine Geste, bei langen Sätzen dazwischen noch eine, nie zweimal dieselbe hintereinander */
  P.modRede = function (von, bis, satz, erste = []) {
    const M = this.mod, p = M.p, L = (q, pol) => p.hand('L', q, { pol: pol || [-1, -.8, -.1] }), kurz = o => () => p.z(o), G = {
      /* zeigt mit den Karten zur Tafel */ tafel: [[0, () => { L([-1.05, 2.35, .45]); p.z({ dreh: -.45, tr: .05, braue: .7 }); }], [.5, kurz({ ly: 1.55 })], [.8, kurz({ ly: 1.75 })], [1.4, () => { M.haltung(); }]],
      /* Arm auf, Handfläche zum Publikum */ einladung: [[0, () => { L([-.92, 1.95, .75]); p.z({ tr: .07, braue: .8, lach: .8, tn: -.05 }); }], [1.3, () => M.haltung()]],
      publikum: [[0, () => { L([-.30, 2.02, .95]); p.z({ nick: .08, tn: .07, dreh: .06, braue: .4 }); }], [.45, kurz({ lx: -.60 })], [1.2, () => { M.haltung(); }]],
      achsel: [[0, () => { L([-.86, 1.95, .55], [-1, -1, -.1]); p.z({ hals: 1, roll: .15, braue: 1.2, lid: -.2 }); }], [.7, kurz({ roll: -.10 })], [1.15, () => M.haltung()]],
      /* schaut auf die Karte */ karten: [[0, () => { L([-.22, 1.90, .72], [-1, -.5, -.2]); p.z({ nick: .30, by: -.7, dreh: -.14 }); }], [.75, kurz({ nick: -.02, by: 0, braue: .8 })], [1.35, () => M.haltung()]],
      finger: [[0, () => { L([-.62, 2.95, .55], [-1, -.4, .1]); p.z({ nick: -.08, braue: 1 }); }], [.28, kurz({ ly: 1.95 })], [.5, kurz({ ly: 2.30 })], [.72, kurz({ ly: 2.0 })], [1.3, () => M.haltung()]],
      brust: [[0, () => { L([-.06, 1.86, .50], [-1, -.3, .1]); p.z({ nick: .06, roll: -.10, lid: -.4 }); }], [1.25, () => M.haltung()]],
      vertraut: [[0, () => { p.z({ tn: .20, nick: .10, dreh: .16, lid: .3, braue: .3, hz: .06 }); L([-.42, 2.45, .80]); }], [1.4, () => { M.haltung(); p.z({ hz: 0 }); }]],
      /* zieht an einem unsichtbaren Faden */ faden: [[0, () => { L([-.25, 2.15, 1.0]); p.z({ dreh: -.2, braue: .7 }); }], [.35, kurz({ lx: -.75, ly: 1.15, lz: .55 })], [.7, kurz({ lx: -.25, ly: 1.62, lz: .95 })], [1.05, kurz({ lx: -.78, ly: 1.1, lz: .5 })], [1.6, () => M.haltung()]],
    }, alle = Object.keys(G); let t = von, alt = '', beutel = []; for (let n = 0; t < bis - .5 && n < 40; n++) { if (!beutel.length) beutel = alle.filter(k => !['faden', 'tafel'].includes(k)).map(k => [Math.random(), k]).sort((a, b) => a[0] - b[0]).map(a => a[1]); let k = erste[n] || beutel.pop(); if (k === alt) k = alle[(alle.indexOf(k) + 1) % alle.length]; alt = k; const naechst = satz.find(x => x > t + 1.1), weiter = naechst && naechst - t < 3.2 ? naechst : t + 2.1 + Math.random() * .6; G[k].forEach(([d, f]) => { if (t + d < weiter - .05) this.bei(t + d, () => { if (p.w.visible) f(); }); }); if (n % 2) this.bei(t + .1, () => p.stoss({ hoehe: .5 })); t = weiter; } this.bei(bis + .05, () => { if (p.w.visible) M.haltung(); });
  };
  /** Zuhörer: mal zu ihm, mal zueinander, nie alle zugleich. l = Puppen, x = wo er steht */
  P.horchen = function (l, von, bis, x) { if (!l.length) return; for (let t = von, n = 0; t < bis - .3; t += (.5 + Math.random() * .5) / Math.max(1, l.length / 5), n++) { const p = l[(n * 3 + 1) % l.length] || l[0], w = Math.random(); this.bei(t, () => { const zu = kl((x - p.f.x.x) * .22, -.85, .85); p.z(w < .62 ? { dreh: zu, bx: zu * .6, nick: 0, braue: .45 } : w < .82 ? { dreh: -zu * .7, bx: -zu * .5, nick: .03, braue: .2, lach: .5 } : { nick: .22, dreh: zu * .8, braue: .3 }); if (w >= .82) this.bei(this.t - this.t0 + .35, () => p.z({ nick: 0 })); }); } };
}
