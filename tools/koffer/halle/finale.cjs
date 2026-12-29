/* Rechnet das Bildmaterial des Finales nach vendor/koffer/halle/f-*.webp und schreibt finale.js (window.KOFFER_FINALE).
     NM=<Ordner mit node_modules (three, esbuild)> node tools/koffer/halle/finale.cjs [alles | raum,monitor,etikett,anzeige,schredder,kranz,podium,endstand,akte] [Proben]
   Braucht eine Grafikkarte. Modelle und Stoffe: finale.mjs. */
'use strict';
process.env.EINGANG = 'finale.mjs';
const fs = require('fs'), path = require('path'), R = path.resolve(__dirname, '../../..'), aus = R + '/vendor/koffer/halle/', { start } = require('./backen.cjs'), datei = aus + 'finale.js';
const GROSS = { raum: [2304, 1800, 'finale'], podium: [2560, 1440, 'podium'], endstand: [1920, 1080, 'endstand'], akte: [1920, 1080, 'akte'] }, TEILE = ['monitor', 'etikett', 'anzeige', 'schredder', 'kranz'];
const lies = () => { try { return JSON.parse(/KOFFER_FINALE = (\{[\s\S]*\});/.exec(fs.readFileSync(datei, 'utf8'))[1]); } catch { return {}; } }, leg = (n, u) => { const b = Buffer.from(u.split(',')[1], 'base64'); fs.writeFileSync(aus + n, b); console.log(n, Math.round(b.length / 1024), 'KB'); };
const schreib = o => fs.writeFileSync(datei, `/* Gebaut von tools/koffer/halle/finale.cjs - nicht von Hand aendern. Lagen sind Anteile des jeweiligen Bilds, x von links, y von oben.
   raum: boden = Fusslinie der Wand. monitor: schirm = Bildflaeche, haken = hier haengt der Koffer, oesen = Aufhaengung.
   schredder: drei Lagen im selben Rahmen; rand = Oberkante vorn, hinten = Oberkante der Rueckwand, biss = Linie zwischen den Walzen,
   maul = Auswurf, uhr/uhrR = Rundinstrument (Radius in Bildbreiten), zaehler = Fenster; walze = Kachelblatt (Spalte 0 hinten, 1 vorn). */
window.KOFFER_FINALE = {\n${Object.entries(o).map(([k, v]) => ` ${JSON.stringify(k)}:${JSON.stringify(v)}`).join(',\n')}\n};\n`);
(async () => { const w = process.argv[2] || 'alles', was = w === 'alles' ? [...Object.keys(GROSS), ...TEILE] : w.split(','), n = +(process.argv[3] || 40), o = lies(), t0 = Date.now();
  for (const a of was) { const g = GROSS[a] || [1920, 1080], { p, ende } = await start(); try { await p.evaluate(([b, h]) => { window.F = new Fertig(document.getElementById('c'), b, h); }, g); const e = await p.evaluate(([a, n]) => F[a](n), [GROSS[a] ? GROSS[a][2] : a, n]); if (GROSS[a]) { leg(`f-${a}.webp`, e.url); for (const [k, u] of Object.entries(e.dateien || {})) leg(k, u); o[a] = { datei: `f-${a}.webp`, ...e.orte }; } else { for (const [k, u] of Object.entries(e.dateien)) leg(k, u); o[a] = e.eintrag; } schreib(o); console.log(a, Math.round((Date.now() - t0) / 1000), 's'); } finally { await ende(); } } })().catch(e => { console.error(e); process.exit(1); });
