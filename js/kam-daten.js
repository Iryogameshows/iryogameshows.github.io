// @ts-check
/* ═══ KAMERA AN!: DINGE, ZIMMER, SPRACHE ════════════════════════════════════
   Was in den Zimmern stehen kann, was es zaehlt, wie es im Satz heisst - und das Rechnen mit einem
   Zimmer. Diese Datei laden Host UND Handy (buzzer/index.html): die Zahl „Wenn jetzt Kamera an"
   rechnet das Handy selbst, und zwei Fassungen derselben Rechnung liefen auseinander. Deshalb
   steht hier nichts, was die Hostseite braucht (core.js).

   Bilder: Mass und Platz kommen aus KAMERA_ZIMMER / KAMERA_DINGE (vendor/kamera/kamera.js, gebaut mit
   tools/puppenhaus/handybilder.cjs). Fehlt die Datei, zeigt die Seite Name und Farbflaeche mit den Massen von hier.

   Jedes Ding gehoert zu einer Sorte, und die Sorte ist seine Farbe im Weichzeichner. In jeder Sorte
   ist Schoenes und Peinliches: der goldene Fleck kann der Pokal sein oder das Heu. Das Handy erfaehrt
   von fremden Zimmern nur die Sorte, nie das Ding.
   ════════════════════════════════════════════════════════════════════════ */

const KAM_PLAETZE = 8;            // so viele Dinge passen in ein Zimmer
const KAM_HOF = 120;              // Ziege und Heu zusammen
const KAM_BEST = 50, KAM_TUER = 20, KAM_FINGER = -20;
const KAM_RUF_GUT = 100, KAM_RUF_SCHLECHT = -50;

/** farbe: der Fleck, solange der Filter an ist.
 *  @type {Record<string,{name:string,alles:string,farbe:string,dunkel:string}>} */
const KAM_SORTEN = {
  weiss:  { name: 'Weiß',    alles: 'alles Weiße',    farbe: '#DDD8CC', dunkel: '#A9A392' },
  gold:   { name: 'Gold',    alles: 'alles Goldene',  farbe: '#C99A3B', dunkel: '#8A6420' },
  blau:   { name: 'Blau',    alles: 'alles Blaue',    farbe: '#3F7FA6', dunkel: '#24506E' },
  gruen:  { name: 'Grün',    alles: 'alles Grüne',    farbe: '#4F7F4B', dunkel: '#2E512D' },
  dunkel: { name: 'Schwarz', alles: 'alles Schwarze', farbe: '#3A3733', dunkel: '#1D1B19' },
  rot:    { name: 'Rotbraun', alles: 'alles Rotbraune', farbe: '#9A4632', dunkel: '#5E2A1E' },
};
/** g: Geschlecht fuer den Satz (m, f, n, p = Mehrzahl). b/h: Breite und Hoehe als Anteil der Bildhoehe.
 *  @type {Record<string,{name:string,g:'m'|'f'|'n'|'p',wert:number,sorte:string,b:number,h:number}>} */
