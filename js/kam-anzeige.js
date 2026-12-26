// @ts-check
/* ═══ KAMERA AN!: DIE GEZEICHNETE BUEHNE ════════════════════════════════════
   Was das Hauptfenster zeigt und der Beamer, solange dort keine eigene Buehne laeuft. „Konfi", die
   Konferenz-Anlage der Firma: vergilbtes Gehaeuse, eine gruene Anzeige, Namen auf Praegeband. Kacheln
   und Dinge sind Bilder, sobald es welche gibt, bis dahin Farbflaechen mit Namen.

   Warum so:
   - Alles, was sich bewegt, ist eine CSS-Animation mit --ab (schon vergangene Zeit): das Bild
     kommt gespiegelt am Beamer an und laeuft dort selbst (BAUPLAN 4.8). Neu gezeichnet geht es weiter,
     statt von vorn anzufangen.
   - Was wandert, haengt nicht in der Kachel, sondern in einer Schicht darueber (kamFluege). Laeuft es ueber
     den Rand der Leinwand, sind es zwei Stuecke: eins geht raus, das andere kommt gegenueber rein.
   - Weichgezeichnet wird das ganze Kachelbild auf einmal (filter: blur), nicht jedes Ding.
   ════════════════════════════════════════════════════════════════════════ */

/** Volle Adresse: der Spiegel haengt das Markup ins Fenster unter mainscreen/, dort zeigte ein relativer Pfad ins Leere. */
const KAM_WURZEL = new URL('../', (document.currentScript instanceof HTMLScriptElement && document.currentScript.src) || location.href).href;
/** @param {'ding'|'zimmer'|'aermel'} art @param {string} id */
function kamBild(art, id){ const p = kamBildpfad(art, id); return p && KAM_WURZEL + p; }
/** @param {string} id @param {string} zimmer @param {number} platz @param {string} [stil] @param {KamOrt} [ort] aus kamEinrichten, sonst der grobe Platz */
function kamDingHtml(id, zimmer, platz, stil, ort){
  const o = kamStandort(zimmer, platz), g = kamMass(id), d = kamDing(id), b = kamBild('ding', id), e = ort && kamEbeneHtml(zimmer, id, ort, KAM_WURZEL), k = ort && ort.kasten;
  return `<i class="kam-ding${b ? '' : ' ohne'}" style="--x:${ort ? ort.x : o.x};--y:${ort ? ort.y : o.y};--b:${(k ? (k[2] - k[0]) * 16 / 9 : g.b * o.m).toFixed(3)};--h:${(k ? k[3] - k[1] : g.h * o.m).toFixed(3)};z-index:${10 + Math.round(ort ? (ort.tief + 5) * 12 : o.y * 50)};--f:${KAM_SORTEN[d.sorte].farbe};--fd:${KAM_SORTEN[d.sorte].dunkel};${stil || ''}">${e || (b ? `<img src="${b}" alt="">` : `<b>${escapeHtml(d.name)}</b>`)}</i>`;
}
/** Ein Zimmer mit allem, was drinsteht. @param {string} zimmer @param {{platz:number,id:string,nr?:number}[]} dinge */
function kamZimmerHtml(zimmer, dinge){
  const z = KAM_ZIMMER[zimmer] || KAM_ZIMMER.arbeitszimmer, b = kamBild('zimmer', zimmer), orte = kamEinrichten(zimmer, dinge.map((d, i) => ({ nr: d.nr === undefined ? i : d.nr, id: d.id, platz: d.platz })));
  return `<div class="kam-zimmer${b ? '' : ' ohne'}" style="--wand:${z.wand};--boden:${z.boden};${b ? `background-image:url('${b}')` : ''}">${b ? '' : `<em>${escapeHtml(z.name)}</em>`}${dinge.map((d, i) => kamDingHtml(d.id, zimmer, d.platz, '', orte[d.nr === undefined ? i : d.nr])).join('')}</div>`;
}
/** Arm im Aermel, zeigt in eine Richtung. wo: 'raus' (eigene Kachel) oder 'rein' (fremde), t: wie weit er kommt.
 *  @param {string} aermel @param {string} richtung @param {string} klasse @param {number} hoehe @param {number} weit */
