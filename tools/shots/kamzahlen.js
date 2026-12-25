/* „Kamera an!": ganze Abende mit den echten Regeln (js/kam-daten.js, js/kam-regeln.js), ohne Browser.
   Erfunden ist nur das Verhalten der Spieler; jeder sieht genau das, was sein Handy zeigt (fremde Dinge nur als Farbe).
     node tools/shots/kamzahlen.js            alles, rund 1 min
   Siegchance 1,00 = so oft, wie es bei gleicher Staerke gerecht waere. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), R = path.resolve(__dirname, '../..');
const K = exports.laden = () => { const c = { console, Math }; vm.createContext(c); vm.runInContext(['js/kam-daten.js', 'js/kam-regeln.js'].map(f => fs.readFileSync(path.join(R, f), 'utf8')).join('\n') + '\n;Object.assign(globalThis,{KAM_DINGE,KAM_SORTEN,KAM_PLAETZE,KAM_HOF,KAM_ZIMMER,KAM_AERMEL,KAM_GEGEN,KAM_STANDORTE});', c); return c; };
const k = K(), r = Math.random, pick = l => l[Math.floor(r() * l.length)];
const SORTEN = Object.keys(k.KAM_SORTEN);

/* ── Spieler: bekommen { raum:[{p,id,w}], nb:{richtung:{uid,flecken:[{p,sorte,nr}],zu,punkte}}, tuer, klauen, gong, letzte } ── */
const schieb = (c, d, n) => ({ art: 'schieben', platz: d.p, richtung: n || pick(Object.keys(c.nb)) });
const schlecht = c => [...c.raum].sort((a, b) => a.w - b.w)[0];
const greif = (c, schlau) => { const l = Object.keys(c.nb).flatMap(n => c.nb[n].flecken.map(f => ({ n, f, w: (schlau ? c.schnitt[f.sorte] : 0) + (c.von.has(f.nr) ? -200 : 0) + r() * (schlau ? 40 : 1) }))).sort((a, b) => b.w - a.w); return l.length ? { art: 'klauen', richtung: l[0].n, platz: l[0].f.p, w: l[0].w } : { art: 'nichts' }; };
const DUMM = exports.DUMM = {
  'nichts tun': () => null,
  'zufällig': c => { const a = r(); if (a < .34 && c.raum.length) return schieb(c, pick(c.raum)); if (a < .67 && c.klauen) return greif(c); return c.tuer ? { art: 'tuer' } : null; },
  'immer das Schlechteste schieben': c => c.raum.length ? schieb(c, schlecht(c)) : null,
  'nur Müll schieben': c => { const d = schlecht(c); return d && d.w < 0 ? schieb(c, d) : { art: 'nichts' }; },
  'Müll immer an denselben': c => { const d = schlecht(c); return d && d.w < 0 ? schieb(c, d, Object.keys(c.nb)[0]) : { art: 'nichts' }; },
  'immer klauen': c => c.klauen ? greif(c, true) : DUMM['nur Müll schieben'](c),
  'immer Gold klauen': c => { if (!c.klauen) return DUMM['nur Müll schieben'](c); const l = Object.keys(c.nb).flatMap(n => c.nb[n].flecken.filter(f => f.sorte === 'gold').map(f => ({ art: 'klauen', richtung: n, platz: f.p }))); return l.length ? pick(l) : DUMM['nur Müll schieben'](c); },
  'Tür, sooft es geht': c => c.tuer ? { art: 'tuer' } : DUMM['nur Müll schieben'](c),
};
/** g: [Tuer bei gutem Zimmer frueh, Tuer bei Muell, klauen statt schieben, auf eben Zugehaltene zielen, auf den Fuehrenden, Tuer spaet] */
const klug = exports.klug = g => c => {
  const mist = c.raum.filter(d => d.w < 0 && !(c.kombi && d.id === 'heu' && c.raum.some(x => x.id === 'ziege')) && !(c.kombi && d.id === 'ziege' && c.raum.some(x => x.id === 'heu'))).sort((a, b) => a.w - b.w);
  if (c.kombi) { const z = mist.findIndex(d => d.id === 'ziege'); if (z > 0) mist.unshift(...mist.splice(z, 1)); }
  const n = Object.keys(c.nb), ziel = () => { const auf = n.filter(x => c.nb[x].zu); return auf.length && r() < g[3] ? pick(auf) : r() < g[4] ? [...n].sort((a, b) => c.nb[b].punkte - c.nb[a].punkte)[0] : pick(n); };
  if (mist.length) { if (c.tuer && r() < g[1]) return { art: 'tuer' }; if (c.klauen && r() < g[2]) return greif(c, true); return schieb(c, mist[0], ziel()); }
  if (c.tuer && r() < (c.gong >= 5 ? g[5] : g[0])) return { art: 'tuer' };
  if (c.klauen) { const x = greif(c, true); if (x.w > -10) return x; }
  return { art: 'nichts' };
};
const normal = exports.normal = () => klug([.3 + r() * .4, r() * .3, r() * .4, r(), r() * .6, .4 + r() * .5]);