const KAM_DINGE = {
  diplom:      { name: 'Diplom', g: 'n', wert: 40, sorte: 'weiss', b: .20, h: .26 },
  fluegel:     { name: 'Flügel', g: 'm', wert: 60, sorte: 'dunkel', b: .50, h: .38 },
  espresso:    { name: 'Espressomaschine', g: 'f', wert: 60, sorte: 'dunkel', b: .26, h: .28 },
  pokal:       { name: 'Pokal', g: 'm', wert: 60, sorte: 'gold', b: .18, h: .30 },
  torte:       { name: 'Torte', g: 'f', wert: 40, sorte: 'weiss', b: .24, h: .32 },
  buecherwand: { name: 'Bücherwand', g: 'f', wert: 60, sorte: 'rot', b: .40, h: .52 },
  aquarium:    { name: 'Aquarium', g: 'n', wert: 40, sorte: 'blau', b: .40, h: .32 },
  palme:       { name: 'Palme', g: 'f', wert: 40, sorte: 'gruen', b: .32, h: .52 },
  gemaelde:    { name: 'Gemälde', g: 'n', wert: 40, sorte: 'gold', b: .36, h: .34 },
  waesche:     { name: 'Wäscheberg', g: 'm', wert: -40, sorte: 'weiss', b: .40, h: .30 },
  solarium:    { name: 'Solarium', g: 'n', wert: -60, sorte: 'blau', b: .54, h: .30 },
  ziege:       { name: 'Ziege', g: 'f', wert: -60, sorte: 'weiss', b: .36, h: .36 },
  dixiklo:     { name: 'Dixi-Klo', g: 'n', wert: -100, sorte: 'gruen', b: .28, h: .56 },
  whirlpool:   { name: 'Whirlpool', g: 'm', wert: -100, sorte: 'blau', b: .52, h: .30 },
  bierkaesten: { name: 'Bierkästen', g: 'p', wert: -40, sorte: 'gruen', b: .30, h: .34 },
  dartscheibe: { name: 'Dartscheibe', g: 'f', wert: -60, sorte: 'rot', b: .28, h: .34 },
  luftmatratze: { name: 'Luftmatratze', g: 'f', wert: -40, sorte: 'blau', b: .48, h: .22 },
  muellsaecke: { name: 'Müllsäcke', g: 'p', wert: -60, sorte: 'dunkel', b: .38, h: .30 },
  heimtrainer: { name: 'Heimtrainer', g: 'm', wert: -40, sorte: 'dunkel', b: .34, h: .40 },
  gartenzwerge: { name: 'Gartenzwerge', g: 'p', wert: -40, sorte: 'rot', b: .34, h: .28 },
  schaufensterpuppe: { name: 'Schaufensterpuppe', g: 'f', wert: -60, sorte: 'rot', b: .20, h: .56 },
  kuehlschrank: { name: 'Kühlschrank', g: 'm', wert: -40, sorte: 'weiss', b: .26, h: .54 },
  katzenklo:   { name: 'Katzenklo', g: 'n', wert: -60, sorte: 'weiss', b: .32, h: .20 },
  heu:         { name: 'Heu', g: 'n', wert: -40, sorte: 'gold', b: .36, h: .28 },
};
/** Fusspunkt je Platz in Anteilen des Bilds, m = Groesse, ebene = Reihenfolge von hinten. */
const KAM_STANDORTE = [[.13, .66, .8, 0], [.37, .63, .78, 0], [.62, .63, .78, 0], [.87, .66, .8, 0], [.13, .96, 1.05, 1], [.38, .97, 1.05, 1], [.64, .97, 1.05, 1], [.88, .96, 1.05, 1]].map(([x, y, m, ebene]) => ({ x, y, m, ebene }));
/** wo: „in der Küche". wand/boden: Farbflaeche, solange das Bild fehlt.
 *  @type {Record<string,{name:string,wo:string,wand:string,boden:string}>} */
