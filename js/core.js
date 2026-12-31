// @ts-check
/* Gemeinsame Basis: Sound, Logos, Screenwechsel, Overlays, Medien,
   Gamemaster-Grundlagen, Fragen-Editor, Bestenliste, Accounts, Host-Notizen.

   Herausgeloest aus index.html (Zeilen 2122-3268). Die Dateien sind klassische
   Skripte, kein type="module": die App haengt an rund 330 Inline-Handlern im
   Markup, und die finden ihre Funktionen nur im globalen Scope. Die Ladereihen-
   folge in index.html entspricht exakt der frueheren Reihenfolge in der Datei. */
/* ── Speicher ──────────────────────────────────────────────────────────────
   localStorage kann nicht nur fehlschlagen, es wirft: bei einer per Doppel-
   klick geoeffneten Datei (file://), bei gesperrtem Seitenspeicher, im
   privaten Fenster oder wenn das Kontingent voll ist. Weil das Skript auf
   oberster Ebene laeuft, haette eine einzige ungefangene Exception frueher
   den kompletten Block sterben lassen und die App waere gar nicht gestartet.

   Deshalb stand um jeden einzelnen Zugriff ein eigenes try/catch - 35 Stueck
   ueber zehn Dateien verteilt, jedes mit derselben stillen Annahme. Diese
   vier Helfer halten das Wissen an einer Stelle: sie werfen nie. Ein
   fehlgeschlagenes Lesen liefert den Rueckfallwert, ein fehlgeschlagenes
   Schreiben meldet false - die App laeuft dann eben ohne Gedaechtnis weiter,
   statt abzustuerzen.

   storeGet/storeSet arbeiten mit rohen Zeichenketten, storeGetJson/
   storeSetJson serialisieren. Fehlender Schluessel und kaputter Inhalt
   liefern beide den Rueckfallwert - fuer die Aufrufer ist das dasselbe:
   "nichts Brauchbares gespeichert". */
function storeGet(key, fallback = null) {
  try { const v = localStorage.getItem(key); return v === null ? fallback : v; }
  catch { return fallback; }
}
function storeSet(key, value) {
  try { localStorage.setItem(key, String(value)); return true; } catch { return false; }
}
function storeGetJson(key, fallback = null) {
  try { const s = localStorage.getItem(key); return s === null ? fallback : JSON.parse(s); }
  catch { return fallback; }
}
function storeSetJson(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
}
function storeRemove(key) { try { localStorage.removeItem(key); } catch {} }

/* Spieldaten aus einem Editor speichern - und laut werden, wenn es nicht
   geht. Alle Shows teilen sich die rund 5 MB des localStorage; ein einziges
   Handyfoto oder Video in einem Medienfeld (setMediaSlot verkleinert nicht)
   reicht, damit das Schreiben scheitert. storeSetJson meldet dann nur false.
   Bis 2026-10-21 hat das allein wwmSave ausgewertet - bei DDF, TP, WWDS, Feud,
   Intro und Preis ist heiss standen die Aenderungen im Editor, waren nach dem
   Neuladen aber still weg. Ein Hinweis je Fehlschlag-Strecke reicht: der
   Editor ruft das bei jedem Tastendruck. Klappt das Speichern wieder (z. B.
   Video entfernt), wird der Merker frei - sonst bliebe ein spaeteres
   Scheitern wieder stumm.
   @param {string} key @param {any} value @param {string} was  z. B. "Die DDF-Fragen"
   @returns {boolean} */
const storeVollGewarnt = new Set();
function storeSaveData(key, value, was) {
  const ok = storeSetJson(key, value);
  if (ok) storeVollGewarnt.delete(key);
  else if (!storeVollGewarnt.has(key)) {
    storeVollGewarnt.add(key);
    alert(`${was} konnten nicht gespeichert werden - der Speicher ist voll (meist zu große Bilder oder Videos). Nach dem Neuladen wären die Änderungen weg. Tipp: exportieren.`);
  }
  return ok;
}

/* ── Mischen ───────────────────────────────────────────────────────────────
   Fisher-Yates. Der naheliegende Einzeiler sort(() => Math.random() - .5)
   mischt nachweislich schief: Vergleichsfunktionen muessen konsistent sein,
   eine zufaellige ist es nicht, und je nach Sortierverfahren bleiben Elemente
   ueberdurchschnittlich oft in ihrer Ausgangsposition. Bei fuenf Fragen faellt
   das im Spiel auf. Diese Variante zieht fuer jede Position gleichverteilt.

   shuffled() gibt eine neue Liste zurueck und laesst die Vorlage in Ruhe -
   die Aufrufer mischen durchweg Fragenbestaende, die erhalten bleiben muessen. */
function shuffled(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
/* Dieselbe Mischung, aber nur die Positionen 0..n-1 - fuer Spiele, die ihre
   Reihenfolge als Index-Liste fuehren statt die Fragen selbst umzusortieren. */
function shuffledIndices(n) { return shuffled(Array.from({ length: n }, (_, i) => i)); }

/* ── Rundenuhr ─────────────────────────────────────────────────────────────
   "Der Duemmste fliegt" und "Der Preis ist heiss" zaehlen dieselbe Rundenzeit
   herunter. Beide Umsetzungen waren zeichengleich - nur Praefix und Element-ID
   unterschieden sich. Jetzt fuehren beide hierher.

   Erwartet an state: roundTime (Startwert), timer, timeUp, timerInt. */
function startRoundClock(state, elId) {
  stopRoundClock(state, elId);
  state.timer = state.roundTime;
  state.timeUp = false;
  const el = document.getElementById(elId);
  if (!el) return;
  const tick = () => {
    el.textContent = state.timer > 0 ? `⏱ ${state.timer}s` : '⏱ Zeit um!';
    el.style.color = state.timer <= 5 && state.timer > 0 ? '#e23b3b' : '';
    // timeUp vor dem Stoppen setzen: stopRoundClock() loescht die Anzeige nur,
    // solange die Zeit nicht abgelaufen ist - sonst verschwindet "Zeit um!"
    // im selben Moment, in dem es erscheinen soll.
    // GM-Fenster nachziehen, damit dort "Zeit abgelaufen" steht - es zeigt
    // keine Sekunden (das Gamepad laedt sonst jede Sekunde neu, siehe wwds.js).
    if (state.timer <= 0) { state.timeUp = true; stopRoundClock(state, elId); updateGamemaster(); return; }
    state.timer--;
  };
  tick();
  state.timerInt = setInterval(tick, 1000);
  updateGamemaster();
}
function stopRoundClock(state, elId) {
  if (state.timerInt) { clearInterval(state.timerInt); state.timerInt = null; }
  const el = document.getElementById(elId);
  if (el && !state.timeUp) el.textContent = '';
}

/* ── Massen-Eingabe in den Editoren ────────────────────────────────────────
   "Der Duemmste fliegt" und "Der Preis ist heiss" haben beide einen Kasten,
   in den man viele Zeilen auf einmal einfuegt. Beide hatten ihre eigene
   Trennlogik - und die liefen auseinander: DDF trennte bei #, /, |, Tabulator
   und Semikolon, PIH nur bei #, | und /. Wer eine Tabelle aus einem
   Tabellenprogramm in den Preis-Editor einfuegte (Spalten per Tabulator),
   bekam alles in einer Spalte. Jetzt gilt fuer beide dieselbe Regel.

   "#" hat Vorrang vor allen anderen Trennern, damit ein "/" im Text heil
   bleibt - "km/h" als Antwort, "Kaffee/Tee" als Artikelname. Ohne Trenner ist
   die ganze Zeile die linke Seite. */
function splitBulkLine(line) {
  const m = line.match(/^(.*?)\s*#\s*(.*)$/) || line.match(/^(.*?)\s*[/|\t;]\s*(.*)$/);
  return m ? { left: m[1].trim(), right: m[2].trim() } : { left: line.trim(), right: '' };
}
/* Inhalt eines Massen-Eingabefelds als getrimmte, nicht leere Zeilen.
   null, wenn es das Feld nicht gibt. */
function bulkLines(textareaId) {
  const t = fieldEl(textareaId);
  if (!t) return null;
  return t.value.split('\n').map(s => s.trim()).filter(Boolean);
}
/* Das Markup des Kastens. Lag vorher zweimal fast wortgleich im JS, samt
   eines 230 Zeichen langen Inline-Styles fuer das Textfeld - der steht jetzt
   als .bulk-box in styles.css. placeholder wird bewusst nicht maskiert: die
   Aufrufer geben dort feste eigene Texte mit &#10; als Zeilenumbruch mit. */
function bulkPanelHtml({ id, label, placeholder, onAdd }) {
  return `<div class="bulk-box">
    <label>${label}</label>
    <textarea id="${id}" rows="8" placeholder="${placeholder}"></textarea>
    <div class="bulk-actions">
      <button class="btn btn-accent btn-sm" onclick="${onAdd}">Hinzufügen</button>
      <span class="bulk-hint">wird ans Ende angehängt</span>
    </div>
  </div>`;
}

/* ── Runden-Kanal (Firebase) ───────────────────────────────────────────────
   "Der Duemmste fliegt" sammelt Stimmen, "Der Preis ist heiss" sammelt
   Gebote. Technisch ist das dasselbe: ein Zweig in der Datenbank, an dem
   genau ein Listener haengt, der pro Runde neu angehaengt wird. Beide Spiele
   hatten dafuer eine eigene, strukturgleiche Umsetzung - nur Pfad,
   Unterschluessel und Rueckruf unterschieden sich.

   Auf den Zeitpunkt kommt es an: der Listener darf erst haengen, wenn die
   neue Runde geschrieben ist. Haengt er frueher, liefert er beim Start noch
   die Eingaben der vorigen Runde und die zaehlen mit.

   open()  legt den Zweig einmalig an und gibt ihn zurueck; scheitert das
           (keine Verbindung), bleibt er null und alles Weitere tut nichts -
           das Spiel laeuft dann ohne Handys weiter.
   .ref    ist der bereits geoeffnete Zweig oder null, ohne ihn anzulegen.
           Zum Aufraeumen: wer nie verbunden war, soll beim Beenden auch
           nichts in die Datenbank schreiben. */
function makeRoundChannel(path, childKey, onData) {
  let ref = null, cb = null;
  const ch = {
    open() {
      if (ref) return ref;
      try {
        if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
        ref = firebase.database().ref(path);
      } catch { ref = null; }
      return ref;
    },
    get ref() { return ref; },
    attach() {
      ch.detach();
      if (!ref) return;
      cb = ref.child(childKey).on('value', snap => onData(snap.val() || {}));
    },
    detach() {
      if (ref && cb) ref.child(childKey).off('value', cb);
      cb = null;
    },
  };
  return ch;
}

/* ── Formularfelder ────────────────────────────────────────────────────────
   document.getElementById() liefert HTMLElement - dass dahinter ein Eingabe-
   feld steckt, weiss nur der Aufrufer. Deshalb steht in der App rund 160-mal
   ein .value oder .checked auf einem Element, dessen Typ nicht feststeht.
   Zwei Folgen: die Typpruefung kann dort nichts sagen, und fehlt das Element
   (Tippfehler in der ID, Screen noch nicht aufgebaut), wirft der Zugriff.

   Diese vier Helfer geben dem Aufrufer beides - einen festen Typ und ein
   definiertes Verhalten, wenn es das Feld nicht gibt. */

/** Das Eingabefeld zu einer ID, oder null.
 *  @param {string} id
 *  @returns {HTMLInputElement|null} */
function fieldEl(id) {
  return /** @type {HTMLInputElement|null} */ (document.getElementById(id));
}
/** Inhalt eines Eingabefelds. Fehlt das Feld, kommt der Rueckfallwert.
 *  @param {string} id
 *  @param {string} [fallback]
 *  @returns {string} */
function fieldVal(id, fallback = '') {
  const el = fieldEl(id);
  return el ? el.value : fallback;
}
/** Zustand eines Kontrollkaestchens. Fehlt es, gilt es als nicht angehakt.
 *  @param {string} id
 *  @returns {boolean} */
function fieldChecked(id) {
  const el = fieldEl(id);
  return !!(el && el.checked);
}
/** Setzt den Inhalt eines Eingabefelds. Fehlt das Feld, passiert nichts -
 *  ein Vorbelegen ist nie so wichtig, dass dafuer ein Screen abbrechen darf.
 *  @param {string} id
 *  @param {string|number} value
 *  @returns {boolean} ob gesetzt wurde */
function fieldSet(id, value) {
  const el = fieldEl(id);
  if (!el) return false;
  el.value = String(value);
  return true;
}

/* Dieselbe Geschichte fuer Anzeigen statt Eingaben: rund 17-mal steht im
   Projekt document.getElementById(id).textContent = wert. Fehlt das Element,
   wirft auch das - und mit einer Zahl auf der rechten Seite wandelt der
   Browser zwar still um, die Typpruefung meldet es aber zu Recht an. */

/** Schreibt einen Text in ein Element. Fehlt es, passiert nichts.
 *  @param {string} id
 *  @param {string|number} value
 *  @returns {boolean} ob geschrieben wurde */
function setText(id, value) {
  const el = document.getElementById(id);
  if (!el) return false;
  el.textContent = String(value);
  return true;
}

/** Schreibt Markup in ein Element. Fehlt es, passiert nichts.
 *
 *  Das Gegenstueck zu setText fuer die rund 30 Stellen, an denen ein fertig
 *  gebautes HTML-Stueck in einen Container geht. Der Name sagt zugleich, dass
 *  hier Markup erwartet wird: was aus Benutzereingaben kommt, muss vorher
 *  durch escapeHtml oder escAttr - das nimmt diese Funktion niemandem ab.
 *  @param {string} id
 *  @param {string} html
 *  @returns {boolean} ob geschrieben wurde */
function setHtml(id, html) {
  const el = document.getElementById(id);
  if (!el) return false;
  el.innerHTML = html;
  return true;
}

/** Blendet ein Element ein oder aus. Fehlt es, passiert nichts.
 *
 *  Eingeblendet wird mit '' und nicht mit 'block' oder 'flex': das nimmt den
 *  Inline-Wert weg und laesst wieder gelten, was in styles.css steht. Ein fest
 *  eingetragenes display wuerde dort jede spaetere Aenderung aushebeln - und
 *  zwar still, weil ein Inline-Style jede Regel schlaegt.
 *  @param {string} id
 *  @param {boolean} visible
 *  @returns {boolean} ob geschaltet wurde */
function showEl(id, visible) {
  const el = document.getElementById(id);
  if (!el) return false;
  el.style.display = visible ? '' : 'none';
  return true;
}

/* Dasselbe fuer Klassen. Zwei Muster machten fast alle Vorkommen aus: die
   Frage, ob ein Screen gerade sichtbar ist (20-mal), und eine Klasse setzen
   oder wegnehmen (8-mal). Beide hingen an einem ungesicherten
   getElementById - und der Zugriff in showScreen warf bei einer falschen ID,
   wodurch eine einzige vertippte Screen-ID die ganze Navigation lahmlegte. */

/** Ob der Screen mit dieser ID gerade sichtbar ist. Fehlt er, gilt er als
 *  nicht sichtbar: nach einem Screen zu fragen, den es nicht gibt, ist eine
 *  legitime Frage mit der Antwort "nein" - kein Grund zu werfen.
 *  @param {string} id
 *  @returns {boolean} */
function screenActive(id) {
  const el = document.getElementById(id);
  return !!el && el.classList.contains('active');
}

/** Setzt eine Klasse oder nimmt sie weg. Fehlt das Element, passiert nichts.
 *  @param {string} id
 *  @param {string} cls
 *  @param {boolean} on
 *  @returns {boolean} ob geschaltet wurde */
function setClass(id, cls, on) {
  const el = document.getElementById(id);
  if (!el) return false;
  el.classList.toggle(cls, on);
  return true;
}

// ── SFX ── Synthetisierte Soundeffekte (Web Audio API, keine externen Dateien nötig)
/* ── Spielgeraeusche ──────────────────────────────────────────────────────
   Je Ereignis eine Aufnahme eines echten Vorgangs, keine Komposition. Zwei
   Fassungen davor sind durchgefallen: Oszillatoren und kleine Melodien auf
   echten Instrumenten ("die hoeren sich halt einfach krass ai an", David
   2026-12-23). Er hat die Aufnahmen danach nach Gehoer ausgesucht. Sie stehen
   in vendor/klang.js, geschnitten von tools/klang/baue.mjs. */
const SFX = (() => {
  /** @type {Record<string, {buf:AudioBuffer, an:number}>} */
  const klang = {};
  /** Entpackt vendor/klang.js. OfflineAudioContext, weil der ohne Klick entpacken darf.
   *  @returns {Promise<void>} */
  async function laden(){
    const roh = window.KLANG;
    if (!roh || !window.OfflineAudioContext) return;
    delete window.KLANG;
    const c = new OfflineAudioContext(1, 1, 44100);
    await Promise.all(Object.keys(roh).map(async name => {
      const buf = await c.decodeAudioData(Uint8Array.from(atob(roh[name]), z => z.charCodeAt(0)).buffer);
      // Je nach Browser bleibt vor dem Ton ein Stueck MP3-Vorlauf stehen.
      const d = buf.getChannelData(0); let an = 0;
      while (an < d.length && Math.abs(d[an]) < .02) an++;
      klang[name] = { buf, an: Math.max(0, an / buf.sampleRate - .003) };
    }));
  }
  const bereit = new Promise(ok => window.addEventListener('load', ok)).then(laden).catch(e => console.warn('Klang:', e));

  /** @type {AudioContext|null} */
  let ctx = null;
  /** @type {DynamicsCompressorNode|null} */
  let aus = null;
  function ac(){
    if (!ctx){
      ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'balanced' });   // groesserer Puffer, sonst Aussetzer auf schwachen Rechnern
      /* Sperrt der Browser den Ton bis zum ersten Klick, weckt ihn jeder Klick und jede Taste */
      const wecken = () => { if (ctx && ctx.state !== 'running' && ctx.resume) ctx.resume().catch(() => {}); };
      window.addEventListener('pointerdown', wecken, true); window.addEventListener('keydown', wecken, true);
      aus = ctx.createDynamicsCompressor();
      // Greift nur ein, wenn mehreres uebereinander liegt.
      aus.threshold.value = -8; aus.knee.value = 8; aus.ratio.value = 4;
      aus.attack.value = .004; aus.release.value = .2;
      aus.connect(ctx.destination);
    }
    if (ctx.state === 'suspended' && ctx.resume) ctx.resume();
    return ctx;
  }
  /** @param {string} name @param {number} v Lautstaerke @param {number} [at] Versatz in Sekunden */
  function z(name, v, at){
    const c = ac(), k = klang[name]; if (!k || !aus) return;
    const s = c.createBufferSource(), g = c.createGain();
    s.buffer = k.buf; g.gain.value = v; s.connect(g); g.connect(aus);
    s.start(c.currentTime + .01 + (at || 0), k.an);
  }
  let enabled = storeGet('sfxEnabled') !== 'off';
  return {
    get enabled(){ return enabled; },
    /** Erfuellt, sobald alle Geraeusche entpackt sind. */
    bereit,
    /** Fuer die 3D-Jury am Beamer (juryTonquelle): derselbe Ausgang, derselbe Schalter. */
    ctx(){ return enabled ? ac() : null; },
    toggle(){
      enabled = !enabled;
      storeSet('sfxEnabled', enabled ? 'on' : 'off');
      if (enabled) this.point();   // sofort hoerbar, dass er wieder an ist
      return enabled;
    },
    // Gebuzzert: heller Glockenschlag, aus der ersten Fassung.
    buzz(){ if (enabled) z('buzzer', .4); },
    // Ein Punkt: Glocke der Schreibmaschine am Zeilenende.
    point(){ if (enabled) z('schreibglocke', .86); },
    // Richtig: kleine Klingel, und eine kleine Runde klatscht.
    correct(){ if (enabled){ z('klingel', .8); z('klatschen', .38, .12); } },
    // Falsch: zwei Toene abwaerts, aus der ersten Fassung.
    wrong(){ if (enabled) z('falsch', .4); },
    // Uhr laeuft: eine Taste der Schreibmaschine.
    tick(){ if (enabled) z('taste', .5); },
    // Sieg: Applaus. Der grosse: der letzte Akkord einer Bigband, live im Club.
    fanfare(big){ if (enabled) z(big ? 'bigband' : 'beifall', big ? .48 : .65); },
    /** Alle Geraeusche der Reihe nach - zum Probehoeren im Menue.
     *  @returns {boolean} false, wenn der Ton gerade aus ist */
    preview(){
      if (!enabled) return false;
      /** @type {{name:string, ms:number}[]} */
      const folge = [{name:'buzz',ms:0},{name:'point',ms:1300},{name:'correct',ms:2600},
                     {name:'wrong',ms:5400},{name:'tick',ms:6600},{name:'tick',ms:7300},{name:'fanfare',ms:8200}];
      folge.forEach(f => setTimeout(() => {
        if (f.name === 'fanfare') this.fanfare(false); else this[f.name]();
      }, f.ms));
      return true;
    },
  };
})();

