// @ts-check
/* ═══ IDENTITAETER: DIE FIGUREN ═════════════════════════════════════════════
   Jeder Account ist eine gehaekelte Figur mit Knopfaugen und Haaren aus Garn. Dieses Skript kennt
   das Schema, wuerfelt je Account eine Figur (immer dieselbe, sie haengt am
   Schluessel), merkt sich angepasste Figuren auf dem Host und zeichnet sie als SVG.

   Warum so:
   - Das Schema ist mit der 3D-Buehne abgesprochen (mainscreen/idt.js liest dieselben
     Felder aus data-spiel). Hier kommt kein Feld dazu, ohne dass es dort auch lebt.
   - Angepasste Figuren liegen nur im localStorage des Hosts. Aussehen echter Leute
     gehoert weder ins Repo noch in die Datenbank.
   - Das Aussehen folgt den Haekelfiguren der 3D-Buehne, dieselben Masse und Merkmale; die
     Zeichnung steht im Editor, in Listen und als Rueckfall ohne 3D. Verworfen (David):
     Comic, Papier, Klemmbausteine, glaenzendes Vinyl, geschnitzte Holzkoepfe.
   - Keine Filter: zehn Figuren mit feTurbulence ruckeln am Beamer.
   ════════════════════════════════════════════════════════════════════════ */

/** @typedef {{haut:string,kopf:string,haar:string,haarfarbe:string,bart:string,brille:string,nase:string,augen:string,kleidung:string,farbe:string,extra:string,brauen:string,mund:string,muster:string,
 *            ausschnitt:string,rahmen:string,lippen:string,zerzaust?:boolean,bartfarbe?:string,brillenfarbe?:string,augenfarbe?:string,brauenfarbe?:string,farbe2?:string}} IdtFigur */

/** Auswahlfelder. Der erste Wert ist der Rueckfall fuer alles Unbekannte. @type {Record<string,string[]>} */
const IDT_WERTE = {
  kopf: ['rund', 'lang', 'kantig', 'schmal', 'oval'],
  haar: ['glatze', 'stoppel', 'kurz', 'scheitel', 'wuschel', 'locken', 'lang', 'zopf', 'dutt', 'mittelscheitel', 'seite', 'langlocken'],
  bart: ['kein', 'stoppeln', 'schnauz', 'ziege', 'voll', 'henri', 'kranz'],
  brille: ['keine', 'rund', 'eckig', 'sonne', 'pilot'],
  nase: ['klein', 'knolle', 'lang', 'breit'],
  augen: ['gross', 'muede', 'schmal'],
  kleidung: ['shirt', 'hoodie', 'hemd', 'pulli', 'jacke', 'polo'],
  extra: ['nichts', 'kappe', 'muetze', 'kette'],
  brauen: ['normal', 'dick', 'duenn', 'buschig'],
  mund: ['ernst', 'laecheln', 'schief'],
  lippen: ['normal', 'voll', 'schmal'],
  muster: ['glatt', 'tarn', 'streifen', 'karo', 'kritzel'],
  ausschnitt: ['rund', 'v'],
  rahmen: ['dick', 'duenn'],
};
/** Ja oder nein; nein steht nicht in der Figur. */
const IDT_SCHALTER = ['zerzaust'];
/** Farbfelder mit Vorschlaegen fuer den Editor. @type {Record<string,string[]>} */
const IDT_FARBEN = {
  haut: ['#F0CDA8', '#E6B58C', '#D69E72', '#BD8053', '#99613A', '#744528', '#54301C'],
  haarfarbe: ['#241A15', '#46301F', '#6E4A2B', '#9A6B38', '#C79A54', '#9C4A24', '#8E8A84', '#D8D3C8'],
  farbe: ['#8C3B32', '#B8693A', '#D9BE4E', '#6B7A45', '#3F6B58', '#3E6A7C', '#3D4F73', '#6A4B6E', '#5B5550', '#C9A184', '#A3B9D4', '#141419'],
};
/** Farben, die fehlen duerfen: dann gilt die Haarfarbe, dunkles Gestell, ein Ton zur Kleidung. Die Augenfarbe
 *  bleibt erhalten, zu sehen ist sie nicht: alle haben schwarze Knopfaugen. @type {Record<string,{l:string[],ohne:string}>} */
const IDT_FARBEN_FREI = {
  bartfarbe: { l: IDT_FARBEN.haarfarbe, ohne: 'wie Haare' },
  brillenfarbe: { l: ['#17181B', '#6B4A2E', '#C08A63', '#B08A3A', '#8E979B', '#8C3B32'], ohne: 'dunkel' },
  brauenfarbe: { l: IDT_FARBEN.haarfarbe, ohne: 'wie Haare' },
  farbe2: { l: ['#2C3553', '#F3EBD6', '#8C3B32', '#D9BE4E', '#3F6B58', '#141419'], ohne: 'passend' },
  augenfarbe: { l: ['#4A2F1E', '#7A5630', '#6E7667', '#4F6E55', '#6F828C', '#4C6A86'], ohne: 'dunkel' },
};
/** Felder, die nur manchmal etwas bewirken: sonst fehlen sie im Editor. @type {Record<string,(f:any) => boolean>} */
const IDT_NUR = { bartfarbe: f => f.bart !== 'kein', brillenfarbe: f => f.brille !== 'keine', rahmen: f => f.brille === 'eckig', zerzaust: f => f.haar === 'scheitel', farbe2: f => f.muster !== 'glatt', ausschnitt: f => ['shirt', 'hemd', 'jacke'].includes(f.kleidung) };
/** Beschriftung im Editor. @type {Record<string,string>} */
const IDT_FELDER = { haut: 'Haut', kopf: 'Kopf', haar: 'Haare', haarfarbe: 'Haarfarbe', zerzaust: 'Frisur', bart: 'Bart', bartfarbe: 'Bartfarbe', brille: 'Brille', rahmen: 'Rahmen', brillenfarbe: 'Brillenfarbe', nase: 'Nase', augen: 'Augen', brauen: 'Brauen', brauenfarbe: 'Brauenfarbe', mund: 'Mund', lippen: 'Lippen', kleidung: 'Kleidung', ausschnitt: 'Ausschnitt', farbe: 'Kleiderfarbe', muster: 'Muster', farbe2: 'Musterfarbe', extra: 'Extra' };
/** @type {Record<string,string>} */
const IDT_WORTE = { langlocken: 'lange Locken', pilot: 'Pilotenbrille', gross: 'groß', muede: 'müde', muetze: 'Mütze', ziege: 'Ziegenbart', voll: 'Vollbart', schnauz: 'Schnauzer', sonne: 'Sonnenbrille', stoppel: 'raspelkurz', wuschel: 'Wuschel', dutt: 'Dutt', zopf: 'Zopf', locken: 'Locken', scheitel: 'Scheitel', glatze: 'Glatze', kappe: 'Kappe', kette: 'Kette', shirt: 'T-Shirt', hoodie: 'Hoodie', hemd: 'Hemd', pulli: 'Pulli', jacke: 'Jacke', polo: 'Poloshirt', knolle: 'Knolle', mittelscheitel: 'Mittelscheitel', henri: 'Henriquatre', seite: 'zur Seite', kranz: 'Kieferbart', duenn: 'dünn', laecheln: 'lächelt', tarn: 'Tarnmuster', streifen: 'Streifen', karo: 'Karo', kritzel: 'Pinselstriche', v: 'V-Ausschnitt', 'lippen voll': 'voll', 'rahmen dick': 'gehäkelt', 'rahmen duenn': 'dünner Draht' };

/** @param {any} v @param {string} sonst */
function idtFarbe(v, sonst){ return typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v) ? v : sonst; }
/** Aus irgendetwas eine gueltige Figur machen. @param {any} f @returns {IdtFigur} */
function idtFigurSauber(f){
  const o = f && typeof f === 'object' ? f : {};
  /** @type {any} */ const r = {};
  Object.keys(IDT_FARBEN).forEach(k => { r[k] = idtFarbe(o[k], IDT_FARBEN[k][0]); });
  Object.keys(IDT_WERTE).forEach(k => { r[k] = IDT_WERTE[k].includes(o[k]) ? o[k] : IDT_WERTE[k][0]; });
  Object.keys(IDT_FARBEN_FREI).forEach(k => { const c = idtFarbe(o[k], ''); if (c) r[k] = c; });
  IDT_SCHALTER.forEach(k => { if (o[k] === true) r[k] = true; });
  return r;
}

/* ── Zufall, der sich merkt ────────────────────────────────────────────── */

