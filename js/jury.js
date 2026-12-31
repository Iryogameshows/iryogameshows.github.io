// @ts-check
/* ═══ DIE JURY SPINNT ═══════════════════════════════════════════════════════
   Drei Handpuppen sitzen im Kasperletheater zu Gericht. Alle tippen zum selben
   Thema einen Satz ins Handy, jede Puppe vergibt 0 bis 3 Punkte - nach einer
   geheimen, bescheuerten Regel ("hasst das E", "will genau sieben Woerter").
   Die Regeln bleiben mehrere Runden gleich: wer sie durchschaut, schreibt
   immer absurdere Texte und verraet sie damit den anderen.

   Warum so:
   - Die Regeln sind Funktionen, kein Urteil des Hosts. Der Code wertet, also
     gibt es am Tisch nichts zu verhandeln - und es braucht kein Netz und keine KI.
   - Jede Regel gibt 0-3 statt ja/nein. Aus "2 statt 3" laesst sich etwas
     schliessen, aus "falsch" nicht.
   - Die Publikumsstimme (lustigster Text) steht dagegen: ohne sie waere
     Buchstabensalat, der die Regeln bedient, die beste Strategie.
   - Entlarven bringt frueh viel und spaet wenig, falsch kostet. Geraten ist
     bei sechs Moeglichkeiten im Schnitt ein Verlust.
   - Eigener Kanal buzzer/jury, nicht buzzer/estimate: die Handys brauchen hier
     das Protokoll der bisherigen Urteile und eine zweite Eingabeart (Auswahl).
   - Der Entwurf wird beim Tippen mitgeschickt (fertig:false). Schliesst der
     Host, waehrend jemand noch schreibt, zaehlt das Geschriebene.

   Das Publikum sieht die Buehne in 3D: der Beamer spielt sie selbst (mainscreen/jury.js),
   gesteuert vom Spielstand in data-spiel an #jury-buehne. Die CSS-Buehne hier zeigt das
   Hauptfenster, und sie ist der Rueckfall, wenn der Rechner kein 3D schafft.

   Alles Bewegte darin ist CSS (BAUPLAN 4.8), getaktet ueber --n je Platz. Das Geruest
   der Buehne bleibt in jeder Phase dasselbe, damit der Spiegel nur Klassen und
   Texte tauscht und kein Vorhang neu aufgeht.
   ════════════════════════════════════════════════════════════════════════ */

const JURY_MAX_TEXT = 140;
const JURY_OPTIONEN = 6;       // Antworten zur Auswahl beim Entlarven
const JURY_STIMME = 2;         // Punkte je Stimme fuer den lustigsten Text
const JURY_FEHLTIPP = -2;
const JURY_FINALRUNDEN = 2;    // zwei Saetze: der erste zum Tasten, der letzte zaehlt doppelt
const JURY_FINALTHEMEN = [
  'Dein letztes Wort an die Jury.', 'Warum hast ausgerechnet du den Sieg verdient?', 'Eine Entschuldigung an alle drei Puppen.', 'Was steht morgen über diesen Abend in der Zeitung?',
  'Besteche die Jury in einem Satz.', 'Was machst du als Erstes, wenn du gewinnst?', 'Ein Geständnis, das du besser für dich behalten hättest.', 'Verabschiede dich, als kämst du nie wieder.',
  'Was findet die Polizei morgen in diesem Keller?', 'Deine Siegerrede, bevor du gewonnen hast.',
];
/** Puppen, die es in 3D gibt (tools/jury3d/szene.mjs). Nur sie werden besetzt; die
 *  uebrigen fuenf Figuren kommen dazu, sobald sie gebaut sind. */
const JURY_IN_3D = ['kroko', 'oma', 'koenig'];

/** @typedef {{uid:string,label:string,name:string,avatar:any,color:any,key:string|null,score:number}} JurySpieler */
/** @typedef {{figur:string,regel:string,optionen:string[]}} Juror */
/** @typedef {{uid:string,text:string,noten:number[]|null,weg:boolean}} JuryText */
/** @typedef {{id:string,gruppe:string,kurz:string,lang:string,note:(t:string)=>number,wie?:string[]}} JuryRegel */

let juryData = {
  themen: [
    'Warum kommst du schon wieder zu spät?',
    'Was steht auf deinem Grabstein?',
    'Erkläre einem Außerirdischen, was ein Montag ist.',
    'Der schlechteste Satz für ein erstes Date.',
    'Warum hast du die Hausaufgaben nicht?',
    'Eine Durchsage, die niemand im Flugzeug hören will.',
    'Was flüstert dein Kühlschrank nachts?',
    'Der schlechteste Werbespruch für Zahnpasta.',
    'Womit entschuldigt sich ein Vampir beim Zahnarzt?',
    'Was sollte man nie zu einem Polizisten sagen?',
    'Eine Bewertung mit einem Stern für die Sonne.',
    'Der erste Satz deiner Autobiografie.',
    'Warum gehört der letzte Keks dir?',
    'Was denkt eine Taube auf dem Bahnhof?',
    'Ein Zettel im Treppenhaus, der alles schlimmer macht.',
    'Was hat der Hund wirklich gefressen?',
    'Die neue Regel, die ab morgen in ganz Deutschland gilt.',
    'Was ruft man, wenn man vom Zehner springt?',
    'Kündige deinen Job in einem Satz.',
    'Was steht in der Flaschenpost?',
    'Warum ist der Rasen des Nachbarn explodiert?',
    'Ein Trinkspruch, nach dem keiner mehr trinkt.',
    'Was sagt dein Navi, wenn es beleidigt ist?',
    'Der wahre Grund, warum die Dinosaurier weg sind.',
    'Ein Kompliment, das keines ist.',
    'Was verkaufst du an der Haustür?',
    'Die Wettervorhersage für den Weltuntergang.',
    'Womit lockst du ein Monster unter dem Bett hervor?',
    'Ein Rezept, das verboten gehört.',
    'Was steht im Kleingedruckten vom Leben?',
  ],
};

/** @type {any} */
let juryState = {
  active:false,
  players:[], order:[], themaPos:0,
  runden:3, juryAnzahl:1, roundTime:90,
  /* jury → thema → schreiben → text (je Text erst ohne, dann mit Urteil)
     → stimmen → stand → naechste Runde … → entlarvung → naechste Jury … → done */
  phase:'jury',
  juryNr:0, runde:0,
  /** @type {Juror[]} */ jury:[],
  /** @type {JuryText[]} */ texte:[],
  textIdx:0, urteil:false,
  round:0, eingaben:{}, hostTexte:{},
  verlauf:[], tipps:{}, stand:[], enthuellt:0, benutzt:[],
  /* finale → thema → schreiben → … → entlarvung → ehrung → highlight (je Karte) → done */
  mitFinale:true, finale:false, finalThemen:[],
  /** @type {{nr:number,titel:string,unter:string,text:string,dauer:number,key:string}|null} */ ansage:null,
  archiv:[], spur:{}, highlights:[], hl:0,
  zeitEnde:0, timerInt:null, timeUp:false, bericht:'',
};

/* ── Die geheimen Regeln stehen in js/jury-regeln.js ───────────────────── */

/** @param {string} id @returns {JuryRegel} */
function juryRegel(id){ return JURY_REGELN.find(r => r.id === id) || JURY_REGELN[0]; }
/** @param {string} a @param {string} b */
function juryAehnlich(a, b){ return (juryRegel(a).wie || []).includes(b) || (juryRegel(b).wie || []).includes(a); }

/* ── Die Puppen ────────────────────────────────────────────────────────────
   Alle Koepfe haben Augen, Brauen und Mund an derselben Stelle - so passt jede
   Miene auf jede Figur. Aussehen verraet nie die Regel: wer Oma Gerda einmal
   als "hat immer Hunger" kannte, haette sonst im naechsten Spiel einen Vorteil. */
/** @type {Record<string,{name:string,emoji:string,gruss:string,haut:string,stoff:string,hinten:string,vorn:string}>} */
const JURY_FIGUREN = {
  kroko: { name:'Richter Kroko', emoji:'🐊', gruss:'Ruhe im Saal. Ich habe Hunger.', haut:'#6FA84B', stoff:'#232136',
    hinten:'<path d="M52 88C36 66 46 30 74 25c16-14 40-12 52 1 28 6 38 40 22 63z" fill="#EFEBDD"/><g fill="#D8D2BE"><circle cx="50" cy="66" r="12"/><circle cx="46" cy="88" r="12"/><circle cx="151" cy="65" r="12"/><circle cx="154" cy="87" r="12"/></g>',
    vorn:'<path d="M58 78c-4-20 10-30 22-28 9 2 14 8 20 8s11-7 21-8c12-1 25 9 21 29z" fill="#6FA84B"/><circle cx="79" cy="80" r="15" fill="#F4F1E6"/><circle cx="121" cy="80" r="15" fill="#F4F1E6"/><path d="M34 128l6 15 7-12 8 16 8-13 8 17 8-14 8 16 8-15 8 15 8-16 8 14 8-17 8 13 8-16 7 12 6-15z" fill="#F4F1E6"/><path d="M30 117c-2-17 26-23 45-23 9 0 15 4 25 4s17-5 26-4c20 1 45 7 44 24-1 15-31 21-70 21-40 0-69-7-70-22z" fill="#8CC063"/><ellipse cx="48" cy="104" rx="5" ry="3.4" fill="#2F4A1E"/><ellipse cx="152" cy="105" rx="5" ry="3.4" fill="#2F4A1E"/><path d="M82 140l18 12 18-12 5 22-23-9-24 9z" fill="#F4F1E6"/>' },
  teufel: { name:'Teufel a. D.', emoji:'😈', gruss:'Ich war früher mal schlimmer.', haut:'#D0402F', stoff:'#1D1A22',
    hinten:'<path d="M66 50C50 44 42 26 48 8c8 14 20 22 36 26zM135 49c15-6 23-24 17-41-8 13-20 21-35 26z" fill="#F0D79A"/>',
    vorn:'<path d="M78 34c10-14 34-14 46 0-8-1-14 3-22 14-7-11-15-14-24-14z" fill="#1D1A22"/><path d="M92 126c6 4 11 4 17 0-1 12-5 19-9 23-4-5-8-12-8-23z" fill="#1D1A22"/><path d="M80 146l20 10 21-11-4 18-17-7-16 8z" fill="#E9C25A"/>' },
  oma: { name:'Oma Gerda', emoji:'👵', gruss:'Setz dich gerade hin, Kind.', haut:'#F0C39B', stoff:'#7D4E9E',
    hinten:'<circle cx="101" cy="22" r="17" fill="#C9C7CE"/><path d="M53 90C44 52 66 31 101 31c33 0 55 22 47 60z" fill="#DAD8DF"/>',
    vorn:'<path d="M57 66c10-20 30-26 43-26 16 0 34 7 43 27-16-9-28-13-43-13-16 0-29 4-43 12z" fill="#DAD8DF"/><g fill="none" stroke="#3B2A44" stroke-width="3.5"><circle cx="79" cy="81" r="16"/><circle cx="121" cy="81" r="16"/><path d="M95 79c3-3 7-3 10 0"/></g><circle cx="72" cy="105" r="7" fill="#E58E83" opacity=".6"/><circle cx="129" cy="105" r="7" fill="#E58E83" opacity=".6"/><g fill="#F3E3FF"><circle cx="82" cy="172" r="4"/><circle cx="112" cy="186" r="4"/><circle cx="88" cy="208" r="4"/><circle cx="118" cy="219" r="4"/><circle cx="106" cy="160" r="3"/></g>' },
  raeuber: { name:'Räuber Schorsch', emoji:'🥷', gruss:'Geld oder Pointe!', haut:'#D9A06B', stoff:'#4B5A34',
    hinten:'<path d="M56 100c-9-23-7-41 3-51h83c10 13 11 32 1 52z" fill="#2B211B"/>',
    vorn:'<path d="M57 98c5 9 13 6 20 1 8-5 37-6 46 0 7 5 15 8 20-2 5 30-14 45-43 45-28 0-48-15-43-44z" fill="#2B211B"/><path d="M34 60c18-9 34-9 41-14 0-20 10-33 27-33 18 0 27 14 27 33 10 5 25 4 38 13-23 11-110 13-133 1z" fill="#54402E"/><path d="M75 47c17 7 37 7 54-1l1 9c-18 8-39 8-56 1z" fill="#B8382C"/>' },
  wacht: { name:'Wachtmeister Knödel', emoji:'👮', gruss:'Das wird alles notiert.', haut:'#F2B98F', stoff:'#2C4F8C',
    hinten:'',
    vorn:'<path d="M53 66C50 32 74 20 100 20s51 12 47 46c-30 7-63 8-94 0z" fill="#23407A"/><path d="M95 21l5-20 6 20z" fill="#E9C25A"/><path d="M46 69c33-9 75-9 108-1 1 5-2 8-6 8-31-6-66-6-96 1-5-1-7-4-6-8z" fill="#17294F"/><path d="M100 34l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#E9C25A"/><path d="M100 100c10-9 30-7 37 6-11 5-26 5-37-1-10 6-26 6-37 0 7-13 27-14 37-5z" fill="#8A5A2B"/><g fill="#E9C25A"><circle cx="100" cy="164" r="4"/><circle cx="101" cy="186" r="4"/><circle cx="100" cy="208" r="4"/></g>' },
  koenig: { name:'König Kurt', emoji:'🤴', gruss:'Wir sind nicht amüsiert. Noch nicht.', haut:'#F0BE96', stoff:'#A8293A',
    hinten:'<path d="M54 95c-6-22-4-36 4-45h84c9 11 10 26 2 46z" fill="#F1EEE4"/>',
    vorn:'<path d="M57 100c8 6 14 2 21-1 9-4 35-4 44 0 7 3 13 6 21 0 3 34-22 50-43 58-22-9-46-24-43-57z" fill="#F1EEE4"/><path d="M58 54L50 16l22 17L86 8l15 23L117 7l12 26 22-16-9 38c-28 7-57 7-84-1z" fill="#EFBE3C"/><circle cx="78" cy="45" r="4" fill="#C2303F"/><circle cx="101" cy="46" r="5" fill="#3A7BC8"/><circle cx="123" cy="44" r="4" fill="#C2303F"/><path d="M66 168c20 9 49 9 69-1l4 15c-25 10-53 10-77 1z" fill="#F1EEE4"/><g fill="#26202B"><path d="M80 173l3 8 3-7zM100 175l3 8 3-8zM120 172l2 8 4-8z"/></g>' },
  hexe: { name:'Hexe Hilde', emoji:'🧙‍♀️', gruss:'Hihihi. Schlecht. Weiter.', haut:'#B9C77A', stoff:'#3B2559',
    hinten:'<path d="M50 135c-12-30-10-64 5-80h91c14 20 16 52 5 82-8-4-12-14-13-30l-75-2c-1 16-5 27-13 30z" fill="#E0762B"/>',
    vorn:'<path d="M28 60c22-10 38-12 48-14C82 26 92 8 124 0c-9 12-7 26 3 45 14 3 32 6 46 16-38 11-106 12-145-1z" fill="#2A1840"/><path d="M75 46c17 6 35 6 52-1l3 9c-19 7-39 7-57 1z" fill="#7BD14A"/><path d="M97 84c9 3 17 12 18 20-6 3-15 1-20-4z" fill="#A3B263"/><circle cx="110" cy="99" r="2.6" fill="#5C6A2E"/>' },
  geist: { name:'Das Betttuch', emoji:'👻', gruss:'Buh. Ich meine: guten Abend.', haut:'#ECEAF4', stoff:'#ECEAF4',
    hinten:'<path d="M60 240C40 190 42 118 48 82 52 44 74 24 101 25c29 0 49 22 52 57 5 40 6 110-12 158z" fill="#DAD7E8"/>',
    vorn:'<path d="M70 168c-4 22-3 48 1 72M101 172c3 24 1 46-2 68M130 166c5 20 4 50-2 74" fill="none" stroke="#B9B4D0" stroke-width="3" stroke-linecap="round"/><path d="M64 57l9 5M69 51l8 7" stroke="#B9B4D0" stroke-width="3" stroke-linecap="round"/>' },
};
const JURY_SPRUECHE = [
  ['PFUI!', 'Raus damit!', 'Nein. Einfach nein.', 'Mein Auge!', 'Abführen!', 'Das tat weh.'],
  ['Hm.', 'Na ja …', 'Geht so.', 'Müde.', 'Ein Mitleidspunkt.', 'Knapp daneben.'],
  ['Oho!', 'Nicht übel.', 'Mehr davon!', 'Fast perfekt.', 'Das gefällt mir.', 'Interessant …'],
  ['GENIAL!', 'JAAA!', 'Ich weine!', 'Rahmt das ein!', 'Endlich!', 'Heiratet mich!'],
];

