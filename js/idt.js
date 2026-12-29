// @ts-check
/* ═══ IDENTITAETER ══════════════════════════════════════════════════════════
   Zwei Figuren behaupten, Kai zu sein. Eine Antwort hat Kai geschrieben, die andere
   ein Mitspieler, der ihn nachmacht. Der Zeuge muss den Echten erkennen, alle
   Unbeteiligten tippen mit. Danach faellt beim Faelscher die Maske.

   Warum so:
   - Alle schreiben gleichzeitig, gespielt wird nacheinander: niemand sitzt herum, und
     auf der Buehne kommt Schlag auf Schlag ein Fall.
   - Jeder ist je Runde genau einmal Zeuge, einmal Ziel, einmal Faelscher. Die Rollen
     entstehen aus einer gemischten Reihe mit zwei verschiedenen Schrittweiten - damit
     sind die drei Leute eines Falls immer verschieden, ohne Probieren (idtVerteilen).
     Verworfen: Rollen wuerfeln und bei Kollision neu, das endet zu dritt oft nie.
   - Der Code zaehlt, der Host moderiert. Eingesammelt wird von selbst, sobald alle fertig
     sind oder die Zeit um ist; der Goldknopf geht immer und macht dasselbe frueher.
   - Kein Verrat vor der Aufloesung: data-spiel und buzzer/idt/kopf sagen nie, wer echt
     ist. Auch die Zahl der Tipper nicht - bei „beide falsch" tippt einer weniger mit, die
     Anzeige zaehlt deshalb einen Geist (idtTippStand).
   - Nach der letzten Runde kommt der Ringtausch (js/idt-ring.js), davor steht der Punktestand zum
     letzten Mal da. Ist er abgeschaltet, geht es ohne Rundenstand gleich zur Siegerehrung: sonst
     waere sie keine Ueberraschung mehr (gleiche Regel wie bei der Jury).
   - Die Rundenarten liegen im Spielstand (arten), nicht nur in idtArten: ein Stand von gestern spielt
     zu Ende, wie er angefangen hat, auch wenn heute anders verteilt wird.

   Das Publikum sieht die Buehne in 3D (mainscreen/idt.js), gesteuert ueber data-spiel an
   #idt-buehne. Die CSS-Buehne hier zeigt das Hauptfenster und ist der Rueckfall.
   ════════════════════════════════════════════════════════════════════════ */

const IDT_MIN = 3, IDT_MAX = 10;
const IDT_MAX_FRAGE = 120, IDT_MAX_ANTWORT = 160;
const IDT_ZEUGE = 3, IDT_ECHT = 2, IDT_FAELSCHER = 3, IDT_TIPP = 1;   // Punkte, in der Runde „doppelt" zweifach
const IDT_SCHWEIGEN = '… (verlegenes Schweigen)';
const IDT_ZENSIERT = '▇▇▇▇▇ (vom Host zensiert)';
const IDT_KNAPP = 10;          // ab hier rot und mit Tick
/** Zeittafel der Aufloesung in Sekunden, dieselbe wie in styles.css (.p-aufloesung) und am Beamer. */
const IDT_TAFEL = { wahl: 1.6, maske: 3, name: 4.2, punkte: 5.2 };
/** Wie der Faelscher auf der 3D-Buehne sein Gesicht verliert, und um wie viele Sekunden Name und Punkte dann
 *  spaeter kommen. Der Host wuerfelt die Art, damit Handys und Leinwand dieselbe Dauer kennen; die Buehne rechnet
 *  ihre Zeiten selbst, tools/shots/idt3d.js vergleicht beide. @type {Record<string,number>} */
const IDT_ENTHUELLUNG = { ribbeln: 1.1, abziehen: .25, klemmt: .75, niesen: 0, licht: 0 };
/** Sekunde, in der ein Platz geehrt wird, der Sieger zuerst. Je nach Zahl der Stufen. */
const IDT_EHRUNG = [[1.4], [4.4, 1.4], [7.4, 4.4, 1.4]];
/** @type {Record<string,{titel:string,text:string}>} */
const IDT_REGELN = {
  normal: { titel: 'Freie Aussage', text: 'Einer ist echt, einer macht ihn nach. Der Zeuge muss den Echten finden.' },
  wort:   { titel: 'Das Pflichtwort', text: 'Dieses Wort muss in jede Antwort, echt oder gefälscht:' },
  doppelt: { titel: 'Doppelt gelogen', text: 'Jetzt können auch beide falsch sein. Und alle Punkte zählen doppelt.' },
};

/** @typedef {{uid:string,label:string,name:string,avatar:any,color:any,key:string|null,figur:any,score:number}} IdtSpieler */
/** unter: wer den Text auf Platz 1/2 geschrieben hat, null = das Ziel selbst.
 *  @typedef {{ziel:string,frager:string,unter:(string|null)[],echt:number,ids:string[],frage:string,texte:string[],zensiert:boolean[],
 *             wahl:number|null,tipps:Record<string,number>,punkte:{uid:string,plus:number}[],gespielt:boolean,weg:boolean,art?:string}} IdtFall */
/** @typedef {{id:string,uid:string,fall:number,platz:number,rolle:'echt'|'falsch'}} IdtAufgabe */

let idtData = { fragen: IDT_FRAGEN.slice(), woerter: IDT_WOERTER.slice(), ring: IDT_RINGFRAGEN.slice() };

/** @type {any} */
let idtState = {
  active: false, players: [], runden: 3, arten: ['normal', 'wort', 'doppelt'], mitFinale: true, zeiten: { fragen: 60, antworten: 120, tippen: 30, ringschreiben: 90, ringzuordnen: 120 },
  /* film → intro → regel → fragen → antworten → fall (frage → antworten → aufloesung, je Fall)
     → stand → regel … → ring (Schritte in js/idt-ring.js) → ehrung → highlight (je Karte) → done */
  phase: 'intro', start: 0, filmStart: 0, runde: 0,
  /** @type {any} */ ring: null, ringFragen: [], ringPos: 0,
  /** @type {{key:string,dauer:number}|null} */ ansage: null,
  wort: '', woerter: [], wortPos: 0, fragen: [], fragePos: 0,
  /** @type {IdtFall[]} */ faelle: [], nr: 0, schritt: 'frage',
  vorschlaege: {}, round: 0, eingaben: {}, hostEin: {}, paare: {}, pause: {}, dabei: [],
  vorher: {}, archiv: [], highlights: [], hl: 0, geist: 0, halt: false, letzteArten: [],
  zeitEnde: 0, timerInt: null, timeUp: false, bericht: '',
};

/* ── Regeln als reine Rechnung (tools/shots/idt.js prueft sie zehntausendfach) ── */

/** Welche Sonderregel hat welche Runde? Das Finale zaehlt nicht mit. @param {number} runden @returns {string[]} */
function idtArten(runden){ return ['normal', 'wort', 'doppelt', 'wort'].slice(0, Math.max(1, Math.min(4, runden))); }
/** Wie viele Faelle der Runde „doppelt" sind ganz gefaelscht? @param {number} n Zahl der Faelle */
function idtAnzahlBeide(n){ return Math.max(1, Math.round(n / 3)); }

/** Macht aus k Faellen „beide falsch" und sucht den zweiten Faelscher. Das Ziel eines solchen
 *  Falls hat eine Aufgabe weniger; am besten uebernimmt es die zweite Faelschung in einem anderen.
 *  Alle Moeglichkeiten sind endlich (hoechstens 120 Auswahlen mal 6 Reihenfolgen).
 *  @param {{ziel:string,frager:string,faelscher:string[]}[]} l @param {number} k
 *  @returns {number} Unwucht: 0 = jeder hat genau zwei Aufgaben */
function idtBeideFalsch(l, k){
  const n = l.length, frei = (/** @type {any} */ f, /** @type {string} */ u) => u !== f.ziel && u !== f.frager && u !== f.faelscher[0];
  if (n === 3){ const f = l[Math.floor(Math.random() * 3)]; f.faelscher.push(f.faelscher[0]); return 2; }
  /** @type {number[][]} */ const wahlen = [];
  (function waehle(/** @type {number} */ ab, /** @type {number[]} */ w){ if (w.length === k){ wahlen.push(w); return; } for (let i = ab; i < n; i++) waehle(i + 1, w.concat(i)); })(0, []);
  /** @param {number[]} w @param {string[]} ziele @returns {string[]|null} */
  const tausch = (w, ziele) => {
    if (!w.length) return [];
    for (const u of ziele){ if (!frei(l[w[0]], u)) continue; const rest = tausch(w.slice(1), ziele.filter(x => x !== u)); if (rest) return [u].concat(rest); }
    return null;
  };
  const gemischt = shuffled(wahlen);
  for (const w of gemischt){
    const zweite = tausch(w, shuffled(w.map(i => l[i].ziel)));
    if (zweite){ w.forEach((i, j) => l[i].faelscher.push(zweite[j])); return 0; }
  }
  // Geht nicht auf (immer bei vier Leuten): der mit den wenigsten Aufgaben springt ein, hoechstens drei.
  /** @type {Record<string,number>} */ const last = {};
  l.forEach(f => { last[f.ziel] = 2; });
  gemischt[0].forEach(i => { last[l[i].ziel]--; });
  gemischt[0].forEach(i => { const u = shuffled(Object.keys(last)).filter(x => frei(l[i], x)).sort((a, b) => last[a] - last[b])[0]; last[u]++; l[i].faelscher.push(u); });
  return Object.values(last).reduce((s, x) => s + (x - 2) * (x - 2), 0);
}
/** Eine Runde verteilen. Reihe mischen, Zeuge a Plaetze weiter, Faelscher b Plaetze weiter: a und b sind
 *  verschieden und nie 0, also sind Ziel, Zeuge und Faelscher ab drei Leuten immer drei Leute, und jeder
 *  hat jede Rolle genau einmal. Aus hoechstens 60 Versuchen gewinnt der mit den wenigsten Wiederholungen.
 *  @param {string[]} uids @param {string} art @param {Record<string,number>} [paare] wer schon wen befragt/gefaelscht hat
 *  @returns {IdtFall[]} */
function idtVerteilen(uids, art, paare){
  const n = uids.length, alt = paare || {};
  /** @type {{ziel:string,frager:string,faelscher:string[]}[]} */ let best = [];
  let wert = Infinity;
  for (let v = 0; v < 60 && wert > 0; v++){
    const l = shuffled(uids), a = 1 + Math.floor(Math.random() * (n - 1));
    let b = 1 + Math.floor(Math.random() * (n - 2)); if (b >= a) b++;
    const faelle = l.map((ziel, i) => ({ ziel, frager: l[(i + a) % n], faelscher: [l[(i + b) % n]] }));
    let w = 0;
    faelle.forEach(f => { w += 3 * (alt['z ' + f.frager + ' ' + f.ziel] || 0) + 2 * (alt['f ' + f.faelscher[0] + ' ' + f.ziel] || 0); });
    if (art === 'doppelt') w += 4 * idtBeideFalsch(faelle, idtAnzahlBeide(n));
    if (w < wert){ wert = w; best = faelle; }
  }
  const nummern = shuffledIndices(n * 2);
  return shuffled(best).map((f, i) => {
    const echt = f.faelscher.length > 1 ? -1 : Math.random() < .5 ? 0 : 1;
    return { ziel: f.ziel, frager: f.frager, unter: echt < 0 ? shuffled(f.faelscher) : echt ? [f.faelscher[0], null] : [null, f.faelscher[0]], echt,
      ids: ['a' + nummern[i * 2], 'a' + nummern[i * 2 + 1]], frage: '', texte: ['', ''], zensiert: [false, false], wahl: null, tipps: {}, punkte: [], gespielt: false, weg: false };
  });
}
/** Alle Schreibaufgaben einer Runde. @param {IdtFall[]} faelle @returns {IdtAufgabe[]} */
function idtAufgaben(faelle){
  return faelle.flatMap((f, fall) => [0, 1].map(platz => ({ id: f.ids[platz], uid: f.unter[platz] || f.ziel, fall, platz, rolle: /** @type {'echt'|'falsch'} */ (f.unter[platz] ? 'falsch' : 'echt') })));
}
/** Wer bei einem Fall mittippen darf (ohne den Zeugen). @param {IdtFall} f @param {string[]} uids */
function idtZuschauer(f, uids){ return uids.filter(u => u !== f.frager && u !== f.ziel && !f.unter.includes(u)); }
/** Punkte eines Falls. Schweigt der Zeuge, verdient an ihm keiner. @param {IdtFall} f @param {number} faktor */
function idtPunkte(f, faktor){
  const loesung = f.echt < 0 ? 2 : f.echt, richtig = f.wahl === loesung;
  /** @type {{uid:string,plus:number}[]} */ const l = [];
  if (richtig){ l.push({ uid: f.frager, plus: IDT_ZEUGE * faktor }); if (f.echt >= 0) l.push({ uid: f.ziel, plus: IDT_ECHT * faktor }); }
  else if (f.wahl !== null){
    // „Beide falsch", obwohl einer echt war: der eine Faelscher hat Verwirrung genug gestiftet.
    const wer = f.wahl < 2 ? f.unter[f.wahl] : f.unter[1 - f.echt];
    if (wer) l.push({ uid: wer, plus: IDT_FAELSCHER * faktor });
  }
  Object.keys(f.tipps).forEach(u => { if (f.tipps[u] === loesung) l.push({ uid: u, plus: IDT_TIPP * faktor }); });
  return { richtig, punkte: l };
}

/* ── Start und Ende ────────────────────────────────────────────────────── */

const idtUndoStack = makeUndo(() => idtState, ['timerInt'], () => {
  idtTimerWeg(); idtStopTimer();        // zurueck in eine Eingabe: ohne Uhr, „Zeit neu" startet sie wieder
  idtStimmeAus(); idtState.ansage = null;
  idtState.active = true;
  idtState.halt = true;                 // sonst wuerde sofort wieder eingesammelt
  idtKanalAbgleich(false);
  idtRender();
  idtWeiterUhr();
});
function idtUndo(){ if (idtState.phase !== 'done' && idtUndoStack.undo()) SFX.tick(); }

