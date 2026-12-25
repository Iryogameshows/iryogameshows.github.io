// @ts-check
/* ═══ IDENTITAETER: DER MODERATOR ═══════════════════════════════════════════
   Davids Aufnahmen zu den Uebergaengen, der Film zum Start und die Schau nach der
   Siegerehrung. Aufbau wie bei der Jury (js/jury.js, „Ansagen zwischen den Runden").

   Warum so:
   - Ohne Aufnahme gibt es keine Ansage (idtState.ansage bleibt null), und alles laeuft wie ohne
     Sprecher. Kein Untertitel: jede Tafel sagt schon selbst, was man wissen muss.
   - Gesprochen wird im Hauptfenster, dort hat jemand geklickt. Das gilt auch fuer den Film: die
     Buehne haengt mit dem Bild an derselben Uhr (filmStart) und bewegt nur den Mund dazu.
   - Eine Ansage nennt Rundenzahlen. Passt der Satz nicht zum eingestellten Abend, faellt sie
     weg, statt etwas Falsches zu sagen (idtAnsageKey).
   ════════════════════════════════════════════════════════════════════════ */

/** Aufnahme eintragen: 'vendor/stimme/idt-<key>.mp3?v=1', sie beginnt mit Sekunde 0. Leer = keine.
 *  @type {Record<string,string>} */
const IDT_STIMMEN = {
  film: 'vendor/stimme/idt-film.mp3?v=1',
  runde1: 'vendor/stimme/idt-runde1.mp3?v=1',
  runde2: 'vendor/stimme/idt-runde2.mp3?v=1',
  runde3: 'vendor/stimme/idt-runde3.mp3?v=1',
  stand1: 'vendor/stimme/idt-stand1.mp3?v=1',
  stand2: 'vendor/stimme/idt-stand2.mp3?v=1',
  stand3: 'vendor/stimme/idt-stand3.mp3?v=1',
  ring: 'vendor/stimme/idt-ring.mp3?v=1',
  ring_tippen: 'vendor/stimme/idt-ring_tippen.mp3?v=1',
  ring_kette: 'vendor/stimme/idt-ring_kette.mp3?v=1',
  ehrung: 'vendor/stimme/idt-ehrung.mp3?v=1',
  hl_start: 'vendor/stimme/idt-hl_start.mp3?v=1',
  hl_pfusch: 'vendor/stimme/idt-hl_pfusch.mp3?v=1',
  hl_opfer: 'vendor/stimme/idt-hl_opfer.mp3?v=1',
  hl_verkannt: 'vendor/stimme/idt-hl_verkannt.mp3?v=1',
  hl_original: 'vendor/stimme/idt-hl_original.mp3?v=1',
  hl_kenner: 'vendor/stimme/idt-hl_kenner.mp3?v=1',
  hl_ring: 'vendor/stimme/idt-hl_ring.mp3?v=1',
  hl_faelschung: 'vendor/stimme/idt-hl_faelschung.mp3?v=1',
  ende: 'vendor/stimme/idt-ende.mp3?v=1',
};
const IDT_FILM_DAUER = 70;     // s, der Film zum Start (FILM_DAUER in tools/idt3d/filmtext.mjs)
const IDT_POKAL = 4.6;         // s vom Sieger bis zur ersten Karte
const IDT_KARTE = 6;           // s, die eine Karte mindestens steht
const IDT_KLICKSPERRE = 700;   // ms nach einem Wechsel: so lange zaehlt kein Knopfdruck

