// @ts-check
/* ═══ NICHT MEIN KOFFER: DIE HALLENDURCHSAGE ════════════════════════════════
   Davids Stimme aus dem Lautsprecher der Halle. Aufbau wie bei der Jury (js/jury.js).

   Warum so:
   - Ohne Aufnahme gibt es keine Ansage (kofState.ansage bleibt null), und alles laeuft stumm mit
     dem Text der Klapptafel. Die Tafel sagt immer schon selbst, was man wissen muss.
   - Gesprochen wird im Hauptfenster, dort hat jemand geklickt. Der Beamer holt sich nur die
     Huellkurve (kofStimmhuelle) und laesst danach den Lautsprecher wackeln und leuchten.
   - Kein Gong davor: in vendor/klang.js liegt nichts, was nach Flughafen klingt, und gerechnete
     Toene will David nicht. Wer einen Gong will, spricht ihn mit in die Aufnahme.
   - Passt ein Satz nicht zum Abend, faellt er weg, statt etwas Falsches zu sagen: „sechzig
     Sekunden" nur bei sechzig, „es hatte Beine" nur bei Dingen mit Beinen.
   ════════════════════════════════════════════════════════════════════════ */

const KOF_FILM_DAUER = 62;     // s, der Film zum Start, gespielt von der Beamer-Buehne

/** @type {Record<string,AudioBuffer>} */
const kofStimmen = {};
function kofStimmenLaden(){
  const ctx = SFX.ctx();
  if (ctx) Object.keys(KOF_STIMMEN).forEach(k => {
    if (KOF_STIMMEN[k] && !kofStimmen[k]) fetch(KOF_STIMMEN[k]).then(r => r.ok ? r.arrayBuffer() : Promise.reject(new Error('HTTP ' + r.status))).then(b => ctx.decodeAudioData(b))
      .then(b => { kofStimmen[k] = b; }).catch(e => console.warn('Durchsage ' + k + ':', e.message));
  });
}
/** Welche Durchsage passt zur Phase? '' = keine. */
function kofAnsageKey(){
  const s = kofState, art = kofArt(), wievielte = s.arten.slice(0, s.runde + 1).filter((/** @type {number} */ a) => a === art).length;
  if (s.phase === 'vorschrift') return art === 1 ? (wievielte === 1 ? (s.zeiten.packen === 60 ? 'runde1' : '') : wievielte === 2 ? 'runde2' : '') : wievielte === 1 ? 'fremd' : wievielte === 2 ? 'fremd2' : '';
  if (s.phase === 'stand') return s.runde < 3 ? 'stand' + (s.runde + 1) : '';
  if (s.phase === 'finale') return { erklaerung: 'finale', griff: 'griff', letzte: 'letzte' }[/** @type {string} */ (s.schritt)] || '';
  if (s.phase === 'schau') return (s.highlights[s.hl] || {}).stimme || '';
  return { ehrung: 'ehrung', done: 'ende' }[/** @type {string} */ (s.phase)] || '';
}
/** @returns {{key:string,dauer:number}|null} */
function kofAnsageBauen(){
  const key = kofAnsageKey(), b = kofStimmen[key];
  return b ? { key, dauer: Math.round((b.duration + .3) * 100) / 100 } : null;
}
/** Lautstaerke einer Aufnahme je 1/50 s, 0 bis 1. @type {Record<string,{rate:number,werte:number[]}>} */
const kofHuellen = {};
/** @param {string} key */
function kofStimmhuelle(key){
  const b = kofStimmen[key];
  if (!b) return null;
  if (!kofHuellen[key]){
    const d = b.getChannelData(0), n = Math.round(b.sampleRate / 50), w = [];
    for (let i = 0; i + n <= d.length; i += n){ let q = 0; for (let k = i; k < i + n; k++) q += d[k] * d[k]; w.push(Math.sqrt(q / n)); }
    const laut = [...w].sort((x, y) => y - x)[Math.floor(w.length * .06)] || 1;
    kofHuellen[key] = { rate: 50, werte: w.map(x => Math.min(1, x / laut)) };
  }
  return kofHuellen[key];
}
/** @param {string} key */
function kofKlangdatei(key){ return kofStimmen[key] || null; }

/** @type {{q:AudioBufferSourceNode, g:GainNode, ctx:AudioContext}|null} */
let kofStimmeLaeuft = null;
/** Zaehlt jeden Start und Abbruch: ein verspaeteter Start erkennt daran, dass er ueberholt ist. */
let kofStimmeNr = 0;
/** @param {string} key */
function kofStimmeAn(key){
  kofStimmeAus();
  const b = kofStimmen[key], ctx = SFX.ctx();
  if (!b || !ctx) return;
  // Nach F5 ohne Klick steht die Tonuhr: nur nachholen, wenn sie gleich anlaeuft, sonst kaeme der Satz Minuten spaeter.
  if (ctx.state !== 'running'){
    const nr = kofStimmeNr, seit = Date.now();
    ctx.resume().then(() => { if (nr === kofStimmeNr && Date.now() - seit < 1000) kofStimmeAn(key); }).catch(() => {});
    return;
  }
  const q = ctx.createBufferSource(), g = ctx.createGain();
  q.buffer = b; q.connect(g); g.connect(ctx.destination); q.start(ctx.currentTime + .03);
  const l = kofStimmeLaeuft = { q, g, ctx };
  q.onended = () => { if (kofStimmeLaeuft === l) kofStimmeLaeuft = null; };
}
function kofStimmeAus(){
  kofStimmeNr++;
  const l = kofStimmeLaeuft;
  if (!l) return;
  kofStimmeLaeuft = null;
  l.g.gain.setTargetAtTime(0, l.ctx.currentTime, .05);
  setTimeout(() => { try { l.q.stop(); } catch { /* schon zu Ende */ } }, 400);
}

/* ── Der Film zum Start ────────────────────────────────────────────────────
   Erklaert die Regeln und ersetzt die Anleitungstafeln, wenn die Beamer-Buehne steht
   (mainscreen/kof.js setzt am Beamerfenster kofStatus: 'laedt' | 'da' | 'aus'). */
/** Steht die Buehne? Sie laedt noch, wenn das Beamerfenster gerade erst aufging. @param {(da:boolean) => void} weiter */
function kofFilmBereit(weiter){
  const bis = Date.now() + 6000;
  (function warte(){
    /** @type {any} */ let w = null;
    try { w = boardWin && !boardWin.closed ? boardWin : null; } catch { /* Fenster zu */ }
    const st = (w && w.kofStatus) || 'aus';
    if (st === 'da') return weiter(true);
    if (st === 'aus' || Date.now() > bis) return weiter(false);
    setTimeout(warte, 120);
  })();
}
/** Spielt der Beamer gerade seine eigene Buehne? Sie bringt ihren Ton selbst mit. */
function kofBuehneLaeuft(){ try { return !!(boardWin && !boardWin.closed && /** @type {any} */ (boardWin).kofAn); } catch { return false; } }
/** Vom Beamerfenster geholt: sein eigener AudioContext bliebe ohne Klick stumm. */
function kofTonquelle(){ return SFX.ctx(); }
