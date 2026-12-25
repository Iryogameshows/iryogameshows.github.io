/* Spielmass der Dinge: h = Hoehe des Bilds bei m = 1 als Anteil der Kachelhoehe (die Breite folgt aus dem Bild) */
export const HOCH = { diplom: .30, fluegel: .50, espresso: .33, pokal: .36, torte: .37, buecherwand: .62, aquarium: .44, palme: .66, gemaelde: .50, waesche: .34, solarium: .40, ziege: .48, dixiklo: .76, whirlpool: .36, bierkaesten: .44, dartscheibe: .50, luftmatratze: .24, muellsaecke: .37, heimtrainer: .50, gartenzwerge: .33, schaufensterpuppe: .64, kuehlschrank: .66, katzenklo: .22, heu: .32 };
/* Entfernung der Kamera beim Rechnen (groessere Dinge von weiter weg, sonst kippt die Perspektive) */
export const WEIT = { fluegel: 3.6, dixiklo: 4.0, solarium: 3.4, whirlpool: 3.2, kuehlschrank: 3.2, schaufensterpuppe: 3.0, buecherwand: 3.0, palme: 3.0, ziege: 2.7, heimtrainer: 2.9, gemaelde: 2.6 };
/* kleine Dinge stehen in Wirklichkeit hoeher: Blick etwas von oben, aber nicht aufs Dach */
export const AUGE = { diplom: .85, espresso: .95, pokal: .85, torte: 1.0, katzenklo: 1.35, gartenzwerge: .95, bierkaesten: 1.15 };
/* Belichtung, wo die Grundhelligkeit nicht passt */
export const HELL = { diplom: 1.6, aquarium: 1.25, torte: 1.45, pokal: 2.3, buecherwand: 1.95, dartscheibe: 1.95, whirlpool: 1.55, gemaelde: 1.7, heu: 1.6, palme: 1.7, schaufensterpuppe: 1.35, gartenzwerge: 1.6 };
