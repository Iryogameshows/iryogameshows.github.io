// @ts-check
/* ═══ IDENTITAETER: DIE FIGUREN ═════════════════════════════════════════════
   Jeder Account ist eine geschnitzte, matt bemalte Holzfigur. Dieses Skript kennt
   das Schema, wuerfelt je Account eine Figur (immer dieselbe, sie haengt am
   Schluessel), merkt sich angepasste Figuren auf dem Host und zeichnet sie als SVG.

   Warum so:
   - Das Schema ist mit der 3D-Buehne abgesprochen (mainscreen/idt.js liest dieselben
     Felder aus data-spiel). Hier kommt kein Feld dazu, ohne dass es dort auch lebt.
   - Angepasste Figuren liegen nur im localStorage des Hosts. Aussehen echter Leute
     gehoert weder ins Repo noch in die Datenbank.
   - Holz entsteht aus drei Dingen: flache Schnittflaechen statt weicher Verlaeufe,
     Maserung quer durch die Farbe und abgestossene Kanten. Verworfen (David): dicker
     Comic-Strich, Rasterpunkte, Glotzaugen, Glanzlichter wie auf Plastik.
   - Keine Filter: zehn Figuren mit feTurbulence ruckeln am Beamer.
   ════════════════════════════════════════════════════════════════════════ */

/** @typedef {{haut:string,kopf:string,haar:string,haarfarbe:string,bart:string,brille:string,nase:string,augen:string,kleidung:string,farbe:string,extra:string,brauen:string,mund:string,muster:string,
 *            bartfarbe?:string,brillenfarbe?:string,augenfarbe?:string}} IdtFigur */

/** Auswahlfelder. Der erste Wert ist der Rueckfall fuer alles Unbekannte. @type {Record<string,string[]>} */
const IDT_WERTE = {
  kopf: ['rund', 'lang', 'kantig', 'schmal'],
  haar: ['glatze', 'stoppel', 'kurz', 'scheitel', 'wuschel', 'locken', 'lang', 'zopf', 'dutt', 'mittelscheitel'],
  bart: ['kein', 'stoppeln', 'schnauz', 'ziege', 'voll', 'henri'],
  brille: ['keine', 'rund', 'eckig', 'sonne'],
  nase: ['klein', 'knolle', 'lang', 'breit'],
  augen: ['gross', 'muede', 'schmal'],
  kleidung: ['shirt', 'hoodie', 'hemd', 'pulli', 'jacke'],
  extra: ['nichts', 'kappe', 'muetze', 'kette'],
  brauen: ['normal', 'dick', 'duenn'],
  mund: ['ernst', 'laecheln', 'schief'],
  muster: ['glatt', 'tarn', 'streifen', 'karo'],
};
/** Farbfelder mit Vorschlaegen fuer den Editor. @type {Record<string,string[]>} */
const IDT_FARBEN = {
  haut: ['#F0CDA8', '#E6B58C', '#D69E72', '#BD8053', '#99613A', '#744528', '#54301C'],
  haarfarbe: ['#241A15', '#46301F', '#6E4A2B', '#9A6B38', '#C79A54', '#9C4A24', '#8E8A84', '#D8D3C8'],
  farbe: ['#8C3B32', '#B8693A', '#C29A45', '#6B7A45', '#3F6B58', '#3E6A7C', '#3D4F73', '#6A4B6E', '#5B5550', '#C9BFA9'],
};
/** Farben, die fehlen duerfen: dann gilt die Haarfarbe, dunkles Gestell, dunkle Augen. @type {Record<string,{l:string[],ohne:string}>} */
const IDT_FARBEN_FREI = {
  bartfarbe: { l: IDT_FARBEN.haarfarbe, ohne: 'wie Haare' },
  brillenfarbe: { l: ['#17181B', '#6B4A2E', '#C08A63', '#B08A3A', '#8E979B', '#8C3B32'], ohne: 'dunkel' },
  augenfarbe: { l: ['#4A2F1E', '#7A5630', '#6E7667', '#4F6E55', '#6F828C', '#4C6A86'], ohne: 'dunkel' },
};
/** Beschriftung im Editor. @type {Record<string,string>} */
const IDT_FELDER = { haut: 'Haut', kopf: 'Kopf', haar: 'Haare', haarfarbe: 'Haarfarbe', bart: 'Bart', bartfarbe: 'Bartfarbe', brille: 'Brille', brillenfarbe: 'Brillenfarbe', nase: 'Nase', augen: 'Augen', augenfarbe: 'Augenfarbe', brauen: 'Brauen', mund: 'Mund', kleidung: 'Kleidung', farbe: 'Kleiderfarbe', muster: 'Muster', extra: 'Extra' };
/** @type {Record<string,string>} */
const IDT_WORTE = { gross: 'groß', muede: 'müde', muetze: 'Mütze', ziege: 'Ziegenbart', voll: 'Vollbart', schnauz: 'Schnauzer', sonne: 'Sonnenbrille', stoppel: 'raspelkurz', wuschel: 'Wuschel', dutt: 'Dutt', zopf: 'Zopf', locken: 'Locken', scheitel: 'Scheitel', glatze: 'Glatze', kappe: 'Kappe', kette: 'Kette', shirt: 'T-Shirt', hoodie: 'Hoodie', hemd: 'Hemd', pulli: 'Pulli', jacke: 'Jacke', knolle: 'Knolle', mittelscheitel: 'Mittelscheitel', henri: 'Henriquatre', duenn: 'dünn', laecheln: 'lächelt', tarn: 'Tarnmuster', streifen: 'Streifen', karo: 'Karo' };

/** @param {any} v @param {string} sonst */
function idtFarbe(v, sonst){ return typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v) ? v : sonst; }
/** Aus irgendetwas eine gueltige Figur machen. @param {any} f @returns {IdtFigur} */
function idtFigurSauber(f){
  const o = f && typeof f === 'object' ? f : {};
  /** @type {any} */ const r = {};
  Object.keys(IDT_FARBEN).forEach(k => { r[k] = idtFarbe(o[k], IDT_FARBEN[k][0]); });
  Object.keys(IDT_WERTE).forEach(k => { r[k] = IDT_WERTE[k].includes(o[k]) ? o[k] : IDT_WERTE[k][0]; });
  Object.keys(IDT_FARBEN_FREI).forEach(k => { const c = idtFarbe(o[k], ''); if (c) r[k] = c; });
  return r;
}

/* ── Zufall, der sich merkt ────────────────────────────────────────────── */

