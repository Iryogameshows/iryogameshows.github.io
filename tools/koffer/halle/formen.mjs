/* Körper: Schalen mit runden Kanten und Verformung, Rohre, Gurte, gezogene Profile, Körper aus Abstandsfeldern. Maße in Metern. */
import * as THREE from 'three';
export { THREE }; export const PI = Math.PI, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
let sa = 7; export const wuerfle = n => { sa = n; }, zu = () => (sa = sa * 16807 % 2147483647) / 2147483647, um = (a, b) => a + (b - a) * zu();
export const klemm = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), weich = (a, b, x) => { const t = klemm((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const h3 = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
export const rau3 = (x, y, z) => { const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), f = t => t * t * (3 - 2 * t), u = f(x - i), v = f(y - j), w = f(z - k), m = (a, b, t) => a + (b - a) * t; return m(m(m(h3(i, j, k), h3(i + 1, j, k), u), m(h3(i, j + 1, k), h3(i + 1, j + 1, k), u), v), m(m(h3(i, j, k + 1), h3(i + 1, j, k + 1), u), m(h3(i, j + 1, k + 1), h3(i + 1, j + 1, k + 1), u), v), w); };

/** Normalen über gleiche Orte mitteln, damit Nähte zwischen Flächen verschwinden. knick = Winkelgrenze (cos). */
export function glatt(g, knick = -1) {
  const p = g.attributes.position, x = g.index, n = x.count / 3, F = new Float32Array(n * 3), T = new Map(), K = new Array(p.count), N = new Float32Array(p.count * 3), a = V(), b = V(), c = V();
  for (let i = 0; i < p.count; i++) { const k = `${Math.round(p.getX(i) * 2e4)},${Math.round(p.getY(i) * 2e4)},${Math.round(p.getZ(i) * 2e4)}`; K[i] = k; if (!T.has(k)) T.set(k, []); }
  for (let i = 0; i < n; i++) { const q = [x.getX(i * 3), x.getX(i * 3 + 1), x.getX(i * 3 + 2)]; a.fromBufferAttribute(p, q[0]); b.fromBufferAttribute(p, q[1]).sub(a); c.fromBufferAttribute(p, q[2]).sub(a); b.cross(c); F[i * 3] = b.x; F[i * 3 + 1] = b.y; F[i * 3 + 2] = b.z; q.forEach(j => T.get(K[j]).push(i)); }
  const E = new Array(p.count).fill(-1); for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) E[x.getX(i * 3 + j)] = i;
  for (let i = 0; i < p.count; i++) { let X = 0, Y = 0, Z = 0; const e = E[i]; if (e < 0) continue; const ex = F[e * 3], ey = F[e * 3 + 1], ez = F[e * 3 + 2], el = Math.hypot(ex, ey, ez) || 1; for (const f of T.get(K[i])) { const fx = F[f * 3], fy = F[f * 3 + 1], fz = F[f * 3 + 2]; if (knick > -1) { const l = Math.hypot(fx, fy, fz) || 1; if ((ex * fx + ey * fy + ez * fz) / (el * l) < knick) continue; } X += fx; Y += fy; Z += fz; } const l = Math.hypot(X, Y, Z) || 1; N[i * 3] = X / l; N[i * 3 + 1] = Y / l; N[i * 3 + 2] = Z / l; }
  g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); return g;
}
const teile = (h, r, n, k = 5) => { const L = [], i = h - r; for (let j = 0; j <= k; j++) L.push(-i - r * Math.tan(PI / 4 * (1 - j / k))); for (let j = 1; j < n; j++) L.push(-i + 2 * i * j / n); for (let j = 0; j <= k; j++) L.push(i + r * Math.tan(PI / 4 * j / k)); return L; };
/** Kasten mit runden Kanten, Mitte im Ursprung. verform(p, n) schiebt die Punkte. */
export function schale(b, h, t, r, { nx = 24, ny = 32, nz = 14, verform, knick = -1, k = 5 } = {}) {
  const H = [b / 2, h / 2, t / 2]; r = Math.min(r, H[0] * .99, H[1] * .99, H[2] * .99); const A = [teile(H[0], r, nx, k), teile(H[1], r, ny, k), teile(H[2], r, nz, k)], P = [], I = [], q = V(), i = V(), d = V();
  const seite = (a, u, v, s) => { const L = A[u], M = A[v], o = P.length / 3; for (const y of M) for (const x of L) { const c = [0, 0, 0]; c[a] = s * H[a]; c[u] = x; c[v] = y; q.set(...c); i.set(klemm(q.x, -H[0] + r, H[0] - r), klemm(q.y, -H[1] + r, H[1] - r), klemm(q.z, -H[2] + r, H[2] - r)); d.copy(q).sub(i).normalize(); q.copy(i).addScaledVector(d, r); if (verform) verform(q, d); P.push(q.x, q.y, q.z); }
    for (let y = 0; y < M.length - 1; y++) for (let x = 0; x < L.length - 1; x++) { const e = o + y * L.length + x, f = e + L.length; s > 0 ? I.push(e, e + 1, f + 1, e, f + 1, f) : I.push(e, f + 1, e + 1, e, f, f + 1); } };
  seite(2, 0, 1, 1); seite(2, 0, 1, -1); seite(0, 1, 2, 1); seite(0, 1, 2, -1); seite(1, 2, 0, 1); seite(1, 2, 0, -1);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); g.setIndex(I); return glatt(g, knick);
}
/** kleiner Quader mit Fase */
export const quader = (b, h, t, r = .004, k = 2) => schale(b, h, t, Math.min(r, b / 2.05, h / 2.05, t / 2.05), { nx: 1, ny: 1, nz: 1, k });
export const rohr = (L, r, { n = 0, s = 10, zu: zug = false, art = 'catmullrom', sp = .5 } = {}) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(L.map(p => Array.isArray(p) ? V(...p) : p), zug, art, sp), n || L.length * 8, r, s, zug);
export const zyl = (r, h, n = 24, r2 = r) => new THREE.CylinderGeometry(r2, r, h, n);
/** gedrehter Körper mit weichen Kanten: L = [[r, y], …] */
export const dreh = (L, n = 32) => new THREE.LatheGeometry(L.map(p => new THREE.Vector2(...p)), n);
/** Gurt um einen Kasten (Schleife in der yz-Ebene bei x = 0): Breite w, Dicke d. */
export function gurt(w, d, h, t, r, { welle = 0, n = 10, seed = 1 } = {}) {
  const L = [], a = h / 2, b = t / 2; r = Math.min(r, a, b); const ecke = (cy, cz, w0) => { for (let i = 0; i <= 8; i++) { const q = w0 + i / 8 * PI / 2; L.push([cy + Math.cos(q) * r, cz + Math.sin(q) * r, Math.cos(q), Math.sin(q)]); } }, kante = (y0, z0, y1, z1, ny, nz) => { for (let i = 1; i < n; i++) L.push([y0 + (y1 - y0) * i / n, z0 + (z1 - z0) * i / n, ny, nz]); };
  ecke(a - r, b - r, 0); kante(a - r, b, -a + r, b, 0, 1); ecke(-a + r, b - r, PI / 2); kante(-a, b - r, -a, -b + r, -1, 0); ecke(-a + r, -b + r, PI); kante(-a + r, -b, a - r, -b, 0, -1); ecke(a - r, -b + r, PI * 1.5); kante(a, -b + r, a, b - r, 1, 0);
  const P = [], I = [], q = [[-.5, 0], [-.46, 1], [.46, 1], [.5, 0]], m = L.length; L.forEach(([y, z, ny, nz], i) => { const s = welle * (rau3(i * .7, seed * 9, 0) - .5) * 2; q.forEach(([u, v]) => P.push(u * w + s, y + ny * v * d, z + nz * v * d)); });
  for (let i = 0; i < m; i++) { const j = (i + 1) % m; for (let k = 0; k < 3; k++) { const a0 = i * 4 + k, b0 = j * 4 + k; I.push(a0, b0 + 1, a0 + 1, a0, b0, b0 + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); g.setIndex(I); return glatt(g, .6);
}
/** Profil [[seitlich, y], …] entlang eines Wegs ziehen. weg(s) -> { p, q(uer) }; */
export function profilzug(weg, len, prof, n, zug = false, knick = .7) {
  const P = [], I = [], m = prof.length, U = []; for (let i = 0; i <= n; i++) { const { p, q } = weg(len * i / n); prof.forEach(([a, y], j) => { P.push(p.x + q.x * a, y, p.z + q.z * a); U.push(len * i / n, j / m); }); }
  for (let i = 0; i < n; i++) for (let j = 0; j < m - 1; j++) { const a = i * m + j, b = a + m; I.push(a, b + 1, b, a, a + 1, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); return glatt(g, knick);
}
/** Körper aus einem Abstandsfeld f(x,y,z) < 0 innen, in der Kiste [a, b], Schritt s. */
export function feld(f, a, b, s) {
  const n = [0, 1, 2].map(i => Math.ceil((b[i] - a[i]) / s) + 1), [X, Y, Z] = n, W = new Float32Array(X * Y * Z), at = (i, j, k) => i + X * (j + Y * k); for (let k = 0; k < Z; k++) for (let j = 0; j < Y; j++) for (let i = 0; i < X; i++) W[at(i, j, k)] = f(a[0] + i * s, a[1] + j * s, a[2] + k * s);
  const D = new Int32Array(X * Y * Z).fill(-1), P = [], I = [], E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], c = [0, 1, 2, 3, 4, 5, 6, 7].map(i => [i & 1, i >> 1 & 1, i >> 2 & 1]);
  for (let k = 0; k < Z - 1; k++) for (let j = 0; j < Y - 1; j++) for (let i = 0; i < X - 1; i++) { const w = c.map(q => W[at(i + q[0], j + q[1], k + q[2])]); let m = 0; w.forEach(v => { if (v < 0) m++; }); if (!m || m === 8) continue; let x = 0, y = 0, z = 0, e = 0; E.forEach(([p, q]) => { if (w[p] < 0 === w[q] < 0) return; const t = w[p] / (w[p] - w[q]); x += c[p][0] + (c[q][0] - c[p][0]) * t; y += c[p][1] + (c[q][1] - c[p][1]) * t; z += c[p][2] + (c[q][2] - c[p][2]) * t; e++; }); D[at(i, j, k)] = P.length / 3; P.push(a[0] + (i + x / e) * s, a[1] + (j + y / e) * s, a[2] + (k + z / e) * s); }
  const v4 = (p, q, r, t, um2) => { if (p < 0 || q < 0 || r < 0 || t < 0) return; um2 ? I.push(p, q, r, p, r, t) : I.push(p, r, q, p, t, r); };
  for (let k = 1; k < Z - 1; k++) for (let j = 1; j < Y - 1; j++) for (let i = 1; i < X - 1; i++) { const w = W[at(i, j, k)] < 0; if (w !== W[at(i + 1, j, k)] < 0) v4(D[at(i, j - 1, k - 1)], D[at(i, j, k - 1)], D[at(i, j, k)], D[at(i, j - 1, k)], w); if (w !== W[at(i, j + 1, k)] < 0) v4(D[at(i - 1, j, k - 1)], D[at(i - 1, j, k)], D[at(i, j, k)], D[at(i, j, k - 1)], w); if (w !== W[at(i, j, k + 1)] < 0) v4(D[at(i - 1, j - 1, k)], D[at(i, j - 1, k)], D[at(i, j, k)], D[at(i - 1, j, k)], w); }
  const N = [], h = s * .5, o = V(); for (let i = 0; i < P.length; i += 3) { const [x, y, z] = [P[i], P[i + 1], P[i + 2]]; o.set(f(x + h, y, z) - f(x - h, y, z), f(x, y + h, z) - f(x, y - h, z), f(x, y, z + h) - f(x, y, z - h)).normalize(); N.push(o.x, o.y, o.z); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); g.setIndex(I); return g;
}
export const kap = (p, a, b, r, r2 = r) => { const x = b[0] - a[0], y = b[1] - a[1], z = b[2] - a[2], u = p[0] - a[0], v = p[1] - a[1], w = p[2] - a[2], t = klemm((u * x + v * y + w * z) / (x * x + y * y + z * z || 1)); return Math.hypot(u - x * t, v - y * t, w - z * t) - (r + (r2 - r) * t); }, ell = (p, c, r) => { const x = (p[0] - c[0]) / r[0], y = (p[1] - c[1]) / r[1], z = (p[2] - c[2]) / r[2], k = Math.hypot(x, y, z), q = Math.hypot(x / r[0], y / r[1], z / r[2]); return k < 1e-6 ? -Math.min(...r) : k * (k - 1) / q; }, vsm = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
export const kast = (p, c, h, r = 0) => { const x = Math.abs(p[0] - c[0]) - h[0] + r, y = Math.abs(p[1] - c[1]) - h[1] + r, z = Math.abs(p[2] - c[2]) - h[2] + r; return Math.hypot(Math.max(x, 0), Math.max(y, 0), Math.max(z, 0)) + Math.min(Math.max(x, y, z), 0) - r; };
export const M = (g, m, p, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.castShadow = o.receiveShadow = true; if (p) p.add(o); return o; };
export const G = (p, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.set(rx, ry, rz); if (p) p.add(g); return g; };
/** viele gleiche Körper: L = [Matrix4, …] */
export const viele = (g, m, L, p) => { const o = new THREE.InstancedMesh(g, m, L.length); L.forEach((q, i) => o.setMatrixAt(i, q)); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; if (p) p.add(o); return o; };
export const lage = (x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), V(sx, sy, sz));
/** Stab von a nach b als Matrix für einen Einheitszylinder (Höhe 1) */
export const stab = (a, b, r) => { const p = V(...a), q = V(...b), d = q.clone().sub(p), l = d.length(); return new THREE.Matrix4().compose(p.lerp(q, .5), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()), V(r, l, r)); };
/** Alle festen Netze mit gleichem Stoff in einer Gruppe zusammenfassen (weniger Aufrufe). Objekt-Koordinaten der Stoffe gehen dabei in die der Gruppe über. */
export function buendeln(g) {
  g.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert(), T = new Map(), m4 = new THREE.Matrix4(), n3 = new THREE.Matrix3(), v = V(); g.traverse(o => { if (!o.isMesh || o.isInstancedMesh || o.children.length || !o.visible || o.userData.einzeln || o.material.transparent) return; for (let q = o.parent; q && q !== g; q = q.parent) if (q.userData.einzeln) return; const k = o.material.uuid + o.castShadow; (T.get(k) || T.set(k, []).get(k)).push(o); });
  T.forEach(L => { if (L.length < 2) return; let nv = 0, ni = 0; L.forEach(o => { const q = o.geometry; nv += q.attributes.position.count; ni += q.index ? q.index.count : q.attributes.position.count; }); const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), U = new Float32Array(nv * 2), I = new Uint32Array(ni); let a = 0, b = 0;
    L.forEach(o => { const q = o.geometry, p = q.attributes.position, n = q.attributes.normal, u = q.attributes.uv; m4.multiplyMatrices(inv, o.matrixWorld); n3.getNormalMatrix(m4); const f = m4.determinant() < 0; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(m4).toArray(P, (a + i) * 3); v.fromBufferAttribute(n, i).applyMatrix3(n3).normalize().toArray(N, (a + i) * 3); if (u) { U[(a + i) * 2] = u.getX(i); U[(a + i) * 2 + 1] = u.getY(i); } } const c = q.index ? q.index.count : p.count, x = i => q.index ? q.index.getX(i) : i; for (let i = 0; i < c; i += 3) { I[b++] = a + x(i); I[b++] = a + x(f ? i + 2 : i + 1); I[b++] = a + x(f ? i + 1 : i + 2); } a += p.count; o.parent.remove(o); });
    const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.BufferAttribute(P, 3)); q.setAttribute('normal', new THREE.BufferAttribute(N, 3)); q.setAttribute('uv', new THREE.BufferAttribute(U, 2)); q.setIndex(new THREE.BufferAttribute(I, 1)); const o = new THREE.Mesh(q, L[0].material); o.castShadow = L[0].castShadow; o.receiveShadow = true; g.add(o); }); return g;
}
export const leinwand = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
export const bild = (c, srgb = true) => { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return t; };
