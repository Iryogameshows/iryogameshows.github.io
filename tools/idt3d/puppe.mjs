/* Eine Figur, die lebt: Gelenke, Federn, Gesicht, Leerlauf.

   Bewegt wird nur über Ziele (z), nie direkt: jedes Maß hängt an einer Feder und findet von
   überall dorthin. Eine Szene kann deshalb jederzeit abgebrochen werden, ohne dass etwas springt.
   Arme und Beine rechnen rückwärts: man sagt, wo die Hand ist, der Ellbogen findet sich. */
import * as THREE from 'three';
import { V, rauschen } from './bild.mjs'; import { K, KN, LANG, mass, sauber, schluessel } from './figur.mjs'; import { holz, lein, bildtex, M, Gr } from './stoff.mjs';
const PI = Math.PI, kl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, mi = (a, b, t) => a + (b - a) * t;
export class Feder { constructor(x = 0, k = 90, d = 0) { this.x = this.z = x; this.v = 0; this.k = k; this.d = d || 2 * Math.sqrt(k) * .82; } schritt(dt) { this.v += ((this.z - this.x) * this.k - this.v * this.d) * dt; this.x += this.v * dt; } setz(x) { this.x = this.z = x; this.v = 0; } }
/* Ruhiges Rauschen über die Zeit */
export const wehen = (t, s) => Math.sin(t * 1.0 + s * 7.1) * .5 + Math.sin(t * 2.17 + s * 3.7) * .3 + Math.sin(t * .43 + s * 11.3) * .4;

/* Ausgangswerte aller Maße. Winkel in Bogenmaß, Orte im Raum der Figur (Füße bei 0, 3,3 hoch) */
export const RUHE = { x: 0, y: 0, z: 0, ry: 0, hoehe: 0, hx: 0, hz: 0, hr: 0, tn: 0, tr: 0, td: 0, nick: 0, dreh: 0, roll: 0, hals: 0, maul: 0, lach: 0, breit: 0, lid: 0, braue: 0, zorn: 0, bx: 0, by: 0, kopfg: 1, bauch: 0,
  lx: -.52, ly: .93, lz: .10, lk: .5, lq: .45, rx: .52, ry2: .93, rz: .10, rk: .5, rq: .45, fl: 0, fr: 0, flz: 0, frz: 0 };
const WEICH = { x: 40, y: 60, z: 40, ry: 40, hoehe: 55, hx: 26, hz: 26, hr: 26, tn: 46, tr: 40, td: 46, nick: 80, dreh: 70, roll: 60, hals: 110, maul: 420, lach: 110, breit: 120, lid: 260, braue: 150, zorn: 120, bx: 900, by: 900, kopfg: 240, bauch: 60 };
/* Grundgesichter: [Lid, Braue hoch, Zorn, Lächeln] */
const LAUNE = [[0, .1, 0, .25], [-.15, -.25, .5, -.35], [.12, .5, -.3, .1], [-.25, .15, -.45, .5], [0, 0, .2, -.1]];
/** Handhaltung: [Beugung Finger, Beugung Zeigefinger, Daumen] */
export const GRIFF = { locker: [.45, .35, .1], offen: [.05, .02, -.25], faust: [1.35, 1.35, .6], zeig: [1.35, .02, .5], greif: [.95, .95, .45], stift: [.8, .7, .5], flach: [.0, .0, .1] };

