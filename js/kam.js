// @ts-check
/* ═══ KAMERA AN! ════════════════════════════════════════════════════════════
   Ein Videocall, alle Bilder sind weichgezeichnet. In jedem Zimmer steht etwas, das der Chef nicht
   sehen soll, also schiebt man es durch den Bildrand zum Nachbarn, klaut dort etwas Schoenes oder haelt
   die Tuer zu. Alle gleichzeitig, bis zum Gong. Irgendwann ruft der Chef „Kamera an!", und alle Filter
   fallen auf einmal aus.

   Warum so:
   - Das Spiel laeuft von selbst, Gong auf Gong. Der Host drueckt nur zwischen den Runden; jeder Schritt
     hat ein festes Ende (kamState.bis), und ein einziger Wecker haengt daran (kamUhrAn). Dadurch gibt es genau
     eine Stelle fuer Anhalten, F5, Undo und den verlassenen Bildschirm. Verworfen: Knopf je Gong - bei acht
     Gongs mal acht Anlaeufen klickt der Host mehr, als er redet.
   - Was ein Gong tut, steht als reine Rechnung in js/kam-regeln.js und wird dort zehntausendfach geprueft.
   - Undo geht rundenweise: zurueck an den Anfang der Runde, mit neuen Zimmern. Ein einzelner Gong laesst sich
     nicht ehrlich zuruecknehmen, denn da haben schon alle gesehen, wer was geschoben hat.
   - Wann der Chef kommt, ist zu Beginn der Runde gewuerfelt (ende) und steht nirgends ausser hier und im
     GM-Panel. Kopf und data-spiel sagen nur, dass er im Warteraum sitzt.
   - Kein Handy erfaehrt, was woanders steht: Auftraege nennen von fremden Zimmern nur Platz und Farbe
     (kamAuftrag). Im data-spiel stehen alle Dinge, denn der Beamer muss sie unscharf zeichnen.
   - Im Finale steht der Punktestand still (kamPunkteZeigen), sonst waere die Siegerehrung keine Ueberraschung.

   Das Publikum sieht die Buehne von mainscreen/kam.js, gesteuert ueber data-spiel an #kam-buehne. Die
   gezeichnete Buehne (js/kam-anzeige.js) zeigt das Hauptfenster und ist der Rueckfall.
   ════════════════════════════════════════════════════════════════════════ */

const KAM_MIN = 3, KAM_MAX = 10, KAM_ANLAEUFE = 3;
/** Sekunden je Schritt. zug ist einstellbar, der erste Gong einer Runde bekommt vor dazu, der allererste noch einmal. */
const KAM_DAUER = { ansage: 15, anlauf: 6, wusch: 4.5, sprung: 3, an: 7, karte: 6, vor: 4, bereit: 3 };
const KAM_NACHLAUF = 400;          // ms nach dem Gong, damit auch das langsamste Handy noch ankommt
const KAM_WARTERAUM = 5, KAM_SPAETESTENS = 8, KAM_ANLAUF_ENDE = 6, KAM_RUF_AB = 2;
const KAM_PRAKTIKANT = '#praktikant';   // mit #, das kann kein Konto heissen (Firebase verbietet es): sonst fiele ein Spieler namens Praktikant mit ihm zusammen
const KAM_KLICKSPERRE = 700;       // ms nach einem Wechsel zaehlt kein Knopfdruck, er meinte noch das Bild davor
/** @type {Record<number,{titel:string,text:string}>} */
const KAM_REGELN = {
  1: { titel: 'Schieben', text: 'Ding antippen und durch den Bildrand zum Nachbarn wischen. Oder die Tür zuhalten.' },
  2: { titel: 'Jetzt wird geklaut', text: 'In ein Nachbarbild tippen und einen Fleck greifen. Bei wem die Tür zu ist, da klemmt man sich die Finger.' },
  3: { titel: 'Nachhaltigkeit', text: 'Ziege und Heu zusammen sind ein Bio-Bauernhof: +120. Eine Ziege ohne Heu frisst dein bestes Stück.' },
  4: { titel: 'Neu sortiert', text: 'Mitten in der Runde springen die Kacheln um. Dann hast du andere Nachbarn.' },
  5: { titel: 'Der Chef hat eine Meinung', text: 'Eine Farbe zählt ab jetzt andersherum: Schönes kostet, Peinliches bringt Punkte.' },
  6: { titel: 'Alles auf einmal', text: 'Die Kacheln springen um, und eine Farbe zählt andersherum.' },
  9: { titel: 'Neue Gastgeber: alle', text: 'Jeder darf „Kamera an!“ rufen. Hast du dann das schönste Zimmer: +100. Sonst −50.' },
};
/** Was der Chef sagt, wenn er etwas sieht. Dieselben Worte wie in den Aufnahmen (js/kam-stimme.js). @type {Record<string,string>} */
const KAM_SAETZE = {
  schlimm1: 'Äh, Entschuldigung? Was ist DAS?', schlimm2: 'Ich sag dazu nichts. Das macht die Personalabteilung.', schlimm3: 'Ist das Ihr Ernst, oder ist das Ihr Homeoffice?',
  gut1: 'Ah, sehr schön, sehr lobenswert, so will ich das sehen. Von wem haben Sie das geklaut?', gut2: 'Vorbildlich, da könnte ich glatt einziehen.',
};

/** @typedef {{uid:string,label:string,name:string,avatar:any,color:any,key:string|null,computer:boolean,zimmer:string,aermel:string,wunsch:string,stuhl:number,tasse:number,figur?:IdtFigur,score:number}} KamSpieler */
/** @typedef {{art:'gut'|'schlimm'|'unfall',uid:string,wert:number,id:string,nr:number,von:string,satz:string,zusatz:string,key:string}} KamKarte */

/** Punkte je Ding, vom Host geaendert. Nur was von der Vorgabe abweicht. @type {{werte:Record<string,number>}} */
let kamData = { werte: {} };

/** @type {any} */
let kamState = kamLeer();
/* film → intro → runde (ansage → zug → wusch → [sprung] → zug … → an → begehung → stand) … → finale (dreimal ansage …
   begehung) → ehrung → schau (je Karte) → done */
function kamLeer(){
  return {
    active: false, /** @type {KamSpieler[]} */ players: [], runden: 5, mitFinale: true, zugSek: 12, /** @type {Record<string,number>} */ werte: {},
    phase: 'intro', schritt: '', start: 0, bis: 0, haltRest: -1, filmStart: 0, /** @type {{key:string,dauer:number}|null} */ ansage: null,
    runde: 0, anlauf: 0, gong: 0, ende: 0, /** @type {number[]} */ spruenge: [], /** @type {string|null} */ meinung: null, letzteMeinung: '',
    /** @type {string[]} */ sitz: [], /** @type {Record<string,number>|null} */ platzVor: null,
    /** @type {Record<string,KamRaum>} */ raeume: {}, /** @type {Record<string,KamRaum>|null} */ raeumeVor: null,
    /** @type {KamWeg[]} */ wege: [], /** @type {string[]} */ tuer: [], /** @type {Record<string,number>} */ plus: {}, /** @type {Record<string,number>} */ plusGong: {},
    /** @type {Record<string,{wer:string,art:string,von:string,nach:string}[]>} */ spur: {}, /** @type {Record<string,number>} */ verpasst: {},
    round: 0, /** @type {Record<string,any>} */ eingaben: {}, /** @type {Record<string,{zug:KamZug,ab:number}>} */ computer: {},
    /** @type {string[]|null} */ rufer: null, /** @type {any[]|null} */ wertung: null, /** @type {KamKarte[]} */ karten: [],
    /** @type {any[]} */ archiv: [], /** @type {Record<string,any>} */ bilanz: {}, /** @type {Record<string,number>} */ vorher: {}, /** @type {Record<string,boolean>} */ pause: {},
    /** @type {any[]} */ highlights: [], hl: 0, bericht: '',
  };
}

/* ── Start und Ende ────────────────────────────────────────────────────── */

const kamUndoStack = makeUndo(() => kamState, [], () => {
  const s = kamState;
  kamWeckerWeg(); kamStimmeAus();
  s.ansage = null; s.active = true; s.eingaben = {};
  // Zurueck in einen Schritt, der von selbst weiterliefe: er wartet, bis der Host „Weiter" sagt.
  if (s.bis || s.haltRest >= 0) { s.bis = 0; s.haltRest = 3000; }
  s.start = Date.now();
  kamKanalAbgleich(true);
  kamRender();
});
function kamUndo(){ if (!['ehrung', 'schau', 'done'].includes(kamState.phase) && kamUndoStack.undo()) SFX.tick(); }