/** Alle Geraeusche der Reihe nach abspielen. Der Knopf sperrt sich solange
 *  selbst, damit nicht zwei Durchlaeufe uebereinander liegen.
 *  @param {HTMLButtonElement} btn */
function sfxPreview(btn){
  if (btn.disabled) return;
  if (!SFX.preview()){ btn.textContent = '🔇 Ton ist aus'; setTimeout(() => { btn.textContent = '🎧 Töne probehören'; }, 1600); return; }
  const alt = btn.textContent;
  btn.disabled = true; btn.textContent = '🎧 läuft…';
  setTimeout(() => { btn.disabled = false; btn.textContent = alt; }, 13000);
}

// Drei Balken: der oberste voll golden (metallischer Verlauf), die zwei
// darunter nur mit goldenem Rand - das Family-Feud-Logo.
const STAR_SVG = `<svg class="show-icon" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#FFF6E0"/><stop offset="9%" stop-color="#F5CD5E"/><stop offset="45%" stop-color="#DDA828"/><stop offset="100%" stop-color="#A97A10"/>
  </linearGradient></defs>
  <rect x="10" y="10" width="80" height="20" rx="5" fill="url(#sg)"/>
  <rect x="10" y="40" width="80" height="20" rx="5" fill="none" stroke="url(#sg)" stroke-width="4"/>
  <rect x="10" y="70" width="80" height="20" rx="5" fill="none" stroke="url(#sg)" stroke-width="4"/>
</svg>`;

// Vier perspektivische 3D-Spalten, eine leuchtet golden - das Jeopardy-Logo.
const DANGER_SVG = `<svg class="show-icon" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="dg" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#FFE066"/><stop offset="100%" stop-color="#F0B800"/>
  </linearGradient></defs>
  <polygon points="10,18 10,80 24,84 24,14" fill="#3a3f6b"/>
  <polygon points="30,20 30,82 44,86 44,16" fill="url(#dg)"/>
  <polygon points="50,22 50,84 64,88 64,18" fill="#3a3f6b"/>
  <polygon points="70,24 70,86 84,90 84,20" fill="#3a3f6b"/>
</svg>`;

/* Beide handgezeichneten Logos bringen ihren Farbverlauf selbst mit:
   STAR_SVG als <linearGradient id="sg">, DANGER_SVG als "dg". Steht dasselbe
   SVG zweimal im Dokument - und das tut es, sobald eine Menuekachel und ein
   Intro gleichzeitig existieren -, gibt es die id doppelt. `url(#dg)` trifft
   dann das ERSTE Vorkommen, und liegt das in einem abgeschalteten Screen
   (`.screen` ohne `.active`, also display:none), baut der Browser den Verlauf
   gar nicht: der Balken bleibt ungefuellt und ist auf schwarzem Grund weg.

   Genau so fehlte am 2026-09-25 der goldene Balken im Jeopardy-Titel. Deshalb
   bekommt JEDE ausgegebene Kopie ihre eigene id. gameCardIcon machte das fuer
   die anderen Shows schon, nur fuer diese beiden nicht - die gaben das SVG
   unveraendert zurueck. */
let svgGradSeq = 0;
/** @param {string} svg @param {string} id @returns {string} */
function withOwnGradId(svg, id){
  const neu = id + '_' + (++svgGradSeq);
  return svg.split('id="' + id + '"').join('id="' + neu + '"')
            .split('url(#' + id + ')').join('url(#' + neu + ')');
}
/** Das Family-Feud-Logo mit eigener Verlaufs-ID. @returns {string} */
function starSvg(){ return withOwnGradId(STAR_SVG, 'sg'); }
/** Das Jeopardy-Logo mit eigener Verlaufs-ID. @returns {string} */
function dangerSvg(){ return withOwnGradId(DANGER_SVG, 'dg'); }

const TEAM_COLORS = ['red','blue','green'];

// ── LOGO ──
// Das Symbol über dem Schriftzug - je Spiel ein eigenes, gezeichnet in einer
// 80×80-Box mit demselben Gold-Verlauf (url(#goldGrad)) wie der Schriftzug.
function logoIconMarkup(icon) {
  switch (icon) {
    case 'wwm': // Person am angewinkelten Studio-Monitor mit vier gleichen A/B/C/D-Pillen (Wer wird Millionär)
      return `<circle cx="40" cy="13" r="11" fill="url(#goldGrad)"/>
        <path d="M18,50 Q18,29 40,29 Q62,29 62,50 Z" fill="url(#goldGrad)"/>
        <polygon points="10,49 70,49 65,77 15,77" fill="url(#goldGrad)"/>
        <polygon points="14,52.5 66,52.5 61.5,73.5 18.5,73.5" fill="#0b0e2c"/>
        <g fill="none" stroke="url(#goldGrad)" stroke-width="1.8">
          <rect x="22" y="56.75" width="16" height="4.5" rx="2.25"/>
          <rect x="42" y="56.75" width="16" height="4.5" rx="2.25"/>
          <rect x="22" y="64.75" width="16" height="4.5" rx="2.25"/>
          <rect x="42" y="64.75" width="16" height="4.5" rx="2.25"/>
        </g>`;
    case 'wwds': // Zwei Teams (je 2 Personen) am Pult, Moderator mittig mit waagerechter Karte (Wer weiß denn sowas)
      return `<g transform="translate(0,10) scale(0.8)">
        <circle cx="12" cy="27" r="5.5" fill="url(#goldGrad)"/><path d="M5.5,49 Q5.5,38 12,38 Q18.5,38 18.5,49 Z" fill="url(#goldGrad)"/>
        <circle cx="28" cy="27" r="5.5" fill="url(#goldGrad)"/><path d="M21.5,49 Q21.5,38 28,38 Q34.5,38 34.5,49 Z" fill="url(#goldGrad)"/>
        <rect x="3" y="48" width="34" height="17" rx="2" fill="url(#goldGrad)"/><rect x="7" y="51" width="26" height="11" rx="1.5" fill="#0b0e2c"/>
        <circle cx="72" cy="27" r="5.5" fill="url(#goldGrad)"/><path d="M65.5,49 Q65.5,38 72,38 Q78.5,38 78.5,49 Z" fill="url(#goldGrad)"/>
        <circle cx="88" cy="27" r="5.5" fill="url(#goldGrad)"/><path d="M81.5,49 Q81.5,38 88,38 Q94.5,38 94.5,49 Z" fill="url(#goldGrad)"/>
        <rect x="63" y="48" width="34" height="17" rx="2" fill="url(#goldGrad)"/><rect x="67" y="51" width="26" height="11" rx="1.5" fill="#0b0e2c"/>
        <circle cx="50" cy="16" r="7" fill="url(#goldGrad)"/><path d="M39,47 Q39,30 50,30 Q61,30 61,47 Z" fill="url(#goldGrad)"/>
        <rect x="39" y="39" width="22" height="11" rx="2" fill="url(#goldGrad)" stroke="#0b0e2c" stroke-width="1.4"/><line x1="43" y1="44.5" x2="57" y2="44.5" stroke="#0b0e2c" stroke-width="1.2" opacity=".6"/>
        <circle cx="39" cy="44.5" r="2.6" fill="url(#goldGrad)"/><circle cx="61" cy="44.5" r="2.6" fill="url(#goldGrad)"/>
      </g>`;
    case 'ddf': // Drei Silhouetten, zwei heben den Arm, der Dritte (rechts) duckt sich - der Dümmste (Der Dümmste fliegt)
      return `<g transform="scale(0.8)">
        <path d="M17,56 Q9,41 7,22" fill="none" stroke="url(#goldGrad)" stroke-width="5" stroke-linecap="round"/>
        <path d="M8,64 Q8,41 20,41 Q32,41 32,64 Z" fill="url(#goldGrad)"/>
        <circle cx="20" cy="33" r="9" fill="url(#goldGrad)"/>
        <path d="M47,56 Q39,41 37,22" fill="none" stroke="url(#goldGrad)" stroke-width="5" stroke-linecap="round"/>
        <path d="M38,64 Q38,41 50,41 Q62,41 62,64 Z" fill="url(#goldGrad)"/>
        <circle cx="50" cy="33" r="9" fill="url(#goldGrad)"/>
        <path d="M68,64 Q68,45 80,45 Q92,45 92,64 Z" fill="url(#goldGrad)"/>
        <circle cx="80" cy="37" r="9" fill="url(#goldGrad)"/>
      </g>`;
    case 'pih': // Preisschild mit Flamme (Der Preis ist heiß)
      return `<path d="M50,20 Q43,11 50,2 Q52,9 58,6 Q63,15 56,20 Z" fill="url(#goldGrad)"/>
        <path d="M28,24 L74,24 L74,72 L28,72 L6,48 Z" fill="url(#goldGrad)"/>
        <circle cx="32" cy="48" r="5.5" fill="#0b0e2c"/>
        <rect x="44" y="37" width="24" height="5" rx="2.5" fill="#0b0e2c"/>
        <rect x="44" y="46" width="24" height="5" rx="2.5" fill="#0b0e2c"/>
        <rect x="44" y="55" width="14" height="5" rx="2.5" fill="#0b0e2c"/>`;
    case 'tp': // Torte mit sechs Stuecken, drei davon gewonnen (Trivial Pursuit)
      return `<circle cx="40" cy="40" r="34" fill="none" stroke="url(#goldGrad)" stroke-width="5"/>
        <path d="M40,40 L40,6 A34,34 0 0,1 69.4,23 Z" fill="url(#goldGrad)"/>
        <path d="M40,40 L69.4,57 A34,34 0 0,1 40,74 Z" fill="url(#goldGrad)"/>
        <path d="M40,40 L10.6,23 A34,34 0 0,1 40,6 Z" fill="url(#goldGrad)" opacity=".45"/>
        <g stroke="url(#goldGrad)" stroke-width="3" stroke-linecap="round">
          <line x1="40" y1="40" x2="40" y2="6"/><line x1="40" y1="40" x2="69.4" y2="23"/>
          <line x1="40" y1="40" x2="69.4" y2="57"/><line x1="40" y1="40" x2="40" y2="74"/>
          <line x1="40" y1="40" x2="10.6" y2="57"/><line x1="40" y1="40" x2="10.6" y2="23"/>
        </g>
        <circle cx="40" cy="40" r="7" fill="#0b0e2c" stroke="url(#goldGrad)" stroke-width="3"/>`;
    case 'jury': // Handpuppe hinter der Spielleiste haelt eine Kelle mit der 0 hoch (Die Jury spinnt)
      return `<rect x="4" y="60" width="72" height="16" rx="2" fill="url(#goldGrad)"/>
        <path d="M18,60 Q18,42 32,40 Q46,42 46,60 Z" fill="url(#goldGrad)"/>
        <circle cx="32" cy="26" r="15" fill="url(#goldGrad)"/>
        <path d="M17,20 L15,4 L24,12 L32,1 L40,12 L49,4 L47,20 Q32,13 17,20 Z" fill="url(#goldGrad)"/>
        <circle cx="26.5" cy="26" r="2.6" fill="#0b0e2c"/><circle cx="37.5" cy="26" r="2.6" fill="#0b0e2c"/>
        <path d="M25,35 Q32,30 39,35" fill="none" stroke="#0b0e2c" stroke-width="2.6" stroke-linecap="round"/>
        <rect x="60" y="30" width="4.5" height="30" fill="url(#goldGrad)"/>
        <circle cx="62" cy="20" r="13" fill="url(#goldGrad)"/>
        <ellipse cx="62" cy="20" rx="5" ry="7" fill="none" stroke="#0b0e2c" stroke-width="3"/>`;
    case 'idt': // Maske, halb abgenommen: links das Gesicht, rechts darunter der Fingerabdruck (Identitaeter)
      return `<g fill="none" stroke="url(#goldGrad)" stroke-width="3.6" stroke-linecap="round">
          <path d="M44,8 C62,8 74,22 74,42 C74,54 71,65 66,73"/><path d="M45,17 C57,18 65,28 65,42 C65,54 62,66 57,75"/>
          <path d="M46,26 C52,28 56,34 56,42 C56,55 53,67 48,77"/><path d="M46.5,36 C47.5,40 47.5,50 45,62"/>
        </g>
        <path d="M6,14 Q22,4 40,7 L36,20 L41,33 L35,46 L40,59 L34,74 Q18,66 10,46 Q5,30 6,14 Z" fill="url(#goldGrad)"/>
        <path d="M14,31 Q22,24 31,31 Q22,38 14,31 Z" fill="#0b0e2c"/><path d="M12,24 Q21,17 31,23" fill="none" stroke="#0b0e2c" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M18,52 Q26,56 33,50" fill="none" stroke="#0b0e2c" stroke-width="3" stroke-linecap="round"/>`;
    case 'kof': // Koffer im Roentgen: die Schale offen, darin eine Graete (Nicht mein Koffer!)
      return `<path d="M29,17 L29,9 Q29,4 34,4 L46,4 Q51,4 51,9 L51,17" fill="none" stroke="url(#goldGrad)" stroke-width="5"/>
        <path fill-rule="evenodd" d="M12,16 L68,16 Q78,16 78,26 L78,62 Q78,72 68,72 L12,72 Q2,72 2,62 L2,26 Q2,16 12,16 Z M14,23 Q9,23 9,28 L9,60 Q9,65 14,65 L66,65 Q71,65 71,60 L71,28 Q71,23 66,23 Z" fill="url(#goldGrad)"/>
        <rect x="12" y="72" width="10" height="6" rx="2" fill="url(#goldGrad)"/><rect x="58" y="72" width="10" height="6" rx="2" fill="url(#goldGrad)"/>
        <path d="M15,44 Q18,33 31,33 L31,55 Q18,55 15,44 Z" fill="url(#goldGrad)"/><circle cx="22.5" cy="41.5" r="2.4" fill="#0b0e2c"/>
        <path d="M31,44 L58,44 M36,34 L39,44 L36,54 M43,35.5 L46,44 L43,52.5 M50,37.5 L52.5,44 L50,50.5" fill="none" stroke="url(#goldGrad)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M56,44 L66,34 L63.5,44 L66,54 Z" fill="url(#goldGrad)"/>`;
    case 'kam': // Vier Kacheln, in einer steht die Ziege und schaut ueber den Rand zum Nachbarn (Kamera an!)
      return `<path fill-rule="evenodd" fill="url(#goldGrad)" d="M4,8 H37 V37 H4 Z M9,13 V32 H32 V13 Z M43,8 H76 V37 H43 Z M48,13 V32 H71 V13 Z M4,43 H37 V72 H4 Z M9,48 V67 H32 V48 Z M43,43 H76 V72 H43 Z M48,48 V67 H71 V48 Z"/>
        <path d="M14,67 L14,58 Q14,53 20,53 L37,53 L40,46 Q41,42 37,39 Q44,39 46,44 L55,49 Q57,51 54,53 L47,54 L45,62 L42,64 L42,72 L38,72 L38,65 L22,65 L22,72 L18,72 L18,64 Z" fill="url(#goldGrad)" stroke="#0b0e2c" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="46.5" cy="47.6" r="1.7" fill="#0b0e2c"/><path d="M50,54 L49,60" stroke="url(#goldGrad)" stroke-width="2.6" stroke-linecap="round"/>`;
    case 'zed': // Kiste mit angeklebtem Zettel und Fragezeichen (Zum Ersten, zum Duemmsten!)
      return `<path fill-rule="evenodd" fill="url(#goldGrad)" d="M3,20 H77 V74 H3 Z M11,28 V38 H69 V28 Z M11,42 V52 H69 V42 Z M11,56 V66 H69 V56 Z"/><path d="M27,24 L58,20 L61,55 L31,59 Z" fill="#0b0e2c"/><path d="M30,27 L55,23.6 L58,52 L33.5,55.4 Z" fill="url(#goldGrad)"/>
        <path d="M38.5,35 Q39,29.5 44,29.4 Q49.4,29.5 49,34.6 Q48.6,37.6 45.4,39.6 L45.4,43.4" fill="none" stroke="#0b0e2c" stroke-width="3.4" stroke-linecap="round"/><circle cx="45.7" cy="48.6" r="2.2" fill="#0b0e2c"/><path d="M8,8 H72 V14 H8 Z" fill="url(#goldGrad)"/>`;
    case 'vsb': // Bilderrahmen mit Strichmaennchen, darueber ein Klecks (Verschlimmbessert!)
      return `<path fill-rule="evenodd" fill="url(#goldGrad)" d="M3,14 H77 V74 H3 Z M11,22 V66 H69 V22 Z"/><circle cx="30" cy="36" r="6" fill="none" stroke="url(#goldGrad)" stroke-width="3.2"/><path d="M30,42 V53 M30,46 L21,42 M30,46 L39,43 M30,53 L24,62 M30,53 L36,62" fill="none" stroke="url(#goldGrad)" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M58,4 Q63,10 71,8 Q70,15 77,20 Q70,24 71,32 Q66,31 64,34 L64,50 Q61,54 58,50 L58,37 L54,36 L54,42 Q51,46 48.6,42 L49,31 Q43,31 40,25 Q46,21 44,13 Q52,14 58,4 Z" fill="url(#goldGrad)" stroke="#0b0e2c" stroke-width="2.6" stroke-linejoin="round"/>`;
    case 'trophy': // Rangliste - Stern über absteigenden Balken, Gesamtwertung (Turnier)
      return `<path d="M40,5 L43.2,13.6 L52.4,14 L45.2,19.7 L47.6,28.5 L40,23.5 L32.4,28.5 L34.8,19.7 L27.6,14 L36.8,13.6 Z" fill="url(#goldGrad)"/>
        <rect x="14" y="40" width="52" height="10" rx="2.5" fill="url(#goldGrad)"/>
        <rect x="14" y="54" width="40" height="10" rx="2.5" fill="url(#goldGrad)" opacity=".72"/>
        <rect x="14" y="68" width="28" height="10" rx="2.5" fill="url(#goldGrad)" opacity=".5"/>`;
    default: // drei Balken - Family Feud / Menü
      return `<rect x="0" y="0" width="80" height="20" rx="5" fill="url(#goldGrad)"/>
        <rect x="0" y="30" width="80" height="20" rx="5" fill="none" stroke="url(#goldGrad)" stroke-width="6"/>
        <rect x="0" y="60" width="80" height="20" rx="5" fill="none" stroke="url(#goldGrad)" stroke-width="6"/>`;
  }
}
function renderLogo(line1, line2, size2, icon) {
  const fs2 = size2 || 48;
  // Zweite Zeile hing an einer festen Grundlinie (y=110), während ihre
  // Schriftgrösse variabel war - bei der Standardgrösse 48 lief sie deshalb
  // 24px in die Zeile darüber. Grundlinie und viewBox-Höhe richten sich jetzt
  // nach der tatsächlichen Schriftgrösse.
  const y1 = 76;
  const y2 = y1 + Math.round(fs2 * 0.78) + 6;
  const vbH = Math.max(120, y2 + 12);
  let inner;
  if (icon === 'danger') {
    inner = `<svg viewBox="0 0 300 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFE066"/><stop offset="50%" stop-color="#FFD23F"/><stop offset="100%" stop-color="#C6930A"/>
        </linearGradient>
        <linearGradient id="goldText" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFF"/><stop offset="100%" stop-color="#FFE8A0"/>
        </linearGradient>
        <filter id="glow"><feGaussianBlur stdDeviation="3" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <g class="show-icon" transform="translate(121.8,0) scale(0.6)">
        <polygon points="10,18 10,80 24,84 24,14" fill="#3a3f6b"/>
        <polygon points="30,20 30,82 44,86 44,16" fill="url(#goldGrad)"/>
        <polygon points="50,22 50,84 64,88 64,18" fill="#3a3f6b"/>
        <polygon points="70,24 70,86 84,90 84,20" fill="#3a3f6b"/>
      </g>
      <text x="150" y="98" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="32" class="logo-word" fill="url(#goldText)" filter="url(#glow)" letter-spacing="2">${line1}</text>
    </svg>`;
  } else {
    inner = `<svg viewBox="0 0 300 ${line2 ? vbH : 120}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFF6E0"/><stop offset="9%" stop-color="#F5CD5E"/><stop offset="45%" stop-color="#DDA828"/><stop offset="100%" stop-color="#A97A10"/>
        </linearGradient>
        <linearGradient id="goldText" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFF"/><stop offset="100%" stop-color="#FFE8A0"/>
        </linearGradient>
        <filter id="glow"><feGaussianBlur stdDeviation="3" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <g class="show-icon" transform="translate(127,6) scale(0.575)">${logoIconMarkup(icon)}</g>
      ${line2
        ? `<text x="150" y="${y1}" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="22" class="logo-word" fill="url(#goldText)" filter="url(#glow)" letter-spacing="6">${line1}</text>
           <text x="150" y="${y2}" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="${fs2}" class="logo-word" fill="url(#goldText)" filter="url(#glow)" letter-spacing="3">${line2}</text>`
        : `<text x="150" y="98" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="38" class="logo-word" fill="url(#goldText)" filter="url(#glow)" letter-spacing="4">${line1}</text>`
      }
    </svg>`;
  }
  setHtml('main-logo', inner);
  fitLogoWords();
}

