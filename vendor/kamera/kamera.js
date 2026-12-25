/* Gebaut von tools/kamera/baue.cjs - nicht von Hand aendern.
   KAMERA_ZIMMER: plaetze = Fusspunkte (Anteil des Bilds), 0-3 hinten, 4-7 vorn, je von links; m = Groesse, ebene = Reihenfolge; tasse = Punkt, an dem Dampf aufsteigt.
   KAMERA_AERMEL: Arm kommt von links; b, h = Bild in Punkten, hand = Mitte der Hand als Anteil.
   KAMERA_DINGE: b, h = Mass des ganzen Bilds bei m = 1 als Anteil der Bildhoehe, Unterkante = Fusspunkt; fuss = Hoehe der Standlinie im Bild (darunter liegt nur Schatten). */
const KAMERA_ZIMMER = {
  arbeitszimmer: {plaetze: [{x: 0.149, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.3373, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.6627, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.851, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.1233, y: 0.9423, m: 1, ebene: 1}, {x: 0.3504, y: 0.9423, m: 1, ebene: 1}, {x: 0.6496, y: 0.9423, m: 1, ebene: 1}, {x: 0.8767, y: 0.9423, m: 1, ebene: 1}], tasse: [0.7202, 0.418], sitz: {x: 0.5, y: 0.845, m: 0.72, spiegel: false}},
  schlafzimmer: {plaetze: [{x: 0.149, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.3373, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.6627, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.851, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.1233, y: 0.9423, m: 1, ebene: 1}, {x: 0.3504, y: 0.9423, m: 1, ebene: 1}, {x: 0.6496, y: 0.9423, m: 1, ebene: 1}, {x: 0.8767, y: 0.9423, m: 1, ebene: 1}], tasse: [0.5168, 0.4907], sitz: {x: 0.5, y: 0.845, m: 0.72, spiegel: true}},
  kueche: {plaetze: [{x: 0.149, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.3373, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.6627, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.851, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.1233, y: 0.9423, m: 1, ebene: 1}, {x: 0.3504, y: 0.9423, m: 1, ebene: 1}, {x: 0.6496, y: 0.9423, m: 1, ebene: 1}, {x: 0.8767, y: 0.9423, m: 1, ebene: 1}], tasse: [0.417, 0.3828], sitz: {x: 0.5, y: 0.845, m: 0.72, spiegel: false}},
  keller: {plaetze: [{x: 0.149, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.3373, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.6627, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.851, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.1233, y: 0.9423, m: 1, ebene: 1}, {x: 0.3504, y: 0.9423, m: 1, ebene: 1}, {x: 0.6496, y: 0.9423, m: 1, ebene: 1}, {x: 0.8767, y: 0.9423, m: 1, ebene: 1}], tasse: [0.6491, 0.5142], sitz: {x: 0.5, y: 0.845, m: 0.72, spiegel: true}},
  wintergarten: {plaetze: [{x: 0.149, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.3373, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.6627, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.851, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.1233, y: 0.9423, m: 1, ebene: 1}, {x: 0.3504, y: 0.9423, m: 1, ebene: 1}, {x: 0.6496, y: 0.9423, m: 1, ebene: 1}, {x: 0.8767, y: 0.9423, m: 1, ebene: 1}], tasse: [0.7143, 0.4988], sitz: {x: 0.5, y: 0.845, m: 0.72, spiegel: false}},
  kinderzimmer: {plaetze: [{x: 0.149, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.3373, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.6627, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.851, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.1233, y: 0.9423, m: 1, ebene: 1}, {x: 0.3504, y: 0.9423, m: 1, ebene: 1}, {x: 0.6496, y: 0.9423, m: 1, ebene: 1}, {x: 0.8767, y: 0.9423, m: 1, ebene: 1}], tasse: [0.7769, 0.3442], sitz: {x: 0.5, y: 0.845, m: 0.72, spiegel: true}},
  dachboden: {plaetze: [{x: 0.149, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.3373, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.6627, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.851, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.1233, y: 0.9423, m: 1, ebene: 1}, {x: 0.3504, y: 0.9423, m: 1, ebene: 1}, {x: 0.6496, y: 0.9423, m: 1, ebene: 1}, {x: 0.8767, y: 0.9423, m: 1, ebene: 1}], tasse: [0.6565, 0.4876], sitz: {x: 0.5, y: 0.845, m: 0.72, spiegel: false}},
  wohnwagen: {plaetze: [{x: 0.149, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.3373, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.6627, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.851, y: 0.6941, m: 0.7, ebene: 0}, {x: 0.1233, y: 0.9423, m: 1, ebene: 1}, {x: 0.3504, y: 0.9423, m: 1, ebene: 1}, {x: 0.6496, y: 0.9423, m: 1, ebene: 1}, {x: 0.8767, y: 0.9423, m: 1, ebene: 1}], tasse: [0.6921, 0.4466], sitz: {x: 0.5, y: 0.845, m: 0.72, spiegel: true}},
};
const KAMERA_DINGE = {
  diplom: {b: 0.239, h: 0.3, fuss: 0.967},
  fluegel: {b: 0.467, h: 0.5, fuss: 0.967},
  espresso: {b: 0.285, h: 0.33, fuss: 0.967},
  pokal: {b: 0.292, h: 0.36, fuss: 0.967},
  torte: {b: 0.405, h: 0.37, fuss: 0.967},
  buecherwand: {b: 0.556, h: 0.62, fuss: 0.967},
  aquarium: {b: 0.57, h: 0.44, fuss: 0.967},
  palme: {b: 0.793, h: 0.66, fuss: 0.967},
  gemaelde: {b: 0.586, h: 0.5, fuss: 0.967},
  solarium: {b: 0.602, h: 0.4, fuss: 0.967},
  dixiklo: {b: 0.479, h: 0.76, fuss: 0.967},
  whirlpool: {b: 0.706, h: 0.36, fuss: 0.967},
  bierkaesten: {b: 0.439, h: 0.44, fuss: 0.967},
  dartscheibe: {b: 0.565, h: 0.5, fuss: 0.967},
  muellsaecke: {b: 0.574, h: 0.37, fuss: 0.967},
  heimtrainer: {b: 0.421, h: 0.5, fuss: 0.967},
  kuehlschrank: {b: 0.334, h: 0.66, fuss: 0.967},
  katzenklo: {b: 0.402, h: 0.22, fuss: 0.967},
  heu: {b: 0.569, h: 0.32, fuss: 0.967},
  waesche: {b: 0.622, h: 0.34, fuss: 0.967},
  luftmatratze: {b: 0.617, h: 0.24, fuss: 0.957},
  gartenzwerge: {b: 0.472, h: 0.33, fuss: 0.967},
  schaufensterpuppe: {b: 0.22, h: 0.64, fuss: 0.967},
  ziege: {b: 0.592, h: 0.48, fuss: 0.967, kauen: ["vendor/kamera/ziege-kau1.webp", "vendor/kamera/ziege-kau2.webp"]},
};
const KAMERA_AERMEL = {
  bademantel: {b: 512, h: 304, hand: {schieben: [0.8, 0.4], greifen: [0.84, 0.62], zuhalten: [0.85, 0.55]}},
  karohemd: {b: 512, h: 304, hand: {schieben: [0.8, 0.4], greifen: [0.84, 0.62], zuhalten: [0.85, 0.55]}},
  skihandschuh: {b: 512, h: 304, hand: {schieben: [0.8, 0.4], greifen: [0.84, 0.62], zuhalten: [0.85, 0.55]}},
  gummihandschuh: {b: 512, h: 304, hand: {schieben: [0.8, 0.4], greifen: [0.84, 0.62], zuhalten: [0.85, 0.55]}},
  pullover: {b: 512, h: 304, hand: {schieben: [0.8, 0.4], greifen: [0.84, 0.62], zuhalten: [0.85, 0.55]}},
  ofenhandschuh: {b: 512, h: 304, hand: {schieben: [0.8, 0.4], greifen: [0.84, 0.62], zuhalten: [0.85, 0.55]}},
};
/* Erfundene Mitspieler: figur-<nr>-<sitzt|sitzt-zu|schreck|jubel|schiebt|kopf>.webp. b, h = Mass bei Groesse 1 als Anteil der Bildhoehe, fuss = Standlinie,
   sitz = Sitzflaeche, kopf = [x, y, Halbmesser zur Hoehe], huefte = hier abschneiden, wenn nur der Oberkoerper gezeigt wird. Alle Posen deckungsgleich. */