function startKam(){
  const people = rosterContestants('kam').filter(p => p.key);
  if (people.length < KAM_MIN) { alert('Ab drei Leuten geht es los, jeder mit Handy und Account. Den vierten Platz übernimmt der Praktikant.'); return; }
  if (people.length > KAM_MAX) { alert('Höchstens zehn. Mehr Kacheln erkennt auf der Leinwand keiner mehr.'); return; }
  const zahl = (/** @type {string} */ id, /** @type {number} */ dflt, /** @type {number} */ min, /** @type {number} */ max) => { const v = parseInt(fieldVal(id), 10); return Math.max(min, Math.min(max, isFinite(v) ? v : dflt)); };
  const werte = kamWerteSauber(kamData.werte), w = Object.keys(KAM_DINGE).map(id => kamDingWert(id, null, werte));
  if (w.filter(x => x > 0).length < 3 || w.filter(x => x < 0).length < 3) { alert('Es braucht mindestens drei schöne und drei peinliche Dinge. Bitte im Editor „Dinge und Punkte“ nachsehen.'); return; }
  openBoardPopout();
  kamWeckerWeg(); kamTonAus();
  const zimmer = kamMischen(Object.keys(KAM_ZIMMER), Math.random), alt = kamState.round || 0;
  kamState = Object.assign(kamLeer(), {
    active: true, werte, round: alt,
    players: people.map((p, i) => ({ uid: p.key, label: rosterLabelFor(people, i), name: p.name, avatar: p.avatar, color: p.color, key: p.key, computer: false,
      zimmer: zimmer[i % zimmer.length], aermel: '', wunsch: '', stuhl: i % 4, tasse: (i * 3 + 1) % 5, score: 0 })),
    runden: zahl('kam-rounds', 5, 3, 6), mitFinale: fieldVal('kam-finale') !== 'aus', zugSek: zahl('kam-t-zug', 12, 8, 40), start: Date.now(),
  });
  // Der Praktikant sitzt auf dem Platz, der uebrig bleibt. Er zaehlt fuer das schoenste Zimmer, aber nicht fuer den Sieg.
  kamState.players.push({ uid: KAM_PRAKTIKANT, label: 'Praktikant', name: 'Praktikant', avatar: '', color: '#8A8577', key: null, computer: true, zimmer: zimmer[people.length % zimmer.length], aermel: '', wunsch: '', stuhl: 3, tasse: 0, score: 0 });
  // Dieselben Haekelfiguren wie bei Identitaeter: im Editor angepasst, eingelesen oder gewuerfelt (js/idt-figur.js)
  kamState.players.forEach((/** @type {KamSpieler} */ p) => { p.figur = p.key ? idtFigurVon(p.key, p.name) : idtZufallsFigur('praktikant'); });
  kamAermelVerteilen();
  kamUndoStack.reset();
  kamSaveSettings();
  kamIntroThenGame();
}
function kamQuit(){
  kamWeckerWeg(); kamTonAus();
  kamKanalZu(true);
  kamState.active = false;
  showScreen('menu-screen');
}
/** Zuerst die Wuensche vom Handy, dann der Rest. Bis sechs Leute hat jeder seinen eigenen Aermel. */
function kamAermelVerteilen(){
  const l = kamState.players, alle = Object.keys(KAM_AERMEL), je = Math.ceil(l.filter((/** @type {KamSpieler} */ p) => !p.computer).length / alle.length);
  /** @type {Record<string,number>} */ const zahl = {};
  l.forEach((/** @type {KamSpieler} */ p) => { if (p.wunsch) { p.aermel = p.wunsch; zahl[p.wunsch] = (zahl[p.wunsch] || 0) + 1; } });
  l.forEach((/** @type {KamSpieler} */ p) => { if (!p.wunsch) { const a = alle.find(x => (zahl[x] || 0) < je) || alle[0]; p.aermel = a; zahl[a] = (zahl[a] || 0) + 1; } });
}

/* ── Nachschlagen ──────────────────────────────────────────────────────── */

/** @param {string|null} uid @returns {KamSpieler|null} */
function kamByUid(uid){ return kamState.players.find((/** @type {KamSpieler} */ p) => p.uid === uid) || null; }
/** @param {string|null} uid */
function kamName(uid){ const p = kamByUid(uid); return p ? p.label : '?'; }
/** Wer sitzt in dieser Runde im Call? In der Reihenfolge der Kacheln. @returns {KamSpieler[]} */
function kamDabei(){ return kamState.sitz.map((/** @type {string} */ u) => kamByUid(u)).filter(Boolean); }
/** Alle Menschen, auch wer Pause macht. @returns {KamSpieler[]} */
function kamMenschen(){ return kamState.players.filter((/** @type {KamSpieler} */ p) => !p.computer); }
function kamImCall(){ return kamState.phase === 'runde' || kamState.phase === 'finale'; }
/** Welche Regel gilt? Nummer aus KAM_REGELN, 9 = Finale. Eine kurze Fassung laesst hinten etwas weg. */
function kamRegelNr(){ return kamState.phase === 'finale' ? 9 : Math.min(6, kamState.runde + 1); }
/** Die Regel als Zahlenwerk fuer js/kam-regeln.js. */
function kamRegel(){ const s = kamState; return { kombi: s.phase === 'finale' || s.runde >= 2, meinung: s.meinung, werte: s.werte }; }
function kamKlauenOffen(){ return kamState.phase === 'finale' || kamState.runde >= 1; }
/** @param {string} uid @returns {Record<string,string>} Richtung → uid */
function kamNebenan(uid){
  const s = kamState, p = s.sitz.indexOf(uid);
  return p < 0 ? {} : Object.fromEntries(Object.entries(kamNachbarn(p, kamBrett(s.sitz.length).spalten)).map(([r, q]) => [r, s.sitz[q]]));
}
/** @param {string} uid */
function kamStandWert(uid){ return kamRaumWert(kamState.raeume[uid] || [], kamRegel()); }
/** @param {KamSpieler} p */
function kamPunkteZeigen(p){ return kamState.phase === 'finale' ? kamState.vorher[p.uid] || 0 : p.score; }
/** Darf er die Tuer zuhalten? Nie zweimal nacheinander. @param {string} uid */
function kamTuerFrei(uid){ return !kamState.tuer.includes(uid); }
/** Der gueltige Zug vom Handy, oder null. Alles wird nachgeprueft, die Datenbank ist offen. @param {KamSpieler} p @returns {KamZug|null} */
function kamEingabe(p){
  const s = kamState, e = p.key && s.eingaben[p.key], neben = kamNebenan(p.uid), voll = (/** @type {string} */ u, /** @type {any} */ i) => Number.isInteger(i) && i >= 0 && i < KAM_PLAETZE && !!(s.raeume[u] || [])[i];
  if (!e || s.schritt !== 'zug') return null;
  if (e.art === 'nichts') return { art: 'nichts' };
  if (e.art === 'tuer') return kamTuerFrei(p.uid) ? { art: 'tuer' } : null;
  if (e.art === 'ruf') return s.phase === 'finale' && s.gong >= KAM_RUF_AB ? { art: 'ruf' } : null;
  if (typeof e.richtung !== 'string' || !Object.prototype.hasOwnProperty.call(neben, e.richtung)) return null;
  if (e.art === 'schieben' && voll(p.uid, e.platz)) return { art: 'schieben', platz: e.platz, richtung: e.richtung };
  if (e.art === 'klauen' && kamKlauenOffen() && voll(neben[e.richtung], e.platz)) return { art: 'klauen', platz: e.platz, richtung: e.richtung };
  return null;
}
/** @param {KamSpieler} p */
function kamFertig(p){ const c = kamState.computer[p.uid]; return p.computer ? !!c && Date.now() >= c.ab : !!kamEingabe(p); }

/* ── Ablauf ────────────────────────────────────────────────────────────────
   Ein Schritt, ein Ende, ein Wecker. Knoepfe geben den Beginn des Schritts mit, den sie meinten: ein Doppelklick
   oder ein spaeter Fernbefehl trifft sonst schon den naechsten (BAUPLAN 3.4). */

let kamWecker = 0, kamUhr = 0;
/** @type {number[]} */ let kamNebenher = [];
function kamWeckerWeg(){ clearTimeout(kamWecker); clearInterval(kamUhr); kamNebenher.forEach(clearTimeout); kamWecker = kamUhr = 0; kamNebenher = []; }
/** @param {number} sek @param {() => void} tun */
function kamSpaeter(sek, tun){ const s = kamState, start = s.start; kamNebenher.push(window.setTimeout(() => { if (kamState === s && s.start === start) tun(); }, sek * 1000)); }
/** @param {string} phase @param {string} schritt @param {number} dauer Sekunden, 0 = wartet auf den Host */
function kamSchritt(phase, schritt, dauer){
  const s = kamState;
  kamWeckerWeg(); kamStimmeAus();
  s.phase = phase; s.schritt = schritt; s.start = Math.max(Date.now(), (s.start || 0) + 1); s.haltRest = -1;
  if (schritt !== 'wusch') s.raeumeVor = null;
  if (schritt !== 'sprung') s.platzVor = null;
  s.ansage = kamAnsageBauen();
  s.bis = dauer ? s.start + Math.max(dauer, s.ansage && schritt === 'ansage' ? s.ansage.dauer + 1 : 0) * 1000 : 0;
  kamKanalAbgleich(true);
  kamRender();
  if (s.ansage) kamStimmeAn(s.ansage.key);
  kamKlang();
  kamUhrAn();
}
/** Den Wecker auf das Ende des Schritts stellen, auch nach F5, Anhalten oder einem Umweg ueber einen anderen Bildschirm. */
function kamUhrAn(){
  const s = kamState;
  clearTimeout(kamWecker); clearInterval(kamUhr); kamWecker = kamUhr = 0;
  if (!s.active || !s.bis || s.haltRest >= 0 || !screenActive('kam-screen')) { kamUhrZeigen(); return; }
  const start = s.start, zug = s.schritt === 'zug';
  kamWecker = window.setTimeout(() => { if (kamState === s && s.start === start && s.haltRest < 0) kamSchrittEnde(); }, Math.max(0, s.bis - Date.now()) + (zug ? KAM_NACHLAUF : 0));
  if (!zug) { kamUhrZeigen(); return; }
  let alt = -1;
  const lauf = () => { const rest = kamUhrZeigen(); kamFortschrittZeigen(); if (rest !== alt) { if (alt > 0 && rest > 0 && rest <= 3) SFX.tick(); alt = rest; } };
  kamUhr = window.setInterval(lauf, 200);
  lauf();
}
/** Was kommt nach diesem Schritt? */
function kamSchrittEnde(){
  const s = kamState;
  if (s.phase === 'film') { kamSchritt('intro', '', 0); return; }
  if (!kamImCall()) return;
  if (s.schritt === 'ansage' || s.schritt === 'sprung') kamZugAuf();
  else if (s.schritt === 'zug') kamAufloesen();
  else if (s.schritt === 'wusch'){
    if ((s.rufer && s.rufer.length) || s.gong >= s.ende) kamAn();
    else if (s.spruenge.includes(s.gong)) kamSprung();
    else kamZugAuf();
  }
  else if (s.schritt === 'an') { kamSchritt(s.phase, 'begehung', s.karten.length * KAM_DAUER.karte); kamKartenTakt(0); }
  else if (s.schritt === 'begehung'){
    if (s.phase === 'runde') kamSchritt('runde', 'stand', 0);
    else if (s.anlauf < KAM_ANLAEUFE) kamAnlaufAuf(); else kamEhrungAuf();
  }
}
/** Nach dem letzten Wechsel gleich noch einmal gedrueckt? @param {number} [start] der Schritt, den der Knopf meinte */
function kamVeraltet(start){ return start !== undefined && (start !== kamState.start || Date.now() - kamState.start < KAM_KLICKSPERRE); }
/** Der Goldknopf in allem, was sonst von selbst laeuft: jetzt gleich weiter. @param {number} [start] */
function kamWeiter(start){
  const s = kamState;
  if (kamVeraltet(start) || !(kamImCall() || s.phase === 'film') || s.schritt === 'stand') return;
  s.haltRest = -1;
  clearTimeout(kamWecker);
  kamSchrittEnde();
}
function kamHalt(){
  const s = kamState;
  if (!kamImCall() || (!s.bis && s.haltRest < 0)) return;
  if (s.haltRest >= 0) { s.bis = Date.now() + s.haltRest; s.haltRest = -1; }
  else { s.haltRest = Math.max(3000, s.bis - Date.now()); s.bis = 0; }
  kamKopfNeu(); kamRender(); kamUhrAn();
}
/** Der Chef will jetzt: nach diesem Gong ist Schluss. @param {number} [start] */
function kamJetztAn(start){
  const s = kamState;
  if (kamVeraltet(start) || s.phase !== 'runde' || s.schritt !== 'zug') return;
  s.ende = s.gong;
  kamRender();
}

