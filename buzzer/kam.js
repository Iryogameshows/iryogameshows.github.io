/* ═══ KAMERA AN!: DAS HANDY ═════════════════════════════════════════════════
   Oben die Anzeige der Konferenz-Anlage „Konfi", in der Mitte das eigene Zimmer, darum herum die
   Nachbarbilder genau dort, wo sie auch auf der Leinwand liegen, darunter die Tasten.

   Bedienung: Ding antippen und wegwischen. Wer lieber tippt, tippt erst das Ding und dann den Nachbarn an.
   Mit leeren Haenden oeffnet ein Nachbar sich zum Klauen.

   Was hier steht, weiss das Handy vom Host (js/kam.js, kamAuftrag): die eigenen Dinge mit Punkten, von
   fremden Zimmern nur Platz und Farbe. Rechnen kann es selbst (../js/kam-daten.js), deshalb steht „Wenn
   jetzt Kamera an" ohne Rueckfrage da.

   Kopf (fuer alle) und Auftrag (nur fuer dieses Handy) kommen in beliebiger Reihenfolge an. Beide tragen nr, den
   Beginn des Schritts; gezeichnet wird erst, wenn sie zusammenpassen, bis dahin bleibt das letzte Bild stehen.

   Geladen vor dem Hauptskript von buzzer/index.html; dort ruft kamHStart(ref) die Zuhoerer auf. Von dort
   benutzt: acc, juryVersatz, refreshRoot, markActive, screenActive, showScreen, juryListe. */
'use strict';

let kamHRef = null, kamHK = null, kamHA = null, kamHKonto = '', kamHAuftragRef = null;
/** Das Bild, das gerade steht: Kopf und Auftrag, die zusammenpassen. */
let kamHJetzt = null;
/** Der eigene Zug: { runde, art, platz, richtung }, raus = beim Host angekommen. */
let kamHZug = null, kamHRaus = true, kamHFehler = false;
/** Ding in der Hand (Platz) und Nachbar, bei dem man gerade klaut (Richtung). */
let kamHHand = null, kamHGuck = '', kamHTon = '', kamHLetzteNr = [];

const kamHNum = v => Number(v) || 0;
const kamHText = v => (typeof v === 'string' || typeof v === 'number') ? String(v).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';') : '';
const kamHKlar = v => (typeof v === 'string' || typeof v === 'number') ? String(v) : '';
const kamHId = x => document.getElementById(x);
const KAMH_SEITEN = ['links', 'rechts', 'oben', 'unten'];
const KAMH_PFEIL = { links: 'M15 4 7 12l8 8', rechts: 'M9 4l8 8-8 8', oben: 'M4 15l8-8 8 8', unten: 'M4 9l8 8 8-8' };

function kamHMit(){ return !!(acc && kamHK && juryListe(kamHK.wer).includes(acc.key)); }
function kamDran(){ return kamHMit() && kamHK.active === true; }

function kamHStart(ref){
  kamHRef = ref;
  ref.child('kam/kopf').on('value', s => {
    const k = s.val();
    kamHK = k && typeof k === 'object' ? k : null;
    if (kamHK && kamHK.active) markActive();
    kamHHoeren();
    refreshRoot();
  });
  setInterval(kamHUhr, 100);
  kamHGesten();
}
/** Auf den eigenen Auftrag hoeren, solange ich mitspiele. */
function kamHHoeren(){
  const key = kamHMit() ? acc.key : '';
  if (key === kamHKonto) return;
  if (kamHAuftragRef) kamHAuftragRef.off();
  kamHAuftragRef = null; kamHA = null; kamHJetzt = null; kamHZug = null; kamHKonto = key;
  if (!key) return;
  kamHAuftragRef = kamHRef.child('kam/auftrag/' + key);
  kamHAuftragRef.on('value', s => { if (kamHKonto !== key) return; kamHA = s.val(); refreshRoot(); });
}
/** Neue Rundennummer: leerer Zug. Nach einem Neuladen steht der alte noch in der Datenbank. */
function kamHRundeNeu(r){
  kamHZug = null; kamHRaus = true; kamHFehler = false;
  const key = kamHKonto;
  kamHRef.child('kam/answers/' + key).once('value').then(s => {
    const e = s.val();
    if (!e || typeof e !== 'object' || kamHNum(e.runde) !== r || kamHZug || !kamHJetzt || kamHJetzt.round !== r || kamHKonto !== key) return;
    if (['schieben', 'klauen', 'tuer', 'nichts', 'ruf'].includes(e.art)) { kamHZug = { runde: r, art: e.art, platz: e.platz, richtung: e.richtung }; kamHZeigen(); }
  }).catch(() => {});
}

