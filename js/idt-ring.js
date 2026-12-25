// @ts-check
/* ═══ IDENTITAETER: DAS FINALE „DER RINGTAUSCH" ═════════════════════════════
   Alle Ausweise sind eingesammelt und falsch wieder ausgeteilt. Jeder beantwortet dieselbe Frage
   als die Person auf seinem Ausweis, danach ordnet jeder am Handy zu: Wer steckt in wem?
   Aufgeloest wird als Kettenreaktion - unter Annas Maske steckt Bert, also: wer war dann Bert?

   Warum so (gerechnet mit tools/shots/idt.js ringzahlen, je 5.000 Abende):
   - Ein langer Ring statt vieler Zweiertausche (idtRingVerteilen): die Kette soll laufen, und in
     einem Zweiertausch verraet jede Karte die andere.
   - In der Haelfte der Abende hat einer seinen eigenen Ausweis, zu dritt in 60 %. Das ist nicht nur
     der Gag am Schluss: ohne diese Moeglichkeit wuesste zu dritt jeder allein aus seinem eigenen
     Ausweis alles. So bleiben ihm genau zwei gleich wahrscheinliche Lagen.
     Verworfen: Wiederholungen aus den Runden davor vermeiden - wer mitgezaehlt hat, koennte sie ausschliessen.
   - Punkte bringt eine Karte ihrem Schreiber nur, wenn jemand sie dem Menschen auf dem Ausweis
     wirklich zutraut („das IST Anna"). Verworfen: Punkte fuer jeden falschen Tipp - dann waere
     Unsinn die beste Faelschung, denn den ordnet auch niemand richtig zu. Die Regel gilt ebenso fuer
     den, der sich selbst hatte: sein Handy muss nichts Besonderes sagen, und keiner hat etwas zu verbergen.
   - Der Punktestand steht im Finale still (idtPunkteZeigen). Gerechnet ist beim Aufloesen sofort
     alles, sonst haenge der Sieg an einem Neuladen mitten in der Kette.
   - data-spiel kennt nur die Schritte der Kette, die schon laufen, und die Handys erfahren jeden
     Schritt erst, wenn ihn die Leinwand gezeigt hat (idtRingGezeigt).
   ════════════════════════════════════════════════════════════════════════ */

/** Takt der Aufloesung je Schritt in Sekunden, dieselbe Tafel wie am Beamer und in styles.css (.r-aufloesung). */
const IDT_RING_TAFEL = { maske: 1.2, name: 2, treffer: 2.8, schwenk: 3.6 };
const IDT_RING_TAKT = 4.6;
const IDT_RING_SCHLUSS = 1.2;     // so viel laenger steht der letzte Schritt eines Rings
const IDT_RING_VORLAUF = 2.2;     // ohne Aufnahme: kurz Luft, bis der erste Faden gezogen wird
const IDT_RING_AUSWEIS = 5;       // ohne Aufnahme: so spaet kommt der Ausweis aufs Handy, dann ist der erste Satz gelesen

/** glaubt: wie viele die Karte dem Menschen auf dem Ausweis selbst zutrauten.
 *  @typedef {{als:string,von:string,text:string,zensiert:boolean}} IdtRingKarte */
/** @typedef {{als:string,war:string,ring:number,treffer:number,von:number,glaubt:number,karte:number}} IdtRingSchritt */

/* ── Regeln als reine Rechnung ─────────────────────────────────────────── */

/** Punkte je enttarnter Karte und je Leichtglaeubigem. Zu dritt und zu viert gibt es nur zwei oder drei
 *  Karten, dort zaehlt jede mehr: sonst koennte das Finale den Abend nicht mehr drehen. @param {number} n */
function idtRingWert(n){ return n <= 3 ? 6 : n === 4 ? 4 : 3; }
/** Wer bekommt welchen Ausweis? @param {string[]} uids @returns {Record<string,string>} Schreiber → Ausweis */
function idtRingVerteilen(uids){
  const l = shuffled(uids), n = l.length, selbst = Math.random() < (n <= 3 ? .6 : .5) ? 1 : 0, m = n - selbst;
  /** @type {Record<string,string>} */ const als = {};
  const ring = (/** @type {string[]} */ r) => r.forEach((u, i) => { als[u] = r[(i + 1) % r.length]; });
  if (selbst) als[l[m]] = l[m];
  // Ab sechs Leuten manchmal zwei Ringe: keiner darf sich darauf verlassen, dass alles zusammenhaengt.
  const a = m >= 6 && Math.random() < .35 ? 3 + Math.floor(Math.random() * (m - 5)) : 0;
  if (a) ring(l.slice(0, a));
  ring(l.slice(a, m));
  return als;
}
/** Kette und Punkte. Kleine Ringe zuerst, der eigene Ausweis zuletzt. Gedreht wird jeder Ring so, dass die am
 *  besten versteckte Karte als vorletzte kommt - die letzte kann sich dann jeder denken.
 *  @param {IdtRingKarte[]} karten @param {Record<string,Record<number,string>>} tipps wer raten konnte: Kartennummer → Name
 *  @param {number} wert @returns {{kette:IdtRingSchritt[],punkte:{uid:string,plus:number}[]}} */
