// @ts-check
/* ═══ INTROS ════════════════════════════════════════════════════════════════
   Alle Intros laufen über eine Funktion: playIntro(daten, weiter). Die drei
   festen (Keller, Keller Tag 2, Geburtstag) sind Vorlagen im selben Format
   wie das eigene Intro - eine Kopfzeile, ein Takt, eine Bühne und eine Liste
   von Stufen.

   Bis Oktober 2026 standen die drei festen Intros als fertiges Markup in
   feud.js und jeopardy.js, mit fest verdrahteter Taktung (.s1 bis .s7) im
   Stylesheet, und das eigene Intro baute dieselbe Bühne ein viertes Mal
   nach. Wer an der Bühne etwas änderte, musste es an drei, vier Stellen
   nachziehen; wer am Keller-Intro einen Satz ändern wollte, musste in den
   Code. Jetzt lädt der Editor jede Vorlage als Ausgangspunkt.

   Die Bühnen benutzen feste ids (#kg, #kgb, #kgn), an denen die Stile hängen.
   Es läuft immer nur ein Intro gleichzeitig, die id ist also nie zweimal im
   Dokument.

   Die Taktung rechnet JavaScript aus und schreibt sie als CSS-Variablen ins
   style-Attribut (--d, --dur, --st je Stufe, --i je Buchstabe). Animiert
   wird ausschließlich mit CSS - warum nicht mit GSAP, steht in styles.css
   über dem Block INTRO-BÜHNEN: kurz, das Zuschauerfenster spiegelt nur den
   DOM und führt selbst keinen Code aus.
   ════════════════════════════════════════════════════════════════════════ */

/** Eine Stufe des Intros. Alle vier Zeilen sind freiwillig - leere werden
 *  weggelassen, damit eine Stufe auch nur aus einem Wort bestehen kann.
 *  deco ist ein Extra über dem Text (Teams, Torte, Tag 1 + Tag 2) oder
 *  'geld': dann wird die große Zeile als Geldbetrag gesetzt.
 *  @typedef {{ lbl: string, big: string, pink: string, sub: string, deco: string }} IntroSlide */
/** @typedef {{ header: string, seconds: number, stage: string, slides: IntroSlide[] }} IntroDaten */

const INTRO_MAX_SLIDES = 12;
const INTRO_MIN_SECONDS = 2;
const INTRO_MAX_SECONDS = 12;

/* Drei Bühnen. Der Text, die Taktung und alles andere bleiben gleich - nur
   das Aussehen wechselt, damit zwei Abende hintereinander nicht identisch
   anfangen. Der Schlüssel wird gespeichert, deshalb hier feste Namen und kein
   Index: eine spätere vierte Bühne darf die Reihenfolge ändern, ohne alte
   Einstellungen umzudeuten. */
const INTRO_STAGES = [
  { key:'buehne',     id:'kg',  name:'Kellerbühne (Gold)', hint:'Holzwand, Scheinwerfer, Lämpchenrahmen' },
  { key:'geburtstag', id:'kgb', name:'Geburtstag (warm)',  hint:'Wärmeres Licht, Luftballons an den Rändern' },
  { key:'neon',       id:'kgn', name:'Neon-Nacht (Retro)', hint:'Sonnenuntergang, Gitterboden, Leuchtschrift' },
];

/* Extras einer Stufe. '' heißt: nur Text. */
const INTRO_DECOS = [
  { key:'',      name:'Kein Extra' },
  { key:'teams', name:'Zwei Teams' },
  { key:'torte', name:'Geburtstagstorte' },
  { key:'tage',  name:'Tag 1 + Tag 2' },
  { key:'geld',  name:'Geldbetrag (große Zeile grün)' },
];

/** @param {any} key
 *  @returns {string} */
function introStageKey(key){
  return INTRO_STAGES.some(st => st.key === key) ? String(key) : 'buehne';
}
/** @returns {string} */
function introStage(){ return introStageKey(introData.stage); }

/** Kurzschreibweise für die Vorlagen unten.
 *  @param {string} lbl @param {string} big @param {string} pink @param {string} sub @param {string} [deco]
 *  @returns {IntroSlide} */
function introStufe(lbl, big, pink, sub, deco){
  return { lbl, big, pink, sub, deco: deco || '' };
}

/* Die drei festen Intros als Vorlagen. Als Funktion, weil das
   Geburtstags-Intro den Namen erst beim Abspielen einsetzt (Feld neben der
   Intro-Auswahl, getBdayName in feud.js). */
const INTRO_PRESETS = {
  keller: { name:'Keller Gameshow', daten: () => ({
    header: 'Die Große Keller Gameshow', seconds: 4.6, stage: 'buehne',
    slides: [
      introStufe('', 'HERZLICH', 'WILLKOMMEN!', ''),
      introStufe('Die Große', 'KELLER', 'GAMESHOW', ''),
      introStufe('Das erwartet euch', 'EINE 2-TEILIGE', 'GAMESHOW', ''),
      introStufe('Heute Abend spielen wir', 'GAMESHOW', 'NUMMER 1', ''),
      introStufe('Und morgen…', '', '? ? ?', 'eine noch unbekannte Show'),
      introStufe('An beiden Tagen gilt', 'DIESELBEN TEAMS', '', '', 'teams'),
      introStufe('Wer nach 2 Tagen vorn liegt, gewinnt', '30 €', '', '…aufs Gewinner-Team aufgeteilt!', 'geld'),
    ],
  }) },
  tag2: { name:'Keller Gameshow — Tag 2', daten: () => ({
    header: 'Die Große Keller Gameshow · Tag 2', seconds: 3.3, stage: 'buehne',
    slides: [
      introStufe('', 'WILLKOMMEN', 'ZURÜCK!', ''),
      introStufe('Runde 2 von 2', 'DAS GROSSE', 'FINALE', ''),
      introStufe('Gestern noch geheim…', '', '? ? ?', 'heute wird sie gespielt!'),
      introStufe('Nichts ändert sich', 'DIESELBEN TEAMS', '', '', 'teams'),
      introStufe('Jetzt zählt', 'DER GESAMTSTAND', '', '', 'tage'),
      introStufe('Wer am Ende vorn liegt, gewinnt', '30 €', '', '…aufs Gewinner-Team aufgeteilt!', 'geld'),
    ],
  }) },
  bday: { name:'Geburtstag', daten: () => {
    const name = getBdayName();
    const gross = name.toUpperCase();
    return {
      header: `Die Große ${name}-Geburtstagsshow`, seconds: 4.6, stage: 'geburtstag',
      slides: [
        introStufe('', 'HERZLICH', 'WILLKOMMEN!', ''),
        introStufe('Heute steigt', `${gross}S`, 'GEBURTSTAGSSHOW', ''),
        introStufe('Der Grund für das ganze Theater', '', gross, '', 'torte'),
        introStufe('Das erwartet euch', 'SPIEL, SPASS', 'UND CHAOS', ''),
        introStufe('Und es gilt', 'TEAM GEGEN TEAM', '', '', 'teams'),
        introStufe('Für das Siegerteam gibt es', 'EWIGE EHRE', '', '…und Angeberrechte bis nächstes Jahr'),
        introStufe('', 'HAPPY BIRTHDAY', `${gross}!`, '', 'torte'),
      ],
    };
  } },
};

/* Die Voreinstellung des eigenen Intros ist bewusst ein fertiges Beispiel:
   so sieht der Host beim ersten Öffnen etwas statt leerer Felder und kann
   einzelne Zeilen austauschen, statt alles selbst zu erfinden. */
/** @type {IntroDaten} */
let introData = {
  header: 'Die Große Keller Gameshow',
  seconds: 4.6,
  stage: 'buehne',
  slides: [
    introStufe('', 'HERZLICH', 'WILLKOMMEN!', ''),
    introStufe('Heute Abend', 'DIE GROSSE', 'GAMESHOW', ''),
    introStufe('Es spielen', 'ZWEI TEAMS', '', 'Gleiche Teams, beide Tage', 'teams'),
    introStufe('Zu gewinnen gibt es', '30 €', '', 'aufs Gewinner-Team aufgeteilt', 'geld'),
    introStufe('', 'LOS', 'GEHT’S!', ''),
  ],
};

function introSave(){ storeSaveData('introData', introData, 'Die Intros'); }
/* Importdatei und localStorage sind beide fremde Eingabe: auf die erwartete
   Form bringen (Texte als String, Bühne und Extra aus der Liste, Anzahl
   begrenzt). Erwartet ein Objekt mit einer Liste slides.
   @param {any} d
   @returns {IntroDaten} */
function introClean(d){
  return {
    header: String(d.header || ''),
    seconds: Number(d.seconds) || 4.6,
    stage: introStageKey(d.stage),
    slides: d.slides.slice(0, INTRO_MAX_SLIDES).map((/** @type {any} */ s) => ({
      lbl: String((s && s.lbl) || ''), big: String((s && s.big) || ''),
      pink: String((s && s.pink) || ''), sub: String((s && s.sub) || ''),
      deco: INTRO_DECOS.some(x => x.key === (s && s.deco)) ? String(s.deco) : '',
    })),
  };
}
function introLoad(){
  const d = storeGetJson('introData', null);
  if (d && typeof d === 'object' && Array.isArray(d.slides)) introData = introClean(d);
}

/** Sekunden je Stufe, in sinnvollen Grenzen.
 *  @param {any} wert
 *  @returns {number} */
function introClampSeconds(wert){
  const n = Number(wert);
  if (!isFinite(n)) return 4.6;
  return Math.min(INTRO_MAX_SECONDS, Math.max(INTRO_MIN_SECONDS, n));
}
/** @returns {number} */
function introSeconds(){ return introClampSeconds(introData.seconds); }

/** Hat die Stufe etwas zu zeigen? Leere Stufen werden übersprungen.
 *  @param {IntroSlide} s
 *  @returns {boolean} */
function introSlideHasContent(s){
  return !!(s && (s.lbl || s.big || s.pink || s.sub || s.deco));
}

/* ── Abspielen ──────────────────────────────────────────────────────────── */

/* Die beiden Team-Figuren. Bewusst in Mint und Rosa statt in den festen
   Team-Farben (rot, blau): sie stehen für "zwei Teams" allgemein, nicht für
   Team 1 und Team 2 - so standen sie schon in den alten Intros. */
/** @param {string} fill
 *  @param {number} blick  Pupillen leicht nach links (-1) oder rechts (1)
 *  @returns {string} */
function introBlobSvg(fill, blick){
  const x = 26 + blick, x2 = 45 + blick;
  return `<svg width="70" height="70" viewBox="0 0 70 70" aria-hidden="true"><ellipse cx="35" cy="38" rx="27" ry="29" fill="${fill}" stroke="#111" stroke-width="4"/><circle cx="26" cy="34" r="8" fill="#fff" stroke="#111" stroke-width="3"/><circle cx="45" cy="34" r="8" fill="#fff" stroke="#111" stroke-width="3"/><circle cx="${x}" cy="35" r="3.5" fill="#111"/><circle cx="${x2}" cy="35" r="3.5" fill="#111"/><path d="M27 49 q8 8 17 0" fill="none" stroke="#111" stroke-width="3.5" stroke-linecap="round"/></svg>`;
}

/** @param {string} deco
 *  @returns {string} */
function introDecoHtml(deco){
  if (deco === 'teams') return `<div class="teamrow">${introBlobSvg('#6DD3B0', 1)}${introBlobSvg('#F58BB8', -1)}</div>`;
  if (deco === 'tage')  return `<div class="plus"><span class="pill">TAG 1</span><b>+</b><span class="pill">TAG 2</span></div>`;
  if (deco === 'torte') return `
    <div class="cake">
      <div class="flame f1"></div><div class="flame f2"></div><div class="flame f3"></div>
      <div class="candle c1"></div><div class="candle c2"></div><div class="candle c3"></div>
      <div class="icing"></div>
      <div class="tier t2"></div>
      <div class="tier t1"></div>
      <div class="plate"></div>
    </div>`;
  return '';
}

/** Zerlegt eine große Zeile in Buchstaben, jeder mit seiner Nummer --i.
 *  Wörter bleiben als .w zusammen, sonst bräche der Browser mitten im Wort
 *  um. Array.from statt split(''), damit ein Emoji ein Zeichen bleibt.
 *  @param {string} text
 *  @param {{ n: number }} zaehler  läuft über beide großen Zeilen weiter
 *  @returns {string} */
function introLetters(text, zaehler){
  return text.split(' ').map(wort => !wort ? '' :
    `<span class="w">${Array.from(wort).map(ch =>
      `<span class="ch${ch === '?' ? ' qm' : ''}" style="--i:${zaehler.n++}">${escapeHtml(ch)}</span>`
    ).join('')}</span>`
  ).join(' ');
}

/** Eine Stufe als Markup.
 *  @param {IntroSlide} s
 *  @param {number} start   Sekunden ab Beginn
 *  @param {number} laenge  Sekunden
 *  @param {boolean} letzte bleibt stehen, bis der Host klickt
 *  @param {string[]} konfetti  Farben der Konfetti-Explosion, leer = keine
 *  @returns {string} */
function introSlideHtml(s, start, laenge, letzte, konfetti){
  const zaehler = { n: 0 };
  const zeichen = Array.from((s.big + s.pink).replace(/\s+/g, '')).length;
  // Lange Zeilen leuchten schneller durch, damit die letzte Birne nicht erst
  // angeht, wenn die Stufe schon wieder ausblendet: höchstens 1,1 s für alle.
  const abstand = Math.min(0.055, 1.1 / Math.max(1, zeichen));
  const klein = (/** @type {string} */ t) => Array.from(t).length > 11 ? ' sm' : '';
  const style = `--d:${start.toFixed(2)}s;--dur:${laenge.toFixed(2)}s;--st:${abstand.toFixed(3)}s;`;
  return `<div class="screen cs${letzte ? ' hold' : ''}" style="${style}">
      <i class="flare"></i>${introConfettiHtml(konfetti)}
      ${introDecoHtml(s.deco)}
      ${s.lbl  ? `<p class="lbl">${escapeHtml(s.lbl)}</p>` : ''}
      ${s.big  ? `<p class="big${s.deco === 'geld' ? ' euro' : klein(s.big)}">${introLetters(s.big, zaehler)}</p>` : ''}
      ${s.pink ? `<p class="big pink${klein(s.pink)}">${introLetters(s.pink, zaehler)}</p>` : ''}
      ${s.sub  ? `<p class="sub">${escapeHtml(s.sub)}</p>` : ''}
    </div>`;
}

/** 22 Konfettistücke, die von der Mitte aus nach außen fliegen. Richtung
 *  und Weite werden hier gewürfelt und als --x/--y/--r mitgegeben, die
 *  Bewegung selbst macht CSS (kgBurst).
 *  @param {string[]} farben
 *  @returns {string} */
function introConfettiHtml(farben){
  if (!farben.length) return '';
  let out = '';
  for (let k = 0; k < 22; k++){
    const winkel = (k / 22) * Math.PI * 2 + Math.random() * 0.4;
    const weite = 22 + Math.random() * 26;           // in vmin
    const x = Math.cos(winkel) * weite * 1.5;        // breiter als hoch
    const y = Math.sin(winkel) * weite - 10;         // leicht nach oben
    const r = Math.round(Math.random() * 540 - 270);
    out += `<i class="cf" style="--x:${x.toFixed(1)}vmin;--y:${y.toFixed(1)}vmin;--r:${r}deg;--c:${farben[k % farben.length]}"></i>`;
  }
  return out;
}

/* Goldstaub: 26 kleine Körner hinter der Schrift, 5 große, weiche davor.
   Negative Verzögerung, damit beim Start schon Staub im Bild ist, statt
   dass alles gemeinsam von unten hochsteigt.
   @param {HTMLElement} stage */
function introDust(stage){
  for (let k = 0; k < 31; k++){
    const vorn = k >= 26;
    const d = document.createElement('i');
    d.className = vorn ? 'dust vorn' : 'dust';
    const groesse = vorn ? 18 + Math.random() * 22 : 2 + Math.random() * 4;
    const dauer = vorn ? 10 + Math.random() * 8 : 16 + Math.random() * 18;
    d.style.cssText = `left:${(Math.random() * 100).toFixed(1)}%;width:${groesse.toFixed(1)}px;height:${groesse.toFixed(1)}px;`
      + `opacity:${(vorn ? 1 : 0.4 + Math.random() * 0.5).toFixed(2)};z-index:${vorn ? 8 : 3};`
      + `--dx:${Math.round(Math.random() * 120 - 60)}px;animation-duration:${dauer.toFixed(1)}s;animation-delay:-${(Math.random() * dauer).toFixed(1)}s;`;
    stage.appendChild(d);
  }
}

/** Baut die Bühne und spielt sie ab.
 *  @param {IntroDaten} daten
 *  @param {() => void} [onDone] */
function playIntro(daten, onDone){
  const dur = introClampSeconds(daten.seconds);
  const slides = (daten.slides || []).filter(introSlideHasContent);
  if (!slides.length){
    // Nichts eingetragen: still überspringen statt eine leere Bühne zeigen.
    if (onDone) onDone();
    return;
  }
  const stage = INTRO_STAGES.find(st => st.key === introStageKey(daten.stage)) || INTRO_STAGES[0];
  // Konfetti je Bühne in ihren eigenen Farben. Auf der Geburtstagsbühne bei
  // jeder Stufe, sonst nur beim Geldbetrag und auf der letzten Stufe - zu
  // oft, und es ist kein Ereignis mehr.
  const farben = stage.key === 'geburtstag' ? ['#FF5DA2','#FFC93C','#7FE5B0','#8FB8FF','#FF8A5C','#C9A0FF']
               : stage.key === 'neon'       ? ['#FF2E88','#7DF9FF','#FFFFFF','#C9A0FF']
               :                              ['#FFD24D','#FFF0B0','#FF5DA2','#F7C42F'];
  // Die letzte Stufe blendet nicht wieder aus - sie bleibt stehen, bis der
  // Host klickt. Sonst steht die Bühne am Ende leer da.
  const html = slides.map((s, i) => {
    const letzte = i === slides.length - 1;
    const knall = stage.key === 'geburtstag' || letzte || s.deco === 'geld';
    return introSlideHtml(s, 0.3 + i * dur, letzte ? 2 : dur, letzte, knall ? farben : []);
  }).join('');

  const kopf = escapeHtml(daten.header || '');
  // Die Neon-Bühne hat bewusst KEIN .frame: der Lämpchenrahmen gehört zur
  // Keller- und Geburtstagsbühne. Fehlt das Element, überspringt runKgIntro
  // den Bau.
  const buehne = stage.key === 'neon'
    ? `<div id="kgn">
        <div class="sky"></div>
        <div class="stars"></div>
        <div class="sun"></div>
        <div class="horizon"></div>
        <div class="grid"></div>
        <div class="scan"></div>
        <div class="vig"></div>
        <div class="grain"></div>
        ${kopf ? `<div class="header">${kopf}</div>` : ''}
        ${html}
        <div class="kg-hint">Klicken um fortzufahren</div>
      </div>`
    : `<div id="${stage.id}">
        <div class="wall"></div>
        <div class="rays"></div>
        <div class="haze"></div>
        <div class="floor"></div>
        <div class="cone coneL"></div>
        <div class="cone coneR"></div>
        <div class="cord"><div class="bulb"></div></div>
        <div class="vig"></div>
        <div class="frame"></div>
        <div class="grain"></div>
        ${kopf ? `<div class="header"><span class="star">★</span>${kopf}<span class="star">★</span></div>` : ''}
        ${html}
        <div class="kg-hint">Klicken um fortzufahren</div>
      </div>`;
  const overlay = document.createElement('div');
  overlay.id = 'kg-overlay';
  overlay.innerHTML = buehne;
  overlay.dataset.film = stage.key;
  overlay.dataset.takt = JSON.stringify({ dur });
  const buehnenEl = /** @type {HTMLElement} */ (overlay.firstElementChild);
  if (stage.key === 'geburtstag') introBalloons(buehnenEl);
  if (stage.key !== 'neon') introDust(buehnenEl);
  runKgIntro(overlay, onDone);
}

/* Luftballons steigen nur an den Rändern auf. Quer durch die Mitte gelegt
   wandern sie sonst hinter Torte und Schrift durch und werden als Teil des
   Bildes gelesen statt als Deko.
   @param {HTMLElement} stage */
function introBalloons(stage){
  const lanes = [3, 11, 19, 79, 87, 95];
  ['#FF5DA2','#FFC93C','#7FE5B0','#8FB8FF','#FF8A5C','#C9A0FF'].forEach((c, i) => {
    const b = document.createElement('div');
    b.className = 'balloon';
    b.style.background = c;
    b.style.borderTopColor = c;
    b.style.left = (lanes[i] + Math.random() * 3) + '%';
    b.style.animationDuration = (13 + Math.random() * 9) + 's';
    b.style.animationDelay = (i * 2.6 + Math.random() * 2) + 's';
    b.style.transform = 'scale(' + (0.7 + Math.random() * 0.4) + ')';
    stage.appendChild(b);
  });
}

// Gemeinsamer Ablauf aller Intros: Lämpchenrahmen und Funken aufbauen,
// Sequenz abspielen, per Klick beenden (frühestens nach 1,5s), bei Resize neu
// aufbauen. Der Bildinhalt kommt von playIntro.
/** @param {HTMLElement} overlay
 *  @param {() => void} [onDone] */
