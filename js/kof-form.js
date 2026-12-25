// @ts-check
/* ═══ NICHT MEIN KOFFER: DIE FORM DER DINGE ═════════════════════════════════
   Wo liegt ein Ding, passt es hinein, hat der Finger es getroffen? Host und Handy rechnen
   mit genau dieser Datei: der Host prueft damit, was die Handys schicken, und das Handy
   klemmt beim Ziehen an derselben Wand.

   Masse: Koffer innen 100 x 64, x nach rechts, y nach unten, dreh in Grad im Uhrzeigersinn.
   Der Umriss kommt aus vendor/koffer/dinge.js (Vieleck, Anteile von b und h, -.5 bis .5).
   ════════════════════════════════════════════════════════════════════════ */

/** alpha: nur beim Zeichnen, 0 = weg. @typedef {{id:string,x:number,y:number,dreh:number,ebene:number,alpha?:number}} KofLage */

const KOF_B = 100, KOF_H = 64;
/** So weit neben dem Umriss zaehlt ein Fingerabdruck noch: ein Finger ist am Handy rund 8 Einheiten breit. */
const KOF_NAH = 2.5;

/** @returns {Record<string,{name:string,b:number,h:number,groesse:string,merkmale:string[],umriss:number[][]}>} */
function kofDinge(){ const d = /** @type {any} */ (window).KOFFER_DINGE; return (d && d.dinge) || {}; }
/** Umriss eines Dings an seinem Platz. @param {KofLage} l @returns {number[][]} */
function kofUmriss(l){
  const d = kofDinge()[l.id];
  if (!d) return [];
  const w = l.dreh * Math.PI / 180, c = Math.cos(w), s = Math.sin(w);
  return d.umriss.map(([u, v]) => { const x = u * d.b, y = v * d.h; return [l.x + x * c - y * s, l.y + x * s + y * c]; });
}
/** Platz so verschieben, dass das Ding im Koffer liegt. Was gedreht hoeher ist als der Koffer, liegt mittig.
 *  @template {KofLage} T @param {T} l @returns {T} */
function kofKlemme(l){
  const p = kofUmriss(l);
  if (!p.length) return l;
  /** @param {number} i @param {number} wand @param {number} jetzt */
  const achse = (i, wand, jetzt) => {
    const a = Math.min(...p.map(q => q[i])), b = Math.max(...p.map(q => q[i]));
    if (b - a >= wand) return jetzt + (wand - a - b) / 2;
    return jetzt + Math.max(0, -a) - Math.max(0, b - wand);
  };
  return { ...l, x: Math.round(achse(0, KOF_B, l.x) * 100) / 100, y: Math.round(achse(1, KOF_H, l.y) * 100) / 100 };
}
/** Abstand eines Punkts vom Umriss, innen 0. @param {KofLage} l @param {number} x @param {number} y */
function kofAbstand(l, x, y){
  const p = kofUmriss(l);
  let innen = false, nah = Infinity;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++){
    const [ax, ay] = p[i], [bx, by] = p[j];
    if ((ay > y) !== (by > y) && x < (bx - ax) * (y - ay) / (by - ay) + ax) innen = !innen;
    const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
    nah = Math.min(nah, Math.hypot(x - ax - t * dx, y - ay - t * dy));
  }
  return innen ? 0 : nah;
}
/** @param {KofLage} l @param {number} x @param {number} y */
function kofTrifft(l, x, y){ return kofAbstand(l, x, y) <= KOF_NAH; }
/** Welches Ding meint ein Punkt? Das naechste, bei mehreren das oberste; -1 = daneben.
 *  @param {KofLage[]} dinge @param {number} x @param {number} y @param {number} [weit] */
function kofWelches(dinge, x, y, weit){
  let best = -1, wert = weit === undefined ? KOF_NAH : weit;
  dinge.forEach((l, i) => { const a = kofAbstand(l, x, y); if (a < wert || (a === wert && (best < 0 || l.ebene > dinge[best].ebene))) { best = i; wert = a; } });
  return best;
}
/** Einen Platz suchen, der moeglichst wenig verdeckt. @param {string} id @param {KofLage[]} schon @param {number} [versuche] @returns {KofLage} */
function kofPlatz(id, schon, versuche){
  const d = kofDinge()[id], belegt = schon.flatMap(kofUmriss);
  /** @type {KofLage} */ let best = { id, x: KOF_B / 2, y: KOF_H / 2, dreh: 0, ebene: 1 + Math.max(0, ...schon.map(l => l.ebene)) };
  let wert = Infinity;
  for (let v = 0; d && v < (versuche || 24) && wert > 0; v++){
    const l = kofKlemme({ ...best, x: Math.random() * KOF_B, y: Math.random() * KOF_H, dreh: Math.floor(Math.random() * 8) * 45 });
    const w = belegt.filter(([x, y]) => kofAbstand(l, x, y) < 1).length + kofUmriss(l).filter(([x, y]) => schon.some(q => kofAbstand(q, x, y) < 1)).length;
    if (w < wert){ wert = w; best = l; }
  }
  return kofKlemme(best);
}
/** Fingerabdruck als SVG, Farbe kommt aus currentColor: Schleifen um einen Kern, wie vom Zoll abgenommen. */
function kofAbdruckSvg(){
  const bogen = [6, 11, 16, 21, 26, 31, 36].map((r, i) => `<path d="M${50 - r} ${64 + r * .9}C${50 - r * 1.25} ${46 - r * .3} ${50 - r * .8} ${42 - r * 1.05} ${50 + r * .08} ${42 - r * 1.02}S${50 + r * 1.2} ${50 - r * .35} ${50 + r * .96} ${66 + r * (i % 2 ? .7 : .95)}" stroke-dasharray="${i % 3 === 1 ? '26 3 60 2' : i % 3 === 2 ? '48 2.5 30 3' : '90 2 40 2'}"/>`).join('');
  return `<svg class="kof-abdruck" viewBox="0 0 100 118" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3.1" stroke-linecap="round">${bogen}<path d="M50 48c2 14 1 32-4 52M43 62c0 14-2 26-8 36M58 60c1 16 0 30-4 44"/></g></svg>`;
}
