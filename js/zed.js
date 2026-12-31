// @ts-check
/* ═══ ZUM ERSTEN, ZUM DUEMMSTEN! ════════════════════════════════════════════
   Verschlossene Kisten werden versteigert. Jeder schaut heimlich in zwei davon und klebt auf jede einen Zettel: auf eine
   die Wahrheit, auf die andere eine Luege. Alle sehen alle Zettel und wissen: von zweien, die derselbe geschrieben hat,
   ist genau einer gelogen. Dann wird geredet, geboten und aufgemacht.

   Warum so (gerechnet am 31.12.2026, je Fall 900 bis 3000 Runden):
   - Ohne Zettel (jeder kennt eine Kiste und darf luegen) gewinnt, in wessen Kiste der Schatz liegt; Mitdenken bringt nichts. Mit „genau
     eine Luege" verraet ein ertappter Zettel den anderen, und wer kombiniert, hat 150 bis 240 Euro je Runde Vorsprung.
   - Fuenf Kisten bis fuenf Leute, sonst sechs. Bei drei Leuten und drei Kisten waere fast alles sicher zu wissen (75 %).
   - Im Finale stehen keine Namen auf den Zetteln und alles zaehlt doppelt: die Regel gilt noch, hilft aber kaum.
   - Der Wert steht nie auf dem Handy der anderen und auf der Leinwand erst nach dem Zuschlag.

   Bild: schwarz-weiss wie ein alter Krimi, Farbe haben nur die Zettel. Raeume und Dinge: tools/kulissen (krimi.mjs, krimi-ding.mjs).
   ════════════════════════════════════════════════════════════════════════ */

const ZED_START = 1000, ZED_NACHSCHLAG = 400, ZED_BODEN = 200, ZED_SCHRITT = 50, ZED_PRAEMIE = 100, ZED_TEXT = 44;
const ZED_ZEIT = { kleben: 80, markt: 45, auktion: 12, gebot: 6, hoechstens: 60, auf: 10, stand: 9, ehrung: 13, schau: 7 };

