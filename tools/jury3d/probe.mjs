/* Probeszene: ein Text, drei Urteile. Zum Anschauen, bevor die Show umgebaut wird.
   Geschaut wird mit dem Kopf (dreh/nick), nicht mit den Augen. Vor jeder grossen
   Bewegung steht eine Pause - Komik braucht Stillstand. */
import { Buehne } from './szene.mjs';
window.probe = (canvas, w, h) => {
  const b = new Buehne(canvas, w, h); b.besetze([['kroko', 'Richter Kroko'], ['oma', 'Oma Gerda'], ['koenig', 'König Kurt']]);
  b.schreibe('Mein Dackel hat den Wecker gefressen.', 'Anna'); const [K, O, R] = b.puppen, alle = f => b.puppen.forEach(f);
  b.kam = [ { t: 0, d: 1, p: [-.5, 1.2, 17], z: [.1, 1.75, 1], f: 19, blende: 1 }, { t: .4, d: 3, p: [-.9, 1.7, 20.4], z: [.02, 1.68, 0], f: 20, blende: 1.05 },
    { t: 5.5, d: .1, schnitt: true, p: [-3.7, 1.45, 10.8], z: [-2.35, 1.28, 0], scharf: [-2.7, 1.2, .8], f: 17, zu: .018, blende: 1.7 },
    { t: 8.1, d: .1, schnitt: true, p: [1.0, 1.0, 10.2], z: [.22, 1.3, 0], scharf: [.06, 1.2, .6], f: 16, zu: .03, blende: 1.7 }, { t: 9.72, d: .1, schnitt: true, p: [.9, 1.45, 17.5], z: [-.6, 1.95, 0], f: 20, blende: 1.05 },
    { t: 11.2, d: .1, schnitt: true, p: [3.5, 1.15, 11.2], z: [2.5, 1.42, 0], scharf: [2.66, 1.3, .6], f: 18.5, zu: .015, blende: 1.7 }, { t: 13.2, d: 1.4, p: [.3, 1.6, 20.2], z: [.1, 1.72, 0], f: 20, blende: 1.05 } ];
  b.bei(.35, () => { b.auf.z = 1; });
  // Auftritt: noch waehrend der Vorhang laeuft
  b.bei(1.05, () => { K.z({ y: 0 }).stoss({ neig: 1.6 }); }); b.bei(1.3, () => K.z({ maul: .8, nick: -.15 })); b.bei(1.65, () => K.z({ maul: .02, nick: 0, dreh: .5 }));
  b.bei(1.45, () => O.z({ y: -.78 })); b.bei(2.0, () => O.z({ dreh: -.5 })); b.bei(2.4, () => O.z({ dreh: .45 })); b.bei(2.8, () => { O.z({ y: 0, dreh: 0 }); });
  b.bei(1.85, () => { R.z({ y: .05, dreh: -.4 }).stoss({ y: 4, roll: 3 }); }); b.bei(2.05, () => R.z({ rx: .95, ry: 1.0, maul: .5 })); for (let i = 0; i < 4; i++) b.bei(2.25 + i * .15, () => R.z({ rx: i % 2 ? .78 : 1.05 })); b.bei(2.95, () => { R.z({ y: 0, rx: .6, ry: .06, maul: .02, dreh: -.1 }); K.z({ dreh: .05 }); });
  // Tafel kracht herunter
  b.bei(3.5, () => { b.tf.y.z = 0; b.tf.rz.v = .8; }); b.bei(3.85, () => { b.wackel.v += 3; b.tf.rx.v = 1.2; alle(p => p.z({ braueH: 1.2, nick: -.42, maul: .35, dreh: -p.x0 * .15 }).stoss({ quetsch: -1.6, y: -2 })); }); b.bei(4.3, () => alle(p => p.z({ braueH: .3, maul: .02, dreh: -p.x0 * .15 - .16 }))); b.bei(4.65, () => alle(p => p.z({ dreh: -p.x0 * .15 + .16 }))); b.bei(4.95, () => alle(p => p.z({ dreh: -p.x0 * .15 - .14, nick: -.34 }))); b.bei(5.2, () => alle(p => p.z({ dreh: -p.x0 * .15 + .16 })));
  // Kroko: wiegt den Kopf, sackt weg, kommt mit der 2 hoch
  b.bei(5.5, () => K.z({ dreh: -.1, nick: .1, braueH: 0, roll: .24 })); b.bei(6.05, () => K.z({ roll: -.22, dreh: .1 })); b.bei(6.55, () => K.z({ roll: .05, nick: .3, y: -.5, rx: .78, ry: .3, rz: .45, maul: 0 }));
  b.bei(7.05, () => { K.zeigeNote(2); K.z({ y: .06, nick: -.12, roll: 0, dreh: -.12, maul: .9, braueH: .9, rx: 1.02, ry: .5, rz: .3 }); }); b.bei(7.32, () => K.z({ maul: .12, y: 0 })); b.bei(7.48, () => K.z({ maul: .7 })); b.bei(7.68, () => K.z({ maul: .02, nick: 0 }));
  // Oma: starrt. Lange. Dann wirft sie.
  b.bei(8.1, () => O.z({ dreh: .1, nick: .2, roll: -.04, braue: .5, braueH: -.6, maul: 0 })); b.bei(8.75, () => O.z({ dreh: -.02, nick: .3 })); b.bei(9.3, () => { O.z({ dreh: -.42, neig: -.26, rx: 1.0, ry: 1.0, rz: -.15, nick: .05 }); }); b.bei(9.72, () => { O.z({ dreh: .1, neig: .27, rx: .7, ry: .85, rz: 1.15, maul: .95 }); }); b.bei(9.8, () => b.wirf(O, { x: -2.42, y: -.62 }));
  b.bei(10.16, () => { K.z({ nick: -.35, dreh: .35, maul: .7 }).stoss({ neig: 4, y: -4 }); R.z({ dreh: -.5, nick: -.2, maul: .45 }).stoss({ neig: -2.6 }); }); b.bei(10.35, () => { O.zeigeNote(0); O.z({ neig: 0, dreh: 0, nick: .08, rx: .82, ry: .56, rz: .42, maul: 0 }); }); b.bei(10.85, () => { K.z({ dreh: .55, nick: 0, maul: .1 }); });
  // König: bebt, taucht ab, explodiert
  b.bei(11.2, () => R.z({ dreh: .12, nick: -.05, maul: 0, braueH: .3 })); for (let i = 0; i < 6; i++) b.bei(11.35 + i * .075, () => R.z({ x: i % 2 ? .025 : -.025 })); b.bei(11.8, () => R.z({ y: -.62, x: 0, nick: .25 }));
  b.bei(12.08, () => { R.zeigeNote(3); R.z({ y: .32, nick: -.22, maul: 1, braueH: 1.6, lx: -.92, ly: 1.1, rx: .92, ry: .72, rz: .3 }).stoss({ y: 5 }); b.wackel.v += 3; b.knall(2.0, -.3, .6, 130); b.knall(3.5, -.3, .5, 110); }); for (let i = 0; i < 8; i++) b.bei(12.42 + i * .2, () => R.z({ y: i % 2 ? .26 : .0, lx: i % 2 ? -.78 : -1.05, roll: i % 2 ? .13 : -.13, maul: i % 2 ? .95 : .4 }));
  // Summe: der Topfdeckel schwingt herein
  b.bei(13.9, () => b.summe(5)); b.bei(14.16, () => { K.z({ dreh: .6, nick: -.12, maul: .5 }); O.z({ dreh: .5, nick: -.1, maul: 0, braue: .3 }); R.z({ y: 0, dreh: .1, nick: -.4, maul: .75, roll: 0 }).stoss({ quetsch: -1.5 }); b.wackel.v += 3; }); for (let i = 0; i < 5; i++) b.bei(14.6 + i * .18, () => K.z({ maul: i % 2 ? .1 : .6 })); // Schluss: Oma besteht auf ihrer Null, die anderen beiden gehen lieber in Deckung
  b.bei(15.1, () => O.z({ dreh: -.05, nick: .2, braue: .55 })); for (let i = 0; i < 4; i++) b.bei(15.5 + i * .17, () => O.z({ ry: i % 2 ? .56 : .95, y: i % 2 ? 0 : .08 }));
  b.bei(16.0, () => { K.z({ dreh: .75, nick: .05, maul: 0 }); R.z({ dreh: -.8, nick: .05, maul: 0, lx: -.6, ly: .06, rx: .75, ry: .3 }); }); b.bei(16.7, () => { K.z({ y: -.75 }); }); b.bei(16.95, () => R.z({ y: -.95 })); b.bei(17.6, () => O.z({ dreh: -.4 })); b.bei(18.1, () => O.z({ dreh: .35 })); b.bei(18.7, () => O.z({ dreh: 0, nick: .1, braue: 0, braueH: .3 }));
  window.b = b; return b;
};
