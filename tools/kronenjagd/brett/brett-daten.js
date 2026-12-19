// @ts-check
/* KRONENJAGD - Brettdaten (Prototyp, tools/kronenjagd/brett/).
   Das Objekt ist reines JSON (keine Funktionen, keine Kommentare darin), damit
   es 1:1 als .json gespeichert, importiert oder per Firebase verschickt werden
   kann. Als globale Konstante, weil die Show klassische <script>-Tags nutzt und
   der Prototyp auch per file:// laufen muss (fetch geht dort nicht).
   Beschreibung aller Felder: BRETT.md, Abschnitt "Datenstruktur". */

/* Spielerfarben: fest, in jeder Design-Richtung gleich (BAUPLAN 4.4).
   Die ersten drei sind die Team-Farben der Show. "ink" = Schrift AUF der Farbe. */
const KJ_SPIELERFARBEN = [
  { key: 'rot',    hex: '#E8453C', ink: '#FFFFFF', name: 'Rot' },
  { key: 'blau',   hex: '#3B82F6', ink: '#FFFFFF', name: 'Blau' },
  { key: 'gruen',  hex: '#22C55E', ink: '#06210F', name: 'Grün' },
  { key: 'gelb',   hex: '#FACC15', ink: '#2A2000', name: 'Gelb' },
  { key: 'lila',   hex: '#A855F7', ink: '#FFFFFF', name: 'Lila' },
  { key: 'orange', hex: '#F97316', ink: '#2A1100', name: 'Orange' },
  { key: 'pink',   hex: '#EC4899', ink: '#FFFFFF', name: 'Pink' },
  { key: 'tuerkis',hex: '#06B6D4', ink: '#002A33', name: 'Türkis' }
];