function runKgIntro(overlay, onDone) {
  document.body.appendChild(overlay);
  const kg = /** @type {HTMLElement} */ (overlay.firstElementChild);
  const frame = kg.querySelector('.frame');
  const cols = ['#FFD24D', '#FF5DA2'];
  function build() {
    // Bühnen ohne Lämpchenrahmen (Neon-Nacht) haben kein .frame - dort gibt
    // es nichts zu bauen, und ohne diese Zeile würde der Zugriff werfen.
    if (!frame) return;
    frame.innerHTML = '';
    kg.querySelectorAll('.spark').forEach(e => e.remove());
    const W = kg.clientWidth || 680, H = kg.clientHeight || 470, step = 40;
    let i = 0;
    /** @param {number} x @param {number} y */
    function mb(x, y) {
      const b = document.createElement('div');
      b.className = 'mb';
      b.style.left = x + 'px';
      b.style.top = y + 'px';
      const c = cols[i % 2];
      b.style.background = c;
      b.style.boxShadow = '0 0 10px 2px ' + c;
      // Lauflicht: jede dritte Birne leuchtet gleichzeitig. Negative
      // Verzögerung, damit der Rahmen sofort läuft statt erst anzulaufen.
      b.style.animationDelay = (-(i % 3) * 0.4) + 's';
      frame.appendChild(b);
      i++;
    }
    for (let x = 20; x <= W - 20; x += step) mb(x, 14);
    for (let y = 14 + step; y <= H - 40; y += step) mb(W - 14, y);
    for (let x2 = W - 20; x2 >= 20; x2 -= step) mb(x2, H - 14);
    for (let y2 = H - 14 - step; y2 > 14; y2 -= step) mb(14, y2);
    for (let s = 0; s < 12; s++) { const sp = document.createElement('div'); sp.className = 'spark'; sp.style.left = (8 + Math.random() * 84) + '%'; sp.style.top = (14 + Math.random() * 54) + '%'; sp.style.animationDelay = (Math.random() * 1.8) + 's'; kg.appendChild(sp); }
  }
  build();
  // Der Rahmen wird pixelgenau aus kg.clientWidth/-Height berechnet. Läuft
  // build() zu früh (Layout noch nicht fertig) oder ändert sich die Bühne
  // später (Fullscreen am Beamer, verzögertes Layout), säße die rechte/linke
  // Lämpchen-Spalte an der falschen Stelle - z.B. mitten im Bild. Ein
  // ResizeObserver auf der Bühne baut den Rahmen bei JEDER Größenänderung
  // sauber neu (build() leert vorher das Frame), plus ein rAF-Nachbau, sobald
  // das erste Layout steht.
  requestAnimationFrame(() => requestAnimationFrame(() => { if (!done) build(); }));
  kg.classList.add('play');
  let done = false;
  const ro = ('ResizeObserver' in window) ? new ResizeObserver(() => { if (!done) build(); }) : null;
  if (ro) ro.observe(kg);
  function finish() {
    if (done) return;
    done = true;
    if (ro) ro.disconnect();
    overlay.classList.add('leaving');
    let finished = false;
    const cleanup = () => {
      if (finished) return;
      finished = true;
      overlay.remove();
      if (onDone) onDone();
    };
    // Die Stufen und Buchstaben haben eigene, endliche Animationen, deren
    // animationend hier ebenfalls ankommt - nur das Ausblenden des Overlays
    // selbst zählt.
    overlay.addEventListener('animationend', (e) => {
      if (e.target !== overlay) return;
      cleanup();
    });
    setTimeout(cleanup, 900); // kgFadeOut dauert .8s; Netz, falls animationend ausbleibt
  }
  // Kein automatisches Weiter - nach der letzten Stufe klickt der Host.
  let canSkip = false;
  setTimeout(() => { canSkip = true; }, 1500);
  overlay.addEventListener('click', () => { if (canSkip) finish(); });
  const onResize = () => { if (!done) build(); else window.removeEventListener('resize', onResize); };
  window.addEventListener('resize', onResize);
}

/* Die festen Intros - Namen bleiben, weil runIntroThen sie so aufruft. */
/** @param {() => void} [onDone] */
function showGameshowIntro(onDone){ playIntro(INTRO_PRESETS.keller.daten(), onDone); }
/** @param {() => void} [onDone] */
function showGameshowIntroTag2(onDone){ playIntro(INTRO_PRESETS.tag2.daten(), onDone); }
/** @param {() => void} [onDone] */
function showBirthdayIntro(onDone){ playIntro(INTRO_PRESETS.bday.daten(), onDone); }
/** @param {() => void} [onDone] */
function showCustomIntro(onDone){ playIntro(introData, onDone); }

/* Vorschau aus dem Editor heraus - ohne Spielstart, ohne Firebase. Bei
   einem Film-Intro das gewählte, sonst das eigene. */
function previewCustomIntro(){
  const film = introFilmKey();
  if (film) playFilmIntro(film);
  else showCustomIntro();
}

/** Ist in der Auswahl ein Film-Intro gewählt? Dann dessen Schlüssel.
 *  @returns {string} */
function introFilmKey(){
  const v = fieldVal('intro-variant');
  return INTRO_FILME[v] ? v : '';
}

/* ── Film-Intros: Arcade, Primetime, Regie, Tresor, Outrun ─────────────────
   Intros, die keine Stufen abspielen, sondern einen festen Ablauf wie ein
   Vorspann: Arcade (die Show als Automatenspiel, aus dem Intro-Labor
   tools/intros/ übernommen), Primetime (Opener einer Samstagabendshow),
   Regie (Live-Schaltung aus dem Senderstudio), Tresor (Einbruch in den
   Goldtresor) und Outrun (80er-Nachtfahrt). Hier ist das Bild reines CSS,
   aus demselben Grund wie bei den Bühnen oben (BAUPLAN 4.8): das
   Zuschauerfenster spiegelt nur den DOM.

   Wie ein fester Ablauf ohne JavaScript-Zeitleiste geht: alles steht von
   Anfang an im Dokument, jede Einstellung ("Shot") in einem eigenen
   Behälter .ifw mit --a (wann sie erscheint) und --b (wann sie verschwindet).
   Was darin passiert, hat absolute Verzögerungen ab dem Einfügen des
   Overlays. Weil Hauptfenster und Zuschauerfenster das Overlay im selben
   Bild einfügen, laufen beide im Gleichtakt.

   Die Texte (Titel, Teams, Preis) sind für beide dieselben und stehen
   getrennt von den Stufen des eigenen Intros - der Editor zeigt je nach
   gewähltem Intro das eine oder das andere.

   Der Ton läuft nur im Hauptfenster (am Rechner hängen die Lautsprecher),
   wird beim Start einmal komplett eingeplant und folgt dem Ton-Schalter
   (SFX.enabled). Gespielt wird mit den Instrumenten aus js/core.js. */

/** @typedef {{ vorab: string, titelKlein: string, titel1: string, titel2: string,
 *              titelZeile: string, team1: string, team2: string, preis: string }} IntroTexte */

/** @type {IntroTexte} */
const INTRO_TEXTE_STANDARD = {
  vorab: 'Heute Abend', titelKlein: 'Die Große', titel1: 'Keller', titel2: 'Gameshow',
  titelZeile: 'Zwei Teams · Ein Abend · Ein Sieger', team1: 'Team Rot', team2: 'Team Blau', preis: '30 €',
};
/* Reihenfolge und Beschriftung der Felder im Editor. */
const INTRO_TEXT_FELDER = [
  { key:'vorab',      name:'Erste Zeile (alle außer Arcade)',        ph:'z.B. Heute Abend' },
  { key:'titelKlein', name:'Kleine Zeile über dem Titel',            ph:'z.B. Die Große' },
  { key:'titel1',     name:'Titel, erste Zeile',                     ph:'z.B. Keller' },
  { key:'titel2',     name:'Titel, zweite Zeile',                    ph:'z.B. Gameshow' },
  { key:'titelZeile', name:'Schlagzeile (mit · trennen)',            ph:'z.B. Zwei Teams · Ein Abend · Ein Sieger' },
  { key:'team1',      name:'Team oder Spieler 1',                    ph:'z.B. Team Rot' },
  { key:'team2',      name:'Team oder Spieler 2',                    ph:'z.B. Team Blau' },
  { key:'preis',      name:'Preis (leer = ohne)',                    ph:'z.B. 30 €' },
];
/** @type {IntroTexte} */
let introTexte = { ...INTRO_TEXTE_STANDARD };

/** Wie introClean: Speicher und Importdatei sind fremde Eingabe. Ein Feld,
 *  das fehlt, bekommt den Standard; ein absichtlich geleertes bleibt leer.
 *  @param {any} d
 *  @returns {IntroTexte} */
function introTexteClean(d){
  const out = /** @type {IntroTexte} */ ({ ...INTRO_TEXTE_STANDARD });
  INTRO_TEXT_FELDER.forEach(f => {
    const v = d && d[f.key];
    if (v != null) out[f.key] = String(v).slice(0, 80);
  });
  return out;
}
function introTexteSave(){ storeSetJson('introTexte', introTexte); }
function introTexteLoad(){
  const d = storeGetJson('introTexte', null);
  if (d && typeof d === 'object') introTexte = introTexteClean(d);
}

/** Zufallszahl zwischen a und b, für Sterne, Funken, Konfetti.
 *  @param {number} a @param {number} b
 *  @returns {number} */
function introZufall(a, b){ return a + Math.random() * (b - a); }
/** Zahl mit zwei Stellen für ein style-Attribut.
 *  @param {number} n
 *  @returns {string} */
function introF(n){ return n.toFixed(2); }

/* ── Ton ──────────────────────────────────────────────────────────────────
   Die Begleitband der Film-Intros. Jede Funktion bekommt eine absolute
   AudioContext-Zeit, damit der ganze Ablauf beim Start eingeplant wird und
   nicht vom Bildtakt abhängt. Eigener AudioContext statt dem von SFX:
   abbrechen (Klick mitten im Intro) muss alles auf einmal stummschalten
   können, ohne die Spielgeräusche zu treffen.

   Seit 2026-12-22 mit echten Instrumenten (Instrumente in js/core.js) statt
   Sägezähnen und gefiltertem Rauschen. Die Partituren je Intro rufen
   dieselben Namen wie vorher; nur was „Laser", „Schrei" oder „Knarren" aus
   einem gleitenden Oszillator war, hat ein eigenes Geräusch bekommen.
   Synthetisch geblieben sind Luftzüge (Luft ist Rauschen), Pieptöne von
   Geräten und die Spielhalle in Arcade - die sollen so klingen. */
const INTRO_TON = {
  /** @type {AudioContext|null} */
  ctx: null,
  /** @type {GainNode|null} */
  out: null,
  /** @type {AudioBuffer|null} */
  buf: null,
  /** @type {AudioScheduledSourceNode[]} */
  nodes: [],
  /** Neuer Durchlauf; gibt die Startzeit zurück, oder -1 ohne WebAudio.
   *  @returns {number} */
  neu(){
    try {
      if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    } catch { return -1; }
    const c = this.ctx;
    if (!this.buf){
      this.buf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
      const d = this.buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    this.stop();
    if (c.state === 'suspended' && c.resume) c.resume();
    const comp = c.createDynamicsCompressor();
    comp.threshold.value = -12; comp.ratio.value = 4;
    comp.connect(c.destination);
    this.out = c.createGain();
    this.out.gain.value = .68;
    this.out.connect(comp);
    const hall = c.createGain(); hall.gain.value = .2;
    this.out.connect(hall); hall.connect(Instrumente.raum(c, comp, 1.8));
    return c.currentTime + .06;
  },
  stop(){
    this.nodes.forEach(n => { try { n.stop(); } catch {} });
    this.nodes = [];
    if (this.out){ try { this.out.disconnect(); } catch {} this.out = null; }
  },
  /* Beim Wegklicken weich aus statt hart abgeschnitten. */
  ausblenden(){
    if (!this.out || !this.ctx) return;
    this.out.gain.setTargetAtTime(0, this.ctx.currentTime, .12);
    const out = this.out;
    setTimeout(() => { if (this.out === out) this.stop(); }, 900);
  },
  /** Eine Aufnahme aus dem Koffer.
   *  @param {string} name @param {number} t @param {number} v @param {number} [ton]
   *  @param {{rate?:number, dauer?:number, ein?:number, aus?:number, ab?:number, seite?:number}} [o] */
  i(name, t, v, ton, o){
    const s = Instrumente.spiel(this.ctx, this.out, name, t, Object.assign({ v, ton }, o));
    if (s) this.nodes.push(s);
  },
  /** @param {BiquadFilterType} typ @param {number} f @param {number} q @param {AudioNode} ziel */
  filter(typ, f, q, ziel){ const b = this.ctx.createBiquadFilter(); b.type = typ; b.frequency.value = f; if (q) b.Q.value = q; b.connect(ziel); return b; },
  /** @param {OscillatorType} typ @param {number} f @param {number} t @param {number} dauer @param {AudioNode} ziel */
  osz(typ, f, t, dauer, ziel){
    const o = this.ctx.createOscillator(); o.type = typ; o.frequency.setValueAtTime(f, t);
    o.connect(ziel); o.start(t); o.stop(t + dauer); this.nodes.push(o); return o;
  },
  /** Hüllkurve: Anstieg a, halten, exponentiell ausklingen r.
   *  @param {number} t @param {number} a @param {number} wert @param {number} halten @param {number} r */
  huelle(t, a, wert, halten, r){
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(wert, t + a);
    g.gain.setValueAtTime(wert, t + a + halten);
    g.gain.exponentialRampToValueAtTime(.0001, t + a + halten + r);
    g.connect(this.out);
    return g;
  },
  /** Große Trommel. @param {number} t @param {number} [v] */
  kick(t, v){ this.i('trommel', t, .6 * (v == null ? 1 : v)); },
  /** @param {number} t @param {number} [v] */
  snare(t, v){ this.i('snare', t, .8 * (v == null ? .55 : v)); },
  /** Rassel statt Hi-Hat. @param {number} t @param {number} [v] */
  hat(t, v){ this.i('schuettel', t, 1.3 * (v == null ? .18 : v)); },
  /** @param {number} t @param {number} [v] */
  becken(t, v){ this.i('becken', t, v == null ? .35 : v); },
  /** Einschlag: Pauke, große Trommel, darunter ein Gong.
   *  @param {number} t @param {number} [v] */
  aufprall(t, v){
    v = v == null ? 1 : v;
    this.i('trommel', t, .6 * v, undefined, { rate: .86 });
    this.i('pauke', t, .5 * v, undefined, { rate: .9 });
    if (v > .6) this.i('gong', t, .26 * v, undefined, { rate: .92 });
  },
  /** Anlauf vor einem Schlag: Beckenwirbel, der genau auf den Schlag seine
   *  Spitze hat und dort mit der Hand abgestoppt wird.
   *  @param {number} t @param {number} dauer @param {number} [v] */
  anstieg(t, dauer, v){
    const a = Instrumente.koffer.schwell; if (!a) return;
    const ab = a[0].spitze - a[0].an - dauer;
    this.i('schwell', t + Math.max(0, -ab), 1.1 * (v == null ? .45 : v), undefined, { ab: Math.max(0, ab), ein: dauer * .5, dauer: dauer - Math.max(0, -ab), aus: .3 });
  },
  /** Luftzug für einen Schnitt.
   *  @param {number} t @param {number} dauer @param {number} v @param {number} von @param {number} bis */
  wisch(t, dauer, v, von, bis){
    const g = this.ctx.createGain(); g.connect(this.out);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v * .75, t + dauer * .55); g.gain.exponentialRampToValueAtTime(.0001, t + dauer);
    // Oben gedeckelt und breit gefiltert: Luft, kein Zischen.
    const bp = this.filter('bandpass', von, .8, this.filter('lowpass', 3200, 0, g));
    bp.frequency.setValueAtTime(Math.min(von, 2600), t); bp.frequency.exponentialRampToValueAtTime(Math.min(bis, 2600), t + dauer);
    const s = this.ctx.createBufferSource(); s.buffer = this.buf; s.loop = true;
    s.connect(bp); s.start(t, Math.random()); s.stop(t + dauer + .05); this.nodes.push(s);
  },
  /** Fläche: Streicher. Eine Aufnahme dauert gut drei Sekunden, danach
   *  setzt überlappend die nächste ein - wie ein Bogenwechsel.
   *  @param {number} t @param {number[]} freqs @param {number} dauer @param {number} v @param {number} cutoff @param {number} a */
  flaeche(t, freqs, dauer, v, cutoff, a){
    freqs.forEach((f, k) => {
      const m = introMidi(f), wer = m < 57 ? 'celli' : 'geigen';
      for (let z = 0; z < dauer; z += 2.1){
        const rest = dauer - z;
        this.i(wer, t + z, v * 2.6, m, { ein: z ? .8 : Math.max(.08, Math.min(a, 1.6)), dauer: Math.min(2.1, rest), aus: rest > 2.1 ? .9 : 1.4, seite: (k % 2 ? .3 : -.3) });
      }
    });
  },
  /** Bläser-Stoß; ab gut einer Sekunde ausgehaltener Akkord.
   *  @param {number} t @param {number[]} freqs @param {number} v @param {number} dauer */
  stoss(t, freqs, v, dauer){
    const lang = dauer > 1;
    freqs.forEach((f, k) => {
      const m = introMidi(f);
      const wer = m < 50 ? (lang ? 'posauneL' : 'tuba') : m < 60 ? (lang ? 'hornL' : 'posaune') : (lang ? 'trompeteL' : 'trompete');
      this.i(wer, t + k * .004, v * 1.7, m, lang ? { dauer: dauer * .6, aus: dauer * .5 } : { dauer: dauer * .8, aus: .25 });
    });
  },
  /** Einzelner heller Ton: oben Glockenspiel, darunter Harfe.
   *  @param {number} t @param {number} f @param {number} v @param {number} dauer */
  ping(t, f, v, dauer){
    const m = introMidi(f);
    this.i(m >= 84 ? 'glocke' : 'harfe', t, v * (m >= 84 ? 1.5 : 2.6), m, { dauer, aus: .5 });
  },
  /** Spielautomat: Rechteckton, entschärft, mit Marimba dahinter.
   *  @param {number} t @param {number} f @param {number} dauer @param {number} [v] */
  piep(t, f, dauer, v){
    v = v == null ? .08 : v;
    const lp = this.filter('lowpass', Math.min(5200, f * 3.2), 0, this.huelle(t, .004, v * .55, dauer * .6, dauer * .4));
    this.osz('square', f, t, dauer + .02, lp);
    this.i('marimba', t, v * 2.4, introMidi(f), { dauer: dauer + .15, aus: .3 });
  },
  /** Signalton eines Geräts: weicher Sinus. @param {number} t @param {number} f @param {number} dauer @param {number} v */
  signal(t, f, dauer, v){ this.osz('sine', f, t, dauer + .05, this.huelle(t, .006, v * .7, dauer * .7, dauer * .3)); },
  /** @param {number} t @param {number} m MIDI @param {number} dauer @param {number} v */
  floete(t, m, dauer, v){ this.i('floete', t, v * 4, m, { dauer: Math.max(.16, dauer), aus: .15 }); },
  /** Gezupfter Kontrabass. @param {number} t @param {number} f @param {number} dauer @param {number} v */
  bass(t, f, dauer, v){ this.i('bass', t, v * 2.4, introMidi(f), { dauer: dauer + .1, aus: .25 }); },
  /** Kurzer Klick: Schalter, Ratsche, Relais. Holz, je höher f, desto heller.
   *  @param {number} t @param {number} v @param {number} f */
  klick(t, v, f){ this.i('holz', t, v * 1.5, undefined, { rate: Math.max(.7, Math.min(2.1, f / 2000)), dauer: .07, aus: .06 }); },
  /** Tür, Scharnier, Monster: Reiben auf dem Trommelfell.
   *  @param {number} t @param {number} dauer @param {number} v @param {number} rate */
  knarren(t, dauer, v, rate){ this.i('stoehnen', t, v, undefined, { rate, dauer, aus: .4 }); },
  /** Trommelwirbel, der lauter wird und auf dem Schlag aufhört.
   *  @param {number} t @param {number} dauer @param {number} v */
  wirbel(t, dauer, v){
    this.i('besen', t, v * 1.1, undefined, { ein: dauer * .9, dauer, aus: .08 });
    this.i('paukenwirbel', t, v * .8, undefined, { ein: dauer * .9, dauer, aus: .15 });
  },
};
/** @typedef {typeof INTRO_TON} IntroTon */

/** MIDI-Notennummer in Hz.
 *  @param {number} m
 *  @returns {number} */
function introNote(m){ return 440 * Math.pow(2, (m - 69) / 12); }
/** Umkehrung: Hz in MIDI-Notennummer. @param {number} f @returns {number} */
function introMidi(f){ return Math.round(69 + 12 * Math.log2(f / 440)); }

/* ── Arcade ───────────────────────────────────────────────────────────────
   Die Show als Automatenspiel: Röhre geht an, INSERT COIN, Münze, der Titel
   zoomt in Regenbogen-Pixeln herein, Spielerwahl, VS-Blitz, READY? GO!! und
   der Titelbildschirm mit PRESS START - der bleibt stehen, bis der Host
   klickt. Taktung wie im Labor (tools/intros/arcade/); die Zeiten stehen in
   styles.css am Block #kga und in introArcadeTon. */

/* Die Spielfigur, 10x10 Pixel: X = Teamfarbe, W = weiß, B = schwarz. */
const INTRO_ARCADE_FIGUR = ['..XXXXXX..', '.XXXXXXXX.', 'XXWWXXWWXX', 'XXWBXXWBXX', 'XXXXXXXXXX',
                            'XXXXXXXXXX', 'XXBXXXXBXX', 'XXXBBBBXXX', '.XXXXXXXX.', '..XXXXXX..'];

/** Pixelgrafik: ein 1x1-Element, jeder Pixel ein box-shadow.
 *  @param {string} farbe
 *  @returns {string} */
function introArcadeFigur(farbe){
  const px = .9, s = [];
  INTRO_ARCADE_FIGUR.forEach((zeile, y) => Array.from(zeile).forEach((c, x) => {
    if (c === '.') return;
    s.push(`${introF(x * px)}vh ${introF(y * px)}vh 0 0 ${c === 'X' ? farbe : c === 'W' ? '#fff' : '#000'}`);
  }));
  return `<div class="ka-figur" style="box-shadow:${s.join(',')}"></div>`;
}

/** Der Titel in Pixelschrift, jeder Buchstabe mit Nummer --i für den
 *  Regenbogen. --n ist die Länge: lange Titel werden kleiner gesetzt.
 *  @param {IntroTexte} tx
 *  @param {string} cls  ka-t1 (Zoom nach INSERT COIN) oder ka-t2 (Titelbild)
 *  @returns {string} */
function introArcadeTitel(tx, cls){
  let n = 0;
  /** @param {string} t */
  const zeile = (t, extra) => {
    const z = Array.from(t.toUpperCase());
    if (!z.length) return '';
    return `<div class="g${extra}" style="--n:${z.length}">${z.map(c => c === ' ' ? ' '
      : `<span class="ch" style="--i:${n++}">${escapeHtml(c)}</span>`).join('')}</div>`;
  };
  return `<div class="ka-titel ${cls}">
      ${tx.titelKlein ? `<div class="k">${escapeHtml(tx.titelKlein.toUpperCase())}</div>` : ''}
      ${zeile(tx.titel1, '')}${zeile(tx.titel2, ' g2')}
    </div>`;
}

/** @param {IntroTexte} tx
 *  @returns {string} */
