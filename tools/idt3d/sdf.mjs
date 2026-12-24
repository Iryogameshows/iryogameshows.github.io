/* Das Schnitzmesser: Abstandsfunktion -> Netz mit Messerfacetten, abgegriffenen Kanten und Hohlkehlen.
   Läuft ohne three.js und ohne Fenster, damit es in eigenen Threads arbeiten kann (werker.mjs). */
export const PI = Math.PI, TAU = PI * 2;
let sa = 7; export const saat = n => { sa = (Math.abs(n | 0) % 2147483646) + 1; }; export const rnd = () => { sa = (sa * 16807) % 2147483647; return (sa - 1) / 2147483646; }; export const um = (a, b) => a + (b - a) * rnd();
export const kl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, mix = (a, b, t) => a + (b - a) * t, st = (a, b, x) => { const t = kl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const smin = (a, b, k) => { const h = kl(.5 + .5 * (b - a) / k); return b + (a - b) * h - k * h * (1 - h); }, smax = (a, b, k) => -smin(-a, -b, k);
export const ell = (x, y, z, cx, cy, cz, a, b, c) => { const X = (x - cx) / a, Y = (y - cy) / b, Z = (z - cz) / c, k0 = Math.sqrt(X * X + Y * Y + Z * Z), X1 = X / a, Y1 = Y / b, Z1 = Z / c, k1 = Math.sqrt(X1 * X1 + Y1 * Y1 + Z1 * Z1); return k1 < 1e-6 ? -Math.min(a, b, c) : k0 * (k0 - 1) / k1; };
export const kap = (x, y, z, a, b, r, s = r) => { const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2], t = kl((px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz)), u = px - bx * t, v = py - by * t, w = pz - bz * t; return Math.sqrt(u * u + v * v + w * w) - (r + (s - r) * t); };
export const kasten = (x, y, z, cx, cy, cz, a, b, c, r) => { const X = Math.abs(x - cx) - a + r, Y = Math.abs(y - cy) - b + r, Z = Math.abs(z - cz) - c + r; return Math.hypot(Math.max(X, 0), Math.max(Y, 0), Math.max(Z, 0)) + Math.min(Math.max(X, Y, Z), 0) - r; };
/* Rauschen -1..1 für Muster */ const hz = (x, y, z) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 1274126177) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; }; export const rausch = (x, y, z) => { const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z); let a = x - i, b = y - j, c = z - k; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); c = c * c * (3 - 2 * c); const L = (y1, z1) => hz(i, y1, z1) + (hz(i + 1, y1, z1) - hz(i, y1, z1)) * a, u = L(j, k) + (L(j + 1, k) - L(j, k)) * b, v = L(j, k + 1) + (L(j + 1, k + 1) - L(j, k + 1)) * b; return (u + (v - u) * c) * 2 - 1; };
/* Farben als sRGB 0..1 */
export const F = h => { const n = /^#[0-9a-f]{6}$/i.test(h) ? parseInt(h.slice(1), 16) : 0x888888; return [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; }, fm = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t], fs = (a, s) => [a[0] * s, a[1] * s, a[2] * s], hell = a => a[0] * .3 + a[1] * .59 + a[2] * .11;
const b8 = v => Math.round(kl(v) * 255), n8 = v => Math.round(kl(v, -1, 1) * 127);

/** Netz aus Abstandsfunktion f im Kasten lo..hi mit Maschenweite s.
 *  farbe(x,y,z,ao) -> [r,g,b]   glanz(x,y,z) -> -1 rohes Holz, 0 matte Farbe, 1 Lack   gewicht(x,y,z) -> [knochen,anteil, …] (höchstens 4 Paare)
 *  facette = Breite der Messerschnitte, tief = wie flach sie sind, glatt(x,y,z) -> 0..1, phase = Rillen in Haaren */
export function schnitz(f, lo, hi, s, { farbe, glanz = 0, gewicht, facette = 0, tief = .5, glatt = null, phase = null, teil = 0, ab = null, kanten = 1 } = {}) {
  const N = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i]) / s) + 2), [A, B, C] = N, D = new Float32Array(A * B * C), Q = 4, AB = A * B;
  for (let k0 = 0; k0 < C; k0 += Q) for (let j0 = 0; j0 < B; j0 += Q) for (let i0 = 0; i0 < A; i0 += Q) {
    const m = f(lo[0] + (i0 + 1.5) * s, lo[1] + (j0 + 1.5) * s, lo[2] + (k0 + 1.5) * s), fern = Math.abs(m) > s * Q * 1.6, kE = Math.min(C, k0 + Q), jE = Math.min(B, j0 + Q), iE = Math.min(A, i0 + Q);
    for (let k = k0; k < kE; k++) for (let j = j0; j < jE; j++) for (let i = i0; i < iE; i++) D[i + A * j + AB * k] = fern ? m : f(lo[0] + i * s, lo[1] + j * s, lo[2] + k * s);
  }
  const id = new Int32Array(A * B * C).fill(-1), P = [], I = [], v = new Float64Array(8), ea = [0, 2, 4, 6, 0, 1, 4, 5, 0, 1, 2, 3], eb = [1, 3, 5, 7, 2, 3, 6, 7, 4, 5, 6, 7], of = [0, 1, A, A + 1, AB, AB + 1, AB + A, AB + A + 1];
  for (let k = 0; k < C - 1; k++) for (let j = 0; j < B - 1; j++) for (let i = 0, n = A * j + AB * k; i < A - 1; i++, n++) {
    let m = 0; for (let q = 0; q < 8; q++) { const w = D[n + of[q]]; v[q] = w; if (w < 0) m |= 1 << q; } if (m === 0 || m === 255) continue; let x = 0, y = 0, z = 0, c = 0;
    for (let e = 0; e < 12; e++) { const a = ea[e], b = eb[e]; if ((v[a] < 0) === (v[b] < 0)) continue; const t = v[a] / (v[a] - v[b]); x += (a & 1) + ((b & 1) - (a & 1)) * t; y += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t; z += (a >> 2 & 1) + ((b >> 2 & 1) - (a >> 2 & 1)) * t; c++; }
    id[n] = P.length / 3; P.push(lo[0] + (i + x / c) * s, lo[1] + (j + y / c) * s, lo[2] + (k + z / c) * s);
  }
  const q4 = (a, b, c, d, u) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (u) I.push(a, b, c, a, c, d); else I.push(a, c, b, a, d, c); };
  for (let k = 1; k < C - 1; k++) for (let j = 1; j < B - 1; j++) for (let i = 1, n = 1 + A * j + AB * k; i < A - 1; i++, n++) { const o = D[n] < 0; if (o !== D[n + 1] < 0) q4(id[n - A - AB], id[n - AB], id[n], id[n - A], o); if (o !== D[n + A] < 0) q4(id[n - 1 - AB], id[n - 1], id[n], id[n - AB], o); if (o !== D[n + AB] < 0) q4(id[n - 1 - A], id[n - A], id[n], id[n - 1], o); }
  if (P.length === 0) return null; const n = P.length / 3, NO = new Float32Array(n * 3), aux = new Int8Array(n * 4), farb = new Uint8Array(n * 4), ph = phase ? new Float32Array(n) : null, kn = new Uint8Array(n * 4), ge = new Uint8Array(n * 4), e = s * .6, e2 = .02 / (e * e);
  for (let i = 0; i < n; i++) {
    const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2], a1 = f(x + e, y, z), a0 = f(x - e, y, z), b1 = f(x, y + e, z), b0 = f(x, y - e, z), c1 = f(x, y, z + e), c0 = f(x, y, z - e), f0 = f(x, y, z); let a = a1 - a0, b = b1 - b0, d = c1 - c0; const l = Math.hypot(a, b, d) || 1; a /= l; b /= l; d /= l; NO[i * 3] = a; NO[i * 3 + 1] = b; NO[i * 3 + 2] = d;
    let ao = 0; for (const h of [.025, .06, .12]) ao += kl(f(x + a * h, y + b * h, z + d * h) / h); ao /= 3; aux[i * 4] = n8((a1 + a0 + b1 + b0 + c1 + c0 - 6 * f0) * e2 * Math.min(1, s / .0112) * (typeof kanten === 'function' ? kanten(x, y, z) : kanten)); /* kanten = wie stark Kanten abgegriffen sind */ aux[i * 4 + 1] = n8(ao); aux[i * 4 + 2] = n8(typeof glanz === 'function' ? glanz(x, y, z) : glanz); aux[i * 4 + 3] = teil;
    if (ph) ph[i] = phase(x, y, z); const q = farbe ? farbe(x, y, z, ao) : [.5, .5, .5]; farb[i * 4] = b8(q[0]); farb[i * 4 + 1] = b8(q[1]); farb[i * 4 + 2] = b8(q[2]); farb[i * 4 + 3] = b8(ab === null ? .3 : typeof ab === 'function' ? ab(x, y, z) : ab);
    const w = gewicht(x, y, z); let r = 255; for (let g = 0; g < w.length / 2 && g < 4; g++) { kn[i * 4 + g] = w[g * 2]; const v = g === w.length / 2 - 1 ? r : Math.min(r, Math.round(w[g * 2 + 1] * 255)); ge[i * 4 + g] = v; r -= v; }
  }
  if (facette) {
    /* Jeder Punkt gehört zum nächsten Messerschnitt und wird zur Ebene dieses Schnitts gezogen. */
    const g = facette, H = new Map(), ke = (a, b, c) => a * 73856093 ^ b * 19349663 ^ c * 83492791, zf = i => [Math.floor(P[i * 3] / g), Math.floor(P[i * 3 + 1] / g), Math.floor(P[i * 3 + 2] / g)];
    const na = (i, cb) => { const [a, b, c] = zf(i); for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) for (let w = -1; w < 2; w++) { const q = H.get(ke(a + u, b + v, c + w)); if (q) for (const s of q) cb(s); } };
    const D2 = (i, s) => { const dx = P[i * 3] - P[s * 3], dy = (P[i * 3 + 1] - P[s * 3 + 1]) * .62, dz = P[i * 3 + 2] - P[s * 3 + 2]; return dx * dx + dy * dy + dz * dz + (NO[i * 3] * NO[s * 3] + NO[i * 3 + 1] * NO[s * 3 + 1] + NO[i * 3 + 2] * NO[s * 3 + 2] < .2 ? g * g : 0); };
    /* Gleich viele Versuche je Fläche, egal wie fein das Netz ist */ const vers = Math.min(n * .7, n * s * s / (g * g) * 26); for (let t = 0; t < vers; t++) { const i = Math.floor(rnd() * n); let ok = true; na(i, s => { if (ok && D2(i, s) < g * g * .42) ok = false; }); if (ok) { const k = ke(...zf(i)); if (!H.has(k)) H.set(k, []); H.get(k).push(i); } }
    const P2 = P.slice(), N2 = NO.slice(), lim = g * .26;
    for (let i = 0; i < n; i++) { let b = 1e9, bs = -1; na(i, s => { const d = D2(i, s); if (d < b) { b = d; bs = s; } }); if (bs < 0) continue; const nx = NO[bs * 3], ny = NO[bs * 3 + 1], nz = NO[bs * 3 + 2], dn = NO[i * 3] * nx + NO[i * 3 + 1] * ny + NO[i * 3 + 2] * nz; if (dn < .45) continue; let t = ((P[bs * 3] - P[i * 3]) * nx + (P[bs * 3 + 1] - P[i * 3 + 1]) * ny + (P[bs * 3 + 2] - P[i * 3 + 2]) * nz) / dn, w = tief * Math.exp(-((t / lim) ** 2)); if (glatt) w *= glatt(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]); t = kl(t, -lim, lim) * w; for (let q = 0; q < 3; q++) { P2[i * 3 + q] += NO[i * 3 + q] * t; N2[i * 3 + q] = NO[i * 3 + q] * (1 - w) + NO[bs * 3 + q] * w; } }
    for (let i = 0; i < n * 3; i++) { P[i] = P2[i]; NO[i] = N2[i]; }
  }
  return { n, pos: P, nor: NO, aux, farb, ph, kn, ge, idx: I };
}

