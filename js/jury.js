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
/** Puppen, die es in 3D gibt (tools/jury3d/szene.mjs). Nur sie werden besetzt; die
 *  uebrigen fuenf Figuren kommen dazu, sobald sie gebaut sind. */
const JURY_IN_3D = ['kroko', 'oma', 'koenig'];

/** @typedef {{uid:string,label:string,name:string,avatar:any,color:any,key:string|null,score:number}} JurySpieler */
/** @typedef {{figur:string,regel:string,optionen:string[]}} Juror */
/** @typedef {{uid:string,text:string,noten:number[]|null,weg:boolean}} JuryText */
/** @typedef {{id:string,gruppe:string,kurz:string,lang:string,note:(t:string)=>number}} JuryRegel */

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
  runden:3, juryAnzahl:2, roundTime:60,
  /* jury → thema → schreiben → text (je Text erst ohne, dann mit Urteil)
     → stimmen → stand → naechste Runde … → entlarvung → naechste Jury … → done */
  phase:'jury',
  juryNr:0, runde:0,
  /** @type {Juror[]} */ jury:[],
  /** @type {JuryText[]} */ texte:[],
  textIdx:0, urteil:false,
  round:0, eingaben:{}, hostTexte:{},
  verlauf:[], tipps:{}, stand:[], enthuellt:0, benutzt:[],
  timer:0, timerInt:null, timeUp:false, bericht:'',
};

/* ── Die geheimen Regeln ───────────────────────────────────────────────────
   Jede gibt 0 bis 3. Eine Jury bekommt nie zwei Regeln aus derselben Gruppe
   ("kurz" und "lang" schloessen sich aus). Laenge und Buchstaben geben bei
   jedem Text eine abgestufte Note - an ihnen kommt man voran; die dritte
   Puppe aus Inhalt oder Form ist die harte Nuss (juryNeueBesetzung). */