function introArcadeHtml(tx){
  const sterne = Array.from({ length: 60 }, () => {
    const x = introF(introZufall(0, 100)), y = introZufall(0, 50), o = introF(introZufall(.3, 1));
    // Jeder Stern zweimal, eine Bildhöhe auseinander: so läuft das Feld
    // endlos durch, ohne zu springen.
    return `<i style="left:${x}%;top:${introF(y)}%;opacity:${o}"></i><i style="left:${x}%;top:${introF(y + 50)}%;opacity:${o}"></i>`;
  }).join('');
  const team = (/** @type {number} */ i) => {
    const name = ((i ? tx.team2 : tx.team1) || (i ? 'Player 2' : 'Player 1')).toUpperCase();
    return `<div class="ka-sp ka-sp${i}">
        <div class="ka-rahmen">${introArcadeFigur(i ? '#3B82F6' : '#E8453C')}</div>
        <div class="ka-p">P${i + 1}</div>
        <div class="ka-name" style="--n:${Math.max(8, Array.from(name).length)}">${escapeHtml(name)}</div>
      </div>`;
  };
  // HI-SCORE aus dem Preis: "30 €" wird zu 000030 €. Ohne Ziffern steht der
  // Text da, ohne Preis entfällt die Zeile.
  const ziffern = (tx.preis.match(/\d+/) || [''])[0];
  const hiscore = ziffern ? ziffern.padStart(6, '0') + (/€/.test(tx.preis) ? ' €' : '') : tx.preis.toUpperCase();
  const fuss = [`© ${new Date().getFullYear()} ${tx.titel1.toUpperCase()} GAMES`, tx.titelZeile.toUpperCase()].filter(Boolean).join(' · ');
  return `<div id="kga">
    <div class="ka-kasten">
      <div class="ka-wackel"><div class="ka-bild">
        <div class="ka-sterne">${sterne}</div>
        <div class="ifw" style="--a:.9s;--b:3s"><div class="ka-zeile ka-coin">INSERT COIN</div></div>
        <div class="ifw" style="--a:2.2s;--b:6s"><div class="ka-zeile ka-credit">CREDIT 01</div></div>
        <div class="ifw" style="--a:3s;--b:6s">${introArcadeTitel(tx, 'ka-t1')}</div>
        <div class="ifw" style="--a:6s;--b:8.8s"><div class="ka-zeile ka-wahl">SELECT PLAYER</div>${team(0)}${team(1)}</div>
        <div class="ifw" style="--a:7.2s;--b:8.8s"><div class="ka-vs">VS</div></div>
        <div class="ifw" style="--a:8.8s;--b:9.8s"><div class="ka-gross ka-ready">READY?</div></div>
        <div class="ifw" style="--a:9.8s;--b:10.6s"><div class="ka-gross ka-go">GO!!</div></div>
        <div class="ifw fin" style="--a:10.6s">${introArcadeTitel(tx, 'ka-t2')}</div>
        <div class="ifw fin" style="--a:11.2s">
          ${hiscore ? `<div class="ka-zeile ka-hi">HI-SCORE&nbsp;&nbsp;<b>${escapeHtml(hiscore)}</b></div>` : ''}
          <div class="ka-zeile ka-copy">${escapeHtml(fuss)}</div>
        </div>
        <div class="ifw fin" style="--a:11.6s"><div class="ka-zeile ka-start">PRESS START</div></div>
        <div class="ka-weiss"></div>
      </div></div>
      <div class="ka-raster"></div><div class="ka-woelbung"></div><div class="ka-an"></div>
    </div>
  </div>`;
}

/** @param {number} t0 @param {IntroTon} A */
function introArcadeTon(t0, A){
  const n = introNote;
  A.wisch(t0 + .1, .4, .2, 4000, 300);
  for (let k = 0; k < 3; k++) A.piep(t0 + .9 + k * .46, 1046.5, .1, .04);
  // Münze: zwei schnelle hohe Töne
  A.i('metall', t0 + 2.12, .12, undefined, { rate: 2.4, dauer: .1 }); A.piep(t0 + 2.2, n(83), .07, .07); A.piep(t0 + 2.27, n(88), .35, .07);
  // Titelmelodie: kurze Fanfare in C
  const mel = [[72, .13], [76, .13], [79, .13], [84, .26], [79, .13], [84, .52], [86, .13], [88, .13], [91, .26], [88, .13], [91, .52]];
  let t = 3.2;
  mel.forEach(([m, d]) => { A.piep(t0 + t, n(m), d * .9, .06); A.bass(t0 + t, n(m - 24), d, .12); t += d; });
  for (let k = 0; k < 8; k++) A.kick(t0 + 3.2 + k * .26, .35);
  // Auswahl-Piepser
  [0, .3, .8, 1, 1.2, 1.4].forEach((d, i) => A.piep(t0 + 6 + d, n(76 + i * 2), .06, .05));
  A.aufprall(t0 + 7.2, .6); A.wisch(t0 + 7.2, .5, .3, 5000, 400);
  A.piep(t0 + 8.8, n(69), .5, .07); A.piep(t0 + 9.3, n(69), .3, .05);
  [72, 76, 79, 84].forEach((m, i) => A.piep(t0 + 9.8 + i * .06, n(m), .5, .06));
  A.kick(t0 + 9.8, 1); A.wisch(t0 + 9.8, .3, .25, 6000, 600);
  // Titelbildschirm: kleine Schleife, dann Ruhe
  const loop = [72, 79, 76, 79, 74, 79, 77, 79];
  for (let k = 0; k < 32; k++){
    const tt = t0 + 11.2 + k * .18;
    A.piep(tt, n(loop[k % 8]), .14, .045);
    if (k % 2 === 0) A.bass(tt, n(48 + [0, 0, 5, 7][Math.floor(k / 8) % 4]), .16, .12);
    if (k % 4 === 0) A.kick(tt, .3);
  }
}

/* ── Primetime ────────────────────────────────────────────────────────────
   Der Opener einer großen Samstagabendshow, in sechs Einstellungen auf
   einem Takt von 0,55 s (109 bpm):

     0,00  Kaltstart   schwarz, ein Spot schlägt an, "Heute Abend"
     1,70  LED-Wand    Wellen über die Wand, Moving Heads, die Schlagzeile
                       in bis zu drei Schlägen (Teile mit · getrennt)
     3,45  Makro       drei Beauty-Shots ganz nah am Chrom-Logo
     5,10  Teams       diagonal geteilt, rot gegen blau, VS mit Blitz
     6,75  Tunnel      Flug durch Lichtringe, wird weiß
     7,85  Logo        die Buchstaben fliegen einzeln aus dem Raum zusammen,
                       Druckwelle, Funken, Pyro, Konfetti, Spiegelboden;
                       danach dreht das Logo langsam im Licht und bleibt
                       stehen, bis der Host klickt.

   Die Zeiten stehen hier (INTRO_PT) und werden als --t/--a/--b ins Markup
   geschrieben; styles.css rechnet nur damit. Ton und Bild lesen dieselbe
   Tabelle. */
const INTRO_PT = {
  takt: .55, eins: 1.8,
  spot: .15, vorab: .5, led: 1.7, wisch1: 1.55,
  schlag: [1.8, 2.35, 2.9],
  makro: [3.45, 4.0, 4.55], wisch2: 4.95,
  teams: 5.1, vs: 5.65, tunnel: 6.75,
  hit: 7.85, landung: 8.75, zeile: 8.9, preis: 9.6, hinweis: 11,
};

/** Chrom-Schrift: jeder Buchstabe zweimal übereinander - hinten die
 *  Tiefe (text-shadow-Stapel), vorne die Chromfläche (Verlauf als
 *  Textfüllung). Beides in einem Element ginge nicht: bei durchsichtiger
 *  Textfarbe läge der Schatten über der Füllung. --x/--y/--z/--rx/--ry sind
 *  der Startpunkt im Raum, aus dem der Buchstabe beim Logo-Moment anfliegt.
 *  @param {string} text
 *  @param {string} cls
 *  @param {number[]} [flug]  gemeinsame Zufallswerte, damit das Spiegelbild
 *                            denselben Flug macht wie das Original
 *  @returns {string} */
function introPtChrom(text, cls, flug){
  const zeichen = Array.from(text.toUpperCase());
  let i = 0;
  const html = zeichen.map(c => {
    if (c === ' ') return '<span class="pt-luft"> </span>';
    const k = i++;
    const w = flug ? flug.slice(k * 5, k * 5 + 5) : [0, 0, 0, 0, 0];
    return `<span class="pl" style="--i:${k};--x:${introF(w[0])}vw;--y:${introF(w[1])}vh;--z:${Math.round(w[2])}px;--rx:${Math.round(w[3])}deg;--ry:${Math.round(w[4])}deg">`
      + `<b class="ex">${escapeHtml(c)}</b><b class="fc">${escapeHtml(c)}</b></span>`;
  }).join('');
  return `<div class="pt-chrom ${cls}" style="--n:${Math.max(4, zeichen.length)}">${html}</div>`;
}

/** Zufällige Anflugwerte für bis zu n Buchstaben.
 *  @param {number} n
 *  @returns {number[]} */
function introPtFlug(n){
  const w = [];
  for (let k = 0; k < n; k++){
    w.push(introZufall(-70, 70), introZufall(-60, 60), introZufall(300, 1100), introZufall(-200, 200), introZufall(-260, 260));
  }
  return w;
}

/** Die Schlagzeile in bis zu drei Teile für die drei Schläge.
 *  @param {string} zeile
 *  @returns {string[]} */
function introPtSchlaege(zeile){
  return zeile.split(/[·•|\/]/).map(s => s.trim()).filter(Boolean).slice(0, 3);
}

/* ── Bausteine, die mehrere Film-Intros teilen ─────────────────────────────
   Funken, Pyro, Konfetti, Glitzer und der Logo-Aufbau zum Schluss. Die
   Stile dazu hängen an #kg-overlay.film, nicht an einer einzelnen Bühne.
   Wo die Funken herkommen, sagt --oy am Behälter (Höhe in %). */

/** Funken, die von einem Punkt nach allen Seiten fliegen und fallen.
 *  @param {number} n @param {number} t Start in Sekunden @param {string[]} farben
 *  @returns {string} */
function introFunken(n, t, farben){
  const R = introZufall, F = introF;
  return Array.from({ length: n }, () => {
    const w = R(0, Math.PI * 2), weit = R(.35, 1);
    return `<i class="pt-fk" style="--x:${F(Math.cos(w) * weit * 62)}vw;--y:${F(Math.sin(w) * weit * 46 - 12)}vh;--g:${F(R(18, 40))}vh;--d:${F(t + R(0, .1))}s;--u:${F(R(1.1, 2.1))}s;--c:${farben[Math.floor(R(0, farben.length))]}"><b></b></i>`;
  }).join('');
}
/** Zwei Funkenfontänen am unteren Rand, laufen endlos.
 *  @param {number} t @param {number[]} spalten  waagerecht in %
 *  @returns {string} */
function introPyro(t, spalten){
  const R = introZufall, F = introF;
  return spalten.map(links => Array.from({ length: 26 }, () => {
    const u = R(.9, 1.4);
    return `<i style="left:${links}%;--x:${F(R(-7, 7))}vw;--y:${F(R(-78, -45))}vh;--u:${F(u)}s;--d:${F(t + R(0, u))}s"></i>`;
  }).join('')).join('');
}
/** @param {number} n @param {number} t @param {string[]} farben
 *  @returns {string} */
function introKonfetti(n, t, farben){
  const R = introZufall, F = introF;
  return Array.from({ length: n }, () => {
    const u = R(3.2, 6);
    return `<i style="left:${F(R(0, 100))}%;--x:${F(R(-10, 10))}vw;--c:${farben[Math.floor(R(0, farben.length))]};--u:${F(u)}s;--d:${F(t + R(0, u))}s;--s:${F(R(.7, 1.3))}"></i>`;
  }).join('');
}
/** Vierstrahlsterne, die nacheinander auf dem Logo aufblitzen.
 *  @param {number} n @param {number} t
 *  @returns {string} */
function introGlitzer(n, t){
  const R = introZufall, F = introF;
  return Array.from({ length: n }, (_, k) =>
    `<i style="left:${F(R(18, 82))}%;top:${F(R(24, 58))}%;--d:${F(t + k * .55 + R(0, .4))}s;--s:${F(R(.6, 1.3))}"></i>`).join('');
}

/** Der Logo-Moment: kleine Zeile, Titel aus einzeln anfliegenden
 *  Chrom-Buchstaben, Schlagzeile, Preis, auf Wunsch eine Spiegelung. Der
 *  Anflug beginnt bei --hit der Bühne, die übrigen Zeiten kommen hier mit.
 *  Das Material (Gold, Silber, 80er-Chrom) wählt eine Klasse mat-… an der
 *  Bühne.
 *  @param {IntroTexte} tx
 *  @param {{ landung: number, zeile: number, preis: number }} z
 *  @param {{ spiegel?: boolean, preisWort?: string }} [o]
 *  @returns {string} */
function introFilmLogo(tx, z, o){
  const opt = o || {};
  const s = (/** @type {number} */ t) => `${t}s`;
  const t1 = tx.titel1 || tx.titel2 || 'Show';
  const t2 = tx.titel1 ? tx.titel2 : '';
  const logo = introPtChrom(t1, 'l1', introPtFlug(Array.from(t1).length))
    + (t2 ? introPtChrom(t2, 'l2', introPtFlug(Array.from(t2).length)) : '');
  return `<div class="pt-logo">
      <div class="pt-orbit" style="--t:${s(z.preis)}">
        <div class="pt-landung" style="--t:${s(z.landung)}">
          ${tx.titelKlein ? `<div class="pt-klein">${escapeHtml(tx.titelKlein)}</div>` : ''}
          ${logo}
          ${tx.titelZeile ? `<div class="pt-zeile" style="--t:${s(z.zeile)}">${escapeHtml(tx.titelZeile)}</div>` : ''}
          ${tx.preis ? `<div class="pt-preis" style="--t:${s(z.preis)}"><small>${escapeHtml(opt.preisWort || 'Es geht um')}</small><span>${escapeHtml(tx.preis)}</span></div>` : ''}
          ${opt.spiegel ? `<div class="pt-spiegel" aria-hidden="true">${logo}</div>` : ''}
        </div>
      </div>
    </div>`;
}

/** @param {IntroTexte} tx
 *  @returns {string} */
function introPrimetimeHtml(tx){
  const P = INTRO_PT, R = introZufall, F = introF;
  const s = (/** @type {number} */ t) => `${t}s`;
  const t1 = tx.titel1 || tx.titel2 || 'Show';
  const t2 = tx.titel1 ? tx.titel2 : '';

  // Kaltstart: Staub im Spot
  const staub = Array.from({ length: 26 }, () =>
    `<i style="left:${F(R(36, 64))}%;top:${F(R(10, 90))}%;--dx:${F(R(-4, 4))}vw;--dy:${F(R(-12, -3))}vh;animation-duration:${F(R(3, 6))}s;animation-delay:-${F(R(0, 6))}s;opacity:${F(R(.3, .9))}"></i>`).join('');

  // LED-Wand: 20 x 11 Felder, die Welle läuft vom Mittelpunkt nach außen
  let led = '';
  for (let y = 0; y < 11; y++) for (let x = 0; x < 20; x++){
    const d = Math.hypot(x - 9.5, (y - 5) * 1.5);
    led += `<i style="--k:${F(d)};--c:${Math.round(d / 2) % 2 ? '#ff2bd6' : '#29e7ff'}"></i>`;
  }
  const strahler = (/** @type {boolean} */ oben, /** @type {number} */ anzahl) => Array.from({ length: anzahl }, (_, k) => {
    const farben = oben ? ['#ffd76a', '#ff2bd6', '#29e7ff', '#fff3c4'] : ['#ff2bd6', '#29e7ff'];
    const w = R(14, 30);
    return `<i style="left:${F(6 + k * (88 / (anzahl - 1)))}%;--c:${farben[k % farben.length]};--r1:${F(-w)}deg;--r2:${F(w)}deg;animation-duration:${F(R(1.8, 3.2))}s;animation-delay:-${F(R(0, 3))}s"></i>`;
  }).join('');

  // Die Schlagzeile in drei Schlägen; der letzte Teil steht bis zum Makro.
  const teile = introPtSchlaege(tx.titelZeile);
  const schlaege = teile.map((wort, k) => {
    const bis = k === teile.length - 1 ? P.makro[0] : P.schlag[k + 1];
    return `<div class="ifw" style="--a:${s(P.schlag[k])};--b:${s(bis)}">
        <div class="pt-schlag" style="--t:${s(P.schlag[k])};--n:${Math.max(6, Array.from(wort).length)}"><span>${escapeHtml(wort.toUpperCase())}</span></div>
      </div>`;
  }).join('');

  // Makro: Bokeh dahinter, drei Ausschnitte vom Chrom-Logo
  const bokeh = Array.from({ length: 16 }, () => {
    const c = ['255,215,106', '255,43,214', '41,231,255', '255,243,196'][Math.floor(R(0, 4))];
    const g = R(6, 26);
    return `<i style="left:${F(R(0, 100))}%;top:${F(R(0, 100))}%;width:${F(g)}vh;height:${F(g)}vh;background:radial-gradient(circle,rgba(${c},.55),rgba(${c},0) 68%);--dx:${F(R(-8, 8))}vw;animation-duration:${F(R(1.4, 2.4))}s"></i>`;
  }).join('');
  const makro = P.makro.map((t, k) => `<div class="ifw" style="--a:${s(t)};--b:${s(k < 2 ? P.makro[k + 1] : P.teams)}">
      <div class="pt-makro m${k + 1}" style="--t:${s(t)}">${introPtChrom(k === 2 && t2 ? t2 : t1, '')}</div>
      <i class="pt-streifen" style="--t:${s(t)};top:${F(R(30, 70))}%"></i>
    </div>`).join('');

  // Teams
  const teamName = (/** @type {string} */ name) => `<b style="--n:${Math.max(7, Array.from(name).length)}">${escapeHtml(name.toUpperCase())}</b>`;

  // Tunnel: 16 Ringe hintereinander im Raum, 48 Warp-Streifen
  const ringe = Array.from({ length: 16 }, (_, k) =>
    `<i style="--k:${k};--c:${['#ff2bd6', '#29e7ff', '#ffd76a'][k % 3]};--rot:${k * 17}deg;border-radius:${k % 2 ? '50%' : '22%'}"></i>`).join('');
  const warp = Array.from({ length: 48 }, () =>
    `<i style="--r:${F(R(0, 360))}deg;animation-delay:${F(P.tunnel + R(0, .45))}s"></i>`).join('');

  return `<div id="kgp" style="--hit:${s(P.hit)};--oy:42%">
    <div class="pt-cam" style="--h:${s(P.hit)};--l:${s(P.landung)};--vs:${s(P.vs)};--te:${s(P.teams)};--s0:${s(P.schlag[0])};--s1:${s(P.schlag[1])};--s2:${s(P.schlag[2])}">

      <div class="ifw pt-s0" style="--a:0s;--b:${s(P.led)}">
        <div class="pt-schub">
          <div class="pt-spot" style="--t:${s(P.spot)}"></div>
          <div class="pt-pfuetze" style="--t:${s(P.spot)}"></div>
          <div class="pt-staub">${staub}</div>
          ${tx.vorab ? `<div class="pt-vorab" style="--t:${s(P.vorab)}">${escapeHtml(tx.vorab)}</div>` : ''}
        </div>
      </div>

      <div class="ifw pt-s1" style="--a:${s(P.led)};--b:${s(P.makro[0])}">
        <div class="pt-ledrig" style="--t:${s(P.led)}"><div class="pt-led" style="--t:${s(P.led)}">${led}</div></div>
        <div class="pt-heads unten">${strahler(false, 6)}</div>
        ${schlaege}
      </div>

      <div class="ifw pt-s2" style="--a:${s(P.makro[0])};--b:${s(P.teams)}">
        <div class="pt-bokeh">${bokeh}</div>
        ${makro}
      </div>

      <div class="ifw pt-s3" style="--a:${s(P.teams)};--b:${s(P.tunnel + .4)}">
        <div class="pt-team rot" style="--t:${s(P.teams)}"><div class="pt-tinnen">${teamName(tx.team1 || 'Team 1')}</div></div>
        <div class="pt-team blau" style="--t:${s(P.teams + .08)}"><div class="pt-tinnen">${teamName(tx.team2 || 'Team 2')}</div></div>
        <svg class="pt-blitz" style="--t:${s(P.vs)}" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polyline points="57,0 54,14 58,22 51,37 55,46 48,61 52,70 45,86 47,93 43,100" fill="none" stroke="#fff" stroke-width="1.2" vector-effect="non-scaling-stroke"/>
        </svg>
        <div class="pt-vs" style="--t:${s(P.vs)}">${introPtChrom('VS', '')}</div>
        <i class="pt-ring" style="--t:${s(P.vs)}"></i>
      </div>

      <div class="ifw pt-s4" style="--a:${s(P.tunnel)};--b:${s(P.hit)}">
        <div class="pt-iris" style="--t:${s(P.tunnel)}">
          <div class="pt-tunnel"><div class="pt-rohr" style="--t:${s(P.tunnel)}">${ringe}</div></div>
          <div class="pt-warp">${warp}</div>
          <div class="pt-kern" style="--t:${s(P.tunnel)}"></div>
        </div>
      </div>

      <div class="ifw fin pt-s5" style="--a:${s(P.hit)}">
        <div class="pt-strahlen"></div>
        <div class="pt-heads oben">${strahler(true, 8)}</div>
        <div class="pt-boden"></div>
        <i class="pt-ring" style="--t:${s(P.hit)}"></i><i class="pt-ring" style="--t:${s(P.hit + .12)}"></i><i class="pt-ring" style="--t:${s(P.landung)}"></i>
        ${introFilmLogo(tx, P, { spiegel: true })}
        <div class="pt-funken">${introFunken(90, P.hit, ['#fff3c4', '#ffd76a', '#ff2bd6', '#29e7ff', '#ffffff'])}</div>
        <div class="pt-pyro">${introPyro(P.hit + .15, [9, 91])}</div>
        <div class="pt-konfetti">${introKonfetti(70, P.hit + .3, ['#ffd76a', '#fff3c4', '#ff2bd6', '#29e7ff', '#ffffff', '#ff8a3d'])}</div>
        <div class="pt-glitzer">${introGlitzer(8, P.preis)}</div>
        <i class="pt-flare" style="--t:${s(P.hit)}"></i>
      </div>
    </div>

    <i class="pt-wisch" style="--t:${s(P.wisch1)}"></i>
    <i class="pt-wisch" style="--t:${s(P.wisch2)}"></i>
    <div class="pt-balken" style="--t:${s(P.hit)}"><i></i><i></i></div>
    <div class="pt-licht" style="--m0:${s(P.makro[0])};--m1:${s(P.makro[1])};--m2:${s(P.makro[2])};--te:${s(P.teams)}"></div>
    <div class="vig"></div>
    <div class="grain"></div>
    <div class="ifw fin" style="--a:${s(P.hinweis)}"><div class="kg-hint">Klicken um fortzufahren</div></div>
  </div>`;
}

