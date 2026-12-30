// @ts-check
/* ═══ MUSIK DER PARTYSPIELE ═════════════════════════════════════════════════
   Gemeinsames Laufwerk fuer Kamera an! (js/kam-musik.js), Nicht mein Koffer! und Identitaeter (hier unten).
   Macht Platz, wenn David spricht. Echte Aufnahmen ohne Schlagzeug, von David freigegeben: Kevin MacLeod
   (incompetech.com), CC BY 4.0. Sein Name steht auf dem Beamer beim Endstand und muss dort bleiben.
   Im Hauptfenster, dort hat der Host geklickt. <audio> statt Web Audio, das darf auch bei file:// laden.
   Die Jury hat ihr eigenes Laufwerk (js/jury-musik.js), dort laeuft die Waschmaschine mit. */
/** @param {{speicher:string, name:string, stuecke:Record<string,string[]>, laut?:number, welches:() => string, ziel:() => number}} o
 *  stuecke: je Stimmung ein oder mehrere Stuecke im Wechsel; ziel: wie laut gerade, 0 = gar nicht (nur gefragt, wenn der Ton an ist) */
function spielMusik(o){
  const LAUT = o.laut || .5;
  let an = storeGet(o.speicher) !== 'aus', pegel = 0, uhr = 0, art = '', wartet = false;
  /** @type {HTMLAudioElement|null} */ let stueck = null;
  /** Wo war jede Stimmung? Sonst hoerte man nach jedem Zwischenspiel wieder denselben Anfang. @type {Record<string,{nr:number,zeit:number}>} */
  const stelle = {};
  const ziel = () => an && SFX.enabled ? o.ziel() : 0;
  function still(){
    if (stueck) { stueck.pause(); stelle[art].zeit = stueck.ended || stueck.error ? 0 : stueck.currentTime; }
    stueck = null; pegel = 0;
  }
  function aus(){ still(); clearInterval(uhr); uhr = 0; }
  function schritt(){
    const neu = o.welches(), wechsel = !!stueck && art !== neu, z = wechsel ? 0 : ziel();
    pegel += Math.max(-.09, Math.min(.05, z - pegel));
    if (!z && pegel < .01) { if (!wechsel) { aus(); return; } still(); }
    if (wartet) return;
    if (stueck && (stueck.ended || stueck.error)) { stueck = null; stelle[art].nr++; stelle[art].zeit = 0; }
    if (!stueck) {
      const l = o.stuecke[art = neu], st = stelle[neu] = stelle[neu] || { nr: 0, zeit: 0 }, a = stueck = new Audio(l[st.nr % l.length]);
      a.volume = 0;
      if (st.zeit) a.currentTime = st.zeit;
      a.play().catch(e => {
        // Nach einem Neuladen ohne Klick sperrt der Browser den Ton: beim naechsten Klick noch einmal.
        if (e.name !== 'NotAllowedError') { if (e.name !== 'AbortError') console.warn('Musik (' + o.name + '):', e.message); return; }
        if (wartet) return;
        wartet = true;
        window.addEventListener('pointerdown', () => { wartet = false; aus(); anwerfen(); }, { once: true });
      });
    }
    stueck.volume = LAUT * Math.max(0, Math.min(1, pegel));
  }
  /** Bei jedem Zeichnen des Spiels: laeuft sie noch nicht und soll sie, geht sie an. */
  function anwerfen(){ if (!uhr && ziel()) { uhr = window.setInterval(schritt, 100); schritt(); } }
  return { anwerfen, get an(){ return an; }, umschalten(){ an = !an; storeSet(o.speicher, an ? 'an' : 'aus'); anwerfen(); updateGamemaster(); },
    /** Fuer die Pruefung: was laeuft gerade? */
    get lage(){ return { laeuft: !!uhr, pegel, art, stueck: stueck && stueck.src, zeit: stueck ? stueck.currentTime : 0 }; } };
}

/* ── Nicht mein Koffer! ── halle: Vibraphon und Bass mit Klicken wie vom Gepaeckband; heimlich: Floete, wenn jemand
   an fremde Koffer geht oder blind greift; feier: schraeges Klavier ab der Siegerehrung */
const KOF_MUSIK = spielMusik({
  speicher: 'kofMusik', name: 'Nicht mein Koffer!',
  stuecke: { halle: ['vendor/musik/kof-halle.mp3'], heimlich: ['vendor/musik/kof-heimlich.mp3'], feier: ['vendor/musik/kof-feier.mp3'] },
  welches(){
    const s = kofState;
    if (['ehrung', 'schau', 'done'].includes(s.phase)) return 'feier';
    return s.phase === 'unterschieben' || kofFin('griff') || (s.phase === 'koffer' && s.schritt === 'wer') ? 'heimlich' : 'halle';
  },
  ziel(){
    const s = kofState;
    if (!s.active || !screenActive('kof-screen') || s.steht) return 0;
    if (s.phase === 'film') return .3;                               // David spricht fast durchgehend
    if (kofStimmeLaeuft) return s.phase === 'ehrung' ? .16 : .42;
    if (s.phase === 'ehrung') return .2;                             // Applaus gehoert dem Podium
    if (s.phase === 'done') return .6;
    if (s.phase === 'koffer' && s.schritt !== 'roentgen' && s.schritt !== 'wer') return .55;   // hier rumpelt das Band und der Deckel
    if (kofFin('schredder', 'letzte')) return .4;
    return kofEingabeArt() && s.zeitEnde && s.zeitEnde - Date.now() < 5000 ? .55 : .9;
  },
});
/** Knopf im GM-Fenster. */
function kofMusikUmschalten(){ KOF_MUSIK.umschalten(); }

/* ── Identitaeter ── revier: Saxophon wie im alten Kriminalfilm; verhoer: Kontrabass allein, im Wechsel mit dem
   Saxophon, weil die Runden lang sind; feier: Klavier und Tuba */
const IDT_MUSIK = spielMusik({
  speicher: 'idtMusik', name: 'Identitäter',
  stuecke: { revier: ['vendor/musik/idt-revier.mp3'], verhoer: ['vendor/musik/idt-verhoer.mp3', 'vendor/musik/idt-revier.mp3'], feier: ['vendor/musik/idt-feier.mp3'] },
  welches(){
    const p = idtState.phase;
    return ['intro', 'film'].includes(p) ? 'revier' : ['ehrung', 'highlight', 'done'].includes(p) ? 'feier' : 'verhoer';
  },
  ziel(){
    const s = idtState;
    if (!s.active || !screenActive('idt-screen')) return 0;
    /* David spricht: lauter als bei den anderen, rund 13 dB unter ihm. Verdeckt, was von seinem Neffen in der Aufnahme uebrig ist (30.12.2026) */
    if (s.phase === 'film') return .62;
    if (idtStimmeLaeuft) return s.phase === 'ehrung' ? .4 : .66;
    if (s.phase === 'ehrung') return .2;
    if (s.phase === 'done') return .6;
    if (s.schritt === 'aufloesung' && (s.phase === 'fall' || s.phase === 'ring')) return .4;   // die Enthuellung bringt ihre eigenen Klaenge mit
    return s.phase === 'fall' ? .7 : .9;                             // hier wird vorgelesen
  },
});
/** Knopf im GM-Fenster. */
function idtMusikUmschalten(){ IDT_MUSIK.umschalten(); }
