// @ts-check
/* ═══ KAMERA AN!: MUSIK ═════════════════════════════════════════════════════
   Warteschleife: laeuft vom Film bis zum Endstand und macht Platz, wenn der Chef spricht. Echte Aufnahmen, keine
   gerechneten Klaenge, keine Pauken (Davids Geschmack). Im Hauptfenster, dort hat der Host geklickt.
   Aufbau wie js/jury-musik.js: <audio> statt Web Audio, das darf auch bei file:// laden. */
const KAM_MUSIK = (() => {
  const STUECKE = ['vendor/musik/jury-cafe.mp3'];
  const LAUT = .5;
  let an = storeGet('kamMusik') !== 'aus', pegel = 0, uhr = 0, nr = 0, wartet = false;
  /** @type {HTMLAudioElement|null} */ let stueck = null;
  function still(){ if (stueck) stueck.pause(); stueck = null; pegel = 0; clearInterval(uhr); uhr = 0; }
  /** Wie laut gerade? 0 = gar nicht. */
  function ziel(){
    const s = kamState;
    if (!an || !SFX.enabled || !s.active || !screenActive('kam-screen') || s.haltRest >= 0) return 0;
    if (kamStimmeLaeuft) return s.phase === 'ehrung' ? .16 : .42;
    if (s.phase === 'ehrung') return .2;                            // Beifall und Bommel gehoeren dem Podium
    if (s.phase === 'done') return .6;
    if (['wusch', 'an'].includes(s.schritt)) return .5;             // hier knallen Tueren
    return s.schritt === 'zug' && s.bis && s.bis - Date.now() < 3500 ? .55 : .9;
  }
  function schritt(){
    const z = ziel();
    pegel += Math.max(-.09, Math.min(.05, z - pegel));
    if (!z && pegel < .01) { still(); return; }
    if (wartet) return;
    if (!stueck || stueck.ended || stueck.error) {
      const a = stueck = new Audio(STUECKE[nr++ % STUECKE.length]);
      a.volume = 0;
      a.play().catch(e => {
        // Nach einem Neuladen ohne Klick sperrt der Browser den Ton: beim naechsten Klick noch einmal.
        if (e.name !== 'NotAllowedError') { if (e.name !== 'AbortError') console.warn('Musik (Kamera an!):', e.message); return; }
        if (wartet) return;
        wartet = true;
        window.addEventListener('pointerdown', () => { wartet = false; still(); anwerfen(); }, { once: true });
      });
    }
    stueck.volume = LAUT * Math.max(0, Math.min(1, pegel));
  }
  function anwerfen(){ if (!uhr && ziel()) { uhr = window.setInterval(schritt, 100); schritt(); } }
  return { anwerfen, get an(){ return an; }, get lage(){ return { laeuft: !!uhr, pegel, stueck: stueck && stueck.src }; }, umschalten(){ an = !an; storeSet('kamMusik', an ? 'an' : 'aus'); anwerfen(); } };
})();
/** Knopf im GM-Fenster. */
function kamMusikUmschalten(){ KAM_MUSIK.umschalten(); updateGamemaster(); }
