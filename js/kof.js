// @ts-check
/* ═══ NICHT MEIN KOFFER! ════════════════════════════════════════════════════
   Jeder packt heimlich einen Koffer, mit oder ohne etwas Verbotenem. Im Roentgen sehen alle nur
   Umrisse und tippen auf die Stelle oder winken durch. Ab der zweiten Rundenart legt einem ein
   Freund etwas hinein. Im Finale stimmen alle ab, was verboten wird.

   Warum so:
   - Auch ein sauberer Koffer verdient an jedem falschen Alarm. Ohne das waere „immer durchwinken"
     richtig, und niemand saehe noch hin (nachgerechnet in tools/shots/kof.js, Teil regeln).
   - EINE Uhr fuer alles (zeitEnde): jeder Schritt hat eine Dauer, danach geht es von selbst weiter.
     Der Goldknopf macht dasselbe frueher, „Anhalten" stellt sie ab. Verworfen: Timer je Schritt,
     nach F5 und Undo liefen sie auseinander.
   - Jeder Druck nennt den Schritt, den er meint (kofWeiter(start)). Ein Doppeltipp, ein verspaeteter
     Fernbefehl oder ein Druck genau im Wechsel tut deshalb nie etwas Zweites.
   - Hoechstens EIN verbotenes Ding je selbst gepacktem Koffer. Mit zweien waere „viel hilft viel" bei
     kleinen Dingen immer richtig.
   - Kein Verrat: data-spiel und buzzer/kof sagen vor dem Aufmachen nie, was verboten ist, und nie,
     wer etwas untergeschoben hat. Der Unterschieber bekommt dasselbe Handybild, seine Abdruecke und
     Scheinpunkte stehen bei den anderen, bis „Wer war das?" vorbei ist. Punktestaende aendern sich
     erst, wenn der Koffer ganz durch ist.

   Das Publikum sieht die Buehne des Beamers (mainscreen/kof.js), gesteuert ueber data-spiel an
   #kof-buehne. Die Buehne hier zeigt das Hauptfenster und ist der Rueckfall: echte Bilder, von
   KofRoentgen gerechnet und als <img> eingesetzt, weil der Spiegel keinen Canvas mitnimmt.
   ════════════════════════════════════════════════════════════════════════ */

const KOF_MIN = 3, KOF_MAX = 10, KOF_MAX_ERKL = 60;
/** @type {Record<string,number>} */
const KOF_WERT = { klein: 80, mittel: 110, gross: 140 };   // was ein verbotenes Ding bringt, mal Anteil der Getaeuschten
const KOF_SAUBER = 140, KOF_RECHT = 25, KOF_TREFFER = 50, KOF_FEHLALARM = -15, KOF_ANKOMMEN = 150;
/** Sekunden je Schritt, der von selbst laeuft. */
const KOF_TAKT = { vorschrift: 8, rollt: 4, auf: 11, werauf: 5, stand: 13, erklaerung: 10, schredder: 11, griffauf: 10, letzte: 12, schau: 7 };
/** Zeittafel beim Aufmachen, dieselbe wie in styles.css (.k-auf) und am Beamer: Abdruecke, Lichtkante, Stempel, Punkte. */
const KOF_AUF = { tipps: .3, kante: 3.4, stempel: 5.4, punkte: 6.6 };
/** Finale: ab welchem Anteil des Schritts die Leinwand alles gezeigt hat (mainscreen/kof-finale.js). Vorher verraet das Handy nichts. */
const KOF_FINALE_OFFEN = /** @type {Record<string,number>} */ ({ schredder: .86, griffauf: .74, letzte: .72 });
/** Sekunde, in der ein Platz geehrt wird, der Sieger zuerst. Je nach Zahl der Stufen. */
const KOF_EHRUNG = [[1.4], [4.4, 1.4], [7.4, 4.4, 1.4]];
const KOF_BEINE = ['dackel', 'igel', 'schildkroete', 'hummer'];
const KOF_ZENSIERT = '▇▇▇▇▇ (vom Zoll geschwärzt)';

/** @typedef {{uid:string,label:string,name:string,avatar:any,color:any,key:string,koffer:number,score:number}} KofSpieler */
/** @typedef {{x:number,y:number}|{durch:true}} KofTipp */
/** @typedef {{verboten:number[],wert:number,zaehlt:string[],getaeuscht:number,lohn:number,treffer:string[],plus:Record<string,number>}} KofErgebnis */
/** fremd: Stelle in dinge, die der Unterschieber hineingelegt hat, sonst -1.
 *  @typedef {{wem:string,dinge:KofLage[],erklaerung:string,eigen:boolean,zensiert:boolean,unter:string|null,fremd:number,
 *             tipps:Record<string,KofTipp>,erg:KofErgebnis|null,werTipp:string|null,gefragt:boolean,weg:boolean,gespielt:boolean}} KofKoffer */

let kofData = { vorschriften: KOF_VORSCHRIFTEN.map(v => ({ ...v })), erklaerungen: KOF_ERKLAERUNGEN.slice() };

/** @type {any} */
let kofState = {
  active: false, players: [], arten: [1, 1, 2, 2], laenge: 'normal', mitFinale: true,
  zeiten: { packen: 60, unter: 25, roentgen: 15, wer: 8, debatte: 25, griff: 20 },
  /* film → intro → je Runde: vorschrift → packen → (unterschieben) → koffer (rollt → roentgen → auf → wer → werauf, je Koffer)
     → stand → … → finale (erklaerung → packen → 3x debatte, schredder → griff → griffauf → letzte) → ehrung → schau → done */
  phase: 'intro', schritt: '', start: 0, filmStart: 0, runde: 0, zeitEnde: 0, steht: null, timeUp: false,
  /** @type {KofVorschrift|null} */ vorschrift: null, regeln: [], finRegeln: [], spruchPos: 0, sprueche: [],
  angebote: {}, vorgaben: {}, unter: {}, paare: {},
  /** @type {KofKoffer[]} */ koffer: [], nr: 0, fin: null,
  round: 0, eingaben: {}, hostEin: {}, pause: {}, dabei: [], hinweis: '',
  vorher: {}, archiv: [], highlights: [], hl: 0, hlStart: null, ansage: null, bericht: '', timerInt: null,
};

/* ── Regeln als reine Rechnung (tools/shots/kof.js prueft sie tausendfach) ── */

/** Welche Rundenarten hat der Abend? @param {number} n Spieler @param {string} [laenge] @returns {number[]} */
function kofArten(n, laenge){
  if (laenge === 'kurz') return n <= 5 ? [1, 2, 2] : n <= 7 ? [1, 2] : [2];
  if (laenge === 'lang') return n <= 5 ? [1, 1, 2, 2, 2] : n <= 7 ? [1, 1, 2, 2] : [1, 2, 2];
  return n <= 5 ? [1, 1, 2, 2] : n <= 7 ? [1, 2, 2] : [1, 2];
}
/** Geschaetzte Minuten: volle Zeiten beim Tippen und Packen, dazu Intro und ein Fuenftel Luft fuers Reden.
 *  @param {number} n @param {number[]} arten @param {boolean} mitFinale @param {any} z Zeiten */
function kofMinuten(n, arten, mitFinale, z){
  const T = KOF_TAKT, k = T.rollt + z.roentgen + T.auf;
  let t = 75;
  arten.forEach((a, i) => { t += T.vorschrift + z.packen + (a === 2 ? z.unter : 0) + n * (k + (a === 2 ? z.wer + T.werauf : 0)) + (i + 1 < arten.length || mitFinale ? T.stand : 0); });
  if (mitFinale) t += T.erklaerung + z.packen + 3 * (z.debatte + T.schredder) + z.griff + T.griffauf + T.letzte;
  return Math.round((t + 60) * 1.2 / 60);
}
/** @param {KofVorschrift|null} v @param {string} id */
function kofVerboten(v, id){ const d = kofDinge()[id]; return !!v && !!d && (v.dinge ? v.dinge.includes(id) : d.merkmale.includes(v.id)); }
/** Spielbar ist eine Vorschrift, wenn es genug Verbotenes und genug Harmloses gibt. @param {KofVorschrift} v */
function kofSpielbar(v){ const l = Object.keys(kofDinge()), n = l.filter(id => kofVerboten(v, id)).length; return n >= 3 && l.length - n >= 8; }
/** Fast gleiche Umrisse. @param {string} id @returns {string[]} */
function kofDoppel(id){ const p = (/** @type {any} */ (window).KOFFER_DINGE || {}).paare || []; return p.flatMap((/** @type {string[]} */ x) => x.includes(id) ? x.filter(y => y !== id) : []); }
/** Was ein Handy zur Auswahl bekommt. Verbotenes moeglichst in allen Groessen, dazu dessen Doppelgaenger: nur
 *  wer Football und Schinken haben kann, hat etwas zu verwechseln.
 *  @param {KofVorschrift|null} v @param {number} boese @param {number} brav @param {string[]} [ohne] */
function kofAngebot(v, boese, brav, ohne){
  const alle = shuffled(Object.keys(kofDinge())).filter(id => !(ohne || []).includes(id)), b = alle.filter(id => kofVerboten(v, id)), h = alle.filter(id => !kofVerboten(v, id));
  /** @type {string[]} */ const wahl = [];
  shuffled(['klein', 'mittel', 'gross']).forEach(g => { const x = b.find(id => kofDinge()[id].groesse === g && !wahl.includes(id)); if (x && wahl.length < boese) wahl.push(x); });
  b.forEach(id => { if (wahl.length < boese && !wahl.includes(id)) wahl.push(id); });
  const doppel = shuffled((wahl.length ? wahl : b).flatMap(kofDoppel)).filter((id, i, l) => h.includes(id) && l.indexOf(id) === i).slice(0, Math.ceil(brav / 2));
  return shuffled(wahl.concat(doppel, h.filter(id => !doppel.includes(id)).slice(0, brav - doppel.length)));
}
/** Koffer selbst packen: was da ist, bleibt, der Rest kommt dazu. Ein ganz leerer Koffer schmuggelt in jedem zweiten Fall.
 *  @param {string[]} angebot @param {number} zahl @param {KofLage[]} schon @param {KofVorschrift|null} v null = nichts ist verboten */
function kofAutoPacken(angebot, zahl, schon, v){
  const l = schon.slice(0, zahl), rest = shuffled(angebot.filter(id => !l.some(x => x.id === id))), boese = rest.filter(id => kofVerboten(v, id)), brav = rest.filter(id => !kofVerboten(v, id));
  if (!l.length && boese.length && Math.random() < .5) brav.unshift(boese[0]);
  while (l.length < zahl && brav.length) l.push(kofPlatz(/** @type {string} */ (brav.shift()), l));
  return l;
}
/** Wer legt wem etwas hinein? Ein Ring: jeder genau einem, nie sich selbst. Wiederholungen moeglichst nicht.
 *  @param {string[]} uids @param {Record<string,number>} paare @returns {Record<string,string>} Unterschieber → Besitzer */
function kofRing(uids, paare){
  /** @type {Record<string,string>} */ let best = {};
  for (let v = 0, wert = Infinity; v < 40 && wert > 0; v++){
    const l = shuffled(uids), r = Object.fromEntries(l.map((u, i) => [u, l[(i + 1) % l.length]])), w = l.reduce((n, u) => n + (paare[u + ' ' + r[u]] || 0), 0);
    if (w < wert) { wert = w; best = r; }
  }
  return best;
}
/** Ein Koffer nach dem Roentgen. Wer gar nicht getippt hat, zaehlt nicht mit: sonst verdiente der Besitzer an einem
 *  toten Handy. @param {{wem:string,dinge:KofLage[],unter:string|null,tipps:Record<string,KofTipp>}} k @param {number[]} verboten Stellen in dinge
 *  @returns {KofErgebnis} */
function kofRechne(k, verboten){
  const wert = verboten.length ? Math.max(...verboten.map(i => KOF_WERT[(kofDinge()[k.dinge[i].id] || {}).groesse] || KOF_WERT.mittel)) : KOF_SAUBER;
  /** @type {Record<string,number>} */ const plus = {};
  /** @type {string[]} */ const treffer = [];
  let falsch = 0;
  const alle = Object.keys(k.tipps).filter(u => u !== k.wem), zaehlt = alle.filter(u => u !== k.unter);
  alle.forEach(u => {
    const t = k.tipps[u], durch = 'durch' in t, hit = !durch && verboten.some(i => kofTrifft(k.dinge[i], t.x, t.y));
    plus[u] = durch ? (verboten.length ? 0 : KOF_RECHT) : hit ? KOF_TREFFER : KOF_FEHLALARM;
    if (hit) treffer.push(u);
    if (u !== k.unter && (verboten.length ? !hit : !durch)) falsch++;
  });
  return { verboten, wert, zaehlt, getaeuscht: falsch, lohn: zaehlt.length ? Math.round(wert * falsch / zaehlt.length) : 0, treffer, plus };
}
/** Endgueltige Punkte. Der Unterschieber verdient so viel wie der Besitzer, bis der ihn nennt: dann bekommt der Besitzer
 *  beide Anteile. Seine eigenen Abdruecke zaehlen nie. @param {KofKoffer} k @returns {{uid:string,plus:number}[]} */
function kofPunkte(k){
  const e = k.erg;
  if (!e) return [];
  const l = Object.keys(e.plus).filter(u => u !== k.unter).map(uid => ({ uid, plus: e.plus[uid] })), erwischt = !!k.unter && k.werTipp === k.unter;
  l.push({ uid: k.wem, plus: e.lohn * (erwischt ? 2 : 1) });
  if (k.unter) l.push({ uid: k.unter, plus: erwischt ? 0 : e.lohn });
  return l;
}
/** Finale: was bringt ein Griff? Greifen mehrere denselben Koffer, wird geteilt.
 *  @param {Record<string,number>} griffe @param {number[]} rest Dinge je Koffer @returns {Record<string,number>} */
function kofBeute(griffe, rest){
  /** @type {Record<string,number>} */ const n = {};
  Object.values(griffe).forEach(i => { n[i] = (n[i] || 0) + 1; });
  return Object.fromEntries(Object.entries(griffe).map(([u, i]) => [u, Math.round(KOF_ANKOMMEN * (rest[i] || 0) / n[i])]));
}

/* ── Start und Ende ────────────────────────────────────────────────────── */

const kofUndoStack = makeUndo(() => kofState, ['timerInt'], () => {
  const s = kofState;
  kofTimerWeg(); kofStimmeAus();
  s.active = true; s.ansage = null; s.timeUp = false;
  s.steht = { rest: kofEingabeArt() ? 20 : 4 };       // sonst liefe es sofort wieder weiter
  s.zeitEnde = 0;
  s.start = Math.max(Date.now(), s.start + 1);        // Knoepfe von vorher gelten nicht mehr
  kofSenden(false);
  kofRender(); kofUhrLauf();
});
function kofUndo(){ if (!['ehrung', 'schau', 'done'].includes(kofState.phase) && kofUndoStack.undo()) SFX.tick(); }

/** Einstellungen aus der Einrichtung, geprueft. */
function kofEinstellungen(){
  const zahl = (/** @type {string} */ id, /** @type {number} */ dflt, /** @type {number} */ max) => { const v = parseInt(fieldVal(id), 10); return isFinite(v) ? (v <= 0 ? 0 : Math.max(5, Math.min(max, v))) : dflt; };
  return { laenge: ['kurz', 'lang'].includes(fieldVal('kof-laenge')) ? fieldVal('kof-laenge') : 'normal', mitFinale: fieldVal('kof-finale') !== 'aus',
    zeiten: { packen: zahl('kof-t-packen', 60, 300), unter: zahl('kof-t-unter', 25, 120), roentgen: zahl('kof-t-roentgen', 15, 90), wer: 8, debatte: zahl('kof-t-debatte', 25, 180), griff: zahl('kof-t-griff', 20, 90) } };
}
function startKof(){
  const people = rosterContestants('kof').filter(p => p.key);
  if (people.length < KOF_MIN) { alert('Ab drei Leuten geht es los: einer hat den Koffer, die anderen suchen. Alle brauchen ein Handy und einen Account.'); return; }
  if (people.length > KOF_MAX) { alert('Höchstens zehn. Mehr Koffer passen nicht auf das Band.'); return; }
  if (Object.keys(kofDinge()).length < 12) { alert('Die Dinge für die Koffer fehlen (vendor/koffer/dinge.js). Seite neu laden.'); return; }
  const regeln = kofData.vorschriften.filter(v => v.an && v.text.trim() && kofSpielbar(v));
  if (!regeln.length) { alert('Keine Vorschrift ist eingeschaltet. Im Editor mindestens eine anhaken, zu der drei Dinge gehören.'); return; }
  const e = kofEinstellungen();
  openBoardPopout();
  kofTimerWeg(); kofStopUhr();
  const arten = shuffledIndices(10), gemerkt = storeGetJson('kofKoffer') || {};
  /** @type {number[]} */ const frei = arten.slice();
  const koffer = people.map(p => { const w = gemerkt[p.key], i = frei.indexOf(w); return i >= 0 ? frei.splice(i, 1)[0] : -1; }).map(k => k >= 0 ? k : /** @type {number} */ (frei.shift()));
  kofState = {
    ...kofState, active: true, ...e, arten: kofArten(people.length, e.laenge),
    players: people.map((p, i) => ({ uid: p.key, label: rosterLabelFor(people, i), name: p.name, avatar: p.avatar, color: p.color, key: p.key, koffer: koffer[i], score: 0 })),
    phase: 'intro', schritt: '', start: Date.now(), filmStart: 0, runde: 0, zeitEnde: 0, steht: null, timeUp: false,
    vorschrift: null, regeln: shuffled(regeln).map(v => ({ ...v })), finRegeln: (regeln.length >= 5 ? regeln : kofData.vorschriften.filter(v => v.text.trim() && kofSpielbar(v))).map(v => ({ ...v })), spruchPos: 0, sprueche: shuffled(kofListe(kofData.erklaerungen).concat(kofData.erklaerungen.some(t => t.trim()) ? [] : KOF_ERKLAERUNGEN)),
    angebote: {}, vorgaben: {}, unter: {}, paare: {}, koffer: [], nr: 0, fin: null,
    eingaben: {}, hostEin: {}, pause: {}, dabei: people.map(p => p.key), hinweis: '',
    vorher: {}, archiv: [], highlights: [], hl: 0, hlStart: null, ansage: null, bericht: '', timerInt: null,
  };
  kofUndoStack.reset();
  kofSaveSettings();
  kofIntroThenGame();
}
function kofQuit(){
  kofTimerWeg(); kofStopUhr(); kofStimmeAus();
  kofKanalZu();
  kofState.active = false;
  showScreen('menu-screen');
}

