// @ts-check
/* ═══ VERSCHLIMMBESSERT! ════════════════════════════════════════════════════
   Alle malen einen geheimen Auftrag. Dann bekommt jeder das Bild eines anderen und versaut es mit einem zweiten Auftrag.
   Danach schreibt jeder falsche Titel zu fremden Bildern, und zu jedem Bild suchen alle den echten.

   Warum so:
   - Alle malen, versauen und texten gleichzeitig. Nacheinander wartet man zu acht sieben Bilder lang.
   - Wer versaut, kennt den ersten Auftrag nicht. Er bekommt Punkte, wenn die anderen danebenliegen; wer gemalt hat, wenn sie treffen.
     Beide wollen also etwas anderes mit demselben Bild.
   - Falsche Titel schreibt nie, wer das Bild gemalt hat. Zu dritt schreibt deshalb auch der mit, der es versaut hat, und der
     Computer fuellt auf fuenf Titel auf.
   - Zu dritt und zu viert drei Runden, sonst zwei: das sind 9 bis 16 Bilder. In der letzten Runde zaehlt alles doppelt.
   - Auf der Leinwand sieht man erst das Original, dann wird vor aller Augen versaut: der Vergleich ist der Witz.

   Bild: helles Atelier voller Farbkleckse. Raum und Requisiten: tools/kulissen/szenen/klecks.mjs.
   ════════════════════════════════════════════════════════════════════════ */

const VSB_ZEIT = { malen: 75, versauen: 50, titel: 60, bild: 9, raten: 25, aufloesung: 12, stand: 9, wahl: 30, ehrung: 13 };
const VSB_PUNKTE = { richtig: 100, erkannt: 60, reingelegt: 80, versaut: 40, liebling: 150 };
const VSB_TITEL = 5, VSB_TEXT = 46;

/** @typedef {{maler:string,auftrag:string,versauer:string,befehl:string,vorher:number[][],striche:number[][],titel:{text:string,von:string}[],echt:number,wahl:Record<string,number>,plus:Record<string,number>,runde:number}} VsbBild */