function kamArmHtml(aermel, richtung, klasse, hoehe, weit){
  const a = KAM_AERMEL[aermel] || KAM_AERMEL.pullover, b = kamBild('aermel', aermel + (klasse.includes('greift') ? '-greifen' : klasse.includes('haelt') ? '-zuhalten' : '-schieben'));
  return `<i class="kam-arm ${richtung} ${klasse}" style="--q:${hoehe.toFixed(2)};--weit:${weit.toFixed(2)};--f:${a.farbe};--fd:${a.rand}">${b ? `<img src="${b}" alt="">` : '<s></s><u></u>'}</i>`;
}
/** Laenge und Querlage: wagrecht zaehlt x, senkrecht y. @param {string} richtung @param {{x:number,y:number}} o */
function kamArmMass(richtung, o){ return richtung === 'links' || richtung === 'rechts' ? { quer: Math.min(.8, Math.max(.2, o.y - .12)), tief: richtung === 'rechts' ? o.x : 1 - o.x } : { quer: Math.min(.85, Math.max(.15, o.x)), tief: richtung === 'unten' ? o.y : 1 - o.y }; }

/** Alle Wege dieses Gongs, je Kachel die Arme und dazu die wandernden Dinge.
 *  @returns {{arme:Record<string,string>,fluege:string,weg:Set<number>}} */
function kamWegeHtml(){
  const s = kamState, sp = kamBrett(s.sitz.length).spalten;
  /** @type {Record<string,string>} */ const arme = {};
  /** @type {Set<number>} */ const weg = new Set();
  let fluege = '';
  const wo = (/** @type {string} */ u) => { const p = s.sitz.indexOf(u); return { c: p % sp, r: Math.floor(p / sp) }; };
  const px = (/** @type {number} */ c, /** @type {number} */ x) => `calc(${c} * (var(--kw) + var(--g)) + ${x.toFixed(3)} * var(--kw))`, py = (/** @type {number} */ r, /** @type {number} */ y) => `calc(${r} * (var(--kh) + var(--g)) + ${y.toFixed(3)} * var(--kh))`;
  s.wege.forEach((/** @type {KamWeg} */ w, /** @type {number} */ i) => {
    if (w.art === 'tuer') return;
    const klau = w.art === 'klauen', wer = klau ? w.nach : w.von, opfer = klau ? w.von : w.nach, P = /** @type {KamSpieler} */ (kamByUid(wer)), O = /** @type {KamSpieler} */ (kamByUid(opfer)), V = /** @type {KamSpieler} */ (kamByUid(w.von)), N = /** @type {KamSpieler} */ (kamByUid(w.nach));
    const seit = `--wo:${(i % 2) * .35}s;`, start = kamStandort(V.zimmer, w.vonPlatz), m = kamArmMass(w.richtung, start), dazu = (/** @type {string} */ u, /** @type {string} */ h) => { arme[u] = (arme[u] || '') + h; };
    dazu(wer, kamArmHtml(P.aermel, w.richtung, klau ? 'greift lang' : 'schiebt', m.quer, 1).replace('style="', 'style="' + seit));
    if (klau) dazu(opfer, kamArmHtml(P.aermel, w.richtung, w.ergebnis === 'finger' ? 'greift klemmt' : 'greift rein', m.quer, w.ergebnis === 'finger' ? .16 : m.tief).replace('style="', 'style="' + seit));
    if (w.ergebnis === 'finger') { dazu(opfer, `<i class="kam-autsch ${KAM_GEGEN[w.richtung]}" style="${seit}">${kamZahl(KAM_FINGER)}</i>`); return; }
    if (w.ergebnis === 'leer') return;
    weg.add(w.nr);
    const a = wo(w.von), z = wo(w.nach), lauf = klau ? KAM_GEGEN[w.richtung] : w.richtung, dx = lauf === 'rechts' ? 1 : lauf === 'links' ? -1 : 0, dy = lauf === 'unten' ? 1 : lauf === 'oben' ? -1 : 0;
    const stueck = (/** @type {string} */ kl, /** @type {string} */ stil) => { fluege += kamDingHtml(w.id, V.zimmer, w.vonPlatz, stil + seit).replace('class="kam-ding', `class="kam-ding ${kl}`); };
    const x0 = px(a.c, start.x), y0 = py(a.r, start.y);
    if (w.ergebnis === 'prall') { stueck('prallt', `--x0:${x0};--y0:${y0};--x1:${px(a.c, dx > 0 ? .9 : dx < 0 ? .1 : start.x)};--y1:${py(a.r, dy > 0 ? 1.06 : dy < 0 ? .3 : start.y)};`); return; }
    const ziel = kamStandort(N.zimmer, w.nachPlatz), x1 = px(z.c, ziel.x), y1 = py(z.r, ziel.y);
    if (a.c + dx === z.c && a.r + dy === z.r) stueck('fliegt', `--x0:${x0};--y0:${y0};--x1:${x1};--y1:${y1};`);
    else { stueck('raus', `--x0:${x0};--y0:${y0};--x1:${px(a.c + dx, .5)};--y1:${py(a.r + dy, start.y)};`); stueck('rein', `--x0:${px(z.c - dx, .5)};--y0:${py(z.r - dy, ziel.y)};--x1:${x1};--y1:${y1};`); }
  });
  s.tuer.forEach((/** @type {string} */ u) => { const p = kamByUid(u); arme[u] = (arme[u] || '') + `<div class="kam-tuer"><span>Tür zu</span></div>` + (p ? kamArmHtml(p.aermel, 'rechts', 'haelt', .55, .3) : ''); });
  return { arme, fluege, weg };
}