/** Auftrag geprueft und mit Rueckfallwerten, oder null. */
function kamHAuftrag(){
  const a = kamHA, k = kamHK;
  if (!a || typeof a !== 'object' || !k || !kamHNum(a.nr) || kamHNum(a.nr) !== kamHNum(k.nr)) return null;
  const platz = v => Number.isInteger(v) && v >= 0 && v < KAM_PLAETZE, nb = a.nachbarn && typeof a.nachbarn === 'object' ? a.nachbarn : {}, zimmer = z => KAM_ZIMMER[z] ? z : 'arbeitszimmer';
  return { nr: kamHNum(a.nr), round: kamHNum(k.round), sicht: kamHKlar(a.sicht), finale: a.finale === true, gong: kamHNum(k.gong), runde: kamHNum(k.runde), runden: kamHNum(k.runden), anlauf: kamHNum(k.anlauf),
    zimmer: zimmer(a.zimmer), aermel: KAM_AERMEL[a.aermel] ? a.aermel : 'pullover', gewaehlt: a.gewaehlt === true, vergeben: juryListe(a.vergeben).map(kamHKlar),
    titel: kamHKlar(a.titel), text: kamHKlar(a.text), kombi: a.kombi === true, meinung: KAM_SORTEN[a.meinung] ? a.meinung : '',
    dinge: juryListe(a.dinge).filter(d => d && KAM_DINGE[d.id] && platz(d.platz)).map(d => ({ platz: d.platz, id: d.id, nr: kamHNum(d.nr), w: kamHNum(d.w) })),
    nachbarn: Object.fromEntries(KAMH_SEITEN.filter(r => nb[r] && typeof nb[r] === 'object').map(r => [r, { name: kamHKlar(nb[r].name).slice(0, 40) || 'Jemand', zimmer: zimmer(nb[r].zimmer), offen: nb[r].offen === true, flecken: juryListe(nb[r].flecken).filter(f => f && platz(f.platz) && KAM_SORTEN[f.sorte]) }])),
    tuerFrei: a.tuerFrei !== false, klauen: a.klauen === true, ruf: a.ruf === true, extra: kamHNum(a.extra), verpasst: kamHNum(a.verpasst),
    meldungen: juryListe(a.meldungen).filter(m => m && kamHKlar(m.text)).map(m => ({ ton: kamHKlar(m.ton), text: kamHKlar(m.text) })),
    ergebnis: a.ergebnis && typeof a.ergebnis === 'object' ? a.ergebnis : null, herkunft: juryListe(a.herkunft).map(kamHKlar).filter(Boolean), punkte: kamHNum(a.punkte), platz: kamHNum(a.platz) };
}

/* ── Senden ────────────────────────────────────────────────────────────── */

/** Bis zum Gong aenderbar. null nimmt den Zug zurueck. */
function kamHSetzen(zug){
  const j = kamHJetzt;
  if (!j || !kamHOffen()) return;
  kamHHand = null; kamHGuck = '';
  kamHZug = zug ? { runde: j.round, ...zug } : null;
  kamHSchicken(kamHZug || { runde: j.round, art: '' });
  if (navigator.vibrate) navigator.vibrate(zug ? 18 : 8);
  kamHZeigen();
}
function kamHSchicken(e){
  const stand = JSON.stringify(e);
  kamHSchicken.zuletzt = stand; kamHRaus = false; kamHFehler = false;
  kamHRef.child('kam/answers/' + kamHKonto).set(JSON.parse(stand)).then(() => { if (kamHSchicken.zuletzt === stand) { kamHRaus = true; kamHPlanZeigen(); } })
    .catch(() => { if (kamHSchicken.zuletzt === stand) { kamHFehler = true; kamHPlanZeigen(); } });
}
/** Sekunden bis zum Gong, -1 ohne Uhr. Serverzeit wie bei der Jury. */
function kamHRest(){
  const z = kamDran() && kamHK.zeit;
  if (!z || !(Number(z.start) > 0) || !(Number(z.dauer) > 0)) return -1;
  return Math.max(0, Math.min(Number(z.dauer), (Number(z.start) + z.dauer * 1000 - Date.now() - juryVersatz) / 1000));
}
/** Darf gerade gezogen werden? */
function kamHOffen(){ return !!kamHJetzt && kamHJetzt.sicht === 'zug' && !!kamHK && kamHNum(kamHK.nr) === kamHJetzt.nr && (kamHRest() > 0 || kamHK.halt === true); }

/* ── Bilder ────────────────────────────────────────────────────────────── */

