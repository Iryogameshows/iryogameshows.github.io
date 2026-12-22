/* Baut vendor/klang.js: der Instrumentenkoffer fuer Spielgeraeusche (SFX in
   js/core.js) und Intro-Ton (INTRO_TON in js/intro.js).

   Quelle: Versilian Studios Chamber Orchestra 2 Community Edition, echte
   Aufnahmen von Orchesterinstrumenten, Lizenz CC0 1.0 (gemeinfrei):
   https://github.com/sgossner/VSCO-2-CE

     node tools/klang/baue.mjs [Ordner]    (Ordner: Zwischenablage, Vorgabe tools/klang/quelle)

   Fehlende Aufnahmen werden geholt. Braucht ffmpeg. Als Zeichenkette in
   einer .js-Datei statt als .mp3 daneben, weil fetch() bei file:// nicht
   geht und die Show ohne Netz und ohne Server laufen muss.

   Zahl vor dem Pfad = klingende Tonhoehe (MIDI), gemessen, nicht aus dem
   Dateinamen: der zaehlt je nach Instrument eine oder zwei Oktaven zu tief. */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HIER = dirname(fileURLToPath(import.meta.url));
const QUELLE = process.argv[2] || join(HIER, 'quelle');
const NETZ = 'https://raw.githubusercontent.com/sgossner/VSCO-2-CE/master/';

const MAR = m => `Percussion/Marimba/Marimba_hit_Outrigger_${m}_loud_01.wav`;
const GLO = m => `Percussion/Glock/glock_medium_${m}.wav`;
const HAR = m => `Strings/Harp/KSHarp_${m}_mf.wav`;
const PIZ = m => `Strings/Violin Section/Pizz/VlnEns_Pizz_${m}_v2_rr1.wav`;
const KBP = m => `Strings/Solo Contrabass/Pizz/BKCtbss_Pizz_${m}_v1_rr1.wav`;
const GEI = m => `Strings/Violin Section/susVib/VlnEns_susVib_${m}_v1.wav`;
const CEL = m => `Strings/Cello Section/susvib/susvib_${m}_v1_1.wav`;
const TRS = m => `Brass/Trumpet/stac/Sum_SHTrumpet_stac_${m}_v2_rr1.wav`;
const TRL = m => `Brass/Trumpet/sus/Sum_SHTrumpet_sus_${m}_v1_rr1.wav`;
const POS = m => `Brass/Tenor Trombone/stac/tenortbn_stac_${m}_v2_rr1.wav`;
const POL = m => `Brass/Tenor Trombone/sus/tenortbn_sus_${m}_v2_1.wav`;
const HOR = m => `Brass/F Horn/stac/MOHorn_stac_${m}_v2_rr1.wav`;
const HOL = m => `Brass/F Horn/sus/MOHorn_sus_${m}_v2_1.wav`;
const TUB = m => `Brass/Tuba/stac/Tuba3_stac_${m}_v2_rr1_Sum.wav`;
const ORG = n => `Keys/Organ/Loud/Rode_Man3Open_${n}.wav`;
const FLO = m => `Woodwinds/Flute/stac/LDFlute_stac_${m}_v2_rr1.wav`;
const P = 'Percussion/', V = 'VSCO 1 Percussion/', M = 'Miscellania Raw/Misc 1/';

/** Name: [Laenge in s, [Tonhoehe oder 0, Datei], ...]
 *  Mehrere Dateien mit Tonhoehe 0 sind Spielarten: es klingt nie zweimal gleich. */