function startIdt(){
  const people = rosterContestants('idt').filter(p => p.key);
  if (people.length < IDT_MIN) { alert('Ab drei Leuten geht es los: einer fragt, einer ist echt, einer lügt. Alle brauchen ein Handy und einen Account.'); return; }
  if (people.length > IDT_MAX) { alert('Höchstens zehn. Mit mehr Leuten dauert eine Runde länger als der Abend.'); return; }
  const fragen = idtListe(idtData.fragen, IDT_MAX_FRAGE), woerter = idtListe(idtData.woerter, 40), ringFragen = idtListe(idtData.ring, IDT_MAX_FRAGE), mitFinale = fieldVal('idt-finale') !== 'aus';
  if (fragen.length < 3) { alert('Mindestens drei Fragevorschläge braucht es, sonst sitzt jemand vor einem leeren Handy.'); return; }
  const zahl = (/** @type {string} */ id, /** @type {number} */ dflt, /** @type {number} */ min, /** @type {number} */ max) => {
    const v = parseInt(fieldVal(id), 10);
    return Math.max(min, Math.min(max, isFinite(v) ? v : dflt));
  };
  const runden = zahl('idt-rounds', 3, 1, 4);
  if (idtArten(runden).includes('wort') && !woerter.length) { alert('Für die Pflichtwort-Runde fehlt ein Wort. Im Editor mindestens eines eintragen.'); return; }
  if (mitFinale && !ringFragen.length) { alert('Für den Ringtausch fehlt eine Finalfrage. Im Editor mindestens eine eintragen, oder „Ohne Finale“ wählen.'); return; }
  openBoardPopout();
  idtTimerWeg(); idtStopTimer(); idtTonAus();
  idtState = {
    active: true,
    players: people.map((p, i) => ({ uid: p.key, label: rosterLabelFor(people, i), name: p.name, avatar: p.avatar, color: p.color, key: p.key, figur: idtFigurVon(p.key, p.name), score: 0 })),
    runden, arten: idtArten(runden), mitFinale,
    zeiten: { fragen: zahl('idt-t-fragen', 60, 0, 600), antworten: zahl('idt-t-antworten', 120, 0, 900), tippen: zahl('idt-t-tippen', 30, 0, 300), ringschreiben: zahl('idt-t-ringschreiben', 90, 0, 900), ringzuordnen: zahl('idt-t-ringzuordnen', 120, 0, 900) },
    phase: 'intro', start: Date.now(), filmStart: 0, runde: 0, ring: null, ringFragen: shuffled(ringFragen), ringPos: 0, ansage: null,
    wort: '', woerter: shuffled(woerter), wortPos: 0, fragen: shuffled(fragen), fragePos: 0,
    faelle: [], nr: 0, schritt: 'frage',
    vorschlaege: {}, round: idtState.round || 0, eingaben: {}, hostEin: {}, paare: {}, pause: {}, dabei: people.map(p => p.key),
    vorher: {}, archiv: [], highlights: [], hl: 0, geist: 0, halt: false, letzteArten: [],
    zeitEnde: 0, timerInt: null, timeUp: false, bericht: '',
  };
  idtUndoStack.reset();
  idtSaveSettings();
  idtIntroThenGame();
}
function idtQuit(){
  idtTimerWeg(); idtStopTimer(); idtTonAus();
  idtKanalZu(true);
  idtState.active = false;
  showScreen('menu-screen');
}

/* ── Nachschlagen ──────────────────────────────────────────────────────── */

/** @param {any} l @param {number} max @returns {string[]} */
function idtListe(l, max){ return (Array.isArray(l) ? l : []).filter(t => typeof t === 'string').map(t => idtText(t, max)).filter(Boolean); }
/** Fremde Eingabe zu einer Zeile. @param {any} t @param {number} max */
function idtText(t, max){ return typeof t === 'string' ? t.replace(/\s+/g, ' ').trim().slice(0, max).trim() : ''; }
/** @param {string|null} uid @returns {IdtSpieler|null} */
function idtByUid(uid){ return idtState.players.find((/** @type {IdtSpieler} */ p) => p.uid === uid) || null; }
/** @param {string|null} uid */
function idtName(uid){ const p = idtByUid(uid); return p ? p.label : '?'; }
function idtArt(){ return idtState.ring ? 'ring' : idtState.arten[idtState.runde] || 'normal'; }
function idtFaktor(){ return idtArt() === 'doppelt' ? 2 : 1; }
/** Was die Leinwand als Punktestand zeigen darf: im Finale den von davor. @param {IdtSpieler} p */
function idtPunkteZeigen(p){ return idtState.phase === 'ring' ? idtState.vorher[p.uid] || 0 : p.score; }
function idtWort(){ return idtArt() === 'wort' ? idtState.wort : ''; }
/** @returns {IdtFall|null} der Fall auf der Buehne */
function idtFallJetzt(){ return idtState.phase === 'fall' ? idtState.faelle[idtState.nr] || null : null; }
/** Was geben die Handys gerade ein? @returns {''|'fragen'|'antworten'|'tippen'|'ringschreiben'|'ringzuordnen'} */
function idtEingabeArt(){
  const s = idtState;
  if (s.phase === 'ring') return s.schritt === 'schreiben' ? 'ringschreiben' : s.schritt === 'zuordnen' ? 'ringzuordnen' : '';
  return s.phase === 'fragen' || s.phase === 'antworten' ? s.phase : s.phase === 'fall' && s.schritt === 'antworten' ? 'tippen' : '';
}
/** Wer spielt diese Runde mit? @returns {IdtSpieler[]} */
function idtDabei(){ return idtState.players.filter((/** @type {IdtSpieler} */ p) => idtState.dabei.includes(p.uid)); }
/** Die Schreibaufgaben, die jetzt offen sind. @returns {{id:string,uid:string,fall:number,rolle:string}[]} */
function idtAufgabenJetzt(){
  const s = idtState;
  return idtEingabeArt() === 'ringschreiben' ? s.ring.karten.map((/** @type {IdtRingKarte} */ k) => ({ id: 'ring', uid: k.von, fall: -1, rolle: k.als === k.von ? 'echt' : 'falsch' })) : idtAufgaben(s.faelle);
}
/** Von wem wird gerade etwas erwartet? Wer Pause macht, haelt niemanden auf. @returns {IdtSpieler[]} */
function idtMuss(){
  const art = idtEingabeArt(), f = idtFallJetzt();
  return idtDabei().filter(p => !idtState.pause[p.uid] && (art === 'tippen' ? !!f && (p.uid === f.frager || idtZuschauer(f, idtState.dabei).includes(p.uid)) : !!art));
}
/** Die gueltige Eingabe eines Spielers: vom Host eingetragen schlaegt Handy. Alles vom Handy wird
 *  nachgeprueft, die Datenbank ist offen. @param {IdtSpieler} p */
function idtEingabe(p){
  const s = idtState, h = s.hostEin[p.uid] || {}, e = (p.key && s.eingaben[p.key]) || {}, art = idtEingabeArt();
  /** @type {{fertig:boolean,text:string,texte:Record<string,string>,wahl:number|null}} */
  const r = { fertig: e.fertig === true, text: '', texte: {}, wahl: null };
  if (art === 'fragen'){ r.text = idtText(h.text, IDT_MAX_FRAGE) || idtText(e.text, IDT_MAX_FRAGE); if (h.text) r.fertig = true; }
  if (art === 'antworten' || art === 'ringschreiben'){
    const t = h.texte || {}, a = e.texte && typeof e.texte === 'object' ? e.texte : {};
    const auf = idtAufgabenJetzt().filter(x => x.uid === p.uid);
    auf.forEach(x => { r.texte[x.id] = idtText(t[x.id], IDT_MAX_ANTWORT) || idtText(a[x.id], IDT_MAX_ANTWORT); });
    if (auf.length && auf.every(x => t[x.id])) r.fertig = true;
  }
  if (art === 'ringzuordnen') r.fertig = (r.fertig || !!h.paare) && Object.keys(idtRingPaare(p)).length === s.ring.karten.length - 1;
  if (art === 'tippen'){
    const hoch = idtArt() === 'doppelt' ? 2 : 1, ok = (/** @type {any} */ w) => Number.isInteger(w) && w >= 0 && w <= hoch;
    r.wahl = ok(h.wahl) ? h.wahl : ok(e.wahl) ? e.wahl : null;
    r.fertig = r.wahl !== null && (r.fertig || ok(h.wahl));
  }
  return r;
}
function idtFortschritt(){ const l = idtMuss(); return { done: l.filter(p => idtEingabe(p).fertig).length, total: l.length }; }
/** Was das Publikum beim Tippen zaehlen darf. Bei „beide falsch" sitzt ein Mitspieler mehr mit
 *  Pokerface da. Damit die Zahl das nicht verraet, tippt an seiner Stelle ein Geist: nach ein paar
 *  Sekunden, spaetestens mit dem letzten echten Tipp. */
function idtTippStand(){
  const s = idtState, f = idtFallJetzt();
  if (!f) return { done: 0, total: 0 };
  const total = 1 + Math.max(0, s.dabei.length - 3), pausiert = idtZuschauer(f, s.dabei).concat(f.frager).filter(u => s.pause[u]).length;
  if (s.schritt === 'aufloesung') return { done: total, total };
  if (s.schritt !== 'antworten') return { done: 0, total };
  const e = idtFortschritt(), geister = total - e.total - pausiert;
  return { done: Math.min(total, e.done + pausiert + (geister > 0 && (Date.now() >= s.geist || e.done >= e.total) ? geister : 0)), total };
}

/* ── Spielablauf ───────────────────────────────────────────────────────────
   Ein Knopf je Schritt, jeder mit eigener Phasenwache: ein Doppeltipp auf dem Gamepad
   darf nie zwei Schritte ausloesen (BAUPLAN 3.4). Deshalb kein gemeinsames „Weiter". */

/** Alles, was verzoegert wirkt. Undo, Phasenwechsel und Beenden raeumen es ab. @type {number[]} */
let idtTimer = [];
let idtFertigTimer = 0;
function idtTimerWeg(){ idtTimer.forEach(clearTimeout); idtTimer = []; clearTimeout(idtFertigTimer); idtFertigTimer = 0; }
/** @param {number} sek @param {() => void} tun */
function idtSpaeter(sek, tun){ const s = idtState, start = s.start; idtTimer.push(window.setTimeout(() => { if (idtState === s && s.start === start) tun(); }, sek * 1000)); }
/** @param {string} phase @param {string} [schritt] */
function idtPhase(phase, schritt){
  const s = idtState;
  idtTimerWeg(); idtStimmeAus();
  s.phase = phase; s.schritt = schritt || 'frage'; s.start = Math.max(Date.now(), (s.start || 0) + 1); s.halt = false;
  s.ansage = idtAnsageBauen();
  if (idtEingabeArt()) idtEingabeAuf();
  else {
    idtStopTimer();
    if (phase === 'ring') { if (schritt === 'erklaerung') idtRingHandysAuf(); else idtRingHandys(); }
    else if (!(phase === 'fall' && schritt === 'aufloesung')) idtKanalZu(false);
  }
  idtRender();
  if (s.ansage) idtStimmeAn(s.ansage.key);
}
/** Was von selbst laeuft, dort weitermachen, wo es stand: nach Undo, F5 oder einem Umweg ueber einen anderen
 *  Bildschirm. Alles haengt an festen Zeiten im Spielstand. */