const zed = partie({
  id: 'zed', name: 'Zum Ersten, zum Dümmsten!', kurz: 'Kisten', min: 3, max: 8, schrift: ['permanent-marker_patrick-hand-ace58c.css', 'ibm-plex-mono_big-shoulders-stencil-display-48cc39.css'],
  neu: () => ({ runde: 0, runden: 4, /** @type {ZedInhalt[]} */ kisten: [], /** @type {[number,number][]} */ paare: [], /** @type {{kiste:number,uid:string,text:string,wahr:boolean,schief:number}[]} */ zettel: [], /** @type {any} */ gebot: null, nr: 0, folge: [], schluss: 0,
    /** @type {any[]} */ verkauf: [], /** @type {string[]} */ schonDa: [], /** @type {any[]} */ archiv: [], /** @type {any[]} */ schau: [], hl: 0, /** @type {Record<string,string[]>} */ ideen: {} }),
  start(s){ s.runden = Math.max(2, Math.min(5, parseInt(fieldVal('zed-rounds'), 10) || 4)); s.players.forEach((/** @type {any} */ p) => { p.score = ZED_START; }); },
  offen: s => s.phase === 'kleben' || s.phase === 'auktion',
  fertig: (s, p) => s.phase === 'kleben' ? !!s.eingaben[p.key] : s.phase === 'auktion' ? !!(s.eingaben[p.key] && s.eingaben[p.key].raus) || !!(s.gebot && s.gebot.uid === p.uid) : true,
  weiter(s){
    if (s.phase === 'intro') zedRunde();
    else if (s.phase === 'kleben') zedMarkt();
    else if (s.phase === 'markt') zedAuktion(0);
    else if (s.phase === 'auktion') zedZuschlag();
    else if (s.phase === 'auf') { if (s.nr + 1 < s.folge.length) zedAuktion(s.nr + 1); else zed.schritt('stand', ZED_ZEIT.stand); }
    else if (s.phase === 'stand') { if (s.runde < s.runden) zedRunde(); else zedEhrung(); }
    else if (s.phase === 'ehrung') { if (s.schau.length) { s.hl = 0; zed.schritt('schau', ZED_ZEIT.schau); } else zed.schluss(); }
    else if (s.phase === 'schau') { if (++s.hl < s.schau.length) zed.schritt('schau', ZED_ZEIT.schau); else zed.schluss(); }
  },
  eingabe(s, p, e){
    if (s.phase === 'kleben'){
      const luege = e.luege, i = s.players.indexOf(p), paar = s.paare[i], t = partieText(e.text, ZED_TEXT);
      if (!paar || (luege !== 0 && luege !== 1) || !t || partieGleich(t, s.kisten[paar[luege]].text)) return null;
      return { luege, text: t };
    }
    if (s.phase === 'auktion'){
      if (e.raus === true) return s.gebot && s.gebot.uid === p.uid ? null : { raus: true, gebot: 0 };
      const g = Number(e.gebot);
      if (!Number.isInteger(g) || g % ZED_SCHRITT || g <= (s.gebot ? s.gebot.wert : 0) || g > p.score || (s.gebot && s.gebot.uid === p.uid)) return null;
      return { gebot: g, neu: true };
    }
    return null;
  },
  neuEingabe(s){
    if (s.phase !== 'auktion') return;
    /* Kommen zwei gleichzeitig an, gilt das hoehere, bei Gleichstand das des Aermeren */
    const l = s.players.filter((/** @type {any} */ p) => (s.eingaben[p.key] || {}).neu).sort((/** @type {any} */ a, /** @type {any} */ b) => s.eingaben[b.key].gebot - s.eingaben[a.key].gebot || a.score - b.score);
    if (!l.length) return;
    l.forEach((/** @type {any} */ p) => { s.eingaben[p.key].neu = false; });
    s.gebot = { uid: l[0].uid, wert: s.eingaben[l[0].key].gebot, nr: (s.gebot ? s.gebot.nr : 0) + 1 };
    SFX.point();
    zed.nochSekunden(Math.max(1, Math.min(Math.max(ZED_ZEIT.gebot, s.gebot.nr < 3 ? 8 : 0), (s.schluss - Date.now()) / 1000)));
  },
  kopf: s => ({ runde: s.runde, runden: s.runden, finale: s.runde === s.runden, ...(s.phase === 'auktion' || s.phase === 'auf' ? { kiste: s.folge[s.nr] + 1, gebot: s.gebot ? { key: s.gebot.uid, name: zed.name_(s.gebot.uid), wert: s.gebot.wert } : null } : {}) }),
  auftrag(s, p){
    const i = s.players.indexOf(p), paar = s.paare[i];
    if (s.phase === 'intro' || !paar) return { sicht: 'warten' };
    const mein = paar.map((/** @type {number} */ k) => ({ kiste: k + 1, text: s.kisten[k].text, wert: zedWert(s, k), id: s.kisten[k].id }));
    const a = { sicht: s.phase, mein };
    if (s.phase === 'kleben') return { ...a, ideen: s.ideen[p.uid] || [] };
    if (s.phase === 'markt') return { ...a, zettel: zedZettelListe(s, -1) };
    if (s.phase === 'auktion') return { ...a, zettel: zedZettelListe(s, s.folge[s.nr]), schritt: ZED_SCHRITT };
    if (s.phase === 'auf' || s.phase === 'stand'){ const v = s.verkauf[s.verkauf.length - 1]; return { ...a, ergebnis: s.phase === 'auf' ? zedErgebnis(s, v, p) : null, platz: partieRang(s).find(x => x.p.uid === p.uid)?.platz || 0 }; }
    return { sicht: 'ende', platz: partieRang(s).find(x => x.p.uid === p.uid)?.platz || 0 };
  },
  schritt: s => ({ intro: 'Alle da', kleben: 'Zettel schreiben', markt: 'Reden', auktion: `Kiste ${s.folge[s.nr] + 1} wird versteigert`, auf: `Kiste ${s.folge[s.nr] + 1} geht auf`, stand: 'Kassenstand', ehrung: 'Siegerehrung', schau: 'Aus den Akten', done: 'Ende' })[/** @type {string} */ (s.phase)] + (s.runde && !['ehrung', 'schau', 'done'].includes(s.phase) ? `, Runde ${s.runde}/${s.runden}` : ''),
  geheim: s => s.kisten.length && !['ehrung', 'schau', 'done'].includes(s.phase) ? `<div class="answer-list">${s.kisten.map((/** @type {ZedInhalt} */ k, /** @type {number} */ i) => `<div class="answer"><span class="text"><b>Kiste ${i + 1}: ${escapeHtml(k.text)}, ${zedGeld(zedWert(s, i))}</b>${s.zettel.filter((/** @type {any} */ z) => z.kiste === i).map((/** @type {any} */ z) => `${escapeHtml(zed.name_(z.uid))}: „${escapeHtml(z.text)}“ (${z.wahr ? 'wahr' : 'gelogen'})`).join('<br>')}</span></div>`).join('')}</div>` : '<div class="hint-line">Jeder schaut gleich in zwei Kisten.</div>',
  buehne: s => zedBuehne(s),
  klang: s => { if (s.phase === 'auktion' && !s.nr) SFX.point(); if (s.phase === 'ehrung') SFX.fanfare(true); },
  /* Schluessel der Aufnahme je Schritt */
  ansage: s => ({ intro: 'willkommen', kleben: s.runde === 1 ? 'runde1' : s.runde === s.runden ? 'finale' : 'runde', markt: s.runde === s.runden ? 'markt_finale' : 'markt' + (1 + s.runde % 2), auktion: s.nr ? '' : 'auktion', stand: 'stand' + (1 + s.runde % 2), ehrung: 'ehrung', schau: s.schau[s.hl] ? s.schau[s.hl].key : '' })[/** @type {string} */ (s.phase)] || '',
  anleitung: () => zedAnleitung(),
  musik: spielMusik({ speicher: 'zedMusik', name: 'Zum Ersten, zum Dümmsten!', stuecke: { revier: ['vendor/musik/idt-revier.mp3', 'vendor/musik/idt-verhoer.mp3'], bieten: ['vendor/musik/kof-heimlich.mp3'], feier: ['vendor/musik/idt-feier.mp3'] },
    welches: () => ['ehrung', 'schau', 'done'].includes(zed.s.phase) ? 'feier' : zed.s.phase === 'auktion' ? 'bieten' : 'revier',
    ziel: () => (!zed.s.active && zed.s.phase !== 'done') || !screenActive('zed-screen') || zed.s.haltRest >= 0 ? 0 : partieSpricht() ? .4 : zed.s.phase === 'auf' ? .4 : zed.s.phase === 'markt' ? .45 : zed.s.phase === 'done' ? .6 : .85 }),
});