function idtRingWerten(karten, tipps, wert){
  /** @type {Record<string,number>} */ const plus = {};
  const mehr = (/** @type {string} */ u, /** @type {number} */ p) => { if (p) plus[u] = (plus[u] || 0) + p; };
  const alle = karten.map((k, i) => {
    const rater = Object.keys(tipps).filter(u => u !== k.von), stumm = k.zensiert || k.text === IDT_SCHWEIGEN;   // fuer Schweigen gibt es nichts
    const treffer = rater.filter(u => tipps[u][i] === k.von), glaubt = stumm ? 0 : rater.filter(u => tipps[u][i] === k.als).length;
    treffer.forEach(u => mehr(u, wert)); mehr(k.von, glaubt * wert);
    return { als: k.als, war: k.von, ring: 0, treffer: treffer.length, von: rater.length, glaubt, karte: i };
  });
  /** @type {IdtRingSchritt[][]} */ const ringe = [];
  const offen = new Set(alle);
  alle.forEach(start => {
    if (!offen.has(start)) return;
    const r = [];
    for (let x = /** @type {IdtRingSchritt|undefined} */ (start); x && offen.has(x); ){ r.push(x); offen.delete(x); const war = x.war; x = alle.find(y => y.als === war); }
    const schwer = r.indexOf([...r].sort((a, b) => a.treffer - b.treffer)[0]), ab = (schwer + 2) % r.length;
    ringe.push(r.slice(ab).concat(r.slice(0, ab)));
  });
  ringe.sort((a, b) => Number(a.length === 1) - Number(b.length === 1) || a.length - b.length);
  return { kette: ringe.flatMap((r, i) => r.map(x => ({ ...x, ring: i }))), punkte: Object.keys(plus).map(uid => ({ uid, plus: plus[uid] })) };
}

/* ── Ablauf ────────────────────────────────────────────────────────────────
   Schritte (idtState.schritt): erklaerung → schreiben → sichtung → tafel → zuordnen → aufloesung.
   Die Sichtung sieht nur der Host: er kann eine Aussage sperren, bevor sie jemand liest. Fuer die
   Leinwand ist sie noch „schreiben", nur dass alle fertig sind. */

/** @param {string} schritt */
function idtRingIn(schritt){ return idtState.phase === 'ring' && idtState.schritt === schritt; }
function idtRingAktive(){ return idtState.players.filter((/** @type {IdtSpieler} */ p) => !idtState.pause[p.uid]).map((/** @type {IdtSpieler} */ p) => p.uid); }
/** Kommt nach dieser Runde das Finale? */
function idtRingFolgt(){ return !!idtState.mitFinale && idtState.runde + 1 >= idtState.runden; }
/** Alle Knoepfe des Finales geben klick mit: nach einem Schritt steht an derselben Stelle gleich der naechste Goldknopf,
 *  ein Doppelklick sammelte sonst leere Handys ein. @param {boolean} [klick] */
function idtRingAuf(klick){
  const s = idtState;
  if (s.phase !== 'stand' || !idtRingFolgt() || (klick && idtZuFrueh(s.start))) return;
  const da = idtRingAktive();
  if (da.length < IDT_MIN) { alert('Es machen zu viele Pause: für den Ringtausch braucht es mindestens drei. Sonst geht es auch ohne Finale zur Siegerehrung.'); return; }
  idtUndoStack.save();
  s.vorher = Object.fromEntries(s.players.map((/** @type {IdtSpieler} */ p) => [p.uid, p.score]));
  idtRingAusteilen(da);
  idtPhase('ring', 'erklaerung');
}
/** @param {string[]} da */
function idtRingAusteilen(da){
  const s = idtState, als = idtRingVerteilen(da);
  s.dabei = da;
  s.ring = { frage: s.ring ? s.ring.frage : s.ringFragen[s.ringPos++ % s.ringFragen.length],
    karten: shuffled(da).map(u => ({ als: als[u], von: u, text: '', zensiert: false })), namen: da,
    nr: -1, seit: 0, kette: [], punkte: [], jetzt: -1, kettenStart: 0, weiter: 0, fertig: false, hostFuer: '' };
  s.round = nextRoundId(s.round); s.eingaben = {}; s.hostEin = {};
}
/** Ohne Ringtausch weiter, wenn es spaet geworden ist. @param {boolean} [klick] */
function idtOhneFinale(klick){ if (idtState.phase === 'stand' && idtRingFolgt() && !(klick && idtZuFrueh(idtState.start))) idtEhrungAuf(); }
/** Vor dem Schreiben eine neue Frage, danach auch noch: Entwuerfe auf den Handys bleiben stehen. */
function idtRingAndereFrage(){
  const s = idtState;
  if (!idtRingIn('erklaerung') && !idtRingIn('schreiben')) return;
  s.ring.frage = s.ringFragen[s.ringPos++ % s.ringFragen.length];
  if (idtRingIn('schreiben')) idtAuftragNeu();
  idtRender();
}
/** @param {boolean} [klick] */
function idtRingSchreiben(klick){
  if (!idtRingIn('erklaerung') || (klick && idtZuFrueh(idtState.start))) return;
  idtUndoStack.save();
  idtPhase('ring', 'schreiben');
}
/** @param {boolean} [klick] */
function idtRingSammeln(klick){
  const s = idtState;
  if (!idtRingIn('schreiben') || (klick && idtZuFrueh(s.start))) return;
  idtUndoStack.save();
  s.ring.karten.forEach((/** @type {IdtRingKarte} */ k) => { const p = idtByUid(k.von); k.text = (p && idtEingabe(p).texte.ring) || IDT_SCHWEIGEN; });
  idtPhase('ring', 'sichtung');
}
/** @param {number} nr erste Aussage, oder -1 fuer alle auf einmal @param {boolean} [klick] vom Knopf */
function idtRingVorlesen(nr, klick){
  const s = idtState;
  if (!idtRingIn('sichtung') || (klick && idtZuFrueh(s.start))) return;   // gerade von selbst eingesammelt: der Druck galt noch „Einsammeln"
  idtUndoStack.save();
  s.ring.nr = nr; s.ring.seit = Date.now();
  idtPhase('ring', 'tafel');
}
/** Naechste Aussage oder alle. Die Nummer kommt aus dem Knopf. @param {number} nr @param {boolean} [klick] */
function idtRingKarte(nr, klick){
  const s = idtState, r = s.ring;
  if (!idtRingIn('tafel') || r.nr < 0 || (nr !== -1 && (nr !== r.nr + 1 || nr >= r.karten.length)) || (klick && idtZuFrueh(r.seit))) return;
  idtUndoStack.save();
  r.nr = nr; r.seit = Date.now();
  idtRender();
  if (!idt3dLaeuft()) SFX.tick();
}
/** @param {boolean} [klick] */
function idtRingZuordnen(klick){
  const s = idtState;
  if (!idtRingIn('tafel') || (klick && idtZuFrueh(s.ring.seit))) return;
  idtUndoStack.save();
  s.ring.nr = -1; s.ring.hostFuer = '';
  idtPhase('ring', 'zuordnen');
}
/** @param {boolean} [klick] */
function idtRingAufloesen(klick){
  const s = idtState, r = s.ring;
  if (!idtRingIn('zuordnen') || (klick && idtZuFrueh(s.start))) return;
  idtUndoStack.save();
  /** @type {Record<string,Record<number,string>>} */ const tipps = {};
  idtDabei().forEach(p => { const w = idtRingPaare(p); if (!s.pause[p.uid] || Object.keys(w).length) tipps[p.uid] = w; });
  Object.assign(r, idtRingWerten(r.karten, tipps, idtRingWert(r.karten.length)), { tipps, jetzt: -1, kettenStart: 0, fertig: false });
  r.punkte.forEach((/** @type {{uid:string,plus:number}} */ x) => { const p = idtByUid(x.uid); if (p) p.score += x.plus; });
  idtPhase('ring', 'aufloesung');
  r.weiter = Date.now() + (s.ansage ? Math.max(IDT_RING_VORLAUF, s.ansage.dauer) : IDT_RING_VORLAUF) * 1000;
  idtRingUhr();
}
/** Schliesst sich mit diesem Schritt ein Ring? @param {number} j */
function idtRingEnde(j){ const k = idtState.ring.kette; return !k[j + 1] || k[j + 1].ring !== k[j].ring; }
/** Die Kette laeuft von selbst: Ergebnis aufs Handy, dann der naechste Schritt. Haengt an festen Zeiten,
 *  damit ein Neuladen oder ein kurz weggeschalteter Bildschirm sie nur aufhaelt und nicht verstellt. */