const KAM_ZIMMER = {
  arbeitszimmer: { name: 'Arbeitszimmer', wo: 'im Arbeitszimmer', wand: '#B9AE98', boden: '#6B5238' },
  schlafzimmer:  { name: 'Schlafzimmer', wo: 'im Schlafzimmer', wand: '#A79AA0', boden: '#5D4B48' },
  kueche:        { name: 'Küche', wo: 'in der Küche', wand: '#C6BC8E', boden: '#7E7460' },
  keller:        { name: 'Keller', wo: 'im Keller', wand: '#8E8C86', boden: '#54514C' },
  wintergarten:  { name: 'Wintergarten', wo: 'im Wintergarten', wand: '#A9B7A2', boden: '#8A6A4C' },
  kinderzimmer:  { name: 'Kinderzimmer', wo: 'im Kinderzimmer', wand: '#C2A98B', boden: '#7A5F47' },
  dachboden:     { name: 'Dachboden', wo: 'auf dem Dachboden', wand: '#8D7355', boden: '#5B4531' },
  wohnwagen:     { name: 'Wohnwagen', wo: 'im Wohnwagen', wand: '#B79C73', boden: '#6A4F3D' },
};
/** @type {Record<string,{name:string,farbe:string,rand:string}>} */
const KAM_AERMEL = {
  bademantel:     { name: 'Bademantel', farbe: '#C9BDA8', rand: '#A3937A' },
  karohemd:       { name: 'Karohemd', farbe: '#8F3B2E', rand: '#5C231B' },
  skihandschuh:   { name: 'Skihandschuh', farbe: '#2F4E63', rand: '#1C3140' },
  gummihandschuh: { name: 'Gummihandschuh', farbe: '#D0A63C', rand: '#97741F' },
  pullover:       { name: 'Pullover', farbe: '#5B6E4C', rand: '#3C4A31' },
  ofenhandschuh:  { name: 'Ofenhandschuh', farbe: '#A2664A', rand: '#6E4230' },
};

/* ── Bilder und Masse ──────────────────────────────────────────────────── */

/** @returns {any} */
function kamKamera(art){
  // @ts-ignore: kommt aus vendor/kamera/kamera.js und darf fehlen
  if (art === 'ding') return typeof KAMERA_DINGE === 'object' ? KAMERA_DINGE : null;
  // @ts-ignore
  if (art === 'aermel') return typeof KAMERA_AERMEL === 'object' ? KAMERA_AERMEL : null;
  // @ts-ignore
  return typeof KAMERA_ZIMMER === 'object' ? KAMERA_ZIMMER : null;
}
/** Pfad ab der Wurzel der Seite, '' = kein Bild da. @param {'ding'|'zimmer'|'aermel'} art @param {string} id @param {boolean} [klein] */
function kamBildpfad(art, id, klein){
  const l = kamKamera(art), e = l && l[art === 'aermel' ? id.split('-')[0] : id];   // Aermel heissen „karohemd-schieben"
  if (!e) return '';
  if (art === 'aermel') return `vendor/kamera/aermel-${id}${klein ? '-klein' : ''}.webp`;
  return (klein && e.klein) || e.bild || `vendor/kamera/${art === 'ding' ? '' : art + '-'}${id}${klein ? '-klein' : ''}.webp`;
}
/** @param {string} zimmer @param {number} i @returns {{x:number,y:number,m:number,ebene:number}} */
function kamStandort(zimmer, i){
  const l = kamKamera('zimmer'), p = l && l[zimmer] && l[zimmer].plaetze && l[zimmer].plaetze[i];
  if (!p) return KAM_STANDORTE[i] || KAM_STANDORTE[0];
  return { x: p.x > 2 ? p.x / 1280 : p.x, y: p.y > 2 ? p.y / 720 : p.y, m: p.m || 1, ebene: p.ebene || 0 };
}
/* ── Aufstellen ────────────────────────────────────────────────────────────
   Jedes Ding steht dort, wo es in einem echten Zimmer stuende: Bilder haengen, die Espressomaschine steht auf der Kuechenzeile, der
   Fluegel an der Wand, die Ziege frei (David, 26.12.2026: „wie die Gegenstaende in den Raeumen stehen/liegen gefaellt mir nicht").
   Beamer und Handy rechnen mit derselben Funktion. Alle Angaben sind Anteile des Zimmerbilds, abgelesen an vendor/kamera/zimmer-*-frei.webp. */
