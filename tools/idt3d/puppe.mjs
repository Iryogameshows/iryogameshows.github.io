/* Eine Häkelfigur, die lebt: Gelenke, Federn, Gesicht, Leerlauf. Nur Bewegung; wie jemand aussieht,
   steht allein in haekel.mjs.

   Bewegt wird nur über Ziele (z), nie direkt: jedes Maß hängt an einer Feder und findet von
   überall dorthin. Eine Szene kann deshalb jederzeit abgebrochen werden, ohne dass etwas springt.
   Gestopfte Figuren sind weich: Arme geben nach, der große Kopf wackelt mit Verzögerung, Haare
   noch später.

   Die Regie denkt in den Maßen eines größeren Menschen (Schulter 2,02, Kopfmitte 2,78). hand() rechnet
   diese Orte auf den kleineren Häkelkörper um; so bleiben alle Gesten dort, wo sie gemeint sind. */
import { V } from './bild.mjs'; import { THREE } from './werk.mjs'; import { HK, HL, KN_KOPF, KN_LEIB, MASS, KG, MUND, REIHEN, kopfMass, werkstoffe } from './haekel.mjs'; import { sauber } from './schema.mjs';
const PI = Math.PI, kl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, mi = (a, b, t) => a + (b - a) * t;
export class Feder { constructor(x = 0, k = 90, d = 0) { this.x = this.z = x; this.v = 0; this.k = k; this.d = d || 2 * Math.sqrt(k) * .82; } /** Harte Federn (Mund: k 1500, d 62) zerspringen ab etwa 30 ms, deshalb wird dann unterteilt */ schritt(dt) { const n = Math.max(1, Math.ceil(dt * Math.max(this.d, Math.sqrt(this.k)) / .9)), h = dt / n; for (let i = 0; i < n; i++) { this.v += ((this.z - this.x) * this.k - this.v * this.d) * h; this.x += this.v * h; } } setz(x) { this.x = this.z = x; this.v = 0; } }
/* Ruhiges Rauschen über die Zeit */
export const wehen = (t, s) => Math.sin(t * 1.0 + s * 7.1) * .5 + Math.sin(t * 2.17 + s * 3.7) * .3 + Math.sin(t * .43 + s * 11.3) * .4;
export const GROSS = 1.10;

export const RUHE = { x: 0, y: 0, z: 0, ry: 0, hoehe: 0, hx: 0, hz: 0, hr: 0, tn: 0, tr: 0, td: 0, nick: 0, dreh: 0, roll: 0, hals: 0, maul: 0, lach: 0, lid: 0, braue: 0, zorn: 0, bx: 0, by: 0, kopfg: 1, bauch: 0, sitz: 0,
  lx: -.57, ly: .70, lz: .04, rx: .57, ry2: .70, rz: .04 };
/* weicher und schwerer als ein Mensch: wenig Dämpfung, der Kopf braucht länger */
const WEICH = { x: [40, 0], y: [60, 0], z: [40, 0], ry: [40, 0], hoehe: [70, 9], hx: [24, 6], hz: [24, 6], hr: [26, 6], tn: [44, 7.5], tr: [36, 7], td: [44, 8], nick: [58, 8.2], dreh: [52, 9], roll: [44, 7.2], hals: [90, 9], maul: [500, 0], lach: [120, 0], lid: [260, 0], braue: [150, 0], zorn: [120, 0], bx: [300, 0], by: [300, 0], kopfg: [230, 9], bauch: [60, 6], sitz: [60, 0] };
const X = V(), Y = V(), Z = V(), Q = new THREE.Quaternion(), MA = new THREE.Matrix4(), E = new THREE.Euler(), NIX = 1e-4;
/** Knochen q so drehen, dass -y in Richtung d zeigt und z möglichst nach vorn (f). */
const richte = (q, d, f) => { Y.copy(d).negate().normalize(); Z.copy(f).addScaledVector(Y, -f.dot(Y)); if (Z.lengthSq() < 1e-6) Z.set(0, 0, 1).addScaledVector(Y, -Y.z); Z.normalize(); X.crossVectors(Y, Z); MA.makeBasis(X, Y, Z); return q.setFromRotationMatrix(MA); };
let LEER = null; const leer = () => { if (!LEER) { LEER = new THREE.BufferGeometry(); for (const [n, k] of [['position', 3], ['normal', 3], ['uv', 2], ['color', 3], ['hoehe', 1], ['basis', 3], ['skinWeight', 4], ['art', 4]]) LEER.setAttribute(n, new THREE.BufferAttribute(new Float32Array(3 * k), k)); LEER.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint8Array(12), 4)); LEER.setIndex([0, 0, 0]); } return LEER; };

