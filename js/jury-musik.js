// @ts-check
/* ═══ HINTERGRUNDMUSIK DER JURY ═════════════════════════════════════════════
   Fuenf Stuecke im Wechsel, darunter durchgehend eine Waschmaschine hinter der
   Kellerwand. Beides echte Aufnahmen (tools/klang/baue.mjs --jury), nichts
   gerechnet. Laeuft, solange der Jury-Bildschirm steht; im Intro nicht, der Film
   hat seine eigene Musik.

   Laeuft im Hauptfenster: dort hat der Host geklickt und dort haengen die
   Lautsprecher. <audio> statt Web Audio, das darf auch bei file:// laden.
   Zwischen zwei Stuecken ist kurz nur der Keller zu hoeren. */
const JURY_MUSIK = (() => {
  const STUECKE = ['tee', 'robot', 'picknick', 'grappa', 'cafe'].map(n => `vendor/musik/jury-${n}.mp3`);
  const KELLER = 'vendor/musik/jury-keller.mp3';
  const PAUSE = 2500;          // ms nur Keller zwischen zwei Stuecken
  const NAHT = 4;              // s, die der Keller mit sich selbst ueberblendet
  const LAUT = { musik: .5, keller: .55 };
  let an = storeGet('juryMusik') !== 'aus', pegel = 0, uhr = 0, naechstes = 0, wartet = false;
  /** @type {string[]} */ let reihe = [];
  /** @type {HTMLAudioElement|null} */ let stueck = null;
  /** @type {HTMLAudioElement[]} */ let keller = [];

  /** @param {string} url @returns {HTMLAudioElement} */
  function spiele(url){
    const a = new Audio(url);
    a.volume = 0;
    a.play().catch(e => {
      // Nach einem Neuladen ohne Klick sperrt der Browser den Ton: beim naechsten Klick noch einmal.
      if (e.name !== 'NotAllowedError') { if (e.name !== 'AbortError') console.warn('Jury-Musik:', e.message); return; }
      if (wartet) return;
      wartet = true;
      window.addEventListener('pointerdown', () => { wartet = false; still(); anwerfen(); }, { once: true });
    });
    return a;
  }
  function still(){
    if (stueck) stueck.pause();
    keller.forEach(a => a.pause());
    stueck = null; keller = []; naechstes = 0; pegel = 0;
    clearInterval(uhr); uhr = 0;
  }
  /** Wie laut gerade? 0 = gar nicht. */
  function ziel(){
    const s = juryState;
    if (!an || !SFX.enabled || !screenActive('jury-screen') || s.phase === 'intro') return 0;
    if (juryStimmeLaeuft || (s.ansage && s.phase === 'thema' && s.ansage.text)) return s.phase === 'ehrung' ? .12 : .7;   // David spricht: rund 15 dB unter ihm, bei .4 war sie nicht mehr zu hoeren
    if (s.phase === 'done') return .35;                          // der Siegerton geht vor
    if (s.phase === 'ehrung') return .12;                        // Applaus und Bigband gehoeren dem Podium
    if (s.phase === 'text' || s.phase === 'entlarvung') return .6;   // hier wird vorgelesen und geurteilt
    if (s.phase === 'schreiben' && s.zeitEnde && s.zeitEnde - Date.now() < JURY_KNAPP * 1000) return .5;   // die Uhr tickt
    return 1;
  }
  function schritt(){
    const z = ziel();
    pegel += Math.max(-.07, Math.min(.05, z - pegel));
    if (!z && pegel < .01) { still(); return; }
    if (wartet) return;
    if (stueck && (stueck.ended || stueck.error)) { stueck = null; naechstes = Date.now() + PAUSE; }
    if (!stueck && Date.now() >= naechstes) {
      if (!reihe.length) reihe = shuffled(STUECKE);
      stueck = spiele(/** @type {string} */ (reihe.shift()));
    }
    if (stueck) stueck.volume = LAUT.musik * pegel;
    keller = keller.filter(a => !a.ended && !a.error);
    const letzter = keller[keller.length - 1];
    if (!letzter || (letzter.duration && letzter.duration - letzter.currentTime < NAHT && keller.length < 2)) keller.push(spiele(KELLER));
    keller.forEach(a => {
      const rein = a.currentTime / NAHT, raus = a.duration ? (a.duration - a.currentTime) / NAHT : 1;
      a.volume = LAUT.keller * pegel * Math.sqrt(Math.max(0, Math.min(1, rein, raus)));
    });
  }
  /** Bei jedem Zeichnen der Jury: laeuft sie noch nicht und soll sie, geht sie an. */
  function anwerfen(){ if (!uhr && ziel()) { uhr = window.setInterval(schritt, 100); schritt(); } }
  return {
    anwerfen,
    get an(){ return an; },
    /** Fuer die Pruefung: was laeuft gerade? */
    get lage(){ return { laeuft: !!uhr, pegel, stueck: stueck && stueck.src, zeit: stueck ? stueck.currentTime : 0, laut: stueck ? stueck.volume : 0, keller: keller.map(a => [a.currentTime, a.volume, a.duration]) }; },
    umschalten(){ an = !an; storeSet('juryMusik', an ? 'an' : 'aus'); anwerfen(); },
  };
})();
/** Knopf im GM-Fenster. */
function juryMusikUmschalten(){ JURY_MUSIK.umschalten(); updateGamemaster(); }