/** @type {Record<string,AudioBuffer>} */
const idtStimmen = {};
function idtStimmenLaden(){
  const ctx = SFX.ctx();
  if (ctx) Object.keys(IDT_STIMMEN).forEach(k => {
    if (IDT_STIMMEN[k] && !idtStimmen[k]) fetch(IDT_STIMMEN[k]).then(r => r.ok ? r.arrayBuffer() : Promise.reject(new Error('HTTP ' + r.status))).then(b => ctx.decodeAudioData(b))
      .then(b => { idtStimmen[k] = b; }).catch(e => console.warn('Ansage ' + k + ':', e.message));
  });
}
/** Welche Ansage passt zur Phase? '' = keine. */
function idtAnsageKey(){
  const s = idtState, dann = s.runde + 1 < s.runden ? 'runde' : 'finale';
  if (s.phase === 'regel') return s.runde < 3 ? 'runde' + (s.runde + 1) : '';
  // „Drei Runden durch, jetzt vergesst alles" stimmt nur direkt vor dem Finale.
  if (s.phase === 'stand') return s.runde < 2 ? 'stand' + (s.runde + 1) : s.runde === 2 && dann === 'finale' ? 'stand3' : '';
  if (s.phase === 'ring') return { erklaerung: 'ring', zuordnen: 'ring_tippen', aufloesung: 'ring_kette' }[/** @type {string} */ (s.schritt)] || '';
  if (s.phase === 'highlight') return 'hl_' + ((s.highlights[s.hl] || {}).art || '');
  return { ehrung: 'ehrung', done: 'ende' }[/** @type {string} */ (s.phase)] || '';
}
/** @returns {{key:string,dauer:number}|null} */
function idtAnsageBauen(){
  const key = idtAnsageKey(), b = idtStimmen[key];
  return b ? { key, dauer: b.duration + .3 } : null;
}
/** Spricht David gerade in dieser Phase? Dann bleiben laute Klaenge weg. */
function idtMitStimme(){ return !!idtState.ansage; }

/** Lautstaerke einer Aufnahme je 1/50 s, 0 bis 1: danach bewegt die Figur am Beamer den Mund.
 *  @type {Record<string,{rate:number,werte:number[]}>} */
const idtHuellen = {};
/** @param {string} key */
function idtStimmhuelle(key){
  const b = idtStimmen[key];
  if (!b) return null;
  if (!idtHuellen[key]){
    const d = b.getChannelData(0), n = Math.round(b.sampleRate / 50), w = [];
    for (let i = 0; i + n <= d.length; i += n){ let q = 0; for (let k = i; k < i + n; k++) q += d[k] * d[k]; w.push(Math.sqrt(q / n)); }
    const laut = [...w].sort((x, y) => y - x)[Math.floor(w.length * .06)] || 1;
    idtHuellen[key] = { rate: 50, werte: w.map(x => Math.min(1, x / laut)) };
  }
  return idtHuellen[key];
}
/** Die Aufnahme selbst, fuer Klaenge, die der Beamer in seine Szene einplant. @param {string} key */
function idtKlangdatei(key){ return idtStimmen[key] || null; }

/** @type {{q:AudioBufferSourceNode, g:GainNode, ctx:AudioContext}|null} */
let idtStimmeLaeuft = null;
/** Zaehlt jeden Start und Abbruch: ein verspaeteter Start erkennt daran, dass er ueberholt ist. */
let idtStimmeNr = 0;
/** @param {string} key */
function idtStimmeAn(key){
  idtStimmeAus();
  const b = idtStimmen[key], ctx = SFX.ctx();
  if (!b || !ctx) return;
  /* Nach F5 ohne Klick steht die Tonuhr. Was jetzt eingeplant wuerde, kaeme erst mit dem naechsten
     Klick, womoeglich Minuten spaeter: nur nachholen, wenn sie gleich anlaeuft. */
  if (ctx.state !== 'running'){
    const nr = idtStimmeNr, seit = Date.now();
    ctx.resume().then(() => { if (nr === idtStimmeNr && Date.now() - seit < 1000) idtStimmeAn(key); }).catch(() => {});
    return;
  }
  const q = ctx.createBufferSource(), g = ctx.createGain();
  q.buffer = b; q.connect(g); g.connect(ctx.destination); q.start(ctx.currentTime + .03);
  const l = idtStimmeLaeuft = { q, g, ctx };
  q.onended = () => { if (idtStimmeLaeuft === l) idtStimmeLaeuft = null; };
}
function idtStimmeAus(){
  idtStimmeNr++;
  const l = idtStimmeLaeuft;
  if (!l) return;
  idtStimmeLaeuft = null;
  l.g.gain.setTargetAtTime(0, l.ctx.currentTime, .05);
  setTimeout(() => { try { l.q.stop(); } catch { /* schon zu Ende */ } }, 400);
}

/* ── Der Film zum Start ────────────────────────────────────────────────────
   Eine Minute auf der 3D-Buehne, erklaert die Regeln und ersetzt die Anleitungstafeln. Eine
   Phase wie jede andere: der Beamer spielt, was in data-spiel steht (phase 'film',
   filmStart). Ohne 3D-Buehne kommen die Tafeln wie bisher. */
/** Steht die 3D-Buehne? Sie laedt noch, wenn das Beamerfenster gerade erst aufging.
 *  @param {(da:boolean) => void} weiter */