/** Rohr entlang von Punkten (Brillengestell, Kette, Kordel). */
export function rohr(p, r, { farbe = [.5, .5, .5], glanz = 0, knochen = 0, seiten = 8, zu = false, teil = 0 } = {}) {
  const m = p.length, pos = [], nor = [], idx = [], U = [.13, .97, .21]; let u = U;
  for (let i = 0; i < m; i++) { const a = p[zu ? (i - 1 + m) % m : Math.max(0, i - 1)], b = p[zu ? (i + 1) % m : Math.min(m - 1, i + 1)], d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d) || 1; d[0] /= l; d[1] /= l; d[2] /= l; let c = [d[1] * u[2] - d[2] * u[1], d[2] * u[0] - d[0] * u[2], d[0] * u[1] - d[1] * u[0]]; const cl = Math.hypot(...c) || 1; c = c.map(q => q / cl); u = [c[1] * d[2] - c[2] * d[1], c[2] * d[0] - c[0] * d[2], c[0] * d[1] - c[1] * d[0]]; const R = typeof r === 'function' ? r(i / (m - 1)) : r; for (let k = 0; k < seiten; k++) { const w = k / seiten * TAU, x = Math.cos(w), y = Math.sin(w), q = [0, 1, 2].map(j => c[j] * x + u[j] * y); pos.push(p[i][0] + q[0] * R, p[i][1] + q[1] * R, p[i][2] + q[2] * R); nor.push(...q); } }
  for (let i = 0; i < (zu ? m : m - 1); i++) for (let k = 0; k < seiten; k++) { const a = i * seiten + k, b = i * seiten + (k + 1) % seiten, c = (i + 1) % m * seiten + k, d = (i + 1) % m * seiten + (k + 1) % seiten; idx.push(a, b, c, b, d, c); }
  return starr({ pos, nor, idx }, { farbe, glanz, knochen, teil });
}
/** Fertige Punkte mit einheitlicher Farbe an einen Knochen hängen. */
export function starr({ pos, nor, idx }, { farbe = [.5, .5, .5], glanz = 0, knochen = 0, teil = 0, ao = 1, ab = .3 } = {}) {
  const n = pos.length / 3, aux = new Int8Array(n * 4), farb = new Uint8Array(n * 4), kn = new Uint8Array(n * 4), ge = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { const q = typeof farbe === 'function' ? farbe(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]) : farbe; aux[i * 4 + 1] = n8(ao); aux[i * 4 + 2] = n8(glanz); aux[i * 4 + 3] = teil; farb[i * 4] = b8(q[0]); farb[i * 4 + 1] = b8(q[1]); farb[i * 4 + 2] = b8(q[2]); farb[i * 4 + 3] = b8(ab); kn[i * 4] = knochen; ge[i * 4] = 255; }
  return { n, pos, nor: Float32Array.from(nor), aux, farb, ph: null, kn, ge, idx };
}
/** Kugelkappe um den Ursprung, Pol +y, bis zum Winkel w; für Augenlider. dick schließt den Rand. */
export function kappe(r, w, dick, o, breit = 28, hoch = 10) {
  const pos = [], nor = [], idx = [], reihe = (R, a, s) => { for (let k = 0; k <= breit; k++) { const p = k / breit * TAU, n = [Math.sin(a) * Math.cos(p), Math.cos(a), Math.sin(a) * Math.sin(p)]; pos.push(n[0] * R, n[1] * R, n[2] * R); nor.push(n[0] * s, n[1] * s, n[2] * s); } }; let z = 0;
  for (let i = 0; i <= hoch; i++, z++) reihe(r, w * i / hoch, 1); /* Rand rund nach innen */ for (let i = 1; i <= 3; i++, z++) { const q = i / 3 * PI, R = r - dick * (.5 - .5 * Math.cos(q)), a = w + Math.sin(q) * dick * .55 / r; reihe(R, a, 1); for (let k = 0; k <= breit; k++) { const p = k / breit * TAU, b = pos.length - (breit + 1 - k) * 3, c = Math.cos(q), s = Math.sin(q), n = [Math.sin(a) * Math.cos(p) * c + Math.cos(a) * Math.cos(p) * s, Math.cos(a) * c - Math.sin(a) * s, Math.sin(a) * Math.sin(p) * c + Math.cos(a) * Math.sin(p) * s]; nor[b] = n[0]; nor[b + 1] = n[1]; nor[b + 2] = n[2]; } }
  for (let i = 0; i < z - 1; i++) for (let k = 0; k < breit; k++) { const a = i * (breit + 1) + k, b = a + 1, c = a + breit + 1, d = c + 1; idx.push(a, b, c, b, d, c); } return starr({ pos, nor, idx }, o);
}