/** @param {string} t @returns {string[]} */
function juryWoerter(t){ return String(t).match(/[A-Za-zÄÖÜäöüßéèàç0-9]+(?:[-'’][A-Za-zÄÖÜäöüß0-9]+)*/g) || []; }
/** Anzahl → Note: ab `drei` gibt es 3, ab `zwei` 2, ab `eins` 1.
 *  @param {number} n @param {number} eins @param {number} zwei @param {number} drei */
function juryStufe(n, eins, zwei, drei){ return n >= drei ? 3 : n >= zwei ? 2 : n >= eins ? 1 : 0; }
/** Weniger ist besser. @param {number} n @param {number} drei @param {number} zwei @param {number} eins */
function juryWenig(n, drei, zwei, eins){ return n <= drei ? 3 : n <= zwei ? 2 : n <= eins ? 1 : 0; }

/** Fuer seltene Zutaten (Tiere, Zahlen, Kommas): schon die erste bringt 2.
 *  Mit 1/2/3 gab es in 20 Beispieltexten zu 80-95 % null Punkte - Runde 1
 *  verriet dann nichts. @param {number} n */
function juryFund(n){ return n >= 2 ? 3 : n ? 2 : 0; }

/** Wie viele Woerter gehoeren zum Thema? Kurze Stichwoerter muessen das ganze
 *  Wort sein (samt Beugung), sonst steckte "Ei" in "mein" und "Hunde" in
 *  "hundert". Ab sechs Buchstaben duerfen sie irgendwo im Wort stehen.
 *  Vorsatz `*`: trotz Kuerze ueberall ("Nudelsalat"). Vorsatz `=`: nur genau
 *  so ("Reis", nicht "Reise"; "Wein", nicht "weinen").
 *  @param {string} t @param {string} liste */
function juryTreffer(t, liste){
  const st = liste.split(' ');
  return juryWoerter(t.toLowerCase()).filter(w => st.some(s =>
    s[0] === '=' ? w === s.slice(1) : s[0] === '*' ? w.includes(s.slice(1)) : s.length >= 6 ? w.includes(s) : (w === s || (w.startsWith(s) && /^(e|n|en|s|es|er|chen)$/.test(w.slice(s.length)))))).length;
}
const JURY_ESSEN = '*brot brötchen *käse *wurst *pizza pasta *nudel nudeln *salat *suppe döner pommes burger =ei eier kuchen *torte keks kekse schoko schokolade eis apfel äpfel banane tomate tomaten gurke kartoffel kartoffeln zwiebel knoblauch =reis fisch *fleisch schnitzel bratwurst currywurst senf ketchup mayo butter milch bier =wein kaffee tee saft wasser honig marmelade nutella pudding joghurt müsli erbse erbsen bohne bohnen möhre karotte spinat pilz pilze speck schinken steak gulasch knödel spätzle brezel waffel pfannkuchen zucker salz pfeffer öl essig obst gemüse frühstück mittagessen abendessen essen snack chips lakritz bonbon gummibärchen hähnchen nugget nuggets mehl sahne cola limo limonade leberkäse sauerkraut melone ananas zitrone orange erdbeere kirsche traube nuss nüsse';
const JURY_TIERE = 'hund hunde katze katzen kater maus mäuse ratte pferd kuh kühe schwein schweine schaf schafe ziege huhn hühner hahn ente enten gans gänse taube tauben vogel vögel adler eule papagei fisch hai wal delfin krake qualle krebs schnecke wurm würmer spinne ameise biene wespe =fliege mücke käfer raupe schmetterling frosch frösche kröte schlange krokodil dino dinosaurier schildkröte löwe tiger bär bären wolf wölfe fuchs füchse hase hasen igel dachs affe affen gorilla elefant giraffe zebra nashorn nilpferd kamel lama alpaka esel panda koala känguru pinguin robbe eisbär hamster meerschweinchen einhorn drache tier tiere dackel mops pudel elch hirsch reh wildschwein flamingo';
const JURY_FAMILIE = 'oma opa mama papa mutter vater mutti vati bruder brüder schwester geschwister onkel tante cousin cousine neffe nichte sohn söhne tochter töchter kind kinder baby enkel schwager schwägerin schwiegermutter schwiegervater großmutter großvater eltern ehemann ehefrau mann frau zwilling zwillinge familie uroma stiefvater';
const JURY_KOERPER = 'kopf haar haare auge augen nase ohr ohren mund zahn zähne zunge hals nacken schulter arm arme hand hände finger daumen bauch rücken po popo hintern arsch bein beine knie fuß füße zeh zehen herz leber niere lunge magen darm blut haut knochen gesicht stirn kinn bart brust ellenbogen hüfte gehirn hirn achsel wade popel muskel';
const JURY_HOEFLICH = 'bitte danke dankeschön sorry entschuldigung entschuldige verzeihung verzeih leider gern gerne herzlich herzlichen liebe lieber lieb grüße hallo tschüss pardon freundlich geehrte geehrter geehrtes mahlzeit gesundheit prost willkommen tschuldigung höflich hochachtungsvoll moin servus gnädige gnädiger';
const JURY_ZAHLEN = 'null zwei drei vier fünf sechs sieben =acht neun zehn elf zwölf dreizehn zwanzig dreißig vierzig fünfzig hundert tausend million millionen milliarde milliarden dutzend erste zweite dritte einmal zweimal dreimal halb hälfte doppelt';

/** @type {JuryRegel[]} */
const JURY_REGELN = [
  // Länge
  { id:'kurz', gruppe:'laenge', kurz:'Will es kurz', lang:'Je kürzer, desto besser. Bis vier Wörter gibt es alles.',
    note: t => juryWenig(juryWoerter(t).length, 4, 7, 10) },
  { id:'lang', gruppe:'laenge', kurz:'Liebt Gelaber', lang:'Je länger, desto besser. Ab 13 Wörtern gibt es alles.',
    note: t => juryStufe(juryWoerter(t).length, 6, 9, 13) },
  { id:'sieben', gruppe:'laenge', kurz:'Will genau sieben Wörter', lang:'Genau sieben Wörter. Jedes Wort daneben kostet einen Punkt.',
    note: t => Math.max(0, 3 - Math.abs(juryWoerter(t).length - 7)) },
  { id:'langwort', gruppe:'laenge', kurz:'Liebt ellenlange Wörter', lang:'Nur das längste Wort zählt. Ab 15 Buchstaben gibt es alles.',
    note: t => juryStufe(Math.max(0, ...juryWoerter(t).map(w => w.length)), 8, 11, 15) },
  // Buchstaben
  { id:'ohneE', gruppe:'buchstabe', kurz:'Hasst den Buchstaben E', lang:'Je weniger E, desto besser. Ganz ohne gibt es alles.',
    note: t => juryWenig((t.match(/[eéè]/gi) || []).length, 0, 2, 5) },
  { id:'liebtK', gruppe:'buchstabe', kurz:'Liebt den Buchstaben K', lang:'Jedes K zählt. Ab vier gibt es alles.',
    note: t => juryStufe((t.match(/k/gi) || []).length, 1, 2, 4) },
  { id:'stabreim', gruppe:'buchstabe', kurz:'Mag Wörter mit gleichem Anfang', lang:'Je mehr Wörter mit demselben Buchstaben anfangen, desto besser. Ab vier gibt es alles.',
    note: t => { /** @type {Record<string,number>} */ const z = {};
      juryWoerter(t.toLowerCase()).forEach(w => { z[w[0]] = (z[w[0]] || 0) + 1; });
      return juryStufe(Math.max(0, ...Object.values(z)), 2, 3, 4); } },
  { id:'umlaut', gruppe:'buchstabe', kurz:'Steht auf Ä, Ö und Ü', lang:'Jedes Ä, Ö und Ü zählt. Ab zwei gibt es alles.',
    note: t => juryFund((t.match(/[äöü]/gi) || []).length) },
  { id:'doppel', gruppe:'buchstabe', kurz:'Mag Doppelbuchstaben', lang:'tt, ss, mm, nn … jedes Paar zählt. Ab vier gibt es alles.',
    note: t => juryStufe((t.toLowerCase().match(/([a-zäöü])\1/g) || []).length, 1, 2, 4) },
  // Inhalt
  { id:'essen', gruppe:'inhalt', kurz:'Hat immer Hunger', lang:'Jedes Wort zum Essen oder Trinken zählt. Ab zwei gibt es alles.',
    note: t => juryFund(juryTreffer(t, JURY_ESSEN)) },
  { id:'tiere', gruppe:'inhalt', kurz:'Ist tierlieb', lang:'Jedes Tier zählt. Ab zwei gibt es alles.',
    note: t => juryFund(juryTreffer(t, JURY_TIERE)) },
  { id:'familie', gruppe:'inhalt', kurz:'Ist ein Familienmensch', lang:'Oma, Onkel, Schwester … jedes Familienmitglied zählt. Ab zwei gibt es alles.',
    note: t => juryFund(juryTreffer(t, JURY_FAMILIE)) },
  { id:'koerper', gruppe:'inhalt', kurz:'Interessiert sich für Körperteile', lang:'Nase, Knie, Hintern … jedes Körperteil zählt. Ab zwei gibt es alles.',
    note: t => juryFund(juryTreffer(t, JURY_KOERPER)) },
  { id:'ich', gruppe:'inhalt', kurz:'Kann Egoisten nicht leiden', lang:'Jedes „ich, mich, mir, mein“ kostet. Ganz ohne gibt es alles.',
    note: t => juryWenig(juryWoerter(t.toLowerCase()).filter(w => /^(ich|mich|mir|mein(e|er|en|em|es)?)$/.test(w)).length, 0, 1, 2) },
  { id:'hoeflich', gruppe:'inhalt', kurz:'Besteht auf Höflichkeit', lang:'Bitte, danke, leider, Entschuldigung … ab zwei höflichen Wörtern gibt es alles.',
    note: t => juryFund(juryTreffer(t, JURY_HOEFLICH)) },
  // Form
  { id:'zahl', gruppe:'form', kurz:'Liebt Zahlen', lang:'Jede Zahl zählt, als Ziffer oder ausgeschrieben. Ab zwei gibt es alles.',
    note: t => juryFund((t.match(/\d+/g) || []).length + juryTreffer(t, JURY_ZAHLEN)) },
  { id:'frage', gruppe:'form', kurz:'Will etwas gefragt werden', lang:'Endet der Text mit einem Fragezeichen, gibt es alles. Steht es mittendrin, zwei Punkte.',
    note: t => /\?[\s"“”'!.]*$/.test(t) ? 3 : t.includes('?') ? 2 : 0 },
  { id:'ausruf', gruppe:'form', kurz:'Mag es, angeschrien zu werden', lang:'Jedes Ausrufezeichen und jedes Wort in GROSSBUCHSTABEN zählt. Ab zwei gibt es alles.',
    note: t => juryFund((t.match(/!/g) || []).length + juryWoerter(t).filter(w => /[A-ZÄÖÜ]{2}/.test(w) && w === w.toUpperCase()).length) },
  { id:'komma', gruppe:'form', kurz:'Liebt Kommas', lang:'Jedes Komma zählt. Ab zwei gibt es alles.',
    note: t => juryFund((t.match(/,/g) || []).length) },
  { id:'echo', gruppe:'form', kurz:'Will alles doppelt hören', lang:'Je öfter dasselbe Wort vorkommt, desto besser. Ab dreimal gibt es alles.',
    note: t => { /** @type {Record<string,number>} */ const z = {};
      juryWoerter(t.toLowerCase()).forEach(w => { z['w' + w] = (z['w' + w] || 0) + 1; });
      return juryFund(Math.max(0, ...Object.values(z)) - 1); } },
];
/** @param {string} id @returns {JuryRegel} */
function juryRegel(id){ return JURY_REGELN.find(r => r.id === id) || JURY_REGELN[0]; }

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
  stopRoundClock(juryState, 'jury-timer');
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
    runden: zahl('jury-rounds', 3, 1, 5), juryAnzahl: zahl('jury-count', 2, 1, 3), roundTime: zahl('jury-time', 60, 0, 600),
    phase:'jury', juryNr:0, runde:0, jury:[], texte:[], textIdx:0, urteil:false,
    round: juryState.round || 0, eingaben:{}, hostTexte:{},
    verlauf:[], tipps:{}, stand:[], enthuellt:0, benutzt:[],
    timer:0, timerInt:null, timeUp:false, bericht:'',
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
    const falsch = shuffled(JURY_REGELN.map(r => r.id).filter(id => id !== regel)).slice(0, JURY_OPTIONEN - 1);
    return { figur, regel, optionen: shuffled([regel, ...falsch]) };
  });
  juryState.benutzt = alt.concat(figuren, juryState.jury.map((/** @type {Juror} */ j) => j.regel));
}

function juryQuit(){
  juryStopTimer();
  juryKanalZu();
  juryState.active = false;
  showScreen('menu-screen');
}

/* ── Spielablauf ───────────────────────────────────────────────────────────
   Ein Knopf je Schritt, jeder mit eigener Phasenwache: ein Doppeltipp auf dem
   Gamepad darf nie zwei Schritte ausloesen (BAUPLAN 3.4). Deshalb KEIN
   gemeinsames "Weiter", das je nach Phase etwas anderes taete. */

/** @param {string} phase */
function juryPhase(phase){ juryState.phase = phase; juryKanalAbgleich(); juryRender(); }

function juryThema(){ return juryState.order[juryState.themaPos % Math.max(1, juryState.order.length)] || ''; }
/** @param {string} uid @returns {JurySpieler|null} */
function juryByUid(uid){ return juryState.players.find((/** @type {JurySpieler} */ p) => p.uid === uid) || null; }
/** @param {number[]|null} noten */
function jurySumme(noten){ return noten ? noten.reduce((a, b) => a + b, 0) : 0; }
/** Was ein richtiger Verdacht in dieser Runde bringt. */
function juryTippWert(){ return 2 * (juryState.runden - juryState.runde); }

function juryZeigeThema(){
  if (juryState.phase !== 'jury') return;
  juryUndoStack.save();
  juryPhase('thema');
}
function juryAnderesThema(){
  if (juryState.phase !== 'thema') return;
  juryState.themaPos++;
  juryRender();
}
function juryOeffnen(){
  if (juryState.phase !== 'thema') return;
  juryUndoStack.save();
  juryState.round = nextRoundId(juryState.round);
  juryState.eingaben = {}; juryState.hostTexte = {};
  juryPhase('schreiben');
  if (juryState.roundTime) juryStartTimer();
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
  if (p) p.score += jurySumme(t.noten);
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
    if (p) p.score += n * JURY_STIMME;
    return { uid:t.uid, name:p ? p.label : '?', text:t.text, jury:jurySumme(t.noten), stimmen:n, liebling:n > 0 && n === meiste };
  }).sort((/** @type {any} */ a, /** @type {any} */ b) => (b.jury + b.stimmen * JURY_STIMME) - (a.jury + a.stimmen * JURY_STIMME));
}
function juryStandZeigen(){
  if (juryState.phase !== 'stimmen') return;
  juryUndoStack.save();
  juryAuszaehlen();
  juryPhase('stand');
  SFX.correct();
}
function juryNaechsteRunde(){
  const s = juryState;
  if (s.phase !== 'stand') return;
  juryUndoStack.save();
  s.themaPos++;
  s.texte = []; s.eingaben = {}; s.hostTexte = {}; s.urteil = false; s.textIdx = 0;
  if (s.runde + 1 < s.runden){ s.runde++; juryPhase('thema'); return; }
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
  s.enthuellt++;
  juryRender();
  SFX.tick();
  setTimeout(() => { if (v.richtig.length) SFX.correct(); else SFX.point(); }, 900);
}
function juryNaechsteJury(){
  const s = juryState;
  if (s.phase !== 'entlarvung' || s.enthuellt < s.jury.length) return;
  if (s.juryNr + 1 >= s.juryAnzahl){ juryFinish(); return; }
  juryUndoStack.save();
  s.juryNr++; s.runde = 0; s.verlauf = []; s.tipps = {}; s.stand = []; s.enthuellt = 0;
  juryNeueBesetzung();
  juryPhase('jury');
}
function juryFinish(){
  const s = juryState;
  if (s.phase === 'done') return;
  juryStopTimer();
  s.bericht = tournamentReportTeamless('Die Jury spinnt', s.players, (/** @type {any} */ p) => p.score, fieldVal('jury-tour-mode'));
  s.active = false;
  juryPhase('done');
  SFX.fanfare(true);
}

function juryStartTimer(){ if (juryState.phase === 'schreiben' && juryState.roundTime) startRoundClock(juryState, 'jury-timer'); }
function juryStopTimer(){ juryState.timeUp = false; stopRoundClock(juryState, 'jury-timer'); }

/* Toene zum Urteil, im Takt der CSS-Verzoegerungen (.jury-buehne, --d in
   styles.css: 0,5 s + 1,25 s je Puppe, Summe bei 4,4 s). */
/** @type {number[]} */
let juryTonTimer = [];
/** Spielt der Beamer gerade die 3D-Buehne? */
function jury3dLaeuft(){ try { return !!(boardWin && !boardWin.closed && /** @type {any} */ (boardWin).jury3dAn); } catch { return false; } }
/** Vom Beamerfenster geholt (mainscreen/jury.js): sein eigener AudioContext bliebe stumm. */
function juryTonquelle(){ return SFX.ctx(); }
/** @param {number[]} noten */
function juryUrteilTon(noten){
  juryTonTimer.forEach(clearTimeout);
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
  if (!text){
    k.wert = juryTippWert(); k.fehl = JURY_FEHLTIPP;
    k.texte = juryMitStimmen() ? s.texte.map((/** @type {JuryText} */ t) => ({ uid:t.uid, text:t.text })) : [];
    /** @type {any} */ const alt = {};
    s.players.forEach((/** @type {JurySpieler} */ p) => { if (p.key && s.tipps[p.uid]) alt[p.key] = Object.fromEntries(Object.entries(s.tipps[p.uid]).map(([j, t]) => [j, /** @type {any} */ (t).regel])); });
    k.tipps = alt;
  }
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
    t && p.uid === t.uid ? { ...p, score: p.score - jurySumme(t.noten) } : p);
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
  if (s.phase === 'jury') return kopf(s.juryAnzahl > 1 ? `Jury ${s.juryNr + 1} von ${s.juryAnzahl}` : 'Heute im Gericht')
    + `<div class="jury-gross">${s.juryNr ? 'Neue Regeln!' : 'Die ehrenwerte Jury'}</div><div class="jury-unter">Jede Puppe hat eine geheime Regel. ${s.runden === 1 ? 'Eine Runde' : s.runden + ' Runden'}, um sie zu durchschauen.</div>`;
  if (s.phase === 'thema') return kopf('Das Thema') + `<div class="jury-gross ${juryLaenge(juryThema())}">${escapeHtml(juryThema())}</div>`;
  if (s.phase === 'schreiben') return kopf('Schreibt auf euren Handys') + `<div class="jury-gross ${juryLaenge(juryThema())}">${escapeHtml(juryThema())}</div>
    <div class="jury-wer" id="jury-wer"></div>`;
  if (s.phase === 'text'){
    const t = s.texte[s.textIdx], p = t && juryByUid(t.uid);
    if (!t) return '';
    return kopf(escapeHtml(juryThema())) + `<div class="jury-gross ${juryLaenge(t.text)}">${escapeHtml(t.text)}</div>
      <div class="jury-autor">${escapeHtml(p ? p.label : '')}</div><div class="jury-summe">${s.urteil ? jurySumme(t.noten) : ''}</div>
      ${s.urteil && t.noten ? t.noten.map((/** @type {number} */ n, /** @type {number} */ i) => n ? '' : `<i class="jury-fleck" style="--n:${i}"></i>`).join('') : ''}`;
  }
  if (s.phase === 'stimmen') return kopf('Jetzt urteilt ihr') + `<div class="jury-unter gross">${juryMitStimmen() ? 'Wer war am lustigsten? Und welche' : 'Welche'} Puppe habt ihr durchschaut?</div>
    <div class="jury-liste zitate">${s.texte.map((/** @type {JuryText} */ t) => `<div>${escapeHtml(t.text)}</div>`).join('')}</div>
    <div class="jury-wer" id="jury-wer"></div>`;
  if (s.phase === 'stand') return kopf(`Runde ${s.runde + 1} von ${s.runden}`) + `<div class="jury-liste stand">${s.stand.map((/** @type {any} */ r, /** @type {number} */ i) =>
    `<div class="${r.liebling ? 'liebling' : ''}" style="--i:${i}"><b>${escapeHtml(r.name)}</b><span class="t">${escapeHtml(r.text)}</span>
      <span class="z">${r.stimmen ? `<i>${'♥'.repeat(Math.min(5, r.stimmen))}</i>` : ''}+${r.jury + r.stimmen * JURY_STIMME}</span></div>`).join('')}</div>`;
  if (s.phase === 'entlarvung'){
    if (!s.enthuellt) return kopf('Die Entlarvung') + `<div class="jury-gross">Runter mit den Puppen!</div><div class="jury-unter">Wer hat wen durchschaut?</div>`;
    const i = s.enthuellt - 1, j = s.jury[i], v = juryVerdacht(i);
    const namen = (/** @type {any[]} */ l) => l.map(x => `${escapeHtml(x.name)}&nbsp;<b>${x.punkte > 0 ? '+' : ''}${x.punkte}</b>`).join(', ');
    return kopf(escapeHtml(JURY_FIGUREN[j.figur].name)) + `<div class="jury-gross mittel">${escapeHtml(juryRegel(j.regel).kurz)}</div>
      <div class="jury-unter">${escapeHtml(juryRegel(j.regel).lang)}</div>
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
  return JSON.stringify({ phase:s.phase, juryNr:s.juryNr, runde:s.runde, nr:s.textIdx, weg: s.phase === 'entlarvung' ? s.enthuellt : 0,
    figuren: s.jury.map((/** @type {Juror} */ j) => j.figur), namen: s.jury.map((/** @type {Juror} */ j) => JURY_FIGUREN[j.figur].name),
    thema: juryThema(), text: t ? t.text : '', autor: p ? p.label : '', noten: t && s.urteil ? t.noten : null });
}
function juryRender(){
  const s = juryState;
  const t = s.phase === 'text' && s.urteil ? s.texte[s.textIdx] : null;
  const sum = t ? jurySumme(t.noten) : -1;
  juryRenderPunkte(t);
  setText('jury-runde', s.phase === 'done' ? 'Spielende'
    : `${s.juryAnzahl > 1 ? `Jury ${s.juryNr + 1} · ` : ''}Runde ${s.runde + 1} von ${s.runden}`);
  setHtml('jury-buehne', `<div class="jury-licht"></div>
    <div class="jury-blatt">${juryBlattHtml()}</div>
    <div class="jury-plaetze">${s.jury.map(juryPlatzHtml).join('')}</div>
    <div class="jury-leiste">${s.jury.map(jurySchildHtml).join('')}</div>
    <div class="jury-vorhang l"></div><div class="jury-vorhang r"></div><div class="jury-borte"></div>`);
  const b = document.getElementById('jury-buehne');
  if (b) b.dataset.spiel = juryStandFuer3d();
  if (b) b.className = 'jury-buehne p-' + s.phase + (t ? ' urteil' : '')
    + (sum >= 8 ? ' jubel' : '') + (t && sum <= 1 ? ' sturz' : '') + (s.phase === 'done' ? ' jubel' : '');
  juryFortschrittZeigen();
  updateGamemaster();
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
  storeSetJson('jurySettings', { runden:juryState.runden, anzahl:juryState.juryAnzahl, zeit:juryState.roundTime, tourMode:fieldVal('jury-tour-mode') });
}
function juryLoadSettings(){
  const s = storeGetJson('jurySettings');
  if (!s) return;
  if (s.runden != null) fieldSet('jury-rounds', s.runden);
  if (s.anzahl != null) fieldSet('jury-count', s.anzahl);
  if (s.zeit != null) fieldSet('jury-time', s.zeit);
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
    ov.innerHTML = `<div class="game-intro-sign">${gameCardIcon('jury')}</div>`;
    document.body.appendChild(ov);
    ov.addEventListener('click', () => closeOverlay(ov, () => { runTutorial(juryTutorialSlides(), juryShowTitle); }));
  });
}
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
  ];
}

/* ── Gamemaster-Panel ──────────────────────────────────────────────────── */

/** @param {string} pfx */
function juryGmControlsHtml(pfx){
  const s = juryState;
  const gold = (/** @type {string} */ fn, /** @type {string} */ t) => `<button class="gm-btn gm-gold" onclick="${pfx}${fn}">${t}</button>`;
  let b = '';
  if (s.phase === 'jury') b += `<button class="gm-btn gm-gold" onclick="${pfx}juryZeigeThema()">Thema zeigen</button>`;
  if (s.phase === 'thema') b += `<button class="gm-btn gm-gold" onclick="${pfx}juryOeffnen()">Handys öffnen</button>
    <button class="gm-btn gm-gray" onclick="${pfx}juryAnderesThema()">Anderes Thema</button>`;
  if (s.phase === 'schreiben') b += `<button class="gm-btn gm-gold" onclick="${pfx}juryEinsammeln()">Texte einsammeln</button>`
    + (s.roundTime ? `<button class="gm-btn gm-gray" onclick="${pfx}juryStartTimer()">⏱ Zeit neu</button>` : '');
  if (s.phase === 'text') b += !s.urteil ? `<button class="gm-btn gm-gold" onclick="${pfx}juryUrteil()">Jury urteilt</button>`
    : s.textIdx + 1 < s.texte.length ? `<button class="gm-btn gm-gold" onclick="${pfx}juryNaechsterText()">Nächster Text →</button>`
    : `<button class="gm-btn gm-gold" onclick="${pfx}juryStimmenAuf()">Abstimmung öffnen</button>`;
  if (s.phase === 'stimmen') b += `<button class="gm-btn gm-gold" onclick="${pfx}juryStandZeigen()">Auszählen</button>`;
  if (s.phase === 'stand') b += `<button class="gm-btn gm-gold" onclick="${pfx}juryNaechsteRunde()">${s.runde + 1 < s.runden ? 'Nächste Runde →' : 'Zur Entlarvung'}</button>`;
  if (s.phase === 'entlarvung') b += s.enthuellt < s.jury.length
    ? gold(`juryEntlarven(${s.enthuellt})`, escapeHtml(JURY_FIGUREN[s.jury[s.enthuellt].figur].name) + ' entlarven')
    : `<button class="gm-btn gm-gold" onclick="${pfx}juryNaechsteJury()">${s.juryNr + 1 < s.juryAnzahl ? 'Nächste Jury →' : 'Endstand'}</button>`;
  if (s.phase === 'done') return tournamentEndButtonHtml(pfx)
    + `<button class="gm-btn gm-gold" onclick="${pfx}gmShowScreen('jury-setup-screen')">Nochmal</button>
       <button class="gm-btn gm-gray" onclick="${pfx}gmShowScreen('menu-screen')">Zum Menü</button>`;
  if (juryUndoStack.can()) b += `<button class="gm-btn gm-orange" onclick="${pfx}juryUndo()">↩ Undo</button>`;
  return b;
}

function updateGamemasterJury(){
  const s = juryState;
  const phasen = { jury:'Vorstellung', thema:'Thema', schreiben:'Schreiben', text:'Urteil', stimmen:'Abstimmung', stand:'Rundenstand', entlarvung:'Entlarvung', done:'Spielende' };
  // Die Regeln stehen hier IMMER - auf der Leinwand erst bei der Entlarvung.
  let body = `<div class="question">${escapeHtml(juryThema())}</div>
    <div class="answer-list">${s.jury.map((/** @type {Juror} */ j) => `<div class="answer"><span class="text">${escapeHtml(JURY_FIGUREN[j.figur].name)}</span><span class="pts">${escapeHtml(juryRegel(j.regel).kurz)}</span></div>`).join('')}</div>`;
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
  ${gmHeaderHtml('Gamemaster', `Die Jury spinnt · ${/** @type {any} */ (phasen)[s.phase]}${s.phase === 'done' ? '' : ` · Runde ${s.runde + 1}/${s.runden}`}`)}
  <div class="gm-body">
  <div class="gm-main">${body}</div>
  <div class="gm-side">
  <div class="panel">
    <div class="panel-head"><span>🏆 Wertung</span></div>
    ${[...s.players].sort((a, b) => b.score - a.score).map(p => `<div class="money"><span>${escapeHtml(p.label)}</span><strong>${p.score}</strong></div>`).join('')}
    ${s.phase === 'schreiben' && s.roundTime ? `<div class="hint-line">${s.timeUp ? 'Zeit abgelaufen' : s.timerInt ? '⏱ Zeit läuft' : ''}</div>` : ''}
  </div>
  ${gmNotesPanelHtml()}
  </div>
  </div>
  <div class="gm-actions">${juryGmControlsHtml('opener.')}</div>
</body></html>`;
  commitGamemasterHtml(gmHtml);
}
