/* Baut das Puppenhaus von „Kamera an!": tools/puppenhaus/regie.mjs samt three.js -> vendor/puppenhaus.js
     NM=<Ordner mit node_modules (three, @esbuild)> node tools/puppenhaus/baue.mjs */
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process'; import { fileURLToPath } from 'url';
const hier = path.dirname(fileURLToPath(import.meta.url)), nm = path.resolve(process.env.NM || '.', 'node_modules'), ziel = path.join(hier, '../../vendor/puppenhaus.js');
const exe = [path.join(nm, '@esbuild', `${process.platform}-${process.arch}`, process.platform === 'win32' ? 'esbuild.exe' : 'bin/esbuild'), path.join(nm, 'esbuild/bin/esbuild')].find(f => fs.existsSync(f)); if (!exe) { console.error('esbuild nicht gefunden in ' + nm); process.exit(1); }
const drei = JSON.parse(fs.readFileSync(path.join(nm, 'three/package.json'), 'utf8')).version;
execFileSync(exe, ['regie.mjs', '--bundle', '--minify', '--format=iife', '--log-level=warning', '--charset=utf8', '--legal-comments=inline', '--outfile=' + ziel, `--banner:js=/* Gebaut von tools/puppenhaus/baue.mjs - nicht von Hand aendern. Enthaelt three.js ${drei} (MIT). */`], { cwd: hier, env: { ...process.env, NODE_PATH: nm }, stdio: 'inherit' });
console.log('vendor/puppenhaus.js', Math.round(fs.statSync(ziel).size / 1024), 'KB');