/* ── Nachschlagen ──────────────────────────────────────────────────────── */

/** Fremde Eingabe zu einer Zeile. @param {any} t @param {number} max */
function kofText(t, max){ return typeof t === 'string' ? t.replace(/\s+/g, ' ').trim().slice(0, max).trim() : ''; }
/** @param {any} l @returns {string[]} */
function kofListe(l){ return (Array.isArray(l) ? l : []).map(t => kofText(t, KOF_MAX_ERKL)).filter(Boolean); }
/** @param {string|null} uid @returns {KofSpieler|null} */
function kofByUid(uid){ return kofState.players.find((/** @type {KofSpieler} */ p) => p.uid === uid) || null; }
/** @param {string|null} uid */
function kofName(uid){ const p = kofByUid(uid); return p ? p.label : '?'; }
/** @param {string} id */
function kofDingName(id){ return (kofDinge()[id] || {}).name || id; }
/** @returns {number} Rundenart 1 oder 2 */
function kofArt(){ return kofState.arten[kofState.runde] || 1; }
/** @returns {KofKoffer|null} */
function kofJetzt(){ return kofState.phase === 'koffer' ? kofState.koffer[kofState.nr] || null : null; }
/** Laeuft das Finale gerade in diesem Schritt? @param {...string} l */
function kofFin(...l){ return kofState.phase === 'finale' && l.includes(kofState.schritt); }
/** Was geben die Handys gerade ein? @returns {''|'packen'|'unter'|'roentgen'|'wer'|'debatte'|'griff'} */
function kofEingabeArt(){
  const s = kofState;
  if (s.phase === 'packen' || kofFin('packen')) return 'packen';
  if (s.phase === 'unterschieben') return 'unter';
  if (s.phase === 'koffer' && (s.schritt === 'roentgen' || s.schritt === 'wer')) return s.schritt;
  return kofFin('debatte', 'griff') ? s.schritt : '';
}
/** Wie viele Dinge gehoeren in den Koffer? */
function kofZahl(){ return kofState.phase === 'finale' ? 6 : kofArt() === 2 ? 4 : 5; }
/** @returns {KofSpieler[]} */
function kofDabei(){ return kofState.players.filter((/** @type {KofSpieler} */ p) => kofState.dabei.includes(p.uid)); }
/** Von wem wird gerade etwas erwartet? Wer Pause macht, haelt niemanden auf. @returns {KofSpieler[]} */
function kofMuss(){
  const art = kofEingabeArt(), k = kofJetzt();
  return !art ? [] : kofDabei().filter(p => !kofState.pause[p.uid] && (art === 'roentgen' ? !!k && p.uid !== k.wem : art === 'wer' ? !!k && p.uid === k.wem : true));
}
/** Ein Ding vom Handy, nachgeprueft: die Datenbank ist offen. @param {any} l @param {string[]} erlaubt @param {number} ebene @returns {KofLage|null} */
function kofLageAus(l, erlaubt, ebene){
  if (!l || typeof l !== 'object' || !erlaubt.includes(l.id) || ![l.x, l.y].every(Number.isFinite)) return null;
  return kofKlemme({ id: l.id, x: l.x, y: l.y, dreh: Number.isFinite(l.dreh) ? ((Math.round(l.dreh) % 360) + 360) % 360 : 0, ebene });
}
/** @param {any} l @returns {any[]} Firebase macht aus Listen mit Luecken Objekte */
function kofFeld(l){ return Array.isArray(l) ? l : l && typeof l === 'object' ? Object.values(l) : []; }
/** Die gueltige Eingabe eines Spielers. Der Host kann sie ersetzen (hostEin: { auto:true } laesst den Zufall ran).
 *  @param {KofSpieler} p @returns {{fertig:boolean,dinge:KofLage[],erklaerung:string,ding:KofLage|null,tipp:KofTipp|null,wer:string|null,stimme:string|null,griff:number|null}} */
function kofEingabe(p){
  const s = kofState, h = s.hostEin[p.uid], e = { ...((p.key && s.eingaben[p.key]) || {}), ...(h || {}) }, art = kofEingabeArt();
  /** @type {any} */ const r = { fertig: e.fertig === true || !!h, dinge: [], erklaerung: '', ding: null, tipp: null, wer: null, stimme: null, griff: null };
  if (art === 'packen'){
    let boese = 0;
    kofFeld(e.dinge).slice(0, 12).forEach(x => {
      const l = kofLageAus(x, s.angebote[p.uid] || [], r.dinge.length + 1);
      if (!l || r.dinge.length >= kofZahl() || r.dinge.some((/** @type {KofLage} */ q) => q.id === l.id)) return;
      if (s.phase === 'packen' && kofVerboten(s.vorschrift, l.id) && boese++) return;
      r.dinge.push(l);
    });
    r.erklaerung = kofText(e.erklaerung, KOF_MAX_ERKL);
    r.fertig = !!h || (r.fertig && r.dinge.length === kofZahl());
  }
  if (art === 'unter'){ const u = s.unter[p.uid]; r.ding = u ? kofLageAus(e.ding, u.angebot, 99) : null; r.fertig = !!h || (r.fertig && !!r.ding); }
  if (art === 'roentgen'){
    const t = e.tipp;
    r.tipp = !t || typeof t !== 'object' ? null : t.durch === true ? { durch: true } : [t.x, t.y].every(Number.isFinite) ? { x: Math.max(0, Math.min(KOF_B, t.x)), y: Math.max(0, Math.min(KOF_H, t.y)) } : null;
    if (h && h.auto) r.tipp = { durch: true };
    r.fertig = r.fertig && !!r.tipp;
  }
  if (art === 'wer'){ r.wer = s.dabei.includes(e.wer) && e.wer !== p.uid ? e.wer : null; r.fertig = !!h || (r.fertig && !!r.wer); }
  if (art === 'debatte'){ r.stimme = s.fin.verbote.some((/** @type {any} */ v) => v.id === e.stimme) ? e.stimme : null; r.fertig = !!h || (r.fertig && !!r.stimme); }
  if (art === 'griff'){ r.griff = Number.isInteger(e.griff) && e.griff >= 0 && e.griff < s.fin.reihe.length ? e.griff : null; r.fertig = !!h || (r.fertig && r.griff !== null); }
  return r;
}
function kofFortschritt(){ const l = kofMuss(); return { done: l.filter(p => kofEingabe(p).fertig).length, total: l.length }; }

/* ── Die eine Uhr ──────────────────────────────────────────────────────── */

/** Alles, was innerhalb eines Schritts spaeter kommt: Ton, Handy-Ergebnis. @type {number[]} */
let kofTimer = [];
let kofFertigTimer = 0;
function kofTimerWeg(){ kofTimer.forEach(clearTimeout); kofTimer = []; clearTimeout(kofFertigTimer); kofFertigTimer = 0; }
/** @param {number} sek @param {() => void} tun */
function kofSpaeter(sek, tun){ const s = kofState, start = s.start; kofTimer.push(window.setTimeout(() => { if (kofState === s && s.start === start) tun(); }, Math.max(0, sek) * 1000)); }
/** Sekunden ab jetzt, bis das Handy das Ergebnis dieses Finale-Schritts wissen darf, 0 = gleich. */
function kofFinaleWartet(){
  const s = kofState, a = s.phase === 'finale' ? KOF_FINALE_OFFEN[s.schritt] : 0;
  return a ? Math.max(0, a * kofDauer() - (Date.now() - s.start) / 1000) : 0;
}
/** Sekunden dieses Schritts, 0 = wartet auf den Host. */
function kofDauer(){
  const s = kofState, art = kofEingabeArt(), a = s.ansage ? s.ansage.dauer : 0;
  if (art) return s.zeiten[art] ? s.zeiten[art] + a : 0;
  if (s.phase === 'film') return kofStimmen.film ? kofStimmen.film.duration + 3 : KOF_FILM_DAUER;
  if (s.phase === 'ehrung') return kofEhrungZeiten()[0] + 4.6 + (kofStimmen.hl_start ? kofStimmen.hl_start.duration + .3 : 0);
  const t = /** @type {Record<string,number>} */ (KOF_TAKT)[s.schritt && s.phase !== 'schau' ? s.schritt : s.phase];
  return t ? Math.max(t, a ? a + 1 : 0) : 0;
}
/** @param {string} phase @param {string} [schritt] */
function kofPhase(phase, schritt){
  const s = kofState, bleibt = phase === 'koffer' && (schritt === 'auf' || schritt === 'werauf');   // Handys behalten ihr Bild
  kofTimerWeg(); kofStimmeAus();
  s.phase = phase; s.schritt = schritt || '';
  s.start = Math.max(Date.now(), (s.start || 0) + 1); s.steht = null; s.timeUp = false; s.hinweis = '';
  if (!bleibt) { s.round = nextRoundId(s.round); s.eingaben = {}; s.hostEin = {}; }
  s.ansage = kofAnsageBauen();
  const d = kofDauer();
  s.zeitEnde = d ? s.start + Math.round(d * 1000) : 0;
  kofSenden(!bleibt);
  if (kofFinaleWartet()) kofSpaeter(kofFinaleWartet() + .1, kofAuftragSenden);
  kofRender();
  kofUhrLauf();
  if (s.ansage) kofStimmeAn(s.ansage.key);
}
function kofStopUhr(){ const s = kofState; kofUhrStoss = null; if (s.timerInt) { clearInterval(s.timerInt); s.timerInt = null; } }
/* Liegt der Beamer ganz ueber dem Hauptfenster, gilt es als verdeckt, und Chrome weckt seine Intervalle nach fuenf Minuten
   nur noch einmal je Minute. Dieses Spiel laeuft aber von selbst. Ein Worker wird nicht gedrosselt: er stoesst die Uhr mit an. */
/** @type {(() => void)|null} */ let kofUhrStoss = null;
/** @type {Worker|null} */ let kofWecker = null;
function kofWeckerAn(){
  if (kofWecker) return;
  try {
    kofWecker = new Worker(URL.createObjectURL(new Blob(['setInterval(() => postMessage(0), 250)'], { type: 'text/javascript' })));
    kofWecker.onmessage = () => { if (kofUhrStoss) kofUhrStoss(); };
  } catch { /* ohne Worker bleibt das Intervall */ }
}
/** @param {number} rest Sekunden, -1 = keine Uhr */
function kofUhrZeigen(rest){
  const el = document.getElementById('kof-uhr');
  if (!el) return;
  const t = kofState.steht ? 'Angehalten' : rest < 0 ? '' : Math.floor(rest / 60) + ':' + String(rest % 60).padStart(2, '0');
  if (el.textContent !== t) el.textContent = t;
  el.classList.toggle('knapp', rest >= 0 && rest <= 5);
}
function kofUhrLauf(){
  const s = kofState;
  kofStopUhr();
  if (s.phase === 'done' || !s.active) { kofUhrZeigen(-1); return; }
  let alt = -1;
  const lauf = () => {
    if (kofState !== s || !s.active) { kofStopUhr(); return; }
    if (s.steht || !s.zeitEnde) { kofUhrZeigen(-1); return; }
    const art = kofEingabeArt(), rest = Math.max(0, Math.ceil((s.zeitEnde - Date.now()) / 1000));
    if (rest !== alt){ if (art && rest <= 5 && rest && alt > 0) SFX.tick(); alt = rest; kofUhrZeigen(art ? rest : -1); }
    if (Date.now() < s.zeitEnde || s.timeUp || !screenActive('kof-screen')) return;
    s.timeUp = true;
    const start = s.start;
    // Die Handys schicken bei null ihren letzten Stand: dem noch Zeit lassen.
    if (art) { updateGamemaster(); kofSpaeter(1.6, () => { if (s.timeUp && !s.steht) kofWeiter(start); }); } else kofWeiter(start);
  };
  kofWeckerAn();
  kofUhrStoss = lauf;
  s.timerInt = setInterval(lauf, 150);
  lauf();
}
/** Anhalten und weiterlaufen lassen: Klo, Pizza, Streit. */
function kofAnhalten(){
  const s = kofState;
  if (!s.active || ['intro', 'done'].includes(s.phase)) return;
  if (s.steht){
    const r = Math.max(3, s.steht.rest); s.steht = null; s.timeUp = false; s.hinweis = '';
    s.zeitEnde = kofDauer() ? Date.now() + r * 1000 : 0;
  } else {
    s.steht = { rest: s.zeitEnde ? Math.max(1, Math.ceil((s.zeitEnde - Date.now()) / 1000)) : 0 };
    s.zeitEnde = 0; clearTimeout(kofFertigTimer); kofFertigTimer = 0; kofStimmeAus();
  }
  kofKopfSenden();
  kofRender(); kofUhrLauf(); kofAlleFertig();
}
/** Zwanzig Sekunden mehr fuer die laufende Eingabe. */
function kofMehrZeit(){
  const s = kofState;
  if (!kofEingabeArt() || !s.zeiten[/** @type {string} */ (kofEingabeArt())]) return;
  if (s.steht) s.steht.rest += 20; else { s.zeitEnde = Math.max(Date.now(), s.zeitEnde) + 20000; s.timeUp = false; }
  kofKopfSenden(); kofRender(); kofUhrLauf();
}

/* ── Spielablauf ───────────────────────────────────────────────────────── */

