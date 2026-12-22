/* Die Jury spinnt - das Puppentheater als 3D-Szene (three.js).

   Quelle fuer den Beamer; gebaut wird mit build.js zu einem klassischen Skript.
   Alles ist im Code erzeugt: keine Modelle, keine Bilder, nichts aus dem Netz.

   Aufbau:
   - Feder: jede Bewegung hat ein Ziel und schwingt dorthin. So entstehen
     Ueberschwingen und Nachlauf von selbst statt aus festen Kurven.
   - Puppe: Klappmaul-Handpuppe. Kopf und Unterkiefer sind zwei Schalen mit
     Filzplatte dazwischen - so sind echte Handpuppen gebaut.
   - fell(): Schalen-Technik. N Huellen uebereinander, jede laesst nur den
     Querschnitt der Fasern stehen. Kein Bild kann das ersetzen, sobald Licht
     streift.
   Der Ablauf laeuft in festen Schritten von 1/120 s: dieselbe Zeit ergibt immer
   dasselbe Bild (gebraucht fuer Standbilder und Film). */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const klemm = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const weich = x => { x = klemm(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const misch = (a, b, t) => a + (b - a) * t;
let saat = 7;
const zufall = () => { saat = (saat * 16807) % 2147483647; return (saat - 1) / 2147483646; };
const hash = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
function rausch(x, y = 0) { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), h = (a, b) => hash(a + b * 57.3);
  return misch(misch(h(i, j), h(i + 1, j), u), misch(h(i, j + 1), h(i + 1, j + 1), u), v); }

class Feder {
  constructor(x = 0, k = 170, d = 15) { this.x = this.z = x; this.v = 0; this.k = k; this.d = d; }
  schritt(dt) { this.v += ((this.z - this.x) * this.k - this.v * this.d) * dt; this.x += this.v * dt; }
}

/* ── Texturen ── */
function leinwand(w, h, malen) { const c = document.createElement('canvas'); c.width = w; c.height = h; malen(c.getContext('2d'), w, h); return c; }
function tex(c, farbe = true, rx = 1, ry = 1) { const t = new THREE.CanvasTexture(c); if (farbe) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; return t; }
const webe = () => leinwand(256, 256, (g, w, h) => { const d = g.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const a = Math.sin(x * Math.PI / 4) * Math.sin(y * Math.PI / 4 + ((x >> 3) & 1) * Math.PI), n = zufall(); const v = 128 + a * 55 + (n - .5) * 60; const i = (y * w + x) * 4; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); });
const holz = (hell, dunkel) => leinwand(1024, 512, (g, w, h) => { const d = g.createImageData(w, h), a = new THREE.Color(hell), b = new THREE.Color(dunkel); a.convertLinearToSRGB(); b.convertLinearToSRGB();
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const wx = x / w * 5, wy = y / h * 9; const r = rausch(wx * .7, wy * 1.6) * 5 + wy * 1.3; let v = .5 + .5 * Math.sin(r * 5.4); v = v * .55 + rausch(wx * 3, y * .9) * .3 + rausch(wx * 26, y * .55) * .25; v = klemm(v); const i = (y * w + x) * 4; d.data[i] = misch(b.r, a.r, v) * 255; d.data[i + 1] = misch(b.g, a.g, v) * 255; d.data[i + 2] = misch(b.b, a.b, v) * 255; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); });