/** Strähnen: Ketten aus Kegelstücken, mit Rillen in Laufrichtung. L = [{p:[[x,y,z]…], r:[…]}] */
export function straehnen(L, k = .012, zahl = 5) {
  const S = []; L.forEach((l, ci) => { for (let i = 0; i < l.p.length - 1; i++) { const A = l.p[i], B = l.p[i + 1]; let dx = B[0] - A[0], dy = B[1] - A[1], dz = B[2] - A[2]; const le = Math.hypot(dx, dy, dz) || 1e-6; dx /= le; dy /= le; dz /= le; let u = [-dy, dx, 0], ul = Math.hypot(...u); if (ul < .1) { u = [0, -dz, dy]; ul = Math.hypot(...u) || 1; } u = u.map(q => q / ul); const w = [dy * u[2] - dz * u[1], dz * u[0] - dx * u[2], dx * u[1] - dy * u[0]]; S.push([A[0], A[1], A[2], dx, dy, dz, le, ...u, ...w, l.r[i], l.r[i + 1], ci, i]); } });
  const G = .07, hd = G * .87, Z = new Map(), D1 = (s, x, y, z) => { const px = x - s[0], py = y - s[1], pz = z - s[2], t = kl((px * s[3] + py * s[4] + pz * s[5]) / s[6]); return Math.hypot(px - s[3] * s[6] * t, py - s[4] * s[6] * t, pz - s[5] * s[6] * t) - (s[13] + (s[14] - s[13]) * t); };
  const f = (x, y, z) => {
    const a = Math.floor(x / G), b = Math.floor(y / G), c = Math.floor(z / G), ke = (a + 500) * 1e6 + (b + 500) * 1e3 + c + 500; let q = Z.get(ke); if (!q) { const X = (a + .5) * G, Y = (b + .5) * G, W = (c + .5) * G; let mi = 9; const ds = S.map(s => { const d = D1(s, X, Y, W); if (d < mi) mi = d; return d; }); q = { mi: mi - hd, l: S.filter((s, i) => ds[i] < mi + 2 * hd + k) }; Z.set(ke, q); } f.ph = .01; if (q.mi > .13) return q.mi;
    let D = 9, d = 9, ci = -1, be = 9; for (const s of q.l) { if (s[15] !== ci) { D = smin(D, d, k); d = 9; ci = s[15]; } const px = x - s[0], py = y - s[1], pz = z - s[2], t = kl((px * s[3] + py * s[4] + pz * s[5]) / s[6]), qx = px - s[3] * s[6] * t, qy = py - s[4] * s[6] * t, qz = pz - s[5] * s[6] * t, w = Math.sqrt(qx * qx + qy * qy + qz * qz) - (s[13] + (s[14] - s[13]) * t); if (w < d) d = w; if (w < be) { be = w; f.ra = s[13] + (s[14] - s[13]) * t; f.ph = Math.atan2(qx * s[10] + qy * s[11] + qz * s[12], qx * s[7] + qy * s[8] + qz * s[9]) * zahl + (s[16] + t) * .5 + ci; } } return smin(D, d, k);
  }; return f;
}

