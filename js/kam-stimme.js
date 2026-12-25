// @ts-check
/* ═══ KAMERA AN!: DER CHEF ══════════════════════════════════════════════════
   Davids Aufnahmen, der Film zum Start und die Schau nach der Siegerehrung. Aufbau wie bei
   Identitaeter und der Jury.

   Warum so:
   - Ohne Aufnahme gibt es keine Ansage (kamState.ansage bleibt null), und alles laeuft wie ohne
     Sprecher. Was der Chef zu einem Zimmer sagt, steht trotzdem als Text im Bild (KAM_SAETZE).
   - Gesprochen wird im Hauptfenster, dort hat jemand geklickt.
   - Der Chef kennt keine Namen, also kommt in keiner Aufnahme einer vor.
   ════════════════════════════════════════════════════════════════════════ */

/** Aufnahme eintragen: 'vendor/stimme/kam-<key>.mp3?v=1', sie beginnt mit Sekunde 0. Leer = keine.
 *  @type {Record<string,string>} */
const KAM_STIMMEN = {
  film: 'vendor/stimme/kam-film.mp3?v=1',
  runde1: 'vendor/stimme/kam-runde1.mp3?v=1',
  runde2: 'vendor/stimme/kam-runde2.mp3?v=1',
  runde3: 'vendor/stimme/kam-runde3.mp3?v=1',
  runde4: 'vendor/stimme/kam-runde4.mp3?v=1',
  runde5: 'vendor/stimme/kam-runde5.mp3?v=1',
  warte1: 'vendor/stimme/kam-warte1.mp3?v=1',
  warte2: 'vendor/stimme/kam-warte2.mp3?v=1',
  an1: 'vendor/stimme/kam-an1.mp3?v=1',
  an2: 'vendor/stimme/kam-an2.mp3?v=1',
  an3: 'vendor/stimme/kam-an3.mp3?v=1',
  an4: 'vendor/stimme/kam-an4.mp3?v=1',
  schlimm1: 'vendor/stimme/kam-schlimm1.mp3?v=1',
  schlimm2: 'vendor/stimme/kam-schlimm2.mp3?v=1',
  schlimm3: 'vendor/stimme/kam-schlimm3.mp3?v=1',
  gut1: 'vendor/stimme/kam-gut1.mp3?v=1',
  gut2: 'vendor/stimme/kam-gut2.mp3?v=1',
  stand: 'vendor/stimme/kam-stand.mp3?v=1',
  finale: 'vendor/stimme/kam-finale.mp3?v=1',
  ehrung: 'vendor/stimme/kam-ehrung.mp3?v=1',
  hl_start: 'vendor/stimme/kam-hl_start.mp3?v=1',
  hl_ziege: 'vendor/stimme/kam-hl_ziege.mp3?v=1',
  hl_muell: 'vendor/stimme/kam-hl_muell.mp3?v=1',
  hl_dieb: 'vendor/stimme/kam-hl_dieb.mp3?v=1',
  hl_tuer: 'vendor/stimme/kam-hl_tuer.mp3?v=1',
  hl_finger: 'vendor/stimme/kam-hl_finger.mp3?v=1',
  hl_schoen: 'vendor/stimme/kam-hl_schoen.mp3?v=1',
  ende: 'vendor/stimme/kam-ende.mp3?v=1',
};
const KAM_FILM_DAUER = 58;     // s, der Film zum Start
const KAM_POKAL = 4.6;         // s vom Sieger bis zur ersten Karte
const KAM_KARTE = 6;           // s, die eine Karte der Schau mindestens steht
/** Sekunde, in der ein Platz geehrt wird, der Sieger zuerst. Je nach Zahl der Stufen. */
const KAM_EHRUNG = [[1.4], [4.4, 1.4], [7.4, 4.4, 1.4]];

