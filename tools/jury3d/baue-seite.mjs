/* Baut die Testseite (eine Datei, laeuft ohne Server):
   npm i --no-save three esbuild && node tools/jury3d/baue-seite.mjs <ziel.html> [Ordner mit node_modules] */
import fs from 'fs'; import path from 'path'; import { createRequire } from 'module'; import { fileURLToPath } from 'url';
const hier = path.dirname(fileURLToPath(import.meta.url)), nm = path.resolve(process.argv[3] || '.', 'node_modules'), esbuild = createRequire(nm + '/x.js')('esbuild');
const r = await esbuild.build({ entryPoints: [hier + '/probe.mjs'], bundle: true, minify: true, format: 'iife', write: false, nodePaths: [nm] }), V = hier + '/../../vendor/fonts/';
const css = fs.readFileSync(V + 'permanent-marker_patrick-hand-ace58c.css', 'utf8').replace(/url\(([^)]+)\)/g, (m, u) => `url(data:font/woff2;base64,${fs.readFileSync(V + u.replace(/['"]/g, '')).toString('base64')})`);
const js = r.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
fs.writeFileSync(process.argv[2], fs.readFileSync(hier + '/seite.html', 'utf8').replace('/*FONT*/', () => css).replace('/*SZENE*/', () => js)); console.log('ok', fs.statSync(process.argv[2]).size);
