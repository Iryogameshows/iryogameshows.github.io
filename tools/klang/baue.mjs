/* Schneidet die Toene der Show aus freien Aufnahmen:
     vendor/klang.js          Spielgeraeusche (SFX in js/core.js)
     vendor/musik/<intro>.mp3 Musik der Film-Intros (INTRO_MUSIK in js/intro.js)

     vendor/musik/jury-*.mp3  Hintergrundmusik der Jury (js/jury-musik.js)
     vendor/musik/{kam,kof,idt}-*.mp3   Musik der Partyspiele (js/spiel-musik.js), Kevin MacLeod, CC BY 4.0: der Name muss genannt bleiben

     node tools/klang/baue.mjs [Ordner]   (Ordner fuer die Originale, Vorgabe tools/klang/quelle)
     node tools/klang/baue.mjs --jury     nur die Musik der Jury
     node tools/klang/baue.mjs --party    nur die Musik von Kamera an!, Koffer und Identitaeter

   Fehlende Originale werden geholt. Braucht ffmpeg. David hat alles nach Gehoer
   ausgesucht.

   Quellen: FSD50K (Freesound, nur Clips mit CC0 in den Metadaten; Zahl = Freesound-Nummer)
   und die Sammlung Public-Domain-Music, beide auf Hugging Face.

   Die Geraeusche stehen als Zeichenkette in einer .js-Datei, weil sie auf den Punkt kommen
   muessen (Web Audio) und fetch() bei file:// nicht geht. Musik spielt ein <audio>, das darf. */
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HIER = dirname(fileURLToPath(import.meta.url)), VENDOR = join(HIER, '../../vendor');
const NUR_JURY = process.argv.includes('--jury'), NUR_PARTY = process.argv.includes('--party'), QUELLE = process.argv.slice(2).find(a => !a.startsWith('--')) || join(HIER, 'quelle');
const NETZ = { fsd: 'https://huggingface.co/datasets/Fhrozen/FSD50k/resolve/main/clips/', mus: 'https://huggingface.co/datasets/SoundSafari/Public-Domain-Music/resolve/main/', ia: 'https://archive.org/download/', inc: 'https://incompetech.com/music/royalty-free/mp3-royaltyfree/' };
/** --nur=kof-halle,idt-feier: nur diese Stuecke der Partyspiele */
const NUR = (process.argv.find(a => a.startsWith('--nur=')) || '').slice(6).split(',').filter(Boolean);
const FSD = (n, teil = 'dev') => ['fsd', `${teil}/${n}.wav`], MUS = t => ['mus', t + '.mp3'];
/** Klaenge, die bis 8e7b05e im Browser gerechnet wurden (SFX, INTRO_TON), einmal aufgenommen. */
const EIGEN = n => ['eigen', n + '.flac'];

/** Name: Quelle, ab (s), dauer (s), aus = Ausklang (s), filter = ffmpeg-Filter davor */
const GERAEUSCHE = {
  buzzer:        { von: EIGEN('buzzer'), dauer: .6, aus: .1 },         // der Glockenschlag von vorher (David: "der Originale war ok")
  falsch:        { von: EIGEN('falsch'), dauer: .7, aus: .1 },         // der Ton von vorher
  schreibglocke: { von: FSD(433596, 'eval'), dauer: 1.1, aus: .4 },   // Schreibmaschine am Zeilenende
  klingel:       { von: FSD(434627), dauer: 1.2, aus: .4 },           // kleine Klingel an einer Rezeption
  klatschen:     { von: FSD(138113), dauer: 2.6, aus: 1.1 },          // kleine Runde klatscht im Zimmer
  beifall:       { von: FSD(196091), dauer: 5, aus: 2 },              // begeisterter Applaus
  taste:         { von: FSD(433600, 'eval'), dauer: .35, aus: .1 },   // eine Taste der Schreibmaschine
  bigband:       { von: MUS('U.S. Army Blues - Walk That Dog'), ab: 192.45, dauer: 13.5, aus: 3.5 }, // letzter Akkord, live im Club
};
/** treffer = Stelle im Stueck, die auf hit (Titel im Intro, siehe INTRO_* in js/intro.js) faellt */
const MUSIK = {
  tresor:      { von: EIGEN('tresor'), treffer: 0, hit: 0 },   // die Musik von vorher ohne Trommeln
  primetime:   { von: EIGEN('primetime'), treffer: 0, hit: 0 },   // ebenso
  regie:       { von: EIGEN('regie'), treffer: 0, hit: 0 },   // ebenso
  geisterbahn: { von: MUS('Zane Little - Sinister Abode'), treffer: 22.6, hit: 9 },
  outrun:      { von: MUS('Zane Little - Midnight Cruiser'), treffer: 8.8, hit: 7.6 },
  arcade:      { von: EIGEN('arcade'), treffer: 0, hit: 0 },   // die Automatenmusik von vorher ohne Trommeln: David: "primaer hat mich eigentlich generell nur die Paukenschlaege gestoert"
};
const MUSIK_DAUER = 26;
/** Hintergrund der Jury, ganze Stuecke. John Bartmann, CC0 1.0 (Album „Public Domain Soundtrack Music", Free Music
 *  Archive; fuer „Robot Gypsy Jazz" nachgesehen, die uebrigen aus derselben gemeinfreien Sammlung). */
