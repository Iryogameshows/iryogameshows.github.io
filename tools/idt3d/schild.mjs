/* Schrift über dem Bild. Alles, was man lesen muss, ist echtes HTML: scharf auf jeder Stufe.
   Texte auf Papier liegen als Tinte (multiply) genau auf der Fläche im Raum und wandern mit ihr;
   das Licht darunter bleibt das der Szene. Eingaben kommen nur über textContent hinein. */
import { V } from './bild.mjs';
export const CSS = `
#idt3d{position:absolute;inset:0;z-index:5;overflow:hidden;background:#000;contain:strict;font-family:'IDT Slab','Zilla Slab',Rockwell,Georgia,serif;font-weight:700;color:#f3e6c8;--e:calc(var(--h,1080)*.01px);line-height:1.14;letter-spacing:0;text-transform:none;text-align:left}
#idt3d canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
#idt3d .i-l{position:absolute;inset:0;pointer-events:none}
#idt3d .i-t{position:absolute;left:0;top:0;transition:opacity .45s;opacity:0;visibility:hidden}
#idt3d .i-t.an{opacity:1;visibility:visible}
#idt3d .i-schab{font-family:'IDT Schablone','Big Shoulders Stencil Display','Arial Narrow',sans-serif;font-weight:900;letter-spacing:.02em;text-transform:uppercase;line-height:.92}
#idt3d .i-tinte{color:#17110b;transform-origin:0 0;will-change:transform;mix-blend-mode:multiply;transition:opacity .3s}
#idt3d .i-tafel{box-sizing:border-box;padding:0 calc(var(--e)*1.6) 0 calc(var(--e)*10.6);display:flex;align-items:center}
#idt3d .i-tafel i{position:absolute;left:calc(var(--e)*1.9);width:calc(var(--e)*7.4);text-align:center;top:50%;translate:0 -52%;font-style:normal;font-size:calc(var(--e)*15);line-height:.8}
#idt3d .i-tafel span{display:block;overflow-wrap:anywhere;text-wrap:pretty;line-height:1.13;width:100%}
#idt3d .i-tafel u{text-decoration:none;opacity:0}
#idt3d .i-stempel{font-family:'IDT Schablone',sans-serif;font-weight:900;text-transform:uppercase;color:#a02414;mix-blend-mode:multiply;border:calc(var(--e)*.7) solid currentColor;padding:calc(var(--e)*.6) calc(var(--e)*2) calc(var(--e)*.3);line-height:.95;font-size:calc(var(--e)*7.6);text-align:center;translate:-50% -50%;transition:none;white-space:nowrap;max-width:46vw}
#idt3d .i-stempel.an{animation:idtStempel .28s cubic-bezier(.2,.9,.3,1.15) both}
@keyframes idtStempel{from{scale:1.9;opacity:0}60%{opacity:1}to{scale:1;opacity:1}}
#idt3d .i-titel{left:0;right:0;text-align:center}
#idt3d .i-ut{left:0;right:0;top:auto;bottom:calc(var(--e)*3.2);text-align:center;padding:0 9vw;transition:opacity .18s}
#idt3d .i-ut{text-wrap:balance;line-height:1}
#idt3d .i-ut span{font-size:calc(var(--e)*5);line-height:1.16}
#idt3d .i-ut.tafel span{font-size:calc(var(--e)*5.4)}
#idt3d .i-fehler{color:#a01c0e;border-bottom:.07em solid transparent}#idt3d .i-fehler.voll{border-bottom-color:#a01c0e}
#idt3d .i-karte{box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;align-items:flex-start}
#idt3d .i-karte>div{width:100%;line-height:1.05;overflow-wrap:anywhere;text-wrap:pretty}
#idt3d .i-karte b{color:#8d1408}
#idt3d .i-blatt{box-sizing:border-box;padding:5% 6%}
#idt3d .i-blatt u{text-decoration:none;opacity:0}
#idt3d .i-blatt h3{font:inherit;margin:0}
@media (prefers-reduced-motion:reduce){#idt3d .i-t,#idt3d .i-stempel.an{transition:none;animation:none}}
`;
export const el = (art, klasse, eltern, text) => { const e = document.createElement(art); if (klasse) e.className = klasse; if (text !== undefined) e.textContent = text; if (eltern) eltern.appendChild(e); return e; };
export class Schrift {
  constructor(wrap) { this.l = el('div', 'i-l', wrap); this.alle = []; this.breit = 1920; this.hoch = 1080; }
  neu(klasse, art = 'div') { const e = el(art, 'i-t ' + klasse, this.l); this.alle.push(e); return e; }
  static an(e, an) { if (e._an !== an) { e._an = an; e.classList.toggle('an', an); } }
  leeren() { this.alle.forEach(e => Schrift.an(e, false)); }
  /** Punkt im Raum -> Bildpunkte, oder null hinter der Kamera */
  punkt(k, v) { const p = v.clone().project(k); return p.z > 1 ? null : [(p.x * .5 + .5) * this.breit, (.5 - p.y * .5) * this.hoch]; }
  /** Element genau auf ein Rechteck im Raum legen: o = Objekt, Mitte (x,y,z), Größe b×h in Einheiten; pe = Bildpunkte je Einheit */
  auf(e, k, o, x, y, z, b, h, pe) {
    const W = b * pe, H = h * pe, q = [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([a, c]) => this.punkt(k, V(x + a * b / 2, y + c * h / 2, z).applyMatrix4(o.matrixWorld))); if (q.some(p => !p)) { e.style.transform = 'translateX(-9999px)'; return; } if (e._w !== W || e._h !== H) { e._w = W; e._h = H; e.style.width = W + 'px'; e.style.height = H + 'px'; }
    const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q, dx1 = x1 - x2, dx2 = x3 - x2, sx = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, sy = y0 - y1 + y2 - y3, d = dx1 * dy2 - dx2 * dy1; if (Math.abs(d) < 1e-6) return; const g = (sx * dy2 - dx2 * sy) / d, i = (dx1 * sy - sx * dy1) / d, m = [(x1 - x0 + g * x1) / W, (y1 - y0 + g * y1) / W, 0, g / W, (x3 - x0 + i * x3) / H, (y3 - y0 + i * y3) / H, 0, i / H, 0, 0, 1, 0, x0, y0, 0, 1]; e.style.transform = 'matrix3d(' + m.map(v => +v.toFixed(7)).join(',') + ')';
  }
  static ort(e, x, y) { e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; }
  static mitte(e, x, y) { e.style.translate = `calc(${x.toFixed(1)}px - 50%) calc(${y.toFixed(1)}px - 50%)`; }
  /** Größte Schrift, bei der der Text in seinen Kasten passt */
  passen(e, box, max, min) { let a = min, b = max; const ok = s => { e.style.fontSize = s + 'px'; return e.scrollHeight <= box.h + 1 && e.scrollWidth <= box.b + 1; }; if (ok(max)) return max; for (let i = 0; i < 6; i++) { const m = (a + b) / 2; if (ok(m)) a = m; else b = m; } ok(a); return a; }
}
