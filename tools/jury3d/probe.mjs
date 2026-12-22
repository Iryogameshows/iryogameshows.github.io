/* Probeszene: ein Text, drei Urteile. Zum Anschauen, bevor die Show umgebaut wird. */
import { Buehne } from './szene.mjs';
window.probe = (canvas, w, h) => {
  const b = new Buehne(canvas, w, h); b.besetze([['kroko', 'Richter Kroko'], ['oma', 'Oma Gerda'], ['koenig', 'König Kurt']]);
  b.schreibe('Mein Dackel hat den Wecker gefressen.', 'Anna'); const [K, O, R] = b.puppen, alle = f => b.puppen.forEach(f);
  b.kam = [ { t: 0, d: 1, p: [0, 1.0, 9.2], z: [0, 1.4, 0], f: 30 }, { t: .5, d: 2.6, p: [0, 1.5, 13.4], z: [0, 1.62, 0], f: 30 },
    { t: 5.4, d: .1, schnitt: true, p: [-1.55, 1.3, 6.1], z: [-2.65, 1.28, .2], f: 27, zu: .03, r: .03 },
    { t: 8.0, d: .1, schnitt: true, p: [.5, 1.05, 5.7], z: [0, 1.3, .2], f: 27, zu: .045, r: -.035 }, { t: 9.55, d: .1, schnitt: true, p: [-.9, 1.5, 11.4], z: [-.1, 1.9, 0], f: 31 },
    { t: 11.0, d: .1, schnitt: true, p: [1.7, 1.15, 6.3], z: [2.65, 1.5, .1], f: 29, zu: .03, r: .03 }, { t: 13.1, d: 1.5, p: [0, 1.5, 13.0], z: [0, 1.7, 0], f: 30 } ];
  b.bei(.45, () => { b.auf.z = 1; });
  // Auftritt: jeder kommt anders
  b.bei(1.75, () => { K.z({ y: 0, maul: .1 }).stoss({ neig: 2 }); }); b.bei(1.95, () => K.z({ maul: .75, braueH: .6 })); b.bei(2.35, () => K.z({ maul: .03, braueH: 0, dreh: .35, bx: .4 }));
  b.bei(2.15, () => O.z({ y: -.62, lid: .5 })); b.bei(2.75, () => O.z({ bx: -.55 })); b.bei(3.05, () => { O.z({ y: 0, bx: 0, lid: .22, braue: -.12 }); });
  b.bei(2.5, () => { R.z({ y: 0, dreh: -.4 }).stoss({ y: 5, roll: 3 }); }); b.bei(2.7, () => R.z({ lx: -.95, ly: .85, rx: .95, ry: .85, maul: .5 })); b.bei(3.25, () => R.z({ lx: -.62, ly: .1, rx: .62, ry: .1, maul: .04, dreh: 0 }));
  // Tafel faellt, alle erschrecken und lesen
  b.bei(3.6, () => { b.tf.y.z = 0; b.tf.rz.v = .9; }); b.bei(3.95, () => { b.wackel.v += 4; b.tf.rx.v = 1.3; alle(p => p.z({ auge: 1.22, lid: 0, braueH: 1, nick: -.24, by: .42, maul: .3, bx: -p.x0 * .16, dreh: -p.x0 * .13 }).stoss({ quetsch: -1.6 })); });
  b.bei(4.3, () => alle(p => p.z({ auge: 1, braueH: .3, maul: .05 }))); for (let i = 0; i < 7; i++) b.bei(4.45 + i * .16, () => alle(p => p.z({ bx: -p.x0 * .16 + (i % 4 - 1.5) * .16 })));
  // Kroko: zoegert, wiegt ab, 2
  b.bei(5.4, () => K.z({ dreh: .1, nick: .06, by: -.05, bx: .25, lid: .42, braue: -.1, braueH: 0, rx: .28, ry: .82, rz: .72 })); b.bei(5.9, () => K.z({ roll: .2, bx: -.4 })); b.bei(6.35, () => K.z({ roll: -.16, bx: .4 })); b.bei(6.75, () => K.z({ y: -.28, lid: .7, rx: .82, ry: .3, rz: .4 }));
  b.bei(6.95, () => { K.zeigeNote(2); K.z({ y: .1, roll: .06, lid: .05, bx: .1, by: 0, maul: .85, braueH: .8, rx: .78, ry: .62, rz: .5 }); }); b.bei(7.15, () => { K.z({ maul: .2 }); b.wackel.v += 2; }); b.bei(7.3, () => K.z({ maul: .7, y: 0 })); b.bei(7.48, () => K.z({ maul: .06, lid: .3 }));
  // Oma: Lider runter, Kopfschuetteln, holt aus, wirft
  b.bei(8.0, () => O.z({ dreh: .06, nick: .1, by: 0, bx: .05, lid: .55, unter: .45, braue: -.5, braueH: -.5 })); for (let i = 0; i < 6; i++) b.bei(8.35 + i * .115, () => O.z({ dreh: i % 2 ? .38 : -.34 }));
  b.bei(9.05, () => { O.z({ dreh: -.35, neig: -.28, rx: .85, ry: 1.05, rz: -.25, maul: .15 }); }); b.bei(9.5, () => { O.z({ dreh: .15, neig: .24, rx: .3, ry: 1.1, rz: 1.05, maul: 1, braue: -.6, lid: .3 }); }); b.bei(9.62, () => b.wirf(O, { x: -2.35, y: -.42 }));
  b.bei(10.0, () => { K.z({ lid: 0, auge: 1.25, dreh: .4, bx: .3, by: .3, maul: .55 }).stoss({ neig: 3 }); R.z({ lid: 0, auge: 1.25, dreh: -.4, by: .3, bx: -.3, maul: .5 }).stoss({ neig: -3 }); }); b.bei(10.15, () => { O.zeigeNote(0); O.z({ neig: 0, dreh: 0, rx: .8, ry: .6, rz: .5, maul: .1, lid: .5 }); }); b.bei(10.5, () => { O.z({ maul: .7 }); }); b.bei(10.7, () => O.z({ maul: .08, nick: -.12 }));
  // Koenig: haelt es nicht aus, explodiert vor Freude, 3
  b.bei(11.0, () => R.z({ dreh: -.1, bx: 0, by: 0, auge: 1, lid: .1, maul: .1, braue: .25, braueH: .4, roll: .1 })); for (let i = 0; i < 5; i++) b.bei(11.1 + i * .09, () => R.z({ x: i % 2 ? .03 : -.03 })); b.bei(11.55, () => R.z({ y: -.45, lid: .75, x: 0, braueH: 0 }));
  b.bei(11.78, () => { R.zeigeNote(3); R.z({ y: .34, lid: 0, auge: 1.25, maul: 1, braueH: 1.3, braue: .3, lx: -.92, ly: 1.15, rx: .92, ry: .8, rz: .35, roll: -.06, nick: -.1 }).stoss({ y: 5 }); b.wackel.v += 5; b.knall(1.7, -.2, .7, 170); b.knall(3.7, -.2, .7, 170); }); for (let i = 0; i < 9; i++) b.bei(12.1 + i * .19, () => R.z({ y: i % 2 ? .3 : .02, lx: i % 2 ? -.8 : -1.05, roll: i % 2 ? .1 : -.1, maul: i % 2 ? .95 : .55 }));
  // Summe: Siegel schlaegt ein
  b.bei(13.95, () => { b.stempel(5); }); b.bei(14.07, () => { b.wackel.v += 10; b.tf.rx.v -= 1.7; b.tf.rz.v -= .5; b.knall(-3.6, -.2, .8, 40); b.knall(3.6, -.2, .8, 40); alle(p => p.stoss({ quetsch: 1.4 })); K.z({ maul: .8, dreh: 0, lid: .1, auge: 1, bx: .1, by: .15 }); O.z({ lid: .62, dreh: -.45, nick: -.15 }); R.z({ y: 0, maul: .8 }); }); for (let i = 0; i < 6; i++) b.bei(14.4 + i * .17, () => { K.z({ maul: i % 2 ? .2 : .75, y: i % 2 ? 0 : .08 }); });
  window.b = b; return b;
};
