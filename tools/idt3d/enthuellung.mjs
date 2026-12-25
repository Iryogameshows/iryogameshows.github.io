/* Die Enthüllung. Der Fälscher trägt bis zum Moment der Wahrheit GENAU denselben Kopf und dieselbe
   Kleidung wie der Echte, aus denselben Netzen; es gibt vorher weder Naht noch loses Ende. Erst dann
   wird dieser Kopf zum Überzieher, und der eigene steckt darunter.
     abziehen  mit beiden Händen über den Kopf ziehen; er dehnt sich, klemmt, ploppt ab
     ribbeln   der Nachbar erwischt einen losen Faden: das Gesicht ribbelt sich Reihe für Reihe auf,
               die Knopfaugen fallen ab, die Haare bleiben als Perücke sitzen und fliegen zuletzt
     klemmt    er schnalzt zweimal zurück, beim dritten Mal landet er auf dem Kopf des Nachbarn
     niesen    das Gesicht fliegt mit weg und landet auf dem Zeugen
     licht     Licht aus, Licht an, erwischt
   Keine Art kommt zweimal hintereinander. */
import { THREE, V, PI, klemm as kl, misch as mi, stufe } from './werk.mjs'; import { REIHEN, fadenStoff, wollmuetze } from './haekel.mjs'; import { Feder, GROSS } from './puppe.mjs'; 
export const ARTEN = ['ribbeln', 'abziehen', 'klemmt', 'niesen', 'licht'];
const OFFEN = 7, NIRGENDS = new THREE.Group(), Q = new THREE.Quaternion(), E = new THREE.Euler(); NIRGENDS.visible = false;

/** Ein gespannter oder durchhängender Garnfaden zwischen zwei Punkten */
export class Garn {
  constructor(sz, stoff, seg = 40, rad = 6) { const N = this.N = seg, R = this.R = rad, g = this.g = new THREE.BufferGeometry(), idx = [], uv = new Float32Array((N + 1) * (R + 1) * 2); this.p = new Float32Array((N + 1) * (R + 1) * 3); this.n = new Float32Array(this.p.length); for (let i = 0; i <= N; i++) for (let k = 0; k <= R; k++) { const q = i * (R + 1) + k; uv[q * 2] = i / N; uv[q * 2 + 1] = k / R; if (i < N && k < R) idx.push(q, q + 1, q + R + 1, q + 1, q + R + 2, q + R + 1); } g.setIndex(idx); g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(this.n, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); this.m = new THREE.Mesh(g, stoff); this.m.frustumCulled = false; this.m.castShadow = this.m.receiveShadow = true; this.m.visible = false; sz.add(this.m); }
  /** hang = Durchhang, kraus = Wellen vom Aufribbeln, dick = Fadenstärke */
  spanne(a, b, hang, kraus, dick, t) {
    const { N } = this, d = b.clone().sub(a), l = d.length() || 1; d.divideScalar(l); const s = V(-d.y, d.x, 0); if (s.lengthSq() < 1e-4) s.set(1, 0, 0); s.normalize(); const c = V().crossVectors(d, s), an = (i, z) => { const q = i / N, r = Math.sin(q * PI), f = q * l * 26 - t * 9; return z.copy(a).addScaledVector(d, q * l).addScaledVector(s, Math.sin(f) * kraus * Math.min(1, r * 3)).addScaledVector(c, Math.cos(f * .8) * kraus * Math.min(1, r * 3)).setY(z.y - hang * r); };
    this.bahn(an, dick, c);
  }
  bahn(an, dick, c = V(0, 1, 0)) {
    const { N, R, p, n } = this, ort = V(), vor = V(), tan = V(), u = V(), w = V(); for (let i = 0; i <= N; i++) { an(i, ort); an(Math.min(N, i + 1), vor); an(Math.max(0, i - 1), tan); tan.subVectors(vor, tan).normalize(); u.crossVectors(tan, c); if (u.lengthSq() < 1e-6) u.set(1, 0, 0); u.normalize(); w.crossVectors(tan, u); for (let k = 0; k <= R; k++) { const x = k / R * PI * 2, co = Math.cos(x), si = Math.sin(x), q = (i * (R + 1) + k) * 3; for (let j = 0; j < 3; j++) { const e = 'xyz'[j], nn = u[e] * co + w[e] * si; n[q + j] = nn; p[q + j] = ort[e] + nn * dick; } } }
    this.g.attributes.position.needsUpdate = this.g.attributes.normal.needsUpdate = true; this.m.visible = true;
  }
  weg() { this.m.visible = false; }
}
/** Die lose Maschenreihe an der Ribbelkante: Schlaufe an Schlaufe rund um den Kopf */
class Schlaufen extends Garn {
  constructor(sz, stoff) { super(sz, stoff, 540, 5); }
  leg(k, y, wo, dick, t) { const h = k.halb, n = 54, q = Math.sqrt(Math.max(0, 1 - (y / h.y) ** 2)) * 1.05 + .02; this.m.position.copy(k.wurzel.position); this.m.quaternion.copy(k.wurzel.quaternion); this.m.scale.copy(k.wurzel.scale); this.bahn((i, z) => { const a = i / this.N * PI * 2 + wo, f = a * n, l = 1 + .35 * Math.sin(a * 7 + 2); const w = a + .62 / n * PI * Math.sin(f * 2) * .5, r = q + .035 * Math.cos(f); return z.set(Math.sin(w) * h.x * r, y - .006 - .034 * l * Math.cos(f) + .008 * Math.sin(a * 5 + t * 6), Math.cos(w) * h.z * r); }, dick); }
}
/** Das wachsende Knäuel in der Hand dessen, der zieht */
class Knaeuel {
  constructor(sz, stoff) { const pk = [], a = V(1, 0, 0), ax = V(0, 1, 0); for (let i = 0; i < 520; i++) { a.applyAxisAngle(ax, .42); ax.applyAxisAngle(V(Math.sin(i * 1.7), Math.cos(i * 2.3), Math.sin(i * .9)).normalize(), .16).normalize(); a.addScaledVector(ax, -a.dot(ax)).normalize(); pk.push(a.clone().multiplyScalar(.12 + .88 * Math.cbrt(i / 520) + .05 * Math.sin(i * 3.1))); } this.g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pk), 2100, .085, 6); this.m = new THREE.Mesh(this.g, stoff); this.m.castShadow = this.m.receiveShadow = true; this.m.frustumCulled = false; this.m.visible = false; sz.add(this.m); this.v = V(); this.ganz = this.g.index.count; }
  zeig(voll, ort) { const v = kl(voll); this.g.setDrawRange(0, Math.max(36, Math.floor(this.ganz * v / 36) * 36)); this.r = .30 * (.35 + .65 * Math.cbrt(v)); this.m.scale.setScalar(this.r); this.m.position.copy(ort); this.m.visible = v > 0; this.frei = false; }
  lass(v) { if (!this.m.visible) return; this.frei = true; this.v.set(...v); }
  schritt(dt) { if (!this.frei || !this.m.visible) return; this.v.y -= 9 * dt; const p = this.m.position; p.addScaledVector(this.v, dt); this.m.rotation.x += this.v.z / this.r * dt; this.m.rotation.z -= this.v.x / this.r * dt; const b = this.r * .95; if (p.y < b) { p.y = b; this.v.y = this.v.y < -1 ? -this.v.y * .3 : 0; const q = Math.exp(-dt * 2.2); this.v.x *= q; this.v.z *= q; } }
  weg() { this.m.visible = false; this.frei = false; }
}