function idtRingUhr(){
  const s = idtState, r = s.ring;
  if (!s.active || !idtRingIn('aufloesung') || r.fertig || !screenActive('idt-screen')) return;
  idtTimerWeg();
  const nach = (/** @type {number} */ wann, /** @type {() => void} */ tun) => idtSpaeter(Math.max(0, wann - Date.now()) / 1000, tun);
  if (r.jetzt >= 0 && !idtRingFertigGezeigt()){
    const ab = (/** @type {number} */ sek) => r.kettenStart + sek * 1000, x = r.kette[r.jetzt];
    nach(ab(IDT_RING_TAFEL.treffer), idtRingHandys);
    if (!idt3dLaeuft()){                    // die 3D-Buehne bringt ihren eigenen Ton mit
      if (Date.now() < ab(IDT_RING_TAFEL.maske)) nach(ab(IDT_RING_TAFEL.maske), () => SFX.point());
      nach(ab(IDT_RING_TAFEL.treffer), () => { if (x.treffer * 2 > x.von) SFX.correct(); else SFX.tick(); });
    }
  }
  const j = r.jetzt + 1;
  nach(Math.max(r.weiter, Date.now() + 300), () => idtRingSchritt(j));
}
/** @param {number} j Nummer des Schritts, eine hinter dem letzten = der ganze Ring @param {boolean} [klick] */
function idtRingSchritt(j, klick){
  const s = idtState, r = s.ring;
  if (!idtRingIn('aufloesung') || r.fertig || j !== r.jetzt + 1 || (klick && idtZuFrueh(Math.max(s.start, r.kettenStart)))) return;
  idtTimerWeg(); idtStimmeAus();
  s.ansage = null;                          // er hat am Faden gezogen, jetzt gehoert die Buehne der Kette
  r.seit = Date.now();
  if (j >= r.kette.length) r.fertig = true;
  else { r.jetzt = j; r.kettenStart = r.seit; r.weiter = r.seit + (IDT_RING_TAKT + (idtRingEnde(j) ? IDT_RING_SCHLUSS : 0)) * 1000; }
  idtRender();
  idtRingHandys();                          // vorgesprungen: der Schritt davor ist jetzt gezeigt
  idtRingUhr();
}
/** @param {boolean} [klick] */
function idtRingEhrung(klick){ if (idtRingIn('aufloesung') && idtState.ring.fertig && !(klick && idtZuFrueh(idtState.ring.seit))) idtEhrungAuf(); }
/** Aussage sperren oder freigeben, solange sie noch nicht aufgeloest ist. @param {number} i */
function idtRingZensieren(i){
  const s = idtState, k = s.phase === 'ring' && s.ring.karten[i];
  if (!k || !['sichtung', 'tafel', 'zuordnen'].includes(s.schritt)) return;
  k.zensiert = !k.zensiert;
  if (idtRingIn('zuordnen')) idtAuftragNeu();
  idtRender();
}
/** Pause gedrueckt, bevor jemand schreibt: noch einmal austeilen, sonst stuende eine leere Karte an der Wand. */
function idtRingPause(){
  const da = idtRingAktive();
  if (!idtRingIn('erklaerung') || da.length < IDT_MIN) return;
  idtRingAusteilen(da);
  idtRingHandysAuf();
}