function idtWeiterUhr(){
  const s = idtState;
  if (!s.active || !screenActive('idt-screen')) return;
  if (s.phase === 'film') { idtTimerWeg(); idtSpaeter(Math.max(0, s.filmStart / 1000 + IDT_FILM_DAUER - Date.now() / 1000), idtFilmWeiter); }
  if (idtRingIn('erklaerung') && !idtRingAusweisDa()) { idtTimerWeg(); idtSpaeter(Math.max(0, s.start / 1000 + idtRingAusweisNach() - Date.now() / 1000), idtRingHandys); }
  idtRingUhr();
}
/** Neue Eingabephase: eigene Rundennummer, leere Eingaben, feste Endzeit. */
function idtEingabeAuf(){
  const s = idtState, dauer = s.zeiten[/** @type {string} */ (idtEingabeArt())] || 0;
  s.round = nextRoundId(s.round);
  s.eingaben = {}; s.hostEin = {};
  s.timeUp = false;
  s.zeitEnde = dauer ? Date.now() + dauer * 1000 : 0;   // vor dem Senden: der Kopf traegt die Restzeit
  s.geist = Date.now() + 4000 + Math.random() * 9000;
  idtKanalAbgleich(true);
  idtUhrLauf();
}
function idtRegelZeigen(){
  if (idtState.phase !== 'intro') return;
  idtUndoStack.save();
  idtRegelAuf();
}
function idtRegelAuf(){
  const s = idtState;
  if (idtArt() === 'wort') s.wort = s.woerter[s.wortPos++ % s.woerter.length];
  s.vorher = Object.fromEntries(s.players.map((/** @type {IdtSpieler} */ p) => [p.uid, p.score]));
  s.faelle = []; s.nr = 0;
  idtPhase('regel');
}
function idtAnderesWort(){
  const s = idtState;
  if (s.phase !== 'regel' || idtArt() !== 'wort') return;
  s.wort = s.woerter[s.wortPos++ % s.woerter.length];
  idtRender();
}
function idtFragenAuf(){
  const s = idtState;
  if (s.phase !== 'regel') return;
  const da = s.players.filter((/** @type {IdtSpieler} */ p) => !s.pause[p.uid]).map((/** @type {IdtSpieler} */ p) => p.uid);
  if (da.length < IDT_MIN) { alert('Es machen zu viele Pause: mindestens drei müssen mitspielen.'); return; }
  idtUndoStack.save();
  s.dabei = da;
  s.faelle = idtVerteilen(da, idtArt(), s.paare);
  s.faelle.forEach((/** @type {IdtFall} */ f) => {
    const m = (/** @type {string} */ k) => { s.paare[k] = (s.paare[k] || 0) + 1; };
    m('z ' + f.frager + ' ' + f.ziel); f.unter.forEach(u => { if (u) m('f ' + u + ' ' + f.ziel); });
    s.vorschlaege[f.frager] = [0, 1, 2].map(() => s.fragen[s.fragePos++ % s.fragen.length]);
  });
  idtPhase('fragen');
}
function idtFragenZu(){
  const s = idtState;
  if (s.phase !== 'fragen') return;
  idtUndoStack.save();
  s.faelle.forEach((/** @type {IdtFall} */ f) => { const p = idtByUid(f.frager); f.frage = (p && idtEingabe(p).text) || s.vorschlaege[f.frager][0]; });
  idtPhase('antworten');
}
function idtAntwortenZu(){
  const s = idtState;
  if (s.phase !== 'antworten') return;
  idtUndoStack.save();
  idtAufgaben(s.faelle).forEach(a => { const p = idtByUid(a.uid); s.faelle[a.fall].texte[a.platz] = (p && idtEingabe(p).texte[a.id]) || IDT_SCHWEIGEN; });
  s.nr = 0;
  idtPhase('fall', 'frage');
}
function idtTippenAuf(){
  const s = idtState;
  if (s.phase !== 'fall' || s.schritt !== 'frage') return;
  idtUndoStack.save();
  idtPhase('fall', 'antworten');
}
function idtAufloesen(){
  const s = idtState, f = idtFallJetzt();
  if (!f || s.schritt !== 'antworten') return;
  idtUndoStack.save();
  const zeuge = idtByUid(f.frager);
  f.wahl = zeuge ? idtEingabe(zeuge).wahl : null;
  f.tipps = {};
  idtZuschauer(f, s.dabei).forEach(u => { const p = idtByUid(u), w = p ? idtEingabe(p).wahl : null; if (w !== null) f.tipps[u] = w; });
  const erg = idtPunkte(f, idtFaktor()), arten = Object.keys(IDT_ENTHUELLUNG).filter(a => !(s.letzteArten || []).includes(a));   // die letzten drei nicht noch einmal
  f.punkte = erg.punkte; f.gespielt = true;
  f.art = arten[Math.floor(Math.random() * arten.length)]; s.letzteArten = (s.letzteArten || []).concat(f.art).slice(-3);
  f.punkte.forEach(x => { const p = idtByUid(x.uid); if (p) p.score += x.plus; });
  s.archiv.push({ ziel: f.ziel, frager: f.frager, unter: f.unter, echt: f.echt, frage: f.frage, texte: f.texte, zensiert: f.zensiert, wahl: f.wahl, tipps: f.tipps });
  idtPhase('fall', 'aufloesung');
  idtAufloesungTakt(erg.richtig);
}
/** Ton und Handy-Ergebnis im Takt der Zeittafel. @param {boolean} richtig */
function idtAufloesungTakt(richtig){
  // Die Handys schliessen sofort, verraten aber erst etwas, wenn es die Leinwand getan hat.
  if (idtKanal.ref) idtKanal.ref.child('kopf').update({ zeit: null, zu: true }).catch(() => {});
  const f = idtFallJetzt(), spaeter = idt3dLaeuft() && f && f.art ? IDT_ENTHUELLUNG[f.art] || 0 : 0;   // die gezeichnete Buehne kennt nur ihre eine Art
  idtSpaeter(IDT_TAFEL.punkte + spaeter, idtErgebnisSenden);
  if (idt3dLaeuft()) return;              // die 3D-Buehne bringt ihren eigenen Ton mit
  idtSpaeter(IDT_TAFEL.wahl, () => SFX.tick());
  idtSpaeter(IDT_TAFEL.maske, () => SFX.point());
  idtSpaeter(IDT_TAFEL.name, () => { if (richtig) SFX.correct(); else SFX.wrong(); });
}
/** Naechster Fall, der noch gespielt wird, oder -1. @param {number} ab */
function idtOffenerFall(ab){ return idtState.faelle.findIndex((/** @type {IdtFall} */ f, /** @type {number} */ i) => i >= ab && !f.weg); }
/** Die Nummer kommt aus dem Knopf: ein zweiter Druck meint denselben Fall. @param {number} nach */
function idtNaechsterFall(nach){
  const s = idtState;
  if (s.phase !== 'fall' || s.schritt !== 'aufloesung' || nach !== s.nr) return;
  if (idtOffenerFall(s.nr + 1) < 0 && s.runde + 1 >= s.runden && !s.mitFinale) { idtEhrungAuf(); return; }
  idtUndoStack.save();
  idtFallWeiter();
}
function idtFallWeiter(){
  const s = idtState, i = idtOffenerFall(s.nr + 1);
  if (i >= 0){ s.nr = i; idtPhase('fall', 'frage'); return; }
  if (s.runde + 1 >= s.runden && !s.mitFinale) { idtEhrungAuf(); return; }
  idtPhase('stand');
  if (idtMitStimme()) SFX.tick(); else SFX.correct();   // die Fanfare laege auf seinen ersten Worten
}
/** Einen Fall streichen, bevor er entschieden ist: niemand bekommt Punkte. @param {number} i */
function idtFallWeg(i){
  const s = idtState, f = s.faelle[i];
  if (s.phase !== 'fall' || !f || f.weg || f.gespielt || i < s.nr) return;
  idtUndoStack.save();
  f.weg = true;
  if (i === s.nr) idtFallWeiter(); else idtRender();
}
/** Text einer Antwort sperren oder wieder freigeben. @param {number} i @param {number} platz */
function idtZensieren(i, platz){
  const s = idtState, f = s.faelle[i];
  if (s.phase !== 'fall' || !f || (platz !== 0 && platz !== 1) || (i === s.nr && s.schritt === 'aufloesung') || i < s.nr) return;
  f.zensiert[platz] = !f.zensiert[platz];
  if (i === s.nr && idtEingabeArt()) idtAuftragNeu();
  idtRender();
}
/** Eine daneben geratene Frage gegen den ersten Vorschlag tauschen, solange noch geschrieben wird. @param {number} i */
function idtFrageTauschen(i){
  const s = idtState, f = s.faelle[i];
  if (s.phase !== 'antworten' || !f) return;
  const l = s.vorschlaege[f.frager] || [];
  f.frage = l[(l.indexOf(f.frage) + 1) % l.length] || f.frage;
  idtAuftragNeu();
  updateGamemaster();
}
/** Text fuer ein Handy, das nicht will. @param {string} uid @param {string} id Aufgabe oder 'frage' @param {string} value */
function idtHostText(uid, id, value){
  const s = idtState, art = idtEingabeArt();
  if (!idtByUid(uid) || !['fragen', 'antworten', 'ringschreiben'].includes(art)) return;
  const h = s.hostEin[uid] = s.hostEin[uid] || {};
  if (art === 'fragen') h.text = idtText(value, IDT_MAX_FRAGE); else { h.texte = h.texte || {}; h.texte[id] = idtText(value, IDT_MAX_ANTWORT); }
  idtEingabeGeaendert();
}
/** Der Zeuge sagt es laut, der Host tippt es. @param {number} w */
function idtHostWahl(w){
  const f = idtFallJetzt();
  if (!f || idtEingabeArt() !== 'tippen' || ![0, 1, 2].includes(w) || (w === 2 && idtArt() !== 'doppelt')) return;
  idtState.hostEin[f.frager] = { wahl: w };
  idtEingabeGeaendert();
}
/** Jemand muss kurz weg (oder heim): ab der naechsten Runde ohne ihn, jetzt haelt er niemanden auf. @param {string} uid */
function idtPause(uid){
  const s = idtState;
  if (!idtByUid(uid) || ['ehrung', 'highlight', 'done'].includes(s.phase)) return;
  if (s.pause[uid]) delete s.pause[uid]; else s.pause[uid] = true;
  if (idtRingIn('erklaerung')) idtRingPause();
  idtEingabeGeaendert();
  idtRender();
}
function idtNaechsteRunde(){
  const s = idtState;
  if (s.phase !== 'stand' || s.runde + 1 >= s.runden) return;
  idtUndoStack.save();
  s.runde++;
  idtRegelAuf();
}

/* ── Einsammeln ────────────────────────────────────────────────────────────
   Von selbst, sobald alle fertig sind (mit einem Atemzug Abstand, falls jemand sich
   vertippt hat) oder die Zeit um ist. */
function idtEinsammeln(){
  const art = idtEingabeArt();
  if (art === 'fragen') idtFragenZu(); else if (art === 'antworten') idtAntwortenZu(); else if (art === 'tippen') idtAufloesen();
  else if (art === 'ringschreiben') idtRingSammeln(); else if (art === 'ringzuordnen') idtRingAufloesen();
}
function idtEingabeGeaendert(){
  const s = idtState;
  if (!idtEingabeArt()) { updateGamemaster(); return; }
  s.halt = false;
  idtFortschrittZeigen();
  updateGamemaster();
  idtAlleFertig();
}
function idtAlleFertig(){
  const s = idtState, da = () => { const f = idtFortschritt(); return !!idtEingabeArt() && !s.halt && f.total > 0 && f.done >= f.total; };
  if (!da()) { clearTimeout(idtFertigTimer); idtFertigTimer = 0; return; }
  if (idtFertigTimer) return;
  const runde = s.round;
  idtFertigTimer = window.setTimeout(() => { idtFertigTimer = 0; if (idtState === s && s.round === runde && da()) idtEinsammeln(); }, 1400);
}
/** Zeit abgelaufen. Kam beim Schreiben von niemandem etwas an, haengt das Netz und nicht die
 *  Fantasie: dann entscheidet der Host. Sonst geht es weiter, auch ohne den Zeugen. */
function idtZeitUm(){
  const s = idtState, art = idtEingabeArt();
  if (!art || !s.timeUp || s.halt) return;
  if ((art === 'antworten' || art === 'ringschreiben') && !idtMuss().some(p => Object.values(idtEingabe(p).texte).some(Boolean))) return;
  if (art === 'ringzuordnen' && !idtMuss().some(p => Object.keys(idtRingPaare(p)).length)) return;
  idtEinsammeln();
}

/* ── Uhr ───────────────────────────────────────────────────────────────────
   Haengt an einer festen Endzeit wie bei der Jury: ein Neuladen oder ein verdecktes
   Fenster verstellt sie nicht, und die Handys zaehlen dieselbe Zeit (kopf.zeit). */
/** Neu starten, auch vom Knopf „Zeit neu". */
function idtStartTimer(){
  const s = idtState, art = idtEingabeArt();
  if (!art || !s.zeiten[art]) return;
  s.timeUp = false; s.halt = false;
  s.zeitEnde = Date.now() + s.zeiten[art] * 1000;
  if (idtKanal.ref) idtKanal.ref.child('kopf/zeit').set(idtZeitFuersHandy()).catch(() => {});
  idtUhrLauf();
  idtRender();
}
function idtStopTimer(){
  const s = idtState;
  if (s.timerInt) { clearInterval(s.timerInt); s.timerInt = null; }
  s.timeUp = false; s.zeitEnde = 0;
  idtUhrZeigen(-1);
}
/** @param {number} rest Sekunden, -1 = keine Uhr */
function idtUhrZeigen(rest){
  const el = document.getElementById('idt-timer');
  if (!el) return;
  el.textContent = rest < 0 ? '' : rest ? Math.floor(rest / 60) + ':' + String(rest % 60).padStart(2, '0') : 'Zeit um!';
  el.classList.toggle('knapp', rest >= 0 && rest <= IDT_KNAPP);
}
function idtZeitFuersHandy(){
  const rest = Math.ceil((idtState.zeitEnde - Date.now()) / 1000);
  return rest > 0 ? { start: firebase.database.ServerValue.TIMESTAMP, dauer: rest } : null;
}
function idtUhrLauf(){
  const s = idtState;
  if (s.timerInt) { clearInterval(s.timerInt); s.timerInt = null; }
  if (!idtEingabeArt()) { idtUhrZeigen(-1); return; }
  const runde = s.round;
  let alt = -1, gezaehlt = '';
  const lauf = () => {
    if (idtState !== s || s.round !== runde || !idtEingabeArt()) { clearInterval(s.timerInt); s.timerInt = null; return; }
    const st = idtEingabeArt() === 'tippen' ? idtTippStand().done + '' : '';   // der Geist hat getippt
    if (st !== gezaehlt) { gezaehlt = st; idtFortschrittZeigen(); }
    if (!s.zeitEnde) { idtUhrZeigen(-1); return; }
    const rest = Math.max(0, Math.ceil((s.zeitEnde - Date.now()) / 1000));
    if (rest === alt) return;
    const erste = alt < 0; alt = rest;
    idtUhrZeigen(rest);
    if (rest) { if (rest <= IDT_KNAPP && !erste) SFX.tick(); return; }
    if (s.timeUp) return;
    s.timeUp = true;
    SFX.point();
    updateGamemaster();
    /* Die Handys schicken bei null ihren letzten Entwurf - dem noch Zeit lassen. Hat der Zeuge nicht
       getippt, bekommt er (oder der Host fuer ihn) eine Gnadenfrist: ohne ihn ist der Fall fad. */
    const ende = s.zeitEnde, f = idtFallJetzt(), z = f && idtByUid(f.frager);
    setTimeout(() => { if (idtState === s && s.zeitEnde === ende && s.round === runde) idtZeitUm(); }, z && !s.pause[z.uid] && idtEingabe(z).wahl === null ? 8000 : 2000);
  };
  s.timerInt = setInterval(lauf, 200);
  lauf();
}

/* ── Handy-Kanal ───────────────────────────────────────────────────────────
   buzzer/idt/kopf            fuer alle, ohne jedes Geheimnis
   buzzer/idt/auftrag/<key>   nur dieses Handy hoert darauf
   buzzer/idt/answers/<key>   schreibt das Handy */
