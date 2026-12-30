/* Schrift auf echten Gegenständen: Pappschilder, Papier, Bretter, Stempelabdrücke, Klappzahlen,
   ausgeschnittene Buchstaben. Alles steht wirklich in der Szene, bekommt Licht und wirft Schatten.

   Gebaut wird beim Aufbau der Bühne, danach wird nur umbeschriftet und bewegt: jede Tafel hat ihre
   feste Leinwand, die Breite passt sich dem Text an (Ausschnitt der Leinwand, Maßstab des Netzes).
   Maße in Einheiten der Bühne. Namen und Texte kommen nur über fillText hinein. */
import { THREE, M, Gr, alsHolz, bildtex, lein } from './stoff.mjs'; import { STENCIL, SLAB } from './raum.mjs'; import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const PI = Math.PI, kl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, mi = (a, b, t) => a + (b - a) * t;
export const wurf = (i, s = 0) => { const x = Math.sin(i * 127.1 + s * 311.7 + 74.7) * 43758.5453; return x - Math.floor(x); };
export const SCHAB = STENCIL, FETT = SLAB;

/* ── Untergründe ── */
const GRUND = {
  /* Wellpappe: Wellen unter dem Deckpapier, Fasern, dunkle Stoßkanten */
  pappe(g, w, h, s) { g.fillStyle = '#c69a5e'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 9) { g.fillStyle = `rgba(70,38,12,${.05 + .05 * wurf(x, s)})`; g.fillRect(x, 0, 3, h); } fasern(g, w, h, s, 260, '60,32,10', .16); fleck(g, w, h, s, 'rgba(72,40,14,'); kante(g, w, h, s, 'rgba(66,36,12,'); },
  papier(g, w, h, s) { g.fillStyle = '#efe2bd'; g.fillRect(0, 0, w, h); fasern(g, w, h, s, 160, '110,82,40', .10); fleck(g, w, h, s, 'rgba(150,108,48,'); kante(g, w, h, s, 'rgba(120,84,36,'); },
  /* Rückseite eines Klemmbretts: dunkle Hartfaserplatte */
  brett(g, w, h, s) { g.fillStyle = '#38261a'; g.fillRect(0, 0, w, h); fasern(g, w, h, s, 420, '190,128,74', .13); fasern(g, w, h, s + 5, 260, '20,8,2', .30); for (let i = 0; i < 7; i++) { g.strokeStyle = `rgba(214,160,104,${.10 + .16 * wurf(i, s + 2)})`; g.lineWidth = 1 + 2 * wurf(i, s); const x = wurf(i, s + 3) * w, y = wurf(i, s + 4) * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (wurf(i, s + 6) - .5) * w * .4, y + (wurf(i, s + 7) - .5) * 24); g.stroke(); } kante(g, w, h, s, 'rgba(200,140,84,'); },
};
function fasern(g, w, h, s, n, f, a) { for (let i = 0; i < n; i++) { g.strokeStyle = `rgba(${f},${a * wurf(i, s + 11)})`; g.lineWidth = .6 + 1.4 * wurf(i, s + 12); const x = wurf(i, s + 13) * w, y = wurf(i, s + 14) * h, d = (wurf(i, s + 15) - .5) * 1.4, l = 6 + 26 * wurf(i, s + 16); g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(d) * l, y + Math.sin(d) * l); g.stroke(); } }
function fleck(g, w, h, s, f) { for (let i = 0; i < 5; i++) { const x = wurf(i, s + 21) * w, y = wurf(i, s + 22) * h, r = h * (.15 + .4 * wurf(i, s + 23)), q = g.createRadialGradient(x, y, r * .2, x, y, r); q.addColorStop(0, f + '.10)'); q.addColorStop(.8, f + '.07)'); q.addColorStop(1, f + '0)'); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); } }
function kante(g, w, h, s, f) { const r = h * .10; for (const [a, b, c, d, x, y, ww, hh] of [[0, 0, r, 0, 0, 0, r, h], [w, 0, w - r, 0, w - r, 0, r, h], [0, 0, 0, r, 0, 0, w, r], [0, h, 0, h - r, 0, h - r, w, r]]) { const q = g.createLinearGradient(a, b, c, d); q.addColorStop(0, f + '.34)'); q.addColorStop(.35, f + '.09)'); q.addColorStop(1, f + '0)'); g.fillStyle = q; g.fillRect(x, y, ww, hh); } void s; }