/* ── Eingaben ──────────────────────────────────────────────────────────── */

/** Was hat dieser Spieler zugeordnet? Kartennummer → Schreiber. Der Host schlaegt das Handy, jeder Name gilt
 *  einmal, die eigene Karte und der eigene Name zaehlen nicht mit: die Datenbank ist offen.
 *  @param {IdtSpieler} p @returns {Record<number,string>} */
function idtRingPaare(p){
  const s = idtState, r = s.ring, e = (p.key && s.eingaben[p.key]) || {}, h = s.hostEin[p.uid] || {};
  /** @type {Record<number,string>} */ const w = {};
  const vergeben = new Set([p.uid]);
  [h.paare, e.paare].forEach(q => {
    if (!q || typeof q !== 'object') return;
    r.karten.forEach((/** @type {IdtRingKarte} */ k, /** @type {number} */ i) => {
      const n = q['k' + i], u = Number.isInteger(n) ? r.namen[n] : undefined;
      if (k.von === p.uid || w[i] !== undefined || !u || vergeben.has(u)) return;
      w[i] = u; vergeben.add(u);
    });
  });
  return w;
}
/** @param {string} uid Feld im GM-Panel auf- oder zuklappen */
function idtRingHostFuer(uid){
  if (!idtRingIn('zuordnen')) return;
  idtState.ring.hostFuer = idtState.ring.hostFuer === uid ? '' : uid;
  updateGamemaster();
}
/** Jemand sagt es dem Host an. @param {string} uid @param {number} karte @param {number} name Stelle in ring.namen, -1 = leeren */
function idtRingHostTipp(uid, karte, name){
  const s = idtState, p = idtByUid(uid);
  if (!idtRingIn('zuordnen') || !p || !s.ring.karten[karte] || s.ring.karten[karte].von === uid) return;
  // Ab jetzt gilt der Host: seine Liste faengt mit dem an, was vom Handy da ist, sonst vermischen sich zwei Haelften.
  const h = s.hostEin[uid] = s.hostEin[uid] || {};
  if (!h.paare) h.paare = Object.fromEntries(Object.entries(idtRingPaare(p)).map(([i, u]) => ['k' + i, s.ring.namen.indexOf(u)]));
  const alt = h.paare['k' + karte], wo = Object.keys(h.paare).find(k => h.paare[k] === name);
  if (name >= 0 && wo && wo !== 'k' + karte) { if (Number.isInteger(alt)) h.paare[wo] = alt; else delete h.paare[wo]; }   // Umhaengen tauscht, wie am Handy
  if (name >= 0) h.paare['k' + karte] = name; else delete h.paare['k' + karte];
  idtEingabeGeaendert();
}

/* ── Handys ────────────────────────────────────────────────────────────────
   Der Kanal bleibt das ganze Finale offen, auch waehrend vorgelesen wird: sonst faellt das Handy in
   die Pause und jeder fragt sich, ob er noch dabei ist. */

/** Wie viele Schritte der Kette hat die Leinwand schon ganz gezeigt? */
function idtRingGezeigt(){ const r = idtState.ring; return r.fertig ? r.kette.length : Math.max(0, r.jetzt) + (idtRingFertigGezeigt() ? 1 : 0); }
function idtRingFertigGezeigt(){ const r = idtState.ring; return r.jetzt >= 0 && Date.now() >= r.kettenStart + IDT_RING_TAFEL.treffer * 1000 - 30; }
/** Der Ausweis kommt erst aufs Handy, wenn die Leinwand davon erzaehlt hat. */
function idtRingAusweisDa(){ const s = idtState; return !idtRingIn('erklaerung') || Date.now() >= s.start + idtRingAusweisNach() * 1000 - 30; }
function idtRingAusweisNach(){ const a = idtState.ansage; return a ? a.dauer * .3 : IDT_RING_AUSWEIS; }
/** Was jedes Handy im Finale wissen darf. @returns {Record<string,any>} */
function idtRingAuftraege(){
  const s = idtState, r = s.ring, art = s.schritt;
  /** @type {Record<string,any>} */ const l = {};
  if (!idtRingAusweisDa()) return l;
  idtDabei().forEach(p => {
    const eigen = r.karten.findIndex((/** @type {IdtRingKarte} */ k) => k.von === p.uid), k = r.karten[eigen];
    if (!k || !p.key) return;
    const selbst = k.als === p.uid, ziel = idtPerson(k.als);
    if (art === 'erklaerung') l[p.key] = { round: s.round, art: 'ringausweis', ziel, selbst };
    else if (art === 'schreiben') l[p.key] = { round: s.round, art: 'antworten', max: IDT_MAX_ANTWORT, aufgaben: [{ id: 'ring', rolle: selbst ? 'echt' : 'falsch', ziel, frager: { name: 'Alle', avatar: '', color: '' }, frage: r.frage, wort: '', ring: true }] };
    else if (art === 'zuordnen') l[p.key] = { round: s.round, art: 'ringzuordnen', frage: r.frage, eigen: [eigen, r.namen.indexOf(p.uid)], namen: r.namen.map(idtPerson),
      karten: r.karten.map((/** @type {IdtRingKarte} */ x) => ({ als: idtPerson(x.als), text: idtRingText(x) })) };
    else if (art === 'aufloesung') l[p.key] = { round: s.round, art: 'ringkette', ergebnis: idtRingErgebnis(p.uid) };
    else l[p.key] = { round: s.round, art: 'ringpause', ziel, selbst };
  });
  return l;
}
/** Nur was die Leinwand schon gezeigt hat. @param {string} uid */
function idtRingErgebnis(uid){
  const r = idtState.ring, meine = r.tipps[uid] || {}, wert = idtRingWert(r.karten.length);
  const schritte = r.kette.slice(0, idtRingGezeigt()).map((/** @type {IdtRingSchritt} */ x) => {
    const eigen = x.war === uid, tipp = meine[x.karte], ok = !eigen && tipp === x.war;
    return { als: idtPerson(x.als), war: idtPerson(x.war), selbst: x.als === x.war, eigen, tipp: tipp && !ok ? idtName(tipp) : '', richtig: ok, glaubt: eigen ? x.glaubt : 0, plus: eigen ? x.glaubt * wert : ok ? wert : 0 };
  });
  return { schritte, von: r.karten.length - 1, richtig: schritte.filter((/** @type {any} */ x) => x.richtig).length, plus: schritte.reduce((/** @type {number} */ n, /** @type {any} */ x) => n + x.plus, 0), fertig: schritte.length === r.karten.length };
}
/** Kopf und Auftraege auf den Stand bringen, Eingaben bleiben. */
function idtRingHandys(){
  const ref = idtState.phase === 'ring' && idtKanal.open();
  if (ref) ref.update({ kopf: idtKopf(), auftrag: idtRingAuftraege() }).catch(() => {});
}
/** Finale beginnt oder es wird neu ausgeteilt: alles frisch, der Ausweis folgt. */
function idtRingHandysAuf(){
  const ref = idtKanal.open();
  idtKanal.detach();
  if (ref) ref.set({ kopf: idtKopf(), auftrag: idtRingAuftraege(), answers: null }).catch(() => {});
  if (!idtRingAusweisDa()) idtSpaeter(Math.max(0, idtState.start + idtRingAusweisNach() * 1000 - Date.now()) / 1000, idtRingHandys);
}