/** Miene. null = neutral. @param {number|null} n */
function juryMiene(n){
  const br = 'fill="none" stroke="#1C1420" stroke-width="6" stroke-linecap="round"';
  const knopf = (/** @type {number} */ x, /** @type {number} */ r) =>
    `<circle cx="${x}" cy="81" r="${r}" fill="#1C1420"/><circle cx="${x - 2.5}" cy="79" r="1.8" fill="#EDE6D6"/><circle cx="${x + 3}" cy="83" r="1.8" fill="#EDE6D6"/>`;
  if (n === 0) return `${knopf(79, 7)}${knopf(121, 7)}<path d="M64 58l27 13M137 57l-28 14" ${br}/>
    <path d="M76 124c3-19 45-20 49 1-15-7-33-7-49-1z" fill="#3A0E16" stroke="#1C1420" stroke-width="4" stroke-linejoin="round"/><path d="M84 114l5 6 5-8 6 7 6-8 5 8 5-6" fill="none" stroke="#F6F1E2" stroke-width="3"/>`;
  if (n === 1) return `${knopf(79, 8)}${knopf(121, 8)}<path d="M66 66l24 1M110 57c8-6 18-5 25 1" ${br}/>
    <path d="M80 117c7-6 12 5 20 0s13-5 21 1" ${br} stroke-width="5"/>`;
  if (n === 2) return `${knopf(79, 9)}${knopf(121, 9)}<path d="M66 63c8-7 17-7 24-2M111 61c7-5 16-5 24 2" ${br}/>
    <path d="M77 111c11 14 36 14 47-1" ${br}/>`;
  if (n === 3) return `<path d="M79 65l5 10 11 1-8 8 2 11-10-5-10 5 2-11-8-8 11-1zM121 65l5 10 11 1-8 8 2 11-10-5-10 5 2-11-8-8 11-1z" fill="#FFD23F" stroke="#1C1420" stroke-width="3" stroke-linejoin="round"/>
    <path d="M64 53c8-9 19-9 26-3M110 50c8-6 19-6 27 3" ${br}/>
    <path d="M70 106c20 5 41 5 60-1-2 21-15 31-30 31-16 0-28-10-30-30z" fill="#3A0E16" stroke="#1C1420" stroke-width="4" stroke-linejoin="round"/><path d="M86 126c8-7 21-7 28 0-8 8-20 9-28 0z" fill="#E2575B"/>`;
  return `${knopf(79, 8)}${knopf(121, 8)}<path d="M67 63c7-4 15-4 22-1M112 62c7-3 15-3 22 1" ${br}/><path d="M86 116c9 3 19 3 28-1" ${br} stroke-width="5"/>`;
}
/** @param {string} key @param {number|null} note */
function juryPuppeSvg(key, note){
  const f = JURY_FIGUREN[key] || JURY_FIGUREN.oma;
  const naht = 'fill="none" stroke="#000" stroke-opacity=".34" stroke-width="2.4" stroke-dasharray="7 5 5 4 8 5" stroke-linecap="round"';
  const arm = (/** @type {string} */ cls, /** @type {string} */ d, /** @type {number} */ hx) =>
    `<g class="${cls}"><path d="${d}" fill="${f.stoff}"/><circle cx="${hx}" cy="147" r="14" fill="${f.haut}"/><path d="M${hx - 6} 141c4-3 9-3 12 1" ${naht}/></g>`;
  return `<svg viewBox="0 0 200 240" aria-hidden="true">
    <g class="jp-koerper"><path d="M59 240c-4-37 3-78 23-101l36 1c21 24 26 62 22 100z" fill="${f.stoff}"/><path d="M69 236c-2-31 4-62 18-86M131 236c1-32-4-61-18-85" ${naht}/></g>
    ${arm('jp-arm-l', 'M80 158C62 150 46 144 32 135l-7 22c14 12 31 20 49 27z', 27)}
    ${arm('jp-arm-r', 'M120 158c18-7 34-14 48-23l8 22c-15 12-31 20-50 27z', 173)}
    <g class="jp-kopf">${key === 'geist' ? '' : f.hinten}<path d="M54 82c0-31 20-46 47-46 28 0 46 17 46 47-1 34-18 59-47 59-28 0-46-25-46-60z" fill="${f.haut}"/><path d="M62 108c6 17 18 28 38 28 19 0 32-11 38-29" ${naht}/>${f.vorn}
      <g class="jp-neutral">${juryMiene(null)}</g><g class="jp-laune">${note === null ? '' : juryMiene(note)}</g></g></svg>`;
}
/** Die nackte Hand, die uebrig bleibt, wenn die Puppe weg ist. */
const JURY_HAND = `<svg viewBox="0 0 200 240" aria-hidden="true"><path d="M70 240c-1-26-3-46-9-66-9-13-24-26-31-42-3-9 8-15 15-8l24 24-9-78c-1-13 17-15 20-2l11 53 1-72c0-14 20-14 21 0l3 71 13-57c3-12 20-9 18 4l-11 62 15-31c6-11 21-4 17 7-8 27-17 47-27 66-5 20-5 43-4 69z" fill="#E8B48C" stroke="#7B4A2E" stroke-width="4" stroke-linejoin="round"/><path d="M82 172c14-8 34-8 47 1M88 190c10-4 22-4 31 1" fill="none" stroke="#7B4A2E" stroke-width="3" stroke-linecap="round" opacity=".55"/></svg>`;

/* ── Start und Ende ────────────────────────────────────────────────────── */

const juryUndoStack = makeUndo(() => juryState, ['timerInt'], () => {
  juryStimmeAus(); juryState.ansage = null;
  juryStopTimer();   // zurueck ins Schreiben: ohne Uhr, „Zeit neu“ startet sie wieder
  juryState.active = true;
  juryKanalAbgleich();
  juryRender();
});
function juryUndo(){ if (juryState.phase !== 'done' && juryUndoStack.undo()) SFX.tick(); }

function startJury(){
  const people = rosterContestants('jury');
  if (people.length < 2) { alert('Mindestens zwei Teilnehmer — per QR beitreten lassen oder Gäste eintragen. Richtig gut wird es ab vier.'); return; }
  const themen = juryData.themen.filter(t => String(t || '').trim());
  if (!themen.length) { alert('Ohne Themen geht es nicht — im Editor mindestens eines anlegen.'); return; }
  openBoardPopout();
  const zahl = (/** @type {string} */ id, /** @type {number} */ dflt, /** @type {number} */ min, /** @type {number} */ max) => {
    const v = parseInt(fieldVal(id), 10);
    return Math.max(min, Math.min(max, isFinite(v) ? v : dflt));
  };
  juryState = {
    active:true,
    players: people.map((p, i) => ({
      uid: p.key || ('guest:' + i), label: rosterLabelFor(people, i),
      name:p.name, avatar:p.avatar, color:p.color, key:p.key, score:0,
    })),
    order: shuffled(themen), themaPos:0,
    runden: zahl('jury-rounds', 3, 1, 5), juryAnzahl: zahl('jury-count', 1, 1, 3), roundTime: zahl('jury-time', 90, 0, 600),
    phase:'jury', juryNr:0, runde:0, jury:[], texte:[], textIdx:0, urteil:false,
    round: juryState.round || 0, eingaben:{}, hostTexte:{},
    verlauf:[], tipps:{}, stand:[], enthuellt:0, benutzt:[],
    mitFinale: fieldVal('jury-finale') !== 'aus', finale:false, finalThemen: shuffled(JURY_FINALTHEMEN), ansage:null,
    archiv:[], spur:{}, highlights:[], hl:0,
    zeitEnde:0, timerInt:null, timeUp:false, bericht:'',
  };
  juryUndoStack.reset();
  juryNeueBesetzung();
  jurySaveSettings();
  juryIntroThenGame();
}

/** Drei Puppen, drei Regeln: Laenge, Buchstabe und dazu Inhalt oder Form. Puppen und Regeln
 *  der vorigen Jury kommen moeglichst nicht noch einmal. */
function juryNeueBesetzung(){
  const alt = juryState.benutzt;
  const zuletzt = (/** @type {string[]} */ l) => shuffled(l).sort((a, b) => Number(alt.includes(a)) - Number(alt.includes(b)));
  const figuren = JURY_IN_3D.length > 3 ? zuletzt(JURY_IN_3D).slice(0, 3) : JURY_IN_3D.slice();
  const gruppen = shuffled(['laenge', 'buchstabe', Math.random() < .6 ? 'inhalt' : 'form']);
  juryState.jury = figuren.map((figur, i) => {
    const regel = zuletzt(JURY_REGELN.filter(r => r.gruppe === gruppen[i]).map(r => r.id))[0];
    /* Keine zwei Antworten, die fast dasselbe werten: sonst waere der Verdacht Glueckssache. */
    const optionen = [regel];
    shuffled(JURY_REGELN.map(r => r.id)).forEach(id => { if (optionen.length < JURY_OPTIONEN && !optionen.some(o => o === id || juryAehnlich(o, id))) optionen.push(id); });
    return { figur, regel, optionen: shuffled(optionen) };
  });
  juryState.benutzt = alt.concat(figuren, juryState.jury.map((/** @type {Juror} */ j) => j.regel));
}

function juryQuit(){
  juryStopTimer();
  juryTonAus();
  juryKanalZu();
  juryState.active = false;
  showScreen('menu-screen');
}

/* ── Spielablauf ───────────────────────────────────────────────────────────
   Ein Knopf je Schritt, jeder mit eigener Phasenwache: ein Doppeltipp auf dem
   Gamepad darf nie zwei Schritte ausloesen (BAUPLAN 3.4). Deshalb KEIN
   gemeinsames "Weiter", das je nach Phase etwas anderes taete. */

