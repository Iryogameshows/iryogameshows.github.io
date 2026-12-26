/* Misst das Licht am Platz des Bewohners in allen acht Zimmern und schreibt tools/puppenhaus/licht.mjs (danach tools/puppenhaus/baue.mjs).
     NM=<Ordner mit node_modules> VORLAGEN=<Kamera-Vorlagen> node tools/kamera/licht.cjs     rund 60 s */
'use strict';
const { auf } = require('./baue.cjs'), fs = require('fs'), path = require('path');
(async () => { const { p, zu } = await auf(), P = {}; try { for (const n of await p.evaluate(() => X.zimmerliste())) P[n] = (await p.evaluate(n => X.lichtprobe(n, 128), n)).sh; } finally { await zu(); } fs.writeFileSync(path.join(__dirname, '../puppenhaus/licht.mjs'), `/* Gebaut von tools/kamera/licht.cjs - nicht von Hand aendern. Licht am Platz des Bewohners je Zimmer: neun Kugelfunktionen zu je drei Farben, so wie THREE.LightProbe sie erwartet. */\nexport const PROBE = ${JSON.stringify(P)};\n`); console.log(Object.keys(P).length, 'Zimmer gemessen'); process.exit(0); })().catch(e => { console.error(e.message.slice(0, 600)); process.exit(1); });