/** Der Überzieher eines Platzes, dazu Faden und Knäuel. Solange er sitzt, ist er der Kopf des anderen.
    Ist er herunter, schnurrt er zu einer kleinen leeren Wollmütze zusammen; nur nach dem Aufribbeln
    bleibt von ihm die Perücke. */
export class Maske {
  constructor(sz) { this.k = null; this.modus = ''; this.v = V(); this.w = V(); this.stoff = fadenStoff(); this.faden = new Garn(sz, this.stoff); this.rest = new Garn(sz, this.stoff); this.kante = new Schlaufen(sz, this.stoff); this.knaeuel = new Knaeuel(sz, this.stoff); this.farbe = new THREE.Color(); this.t = 0; this.mu = wollmuetze(); this.mu.visible = false; sz.add(this.mu); this.schrumpf = new Feder(1, 190, 11); this.platt = new Feder(0, 260, 9); }
  get g() { return !this.k ? NIRGENDS : this.modus === 'sitzt' || this.wig ? this.k.wurzel : this.mu; }
  auf(p, fig, geos) { this.p = p; this.k = p.verkleidet(fig, geos); this.modus = 'sitzt'; this.wig = false; this.t = 0; this.liegt = false; return this; }
  /** Rand bis zur Höhe y über der Kopfmitte hochziehen, Scheitel um s heben */
  rand(y, s) { if (!this.k || this.modus !== 'sitzt') return; const M = this.k.M, U = this.k.U; U.uRib.value = OFFEN; U.uZug.value.set(s, y + M.hoch * .87, 1, 0); this.p.kopf.U.uUnter.value = y + .01; }
  /** bis zur Reihe r aufgeribbelt */
  ribbel(r) { if (!this.k || this.modus !== 'sitzt') return; const k = this.k; k.U.uRib.value = r; this.p.kopf.U.uUnter.value = k.hoeheVon(r) + .012; if (r > 13) k.faellt('brille', [0, .6, 1.7]); if (r > 15.5) k.faellt('augeL', [-1.0, .9, 2.4]); if (r > 16.8) k.faellt('augeR', [.9, 1.2, 2.3]); }
  /** Ab hier ist es ein eigenes Ding */
  los(modus) {
    if (!this.k) return false; if (this.modus === 'sitzt') { const k = this.k; this.p.frei(); this.wig = k.U.uRib.value > OFFEN + 2; for (const n in k.lose) k.lose[n].p.y = -9; if (!this.wig) { const m = this.mu; k.wurzel.visible = false; m.userData.faerbe(k.o); m.position.copy(k.wurzel.position); m.position.y += k.M.hoch * GROSS * .75; m.quaternion.copy(k.wurzel.quaternion); this.schrumpf.setz(1.65); this.schrumpf.z = 1; this.platt.setz(-.25); this.platt.z = 0; m.visible = true; } }
    this.modus = modus; this.t = 0; this.liegt = false; this.p0 = this.g.position.clone(); this.q0 = this.g.quaternion.clone(); return true;
  }
  wirf(v, w) { if (!this.los('fliegt')) return; this.v.set(...v); this.w.set(...w); }
  /** auf den Fäustling s gestülpt */
  inHand(s, dreh = 0) { if (!this.los('hand')) return; this.hand = s; this.dreh = dreh; this.pend = new Feder(0, 60, 4); this.pend.v = 3; this.vx = null; }
  /** im Bogen auf den Kopf der Puppe q, dort bleibt sie sitzen */
  aufKopf(q, dauer = .62, stapel = 0) { if (!this.los('kopf')) return; this.stapel = stapel; this.traeger = q; this.dauer = dauer; this.sass = false; }
  kopfPlatz() { const k = this.traeger.kopf, extra = { glatze: -.02, stoppel: .03, zopf: .06, dutt: .42, lang: .24, langlocken: .24, mittelscheitel: .22, wuschel: .30, locken: .22, seite: .20 }[k.o.haar] ?? .16; return this.traeger.kopfOrt(V(.10, k.M.hoch + (k.o.extra === 'muetze' ? .42 : k.o.extra === 'kappe' ? .06 : extra) - .08 + (this.stapel || 0), .06)); }
  schritt(dt, klang) {
    this.knaeuel.schritt(dt); if (!this.k || this.modus === 'sitzt') return; this.t += dt; this.schrumpf.schritt(dt); this.platt.schritt(dt); const g = this.g; if (this.wig) this.k.schritt(dt); if (this.pend) this.pend.schritt(dt);
    if (this.modus === 'fliegt' && !this.liegt) { this.v.y -= 9 * dt; this.v.multiplyScalar(Math.exp(-dt * .35)); g.position.addScaledVector(this.v, dt); const l = this.w.length(); if (l > .01) g.quaternion.premultiply(Q.setFromAxisAngle(V().copy(this.w).divideScalar(l), l * dt)); if (g.position.z < -.9 && this.v.z < 0) this.v.z *= -.2; if (g.position.y < (this.wig ? .30 : .12) && this.v.y < 0) { /* Wolle fällt weich und bleibt liegen */ if (klang) klang.wolle(.5, g.position.x / 3); this.liegt = true; this.lt = 0; this.lq = g.quaternion.clone(); this.lz = new THREE.Quaternion().setFromEuler(E.set(this.wig ? -1.12 : -.10, (Math.random() - .5) * .9, this.wig ? 0 : .10)); this.platt.v = 5; } }
    if (this.liegt) { this.lt += dt; const q = 1 - (1 - kl(this.lt / .4)) ** 3; g.quaternion.copy(this.lq).slerp(this.lz, q); g.position.y += ((this.wig ? .20 : .04) - g.position.y) * Math.min(1, dt * 12); g.position.addScaledVector(V(this.v.x, 0, this.v.z), dt * Math.exp(-this.lt * 9)); }
    if (this.modus === 'kopf' && !this.sass && this.t >= this.dauer) { this.sass = true; this.platt.v = 6; if (klang) klang.wolle(.8, g.position.x / 3); this.traeger.stoss({ kopfg: -2.2 }); }
  }
  stelle() {
    if (!this.k || this.modus === 'sitzt') return; const g = this.g; if (this.wig) { this.k.stelle(); return; } const a = this.platt.x, b = GROSS * this.schrumpf.x; g.scale.set(b * (1 + a * .5), b * (1 - a * .6), b * (1 + a * .5));
    if (this.modus === 'hand') { const h = this.p.handOrt(this.hand, V(0, -.10, 0)), u = kl(this.t / .34), e = 1 - (1 - u) ** 3; if (this.vx !== null) this.pend.v -= (h.x - this.vx) * 16; this.vx = h.x; g.position.lerpVectors(this.p0, h.add(V(0, .03, .05)), e); g.position.y += Math.sin(u * PI) * .5; g.quaternion.copy(this.q0).slerp(Q.setFromEuler(E.set(.06, this.dreh, this.pend.x * .6)), e); }
    if (this.modus === 'kopf') { g.visible = this.traeger.w.visible || this.t < this.dauer; const u = kl(this.t / this.dauer), z = this.kopfPlatz(); g.position.lerpVectors(this.p0, z, u); g.position.y += Math.sin(u * PI) * .85; g.position.z += Math.sin(u * PI) * .5; const q = Q.setFromEuler(E.set(-.10, .15, -.16)).premultiply(this.traeger.kopf.wurzel.quaternion); if (u < 1) { g.quaternion.copy(this.q0).slerp(q, u); g.quaternion.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, (1 - u) * -5))); } else g.quaternion.copy(q); }
  }
  faedenWeg() { this.kante.weg(); this.faden.weg(); this.rest.weg(); }
  weg() { if (this.k) { this.k.wurzel.visible = false; this.k.ganz(); } this.mu.visible = false; this.k = null; this.modus = ''; this.liegt = false; this.pend = null; this.traeger = null; this.faedenWeg(); this.knaeuel.weg(); }
}