/** Eine Runde oder ein Anlauf. ruf(wert, gong) nur im Finale. */
function runde(S, pol, R, st, ruf) {
  const n = S.length, kombi = R >= 2 || !!ruf, meinung = !ruf && R === 4 ? pick(SORTEN) : null, regel = { kombi, meinung }, brett = k.kamBrett(n), namen = S.map((_, i) => 'u' + i), pkt = Object.fromEntries(S.map((p, i) => ['u' + i, p]));
  let sitz = k.kamMischen(namen, r), raeume = Object.fromEntries(k.kamAusteilen(n, regel, r).map((x, i) => ['u' + i, x])), zu = [], t = 0;
  const schnitt = Object.fromEntries(SORTEN.map(s => { let a = 0, b = 0; const l = Object.keys(k.KAM_DINGE).filter(id => k.KAM_DINGE[id].sorte === s); l.forEach(id => { const w = k.kamDingWert(id, null), h = w > 0 ? 1.5 / 9 : 1.5 / 15; a += h * (meinung === s ? -w : w); b += h; }); return [s, a / b]; }));
  const start = Object.values(raeume).map(x => k.kamRaumWert(x, regel).wert); st.startSpanne += Math.max(...start) - Math.min(...start);
  const tuer = Object.fromEntries(namen.map(u => [u, 0])), von = Object.fromEntries(namen.map(u => [u, new Set()])), verpasst = {}, ende = ruf ? 6 : 5 + Math.floor(r() * 4); let rufer = [];
  const sprung = !ruf && R === 3 ? 2 + Math.floor(r() * 2) : 0;
  while (t < ende && !rufer.length) {
    t++;
    const nb = {}; sitz.forEach((u, p) => { nb[u] = Object.fromEntries(Object.entries(k.kamNachbarn(p, brett.spalten)).map(([ri, q]) => [ri, sitz[q]])); });
    const zuege = {}; namen.forEach((u, i) => {
      const raum = raeume[u].map((d, p) => d && { p, id: d.id, w: k.kamDingWert(d.id, meinung), nr: d.nr }).filter(Boolean);
      if (ruf && t > 1 && ruf[i](k.kamRaumWert(raeume[u], regel).wert, t)) { zuege[u] = { art: 'ruf' }; return; }
      const c = { raum, kombi, gong: t, tuer: !zu.includes(u), klauen: !!ruf || R >= 1, schnitt, von: von[u], nb: Object.fromEntries(Object.entries(nb[u]).map(([ri, x]) => [ri, { zu: zu.includes(x), punkte: pkt[x], flecken: raeume[x].map((d, p) => d && { p, sorte: k.KAM_DINGE[d.id].sorte, nr: d.nr }).filter(Boolean) }])) };
      let z = pol[i] === 'praktikant' ? k.kamPraktikant(raeume[u], Object.fromEntries(Object.entries(c.nb).map(([ri, x]) => [ri, x.flecken.map(f => f.p)])), c, id => k.kamDingWert(id, meinung), r) : pol[i](c);
      if (z && z.art === 'tuer' && !c.tuer) z = null;
      if (!z) { z = k.kamOhneEingabe(verpasst[u] || 0, c.tuer); verpasst[u] = (verpasst[u] || 0) + 1; } else verpasst[u] = 0;
      if (z.art === 'schieben') { const d = raeume[u][z.platz]; if (d && k.kamDingWert(d.id, meinung) < 0) von[u].add(d.nr); }
      zuege[u] = z;
    });
    rufer = namen.filter(u => zuege[u].art === 'ruf');
    const e = k.kamGong(raeume, nb, zuege, zu, pkt, r); raeume = e.raeume; zu = e.tuer; namen.forEach(u => { tuer[u] += e.plus[u]; });
    st.gongs++; e.wege.forEach(w => { st[w.art + ' ' + w.ergebnis + (w.grund === 'voll' ? ' voll' : '')] = (st[w.art + ' ' + w.ergebnis + (w.grund === 'voll' ? ' voll' : '')] || 0) + 1; });
    if (sprung && (t === sprung || t === sprung + 3)) sitz = k.kamMischen(sitz, r);
  }
  const w = k.kamWertung(raeume, regel, tuer, ruf ? rufer : null); st.runden++; st.zimmerSpanne += Math.max(...w.map(x => x.zimmer)) - Math.min(...w.map(x => x.zimmer)); st.bestes += Math.max(...w.map(x => x.zimmer)); st.schlechtestes += Math.min(...w.map(x => x.zimmer)); st.voll = Math.max(st.voll, ...Object.values(raeume).map(x => x.filter(Boolean).length));
  if (ruf) { st.anlaeufe++; st.fgongs += t; if (rufer.length) { st.gerufen++; st.rufer += rufer.length; st.richtig += w.filter(x => x.ruf > 0).length; } }
  return S.map((p, i) => p + w[i].gesamt);
}
const leer = exports.leer = () => ({ gongs: 0, runden: 0, startSpanne: 0, zimmerSpanne: 0, bestes: 0, schlechtestes: 0, voll: 0, anlaeufe: 0, fgongs: 0, gerufen: 0, rufer: 0, richtig: 0, fuehrender: 0, letzter: 0, abende: 0 });
/** Ein Abend. @returns Punkte */
const abend = exports.abend = (pol, { runden = 5, finale = null } = {}, st = leer()) => {
  if (pol.length % 2) pol = pol.concat('praktikant'); let S = pol.map(() => 0); for (let R = 0; R < runden; R++) S = runde(S, pol, R, st);
  if (finale) { const m = pol.map((_, i) => i).filter(i => pol[i] !== 'praktikant'), erste = m.reduce((a, i) => S[i] > S[a] ? i : a, 0), letzte = m.reduce((a, i) => S[i] < S[a] ? i : a, 0); const ruf = pol.map((p, i) => p === 'praktikant' ? () => false : finale(i)); for (let a = 0; a < 3; a++) S = runde(S, pol, 9, st, ruf); const sieger = m.reduce((a, i) => S[i] > S[a] ? i : a, 0); st.abende++; if (sieger === erste) st.fuehrender++; if (sieger === letzte) st.letzter++; }
  return S; };
