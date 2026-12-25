// @ts-check
/* ═══ KAMERA AN!: MUSIK ═════════════════════════════════════════════════════
   Laeuft vom Film bis zum Endstand und macht Platz, wenn der Chef spricht. Echte Aufnahmen, keine gerechneten
   Klaenge, keine Pauken (Davids Geschmack). Drei Stuecke von Kevin MacLeod (incompetech.com), CC BY 4.0: sein Name
   steht auf dem Beamer beim Endstand (mainscreen/kam-buehne.js) und muss dort bleiben. Im Hauptfenster, dort hat der Host geklickt.
   Aufbau wie js/jury-musik.js: <audio> statt Web Audio, das darf auch bei file:// laden. */
const KAM_MUSIK = (() => {
  /** warten: Film und Lobby, spiel: die Runden, feier: ab der Befoerderung */
  const STUECKE = { warten: 'vendor/musik/kam-warten.mp3', spiel: 'vendor/musik/kam-spiel.mp3', feier: 'vendor/musik/kam-feier.mp3' };
  const LAUT = .5;
  let an = storeGet('kamMusik') !== 'aus', pegel = 0, uhr = 0, art = '', wartet = false;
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
  /** @returns {'warten'|'spiel'|'feier'} */
  const welches = () => ['intro', 'film'].includes(kamState.phase) ? 'warten' : ['ehrung', 'schau', 'done'].includes(kamState.phase) ? 'feier' : 'spiel';
  function schritt(){
    const neu = welches(), wechsel = !!stueck && art !== neu, z = wechsel ? 0 : ziel();
    pegel += Math.max(-.09, Math.min(.05, z - pegel));
    if (!z && pegel < .01) { if (!wechsel) { still(); return; } if (stueck) stueck.pause(); stueck = null; pegel = 0; }
    if (wartet) return;
    if (!stueck || stueck.ended || stueck.error) {
      const a = stueck = new Audio(STUECKE[art = neu]);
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