/** art, Hoehe bei Groesse 1 (Anteil der Bildhoehe), Breite zu Hoehe @type {Record<string,[string,number,number]>} */
const KAM_STELLART = {
  diplom: ['wand', .36, 1.3], gemaelde: ['wand', .46, 1.3], dartscheibe: ['wand', .42, 1],
  espresso: ['tisch', .32, .85], torte: ['tisch', .36, .95], pokal: ['tisch', .38, 1.05],
  buecherwand: ['hinten', .78, .75], kuehlschrank: ['hinten', .76, .5], dixiklo: ['hinten', .92, .5], fluegel: ['hinten', .52, 1.3], solarium: ['hinten', .36, 1.9], aquarium: ['hinten', .50, 1.1], bierkaesten: ['boden', .36, .75], schaufensterpuppe: ['hinten', .74, .35], palme: ['hinten', .66, .95],
  ziege: ['boden', .53, 1.05], heu: ['boden', .30, 1.35], whirlpool: ['boden', .22, 1.9], muellsaecke: ['boden', .32, 1.35], katzenklo: ['boden', .16, 2], waesche: ['boden', .27, 1.4], gartenzwerge: ['boden', .30, 1.2], luftmatratze: ['boden', .13, 3.4], heimtrainer: ['boden', .52, .9],
};
/** tisch = Flaechen [x, Oberkante y, Groesse], wand = freie Stellen [x, Mitte y], sperr = was am Boden schon steht [x0, x1, y unten]
    @type {Record<string,{tisch:number[][],wand:number[][],sperr:number[][]}>} */
const KAM_FLAECHEN = {
  kueche: { tisch: [[.19, .406, .56], [.80, .406, .56], [.27, .406, .56], [.725, .406, .56]], wand: [[.163, .16]], sperr: [] },
  arbeitszimmer: { tisch: [[.715, .435, .58], [.235, .412, .54], [.33, .412, .54]], wand: [[.655, .285]], sperr: [[.06, .15, .70], [.85, .91, .66]] },
  keller: { tisch: [[.648, .532, .60]], wand: [[.69, .265]], sperr: [] },
  wohnwagen: { tisch: [[.735, .468, .60], [.23, .395, .52], [.79, .395, .52]], wand: [], sperr: [] },
  wintergarten: { tisch: [[.728, .528, .62], [.29, .472, .52], [.655, .472, .52]], wand: [], sperr: [[.05, .20, .66], [.76, .93, .66]] },
  kinderzimmer: { tisch: [[.765, .375, .56]], wand: [], sperr: [[.03, .40, .69]] },
  dachboden: { tisch: [[.205, .497, .60], [.29, .497, .60], [.745, .502, .60]], wand: [[.27, .30], [.735, .30]], sperr: [[.0, .14, .72], [.85, 1, .72]] },
  schlafzimmer: { tisch: [], wand: [[.175, .24]], sperr: [] },
};
/** Wo stehen diese Dinge? @param {string} zimmer @param {{nr:number,id:string,platz:number}[]} dinge
    @param {{breit?:number, fest?:Record<string,any>|null}} [o] breit = sichtbarer Anteil der Bildbreite (Beamer schneidet seitlich ab), fest = bleibt stehen
    @returns {Record<string,{x:number,y:number,m:number,ebene:number,art:string,tisch:boolean}>} x, y = Fusspunkt, m = Groesse */