const chance = exports.chance = (ich, feld, n, A, o) => { let w = 0; for (let a = 0; a < A; a++) { const pol = [ich]; for (let i = 1; i < n; i++) pol.push(feld()); const S = abend(pol, o).slice(0, n), m = Math.max(...S); if (S[0] === m) w += 1 / S.filter(x => x === m).length; } return w / A * n; };
exports.lernen = (n, A = 500, S = 30) => { let g = [.5, .15, .2, .5, .3, .6]; for (let s = 0; s < S; s++) { const c = g.map(x => Math.min(1, Math.max(0, x + (r() - .5) * .5))); if (chance(klug(c), () => klug(g), n, A) > 1.08) g = c.map((x, i) => (x + g[i]) / 2); } return g; };

if (require.main === module) {
  { // Dauer mit den Zeiten aus js/kam.js: 12 s je Gong, wenn keiner frueher fertig ist
    const D = eval('(' + /const KAM_DAUER = (\{[^}]*\})/.exec(fs.readFileSync(path.join(R, 'js/kam.js'), 'utf8'))[1] + ')'), min = s => Math.floor(s / 60) + ':' + String(Math.round(s % 60)).padStart(2, '0'), runde = D.ansage + D.vor + 6.5 * (12.4 + D.wusch) + D.an + 3 * D.karte, lauf = D.vor + 4.5 * (12.4 + D.wusch) + D.an + 3 * D.karte, alles = 60 + 5 * (runde + 10) + 2 * D.sprung + D.ansage + 2 * D.anlauf + 3 * lauf + 50;
    console.log(`Dauer: Runde ${min(runde)}, Finale ${min(D.ansage + 2 * D.anlauf + 3 * lauf)}, Abend mit Film und Schau ${min(alles)}, mit 20 % Troedeln ${min(alles * 1.2)}. Laengste Zeit ohne Eingabe ${D.an + 3 * D.karte + 10 + D.ansage} s (Kamera an, Begehung, Stand, Ansage).`);
  }
  const f = (x, n = 2) => x.toFixed(n).replace('.', ','), A = +process.env.A || 1500;
  for (const n of [4, 6, 8]) {
    const g = exports.lernen(n), st = leer(); for (let i = 0; i < 600; i++) abend(Array.from({ length: n }, normal), {}, st);
    console.log(`\n${n} Spieler. Eingespielt: Tür früh ${f(g[0])}, bei Müll ${f(g[1])}, spät ${f(g[5])}, klauen statt schieben ${f(g[2])}`);
    console.log('  Siegchance gegen normale / eingespielte Gegner:'); for (const d of Object.keys(DUMM)) console.log('   ', d.padEnd(34), f(chance(DUMM[d], normal, n, A)), '/', f(chance(DUMM[d], () => klug(g), n, A)));
    const z = x => f((st[x] || 0) / st.gongs, 1); console.log(`  je Gong: Schübe ${z('schieben ok')}, Tür-Abpraller ${z('schieben prall')}, geklaut ${z('klauen ok')}, ins Leere ${z('klauen leer')}, Finger ${z('klauen finger')}, Türen ${z('tuer ok')}; Zimmer voll je Abend ${f(((st['schieben prall voll'] || 0) + (st['klauen leer voll'] || 0)) / 600, 3)}, vollstes ${st.voll}`);
    console.log(`  Startspanne ${f(st.startSpanne / st.runden, 0)}, am Ende bestes ${f(st.bestes / st.runden, 0)}, schlechtestes ${f(st.schlechtestes / st.runden, 0)}`);
    /* Finale: Schwelle lernen, ab der sich Rufen lohnt */
    const S = s => () => (w => w >= s); let pool = Array.from({ length: 14 }, () => 20 + Math.floor(r() * 180)); const nutzen = (s, B) => { let x = 0; for (let b = 0; b < B; b++) { const m = Array.from({ length: n }, normal), S0 = abend(m, { runden: 0, finale: i => i ? S(pick(pool))() : S(s)() }); x += S0[0]; } return x / B; };
    for (let q = 0; q < 12; q++) { const l = pool.map(s => [nutzen(s, 250), s]).sort((a, b) => b[0] - a[0]).slice(0, 8).map(x => x[1]); pool = l.slice(); while (pool.length < 14) pool.push(pick(l) + Math.floor((r() - .5) * 60)); }
    const mit = pool.reduce((a, b) => a + b) / 14, sf = leer(); for (let i = 0; i < 1200; i++) abend(Array.from({ length: n }, normal), { finale: () => S(pick(pool))() }, sf);
    console.log(`  Finale: gelernte Schwelle ${f(mit, 0)}; drei Anläufe bringen: sofort rufen ${f(nutzen(-1e9, 1200), 0)}, ab 60 ${f(nutzen(60, 1200), 0)}, ab 100 ${f(nutzen(100, 1200), 0)}, ab 140 ${f(nutzen(140, 1200), 0)}, nie ${f(nutzen(1e9, 1200), 0)}`);
    console.log(`  Finale: ${f(sf.fgongs / sf.anlaeufe, 1)} Gongs je Anlauf, gerufen in ${f(sf.gerufen / sf.anlaeufe * 100, 0)} %, richtig ${f(sf.richtig / sf.rufer * 100, 0)} %, Führender gewinnt ${f(sf.fuehrender / sf.abende * 100, 0)} %, Letzter ${f(sf.letzter / sf.abende * 100, 0)} %`);
    /* Der ganze Abend samt Finale: gleich gute Spieler, nur das Rufen ist stur */
    const rufer = w => { let x = 0; const M = Math.round(A * .8); for (let b = 0; b < M; b++) { const S0 = abend(Array.from({ length: n }, normal), { finale: i => i ? S(pick(pool))() : S(w)() }).slice(0, n), m = Math.max(...S0); if (S0[0] === m) x += 1 / S0.filter(y => y === m).length; } return x / M * n; };
    console.log(`  Siegchance am ganzen Abend, nur beim Rufen stur: sofort ${f(rufer(-1e9))}, ab 100 ${f(rufer(100))}, ab 160 ${f(rufer(160))}, nie ${f(rufer(1e9))}`);
    const stumm = chance(DUMM['nichts tun'], normal, n, A); console.log(`  totes Handy: Siegchance ${f(stumm)}`);
  }
}
