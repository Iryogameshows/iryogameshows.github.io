/* Gebaut von tools/kamera/baue.cjs - nicht von Hand aendern.
   KAMERA_ZIMMER: plaetze = Fusspunkte (Anteil des Bilds), 0-3 hinten, 4-7 vorn, je von links; m = Groesse, ebene = Reihenfolge; tasse = Punkt, an dem Dampf aufsteigt; licht = Farbstich des Raums.
   KAMERA_DINGE: b, h = Mass des ganzen Bilds bei m = 1 als Anteil der Bildhoehe, Unterkante = Fusspunkt; fuss = Hoehe der Standlinie im Bild (darunter liegt nur Schatten). */
const KAMERA_ZIMMER = {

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
};
const KAMERA_AERMEL = {};