/** @param {number} t0 @param {IntroTon} A */
function introPrimetimeTon(t0, A){
  const P = INTRO_PT, n = introNote;
  // Kaltstart: Einschlag, tiefe Fläche, Anlauf zum ersten Schnitt
  A.aufprall(t0 + P.spot, .7);
  A.flaeche(t0 + P.spot, [n(33), n(40), n(45)], P.hit - P.spot, .045, 380, 1.2);
  A.anstieg(t0 + P.vorab, P.wisch1 + .2 - P.vorab, .32);
  A.wisch(t0 + P.wisch1, .32, .4, 600, 7000);
  // Groove ab dem ersten Schlag bis zum Tunnel: Kick auf jedem Takt,
  // Hi-Hat dazwischen, Snare auf 2 und 4, Bass a-a-f-g
  const bass = [45, 45, 41, 43];
  for (let k = 0; k < 9; k++){
    const t = t0 + P.eins + k * P.takt;
    A.kick(t, .9);
    A.hat(t + P.takt / 2, .12);
    if (k % 2) A.snare(t, .4);
    A.bass(t, n(bass[Math.floor(k / 2) % 4] - 12), P.takt * .9, .22);
  }
  // Die drei Schläge der Schlagzeile: Bläser a-moll, F-Dur, G-Dur
  [[57, 60, 64], [53, 57, 60], [55, 59, 62]].forEach((ak, i) =>
    A.stoss(t0 + P.schlag[i], ak.map(n), .1, .5));
  // Makro: Luftzug vor jedem Schnitt, eine Glocke drauf
  P.makro.forEach((t, i) => { A.wisch(t0 + t - .1, .22, .28, 2000, 9000); A.ping(t0 + t, n(84 + i * 3), .06, 1); });
  A.wisch(t0 + P.wisch2, .3, .35, 500, 6000);
  // Teams: Einschlag, VS mit Becken
  A.aufprall(t0 + P.teams, .55); A.stoss(t0 + P.teams, [n(45), n(52), n(57)], .11, .7);
  A.aufprall(t0 + P.vs, 1); A.becken(t0 + P.vs, .3); A.stoss(t0 + P.vs, [n(46), n(53), n(58)], .13, .9);
  // Tunnel: Wirbel und Anlauf bis zum Treffer
  A.wirbel(t0 + P.tunnel, P.hit - P.tunnel, .38);
  A.anstieg(t0 + P.tunnel, P.hit - P.tunnel, .5);
  // Treffer: Einschlag, Becken, großer C-Dur-Akkord, danach die Fläche
  A.aufprall(t0 + P.hit, 1.2); A.becken(t0 + P.hit, .45);
  A.stoss(t0 + P.hit, [n(48), n(55), n(60), n(64), n(67)], .15, 2.2);
  A.flaeche(t0 + P.hit + .05, [n(48), n(55), n(60), n(64)], 9, .05, 1400, .6);
  [72, 76, 79, 84, 88, 91, 96].forEach((m, i) => A.ping(t0 + P.hit + .15 + i * .09, n(m), .05, 1.2));
  // Die Buchstaben landen
  A.kick(t0 + P.landung, 1); A.aufprall(t0 + P.landung, .45);
  // Der Preis dreht sich herein
  if (introTexte.preis){ A.ping(t0 + P.preis, n(88), .08, 1.5); A.ping(t0 + P.preis + .1, n(95), .06, 1.5); }
}

/* ── Regie ────────────────────────────────────────────────────────────────
   Live-Schaltung aus dem Senderstudio, Takt 0,5 s (120 bpm):

     0,00  Regie       Monitorwand im Dunkeln, die Bildschirme gehen einzeln
                       an: Farbbalken, zwei Kameras mit den Teams, Rauschen,
                       Wellenform, Pegel, laufender Timecode, Vorschau
     1,70  Startband   Film-Countdown 5-4-3-2-1 mit kreisendem Zeiger
     4,20  ON AIR      das Schild glüht auf, die Wand zeigt alle neun
                       Bildschirme als ein Bild: das Logo
     6,00  Kameras     geteiltes Bild, Kamera 1 gegen Kamera 2
     7,40  Bruch       zurück zur Wand, die Bildschirme fliegen auf die
                       Kamera zu
     8,40  Sendung     Silber-Logo, LIVE-Plakette, Senderlogo, Bauchbinde mit
                       den Teams, Laufband - bleibt stehen, bis geklickt.

   Der Timecode zählt mit CSS-Zählern (@property --rg-s/--rg-f in
   styles.css), nicht mit JavaScript - sonst stünde er im Zuschauerfenster. */
const INTRO_RG = {
  takt: .5, monitore: .15, leader: 1.7, zahlen: [1.7, 2.2, 2.7, 3.2, 3.7],
  onair: 4.2, teams: 6.0, wand2: 7.4, bruch: 7.9, hit: 8.4,
  live: 9.0, landung: 9.3, zeile: 9.4, binde: 9.8, preis: 10.1, ticker: 10.2, hinweis: 11.5,
};

/** Die Monitorwand. 'feeds': neun verschiedene Bilder. 'logo': alle neun
 *  zeigen zusammen ein Bild - jede Kachel trägt das ganze Wandbild und
 *  verschiebt es um ihre eigene Lage, overflow:hidden schneidet zu.
 *  @param {IntroTexte} tx
 *  @param {'feeds'|'logo'} modus
 *  @param {boolean} bruch  Kacheln fliegen bei INTRO_RG.bruch davon
 *  @returns {string} */
function introRegieWand(tx, modus, bruch){
  const P = INTRO_RG, R = introZufall, F = introF;
  const t1 = (tx.titel1 || tx.titel2 || 'Show').toUpperCase();
  const t2 = tx.titel1 ? (tx.titel2 || '').toUpperCase() : '';
  const name = (/** @type {number} */ i) => escapeHtml(((i ? tx.team2 : tx.team1) || `Team ${i + 1}`).toUpperCase());
  const feeds = [
    '<div class="rg-farbbalken"></div>',
    `<div class="rg-cam rot"><span class="rg-rec">REC</span><em>CAM 1</em><b>${name(0)}</b></div>`,
    '<div class="rg-rauschen"></div><span class="rg-ns">KEIN SIGNAL</span>',
    `<div class="rg-welle">${Array.from({ length: 14 }, (_, k) => `<i style="animation-delay:-${F(R(0, .6))}s;animation-duration:${F(R(.35, .7))}s;--h:${F(R(30, 95))}%"></i>`).join('')}</div>`,
    `<div class="rg-pgm"><span>STANDBY</span><em>PGM</em></div>`,
    `<div class="rg-pegel"><i style="animation-duration:.42s"></i><i style="animation-duration:.37s"></i></div>`,
    '<div class="rg-tc"></div>',
    `<div class="rg-cam blau"><span class="rg-rec">REC</span><em>CAM 2</em><b>${name(1)}</b></div>`,
    `<div class="rg-pvw"><span>${escapeHtml(tx.vorab || '')}</span><em>PVW</em></div>`,
  ];
  const gesamt = `<div class="rg-gesamtbild"><div class="rg-gstrahl"></div>
      <div class="rg-glogo">${introPtChrom(t1, 'g1')}${t2 ? introPtChrom(t2, 'g2') : ''}</div>
      <span class="rg-glive">LIVE</span></div>`;
  const kacheln = feeds.map((feed, i) => {
    const sp = i % 3, ze = Math.floor(i / 3);
    const inhalt = modus === 'feeds' ? feed
      : `<div class="rg-ganz" style="--sp:${sp};--ze:${ze}">${gesamt}</div>`;
    // Flugbahn beim Bruch: weg von der Mitte, auf die Kamera zu
    const flug = bruch ? `--fx:${F((sp - 1) * R(30, 55))}vw;--fy:${F((ze - 1) * R(25, 45))}vh;--fz:${Math.round(R(500, 900))}px;--frx:${Math.round(R(-70, 70))}deg;--fry:${Math.round(R(-80, 80))}deg;--fd:${F(P.bruch + Math.hypot(sp - 1, ze - 1) * .07 + R(0, .05))}s;` : '';
    return `<div class="rg-mon${bruch ? ' flieg' : ''}" style="--i:${i};${flug}"><div class="rg-bild">${inhalt}</div></div>`;
  }).join('');
  return `<div class="rg-wand ${modus}">${kacheln}</div>`;
}

/** Ein Raum um die Wand: Pult, Schild ON AIR. Das Schild geht bei
 *  INTRO_RG.onair an und bleibt an - in der ersten Einstellung ist es
 *  deshalb noch dunkel, in den späteren schon hell.
 *  @returns {string} */
function introRegieRaum(){
  return `<div class="rg-raum"></div><div class="rg-onair" style="--t:${INTRO_RG.onair}s">ON AIR</div><div class="rg-pult"></div>`;
}

/** @param {IntroTexte} tx
 *  @returns {string} */
function introRegieHtml(tx){
  const P = INTRO_RG;
  const s = (/** @type {number} */ t) => `${t}s`;
  const name = (/** @type {number} */ i) => escapeHtml((i ? tx.team2 : tx.team1) || `Team ${i + 1}`);
  const zahlen = P.zahlen.map((t, k) => `<div class="ifw" style="--a:${s(t)};--b:${s(k < 4 ? P.zahlen[k + 1] : P.onair)}"><b class="rg-lzahl" style="--t:${s(t)}">${5 - k}</b></div>`).join('');
  const kuerzel = Array.from((tx.titel1 || tx.titel2 || 'TV').replace(/\s+/g, '')).slice(0, 2).join('').toUpperCase();
  const lauf = [tx.titelZeile, `${name(0)} gegen ${name(1)}`, tx.preis ? `Es geht um ${tx.preis}` : '', tx.vorab].filter(Boolean)
    .map(t => `<span>${escapeHtml(t)}</span><i>+++</i>`).join('');
  return `<div id="kgr" class="mat-silber" style="--hit:${s(P.hit)};--oy:44%;--onair:${s(P.onair)}">
    <div class="pt-cam" style="--h:${s(P.hit)};--l:${s(P.landung)};--vs:${s(P.onair)};--te:${s(P.teams)};--s0:${s(P.bruch)};--s1:${s(P.zahlen[0])};--s2:${s(P.zahlen[4])}">

      <div class="ifw" style="--a:0s;--b:${s(P.leader)}">
        ${introRegieRaum()}
        <div class="rg-rig a">${introRegieWand(tx, 'feeds', false)}</div>
      </div>

      <div class="ifw rg-leader" style="--a:${s(P.leader)};--b:${s(P.onair)}">
        <div class="rg-lkreis"></div><div class="rg-lzeiger" style="--t:${s(P.leader)}"></div><div class="rg-lkreuz"></div>
        ${zahlen}
        <div class="rg-kratzer"></div>
      </div>

      <div class="ifw" style="--a:${s(P.onair)};--b:${s(P.teams)}">
        ${introRegieRaum()}
        <div class="rg-rig b" style="--t:${s(P.onair)}">${introRegieWand(tx, 'logo', false)}</div>
      </div>

      <div class="ifw rg-split" style="--a:${s(P.teams)};--b:${s(P.wand2)}">
        <div class="rg-feed rot" style="--t:${s(P.teams)}"><div class="rg-sucher"></div><span class="rg-rec">REC</span><em>CAM 1</em><b style="--n:${Math.max(6, name(0).length)}">${name(0).toUpperCase()}</b></div>
        <div class="rg-feed blau" style="--t:${s(P.teams + .12)}"><div class="rg-sucher"></div><span class="rg-rec">REC</span><em>CAM 2</em><b style="--n:${Math.max(6, name(1).length)}">${name(1).toUpperCase()}</b></div>
        <div class="rg-vsbinde" style="--t:${s(P.teams + .5)}"><span>${name(0)}</span><b>VS</b><span>${name(1)}</span></div>
      </div>

      <div class="ifw" style="--a:${s(P.wand2)};--b:${s(P.hit)}">
        ${introRegieRaum()}
        <div class="rg-rig c" style="--t:${s(P.wand2)}">${introRegieWand(tx, 'logo', true)}</div>
        <div class="rg-gluehen" style="--t:${s(P.bruch)}"></div>
      </div>

      <div class="ifw fin rg-studio" style="--a:${s(P.hit)}">
        <div class="rg-studiolicht"></div>
        <div class="rg-boden"></div>
        <i class="pt-ring" style="--t:${s(P.hit)}"></i><i class="pt-ring" style="--t:${s(P.landung)}"></i>
        ${introFilmLogo(tx, P)}
        <div class="pt-funken">${introFunken(70, P.hit, ['#ffffff', '#cfe8ff', '#29e7ff', '#ffd400'])}</div>
        <div class="pt-konfetti">${introKonfetti(46, P.hit + .3, ['#ffffff', '#cfe8ff', '#3b82f6', '#ffd400', '#e8453c'])}</div>
        <div class="pt-glitzer">${introGlitzer(6, P.preis)}</div>
        <div class="rg-live" style="--t:${s(P.live)}"><i></i>LIVE</div>
        <div class="rg-bug" style="--t:${s(P.live + .2)}">${escapeHtml(kuerzel)}<small>TV</small></div>
        <div class="rg-binde" style="--t:${s(P.binde)}"><b>${name(0)}</b><span>gegen</span><b>${name(1)}</b></div>
        <div class="rg-ticker" style="--t:${s(P.ticker)}"><em>LIVE</em><div class="rg-band"><div class="rg-lauf">${lauf}${lauf}</div></div></div>
        <i class="pt-flare" style="--t:${s(P.hit)}"></i>
      </div>
    </div>

    <i class="pt-wisch" style="--t:${s(P.teams - .16)}"></i>
    <i class="pt-wisch" style="--t:${s(P.wand2 - .16)}"></i>
    <div class="rg-blitz" style="--z:${s(P.leader)};--o:${s(P.onair)};--h:${s(P.hit)}"></div>
    <div class="vig"></div>
    <div class="grain"></div>
    <div class="ifw fin" style="--a:${s(P.hinweis)}"><div class="kg-hint">Klicken um fortzufahren</div></div>
  </div>`;
}

/** @param {number} t0 @param {IntroTon} A */
function introRegieTon(t0, A){
  const P = INTRO_RG, n = introNote;
  // Raumton, die Monitore springen an
  A.flaeche(t0, [n(38), n(45)], P.onair, .03, 320, .8);
  for (let k = 0; k < 9; k++){
    const t = t0 + P.monitore + k * .1;
    A.wisch(t, .1, .1, 7000, 1500); A.klick(t, .18, 5000);
  }
  // Startband: Piepton auf jeder Zahl, der Zeiger tickt
  P.zahlen.forEach((t, k) => { A.signal(t0 + t, 1000, .14, .08); A.klick(t0 + t + .25, .1, 2500); if (k === 4) A.anstieg(t0 + t, P.onair - t, .4); });
  // ON AIR: Pauke und Nachrichten-Fanfare in d-Moll, dann der Groove
  A.aufprall(t0 + P.onair, 1); A.becken(t0 + P.onair, .3);
  const fanfare = [[0, .22], [.375, .22], [.75, .22], [1.0, 1.2]];
  fanfare.forEach(([d, l], i) => {
    A.stoss(t0 + P.onair + d, (i === 3 ? [50, 57, 62, 65, 69] : [50, 57, 62]).map(n), .12, l);
    A.aufprall(t0 + P.onair + d, .35);
  });
  for (let k = 0; k < 13; k++){
    const t = t0 + P.onair + 1.5 + k * P.takt * .5;
    if (t > t0 + P.wand2) break;
    A.hat(t, k % 2 ? .07 : .11);
    if (k % 2 === 0) A.kick(t, .7);
    if (k % 4 === 2) A.snare(t, .35);
    if (k % 2 === 0) A.bass(t, n(38), .22, .18);
  }
  // Kameras
  A.wisch(t0 + P.teams - .16, .3, .35, 500, 6000);
  A.stoss(t0 + P.teams, [n(50), n(57), n(62)], .1, .5);
  A.stoss(t0 + P.teams + .5, [n(48), n(55), n(60)], .1, .6);
  A.wisch(t0 + P.wand2 - .16, .3, .35, 500, 6000);
  // Bruch: Anlauf, Wirbel, Klirren
  A.anstieg(t0 + P.wand2, P.hit - P.wand2, .45);
  A.wirbel(t0 + P.bruch, P.hit - P.bruch, .4);
  A.becken(t0 + P.bruch, .25); A.i('glas', t0 + P.bruch, .4); A.i('glas', t0 + P.bruch + .12, .25);
  // Sendung
  A.aufprall(t0 + P.hit, 1.2); A.becken(t0 + P.hit, .45);
  A.stoss(t0 + P.hit, [n(50), n(57), n(62), n(66), n(69)], .15, 2.4);
  A.flaeche(t0 + P.hit + .05, [n(50), n(57), n(62), n(66)], 9, .05, 1500, .6);
  [74, 78, 81, 86, 90, 93].forEach((m, i) => A.ping(t0 + P.hit + .15 + i * .08, n(m), .05, 1.2));
  A.kick(t0 + P.landung, 1);
  A.signal(t0 + P.live, 1400, .06, .05); A.signal(t0 + P.live + .1, 1400, .06, .05);
  A.wisch(t0 + P.binde - .05, .25, .2, 1500, 6000);
}

/* ── Tresor ───────────────────────────────────────────────────────────────
   Ein Einbruch in den Tresor, Takt 0,625 s (96 bpm):

     0,00  Dunkel      eine Taschenlampe tastet die Stahlwand ab, findet das
                       Schild und die runde Tresortür
     2,00  Laser       rotes Notlicht, Lasergitter vor der Tür; zwei
                       Zugangskarten mit den Teamnamen, dann gehen die Laser
                       einzeln aus
     4,50  Schloss     das Zahlenrad ganz nah, drei Drehungen, drei Lämpchen
     6,50  Tür         Riegel fahren ein, Dampf, das Rad dreht, die Tür
                       schwingt auf, Goldlicht flutet heraus
     8,40  Flug        durch die Tür ins Licht
     9,00  Kammer      Goldbarren in Regalen, Münzregen, das Logo in Gold,
                       der Preis als Barren - bleibt stehen, bis geklickt.

   Die Taschenlampe ist ein Verlauf mit den registrierten Eigenschaften
   --tr-x/--tr-y (@property in styles.css): nur so lässt sich die Lage eines
   Verlaufs mit CSS animieren. */
const INTRO_TR = {
  takt: .625, lampe: .1, laser: 2.0, karte1: 2.5, karte2: 3.2, frei: 3.9,
  rad: 4.5, raste: [5.0, 5.6, 6.2], tuer: 6.5, riegel: 6.6, drehen: 6.9, auf: 7.5, flug: 8.4,
  hit: 9.0, landung: 9.9, zeile: 10.0, preis: 10.7, hinweis: 12,
};

/** @param {IntroTexte} tx
 *  @returns {string} */
function introTresorHtml(tx){
  const P = INTRO_TR, R = introZufall, F = introF;
  const s = (/** @type {number} */ t) => `${t}s`;
  const name = (/** @type {number} */ i) => escapeHtml(((i ? tx.team2 : tx.team1) || `Team ${i + 1}`).toUpperCase());
  const riegel = Array.from({ length: 12 }, (_, k) => `<i style="--w:${k * 30}deg;--d:${F(P.riegel + k * .04)}s"></i>`).join('');
  const nieten = Array.from({ length: 24 }, (_, k) => `<i style="--w:${k * 15}deg"></i>`).join('');
  const laser = Array.from({ length: 7 }, (_, k) => {
    const w = [-24, 18, -9, 31, -36, 8, 22][k];
    return `<i style="top:${18 + k * 10}%;--w:${w}deg;--w2:${w + R(-6, 6)}deg;--d:${F(P.frei + k * .07)}s;animation-duration:1.4s,${F(R(1.6, 2.6))}s,.08s"></i>`;
  }).join('');
  const dampf = Array.from({ length: 10 }, (_, k) => `<i style="--w:${F(k * 36 + R(-10, 10))}deg;--d:${F(P.riegel + R(0, .35))}s;--s:${F(R(.7, 1.4))}"></i>`).join('');
  const zahlen = Array.from({ length: 10 }, (_, k) => `<span style="--w:${k * 36}deg">${k * 10}</span>`).join('');
  const barren = (/** @type {number} */ anzahl) => Array.from({ length: anzahl }, () => '<i></i>').join('');
  const muenzen = Array.from({ length: 34 }, () => {
    const u = R(2.2, 3.6);
    return `<i style="left:${F(R(2, 98))}%;--u:${F(u)}s;--d:${F(P.hit + .2 + R(0, u))}s;--s:${F(R(.6, 1.2))};--dreh:${F(R(.35, .8))}s"></i>`;
  }).join('');
  const karte = (/** @type {number} */ i, /** @type {number} */ t) => `<div class="tr-karte ${i ? 'blau' : 'rot'}" style="--t:${s(t)}"><small>ZUGANG</small><b>${name(i)}</b><i></i></div>`;

  return `<div id="kgt" style="--hit:${s(P.hit)};--oy:40%">
    <div class="pt-cam" style="--h:${s(P.hit)};--l:${s(P.landung)};--vs:${s(P.auf)};--te:${s(P.riegel)};--s0:${s(P.raste[0])};--s1:${s(P.raste[1])};--s2:${s(P.raste[2])}">

      <div class="ifw2 tr-basis" style="--a:0s;--b:${s(P.rad)};--a2:${s(P.tuer)};--b2:${s(P.hit)}">
        <div class="tr-flug" style="--t:${s(P.flug)}">
          <div class="tr-wand"></div>
          <div class="tr-schild">${escapeHtml(tx.vorab || 'Tresor')}<small>${escapeHtml(tx.titel1 || '')} ${escapeHtml(tx.titel2 || '')}</small></div>
          <div class="tr-tuer">
            <div class="tr-loch"><div class="tr-gold" style="--t:${s(P.auf)}"></div></div>
            <div class="tr-rahmen"><div class="tr-nieten">${nieten}</div></div>
            <div class="tr-blatt" style="--t:${s(P.auf)}">
              <div class="tr-riegel">${riegel}</div>
              <div class="tr-platte"><div class="tr-ringe"></div><div class="tr-scheibe"></div>
                <div class="tr-rad" style="--t:${s(P.drehen)}"><i></i><i></i><i></i><b></b></div></div>
            </div>
            <div class="tr-scharnier"></div>
            <div class="tr-goldstrahl" style="--t:${s(P.auf)}"></div>
            <div class="tr-dampf">${dampf}</div>
          </div>
          <div class="tr-notlicht" style="--a:${s(P.laser)};--b:${s(P.rad)}"></div>
          <div class="tr-lampe"></div>
        </div>
      </div>

      <div class="ifw tr-sicherung" style="--a:${s(P.laser)};--b:${s(P.rad)}">
        <div class="tr-laser">${laser}</div>
        <div class="tr-leser">
          <div class="tr-schlitz"></div>
          <div class="tr-led" style="--t:${s(P.karte2 + .45)}"></div>
          <div class="tr-anzeige">
            <div class="ifw" style="--a:0s;--b:${s(P.karte1 + .45)}"><span>KARTE EINLESEN</span></div>
            <div class="ifw" style="--a:${s(P.karte1 + .45)};--b:${s(P.frei)}"><span class="ok">${name(0)} ✓</span></div>
            <div class="ifw" style="--a:${s(P.karte2 + .45)};--b:${s(P.frei)}"><span class="ok zwei">${name(1)} ✓</span></div>
            <div class="ifw" style="--a:${s(P.frei)}"><span class="ok gross">FREIGEGEBEN</span></div>
          </div>
          <div class="tr-schacht">${karte(0, P.karte1)}${karte(1, P.karte2)}</div>
        </div>
      </div>

      <div class="ifw tr-schloss" style="--a:${s(P.rad)};--b:${s(P.tuer)}">
        <div class="tr-skala" style="--t:${s(P.rad)}"><div class="tr-striche"></div>${zahlen}<div class="tr-knauf"></div></div>
        <div class="tr-marke"></div>
        <div class="tr-lampen">${P.raste.map(t => `<i style="--t:${s(t)}"></i>`).join('')}</div>
        <div class="tr-glanz" style="--t:${s(P.rad)}"></div>
      </div>

      <div class="ifw fin tr-kammer" style="--a:${s(P.hit)}">
        <div class="tr-kammerlicht"></div>
        <div class="tr-regal l">${barren(24)}</div>
        <div class="tr-regal r">${barren(24)}</div>
        <div class="tr-boden"></div>
        <i class="pt-ring" style="--t:${s(P.hit)}"></i><i class="pt-ring" style="--t:${s(P.landung)}"></i>
        ${introFilmLogo(tx, P, { spiegel: true, preisWort: 'Im Tresor' })}
        <div class="pt-funken">${introFunken(80, P.hit, ['#fff3c4', '#ffd76a', '#ffb52e', '#ffffff'])}</div>
        <div class="tr-muenzen">${muenzen}</div>
        <div class="pt-glitzer">${introGlitzer(8, P.preis)}</div>
        <i class="pt-flare" style="--t:${s(P.hit)}"></i>
      </div>
    </div>

    <div class="tr-blitz" style="--h:${s(P.hit)};--r:${s(P.rad)};--tu:${s(P.tuer)}"></div>
    <div class="vig"></div>
    <div class="grain"></div>
    <div class="ifw fin" style="--a:${s(P.hinweis)}"><div class="kg-hint">Klicken um fortzufahren</div></div>
  </div>`;
}