/** Der naechste Schritt, vom Goldknopf oder von der Uhr. @param {number} start der Schritt, den der Druck meint */
function kofWeiter(start){
  const s = kofState;
  if (!s.active || start !== s.start) return;
  const p = s.phase, t = s.schritt;
  if (p === 'film') { kofPhase('intro'); return; }
  if (p === 'ehrung') { kofSchau(0); return; }
  if (p === 'schau') { kofSchau(s.hl + 1); return; }
  kofUndoStack.save();
  if (p === 'intro') kofVorschriftAuf(0);
  else if (p === 'vorschrift') kofPackenAuf();
  else if (p === 'packen') kofPackenZu();
  else if (p === 'unterschieben') kofUnterZu();
  else if (p === 'koffer'){
    if (t === 'rollt') kofPhase('koffer', 'roentgen');
    else if (t === 'roentgen') kofRoentgenZu();
    else if (t === 'auf') { const k = kofJetzt(); if (k && k.gefragt) kofPhase('koffer', 'wer'); else kofNaechster(); }
    else if (t === 'wer') kofWerZu();
    else kofNaechster();
  }
  else if (p === 'stand') { if (s.runde + 1 < s.arten.length) kofVorschriftAuf(s.runde + 1); else kofPhase('finale', 'erklaerung'); }
  else if (p === 'finale') kofFinaleWeiter();
}
/** @param {number} runde */
function kofVorschriftAuf(runde){
  const s = kofState;
  s.runde = runde;
  s.vorher = Object.fromEntries(s.players.map((/** @type {KofSpieler} */ p) => [p.uid, p.score]));
  s.vorschrift = s.regeln[0]; s.regeln = s.regeln.slice(1).concat(s.regeln[0]);
  s.koffer = []; s.nr = 0;
  kofPhase('vorschrift');
}
/** Vorschrift passt nicht? Naechste. */
function kofAndereVorschrift(){
  const s = kofState;
  if (s.phase !== 'vorschrift' || s.regeln.length < 2) return;
  s.vorschrift = s.regeln[0]; s.regeln = s.regeln.slice(1).concat(s.regeln[0]);
  kofPhase('vorschrift');
}
/** Wer spielt ab jetzt mit? Falsch, wenn zu viele Pause machen: dann steht die Uhr, bis der Host jemanden zurueckholt. */
function kofAntreten(){
  const s = kofState, da = s.players.filter((/** @type {KofSpieler} */ p) => !s.pause[p.uid]).map((/** @type {KofSpieler} */ p) => p.uid);
  if (da.length >= KOF_MIN) { s.dabei = da; return true; }
  s.steht = { rest: 3 }; s.zeitEnde = 0; s.hinweis = 'Es machen zu viele Pause: mindestens drei müssen mitspielen.';
  kofRender(); kofUhrLauf();
  return false;
}
function kofPackenAuf(){
  const s = kofState;
  if (!kofAntreten()) return;
  s.angebote = Object.fromEntries(s.dabei.map((/** @type {string} */ u) => [u, kofArt() === 2 ? kofAngebot(s.vorschrift, 0, 8) : kofAngebot(s.vorschrift, 3, 6)]));
  s.vorgaben = Object.fromEntries(s.dabei.map((/** @type {string} */ u) => [u, s.sprueche[s.spruchPos++ % s.sprueche.length]]));
  kofPhase('packen');
}
function kofPackenZu(){
  const s = kofState;
  s.koffer = shuffled(kofDabei()).map(p => {
    const e = kofEingabe(p);
    return { wem: p.uid, dinge: kofAutoPacken(s.angebote[p.uid], kofZahl(), e.dinge, s.vorschrift).map((l, i) => ({ ...l, ebene: i + 1 })), erklaerung: e.erklaerung || s.vorgaben[p.uid], eigen: !!e.erklaerung,
      zensiert: false, unter: null, fremd: -1, tipps: {}, erg: null, werTipp: null, gefragt: false, weg: false, gespielt: false };
  });
  s.nr = 0;
  if (kofArt() !== 2) { kofPhase('koffer', 'rollt'); return; }
  const ring = kofRing(s.dabei, s.paare);
  s.unter = Object.fromEntries(Object.keys(ring).map(u => {
    s.paare[u + ' ' + ring[u]] = (s.paare[u + ' ' + ring[u]] || 0) + 1;
    const i = s.koffer.findIndex((/** @type {KofKoffer} */ k) => k.wem === ring[u]);
    return [u, { koffer: i, angebot: kofAngebot(s.vorschrift, 3, 2, s.koffer[i].dinge.map((/** @type {KofLage} */ l) => l.id)) }];
  }));
  kofPhase('unterschieben');
}
function kofUnterZu(){
  const s = kofState;
  Object.keys(s.unter).forEach(u => {
    const w = s.unter[u], k = s.koffer[w.koffer], p = kofByUid(u), ding = (p && kofEingabe(p).ding) || kofPlatz(w.angebot[Math.floor(Math.random() * w.angebot.length)], k.dinge);
    k.unter = u; k.fremd = k.dinge.length;
    k.dinge = k.dinge.concat({ ...ding, ebene: k.dinge.length + 1 });
  });
  kofPhase('koffer', 'rollt');
}
function kofRoentgenZu(){
  const s = kofState, k = kofJetzt();
  if (!k) return;
  k.tipps = {};
  kofDabei().forEach(p => { if (p.uid === k.wem) return; const t = kofEingabe(p).tipp; if (t) k.tipps[p.uid] = t; });
  k.erg = kofRechne(k, k.dinge.map((l, i) => kofVerboten(s.vorschrift, l.id) ? i : -1).filter(i => i >= 0));
  // Gefragt wird nur, wenn es etwas zu holen gibt und der Besitzer da ist. Verraten kann das nichts mehr: der Koffer ist offen.
  k.gefragt = !!k.unter && k.erg.lohn > 0 && !s.pause[k.wem];
  if (!k.gefragt) kofAbrechnen(k);
  kofPhase('koffer', 'auf');
  kofAufTakt(k);
}
/** Punkte gutschreiben und den Koffer ins Archiv legen. @param {KofKoffer} k */
function kofAbrechnen(k){
  const s = kofState;
  kofPunkte(k).forEach(x => { const p = kofByUid(x.uid); if (p) p.score += x.plus; });
  k.gespielt = true;
  s.archiv.push({ runde: s.runde, art: kofArt(), vorschrift: s.vorschrift.text, wem: k.wem, dinge: k.dinge, erklaerung: k.erklaerung, eigen: k.eigen && !k.zensiert, unter: k.unter, fremd: k.fremd, tipps: k.tipps, erg: k.erg, werTipp: k.werTipp });
}
/** Ton und Handy-Ergebnis im Takt der Zeittafel. @param {KofKoffer} k */
function kofAufTakt(k){
  kofSpaeter(KOF_AUF.punkte + .3, () => kofAuftragSenden());   // erst, wenn es die Leinwand gezeigt hat
  if (kofBuehneLaeuft()) return;
  kofSpaeter(KOF_AUF.tipps, () => SFX.tick());
  kofSpaeter(KOF_AUF.kante, () => SFX.point());
  kofSpaeter(KOF_AUF.stempel, () => { if (k.erg && k.erg.treffer.length) SFX.correct(); else SFX.wrong(); });
}
function kofWerZu(){
  const k = kofJetzt();
  if (!k) return;
  const p = kofByUid(k.wem);
  k.werTipp = p ? kofEingabe(p).wer : null;
  kofAbrechnen(k);
  kofPhase('koffer', 'werauf');
  if (!kofBuehneLaeuft()) { if (k.werTipp === k.unter) SFX.correct(); else SFX.wrong(); }
}
function kofNaechster(){
  const s = kofState, i = s.koffer.findIndex((/** @type {KofKoffer} */ k, /** @type {number} */ j) => j > s.nr && !k.weg);
  if (i >= 0) { s.nr = i; kofPhase('koffer', 'rollt'); return; }
  if (s.runde + 1 >= s.arten.length && !s.mitFinale) { kofEhrungAuf(); return; }   // sonst waere die Ehrung keine Ueberraschung mehr
  kofPhase('stand');
  if (!s.ansage && !kofBuehneLaeuft()) SFX.correct();
}

/* ── Finale „Neue Vorschrift!" ─────────────────────────────────────────── */

function kofFinaleWeiter(){
  const s = kofState, t = s.schritt, f = s.fin;
  if (t === 'erklaerung'){
    if (!kofAntreten()) return;
    s.vorschrift = null;
    s.vorher = Object.fromEntries(s.players.map((/** @type {KofSpieler} */ p) => [p.uid, p.score]));
    s.angebote = Object.fromEntries(s.dabei.map((/** @type {string} */ u) => [u, kofAngebot(null, 0, 12)]));
    s.fin = { koffer: [], runde: 0, genutzt: [], verbote: [], gewaehlt: null, reihe: [], griffe: {}, beute: {} };
    kofPhase('finale', 'packen');
  } else if (t === 'packen'){
    f.koffer = kofDabei().map(p => ({ wem: p.uid, dinge: kofAutoPacken(s.angebote[p.uid], 6, kofEingabe(p).dinge, null).map((l, i) => ({ ...l, ebene: i + 1 })), raus: [] }));
    kofDebatteAuf();
  } else if (t === 'debatte'){
    kofDabei().forEach(p => { const w = kofEingabe(p).stimme, v = f.verbote.find((/** @type {any} */ x) => x.id === w); if (v) v.stimmen++; });
    const meist = Math.max(...f.verbote.map((/** @type {any} */ v) => v.stimmen)), vorn = f.verbote.filter((/** @type {any} */ v) => v.stimmen === meist);
    f.gewaehlt = vorn[Math.floor(Math.random() * vorn.length)].id;
    f.genutzt.push(f.gewaehlt);
    kofAussortieren(f.gewaehlt);
    kofPhase('finale', 'schredder');
    if (!kofBuehneLaeuft()) kofSpaeter(1.6, () => SFX.wrong());
  } else if (t === 'schredder'){
    kofWegwerfen();
    if (++f.runde < 3) { kofDebatteAuf(); return; }
    f.reihe = shuffledIndices(f.koffer.length); f.verbote = []; f.gewaehlt = null;
    kofPhase('finale', 'griff');
  } else if (t === 'griff'){
    // Wer nicht greift, nimmt seinen eigenen: das tut auch ein totes Handy.
    f.griffe = Object.fromEntries(kofDabei().map(p => { const g = kofEingabe(p).griff; return [p.uid, g !== null ? f.reihe[g] : f.koffer.findIndex((/** @type {any} */ k) => k.wem === p.uid)]; }));
    kofPhase('finale', 'griffauf');
    if (!kofBuehneLaeuft()) SFX.point();
  } else if (t === 'griffauf'){
    f.gewaehlt = kofLetzteVorschrift();
    f.verbote = [{ id: f.gewaehlt, text: kofRegelText(f.gewaehlt), stimmen: 0 }];
    kofAussortieren(f.gewaehlt);
    f.beute = kofBeute(f.griffe, f.koffer.map((/** @type {any} */ k) => k.dinge.length - k.raus.length));
    Object.keys(f.beute).forEach(u => { const p = kofByUid(u); if (p) p.score += f.beute[u]; });
    kofPhase('finale', 'letzte');
    if (!kofBuehneLaeuft()) kofSpaeter(3, () => SFX.wrong());
  } else if (t === 'letzte') kofEhrungAuf();
}
/** @param {string} id @returns {KofVorschrift|null} */
function kofRegel(id){ return kofState.finRegeln.find((/** @type {KofVorschrift} */ v) => v.id === id) || null; }
/** @param {string} id */
function kofRegelText(id){ const v = kofRegel(id); return v ? v.text : ''; }
/** Wie viele Dinge traefe eine Vorschrift jetzt, ueber alle Koffer? @param {string} id */
function kofTrefferzahl(id){ const v = kofRegel(id); return kofState.fin.koffer.reduce((/** @type {number} */ n, /** @type {any} */ k) => n + k.dinge.filter((/** @type {KofLage} */ l) => kofVerboten(v, l.id)).length, 0); }
/** Drei Verbote zur Wahl. Eines, das niemandem wehtut, waere eine geschenkte Runde: nur wenn es nicht anders geht. */
function kofDebatteAuf(){
  const s = kofState, f = s.fin, frei = shuffled(s.finRegeln.map((/** @type {KofVorschrift} */ v) => v.id)).filter(id => !f.genutzt.includes(id));
  const scharf = frei.filter(id => kofTrefferzahl(id) > 0), l = scharf.concat(frei.filter(id => !scharf.includes(id)), f.genutzt).slice(0, 3);
  f.verbote = l.map(id => ({ id, text: kofRegelText(id), stimmen: 0 }));
  f.gewaehlt = null;
  kofPhase('finale', 'debatte');
}
/** Die letzte Vorschrift soll wehtun, aber niemanden leerraeumen: am liebsten trifft sie rund ein Viertel. */
function kofLetzteVorschrift(){
  const s = kofState, f = s.fin, alle = f.koffer.reduce((/** @type {number} */ n, /** @type {any} */ k) => n + k.dinge.length, 0) || 1;
  const l = shuffled(s.finRegeln.map((/** @type {KofVorschrift} */ v) => v.id)).filter(id => !f.genutzt.includes(id)).map(id => ({ id, a: kofTrefferzahl(id) / alle }));
  const gut = l.filter(x => x.a >= .12 && x.a <= .45);
  if (gut.length) return gut[0].id;
  return (l.sort((x, y) => Math.abs(x.a - .27) - Math.abs(y.a - .27))[0] || { id: f.genutzt[0] }).id;
}
/** @param {string} id */
function kofAussortieren(id){ const v = kofRegel(id); kofState.fin.koffer.forEach((/** @type {any} */ k) => { k.raus = k.dinge.map((/** @type {KofLage} */ l, /** @type {number} */ i) => kofVerboten(v, l.id) ? i : -1).filter((/** @type {number} */ i) => i >= 0); }); }
function kofWegwerfen(){ kofState.fin.koffer.forEach((/** @type {any} */ k) => { k.dinge = k.dinge.filter((/** @type {KofLage} */ _, /** @type {number} */ i) => !k.raus.includes(i)); k.raus = []; }); }

/* ── Eingriffe des Hosts ───────────────────────────────────────────────── */

/** Einen Koffer ueberspringen: niemand bekommt Punkte. @param {number} i */
function kofKofferWeg(i){
  const s = kofState, k = s.koffer[i];
  if (s.phase !== 'koffer' || !k || k.weg || k.gespielt || i < s.nr) return;
  kofUndoStack.save();
  k.weg = true;
  if (i === s.nr) kofNaechster(); else kofRender();
}
/** Zollerklaerung schwaerzen oder wieder zeigen. @param {number} i */
function kofZensieren(i){
  const s = kofState, k = s.koffer[i];
  if (!k || !['unterschieben', 'koffer'].includes(s.phase) || k.gespielt) return;
  k.zensiert = !k.zensiert;
  if (i === s.nr && s.phase === 'koffer') kofAuftragSenden();
  kofRender();
}
/** Fuer ein Handy, das nicht will: Koffer packt sich selbst, im Roentgen wird durchgewunken. @param {string} uid */
function kofFuerIhn(uid){
  const p = kofByUid(uid);
  if (!p || !kofMuss().includes(p)) return;
  kofState.hostEin[uid] = { auto: true };
  kofEingabeGeaendert();
}
/** Der Besitzer sagt es laut, der Host drueckt. @param {string} uid */
function kofHostWer(uid){
  const k = kofJetzt();
  if (!k || kofEingabeArt() !== 'wer' || !kofState.dabei.includes(uid) || uid === k.wem) return;
  kofState.hostEin[k.wem] = { wer: uid };
  kofEingabeGeaendert();
}
/** Jemand muss kurz weg: haelt ab sofort niemanden auf und fehlt ab dem naechsten Packen. @param {string} uid */
function kofPause(uid){
  const s = kofState;
  if (!kofByUid(uid) || ['ehrung', 'schau', 'done'].includes(s.phase)) return;
  if (s.pause[uid]) delete s.pause[uid]; else s.pause[uid] = true;
  kofEingabeGeaendert();
  kofRender();
}

/* ── Einsammeln ────────────────────────────────────────────────────────── */

function kofEingabeGeaendert(){
  if (kofEingabeArt()) { kofFortschrittZeigen(); kofAlleFertig(); }
  updateGamemaster();
}
/** Sind alle fertig, geht es einen Atemzug spaeter weiter: vielleicht hat sich jemand vertippt. */
function kofAlleFertig(){
  const s = kofState, da = () => { const f = kofFortschritt(); return !!kofEingabeArt() && !s.steht && f.total > 0 && f.done >= f.total; };
  if (!da()) { clearTimeout(kofFertigTimer); kofFertigTimer = 0; return; }
  if (kofFertigTimer) return;
  // Beim Verhandeln ist das Reden der Spass: auch wenn alle gleich getippt haben, bleiben mindestens zehn Sekunden.
  const start = s.start, nach = Math.max(1400, kofEingabeArt() === 'debatte' ? s.start + 10000 - Date.now() : 0);
  kofFertigTimer = window.setTimeout(() => { kofFertigTimer = 0; if (kofState === s && s.start === start && da()) kofWeiter(start); }, nach);
}

/* ── Siegerehrung und Schau ────────────────────────────────────────────────
   Ab hier gibt es kein Undo mehr: das Ergebnis ist beim Turnier gemeldet. */