/** @param {number} [start] */
function kamRundeAuf(start){
  const s = kamState;
  if (kamVeraltet(start)) return;
  const erste = s.phase === 'intro';
  if (!erste && !(s.phase === 'runde' && s.schritt === 'stand' && s.runde + 1 < s.runden)) return;
  if (!kamGenug()) return;
  kamUndoStack.save();
  s.runde = erste ? 0 : s.runde + 1;
  s.phase = 'runde';
  const nr = kamRegelNr(), sorten = kamMischen(Object.keys(KAM_SORTEN).filter(x => x !== s.letzteMeinung && kamSorteLohnt(x)), Math.random);
  s.meinung = nr === 5 || nr === 6 ? sorten[0] || null : null;
  if (s.meinung) s.letzteMeinung = s.meinung;
  s.ende = KAM_WARTERAUM + Math.floor(Math.random() * (KAM_SPAETESTENS - KAM_WARTERAUM + 1));
  const erster = 2 + Math.floor(Math.random() * 2);
  s.spruenge = nr === 4 || nr === 6 ? [erster, erster + 3] : [];
  s.rufer = null;
  kamAufstellen();
  kamSchritt('runde', 'ansage', KAM_DAUER.ansage);
}
/** Eine Meinung lohnt sich nur, wenn die Farbe Schoenes und Peinliches hat. @param {string} sorte */
function kamSorteLohnt(sorte){ const w = Object.keys(KAM_DINGE).filter(id => KAM_DINGE[id].sorte === sorte).map(id => kamDingWert(id, null, kamState.werte)); return w.some(x => x > 0) && w.some(x => x < 0); }
function kamGenug(){
  if (kamMenschen().filter(p => !kamState.pause[p.uid]).length >= KAM_MIN) return true;
  alert('Es machen zu viele Pause: mindestens drei müssen mitspielen.');
  return false;
}
/** Neue Plaetze, neue Dinge. */
function kamAufstellen(){
  const s = kamState, da = kamMenschen().filter(p => !s.pause[p.uid]).map(p => p.uid);
  if (da.length % 2) da.push(KAM_PRAKTIKANT);
  s.sitz = kamMischen(da, Math.random);
  const pakete = kamAusteilen(da.length, kamRegel(), Math.random);
  s.raeume = Object.fromEntries(s.sitz.map((/** @type {string} */ u, /** @type {number} */ i) => [u, pakete[i]]));
  s.raeumeVor = null; s.wege = []; s.tuer = []; s.spur = {}; s.verpasst = {}; s.plusGong = {}; s.gong = 0; s.wertung = null; s.karten = [];
  s.plus = Object.fromEntries(s.sitz.map((/** @type {string} */ u) => [u, 0]));
  s.vorher = s.phase === 'finale' ? s.vorher : Object.fromEntries(s.players.map((/** @type {KamSpieler} */ p) => [p.uid, p.score]));
}
/** @param {number} [start] */
function kamFinaleAuf(start){
  const s = kamState;
  if (kamVeraltet(start) || !kamFinaleFolgt() || !kamGenug()) return;
  s.vorher = Object.fromEntries(s.players.map((/** @type {KamSpieler} */ p) => [p.uid, p.score]));
  s.anlauf = 0;
  kamAnlaufAuf();
}
function kamFinaleFolgt(){ const s = kamState; return s.phase === 'runde' && s.schritt === 'stand' && s.mitFinale && s.runde + 1 >= s.runden; }
function kamAnlaufAuf(){
  const s = kamState;
  kamUndoStack.save();
  s.phase = 'finale'; s.anlauf++; s.meinung = null; s.spruenge = []; s.rufer = []; s.ende = KAM_ANLAUF_ENDE;
  kamAufstellen();
  kamSchritt('finale', 'ansage', s.anlauf === 1 ? KAM_DAUER.ansage : KAM_DAUER.anlauf);
}
/** Ohne Finale zur Siegerehrung, eingestellt oder weil es spaet geworden ist. @param {number} [start] */
function kamOhneFinale(start){ const s = kamState; if (!kamVeraltet(start) && s.phase === 'runde' && s.schritt === 'stand' && s.runde + 1 >= s.runden) kamEhrungAuf(); }

function kamZugAuf(){
  const s = kamState;
  s.gong++;
  s.round = nextRoundId(s.round);
  s.eingaben = {}; s.wege = []; s.plusGong = {};
  const dauer = s.zugSek + (s.gong === 1 ? KAM_DAUER.vor : 0) + (s.gong === 1 && s.phase === 'runde' && s.runde === 0 ? KAM_DAUER.vor : 0);
  s.computer = {};
  kamDabei().filter(p => p.computer).forEach(p => {
    const nb = kamNebenan(p.uid), flecken = Object.fromEntries(Object.keys(nb).map(r => [r, s.raeume[nb[r]].map((/** @type {any} */ d, /** @type {number} */ i) => d ? i : -1).filter((/** @type {number} */ i) => i >= 0)]));
    s.computer[p.uid] = { zug: kamPraktikant(s.raeume[p.uid], flecken, { klauen: kamKlauenOffen(), tuer: kamTuerFrei(p.uid) }, id => kamDingWert(id, s.meinung, s.werte), Math.random), ab: Date.now() + 2000 + Math.random() * (dauer - 4) * 1000 };
  });
  kamSchritt(s.phase, 'zug', dauer);
}
/** Haben alle gewaehlt, laeuft nur noch ein kurzer Rest: sonst sitzt eine schnelle Runde jedes Mal zehn Sekunden herum. Aendern
 *  geht bis zum Gong. */
function kamAlleBereit(){
  const s = kamState, l = kamDabei().filter(p => !p.computer && !s.pause[p.uid]), kurz = Date.now() + KAM_DAUER.bereit * 1000;
  if (s.schritt !== 'zug' || !s.bis || !l.length || !l.every(kamFertig) || s.bis <= kurz + 500) return;
  s.bis = Math.max(kurz, s.start + 5000);
  Object.values(s.computer).forEach((/** @type {any} */ c) => { c.ab = Math.min(c.ab, Date.now()); });
  kamKopfNeu(); kamRender(); kamUhrAn();
}
/** Der Gong. */
function kamAufloesen(){
  const s = kamState;
  if (s.schritt !== 'zug') return;
  /** @type {Record<string,KamZug>} */ const zuege = {};
  /** @type {Record<string,Record<string,string>>} */ const neben = {};
  kamDabei().forEach(p => {
    let z = p.computer ? (s.computer[p.uid] || {}).zug : kamEingabe(p);
    if (z) s.verpasst[p.uid] = 0; else { z = kamOhneEingabe(s.verpasst[p.uid] || 0, kamTuerFrei(p.uid)); s.verpasst[p.uid] = (s.verpasst[p.uid] || 0) + 1; }
    zuege[p.uid] = z; neben[p.uid] = kamNebenan(p.uid);
  });
  const vor = s.raeume, e = kamGong(vor, neben, zuege, s.tuer, s.phase === 'finale' ? s.vorher : Object.fromEntries(s.players.map((/** @type {KamSpieler} */ p) => [p.uid, p.score])), Math.random);
  s.raeume = e.raeume; s.wege = e.wege; s.tuer = e.tuer; s.plusGong = e.plus;
  Object.keys(e.plus).forEach(u => { s.plus[u] = (s.plus[u] || 0) + e.plus[u]; });
  if (s.phase === 'finale') s.rufer = Object.keys(zuege).filter(u => zuege[u].art === 'ruf');
  s.wege.forEach((/** @type {KamWeg} */ w) => {
    const wer = w.art === 'klauen' ? w.nach : w.von, b = kamBilanz(wer);
    if (w.ergebnis === 'ok' && w.art !== 'tuer') (s.spur[w.nr] = s.spur[w.nr] || []).push({ wer, art: w.art, von: w.von, nach: w.nach });
    if (w.art === 'klauen' && w.ergebnis === 'ok') b.geklaut++;
    if (w.ergebnis === 'finger') { b.finger++; kamBilanz(w.von).abgewehrt++; }
    if (w.ergebnis === 'prall' && w.grund === 'tuer') kamBilanz(w.nach).abgewehrt++;
    if (w.art === 'tuer' && w.grund !== 'selbst') b.tuer++;
    if (w.art === 'schieben' && w.ergebnis === 'ok') b.geschoben++;
  });
  s.raeumeVor = vor;
  kamSchritt(s.phase, 'wusch', KAM_DAUER.wusch);
}
/** @param {string} uid */
function kamBilanz(uid){ return kamState.bilanz[uid] = kamState.bilanz[uid] || { geklaut: 0, finger: 0, abgewehrt: 0, tuer: 0, geschoben: 0 }; }
/** Alle Kacheln neu, und zwar so, dass moeglichst jeder andere Nachbarn hat. */
function kamSprung(){
  const s = kamState, platz = Object.fromEntries(s.sitz.map((/** @type {string} */ u, /** @type {number} */ i) => [u, i]));
  const vorher = Object.fromEntries(s.sitz.map((/** @type {string} */ u) => [u, Object.values(kamNebenan(u))]));
  let best = s.sitz, wert = -1;
  for (let v = 0; v < 40; v++){
    s.sitz = kamMischen(s.sitz, Math.random);
    const w = s.sitz.reduce((/** @type {number} */ n, /** @type {string} */ u) => n + Object.values(kamNebenan(u)).filter(x => !vorher[u].includes(x)).length + (platz[u] === s.sitz.indexOf(u) ? 0 : 1), 0);
    if (w > wert) { wert = w; best = s.sitz; }
  }
  s.sitz = best;
  s.platzVor = platz;
  kamSchritt(s.phase, 'sprung', KAM_DAUER.sprung);
}
/** „Kamera an!" Alle Filter fallen aus, gerechnet ist sofort alles: sonst haenge der Stand an einem Neuladen. */
function kamAn(){
  const s = kamState;
  s.wertung = kamWertung(s.raeume, kamRegel(), s.plus, s.phase === 'finale' ? s.rufer : null);
  s.wertung.forEach((/** @type {any} */ x) => { const p = kamByUid(x.uid); if (p) p.score += x.gesamt; });
  s.karten = kamKartenBauen();
  s.archiv.push({ runde: s.phase === 'finale' ? 'f' + s.anlauf : s.runde, wertung: s.wertung, spur: s.spur, raeume: s.raeume });
  kamSchritt(s.phase, 'an', KAM_DAUER.an);
}