/* Mit Design-Richtung tragen die Show-Logos deren Schrift (styles.css,
   --font-logo). Breite Schriften wie Press Start 2P oder Fraktur liefen
   dann ueber die 300er viewBox hinaus - hier auf die Breite gestaucht.
   Erst nach dem Laden der Schrift stimmt die Messung, daher zweimal. */
function fitLogoWords() {
  if (!themeKey()) return;
  const fit = () => document.querySelectorAll('#main-logo text.logo-word').forEach(t => {
    const txt = /** @type {SVGTextElement} */ (t);
    txt.removeAttribute('textLength');
    txt.removeAttribute('lengthAdjust');
    if (txt.getComputedTextLength() > 284) {
      txt.setAttribute('textLength', '284');
      txt.setAttribute('lengthAdjust', 'spacingAndGlyphs');
    }
  });
  fit();
  if (document.fonts) document.fonts.ready.then(fit);
}

// Menü-Karten: das eigene Gold-Logo jedes Spiels statt eines Emojis.
let gameIconSeq = 0;
function gameCardIcon(key){
  if (key === 'feud') return starSvg();
  if (key === 'jeopardy') return dangerSvg();
  // Die Verlaufs-ID muss bei JEDEM Aufruf eine andere sein. Sonst steht
  // dieselbe id mehrfach im Dokument, und url(#...) trifft immer das ERSTE
  // Vorkommen - bei den neuen Intros lag das im versteckten Menue, und das
  // Symbol blieb bis auf einen Punkt unsichtbar.
  const gid = 'cg_' + key + '_' + (++gameIconSeq);
  const grad = `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFF6E0"/><stop offset="9%" stop-color="#F5CD5E"/><stop offset="45%" stop-color="#DDA828"/><stop offset="100%" stop-color="#A97A10"/></linearGradient></defs>`;
  const body = logoIconMarkup(key).split('url(#goldGrad)').join('url(#' + gid + ')');
  return `<svg class="show-icon" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">${grad}${body}</svg>`;
}
function renderMenuIcons(){
  document.querySelectorAll('.menu-card-icon[data-game]').forEach(el => { el.innerHTML = gameCardIcon(el.getAttribute('data-game')); });
  // Die Menuekarten sind divs mit onclick - fuer die Tastatur waren sie damit
  // gar nicht erreichbar: kein Tabstopp, kein Enter. tabindex macht sie
  // anspringbar, Enter und Leertaste loesen denselben Klick aus wie die Maus,
  // role/aria-label sagen Vorlesewerkzeugen, dass es Knoepfe sind und welcher.
  const cards = /** @type {NodeListOf<HTMLElement>} */ (document.querySelectorAll('.menu-card'));
  cards.forEach(card => {
    if (card.dataset.kbdReady) return;
    card.dataset.kbdReady = '1';
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    const title = card.querySelector('.menu-card-title');
    if (title) card.setAttribute('aria-label', title.textContent.trim());
    card.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault(); // Leertaste wuerde sonst die Seite scrollen
      card.click();
    });
  });
}

// Hub-Logo: das IRYO-GAMESHOW-Schild (Blau & Gold) statt Schriftzug + Balken.
/* Das grosse Iryo-Gameshow-Logo.
 *  @param {string} [elId]   wohin (Vorgabe: das Logo oben im Hauptfenster)
 *  @param {string} [breite] CSS-Breite des Bildes
 *  @param {number} [schaerfe] wie viele echte Pixel je CSS-Pixel gezeichnet
 *    werden. 2 reicht fuer das kleine Logo oben; der Wartebildschirm fuellt
 *    einen Beamer und braucht mehr, sonst franst die Schrift aus. */
let hubFontRequested = false;
function renderIryoHubLogo(elId, breite, schaerfe){
  const el = document.getElementById(elId || 'main-logo'); if (!el) return;
  /* Mit gewaehlter Design-Richtung deren eigene Wortmarke (js/theme.js),
     sonst das gezeichnete Schild. */
  const themaLogo = themeLogoHtml(themeKey(), breite || 'min(400px,88vw)');
  if (themaLogo) { el.innerHTML = themaLogo; return; }
  /* Das Canvas kennt nur Schriften, die schon geladen sind. Startet die Seite
     mit einer Design-Richtung, wurde Luckiest Guy nie gebraucht - beim
     Zurueckschalten auf Klassik stuende das Schild dann in Ersatzschrift.
     Einmal anfordern und danach neu zeichnen. */
  if (document.fonts && !hubFontRequested && !document.fonts.check('120px "Luckiest Guy"')) {
    hubFontRequested = true;
    /* Beide Stellen neu, nicht nur den Aufrufer: applyTheme zeichnet Menue
       und Wartebildschirm direkt nacheinander. */
    document.fonts.load('120px "Luckiest Guy"').then(() => {
      if (screenActive('menu-screen') || screenActive('design-screen')) renderIryoHubLogo();
      if (typeof BOARD_IDLE_WIDTH !== 'undefined') renderIryoHubLogo('board-idle', BOARD_IDLE_WIDTH, 4);
    });
  }
  const S = schaerfe || 2, W = 900, H = 500;
  const cv = document.createElement('canvas'); cv.width = W*S; cv.height = H*S;
  const ctx = cv.getContext('2d'); ctx.scale(S,S);
  const octPts = (x,y,w,h,c) => [[x+c,y],[x+w-c,y],[x+w,y+c],[x+w,y+h-c],[x+w-c,y+h],[x+c,y+h],[x,y+h-c],[x,y+c]];
  const rp = (pts,r) => { ctx.beginPath(); const n=pts.length; const m=[(pts[0][0]+pts[1][0])/2,(pts[0][1]+pts[1][1])/2]; ctx.moveTo(m[0],m[1]); for(let i=0;i<n;i++){ const c=pts[(i+1)%n],nx=pts[(i+2)%n]; ctx.arcTo(c[0],c[1],nx[0],nx[1],r);} ctx.closePath(); };
  const oct = (x,y,w,h,c,r) => rp(octPts(x,y,w,h,c),r);
  ctx.save(); ctx.shadowColor='rgba(0,0,0,.45)'; ctx.shadowBlur=26; ctx.shadowOffsetY=8; oct(65,26,770,448,96,28); ctx.fillStyle='#000'; ctx.fill(); ctx.restore();
  oct(65,26,770,448,96,28); let g=ctx.createLinearGradient(0,26,0,474); g.addColorStop(0,'#FBE6A6'); g.addColorStop(.5,'#E9C25A'); g.addColorStop(1,'#C79A34'); ctx.fillStyle=g; ctx.fill(); ctx.lineWidth=2.5; ctx.strokeStyle='rgba(20,15,5,.5)'; ctx.stroke();
  oct(77,38,746,424,86,25); g=ctx.createLinearGradient(0,38,0,462); g.addColorStop(0,'#2f6fbf'); g.addColorStop(1,'#1c4a8f'); ctx.fillStyle=g; ctx.fill();
  oct(91,52,718,396,76,22); g=ctx.createRadialGradient(450,215,50,450,250,430); g.addColorStop(0,'#22345f'); g.addColorStop(1,'#0f1b3a'); ctx.fillStyle=g; ctx.fill();
  ctx.save(); oct(91,52,718,396,76,22); ctx.clip(); ctx.fillStyle='rgba(255,255,255,.07)'; for(let yy=74;yy<440;yy+=30) for(let xx=112;xx<792;xx+=30){ ctx.beginPath(); ctx.arc(xx,yy,2,0,7); ctx.fill(); } ctx.restore();
  const fit = (txt,tw,sp) => { ctx.letterSpacing=sp+'px'; ctx.font='120px "Luckiest Guy", sans-serif'; return 120*tw/ctx.measureText(txt).width; };
  const block = (txt,y,size,sp,stops,side,ol) => { ctx.textAlign='center'; ctx.font='400 '+size+'px "Luckiest Guy", sans-serif'; ctx.letterSpacing=sp+'px'; ctx.lineJoin='round'; const dp=Math.round(size*0.13); ctx.lineWidth=size*0.16; ctx.strokeStyle=ol; ctx.strokeText(txt,450,y+dp); for(let d=dp;d>=1;d--){ ctx.fillStyle=side; ctx.fillText(txt,450,y+d); } ctx.lineWidth=size*0.14; ctx.strokeStyle=ol; ctx.strokeText(txt,450,y); const gg=ctx.createLinearGradient(0,y-size*0.82,0,y+size*0.14); stops.forEach(s=>gg.addColorStop(s[0],s[1])); ctx.fillStyle=gg; ctx.fillText(txt,450,y); };
  block('IRYO',258,Math.min(200,fit('IRYO',500,4)),4,[[0,'#FFF0B0'],[.5,'#F6C23A'],[1,'#D98A12']],'#8a5a08','#5a3a05');
  block('GAMESHOW',372,Math.min(112,fit('GAMESHOW',540,4)),4,[[0,'#FFFFFF'],[.5,'#DCE8FF'],[1,'#A9C4EE']],'#4a5f88','#28324e');
  const sparkle = (x,y,r,rot) => { const i=r*0.17; ctx.save(); ctx.translate(x,y); ctx.rotate((rot||0)*Math.PI/180); ctx.beginPath(); ctx.moveTo(0,-r); ctx.lineTo(i,-i); ctx.lineTo(r,0); ctx.lineTo(i,i); ctx.lineTo(0,r); ctx.lineTo(-i,i); ctx.lineTo(-r,0); ctx.lineTo(-i,-i); ctx.closePath(); ctx.fillStyle='#FFF3C8'; ctx.fill(); ctx.restore(); };
  [[152,128,19,8],[120,190,8,-6],[758,158,15,10],[150,352,12,-8],[766,338,9,12]].forEach(s=>sparkle(s[0],s[1],s[2],s[3]));
  /* Als BILD, nicht als Canvas.

     Das Zuschauerfenster ist eine Spiegelung des Hauptfensters, und gespiegelt
     wird mit cloneNode(). Ein geklontes <canvas> kommt LEER an - die
     gezeichneten Pixel haengen am Zeichenkontext, nicht am Element. Genau
     deshalb blieb der Wartebildschirm dort schwarz, waehrend im Hauptfenster
     das Logo stand; das kleine Show-Logo daneben ist ein SVG und wanderte
     mit. Eine Data-URL in einem <img> ueberlebt den Klon. */
  const img = new Image();
  img.src = cv.toDataURL('image/png');
  img.alt = 'Iryo Gameshow';
  img.style.cssText = 'width:' + (breite || 'min(400px,88vw)') + ';height:auto;filter:drop-shadow(0 6px 24px rgba(0,0,0,.45));';
  el.innerHTML = ''; el.appendChild(img);
}

let finaleQuestions = [];