function kamHBild(art, id){ const p = kamBildpfad(art, id, true); return p ? '../' + p : ''; }
function kamHZimmerStil(z){ const b = kamHBild('zimmer', z), f = KAM_ZIMMER[z]; return `--wand:${f.wand};--boden:${f.boden};` + (b ? `background-image:url('${b}')` : ''); }
function kamHDingBild(id){ const b = kamHBild('ding', id), s = KAM_SORTEN[KAM_DINGE[id].sorte]; return b ? `<img src="${b}" alt="" draggable="false">` : `<i style="--f:${s.farbe};--fd:${s.dunkel}"></i>`; }
/** Wo ein langer Name umbrechen darf. */
const KAMH_TRENN = { espresso: 'Espresso\u00ADmaschine', buecherwand: 'Bücher\u00ADwand', waesche: 'Wäsche\u00ADberg', bierkaesten: 'Bier\u00ADkästen', dartscheibe: 'Dart\u00ADscheibe', luftmatratze: 'Luft\u00ADmatratze', heimtrainer: 'Heim\u00ADtrainer', gartenzwerge: 'Garten\u00ADzwerge', schaufensterpuppe: 'Schaufenster\u00ADpuppe', kuehlschrank: 'Kühl\u00ADschrank' };
function kamHName(id){ return KAMH_TRENN[id] || KAM_DINGE[id].name; }
function kamHZahl(n){ return `<b class="${n < 0 ? 'minus' : 'plus'}">${kamZahl(n)}</b>`; }
function kamHArm(aermel, bild){ const a = KAM_AERMEL[aermel], b = kamHBild('aermel', aermel + '-' + (bild || 'schieben')); return b ? `<img class="kh-arm" src="${b}" alt="">` : `<span class="kh-arm" style="--f:${a.farbe};--fd:${a.rand}"></span>`; }
/** Flecken eines Nachbarn an ihren Plaetzen. knoepfe: zum Greifen. */
function kamHFlecken(n, knoepfe, gewaehlt){
  return n.flecken.map(f => { const o = kamStandort(n.zimmer, f.platz), s = KAM_SORTEN[f.sorte], stil = `left:${(o.x * 100).toFixed(1)}%;top:${(Math.min(.9, o.y - .14 * o.m) * 100).toFixed(1)}%;--f:${s.farbe}`;
    return knoepfe ? `<button class="kh-fleck" data-fleck="${f.platz}" aria-pressed="${gewaehlt === f.platz}" aria-label="${s.name}er Fleck" style="${stil}"><i></i></button>` : `<i class="kh-fleck" style="${stil}"></i>`; }).join('');
}

/* ── Anzeige ───────────────────────────────────────────────────────────── */

function showKam(){
  if (!screenActive('screen-kam')) showScreen('screen-kam');
  const a = kamHAuftrag();
  if (!a) { if (!kamHJetzt) kamHZeigen(); return; }
  const alt = kamHJetzt;
  if (alt && alt.nr === a.nr && JSON.stringify(alt) === JSON.stringify(a)) { kamHKopfZeigen(); return; }
  kamHJetzt = a;
  if (!alt || alt.round !== a.round) { kamHRundeNeu(a.round); }
  if (!alt || alt.nr !== a.nr) { kamHHand = null; kamHGuck = ''; kamHAbbruch(); }
  // Was seit dem letzten Bild dazukam, blinkt einmal auf.
  kamHNeu = alt && alt.dinge.length + a.dinge.length && a.sicht === 'wusch' ? a.dinge.filter(d => !alt.dinge.some(x => x.nr === d.nr)).map(d => d.nr) : [];
  if (a.sicht === 'wusch' && navigator.vibrate) navigator.vibrate(a.meldungen.some(m => m.ton === 'schlecht') ? [40, 50, 40] : 25);
  kamHZeigen();
}
let kamHNeu = [];
function kamHTitelZeile(a){
  if (a.sicht === 'intro' || a.sicht === 'film') return 'Meeting';
  if (a.sicht === 'zuschauer') return 'Pause';
  return a.finale ? `Finale ${a.anlauf}/3` : `Runde ${a.runde}/${a.runden}`;
}
function kamHZeigen(){
  const el = kamHId('kam-inhalt'), a = kamHJetzt;
  if (!el) return;
  const wurzel = kamHId('screen-kam');
  wurzel.dataset.sicht = a ? a.sicht : 'warten';
  if (!a) { el.innerHTML = kamHRuhe('Verbindung wird aufgebaut', 'Gleich geht es los.'); kamHKopfZeigen(); return; }
  if (a.sicht === 'intro') el.innerHTML = kamHWahlHtml(a);
  else if (a.sicht === 'film') el.innerHTML = kamHRuhe('Schau auf die Leinwand', 'Der Chef erklärt gerade seine Technik.');
  else if (a.sicht === 'zuschauer') el.innerHTML = kamHRuhe('Du bist kurz weg', 'In der nächsten Runde sitzt du wieder im Call, sobald der Host dich zurückholt.');
  else if (['an', 'begehung', 'stand'].includes(a.sicht) && a.ergebnis) el.innerHTML = kamHErgebnisHtml(a);
  else el.innerHTML = kamHBrettHtml(a) + `<div class="kh-unten" id="kam-unten"></div>`;
  kamHPlanZeigen();
  kamHKopfZeigen();
  kamHPassen();
}
/** Die Zettel sind Beiwerk, das Zimmer ist das Spiel: wird es eng, werden sie erst niedriger und fallen dann weg. Namen und
 *  Punkte stehen dann am Ding selbst und in der Zeile darunter. */
