/* Baut die 3D-Buehne fuer den Beamer: tools/jury3d/spiel.mjs samt three.js -> vendor/jury3d.js
   npm i --no-save three esbuild && node tools/jury3d/baue.mjs     (oder NM=<Ordner mit node_modules>)
   Das Ergebnis wird eingecheckt: die Seite hat keinen Build-Schritt und laeuft ohne Netz. */
import fs from 'fs'; import path from 'path'; import { createRequire } from 'module'; import { fileURLToPath } from 'url';
const hier = path.dirname(fileURLToPath(import.meta.url)), nm = path.resolve(process.env.NM || '.', 'node_modules'), brauche = createRequire(nm + '/x.js'), esbuild = brauche('esbuild'), ziel = path.join(hier, '../../vendor/jury3d.js');
await esbuild.build({ entryPoints: [path.join(hier, 'spiel.mjs')], bundle: true, minify: true, format: 'iife', outfile: ziel, nodePaths: [nm], legalComments: 'inline', logLevel: 'warning', banner: { js: '/* Gebaut von tools/jury3d/baue.mjs - nicht von Hand aendern. Enthaelt three.js ' + JSON.parse(fs.readFileSync(path.join(nm, 'three/package.json'), 'utf8')).version + ' (MIT). */' } });
console.log('vendor/jury3d.js', Math.round(fs.statSync(ziel).size / 1024), 'KB');