let questions = [
  { question: "Nenne etwas, das man im Kühlschrank findet.", answers: [
    {text:"Milch",points:35},{text:"Butter",points:25},{text:"Käse",points:18},{text:"Eier",points:12},{text:"Wurst",points:10}]},
  { question: "Nenne einen Grund, warum man zu spät zur Arbeit kommt.", answers: [
    {text:"Verschlafen",points:40},{text:"Stau",points:28},{text:"Bus/Bahn verpasst",points:15},{text:"Auto springt nicht an",points:10},{text:"Kinder",points:7}]},
  { question: "Nenne etwas, das man am Strand macht.", answers: [
    {text:"Schwimmen",points:35},{text:"Sonnenbaden",points:25},{text:"Sandburg bauen",points:18},{text:"Eis essen",points:12},{text:"Volleyball spielen",points:10}]},
  { question: "Nenne ein Tier, das man im Zoo sieht.", answers: [
    {text:"Löwe",points:30},{text:"Elefant",points:25},{text:"Affe",points:20},{text:"Giraffe",points:15},{text:"Tiger",points:10}]},
  { question: "Nenne etwas, das man zum Frühstück isst.", answers: [
    {text:"Brötchen/Brot",points:35},{text:"Müsli/Cornflakes",points:25},{text:"Eier",points:18},{text:"Marmelade",points:12},{text:"Joghurt",points:10}]}
];

let state = {
  teamCount: 2,
  scores: [0,0],
  teamStrikes: [0,0],
  currentTeam: 0,
  currentRound: 0,
  roundPoints: 0,
  strikes: 0,
  revealed: [],
  questionRevealed: false,
  roundQuestions: [],
  editingIndex: -1,
  editingFinale: false,
  editingMedia: [],
  allOut: false,
};

/* ── Rueckgaengig, allgemein ──────────────────────────────────────────────
   Family Feud und Jeopardy hatten von Anfang an ein Undo, die fuenf spaeteren
   Shows nicht. Ein verklickter Punkt liess sich dort nur noch von Hand
   geradebiegen - mitten in der Show.

   Statt fuenfmal denselben Stapel zu schreiben, steht er hier einmal. Er
   kopiert den Spielzustand flach ueber JSON; das reicht, weil in allen
   Zustaenden nur einfache Daten stehen (Zahlen, Zeichenketten, Listen,
   Objekte). Ausgenommen sind Felder, die keine Daten sind - allen voran
   timerInt, das Handle eines laufenden Intervalls: wuerde man es
   zurueckschreiben, liefe der alte Timer weiter und der neue dazu.

   Was Undo NICHT kann: Gesendetes zurueckholen. Was einmal auf den Handys
   stand, stand dort. Der Zustand beim Host stimmt danach wieder, die
   Anzeige auch - mehr verspricht der Knopf nicht.
   @param {() => any} lies       gibt das lebende Zustandsobjekt
   @param {string[]} ueberspringen  Felder, die nicht mitkopiert werden
   @param {() => void} danach    neu zeichnen
   @returns {{save:()=>void, undo:()=>boolean, can:()=>boolean, reset:()=>void}} */
function makeUndo(lies, ueberspringen, danach){
  /** @type {any[]} */
  const stapel = [];
  return {
    save(){
      const o = lies();
      if (!o) return;
      /** @type {any} */
      const kopie = {};
      Object.keys(o).forEach(k => { if (ueberspringen.indexOf(k) < 0) kopie[k] = o[k]; });
      try { stapel.push(JSON.parse(JSON.stringify(kopie))); } catch { return; }
      // Mehr als 40 Schritte braucht niemand, und ein Stapel, der eine ganze
      // Show mitschleppt, kostet nur Speicher.
      if (stapel.length > 40) stapel.shift();
    },
    can(){ return stapel.length > 0; },
    undo(){
      const prev = stapel.pop();
      if (!prev) return false;
      Object.assign(lies(), prev);
      danach();
      return true;
    },
    reset(){ stapel.length = 0; },
  };
}

let actionHistory = [];

function saveSnapshot() {
  actionHistory.push({
    scores: [...state.scores],
    revealed: [...state.revealed],
    roundPoints: state.roundPoints,
    teamStrikes: [...state.teamStrikes],
    currentTeam: state.currentTeam,
    allOut: state.allOut,
  });
}

function undoLast() {
  // Nichts mehr in dieser Runde? Dann den Rundenwechsel selbst (feud.js).
  feudStrikeAbbrechen();   // ein noch wartender Teamwechsel gehoert zum zurueckgenommenen Strike
  if (!actionHistory.length) { feudUndoRound(); return; }
  const prev = actionHistory.pop();
  feudLogAdd('↩ Rückgängig', 'grau');   // Verlauf im Feud-GM (feud.js)
  state.scores = prev.scores;
  state.revealed = prev.revealed;
  state.roundPoints = prev.roundPoints;
  state.teamStrikes = prev.teamStrikes;
  state.currentTeam = prev.currentTeam;
  state.allOut = prev.allOut;
  updateScores(); updateRoundPts(); renderBoard(); updateStrikes(); updateActiveTeam(); updateGamemaster();
}

let finaleState = {
  active: false,
  teams: [],
  questions: [],
  currentTeamIdx: 0,
  currentQ: 0,
  scores: [0, 0],
  teamAnswers: [[], []],
  phase: 'answer',
  revealQ: 0
};

let gamemasterWin = null;
let gmFeudTab = 'question'; // 'question' oder 'order' - welcher Tab im Family-Feud-GM-Fenster aktiv ist
function setGmFeudTab(tab) { gmFeudTab = tab; updateGamemaster(); }

// ── GM-FERNSTEUERUNG FÜR KLICK-OVERLAYS (Intro/Tutorial/Zwischensequenzen) ──
// Alle "Klicken zum Fortfahren"-Overlays im Spiel tragen eine dieser Klassen/IDs.
// Der GM-Button simuliert einfach einen echten Klick darauf - kein Umbau der
// einzelnen Overlay-Funktionen nötig, deckt auch künftige Overlays automatisch ab.
const GM_OVERLAY_SELECTOR = '.intro-overlay, .welcome-overlay, .tut-overlay, .elim-overlay, #kg-overlay, .finale-click-overlay';
/** @returns {HTMLElement|null} */
function gmActiveOverlay() { return /** @type {HTMLElement|null} */ (document.querySelector(GM_OVERLAY_SELECTOR)); }
function gmAdvance() { const el = gmActiveOverlay(); if (el) el.click(); }
function gmSkipTutorial() {
  if (activeTutorialSkip) activeTutorialSkip();
}
let gmPollerStarted = false;
let gmLastOverlayState = '';
// Overlays erscheinen/verschwinden durch normale DOM-Operationen ohne updateGamemaster()
// aufzurufen - ein leichter Poller hält das GM-Fenster trotzdem synchron.
/* Mit im Zustand: ob gerade ein Tutorial läuft. Im Feud-Intro folgen
   Willkommen -> Tutorial -> schwarze Pause ohne Lücke aufeinander; das GM-Panel
   wurde nur beim Wechsel "Overlay da/weg" neu gebaut. Der Knopf "Tutorial
   überspringen" fehlte deshalb während des Tutorials und stand danach noch
   da, ohne etwas zu tun (2026-10-13 im Browser nachgestellt). */
function startGmPoller() {
  if (gmPollerStarted) return;
  gmPollerStarted = true;
  setInterval(() => {
    if (!gamemasterWin || gamemasterWin.closed) return;
    const state = (gmActiveOverlay() ? 'o' : '-') + (activeTutorialSkip ? 't' : '-');
    if (state !== gmLastOverlayState) {
      gmLastOverlayState = state;
      updateGamemaster();
    }
  }, 250);
}

function toggleTeam3() {
  const on = fieldChecked('enable-team3');
  showEl('team3-card', on);
}

function showScreen(id) {
  // Editor-Änderungen sichern, bevor er verlassen wird (die Felder schreiben
  // direkt ins Objekt, ohne selbst zu speichern).
  const leaving = document.querySelector('.screen.active');
  if (leaving && leaving.id === 'wwds-edit-screen' && id !== 'wwds-edit-screen') wwdsSave();
  if (leaving && leaving.id === 'wwm-edit-screen' && id !== 'wwm-edit-screen') wwmSave();
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  setClass(id, 'active', true);
  if (id === 'edit-screen') renderQuestionList();
  if (id === 'jeopardy-edit-screen') renderJeopardyEditor();
  if (id === 'wwm-edit-screen') renderWwmEditor();
  if (id === 'wwm-setup-screen') renderWwmTourTeams();
  if (id === 'wwds-edit-screen') renderWwdsEditor();
  if (id === 'wwds-setup-screen') { wwdsToggleTeam3(); ensureWwdsLobbyConnected(); }
  if (id === 'ddf-edit-screen') renderDdfEditor();
  if (id === 'ddf-setup-screen') { ddfLoadSettings(); renderRosterInputs('ddf'); ensureRosterConnected('ddf'); }
  if (id === 'pih-edit-screen') renderPihEditor();
  if (id === 'pih-setup-screen') { pihLoadSettings(); renderPihRulePick(); renderRosterInputs('pih'); ensureRosterConnected('pih'); }
  if (id === 'jury-edit-screen') renderJuryEditor();
  if (id === 'jury-setup-screen') { juryLoadSettings(); renderRosterInputs('jury'); ensureRosterConnected('jury'); }
  if (id === 'idt-edit-screen') renderIdtEditor();
  if (id === 'idt-setup-screen') { idtLoadSettings(); ensureRosterConnected('idt'); }
  if (id === 'kof-edit-screen') renderKofEditor();
  if (id === 'kof-setup-screen') { kofLoadSettings(); ensureRosterConnected('kof'); }
  if (id === 'kam-edit-screen') renderKamEditor();
  if (id === 'kam-setup-screen') { kamLoadSettings(); ensureRosterConnected('kam'); }
  if (id === 'zed-setup-screen' || id === 'vsb-setup-screen') { const g = id.slice(0, 3); PARTIEN[g].einstellungen(); ensureRosterConnected(g); PARTIEN[g].anzahl(); }
  if (id === 'tp-edit-screen') { tpLoadSettings(); renderTpEditor(); }
  if (id === 'tp-setup-screen') { tpLoadSettings(); tpToggleTeam3(); renderTpCatPreview(); ensureTpLobbyConnected(); }
  /* Zeigt das Zuschauerfenster gerade einen Screen, der fuers Publikum
     gedacht ist? Wenn nicht, steht dort der Wartebildschirm mit dem Logo -
     statt einer schwarzen Flaeche, wie sie David nach dem Umbau auf die
     Whitelist gesehen hat. BOARD_PUBLIC_SCREENS ist dieselbe Liste, aus der
     auch das Popout-CSS gebaut wird; zwei Quellen wuerden auseinanderlaufen. */
  setBoardIdle(!BOARD_PUBLIC_SCREENS.includes(id));
  // Zurueck im Menue ist kein Turnierspiel mehr offen. Sonst schrieb die naechste
  // frei gestartete Show ihr Ergebnis in die Zeile des abgebrochenen Spiels.
  if (id === 'menu-screen') tournamentReleaseActive();
  moveIntroPickerTo(id);
  if (id === 'intro-edit-screen') renderIntroEditor();
  if (id === 'setup-screen') {
    ensureFeudLobbyConnected();
    // Finalfragen gibt es nur per Import - ohne sie endet Feud ohne Finale,
    // das soll vor dem Start zu sehen sein, nicht erst am Ende.
    setText('feud-setup-info', `${questions.length} Fragen · ${finaleQuestions.length} Finalfragen`
      + (finaleQuestions.length ? '' : ' — ohne Finalfragen endet das Spiel ohne Finale'));
  }
  if (id === 'jeopardy-setup-screen') ensureJeopardyLobbyConnected();
  // Jede Show-Einrichtung (nicht nur die erste der Sitzung) holt die Handys in
  // die Lobby und raeumt Teams nach 48 h ohne Teilnahme ab - lobbyNeueShow in
  // buzzer.js. Nur beim Betreten, nicht bei jedem erneuten showScreen.
  if (/(^|-)setup-screen$/.test(id) && id !== 'wwm-setup-screen' && (!leaving || leaving.id !== id)
      && typeof lobbyNeueShow === 'function') lobbyNeueShow();
  if (id === 'reaction-board-screen') renderReactionBoard();
  if (id === 'players-screen') { ensurePlayersConnected(); setPlayersTab(playersTab); }
  if (id === 'tournament-screen') { renderTournament(); updateGamemaster(); }
  if (id === 'tournament-board-screen') renderTournamentBoard();
  if (id === 'result-screen') renderResultLeaderboard();
  if (id === 'menu-screen' && typeof resumeOffer === 'function') resumeOffer();
  if (typeof resumeSaveSoon === 'function') resumeSaveSoon();
  // Eingebettetes GM-Panel nur beim echten Rücksprung zum Hauptmenü wieder
  // ausblenden - bleibt bei internen Übergängen (z.B. Feud → Finale) sichtbar,
  // genau wie das alte Popup-Fenster das auch nie automatisch geschlossen hat.
  if (id === 'menu-screen') setClass('gm-embed-overlay', 'visible', false);
  // Logo per context
  if (id === 'menu-screen' || id === 'design-screen') renderIryoHubLogo();
  else if (id === 'tournament-screen') renderLogo('TURNIER', null, null, 'trophy');
  else if (id.startsWith('jeopardy')) renderLogo('JEOPARDY', null, null, 'danger');
  else if (id.startsWith('wwds')) renderLogo('WER WEISS', 'DENN SOWAS', 22, 'wwds');
  else if (id.startsWith('wwm')) renderLogo('WER WIRD', 'MILLIONÄR', 22, 'wwm');
  else if (id.startsWith('ddf')) renderLogo('DER DÜMMSTE', 'FLIEGT', 22, 'ddf');
  else if (id.startsWith('pih')) renderLogo('DER PREIS', 'IST HEISS', 22, 'pih');
  else if (id.startsWith('jury-')) renderLogo('DIE JURY', 'SPINNT', 34, 'jury');
  else if (id.startsWith('idt-')) renderLogo('IDENTITÄTER', null, null, 'idt');
  else if (id.startsWith('kof-')) renderLogo('NICHT MEIN', 'KOFFER!', 34, 'kof');
  else if (id.startsWith('kam-')) renderLogo('KAMERA AN!', null, null, 'kam');
  else if (id.startsWith('zed-')) renderLogo('ZUM ERSTEN, ZUM DÜMMSTEN!', null, null, 'zed');
  else if (id.startsWith('vsb-')) renderLogo('VERSCHLIMMBESSERT!', null, null, 'vsb');
  else if (id.startsWith('tp-')) renderLogo('TRIVIAL', 'PURSUIT', 22, 'tp');
  else renderLogo('FAMILY', 'FEUD');
  // WWDS-, DDF- und Turnier-Logo etwas größer und ein Stück tiefer.
  const logoBox = /** @type {HTMLElement|null} */ (document.querySelector('.logo'));
  const logoSvg = /** @type {SVGSVGElement|null} */ (document.querySelector('#main-logo svg'));
  const bigLogo = ['zed-setup-screen','vsb-setup-screen','wwm-setup-screen','wwm-edit-screen','wwds-setup-screen','wwds-edit-screen','ddf-setup-screen','ddf-edit-screen','pih-setup-screen','pih-edit-screen','tp-setup-screen','tp-edit-screen','jury-setup-screen','jury-edit-screen','idt-setup-screen','idt-edit-screen','kof-setup-screen','kof-edit-screen','kam-setup-screen','kam-edit-screen','tournament-screen'].includes(id);
  if (logoBox) logoBox.style.marginTop = bigLogo ? '44px' : '';
  if (logoSvg) logoSvg.style.width = bigLogo ? 'min(600px, 92vw)' : '';
  // Vor dem Spielstart traegt die Show ihre eigene Welt (js/spielwelt.js) - nach dem Logo, das sie ersetzt.
  if (typeof weltScreen === 'function') weltScreen(id);
  // Beim Screenwechsel ganz nach oben und den Hoch-Button neu bewerten.
  window.scrollTo(0, 0);
  updateEditorTopBtn();
}

// Blendet einen .black-backdrop aus und entfernt ihn danach. Wie closeOverlay
// unten: wartet NICHT blind auf animationend, weil Browser CSS-Animationen auf
// Fenstern drosseln/pausieren, die gerade im Hintergrund sind (z.B. wenn der
// Host gerade auf den Gamescreen-Popout statt den Mainscreen schaut) - dann
// feuert animationend nie und der Backdrop bleibt für immer schwarz stehen.
// Legt den schwarzen Hintergrund an, der während Intro-/Zwischensequenzen
// verhindert, dass darunterliegende Screens durchblitzen.
function addBlackBackdrop() {
  // Der schwarze Vorhang steht am Anfang JEDES Intro-Laufs - er ist damit das
  // verlaesslichste Signal fuer "die Show faengt an". Von hier an gehoert das
  // Zuschauerfenster dem Spiel, nicht mehr dem Wartebildschirm. Noetig, weil
  // die Intro-Laeufe die Screens direkt umschalten, ohne showScreen().
  setBoardIdle(false);
  const bd = document.createElement('div');
  bd.className = 'black-backdrop';
  document.body.appendChild(bd);
  return bd;
}

/* Wartebildschirm im Zuschauerfenster an oder aus.

   Die Klasse sitzt am <body> - der Mirror kopiert dessen Attribute mit, und
   das Popout entscheidet allein per CSS, ob es das Logo oder den Screen
   zeigt. Kein zweiter Kanal, keine Nachricht zwischen den Fenstern.
   @param {boolean} an */
