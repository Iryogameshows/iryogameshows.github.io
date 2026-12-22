/* Probeszene (22,6 s): ein Text, drei Urteile, eine Pointe. Zum Anschauen, bevor die Show umgebaut wird.
   Geschaut wird mit dem Kopf (dreh/nick), nicht mit den Augen. Vor jeder grossen
   Bewegung steht eine Pause - Komik braucht Stillstand.
   Jeder reagiert auf seine Art: Kroko schnappt und tut dann wichtig, Oma ist schwerhoerig
   und bleibt stur, Kurt ist ein Feigling mit Krone. */
import { Buehne } from './szene.mjs';
window.probe = (canvas, w, h) => {
  const b = new Buehne(canvas, w, h); b.besetze([['kroko', 'Richter Kroko'], ['oma', 'Oma Gerda'], ['koenig', 'König Kurt']]);
  b.schreibe('Mein Dackel hat den Wecker gefressen.', 'Anna'); const [K, O, R] = b.puppen, T = (t, f) => b.bei(t, f);
  /** Reihe von Haltungen: [Zeit, Werte], [Zeit, Werte] ... */
  const reihe = (p, ...l) => l.forEach(([t, o]) => T(t, () => p.z(o)));
  /** Bank bekommt einen Schlag: alle Puppen huepfen, je weiter weg desto weniger. */
  const rums = (x, v) => b.puppen.forEach(p => p.stoss({ y: v / (1 + Math.abs(p.x0 - x) * .45), roll: (p.x0 - x) * -.12 * v }));

  // Naheinstellungen enden unter der Tafel: Text ist ganz im Bild oder gar nicht
  const TOTALE = { p: [.55, 1.6, 15.8], z: [.12, 1.85, 0], f: 20.5, blende: 2.4 };
  b.kam = [{ t: 0, p: [.2, 1.3, 12.4], z: [.1, 1.7, 0], f: 19, blende: 1 }, { t: .4, d: 3, ...TOTALE },
    { t: 5.5, schnitt: true, p: [-2.0, 1.25, 10.8], z: [-2.3, 1.09, 0], scharf: [-2.7, 1.2, .8], f: 15.2, zu: .018, blende: 1.7 },
    { t: 8.1, schnitt: true, p: [.7, 1.1, 10.2], z: [.22, 1.12, 0], scharf: [.06, 1.2, .6], f: 15.6, zu: .024, blende: 1.7 },
    { t: 9.95, schnitt: true, p: [.3, 1.45, 14.6], z: [-.45, 2.29, 0], f: 18.8, blende: 2.2 },
    { t: 12.0, schnitt: true, p: [1.6, 1.2, 11.2], z: [2.12, 1.24, 0], scharf: [2.66, 1.3, .6], f: 16.1, zu: .015, blende: 1.7 },
    { t: 14.2, d: 1.3, ...TOTALE },
    { t: 17.3, schnitt: true, p: [3.85, 3.1, 1.9], z: [4.5, 3.3, -4.4], f: 12.4, zu: .02, blende: 1.5 },
    { t: 19.6, schnitt: true, ...TOTALE }];
  T(.35, () => { b.auf.z = 1; }); b.hinten.leer = 12;
  /** Das Licht spielt mit, aber nur, was im Keller wirklich passiert: Wackelkontakt, Wolken. */
  const strom = (...l) => l.forEach(([t, z]) => T(t, () => { b.strom.z = z; }));

  // Auftritt: noch waehrend der Vorhang laeuft
  T(1.05, () => { K.z({ y: 0 }).stoss({ neig: 1.6 }); }); reihe(K, [1.3, { maul: .8, nick: -.15 }], [1.65, { maul: .02, nick: 0, dreh: .5 }]);
  reihe(O, [1.45, { y: -.78 }], [2.0, { dreh: -.5 }], [2.4, { dreh: .45 }], [2.8, { y: 0, dreh: 0 }]);
  T(1.85, () => { R.z({ y: .05, dreh: -.4 }).stoss({ y: 4, roll: 3 }); }); T(2.05, () => R.z({ rx: .95, ry: 1.0, maul: .5 })); for (let i = 0; i < 4; i++) T(2.25 + i * .15, () => R.z({ rx: i % 2 ? .78 : 1.05 })); T(2.95, () => R.z({ y: 0, rx: .6, ry: .06, maul: .02, dreh: -.1 })); T(3.05, () => K.z({ dreh: .05 }));

  // Tafel kracht herunter, die Birne schwingt nach
  T(3.5, () => { b.tf.y.z = 0; b.tf.rz.v = .5; }); T(3.85, () => { b.wackel.v += 3; b.tf.rx.v = 1.2; b.pendel.v += .42; });
  // Kroko schnappt sofort danach, liest dann mit dem Finger auf den Zeilen
  T(3.85, () => K.z({ braueH: 1.2, nick: -.2, maul: .85, dreh: .3 }).stoss({ quetsch: -1.6, neig: 3 })); reihe(K, [4.1, { maul: .02 }], [4.3, { dreh: .12, nick: -.12, braueH: .3 }], [4.62, { dreh: .62, nick: -.1, maul: .25 }], [4.78, { maul: .03 }], [4.95, { dreh: .15, nick: -.06 }], [5.2, { dreh: .6, maul: .2 }], [5.34, { maul: .03 }]);
  // Kurt ist weg, bevor er weiss, was los ist, und lugt dann hervor
  T(3.98, () => R.z({ braueH: 1.5, maul: .7 }).stoss({ y: 3 })); reihe(R, [4.1, { y: -1.0, nick: .2, maul: 0 }], [4.6, { y: -.62, dreh: -.55, nick: -.1, braueH: .9 }], [5.0, { y: -.1, nick: -.26, dreh: -.35, braueH: .4 }], [5.3, { y: 0, dreh: -.5 }]);
  // Oma hat nur gemerkt, dass es zieht
  reihe(O, [4.3, { dreh: -.3 }], [4.7, { dreh: .1, nick: -.3, braueH: .8 }], [5.15, { dreh: -.2, neig: .06 }]);

  // Kroko: wiegt den Kopf, sackt weg, kommt mit der 2 hoch
  reihe(K, [5.5, { dreh: -.1, nick: .1, braueH: 0, roll: .24 }], [6.05, { roll: -.22, dreh: .1 }], [6.55, { roll: .05, nick: .3, y: -.5, rx: .78, ry: -.1, rz: .3, maul: 0 }]);
  T(7.05, () => { K.zeigeNote(2); K.z({ y: .06, nick: -.12, roll: 0, dreh: -.12, maul: .9, braueH: .9, rx: 1.02, ry: .5, rz: .3 }); }); reihe(K, [7.32, { maul: .12, y: 0 }], [7.48, { maul: .7 }], [7.68, { maul: .02, nick: 0 }]);
  reihe(O, [5.6, { dreh: -.15, nick: .05, neig: 0, braueH: 0 }], [7.35, { dreh: -.75, nick: -.05 }], [7.85, { dreh: .05, nick: .1 }]);
  reihe(R, [6.0, { dreh: -.25, nick: 0, braueH: 0 }], [7.5, { dreh: -.7 }]);

  strom([8.42, .5], [8.5, .92], [8.58, .42], [8.72, .62], [9.28, .55], [9.36, 1.08], [9.5, 1]); // Wackelkontakt, waehrend sie starrt
  // Oma: starrt. Lange. Holt die Tomate unter der Bank hervor, wiegt sie, wirft.
  T(8.1, () => O.z({ dreh: .1, nick: .2, roll: -.04, braue: .5, braueH: -.6, maul: 0 })); T(8.75, () => O.z({ dreh: -.02, nick: .3 })); reihe(R, [8.2, { dreh: -.55, nick: 0 }]);
  T(9.1, () => O.z({ rx: .7, ry: -.75, neig: -.08, nick: .16 })); T(9.36, () => { b.greif(O); O.z({ rx: .92, ry: .62, rz: .62, neig: .02, dreh: .5, nick: .1 }); }); reihe(R, [9.5, { nick: .22, braueH: 1.2 }], [9.75, { neig: -.12, dreh: -.9 }]);
  reihe(K, [9.92, { dreh: .7, nick: .06 }], [10.28, { neig: -.16, braueH: 1, y: -.1, dreh: .45 }]);
  T(9.82, () => O.z({ dreh: -.35, nick: -.12, braue: .6 }));
  T(10.05, () => O.z({ dreh: .3, neig: -.3, rx: 1.12, ry: 1.0, rz: -.2, nick: -.1, y: -.08 }));
  T(10.42, () => O.z({ dreh: -.35, neig: .3, rx: .84, ry: 1.18, rz: 1.1, maul: .72, y: .1 }).stoss({ rx: -1.5, rz: 5, neig: 1.2 })); T(10.5, () => b.wirf(O, { x: -2.1, y: -.56 }));
  T(10.6, () => O.z({ rx: .74, ry: .3, rz: 1.05, neig: .3, y: 0, maul: .6 })); T(10.86, () => O.z({ rx: .7, ry: -.55, rz: .5, neig: .1, maul: .1, dreh: -.45, nick: -.2 }));
  T(10.92, () => K.z({ nick: -.35, dreh: .4, maul: .85, braueH: 1.2, y: -.25 }).stoss({ neig: 3, y: -4 })); reihe(K, [11.25, { maul: .05, y: 0, neig: 0 }], [11.45, { dreh: .75, nick: 0, braueH: .2 }], [11.7, { maul: .5 }], [11.85, { maul: .04 }]);
  T(11.02, () => R.z({ dreh: -.6, nick: -.25, maul: .5, y: -.3 }).stoss({ neig: -2.6 })); reihe(R, [11.4, { y: 0, maul: .05 }], [11.6, { dreh: -.8, nick: 0 }]);
  T(11.2, () => { O.zeigeNote(0); O.z({ neig: 0, dreh: 0, nick: .08, rx: .82, ry: .56, rz: .42, maul: .55 }); }); T(11.45, () => O.z({ maul: 0 }));

  // König: bebt, taucht ab, explodiert
  T(12.0, () => R.z({ dreh: .12, nick: -.05, maul: 0, braueH: .3, neig: 0 })); for (let i = 0; i < 6; i++) T(12.12 + i * .075, () => R.z({ x: i % 2 ? .025 : -.025 })); T(12.58, () => R.z({ y: -.72, x: 0, nick: .25, rx: .85, ry: -.2 }));
  T(12.9, () => { R.zeigeNote(3); R.z({ y: .16, nick: -.12, maul: 1, braueH: 1.4, lx: -.92, ly: 1.05, rx: 1.02, ry: .66, rz: .3 }).stoss({ y: 4.5 }); b.wackel.v += 3; b.pendel.v += .5; b.strom.z = 1.32; b.strom.v += 6; b.knall(2.62, -.35, -.3, 230, 1.5); rums(2.66, 1.8); });
  for (let i = 0; i < 9; i++) T(13.24 + i * .2, () => { R.z({ y: i % 2 ? .16 : -.04, lx: i % 2 ? -.78 : -1.05, roll: i % 2 ? .12 : -.12, maul: i % 2 ? .95 : .3 }); if (!(i % 2)) rums(2.66, .5); });
  strom([14.3, 1]); // die Birne bekommt einen Schlag ab und brennt kurz heller
  // Oma sieht sich das an. Dreht sich weg. Sagt nichts.
  reihe(O, [13.25, { dreh: .75, nick: -.05 }], [14.1, { dreh: .02, nick: .16, braue: .35 }]); reihe(K, [12.3, { dreh: .8 }], [13.1, { nick: -.2, maul: .4 }], [13.6, { maul: .05, nick: 0 }]);

  // Summe: der Topfdeckel schwingt tief herein, genau durch die Stelle, wo eben noch Krokos Kopf war
  T(14.95, () => { b.summe(5); K.z({ dreh: -.75, nick: -.2, maul: .5, braueH: 1.2 }); }); T(15.24, () => K.z({ y: -1.05, nick: .1, maul: 0 }).stoss({ y: -5 })); T(15.62, () => b.deckelHoch()); T(15.8, () => { b.tf.rz.v -= .35; b.tf.rx.v += .5; b.wackel.v += 3; b.pendel.v += .2; });
  T(15.2, () => R.z({ y: 0, dreh: -.6, nick: -.2, maul: .75, roll: 0 }).stoss({ quetsch: -1.5 })); T(15.42, () => O.z({ dreh: -.6, nick: -.12, braue: .2 }));
  reihe(K, [15.86, { y: -.35, dreh: -.5, nick: -.15 }], [16.1, { y: 0, dreh: -.55, nick: -.3, maul: .4 }], [16.36, { maul: .05, dreh: .5, nick: 0, braueH: .2 }]); reihe(R, [15.6, { maul: .1, lx: -.6, ly: .1 }], [16.1, { dreh: -.75, nick: .05 }]);
  // Oma besteht auf ihrer Null, die anderen beiden gehen lieber in Deckung
  T(15.95, () => O.z({ dreh: -.05, nick: .2, braue: .6 })); for (let i = 0; i < 4; i++) T(16.15 + i * .17, () => { O.z({ ry: i % 2 ? .52 : .95, y: i % 2 ? 0 : .08 }); if (i % 2) rums(.06, .7); });
  reihe(K, [16.55, { dreh: .75, nick: .05, maul: 0 }], [16.72, { y: -.75 }]); reihe(R, [16.75, { dreh: -.8, ry: .3 }], [16.92, { y: -.95 }]); T(16.95, () => O.z({ nick: .02, braue: 0, braueH: .8, neig: -.05 }));

  // Pointe: es klingelt. Der Satz stimmt.
  T(17.3, () => { b.hinten.gast = b.t; b.himmel.z = 1.38; }); T(19.4, () => { b.himmel.z = 1; }); // draussen kommt die Sonne heraus
  T(18.55, () => { K.z({ y: -.42, dreh: 1.15, nick: -.16, braueH: 1.2, maul: .3 }); R.z({ y: -.55, dreh: 1.2, nick: -.2, braueH: 1.3, maul: .3 }); O.z({ dreh: 1.1, nick: -.18, braueH: 1, neig: 0, ry: .5 }); });
  reihe(K, [19.95, { maul: .02 }], [20.5, { dreh: .7, nick: 0, braueH: .4 }], [21.3, { y: -.2, dreh: .8, nick: .1 }], [21.6, { maul: .6 }], [21.75, { maul: .05 }], [21.9, { maul: .6 }], [22.05, { maul: .05 }]);
  reihe(R, [20.1, { maul: 0 }], [20.65, { dreh: -.85, nick: .05 }], [21.4, { y: -.15, dreh: -.8, nick: .15 }], [21.85, { roll: .1 }], [22.05, { roll: -.08 }]);
  // Oma dreht sich langsam zurueck. Alle warten. Dann geht sie, ganz, die Null zuletzt.
  T(20.3, () => { O.p.dreh.k = 40; O.p.dreh.d = 12; O.z({ dreh: 0, nick: .04, braueH: -.2 }); }); strom([20.95, .8], [21.05, 1], [21.12, .74]);
  T(21.0, () => { O.p.y.k = 26; O.p.y.d = 9; O.z({ y: -2.5, nick: .2, ry: 2.3, rx: .7 }); }); T(21.75, () => { O.p.kh.z = -2.4; });

  /* Tonspur, dieselben Zeiten wie oben (Klaenge in ton.mjs). Bei Omas Starren schweigt die
     Kapelle: man hoert nur Birne und Wackelkontakt. */
  const ort = { K: [-2.7, 1.2, .3], O: [.06, 1.2, .3], R: [2.7, 1.2, .3], birne: [-3.45, 4.1, 1.1], tafel: [-.4, 3.3, .5], deckel: [-3.6, 3, 1.3], dackel: [4.6, 3.2, -4.4], bank: [0, .1, 1] }, L = (t, art, o, x) => b.ton(t, art, ort[o] || o, x), wer = { K: 'kroko', O: 'oma', R: 'koenig' }, sagt = (t, p, g, ...silben) => L(t, 'stimme', p, { wer: wer[p], silben, g });
  L(0, 'keller', null, { d: 22.6 }); L(0, 'brumm', 'birne', { d: 22.6, verlauf: [[8.42, .4], [8.5, .95], [8.58, .3], [8.72, 1.6], [9.36, 1], [12.9, 1.9], [14.3, 1], [20.95, .5], [21.05, 1], [21.12, .8]] }); L(.3, 'fussball', [-1.9, .1, -3], { d: 22 }); L(.3, 'waesche', [1.66, 0, -2.6], { d: 22 }); L(.5, 'bahn', t => [-4.4 + 1.1 * t - (t > 10 ? 9 : 0), 1.2, -3.75], { d: 21.5 });
  L(.35, 'laken', 'bank'); L(1.05, 'plopp', 'K'); sagt(1.3, 'K', .8, [0, .26, 3]); L(1.45, 'plopp', 'O'); L(1.85, 'plopp', 'R'); sagt(2.1, 'R', .8, [0, .14, 4], [.2, .34, 7]); sagt(2.85, 'O', .6, [0, .12, 0]);
  b.ton(.45, 'noten', null, { bpm: 132, g: .6, trommel: [0, 2, 4, 6], dose: [[1, 700], [3, 700], [5, 700], [5.5, 900], [6.5, 700]], klavier: [[0, 41], [1, [56, 60]], [2, 36], [3, [55, 58]], [4, 41], [5, [56, 60]], [6, 36]], kamm: [[2, 65, .45], [2.5, 67, .45], [3, 68, .9], [4, 65, .45], [4.5, 63, .45], [5, 60, .9]] });
  L(3.5, 'seil', 'tafel'); L(3.86, 'pappe', 'tafel'); L(3.86, 'noten', null, { g: .8, klavier: [[0, [29, 41, 47, 48], 1.6]] }); sagt(3.9, 'K', .9, [0, .2, 14]); sagt(4.0, 'R', .8, [0, .16, 12]); L(4.12, 'plopp', 'R', { ab: true }); sagt(4.62, 'K', .45, [0, .12, 2], [.33, .12, 4], [.58, .14, 1]); sagt(4.8, 'O', .5, [0, .22, 5]);
  b.ton(5.6, 'noten', null, { bpm: 120, g: .5, klavier: [[0, 41, .3], [.5, 44, .3], [1, 43, .3], [1.5, 47, .3], [2, 48, .5]], dose: [[.25, 1100, .05], [.75, 1100, .05], [1.25, 1100, .05]] }); L(6.6, 'plopp', 'K', { ab: true }); L(7.05, 'kelle', 'K'); sagt(7.08, 'K', 1, [0, .24, 5], [.4, .2, 0]); b.ton(7.3, 'noten', null, { g: .7, klavier: [[0, [48, 56, 60], .6], [.9, [41, 53, 57], .9]], dose: [[0, 600], [.9, 480]] });
  [8.42, 8.5, 8.58, 8.72, 9.36].forEach(t => L(t, 'flacker', 'birne')); L(9.12, 'kram', 'O'); L(9.4, 'matsch', 'O'); sagt(10.42, 'O', .8, [0, .3, 9]); L(10.46, 'wurf', 'O'); L(10.88, 'platsch', 'tafel'); L(10.9, 'pappe', 'tafel'); sagt(10.95, 'K', .9, [0, .34, 16]); sagt(11.05, 'R', .8, [0, .3, 13]); L(11.2, 'kelle', 'O'); sagt(11.24, 'O', 1, [0, .3, -3]); b.ton(11.45, 'noten', null, { g: .7, klavier: [[0, [36, 42], 1.4]] }); sagt(11.68, 'K', .5, [0, .1, 6], [.14, .1, 4]);
  L(12.12, 'beben', 'R', { d: .74 }); L(12.6, 'plopp', 'R', { ab: true }); L(12.9, 'knall', 'R'); L(12.92, 'flacker', 'birne'); L(12.95, 'kelle', 'R'); for (let i = 0; i < 8; i += 2) sagt(12.98 + i * .2, 'R', 1, [0, .27, 9 + (i % 4)]);
  b.ton(12.92, 'noten', null, { bpm: 150, g: .85, trommel: [0, 1, 2, 3], dose: [[0, 520], [.5, 760], [1, 520], [1.5, 760], [2, 520], [2.5, 760], [3, 520], [3.25, 900], [3.5, 900]], klavier: [[0, [41, 53]], [.5, [60, 65, 69], .3], [1, 36], [1.5, [58, 64, 67], .3], [2, [41, 53]], [2.5, [60, 65, 69], .3], [3, 36], [3.5, [58, 64], .3]], kamm: [[0, 77, .5], [.5, 77, .25], [.75, 77, .25], [1, 79, .5], [1.5, 76, .5], [2, 77, .9], [3, 72, .9]] });
  L(14.98, 'deckel', 'deckel'); L(15.24, 'plopp', 'K', { ab: true }); L(15.62, 'seil', 'deckel'); L(15.95, 'scheppern', 'deckel'); b.ton(15.95, 'noten', null, { g: .9, klavier: [[0, [29, 41, 53, 57, 60, 65], 1.8]], kamm: [[0, 77, 1.2], [0, 72, 1.2]], trommel: [0] }); sagt(16.1, 'K', .7, [0, .3, 8]);
  [16.32, 16.66].forEach(t => L(t, 'klopf', 'O')); sagt(16.3, 'O', .9, [0, .13, 2], [.34, .15, 2]); L(16.74, 'plopp', 'K', { ab: true }); L(16.94, 'plopp', 'R', { ab: true });
  L(17.3, 'strasse', 'dackel', { d: 2.3 }); L(17.32, 'pfoten', 'dackel', { d: .95 }); L(18.52, 'wecker', 'dackel', { d: .7 }); L(19.24, 'wuff', 'dackel'); L(19.92, 'wecker', 'dackel', { d: .68, fern: true }); L(21.4, 'wecker', 'dackel', { d: .5, fern: true });
  sagt(19.68, 'R', .45, [0, .2, 10]); b.ton(20.95, 'noten', null, { bpm: 104, g: .6, klavier: [[0, 53, .4], [.5, 52, .4], [1, 51, .4], [1.5, 50, .4]] }); L(21.05, 'plopp', 'O', { ab: true }); L(21.78, 'wurf', 'O'); sagt(21.6, 'K', .5, [0, .12, 5], [.3, .14, 1]); b.ton(22.02, 'noten', null, { g: .75, klavier: [[0, [29, 41], .5]], dose: [[0, 420, .16]] });
  window.b = b; return b;
};