/* ── Die Begehung: das beste Zimmer, das schlimmste, der schoenste Unfall ──── */

/** Wie kam das Ding dahin? Ein Satz fuer die Rueckblende, '' = stand schon immer da. @param {KamDing} d @param {string} uid */
function kamHerkunft(d, uid){
  const l = kamState.spur[d.nr] || [], x = l[l.length - 1];
  if (!x || x.nach !== uid) return { von: '', satz: '' };
  if (x.art === 'klauen') return { von: x.von, satz: `${kamGross(kamDie(d.id, 'wen'))} hat ${kamName(uid)} bei ${kamName(x.von)} geklaut.` };
  return { von: x.wer, satz: `${kamGross(kamDie(d.id, 'wen'))} hat ${kamName(x.wer)} reingeschoben.` };
}
/** @param {string} t */
function kamGross(t){ return t.charAt(0).toUpperCase() + t.slice(1); }
/** @returns {KamKarte[]} */
function kamKartenBauen(){
  const s = kamState, regel = kamRegel(), l = [...s.wertung].sort((a, b) => b.zimmer - a.zimmer), w = (/** @type {KamDing} */ d) => kamDingWert(d.id, regel.meinung, regel.werte);
  const dinge = (/** @type {string} */ u) => /** @type {KamDing[]} */ (s.raeume[u].filter(Boolean)), eins = (/** @type {string[]} */ k) => k[Math.floor(Math.random() * k.length)];
  /** @type {KamKarte[]} */ const karten = [];
  const zimmer = (/** @type {'gut'|'schlimm'} */ art, /** @type {any} */ x) => {
    const hof = kamStandWert(x.uid).hof, d = [...dinge(x.uid)].sort((a, b) => art === 'gut' ? (hof ? Number(b.id === 'ziege') - Number(a.id === 'ziege') : 0) || w(b) - w(a) : w(a) - w(b))[0], key = art === 'gut' ? eins(['gut1', 'gut2']) : eins(['schlimm1', 'schlimm2', 'schlimm3']);
    const h = d ? kamHerkunft(d, x.uid) : { von: '', satz: '' };
    karten.push({ art, uid: x.uid, wert: x.zimmer, id: d ? d.id : '', nr: d ? d.nr : -1, von: h.von, key, satz: `Sie da, mit ${d ? kamMitDem(d.id) : 'dem leeren Zimmer'}. ${KAM_SAETZE[key]}`,
      zusatz: art === 'gut' && hof ? `Ziege und Heu: ein Bio-Bauernhof. ${h.satz}`.trim() : h.satz || (d ? `${kamGross(kamDie(d.id, 'wer'))} ${kamDing(d.id).g === 'p' ? 'standen' : 'stand'} von Anfang an da.` : '') });
  };
  zimmer('gut', l[0]);
  zimmer('schlimm', l[l.length - 1]);
  const u = kamUnfall(karten.map(k => k.nr));
  if (u) karten.push(u);
  return karten;
}
/** Die Geschichte der Runde, ueber die alle lachen. Nicht noch einmal das Ding von eben, wenn es etwas anderes gibt.
 *  @param {number[]} gezeigt @returns {KamKarte|null} */
function kamUnfall(gezeigt){
  const s = kamState, regel = kamRegel(), w = (/** @type {KamDing} */ d) => kamDingWert(d.id, regel.meinung, regel.werte);
  /** @type {{p:number,k:KamKarte}[]} */ const l = [];
  const dazu = (/** @type {number} */ p, /** @type {string} */ uid, /** @type {KamDing} */ d, /** @type {string} */ von, /** @type {string} */ satz, /** @type {string} */ zusatz) => l.push({ p: p + Math.random() + (gezeigt.includes(d.nr) ? -4 : 0), k: { art: 'unfall', uid, wert: w(d), id: d.id, nr: d.nr, von, satz, zusatz, key: '' } });
  s.sitz.forEach((/** @type {string} */ uid) => {
    const name = kamName(uid), raum = /** @type {KamDing[]} */ (s.raeume[uid].filter(Boolean));
    raum.forEach(d => {
      const sp = s.spur[d.nr] || [], letzte = sp[sp.length - 1], weg = sp.findIndex((/** @type {any} */ x) => x.art === 'schieben' && x.wer === uid), stark = Math.abs(w(d)) / 25;
      if (!letzte) return;
      if (letzte.art === 'klauen' && w(d) < 0) dazu(6 + stark, uid, d, letzte.von, `${name} hat ${kamEin(d.id)} geklaut.`, `Freiwillig. ${kamName(letzte.von)} ist erleichtert.`);
      else if (weg >= 0 && w(d) < 0) dazu(5 + stark, uid, d, letzte.wer, `${name} hat ${kamDie(d.id, 'wen')} weggeschoben.`, `${kamName(letzte.wer)} hat ${kamDing(d.id).g === 'm' ? 'ihn' : kamDing(d.id).g === 'n' ? 'es' : 'sie'} zurückgebracht.`);
      else if (sp.length >= 4) dazu(4 + sp.length / 2, uid, d, letzte.wer, `${kamGross(kamDie(d.id, 'wer'))} ${kamDing(d.id).g === 'p' ? 'sind' : 'ist'} ${sp.length}-mal umgezogen.`, `Und bei ${name} geblieben.`);
      if (letzte.art === 'schieben' && w(d) >= 40) dazu(3 + stark, uid, d, letzte.wer, `${kamName(letzte.wer)} hat ${kamDie(d.id, 'wen')} weggegeben.`, `${name} sagt danke.`);
    });
    const wert = kamStandWert(uid), ziege = raum.find(d => d.id === 'ziege');
    wert.gefressen.forEach(i => { const d = raum[i], h = ziege ? kamHerkunft(ziege, uid) : { von: '' }; if (ziege) dazu(7 + w(d) / 25, uid, ziege, h.von, `Die Ziege hat ${kamVon(name)} ${kamDing(d.id).name} gefressen.`, h.von ? `Die Ziege kam von ${kamName(h.von)}.` : 'Hingeschoben hatte sie niemand.'); });
  });
  return l.length ? l.sort((a, b) => b.p - a.p)[0].k : null;
}
/** Der Chef spricht zu jeder Karte. @param {number} ab Sekunden, die schon vorbei sind */
function kamKartenTakt(ab){
  const s = kamState;
  if (s.schritt !== 'begehung') return;
  s.karten.forEach((/** @type {KamKarte} */ k, /** @type {number} */ i) => { const t = i * KAM_DAUER.karte + .4 - ab; if (i && t > 0) kamSpaeter(t - .4, kamRender); if (t > 0) kamSpaeter(t, () => { if (k.key && kamStimmen[k.key]) kamStimmeAn(k.key); else if (!kam3dLaeuft()) { if (k.art === 'gut') SFX.correct(); else SFX.wrong(); } }); });
}
/** Karten der Begehung, die gerade dran ist. */
function kamKarteJetzt(){ const s = kamState; return s.schritt !== 'begehung' ? -1 : Math.min(s.karten.length - 1, Math.floor(Math.max(0, Date.now() - s.start) / 1000 / KAM_DAUER.karte)); }
/** Klaenge des Hauptfensters, solange die Buehne am Beamer nicht ihren eigenen Ton macht. */
function kamKlang(){
  const s = kamState;
  if (kam3dLaeuft()) return;
  if (s.schritt === 'zug') SFX.point();
  if (s.schritt === 'an' && !s.ansage) SFX.correct();
  if (s.schritt === 'wusch' && s.wege.some((/** @type {KamWeg} */ w) => w.ergebnis === 'finger')) kamSpaeter(1.2, () => SFX.wrong());
}

/* ── Pause und Eingaben ────────────────────────────────────────────────── */

/** Jemand muss kurz weg: ab der naechsten Runde ohne ihn. In dieser faellt seine Tuer jeden zweiten Gong von selbst zu. @param {string} uid */
function kamPause(uid){
  const s = kamState, p = kamByUid(uid);
  if (!p || p.computer || ['ehrung', 'schau', 'done'].includes(s.phase)) return;
  if (s.pause[uid]) delete s.pause[uid]; else s.pause[uid] = true;
  kamAlleBereit();
  kamKopfNeu(); kamRender();
}
function kamEingabeGeaendert(){
  const s = kamState;
  if (s.phase === 'intro'){
    let neu = false;
    const je = Math.ceil(kamMenschen().length / Object.keys(KAM_AERMEL).length);
    kamMenschen().forEach(p => {
      const e = p.key && s.eingaben[p.key], a = e && e.aermel;
      if (typeof a !== 'string' || !Object.prototype.hasOwnProperty.call(KAM_AERMEL, a) || a === p.wunsch || kamMenschen().filter(x => x.wunsch === a).length >= je) return;
      p.wunsch = a; neu = true;
    });
    if (neu) { kamAermelVerteilen(); kamKanalAbgleich(true, true); kamRender(); }
    return;
  }
  kamFortschrittZeigen();
  updateGamemaster();
  kamAlleBereit();
}

/* ── Handy-Kanal ───────────────────────────────────────────────────────────
   buzzer/kam/kopf            fuer alle, ohne jedes Geheimnis
   buzzer/kam/auftrag/<key>   nur dieses Handy hoert darauf
   buzzer/kam/answers/<key>   schreibt das Handy: { runde, art, platz, richtung } oder { runde, aermel }
   Kopf und Auftrag tragen beide nr (Beginn des Schritts). Das Handy zeigt einen Auftrag erst, wenn beide zusammenpassen. */