function setBoardIdle(an){
  document.body.classList.toggle('board-idle', !!an);
  // Ab hier gilt die Design-Richtung, auch wenn der Start an showScreen() vorbeigeht (schwarzer Vorhang).
  if (!an && typeof weltHost === 'function') weltHost('');
}
// Zeigt ein Vollbild-Overlay, das der Host per Klick weiterschaltet - der
// Klick zählt erst nach delayMs, damit ein Doppelklick am Ende der vorigen
// Sequenz nicht ausversehen gleich die nächste überspringt.
function showClickOverlay(className, html, delayMs, onNext, styleOverride) {
  const ov = document.createElement('div');
  ov.className = className;
  if (styleOverride) ov.style.cssText = styleOverride;
  ov.innerHTML = html;
  document.body.appendChild(ov);
  let canClick = false;
  setTimeout(() => { canClick = true; }, delayMs);
  ov.addEventListener('click', () => { if (canClick) closeOverlay(ov, onNext); });
  return ov;
}
function fadeOutBackdrop(bd) {
  if (!bd) return;
  let finished = false;
  const finish = () => { if (finished) return; finished = true; bd.remove(); };
  bd.classList.add('fade-out');
  bd.addEventListener('animationend', (e) => { if (e.target === bd) finish(); });
  setTimeout(finish, 700);
}
function closeOverlay(overlay, onDone) {
  if (!overlay || overlay.dataset.closing === 'true') return;
  overlay.dataset.closing = 'true';
  overlay.style.pointerEvents = 'none';
  overlay.style.animation = 'introOut .5s ease-in forwards';
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    overlay.remove();
    if (typeof onDone === 'function') onDone();
  };
  // Child elements (star SVGs, tile reveals, strike pops, etc.) have their own
  // finite CSS animations whose animationend bubbles up here too — ignore those,
  // only the overlay's own fade-out should trigger the close.
  overlay.addEventListener('animationend', (e) => {
    if (e.target !== overlay) return;
    finish();
  });
  // Safety net: if animationend never fires (tab backgrounded, reduced-motion, etc.)
  // don't leave the overlay stuck forever.
  setTimeout(finish, 700);
}

// ── EINBLENDUNGEN (0-3 Bilder/Videos pro Frage, für alle drei Spiele) ──
// arr ist das media-Array direkt auf der Frage/Clue (per Referenz mutiert,
// daher funktioniert das gleich für ein Live-Objekt wie für ein Temp-Array).
/* Ein Bild auf Bildschirmgroesse herunterrechnen, bevor es als Data-URL im
   Datensatz landet.

   Warum das sein muss: die Spieldaten liegen in localStorage, und das ist je
   nach Browser bei rund 5 MB zu Ende. Ein Ordner mit zwanzig Handyfotos hat
   leicht 60 MB; als Base64 wird daraus noch ein Drittel mehr. storeSetJson
   faengt den Fehler ab und gibt still false zurueck - die Artikel waeren nach
   dem naechsten Neuladen weg, ohne dass es jemand gemerkt haette. Auf der
   Leinwand bringt ein 4000-Pixel-Foto ohnehin nichts.

   PNG behaelt seine Transparenz, solange das Ergebnis klein genug ist. Erst
   wenn es das nicht ist, wird JPEG daraus - dann aber mit weissem Grund,
   sonst werden durchsichtige Stellen schwarz.
   @param {File} file @param {number} maxPx @param {number} quality
   @returns {Promise<string|null>} Data-URL, oder null wenn das Bild nicht lesbar war */
function shrinkImageToDataUrl(file, maxPx, quality) {
  return new Promise(resolve => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const gross = Math.max(img.naturalWidth, img.naturalHeight) || 1;
      const f = Math.min(1, maxPx / gross);
      const w = Math.max(1, Math.round(img.naturalWidth * f));
      const h = Math.max(1, Math.round(img.naturalHeight * f));
      const c = document.createElement('canvas');
      c.width = w; c.height = h;
      const ctx = c.getContext('2d');
      if (!ctx) { URL.revokeObjectURL(url); resolve(null); return; }
      const png = file.type === 'image/png' || file.type === 'image/webp';
      if (!png) { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h); }
      ctx.drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      let out = png ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', quality);
      if (png && out.length > 500000) {
        ctx.globalCompositeOperation = 'destination-over';
        ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h);
        out = c.toDataURL('image/jpeg', quality);
      }
      resolve(out);
    };
    img.onerror = () => { URL.revokeObjectURL(url); resolve(null); };
    img.src = url;
  });
}

function setMediaSlot(arr, slot, input, afterFn) {
  if (!input) { arr[slot] = null; afterFn(); return; }
  const f = input.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    arr[slot] = { type: f.type.startsWith('video') ? 'video' : 'image', data: r.result, name: f.name };
    afterFn();
  };
  r.readAsDataURL(f);
}
/* Quelle fuer src="..." aus Importdateien und localStorage. escAttr verhindert den
   Ausbruch aus dem Attribut; hier kommt dazu, dass nur Daten-URLs (so legt der
   Editor Bilder und Videos ab), http(s) und blob: durchgehen - kein javascript:. */