const KAMERA_FIGUREN = {
  '0': {b: 0.6972, h: 1, fuss: 0.9612, sitz: [0.5, 0.6019], kopf: [0.5, 0.2462, 0.1286], huefte: 0.5909},
  '1': {b: 0.6972, h: 1, fuss: 0.9612, sitz: [0.5, 0.6019], kopf: [0.5, 0.2321, 0.1286], huefte: 0.5909},
  '2': {b: 0.6972, h: 1, fuss: 0.9612, sitz: [0.5, 0.6019], kopf: [0.5, 0.2462, 0.1286], huefte: 0.5909},
  '3': {b: 0.6972, h: 1, fuss: 0.9612, sitz: [0.5, 0.6019], kopf: [0.5, 0.2462, 0.1286], huefte: 0.5909},
  '4': {b: 0.6972, h: 1, fuss: 0.9612, sitz: [0.5, 0.6019], kopf: [0.5, 0.2321, 0.1286], huefte: 0.5909},
  '5': {b: 0.6972, h: 1, fuss: 0.9612, sitz: [0.5, 0.6019], kopf: [0.5, 0.2283, 0.1286], huefte: 0.5909},
  '6': {b: 0.6972, h: 1, fuss: 0.9612, sitz: [0.5, 0.6019], kopf: [0.5, 0.2359, 0.1286], huefte: 0.5909},
  '7': {b: 0.6972, h: 1, fuss: 0.9612, sitz: [0.5, 0.6019], kopf: [0.5, 0.2359, 0.1286], huefte: 0.5909},
  '8': {b: 0.6972, h: 1, fuss: 0.9612, sitz: [0.5, 0.6019], kopf: [0.5, 0.2462, 0.1286], huefte: 0.5909},
  '9': {b: 0.6972, h: 1, fuss: 0.9612, sitz: [0.5, 0.6019], kopf: [0.5, 0.2321, 0.1286], huefte: 0.5909},
};
