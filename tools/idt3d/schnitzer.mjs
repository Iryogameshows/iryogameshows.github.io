/* Verteilt das Schnitzen auf Threads und merkt sich fertige Netze.
   Gibt es keine Threads (alte Browser, gesperrte Blob-Adressen), wird im Hauptthread geschnitzt,
   ein Auftrag je Atempause, damit das Hauptfenster bedienbar bleibt. */
import text from './.werker-text.mjs'; import { schnitze, schluessel, AUFTRAEGE, WEITE } from './figur.mjs'; import { geometrie } from './stoff.mjs';
export class Schnitzer {
  constructor() { this.lager = new Map(); this.offen = []; this.warten = new Map(); this.bank = []; this.nr = 0; this.zahl = Math.max(2, Math.min(6, (navigator.hardwareConcurrency || 4) - 2)); this.ohne = false; }
  thread() { let w; try { this.url ||= URL.createObjectURL(new Blob([text], { type: 'text/javascript' })); w = new Worker(this.url); } catch (e) { this.ohne = true; return null; }
    const b = { w, frei: true }; w.onmessage = e => { b.frei = true; const a = this.warten.get(e.data.id); this.warten.delete(e.data.id); if (a) a.fertig(e.data.n || null, e.data.fehler); this.weiter(); }; w.onerror = e => { if (e.preventDefault) e.preventDefault(); this.ohne = true; const z = [...this.warten.values()]; this.warten.clear(); this.bank.forEach(q => q.w.terminate()); this.bank = []; this.offen.unshift(...z); this.weiter(); }; this.bank.push(b); return b; }
  weiter() {
    if (!this.offen.length) { if (!this.warten.size) { clearTimeout(this.schluss); this.schluss = setTimeout(() => { if (!this.offen.length && !this.warten.size) { this.bank.forEach(b => b.w.terminate()); this.bank = []; } }, 4000); } return; }
    if (this.ohne) { if (this.laeuft) return; this.laeuft = true; setTimeout(() => { this.laeuft = false; const a = this.offen.shift(); if (a) { let n = null, f; try { n = schnitze(a.fig, a.was, a.s); } catch (e) { f = String(e); } a.fertig(n, f); } this.weiter(); }, 12); return; }
    while (this.offen.length) { let b = this.bank.find(q => q.frei); if (!b && this.bank.length < this.zahl) b = this.thread(); if (!b) return this.ohne ? this.weiter() : undefined; const a = this.offen.shift(), id = ++this.nr; b.frei = false; this.warten.set(id, a); b.w.postMessage({ id, fig: a.fig, was: a.was, s: a.s }); }
  }
  /** Alle Netze einer Figur in einer Stufe ('fein','grob','maske'). vorn = dringend. */
  hole(fig, stufe, vorn = false) {
    const s = stufe === 'grob' ? this.grob || WEITE.grob : WEITE[stufe], k = stufe + s + '|' + schluessel(fig); let e = this.lager.get(k); if (e) { if (vorn) { const n = this.offen.filter(a => a.k === k); if (n.length) { this.offen = [...n, ...this.offen.filter(a => a.k !== k)]; } } return e; }
    e = { geos: null, benutzt: 0 }; this.lager.set(k, e); e.da = Promise.all(AUFTRAEGE[stufe].map(was => new Promise((ok, nein) => { const a = { k, fig, was, s, fertig: (n, f) => f ? nein(new Error('Schnitzer ' + was + ': ' + f)) : ok(n ? geometrie(n) : null) }; if (vorn) this.offen.unshift(a); else this.offen.push(a); }))).then(g => { e.geos = g; return g; }); this.weiter(); return e;
  }
  /** Netze wegwerfen, die niemand mehr braucht (andere Runde, andere Spieler). */
  raeume(figs) { const h = new Set(figs.map(schluessel)); for (const [k, e] of this.lager) if (!h.has(k.slice(k.indexOf('|') + 1)) || (k.startsWith('grob') && !k.startsWith('grob' + (this.grob || WEITE.grob) + '|'))) { this.lager.delete(k); this.offen = this.offen.filter(a => a.k !== k); e.da.then(g => g.forEach(x => x && x.dispose())).catch(() => {}); } }
}