const kamKanal = makeRoundChannel('buzzer/kam', 'answers', roh => {
  if (kamState.schritt !== 'zug' && kamState.phase !== 'intro') return;
  const neu = kamEingabenAus(roh);
  if (JSON.stringify(neu) === JSON.stringify(kamState.eingaben)) return;
  kamState.eingaben = neu;
  kamEingabeGeaendert();
});
/** Nur Eingaben von Mitspielern zur laufenden Runde. @param {any} roh */
function kamEingabenAus(roh){
  /** @type {Record<string,any>} */ const ein = {};
  kamMenschen().forEach(p => { const e = p.key && roh && roh[p.key]; if (e && typeof e === 'object' && e.runde === kamState.round) ein[/** @type {string} */ (p.key)] = e; });
  return ein;
}
function kamZeitFuersHandy(){
  const rest = (kamState.bis - Date.now()) / 1000;
  return kamState.schritt === 'zug' && rest > 0 ? { start: firebase.database.ServerValue.TIMESTAMP, dauer: Math.round(rest * 10) / 10 } : null;
}
function kamKopf(){
  const s = kamState;
  return { active: true, nr: s.start, round: s.round, phase: s.phase, schritt: s.schritt || s.phase, zeit: kamZeitFuersHandy(), halt: s.haltRest >= 0, runde: s.runde + 1, runden: s.runden, anlauf: s.anlauf, gong: s.gong,
    warteraum: kamWarteraum(), wer: kamMenschen().filter(p => !s.pause[p.uid] || s.sitz.includes(p.uid)).map(p => p.key) };
}
/** Sitzt der Chef schon im Warteraum? Ab da kann es jeder Gong sein. */
function kamWarteraum(){ const s = kamState; return s.phase === 'runde' && s.gong >= KAM_WARTERAUM && ['zug', 'wusch', 'sprung'].includes(s.schritt); }
/** Alles, was ein Handy wissen darf. Von fremden Zimmern: Platz und Farbe. @param {KamSpieler} p @returns {Record<string,any>} */
function kamAuftrag(p){
  const s = kamState, regel = kamRegel(), a = { nr: s.start, sicht: s.schritt || s.phase, zimmer: p.zimmer, aermel: p.aermel };
  if (s.phase === 'film') return a;
  if (s.phase === 'intro'){ const je = Math.ceil(kamMenschen().length / Object.keys(KAM_AERMEL).length); return { ...a, gewaehlt: !!p.wunsch, vergeben: Object.keys(KAM_AERMEL).filter(x => x !== p.wunsch && kamMenschen().filter(q => q.wunsch === x).length >= je) }; }
  if (!s.sitz.includes(p.uid)) return { ...a, sicht: 'zuschauer' };
  const neben = kamNebenan(p.uid), flecken = (/** @type {string} */ u) => s.raeume[u].map((/** @type {KamDing|null} */ d, /** @type {number} */ i) => d && { platz: i, sorte: kamDing(d.id).sorte }).filter(Boolean);
  const nr = kamRegelNr(), m = s.meinung ? KAM_SORTEN[s.meinung] : null;
  /** @type {Record<string,any>} */ const v = { ...a, regel: nr, titel: KAM_REGELN[nr].titel, text: m ? kamMeinungSatz() : KAM_REGELN[nr].text, meinung: s.meinung || '', kombi: regel.kombi,
    dinge: s.raeume[p.uid].map((/** @type {KamDing|null} */ d, /** @type {number} */ i) => d && { platz: i, id: d.id, nr: d.nr, w: kamDingWert(d.id, regel.meinung, regel.werte) }).filter(Boolean),
    nachbarn: Object.fromEntries(Object.keys(neben).map(r => { const q = /** @type {KamSpieler} */ (kamByUid(neben[r])); return [r, { name: q.label, zimmer: q.zimmer, flecken: flecken(q.uid), offen: s.tuer.includes(q.uid) }]; })),
    tuerFrei: kamTuerFrei(p.uid), klauen: kamKlauenOffen(), ruf: s.phase === 'finale' && s.gong >= KAM_RUF_AB, finale: s.phase === 'finale', extra: s.plus[p.uid] || 0 };
  if (s.schritt === 'wusch') v.meldungen = kamMeldungen(p.uid);
  if (s.schritt === 'zug' && s.verpasst[p.uid]) v.verpasst = s.verpasst[p.uid];
  if (['an', 'begehung', 'stand'].includes(s.schritt) && s.wertung){
    const x = s.wertung.find((/** @type {any} */ y) => y.uid === p.uid), l = s.wertung.map((/** @type {any} */ y) => y.zimmer);
    v.ergebnis = { zimmer: x.zimmer, tuer: x.tuer, best: x.best, ruf: x.ruf, gesamt: x.gesamt, rang: 1 + l.filter((/** @type {number} */ y) => y > x.zimmer).length, von: l.length };
    v.herkunft = s.raeume[p.uid].filter(Boolean).map((/** @type {KamDing} */ d) => kamHerkunft(d, p.uid).satz).filter(Boolean);
  }
  if (s.schritt === 'stand'){ const l = kamRangliste(); v.punkte = p.score; v.platz = 1 + l.filter(q => q.score > p.score).length; }
  return v;
}
function kamMeinungSatz(){ const m = KAM_SORTEN[/** @type {string} */ (kamState.meinung)]; return m ? `Heute zählt ${m.alles} andersherum. Peinliches bringt Punkte, Schönes kostet.` : ''; }
/** Was gerade bei dir passiert ist. ton: gut, schlecht oder ''. @param {string} uid @returns {{ton:string,text:string}[]} */
function kamMeldungen(uid){
  const s = kamState, l = /** @type {{ton:string,text:string}[]} */ ([]), w = (/** @type {string} */ id) => kamDingWert(id, s.meinung, s.werte), sag = (/** @type {string} */ ton, /** @type {string} */ text) => l.push({ ton, text });
  s.wege.forEach((/** @type {KamWeg} */ x) => {
    const taeter = x.art === 'klauen' ? x.nach : x.von, opfer = x.art === 'klauen' ? x.von : x.nach, N = kamName(opfer), T = kamName(taeter), ich = taeter === uid;
    if (x.art === 'tuer') { if (ich && x.grund === 'selbst') sag('', 'Verbindung instabil. Deine Tür ist von selbst zugefallen.'); return; }
    if (!ich && opfer !== uid) return;
    if (x.art === 'schieben' && x.ergebnis === 'ok') { if (ich) sag('gut', `${kamGross(kamDie(x.id, 'wer'))} ${kamDing(x.id).g === 'p' ? 'sind' : 'ist'} jetzt bei ${N}.`); else sag(w(x.id) < 0 ? 'schlecht' : 'gut', `Von ${T}: ${kamStueck(x.id)}`); }
    if (x.ergebnis === 'prall' && ich) sag('schlecht', x.grund === 'voll' ? `Bei ${N} passt nichts mehr rein. ${kamGross(kamDie(x.id, 'wer'))} ${kamDing(x.id).g === 'p' ? 'bleiben' : 'bleibt'} hier.` : `${kamVon(N)} Tür war zu. ${kamGross(kamDie(x.id, 'wer'))} ${kamDing(x.id).g === 'p' ? 'sind' : 'ist'} wieder da.`);
    if (x.art === 'klauen' && x.ergebnis === 'ok') { if (ich) sag(w(x.id) < 0 ? 'schlecht' : 'gut', `Bei ${N} geklaut: ${kamStueck(x.id)}`); else sag(w(x.id) < 0 ? 'gut' : 'schlecht', `${T} hat ${kamDein(x.id)} geklaut.`); }
    if (x.ergebnis === 'finger' && ich) sag('schlecht', `Finger in ${kamVon(N)} Tür. ${kamZahl(KAM_FINGER)}`);
    if (x.ergebnis === 'leer' && ich) sag('', x.grund === 'voll' ? 'Dein Zimmer ist voll. Du musstest es stehen lassen.' : x.grund === 'schneller' ? `Jemand war schneller bei ${N}.` : `Weg! Bei ${N} stand da nichts mehr.`);
  });
  if (s.tuer.includes(uid)){ const n = (s.plusGong[uid] || 0) / KAM_TUER; if (n > 0) sag('gut', `Tür gehalten: ${n}-mal abgewehrt, ${kamZahl(n * KAM_TUER)}`); else if (!l.length) sag('', 'Tür gehalten. Es wollte keiner rein.'); }
  const v = s.raeumeVor && s.raeumeVor[uid] ? kamRaumWert(s.raeumeVor[uid], kamRegel()) : null, n = kamStandWert(uid), raum = s.raeume[uid].filter(Boolean);
  if (v && n.hof > v.hof) sag('gut', `Bio-Bauernhof! Ziege und Heu: ${kamZahl(KAM_HOF)}`);
  if (v && n.gefressen.length > v.gefressen.length) sag('schlecht', `Die Ziege frisst ${kamDein(raum[n.gefressen[0]].id)}.`);
  if (!l.length) sag('', 'Bei dir ist nichts passiert.');
  return l;
}
function kamAuftraege(){ return Object.fromEntries(kamMenschen().filter(p => p.key).map(p => [p.key, kamAuftrag(p)])); }
/** Handys auf den Stand des Schritts bringen.
 *  @param {boolean} neu das eben Gespielte gilt. Sonst (F5) erst holen, was waehrend des Neuladens ankam.
 *  @param {boolean} [behalten] Eingaben stehen lassen */