function kamEinrichten(zimmer, dinge, o){
  const Z = KAM_FLAECHEN[zimmer] || KAM_FLAECHEN.arbeitszimmer, halb = ((o && o.breit) || 1) / 2, fest = (o && o.fest) || {}, RANG = { hinten: 0, wand: 1, tisch: 2, boden: 3 };
  /** @type {Record<string,any>} */ const aus = {}; /** @type {number[][]} */ const belegt = [];
  const tiefe = (/** @type {number} */ y) => (3.81 - (1 - y) * 4.3) / 3.56, art = (/** @type {string} */ id) => KAM_STELLART[id] || ['boden', .3, 1];
  const feld = (/** @type {string} */ id, /** @type {any} */ p) => { const [, h, b] = art(id), H = h * p.m, B = h * b * p.m * 9 / 16, u = p.tisch ? .27 * p.m : 0; return [p.x - B / 2, p.x + B / 2, p.y - H - u, p.y]; };
  const deckt = (/** @type {number[]} */ a, /** @type {number[]} */ b) => Math.max(0, Math.min(a[1], b[1]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[2], b[2]));
  for (const d of dinge) if (fest[d.nr]) { aus[d.nr] = fest[d.nr]; belegt.push(feld(d.id, fest[d.nr])); }
  const L = dinge.filter(d => !fest[d.nr]).sort((a, b) => /** @type {any} */ (RANG)[art(a.id)[0]] - /** @type {any} */ (RANG)[art(b.id)[0]] || a.platz - b.platz || a.nr - b.nr);
  for (const d of L) {
    const [A, h] = art(d.id), wunsch = [.14, .30, .70, .86, .14, .28, .72, .86][d.platz] || .2; /** @type {any[]} */ const K = [];
    const reihe = (/** @type {number} */ y, /** @type {number} */ malus, /** @type {boolean} */ tisch) => { for (let x = .06; x < .945; x += .02) K.push({ x: +x.toFixed(3), y, m: +tiefe(y).toFixed(3), malus, tisch }); };
    if (A === 'wand') { for (const [x, y] of Z.wand) K.push({ x, y: y + h * .27, m: .54, malus: 0, tisch: false, haengt: true }); reihe(.665, .012, false); }
    else if (A === 'tisch') { for (const [x, y, m] of Z.tisch) K.push({ x, y, m, malus: 0, tisch: false, steht: true }); reihe(.72, .02, true); }
    else if (A === 'hinten') { reihe(.70, 0, false); reihe(.76, .006, false); }
    else { reihe(.75, .002, false); reihe(.80, 0, false); reihe(.85, .002, false); }
    let best = K[0], bk = 1e9;
    for (const p of K) { const f = feld(d.id, p); let k = p.malus + Math.abs(p.x - wunsch) * .012; k += 3 * deckt(f, [.345, .655, .08, .93]); for (const q of belegt) k += 4 * deckt(f, q); if (!p.steht && !p.haengt) for (const [a, b, u] of Z.sperr) if (p.y > u - .06 && p.y < u + .08) k += 2 * deckt(f, [a, b, u - .2, u]); k += 2 * Math.max(0, .5 - halb + .008 - f[0]) + 2 * Math.max(0, f[1] - (.5 + halb - .008)); if (k < bk) { bk = k; best = p; } }
    aus[d.nr] = { x: best.x, y: best.y, m: best.m, ebene: best.y < .77 ? 0 : 1, art: best.haengt ? 'wand' : best.steht ? 'tisch' : A === 'wand' ? 'lehnt' : 'boden', tisch: !!best.tisch }; belegt.push(feld(d.id, aus[d.nr]));
  }
  return aus;
}
/** Breite und Hoehe als Anteil der Bildhoehe. @param {string} id */
function kamMass(id){
  const l = kamKamera('ding'), e = (l && l[id]) || {}, d = KAM_DINGE[id] || { b: .3, h: .3 };
  return { b: e.b > 0 && e.b < 2 ? e.b : d.b, h: e.h > 0 && e.h < 2 ? e.h : d.h };
}

/* ── Sprache ───────────────────────────────────────────────────────────── */