/* ── Text ── */
const schrift = (px, f) => `${f === STENCIL ? 900 : 700} ${px}px ${f}`, HOCH = { [STENCIL]: .74, [SLAB]: .66 };
/** Text in höchstens `zeilen` Zeilen brechen, so groß wie es geht. Ergebnis { px, l: [Zeilen], b } */
export function satz(g, text, B, H, f, max, min, zeilen = 1) {
  /* einmal bei 100 Punkt messen und umrechnen: jede neue Schriftgröße kostet den Browser beim ersten Mal mehrere Millisekunden */ g.font = schrift(100, f); const merk = new Map(), breit = t => { let w = merk.get(t); if (w === undefined) { w = g.measureText(t).width / 99; merk.set(t, w); } return w; };
  const teile = String(text).split(/(?<=[\s-])/); let best = null; for (let n = 1; n <= zeilen; n++) { let px = Math.min(max, H / n / (n > 1 ? 1.04 : 1)); for (; px > 6; px *= .96) { const l = []; let z = ''; for (const t of teile) { if (z && breit((z + t).trim()) * px > B) { l.push(z.trim()); z = t; } else z += t; } if (z.trim()) l.push(z.trim()); if (l.length <= n && l.every(q => breit(q) * px <= B)) { best = !best || px > best.px * 1.12 ? { px, l, b: Math.max(...l.map(q => breit(q) * px)) } : best; break; } } if (best && best.px >= min) break; }
  return best || { px: min, l: [String(text)], b: B };
}
/** Tinte eines Gummistempels: satt am Rand, in der Fläche fleckig, mit Aussetzern. Malt auf g um (x, y). */
export function stempelMalen(g, text, x, y, { px = 100, farbe = '#a3180d', dreh = -.07, rahmen = true, s = 3, unter = '', max = 1e9, seite = 1 } = {}) {
  const c = lein(8, 8, () => { }), k = c.getContext('2d'); k.font = schrift(px, STENCIL); let w = k.measureText(text).width; if (w > max) { px *= max / w; w = max; } const up = unter ? px * .40 : 0, p = px * .26, R = px * .085, W = Math.ceil(w + 2 * p + 4 * R), H = Math.ceil(px * .80 + 2 * p + 2 * R + (unter ? up * 1.1 : 0)); c.width = W; c.height = H; k.fillStyle = k.strokeStyle = farbe; k.textAlign = 'center'; k.textBaseline = 'alphabetic'; k.font = schrift(px, STENCIL); k.fillText(text, W / 2, R + p + px * .77); if (unter) { k.font = schrift(up, SLAB); k.fillText(unter, W / 2, R + p + px * .80 + up * .86); } if (rahmen) { k.lineWidth = R; k.lineJoin = 'round'; k.strokeRect(R, R, W - 2 * R, H - 2 * R); }
  /* Aussetzer */ k.globalCompositeOperation = 'destination-out'; for (let i = 0; i < W * H / 210; i++) { const u = wurf(i, s), v = wurf(i, s + 1), q = wurf(i, s + 2); k.fillStyle = `rgba(0,0,0,${.18 + .55 * q})`; const r = px * (.004 + .016 * q ** 3); k.beginPath(); k.arc(u * W, v * H, r, 0, 7); k.fill(); } for (let i = 0; i < 6; i++) { const u = wurf(i, s + 4) * W, v = wurf(i, s + 5) * H, r = px * (.25 + .5 * wurf(i, s + 6)), q = k.createRadialGradient(u, v, 0, u, v, r); q.addColorStop(0, 'rgba(0,0,0,.24)'); q.addColorStop(1, 'rgba(0,0,0,0)'); k.fillStyle = q; k.fillRect(u - r, v - r, 2 * r, 2 * r); } /* schräg aufgesetzt: eine Seite drückt schwächer */ { const q = k.createLinearGradient(0, 0, seite * W, H); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(.7, 'rgba(0,0,0,.05)'); q.addColorStop(1, 'rgba(0,0,0,.26)'); k.fillStyle = q; k.fillRect(0, 0, W, H); }
  g.save(); g.translate(x, y); g.rotate(dreh); g.globalCompositeOperation = 'multiply'; g.globalAlpha = .94; g.drawImage(c, -W / 2, -H / 2); g.restore(); return { b: W, h: H };
}