function kamKanalAbgleich(neu, behalten){
  const s = kamState;
  if (['ehrung', 'schau', 'done'].includes(s.phase)) { kamKanalZu(false); return; }
  if (s.phase === 'intro' && !behalten && neu) { s.round = nextRoundId(s.round); s.eingaben = {}; }
  const ref = kamKanal.open();
  if (!ref) return;
  const start = s.start, round = s.round, gilt = () => kamState === s && s.start === start && s.round === round && s.active, offen = s.schritt === 'zug' || s.phase === 'intro';
  /* attach liefert sofort alles, was schon dasteht. Zwischen zwei Gongs hoert der Host weiter zu, die Rundennummer sortiert. */
  const horchen = () => { if (gilt() && offen) kamKanal.attach(); };
  if (neu) { ref.update({ kopf: kamKopf(), auftrag: kamAuftraege(), ...(offen && !behalten ? { answers: null } : {}) }).then(horchen).catch(() => {}); return; }
  ref.child('answers').once('value').then(snap => {
    if (!gilt()) return undefined;
    if (offen) s.eingaben = { ...s.eingaben, ...kamEingabenAus(snap.val()) };
    kamFortschrittZeigen();
    return ref.update({ kopf: kamKopf(), auftrag: kamAuftraege() }).then(horchen);
  }).catch(() => {});
}
/** Nur der Kopf, mitten im Schritt: Zeit, Halt, Pause. */
function kamKopfNeu(){ if (kamKanal.ref && !['ehrung', 'schau', 'done'].includes(kamState.phase)) kamKanal.ref.child('kopf').set(kamKopf()).catch(() => {}); }
/** @param {boolean} ganz auch die Auftraege loeschen (Beenden) */
function kamKanalZu(ganz){
  kamKanal.detach();
  if (!kamKanal.ref) return;
  kamKanal.ref.child('kopf').update({ active: false, zeit: null }).catch(() => {});
  if (ganz) kamKanal.ref.update({ auftrag: null, answers: null }).catch(() => {});
}

/* ── Siegerehrung und Highlights ───────────────────────────────────────────
   Ab hier kein Undo mehr: das Ergebnis ist beim Turnier gemeldet. */

/** Nur Menschen: der Praktikant laeuft ausser Konkurrenz. @returns {KamSpieler[]} */
function kamRangliste(){ return kamMenschen().sort((a, b) => b.score - a.score); }
/** Die drei besten Stufen, bei Gleichstand mehrere Leute auf einer. Dazu das schoenste Zimmer, das der Erste davon am Abend hatte. */
function kamPodium(){
  /** @type {{platz:number,punkte:number,uids:string[],zimmer:string,dinge:any[]}[]} */ const stufen = [];
  kamRangliste().forEach((p, i) => { const st = stufen[stufen.length - 1]; if (st && st.punkte === p.score) st.uids.push(p.uid); else if (i < 3) stufen.push({ platz: i + 1, punkte: p.score, uids: [p.uid], zimmer: p.zimmer, dinge: (kamZimmerDesAbends(true, p.uid) || { dinge: [] }).dinge }); });
  return stufen;
}
/** Das schoenste oder schlimmste Zimmer des Abends. Das schlimmste haengt als Briefmarke neben dem Sieger.
 *  @param {boolean} gut @param {string} [uid] nur seins @returns {any} */
function kamZimmerDesAbends(gut, uid){
  /** @type {any} */ let best = null;
  kamState.archiv.forEach((/** @type {any} */ a) => a.wertung.forEach((/** @type {any} */ x) => { const p = kamByUid(x.uid); if (p && (!uid || uid === x.uid) && (!best || (gut ? x.zimmer > best.wert : x.zimmer < best.wert))) best = { uid: x.uid, wert: x.zimmer, zimmer: p.zimmer, dinge: kamListe(a.raeume[x.uid]) }; }));
  return best;
}
function kamEhrungAuf(){
  const s = kamState;
  s.highlights = kamHighlightsSuchen(); s.hl = 0;
  s.bericht = tournamentReportTeamless('Kamera an!', kamMenschen(), (/** @type {any} */ p) => p.score, fieldVal('kam-tour-mode'));
  kamUndoStack.reset();
  kamSchritt('ehrung', '', 0);
  if (kam3dLaeuft()) return;
  kamEhrungZeiten().forEach((t, i) => kamSpaeter(t + .3, () => { if (i) SFX.correct(); else SFX.fanfare(!kamStimmen.hl_start); }));
}
/** Was vom Abend bleibt, das schoenste Zimmer zum Schluss. */
function kamHighlightsSuchen(){
  const s = kamState, leute = kamMenschen().filter(p => s.bilanz[p.uid]), top = (/** @type {string} */ k) => [...leute].sort((a, b) => s.bilanz[b.uid][k] - s.bilanz[a.uid][k])[0], zahl = (/** @type {KamSpieler|undefined} */ p, /** @type {string} */ k) => p ? s.bilanz[p.uid][k] : 0;
  let zimmer = 0, ziegeBei = '';
  s.archiv.forEach((/** @type {any} */ a) => Object.keys(a.raeume).forEach(u => a.raeume[u].forEach((/** @type {KamDing|null} */ d) => {
    if (!d || d.id !== 'ziege') return;
    const n = new Set((a.spur[d.nr] || []).flatMap((/** @type {any} */ x) => [x.von, x.nach])).size;
    if (n > zimmer) { zimmer = n; ziegeBei = u; }
  })));
  const muell = kamZimmerDesAbends(false), schoen = kamZimmerDesAbends(true), dieb = top('geklaut'), tuer = top('tuer'), finger = top('finger');
  const bild = (/** @type {any} */ x) => ({ uid: x.uid, zimmer: x.zimmer, dinge: x.dinge }), wer = (/** @type {KamSpieler} */ p) => ({ uid: p.uid, zimmer: p.zimmer, dinge: [] });
  return [
    zimmer >= 3 && { art: 'ziege', titel: 'Die Ziege auf Tour', text: `Eine Ziege, ${zimmer} Zimmer, eine Runde.`, zusatz: `Geblieben ist sie bei ${kamName(ziegeBei)}.`, uid: ziegeBei, zimmer: (kamByUid(ziegeBei) || { zimmer: '' }).zimmer, dinge: [{ platz: 5, id: 'ziege' }] },
    muell && muell.wert < 0 && { art: 'muell', titel: 'Das schlimmste Zimmer', text: `${kamName(muell.uid)}: ${kamZahl(muell.wert)}`, zusatz: 'Eine Deponie mit Internet', ...bild(muell) },
    zahl(dieb, 'geklaut') >= 3 && { art: 'dieb', titel: 'Langfinger', text: `${/** @type {KamSpieler} */ (dieb).label} hat ${zahl(dieb, 'geklaut')}-mal zugegriffen.`, zusatz: 'Der Vertrieb hat schon angerufen', ...wer(/** @type {KamSpieler} */ (dieb)) },
    zahl(tuer, 'tuer') >= 4 && { art: 'tuer', titel: 'Türsteher', text: `${/** @type {KamSpieler} */ (tuer).label} hat ${zahl(tuer, 'tuer')}-mal die Tür zugehalten.`, zusatz: `${zahl(tuer, 'abgewehrt')}-mal wollte wirklich jemand rein`, ...wer(/** @type {KamSpieler} */ (tuer)) },
    zahl(finger, 'finger') >= 2 && { art: 'finger', titel: 'Finger in der Tür', text: `${/** @type {KamSpieler} */ (finger).label}, ${zahl(finger, 'finger')}-mal.`, zusatz: 'Beim ersten Mal war es noch ein Unfall', ...wer(/** @type {KamSpieler} */ (finger)) },
    schoen && schoen.wert > 0 && { art: 'schoen', titel: 'Das schönste Zimmer', text: `${kamName(schoen.uid)}: ${kamZahl(schoen.wert)}`, zusatz: 'Bitte nicht ausziehen', ...bild(schoen) },
  ].filter(Boolean);
}
/** Naechste Karte, von der Schau oder vom Knopf. @param {number} i @param {boolean} [klick] */
function kamHighlight(i, klick){
  const s = kamState;
  if (klick && Date.now() - s.start < KAM_KLICKSPERRE) return;
  const dran = s.phase === 'ehrung' ? i === 0 : s.phase === 'schau' && i === s.hl + 1;
  if (!dran) return;
  if (i >= s.highlights.length) { kamFinish(); return; }
  s.hl = i;
  kamSchritt('schau', '', 0);
  if (!kam3dLaeuft()) { if (s.ansage) SFX.tick(); else SFX.point(); }
}
function kamFinish(){
  const s = kamState;
  if (s.phase !== 'schau' && s.phase !== 'ehrung') return;
  s.active = false;
  kamSchritt('done', '', 0);
  setTimeout(updateGamemaster, KAM_KLICKSPERRE + 50);   // gibt die Knoepfe frei
  kamKanalZu(true);
  if (s.ansage) kamSpaeter(s.ansage.dauer, () => { if (screenActive('kam-screen')) SFX.fanfare(false); }); else SFX.fanfare(false);
}

/* ── Beamer ────────────────────────────────────────────────────────────── */

/** Spielt der Beamer gerade seine eigene Buehne? */
function kam3dLaeuft(){ try { return !!(boardWin && !boardWin.closed && /** @type {any} */ (boardWin).kam3dAn); } catch { return false; } }
/** Vom Beamerfenster geholt: sein eigener AudioContext bliebe ohne Klick stumm. */
function kamTonquelle(){ return SFX.ctx(); }
/** @param {KamRaum|undefined|null} raum */
function kamListe(raum){ return (raum || []).map((d, i) => d && { platz: i, id: d.id, nr: d.nr }).filter(Boolean); }
/** Alles, was die Buehne wissen muss. Was in den Zimmern steht, ist dabei, sie zeichnet es unscharf. Nicht dabei, bis es
 *  so weit ist: wer was vorhat, welche Tuer zugeht, wann der Chef kommt und was die Zimmer wert sind. */