/** Doppelt im Finale. @param {any} s @param {number} k */
function zedWert(s, k){ return s.kisten[k].wert * (s.runde === s.runden ? 2 : 1); }
/** @param {number} n */
function zedGeld(n){ return (n < 0 ? '−' : '') + Math.abs(n).toLocaleString('de-DE') + ' €'; }
/** Zettel fuers Handy, im Finale ohne Namen. @param {any} s @param {number} k -1 = alle */
function zedZettelListe(s, k){ return s.zettel.filter((/** @type {any} */ z) => k < 0 || z.kiste === k).map((/** @type {any} */ z) => ({ kiste: z.kiste + 1, text: z.text, von: s.runde === s.runden ? '' : zed.name_(z.uid), key: s.runde === s.runden ? '' : z.uid })); }

function zedRunde(){
  const s = zed.s, n = s.players.length <= 5 ? 5 : 6;
  s.runde++;
  if (s.runde > 1) s.players.forEach((/** @type {any} */ p) => { p.score += ZED_NACHSCHLAG; });
  s.kisten = zedFuellen(n, s.schonDa); s.schonDa.push(...s.kisten.map((/** @type {ZedInhalt} */ k) => k.id));
  s.paare = zedPaare(s.players.length, n);
  s.zettel = []; s.verkauf = []; s.gebot = null; s.nr = 0; s.folge = partieMischen([...Array(n).keys()]);
  s.vorher = Object.fromEntries(s.players.map((/** @type {any} */ p) => [p.uid, p.score]));
  s.ideen = Object.fromEntries(s.players.map((/** @type {any} */ p, /** @type {number} */ i) => [p.uid, Array.from({ length: 6 }, () => zedLuege(s.paare[i].map((/** @type {number} */ k) => s.kisten[k].id)))]));
  zed.schritt('kleben', ZED_ZEIT.kleben);
}
function zedMarkt(){
  const s = zed.s;
  s.players.forEach((/** @type {any} */ p, /** @type {number} */ i) => {
    if (s.pause[p.uid]) return;
    const e = s.eingaben[p.key] || { luege: Math.random() < .5 ? 0 : 1, text: s.ideen[p.uid][0] };   // wer nichts abgibt, luegt aus dem Vorrat: sonst verriete ein fehlender Zettel zu viel
    s.paare[i].forEach((/** @type {number} */ k, /** @type {number} */ j) => s.zettel.push({ kiste: k, uid: p.uid, text: j === e.luege ? e.text : s.kisten[k].text, wahr: j !== e.luege, schief: Math.round((Math.random() * 10 - 5) * 10) / 10 }));
  });
  s.zettel = partieMischen(s.zettel);
  zed.schritt('markt', ZED_ZEIT.markt);
}
/** @param {number} nr */
function zedAuktion(nr){
  const s = zed.s;
  s.nr = nr; s.gebot = null; s.schluss = Date.now() + ZED_ZEIT.hoechstens * 1000;
  zed.schritt('auktion', ZED_ZEIT.auktion);
}
/** Zum Dritten. Bezahlt wird sofort, der Wert kommt sofort dazu. Unter ZED_BODEN faellt keiner: wer bei null steht, saesse den Rest der Runde nur noch herum. */
function zedZuschlag(){
  const s = zed.s, k = s.folge[s.nr], wert = zedWert(s, k), g = s.gebot, kaeufer = g && s.players.find((/** @type {any} */ p) => p.uid === g.uid);
  const v = { kiste: k, inhalt: s.kisten[k], wert, uid: kaeufer ? g.uid : '', preis: kaeufer ? g.wert : 0, praemie: /** @type {string[]} */ ([]), runde: s.runde, zettel: s.zettel.filter((/** @type {any} */ z) => z.kiste === k) };
  if (kaeufer){
    kaeufer.score = Math.max(ZED_BODEN, kaeufer.score - v.preis + wert);
    if (wert < v.preis) v.zettel.filter((/** @type {any} */ z) => !z.wahr && z.uid !== v.uid).forEach((/** @type {any} */ z) => { v.praemie.push(z.uid); const p = s.players.find((/** @type {any} */ x) => x.uid === z.uid); if (p) p.score += ZED_PRAEMIE; });
  }
  s.verkauf.push(v); s.archiv.push(v);
  zed.schritt('auf', ZED_ZEIT.auf);
  window.setTimeout(() => { if (zed.s === s && s.phase === 'auf') { if (kaeufer && wert >= v.preis) SFX.correct(); else if (kaeufer) SFX.wrong(); } }, 2600);
}
/** Was dieses Handy nach dem Oeffnen sagt. @param {any} s @param {any} v @param {any} p */
function zedErgebnis(s, v, p){
  const plus = v.wert - v.preis;
  if (v.uid === p.uid) return { ton: plus >= 0 ? 'gut' : 'schlecht', titel: v.inhalt.text, text: plus >= 0 ? `Du machst ${zedGeld(plus)} Gewinn.` : `Du machst ${zedGeld(-plus)} Verlust.` };
  if (v.praemie.includes(p.uid)) return { ton: 'gut', titel: 'Reingefallen!', text: `Deine Lüge hat gewirkt: ${zedGeld(ZED_PRAEMIE)} für dich.` };
  return { ton: '', titel: v.inhalt.text, text: v.uid ? `${zed.name_(v.uid)} hat ${zedGeld(v.preis)} bezahlt. Wert: ${zedGeld(v.wert)}.` : `Wollte keiner. Wert: ${zedGeld(v.wert)}.` };
}
function zedEhrung(){
  const s = zed.s, gekauft = s.archiv.filter((/** @type {any} */ v) => v.uid), plus = (/** @type {any} */ v) => v.wert - v.preis, liegen = s.archiv.filter((/** @type {any} */ v) => !v.uid && v.wert >= 800).sort((/** @type {any} */ a, /** @type {any} */ b) => b.wert - a.wert)[0];
  const best = [...gekauft].sort((a, b) => plus(b) - plus(a))[0], mies = [...gekauft].sort((a, b) => plus(a) - plus(b))[0];
  /** @type {Record<string,number>} */ const opfer = {}; s.archiv.forEach((/** @type {any} */ v) => v.praemie.forEach((/** @type {string} */ u) => { opfer[u] = (opfer[u] || 0) + 1; }));
  const luegner = Object.entries(opfer).sort((a, b) => b[1] - a[1])[0];
  s.schau = [
    liegen && { v: liegen, key: 'hl_verpasst', titel: 'Der verpasste Schatz', text: `${liegen.inhalt.text}, ${zedGeld(liegen.wert)}. Wollte keiner.` },
    mies && plus(mies) < 0 && { v: mies, key: 'hl_dumm', titel: 'Der dümmste Kauf', text: `${zed.name_(mies.uid)} zahlt ${zedGeld(mies.preis)} für: ${mies.inhalt.text}.` },
    luegner && { v: s.archiv.find((/** @type {any} */ v) => v.praemie.includes(luegner[0])), key: 'hl_luegner', titel: 'Der beste Lügner', text: `${zed.name_(luegner[0])} hat ${luegner[1]}-mal jemanden reingelegt.` },
    best && plus(best) > 0 && { v: best, key: 'hl_schnapp', titel: 'Das Schnäppchen', text: `${zed.name_(best.uid)} bekommt ${best.inhalt.text} für ${zedGeld(best.preis)}. Wert: ${zedGeld(best.wert)}.` },
  ].filter(Boolean);
  zed.melden();
  zed.schritt('ehrung', ZED_ZEIT.ehrung);
}