/** Die drei besten Stufen, bei Gleichstand mehrere Leute auf einer. @returns {{platz:number,punkte:number,uids:string[]}[]} */
function kofPodium(){
  /** @type {{platz:number,punkte:number,uids:string[]}[]} */ const stufen = [];
  kofStand().forEach((p, i) => {
    const st = stufen[stufen.length - 1];
    if (st && st.punkte === p.punkte) st.uids.push(p.uid); else if (i < 3) stufen.push({ platz: i + 1, punkte: p.punkte, uids: [p.uid] });
  });
  return stufen;
}
/** Redet David, fangen die Plaetze nach ihm an. */
function kofEhrungZeiten(){ const a = kofState.ansage, vor = a && kofState.phase === 'ehrung' ? Math.max(0, a.dauer - 1) : 0; return KOF_EHRUNG[Math.max(0, kofPodium().length - 1)].map(t => t + vor); }
function kofEhrungAuf(){
  const s = kofState;
  s.highlights = kofHighlightsSuchen(); s.hl = 0;
  s.bericht = tournamentReportTeamless('Nicht mein Koffer!', s.players, (/** @type {any} */ p) => p.score, fieldVal('kof-tour-mode'));
  kofUndoStack.reset();
  kofPhase('ehrung');
  kofEhrungTon();
}
function kofEhrungTon(){
  const s = kofState, z = kofEhrungZeiten(), da = kofStimmen.hl_start;
  s.hlStart = da ? { ab: z[0] + 4.6, dauer: da.duration + .3 } : null;
  if (da) kofSpaeter(z[0] + 4.6, () => kofStimmeAn('hl_start'));
  kofRender();
  if (!kofBuehneLaeuft()) z.forEach((t, i) => kofSpaeter(t + .3, () => { if (i) SFX.correct(); else SFX.fanfare(!da); }));
}
/** @param {number} i */
function kofSchau(i){
  const s = kofState;
  if (i >= s.highlights.length) { kofFinish(); return; }
  s.hl = i;
  kofPhase('schau');
  if (!kofBuehneLaeuft()) { if (s.ansage) SFX.tick(); else SFX.point(); }
}
function kofFinish(){
  const s = kofState;
  kofPhase('done');
  s.active = false;
  kofStopUhr();
  kofKanalZu();
  kofRender();
  const los = () => { if (screenActive('kof-screen')) SFX.fanfare(false); };
  if (s.ansage) kofSpaeter(s.ansage.dauer, los); else los();
}
/** Was vom Abend bleibt, das Schoenste zum Schluss. Kein Koffer kommt zweimal. */
function kofHighlightsSuchen(){
  const s = kofState, da = new Set();
  /** @param {any[]} l @param {(k:any) => number} wert */
  const top = (l, wert) => { const k = [...l].filter(x => !da.has(x)).sort((a, b) => wert(b) - wert(a))[0]; if (k) da.add(k); return k; };
  /** @param {any} k */ const boese = k => k.erg.verboten.length ? k.dinge[k.erg.verboten[0]].id : '';
  /** @param {any} k */ const anteil = k => k.erg.zaehlt.length ? k.erg.getaeuscht / k.erg.zaehlt.length : 0;
  /** @param {any} k */ const von = k => `${k.erg.getaeuscht} von ${k.erg.zaehlt.length}`;
  /** @param {any} k */ const bild = k => ({ dinge: k.dinge, tipps: Object.entries(k.tipps).map(([uid, t]) => ({ uid, ...t })), verboten: k.erg.verboten, erklaerung: k.erklaerung, wem: k.wem });
  const l = s.archiv.filter((/** @type {any} */ k) => k.erg.zaehlt.length > 1);
  // Das meistverhaftete harmlose Ding.
  /** @type {any} */ let alarm = null;
  l.forEach((/** @type {any} */ k) => {
    /** @type {Record<number,number>} */ const n = {};
    k.erg.zaehlt.forEach((/** @type {string} */ u) => { const t = k.tipps[u]; if (!t || 'durch' in t) return; const i = kofWelches(k.dinge, t.x, t.y, 6); if (i >= 0 && !k.erg.verboten.includes(i)) n[i] = (n[i] || 0) + 1; });
    Object.entries(n).forEach(([i, z]) => { if (z > 1 && (!alarm || z / k.erg.zaehlt.length > alarm.wert)) alarm = { k, i: Number(i), z, wert: z / k.erg.zaehlt.length }; });
  });
  const unter = top(l.filter((/** @type {any} */ k) => k.unter && boese(k) && k.werTipp !== k.unter && k.erg.lohn > 0), k => k.erg.lohn);
  const blind = top(l.filter((/** @type {any} */ k) => boese(k) && !k.erg.treffer.filter((/** @type {string} */ u) => u !== k.unter).length), k => (KOF_BEINE.includes(boese(k)) ? 10 : 0) + k.erg.wert / 100);
  const schmuggel = top(l.filter((/** @type {any} */ k) => !k.unter && boese(k) && anteil(k) >= .5), k => k.erg.lohn);
  if (alarm && da.has(alarm.k)) alarm = null;
  if (alarm) da.add(alarm.k);
  const erkl = top(s.archiv.filter((/** @type {any} */ k) => k.eigen), k => 1 - anteil(k) + k.erklaerung.length / 400);
  const nase = s.players.map((/** @type {KofSpieler} */ p) => ({ uid: p.uid, n: l.filter((/** @type {any} */ k) => k.unter !== p.uid && k.erg.treffer.includes(p.uid)).length, von: l.filter((/** @type {any} */ k) => k.erg.verboten.length && k.erg.zaehlt.includes(p.uid)).length })).sort((/** @type {any} */ a, /** @type {any} */ b) => b.n - a.n || a.von - b.von)[0];
  return [
    nase && nase.n > 1 && { art: 'nase', stimme: 'hl_nase', titel: 'Die beste Spürnase', text: `${kofName(nase.uid)} hat ${nase.n}-mal richtig getippt.`, zusatz: `Bei ${nase.von} Koffern, in denen etwas zu finden war`, uid: nase.uid, koffer: null, marke: -1 },
    alarm && { art: 'alarm', stimme: alarm.k.dinge[alarm.i].id === 'foehn' ? 'hl_alarm' : 'hl_alarm2', titel: 'Der peinlichste Fehlalarm', text: `${alarm.z} Leute verhaften: ${kofDingName(alarm.k.dinge[alarm.i].id)}`, zusatz: `Im Koffer von ${kofName(alarm.k.wem)}. Verboten war: ${alarm.k.vorschrift}.`, uid: alarm.k.wem, koffer: bild(alarm.k), marke: alarm.i },
    erkl && { art: 'erklaerung', stimme: anteil(erkl) < .5 ? 'hl_erklaerung' : '', titel: 'Die schönste Zollerklärung', text: `„${erkl.erklaerung}“`, zusatz: `${kofName(erkl.wem)}, ohne rot zu werden`, uid: erkl.wem, koffer: bild(erkl), marke: -1 },
    blind && { art: 'blind', stimme: KOF_BEINE.includes(boese(blind)) ? 'hl_blind' : '', titel: 'Das hat niemand gesehen', text: `${kofDingName(boese(blind))}. Mitten im Bild.`, zusatz: `Im Koffer von ${kofName(blind.wem)}${blind.unter ? `, hineingelegt von ${kofName(blind.unter)}` : ''}`, uid: blind.wem, koffer: bild(blind), marke: blind.erg.verboten[0] },
    unter && { art: 'unter', stimme: 'hl_unter', titel: 'Der größte Verrat', text: `${kofName(unter.unter)} legt ${kofName(unter.wem)} etwas in den Koffer: ${kofDingName(unter.dinge[unter.fremd].id)}`, zusatz: `${von(unter)} getäuscht, und niemand hat ${kofName(unter.unter)} erwischt`, uid: unter.unter, koffer: bild(unter), marke: unter.fremd },
    schmuggel && { art: 'schmuggel', stimme: 'hl_schmuggel', titel: 'Der beste Schmuggel', text: `${kofName(schmuggel.wem)} schmuggelt: ${kofDingName(boese(schmuggel))}`, zusatz: `${von(schmuggel)} getäuscht. „${schmuggel.erklaerung}“`, uid: schmuggel.wem, koffer: bild(schmuggel), marke: schmuggel.erg.verboten[0] },
  ].filter(Boolean);
}

/* ── Handy-Kanal ───────────────────────────────────────────────────────────
   buzzer/kof/kopf            fuer alle, ohne jedes Geheimnis
   buzzer/kof/auftrag/<key>   nur dieses Handy hoert darauf
   buzzer/kof/answers/<key>   schreibt das Handy
   Der Kanal bleibt vom ersten bis zum letzten Bild offen: auch wer nur zuschaut, haelt ein Stueck
   Flughafen in der Hand und keinen fremden Wartebildschirm. */
const kofKanal = makeRoundChannel('buzzer/kof', 'answers', roh => {
  const s = kofState;
  if (s.phase === 'intro') { kofKofferWunsch(roh); return; }
  if (!kofEingabeArt()) return;
  const vorher = kofFortschritt().done;
  s.eingaben = kofEingabenAus(roh);
  if (kofFortschritt().done === vorher) { kofFortschrittZeigen(); kofAlleFertig(); return; }   // Entwuerfe kommen im Sekundentakt
  kofEingabeGeaendert();
});
/** Nur Eingaben von Mitspielern zur laufenden Runde. @param {any} roh */
function kofEingabenAus(roh){
  /** @type {Record<string,any>} */ const ein = {};
  kofDabei().forEach(p => { const e = roh && roh[p.key]; if (e && typeof e === 'object' && e.runde === kofState.round) ein[p.key] = e; });
  return ein;
}
/** Vor dem Start sucht sich jeder am Handy seinen Koffer aus. Wer zuerst kommt, hat ihn. @param {any} roh */
function kofKofferWunsch(roh){
  const s = kofState, ein = kofEingabenAus(roh);
  let neu = false;
  s.players.forEach((/** @type {KofSpieler} */ p) => {
    const w = (ein[p.key] || {}).koffer;
    if (!Number.isInteger(w) || w < 0 || w > 9 || w === p.koffer || s.players.some((/** @type {KofSpieler} */ q) => q.koffer === w)) return;
    p.koffer = w; neu = true;
  });
  if (!neu) return;
  storeSetJson('kofKoffer', { ...(storeGetJson('kofKoffer') || {}), ...Object.fromEntries(s.players.map((/** @type {KofSpieler} */ p) => [p.key, p.koffer])) });
  kofAuftragSenden();
  kofRender();
}
function kofZeitFuersHandy(){
  const rest = Math.ceil((kofState.zeitEnde - Date.now()) / 1000);
  return kofEingabeArt() && kofState.zeitEnde && rest > 0 ? { start: firebase.database.ServerValue.TIMESTAMP, dauer: rest } : null;
}
function kofKopf(){
  const s = kofState, v = s.phase === 'finale' ? null : s.vorschrift;
  return { active: true, round: s.round, phase: kofEingabeArt() || 'schau', zeit: kofZeitFuersHandy(), steht: !!s.steht, runde: s.runde + 1, runden: s.arten.length,
    art: s.phase === 'finale' ? 'finale' : kofArt(), wer: kofDabei().map(p => p.key), vorschrift: v && !['intro', 'film', 'stand'].includes(s.phase) ? { id: v.id, text: v.text } : null,
    zu: s.phase === 'koffer' && (s.schritt === 'auf' || s.schritt === 'werauf') };   // zu: der Koffer ist offen, das Handy nimmt keinen Tipp mehr an
}
/** @param {string|null} uid */
function kofPerson(uid){ const p = kofByUid(uid); return { uid: uid || '', name: p ? p.label : '?', koffer: p ? p.koffer : 10, avatar: (p && p.avatar) || '', color: (p && p.color) || '' }; }
/** Was jedes Handy wissen darf. @returns {Record<string,any>} */
function kofAuftraege(){
  const s = kofState, k = kofJetzt(), stand = kofStand(), f = s.fin, zu = kofFinaleWartet() > 0;
  const offen = s.phase === 'koffer' && (s.schritt === 'werauf' || (s.schritt === 'auf' && Date.now() >= s.start + KOF_AUF.punkte * 1000));   // erst, wenn die Leinwand alles gezeigt hat
  /** @type {Record<string,any>} */ const l = {};
  kofDabei().forEach(p => {
    const u = p.uid, platz = stand.findIndex(x => x.punkte === p.score) + 1, mein = f ? f.koffer.findIndex((/** @type {any} */ x) => x.wem === u) : -1;
    /** @type {any} */ let a = { art: 'schau', was: s.phase === 'finale' ? s.schritt : s.phase };
    if (s.phase === 'intro' || s.phase === 'film') a = { art: 'schau', was: 'anhaenger', frei: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(i => !s.players.some((/** @type {KofSpieler} */ q) => q.koffer === i)) };
    if (kofEingabeArt() === 'packen') a = { art: 'packen', zahl: kofZahl(), erklaeren: s.phase === 'packen', vorgabe: (s.vorgaben || {})[u] || '', max: KOF_MAX_ERKL,
      angebot: (s.angebote[u] || []).map((/** @type {string} */ id) => ({ id, wert: s.phase === 'packen' && kofVerboten(s.vorschrift, id) ? KOF_WERT[kofDinge()[id].groesse] : 0 })) };
    if (s.phase === 'unterschieben' && s.unter[u]) { const w = s.unter[u], o = s.koffer[w.koffer]; a = { art: 'unter', wem: kofPerson(o.wem), dinge: o.dinge, angebot: w.angebot.map((/** @type {string} */ id) => ({ id, wert: kofVerboten(s.vorschrift, id) ? KOF_WERT[kofDinge()[id].groesse] : 0 })) }; }
    if (k){
      const kopf = { wem: kofPerson(k.wem), nr: s.nr + 1, von: s.koffer.length, erklaerung: k.zensiert ? KOF_ZENSIERT : k.erklaerung, rolle: u === k.wem ? 'besitzer' : u === k.unter ? 'unter' : 'tippen' };
      if (s.schritt === 'rollt') a = { art: 'schau', was: 'rollt', ...kopf };
      else if (s.schritt === 'roentgen' || s.schritt === 'auf') { a = { art: 'roentgen', ...kopf, dinge: k.dinge }; if (offen) a.ergebnis = kofErgebnisFuer(k, u); }
      else a = { art: 'wer', ...kopf, dinge: k.dinge, fremd: k.fremd, leute: u === k.wem ? kofDabei().filter(q => q.uid !== u).map(q => kofPerson(q.uid)) : null, ergebnis: offen ? kofWerErgebnis(k, u) : null };
    }
    if (s.phase === 'stand') a = { art: 'schau', was: 'stand', plus: p.score - (s.vorher[u] || 0) };
    if (kofFin('debatte') && mein >= 0) a = { art: 'debatte', runde: f.runde + 1, dinge: f.koffer[mein].dinge, verbote: f.verbote.map((/** @type {any} */ v) => ({ id: v.id, text: v.text, trifft: f.koffer[mein].dinge.map((/** @type {KofLage} */ d, /** @type {number} */ i) => kofVerboten(kofRegel(v.id), d.id) ? i : -1).filter((/** @type {number} */ i) => i >= 0) })) };
    if (kofFin('schredder') && mein >= 0) a = { art: 'schau', was: 'schredder', verbot: kofRegelText(f.gewaehlt), dinge: f.koffer[mein].dinge, raus: f.koffer[mein].raus };
    if (kofFin('griff')) a = { art: 'griff', koffer: f.reihe.map((/** @type {number} */ i) => ({ dinge: f.koffer[i].dinge })) };
    if (kofFin('griffauf', 'letzte')){
      const g = f.griffe[u], x = f.koffer[g], mit = Object.keys(f.griffe).filter(q => q !== u && f.griffe[q] === g).map(kofName);
      a = { art: 'schau', was: s.schritt, wem: kofPerson(x.wem), eigen: x.wem === u, dinge: x.dinge, mit, raus: s.schritt === 'letzte' ? x.raus : [], verbot: s.schritt === 'letzte' ? kofRegelText(f.gewaehlt) : '', plus: s.schritt === 'letzte' ? f.beute[u] : 0 };
    }
    if (s.phase === 'ehrung' || s.phase === 'schau') a = { art: 'schau', was: 'ende' };
    if (zu) a = { art: 'schau', was: 'leinwand' };   // „Schau nach vorn“, ohne Ergebnis, neue Punkte und Platz
    l[p.key] = { ...a, round: s.round, ich: { koffer: p.koffer, punkte: p.score - (zu && s.schritt === 'letzte' ? f.beute[u] || 0 : 0), platz: zu ? 0 : platz, leute: s.players.length } };
  });
  return l;
}
/** @param {KofKoffer} k @param {string} uid */
function kofErgebnisFuer(k, uid){
  const e = /** @type {KofErgebnis} */ (k.erg), boese = e.verboten.length ? kofDingName(k.dinge[e.verboten[0]].id) : '', t = k.tipps[uid];
  const wahr = boese ? `Verboten war: ${boese}.` : 'Alles war erlaubt.', basis = { verboten: e.verboten, tipps: Object.keys(k.tipps).filter(u => u !== uid && !('durch' in k.tipps[u])).map(u => ({ uid: u, name: kofName(u), .../** @type {any} */ (k.tipps[u]) })) };
  if (uid === k.wem) return { ...basis, gut: e.lohn > 0, plus: e.lohn, titel: e.lohn ? 'Reingelegt' : 'Aufgeflogen', text: `${e.getaeuscht} von ${e.zaehlt.length} haben sich geirrt. ${wahr}` };
  if (uid === k.unter) return { ...basis, gut: e.lohn > 0, plus: e.lohn, titel: e.lohn ? 'Reingelegt' : 'Aufgeflogen', text: `${e.lohn ? 'Du verdienst mit, solange dich keiner nennt. Weitergucken!' : 'Niemand ist darauf hereingefallen.'}` };
  if (!t) return { ...basis, gut: false, plus: 0, titel: 'Nicht getippt', text: wahr };
  const plus = e.plus[uid];
  if ('durch' in t) return { ...basis, gut: !boese, plus, titel: boese ? 'Übersehen' : 'Richtig durchgewunken', text: wahr };
  return { ...basis, gut: plus > 0, plus, titel: plus > 0 ? 'Erwischt' : 'Fehlalarm', text: wahr };
}
/** @param {KofKoffer} k @param {string} uid */
function kofWerErgebnis(k, uid){
  const ok = k.werTipp === k.unter, wer = kofName(k.unter), lohn = k.erg ? k.erg.lohn : 0;
  if (uid === k.wem) return { gut: ok, plus: ok ? lohn * 2 : lohn, titel: ok ? 'Stimmt' : k.werTipp ? 'Falsch verdächtigt' : 'Keinen Verdacht', text: ok ? `${wer} war es. Du bekommst beide Anteile.` : `Es war ${wer}.` };
  if (uid === k.unter) return { gut: !ok, plus: ok ? 0 : lohn, titel: ok ? 'Erwischt' : 'Davongekommen', text: ok ? `${kofName(k.wem)} hat dich durchschaut.` : `${kofName(k.wem)} ${k.werTipp ? `verdächtigt ${kofName(k.werTipp)}` : 'hat keine Ahnung'}.` };
  return { gut: true, plus: 0, titel: `Es war ${wer}`, text: ok ? `${kofName(k.wem)} hat es gewusst.` : k.werTipp === uid ? 'Und du hattest den Ärger.' : `${kofName(k.wem)} lag daneben.` };
}
/** Handys auf den Stand der Phase bringen.
 *  @param {boolean} neu frische Runde: alles ersetzen. Sonst (Undo, F5) erst holen, was inzwischen angekommen
 *  ist: ein Handy hat vielleicht abgegeben, waehrend der Host neu lud. */