const vsb = partie({
  id: 'vsb', name: 'Verschlimmbessert!', kurz: 'Verschlimmbessert', min: 3, max: 8, schrift: ['permanent-marker_patrick-hand-ace58c.css'],
  neu: () => ({ runde: 0, runden: 2, /** @type {VsbBild[]} */ bilder: [], nr: 0, folge: [], /** @type {VsbBild[]} */ archiv: [], /** @type {Record<string,number[]>} */ texter: {}, liebling: null }),
  start(s){ const w = parseInt(fieldVal('vsb-rounds'), 10); s.runden = w >= 1 && w <= 4 ? w : s.players.length <= 4 ? 3 : 2; },
  offen: s => ['malen', 'versauen', 'titel', 'raten', 'wahl'].includes(s.phase),
  fertig: (s, p) => s.phase === 'raten' && !vsbDarfRaten(s, p) ? true : s.phase === 'titel' ? !!s.eingaben[p.key] && s.eingaben[p.key].titel.every(Boolean) : !!s.eingaben[p.key] && s.eingaben[p.key].fertig !== false,
  weiter(s){
    if (s.phase === 'intro') vsbRunde();
    else if (s.phase === 'malen') { vsbEinsammeln(false); vsb.schritt('versauen', VSB_ZEIT.versauen); }
    else if (s.phase === 'versauen') { vsbEinsammeln(true); vsb.schritt('titel', VSB_ZEIT.titel); }
    else if (s.phase === 'titel') { vsbTitelBauen(); vsbBildAuf(0); }
    else if (s.phase === 'bild') vsb.schritt('raten', VSB_ZEIT.raten);
    else if (s.phase === 'raten') vsbAufloesen();
    else if (s.phase === 'aufloesung') { if (s.nr + 1 < s.folge.length) vsbBildAuf(s.nr + 1); else vsb.schritt('stand', VSB_ZEIT.stand); }
    else if (s.phase === 'stand') { if (s.runde < s.runden) vsbRunde(); else vsb.schritt('wahl', VSB_ZEIT.wahl); }
    else if (s.phase === 'wahl') vsbEhrung();
    else if (s.phase === 'ehrung') vsb.schluss();
  },
  eingabe(s, p, e){
    if (s.phase === 'malen' || s.phase === 'versauen') return { bild: vsbStriche(e.bild), fertig: e.fertig === true };
    if (s.phase === 'titel') { const l = s.texter[p.uid] || []; return { titel: l.map((/** @type {number} */ b, /** @type {number} */ i) => { const t = partieText(Array.isArray(e.titel) || (e.titel && typeof e.titel === 'object') ? e.titel[i] : '', VSB_TEXT); return t && !partieGleich(t, s.bilder[b].auftrag) ? t : ''; }) }; }
    if (s.phase === 'raten') { const b = s.bilder[s.folge[s.nr]], w = e.wahl; return vsbDarfRaten(s, p) && Number.isInteger(w) && b.titel[w] && b.titel[w].von !== p.uid ? { wahl: w } : null; }
    if (s.phase === 'wahl') { const w = e.wahl, b = s.archiv[w]; return Number.isInteger(w) && b && b.maler !== p.uid && b.versauer !== p.uid ? { wahl: w } : null; }
    return null;
  },
  kopf: s => ({ runde: s.runde, runden: s.runden }),
  auftrag(s, p){
    const i = s.players.indexOf(p), n = s.players.length;
    if (s.phase === 'malen') return { sicht: 'malen', auftrag: s.bilder[i].auftrag };
    if (s.phase === 'versauen') { const b = s.bilder.find((/** @type {VsbBild} */ x) => x.versauer === p.uid); return b ? { sicht: 'versauen', auftrag: b.befehl, bild: JSON.stringify(b.striche), von: vsb.name_(b.maler) } : { sicht: 'warten' }; }
    if (s.phase === 'titel') return { sicht: 'titel', bilder: (s.texter[p.uid] || []).map((/** @type {number} */ b) => ({ bild: JSON.stringify(s.bilder[b].striche), von: vsb.name_(s.bilder[b].maler) })) };
    if (s.phase === 'bild') return { sicht: 'leinwand' };
    if (s.phase === 'raten') { const b = s.bilder[s.folge[s.nr]]; return vsbDarfRaten(s, p) ? { sicht: 'raten', titel: b.titel.map((/** @type {any} */ t) => t.text), eigen: b.titel.findIndex((/** @type {any} */ t) => t.von === p.uid) } : { sicht: 'maler' }; }
    if (s.phase === 'aufloesung') { const b = s.bilder[s.folge[s.nr]], w = b.wahl[p.uid]; return { sicht: 'ergebnis', plus: b.plus[p.uid] || 0, echt: b.auftrag, richtig: w === undefined ? null : w === b.echt }; }
    if (s.phase === 'wahl') return { sicht: 'wahl', bilder: s.archiv.map((/** @type {VsbBild} */ b, /** @type {number} */ k) => ({ nr: k, titel: b.auftrag, eigen: b.maler === p.uid || b.versauer === p.uid, bild: JSON.stringify(vsbDuenner(b.striche)) })) };
    if (s.phase === 'stand' || s.phase === 'ehrung' || s.phase === 'done') return { sicht: 'stand', platz: partieRang(s).find(x => x.p.uid === p.uid)?.platz || 0, von: n };
    return { sicht: 'warten' };
  },
  schritt: s => ({ intro: 'Alle da', malen: 'Alle malen', versauen: 'Alle versauen', titel: 'Falsche Titel schreiben', bild: 'Das Bild', raten: 'Raten', aufloesung: 'Auflösung', stand: 'Punktestand', wahl: 'Lieblingsbild wählen', ehrung: 'Siegerehrung', done: 'Ende' })[/** @type {string} */ (s.phase)] + (['bild', 'raten', 'aufloesung'].includes(s.phase) ? ` ${s.nr + 1}/${s.folge.length}` : '') + (s.runde && !['wahl', 'ehrung', 'done'].includes(s.phase) ? `, Runde ${s.runde}/${s.runden}` : ''),
  geheim: s => s.bilder.length && !['wahl', 'ehrung', 'done'].includes(s.phase) ? `<div class="answer-list">${s.bilder.map((/** @type {VsbBild} */ b) => `<div class="answer"><span class="text"><b>${escapeHtml(vsb.name_(b.maler))}: ${escapeHtml(b.auftrag)}</b>${escapeHtml(vsb.name_(b.versauer))} versaut: ${escapeHtml(b.befehl)}</span></div>`).join('')}</div>` : '<div class="hint-line">Gleich bekommt jeder einen geheimen Malauftrag.</div>',
  buehne: s => vsbBuehne(s),
  klang: s => { if (s.phase === 'bild') SFX.point(); if (s.phase === 'ehrung') SFX.fanfare(true); },
  /* Schluessel der Aufnahme je Schritt */
  ansage: s => ({ intro: 'willkommen', malen: s.runde === 1 ? 'runde1' : s.runde === s.runden ? 'finale' : 'runde', versauen: 'versauen' + (1 + s.runde % 2), titel: 'titel' + (1 + s.runde % 2), bild: s.nr ? '' : 'bild', stand: 'stand' + (1 + s.runde % 2), wahl: 'wahl', ehrung: 'ehrung' })[/** @type {string} */ (s.phase)] || '',
  anleitung: () => vsbAnleitung(),
  musik: spielMusik({ speicher: 'vsbMusik', name: 'Verschlimmbessert!', stuecke: { atelier: ['vendor/musik/kam-spiel.mp3', 'vendor/musik/kof-halle.mp3'], raten: ['vendor/musik/kam-warten.mp3'], feier: ['vendor/musik/kam-feier.mp3'] },
    welches: () => ['wahl', 'ehrung', 'done'].includes(vsb.s.phase) ? 'feier' : ['bild', 'raten', 'aufloesung'].includes(vsb.s.phase) ? 'raten' : 'atelier',
    ziel: () => (!vsb.s.active && vsb.s.phase !== 'done') || !screenActive('vsb-screen') || vsb.s.haltRest >= 0 ? 0 : partieSpricht() ? .4 : vsb.s.phase === 'aufloesung' ? .45 : vsb.s.phase === 'done' ? .6 : .8 }),
});