/** @param {string} phase */
function juryPhase(phase){
  const s = juryState, vorher = s.phase;
  juryStimmeAus();
  s.phase = phase;
  s.ansage = phase === 'thema' ? juryAnsage(vorher) : phase === 'ehrung' ? juryAnsageBauen('ehrung', 0, '', '') : juryAnsageTafel();
  juryKanalAbgleich();
  juryRender();
  if (phase === 'finale') juryStimmeAn('finale'); else if (s.ansage) juryStimmeAn(s.ansage.key);
}

/* ── Ansagen zwischen den Runden ───────────────────────────────────────────
   Vor jedem Thema faellt ein Schild mit der Rundennummer, dazu spricht David. Die Datei
   liegt in vendor/stimme/ und wird in JURY_STIMMEN eingetragen, sie beginnt mit Sekunde 0.
   Leer = Untertitel. Das Finale erklaert eine eigene Szene (tools/jury3d/finaletext.mjs).
   Vor einer Tafel (Stand, Entlarvung, Highlight, Endstand) heisst leer: gar keine Ansage,
   dort steht schon genug zu lesen. */
/** @type {Record<string,string>} */
const JURY_STIMMEN = {
  runde1:'vendor/stimme/runde1.mp3?v=1',
  runde2:'vendor/stimme/runde2.mp3?v=1',
  runde3:'vendor/stimme/runde3.mp3?v=1',
  letzter:'vendor/stimme/letzter.mp3?v=1',
  finale:'vendor/stimme/finale.mp3?v=1',
  ehrung:'vendor/stimme/ehrung.mp3?v=1',
  ende:'vendor/stimme/ende.mp3?v=1',
  stand1:'vendor/stimme/stand1.mp3?v=1',
  stand2:'vendor/stimme/stand2.mp3?v=1',
  stand3:'vendor/stimme/stand3.mp3?v=1',
  stand4:'vendor/stimme/stand4.mp3?v=1',
  stand5:'vendor/stimme/stand5.mp3?v=1',
  aufloesung:'vendor/stimme/aufloesung.mp3?v=1',
  aufloesung2:'vendor/stimme/aufloesung2.mp3?v=1',
  hl_start:'vendor/stimme/hl_start.mp3?v=1',
  hl_pfui:'vendor/stimme/hl_pfui.mp3?v=1',
  hl_schluss:'vendor/stimme/hl_schluss.mp3?v=1',
  hl_holz:'vendor/stimme/hl_holz.mp3?v=1',
  hl_roman:'vendor/stimme/hl_roman.mp3?v=1',
  hl_nase:'vendor/stimme/hl_nase.mp3?v=1',
  hl_jury:'vendor/stimme/hl_jury.mp3?v=1',
  hl_herz:'vendor/stimme/hl_herz.mp3?v=1',
  hl_spitze:'vendor/stimme/hl_spitze.mp3?v=1',
  mikro:'vendor/stimme/mikro.mp3',
};
/** @type {Record<string,string>} */
const JURY_ANSAGEN = {
  runde1: 'Runde eins. Ihr wisst noch gar nichts. Also schreibt einfach los.',
  runde2: 'Und Runde zwei. Dieselben Puppen, dieselben Regeln, aber hoffentlich seid ihr jetzt schlauer.',
  runde3: 'Runde drei, und damit eure letzte Chance, die drei zu durchschauen.',
  stand1: 'Das war Runde eins. Irgendjemand führt, aber wer ist eigentlich egal. Der Rest hat Ausreden.',
  stand2: 'Runde zwei ist geschafft. Langsam solltet ihr was merken.',
  stand3: 'Drei Runden sind vorbei. Ab jetzt hilft eigentlich kein Raten mehr.',
  aufloesung: 'Jetzt wird ausgepackt. Was wollten die drei wirklich von euch hören?',
  stand4: 'Das war der Satz zum Antasten. Merkt euch gut, was ankam.',
  letzter: 'Der finale Satz. Jetzt zählt alles doppelt.',
  stand5: 'Handys weg. Das war euer letzter Satz.',
  aufloesung2: 'Noch einmal die Wahrheit. Was hat die Jury eigentlich heimlich geändert?',
  ehrung: 'Und die Siegerehrung. Bitte nicht weinen.',
  ende: 'Das war: Die Jury spinnt. Beschwerden bitte an Oma Gerda.',
};
/** @type {Record<string,AudioBuffer>} */
const juryStimmen = {};
/** Welche Ansage passt zur Phase? Die gezaehlten Runden gelten nur fuer den Normalfall: eine Jury,
 *  drei Runden. Das Finale hat immer zwei Saetze, Entlarvung und Ende stimmen fuer jeden Abend. */
function juryAnsageStimme(){
  const s = juryState, normal = s.juryAnzahl === 1 && s.runden === 3;
  if (s.phase === 'stand') return s.finale ? 'stand' + (4 + s.runde) : normal ? 'stand' + (s.runde + 1) : '';
  if (s.phase === 'entlarvung') return s.enthuellt ? '' : s.finale ? 'aufloesung2' : 'aufloesung';
  if (s.phase === 'highlight') return 'hl_' + ((s.highlights[s.hl] || {}).art || '');
  if (s.phase === 'done') return 'ende';
  if (s.phase !== 'thema') return '';
  if (s.finale) return s.runde ? 'letzter' : '';
  return normal ? 'runde' + (s.runde + 1) : '';
}
/** Ansage vor einer Tafel: nur mit Aufnahme, sonst bleibt alles wie ohne Sprecher. */
function juryAnsageTafel(){
  const key = juryAnsageStimme();
  return juryStimmen[key] ? juryAnsageBauen(key, juryState.runde + 1, '', '') : null;
}
/** Spricht David in dieser Phase? Dann bleiben laute Klaenge weg, die ihm ins Wort fielen. */
function juryMitStimme(){ const a = juryState.ansage; return !!(a && juryStimmen[a.key]); }
/** Wie viele Runden hat der Abend? Das Finale zaehlt als letzte mit. */
function juryRundenGesamt(){ const s = juryState; return s.juryAnzahl > 1 ? s.runden : s.runden + (s.mitFinale ? 1 : 0); }
/** @param {string} vorher Phase davor */
function juryAnsage(vorher){
  const s = juryState, key = juryAnsageStimme();
  if (vorher === 'thema' || (s.finale && !s.runde)) return null;   // anderes Thema, oder das Finale ist gerade erklaert
  return juryAnsageBauen(key, s.runde + 1, s.finale ? 'Letzter Satz' : 'Runde ' + (s.runde + 1), s.finale ? 'zählt doppelt' : 'von ' + juryRundenGesamt());
}
/** @param {string} key @param {number} nr @param {string} titel @param {string} unter */
function juryAnsageBauen(key, nr, titel, unter){
  const da = juryStimmen[key], text = JURY_ANSAGEN[key] || '';
  return { key, nr, titel, unter, text: da ? '' : text, dauer: da ? da.duration + .3 : text ? 1.5 + text.length * .062 : 2.4 };
}
/** Lautstaerke einer Aufnahme je 1/50 s, 0 bis 1: danach bewegt die Puppe am Beamer den Mund.
 *  @type {Record<string,{rate:number,werte:number[]}>} */
const juryHuellen = {};
/** @param {string} key */
function juryStimmhuelle(key){
  const b = key === 'intro' ? juryStimmeDa : juryStimmen[key];
  if (!b) return null;
  if (!juryHuellen[key]){
    const d = b.getChannelData(0), n = Math.round(b.sampleRate / 50), w = [];
    for (let i = 0; i + n <= d.length; i += n){ let q = 0; for (let k = i; k < i + n; k++) q += d[k] * d[k]; w.push(Math.sqrt(q / n)); }
    const laut = [...w].sort((x, y) => y - x)[Math.floor(w.length * .06)] || 1;
    juryHuellen[key] = { rate:50, werte:w.map(x => Math.min(1, x / laut)) };
  }
  return juryHuellen[key];
}
/** Kurze Klaenge, die der Beamer in seine Szene einplant (Klopfen aufs Mikrofon). @param {string} key */
function juryKlangdatei(key){ return juryStimmen[key] || null; }
/** @type {{q:AudioBufferSourceNode, g:GainNode, ctx:AudioContext}|null} */
let juryStimmeLaeuft = null;
/** Zaehlt jeden Start und jeden Abbruch: ein verspaeteter Start erkennt daran, dass er ueberholt ist. */
let juryStimmeNr = 0;
/** @param {string} key */
function juryStimmeAn(key){
  juryStimmeAus();
  const b = juryStimmen[key], ctx = SFX.ctx();
  if (!b || !ctx) return;
  /* Nach F5 ohne Klick steht die Tonuhr. Was jetzt eingeplant wuerde, kaeme erst mit dem naechsten
     Klick, womoeglich Minuten spaeter: nur nachholen, wenn sie gleich anlaeuft. */
  if (ctx.state !== 'running'){
    const nr = juryStimmeNr, seit = Date.now();
    ctx.resume().then(() => { if (nr === juryStimmeNr && Date.now() - seit < 1000) juryStimmeAn(key); }).catch(() => {});
    return;
  }
  const q = ctx.createBufferSource(), g = ctx.createGain();
  q.buffer = b; q.connect(g); g.connect(ctx.destination); q.start(ctx.currentTime + .03);
  const l = juryStimmeLaeuft = { q, g, ctx };
  q.onended = () => { if (juryStimmeLaeuft === l) juryStimmeLaeuft = null; };
}
function juryStimmeAus(){
  juryStimmeNr++;
  const l = juryStimmeLaeuft;
  if (!l) return;
  juryStimmeLaeuft = null;
  l.g.gain.setTargetAtTime(0, l.ctx.currentTime, .05);
  setTimeout(() => { try { l.q.stop(); } catch { /* schon zu Ende */ } }, 400);
}

function juryThema(){
  const s = juryState, l = s.finale ? s.finalThemen : s.order;
  return l[s.themaPos % Math.max(1, l.length)] || '';
}
/** So viele Saetze schreibt man fuer die Jury, die gerade sitzt. */
function juryRunden(){ return juryState.finale ? JURY_FINALRUNDEN : juryState.runden; }
/** Der letzte Satz des Finales zaehlt doppelt, die Stimmen dafuer auch. */
function juryFaktor(){ return juryState.finale && juryState.runde === JURY_FINALRUNDEN - 1 ? 2 : 1; }
/** @param {string} uid @returns {JurySpieler|null} */
function juryByUid(uid){ return juryState.players.find((/** @type {JurySpieler} */ p) => p.uid === uid) || null; }
/** @param {number[]|null} noten */
function jurySumme(noten){ return noten ? noten.reduce((a, b) => a + b, 0) : 0; }
/** Was ein richtiger Verdacht in dieser Runde bringt. */
function juryTippWert(){ return 2 * (juryRunden() - juryState.runde); }

function juryZeigeThema(){
  if (juryState.phase !== 'jury' && juryState.phase !== 'finale') return;
  juryUndoStack.save();
  juryPhase('thema');
}
function juryAnderesThema(){
  if (juryState.phase !== 'thema') return;
  juryState.themaPos++;
  juryState.ansage = null;
  juryStimmeAus();
  juryRender();
}
function juryOeffnen(){
  if (juryState.phase !== 'thema') return;
  juryUndoStack.save();
  juryState.round = nextRoundId(juryState.round);
  juryState.eingaben = {}; juryState.hostTexte = {};
  // Ende vor dem Phasenwechsel setzen: der schickt den Kopf samt Restzeit an die Handys.
  juryState.timeUp = false;
  juryState.zeitEnde = juryState.roundTime ? Date.now() + juryState.roundTime * 1000 : 0;
  juryPhase('schreiben');
  juryUhrLauf();
}
/** Der Text eines Spielers: vom Host eingetragen schlaegt Handy.
 *  @param {JurySpieler} p @returns {string} */
function juryTextVon(p){
  const h = juryState.hostTexte[p.uid];
  if (h) return h;
  const e = p.key ? juryState.eingaben[p.key] : null;
  return e && typeof e.text === 'string' ? e.text.replace(/\s+/g, ' ').trim().slice(0, JURY_MAX_TEXT) : '';
}
/** @param {JurySpieler} p */
function juryFertig(p){
  if (juryState.phase === 'schreiben' && juryState.hostTexte[p.uid]) return true;
  const e = p.key ? juryState.eingaben[p.key] : null;
  return !!(e && e.fertig);
}
function juryFortschritt(){
  const wer = juryState.players.filter((/** @type {JurySpieler} */ p) => juryState.phase === 'schreiben' || p.key);
  return { done: wer.filter(juryFertig).length, total: wer.length };
}
/** @param {string} uid @param {string} value */
function juryHostText(uid, value){
  if (juryState.phase !== 'schreiben' || !juryByUid(uid)) return;
  juryState.hostTexte[uid] = String(value || '').replace(/\s+/g, ' ').trim().slice(0, JURY_MAX_TEXT);
  juryFortschrittZeigen();
  updateGamemaster();
}
function juryEinsammeln(){
  if (juryState.phase !== 'schreiben') return;
  const texte = juryState.players.map((/** @type {JurySpieler} */ p) => ({ uid:p.uid, text:juryTextVon(p), noten:null, weg:false }))
    .filter((/** @type {JuryText} */ t) => t.text);
  if (!texte.length) { alert('Es hat noch niemand etwas geschrieben.'); return; }
  juryUndoStack.save();
  juryStopTimer();
  juryState.texte = shuffled(texte);
  juryState.textIdx = 0; juryState.urteil = false;
  juryPhase('text');
}
/** Einen Text aus dem Verkehr ziehen, bevor ihn das Publikum sieht.
 *  @param {string} uid */