/* ── Beamer ────────────────────────────────────────────────────────────── */

/** @param {IdtRingKarte} k */
function idtRingText(k){ return k.zensiert ? IDT_ZENSIERT : k.text; }
/** Teil von data-spiel. Haengt im Beamerfenster und waere dort nachzulesen: nie, wer schreibt, und von der
 *  Kette nur, was schon laeuft. */
function idtRingFuer3d(){
  const s = idtState, r = s.ring, auf = s.schritt === 'aufloesung', offen = ['tafel', 'zuordnen', 'aufloesung'].includes(s.schritt), t = s.schritt === 'zuordnen' ? idtFortschritt() : { done: 0, total: 0 };
  return { schritt: s.schritt === 'sichtung' ? 'schreiben' : s.schritt, frage: r.frage,
    karten: offen ? r.karten.map((/** @type {IdtRingKarte} */ k) => ({ als: k.als, text: idtRingText(k) })) : [],
    nr: s.schritt === 'tafel' ? r.nr : -1, getippt: t.done, tipper: t.total,
    kette: auf ? r.kette.slice(0, r.jetzt + 1).map((/** @type {IdtRingSchritt} */ x) => ({ als: x.als, war: x.war, ring: x.ring, treffer: x.treffer, von: x.von, glaubt: x.glaubt })) : null,
    jetzt: auf ? r.jetzt : -1, kettenStart: auf ? r.kettenStart : 0, fertig: auf && r.fertig };
}
/** Beginn des Bilds, das gerade steht: danach richten sich die Animationen (--ab). */
function idtRingBildStart(){ const s = idtState, r = s.ring; return (s.schritt === 'tafel' || (s.schritt === 'aufloesung' && r.jetzt >= 0)) ? r.seit : s.start; }

const IDT_RING_SCHREIBTAFEL = 'Schreibt als die Person auf eurem Ausweis';
/** Ein Ausweis von hinten: hier steht nie ein Name. */
const IDT_AUSWEIS = '<i class="idt-ausweis"><b></b><u></u><u></u></i>';
/** @param {string} klein @param {string} frage */
function idtRingFrageHtml(klein, frage){ return `<div class="idt-ringfrage ${idtLaenge(frage)}"><span>${klein}</span><q>${escapeHtml(frage)}</q></div>`; }
/** @param {string} uid */
function idtAngeblich(uid){ return `Angeblich ${escapeHtml(idtName(uid))}`; }
/** Name mit Genitiv: Annas, Hugos, aber Hans’. @param {string} uid */
function idtWessen(uid){ const n = idtName(uid); return n + (/[sßxzSXZ]$/.test(n) ? '’' : 's'); }

/** Schriftgroesse einer Karte an der Wand, in cqh: so gross, wie der Text in seinem Kasten eben geht. Zwei Zeilen Karten
 *  haben fast dreimal so viel Platz wie fuenf, mit festen Stufen lief das eine ueber oder das andere war winzig.
 *  @param {string} t @param {number} z Zeilen @returns {number} */