/** @param {number} t0 @param {IntroTon} A */
function introTresorTon(t0, A){
  const P = INTRO_TR, n = introNote, R = introZufall;
  A.flaeche(t0, [n(31), n(38), n(43)], P.auf, .04, 260, 1.5);
  A.klick(t0 + P.lampe, .45, 2400);
  // Herzschlag, ab dem Laser schneller
  for (let t = .6; t < P.tuer; ){
    A.kick(t0 + t, .55); A.kick(t0 + t + .17, .35);
    t += t < P.laser ? 1.25 : P.takt;
  }
  // Laser: Einschalt-Zischen, Brummen
  A.i('triangel', t0 + P.laser, .12, undefined, { rate: .7 });
  A.flaeche(t0 + P.laser, [n(45)], P.frei - P.laser + .4, .025, 900, .05);
  // Karten: Piep-Piep, dann der Freigabe-Akkord
  [P.karte1, P.karte2].forEach(t => { A.wisch(t0 + t, .4, .15, 3000, 800); A.signal(t0 + t + .45, 1568, .08, .06); A.signal(t0 + t + .55, 2093, .12, .06); });
  [n(76), n(80), n(83), n(88)].forEach((f, i) => A.ping(t0 + P.frei + i * .06, f, .06, 1));
  for (let k = 0; k < 7; k++) A.klick(t0 + P.frei + k * .07, .12, 1600 - k * 90);
  // Zahlenschloss: Ratschen beim Drehen, Klacken beim Einrasten
  [[P.rad, P.raste[0]], [P.raste[0] + .05, P.raste[1]], [P.raste[1] + .05, P.raste[2]]].forEach(([von, bis]) => {
    for (let t = von; t < bis - .05; t += .035) A.klick(t0 + t, .1, 3800);
  });
  P.raste.forEach(t => { A.i('metall', t0 + t, .4, undefined, { rate: .8 }); A.kick(t0 + t, .6); A.ping(t0 + t + .05, n(84), .04, .5); });
  // Tür: Riegel, Dampf, Rad, Knarzen, Licht
  for (let k = 0; k < 4; k++) A.i('metall', t0 + P.riegel + k * .12, .5, undefined, { rate: .62 + k * .05 });
  A.wisch(t0 + P.riegel, 1.1, .3, 4000, 600);
  for (let t = P.drehen; t < P.auf; t += .05) A.klick(t0 + t, .12, 2600);
  A.i('metall', t0 + P.auf, .6, undefined, { rate: .5 }); A.knarren(t0 + P.auf, 1.3, .4, .8);
  A.flaeche(t0 + P.auf, [n(60), n(64), n(67), n(72), n(76)], 7, .05, 2600, .9);
  A.anstieg(t0 + P.auf + .3, P.hit - P.auf - .3, .45);
  // Kammer: Einschlag, Gold-Akkord, Münzen
  A.aufprall(t0 + P.hit, 1.3); A.becken(t0 + P.hit, .4);
  A.stoss(t0 + P.hit, [n(48), n(55), n(60), n(64), n(67)], .15, 2.4);
  A.kick(t0 + P.landung, 1); A.aufprall(t0 + P.landung, .4);
  for (let k = 0; k < 18; k++) A.ping(t0 + P.hit + .3 + R(0, 3.5), n([84, 88, 91, 96, 100][k % 5]), .035, .35);
  A.i('schellen', t0 + P.hit + .2, .3); A.i('windspiel', t0 + P.hit + .1, .2);
}

/* ── Outrun ───────────────────────────────────────────────────────────────
   Nachtfahrt in den Achtzigern, Takt 0,6 s (100 bpm):

     0,00  Horizont    eine Laserlinie zieht den Horizont, die Sonne geht auf
     1,60  Fahrt       Neon-Gitter rast heran, Palmen ziehen vorbei, Berge;
                       "Heute Abend" als Leuchtschrift, die Schlagzeile in
                       drei Neonröhren
     4,60  Teams       zwei Neonschilder, VS mit Blitz
     6,40  Turbo       das Gitter rast, Lichtstreifen, die Sonne wird weiß
     7,60  Logo        80er-Chrom, darüber die Zeile in pinker Schreibschrift,
                       VHS-Störung beim Aufschlag - bleibt stehen, bis
                       geklickt. */
const INTRO_OR = {
  takt: .6, linie: .2, sonne: .8, fahrt: 1.6, vorab: 2.0, schlag: [2.6, 3.2, 3.8],
  teams: 4.6, team2: 5.0, vs: 5.4, turbo: 6.4, hit: 7.6, schrift: 8.3, landung: 8.5, zeile: 9.0, preis: 9.6, hinweis: 11,
};
/* Palme als Schattenriss: Stamm und fünf Wedel. */
const INTRO_PALME = '<svg viewBox="0 0 100 200" aria-hidden="true"><path d="M48 200C50 150 44 110 52 60h4c-6 50 0 90-2 140z"/><path d="M52 58C35 40 15 45 2 62c16-10 32-10 50-2z"/><path d="M52 58c18-20 36-16 47 2-15-10-29-10-47 1z"/><path d="M52 57C44 30 30 18 14 16c16 10 26 22 37 43z"/><path d="M53 57c9-27 23-37 39-35-16 8-28 18-38 37z"/><path d="M52 57c0-22 4-37 10-51-4 18-6 34-8 52z"/></svg>';

/** @param {IntroTexte} tx
 *  @returns {string} */
function introOutrunHtml(tx){
  const P = INTRO_OR, R = introZufall, F = introF;
  const s = (/** @type {number} */ t) => `${t}s`;
  const name = (/** @type {number} */ i) => escapeHtml(((i ? tx.team2 : tx.team1) || `Team ${i + 1}`).toUpperCase());
  const sterne = Array.from({ length: 50 }, () => `<i style="left:${F(R(0, 100))}%;top:${F(R(0, 52))}%;--s:${F(R(.4, 1.2))};animation-delay:-${F(R(0, 3))}s"></i>`).join('');
  const palmen = [-1, 1].map(seite => Array.from({ length: 5 }, (_, k) =>
    `<div class="or-palme" style="--x:${F(seite * R(36, 52))}vw;--d:${F(P.fahrt + k * .62 + R(0, .2))}s;--f:${seite}">${INTRO_PALME}</div>`).join('')).join('');
  const teile = introPtSchlaege(tx.titelZeile);
  const schlaege = teile.map((wort, k) => `<div class="ifw" style="--a:${s(P.schlag[k])};--b:${s(k === teile.length - 1 ? P.teams : P.schlag[k + 1])}">
      <div class="or-neon or-schlag" style="--t:${s(P.schlag[k])};--c:${['#ff2bd6', '#2de2ff', '#ffe14d'][k]};--n:${Math.max(6, Array.from(wort).length)}">${escapeHtml(wort.toUpperCase())}</div></div>`).join('');
  const streifen = Array.from({ length: 44 }, () => {
    const w = R(0, 1) < .5 ? R(-22, 22) : R(158, 202);
    return `<i style="--r:${F(w)}deg;animation-delay:${F(P.turbo + R(0, .4))}s"></i>`;
  }).join('');
  const vhs = Array.from({ length: 7 }, () => `<i style="top:${F(R(0, 95))}%;height:${F(R(1, 7))}%;--x:${F(R(-6, 6))}vw"></i>`).join('');

  return `<div id="kgo" class="mat-80er" style="--hit:${s(P.hit)};--oy:36%">
    <div class="pt-cam" style="--h:${s(P.hit)};--l:${s(P.landung)};--vs:${s(P.vs)};--te:${s(P.teams)};--s0:${s(P.schlag[0])};--s1:${s(P.schlag[1])};--s2:${s(P.schlag[2])}">
      <div class="or-welt">
        <div class="or-himmel"></div>
        <div class="or-sterne">${sterne}</div>
        <div class="or-sonne" style="--t:${s(P.sonne)}"></div>
        <div class="or-berge hinten"></div><div class="or-berge"></div>
        <div class="or-boden" style="--t:${s(P.fahrt)}"><div class="or-gitter"></div><div class="ifw" style="--a:${s(P.turbo)};--b:${s(P.hit)}"><div class="or-gitter schnell"></div></div></div>
        <div class="or-horizont" style="--t:${s(P.linie)}"></div>
        <div class="or-palmen">${palmen}</div>
      </div>

      <div class="ifw" style="--a:${s(P.vorab)};--b:${s(P.teams)}">
        ${tx.vorab ? `<div class="or-vorab" style="--t:${s(P.vorab)}">${escapeHtml(tx.vorab)}</div>` : ''}
        ${schlaege}
      </div>

      <div class="ifw or-teams" style="--a:${s(P.teams)};--b:${s(P.turbo)}">
        <div class="or-schildchen l" style="--t:${s(P.teams)};--c:#ff2bd6"><b style="--n:${Math.max(6, name(0).length)}">${name(0)}</b></div>
        <div class="or-schildchen r" style="--t:${s(P.team2)};--c:#2de2ff"><b style="--n:${Math.max(6, name(1).length)}">${name(1)}</b></div>
        <svg class="or-blitz" style="--t:${s(P.vs)}" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="50,0 46,18 53,30 45,48 54,62 47,80 52,100" fill="none" stroke="#fff" stroke-width="1.4" vector-effect="non-scaling-stroke"/></svg>
        <div class="or-neon or-vs" style="--t:${s(P.vs)};--c:#ffe14d">VS</div>
      </div>

      <div class="ifw or-turbo" style="--a:${s(P.turbo)};--b:${s(P.hit)}">
        <div class="or-streifen">${streifen}</div>
        <div class="or-weiss" style="--t:${s(P.turbo)}"></div>
      </div>

      <div class="ifw fin or-final" style="--a:${s(P.hit)}">
        <i class="pt-ring" style="--t:${s(P.hit)}"></i>
        ${introFilmLogo(tx, P, { preisWort: 'Highscore' })}
        ${tx.titelKlein ? `<div class="or-schrift" style="--t:${s(P.schrift)}">${escapeHtml(tx.titelKlein)}</div>` : ''}
        <div class="pt-funken">${introFunken(70, P.hit, ['#ff2bd6', '#2de2ff', '#ffe14d', '#ffffff'])}</div>
        <div class="pt-glitzer">${introGlitzer(6, P.preis)}</div>
        <i class="pt-flare" style="--t:${s(P.hit)}"></i>
      </div>
    </div>

    <div class="or-vhs" style="--t:${s(P.hit)}">${vhs}</div>
    <div class="or-spur"></div>
    <div class="or-licht" style="--h:${s(P.hit)};--vs:${s(P.vs)}"></div>
    <div class="vig"></div>
    <div class="grain"></div>
    <div class="ifw fin" style="--a:${s(P.hinweis)}"><div class="kg-hint">Klicken um fortzufahren</div></div>
  </div>`;
}

/** @param {number} t0 @param {IntroTon} A */
function introOutrunTon(t0, A){
  const P = INTRO_OR, n = introNote;
  // Laserlinie, Fläche in a-Moll, die Sonne steigt
  [57, 60, 64, 69, 72, 76, 81].forEach((m, i) => A.ping(t0 + P.linie + i * .07, n(m), .07, 1));
  A.flaeche(t0 + P.linie, [n(57), n(60), n(64)], P.hit - P.linie, .04, 1800, 1.2);
  A.anstieg(t0 + P.sonne, P.fahrt - P.sonne, .3);
  // Synthwave ab der Fahrt: Bass in Sechzehnteln a-F-C-G, Kick, Snare mit Hallfahne
  const grund = [45, 41, 48, 43];
  const muster = [0, 12, 7, 12];
  for (let k = 0; ; k++){
    const t = P.fahrt + k * P.takt / 4;
    if (t >= P.hit - .05) break;
    const takt = Math.floor(k / 16) % 4;
    A.bass(t0 + t, n(grund[takt] - 12 + muster[k % 4]), .13, .17);
    if (k % 4 === 0) A.kick(t0 + t, .8);
    if (k % 4 === 2) A.hat(t0 + t, .1);
    if (k % 8 === 4){ A.snare(t0 + t, .45); A.wisch(t0 + t, .45, .18, 5000, 1800); }
  }
  // Neon flackert an: Klick und kurzer Zisch
  [P.vorab, ...P.schlag, P.teams, P.team2].forEach(t => { A.klick(t0 + t, .2, 4200); A.i('glas', t0 + t, .1, undefined, { rate: 1.5, dauer: .15 }); });
  A.stoss(t0 + P.teams, [n(57), n(64), n(69)], .09, .5);
  A.stoss(t0 + P.team2, [n(53), n(60), n(65)], .09, .5);
  A.aufprall(t0 + P.vs, .9); A.becken(t0 + P.vs, .3); A.wisch(t0 + P.vs, .3, .3, 9000, 300);
  // Turbo: Anlauf und Tom-Lauf in den Aufschlag
  A.anstieg(t0 + P.turbo, P.hit - P.turbo, .5);
  [0, .15, .3, .45].forEach((d, i) => A.i('conga', t0 + P.hit - .6 + d, .6, undefined, { rate: 1.1 - i * .15 }));
  // Aufschlag
  A.aufprall(t0 + P.hit, 1.2); A.becken(t0 + P.hit, .45);
  A.stoss(t0 + P.hit, [n(45), n(52), n(57), n(60), n(64), n(71)], .14, 2.6);
  A.flaeche(t0 + P.hit + .05, [n(57), n(60), n(64), n(71)], 9, .05, 2200, .5);
  A.i('windspiel', t0 + P.hit + .1, .18);
  [81, 84, 88, 93, 96].forEach((m, i) => A.ping(t0 + P.schrift + i * .1, n(m), .05, 1.2));
  A.kick(t0 + P.landung, .9);
}

/* Die Film-Intros. html baut das Bild aus den Texten, ton plant den Ton
   ein. Der Schlüssel ist der Wert in der Intro-Auswahl (#intro-variant). */
/* ── Geisterbahn ──────────────────────────────────────────────────────────
   Halloween, so uebertrieben wie es geht (David, 2026-10-30), Takt 0,6 s:

     0,00  Blitz       ein Donnerschlag reisst die Fassade der Geisterbahn
                       aus dem Dunkel, der Mond steht darueber
     0,90  Lichter     die Birnenkette laeuft an, das Schild leuchtet
     1,50  Augen       in den Fenstern gehen Augenpaare auf
     2,10  Fledermaeuse ein Schwarm zieht vor dem Mond durch
     3,00  Einfahrt    die bemalten Fluegeltueren schlagen auf, dahinter
                       gruenes Licht - der Wagen faehrt los
     4,20  Tunnel      Ringe rasen vorbei, Spinnweben an den Seiten, drei
                       Schreckmomente (Fratze, Totenkopf, Spinne), jeder
                       mit Blitz und Schrei
     6,60  Graeber     zwei Grabsteine mit den Teamnamen rasen heran
     7,80  Kuerbisfeld Nebel, der Mond gross, ein riesiger Kuerbis waechst
     8,40  Maul        die Fahrt geht in sein aufgerissenes Maul
     9,00  Titel       Einschlag, Logo in Kuerbisgold, Kerzen, Fledermaeuse,
                       der Preis auf dem Grabstein - bleibt stehen
    12,00  Hinweis

   Wie bei den uebrigen Film-Intros steht alles von Anfang an im Dokument,
   die Zeiten kommen als --a/--b/--t hier heraus (BAUPLAN 4.8). Die
   Schreckmomente sind eigene .ifw INNERHALB des Tunnels: so blitzen sie auf
   und sind sofort wieder weg, ohne dass irgendwo ein Timer laeuft. */
const INTRO_GB = {
  takt: .6, blitz: .1, lichter: .9, augen: 1.5, fleder: 2.1, tuer: 3.0,
  fahrt: 3.3, tunnel: 4.2, schreck: [4.6, 5.35, 6.05], grab: 6.6, feld: 7.8,
  maul: 8.4, hit: 9.0, landung: 9.9, zeile: 10.0, preis: 10.7, hinweis: 12,
};

/* Die drei Fratzen. Bewusst SVG statt clip-path: der Spiegel klont den DOM,
   SVG kommt mit (anders als ein <canvas>), und die Form bleibt in jeder
   Fenstergroesse dieselbe. */
const INTRO_GB_FRATZE = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 8c-4 0-7 3-8 7C24 17 10 32 10 53c0 23 18 39 40 39s40-16 40-39c0-21-14-36-32-38-1-4-4-7-8-7z" fill="#FF7A18"/><path d="M26 46l18-10 4 18z" fill="#140A02"/><path d="M74 46L56 36l-4 18z" fill="#140A02"/><path d="M22 66h56l-8 12-8-6-6 8-6-8-8 6z" fill="#140A02"/></svg>';
const INTRO_GB_SCHAEDEL = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 6c22 0 36 16 36 36 0 12-5 21-12 27v13H26V69C19 63 14 54 14 42 14 22 28 6 50 6z" fill="#F3E7CF"/><circle cx="34" cy="45" r="11" fill="#0B0712"/><circle cx="66" cy="45" r="11" fill="#0B0712"/><path d="M50 58l-7 13h14z" fill="#0B0712"/><path d="M36 82v9M50 82v9M64 82v9" stroke="#0B0712" stroke-width="5"/></svg>';
const INTRO_GB_SPINNE = '<svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="#0B0712" stroke-width="5" fill="none" stroke-linecap="round"><path d="M38 44 14 26 4 36M38 52 10 52 2 64M40 60 16 74 10 88M44 66 32 88 36 96M62 44 86 26 96 36M62 52 90 52 98 64M60 60 84 74 90 88M56 66 68 88 64 96"/></g><ellipse cx="50" cy="58" rx="18" ry="22" fill="#0B0712"/><circle cx="50" cy="38" r="12" fill="#0B0712"/><circle cx="45" cy="36" r="3.5" fill="#FF3B30"/><circle cx="55" cy="36" r="3.5" fill="#FF3B30"/></svg>';
/** Kahler Baum als Silhouette: Stamm, der sich viermal gabelt. Gezeichnet
 *  statt als festes Pfad-Bild, damit links und rechts verschieden gewachsene
 *  Baeume stehen - zwei identische Silhouetten am Bildrand faellt sofort auf.
 *  @returns {string} */
function introGbBaum(){
  const R = introZufall, aeste = [];
  const zweig = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ laenge,
                 /** @type {number} */ winkel, /** @type {number} */ breite, /** @type {number} */ tiefe) => {
    const x2 = x + Math.sin(winkel) * laenge, y2 = y - Math.cos(winkel) * laenge;
    aeste.push(`<path d="M${x.toFixed(1)} ${y.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke-width="${breite.toFixed(1)}"/>`);
    if (tiefe <= 0) return;
    zweig(x2, y2, laenge * R(.62, .78), winkel - R(.3, .62), breite * .62, tiefe - 1);
    zweig(x2, y2, laenge * R(.62, .78), winkel + R(.3, .62), breite * .62, tiefe - 1);
  };
  zweig(100, 260, 70, R(-.08, .08), 14, 4);
  return `<svg viewBox="0 0 200 260" aria-hidden="true"><g stroke="#060310" fill="none" stroke-linecap="round">${aeste.join('')}</g></svg>`;
}
/* Die Fledermaus fliegt als Silhouette, die Fluegel schlagen per CSS. */
const INTRO_GB_FLEDER ='<svg viewBox="0 0 64 28" aria-hidden="true"><path d="M32 5c2.4 0 4 2.2 4 4.6 3.6-5.4 9.4-8 16.6-8-3.8 3-5 7.4-4 11.2 2.8-1.8 6.6-1.8 9.4 0-5.6 1-8.6 4.6-9.6 9.4-4.8-2.8-10.6-2.8-14.4 1-.8-2.6-1.4-4.2-2-4.2s-1.2 1.6-2 4.2c-3.8-3.8-9.6-3.8-14.4-1C14 17.4 11 13.8 5.4 12.8c2.8-1.8 6.6-1.8 9.4 0 1-3.8-.2-8.2-4-11.2 7.2 0 13 2.6 16.6 8C28 7.2 29.6 5 32 5z"/></svg>';