function kamStandFuer3d(){
  const s = kamState, call = kamImCall(), auf = ['an', 'begehung', 'stand'].includes(s.schritt), zug = s.schritt === 'zug', b = kamBrett(s.sitz.length || 4);
  const wer = call ? kamDabei() : s.players.filter((/** @type {KamSpieler} */ p) => !p.computer || (s.sitz.includes(p.uid) ? s.phase !== 'intro' : s.phase === 'intro' && kamMenschen().length % 2));
  return JSON.stringify({
    phase: s.phase, schritt: s.schritt, start: s.start, halt: s.haltRest >= 0, runde: s.runde + 1, runden: s.runden, anlauf: s.anlauf, anlaeufe: KAM_ANLAEUFE, regel: s.phase === 'finale' ? 9 : kamRegelNr(), gong: s.gong, warteraum: kamWarteraum(),
    brett: b,
    spieler: wer.map((/** @type {KamSpieler} */ p, /** @type {number} */ i) => ({ uid: p.uid, name: p.label, platz: call ? s.sitz.indexOf(p.uid) : i, platzVor: s.platzVor ? s.platzVor[p.uid] : null, zimmer: p.zimmer, stuhl: p.stuhl, tasse: p.tasse, figur: p.figur, farbe: p.color, aermel: p.aermel, punkte: kamPunkteZeigen(p), fertig: zug && kamFertig(p), computer: p.computer, instabil: zug && !!s.verpasst[p.uid] })),
    zimmer: call ? Object.fromEntries(s.sitz.map((/** @type {string} */ u) => [u, kamListe(s.raeume[u])])) : {},
    zimmerVor: s.raeumeVor && s.schritt === 'wusch' ? Object.fromEntries(s.sitz.map((/** @type {string} */ u) => [u, kamListe(/** @type {any} */ (s.raeumeVor)[u])])) : null,
    zuege: s.schritt === 'wusch' ? s.wege : null, tuer: s.schritt === 'wusch' ? s.tuer : [], offen: zug ? s.tuer : [],
    meinung: s.meinung && call ? { sorte: s.meinung, name: KAM_SORTEN[s.meinung].name, satz: kamMeinungSatz() } : null,
    begehung: auf && s.wertung ? { je: KAM_DAUER.karte, karten: s.karten, werte: s.wertung } : null,
    rufer: s.phase === 'finale' && ['wusch', 'an', 'begehung'].includes(s.schritt) ? s.rufer : null,
    zeitEnde: zug ? s.bis : 0, ansage: s.ansage, filmStart: s.phase === 'film' ? s.filmStart : 0,
    hlStart: s.phase === 'ehrung' ? kamSchau.start : null, zeiten: s.phase === 'ehrung' ? kamEhrungZeiten() : null,
    stand: s.schritt === 'stand' || s.phase === 'done' ? kamStand() : null,
    podium: s.phase === 'ehrung' ? kamPodium() : null, schlimmstes: s.phase === 'ehrung' ? kamZimmerDesAbends(false) : null,
    hl: s.phase === 'schau' ? s.highlights[s.hl] || null : null,
  });
}
function kamStand(){
  const s = kamState;
  return s.players.filter((/** @type {KamSpieler} */ p) => !p.computer || (s.phase !== 'done' && s.sitz.includes(p.uid))).map((/** @type {KamSpieler} */ p) => ({ uid: p.uid, punkte: p.score, plus: s.phase === 'done' ? 0 : p.score - (s.vorher[p.uid] || 0) })).sort((/** @type {any} */ a, /** @type {any} */ b) => b.punkte - a.punkte || b.plus - a.plus);
}

/* ── Editor: Punkte je Ding ────────────────────────────────────────────── */

function renderKamEditor(){
  const zeile = (/** @type {string} */ id) => { const d = KAM_DINGE[id], w = kamDingWert(id, null, kamData.werte), neu = kamData.werte[id] !== undefined; return `<div class="kam-zeile${w === 0 ? ' aus' : ''}"><i style="background:${KAM_SORTEN[d.sorte].farbe}"></i><label for="kam-w-${id}">${escapeHtml(d.name)}</label><span>${KAM_SORTEN[d.sorte].name}</span><input type="number" id="kam-w-${id}" step="10" min="-200" max="200" value="${w}" onchange="kamSetWert('${id}', this.value)">${neu ? `<button class="btn btn-secondary btn-xs" onclick="kamSetWert('${id}', '')">Vorgabe ${kamZahl(d.wert)}</button>` : '<b></b>'}</div>`; };
  const ids = Object.keys(KAM_DINGE);
  setHtml('kam-editor', `<div class="hint-line">Schönes bringt Punkte, Peinliches kostet. Bei 0 kommt das Ding nicht vor. Der Farbpunkt ist der Fleck, den die anderen im Weichzeichner sehen.</div>
    <div class="kam-spalten"><div><div class="label">Schön</div>${ids.filter(id => KAM_DINGE[id].wert > 0).map(zeile).join('')}</div><div><div class="label">Peinlich</div>${ids.filter(id => KAM_DINGE[id].wert < 0).map(zeile).join('')}</div></div>`);
}
/** @param {string} id @param {string} v leer = Vorgabe */
function kamSetWert(id, v){
  const n = Math.round(Number(v) / 10) * 10;
  if (v === '' || !isFinite(n) || n === KAM_DINGE[id].wert) delete kamData.werte[id]; else kamData.werte[id] = Math.max(-200, Math.min(200, n));
  kamSave(); renderKamEditor();
}
/** Nur bekannte Dinge mit brauchbaren Zahlen. @param {any} w @returns {Record<string,number>} */
function kamWerteSauber(w){ return Object.fromEntries(Object.entries(w && typeof w === 'object' ? w : {}).filter(([id, n]) => Object.prototype.hasOwnProperty.call(KAM_DINGE, id) && typeof n === 'number' && isFinite(n) && Math.abs(n) <= 200)); }
function kamVorgabe(){ if (!confirm('Eigene Punkte verwerfen und die mitgelieferten laden?')) return; kamData.werte = {}; kamSave(); renderKamEditor(); }
function exportKam(){ downloadJSON({ werte: Object.fromEntries(Object.keys(KAM_DINGE).map(id => [id, kamDingWert(id, null, kamData.werte)])) }, 'kamera-an.json'); }
/** Datei { werte: { ziege: -60, … } }. @param {any} e */
function importKam(e){
  readJsonFile(e, (/** @type {any} */ d) => {
    const w = kamWerteSauber(d && d.werte);
    if (!Object.keys(w).length) throw new Error('Datei braucht "werte" mit Dingen und Punkten');
    kamData.werte = Object.fromEntries(Object.entries(w).filter(([id, n]) => n !== KAM_DINGE[id].wert));
    kamSave(); renderKamEditor();
  });
}
function kamSave(){ return storeSaveData('kamData', kamData, 'Die Punkte (Kamera an!)'); }
function kamLoad(){ const d = storeGetJson('kamData'); if (d && typeof d === 'object') kamData.werte = kamWerteSauber(d.werte); }
kamLoad();
function kamSaveSettings(){ const s = kamState; storeSetJson('kamSettings', { v: 1, runden: s.runden, zug: s.zugSek, finale: s.mitFinale ? 'an' : 'aus', tourMode: fieldVal('kam-tour-mode') }); }
function kamLoadSettings(){
  const s = storeGetJson('kamSettings');
  if (!s) return;
  if (s.runden != null) fieldSet('kam-rounds', s.runden);
  if (s.zug != null) fieldSet('kam-t-zug', s.zug);
  if (s.finale === 'an' || s.finale === 'aus') fieldSet('kam-finale', s.finale);
  if (s.tourMode === 'team' || s.tourMode === 'einzel') fieldSet('kam-tour-mode', s.tourMode);
}
/** Gerufen aus roster.js, sobald sich die Auswahl aendert. */
function renderKamAnzahl(){
  const n = rosterContestants('kam').filter(p => p.key).length, b = kamBrett(n + n % 2);
  setText('kam-anzahl', n < KAM_MIN ? `Noch ${KAM_MIN - n} ${KAM_MIN - n === 1 ? 'Person fehlt' : 'Leute fehlen'}: es braucht mindestens drei mit Handy.` : n > KAM_MAX ? `${n} sind zu viele, bei zehn ist Schluss.` : `${n} im Call, das sind ${b.spalten} mal ${b.zeilen} Kacheln.${n % 2 ? ' Den freien Platz übernimmt der Praktikant.' : ''}`);
}
/** Nach dem Neuladen (js/resume.js): derselbe Schritt, die Uhr laeuft weiter. @param {any} stand */
function kamFortsetzen(stand){
  kamWeckerWeg();
  kamState = Object.assign(kamLeer(), stand, { ansage: null });
  const s = kamState;
  if (s.phase === 'film') { s.phase = 'intro'; s.schritt = ''; s.bis = 0; s.start = Date.now(); }   // der Film faengt nicht noch einmal an
  if (kamImCall() && (!Array.isArray(s.sitz) || s.sitz.length < 4)) { s.phase = 'intro'; s.schritt = ''; s.bis = 0; }   // kaputter Stand: lieber von vorn als weisse Leinwand
  kamStimmenLaden();
  ensurePlayersConnected();
  // Waehrend des Neuladens abgelaufen: ein Gong bekommt noch einmal zehn Sekunden, damit die Handys wieder da sind.
  if (s.bis && s.haltRest < 0) s.bis = Math.max(s.bis, Date.now() + (s.schritt === 'zug' ? 10000 : 2500));
  showScreen('kam-screen');
  kamKanalAbgleich(s.phase === 'intro');
  kamRender();
  kamKartenTakt((Date.now() - s.start) / 1000);
  kamUhrAn();
}

/* ── Intro und Anleitung ───────────────────────────────────────────────── */

function kamIntroThenGame(){
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const old = document.querySelector('.black-backdrop');
  if (old) old.remove();
  addBlackBackdrop();
  openGamemaster();
  runIntroThen(() => {
    const ov = document.createElement('div');
    ov.className = 'intro-overlay';
    ov.innerHTML = `<div class="game-intro-sign">${gameCardIcon('kam')}</div>`;
    document.body.appendChild(ov);
    kamStimmenLaden();
    ov.addEventListener('click', () => closeOverlay(ov, () => kamFilmBereit(da => { if (da) kamFilmStart(); else runTutorial(kamTutorialSlides(), kamLos); })));
  });
}
/** Statt einer Titelkarte: alle Kacheln, und auf den Handys waehlt jeder seinen Aermel. */
function kamLos(){
  if (!kamState.active) return;
  showScreen('kam-screen');
  kamSchritt('intro', '', 0);
  fadeOutBackdrop(document.querySelector('.black-backdrop'));
}
function showKamTutorial(){ runTutorial(kamTutorialSlides()); }

/* ── Gamemaster-Panel ──────────────────────────────────────────────────── */