const RU = { L: [-.52, .93, .10], R: [.52, .93, .10] }, kante = (p, y, s, ab = .02) => p.hand(s, p.amKopf(y, (s === 'L' ? -1 : 1) * 1.25, ab), { roh: true, pol: s === 'L' ? [-1, -.5, .1] : [1, -.5, .1] });
/** Unterkante des Gesichts, dort greifen die Hände hin */ const KINN = -.56;
/** Anlauf bis 2,95 s, für beide Plätze Zeile für Zeile gleich. Der Echte lässt es dann bleiben. */
export function vorspiel(R, i, art, falsch) {
  const p = R.d[i], T = (t, f) => R.bei(t, f), sx = i ? 1 : -1, rein = i ? 'L' : 'R'; let zurueck = () => { p.hand('L', RU.L).hand('R', RU.R); p.z({ hoehe: 0, tn: 0, nick: 0, hr: 0, maul: 0, lid: .2 }); };
  if (art === 'abziehen' || art === 'klemmt') T(2.10, () => { p.leben = 0; p.z({ dreh: 0, bx: 0, roll: 0 }); for (const s of ['L', 'R']) kante(p, KINN, s); });
  else if (art === 'niesen') { T(2.25, () => p.z({ nick: -.22, tn: -.10, maul: .45, lid: -.6, braue: 1 })); T(2.62, () => p.z({ nick: -.36, tn: -.16, maul: .75, hals: 1 })); zurueck = () => p.z({ nick: .05, tn: 0, maul: 0, hals: 0, lid: .3, braue: .5 }); }
  else if (art === 'ribbeln') { /* aufeinander zu, jeder fasst dem anderen ans Kinn */ T(1.95, () => { p.leben = 0; p.gehen = 2.2; p.z({ x: sx * 1.08, ry: -sx * .30, dreh: -sx * .25, bx: -sx * .5, braue: .4 }); }); T(2.45, () => { p.gehen = 0; p.hand(rein, [-sx * 1.05, 1.62, .55], { roh: true, pol: [-sx * .2, -1, -.1] }); p.z({ by: -.4, lid: -.2 }); p.dehn = 1.3; }); zurueck = null; }
  if (!falsch && zurueck) T(2.95, zurueck);
}
/** Ablauf für Platz i. Gibt die Zeit zurück, ab der das Gesicht frei ist. */
export function enthuelle(R, i, art, unter) {
  const p = R.d[i], m = R.masken[i], T = (t, f) => R.bei(t, f), sx = i ? 1 : -1, uf = R.figur(unter), U = R.haekler.hole(uf, 'fein', true), U2 = R.haekler.hole(uf, 'grob', true), x = sx * .4;
  const tausch = () => { if (p.enttarnt) return; p.enttarnt = true; const g = U.geos || U2.geos; if (g) m.auf(p, uf, g); p.leben = 0; }, hs = i ? 'L' : 'R', a = i ? -1 : 1;
  const frei = () => { p.z({ kopfg: 1 }); p.f.kopfg.x = .80; p.f.kopfg.v = 5; R.ton.plopp(x); }, pulli = (t, d = .42) => R.zug(t, d, u => p.welle(mi(1.75, -.1, u))), haende = (y, b) => { if (p.sitzt2) for (const s of ['L', 'R']) kante(p, y, s, b); };
  if (art === 'abziehen') {
    T(2.95, () => { tausch(); p.dehn = 1.3; p.z({ lid: -.5, braue: .6, hoehe: -.05, lach: -.8 }); R.ton.wolle(.5, x); R.fahre(R.KAM.zieh, .9); });
    /* zäh bis zur Nase, bleibt an den Ohren hängen, zittert */ R.zug(2.97, .62, u => { const y = mi(-.60, .02, u ** 1.5); m.rand(y, .26 * u * u); haende(y); }); T(3.35, () => { p.z({ hoehe: .04, tn: -.08, nick: -.10 }); R.ton.wolle(.7, x); });
    R.zug(3.60, .34, u => { const y = .02 + .10 * u + .018 * Math.sin(u * 40); m.rand(y, .26 + .24 * u + .02 * Math.sin(u * 40)); haende(y); }); R.zug(3.95, .13, u => { m.rand(mi(.12, .98, u * u), .50 + .32 * u); haende(Math.min(.32, .12 + .4 * u)); });
    T(4.08, () => { m.inHand(hs, a * .12); frei(); p.dehn = 1.16; p.z({ hoehe: 0, tn: 0, nick: .04, lid: .6, braue: 1, maul: .35, lach: .5 }).stoss({ hoehe: 1.2 }); p.hand(hs, [a * 1.0, 1.62, .86], { pol: [a, -.9, -.1] }).hand(i ? 'R' : 'L', i ? RU.R : RU.L); }); pulli(4.16);
    T(4.55, () => { p.leben = .5; p.z({ maul: 0, lid: .2, dreh: a * .25, bx: a * .4, by: -.2, braue: .4 }); }); T(5.1, () => p.z({ dreh: 0, bx: 0, by: 0, nick: 0 })); return 4.1;
  }
  if (art === 'klemmt') {
    T(2.95, () => { tausch(); p.dehn = 1.3; p.z({ lid: -.5, braue: .6, lach: -.8 }); R.fahre(R.KAM.zieh, .9); }); const hoch = (t, d, y1) => { R.zug(t, d, u => { const y = mi(-.60, y1, u); m.rand(y, .30 * u); haende(y); }); }, schnalz = t => { R.zug(t, .22, u => { const e = Math.cos(u * PI * 2.5) * (1 - u); m.rand(-.60 + .30 * e, .30 * e); }); T(t, () => { R.ton.plopp(x); p.z({ nick: .16, lid: -1, hoehe: -.04 }).stoss({ nick: 4 }); }); };
    hoch(2.97, .30, -.05); schnalz(3.28); hoch(3.55, .26, .05); schnalz(3.82); hoch(4.06, .20, .10); R.zug(4.26, .10, u => { m.rand(mi(.10, 1.0, u), .35 + .5 * u); haende(.3); });
    R.zug(4.1, .5, u => { R.raum.lampOrt.y = mi(4.35, 5.3, u); }); /* Licht auch für das, was oben fliegt */ T(4.37, () => { m.aufKopf(R.d[1 - i]); frei(); p.dehn = 1.16; p.z({ tn: -.2, hz: -.12, hoehe: 0, nick: 0, maul: .5, lid: .9, braue: 1.3 }); p.hand('L', [-.85, 2.0, .35]).hand('R', [.85, 2.0, .35]); }); pulli(4.42); T(4.9, () => { p.leben = .5; p.z({ tn: 0, hz: 0, maul: 0, lid: .2, braue: .3 }); p.hand('L', RU.L).hand('R', RU.R); }); return 4.6;
  }
  if (art === 'niesen') { T(2.90, tausch); T(2.96, () => { p.z({ nick: .5, tn: .30, maul: .3, hals: -.4, hoehe: -.10, lid: -1 }).stoss({ nick: 4, tn: 2 }); m.aufKopf(R.z, .85, i && R.masken[0].modus === 'kopf' ? .52 : 0); /* dem Zeugen auf den Kopf */ frei(); R.ton.poltern(x, .4); }); pulli(3.05); T(3.5, () => { p.leben = .5; p.z({ nick: -.02, tn: 0, hals: 0, hoehe: 0, maul: .12, lid: .7, braue: 1.2 }); }); return 3.15; }
  if (art === 'licht') { T(2.45, () => { R.raum.strom.z = .25; R.ton.schalter(); }); T(2.55, () => { R.raum.strom.z = .9; }); T(2.72, () => { R.raum.strom.z = 0; R.kaltAuf(.0); R.ton.schalter(); }); T(2.90, () => { tausch(); m.inHand(hs, a * .12); p.welle(-.1); p.f.kopfg.setz(1); R.ton.wolle(.7, x); p.hand(hs, [a * 1.0, 1.62, .86], { pol: [a, -.9, -.1] }).hand(i ? 'R' : 'L', [sx * .35, 2.4, .55], { pol: [sx, -.4, 0] }).z({ lid: .9, braue: 1.4, maul: .4, nick: 0, dreh: 0, bx: 0, by: 0 }); }); T(3.35, () => { R.raum.strom.z = 1; R.kaltAuf(1); R.ton.schalter(); R.ton.klingel(.0); }); T(4.1, () => { p.leben = .5; p.z({ maul: 0, lid: .4 }); p.hand(i ? 'R' : 'L', i ? RU.R : RU.L); }); return 3.35; }

  /* ribbeln: q zieht, p verliert sein Gesicht */
  const j = 1 - i, q = R.d[j], qs = j ? 1 : -1, zieh = j ? 'L' : 'R', halt = j ? 'R' : 'L', t0 = 2.95, tG = 4.85, tE = 5.30; let phase = 0, alt = 0; const b = V(), start = V(), ball = V();
  const reihe = u => mi(OFFEN - 1, 27.6, .32 * u + .68 * u ** 2.2);
  const zugArm = (dt, tempo) => { phase += dt * tempo; const w = phase % 1, u = w < .58 ? stufe(0, .58, w) : 1 - stufe(.58, 1, w); /* greifen weit vorn, ziehen bis zum Knäuel */ q.hand(zieh, [mi(-qs * 1.02, -qs * .30, u), mi(1.62, 1.36, u), mi(.58, .66, u)], { roh: true, pol: [-qs * .3, -1, -.2] }); return w < .58 ? 1 : 0; };
  T(t0, () => { tausch(); R.fahre(R.KAM.ribbel, 1.1, .02); R.ton.wolle(.5, x); m.farbe.set(p.fig ? p.fig.haut : '#e0b090'); m.stoff.color.copy(m.farbe); p.hand(rein(i), RU[rein(i)]); p.z({ by: -.6, bx: -sx * .3, nick: -.03, braue: 1, lid: .7, dreh: 0, ry: -sx * .10 }); q.z({ lach: .6, braue: .7, lid: .2 }); q.hand(halt, [qs * .30, 1.28, .60], { roh: true, pol: [qs, -.8, -.1] }); });
  T(t0 + .30, () => { q.gehen = 1.8; q.z({ x: qs * 1.62, ry: -qs * .38 }); p.z({ x: sx * 1.0 }); }); T(t0 + .75, () => { q.gehen = 0; }); T(t0 + .8, () => { p.z({ maul: .5, by: -.2, braue: 1.2, nick: -.06 }); p.hand('L', [-.80, 1.75, .45]).hand('R', [.80, 1.75, .45]); }); T(t0 + 1.35, () => { p.z({ lid: 1 }); q.z({ lach: 1.2, tn: -.12 }); });
  R.zug(t0, tE - t0, u => {
    const t = u * (tE - t0), dt = kl(t - alt, 0, .05); alt = t; if (u >= 1 || !p.enttarnt || !m.k) { m.faedenWeg(); return; } const uG = kl(t / (tG - t0)), r = reihe(uG), k = m.k, imKopf = m.modus === 'sitzt'; if (imKopf) { m.ribbel(r); p.w.updateMatrixWorld(); m.kante.leg(k, k.hoeheVon(r), 0, .017, t); } else m.kante.weg(); const tempo = 1.7 + 4.6 * uG * uG, zieht = zugArm(dt, tempo);
    /* der Kopf ruckt bei jedem Zug mit */ if (imKopf) { p.f.roll.z = -sx * (.05 + .10 * zieht) * (.4 + uG); p.f.tr.z = -sx * .05 * zieht; p.f.dreh.z = -sx * .12 + .10 * Math.sin(r * 1.3); const sl = Math.floor(r / 1.5); if (sl !== m.sl) { m.sl = sl; R.ton.masche(x); } }
    const w = -sx * .55 + .55 * Math.sin(r * 2.1) * (1 - .5 * uG); start.copy(imKopf ? k.punkt(k.hoeheVon(r) - .03, w, 1.09) : p.ort('brust', V(-sx * .30, mi(.62, -.2, kl((t - tG + t0) / (tE - tG))), .30))); if (!imKopf) m.stoff.color.set(R.zielFig.farbe); b.copy(q.handOrt(zieh)); m.faden.spanne(start, b, zieht ? .03 : .16, .016 + .010 * uG, .021, t);
    ball.copy(q.handOrt(halt)).add(V(0, .16 + .20 * Math.cbrt(uG), .10)); m.knaeuel.zeig(.02 + .98 * u, ball); m.knaeuel.m.rotation.x += dt * tempo * 1.6; m.knaeuel.m.rotation.y += dt * tempo; m.rest.spanne(b, ball, .02, .010, .021, t);
  });
  /* letzter Ruck: die Perücke fliegt */ T(tG, () => { m.wirf([sx * 2.9, 4.6, -.3], [-2, 1, -sx * 3]); frei(); p.z({ roll: 0, tr: 0, dreh: 0, maul: .4, lid: 1, braue: 1.4 }).stoss({ hoehe: 1 }); }); pulli(tG + .03, tE - tG); T(tE + .15, () => { p.leben = .5; p.z({ x: sx * R.PLATZ, ry: 0, maul: 0, lid: .2 }); q.z({ x: qs * R.PLATZ, ry: 0, tn: 0 }); p.gehen = q.gehen = 1.8; }); T(tE + .55, () => { p.gehen = q.gehen = 0; }); T(tE + .1, () => { q.hand(zieh, RU[zieh]).hand(halt, RU[halt]); m.faedenWeg(); m.knaeuel.lass([-qs * .5, .6, 1.2]); }); return tG + .1;
}
const rein = i => i ? 'L' : 'R';

