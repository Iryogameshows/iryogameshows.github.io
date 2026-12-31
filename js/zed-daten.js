// @ts-check
/* ═══ ZUM ERSTEN, ZUM DUEMMSTEN!: WAS IN DEN KISTEN LIEGT ═══════════════════
   Ein Inhalt ist ein Ding mit einer Herkunft: „Ziege, verflucht“. 55 Dinge mal 40 Herkuenfte sind 2200 Inhalte, deshalb
   sieht man an einem Abend keinen zweimal. Den Wert macht vor allem die Herkunft, damit man beim Luegen weiss, was teuer klingt.
   Bilder: vendor/zed/<id>.webp, gerechnet von tools/kulissen (krimi-ding.mjs), Ausschnitt ZED_AUSSCHNITT der offenen Kiste.
   ════════════════════════════════════════════════════════════════════════ */

/** wert: was das Ding selbst wert ist, in Euro. @type {Record<string,{name:string,wert:number}>} */
const ZED_DINGE = {
  aquarium: { name: 'Aquarium', wert: 150 }, bierkaesten: { name: 'Bierkästen', wert: 100 }, buecherwand: { name: 'Bücherwand', wert: 150 }, dartscheibe: { name: 'Dartscheibe', wert: 50 }, diplom: { name: 'Diplom', wert: 50 },
  dixiklo: { name: 'Dixi-Klo', wert: 100 }, espresso: { name: 'Espressomaschine', wert: 200 }, fluegel: { name: 'Konzertflügel', wert: 300 }, gartenzwerge: { name: 'Gartenzwerge', wert: 50 }, gemaelde: { name: 'Gemälde', wert: 200 },
  heimtrainer: { name: 'Heimtrainer', wert: 50 }, heu: { name: 'Heuballen', wert: 0 }, katzenklo: { name: 'Katzenklo', wert: 0 }, kuehlschrank: { name: 'Kühlschrank', wert: 100 }, luftmatratze: { name: 'Luftmatratze', wert: 0 },
  muellsaecke: { name: 'Müllsäcke', wert: 0 }, palme: { name: 'Palme', wert: 50 }, pokal: { name: 'Pokal', wert: 150 }, schaufensterpuppe: { name: 'Schneiderpuppe', wert: 50 }, solarium: { name: 'Solarium', wert: 150 },
  torte: { name: 'Hochzeitstorte', wert: 100 }, waesche: { name: 'Schmutzwäsche', wert: 0 }, whirlpool: { name: 'Whirlpool', wert: 200 }, ziege: { name: 'Ziege', wert: 100 },
  ananas: { name: 'Ananas', wert: 0 }, banane: { name: 'Banane', wert: 0 }, blockfloete: { name: 'Blockflöte', wert: 50 }, bumerang: { name: 'Bumerang', wert: 50 }, dackel: { name: 'Dackel', wert: 150 }, foehn: { name: 'Föhn', wert: 50 },
  football: { name: 'Football', wert: 50 }, gartenschlauch: { name: 'Gartenschlauch', wert: 0 }, gebiss: { name: 'Gebiss', wert: 50 }, gummistiefel: { name: 'Gummistiefel', wert: 0 }, haarbuerste: { name: 'Haarbürste', wert: 0 },
  hummer: { name: 'Hummer', wert: 100 }, igel: { name: 'Igel', wert: 50 }, kaese: { name: 'Käse', wert: 50 }, kaktus: { name: 'Kaktus', wert: 50 }, kanonenkugel: { name: 'Kanonenkugel', wert: 100 }, karpfen: { name: 'Karpfen', wert: 50 },
  kochtopf: { name: 'Kochtopf', wert: 50 }, kulturbeutel: { name: 'Kulturbeutel', wert: 0 }, melone: { name: 'Melone', wert: 0 }, salami: { name: 'Salami', wert: 50 }, schildkroete: { name: 'Schildkröte', wert: 100 }, schinken: { name: 'Schinken', wert: 100 },
  schlange: { name: 'Schlange', wert: 100 }, schuhe: { name: 'Schuhe', wert: 50 }, taschenlampe: { name: 'Taschenlampe', wert: 50 }, toaster: { name: 'Toaster', wert: 50 }, wecker: { name: 'Wecker', wert: 50 }, wischmopp: { name: 'Wischmopp', wert: 0 },
};
/** Herkunft: Text hinter dem Namen, Wert in Euro. Drei Toepfe, damit in jeder Runde Schaetze und Nieten dabei sind.
 *  @type {Record<'schatz'|'geht'|'niete',[string,number][]>} */