function kofSenden(neu){
  const s = kofState;
  kofKanal.detach();
  const ref = kofKanal.open();
  if (!ref) return;
  const runde = s.round, start = s.start, gilt = () => kofState === s && s.round === runde && s.active, horchen = () => { if (gilt() && (kofEingabeArt() || s.phase === 'intro')) { kofKanal.attach(); kofAlleFertig(); } };
  if (neu) { ref.set({ kopf: kofKopf(), auftrag: kofAuftraege(), answers: null }).then(horchen).catch(() => {}); return; }
  if (!kofEingabeArt()) { ref.update({ kopf: kofKopf(), auftrag: kofAuftraege() }).then(horchen).catch(() => {}); return; }
  ref.child('answers').once('value').then((/** @type {any} */ snap) => {
    if (!gilt() || s.start !== start) return undefined;
    s.eingaben = { ...s.eingaben, ...kofEingabenAus(snap.val()) };
    /** @type {Record<string,any>} */ const u = { kopf: kofKopf(), auftrag: kofAuftraege() };
    Object.keys(s.eingaben).forEach(k => { u['answers/' + k] = s.eingaben[k]; });
    kofFortschrittZeigen(); updateGamemaster();
    return ref.update(u).then(horchen);
  }).catch(() => {});
}
/** Nur die Auftraege neu, mitten im Schritt: was auf den Handys schon liegt, bleibt. */
function kofAuftragSenden(){ if (kofKanal.ref && kofState.active) kofKanal.ref.child('auftrag').set(kofAuftraege()).catch(() => {}); }
function kofKopfSenden(){ if (kofKanal.ref && kofState.active) kofKanal.ref.child('kopf').set(kofKopf()).catch(() => {}); }
function kofKanalZu(){
  kofKanal.detach();
  if (!kofKanal.ref) return;
  kofKanal.ref.child('kopf').update({ active: false, zeit: null }).catch(() => {});
  kofKanal.ref.update({ auftrag: null, answers: null }).catch(() => {});
}

/* ── Stand fuer die Beamer-Buehne ──────────────────────────────────────── */

/** @returns {{uid:string,punkte:number,plus:number}[]} */
function kofStand(){
  const s = kofState;
  return s.players.map((/** @type {KofSpieler} */ p) => ({ uid: p.uid, punkte: p.score, plus: p.score - (s.vorher[p.uid] || 0) })).sort((/** @type {any} */ a, /** @type {any} */ b) => b.punkte - a.punkte || b.plus - a.plus);
}
/** Loesung eines Koffers, erst ab Schritt 'auf'. Wer etwas untergeschoben hat, steht erst darin, wenn „Wer war das?" durch
 *  ist; bis dahin stehen seine Scheinpunkte bei den anderen, sonst verriete ihn die Luecke. @param {KofKoffer} k */
function kofLoesung(k){
  const e = k.erg, s = kofState, klar = s.schritt === 'werauf' || !k.gefragt;
  if (!e || !['auf', 'wer', 'werauf'].includes(s.schritt)) return null;
  return { verboten: e.verboten, tipps: Object.keys(k.tipps).map(uid => ({ uid, .../** @type {any} */ (k.tipps[uid]) })), treffer: e.treffer, getaeuscht: e.getaeuscht, von: e.zaehlt.length, wert: e.wert, lohn: e.lohn, fremd: k.fremd,
    punkte: klar ? kofPunkte(k) : Object.keys(e.plus).map(uid => ({ uid, plus: e.plus[uid] })).concat({ uid: k.wem, plus: e.lohn }), unter: klar ? k.unter : null, werTipp: s.schritt === 'werauf' ? k.werTipp : null, gefragt: k.gefragt };
}
/** Wie viele haben getippt? Der Unterschieber zaehlt mit, sonst verriete ihn die Zahl. */
function kofTippStand(){
  const n = Math.max(0, kofState.dabei.length - 1), t = kofState.schritt;
  return { done: t === 'rollt' ? 0 : t === 'roentgen' ? Math.min(n, kofFortschritt().done) : n, total: n };
}
/** Alles, was die Buehne wissen muss, nach Bauplan. Das Attribut ist im Beamerfenster nachzulesen: vor der Aufloesung
 *  steht nichts darin, was sie verraet. */
function kofStandFuerBuehne(){
  const s = kofState, k = kofJetzt(), art = kofEingabeArt(), f = s.phase === 'finale' ? s.fin : null, t = kofTippStand(), muss = art === 'roentgen' ? [] : kofMuss(), ende = ['stand', 'ehrung', 'schau', 'done'].includes(s.phase);
  const reihe = f && ['griff', 'griffauf', 'letzte'].includes(s.schritt) ? f.reihe : f ? f.koffer.map((/** @type {any} */ _, /** @type {number} */ i) => i) : [];
  return JSON.stringify({
    phase: s.phase, schritt: s.schritt, start: s.start, filmStart: s.phase === 'film' ? s.filmStart : 0, runde: s.runde + 1, runden: s.arten.length, art: s.phase === 'finale' ? 'finale' : kofArt(),
    vorschrift: s.vorschrift && ['vorschrift', 'packen', 'unterschieben', 'koffer'].includes(s.phase) ? { id: s.vorschrift.id, text: s.vorschrift.text.toUpperCase(), unter: (s.vorschrift.unter || '').toUpperCase() } : null,
    spieler: s.players.map((/** @type {KofSpieler} */ p) => ({ uid: p.uid, name: p.label, koffer: p.koffer, color: p.color || '', avatar: p.avatar || '', punkte: p.score, fertig: !!art && art !== 'roentgen' && (!muss.includes(p) || kofEingabe(p).fertig), pause: !s.dabei.includes(p.uid) })),
    zeitEnde: s.zeitEnde, eingabe: art, steht: !!s.steht,
    koffer: k ? { nr: s.nr + 1, von: s.koffer.length, wem: k.wem, erklaerung: k.zensiert ? KOF_ZENSIERT : k.erklaerung, dinge: s.schritt === 'rollt' ? [] : k.dinge, getippt: t.done, tipper: t.total, loesung: kofLoesung(k) } : null,
    finale: f ? { schritt: s.schritt, runde: f.runde + 1, koffer: reihe.map((/** @type {number} */ i) => ({ wem: s.schritt === 'griff' ? null : f.koffer[i].wem, dinge: f.koffer[i].dinge, raus: s.schritt === 'schredder' || s.schritt === 'letzte' ? f.koffer[i].raus : [] })),
      verbote: f.verbote.map((/** @type {any} */ v) => ({ id: v.id, text: v.text.toUpperCase(), stimmen: s.schritt === 'debatte' ? null : v.stimmen })), gewaehlt: s.schritt === 'debatte' ? null : f.gewaehlt,
      griffe: ['griffauf', 'letzte'].includes(s.schritt) ? Object.keys(f.griffe).map(uid => ({ uid, koffer: f.reihe.indexOf(f.griffe[uid]), plus: s.schritt === 'letzte' ? f.beute[uid] : null })) : null } : null,
    ansage: s.ansage, hlStart: s.phase === 'ehrung' ? s.hlStart : null, zeiten: s.phase === 'ehrung' ? kofEhrungZeiten() : null,
    stand: ende ? kofStand() : null, podium: s.phase === 'ehrung' ? kofPodium() : null, hl: s.phase === 'schau' ? s.highlights[s.hl] || null : null,
  });
}

/* ── Anzeige: die Gepaeckhalle im Hauptfenster, Rueckfall fuer den Beamer ──
   Fotografierte Kulissen aus vendor/koffer/halle, alles Veraenderliche liegt als DOM an den
   Stellen, die KOFFER_ORTE nennt. Masse in cqw: die Buehne ist immer 16:9. */

/** Volle Adresse: der Spiegel haengt das Markup ins Fenster unter mainscreen/, dort zeigte ein relativer Pfad ins Leere. */
const KOF_HALLE = new URL('../vendor/koffer/halle/', (document.currentScript instanceof HTMLScriptElement && document.currentScript.src) || location.href).href;
const kofOrte = () => /** @type {any} */ (window).KOFFER_ORTE || { bilder: {}, koffer: [] };
/** @param {number} x Anteil der Breite */ const kofX = x => (x * 100).toFixed(3) + 'cqw';
/** @param {number} y Anteil der Hoehe */ const kofY = y => (y * 56.25).toFixed(3) + 'cqw';

/** Fertig gerechnete Kofferbilder als Adresse. Der Spiegel nimmt <img> mit, einen Canvas nicht. @type {Map<string,string>} */
const kofBilder = new Map();
/** @param {KofLage[]} dinge @param {'roentgen'|'echt'} modus @param {number} breite Bildpunkte @param {number[]} [feld] */
function kofBild(dinge, modus, breite, feld){
  const D = /** @type {any} */ (window).KOFFER_DINGE;
  if (!D) return '';
  const klein = breite < 500, f = feld || D.koffer[klein ? 'klein' : 'gross'].feld, key = modus + breite + JSON.stringify([f, dinge.map(d => [d.id, d.x, d.y, d.dreh, d.ebene])]), da = kofBilder.get(key);
  if (da) return da;
  const ids = dinge.map(d => d.id), o = { klein, nur: /** @type {'d'|'f'} */ (modus === 'echt' ? 'f' : 'd') };
  if (!KofRoentgen.bereit(ids, o)) { const s = kofState, start = s.start; KofRoentgen.laden(ids, o).then(ok => { if (ok && kofState === s && s.start === start) kofRender(); }); return ''; }
  const c = document.createElement('canvas');
  c.width = breite; c.height = Math.round(breite * f[3] / f[2]);
  KofRoentgen.zeichne(c, dinge, { modus, klein, feld: f });
  const url = c.toDataURL('image/webp', .86);
  if (kofBilder.size > 60) kofBilder.clear();
  kofBilder.set(key, url);
  return url;
}
/** Klapptafel: eine Zeile je Eintrag, mittig. @param {string} ort @param {(string|{t:string,gold?:boolean})[]} zeilen @param {boolean} [still] ohne Klappern */
function kofTafelHtml(ort, zeilen, still){
  const t = (kofOrte().bilder[ort] || {}).tafel || [];
  return `<div class="kof-tafel${still ? ' still' : ''}">${zeilen.map((z, i) => {
    const r = t[i], text = (typeof z === 'string' ? z : z.t).toUpperCase().replace(/ẞ/g, 'SS'), gold = typeof z !== 'string' && z.gold;
    if (!r || !text) return '';
    const ab = Math.max(0, Math.floor((r.n - text.length) / 2));
    return `<div class="kof-zeile${gold ? ' gold' : ''}" style="top:${kofY(r.y)};--h:${kofY(r.h)};--b:${kofX(r.b)}" aria-label="${escAttr(text)}">${[...text].slice(0, r.n).map((c, j) => c === ' ' ? '' : `<i style="left:${kofX(r.x + (ab + j) * r.dx)};--i:${i * 5 + j}">${escapeHtml(c)}</i>`).join('')}</div>`;
  }).join('')}</div>`;
}
/** Auf hoechstens n Zeichen umbrechen. @param {string} t @param {number} n @returns {string[]} */
function kofUmbruch(t, n){ return t.split(' ').reduce((/** @type {string[]} */ l, w) => { const z = l[l.length - 1]; if (z !== undefined && (z + ' ' + w).length <= n) l[l.length - 1] = z + ' ' + w; else l.push(w); return l; }, []); }
/** Ein Koffer, stehend. x = Mitte, y = Boden (Anteile), meter = Breite eines Meters. @param {number} art 0..9, 10 = schwarz
 *  @param {{x:number,y:number,meter:number}} o @param {string} name @param {string} [klasse] @param {string} [stil] */
function kofKofferHtml(art, o, name, klasse, stil){
  const k = kofOrte().koffer[art];
  if (!k) return `<div class="kof-koffer ohne ${klasse || ''}" style="left:${kofX(o.x - .05)};top:${kofY(o.y - .16)};width:10cqw;height:9cqw;${stil || ''}"><b>${escapeHtml(name)}</b></div>`;
  const b = k.meter * o.meter * 100, h = b * k.h / k.b, a = k.anhaenger;
  const schrift = a ? Math.min(a.h * h * .62, a.b * b * 1.62 / Math.max(3, name.length)) : 0;
  return `<div class="kof-koffer ${klasse || ''}" style="left:${(o.x * 100 - k.mitte * b).toFixed(2)}cqw;top:${(o.y * 56.25 - k.fuss * h).toFixed(2)}cqw;width:${b.toFixed(2)}cqw;height:${h.toFixed(2)}cqw;${stil || ''}"><img src="${KOF_HALLE}${escAttr(k.datei)}" alt="">
    ${a && name ? `<b style="left:${a.x * 100}%;top:${a.y * 100}%;width:${a.b * 100}%;height:${a.h * 100}%;rotate:${a.dreh}deg;color:${a.farbe};font:${schrift.toFixed(2)}cqw/1 '${a.schrift}',cursive"><span>${escapeHtml(name)}</span></b>` : ''}</div>`;
}
/** Alle nebeneinander auf dem Band. @param {(p:KofSpieler) => string} klasse @param {(p:KofSpieler, i:number) => string} [stil] */
function kofReiheHtml(klasse, stil){
  const o = (kofOrte().bilder.lobby || {}).band || { y: .76, meter: .15, von: .04, bis: .96 }, l = kofState.players, m = l.map((/** @type {KofSpieler} */ p) => (kofOrte().koffer[p.koffer] || { meter: .6 }).meter * o.meter), luft = .008, summe = m.reduce((/** @type {number} */ a, /** @type {number} */ b) => a + b, 0) + luft * (l.length - 1), f = Math.min(.86, (o.bis - o.von) / summe);   // darueber stiesse der Cellokasten in die Tafel
  const frei = Math.min(.035, Math.max(0, (o.bis - o.von - summe * f) / (l.length + 1)));
  let x = .5 - (summe * f + frei * (l.length - 1)) / 2;
  return l.map((/** @type {KofSpieler} */ p, /** @type {number} */ i) => { const b = m[i] * f, h = kofKofferHtml(p.koffer, { x: x + b / 2, y: o.y, meter: o.meter * f }, p.label, klasse(p), stil ? stil(p, i) : '').replace(/<\/div>$/, `<em>${escapeHtml(p.label)}</em></div>`); x += b + luft * f + frei; return h; }).join('');
}
/** Alle Abdruecke samt Namen. Liegen mehrere auf derselben Stelle, ruecken die Namen auseinander: wer da getippt hat, ist
 *  der halbe Spass. @param {number[]} f Ausschnitt @param {any[]} tipps */
function kofAbdrueckeHtml(f, tipps){
  /** @type {number[][]} */ const belegt = [];
  return tipps.filter(t => !t.durch).map((t, i) => {
    const p = kofByUid(t.uid), name = kofName(t.uid), b = 3 + name.length * 2, h = 4.4;   // Groesse des Schilds in Koffereinheiten
    let dx = 0, dy = 5;
    for (const [x, y] of [[0, 5], [0, -9.5], [b / 2 + 5, -2], [-b / 2 - 5, -2], [0, 9.6], [0, -14], [b / 2 + 5, 3], [-b / 2 - 5, 3], [b / 2 + 5, -7], [-b / 2 - 5, -7], [0, 14]])
      if (!belegt.some(q => Math.abs(q[0] - t.x - x) < (q[2] + b) / 2 && Math.abs(q[1] - t.y - y) < h) && t.x + x - b / 2 > f[0] && t.x + x + b / 2 < f[0] + f[2] && t.y + y + h < f[1] + f[3]) { dx = x; dy = y; break; }
    belegt.push([t.x + dx, t.y + dy, b]);
    return `<div class="kof-finger" style="left:${((t.x - f[0]) / f[2] * 100).toFixed(2)}%;top:${((t.y - f[1]) / f[3] * 100).toFixed(2)}%;--i:${i};color:${escAttr((p && p.color) || '#222')}">${kofAbdruckSvg()}<b style="left:${(dx * 62.5 / f[2]).toFixed(2)}cqw;top:${(dy * 62.5 / f[2]).toFixed(2)}cqw">${escapeHtml(name)}</b></div>`;
  }).join('');
}
/** Umriss eines Dings nachziehen. @param {number[]} f @param {KofLage} l @param {string} klasse */
function kofUmrissHtml(f, l, klasse){ return `<svg class="kof-umriss ${klasse}" viewBox="${f.join(' ')}" preserveAspectRatio="none"><polygon points="${kofUmriss(l).map(q => q.map(z => z.toFixed(1)).join()).join(' ')}"/></svg>`; }
/** Der grosse Schirm neben dem Roentgentunnel. @param {string} inhalt @param {string} kopf @param {string} fuss */
function kofSchirmHtml(inhalt, kopf, fuss){
  const s = (kofOrte().bilder.spiel || {}).schirm || { x: .023, y: .06, b: .625, h: .69 };
  return `<div class="kof-schirm" style="left:${kofX(s.x)};top:${kofY(s.y)};width:${kofX(s.b)};height:${kofY(s.h)}"><div class="kof-leiste"><span>${kopf}</span><span>${fuss}</span></div><div class="kof-bild">${inhalt}</div></div>`;
}
/** @param {string} datei */ function kofKulisse(datei){ return `<img class="kof-kulisse" src="${KOF_HALLE}${datei}.webp" alt="">`; }
/** @param {number} n */ function kofPlus(n){ return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }

function kofKofferSzene(){
  const s = kofState, k = kofJetzt();
  if (!k) return '';
  const D = /** @type {any} */ (window).KOFFER_DINGE, f = D ? D.koffer.gross.feld : [-21, -9, 142, 80], o = kofOrte().bilder.spiel || {}, band = o.band || { y: .84, meter: .24, von: -.14, halt: .57, bis: 1.09 }, p = kofByUid(k.wem), l = kofLoesung(k), name = escapeHtml(kofName(k.wem));
  const ding = l && l.verboten.length ? k.dinge[l.verboten[0]] : null, fremd = l && k.fremd >= 0 ? k.dinge[k.fremd] : null;
  const bild = s.schritt === 'rollt' ? '<div class="kof-leer"></div>' : `<img src="${kofBild(k.dinge, 'roentgen', 1280)}" alt="">${l ? `<div class="kof-echt${s.schritt === 'auf' ? '' : ' fertig'}"><img src="${kofBild(k.dinge, 'echt', 1280)}" alt=""></div><i class="kof-kante"></i>
      ${ding ? kofUmrissHtml(f, ding, 'boese') : ''}${fremd && s.schritt !== 'auf' && !ding ? kofUmrissHtml(f, fremd, 'fremd') : ''}
      ${kofAbdrueckeHtml(f, l.tipps)}` : ''}`;
  const durch = l ? l.tipps.filter((/** @type {any} */ t) => t.durch).map((/** @type {any} */ t) => escapeHtml(kofName(t.uid))) : [];
  const punkte = l ? l.punkte.filter((/** @type {any} */ x) => x.plus && (s.schritt === 'auf' || x.uid === k.wem || x.uid === k.unter)).sort((/** @type {any} */ a, /** @type {any} */ b) => b.plus - a.plus) : [];
  /** @type {string} */ let zettel = `<span>Inhalt laut ${name}</span><q>${escapeHtml(k.zensiert ? KOF_ZENSIERT : k.erklaerung)}</q>`;
  if (s.schritt === 'auf') zettel = `<div class="kof-urteil"><strong class="${ding ? 'boese' : 'brav'}">${ding ? `${escapeHtml(kofDingName(ding.id))}, verboten` : 'Alles erlaubt'}</strong><em>${l && l.von ? `${l.getaeuscht} von ${l.von} getäuscht` : 'Niemand hat getippt'}${ding ? '' : ' · falscher Alarm zählt für ' + name}</em></div><div class="kof-plus${punkte.length > 8 ? ' viele' : ''}">${punkte.map((/** @type {any} */ x) => `<b class="${x.plus < 0 ? 'minus' : ''}">${escapeHtml(kofName(x.uid))} ${kofPlus(x.plus)}</b>`).join('')}</div>`;
  if (s.schritt === 'wer') zettel = `<span>${fremd ? `${escapeHtml(kofDingName(fremd.id))}: nicht von ${name} gepackt` : ''}</span><q class="frage">${name}, wer war das?</q>`;
  if (s.schritt === 'werauf') zettel = `<div class="kof-urteil"><strong class="${k.werTipp === k.unter ? 'brav' : 'boese'}">Es war ${escapeHtml(kofName(k.unter))}</strong><em>${k.werTipp ? `${name} sagt: ${escapeHtml(kofName(k.werTipp))}.` : `${name} schweigt.`} ${k.werTipp === k.unter ? 'Erwischt!' : 'Davongekommen.'}</em></div><div class="kof-plus">${punkte.map((/** @type {any} */ x) => `<b>${escapeHtml(kofName(x.uid))} ${kofPlus(x.plus)}</b>`).join('')}</div>`;
  const auf = `Koffer ${s.nr + 1} von ${s.koffer.length}: ${name}`;
  return kofKulisse('spiel') + kofSchirmHtml(bild, auf, `Verboten: ${escapeHtml(s.vorschrift ? s.vorschrift.text : '')}`)
    + (p ? kofKofferHtml(p.koffer, { x: s.schritt === 'rollt' ? band.halt : .82, y: band.y, meter: band.meter * .8 }, p.label, s.schritt === 'rollt' ? 'rollt' : s.schritt === 'roentgen' ? 'drin' : 'raus', `--weg:${kofX((band.von || -.14) - (band.halt || .57))}`) : '')
    + `<div class="kof-zettel${k.erklaerung.length > 42 ? ' lang' : ''}">${zettel}</div>`
    + `<div class="kof-rechts">${s.schritt === 'roentgen' ? '<b class="kof-ruf">Was ist da drin?</b><div id="kof-getippt"></div>' : durch.length && s.schritt === 'auf' ? `<div class="kof-durch"><span>Durchgewunken</span>${durch.map((/** @type {string} */ n) => `<b>${n}</b>`).join('')}</div>` : ''}</div>`;
}
/** Zehn Schirme, je Koffer einer. @param {any[]} l @param {(i:number) => string} unter @param {(i:number) => string} marke @param {boolean} schwarz */
function kofGitterHtml(l, unter, marke, schwarz){
  // plaetze: 0 bis 4 untere Reihe, 5 bis 9 obere. Ab sechs Koffern moeglichst gleich lange Reihen, mittig.
  const alle = (kofOrte().bilder.griff || {}).plaetze || [], oben = l.length > 5 ? Math.ceil(l.length / 2) : 0, ab = Math.floor((5 - (oben || l.length)) / 2);
  return l.map((k, i) => {
    const o = alle[i < oben ? 5 + ab + i : ab + i - oben];
    if (!o) return '';
    const p = k.wem ? kofByUid(k.wem) : null, f = /** @type {any} */ (window).KOFFER_DINGE.koffer.klein.feld;
    return `<div class="kof-mini${k.raus && k.raus.length ? ' trifft' : ''}" style="left:${kofX(o.schirm.x)};top:${kofY(o.schirm.y)};width:${kofX(o.schirm.b)};height:${kofY(o.schirm.h)};--i:${i}"><div><img src="${kofBild(k.dinge, 'roentgen', 420)}" alt="">${(k.raus || []).map((/** @type {number} */ j) => kofUmrissHtml(f, k.dinge[j], 'boese')).join('')}</div>${marke(i)}</div>
      ${kofKofferHtml(schwarz ? 10 : p ? p.koffer : 10, { x: o.koffer.x, y: o.koffer.y, meter: o.koffer.meter * .62 }, schwarz ? '' : p ? p.label : '', 'steht')}<div class="kof-unter" style="left:${kofX(o.koffer.x)};top:${kofY(o.koffer.y)}">${unter(i)}</div>`;
  }).join('');
}
/** @param {string[]} l @param {Record<string,number>|null} beute */
function kofGreiferHtml(l, beute){ return l.length ? `<b class="greift${l.length > 2 ? ' viele' : ''}">${l.map(u => escapeHtml(kofName(u))).join(', ')}${beute ? ` ${l.length > 1 ? 'je ' : ''}${kofPlus(beute[l[0]])}` : l.length > 1 ? ' teilen' : ''}</b>` : '<b class="niemand">niemand</b>'; }
function kofFinaleSzene(){
  const s = kofState, f = s.fin, t = s.schritt;
  if (t === 'erklaerung' || !f) return kofKulisse('tafel') + kofTafelHtml('tafel', [{ t: 'Letzter Aufruf', gold: true }, 'Sechs Dinge', 'je 150 Punkte', '', 'Ihr stimmt ab, was verboten wird.', 'Es fliegt aus allen Koffern.']);
  if (t === 'packen') return kofKulisse('lobby') + kofTafelHtml('lobby', ['Alle packen', { t: 'Sechs Dinge', gold: true }, 'Noch ist alles erlaubt.'], true) + kofReiheHtml(() => 'wartet') + '<div class="kof-zaehler" id="kof-zaehler"></div>';
  const reihe = ['griff', 'griffauf', 'letzte'].includes(t) ? f.reihe : f.koffer.map((/** @type {any} */ _, /** @type {number} */ i) => i), l = reihe.map((/** @type {number} */ i) => ({ wem: t === 'griff' ? null : f.koffer[i].wem, dinge: f.koffer[i].dinge, raus: t === 'debatte' ? [] : f.koffer[i].raus }));
  const zahl = (/** @type {number} */ i) => { const n = l[i].dinge.length - l[i].raus.length; return `${escapeHtml(kofName(l[i].wem))}: ${n} ${n === 1 ? 'Ding' : 'Dinge'}`; }, greifer = (/** @type {number} */ i) => Object.keys(f.griffe).filter(u => f.griffe[u] === reihe[i]);
  const schild = (/** @type {any} */ v, /** @type {string} */ zusatz, /** @type {string} */ kl) => `<div class="kof-schild ${kl}"><b>${escapeHtml(v.text)}</b>${zusatz ? `<span>${zusatz}</span>` : ''}</div>`;
  let fuss = '';
  if (t === 'debatte') fuss = `<p>Verbot ${f.runde + 1} von 3: verhandeln!<i id="kof-getippt"></i></p>` + f.verbote.map((/** @type {any} */ v) => schild(v, '', '')).join('');
  if (t === 'schredder') fuss = `<p>Ab sofort verboten:</p>` + f.verbote.map((/** @type {any} */ v) => schild(v, `${v.stimmen} ${v.stimmen === 1 ? 'Stimme' : 'Stimmen'}`, v.id === f.gewaehlt ? 'gewaehlt' : 'verloren')).join('');
  if (t === 'griff') fuss = '<p class="gross">Alle Koffer sehen gleich aus. Greift zu!<i id="kof-getippt"></i></p>';
  if (t === 'griffauf') fuss = '<p class="gross">Wer hat was?</p>';
  if (t === 'letzte') fuss = '<p>Eine allerletzte Vorschrift:</p>' + schild(f.verbote[0], '', 'gewaehlt');
  return kofKulisse('griff') + kofGitterHtml(l, i => t === 'griff' ? '' : t === 'griffauf' || t === 'letzte' ? kofGreiferHtml(greifer(i), t === 'letzte' ? f.beute : null) : `<b>${zahl(i)}</b>`, i => t === 'griff' ? `<b class="nummer">${i + 1}</b>` : '', t === 'griff') + `<div class="kof-pult s-${t}">${fuss}</div>`;
}
function kofListeHtml(){
  const l = kofStand(), done = kofState.phase === 'done';
  return `<div class="kof-liste${l.length > 5 ? ' zwei' : ''}" style="--z:${l.length > 5 ? Math.ceil(l.length / 2) : l.length}">${l.map((x, i) => { const p = /** @type {KofSpieler} */ (kofByUid(x.uid)), k = kofOrte().koffer[p.koffer]; return `<div style="--i:${i}"><i>${l.findIndex(y => y.punkte === x.punkte) + 1}</i>${k ? `<img src="${KOF_HALLE}${escAttr(k.datei)}" alt="">` : '<span></span>'}<b>${escapeHtml(p.label)}</b><em>${!done && x.plus ? kofPlus(x.plus) : ''}</em><strong>${kofPlus(x.punkte).replace('+', '')}</strong></div>`; }).join('')}</div>`;
}
function kofInhaltHtml(){
  const s = kofState, v = s.vorschrift;
  if (s.phase === 'intro' || s.phase === 'film') return kofKulisse('lobby') + kofTafelHtml('lobby', ['Nicht mein', { t: 'Koffer!', gold: true }, `${s.players.length} Koffer am Band`, 'Bitte packen Sie selbst.']) + kofReiheHtml(() => 'kommt', (_, i) => `--i:${i}`);
  if (s.phase === 'vorschrift'){
    const l = kofUmbruch(v.text, 18);
    const gross = [...(l.length === 1 ? [''] : []), 'Heute verboten:', ...l.map(t => ({ t, gold: true })), '', '', ''].slice(0, 4);
    return kofKulisse('tafel') + kofTafelHtml('tafel', gross.concat([v.unter || '', kofArt() === 2 ? 'Heute packt ein Freund mit.' : '']));
  }
  if (s.phase === 'packen' || s.phase === 'unterschieben'){
    const l = kofUmbruch(v ? v.text : '', 16), u = s.phase === 'unterschieben';
    return kofKulisse('lobby') + kofTafelHtml('lobby', (l.length > 1 ? l.slice(0, 2).map(t => ({ t, gold: true })) : ['Verboten:', { t: l[0] || '', gold: true }]).concat(/** @type {any} */ ([u ? 'Alle Koffer sind unbeaufsichtigt.' : 'Einpacken geht trotzdem.'])), true) + kofReiheHtml(() => 'wartet') + '<div class="kof-zaehler" id="kof-zaehler"></div>';
  }
  if (s.phase === 'koffer') return kofKofferSzene();
  if (s.phase === 'stand') return kofKulisse('tafel') + `<div class="kof-titel">Nach Runde ${s.runde + 1} von ${s.arten.length}</div>` + kofListeHtml();
  if (s.phase === 'finale') return kofFinaleSzene();
  if (s.phase === 'ehrung'){
    const pod = kofPodium(), z = kofEhrungZeiten(), o = kofOrte().bilder.ehrung || { podest: [], daneben: [] }, rest = s.players.filter((/** @type {KofSpieler} */ p) => !pod.some(x => x.uids.includes(p.uid)));
    const oben = pod[0] ? pod[0].uids.map(kofName).join(' & ') : '', schluss = kofStand().pop(), letzter = schluss && rest.find((/** @type {KofSpieler} */ p) => p.uid === schluss.uid);
    if (letzter) rest.splice(rest.indexOf(letzter), 1);
    return kofKulisse('ehrung') + `<div class="kof-spaet" style="--t:${z[0]}s">${kofTafelHtml('ehrung', oben.length > 16 ? ['Es gewinnen', '', oben] : ['Es gewinnt', { t: oben, gold: true }], true)}</div>`
      + (letzter && o.runde ? kofKofferHtml(letzter.koffer, { ...o.runde[0], meter: o.runde[0].meter * .8 }, letzter.label, 'daneben') : '')   // der Letzte dreht einsam seine Runden
      + rest.map((/** @type {KofSpieler} */ p, /** @type {number} */ i) => o.daneben[i] ? kofKofferHtml(p.koffer, { ...o.daneben[i], x: Math.max(.05, o.daneben[i].x), meter: o.daneben[i].meter * .8 }, p.label, 'daneben') : '').join('')
      + pod.map((st, i) => o.podest[i] ? st.uids.map((u, j) => { const p = /** @type {KofSpieler} */ (kofByUid(u)), q = o.podest[i], m = st.uids.length; return kofKofferHtml(p.koffer, { x: q.x + (j - (m - 1) / 2) * .075, y: q.y, meter: q.meter * (m > 1 ? .72 : 1) }, p.label, 'podest', `--t:${z[i]}s`); }).join('') + `<div class="kof-podpunkte" style="left:${kofX(o.podest[i].x)};top:${kofY(.905)};--t:${z[i]}s">${st.punkte}</div>` : '').join('');
  }
  if (s.phase === 'schau'){
    const h = s.highlights[s.hl], p = h && kofByUid(h.uid);
    if (!h) return '';
    const f = /** @type {any} */ (window).KOFFER_DINGE.koffer.gross.feld, k = h.koffer;
    const g = p && kofOrte().koffer[p.koffer], meter = g ? Math.min(.34, .33 * g.b / g.h / g.meter) : .3;   // der Cellokasten ist hoeher als der Schirm
    const bild = k ? `<img src="${kofBild(k.dinge, 'roentgen', 1280)}" alt=""><div class="kof-echt"><img src="${kofBild(k.dinge, 'echt', 1280)}" alt=""></div><i class="kof-kante"></i>${h.marke >= 0 ? kofUmrissHtml(f, k.dinge[h.marke], 'boese') : ''}${kofAbdrueckeHtml(f, k.tipps)}` : '<div class="kof-leer"></div>';
    return kofKulisse('spiel') + kofSchirmHtml(bild, 'Beweisfoto ' + (s.hl + 1) + ' von ' + s.highlights.length, k ? 'Koffer von ' + escapeHtml(kofName(k.wem)) : '')
      + (p && !k ? kofKofferHtml(p.koffer, { x: .335, y: .72, meter }, p.label, 'gross') : '')
      + `<div class="kof-akte"><h3>${escapeHtml(h.titel)}</h3><p class="${h.text.length > 60 ? 'l' : ''}">${escapeHtml(h.text)}</p><small>${escapeHtml(h.zusatz)}</small></div>`;
  }
  const l = kofStand(), top = l.filter(x => x.punkte === l[0].punkte);
  return kofKulisse('tafel') + `<div class="kof-titel">${top.length === 1 ? escapeHtml(kofName(top[0].uid)) + ' gewinnt!' : 'Gleichstand!'}${s.bericht ? `<small>${escapeHtml(s.bericht)}</small>` : ''}</div>` + kofListeHtml();
}
let kofZuletzt = '';
function kofRender(){
  const s = kofState, b = document.getElementById('kof-buehne');
  KOF_MUSIK.anwerfen();
  if (b){
    const html = kofInhaltHtml(), neu = s.start + html;
    b.className = `kof-buehne k-${s.phase}${s.schritt ? ' k-' + s.schritt : ''}`;
    // Wird mitten im Schritt neu gezeichnet, laufen die Animationen dort weiter, wo sie waren.
    b.style.setProperty('--ab', (-Math.min(60, Math.max(0, (Date.now() - s.start) / 1000))).toFixed(2) + 's');
    if (neu !== kofZuletzt || !b.firstChild) { b.innerHTML = html; kofZuletzt = neu; }
    b.dataset.spiel = kofStandFuerBuehne();
  }
  kofFortschrittZeigen();
  updateGamemaster();
}
/** Nur Haken und Zahlen, ohne die Buehne neu aufzubauen. */
function kofFortschrittZeigen(){
  const s = kofState, art = kofEingabeArt(), b = document.getElementById('kof-buehne');
  if (!b) return;
  if (art){
    const muss = kofMuss(), f = kofFortschritt();
    if (art === 'packen' || art === 'unter') b.querySelectorAll('.kof-koffer.wartet').forEach((el, i) => { const p = s.players[i]; if (p) { el.classList.toggle('da', !muss.includes(p) || kofEingabe(p).fertig); el.classList.toggle('weg', !s.dabei.includes(p.uid)); } });
    setText('kof-zaehler', f.done < f.total ? `${f.done} von ${f.total} ${art === 'unter' ? 'haben zugeschlagen' : 'Koffern sind zu'}` : art === 'unter' ? 'Alle haben zugeschlagen' : 'Alle Koffer sind zu');
    const t = art === 'roentgen' ? kofTippStand() : f;
    setText('kof-getippt', `${t.done} von ${t.total} ${art === 'debatte' ? 'haben abgestimmt' : art === 'griff' ? 'haben zugegriffen' : 'haben getippt'}`);
  }
  const neu = kofStandFuerBuehne();
  if (b.dataset.spiel !== neu) b.dataset.spiel = neu;
}