/* ── Körper ── */
/** Von Hand zugeschnitten: ein Rechteck mit leicht krummen Kanten, 1×1 */
function zuschnitt(s, krumm) { const p = [], N = 5, ecken = [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]]; ecken.forEach(([x, y], e) => { const [X, Y] = ecken[(e + 1) % 4]; for (let i = 0; i < N; i++) { const u = i / N, r = krumm * (wurf(e * 9 + i, s) - .5); p.push([mi(x, X, u) + (e % 2 ? r * .35 : 0), mi(y, Y, u) + (e % 2 ? 0 : r)]); } }); const f = new THREE.Shape(); p.forEach(([x, y], i) => i ? f.lineTo(x, y) : f.moveTo(x, y)); f.closePath(); return f; }
const uvAus = g => { const p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) + .5, p.getY(i) + .5); return g; };
const FORM = {}; const form = (s, krumm, dick) => FORM[s + '|' + dick] ||= (() => { const f = zuschnitt(s, krumm); return { vorn: uvAus(new THREE.ShapeGeometry(f)), koerper: new THREE.ExtrudeGeometry(f, { depth: dick, bevelEnabled: false }).translate(0, 0, -dick) }; })();
const STOFF = {}, RAND = { pappe: '#7a5227', papier: '#d8c693', brett: '#22140b' }; const rand = art => STOFF[art] ||= new THREE.MeshStandardMaterial({ color: RAND[art], roughness: .9 });
/** Stoff mit Bild. Ein Hauch Eigenlicht, damit die Schrift auch am dunklen Rand des Raums zu lesen ist. */
export const bildstoff = (t, glimm = .16, mehr = {}) => new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: '#ffffff', emissiveIntensity: glimm, roughness: .82, ...mehr });

/** Ein beschriftbares Schild. Breite nach Text, Höhe fest. seiten: 1 oder 2 (Vorder- und Rückseite, jede mit eigener Leinwand).
    male(g, w, h, seite) zeichnet die Schrift; der Untergrund ist dann schon da. */