/** Gerippe mit seinen Netzen, gemeinsam für Kopf und Leib */
class Teil {
  constructor(sz, art, namen, sorten) { this.sz = sz; this.wurzel = new THREE.Group(); this.wurzel.visible = false; sz.add(this.wurzel); this.kn = namen.map(() => new THREE.Bone()); this.inv = namen.map(() => new THREE.Matrix4()); this.skelett = new THREE.Skeleton(this.kn, this.inv); const s = werkstoffe(art); this.stoffe = s.W; this.tiefe = s.tiefe; this.U = s.U; this.netze = {}; for (const n of sorten) { const m = this.netze[n] = new THREE.SkinnedMesh(leer(), s.W[n]); m.frustumCulled = false; m.castShadow = !['wange', 'fell', 'haarf', 'schirm'].includes(n); m.receiveShadow = true; m.visible = false; m.customDepthMaterial = s.tiefe; m.renderOrder = n === 'wange' ? 1 : 0; this.wurzel.add(m); m.bind(this.skelett, new THREE.Matrix4()); } }
  zieheAn(geos) { this.geos = geos; for (const n in this.netze) { const g = geos && geos[n], m = this.netze[n]; m.geometry = g || leer(); m.visible = !!g; if (n === 'garn' || n === 'glatt') m.castShadow = !(geos && geos.grob); /* von weitem sieht niemand den Schatten eines Knopfauges, jeder Schattenwurf kostet aber einen Aufruf */ } if (geos && geos.bild) { this.U.uMuster.value = geos.bild; this.U.uKachel.value.forEach((v, i) => { const k = geos.kacheln[i]; if (k) v.set(...k); else v.set(0, 0, 0, 0); }); } }
  weg() { this.sz.remove(this.wurzel); for (const n in this.stoffe) this.stoffe[n].dispose(); this.tiefe.dispose(); this.skelett.dispose(); }
}
const HAARE = ['haar', 'haarw', 'haarf', 'schirm'];
/** Ein Kopf für sich: sitzt auf einer Puppe oder ist als Überzieher unterwegs. Ursprung = Kopfmitte. */
export class Kopf extends Teil {
  constructor(sz) { super(sz, 'kopf', KN_KOPF, ['wolle', 'muster', 'garn', 'glatt', 'fell', 'wange', ...HAARE]); const k = this.kn; this.wurzel.add(k[HK.kopf]); for (const n of ['haar', 'zopf', 'augeL', 'augeR', 'braueL', 'braueR', 'brille', ...MUND.map(m => 'm_' + m)]) k[HK.kopf].add(k[HK[n]]); k[HK.augeL].add(k[HK.lidL]); k[HK.augeR].add(k[HK.lidR]); this.mund = Object.fromEntries(MUND.map(m => [m, 0])); this.haarF = [new Feder(0, 46, 2.6), new Feder(0, 46, 2.6)]; this.zopfF = [new Feder(0, 30, 1.7), new Feder(0, 30, 1.7)]; this.auf = new Feder(1, 120, 6.5); this.g = { maul: 0, lach: 0, lid: 0, braue: 0, zorn: 0, bx: 0, by: 0, bz: 0 }; this.neig = [0, 0, 0]; this.lose = {}; this.kleide({}, null); /* Maße gibt es immer, auch bevor etwas angezogen ist */ }
  kleide(fig, geos) { const o = this.o = sauber(fig), M = this.M = kopfMass(o), k = this.kn, an = (n, p) => { k[HK[n]].position.set(...p); this.inv[HK[n]].makeTranslation(-p[0], -p[1], -p[2]); }; this.zieheAn(geos); this.lang = o.haar === 'lang'; M.braue.forEach((b, i) => an(i ? 'braueR' : 'braueL', b)); an('zopf', M.zopf); an('haar', [0, .30, 0]); for (const m of MUND) an('m_' + m, M.mund); this.halb = V(.62 * M.kb * KG, M.hoch, .62 * .95 * KG); this.U.uRy.value = M.hoch; this.grund = o.mund || { gross: 'ernst', muede: 'ernst', schmal: 'schief' }[o.augen]; this.ganz(); }
  /** unversehrt: nichts gezogen, geribbelt oder verdeckt */
  ganz() { const U = this.U; U.uZug.value.set(0, 0, 0, 0); U.uRib.value = 0; U.uUnter.value = 99; this.lose = {}; this.auf.setz(1); this.haare(true); }
  haare(an) { for (const n of HAARE) this.netze[n].visible = an && !!(this.geos && this.geos[n]); }
  /** Höhe der Reihe r über der Kopfmitte */ hoeheVon(r) { return this.M.hoch * Math.cos(PI * (1 - kl(r / REIHEN))); }
  /** Punkt auf der Oberfläche: Höhe y, Winkel a (0 = vorn), im Raum */
  punkt(y, a, mehr = 1) { const h = this.halb, q = Math.sqrt(Math.max(0, 1 - (y / h.y) ** 2)) * mehr; this.wurzel.updateMatrixWorld(); return V(Math.sin(a) * h.x * q, y, Math.cos(a) * h.z * q).applyMatrix4(this.wurzel.matrixWorld); }
  /** Knopfauge oder Brille fällt ab */ faellt(n, v) { if (!this.lose[n]) this.lose[n] = { p: V(), v: V(...v), w: V(Math.random() * 9 - 4, Math.random() * 6 - 3, Math.random() * 9 - 4), r: V() }; }
  schritt(dt, dreh = 0, nick = 0) {
    const g = this.g, soll = g.maul > .22 ? 'staunen' : g.lach > .75 ? 'grinsen' : g.lach > .3 ? 'laecheln' : g.lach < -.45 ? 'traurig' : this.grund, q = 1 - Math.exp(-dt * 34); for (const m of MUND) this.mund[m] += ((m === soll ? 1 : 0) - this.mund[m]) * q; this.haarF[0].v -= dreh * dt; this.haarF[1].v -= nick * dt; this.zopfF[0].v -= dreh * dt * 1.5; this.zopfF[1].v -= nick * dt * 1.5; this.haarF.forEach(f => f.schritt(dt)); this.zopfF.forEach(f => f.schritt(dt)); this.auf.schritt(dt); for (const n in this.lose) { const l = this.lose[n]; l.v.y -= 9 * dt; l.p.addScaledVector(l.v, dt); l.r.addScaledVector(l.w, dt); }
  }
  stelle() {
    if (!this.M) return; const k = this.kn, g = this.g, M = this.M; for (const m of MUND) { const b = k[HK['m_' + m]], s = this.mund[m], w = s < .06 ? NIX : s; b.scale.set(w, w, w); if (m === 'staunen' && s >= .06) b.scale.set(w * mi(.85, 1, kl(g.maul)), w * (.62 + .62 * kl(g.maul)), w); b.position.y = M.mund[1] + .012 * Math.max(0, g.lach); }
    M.auge.forEach((a, i) => { const s = i ? 1 : -1, n = i ? 'augeR' : 'augeL', b = k[HK[n]], l = this.lose[n]; b.scale.setScalar(1); if (l) { b.position.set(a[0] + l.p.x, a[1] + l.p.y, a[2] + l.p.z); b.rotation.set(l.r.x, l.r.y, l.r.z); if (l.p.y < -2.6) b.scale.setScalar(NIX); } else { b.position.set(a[0] + g.bx * .030, a[1] + g.by * .030, a[2] - Math.abs(g.bx) * .004); b.rotation.set(-g.by * .35, a[3] + g.bx * .42, 0, 'YXZ'); } const auf = M.lid - .30 * Math.max(0, g.lid) - .06 * Math.max(0, g.braue), zu = mi(auf + .55 * Math.max(0, -g.lid), 1.02, kl(g.bz * 1.25)), d = k[HK[i ? 'lidR' : 'lidL']]; d.rotation.set(kl(zu, -.62, 1.02), 0, s * -.22 * g.zorn); d.scale.setScalar(l ? NIX : 1); });
    M.braue.forEach((p, i) => { const s = i ? 1 : -1, b = k[HK[i ? 'braueR' : 'braueL']]; b.position.set(p[0] - s * .020 * Math.max(0, g.zorn), p[1] + .075 * g.braue - .030 * Math.max(0, g.zorn) - .012 * g.bz, p[2] + .004); b.rotation.z = s * .34 * g.zorn; });
    { const b = k[HK.brille], l = this.lose.brille; b.scale.setScalar(1); if (l) { b.position.copy(l.p); b.rotation.set(l.p.y * -.5, 0, l.r.z * .12); if (l.p.y < -2.6) b.scale.setScalar(NIX); } else { b.position.set(0, 0, 0); b.rotation.set(0, 0, 0); } }
    /* Langes Haar hängt: es dreht sich nur halb mit und bleibt senkrecht */ const L = this.lang ? 1 : .15, [dy, nx, rz] = this.neig, H = k[HK.haar]; H.rotation.set(kl(this.haarF[1].x, -.16, .16) - nx * .6 * L, -dy * .75 * L, kl(this.haarF[0].x, -.16, .16) - rz * .7 * L); const a = this.auf.x; H.scale.set(a, mi(1, a, .6), a); k[HK.zopf].rotation.set(kl(this.zopfF[1].x, -.5, .5), kl(this.zopfF[0].x * .4, -.3, .3), kl(this.zopfF[0].x, -.5, .5));
  }
}
class Leib extends Teil {
  constructor(sz) { super(sz, 'leib', KN_LEIB, ['wolle', 'garn', 'glatt', 'muster']); const w = this.wurzel; this.kn.forEach(b => w.add(b)); const T = (n, p) => this.inv[HL[n]].makeTranslation(-p[0], -p[1], -p[2]); T('becken', [0, .78, 0]); T('brust', [0, .95, 0]); for (const [q, s] of [['L', -1], ['R', 1]]) { T('ua' + q, [0, -MASS.oa, 0]); T('ha' + q, [0, -MASS.oa - .28, 0]); T('os' + q, [s * .235, .80, 0]); T('us' + q, [s * .235, .44, 0]); T('fu' + q, [s * .24, .11, 0]); } }
}

