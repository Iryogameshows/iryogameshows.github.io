/* Schneidet die Toene der Show aus freien Aufnahmen:
     vendor/klang.js          Spielgeraeusche (SFX in js/core.js)
     vendor/musik/<intro>.mp3 Musik der Film-Intros (INTRO_MUSIK in js/intro.js)

     node tools/klang/baue.mjs [Ordner]   (Ordner fuer die Originale, Vorgabe tools/klang/quelle)

   Fehlende Originale werden geholt. Braucht ffmpeg. David hat alles nach Gehoer
   ausgesucht, nichts davon ist synthetisch oder nachgespielt.

   Quellen: FSD50K (Freesound, nur Clips mit CC0 in den Metadaten; Zahl = Freesound-Nummer)
   und die Sammlung Public-Domain-Music, beide auf Hugging Face.

   Die Geraeusche stehen als Zeichenkette in einer .js-Datei, weil sie auf den Punkt kommen
   muessen (Web Audio) und fetch() bei file:// nicht geht. Musik spielt ein <audio>, das darf. */
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HIER = dirname(fileURLToPath(import.meta.url)), VENDOR = join(HIER, '../../vendor');
const QUELLE = process.argv[2] || join(HIER, 'quelle');
const NETZ = { fsd: 'https://huggingface.co/datasets/Fhrozen/FSD50k/resolve/main/clips/', mus: 'https://huggingface.co/datasets/SoundSafari/Public-Domain-Music/resolve/main/' };
const FSD = (n, teil = 'dev') => ['fsd', `${teil}/${n}.wav`], MUS = t => ['mus', t + '.mp3'];

/** Name: Quelle, ab (s), dauer (s), aus = Ausklang (s), filter = ffmpeg-Filter davor */
const GERAEUSCHE = {
  buzzer:        { von: FSD(17468, 'eval'), ab: .2, dauer: .55, aus: .08, filter: 'lowpass=f=3600' },   // Summer einer Waschanlage
  falsch:        { von: FSD(419086, 'eval'), ab: .3, dauer: .9, aus: .06, filter: 'asetrate=44100*.82,aresample=44100,lowpass=f=2600' }, // lauter Summer, tiefer: das "Aeaeh" aus dem Fernsehen
  schreibglocke: { von: FSD(433596, 'eval'), dauer: 1.1, aus: .4 },   // Schreibmaschine am Zeilenende
  klingel:       { von: FSD(434627), dauer: 1.2, aus: .4 },           // kleine Klingel an einer Rezeption
  klatschen:     { von: FSD(138113), dauer: 2.6, aus: 1.1 },          // kleine Runde klatscht im Zimmer
  beifall:       { von: FSD(196091), dauer: 5, aus: 2 },              // begeisterter Applaus
  taste:         { von: FSD(433600, 'eval'), dauer: .35, aus: .1 },   // eine Taste der Schreibmaschine
  bigband:       { von: MUS('U.S. Army Blues - Walk That Dog'), ab: 192.45, dauer: 13.5, aus: 3.5 }, // letzter Akkord, live im Club
};
/** treffer = Stelle im Stueck, die auf hit (Titel im Intro, siehe INTRO_* in js/intro.js) faellt */
const MUSIK = {
  primetime:   { von: MUS("U.S. Army Blues - Kelli's Number"), treffer: 12.8, hit: 7.85 },
  tresor:      { von: MUS('Pipe Choir - Spy Theme'), treffer: .4, hit: 3.5 },
  geisterbahn: { von: MUS('Zane Little - Sinister Abode'), treffer: 22.6, hit: 9 },
  outrun:      { von: MUS('Zane Little - Midnight Cruiser'), treffer: 8.8, hit: 7.6 },
  // vorlaeufig, David hat die ersten Vorschlaege abgelehnt:
  arcade:      { von: MUS('HoliznaCC0 - Unbeatable Arcade Machine'), treffer: 44.1, hit: 9.8 },
  regie:       { von: MUS('Karen - The News Update'), treffer: 12.85, hit: 8.4 },
  drache:      { von: MUS('Skidmore College Orchestra - X. La grande porte de Kiev Allegro alla breve. Maestoso. Con gran'), treffer: 97, hit: 8.6 },
};
const MUSIK_DAUER = 26;