/** @type {Record<string,AudioBuffer>} */
const kamStimmen = {};
function kamStimmenLaden(){
  const ctx = SFX.ctx();
  if (ctx) Object.keys(KAM_STIMMEN).forEach(k => {
    if (KAM_STIMMEN[k] && !kamStimmen[k]) fetch(KAM_STIMMEN[k]).then(r => r.ok ? r.arrayBuffer() : Promise.reject(new Error('HTTP ' + r.status))).then(b => ctx.decodeAudioData(b))
      .then(b => { kamStimmen[k] = b; }).catch(e => console.warn('Ansage ' + k + ':', e.message));
  });
}
/** Welche Ansage passt zum Schritt? '' = keine. Gibt es mehrere, entscheidet das Los unter den vorhandenen. */
function kamAnsageKey(){
  const s = kamState, eine = (/** @type {string[]} */ l) => { const da = l.filter(k => kamStimmen[k]); return da[Math.floor(Math.random() * da.length)] || ''; };
  if (s.phase === 'runde' && s.schritt === 'ansage') return s.runde < 5 ? 'runde' + (s.runde + 1) : '';
  if (s.phase === 'runde' && s.schritt === 'zug' && s.gong === KAM_WARTERAUM) return eine(['warte1', 'warte2']);
  if (s.phase === 'finale' && s.schritt === 'ansage') return s.anlauf === 1 ? 'finale' : '';
  // „Kamera an!" ruft im Finale ein Spieler, der Chef ist ja draussen. Nur wenn keiner ruft, geht sie von selbst an.
  if (s.schritt === 'an') return s.phase === 'runde' ? eine(['an1', 'an2', 'an3', 'an4']) : '';
  if (s.schritt === 'stand') return 'stand';
  if (s.phase === 'schau') return 'hl_' + ((s.highlights[s.hl] || {}).art || '');
  return { ehrung: 'ehrung', done: 'ende' }[/** @type {string} */ (s.phase)] || '';
}
/** @returns {{key:string,dauer:number}|null} */
function kamAnsageBauen(){
  const key = kamAnsageKey(), b = kamStimmen[key];
  return b ? { key, dauer: b.duration + .3 } : null;
}

/** Lautstaerke einer Aufnahme je 1/50 s, 0 bis 1, fuer den Sprechrahmen am Beamer. @type {Record<string,{rate:number,werte:number[]}>} */
const kamHuellen = {};
/** @param {string} key */
function kamStimmhuelle(key){
  const b = kamStimmen[key];
  if (!b) return null;
  if (!kamHuellen[key]){
    const d = b.getChannelData(0), n = Math.round(b.sampleRate / 50), w = [];
    for (let i = 0; i + n <= d.length; i += n){ let q = 0; for (let k = i; k < i + n; k++) q += d[k] * d[k]; w.push(Math.sqrt(q / n)); }
    const laut = [...w].sort((x, y) => y - x)[Math.floor(w.length * .06)] || 1;
    kamHuellen[key] = { rate: 50, werte: w.map(x => Math.min(1, x / laut)) };
  }
  return kamHuellen[key];
}
/** Die Aufnahme selbst, fuer Klaenge, die der Beamer in seine Szene einplant. @param {string} key */
function kamKlangdatei(key){ return kamStimmen[key] || null; }

/** @type {{q:AudioBufferSourceNode, g:GainNode, ctx:AudioContext}|null} */
let kamStimmeLaeuft = null;
/** Zaehlt jeden Start und Abbruch: ein verspaeteter Start erkennt daran, dass er ueberholt ist. */
let kamStimmeNr = 0;
/** @param {string} key */
function kamStimmeAn(key){
  kamStimmeAus();
  const b = kamStimmen[key], ctx = SFX.ctx();
  if (!b || !ctx) return;
  // Nach F5 ohne Klick steht die Tonuhr: nur nachholen, wenn sie gleich anlaeuft, sonst kaeme der Satz Minuten spaeter.
  if (ctx.state !== 'running'){
    const nr = kamStimmeNr, seit = Date.now();
    ctx.resume().then(() => { if (nr === kamStimmeNr && Date.now() - seit < 1000) kamStimmeAn(key); }).catch(() => {});
    return;
  }
  const q = ctx.createBufferSource(), g = ctx.createGain();
  q.buffer = b; q.connect(g); g.connect(ctx.destination); q.start(ctx.currentTime + .03);
  const l = kamStimmeLaeuft = { q, g, ctx };
  q.onended = () => { if (kamStimmeLaeuft === l) kamStimmeLaeuft = null; };
}
function kamStimmeAus(){
  kamStimmeNr++;
  const l = kamStimmeLaeuft;
  if (!l) return;
  kamStimmeLaeuft = null;
  l.g.gain.setTargetAtTime(0, l.ctx.currentTime, .05);
  setTimeout(() => { try { l.q.stop(); } catch { /* schon zu Ende */ } }, 400);
}