export class Puppe {
  /** doppelt: kann sich verkleiden, hat also einen zweiten Kopf und Leib */
  constructor(sz, doppelt = false) {
    this.sz = sz; this.leib = new Leib(sz); this.kopf = new Kopf(sz); this.leib2 = doppelt ? new Leib(sz) : null; this.kopf2 = doppelt ? new Kopf(sz) : null; this.w = this.leib.wurzel; this.f = {}; for (const n in RUHE) { const [k, d] = WEICH[n] || [66, 11]; this.f[n] = new Feder(RUHE[n], k, d); }
    this.eL = V(-.55, -.15, -.7); this.eR = V(.55, -.15, -.7); this.poL = this.eL.clone(); this.poR = this.eR.clone(); this.dehn = 1.16; this.t = Math.random() * 60; this.s = Math.random() * 90; this.lidT = 1 + Math.random() * 3; this.blinz = 0; this.blickT = 0; this.leben = 1; this.gehen = 0; this.schrittP = 0; this.da = false; this.sichtbar = true; this.reden = 0; this.spur = 1; this.blickZ = null; this.dv = 0; this.nv = 0; this.sitzt2 = false; this.gross = 1; this.kopfL = V(0, MASS.kopfY, 0); this.kopfQ = new THREE.Quaternion();
  }
  /** Aussehen setzen. nurLeib: der Kopf gehört schon jemand anderem (enttarnter Fälscher). */
  kleide(fig, geos, nurLeib = false) { this.fig = fig; if (!nurLeib) { this.kopf.kleide(fig, geos.kopf); this.leib.zieheAn(geos.leib); this.welle(99); if (this.leib2) this.leib2.zieheAn(null); if (this.kopf2) { this.kopf2.zieheAn(null); this.kopf2.wurzel.visible = false; } this.sitzt2 = false; } this.da = true; this.zeig(this.sichtbar); return this; }
  /** Unter Gesicht und Kleidung des anderen kommt der eigene Kopf: noch ganz verdeckt. Ergebnis: der Überzieher */
  verkleidet(fig, geos) { const alt = this.kopf, neu = this.kopf2; neu.kleide(fig, geos.kopf); neu.U.uUnter.value = -99; neu.quillt = ['lang', 'zopf', 'dutt'].includes(neu.o.haar) || ['kappe', 'muetze'].includes(neu.o.extra); if (neu.quillt) neu.haare(false); alt.U.uDrunter.value.copy(neu.halb); Object.assign(neu.g, alt.g); Object.assign(neu.mund, alt.mund); this.kopf = neu; this.kopf2 = alt; this.sitzt2 = true; this.leib2.zieheAn(geos.leib); this.welle(99); this.zeig(this.sichtbar); return alt; }
  /** der Überzieher ist herunter: Haare springen auf */
  frei(stoss = 5) { this.sitzt2 = false; const k = this.kopf; k.U.uUnter.value = 99; k.haare(true); k.auf.x = k.quillt ? .35 : .7; k.auf.z = 1; k.auf.v = stoss; }
  /** Fremde Kleidung nur unterhalb von y, darüber die eigene */
  welle(y) { this.leib.U.uWelle.value.set(y, 1); if (this.leib2) this.leib2.U.uWelle.value.set(y, -1); /* ganz abgestreift: gar nicht mehr zeichnen, der Shader würfe sonst jeden Punkt einzeln weg */ if (this.leib2 && this.leib2.geos && this.leib.geos) for (const n in this.leib.netze) this.leib.netze[n].visible = y > -.05 && !!this.leib.geos[n]; }
  zeig(an) { this.sichtbar = an; const a = an && this.da; this.leib.wurzel.visible = this.kopf.wurzel.visible = a; if (this.leib2) this.leib2.wurzel.visible = a && !!this.leib2.geos; if (this.kopf2 && this.sitzt2) this.kopf2.wurzel.visible = a; }
  z(o) { for (const n in o) if (this.f[n]) this.f[n].z = o[n]; return this; }
  setz(o) { for (const n in o) if (this.f[n]) this.f[n].setz(o[n]); return this; }
  stoss(o) { for (const n in o) if (this.f[n]) this.f[n].v += o[n]; return this; }
  ruhe() { for (const n in RUHE) if (!['x', 'y', 'z', 'ry'].includes(n)) this.f[n].z = RUHE[n]; this.poL.copy(this.eL); this.poR.copy(this.eR); this.blickZ = null; this.reden = 0; this.dehn = 1.16; return this; }
  /** Ort aus den Maßen der Regie in den Häkelkörper */
  static um(p) { const y = p[1]; return [p[0] * 1.04, y < 2.02 ? .70 + (y - .93) * .734 : 1.5 + (y - 2.02) * .92, p[2]]; }
  /** Hand s an den Ort p. roh = p ist schon im Maß des Häkelkörpers. */
  hand(s, p, { pol = null, roh = false } = {}) { const L = s === 'L', q = roh ? p : Puppe.um(p); this.z(L ? { lx: q[0], ly: q[1], lz: q[2] } : { rx: q[0], ry2: q[1], rz: q[2] }); (L ? this.poL : this.poR).copy(pol ? V(...pol) : L ? this.eL : this.eR); return this; }
  sofort() { for (const n in this.f) { const f = this.f[n]; f.x = f.z; f.v = 0; } this.gesichtSetzen(); for (let i = 0; i < 20; i++) this.kopf.schritt(.05); return this; }
  gesichtSetzen() { const f = this.f, g = this.kopf.g; g.maul = f.maul.x; g.lach = f.lach.x; g.lid = f.lid.x; g.braue = f.braue.x; g.zorn = f.zorn.x; g.bx = f.bx.x; g.by = f.by.x; g.bz = this.blinz > 0 ? Math.sin(Math.min(1, this.blinz) * PI) : 0; this.kopf.neig = [f.dreh.x, f.nick.x + f.tn.x, f.roll.x + f.tr.x]; if (this.sitzt2) { Object.assign(this.kopf2.g, g); this.kopf2.neig = this.kopf.neig; } }
  schritt(dt) {
    this.t += dt; const f = this.f; for (const n in f) f[n].schritt(dt);
    /* Blinzeln und Blicke sind Zufall. Beide Doppelgänger würfeln unabhängig, aber mit denselben Würfeln. */
    this.lidT -= dt; if (this.lidT < 0) { this.blinz = 1; this.lidT = 1.6 + Math.random() * 4 + (Math.random() < .2 ? -1.3 : 0); } this.blinz = Math.max(0, this.blinz - dt * 6);
    if (this.leben > 0 && !this.blickZ) { this.blickT -= dt; if (this.blickT < 0) { this.blickT = .7 + Math.random() * 2.4; const r = Math.random(); f.bx.z = r < .4 ? 0 : (Math.random() - .5) * 1.0 * this.leben; f.by.z = (Math.random() - .5) * .3 * this.leben; if (Math.random() < .5) f.dreh.z = (this.dreh0 || 0) + f.bx.z * .45; if (Math.random() < .28) this.gew = (Math.random() - .5) * .16 * this.leben; } }
    if (this.gew !== undefined) { f.hx.z = this.gew; f.hr.z = -this.gew * .5; f.tr.z = this.gew * .55; }
    if (this.reden > 0) { this.reden -= dt; this.silbe = (this.silbe || 0) - dt; if (this.silbe < 0) { this.silbe = .075 + Math.random() * .11; f.maul.z = f.maul.z > .22 ? .04 : .30 + Math.random() * .65; } if (this.reden <= 0) f.maul.z = 0; }
    if (this.gehen > 0) this.schrittP += dt * this.gehen;
    /* Der Kopf zieht die Haare hinter sich her */ const dv = f.dreh.v * .55 + f.roll.v + f.x.v * .9 + f.ry.v * .4 + f.tr.v * .8, nv = f.nick.v + f.tn.v + f.hoehe.v * 1.6 + f.y.v * .8, sch = [(dv - this.dv) / dt * .10 + dv * .5, (nv - this.nv) / dt * .10 + nv * .5]; this.gesichtSetzen(); this.kopf.schritt(dt, ...sch); if (this.sitzt2) this.kopf2.schritt(dt, ...sch); this.dv = dv; this.nv = nv;
  }
  stelle() {
    if (!this.w.visible) return; const f = this.jetzt ||= {}; for (const n in this.f) f[n] = this.f[n].x; const k = this.leib.kn, t = this.t, s = this.s, L = this.leben, W = this.w; W.position.set(f.x, f.y, f.z); W.rotation.y = f.ry; const G = GROSS * this.gross; W.scale.setScalar(G);
    const atem = Math.sin(t * 1.55 + s) * .5 + .5, geh = this.gehen > 0 ? 1 : 0, P = this.schrittP * PI * 2, si = kl(f.sitz);
    /* Becken und Brust: der Stopfkörper biegt sich dazwischen */ const B = k[HL.becken], R = k[HL.brust]; B.position.set(f.hx + wehen(t * .5, s) * .010 * L, .78 + f.hoehe * .8 - Math.abs(f.hx) * .10 + geh * .03 * Math.abs(Math.sin(P)), f.hz); B.rotation.set(f.tn * .25, geh * .14 * Math.sin(P), f.hr + geh * .07 * Math.sin(P)); const qs = 1 - kl(f.hoehe * (1 - si), -.3, .2) * .5; B.scale.set(qs, 2 - qs, qs);
    R.position.copy(B.position).add(X.set(-Math.sin(f.hr) * .17, .17 * (2 - qs), Math.sin(f.tn * .25) * .17)); R.rotation.set(f.tn + wehen(t * .7, s + 3) * .012 * L - atem * .012 * L, f.td - geh * .12 * Math.sin(P), f.tr + wehen(t * .6, s + 5) * .012 * L, 'YXZ'); const bl = 1 + .014 * atem * L; R.scale.set(bl + f.bauch * .06, 1 + f.hals * .03, bl + f.bauch * .10); R.updateMatrix();
    /* Kopf sitzt weich auf dem Hals */ const H = this.kopf.wurzel, M = (this.sitzt2 ? this.kopf2 : this.kopf).M, hals = V(0, MASS.hals - .95 + f.hals * .07 + atem * .008 * L, 0).applyMatrix4(R.matrix); H.quaternion.copy(R.quaternion).slerp(Q.identity(), .35); E.set(f.nick * .8 + wehen(t * .8, s + 1) * .022 * L, f.dreh + wehen(t * .55, s + 9) * .030 * L, f.roll + wehen(t * .5, s + 13) * .022 * L, 'YXZ'); H.quaternion.multiply(Q.setFromEuler(E)); const g = f.kopfg, mitte = V(0, (MASS.kopfY - MASS.hals) * g, MASS.kopfZ).applyQuaternion(H.quaternion).add(hals); this.kopfL.copy(mitte); this.kopfQ.copy(H.quaternion); W.updateMatrixWorld(); H.position.copy(mitte).applyMatrix4(W.matrix); /* nicht matrixWorld: der Kopf haengt am selben Elternteil wie der Leib */ H.quaternion.premultiply(Q.setFromAxisAngle(Y.set(0, 1, 0), f.ry)); H.scale.set(G * (1 + (1 - g) * .55), G * g, G * (1 + (1 - g) * .55)); this.kopf.stelle(); if (this.sitzt2) { const h = this.kopf2.wurzel; h.position.copy(H.position); h.quaternion.copy(H.quaternion); h.scale.copy(H.scale); this.kopf2.stelle(); }
    /* Arme */ for (const q of ['L', 'R']) {
      const sg = q === 'L' ? -1 : 1, S = V(sg * MASS.schulter[0], MASS.schulter[1] - .95 + atem * .008 * L + f.hals * .04, 0).applyMatrix4(R.matrix), T = q === 'L' ? V(f.lx, f.ly, f.lz) : V(f.rx, f.ry2, f.rz); if (geh) T.z += sg * .26 * Math.sin(P); T.x += R.position.x; T.y += f.hoehe * .7; this.ausweichen(T, mitte, M);
      const d = T.clone().sub(S); let l = d.length(), a = MASS.oa, b = MASS.ua; const voll = a + b; let dn = 1; if (l > voll) { dn = Math.min(this.dehn, l / voll); a *= dn; b *= dn; l = Math.min(l, voll * dn) * .9995; } if (l < .2) l = .2; d.normalize(); T.copy(S).addScaledVector(d, l); const c = (a * a - b * b + l * l) / (2 * l), h = Math.sqrt(Math.max(0, a * a - c * c)), po = q === 'L' ? this.poL : this.poR, n = po.clone().addScaledVector(d, -po.dot(d)); if (n.lengthSq() < 1e-5) n.set(sg, 0, -.5).addScaledVector(d, -d.x * sg + d.z * .5); n.normalize(); const el = S.clone().addScaledVector(d, c).addScaledVector(n, h), vorn = n.clone().negate(), O = k[HL['oa' + q]], U = k[HL['ua' + q]], HA = k[HL['ha' + q]];
      O.position.copy(S); richte(O.quaternion, el.clone().sub(S), vorn); const dq = 1 / Math.sqrt(dn); O.scale.set(dq, dn, dq); U.position.copy(el); const ud = T.clone().sub(el); richte(U.quaternion, ud, vorn); U.scale.copy(O.scale); HA.position.copy(el).addScaledVector(ud.normalize(), .28 * dn); HA.quaternion.copy(U.quaternion);
    }
    /* Beine: kurz und dick. Im Sitzen zeigen sie nach vorn und baumeln. */ for (const q of ['L', 'R']) { const sg = q === 'L' ? -1 : 1, S = V(sg * .235, .02, 0).applyEuler(B.rotation).add(B.position), ph = P + (sg > 0 ? PI : 0), T = V(sg * .24 * this.spur, .11 + geh * .13 * Math.max(0, Math.cos(ph)), geh * .24 * Math.sin(ph)); if (si > 0) T.lerp(S.clone().add(X.set(sg * .05, -.10 + .03 * Math.sin(t * 1.3 + s + sg), .62)), si); const d = T.clone().sub(S); let a = MASS.os, b = MASS.us, l = d.length(); const dn = kl(l / (a + b), .72, 1.12); if (l > a + b) { a *= dn; b *= dn; l = Math.min(l, (a + b) * .9995); } d.normalize(); const c = (a * a - b * b + l * l) / (2 * l), h = Math.min(.16, Math.sqrt(Math.max(0, a * a - c * c))), n = V(sg * .12, si * .5, 1); n.addScaledVector(d, -n.dot(d)).normalize(); const kn = S.clone().addScaledVector(d, c).addScaledVector(n, h), O = k[HL['os' + q]], U = k[HL['us' + q]], F = k[HL['fu' + q]]; O.position.copy(S); richte(O.quaternion, kn.clone().sub(S), n); U.position.copy(kn); richte(U.quaternion, T.clone().sub(kn), n); F.position.copy(T); F.rotation.set(geh * .5 * Math.max(0, -Math.sin(ph)) - si * .75, sg * .14, 0); }
    if (this.leib2 && this.leib2.wurzel.visible) { const n = this.leib2; n.wurzel.position.copy(W.position); n.wurzel.quaternion.copy(W.quaternion); n.wurzel.scale.copy(W.scale); n.kn.forEach((b, i) => { b.position.copy(k[i].position); b.quaternion.copy(k[i].quaternion); b.scale.copy(k[i].scale); }); }
  }
  /** Der Kopf ist groß: Hände dürfen nicht hinein */
  ausweichen(T, m, M) { const r = [.62 * M.kb * KG + .10, M.hoch + .10, .62 * .95 * KG + .10], d = T.clone().sub(m), e = Math.hypot(d.x / r[0], d.y / r[1], d.z / r[2]); if (e < 1 && e > .01) T.copy(m).addScaledVector(d, 1 / e); }
  /** Punkt auf dem Kopf im Maß des Häkelkörpers, für Hände: y über Kopfmitte, a = Winkel (0 vorn) */
  amKopf(y, a, ab = .06) { const h = (this.sitzt2 ? this.kopf2 : this.kopf).halb, q = Math.sqrt(Math.max(.04, 1 - (y / h.y) ** 2)), p = V(Math.sin(a) * (h.x * q + ab), y, Math.cos(a) * (h.z * q + ab)).applyQuaternion(this.kopfQ).add(this.kopfL); p.y -= this.f.hoehe.x * .7; p.x -= this.leib.kn[HL.brust].position.x; return p.toArray(); }
  /** Ort eines Knochens im Raum (Leib) */
  ort(n, v = V()) { this.w.updateWorldMatrix(true, true); return v.applyMatrix4(this.leib.kn[HL[n]].matrixWorld); }
  /** Mitte des Fäustlings im Raum */ handOrt(s, v = V(0, -.12, 0)) { return this.ort('ha' + s, v); }
  kopfOrt(v = V()) { return v.multiplyScalar(GROSS * this.gross).applyQuaternion(this.kopf.wurzel.quaternion).add(this.kopf.wurzel.position); }
  weg() { this.leib.weg(); this.kopf.weg(); if (this.leib2) this.leib2.weg(); if (this.kopf2) this.kopf2.weg(); }
}