export class Tafel {
  constructor(sz, { b = 1.6, h = .5, pu = 380, art = 'pappe', rueck = null, dick = .035, krumm = .035, i = 0, glimm = .16, schnur = 0 } = {}) {
    this.g = Gr(sz); this.dreh = Gr(this.g); this.H = h; this.B = b; this.pu = pu; this.arten = [art, rueck].filter(Boolean); this.i = i; this.key = ''; this.text = ''; const F = form(i % 7, krumm, dick); this.koerper = M(F.koerper, rand(art), this.dreh);
    this.seiten = this.arten.map((_, k) => { const c = lein(Math.round(b * pu), Math.round(h * pu), () => { }), t = bildtex(c), m = M(F.vorn, bildstoff(t, glimm), this.dreh, 0, 0, k ? -dick - .002 : .002, 0, k ? PI : 0); m.castShadow = false; return { c, t, m }; });
    /* Schnur vom oberen Rand zum Nacken */ if (schnur) this.schnur = [-1, 1].map(() => { const o = M(ZYL, SCHNUR, sz); o.receiveShadow = false; return o; }); this.zeig(false); this.breite(b);
  }
  breite(b) { this.b = b; this.koerper.scale.set(b, this.H, 1); this.seiten.forEach(s => { s.m.scale.set(b, this.H, 1); s.t.repeat.set(b / this.B, 1); }); }
  zeig(an) { this.g.visible = an; if (this.schnur && !an) this.schnur.forEach(o => { o.visible = false; }); }
  get an() { return this.g.visible; }
  /** key: wird nur neu gemalt, wenn er sich ändert. mass(g) nennt die gewünschte Breite in Leinwandpunkten. */
  setz(key, male, mass = null, text = key) {
    this.text = text; if (this.key === key) return this; this.key = key; const s0 = this.seiten[0], g0 = s0.c.getContext('2d'); if (mass) this.breite(kl(mass(g0, s0.c.height) / this.pu, this.H * .6, this.B)); this.seiten.forEach((s, k) => { const g = s.c.getContext('2d'), w = Math.round(this.b * this.pu), h = s.c.height; g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; GRUND[this.arten[k]](g, w, h, this.i * 3 + k); g.save(); g.textAlign = 'center'; g.textBaseline = 'alphabetic'; male(g, w, h, k); g.restore(); s.t.needsUpdate = true; }); return this;
  }
  /** Schnur zwischen Schild und Nacken a, c (links, rechts) spannen */
  haenge(a, c) { if (!this.schnur) return; this.dreh.updateWorldMatrix(true, false); [a, c].forEach((n, k) => { const o = this.schnur[k]; o.visible = this.g.visible; const p = new THREE.Vector3((k ? 1 : -1) * this.b * .40, this.H * .47, -.01).applyMatrix4(this.dreh.matrixWorld), d = n.clone().sub(p), l = d.length(); o.position.copy(p).addScaledVector(d, .5); o.scale.set(1, l, 1); o.quaternion.setFromUnitVectors(HOCHV, d.divideScalar(l || 1)); }); }
  weg() { this.zeig(false); this.g.rotation.set(0, 0, 0); this.dreh.rotation.set(0, 0, 0); this.g.scale.setScalar(1); }
}
const ZYL = new THREE.CylinderGeometry(.013, .013, 1, 6), SCHNUR = new THREE.MeshStandardMaterial({ color: '#d8c08c', roughness: .95 }), HOCHV = new THREE.Vector3(0, 1, 0);

/** Eine Zeile mittig schreiben: y = Mitte der Großbuchstaben */
export const zeile = (g, t, x, y, px, f, farbe) => { g.font = schrift(px, f); g.fillStyle = farbe; g.fillText(t, x, y + px * HOCH[f] / 2); };
export const breitVon = (g, t, px, f) => { g.font = schrift(px, f); return g.measureText(t).width; };

/** Stempelabdruck auf einem Blatt: nur die Farbe, das Papier darunter bleibt zu sehen */
export class Abdruck {
  constructor(sz) { this.c = lein(900, 300, () => { }); this.t = bildtex(this.c); this.m = M(new THREE.PlaneGeometry(1.5, .5), new THREE.MeshStandardMaterial({ map: this.t, transparent: true, roughness: .9, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), sz); this.m.castShadow = false; this.m.visible = false; this.key = ''; }
  setz(text, farbe = '#9c1a0e') { if (this.key === text) return; this.key = text; const g = this.c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 900, 300); stempelMalen(g, text, 450, 150, { px: 190, farbe, dreh: 0, max: 760 }); this.t.needsUpdate = true; }
}