/** @param {KamSpieler} p @param {number} platz @param {{arme:Record<string,string>,weg:Set<number>}|null} wege */
function kamKachelHtml(p, platz, wege){
  const s = kamState, sp = kamBrett(s.sitz.length || kamKachelnImIntro().length).spalten, call = kamImCall(), auf = s.schritt === 'an' || s.schritt === 'begehung';
  const dinge = call ? kamListe(s.raeume[p.uid]).filter((/** @type {any} */ d) => !wege || !wege.weg.has(d.nr)) : [], vor = s.platzVor && s.platzVor[p.uid] !== undefined ? s.platzVor[p.uid] : platz;
  const x = auf && s.wertung ? s.wertung.find((/** @type {any} */ y) => y.uid === p.uid) : null, ruft = !!s.rufer && s.rufer.includes(p.uid), frisst = x ? kamStandWert(p.uid) : null;
  const zug = s.schritt === 'zug';
  return `<div class="kam-kachel${ruft ? ' ruft' : ''}${x && x.best ? ' best' : ''}${p.computer ? ' computer' : ''}" style="--c:${platz % sp};--r:${Math.floor(platz / sp)};--c0:${vor % sp};--r0:${Math.floor(vor / sp)};--i:${platz}">
    <div class="kam-bild">${kamZimmerHtml(p.zimmer, dinge)}</div>${wege && wege.arme[p.uid] ? `<div class="kam-arme">${wege.arme[p.uid]}</div>` : ''}
    <b class="kam-band">${escapeHtml(p.label)}</b>
    ${zug ? `<span class="kam-fertig" data-uid="${escAttr(p.uid)}" title="hat gewählt"></span>` : ''}${zug && s.tuer.includes(p.uid) ? '<span class="kam-marke">Tür muss offen bleiben</span>' : ''}${zug && s.verpasst[p.uid] ? '<span class="kam-marke instabil">Verbindung instabil</span>' : ''}
    ${ruft && s.schritt !== 'zug' ? '<span class="kam-ruf">Kamera an!</span>' : ''}
    ${x ? `<strong class="kam-wert${x.zimmer < 0 ? ' minus' : ''}">${kamZahl(x.zimmer)}</strong>${frisst && frisst.hof ? '<span class="kam-marke hof">Bio-Bauernhof</span>' : frisst && frisst.gefressen.length ? '<span class="kam-marke instabil">Ziege frisst mit</span>' : ''}` : ''}</div>`;
}
/** Vor der ersten Runde sitzt noch niemand auf einem Platz. @returns {KamSpieler[]} */
function kamKachelnImIntro(){ const l = kamMenschen(); return l.length % 2 ? l.concat(kamState.players.filter((/** @type {KamSpieler} */ p) => p.computer)) : l; }
/** Die breite Kachel des Chefs: die Webcam zeigt die Zimmerdecke. @param {string} klein @param {string} gross @param {string} text @param {boolean} [weg] */
function kamChefHtml(klein, gross, text, weg){
  return `<div class="kam-chef${weg ? ' weg' : ''}"><div class="kam-decke"><i></i></div><div class="kam-spricht">${klein ? `<span>${klein}</span>` : ''}<h2>${gross}</h2>${text ? `<p>${text}</p>` : ''}</div><b class="kam-band">Chef</b></div>`;
}
function kamChefJetzt(){
  const s = kamState, nr = kamRegelNr(), r = KAM_REGELN[nr];
  if (s.schritt === 'ansage') return s.phase === 'finale' ? kamChefHtml('Der Gastgeber hat das Meeting verlassen', r.titel, escapeHtml(r.text) + ` Anlauf ${s.anlauf} von ${KAM_ANLAEUFE}.`, true)
    : kamChefHtml(`Runde ${s.runde + 1} von ${s.runden}`, escapeHtml(s.meinung ? `${KAM_SORTEN[s.meinung].name} zählt andersherum` : r.titel), escapeHtml(s.meinung ? `Peinliches in ${KAM_SORTEN[s.meinung].name} bringt Punkte, Schönes kostet.${nr === 6 ? ' Und die Kacheln springen um.' : ''}` : r.text));
  if (s.schritt === 'sprung') return kamChefHtml('', 'Kacheln neu sortiert', 'Schaut nach, wer jetzt neben euch sitzt.', true);
  if (s.schritt === 'an') return s.phase === 'finale' && s.rufer && s.rufer.length ? kamChefHtml('Neuer Gastgeber', `${s.rufer.map((/** @type {string} */ u) => escapeHtml(kamName(u))).join(' und ')}: Kamera an!`, '', true) : kamChefHtml('', 'Kamera an!', '');
  if (kamWarteraum()) return kamChefHtml('', 'Der Chef ist im Warteraum', 'Ab jetzt kann es jeder Gong sein.', true).replace('class="kam-chef', 'class="kam-chef wartet');
  const hilfe = s.phase === 'finale' ? (s.gong < KAM_RUF_AB ? 'Ab dem zweiten Gong darf jeder „Kamera an!“ rufen.' : 'Wer jetzt ruft, muss das schönste Zimmer haben.') : s.meinung ? `${KAM_SORTEN[s.meinung].name} zählt andersherum.` : nr === 1 ? 'Wischt euren Kram zum Nachbarn, oder haltet die Tür zu.' : nr === 2 ? 'Schieben, klauen oder Tür zuhalten.' : nr === 3 ? 'Ziege und Heu zusammen: +120.' : 'Gleich springen die Kacheln um.';
  return kamChefHtml('', s.schritt === 'wusch' ? `Gong ${s.gong}` : 'Bin gleich wieder da', hilfe, true);
}
function kamCallHtml(){
  const s = kamState, wege = s.schritt === 'wusch' ? kamWegeHtml() : null, l = kamDabei();
  if (s.schritt === 'begehung') return kamBegehungHtml();
  return `${kamChefJetzt()}<div class="kam-raster" style="--s:${kamBrett(l.length).spalten}">${l.map((p, i) => kamKachelHtml(p, i, wege)).join('')}${wege ? `<div class="kam-fluege">${wege.fluege}</div>` : ''}</div>`;
}
function kamBegehungHtml(){
  const s = kamState, i = kamKarteJetzt(), k = /** @type {KamKarte} */ (s.karten[i]), p = kamByUid(k.uid), x = s.wertung.find((/** @type {any} */ y) => y.uid === k.uid), von = k.von ? kamByUid(k.von) : null;
  if (!p) return '';
  const teile = [x.tuer ? `Tür und Finger ${kamZahl(x.tuer)}` : '', x.best ? `Schönstes Zimmer ${kamZahl(x.best)}` : '', x.ruf ? `Selbst gerufen ${kamZahl(x.ruf)}` : ''].filter(Boolean);
  return `<div class="kam-begehung ${k.art}" style="--kstart:${(-Math.max(0, (Date.now() - s.start) / 1000 - i * KAM_DAUER.karte)).toFixed(2)}s"><div class="kam-gross">${kamZimmerHtml(p.zimmer, kamListe(s.raeume[k.uid]))}<b class="kam-band">${escapeHtml(p.label)}</b>${k.art === 'unfall' ? '' : `<strong class="kam-wert${k.wert < 0 ? ' minus' : ''}">${kamZahl(k.wert)}</strong>`}</div>
    <div class="kam-neben"><h2>${k.art === 'gut' ? 'Das schönste Zimmer' : k.art === 'schlimm' ? 'Das schlimmste Zimmer' : 'Der Unfall der Runde'}</h2><q>${escapeHtml(k.satz)}</q>
      ${k.zusatz ? `<div class="kam-rueck">${von ? `<div class="kam-band">${escapeHtml(von.label)}</div>` : ''}<p>${escapeHtml(k.zusatz)}</p>${von ? kamArmHtml(von.aermel, 'rechts', 'schiebt fest', .5, .8) : ''}</div>` : ''}
      ${teile.length && k.art !== 'unfall' ? `<small>${teile.join('<br>')}</small>` : ''}</div></div>`;
}
/** @param {boolean} ende */
function kamRangHtml(ende){
  const l = kamStand(), menschen = l.filter((/** @type {any} */ x) => !(kamByUid(x.uid) || {}).computer);
  return `<div class="kam-liste${l.length > 5 ? ' zwei' : ''}" style="--z:${l.length > 5 ? Math.ceil(l.length / 2) : l.length}">${l.map((/** @type {any} */ x, /** @type {number} */ i) => { const p = /** @type {KamSpieler} */ (kamByUid(x.uid)), rang = menschen.findIndex((/** @type {any} */ y) => y.punkte === x.punkte) + 1; return `<div class="${!p.computer && rang === 1 ? 'vorn' : ''}${p.computer ? ' computer' : ''}" style="--i:${i}"><i>${p.computer ? '' : rang + '.'}</i><u style="background:${KAM_AERMEL[p.aermel].farbe}"></u><b>${escapeHtml(p.label)}</b><em class="${x.plus < 0 ? 'minus' : ''}">${ende ? '' : kamZahl(x.plus)}</em><strong>${kamZahl(x.punkte).replace('+', '')}</strong></div>`; }).join('')}</div>`;
}
function kamEhrungHtml(){
  const pod = kamPodium(), z = kamEhrungZeiten(), muell = kamZimmerDesAbends(false);
  return `<div class="kam-ehrung">${pod.map((st, i) => { const p = /** @type {KamSpieler} */ (kamByUid(st.uids[0])); return `<div class="kam-pin s${i + 1}" style="--t:${z[i]}s">${kamZimmerHtml(p.zimmer, st.dinge)}<b class="kam-band">${st.uids.map(u => escapeHtml(kamName(u))).join(' & ')}</b><em>${st.platz}</em><strong class="kam-wert">${st.punkte}</strong></div>`; }).join('')}
    ${muell && muell.wert < 0 ? `<div class="kam-briefmarke" style="--t:${z[0] + 1.6}s">${kamZimmerHtml(muell.zimmer, muell.dinge)}<span>Schlimmstes Zimmer: ${escapeHtml(kamName(muell.uid))}, ${kamZahl(muell.wert)}</span></div>` : ''}</div>`;
}
function kamInhaltHtml(){
  const s = kamState;
  if (s.phase === 'film') return kamChefHtml('Der Film läuft auf der Leinwand', 'Kamera an!', '');
  if (s.phase === 'intro'){ const l = kamKachelnImIntro(); return kamChefHtml('Sind alle da?', 'Kamera an!', 'Sucht euch am Handy einen Ärmel aus. Daran erkennt man später den Täter.') + `<div class="kam-raster" style="--s:${kamBrett(l.length).spalten}">${l.map((p, i) => kamKachelHtml(p, i, null).replace('</b>', `</b><span class="kam-aermel">${kamArmHtml(p.aermel, 'rechts', 'fest', .5, .9)}</span>`)).join('')}</div>`; }
  if (kamImCall()) return s.schritt === 'stand' ? `<div class="kam-tafel"><h2>${s.runde + 1 >= s.runden ? (s.mitFinale ? 'Stand vor dem Finale' : 'Nach der letzten Runde') : `Stand nach Runde ${s.runde + 1}`}</h2>${kamRangHtml(false)}</div>` : kamCallHtml();
  if (s.phase === 'ehrung') return kamEhrungHtml();
  if (s.phase === 'schau'){
    const h = s.highlights[s.hl], p = h && kamByUid(h.uid);
    return !h || !p ? '' : `<div class="kam-begehung schau" style="--kstart:var(--ab)"><div class="kam-gross">${kamZimmerHtml(h.zimmer || p.zimmer, h.dinge || [])}<b class="kam-band">${escapeHtml(p.label)}</b></div><div class="kam-neben"><h2>${escapeHtml(h.titel)}</h2><q>${escapeHtml(h.text)}</q><p>${escapeHtml(h.zusatz)}</p></div></div>`;
  }
  const l = kamStand(), top = l.filter((/** @type {any} */ x) => l.length && x.punkte === l[0].punkte);
  return `<div class="kam-tafel"><h2>${top.length === 1 ? `${escapeHtml(kamName(top[0].uid))} wird befördert` : 'Gleichstand'}</h2>${s.bericht || top.length > 1 ? `<p>${escapeHtml(s.bericht || top.map((/** @type {any} */ x) => kamName(x.uid)).join(' und '))}</p>` : ''}${kamRangHtml(true)}</div>`;
}
function kamRender(){
  KAM_MUSIK.anwerfen();
  const s = kamState, b = document.getElementById('kam-buehne');
  kamSchauUhr();
  setText('kam-runde', s.phase === 'runde' ? `Runde ${s.runde + 1} von ${s.runden}` : s.phase === 'finale' ? `Finale, Anlauf ${s.anlauf} von ${KAM_ANLAEUFE}` : { ehrung: 'Beförderungen', schau: 'Aufzeichnung', done: 'Meeting beendet' }[/** @type {string} */ (s.phase)] || 'Meeting');
  setText('kam-gong', kamImCall() && ['zug', 'wusch', 'sprung'].includes(s.schritt) ? `Gong ${s.gong}` : '');
  setHtml('kam-buehne', kamInhaltHtml());
  if (b){
    const offen = !kamImCall() || ['an', 'begehung', 'stand'].includes(s.schritt);
    b.className = 'kam-buehne p-' + s.phase + (s.schritt ? ' s-' + s.schritt : '') + (offen && s.phase !== 'intro' ? '' : ' unscharf');
    b.style.setProperty('--ab', (-Math.min(60, Math.max(0, (Date.now() - s.start) / 1000))).toFixed(2) + 's');
    b.dataset.spiel = kamStandFuer3d();
  }
  kamUhrZeigen();
  kamFortschrittZeigen();
  updateGamemaster();
}
/** Restzeit in der Anzeige. @returns {number} Sekunden, -1 = keine Uhr */
function kamUhrZeigen(){
  const s = kamState, zug = s.schritt === 'zug' && kamImCall(), halt = s.haltRest >= 0 && kamImCall(), rest = zug && !halt ? Math.max(0, Math.ceil((s.bis - Date.now()) / 1000)) : -1;
  setText('kam-timer', halt ? 'angehalten' : rest < 0 ? '' : rest ? '0:' + String(rest).padStart(2, '0') : 'Gong!');
  setClass('kam-timer', 'knapp', rest >= 0 && rest <= 3);
  return rest;
}
/** Nur die Haken, ohne die Buehne neu aufzubauen. */
function kamFortschrittZeigen(){
  const b = document.getElementById('kam-buehne');
  if (!b || kamState.schritt !== 'zug') return;
  b.querySelectorAll('.kam-fertig').forEach(el => { const p = kamByUid(/** @type {HTMLElement} */ (el).dataset.uid || ''); el.classList.toggle('da', !!p && kamFertig(p)); });
  const neu = kamStandFuer3d();
  if (b.dataset.spiel !== neu) b.dataset.spiel = neu;
}