/** @param {string} text @returns {() => number} Folge von Zufallszahlen, je Text immer dieselbe */
function idtZufall(text){
  let h = 2166136261;
  for (let i = 0; i < text.length; i++){ h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
  return () => { h = (h + 0x6D2B79F5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
/** Farben, die zusammen etwas hermachen: Kleidung, Musterfarbe. */
const IDT_KLEIDER = [['#8C3B32', '#F3EBD6'], ['#B8693A', '#3D4F73'], ['#D9BE4E', '#3F6B58'], ['#6B7A45', '#D9C79A'], ['#3F6B58', '#D9BE4E'], ['#3E6A7C', '#F3EBD6'], ['#3D4F73', '#C9A184'], ['#6A4B6E', '#D8B4A0'], ['#C9A184', '#8C3B32'], ['#A3B9D4', '#2C3553'], ['#7A8F5A', '#2F3B2A'], ['#A8553F', '#E8CFA0'], ['#C98A9B', '#6A2F42'], ['#5B5550', '#C29A45']];
/** Plausible Figur zum Schluessel: kein Vollbart unterm Dutt, wenig Sonnenbrillen, hoechstens zwei
 *  auffaellige Dinge auf einmal, und die Kleidung hebt sich von den Haaren ab.
 *  @param {string} key @returns {IdtFigur} */
function idtZufallsFigur(key){
  const z = idtZufall('idt:' + key);
  /** @template T @param {T[]} l @returns {T} */
  const eins = l => l[Math.floor(z() * l.length)];
  /** @param {[string,number][]} l */
  const gewicht = l => { let n = z() * l.reduce((s, x) => s + x[1], 0); for (const x of l){ n -= x[1]; if (n <= 0) return x[0]; } return l[0][0]; };
  const haut = eins(IDT_FARBEN.haut), dunkel = IDT_FARBEN.haut.indexOf(haut) > 3;
  // 'langlocken' und 'pilot' werden nie gewuerfelt: neue Gewichte gaeben jedem bekannten Account ueber Nacht eine andere Figur
  const haar = gewicht([['glatze', 4], ['stoppel', 10], ['kurz', 17], ['scheitel', 14], ['wuschel', 13], ['locken', 14], ['lang', 13], ['zopf', 8], ['dutt', 8], ['mittelscheitel', 9], ['seite', 12]]);
  const lang = ['lang', 'zopf', 'dutt'].includes(haar), haarfarbe = dunkel ? gewicht([['#241A15', 50], ['#46301F', 34], ['#6E4A2B', 8], ['#8E8A84', 8]]) : gewicht([['#241A15', 14], ['#46301F', 20], ['#6E4A2B', 19], ['#9A6B38', 13], ['#C79A54', 12], ['#9C4A24', 8], ['#BE5F22', 6], ['#8E8A84', 5], ['#D8D3C8', 3]]);
  const bart = lang ? 'kein' : gewicht([['kein', 50], ['stoppeln', 16], ['schnauz', 12], ['ziege', 8], ['voll', 14], ['henri', 9], ['kranz', 8]]);
  const brille = gewicht([['keine', 60], ['rund', 17], ['eckig', 18], ['sonne', 5]]), voll = +(bart !== 'kein') + +(brille !== 'keine');
  // Farbabstand zu den Haaren: sonst verschwimmt alles zu einem Klecks
  const weit = (/** @type {string} */ a, /** @type {string} */ b) => idtRgb(a).reduce((n, v, i) => n + Math.abs(v - idtRgb(b)[i]), 0);
  let kleid = eins(IDT_KLEIDER); for (let i = 0; i < 6 && (weit(kleid[0], haarfarbe) < 110 || weit(kleid[0], haut) < 90); i++) kleid = eins(IDT_KLEIDER);
  const extra = gewicht([['nichts', voll > 1 ? 88 : 62], ['kappe', haar === 'glatze' ? 26 : 11], ['muetze', 12], ['kette', 9]]), muster = gewicht([['glatt', 60], ['streifen', 17], ['karo', 13], ['kritzel', 7], ['tarn', 3]]);
  /** @type {IdtFigur} */ const f = {
    haut, kopf: eins(IDT_WERTE.kopf), haar, haarfarbe, bart, brille,
    nase: eins(IDT_WERTE.nase), augen: gewicht([['gross', 50], ['muede', 25], ['schmal', 25]]),
    kleidung: gewicht([['shirt', 28], ['hoodie', 24], ['hemd', 16], ['pulli', 18], ['jacke', 14], ['polo', 10]]), farbe: kleid[0], extra,
    brauen: gewicht([['normal', 52], ['dick', 22], ['duenn', 16], ['buschig', bart === 'kein' ? 4 : 14]]), mund: gewicht([['ernst', 34], ['laecheln', 44], ['schief', 22]]), muster,
    lippen: gewicht([['normal', 66], ['voll', 16], ['schmal', 18]]), ausschnitt: gewicht([['rund', 82], ['v', 18]]), rahmen: gewicht([['dick', 55], ['duenn', 45]]),
  };
  if (muster !== 'glatt' && muster !== 'tarn') f.farbe2 = kleid[1];
  if (brille === 'eckig' && z() < .35) f.brillenfarbe = eins(['#6B4A2E', '#8C3B32', '#3D4F73']);
  if (haar === 'scheitel' && z() < .4) f.zerzaust = true;
  return f;
}

/* ── Speicher ──────────────────────────────────────────────────────────── */

/** @type {Record<string,IdtFigur>} */
let idtFiguren = {};
function idtFigurenLaden(){
  const d = storeGetJson('idtFiguren');
  idtFiguren = {};
  if (d && typeof d === 'object') Object.keys(d).forEach(k => { idtFiguren[k] = idtFigurSauber(d[k]); });
}
idtFigurenLaden();
/* Eingelesene Figuren haengen am Namen, nicht am Schluessel: die Datei kennt nur Namen, und mancher
   Account taucht erst am Abend auf. Eine Person kann mehrere Account-Namen haben (namen), verglichen
   wird immer der ganze Name. Rang: im Editor angepasst, dann eingelesen, dann gewuerfelt. */
/** @typedef {{name:string,namen:string[],figur:IdtFigur}} IdtEintrag namen = weitere Namen derselben Person */
/** @type {IdtEintrag[]} */
let idtEingelesen = [];
/** Gross/klein und Leerzeichen sind egal. @param {any} n */
function idtNameGlatt(n){ return String(n == null ? '' : n).normalize('NFC').toLowerCase().replace(/\s+/g, ''); }
/** @param {IdtEintrag} x */
function idtNamenVon(x){ return [x.name].concat(x.namen); }
/** @param {string[]} l der erste ist der Hauptname @param {IdtFigur} figur @returns {IdtEintrag} */
function idtEintrag(l, figur){ return { name: l[0], namen: l.slice(1), figur }; }
/** @param {any} d {figuren:[{name,namen,figur}]} oder nur die Liste @returns {IdtEintrag[]} */
function idtFigurenAus(d){
  const l = Array.isArray(d) ? d : d && d.figuren;
  return (Array.isArray(l) ? l : []).slice(0, 200).flatMap(x => {
    if (!x || typeof x !== 'object' || !x.figur || typeof x.figur !== 'object') return [];
    /** @type {string[]} */ const namen = [];
    [x.name].concat(Array.isArray(x.namen) ? x.namen.slice(0, 20) : []).forEach(n => {
      const s = typeof n === 'string' ? n.trim().slice(0, 40) : '';
      if (idtNameGlatt(s) && !namen.some(y => idtNameGlatt(y) === idtNameGlatt(s))) namen.push(s);
    });
    return namen.length ? [idtEintrag(namen, idtFigurSauber(x.figur))] : [];
  });
}
/** Neues zu Altem: ein Name gehoert immer nur zu einer Person, der juengste Eintrag bekommt ihn.
 *  @param {IdtEintrag[]} alt @param {IdtEintrag[]} neu */
function idtFigurenDazu(alt, neu){
  return neu.reduce((/** @type {IdtEintrag[]} */ l, x) => {
    const weg = idtNamenVon(x).map(idtNameGlatt);
    return l.flatMap(y => { const rest = idtNamenVon(y).filter(n => !weg.includes(idtNameGlatt(n))); return rest.length ? [idtEintrag(rest, y.figur)] : []; }).concat(x);
  }, alt);
}
idtEingelesen = idtFigurenDazu([], idtFigurenAus(storeGetJson('idtFigurenNamen')));
/** @param {any} name @returns {IdtEintrag|undefined} */
function idtEintragZu(name){ const n = idtNameGlatt(name); return n ? idtEingelesen.find(x => idtNamenVon(x).some(y => idtNameGlatt(y) === n)) : undefined; }
/** @param {IdtEintrag[]} l */
function idtFigurenMerken(l){
  idtEingelesen = idtFigurenDazu(idtEingelesen, l);
  // Frisch eingelesen schlaegt aelter Angepasstes. Der Schluessel eines Accounts ist sein Name (playerKeyOf).
  const neu = l.flatMap(idtNamenVon).map(idtNameGlatt);
  Object.keys(idtFiguren).forEach(k => { const p = (allPlayers || []).find(a => a.key === k); if (neu.includes(idtNameGlatt(p ? p.name : k))) delete idtFiguren[k]; });
  storeSaveData('idtFiguren', idtFiguren, 'Die Figuren (Identitäter)');
  return storeSaveData('idtFigurenNamen', idtEingelesen, 'Die Figuren (Identitäter)');
}
/** Angepasst, sonst eingelesen, sonst gewuerfelt. @param {string|null} key @param {string} [name] @returns {IdtFigur} */
function idtFigurVon(key, name){
  const n = idtEintragZu(name) || idtEintragZu(key);
  return (key && idtFiguren[key]) || (n && n.figur) || idtZufallsFigur(key || 'niemand');
}
/** @param {string} key @param {IdtFigur|null} f null = wieder die eingelesene oder gewuerfelte */
function idtFigurSetzen(key, f){
  if (f) idtFiguren[key] = idtFigurSauber(f); else delete idtFiguren[key];
  return storeSaveData('idtFiguren', idtFiguren, 'Die Figuren (Identitäter)');
}

/* ── Zeichnen ──────────────────────────────────────────────────────────────
   Dieselben Masse wie die Haekelfiguren der 3D-Buehne (tools/idt3d/haekel.mjs), nur von vorn: Rahmen
   170 x 272, Boden bei 268, eine Einheit dort sind 84 hier (idtX, idtY). Der Kopf hat eigene, groessere
   Einheiten (idtKx, idtKy). Garn ist immer dasselbe Mittel: dunkler Rand, Farbe, darueber die Drehung
   als kurze Striche. Licht kommt von links oben. */

/** @param {string} h @returns {number[]} */
function idtRgb(h){ return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); }
/** @param {string} a @param {string} b @param {number} t 0 = a, 1 = b */
function idtMisch(a, b, t){ const x = idtRgb(a), y = idtRgb(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); }
/** @param {string} c @param {number} t */
function idtTief(c, t){ return idtMisch(c, '#1F140D', t); }
/** @param {string} c @param {number} t */
function idtHell(c, t){ return idtMisch(c, '#FFF3DF', t); }

/** Breite und Hoehe der Koepfe. @type {Record<string,number[]>} */
const IDT_KOPF = { rund: [1.08, .98], lang: [.93, 1.17], kantig: [1, 1.06], schmal: [.93, 1.06], oval: [.97, 1.12] };
const IDT_KE = 104.2, IDT_KM = 76.5;   // Kopfeinheit und Kopfmitte in Bildpunkten
/** @param {number} v */
function idtN(v){ return String(Math.round(v * 10) / 10); }
/** @param {number} x */ function idtX(x){ return 100 + x * 84; }
/** @param {number} y */ function idtY(y){ return 268 - y * 84; }
/** Weiche Linie durch Punkte. @param {number[][]} p @param {boolean} [koerper] sonst Kopfeinheiten */
function idtBogen(p, koerper){
  const q = p.map(([x, y]) => koerper ? [idtX(x), idtY(y)] : [100 + x * IDT_KE, IDT_KM - y * IDT_KE]);
  let d = `M${idtN(q[0][0])} ${idtN(q[0][1])}`;
  for (let i = 0; i < q.length - 1; i++){
    const a = q[Math.max(0, i - 1)], b = q[i], c = q[i + 1], e = q[Math.min(q.length - 1, i + 2)];
    d += `C${idtN(b[0] + (c[0] - a[0]) / 6)} ${idtN(b[1] + (c[1] - a[1]) / 6)} ${idtN(c[0] - (e[0] - b[0]) / 6)} ${idtN(c[1] - (e[1] - b[1]) / 6)} ${idtN(c[0])} ${idtN(c[1])}`;
  }
  return d;
}
/** Garn: ein Weg als gedrehter Faden. @param {string} d @param {string} c Farbe @param {number} b Dicke */
function idtGarn(d, c, b){
  return !d ? '' : `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="${idtTief(c, .5)}" stroke-width="${idtN(b + 1.1)}"/><path d="${d}" stroke="${c}" stroke-width="${idtN(b)}"/><path d="${d}" stroke="${idtTief(c, .42)}" stroke-width="${idtN(b * .92)}" stroke-linecap="butt" stroke-dasharray=".8 ${idtN(Math.max(1.6, b * .55))}" opacity=".5"/></g>`;
}
/** Viele Straehnen in drei Toenen, damit das Haar Tiefe hat. @param {string[]} l @param {string} c @param {number} b */
function idtStraehnen(l, c, b){
  const hell = idtRgb(c).reduce((a, b) => a + b, 0) < 170 ? .22 : .12;
  return [idtTief(c, .26), idtHell(c, hell * .4), idtHell(c, hell)].map((f, k) => idtGarn(l.filter((_, i) => i % 3 === k).join(''), f, b)).join('');
}

/** Haare. hinten liegt hinter Kopf und Schultern. @param {IdtFigur} f @returns {{hinten:string,vorn:string}} */
function idtHaar(f){
  const [kb, kh] = IDT_KOPF[f.kopf], c = idtTief(f.haarfarbe, .06), z = idtZufall('haar' + f.haar + f.haarfarbe), top = .62 * kh, um = (/** @type {number} */ a, /** @type {number} */ b) => a + (b - a) * z();
  /** Kappe bis zur Haarlinie. @param {number} y vorn @param {number} s an den Seiten @param {number} r */
  const kappe = (y, s, r) => `<path d="${idtBogen([[-.60 * kb * r, s], [-.60 * kb * r, .12], [-.52 * kb * r, .34 * kh], [-.30 * kb * r, .545 * kh * r], [0, .62 * kh * r], [.30 * kb * r, .545 * kh * r], [.52 * kb * r, .34 * kh], [.60 * kb * r, .12], [.60 * kb * r, s], [.53 * kb, y - .13], [.40 * kb, y - .02], [.2 * kb, y + .015], [0, y + .02], [-.2 * kb, y + .015], [-.40 * kb, y - .02], [-.53 * kb, y - .13], [-.60 * kb * r, s]])}Z" fill="${idtTief(c, .35)}"/>`;
  /** Dunkler Grund hinter dem Kopf, damit zwischen Haar und Kopf nichts durchscheint. @param {number} b @param {number} u unten */
  const grund = (b, u) => `<path d="${idtBogen([[-b, u], [-b * 1.02, .1], [-b * .86, .42 * kh], [-.30 * kb, top + .06], [0, top + .04], [.30 * kb, top + .06], [b * .86, .42 * kh], [b * 1.02, .1], [b, u]])}Z" fill="${idtTief(c, .45)}"/>`;
  /** @type {string[]} */ const l = [];
  switch (f.haar){
    case 'glatze': return { hinten: '', vorn: '' };
    case 'stoppel': return { hinten: '', vorn: kappe(.325, .02, 1.045) + `<path d="${Array.from({ length: 150 }, () => { const a = um(-1.35, 1.35), r = Math.sqrt(z()), x = Math.sin(a) * r * .58 * kb, y = .34 + z() * (Math.sqrt(Math.max(0, 1 - (x / (.62 * kb)) ** 2)) * .64 * kh - .34); return `M${idtN(100 + x * IDT_KE)} ${idtN(IDT_KM - y * IDT_KE)}l${idtN(x * 3)} -3.4`; }).join('')}" stroke="${idtHell(c, .16)}" stroke-width="1.3" stroke-linecap="round" opacity=".75"/>` };
    case 'kurz':
      for (let i = 0; i < 26; i++){ const u = i / 25 * 2 - 1, v = Math.max(0, 1 - Math.abs(u) * 1.35), x = Math.sin(u * 1.45) * .60 * kb; l.push(idtBogen([[u * .10 + .04, top + .02], [x * .55, top * (1 - .16 * u * u) + .06], [x * .96, .40 * kh - .30 * u * u + .07 + v * .06], [x * 1.02 + v * .05, (v ? .375 : .06) - (v ? 0 : (Math.abs(u) - .74) * .5) + v * .07 + um(-.02, .02)]])); }
      return { hinten: '', vorn: kappe(.36, .02, 1.05) + idtStraehnen(l, c, 5.6) };
    case 'scheitel':
      for (let i = 0; i < 13; i++){ const u = i / 12; l.push(idtBogen([[-.24, top + .01], [-.34 - u * .10, top + .02 - u * .05], [-.52 * kb - u * .03, .30 + .1 * (1 - u)], [-.63 * kb, .16 - u * .16 + um(-.03, .03)]])); }
      for (let i = 0; i < 30; i++){ const u = i / 29, x = -.16 + .76 * u, h = .03 + .08 * u, y = .45 - .18 * Math.max(0, Math.min(1, (x - .15) / .42)) - (f.zerzaust ? .10 : 0) + um(-.02, .03); l.push(idtBogen([[-.24, top + .01], [-.24 + (x + .24) * .3, top + h], [-.24 + (x + .24) * .72, top + h * .5 - u * .04], [x * kb + .02, (top + y) / 2 + .05], [x * kb + .06, y - .02]])); }
      for (let i = 0; i < 8; i++) l.push(idtBogen([[.10, top + .08], [.45 * kb, top - .05], [.61 * kb + i * .004, .28], [.635 * kb, .12 - i * .03]]));
      if (f.zerzaust) for (let i = 0; i < 7; i++) l.push(idtBogen([[.52 * kb, .34 - i * .02], [.66 * kb, .22 - i * .02], [.78 * kb + um(0, .06), .20 + um(-.05, .08)]]));
      return { hinten: '', vorn: kappe(.42, .02, 1.05) + idtStraehnen(l, c, 5.2) };
    case 'wuschel':
      for (let i = 0; i < 78; i++){ const a = um(-1.75, 1.75), r = um(.40, .62), x = Math.sin(a) * r * kb, y = Math.max(.33 - Math.abs(a) * .12, Math.cos(a) * r * kh), w = um(-1, 1); l.push(idtBogen([[x * .9, y * .95], [x * 1.02 + w * .03, y + .07], [x * 1.12 + w * .10, y + um(.02, .13)], [x * 1.14 + w * .17, y + um(-.05, .09)]])); }
      return { hinten: '', vorn: kappe(.34, -.10, 1.09) + idtStraehnen(l, c, 4.4) };
    case 'locken': {
      let k = ''; for (let i = 0; i < 46; i++){ const a = i * 2.39996, r = Math.sqrt((i + .5) / 46), x = Math.sin(a) * r * .66 * kb, y = .30 + (Math.cos(a) * r * .5 + .5) * (Math.sqrt(Math.max(0, 1 - (x / (.70 * kb)) ** 2)) * .72 * kh - .30) - (Math.abs(x) > .48 * kb ? um(.05, .34) : 0), q = um(.052, .072) * IDT_KE, cx = 100 + x * IDT_KE, cy = IDT_KM - y * IDT_KE; k += `M${idtN(cx + q)} ${idtN(cy)}a${idtN(q)} ${idtN(q)} 0 1 1 ${idtN(-q * .5)} ${idtN(-q * .85)}a${idtN(q * .55)} ${idtN(q * .55)} 0 1 1 ${idtN(-q * .3)} ${idtN(q * .95)}`; }
      return { hinten: '', vorn: kappe(.33, -.12, 1.10) + idtGarn(k, c, 4.6) };
    }
    case 'zopf': case 'dutt': {
      const dutt = f.haar === 'dutt', hut = f.extra === 'kappe' || f.extra === 'muetze', kx = dutt ? 0 : .10; for (let i = 0; i < 27; i++){ const u = i / 26 * 2 - 1, x = Math.sin(u * 1.45) * .585 * kb, y = .385 - .07 * u * u - Math.max(0, Math.abs(u) - .62) * .95; l.push(idtBogen([[x, y], [x * .90 + kx * .1, y + (top - y) * .55], [x * .45 + kx * .5, top + .015 - u * u * .03], [kx, top + (dutt ? .05 : .01)]])); }
      const haar = kappe(.38, -.06, 1.03) + idtStraehnen(l, c, 4.6);
      if (dutt){ const bx = hut ? .62 * kb : 0, by = hut ? -.22 : top + .17, w = Array.from({ length: 9 }, (_, i) => { const a = i * .7; return idtBogen([[bx - .19 * Math.cos(a), by - .15 * Math.sin(a)], [bx + .05 * Math.sin(a), by + .09 * Math.cos(a)], [bx + .19 * Math.cos(a), by + .15 * Math.sin(a)]]); }), b = `<ellipse cx="${idtN(100 + bx * IDT_KE)}" cy="${idtN(IDT_KM - by * IDT_KE)}" rx="${hut ? 15 : 21}" ry="${hut ? 14 : 18.5}" fill="${idtTief(c, .3)}"/>` + (hut ? '' : idtStraehnen(w, c, 4.6)); return { hinten: b, vorn: haar }; }
      const s = Array.from({ length: 13 }, (_, i) => { const w = i * .5; return idtBogen([[.46 * kb, .16], [.70 + .02 * Math.sin(w), .20 + .05 * Math.cos(w)], [.83 + .05 * Math.sin(w + 1), .03], [.84 + .06 * Math.sin(w * 1.7), -.22], [.80 + .07 * Math.sin(w * 2.3), -.48 - um(0, .10)]]); });
      return { hinten: idtStraehnen(s, c, 4.6), vorn: haar };
    }
    case 'lang': {
      /** @type {string[]} */ const h = []; for (let i = 0; i < 26; i++){ const u = i / 25 * 2 - 1, x = u * .74 * kb, w = um(-.05, .05); h.push(idtBogen([[u * .2, top], [x * .9, .2], [x * 1.05 + w, -.25], [x * 1.12 - w, -.62], [x * 1.05 + w, -.96 + um(-.08, .08)]])); }
      [-1, 1].forEach(s => { for (let i = 0; i < 17; i++){ const u = i / 16, w = Math.sin(i * 1.9) * .05, x = .60 + u * .26; l.push(idtBogen([[-.09, top + .01], [-.09 + s * .24, top + .10 - u * .02], [s * (.44 + u * .08) * kb, top - .04 + u * .03], [s * (x + .01) * kb, .20], [s * (x + w) * kb, -.16], [s * (x + .03 - w) * kb, -.46], [s * (x - .03 + w) * kb, -.72 + um(-.05, .05)], [s * (x - .02 - w) * kb, -.96 + um(-.12, .14)]])); } });
      [[.10, .37], [.22, .33], [.34, .28], [.45, .19], [.02, .42], [-.22, .37], [-.34, .29], [-.45, .19]].forEach(([x, y]) => l.push(idtBogen([[-.09, top + .02], [-.09 + (x + .09) * .5, top + .04], [x, (top + y) / 2 + .04], [x + (x > 0 ? .06 : -.06), y]])));
      return { hinten: grund(.76 * kb, -.5) + idtStraehnen(h, idtTief(c, .25), 6), vorn: idtStraehnen(l, c, 4.7) };
    }
    case 'langlocken': {
      // Mittelscheitel, davon gedrehte Straehnen bis zum Kinn. Jede Locke ist ein Faden, der um seinen Verlauf pendelt
      /** @param {number[][]} p @param {number} w @param {number} r */
      const dreh = (p, w, r) => { const q = [], n = 16, ph = z() * 6; for (let i = 0; i <= n; i++) { const u = i / n * (p.length - 1), k = Math.min(p.length - 2, Math.floor(u)), v = u - k, a = i / n * w * 6.283 + ph, s = r * Math.min(1, i / 5); q.push([p[k][0] + (p[k + 1][0] - p[k][0]) * v + Math.cos(a) * s, p[k][1] + (p[k + 1][1] - p[k][1]) * v + Math.sin(a) * s * .6]); } return idtBogen(q); };
      /** @type {string[]} */ const h = []; for (let i = 0; i < 26; i++) { const u = i / 25 * 2 - 1, x = u * .80 * kb; h.push(dreh([[u * .3, top + .02], [x, .22], [x * 1.06, -.12], [x * 1.0, -.46 + um(-.08, .08)]], 3.2, .05)); }
      [-1, 1].forEach(s => { for (let i = 0; i < 19; i++) { const u = i / 18, a = .60 + u * .24; l.push(dreh([[s * .02, top + .02], [s * (.24 + u * .06), top + .12 - u * .03], [s * (a - .10) * kb, .38], [s * (a + .02) * kb, .06], [s * (a + um(-.05, .06)) * kb, -.24 - u * .1 + um(-.12, .10)]], 3.4, .045)); } });
      [[-.22, .30], [.27, .27], [-.36, .20], [.40, .18]].forEach(([x, y]) => l.push(dreh([[x > 0 ? .02 : -.02, top + .03], [x * .7, top - .06], [x, y + .08], [x * 1.15, y - .06]], 1.8, .03)));
      return { hinten: grund(.78 * kb, -.34) + idtStraehnen(h, idtTief(c, .28), 5), vorn: idtStraehnen(l, c, 4.6) };
    }
    case 'seite': {
      // Seiten kurz und dunkler, Ohren frei. Das Deckhaar sind Buescheln aus drei Faeden um einen duennen, laengeren: der macht die
      // Spitze. Drei Lagen uebereinander; lange durchgehende Faeden (erster Versuch) sahen aus wie eine Baskenmuetze
      const seiten = Array.from({ length: 34 }, (_, i) => { const s = i % 2 ? 1 : -1, v = (i >> 1) / 16, y = .43 * kh + (.165 - .43 * kh) * v, x = Math.sqrt(Math.max(0, 1 - (y / (.63 * kh)) ** 2)) * .625 * kb - (i >> 1) % 3 * .033; return idtBogen([[s * x, y], [s * (x + .012), y - .05], [s * (x + .008), y - .09]]); });
      /** Links steigt das Haar, oben laeuft es quer, rechts faellt es. @param {number} x @param {number} y Wurzel @param {number} lang @param {number} dreh @returns {number[][]} */
      const lauf = (x, y, lang, dreh) => { const p = [[x, y]]; for (let i = 0; i < 5; i++){ const w = 1 - 1.65 * (x + .5) + dreh; x += Math.cos(w) * lang / 5; y += Math.sin(w) * lang / 5; p.push([x, y]); } return p; };
      const lagen = [0, 1, 2].map(k => {
        const p = Array.from({ length: 10 }, (_, i) => { const x = -.51 + i * (.09 - k * .005) + um(-.02, .02), rund = Math.sqrt(1 - (x / .62) ** 2) * .60 * kh, vorn = .43 - Math.max(0, x) * .25; return lauf(x, [rund, (rund + vorn) / 2, vorn][k], um(.36, .46) - (x < -.35 ? .10 : 0), um(-.13, .16) - k * .06); });
        const spitzen = p.map(q => idtBogen(q.slice(2).map(([x, y]) => [x * kb, y])));
        return idtGarn(spitzen.join(''), idtTief(c, .12 - k * .06), 2.3) + idtStraehnen(p.flatMap(q => [-1, 0, 1].map(j => idtBogen(q.slice(0, j ? 4 : 5).map(([x, y], i) => [x * kb + j * .012, y + j * .034 * (1 - i / 4)])))), idtTief(c, .16 - k * .08), 4);
      });
      return { hinten: '', vorn: kappe(.44, .15, 1.03) + idtStraehnen(seiten, idtTief(c, .22), 3) + lagen.join('') };
    }
    default: {
      /** @type {string[]} */ const h = []; for (let i = 0; i < 20; i++){ const u = i / 19 * 2 - 1, x = u * .66 * kb; h.push(idtBogen([[u * .2, top], [x, .15], [x * 1.05, -.15], [x * 1.0, -.38 + um(-.05, .05)]])); }
      [-1, 1].forEach(s => { for (let i = 0; i < 17; i++){ const u = i / 16, w = Math.sin(i * 1.7) * .02; l.push(idtBogen([[s * .01, top + .02], [s * .16, top + .12 - u * .02], [s * (.38 + u * .06) * kb, top + .03], [s * (.565 + u * .06) * kb, .34], [s * (.655 + u * .07 + w) * kb, .10 - u * .06], [s * (.68 + u * .09 - w) * kb, (i % 4 ? -.10 : .05) - u * .14 + um(-.04, .04)]])); } });
      [[.13, .40], [.25, .35], [.36, .36], [-.24, .36], [-.35, .37]].forEach(([x, y]) => l.push(idtBogen([[x > 0 ? .02 : -.02, top + .03], [x * .5, top + .07], [x, top - .10], [x * 1.16, y]])));
      return { hinten: grund(.70 * kb, -.2) + idtStraehnen(h, idtTief(c, .3), 6), vorn: idtStraehnen(l, c, 5.4) };
    }
  }
}

/** Kopfbedeckung, sitzt ueber den Haaren. @param {IdtFigur} f @param {string} id */
function idtHut(f, id){
  if (f.extra !== 'kappe' && f.extra !== 'muetze') return '';
  const [kb, kh] = IDT_KOPF[f.kopf], c = idtTief(f.farbe, f.extra === 'kappe' ? .32 : .2), y = .27;
  const dom = `<path d="${idtBogen([[-.635 * kb, y - .05], [-.60 * kb, .42 * kh], [-.37 * kb, (f.extra === 'kappe' ? .62 : .69) * kh], [0, (f.extra === 'kappe' ? .705 : .82) * kh], [.37 * kb, (f.extra === 'kappe' ? .62 : .69) * kh], [.60 * kb, .42 * kh], [.635 * kb, y - .05]])}L${idtN(100 - .635 * kb * IDT_KE)} ${idtN(IDT_KM - (y - .05) * IDT_KE)}Z"`;
  const kuppel = `${dom} fill="${c}"/>${dom} fill="url(#${id}m)"/>${dom} fill="url(#${id}l)"/>`;
  if (f.extra === 'kappe') return kuppel + idtGarn([-.36, 0, .36].map(x => idtBogen([[x * kb, y + .02], [x * .8 * kb, .50 * kh], [0, .70 * kh]])).join(''), idtTief(c, .2), 1.6)
    + `<path d="${idtBogen([[-.50 * kb, y - .05], [-.30 * kb, y + .055], [0, y + .085], [.30 * kb, y + .055], [.50 * kb, y - .05], [.42 * kb, y - .075], [0, y - .045], [-.42 * kb, y - .075], [-.50 * kb, y - .05]])}Z" fill="${idtTief(c, .3)}"/>` + idtGarn(idtBogen([[-.50 * kb, y - .055], [-.25 * kb, y - .05], [0, y - .04], [.25 * kb, y - .05], [.50 * kb, y - .055]]), idtTief(c, .12), 3.4)
    + `<circle cx="100" cy="${idtN(IDT_KM - .705 * kh * IDT_KE)}" r="4" fill="${idtTief(c, .25)}"/>`;
  const by = IDT_KM - (.80 * kh + .10) * IDT_KE, b = idtHell(f.farbe, .12);
  let r = ''; for (let i = 0; i < 40; i++){ const a = i * 2.39996, q = 14 * Math.sqrt((i + 1) / 40); r += `M${idtN(100 + Math.cos(a) * q * .55)} ${idtN(by + Math.sin(a) * q * .55)}L${idtN(100 + Math.cos(a) * (q + 2))} ${idtN(by + Math.sin(a) * (q + 2))}`; }
  const band = `<path d="${idtBogen([[-.68 * kb, y - .06], [-.69 * kb, y + .10], [-.35 * kb, y + .165], [0, y + .18], [.35 * kb, y + .165], [.69 * kb, y + .10], [.68 * kb, y - .06], [.35 * kb, y + .0], [0, y + .015], [-.35 * kb, y + .0], [-.68 * kb, y - .06]])}Z" fill="${idtTief(f.farbe, .04)}"/>`;
  return kuppel + band + `<path d="${Array.from({ length: 23 }, (_, i) => { const x = (i - 11) / 11 * .63 * kb, u = Math.abs(i - 11) / 11; return `M${idtN(100 + x * IDT_KE)} ${idtN(IDT_KM - (y + .165 - u * u * .07) * IDT_KE)}l0 ${idtN((.145 - u * u * .01) * IDT_KE)}`; }).join('')}" stroke="${idtTief(f.farbe, .38)}" stroke-width="1.7" opacity=".6"/><circle cx="100" cy="${idtN(by)}" r="14" fill="${idtTief(b, .3)}"/><path d="${r}" stroke="${b}" stroke-width="3" stroke-linecap="round"/>`;
}

/** Bart aus kurzen Faeden. @param {IdtFigur} f */
function idtBart(f){
  const c = f.bartfarbe || f.haarfarbe, z = idtZufall('bart' + c); let r = '';
  /** @param {number} n @param {(u:number) => number[]} ort x, y und wer will ein Mass fuer die Laenge @param {number} lang @param {number} b */
  const fransen = (n, ort, lang, b) => idtGarn(Array.from({ length: n }, (_, i) => { const [x, y, q = 1] = ort(Math.min(1, Math.max(0, (i + (z() - .5) * .5) / (n - 1)))), h = lang * q * (.75 + z() * .5); return idtBogen([[x, y], [x * 1.03, y - h * .5], [x * 1.01, y - h]]); }).join(''), c, b);
  if (f.bart === 'voll') for (let k = 0; k < 4; k++) r += fransen(27 - k * 2, u => { const a = -1.25 + u * 2.5; return [Math.sin(a) * (.52 - k * .045), -.10 - k * .06 - .24 * Math.cos(a)]; }, .11, 3.6);
  if (f.bart === 'henri' || f.bart === 'ziege') for (let k = 0; k < 3; k++) r += fransen(8 - k, u => [(u - .5) * (.23 - k * .035), -.315 - k * .045 - .02 * Math.cos((u - .5) * Math.PI)], .085, 3);
  // Nur die Kieferlinie: sie folgt dem Kopfumriss, am Kinn drei Reihen, am Ohr eine
  if (f.bart === 'kranz'){ const [kb, kh] = IDT_KOPF[f.kopf]; [[1.45, .56, 35], [1, .52, 25], [.58, .475, 15]].forEach(([w, q, n]) => { r += fransen(n, u => { const a = (u * 2 - 1) * w; return [Math.sin(a) * q * kb, -Math.cos(a) * q * kh, 1 - .22 * a * a]; }, .056, 2.4); }); }
  if (['schnauz', 'henri', 'voll'].includes(f.bart)) r += idtGarn([-1, 1].map(s => Array.from({ length: f.bart === 'henri' ? 2 : 3 }, (_, i) => idtBogen([[s * .02, -.158 - i * .018], [s * .08, -.156 - i * .02], [s * .15, -.19 - i * .018], [s * (.185 + i * .01), -.235 - i * .012]])).join('')).join(''), c, f.bart === 'henri' ? 2.4 : 3.8);
  return r;
}

/** Der ganze Kopf samt Haaren, Bart, Brille und Hut. Dieselbe Zeichnung dient als Maske.
 *  @param {IdtFigur} f @param {string} id @returns {{hinten:string,vorn:string}} */
function idtKopfSvg(f, id){
  const [kb, kh] = IDT_KOPF[f.kopf], c = f.haut, t = idtTief(c, .3), E = IDT_KE, M = IDT_KM, x = (/** @type {number} */ v) => idtN(100 + v * E), y = (/** @type {number} */ v) => idtN(M - v * E), rx = .62 * kb * E, ry = .62 * kh * E;
  const haar = idtHaar(f), hut = idtHut(f, id), br = f.brauenfarbe || idtTief(f.haarfarbe === '#D8D3C8' ? '#8E8A84' : f.haarfarbe, .35);
  /** @param {string} form @param {string} farbe */
  const wolle = (form, farbe) => `<${form} fill="${farbe}"/><${form} fill="url(#${id}m)"/><${form} fill="url(#${id}l)"/>`;
  const kugel = `ellipse cx="100" cy="${M}" rx="${idtN(rx)}" ry="${idtN(ry)}"`;
  const ohren = [-1, 1].map(s => wolle(`ellipse cx="${x(s * .635 * kb)}" cy="${y(-.03)}" rx="7" ry="12.5"`, idtTief(c, .06))).join('');
  /* Bartschatten: jede Masche eine Spur dunkler oder heller */
  let schatten = '';
  if (f.bart === 'stoppeln'){ const z = idtZufall('stoppeln'), bf = f.bartfarbe || f.haarfarbe; for (let r = 0; r < 9; r++) for (let k = -9; k <= 9; k++){ const px = k * .058 + (r % 2) * .029, py = -.20 - r * .052, rand = -.17 - Math.max(0, .24 - Math.abs(px)) * .35; if (py > rand || Math.hypot(px / (.60 * kb), py / (.60 * kh)) > .97 || (Math.abs(px) < .13 && Math.abs(py + .25) < .035)) continue; schatten += `<path d="M${x(px - .03)} ${y(py)}l3 2.6l3 -2.6l0 3.4l-3 2.6l-3 -2.6z" fill="${bf}" opacity="${idtN(.3 + z() * .4)}"/>`; } }
  const lid = { gross: .34, muede: .5, schmal: .56 }[f.augen] || .34;
  const auge = (/** @type {number} */ s) => { const ax = 100 + s * .205 * E, ay = M - .05 * E, r = 8.6; return `<circle cx="${idtN(ax)}" cy="${idtN(ay)}" r="${r}" fill="#0C0908"/><circle cx="${idtN(ax - 2.7)}" cy="${idtN(ay + (lid > .4 ? 2 : .4))}" r="2" fill="#FFF6E4"/><path d="M${idtN(ax - r - .8)} ${idtN(ay - r + 2 * r * lid)}A${r + .8} ${r + .8} 0 0 1 ${idtN(ax + r + .8)} ${idtN(ay - r + 2 * r * lid)}Q${idtN(ax)} ${idtN(ay - r + 2 * r * lid - 2)} ${idtN(ax - r - .8)} ${idtN(ay - r + 2 * r * lid)}Z" fill="${idtHell(c, .14)}" stroke="${idtTief(c, .4)}" stroke-width=".7"/><path d="M${idtN(ax - r)} ${idtN(ay - r + 2 * r * lid)}Q${idtN(ax)} ${idtN(ay - r + 2 * r * lid - 2)} ${idtN(ax + r)} ${idtN(ay - r + 2 * r * lid)}" fill="none" stroke="#0C0908" stroke-width=".8" opacity=".5"/>`; };
  const braue = (/** @type {number} */ s) => f.brauen === 'buschig' ? [0, 1, 2].map(j => idtBogen([[s * (.065 + j * .012), .212 + j * .021], [s * .19, .245 + j * .024], [s * (.325 - j * .02), .212 + j * .022]])).join('') : idtBogen([[s * .11, .235], [s * .2, .265], [s * .3, .235]]);
  const [nr, nh] = /** @type {Record<string,number[]>} */ ({ klein: [.06, 1], knolle: [.085, 1], lang: [.066, 1.45], breit: [.085, .95] })[f.nase];
  const lippe = f.lippen === 'voll' ? '#8C4A3C' : f.lippen === 'schmal' ? '#7A4034' : '#8A2F28';
  /** @type {Record<string,number[][]>} */ const MUND = { ernst: [[-.115, -.252], [-.04, -.243], [.04, -.243], [.115, -.252]], laecheln: [[-.13, -.2], [-.07, -.245], [0, -.26], [.07, -.245], [.13, -.2]], schief: [[-.1, -.25], [0, -.25], [.12, -.2]] };
  /** Unter einer Muetze ist oben kein Haar zu sehen. @param {string} h */
  const unterHut = h => hut && h ? `<g clip-path="url(#${id}h)">${h}</g>` : h;
  let brille = '';
  if (f.brille === 'pilot'){
    const glas = [-1, 1].map(s => idtBogen([[-.160, .118], [-.02, .140], [.125, .128], [.172, .068], [.158, -.040], [.085, -.128], [-.020, -.148], [-.105, -.098], [-.158, .010], [-.160, .118]].map(([a, b]) => [s * (.222 + a), .030 + b]))).join(''), steg = idtBogen([[-.075, .146], [0, .160], [.075, .146]]) + idtBogen([[-.075, .054], [0, .068], [.075, .054]]) + [-1, 1].map(s => idtBogen([[s * .385, .10], [s * .52, .095], [s * .63 * kb, .07]])).join(''), g = f.brillenfarbe;
    brille = `<linearGradient id="${id}p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${g ? idtTief(g, .4) : '#33434A'}"/><stop offset="1" stop-color="${g ? idtHell(g, .15) : '#8E6E32'}"/></linearGradient><path d="${glas}${steg}" fill="none" stroke="url(#${id}p)" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>`;
  } else if (f.brille !== 'keine'){
    const rund = f.brille === 'rund', sonne = f.brille === 'sonne', fein = f.rahmen === 'duenn', g = f.brillenfarbe || (rund ? '#B08A4A' : '#17181B'), B = (rund ? .165 : sonne ? .182 : fein ? .192 : .165) * E, H = (rund ? .155 : sonne ? .13 : fein ? .128 : .118) * E, gx = (rund ? .2 : fein || sonne ? .213 : .2) * E, my = M - .045 * E, dick = rund ? 2.4 : sonne ? 3.4 : fein ? 3 : 4.6;
    const rahmen = [-1, 1].map(s => { const px = 100 + s * gx; return rund ? `M${idtN(px - B)} ${idtN(my)}a${idtN(B)} ${idtN(H)} 0 1 1 ${idtN(2 * B)} 0a${idtN(B)} ${idtN(H)} 0 1 1 ${idtN(-2 * B)} 0Z` : (() => { const q = sonne ? 9 : fein ? 8 : 5.5; return `M${idtN(px - B + q)} ${idtN(my - H)}h${idtN(2 * B - 2 * q)}q${q} 0 ${q} ${q}v${idtN(2 * H - 2 * q)}q0 ${q} ${-q} ${q}h${idtN(-2 * B + 2 * q)}q${-q} 0 ${-q} ${-q}v${idtN(-2 * H + 2 * q)}q0 ${-q} ${q} ${-q}Z`; })(); }).join('');
    const steg = `M${idtN(100 - gx + B)} ${idtN(my - 2)}Q100 ${idtN(my - 6)} ${idtN(100 + gx - B)} ${idtN(my - 2)}M${idtN(100 - gx - B)} ${idtN(my - 3)}L${idtN(100 - rx - 1)} ${idtN(my - 1)}M${idtN(100 + gx + B)} ${idtN(my - 3)}L${idtN(100 + rx + 1)} ${idtN(my - 1)}`;
    brille = (sonne ? `<path d="${rahmen}" fill="#0B0A0C"/>` + [-1, 1].map(s => `<path d="M${idtN(100 + s * gx - B * .6)} ${idtN(my - H * .55)}q${idtN(B * .4)} -2 ${idtN(B * .7)} 0" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".35"/>`).join('') : '')
      + (rund || fein || sonne ? `<path d="${rahmen}${steg}" fill="none" stroke="${g}" stroke-width="${dick}" stroke-linejoin="round" stroke-linecap="round"/><path d="${rahmen}" fill="none" stroke="${idtHell(g, .5)}" stroke-width=".7" opacity=".5"/>` : idtGarn(rahmen + steg, g, dick));
  }
  const vorn = `${ohren}${wolle(kugel, c)}${schatten}
    <ellipse cx="${x(-.345)}" cy="${y(-.13)}" rx="13" ry="10" fill="url(#${id}w)"/><ellipse cx="${x(.345)}" cy="${y(-.13)}" rx="13" ry="10" fill="url(#${id}w)"/>
    ${auge(-1)}${auge(1)}${idtGarn(braue(-1) + braue(1), br, /** @type {Record<string,number>} */ ({ dick: 6, duenn: 2.9, buschig: 3.4 })[f.brauen] || 5)}
    ${idtGarn(idtBogen(MUND[f.mund] || MUND.ernst), lippe, f.lippen === 'voll' ? 4.9 : f.lippen === 'schmal' ? 2.8 : 4.3)}${idtBart(f)}
    <ellipse cx="100" cy="${idtN(M + .06 * E + 3)}" rx="${idtN(nr * 1.1 * E)}" ry="${idtN(nr * nh * E)}" fill="${t}" opacity=".45"/>${wolle(`ellipse cx="100" cy="${y(-.06)}" rx="${idtN(nr * 1.1 * E)}" ry="${idtN(nr * nh * E)}"`, idtTief(c, .08))}
    ${unterHut(haar.vorn)}${brille}${hut}`;
  return { hinten: unterHut(haar.hinten), vorn };
}

/** Ein Stueck Arm als Form, von und bis ab der Schulter gemessen. @param {number} s -1 links @param {number} von @param {number} bis @param {number} b */
function idtArm(s, von, bis, b){ const w = .24, p = (/** @type {number} */ l) => [idtX(s * (.37 + Math.sin(w) * l)), idtY(1.5 - Math.cos(w) * l)], [ax, ay] = p(von), [bx, by] = p(bis), nx = Math.cos(w) * b * 84, ny = s * Math.sin(w) * b * 84; return `path d="M${idtN(ax - nx)} ${idtN(ay + ny * -1)}L${idtN(ax + nx)} ${idtN(ay + ny)}L${idtN(bx + nx)} ${idtN(by + ny)}A${idtN(b * 84)} ${idtN(b * 84)} 0 0 1 ${idtN(bx - nx)} ${idtN(by - ny)}ZM${idtN(ax - nx)} ${idtN(ay - ny)}A${idtN(b * 84)} ${idtN(b * 84)} 0 0 1 ${idtN(ax + nx)} ${idtN(ay + ny)}Z"`; }
/** Rumpf, Arme, Beine und Kleidung. @param {IdtFigur} f @param {string} id */
function idtKoerperSvg(f, id){
  const c = f.farbe, haut = idtTief(f.haut, .04), kurz = ['shirt', 'polo'].includes(f.kleidung), X = idtX, Y = idtY;
  /** @param {string} form @param {string} farbe */
  const wolle = (form, farbe) => `<${form} fill="${farbe}"/><${form} fill="url(#${id}m)"/><${form} fill="url(#${id}l)"/>`;
  const rumpf = idtBogen([[-.2, 1.69], [-.30, 1.62], [-.40, 1.48], [-.455, 1.25], [-.47, 1], [-.445, .80], [-.3, .73], [0, .72], [.3, .73], [.445, .80], [.47, 1], [.455, 1.25], [.40, 1.48], [.30, 1.62], [.2, 1.69]], true) + 'Z';
  const ring = (/** @type {number} */ y, /** @type {number} */ w, /** @type {number} */ b, /** @type {string} */ g) => idtGarn(idtBogen([[-w, y + .02], [-w * .5, y - .015], [0, y - .025], [w * .5, y - .015], [w, y + .02]], true), g, b);
  /* Muster: eine Farbe je Masche waere zu fein, hier reichen die Formen */
  const f2 = f.farbe2 || (f.muster === 'kritzel' ? '#2C3553' : idtHell(c, .38)); let muster = '';
  if (f.muster === 'streifen') muster = [.90, 1.12, 1.34, 1.56].map(v => `<rect x="30" y="${idtN(Y(v + .055))}" width="140" height="9" fill="${f2}"/>`).join('');
  if (f.muster === 'karo') for (let i = -6; i <= 6; i++) muster += `<rect x="${idtN(100 + i * 16 - 4)}" y="100" width="8" height="120" fill="${f2}" opacity=".55"/><rect x="30" y="${idtN(160 + i * 16 - 4)}" width="140" height="8" fill="${idtTief(c, .5)}" opacity=".5"/>`;
  if (f.muster === 'tarn'){ const z = idtZufall('tarn' + c); for (let i = 0; i < 34; i++){ const px = 45 + z() * 110, py = 122 + z() * 88, r = 4 + z() * 6; muster += `<path d="M${idtN(px - r)} ${idtN(py)}q${idtN(r * .4)} ${idtN(-r)} ${idtN(r)} ${idtN(-r * .5)}t${idtN(r)} ${idtN(r * .6)}q${idtN(-r * .3)} ${idtN(r)} ${idtN(-r)} ${idtN(r * .5)}t${idtN(-r)} ${idtN(-r * .6)}z" fill="${[idtTief(c, .5), idtHell(c, .3), '#5E6146'][i % 3]}"/>`; } }
  if (f.muster === 'kritzel') muster = idtGarn(['M78 142q8 -6 12 2t-2 12q-6 8 -2 18', 'M106 140q12 -4 14 8t-6 12l4 14', 'M88 168q8 -2 10 8', 'M118 178q8 2 6 10', 'M58 142l6 10', 'M140 146l-4 12'].join(''), f2, 3.6);
  const aermel = [-1, 1].map(s => idtArm(s, .06, kurz ? .34 : .66, kurz ? .155 : .148)), saum = (/** @type {number} */ s) => { const l = kurz ? .36 : .69, h = kurz ? 12.6 : 11.6, px = X(s * (.37 + Math.sin(.24) * l)), py = Y(1.5 - Math.cos(.24) * l); return `M${idtN(px - h)} ${idtN(py + s * 3)}L${idtN(px + h)} ${idtN(py - s * 3)}`; };
  const kette = `<path d="${idtBogen([[-.19, 1.50], [-.12, 1.38], [0, 1.33], [.12, 1.38], [.19, 1.50]], true)}" fill="none" stroke="#6d7076" stroke-width="3.6" stroke-dasharray="3 1.4"/><path d="${idtBogen([[-.19, 1.50], [-.12, 1.38], [0, 1.33], [.12, 1.38], [.19, 1.50]], true)}" fill="none" stroke="#DDE0E6" stroke-width="1.8" stroke-dasharray="3 1.4"/>`;
  let extra = '';
  if (f.kleidung === 'hoodie') extra += `<path d="${idtBogen([[-.30, .88], [-.20, 1.13], [.20, 1.13], [.30, .88]], true)}Z" fill="${idtTief(c, .2)}" opacity=".7"/>` + idtGarn(idtBogen([[-.36, 1.60], [-.2, 1.50], [0, 1.47], [.2, 1.50], [.36, 1.60]], true), idtTief(c, .08), 13) + idtGarn(idtBogen([[-.13, 1.50], [-.15, 1.3], [-.145, 1.12]], true) + idtBogen([[.13, 1.50], [.15, 1.28], [.145, 1.07]], true), idtHell(c, .35), 2.6);
  if (f.kleidung === 'pulli') extra += ring(1.55, .34, 9, idtTief(c, .1)) + idtGarn([-.13, .13].map(v => idtBogen([[v - .04, 1.42], [v + .04, 1.3], [v - .04, 1.18], [v + .04, 1.06], [v - .04, .95]], true) + idtBogen([[v + .04, 1.42], [v - .04, 1.3], [v + .04, 1.18], [v - .04, 1.06], [v + .04, .95]], true)).join(''), idtHell(c, .06), 3);
  if (f.kleidung === 'jacke') extra += `<path d="M${idtN(X(-.17))} ${Y(1.62)}L${idtN(X(.17))} ${Y(1.62)}L${idtN(X(.10))} ${idtN(Y(.76))}L${idtN(X(-.10))} ${idtN(Y(.76))}Z" fill="#E4DCC8"/><path d="M${idtN(X(-.17))} ${Y(1.62)}L${idtN(X(.17))} ${Y(1.62)}L${idtN(X(.10))} ${idtN(Y(.76))}L${idtN(X(-.10))} ${idtN(Y(.76))}Z" fill="url(#${id}m)"/>` + idtGarn(idtBogen([[-.17, 1.6], [-.10, .78]], true) + idtBogen([[.17, 1.6], [.10, .78]], true), idtTief(c, .3), 5) + `<path d="${idtBogen([[-.16, 1.60], [-.34, 1.55], [-.27, 1.40], [-.14, 1.46]], true)}Z${idtBogen([[.16, 1.60], [.34, 1.55], [.27, 1.40], [.14, 1.46]], true)}Z" fill="${idtTief(c, .22)}"/>`;
  if (f.kleidung === 'hemd') extra += idtGarn(idtBogen([[.045, 1.5], [.045, .82]], true), idtTief(c, .25), 1.4) + [1.36, 1.17, .98].map(v => `<circle cx="100" cy="${idtN(Y(v))}" r="2.8" fill="#EFE8D8"/>`).join('') + `<path d="${idtBogen([[0, 1.50], [-.13, 1.62], [-.27, 1.52], [-.14, 1.42]], true)}Z${idtBogen([[0, 1.50], [.13, 1.62], [.27, 1.52], [.14, 1.42]], true)}Z" fill="${idtTief(c, .14)}"/>`;
  // Polo: das kleine V gehoert fest dazu, das Feld ausschnitt gilt hier nicht. Die Kette liegt auf der Haut, also unter den Kragenfluegeln
  if (f.kleidung === 'polo'){
    const kragen = idtRgb(c).reduce((a, b) => a + b, 0) < 120 ? idtHell(c, .13) : idtTief(c, .2);   // dunkler als Schwarz geht nicht
    const v = `path d="M${idtN(X(-.25))} ${idtN(Y(1.64))}L100 ${idtN(Y(1.245))}L${idtN(X(.25))} ${idtN(Y(1.64))}Z"`, leiste = `M${idtN(X(-.055))} ${idtN(Y(1.36))}V${idtN(Y(1))}H${idtN(X(.055))}V${idtN(Y(1.36))}`;
    extra += wolle(`path d="${leiste}Z"`, idtMisch(c, kragen, .5)) + idtGarn(leiste, kragen, 1.4) + [1.18, 1.07].map(y => `<circle cx="100" cy="${idtN(Y(y))}" r="2.3" fill="#EFE8D8" stroke="${idtTief(c, .5)}" stroke-width=".6"/>`).join('')
      + `<${v} fill="${f.haut}"/><${v} fill="url(#${id}m)"/>` + (f.extra === 'kette' ? kette : '')
      + [-1, 1].map(s => { const k = idtBogen([[s * .23, 1.66], [s * .35, 1.60], [s * .365, 1.49], [s * .265, 1.335], [s * .195, 1.315], [s * .125, 1.38], [s * .23, 1.66]], true); return wolle(`path d="${k}Z"`, kragen) + idtGarn(k, idtMisch(c, kragen, 1.3), 2); }).join('');
  }
  if (f.ausschnitt === 'v' && !['hoodie', 'pulli', 'polo'].includes(f.kleidung)) extra = `<path d="M${idtN(X(-.245))} ${idtN(Y(1.62))}L100 ${idtN(Y(1.13))}L${idtN(X(.245))} ${idtN(Y(1.62))}Z" fill="${f.haut}"/><path d="M${idtN(X(-.245))} ${idtN(Y(1.62))}L100 ${idtN(Y(1.13))}L${idtN(X(.245))} ${idtN(Y(1.62))}Z" fill="url(#${id}m)"/>` + idtGarn(`M${idtN(X(-.245))} ${idtN(Y(1.62))}L100 ${idtN(Y(1.13))}L${idtN(X(.245))} ${idtN(Y(1.62))}`, idtTief(c, .2), 4) + extra;
  else if (!['hoodie', 'pulli', 'polo'].includes(f.kleidung)) extra = ring(1.55, .30, 4.6, idtTief(c, .16)) + extra;
  if (f.extra === 'kette' && f.kleidung !== 'polo') extra += kette;
  return `${[-1, 1].map(s => wolle(`rect x="${idtN(X(s * .235) - 16.8)}" y="${idtN(Y(.84))}" width="33.6" height="58" rx="15"`, '#3B4760')).join('')}
    ${[-1, 1].map(s => idtGarn(`M${idtN(X(s * .245) - 18)} 264Q${idtN(X(s * .245))} 269 ${idtN(X(s * .245) + 18)} 264`, '#8A4B2E', 4.6) + wolle(`path d="M${idtN(X(s * .245) - 20)} 262C${idtN(X(s * .245) - 21)} 240 ${idtN(X(s * .245) + 21)} 240 ${idtN(X(s * .245) + 20)} 262Q${idtN(X(s * .245))} 267 ${idtN(X(s * .245) - 20)} 262Z"`, '#E9E2D2')).join('')}
    ${[-1, 1].map(s => (kurz ? wolle(idtArm(s, .34, .72, .118), haut) : '') + wolle(`ellipse cx="${idtN(X(s * (.37 + Math.sin(.24) * .82)))}" cy="${idtN(Y(1.5 - Math.cos(.24) * .82))}" rx="12.6" ry="14"`, haut)).join('')}
    ${aermel.map(a => `<${a} fill="${c}"/>`).join('')}<path d="${rumpf}" fill="${c}"/><g clip-path="url(#${id}s)">${muster}</g>${aermel.map(a => `<${a} fill="url(#${id}m)"/><${a} fill="url(#${id}l)"/>`).join('')}<path d="${rumpf}" fill="url(#${id}m)"/><path d="${rumpf}" fill="url(#${id}l)"/>
    ${idtGarn(saum(-1) + saum(1), idtTief(c, .16), 4)}${ring(.83, .445, 5, idtTief(c, .12))}${ring(.775, .43, 4.4, idtTief(c, .2))}${extra}`;
}
/** Was in <defs> gehoert: Maschen, Licht, Wangen. @param {string} id @param {IdtFigur} f */
function idtStoffe(id, f){
  const kurz = ['shirt', 'polo'].includes(f.kleidung), kleid = [-1, 1].map(s => `<${idtArm(s, .06, kurz ? .34 : .66, kurz ? .155 : .148)}/>`).join('');
  return `<pattern id="${id}m" width="7" height="6" patternUnits="userSpaceOnUse"><path d="M.5 .6L3.5 4.2L6.5 .6" fill="none" stroke="#1B110B" stroke-width="1.5" stroke-linejoin="round" opacity=".16"/><path d="M.9 -.6L3.5 2.4L6.1 -.6M.9 5.4L3.5 8.4L6.1 5.4" fill="none" stroke="#FFF3DF" stroke-width="1" opacity=".18"/></pattern>
    <radialGradient id="${id}l" cx=".36" cy=".26" r=".82"><stop offset="0" stop-color="#FFF0D6" stop-opacity=".22"/><stop offset=".45" stop-color="#FFF0D6" stop-opacity="0"/><stop offset=".62" stop-color="#1F140D" stop-opacity="0"/><stop offset="1" stop-color="#1F140D" stop-opacity=".46"/></radialGradient>
    <radialGradient id="${id}w"><stop offset="0" stop-color="#D6604A" stop-opacity=".45"/><stop offset="1" stop-color="#D6604A" stop-opacity="0"/></radialGradient>
    <clipPath id="${id}s">${kleid}<path d="${idtBogen([[-.2, 1.69], [-.40, 1.48], [-.47, 1], [-.445, .80], [0, .72], [.445, .80], [.47, 1], [.40, 1.48], [.2, 1.69]], true)}Z"/></clipPath><clipPath id="${id}h"><path d="M-60 ${idtN(IDT_KM + 8)}L${idtN(100 - .62 * IDT_KOPF[f.kopf][0] * IDT_KE)} ${idtN(IDT_KM - .32 * IDT_KE)}L${idtN(100 + .62 * IDT_KOPF[f.kopf][0] * IDT_KE)} ${idtN(IDT_KM - .32 * IDT_KE)}L260 ${idtN(IDT_KM + 8)}V330H-60Z"/></clipPath>`;
}

let idtSvgNr = 0;
/** Die Figur als SVG.
 *  maske: eine zweite Figur. Dann steckt `figur` in deren Kleidern und traegt deren Gesicht als
 *         Maske davor - Klasse .idf-maske, styles.css laesst sie bei der Aufloesung fallen.
 *  nur:   'kopf' schneidet auf Kopf und Schultern zu (Listen, Editor).
 *  id:    fester Name fuer Maschen und Schnittmasken. Zwei gleiche im Dokument nur, wenn die Figur gleich ist;
 *         ohne Angabe wird gezaehlt.
 *  @param {any} figur @param {{maske?:any,nur?:string,id?:string}} [o] @returns {string} */
function idtFigurSvg(figur, o){
  const w = o || {}, f = idtFigurSauber(figur), m = w.maske ? idtFigurSauber(w.maske) : null, id = 'idf' + (w.id || ++idtSvgNr) + '_';
  const kopf = idtKopfSvg(f, id), masks = m ? idtKopfSvg(m, id) : null, koerper = idtKoerperSvg(m || f, id);
  return `<svg class="idf" viewBox="${w.nur === 'kopf' ? '18 -14 164 206' : '15 -4 170 276'}" aria-hidden="true"><defs>${idtStoffe(id, m || f)}</defs>
    ${m && masks ? `<g class="idf-perueck">${masks.hinten}</g><g class="idf-echt">${kopf.hinten}</g>` : kopf.hinten}${koerper}
    <g class="idf-kopf">${m ? `<g class="idf-echt">${kopf.vorn}</g>` : kopf.vorn}</g>${masks ? `<g class="idf-maske">${masks.vorn}</g>` : ''}</svg>`;
}
/** Ein Faeustling, der von hinten ueber eine Tafelkante greift. @param {any} figur @param {boolean} rechts */
function idtHandSvg(figur, rechts){
  const c = idtTief(idtFigurSauber(figur).haut, rechts ? .12 : .03), id = 'idh' + (rechts ? 'r' : 'l') + c.slice(1), form = 'path d="M12 4C24 -1 44 0 50 9C57 19 54 33 44 39C36 43 26 42 20 38C14 40 8 36 9 29C4 21 4 9 12 4Z"';
  return `<svg viewBox="0 0 60 44" aria-hidden="true"><defs><pattern id="${id}" width="7" height="6" patternUnits="userSpaceOnUse"><path d="M.5 .6L3.5 4.2L6.5 .6" fill="none" stroke="#1B110B" stroke-width="1.5" opacity=".24"/></pattern></defs><g${rechts ? ' transform="translate(60 0) scale(-1 1)"' : ''}><${form} fill="${c}"/><${form} fill="url(#${id})"/><path d="M10 29C14 26 20 28 20 38" fill="none" stroke="${idtTief(c, .45)}" stroke-width="1.8" stroke-linecap="round" opacity=".7"/></g></svg>`;
}