/** @param {string} pfx */
function kamGmControlsHtml(pfx){
  const s = kamState, t = s.start;
  const gold = (/** @type {string} */ fn, /** @type {string} */ x) => `<button class="gm-btn gm-gold" onclick="${pfx}${fn}">${x}</button>`;
  const grau = (/** @type {string} */ fn, /** @type {string} */ x) => `<button class="gm-btn gm-gray" onclick="${pfx}${fn}">${x}</button>`;
  if (s.phase === 'done'){
    // Der Endstand kommt auch von selbst: wer da gerade „Endstand" druecken wollte, landete sonst im Menue.
    const html = tournamentEndButtonHtml(pfx) + gold(`gmShowScreen('kam-setup-screen')`, 'Nochmal') + grau(`gmShowScreen('menu-screen')`, 'Zum Menü');
    return Date.now() - s.start < KAM_KLICKSPERRE ? html.replace(/<button /g, '<button disabled ') : html;
  }
  let b = '';
  if (s.phase === 'film') b += gold(`kamWeiter(${t})`, 'Film überspringen');
  if (s.phase === 'intro') b += gold(`kamRundeAuf(${t})`, 'Runde 1 beginnt');
  if (kamImCall()){
    if (s.schritt === 'stand') b += s.runde + 1 < s.runden ? gold(`kamRundeAuf(${t})`, 'Nächste Runde') : s.mitFinale ? gold(`kamFinaleAuf(${t})`, 'Zum Finale') + grau(`kamOhneFinale(${t})`, 'Ohne Finale zur Siegerehrung') : gold(`kamOhneFinale(${t})`, 'Zur Siegerehrung');
    else {
      b += gold(`kamWeiter(${t})`, /** @type {Record<string,string>} */ ({ ansage: 'Los geht’s', zug: 'Gong jetzt', wusch: 'Weiter', sprung: 'Weiter', an: 'Begehung', begehung: s.phase === 'runde' ? 'Punktestand' : s.anlauf < KAM_ANLAEUFE ? 'Nächster Anlauf' : 'Zur Siegerehrung' })[s.schritt] || 'Weiter');
      if (!hostMit() && s.schritt === 'zug' && s.phase === 'runde' && s.gong < s.ende) b += grau(`kamJetztAn(${t})`, 'Kamera an nach diesem Gong');
      b += grau('kamHalt()', s.haltRest >= 0 ? '▶ Weiterlaufen lassen' : '⏸ Anhalten');
    }
  }
  if (s.phase === 'ehrung') b += gold('kamHighlight(0,true)', s.highlights.length ? 'Highlights zeigen' : 'Endstand');
  if (s.phase === 'schau') b += gold(`kamHighlight(${s.hl + 1},true)`, s.hl + 1 < s.highlights.length ? 'Nächstes Highlight' : 'Endstand');
  b += grau('kamMusikUmschalten()', '🎵 Musik ' + (KAM_MUSIK.an ? 'aus' : 'an'));
  if (kamUndoStack.can()) b += `<button class="gm-btn gm-orange" onclick="${pfx}kamUndo()">↩ Runde zurück</button>`;
  return b;
}
/** @param {string} uid */
function kamGmZug(uid){
  const s = kamState, p = kamByUid(uid), z = p && (p.computer ? (s.computer[uid] || {}).zug : kamEingabe(p)), n = kamNebenan(uid);
  if (!z) return p && p.key && !onlinePlayerKeys[p.key] ? 'offline?' : '…';
  if (z.art === 'schieben') return `${escapeHtml(kamStueck(/** @type {KamDing} */ (s.raeume[uid][z.platz]).id))} zu ${escapeHtml(kamName(n[z.richtung]))}`;
  if (z.art === 'klauen') return `klaut ${escapeHtml(kamStueck(/** @type {KamDing} */ (s.raeume[n[z.richtung]][z.platz]).id))} bei ${escapeHtml(kamName(n[z.richtung]))}`;
  return { tuer: 'Tür zu', ruf: 'KAMERA AN!', nichts: 'hält still' }[/** @type {string} */ (z.art)] || '';
}
function kamGmHaupt(){
  const s = kamState;
  if (s.phase === 'film') return '<div class="question">Der Film läuft.</div><div class="hint-line">Er erklärt die Regeln und dauert knapp eine Minute.</div>';
  if (s.phase === 'intro') return `<div class="question">Alle sind im Call.</div><div class="hint-line">Auf den Handys wählt jeder seinen Ärmel. ${s.runden} Runden${s.mitFinale ? ', dann das Finale' : ''}. Innerhalb einer Runde läuft alles von selbst, zwischen den Runden wartet das Spiel auf dich.</div>`;
  if (kamImCall()){
    const nr = kamRegelNr(), k = s.schritt === 'begehung' || s.schritt === 'an';
    return `<div class="question"><small>${escapeHtml(s.meinung ? kamMeinungSatz() : KAM_REGELN[nr].text)}</small>${escapeHtml(KAM_REGELN[nr].titel)}</div>
      ${s.phase === 'runde' && !['an', 'begehung', 'stand'].includes(s.schritt) ? `<div class="hint-line"><span>Der Chef kommt nach Gong <b>${s.ende}</b>. Das weißt nur du.</span></div>` : ''}
      ${s.haltRest >= 0 ? '<div class="hint-line"><b>Angehalten.</b> Die Handys wissen Bescheid.</div>' : ''}
      ${k ? s.karten.map((/** @type {KamKarte} */ x) => `<div class="answer"><span class="text"><b>${x.art === 'gut' ? 'Bestes Zimmer' : x.art === 'schlimm' ? 'Schlimmstes Zimmer' : 'Der Unfall'}: ${escapeHtml(kamName(x.uid))}</b>${escapeHtml(x.satz)} ${escapeHtml(x.zusatz)}</span></div>`).join('') : ''}
      <div class="kacheln" style="--s:${kamBrett(s.sitz.length).spalten}">${kamDabei().map(p => { const w = kamStandWert(p.uid); return `<div><b>${escapeHtml(p.label)}</b><strong class="${w.wert < 0 ? 'minus' : ''}">${kamZahl(w.wert)}</strong><span>${s.raeume[p.uid].filter(Boolean).map((/** @type {KamDing} */ d) => escapeHtml(kamDing(d.id).name)).join(', ') || 'leer'}</span>${s.schritt === 'zug' ? `<em>${kamGmZug(p.uid)}</em>` : ''}</div>`; }).join('')}</div>`;
  }
  if (s.phase === 'ehrung' || s.phase === 'schau') return `<div class="question">${s.phase === 'ehrung' ? 'Siegerehrung' : escapeHtml((s.highlights[s.hl] || {}).titel || '')}</div><div class="hint-line" style="margin-bottom:8px;">Läuft von selbst bis zum Endstand. Der Knopf springt vor.</div><div class="answer-list">${s.highlights.map((/** @type {any} */ h, /** @type {number} */ i) => `<div class="answer"${s.phase === 'schau' && i === s.hl ? ' style="outline:2px solid #FFD23F;"' : ''}><span class="text"><b>${escapeHtml(h.titel)}</b>${escapeHtml(h.text)}</span></div>`).join('')}</div>`;
  return `<div class="question">Spielende</div>${s.bericht ? `<div class="hint-line">${escapeHtml(s.bericht)}</div>` : ''}`;
}
function updateGamemasterKam(){
  const s = kamState, ende = ['ehrung', 'schau', 'done'].includes(s.phase);
  /** @type {Record<string,string>} */ const schritte = { ansage: 'Ansage', zug: `Gong ${s.gong}`, wusch: `Gong ${s.gong}`, sprung: 'Neu sortiert', an: 'Kamera an!', begehung: 'Begehung', stand: 'Punktestand' };
  const wo = s.phase === 'runde' ? `Runde ${s.runde + 1}/${s.runden} · ${schritte[s.schritt]}` : s.phase === 'finale' ? `Finale ${s.anlauf}/${KAM_ANLAEUFE} · ${schritte[s.schritt]}` : /** @type {Record<string,string>} */ ({ film: 'Film', intro: 'Alle da', ehrung: 'Siegerehrung', schau: 'Highlights', done: 'Spielende' })[s.phase];
  const gmHtml = `<!DOCTYPE html>
<html><head><meta charset="UTF-8">
<meta name="color-scheme" content="dark">
<link href="${FONT_BASE}inter_bebas-neue-015060.css" rel="stylesheet">
<style>${GM_SHARED_CSS}
  .question small{display:block;font-size:.8rem;font-weight:600;opacity:.75;}
  .answer .text b{display:block;font-size:.78rem;opacity:.8;} .answer{margin-bottom:6px;}
  .kacheln{display:grid;grid-template-columns:repeat(var(--s),minmax(0,1fr));gap:8px;margin-top:12px;} .kacheln > div{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 8px;align-content:start;padding:9px 11px;border:1.5px solid rgba(128,128,128,.45);border-radius:6px;font-size:.82rem;line-height:1.35;}
  .kacheln b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:.92rem;} .kacheln strong{font-variant-numeric:tabular-nums;} .kacheln .minus{color:light-dark(#A3231C,#FF9A8F);} .kacheln span,.kacheln em{grid-column:1/-1;overflow-wrap:anywhere;} .kacheln em{font-style:normal;font-weight:700;padding-top:4px;border-top:1px solid rgba(128,128,128,.4);}
  .money{display:flex;align-items:center;gap:10px;font-size:.88rem;margin-bottom:5px;} .money span{flex:1;} .money strong{color:#FFD23F;} .money.aus span{opacity:.6;} .money .gm-btn{padding:8px 12px;min-height:36px;font-size:.78rem;}
</style></head><body>
  ${gmHeaderHtml('Gamemaster', `Kamera an! · ${wo}`)}
  <div class="gm-body">
  <div class="gm-main">${hostMit() ? hostMitHaupt('kam') : kamGmHaupt()}</div>
  <div class="gm-side">
  <div class="panel">
    <div class="panel-head"><span>🏆 Wertung</span></div>
    ${[...s.players].filter(p => !p.computer || s.sitz.includes(p.uid)).sort((a, b) => kamPunkteZeigen(b) - kamPunkteZeigen(a)).map(p => `<div class="money${s.pause[p.uid] ? ' aus' : ''}"><span>${escapeHtml(p.label)}</span><strong>${kamPunkteZeigen(p)}</strong>${ende || p.computer ? '' : `<button class="gm-btn gm-gray" onclick="opener.kamPause(${escJsArg(p.uid)})">${s.pause[p.uid] ? 'Wieder dabei' : 'Pause'}</button>`}</div>`).join('')}
    ${ende ? '' : `<div class="hint-line">Pause: ab der nächsten Runde ohne ihn.${s.phase === 'finale' ? ' Im Finale steht der Stand von davor.' : ''}</div>`}
  </div>
  ${gmNotesPanelHtml()}
  </div>
  </div>
  <div class="gm-actions">${kamGmControlsHtml('opener.')}</div>
</body></html>`;
  commitGamemasterHtml(gmHtml);
}
