#!/usr/bin/env node
// KRONENJAGD - Balancing per Simulation. Ohne Abhängigkeiten.
//
//   node sim.js                     voller Bericht (alle Tabellen, Markdown)
//   node sim.js --spieler 6 --runden 12 --kronenpreis 10 --partien 5000
//   node sim.js --hilfe             alle Parameter
//
// Alle Annahmen stehen in DEFAULTS und lassen sich per --name wert ändern.
// Listen (z. B. Minispiel-Auszahlung) als Komma-Liste: --minispiel 8,5,3,1
// Ja/Nein als 1/0: --vorbeiziehen 0
'use strict';

const DEFAULTS = {
  partien: 4000,          // simulierte Partien je Konfiguration
  seed: 20261219,
  spieler: 6,
  runden: 12,
  finaleRunden: 3,        // letzte N Runden = Finale
  startMuenzen: 10,
  wuerfel: 6,             // Augen des Würfels (1..w)
  // Brett: Anzahl Felder je Typ (Summe = Brettlänge). Start zählt als Münzfeld.
  feldPlus: 13, feldMinus: 4, feldEreignis: 4, feldDuell: 3,
  feldLaden: 3, feldAbstimmung: 3, feldBonus: 2,  // Bonus = Glücksfeld +6
  plus: 3, minus: 3, bonusFeld: 6,
  kronenpreis: 10,
  vorbeiziehen: 1,        // 1 = Krone auch beim Vorbeiziehen kaufbar, 0 = nur draufkommen
  kronenSprungMin: 8,     // Kronenfeld springt mind. so weit weg
  kronenfelder: 1,        // gleichzeitig aktive Kronenfelder (0 = automatisch: 3 Sp. 2, 4-6 Sp. 3, 7-8 Sp. 4)
  kronenProBesuch: 1,     // max. Kronen je Besuch (bei genug Münzen)
  duellEinsatz: 5,
  abstimmungVerlust: 5,
  abstimmungZielFuehrer: 0.65, // Anteil Stimmen, die auf den Führenden gehen
  minispiel: [10, 6, 4, 2], // Münzen für Platz 1..k, Rest 0
  minispielSkalieren: 1,  // 1 = Auszahlung wächst mit Spielerzahl (Plätze bis ceil(n/2)+1)
  minispielTeilnahme: 1,  // Trostmünze für alle übrigen
  finaleFaktor: 2,        // Finale: Felder, Duell, Abstimmung ×Faktor
  finaleMinispiel: 1,     // 1 = auch Minispiel-Münzen im Finale ×Faktor
  finaleFelder: 1,        // 1 = Felder, Duell, Abstimmung im Finale ×Faktor (REGELN 4.4: nein)
  finaleKronenfelder: 0,  // zusätzliche Kronenfelder ab der ersten Finalrunde (REGELN 4.4: 1)
  startBonus: 0,          // Münzen beim Überqueren/Landen auf Start (REGELN 4.2: 5, Brett: 3)
  bonusKronen: 3,         // Anzahl Bonuskronen = die ersten N aus bonusArten
  bonusArten: ['minispiel', 'muenzen', 'pech'], // minispiel | muenzen (Höchststand) | pech | felder (gelaufen)
  bonusGleichstandAlle: 1,// 1 = bei Gleichstand bekommen alle Gleichen die Bonuskrone
  skillSd: 0.5,           // Streuung Können (Minispiel/Duell); 0 = reines Glück
  // Laden
  preisDoppel: 5, preisDieb: 6, preisSchild: 4, preisTausch: 10,
  preisRaub: 0,           // Kronenraub im Laden (Krone vom Führenden), 0 = gibt es nicht
  minispielJede: 1,       // Minispiel jede x-te Runde (Finale immer)
  inventar: 3,
  diebMenge: 6,
  // Zeitmodell (Sekunden)
  tWuerfeln: 30,          // Gegenstände + gleichzeitiges Würfeln
  tZug: 25,               // je Figurzug inkl. einfachem Feld
  tDuell: 40, tAbstimmung: 45, tLaden: 25, tEreignis: 15, tKrone: 12,
  tMinispiel: 210,        // 3,5 min inkl. Erklärung und Auflösung
  tZwischenstand: 20,
  tFix: 600,              // Lobby/Regeln 5 + Finale-Ansage 1 + Bonus/Siegerehrung 4 min
};

