/* Das Intro der Jury: eine Minute Film auf der Kellerbuehne, erklaert die Regeln und endet auf dem Titel.
   Erzaehlt wird aus dem Off (Text und Zeiten in introtext.mjs). Die Puppen antworten nur in den Pausen,
   nie unter der Stimme. Vor jedem Witz steht Stille: die Musik bricht ab, nicht die Stimme.

   Neue Dinge aus demselben Geruempel: Handy aus Pappe am Besenstiel, Herzen am Stiel, Titel aus dreizehn
   Schildern an Schnueren. Sie werden mit der Buehne gebaut, damit im Film nichts nachgeladen wird. */
import * as THREE from 'three';
import { V, PI, hash, misch, klemm, rausch, Feder, leinwand, tex, mesh, faden, stoffe, pappe, tapser, verform, MARKER } from './szene.mjs';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { TEXT, DAUER } from './introtext.mjs';
const SATZ = 'Käsekuchen klaut keiner.';
const SCHILDER = [ // Zeichen, Mitte x, Mitte y, Breite, Hoehe, Grund, Farbe
  ['D', -3.35, 3.72, .62, .78, '#D9C48E', '#1B1613'], ['I', -2.78, 3.66, .44, .8, '#E9E2CE', '#7A160C'], ['E', -2.2, 3.74, .6, .76, '#5B7A62', '#F2EBD6'],
  ['J', -1.05, 3.62, .92, 1.14, '#A8281C', '#F6EDD6'], ['U', -.02, 3.7, .96, 1.1, '#E9E2CE', '#1B1613'], ['R', 1.02, 3.6, .94, 1.16, '#D7A93C', '#1B1613'], ['Y', 2.06, 3.68, .98, 1.12, '#2C4A5E', '#F2EBD6'],
  ['S', -2.95, 2.3, 1.1, 1.4, '#E9E2CE', '#A8281C'], ['P', -1.78, 2.22, 1.06, 1.44, '#5B7A62', '#F6EDD6'], ['I', -.8, 2.32, .72, 1.4, '#D7A93C', '#1B1613'], ['N', .2, 2.2, 1.12, 1.42, '#A8281C', '#F6EDD6'], ['N', 1.4, 2.3, 1.1, 1.38, '#D9C48E', '#2C4A5E'], ['T', 2.55, 2.24, 1.08, 1.44, '#23262B', '#E9C868'],
];

