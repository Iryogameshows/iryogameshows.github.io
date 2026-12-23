/* Spielgeraete und Aufbau aller Shows - gemeinsam fuer jeden Ort.

   Ein Ort (bahnsteig.mjs, jahrmarkt.mjs ...) liefert nur den Raum, das Material und sein Pult. Was darin
   steht, baut diese Datei: Klapptafel, Leuchtkasten, Schild am Mast, Uhr, Bilderrahmen, Rad, Leiter,
   Plakat. So laeuft jede Show in jedem Ort, statt je Paar eine eigene Buehne zu brauchen.

   Masse: 1 = etwa ein halber Meter, Boden y=0, Kamera schaut nach -z. Freie Flaeche fuer das Spiel:
   Tafeln bei z=-1.5 zwischen y=2 und y=7.4, Pulte bei z=1.45, Aufhaengung bei stil.hang.

   Der Ort gibt zurueck: { kamera, stil, bild(t, dt), rechts(g, x), besuch(xs) }.  stil siehe STIL unten. */
import { THREE, PI, hash, um, lw, tex, M, std, verschmelzen } from './motor.mjs';
import { rb, schild, setzen } from './dinge.mjs';

/** Was ein Ort mindestens nicht setzen muss. */
const STIL = {
  licht: { grund: '#fff6df', rand: '190,120,50', schrift: '#17130f', staerke: [1.5, 1.4, 1.18] },
  titel: s => `800 ${s}px 'Ort Inter'`, hand: s => `400 ${s}px 'Ort Permanent Marker'`, zahl: '#ffc53d', text: '#ffffff', weg: '#ff8a75', hang: 7.72,
  tafel: { grund: '#174e57', rand: '#f4ecd8', schrift: '#f7f0de', fuss: '#ffc53d', fussSchrift: '#1b150a' }, papier: '#d9b27c', tinte: '#17110b',
};
export const FARBE = { rot: ['#c3281c', [156, 30, 24]], blau: ['#1d58a8', [26, 74, 146]], gruen: ['#2c8a46', [34, 110, 58]], creme: ['#7a5a2e', [170, 138, 84]] };
/** Farbname oder #rrggbb -> [Schriftfarbe, Lack als rgb] */
export const lack = f => FARBE[f] || (/^#[0-9a-f]{6}$/i.test(f || '') ? [f, [1, 3, 5].map(i => parseInt(f.slice(i, i + 2), 16) * .8)] : FARBE.creme);
const licht = h => { const [r, g, b] = [1, 3, 5].map(i => { const c = parseInt(h.slice(i, i + 2), 16) / 255; return c <= .04 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
/** Schriftfarbe so weit abdunkeln, bis sie auf dem Zettel lesbar ist (Kontrast 4,5). */
export const lesbar = (f, grund) => { let h = f; for (let i = 0; i < 12 && (Math.max(licht(grund), licht(h)) + .05) / (Math.min(licht(grund), licht(h)) + .05) < 4.5; i++) h = '#' + [1, 3, 5].map(j => Math.round(parseInt(h.slice(j, j + 2), 16) * .86).toString(16).padStart(2, '0')).join(''); return h; };
const LAMPE = { an: '#ffb42e', gut: '#2ee27a', falsch: '#ff3a26' };

/** Teamfarbe als satter Lack unter weisser Schrift */
const tief = f => lesbar(lack(f)[0], '#ffffff');
export function buehne(o, ort) {
  const q = ort(o), s = { ...STIL, ...q.stil }, P = (m, g = o.platten) => (g.add(m), m), stift = new THREE.BoxGeometry(.013, .05, .03), achse = std({ color: '#5d5c56', metalness: .6, roughness: .5 }), schacht = s.schacht || std({ color: '#0a0b0c', roughness: .9, specularIntensity: .2 }), innen = s.innen || std({ color: '#060708', roughness: .95, specularIntensity: .15 });
  innen.userData.bleibt = schacht.userData.bleibt = true; let stifte = [], rad = null, zeit = null, art = '';
  const spiegel = q.spiegel === false ? null : new THREE.Group(); if (spiegel) { spiegel.scale.y = -1; o.s.add(spiegel); }
  const leuchtStoff = (map, f = s.licht.staerke) => { const m = new THREE.MeshBasicMaterial({ map, color: new THREE.Color(...f) }); m.userData.eigen = true; return m; };
  const stange = (x, y0, z = -1.75) => { if (y0 < s.hang - .1) P(M(new THREE.CylinderGeometry(.04, .04, s.hang - y0, 12), s.s, x, (s.hang + y0) / 2, z)); };

  /* ── Geraete ── */
  /** Gehaeuse einer Klapptafel. Danach gehoeren alle feld()-Aufrufe zu ihr. */
  function rahmen({ x = 0, y, z = -1.5, w, h, rx = .03, ry = 0, rz = 0, stege = [], haengt = true }) {
    const T = new THREE.Group(); T.position.set(x, y, z); T.rotation.set(rx, ry, rz); P(T); T.updateMatrixWorld(); o.raum = T.matrixWorld.clone();
    T.add(M(rb(w, h, .66, .08), s.g, 0, 0, -.36)); [h / 2 - .1, -h / 2 + .1].forEach(q => T.add(M(rb(w, .22, .2, .04), s.l, 0, q, .06))); [-w / 2 + .1, w / 2 - .1, ...stege].forEach(q => T.add(M(rb(.2, h, .2, .04), s.l, q, 0, .06)));
    const n = Math.max(3, Math.round(w / .9)); for (let i = 0; i < 2 * n; i++) T.add(M(new THREE.CylinderGeometry(.035, .04, .03, 14).rotateX(PI / 2), s.s, -w / 2 + .14 + (i % n) * (w - .28) / (n - 1), (i < n ? 1 : -1) * (h / 2 - .1), .175));
    T.add(M(new THREE.PlaneGeometry(w - .3, h - .3), innen, 0, 0, -.02)); if (haengt) [-.4, .4].forEach(q => stange(x + q * w, y + h / 2, z - .25)); T.w = w; T.h = h; return T;
  }
  /** Eine Zeile auf der Tafel: vorn (Nummer), Text, hinten (Punkte). Lampe faerbt den Rand, marken sind Teamschilder. */
  function feld(T, { id, x, y, w, h, vorn, text = '', hinten, stellen = 2, farbe = s.text, lampe, marken = [], sp, mitte, max = .8, reihen = 2 }) {
    T.add(M(rb(w, h + .12, .06, .02), schacht, x, y, -.03)); let l = x - w / 2 + .12, r = x + w / 2 - .1; const zw = Math.min(h * .52, .46);
    if (lampe) { const f = new THREE.MeshBasicMaterial({ color: new THREE.Color(LAMPE[lampe]).multiplyScalar(2.6) }); [[0, (h + .12) / 2, w, .05], [0, -(h + .12) / 2, w, .05], [-w / 2, 0, .05, h + .12], [w / 2, 0, .05, h + .12]].forEach(([a, b, c, d]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(c, d, .05), f); m.position.set(x + a, y + b, .05); T.add(m); }); }
    if (vorn != null) { const b = zw * Math.max(1, vorn.length) * (vorn.length > 1 ? .8 : 1); o.zeile(id + 'v', vorn, l + b / 2, y, b + .001, h, { farbe: s.zahl, sp: Math.max(1, vorn.length), max }); l += b + .1; }
    if (hinten != null) { const n = Math.max(stellen, hinten.length), b = Math.min(zw * n * (n > 3 ? .72 : 1), w * .45); o.zeile(id + 'h', hinten.padStart(n), r - b / 2, y, b, h, { farbe: s.zahl, sp: n, max }); r -= b + .12; }
    if (marken.length) { /* schmale Felder: Schild haengt an der Unterkante, sonst bliebe fuer die Antwort kein Platz */ const eng = w < 6, b = eng ? 1.0 : 1.25, hh = eng ? .3 : Math.min(.42, (h - .06) / marken.length); if (!eng) r -= b + .06; marken.forEach((m, i) => T.add(schild(360, Math.round(360 * hh / b), (c, W, H) => { c.fillStyle = tief(m.farbe); c.fillRect(0, 0, W, H); c.strokeStyle = '#fff'; c.lineWidth = 6; c.strokeRect(8, 8, W - 16, H - 16); c.fillStyle = '#fff'; setzen(c, m.name, W / 2, H / 2 + 3, W - 40, H - 22, s.titel, 1, 90); }, b, eng ? r - b / 2 - .05 - i * (b + .06) : r + b / 2 + .06, eng ? y - h / 2 - .03 : y + ((marken.length - 1) / 2 - i) * (hh + .03), eng ? .11 : .06, { roughness: .6, specularIntensity: .3 }))); }
    const b = r - l; let n = sp || 0; /* ein Wort, das keine Zeile fasst, wird getrennt statt winzig */ if (n) text = text.split(' ').map(q => q.length > n ? q.replace(new RegExp('.{' + (n - 1) + '}(?=.{2})', 'g'), '$&- ') : q).join(' ');
    /* schmale Klappen werden auch niedriger, sonst sind die Buchstaben gequetscht */ const hoch = n && text.length <= n ? Math.min(max, b / n / .25) : max;
    o.zeile(id, text, (l + r) / 2, y, b, h, { sp: n, mitte, max: hoch, reihen, farbe }); if (n) for (let c = 0; c <= n; c++) stifte.push(o.raum.clone().multiply(new THREE.Matrix4().makeTranslation(l + c * b / n, y, .04)));
  }
  /** Gemeinsames Raster einer Spalte: alle Zeilen gleich viele Klappen, sehr lange Texte brechen um. */
  const raster = (L, min = 9, max = 22) => Math.min(max, Math.max(min, ...L.map(t => (t || '').length)));
  function leuchtkasten({ text, x = 0, y, z = -1.15, w, h, zeilen = 3, max = 150, aus, haengt = true, unten = '' }) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.set(.02, 0, .004); P(g); g.add(M(rb(w + .24, h + .24, .42, .09), s.g, 0, 0, -.24)); const L = s.licht, W = 2048, H = Math.round(W * h / w), dunkel = aus ? .1 : 1;
    const c = lw(W, H, c => { c.fillStyle = L.grund; c.fillRect(0, 0, W, H); if (L.muster) L.muster(c, W, H); const v = c.createLinearGradient(0, 0, 0, H); [[0, .3], [.28, 0], [.74, 0], [1, .34]].forEach(([a, b]) => v.addColorStop(a, `rgba(${L.rand},${b})`)); c.fillStyle = v; c.fillRect(0, 0, W, H); for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(90,60,30,${hash(i) * .1})`; c.beginPath(); c.arc(hash(i * 3) * W, H - hash(i * 5) ** 3 * H * .4, 1.5 + hash(i) * 3, 0, 7); c.fill(); } c.fillStyle = L.schrift; const px = W / w; if (unten) { setzen(c, text, W / 2, H * .36, W - 120, H * .6, s.titel, 2, max * px / 256); c.globalAlpha = .8; setzen(c, unten, W / 2, H * .79, W - 140, H * .3, s.titel, 2, .3 * px); c.globalAlpha = 1; } else if (text) setzen(c, text, W / 2, H / 2 + 4, W - 120, H - 50, s.titel, zeilen, max * px / 256); });
    const f = new THREE.Mesh(new THREE.PlaneGeometry(w, h), leuchtStoff(tex(c), s.licht.staerke.map(q => q * dunkel))); f.position.z = -.02; g.add(f); [[0, h / 2 + .05, w + .24, .11], [0, -h / 2 - .05, w + .24, .11], [-w / 2 - .05, 0, .11, h], [w / 2 + .05, 0, .11, h]].forEach(([a, b, c2, d]) => g.add(M(rb(c2, d, .14, .03), s.l, a, b, .02))); if (haengt) [-.4, .4].forEach(k => stange(x + k * w, y + h / 2 + .1, z - .25)); return g;
  }
  /** Schild am Mast: grosse Zahl, kleine Zeile, darunter ein gelbes Fussschild. */
  function mast(x, { gross = '', klein = '', fuss = '' }, y = 4.6) {
    s.mast(o.platten, x, 5.9); const g = new THREE.Group(), T = s.tafel; g.position.set(x, y, -1.55); g.rotation.y = x < 0 ? .17 : -.17; P(g); g.add(M(rb(1.7, 1.75, .12, .07), s.g, 0, .2, 0));
    g.add(schild(500, 515, (c, w, h) => { c.fillStyle = T.rand; c.fillRect(0, 0, w, h); c.fillStyle = T.grund; c.fillRect(14, 14, w - 28, h - 28); c.fillStyle = T.schrift; setzen(c, gross, w / 2, klein ? 210 : h / 2 + 6, w - 70, 330, s.titel, 1, 330); if (klein) setzen(c, klein, w / 2, 420, w - 60, 110, s.titel, 2, 70); }, 1.58, 0, .2, .066, { roughness: .45, clearcoat: .4 }));
    if (fuss) { g.add(M(rb(1.7, .72, .1, .05), s.e, 0, -1.12, 0)); g.add(schild(500, 200, (c, w, h) => { c.fillStyle = T.fuss; c.fillRect(0, 0, w, h); c.fillStyle = T.fussSchrift; setzen(c, fuss, w / 2, h / 2 + 6, w - 50, h - 30, s.titel, 2, 120); }, 1.6, 0, -1.12, .056, { roughness: .3, clearcoat: .8 })); }
  }
  /** Lackschild mit einer Zeile (Hinweise, Kategorie, Teamstand). */
  function schrift({ text, x = 0, y, z = -1.2, w, h, farbe, haengt = true, zeilen = 1, ry = 0 }) {
    if (!text) return; const g = new THREE.Group(), T = s.tafel, f = farbe ? tief(farbe) : T.grund; g.position.set(x, y, z); g.rotation.y = ry; P(g); g.add(M(rb(w + .12, h + .12, .1, .05), s.l, 0, 0, -.06)); g.add(schild(1024, Math.round(1024 * h / w), (c, W, H) => { c.fillStyle = f; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 5; c.strokeRect(10, 10, W - 20, H - 20); c.fillStyle = farbe ? '#fff' : T.schrift; setzen(c, text, W / 2, H / 2 + 4, W - 70, H - 34, s.titel, zeilen, .6 * 1024 / w); }, w, 0, 0, .002, { roughness: .5, specularIntensity: .4 })); if (haengt) [-.38, .38].forEach(q => stange(x + q * w, y + h / 2, z - .12));
  }
  /** Bilderrahmen: das Bild selbst bleibt das Element der Seite, orte.js legt es passgenau hinein. */
  function bildrahmen({ x = 0, y, z = -1.3, w, h }) {
    const g = new THREE.Group(); g.position.set(x, y, z); P(g); g.add(M(rb(w + .5, h + .5, .4, .1), s.g, 0, 0, -.25)); [[0, h / 2 + .13, w + .5, .24], [0, -h / 2 - .13, w + .5, .24], [-w / 2 - .13, 0, .24, h], [w / 2 + .13, 0, .24, h]].forEach(([a, b, c, d]) => g.add(M(rb(c, d, .16, .05), s.l, a, b, 0))); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), innen); m.position.z = -.04; g.add(m); [-.4, .4].forEach(q => stange(x + q * w, y + h / 2 + .25, z - .3));
    const e = [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([a, b]) => o.punkt(x + a * w / 2, y + b * h / 2, z - .04)); o.bildfeld = [Math.max(e[0][0], e[2][0]), Math.max(e[0][1], e[1][1]), Math.min(e[1][0], e[3][0]), Math.min(e[2][1], e[3][1])];
  }
  /** Zettel am Pult: Name, grosse Zahl, kleine Zeile; bei TP die Torte. */
  const geraet = { P, schild, setzen, zettel(t, b, x, y, z) {
    const W = 900, H = 520, farbe = lack(t.farbe)[0]; return schild(W, H, (c, w, h) => { if (s.zettel) s.zettel(c, w, h, t); else { c.fillStyle = t.stern ? '#ffd257' : s.papier; c.fillRect(0, 0, w, h); for (let i = 0; i < 450; i++) { c.fillStyle = `rgba(96,58,22,${hash(i) * .1})`; c.fillRect(i * 2, 0, 1, h); } c.strokeStyle = 'rgba(70,40,16,.5)'; c.lineWidth = 6; c.strokeRect(16, 16, w - 32, h - 32); }
      const F = s.zettelSchrift || s.hand, dkl = s.tinte, li = t.torte ? 330 : 0, mx = (w + li) / 2, br = w - li - 100; if (t.torte) { const n = t.torte.length; t.torte.forEach((f, i) => { c.beginPath(); c.moveTo(190, 320); c.arc(190, 320, 150, i * 2 * PI / n - PI / 2, (i + 1) * 2 * PI / n - PI / 2); c.closePath(); c.fillStyle = f || 'rgba(60,40,20,.14)'; c.fill(); c.strokeStyle = dkl; c.lineWidth = 6; c.stroke(); }); c.beginPath(); c.arc(190, 320, 30, 0, 7); c.fillStyle = dkl; c.fill(); }
      const klein = t.klein, z = t.zusatz, name = (t.bild ? t.bild + ' ' : '') + t.name; c.fillStyle = s.zettelFarbe || (klein ? s.tinte : lesbar(farbe, s.papier)); setzen(c, name, w / 2, klein && !t.punkte ? 150 : 105, w - 90, klein ? 190 : 170, F, name.length > 14 ? 2 : 1, klein && !t.punkte ? 210 : klein ? 165 : 150); c.fillStyle = dkl; if (t.punkte) setzen(c, t.punkte, mx, z ? 288 : 330, br, z ? 200 : 290, F, 1, z ? (klein ? 180 : 220) : 300); if (z) { c.fillStyle = t.zusatzFarbe || dkl; setzen(c, z, mx, t.punkte ? 436 : 340, br, t.punkte ? 110 : 260, F, t.punkte ? 1 : 2, t.punkte ? 100 : 170); }
    }, b, x, y, z, s.zettelStoff || {}); } };
  const SCHEIN = {}; const schein = f => SCHEIN[f] ??= new THREE.MeshBasicMaterial({ map: tex(lw(64, 64, c => { const v = c.createRadialGradient(32, 32, 0, 32, 32, 32); v.addColorStop(0, 'rgba(255,255,255,.7)'); v.addColorStop(.3, 'rgba(255,255,255,.18)'); v.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = v; c.fillRect(0, 0, 64, 64); })), color: new THREE.Color(f).multiplyScalar(1.6), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  const birne = new THREE.SphereGeometry(.15, 24, 16);
  /** Pulte nebeneinander. Bis vier in voller Groesse, darueber kleiner, ab neun in zwei Reihen. */
  function pulte(T, { z = 1.45, hoch = null } = {}) {
    const k = T.length; if (!k) { if (q.besuch) q.besuch([]); return; } const reihen = k > 8 ? 2 : 1, je = Math.ceil(k / reihen), b = k > 2 ? (k > 3 ? 2.1 : 1.9) : 2.35, ab = k === 1 ? 0 : k === 2 ? 6.4 : k === 3 ? 3.9 : Math.min(3.25, 12.5 / je), gr = k > 4 ? Math.min(1, ab / (b + .42)) : 1, xs = [];
    T.forEach((t, i) => { const r = Math.floor(i / je), n = r ? k - je : je, x = (i % je - (n - 1) / 2) * ab, g = new THREE.Group(), y = hoch ? hoch(i) : r ? 1.0 : 0; if (!r) xs.push(x); g.position.set(x, y, z - r * 1.5 + (k > 4 ? .3 : 0)); g.rotation.y = -x * .052; g.scale.setScalar(gr); P(g); if (y > 0) { const sockel = new THREE.Group(); sockel.position.set(x, 0, g.position.z); sockel.rotation.y = g.rotation.y; P(sockel); (s.sockel || ((a, bb, h) => a.add(M(rb(bb, h, 1.5, .05), s.g, 0, h / 2, 0))))(sockel, (b + .5) * gr, y, t); }
      const d = { ...t, klein: k > 4 && !t.torte }; if (t.raus) { /* der Duemmste ist geflogen: sein Pult liegt um */ const u = new THREE.Group(); if (reihen > 1) { /* in zwei Reihen nur gekippt, sonst verdeckt es den Nachbarn dahinter */ u.rotation.z = .3; u.position.set(.1, -.35, 0); } else { u.rotation.z = 1.42; u.position.set(.8, b * .5, 0); } g.add(u); s.pult(u, { ...d, an: false, knopf: false }, b, geraet); return; }
      s.pult(g, d, b, geraet); const top = s.pultHoch || 1.87;
      if (t.herzen) t.herzen.forEach((an, j) => { const hx = (j - (t.herzen.length - 1) / 2) * .48, m = new THREE.Mesh(birne, an ? new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff2a1c').multiplyScalar(2.2) }) : std({ color: '#3a2c2a', roughness: .3, clearcoat: 1 })); m.position.set(hx, top + .16, .1); g.add(m); g.add(M(new THREE.CylinderGeometry(.13, .16, .09, 20), s.e, hx, top + .03, .1)); if (an) { const l = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), schein('#ff2a1c')); l.position.set(hx, top + .16, .26); g.add(l); } });
    });
    if (q.besuch) q.besuch(xs);
  }
  /** Gewinnleiter als hohe Tafel, die aktuelle Stufe ist von hinten beleuchtet. */
  function leiter(L, x, y, w, h) {
    const g = new THREE.Group(); g.position.set(x, y, -1.35); g.rotation.y = -.13; P(g); g.add(M(rb(w + .3, h + .3, .3, .08), s.g, 0, 0, -.18)); [[0, h / 2 + .07, w + .3, .14], [0, -h / 2 - .07, w + .3, .14], [-w / 2 - .07, 0, .14, h], [w / 2 + .07, 0, .14, h]].forEach(([a, b, c, d]) => g.add(M(rb(c, d, .14, .03), s.l, a, b, .02))); const n = L.length, W = 640, H = Math.round(W * h / w), zh = H / n, T = s.tafel, an = L.findIndex(q => q.an);
    g.add(schild(W, H, c => { c.fillStyle = T.grund; c.fillRect(0, 0, W, H); [...L].reverse().forEach((q, i) => { const m = (i + .5) * zh; c.fillStyle = i % 2 ? 'rgba(0,0,0,.14)' : 'rgba(255,255,255,.05)'; c.fillRect(0, i * zh, W, zh); c.globalAlpha = q.vorbei ? .5 : 1; c.fillStyle = q.sicher ? T.fuss : T.schrift; c.textBaseline = 'middle'; c.font = s.titel(zh * .5); c.textAlign = 'right'; c.fillText(q.nr, 110, m + 2); c.font = s.titel(zh * .62); c.fillText(q.text, W - 40, m + 2, W - 190); c.globalAlpha = 1; }); }, w, 0, 0, 0, { roughness: .25, clearcoat: 1 }));
    if (an >= 0) { const q = L[an], yy = -h / 2 + (an + .5) * h / n, c = lw(640, Math.round(640 * (h / n * 1.25) / (w + .16)), (c, W2, H2) => { c.fillStyle = '#ffd257'; c.fillRect(0, 0, W2, H2); c.fillStyle = '#241600'; c.textBaseline = 'middle'; c.textAlign = 'right'; c.font = s.titel(H2 * .55); c.fillText(q.nr, 116, H2 / 2 + 3); c.font = s.titel(H2 * .72); c.fillText(q.text, W2 - 44, H2 / 2 + 3, W2 - 190); }), m = new THREE.Mesh(new THREE.PlaneGeometry(w + .16, h / n * 1.25), leuchtStoff(tex(c), [1.7, 1.5, 1.2])); m.position.set(0, yy, .13); g.add(m); g.add(M(rb(w + .26, h / n * 1.25 + .08, .1, .03), s.m, 0, yy, .07)); o.ziele.stufe = [x + .4, y + yy, -1.2, h / n * .7]; }
    stange(x - w * .35, y + h / 2 + .1, -1.6); stange(x + w * .35, y + h / 2 + .1, -1.6);
  }
  /** Kategorie als Bild: haengt als Karte in der Kopfzeile. */
  function kopfbild(T, img, x, y, w, h) { const W = 512, H = Math.round(W * h / w), c = lw(W, H, () => {}), malen = () => { const g = c.getContext('2d'), k = Math.min((W - 16) / img.naturalWidth, (H - 16) / img.naturalHeight); g.fillStyle = '#f3ecd8'; g.fillRect(0, 0, W, H); g.drawImage(img, (W - img.naturalWidth * k) / 2, (H - img.naturalHeight * k) / 2, img.naturalWidth * k, img.naturalHeight * k); }, t = tex(c), m = M(new THREE.PlaneGeometry(w, h), std({ map: t, roughness: .7, color: '#c9c4b8' }), x, y, .05); m.material.userData.eigen = true; T.add(m); if (img.complete && img.naturalWidth) malen(); else img.addEventListener('load', () => { malen(); t.needsUpdate = true; o.backen(); }, { once: true }); }
  /** Runde Marke auf dem Boden (Joker). */
  function marke(x, text, weg, z = 1.7) { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = -x * .04; P(g); g.add(M(new THREE.CylinderGeometry(.42, .5, .14, 40), s.e, 0, .07, 0)); g.add(M(new THREE.CylinderGeometry(.05, .05, .5, 14), s.s, 0, .36, 0)); const k = new THREE.Group(); k.position.y = 1.18; k.rotation.x = -.06; g.add(k); k.add(M(new THREE.CylinderGeometry(.68, .68, .12, 56).rotateX(PI / 2), weg ? s.e : s.m, 0, 0, -.03)); const d = schild(400, 400, (c, w) => { const T = s.tafel; c.beginPath(); c.arc(200, 200, 196, 0, 7); c.fillStyle = weg ? '#55514c' : T.rand; c.fill(); c.beginPath(); c.arc(200, 200, 176, 0, 7); c.fillStyle = weg ? '#2c2a28' : T.grund; c.fill(); c.fillStyle = weg ? '#8d8880' : T.schrift; setzen(c, text, 200, 206, 300, 200, s.titel, 1, 120); if (weg) { c.strokeStyle = '#c4231a'; c.lineWidth = 26; c.lineCap = 'round'; c.beginPath(); c.moveTo(84, 316); c.lineTo(316, 84); c.stroke(); } }, 1.26, 0, 0, .035, { roughness: .25, clearcoat: 1 }); k.add(d); }
  /** Rad fuer Trivial Pursuit: laeuft lebend mit dem Rad der Show mit. */
  function radBauen(R) {
    if (rad) { o.leben.remove(rad.g); rad.g.traverse(m => { if (m.geometry) m.geometry.dispose(); }); } const n = R.teile.length, g = new THREE.Group(), dreh = new THREE.Group(), r = 2.25; g.add(dreh); const c = lw(1024, 1024, c => { R.teile.forEach((t, i) => { const a = i * 2 * PI / n - PI / 2, b = a + 2 * PI / n; c.beginPath(); c.moveTo(512, 512); c.arc(512, 512, 512, a, b); c.closePath(); c.fillStyle = t.farbe; c.fill(); const v = c.createRadialGradient(512, 512, 120, 512, 512, 512); v.addColorStop(0, 'rgba(0,0,0,.28)'); v.addColorStop(.4, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.22)'); c.fillStyle = v; c.fill(); c.strokeStyle = '#f6eedc'; c.lineWidth = 9; c.stroke(); const m = (a + b) / 2; c.save(); c.translate(512 + Math.cos(m) * 345, 512 + Math.sin(m) * 345); c.rotate(m + PI / 2); c.font = '150px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.fillText(t.bild, 0, 0); c.restore(); }); });
    dreh.add(M(new THREE.CylinderGeometry(r, r, .22, 72).rotateX(PI / 2), s.g, 0, 0, -.12)); const f = M(new THREE.CircleGeometry(r, 72), std({ map: tex(c), roughness: .55, specularIntensity: .4 }), 0, 0, .002); dreh.add(f); for (let i = 0; i < n * 3; i++) { const a = i / n / 3 * 2 * PI; dreh.add(M(new THREE.SphereGeometry(.07, 14, 10), s.m, Math.cos(a) * r * .955, Math.sin(a) * r * .955, .06)); }
    g.add(M(new THREE.TorusGeometry(r + .1, .13, 14, 80), s.l, 0, 0, -.02)); g.add(M(new THREE.CylinderGeometry(.34, .4, .22, 40).rotateX(PI / 2), s.m, 0, 0, .1)); const z = M(new THREE.ConeGeometry(.2, .62, 4), std({ color: '#d8301f', roughness: .3, clearcoat: 1 }), 0, r + .02, .22); z.rotation.z = PI; g.add(z); g.position.set(-3.75, 4.75, -1.35); g.rotation.y = .1; o.lebend(g); rad = { g, dreh, key: JSON.stringify(R), nabe: null };
  }
  /** Laufende Sekunden: leuchtende Scheibe, wird je Sekunde neu gemalt, ohne dass das Standbild neu rechnet. */
  function uhrBauen() { const c = document.createElement('canvas'); c.width = c.height = 320; const g = new THREE.Group(), t = tex(c), m = new THREE.Mesh(new THREE.CircleGeometry(.78, 56), new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(1.5, 1.45, 1.35) })); g.add(M(new THREE.CylinderGeometry(.92, .92, .3, 56).rotateX(PI / 2), s.g, 0, 0, -.17)); g.add(M(new THREE.TorusGeometry(.85, .08, 12, 56), s.l, 0, 0, 0)); m.position.z = .01; g.add(m); o.lebend(g); g.visible = false; zeit = { g, c, t, max: 1, text: null }; }
  uhrBauen();
  const uhrSetzen = (x, y, z = -1.2, gr = 1) => { zeit.ort = [x, y, z, gr]; };

  /* ── Aufbau je Show ── */
  const antwortTafel = (d, y, h, w = 9.3) => { const T = rahmen({ y, w, h, rz: -.004 }); feld(T, { id: 'lsg', x: 0, y: 0, w: w - .5, h: h - .48, text: d.antwort || '', mitte: 1, max: 1, reihen: 2, farbe: s.zahl }); return T; };
  const AUFBAU = {
    /* Umfrage-Tafel mit zwei Spalten, auch fuer die Aufloesung im Finale */
    feud(d) {
      const BW = 9.3, BH = 3.7, n = Math.max(1, d.felder.length), je = Math.max(3, Math.ceil(n / 2)), zh = (BH - .5) / je, sp = raster(d.felder.map(f => f.text), 11), T = rahmen({ y: 3.86, w: BW, h: BH, rz: -.007, stege: [0] }), spb = (BW - .7) / 2;
      const L = d.felder.slice(); while (L.length < 2 * je) L.push({ id: 'l' + L.length, nr: ' ' }); L.forEach((f, i) => { const r = i >= je ? 1 : 0; feld(T, { id: f.id, x: (r ? .2 : -BW / 2 + .26) + spb / 2, y: (BH - .5) / 2 - (i % je + .5) * zh, w: spb, h: Math.min(.8, zh - .16), vorn: f.nr, text: f.text || '', hinten: f.punkte || '', sp, farbe: f.weg ? s.weg : s.text, marken: f.marken || [] }); });
      if (d.frage) leuchtkasten({ text: d.frage, x: .05, y: 6.52, w: 7.9, h: 1.16 }); if (d.mast) mast(-6.05, d.mast); if (q.rechts) q.rechts(o.platten, 6.05); uhrSetzen(6.05, 3.0); pulte(d.teams);
    },
    /* Eine grosse Frage, die Uhr laeuft */
    frage(d) { leuchtkasten({ text: d.frage || 'Gleich geht es los', x: 0, y: 5.55, w: 9.4, h: 2.7, zeilen: 3, max: 190, aus: !d.frage }); if (d.mast) mast(-6.6, d.mast); if (q.rechts) q.rechts(o.platten, 6.6); uhrSetzen(0, 2.55, 0, 1.15); pulte(d.teams); },
    jeop(d) {
      const n = d.spalten.length, r = d.werte.length / n, BW = 11.4, BH = 5.1, T = rahmen({ y: 4.72, w: BW, h: BH, rz: -.004 }), b = (BW - .5) / n, kh = .86, zh = (BH - .56 - kh) / r, y0 = (BH - .44) / 2;
      d.spalten.forEach((k, i) => o.bilder && o.bilder[i] ? kopfbild(T, o.bilder[i], -BW / 2 + .25 + (i + .5) * b, y0 - kh / 2, b - .1, kh - .1) : feld(T, { id: 'k' + i, x: -BW / 2 + .25 + (i + .5) * b, y: y0 - kh / 2, w: b - .1, h: kh - .16, text: k, mitte: 1, max: .5, reihen: 3 })); d.werte.forEach((v, i) => { const c = i % n, z = Math.floor(i / n); feld(T, { id: 'w' + i, x: -BW / 2 + .25 + (c + .5) * b, y: y0 - kh - .06 - (z + .5) * zh, w: b - .1, h: zh - .17, text: v, mitte: 1, sp: 5, max: Math.min(.62, zh - .2), farbe: s.zahl }); });
      mast(-7.0, d.mast); if (q.rechts) q.rechts(o.platten, 7.0); uhrSetzen(7.0, 3.0); pulte(d.teams);
    },
    /* Jeopardy-Frage: mit Bild steht der Rahmen in der Mitte, sonst die Frage gross */
    jfrage(d) {
      schrift({ text: d.doppel ? 'DAILY DOUBLE' : d.kat, y: 7.12, w: Math.min(7, 2.6 + (d.kat || '').length * .24), h: .62, farbe: d.doppel ? '#b8860b' : '' }); if (d.doppel) o.ziele.doppel = [0, 7.12, -1.2, .42]; mast(-6.75, d.mast); if (q.rechts) q.rechts(o.platten, 6.75); uhrSetzen(6.75, 3.0);
      if (d.bild) { if (d.frage) leuchtkasten({ text: d.frage, y: 6.05, w: 9, h: 1.0, zeilen: 2 }); const oben = d.frage ? 5.2 : 6.45, unten = d.antwort ? 2.05 : 1.05; bildrahmen({ y: (oben + unten) / 2, w: 9, h: oben - unten }); if (d.antwort) { const T = rahmen({ y: 1.0, z: .4, w: 7.6, h: 1.15, haengt: false }); feld(T, { id: 'lsg', x: 0, y: 0, w: 7.1, h: .7, text: d.antwort, mitte: 1, max: .66, farbe: s.zahl }); } pulte([]); }
      else { leuchtkasten({ text: d.frage, y: 5.3, w: 9.4, h: 2.0, zeilen: 3, max: 170, aus: !d.frage }); antwortTafel(d, 2.95, 1.5); pulte(d.teams); }
    },
    wwm(d) {
      const x = -.85, BW = 9.9, BH = 2.7, lang = Math.max(...d.felder.map(f => f.text.length)); leuchtkasten({ text: d.frage, x, y: 6.35, w: 9.4, h: 1.5, zeilen: 3, max: 160, aus: !d.frage }); const T = rahmen({ x, y: 3.85, w: BW, h: BH, rz: -.004, stege: [0] }), b = (BW - .7) / 2, sp = lang <= 16 ? raster(d.felder.map(f => f.text), 10, 16) : 0;
      d.felder.forEach((f, i) => feld(T, { id: f.id, x: (i % 2 ? 1 : -1) * (b / 2 + .1), y: (i < 2 ? 1 : -1) * (BH - .5) / 4, w: b, h: .86, vorn: f.nr, text: f.text, hinten: f.hinten, stellen: 3, lampe: f.lampe, sp, max: .72, reihen: 3 })); leiter(d.leiter, 6.0, 4.62, 2.5, 5.45); mast(-6.95, d.mast, 4.3); d.joker.forEach((j, i) => marke(-3.7 + i * 2.85, j.text, j.weg)); uhrSetzen(3.6, 1.3, 1.2, .8); if (q.besuch) q.besuch([-3.7, -.85, 2]);
    },
    wahl(d) {
      const n = d.felder.length, c = n > 8 ? 3 : 2, r = Math.ceil(n / c), BW = 10.6, BH = 4.25, T = rahmen({ y: 4.15, w: BW, h: BH, rz: -.004 }), b = (BW - .5) / c, zh = (BH - .5) / r, sp = raster(d.felder.map(f => f.text), 9, 16);
      d.felder.forEach((f, i) => feld(T, { id: f.id, x: -BW / 2 + .25 + (i % c + .5) * b, y: (BH - .5) / 2 - (Math.floor(i / c) + .5) * zh, w: b - .12, h: Math.min(.8, zh - .18), vorn: f.nr, text: f.text, sp, max: .66 })); leuchtkasten({ text: d.frage, y: 6.92, w: 7.4, h: .72, zeilen: 1, max: 130 }); mast(-6.85, d.mast); if (q.rechts) q.rechts(o.platten, 6.85); uhrSetzen(6.85, 3.0); pulte(d.teams);
    },
    /* Drei Antworten untereinander (WWDS, Masterfrage) */
    auswahl(d) {
      leuchtkasten({ text: d.frage, y: 6.4, w: 9.2, h: 1.35, zeilen: 3, max: 160 }); const n = d.felder.length, BW = 9.3, BH = 3.3, T = rahmen({ y: 3.75, w: BW, h: BH, rz: -.005 }), zh = (BH - .5) / n, lang = Math.max(...d.felder.map(f => f.text.length)), sp = lang <= 24 ? raster(d.felder.map(f => f.text), 14, 24) : 0; d.felder.forEach((f, i) => feld(T, { id: f.id, x: 0, y: (BH - .5) / 2 - (i + .5) * zh, w: BW - .5, h: Math.min(.8, zh - .18), vorn: f.nr, text: f.text, hinten: f.hinten, stellen: 3, lampe: f.lampe, marken: f.marken || [], sp, max: .72 }));
      if (d.mast) mast(-6.4, d.mast); if (q.rechts && !d.uhr) q.rechts(o.platten, 6.4); uhrSetzen(6.4, 5.0, -1.3, 1.1); pulte(d.teams);
    },
    /* Ansage mit Unterzeile (Einsaetze, Schaetzfrage) */
    ansage(d) { if (d.kopf) schrift({ text: d.kopf, y: 7.12, w: 5.4, h: .62 }); leuchtkasten({ text: d.frage, unten: d.unten, y: 5.35, w: 9.4, h: 2.2, zeilen: 3, max: 180 }); if (d.antwort) antwortTafel(d, 3.1, 1.3, 8); if (d.mast) mast(-6.7, d.mast); if (q.rechts) q.rechts(o.platten, 6.7); uhrSetzen(6.7, 3.0); pulte(d.teams); },
    ddf(d) { leuchtkasten({ text: d.frage || ' ', y: 6.2, w: 9.4, h: 1.75, zeilen: 3, max: 170, aus: !d.frage }); if (d.antwort != null) antwortTafel(d, 4.2, 1.55, 8.4); schrift({ text: d.hinweis, y: d.antwort != null ? 3.0 : 4.3, w: 8.4, h: .56, haengt: false, z: -1.4 }); if (d.mast) mast(-6.75, d.mast); if (q.rechts && !d.uhr) q.rechts(o.platten, 6.75); uhrSetzen(6.75, 5.0, -1.3, 1.05); pulte(d.teams); },
    pih(d) {
      leuchtkasten({ text: d.frage, y: 6.85, w: 9.2, h: 1.0, zeilen: 3, max: 150 }); const x = d.bild ? 2.95 : 0, w = d.bild ? 5.1 : 8; if (d.bild) bildrahmen({ x: -2.55, y: 4.25, w: 4.9, h: 3.5 });
      const T = rahmen({ x, y: 4.9, w, h: 1.75, rz: -.004 }); feld(T, { id: 'preis', x: 0, y: 0, w: w - .5, h: 1.25, text: d.preis || d.stand || '', mitte: 1, max: d.preis ? 1.1 : .8, farbe: d.preis ? s.zahl : s.text, reihen: 2 }); o.ziele.preis = [x, 4.9, -1.4, .8]; schrift({ text: d.hinweis, x, y: 3.55, w, h: .6, haengt: false, z: -1.4, zeilen: 2 });
      (d.gruppen || []).forEach((g, i) => { schrift({ text: g.name, x: i ? 7.0 : -7.0, y: 5.6, w: 1.7, h: .6, farbe: g.farbe, ry: i ? -.17 : .17 }); schrift({ text: g.punkte, x: i ? 7.0 : -7.0, y: 4.55, w: 1.7, h: 1.2, farbe: g.farbe, ry: i ? -.17 : .17, haengt: false }); }); if (!(d.gruppen || []).length) { if (d.mast) mast(-6.9, d.mast); if (q.rechts) q.rechts(o.platten, 6.9); } uhrSetzen(d.bild ? 2.95 : 0, 2.65, -1.0, .72); pulte(d.teams);
    },
    tp(d) {
      radBauen(d.rad); [-1.2, 1.2].forEach(q => stange(-3.75 + q, 6.4, -1.6)); schrift({ text: d.kat, x: 2.9, y: 7.0, w: 4.4, h: .66, farbe: d.katFarbe }); if (d.frage) leuchtkasten({ text: d.frage, x: 2.9, y: 5.5, w: 7.0, h: 1.75, zeilen: 3, max: 160 }); if (d.antwort != null) { const T = rahmen({ x: 2.9, y: 3.55, w: 7.2, h: 1.35, rz: -.004 }); feld(T, { id: 'lsg', x: 0, y: 0, w: 6.7, h: .9, text: d.antwort, mitte: 1, max: .72, farbe: s.zahl, reihen: 3 }); } schrift({ text: d.hinweis, x: 2.9, y: 2.5, w: 7, h: .52, haengt: false, z: -1.4 }); uhrSetzen(7.1, 3.0); pulte(d.teams);
    },
    ergebnis(d) {
      const T = rahmen({ y: 6.1, w: 11, h: 1.9, rz: -.003 }); feld(T, { id: 'sieg', x: 0, y: 0, w: 10.5, h: 1.4, text: d.sieger, mitte: 1, max: 1.1, sp: Math.max(16, d.sieger.length + (d.sieger.length % 2)), farbe: s.zahl }); o.ziele.sieger = [0, 6.1, -1.4, .8]; if (d.zeile) antwortTafel({ antwort: d.zeile }, 4.1, 1.35, 8);
      /* Siegertreppchen: Platz 1 in der Mitte und am hoechsten */ const R = d.teams.slice().sort((a, b) => (Number(b.wert) || 0) - (Number(a.wert) || 0)).slice(0, 8), k = R.length; let L = R; if (k === 3) L = [R[1], R[0], R[2]]; if (k === 4) L = [R[3], R[1], R[0], R[2]]; const platz = t => R.filter(q => (Number(q.wert) || 0) > (Number(t.wert) || 0)).length; pulte(L, { z: .9, hoch: k > 1 && k < 5 ? i => Math.max(.3, 1.5 - platz(L[i]) * .6) : null });
    },
    /* Turnierstand: Rangtafel links, Spielplan als Plakat rechts */
    turnier(d) {
      leuchtkasten({ text: d.frage, y: 7.05, w: 6.6, h: .8, zeilen: 1, max: 150 }); const n = d.teams.length, r = Math.max(4, n), BW = 6.5, BH = 4.5, T = rahmen({ x: -4.35, y: 4.0, w: BW, h: BH, ry: .05, rz: -.004 }), zh = (BH - .5) / r, sp = raster(d.teams.map(t => t.name), 9, 16); for (let i = 0; i < r; i++) { const t = d.teams[i] || { name: '', punkte: '', nr: ' ' }; feld(T, { id: 'r' + i, x: 0, y: (BH - .5) / 2 - (i + .5) * zh, w: BW - .5, h: Math.min(.8, zh - .18), vorn: t.nr, text: t.name, hinten: t.punkte, stellen: 3, sp, max: .7, lampe: i ? null : 'an' }); }
      const S = d.spiele, w = 7.4, h = 4.9, W = 1480, H = 980, g = new THREE.Group(); g.position.set(3.75, 4.0, -1.3); g.rotation.y = -.06; P(g); g.add(M(rb(w + .3, h + .3, .22, .08), s.g, 0, 0, -.14)); [[0, h / 2 + .07, w + .3, .14], [0, -h / 2 - .07, w + .3, .14], [-w / 2 - .07, 0, .14, h], [w / 2 + .07, 0, .14, h]].forEach(([a, b, c, e]) => g.add(M(rb(c, e, .14, .03), s.l, a, b, .02))); [-2.6, 2.6].forEach(q => stange(3.75 + q, 6.5, -1.55));
      g.add(schild(W, H, c => { c.fillStyle = '#f3e9cf'; c.fillRect(0, 0, W, H); const zh = Math.min(140, (H - 40) / Math.max(1, S.length)); S.forEach((q, i) => { const y = 20 + i * zh, m = y + zh / 2; if (q.jetzt) { c.fillStyle = '#ffd257'; c.fillRect(16, y + 4, W - 32, zh - 8); } else if (i % 2) { c.fillStyle = 'rgba(90,60,20,.08)'; c.fillRect(16, y + 4, W - 32, zh - 8); } c.fillStyle = '#2a1c0c'; c.textBaseline = 'middle'; c.textAlign = 'left'; c.font = s.titel(Math.min(54, zh * .46)); c.fillText(q.nr, 46, m + 2); c.fillText(q.name + '  ' + q.gewicht, 120, m + 2, 760); c.textAlign = 'right'; if (q.punkte.length) { const b = Math.min(130, 520 / q.punkte.length); q.punkte.forEach((p, j) => { c.font = s.titel(Math.min(44, zh * .4)); c.fillText(p, W - 50 - (q.punkte.length - 1 - j) * b, m + 2, b - 14); }); } else { c.font = s.titel(Math.min(40, zh * .36)); c.globalAlpha = q.jetzt ? 1 : .6; c.fillText(q.stand, W - 50, m + 2, 560); c.globalAlpha = 1; } }); }, w, 0, 0, 0, { roughness: .95, specularIntensity: .1, color: '#a39c8c' })); if (q.besuch) q.besuch([]);
    },
  };

  verschmelzen(o.fest); if (spiegel) spiegel.add(o.fest.clone()); let bild = null; const klon = () => { if (!spiegel) return; if (bild) spiegel.remove(bild); spiegel.add(bild = o.platten.clone()); };
  return { kamera: q.kamera, stil: s,
    szene(d) {
      stifte = []; o.raum = null; o.ziele = {}; o.bildfeld = null; const neu = art && art !== d.art; if (rad && d.art !== 'tp') { o.leben.remove(rad.g); rad = null; } if (q.vorher) q.vorher(d); (AUFBAU[d.art] || AUFBAU.frage)(d);
      const im = new THREE.InstancedMesh(stift, achse, Math.max(1, stifte.length)); im.userData.teilt = true; im.count = stifte.length; stifte.forEach((m, i) => im.setMatrixAt(i, m)); im.castShadow = true; P(im); verschmelzen(o.platten); klon();
      if (neu) { /* neuer Aufbau: die Kamera kommt von der Seite heran */ const k = q.kamera, a = hash(o.t) < .5 ? -1 : 1; o.fahre({ p: [k.p[0] + a * 3.4, k.p[1] + .5, k.p[2] - 2.6], z: [k.z[0] - a * .5, k.z[1] + .25, k.z[2]], f: k.f }); } art = d.art;
    },
    /** @param {string|null} text Sekunden, null = keine Uhr */
    uhr(text, eilig) {
      const z = zeit; if (text == null || text === '' || !z.ort) { z.g.visible = false; z.text = null; z.max = 1; return; } z.g.visible = true; z.g.position.set(...z.ort.slice(0, 3)); z.g.scale.setScalar(z.ort[3]); if (z.text === text && z.eilig === eilig) return; z.text = text; z.eilig = eilig; const n = parseInt(text, 10) || 0; z.max = Math.max(z.max, n); const c = z.c.getContext('2d'), f = eilig ? '#d3271b' : s.licht.schrift; c.fillStyle = s.licht.grund; c.fillRect(0, 0, 320, 320); c.lineWidth = 22; c.strokeStyle = 'rgba(0,0,0,.12)'; c.beginPath(); c.arc(160, 160, 138, 0, 7); c.stroke(); c.strokeStyle = eilig ? '#d3271b' : s.uhrFarbe || '#e09a1e'; c.beginPath(); c.arc(160, 160, 138, -PI / 2, -PI / 2 + 2 * PI * n / z.max); c.stroke(); c.fillStyle = f; setzen(c, text, 160, 168, 210, 190, s.titel, 1, 180); z.t.needsUpdate = true;
    },
    art: () => art,
    /** @param {number} w Drehung des Rads in Grad, wie sie die Seite gerade zeigt */
    radStellen(w) { if (rad) rad.dreh.rotation.z = -w * PI / 180; },
    bild(t, dt) { if (q.bild) q.bild(t, dt); },
  };
}
export { hash, um };