/* ── Buehne ────────────────────────────────────────────────────────────────
   Punkte einer 1920er Buehne. Die Kamera der Bilder steht genau gerade, deshalb liegen Zettel und Kreide ohne Verzerrung. */

/** Mitte jeder Kiste im Lager. @param {number} n @returns {[number,number][]} */
function zedLager(n){ const x = (/** @type {number} */ m) => 960 + m * 360; return n === 5 ? [[x(-.84), 396], [x(.84), 396], [x(-1.72), 777], [x(0), 777], [x(1.72), 777]] : [[x(-1.68), 396], [x(0), 396], [x(1.68), 396], [x(-1.72), 777], [x(0), 777], [x(1.72), 777]]; }
/** @param {string} datei */
function zedBild(datei){ return `${WELT_BASIS}vendor/zed/${datei}.webp?v=1`; }
/** Ein Zettel. gr = Kantenlaenge. @param {any} z @param {number} x @param {number} y @param {number} gr @param {string} [kl] @param {string} [stil] */
function zedZettelHtml(z, x, y, gr, kl = '', stil = ''){
  const l = Math.min(16, Math.max(...z.text.split(' ').map((/** @type {string} */ w) => w.length), 7)), n = z.text.length, f = Math.min(gr * .9 / (l * .61), gr * (n < 16 ? .19 : n < 28 ? .16 : .138));
  return `<div class="zed-zettel ${kl}" style="left:${partiePx(x)};top:${partiePx(y)};width:${partiePx(gr)};height:${partiePx(gr)};--s:${z.schief}deg;font-size:${partiePx(f)};${stil}"><p lang="de">${escapeHtml(z.text)}</p>${zed.s.runde === zed.s.runden && !kl.includes('auf') ? '' : `<i>${escapeHtml(zed.name_(z.uid))}</i>`}${kl.includes('auf') ? `<b class="${z.wahr ? 'wahr' : 'luege'}">${z.wahr ? 'Stimmt' : 'Lüge'}</b>` : ''}</div>`;
}
/** @param {any} s @param {string} titel @param {string} text @param {boolean} uhr */
function zedKopf(s, titel, text, uhr){ return `<div class="zed-kopf"><h2>${titel}</h2><p>${text}</p></div>${uhr ? '<div class="zed-uhr" id="zed-uhr"></div>' : ''}`; }
/** Unten: wer hat wie viel. @param {any} s */
function zedKasse(s){ return `<div class="zed-kasse">${s.players.map((/** @type {any} */ p) => `<span class="${s.gebot && s.gebot.uid === p.uid && s.phase === 'auktion' ? 'bietet' : ''}${s.phase === 'auktion' && s.eingaben[p.key] && s.eingaben[p.key].raus ? ' raus' : ''}"><b>${escapeHtml(p.label)}</b>${zedGeld(p.score)}</span>`).join('')}</div>`; }
/** @param {any} s */
function zedBuehne(s){
  const n = s.kisten.length || 5, lagerbild = `<img class="zed-grund" src="${zedBild('lager' + n)}" alt="">`;
  if (s.phase === 'intro') return `<img class="zed-grund" src="${zedBild('lager5')}" alt="">${zedKopf(s, 'Fünf Kisten. Kein Rückgaberecht.', 'Gleich schaut ihr am Handy in zwei davon hinein.', false)}${zedKasse(s)}`;
  if (s.phase === 'kleben' || s.phase === 'markt'){
    const L = zedLager(n), finale = s.runde === s.runden, offen = s.phase === 'kleben', fehlen = s.players.filter((/** @type {any} */ p) => !s.pause[p.uid] && !s.eingaben[p.key]).map((/** @type {any} */ p) => escapeHtml(p.label));
    const zettel = offen ? s.players.flatMap((/** @type {any} */ p, /** @type {number} */ i) => s.eingaben[p.key] ? s.paare[i].map((/** @type {number} */ k) => ({ kiste: k, uid: p.uid, text: '?', schief: (i * 3 + k * 5) % 9 - 4 })) : []) : s.zettel;
    /** @type {Record<number,any[]>} */ const je = {}; zettel.forEach((/** @type {any} */ z) => { (je[z.kiste] = je[z.kiste] || []).push(z); });
    return `${lagerbild}${L.map(([x, y], k) => { const l = je[k] || [], gr = l.length > 2 ? 172 : 204, ab = l.length > 1 ? Math.min(gr + 8, (560 - gr) / (l.length - 1)) : 0; return `<b class="zed-nr" style="left:${partiePx(x + 178)};top:${partiePx(y - 150)}">${k + 1}</b>${l.map((z, i) => zedZettelHtml(z, x + (l.length > 1 ? 0 : -30) + (i - (l.length - 1) / 2) * ab, y + 34 + (i % 2 ? 20 : -8), gr, 'neu' + (offen ? ' blind' : ''))).join('')}`; }).join('')}
      ${zedKopf(s, offen ? (finale ? 'Letzte Runde: alles zählt doppelt' : `Runde ${s.runde} von ${s.runden}`) : finale ? 'Keine Namen mehr auf den Zetteln' : 'Wem glaubt ihr?', offen ? (fehlen.length ? `Eine Wahrheit, eine Lüge. Es schreiben noch: ${fehlen.join(', ')}` : 'Alle Zettel kleben.') : 'Von zwei Zetteln, die einer geschrieben hat, ist genau einer gelogen. Redet!', true)}`;
  }
  if (s.phase === 'auktion' || s.phase === 'auf'){
    const k = s.folge[s.nr], auf = s.phase === 'auf', l = s.zettel.filter((/** @type {any} */ z) => z.kiste === k), v = auf ? s.verkauf[s.verkauf.length - 1] : null, m = l.length, gr = m > 2 ? 270 : 320, plus = v ? v.wert - v.preis : 0;
    const zettel = l.map((/** @type {any} */ z, /** @type {number} */ i) => { const ab = m > 1 ? Math.min(gr + 20, (860 - gr) / (m - 1)) : 0, x = 560 + (i - (m - 1) / 2) * ab, y = 640 + (i % 2 ? 26 : -18); return zedZettelHtml(z, x, auf ? 182 : y, auf ? 262 : gr, auf ? 'auf' : 'gross', auf ? `--dy:${partiePx(y - 182)};--v:${(i * .35).toFixed(2)}s` : ''); }).join('');
    const A = ZED_AUSSCHNITT, tafel = auf ? `<small>${v.uid ? escapeHtml(zed.name_(v.uid)) + ' zahlt ' + zedGeld(v.preis) : 'Kein Gebot'}</small><em class="ding">${escapeHtml(v.inhalt.text)}</em><strong class="${v.wert < 0 ? 'minus' : ''}">${zedGeld(v.wert)}</strong><small class="spaet">${v.uid ? (plus >= 0 ? `Gewinn: ${zedGeld(plus)}` : `Verlust: ${zedGeld(-plus)}`) : v.wert > 0 ? 'Selbst schuld.' : 'Gut so.'}${v.praemie.length ? `<br>${v.praemie.map((/** @type {string} */ u) => escapeHtml(zed.name_(u))).join(', ')}: +${ZED_PRAEMIE} € fürs Lügen` : ''}</small>`
      : `<small>Kiste ${k + 1}, die ${s.nr + 1}. von ${s.folge.length}</small><strong class="preis" data-nr="${s.gebot ? s.gebot.nr : 0}">${s.gebot ? zedGeld(s.gebot.wert) : '0 €'}</strong><em>${s.gebot ? escapeHtml(zed.name_(s.gebot.uid)) : 'Wer fängt an?'}</em><small class="ruf" id="zed-ruf"></small>`;
    return `<img class="zed-grund" src="${zedBild(auf ? 'auf' : 'zu')}" alt="">${auf ? `<img class="zed-ding" style="left:${partiePx(A.x)};top:${partiePx(A.y)};width:${partiePx(A.b)}" src="${zedBild(v.inhalt.id)}" alt=""><div class="zed-front" style="background-image:url('${zedBild('zu')}')"></div>` : ''}${zettel}<div class="zed-tafel${auf ? ' auf' : ''}">${tafel}</div>${zedKasse(s)}${auf ? '' : '<div class="zed-uhr rechts" id="zed-uhr"></div>'}`;
  }
  const schwarz = `<img class="zed-grund dunkel" src="${zedBild('zu')}" alt="">`;
  if (s.phase === 'stand' || s.phase === 'done'){
    const R = partieRang(s), max = Math.max(1, ...R.map(x => x.p.score));
    return `<img class="zed-grund dunkel" src="${zedBild('lager5')}" alt="">${zedKopf(s, s.phase === 'done' ? (R.filter(x => x.platz === 1).length > 1 ? 'Unentschieden' : `${escapeHtml(R[0].p.label)} geht mit dem meisten Geld`) : s.runde + 1 === s.runden ? 'Kassenstand. Gleich zählt alles doppelt.' : 'Kassenstand', escapeHtml(s.bericht || ''), false)}<ol class="zed-liste">${R.map((x, i) => { const d = x.p.score - ((s.vorher || {})[x.p.uid] || 0); return `<li style="--i:${i};--w:${(x.p.score / max * 100).toFixed(1)}%"><i>${x.platz}</i><b>${escapeHtml(x.p.label)}</b><u></u><strong>${zedGeld(x.p.score)}</strong>${s.phase === 'stand' ? `<small>${d > 0 ? '+' : ''}${zedGeld(d)}</small>` : ''}</li>`; }).join('')}</ol>${s.phase === 'done' ? '<div class="zed-quelle">Musik: Kevin MacLeod (incompetech.com), CC BY 4.0</div>' : ''}`;
  }
  if (s.phase === 'ehrung'){
    const R = partieRang(s).filter(x => x.platz <= 3);
    return `${schwarz}${zedKopf(s, 'Wer hat das meiste Geld?', '', false)}<div class="zed-podium">${[3, 2, 1].map((pl, i) => { const l = R.filter(x => x.platz === pl); return l.length ? `<div class="p${pl}" style="--v:${(1 + i * 2.6).toFixed(1)}s"><div class="zed-zettel" style="--s:${[3, -4, 2][i]}deg;font-size:${partiePx(pl === 1 ? 46 : 34)}"><p>${l.map(x => escapeHtml(x.p.label)).join('<br>')}</p><i>${zedGeld(l[0].p.score)}</i></div><span>${pl}</span></div>` : ''; }).join('')}</div>`;
  }
  const h = s.schau[s.hl], A = ZED_AUSSCHNITT;
  return h ? `<img class="zed-grund" src="${zedBild('auf')}" alt=""><img class="zed-ding" style="left:${partiePx(A.x)};top:${partiePx(A.y)};width:${partiePx(A.b)}" src="${zedBild(h.v.inhalt.id)}" alt=""><div class="zed-tafel auf"><small>Aus den Akten</small><em class="ding">${escapeHtml(h.titel)}</em><small class="spaet">${escapeHtml(h.text)}</small></div>` : schwarz;
}
/** Zum Ersten, zum Zweiten: nur dieses Wort laeuft mit der Uhr, der Rest der Buehne steht. */
window.setInterval(() => {
  const s = zed.s, el = document.getElementById('zed-ruf');
  if (!el || s.phase !== 'auktion') return;
  const r = s.haltRest >= 0 || !s.bis ? 99 : (s.bis - Date.now()) / 1000, t = r > 5 ? '' : r > 3.3 ? 'Zum Ersten …' : r > 1.7 ? 'Zum Zweiten …' : s.gebot ? 'Und zum Dritten!' : 'Will keiner?';
  if (el.textContent !== t) { el.textContent = t; if (t) SFX.tick(); }
}, 120);