const idtKanal = makeRoundChannel('buzzer/idt', 'answers', roh => {
  const s = idtState;
  if (!idtEingabeArt()) return;
  const vorher = idtFortschritt().done;
  s.eingaben = idtEingabenAus(roh);
  const nachher = idtFortschritt().done;
  if (nachher === vorher) { idtFortschrittZeigen(); idtAlleFertig(); return; }   // Entwuerfe kommen im Sekundentakt
  idtEingabeGeaendert();
});
/** Nur Eingaben von Mitspielern zur laufenden Runde. @param {any} roh */
function idtEingabenAus(roh){
  /** @type {Record<string,any>} */ const ein = {};
  idtDabei().forEach(p => { const e = p.key && roh && roh[p.key]; if (e && typeof e === 'object' && e.runde === idtState.round) ein[/** @type {string} */ (p.key)] = e; });
  return ein;
}
function idtKopf(){
  const s = idtState;
  return { active: true, round: s.round, phase: s.phase === 'ring' ? { schreiben: 'antworten', zuordnen: 'zuordnen' }[/** @type {string} */ (s.schritt)] || 'warten' : idtEingabeArt() || 'tippen', zeit: idtEingabeArt() && s.zeitEnde ? idtZeitFuersHandy() : null,
    runde: s.runde + 1, runden: s.runden, art: idtArt(), wer: idtDabei().map(p => p.key),
    zu: (s.phase === 'fall' && s.schritt === 'aufloesung') || (s.phase === 'ring' && !idtEingabeArt()) };   // zu: Aufloesung laeuft, das Handy nimmt keinen Tipp mehr an
}
/** @param {string} uid */
function idtPerson(uid){ const p = idtByUid(uid); return { name: p ? p.label : '?', avatar: (p && p.avatar) || '', color: (p && p.color) || '' }; }
/** Was jedes Handy wissen darf. @param {boolean} [mitErgebnis] erst, wenn die Leinwand alles gezeigt hat @returns {Record<string,any>} */
function idtAuftraege(mitErgebnis){
  if (idtState.phase === 'ring') return idtRingAuftraege();
  const s = idtState, art = s.phase === 'fall' ? 'tippen' : s.phase, f = idtFallJetzt();
  /** @type {Record<string,any>} */ const l = {};
  idtDabei().forEach(p => {
    /** @type {any} */ let a = null;
    if (art === 'fragen'){
      const eigen = s.faelle.find((/** @type {IdtFall} */ x) => x.frager === p.uid);
      if (eigen) a = { round: s.round, art, ziel: idtPerson(eigen.ziel), vorschlaege: s.vorschlaege[p.uid], max: IDT_MAX_FRAGE };
    }
    if (art === 'antworten'){
      const auf = idtAufgaben(s.faelle).filter(x => x.uid === p.uid).map(x => { const g = s.faelle[x.fall]; return { id: x.id, rolle: x.rolle, ziel: idtPerson(g.ziel), frager: idtPerson(g.frager), frage: g.frage, wort: idtWort() }; });
      // Die Nummern sind gemischt, also ist es die Reihenfolge danach auch - und nach F5 noch dieselbe.
      a = { round: s.round, art, max: IDT_MAX_ANTWORT, aufgaben: auf.sort((x, y) => x.id < y.id ? -1 : 1) };
    }
    if (art === 'tippen' && f){
      const rolle = p.uid === f.frager ? 'zeuge' : p.uid === f.ziel ? 'echt' : f.unter.includes(p.uid) ? 'faelscher' : 'zuschauer';
      a = { round: s.round, art, rolle, ziel: idtPerson(f.ziel), frager: idtPerson(f.frager), frage: f.frage, antworten: idtTexte(f), beide: idtArt() === 'doppelt', wort: idtWort() };
      if (mitErgebnis && s.schritt === 'aufloesung') a.ergebnis = idtErgebnis(f, p.uid, rolle);
    }
    if (a && p.key) l[p.key] = a;
  });
  return l;
}
/** @param {IdtFall} f @param {string} uid @param {string} rolle */
function idtErgebnis(f, uid, rolle){
  const loesung = f.echt < 0 ? 2 : f.echt, plus = f.punkte.reduce((n, x) => n + (x.uid === uid ? x.plus : 0), 0), opfer = idtHereingefallen(f);
  const wahr = f.echt < 0 ? 'Beide waren falsch' : `Platz ${f.echt + 1} war echt`, z = idtName(f.frager);
  if (rolle === 'zeuge') return { richtig: f.wahl === loesung, plus, text: f.wahl === null ? `Zu lange gegrübelt. ${wahr}.` : f.wahl === loesung ? `Erwischt! ${wahr}.` : `Reingefallen. ${wahr}.` };
  if (rolle === 'zuschauer') return { richtig: f.tipps[uid] === loesung, plus, text: f.tipps[uid] === undefined ? `Kein Tipp. ${wahr}.` : f.tipps[uid] === loesung ? `Gutes Auge! ${wahr}.` : `Daneben. ${wahr}.` };
  if (rolle === 'echt') return { richtig: f.wahl === loesung, plus, text: f.echt < 0 ? 'Du warst gar nicht dabei. Beide haben gelogen.' : f.wahl === f.echt ? `${z} hat dich erkannt.` : f.wahl === null ? `${z} hat sich nicht getraut.` : `${z} hält dich für eine Fälschung.` };
  const n = f.unter.reduce((/** @type {number} */ x, u, i) => x + (u === uid ? opfer[i].length : 0), 0);
  return { richtig: plus > 0, plus, text: plus ? `${z} ist auf dich reingefallen!` : n ? `${z} nicht, aber ${n === 1 ? 'einer ist' : n + ' sind'} auf dich reingefallen.` : 'Das hat dir keiner abgekauft.' };
}
/** Wer hat welchen falschen Platz fuer echt gehalten? @param {any} f @returns {string[][]} */
function idtHereingefallen(f){
  return [0, 1].map(i => !f.unter[i] ? [] : (f.wahl === i ? [f.frager] : []).concat(Object.keys(f.tipps).filter(u => f.tipps[u] === i)));
}
/** @param {IdtFall} f */
function idtTexte(f){ return f.texte.map((t, i) => f.zensiert[i] ? IDT_ZENSIERT : t); }
/** Handys auf den Stand der Phase bringen.
 *  @param {boolean} neu frische Runde: alles ersetzen. Sonst (Undo, F5) erst holen, was inzwischen
 *  angekommen ist - ein Handy hat vielleicht abgegeben, waehrend der Host neu lud. */
function idtKanalAbgleich(neu){
  const s = idtState;
  if (!idtEingabeArt() && s.phase !== 'ring' && !(s.phase === 'fall' && s.schritt === 'aufloesung')) { idtKanalZu(false); return; }
  idtKanal.detach();
  const ref = idtKanal.open();
  if (!ref) return;
  const runde = s.round, gilt = () => idtState === s && s.round === runde && s.active;
  const horchen = () => { if (gilt() && idtEingabeArt()) { idtKanal.attach(); idtAlleFertig(); } };
  if (neu) { ref.set({ kopf: idtKopf(), auftrag: idtAuftraege(), answers: null }).then(horchen).catch(() => {}); return; }
  ref.child('answers').once('value').then(snap => {
    if (!gilt()) return undefined;
    if (idtEingabeArt()) s.eingaben = { ...s.eingaben, ...idtEingabenAus(snap.val()) };
    /** @type {Record<string,any>} */ const u = { kopf: idtKopf(), auftrag: idtAuftraege(true) };
    Object.keys(s.eingaben).forEach(k => { u['answers/' + k] = s.eingaben[k]; });
    idtFortschrittZeigen();
    return ref.update(u).then(horchen);
  }).catch(() => {});
}
/** Nur die Auftraege neu, mitten in der Runde: Entwuerfe auf den Handys bleiben stehen. */
function idtAuftragNeu(){ if (idtKanal.ref) idtKanal.ref.child('auftrag').set(idtAuftraege()).catch(() => {}); }
function idtErgebnisSenden(){
  const s = idtState;
  if (s.phase === 'fall' && s.schritt === 'aufloesung' && idtKanal.ref) idtKanal.ref.child('auftrag').set(idtAuftraege(true)).catch(() => {});
}
/** @param {boolean} ganz auch die Auftraege loeschen (Beenden) */
function idtKanalZu(ganz){
  idtKanal.detach();
  if (!idtKanal.ref) return;
  idtKanal.ref.child('kopf').update({ active: false, zeit: null }).catch(() => {});
  if (ganz) idtKanal.ref.update({ auftrag: null, answers: null }).catch(() => {});
}

/* ── Siegerehrung und Highlights ───────────────────────────────────────────
   Ab hier gibt es kein Undo mehr: das Ergebnis ist beim Turnier gemeldet. */
/** Die drei besten Stufen, bei Gleichstand mehrere Leute auf einer. */
function idtPodium(){
  const l = [...idtState.players].sort((/** @type {IdtSpieler} */ a, /** @type {IdtSpieler} */ b) => b.score - a.score);
  /** @type {{platz:number,punkte:number,uids:string[]}[]} */ const stufen = [];
  l.forEach((/** @type {IdtSpieler} */ p, /** @type {number} */ i) => {
    const st = stufen[stufen.length - 1];
    if (st && st.punkte === p.score) st.uids.push(p.uid); else if (i < 3) stufen.push({ platz: i + 1, punkte: p.score, uids: [p.uid] });
  });
  return stufen;
}
/** Sekunde, in der ein Platz geehrt wird, der Sieger zuerst. Redet David, fangen sie nach ihm an. */
function idtEhrungZeiten(){ const a = idtState.ansage, vor = a && idtState.phase === 'ehrung' ? Math.max(0, a.dauer - 1) : 0; return IDT_EHRUNG[idtPodium().length - 1].map(t => t + vor); }
function idtEhrungAuf(){
  const s = idtState;
  idtStopTimer();
  s.highlights = idtHighlightsSuchen(); s.hl = 0;
  s.bericht = tournamentReportTeamless('Identitäter', s.players, (/** @type {any} */ p) => p.score, fieldVal('idt-tour-mode'));
  idtUndoStack.reset();
  idtPhase('ehrung');
  if (idt3dLaeuft()) return;
  // Der grosse Akkord haelt laenger als die Pause bis zu Davids naechstem Satz.
  const gross = !idtStimmen.hl_start && !idtStimmen['hl_' + (s.highlights[0] || {}).art];
  idtEhrungZeiten().forEach((t, i) => idtSpaeter(t + .3, () => { if (i) SFX.correct(); else SFX.fanfare(gross); }));
}
/** Was vom Abend bleibt, das Beste zum Schluss. Kein Text kommt zweimal. */
function idtHighlightsSuchen(){
  const s = idtState;
  /** @type {any[]} */ const falsche = [], echte = [];
  /** @type {Record<string,{tipps:number,ok:number,ziel:number,erkannt:number}>} */ const bilanz = {};
  s.players.forEach((/** @type {IdtSpieler} */ p) => { bilanz[p.uid] = { tipps: 0, ok: 0, ziel: 0, erkannt: 0 }; });
  s.archiv.forEach((/** @type {any} */ f) => {
    const loesung = f.echt < 0 ? 2 : f.echt, alle = Object.entries(f.tipps).concat(f.wahl === null ? [] : [[f.frager, f.wahl]]), opfer = idtHereingefallen(f);
    alle.forEach(([u, w]) => { const b = bilanz[u]; if (b) { b.tipps++; if (w === loesung) b.ok++; } });
    if (f.echt >= 0 && bilanz[f.ziel] && f.wahl !== null) { bilanz[f.ziel].ziel++; if (f.wahl === f.echt) bilanz[f.ziel].erkannt++; }
    [0, 1].forEach(i => {
      if (f.zensiert[i] || f.texte[i] === IDT_SCHWEIGEN || !alle.length) return;
      const x = { text: f.texte[i], frage: f.frage, ziel: f.ziel, uid: f.unter[i] || f.ziel, opfer: opfer[i].length, zeuge: f.wahl === i, von: alle.length, daneben: alle.filter(a => a[1] !== i).length };
      (f.unter[i] ? falsche : echte).push(x);
    });
  });
  const mal = (/** @type {number} */ n, /** @type {string} */ e, /** @type {string} */ m) => `${n} ${n === 1 ? e : m}`;
  /** @param {any[]} l @param {(x:any) => number} wert */
  const top = (l, wert) => [...l].sort((a, b) => wert(b) - wert(a))[0];
  /* Der Ringtausch zaehlt mit, aber nur, wo er etwas hergibt: fast jede Karte dort wird durchschaut oder falsch
     zugeordnet, sie waere sonst jedes Mal die schlechteste Faelschung. */
  const ring = s.ring && s.ring.kette || [], enttarnt = s.players.map((/** @type {IdtSpieler} */ p) => ({ uid: p.uid, name: p.label, ok: ring.filter((/** @type {any} */ x) => x.war !== p.uid && ((s.ring.tipps || {})[p.uid] || {})[x.karte] === x.war).length }));
  ring.forEach((/** @type {IdtRingSchritt} */ x) => {
    const k = s.ring.karten[x.karte];
    if (x.als === x.war || k.zensiert || k.text === IDT_SCHWEIGEN || !x.von || (!x.glaubt && x.treffer < x.von)) return;
    falsche.push({ text: k.text, frage: s.ring.frage, ziel: x.als, uid: x.war, opfer: x.glaubt, zeuge: false, von: x.von, daneben: x.von - x.glaubt });
  });
  const meiste = Math.max(0, ...enttarnt.map((/** @type {any} */ p) => p.ok)), spuerer = enttarnt.filter((/** @type {any} */ p) => p.ok === meiste);
  const gut = top(falsche.filter(x => x.opfer > 0), x => x.opfer * 10 + (x.zeuge ? 5 : 0) + x.text.length / 200);
  const schlecht = top(falsche.filter(x => !x.opfer && x.von > 1), x => x.von * 10 + x.text.length / 200);
  const verkannt = top(echte.filter(x => x.daneben > 1 && x.daneben * 2 > x.von), x => x.daneben * 10 + x.text.length / 200);
  const leute = s.players.map((/** @type {IdtSpieler} */ p) => ({ uid: p.uid, name: p.label, ...bilanz[p.uid] }));
  const kenner = top(leute.filter((/** @type {any} */ p) => p.ok > 0), p => p.ok * 10 + p.ok / p.tipps);
  const original = top(leute.filter((/** @type {any} */ p) => p.erkannt > 1 || (s.runden < 3 && p.erkannt > 0)), p => p.erkannt * 10 - p.ziel);
  const opfer = top(leute.filter((/** @type {any} */ p) => p.tipps - p.ok > 1), p => (p.tipps - p.ok) * 10 - p.ok);
  const karten = [
    schlecht && { art: 'pfusch', titel: 'Schlechteste Fälschung', text: schlecht.text, frage: schlecht.frage, uid: schlecht.uid, zusatz: `Sollte ${idtName(schlecht.ziel)} sein. Geglaubt hat es keiner.` },
    opfer && { art: 'opfer', titel: 'Glaubt einfach alles', text: `${opfer.name} lag ${opfer.tipps - opfer.ok}-mal daneben.`, frage: '', uid: opfer.uid, zusatz: 'Bitte keine Verträge unterschreiben' },
    verkannt && { art: 'verkannt', titel: 'Nicht mal selbst überzeugend', text: verkannt.text, frage: verkannt.frage, uid: verkannt.uid, zusatz: `Echt von ${idtName(verkannt.uid)}. ${verkannt.daneben} von ${verkannt.von} haben es nicht geglaubt.` },
    original && { art: 'original', titel: 'Unverwechselbar', text: `${original.name} wurde ${original.erkannt}-mal sofort erkannt.`, frage: '', uid: original.uid, zusatz: 'So redet sonst wirklich niemand' },
    kenner && { art: 'kenner', titel: 'Menschenkenner', text: `${kenner.name} lag ${kenner.ok}-mal richtig.`, frage: '', uid: kenner.uid, zusatz: `Bei ${mal(kenner.tipps, 'Fall', 'Fällen')} getippt. Unheimlich.` },
    ring.length && meiste > 1 && meiste * 2 >= ring.length - 1 && spuerer.length < 3 && { art: 'ring', titel: 'Hat den Ring gesprengt', text: `${spuerer.map((/** @type {any} */ p) => p.name).join(' und ')} ${spuerer.length > 1 ? 'haben je' : 'hat'} ${meiste} von ${ring.length - 1} enttarnt.`, frage: '', uid: spuerer[0].uid, zusatz: 'Mit so jemandem plant man keine Überraschungsparty' },
    gut && { art: 'faelschung', titel: 'Beste Fälschung', text: gut.text, frage: gut.frage, uid: gut.uid, zusatz: `Als ${idtName(gut.ziel)} verkleidet. ${mal(gut.opfer, 'ist', 'sind')} reingefallen.` },
  ].filter(Boolean);
  // Hoechstens sechs, das sind 36 Sekunden: „Glaubt einfach alles" ist nur Ersatz, wenn eine andere Karte fehlt.
  return karten.length > 6 ? karten.filter(k => k && k.art !== 'opfer') : karten;
}
/** Naechste Karte, von der Schau oder vom Knopf. Die Nummer kommt aus dem Knopf; er bekommt aber gleich die
 *  naechste, deshalb zaehlt ein Druck kurz nach dem Wechsel nicht. @param {number} i @param {boolean} [klick] */