const KJ_BRETT = {
  "version": 1,
  "name": "Rundkurs 32 mit Schleichweg",
  "raster": { "spalten": 10, "zeilen": 8 },
  "start": "r0",
  "richtung": "uhrzeigersinn",
  "typen": {
    "start":      { "name": "Start",      "farbe": "#E9EDF5", "symbol": "kj-i-start",      "muenzen": 0,  "beimUeberqueren": 3 },
    "muenzen":    { "name": "Münzen",     "farbe": "#F2C230", "symbol": "kj-i-muenzen",    "muenzen": 3 },
    "pech":       { "name": "Pech",       "farbe": "#E2445C", "symbol": "kj-i-pech",       "muenzen": -3 },
    "ereignis":   { "name": "Ereignis",   "farbe": "#A78BFA", "symbol": "kj-i-ereignis" },
    "duell":      { "name": "Duell",      "farbe": "#FB923C", "symbol": "kj-i-duell" },
    "laden":      { "name": "Laden",      "farbe": "#2DD4BF", "symbol": "kj-i-laden" },
    "abstimmung": { "name": "Abstimmung", "farbe": "#60A5FA", "symbol": "kj-i-abstimmung" }
  },
  "kronenfeld": {
    "preis": 10,
    "erstesFeld": "r12",
    "kandidaten": ["r6", "r9", "r12", "r15", "r19", "r24", "r26"],
    "mindestAbstand": 8
  },
  "felder": [
    { "id": "r0",  "typ": "start",      "x": 0, "y": 0, "next": ["r1"] },
    { "id": "r1",  "typ": "muenzen",    "x": 1, "y": 0, "next": ["r2"] },
    { "id": "r2",  "typ": "ereignis",   "x": 2, "y": 0, "next": ["r3"] },
    { "id": "r3",  "typ": "pech",       "x": 3, "y": 0, "next": ["r4"] },
    { "id": "r4",  "typ": "muenzen",    "x": 4, "y": 0, "next": ["r5", "s1"],
      "weiche": { "abzweig": "s1", "maut": 5, "frage": "Schleichweg nehmen? Kostet 5 Münzen." } },
    { "id": "r5",  "typ": "duell",      "x": 5, "y": 0, "next": ["r6"] },
    { "id": "r6",  "typ": "muenzen",    "x": 6, "y": 0, "next": ["r7"] },
    { "id": "r7",  "typ": "abstimmung", "x": 7, "y": 0, "next": ["r8"] },
    { "id": "r8",  "typ": "ereignis",   "x": 8, "y": 0, "next": ["r9"] },
    { "id": "r9",  "typ": "muenzen",    "x": 9, "y": 0, "next": ["r10"] },
    { "id": "r10", "typ": "pech",       "x": 9, "y": 1, "next": ["r11"] },
    { "id": "r11", "typ": "laden",      "x": 9, "y": 2, "next": ["r12"] },
    { "id": "r12", "typ": "muenzen",    "x": 9, "y": 3, "next": ["r13"] },
    { "id": "r13", "typ": "ereignis",   "x": 9, "y": 4, "next": ["r14"] },
    { "id": "r14", "typ": "duell",      "x": 9, "y": 5, "next": ["r15"] },
    { "id": "r15", "typ": "muenzen",    "x": 9, "y": 6, "next": ["r16"] },
    { "id": "r16", "typ": "muenzen",    "x": 9, "y": 7, "next": ["r17"] },
    { "id": "r17", "typ": "pech",       "x": 8, "y": 7, "next": ["r18"] },
    { "id": "r18", "typ": "abstimmung", "x": 7, "y": 7, "next": ["r19"] },
    { "id": "r19", "typ": "muenzen",    "x": 6, "y": 7, "next": ["r20"] },
    { "id": "r20", "typ": "ereignis",   "x": 5, "y": 7, "next": ["r21"] },
    { "id": "r21", "typ": "muenzen",    "x": 4, "y": 7, "next": ["r22"] },
    { "id": "r22", "typ": "duell",      "x": 3, "y": 7, "next": ["r23"] },
    { "id": "r23", "typ": "pech",       "x": 2, "y": 7, "next": ["r24"] },
    { "id": "r24", "typ": "muenzen",    "x": 1, "y": 7, "next": ["r25"] },
    { "id": "r25", "typ": "ereignis",   "x": 0, "y": 7, "next": ["r26"] },
    { "id": "r26", "typ": "muenzen",    "x": 0, "y": 6, "next": ["r27"] },
    { "id": "r27", "typ": "laden",      "x": 0, "y": 5, "next": ["r28"] },
    { "id": "r28", "typ": "pech",       "x": 0, "y": 4, "next": ["r29"] },
    { "id": "r29", "typ": "duell",      "x": 0, "y": 3, "next": ["r30"] },
    { "id": "r30", "typ": "ereignis",   "x": 0, "y": 2, "next": ["r31"] },
    { "id": "r31", "typ": "abstimmung", "x": 0, "y": 1, "next": ["r0"] },
    { "id": "s1",  "typ": "pech",       "x": 4, "y": 1, "next": ["s2"], "weg": "schleich" },
    { "id": "s2",  "typ": "duell",      "x": 4, "y": 2, "next": ["s3"], "weg": "schleich" },
    { "id": "s3",  "typ": "ereignis",   "x": 4, "y": 3, "next": ["s4"], "weg": "schleich" },
    { "id": "s4",  "typ": "pech",       "x": 4, "y": 4, "next": ["s5"], "weg": "schleich" },
    { "id": "s5",  "typ": "duell",      "x": 4, "y": 5, "next": ["s6"], "weg": "schleich" },
    { "id": "s6",  "typ": "ereignis",   "x": 4, "y": 6, "next": ["r21"], "weg": "schleich" }
  ],
  "bereiche": {
    "links":  { "x": 1, "y": 1, "b": 3, "h": 6 },
    "rechts": { "x": 5, "y": 1, "b": 4, "h": 6 },
    "ohneSchleichweg": { "x": 1, "y": 1, "b": 8, "h": 6 }
  }
};

/** Weg einer Figur: ab `von` genau `schritte` Felder weiter.
 *  An einer Weiche entscheidet `wahl(feld)` (true = Abzweig), sonst Hauptweg.
 *  @param {typeof KJ_BRETT} brett
 *  @param {string} von
 *  @param {number} schritte
 *  @param {(feld:any)=>boolean} [wahl]
 *  @returns {string[]} besuchte Feld-IDs ohne das Startfeld */
function kjWeg(brett, von, schritte, wahl) {
  const nach = Object.fromEntries(brett.felder.map(f => [f.id, f]));
  const weg = [];
  let cur = nach[von];
  for (let i = 0; i < schritte && cur; i++) {
    const n = cur.next || [];
    const id = (n.length > 1 && cur.weiche && wahl && wahl(cur)) ? cur.weiche.abzweig : n[0];
    weg.push(id);
    cur = nach[id];
  }
  return weg;
}