/** Raten darf jeder ausser dem, der gemalt hat. @param {any} s @param {any} p */
function vsbDarfRaten(s, p){ const b = s.bilder[s.folge[s.nr]]; return !!b && b.maler !== p.uid; }
/** Fuer die kleine Ansicht am Handy reicht jeder dritte Punkt. @param {number[][]} l */
function vsbDuenner(l){ return l.map(s => { const p = s.slice(2), n = p.length / 2; if (n < 9) return s; const a = [s[0], s[1]]; for (let i = 0; i < n; i++) if (i % 3 === 0 || i === n - 1) a.push(p[i * 2], p[i * 2 + 1]); return a; }); }

/** n Auftraege, die in diesem Browser noch nicht dran waren. @param {number} n @returns {string[]} */
function vsbAuftraege(n){
  const da = new Set(storeGetJson('vsbGespielt', [])), aus = /** @type {string[]} */ ([]), wer = partieMischen(VSB_WER), lage = partieMischen(VSB_LAGE);
  for (let v = 0; aus.length < n && v < 400; v++){ const t = `${wer[v % wer.length]} ${lage[(v * 7 + Math.floor(v / wer.length)) % lage.length]}`; if (!da.has(t) || v > 300) { aus.push(t); da.add(t); } }
  storeSetJson('vsbGespielt', [...da].slice(-1500));
  return aus;
}
/** Ein falscher Titel vom Computer. @param {string} echt @param {string[]} da */
function vsbFalsch(echt, da){
  const w = VSB_WER.find(x => echt.startsWith(x + ' ')) || VSB_WER[0], l = echt.slice(w.length + 1), eins = (/** @type {string[]} */ k) => k[Math.floor(Math.random() * k.length)];
  for (let v = 0; v < 50; v++){ const r = Math.random(), t = `${r < .4 ? w : eins(VSB_WER)} ${r > .4 && r < .7 ? l : eins(VSB_LAGE)}`; if (!partieGleich(t, echt) && !da.some(x => partieGleich(x, t))) return t; }
  return 'Ohne Titel';
}
function vsbRunde(){
  const s = vsb.s, n = s.players.length, A = vsbAuftraege(n), schon = s.archiv.map((/** @type {VsbBild} */ b) => b.befehl), V = partieMischen(VSB_VERSAUEN.filter(x => !schon.includes(x)));
  s.runde++;
  /* Jede Runde versaut jemand anderes: der Abstand im Kreis wechselt */
  const ab = 1 + (s.runde - 1) % (n - 1);
  s.bilder = s.players.map((/** @type {any} */ p, /** @type {number} */ i) => ({ maler: p.uid, auftrag: A[i], versauer: s.players[(i + ab) % n].uid, befehl: V[i], vorher: [], striche: [], titel: [], echt: 0, wahl: {}, plus: {}, runde: s.runde }));
  /* Zwei Bilder je Kopf. Nie das eigene; das versaute nur, wenn es zu dritt nicht anders geht */
  s.texter = Object.fromEntries(s.players.map((/** @type {any} */ p) => [p.uid, []]));
  const andere = [...Array(n).keys()].filter(d => d && d !== ab), weg = [...andere, ab].slice(0, 2);
  s.players.forEach((/** @type {any} */ p, /** @type {number} */ i) => weg.forEach(d => s.texter[p.uid].push((i - d + n) % n)));
  s.vorher = Object.fromEntries(s.players.map((/** @type {any} */ p) => [p.uid, p.score]));
  s.folge = partieMischen([...Array(n).keys()]); s.nr = 0;
  vsb.schritt('malen', VSB_ZEIT.malen);
}
/** Was auf den Handys gemalt wurde, in die Bilder uebernehmen. @param {boolean} versaut */
function vsbEinsammeln(versaut){
  const s = vsb.s;
  s.bilder.forEach((/** @type {VsbBild} */ b) => {
    const wer = s.players.find((/** @type {any} */ p) => p.uid === (versaut ? b.versauer : b.maler)), e = wer && s.eingaben[wer.key], l = e ? e.bild : [];
    if (versaut) b.striche = [...b.vorher, ...l]; else { b.vorher = l; b.striche = l; }
  });
}
function vsbTitelBauen(){
  const s = vsb.s;
  s.bilder.forEach((/** @type {VsbBild} */ b, /** @type {number} */ nr) => {
    /** @type {{text:string,von:string}[]} */ const l = [{ text: b.auftrag, von: '' }];
    s.players.forEach((/** @type {any} */ p) => { const i = s.texter[p.uid].indexOf(nr), e = s.eingaben[p.key], t = i >= 0 && e ? e.titel[i] : ''; if (t && !l.some(x => partieGleich(x.text, t))) l.push({ text: t, von: p.uid }); });
    while (l.length < VSB_TITEL) l.push({ text: vsbFalsch(b.auftrag, l.map(x => x.text)), von: 'computer' });
    b.titel = partieMischen(l); b.echt = b.titel.findIndex(x => !x.von);
  });
}
/** @param {number} nr */
function vsbBildAuf(nr){ vsb.s.nr = nr; vsb.schritt('bild', VSB_ZEIT.bild); }
function vsbAufloesen(){
  const s = vsb.s, b = s.bilder[s.folge[s.nr]], mal = s.runde === s.runden && s.runden > 1 ? 2 : 1, P = VSB_PUNKTE, dazu = (/** @type {string} */ u, /** @type {number} */ n) => { b.plus[u] = (b.plus[u] || 0) + n * mal; };
  s.players.forEach((/** @type {any} */ p) => { const e = s.eingaben[p.key]; if (e && vsbDarfRaten(s, p)) b.wahl[p.uid] = e.wahl; });
  Object.entries(b.wahl).forEach(([u, w]) => {
    if (w === b.echt) { dazu(u, P.richtig); dazu(b.maler, P.erkannt); return; }
    const von = b.titel[w].von;
    if (von && von !== 'computer') dazu(von, P.reingelegt);
    if (u !== b.versauer) dazu(b.versauer, P.versaut);
  });
  s.players.forEach((/** @type {any} */ p) => { p.score += b.plus[p.uid] || 0; });
  s.archiv.push(b);
  vsb.schritt('aufloesung', VSB_ZEIT.aufloesung);
  window.setTimeout(() => { if (vsb.s === s && s.phase === 'aufloesung') SFX.correct(); }, 3600);
}
function vsbEhrung(){
  const s = vsb.s, z = s.archiv.map(() => 0);
  s.players.forEach((/** @type {any} */ p) => { const e = s.eingaben[p.key]; if (e) z[e.wahl]++; });
  const max = Math.max(0, ...z), k = max ? z.indexOf(max) : -1;
  s.liebling = k < 0 ? null : { nr: k, stimmen: max };
  if (k >= 0) { const b = s.archiv[k]; [b.maler, b.versauer].forEach((/** @type {string} */ u) => { const p = s.players.find((/** @type {any} */ x) => x.uid === u); if (p) p.score += VSB_PUNKTE.liebling; }); }
  vsb.melden();
  vsb.schritt('ehrung', VSB_ZEIT.ehrung);
}