function juryTextWeg(uid){
  const s = juryState;
  const i = s.texte.findIndex((/** @type {JuryText} */ t) => t.uid === uid);
  if (s.phase !== 'text' || i < 0 || s.texte[i].noten || s.texte.length < 2) return;
  if (i < s.textIdx) return;
  juryUndoStack.save();
  s.texte.splice(i, 1);
  if (s.textIdx >= s.texte.length){ s.textIdx = s.texte.length - 1; s.urteil = true; }
  juryRender();
}
function juryUrteil(){
  const s = juryState, t = s.texte[s.textIdx];
  if (s.phase !== 'text' || s.urteil || !t) return;
  juryUndoStack.save();
  t.noten = s.jury.map((/** @type {Juror} */ j) => juryRegel(j.regel).note(t.text));
  const p = juryByUid(t.uid);
  if (p) p.score += jurySumme(t.noten) * juryFaktor();
  s.verlauf.push({ runde:s.runde, uid:t.uid, name:p ? p.label : '?', text:t.text, noten:t.noten });
  s.urteil = true;
  juryRender();
  juryUrteilTon(t.noten);
}
function juryNaechsterText(){
  const s = juryState;
  if (s.phase !== 'text' || !s.urteil || s.textIdx + 1 >= s.texte.length) return;
  juryUndoStack.save();
  s.textIdx++; s.urteil = false;
  juryRender();
}
/** Lohnt eine Publikumsstimme? Bei zwei Texten waehlt jeder nur den anderen. */
function juryMitStimmen(){ return juryState.texte.length >= 3; }
function juryStimmenAuf(){
  const s = juryState;
  if (s.phase !== 'text' || !s.urteil || s.textIdx + 1 < s.texte.length) return;
  juryUndoStack.save();
  s.round = nextRoundId(s.round);
  s.eingaben = {};
  if (!s.players.some((/** @type {JurySpieler} */ p) => p.key)) { juryAuszaehlen(); juryPhase('stand'); return; }
  juryPhase('stimmen');
}
/** Stimmen und Verdaechtigungen uebernehmen - geprueft, die Datenbank ist offen. */
function juryAuszaehlen(){
  const s = juryState;
  /** @type {Record<string,number>} */ const stimmen = {};
  s.players.forEach((/** @type {JurySpieler} */ p) => {
    const e = p.key ? s.eingaben[p.key] : null;
    if (!e || !e.fertig) return;
    const wahl = s.texte.find((/** @type {JuryText} */ t) => t.uid === e.liebling);
    if (juryMitStimmen() && wahl && wahl.uid !== p.uid) stimmen[wahl.uid] = (stimmen[wahl.uid] || 0) + 1;
    s.tipps[p.uid] = s.tipps[p.uid] || {};
    s.jury.forEach((/** @type {Juror} */ j, /** @type {number} */ i) => {
      const id = e.tipps && e.tipps['j' + i];
      if (!s.tipps[p.uid]['j' + i] && j.optionen.includes(id)) s.tipps[p.uid]['j' + i] = { regel:id, wert:juryTippWert() };
    });
  });
  const meiste = Math.max(0, ...Object.values(stimmen));
  s.stand = s.texte.map((/** @type {JuryText} */ t) => {
    const p = juryByUid(t.uid), n = stimmen[t.uid] || 0;
    const plus = (jurySumme(t.noten) + n * JURY_STIMME) * juryFaktor();
    if (p) p.score += n * JURY_STIMME * juryFaktor();
    s.archiv.push({ uid:t.uid, name:p ? p.label : '?', text:t.text, thema:juryThema(), jury:jurySumme(t.noten), stimmen:n });
    return { uid:t.uid, name:p ? p.label : '?', text:t.text, stimmen:n, plus, liebling:n > 0 && n === meiste };
  }).sort((/** @type {any} */ a, /** @type {any} */ b) => b.plus - a.plus);
}
function juryStandZeigen(){
  if (juryState.phase !== 'stimmen') return;
  juryUndoStack.save();
  juryAuszaehlen();
  juryPhase('stand');
  if (juryMitStimme()) SFX.tick(); else SFX.correct();   // Klingel und Klatschen laegen auf seinen ersten Worten
}
function juryNaechsteRunde(){
  const s = juryState;
  if (s.phase !== 'stand') return;
  juryUndoStack.save();
  s.themaPos++;
  s.texte = []; s.eingaben = {}; s.hostTexte = {}; s.urteil = false; s.textIdx = 0;
  if (s.runde + 1 < juryRunden()){ s.runde++; juryPhase('thema'); return; }
  s.enthuellt = 0;
  juryPhase('entlarvung');
}
/** Wer hat Juror i richtig, wer falsch verdaechtigt? @param {number} i */
function juryVerdacht(i){
  const s = juryState;
  /** @type {{uid:string,name:string,punkte:number}[]} */ const richtig = [], falsch = [];
  s.players.forEach((/** @type {JurySpieler} */ p) => {
    const t = (s.tipps[p.uid] || {})['j' + i];
    if (!t) return;
    const ok = t.regel === s.jury[i].regel;
    (ok ? richtig : falsch).push({ uid:p.uid, name:p.label, punkte: ok ? t.wert : JURY_FEHLTIPP });
  });
  return { richtig, falsch };
}
/** Die Nummer kommt aus dem Knopf: ein zweiter Druck meint dieselbe Puppe.
 *  @param {number} i */
function juryEntlarven(i){
  const s = juryState;
  if (s.phase !== 'entlarvung' || i !== s.enthuellt || i >= s.jury.length) return;
  juryUndoStack.save();
  const v = juryVerdacht(i);
  v.richtig.concat(v.falsch).forEach(x => { const p = juryByUid(x.uid); if (p) p.score += x.punkte; });
  v.richtig.forEach(x => { const z = s.spur[x.uid] = s.spur[x.uid] || { ok:0, nein:0 }; z.ok++; });
  v.falsch.forEach(x => { const z = s.spur[x.uid] = s.spur[x.uid] || { ok:0, nein:0 }; z.nein++; });
  s.enthuellt++;
  juryStimmeAus(); s.ansage = null;   // die Ansage gilt nur, solange noch alle drei sitzen
  juryRender();
  SFX.tick();
  setTimeout(() => { if (juryState !== s || s.phase !== 'entlarvung') return; if (v.richtig.length) SFX.correct(); else SFX.point(); }, 900);
}
function juryNaechsteJury(){
  const s = juryState;
  if (s.phase !== 'entlarvung' || s.enthuellt < s.jury.length) return;
  if (s.finale) { juryEhrungAuf(); return; }
  if (s.juryNr + 1 >= s.juryAnzahl){ if (s.mitFinale) juryFinaleAuf(); else juryEhrungAuf(); return; }
  juryUndoStack.save();
  s.juryNr++; s.runde = 0; s.verlauf = []; s.tipps = {}; s.stand = []; s.enthuellt = 0;
  juryNeueBesetzung();
  juryPhase('jury');
}

/* ── Finale ────────────────────────────────────────────────────────────────
   Davids Idee: dieselben drei Puppen, aber jede Regel ist ein bisschen verrutscht. Zwei
   Saetze, der letzte zaehlt doppelt. Verworfen: nur EINE Regel neu - dann bringt der alte
   Erfolgssatz noch 4,3 von 9 Punkten und das Finale waere geschenkt (gerechnet, HANDOFF). */
function juryFinaleAuf(){
  const s = juryState;
  juryUndoStack.save();
  s.finale = true;
  s.runde = 0; s.verlauf = []; s.tipps = {}; s.stand = []; s.enthuellt = 0; s.texte = [];
  s.jury = s.jury.map((/** @type {Juror} */ j) => {
    // Vier Antworten, wie David es ansagt. Fast gleiche schliessen sich aus: neu mischen, bis es aufgeht.
    /** @type {string[]} */ let optionen = [];
    for (let i = 0; i < 60 && optionen.length < 4; i++){
      optionen = [];
      shuffled(juryVerwandte(j.regel)).forEach(id => { if (optionen.length < 4 && !optionen.some(o => juryAehnlich(o, id))) optionen.push(id); });
    }
    return { figur:j.figur, regel: optionen[0], optionen: shuffled(optionen), alt:j.regel };
  });
  juryPhase('finale');
}

/* ── Siegerehrung und Highlights ───────────────────────────────────────────
   Ehrung und Highlights laufen von selbst bis zum Endstand, David redet dazu (Zeiten hier,
   damit Ton, 3D- und CSS-Buehne denselben Takt haben). Der Host kann vorspringen. Ab hier
   gibt es kein Undo mehr: das Ergebnis ist beim Turnier gemeldet. */
/** Die drei besten Plaetze, bei Gleichstand mehrere Namen auf einem. */
function juryPodium(){
  const l = [...juryState.players].sort((/** @type {JurySpieler} */ a, /** @type {JurySpieler} */ b) => b.score - a.score);
  /** @type {{platz:number,punkte:number,leute:JurySpieler[]}[]} */ const stufen = [];
  l.forEach((/** @type {JurySpieler} */ p, /** @type {number} */ i) => {
    const st = stufen[stufen.length - 1];
    if (st && st.punkte === p.score) st.leute.push(p); else if (stufen.length < 3 && i < 3) stufen.push({ platz:i + 1, punkte:p.score, leute:[p] });
  });
  return stufen.map(st => ({ platz:st.platz, punkte:st.punkte, namen: st.leute.map(p => p.label),
    avatare: st.leute.map(p => typeof p.avatar === 'string' && p.avatar.length < 12 ? p.avatar : ''), farbe: st.leute[0].color || '' }));
}
/** Sekunde, in der ein Platz enthuellt wird. Reihenfolge wie juryPodium: der Sieger zuerst.
 *  @param {number} n */
function juryEhrungZeiten(n){
  const vor = juryState.ansage ? Math.max(2.4, juryState.ansage.dauer - .8) : 2.4;   // erst sagt David die Ehrung an
  return (n > 2 ? [8.6, 4.4, 1.4] : n > 1 ? [5.6, 1.4] : [3]).map(t => t + vor);
}
function juryEhrungAuf(){
  const s = juryState;
  juryStopTimer();
  s.highlights = juryHighlightsSuchen(); s.hl = 0;
  s.bericht = tournamentReportTeamless('Die Jury spinnt', s.players, (/** @type {any} */ p) => p.score, fieldVal('jury-tour-mode'));
  juryUndoStack.reset();
  juryPhase('ehrung');
  /* Der Bigband-Akkord haelt 7,5 s auf der Lautstaerke der Stimme (gemessen, -21 zu -23 dB), nach 5 s redet
     David aber schon wieder. Dann nimmt der Sieger den Beifall, der ist nach 5 s aus. */
  const gross = !juryStimmen.hl_start && !juryStimmen['hl_' + (s.highlights[0] || {}).art];
  juryTonTimerAus();
  juryTonTimer = juryEhrungZeiten(juryPodium().length).map((t, i) => window.setTimeout(() => {
    if (juryState === s && s.phase === 'ehrung') { if (i) SFX.correct(); else SFX.fanfare(gross); }
  }, t * 1000 + 350));
}
/** Was von dem Abend bleibt, das Beste zum Schluss. Kein Satz kommt zweimal. */
function juryHighlightsSuchen(){
  const s = juryState, a = s.archiv;
  /** @type {any[]} */ const weg = [];
  /** @param {(x:any) => number} wert @param {number} ab */
  const bester = (wert, ab) => { const x = a.filter((/** @type {any} */ y) => !weg.some(z => z.text === y.text)).sort((/** @type {any} */ p, /** @type {any} */ q) => wert(q) - wert(p))[0]; if (!x || wert(x) < ab) return null; weg.push(x); return x; };
  const spur = s.players.map((/** @type {JurySpieler} */ p) => ({ name:p.label, ok:(s.spur[p.uid] || {}).ok || 0, nein:(s.spur[p.uid] || {}).nein || 0 }));
  /** @param {string} art @param {string} titel @param {any} x @param {string} zusatz */
  const satz = (art, titel, x, zusatz) => x && { art, titel, text:x.text, name:x.name, thema:x.thema, zusatz };
  const mal = (/** @type {number} */ n, /** @type {string} */ e, /** @type {string} */ m) => `${n} ${n === 1 ? e : m}`;
  // Reihenfolge der Suche = Wichtigkeit, Reihenfolge der Liste = Auftritt.
  const herz = bester(x => x.stimmen * 100 + x.jury, 100), jury = bester(x => x.jury * 10 + x.stimmen, 40), pfui = bester(x => (x.jury <= 1 ? 1000 - x.jury * 400 + x.text.length : 0), 1), roman = bester(x => x.text.length, 70);
  // Schlusslicht und Spitze: Gleiche teilen sich die Karte, ab vier Namen liest sie keiner mehr.
  const punkte = s.players.map((/** @type {JurySpieler} */ p) => p.score), hoch = Math.max(...punkte), tief = Math.min(...punkte);
  const rang = (/** @type {string} */ art, /** @type {string} */ titel, /** @type {number} */ n, /** @type {string} */ zusatz) => {
    const wer = s.players.filter((/** @type {JurySpieler} */ p) => p.score === n).map((/** @type {JurySpieler} */ p) => p.label);
    return wer.length <= 3 && { art, titel, text:`${wer.join(' & ')}, ${wer.length > 1 ? 'je ' : ''}${mal(n, 'Punkt', 'Punkte')}.`, name:'', thema:'', zusatz };
  };
  const nase = [...spur].sort((x, y) => y.ok - x.ok || x.nein - y.nein)[0], holz = [...spur].sort((x, y) => y.nein - x.nein || x.ok - y.ok)[0];
  return [
    satz('pfui', 'Das tat weh', pfui, pfui ? pfui.jury + ' von 9 Punkten' : ''),
    punkte.length > 2 && tief < hoch && rang('schluss', 'Schlusslicht des Abends', tief, 'Dabei sein ist alles'),
    holz && holz.nein > 1 && { art:'holz', titel:'Auf dem Holzweg', text:`${holz.name} hat ${holz.nein}-mal voll daneben getippt.`, name:'', thema:'', zusatz:'Mutig war es' },
    satz('roman', 'Der Roman des Abends', roman, roman ? roman.text.length + ' Zeichen' : ''),
    nase && nase.ok > 0 && { art:'nase', titel:'Die Spürnase', text:`${nase.name} hat ${mal(nase.ok, 'Puppe', 'Puppen')} durchschaut.`, name:'', thema:'', zusatz:'Die Jury ist empört' },
    satz('jury', 'Liebling der Jury', jury, jury ? jury.jury + ' von 9 Punkten' : ''),
    satz('herz', 'Lustigster Satz des Abends', herz, herz ? mal(herz.stimmen, 'Stimme', 'Stimmen') : ''),
    rang('spitze', 'Die meisten Punkte', hoch, 'Gut gemacht'),
  ].filter(Boolean);   // Zusatz hoechstens 22 Zeichen, sonst wird er auf dem 3D-Schild winzig
}
/* Die Uhr der Schau. Sie haengt an der Stelle (Ehrung oder Karte n), nicht am Klick: juryRender
   stoesst sie an, deshalb geht es auch nach F5 mit der Karte weiter, die gerade stand. */