/** @param {IntroTexte} tx
 *  @returns {string} */
function introGeisterbahnHtml(tx){
  const P = INTRO_GB, R = introZufall, F = introF;
  const s = (/** @type {number} */ t) => `${t}s`;
  const name = (/** @type {number} */ i) => escapeHtml(((i ? tx.team2 : tx.team1) || `Team ${i + 1}`).toUpperCase());
  /* Die Birnenkette laeuft von aussen nach innen an - zwei Reihen, die sich
     in der Mitte treffen. */
  const birnen = Array.from({ length: 22 }, (_, k) =>
    `<i style="--d:${F(P.lichter + Math.abs(10.5 - k) * .045)}s"></i>`).join('');
  const kuerbisse = Array.from({ length: 7 }, (_, k) =>
    `<div class="gb-kbs" style="left:${4 + k * 15}%;--s:${F(R(.7, 1.25))};--d:${F(P.lichter + k * .08)}s"></div>`).join('');
  /* Himmel, Wolken, Staub, Glut: viele kleine Teile, die dem Bild Tiefe
     geben. Mengen bewusst klein gehalten - jedes i ist ein Element, das der
     Spiegel mitkopiert. */
  const sterne = Array.from({ length: 70 }, () =>
    `<i style="left:${F(R(0, 100))}%;top:${F(R(0, 62))}%;--o:${F(R(.35, 1))};--u:${F(R(2.4, 5))}s;--d:${F(R(0, 3))}s"></i>`).join('');
  const wolken = Array.from({ length: 4 }, (_, k) =>
    `<i style="top:${F(R(2, 30))}%;--u:${F(R(26, 46))}s;--d:${F(-k * 9)}s"></i>`).join('');
  const staub = Array.from({ length: 26 }, () => {
    const u = R(1.4, 2.6), w = R(0, Math.PI * 2);
    return `<i style="left:${F(R(38, 62))}%;top:${F(R(38, 62))}%;--x:${F(Math.cos(w) * R(20, 60))}vw;--y:${F(Math.sin(w) * R(16, 44))}vh;--u:${F(u)}s;--d:${F(P.fahrt + R(0, u))}s"></i>`;
  }).join('');
  const glut = Array.from({ length: 22 }, () => {
    const u = R(4, 8);
    return `<i style="left:${F(R(2, 98))}%;--x:${F(R(-8, 8))}vw;--u:${F(u)}s;--d:${F(P.hit + R(0, u))}s"></i>`;
  }).join('');
  const fleder = (/** @type {number} */ n, /** @type {number} */ t0, /** @type {number} */ dauer) =>
    Array.from({ length: n }, () => {
      const u = R(dauer * .7, dauer * 1.3);
      return `<i style="top:${F(R(4, 62))}%;--u:${F(u)}s;--d:${F(t0 + R(0, dauer * .8))}s;--s:${F(R(.5, 1.25))};--f:${F(R(.16, .3))}s;--y:${F(R(-14, 14))}vh">${INTRO_GB_FLEDER}</i>`;
    }).join('');
  /* Tunnelringe: jeder faengt weiter hinten an und rast an der Kamera
     vorbei, versetzt gestartet - daraus wird der Sog. */
  const ringe = Array.from({ length: 14 }, (_, k) =>
    `<i style="--d:${F(P.fahrt + k * .22)}s;--u:${F(R(1.5, 1.9))}s"></i>`).join('');
  const schreck = [
    { svg: INTRO_GB_FRATZE,   cls: 'fratze' },
    { svg: INTRO_GB_SCHAEDEL, cls: 'schaedel' },
    { svg: INTRO_GB_SPINNE,   cls: 'spinne' },
  ].map((f, i) => `<div class="ifw gb-schreck ${f.cls}" style="--a:${s(P.schreck[i])};--b:${s(P.schreck[i] + .3)}">${f.svg}</div>`).join('');
  const grab = (/** @type {number} */ i) => `<div class="gb-grab ${i ? 'r' : 'l'}" style="--t:${s(P.grab + i * .18)}">
      <span>${name(i)}</span><small>${i ? 'ruht hier' : 'ruht hier'}</small></div>`;
  const kerzen = Array.from({ length: 9 }, (_, k) =>
    `<i style="left:${6 + k * 11}%;--d:${F(P.hit + .1 + k * .05)}s;--f:${F(R(.7, 1.3))}s;--s:${F(R(.8, 1.2))}"></i>`).join('');
  const nebel = Array.from({ length: 5 }, (_, k) =>
    `<i style="--d:${F(P.feld + k * .12)}s;--u:${F(R(7, 11))}s;bottom:${F(R(-4, 16))}%;--o:${F(R(.18, .4))}"></i>`).join('');

  return `<div id="kgu" class="mat-kuerbis" style="--hit:${s(P.hit)};--oy:44%">
    <div class="pt-cam" style="--s0:${s(P.schreck[0])};--s1:${s(P.schreck[1])};--s2:${s(P.schreck[2])};--te:${s(P.tuer)};--vs:${s(P.maul)};--h:${s(P.hit)};--l:${s(P.landung)}">

      <div class="ifw gb-nacht" style="--a:0s;--b:${s(P.fahrt)}">
        <div class="gb-sterne">${sterne}</div>
        <div class="gb-mond" style="--t:0s"></div>
        <div class="gb-wolken">${wolken}</div>
        <div class="gb-fleder weit">${fleder(9, P.fleder, 2.4)}</div>
        <div class="gb-boden"></div>
        <div class="gb-baum l">${introGbBaum()}</div>
        <div class="gb-baum r">${introGbBaum()}</div>
        <div class="gb-zaun"></div>
        <div class="gb-haus">
          <div class="gb-dach"></div>
          <div class="gb-kette">${birnen}</div>
          <div class="gb-schild" style="--t:${s(P.lichter)}">${escapeHtml(tx.vorab || 'Heute Abend')}
            <small>${escapeHtml(((tx.titel1 || '') + ' ' + (tx.titel2 || '')).trim() || 'Geisterbahn')}</small></div>
          <div class="gb-fenster l" style="--t:${s(P.augen)}"><i></i><i></i></div>
          <div class="gb-fenster r" style="--t:${s(P.augen + .35)}"><i></i><i></i></div>
          <div class="gb-tor">
            <div class="gb-innen"></div>
            <div class="gb-fluegel a" style="--t:${s(P.tuer)}">${INTRO_GB_FRATZE}</div>
            <div class="gb-fluegel b" style="--t:${s(P.tuer)}">${INTRO_GB_SCHAEDEL}</div>
          </div>
        </div>
        <div class="gb-kegel" style="--t:${s(P.tuer + .3)}"></div>
        <div class="gb-pfuetze"></div>
        <div class="gb-kuerbisse">${kuerbisse}</div>
      </div>

      <div class="ifw gb-tunnel" style="--a:${s(P.fahrt)};--b:${s(P.feld)}">
        <div class="gb-wand l"></div><div class="gb-wand r"></div>
        <div class="gb-schiene"></div>
        <div class="gb-ringe">${ringe}</div>
        <div class="gb-staub">${staub}</div>
        <div class="gb-netz l"></div><div class="gb-netz r"></div>
        ${schreck}
        <div class="ifw gb-graeber" style="--a:${s(P.grab)};--b:${s(P.feld)}">${grab(0)}${grab(1)}</div>
      </div>

      <div class="ifw gb-feld" style="--a:${s(P.feld)};--b:${s(P.hit)}">
        <div class="gb-sterne">${sterne}</div>
        <div class="gb-mond gross" style="--t:${s(P.feld)}"></div>
        <div class="gb-wolken">${wolken}</div>
        <div class="gb-boden"></div>
        <div class="gb-baum r">${introGbBaum()}</div>
        <div class="gb-zaun"></div>
        <div class="gb-kuerbisse feld">${kuerbisse}</div>
        <div class="gb-nebel">${nebel}</div>
        <div class="gb-riese" style="--t:${s(P.feld)};--m:${s(P.maul)}">
          <div class="gb-kbs"></div>
          <div class="gb-riese-augen" style="--t:${s(P.feld + .25)}"><i></i><i></i></div>
          <div class="gb-maul" style="--t:${s(P.maul - .3)}"><i class="o"></i><i class="u"></i></div>
        </div>
      </div>

      <div class="ifw fin gb-halle" style="--a:${s(P.hit)}">
        <div class="gb-halle-licht"></div>
        <i class="pt-ring" style="--t:${s(P.hit)}"></i><i class="pt-ring" style="--t:${s(P.landung)}"></i>
        ${introFilmLogo(tx, P, { spiegel: true, preisWort: 'Zu gewinnen' })}
        <div class="pt-funken">${introFunken(90, P.hit, ['#FFE2B8', '#FF7A18', '#7CFF3D', '#FFFFFF'])}</div>
        <div class="gb-glut">${glut}</div>
        <div class="gb-kerzen">${kerzen}</div>
        <div class="gb-fleder nah">${fleder(14, P.hit, 2.2)}</div>
        <div class="pt-glitzer">${introGlitzer(8, P.preis)}</div>
        <i class="pt-flare" style="--t:${s(P.hit)}"></i>
      </div>
    </div>

    <div class="gb-blitz" style="--b1:${s(P.blitz)};--s0:${s(P.schreck[0])};--s1:${s(P.schreck[1])};--s2:${s(P.schreck[2])};--h:${s(P.hit)}"></div>
    <div class="vig"></div>
    <div class="grain"></div>
    <div class="ifw fin" style="--a:${s(P.hinweis)}"><div class="kg-hint">Klicken um fortzufahren</div></div>
  </div>`;
}

/** @param {number} t0 @param {IntroTon} A */
function introGeisterbahnTon(t0, A){
  const P = INTRO_GB, n = introNote, R = introZufall;
  /* Orgel: die ersten Takte von Bachs Toccata - das Halloween-Signal
     schlechthin, auf einer echten Pfeifenorgel, zwei Manuale in Oktaven. */
  const orgel = (/** @type {number} */ t, /** @type {number} */ m, /** @type {number} */ d, /** @type {number} */ v) =>
    [m, m - 12].forEach(x => A.i('orgel', t0 + t, v * 4, x, { dauer: d, aus: .22 }));
  orgel(.1, 81, .22, .05); orgel(.32, 79, .18, .045); orgel(.5, 81, .75, .055);
  [79, 77, 76, 74, 73].forEach((m, i) => orgel(1.3 + i * .13, m, .14, .04));
  orgel(1.95, 74, .9, .06);
  // Donner auf den Blitz, dann Herzschlag bis zur Einfahrt
  A.aufprall(t0 + P.blitz, 1.3); A.becken(t0 + P.blitz, .3);
  for (let t = .7; t < P.tuer; t += P.takt * 2){ A.kick(t0 + t, .5); A.kick(t0 + t + .17, .3); }
  // Birnenkette: jede Birne ein Relais
  for (let k = 0; k < 22; k++) A.klick(t0 + P.lichter + Math.abs(10.5 - k) * .045, .16, 2600);
  A.ping(t0 + P.lichter + .55, n(76), .05, 1.2);
  // Tuer: Knarzen, dann die Kette des Wagens
  A.knarren(t0 + P.tuer, 1.1, .45, 1.1);
  A.wisch(t0 + P.tuer + .2, .7, .28, 2600, 500);
  for (let t = P.fahrt; t < P.feld; t += .105) A.klick(t0 + t, .1, 1700);
  for (let t = P.fahrt; t < P.feld - .5; t += 1.9) A.i('kette', t0 + t, .22, undefined, { ein: .2, dauer: Math.min(1.9, P.feld - t), aus: .3 });
  // Tunnel: tiefe Flaeche, die mitfaehrt
  A.flaeche(t0 + P.fahrt, [n(33), n(40), n(45)], P.feld - P.fahrt + .8, .04, 420, .4);
  // Schreckmomente: Stich, Schrei, Schlag
  P.schreck.forEach((t, i) => {
    A.stoss(t0 + t, [n(73), n(74), n(80)], .2, .5);
    [85, 86, 91].forEach(m => A.i('geigen', t0 + t, .3, m + i, { rate: 1.05, dauer: .3, aus: .2 }));
    A.i('peitsche', t0 + t, .3); if (i % 2) A.i('klapper', t0 + t + .1, .3);
    A.aufprall(t0 + t, .55);
    A.becken(t0 + t, .28);
  });
  // Graeber: zwei Schlaege wie zufallende Deckel
  [0, .18].forEach(d => { A.aufprall(t0 + P.grab + d, .5); A.kick(t0 + P.grab + d, .7); });
  // Kuerbisfeld: Wind und Knochen, die eine Treppe hinunterklappern
  A.wisch(t0 + P.feld, 1.4, .18, 900, 220);
  for (let k = 0; k < 7; k++) A.i('marimba', t0 + P.feld + .3 + k * .11, .4, 79 - k * 3);
  // Ins Maul: Anstieg, dann der Einschlag und der Gold-Akkord
  A.anstieg(t0 + P.maul, P.hit - P.maul, .5);
  A.aufprall(t0 + P.hit, 1.4); A.becken(t0 + P.hit, .45);
  A.stoss(t0 + P.hit, [n(45), n(52), n(57), n(60), n(64)], .16, 2.6);
  A.flaeche(t0 + P.hit, [n(45), n(57), n(64), n(69)], 7, .05, 2400, .9);
  A.kick(t0 + P.landung, 1); A.aufprall(t0 + P.landung, .4);
  // Fledermausschwarm: Fluegelschlaege, ueber den Schluss verteilt
  for (let k = 0; k < 26; k++) A.klick(t0 + P.hit + .2 + R(0, 2.4), .06, R(900, 2200));
  for (let k = 0; k < 10; k++) A.ping(t0 + P.hit + .4 + R(0, 3), n(Math.round(R(84, 98))), .022, .4);
}

/* ── Drachenflug ──────────────────────────────────────────────────────────
   Geburtstags-Intro im Stil der Drachen-Plattformer der spaeten 90er
   (David, 2026-11-24: "Spyrothemed intro fuer den Geburtstag von Jonas",
   danach: "besser, hochwertiger, upgrades, uebertreib es wieder").
   Bewusst eigene Zeichnungen: ein kleiner lila Drache, Edelsteine,
   schwebende Inseln, ein Portal - keine Figur, kein Logo, keine Musik aus
   dem Spiel. Der Name kommt aus dem Geburtstagsfeld (getBdayName), nicht
   aus den Film-Texten: das Intro gehoert einem Geburtstagskind.

     0,00  Morgen      Sonnenstrahlen, ferne und nahe Inseln, Wasserfall,
                       Ranken, Lichtstaub, Edelsteine funkeln
     1,40  Flug        der Drache zieht eine Funkenspur durchs Bild und
                       sammelt vier Steine (Splitter, "+25", Zaehler pulst)
     3,60  Sturm       Tempo-Streifen, Schnitt
     3,80  Portal      Steinbogen aus Quadern mit leuchtenden Runen,
                       Energie wird in den Wirbel gesogen, Kamera faehrt rein
     4,80  Wirbel      Warp-Streifen, Ringe in Edelsteinfarben, Steine
     6,60  Torte       Nacht, Mond, Polarlicht; der Drache schiebt sich ins
                       Bild, holt Luft (Brust gluet), speit Feuer - Kerzen
                       gehen an, Feuerwerk ueber der Torte, Glut fuellt alles
     8,60  Titel       Einschlag, Riesenkristall hinter dem Namen, Banner
                       HAPPY BIRTHDAY, Name in Drachengold, Steine kreisen,
                       Fontaenen, Feuerwerk, der Drache landet und pustet
                       eine Flamme - bleibt stehen
    12,00  Hinweis

   Wie bei allen Film-Intros steht alles von Anfang an im Dokument, die
   Zeiten gehen als --a/--b/--t ins Markup (BAUPLAN 4.8). Drache, Steine,
   Bogen sind SVG ohne ids (der Spiegel klont den DOM, doppelte ids
   wuerden sich gegenseitig die Verlaeufe wegnehmen) - deshalb flache
   Farben mit Glanz- und Schattenflaechen statt SVG-Verlaeufen. */
const INTRO_DR = {
  flug: 1.4, sammeln: [1.9, 2.25, 2.6, 2.95], sturm: 3.6, portal: 3.8, wirbel: 4.8,
  torte: 6.6, drache: 6.7, atem: 6.95, feuer: 7.2, kerzen: 7.55, glut: 8.1, hit: 8.6,
  landung: 9.4, zeile: 9.6, puste: 10.6, preis: 10.4, hinweis: 12,
};
const INTRO_DR_FARBEN = ['#FF3B5C', '#3BE07A', '#3B9BFF', '#FFC83B', '#C46BFF'];
/* Feuerwerk im Titel: x %, y %, Zeit - Bild und Ton lesen dieselbe Liste. */
const INTRO_DR_TITELBUM = [[16, 20, 9.9], [84, 16, 10.6], [30, 12, 11.4], [72, 22, 12.2]];

/* Der Drache, Blick nach rechts. Vierte Fassung als Fanart (David:
   "stell es dir vor als waer's ein Fanart"): eigene Zeichnung, keine
   Originalgrafik, aber die Erkennungsmerkmale des klassischen Designs -
   violette Augen, goldener Zackenkamm auf dem Kopf, lange goldene Hoerner,
   goldgelbe Fluegel, grosse Pfeilspitze, Grinsen mit Zahn.
   Dritte Fassung davor: junger Comic-Drache aus dem Jump-'n'-Run. Grosser Kopf
   (so gross wie der Rumpf), grosse Augen mit frecher Braue, kurze Schnauze
   mit Grinsen, kompakter Koerper, kurze Beine, grosse Hoerner nach hinten,
   kleine Fluegel, Pfeilspitze am Schwanz. Davor (31f5a40) ein schlanker
   Eidechsen-Drache, davor Ellipsen ("sieht nach KI aus").
   Eine Silhouette mit Tusche-Kontur, Zellschatten, Lichtkanten.
   Fluegel (.dr-flg) und Unterkiefer (.dr-kiefer) sind eigene Gruppen.
   Maul bei (232,62) im viewBox -10 -20 250 170: x 96,8 %, y 48,2 % - die
   Feuer-Startpunkte in styles.css haengen daran. */
const INTRO_DR_ZACKEN = [[164, 46, 1], [154, 58, 1], [138, 61, .95], [120, 65, .9], [102, 71, .85],
  [84, 78, .75], [66, 81, .65], [48, 80, .55], [32, 76, .45], [20, 70, .35]]
  .map(([x, y, g]) => `M${x} ${y}l${introF(-3 * g)} ${introF(-10 * g)}l${introF(10 * g)} ${introF(5 * g)}z`).join('');