function kamHPassen(){
  const m = document.querySelector('.kh-mein'), l = document.querySelector('.kh-liste');
  if (!m || !l) return;
  const passt = () => l.getBoundingClientRect().bottom <= m.getBoundingClientRect().bottom + .5 && l.scrollHeight <= l.clientHeight + 1;
  l.classList.remove('flach', 'weg');
  if (!passt()) l.classList.add('eng', 'flach');
  if (!passt()) l.classList.add('weg');
}
window.addEventListener('resize', () => { if (screenActive('screen-kam')) kamHPassen(); });
function kamHRuhe(titel, text){ return `<div class="kh-ruhe"><div class="kh-decke"></div><h2>${titel}</h2><p>${text}</p></div>`; }
function kamHWahlHtml(a){
  const meiner = a.gewaehlt || kamHWunsch ? (kamHWunsch && !a.vergeben.includes(kamHWunsch) ? kamHWunsch : a.gewaehlt ? a.aermel : '') : '';
  return `<div class="kh-wahl"><h2>Dein Ärmel</h2><p>Man sieht von dir nur Hände. Daran erkennen die anderen später, wer es war.</p><div class="kh-aermel">${Object.keys(KAM_AERMEL).map(k => `<button data-aermel="${k}" aria-pressed="${k === meiner}"${a.vergeben.includes(k) ? ' disabled' : ''}><span>${kamHArm(k)}</span><b>${KAM_AERMEL[k].name}</b>${a.vergeben.includes(k) ? '<small>vergeben</small>' : ''}</button>`).join('')}</div></div>`;
}
let kamHWunsch = '';
/** Steht ein Ding auf dem Beistelltisch, rueckt es um dessen Hoehe nach oben. */
/** Lage eines Dings im Zimmerbild: Mitte der Unterkante, Breite, Hoehe */
function kamHOrt(o){ const k = o.kasten; return `left:${(o.x * 100).toFixed(1)}%;top:${(o.y * 100).toFixed(1)}%;width:${((k[2] - k[0]) * 100).toFixed(1)}%;height:${((k[3] - k[1]) * 100).toFixed(1)}%;z-index:${Math.max(1, Math.round((o.tief + 5) * 6))}`; }
/** Punktzahlen ueber allen Dingen: oben am Ding, wenn es hinten steht, sonst unten. Was sich ueberdeckt, rueckt nach oben oder unten weiter. */
function kamHZahlen(dinge, orte, weg){
  const da = [];
  return dinge.map(d => { const o = orte[d.nr], k = o.kasten, hinten = o.y < .79; return { d, x: Math.min(.93, Math.max(.07, o.x)), y: Math.min(.95, Math.max(.07, hinten ? k[1] + .03 : k[3] - .03)), r: hinten ? 1 : -1 }; }).sort((a, b) => a.y - b.y)
    .map(z => { for (let i = 0; i < 12; i++) { const q = da.find(q => Math.abs(q.x - z.x) < .125 && Math.abs(q.y - z.y) < .095); if (!q) break; z.y = q.y + (z.r > 0 ? .1 : -.1); if (z.y > .95 || z.y < .07) { z.r = -z.r; z.y = Math.min(.95, Math.max(.07, z.y)); z.x = Math.min(.93, Math.max(.07, z.x + (z.x < .5 ? .13 : -.13))); } } da.push(z); return `<b class="kh-zahl ${z.d.w < 0 ? 'minus' : 'plus'}${z.d.platz === weg ? ' geht' : ''}" data-zahl="${z.d.platz}" style="left:${(z.x * 100).toFixed(1)}%;top:${(z.y * 100).toFixed(1)}%">${kamZahl(z.d.w)}</b>`; }).join('');
}
function kamHEbene(zimmer, id, o){ return kamEbeneHtml(zimmer, id, o, '../') || kamHDingBild(id); }
/** Das eigene Zimmer und die Nachbarn in ihrer Lage. */
function kamHBrettHtml(a){
  const z = kamHZug && kamHZug.runde === a.round ? kamHZug : null, w = kamWert(a.dinge, a.kombi), frisst = new Set(w.gefressen);
  const nb = r => { const n = a.nachbarn[r]; if (!n) return ''; const quer = r === 'oben' || r === 'unten'; return `<button class="kh-nb ${r}" data-nb="${r}" aria-label="${kamHText(n.name)}, ${r}"><span class="kh-fern"><span class="kh-raum" style="${kamHZimmerStil(n.zimmer)}">${kamHFlecken(n)}</span></span><span class="kh-band">${kamHText(n.name)}</span>${n.offen && a.sicht === 'zug' ? `<span class="kh-offen">${quer ? 'Tür muss offen bleiben' : 'offen'}</span>` : ''}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${KAMH_PFEIL[r]}"/></svg></button>`; };
  const weg = z && z.art === 'schieben' ? z.platz : null;
  const orte = kamEinrichten(a.zimmer, a.dinge), raum = a.dinge.map(d => { const o = orte[d.nr]; return `<button class="kh-ding${d.platz === weg ? ' geht ' + z.richtung : ''}${kamHNeu.includes(d.nr) ? ' neu' : ''}" data-platz="${d.platz}" aria-label="${KAM_DINGE[d.id].name}, ${kamZahl(d.w)}" style="${kamHOrt(o)}">${kamHEbene(a.zimmer, d.id, o)}</button>`; }).join('') + kamHZahlen(a.dinge, orte, weg);
  const liste = a.dinge.map((d, i) => `<button class="kh-zettel${d.platz === weg ? ' geht' : ''}${kamHNeu.includes(d.nr) ? ' neu' : ''}${frisst.has(i) ? ' gefressen' : ''}" data-platz="${d.platz}"><span class="kh-klein">${kamHDingBild(d.id)}</span><span>${kamHName(d.id)}</span>${kamHZahl(d.w)}</button>`).join('');
  return `<div class="kh-brett">${KAMH_SEITEN.map(nb).join('')}
    <div class="kh-mein"><div class="kh-raum" style="${kamHZimmerStil(a.zimmer)}">${raum}${z && z.art === 'tuer' ? `<div class="kh-tuer"><span>Tür zu</span></div>` : ''}</div>
      <div class="kh-liste${a.dinge.length > 4 ? ' eng' : ''}">${liste || '<p>Dein Zimmer ist leer.</p>'}</div></div></div>`;
}
/** Unter dem Brett: was gleich passiert, und die Tasten. Je nach Schritt auch Regel oder Meldungen. */
function kamHPlanZeigen(){
  const a = kamHJetzt, el = kamHId('kam-unten');
  if (!a || !el) return;
  if (a.sicht === 'wusch') { el.innerHTML = `<ul class="kh-meldungen">${a.meldungen.slice(0, 5).map((m, i) => `<li class="${m.ton === 'gut' || m.ton === 'schlecht' ? m.ton : ''}" style="--i:${i}">${kamHText(m.text)}</li>`).join('')}</ul>`; return; }
  if (a.sicht === 'ansage' || a.sicht === 'sprung') { el.innerHTML = `<div class="kh-regel"><h2>${a.sicht === 'sprung' ? 'Neue Nachbarn' : kamHText(a.titel)}</h2><p>${a.sicht === 'sprung' ? 'Die Kacheln sind umgesprungen. Schau, wer jetzt neben dir sitzt.' : kamHText(a.text)}</p></div>`; return; }
  const z = kamHZug && kamHZug.runde === a.round ? kamHZug : null, n = z && z.richtung ? a.nachbarn[z.richtung] : null, d = z && z.art === 'schieben' ? a.dinge.find(x => x.platz === z.platz) : null, hand = kamHHand !== null ? a.dinge.find(x => x.platz === kamHHand) : null;
  let plan = '';
  if (kamHFehler) plan = 'Kam nicht an. Bitte noch einmal.';
  else if (hand) plan = `Wohin mit ${kamHDem(hand.id)}? Wischen oder Nachbarn antippen.`;
  else if (!z) plan = a.verpasst ? 'Letztes Mal kam nichts von dir. Ding wegwischen!' : a.klauen ? 'Ding wegwischen, oder beim Nachbarn klauen.' : 'Ding antippen und wegwischen.';
  else if (d && n) { const rest = a.dinge.filter(x => x !== d); plan = `${kamHText(KAM_DINGE[d.id].name)} geht zu <b>${kamHText(n.name)}</b>. Danach ${kamHZahl(kamWert(rest, a.kombi).wert)}`; }
  else if (z.art === 'klauen' && n) { const f = n.flecken.find(x => x.platz === z.platz); plan = `Du greifst dir bei <b>${kamHText(n.name)}</b> den Fleck in ${f ? KAM_SORTEN[f.sorte].name : 'der Ecke'}.`; }
  else if (z.art === 'tuer') plan = 'Du hältst die Tür zu.';
  else if (z.art === 'nichts') plan = 'Du hältst still.';
  else if (z.art === 'ruf') plan = 'Du rufst beim Gong „Kamera an!“';
  const an = art => !!z && z.art === art, taste = (art, text, kl, zu) => `<button class="kh-taste ${kl}" data-art="${art}" aria-pressed="${an(art)}"${zu ? ' disabled' : ''}>${text}</button>`;
  el.innerHTML = `<div class="kh-plan${z && !kamHFehler ? (kamHRaus ? ' raus' : ' unterwegs') : ''}${kamHFehler ? ' fehler' : ''}" aria-live="polite"><span>${plan}</span>${z ? '<button data-zurueck>Zurück</button>' : ''}</div>
    <div class="kh-tasten">${a.tuerFrei ? taste('tuer', 'Tür zuhalten', 'holz') : taste('tuer', 'Tür muss offen bleiben', 'holz', true)}${taste('nichts', 'Still halten', '')}${a.finale ? taste('ruf', a.ruf ? 'Kamera an!' : 'Kamera an! ab Gong 2', 'rot', !a.ruf) : ''}</div>`;
  kamHHandZeigen();
}
function kamHDem(id){ return kamMitDem(id); }
/** Was in der Hand ist, und wohin es kann. */
function kamHHandZeigen(){
  const w = kamHId('screen-kam');
  w.classList.toggle('hand', kamHHand !== null);
  w.querySelectorAll('[data-platz]').forEach(e => e.classList.toggle('dran', kamHHand !== null && Number(e.dataset.platz) === kamHHand));
}
function kamHErgebnisHtml(a){
  const e = a.ergebnis, zeile = (t, n) => n ? `<li><span>${t}</span>${kamHZahl(kamHNum(n))}</li>` : '', w = kamWert(a.dinge, a.kombi);
  const dinge = a.dinge.map((d, i) => `<li${w.gefressen.includes(i) ? ' class="gefressen"' : ''}><span>${KAM_DINGE[d.id].name}${w.gefressen.includes(i) ? ' <small>von der Ziege gefressen</small>' : ''}</span>${kamHZahl(d.w)}</li>`).join('') + (w.hof ? `<li class="hof"><span>Bio-Bauernhof</span>${kamHZahl(w.wert - a.dinge.reduce((s, d) => s + d.w, 0))}</li>` : '');
  const orte = kamEinrichten(a.zimmer, a.dinge), raum = `<div class="kh-raum gross" style="${kamHZimmerStil(a.zimmer)}">${a.dinge.map(d => `<span class="kh-ding" style="${kamHOrt(orte[d.nr])}">${kamHEbene(a.zimmer, d.id, orte[d.nr])}</span>`).join('')}</div>`;
  if (a.sicht === 'stand') return `<div class="kh-ergebnis stand"><h2>${a.platz ? `Du bist ${a.platz}.` : 'Zwischenstand'}</h2><div class="kh-summe"><span>Punkte</span><strong>${kamZahl(a.punkte).replace('+', '')}</strong></div><ul class="kh-posten"><li><span>Diese Runde</span>${kamHZahl(kamHNum(e.gesamt))}</li></ul><p>Gleich geht es weiter.</p></div>`;
  return `<div class="kh-ergebnis">${raum}<h2>${kamHNum(e.rang) === 1 ? 'Das schönste Zimmer!' : kamHNum(e.rang) === kamHNum(e.von) ? 'Das schlimmste Zimmer.' : `Platz ${kamHNum(e.rang)} von ${kamHNum(e.von)}`}</h2>
    <ul class="kh-posten">${dinge}${zeile('Tür und Finger', e.tuer)}${zeile('Schönstes Zimmer', e.best)}${zeile('Selbst gerufen', e.ruf)}</ul>${a.herkunft.length ? `<div class="kh-protokoll"><h3>Aufzeichnung</h3>${a.herkunft.map(t => `<p>${kamHText(t)}</p>`).join('')}</div>` : ''}</div>`;
}
/** Die gruene Anzeige: Runde, Uhr, „Wenn jetzt Kamera an". */
function kamHKopfZeigen(){
  const a = kamHJetzt, k = kamHK, call = a && ['ansage', 'zug', 'wusch', 'sprung'].includes(a.sicht), auf = a && a.ergebnis && a.sicht !== 'stand';
  const setz = (id, t) => { const e = kamHId(id); if (e && e.textContent !== t) e.textContent = t; };
  setz('kam-wo', a ? kamHTitelZeile(a) + (call && a.gong ? ` · Gong ${a.gong}` : '') : 'Konfi');
  const wert = !a ? null : call ? kamWert(a.dinge, a.kombi).wert : auf ? kamHNum(a.ergebnis.gesamt) : null;
  setz('kam-wenn', call ? 'Wenn jetzt Kamera an:' : auf ? 'Diese Runde:' : a && a.sicht === 'stand' ? '' : 'Bitte nicht auflegen');
  setz('kam-zahl', wert === null ? '' : kamZahl(wert));
  const w = kamHId('screen-kam');
  w.classList.toggle('schlecht', wert !== null && wert < 0);
  w.classList.toggle('chef', !!(k && k.warteraum) && !!call);
  setz('kam-chef', k && k.warteraum && call ? 'Der Chef ist im Warteraum' : a && a.meinung && call ? `${KAM_SORTEN[a.meinung].name} zählt andersherum` : '');
  kamHUhr();
}
let kamHSek = -2, kamHZu = false;
function kamHUhr(){
  if (!screenActive('screen-kam')) return;
  const a = kamHJetzt, zug = a && a.sicht === 'zug', halt = !!kamHK && kamHK.halt === true, rest = zug ? kamHRest() : -1, sek = halt ? -3 : rest < 0 ? (zug ? 0 : -1) : Math.ceil(rest);
  const el = kamHId('kam-uhr'), zu = zug && !halt && rest <= 0;
  if (sek !== kamHSek){
    kamHSek = sek;
    el.textContent = sek === -3 ? 'Halt' : sek < 0 ? '' : sek ? String(sek) : 'Gong';
    el.classList.toggle('knapp', sek >= 0 && sek <= 3);
    if (sek > 0 && sek <= 3 && !kamHZug && navigator.vibrate) navigator.vibrate(12);
  }
  // Der Gong ist gefallen: angefangenes Wischen zaehlt nicht mehr, der Host sammelt schon ein.
  if (zu !== kamHZu){ kamHZu = zu; kamHId('screen-kam').classList.toggle('zu', zu); if (zu) { kamHAbbruch(); if (kamHGuck) kamHGuckZu(); } }
}