const SR = 44100;
async function hol([art, pfad]){
  const ziel = join(QUELLE, art, pfad);
  if (existsSync(ziel) && statSync(ziel).size) return ziel;
  mkdirSync(dirname(ziel), { recursive: true });
  const r = await fetch(NETZ[art] + pfad.split('/').map(encodeURIComponent).join('/'));
  if (!r.ok) throw new Error(r.status + ' ' + pfad);
  writeFileSync(ziel, Buffer.from(await r.arrayBuffer()));
  return ziel;
}
const ffmpeg = (args, input) => execFileSync('ffmpeg', ['-v', 'error', ...args], { input, maxBuffer: 1 << 28 });
/** Anlauf weg, weich ausgeblendet, auf gleiche Spitze gebracht. */
async function geraeusch({ von, ab = 0, dauer, aus, filter }){
  const roh = ffmpeg(['-ss', String(ab), '-t', String(dauer + 1), '-i', await hol(von), '-af', ['highpass=f=40', filter].filter(Boolean).join(','), '-ac', '1', '-ar', String(SR), '-f', 'f32le', '-']);
  const x = new Float32Array(roh.buffer.slice(roh.byteOffset, roh.byteOffset + roh.length - roh.length % 4));
  const hoch = a => a.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
  const s = hoch(x); let an = 0; while (Math.abs(x[an]) < s * .03) an++;
  an = Math.max(0, an - Math.round(SR * .003));
  const y = x.slice(an, an + Math.round(dauer * SR)), n = y.length, e = SR * .003, a = aus * SR, g = .89 / hoch(y);
  for (let i = 0; i < n; i++) y[i] *= g * Math.min(1, i / e) * Math.pow(Math.min(1, (n - i) / a), 1.6);
  return ffmpeg(['-f', 'f32le', '-ac', '1', '-ar', String(SR), '-i', '-', '-c:a', 'libmp3lame', '-q:a', '5', '-f', 'mp3', '-'], Buffer.from(y.buffer));
}
const klang = {};
for (const [name, was] of Object.entries(GERAEUSCHE)) klang[name] = (await geraeusch(was)).toString('base64');
writeFileSync(join(VENDOR, 'klang.js'), '/* Erzeugt von tools/klang/baue.mjs - nicht von Hand aendern. Quellen und Lizenzen stehen dort. */\nwindow.KLANG=' + JSON.stringify(klang) + ';\n');
mkdirSync(join(VENDOR, 'musik'), { recursive: true });
for (const [name, { von, treffer, hit }] of Object.entries(MUSIK)){
  const ab = Math.max(0, treffer - hit), warte = Math.round(Math.max(0, hit - treffer) * 1000);
  const quelle = ['-ss', String(ab), '-t', String(MUSIK_DAUER), '-i', await hol(von), '-map', '0:a'];
  // Lautheit messen und mit EINEM Faktor angleichen: loudnorm in einem Durchgang zoege die leise Stelle vor dem Titel hoch.
  const mess = spawnSync('ffmpeg', ['-hide_banner', ...quelle, '-af', 'ebur128', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
  const lufs = Number(/I:\s+(-?[\d.]+) LUFS/.exec(mess.slice(mess.lastIndexOf('Summary')))?.[1]);
  ffmpeg(['-y', ...quelle, '-map_metadata', '-1', '-af',
    `volume=${-17 - lufs}dB,alimiter=limit=0.85:level=0,afade=t=in:d=${ab ? 0.25 : 0.01},afade=t=out:st=${MUSIK_DAUER - 6}:d=6,adelay=${warte}:all=1,asetpts=N/SR/TB`,
    '-ar', String(SR), '-c:a', 'libmp3lame', '-q:a', '4', join(VENDOR, 'musik', name + '.mp3')]);
}
console.log(Object.keys(klang).length + ' Geraeusche, ' + Object.keys(MUSIK).length + ' Musikstuecke');