/* ── Anleitung, wenn der Film nicht laeuft ─────────────────────────────── */

function kamTutorialSlides(){
  const kachel = (/** @type {string} */ zimmer, /** @type {string} */ name, /** @type {[number,string][]} */ dinge, /** @type {string} */ kl = '', /** @type {string} */ mehr = '') => `<div class="kam-kachel lose ${kl}"><div class="kam-bild">${kamZimmerHtml(zimmer, dinge.map(([platz, id]) => ({ platz, id })))}</div>${mehr}<b class="kam-band">${name}</b></div>`;
  const titel = (/** @type {string} */ t) => `<div class="tut-big tut-white" style="font-size:2.3rem;">${t}</div>`, runden = parseInt(fieldVal('kam-rounds'), 10) || 5;
  return [
    `<div class="kam-tut">${kachel('kueche', 'Anna', [[4, 'ziege'], [2, 'espresso']], 'zu')}${kachel('arbeitszimmer', 'Bert', [[5, 'pokal'], [1, 'waesche']], 'zu')}</div>
     <div class="tut-big tut-gold" style="font-size:3rem;">Kamera an!</div>
     <div class="tut-sub">Ihr sitzt im Videocall, alle Bilder sind unscharf.<br>Nur du weißt, was bei dir im Zimmer steht.</div>`,
    `<div class="kam-tut">${kachel('kueche', 'Anna', [[4, 'ziege']], '', kamArmHtml('karohemd', 'rechts', 'fest', .7, .9))}<b class="pfeil"></b>${kachel('arbeitszimmer', 'Bert', [[5, 'pokal']])}</div>
     ${titel('Weg damit, zum Nachbarn')}
     <div class="tut-sub">Bei jedem Gong: Tippe ein Ding an und <b>wische</b> es durch den Bildrand.<br>Links raus kommt rechts wieder rein. Alle machen das gleichzeitig.</div>`,
    `${titel('Oder etwas anderes')}
     <div class="tut-sub"><b>Klauen</b> (ab Runde 2): Tippe ein Nachbarbild an und greif dir einen Fleck. Du siehst nur die Farbe.<br><b>Tür zu:</b> Alles prallt ab, ${kamZahl(KAM_TUER)} je Versuch. Wer klauen wollte, klemmt sich die Finger, ${kamZahl(KAM_FINGER)}.<br>Zweimal nacheinander geht die Tür nicht.</div>`,
    `<div class="kam-tut">${kachel('kueche', '', [[4, 'ziege'], [6, 'dixiklo']], '', '<strong class="kam-wert minus">−160</strong>')}${kachel('arbeitszimmer', '', [[5, 'fluegel'], [6, 'pokal']], '', '<strong class="kam-wert">+120</strong>')}</div>
     ${titel('Dann ruft der Chef: Kamera an!')}
     <div class="tut-sub">Ab dem fünften Gong kann es jederzeit so weit sein. Schönes bringt Punkte, Peinliches kostet.<br>Das schönste Zimmer bekommt ${kamZahl(KAM_BEST)} dazu.</div>`,
    `<div class="tut-big tut-gold" style="font-size:2.6rem;">Und dann wird es kompliziert</div>
     <div class="tut-sub">Runde 3: Ziege und Heu zusammen sind ein <b>Bio-Bauernhof</b>, ${kamZahl(KAM_HOF)}.${runden > 3 ? '<br>Runde 4: Die Kacheln springen mitten in der Runde um.' : ''}${runden > 4 ? '<br>Runde 5: Eine Farbe zählt andersherum.' : ''}${fieldVal('kam-finale') === 'aus' ? '' : `<br><b>Finale:</b> Der Chef ist raus. Jeder darf selbst „Kamera an!“ rufen. ${kamZahl(KAM_RUF_GUT)}, wenn du das schönste Zimmer hast, sonst ${kamZahl(KAM_RUF_SCHLECHT)}.`}</div>`,
  ];
}