/** Zwei Klappziffern wie an einer alten Bahnhofsuhr. Die obere Klappe fällt, wenn sich die Zahl ändert. */
export class Klappzahl {
  constructor(p, { b = .40, h = .62, n = 2 } = {}) {
    const Z = 256, c = lein(Z * 5, Z * 1.5 * 2, (g, w, hh) => { for (let i = 0; i < 10; i++) { const x = (i % 5) * Z, y = i > 4 ? hh / 2 : 0; g.fillStyle = '#efe1b8'; g.fillRect(x, y, Z, hh / 2); const q = g.createLinearGradient(0, y, 0, y + hh / 2); q.addColorStop(0, 'rgba(90,56,20,.22)'); q.addColorStop(.12, 'rgba(90,56,20,0)'); q.addColorStop(.47, 'rgba(90,56,20,.10)'); q.addColorStop(.5, 'rgba(50,26,8,.5)'); q.addColorStop(.53, 'rgba(255,255,255,.10)'); q.addColorStop(1, 'rgba(90,56,20,.25)'); g.fillStyle = q; g.fillRect(x, y, Z, hh / 2); g.fillStyle = '#17100a'; g.font = `900 370px ${STENCIL}`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText(String(i), x + Z / 2, y + hh / 4 + 370 * .37); g.fillStyle = 'rgba(30,14,4,.55)'; g.fillRect(x, y + hh / 4 - 2, Z, 4); } });
    const t = bildtex(c); this.mat = [bildstoff(t, .20), bildstoff(t, .20, { color: '#ff8a70', emissive: '#ff8a70' })]; this.g = Gr(p); const W = n * b + (n - 1) * .04 + .12; M(new RoundedBoxGeometry(W, h + .12, .10, 3, .04), new THREE.MeshStandardMaterial({ color: '#33271c', roughness: .5, metalness: .3 }), this.g, 0, 0, -.06); this.h = h;
    const halb = o => { const g = new THREE.PlaneGeometry(b, h / 2); g.translate(0, o ? h / 4 : -h / 4, 0); return g; }; this.z = [...Array(n)].map((_, i) => { const q = Gr(this.g, (i - (n - 1) / 2) * (b + .04), 0, 0), mk = (o, z, mehr = {}) => { const m = M(halb(o), this.mat[0], q, 0, 0, z); m.castShadow = false; m.userData.o = o; return Object.assign(m, mehr); }; const kl2 = Gr(q, 0, 0, .012), vorn = M(halb(1), this.mat[0], kl2, 0, 0, .002), hint = M(halb(0), this.mat[0], kl2, 0, 0, -.002, PI, 0); vorn.userData.o = 1; hint.userData.o = 0; return { oben: mk(1, .004), unten: mk(0, .004), klappe: kl2, vorn, hint, ist: -1, alt: -1, ab: -9 }; });
  }
  uv(m, d) { const u = m.geometry.attributes.uv, x = (d % 5) / 5, y = d > 4 ? 0 : .5, o = m.userData.o; for (let i = 0; i < 4; i++) { const a = i % 2, b = i < 2 ? 1 : 0; u.setXY(i, x + a / 5, y + (o ? .25 : 0) + b * .25); } u.needsUpdate = true; m.visible = d >= 0; }
  /** Zahl zeigen; t = Szenenzeit, knapp = rote Karten */
  setz(v, t, knapp, sofort = false) { const s = String(Math.max(0, Math.min(10 ** this.z.length - 1, v))).padStart(this.z.length, '0'); this.z.forEach((q, i) => { const d = +s[i]; if (d !== q.ist) { q.alt = q.ist < 0 ? d : q.ist; q.ist = d; q.ab = sofort ? t - 9 : t; this.uv(q.oben, d); this.uv(q.vorn, q.alt); this.uv(q.hint, d); this.uv(q.unten, q.alt); } const u = kl((t - q.ab) / .26), w = u * u * (1 + .06 * Math.sin(u * 20) * (1 - u)); q.klappe.rotation.x = w * PI; if (u >= 1 && q.alt !== q.ist) { q.alt = q.ist; this.uv(q.unten, q.ist); } q.klappe.visible = u < 1; const m = this.mat[knapp ? 1 : 0]; for (const o of [q.oben, q.unten, q.vorn, q.hint]) if (o.material !== m) o.material = m; }); }
}