function idtFilmBereit(weiter){
  const bis = Date.now() + 14000;   // das Beamerfenster geht oft erst jetzt auf, die Buehne braucht rund 5 s, auf langsamen Rechnern laenger
  (function warte(){
    /** @type {any} */ let w = null;
    try { w = boardWin && !boardWin.closed ? boardWin : null; } catch { /* Fenster zu */ }
    const st = w ? w.idt3dStatus : 'aus';
    if (st === 'da') return weiter(true);
    if (st === 'aus' || Date.now() > bis) return weiter(false);
    setTimeout(warte, 120);
  })();
}
function idtFilmStart(){
  const s = idtState;
  if (!s.active) return;
  showScreen('idt-screen');
  idtPhase('film');
  s.filmStart = s.start;
  idtRender();
  idtStimmeAn('film');                      // keine Ansage: im Film hat der Moderator seine eigene Rolle
  fadeOutBackdrop(document.querySelector('.black-backdrop'));
  idtSpaeter(IDT_FILM_DAUER, idtFilmWeiter);
}
/** Knopf „Überspringen", sonst von selbst nach dem letzten Bild. */
function idtFilmWeiter(){ if (idtState.phase === 'film') idtPhase('intro'); }

/* ── Die Schau nach der Siegerehrung ───────────────────────────────────────
   Ehrung und Highlights laufen von selbst bis zum Endstand, der Host kann vorspringen. Die Uhr
   haengt an der Stelle (Ehrung oder Karte n), nicht am Klick: idtRender stoesst sie an, deshalb
   geht es auch nach F5 mit der Karte weiter, die gerade stand. */
/** start: wann und wie lange David die Schau ansagt, in Sekunden ab Beginn der Ehrung.
 *  @type {{s:any, stelle:string, seit:number, timer:number[], start:{ab:number,dauer:number}|null}} */
const idtSchau = { s: null, stelle: '', seit: 0, timer: [], start: null };
function idtSchauAus(){ idtSchau.timer.forEach(clearTimeout); idtSchau.timer = []; idtSchau.stelle = ''; idtSchau.start = null; }
function idtSchauUhr(){
  const s = idtState, stelle = s.phase === 'ehrung' ? 'ehrung' : s.phase === 'highlight' ? 'karte' + s.hl : '';
  if (!stelle || !s.active || !screenActive('idt-screen')) { idtSchauAus(); return; }
  if (idtSchau.s === s && idtSchau.stelle === stelle) return;   // laeuft schon
  idtSchauAus();
  Object.assign(idtSchau, { s, stelle, seit: Date.now() });
  const nach = (/** @type {number} */ sek, /** @type {() => void} */ f) => { idtSchau.timer.push(window.setTimeout(() => { if (idtState === s && idtSchau.stelle === stelle) f(); }, sek * 1000)); };
  if (stelle !== 'ehrung') { nach(Math.max(IDT_KARTE, s.ansage ? s.ansage.dauer + .6 : 0), () => idtHighlight(s.hl + 1)); return; }   // dauer hat schon 0,3 s Luft
  const ab = idtEhrungZeiten()[0] + IDT_POKAL, da = idtStimmen.hl_start;
  if (da) { idtSchau.start = { ab, dauer: da.duration + .3 }; nach(ab, () => idtStimmeAn('hl_start')); }
  nach(ab + (da ? da.duration + .3 : 0), () => idtHighlight(0));
}
/** Druck kurz nach einem Wechsel: er meinte noch das Bild davor. @param {number} seit */
function idtZuFrueh(seit){ return Date.now() - seit < IDT_KLICKSPERRE; }

/** Alles, was von selbst weiterliefe und zu hoeren waere. */
function idtTonAus(){ idtStimmeAus(); idtSchauAus(); }
/* Der Bildschirm kann auf vielen Wegen verschwinden (Beenden, Menue, Turnierstand, andere Show),
   und nach dem Endstand ist idtState.active schon aus. Deshalb haengt das Abschalten am
   Bildschirm selbst. Kommt er zurueck, laufen Schau und Kette dort weiter, wo sie waren. */
(() => {
  const el = document.getElementById('idt-screen');
  if (el) new MutationObserver(() => { if (screenActive('idt-screen')) { idtSchauUhr(); idtWeiterUhr(); } else { idtTonAus(); if (idtState.phase === 'film' || idtRingIn('erklaerung') || idtRingIn('aufloesung')) idtTimerWeg(); } }).observe(el, { attributes: true, attributeFilter: ['class'] });
})();