function idtHighlight(i, klick){
  const s = idtState;
  if (klick && idtZuFrueh(idtSchau.seit)) return;
  if (i >= s.highlights.length) { if (s.phase === 'ehrung' ? i === 0 : i === s.hl + 1) idtFinish(); return; }
  if (!(s.phase === 'ehrung' && i === 0) && !(s.phase === 'highlight' && i === s.hl + 1)) return;
  s.hl = i;
  idtPhase('highlight');
  if (!idt3dLaeuft()) { if (idtMitStimme()) SFX.tick(); else SFX.point(); }
}
function idtFinish(){
  const s = idtState;
  if (s.phase !== 'highlight' && s.phase !== 'ehrung') return;
  s.active = false;
  idtSchau.seit = Date.now();
  idtPhase('done');
  setTimeout(updateGamemaster, IDT_KLICKSPERRE + 50);   // gibt die Knoepfe frei, siehe idtGmControlsHtml
  idtKanalZu(true);
  // Erst das letzte Wort, dann der Beifall.
  if (s.ansage) idtSpaeter(s.ansage.dauer, () => { if (screenActive('idt-screen')) SFX.fanfare(false); }); else SFX.fanfare(false);
}

/* ── Beamer ────────────────────────────────────────────────────────────── */

/** Spielt der Beamer gerade die 3D-Buehne? */
function idt3dLaeuft(){ try { return !!(boardWin && !boardWin.closed && /** @type {any} */ (boardWin).idt3dAn); } catch { return false; } }
/** Vom Beamerfenster geholt: sein eigener AudioContext bliebe ohne Klick stumm. */
function idtTonquelle(){ return SFX.ctx(); }
/** Alles, was die 3D-Buehne wissen muss, genau nach Absprache. Das Attribut haengt im Beamerfenster und
 *  waere dort nachzulesen: vor der Aufloesung steht nichts darin, was sie verraet. Auch „fertig" nicht -
 *  wer nicht tippt, waere sonst als Faelscher zu erkennen. */
function idtStandFuer3d(){
  const s = idtState, f = idtFallJetzt(), art = idtEingabeArt(), auf = s.schritt === 'aufloesung', t = idtTippStand();
  const muss = art === 'fragen' || art === 'antworten' ? idtMuss() : [], zeuge = f && idtByUid(f.frager);
  if (s.phase === 'ring') muss.push(...(art ? idtMuss() : []));
  const fertig = (/** @type {IdtSpieler} */ p) => s.phase === 'ring' && s.schritt === 'sichtung' ? true : art === 'tippen' ? !!zeuge && p.uid === zeuge.uid && idtEingabe(p).fertig : !!art && (!muss.includes(p) || idtEingabe(p).fertig);
  return JSON.stringify({
    phase: s.phase, start: s.start, filmStart: s.phase === 'film' ? s.filmStart : 0, runde: s.runde + 1, runden: s.runden, art: idtArt(), faktor: idtFaktor(), wort: idtWort(),
    // hlStart: Davids Satz vor der ersten Karte, in Sekunden ab Beginn der Ehrung. Steht von Anfang an da, denn jede
    // Aenderung hier liesse die Ehrung von vorn beginnen. zeiten: wann welche Stufe des Podiums dran ist.
    ansage: s.ansage, hlStart: s.phase === 'ehrung' ? idtSchau.start : null, zeiten: s.phase === 'ehrung' ? idtEhrungZeiten() : null,
    spieler: s.players.map((/** @type {IdtSpieler} */ p) => ({ uid: p.uid, name: p.label, figur: p.figur, avatar: p.avatar || '', color: p.color || '', punkte: idtPunkteZeigen(p), fertig: fertig(p) })),
    zeitEnde: art ? s.zeitEnde : 0,
    fall: f ? { nr: s.nr + 1, von: s.faelle.length, schritt: s.schritt, ziel: f.ziel, frager: f.frager, frage: f.frage,
      antworten: s.schritt === 'frage' ? ['', ''] : idtTexte(f), beide: idtArt() === 'doppelt', getippt: t.done, tipper: t.total,
      loesung: auf ? { art: f.art || '', echt: f.echt, unter: f.unter, wahl: f.wahl, tipps: [0, 1, 2].map(w => Object.values(f.tipps).filter(x => x === w).length), richtig: f.wahl === (f.echt < 0 ? 2 : f.echt), punkte: f.punkte } : null } : null,
    ring: s.phase === 'ring' ? idtRingFuer3d() : null, kettenStart: s.phase === 'ring' && s.schritt === 'aufloesung' ? s.ring.kettenStart : 0,
    stand: s.phase === 'stand' || s.phase === 'done' ? idtStand() : null,
    podium: s.phase === 'ehrung' ? idtPodium() : null,
    hl: s.phase === 'highlight' ? s.highlights[s.hl] || null : null,
  });
}
function idtStand(){
  const s = idtState;
  return s.players.map((/** @type {IdtSpieler} */ p) => ({ uid: p.uid, punkte: p.score, plus: p.score - (s.vorher[p.uid] || 0) })).sort((/** @type {any} */ a, /** @type {any} */ b) => b.punkte - a.punkte || b.plus - a.plus);
}

/* ── Anzeige: der Raum fuer die Gegenueberstellung ─────────────────────── */

/** @param {string} t */
function idtLaenge(t){ return t.length > 115 ? 'xl' : t.length > 70 ? 'l' : t.length > 32 ? 'm' : 's'; }
/** @param {string} uid @param {string} ort macht die Schnittmasken im Dokument eindeutig */
function idtKopfbild(uid, ort){ const p = idtByUid(uid); return p ? idtFigurSvg(p.figur, { nur: 'kopf', id: ort }) : ''; }
/** Alle nebeneinander an der Messlatte. @param {(p:IdtSpieler) => string} klasse */
function idtReiheHtml(klasse){
  const l = idtState.players;
  return `<div class="idt-reihe" style="--n:${l.length}">${l.map((/** @type {IdtSpieler} */ p, /** @type {number} */ i) => `<div class="idt-steht ${klasse(p)}${p.label.length > 8 && l.length > 6 ? ' lang' : ''}" style="--i:${i}">${idtFigurSvg(p.figur, { id: 'r' + i })}<b>${escapeHtml(p.label)}</b></div>`).join('')}</div>`;
}
/** @param {string} klein @param {string} gross @param {string} unter */
function idtTitelHtml(klein, gross, unter){ return `<div class="idt-titel"><span>${klein}</span><h2>${gross}</h2><p>${unter}</p></div>`; }

function idtFallHtml(){
  const s = idtState, f = idtFallJetzt();
  if (!f) return '';
  const auf = s.schritt === 'aufloesung', z = idtByUid(f.ziel), texte = idtTexte(f), loesung = f.echt < 0 ? 2 : f.echt, frage = s.schritt === 'frage';
  const ziel = escapeHtml(idtName(f.ziel)), frager = escapeHtml(idtName(f.frager));
  /** @param {number} i */
  const platz = i => {
    const u = f.unter[i], p = auf && u ? idtByUid(u) : null, tipps = auf ? Object.values(f.tipps).filter(x => x === i).length : 0;
    return `<div class="idt-platz p${i + 1}${auf ? (u ? ' falsch' : ' echt') : ''}${auf && f.wahl === i ? ' gewaehlt' : ''}">
      <div class="idt-figur">${p && z ? idtFigurSvg(p.figur, { maske: z.figur, id: 'p' + i }) : z ? idtFigurSvg(z.figur, { id: 'p' + i }) : ''}</div>
      <div class="idt-tafel"><div class="idt-text ${idtLaenge(texte[i])}">${frage ? '' : escapeHtml(texte[i])}</div>
        <i class="idt-hand l">${z ? idtHandSvg(z.figur, false) : ''}</i><i class="idt-hand r">${z ? idtHandSvg(z.figur, true) : ''}</i>
        ${auf ? `<b class="idt-stempel">${u ? 'Falsch' : 'Echt'}</b>` : ''}</div>
      <div class="idt-nummer">${i + 1}</div>
      ${auf ? `<div class="idt-wahrheit">${u ? `Das war ${escapeHtml(idtName(u))}` : `Wirklich ${ziel}`}${tipps ? `<small>${tipps} ${tipps === 1 ? 'Tipp' : 'Tipps'}</small>` : ''}</div>` : ''}</div>`;
  };
  const wahl = f.wahl === null ? `${frager} schweigt.` : f.wahl === 2 ? `${frager} sagt: beide falsch!` : `${frager} sagt: Platz ${f.wahl + 1}!`;
  const beide = auf ? Object.values(f.tipps).filter(x => x === 2).length : 0;
  const punkte = f.punkte.filter(x => x.plus > 0);
  return `<div class="idt-frage ${idtLaenge(f.frage)}"><div class="idt-zeuge">${idtKopfbild(f.frager, 'z')}</div>
      <div><span>${frager} fragt ${ziel}</span><q>${escapeHtml(f.frage)}</q></div></div>
    <div class="idt-paar">${platz(0)}${platz(1)}</div>
    <div class="idt-fuss">${frage ? `<span>Zwei behaupten, sie sind ${ziel}.</span>`
      : !auf ? `<span class="idt-ruf">Wer ist der echte ${ziel}?</span><span id="idt-getippt"></span>${idtArt() === 'doppelt' ? '<span class="idt-warn">Vielleicht lügen beide</span>' : ''}${idtWort() ? `<span class="idt-warn">Pflichtwort: ${escapeHtml(idtWort())}</span>` : ''}`
      : `<span class="idt-wahl ${f.wahl === loesung ? 'gut' : 'schlecht'}">${wahl}${beide ? `<small>Beide falsch: ${beide} ${beide === 1 ? 'Tipp' : 'Tipps'}</small>` : ''}</span>
        <span class="idt-punkte">${punkte.length ? punkte.map(x => `<b>${escapeHtml(idtName(x.uid))} +${x.plus}</b>`).join('') : '<b class="null">Punkte für niemanden</b>'}</span>`}</div>`;
}
function idtRegelHtml(){
  const s = idtState, art = idtArt(), r = IDT_REGELN[art];
  return idtTitelHtml(s.runden > 1 ? `Runde ${s.runde + 1} von ${s.runden}` : 'Eine Runde, keine Gnade', r.titel, escapeHtml(r.text))
    + (art === 'wort' ? `<div class="idt-wort" style="--z:${Math.max(6, s.wort.length)}">${escapeHtml(s.wort)}</div>`
      : `<div class="idt-paar klein">${[0, 1].map(i => `<div class="idt-platz p${i + 1}"><div class="idt-figur">${idtFigurSvg(idtRegelFigur(), { id: 'g' + i })}</div><div class="idt-nummer">${i + 1}</div></div>`).join('')}</div>
        ${art === 'doppelt' ? '<div class="idt-mal">×2</div>' : ''}`);
}
/** Irgendwer vom Tisch, je Runde ein anderer. */
function idtRegelFigur(){ const l = idtState.players; return l.length ? l[idtState.runde % l.length].figur : idtZufallsFigur('kai'); }
function idtRangHtml(){
  const s = idtState, l = idtStand(), done = s.phase === 'done';
  return `<div class="idt-liste${l.length > 5 ? ' zwei' : ''}" style="--z:${l.length > 5 ? Math.ceil(l.length / 2) : l.length}">${l.map((/** @type {any} */ x, /** @type {number} */ i) => { const rang = l.findIndex((/** @type {any} */ y) => y.punkte === x.punkte) + 1; return `<div class="${rang === 1 && x.punkte ? 'vorn' : ''}" style="--i:${i}">
      <i>${rang}.</i><span class="bild">${idtKopfbild(x.uid, 's' + i)}</span><b>${escapeHtml(idtName(x.uid))}</b>${!done && x.plus ? `<em>+${x.plus}</em>` : '<em></em>'}<strong>${x.punkte}</strong></div>`; }).join('')}</div>`;
}
function idtInhaltHtml(){
  const s = idtState;
  if (s.phase === 'film') return idtTitelHtml('Der Film läuft auf der Leinwand', 'Identitäter', '') + idtReiheHtml(() => '');
  if (s.phase === 'ring') return idtRingHtml();
  if (s.phase === 'intro') return idtTitelHtml('Gegenüberstellung', 'Identitäter', 'Einer ist echt. Einer lügt. Verdächtig sind alle.') + idtReiheHtml(() => '');
  if (s.phase === 'regel') return idtRegelHtml();
  if (s.phase === 'fragen' || s.phase === 'antworten') return idtTitelHtml(s.phase === 'fragen' ? 'Schreibt auf euren Handys' : idtArt() === 'doppelt' ? 'Vielleicht lügt ihr diesmal zu zweit' : 'Einmal ehrlich, einmal gelogen',
      s.phase === 'fragen' ? 'Stellt eure Frage' : 'Jetzt wird gefälscht',
      s.phase === 'fragen' ? 'Eine, auf die nur der Echte so antworten würde.' : idtWort() ? `In jede Antwort muss: <mark>${escapeHtml(idtWort())}</mark>` : 'Schreibt wie euer Opfer. Auch die Tippfehler.')
    + idtReiheHtml(() => 'wartet') + '<div class="idt-zaehler" id="idt-zaehler"></div>';
  if (s.phase === 'fall') return idtFallHtml();
  if (s.phase === 'stand') return idtTitelHtml(idtRingFolgt() ? 'Zum letzten Mal vor dem Finale' : `Nach Runde ${s.runde + 1} von ${s.runden}`, 'Zwischenstand', '') + idtRangHtml();
  if (s.phase === 'ehrung'){
    const pod = idtPodium(), z = idtEhrungZeiten();
    return idtTitelHtml('Die Akte wird geschlossen', 'Siegerehrung', '') + `<div class="idt-podium">${pod.map((st, i) => `<div class="s${i + 1}" style="--t:${z[i]}s;--m:${st.uids.length}">
      <div class="leute">${st.uids.map((u, j) => { const p = idtByUid(u); return p ? idtFigurSvg(p.figur, { id: 'e' + i + '_' + j }) : ''; }).join('')}</div>
      <div class="idt-klotz"><b>${st.uids.map(u => escapeHtml(idtName(u))).join(' & ')}</b><span>${st.punkte} ${st.punkte === 1 ? 'Punkt' : 'Punkte'}</span><em>${st.platz}</em></div></div>`).join('')}</div>`;
  }
  if (s.phase === 'highlight'){
    const h = s.highlights[s.hl], p = h && idtByUid(h.uid);
    return !h ? '' : `<div class="idt-karte"><div class="idt-bild">${p ? idtFigurSvg(p.figur, { id: 'h' }) : ''}</div><div class="idt-zettel"><span>${escapeHtml(h.titel)}</span>
      ${h.frage ? `<q>${escapeHtml(h.frage)}</q>` : ''}<p class="${idtLaenge(h.text)}">${escapeHtml(h.text)}</p>${h.frage && p ? `<b>${escapeHtml(p.label)}</b>` : ''}<small>${escapeHtml(h.zusatz)}</small></div></div>`;
  }
  const l = idtStand(), top = l.filter((/** @type {any} */ x) => x.punkte === l[0].punkte);
  return idtTitelHtml('Fall gelöst', top.length === 1 ? escapeHtml(idtName(top[0].uid)) + ' gewinnt!' : 'Gleichstand!', escapeHtml(s.bericht || (top.length > 1 ? top.map((/** @type {any} */ x) => idtName(x.uid)).join(' & ') : 'Alle anderen dürfen wieder sie selbst sein.'))) + idtRangHtml()
    + '<small class="idt-musik">Musik: Kevin MacLeod (incompetech.com), CC BY 4.0</small>';   // Lizenzpflicht, in 3D steht es auf der Latte am Buehnenrand
}
function idtRender(){
  const s = idtState, b = document.getElementById('idt-buehne');
  IDT_MUSIK.anwerfen();
  idtSchauUhr();
  setText('idt-runde', s.phase === 'ring' ? (s.schritt === 'erklaerung' ? '' : 'Finale') : ['film', 'intro', 'regel', 'stand', 'ehrung', 'highlight', 'done'].includes(s.phase) ? '' : s.phase === 'fall' ? `Fall ${s.nr + 1} von ${s.faelle.length}` : `Runde ${s.runde + 1} von ${s.runden}`);
  setHtml('idt-buehne', `<div class="idt-wand"><div class="idt-latte">${[200, 190, 180, 170, 160, 150].map(n => `<i><b>${n}</b><b>${n}</b></i>`).join('')}</div></div><div class="idt-boden"></div>
    <div class="idt-inhalt">${idtInhaltHtml()}</div><div class="idt-dunkel"></div>`);
  if (b){
    b.className = 'idt-buehne p-' + s.phase + (s.phase === 'fall' ? ' f-' + s.schritt : s.phase === 'ring' ? ' r-' + s.schritt + (s.ring.fertig ? ' r-fertig' : '') : '');
    // Wird mitten in der Aufloesung neu gezeichnet, laufen die Animationen dort weiter, wo sie waren.
    b.style.setProperty('--ab', (-Math.min(60, Math.max(0, (Date.now() - (s.phase === 'ring' ? idtRingBildStart() : s.start)) / 1000))).toFixed(2) + 's');
    b.dataset.spiel = idtStandFuer3d();
  }
  idtFortschrittZeigen();
  updateGamemaster();
}
/** Nur Haken und Zahlen, ohne die Buehne neu aufzubauen. */
function idtFortschrittZeigen(){
  const s = idtState, art = idtEingabeArt(), b = document.getElementById('idt-buehne');
  if (!art || !b) return;
  if (art === 'tippen'){
    const t = idtTippStand();
    setText('idt-getippt', t.total > 1 ? `${t.done} von ${t.total} haben getippt` : t.done ? 'Der Zeuge hat entschieden' : 'Der Zeuge überlegt');
  } else {
    const muss = idtMuss(), f = idtFortschritt();
    b.querySelectorAll('.idt-steht').forEach((el, i) => { const p = s.players[i]; if (p) { el.classList.toggle('da', !muss.includes(p) || idtEingabe(p).fertig); el.classList.toggle('weg', !muss.includes(p)); } });
    setText('idt-zaehler', f.done < f.total ? `${f.done} von ${f.total} fertig` : 'Alle fertig!');
  }
  const neu = idtStandFuer3d();
  if (b.dataset.spiel !== neu) b.dataset.spiel = neu;
}