function zedAnleitung(){
  const zettel = (/** @type {string} */ t, /** @type {string} */ n, /** @type {number} */ s) => `<div class="zed-zettel tut" style="--s:${s}deg"><p>${t}</p><i>${n}</i></div>`, titel = (/** @type {string} */ t) => `<div class="tut-big tut-white" style="font-size:2.3rem;">${t}</div>`;
  return [
    `<div class="tut-big tut-gold" style="font-size:2.8rem;">Zum Ersten, zum Dümmsten!</div><div class="tut-sub">Wir versteigern verschlossene Kisten. In manchen liegt ein Vermögen, in manchen etwas, das die Mafia sucht.</div>`,
    `<div class="zed-tut">${zettel('Föhn von Elvis', 'Anna', -4)}${zettel('Ziege, verflucht', 'Anna', 3)}</div>${titel('Eine Wahrheit, eine Lüge')}<div class="tut-sub">Du schaust heimlich in <b>zwei</b> Kisten und klebst auf jede einen Zettel.<br>Auf einem steht, was wirklich drin ist. Der andere ist gelogen.</div>`,
    `${titel('Dann wird geboten')}<div class="tut-sub">Jeder startet mit ${zedGeld(ZED_START)}. Wer den Zuschlag bekommt, zahlt sein Gebot und bekommt den Wert.<br>Fällt jemand auf deine Lüge rein und macht Verlust, bekommst du ${zedGeld(ZED_PRAEMIE)}. Unter ${zedGeld(ZED_BODEN)} fällt niemand.</div>`,
    `${titel('Der Trick')}<div class="tut-sub">Von zwei Zetteln, die derselbe geschrieben hat, ist <b>genau einer</b> gelogen.<br>Erwischst du ihn beim einen, stimmt der andere.<br>In der letzten Runde stehen keine Namen mehr drauf, und alles zählt doppelt.</div>`,
  ];
}

/** Fuer den Direktstart aus dem Turnier. */
function zedStart(){ partieStart('zed'); }