/* ── Editor: Vorschriften und Zollerklaerungen ─────────────────────────── */

let kofBulk = false, kofOffen = '';
function renderKofEditor(){
  const l = kofData.vorschriften, e = kofData.erklaerungen, dinge = kofDinge();
  setHtml('kof-editor', `<div class="editor-toolbar"><span class="pih-card-head">${l.filter(v => v.an).length} von ${l.length} Vorschriften an</span></div>
    <div class="hint-line">Der Knopf rechts zeigt, welche Dinge dazugehören. Es braucht mindestens drei, und acht müssen harmlos bleiben.</div>
    <div class="kof-regeln">${l.map((v, i) => { const drin = Object.keys(dinge).filter(id => kofVerboten(v, id)), geht = kofSpielbar(v); return `<div class="kof-regel${v.an ? '' : ' aus'}"><label class="kof-an"><input type="checkbox" ${v.an ? 'checked' : ''} onchange="kofSetRegel(${i}, 'an', this.checked)" aria-label="Mitspielen"></label>
        <input type="text" id="kof-regel-${i}" value="${escAttr(v.text)}" maxlength="34" placeholder="Alles, was ..." oninput="kofSetRegel(${i}, 'text', this.value)">
        <button class="btn btn-secondary btn-xs${geht ? '' : ' warnt'}" onclick="kofRegelAuf(${escJsArg(v.id)})">${drin.length} Dinge${geht ? '' : ', das geht nicht auf'}</button>
        ${/^eigen/.test(v.id) ? `<button tabindex="-1" class="btn btn-danger" onclick="kofRegelWeg(${i})" title="Löschen">🗑</button>` : ''}
        ${kofOffen === v.id ? `<div class="kof-dingwahl">${Object.keys(dinge).map(id => `<button class="${drin.includes(id) ? 'an' : ''}" aria-pressed="${drin.includes(id)}" onclick="kofRegelDing(${i}, ${escJsArg(id)})"><img src="${escAttr(KofRoentgen.adresse(id, 'f', true))}" alt="" loading="lazy"><span>${escapeHtml(dinge[id].name)}</span></button>`).join('')}</div>` : ''}</div>`; }).join('')}</div>
    <div class="idt-trenner"></div><div class="editor-toolbar"><span class="pih-card-head">${e.length} Zollerklärungen</span><button class="btn btn-secondary btn-xs" onclick="kofBulkAuf()">${kofBulk ? '✕ Abbrechen' : '⇊ Mehrere einfügen'}</button></div>
    <div class="hint-line">Kommt auf den Anhänger, wenn jemand nichts hinschreibt. Sie darf den Inhalt nicht verraten.</div>
    ${kofBulk ? bulkPanelHtml({ id: 'kof-bulk', label: 'Eine Erklärung pro Zeile.', placeholder: 'Gehört meiner Schwester&#10;Kein Kommentar', onAdd: 'kofBulkAdd()' }) : ''}
    <div class="kof-sprueche">${e.map((t, i) => `<div class="idt-zeile"><span>${i + 1}.</span><input type="text" id="kof-spruch-${i}" value="${escAttr(t)}" maxlength="${KOF_MAX_ERKL}" placeholder="Inhalt: ..." oninput="kofSetSpruch(${i}, this.value)"><button tabindex="-1" class="btn btn-danger" onclick="kofSpruchWeg(${i})" title="Löschen">🗑</button></div>`).join('')}</div>`);
}
/** @param {number} i @param {'an'|'text'} feld @param {any} wert */
function kofSetRegel(i, feld, wert){ /** @type {any} */ (kofData.vorschriften[i])[feld] = wert; kofSave(); if (feld === 'an') renderKofEditor(); }
/** @param {string} id */
function kofRegelAuf(id){ kofOffen = kofOffen === id ? '' : id; renderKofEditor(); }
/** @param {number} i @param {string} id */
function kofRegelDing(i, id){
  const v = kofData.vorschriften[i], l = Object.keys(kofDinge()).filter(x => kofVerboten(v, x));
  v.dinge = l.includes(id) ? l.filter(x => x !== id) : l.concat(id);
  kofSave(); renderKofEditor();
}
function kofRegelNeu(){
  const id = 'eigen' + Date.now().toString(36);
  kofData.vorschriften.push({ id, text: '', unter: '', an: true, dinge: [] });
  kofOffen = id; kofSave(); renderKofEditor();
  const el = document.getElementById('kof-regel-' + (kofData.vorschriften.length - 1));
  if (el) { el.focus(); el.scrollIntoView({ block: 'center' }); }
}
/** @param {number} i */
function kofRegelWeg(i){ if (kofData.vorschriften[i].text && !confirm(`„${kofData.vorschriften[i].text}“ löschen?`)) return; kofData.vorschriften.splice(i, 1); kofSave(); renderKofEditor(); }
/** @param {number} i @param {string} t */
function kofSetSpruch(i, t){ kofData.erklaerungen[i] = t; kofSave(); }
/** @param {number} i */
function kofSpruchWeg(i){ kofData.erklaerungen.splice(i, 1); kofSave(); renderKofEditor(); }
function kofSpruchNeu(){
  kofData.erklaerungen.push(''); kofSave(); renderKofEditor();
  const el = document.getElementById('kof-spruch-' + (kofData.erklaerungen.length - 1));
  if (el) { el.focus(); el.scrollIntoView({ block: 'center' }); }
}
function kofBulkAuf(){ kofBulk = !kofBulk; renderKofEditor(); }
function kofBulkAdd(){
  const neu = kofListe(bulkLines('kof-bulk')).filter(t => !kofData.erklaerungen.includes(t));
  if (!neu.length) return;
  kofData.erklaerungen.push(...neu); kofBulk = false;
  kofSave(); renderKofEditor();
}
function kofVorgabe(){
  if (!confirm('Eigene Änderungen verwerfen und die mitgelieferten Vorschriften und Erklärungen laden?')) return;
  kofData = { vorschriften: KOF_VORSCHRIFTEN.map(v => ({ ...v })), erklaerungen: KOF_ERKLAERUNGEN.slice() };
  kofSave(); renderKofEditor();
}

/* ── Speichern ─────────────────────────────────────────────────────────── */

function exportKof(){ downloadJSON(kofData, 'nicht-mein-koffer.json'); }
/** Aus einer Datei oder dem Speicher: nur, was passt. Mitgelieferte Vorschriften, die fehlen, kommen dazu. @param {any} d */
function kofDatenAus(d){
  const l = (Array.isArray(d && d.vorschriften) ? d.vorschriften : []).filter((/** @type {any} */ v) => v && typeof v === 'object' && typeof v.id === 'string' && /^[\w-]{1,40}$/.test(v.id) && typeof v.text === 'string')
    .map((/** @type {any} */ v) => ({ id: v.id, text: v.text.slice(0, 34), unter: kofText(v.unter, 36), an: v.an !== false, dinge: Array.isArray(v.dinge) ? v.dinge.filter((/** @type {any} */ x) => typeof x === 'string') : null }));
  return { vorschriften: l.concat(KOF_VORSCHRIFTEN.filter(v => !l.some((/** @type {any} */ x) => x.id === v.id)).map(v => ({ ...v }))), erklaerungen: Array.isArray(d && d.erklaerungen) ? d.erklaerungen.filter((/** @type {any} */ t) => typeof t === 'string').map((/** @type {string} */ t) => t.slice(0, KOF_MAX_ERKL)) : KOF_ERKLAERUNGEN.slice() };
}
/** @param {any} e */
function importKof(e){
  readJsonFile(e, (/** @type {any} */ d) => {
    if (!d || (!Array.isArray(d.vorschriften) && !Array.isArray(d.erklaerungen))) throw new Error('Datei braucht eine Liste "vorschriften" oder "erklaerungen"');
    kofData = kofDatenAus(d);
    kofSave(); renderKofEditor();
  });
}
function kofSave(){ return storeSaveData('kofData', kofData, 'Die Vorschriften (Nicht mein Koffer!)'); }
function kofLoad(){ const d = storeGetJson('kofData'); if (d && typeof d === 'object') kofData = kofDatenAus(d); }
kofLoad();
function kofSaveSettings(){ const e = kofEinstellungen(); storeSetJson('kofSettings', { v: 1, ...e, tourMode: fieldVal('kof-tour-mode') }); }
function kofLoadSettings(){
  const s = storeGetJson('kofSettings');
  if (s){
    if (['kurz', 'normal', 'lang'].includes(s.laenge)) fieldSet('kof-laenge', s.laenge);
    fieldSet('kof-finale', s.mitFinale === false ? 'aus' : 'an');
    ['packen', 'unter', 'roentgen', 'debatte', 'griff'].forEach(k => { if (s.zeiten && Number.isFinite(s.zeiten[k])) fieldSet('kof-t-' + k, s.zeiten[k]); });
    if (s.tourMode === 'team' || s.tourMode === 'einzel') fieldSet('kof-tour-mode', s.tourMode);
  }
  kofAnzahlZeigen();
  KofRoentgen.laden(Object.keys(kofDinge()));   // solange noch alle ihr Bier holen
}
/** Was erwartet uns? Steht unter der Teilnehmerliste, gerufen aus roster.js und von den Feldern. */
function kofAnzahlZeigen(){
  const n = rosterContestants('kof').filter(p => p.key).length, e = kofEinstellungen(), arten = kofArten(n, e.laenge);
  setText('kof-anzahl', n < KOF_MIN ? `Noch ${KOF_MIN - n} ${KOF_MIN - n === 1 ? 'Person fehlt' : 'Leute fehlen'}: es braucht mindestens drei mit Handy.` : n > KOF_MAX ? `${n} sind zu viele, bei zehn ist Schluss.`
    : `${n} spielen mit. ${arten.length === 1 ? 'Eine Runde' : arten.length + ' Runden'}, ${arten.length * n} Koffer${e.mitFinale ? ' und das Finale' : ''}, rund ${kofMinuten(n, arten, e.mitFinale, e.zeiten)} Minuten.`);
}
/** Nach dem Neuladen (js/resume.js): derselbe Schritt, offene Eingaben laufen weiter. @param {any} stand */
function kofFortsetzen(stand){
  kofTimerWeg();
  Object.assign(kofState, stand, { timerInt: null, ansage: null, hlStart: null });
  const s = kofState;
  if (s.phase === 'film') { s.phase = 'intro'; s.zeitEnde = 0; }   // der Film faengt nicht noch einmal an
  kofStimmenLaden();
  ensurePlayersConnected();
  showScreen('kof-screen');
  // Waehrend des Neuladens abgelaufen: Zeit, damit die Handys wieder da sind.
  if (s.zeitEnde) { s.zeitEnde = Math.max(s.zeitEnde, Date.now() + (kofEingabeArt() ? 15000 : 4000)); s.timeUp = false; }
  if (s.phase === 'koffer' && s.schritt === 'auf') kofSpaeter(KOF_AUF.punkte - (Date.now() - s.start) / 1000, kofAuftragSenden);
  if (kofFinaleWartet()) kofSpaeter(kofFinaleWartet() + .1, kofAuftragSenden);
  kofSenden(false);
  kofRender();
  kofUhrLauf();
}

/* ── Intro und Anleitung ───────────────────────────────────────────────── */

function kofIntroThenGame(){
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const old = document.querySelector('.black-backdrop');
  if (old) old.remove();
  addBlackBackdrop();
  openGamemaster();
  runIntroThen(() => {
    const ov = document.createElement('div');
    ov.className = 'intro-overlay';
    ov.innerHTML = `<div class="game-intro-sign" data-kof>${gameCardIcon('kof')}</div>`;
    document.body.appendChild(ov);
    kofStimmenLaden();
    ov.addEventListener('click', () => closeOverlay(ov, () => kofFilmBereit(da => { if (da) kofFilmStart(); else runTutorial(kofTutorialSlides(), kofLos); })));
  });
}
function kofFilmStart(){
  if (!kofState.active) return;
  showScreen('kof-screen');
  kofPhase('film');
  kofState.filmStart = kofState.start;
  kofRender();
  kofStimmeAn('film');                      // keine Ansage: im Film hat der Lautsprecher seine eigene Rolle
  fadeOutBackdrop(document.querySelector('.black-backdrop'));
}
/** Statt einer Titelkarte: die Halle mit allen Koffern (Phase 'intro'). */
function kofLos(){
  if (!kofState.active) return;
  showScreen('kof-screen');
  kofPhase('intro');
  fadeOutBackdrop(document.querySelector('.black-backdrop'));
}
function showKofTutorial(){ runTutorial(kofTutorialSlides()); }
/** Beispielkoffer fuer die Anleitung, fest gelegt. @returns {KofLage[]} */
function kofBeispiel(){
  return [['handtuch', 24, 22, 4], ['gummistiefel', 70, 40, 80], ['foehn', 26, 42, 20], ['wecker', 85, 18, 10], ['dackel', 52, 28, 356]].filter(x => kofDinge()[x[0]])
    .map(([id, x, y, dreh], i) => kofKlemme({ id: String(id), x: Number(x), y: Number(y), dreh: Number(dreh), ebene: i + 1 }));
}
function kofTutorialSlides(){
  const l = kofBeispiel(), n = rosterContestants('kof').length || 6, arten = kofArten(n, kofEinstellungen().laenge), D = /** @type {any} */ (window).KOFFER_DINGE, f = D ? D.koffer.klein.feld : [0, 0, 100, 64];
  /** Die Bilder koennen beim ersten Mal noch laden: dann setzt sie sich selbst ein. @param {'roentgen'|'echt'} modus @param {string} [drauf] */
  const bild = (modus, drauf) => { const id = 'kof-tut-' + modus, url = kofBild(l, modus, 640, f); if (!url) KofRoentgen.laden(l.map(d => d.id)).then(() => { const e = /** @type {HTMLImageElement|null} */ (document.getElementById(id)); if (e) e.src = kofBild(l, modus, 640, f); }); return `<div class="kof-tut-bild"><img id="${id}" src="${url}" alt="">${drauf || ''}</div>`; };
  const titel = (/** @type {string} */ t) => `<div class="tut-big tut-white" style="font-size:2.3rem;">${t}</div>`;
  return [
    `${bild('echt')}<div class="tut-big tut-gold" style="font-size:3rem;">Nicht mein Koffer!</div>
     <div class="tut-sub">Pack fünf Dinge. Auf der Tafel steht, was heute verboten ist.<br>Einpacken darfst du es trotzdem. Nur nicht erwischen lassen.</div>`,
    `${bild('roentgen', l[4] ? `<div class="kof-finger" style="left:${((l[4].x + 16 - f[0]) / f[2] * 100).toFixed(1)}%;top:${((l[4].y - f[1]) / f[3] * 100).toFixed(1)}%;color:#B3261E">${kofAbdruckSvg()}</div>` : '')}${titel('Alle anderen suchen')}
     <div class="tut-sub">Etwas Verbotenes gesehen? <b>Finger drauf.</b><br>Nichts gefunden? <b>Durchwinken.</b> Und wer den Koffer hat, redet sich raus.</div>`,
    `${titel('Dafür gibt es Punkte')}
     <div class="idt-tut-punkte"><b>bis ${KOF_WERT.gross}</b><span>Schmuggel, je mehr sich irren, desto mehr</span><b>bis ${KOF_SAUBER}</b><span>sauberer Koffer, wenn alle Alarm schlagen</span><b>+${KOF_TREFFER}</b><span>Verbotenes gefunden</span><b>+${KOF_RECHT}</b><span>zu Recht durchgewunken</span><b>−${-KOF_FEHLALARM}</b><span>Finger auf etwas Harmlosem</span></div>`,
    ...(arten.includes(2) ? [`<div class="tut-big tut-gold" style="font-size:2.6rem;">Und dann packt jemand mit</div>
     <div class="tut-sub">Später legt dir ein Freund heimlich etwas in den Koffer.<br>Du siehst es zum ersten Mal, wenn es alle sehen.<br>Danach: <b>Wer war das?</b> Triffst du, bekommst du seine Punkte dazu.</div>`] : []),
  ];
}