/** Teile zu einem Netz zusammenfassen, Zahlen klein ablegen. */
export function fassen(T) {
  T = T.filter(Boolean); let n = 0, m = 0; for (const t of T) { n += t.n; m += t.idx.length; } const pos = new Float32Array(n * 3), nor = new Int16Array(n * 4), aux = new Int8Array(n * 4), farb = new Uint8Array(n * 4), ph = new Float32Array(n).fill(-9), kn = new Uint8Array(n * 4), ge = new Uint8Array(n * 4), idx = new Uint32Array(m); let a = 0, b = 0;
  for (const t of T) { pos.set(t.pos, a * 3); aux.set(t.aux, a * 4); farb.set(t.farb, a * 4); kn.set(t.kn, a * 4); ge.set(t.ge, a * 4); if (t.ph) ph.set(t.ph, a); for (let i = 0; i < t.n; i++) { const x = t.nor[i * 3], y = t.nor[i * 3 + 1], z = t.nor[i * 3 + 2], l = 32767 / (Math.hypot(x, y, z) || 1); nor[(a + i) * 4] = x * l; nor[(a + i) * 4 + 1] = y * l; nor[(a + i) * 4 + 2] = z * l; } for (let i = 0; i < t.idx.length; i++) idx[b + i] = t.idx[i] + a; a += t.n; b += t.idx.length; }
  return { pos, nor, aux, farb, ph, kn, ge, idx };
}