let AUGEN = {}; const augentex = f => AUGEN[f] ||= bildtex(lein(512, 256, (q, w, h) => { let a = 7; const r = () => (a = a * 16807 % 2147483647) / 2147483647; q.fillStyle = '#ddd2b6'; q.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { q.fillStyle = `rgba(${r() < .5 ? '110,70,40' : '245,235,210'},.10)`; q.fillRect(r() * w, r() * h, 1 + r() * 6, 1); } const x = w * .25, y = h / 2, R = h * .142; q.strokeStyle = 'rgba(130,50,35,.13)'; q.lineWidth = 1; for (let i = 0; i < 9; i++) { const b = r() * 6.3; q.beginPath(); q.moveTo(x + Math.cos(b) * R * 2.2, y + Math.sin(b) * R * 1.8); q.quadraticCurveTo(x + Math.cos(b + .2) * R * 1.6, y + Math.sin(b + .2) * R * 1.4, x + Math.cos(b + .1) * R * 1.2, y + Math.sin(b + .1) * R * 1.2); q.stroke(); } const kr = (R2, c, ox = 0, oy = 0, ry = R2) => { q.fillStyle = c; q.beginPath(); q.ellipse(x + ox, y + oy, R2, ry, 0, 0, 7); q.fill(); }; kr(R * 1.07, '#1b120d'); kr(R * .9, f); for (let i = 0; i < 40; i++) { const b = i / 40 * 6.283; q.strokeStyle = i % 2 ? 'rgba(255,230,180,.28)' : 'rgba(0,0,0,.28)'; q.lineWidth = 1.4; q.beginPath(); q.moveTo(x + Math.cos(b) * R * .45, y + Math.sin(b) * R * .45); q.lineTo(x + Math.cos(b) * R * .86, y + Math.sin(b) * R * .86); q.stroke(); } kr(R * .52, '#0a0706'); kr(R * .20, 'rgba(250,242,220,.95)', -R * .36, -R * .40, R * .17); }));
let KUGEL = null; export const kugel = () => (KUGEL ||= new THREE.SphereGeometry(1, 32, 22)); let AUGM = {}; export const augmat = f => AUGM[f] ||= new THREE.MeshStandardMaterial({ map: augentex(f), roughness: .24, metalness: 0, envMapIntensity: 1.2 });
let LEER = null; const leer = () => { if (!LEER) { LEER = new THREE.BufferGeometry(); LEER.setAttribute('position', new THREE.BufferAttribute(new Float32Array(3), 3)); } return LEER; };

const X = V(), Y = V(), Z = V(), Q = new THREE.Quaternion(), MA = new THREE.Matrix4(), E = new THREE.Euler();
/** Knochen q so drehen, dass -y in Richtung d zeigt und z möglichst nach vorn (f). */
const richte = (q, d, f) => { Y.copy(d).negate().normalize(); Z.copy(f).addScaledVector(Y, -f.dot(Y)); if (Z.lengthSq() < 1e-6) Z.set(0, 0, 1).addScaledVector(Y, -Y.z); Z.normalize(); X.crossVectors(Y, Z); MA.makeBasis(X, Y, Z); return q.setFromRotationMatrix(MA); };

