/* Baut die Orte fuer den Beamer: tools/orte/*.mjs samt three.js -> vendor/orte.js
   npm i --no-save three@0.188.0 esbuild && node tools/orte/baue.mjs     (oder NM=<Ordner mit node_modules>) */
import fs from 'fs'; import path from 'path'; import { createRequire } from 'module'; import { fileURLToPath } from 'url';
const hier = path.dirname(fileURLToPath(import.meta.url)), nm = path.resolve(process.env.NM || '.', 'node_modules'), ziel = path.join(hier, '../../vendor/orte.js');
await createRequire(nm + '/x.js')('esbuild').build({ stdin: { contents: "import { Ort } from './motor.mjs'; import { bahnhof } from './bahnhof.mjs'; import { bahnsteig } from './bahnsteig.mjs'; window.Orte = { Ort, T: bahnhof, 'T:game-screen': bahnsteig };", resolveDir: hier }, bundle: true, minify: true, format: 'iife', outfile: ziel, nodePaths: [nm], legalComments: 'inline', logLevel: 'warning', banner: { js: '/* Gebaut von tools/orte/baue.mjs - nicht von Hand aendern. Enthaelt three.js ' + JSON.parse(fs.readFileSync(path.join(nm, 'three/package.json'), 'utf8')).version + ' (MIT). */' } });
console.log('vendor/orte.js', Math.round(fs.statSync(ziel).size / 1024), 'KB');
