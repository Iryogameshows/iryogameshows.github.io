/* Gebaut von tools/puppenhaus/handybilder.cjs (Dinge) und tools/kamera (Zimmer) - nicht von Hand aendern.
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
  diplom: {b: 0.479, h: 0.386, fuss: 0.943},
  fluegel: {b: 0.54, h: 0.557, fuss: 0.944},
  espresso: {b: 0.27, h: 0.343, fuss: 0.943},
  pokal: {b: 0.379, h: 0.407, fuss: 0.943},
  torte: {b: 0.349, h: 0.386, fuss: 0.943},
  buecherwand: {b: 0.629, h: 0.835, fuss: 0.944},
  aquarium: {b: 0.595, h: 0.536, fuss: 0.943},
  palme: {b: 0.774, h: 0.708, fuss: 0.943},
  gemaelde: {b: 0.613, h: 0.493, fuss: 0.943},
  solarium: {b: 0.642, h: 0.386, fuss: 0.942},
  dixiklo: {b: 0.471, h: 0.985, fuss: 0.944},
  whirlpool: {b: 0.541, h: 0.237, fuss: 0.942},
  bierkaesten: {b: 0.281, h: 0.386, fuss: 0.943},
  dartscheibe: {b: 0.428, h: 0.45, fuss: 0.943},
  muellsaecke: {b: 0.497, h: 0.343, fuss: 0.943},
  heimtrainer: {b: 0.419, h: 0.557, fuss: 0.943},
  kuehlschrank: {b: 0.375, h: 0.814, fuss: 0.944},
  katzenklo: {b: 0.401, h: 0.173, fuss: 0.94},
  heu: {b: 0.421, h: 0.321, fuss: 0.944},
  waesche: {b: 0.431, h: 0.29, fuss: 0.943},
  luftmatratze: {b: 0.591, h: 0.143, fuss: 0.932},
  gartenzwerge: {b: 0.368, h: 0.322, fuss: 0.943},
  schaufensterpuppe: {b: 0.238, h: 0.792, fuss: 0.943},
  ziege: {b: 0.561, h: 0.569, fuss: 0.942},
  tischchen: {b: 0.282, h: 0.289, fuss: 0.943},
};
const KAMERA_AERMEL = {
  bademantel: {b: 512, h: 304, hand: {schieben: [0.8, 0.4], greifen: [0.84, 0.62], zuhalten: [0.85, 0.55]}},
  karohemd: {b: 512, h: 304, hand: {schieben: [0.8, 0.4], greifen: [0.84, 0.62], zuhalten: [0.85, 0.55]}},
  skihandschuh: {b: 512, h: 304, hand: {schieben: [0.8, 0.4], greifen: [0.84, 0.62], zuhalten: [0.85, 0.55]}},
  gummihandschuh: {b: 512, h: 304, hand: {schieben: [0.8, 0.4], greifen: [0.84, 0.62], zuhalten: [0.85, 0.55]}},
  pullover: {b: 512, h: 304, hand: {schieben: [0.8, 0.4], greifen: [0.84, 0.62], zuhalten: [0.85, 0.55]}},
  ofenhandschuh: {b: 512, h: 304, hand: {schieben: [0.8, 0.4], greifen: [0.84, 0.62], zuhalten: [0.85, 0.55]}},
};