/* ── Fell / Plueschfilz ── */
function fell(geo, farbe, { laenge = .05, schalen = 14, dichte = 34, haengen = .25, spitze = 1.25, dick = .5, wirr = .25 } = {}) {
  const grp = new THREE.Group(), c = new THREE.Color(farbe);
  const grund = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: c.clone().multiplyScalar(.5), roughness: 1 }));
  grund.castShadow = grund.receiveShadow = true; grp.add(grund);
  const m = new THREE.MeshStandardMaterial({ color: c, roughness: .96, side: THREE.FrontSide });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uL: { value: laenge }, uN: { value: schalen }, uD: { value: dichte }, uH: { value: haengen }, uS: { value: spitze }, uB: { value: dick }, uW: { value: wirr } });
    s.vertexShader = 'uniform float uL,uN,uH,uW; varying float vS; varying vec3 vP;\n' + s.vertexShader.replace('#include <begin_vertex>', `
      float s0 = (float(gl_InstanceID) + 1.) / uN; vS = s0; vP = position;
      vec3 kaemm = vec3(sin(position.y * 9. + position.x * 5.), -1.2, cos(position.x * 8. + position.z * 6.)) * uW;
      vec3 transformed = position + (normal + kaemm * s0 + vec3(0., -uH * s0 * s0, 0.)) * uL * s0;`);
    s.fragmentShader = `uniform float uD,uS,uB; varying float vS; varying vec3 vP;
      float hz(vec3 p){ p = fract(p * vec3(.1031,.1030,.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
      ` + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      vec3 q = vP * uD; q += .35 * sin(q.yzx * 1.7); vec3 zelle = floor(q); float hh = hz(zelle), hg = hz(floor(vP * uD * .13) + 7.);
      vec3 mitte = fract(q) - .5 - (vec3(hz(zelle + 3.), hz(zelle + 5.), hz(zelle + 9.)) - .5) * .5;
      float hoch = .45 + .55 * hh; if (vS > hoch || length(mitte) > uB * (1. - vS / hoch) + .1) discard;
      diffuseColor.rgb *= mix(.42, uS, pow(vS, .8)) * (.82 + .3 * hh) * (.9 + .2 * hg);`);
  };
  m.customProgramCacheKey = () => 'fell';
  const inst = new THREE.InstancedMesh(geo, m, schalen), e = new THREE.Matrix4();
  for (let i = 0; i < schalen; i++) inst.setMatrixAt(i, e);
  inst.receiveShadow = true; inst.frustumCulled = false; grp.add(inst);
  return grp;
}
function verform(geo, f) { const p = geo.attributes.position, v = V(0, 0, 0); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); f(v); p.setXYZ(i, v.x, v.y, v.z); } geo.computeVertexNormals(); return geo; }

/* ── Stoffe ── */
let S = null;
function stoffe() {
  if (S) return S;
  const w = webe();
  const tuch = (farbe, glanz, rx = 8) => new THREE.MeshPhysicalMaterial({ color: farbe, roughness: .82, sheen: 1, sheenRoughness: .38, sheenColor: new THREE.Color(glanz), bumpMap: tex(w, false, rx, rx), bumpScale: .9, side: THREE.DoubleSide });
  const h1 = holz('#9A5A2E', '#4A2411'), h2 = holz('#6E3B1E', '#2B130A');
  const brett = (c, rx, ry, r = .42) => new THREE.MeshPhysicalMaterial({ map: tex(c, true, rx, ry), bumpMap: tex(c, false, rx, ry), bumpScale: .6, roughness: r, clearcoat: .45, clearcoatRoughness: .3 });
  S = { tuch, samt: tuch('#8E0F1E', '#FF6A6A', 14), samtBlau: tuch('#0D2E3C', '#3F93A8', 16), holzHell: brett(h1, 1.6, .5), holzDunkel: brett(h2, 2, .6, .5),
    messing: new THREE.MeshPhysicalMaterial({ color: '#D9A441', metalness: 1, roughness: .4 }),
    augweiss: new THREE.MeshPhysicalMaterial({ color: '#FBF7EC', roughness: .22, clearcoat: 1, clearcoatRoughness: .06 }),
    schwarz: new THREE.MeshPhysicalMaterial({ color: '#0B0709', roughness: .12, clearcoat: 1, clearcoatRoughness: .03 }),
    maul: new THREE.MeshPhysicalMaterial({ color: '#5C0F1A', roughness: .9, sheen: 1, sheenColor: new THREE.Color('#B03040'), side: THREE.DoubleSide }),
    zunge: new THREE.MeshPhysicalMaterial({ color: '#E4606C', roughness: .7, sheen: 1, sheenColor: new THREE.Color('#FFB0B0') }),
    zahn: new THREE.MeshPhysicalMaterial({ color: '#FFF6DE', roughness: .35, clearcoat: .6 }) };
  return S;
}
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; };

/* ── Die Puppe ── */
const FIGUREN = {
  kroko: { fell: '#5F9A34', stoff: '#15131C', glanz: '#6C78A8', schnitt: 1.72, auge: [.27, .5, .2, .19], braue: '#3C6A1E', nase: null,
    form: v => { const vorn = klemm((v.z + .05) / .62); v.z += vorn * vorn * .62; v.x *= 1 - vorn * .16; if (v.y > 0) v.y *= 1 - vorn * .52; else v.y *= 1 - vorn * .35; } },
  oma: { fell: '#F0AE82', stoff: '#6A3A92', glanz: '#D9A6FF', schnitt: 1.86, auge: [.225, .13, .5, .165], braue: '#D9D6E2', nase: ['#E98B6C', .125],
    form: v => { v.y *= .96; v.x *= 1.04; } },
  koenig: { fell: '#F2B48C', stoff: '#A3142C', glanz: '#FF8C9C', schnitt: 1.9, auge: [.215, .14, .5, .16], braue: '#F4EFE3', nase: ['#E8785C', .15],
    form: v => { v.y *= 1.1; v.x *= .96; } },
};
class Puppe {
  constructor(key, x) {
    const s = stoffe(), f = FIGUREN[key]; this.key = key; this.f = f;
    this.wurzel = new THREE.Group(); this.wurzel.position.set(x, 0, 0); this.x0 = x;
    const F = (z, k, d) => new Feder(z, k, d);
    this.p = { y: F(-2.6, 130, 11), x: F(0, 90, 13), z: F(0, 90, 13), neig: F(0, 120, 10), dreh: F(0, 110, 13), nick: F(0, 130, 12), roll: F(0, 110, 10), maul: F(.04, 420, 24), lid: F(.12, 500, 38), unter: F(0, 300, 30), braue: F(0, 260, 18), braueH: F(0, 260, 18), bx: F(0, 420, 36), by: F(0, 420, 36), auge: F(1, 300, 16),
      lx: F(-.62, 120, 11), ly: F(.1, 120, 11), lz: F(.42, 120, 11), rx: F(.62, 120, 11), ry: F(.1, 120, 11), rz: F(.42, 120, 11), quetsch: F(0, 240, 13) };
    // Rumpf: Stoffschlauch mit Falten
    const prof = [[.62, -1.7], [.6, -1.1], [.55, -.5], [.5, -.05], [.42, .32], [.27, .56], [.2, .66]].map(a => new THREE.Vector2(...a));
    const rumpf = verform(new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(50), 90), v => { const w = Math.atan2(v.z, v.x), t = klemm((.6 - v.y) / 1.6); const r = 1 + Math.sin(w * 9 + v.y * 2 + Math.sin(v.y * 5)) * .07 * t + Math.sin(w * 4 + 1) * .04 * t; v.x *= r; v.z *= r * .85; });
    this.leib = new THREE.Group(); this.wurzel.add(this.leib); this.stoff = s.tuch(f.stoff, f.glanz, 5);
    this.leib.add(mesh(rumpf, this.stoff));
    // Kopf
    this.kopf = new THREE.Group(); this.kopf.position.set(0, .62, 0); this.leib.add(this.kopf);
    const R = .62; this.schale = new THREE.Group(); this.schale.position.y = .52; this.kopf.add(this.schale);
    const kugel = (a, b) => verform(new THREE.SphereGeometry(R, 72, 40, 0, Math.PI * 2, a, b), f.form);
    const kurz = key === 'kroko' ? { laenge: .035, dichte: 46, dick: .55, schalen: 10 } : { laenge: .03, dichte: 58, dick: .6, schalen: 10, haengen: .1, spitze: 1.12 };
    this.schale.add(fell(kugel(0, f.schnitt), f.fell, kurz));
    const yS = Math.cos(f.schnitt) * R;
    const platte = () => { const g = new THREE.CircleGeometry(R * Math.sin(f.schnitt) * .985, 64); g.rotateX(-Math.PI / 2); g.translate(0, yS, 0); return verform(g, f.form); };
    this.schale.add(mesh(platte(), s.maul));
    this.kiefer = new THREE.Group(); this.kiefer.position.set(0, yS * (key === 'kroko' ? .9 : 1), -.42); this.schale.add(this.kiefer);
    const unten = new THREE.Group(); unten.position.copy(this.kiefer.position).negate(); this.kiefer.add(unten);
    unten.add(fell(kugel(f.schnitt, Math.PI - f.schnitt), f.fell, kurz)); unten.add(mesh(platte(), s.maul));
    const zunge = mesh(new THREE.SphereGeometry(.2, 32, 16), s.zunge, 0, yS + .01, key === 'kroko' ? .55 : .24); zunge.scale.set(1, .22, key === 'kroko' ? 2.3 : 1.35); unten.add(zunge);
    // Augen
    this.augen = [-1, 1].map(sx => { const [ax, ay, az, r] = f.auge, g = new THREE.Group(); g.position.set(sx * ax, ay, az); this.schale.add(g);
      g.add(mesh(new THREE.SphereGeometry(r, 40, 28), s.augweiss)); const pup = new THREE.Group(); g.add(pup);
      const iris = mesh(new THREE.SphereGeometry(r * 1.012, 32, 16, 0, Math.PI * 2, 0, .52), s.schwarz); iris.rotation.x = Math.PI / 2; pup.add(iris);
      const lidM = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(f.fell).multiplyScalar(.78), roughness: .9, sheen: 1, sheenColor: new THREE.Color(f.fell), side: THREE.DoubleSide });
      const lid = o => { const l = mesh(new THREE.SphereGeometry(r * 1.07, 36, 18, 0, Math.PI, 0, Math.PI), lidM); const h = new THREE.Group(); l.rotation.x = o ? -Math.PI / 2 : Math.PI / 2; h.add(l); g.add(h); return h; };
      return { g, pup, oben: lid(true), unten: lid(false), sx, r }; });
    this.brauen = [-1, 1].map(sx => { const [ax, ay, az, r] = f.auge, g = new THREE.Group(); const b = fell(verform(new THREE.CapsuleGeometry(.045, r * 1.35, 8, 20).rotateZ(Math.PI / 2), v => { v.y -= v.x * v.x * 1.3; }), f.braue, { laenge: .075, dichte: 40, schalen: 12, haengen: .1, wirr: .5 }); g.add(b); g.position.set(sx * ax, ay + r * (key === 'kroko' ? .98 : 1.28), az + r * (key === 'kroko' ? .72 : .78)); this.schale.add(g); return { g, sx, y0: g.position.y }; });
    if (f.nase) this.schale.add(fell(new THREE.SphereGeometry(f.nase[1], 32, 24).translate(0, -.03, R + .05), f.nase[0], { laenge: .02, dichte: 70, schalen: 8, haengen: 0, spitze: 1.15 }));
    // Arme und Haende
    this.arme = [-1, 1].map(sx => { const arm = mesh(new THREE.BufferGeometry(), this.stoff); this.leib.add(arm); const hand = new THREE.Group(); this.leib.add(hand);
      hand.add(fell(verform(new THREE.SphereGeometry(.15, 32, 24), v => { v.y *= 1.12; v.z *= .72; }), f.fell, { laenge: .022, dichte: 60, schalen: 8, haengen: .05, spitze: 1.12 }));
      hand.add(fell(new THREE.CapsuleGeometry(.05, .09, 6, 16).rotateZ(sx * .7).translate(-sx * .13, .06, .03), f.fell, { laenge: .02, dichte: 60, schalen: 7, haengen: .05, spitze: 1.12 }));
      const bund = mesh(new THREE.TorusGeometry(.115, .04, 12, 28).rotateX(Math.PI / 2), this.stoff, 0, -.14, 0); hand.add(bund); return { arm, hand, sx }; });
    this['kleide_' + key](s, R, yS, unten);
    // Kelle
    this.kelle = new THREE.Group(); const stiel = mesh(new THREE.CylinderGeometry(.03, .036, .95, 16), s.holzHell, 0, .32, 0); this.kelle.add(stiel);
    this.kelleC = leinwand(512, 512, () => {}); this.kelleT = tex(this.kelleC); const scheibe = mesh(new THREE.CylinderGeometry(.36, .36, .05, 64), [s.holzHell, new THREE.MeshPhysicalMaterial({ map: this.kelleT, roughness: .5, clearcoat: .5 }), s.holzHell], 0, 1.08, 0); scheibe.rotation.set(Math.PI / 2, Math.PI / 2, 0); this.kelle.add(scheibe);
    this.kelle.add(mesh(new THREE.TorusGeometry(.365, .035, 16, 64), s.messing, 0, 1.08, 0)); this.kelle.visible = false; this.arme[1].hand.add(this.kelle); this.kelle.position.set(0, .05, .1);
    this.blinz = 1 + hash(x) * 2;
  }
  zeigeNote(n) { const g = this.kelleC.getContext('2d'); g.fillStyle = '#FFF3D6'; g.fillRect(0, 0, 512, 512); g.fillStyle = n === 0 ? '#B3121F' : n === 3 ? '#0E7A3B' : '#20161A'; g.font = "900 400px 'Bebas Neue', Impact, sans-serif"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), 256, 282); this.kelleT.needsUpdate = true; this.kelle.visible = true; }
  kleide_kroko(s, R, yS, unten) {
    const zahn = (g, n, oben) => { for (let i = 0; i < n; i++) { const w = misch(-1.25, 1.25, i / (n - 1)) + Math.PI / 2, v = V(Math.cos(w) * R * .93, yS, Math.sin(w) * R * .93); this.f.form(v); const h = .1 + hash(i + (oben ? 0 : 50)) * .05, z = mesh(new THREE.ConeGeometry(.036, h, 12), s.zahn, v.x, v.y + (oben ? -h / 2 : h / 2), v.z); if (oben) z.rotation.x = Math.PI; g.add(z); } };
    zahn(this.schale, 17, true); zahn(unten, 16, false);
    [-1, 1].forEach(sx => { this.schale.add(fell(new THREE.SphereGeometry(.24, 32, 24).translate(sx * .27, .44, .12), this.f.fell, { laenge: .035, dichte: 46, schalen: 10 })); const nl = mesh(new THREE.SphereGeometry(.036, 16, 12), s.schwarz, sx * .13, .185, 1.09); nl.scale.y = .7; this.schale.add(nl); });
    // Richterperuecke: Lockenrollen
    const per = { laenge: .05, dichte: 40, schalen: 12, haengen: .3, spitze: 1.18 }, weiss = '#EDE6D6';
    this.schale.add(fell(new THREE.SphereGeometry(.6, 48, 32, 0, Math.PI * 2, 0, 1.25).scale(1.06, .98, .9).translate(0, .12, -.2), weiss, per));
    [-1, 1].forEach(sx => { for (let r = 0; r < 5; r++) for (let k = 0; k < 2; k++) this.schale.add(fell(new THREE.TorusGeometry(.085, .05, 14, 26).rotateY(Math.PI / 2 + sx * .3).translate(sx * (.6 + k * .07 + (r > 2 ? .03 : 0)), .28 - r * .19, -.1 - k * .22), weiss, { ...per, laenge: .03, schalen: 9 })); });
    const beff = verform(new THREE.PlaneGeometry(.3, .42, 10, 14), v => { v.x *= 1 + (.21 - v.y) * .7; v.z = .02 * Math.sin(v.x * 40); }); const bm = s.tuch('#EFE9DC', '#ffffff', 2); [-1, 1].forEach(sx => { const b = mesh(beff, bm, sx * .11, .34, .43); b.rotation.set(-.12, sx * .2, sx * .12); this.leib.add(b); });
  }
  kleide_oma(s, R) {
    const h = '#D5D2E0', o = { laenge: .1, dichte: 30, schalen: 16, haengen: .55, spitze: 1.25, wirr: .5 };
    this.schale.add(fell(verform(new THREE.SphereGeometry(.645, 56, 36, 0, Math.PI * 2, 0, 1.5), v => { v.applyAxisAngle(V(1, 0, 0), -.62); v.y += .05; }), h, o));
    this.schale.add(fell(new THREE.SphereGeometry(.27, 40, 28).scale(1, .86, 1).translate(0, .74, -.12), h, o));
    [-1, 1].forEach(sx => this.schale.add(mesh(new THREE.CylinderGeometry(.014, .014, .78, 10).rotateZ(sx * 1.05).translate(0, .8, -.05), s.messing)));
    const dr = new THREE.MeshPhysicalMaterial({ color: '#2A1220', roughness: .2, clearcoat: 1 }); [-1, 1].forEach(sx => { this.schale.add(mesh(new THREE.TorusGeometry(.205, .02, 14, 48), dr, sx * .235, .12, .67)); this.schale.add(mesh(new THREE.SphereGeometry(.05, 20, 14).scale(1, .9, .6), s.messing, sx * .64, -.12, .05)); }); this.schale.add(mesh(new THREE.TorusGeometry(.05, .017, 10, 20, Math.PI).translate(0, .14, .68), dr));
    const kr = s.tuch('#F1E6F7', '#fff', 3); this.leib.add(mesh(verform(new THREE.TorusGeometry(.3, .1, 14, 90).rotateX(Math.PI / 2), v => { const w = Math.atan2(v.z, v.x); v.y += Math.sin(w * 16) * .035 + .5; v.z *= .95; }), kr)); this.leib.add(mesh(new THREE.SphereGeometry(.075, 24, 18).scale(1, 1.2, .6), s.messing, 0, .4, .43));
  }
  kleide_koenig(s, R, yS, unten) {
    const w = '#F4EEE0', o = { laenge: .15, dichte: 26, schalen: 20, haengen: .7, spitze: 1.2, wirr: .55 };
    unten.add(fell(verform(new THREE.SphereGeometry(.585, 56, 36, 0, Math.PI * 2, 1.72, 1.43), v => { v.z = v.z * .86 + .12; v.y = v.y * 1.3 - .06; }), w, o));
    [-1, 1].forEach(sx => { this.schale.add(fell(verform(new THREE.CapsuleGeometry(.07, .2, 8, 20).rotateZ(Math.PI / 2), v => { v.y -= v.x * v.x * 2; }).rotateZ(sx * -.25).translate(sx * .16, -.15, .62), w, { ...o, laenge: .09, schalen: 14 })); this.schale.add(fell(new THREE.SphereGeometry(.2, 28, 20).scale(.6, 1.6, 1).translate(sx * .56, .0, -.05), w, { ...o, laenge: .1, schalen: 14 })); });
    const kr = new THREE.Group(); kr.position.set(0, .54, -.02); kr.rotation.set(-.1, 0, .09); this.schale.add(kr); this.krone = kr;
    const reif = verform(new THREE.CylinderGeometry(.47, .43, .42, 100, 12, true), v => { const a = Math.atan2(v.z, v.x), z = Math.abs(((a / (Math.PI * 2) * 7) % 1 + 1) % 1 - .5) * 2; if (v.y > 0) v.y = .0 + (v.y / .21) * (.06 + z * .26); }); const gold = s.messing.clone(); gold.roughness = .5; gold.side = THREE.DoubleSide; kr.add(mesh(reif, gold)); kr.add(mesh(new THREE.TorusGeometry(.437, .035, 14, 80).rotateX(Math.PI / 2), gold, 0, -.2, 0));
    for (let i = 0; i < 7; i++) { const a = (i + .5) / 7 * Math.PI * 2, b = i / 7 * Math.PI * 2; kr.add(mesh(new THREE.SphereGeometry(.045, 20, 14), gold, Math.cos(b) * .5, .34, Math.sin(b) * .5)); const st = mesh(new THREE.OctahedronGeometry(.062, 1), new THREE.MeshPhysicalMaterial({ color: i % 2 ? '#1450C8' : '#D0102C', roughness: .05, clearcoat: 1, emissive: i % 2 ? '#0A2A80' : '#700010', emissiveIntensity: .5 }), Math.cos(a) * .455, -.09, Math.sin(a) * .455); kr.add(st); }
    this.leib.add(fell(new THREE.TorusGeometry(.37, .13, 18, 70).rotateX(Math.PI / 2).scale(1, .8, .92).translate(0, .42, 0), w, { ...o, laenge: .07, schalen: 13, haengen: .4 }));
  }
  /** Zielwerte setzen, z. B. {neig:.2, maul:.8} */
  z(o) { for (const k in o) this.p[k].z = o[k]; return this; }
  stoss(o) { for (const k in o) this.p[k].v += o[k]; return this; }
  schritt(dt, t) {
    for (const k in this.p) this.p[k].schritt(dt);
    if (t > this.blinz) { this.blinz = t + 1.4 + hash(t + this.x0) * 2.6; this.zu = t; }
  }
  stelle(t) {
    const p = this.p, i = this.x0 * 3.1, at = Math.sin(t * 2.1 + i);
    this.wurzel.position.set(this.x0 + p.x.x, p.y.x + at * .012, p.z.x);
    const q = klemm(p.y.v * .018 + p.quetsch.x, -.16, .2); this.leib.scale.set(1 - q * .5, 1 + q, 1 - q * .5);
    this.leib.rotation.z = p.neig.x + Math.sin(t * 1.3 + i) * .018; this.leib.rotation.x = -p.neig.v * .004;
    this.kopf.rotation.set(p.nick.x + Math.sin(t * 1.7 + i) * .02, p.dreh.x + Math.sin(t * .9 + i) * .03, p.roll.x - p.neig.v * .025);
    this.kiefer.rotation.x = Math.max(0, p.maul.x) * (this.key === 'kroko' ? .55 : .5); this.schale.rotation.x = -Math.max(0, p.maul.x) * .16;
    const bl = this.zu !== undefined ? klemm(1 - Math.abs((t - this.zu - .07) / .07)) : 0;
    this.augen.forEach(a => { a.g.scale.setScalar(p.auge.x); a.pup.rotation.set(-p.by.x, p.bx.x, 0); const l = Math.max(p.lid.x, bl); a.oben.rotation.set(misch(-1.45, .02, l), 0, a.sx * -p.braue.x * .5); a.unten.rotation.x = misch(1.5, .1, Math.max(p.unter.x, bl * .5)); });
    this.brauen.forEach(b => { b.g.rotation.z = b.sx * p.braue.x; b.g.position.y = b.y0 + p.braueH.x * .13 - Math.max(0, p.lid.x) * .05; });
    this.arme.forEach((a, k) => { const h = k ? [p.rx, p.ry, p.rz] : [p.lx, p.ly, p.lz], ziel = V(h[0].x, h[1].x + Math.sin(t * 1.9 + i + k) * .015, h[2].x), sch = V(a.sx * .3, .3, .08); const mid = sch.clone().lerp(ziel, .5).add(V(a.sx * .16, -.16, .04)); const kurve = new THREE.QuadraticBezierCurve3(sch, mid, ziel); a.arm.geometry.dispose(); a.arm.geometry = verform(new THREE.TubeGeometry(kurve, 22, .125, 18), () => {}); a.hand.position.copy(ziel); const r = ziel.clone().sub(mid); a.hand.rotation.set(klemm(r.z * .9, -.6, .9) + (h[2].v * .02), 0, -Math.atan2(r.x, Math.max(.12, r.y + .25)) * .55 + (h[0].v * -.03)); });
  }
}

/* ── Buehne ── */
export class Buehne {
  constructor(canvas, w, h, { titel = 'Bebas Neue' } = {}) {
    saat = 7; const s = stoffe(); this.t = 0; this.plan = []; this.kam = []; this.wackel = new Feder(0, 500, 14); this.schrift = titel;
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: true }); r.setSize(w, h, false); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.0;
    const sz = this.sz = new THREE.Scene(); sz.background = new THREE.Color('#070308'); sz.fog = new THREE.Fog('#0A0510', 13, 30);
    sz.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), .04).texture; sz.environmentIntensity = .16;
    this.k = new THREE.PerspectiveCamera(30, w / h, .1, 60);
    // Licht: warmer Verfolger mit Schatten, kuehle Kante von hinten, Rampenlicht
    const spot = (f, i, pos, ziel, win, sch) => { const l = new THREE.SpotLight(f, i, 0, win, .7, 1.6); l.position.copy(pos); l.target.position.copy(ziel); if (sch) { l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.bias = -.0004; l.shadow.normalBias = .03; l.shadow.radius = 5; l.shadow.camera.near = 3; l.shadow.camera.far = 24; } sz.add(l, l.target); return l; };
    this.haupt = spot('#FFE0B4', 175, V(-4.5, 7.5, 9), V(0, 1.2, 0), .5, true); this.fuell = spot('#FF9E62', 26, V(6, 4, 9), V(0, 1, 0), .6); this.kante = spot('#6FA8FF', 85, V(5, 6.5, -4.2), V(0, 1.2, 0), .7); this.kante2 = spot('#FF4A7A', 48, V(-6, 5, -3.6), V(0, 1.2, 0), .7);
    sz.add(new THREE.HemisphereLight('#5C4A78', '#2A1010', .35));
    // Hintergrundsamt
    const falten = (g, a, n) => verform(g, v => { v.z += Math.sin(v.x * n + Math.sin(v.y * .8) * .4) * a + Math.sin(v.x * n * 2.3 + 1) * a * .35; });
    const hint = mesh(falten(new THREE.PlaneGeometry(18, 9, 260, 20), .17, 4.6), s.samtBlau, 0, 3, -2.6); sz.add(hint);
    // Goldene Waage auf dem Samt
    const wa = new THREE.Group(); wa.position.set(0, 2.55, -2.1); sz.add(wa); this.waage = wa; const gm = s.messing; wa.add(mesh(new THREE.CylinderGeometry(.05, .09, 2.6, 24), gm, 0, -.3, 0), mesh(new THREE.SphereGeometry(.13, 24, 18), gm, 0, 1.05, 0)); const bal = this.balken = new THREE.Group(); bal.position.y = .85; wa.add(bal); bal.add(mesh(new THREE.CapsuleGeometry(.045, 2.6, 8, 20).rotateZ(Math.PI / 2), gm)); this.schalen = [-1, 1].map(sx => { const g = new THREE.Group(); g.position.set(sx * 1.3, 0, 0); bal.add(g); for (let i = 0; i < 3; i++) { const a = i / 3 * 6.283, c = new THREE.CatmullRomCurve3([V(0, 0, 0), V(Math.cos(a) * .36, -.85, Math.sin(a) * .36)]); g.add(mesh(new THREE.TubeGeometry(c, 4, .009, 6), gm)); } const sch = mesh(new THREE.SphereGeometry(.4, 40, 14, 0, 6.283, 2.1, 1.05), new THREE.MeshStandardMaterial({ color: '#C8923A', metalness: .7, roughness: .6, side: THREE.DoubleSide }), 0, -.62, 0); g.add(sch); return g; });
    // Richterbank
    const bank = new THREE.Group(); sz.add(bank); const B = (w, h, d, m, x, y, z, rad = .04) => { const o = mesh(new RoundedBoxGeometry(w, h, d, 5, rad), m, x, y, z); bank.add(o); return o; };
    B(9.4, .16, 1.0, s.holzHell, 0, -.04, .95, .06); B(9.1, 2.6, .5, s.holzDunkel, 0, -1.4, .95); B(9.3, .12, .72, s.holzHell, 0, -.19, .98, .05);
    this.schilder = [-2.75, 0, 2.75].map(x => { B(2.45, 1.3, .1, s.holzHell, x, -1.02, 1.2, .05); B(2.2, 1.06, .1, s.holzDunkel, x, -1.02, 1.235, .04); const c = leinwand(1024, 240, () => {}), t = tex(c); const sch = mesh(new RoundedBoxGeometry(1.9, .44, .06, 4, .03), [s.messing, s.messing, s.messing, s.messing, new THREE.MeshPhysicalMaterial({ map: t, metalness: .55, roughness: .55, bumpMap: t, bumpScale: 1.2 }), s.messing], x, -.92, 1.31); sz.add(sch); return { c, t }; });
    [-4.12, -1.375, 1.375, 4.12].forEach(x => { B(.2, 1.5, .2, s.holzHell, x, -1.0, 1.24, .05); const kn = mesh(new THREE.SphereGeometry(.13, 28, 20), s.messing, x, .1, 1.24); bank.add(kn); });
    // Buehnenkante und Rampenlichter
    sz.add(mesh(new RoundedBoxGeometry(11.6, .5, 1.5, 5, .06), s.holzHell, 0, -2.36, 2.0));
    { const l = spot('#1E9DB8', 46, V(-3, -1.2, -1.2), V(-1.5, 3.4, -2.8), .8), k = spot('#B0308A', 40, V(3.4, -1.2, -1.2), V(2, 3.4, -2.8), .8); this.boden = [l, k]; }
    this.lampen = []; for (let i = 0; i < 11; i++) { const x = -4.5 + i * .9, m = new THREE.MeshStandardMaterial({ color: '#FFE9C0', emissive: '#FFC36B', emissiveIntensity: 5 }); const l = mesh(new THREE.SphereGeometry(.075, 20, 14), m, x, -1.92, 2.3); l.castShadow = false; sz.add(l); this.lampen.push(m); const h = mesh(new THREE.SphereGeometry(.17, 28, 14, 0, 6.283, 0, 1.5), s.messing.clone(), x, -1.94, 2.38); h.material.side = THREE.DoubleSide; h.rotation.x = 1.35; sz.add(h); }
    this.rampe = new THREE.RectAreaLight ? new THREE.PointLight('#FF9A45', 1.5, 9, 1.3) : null; this.rampe.position.set(0, -2.4, 4.6); sz.add(this.rampe);
    // Vorhang
    this.auf = new Feder(0, 22, 7.6); this.vor = [-1, 1].map(sx => { const g = new THREE.PlaneGeometry(1, 1, 190, 46), o = mesh(g, s.samt); o.userData = { sx, u: g.attributes.uv.array.slice() }; sz.add(o); return o; }); this.vorhang();
    // Bogen: Schabracke mit Fransen
    const sw = new THREE.PlaneGeometry(1, 1, 60, 24); for (let i = 0; i < 5; i++) { const x = -4 + i * 2, g = sw.clone(); verform(g, v => { const u = v.x + .5, w = .5 - v.y, d = Math.sin(u * Math.PI); v.set((u - .5) * 2.15, -w * (.3 + d * .42), .12 * d * Math.sin(w * 15 + d * 2) + .1 * d); }); sz.add(mesh(g, s.samt, x, 4.78, 2.12 + (i % 2) * .09)); const fr = new THREE.InstancedMesh(new THREE.CylinderGeometry(.013, .02, .2, 6), s.messing, 74), m = new THREE.Matrix4(); for (let k = 0; k < 74; k++) { const u = k / 73, d = Math.sin(u * Math.PI); m.makeRotationZ((hash(k) - .5) * .16); m.setPosition((u - .5) * 2.15, -(.3 + d * .42) - .08, .12 * d * Math.sin(15 + d * 2) + .1 * d); fr.setMatrixAt(k, m); } fr.position.set(x, 4.78, 2.12 + (i % 2) * .09); fr.castShadow = true; sz.add(fr); }
    { const st = mesh(new RoundedBoxGeometry(11.4, .34, .5, 5, .08), s.messing, 0, 4.88, 2.12); sz.add(st); }
    // Lichtkegel und Staub
    this.kegel = [[-3.4, 6.4, 2.4, .32], [3.6, 6.4, 1.6, -.34]].map(([x, y, z, n]) => { const g = new THREE.ConeGeometry(1.7, 9, 48, 1, true).translate(0, -4.5, 0), m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { t: { value: 0 }, f: { value: new THREE.Color('#FFD59A') }, a: { value: .05 } }, vertexShader: 'varying vec2 u; varying vec3 n,v; void main(){ u=uv; vec4 p=modelViewMatrix*vec4(position,1.); n=normalize(normalMatrix*normal); v=normalize(-p.xyz); gl_Position=projectionMatrix*p; }', fragmentShader: 'uniform float t,a; uniform vec3 f; varying vec2 u; varying vec3 n,v; void main(){ float k=pow(abs(dot(n,v)),2.4); float s=.8+.2*sin(u.x*40.+t*.6)*sin(u.x*17.-t*.4); gl_FragColor=vec4(f*k*s*a*pow(u.y,1.5),1.); }' }), o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.rotation.z = n; sz.add(o); return o; });
    { const n = 420, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) p.set([(zufall() - .5) * 11, zufall() * 5 - .4, zufall() * 4.5 - 1.5], i * 3); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { t: { value: 0 }, h: { value: h } }, vertexShader: 'uniform float t,h; varying float a; void main(){ vec3 p=position; p.x+=sin(t*.23+position.y*3.)*.35; p.y+=sin(t*.17+position.x*2.)*.3; p.z+=cos(t*.2+position.x)*.2; vec4 m=modelViewMatrix*vec4(p,1.); a=.5+.5*sin(t*1.3+position.x*9.); gl_PointSize=h*.045/-m.z; gl_Position=projectionMatrix*m; }', fragmentShader: 'varying float a; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(vec3(1.,.82,.55)*smoothstep(.5,0.,d)*a*.32,1.); }' }); this.staub = new THREE.Points(g, m); this.staub.frustumCulled = false; sz.add(this.staub); }
    // Tafel an Seilen
    this.tafel = new THREE.Group(); this.tafel.position.set(0, 4.7, .35); sz.add(this.tafel); this.tf = { y: new Feder(4.2, 60, 8.5), rz: new Feder(0, 30, 2.3), rx: new Feder(0, 34, 2.6) };
    this.tafelC = leinwand(2048, 640, () => {}); this.tafelT = tex(this.tafelC); const kante = new THREE.MeshPhysicalMaterial({ color: '#C79B4A', roughness: .8 }); this.brett = mesh(new RoundedBoxGeometry(5.9, 1.84, .09, 4, .04), [kante, kante, kante, kante, new THREE.MeshPhysicalMaterial({ map: this.tafelT, roughness: .78, sheen: .3 }), kante], 0, -1.42, 0); this.tafel.add(this.brett); [-1, 1].forEach(sx => { const c = new THREE.CatmullRomCurve3([V(sx * 2.5, 4, 0), V(sx * 2.5, -.52, .02)]); this.tafel.add(mesh(new THREE.TubeGeometry(c, 8, .028, 10), new THREE.MeshStandardMaterial({ color: '#C9A86A', roughness: 1 }))); this.tafel.add(mesh(new THREE.TorusGeometry(.07, .022, 12, 24), s.messing, sx * 2.5, -.55, .05)); });
    this.flecken = new THREE.Group(); this.brett.add(this.flecken);
    // Stempel
    this.stC = leinwand(512, 512, () => {}); this.stT = tex(this.stC); this.siegel = new THREE.Group(); const wachs = new THREE.MeshPhysicalMaterial({ color: '#A80F1E', roughness: .3, clearcoat: 1, clearcoatRoughness: .15 }); this.siegel.add(mesh(verform(new THREE.CylinderGeometry(.5, .54, .13, 90, 3), v => { const a = Math.atan2(v.z, v.x), q = 1 + .06 * Math.sin(a * 5 + 1) + .035 * Math.sin(a * 11); v.x *= q; v.z *= q; }).rotateX(Math.PI / 2), wachs)); this.siegel.add(mesh(new THREE.TorusGeometry(.39, .035, 14, 70), wachs, 0, 0, .07)); const zi = mesh(new THREE.CircleGeometry(.38, 48), new THREE.MeshPhysicalMaterial({ map: this.stT, transparent: true, roughness: .3, clearcoat: 1 }), 0, 0, .075); this.siegel.add(zi); this.siegel.visible = false; this.siegel.position.set(2.72, -.78, .12); this.brett.add(this.siegel); this.siS = new Feder(0, 320, 19);
    // Tomate, Tropfen, Schnipsel
    this.tomate = new THREE.Group(); this.tomate.add(mesh(verform(new THREE.SphereGeometry(.17, 36, 26), v => { const a = Math.atan2(v.z, v.x); const q = 1 + .06 * Math.cos(a * 5); v.x *= q; v.z *= q; v.y *= .84; }), new THREE.MeshPhysicalMaterial({ color: '#D3180C', roughness: .16, clearcoat: 1 }))); for (let i = 0; i < 5; i++) { const bl = mesh(new THREE.ConeGeometry(.028, .13, 6), new THREE.MeshStandardMaterial({ color: '#2F7A22' }), Math.cos(i * 1.257) * .05, .145, Math.sin(i * 1.257) * .05); bl.rotation.set(Math.sin(i * 1.257) * 1.35, 0, -Math.cos(i * 1.257) * 1.35); this.tomate.add(bl); } this.tomate.visible = false; sz.add(this.tomate);
    this.tropfen = this.schwarm(new THREE.SphereGeometry(.045, 12, 10), new THREE.MeshPhysicalMaterial({ color: '#C8160B', roughness: .15, clearcoat: 1 }), 70); this.konf = this.schwarm(new THREE.PlaneGeometry(.075, .12), new THREE.MeshPhysicalMaterial({ roughness: .3, metalness: .35, side: THREE.DoubleSide }), 420); const kf = ['#FFC928', '#FF3D6E', '#2FA8FF', '#36D17A', '#FF8A1F', '#B072FF'].map(c => new THREE.Color(c)); for (let i = 0; i < 420; i++) this.konf.m.setColorAt(i, kf[i % 6]);
    // Nachbearbeitung
    const rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: 4 }); this.c = new EffectComposer(r, rt); this.c.setSize(w, h); this.c.addPass(new RenderPass(sz, this.k)); this.c.addPass(new UnrealBloomPass(new THREE.Vector2(w / 2, h / 2), .28, .5, 1.25)); this.c.addPass(new OutputPass()); this.film = new ShaderPass({ uniforms: { tDiffuse: { value: null }, t: { value: 0 } }, vertexShader: 'varying vec2 u; void main(){u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform sampler2D tDiffuse; uniform float t; varying vec2 u; float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);} void main(){ vec2 d=u-.5; float r2=dot(d,d); vec3 c; c.r=texture2D(tDiffuse,u-d*r2*.006).r; c.g=texture2D(tDiffuse,u).g; c.b=texture2D(tDiffuse,u+d*r2*.006).b; c=mix(c,c*c*(3.-2.*c),.22); c*=1.-smoothstep(.16,.62,r2)*.62; c+=(h(u*913.+t)-.5)*.022; gl_FragColor=vec4(c,1.);}' }); this.c.addPass(this.film);
  }
  schwarm(g, mat, n) { const m = new THREE.InstancedMesh(g, mat, n); m.frustumCulled = false; m.castShadow = true; m.count = 0; this.sz.add(m); return { m, n, teile: [], start: 0 }; }
  vorhang() { const a = this.auf.x; this.vor.forEach(o => { const { sx } = o.userData, p = o.geometry.attributes.position, uv = o.geometry.attributes.uv; for (let i = 0; i < p.count; i++) { const u = o.userData.u[i * 2], v = 1 - o.userData.u[i * 2 + 1], breit = misch(5.35, misch(1.25, 1.0, v), a) + Math.sin(v * Math.PI * .85) * -.75 * a * (v > .55 ? misch(1, .35, (v - .55) / .45) : v / .55), aussen = 5.3, x = sx * (aussen - u * breit), dicht = misch(.13, .24, a), ph = u * 62; p.setXYZ(i, x, 4.75 - v * 7.2, 1.82 + Math.sin(ph + Math.sin(v * 3 + u * 4) * misch(.6, .25, a)) * dicht + Math.sin(ph * .43 + 2) * dicht * .45 + this.auf.v * .05 * Math.sin(v * 4 + u * 9) * v); uv.setXY(i, u * 4, v * 2); } p.needsUpdate = true; o.geometry.computeVertexNormals(); }); }
  besetze(liste) { this.puppen = liste.map(([key, name], i) => { const p = new Puppe(key, [-2.75, 0, 2.75][i]); p.wurzel.position.z = 0; this.sz.add(p.wurzel); const { c, t } = this.schilder[i], g = c.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 240); gr.addColorStop(0, '#F6D98C'); gr.addColorStop(1, '#C08A32'); g.fillStyle = gr; g.fillRect(0, 0, 1024, 240); g.fillStyle = '#2A1405'; g.font = `400 150px '${this.schrift}', Impact, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(name.toUpperCase(), 512, 130, 940); t.needsUpdate = true; return p; }); }
  schreibe(text, autor) { const g = this.tafelC.getContext('2d'), W = 2048, H = 640; g.fillStyle = '#F7E7BF'; g.fillRect(0, 0, W, H); for (let i = 0; i < 5000; i++) { g.fillStyle = `rgba(${120 + hash(i) * 80},${80 + hash(i + 9) * 50},30,.06)`; g.fillRect(hash(i * 1.3) * W, hash(i * 2.7) * H, 2 + hash(i) * 14, 1 + hash(i + 3) * 2); } const gr = g.createRadialGradient(W / 2, H / 2, 300, W / 2, H / 2, 1150); gr.addColorStop(0, 'rgba(120,70,10,0)'); gr.addColorStop(1, 'rgba(120,70,10,.42)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.strokeStyle = '#7C1320'; g.lineWidth = 9; g.strokeRect(38, 38, W - 76, H - 76); g.lineWidth = 3; g.strokeRect(58, 58, W - 116, H - 116);
    g.fillStyle = '#1E0E10'; g.textAlign = 'center'; g.textBaseline = 'middle'; let gross = 210, z; do { g.font = `400 ${gross}px '${this.schrift}', Impact, sans-serif`; z = ['']; text.split(' ').forEach(w => { const l = z[z.length - 1], n = l ? l + ' ' + w : w; if (g.measureText(n).width > W - 260) z.push(w); else z[z.length - 1] = n; }); gross -= 8; } while (z.length * gross * 1.02 > H - 190); gross += 8; const y0 = H / 2 - 34 - (z.length - 1) * gross * .51; z.forEach((l, i) => g.fillText(l, W / 2, y0 + i * gross * 1.02 + gross * .05)); g.fillStyle = '#7C1320'; g.font = `400 74px '${this.schrift}', Impact, sans-serif`; g.fillText(autor, W / 2, H - 96); this.tafelT.needsUpdate = true; }
  stempel(n) { const g = this.stC.getContext('2d'); g.clearRect(0, 0, 512, 512); g.fillStyle = '#FFE3B0'; g.font = `400 430px '${this.schrift}', Impact, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), 256, 290); this.stT.needsUpdate = true; this.siegel.visible = true; this.siS.x = 4.5; this.siS.v = -34; this.siS.z = 1; }
  wirf(p, ziel) { this.flug = { t0: this.t, d: .4, von: p.wurzel.position.clone().add(V(.5, 1.35, .7)), ziel }; }
  platsch() { const l = this.flug.ziel; this.tomate.visible = false; this.flug = null; const m = new THREE.MeshPhysicalMaterial({ color: '#BE1409', roughness: .12, clearcoat: 1, clearcoatRoughness: .05 }); const g = new THREE.Group(); g.position.set(l.x, l.y, .05); const bl = (x, y, r, sy = 1) => { const o = mesh(new THREE.SphereGeometry(r, 24, 16), m, x, y, 0); o.scale.set(1, sy, .3); g.add(o); return o; };
    // Klatsch: ein Fladen mit Zacken, am Rand dick und rund wie echter Saft
    const n = 150, ringe = 16, pos = [], idx = [], rand = w => { let q = .27 + .05 * Math.sin(w * 3 + 1) + .03 * Math.sin(w * 7); for (let i = 0; i < 13; i++) { const c = i / 13 * 6.283 + hash(i) * .35, d = Math.abs(((w - c + 9.425) % 6.283) - 3.1416); q += (.03 + hash(i + 4) * .19) * Math.exp(-d * d * (26 + hash(i + 2) * 60)); } return q; };
    for (let k = 0; k <= ringe; k++) for (let i = 0; i < n; i++) { const w = i / n * 6.283, u = k / ringe, q = rand(w) * u; pos.push(Math.cos(w) * q, Math.sin(w) * q, .012 + .042 * Math.pow(1 - Math.pow(u, 5), .5) * (.65 + .7 * rausch(Math.cos(w) * q * 13 + 9, Math.sin(w) * q * 13 + 9))); }
    for (let k = 0; k < ringe; k++) for (let i = 0; i < n; i++) { const j = (i + 1) % n, A = k * n + i, B = k * n + j, C = A + n, D = B + n; idx.push(A, C, B, B, C, D); }
    const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); fg.setIndex(idx); fg.computeVertexNormals(); g.add(mesh(fg, m));
    for (let i = 0; i < 12; i++) { const w = hash(i + 40) * 6.283, q = .42 + hash(i + 7) * .3; bl(Math.cos(w) * q, Math.sin(w) * q, .014 + hash(i + 8) * .03); }
    { const kern = new THREE.MeshPhysicalMaterial({ color: '#F2C25A', roughness: .2, clearcoat: 1 }); for (let i = 0; i < 9; i++) { const w = hash(i + 60) * 6.283, q = hash(i + 3) * .2, o = mesh(new THREE.SphereGeometry(.017, 10, 8), kern, Math.cos(w) * q, Math.sin(w) * q, .055); o.scale.set(1, 1.6, .7); o.rotation.z = w; g.add(o); } }
    this.nasen = [0, 1, 2].map(i => { const o = bl(-.14 + i * .15, -.2, .045, 1); o.userData = { v: .1 + hash(i + 2) * .16, y: -.2 }; return o; }); this.flecken.add(g); this.fleck = { g, t0: this.t }; this.tf.rx.v -= 1.6; this.tf.rz.v += (l.x > 0 ? -1 : 1) * .55; this.wackel.v += 9; const w = this.brett.localToWorld(V(l.x, l.y, .1)); for (let i = 0; i < 70; i++) { const a = zufall() * 6.283, q = 1 + zufall() * 3.4; this.tropfen.teile.push({ t: this.t, p: w.clone(), v: V(Math.cos(a) * q, Math.sin(a) * q + 1.2, .8 + zufall() * 2.6), s: .35 + zufall() * 1.1, w: 0 }); } }
  knall(x, y, z, n) { for (let i = 0; i < n; i++) { const a = zufall() * 6.283, q = Math.sqrt(zufall()) * 2.9, h = Math.pow(zufall(), .7); this.konf.teile.push({ t: this.t + zufall() * .13, p: V(x, y, z), v: V(Math.cos(a) * q * h, 2.4 + h * 8.4, Math.sin(a) * q * .5 + .9), s: .7 + zufall() * .7, w: 4 + zufall() * 10, konf: true, r: zufall() * 6.283 }); } }
  bei(t, f) { this.plan.push({ t, f }); this.plan.sort((a, b) => a.t - b.t); }
  schritt(dt) {
    this.t += dt; while (this.plan.length && this.plan[0].t <= this.t) this.plan.shift().f(this);
    this.auf.schritt(dt); this.wackel.schritt(dt); this.siS.schritt(dt); for (const k in this.tf) this.tf[k].schritt(dt); this.puppen.forEach(p => p.schritt(dt, this.t));
    if (this.flug && this.t >= this.flug.t0 + this.flug.d) this.platsch();
  }
  bild() {
    const t = this.t; if (Math.abs(this.auf.v) > .002 || !this.vfertig) { this.vorhang(); this.vfertig = Math.abs(this.auf.v) <= .002 && t > 1; } this.puppen.forEach(p => p.stelle(t));
    this.tafel.position.y = 4.42 + this.tf.y.x; this.tafel.rotation.set(this.tf.rx.x, 0, this.tf.rz.x + Math.sin(t * .8) * .004); this.siegel.scale.setScalar(Math.max(.001, this.siS.x)); this.siegel.position.z = .12 + Math.max(0, this.siS.x - 1) * 1.1;
    const nb = Math.sin(t * .7) * .05 + this.tf.rz.x * .3; this.balken.rotation.z = nb; this.schalen.forEach(g => { g.rotation.z = -nb; });
    if (this.flug) { const u = klemm((t - this.flug.t0) / this.flug.d), z = this.brett.localToWorld(V(this.flug.ziel.x, this.flug.ziel.y, .15)); this.tomate.visible = true; this.tomate.position.lerpVectors(this.flug.von, z, u); this.tomate.position.y += Math.sin(u * Math.PI) * .55; this.tomate.position.z += Math.sin(u * Math.PI) * 1.9; this.tomate.rotation.set(t * 17, t * 9, 0); }
    if (this.fleck) { const a = t - this.fleck.t0; const q = 1 + .5 * Math.exp(-a * 11) * Math.cos(a * 30) - Math.exp(-a * 60); this.fleck.g.scale.set(q, q, 1); this.nasen.forEach(o => { const w = Math.min(.55, o.userData.v * a); o.position.y = o.userData.y - w / 2; o.scale.y = 1 + w * 9; }); }
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(); [this.tropfen, this.konf].forEach(s => { s.m.count = Math.min(s.n, s.teile.length); s.teile.slice(-s.n).forEach((k, i) => { const a = Math.max(0, t - k.t), zug = k.konf ? 2.1 : .5, e = (1 - Math.exp(-a * zug)) / zug, g = k.konf ? 2.3 : 8; const p = V(k.p.x + k.v.x * e + (k.konf ? Math.sin(a * 2.4 + k.r) * .16 : 0), k.p.y + k.v.y * e - (k.konf ? g * Math.max(0, a - (1 - Math.exp(-a * zug)) / zug) / zug : g * a * a / 2), k.p.z + k.v.z * e); E.set(a * k.w + k.r, a * k.w * .7, k.r); Q.setFromEuler(E); M.compose(p, Q, V(k.s, k.s, k.s)); s.m.setMatrixAt(i, M); }); s.m.instanceMatrix.needsUpdate = true; if (s.m.instanceColor) s.m.instanceColor.needsUpdate = true; });
    // Kamera: Fahrten zwischen den Marken, "schnitt" springt
    let a = this.kam[0], b = a; for (const k of this.kam) { if (k.t <= t) { a = b; b = k; } else break; } const u = b.schnitt || b === this.kam[0] ? 1 : weich((t - b.t) / b.d); const von = b.schnitt ? b : a; const lf = Math.max(0, t - b.t); const pos = V(...von.p).lerp(V(...b.p), u), zi = V(...von.z).lerp(V(...b.z), u); if (b.zu) pos.lerp(zi, Math.min(.2, lf * b.zu)); const w = this.wackel.x; this.k.fov = misch(von.f, b.f, u); this.k.position.copy(pos).add(V(Math.sin(t * .5) * .03 + w * .05 * Math.sin(t * 91), Math.cos(t * .43) * .02 + w * .06, 0)); this.k.lookAt(zi); this.k.rotateZ((b.r || 0) * u + w * .007 * Math.sin(t * 77)); this.k.updateProjectionMatrix();
    this.kegel.forEach((o, i) => { o.material.uniforms.t.value = t; o.rotation.x = Math.sin(t * .35 + i * 2) * .05; }); this.staub.material.uniforms.t.value = t; this.film.uniforms.t.value = t % 10; this.lampen.forEach((m, i) => { m.emissiveIntensity = 4.6 + .5 * Math.sin(t * 9 + i * 2.2); });
    this.c.render();
  }
}
export { THREE, FIGUREN };