/* ── Gamemaster-Panel ──────────────────────────────────────────────────── */

/** @param {string} pfx */
function kofGmControlsHtml(pfx){
  const s = kofState, art = kofEingabeArt(), t = s.schritt, p = s.phase, w = `kofWeiter(${s.start})`;
  const gold = (/** @type {string} */ fn, /** @type {string} */ txt) => `<button class="gm-btn gm-gold" onclick="${pfx}${fn}">${txt}</button>`;
  const grau = (/** @type {string} */ fn, /** @type {string} */ txt) => `<button class="gm-btn gm-gray" onclick="${pfx}${fn}">${txt}</button>`;
  if (p === 'done') return tournamentEndButtonHtml(pfx) + gold(`gmShowScreen('kof-setup-screen')`, 'Nochmal') + grau(`gmShowScreen('menu-screen')`, 'Zum Menü');
  const letzter = s.koffer.findIndex((/** @type {KofKoffer} */ k, /** @type {number} */ i) => i > s.nr && !k.weg) < 0, k = kofJetzt();
  /** @type {Record<string,string>} */
  const fin = { erklaerung: 'Handys öffnen: Packen', packen: 'Koffer einsammeln', debatte: 'Stimmen zählen', schredder: s.fin && s.fin.runde < 2 ? 'Nächstes Verbot →' : 'Zur Gepäckausgabe →', griff: 'Griffe zeigen', griffauf: 'Letzte Vorschrift', letzte: 'Zur Siegerehrung' };
  const text = p === 'film' ? 'Film überspringen' : p === 'intro' ? 'Los geht\'s' : p === 'vorschrift' ? 'Handys öffnen: Packen' : p === 'packen' ? 'Koffer einsammeln' : p === 'unterschieben' ? 'Koffer aufs Band' : p === 'stand' ? (s.runde + 1 < s.arten.length ? 'Nächste Runde →' : 'Zum Finale →')
    : p === 'finale' ? fin[t] : p === 'ehrung' ? (s.highlights.length ? 'Beweisfotos zeigen' : 'Endstand') : p === 'schau' ? (s.hl + 1 < s.highlights.length ? 'Nächstes Foto →' : 'Endstand')
    : t === 'rollt' ? 'Röntgen an' : t === 'roentgen' ? 'Koffer öffnen' : t === 'wer' ? 'Auflösen' : t === 'auf' && k && k.gefragt ? '„Wer war das?“' : !letzter ? 'Nächster Koffer →' : s.runde + 1 >= s.arten.length && !s.mitFinale ? 'Zur Siegerehrung' : 'Punktestand';
  let b = gold(w, text);
  if (p !== 'intro') b += s.steht ? `<button class="gm-btn gm-green" onclick="${pfx}kofAnhalten()">▶ Weiterlaufen lassen</button>` : grau('kofAnhalten()', '⏸ Anhalten');
  if (art && s.zeiten[art]) b += grau('kofMehrZeit()', '⏱ +20 Sek.');
  b += grau('kofMusikUmschalten()', '🎵 Musik ' + (KOF_MUSIK.an ? 'aus' : 'an'));
  if (p === 'vorschrift' && s.regeln.length > 1) b += grau('kofAndereVorschrift()', 'Andere Vorschrift');
  if (k && !k.gespielt && t !== 'auf' && t !== 'wer') b += grau(`kofKofferWeg(${s.nr})`, 'Koffer überspringen');
  if (kofUndoStack.can()) b += `<button class="gm-btn gm-orange" onclick="${pfx}kofUndo()">↩ Undo</button>`;
  return b;
}
/** Wer fehlt noch? Mit einem Knopf fuer Handys, die nicht wollen. */
function kofGmFehlt(){
  const s = kofState, art = kofEingabeArt(), f = kofFortschritt(), offen = kofMuss().filter(p => !kofEingabe(p).fertig);
  const knopf = { packen: 'Selbst packen lassen', unter: 'Zufall legt hinein', roentgen: 'Durchwinken lassen', wer: 'Schweigen', debatte: 'Enthält sich', griff: 'Nimmt den eigenen' }[/** @type {string} */ (art)];
  return `<div class="hint-line" style="margin-top:10px;">Fertig: <b>${f.done}/${f.total}</b> · Bei Null zählt auch, was noch nicht abgeschickt ist.</div>`
    + offen.map(p => `<div class="fehlt"><b>${escapeHtml(p.label)}${!onlinePlayerKeys[p.key] ? ' <small>offline?</small>' : ''}</b><button class="gm-btn gm-gray" onclick="opener.kofFuerIhn(${escJsArg(p.uid)})">${knopf}</button></div>`).join('')
    + (s.timeUp ? '<div class="hint-line">Zeit abgelaufen, gleich geht es weiter.</div>' : '');
}
/** Ein Koffer mit Loesung. @param {number} i */
function kofGmKoffer(i){
  const s = kofState, k = /** @type {KofKoffer} */ (s.koffer[i]), jetzt = i === s.nr && s.phase === 'koffer', boese = k.dinge.map((l, j) => kofVerboten(s.vorschrift, l.id) ? j : -1).filter(j => j >= 0);
  return `<div class="fall${jetzt ? ' jetzt' : ''}"><div class="kopf"><span>${i + 1}. ${escapeHtml(kofName(k.wem))}: ${k.weg ? 'übersprungen' : boese.length ? 'schmuggelt' : 'sauber'}${k.unter ? ` (${escapeHtml(kofName(k.unter))} hat hineingelegt)` : ''}</span>${k.weg || k.gespielt || jetzt ? '' : `<button class="gm-btn gm-gray" onclick="opener.kofKofferWeg(${i})">Überspringen</button>`}</div>
    <div class="dinge">${k.dinge.map((l, j) => `<span class="${boese.includes(j) ? 'boese' : ''}">${escapeHtml(kofDingName(l.id))}${j === k.fremd ? ' ⤵' : ''}</span>`).join('')}</div>
    <div class="answer"><span class="text"><b>Zollerklärung</b>${escapeHtml(k.erklaerung)}${k.zensiert ? ' <i>(geschwärzt)</i>' : ''}</span>${k.gespielt ? '' : `<span class="pts"><button class="gm-btn gm-gray" onclick="opener.kofZensieren(${i})">${k.zensiert ? 'Freigeben' : 'Schwärzen'}</button></span>`}</div></div>`;
}
function kofGmHaupt(){
  const s = kofState, k = kofJetzt(), v = s.vorschrift, f = s.fin, p = s.phase, t = s.schritt;
  if (p === 'film') return '<div class="question">Der Film läuft.</div><div class="hint-line">Er erklärt die Regeln und dauert eine Minute. Danach stehen alle Koffer am Band.</div>';
  if (p === 'intro') return `<div class="question">Alle Koffer am Band</div><div class="hint-line">${s.players.length} Leute, ${s.arten.length} ${s.arten.length === 1 ? 'Runde' : 'Runden'}${s.mitFinale ? ' und das Finale' : ''}. Am Handy kann jeder noch seinen Koffer tauschen.</div>`;
  if (p === 'vorschrift') return `<div class="question">Verboten: ${escapeHtml(v.text)}</div><div class="hint-line">${Object.keys(kofDinge()).filter(id => kofVerboten(v, id)).map(kofDingName).map(escapeHtml).join(', ')}</div><div class="hint-line">${kofArt() === 2 ? 'Diesmal packt jeder harmlos, danach legt ihm ein anderer etwas hinein.' : 'Jeder packt fünf Dinge, höchstens eines davon ist verboten.'}</div>`;
  if (p === 'packen' || p === 'unterschieben') return `<div class="question">${p === 'packen' ? `Alle packen. Verboten: ${escapeHtml(v.text)}` : 'Alle legen jemandem etwas in den Koffer'}</div>${kofGmFehlt()}
    <div class="answer-list" style="margin-top:12px;">${p === 'unterschieben' ? s.koffer.map((/** @type {KofKoffer} */ _, /** @type {number} */ i) => kofGmKoffer(i)).join('') : ''}</div>`;
  if (k){
    const e = k.erg, tipp = (/** @type {any} */ x) => !x ? 'nichts' : x.durch ? 'durchgewunken' : (() => { const i = kofWelches(k.dinge, x.x, x.y, 6); return i < 0 ? 'ins Leere' : kofDingName(k.dinge[i].id); })();
    const rest = s.koffer.map((/** @type {KofKoffer} */ _, /** @type {number} */ i) => i).filter((/** @type {number} */ i) => i > s.nr);
    return `<div class="question"><small>Koffer ${s.nr + 1} von ${s.koffer.length} · verboten: ${escapeHtml(v.text)}</small>${escapeHtml(kofName(k.wem))}</div>${kofGmKoffer(s.nr)}
      ${t === 'roentgen' ? kofGmFehlt() : ''}
      ${t === 'wer' ? `<div class="zeile"><span>${escapeHtml(kofName(k.wem))} sagt es laut:</span>${kofDabei().filter(q => q.uid !== k.wem).map(q => `<button class="gm-btn gm-gray" onclick="opener.kofHostWer(${escJsArg(q.uid)})">${escapeHtml(q.label)}</button>`).join('')}</div>` : ''}
      ${e && t !== 'roentgen' ? `<div class="hint-line" style="margin-top:10px;">${e.getaeuscht} von ${e.zaehlt.length} getäuscht, das sind ${e.lohn} Punkte. ${Object.keys(k.tipps).map(u => `${escapeHtml(kofName(u))}: ${escapeHtml(tipp(k.tipps[u]))}`).join(' · ')}</div>` : ''}
      ${rest.length ? `<div class="hint-line" style="margin:16px 0 6px;">Kommt noch (hier aussortieren, bevor es jemand sieht):</div>${rest.map(kofGmKoffer).join('')}` : ''}`;
  }
  if (p === 'stand') return `<div class="question">Punktestand nach Runde ${s.runde + 1}</div><div class="hint-line">Läuft von selbst weiter. „Anhalten“, wenn ihr reden oder Bier holen wollt.</div>`;
  if (p === 'finale'){
    const kopf = { erklaerung: 'Das Finale', packen: 'Alle packen sechs Dinge', debatte: `Verbot ${f ? f.runde + 1 : 1} von 3: alle verhandeln`, schredder: 'Ab in den Schredder', griff: 'Alle greifen geheim zu', griffauf: 'Wer hat was?', letzte: 'Die letzte Vorschrift' }[/** @type {string} */ (t)] || '';
    return `<div class="question">${kopf}${f && f.gewaehlt ? ': ' + escapeHtml(kofRegelText(f.gewaehlt)) : ''}</div>${t === 'debatte' ? `<div class="hint-line">${f.verbote.map((/** @type {any} */ x) => `${escapeHtml(x.text)} (trifft ${kofTrefferzahl(x.id)})`).join(' · ')}</div>` : ''}${kofEingabeArt() ? kofGmFehlt() : ''}
      ${f ? `<div class="answer-list" style="margin-top:12px;">${f.koffer.map((/** @type {any} */ x, /** @type {number} */ i) => `<div class="answer"><span class="text"><b>${escapeHtml(kofName(x.wem))}${Object.keys(f.griffe).length ? ' → ' + (Object.keys(f.griffe).filter(u => f.griffe[u] === i).map(u => escapeHtml(kofName(u))).join(', ') || 'niemand') : ''}</b>${x.dinge.map((/** @type {KofLage} */ l, /** @type {number} */ j) => x.raus.includes(j) ? `<s>${escapeHtml(kofDingName(l.id))}</s>` : escapeHtml(kofDingName(l.id))).join(', ') || 'leer'}</span></div>`).join('')}</div>` : ''}`;
  }
  if (p === 'ehrung' || p === 'schau') return `<div class="question">${p === 'ehrung' ? 'Siegerehrung' : escapeHtml((s.highlights[s.hl] || {}).titel || '')}</div><div class="hint-line">Läuft von selbst bis zum Endstand.</div><div class="answer-list">${s.highlights.map((/** @type {any} */ h, /** @type {number} */ i) => `<div class="answer"${p === 'schau' && i === s.hl ? ' style="outline:2px solid #FFD23F;"' : ''}><span class="text"><b>${escapeHtml(h.titel)}</b>${escapeHtml(h.text)}</span></div>`).join('')}</div>`;
  return `<div class="question">Spielende</div>${s.bericht ? `<div class="hint-line">${escapeHtml(s.bericht)}</div>` : ''}`;
}
function updateGamemasterKof(){
  const s = kofState, ende = ['ehrung', 'schau', 'done'].includes(s.phase);
  /** @type {Record<string,string>} */
  const phasen = { film: 'Film', intro: 'Am Band', vorschrift: 'Vorschrift', packen: 'Packen', unterschieben: 'Unterschieben', koffer: `Koffer ${s.nr + 1}/${s.koffer.length}`, stand: 'Punktestand', finale: 'Finale', ehrung: 'Siegerehrung', schau: 'Beweisfotos', done: 'Spielende' };
  const gmHtml = `<!DOCTYPE html>
<html><head><meta charset="UTF-8">
<meta name="color-scheme" content="dark">
<link href="${FONT_BASE}inter_bebas-neue-015060.css" rel="stylesheet">
<style>${GM_SHARED_CSS}
  .question small{display:block;font-size:.8rem;font-weight:600;opacity:.75;}
  .answer .text b{display:block;font-size:.78rem;opacity:.8;} .answer s{opacity:.6;}
  .answer .pts .gm-btn,.zeile .gm-btn,.kopf .gm-btn,.money .gm-btn,.fehlt .gm-btn{padding:8px 12px;min-height:36px;font-size:.78rem;}
  .fall{padding:8px 0;border-top:1px solid rgba(128,128,128,.35);font-size:.86rem;} .fall.jetzt{border:none;font-size:1rem;} .fall .answer{margin-bottom:0;padding:7px 10px;}
  .dinge{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 7px;} .dinge span{padding:3px 9px;border-radius:5px;background:rgba(128,128,128,.22);} .dinge .boese{background:#A3231C;color:#fff !important;font-weight:700;}
  .kopf,.zeile,.money,.fehlt{display:flex;align-items:center;gap:10px;} .kopf{justify-content:space-between;margin-bottom:6px;font-weight:600;} .zeile{flex-wrap:wrap;margin-top:8px;font-size:.85rem;}
  .fehlt{margin-bottom:6px;justify-content:space-between;font-size:.88rem;}
  .money{font-size:.88rem;margin-bottom:5px;} .money span{flex:1;} .money strong{color:#FFD23F;} .money.aus span{opacity:.6;} .warnt{color:#FF9A8A;font-weight:700;}
</style></head><body>
  ${gmHeaderHtml('Gamemaster', `Nicht mein Koffer! · ${phasen[s.phase]}${ende || ['intro', 'film', 'finale'].includes(s.phase) ? '' : ` · Runde ${s.runde + 1}/${s.arten.length}`}${s.steht ? ' · angehalten' : ''}`)}
  <div class="gm-body">
  <div class="gm-main">${s.hinweis ? `<div class="hint-line warnt">${escapeHtml(s.hinweis)}</div>` : ''}${hostMit() ? hostMitHaupt('kof') : kofGmHaupt()}</div>
  <div class="gm-side">
  <div class="panel">
    <div class="panel-head"><span>🏆 Wertung</span></div>
    ${[...s.players].sort((a, b) => b.score - a.score).map(p => `<div class="money${s.pause[p.uid] ? ' aus' : ''}"><span>${escapeHtml(p.label)}</span><strong>${p.score}</strong>${ende ? '' : `<button class="gm-btn gm-gray" onclick="opener.kofPause(${escJsArg(p.uid)})">${s.pause[p.uid] ? 'Wieder dabei' : 'Pause'}</button>`}</div>`).join('')}
    ${ende ? '' : '<div class="hint-line">Pause: hält ab sofort niemanden auf und fehlt ab dem nächsten Packen.</div>'}
  </div>
  ${gmNotesPanelHtml()}
  </div>
  </div>
  <div class="gm-actions">${kofGmControlsHtml('opener.')}</div>
</body></html>`;
  commitGamemasterHtml(gmHtml);
}
/* Der Bildschirm kann auf vielen Wegen verschwinden (Beenden, Menue, Turnierstand, andere Show), und nach dem Endstand
   ist kofState.active schon aus. Deshalb haengt das Verstummen am Bildschirm selbst; die Uhr wartet von allein. */
(() => { const el = document.getElementById('kof-screen'); if (el) new MutationObserver(() => { if (!screenActive('kof-screen')) kofStimmeAus(); }).observe(el, { attributes: true, attributeFilter: ['class'] }); })();
