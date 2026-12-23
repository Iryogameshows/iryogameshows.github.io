/* David moderiert: eine vierte Puppe, die vor der Richterbank hochkommt, ins Mikrofon spricht und
   wieder abtaucht. Sie gehoert nicht zu b.puppen - die drei dort werden befragt, benotet und entlarvt.

   Er kommt nur, wenn David auch spricht: ohne Aufnahme bleibt es bei Schild und Untertitel. Der Mund
   folgt der Aufnahme (huelle: Lautstaerke je 1/50 s, vom Hauptfenster berechnet). */
import { Puppe } from './szene.mjs';
const UNTEN = -3.9, MIK = { rx: .33, ry: .4, rz: .86 }, ARM = { lx: -.62, ly: .02, lz: .5 };
export function einbauenModerator(Spiel) {
  const P = Spiel.prototype;
  P.modBauen = function () {
    const b = this.b, alt = b.mehr, m = this.mod = new Puppe('david', 0); b.sz.add(m.wurzel); m.wurzel.visible = false; m.p.y.x = m.p.y.z = UNTEN; m.p.z.x = m.p.z.z = 2.55; m.p.maul.k = 1500; m.p.maul.d = 62; m.z({ ...MIK, ...ARM }); ['rx', 'ry', 'rz', 'lx', 'ly', 'lz'].forEach(k => { m.p[k].x = m.p[k].z; }); b.verraumen();
    b.mehr = { schritt: dt => { alt.schritt(dt); if (!m.wurzel.visible) return; this.modMund(); m.schritt(dt); if (m.p.y.z <= UNTEN && m.p.y.x < UNTEN + .15) m.wurzel.visible = false; }, stelle: t => { alt.stelle(t); if (m.wurzel.visible) m.stelle(t); } };
  };
  P.modRaeumen = function () { this.huelle = null; if (this.mod) this.mod.z({ y: UNTEN, maul: 0 }); };
  /** Mund nach der Aufnahme. t0 = Beginn der Aufnahme in Szenenzeit. */
  P.modMund = function () { const h = this.huelle; if (!h) return; const i = Math.round((this.b.t - h.t0) * h.rate), e = h.werte[i] || 0; this.mod.p.maul.z = e < .08 ? .01 : Math.min(1, .12 + e * .8); if (e > .55 && Math.random() < .03) this.mod.p.nick.v += .5; };
  /** Hoch bei x. gross: naeher an der Kamera. */
  P.modHer = function (t, x = 0, o = {}) { const m = this.mod; this.T(t, () => { if (!m.wurzel.visible) { m.p.y.x = -2.9; m.p.x.x = m.p.x.v = 0; m.x0 = x; } m.wurzel.visible = true; m.p.x.z = x - m.x0; m.z({ y: -.08, neig: 0, dreh: 0, nick: 0, roll: 0, braue: 0, braueH: .3, ...MIK, ...ARM, ...o }).stoss({ y: 3.6, neig: x > 0 ? -.8 : .8 }); }); this.L(t, 'plopp', [x, 0, 2.5]); };
  P.modWeg = function (t) { this.T(t, () => { this.mod.z({ y: UNTEN, maul: 0, nick: .1 }); }); this.L(t, 'plopp', [this.mod.x0, 0, 2.5], { ab: true }); };
  P.modTut = function (...l) { l.forEach(([t, o]) => this.T(t, () => this.mod.z(o))); };
  /** Aufnahme fuer die laufende Szene, von Sekunde 0 an. key: 'intro', 'finale', 'runde1' … */
  P.modStimme = function (key) { const h = this.stimmhuelle ? this.stimmhuelle(key) : null; this.huelle = h ? { ...h, t0: this.t0 } : null; return !!h; };
}