function idtRingSchrift(t, z){
  const hoch = (70.5 - 1.2 * (z - 1)) / z - .8 - 1.2 * Math.max(2.3, Math.min(4, 12 / z)), breit = 84 - Math.min(21, 41 / z);
  let f = z < 3 ? 7 : 5.4;
  // .525: mittlere Zeichenbreite der Lesefamilien, +3: Verschnitt am Zeilenende
  while (f > 2.4 && Math.ceil((t.length + 3) * .525 * f / breit) * 1.17 * f > hoch) f -= .1;
  return Math.round(f * 10) / 10;
}
function idtRingHtml(){
  const s = idtState, r = s.ring, n = r.karten.length, wert = idtRingWert(n);
  if (s.schritt === 'erklaerung') return idtTitelHtml('Das Finale', 'Der Ringtausch', '')
    + `<ol class="idt-ablauf">${['Alle Ausweise wurden eingesammelt und <b>falsch wieder ausgeteilt</b>. Wer ihr jetzt seid, steht auf eurem Handy.', 'Alle beantworten <b>dieselbe Frage</b>, jeder als die Person auf seinem Ausweis.',
      'Dann ordnet jeder zu: <b>Wer steckt in wem?</b> Jeder Name geht nur einmal.', `<b>+${wert}</b> für jeden, den du enttarnst. <b>+${wert}</b> für jeden, der dir deinen Ausweis glaubt.`].map((t, i) => `<li style="--t:${[1, 7, 12, 17][i]}s"><span>${t}</span></li>`).join('')}</ol>`
    + `<div class="idt-austeilen">${idtReiheHtml(p => r.namen.includes(p.uid) ? '' : 'weg')}<div class="idt-stapel" style="--n:${n}">${r.namen.map((/** @type {string} */ _, /** @type {number} */ i) => `<span style="--i:${i}">${IDT_AUSWEIS}</span>`).join('')}</div></div>`;
  if (s.schritt === 'schreiben' || s.schritt === 'sichtung') return idtRingFrageHtml(IDT_RING_SCHREIBTAFEL, r.frage) + idtReiheHtml(p => 'wartet' + (r.namen.includes(p.uid) ? '' : ' weg') + (s.schritt === 'sichtung' ? ' da' : ''))
    + `<div class="idt-zaehler" id="idt-zaehler">${s.schritt === 'sichtung' ? 'Alle Aussagen sind da' : ''}</div>`;
  if (s.schritt === 'tafel' && r.nr >= 0){
    const k = r.karten[r.nr], p = idtByUid(k.als), t = idtRingText(k);
    return idtRingFrageHtml('Alle hatten dieselbe Frage', r.frage) + `<div class="idt-aussage"><div class="idt-wer-angeblich">${p ? idtFigurSvg(p.figur, { id: 'ra' }) : ''}</div>
      <div class="idt-blatt"><span>${idtAngeblich(k.als)}</span><p class="${idtLaenge(t)}">${escapeHtml(t)}</p></div></div><div class="idt-ringfuss"><span>Aussage ${r.nr + 1} von ${n}</span></div>`;
  }
  if (s.schritt === 'aufloesung') return idtRingKetteHtml();
  const zeilen = n <= 4 ? 2 : Math.ceil(n / 2);
  return idtRingFrageHtml(s.schritt === 'zuordnen' ? 'Wer steckt in wem? Ordnet zu auf euren Handys' : 'Alle hatten dieselbe Frage', r.frage)
    + `<div class="idt-aussagen${n % 2 ? ' ungerade' : ''}" style="--z:${zeilen}">${r.karten.map((/** @type {IdtRingKarte} */ k, /** @type {number} */ i) => { const t = idtRingText(k); return `<div style="--i:${i};--f:${idtRingSchrift(t, zeilen)}cqh"><i>${idtKopfbild(k.als, 'w' + i)}</i><div><span>${idtAngeblich(k.als)}</span><p>${escapeHtml(t)}</p></div></div>`; }).join('')}</div>`
    + (s.schritt === 'zuordnen' ? '<div class="idt-ringfuss"><span id="idt-zaehler"></span></div>' : '');
}
/** Die Kettenreaktion: links faellt die Maske, rechts die Aussage, unten der rote Faden mit allen, die schon dranhaengen. */
function idtRingKetteHtml(){
  const s = idtState, r = s.ring, n = r.kette.length;
  if (r.jetzt < 0) return idtTitelHtml('Handys weg', 'Wir ziehen am Faden', 'Und dann schauen wir, wer alles dranhängt.') + '<div class="idt-faden lang"></div>' + idtReiheHtml(p => r.namen.includes(p.uid) ? '' : 'weg');
  if (r.fertig) return idtRingGanzHtml();
  const x = r.kette[r.jetzt], k = r.karten[x.karte], t = idtRingText(k), als = idtByUid(x.als), war = idtByUid(x.war), selbst = x.als === x.war, zu = idtRingEnde(r.jetzt);
  const vor = r.jetzt ? r.kette[r.jetzt - 1] : null, folgt = vor && vor.ring === x.ring;
  const kopf = selbst ? 'Und wer ist hier übrig?' : folgt ? `Und wer war dann ${escapeHtml(idtName(x.als))}?` : r.jetzt ? 'Der nächste Ring' : 'Wer steckt in wem?';
  const perle = (/** @type {number} */ i) => {
    const y = r.kette[i], neu = i === r.jetzt + 1;
    if (i > r.jetzt + (zu ? 0 : 1)) return '<div class="leer"></div>';
    const uid = neu ? x.war : y.als;
    return `<div class="${neu ? 'neu' : i === r.jetzt ? 'jetzt' : ''}${y.ring && r.kette[i - 1].ring !== y.ring ? ' ring' : ''}"><i>${idtKopfbild(uid, 'k' + i)}</i><b>${escapeHtml(idtName(uid))}</b></div>`;
  };
  return `<div class="idt-kettentitel"><h2>${kopf}</h2></div>
    <div class="idt-maskenfall${selbst ? ' selbst' : ''}"><div class="idt-figur">${als && war ? idtFigurSvg(war.figur, { maske: als.figur, id: 'rk' }) : ''}</div></div>
    <div class="idt-blatt kette"><span>${idtAngeblich(x.als)}</span><p class="${idtLaenge(t)}">${escapeHtml(t)}</p></div>
    <div class="idt-darunter"><span>${selbst ? 'Du warst einfach du' : `Unter ${escapeHtml(idtWessen(x.als))} Maske steckt`}</span><strong>${escapeHtml(idtName(x.war))}</strong>
      <em>${idtRingTrefferSatz(x)}</em></div>
    <div class="idt-kette" style="--n:${n}">${r.kette.map((/** @type {any} */ _, /** @type {number} */ i) => perle(i)).join('')}${r.kette.map((/** @type {IdtRingSchritt} */ y, /** @type {number} */ i) => { const ab = r.kette.findIndex((/** @type {IdtRingSchritt} */ q) => q.ring === y.ring); return i <= r.jetzt && i > ab && idtRingEnde(i) ? `<s class="${i === r.jetzt ? 'jetzt' : ''}" style="grid-column:${ab + 1}/${i + 2};--l:${i - ab + 1}"></s>` : ''; }).join('')}</div>${zu && !selbst ? '<div class="idt-knoten">Der Ring ist geschlossen</div>' : ''}`;
}
/** @param {IdtRingSchritt} x */
function idtRingTrefferSatz(x){
  const a = !x.treffer ? 'Niemand hat es gewusst' : x.treffer === x.von ? (x.von > 1 ? 'Alle haben es gewusst' : 'Erkannt') : `${x.treffer} von ${x.von} ${x.treffer === 1 ? 'hat' : 'haben'} es gewusst`;
  return a + (x.glaubt && x.als !== x.war ? ` · ${x.glaubt === 1 ? 'einer hielt' : x.glaubt + ' hielten'} es für echt` : '');
}
/** n Winkel, die auf einer Ellipse gleich weit auseinander liegen, im Uhrzeigersinn ab oben. Nach dem Winkel geteilt
 *  draengten sich an den Enden alle uebereinander. @param {number} n @param {number} a @param {number} b */
