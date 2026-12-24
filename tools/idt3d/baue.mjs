/* Baut die 3D-Bühne von „Identitäter" für den Beamer: tools/idt3d/regie.mjs samt three.js -> vendor/idt3d.js
     npm i --no-save three esbuild && node tools/idt3d/baue.mjs        (oder NM=<Ordner mit node_modules>)
     node tools/idt3d/baue.mjs --probe     zusätzlich tools/idt3d/probe.js für die Probenseite (nicht einchecken)
   Der Figurenschnitzer läuft in eigenen Threads. Er wird zuerst gebündelt und steht als Text im
   Hauptbündel: so gibt es nur eine Datei, und es läuft auch ohne Server (file://). */
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process'; import { fileURLToPath } from 'url';
const hier = path.dirname(fileURLToPath(import.meta.url)), nm = path.resolve(process.env.NM || '.', 'node_modules'), ziel = path.join(hier, '../../vendor/idt3d.js');
/* esbuild als npm-Paket oder, wo nur die .exe liegt, direkt */
const exe = [path.join(nm, '@esbuild', `${process.platform}-${process.arch}`, process.platform === 'win32' ? 'esbuild.exe' : 'bin/esbuild'), path.join(nm, 'esbuild/bin/esbuild')].find(f => fs.existsSync(f)); if (!exe) { console.error('esbuild nicht gefunden in ' + nm); process.exit(1); }
const es = (ein, ...o) => execFileSync(exe, [ein, '--bundle', '--minify', '--format=iife', '--log-level=warning', '--charset=utf8', ...o], { cwd: hier, env: { ...process.env, NODE_PATH: nm }, maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'inherit'] });
const werk = es('werker.mjs').toString(), zwischen = path.join(hier, '.werker-text.mjs'); fs.writeFileSync(zwischen, 'export default ' + JSON.stringify(werk) + ';\n');
try {
  const drei = JSON.parse(fs.readFileSync(path.join(nm, 'three/package.json'), 'utf8')).version;
  es('regie.mjs', '--outfile=' + ziel, '--legal-comments=inline', `--banner:js=/* Gebaut von tools/idt3d/baue.mjs - nicht von Hand aendern. Enthaelt three.js ${drei} (MIT). */`); console.log('vendor/idt3d.js', Math.round(fs.statSync(ziel).size / 1024), 'KB, davon Schnitzer', Math.round(werk.length / 1024), 'KB');
} finally { fs.unlinkSync(zwischen); }