const ZED_HERKUNFT = {
  schatz: [[' von Elvis', 900], [' von Kleopatra', 1900], [' aus dem Bernsteinzimmer', 2200], [' aus purem Gold', 1700], [' von Napoleon', 1300], [' von der Titanic', 1500], [' von Goethe', 1000], [' vom Mond', 1800], [' aus dem Buckingham Palace', 1200],
    [', signiert von Mozart', 1400], [' mit Diamanten', 2000], [' aus der Schatzkammer', 1600], [' von Kaiser Nero', 1100], [', weltweit einmalig', 1000]],
  geht: [[' vom Flohmarkt', 50], [', fast neu', 150], [' aus einer WG', 0], [' mit Brandspuren', 50], [' aus dem Fundbüro', 100], [' von der Schwiegermutter', 100], [' aus einem Kegelverein', 100], [', leicht feucht', 0], [' mit Bedienungsanleitung', 200], [' aus dem Bordbistro', 50], [' von einem Zahnarzt', 250], [', handgeschnitzt', 300], [' aus der Raststätte', 50]],
  niete: [[', verflucht', -500], [' voller Wespen', -400], [', tickt verdächtig', -700], [' aus einem Mordfall', -800], [', noch nicht abbezahlt', -600], [', gehört der Mafia', -1000], [', vom Zoll gesucht', -500], [' mit Schimmel', -300], [', radioaktiv', -900], [', riecht nach Fisch', -200], [', bewohnt', -400], [' mit Strafzettel', -300], [', von Oma zurückgefordert', -400]],
};
/** Ausschnitt der offenen Kiste in Buehnenpunkten, dieselben Zahlen wie in tools/kulissen/szenen/krimi-ding.mjs. */
const ZED_AUSSCHNITT = { x: 40, y: 320, b: 1040, h: 650 };

/** @typedef {{id:string,text:string,wert:number}} ZedInhalt */
/** @param {string} id @param {[string,number]} h @returns {ZedInhalt} */
function zedInhalt(id, h){ return { id, text: ZED_DINGE[id].name + h[0], wert: ZED_DINGE[id].wert + h[1] }; }
/** n Kisten: gut ein Drittel Schaetze, ein Drittel Nieten, dazwischen Kram. Kein Ding und keine Herkunft doppelt.
 *  @param {number} n @param {string[]} schonDa Dinge, die es heute schon gab @returns {ZedInhalt[]} */
function zedFuellen(n, schonDa){
  const frei = Object.keys(ZED_DINGE).filter(id => !schonDa.includes(id)), ids = partieMischen(frei.length >= n ? frei : Object.keys(ZED_DINGE)).slice(0, n);
  const s = Math.max(1, Math.round(n * .36)) + (Math.random() < .3 ? 1 : 0), m = Math.max(1, Math.round(n * .36));
  const arten = partieMischen(ids.map((_, i) => i < s ? 'schatz' : i < s + m ? 'niete' : 'geht')), topf = Object.fromEntries(Object.entries(ZED_HERKUNFT).map(([k, l]) => [k, partieMischen(l)]));
  return ids.map((id, i) => zedInhalt(id, /** @type {[string,number]} */ (topf[arten[i]].pop())));
}
/** Vorschlag fuer eine Luege: klingt wie ein echter Inhalt. @param {string[]} nicht Dinge, die nicht vorkommen sollen @returns {string} */
function zedLuege(nicht){
  const ids = Object.keys(ZED_DINGE).filter(id => !nicht.includes(id)), art = /** @type {('schatz'|'geht'|'niete')[]} */ (['schatz', 'schatz', 'niete', 'niete', 'geht'])[Math.floor(Math.random() * 5)], l = ZED_HERKUNFT[art];
  return zedInhalt(ids[Math.floor(Math.random() * ids.length)], l[Math.floor(Math.random() * l.length)]).text;
}
/** Wer schaut in welche zwei Kisten? Moeglichst gleichmaessig, nie zweimal dieselbe, nie zwei Leute mit demselben Paar, solange es geht.
 *  @param {number} leute @param {number} kisten @returns {[number,number][]} */
function zedPaare(leute, kisten){
  let best = /** @type {[number,number][]} */ ([]), wert = Infinity;
  for (let v = 0; v < 60; v++){
    const l = Array.from({ length: Math.ceil(leute * 2 / kisten) }, () => partieMischen([...Array(kisten).keys()])).flat(), p = /** @type {[number,number][]} */ ([]);
    for (let i = 0; i < leute; i++){ const a = /** @type {number} */ (l.shift()), j = l.findIndex(x => x !== a); p.push([a, j < 0 ? (a + 1) % kisten : l.splice(j, 1)[0]]); }
    const k = p.map(([a, b]) => Math.min(a, b) + '-' + Math.max(a, b)), z = Array(kisten).fill(0); p.flat().forEach(x => { z[x]++; });
    const w = (k.length - new Set(k).size) * 10 + (Math.max(...z) - Math.min(...z)) * 3 + z.filter(x => !x).length * 20;
    if (w < wert) { wert = w; best = p; }
  }
  return best;
}