/* ── Klauen: das Nachbarbild gross ─────────────────────────────────────── */

function kamHGuckAuf(r){
  const a = kamHJetzt, n = a && a.nachbarn[r];
  if (!n || !kamHOffen()) return;
  if (!a.klauen) { kamHHinweis('Klauen geht erst ab Runde 2.'); return; }
  kamHGuck = r;
  const z = kamHZug && kamHZug.art === 'klauen' && kamHZug.richtung === r ? kamHZug.platz : null, el = kamHId('kam-guck');
  el.innerHTML = `<div class="kh-kasten"><h2 id="kam-guck-h">Bei ${kamHText(n.name)}</h2><p>${n.flecken.length ? 'Welchen Fleck nimmst du?' : 'Hier ist nichts zu holen.'}${n.offen ? ' Die Tür war eben zu und muss jetzt offen bleiben.' : ''}</p>
    <div class="kh-fern gross"><span class="kh-raum" style="${kamHZimmerStil(n.zimmer)}"></span>${kamHFlecken(n, true, z)}</div><button class="kh-taste" data-guckzu>Doch nicht</button></div>`;
  el.hidden = false;
  el.dataset.von = r;
}
function kamHGuckZu(){ kamHGuck = ''; const el = kamHId('kam-guck'); el.hidden = true; el.innerHTML = ''; }
let kamHHinweisUhr = 0;
function kamHHinweis(t){ const e = document.querySelector('#kam-unten .kh-plan span'); if (!e) return; e.textContent = t; clearTimeout(kamHHinweisUhr); kamHHinweisUhr = setTimeout(kamHPlanZeigen, 1800); }

