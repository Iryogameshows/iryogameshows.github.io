/* Rechnet die Ebenen der lebendigen Gepaeckhalle nach vendor/koffer/halle/leben/ und schreibt die Masse nach vendor/koffer/halle/leben.js.
     NM=<Ordner mit node_modules (three, esbuild)> node tools/koffer/halle/leben.cjs [alles | lobby,vorfeld,taube,…] [Proben] [--probe <Ordner>: Entwurf dorthin statt ins Repo]
   Braucht eine Grafikkarte, kein Netz. Szenen: leben.mjs, Einzelteile: leben-teile.mjs. */
'use strict';
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process'), { start } = require('./backen.cjs'), R = path.resolve(__dirname, '../../..'), pi = process.argv.indexOf('--probe'), PROBE = pi > 0 ? process.argv[pi + 1] : '';
const AUS = PROBE ? path.resolve(PROBE) : path.join(R, 'vendor/koffer/halle/leben'), DATEI = PROBE ? path.join(AUS, 'leben.js') : path.join(R, 'vendor/koffer/halle/leben.js'), ALLES = 'lobby,nacht,vorfeld,tafel,stand,wand,tunnel,baender,vorhangTunnel,roehre,schatten11,flug,taube,haende,masken,fund,schilder,deckel'.split(',');
const lies = () => { try { return JSON.parse(/KOFFER_LEBEN = (\{[\s\S]*\});/.exec(fs.readFileSync(DATEI, 'utf8'))[1]); } catch { return { bilder: {}, teile: {} }; } };
const zeilen = o => Object.entries(o).map(([k, v]) => ` ${JSON.stringify(k)}:${JSON.stringify(v)}`).join(',\n');
const schreib = o => fs.writeFileSync(DATEI, `/* Gebaut von tools/koffer/halle/leben.cjs - nicht von Hand aendern. Bilder dazu: vendor/koffer/halle/leben/.
   Alle Lagen sind Anteile des jeweiligen Bilds (0..1), x von links, y von oben; Bedeutung wie in orte.js. */
window.KOFFER_LEBEN = {"bilder":{\n${zeilen(o.bilder)}\n},\n"teile":{\n${zeilen(o.teile)}\n}};\n`);
(async () => {
  fs.mkdirSync(AUS, { recursive: true }); const was = !process.argv[2] || process.argv[2] === 'alles' ? ALLES : process.argv[2].split(','), n = +process.argv[3] || 40, t0 = Date.now(), { p, ende } = await start(undefined, 'leben-teile.mjs'), o = lies();
  try {
    await p.evaluate(() => { window.F = new Leben(document.getElementById('c')); }); console.log('aufgebaut', Date.now() - t0, 'ms');
    for (const a of was) {
      if (a === 'deckel') { /* eigenes Werkzeug, anderer Raum */ execFileSync(process.execPath, [path.join(__dirname, '../dinge/deckel.cjs'), AUS, String(Math.max(24, n))], { stdio: 'inherit' }); o.teile.deckel = JSON.parse(fs.readFileSync(path.join(AUS, 'deckel.json'), 'utf8')); fs.unlinkSync(path.join(AUS, 'deckel.json')); schreib(o); continue; }
      const e = await p.evaluate(([a, n]) => F[a](n), [a, n]);
      for (const [k, u] of Object.entries(e.dateien || {})) { const b = Buffer.from(u.split(',')[1], 'base64'); fs.writeFileSync(path.join(AUS, k), b); console.log(' ', k, Math.round(b.length / 1024), 'KB'); }
      if (e.bild) o.bilder[a] = { ...(o.bilder[a] || {}), ...e.bild }; if (e.teil) o.teile[a] = e.teil; if (e.teile) Object.assign(o.teile, e.teile); console.log(a, Date.now() - t0, 'ms'); schreib(o);
    }
  } finally { await ende(); }
})().catch(e => { console.error(String(e.stack || e).slice(0, 1500)); process.exit(1); });