class Requisiten {
  constructor(b) {
    const s = stoffe(), sz = b.sz; this.b = b; const kante = new THREE.MeshStandardMaterial({ color: '#8A6A45', roughness: 1 });
    // ── Titelschilder: Pappe, Papier und Blech, von Hand geschnitten und bepinselt ──
    this.schilder = SCHILDER.map(([z, x, y, w, h, grund, farbe], i) => { const g = new THREE.Group(), ecke = (a, c, n) => new THREE.Vector2(a * w / 2 + (hash(n + i * 9) - .5) * .09, c * h / 2 + (hash(n + i * 9 + 4) - .5) * .09), form = new THREE.Shape([ecke(-1, -1, 1), ecke(1, -1, 2), ecke(1, 1, 3), ecke(-1, 1, 4)]);
      const W = 320, H = Math.round(320 * h / w), c = leinwand(W, H, (q) => { q.fillStyle = grund; q.fillRect(0, 0, W, H); for (let k = 0; k < 420; k++) { q.fillStyle = `rgba(${k % 2 ? '255,245,215' : '60,40,18'},${hash(k + i * 3) * .1})`; q.fillRect(hash(k * 1.7 + i) * W, hash(k * 3.1 + i) * H, 2 + hash(k) * 16, 1.6); } tapser(q, W, H, 5, i * 7); q.strokeStyle = 'rgba(30,18,8,.35)'; q.lineWidth = 7; q.strokeRect(5, 5, W - 10, H - 10); q.save(); q.translate(W / 2, H / 2); q.rotate((hash(i + 60) - .5) * .12); q.fillStyle = farbe; q.textAlign = 'center'; q.textBaseline = 'middle'; const px = Math.min(H * .98, W * 1.2); q.font = `400 ${px}px ${MARKER}`; q.fillText(z, 0, H * .04, W * .86); q.globalAlpha = .55; q.fillText(z, 2.5, H * .04 + 1.5, W * .86); q.restore(); });
      const t = tex(c); t.repeat.set(1 / w, 1 / h); t.offset.set(.5, .5); const vorn = new THREE.MeshPhysicalMaterial({ map: t, roughness: i % 3 === 2 ? .45 : .9, clearcoat: i % 3 === 2 ? .3 : 0 }); g.add(mesh(new THREE.ExtrudeGeometry(form, { depth: .045, bevelEnabled: false }), [vorn, kante])); [-.3, .3].forEach((q, k) => g.add(mesh(faden([V(q * w, h * .42, .03), V(q * w * .9, 2, .02), V(q * w * .8 + (k ? .02 : -.02), 6, 0)], .011, 10, 5), s.garn('#B9A57C')))); g.visible = false; sz.add(g); return { g, x, y0: y, z: 2.35 + (i % 2) * .09, y: new Feder(6, 95, 8.5), rz: new Feder(0, 34, 2.3), ry: new Feder(0, 26, 3.2) }; });
    // ── Handy: Karton, Kronkorken als Tasten, Bildschirm aus Butterbrotpapier, am Besenstiel ──
    { const g = this.handy = new THREE.Group(), brett = pappe(512, 1024), q = brett.getContext('2d'); q.strokeStyle = '#17120D'; q.lineWidth = 26; q.strokeRect(20, 20, 472, 984); tapser(q, 512, 1024, 9, 71); g.add(mesh(new RoundedBoxGeometry(1.52, 2.9, .2, 5, .09), new THREE.MeshPhysicalMaterial({ color: '#2B2622', roughness: .8 }), 0, 0, -.02)); g.add(mesh(new RoundedBoxGeometry(1.44, 2.82, .06, 4, .03), new THREE.MeshPhysicalMaterial({ map: tex(brett), roughness: .95 }), 0, 0, .085));
      this.schirmC = leinwand(640, 1080); this.schirmT = tex(this.schirmC); g.add(mesh(verform(new THREE.PlaneGeometry(1.2, 2.02, 24, 30), v => { v.z = .012 * Math.sin(v.x * 5 + v.y * 3) + .008 * Math.sin(v.y * 9); }), new THREE.MeshPhysicalMaterial({ map: this.schirmT, roughness: .75, emissive: '#FFFFFF', emissiveMap: this.schirmT, emissiveIntensity: .16 }), 0, .16, .135));
      [-.38, 0, .38].forEach((x, i) => { const k = mesh(verform(new THREE.CylinderGeometry(.13, .15, .05, 42), v => { const a = Math.atan2(v.z, v.x), f = 1 + (v.y < 0 ? .05 * Math.cos(a * 21) : 0); v.x *= f; v.z *= f; }).rotateX(PI / 2), i === 1 ? new THREE.MeshPhysicalMaterial({ color: '#A8281C', roughness: .35, clearcoat: .5 }) : s.blech, x, -1.16, .14); k.rotation.z = i; g.add(k); }); g.add(mesh(new THREE.CylinderGeometry(.055, .055, 5, 16), s.loeffel, .1, -3.8, -.08)); g.add(mesh(faden([V(.55, 1.4, 0), V(.6, 1.75, .02), V(.52, 2.05, 0)], .03, 14, 8), s.draht)); g.visible = false; sz.add(g); this.hy = new Feder(-5.2, 70, 10); this.hrz = new Feder(0, 40, 3); this.tippe(''); }
    // ── Namenskarten zum Auftritt: Wellpappe am Stiel, Name und was man ueber sie wissen muss ──
    this.karten = [['Richter Kroko', 'hat immer recht, meistens Hunger', '#5B7A62', -1.5], ['Oma Gerda', 'hört nur, was sie hören will', '#A8281C', 1.18], ['König Kurt', 'hat die Krone selbst gebastelt', '#2C4A5E', 1.5]].map(([name, zeile, farbe, x], i) => { const g = new THREE.Group(), W = 1024, H = 384, w = 2.05, h = .77, c = leinwand(W, H, q => { q.drawImage(pappe(W, H), 0, 0); tapser(q, W, H, 10, 90 + i * 5); q.fillStyle = farbe; q.save(); q.translate(W / 2, 128); q.rotate(-.012); q.fillRect(-470, -92, 940, 176); q.fillStyle = '#F6EDD6'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.font = `400 136px ${MARKER}`; q.fillText(name, 0, 4, 880); q.restore(); q.fillStyle = '#120E0A'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.font = `400 76px ${MARKER}`; q.fillText(zeile, W / 2, 296, W - 60); }), ecke = (a, d, n) => new THREE.Vector2(a * w / 2 + (hash(n + i * 7) - .5) * .06, d * h / 2 + (hash(n + i * 7 + 3) - .5) * .06), t = tex(c); t.repeat.set(1 / w, 1 / h); t.offset.set(.5, .5); g.add(mesh(new THREE.ExtrudeGeometry(new THREE.Shape([ecke(-1, -1, 1), ecke(1, -1, 2), ecke(1, 1, 3), ecke(-1, 1, 4)]), { depth: .04, bevelEnabled: false }), [new THREE.MeshPhysicalMaterial({ map: t, roughness: .93 }), kante])); g.add(mesh(new THREE.CylinderGeometry(.03, .03, 2.4, 10), s.loeffel, .1, -1.4, -.02)); g.visible = false; sz.add(g); return { g, x, y: new Feder(-2.4, 110, 10), rz: new Feder(0, 60, 4) }; });
    // ── Herzen am Stiel, das Publikum haelt sie hoch ──
    { const f = new THREE.Shape(); f.moveTo(0, -.36); f.bezierCurveTo(-.62, .06, -.42, .5, 0, .2); f.bezierCurveTo(.42, .5, .62, .06, 0, -.36); const geo = new THREE.ExtrudeGeometry(f, { depth: .06, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, bevelSegments: 2, curveSegments: 14 }); this.herzen = [-3.25, -2.2, -1.15, -.05, 1.0, 2.1, 3.2].map((x, i) => { const g = new THREE.Group(); g.add(mesh(geo, s.filz(['#D8402F', '#E46A54', '#C22F3A', '#E46A54', '#D8402F', '#CE4A55', '#E46A54'][i]))); g.add(mesh(new THREE.CylinderGeometry(.028, .028, 3.4, 10), s.loeffel, 0, -1.9, .02)); g.scale.setScalar(.82 + hash(i) * .3); g.visible = false; sz.add(g); return { g, x, i, y: new Feder(-3.4, 90, 9), auf: .28 + hash(i + 3) * .42 }; }); }
  }
  karte(i, an = true) { const k = this.karten[i]; if (an) { k.g.visible = true; k.y.x = -2.2; k.y.z = 0; k.rz.v = i % 2 ? -7 : 7; } else k.y.z = -2.4; }
  /** Bildschirm des Handys mit dem bisher getippten Text. */
  tippe(text, fertig = false) {
    const g = this.schirmC.getContext('2d'), W = 640, H = 1080; g.fillStyle = '#EFE7D2'; g.fillRect(0, 0, W, H); for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(120,92,50,${hash(i + 2) * .07})`; g.fillRect(hash(i * 1.9) * W, hash(i * 3.7) * H, 6 + hash(i) * 40, 2); } g.fillStyle = '#7A160C'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `400 66px ${MARKER}`; g.fillText('Was ist passiert?', W / 2, 92, W - 60); g.strokeStyle = '#1B1613'; g.lineWidth = 8; g.strokeRect(44, 170, W - 88, 560);
    g.fillStyle = '#12100E'; g.textAlign = 'left'; g.font = `400 104px ${MARKER}`; const z = ['']; text.split(' ').forEach(w => { const l = z[z.length - 1], n = l ? l + ' ' + w : w; if (g.measureText(n).width > W - 150) z.push(w); else z[z.length - 1] = n; }); z.forEach((l, i) => g.fillText(l, 76, 262 + i * 122, W - 140)); if (!fertig) g.fillRect(84 + Math.min(W - 160, g.measureText(z[z.length - 1]).width), 214 + (z.length - 1) * 122, 9, 96);
    g.fillStyle = fertig ? '#5B7A62' : '#1B1613'; g.fillRect(90, 810, W - 180, 150); g.fillStyle = '#F6EDD6'; g.textAlign = 'center'; g.font = `400 72px ${MARKER}`; g.fillText(fertig ? 'Abgeschickt!' : 'Abschicken', W / 2, 890, W - 210); this.schirmT.needsUpdate = true;
  }
  handyHer(y = 1.42) { this.handy.visible = true; this.hy.z = y; this.hrz.v = 1.4; }
  handyWeg() { this.hy.z = -5.2; }
  herzenHoch(an) { this.herzen.forEach(h => { if (an) h.g.visible = true; h.y.z = an ? h.auf : -3.4; }); }
  schild(i, x = 0) { const s = this.schilder[i]; s.g.visible = true; s.y.x = 5.4; s.y.v = -9; s.y.z = 0; s.rz.v = (hash(i + 20) - .5) * 5; s.ry.x = x; }
  /** Fertiger Titel ohne Szene. */
  titel() { this.schilder.forEach(s => { s.g.visible = true; s.y.x = s.y.z = s.y.v = 0; }); }
  raeume() { this.karten.forEach((_, i) => this.karte(i, false)); this.schilder.forEach(s => { s.y.z = 6; }); this.handyWeg(); this.herzenHoch(false); }
  schritt(dt) { this.hy.schritt(dt); this.hrz.schritt(dt); if (this.hy.z < -5 && this.hy.x < -5) this.handy.visible = false; this.karten.forEach(k => { if (!k.g.visible) return; k.y.schritt(dt); k.rz.schritt(dt); if (k.y.z < -2 && k.y.x < -2) k.g.visible = false; }); this.schilder.forEach(s => { if (!s.g.visible) return; s.y.schritt(dt); s.rz.v += s.y.v * dt * .25 * (s.x < 0 ? 1 : -1); s.rz.schritt(dt); s.ry.schritt(dt); if (s.y.z > 5 && s.y.x > 5.5) s.g.visible = false; }); this.herzen.forEach(h => { if (!h.g.visible) return; h.y.schritt(dt); if (h.y.z < -3 && h.y.x < -3.2) h.g.visible = false; }); }
  stelle(t) {
    this.handy.position.set(.12, this.hy.x + (rausch(t * .8, 2) - .5) * .05, 2.75); this.handy.rotation.set(-.04, .05 + (rausch(t * .5, 6) - .5) * .06, -.03 + this.hrz.x * .1);
    this.schilder.forEach((s, i) => { if (!s.g.visible) return; s.g.position.set(s.x, s.y0 + s.y.x, s.z); /* dreht sich um die Schnuere, schwingt um den Aufhaengepunkt */ s.g.rotation.set(0, s.ry.x + (rausch(t * .4, i) - .5) * .1, (hash(i + 40) - .5) * .07 + s.rz.x * .12 + (rausch(t * .3, i + 9) - .5) * .02); });
    this.karten.forEach((k, i) => { if (!k.g.visible) return; k.g.position.set(k.x, .36 + k.y.x, 1.72); k.g.rotation.set(-.05, 0, [.035, -.03, .025][i] + k.rz.x * .05 + (rausch(t * .6, i + 30) - .5) * .02); });
    this.herzen.forEach(({ g, x, i, y }) => { if (!g.visible) return; const w = t * (6.2 + hash(i) * 1.6) + i * 1.9; g.position.set(x * 1.12 + Math.sin(w * .5) * .05, y.x + Math.abs(Math.sin(w * .5)) * .2 - .1, 2.1 + (i % 2) * .2); g.rotation.set(0, Math.sin(w * .25 + i) * .3, Math.sin(w * .5 + i) * .16); });
  }
}

/* ── Musik: verstimmtes Klavier, Kamm und Dosen, ohne Trommel. 120 Schlaege, ein Takt = 2 s ── */
const AKKORD = { d: [38, 33, [57, 62, 65]], g: [43, 38, [58, 62, 67]], a: [45, 40, [57, 61, 67]], b: [46, 41, [58, 62, 65]] };
const LIED = { d: [[0, 74, .5], [.5, 77, .5], [1, 81, .9], [2, 80, .5], [2.5, 81, .5], [3, 77, .9]], g: [[0, 79, .5], [.5, 82, .5], [1, 79, .4], [1.5, 77, .4], [2, 74, 1.4]], a: [[0, 76, .5], [.5, 79, .5], [1, 82, .9], [2, 81, .4], [2.5, 79, .4], [3, 76, .4], [3.5, 73, .4]], b: [[0, 74, .5], [1, 77, .4], [1.5, 77, .4], [2, 82, .9], [3, 81, .8]], e: [[0, 74, .5], [1, 73, .5], [2, 74, 1.2]] };
/** Takte ab t. lied: Kamm spielt mit; leise: nur Bass und ab und zu ein Akkord (Schleichen). */
function kapelle(s, t, folge, { lied = true, leise = false, g = .5 } = {}) { [...folge].forEach((k, i) => { const [tief, tief2, akk] = AKKORD[k === 'e' ? 'd' : k], klavier = leise ? [[0, tief, .5], [1.5, tief + 12, .3], [2, tief2, .5], [3, tief + 11, .3], [3.5, tief + 12, .3]] : [[0, tief, .5], [1, akk, .22], [2, tief2, .5], [3, akk, .22]]; s.L(t + i * 2, 'noten', null, { bpm: 120, g, klavier, dose: leise ? [[1, 1500, .05], [3, 1500, .05]] : [[1, 760, .07], [3, 760, .07], [3.5, 980, .05]], kamm: lied ? LIED[k] : [] }); }); }

export function einbauen(Spiel, { TOTALE, NAH, RUHE, HALTEN }) {
  const TITEL = { p: [.35, 1.95, 17.4], z: [-.05, 2.18, 0], scharf: [-.2, 2.8, 2.3], f: 20.6, blende: 2.6 }, MITTE = { p: [.4, 1.5, 13.2], z: [.05, 1.72, 0], f: 19.5, blende: 2.2 };
  Spiel.prototype.intro = true; Spiel.INTRO = { TEXT, DAUER }; Spiel.prototype.introBauen = function () { const b = this.b; this.req = new Requisiten(b); b.mehr = { schritt: dt => this.req.schritt(dt), stelle: t => this.req.stelle(t) }; b.verraumen(); };
  /** Fertiges Schlussbild: Beamer mitten im Film neu geladen. */
  Spiel.prototype.introEnde = function () { const b = this.b; b.auf.x = b.auf.z = 1; b.kam = [{ t: b.t, ...TITEL }]; this.ruhe(); b.puppen.forEach(p => { p.p.y.x = 0; }); this.tafelHoch(); this.req.titel(); this.los(.5); };
  Spiel.prototype.p_intro = function (s) {
    if (s.start && Date.now() - s.start > 4000) return this.introEnde();
    const b = this.b, R = this.req, [K, O, C] = b.puppen, P = b.puppen; this.tafelHoch(); this.kellenWeg(); b.deckel.visible = false; b.auf.x = b.auf.z = 0; P.forEach(p => { p.p.y.x = -2.7; p.z({ ...RUHE, y: -2.7 }); });
    TEXT.forEach(([von, bis, text]) => { this.T(von, () => this.untertitel && this.untertitel(text)); this.T(bis + .35, () => this.untertitel && this.untertitel('', text)); });

    // ── 1 Keller: dunkel, die Birne springt an, der Vorhang ist zu ──
    b.kam = [{ t: b.t, p: [.2, 1.9, 13.4], z: [-.5, 2.2, 0], f: 20, blende: 2 }]; this.fahrt(.4, 3.8, { p: [.45, 1.65, 15], z: [.1, 1.9, 0], f: 20.5, blende: 2.4 }); b.strom.x = b.strom.z = .03; b.himmel.x = b.himmel.z = .25;
    [[.45, .7], [.52, .1], [.66, .85], [.74, .3], [.9, 1]].forEach(([t, z]) => this.T(t, () => { b.strom.z = z; })); this.T(1.1, () => { b.himmel.z = 1; b.pendel.v += .35; }); this.L(.45, 'flacker', [-3.45, 4.1, 1.1]); this.L(.66, 'flacker', [-3.45, 4.1, 1.1]); this.L(2.45, 'klopf', [2.4, .5, 0]); this.L(2.6, 'kram', 1);
    /* hinter dem Laken rumpelt es, Kroko schielt durch den Spalt */ this.T(2.3, () => { K.p.x.x = K.p.x.z = 2.72; K.z({ y: .3, nick: .05 }); }); this.T(2.45, () => { b.auf.v += .5; }); this.reihe(K, [3.0, { dreh: .5 }], [3.35, { dreh: -.45 }], [3.7, { dreh: .1, braueH: 1.4 }], [3.95, { y: -2.7 }]); this.L(3.95, 'plopp', 1, { ab: true }); this.T(4.6, () => { K.p.x.x = K.p.x.z = 0; });

    // ── 2 Vorhang auf, drei Auftritte in Grossaufnahme ──
    this.T(4.3, () => { b.auf.z = 1; }); this.L(4.3, 'laken', [0, .1, 1]); this.fahrt(4.3, 1.6, MITTE); kapelle(this, 4.5, 'dga', { g: .42 }); kapelle(this, 10.5, 'dg', { g: .4 });
    this.schnitt(6.5, NAH[0]); this.T(6.55, () => K.z({ y: 0, maul: .9, nick: -.12, braueH: .7 }).stoss({ y: 5, neig: 1.6 })); this.L(6.55, 'plopp', 0); this.reihe(K, [6.8, { maul: .05 }], [7.05, { nick: .06, dreh: .28, braue: .3 }], [7.5, { dreh: 0, braueH: 1 }]);
    this.schnitt(8.0, NAH[1]); this.T(8.05, () => O.z({ y: 0, dreh: -1.1 }).stoss({ y: 4.4, neig: -1 })); this.L(8.05, 'plopp', 1); /* schaut in die falsche Richtung */ this.reihe(O, [8.55, { dreh: -.7, nick: -.1 }], [8.95, { dreh: .05, braueH: .9, maul: .25 }], [9.25, { maul: .02, braueH: .2 }]);
    this.schnitt(9.5, NAH[2]); this.T(9.55, () => C.z({ y: .22, maul: .5, nick: -.2, braueH: 1 }).stoss({ y: 5.6, roll: 2 })); this.L(9.55, 'plopp', 2); this.reihe(C, [9.8, { y: 0, maul: .02 }], [10.2, { lx: -.92, ly: 1.05, roll: -.12 }], [10.45, { lx: -.74 }], [10.65, { lx: -1.0 }], [10.95, { lx: -.6, ly: .06, roll: 0 }]); this.sagt(10.85, 2, 'Hallo!', 'hallo', .8, .55);

    [6.95, 8.4, 9.95].forEach((t, i) => { this.T(t, () => R.karte(i)); this.L(t + .05, 'kelle', i); }); [8.0, 9.5, 11.45].forEach((t, i) => this.T(t, () => { R.karten[i].y.x = -2.4; R.karte(i, false); }));

    // ── 3 Geschmack: stolz, dann beleidigt ──
    this.fahrt(11.4, .1, MITTE); this.schnitt(11.45, MITTE); [K, O, C].forEach((p, i) => { this.reihe(p, [11.9 + i * .16, { nick: -.24, braueH: .5, dreh: [.35, 0, -.35][i] }], [12.4 + i * .16, { nick: .08 }], [12.75 + i * .16, { nick: -.16 }], [13.3 + i * .1, { nick: 0 }]); this.reihe(p, [14.75 + i * .14, { dreh: [.12, 0, -.12][i], nick: .12, braue: .55, braueH: -.7, maul: .02 }]); });
    this.fahrt(14.6, 1.3, { p: [.2, 1.3, 11.4], z: [.02, 1.35, 0], f: 18.5, blende: 2 }); this.L(15.45, 'stimme', 0, { wer: 'kroko', wort: 'tja', g: .5 });

    // ── 4 Handy: tippt mit ──
    kapelle(this, 16.0, 'dba', { g: .34 }); this.T(15.75, () => { R.tippe(''); R.handyHer(); P.forEach(p => p.z({ ...RUHE })); }); this.schnitt(16.0, { p: [.75, 1.72, 10.4], z: [.12, 1.52, 2.75], scharf: [.12, 1.5, 2.9], f: 23.5, zu: .012, blende: 1.5 }); this.L(15.8, 'plopp', [.1, 0, 2.5]);
    [...SATZ].forEach((_, i) => { const t = 16.5 + i * .083 + (SATZ[i - 1] === ' ' ? .05 : 0); this.T(t, () => { R.tippe(SATZ.slice(0, i + 1)); R.hrz.v += i % 2 ? .1 : -.1; }); this.L(t, 'noten', null, { bpm: 60, g: .22, dose: [[0, 2100 + hash(i) * 900, .06]] }); }); this.T(18.95, () => { R.tippe(SATZ, true); R.hrz.v += .9; }); this.L(18.95, 'klopf', [.1, 1, 2.5]); this.T(19.2, () => R.handyWeg());

    // ── 5 Punkte: der Satz faellt herunter, drei Kellen ──
    this.schnitt(19.45, TOTALE); this.T(19.0, () => { b.schreibe(SATZ, ''); b.tf.y.x = 4.4; }); this.T(19.55, () => { b.tf.y.z = 0; b.tf.rz.v = .5; }); this.T(19.9, () => { b.wackel.v += 2.4; b.tf.rx.v = 1.2; b.pendel.v += .3; }); this.L(19.55, 'seil', [-.4, 3.3, .5]); this.L(19.92, 'pappe', [-.4, 3.3, .5]);
    P.forEach((p, i) => this.reihe(p, [19.95, { nick: -.24, dreh: [.45, 0, -.4][i], braueH: .5 }], [20.6, { nick: 0 }])); [[20.9, 0, 3], [21.45, 1, 0], [22.0, 2, 2]].forEach(([t, i, n]) => { this.kelle(t, i, n, { dreh: 0, nick: n ? -.06 : .1, maul: n > 1 ? .7 : .1, braueH: n ? .8 : -.5 }); this.T(t + .4, () => P[i].z({ maul: .02 })); });

    // ── 6 Warum? Die Musik ist weg, niemand sagt etwas ──
    this.L(23.75, 'punkte', [0, 1, 0], { wer: 'oma', n: 0 }); this.fahrt(23.7, 2.2, { p: [.15, 1.35, 11.6], z: [.0, 1.42, 0], f: 19, blende: 2 }); P.forEach((p, i) => this.reihe(p, [23.6, { dreh: [.05, 0, -.05][i], nick: .02, maul: .02, braueH: 0, braue: 0 }])); /* nur Kurt schielt hinueber */ this.reihe(C, [24.4, { dreh: -.75 }], [24.95, { dreh: -.05 }]); this.reihe(O, [26.55, { nick: .1, braueH: .6 }], [26.8, { nick: 0, braueH: 0 }]);

    // ── 7 Geheime Regel ──
    this.T(26.6, () => { this.kellenWeg(); P.forEach(p => p.z({ ...RUHE })); }); this.tafelHochBei(26.6); kapelle(this, 27.5, 'dgad', { lied: false, leise: true, g: .5 }); this.fahrt(26.7, .9, TOTALE); this.T(27.35, () => { this.zensiert(); b.tf.y.x = 4.4; b.tf.y.z = 0; b.tf.rz.v = -.6; }); this.L(27.35, 'seil', [-.4, 3.3, .5]); this.T(27.7, () => { b.wackel.v += 2.4; b.pendel.v += .3; }); this.L(27.72, 'pappe', [-.4, 3.3, .5]);
    P.forEach((p, i) => this.reihe(p, [28.0, { nick: -.2, dreh: [.5, 0, -.45][i] }], [29.2 + i * .15, { dreh: [-.5, .5, .5][i], nick: .08, braueH: .8, y: -.12 }], [30.2, { dreh: 0, y: 0, nick: 0, braueH: 0 }]));

    // ── 8 Beispiele ──
    this.T(31.03, () => { this.tafelHoch(); b.tf.y.x = 4.4; }); this.schnitt(31.05, NAH[0]); this.reihe(K, [31.1, { nick: .05, braueH: .3 }], [32.3, { maul: .8, nick: -.2, braueH: 1.3, lx: -.92, ly: .95, rx: .92, ry: .95 }], [32.55, { maul: .1 }], [32.75, { maul: .85 }], [33.0, { maul: .1 }], [33.2, { maul: .8 }], [33.45, { maul: .02, lx: -.6, ly: .06, rx: .6, ry: .06, nick: 0 }]); this.T(32.3, () => b.blase(K, 'K! K! K!', 1.25)); this.L(33.3, 'stimme', 0, { wer: 'kroko', wort: 'boah', g: .55 });
    this.schnitt(33.75, NAH[1]); this.reihe(O, [33.8, { dreh: 0, nick: .04 }], [35.0, { dreh: -.45, braue: .5, braueH: -.6 }], [35.25, { dreh: .45 }], [35.5, { dreh: -.4 }], [35.75, { dreh: .35 }], [36.0, { dreh: 0, nick: .1 }]); this.T(34.7, () => b.blase(O, '?!.,;', 1.3)); this.L(35.95, 'stimme', 1, { wer: 'oma', wort: 'null2', g: .55 });
    this.schnitt(36.35, NAH[2]); this.reihe(C, [36.4, { dreh: .3, nick: -.05 }], [37.5, { dreh: 0, nick: .06, roll: .1 }], [38.6, { roll: 0, nick: .0, braueH: .4 }]);
    /* alle drei: angeschrien werden */ this.schnitt(39.95, { p: [.5, 1.5, 14.8], z: [-.35, 1.6, 0], f: 19.6, blende: 2.3 }); this.reihe(K, [39.95, { dreh: 1.0, maul: 1, nick: -.1, x: .12 }], [40.7, { maul: .02, x: 0, dreh: .3 }]); this.reihe(O, [39.95, { dreh: 1.0, maul: 1, nick: -.1, x: .1 }], [40.7, { maul: .02, x: 0, dreh: .3 }]); this.T(39.98, () => { b.blase(K, 'HEY!', .85); b.blase(O, 'HALLO?!', .85); }); this.L(39.98, 'stimme', 0, { wer: 'kroko', wort: 'schreck', g: 1 }); this.L(40.0, 'stimme', 1, { wer: 'oma', wort: 'zack', g: 1 }); this.L(40.02, 'beben', 1, { d: .5 });
    this.T(40.0, () => { C.z({ y: -.5, x: .22, nick: -.35, maul: .7, braueH: 1.5, neig: -.2 }).stoss({ x: 2.4, neig: -3 }); b.wackel.v += 3.5; b.pendel.v += .6; b.strom.z = 1.25; }); this.T(40.5, () => { b.strom.z = 1; }); this.reihe(C, [40.85, { y: .1, x: 0, neig: 0, nick: -.1, maul: .8, lx: -.95, ly: 1.05, rx: .95, ry: 1.05, braueH: 1.2 }], [41.35, { y: 0, maul: .05, lx: -.6, ly: .06, rx: .6, ry: .06 }]); this.L(40.85, 'stimme', 2, { wer: 'koenig', wort: 'drei3', g: .7 });

    // ── 9 Findet sie heraus: Verhoer unter schwingender Birne ──
    this.schnitt(41.5, { p: [-.6, 1.25, 12.6], z: [.05, 1.4, 0], f: 18.5, blende: 2 }); this.fahrt(41.55, 3.2, { p: [1.3, 1.3, 11.8], z: [.05, 1.36, 0], f: 18.5, blende: 2 }); kapelle(this, 41.5, 'da', { lied: false, leise: true, g: .55 }); this.T(41.5, () => { b.pendel.v += 1.1; b.himmel.z = .3; this.tafelHoch(); P.forEach(p => p.z({ ...RUHE, y: -.2, braue: .2 })); });
    this.reihe(K, [41.9, { dreh: .8 }], [43.0, { dreh: -.5 }], [43.9, { dreh: .9, nick: .1 }]); this.reihe(O, [42.2, { dreh: -.8 }], [42.9, { dreh: .8 }], [43.7, { dreh: -.7 }]); this.reihe(C, [42.0, { dreh: -.9 }], [43.2, { dreh: .3, y: -.75 }], [44.0, { dreh: -.6, y: -.1 }]);

    // ── 10 Herzen ──
    this.fahrt(44.75, .8, TOTALE); kapelle(this, 45.5, 'dgad'.slice(0, 2), { g: .42 }); this.T(44.8, () => { b.himmel.z = 1; P.forEach(p => p.z({ ...RUHE, braue: 0 })); }); this.T(46.0, () => R.herzenHoch(true)); for (let i = 0; i < 7; i++) this.L(46.0 + i * .06, 'plopp', [-3 + i, 0, 4]); P.forEach((p, i) => this.reihe(p, [46.4 + i * .12, { maul: .7, braueH: 1.2, nick: -.12, lx: -.95, ly: 1.0, rx: .95, ry: 1.0, y: .1 }], [47.0 + i * .12, { maul: .15, y: 0 }], [47.5 + i * .12, { y: .1, maul: .5 }], [48.1, { ...RUHE }])); this.T(48.3, () => R.herzenHoch(false));

    // ── 11 Handys raus, Gehirn aus: Licht aus ──
    this.T(48.6, () => { R.tippe(SATZ, true); R.handyHer(1.2); }); this.schnitt(48.7, { p: [.5, 1.6, 13.4], z: [.06, 1.5, 0], scharf: [.12, 1.4, 2.8], f: 20, blende: 1.8 }); this.L(48.65, 'plopp', [.1, 0, 2.5]); P.forEach((p, i) => this.reihe(p, [48.8 + i * .08, { dreh: [.6, 0, -.6][i], nick: -.1, braueH: .9 }])); this.T(50.1, () => R.handyWeg()); P.forEach((p, i) => this.reihe(p, [50.5 + i * .16, { nick: .5, maul: .25, dreh: 0, braueH: -.4, y: -.12 }])); this.L(51.05, 'klopf', [0, .5, 1]);
    this.T(51.35, () => { b.strom.z = 0; b.strom.v = -8; b.himmel.z = .05; }); this.L(51.35, 'flacker', [-3.45, 4.1, 1.1]);

    // ── 12 Titel ──
    this.schnitt(52.0, { ...TITEL, p: [.35, 1.9, 16.2] }); this.fahrt(55.6, 3.6, TITEL); this.T(52.0, () => { P.forEach(p => { p.z({ ...RUHE, y: -1.0 }); }); }); this.T(52.5, () => { b.strom.z = .55; b.himmel.z = .5; }); this.L(52.5, 'flacker', [-3.45, 4.1, 1.1]);
    [0, 1, 2].forEach(i => { this.T(53.2 + i * .06, () => R.schild(i)); }); this.L(53.32, 'pappe', [-2.7, 3.6, 2.3]); [3, 4, 5, 6].forEach((k, i) => { this.T(53.62 + i * .09, () => { R.schild(k); if (!i) b.wackel.v += 1.4; }); }); this.L(53.76, 'pappe', [.5, 3.6, 2.3]); P.forEach((p, i) => this.reihe(p, [53.7, { y: -.55, nick: -.35, dreh: [.35, 0, -.3][i], maul: .4, braueH: 1 }]));
    /* spinnt: Schild fuer Schild, jedes dreht sich */ [7, 8, 9, 10, 11, 12].forEach((k, i) => { const t = 55.0 + i * .085; this.T(t, () => { R.schild(k, (i % 2 ? -1 : 1) * 9.4); b.wackel.v += .7; }); this.L(t + .13, 'kelle', [-3 + i * 1.1, 2.3, 2.3]); });
    this.T(55.72, () => { b.strom.z = 1.3; b.strom.v += 6; b.himmel.z = 1; b.wackel.v += 4; b.pendel.v += .6; b.knall(-2.7, -.35, -.3, 150, -1.5); b.knall(2.6, -.35, -.3, 150, 1.5); this.rums(0, 2); }); this.T(57.2, () => { b.strom.z = 1; }); this.L(55.72, 'knall', 1); this.L(55.75, 'scheppern', [1, 3, 2]);
    this.L(55.75, 'flaschen', null, { bpm: 150, g: .6, noten: [[0, 38, .7], [.5, [57, 62, 65], .35], [1, 33, .7], [1.5, [57, 61, 64], .35], [2, 38, .7], [2.5, [57, 62, 66], .35], [3, [50, 62, 66, 69], 1.4]] }); this.L(55.75, 'noten', null, { bpm: 150, g: .6, klavier: [[0, 38, .6], [.5, [62, 65, 69], .3], [1, 45, .6], [1.5, [61, 64, 69], .3], [2, 38, .6], [2.5, [62, 66, 69], .3], [3, [50, 62, 66, 69, 74], 1.6]], kamm: [[0, 74, .45], [.5, 77, .45], [1, 81, .9], [2, 80, .45], [2.5, 81, .45], [3, 86, 1.6]], dose: [[.5, 760, .1], [1.5, 760, .1], [2.5, 760, .1], [3, 980, .12]] });
    for (let k = 0; k < 11; k++) this.T(55.8 + k * .2, () => P.forEach((p, i) => { const h = (k + i) % 2; p.z({ y: h ? .02 : -.22, lx: h ? -.78 : -1.05, ly: .95, rx: h ? 1.05 : .78, ry: .95, roll: h ? .12 : -.12, maul: h ? .9 : .3, dreh: 0, nick: -.08, braueH: 1.2 }); })); this.T(58.1, () => P.forEach(p => p.z({ ...RUHE, y: -.1 })));
    /* ein Schild haengt zum Schluss schief */ this.T(58.6, () => { R.schilder[8].rz.z = -3.1; R.schilder[8].rz.v = -4; }); this.L(58.62, 'seil', [-1.8, 2.3, 2.3]); this.reihe(K, [58.75, { nick: -.4, dreh: .2, braueH: 1 }], [59.4, { nick: 0, dreh: 0, braueH: 0 }]); void HALTEN; void misch; void klemm;
    this.los(DAUER);
  };
  Spiel.prototype.tafelHochBei = function (t) { this.T(t, () => this.tafelHoch()); };
  /** Tafel mit geschwaerzter Regel. */
  Spiel.prototype.zensiert = function () { const b = this.b, g = b.tafelC.getContext('2d'); b.schreibe('Geheime Regel:', ' '); g.drawImage(b.brettP, 0, 0); tapser(g, 2048, 700, 26, 3); g.fillStyle = '#6E140C'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `400 170px ${MARKER}`; g.fillText('Geheime Regel:', 1010, 150); g.fillStyle = '#0B0806'; [[190, 300, 620], [860, 292, 960], [260, 480, 980], [1290, 474, 440]].forEach(([x, y, w], i) => { g.save(); g.translate(x, y); g.rotate((hash(i + 5) - .5) * .03); g.beginPath(); g.moveTo(0, 8); for (let k = 0; k <= 12; k++) g.lineTo(w * k / 12, (hash(k + i * 5) - .5) * 14); for (let k = 12; k >= 0; k--) g.lineTo(w * k / 12 + 4, 118 + (hash(k + i * 5 + 40) - .5) * 14); g.fill(); g.restore(); }); b.tafelT.needsUpdate = true; };
}
