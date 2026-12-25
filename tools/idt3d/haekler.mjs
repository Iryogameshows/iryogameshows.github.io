/* Häkelt Figuren im Hintergrund und merkt sich fertige Netze.
   Jede Figur entsteht in kleinen Schritten (Generatoren in haekel.mjs). Beamer und Hauptfenster teilen
   sich einen Thread, deshalb wird nach wenigen Millisekunden abgegeben. */
import { kopfBauen, leibBauen } from './haekel.mjs'; import { sauber, schluessel } from './schema.mjs';
export const GUETE = { fein: 1, mittel: .68, grob: .42 };
export class Haekler {
  constructor() { this.lager = new Map(); this.offen = []; this.laeuft = false; this.takt = 7; }
  get fleissig() { return this.offen.length > 0; }
  /** Netze einer Figur in 'fein' oder 'grob'. vorn = dringend. Ergebnis: { geos: {kopf, leib}|null, da: Promise } */
  hole(fig, stufe, vorn = false) {
    const k = stufe + '|' + schluessel(fig); let e = this.lager.get(k); if (e) { if (vorn && !e.geos) { const i = this.offen.indexOf(e); if (i > 0) { this.offen.splice(i, 1); this.offen.unshift(e); } } return e; }
    const o = sauber(fig), q = GUETE[stufe]; e = { k, geos: null }; e.da = new Promise((ok, nein) => { e.ok = ok; e.nein = nein; }); e.da.catch(() => { }); e.werk = (function* () { const leib = yield* leibBauen(o, q), kopf = yield* kopfBauen(o, q); leib.grob = kopf.grob = q < .7; return { kopf, leib }; })(); this.lager.set(k, e); if (vorn) this.offen.unshift(e); else this.offen.push(e); if (!this.laeuft) { this.laeuft = true; setTimeout(() => this.arbeite(), 0); } return e;
  }
  arbeite() {
    const bis = performance.now() + this.takt; do { const e = this.offen[0]; if (!e) break; let r; try { r = e.werk.next(); } catch (f) { this.offen.shift(); this.lager.delete(e.k); e.nein(f); continue; } if (r.done) { this.offen.splice(this.offen.indexOf(e), 1); e.geos = r.value; e.werk = null; e.ok(e.geos); } } while (performance.now() < bis);
    if (this.offen.length && !this.tot) setTimeout(() => this.arbeite(), 2); else this.laeuft = false;
  }
  static jedes(geos, f) { for (const t of ['kopf', 'leib']) for (const n in geos[t]) if (geos[t][n] && geos[t][n].isBufferGeometry) f(geos[t][n]); }
  /** Netze wegwerfen, die niemand mehr braucht. */
  raeume(figs) { const h = new Set(figs.map(schluessel)); for (const [k, e] of this.lager) if (!h.has(k.slice(k.indexOf('|') + 1))) { this.lager.delete(k); this.offen = this.offen.filter(a => a !== e); if (e.geos) { Haekler.jedes(e.geos, g => g.dispose()); for (const t of ['kopf', 'leib']) if (e.geos[t].bild) e.geos[t].bild.dispose(); } } }
}