const JURY_POKAL = 5.2;        // s vom Sieger bis zum Ende der Pokalszene (p_ehrung in tools/jury3d/finale.mjs)
const JURY_KARTE = 6;          // s, die eine Karte mindestens steht
const JURY_KLICKSPERRE = 700;  // ms nach einem Wechsel: so lange zaehlt kein Knopfdruck
/** start: wann und wie lange David die Schau ansagt, in Sekunden ab Beginn der Ehrung.
 *  @type {{s:any, stelle:string, seit:number, timer:number[], start:{ab:number,dauer:number}|null}} */
const jurySchau = { s:null, stelle:'', seit:0, timer:[], start:null };
function jurySchauAus(){ jurySchau.timer.forEach(clearTimeout); jurySchau.timer = []; jurySchau.stelle = ''; jurySchau.start = null; }
function jurySchauUhr(){
  const s = juryState, stelle = s.phase === 'ehrung' ? 'ehrung' : s.phase === 'highlight' ? 'karte' + s.hl : '';
  if (!stelle || !s.active || !screenActive('jury-screen')) { jurySchauAus(); return; }
  if (jurySchau.s === s && jurySchau.stelle === stelle) return;   // laeuft schon
  jurySchauAus();
  Object.assign(jurySchau, { s, stelle, seit: Date.now() });
  const nach = (/** @type {number} */ sek, /** @type {() => void} */ f) => { jurySchau.timer.push(window.setTimeout(() => { if (juryState === s && jurySchau.stelle === stelle) f(); }, sek * 1000)); };
  if (stelle !== 'ehrung') { nach(Math.max(JURY_KARTE, s.ansage ? s.ansage.dauer + .6 : 0), () => juryHighlight(s.hl + 1)); return; }   // dauer hat schon 0,3 s Luft
  const ab = juryEhrungZeiten(juryPodium().length)[0] + JURY_POKAL, da = juryStimmen.hl_start;
  if (da) { jurySchau.start = { ab, dauer: da.duration + .3 }; nach(ab, () => juryStimmeAn('hl_start')); }
  nach(ab + (da ? da.duration + .3 : 0), () => juryHighlight(0));
}
/** Naechste Karte. Die Nummer kommt aus dem Knopf: ein zweiter Druck meint dieselbe. Der Knopf
 *  bekommt aber gleich die naechste Nummer, und die Schau schaltet auch selbst - ein Druck kurz
 *  nach dem Wechsel meinte noch die alte Karte und zaehlt nicht.
 *  @param {number} i @param {boolean} [klick] vom Knopf */
function juryHighlight(i, klick){
  const s = juryState;
  if (!(s.phase === 'ehrung' && i === 0) && !(s.phase === 'highlight' && i === s.hl + 1)) return;
  if (klick && Date.now() - jurySchau.seit < JURY_KLICKSPERRE) return;
  if (i >= s.highlights.length) { juryFinish(); return; }
  s.hl = i;
  juryPhase('highlight');
  if (!jury3dLaeuft()) { if (juryMitStimme()) SFX.tick(); else SFX.point(); }
}
function juryFinish(){
  const s = juryState;
  if (s.phase !== 'highlight' && s.phase !== 'ehrung') return;
  s.active = false;
  jurySchau.seit = Date.now();
  juryPhase('done');
  setTimeout(updateGamemaster, JURY_KLICKSPERRE + 50);   // gibt die Knoepfe frei, siehe juryGmControlsHtml
  juryTonTimerAus();
  // Erst das letzte Wort, dann der Beifall.
  if (s.ansage && juryMitStimme()) juryTonTimer = [window.setTimeout(() => { if (juryState === s && s.phase === 'done') SFX.fanfare(false); }, s.ansage.dauer * 1000)];
  else SFX.fanfare(false);
}

/* ── Schreibzeit ───────────────────────────────────────────────────────────
   Eigene Uhr statt startRoundClock: sie haengt an einer festen Endzeit. So geht
   sie nach einem Neuladen richtig weiter, laeuft auch im verdeckten Fenster
   nicht nach, und die Handys zaehlen dieselbe Zeit herunter (kopf.zeit). */
const JURY_KNAPP = 10;         // ab hier rot und mit Tick
/** Neu starten, auch vom Knopf „Zeit neu“. */
function juryStartTimer(){
  const s = juryState;
  if (s.phase !== 'schreiben' || !s.roundTime) return;
  s.timeUp = false;
  s.zeitEnde = Date.now() + s.roundTime * 1000;
  if (juryKanal.ref) juryKanal.ref.child('kopf/zeit').set(juryZeitFuersHandy()).catch(() => {});
  juryUhrLauf();
  updateGamemaster();
}
function juryStopTimer(){
  const s = juryState;
  if (s.timerInt) { clearInterval(s.timerInt); s.timerInt = null; }
  s.timeUp = false; s.zeitEnde = 0;
  juryUhrZeigen(-1);
}
/** @param {number} rest Sekunden, -1 = keine Uhr */
function juryUhrZeigen(rest){
  const el = document.getElementById('jury-timer');
  if (!el) return;
  el.textContent = rest < 0 ? '' : rest ? '⏱ ' + Math.floor(rest / 60) + ':' + String(rest % 60).padStart(2, '0') : '⏱ Zeit um!';
  el.classList.toggle('knapp', rest >= 0 && rest <= JURY_KNAPP);
}
/** Was das Handy zum Mitzaehlen braucht: Serverzeit beim Schreiben plus Restsekunden. */
function juryZeitFuersHandy(){
  const rest = Math.ceil((juryState.zeitEnde - Date.now()) / 1000);
  return rest > 0 ? { start: firebase.database.ServerValue.TIMESTAMP, dauer: rest } : null;
}
function juryUhrLauf(){
  const s = juryState;
  if (s.timerInt) { clearInterval(s.timerInt); s.timerInt = null; }
  if (s.phase !== 'schreiben' || !s.zeitEnde) { juryUhrZeigen(-1); return; }
  let alt = -1;
  const lauf = () => {
    if (juryState !== s || s.phase !== 'schreiben') { clearInterval(s.timerInt); s.timerInt = null; return; }
    const rest = Math.max(0, Math.ceil((s.zeitEnde - Date.now()) / 1000));
    if (rest === alt) return;
    const erste = alt < 0; alt = rest;
    juryUhrZeigen(rest);
    if (rest) { if (rest <= JURY_KNAPP && !erste) SFX.tick(); return; }
    clearInterval(s.timerInt); s.timerInt = null;
    s.timeUp = true;
    SFX.point();
    updateGamemaster();
    // Die Handys schicken bei null ihren letzten Entwurf - dem noch Zeit lassen.
    const ende = s.zeitEnde;
    setTimeout(() => { if (juryState === s && s.zeitEnde === ende) juryZeitUm(); }, 2000);
  };
  s.timerInt = setInterval(lauf, 200);
  lauf();
}
/** Zeit abgelaufen: selbst einsammeln. Nicht, wenn noch keiner etwas hat oder ein Gast
 *  ohne Handy fehlt - dessen Satz tippt der Host ein, das entscheidet er. */
function juryZeitUm(){
  const s = juryState;
  if (s.phase !== 'schreiben' || !s.timeUp) return;
  if (!s.players.some(juryTextVon) || s.players.some((/** @type {JurySpieler} */ p) => !p.key && !juryTextVon(p))) return;
  juryEinsammeln();
}

/* Toene zum Urteil, im Takt der CSS-Verzoegerungen (.jury-buehne, --d in
   styles.css: 0,5 s + 1,25 s je Puppe, Summe bei 4,4 s). */
/** @type {number[]} */
let juryTonTimer = [];
function juryTonTimerAus(){ juryTonTimer.forEach(clearTimeout); juryTonTimer = []; }
/** Alles, was von selbst weiterliefe: Stimme, Schau, geplante Klaenge. */
function juryTonAus(){ juryStimmeAus(); jurySchauAus(); juryTonTimerAus(); }
/* Der Jury-Bildschirm kann auf vielen Wegen verschwinden (Beenden, Menue, Turnierstand, andere
   Show), und nach dem Endstand ist juryState.active schon aus. Deshalb haengt das Abschalten am
   Bildschirm selbst. Kommt er zurueck, laeuft die Schau bei ihrer Karte weiter. */
(() => {
  const el = document.getElementById('jury-screen');
  if (el) new MutationObserver(() => { if (screenActive('jury-screen')) jurySchauUhr(); else juryTonAus(); }).observe(el, { attributes:true, attributeFilter:['class'] });
})();
/** Spielt der Beamer gerade die 3D-Buehne? */
function jury3dLaeuft(){ try { return !!(boardWin && !boardWin.closed && /** @type {any} */ (boardWin).jury3dAn); } catch { return false; } }
/** Vom Beamerfenster geholt (mainscreen/jury.js): sein eigener AudioContext bliebe stumm. */
function juryTonquelle(){ return SFX.ctx(); }
/** @param {number[]} noten */
function juryUrteilTon(noten){
  juryTonTimerAus();
  if (jury3dLaeuft()) return;   // die 3D-Buehne bringt ihren eigenen Ton mit
  const da = () => juryState.phase === 'text' && juryState.urteil;
  juryTonTimer = noten.map((n, i) => window.setTimeout(() => { if (da()) (n === 0 ? SFX.wrong() : n === 1 ? SFX.tick() : SFX.point()); }, 750 + i * 1250));
  juryTonTimer.push(window.setTimeout(() => {
    if (!da()) return;
    const sum = jurySumme(noten);
    if (sum >= 8) SFX.fanfare(false); else if (sum <= 1) SFX.wrong(); else SFX.tick();
  }, 4450));
}

/* ── Handy-Kanal ───────────────────────────────────────────────────────────
   buzzer/jury/kopf     schreibt nur der Host: was das Handy zeigen soll
   buzzer/jury/answers  je Account-Schluessel eine Eingabe
   Getrennt, damit ein Handy nicht bei jedem Tastendruck der anderen den
   ganzen Zweig neu bekommt - es hoert auf kopf und auf seine eigene Antwort. */
