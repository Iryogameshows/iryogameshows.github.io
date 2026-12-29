/* Rechnet den Kofferdeckel beim Aufschwingen, von oben gesehen und genau passend auf koffer-f.webp: ein Blatt mit freigestellten Stellungen.
     NM=<…> FFMPEG=<…> node tools/koffer/dinge/deckel.cjs [Zielordner] [Proben]      → deckel.webp und deckel.json (Masse)
   Ziel ist sonst vendor/koffer/halle/leben/, die Masse traegt tools/koffer/halle/leben.cjs („deckel“) in leben.js ein. */
'use strict';
const fs = require('fs'), path = require('path'), { oeffne } = require('./baue.cjs'), ZIEL = process.argv[2] || path.resolve(__dirname, '../../../vendor/koffer/halle/leben'), PROBEN = +process.argv[3] || 64;
const FELD = [-29.6, -12.6, 159.3, 89.6] /* wie in mainscreen/kof-buehne.js */, WINKEL = [0, 3, 7, 13, 20, 28, 37, 46, 55, 64, 73, 82, 92, 104, 118], SPALTEN = 3, PX = 8.2;
(async () => {
  const { p, ende } = await oeffne(); try {
    const e = await p.evaluate(([F, W, sp, px, n]) => { const { THREE } = X, KH = 4.74, T = 1.25; X.kof = X.neuerKoffer({ farbe: '.17,.27,.32' }); X.koffer(F, 1, 'f', 1); const k = X.kof, o = k.oben.g, dreh = new THREE.Group(); dreh.position.set(0, KH / 2, T); o.position.set(0, -KH / 2, -T); dreh.add(o); k.g.add(dreh); k.unten.g.scale.setScalar(1e-4); k.oben = { g: new THREE.Group() }; const c = document.createElement('canvas'); let b, h;
      W.forEach((w, i) => { dreh.rotation.x = -w * Math.PI / 180; const r = X.koffer(F, px, 'fk', n), roh = Uint8Array.from(atob(r.p), z => z.charCodeAt(0)); b = r.W; h = r.H; if (!i) { c.width = b * sp; c.height = h * Math.ceil(W.length / sp); } const g = c.getContext('2d'), im = g.createImageData(b, h); for (let y = 0; y < h; y++) im.data.set(roh.subarray((h - 1 - y) * b * 4, (h - y) * b * 4), y * b * 4); g.putImageData(im, (i % sp) * b, Math.floor(i / sp) * h); }); return { url: c.toDataURL('image/webp', .84), b, h }; }, [FELD, WINKEL, SPALTEN, PX, PROBEN]);
    fs.mkdirSync(ZIEL, { recursive: true }); const d = Buffer.from(e.url.split(',')[1], 'base64'); fs.writeFileSync(path.join(ZIEL, 'deckel.webp'), d); fs.writeFileSync(path.join(ZIEL, 'deckel.json'), JSON.stringify({ datei: 'deckel.webp', b: e.b, h: e.h, spalten: SPALTEN, kacheln: WINKEL.length, winkel: WINKEL })); console.log('deckel.webp', Math.round(d.length / 1024), 'KB', e.b + 'x' + e.h);
  } finally { await ende(); }
})().catch(e => { console.error(e); process.exit(1); });
