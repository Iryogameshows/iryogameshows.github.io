/* Probeszene (21,6 s): ein Text, drei Urteile, eine Pointe. Zum Anschauen, bevor die Show umgebaut wird.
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
  const TOTALE = { p: [.55, 1.6, 15.8], z: [.12, 1.85, 0], f: 20.5, blende: 1.05 };
  b.kam = [{ t: 0, p: [.2, 1.3, 12.4], z: [.1, 1.7, 0], f: 19, blende: 1 }, { t: .4, d: 3, ...TOTALE },
    { t: 5.5, schnitt: true, p: [-2.0, 1.25, 10.8], z: [-2.3, 1.09, 0], scharf: [-2.7, 1.2, .8], f: 15.2, zu: .018, blende: 1.7 },
    { t: 8.1, schnitt: true, p: [.7, 1.0, 10.2], z: [.22, 1.12, 0], scharf: [.06, 1.2, .6], f: 15.6, zu: .024, blende: 1.7 },
    { t: 9.95, schnitt: true, p: [.3, 1.45, 14.6], z: [-.45, 2.29, 0], f: 18.8, blende: 1.05 },
    { t: 12.0, schnitt: true, p: [1.6, 1.15, 11.2], z: [2.12, 1.24, 0], scharf: [2.66, 1.3, .6], f: 16.1, zu: .015, blende: 1.7 },
    { t: 14.2, d: 1.3, ...TOTALE },
    { t: 17.3, schnitt: true, p: [3.75, 3.1, 1.9], z: [4.38, 3.32, -4.4], f: 12.6, zu: .03, blende: 1.3 },
    { t: 18.75, schnitt: true, ...TOTALE }];
  T(.35, () => { b.auf.z = 1; });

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

  // Oma: starrt. Lange. Holt die Tomate unter der Bank hervor, wiegt sie, wirft.
  T(8.1, () => O.z({ dreh: .1, nick: .2, roll: -.04, braue: .5, braueH: -.6, maul: 0 })); T(8.75, () => O.z({ dreh: -.02, nick: .3 })); reihe(R, [8.2, { dreh: -.55, nick: 0 }]);
  T(9.1, () => O.z({ rx: .7, ry: -.75, neig: -.08, nick: .16 })); T(9.36, () => { b.greif(O); O.z({ rx: .92, ry: .62, rz: .62, neig: .02, dreh: .5, nick: .1 }); }); reihe(R, [9.5, { nick: .22, braueH: 1.2 }], [9.75, { neig: -.12, dreh: -.9 }]);
  reihe(K, [9.92, { dreh: .7, nick: .06 }], [10.28, { neig: -.16, braueH: 1, y: -.1, dreh: .45 }]);
  T(9.82, () => O.z({ dreh: -.35, nick: -.12, braue: .6 }));
  T(10.05, () => O.z({ dreh: .3, neig: -.3, rx: 1.12, ry: 1.0, rz: -.2, nick: -.1, y: -.08 }));
  T(10.42, () => O.z({ dreh: -.35, neig: .3, rx: .5, ry: 1.2, rz: 1.1, maul: .95, y: .1 }).stoss({ rx: -3, rz: 5, neig: 1.5 })); T(10.5, () => b.wirf(O, { x: -2.1, y: -.56 }));
  T(10.6, () => O.z({ rx: .1, ry: .45, rz: .85, neig: .34, y: 0 })); T(10.86, () => O.z({ rx: .5, ry: -.5, rz: .5, neig: .1, maul: .1, dreh: -.45, nick: -.2 }));
  T(10.92, () => K.z({ nick: -.35, dreh: .4, maul: .85, braueH: 1.2, y: -.25 }).stoss({ neig: 3, y: -4 })); reihe(K, [11.25, { maul: .05, y: 0, neig: 0 }], [11.45, { dreh: .75, nick: 0, braueH: .2 }], [11.7, { maul: .5 }], [11.85, { maul: .04 }]);
  T(11.02, () => R.z({ dreh: -.6, nick: -.25, maul: .5, y: -.3 }).stoss({ neig: -2.6 })); reihe(R, [11.4, { y: 0, maul: .05 }], [11.6, { dreh: -.8, nick: 0 }]);
  T(11.2, () => { O.zeigeNote(0); O.z({ neig: 0, dreh: 0, nick: .08, rx: .82, ry: .56, rz: .42, maul: .55 }); }); T(11.45, () => O.z({ maul: 0 }));

  // König: bebt, taucht ab, explodiert
  T(12.0, () => R.z({ dreh: .12, nick: -.05, maul: 0, braueH: .3, neig: 0 })); for (let i = 0; i < 6; i++) T(12.12 + i * .075, () => R.z({ x: i % 2 ? .025 : -.025 })); T(12.58, () => R.z({ y: -.72, x: 0, nick: .25, rx: .85, ry: -.2 }));
  T(12.9, () => { R.zeigeNote(3); R.z({ y: .16, nick: -.12, maul: 1, braueH: 1.4, lx: -.92, ly: 1.05, rx: 1.02, ry: .66, rz: .3 }).stoss({ y: 4.5 }); b.wackel.v += 3; b.pendel.v += .3; b.knall(2.62, -.35, -.3, 230, 1.5); rums(2.66, 1.8); });
  for (let i = 0; i < 9; i++) T(13.24 + i * .2, () => { R.z({ y: i % 2 ? .16 : -.04, lx: i % 2 ? -.78 : -1.05, roll: i % 2 ? .12 : -.12, maul: i % 2 ? .95 : .3 }); if (!(i % 2)) rums(2.66, .5); });
  // Oma sieht sich das an. Dreht sich weg. Sagt nichts.
  reihe(O, [13.25, { dreh: .75, nick: -.05 }], [14.1, { dreh: .02, nick: .16, braue: .35 }]); reihe(K, [12.3, { dreh: .8 }], [13.1, { nick: -.2, maul: .4 }], [13.6, { maul: .05, nick: 0 }]);

  // Summe: der Topfdeckel schwingt knapp ueber Kroko herein, die Tafel schaukelt im Luftzug
  T(14.95, () => { b.summe(5); K.z({ dreh: -.75, nick: -.2, maul: .5, braueH: 1.2 }); }); T(15.2, () => K.z({ y: -.5 }).stoss({ y: -3 })); T(15.5, () => { b.tf.rz.v -= .35; b.tf.rx.v += .5; b.wackel.v += 3; b.pendel.v += .2; });
  T(15.2, () => R.z({ y: 0, dreh: -.6, nick: -.2, maul: .75, roll: 0 }).stoss({ quetsch: -1.5 })); T(15.42, () => O.z({ dreh: -.6, nick: -.12, braue: .2 }));
  reihe(K, [15.5, { y: 0, dreh: -.55, nick: -.3 }], [15.75, { maul: .1 }], [15.9, { maul: .5 }], [16.05, { maul: .05, dreh: .5, nick: 0, braueH: .2 }]); reihe(R, [15.6, { maul: .1, lx: -.6, ly: .1 }], [16.1, { dreh: -.75, nick: .05 }]);
  // Oma besteht auf ihrer Null, die anderen beiden gehen lieber in Deckung
  T(15.95, () => O.z({ dreh: -.05, nick: .2, braue: .6 })); for (let i = 0; i < 4; i++) T(16.15 + i * .17, () => { O.z({ ry: i % 2 ? .52 : .95, y: i % 2 ? 0 : .08 }); if (i % 2) rums(.06, .7); });
  reihe(K, [16.55, { dreh: .75, nick: .05, maul: 0 }], [16.72, { y: -.75 }]); reihe(R, [16.75, { dreh: -.8, ry: .3 }], [16.92, { y: -.95 }]); T(16.95, () => O.z({ nick: .02, braue: 0, braueH: .8, neig: -.05 }));

  // Pointe: es klingelt. Der Satz stimmt.
  T(17.3, () => { b.hinten.gast = b.t; });
  T(17.7, () => { K.z({ y: -.42, dreh: 1.15, nick: -.16, braueH: 1.2, maul: .3 }); R.z({ y: -.55, dreh: 1.2, nick: -.2, braueH: 1.3, maul: .3 }); O.z({ dreh: 1.1, nick: -.18, braueH: 1, neig: 0, ry: .5 }); });
  reihe(K, [19.1, { maul: .02 }], [19.65, { dreh: .7, nick: 0, braueH: .4 }], [20.45, { y: -.2, dreh: .8, nick: .1 }], [20.75, { maul: .6 }], [20.9, { maul: .05 }], [21.05, { maul: .6 }], [21.2, { maul: .05 }]);
  reihe(R, [19.25, { maul: 0 }], [19.8, { dreh: -.85, nick: .05 }], [20.55, { y: -.15, dreh: -.8, nick: .15 }], [21.0, { roll: .1 }], [21.2, { roll: -.08 }]);
  // Oma dreht sich langsam zurueck. Alle warten. Dann geht sie, die Null zuletzt.
  T(19.45, () => { O.p.dreh.k = 40; O.p.dreh.d = 12; O.z({ dreh: 0, nick: .04, braueH: -.2 }); }); T(20.15, () => { O.p.y.k = 26; O.p.y.d = 10; O.z({ y: -1.75, nick: .2, ry: 1.55, rx: .7 }); }); T(21.0, () => { O.p.kh.z = -2.2; });
  window.b = b; return b;
};