function safeSrc(v) {
  const s = String(v == null ? '' : v);
  return /^(data:(image|video|audio)[/]|https?:[/][/]|blob:)/i.test(s) ? escAttr(s) : '';
}
function escAttr(s) { return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;'); }

// Wert als JS-Argument in ein onclick="..." schreiben. escAttr allein reicht
// dafür nicht: es lässt ' durch, und ein Name wie O'Brien zerlegt dann den
// Handler. JSON.stringify quotet korrekt, escAttr entschärft anschließend die
// dabei entstehenden " fürs HTML-Attribut.
function escJsArg(v) { return escAttr(JSON.stringify(v == null ? '' : v)); }

/* Eine getippte Zahl lesen, deutsch ODER englisch geschrieben.

   Der Anlass (David, 2026-10-31, zum Zahlenstrahl): "WAS ZUR HOELLE HEISST
   DIE WERTE SIND IN DEZIMALZAHLEN". Der Zahlenstrahl-Editor machte aus
   "1.945" die Zahl 1,945 und aus "2.500" die Zahl 2,5 - er ersetzte nur das
   Komma durch einen Punkt und gab den Rest an Number(). Wer einen Preis oder
   eine Jahreszahl deutsch mit Tausenderpunkt eintippt, bekam damit eine
   Kommazahl, und die Reihe sortierte nach ihr.

   Dieselben Regeln standen schon zweimal im Haus (pihParsePrice in js/pih.js,
   parseEstimate in buzzer/index.html) - der Zahlenstrahl benutzte sie nur
   nicht. Jetzt stehen sie hier, einmal (BAUPLAN 3.9).

   Erkannt wird an der Gruppierung, nicht an der Herkunft:
     "1.299,90" -> 1299.9   Punkt gruppiert, Komma trennt die Nachkommastellen
     "1,299.90" -> 1299.9   umgekehrt, englisch
     "12,5"     -> 12.5     ein Komma ohne Dreiergruppen ist ein Dezimalkomma
     "12.5"     -> 12.5     ein Punkt ohne Dreiergruppen ebenso
     "1.945"    -> 1945     Dreiergruppe: Tausenderpunkt
   "1.945" koennte rechnerisch auch 1,945 sein. Bei Preisen, Jahreszahlen und
   Einwohnerzahlen - wofuer der Zahlenstrahl da ist - ist es das nie.

   Waehrung und Leerzeichen fliegen vorher raus, damit "1.299 €" durchgeht.
   @param {unknown} s @returns {number|null} null, wenn es keine Zahl ist */
/** Name als Firebase-Schluessel: . # $ / [ ] sind dort verboten und werfen
 *  sofort, noch vor jedem .catch ("Dr. No" legte so den Buzzer lahm). Dieselbe
 *  Regel steht in buzzer/index.html (amExcluded).
 *  @param {unknown} n @returns {string} */
function fbSchluessel(n){ return String(n == null ? '' : n).replace(/[.#$/[\]]/g, '_'); }

function parseZahlDe(s){
  let t = String(s == null ? '' : s).trim().replace(/[€\s]/g, '');
  if (!t) return null;
  if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(t))      t = t.replace(/\./g, '').replace(',', '.');
  else if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(t)) t = t.replace(/,/g, '');
  else                                              t = t.replace(',', '.');
  const n = Number(t);
  return isFinite(n) ? n : null;
}

// Schwebende Bild-Vorschau: jedes Element mit data-preview-name (und optional
// einem inneren img/video oder data-preview-src) zeigt beim Hover ein
// vergrößertes Bild samt Dateiname an - so lässt sich jedes eingebaute Bild
// überall im Editor eindeutig identifizieren.
function ensureImgHoverPreview() {
  if (document.getElementById('img-hover-preview')) return;
  const el = document.createElement('div');
  el.id = 'img-hover-preview';
  el.innerHTML = '<img alt=""><video muted></video><div class="ihp-name"></div>';
  document.body.appendChild(el);
  const imgEl = el.querySelector('img'), vidEl = el.querySelector('video'), nameEl = el.querySelector('.ihp-name');
  document.addEventListener('mouseover', (e) => {
    const tgt = /** @type {Element} */ (e.target);
    const t = tgt.closest && tgt.closest('[data-preview-name]');
    if (!t) return;
    const inner = t.matches('img,video') ? t : t.querySelector('img,video');
    const src = t.getAttribute('data-preview-src') || (inner && inner.getAttribute('src')) || '';
    const isVideo = inner && inner.tagName === 'VIDEO';
    imgEl.style.display = (src && !isVideo) ? 'block' : 'none';
    vidEl.style.display = (src && isVideo) ? 'block' : 'none';
    if (src && !isVideo) imgEl.src = src;
    if (src && isVideo) vidEl.src = src;
    nameEl.textContent = t.getAttribute('data-preview-name') || '';
    el.style.display = 'block';
  });
  document.addEventListener('mousemove', (e) => {
    if (el.style.display !== 'block') return;
    const pad = 16, r = el.getBoundingClientRect();
    let x = e.clientX + pad, y = e.clientY + pad;
    if (x + r.width > innerWidth) x = e.clientX - r.width - pad;
    if (y + r.height > innerHeight) y = e.clientY - r.height - pad;
    el.style.left = Math.max(4, x) + 'px'; el.style.top = Math.max(4, y) + 'px';
  });
  document.addEventListener('mouseout', (e) => {
    const tgt = /** @type {Element} */ (e.target);
    if (tgt.closest && tgt.closest('[data-preview-name]')) el.style.display = 'none';
  });
}
// Floating „nach ganz oben"-Button — nur in den Editor-Screens, sobald man
// ein Stück runtergescrollt hat.
function ensureEditorTopBtn() {
  if (document.getElementById('editor-top-btn')) return;
  const btn = document.createElement('button');
  btn.id = 'editor-top-btn';
  btn.type = 'button';
  btn.title = 'Nach ganz oben';
  btn.setAttribute('aria-label', 'Nach ganz oben');
  btn.textContent = '↑';
  btn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  document.body.appendChild(btn);
  window.addEventListener('scroll', updateEditorTopBtn, { passive: true });
}
function updateEditorTopBtn() {
  const btn = document.getElementById('editor-top-btn');
  if (!btn) return;
  const active = document.querySelector('.screen.active');
  const isEditor = !!active && active.id.endsWith('edit-screen');
  btn.classList.toggle('show', isEditor && window.scrollY > 200);
}
// buildOnClick(slot, inputExpr) liefert den onclick/onchange-Ausdruck als
// String - so kann jeder Editor (Feud/Jeopardy/WWM) seine eigene Adressierung
// (Temp-Array, Board/Spalte/Reihe, Fragen-Index...) mit einbacken.
function mediaSlotsHtml(arr, buildOnClick, count) {
  let html = '<div class="media-slots">';
  for (let i = 0; i < (count || 3); i++) {
    const m = arr[i];
    html += m
      ? `<div class="media-slot filled" data-preview-name="${escAttr(m.name || (m.type === 'video' ? 'Video' : 'Bild'))}">${m.type === 'video' ? `<video src="${safeSrc(m.data)}" muted></video>` : `<img src="${safeSrc(m.data)}">`}<button type="button" class="media-slot-remove" onclick="${buildOnClick(i, 'null')}">✕</button></div>`
      : `<label class="media-slot empty">+<input type="file" accept="image/*,video/*" style="display:none;" onchange="${buildOnClick(i, 'this')}"></label>`;
  }
  html += '</div>';
  return html;
}

// Welcher Slot (0-2) gerade auf dem Gamescreen gezeigt wird, spielübergreifend
// - wird bei jeder neuen Frage/jedem neuen Clue zurückgesetzt.
let activeMediaSlot = null;
function renderMediaOverlay(media) {
  let el = document.getElementById('media-overlay');
  if (activeMediaSlot === null || !media || !media[activeMediaSlot]) {
    if (el) el.remove();
    return;
  }
  const m = media[activeMediaSlot];
  if (!el) { el = document.createElement('div'); el.id = 'media-overlay'; document.body.appendChild(el); }
  el.innerHTML = m.type === 'video' ? `<video src="${safeSrc(m.data)}" autoplay controls></video>` : `<img src="${safeSrc(m.data)}">`;
}
// Klick auf denselben Slot blendet wieder aus, ein anderer Slot wechselt direkt um.
function toggleMediaSlot(media, slot) {
  activeMediaSlot = (activeMediaSlot === slot) ? null : slot;
  renderMediaOverlay(media);
  updateGamemaster();
}
function resetMediaOverlay() {
  activeMediaSlot = null;
  const el = document.getElementById('media-overlay');
  if (el) el.remove();
}
// Baut die kleinen Umschalt-Buttons fürs GM-Panel - nur für tatsächlich
// befüllte Slots, aktiver Slot hervorgehoben.
function mediaControlButtonsHtml(media, togglerName) {
  const filled = (media || []).map((m, i) => m ? i : -1).filter(i => i >= 0);
  if (!filled.length) return '';
  return `<div class="panel">
    <div class="panel-head"><span>🖼 Einblendungen</span></div>
    <div class="panel-row">
      ${filled.map(i => `<button class="gm-btn ${activeMediaSlot === i ? 'gold' : 'gray'} sm" onclick="opener.${togglerName}(${i})">${activeMediaSlot === i ? '✕ ' : ''}${i + 1}</button>`).join('')}
    </div>
  </div>`;
}

// ── GM-PANEL: gemeinsames Design ──
// Ein Stylesheet + Header/Notizen-Bausteine für alle GM-Templates (FF, Jeopardy,
// WWM, Finale), statt dass jedes Template seine eigenen, leicht abweichenden
// Kopien von .panel/.gm-btn/.chip usw. mitschleppt.
function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
const GM_SHARED_CSS = `
  :root{color-scheme:dark;}
  *{margin:0;padding:0;box-sizing:border-box}
  /* Fester Rahmen statt einer einzigen langen Seite: Kopfzeile und
     Aktions-Buttons bleiben immer sichtbar, nur die Mitte scrollt. So
     verschwinden die Buttons (Strike, Weiter, ...) nie hinter Buzzer-/
     Verbunden-Panels - kein Suchen mehr per Scrollen während des Spiels. */
  html,body{height:100%;}
  body{font-family:'Inter',sans-serif;color:#eef0fb;padding:0;display:flex;flex-direction:column;overflow:hidden;background:#0b0e2c;background-image:radial-gradient(ellipse 120% 60% at 50% -10%, rgba(40,60,160,.35) 0%, transparent 60%);}
  .gm-header{flex-shrink:0;padding:14px 16px 12px;background:linear-gradient(180deg, rgba(15,18,50,.98), rgba(15,18,50,.9));border-bottom:1px solid rgba(255,255,255,.08);display:flex;align-items:center;justify-content:space-between;gap:8px;}
  .gm-title{font-family:'Bebas Neue',sans-serif;font-size:1.3rem;letter-spacing:2px;color:#FFD23F;}
  .gm-title small{display:block;font-family:'Inter',sans-serif;font-size:.55rem;letter-spacing:2px;color:rgba(255,255,255,.35);font-weight:700;text-transform:uppercase;}
  .gm-body{padding:16px 20px 34px;display:flex;flex-direction:column;gap:12px;flex:1;min-height:0;overflow-y:auto;}
  .gm-main{display:flex;flex-direction:column;gap:12px;min-width:0;}
  .gm-side{display:flex;flex-direction:column;gap:12px;min-width:0;}
  .gm-actions{flex-shrink:0;padding:12px 20px;display:flex;flex-wrap:wrap;gap:8px;border-top:1px solid rgba(255,255,255,.1);background:linear-gradient(0deg, rgba(15,18,50,.98), rgba(15,18,50,.85));}
  /* Arbeitsflaeche statt verteilter Flaeche (David, 2026-10-29: „hässlich,
     unhandlich, unübersichtlich").

     Vorher klebte alles an drei Raendern: Frage oben links, Wertung darunter,
     die Knoepfe ganz unten am Fensterrand - dazwischen bei Jeopardy, WWM und
     Sowas 400 bis 450 px Leere. Der Host schaut links oben, klickt links
     mitte und sucht dann unten rechts; bei 1280x800 sind das zwei volle
     Blickwechsel je Frage.

     Jetzt haengen Inhalt UND Knopfleiste in derselben, mittig stehenden
     Spalte: "safe center" rueckt kurze Inhalte in die Fenstermitte und faellt
     bei langen von selbst auf oben zurueck (kein Abschneiden). Die Knopfleiste
     bleibt unten angeheftet - sie soll nie hinter einem Panel verschwinden -,
     steht aber auf derselben Kante wie der Inhalt darueber. */
  .gm-body{align-content:safe end;}
  /* "solo": kein Nebenspalten-Layout. Was zur Frage gehoert, steht in voller
     Breite untereinander; der Status (Notizen, Verbunden, Buzzer) wird zu
     einem leisen Streifen darunter.

     Anlass (David, 2026-10-30): „die Dropdown Menues rechts sind nicht geil
     gemacht ... dann seh ich den Scheiss oben rechts klein zusammengequetscht,
     komplett umstaendlich". Die Zahlenstrahl-Reihe stand in einer 280 px
     breiten Spalte und brach nach jeder Kachel um. */
  .gm-body.solo .gm-side{flex-direction:row;flex-wrap:wrap;align-items:flex-start;gap:10px;}
  /* Der Status-Streifen ist so breit wie seine Beschriftung, nicht halbe
     Fensterbreite je Kaestchen. */
  .gm-body.solo .gm-side > *{flex:0 1 auto;min-width:200px;}
  /* Zugeklapptes ist Beiwerk: duenner Rahmen, kleine Schrift, kein
     Karten-Look. David, 2026-10-30: „die Dropdown Menues rechts sind nicht
     geil gemacht". Sie bleiben - Notizen und Verbundenen-Liste braucht man
     selten und will sie nicht dauernd sehen -, treten aber zurueck. */
  details.panel{background:rgba(255,255,255,.02);border-color:rgba(255,255,255,.055);padding:7px 11px;}
  details.panel > summary.panel-head{margin-bottom:0;font-size:.6rem;}
  details.panel[open] > summary.panel-head{margin-bottom:8px;}
  /* Auf breiten Bildschirmen (Mainscreen: volle Monitorbreite) zwei Spalten
     statt einer einzigen, monitorbreit gestreckten Liste - links die eigentliche
     Aufgabe (Frage/Antworten), rechts Status & Nebensächliches (Notizen,
     Buzzer, Verbunden). Auf dem schmalen Gamepad-Handy bleibt es einspaltig,
     .gm-main/.gm-side stapeln sich dort einfach normal übereinander. */
  @media (min-width: 760px) {
    .gm-body{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(250px,.85fr);align-items:start;gap:20px;}
    .gm-body.solo{grid-template-columns:minmax(0,1fr);gap:14px;}
    /* Dieselbe Breite und dieselbe linke Kante wie der Inhalt: die Knoepfe
       stehen damit unter der Frage, nicht in der Fensterecke. */
    .gm-body,.gm-actions{max-width:1180px;margin-inline:auto;width:100%;}
    .gm-actions{justify-content:flex-start;}
    .gm-actions .gm-btn{flex:0 0 auto;}
  }
  /* Grosses Fenster (GM am zweiten Monitor, maximiert): vorher blieb alles
     auf Handy-Groesse - 14px-Schrift auf 1700px Breite, die untere Haelfte
     leer. Fast alles hier haengt an rem, also waechst die Grundschrift mit
     der Breite; Antworten, Knoepfe und Abstaende bekommen mehr Luft. Das
     Gamepad-Handy liegt weit darunter und bleibt unveraendert. */
  /* Ab 900 px statt erst ab 1200: der GM steht am Laptop, oft in einem Fenster
     von 1000 bis 1300 px - genau dort blieb vorher alles auf Handy-Groesse.
     Die Schrift haengt zusaetzlich an der HOEHE (vh): ein flaches Fenster
     soll den Inhalt nicht so weit aufblasen, dass die Knopfleiste wegscrollt. */
  @media (min-width: 900px) {
    html{font-size:clamp(16px,min(1.3vw,2.4vh),23px);}
    .gm-header{padding:16px 32px 14px;}
    .gm-body{padding:24px 32px clamp(40px,9vh,96px);gap:16px;}
    .gm-main,.gm-side{gap:16px;}
    .answer-list{gap:8px;}
    .answer{padding:14px 20px;font-size:1.05rem;}
    .question{font-size:1.25rem;}
    .panel{padding:14px 16px;}
    .panel-head{font-size:.68rem;color:rgba(255,255,255,.62);}
    .gm-actions{padding:14px 32px;gap:10px;}
    .gm-btn{padding:13px 22px;font-size:.85rem;}
  }
  .chip{font-size:.62rem;font-weight:800;letter-spacing:.5px;padding:4px 9px;border-radius:99px;white-space:nowrap;}
  .chip-ok{background:rgba(34,197,94,.15);color:#4ADE80;border:1px solid rgba(34,197,94,.35);}
  .chip-bad{background:rgba(232,69,60,.15);color:#FF8A80;border:1px solid rgba(232,69,60,.35);}
  .round-label{display:inline-block;padding:5px 14px;border-radius:7px;background:rgba(255,210,63,.1);border:1px solid rgba(255,210,63,.25);font-size:.68rem;font-weight:800;color:#FFD23F;letter-spacing:1.5px;text-transform:uppercase;align-self:flex-start;}
  .round-label.warn{background:rgba(232,69,60,.15);border-color:rgba(232,69,60,.4);color:#FF8A80;}
  .round-label.green{background:rgba(34,197,94,.1);border-color:rgba(34,197,94,.3);color:#22C55E;}
  .dd-inline{color:#FFD23F;font-weight:800;}
  .scores-row{display:flex;gap:8px;flex-wrap:wrap;}
  .score-card{flex:1;min-width:80px;background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:9px 10px;}
  .score-card.active{border-color:rgba(255,210,63,.4);background:rgba(255,210,63,.07);}
  .score-name{font-size:.6rem;font-weight:800;letter-spacing:.5px;color:rgba(255,255,255,.55);text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
  .score-val{font-family:'Bebas Neue',sans-serif;font-size:1.65rem;color:#FFD23F;line-height:1.1;}
  .question{font-size:1.05rem;font-weight:700;line-height:1.5;color:rgba(255,255,255,.9)}
  .qnote{background:rgba(255,210,63,.08);border-left:3px solid #FFD23F;border-radius:0 8px 8px 0;padding:8px 12px;font-size:.8rem;color:rgba(255,240,200,.9);line-height:1.5;width:fit-content;max-width:min(100%,78ch);}
  .qnote b{color:#FFD23F;font-size:.65rem;letter-spacing:1.5px;text-transform:uppercase;display:block;margin-bottom:2px;}

  /* Wertung: eine Zeile pro Team. Vorher standen alle Plus-Knoepfe in einer
     Reihe und alle Minus-Knoepfe in einer zweiten - man musste dasselbe Team
     zweimal an unterschiedlichen Stellen suchen, weil die Namen verschieden
     breit sind. Jetzt liegen Name, Punktestand und beide Knoepfe beieinander. */
  .score-rows{display:flex;flex-direction:column;gap:6px;}
  .score-row{
    display:flex;align-items:center;gap:10px;
    background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.08);
    border-left:4px solid var(--team);border-radius:10px;padding:8px 10px 8px 12px;
  }
  .score-row.buzzed{background:rgba(255,210,63,.08);border-color:rgba(255,210,63,.45);border-left-color:var(--team);}
  /* Feste Breite fuer die Namensspalte: sonst beginnt das Punkte-Kaestchen in
     jeder Zeile woanders, weil die Namen verschieden lang sind. Den Abstand zu
     den Knoepfen macht .sr-gap, nicht der Name - der wuerde die Punkte sonst
     wieder nach rechts an die Knoepfe schieben. */
  .score-row .sr-name{
    flex:0 0 132px;min-width:0;font-size:.78rem;font-weight:800;letter-spacing:.3px;color:#fff;
    white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
  }
  .score-row .sr-val{
    flex-shrink:0;min-width:56px;text-align:center;
    font-family:'Bebas Neue',sans-serif;font-size:1.5rem;color:#FFD23F;line-height:1;
    font-variant-numeric:tabular-nums;
    background:rgba(0,0,0,.3);border:1px solid rgba(255,255,255,.08);
    border-radius:8px;padding:3px 9px 1px;
  }
  .score-row .sr-gap{flex:1 1 auto;}
  .score-row .sr-buzz{color:#FFD23F;font-size:.68rem;font-weight:800;flex-shrink:0;}
  .score-row .sr-btns{display:flex;gap:6px;flex-shrink:0;}
  /* Feste Breite, damit die Knoepfe aller Zeilen exakt untereinander stehen. */
  .sr-btn{
    min-width:74px;padding:9px 10px;border:none;border-radius:8px;cursor:pointer;
    font-family:inherit;font-size:.85rem;font-weight:800;letter-spacing:.3px;
    font-variant-numeric:tabular-nums;transition:filter .12s,transform .06s;
  }
  .sr-btn:hover{filter:brightness(1.12);}
  .sr-btn:active{transform:translateY(1px);}
  /* Die Wertung ist Beiwerk, nicht die Hauptsache (David, 2026-10-30:
     „Ich muss nicht so groß die Punkte sehen, und + oder - Buttons, die nehmen
     genau so viel Platz ein wie die Frage und die Lösung").

     Also: schmale Zeile, kleine Knoepfe, gedaempftes Gruen - treffsicher
     bleibt sie trotzdem (32 px hoch, das ist ueber der Fingerbreite am
     Trackpad), aber sie zieht den Blick nicht mehr von der Frage weg. */
  .score-rows{max-width:560px;}
  .score-row{padding:6px 10px 6px 12px;gap:10px;}
  .score-row .sr-name{flex:0 0 118px;font-size:.74rem;}
  .score-row .sr-val{min-width:50px;font-size:1.05rem;padding:3px 8px 2px;color:rgba(255,210,63,.85);}
  .sr-btn{min-width:56px;min-height:32px;padding:6px 9px;font-size:.76rem;}
  .sr-btn.plus{background:rgba(34,197,94,.16);border:1px solid rgba(34,197,94,.5);color:#86EFAC;}
  .sr-btn.minus{background:rgba(232,69,60,.12);border:1px solid rgba(232,69,60,.5);color:#FF8A80;}
  @media (max-width:420px){
    .score-row{flex-wrap:wrap;}
    /* Etwas schmaler als am Rechner, aber weiterhin fest - sonst faengt das
       Punkte-Kaestchen in jeder Zeile an einer anderen Stelle an. */
    .score-row .sr-name{flex:0 0 116px;}
    .score-row .sr-btns{width:100%;}
    .sr-btn{flex:1;}
  }
  .answer{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-radius:8px;font-weight:600;font-size:.9rem;transition:filter .1s;}
  .answer.hidden{background:rgba(59,130,246,.15);border:1px solid rgba(59,130,246,.3);cursor:pointer;}
  .answer.hidden:hover{filter:brightness(1.3);}
  .answer.shown{background:rgba(34,197,94,.15);border:1px solid rgba(34,197,94,.3);}
  .answer.shown .text{color:#22C55E}
  .answer-list{display:flex;flex-direction:column;gap:4px;}
  /* Eingaben der Handys (Schaetzfrage, Einzelantwort): bei zehn Spielern war
     das eine Liste ueber die volle Breite, die die Wertung und die Knoepfe aus
     dem Bild geschoben hat - der Host musste mitten in der Show scrollen, um
     Punkte zu geben. Jetzt mehrspaltig und in der Hoehe gedeckelt. */
  .est-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:5px;max-height:34vh;overflow-y:auto;margin-top:8px;}
  .est-list .answer{padding:7px 11px;font-size:.84rem;}
  /* Eine getippte Antwort kann ein ganzer Satz sein ("keine Ahnung") - sie
     darf die Kachel nicht auseinanderziehen, sonst steht der Name zweizeilig
     neben dem Wert. */
  .est-list .answer{align-items:center;gap:8px;}
  .est-list .answer > span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
  .est-list .answer .pts{font-size:1rem;white-space:nowrap;}
  /* Dasselbe fuer die Buzzer-Reihenfolge: bei zehn Handys sind es zehn
     Zeilen, und wichtig ist vor allem die erste. */
  .buzz-liste{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:4px;max-height:26vh;overflow-y:auto;}
  .num{color:#FFD23F;margin-right:10px;font-weight:700}
  .pts{color:#FFD23F;font-weight:700}
  .strikes-section{display:flex;gap:8px;flex-wrap:wrap;}
  .panel{background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:10px 12px;}
  /* Karten, die nur so breit sein muessen wie ihr Inhalt. Eine Liste mit vier
     Buzzern oder drei Kacheln soll nicht ueber 1180 px gezogen werden, nur
     weil Platz da ist (David, 2026-10-30: „die Dinger, die unnoetig lang
     sind, noch ein bisschen kompakter"). */
  .panel.fit{width:fit-content;max-width:100%;}
  .panel-head{display:flex;align-items:center;justify-content:space-between;font-size:.62rem;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:rgba(255,255,255,.5);margin-bottom:8px;}
  .panel-row{display:flex;gap:6px;flex-wrap:wrap;}
  .badge{background:rgba(34,197,94,.18);color:#4ADE80;border-radius:99px;padding:1px 8px;font-size:.68rem;}
  .pr-list{display:flex;flex-direction:column;gap:4px;max-height:110px;overflow-y:auto;margin-bottom:8px;}
  .pr-row{display:flex;align-items:center;gap:7px;font-size:.78rem;font-weight:600;padding:3px 2px;}
  .pr-dot{width:7px;height:7px;border-radius:50%;background:#22C55E;box-shadow:0 0 6px #22C55E;flex-shrink:0;animation:gmPulse 1.6s ease-in-out infinite;}
  .pr-team-btn{padding:3px 8px;border-radius:6px;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.06);color:rgba(255,255,255,.6);font-size:.62rem;font-weight:700;cursor:pointer;}
  .pr-team-btn.active{background:rgba(255,210,63,.25);border-color:#FFD23F;color:#FFD23F;}
  @keyframes gmPulse{0%,100%{opacity:1}50%{opacity:.4}}
  .pr-empty{font-size:.72rem;color:rgba(255,255,255,.35);padding:4px 0;}
  .buzz-row{justify-content:flex-start;background:rgba(255,255,255,.03);border-radius:6px;padding:5px 8px;}
  .buzz-row.first{background:rgba(255,210,63,.12);box-shadow:inset 0 0 0 1px rgba(255,210,63,.3);}
  .pr-rank{color:#FFD23F;font-family:'Bebas Neue',sans-serif;font-size:1rem;width:18px;}
  .buzz-time{margin-left:auto;font-family:'Bebas Neue',sans-serif;font-size:1rem;}
  .hint-line{font-size:.72rem;color:rgba(255,255,255,.45);display:flex;align-items:center;gap:8px;flex-wrap:wrap;}
  .info-card{background:rgba(59,130,246,.1);border:1px solid rgba(59,130,246,.3);border-radius:10px;padding:11px 13px;font-size:.76rem;color:rgba(255,255,255,.8);text-align:center;line-height:1.55;}
  .hint-ok{font-size:.76rem;color:#4ADE80;font-weight:700;align-self:center;}
  .excl-tag{font-size:.68rem;color:#FF8A80;font-weight:700;}
  .btn-grid{display:flex;flex-wrap:wrap;gap:6px;}
  .gm-btn{padding:10px 16px;border:none;border-radius:8px;font-family:'Inter',sans-serif;font-size:.8rem;font-weight:700;cursor:pointer;text-transform:uppercase;letter-spacing:1px;transition:transform .08s ease-out,box-shadow .12s ease-out,filter .1s;box-shadow:0 2px 0 rgba(0,0,0,.3),0 3px 8px rgba(0,0,0,.2);}
  .gm-btn:hover{filter:brightness(1.15);transform:translateY(-1px);box-shadow:0 3px 0 rgba(0,0,0,.3),0 5px 12px rgba(0,0,0,.25);}
  .gm-btn:active{transform:translateY(2px);box-shadow:0 0 0 rgba(0,0,0,.3),0 1px 4px rgba(0,0,0,.15);filter:brightness(.96);}
  .gm-btn.red{background:linear-gradient(180deg,#E8453C,#C62828);color:#fff;}
  .gm-btn.gray{background:rgba(255,255,255,.1);color:rgba(255,255,255,.7);border:1px solid rgba(255,255,255,.1);}
  .gm-btn.gold{background:linear-gradient(180deg,#FFD23F,#F0B800);color:#1a1200;}
  .gm-btn.blue{background:linear-gradient(180deg,#3B82F6,#1D4ED8);color:#fff;}
  .gm-btn.orange{background:linear-gradient(180deg,#F97316,#C2410C);color:#fff;}
  .gm-btn.purple{background:linear-gradient(180deg,#8B5CF6,#6D28D9);color:#fff;}
  .gm-btn.danger-outline{background:rgba(232,69,60,.1);color:#FF8A80;border:1px solid rgba(232,69,60,.35);}
  .gm-btn.sm{padding:7px 10px;font-size:.68rem;flex:1;}
  .gm-btn.gm-red{background:linear-gradient(180deg,#E8453C,#C62828);color:#fff;}
  .gm-btn.gm-gray{background:rgba(255,255,255,.1);color:rgba(255,255,255,.7);border:1px solid rgba(255,255,255,.1);}
  .gm-btn.gm-gold{background:linear-gradient(180deg,#FFD23F,#F0B800);color:#1a1200;}
  .gm-btn.gm-blue{background:linear-gradient(180deg,#3B82F6,#1D4ED8);color:#fff;}
  .gm-btn.gm-orange{background:linear-gradient(180deg,#F97316,#C2410C);color:#fff;}
  .tag{font-size:.62rem;font-weight:800;padding:3px 8px;border-radius:99px;letter-spacing:.3px;}
  .tag-blue{background:rgba(59,130,246,.15);color:#93C5FD;}
  .tag-gold{background:rgba(255,210,63,.15);color:#FFD23F;}
  .tag-green{background:rgba(34,197,94,.15);color:#86EFAC;}
  .tag-purple{background:rgba(139,92,246,.18);color:#C4B5FD;}
  /* Rot fuer "falsch eingeordnet" im Zahlenstrahl-Panel. */
  .tag-red{background:rgba(232,69,60,.18);color:#FCA5A5;}
  .media-row{display:flex;flex-wrap:wrap;gap:5px;}
  .gm-tabs{display:flex;gap:6px;}
  .gm-tab{flex:1;padding:8px;border:1px solid rgba(255,255,255,.1);border-radius:8px;background:rgba(255,255,255,.04);color:rgba(255,255,255,.6);font-family:'Inter',sans-serif;font-size:.7rem;font-weight:700;letter-spacing:1px;text-transform:uppercase;cursor:pointer;}
  .gm-tab.active{background:rgba(255,210,63,.12);border-color:rgba(255,210,63,.35);color:#FFD23F;}
  .order-list{display:flex;flex-direction:column;gap:6px;overflow-y:auto;}
  .order-item{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:8px;border:1px solid rgba(255,255,255,.06);font-size:.85rem;}
  .order-item.current{background:rgba(255,210,63,.1);border-color:rgba(255,210,63,.3);}
  .order-item.done{opacity:.4;text-decoration:line-through;}
  .order-num{color:#FFD23F;font-weight:700;min-width:1.4em;}
  .active-team-label{font-size:.7rem;color:#FFD23F;font-weight:700;letter-spacing:2px;text-transform:uppercase;}
  .top-row{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;}
  /* Zugeklappte Panels (Notizen, Buzzer, Verbunden, …) - halten das Panel auf
     den ersten Blick kurz, Details sind trotzdem nur einen Klick entfernt. */
  summary.panel-head{cursor:pointer;list-style:none;}
  summary.panel-head::-webkit-details-marker{display:none;}
  details.panel:not([open]) > summary.panel-head{margin-bottom:0;}
  .car{transition:transform .15s;font-size:.7rem;color:rgba(255,255,255,.3);flex-shrink:0;}
  details[open] > summary.panel-head .car{transform:rotate(90deg);}
  .notes-panel textarea{margin-top:8px;width:100%;min-height:90px;padding:10px 11px;border-radius:8px;border:1.5px solid rgba(255,255,255,.1);background:rgba(0,0,0,.3);color:#fff;font-family:inherit;font-size:.82rem;line-height:1.6;outline:none;resize:vertical;}
`;
function gmHeaderHtml(title, subtitle, chip) {
  return `<div class="gm-header">
    <div class="gm-title">${title}${subtitle ? `<small>${subtitle}</small>` : ''}</div>
    ${chip || ''}
  </div>`;
}
// Notizen direkt im GM-Panel (und dank Firebase-Spiegelung automatisch auch im
// Gamepad fürs Handy) - zugeklappt by default, damit sie während des Spiels
// nicht im Weg sind, aber immer einen Klick entfernt.
function gmNotesPanelHtml() {
  let notes = '';
  notes = storeGet('hostNotes', '');
  return `<details class="panel notes-panel">
    <summary class="panel-head"><span>📋 Notizen</span><span class="car">▸</span></summary>
    <textarea placeholder="Ablaufplan / Notizen…" oninput="opener.saveHostNotesRemote(this.value)">${escapeHtml(notes)}</textarea>
  </details>`;
}
// Notiz zu einer einzelnen Frage - steht direkt unter der Frage im GM-Panel
// (und damit auch am Gamepad), das Publikum sieht sie nie.
function qNoteHtml(note) {
  if (!note) return '';
  return `<div class="qnote"><b>📝 Frage-Notiz</b>${escapeHtml(note)}</div>`;
}

// ── EDIT ──
/* Eine Zeile der Fragenliste. Vorher "Edit"/"Del" - die einzigen englischen
   Knoepfe im ganzen Editor. */
function feudListRow(q, i, isFinale) {
  const fin = isFinale ? ',true' : '';
  return `
    <div class="q-list-item">
      <span class="q-label"><span class="q-num">${i+1}.</span>${escapeHtml(q.question)}<span class="q-meta">${q.answers.length} Antworten</span></span>
      <div class="q-btns">
        <button class="btn btn-secondary" onclick="editQuestion(${i}${fin})">Bearbeiten</button>
        <button class="btn btn-danger" onclick="deleteQuestion(${i}${fin})">Löschen</button>
      </div>
    </div>`;
}
function renderQuestionList() {
  setHtml('question-list', questions.length ? questions.map((q,i) => feudListRow(q, i, false)).join('')
    : '<div class="q-list-item tour-leer">Noch keine Fragen - oben „+ Neue Frage“.</div>');
  setHtml('finale-question-list', finaleQuestions.length ? finaleQuestions.map((q,i) => feudListRow(q, i, true)).join('')
    : '<div class="q-list-item tour-leer">Keine Finale-Fragen - ohne sie endet das Spiel ohne Finale.</div>');
}
/* Das Formular steht nur, solange eine Frage offen ist (2026-12-01). Vorher
   stand es leer und dauerhaft ueber der Liste; "Speichern" ohne vorheriges
   "Neue Frage" legte trotzdem eine an. Die Ueberschrift sagt, WAS offen ist. */
function feudOpenForm(title) {
  setText('feud-edit-title', title);
  showEl('question-editor', true);
  const card = document.getElementById('question-editor');
  if (card && card.scrollIntoView) card.scrollIntoView({ block: 'start', behavior: 'smooth' });
  const q = fieldEl('edit-question');
  if (q) q.focus({ preventScroll: true });
}
function feudCloseForm() {
  state.editingIndex = -1; state.editingFinale = false; state.editingMedia = [];
  fieldSet('edit-question', '');
  fieldSet('edit-note', '');
  setHtml('answer-fields', '');
  renderFeudMediaSlots();
  showEl('question-editor', false);
}
function newQuestion(isFinale) {
  state.editingIndex = -1;
  state.editingFinale = !!isFinale;
  fieldSet('edit-question', '');
  fieldSet('edit-note', '');
  setHtml('answer-fields', '');
  for (let i = 0; i < 5; i++) addAnswerField();
  state.editingMedia = [];
  renderFeudMediaSlots();
  feudOpenForm(isFinale ? 'Neue Finale-Frage' : 'Neue Frage');
}
function editQuestion(i, isFinale) {
  state.editingIndex = i;
  state.editingFinale = !!isFinale;
  const list = isFinale ? finaleQuestions : questions;
  fieldSet('edit-question', list[i].question);
  fieldSet('edit-note', list[i].note || '');
  setHtml('answer-fields', '');
  list[i].answers.forEach(a => addAnswerField(a.text, a.points));
  state.editingMedia = (list[i].media || []).slice();
  renderFeudMediaSlots();
  feudOpenForm((isFinale ? 'Finale-Frage ' : 'Frage ') + (i + 1) + ' bearbeiten');
}
function feudEditMedia(slot, input) { setMediaSlot(state.editingMedia, slot, input, renderFeudMediaSlots); }
function renderFeudMediaSlots() {
  setHtml('feud-media-slots', mediaSlotsHtml(state.editingMedia, (slot, inputExpr) => `feudEditMedia(${slot},${inputExpr})`));
}
function addAnswerField(text='', points='') {
  const f = document.getElementById('answer-fields');
  if (f.children.length >= 8) return;
  const r = document.createElement('div');
  r.className = 'answer-edit-row';
  // escAttr ist hier Pflicht, nicht Kosmetik: eine Antwort wie Anna "die
  // Schnelle" beendete das value-Attribut mitten im Text. Das Feld zeigte nur
  // den Teil davor - und genau der wurde beim Speichern zurueckgeschrieben.
  r.innerHTML = `<input type="text" placeholder="Antwort" value="${escAttr(text)}"><input type="number" placeholder="Pkt" value="${escAttr(points)}" min="1"><button class="btn btn-danger" onclick="this.parentElement.remove()">✕</button>`;
  f.appendChild(r);
}
function saveQuestion() {
  try {
    const question = fieldVal('edit-question').trim();
    if (!question) return alert('Bitte eine Frage eingeben!');
    const answers = [];
    document.querySelectorAll('#answer-fields .answer-edit-row').forEach(row => {
      const inp = row.querySelectorAll('input');
      const t = inp[0].value.trim(), p = parseInt(inp[1].value);
      if (t && p > 0) answers.push({text:t, points:p});
    });
    if (answers.length < 2) return alert('Mindestens 2 Antworten!');
    answers.sort((a,b) => b.points - a.points);
    const isFinale = state.editingFinale;
    const list = isFinale ? finaleQuestions : questions;
    const media = (state.editingMedia || []).filter(m => m);
    const note = fieldVal('edit-note').trim();
    if (state.editingIndex >= 0) list[state.editingIndex] = {question, answers, media, note};
    else list.push({question, answers, media, note});
    saveToStorage(); renderQuestionList();
    feudCloseForm();
  } catch(err) { alert('Fehler beim Speichern: ' + err.message); }
}
// Abbrechen leerte frueher das Formular nicht - der Text blieb stehen und
// landete beim naechsten "Speichern" als neue Frage.
function cancelEdit() { feudCloseForm(); }
function deleteQuestion(i, isFinale) {
  if (!confirm('Löschen?')) return;
  (isFinale ? finaleQuestions : questions).splice(i, 1);
  // Steht gerade eine Frage derselben Liste im Formular, rutscht ihr Platz mit -
  // sonst ueberschrieb "Speichern" die Frage dahinter.
  if (state.editingIndex >= 0 && !!state.editingFinale === !!isFinale) {
    if (state.editingIndex === i) feudCloseForm();
    else if (state.editingIndex > i) state.editingIndex--;
  }
  saveToStorage(); renderQuestionList();
}
function downloadJSON(data, filename) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 100);
}
function exportQuestions() { downloadJSON(questions, 'family-feud-fragen.json'); }
function exportFinaleQuestions() { downloadJSON(finaleQuestions, 'family-feud-finale-fragen.json'); }
// Gemeinsames Datei-Handling für alle JSON-Importe (FF/Jeopardy/WWM):
// Datei lesen, BOM entfernen, parsen - apply(d) macht die formatspezifische
// Validierung und darf bei ungültigem Inhalt einfach werfen.
/* Wer den naechsten readJsonFile-Durchlauf mitbekommen will, legt hier eine
   Funktion ab. Sie wird GENAU EINMAL gerufen, und nur wenn der Import auch
   durchlief - eine kaputte Datei meldet nichts.

   Gebraucht wird das vom Spieldaten-Depot im Turnier: es merkt sich, WELCHE
   Datei geladen wurde, damit der Host vor dem Abend nachsehen kann, ob die
   richtigen Fragen drin sind. Die Import-Funktionen selbst bleiben dafuer
   unveraendert - sie sind an sieben Stellen im Editor verdrahtet, und jede
   einzelne umzubauen waere sieben Gelegenheiten, eine zu uebersehen.
   @type {((name: string) => void)|null} */