const juryKanal = makeRoundChannel('buzzer/jury', 'answers', roh => {
  const s = juryState;
  if (s.phase !== 'schreiben' && s.phase !== 'stimmen') return;
  /** @type {Record<string,any>} */ const ein = {};
  s.players.forEach((/** @type {JurySpieler} */ p) => {
    const e = p.key && roh[p.key];
    if (e && typeof e === 'object' && e.runde === s.round) ein[/** @type {string} */ (p.key)] = e;
  });
  const vorher = juryFortschritt().done;
  s.eingaben = ein;
  juryFortschrittZeigen();
  // Entwuerfe kommen im Sekundentakt - das GM-Panel nur bei echter Abgabe neu.
  if (juryFortschritt().done !== vorher) updateGamemaster();
});
function juryKopf(){
  const s = juryState;
  const text = s.phase === 'schreiben';
  /** @type {any} */
  const k = {
    active:true, round:s.round, modus: text ? 'text' : 'wahl', max:JURY_MAX_TEXT,
    thema: juryThema(), wer: s.players.map((/** @type {JurySpieler} */ p) => p.key).filter(Boolean),
    jury: s.jury.map((/** @type {Juror} */ j) => ({ name:JURY_FIGUREN[j.figur].name, emoji:JURY_FIGUREN[j.figur].emoji,
      optionen: j.optionen.map(id => ({ id, t:juryRegel(id).kurz })) })),
    protokoll: s.verlauf.map((/** @type {any} */ v) => ({ name:v.name, text:v.text, noten:v.noten })),
  };
  if (text) k.zeit = juryZeitFuersHandy();
  if (!text){
    k.wert = juryTippWert(); k.fehl = JURY_FEHLTIPP;
    k.texte = juryMitStimmen() ? s.texte.map((/** @type {JuryText} */ t) => ({ uid:t.uid, text:t.text })) : [];
    /** @type {any} */ const alt = {};
    s.players.forEach((/** @type {JurySpieler} */ p) => { if (p.key && s.tipps[p.uid]) alt[p.key] = Object.fromEntries(Object.entries(s.tipps[p.uid]).map(([j, t]) => [j, /** @type {any} */ (t).regel])); });
    k.tipps = alt;
  }
  if (s.finale) k.finale = { faktor:juryFaktor(), alt: s.jury.map((/** @type {any} */ j) => juryRegel(j.alt).kurz) };
  return k;
}
/** Handys auf den Stand der Phase bringen. Schickt die schon vorhandenen
 *  Eingaben mit - so stimmt es auch nach Undo und nach dem Fortsetzen. */
function juryKanalAbgleich(){
  if (juryState.phase !== 'schreiben' && juryState.phase !== 'stimmen') { juryKanalZu(); return; }
  juryKanal.detach();
  const ref = juryKanal.open();
  if (!ref) return;
  const ein = juryState.eingaben, runde = juryState.round;
  ref.set({ kopf: juryKopf(), answers: Object.keys(ein).length ? ein : null })
    .then(() => { if (juryState.round === runde && (juryState.phase === 'schreiben' || juryState.phase === 'stimmen')) juryKanal.attach(); }).catch(() => {});
}
function juryKanalZu(){
  juryKanal.detach();
  if (juryKanal.ref) juryKanal.ref.child('kopf').update({ active:false }).catch(() => {});
}

/* ── Anzeige ───────────────────────────────────────────────────────────── */

/** Waehrend die Puppen urteilen, steht oben noch der alte Stand: sonst liest
 *  das Publikum die Summe ab, bevor die erste Kelle hochgeht.
 *  @param {JuryText|null} t der Text, ueber den gerade geurteilt wird */
function juryRenderPunkte(t){
  const spieler = juryState.players.map((/** @type {JurySpieler} */ p) =>
    t && p.uid === t.uid ? { ...p, score: p.score - jurySumme(t.noten) * juryFaktor() } : p);
  const hot = t ? [t.uid] : [];
  const best = Math.max(0, ...spieler.map((/** @type {JurySpieler} */ p) => p.score));
  const liste = [...spieler].sort((a, b) => b.score - a.score);
  setHtml('jury-punkte', liste.map(p => {
    const vorn = best > 0 && p.score === best;
    return `<div class="pih-score${vorn ? ' lead' : ''}${hot.includes(p.uid) ? ' picked' : ''}${p.score ? '' : ' leer'}">
      <span class="pih-rank">${vorn ? '👑' : (liste.findIndex(x => x.score === p.score) + 1) + '.'}</span>
      <span class="pih-score-name">${p.avatar ? playerAvatarHtml(p) + ' ' : ''}${escapeHtml(p.label)}</span>
      <span class="pih-score-pts">${p.score}</span></div>`;
  }).join(''));
}
/** @param {string} t */
function juryLaenge(t){ return t.length > 95 ? 'lang' : t.length > 48 ? 'mittel' : 'kurz'; }

/** Lieblings- und Hasstext einer Puppe: das, woraus man die Regel liest.
 *  @param {number} i */
function juryBeweisHtml(i){
  const v = juryState.verlauf;
  if (juryState.phase !== 'schreiben' || !v.length) return '';
  const noten = v.map((/** @type {any} */ x) => x.noten[i]);
  const hoch = Math.max(...noten), tief = Math.min(...noten);
  const zeile = (/** @type {number} */ n) => {
    const x = [...v].reverse().find((/** @type {any} */ y) => y.noten[i] === n);
    return `<div class="jury-indiz n${n}"><b>${n}</b><span>${escapeHtml(x.text)}</span></div>`;
  };
  return zeile(hoch) + (tief !== hoch ? zeile(tief) : '');
}

function juryBlattHtml(){
  const s = juryState;
  const kopf = (/** @type {string} */ t) => `<div class="jury-klein">${t}</div>`;
  if (s.phase === 'intro') return kopf('Vorhang auf') + '<div class="jury-gross">Die Jury spinnt</div><div class="jury-unter">Gleich geht es los.</div>';
  if (s.phase === 'jury') return kopf(s.juryAnzahl > 1 ? `Jury ${s.juryNr + 1} von ${s.juryAnzahl}` : 'Heute im Gericht')
    + `<div class="jury-gross">${s.juryNr ? 'Neue Regeln!' : 'Die ehrenwerte Jury'}</div><div class="jury-unter">Jede Puppe hat eine geheime Regel. ${s.runden === 1 ? 'Eine Runde' : s.runden + ' Runden'}, um sie zu durchschauen.</div>`;
  if (s.phase === 'finale') return kopf('Das Finale') + `<div class="jury-gross mittel">Alle drei Regeln sind verrutscht!</div>
    <div class="jury-unter">Nur ein bisschen. Zwei Sätze, der letzte zählt doppelt.</div>
    <div class="jury-liste alt">${s.jury.map((/** @type {any} */ j) => `<div><b>${escapeHtml(JURY_FIGUREN[j.figur].name)}</b><s>${escapeHtml(juryRegel(j.alt).kurz)}</s></div>`).join('')}</div>`;
  if (s.phase === 'ehrung') { const pod = juryPodium(), z = juryEhrungZeiten(pod.length); return kopf('Siegerehrung') + `<div class="jury-podium">${pod.map((st, i) =>
    `<div class="p${st.platz}" style="--t:${z[i]}s"><i>${st.avatare[0] || '★'}</i><b>${escapeHtml(st.namen.join(' & '))}</b><span>${st.punkte} Punkte</span><em>${st.platz}.</em></div>`).join('')}</div>`; }
  if (s.phase === 'highlight') { const h = s.highlights[s.hl]; return !h ? '' : kopf(escapeHtml(h.titel)) + `<div class="jury-gross ${juryLaenge(h.text)}">${escapeHtml(h.text)}</div>
    <div class="jury-autor">${escapeHtml(h.name)}</div><div class="jury-unter">${escapeHtml(h.zusatz)}</div>`; }
  if (s.phase === 'thema') return kopf(s.finale ? (juryFaktor() > 1 ? 'Der letzte Satz zählt doppelt' : 'Das Finale') : s.ansage ? s.ansage.titel + ' ' + s.ansage.unter : 'Das Thema') + `<div class="jury-gross ${juryLaenge(juryThema())}">${escapeHtml(juryThema())}</div>`;
  if (s.phase === 'schreiben') return kopf('Schreibt auf euren Handys') + `<div class="jury-gross ${juryLaenge(juryThema())}">${escapeHtml(juryThema())}</div>
    <div class="jury-wer" id="jury-wer"></div>`;
  if (s.phase === 'text'){
    const t = s.texte[s.textIdx], p = t && juryByUid(t.uid);
    if (!t) return '';
    return kopf(escapeHtml(juryThema())) + `<div class="jury-gross ${juryLaenge(t.text)}">${escapeHtml(t.text)}</div>
      <div class="jury-autor">${escapeHtml(p ? p.label : '')}</div><div class="jury-summe">${s.urteil ? jurySumme(t.noten) * juryFaktor() : ''}</div>
      ${s.urteil && t.noten ? t.noten.map((/** @type {number} */ n, /** @type {number} */ i) => n ? '' : `<i class="jury-fleck" style="--n:${i}"></i>`).join('') : ''}`;
  }
  if (s.phase === 'stimmen') return kopf('Jetzt urteilt ihr') + `<div class="jury-unter gross">${juryMitStimmen() ? 'Wer war am lustigsten? Und welche' : 'Welche'} Puppe habt ihr durchschaut?</div>
    <div class="jury-liste zitate">${s.texte.map((/** @type {JuryText} */ t) => `<div>${escapeHtml(t.text)}</div>`).join('')}</div>
    <div class="jury-wer" id="jury-wer"></div>`;
  if (s.phase === 'stand') return kopf(s.finale ? `Finale, Satz ${s.runde + 1} von ${juryRunden()}${juryFaktor() > 1 ? ': doppelte Punkte' : ''}` : `Runde ${s.runde + 1} von ${juryRundenGesamt()}`) + `<div class="jury-liste stand">${s.stand.map((/** @type {any} */ r, /** @type {number} */ i) =>
    `<div class="${r.liebling ? 'liebling' : ''}" style="--i:${i}"><b>${escapeHtml(r.name)}</b><span class="t">${escapeHtml(r.text)}</span>
      <span class="z">${r.stimmen ? `<i>${'♥'.repeat(Math.min(5, r.stimmen))}</i>` : ''}+${r.plus}</span></div>`).join('')}</div>`;
  if (s.phase === 'entlarvung'){
    if (!s.enthuellt) return kopf('Die Entlarvung') + `<div class="jury-gross">Runter mit den Puppen!</div><div class="jury-unter">Wer hat wen durchschaut?</div>`;
    const i = s.enthuellt - 1, j = s.jury[i], v = juryVerdacht(i);
    const namen = (/** @type {any[]} */ l) => l.map(x => `${escapeHtml(x.name)}&nbsp;<b>${x.punkte > 0 ? '+' : ''}${x.punkte}</b>`).join(', ');
    return kopf(escapeHtml(JURY_FIGUREN[j.figur].name)) + `<div class="jury-gross mittel">${escapeHtml(juryRegel(j.regel).kurz)}</div>
      <div class="jury-unter">${escapeHtml(juryRegel(j.regel).lang)}${s.finale ? `<br><small>Vorher: ${escapeHtml(juryRegel(/** @type {any} */ (j).alt).kurz)}</small>` : ''}</div>
      <div class="jury-tipps">${v.richtig.length ? `<span class="ok">Durchschaut: ${namen(v.richtig)}</span>` : '<span>Niemand hat es gemerkt.</span>'}${v.falsch.length ? `<span class="nein">Daneben: ${namen(v.falsch)}</span>` : ''}</div>`;
  }
  const rang = [...s.players].sort((a, b) => b.score - a.score);
  const top = rang.filter(p => p.score === rang[0].score);
  return kopf('Das letzte Wort') + `<div class="jury-gross mittel">${top.length === 1 ? escapeHtml(top[0].label) + ' gewinnt!' : 'Gleichstand: ' + top.map(p => escapeHtml(p.label)).join(' & ')}</div>
    <div class="jury-liste stand">${rang.map((p, i) => `<div class="${p.score === rang[0].score ? 'liebling' : ''}" style="--i:${i}"><b>${rang.findIndex(x => x.score === p.score) + 1}.</b><span class="t">${escapeHtml(p.label)}</span><span class="z">${p.score}</span></div>`).join('')}</div>
    ${s.bericht ? `<div class="jury-unter">${escapeHtml(s.bericht)}</div>` : ''}`;
}

/** @param {Juror} j @param {number} i */
function juryPlatzHtml(j, i){
  const s = juryState, t = s.phase === 'text' && s.urteil ? s.texte[s.textIdx] : null;
  const note = t && t.noten ? t.noten[i] : null;
  const weg = s.phase === 'entlarvung' && i < s.enthuellt;
  const dran = s.phase === 'entlarvung' && i === s.enthuellt - 1;
  return `<div class="jury-platz${note === null ? '' : ' n' + note}${weg ? ' weg' : ''}${dran ? ' dran' : ''}" style="--n:${i}">
    <div class="jury-hand">${weg ? JURY_HAND : ''}</div>
    <div class="jury-puppe">${juryPuppeSvg(j.figur, note)}</div>
    <div class="jury-kelle">${note === null ? '' : note}</div>
    <div class="jury-wurf">${note === 0 || note === 3 ? '<i></i>'.repeat(note === 0 ? 1 : 12) : ''}</div>
    <div class="jury-indizien">${juryBeweisHtml(i)}</div>
  </div>`;
}
/** @param {Juror} j @param {number} i */
function jurySchildHtml(j, i){
  const s = juryState, f = JURY_FIGUREN[j.figur];
  const t = s.phase === 'text' && s.urteil ? s.texte[s.textIdx] : null;
  const note = t && t.noten ? t.noten[i] : null;
  // Fester Spruch je Text und Puppe - ein Neuzeichnen darf ihn nicht wechseln.
  const spruch = note !== null ? JURY_SPRUECHE[note][(s.textIdx * 5 + i * 2 + s.runde + s.juryNr) % JURY_SPRUECHE[note].length]
    : s.phase === 'jury' ? f.gruss : '';
  return `<div class="jury-schild${note === null ? '' : ' n' + note}" style="--n:${i}"><b>${escapeHtml(f.name)}</b><span>${escapeHtml(spruch)}</span></div>`;
}