/* ── Editor: Fragen und Pflichtwoerter ─────────────────────────────────── */

/** @type {{fragen:boolean,woerter:boolean,ring:boolean}} */
const idtBulk = { fragen: false, woerter: false, ring: false };
/** @type {Record<string,{max:number,einzahl:string,mehrzahl:string,hinweis:string,label:string,vor:string,feld:string}>} */
const IDT_EDIT = {
  fragen: { max: IDT_MAX_FRAGE, einzahl: 'Fragevorschlag', mehrzahl: 'Fragevorschläge', hinweis: 'Gut sind Fragen, auf die jeder anders antwortet. Eine Zahl oder ein Ja reicht nicht.', label: 'Eine Frage pro Zeile.', vor: 'Was bringt dich auf die Palme?&#10;Worauf bist du heimlich stolz?', feld: 'Frage' },
  woerter: { max: 40, einzahl: 'Pflichtwort', mehrzahl: 'Pflichtwörter', hinweis: 'Je sperriger, desto besser. Es muss in jede Antwort der Runde.', label: 'Ein Wort pro Zeile.', vor: 'Gurkenwasser&#10;Bausparvertrag', feld: 'Wort' },
  ring: { max: IDT_MAX_FRAGE, einzahl: 'Finalfrage', mehrzahl: 'Finalfragen', hinweis: 'Für den Ringtausch: alle bekommen dieselbe Frage und antworten als jemand anderes. Gut ist, wo man hört, wer redet.', label: 'Eine Finalfrage pro Zeile.', vor: 'Deine Verteidigung vor Gericht&#10;Deine letzte Nachricht, bevor der Akku ausgeht', feld: 'Finalfrage' },
};
function renderIdtEditor(){
  setHtml('idt-editor', Object.keys(IDT_EDIT).map(art => {
    const e = IDT_EDIT[art], l = /** @type {any} */ (idtData)[art], auf = /** @type {any} */ (idtBulk)[art];
    return `<div class="editor-toolbar"><span class="pih-card-head">${l.length} ${l.length === 1 ? e.einzahl : e.mehrzahl}</span>
        <button class="btn btn-secondary btn-xs" onclick="idtToggleBulk('${art}')">${auf ? '✕ Abbrechen' : '⇊ Mehrere einfügen'}</button></div>
      <div class="hint-line">${e.hinweis}</div>
      ${auf ? bulkPanelHtml({ id: 'idt-bulk-' + art, label: e.label, placeholder: e.vor, onAdd: `idtBulkAdd('${art}')` }) : ''}
      <div class="idt-zeilen ${art}">${l.map((/** @type {string} */ t, /** @type {number} */ i) => `<div class="idt-zeile"><span>${i + 1}.</span>
        <input type="text" id="idt-${art}-${i}" value="${escAttr(t)}" placeholder="${e.feld}" maxlength="${e.max}" oninput="idtSetZeile('${art}', ${i}, this.value)">
        <button tabindex="-1" class="btn btn-danger" onclick="idtDeleteZeile('${art}', ${i})" title="Löschen">🗑</button></div>`).join('') || '<div class="hint-line">Noch nichts da.</div>'}</div>`;
  }).join('<div class="idt-trenner"></div>'));
}
/** @param {string} art @returns {string[]} */
function idtZeilen(art){ return art === 'woerter' ? idtData.woerter : art === 'ring' ? idtData.ring : idtData.fragen; }
/** @param {string} art @param {number} i @param {string} v */
function idtSetZeile(art, i, v){ idtZeilen(art)[i] = v; idtSave(); }
/** @param {string} art */
function idtAddZeile(art){
  const l = idtZeilen(art);
  l.push(''); idtSave(); renderIdtEditor();
  const el = document.getElementById(`idt-${art}-${l.length - 1}`);
  if (el) { el.focus(); el.scrollIntoView({ block: 'center' }); }
}
/** @param {string} art @param {number} i */
function idtDeleteZeile(art, i){
  const l = idtZeilen(art);
  if (l[i] && !confirm(`„${l[i]}“ löschen?`)) return;
  l.splice(i, 1); idtSave(); renderIdtEditor();
}
/** @param {'fragen'|'woerter'|'ring'} art */
function idtToggleBulk(art){ idtBulk[art] = !idtBulk[art]; renderIdtEditor(); }
/** @param {'fragen'|'woerter'|'ring'} art */
function idtBulkAdd(art){
  const neu = idtListe(bulkLines('idt-bulk-' + art), IDT_EDIT[art].max), l = idtZeilen(art);
  if (!neu.length) return;
  neu.forEach(t => { if (!l.includes(t)) l.push(t); });
  idtBulk[art] = false;
  idtSave(); renderIdtEditor();
}
function idtVorgabe(){
  if (!confirm('Eigene Änderungen verwerfen und die mitgelieferten Fragen und Wörter laden?')) return;
  idtData = { fragen: IDT_FRAGEN.slice(), woerter: IDT_WOERTER.slice(), ring: IDT_RINGFRAGEN.slice() };
  idtSave(); renderIdtEditor();
}

/* ── Figuren im Setup ──────────────────────────────────────────────────── */

let idtFigurOffen = '', idtVorgezeichnet = false;
/** Beim ersten Malen uebersetzt der Browser seine Grafikprogramme fuer die gezeichneten Figuren, gemessen rund
 *  eine halbe Sekunde. Hauptfenster und Beamer teilen sich die Grafikkarte: mitten im Auftritt stuende die
 *  3D-Buehne so lange still. Darum hier einmal winzig, mit allem, was spaeter vorkommt (Filter, Maske, Kopf). */
function idtVorzeichnen(){
  if (idtVorgezeichnet) return;
  idtVorgezeichnet = true;
  const d = document.createElement('div'), f = idtFigurSauber({ haar: 'lang', brille: 'rund', bart: 'henri', kleidung: 'hemd', muster: 'karo', extra: 'kette' }), g = idtFigurSauber({ haar: 'locken', brille: 'eckig', bart: 'voll', extra: 'muetze', kleidung: 'hoodie' });
  d.className = 'idt-vorab'; d.setAttribute('aria-hidden', 'true');
  const wand = '<div class="idt-wand"><div class="idt-latte"><i><b>200</b><b>200</b></i></div></div><div class="idt-boden"></div>', b = (/** @type {string} */ kl, /** @type {string} */ inhalt) => `<div class="idt-buehne ${kl}">${wand}<div class="idt-inhalt">${inhalt}</div><div class="idt-dunkel"></div></div>`;
  const platz = (/** @type {number} */ i, /** @type {string} */ kl) => `<div class="idt-platz p${i} ${kl}"><div class="idt-figur">${idtFigurSvg(f, kl === 'falsch' ? { id: 'vor' + i, maske: g } : { id: 'vor' + i })}</div><div class="idt-tafel"><div class="idt-text">A</div><i class="idt-hand l">${idtHandSvg(f, false)}</i><b class="idt-stempel">A</b></div><div class="idt-nummer">${i}</div></div>`;
  const frage = `<div class="idt-frage"><div class="idt-zeuge">${idtFigurSvg(g, { id: 'vor7', nur: 'kopf' })}</div><div><span>A</span><q>A</q></div></div>`;
  d.innerHTML = b('p-intro', idtTitelHtml('A', 'A', 'A') + `<div class="idt-reihe" style="--n:2"><div class="idt-steht">${idtFigurSvg(g, { id: 'vor8' })}<b>A</b></div><div class="idt-steht wartet">${idtFigurSvg(f, { id: 'vor9' })}<b>A</b></div></div>`)
    + b('p-fall f-frage', frage + `<div class="idt-paar">${platz(1, '')}${platz(2, '')}</div>`) + b('p-fall f-aufloesung', frage + `<div class="idt-paar">${platz(3, 'echt')}${platz(4, 'falsch')}</div>`);
  document.body.appendChild(d);
  window.setTimeout(() => d.remove(), 5000);
}
/** Gerufen aus roster.js, sobald sich die Auswahl aendert. */
function renderIdtFiguren(){
  idtVorzeichnen();
  const l = rosterContestants('idt').filter(p => p.key);
  if (!l.some(p => p.key === idtFigurOffen)) idtFigurOffen = '';
  setText('idt-anzahl', l.length < IDT_MIN ? `Noch ${IDT_MIN - l.length} ${IDT_MIN - l.length === 1 ? 'Person fehlt' : 'Leute fehlen'}: es braucht mindestens drei mit Handy.` : l.length > IDT_MAX ? `${l.length} sind zu viele, bei zehn ist Schluss.` : `${l.length} spielen mit. Das macht ${l.length} Fälle je Runde.`);
  const offen = l.find(p => p.key === idtFigurOffen);
  setHtml('idt-figuren', !l.length ? '<div class="hint-line">Sobald jemand mitspielt, steht hier seine Figur.</div>'
    : `<div class="idt-galerie">${l.map((p, i) => `<button class="${p.key === idtFigurOffen ? 'an' : ''}" onclick="idtFigurWahl(${escJsArg(p.key)})">${idtFigurSvg(idtFigurVon(p.key, p.name), { nur: 'kopf', id: 'v' + i })}<span>${escapeHtml(p.name)}</span></button>`).join('')}</div>
      ${offen ? idtFigurEditorHtml(offen) : '<div class="hint-line">Antippen, um jemanden umzuhäkeln.</div>'}`);
}
/** @param {any} p */
function idtFigurEditorHtml(p){
  /** @type {any} */ const f = idtFigurVon(p.key, p.name), frei = IDT_FARBEN_FREI;
  return `<div class="idt-werkbank"><div class="idt-vorschau">${idtFigurSvg(f, { id: 'gross' })}<b>${escapeHtml(p.name)}</b>
      <button class="btn btn-secondary btn-sm" onclick="idtFigurWuerfeln()">Würfeln</button><button class="btn btn-secondary btn-sm" onclick="idtFigurZurueck()">Zurücksetzen</button></div>
    <div class="idt-felder">${Object.keys(IDT_FELDER).filter(k => !IDT_NUR[k] || IDT_NUR[k](f)).map(k => `<div class="idt-feld"><span>${IDT_FELDER[k]}</span><div>${IDT_FARBEN[k] || frei[k]
      ? (frei[k] ? `<button class="${f[k] ? '' : 'an'}" onclick="idtFigurFeld('${k}','')">${frei[k].ohne}</button>` : '') + (IDT_FARBEN[k] || frei[k].l).map(c => `<button class="farbe${f[k] === c ? ' an' : ''}" style="background:${c}" onclick="idtFigurFeld('${k}','${c}')" aria-label="${IDT_FELDER[k]} ${c}"></button>`).join('')
        + `<label class="farbe frei${!f[k] || (IDT_FARBEN[k] || frei[k].l).includes(f[k]) ? '' : ' an'}" title="Eigene Farbe"><input type="color" value="${escAttr(f[k] || (k === 'bartfarbe' ? f.haarfarbe : '#2B1C14'))}" onchange="idtFigurFeld('${k}', this.value)" aria-label="${IDT_FELDER[k]}: eigene Farbe">eigene</label>`
      : IDT_SCHALTER.includes(k) ? [false, true].map(w => `<button class="${!!f[k] === w ? 'an' : ''}" onclick="idtFigurFeld('${k}',${w})">${w ? k : 'ordentlich'}</button>`).join('')
      : IDT_WERTE[k].map(w => `<button class="${f[k] === w ? 'an' : ''}" onclick="idtFigurFeld('${k}','${w}')">${IDT_WORTE[k + ' ' + w] || IDT_WORTE[w] || w}</button>`).join('')}</div></div>`).join('')}</div></div>`;
}
/** @param {string} key */
function idtFigurWahl(key){ idtFigurOffen = idtFigurOffen === key ? '' : key; renderIdtFiguren(); }
/** @param {string} feld @param {string|boolean} wert */
function idtFigurFeld(feld, wert){ if (!idtFigurOffen) return; idtFigurSetzen(idtFigurOffen, /** @type {any} */ ({ ...idtFigurVon(idtFigurOffen, idtNameZu(idtFigurOffen)), [feld]: wert })); renderIdtFiguren(); }
function idtFigurWuerfeln(){ if (!idtFigurOffen) return; idtFigurSetzen(idtFigurOffen, idtZufallsFigur(idtFigurOffen + Math.random())); renderIdtFiguren(); }
/** @param {string} key */
function idtNameZu(key){ const p = (allPlayers || []).find(a => a.key === key); return p ? p.name : key; }
function idtFigurZurueck(){ if (!idtFigurOffen) return; idtFigurSetzen(idtFigurOffen, null); renderIdtFiguren(); }