const INTRO_DR_DRACHE = '<svg viewBox="-10 -20 250 170" aria-hidden="true">'
  + '<g stroke="#2A0B4A" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">'
  // hinterer Fluegel, dunkler
  + '<g class="dr-flg hinten"><path d="M144 60 L130 20 L108 8 Q110 18 100 24 Q110 32 106 42 Q118 46 128 62Z" fill="#D49A1E"/>'
  + '<path d="M130 20 L108 8M130 20 L100 24M130 20 L106 42" fill="none" stroke="#9A6A0C" stroke-width="2"/></g>'
  // Schwanzspitze, hinteres Bein
  + '<path d="M18 66 L-6 45 L3 65 L-10 90Z" fill="#F5B83D"/><path d="M15 65 L-2 50 L4 64Z" fill="#FFE6A0" stroke="none"/>'
  + '<path d="M110 116 C114 128 108 136 98 138 L92 136 C98 132 100 124 96 118Z" fill="#5A2494"/>'
  // Silhouette: Schaedel, Stirn, Schnauze, Kehle, Brust, Bauch, Schwanz, Ruecken, Nacken
  + '<path d="M170 30 C180 14 206 12 220 24 C228 30 234 40 236 50 C238 58 234 64 228 64 L212 66 '
  + 'C206 76 194 82 182 80 C178 86 176 92 176 98 C176 112 160 122 140 122 C120 122 104 118 94 110 '
  + 'C78 104 54 98 34 88 C24 82 16 74 12 66 C24 72 40 78 56 80 C72 82 86 80 98 74 '
  + 'C114 64 134 60 150 60 C158 58 164 50 166 42 C166 38 168 34 170 30Z" fill="#8E44D9"/>'
  // Zellschatten unten, Lichtkanten Ruecken und Kopf
  + '<path d="M176 98 C176 112 160 122 140 122 C120 122 104 118 94 110 C78 104 54 98 34 88 '
  + 'C56 96 80 102 100 106 C124 112 156 112 176 98Z" fill="#6A2DAA" stroke="none"/>'
  + '<path d="M166 42 C160 54 150 60 134 62 C114 66 98 72 82 78 C100 70 118 62 140 58 C154 56 162 50 166 42Z" fill="#B57BF0" stroke="none" opacity=".75"/>'
  + '<path d="M178 22 C192 14 208 14 218 22 C204 20 190 22 180 30Z" fill="#C99AF7" stroke="none"/>'
  + '<path d="M184 72 C192 74 202 72 208 68 C202 76 192 80 184 78Z" fill="#6A2DAA" stroke="none"/>'
  // Bauchplatten
  + '<path d="M184 80 C180 86 178 92 178 98 C178 112 162 122 140 122 C122 122 106 118 96 111 '
  + 'C110 112 126 112 140 108 C156 104 164 96 166 88 C168 82 174 80 184 80Z" fill="#F5C45A"/>'
  + '<path d="M172 84l-5-3M168 96l-8-2M160 106l-8-3M148 113l-6-4M134 116l-3-5M120 116l-2-5M108 114l-1-4" fill="none" stroke="#C98A22" stroke-width="2"/>'
  // Rueckenzacken, vorderes Bein mit Krallen
  + `<path d="${INTRO_DR_ZACKEN}" fill="#F5B83D"/>`
  + '<path d="M160 112 C164 124 160 132 150 134 L142 133 C148 128 150 120 146 114Z" fill="#7B35C2"/>'
  + '<path d="M142 133l-4 4M146 134l-2 5M150 133l1 5" fill="none" stroke="#FFF6E0" stroke-width="2"/>'
  // grosse Hoerner nach hinten, Zacken an der Wange
  + '<path d="M196 16 C196 -2 188 -16 170 -26 C182 -10 188 4 188 20Z" fill="#E09A22"/>'
  + '<path d="M182 22 C176 2 162 -10 138 -18 C156 -4 166 10 172 28Z" fill="#F5B83D"/>'
  + '<path d="M178 18 C172 4 160 -6 146 -13M192 12 C191 -2 184 -12 175 -19" fill="none" stroke="#FFE6A0" stroke-width="1.8"/>'
  // goldener Zackenkamm auf dem Kopf, zwischen den Hoernern bis in den Nacken
  + '<path d="M212 19 l-3 -11 l10 7zM201 15 l-4 -12 l11 8zM189 17 l-5 -11 l11 7zM176 25 l-7 -9 l11 4zM168 36 l-8 -6 l10 1z" fill="#F5B83D"/>'
  + '<path d="M186 72 L170 70 L180 80Z" fill="#F5B83D"/><path d="M176 64 L162 60 L170 70Z" fill="#F5B83D"/>'
  // Unterkiefer, Grinsen, Schnauzenglanz, Nasenloch
  + '<g class="dr-kiefer"><path d="M212 66 C220 68 228 67 232 63 C230 72 220 78 210 76 C206 74 206 70 212 66Z" fill="#6A2DAA"/>'
  + '<path d="M216 67l2 4 2-4M224 66l2 4 2-4" fill="#fff" stroke="none"/></g>'
  + '<path d="M208 63 C216 68 226 66 233 59" fill="none"/>'
  + '<path d="M221 66 l2 5 2.6 -5.6z" fill="#fff" stroke-width="1.6"/>'
  + '<path d="M214 20 C226 26 234 38 236 48" fill="none" stroke="#C99AF7" stroke-width="2.5"/>'
  + '<path d="M229 50 q3 -1.5 4.5 1.5" fill="none" stroke-width="2"/>'
  // grosses Auge: Mandel, Iris mit Lichthof, Schlitz, zwei Glanzpunkte, Lid, freche Braue
  + '<path d="M192 42 C196 28 214 26 222 38 C218 50 200 54 192 42Z" fill="#fff"/>'
  + '<ellipse cx="210" cy="40" rx="6.4" ry="8.4" fill="#7A2FD0" stroke="none"/>'
  + '<ellipse cx="210" cy="43" rx="4.4" ry="4.4" fill="#C79BFF" stroke="none" opacity=".7"/>'
  + '<ellipse cx="210.6" cy="40" rx="2" ry="6.2" fill="#1A0636" stroke="none"/>'
  + '<circle cx="213.4" cy="35.4" r="2.4" fill="#fff" stroke="none"/><circle cx="207.4" cy="45" r="1.1" fill="#fff" stroke="none"/>'
  + '<path d="M190 41 C196 26 214 23 224 37" fill="none" stroke-width="3.6"/>'
  + '<path d="M186 30 C196 20 212 16 226 24" fill="none" stroke="#4A1A80" stroke-width="3.6"/>'
  // vorderer Fluegel: Arm in Koerperfarbe, Fingerknochen, Daumenkralle
  + '<g class="dr-flg vorn"><path d="M150 62 L134 18 L104 2 Q108 14 96 22 Q106 30 100 44 Q116 48 126 66Z" fill="#F7C948"/>'
  + '<path d="M134 18 L104 2 Q108 14 96 22Z" fill="#FFE38A" stroke="none" opacity=".8"/>'
  + '<path d="M134 18 L104 2M134 18 L96 22M134 18 L100 44" fill="none" stroke="#A8740F" stroke-width="2.5"/>'
  + '<path d="M150 62 L134 18" fill="none" stroke="#8E44D9" stroke-width="6"/>'
  + '<path d="M134 18 l-3 -7 5 3z" fill="#FFF6E0"/></g>'
  + '</g></svg>';

/* Edelstein: Grundfarbe ueber currentColor, Facetten als Weiss/Schwarz
   darueber - so reicht eine Form fuer alle fuenf Farben. */
const INTRO_DR_STEIN = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 15 15 6h10l7 9-12 21z" fill="currentColor"/>'
  + '<path d="M8 15h24L20 36z" fill="#000" opacity=".25"/><path d="M15 6l5 9 5-9z" fill="#fff" opacity=".6"/>'
  + '<path d="M8 15 15 6l5 9z" fill="#fff" opacity=".3"/><path d="M20 15v21L8 15z" fill="#fff" opacity=".14"/>'
  + '<path d="M13 9l2-2" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>';

/** @param {number} k
 *  @returns {string} */
function introDrStein(k){
  return `<span class="dr-stein" style="color:${INTRO_DR_FARBEN[k % INTRO_DR_FARBEN.length]}">${INTRO_DR_STEIN}</span>`;
}

/** Schwebende Insel: Graskappe mit Halmen, Felsunterseite, Ranken,
 *  wahlweise ein Wasserfall, ein paar Steine darauf.
 *  @param {string} cls @param {number} steine @param {boolean} [fall]
 *  @returns {string} */
function introDrInsel(cls, steine, fall){
  const R = introZufall, F = introF;
  const st = Array.from({ length: steine }, (_, k) =>
    `<i style="left:${F(18 + k * (64 / Math.max(1, steine - 1)))}%;--d:${F(R(0, 2))}s">${introDrStein(k + 1)}</i>`).join('');
  const ranken = Array.from({ length: 4 }, (_, k) =>
    `<i style="left:${F(14 + k * 22 + R(-4, 4))}%;height:${F(R(5, 11))}vh;--d:${F(R(0, 3))}s"></i>`).join('');
  return `<div class="dr-insel ${cls}"><div class="dr-fels"></div>${fall ? '<div class="dr-fall"></div>' : ''}<div class="dr-ranken">${ranken}</div>`
    + `<div class="dr-gras"></div><div class="dr-steine">${st}</div></div>`;
}

/** Steinbogen als SVG: elf Keilsteine, Pfeiler aus Quadern, Runen auf den
 *  Pfeilern. Oeffnung 44..316 x 44..480 (passt zu .dr-strudel).
 *  @returns {string} */
function introDrBogen(){
  const cx = 180, cy = 180, ra = 180, ri = 136, n = 11, teile = [];
  for (let k = 0; k < n; k++){
    const w1 = Math.PI + k * Math.PI / n, w2 = Math.PI + (k + 1) * Math.PI / n;
    const p = (/** @type {number} */ r, /** @type {number} */ w) => `${introF(cx + Math.cos(w) * r)} ${introF(cy + Math.sin(w) * r)}`;
    teile.push(`<path d="M${p(ri, w1)}L${p(ra, w1)}L${p(ra, w2)}L${p(ri, w2)}Z" fill="${k % 2 ? '#7E6C94' : '#8F7EA6'}"/>`);
  }
  for (let y = 180; y < 480; y += 50) [0, 316].forEach((x, s) =>
    teile.push(`<rect x="${x}" y="${y}" width="44" height="50" fill="${(y / 50 + s) % 2 ? '#7E6C94' : '#8F7EA6'}"/>`));
  const rune = 'M0 0v16M0 5l7-5M0 10l7 6M10 2v14M10 2l6 6-6 6';
  const runen = [210, 290, 370].map(y => `<path d="${rune}" transform="translate(14 ${y})"/><path d="${rune}" transform="translate(330 ${y}) scale(-1 1)"/>`).join('');
  return `<svg class="dr-bogen-svg" viewBox="0 0 360 480" aria-hidden="true"><g stroke="#3A2C4A" stroke-width="3">${teile.join('')}</g>`
    + `<path d="M160 -6h40l-6 46h-28z" fill="#A493BA" stroke="#3A2C4A" stroke-width="3"/>`
    + `<g class="dr-runen" stroke="#7CF3FF" stroke-width="3" fill="none" stroke-linecap="round">${runen}</g></svg>`;
}

/** Kleiner Feuerwerkskoerper: Funken nach allen Seiten, Radius in vh.
 *  Nutzt die gemeinsame Funken-Mechanik (.pt-fk), nur mit kleinem Radius.
 *  @param {number} n @param {number} t @param {number} weite @param {string[]} farben
 *  @returns {string} */
function introDrBum(n, t, weite, farben){
  const R = introZufall, F = introF;
  return Array.from({ length: n }, (_, k) => {
    const w = k / n * Math.PI * 2 + R(-.1, .1), r = R(.7, 1) * weite;
    return `<i class="pt-fk" style="--x:${F(Math.cos(w) * r)}vh;--y:${F(Math.sin(w) * r)}vh;--g:${F(R(3, 7))}vh;--d:${F(t)}s;--u:${F(R(1, 1.5))}s;--c:${farben[k % farben.length]}"><b></b></i>`;
  }).join('');
}

/** @param {IntroTexte} tx
 *  @returns {string} */
function introDracheHtml(tx){
  const P = INTRO_DR, R = introZufall, F = introF;
  const s = (/** @type {number} */ t) => `${t}s`;
  const name = getBdayName().toUpperCase();
  const logoTx = { ...tx, titelKlein: 'Happy Birthday', titel1: name, titel2: '', titelZeile: 'Die große Geburtstagsshow', preis: '' };

  const wolken = Array.from({ length: 6 }, (_, k) =>
    `<i style="top:${F(R(6, 40))}%;--s:${F(R(.7, 1.4))};--u:${F(R(30, 50))}s;--d:${F(-k * 8)}s"></i>`).join('');
  /* Sterne als zwei Elemente mit je 35 box-shadow-Punkten statt 70
     einzeln animierter: das funkelt genauso, kostet aber zwei Animationen
     statt siebzig (FPS-Einbruch, David 2026-11-24). */
  const sterne = [0, 1].map(k => `<i style="--u:${3 + k * 1.4}s;--d:${k * 1.5}s;box-shadow:${Array.from({ length: 35 }, () =>
    `${F(R(0, 100))}vw ${F(R(0, 60))}vh 0 ${F(R(0, .08))}vh rgba(255,247,230,${F(R(.35, 1))})`).join(',')}"></i>`).join('');
  const staub = (/** @type {number} */ n) => Array.from({ length: n }, () =>
    `<i style="left:${F(R(0, 100))}%;top:${F(R(30, 100))}%;--x:${F(R(-6, 6))}vw;--u:${F(R(5, 9))}s;--d:${F(-R(0, 9))}s;--s:${F(R(.5, 1.4))}"></i>`).join('');
  /* Die vier Steine auf der Flugbahn: dort, wo das Maul des Drachen zur
     jeweiligen Sammelzeit steht (linear von -20vw bis 110vw in 2,2 s,
     Maul 18vw rechts von der linken Kante des Drachen). Beim Einsammeln
     fliegen Splitter, "+25" steigt auf. */
  const bahnX = (/** @type {number} */ t, /** @type {number} */ vorn) => -20 + (t - P.flug) / 2.2 * 130 + vorn;
  const bahn = P.sammeln.map((t, k) => {
    const splitter = Array.from({ length: 6 }, (_, j) => {
      const w = j / 6 * Math.PI * 2;
      return `<i style="--x:${F(Math.cos(w) * R(6, 10))}vh;--y:${F(Math.sin(w) * R(6, 10))}vh"></i>`;
    }).join('');
    return `<div class="dr-beute" style="left:${F(bahnX(t, 19.4))}vw;top:${F(44 + Math.sin(k * 1.7) * 4)}vh;--t:${s(t)};color:${INTRO_DR_FARBEN[k]}">`
      + `${introDrStein(k)}<b></b><span class="dr-splitter">${splitter}</span><em>+25</em></div>`;
  }).join('');
  /* Funkenspur hinter dem Schwanz: jeder Funke erscheint, wenn der Schwanz
     an seiner Stelle vorbeikommt, und verglimmt dort. */
  const spur = Array.from({ length: 16 }, (_, k) => {
    const t = P.flug + .25 + k * .12;
    return `<i style="left:${F(bahnX(t, 1))}vw;top:${F(46 + R(-3, 3))}vh;--t:${s(+t.toFixed(2))};--c:${INTRO_DR_FARBEN[k % 5]}"></i>`;
  }).join('');
  /* Der Zaehler: jede Zahl ist ein eigenes Fenster zwischen zwei Sammelzeiten. */
  const zeiten = [0, ...P.sammeln, P.portal];
  const zahlen = zeiten.slice(0, -1).map((t, k) =>
    `<span class="ifw" style="--a:${s(t)};--b:${s(zeiten[k + 1])}">${k * 25}</span>`).join('');
  const sog = Array.from({ length: 16 }, () => {
    const w = R(0, Math.PI * 2), r = R(30, 60);
    return `<i style="--x:${F(Math.cos(w) * r)}vh;--y:${F(Math.sin(w) * r)}vh;--u:${F(R(.6, 1.1))}s;--d:${F(-R(0, 1.1))}s;--c:${INTRO_DR_FARBEN[Math.floor(R(0, 5))]}"></i>`;
  }).join('');
  const ringe = Array.from({ length: 8 }, (_, k) =>
    `<i style="--d:${F(P.wirbel - .2 + k * .22)}s;--u:${F(R(1.3, 1.7))}s;--c:${INTRO_DR_FARBEN[k % 5]}"></i>`).join('');
  const warp = Array.from({ length: 20 }, () =>
    `<i style="--w:${F(R(0, 360))}deg;--u:${F(R(.35, .6))}s;--d:${F(P.wirbel + R(-.4, 0))}s"></i>`).join('');
  const flieger = Array.from({ length: 12 }, (_, k) => {
    const w = R(0, Math.PI * 2), u = R(.9, 1.5);
    return `<i style="--x:${F(Math.cos(w) * R(40, 70))}vw;--y:${F(Math.sin(w) * R(34, 56))}vh;--u:${F(u)}s;--d:${F(P.wirbel + R(0, 1.8 - u * .6))}s;--r:${F(R(-400, 400))}deg">${introDrStein(k)}</i>`;
  }).join('');
  const kerzen = Array.from({ length: 5 }, (_, k) =>
    `<i style="left:${14 + k * 17}%;--t:${s(+(P.kerzen + k * .07).toFixed(2))};--h:${F(R(.85, 1.15))}"><b></b></i>`).join('');
  const feuer = Array.from({ length: 24 }, () => {
    const u = R(.45, .8);
    return `<i style="--x:${F(R(38, 56))}vw;--y:${F(R(-30, -14))}vh;--s:${F(R(2.5, 5))};--u:${F(u)}s;--d:${F(P.feuer + R(0, P.glut + .3 - P.feuer - u * .5))}s"></i>`;
  }).join('');
  const rauch = Array.from({ length: 5 }, () =>
    `<i style="--x:${F(R(4, 12))}vw;--y:${F(R(-16, -8))}vh;--u:${F(R(.9, 1.4))}s;--d:${F(P.glut - .1 + R(0, .4))}s"></i>`).join('');
  /* Feuerwerk ueber der Torte (kurz nach den Kerzen) und im Titel. */
  const bum = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ t, /** @type {number} */ w, /** @type {number} */ n) =>
    `<div class="dr-bum" style="left:${x}%;top:${y}%;--t:${s(t)}"><i class="dr-blume"></i>${introDrBum(n, t, w, INTRO_DR_FARBEN.concat(['#FFFFFF']))}</div>`;
  const tortBum = bum(62, 16, 7.7, 11, 14) + bum(86, 10, 7.85, 9, 12) + bum(74, 6, 8.0, 13, 14);
  const titelBum = INTRO_DR_TITELBUM.map(([x, y, t]) => bum(x, y, t, R(10, 15), 18)).join('');
  const orbit = Array.from({ length: 5 }, (_, k) =>
    `<i style="--d:${F(-k * 1.6)}s">${introDrStein(k)}</i>`).join('');
  const puste = Array.from({ length: 16 }, () => {
    const u = R(.4, .7);
    return `<i style="--x:${F(R(8, 16))}vw;--y:${F(R(-10, -3))}vh;--s:${F(R(1.5, 3))};--u:${F(u)}s;--d:${F(P.puste + R(0, .35))}s"></i>`;
  }).join('');

  return `<div id="kgv" class="mat-drache" style="--hit:${s(P.hit)};--oy:42%">
    <div class="pt-cam" style="--s0:${s(P.sturm)};--s1:${s(P.wirbel)};--s2:${s(P.feuer)};--te:${s(P.kerzen)};--vs:${s(P.glut)};--h:${s(P.hit)};--l:${s(P.landung)}">

      <div class="ifw dr-welt" style="--a:0s;--b:${s(P.portal)}">
        <div class="dr-himmel"></div>
        <div class="dr-strahl"></div>
        <div class="dr-sonne"></div>
        <div class="dr-wolken">${wolken}</div>
        ${introDrInsel('fern f1', 0)}${introDrInsel('fern f3', 0)}
        <div class="dr-berge fern"></div><div class="dr-berge nah"></div>
        ${introDrInsel('i1', 3)}${introDrInsel('i2', 2)}${introDrInsel('i3', 4, true)}
        <div class="dr-staub">${staub(12)}</div>
        <div class="dr-spur">${spur}</div>
        <div class="dr-bahn">${bahn}</div>
        <div class="dr-flug" style="--t:${s(P.flug)}"><div class="dr-wipp">${INTRO_DR_DRACHE}</div></div>
        <div class="dr-hud" style="${P.sammeln.map((t, k) => `--p${k}:${s(t)}`).join(';')}">${introDrStein(4)}<span class="dr-zahl">${zahlen}</span></div>
        <div class="dr-tempo" style="--t:${s(P.sturm - .15)}"></div>
      </div>

      <div class="ifw dr-tor" style="--a:${s(P.portal)};--b:${s(P.wirbel)}">
        <div class="dr-himmel abend"></div>
        <div class="dr-sterne halb">${sterne}</div>
        ${introDrInsel('fern f1', 0)}${introDrInsel('fern f3', 0)}
        <div class="dr-berge nah"></div>
        <div class="dr-bodenlicht"></div>
        <div class="dr-bogen" style="--t:${s(P.portal)}">
          <div class="dr-halo"></div>
          <div class="dr-strudel"></div>
          ${introDrBogen()}
          <div class="dr-sog">${sog}</div>
        </div>
      </div>

      <div class="ifw dr-tunnel" style="--a:${s(P.wirbel)};--b:${s(P.torte)}">
        <div class="dr-strudel gross"></div>
        <div class="dr-warp">${warp}</div>
        <div class="dr-ringe">${ringe}</div>
        <div class="dr-flieger">${flieger}</div>
        <div class="dr-kern"></div>
      </div>

      <div class="ifw dr-fest" style="--a:${s(P.torte)};--b:${s(P.hit)}">
        <div class="dr-himmel nacht"></div>
        <div class="dr-sterne">${sterne}</div>
        <div class="dr-aurora"><i></i><i></i></div>
        <div class="dr-mond"></div>
        ${introDrInsel('fern f2', 0)}
        <div class="dr-berge fern"></div>
        <div class="dr-feuerwerk">${tortBum}</div>
        <div class="dr-tortinsel">
          <div class="dr-insel i4"><div class="dr-fels"></div><div class="dr-gras"></div></div>
          <div class="dr-torte" style="--t:${s(P.kerzen)}">
            <div class="dr-tortlicht"></div>
            <div class="dr-etage u"></div><div class="dr-etage o"></div>
            <div class="dr-kerzen">${kerzen}</div>
          </div>
        </div>
        <div class="dr-kopf" style="--t:${s(P.drache)};--at:${s(P.atem)};--f:${s(P.feuer)};--g:${s(P.glut)}">${INTRO_DR_DRACHE}<i class="dr-brust"></i></div>
        <div class="dr-feuer">${feuer}</div>
        <div class="dr-rauch">${rauch}</div>
        <div class="dr-glut" style="--t:${s(P.glut)}"></div>
      </div>

      <div class="ifw fin dr-titel" style="--a:${s(P.hit)}">
        <div class="dr-himmel titel"></div>
        <div class="dr-strahlen"></div>
        ${introDrInsel('fern f1', 0)}${introDrInsel('fern f3', 0)}
        <div class="dr-feuerwerk">${titelBum}</div>
        <div class="dr-kristall" style="--t:${s(P.hit)}">${introDrStein(4)}</div>
        <div class="dr-orbit" style="--t:${s(P.landung)}">${orbit}</div>
        <i class="pt-ring" style="--t:${s(P.hit)}"></i><i class="pt-ring" style="--t:${s(P.landung)}"></i>
        ${introFilmLogo(logoTx, P, { spiegel: true })}
        <div class="pt-funken">${introFunken(60, P.hit, ['#FFE9A8', '#FFC83B', '#C46BFF', '#3B9BFF', '#FFFFFF'])}</div>
        <div class="pt-konfetti">${introKonfetti(28, P.hit + .2, INTRO_DR_FARBEN)}</div>
        <div class="dr-staub titel">${staub(12)}</div>
        <div class="dr-begleiter" style="--t:${s(P.landung)}"><div class="dr-wipp">${INTRO_DR_DRACHE}</div></div>
        <div class="dr-feuer klein">${puste}</div>
        <div class="pt-glitzer">${introGlitzer(10, P.preis)}</div>
        <i class="pt-flare" style="--t:${s(P.hit)}"></i>
      </div>
    </div>

    <div class="dr-blitz" style="--s0:${s(P.portal)};--s1:${s(P.wirbel)};--h:${s(P.hit)}"></div>
    <div class="vig"></div>
    <div class="grain"></div>
    <div class="ifw fin" style="--a:${s(P.hinweis)}"><div class="kg-hint">Klicken um fortzufahren</div></div>
  </div>`;
}