const KOFFER = {
  marimba:  [1.3, [48, MAR('C2')], [55, MAR('G2')], [65, MAR('F3')], [72, MAR('C4')], [79, MAR('G4')], [89, MAR('F5')]],
  glocke:   [1.8, [84, GLO('C5')], [96, GLO('C6')], [103, GLO('G6')]],
  harfe:    [2.0, [55, HAR('G3')], [65, HAR('F4')], [72, HAR('C5')], [79, HAR('G5')], [86, HAR('D6')]],
  pizz:     [0.7, [59, PIZ('B2')], [66, PIZ('F#3')], [72, PIZ('C4')], [79, PIZ('G4')], [86, PIZ('D5')]],
  bass:     [1.2, [36, KBP('C1')], [44, KBP('G#1')], [52, KBP('E2')]],
  geigen:   [3.4, [62, GEI('D3')], [69, GEI('A3')], [76, GEI('E4')], [83, GEI('B4')]],
  celli:    [3.4, [36, CEL('C1')], [43, CEL('G1')], [50, CEL('D2')], [57, CEL('A2')]],
  trompete: [0.8, [60, TRS('C3')], [65, TRS('F3')], [70, TRS('A#3')], [77, TRS('F4')]],
  posaune:  [0.9, [41, POS('F1')], [46, POS('A#1')], [53, POS('F2')], [58, POS('A#2')], [65, POS('F3')]],
  horn:     [0.8, [50, HOR('D2')], [57, HOR('A2')], [60, HOR('C3')]],
  tuba:     [0.8, [39, TUB('D#1')], [46, TUB('A#1')], [53, TUB('F2')]],
  trompeteL:[2.6, [67, TRL('G3')], [74, TRL('D4')]],
  posauneL: [2.6, [46, POL('A#1')], [53, POL('F2')], [61, POL('C#3')]],
  hornL:    [2.6, [51, HOL('D#1')], [57, HOL('A2')], [60, HOL('C3')]],
  orgel:    [1.6, [60, ORG('37')], [66, ORG('43')], [72, ORG('49')], [78, ORG('55')]],
  floete:   [0.6, [72, FLO('C4')], [81, FLO('A4')], [88, FLO('E5')]],

  trommel:  [0.8, [0, P + 'BDrumNewhit_v4_rr1_Sum.wav'], [0, P + 'BDrumNewhit_v3_rr1_Sum.wav']],
  pauke:    [1.7, [0, P + 'Timpani/Timpani3_Hit_v4_rr1_Sum.wav']],
  paukenwirbel: [2.6, [0, P + 'Timpani/Rolls/Timpani3_Roll_v5_rr1_Sum.wav']],
  snare:    [0.35, [0, P + 'Snare2-HitSN_v5_rr1_Sum.wav'], [0, P + 'Snare2-HitSN_v5_rr2_Sum.wav'], [0, P + 'Snare2-HitSN_v7_rr1_Sum.wav']],
  besen:    [1.8, [0, P + 'Snare2-rollSN_v3_rr1_Sum.wav']],
  becken:   [2.6, [0, P + 'cymbal-crash1_mf_rr1.wav']],
  schwell:  [4.4, [0, P + 'susCymb1-cresc-Median_v1.wav']],
  gong:     [4.0, [0, P + 'gongHit_mf.wav']],
  triangel: [1.8, [0, P + 'Triangle3-Hit_v2_rr1_Sum.wav']],
  tamburin: [0.4, [0, P + 'Tamb1-Hit_v2_rr1_Sum.wav'], [0, P + 'Tamb1-Hit_v2_rr2_Sum.wav']],
  schuettel:[0.18, [0, V + "varWood/Camo's Shaker/shake1.wav"], [0, V + "varWood/Camo's Shaker/shake2.wav"]],
  claves:   [0.2, [0, V + 'varWood/claves_mf_2.wav'], [0, V + 'varWood/claves_mp.wav']],
  holz:     [0.22, [0, V + 'varWood/wood_click3.wav'], [0, V + 'varWood/wood_click_f.wav'], [0, V + 'varWood/wood_click2_mp.wav']],
  schlitz:  [0.5, [0, P + 'LogDrumLo_MedM_v2_rr1_Sum.wav'], [0, P + 'LogDrumLo_MedM_v2_rr2_Sum.wav']],
  conga:    [0.45, [0, P + 'Conga-HitN_v2_rr1_Sum.wav'], [0, P + 'Conga-HitN_v3_rr1_Sum.wav']],
  windspiel:[3.2, [0, V + 'varMetal/various/windchimes_fastAsc1.wav']],
  ratsche:  [0.26, [0, P + 'Ratchet1-Crank_v1_rr1_Sum.wav'], [0, P + 'Ratchet1-Crank_v1_rr2_Sum.wav']],
  peitsche: [0.25, [0, V + 'varWood/slapstick2.wav']],
  glas:     [0.6, [0, M + 'glass_break2.wav'], [0, M + 'glass_break7.wav']],
  metall:   [0.8, [0, M + 'metal_hit8.wav'], [0, M + 'metal_hit2.wav'], [0, M + 'metal_hit6.wav']],
  kette:    [2.2, [0, M + 'chain_loop.wav']],
  stoehnen: [2.3, [0, P + 'bassdrum_rub2_v1.wav']],
  schellen: [1.6, [0, V + 'varMetal/various/sleighbell2_shake1.wav']],
  klapper:  [2.0, [0, V + 'varWood/vibraslap1.wav']],
};