/* ── Reaktionen danach ── */
/** wer: 'echt' | 'falsch'; gut = für diese Figur ist es gut ausgegangen; n = Zufall */
export function reagiere(R, i, wer, gut, n, t0) {
  const p = R.d[i], T = (t, f) => R.bei(t0 + t, f), sx = i ? 1 : -1, innen = -sx, rein = innen > 0 ? 'R' : 'L', raus = innen > 0 ? 'L' : 'R', a = s => s === 'R' ? 1 : -1, frei = s => !(p.enttarnt && R.masken[i].modus === 'hand' && R.masken[i].hand === s);
  if (wer === 'echt') R.bei(Math.max(2.96, t0 - .2), /* vorher verriete ihn der Blick */ () => p.z({ dreh: innen * .75, bx: innen * .5, braue: 1, lid: .5, maul: .3 }));
  if (wer === 'echt' && gut) { /* Erleichtert: tief ausatmen, Stirn wischen, dann freuen */
    T(.55, () => { p.z({ dreh: 0, bx: 0, maul: .45, hoehe: -.10, tn: .12, lid: -.5, braue: .6, hals: -.6 }); }); T(.75, () => p.hand(raus, [a(raus) * .16, 2.92, .52], { pol: [a(raus), .2, .2] })); T(1.15, () => p.z(raus === 'R' ? { rx: .62, ry2: 2.88 } : { lx: -.62, ly: 2.88 })); T(1.45, () => { p.hand(raus, a(raus) > 0 ? RU.R : RU.L).z({ maul: .1, lach: 1, hoehe: 0, tn: 0, hals: 0, lid: .1, braue: .4 }); });
    if (n % 3 === 0) { T(1.8, () => { for (const s of ['L', 'R']) p.hand(s, [a(s) * .62, 3.05, .30], { pol: [a(s), -.2, .2] }); p.z({ maul: .7, hoehe: .03 }); }); for (let k = 0; k < 4; k++) T(1.95 + k * .26, () => { p.stoss({ hoehe: k % 2 ? -1.1 : 1.1 }); p.z({ hr: k % 2 ? .05 : -.05 }); }); T(3.2, () => { p.ruhe(); p.z({ lach: .9 }); }); }
    else if (n % 3 === 1) { T(1.8, () => { p.hand(rein, [a(rein) * .28, 1.98, .62], { pol: [a(rein), -.8, 0] }); p.z({ nick: .12, lach: 1.1 }); }); T(2.2, () => p.z({ nick: -.04 })); T(3.4, () => { p.ruhe(); p.z({ lach: .8 }); }); }
    else { for (let k = 0; k < 6; k++) T(1.8 + k * .24, () => p.z({ hx: k % 2 ? .11 : -.11, hr: k % 2 ? -.08 : .08, tr: k % 2 ? .10 : -.10, hoehe: k % 2 ? -.05 : 0, dreh: k % 2 ? .2 : -.2 })); T(1.8, () => { for (const s of ['L', 'R']) p.hand(s, [a(s) * .42, 1.55, .42]); }); T(3.4, () => { p.ruhe(); p.z({ lach: .9 }); }); } return; }
  if (wer === 'echt') { /* Empört: Ich bin's doch! */
    T(.35, () => { p.z({ dreh: 0, bx: 0, zorn: 1, braue: .2, maul: .5, lid: .4 }); p.hand('R', [.10, 1.86, .40], { pol: [1, -.3, .1] }); }); for (let k = 0; k < 5; k++) T(.55 + k * .17, () => p.z({ maul: k % 2 ? .1 : .65, nick: k % 2 ? 0 : .12 })); T(1.5, () => { for (const s of ['L', 'R']) p.hand(s, [a(s) * .80, 1.75, .62], { pol: [a(s), -1, -.2] }); p.z({ maul: .55, braue: 1, zorn: .3, hals: .8 }); });
    if (n % 2) T(2.3, () => { p.hand(raus, [a(raus) * .10, 2.62, .55], { pol: [a(raus), -.4, .4] }).hand(rein, rein === 'R' ? RU.R : RU.L).z({ nick: .30, maul: 0, lid: -1, hals: -.5, zorn: 0, tn: .08 }); }); else for (let k = 0; k < 4; k++) T(2.2 + k * .26, () => p.z({ dreh: k % 2 ? .35 : -.35, lid: -.5, maul: 0 })); T(3.6, () => { p.ruhe(); p.z({ zorn: .8, lach: -.8 }); for (const s of ['L', 'R']) p.hand(s, [a(s) * .16, 1.72, .36], { pol: [a(s), -.6, .1] }); }); return; }
  if (gut) { /* Der Fälscher ist durchgekommen: Lachen, Verbeugen */
    T(.75, () => p.z({ lach: 1.3, maul: .7, zorn: .3, braue: .5, nick: -.12 })); for (let k = 0; k < 6; k++) T(.8 + k * .15, () => { p.z({ maul: k % 2 ? .25 : .8, hals: k % 2 ? -.3 : .5 }); }); if (n % 2) { T(1.9, () => { p.z({ tn: .62, nick: .35, maul: .05, hoehe: -.08 }); if (frei(raus)) p.hand(raus, [a(raus) * .1, 1.5, .55]); }); T(2.7, () => { p.ruhe(); p.z({ lach: 1.2 }); }); } else { T(1.9, () => { for (const s of ['L', 'R']) if (frei(s)) p.hand(s, [a(s) * .72, 2.85, .25], { pol: [a(s), -.2, 0] }); }); for (let k = 0; k < 6; k++) T(1.9 + k * .2, () => p.z({ hx: k % 2 ? .10 : -.10, hr: k % 2 ? -.10 : .10, tr: k % 2 ? .12 : -.12, dreh: k % 2 ? -.25 : .25 })); T(3.3, () => { const w = R.masken[i].modus === 'hand' ? (R.masken[i].hand === 'L' ? -1 : 1) : 0, h = w < 0 ? [p.f.lx.z, p.f.ly.z, p.f.lz.z] : [p.f.rx.z, p.f.ry2.z, p.f.rz.z]; p.ruhe(); if (w) p.hand(R.masken[i].hand, h, { pol: [w, -.7, -.2] }); p.z({ lach: 1.2 }); }); } return; }
  /* Erwischt: verlegen */ T(.8, () => { p.z({ lach: .7, braue: .9, dreh: 0, nick: .08, hals: 1, bx: -innen * .5 }); for (const s of ['L', 'R']) if (frei(s)) p.hand(s, [a(s) * .74, 1.62, .48], { pol: [a(s), -1, 0] }); }); T(1.7, () => { p.z({ hals: 0, lach: .5, by: -.4, nick: .22, dreh: -innen * .3 }); for (const s of ['L', 'R']) if (frei(s)) p.hand(s, s === 'L' ? RU.L : RU.R); }); if (n % 2 && !['abziehen', 'licht'].includes(R.artJetzt)) { T(2.2, () => p.hand(rein, [a(rein) * .22, 2.72, -.05], { pol: [a(rein), .3, .1] })); for (let k = 0; k < 4; k++) T(2.45 + k * .14, () => p.z(rein === 'R' ? { ry2: k % 2 ? 2.66 : 2.80 } : { ly: k % 2 ? 2.66 : 2.80 })); T(3.2, () => p.hand(rein, rein === 'R' ? RU.R : RU.L)); } T(3.3, () => p.z({ by: 0, nick: 0, dreh: 0, lach: .6, bx: 0 }));
}
/** Beide falsch: gemeinsamer Auftritt. gleich = zweimal derselbe Mitspieler */
export function beideFalsch(R, gleich, geklappt, t0) {
  const [A, B] = R.d, T = (t, f) => R.bei(t0 + t, f), beide = f => { f(A, 1); f(B, -1); };
  T(.55, () => beide((p, s) => p.z({ dreh: s * .95, bx: s * .6, tr: 0, maul: 0 }))); /* erst schauen, dann erschrecken */ T(1.15, () => beide((p, s) => { p.z({ maul: .8, lid: 1, braue: 1.5, tn: -.14, hx: -s * .10, hals: .6 }).stoss({ hoehe: 1.4 }); if (gleich) p.hand(s > 0 ? 'R' : 'L', [s * .92, 2.05, .45], { pol: [s, -.6, 0] }); })); T(1.2, () => R.ton.holz(.4, 0, 1.4));
  if (gleich) { T(2.2, () => beide((p, s) => { p.z({ maul: .05, tn: 0, hx: 0, hals: 0, dreh: 0, bx: 0, braue: .4, lid: .1 }); p.ruhe(); })); T(2.7, () => beide((p, s) => { p.hand(s > 0 ? 'L' : 'R', [-s * .78, 2.75, .35], { pol: [-s, -.4, 0] }); p.z({ lach: 1.2, maul: .3 }); })); for (let k = 0; k < 5; k++) T(2.8 + k * .22, () => beide((p, s) => p.z(s > 0 ? { lx: k % 2 ? -.62 : -.92 } : { rx: k % 2 ? .62 : .92 }))); T(4.2, () => beide(p => { p.ruhe(); p.z({ lach: .9 }); })); return; }
  if (geklappt) { /* Abklatschen in der Mitte */ T(1.9, () => beide((p, s) => { p.gehen = 2.2; p.z({ x: -s * 1.08, ry: s * .55, maul: .3, lach: 1.2, tn: 0, hx: 0, hals: 0 }); })); T(2.45, () => beide((p, s) => { p.gehen = 0; p.hand(s > 0 ? 'R' : 'L', [s * .30, 3.0, .85], { pol: [s, -.6, .2] }); })); T(2.78, () => { R.ton.spiel('klatschen', { g: .7, r: .8, dauer: .16 }); R.raum.pendel.v += .3; }); T(3.3, () => beide((p, s) => { p.ruhe(); p.gehen = 2; p.z({ x: -s * R.PLATZ, ry: 0, lach: 1 }); })); T(3.9, () => beide(p => { p.gehen = 0; })); return; }
  T(2.1, () => beide((p, s) => { p.z({ maul: 0, tn: 0, hx: 0, hals: .9, dreh: 0, bx: 0, braue: .9, lach: .3, lid: .2 }); for (const q of ['L', 'R']) p.hand(q, [(q === 'R' ? 1 : -1) * .74, 1.62, .48], { pol: [q === 'R' ? 1 : -1, -1, 0] }); })); T(3.2, () => beide(p => { p.ruhe(); p.z({ by: -.4, nick: .2, lach: .4 }); })); T(4.4, () => beide(p => p.z({ by: 0, nick: 0 })));
}