const JURY = { tee: 'Mad Hatter Tea Party', robot: 'Robot Gypsy Jazz', picknick: 'Picnic On The Seine', grappa: 'Another Grappa, Monsieur?', cafe: 'Mellow Cafe Vibe' };
/** Waschmaschine in einer Muenchner Altbauwohnung, radio aporee, Public Domain Mark 1.0. Vor 2:20 spielt der Nachbar
 *  Klavier, bei 3:45 faehrt ein Laster vorbei: beides ausgelassen. */
const KELLER = { von: ['ia', 'aporee_72206_84317/2WohnzimmerAltbauWaschmaschinelauftKlavierdrunter.mp3'], stuecke: [[142, 208], [242, 316]] };

const SR = 44100;
async function hol([art, pfad]){
  if (art === 'eigen') return join(HIER, 'eigen', pfad);
  const ziel = join(QUELLE, art, pfad.replace(/\?/g, '_'));   // Windows kennt kein ? im Dateinamen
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
/** LUFS eines Ausschnitts nach den Filtern. */
function lufsVon(args){ const t = spawnSync('ffmpeg', ['-hide_banner', '-nostats', ...args, '-f', 'null', '-'], { encoding: 'utf8' }).stderr; return Number(/I:\s+(-?[\d.]+) LUFS/.exec(t.slice(t.lastIndexOf('Summary')))?.[1]); }
async function jury(){
  mkdirSync(join(VENDOR, 'musik'), { recursive: true });
  for (const [name, titel] of Object.entries(JURY)){
    const q = ['-i', await hol(MUS('John Bartmann - ' + titel)), '-map', '0:a'];
    // Stille am Ende weg; um 2,5 kHz etwas zurueck, damit man am Tisch reden kann.
    const f = 'areverse,silenceremove=start_periods=1:start_threshold=-55dB,afade=t=in:d=0.4,areverse,equalizer=f=2600:t=q:w=0.8:g=-3', l = lufsVon([...q, '-af', f + ',ebur128']);
    ffmpeg(['-y', ...q, '-map_metadata', '-1', '-af', `${f},volume=${-20 - l}dB`, '-ar', String(SR), '-c:a', 'libmp3lame', '-b:a', '112k', join(VENDOR, 'musik', `jury-${name}.mp3`)]);
  }
  const [a, b] = KELLER.stuecke, k = ['-i', await hol(KELLER.von)];
  const f = `[0:a]atrim=${a[0]}:${a[1]},asetpts=PTS-STARTPTS[a];[0:a]atrim=${b[0]}:${b[1]},asetpts=PTS-STARTPTS[b];[a][b]acrossfade=d=5:c1=qsin:c2=qsin,highpass=f=45,lowpass=f=1900,equalizer=f=420:t=q:w=0.7:g=4`;
  const l = lufsVon([...k, '-filter_complex', f + ',ebur128']);
  ffmpeg(['-y', ...k, '-filter_complex', `${f},volume=${-28 - l}dB,alimiter=limit=0.5:level=0`, '-map_metadata', '-1', '-ar', String(SR), '-c:a', 'libmp3lame', '-b:a', '80k', join(VENDOR, 'musik', 'jury-keller.mp3')]);
}
/** Musik der Partyspiele, alle auf dieselbe Lautheit wie die Jury. */
const PARTY = { 'kam-warten': 'Local Forecast - Elevator', 'kam-spiel': 'Lobby Time', 'kam-feier': 'Backbay Lounge',
  'kof-halle': 'Backed Vibes', 'kof-heimlich': 'Sneaky', 'kof-feier': 'Batty McFaddin',
  'idt-revier': 'Night on the Docks - Sax', 'idt-verhoer': 'Bass Walker', 'idt-feier': 'Mister Exposition' };
async function party(){
  mkdirSync(join(VENDOR, 'musik'), { recursive: true });
  for (const [name, titel] of Object.entries(PARTY)){
    if (NUR.length && !NUR.includes(name)) continue;
    const q = ['-i', await hol(['inc', titel + '.mp3']), '-map', '0:a'], f = 'highpass=f=40,equalizer=f=2600:t=q:w=0.8:g=-2', l = lufsVon([...q, '-af', f + ',ebur128']);
    ffmpeg(['-y', ...q, '-map_metadata', '-1', '-af', `${f},volume=${-20 - l}dB,alimiter=limit=0.9:level=0`, '-ar', String(SR), '-c:a', 'libmp3lame', '-b:a', '112k', join(VENDOR, 'musik', `${name}.mp3`)]);
  }
}
if (!NUR_JURY) await party();
if (NUR_PARTY) { console.log('Musik der Partyspiele: ' + (NUR.length || Object.keys(PARTY).length) + ' Stuecke'); process.exit(0); }
await jury();
if (NUR_JURY) { console.log('Musik der Jury: ' + Object.keys(JURY).length + ' Stuecke und der Keller'); process.exit(0); }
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
    `volume=${-17 - lufs}dB,alimiter=limit=0.75:level=0,afade=t=in:d=${ab ? 0.25 : 0.01},afade=t=out:st=${MUSIK_DAUER - 6}:d=6,adelay=${warte}:all=1,asetpts=N/SR/TB`,
    '-ar', String(SR), '-c:a', 'libmp3lame', '-q:a', '4', join(VENDOR, 'musik', name + '.mp3')]);
}
console.log(Object.keys(klang).length + ' Geraeusche, ' + Object.keys(MUSIK).length + ' Musikstuecke');