/* ── Der Film zum Start ────────────────────────────────────────────────────
   Eine Phase wie jede andere: der Beamer spielt, was in data-spiel steht (phase 'film', filmStart). Ohne seine
   Buehne kommen die Tafeln (kamTutorialSlides). */
/** Steht die Buehne am Beamer? Sie laedt noch, wenn das Fenster gerade erst aufging. @param {(da:boolean) => void} weiter */
function kamFilmBereit(weiter){
  const bis = Date.now() + 6000;
  (function warte(){
    /** @type {any} */ let w = null;
    try { w = boardWin && !boardWin.closed ? boardWin : null; } catch { /* Fenster zu */ }
    const st = w ? w.kam3dStatus : 'aus';
    if (st === 'da') return weiter(true);
    if (!st || st === 'aus' || Date.now() > bis) return weiter(false);
    setTimeout(warte, 120);
  })();
}
function kamFilmStart(){
  const s = kamState;
  if (!s.active) return;
  showScreen('kam-screen');
  s.filmStart = Math.max(Date.now(), (s.start || 0) + 1);
  kamSchritt('film', '', kamStimmen.film ? kamStimmen.film.duration + 3.5 : KAM_FILM_DAUER);
  s.filmStart = s.start;
  kamRender();
  kamStimmeAn('film');
  fadeOutBackdrop(document.querySelector('.black-backdrop'));
}

/* ── Die Schau nach der Siegerehrung ───────────────────────────────────────
   Ehrung und Karten laufen von selbst bis zum Endstand, der Host kann vorspringen. Die Uhr haengt an der Stelle, nicht am
   Klick: kamRender stoesst sie an, deshalb geht es auch nach F5 mit der Karte weiter, die gerade stand. */
/** @type {{s:any, stelle:string, timer:number[], start:{ab:number,dauer:number}|null}} */
const kamSchau = { s: null, stelle: '', timer: [], start: null };
function kamSchauAus(){ kamSchau.timer.forEach(clearTimeout); kamSchau.timer = []; kamSchau.stelle = ''; kamSchau.start = null; }
/** Wann welche Stufe geehrt wird. Redet David, fangen sie nach ihm an. */
function kamEhrungZeiten(){ const a = kamState.ansage, vor = a && kamState.phase === 'ehrung' ? Math.max(0, a.dauer - 1) : 0; return (KAM_EHRUNG[kamPodium().length - 1] || KAM_EHRUNG[0]).map(t => t + vor); }
function kamSchauUhr(){
  const s = kamState, stelle = s.phase === 'ehrung' ? 'ehrung' : s.phase === 'schau' ? 'karte' + s.hl : '';
  if (!stelle || !s.active || !screenActive('kam-screen')) { kamSchauAus(); return; }
  if (kamSchau.s === s && kamSchau.stelle === stelle) return;   // laeuft schon
  kamSchauAus();
  Object.assign(kamSchau, { s, stelle });
  const nach = (/** @type {number} */ sek, /** @type {() => void} */ f) => { kamSchau.timer.push(window.setTimeout(() => { if (kamState === s && kamSchau.stelle === stelle) f(); }, sek * 1000)); };
  if (stelle !== 'ehrung') { nach(Math.max(KAM_KARTE, s.ansage ? s.ansage.dauer + .6 : 0), () => kamHighlight(s.hl + 1)); return; }
  const ab = kamEhrungZeiten()[0] + KAM_POKAL, da = kamStimmen.hl_start;
  if (da) { kamSchau.start = { ab, dauer: da.duration + .3 }; nach(ab, () => kamStimmeAn('hl_start')); }
  nach(ab + (da ? da.duration + .3 : 0), () => kamHighlight(0));
}
/** Alles, was von selbst weiterliefe und zu hoeren waere. */
function kamTonAus(){ kamStimmeAus(); kamSchauAus(); }
/* Der Bildschirm kann auf vielen Wegen verschwinden (Menue, Turnierstand, andere Show). Dann haelt das Spiel an, statt
   hinter dem Ruecken des Hosts weiterzulaufen; zurueck geht es mit „Weiterlaufen lassen". */
(() => {
  const el = document.getElementById('kam-screen');
  if (el) new MutationObserver(() => {
    if (screenActive('kam-screen')) { kamSchauUhr(); return; }
    kamTonAus();
    if (kamState.active && kamState.bis && kamState.haltRest < 0 && kamImCall()) kamHalt();
  }).observe(el, { attributes: true, attributeFilter: ['class'] });
})();