/** Alle, die mitspielen, dazu alle eingelesenen, auch wenn ihr Account noch fehlt. Weitere Namen bleiben dran. */
function exportIdtFiguren(){
  const l = idtEingelesen.map(x => ({ ...x }));
  rosterContestants('idt').forEach(p => {
    if (!p.key) return;
    const alt = idtEintragZu(p.name) || idtEintragZu(p.key), figur = idtFigurVon(p.key, p.name);
    if (alt) l[idtEingelesen.indexOf(alt)].figur = figur; else l.push(idtEintrag([p.name], figur));
  });
  downloadJSON({ figuren: l.map(x => x.namen.length ? x : { name: x.name, figur: x.figur }) }, 'identitaeter-figuren.json');
}
/** Datei { figuren:[{ name, namen, figur }] }, namen = weitere Account-Namen derselben Person. Bleibt auf diesem Rechner. @param {any} e */
function importIdtFiguren(e){
  readJsonFile(e, (/** @type {any} */ d) => {
    const l = idtFigurenAus(d);
    if (!l.length) throw new Error('Datei braucht eine Liste "figuren" mit name und figur');
    idtFigurenMerken(l);
    renderIdtFiguren();
    const da = l.filter(x => (allPlayers || []).some(p => idtNamenVon(x).some(n => idtNameGlatt(p.name) === idtNameGlatt(n)))).length, rest = l.length - da;
    setText('idt-figuren-info', `${l.length} ${l.length === 1 ? 'Figur' : 'Figuren'} geladen, ${da} davon ${da === 1 ? 'hat' : 'haben'} schon einen Account.${rest ? ' Der Rest wartet, bis sich jemand mit dem Namen anmeldet.' : ''}`);
  });
}

/* ── Speichern ─────────────────────────────────────────────────────────── */

function exportIdt(){ downloadJSON(idtData, 'identitaeter.json'); }
/** Datei mit „fragen", „woerter" und/oder „ring"; eine nackte Liste gilt als Fragen. @param {any} e */
function importIdt(e){
  readJsonFile(e, (/** @type {any} */ d) => {
    const f = idtListe(Array.isArray(d) ? d : d && d.fragen, IDT_MAX_FRAGE), w = idtListe(d && d.woerter, 40), g = idtListe(d && d.ring, IDT_MAX_FRAGE);
    if (!f.length && !w.length && !g.length) throw new Error('Datei braucht eine Liste "fragen", "woerter" oder "ring"');
    if (f.length) idtData.fragen = f;
    if (w.length) idtData.woerter = w;
    if (g.length) idtData.ring = g;
    idtSave(); renderIdtEditor();
  });
}
function idtSave(){ return storeSaveData('idtData', idtData, 'Die Fragen (Identitäter)'); }
function idtLoad(){
  const d = storeGetJson('idtData');
  if (!d || typeof d !== 'object') return;
  const nur = (/** @type {any} */ l) => l.filter((/** @type {any} */ t) => typeof t === 'string');
  if (Array.isArray(d.fragen)) idtData.fragen = nur(d.fragen);
  if (Array.isArray(d.woerter)) idtData.woerter = nur(d.woerter);
  if (Array.isArray(d.ring)) idtData.ring = nur(d.ring);   // fehlt in Listen von vor dem Ringtausch: dann die mitgelieferten
}
idtLoad();
function idtSaveSettings(){
  const s = idtState;
  storeSetJson('idtSettings', { v: 2, runden: s.runden, zeiten: s.zeiten, finale: s.mitFinale ? 'an' : 'aus', tourMode: fieldVal('idt-tour-mode') });
}
function idtLoadSettings(){
  const s = storeGetJson('idtSettings');
  if (!s) return;
  if (s.runden != null) fieldSet('idt-rounds', s.runden);
  if (s.finale === 'an' || s.finale === 'aus') fieldSet('idt-finale', s.finale);
  ['fragen', 'antworten', 'tippen', 'ringschreiben', 'ringzuordnen'].forEach(k => { if (s.zeiten && s.zeiten[k] != null) fieldSet('idt-t-' + k, s.zeiten[k]); });
  if (s.tourMode === 'team' || s.tourMode === 'einzel') fieldSet('idt-tour-mode', s.tourMode);
}
/** Nach dem Neuladen (js/resume.js): dieselbe Phase, offene Eingaben laufen weiter. @param {any} stand */
function idtFortsetzen(stand){
  idtTimerWeg();
  /* Ein Stand von vor dem Ringtausch hat keine arten: seine letzte Runde war die mit „beide falsch", damals
     noch Finale genannt. Er spielt so zu Ende, ohne ein neues Finale anzuhaengen. */
  const alt = !Array.isArray(stand.arten), n = Math.max(1, Math.min(4, stand.runden || 3));
  Object.assign(idtState, { ring: null, filmStart: 0 }, stand, { timerInt: null, ansage: null }, alt ? { mitFinale: false, arten: [['normal'], ['normal', 'doppelt'], ['normal', 'wort', 'doppelt'], ['normal', 'wort', 'wort', 'doppelt']][n - 1] } : {});
  const s = idtState;
  s.arten = s.arten.map((/** @type {string} */ a) => a === 'finale' ? 'doppelt' : a);
  s.zeiten = { ringschreiben: 90, ringzuordnen: 120, ...s.zeiten };
  if (!Array.isArray(s.ringFragen) || !s.ringFragen.length) { s.ringFragen = shuffled(IDT_RINGFRAGEN); s.ringPos = 0; }
  if (s.phase === 'film') { s.phase = 'intro'; s.start = Date.now(); }   // der Film faengt nicht noch einmal an
  if (s.phase === 'ring' && !s.ring) s.phase = 'stand';                  // kaputter Stand: lieber einen Schritt zurueck als weisse Leinwand
  idtStimmenLaden();
  ensurePlayersConnected();
  showScreen('idt-screen');
  // Waehrend des Neuladens abgelaufen: 15 s, damit die Handys wieder da sind.
  if (idtEingabeArt() && s.zeitEnde && s.zeitEnde < Date.now() + 5000) { s.zeitEnde = Date.now() + 15000; s.timeUp = false; }
  idtKanalAbgleich(false);
  idtRender();
  idtUhrLauf();
  idtWeiterUhr();
}

/* ── Intro und Anleitung ───────────────────────────────────────────────── */

function idtIntroThenGame(){
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const old = document.querySelector('.black-backdrop');
  if (old) old.remove();
  addBlackBackdrop();
  openGamemaster();
  runIntroThen(() => {
    const ov = document.createElement('div');
    ov.className = 'intro-overlay';
    ov.innerHTML = `<div class="game-intro-sign" data-idt>${gameCardIcon('idt')}</div>`;
    document.body.appendChild(ov);
    idtStimmenLaden();
    ov.addEventListener('click', () => closeOverlay(ov, () => idtFilmBereit(da => { if (da) idtFilmStart(); else runTutorial(idtTutorialSlides(), idtLos); })));
  });
}
/** Statt einer Titelkarte: der Raum mit allen Verdaechtigen (Phase 'intro'). */
function idtLos(){
  if (!idtState.active) return;
  idtState.start = Date.now();
  showScreen('idt-screen');
  idtRender();
  fadeOutBackdrop(document.querySelector('.black-backdrop'));
}
function showIdtTutorial(){ runTutorial(idtTutorialSlides()); }
function idtTutorialSlides(){
  const kai = idtZufallsFigur('kai'), lena = { ...idtZufallsFigur('lena'), haar: 'locken' }, arten = idtArten(parseInt(fieldVal('idt-rounds'), 10) || 3);
  const bild = (/** @type {any} */ f, /** @type {string} */ id, /** @type {any} */ o = {}) => `<div class="idt-tut-figur">${idtFigurSvg(f, { nur: 'kopf', id: 't' + id, ...o })}</div>`;
  const titel = (/** @type {string} */ t) => `<div class="tut-big tut-white" style="font-size:2.3rem;">${t}</div>`;
  return [
    `<div class="idt-tut-reihe">${bild(kai, '1')}<i>1</i><i>2</i>${bild(kai, '2')}</div>
     <div class="tut-big tut-gold" style="font-size:3rem;">Identitäter</div>
     <div class="tut-sub">Zwei behaupten, sie sind Kai.<br>Einer davon lügt wie gedruckt.</div>`,
    `${titel('Erst fragen, dann lügen')}
     <div class="tut-sub">Du stellst <b>einem</b> von uns eine Frage.<br>Danach beantwortest du zwei: eine als <b>du selbst</b>, eine als <b>jemand anderes</b>.<br>Schreib wie dein Opfer. Auch die Tippfehler.</div>`,
    `<div class="idt-tut-reihe">${bild(lena, '3', { maske: kai })}<i class="pfeil">→</i>${bild(lena, '4')}</div>
     ${titel('Wer ist der Echte?')}
     <div class="tut-sub">Wer gefragt hat, ist der <b>Zeuge</b> und entscheidet. Alle anderen tippen heimlich mit.<br>Echter und Fälscher machen ein Pokerface. Dann fällt die Maske.</div>`,
    `${titel('Dafür gibt es Punkte')}
     <div class="idt-tut-punkte"><b>+${IDT_ZEUGE}</b><span>Zeuge erkennt den Echten</span><b>+${IDT_ECHT}</b><span>für den Echten, wenn er erkannt wird</span><b>+${IDT_FAELSCHER}</b><span>Fälscher legt den Zeugen rein</span><b>+${IDT_TIPP}</b><span>richtiger Tipp aus dem Publikum</span></div>`,
    ...(arten.length > 1 ? [`<div class="tut-big tut-gold" style="font-size:2.6rem;">Und es wird schlimmer</div>
     <div class="tut-sub">Runde 2: In jede Antwort muss dasselbe Wort. Zum Beispiel <b>Gurkenwasser</b>.${arten.includes('doppelt') ? '<br>Runde 3: Manchmal lügen <b>beide</b>. Dafür zählt alles <b>doppelt</b>.' : ''}</div>`] : []),
    ...(fieldVal('idt-finale') === 'aus' ? [] : [`<div class="idt-tut-reihe">${bild(kai, '5')}<i class="faden"></i>${bild(lena, '6')}<i class="faden"></i>${bild(idtZufallsFigur('omar'), '7')}</div>
     <div class="tut-big tut-gold" style="font-size:2.6rem;">Das Finale: der Ringtausch</div>
     <div class="tut-sub">Alle Ausweise werden <b>falsch ausgeteilt</b>. Jeder antwortet als jemand anderes, auf dieselbe Frage.<br>Dann sucht ihr nicht mehr den Echten, sondern: <b>Wer steckt in wem?</b></div>`]),
  ];
}

/* ── Gamemaster-Panel ──────────────────────────────────────────────────── */