/* ── Buehne ── Punkte einer 1920er Buehne; Rahmen und Karten sind gerechnete Bilder, die Zeichnung ist SVG darin. */

/** Farbe eines Namens: wie die Farbtoepfe, aber dunkel genug fuer Schrift auf der weissen Wand. @param {number} i */
function vsbTon(i){ return ['#c92a1e', '#17608f', '#1d7a39', '#b0268a', '#a8480a', '#5f2b90', '#7a5500', '#7a4a26'][i % 8]; }
/** @param {string} datei */
function vsbDatei(datei){ return `${WELT_BASIS}vendor/vsb/${datei}.webp?v=1`; }
/** Bild im Rahmen. b = Breite des Papiers. @param {string} svg @param {number} x Mitte @param {number} y Mitte @param {number} b @param {string} [kl] @param {string} [stil] */
function vsbRahmen(svg, x, y, b, kl = '', stil = ''){ return `<div class="vsb-rahmen ${kl}" style="left:${partiePx(x)};top:${partiePx(y)};--b:${partiePx(b)};${stil}"><img src="${vsbDatei('rahmen')}" alt="">${svg}</div>`; }
/** Klecks, der auf die Wand klatscht. @param {number} f Farbe 0 bis 5 @param {number} x @param {number} y @param {number} b @param {number} v Sekunden */
function vsbKlecks(f, x, y, b, v){ return `<img class="vsb-klecks" src="${vsbDatei('klecks' + f % 6)}" alt="" style="left:${partiePx(x)};top:${partiePx(y)};width:${partiePx(b)};--v:${v}s">`; }
/** @param {string} titel @param {string} [text] @param {boolean} [uhr] */
function vsbKopf(titel, text = '', uhr = false){ return `<div class="vsb-kopf"><h2>${titel}</h2>${text ? `<p>${text}</p>` : ''}</div>${uhr ? '<div class="vsb-uhr" id="vsb-uhr"></div>' : ''}`; }
/** Titelkarte. @param {string} text @param {number} i @param {number} y @param {string} kl @param {string} unter @param {string} [stil] */
function vsbKarte(text, i, y, kl, unter, stil = ''){ const f = Math.min(47, 1060 / Math.max(16, text.length)); return `<div class="vsb-karte ${kl}" style="top:${partiePx(y)};--s:${[-1.2, .8, -.6, 1.3, -.9][i % 5]}deg;--i:${i};${stil}"><img src="${vsbDatei('karte')}" alt=""><b style="font-size:${partiePx(f)}">${escapeHtml(text)}</b>${unter ? `<small>${unter}</small>` : ''}</div>`; }
/** @param {any} s */
function vsbBuehne(s){
  const wand = `<img class="zed-grund" src="${vsbDatei('wand')}" alt="">`, name = (/** @type {string} */ u) => escapeHtml(vsb.name_(u)), n = s.players.length;
  if (s.phase === 'intro') return `${wand}${vsbKopf('Verschlimmbessert!', 'Gleich malt jeder etwas Schönes. Und dann bekommt es ein Freund in die Finger.')}<div class="vsb-namen">${s.players.map((/** @type {any} */ p, /** @type {number} */ i) => `<b style="--f:${vsbTon(i)};--i:${i}">${escapeHtml(p.label)}</b>`).join('')}</div>`;
  if (['malen', 'versauen', 'titel'].includes(s.phase)){
    const sp = n <= 4 ? n : Math.ceil(n / 2), rh = Math.ceil(n / sp), b = rh > 1 ? 300 : n === 3 ? 440 : 340, dx = 1760 / sp;
    const [t, u] = /** @type {Record<string,[string,string]>} */ ({ malen: [s.runde === s.runden && s.runden > 1 ? 'Letzte Runde: alles zählt doppelt' : `Runde ${s.runde} von ${s.runden}`, 'Malt euren geheimen Auftrag. Bitte schön.'], versauen: ['Jetzt wird es verschlimmbessert', 'Jeder hat das Bild eines anderen. Macht damit, was auf dem Handy steht.'], titel: ['Erfindet falsche Titel', 'Zu jedem Bild gibt es nur einen echten. Eure sollen glaubwürdiger sein.'] })[s.phase];
    return `${wand}${vsbKopf(t, u, true)}${s.players.map((/** @type {any} */ p, /** @type {number} */ i) => { const r = Math.floor(i / sp), im = r === rh - 1 ? n - sp * (rh - 1) : sp, fertig = vsb.spiel.fertig(s, p); return vsbRahmen('', 960 + (i % sp - (im - 1) / 2) * dx, rh > 1 ? 400 + r * 370 : 580, b, 'leer' + (fertig ? ' fertig' : ''), `--i:${i}`) + `<div class="vsb-name" style="left:${partiePx(960 + (i % sp - (im - 1) / 2) * dx)};top:${partiePx((rh > 1 ? 400 + r * 370 : 580) - (rh > 1 ? 26 : 30))};--f:${vsbTon(i)}">${escapeHtml(p.label)}</div>` + (fertig ? vsbKlecks(i, 960 + (i % sp - (im - 1) / 2) * dx + b * .42, (rh > 1 ? 400 + r * 370 : 580) + b * .28, b * .55, 0) : ''); }).join('')}`;
  }
  if (['bild', 'raten', 'aufloesung'].includes(s.phase)){
    const b = s.bilder[s.folge[s.nr]], neu = b.vorher.length, auf = s.phase === 'aufloesung', rang = [...b.titel.keys()].sort((x, y) => (x === b.echt ? 1 : 0) - (y === b.echt ? 1 : 0));
    if (s.phase === 'bild') return `${wand}${vsbKopf(`Von ${name(b.maler)}. Verschlimmbessert von ${name(b.versauer)}.`)}${vsbRahmen(vsbSvg(b.striche, { ab: neu, start: 3, dauer: 4.4 }), 960, 590, 860, 'gross')}`;
    const wer = (/** @type {number} */ i) => Object.keys(b.wahl).filter(u => b.wahl[u] === i), l = b.titel.map((/** @type {any} */ t, /** @type {number} */ i) => { const w = wer(i), v = .6 + rang.indexOf(i) * .55 + (i === b.echt ? .6 : 0); return vsbKarte(t.text, i, 232 + i * 156, auf ? (i === b.echt ? 'echt' : 'falsch') : 'rein', auf ? `${i === b.echt ? 'Der echte Titel' : t.von === 'computer' ? 'Vom Computer' : 'Von ' + name(t.von)}${w.length ? `. ${i === b.echt ? 'Erkannt' : 'Geglaubt'}: ${w.map(name).join(', ')}` : ''}` : '', `--v:${v.toFixed(2)}s`); }).join('');
    const fehlen = s.players.filter((/** @type {any} */ p) => !s.pause[p.uid] && !vsb.spiel.fertig(s, p)).map((/** @type {any} */ p) => escapeHtml(p.label));
    const plus = auf ? Object.entries(b.plus).sort((x, y) => y[1] - x[1]).map(([u, p]) => `<span>${name(u)} <b>+${p}</b></span>`).join('') : '';
    return `${wand}${vsbKopf(auf ? `${name(b.versauer)} sollte: „${escapeHtml(b.befehl)}“` : 'Wie heißt das Bild wirklich?', auf ? '' : fehlen.length ? 'Es fehlen noch: ' + fehlen.join(', ') : 'Alle haben getippt.', !auf)}${vsbRahmen(vsbSvg(b.striche), 520, 590, 700, 'steht')}${l}${auf ? vsbKlecks(3, 1770, 236 + b.echt * 156, 230, 4.1) + `<div class="vsb-plus">${plus}</div>` : ''}`;
  }
  if (s.phase === 'wahl') { const l = s.archiv, sp = Math.ceil(Math.sqrt(l.length * 1.5)), rh = Math.ceil(l.length / sp), b = Math.min(330, 1640 / sp / 1.36, 730 / rh / 1.1); return `${wand}${vsbKopf('Welches Bild kommt über euer Sofa?', 'Wählt am Handy. Maler und Verschlimmbesserer bekommen je 150 Punkte.', true)}${l.map((/** @type {VsbBild} */ x, /** @type {number} */ i) => { const im = Math.floor(i / sp) === rh - 1 ? l.length - sp * (rh - 1) : sp; return vsbRahmen(vsbSvg(vsbDuenner(x.striche)), 960 + (i % sp - (im - 1) / 2) * (1640 / sp), 330 + (Math.floor(i / sp) + .5) * (730 / rh), b, 'klein', `--i:${i}`) + `<b class="vsb-nr" style="--i:${i};left:${partiePx(960 + (i % sp - (im - 1) / 2) * (1640 / sp) - b * .56)};top:${partiePx(330 + (Math.floor(i / sp) + .5) * (730 / rh) - b * .42)}">${i + 1}</b>`; }).join('')}`; }
  const R = partieRang(s);
  if (s.phase === 'ehrung'){
    const L = s.liebling, lb = L ? s.archiv[L.nr] : null;
    return `${wand}${vsbKopf(lb ? `Euer Lieblingsbild: ${escapeHtml(lb.auftrag)}` : 'Und gewonnen hat', lb ? `Von ${name(lb.maler)} und ${name(lb.versauer)}` : '')}${lb ? vsbRahmen(vsbSvg(lb.striche), 500, 610, 660, 'gross') : ''}<ol class="vsb-podium${lb ? '' : ' mitte'}">${R.filter(x => x.platz <= 3).map((x, i, a) => `<li style="--v:${(2 + (a.length - 1 - i) * 1.6).toFixed(1)}s;--f:${vsbTon(s.players.indexOf(x.p))}" class="p${x.platz}"><i>${x.platz}</i><b>${escapeHtml(x.p.label)}</b><span>${x.p.score}</span></li>`).join('')}</ol>`;
  }
  const max = Math.max(1, ...R.map(x => x.p.score));
  return `${wand}${vsbKopf(s.phase === 'done' ? (R.filter(x => x.platz === 1).length > 1 ? 'Unentschieden' : `${escapeHtml(R[0].p.label)} gewinnt`) : 'Punktestand', escapeHtml(s.bericht || ''))}<ol class="vsb-liste">${R.map((x, i) => `<li style="--i:${i};--w:${(x.p.score / max * 100).toFixed(1)}%;--f:${vsbTon(s.players.indexOf(x.p))}"><b>${escapeHtml(x.p.label)}</b><u></u><strong>${x.p.score}</strong><small>${s.phase === 'stand' ? '+' + (x.p.score - ((s.vorher || {})[x.p.uid] || 0)) : ''}</small></li>`).join('')}</ol>${s.phase === 'done' ? '<div class="vsb-quelle">Musik: Kevin MacLeod (incompetech.com), CC BY 4.0</div>' : ''}`;
}
function vsbAnleitung(){
  const titel = (/** @type {string} */ t) => `<div class="tut-big tut-white" style="font-size:2.3rem;">${t}</div>`, P = VSB_PUNKTE;
  return [
    `<div class="tut-big tut-gold" style="font-size:3rem;">Verschlimmbessert!</div><div class="tut-sub">Du malst etwas. Dann bekommt es ein Freund und macht es „besser“.</div>`,
    `${titel('Erst malen, dann versauen')}<div class="tut-sub">Jeder bekommt einen <b>geheimen Auftrag</b> aufs Handy, zum Beispiel: Ein Vampir beim Zahnarzt.<br>Danach wandern die Bilder weiter, und jeder bekommt einen <b>zweiten Auftrag</b> für ein fremdes Bild.</div>`,
    `${titel('Dann die Titel')}<div class="tut-sub">Du erfindest falsche Titel für zwei fremde Bilder. Auf der Leinwand suchen alle den echten.</div>`,
    `${titel('Punkte')}<div class="tut-sub">Echten Titel gefunden: <b>${P.richtig}</b>. Dein Bild wurde erkannt: <b>${P.erkannt}</b> je Treffer.<br>Jemand glaubt deinen falschen Titel: <b>${P.reingelegt}</b>. Du hast das Bild versaut und jemand liegt daneben: <b>${P.versaut}</b>.<br>In der letzten Runde zählt alles doppelt.</div>`,
  ];
}

/** Fuer den Direktstart aus dem Turnier. */
function vsbStart(){ partieStart('vsb'); }