export class Puppe {
  constructor(sz) {
    this.sz = sz; const w = this.w = new THREE.Group(); sz.add(w); this.kn = KN.map(n => { const b = new THREE.Bone(); b.name = ''; return b; }); const k = this.kn, h = (e, ...l) => l.forEach(i => e.add(k[i])); w.add(k[K.becken], k[K.rumpf], k[K.kopf]); h(k[K.kopf], K.kiefer, K.mundL, K.mundR, K.lidOL, K.lidOR, K.lidUL, K.lidUR, K.braueL, K.braueR, K.zopf);
    h(w, K.oaL, K.uaL, K.haL, K.oaR, K.uaR, K.haR, K.osL, K.usL, K.fuL, K.osR, K.usR, K.fuR); h(k[K.haL], K.fL1, K.zL1, K.dL); k[K.fL1].add(k[K.fL2]); k[K.zL1].add(k[K.zL2]); h(k[K.haR], K.fR1, K.zR1, K.dR); k[K.fR1].add(k[K.fR2]); k[K.zR1].add(k[K.zR2]);
    this.inv = KN.map(() => new THREE.Matrix4()); for (const s of ['L', 'R']) { const f = (a, b, y1, y2) => { k[K[a]].position.set(0, y1, 0); this.inv[K[a]].makeTranslation(0, -y1, 0); k[K[b]].position.set(0, y2 - y1, 0); this.inv[K[b]].makeTranslation(0, -y2, 0); }; f('f' + s + '1', 'f' + s + '2', -.19, -.292); f('z' + s + '1', 'z' + s + '2', -.19, -.292); const x = s === 'L' ? .07 : -.07; k[K['d' + s]].position.set(x, -.06, .01); this.inv[K['d' + s]].makeTranslation(-x, .06, -.01); }
    this.skelett = new THREE.Skeleton(k, this.inv); this.mat = holz(); this.netze = [0, 1, 2, 3, 4].map(() => { const m = new THREE.SkinnedMesh(leer(), this.mat); m.bindMode = 'detached'; m.bind(this.skelett, new THREE.Matrix4()); m.frustumCulled = false; m.castShadow = m.receiveShadow = true; m.visible = false; sz.add(m); return m; });
    this.augen = [0, 1].map(() => { const m = new THREE.Mesh(kugel(), augmat('#5d6b4a')); m.castShadow = false; m.receiveShadow = true; k[K.kopf].add(m); return m; });
    this.f = {}; for (const n in RUHE) this.f[n] = new Feder(RUHE[n], WEICH[n] || 70); this.griffL = GRIFF.locker.map(v => new Feder(v, 160)); this.griffR = GRIFF.locker.map(v => new Feder(v, 160)); this.haarF = [new Feder(0, 120, 5), new Feder(0, 120, 5)];
    this.eL = V(-.7, -.2, -1); this.eR = V(.7, -.2, -1); this.poL = this.eL.clone(); this.poR = this.eR.clone(); this.hqL = new THREE.Quaternion(); this.hqR = new THREE.Quaternion(); this.hzL = new THREE.Quaternion(); this.hzR = new THREE.Quaternion(); this.hwL = new Feder(0, 90); this.hwR = new Feder(0, 90);
    this.t = Math.random() * 60; this.s = Math.random() * 90; this.lidT = 1 + Math.random() * 3; this.blinz = 0; this.blickT = 0; this.leben = 1; this.gehen = 0; this.schrittP = 0; this.da = false; this.sichtbar = true; this.reden = 0; this.mund = 0; this.spur = 1; this.blickZ = null;
  }
  /** Aussehen setzen. leib und kopf dürfen von verschiedenen Leuten sein (Fälscher in fremder Kleidung). */
  kleide(fig, geos) { this.fig = fig; this.leibMass = mass(fig); this.setzKopf(fig, geos); for (const i of [3, 4]) { this.netze[i].geometry = geos[i] || leer(); this.netze[i].userData.da = !!geos[i]; } const o = this.leibMass, z = o.z; this.mat.userData.U.uVer.value.set(2 + z(30) * 9, 2 + z(31) * 9, 2 + z(32) * 9); this.w.scale.setScalar(o.gross); this.da = true; this.zeig(this.sichtbar); return this; }
  setzKopf(fig, geos) {
    const o = this.o = mass(fig), g = o.gelenk, k = this.kn; for (const i of [0, 1, 2]) { this.netze[i].geometry = geos[i] || leer(); this.netze[i].userData.da = !!geos[i]; } const in_ = (n, p) => { this.inv[K[n]].makeTranslation(-p[0], -p[1], -p[2]); if (n !== 'kopf') k[K[n]].position.set(p[0] - g.kopf[0], p[1] - g.kopf[1], p[2] - g.kopf[2]); this[n + '0'] = k[K[n]].position.clone(); };
    for (const n of ['kopf', 'kiefer', 'mundL', 'mundR', 'braueL', 'braueR', 'zopf']) in_(n, g[n]); ['L', 'R'].forEach((s, i) => { const p = g['auge' + s]; for (const n of ['lidO', 'lidU']) k[K[n + s]].position.set(p[0] - g.kopf[0], p[1] - g.kopf[1], p[2] - g.kopf[2]); const a = this.augen[i]; a.position.copy(k[K['lidO' + s]].position); a.scale.setScalar(o.ar); a.material = augmat(o.iris); }); this.laune = LAUNE[o.laune]; this.zeig(this.sichtbar);
  }
  zeig(an) { this.sichtbar = an; const a = an && this.da; this.netze.forEach(m => { m.visible = a && !!m.userData.da; }); this.w.visible = a; }
  /** Ziele setzen */
  z(o) { for (const n in o) if (this.f[n]) this.f[n].z = o[n]; return this; }
  setz(o) { for (const n in o) if (this.f[n]) this.f[n].setz(o[n]); return this; }
  stoss(o) { for (const n in o) if (this.f[n]) this.f[n].v += o[n]; return this; }
  ruhe(ohne = []) { for (const n in RUHE) if (!ohne.includes(n) && !['x', 'y', 'z', 'ry'].includes(n)) this.f[n].z = RUHE[n]; this.griff('L', 'locker').griff('R', 'locker'); this.hwL.z = this.hwR.z = 0; this.poL.copy(this.eL); this.poR.copy(this.eR); this.blickZ = null; this.reden = 0; return this; }
  griff(s, n) { const g = GRIFF[n] || n, F = this['griff' + s]; g.forEach((v, i) => { F[i].z = v; }); return this; }
  /** Hand s an den Ort p; pol = wohin der Ellbogen zeigt; rot = Drehung der Hand im Raum der Figur (sonst folgt sie dem Unterarm) */
  hand(s, p, { pol = null, rot = null, griff = null, quer = 0 } = {}) { const L = s === 'L'; this.z(L ? { lx: p[0], ly: p[1], lz: p[2] } : { rx: p[0], ry2: p[1], rz: p[2] }); (L ? this.poL : this.poR).copy(pol ? V(...pol) : L ? this.eL : this.eR); if (rot) { this['hz' + s].setFromEuler(E.set(...rot)); if (quer) this['hz' + s].multiply(Q.setFromAxisAngle(V(0, 1, 0), quer * PI / 2)); this['hw' + s].z = 1; } else this['hw' + s].z = 0; if (griff) this.griff(s, griff); return this; }
  /** alles sofort an sein Ziel */
  sofort() { for (const n in this.f) { const f = this.f[n]; f.x = f.z; f.v = 0; } for (const F of [...this.griffL, ...this.griffR, this.hwL, this.hwR]) { F.x = F.z; F.v = 0; } this.hqL.copy(this.hzL); this.hqR.copy(this.hzR); return this; }
  schritt(dt) {
    this.t += dt; const f = this.f; for (const n in f) f[n].schritt(dt); for (const F of [...this.griffL, ...this.griffR, this.hwL, this.hwR]) F.schritt(dt); const q = 1 - Math.exp(-dt * 14); this.hqL.slerp(this.hzL, q); this.hqR.slerp(this.hzR, q);
    this.haarF[0].v += (-f.x.v * 1.2 - f.roll.v * 1.4 - f.dreh.v * .9) * dt * 9; this.haarF[1].v += (-f.nick.v * 1.4 - f.hoehe.v * 2.4 - f.y.v * 2.6) * dt * 9; this.haarF.forEach(h => h.schritt(dt));
    /* Blinzeln und Blicke sind Zufall. Beide Doppelgänger würfeln unabhängig, aber mit denselben Würfeln. */
    this.lidT -= dt; if (this.lidT < 0) { this.blinz = 1; this.lidT = 1.6 + Math.random() * 4 + (Math.random() < .2 ? -1.3 : 0); } this.blinz = Math.max(0, this.blinz - dt * 6.5);
    if (this.leben > 0 && !this.blickZ) { this.blickT -= dt; if (this.blickT < 0) { this.blickT = .7 + Math.random() * 2.4; const r = Math.random(); f.bx.z = r < .4 ? 0 : (Math.random() - .5) * 1.0 * this.leben; f.by.z = (Math.random() - .5) * .3 * this.leben; if (Math.random() < .5) f.dreh.z = this.kopfD = (this.dreh0 || 0) + f.bx.z * .55; if (Math.random() < .28) { this.gew = (Math.random() - .5) * .16 * this.leben; } } }
    if (this.gew !== undefined) { f.hx.z = this.gew; f.hr.z = -this.gew * .5; f.tr.z = this.gew * .55; }
    if (this.reden > 0) { this.reden -= dt; this.silbe = (this.silbe || 0) - dt; if (this.silbe < 0) { this.silbe = .07 + Math.random() * .11; f.maul.z = Math.random() < .22 ? .03 : .25 + Math.random() * .6; f.breit.z = Math.random() * .8 - .4; } if (this.reden <= 0) { f.maul.z = 0; f.breit.z = 0; } }
    if (this.gehen > 0) this.schrittP += dt * this.gehen;
  }
  stelle() {
    if (!this.w.visible) return; const f = Object.fromEntries(Object.entries(this.f).map(([n, q]) => [n, q.x])), k = this.kn, t = this.t, s = this.s, L = this.leben, o = this.o, lb = this.leibMass, br = lb.breit2; this.w.position.set(f.x, f.y, f.z); this.w.rotation.y = f.ry;
    const atem = Math.sin(t * 1.55 + s) * .5 + .5, geh = this.gehen > 0 ? 1 : 0, P = this.schrittP * PI * 2;
    /* Becken und Rumpf */ const B = k[K.becken], R = k[K.rumpf]; B.position.set(f.hx + wehen(t * .5, s) * .012 * L, 1.19 + f.hoehe - Math.abs(f.hx) * .16 + geh * .035 * Math.abs(Math.sin(P)), f.hz); B.rotation.set(0, geh * .12 * Math.sin(P), f.hr + geh * .05 * Math.sin(P));
    R.position.copy(B.position).add(V(-Math.sin(f.hr) * .08, .08, 0)); R.rotation.set(f.tn + wehen(t * .7, s + 3) * .012 * L - atem * .018 * L, f.td - geh * .10 * Math.sin(P), f.tr + wehen(t * .6, s + 5) * .012 * L, 'YXZ'); const bl = 1 + .012 * atem * L; R.scale.set(1 + (bl - 1) * .5 + f.bauch * .06, 1 + f.hals * .02, bl + f.bauch * .10); R.updateMatrix();
    /* Kopf */ const H = k[K.kopf]; H.position.set(0, LANG.nacken + f.hals * .06 + atem * .006 * L, -.02 + f.hals * .0).applyMatrix4(R.matrix); H.quaternion.copy(R.quaternion).slerp(Q.identity(), .45); E.set(f.nick + wehen(t * .8, s + 1) * .022 * L, f.dreh + wehen(t * .55, s + 9) * .030 * L, f.roll + wehen(t * .5, s + 13) * .02 * L, 'YXZ'); H.quaternion.multiply(Q.setFromEuler(E)); const g = f.kopfg; H.scale.set(1 + (1 - g) * .6, g, 1 + (1 - g) * .6);
    /* Gesicht */ const la = this.laune, lach = kl(f.lach + la[3] * .35 * (1 - Math.abs(kl(f.lach, -1, 1))), -1.2, 1.4), lid = f.lid + la[0] * .12 * L, brH = f.braue + la[1] * .3 * L, zo = f.zorn + la[2] * .35 * L; k[K.kiefer].rotation.x = Math.max(0, f.maul) * .40; k[K.kiefer].position.y = this.kiefer0.y - Math.max(0, f.maul) * .012;
    for (const [n, sg] of [['mundL', -1], ['mundR', 1]]) k[K[n]].position.set(this[n + '0'].x + sg * (.020 * Math.max(0, lach) + .022 * f.breit), this[n + '0'].y + .042 * lach - .030 * Math.max(0, f.maul), this[n + '0'].z - .012 * Math.max(0, lach));
    const bz = this.blinz > 0 ? Math.sin(Math.min(1, this.blinz) * PI) : 0, auf = kl(o.auf + lid * .55 + brH * .08, -.12, 1.0), un = kl(o.unten - Math.max(0, lach) * .16 + lid * .12, 0, .8), oben = mi(auf - f.by * .35, -.14, Math.min(1, bz * 1.25)); for (const [q, sg] of [['L', -1], ['R', 1]]) { k[K['lidO' + q]].rotation.set(-oben, 0, sg * (zo * -.20)); k[K['lidU' + q]].rotation.set(un - bz * .1, 0, 0); const b = k[K['braue' + q]], b0 = this['braue' + q + '0']; b.position.set(b0.x + sg * -.012 * Math.max(0, zo), b0.y + .058 * brH - .026 * Math.max(0, zo) - bz * .006, b0.z + .006); b.rotation.z = sg * zo * .42 * 1; }
    this.augen.forEach(a => a.rotation.set(-f.by * .9, f.bx, 0, 'YXZ')); k[K.zopf].rotation.set(this.haarF[1].x * .16, 0, this.haarF[0].x * .16);
    /* Arme */ for (const q of ['L', 'R']) {
      const sg = q === 'L' ? -1 : 1, S = V(sg * LANG.schulter[0] * br, LANG.schulter[1] + atem * .008 * L + f.hals * .05, LANG.schulter[2]).applyMatrix4(R.matrix), T = q === 'L' ? V(f.lx, f.ly, f.lz) : V(f.rx, f.ry2, f.rz); if (geh) T.z += sg * .22 * Math.sin(P); T.x += (R.position.x) * .8; T.y += f.hoehe * .85 + (B.position.y - 1.19 - f.hoehe) * .8; const d = T.clone().sub(S), a = LANG.oa, b = LANG.ua; let l = d.length(); const m = (a + b) * .998; if (l > m) { d.multiplyScalar(m / l); l = m; T.copy(S).add(d); } if (l < .18) l = .18; d.normalize(); const c = (a * a - b * b + l * l) / (2 * l), h = Math.sqrt(Math.max(0, a * a - c * c)), po = q === 'L' ? this.poL : this.poR, n = po.clone().addScaledVector(d, -po.dot(d)).normalize(), el = S.clone().addScaledVector(d, c).addScaledVector(n, h), vorn = n.clone().negate();
      const O = k[K['oa' + q]], U = k[K['ua' + q]], HA = k[K['ha' + q]]; O.position.copy(S); richte(O.quaternion, el.clone().sub(S), vorn); U.position.copy(el); richte(U.quaternion, T.clone().sub(el), vorn); HA.position.copy(T).addScaledVector(T.clone().sub(el).normalize(), .02); /* frei hängende Hand: Handfläche zum Körper */ HA.quaternion.copy(U.quaternion).multiply(Q.setFromAxisAngle(V(0, 1, 0), sg * -1.35 * f[q === 'L' ? 'lq' : 'rq'] / .45)); const w = this['hw' + q].x; if (w > .001) HA.quaternion.slerp(this['hq' + q], kl(w));
      const gr = this['griff' + q].map(v => v.x); k[K['f' + q + '1']].rotation.x = -gr[0] * .95; k[K['f' + q + '2']].rotation.x = -gr[0] * 1.05; k[K['z' + q + '1']].rotation.x = -gr[1] * .95; k[K['z' + q + '2']].rotation.x = -gr[1] * 1.05; k[K['d' + q]].rotation.set(-gr[2] * .5, 0, -sg * -gr[2] * .9);
    }
    /* Beine */ for (const q of ['L', 'R']) { const sg = q === 'L' ? -1 : 1, S = V(sg * LANG.huefte[0], LANG.huefte[1], 0).applyEuler(B.rotation).add(B.position), ph = P + (sg > 0 ? PI : 0), T = V(sg * .175 * this.spur, .13 + (q === 'L' ? f.fl : f.fr) + geh * .13 * Math.max(0, Math.cos(ph)), .02 + (q === 'L' ? f.flz : f.frz) + geh * .26 * Math.sin(ph)), d = T.clone().sub(S), a = LANG.os, b = LANG.us; let l = d.length(); const m = (a + b) * .999; if (l > m) { d.multiplyScalar(m / l); l = m; T.copy(S).add(d); } d.normalize(); const c = (a * a - b * b + l * l) / (2 * l), h = Math.sqrt(Math.max(0, a * a - c * c)), n = V(sg * .18, 0, 1); n.addScaledVector(d, -n.dot(d)).normalize(); const kn = S.clone().addScaledVector(d, c).addScaledVector(n, h), O = k[K['os' + q]], U = k[K['us' + q]], F = k[K['fu' + q]]; O.position.copy(S); richte(O.quaternion, kn.clone().sub(S), n); U.position.copy(kn); richte(U.quaternion, T.clone().sub(kn), n); F.position.copy(T); F.rotation.set(geh * .5 * Math.max(0, -Math.sin(ph)), sg * .24, 0); }
  }
  /** Ort eines Knochens im Raum */
  ort(n, v = V()) { this.w.updateWorldMatrix(true, true); return v.applyMatrix4(this.kn[K[n]].matrixWorld); }
  /** Mitte des Kopfes im Raum, für Kamera und Namensschilder */
  kopfOrt(v = V(0, 0, 0)) { const g = this.o ? this.o.gelenk.kopf : [0, -.54, -.05]; return this.ort('kopf', V(v.x - g[0], v.y - g[1], v.z - g[2])); }
  weg() { this.netze.forEach(m => this.sz.remove(m)); this.sz.remove(this.w); this.mat.dispose(); this.skelett.dispose(); }
}