// ---------- Parameter ----------
function parseArgs(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) continue;
    const k = a.slice(2);
    const v = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : '1';
    o[k] = v;
  }
  return o;
}
function withOpts(base, raw) {
  const c = { ...base };
  for (const [k, v] of Object.entries(raw)) {
    if (!(k in DEFAULTS)) continue;
    c[k] = Array.isArray(DEFAULTS[k]) ? v.split(',').map((x) => (isNaN(+x) ? x : +x)) : Number(v);
  }
  return c;
}

// ---------- Zufall (reproduzierbar) ----------
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
let R = mulberry32(1);
const rnd = () => R();
const ri = (n) => Math.floor(R() * n);
function gauss() { let u = 0, v = 0; while (!u) u = R(); while (!v) v = R(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = ri(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }

// ---------- Brett ----------
function buildBoard(c) {
  const f = [];
  const add = (t, n) => { for (let i = 0; i < n; i++) f.push(t); };
  add('plus', c.feldPlus - 1); add('minus', c.feldMinus); add('ereignis', c.feldEreignis);
  add('duell', c.feldDuell); add('laden', c.feldLaden); add('abst', c.feldAbstimmung); add('bonus', c.feldBonus);
  shuffle(f);
  // Läden nicht direkt nebeneinander ist Feinschliff - hier egal
  return ['plus', ...f];
}

// ---------- eine Partie ----------
function rankKey(p) { return p.kronen * 10000 + p.muenzen; }
function leaderIdx(ps) {
  let best = -1, ids = [];
  ps.forEach((p, i) => { const k = rankKey(p); if (k > best) { best = k; ids = [i]; } else if (k === best) ids.push(i); });
  return ids;
}

function playGame(c) {
  const n = c.spieler;
  const board = buildBoard(c);
  const L = board.length;
  const ps = [];
  for (let i = 0; i < n; i++) ps.push({
    pos: 0, muenzen: c.startMuenzen, kronen: 0, skill: gauss() * c.skillSd,
    inv: [], schild: false, mgMuenzen: 0, gelaufen: 0, maxMuenzen: c.startMuenzen, pech: 0, verdient: 0,
  });
  const krone = [];
  const kf = c.kronenfelder || 1 + Math.floor((n + 2) / 3); // 3 Sp.: 2, 4-6: 3, 7-8: 4
  for (let j = 0; j < kf; j++) { let np; do { np = 8 + ri(L - 8); } while (krone.includes(np)); krone.push(np); }
  const st = { zeit: 0, felder: {}, kaeufe: 0, items: {}, muenzRunde: [], half: null, preFinale: null, preBonus: null };
  const cnt = (k) => (st.felder[k] = (st.felder[k] || 0) + 1);
  const useItem = (k) => (st.items[k] = (st.items[k] || 0) + 1);
  const halfRound = Math.floor(c.runden / 2);

  const gain = (p, x) => { p.muenzen += x; if (x > 0) p.verdient += x; if (p.muenzen > p.maxMuenzen) p.maxMuenzen = p.muenzen; };
  const lose = (p, x) => { if (p.schild) { p.schild = false; useItem('Schild (hält)'); return 0; } const l = Math.min(p.muenzen, x); p.muenzen -= l; return l; };
  const near = (a, b) => Math.min((a - b + L) % L, (b - a + L) % L);
  const moveCrown = (j) => {
    const old = krone[j]; let np, tries = 0;
    do { np = ri(L); tries++; } while (tries < 200 && (near(np, old) < c.kronenSprungMin || krone.some((k, x) => x !== j && near(k, np) < 4)));
    krone[j] = np;
  };
  const dist = (from) => Math.min(...krone.map((k) => (k - from + L) % L || L));

  for (let r = 1; r <= c.runden; r++) {
    const fin = r > c.runden - c.finaleRunden;
    const F = fin && c.finaleFelder ? c.finaleFaktor : 1;
    if (r === c.runden - c.finaleRunden + 1) for (let j = 0; j < c.finaleKronenfelder; j++) { krone.push(-1); moveCrown(krone.length - 1); }
    st.zeit += c.tWuerfeln;
    const start = (r - 1) % n;
    for (let s = 0; s < n; s++) {
      const i = (start + s) % n, p = ps[i];
      // --- Gegenstände vor dem Würfeln (einfache KI) ---
      let wuerfe = 1;
      const d = dist(p.pos);
      if (p.inv.includes('doppel') && d > c.wuerfel && d <= 2 * c.wuerfel && p.muenzen >= c.kronenpreis) {
        p.inv.splice(p.inv.indexOf('doppel'), 1); wuerfe = 2; useItem('Doppelwürfel');
      }
      if (p.inv.includes('dieb')) {
        const others = ps.filter((q) => q !== p).sort((a, b) => b.muenzen - a.muenzen);
        if (others[0].muenzen >= c.diebMenge) {
          p.inv.splice(p.inv.indexOf('dieb'), 1); useItem('Dieb');
          gain(p, lose(others[0], c.diebMenge));
        }
      }
      if (p.inv.includes('tausch') && d > c.wuerfel) {
        // tauscht mit dem Spieler, der dem Kronenfeld am nächsten steht
        const q = ps.filter((x) => x !== p).sort((a, b) => dist(a.pos) - dist(b.pos))[0];
        if (dist(q.pos) <= c.wuerfel && p.muenzen >= c.kronenpreis) {
          p.inv.splice(p.inv.indexOf('tausch'), 1); useItem('Platztausch');
          [p.pos, q.pos] = [q.pos, p.pos];
        }
      }
      // --- Zug ---
      let steps = 0; for (let w = 0; w < wuerfe; w++) steps += 1 + ri(c.wuerfel);
      p.gelaufen += steps;
      st.zeit += c.tZug;
      for (let k = 1; k <= steps; k++) {
        p.pos = (p.pos + 1) % L;
        if (p.pos === 0 && c.startBonus) gain(p, c.startBonus);
        const last = k === steps;
        const j = krone.indexOf(p.pos);
        if (j >= 0 && (c.vorbeiziehen || last)) {
          st.zeit += c.tKrone;
          let b = 0;
          while (b < c.kronenProBesuch && p.muenzen >= c.kronenpreis) { p.muenzen -= c.kronenpreis; p.kronen++; st.kaeufe++; b++; }
          if (b > 0) moveCrown(j);
        }
      }
      // --- Feld ---
      const t = board[p.pos]; cnt(t);
      if (t === 'plus') gain(p, c.plus * F);
      else if (t === 'bonus') gain(p, c.bonusFeld * F);
      else if (t === 'minus') { lose(p, c.minus * F); p.pech++; }
      else if (t === 'ereignis') {
        st.zeit += c.tEreignis;
        const e = rnd();
        if (e < 0.25) ps.forEach((q) => gain(q, 3 * F));
        else if (e < 0.45) gain(p, 6 * F);
        else if (e < 0.65) { lose(p, 5 * F); p.pech++; }
        else if (e < 0.80) { const q = ps[ri(n)]; [p.muenzen, q.muenzen] = [q.muenzen, p.muenzen]; }
        else if (e < 0.90) { if (p.inv.length < c.inventar) p.inv.push(['doppel', 'dieb', 'schild', 'tausch'][ri(4)]); }
        else moveCrown(ri(krone.length));
      } else if (t === 'duell') {
        st.zeit += c.tDuell;
        // Ziel: Führender (ohne sich selbst)
        const q = ps.filter((x) => x !== p).sort((a, b) => rankKey(b) - rankKey(a))[0];
        const pw = 1 / (1 + Math.exp(-(p.skill - q.skill) * 1.5));
        const stake = c.duellEinsatz * F;
        if (rnd() < pw) gain(p, lose(q, stake)); else gain(q, lose(p, stake));
      } else if (t === 'laden') {
        st.zeit += c.tLaden;
        const reserve = Math.min(c.kronenpreis, Math.max(0, c.kronenpreis - 4));
        if (c.preisRaub > 0 && p.muenzen >= c.preisRaub) {
          const q = ps.filter((x) => x !== p).sort((a, b) => rankKey(b) - rankKey(a))[0];
          if (q.kronen >= 1 && q.kronen > p.kronen) {
            p.muenzen -= c.preisRaub; useItem('Kronenraub');
            q.kronen--; p.kronen++;
            continue;
          }
        }
        const menu = shuffle([['schild', c.preisSchild], ['doppel', c.preisDoppel], ['dieb', c.preisDieb], ['tausch', c.preisTausch]]);
        for (const [it, pr] of menu) {
          if (p.inv.length >= c.inventar) break;
          if (p.muenzen - pr >= reserve && !(it === 'schild' && p.schild)) {
            p.muenzen -= pr; useItem('Kauf ' + it);
            if (it === 'schild') p.schild = true; else p.inv.push(it);
            break; // ein Kauf pro Ladenbesuch
          }
        }
      } else if (t === 'abst') {
        st.zeit += c.tAbstimmung;
        const votes = new Array(n).fill(0);
        const lead = leaderIdx(ps)[0];
        for (let v = 0; v < n; v++) {
          let tgt = rnd() < c.abstimmungZielFuehrer ? lead : ri(n);
          if (tgt === v) tgt = (v + 1 + ri(n - 1)) % n;
          votes[tgt]++;
        }
        const mx = Math.max(...votes);
        const cand = votes.map((x, k) => (x === mx ? k : -1)).filter((k) => k >= 0);
        const vic = ps[cand[ri(cand.length)]];
        lose(vic, c.abstimmungVerlust * F); vic.pech++;
      }
    }
    // --- Minispiel ---
    st.zeit += c.tZwischenstand;
    if (r % c.minispielJede === 0 || fin) {
    st.zeit += c.tMinispiel;
    let pay = c.minispiel.slice();
    if (c.minispielSkalieren && n > 4) {
      // Plätze bis ceil(n/2)+1 auszahlen: lineare Streckung
      const k = Math.ceil(n / 2) + 1;
      pay = []; for (let j = 0; j < k; j++) pay.push(Math.round(c.minispiel[0] * (1 - j / k)));
    }
    const order = ps.map((p, i) => ({ i, s: p.skill + gauss() })).sort((a, b) => b.s - a.s);
    const MF = fin && c.finaleMinispiel ? c.finaleFaktor : 1;
    order.forEach((o, rank) => {
      const m = ((pay[rank] !== undefined ? pay[rank] : 0) || c.minispielTeilnahme) * MF;
      gain(ps[o.i], m); ps[o.i].mgMuenzen += m;
    });
    }
    st.muenzRunde.push(ps.reduce((a, p) => a + p.muenzen, 0) / n);
    if (r === halfRound) st.half = leaderIdx(ps);
    if (r === c.runden - c.finaleRunden) st.preFinale = leaderIdx(ps);
  }
  st.preBonus = leaderIdx(ps);
  const kronenKauf = ps.reduce((a, p) => a + p.kronen, 0);
  // --- Bonuskronen ---
  const ART = { minispiel: (p) => p.mgMuenzen, muenzen: (p) => p.maxMuenzen, pech: (p) => p.pech, felder: (p) => p.gelaufen };
  const cats = c.bonusArten.slice(0, c.bonusKronen).map((a) => ART[a]);
  let bonusVergeben = 0;
  for (const f of cats) {
    const mx = Math.max(...ps.map(f));
    const w = ps.filter((p) => f(p) === mx);
    const win = c.bonusGleichstandAlle ? w : [w[ri(w.length)]];
    win.forEach((p) => { p.kronen++; bonusVergeben++; });
  }
  st.zeit += c.tFix;
  return { ps, st, kronenKauf, bonusVergeben };
}

// ---------- Auswertung ----------
function simulate(c) {
  R = mulberry32(c.seed + c.spieler * 1000 + c.runden);
  const A = {
    games: 0, kronen: 0, kronenKauf: 0, bonus: 0, kronenSieger: 0,
    echtGleich: 0, kronenGleich: 0, halfWin: 0, preFinWin: 0, bonusDreht: 0,
    nullKrone: 0, nullKroneAnteil: 0, zeit: 0, endMuenzen: 0, verdientRunde: 0,
    muenzRunde: [], items: {}, felder: {}, letzterHalbGewinnt: 0, abstandSieger: 0,
  };
  for (let g = 0; g < c.partien; g++) {
    const { ps, st, kronenKauf, bonusVergeben } = playGame(c);
    const n = ps.length;
    A.games++;
    const total = ps.reduce((a, p) => a + p.kronen, 0);
    A.kronen += total; A.kronenKauf += kronenKauf; A.bonus += bonusVergeben;
    const lead = leaderIdx(ps);
    const sorted = ps.map((p) => p.kronen).sort((a, b) => b - a);
    A.kronenSieger += sorted[0];
    A.abstandSieger += sorted[0] - sorted[1];
    if (lead.length > 1) A.echtGleich++;
    const topK = sorted[0];
    if (ps.filter((p) => p.kronen === topK).length > 1) A.kronenGleich++;
    const winShare = (ids) => ids.filter((i) => lead.includes(i)).length / ids.length / lead.length;
    if (st.half) A.halfWin += winShare(st.half);
    if (st.preFinale) A.preFinWin += winShare(st.preFinale);
    if (!st.preBonus.some((i) => lead.includes(i))) A.bonusDreht++;
    const z = ps.filter((p) => p.kronen === 0).length;
    if (z > 0) A.nullKrone++;
    A.nullKroneAnteil += z / n;
    A.zeit += st.zeit;
    A.endMuenzen += ps.reduce((a, p) => a + p.muenzen, 0) / n;
    A.verdientRunde += ps.reduce((a, p) => a + p.verdient, 0) / n / c.runden;
    st.muenzRunde.forEach((m, i) => (A.muenzRunde[i] = (A.muenzRunde[i] || 0) + m));
    for (const [k, v] of Object.entries(st.items)) A.items[k] = (A.items[k] || 0) + v;
    for (const [k, v] of Object.entries(st.felder)) A.felder[k] = (A.felder[k] || 0) + v;
  }
  const G = A.games, n = c.spieler;
  return {
    c,
    kronen: A.kronen / G, kronenKauf: A.kronenKauf / G, bonus: A.bonus / G,
    kronenSieger: A.kronenSieger / G, abstand: A.abstandSieger / G,
    echtGleich: A.echtGleich / G, kronenGleich: A.kronenGleich / G,
    halfWin: A.halfWin / G, preFinWin: A.preFinWin / G, basis: 1 / n,
    bonusDreht: A.bonusDreht / G,
    nullKrone: A.nullKrone / G, nullKroneAnteil: A.nullKroneAnteil / G,
    minuten: A.zeit / G / 60,
    minRunde: (A.zeit / G - c.tFix) / c.runden / 60,
    endMuenzen: A.endMuenzen / G, verdientRunde: A.verdientRunde / G,
    muenzRunde: A.muenzRunde.map((m) => m / G),
    items: Object.fromEntries(Object.entries(A.items).map(([k, v]) => [k, v / G])),
    felder: Object.fromEntries(Object.entries(A.felder).map(([k, v]) => [k, v / G])),
  };
}

// ---------- Ausgabe ----------
const pct = (x) => (x * 100).toFixed(0) + ' %';
const f1 = (x) => x.toFixed(1);
function table(head, rows) {
  const out = ['| ' + head.join(' | ') + ' |', '|' + head.map(() => '---').join('|') + '|'];
  rows.forEach((r) => out.push('| ' + r.join(' | ') + ' |'));
  return out.join('\n');
}
const STD_HEAD = ['Konfiguration', 'Kronen/Partie (Kauf+Bonus)', 'Sieger-Kronen', 'Gleichstand Kronen / echt', 'Halbzeit-Führer gewinnt', 'Finale-Führer gewinnt', 'Bonus dreht Sieg', '≥1 Spieler 0 Kronen', 'Ø Münzen Ende', 'Minuten'];
function stdRow(label, s) {
  return [label, `${f1(s.kronen)} (${f1(s.kronenKauf)}+${f1(s.bonus)})`, f1(s.kronenSieger),
    `${pct(s.kronenGleich)} / ${pct(s.echtGleich)}`, `${pct(s.halfWin)} (Zufall ${pct(s.basis)})`,
    pct(s.preFinWin), pct(s.bonusDreht), pct(s.nullKrone), f1(s.endMuenzen), f1(s.minuten)];
}

// Empfehlung aus BALANCE.md - Abweichungen von den BRIEF-Annahmen
const EMPFEHLUNG = {
  wuerfel: 10, kronenfelder: 0, kronenpreis: 15, preisRaub: 30,
  bonusKronen: 2, bonusArten: ['minispiel', 'pech', 'muenzen'],
};

function report(brief) {
  const P = brief.partien;
  const emp = { ...brief, ...EMPFEHLUNG };
  const o = [];
  o.push(`# Simulationslauf (${P} Partien je Zeile, Seed ${brief.seed})\n`);
  o.push('BRIEF = Annahmen aus dem BRIEF (W6, 1 Kronenfeld, Preis 10, 3 Bonuskronen).');
  o.push('EMPF = Empfehlung (W10, Kronenfelder 2 bei 3 Sp. / 3 bei 4-6 / 4 bei 7-8, Preis 15, Kronenraub 30, 2 Bonuskronen: Minispiel-Star + Pechvogel).\n');

  o.push('## A. BRIEF vs. EMPF nach Spielerzahl und Runden\n');
  const rowsA = [];
  for (const n of [3, 4, 5, 6, 7, 8]) for (const r of [6, 8, 10, 12]) {
    rowsA.push(stdRow(`BRIEF ${n} Sp., ${r} R.`, simulate({ ...brief, spieler: n, runden: r })));
    rowsA.push(stdRow(`EMPF ${n} Sp., ${r} R.`, simulate({ ...emp, spieler: n, runden: r })));
  }
  o.push(table(STD_HEAD, rowsA));

  o.push('\n## B. Dauer (Minuten, EMPF; Zeitmodell siehe BALANCE.md)\n');
  const zeitRows = (cfg, label) => {
    const rows = [];
    for (const n of [3, 4, 5, 6, 7, 8]) {
      const s = simulate({ ...cfg, spieler: n, runden: 10, partien: Math.min(P, 1000) });
      const row = [label + ' ' + n, f1(s.minRunde)];
      for (const r of [6, 7, 8, 9, 10, 11, 12]) row.push(f1(cfg.tFix / 60 + s.minRunde * r));
      rows.push(row);
    }
    return rows;
  };
  const headB = ['Spieler', 'min/Runde', '6 R.', '7 R.', '8 R.', '9 R.', '10 R.', '11 R.', '12 R.'];
  o.push(table(headB, [
    ...zeitRows(emp, 'Standard'),
    ...zeitRows({ ...emp, tZug: 18, tMinispiel: 150, tDuell: 30, tAbstimmung: 35 }, 'Straff'),
  ]));
  o.push('\nStraff = Figurzug 18 s, Minispiel 2,5 min, Duell 30 s, Abstimmung 35 s.');

  o.push('\n## C. Kronenpreis (EMPF, 6 Sp. 9 R. und 8 Sp. 7 R.)\n');
  const rowsC = [];
  for (const k of [8, 10, 12, 15, 20, 25]) rowsC.push(stdRow(`6 Sp., Preis ${k}`, simulate({ ...emp, spieler: 6, runden: 9, kronenpreis: k })));
  for (const k of [10, 15, 20, 25]) rowsC.push(stdRow(`8 Sp., Preis ${k}`, simulate({ ...emp, spieler: 8, runden: 7, kronenpreis: k })));
  o.push(table(STD_HEAD, rowsC));

  o.push('\n## D. Einzelne Stellschrauben (EMPF, 6 Spieler, 9 Runden)\n');
  const varD = [
    ['EMPF', {}],
    ['W6 statt W10', { wuerfel: 6 }],
    ['1 Kronenfeld', { kronenfelder: 1 }],
    ['2 Kronenfelder', { kronenfelder: 2 }],
    ['4 Kronenfelder', { kronenfelder: 4 }],
    ['5 Läden statt 3 (2 Münzfelder weniger)', { feldLaden: 5, feldPlus: 11 }],
    ['bis 2 Kronen je Besuch', { kronenProBesuch: 2 }],
    ['nur Draufkommen (kein Vorbeiziehen)', { vorbeiziehen: 0 }],
    ['ohne Kronenraub', { preisRaub: 0 }],
    ['Kronenraub 20', { preisRaub: 20 }],
    ['ohne Finale-Verdopplung', { finaleFaktor: 1 }],
    ['Finale ×2 nur Felder', { finaleMinispiel: 0 }],
    ['ohne Bonuskronen', { bonusKronen: 0 }],
    ['1 Bonuskrone (Minispiel)', { bonusKronen: 1 }],
    ['3 Bonuskronen (+Münz-Star)', { bonusKronen: 3 }],
    ['Bonus: Minispiel + Münz-Star', { bonusArten: ['minispiel', 'muenzen'] }],
    ['Bonus bei Gleichstand nur einer', { bonusGleichstandAlle: 0 }],
    ['reines Glück (skillSd 0)', { skillSd: 0 }],
    ['viel Können (skillSd 1)', { skillSd: 1 }],
    ['Minispiel flach 8,5,3,1', { minispiel: [8, 5, 3, 1], minispielSkalieren: 0 }],
    ['Minispiel nur jede 2. Runde', { minispielJede: 2 }],
  ];
  o.push(table(STD_HEAD, varD.map(([l, v]) => stdRow(l, simulate({ ...emp, spieler: 6, runden: 9, ...v })))));

  o.push('\n## E. Münz-Inflation (Ø Münzen im Besitz je Spieler nach Runde x)\n');
  const rowsE = [];
  for (const [l, v] of [['BRIEF 6 Sp. 12 R.', { ...brief }], ['EMPF 6 Sp. 12 R.', { ...emp }], ['EMPF 6 Sp. 12 R., Finale ×1', { ...emp, finaleFaktor: 1 }], ['EMPF 8 Sp. 12 R.', { ...emp, spieler: 8 }]]) {
    const s = simulate({ ...v, runden: 12, partien: Math.min(P, 2000) });
    rowsE.push([l, f1(s.verdientRunde), ...s.muenzRunde.map(f1)]);
  }
  o.push(table(['Konfiguration', 'verdient/Runde', ...Array.from({ length: 12 }, (_, i) => 'R' + (i + 1))], rowsE));

  o.push('\n## F. Gegenstände und Felder je Partie (EMPF, 6 Spieler, 9 Runden)\n');
  const s = simulate({ ...emp, runden: 9 });
  o.push(table(['Gegenstand / Ereignis', 'je Partie'], Object.entries(s.items).sort().map(([k, v]) => [k, f1(v)])));
  o.push('');
  o.push(table(['Feldtyp', 'Landungen je Partie'], Object.entries(s.felder).sort().map(([k, v]) => [k, f1(v)])));
  o.push(`\nAnteil Spieler mit 0 Kronen: ${pct(s.nullKroneAnteil)}, Ø Abstand Platz 1 zu Platz 2: ${f1(s.abstand)} Kronen.`);
  return o.join('\n');
}

// Abgleich 2026-12-19: Brett (brett/brett-daten.js), regeln/REGELN.md 2-4 und
// 6.1, items/items.json. Was die Simulation nicht kennt (Pakte, Geschenke,
// Hofrat-Erlasse, Raubfelder im Finale, Schleichweg, Kronenauktion), fehlt.
const REGELN = {
  feldPlus: 12, feldMinus: 5, feldEreignis: 6, feldDuell: 4, feldLaden: 2, feldAbstimmung: 3, feldBonus: 0,
  plus: 3, minus: 3, startBonus: 5, startMuenzen: 10, wuerfel: 6, kronenpreis: 10, kronenfelder: 1,
  finaleKronenfelder: 1, finaleFaktor: 2, finaleFelder: 0, finaleMinispiel: 1,
  minispiel: [8, 5, 3, 2, 1], minispielSkalieren: 0, minispielTeilnahme: 0,
  bonusKronen: 3, bonusArten: ['minispiel', 'pech', 'felder'],
  preisDoppel: 5, preisDieb: 6, diebMenge: 5, preisSchild: 5, preisTausch: 7, preisRaub: 0,
  // Zeitmodell aus REGELN 3 (dort selbst als ungeprüft markiert)
  tWuerfeln: 35, tZug: 18, tDuell: 30, tAbstimmung: 35, tLaden: 0, tEreignis: 0, tKrone: 10,
  tMinispiel: 100, tZwischenstand: 30, tFix: 960,
};

// ---------- main ----------
const raw = parseArgs(process.argv.slice(2));
if (raw.hilfe || raw.help) {
  console.log('Parameter (Standardwert = BRIEF-Annahme):');
  for (const [k, v] of Object.entries(DEFAULTS)) console.log(`  --${k} ${Array.isArray(v) ? v.join(',') : v}`);
  console.log('  --empfehlung 1   Empfehlung als Grundlage: ' + JSON.stringify(EMPFEHLUNG));
  console.log('  --regeln 1       Stand REGELN.md/Brett/items.json als Grundlage');
  process.exit(0);
}
const basis = raw.regeln === '1' ? { ...DEFAULTS, ...REGELN } : raw.empfehlung === '1' ? { ...DEFAULTS, ...EMPFEHLUNG } : DEFAULTS;
const cfg = withOpts(basis, raw);
if (raw.spieler || raw.runden || raw.einzeln) {
  const s = simulate(cfg);
  console.log(table(STD_HEAD, [stdRow(`${cfg.spieler} Sp., ${cfg.runden} R.`, s)]));
  console.log(`\nMinuten je Runde: ${f1(s.minRunde)} | verdient/Runde/Spieler: ${f1(s.verdientRunde)} | Anteil Spieler mit 0 Kronen: ${pct(s.nullKroneAnteil)} | Ø Abstand Platz1-Platz2: ${f1(s.abstand)} Kronen`);
  console.log('Münzen je Runde: ' + s.muenzRunde.map(f1).join(' '));
  console.log('Gegenstände: ' + JSON.stringify(Object.fromEntries(Object.entries(s.items).map(([k, v]) => [k, +v.toFixed(2)]))));
} else {
  console.log(report(cfg));
}