/** @param {string} id */
function kamDing(id){ return KAM_DINGE[id] || { name: '?', g: 'n', wert: 0, sorte: 'weiss', b: .3, h: .3 }; }
/** „die Ziege", „den Pokal". @param {string} id @param {'wer'|'wen'} [fall] */
function kamDie(id, fall){ const d = kamDing(id); return (d.g === 'm' ? (fall === 'wer' ? 'der ' : 'den ') : d.g === 'n' ? 'das ' : 'die ') + d.name; }
/** „eine Ziege", „einen Pokal", „Müllsäcke". @param {string} id @param {'wer'|'wen'} [fall] */
function kamEin(id, fall){ const d = kamDing(id); return (d.g === 'p' ? '' : d.g === 'm' ? (fall === 'wer' ? 'ein ' : 'einen ') : d.g === 'n' ? 'ein ' : 'eine ') + d.name; }
/** „deine Ziege", „deinen Pokal". @param {string} id @param {string} [wort] dein, sein … */
function kamDein(id, wort){ const d = kamDing(id); return (wort || 'dein') + (d.g === 'm' ? 'en ' : d.g === 'n' ? ' ' : 'e ') + d.name; }
/** „mit dem Whirlpool", so redet der Chef die Leute an. @param {string} id */
function kamMitDem(id){ const d = kamDing(id); return (d.g === 'p' ? 'den ' : d.g === 'f' ? 'der ' : 'dem ') + d.name + (d.g === 'p' && !/n$/.test(d.name) ? 'n' : ''); }
/** „1 Ziege". Mehrzahlwoerter ohne Zahl. @param {string} id */
function kamStueck(id){ const d = kamDing(id); return (d.g === 'p' ? '' : '1 ') + d.name; }
/** „Rolfs", „Hans’". @param {string} name */
function kamVon(name){ return name + (/[sßxz]$/i.test(name) ? '’' : 's'); }
/** „+40", „−20", „0". @param {number} n */
function kamZahl(n){ return n > 0 ? '+' + n : n < 0 ? '−' + -n : '0'; }

/* ── Rechnen ───────────────────────────────────────────────────────────── */

/** Was zaehlt ein Zimmer, wenn jetzt die Kamera angeht? Jede Ziege braucht ein eigenes Heu; eine ohne frisst das
 *  beste Schoene, die naechste das naechstbeste.
 *  @param {{id:string,w:number}[]} dinge w = was das Ding in dieser Runde zaehlt @param {boolean} kombi ab Runde drei
 *  @returns {{wert:number,hof:number,gefressen:number[]}} gefressen: Stellen in der Liste */
function kamWert(dinge, kombi){
  let wert = dinge.reduce((s, d) => s + d.w, 0);
  /** @type {number[]} */ const gefressen = [];
  if (!kombi) return { wert, hof: 0, gefressen };
  const z = dinge.filter(d => d.id === 'ziege'), h = dinge.filter(d => d.id === 'heu'), hof = Math.min(z.length, h.length);
  for (let i = 0; i < hof; i++) wert += KAM_HOF - z[i].w - h[i].w;
  const gut = dinge.map((d, i) => i).filter(i => dinge[i].w > 0 && dinge[i].id !== 'ziege' && dinge[i].id !== 'heu').sort((a, b) => dinge[b].w - dinge[a].w);
  for (let i = hof; i < z.length && gut.length; i++){ const x = /** @type {number} */ (gut.shift()); gefressen.push(x); wert -= dinge[x].w; }
  return { wert, hof, gefressen };
}

/* ── Das Brett ─────────────────────────────────────────────────────────── */

/** @type {Record<string,string>} */
const KAM_GEGEN = { links: 'rechts', rechts: 'links', oben: 'unten', unten: 'oben' };
/** @param {number} n Zahl der Kacheln, immer gerade */
function kamBrett(n){ return { spalten: Math.max(2, Math.ceil(n / 2)), zeilen: 2 }; }
/** Wer liegt neben Platz p? Links raus kommt rechts wieder rein. Bei zwei Spalten ist der linke auch der rechte Nachbar:
 *  dann zaehlt nur die Seite, auf der er wirklich zu sehen ist. @param {number} p @param {number} spalten
 *  @returns {Record<string,number>} Richtung → Platz */
function kamNachbarn(p, spalten){
  const x = p % spalten, y = Math.floor(p / spalten);
  /** @type {Record<string,number>} */ const l = {};
  if (spalten > 2 || x === 1) l.links = y * spalten + (x + spalten - 1) % spalten;
  if (spalten > 2 || x === 0) l.rechts = y * spalten + (x + 1) % spalten;
  if (y === 0) l.unten = spalten + x; else l.oben = x;
  return l;
}
