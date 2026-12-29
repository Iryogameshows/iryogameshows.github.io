// @ts-check
/* ═══ KAMERA AN!: MUSIK ═════════════════════════════════════════════════════
   Laeuft vom Film bis zum Endstand und macht Platz, wenn der Chef spricht. Laufwerk, Herkunft und Namensnennung:
   js/spiel-musik.js. Der Name steht auf dem Beamer beim Endstand (mainscreen/kam-buehne.js). */
const KAM_MUSIK = spielMusik({
  speicher: 'kamMusik', name: 'Kamera an!',
  /* warten: Film und Lobby, spiel: die Runden, feier: ab der Befoerderung */
  stuecke: { warten: ['vendor/musik/kam-warten.mp3'], spiel: ['vendor/musik/kam-spiel.mp3'], feier: ['vendor/musik/kam-feier.mp3'] },
  welches: () => ['intro', 'film'].includes(kamState.phase) ? 'warten' : ['ehrung', 'schau', 'done'].includes(kamState.phase) ? 'feier' : 'spiel',
  ziel(){
    const s = kamState;
    if (!s.active || !screenActive('kam-screen') || s.haltRest >= 0) return 0;
    if (kamStimmeLaeuft) return s.phase === 'ehrung' ? .16 : .42;
    if (s.phase === 'ehrung') return .2;                            // Beifall und Bommel gehoeren dem Podium
    if (s.phase === 'done') return .6;
    if (['wusch', 'an'].includes(s.schritt)) return .5;             // hier knallen Tueren
    return s.schritt === 'zug' && s.bis && s.bis - Date.now() < 3500 ? .55 : .9;
  },
});
/** Knopf im GM-Fenster. */
function kamMusikUmschalten(){ KAM_MUSIK.umschalten(); }