/** Alles, was die 3D-Buehne wissen muss. Die Noten stehen erst nach dem Urteil darin, die
 *  Regeln nie: das Attribut haengt im Beamerfenster und waere dort nachzulesen. */
function juryStandFuer3d(){
  const s = juryState, t = s.phase === 'text' ? s.texte[s.textIdx] : null, p = t && juryByUid(t.uid);
  return JSON.stringify({ phase:s.phase, start: s.phase === 'intro' ? s.introStart : 0, juryNr:s.juryNr, runde:s.runde, nr:s.textIdx, weg: s.phase === 'entlarvung' ? s.enthuellt : 0,
    figuren: s.jury.map((/** @type {Juror} */ j) => j.figur), namen: s.jury.map((/** @type {Juror} */ j) => JURY_FIGUREN[j.figur].name),
    thema: juryThema(), text: t ? t.text : '', autor: p ? p.label : '', noten: t && s.urteil ? t.noten : null,
    // Die ALTEN Regeln sind entlarvt, die duerfen auf die Leinwand. Die neuen nie.
    finale: s.finale, faktor: juryFaktor(), alt: s.finale ? s.jury.map((/** @type {any} */ j) => juryRegel(j.alt).kurz) : null,
    // hlStart: Davids Satz vor der ersten Karte, {ab, dauer} in Sekunden ab Beginn der Ehrung. Steht von
    // Anfang an da, denn jede Aenderung hier liesse die Ehrung von vorn beginnen.
    ansage: s.ansage, hlStart: jurySchau.start, stimme: s.phase === 'finale' && !!juryStimmen.finale,
    podium: s.phase === 'ehrung' ? juryPodium() : null, zeiten: s.phase === 'ehrung' ? juryEhrungZeiten(juryPodium().length) : null,
    hl: s.phase === 'highlight' ? s.highlights[s.hl] : null });
}
function juryRender(){
  const s = juryState;
  const t = s.phase === 'text' && s.urteil ? s.texte[s.textIdx] : null;
  const sum = t ? jurySumme(t.noten) : -1;
  jurySchauUhr();
  juryRenderPunkte(t);
  setText('jury-runde', s.phase === 'done' ? 'Spielende'
    : s.phase === 'ehrung' || s.phase === 'highlight' ? '' : s.finale ? `Finale · Satz ${s.runde + 1} von ${juryRunden()}`
    : `${s.juryAnzahl > 1 ? `Jury ${s.juryNr + 1} · ` : ''}Runde ${s.runde + 1} von ${juryRundenGesamt()}`);
  setHtml('jury-buehne', `<div class="jury-licht"></div>
    <div class="jury-blatt">${juryBlattHtml()}</div>
    <div class="jury-plaetze">${s.jury.map(juryPlatzHtml).join('')}</div>
    <div class="jury-leiste">${s.jury.map(jurySchildHtml).join('')}</div>
    <div class="jury-vorhang l"></div><div class="jury-vorhang r"></div><div class="jury-borte"></div>`);
  const b = document.getElementById('jury-buehne');
  if (b) b.dataset.spiel = juryStandFuer3d();
  if (b) b.className = 'jury-buehne p-' + s.phase + (t ? ' urteil' : '') + (s.finale ? ' finale' : '')
    + (sum >= 8 ? ' jubel' : '') + (t && sum <= 1 ? ' sturz' : '') + (s.phase === 'done' ? ' jubel' : '');
  juryFortschrittZeigen();
  updateGamemaster();
  JURY_MUSIK.anwerfen();
}
function juryFortschrittZeigen(){
  const s = juryState;
  if (s.phase !== 'schreiben' && s.phase !== 'stimmen') return;
  setHtml('jury-wer', s.players.filter((/** @type {JurySpieler} */ p) => s.phase === 'schreiben' || p.key)
    .map((/** @type {JurySpieler} */ p) => `<span class="${juryFertig(p) ? 'da' : ''}">${escapeHtml(p.label)}</span>`).join(''));
}

/* ── Editor ────────────────────────────────────────────────────────────── */

let juryBulkVisible = false;
function renderJuryEditor(){
  const n = juryData.themen.length;
  setHtml('jury-editor', `<div class="editor-toolbar">
      <span class="pih-card-head">${n} ${n === 1 ? 'Thema' : 'Themen'}</span>
      <button class="btn btn-secondary btn-xs" onclick="juryToggleBulk()">${juryBulkVisible ? '✕ Abbrechen' : '⇊ Mehrere einfügen'}</button>
    </div>
    <div class="hint-line">Gut sind Themen, auf die jeder in einem Satz antworten kann.</div>
    ${juryBulkVisible ? bulkPanelHtml({ id:'jury-bulk-text', label:'Ein Thema pro Zeile.', placeholder:'Warum kommst du zu spät?&#10;Was steht auf deinem Grabstein?', onAdd:'juryBulkAdd()' }) : ''}
    ${juryData.themen.map((t, i) => `<div class="jury-zeile"><span>${i + 1}.</span>
      <input type="text" id="jury-t-${i}" value="${escAttr(t)}" placeholder="Thema" maxlength="120" oninput="jurySetThema(${i}, this.value)">
      <button tabindex="-1" class="btn btn-danger" onclick="juryDeleteThema(${i})" title="Löschen">🗑</button></div>`).join('')
      || '<div class="hint-line">Noch keine Themen — „+ Thema“ oder „Mehrere einfügen“.</div>'}`);
}
/** @param {number} i @param {string} v */
function jurySetThema(i, v){ juryData.themen[i] = v; jurySave(); }
function juryAddThema(){
  juryData.themen.push('');
  jurySave(); renderJuryEditor();
  const el = document.getElementById('jury-t-' + (juryData.themen.length - 1));
  if (el) el.focus();
}
/** @param {number} i */
function juryDeleteThema(i){
  if (!confirm('Thema löschen?')) return;
  juryData.themen.splice(i, 1);
  jurySave(); renderJuryEditor();
}
function juryToggleBulk(){ juryBulkVisible = !juryBulkVisible; renderJuryEditor(); }
function juryBulkAdd(){
  const lines = bulkLines('jury-bulk-text');
  if (!lines || !lines.length) return;
  juryData.themen = juryData.themen.concat(lines.map(l => l.slice(0, 120)));
  juryBulkVisible = false;
  jurySave(); renderJuryEditor();
}

/* ── Speichern ─────────────────────────────────────────────────────────── */

function exportJury(){ downloadJSON(juryData, 'die-jury-spinnt.json'); }
/** @param {any} e */
function importJury(e){
  readJsonFile(e, (/** @type {any} */ d) => {
    const list = Array.isArray(d) ? d : d && d.themen;
    if (!Array.isArray(list)) throw new Error('Datei braucht ein Array "themen"');
    juryData = { themen: list.filter(t => typeof t === 'string' && t.trim()).map(t => t.trim().slice(0, 120)) };
    jurySave(); renderJuryEditor();
  });
}
function jurySave(){ return storeSaveData('juryData', juryData, 'Die Themen (Die Jury spinnt)'); }
function juryLoad(){
  const d = storeGetJson('juryData');
  if (d && Array.isArray(d.themen)) juryData = { themen: d.themen.filter((/** @type {any} */ t) => typeof t === 'string') };
}
juryLoad();
function jurySaveSettings(){
  storeSetJson('jurySettings', { runden:juryState.runden, anzahl:juryState.juryAnzahl, zeit:juryState.roundTime, v:3, finale: juryState.mitFinale ? 'an' : 'aus', tourMode:fieldVal('jury-tour-mode') });
}
function juryLoadSettings(){
  const s = storeGetJson('jurySettings');
  if (!s) return;
  if (s.runden != null) fieldSet('jury-rounds', s.runden);
  // Bis v:3 waren zwei Jurys die Vorgabe. Seit dem Finale: drei gleiche Runden, dann Runde vier.
  if (s.anzahl != null) fieldSet('jury-count', (s.v || 0) < 3 && s.anzahl === 2 ? 1 : s.anzahl);
  // Bis v:2 waren 60 die Vorgabe und standen bei jedem im Speicher, gewaehlt oder nicht.
  if (s.zeit != null) fieldSet('jury-time', !s.v && s.zeit === 60 ? 90 : s.zeit);
  if (s.finale === 'an' || s.finale === 'aus') fieldSet('jury-finale', s.finale);
  if (s.tourMode === 'team' || s.tourMode === 'einzel') fieldSet('jury-tour-mode', s.tourMode);
}

/* ── Intro und Anleitung ───────────────────────────────────────────────── */

function juryIntroThenGame(){
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const old = document.querySelector('.black-backdrop');
  if (old) old.remove();
  addBlackBackdrop();
  openGamemaster();
  runIntroThen(() => {
    const ov = document.createElement('div');
    ov.className = 'intro-overlay';
    ov.innerHTML = `<div class="game-intro-sign" data-jury>${gameCardIcon('jury')}</div>`;
    document.body.appendChild(ov);
    juryStimmeLaden();
    ov.addEventListener('click', () => closeOverlay(ov, () => juryIntroBereit(da => { if (da) juryIntroStart(); else runTutorial(juryTutorialSlides(), juryShowTitle); })));
  });
}
/* ── Das Intro ─────────────────────────────────────────────────────────────
   Eine Minute Film auf der 3D-Buehne (tools/jury3d/intro.mjs), erklaert die Regeln und
   ersetzt die Anleitungstafeln. Er ist eine Phase wie jede andere: der Beamer spielt, was
   in data-spiel steht. Ohne 3D-Buehne kommen die Tafeln wie bisher.

   Stimme: Datei nach vendor/stimme/ legen und hier eintragen, Laenge wie das Intro, ab
   Sekunde 0 mitlaufend. Leer = Untertitel am Beamer. */
const JURY_INTRO_STIMME = 'vendor/stimme/jury-intro.mp3?v=4';
/** @type {AudioBuffer|null} */
let juryStimmeDa = null;
let juryStimmeFehlt = false;
/** Kann der Film mit Ton anfangen? Er plant ihn beim Start fuer die ganze Minute ein: war die Quelle da noch nicht wach
 *  oder die Stimme noch nicht geladen, blieb alles stumm (David, 31.12.2026). */
function juryTonBereit(){ const c = SFX.ctx(); return !c || (c.state === 'running' && (!JURY_INTRO_STIMME || !!juryStimmeDa || juryStimmeFehlt)); }
function juryStimmeLaden(){
  const ctx = SFX.ctx();
  if (ctx) Object.keys(JURY_STIMMEN).forEach(k => {
    if (JURY_STIMMEN[k] && !juryStimmen[k]) fetch(JURY_STIMMEN[k]).then(r => r.ok ? r.arrayBuffer() : Promise.reject(new Error('HTTP ' + r.status))).then(b => ctx.decodeAudioData(b))
      .then(b => { juryStimmen[k] = b; }).catch(e => console.warn('Ansage ' + k + ':', e.message));
  });
  if (!JURY_INTRO_STIMME || juryStimmeDa || !ctx) return;
  juryStimmeFehlt = false;
  fetch(JURY_INTRO_STIMME).then(r => r.ok ? r.arrayBuffer() : Promise.reject(new Error('HTTP ' + r.status))).then(b => ctx.decodeAudioData(b))
    .then(b => { juryStimmeDa = b; }).catch(e => { juryStimmeFehlt = true; console.warn('Stimme zum Jury-Intro:', e.message); });
}
/** Holt sich der Beamer (mainscreen/jury.js), damit Stimme und Geraeusche auf einer Uhr laufen. */
function juryStimmeBuffer(){ return juryStimmeDa; }
/** Steht die 3D-Buehne? Sie laedt noch, wenn das Beamerfenster gerade erst aufging.
 *  @param {(da:boolean) => void} weiter */
function juryIntroBereit(weiter){
  let daSeit = 0;
  const bis = Date.now() + 20000;   // unter Last braucht der Aufbau laenger; vorher kamen nach 6 s die Anleitungstafeln
  (function warte(){
    /** @type {any} */ let w = null;
    try { w = boardWin && !boardWin.closed ? boardWin : null; } catch { /* Fenster zu */ }
    const st = w ? w.jury3dStatus : 'aus';
    if (st === 'da' && (juryTonBereit() || Date.now() > (daSeit = daSeit || Date.now()) + 5000)) return weiter(true);   // danach holt mainscreen/jury.js den Ton nach
    if (st === 'aus' || Date.now() > bis) return weiter(false);
    setTimeout(warte, 120);
  })();
}
function juryIntroStart(){
  if (!juryState.active) return;
  juryState.introStart = Date.now();
  juryState.phase = 'intro';
  showScreen('jury-screen');
  juryRender();
  fadeOutBackdrop(document.querySelector('.black-backdrop'));
}
/** Knopf im GM-Fenster: nach dem Titel weiter, oder mittendrin ueberspringen. Gleich zum Thema: die
 *  Vorstellung ('jury') hat der Film schon erledigt, sie kommt erst wieder mit der zweiten Jury. */