function idtRingWinkel(n, a, b){
  const W = [], N = 720; let lang = 0; const s = [0];
  for (let i = 1; i <= N; i++){ const p = (i - 1) / N * 2 * Math.PI, q = i / N * 2 * Math.PI; lang += Math.hypot(a * (Math.cos(q) - Math.cos(p)), b * (Math.sin(q) - Math.sin(p))); s.push(lang); }
  // s zaehlt ab rechts, oben liegt ein Dreiviertel weiter
  for (let i = 0, k = 0; i < n; i++){ const ziel = (s[N * 3 / 4] + i / n * lang) % lang; for (k = 0; s[k + 1] < ziel; k++); W.push(k / N * 2 * Math.PI); }
  return W;
}
/** Am Ende das ganze Bild: jeder Ring als geschlossener Faden. */
function idtRingGanzHtml(){
  const r = idtState.ring;
  /** @type {IdtRingSchritt[][]} */ const ringe = [];
  r.kette.forEach((/** @type {IdtRingSchritt} */ x) => { (ringe[x.ring] = ringe[x.ring] || []).push(x); });
  const gross = Math.max(...ringe.map(l => l.length));
  return `<div class="idt-titel"><span>Der Faden führt von jedem zu dem, der in ihm steckte</span><h2>${ringe.length > 1 ? 'Alle enttarnt' : 'Ein einziger Ring'}</h2></div>
    <div class="idt-ringe ${gross > 7 ? 'viele' : ''}" style="grid-template-columns:${ringe.map(l => (l.length === 1 ? .55 : Math.max(1, l.length / 3)) + 'fr').join(' ')}">${ringe.map((l, j) => {
      const breit = (l.length === 1 ? .55 : Math.max(1, l.length / 3)) / ringe.reduce((n, x) => n + (x.length === 1 ? .55 : Math.max(1, x.length / 3)), 0) * 2.4, w0 = idtRingWinkel(l.length * 2, .41 * breit, .36);
      const ort = (/** @type {number} */ i) => [50 + 41 * Math.cos(w0[i * 2]), l.length === 1 ? 50 : 45 + 36 * Math.sin(w0[i * 2])];
      const faden = '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="50" cy="45" rx="41" ry="36"/><ellipse class="d" cx="50" cy="45" rx="41" ry="36"/></svg>';
      const pfeil = (/** @type {number} */ i) => { const w = w0[i * 2 + 1], x = 50 + 41 * Math.cos(w), y = 45 + 36 * Math.sin(w); return `<u style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;rotate:${Math.round(Math.atan2(.36 * Math.cos(w), -.41 * breit * Math.sin(w)) * 180 / Math.PI)}deg"></u>`; };
      return `<div class="r${l.length}">${l.length > 1 ? faden + l.map((_, i) => pfeil(i)).join('') : ''}${l.map((x, i) => { const [a, b] = ort(i); return `<div style="left:${a.toFixed(1)}%;top:${b.toFixed(1)}%;--i:${i}"><i>${idtKopfbild(x.als, 'g' + j + '_' + i)}</i><b>${escapeHtml(idtName(x.als))}</b>${l.length === 1 ? '<small>war einfach echt</small>' : ''}</div>`; }).join('')}</div>`; }).join('')}</div>`;
}

/* ── Gamemaster-Panel ──────────────────────────────────────────────────── */

/** @param {(fn:string,t:string) => string} gold @param {(fn:string,t:string) => string} grau */
function idtRingKnoepfe(gold, grau){
  const s = idtState, r = s.ring, n = r.karten.length;
  if (s.schritt === 'erklaerung') return gold('idtRingSchreiben(true)', 'Handys öffnen: Schreiben') + grau('idtRingAndereFrage()', 'Andere Frage');
  if (s.schritt === 'schreiben') return gold('idtRingSammeln(true)', 'Aussagen einsammeln') + grau('idtRingAndereFrage()', 'Andere Frage');
  if (s.schritt === 'sichtung') return gold('idtRingVorlesen(0,true)', 'Erste Aussage vorlesen') + grau('idtRingVorlesen(-1,true)', 'Alle zeigen');
  if (s.schritt === 'tafel') return r.nr >= 0 && r.nr + 1 < n ? gold(`idtRingKarte(${r.nr + 1},true)`, 'Nächste Aussage →') + grau('idtRingKarte(-1,true)', 'Alle zeigen') : gold('idtRingZuordnen(true)', 'Handys öffnen: Wer steckt in wem?');
  if (s.schritt === 'zuordnen') return gold('idtRingAufloesen(true)', 'Auflösen');
  return r.fertig ? gold('idtRingEhrung(true)', 'Zur Siegerehrung') : gold(`idtRingSchritt(${r.jetzt + 1},true)`, r.jetzt < 0 ? 'Erste Maske →' : r.jetzt + 1 < n ? 'Nächste Maske →' : 'Den ganzen Ring zeigen');
}
/** Karten mit Schreiber, zum Aussortieren. @param {boolean} sperren */
function idtRingGmKarten(sperren){
  const s = idtState, r = s.ring;
  return `<div class="answer-list">${r.karten.map((/** @type {IdtRingKarte} */ k, /** @type {number} */ i) => `<div class="answer${k.als === k.von ? ' echt' : ''}"${idtRingIn('tafel') && r.nr === i ? ' style="outline:2px solid #FFD23F;"' : ''}><span class="text"><b>Angeblich ${escapeHtml(idtName(k.als))}, von ${k.als === k.von ? 'selbst geschrieben' : escapeHtml(idtName(k.von))}</b>${escapeHtml(k.text)}${k.zensiert ? ' <i>(zensiert)</i>' : ''}</span>
    ${sperren ? `<span class="pts"><button class="gm-btn gm-gray" onclick="opener.idtRingZensieren(${i})">${k.zensiert ? 'Freigeben' : 'Zensieren'}</button></span>` : ''}</div>`).join('')}</div>`;
}
/** Zuordnen fuer jemanden, dessen Handy nicht will. @param {IdtSpieler} p */
function idtRingGmFuer(p){
  const r = idtState.ring, w = idtRingPaare(p), uid = escJsArg(p.uid);
  return r.karten.map((/** @type {IdtRingKarte} */ k, /** @type {number} */ i) => k.von === p.uid ? '' : `<label class="zuordnen"><span>In ${escapeHtml(idtName(k.als))} steckt</span><select class="feld" onchange="opener.idtRingHostTipp(${uid}, ${i}, Number(this.value))">
    <option value="-1"${w[i] ? '' : ' selected'}>?</option>${r.namen.map((/** @type {string} */ u, /** @type {number} */ j) => u === p.uid ? '' : `<option value="${j}"${w[i] === u ? ' selected' : ''}>${escapeHtml(idtName(u))}</option>`).join('')}</select></label>`).join('');
}
function idtRingGmHaupt(){
  const s = idtState, r = s.ring, frage = `<div class="question"><small>Der Ringtausch</small>${escapeHtml(r.frage)}</div>`, wert = idtRingWert(r.karten.length);
  if (s.schritt === 'erklaerung') return frage + `<div class="hint-line">Jeder hat jetzt geheim einen Ausweis auf dem Handy. +${wert} je enttarnter Karte, +${wert} für jeden, der eine Karte für echt hält. Der Punktestand bleibt bis zur Siegerehrung stehen.</div>`;
  if (s.schritt === 'schreiben') return frage + idtGmFehlt();
  if (s.schritt === 'sichtung') return frage + '<div class="hint-line" style="margin-bottom:8px;">Alle Aussagen sind da, noch sieht sie keiner. Hier aussortieren, dann vorlesen.</div>' + idtRingGmKarten(true);
  if (s.schritt === 'tafel') return frage + `<div class="hint-line" style="margin-bottom:8px;">${r.nr < 0 ? 'Alle Aussagen stehen auf der Leinwand.' : `Vorlesen: Aussage ${r.nr + 1} von ${r.karten.length}.`}</div>` + idtRingGmKarten(true);
  if (s.schritt === 'zuordnen'){
    const f = idtFortschritt(), offen = idtMuss().filter(p => !idtEingabe(p).fertig || s.hostEin[p.uid]);
    return frage + `<div class="hint-line">Fertig: <b>${f.done}/${f.total}</b> · Beim Auflösen zählt auch, was noch nicht abgeschickt ist.</div>`
      + offen.map(p => `<div class="fehlt"><b>${escapeHtml(p.label)}${p.key && !onlinePlayerKeys[p.key] ? ' <small>offline?</small>' : ''}</b><div><button class="gm-btn gm-gray" onclick="opener.idtRingHostFuer(${escJsArg(p.uid)})">${r.hostFuer === p.uid ? 'Zuklappen' : `${Object.keys(idtRingPaare(p)).length} von ${r.karten.length - 1} zugeordnet. Für ${escapeHtml(p.label)} eintragen`}</button>${r.hostFuer === p.uid ? idtRingGmFuer(p) : ''}</div></div>`).join('') + '<div class="hint-line" style="margin:14px 0 6px;">Die Lösung, nur für dich:</div>' + idtRingGmKarten(true);
  }
  return frage + `<div class="hint-line" style="margin-bottom:8px;">${r.fertig ? 'Alle Masken sind unten.' : 'Läuft von selbst weiter. Der Knopf springt vor.'}</div><div class="answer-list">${r.kette.map((/** @type {IdtRingSchritt} */ x, /** @type {number} */ i) => `<div class="answer"${i === r.jetzt && !r.fertig ? ' style="outline:2px solid #FFD23F;"' : ''}><span class="text"><b>${i + 1}. In ${escapeHtml(idtName(x.als))} steckt ${x.als === x.war ? 'niemand sonst' : escapeHtml(idtName(x.war))}</b>${x.treffer} von ${x.von} richtig${x.glaubt ? `, ${x.glaubt} hielten es für echt` : ''}</span></div>`).join('')}</div>`;
}