/** @param {string} text @returns {() => number} Folge von Zufallszahlen, je Text immer dieselbe */
function idtZufall(text){
  let h = 2166136261;
  for (let i = 0; i < text.length; i++){ h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
  return () => { h = (h + 0x6D2B79F5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
/** Plausible Figur zum Schluessel: kein Vollbart unterm Dutt, wenig Sonnenbrillen.
 *  @param {string} key @returns {IdtFigur} */
function idtZufallsFigur(key){
  const z = idtZufall('idt:' + key);
  /** @template T @param {T[]} l @returns {T} */
  const eins = l => l[Math.floor(z() * l.length)];
  /** @param {[string,number][]} l */
  const gewicht = l => { let n = z() * l.reduce((s, x) => s + x[1], 0); for (const x of l){ n -= x[1]; if (n <= 0) return x[0]; } return l[0][0]; };
  const haut = eins(IDT_FARBEN.haut), dunkel = IDT_FARBEN.haut.indexOf(haut) > 3;
  const haar = gewicht([['glatze', 5], ['stoppel', 9], ['kurz', 17], ['scheitel', 14], ['wuschel', 14], ['locken', 13], ['lang', 12], ['zopf', 8], ['dutt', 8], ['mittelscheitel', 9]]);
  const lang = ['lang', 'zopf', 'dutt'].includes(haar);
  return {
    haut, kopf: eins(IDT_WERTE.kopf), haar,
    haarfarbe: dunkel ? eins(['#241A15', '#241A15', '#46301F', '#8E8A84']) : eins(IDT_FARBEN.haarfarbe),
    bart: lang ? 'kein' : gewicht([['kein', 50], ['stoppeln', 16], ['schnauz', 12], ['ziege', 8], ['voll', 14], ['henri', 9]]),
    brille: gewicht([['keine', 62], ['rund', 17], ['eckig', 16], ['sonne', 5]]),
    nase: eins(IDT_WERTE.nase), augen: gewicht([['gross', 45], ['muede', 27], ['schmal', 28]]),
    kleidung: eins(IDT_WERTE.kleidung), farbe: eins(IDT_FARBEN.farbe),
    extra: gewicht([['nichts', 66], ['kappe', 11], ['muetze', 11], ['kette', 12]]),
    brauen: gewicht([['normal', 60], ['dick', 22], ['duenn', 18]]), mund: gewicht([['ernst', 40], ['laecheln', 38], ['schief', 22]]),
    muster: gewicht([['glatt', 70], ['streifen', 14], ['karo', 12], ['tarn', 4]]),
  };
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
  // Frisch eingelesen schlaegt aelteres Schnitzen. Der Schluessel eines Accounts ist sein Name (playerKeyOf).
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
   Rahmen 200 x 380, Boden bei 366. Der Kopf ist fuer „rund" gezeichnet; die anderen
   Formen schieben und stauchen Haare und Bart mit (m.b halbe Breite, m.o Scheitel,
   m.u Kinn). Licht kommt von links oben, in jeder Figur gleich. */

/** @param {string} h @returns {number[]} */
function idtRgb(h){ return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); }
/** @param {string} a @param {string} b @param {number} t 0 = a, 1 = b */
function idtMisch(a, b, t){ const x = idtRgb(a), y = idtRgb(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); }
/** Farbe, wie sie auf Holz stehen bleibt: etwas Holz scheint immer durch. @param {string} c */
function idtLack(c){ return idtMisch(c, '#A07B52', .14); }
/** @param {string} c @param {number} t */
function idtTief(c, t){ return idtMisch(c, '#1F140D', t); }
/** @param {string} c @param {number} t */
function idtHell(c, t){ return idtMisch(c, '#FFEBCB', t); }

/** @type {Record<string,{d:string,b:number,o:number,u:number}>} */
const IDT_KOPF = {
  rund:   { b: 40, o: 54, u: 139, d: 'M100 53C126 53 141 71 140 97C139 122 122 139 100 139C78 139 61 122 60 97C59 71 74 53 100 53Z' },
  lang:   { b: 35, o: 45, u: 146, d: 'M100 44C123 44 135 62 135 92C135 122 121 146 100 146C79 146 65 122 65 92C65 62 77 44 100 44Z' },
  kantig: { b: 39, o: 54, u: 141, d: 'M78 53L122 53C133 54 139 62 139 74L138 111C136 124 130 133 118 141L82 141C70 133 64 124 62 111L61 74C61 62 67 54 78 53Z' },
  schmal: { b: 31, o: 49, u: 145, d: 'M100 48C120 48 131 65 131 90C131 110 116 145 100 145C84 145 69 110 69 90C69 65 80 48 100 48Z' },
};

/** Laengsmaserung ueber ein Rechteck. @param {() => number} z @param {number} x @param {number} y @param {number} w @param {number} h @param {number} n */
function idtMaser(z, x, y, w, h, n){
  let d = '';
  const r = (/** @type {number} */ v) => v.toFixed(1);
  for (let i = 0; i < n; i++){
    const a = x + w * (i + .2 + z() * .6) / n, s = (z() - .5) * 9, von = y + (z() < .3 ? z() * h * .5 : -2), bis = y + (z() < .3 ? h * (.5 + z() * .5) : h + 2), l = bis - von;
    d += `M${r(a)} ${r(von)}C${r(a + s)} ${r(von + l * .3)} ${r(a - s)} ${r(von + l * .66)} ${r(a + s * .4)} ${r(bis)}`;
  }
  return d;
}
/** Kurze Hohleisenschnitte. @param {number[][]} l Strecken x1,y1,x2,y2, Durchhang @param {string} f @param {number} b @param {number} [o] */
function idtKerben(l, f, b, o){
  return `<path d="${l.map(([a, c, e, g, k]) => `M${a} ${c}Q${(a + e) / 2 + (k || 0)} ${(c + g) / 2 + (k || 0) * .3} ${e} ${g}`).join('')}" fill="none" stroke="${f}" stroke-width="${b}" stroke-linecap="round" opacity="${o || .5}"/>`;
}

/** Haare. hinten liegt hinter Kopf und Schultern. @param {IdtFigur} f @returns {{hinten:string,vorn:string}} */
function idtHaar(f){
  const c = idtLack(f.haarfarbe), t = idtTief(c, .34), h = idtHell(c, .2), haut = idtLack(f.haut);
  /** @param {string} d */
  const masse = d => `<path d="${d}" fill="${c}"/>`;
  const strich = (/** @type {number[][]} */ l, b = 1.7) => idtKerben(l, t, b, .75) + idtKerben(l.map(([a, y, e, g, k]) => [a - 2.2, y - .6, e - 2.2, g - .6, k]), h, b * .6, .5);
  const deckel = 'M57 98C52 62 68 40 100 40C132 40 148 62 143 98L137.5 96C138 84 134 76 127 71C110 77 90 77 73 71C66 76 62 84 62.5 96Z';
  switch (f.haar){
    case 'stoppel': return { hinten: '', vorn: `<path d="M48 100L48 40L152 40L152 100L140 95C137 83 131 74 124 70C110 74 90 74 76 70C69 74 63 83 60 95Z" fill="${idtMisch(c, haut, .3)}"/>`
      + `<path d="${[[74, 62], [82, 57], [91, 55], [101, 54], [111, 56], [120, 60], [128, 66], [70, 72], [80, 66], [90, 63], [100, 62], [110, 64], [119, 68], [66, 82], [134, 80], [131, 74], [86, 70], [105, 70]].map(([x, y]) => `M${x} ${y}l1.4 3`).join('')}" stroke="${t}" stroke-width="1.5" stroke-linecap="round" opacity=".55"/>` };
    case 'kurz': return { hinten: '', vorn: masse(deckel) + `<path d="M100 40C132 40 148 62 143 98L137.5 96C138 84 134 76 127 71L112 74Z" fill="${t}" opacity=".45"/>`
      + strich([[70, 52, 66, 72, -2], [81, 46, 78, 72, -2], [93, 43, 92, 74, -1], [106, 43, 107, 74, 1], [118, 46, 121, 71, 2], [130, 53, 134, 74, 2]]) };
    case 'scheitel': return { hinten: '', vorn: masse('M57 99C51 64 64 42 84 41C92 35 132 36 144 64C147 76 146 88 143 99L137.5 96C138 88 137 82 134 77C114 80 92 74 79 58C77 69 64 76 62.5 96Z')
      + `<path d="M79 58C92 74 114 80 134 77C137 82 138 88 137.5 96L143 99C146 88 147 76 144 64C128 72 98 66 82 44Z" fill="${t}" opacity=".32"/>`
      + strich([[86, 45, 134, 62, -7], [84, 50, 136, 70, -5], [90, 41, 128, 50, -4], [76, 47, 65, 74, -3], [70, 52, 61, 82, -3]]) };
    case 'wuschel': return { hinten: '', vorn: masse('M55 100C47 88 50 78 47 70L56 68C52 58 58 50 57 43L68 48C70 38 80 36 84 28L93 37C100 30 112 31 118 26L121 38C130 36 136 41 145 40L141 52C148 56 148 64 154 69L145 74C150 84 146 92 144 101L137.5 97C139 90 137 85 133 79L126 83L122 72L112 81L104 71L94 81L86 71L77 81L72 74C66 80 63 88 62.5 97Z')
      + `<path d="M118 26L121 38C130 36 136 41 145 40L141 52C148 56 148 64 154 69L145 74C150 84 146 92 144 101L137.5 97C139 90 137 85 133 79L126 83L122 72Z" fill="${t}" opacity=".38"/>`
      + strich([[60, 56, 64, 78, -3], [72, 48, 76, 72, -4], [85, 38, 88, 66, -4], [98, 40, 103, 66, 4], [113, 38, 112, 70, 4], [127, 45, 122, 68, 4], [138, 55, 132, 74, 3]], 2) };
    case 'locken': {
      const k = [[62, 86, 9], [58, 71, 10], [64, 57, 11], [75, 46, 12], [89, 39, 12], [104, 37, 12], [119, 41, 12], [131, 50, 12], [140, 63, 11], [143, 77, 10], [139, 90, 8], [72, 66, 9], [84, 58, 11], [98, 56, 11], [112, 58, 11], [125, 64, 9]];
      return { hinten: '', vorn: k.map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r + 1.2}" fill="${t}"/><circle cx="${x - .8}" cy="${y - 1}" r="${r}" fill="${x > 118 ? idtTief(c, .14) : c}"/><path d="M${x - r * .5} ${y + r * .1}a${r * .5} ${r * .5} 0 1 1 ${r * .7} ${r * .42}" fill="none" stroke="${i % 3 ? t : h}" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>`).join('') };
    }
    case 'lang': return { hinten: `<path d="M52 92C46 52 66 38 100 38C134 38 154 52 148 92C150 130 156 160 152 190L128 198L72 198L48 190C44 160 50 130 52 92Z" fill="${idtTief(c, .3)}"/>`,
      vorn: masse('M54 128C46 72 60 39 100 39C140 39 154 72 146 128C148 150 150 166 148 184L135 186C138 150 141 118 134 92C126 86 108 74 100 56C92 74 74 86 66 92C59 118 62 150 65 186L52 184C50 166 52 150 54 128Z')
      + `<path d="M100 39C140 39 154 72 146 128C148 150 150 166 148 184L135 186C138 150 141 118 134 92C126 86 108 74 100 56Z" fill="${t}" opacity=".32"/>`
      + strich([[95, 45, 62, 88, -9], [90, 42, 57, 100, -10], [105, 45, 138, 88, 9], [110, 42, 143, 100, 10], [58, 108, 58, 180, -2], [142, 108, 142, 180, 2]]) };
    case 'zopf': return { hinten: '', vorn: masse('M57 100C52 62 68 41 100 41C132 41 148 62 143 100L137.5 97C138 80 126 66 100 62C74 66 62 80 62.5 97Z')
      + strich([[96, 45, 62, 86, -8], [92, 43, 58, 94, -11], [104, 45, 138, 86, 8], [108, 43, 142, 94, 11], [100, 43, 100, 61, 0]])
      + [[143, 112, 9], [147, 127, 10], [149, 143, 10], [149, 159, 9.5], [147, 174, 8.5]].map(([x, y, r]) => `<path d="M${x - r} ${y - 6}Q${x} ${y - 12} ${x + r} ${y - 6}Q${x + r + 1} ${y + 5} ${x} ${y + 10}Q${x - r - 1} ${y + 5} ${x - r} ${y - 6}Z" fill="${c}"/><path d="M${x} ${y - 8}Q${x + r + 3} ${y - 2} ${x} ${y + 10}Q${x + 2} ${y} ${x} ${y - 8}Z" fill="${t}" opacity=".7"/>`).join('')
      + `<path d="M140.5 185L151.5 185L150 201Q146 205 142.5 200Z" fill="${c}"/><path d="M140 180.5L152.5 180.5L152 187L140.5 187Z" fill="${idtHell(idtLack(f.farbe), .25)}"/>` };
    case 'dutt': return { hinten: '', vorn: `<ellipse cx="101" cy="31" rx="19" ry="16.5" fill="${t}"/><ellipse cx="99.5" cy="29.5" rx="18" ry="15.5" fill="${c}"/>` + strich([[86, 26, 112, 24, 3], [85, 33, 114, 32, 3], [92, 40, 110, 39, 1]])
      + masse('M57 98C52 62 68 42 100 42C132 42 148 62 143 98L137.5 95C137 78 124 65 100 62C76 65 63 78 62.5 95Z') + strich([[96, 46, 62, 84, -8], [90, 45, 58, 92, -10], [104, 46, 138, 84, 8], [110, 45, 142, 92, 10], [100, 45, 100, 61, 0]]) };
    case 'mittelscheitel': return { hinten: `<path d="M54 78C54 52 74 42 100 42C126 42 146 52 146 78L147 104C141 111 134 113 128 112L72 112C66 113 59 111 53 104Z" fill="${idtTief(c, .36)}"/>`,
      vorn: masse('M100 42C116 33 141 42 148 64C153 80 148 88 150 98C150 103 147 107 142 109C143 104 138 103 137 97C136 90 129 88 121 82C111 74 104 66 100 55C96 66 89 74 79 82C71 88 64 90 63 97C62 103 57 104 58 109C53 107 50 103 50 98C52 88 47 80 52 64C59 42 84 33 100 42Z')
      + `<path d="M100 42C116 33 141 42 148 64C153 80 148 88 150 98C150 103 147 107 142 109C143 104 138 103 137 97C136 90 129 88 121 82C111 74 104 66 100 55Z" fill="${t}" opacity=".3"/>`
      + strich([[95, 45, 74, 76, -9], [90, 42, 63, 82, -12], [82, 42, 56, 92, -12], [105, 45, 126, 76, 9], [110, 42, 137, 82, 12], [118, 42, 144, 92, 12], [54, 84, 55, 103, -3], [146, 84, 145, 103, 3]]) };
    default: return { hinten: '', vorn: `<path d="M74 62L96 56L104 64L82 72Z" fill="${idtHell(haut, .3)}" opacity=".45"/>` };
  }
}

/** Kopfbedeckung, sitzt ueber den Haaren. @param {IdtFigur} f */
function idtHut(f){
  const c = idtTief(idtLack(f.farbe), .22), t = idtTief(c, .3), h = idtHell(c, .16);
  if (f.extra === 'kappe') return `<path d="M56 76C54 48 74 33 100 33C126 33 146 48 144 76C116 66 84 66 56 76Z" fill="${c}"/><path d="M104 33C128 34 146 49 144 76C134 72 122 70 110 69Z" fill="${t}" opacity=".5"/>`
    + `<path d="M52 77C74 63 126 63 148 77C152 82 149 86 144 85C116 75 84 75 56 85C51 86 48 82 52 77Z" fill="${t}"/><path d="M53 76.5C75 64 125 64 147 76.5C124 69 76 69 53 76.5Z" fill="${h}"/>`
    + idtKerben([[100, 35, 100, 64, 0], [82, 37, 74, 67, -4], [118, 37, 126, 67, 4]], t, 1.3, .8) + `<ellipse cx="100" cy="33.5" rx="4" ry="2.6" fill="${t}"/>`;
  if (f.extra === 'muetze') return `<path d="M58 74C54 46 74 27 100 27C126 27 146 46 142 74Z" fill="${c}"/><path d="M106 27C128 29 146 47 142 74L118 74Z" fill="${t}" opacity=".45"/>` + idtKerben([[100, 29, 100, 66, 0], [87, 31, 82, 66, -4], [74, 38, 67, 66, -4], [113, 31, 118, 66, 4], [126, 38, 133, 66, 4]], t, 2, .6)
    + `<path d="M53 68C80 60 120 60 147 68L148 84C120 76 80 76 52 84Z" fill="${h}"/>` + idtKerben([60, 69, 78, 87, 96, 105, 114, 123, 132, 141].map(x => { const o = Math.pow((x - 100) / 47, 2) * 6; return [x, 63 + o, x, 77 + o, 0]; }), t, 1.8, .55);
  return '';
}

/** Bart, am Kinn ausgerichtet. @param {IdtFigur} f */
function idtBart(f){
  const c = idtLack(f.bartfarbe || f.haarfarbe), t = idtTief(c, .36), haut = idtLack(f.haut);
  // Henri: schmale Linie ueber der Lippe, an den Mundwinkeln hinunter in den Kinnbart, Wangen frei
  if (f.bart === 'henri') return `<path d="M100 115.5C93 111.5 82 113 78 119.5C75.5 125 76 132 80 138C85 146 92 149 100 149C108 149 115 146 120 138C124 132 124.5 125 122 119.5C118 113 107 111.5 100 115.5ZM100 119C107 116 114 117 117 121.5C119 126 118 130 114.5 132.5C106 129 94 129 85.5 132.5C82 130 81 126 83 121.5C86 117 93 116 100 119Z" fill="${c}" fill-rule="evenodd"/><path d="M102 130C108 130 112 131 114.5 132.5C118 130 119 126 117 121.5L122 119.5C124.5 125 124 132 120 138C115 146 108 149 101 149Z" fill="${t}" opacity=".38"/>`
    + idtKerben([[88, 134, 90, 146, 0], [95, 133, 96, 148, 0], [101, 132, 101, 148, 0], [107, 133, 106, 148, 0], [113, 134, 111, 145, 0], [88, 114, 81, 120, 0], [112, 114, 119, 120, 0]], t, 1.2, .6);
  const schnauz = `<path d="M100 114C92 108 79 111 74 122C83 126 94 124 100 119C106 124 117 126 126 122C121 111 108 108 100 114Z" fill="${c}"/>` + idtKerben([[92, 114, 80, 121, 0], [96, 116, 88, 122, 0], [108, 114, 120, 121, 0], [104, 116, 112, 122, 0]], t, 1.3, .7);
  if (f.bart === 'schnauz') return schnauz;
  if (f.bart === 'ziege') return schnauz + `<path d="M88 131C94 134 106 134 112 131L108 149C105 156 95 156 92 149Z" fill="${c}"/><path d="M101 134L112 131L108 149C106 153 103 154 101 154Z" fill="${t}" opacity=".5"/>` + idtKerben([[95, 135, 96, 150, 0], [100, 135, 100, 153, 0], [105, 135, 104, 150, 0]], t, 1.2, .7);
  if (f.bart === 'voll') return `<path d="M59 97C57 130 72 158 100 160C128 158 143 130 141 97C137 108 131 113 124 112C116 106 107 108 100 112C93 108 84 106 76 112C69 113 63 108 59 97Z" fill="${c}"/><path d="M106 160C130 155 143 130 141 97C137 108 131 113 124 112L118 134Z" fill="${t}" opacity=".42"/>`
    + idtKerben([[66, 115, 74, 138, -2], [75, 118, 83, 148, -2], [86, 134, 91, 155, -1], [100, 136, 100, 157, 0], [114, 134, 109, 155, 1], [125, 118, 117, 148, 2], [134, 115, 126, 138, 2], [84, 114, 78, 121, 0], [116, 114, 122, 121, 0]], t, 1.6, .7);
  if (f.bart === 'stoppeln') return `<path d="M61 104C64 126 80 139 100 139C120 139 136 126 139 104C132 114 124 115 116 112C106 109 94 109 84 112C76 115 68 114 61 104Z" fill="${idtMisch(c, haut, .55)}" opacity=".7"/>`
    + `<path d="${[[70, 116], [76, 122], [83, 118], [82, 128], [90, 131], [98, 134], [107, 132], [115, 129], [118, 119], [124, 123], [130, 116], [92, 114], [108, 114]].map(([x, y]) => `M${x} ${y}l.8 2.6`).join('')}" stroke="${t}" stroke-width="1.3" stroke-linecap="round" opacity=".5"/>`;
  return '';
}

/** Der ganze Kopf samt Haaren, Bart, Brille und Hut. Dieselbe Zeichnung dient als Maske.
 *  @param {IdtFigur} f @param {string} id @returns {{hinten:string,vorn:string}} */
function idtKopfSvg(f, id){
  const m = IDT_KOPF[f.kopf], c = idtLack(f.haut), t = idtTief(c, .2), tt = idtTief(c, .42), h = idtHell(c, .26), z = idtZufall(id + f.haut + f.kopf);
  const q = m.b / 40, ay = m.o + (m.u - m.o) * .475, ax = 16.5 * q + 1, ny = ay + 1, my = m.u - 17, br = idtTief(idtLack(f.haar === 'glatze' && f.haarfarbe === '#D8D3C8' ? '#8E8A84' : f.haarfarbe), .12);
  const oben = `translate(100 ${m.o}) scale(${q.toFixed(3)} 1) translate(-100 -54)`, unten = `translate(100 ${m.u}) scale(${q.toFixed(3)} 1) translate(-100 -139)`;
  const haar = idtHaar(f), hut = idtHut(f);
  /** @param {number} s -1 links, 1 rechts */
  const ohr = s => { const x = 100 + s * (m.b + 1.5); return `<path d="M${x - s * 5} ${ay - 7}C${x + s * 5} ${ay - 12} ${x + s * 8} ${ay - 3} ${x + s * 5} ${ay + 6}C${x + s * 3} ${ay + 13} ${x - s * 3} ${ay + 13} ${x - s * 5} ${ay + 9}Z" fill="${s < 0 ? c : t}"/><path d="M${x} ${ay - 4}Q${x + s * 4} ${ay} ${x} ${ay + 6}" fill="none" stroke="${tt}" stroke-width="1.5" stroke-linecap="round" opacity=".6"/>`; };
  /** @param {number} s */
  const auge = s => {
    const x = 100 + s * ax, k = '#2B1C14', iris = f.augenfarbe ? idtMisch(f.augenfarbe, '#5B4632', .12) : '';
    /** Farbige Augen: kleine bemalte Scheibe mit Pupille, ohne Weiss - sonst werden es Glotzaugen. @param {number} r @param {number} dy */
    const bunt = (r, dy) => iris ? `<circle cx="${x}" cy="${ay + dy}" r="${r}" fill="${iris}"/><circle cx="${x}" cy="${ay + dy}" r="${(r * .58).toFixed(1)}" fill="${k}"/>` : '';
    const hoehle = `<path d="M${x - 9} ${ay - 2}Q${x} ${ay - 10} ${x + 9} ${ay - 2}Q${x} ${ay + 8} ${x - 9} ${ay - 2}Z" fill="${t}" opacity=".5"/>`;
    if (f.augen === 'schmal') return hoehle + `<path d="M${x - 6.5} ${ay + .5}Q${x} ${ay - 4.8} ${x + 6.5} ${ay + .5}Q${x} ${ay + 4.4} ${x - 6.5} ${ay + .5}Z" fill="${h}"/><path d="M${x - 3.4} ${ay - 1.4}Q${x} ${ay - 3.4} ${x + 3.4} ${ay - 1.4}L${x + 2.6} ${ay + 2.2}Q${x} ${ay + 3} ${x - 2.6} ${ay + 2.2}Z" fill="${k}"/>${bunt(2, .2)}<path d="M${x - 8} ${ay - .5}Q${x} ${ay - 6.4} ${x + 8} ${ay - .8}" fill="none" stroke="${tt}" stroke-width="2" stroke-linecap="round"/>`;
    if (f.augen === 'muede') return hoehle + `<ellipse cx="${x}" cy="${ay + .5}" rx="4" ry="4.4" fill="${k}"/>${bunt(3, 1.2)}<path d="M${x - 7} ${ay + .6}Q${x} ${ay - 9} ${x + 7} ${ay + .6}Q${x} ${ay - 2} ${x - 7} ${ay + .6}Z" fill="${idtMisch(c, t, .5)}"/><path d="M${x - 6.5} ${ay + .4}Q${x} ${ay - 2} ${x + 6.5} ${ay + .4}" fill="none" stroke="${tt}" stroke-width="1.4" stroke-linecap="round"/><path d="M${x - 5} ${ay + 8}Q${x} ${ay + 10.5} ${x + 5} ${ay + 8}" fill="none" stroke="${tt}" stroke-width="1.1" stroke-linecap="round" opacity=".55"/>`;
    return hoehle + `<ellipse cx="${x}" cy="${ay}" rx="4.2" ry="5" fill="${k}"/>${bunt(3.3, .3)}<path d="M${x - 6.5} ${ay - 2.5}Q${x} ${ay - 8.5} ${x + 6.5} ${ay - 2.5}" fill="none" stroke="${tt}" stroke-width="1.5" stroke-linecap="round" opacity=".85"/>`;
  };
  /** @param {number} s */
  const braue = s => { const x = 100 + s * ax, y = ay - 13, a = f.augen === 'muede' ? 2 : f.augen === 'schmal' ? -1.5 : 0, d = f.brauen === 'dick' ? 2.6 : f.brauen === 'duenn' ? -1.7 : 0; return `<path d="M${x - s * 9} ${y + 2 - a}Q${x} ${y - 4 - d * .7} ${x + s * 9} ${y + 2.5 + a}Q${x} ${y + 1 + d * .3} ${x - s * 9} ${y + 5 - a + d * .8}Z" fill="${br}"/>`; };
  /** @type {Record<string,number[]>} */ const NASEN = { klein: [16, 5.5, 2.5], knolle: [19, 8.5, 5.5], lang: [27, 6, 3.5], breit: [19, 11, 4] };
  const [nl, nb, nr] = NASEN[f.nase], nu = ny + nl;
  const nase = `<path d="M100 ${ny - 5}L${100 - nb} ${nu - nr}Q${100 - nb - 1} ${nu + 2} ${100 - nb * .3} ${nu + 2.5}L${100 + nb * .5} ${nu + 2.5}Q${100 + nb + 1} ${nu + 1} ${100 + nb} ${nu - nr}Z" fill="${h}"/><path d="M100 ${ny - 5}L${100 + 1.5} ${nu - 1}L${100 + nb * .5} ${nu + 2.5}Q${100 + nb + 1} ${nu + 1} ${100 + nb} ${nu - nr}Z" fill="${t}"/><path d="M${100 - nb * .7} ${nu + 2.8}Q100 ${nu + 5.5} ${100 + nb * .8} ${nu + 2.6}" fill="none" stroke="${tt}" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>`;
  /** @type {Record<string,number[]>} linke Ecke, Mitte, rechte Ecke */ const MUND = { ernst: [.5, 1.5, .5], laecheln: [-1.5, 7.5, -2], schief: [2, 4.5, -4] };
  const [ml, mm, mr] = MUND[f.mund], mund = `<path d="M${100 - 11 * q} ${my + ml}Q${100 - 1} ${my + mm} ${100 + 11 * q} ${my + mr}" fill="none" stroke="${idtTief(c, .62)}" stroke-width="2" stroke-linecap="round"/><path d="M${100 - 6 * q} ${my + 6}Q100 ${my + 8.5} ${100 + 6 * q} ${my + 5.5}" fill="none" stroke="${t}" stroke-width="2" stroke-linecap="round"/>`;
  let brille = '';
  if (f.brille !== 'keine'){
    const g = f.brillenfarbe || (f.brille === 'sonne' ? '#221C1A' : '#3A2B20'), dunkel = '#221C1A', r = 10.5 * Math.max(.86, q), dick = f.brille === 'eckig' ? 2.8 : 2;
    /** @param {number} s */
    const glas = s => { const x = 100 + s * (ax + .5); return f.brille === 'rund' ? `<circle cx="${x}" cy="${ay}" r="${r}" fill="${h}" fill-opacity=".16" stroke="${g}" stroke-width="${dick}"/>`
      : f.brille === 'eckig' ? `<path d="M${x - r} ${ay - r * .75}L${x + r} ${ay - r * .75}L${x + r * .9} ${ay + r * .72}L${x - r * .9} ${ay + r * .72}Z" fill="${h}" fill-opacity=".16" stroke="${g}" stroke-width="${dick}" stroke-linejoin="round"/>`
      : `<path d="M${x - r - 1} ${ay - r * .72}L${x + r + 1} ${ay - r * .72}Q${x + r + 1} ${ay + r} ${x} ${ay + r}Q${x - r - 1} ${ay + r} ${x - r - 1} ${ay - r * .72}Z" fill="${dunkel}" stroke="${g}" stroke-width="1.4"/><path d="M${x - r * .6} ${ay - r * .5}L${x} ${ay - r * .5}L${x - r * .4} ${ay + r * .5}L${x - r * .8} ${ay + r * .2}Z" fill="#6B5A4C" opacity=".4"/>`; };
    brille = glas(-1) + glas(1) + `<path d="M${100 - ax + r} ${ay - 2}Q100 ${ay - 5} ${100 + ax - r} ${ay - 2}M${100 - ax - r} ${ay - 2}L${100 - m.b} ${ay - 4}M${100 + ax + r} ${ay - 2}L${100 + m.b} ${ay - 4}" fill="none" stroke="${g}" stroke-width="${dick}" stroke-linecap="round"/>`;
  }
  const L = 100 - m.b, R = 100 + m.b;
  const vorn = `${ohr(-1)}${ohr(1)}<path d="${m.d}" fill="${c}"/>
    <g clip-path="url(#${id}k)"><path d="M${R + 4} ${m.o - 6}L${100 + m.b * .42} ${m.o - 4}L${100 + m.b * .62} ${ay + 4}L${100 + m.b * .34} ${my - 2}L${100 + m.b * .1} ${m.u + 4}L${R + 4} ${m.u + 4}Z" fill="${t}" opacity=".55"/>
      <path d="M${R + 4} ${ay - 12}L${100 + m.b * .82} ${ay + 4}L${100 + m.b * .55} ${m.u + 4}L${R + 4} ${m.u + 4}Z" fill="${t}" opacity=".6"/>
      <path d="M${L - 4} ${ay - 8}L${100 - m.b * .8} ${ay + 6}L${100 - m.b * .42} ${my + 1}L${100 - m.b * .62} ${m.u}L${L - 4} ${m.u}Z" fill="${h}" opacity=".32"/>
      <path d="M${100 - m.b * .5} ${m.u - 7}L${100 + m.b * .3} ${m.u - 6}L${100 + m.b * .4} ${m.u + 4}L${100 - m.b * .6} ${m.u + 4}Z" fill="${t}" opacity=".6"/>
      <path d="${idtMaser(z, L, m.o, m.b * 2, m.u - m.o, 13)}" fill="none" stroke="${tt}" stroke-width=".8" opacity=".3"/>
      <ellipse cx="${100 - ax - 3}" cy="${ay + 17}" rx="8" ry="5.5" fill="#B4452F" opacity=".13"/><ellipse cx="${100 + ax + 3}" cy="${ay + 17}" rx="8" ry="5.5" fill="#B4452F" opacity=".13"/></g>
    ${f.bart === 'voll' ? '' : mund}${auge(-1)}${auge(1)}${braue(-1)}${braue(1)}
    <g transform="${unten}">${idtBart(f)}${f.bart === 'voll' ? `<path d="M90 124Q99 129 110 123.5Q108 131 99 131Q92 130 90 124Z" fill="${idtTief(c, .5)}"/>` : ''}</g>
    ${nase}${f.haar === 'stoppel' ? `<g clip-path="url(#${id}k)">` : ''}<g transform="${oben}">${hut && ['wuschel', 'locken', 'dutt'].includes(f.haar) ? `<g clip-path="url(#${id}h)">${haar.vorn}</g>` : haar.vorn}</g>${f.haar === 'stoppel' ? '</g>' : ''}${brille}<g transform="${oben}">${hut}</g>`;
  return { hinten: haar.hinten ? `<g transform="${oben}">${haar.hinten}</g>` : '', vorn };
}

/** Aufgemaltes Muster ueber Rumpf und Aermel, wird vom Aufrufer beschnitten. @param {IdtFigur} f @param {() => number} z */
function idtMuster(f, z){
  const c = idtLack(f.farbe), hell = (idtRgb(c).reduce((a, b) => a + b, 0) > 330);
  if (f.muster === 'streifen') return [172, 192, 212, 232, 252].map(y => `<path d="M30 ${y}Q100 ${y + 5} 170 ${y}L170 ${y + 9}Q100 ${y + 14} 30 ${y + 9}Z" fill="${hell ? idtTief(c, .42) : idtHell(c, .5)}" opacity=".75"/>`).join('');
  if (f.muster === 'karo') return `<path d="${[40, 62, 84, 106, 128, 150].map(x => `M${x} 150L${x} 270`).join('')}${[168, 190, 212, 234, 256].map(y => `M28 ${y}Q100 ${y + 4} 172 ${y}`).join('')}" fill="none" stroke="${idtTief(c, .4)}" stroke-width="8" opacity=".38"/><path d="${[51, 73, 95, 117, 139].map(x => `M${x} 150L${x} 270`).join('')}${[179, 201, 223, 245].map(y => `M28 ${y}Q100 ${y + 4} 172 ${y}`).join('')}" fill="none" stroke="${idtHell(c, .5)}" stroke-width="1.4" opacity=".6"/>`;
  if (f.muster === 'tarn'){
    const ton = [idtTief(c, .45), idtMisch(c, '#8A6B45', .5), idtHell(c, .3)]; let d = '';
    for (let i = 0; i < 34; i++){
      const x = 30 + (i % 7) * 23 + z() * 14, y = 158 + Math.floor(i / 7) * 24 + z() * 14, b = 9 + z() * 9, h = 5 + z() * 5, k = (z() - .5) * 8;
      d += `<path d="M${(x - b).toFixed(1)} ${(y + k).toFixed(1)}C${(x - b * .6).toFixed(1)} ${(y - h * 1.3).toFixed(1)} ${(x + b * .2).toFixed(1)} ${(y - h * .3).toFixed(1)} ${(x + b * .7).toFixed(1)} ${(y - h).toFixed(1)}C${(x + b * 1.3).toFixed(1)} ${(y - h * .2).toFixed(1)} ${(x + b * .8).toFixed(1)} ${(y + h * .9).toFixed(1)} ${(x + b * .1).toFixed(1)} ${(y + h * .5).toFixed(1)}C${(x - b * .4).toFixed(1)} ${(y + h * 1.4).toFixed(1)} ${(x - b * .8).toFixed(1)} ${(y + h).toFixed(1)} ${(x - b).toFixed(1)} ${(y + k).toFixed(1)}Z" fill="${ton[i % 3]}" opacity=".85"/>`;
    }
    return d;
  }
  return '';
}
/** Umriss beider Aermel, fuer das Muster. @param {boolean} kurz */
function idtAermel(kurz){ return [-1, 1].map(s => { const x = (/** @type {number} */ v) => 100 + s * v; return `M${x(40)} 163C${x(54)} 166 ${x(61)} 178 ${x(62)} 198L${kurz ? `${x(63)} 211L${x(46)} 214L${x(45)} 190` : `${x(66)} 252L${x(49)} 254L${x(46)} 200`}Z`; }).join(''); }

/** Rumpf, Arme, Beine, Sockel. @param {IdtFigur} f @param {string} id */
function idtKoerperSvg(f, id){
  const c = idtLack(f.farbe), t = idtTief(c, .26), tt = idtTief(c, .48), h = idtHell(c, .18), haut = idtLack(f.haut), hautT = idtTief(haut, .24), z = idtZufall(id + f.farbe + f.kleidung);
  const hose = idtMisch(idtTief(c, .62), '#4A4038', .55), hoseT = idtTief(hose, .34), schuh = '#3B2A1E', holz = '#B58A58', kurzarm = f.kleidung === 'shirt';
  const rumpf = 'M85 155L115 155C134 157 147 164 150 180L144 266L56 266L50 180C53 164 66 157 85 155Z';
  /** @param {number} s */
  const arm = s => {
    const x = (/** @type {number} */ v) => 100 + s * v, a = s < 0 ? c : t, ha = s < 0 ? haut : hautT;
    return `<path d="M${x(40)} 163C${x(54)} 166 ${x(61)} 178 ${x(62)} 198L${x(66)} 252L${x(49)} 254L${x(46)} 200Z" fill="${kurzarm ? ha : a}"/>`
      + (kurzarm ? `<path d="M${x(40)} 163C${x(54)} 166 ${x(61)} 178 ${x(62)} 198L${x(63)} 211L${x(46)} 214L${x(45)} 190Z" fill="${a}"/><path d="M${x(63)} 209L${x(46)} 212" stroke="${tt}" stroke-width="2" opacity=".6"/>` : `<path d="M${x(66)} 246L${x(49)} 248L${x(49)} 255L${x(66)} 253Z" fill="${s < 0 ? h : c}" opacity=".7"/>`)
      + `<path d="M${x(50)} 254L${x(65.5)} 252C${x(69)} 260 ${x(68)} 271 ${x(62)} 276C${x(55)} 278 ${x(49)} 272 ${x(49)} 264Z" fill="${ha}"/><path d="M${x(58)} 264L${x(58)} 275M${x(62.5)} 262L${x(62)} 274" stroke="${idtTief(haut, .45)}" stroke-width="1.2" stroke-linecap="round" opacity=".6"/>`
      + `<path d="M${x(46)} 176L${x(47)} 252" stroke="${tt}" stroke-width="2.2" stroke-linecap="round" opacity=".55"/>`;
  };
  /** @param {number} s */
  const bein = s => { const x = (/** @type {number} */ v) => 100 + s * v; return `<path d="M${x(1.5)} 262L${x(43)} 262L${x(37)} 346L${x(7)} 346Z" fill="${s < 0 ? hose : hoseT}"/><path d="M${x(24)} 264L${x(43)} 262L${x(37)} 346L${x(26)} 346Z" fill="${s < 0 ? idtHell(hose, .1) : idtTief(hoseT, .3)}" opacity=".55"/><path d="M${x(5)} 344L${x(38)} 344C${x(45)} 349 ${x(46)} 357 ${x(44)} 361L${x(5)} 361Z" fill="${s < 0 ? schuh : idtTief(schuh, .3)}"/><path d="M${x(5)} 357.5L${x(45)} 357.5" stroke="#8A6A48" stroke-width="1.6" opacity=".55"/>`; };
  const muster = idtMuster(f, idtZufall('muster' + f.farbe));
  let extra = '';
  if (f.kleidung === 'shirt') extra = `<path d="M84 155C88 168 112 168 116 155L112 154C108 162 92 162 88 154Z" fill="${tt}" opacity=".75"/>`;
  if (f.kleidung === 'hoodie') extra = `<path d="M72 160C74 148 86 146 100 150C114 146 126 148 128 160C126 176 112 182 100 183C88 182 74 176 72 160Z" fill="${h}"/><path d="M100 150C114 146 126 148 128 160C126 176 112 182 100 183Z" fill="${t}" opacity=".7"/><path d="M82 157C86 167 114 167 118 157C112 152 88 152 82 157Z" fill="${tt}"/>
    <path d="M90 180L88.5 204M110 180L111.5 201" stroke="${idtHell(c, .55)}" stroke-width="2.4" stroke-linecap="round"/><path d="M72 226L128 226L134 252L66 252Z" fill="${t}" opacity=".55"/><path d="M72 226L128 226" stroke="${tt}" stroke-width="1.8"/>`;
  if (f.kleidung === 'hemd') extra = `<path d="M100 168L100 265" stroke="${tt}" stroke-width="1.8"/><path d="M94 168L94 265" stroke="${h}" stroke-width="1" opacity=".7"/><path d="M86 153L100 170L82 179L74 160Z" fill="${h}"/><path d="M114 153L100 170L118 179L126 160Z" fill="${idtHell(c, .06)}"/><path d="M86 153L100 170L114 153L108 152L100 160L92 152Z" fill="${tt}"/>${[186, 207, 228, 249].map(y => `<circle cx="97" cy="${y}" r="2.3" fill="${idtHell(c, .6)}"/>`).join('')}<path d="M113 194L131 193L130 211L114 212Z" fill="${tt}" opacity=".32"/>`;
  if (f.kleidung === 'pulli') extra = `<path d="M82 156C82 147 90 146 100 147C110 146 118 147 118 156C116 166 84 166 82 156Z" fill="${h}"/><path d="M87 154C92 159 108 159 113 154C108 150 92 150 87 154Z" fill="${tt}"/>${idtKerben([[86, 152, 87, 162, 0], [93, 157, 94, 164, 0], [100, 158, 100, 165, 0], [107, 157, 106, 164, 0], [114, 152, 113, 162, 0]], tt, 1.4, .5)}
    <path d="M57 254L143 254L144 266L56 266Z" fill="${t}" opacity=".6"/>${idtKerben([64, 73, 82, 91, 100, 109, 118, 127, 136].map(x => [x, 255, x, 265, 0]), tt, 1.6, .5)}
    ${idtKerben([190, 206, 222, 238].flatMap((y, r) => [66, 78, 90, 102, 114, 126].map(x => [x + (r % 2) * 5, y, x + 5 + (r % 2) * 5, y + 5, 0])), tt, 1.5, .32)}`;
  if (f.kleidung === 'jacke') extra = `<path d="M86 154L114 154L116 266L84 266Z" fill="${idtHell(idtLack('#CDBF9F'), .1)}"/><path d="M102 156L114 154L116 266L103 266Z" fill="#6B5637" opacity=".28"/><path d="M88 153C92 163 108 163 112 153" fill="none" stroke="#6B5637" stroke-width="2.2" opacity=".6"/><path d="M85 152L70 160L78 184L88 194L85 266L82 266L80 200Z" fill="${h}"/><path d="M115 152L130 160L122 184L112 194L115 266L118 266L120 200Z" fill="${tt}"/><path d="M62 226L78 223M122 223L138 226" stroke="${tt}" stroke-width="2.2" stroke-linecap="round"/>`;
  if (f.extra === 'kette') extra += `<path d="M82 160C84 184 94 193 100 194C106 193 116 184 118 160" fill="none" stroke="#B08A3A" stroke-width="3" stroke-dasharray="1 4.2" stroke-linecap="round"/><path d="M100 192L106 200L100 209L94 200Z" fill="#B08A3A"/><path d="M100 192L106 200L100 209Z" fill="#6F5320"/>`;
  return `<ellipse cx="100" cy="366" rx="66" ry="10" fill="#7A5733"/><path d="M34 360L34 366A66 10 0 0 0 166 366L166 360Z" fill="#8E673E"/><ellipse cx="100" cy="360" rx="66" ry="10" fill="${holz}"/><ellipse cx="100" cy="360" rx="48" ry="6.5" fill="none" stroke="#7A5733" stroke-width="1" opacity=".45"/><ellipse cx="103" cy="360.5" rx="27" ry="3.4" fill="none" stroke="#7A5733" stroke-width="1" opacity=".45"/>
    ${bein(-1)}${bein(1)}<path d="M96.5 262L103.5 262L101 276L99 276Z" fill="#17100C" opacity=".6"/>
    <path d="M87 128L113 128L115 160C108 165 92 165 85 160Z" fill="${hautT}"/><path d="M87 134L113 134L114 146C106 151 94 151 86 146Z" fill="${idtTief(haut, .42)}" opacity=".7"/>
    ${arm(-1)}${arm(1)}${muster ? `<g clip-path="url(#${id}a)">${muster}<path d="M138 150L175 150L175 260L138 260Z" fill="${tt}" opacity=".34"/></g>` : ''}<path d="${rumpf}" fill="${c}"/>
    <g clip-path="url(#${id}s)">${muster}<path d="M122 154L152 160L152 268L126 268L130 214Z" fill="${t}" opacity=".62"/><path d="M48 176L64 164L70 214L62 268L46 268Z" fill="${h}" opacity=".34"/><path d="M56 246L98 254L144 244L146 268L54 268Z" fill="${t}" opacity=".3"/></g><g clip-path="url(#${id}r)">${extra}
      <path clip-path="url(#${id}s)" d="${idtMaser(z, 48, 154, 104, 114, 15)}" fill="none" stroke="${tt}" stroke-width=".9" opacity=".3"/>
      <path d="M50 178l5 -7l3 5l-4 8zM146 196l5 -3l0 12l-4 -3zM55 258l5 3l-2 6l-6 0z" fill="${holz}" opacity=".75"/></g>
    <path d="${idtMaser(z, 66, 268, 24, 74, 3)}${idtMaser(z, 111, 268, 22, 74, 3)}" fill="none" stroke="#120C08" stroke-width=".9" opacity=".3"/>`;
}

let idtSvgNr = 0;
/** Die Figur als SVG.
 *  maske: eine zweite Figur. Dann steckt `figur` in deren Kleidern und traegt deren Gesicht als
 *         Maske davor - Klasse .idf-maske, styles.css laesst sie bei der Aufloesung fallen.
 *  nur:   'kopf' schneidet auf Kopf und Schultern zu (Listen, Editor).
 *  id:    fester Name fuer die Schnittmasken. Zwei gleiche im Dokument nur, wenn die Figur gleich ist;
 *         ohne Angabe wird gezaehlt.
 *  @param {any} figur @param {{maske?:any,nur?:string,id?:string}} [o] @returns {string} */
function idtFigurSvg(figur, o){
  const w = o || {}, f = idtFigurSauber(figur), m = w.maske ? idtFigurSauber(w.maske) : null, id = 'idf' + (w.id || ++idtSvgNr) + '_';
  const kopf = idtKopfSvg(f, id), masks = m ? idtKopfSvg(m, id + 'm') : null, koerper = idtKoerperSvg(m || f, id);
  /** @param {IdtFigur} g @param {string} i */
  const schnitt = (g, i) => `<clipPath id="${i}k"><path d="${IDT_KOPF[g.kopf].d}"/></clipPath><clipPath id="${i}h"><path d="M40 66L160 66L160 210L40 210Z"/></clipPath>`;
  return `<svg class="idf" viewBox="${w.nur === 'kopf' ? '30 10 140 176' : '30 6 140 372'}" aria-hidden="true"><defs>${schnitt(f, id)}${m ? schnitt(m, id + 'm') : ''}<clipPath id="${id}a"><path d="${idtAermel((m || f).kleidung === 'shirt')}"/></clipPath><clipPath id="${id}s"><path d="M85 155L115 155C134 157 147 164 150 180L144 266L56 266L50 180C53 164 66 157 85 155Z"/></clipPath><clipPath id="${id}r"><path d="M85 155L115 155C134 157 147 164 150 180L144 266L56 266L50 180C53 164 66 157 85 155ZM72 145L128 145L128 160L72 160Z"/></clipPath></defs>
    ${m && masks ? `<g class="idf-perueck">${masks.hinten}</g><g class="idf-echt">${kopf.hinten}</g>` : kopf.hinten}${koerper}
    <g class="idf-kopf">${m ? `<g class="idf-echt">${kopf.vorn}</g>` : kopf.vorn}</g>${masks ? `<g class="idf-maske">${masks.vorn}</g>` : ''}</svg>`;
}
/** Eine Hand, die von hinten ueber eine Tafelkante greift. @param {any} figur @param {boolean} rechts */
function idtHandSvg(figur, rechts){
  const f = idtFigurSauber(figur), c = idtLack(f.haut), t = idtTief(c, .22), tt = idtTief(c, .45);
  return `<svg viewBox="0 0 60 44" aria-hidden="true"><g${rechts ? ' transform="translate(60 0) scale(-1 1)"' : ''}><path d="M8 16C10 5 24 2 36 4C48 5 54 11 53 20L52 30C51 37 44 38 42 32C41 40 32 41 30 34C28 41 20 40 19 33C15 37 8 34 8 26Z" fill="${rechts ? t : c}"/><path d="M19 32L20 16M30 33L31 15M42 31L41 15" stroke="${tt}" stroke-width="1.8" stroke-linecap="round" opacity=".7"/><path d="M10 12C18 6 40 5 51 13C40 10 20 10 10 12Z" fill="${idtHell(c, .25)}" opacity=".5"/></g></svg>`;
}