/** Erpresserbrief: ein Wort aus Zeitungsbuchstaben, jeder ein eigener Schnipsel. */
const ZETT = [['#eee0b8', '#15100b'], ['#17120e', '#f1e4c0'], ['#a3221a', '#f6e8c4'], ['#d9a93c', '#1b120a'], ['#f4ecd6', '#8f1b12'], ['#5f7f7a', '#f3e7c6'], ['#c9b48a', '#20140b']], SCHNITT = [`900 @px ${STENCIL}`, `700 @px ${SLAB}`, '900 @px Georgia,serif', '900 @px "Arial Black",Arial,sans-serif', 'italic 700 @px Georgia,serif', '700 @px "Courier New",monospace', '700 @px Impact,"Arial Narrow",sans-serif'];
export class Schnipsel {
  constructor(sz, n = 40) {
    const Z = this.Z = 128, sp = this.sp = 8, re = this.re = Math.ceil(n / 8); this.c = lein(sp * Z, re * Z, () => { }); this.t = bildtex(this.c); const m = bildstoff(this.t, .13, { side: THREE.DoubleSide }); this.g = Gr(sz); this.g.visible = false; this.l = [...Array(n)].map((_, i) => { const j = k => (wurf(i, k) - .5) * .11, p = [[-.5 + j(1), .5 + j(2)], [.5 + j(3), .5 + j(4)], [.5 + j(5), -.5 + j(6)], [-.5 + j(7), -.5 + j(8)]].map(([x, y]) => [kl(x, -.5, .5), kl(y, -.5, .5)]), g = new THREE.BufferGeometry(), u0 = (i % sp + .5) / sp, v0 = 1 - (Math.floor(i / sp) + .5) / re; g.setAttribute('position', new THREE.Float32BufferAttribute(p.flatMap(([x, y]) => [x, y, .03 * (Math.abs(x) + Math.abs(y) - .8)]), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(p.flatMap(([x, y]) => [u0 + x * .98 / sp, v0 + y * .98 / re]), 2)); g.setIndex([0, 3, 1, 1, 3, 2]); g.computeVertexNormals(); const o = M(g, m, this.g); o.visible = false; return { o }; }); this.wort = '';
  }
  setz(wort) {
    if (this.wort === wort) return; this.wort = wort; const g = this.c.getContext('2d'), Z = this.Z; this.zeichen = [...wort].map(c => c === 'ß' ? c : c.toUpperCase()).slice(0, this.l.length); g.textAlign = 'center'; g.textBaseline = 'middle'; let f0 = -1, s0 = -1;
    this.zeichen.forEach((z, i) => { let f = Math.floor(wurf(i, wort.length) * ZETT.length), s = Math.floor(wurf(i, wort.length + 9) * SCHNITT.length); if (f === f0) f = (f + 1) % ZETT.length; if (s === s0) s = (s + 2) % SCHNITT.length; f0 = f; s0 = s; const x = (i % this.sp) * Z, y = Math.floor(i / this.sp) * Z; g.save(); g.beginPath(); g.rect(x, y, Z, Z); g.clip(); g.fillStyle = ZETT[f][0]; g.fillRect(x, y, Z, Z); /* Zeitungsraster und Falz */ g.fillStyle = 'rgba(60,40,20,.07)'; for (let k = 0; k < 60; k++) g.fillRect(x + wurf(k, i) * Z, y + wurf(k, i + 50) * Z, 8 + 20 * wurf(k, i + 7), 1.5); g.fillStyle = ZETT[f][1]; let px = 118; do { g.font = SCHNITT[s].replace('@px', px + 'px'); px -= 4; } while (px > 40 && g.measureText(z).width > Z * .80); g.fillText(z, x + Z / 2, y + Z * .55); g.restore(); }); this.t.needsUpdate = true;
  }
  /** Wo ein langes Wort umbrechen darf: nahe der Mitte, vor einer Silbe (Mitlaut, dann Selbstlaut), am liebsten nach einem Mitlaut */
  bruch() { const z = this.zeichen, n = z.length, m = n / 2, laut = c => /[AEIOUÄÖÜY]/.test(c || ''); let best = Math.ceil(m), wert = -9; for (let i = Math.max(1, Math.floor(m) - 3); i <= Math.min(n - 2, Math.ceil(m) + 3); i++) { const w = (!laut(z[i]) && laut(z[i + 1]) ? 2 : 0) + (z[i - 1] === ' ' || z[i - 1] === '-' ? 5 : laut(z[i - 1]) ? 0 : 1) - Math.abs(i - m) * .5; if (w > wert) { wert = w; best = i; } } return best; }
  /** Plätze in einem Feld b×h: eine Reihe, bei langen Wörtern zwei */
  lege(b, h) { const n = this.zeichen.length, eine = Math.min(h * .95, b / n / .90), bruch = this.bruch(), zwei = Math.min(h * .50, b / Math.max(bruch, n - bruch) / .90), R = n > 9 && eine < .155 && zwei > eine * 1.12 ? 2 : 1, g = R > 1 ? zwei : eine, vorn = R > 1 ? bruch : n; this.l.forEach((q, i) => { q.da = i < n && this.zeichen[i] !== ' '; if (!q.da) return; const r = i >= vorn ? 1 : 0, k = r ? i - vorn : i, m = r ? n - vorn : vorn; q.x = (k - (m - 1) / 2) * g * .90 + (wurf(i, 31) - .5) * g * .05; q.y = (R > 1 ? (.5 - r) * g * .98 : 0) + (wurf(i, 32) - .5) * g * .13; q.dr = (wurf(i, 33) - .5) * .26; q.gr = g * (.92 + .14 * wurf(i, 34)); }); return g; }
  /** M4 = Lage des Blatts (x rechts, y hoch, z heraus), mx,my = Mitte des Felds, t = Sekunden seit dem ersten Buchstaben */
  stelle(M4, mx, my, t, takt = .075) { this.g.visible = true; const V = new THREE.Vector3(), E = new THREE.Euler(), Q = new THREE.Quaternion(), Q0 = new THREE.Quaternion().setFromRotationMatrix(M4); let neu = 0; this.l.forEach((q, i) => { const u = (t - i * takt) / .30; q.o.visible = !!q.da && u > 0; if (!q.o.visible) return; const e = 1 - kl(u), f = e * e; V.set(mx + q.x + f * (wurf(i, 41) - .5) * 1.6, my + q.y - f * .9, .012 + .0016 * i + f * 1.5).applyMatrix4(M4); q.o.position.copy(V); E.set(f * 2.4 * (wurf(i, 42) - .3), f * 2.2 * (wurf(i, 43) - .5), q.dr + f * 3 * (wurf(i, 44) - .5)); q.o.quaternion.copy(Q0).multiply(Q.setFromEuler(E)); const p = u >= 1 ? 1 + .10 * Math.exp(-(u - 1) * 5) : 1.1; q.o.scale.set(q.gr * p, q.gr * p, 1); if (u >= 1) neu++; }); return neu; }
  weg() { this.g.visible = false; }
}
/** Großer Holzstempel, Griff zur Kamera (+z), Gummi nach hinten */
export function stempelBau(sz, H) { const g = Gr(sz), rb = (a, b, c, r) => new RoundedBoxGeometry(a, b, c, 3, r); M(alsHolz(rb(1.46, .66, .16, .04), '#54331c'), H, g, 0, 0, .12); M(rb(1.40, .60, .05, .01), new THREE.MeshStandardMaterial({ color: '#5c120b', roughness: .7 }), g, 0, 0, .02); M(alsHolz(new THREE.CylinderGeometry(.10, .15, .46, 20), '#6b2417', { glanz: 1 }), H, g, 0, 0, .42, PI / 2); M(alsHolz(new THREE.SphereGeometry(.20, 24, 16), '#6b2417', { glanz: 1 }), H, g, 0, 0, .74); g.visible = false; return g; }