/* ── Wischen ───────────────────────────────────────────────────────────────
   Zeigerereignisse, damit Finger, Stift und Maus dasselbe tun. Das Ding folgt dem Finger als Kopie ueber allem; losgelassen
   zaehlt die Richtung, in die es am weitesten kam, und ein kurzer schneller Wisch genuegt. */
let kamHZieh = null;
function kamHAbbruch(){
  const d = kamHZieh; kamHZieh = null;
  if (d && d.geist) d.geist.remove();
  const w = kamHId('screen-kam');
  if (w) { w.classList.remove('zieht'); w.querySelectorAll('.kh-nb.ziel').forEach(e => e.classList.remove('ziel')); w.querySelectorAll('.fort').forEach(e => e.classList.remove('fort')); }
}
/** Wohin zeigt der Wisch? '' = noch nicht weit genug. */
function kamHRichtung(dx, dy, ab){ if (Math.max(Math.abs(dx), Math.abs(dy)) < ab) return ''; return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'rechts' : 'links') : dy > 0 ? 'unten' : 'oben'; }
function kamHGesten(){
  const w = kamHId('screen-kam');
  w.addEventListener('pointerdown', e => {
    const t = e.target.closest('[data-platz]');
    if (!t || kamHZieh || !kamHOffen() || e.isPrimary === false || (e.pointerType === 'mouse' && e.button !== 0)) return;
    kamHZieh = { platz: Number(t.dataset.platz), el: t, x: e.clientX, y: e.clientY, t: e.timeStamp, id: e.pointerId, geist: null, ziel: '' };
    try { t.setPointerCapture(e.pointerId); } catch { /* Zeiger schon weg */ }
  });
  w.addEventListener('pointermove', e => {
    const d = kamHZieh;
    if (!d || e.pointerId !== d.id) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (!d.geist){
      if (Math.hypot(dx, dy) < 7) return;
      const bild = w.querySelector(`.kh-mein .kh-ding[data-platz="${d.platz}"]`) || d.el, q = bild.getBoundingClientRect(), b = Math.max(q.width, 64), h = Math.max(q.height, 56), g = document.createElement('div');
      g.className = 'kh-geist'; g.innerHTML = kamHDingBild(kamHJetzt.dinge.find(x => x.platz === d.platz).id);
      g.style.cssText = `width:${b}px;height:${h}px;left:${d.x - b / 2}px;top:${d.y - h * .7}px`;
      w.appendChild(g); d.geist = g;
      w.classList.add('zieht'); w.querySelectorAll(`[data-platz="${d.platz}"]`).forEach(x => x.classList.add('fort'));
    }
    d.geist.style.transform = `translate3d(${dx}px,${dy}px,0) rotate(${Math.max(-9, Math.min(9, dx / 9))}deg)`;
    const r = kamHRichtung(dx, dy, 24), ziel = kamHJetzt.nachbarn[r] ? r : '';
    if (ziel !== d.ziel){ d.ziel = ziel; w.querySelectorAll('.kh-nb').forEach(x => x.classList.toggle('ziel', x.dataset.nb === ziel)); }
  });
  const ende = e => {
    const d = kamHZieh;
    if (!d || e.pointerId !== d.id) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y, zeit = Math.max(1, e.timeStamp - d.t), schnell = Math.hypot(dx, dy) / zeit > .45, r = kamHRichtung(dx, dy, schnell ? 18 : 42), geist = d.geist;
    if (e.type === 'pointercancel') { kamHAbbruch(); return; }
    if (!geist) {                                             // nur getippt: in die Hand nehmen oder wieder hinstellen
      kamHZieh = null;
      if (!kamHOffen()) return;
      kamHHand = kamHHand === d.platz ? null : d.platz;
      kamHPlanZeigen();
      return;
    }
    d.klick = true;
    if (!kamHOffen() || !r || !kamHJetzt.nachbarn[r]) {       // zu kurz, oder da sitzt keiner: zurueck an seinen Platz
      geist.classList.add('zurueck'); geist.style.transform = 'none';
      kamHZieh = null; setTimeout(() => { geist.remove(); if (!kamHZieh) kamHAbbruch(); }, 190);
      if (r && kamHOffen()) kamHHinweis({ oben: 'Über dir sitzt niemand.', unten: 'Unter dir sitzt niemand.', links: 'Links sitzt niemand.', rechts: 'Rechts sitzt niemand.' }[r]);
      return;
    }
    const ziel = w.querySelector(`.kh-nb.${r}`).getBoundingClientRect(), g = geist.getBoundingClientRect();
    geist.classList.add('fliegt');
    geist.style.transform = `translate3d(${dx + ziel.left + ziel.width / 2 - g.left - g.width / 2}px,${dy + ziel.top + ziel.height / 2 - g.top - g.height / 2}px,0) scale(.45)`;
    kamHZieh = null;
    setTimeout(() => geist.remove(), 200);
    w.classList.remove('zieht');
    kamHSetzen({ art: 'schieben', platz: d.platz, richtung: r });
  };
  w.addEventListener('pointerup', ende);
  w.addEventListener('pointercancel', ende);
  // Safari scrollt und zoomt sonst mit, sobald der Finger schraeg laeuft.
  w.addEventListener('touchmove', e => { if (kamHZieh) e.preventDefault(); }, { passive: false });
  w.addEventListener('click', e => {
    const t = e.target.closest('button');
    if (!t || t.disabled) return;
    const a = kamHJetzt;
    if (t.dataset.aermel) { kamHWunsch = t.dataset.aermel; kamHSchicken({ runde: a.round, aermel: kamHWunsch }); kamHZeigen(); return; }
    if ('guckzu' in t.dataset) { kamHGuckZu(); return; }
    if (t.dataset.fleck) { const r = kamHGuck; kamHGuckZu(); kamHSetzen({ art: 'klauen', platz: Number(t.dataset.fleck), richtung: r }); return; }
    if ('zurueck' in t.dataset) { kamHSetzen(null); return; }
    if (t.dataset.art) { kamHSetzen(kamHZug && kamHZug.art === t.dataset.art ? null : { art: t.dataset.art }); return; }
    if (t.dataset.nb) { if (kamHHand !== null && kamHOffen()) kamHSetzen({ art: 'schieben', platz: kamHHand, richtung: t.dataset.nb }); else kamHGuckAuf(t.dataset.nb); return; }
    // Mit Tastatur oder Vorlesehilfe kommt kein Zeigerereignis: dann nimmt der Klick das Ding in die Hand.
    if (t.dataset.platz && e.detail === 0 && kamHOffen()) { kamHHand = kamHHand === Number(t.dataset.platz) ? null : Number(t.dataset.platz); kamHPlanZeigen(); }
  });
}