/** @param {number} t0 @param {IntroTon} A */
function introDracheTon(t0, A){
  const P = INTRO_DR, n = introNote, R = introZufall;
  // Morgen: weiche Flaeche in C-Dur, Harfe aufwaerts, darueber eine kleine
  // Floeten-Melodie (pentatonisch) und ein ruhiger Bass
  A.flaeche(t0, [n(48), n(55), n(60), n(64)], P.sturm, .05, 1400, 1.2);
  [60, 64, 67, 72, 76, 79, 84].forEach((m, i) => A.ping(t0 + .3 + i * .11, n(m), .07, 1.2));
  [[76, .2], [79, .2], [81, .4], [79, .2], [76, .2], [72, .4], [74, .2], [76, .6]].reduce((t, [m, d]) => {
    A.floete(t0 + t, m, d * .9, .07); return t + d;
  }, 1.4);
  [[36, 1.4], [43, 2.0], [41, 2.6], [43, 3.1]].forEach(([m, t]) => A.bass(t0 + t, n(m), .5, .12));
  // Fluegelschlaege, Funkenspur, je Stein ein Glockenpaar - jedes hoeher
  A.wisch(t0 + P.flug, .8, .25, 500, 1800);
  for (let t = P.flug; t < P.sturm; t += .32) A.wisch(t0 + t, .22, .06, 300, 700);
  for (let k = 0; k < 10; k++) A.ping(t0 + P.flug + .3 + k * .18, n(Math.round(R(96, 103))), .015, .3);
  P.sammeln.forEach((t, k) => {
    A.ping(t0 + t, n(84 + k * 2), .09, .5); A.ping(t0 + t + .07, n(91 + k * 2), .07, .7);
    A.klick(t0 + t, .12, 5000);
  });
  // Sturm und Portal: Anlauf, Luftzug, tiefes Wabern, Runen klingen an
  A.anstieg(t0 + P.sturm - .5, .7, .4);
  A.wisch(t0 + P.sturm, .5, .45, 400, 3000);
  A.kick(t0 + P.portal, .8); A.becken(t0 + P.portal, .2);
  A.knarren(t0 + P.portal, 1.4, .3, .7); A.i('windspiel', t0 + P.portal, .2);
  A.flaeche(t0 + P.portal, [n(45), n(52), n(57), n(63)], P.torte - P.portal, .05, 1800, .3);
  [69, 72, 76, 81, 84, 88].forEach((m, i) => A.ping(t0 + P.portal + .15 + i * .08, n(m), .04, .8));
  // Wirbel: Sog, Luftzuege, vorbeifliegende Steine, Bass-Puls
  A.anstieg(t0 + P.wirbel - .3, 1.2, .3);
  for (let t = P.wirbel; t < P.torte; t += .4) { A.wisch(t0 + t, .35, .16, 900, 2600); A.kick(t0 + t, .35); }
  for (let k = 0; k < 18; k++) A.ping(t0 + P.wirbel + R(0, 1.7), n(Math.round(R(84, 100))), .03, .35);
  // Torte: Trommelwirbel bis zum Einschlag, Einatmen, Feuerstoss, Kerzen,
  // Feuerwerk ueber der Torte
  A.wirbel(t0 + P.drache, P.hit - P.drache, .4);
  A.wisch(t0 + P.atem, .3, .2, 2400, 500);
  A.wisch(t0 + P.feuer, P.glut + .4 - P.feuer, .6, 250, 1400);
  A.knarren(t0 + P.feuer, .9, .5, .6);
  A.aufprall(t0 + P.feuer, .5);
  for (let k = 0; k < 5; k++) A.ping(t0 + P.kerzen + k * .07, n(88 + k), .05, .5);
  [7.7, 7.85, 8.0].forEach(t => { A.kick(t0 + t, .4); for (let j = 0; j < 6; j++) A.klick(t0 + t + .1 + j * .05, .06, R(1800, 3600)); });
  A.anstieg(t0 + P.glut, P.hit - P.glut, .5);
  // Einschlag, Fanfare, dann "Happy Birthday" (gemeinfrei) auf Glocken mit
  // Akkorden darunter; Feuerwerk im Titel, das Pusten des Drachen
  A.aufprall(t0 + P.hit, 1.4); A.becken(t0 + P.hit, .5);
  A.stoss(t0 + P.hit, [n(48), n(55), n(60), n(64), n(67)], .16, 2.4);
  A.stoss(t0 + P.hit + .45, [n(53), n(60), n(65), n(69)], .12, .5);
  A.stoss(t0 + P.hit + .6, [n(55), n(62), n(67), n(71), n(74)], .14, 1.4);
  A.flaeche(t0 + P.hit, [n(48), n(60), n(64), n(67)], 7, .045, 2200, .8);
  A.wisch(t0 + P.landung - .5, .6, .25, 400, 1600);
  const b = .36;
  /** @type {Array<[number, number]>} */
  const lied = [[67, .75], [67, .25], [69, 1], [67, 1], [72, 1], [71, 2], [67, .75], [67, .25], [69, 1], [67, 1], [74, 1], [72, 2]];
  /** @type {Array<[number, number[]]>} Takt in Schlaegen, Akkord */
  const akk = [[0, [48, 55, 64]], [3, [43, 55, 62]], [6, [43, 53, 59]], [9, [48, 55, 64]]];
  const start = P.landung + .2;
  let z = start;
  lied.forEach(([m, d]) => { A.ping(t0 + z, n(m + 12), .1, d * b + .5); A.ping(t0 + z, n(m), .05, d * b + .3); z += d * b; });
  akk.forEach(([schlag, ms]) => A.flaeche(t0 + start + schlag * b, ms.map(n), 3 * b + .3, .03, 1600, .05));
  A.wisch(t0 + P.puste, .7, .3, 300, 1200);
  INTRO_DR_TITELBUM.forEach(([, , t]) => {
    A.wisch(t0 + t - .5, .45, .08, 700, 2400);
    A.kick(t0 + t, .45); A.becken(t0 + t, .12);
    for (let j = 0; j < 8; j++) A.klick(t0 + t + .15 + j * .06, .05, R(1600, 3800));
  });
}

const INTRO_FILME = {
  drache:    { name:'Drachenflug', html: introDracheHtml, takt: INTRO_DR, ton: introDracheTon, bday: true },
  geisterbahn: { name:'Geisterbahn', html: introGeisterbahnHtml, takt: INTRO_GB, ton: introGeisterbahnTon },
  arcade:    { name:'Arcade',    html: introArcadeHtml,    takt: {}, ton: introArcadeTon },
  primetime: { name:'Primetime', html: introPrimetimeHtml, takt: INTRO_PT, ton: introPrimetimeTon },
  regie:     { name:'Regie',     html: introRegieHtml,     takt: INTRO_RG, ton: introRegieTon },
  tresor:    { name:'Tresor',    html: introTresorHtml,    takt: INTRO_TR, ton: introTresorTon },
  outrun:    { name:'Outrun',    html: introOutrunHtml,    takt: INTRO_OR, ton: introOutrunTon },
};

/** Spielt ein Film-Intro. Der Rahmen (Klick zum Beenden, Ausblenden,
 *  GM-Fernsteuerung über #kg-overlay) ist derselbe wie bei den Bühnen.
 *  @param {string} key
 *  @param {() => void} [onDone] */
function playFilmIntro(key, onDone){
  const film = INTRO_FILME[key];
  if (!film){ if (onDone) onDone(); return; }
  const overlay = document.createElement('div');
  overlay.id = 'kg-overlay';
  overlay.className = 'film';
  // Fuer die 3D-Kulisse am Beamer (mainscreen/introwelt.js): welches Intro, welche Zeiten.
  overlay.dataset.film = key;
  overlay.dataset.takt = JSON.stringify(film.takt);
  overlay.innerHTML = film.html(introTexte);
  runKgIntro(overlay, onDone);
  if (SFX.enabled){
    const t0 = INTRO_TON.neu();
    if (t0 >= 0) film.ton(t0, INTRO_TON);
  }
  // runKgIntro hat seinen Klick-Haken zuerst angemeldet: steht hier schon
  // .leaving, wird das Intro gerade beendet - dann den Ton mitnehmen.
  overlay.addEventListener('click', () => { if (overlay.classList.contains('leaving')) INTRO_TON.ausblenden(); });
}

/* ── Editor ─────────────────────────────────────────────────────────────── */

/* Der Intro-Editor ist von jedem Setup-Screen aus erreichbar - der
   Bedienblock #intro-pick wandert ja mit. "Zurueck" zeigte trotzdem fest auf
   den Family-Feud-Screen: wer das Intro aus Jeopardy heraus bearbeitete, kam
   danach bei Family Feud heraus und haette im schlimmsten Fall die falsche
   Show gestartet. Deshalb wird gemerkt, woher der Aufruf kam. */
let introEditFrom = 'menu-screen';
function openIntroEditor(){
  const aktiv = document.querySelector('.screen.active');
  if (aktiv && aktiv.id && aktiv.id !== 'intro-edit-screen') introEditFrom = aktiv.id;
  showScreen('intro-edit-screen');
}
function closeIntroEditor(){
  showScreen(document.getElementById(introEditFrom) ? introEditFrom : 'menu-screen');
}

function renderIntroEditor(){
  // Ein Editor-Screen für beide Fälle: Stufen beim eigenen Intro, Texte bei
  // den Film-Intros. "+ Stufe" ergibt dort keinen Sinn.
  const film = introFilmKey();
  setHtml('intro-edit-title', film ? '<em>Texte</em> für die Film-Intros' : '<em>Eigenes Intro</em> bearbeiten');
  showEl('intro-add-btn', !film);
  if (film) return renderIntroTexteEditor();
  const slides = introData.slides || (introData.slides = []);
  const rows = slides.map((s, i) => `
    <div class="editor-card intro-card">
      <div class="panel-head">
        <span>Stufe ${i + 1}</span>
        <span class="panel-row" style="gap:5px;">
          <button class="btn btn-secondary btn-sm" title="nach oben" ${i === 0 ? 'disabled' : ''}
                  onclick="introMoveSlide(${i},-1)">↑</button>
          <button class="btn btn-secondary btn-sm" title="nach unten" ${i === slides.length - 1 ? 'disabled' : ''}
                  onclick="introMoveSlide(${i},1)">↓</button>
          <button class="btn btn-danger btn-sm" title="Stufe löschen"
                  onclick="introDelSlide(${i})">✕</button>
        </span>
      </div>
      <div class="intro-fields">
        <label>Kleine Zeile darüber
          <input type="text" value="${escAttr(s.lbl)}" placeholder="z.B. Heute Abend"
                 oninput="introSetField(${i},'lbl',this)"></label>
        <label>Große Zeile
          <input type="text" value="${escAttr(s.big)}" placeholder="z.B. GAMESHOW"
                 oninput="introSetField(${i},'big',this)"></label>
        <label>Große Zeile in Akzentfarbe
          <input type="text" value="${escAttr(s.pink)}" placeholder="z.B. NUMMER 1"
                 oninput="introSetField(${i},'pink',this)"></label>
        <label>Kleine Zeile darunter
          <input type="text" value="${escAttr(s.sub)}" placeholder="z.B. 25. September"
                 oninput="introSetField(${i},'sub',this)"></label>
        <label>Extra über dem Text
          <select onchange="introSetDeco(${i},this)">
            ${INTRO_DECOS.map(x => `<option value="${x.key}" ${s.deco === x.key ? 'selected' : ''}>${escapeHtml(x.name)}</option>`).join('')}
          </select></label>
      </div>
    </div>`).join('') || `<div class="pr-empty">Noch keine Stufe — „+ Stufe" legt die erste an.</div>`;

  setHtml('intro-editor-grid', `
    <div class="editor-card intro-card">
      <div class="panel-head"><span>Kopfzeile &amp; Takt</span></div>
      <div class="intro-fields">
        <label>Kopfzeile über der Bühne
          <input type="text" value="${escAttr(introData.header)}" placeholder="z.B. Die Große Keller Gameshow"
                 oninput="introSetHeader(this)"></label>
        <label>Sekunden je Stufe (${INTRO_MIN_SECONDS}–${INTRO_MAX_SECONDS})
          <input type="number" min="${INTRO_MIN_SECONDS}" max="${INTRO_MAX_SECONDS}" step="0.2"
                 value="${introSeconds()}" onchange="introSetSeconds(this)"></label>
        <label>Bühne
          <select onchange="introSetStage(this)">
            ${INTRO_STAGES.map(st => `<option value="${st.key}" ${introStage() === st.key ? 'selected' : ''}>${escapeHtml(st.name)}</option>`).join('')}
          </select></label>
        <label>Vorlage laden (ersetzt alle Stufen)
          <select onchange="introApplyPreset(this)">
            <option value="">Vorlage wählen …</option>
            ${Object.keys(INTRO_PRESETS).map(k => `<option value="${k}">${escapeHtml(INTRO_PRESETS[k].name)}</option>`).join('')}
          </select></label>
      </div>
      <div class="hint-line">${escapeHtml(introStageHint())} · Gesamtlänge: rund ${introTotalSeconds()} Sekunden.</div>
    </div>
    ${rows}`);
}

/* Die Texte der Film-Intros: ein Feld je Eintrag, dazu der Weg zurück zum
   Standard. Gilt für alle - wer zwei Film-Intros an zwei Abenden
   zeigt, tippt den Titel nur einmal. */
function renderIntroTexteEditor(){
  setHtml('intro-editor-grid', `
    <div class="editor-card intro-card">
      <div class="panel-head"><span>Texte</span>
        <button class="btn btn-secondary btn-sm" onclick="introTexteReset()">Standardtexte</button></div>
      <div class="intro-fields">
        ${INTRO_TEXT_FELDER.map(f => `<label>${escapeHtml(f.name)}
          <input type="text" maxlength="80" value="${escAttr(introTexte[f.key])}" placeholder="${escAttr(f.ph)}"
                 oninput="introSetText('${f.key}',this)"></label>`).join('')}
      </div>
      <div class="hint-line">Gilt für alle Film-Intros (Arcade, Primetime, Regie, Tresor, Outrun). Primetime und Outrun zeigen die Schlagzeile in bis zu drei Schlägen – Teile mit · trennen. Kurze Titel wirken am stärksten; lange werden kleiner gesetzt.</div>
    </div>`);
}
/* Beim Tippen nicht neu zeichnen, sonst springt der Cursor (wie introSetField). */
function introSetText(key, input){
  if (!INTRO_TEXT_FELDER.some(f => f.key === key)) return;
  introTexte[key] = String(input.value).slice(0, 80);
  introTexteSave();
}
function introTexteReset(){
  if (!confirm('Alle Texte auf den Standard zurücksetzen?')) return;
  introTexte = { ...INTRO_TEXTE_STANDARD };
  introTexteSave();
  renderIntroEditor();
}

/** Ungefähre Gesamtlänge, damit der Host nicht rechnen muss.
 *  @returns {number} */
function introTotalSeconds(){
  const n = (introData.slides || []).filter(introSlideHasContent).length;
  return n ? Math.round(0.3 + (n - 1) * introSeconds() + 2) : 0;
}

/** Der Satz unter der Auswahl - sagt, wie die gewaehlte Buehne aussieht.
 *  @returns {string} */
function introStageHint(){
  const st = INTRO_STAGES.find(x => x.key === introStage());
  return st ? st.hint : '';
}
function introSetHeader(input){ introData.header = input.value; introSave(); }
function introSetStage(sel){
  introData.stage = sel.value;
  introSave();
  renderIntroEditor();
}
function introSetSeconds(input){
  introData.seconds = Number(input.value);
  introSave();
  renderIntroEditor();
}
/* Beim Tippen NICHT neu zeichnen - sonst springt der Cursor ans Ende. Nur die
   Gesamtlänge braucht ein Update, und die steht in einer eigenen Zeile. */
function introSetField(i, key, input){
  if (!introData.slides[i]) return;
  introData.slides[i][key] = input.value;
  introSave();
}
/* Ein Extra ändert die Gesamtlänge nicht und hat kein Textfeld, in dem der
   Cursor springen könnte - trotzdem nicht neu zeichnen, es gibt nichts dazu. */
function introSetDeco(i, sel){
  if (!introData.slides[i]) return;
  introData.slides[i].deco = INTRO_DECOS.some(x => x.key === sel.value) ? sel.value : '';
  introSave();
}
/* Eine Vorlage ersetzt den ganzen Stand. Nachfragen nur, wenn es etwas zu
   verlieren gibt. introClean bringt die Vorlage in dieselbe Form wie eine
   Importdatei - eine Quelle für die Form, nicht zwei. */
function introApplyPreset(sel){
  const p = INTRO_PRESETS[sel.value];
  if (!p) return;
  const hatText = (introData.slides || []).some(introSlideHasContent);
  if (hatText && !confirm('Alle Stufen durch die Vorlage „' + p.name + '“ ersetzen?')){
    sel.value = '';
    return;
  }
  introData = introClean(p.daten());
  introSave();
  renderIntroEditor();
}
function introAddSlide(){
  if ((introData.slides || []).length >= INTRO_MAX_SLIDES){
    alert('Mehr als ' + INTRO_MAX_SLIDES + ' Stufen werden zu lang — das Publikum wartet.');
    return;
  }
  introData.slides.push(introStufe('', '', '', ''));
  introSave();
  renderIntroEditor();
}
function introDelSlide(i){
  const s = introData.slides[i];
  if (!s) return;
  const hatText = !!(s.lbl || s.big || s.pink || s.sub);
  if (hatText && !confirm('Stufe ' + (i + 1) + ' löschen?')) return;
  introData.slides.splice(i, 1);
  introSave();
  renderIntroEditor();
}
function introMoveSlide(i, dir){
  const j = i + dir;
  const s = introData.slides;
  if (!s[i] || !s[j]) return;
  [s[i], s[j]] = [s[j], s[i]];
  introSave();
  renderIntroEditor();
}

/* Exportiert, was der Editor gerade zeigt: Stufen oder Texte. */
function exportIntro(){
  if (introFilmKey()) downloadJSON(introTexte, 'intro-texte.json');
  else downloadJSON(introData, 'intro.json');
}
/* Wie importTp: ueber readJsonFile, damit BOM, Fehlermeldung und die
   Erfolgsmeldung (fuer das Spieldaten-Depot im Turnier) dieselben sind.
   Nimmt beide Sorten Datei an - erkannt an der Form, nicht am Namen. */
function importIntro(e){
  readJsonFile(e, d => {
    if (d && Array.isArray(d.slides)){
      introData = introClean(d);
      introSave();
    } else if (d && typeof d === 'object' && INTRO_TEXT_FELDER.some(f => typeof d[f.key] === 'string')){
      introTexte = introTexteClean(d);
      introTexteSave();
    } else {
      throw new Error('Die Datei enthält weder Stufen noch Intro-Texte');
    }
    renderIntroEditor();
  });
}


/* ── Auswahl auf allen Setup-Screens ────────────────────────────────────────
   Der Bedienblock steht genau einmal im Dokument (#intro-pick) und wird beim
   Screenwechsel in den Platzhalter des offenen Setup-Screens verschoben.

   Warum nicht acht Kopien: dann gaebe es acht Mal dieselben IDs. Ein
   getElementById traefe immer nur die erste, und was der Host auf dem einen
   Screen einstellt, stuende auf dem naechsten nicht drin. Ein verschobener
   Block hat dagegen von sich aus ueberall denselben Stand. */
const INTRO_SLOTS = {
  'setup-screen':          'feud-intro-slot',
  'jeopardy-setup-screen': 'jeopardy-intro-slot',
  'wwm-setup-screen':      'wwm-intro-slot',
  'wwds-setup-screen':     'wwds-intro-slot',
  'ddf-setup-screen':      'ddf-intro-slot',
  'pih-setup-screen':      'pih-intro-slot',
  'tp-setup-screen':       'tp-intro-slot',
  'jury-setup-screen':     'jury-intro-slot',
  'tournament-screen':     'tournament-intro-slot',
};

/** Schiebt den Bedienblock in den Screen, der gerade geoeffnet wird.
 *  @param {string} screenId */
function moveIntroPickerTo(screenId){
  const slotId = INTRO_SLOTS[screenId];
  if (!slotId) return;
  const slot = document.getElementById(slotId);
  const pick = document.getElementById('intro-pick');
  if (!slot || !pick) return;
  if (pick.parentElement !== slot) slot.appendChild(pick);  // appendChild verschiebt
  toggleIntroPicker();
}

/* Auswahl nur zeigen, wenn ein Intro laeuft; Namensfeld nur beim Geburtstag,
   Bearbeiten-Knopf nur beim eigenen Intro - bei den festen gibt es nichts zu
   bearbeiten. Stand frueher in feud.js, gilt jetzt fuer alle acht Shows. */
function toggleIntroPicker(){
  const on = fieldChecked('enable-gameshow-intro');
  showEl('intro-picker', on);
  const variant = fieldVal('intro-variant');
  // Drachenflug nimmt den Namen aus dem Geburtstagsfeld, nicht aus den Film-Texten.
  const bday = variant === 'bday' || !!(INTRO_FILME[variant] && INTRO_FILME[variant].bday);
  showEl('bday-name', on && bday);
  showEl('bday-name-label', on && bday);
  showEl('intro-edit-btn', on && (variant === 'custom' || (!!INTRO_FILME[variant] && !bday)));
  introSaveChoice();
}

/** Schluessel der Kulisse zum gewaehlten Intro: Film oder eine der drei Buehnen. */
function introKulisse(){
  const v = fieldVal('intro-variant');
  return INTRO_FILME[v] ? v : v === 'bday' ? 'geburtstag' : v === 'custom' ? introStage() : 'buehne';
}

/** @param {boolean} an */
function introVorab(an){
  const k = an ? introKulisse() : '', d = document.body.dataset;
  // Die Buehnen haben je Text einen anderen Takt; vorab reicht der Standard, der Rest kommt beim Start.
  d.introTakt = !k ? '' : JSON.stringify(INTRO_FILME[k] ? INTRO_FILME[k].takt : { dur: fieldVal('intro-variant') === 'custom' ? introSeconds() : INTRO_PRESETS.keller.daten().seconds });
  d.intro = k;
}

/* Die Auswahl ueberlebt das Neuladen. Ohne das muesste der Host sie vor jeder
   Show neu setzen - und bei einem Neuladen mitten im Abend waere sie weg. */
function introSaveChoice(){
  // Der Beamer uebersetzt die 3D-Kulisse schon jetzt (mainscreen/introwelt.js), nicht erst beim Start.
  introVorab(fieldChecked('enable-gameshow-intro'));
  storeSetJson('introChoice', {
    on: fieldChecked('enable-gameshow-intro'),
    variant: fieldVal('intro-variant') || 'keller',
  });
}
function introLoadChoice(){
  const c = storeGetJson('introChoice', null);
  if (!c) return;
  const box = fieldEl('enable-gameshow-intro');
  if (box) box.checked = !!c.on;
  fieldSet('intro-variant', c.variant || 'keller');
  introVorab(!!c.on);
}

/** Spielt das eingestellte Intro und ruft danach onDone. Ist keins gewaehlt,
 *  geht es ohne Umweg weiter - jede Show ruft das an der Stelle auf, an der
 *  sie sonst direkt ihren Bildschirm gezeigt haette.
 *  @param {() => void} onDone */
function runIntroThen(onDone){
  if (!fieldChecked('enable-gameshow-intro')) return onDone();
  const variant = fieldVal('intro-variant');
  if (variant === 'bday')        showBirthdayIntro(onDone);
  else if (variant === 'custom') showCustomIntro(onDone);
  else if (variant === 'tag2')   showGameshowIntroTag2(onDone);
  else if (INTRO_FILME[variant]) playFilmIntro(variant, onDone);
  else                           showGameshowIntro(onDone);
}

introLoad();
introTexteLoad();
introLoadChoice();
