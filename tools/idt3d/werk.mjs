/* Handwerkszeug für die Häkelfiguren: Rauschen, Zeichenflächen, Fäden. */
import * as THREE from 'three';
export { THREE };
export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), PI = Math.PI, TAU = PI * 2, klemm = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, misch = (a, b, t) => a + (b - a) * t, stufe = (a, b, x) => { const t = klemm((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const hash = n => { const s = Math.sin(n * 127.1 + 3.7) * 43758.5453; return s - Math.floor(s); };
export function rausch(x, y = 0) { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), h = (a, b) => hash(a + b * 57.3); return misch(misch(h(i, j), h(i + 1, j), u), misch(h(i, j + 1), h(i + 1, j + 1), u), v); }
/* willReadFrequently = im Hauptspeicher malen. Sonst malt Chrome auf der Grafikkarte, und die 10.000 Maschen des Titelbanners
   hielten dort 2 s lang alles auf, auch das Übersetzen der Shader. */
export function leinwand(w, h, malen) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); if (malen) malen(g, w, h); return c; }
export function tex(c, farbe = true) { const t = new THREE.CanvasTexture(c); if (farbe) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; }
export function verform(geo, f) { const p = geo.attributes.position, v = V(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); f(v, i); p.setXYZ(i, v.x, v.y, v.z); } geo.computeVertexNormals(); return geo; }