let onJsonImportOk = null;
function readJsonFile(e, apply) {
  // Sofort einsammeln, nicht erst im onload: bis die Datei gelesen ist, koennte
  // laengst ein zweiter Import laufen, und der Haken gehoerte dann dem falschen.
  const ok = onJsonImportOk;
  onJsonImportOk = null;
  const file = e.target.files[0]; if(!file) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      apply(JSON.parse(String(r.result).replace(/^﻿/, '')));
      if (ok) ok(file.name);
    }
    catch(err) { alert('Import fehlgeschlagen' + (err && err.message ? ': ' + err.message : '')); }
  };
  r.onerror = () => { alert('Datei konnte nicht gelesen werden'); };
  r.readAsText(file, 'UTF-8'); e.target.value = '';
}
function importJSON(e, callback) {
  readJsonFile(e, d => {
    if(!Array.isArray(d)) throw new Error('Datei muss ein JSON-Array sein');
    callback(d);
    saveToStorage();
    renderQuestionList();
  });
}
/* Fragen aus Importdatei und localStorage sind fremde Eingabe: Texte als String,
   Punkte als Zahl (sonst wird aus roundPoints += points eine String-Verkettung,
   die unescaped im GM-Panel landet), Antworten als Liste. Unbekannte Felder und
   die Medien bleiben erhalten; die Medien sichert safeSrc an der Ausgabe.
   @param {any[]} list */
function feudCleanQuestions(list) {
  return list.filter(q => q && typeof q === 'object').map(q => {
    const out = { ...q,
      question: String(q.question == null ? '' : q.question),
      answers: (Array.isArray(q.answers) ? q.answers : []).filter((/** @type {any} */ a) => a && typeof a === 'object')
        .map((/** @type {any} */ a) => ({ ...a, text: String(a.text == null ? '' : a.text), points: Number(a.points) || 0 })) };
    if (q.media !== undefined) out.media = Array.isArray(q.media) ? q.media : [];
    if (q.note !== undefined && q.note !== null) out.note = String(q.note);
    return out;
  });
}
function importQuestions(e) { importJSON(e, d => { questions = feudCleanQuestions(d); }); }
function importFinaleQuestions(e) { importJSON(e, d => { finaleQuestions = feudCleanQuestions(d); }); }
function saveToStorage(){
  storeSaveData('familyFeudQuestions', questions, 'Die Feud-Fragen');
  storeSaveData('familyFeudFinaleQuestions', finaleQuestions, 'Die Feud-Finalfragen');
}
function loadFromStorage(){
  const q1 = storeGetJson('familyFeudQuestions', null), q2 = storeGetJson('familyFeudFinaleQuestions', null);
  if (Array.isArray(q1)) questions = feudCleanQuestions(q1);
  if (Array.isArray(q2)) finaleQuestions = feudCleanQuestions(q2);
  const showVal = storeGet('feudShowName');
  if (showVal !== null) fieldSet('feud-show-name', showVal);
  const bdayVal = storeGet('bdayName');
  if (bdayVal !== null) fieldSet('bday-name', bdayVal);
}

// ── REAKTIONSZEIT-BESTENLISTE ── (übers ganze Event hinweg, geräteseitig gespeichert)
let reactionBoard = [];
function loadReactionBoard(){
  const raw = storeGetJson('reactionBoard', []);
  // Aus dem localStorage: nur Zeilen mit Zahl als Zeit, Texte als String (r.t.toFixed wirft sonst).
  reactionBoard = (Array.isArray(raw) ? raw : [])
    .filter(r => r && typeof r === 'object' && typeof r.t === 'number' && isFinite(r.t))
    .map(r => ({ ...r, name: String(r.name == null ? '' : r.name), game: String(r.game == null ? '' : r.game) }));
}
function saveReactionBoard(){
  storeSetJson('reactionBoard', reactionBoard.slice(0, 300));
}
function recordReaction(name, t, game){
  if (!name || !(t >= 0)) return;
  reactionBoard.push({ name, t, game, ts: Date.now() });
  reactionBoard.sort((a,b) => a.t - b.t);
  saveReactionBoard();
  if (screenActive('reaction-board-screen')) renderReactionBoard();
}
function resetReactionBoard(){
  if (!confirm('Bestenliste wirklich löschen?')) return;
  reactionBoard = [];
  saveReactionBoard();
  renderReactionBoard();
}
function renderReactionBoard(){
  const list = document.getElementById('reaction-board-list');
  if (!reactionBoard.length){
    list.innerHTML = `<div class="q-list-item" style="justify-content:center;color:rgba(255,255,255,.35);">Noch keine Buzzer-Zeiten aufgezeichnet.</div>`;
    return;
  }
  const medals = ['🥇','🥈','🥉'];
  list.innerHTML = reactionBoard.slice(0, 30).map((r, i) => `
    <div class="q-list-item">
      <span class="q-label"><span class="q-num">${medals[i] || (i+1)+'.'}</span>${escapeHtml(r.name)}<span class="q-meta">${escapeHtml(r.game)}</span></span>
      <span style="font-family:'Bebas Neue',sans-serif;font-size:1.3rem;color:#FFD23F;">${r.t.toFixed(2)}s</span>
    </div>`).join('');
}
// Kompakte Version der Bestenliste, direkt auf dem Ergebnis-Bildschirm nach
// jedem Spielende (und damit auch am Ende eines Turniers, das denselben
// Ergebnis-Bildschirm nutzt) - kein extra Klick zur Bestenliste nötig.
function renderResultLeaderboard(){
  const el = document.getElementById('result-leaderboard');
  if (!el) return;
  if (!reactionBoard.length){ el.style.display = 'none'; return; }
  el.style.display = '';
  const medals = ['🥇','🥈','🥉'];
  el.querySelector('.q-list').innerHTML = reactionBoard.slice(0, 10).map((r, i) => `
    <div class="q-list-item">
      <span class="q-label"><span class="q-num">${medals[i] || (i+1)+'.'}</span>${escapeHtml(r.name)}<span class="q-meta">${escapeHtml(r.game)}</span></span>
      <span style="font-family:'Bebas Neue',sans-serif;font-size:1.3rem;color:#FFD23F;">${r.t.toFixed(2)}s</span>
    </div>`).join('');
}
// Neue Buzzes seit dem letzten Snapshot erkennen und in die Bestenliste aufnehmen
function noteNewBuzzes(prevResults, newResults, game){
  const prevNames = new Set(prevResults.map(r => r.name));
  let any = false;
  newResults.forEach(r => {
    if (!prevNames.has(r.name)){ recordReaction(r.name, r.t, game); recordAccountBuzz(r.account, r.t); any = true; }
  });
  if (any) SFX.buzz();
}
// Account-Statistik: Buzz-Anzahl + persönliche Bestzeit, dauerhaft am Account
// gespeichert (überlebt Geräte, Reloads, sogar Account-Reisen zwischen Events).
function recordAccountBuzz(accountKey, t){
  if (!accountKey || !(t >= 0) || !window.firebase) return;
  const ref = firebase.database().ref('buzzer/players/' + accountKey + '/stats');
  ref.transaction(cur => {
    cur = cur || { buzzes: 0, bestBuzz: null, wins: 0, games: 0 };
    cur.buzzes = (cur.buzzes || 0) + 1;
    if (cur.bestBuzz === null || cur.bestBuzz === undefined || t < cur.bestBuzz) cur.bestBuzz = t;
    return cur;
  }).catch(()=>{});
}
// Am Spielende: allen Accounts, die aktuell einem der Teams zugeteilt sind,
// eine Teilnahme gutschreiben, und den Gewinner-Teams zusätzlich einen Sieg.
/* Ohne Netz gibt es kein `firebase` (CDN), und der Zugriff unten warf einen
   ReferenceError - die drei Aufrufer (showResults in feud.js, jeopardy-ui.js,
   wwds.js) rufen das VOR showScreen('result-screen'). Folge: die Show endete
   ohne Siegerbildschirm, ausgerechnet am Schluss. Gefunden 2026-12-01 mit
   einem Offline-Lauf ueber alle Zustaende aus tools/gemeinsam/aufbau.js. */