function juryIntroWeiter(){ if (juryState.phase === 'intro') juryPhase('thema'); }
function juryShowTitle(){
  showClickOverlay('welcome-overlay overlay-enter', `
    <div class="game-title-sign">${gameCardIcon('jury')}</div>
    <div class="welcome-line1">Vorhang auf</div>
    <div class="welcome-line2">Die Jury spinnt</div>
  `, 1800, () => {
    showScreen('jury-screen');
    juryRender();
    fadeOutBackdrop(document.querySelector('.black-backdrop'));
  });
}
function showJuryTutorial(){ runTutorial(juryTutorialSlides()); }
function juryTutorialSlides(){
  const puppe = (/** @type {string} */ k, /** @type {number} */ n) => `<div class="jury-tut-puppe"><div>${juryPuppeSvg(k, n)}</div><b class="n${n}">${n}</b></div>`;
  const runden = Math.max(1, Math.min(5, parseInt(fieldVal('jury-rounds'), 10) || 3));
  return [
    `<div class="jury-tut-reihe">${puppe('oma', 3)}${puppe('kroko', 0)}${puppe('koenig', 2)}</div>
     <div class="tut-big tut-gold" style="font-size:3rem;">Die Jury spinnt</div>
     <div class="tut-sub">Drei Puppen. Drei geheime, bescheuerte Regeln.</div>`,
    `<div class="tut-big tut-white" style="font-size:2.3rem;">Alle schreiben einen Satz</div>
     <div class="tut-sub">Zum selben Thema, jeder auf seinem Handy.<br>Jede Puppe gibt dafür <b>0 bis 3 Punkte</b> — und sagt nicht, warum.</div>`,
    `<div class="jury-tut-reihe"><div class="jury-tut-satz">Käsekuchen klaut keiner.</div>${puppe('hexe', 3)}</div>
     <div class="jury-tut-reihe"><div class="jury-tut-satz">Das war ich nicht.</div>${puppe('hexe', 0)}</div>
     <div class="tut-sub">Was mag Hexe Hilde? Vielleicht das <b>K</b>. Vielleicht hat sie Hunger.<br>Probiert es in der nächsten Runde aus: ${runden === 1 ? 'Es gibt nur eine.' : `Die Regeln bleiben <b>${runden} Runden</b> gleich.`}</div>`,
    `<div class="tut-big tut-white" style="font-size:2.3rem;">Der lustigste Text</div>
     <div class="tut-sub">Nach jeder Runde stimmt ihr ab.<br>Jede Stimme bringt <b>${JURY_STIMME} Punkte</b>. Buchstabensalat gewinnt also nicht.</div>`,
    `<div class="tut-big tut-gold" style="font-size:2.6rem;">Entlarvt sie!</div>
     <div class="tut-sub">Du glaubst, du kennst eine Regel? Tippe sie im Handy an.<br>
       Früh richtig bringt <b>${2 * runden} Punkte</b>, später weniger. Falsch kostet <b>${-JURY_FEHLTIPP}</b>.<br>
       Pro Puppe hast du nur einen Versuch.</div>`,
    ...(fieldVal('jury-finale') === 'aus' ? [] : [`<div class="tut-big tut-gold" style="font-size:2.6rem;">Das Finale</div>
     <div class="tut-sub">Dieselben Puppen, aber <b>jede Regel ist ein bisschen verrutscht</b>.<br>Zwei Sätze. Der letzte zählt <b>doppelt</b>.</div>`]),
  ];
}

/* ── Gamemaster-Panel ──────────────────────────────────────────────────── */

/** @param {string} pfx */
function juryGmControlsHtml(pfx){
  const s = juryState;
  const gold = (/** @type {string} */ fn, /** @type {string} */ t) => `<button class="gm-btn gm-gold" onclick="${pfx}${fn}">${t}</button>`;
  let b = '';
  if (s.phase === 'intro') b += `<button class="gm-btn gm-gold" onclick="${pfx}juryIntroWeiter()">Weiter zum Thema</button>`;
  if (s.phase === 'jury' || s.phase === 'finale') b += `<button class="gm-btn gm-gold" onclick="${pfx}juryZeigeThema()">Thema zeigen</button>`;
  if (s.phase === 'thema') b += `<button class="gm-btn gm-gold" onclick="${pfx}juryOeffnen()">Handys öffnen</button>
    <button class="gm-btn gm-gray" onclick="${pfx}juryAnderesThema()">Anderes Thema</button>`;
  if (s.phase === 'schreiben') b += `<button class="gm-btn gm-gold" onclick="${pfx}juryEinsammeln()">Texte einsammeln</button>`
    + (s.roundTime ? `<button class="gm-btn gm-gray" onclick="${pfx}juryStartTimer()">⏱ Zeit neu</button>` : '');
  if (s.phase === 'text') b += !s.urteil ? `<button class="gm-btn gm-gold" onclick="${pfx}juryUrteil()">Jury urteilt</button>`
    : s.textIdx + 1 < s.texte.length ? `<button class="gm-btn gm-gold" onclick="${pfx}juryNaechsterText()">Nächster Text →</button>`
    : `<button class="gm-btn gm-gold" onclick="${pfx}juryStimmenAuf()">Abstimmung öffnen</button>`;
  if (s.phase === 'stimmen') b += `<button class="gm-btn gm-gold" onclick="${pfx}juryStandZeigen()">Auszählen</button>`;
  if (s.phase === 'stand') b += `<button class="gm-btn gm-gold" onclick="${pfx}juryNaechsteRunde()">${s.runde + 1 < juryRunden() ? (s.finale ? 'Letzter Satz: doppelt →' : 'Nächste Runde →') : 'Zur Entlarvung'}</button>`;
  if (s.phase === 'entlarvung') b += s.enthuellt < s.jury.length
    ? gold(`juryEntlarven(${s.enthuellt})`, escapeHtml(JURY_FIGUREN[s.jury[s.enthuellt].figur].name) + ' entlarven')
    : `<button class="gm-btn gm-gold" onclick="${pfx}juryNaechsteJury()">${s.finale || (s.juryNr + 1 >= s.juryAnzahl && !s.mitFinale) ? 'Zur Siegerehrung' : s.juryNr + 1 < s.juryAnzahl ? 'Nächste Jury →' : 'Zum Finale'}</button>`;
  if (s.phase === 'ehrung') b += gold('juryHighlight(0,true)', s.highlights.length ? 'Highlights zeigen' : 'Endstand');
  if (s.phase === 'highlight') b += gold(`juryHighlight(${s.hl + 1},true)`, s.hl + 1 < s.highlights.length ? 'Nächstes Highlight →' : 'Endstand');
  // Der Endstand kommt auch von selbst: wer da gerade „Endstand" druecken wollte, landete sonst im Menue.
  const zu = (/** @type {string} */ html) => Date.now() - jurySchau.seit < JURY_KLICKSPERRE ? html.replace(/<button /g, '<button disabled ') : html;
  if (s.phase === 'done') return zu(tournamentEndButtonHtml(pfx)
    + `<button class="gm-btn gm-gold" onclick="${pfx}gmShowScreen('jury-setup-screen')">Nochmal</button>
       <button class="gm-btn gm-gray" onclick="${pfx}gmShowScreen('menu-screen')">Zum Menü</button>`);
  b += hostMitKnopf('jury', pfx);
  if (juryUndoStack.can()) b += `<button class="gm-btn gm-orange" onclick="${pfx}juryUndo()">↩ Undo</button>`;
  if (s.phase !== 'intro') b += `<button class="gm-btn gm-gray" onclick="${pfx}juryMusikUmschalten()">🎵 Musik ${JURY_MUSIK.an ? 'aus' : 'an'}</button>`;
  return b;
}

function updateGamemasterJury(){
  const s = juryState;
  const phasen = { intro:'Intro', jury:'Vorstellung', thema:'Thema', schreiben:'Schreiben', text:'Urteil', stimmen:'Abstimmung', stand:'Rundenstand', entlarvung:'Entlarvung', finale:'Finale', ehrung:'Siegerehrung', highlight:'Highlights', done:'Spielende' };
  // Die Regeln stehen hier IMMER - auf der Leinwand erst bei der Entlarvung.
  let body = `<div class="question">${escapeHtml(juryThema())}</div>
    <div class="answer-list">${s.jury.map((/** @type {Juror} */ j) => `<div class="answer"><span class="text">${escapeHtml(JURY_FIGUREN[j.figur].name)}</span><span class="pts">${escapeHtml(juryRegel(j.regel).kurz)}</span></div>`).join('')}</div>`;
  if (s.phase === 'ehrung' || s.phase === 'highlight') body = `<div class="hint-line">Highlights: ${s.highlights.map((/** @type {any} */ h, /** @type {number} */ i) => (s.phase === 'highlight' && i === s.hl ? '<b>' + escapeHtml(h.titel) + '</b>' : escapeHtml(h.titel))).join(' · ')}</div>
    <div class="hint-line">▶ Läuft von selbst bis zum Endstand, jede Karte mindestens ${JURY_KARTE} Sekunden. Der Knopf springt vor.</div>`;
  if (s.phase === 'schreiben'){
    const f = juryFortschritt();
    body += `<div class="hint-line" style="margin-top:10px;">Abgegeben: <b>${f.done}/${f.total}</b> · Beim Einsammeln zählt auch, was noch nicht abgeschickt ist.</div>
      ${s.players.filter((/** @type {JurySpieler} */ p) => !p.key || !juryFertig(p) || s.hostTexte[p.uid]).map((/** @type {JurySpieler} */ p) => `<div class="panel-row" style="align-items:center;gap:8px;margin-bottom:6px;">
        <span style="min-width:110px;font-weight:700;font-size:.8rem;">${escapeHtml(p.label)}</span>
        <input type="text" maxlength="${JURY_MAX_TEXT}" placeholder="${p.key ? 'schreibt am Handy — oder hier eintragen' : 'Gast: hier eintragen'}" value="${escAttr(s.hostTexte[p.uid] || '')}"
          onchange="opener.juryHostText(${escJsArg(p.uid)}, this.value)"
          style="flex:1;padding:9px 12px;border-radius:8px;border:1.5px solid rgba(255,255,255,.15);background:rgba(0,0,0,.35);color:#fff;font-family:inherit;outline:none;"></div>`).join('')}`;
  }
  if (s.phase === 'text') body += `<div class="answer-list" style="margin-top:10px;">${s.texte.map((/** @type {JuryText} */ t, /** @type {number} */ i) => {
    const p = juryByUid(t.uid);
    return `<div class="answer" style="${i === s.textIdx ? 'outline:2px solid #FFD23F;' : t.noten ? 'opacity:.55;' : ''}"><span class="text">${escapeHtml(p ? p.label : '')}: ${escapeHtml(t.text)}</span>
      <span class="pts">${t.noten ? t.noten.join(' + ') : s.texte.length > 1 ? `<button class="gm-btn gm-gray" onclick="opener.juryTextWeg(${escJsArg(t.uid)})" title="Kommt nicht auf die Leinwand, 0 Punkte">Weglassen</button>` : ''}</span></div>`;
  }).join('')}</div>`;
  if (s.phase === 'stimmen'){
    const f = juryFortschritt();
    body += `<div class="hint-line" style="margin-top:10px;">Abgestimmt: <b>${f.done}/${f.total}</b> · Ein richtiger Verdacht bringt jetzt ${juryTippWert()} Punkte.</div>`;
  }
  const gmHtml = `<!DOCTYPE html>
<html><head><meta charset="UTF-8">
<meta name="color-scheme" content="dark">
<link href="${FONT_BASE}inter_bebas-neue-015060.css" rel="stylesheet">
<style>${GM_SHARED_CSS}
  .money{display:flex;justify-content:space-between;gap:10px;font-size:.85rem;margin-bottom:3px;}
  .money strong{color:#FFD23F;}
</style></head><body>
  ${gmHeaderHtml('Gamemaster', `Die Jury spinnt · ${/** @type {any} */ (phasen)[s.phase]}${['done', 'ehrung', 'highlight'].includes(s.phase) ? '' : ` · ${s.finale ? 'Finale, Satz' : 'Runde'} ${s.runde + 1}/${juryRunden()}`}`)}
  <div class="gm-body">
  <div class="gm-main">${hostMit() ? hostMitHaupt('jury') : body}</div>
  <div class="gm-side">
  <div class="panel">
    <div class="panel-head"><span>🏆 Wertung</span></div>
    ${[...s.players].sort((a, b) => b.score - a.score).map(p => `<div class="money"><span>${escapeHtml(p.label)}</span><strong>${p.score}</strong></div>`).join('')}
    ${s.phase === 'schreiben' && s.roundTime ? `<div class="hint-line">${s.timeUp ? 'Zeit abgelaufen — bitte einsammeln, es fehlt noch etwas.' : s.timerInt ? '⏱ Zeit läuft, danach wird von selbst eingesammelt.' : ''}</div>` : ''}
  </div>
  ${gmNotesPanelHtml()}
  </div>
  </div>
  <div class="gm-actions">${juryGmControlsHtml('opener.')}</div>
</body></html>`;
  commitGamemasterHtml(gmHtml);
}
