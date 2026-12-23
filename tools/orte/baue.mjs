/* Baut die Orte fuer den Beamer: tools/orte/*.mjs samt three.js -> vendor/orte.js
   npm i --no-save three@0.188.0 esbuild && node tools/orte/baue.mjs     (oder NM=<Ordner mit node_modules>)

   Neuer Ort: eigene Datei mit einer Funktion gleichen Namens (Vorbild bahnsteig.mjs), hier in ORTE eintragen,
   dazu Design in js/theme.js und Schluessel in mainscreen/orte.js. */
import fs from 'fs'; import path from 'path'; import { createRequire } from 'module'; import { fileURLToPath } from 'url';
const hier = path.dirname(fileURLToPath(import.meta.url)), R = path.join(hier, '../..'), nm = path.resolve(process.env.NM || '.', 'node_modules'), ziel = path.join(R, 'vendor/orte.js');
/* Schluessel im Design-Verzeichnis -> Datei und Funktion */
const ORTE = { T: 'bahnsteig', JM: 'jahrmarkt', SM: 'supermarkt', EL: 'elektroladen', KO: 'konditorei', MU: 'museum', TH: 'turnhalle', WS: 'waschsalon', HB: 'hallenbad', GH: 'gewaechshaus' };
/* Schriften, mit denen die Orte auf Leinwaende malen: [Familie, Staerke]. Die Datei steht in vendor/fonts/*.css.
   Im Ort heissen sie 'Ort <Familie>': unter ihrem eigenen Namen gewann die Fassung aus dem Stylesheet, und die ist
   ungeladen, sobald der Spiegel das Stylesheet neu einhaengt - mitten im Abend standen Fragen in Serifen da. */
const SCHRIFTEN = [['Bebas Neue', '400'], ['Permanent Marker', '400'], ['Inter', '700'], ['Rye', '400'], ['Anton', '400'], ['VT323', '400'], ['Unbounded', '800'], ['Shrikhand', '400'], ['Playfair Display', '700'], ['IBM Plex Mono', '600'], ['Oswald', '700'], ['Lilita One', '400'], ['Jost', '700'], ['Zilla Slab', '700'], ['Patrick Hand', '400']];
const css = fs.readdirSync(path.join(R, 'vendor/fonts')).filter(f => f.endsWith('.css')).map(f => fs.readFileSync(path.join(R, 'vendor/fonts', f), 'utf8')).join('\n'), datei = ([f, w]) => { const b = [...css.matchAll(/@font-face\s*{[^}]*}/g)].map(m => m[0]).filter(b => b.includes(`'${f}'`) && (!/unicode-range/.test(b) || /U\+0000-00FF/.test(b)) && !/font-style:\s*italic/.test(b)), t = b.find(b => new RegExp(`font-weight:\\s*${w}\\b`).test(b)) || b[0], m = t && /files\/([^)'"]+)/.exec(t); if (!m) throw Error('Schrift fehlt in vendor/fonts: ' + f); return ['Ort ' + f, m[1], w]; };
const contents = "import { Ort } from './motor.mjs'; import { buehne } from './buehne.mjs';" + Object.values(ORTE).map(f => `import { ${f} } from './${f}.mjs';`).join('') + 'const mit = f => Object.assign(o => buehne(o, f), { klappe: f.klappe });window.Orte = { Ort, SCHRIFTEN: ' + JSON.stringify(SCHRIFTEN.map(datei)) + Object.entries(ORTE).map(([k, f]) => `, ${k}: mit(${f})`).join('') + ' };';
await createRequire(nm + '/x.js')('esbuild').build({ stdin: { contents, resolveDir: hier }, bundle: true, minify: true, format: 'iife', outfile: ziel, nodePaths: [nm], legalComments: 'inline', logLevel: 'warning', banner: { js: '/* Gebaut von tools/orte/baue.mjs - nicht von Hand aendern. Enthaelt three.js ' + JSON.parse(fs.readFileSync(path.join(nm, 'three/package.json'), 'utf8')).version + ' (MIT). */' } });
console.log('vendor/orte.js', Math.round(fs.statSync(ziel).size / 1024), 'KB');