const SR = 44100;
async function hol(pfad){
  const ziel = join(QUELLE, pfad);
  if (existsSync(ziel) && statSync(ziel).size) return ziel;
  mkdirSync(dirname(ziel), { recursive: true });
  const r = await fetch(NETZ + pfad.split('/').map(encodeURIComponent).join('/'));
  if (!r.ok) throw new Error(r.status + ' ' + pfad);
  writeFileSync(ziel, Buffer.from(await r.arrayBuffer()));
  return ziel;
}
/** Zuschneiden: Anlauf weg, Ende weich ausgeblendet, auf gleiche Spitze gebracht. */
function schnitt(datei, dauer){
  const roh = execFileSync('ffmpeg', ['-v', 'error', '-i', datei, '-ac', '1', '-ar', String(SR), '-af', 'highpass=f=28', '-f', 'f32le', '-'], { maxBuffer: 1 << 28 });
  const x = new Float32Array(roh.buffer.slice(roh.byteOffset, roh.byteOffset + roh.length - roh.length % 4));
  let spitze = 0; for (const v of x) spitze = Math.max(spitze, Math.abs(v));
  let an = 0; while (Math.abs(x[an]) < spitze * .025) an++;
  an = Math.max(0, an - Math.round(SR * .004));
  const n = Math.min(x.length - an, Math.round(dauer * SR)), y = x.slice(an, an + n);
  spitze = 0; for (const v of y) spitze = Math.max(spitze, Math.abs(v));
  const aus = Math.round(n * .35), ein = Math.round(SR * .002);
  for (let i = 0; i < n; i++){
    let g = .89 / spitze;
    if (i < ein) g *= i / ein;
    if (i > n - aus){ const k = (n - i) / aus; g *= k * k * (3 - 2 * k); }
    y[i] *= g;
  }
  return execFileSync('ffmpeg', ['-v', 'error', '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-i', '-', '-c:a', 'libmp3lame', '-q:a', '6', '-f', 'mp3', '-'],
    { input: Buffer.from(y.buffer), maxBuffer: 1 << 26 });
}
const aus = {}; let bytes = 0, sek = 0;
for (const [name, [dauer, ...teile]] of Object.entries(KOFFER)){
  aus[name] = [];
  for (const [ton, pfad] of teile){
    const mp3 = schnitt(await hol(pfad), dauer);
    bytes += mp3.length; sek += dauer;
    aus[name].push([ton, mp3.toString('base64')]);
  }
}
writeFileSync(join(HIER, '../../vendor/klang.js'),
  '/* Erzeugt von tools/klang/baue.mjs - nicht von Hand aendern. Aufnahmen: VSCO 2 Community Edition, CC0 1.0. */\nwindow.KLANG='
  + JSON.stringify(aus) + ';\n');
console.log(Object.keys(aus).length + ' Instrumente, ' + sek.toFixed(0) + ' s, ' + Math.round(bytes / 1024) + ' KB');