/** @param {string} pfx */
function idtGmControlsHtml(pfx){
  const s = idtState, art = idtEingabeArt();
  const gold = (/** @type {string} */ fn, /** @type {string} */ t) => `<button class="gm-btn gm-gold" onclick="${pfx}${fn}">${t}</button>`;
  const grau = (/** @type {string} */ fn, /** @type {string} */ t) => `<button class="gm-btn gm-gray" onclick="${pfx}${fn}">${t}</button>`;
  // Der Endstand kommt auch von selbst: wer da gerade „Endstand" druecken wollte, landete sonst im Menue.
  const zu = (/** @type {string} */ html) => idtZuFrueh(idtSchau.seit) ? html.replace(/<button /g, '<button disabled ') : html;
  if (s.phase === 'done') return zu(tournamentEndButtonHtml(pfx) + gold(`gmShowScreen('idt-setup-screen')`, 'Nochmal') + grau(`gmShowScreen('menu-screen')`, 'Zum Menü'));
  let b = '';
  if (s.phase === 'film') b += gold('idtFilmWeiter()', 'Film überspringen');
  if (s.phase === 'ring') b += idtRingKnoepfe(gold, grau);
  if (s.phase === 'intro') b += gold('idtRegelZeigen()', 'Runde 1 beginnt');
  if (s.phase === 'regel') b += gold('idtFragenAuf()', 'Handys öffnen: Fragen') + (idtArt() === 'wort' ? grau('idtAnderesWort()', 'Anderes Wort') : '');
  if (s.phase === 'fragen') b += gold('idtFragenZu()', 'Fragen einsammeln');
  if (s.phase === 'antworten') b += gold('idtAntwortenZu()', 'Antworten einsammeln');
  if (s.phase === 'fall'){
    const letzter = idtOffenerFall(s.nr + 1) < 0;
    if (s.schritt === 'frage') b += gold('idtTippenAuf()', 'Antworten zeigen');
    if (s.schritt === 'antworten') b += gold('idtAufloesen()', 'Auflösen');
    if (s.schritt === 'aufloesung') b += gold(`idtNaechsterFall(${s.nr})`, !letzter ? 'Nächster Fall →' : s.runde + 1 < s.runden || s.mitFinale ? 'Zwischenstand' : 'Zur Siegerehrung');
    else b += grau(`idtFallWeg(${s.nr})`, 'Fall überspringen');
  }
  if (art && s.zeiten[art]) b += grau('idtStartTimer()', '⏱ Zeit neu');
  if (s.phase === 'stand') b += idtRingFolgt() ? gold('idtRingAuf(true)', 'Zum Finale →') + grau('idtOhneFinale(true)', 'Ohne Finale zur Siegerehrung') : gold('idtNaechsteRunde()', 'Nächste Runde →');
  if (s.phase === 'ehrung') b += gold('idtHighlight(0,true)', s.highlights.length ? 'Highlights zeigen' : 'Endstand');
  if (s.phase === 'highlight') b += gold(`idtHighlight(${s.hl + 1},true)`, s.hl + 1 < s.highlights.length ? 'Nächstes Highlight →' : 'Endstand');
  b += hostMitKnopf('idt', pfx);
  b += grau('idtMusikUmschalten()', '🎵 Musik ' + (IDT_MUSIK.an ? 'aus' : 'an'));
  if (idtUndoStack.can()) b += `<button class="gm-btn gm-orange" onclick="${pfx}idtUndo()">↩ Undo</button>`;
  return b;
}
/** Eingabefeld, falls ein Handy ausfaellt. @param {string} uid @param {string} id @param {string} wert @param {string} vor @param {number} max */
function idtGmFeld(uid, id, wert, vor, max){
  return `<input type="text" maxlength="${max}" placeholder="${escAttr(vor)}" value="${escAttr(wert)}" onchange="opener.idtHostText(${escJsArg(uid)}, ${escJsArg(id)}, this.value)" class="feld">`;
}
/** Wer fehlt noch, mit Feld zum Eintragen. */
function idtGmFehlt(){
  const s = idtState, art = idtEingabeArt(), f = idtFortschritt(), auf = art === 'fragen' ? [] : idtAufgabenJetzt();
  const offen = idtMuss().filter(p => !idtEingabe(p).fertig || s.hostEin[p.uid]);
  return `<div class="hint-line" style="margin-top:10px;">Fertig: <b>${f.done}/${f.total}</b> · Beim Einsammeln zählt auch, was noch nicht abgeschickt ist.</div>`
    + offen.map(p => `<div class="fehlt"><b>${escapeHtml(p.label)}${p.key && !onlinePlayerKeys[p.key] ? ' <small>offline?</small>' : ''}</b><div>${art === 'fragen'
      ? idtGmFeld(p.uid, 'frage', (s.hostEin[p.uid] || {}).text || '', 'schreibt am Handy, oder hier eintragen', IDT_MAX_FRAGE)
      : auf.filter(a => a.uid === p.uid).map(a => idtGmFeld(p.uid, a.id, ((s.hostEin[p.uid] || {}).texte || {})[a.id] || '', a.id === 'ring' ? 'schreibt am Handy, oder hier eintragen' : `${a.rolle === 'echt' ? 'echt' : 'als ' + idtName(s.faelle[a.fall].ziel)}: ${s.faelle[a.fall].frage}`, IDT_MAX_ANTWORT)).join('')}</div></div>`).join('');
}
/** Wie das Handy das Pflichtwort sucht: Gross/klein, ss/ß und Bindestriche sind egal. @param {string} t */
function idtGlatt(t){ return t.normalize('NFC').toLowerCase().replace(/ß/g, 'ss').replace(/[\s\u00AD\u2010-\u2015-]+/g, ''); }
/** Ein Fall mit Loesung. @param {number} i */
function idtGmFall(i){
  const s = idtState, f = s.faelle[i], jetzt = i === s.nr, zu = jetzt && s.schritt === 'aufloesung', wort = idtGlatt(idtWort());
  return `<div class="fall${jetzt ? ' jetzt' : ''}">${jetzt ? '' : `<div class="kopf"><span>Fall ${i + 1}: ${escapeHtml(idtName(f.frager))} fragt ${escapeHtml(idtName(f.ziel))}: ${escapeHtml(f.frage)}</span>${f.weg ? '<span>gestrichen</span>' : `<button class="gm-btn gm-gray" onclick="opener.idtFallWeg(${i})">Streichen</button>`}</div>`}
    ${f.weg ? '' : [0, 1].map(p => `<div class="answer${f.unter[p] ? '' : ' echt'}"><span class="text"><b>${p + 1} · ${f.unter[p] ? 'falsch, von ' + escapeHtml(idtName(f.unter[p])) : 'ECHT'}</b>${escapeHtml(f.texte[p])}${f.zensiert[p] ? ' <i>(zensiert)</i>' : ''}${wort && !idtGlatt(f.texte[p]).includes(wort) ? ' <i>(Pflichtwort fehlt)</i>' : ''}</span>
      ${zu ? '' : `<span class="pts"><button class="gm-btn gm-gray" onclick="opener.idtZensieren(${i}, ${p})">${f.zensiert[p] ? 'Freigeben' : 'Zensieren'}</button></span>`}</div>`).join('')}</div>`;
}
function idtGmHaupt(){
  const s = idtState, f = idtFallJetzt(), art = idtArt();
  if (s.phase === 'film') return '<div class="question">Der Film läuft.</div><div class="hint-line">Er erklärt die Regeln und dauert eine Minute. Danach stehen alle an der Wand.</div>';
  if (s.phase === 'ring') return idtRingGmHaupt();
  if (s.phase === 'intro') return `<div class="question">Alle stehen an der Wand.</div><div class="hint-line">${s.players.length} Leute, ${s.runden} ${s.runden === 1 ? 'Runde' : 'Runden'}${s.mitFinale ? ', dann der Ringtausch' : ''}. Je Runde ${s.players.length} Fälle.</div>`;
  if (s.phase === 'regel') return `<div class="question">${escapeHtml(IDT_REGELN[art].titel)}${art === 'wort' ? ': ' + escapeHtml(s.wort) : ''}</div><div class="hint-line">${escapeHtml(IDT_REGELN[art].text)}</div>`;
  if (s.phase === 'fragen') return `<div class="question">Alle schreiben eine Frage</div>
    <div class="answer-list">${s.faelle.map((/** @type {IdtFall} */ x) => { const p = idtByUid(x.frager), e = p ? idtEingabe(p) : null; return `<div class="answer"><span class="text"><b>${escapeHtml(idtName(x.frager))} fragt ${escapeHtml(idtName(x.ziel))}</b>${e && e.fertig ? escapeHtml(e.text || x.frage) : '…'}</span></div>`; }).join('')}</div>${idtGmFehlt()}`;
  if (s.phase === 'antworten') return `<div class="question">Alle schreiben ihre Antworten${idtWort() ? ' mit „' + escapeHtml(idtWort()) + '“' : ''}</div>${idtGmFehlt()}
    <div class="answer-list" style="margin-top:12px;">${s.faelle.map((/** @type {IdtFall} */ x, /** @type {number} */ i) => `<div class="answer"><span class="text"><b>${escapeHtml(idtName(x.frager))} fragt ${escapeHtml(idtName(x.ziel))}</b>${escapeHtml(x.frage)}</span><span class="pts"><button class="gm-btn gm-gray" onclick="opener.idtFrageTauschen(${i})" title="Gegen einen Vorschlag tauschen">Frage tauschen</button></span></div>`).join('')}</div>`;
  if (f){
    const z = idtByUid(f.frager), w = z && s.schritt === 'antworten' ? idtEingabe(z).wahl : f.wahl, fehlen = s.schritt === 'antworten' ? idtMuss().filter(p => !idtEingabe(p).fertig) : [], wahlText = (/** @type {number|null} */ n) => n === null ? 'noch nichts' : n === 2 ? 'beide falsch' : 'Platz ' + (n + 1);
    const rest = s.faelle.map((/** @type {IdtFall} */ _, /** @type {number} */ i) => i).filter((/** @type {number} */ i) => i > s.nr);
    return `<div class="question"><small>${escapeHtml(idtName(f.frager))} fragt ${escapeHtml(idtName(f.ziel))}</small>${escapeHtml(f.frage)}</div>
      ${f.echt < 0 ? '<div class="hint-line"><b>Beide falsch!</b></div>' : ''}<div class="answer-list">${idtGmFall(s.nr)}</div>
      ${s.schritt === 'antworten' ? `<div class="hint-line" style="margin-top:10px;">Zeuge ${escapeHtml(idtName(f.frager))}: <b>${wahlText(w)}</b>${fehlen.length ? ` · Es fehlen: <b>${fehlen.map(p => escapeHtml(p.label)).join(', ')}</b>` : ' · Alle haben getippt.'}</div>
        <div class="zeile"><span>Zeuge sagt es laut:</span>${[0, 1].concat(art === 'doppelt' ? [2] : []).map(n => `<button class="gm-btn gm-gray" onclick="opener.idtHostWahl(${n})">${n === 2 ? 'Beide falsch' : 'Platz ' + (n + 1)}</button>`).join('')}</div>` : ''}
      ${s.schritt === 'aufloesung' ? `<div class="hint-line" style="margin-top:10px;">${escapeHtml(idtName(f.frager))}: <b>${wahlText(f.wahl)}</b> · ${f.punkte.length ? f.punkte.map(x => `${escapeHtml(idtName(x.uid))} +${x.plus}`).join(' · ') : 'keine Punkte'}</div>` : ''}
      ${rest.length ? `<div class="hint-line" style="margin:16px 0 6px;">Kommt noch (hier aussortieren, bevor es jemand sieht):</div>${rest.map(idtGmFall).join('')}` : ''}`;
  }
  if (s.phase === 'ehrung' || s.phase === 'highlight') return `<div class="question">${s.phase === 'ehrung' ? 'Siegerehrung' : escapeHtml((s.highlights[s.hl] || {}).titel || '')}</div><div class="hint-line" style="margin-bottom:8px;">Läuft von selbst bis zum Endstand. Der Knopf springt vor.</div><div class="answer-list">${s.highlights.map((/** @type {any} */ h, /** @type {number} */ i) => `<div class="answer"${s.phase === 'highlight' && i === s.hl ? ' style="outline:2px solid #FFD23F;"' : ''}><span class="text"><b>${escapeHtml(h.titel)}</b>${escapeHtml(h.text)}</span></div>`).join('')}</div>`;
  if (s.phase === 'stand') return `<div class="question">Zwischenstand nach Runde ${s.runde + 1}</div><div class="hint-line">Als Nächstes: ${idtRingFolgt() ? 'das Finale, der Ringtausch. Ab da bleibt der Punktestand verdeckt.' : escapeHtml((IDT_REGELN[s.arten[s.runde + 1]] || IDT_REGELN.normal).titel)}</div>`;
  return `<div class="question">Spielende</div>${s.bericht ? `<div class="hint-line">${escapeHtml(s.bericht)}</div>` : ''}`;
}
function updateGamemasterIdt(){
  const s = idtState, art = idtEingabeArt(), ende = ['ehrung', 'highlight', 'done'].includes(s.phase);
  /** @type {Record<string,string>} */
  const phasen = { film: 'Film', ring: /** @type {Record<string,string>} */ ({ erklaerung: 'Erklärung', schreiben: 'Schreiben', sichtung: 'Durchsehen', tafel: 'Vorlesen', zuordnen: 'Zuordnen', aufloesung: 'Auflösung' })[s.schritt] || '', intro: 'Aufstellung', regel: 'Regel', fragen: 'Fragen', antworten: 'Antworten', fall: `Fall ${s.nr + 1}/${s.faelle.length}`, stand: 'Zwischenstand', ehrung: 'Siegerehrung', highlight: 'Highlights', done: 'Spielende' };
  const gmHtml = `<!DOCTYPE html>
<html><head><meta charset="UTF-8">
<meta name="color-scheme" content="dark">
<link href="${FONT_BASE}inter_bebas-neue-015060.css" rel="stylesheet">
<style>${GM_SHARED_CSS}
  .question small{display:block;font-size:.8rem;font-weight:600;opacity:.75;}
  .answer .text b{display:block;font-size:.78rem;opacity:.8;} .answer.echt{outline:2px solid #22C55E;outline-offset:-2px;}
  .answer .pts .gm-btn,.zeile .gm-btn,.kopf .gm-btn,.money .gm-btn{padding:8px 12px;min-height:36px;font-size:.78rem;}
  .fall .answer{margin-bottom:6px;} .fall:not(.jetzt){padding:8px 0;border-top:1px solid rgba(128,128,128,.35);font-size:.86rem;} .fall:not(.jetzt) .answer{padding:7px 10px;}
  .kopf,.zeile,.money,.fehlt{display:flex;align-items:center;gap:10px;} .kopf{justify-content:space-between;margin-bottom:6px;font-weight:600;} .zeile{flex-wrap:wrap;margin-top:8px;font-size:.85rem;}
  .fehlt{align-items:flex-start;margin-bottom:8px;} .fehlt > b{min-width:110px;padding-top:9px;font-size:.85rem;} .fehlt > div{flex:1;display:grid;gap:5px;}
  .feld{width:100%;padding:9px 12px;border-radius:8px;border:1.5px solid rgba(128,128,128,.6);background:light-dark(#fff,rgba(0,0,0,.35));color:light-dark(#1b1b1b,#fff);font:inherit;font-size:.88rem;} .feld::placeholder{color:light-dark(#5a5a5a,#a9b0c8);opacity:1;}
  .zuordnen{display:flex;align-items:center;gap:8px;font-size:.88rem;} .zuordnen span{flex:0 0 45%;} .fehlt .gm-btn{padding:8px 12px;min-height:36px;font-size:.78rem;text-align:left;}
  .money{font-size:.88rem;margin-bottom:5px;} .money span{flex:1;} .money strong{color:#FFD23F;} .money.aus span{opacity:.6;}
</style></head><body>
  ${gmHeaderHtml('Gamemaster', `Identitäter · ${phasen[s.phase]}${ende || s.phase === 'intro' || s.phase === 'film' ? '' : s.phase === 'ring' ? ' · Finale' : ` · Runde ${s.runde + 1}/${s.runden}${idtFaktor() > 1 ? ' (doppelt)' : ''}`}`)}
  <div class="gm-body">
  <div class="gm-main">${hostMit() ? hostMitHaupt('idt') : idtGmHaupt()}</div>
  <div class="gm-side">
  <div class="panel">
    <div class="panel-head"><span>🏆 Wertung</span></div>
    ${[...s.players].sort((a, b) => idtPunkteZeigen(b) - idtPunkteZeigen(a)).map(p => `<div class="money${s.pause[p.uid] ? ' aus' : ''}"><span>${escapeHtml(p.label)}</span><strong>${idtPunkteZeigen(p)}</strong>${ende ? '' : `<button class="gm-btn gm-gray" onclick="opener.idtPause(${escJsArg(p.uid)})">${s.pause[p.uid] ? 'Wieder dabei' : 'Pause'}</button>`}</div>`).join('')}
    ${ende ? '' : '<div class="hint-line">Pause: hält ab sofort niemanden auf und fehlt ab der nächsten Runde.</div>'}
    ${art && s.zeiten[art] ? `<div class="hint-line">${s.timeUp ? (art === 'antworten' || art === 'ringschreiben' || art === 'ringzuordnen' ? 'Zeit abgelaufen. Ist gar nichts angekommen: „Zeit neu“ oder selbst einsammeln.' : 'Zeit abgelaufen, gleich geht es weiter.') : s.zeitEnde ? '⏱ Zeit läuft. Sind alle fertig, geht es von selbst weiter.' : 'Uhr steht. „Zeit neu“ startet sie.'}</div>` : ''}
  </div>
  ${gmNotesPanelHtml()}
  </div>
  </div>
  <div class="gm-actions">${idtGmControlsHtml('opener.')}</div>
</body></html>`;
  commitGamemasterHtml(gmHtml);
}