function recordAccountGameResult(teamNames, scores){
  if (!teamNames || !teamNames.length || !window.firebase) return;
  const maxScore = Math.max(...scores);
  const winnerTeams = scores.map((s,i) => s === maxScore ? i : -1).filter(i => i >= 0);
  const singleWinner = winnerTeams.length === 1 ? winnerTeams[0] : -1;
  firebase.database().ref('buzzer/players').once('value').then(snap => {
    snap.forEach(child => {
      const p = child.val();
      if (!p || p.team === undefined || p.team === null || p.team >= teamNames.length) return;
      const ref = child.ref.child('stats');
      const won = p.team === singleWinner;
      ref.transaction(cur => {
        cur = cur || { buzzes: 0, bestBuzz: null, wins: 0, games: 0 };
        cur.games = (cur.games || 0) + 1;
        if (won) cur.wins = (cur.wins || 0) + 1;
        return cur;
      }).catch(()=>{});
    });
  }).catch(()=>{});
}

// ── SPIELER-ACCOUNTS (Übersicht + ewige Bestenliste) ──
// Alle jemals angelegten Accounts, live aus Firebase - unabhängig davon, ob
// sie gerade online sind. Team-Zuteilung, Avatar/Farbe und Statistik leben
// direkt am Account und sind damit geräteübergreifend und permanent.
let allPlayers = [];
let playersTab = 'list';
let playersRef = null;
let playersPresenceRef = null;
let onlinePlayerKeys = {}; // { accountKey: true } - wer gerade verbunden ist (Presence-Key == Account-Key)
// Merkt sich, von welchem Screen aus die Spielerübersicht geöffnet wurde
// (Hauptmenü oder ein Setup-Screen), damit "Zurück" dorthin zurückführt.
let playersReturnScreen = 'menu-screen';
function openPlayersScreen(returnTo){
  playersReturnScreen = returnTo || 'menu-screen';
  showScreen('players-screen');
}
function closePlayersScreen(){ showScreen(playersReturnScreen); }
/* Spielerdaten kommen aus Firebase, dessen Regeln offen sind: jeder mit dem
   Link kann dort schreiben, was er will. Deshalb wird alles, was danach in
   Markup oder Attributen landet, beim Einlesen auf die erwartete Form gebracht
   (siehe tpSanitizeCats in tp.js); die Ausgabestellen escapen zusaetzlich. */
/** @param {any} t @returns {number|null} */
function cleanTeamIdx(t){ return (typeof t === 'number' && Number.isInteger(t) && t >= 0 && t < 8) ? t : null; }
/** @param {any} n @returns {number} */
function cleanNum(n){ return (typeof n === 'number' && isFinite(n)) ? n : 0; }
/** Nur #rgb bis #rrggbbaa - alles andere (auch "red;background:url(...)") wird grau.
 *  @param {any} c @returns {string} */
function safeColor(c){ return (typeof c === 'string' && /^#[0-9a-f]{3,8}$/i.test(c)) ? c : '#888888'; }
/** @param {string} key @param {any} p */
function cleanPlayerAccount(key, p){
  const o = p && typeof p === 'object' ? p : {};
  const st = o.stats && typeof o.stats === 'object' ? o.stats : {};
  return {
    ...o, key,
    name: String(o.name == null ? '' : o.name),
    team: cleanTeamIdx(o.team),
    color: safeColor(o.color),
    // Letzte Teilnahme (Handy stempelt sie, expireStalePlayers in buzzer.js).
    seen: (typeof o.seen === 'number' && isFinite(o.seen)) ? o.seen : null,
    stats: {
      ...st,
      buzzes: cleanNum(st.buzzes), wins: cleanNum(st.wins), games: cleanNum(st.games),
      bestBuzz: (typeof st.bestBuzz === 'number' && isFinite(st.bestBuzz)) ? st.bestBuzz : null,
    },
  };
}
function ensurePlayersConnected(){
  if (playersRef) return;
  try {
    if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
    playersRef = firebase.database().ref('buzzer/players');
    playersRef.on('value', snap => {
      const v = snap.val() || {};
      allPlayers = Object.entries(v).map(([key, p]) => cleanPlayerAccount(key, p));
      if (screenActive('players-screen')) setPlayersTab(playersTab, true);
      refreshOpenRosterLobby();
      // Nach F5 kommen die Accounts (und mit ihnen die Teams) erst nach dem Zeichnen an.
      if (pihState.active && screenActive('pih-screen')) { pihRenderTeams(); updateGamemaster(); }
    });
    playersPresenceRef = firebase.database().ref('buzzer/presence');
    playersPresenceRef.on('value', snap => {
      onlinePlayerKeys = {};
      const v = snap.val() || {};
      // Nur Eintraege mit Namen: ein Teamklick auf einen Offline-Account legt
      // sonst {team} ohne Namen an, und der Spieler galt als online.
      Object.keys(v).forEach(key => { if (v[key] && v[key].name) onlinePlayerKeys[key] = true; });
      if (screenActive('players-screen') && playersTab === 'list') renderPlayersList();
      refreshOpenRosterLobby();
    });
  } catch {}
}
function setPlayersTab(tab, silent){
  playersTab = tab;
  setClass('players-tab-list', 'active', tab === 'list');
  setClass('players-tab-board', 'active', tab === 'board');
  if (tab === 'list') renderPlayersList(); else renderPlayersLeaderboard();
}
/* Die Teams des zuletzt aktiven Kontexts, für die Spielerübersicht.

   Läuft gerade eine Show, zählen deren eingefrorene Namen - sonst die, die im
   Setup stehen (contextTeamNames in buzzer.js, dieselbe Quelle wie die
   Lobbys). "Der Dümmste fliegt" und "Der Preis ist heiß" landeten hier früher
   im Rückfall auf state.teamNames und zeigten die Teamnamen einer
   Feud-Runde an - aus einem Spiel, das gerade gar nicht läuft.
   @returns {string[]} */
function currentTeamNames(){
  const laufend = activeBuzzerContext === 'jeopardy' ? jeopardyState.teamNames
                : activeBuzzerContext === 'wwds' ? wwdsState.teamNames
                : activeBuzzerContext === 'tp' ? tpState.teamNames
                : activeBuzzerContext === 'feud' ? state.teamNames
                : null;
  if (laufend && laufend.length) return laufend;
  return contextTeamNames(activeBuzzerContext);
}
/** Ein einzelner Teamname, mit "Team N" als Rückfall.
 *  @param {number} i @returns {string} */
function currentTeamLabel(i){
  return currentTeamNames()[i] || ('Team ' + (i+1));
}
/* "zuletzt vor 5 h" fuer die Spieleruebersicht. Mit Team und weniger als
   12 h bis zum Ablauf (48 h, expireStalePlayers) steht die Restzeit dabei -
   so sieht der Host vor der Show, wessen Zuteilung gleich verfaellt.
   @param {{seen:number|null, team:number|null}} p @returns {string} */
function playerSeenText(p){
  if (p.seen === null) return 'zuletzt: unbekannt';
  const h = Math.max(0, (Date.now() - p.seen) / 3600000);
  const wann = h < 1 ? 'vor <1 h' : h < 48 ? `vor ${Math.floor(h)} h` : `vor ${Math.floor(h / 24)} Tagen`;
  const rest = 48 - h;
  const ablauf = (p.team !== null && rest > 0 && rest < 12) ? ` (Team noch ${Math.ceil(rest)} h)` : '';
  return 'zuletzt ' + wann + ablauf;
}
function renderPlayersList(){
  const el = document.getElementById('players-content');
  if (!allPlayers.length){
    el.innerHTML = `<div class="q-list-item" style="justify-content:center;color:rgba(255,255,255,.35);">Noch keine Spieler-Accounts angelegt.</div>`;
    return;
  }
  const sorted = [...allPlayers].sort((a,b) => {
    const aOn = !!onlinePlayerKeys[a.key], bOn = !!onlinePlayerKeys[b.key];
    if (aOn !== bOn) return aOn ? -1 : 1;
    return a.name.localeCompare(b.name, 'de');
  });
  const teamTagColors = ['#E8453C','#3B82F6','#22C55E'];
  // Genau so viele Team-Knöpfe, wie es Teams gibt. Vorher standen hier immer
  // drei - bei zwei Teams war der dritte Knopf eine Falle: wer ihn traf, war
  // in keiner Wertung mehr dabei und stand trotzdem als "Team 3" da.
  const teamNames = currentTeamNames();
  el.innerHTML = `<div class="q-list">${sorted.map(p => {
    const teamTag = (p.team !== undefined && p.team !== null)
      ? `<span class="player-team-tag" style="background:${teamTagColors[p.team]||'#888'}22;color:${teamTagColors[p.team]||'#888'};">${escapeHtml(currentTeamLabel(p.team))}</span>`
      : `<span class="player-team-tag" style="background:rgba(255,255,255,.06);color:rgba(255,255,255,.35);">kein Team</span>`;
    const s = p.stats || {};
    const online = !!onlinePlayerKeys[p.key];
    const onlineDot = online ? `<span class="online-dot" title="Online"></span>` : `<span class="online-dot offline" title="Offline"></span>`;
    return `<div class="q-list-item player-row">
      <span class="q-label">${onlineDot}${playerAvatarHtml(p)}<b>${escapeHtml(p.name)}</b>${teamTag}
        <span class="player-stats">🔔${cleanNum(s.buzzes)} · 🏆${cleanNum(s.wins)}/${cleanNum(s.games)}${typeof s.bestBuzz === 'number' ? ' · ⚡'+s.bestBuzz.toFixed(2)+'s':''}${online ? '' : ' · ' + escapeHtml(playerSeenText(p))}</span>
      </span>
      <div class="q-btns">
        <span class="player-team-btns">${playerTeamButtonsHtml(p, teamNames, '')}</span>
        <button class="btn btn-secondary" style="padding:6px 10px;font-size:.7rem;" onclick="resetPlayerPassword(${escJsArg(p.key)}, ${escJsArg(p.name)})">🔑 Passwort</button>
        <button class="btn btn-danger" style="padding:6px 10px;font-size:.7rem;" onclick="deletePlayerAccount(${escJsArg(p.key)}, ${escJsArg(p.name)})">🗑️ Löschen</button>
      </div>
    </div>`;
  }).join('')}</div>`;
}
async function deletePlayerAccount(key, name){
  if (!confirm(`Account "${name}" wirklich komplett löschen? Team, Avatar und Statistiken gehen dabei verloren. Das kann nicht rückgängig gemacht werden.`)) return;
  try {
    await firebase.database().ref('buzzer/players/' + key).remove();
    await firebase.database().ref('buzzer/presence/' + key).remove();
  } catch (e) { console.error('deletePlayerAccount failed', e); alert('Fehler beim Löschen.'); }
}
// PIN/Passwort ist am Account als Einweg-Hash (SHA-256) gespeichert und daher
// nie im Klartext einsehbar - der Host kann hier stattdessen ein neues setzen.
function playerKeyOf(name){ return (name||'').trim().toLowerCase().replace(/[.#$/\[\]]/g,'_').slice(0,40); }
async function hashPlayerPin(name, pin){
  const data = new TextEncoder().encode('keller:'+playerKeyOf(name)+':'+pin);
  const buf = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('');
}
async function resetPlayerPassword(key, name){
  const pin = prompt(`Neues Passwort/PIN für ${name} (mind. 5 Zeichen):`);
  if (pin === null) return;
  if (pin.length < 5) { alert('Passwort muss mind. 5 Zeichen haben.'); return; }
  const ph = await hashPlayerPin(name, pin);
  firebase.database().ref('buzzer/players/' + key + '/pin').set(ph)
    .then(() => alert(`Passwort für ${name} wurde zurückgesetzt.`))
    .catch(() => alert('Fehler beim Zurücksetzen.'));
}
function renderPlayersLeaderboard(){
  const el = document.getElementById('players-content');
  const withStats = allPlayers.filter(p => (p.stats?.games||0) > 0 || (p.stats?.buzzes||0) > 0);
  if (!withStats.length){
    el.innerHTML = `<div class="q-list-item" style="justify-content:center;color:rgba(255,255,255,.35);">Noch keine Spiele/Buzzes aufgezeichnet.</div>`;
    return;
  }
  const byWins = [...withStats].sort((a,b) => (b.stats.wins||0) - (a.stats.wins||0) || (b.stats.games||0) - (a.stats.games||0));
  const byBuzz = [...allPlayers].filter(p => p.stats?.bestBuzz != null).sort((a,b) => a.stats.bestBuzz - b.stats.bestBuzz);
  const medals = ['🥇','🥈','🥉'];
  el.innerHTML = `
    <div class="page-title" style="font-size:.85rem;margin-bottom:6px;">🏆 Meiste Siege</div>
    <div class="q-list" style="margin-bottom:20px;">${byWins.slice(0,15).map((p,i) => `
      <div class="q-list-item"><span class="q-label"><span class="q-num">${medals[i]||(i+1)+'.'}</span>${playerAvatarHtml(p)}${escapeHtml(p.name)}</span>
      <span style="font-family:'Bebas Neue',sans-serif;font-size:1.2rem;color:#FFD23F;">${cleanNum(p.stats.wins)} Siege <span style="color:rgba(255,255,255,.3);font-size:.7rem;font-family:'Inter',sans-serif;">/ ${cleanNum(p.stats.games)} Spiele</span></span></div>`).join('')}</div>
    <div class="page-title" style="font-size:.85rem;margin-bottom:6px;">⚡ Schnellste Buzzer</div>
    <div class="q-list">${byBuzz.slice(0,15).map((p,i) => `
      <div class="q-list-item"><span class="q-label"><span class="q-num">${medals[i]||(i+1)+'.'}</span>${playerAvatarHtml(p)}${escapeHtml(p.name)}</span>
      <span style="font-family:'Bebas Neue',sans-serif;font-size:1.2rem;color:#FFD23F;">${p.stats.bestBuzz.toFixed(2)}s</span></div>`).join('')}</div>`;
}

// ── HOST-NOTIZEN ── (automatisch gespeichert, geräteseitig)
function loadHostNotes(){
  fieldSet('host-notes-text', storeGet('hostNotes', ''));
  renderNotesChecklist();
}
function saveHostNotes(){
  storeSet('hostNotes', fieldVal('host-notes-text'));
  renderNotesChecklist();
}
// Wird von der Notizen-Box im GM-Panel (und darüber vom Gamepad-Handy) aufgerufen.
// Rendert bewusst NICHT das GM-Panel neu (kein updateGamemaster()) - sonst würde
// jeder Tastendruck das eigene Eingabefeld unterbrechen.
function saveHostNotesRemote(text){
  storeSet('hostNotes', text);
  const el = fieldEl('host-notes-text');
  if (el && el.value !== text) el.value = text;
  renderNotesChecklist();
}

// Zeilen, die mit "/" enden, werden als anklickbare Checkliste angezeigt -
// z.B. "Getränke nachfüllen /". Der erledigt-Status wird getrennt von den
// Notizen selbst gespeichert (per Zeilentext), damit er Bearbeitungen an
// anderen Zeilen übersteht.
function parseNoteChecklist(text){
  return (text || '').split('\n')
    .map(l => l.trim())
    .filter(l => l.length > 1 && l.endsWith('/'))
    .map(l => l.slice(0, -1).trim())
    .filter(Boolean);
}
function loadNotesChecked(){
  return new Set(storeGetJson('hostNotesChecked', []));
}
function saveNotesChecked(set){
  storeSetJson('hostNotesChecked', [...set]);
}
let noteChecklistItems = [];
function renderNotesChecklist(){
  const el = document.getElementById('host-notes-checklist');
  if (!el) return;
  noteChecklistItems = parseNoteChecklist(fieldVal('host-notes-text'));
  if (!noteChecklistItems.length){ el.innerHTML = ''; el.style.display = 'none'; return; }
  const checked = loadNotesChecked();
  el.style.display = '';
  el.innerHTML = noteChecklistItems.map((text, i) => `
    <div class="note-check-item ${checked.has(text) ? 'done' : ''}" onclick="toggleNoteChecked(${i})">
      <span class="note-check-box">${checked.has(text) ? '✓' : ''}</span>
      <span class="note-check-text">${escapeHtml(text)}</span>
    </div>`).join('');
}
function toggleNoteChecked(i){
  const text = noteChecklistItems[i];
  if (text === undefined) return;
  const checked = loadNotesChecked();
  if (checked.has(text)) checked.delete(text); else checked.add(text);
  saveNotesChecked(checked);
  renderNotesChecklist();
}

// ── TURNIER ── Mehrtägige Gameshow: gleiche Teams, gewichtete Spiele, Gesamtwertung.

/* ── ERSATZ-DATENBANK SICHTBAR MACHEN ──────────────────────────────────────
   Mit ?stumm=1 laedt index.html tools/gemeinsam/fbstub.js statt Firebase (siehe
   Kommentar dort). Das ist fuer die Durchgeh-Seite gedacht und sonst eine
   Falle: die Seite sieht normal aus, aber kein Handy kommt an. Deshalb ein
   Balken, der nicht zu uebersehen ist und nicht weggeklickt werden kann. */
(function(){
  if (!new URLSearchParams(location.search).has('stumm')) return;
  const b = document.createElement('div');
  b.id = 'stumm-balken';
  b.textContent = '⚠ Ersatz-Datenbank (?stumm=1) — Handys sind NICHT verbunden. Nur zum Durchsehen.';
  b.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:99999;background:#B42318;color:#fff;'
    + 'font:700 13px/1.6 system-ui,sans-serif;text-align:center;padding:5px 10px;letter-spacing:.4px;'
    + 'pointer-events:none;box-shadow:0 2px 10px rgba(0,0,0,.45);';
  (document.body || document.documentElement).appendChild(b);
})();
