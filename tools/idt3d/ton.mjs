/* Klänge der Gegenüberstellung. Grundlage sind die echten Aufnahmen aus vendor/klang.js (Schreib-
   maschinentaste, Glocke, Klingel, Applaus): langsamer abgespielt wird die Taste zu Holz auf Holz,
   zu Schritten, zum Stempel. Dazu nur, was in so einem Raum wirklich surrt: die Lampe und die Luft.
   Keine Trommeln, keine Melodien. Der AudioContext gehört dem Hauptfenster, dort hat der Host geklickt. */
export class Ton {
  constructor(quelle, roh) { this.quelle = quelle || (() => null); this.roh = roh || (() => null); this.buf = null; this.an = null; this.still = false; }
  async laden(ctx) { if (this.laedt) return; this.laedt = true; const r = this.roh(); if (!r) { this.laedt = false; return; } const o = {}; for (const n of ['taste', 'schreibglocke', 'klingel', 'klatschen', 'beifall']) if (r[n]) try { const b = await ctx.decodeAudioData(Uint8Array.from(atob(r[n]), z => z.charCodeAt(0)).buffer), d = b.getChannelData(0); let a = 0; while (a < d.length && Math.abs(d[a]) < .02) a++; o[n] = { b, ab: Math.max(0, a / b.sampleRate - .002) }; } catch (e) { /* Klang fehlt, Bühne läuft weiter */ } this.buf = o; }
  ctx() { if (this.still) return null; let c = null; try { c = this.quelle(); } catch (e) { /* Hauptfenster weg */ } if (!c || c.state !== 'running') return null; if (this.c !== c) { this.c = c; this.buf = null; this.laedt = false; this.an = null; } if (!this.buf) this.laden(c); if (!this.an) this.raum(c); return c; }
  /** Raumton: Lampensurren und stehende Luft, sehr leise */
  raum(c) {
    const aus = c.createGain(), k = c.createDynamicsCompressor(); aus.gain.value = 0; aus.connect(k); k.connect(c.destination); this.an = { aus, k }; const n = c.sampleRate * 5, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); let x = 0; for (let i = 0; i < n; i++) { x = (x + (Math.random() * 2 - 1) * .05) * .985; d[i] = x * 2.4; } for (let i = 0; i < 4000; i++) { const u = i / 4000; d[i] = d[i] * u + d[n - 4000 + i] * (1 - u); }
    const l = c.createBufferSource(); l.buffer = b; l.loop = true; l.loopEnd = (n - 4000) / c.sampleRate; const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 420; const g = c.createGain(); g.gain.value = .22; l.connect(f); f.connect(g); g.connect(aus); l.start();
    const s = this.surr = c.createGain(); s.gain.value = .35; s.connect(aus); [[100, .020], [200, .010], [300, .006], [700, .0022]].forEach(([h, v]) => { const o = c.createOscillator(), q = c.createGain(); o.frequency.value = h; q.gain.value = v; o.connect(q); q.connect(s); o.start(); this.oszi = (this.oszi || []).concat(o); }); this.lauf = l;
  }
  raumAn(an, surren = .35) { const c = this.ctx(); if (!c || !this.an) return; const g = this.an.aus.gain; g.cancelScheduledValues(c.currentTime); g.setTargetAtTime(an ? .5 : 0, c.currentTime, an ? .8 : .25); this.surr.gain.setTargetAtTime(surren, c.currentTime, .4); }
  /** Aufnahme n, Tempo r, Lautstärke g, Ort x (-1..1), Filter tief (Hz) */
  spiel(n, { r = 1, g = .5, x = 0, tief = 0, in: t = 0, dauer = 0 } = {}) { const c = this.ctx(); if (!c || !this.buf || !this.buf[n]) return; const q = c.createBufferSource(), v = c.createGain(), p = c.createStereoPanner(), z = c.currentTime + .005 + t; q.buffer = this.buf[n].b; q.playbackRate.value = r; v.gain.value = g; p.pan.value = Math.max(-1, Math.min(1, x)); if (tief) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = tief; q.connect(f); f.connect(v); } else q.connect(v); v.connect(p); p.connect(this.an ? this.an.k : c.destination); q.start(z, this.buf[n].ab); if (dauer) { v.gain.setValueAtTime(g, z + dauer * .6); v.gain.linearRampToValueAtTime(0, z + dauer); q.stop(z + dauer + .02); } }
  schalter(x = 0) { this.spiel('taste', { r: 1.35, g: .5, x }); this.spiel('taste', { r: .62, g: .28, x, in: .035 }); }
  holz(g = .5, x = 0, r = 1) { this.spiel('taste', { r: .46 * r * (.94 + Math.random() * .12), g, x, tief: 2600 }); }
  poltern(x = 0, g = .7) { [[0, 1, 1], [.19, .55, 1.12], [.31, .34, 1.2], [.39, .2, 1.3], [.45, .1, 1.36]].forEach(([t, l, r]) => setTimeout(() => this.holz(g * l, x, r * .9), t * 1000)); }
  schritt(x = 0, g = .2) { this.spiel('taste', { r: .30 + Math.random() * .04, g, x, tief: 900 }); }
  stempel(x = 0) { this.spiel('taste', { r: .34, g: .95, x, tief: 1500 }); this.spiel('taste', { r: .72, g: .4, x, in: .01 }); }
  glocke(g = .5) { this.spiel('schreibglocke', { g }); } klingel(g = .45) { this.spiel('klingel', { g }); } klatschen(g = .4) { this.spiel('klatschen', { g }); } beifall(g = .6) { this.spiel('beifall', { g }); }
  tippen(x = 0) { this.spiel('taste', { r: .95 + Math.random() * .2, g: .13, x }); }
  plopp(x = 0) { this.spiel('taste', { r: 2.1, g: .6, x }); this.spiel('taste', { r: .5, g: .5, x, tief: 1200, in: .02 }); }
  /** Wolle: dumpfes Rascheln aus der Applausaufnahme; eine Masche: leises Schnippen */
  wolle(g = .5, x = 0) { this.spiel('klatschen', { r: .42, g: g * .35, x, tief: 700, dauer: .28 }); }
  masche(x = 0) { this.spiel('taste', { r: 1.7 + Math.random() * .5, g: .10, x, tief: 3200, dauer: .05 }); }
  ende() { try { if (this.an) { this.an.aus.gain.value = 0; this.lauf.stop(); this.oszi.forEach(o => o.stop()); this.an.aus.disconnect(); this.an.k.disconnect(); } } catch (e) { /* schon zu */ } this.an = null; this.oszi = []; this.still = true; }
}
