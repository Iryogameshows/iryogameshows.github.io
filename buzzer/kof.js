/* ═══ NICHT MEIN KOFFER! AUF DEM HANDY ══════════════════════════════════════
   Packen, unterschieben, durchleuchten, abstimmen, zugreifen. Eigenes Script, weil das Ziehen und
   Zeichnen mehr ist als ein paar Knoepfe. Laeuft nach dem Hauptscript von buzzer/index.html und
   benutzt dessen Namen (acc, ref, refreshRoot, showScreen, markActive, juryVersatz ...).

   buzzer/kof/kopf sagt allen, was laeuft; was DIESES Handy tun soll, steht nur unter
   auftrag/<konto>. Beide kommen in beliebiger Reihenfolge an: gezeigt wird ein Auftrag nur, wenn
   seine round die des Kopfs ist. Der eigene Stand (kofS) liegt zusaetzlich im sessionStorage, ein
   Neuladen mitten im Packen kostet nichts.

   Warum so:
   - Gezogen wird mit Zeigerereignissen auf der ganzen Flaeche, nicht mit HTML-Drag-and-drop: das gibt
     es auf dem iPhone fuer eigene Elemente nicht brauchbar.
   - Im Koffer zeichnet KofRoentgen bei jedem Bild neu (gemessen unter 1 ms mit Grafikkarte). So sieht
     man beim Durchleuchten schon waehrend des Schiebens, was sich ueberdeckt.
   - Ausserhalb des Koffers haengt das Ding als <img> am Finger, dort gibt es keinen Canvas.
   ════════════════════════════════════════════════════════════════════════ */
'use strict';
KofRoentgen.pfad = '../';
const kofEl = id => document.getElementById(id);
const kofNr = v => Number(v) || 0, kofStr = v => (typeof v === 'string' || typeof v === 'number') ? String(v) : '';
const kofLeer = () => ({ dinge: [], text: '', schritt: 0, ding: null, tipp: null, wer: '', stimme: '', griff: -1, fertig: false, raus: true });
let kofK = null, kofA = null, kofS = kofLeer(), kofRunde = 0, kofKonto = '', kofAuftragRef = null, kofAntwortRef = null, kofTakt = null;
let kofGebaut = '', kofSicht = '', kofWahl = '', kofRoentgenAn = false, kofZug = null, kofZeitRaus = 0, kofBildFrei = 0, kofMeldungBis = 0, kofLetzterTipp = null, kofBildAb = 0;
let kofZoom = { m: 1, x: 0, y: 0 };

function kofMit(){ return !!(acc && kofK && juryListe(kofK.wer).includes(acc.key)); }
function kofDran(){ return kofMit() && !!kofK.active; }
function kofZu(){ return !!kofK && kofK.zu === true; }

ref.child('kof/kopf').on('value', s => {
  const k = s.val();
  kofK = (k && typeof k === 'object') ? k : null;
  if (kofK && kofK.active) markActive();
  kofHoeren();
  refreshRoot();
});
/** Auf den eigenen Auftrag hoeren, solange ich mitspiele, und je round neu anfangen. */
function kofHoeren(){
  const key = kofMit() ? acc.key : '';
  if (key !== kofKonto){
    [kofAuftragRef, kofAntwortRef].forEach(r => { if (r) r.off(); });
    clearTimeout(kofTakt); kofTakt = null;
    kofAuftragRef = kofAntwortRef = null; kofA = null; kofRunde = 0; kofKonto = key; kofS = kofLeer(); kofGebaut = '';
    if (key){
      kofAuftragRef = ref.child('kof/auftrag/' + key);
      kofAuftragRef.on('value', s => { if (kofKonto !== key) return; kofA = s.val(); refreshRoot(); });
      kofVorladen();
    }
  }
  const r = key ? kofNr(kofK.round) : 0;
  if (r && r !== kofRunde) kofRundeNeu(r);
}
/** Alle kleinen Bilder nacheinander, damit im Roentgen nichts nachlaedt: rund 1,5 MB, die Dichten zuerst. */
let kofGeladen = false;
async function kofVorladen(){
  if (kofGeladen) return;
  kofGeladen = true;
  const ids = Object.keys(kofDinge());
  for (const nur of ['d', 'f']) for (let i = 0; i < ids.length; i += 4) await KofRoentgen.laden(ids.slice(i, i + 4), { klein: true, nur });
}
function kofRundeNeu(r){
  clearTimeout(kofTakt); kofTakt = null;
  kofZug = null; kofGeist(null); kofWahl = ''; kofRoentgenAn = false; kofZoom = { m: 1, x: 0, y: 0 }; kofBildAb = 0;
  kofRunde = r; kofS = kofLaden(r) || kofLeer(); kofGebaut = '';
  if (kofAntwortRef) kofAntwortRef.off();
  kofAntwortRef = ref.child('kof/answers/' + acc.key);
  let erste = true;
  kofAntwortRef.on('value', s => {
    if (kofRunde !== r) return;
    const e = s.val(), gilt = !!e && typeof e === 'object' && kofNr(e.runde) === r;
    // Der eigene Stand ist neuer als das Echo: uebernommen wird nur, was hier fehlt (Neuladen in einem neuen Tab).
    if (erste && gilt && !kofHatWas()){
      kofS.dinge = kofLagen(e.dinge); kofS.text = kofStr(e.erklaerung); kofS.ding = kofLagen([e.ding])[0] || null; kofS.tipp = kofTippAus(e.tipp); kofS.wer = kofStr(e.wer); kofS.stimme = kofStr(e.stimme);
      kofS.griff = Number.isInteger(e.griff) ? e.griff : -1; kofS.fertig = e.fertig === true; kofS.schritt = kofS.fertig ? 1 : 0;
      kofSichern(); kofGebaut = ''; refreshRoot();
    }
    if (erste){ erste = false; if (!kofS.raus && kofHatWas()) kofSchreiben(); }
  });
}
function kofHatWas(){ return !!(kofS.dinge.length || kofS.text || kofS.ding || kofS.tipp || kofS.wer || kofS.stimme || kofS.griff >= 0); }
/** Lagen von irgendwoher, geprueft. */
function kofLagen(l){ return juryListe(l).filter(d => d && kofDinge()[d.id] && [d.x, d.y].every(Number.isFinite)).map((d, i) => kofKlemme({ id: d.id, x: d.x, y: d.y, dreh: kofNr(d.dreh), ebene: kofNr(d.ebene) || i + 1 })); }
function kofTippAus(t){ return !t || typeof t !== 'object' ? null : t.durch === true ? { durch: true } : [t.x, t.y].every(Number.isFinite) ? { x: t.x, y: t.y } : null; }
function kofSichern(){ try { sessionStorage.setItem('kofEntwurf', JSON.stringify({ r: kofRunde, k: kofKonto, s: kofS })); } catch { /* privater Modus */ } }
function kofLaden(r){
  try {
    const d = JSON.parse(sessionStorage.getItem('kofEntwurf'));
    if (!d || d.r !== r || d.k !== acc.key || !d.s) return null;
    return { ...kofLeer(), dinge: kofLagen(d.s.dinge), text: kofStr(d.s.text).slice(0, 60), schritt: d.s.schritt === 1 ? 1 : 0, ding: kofLagen([d.s.ding])[0] || null, tipp: kofTippAus(d.s.tipp), wer: kofStr(d.s.wer), stimme: kofStr(d.s.stimme), griff: Number.isInteger(d.s.griff) ? d.s.griff : -1, fertig: d.s.fertig === true, raus: d.s.raus !== false };
  } catch { return null; }
}
/** Der Auftrag dieser round, geprueft und mit Rueckfallwerten, oder null. */
function kofAuftrag(){
  const a = kofA;
  if (!a || typeof a !== 'object' || !kofK || !kofNr(a.round) || kofNr(a.round) !== kofNr(kofK.round)) return null;
  const mensch = p => { const o = (p && typeof p === 'object') ? p : {}; return { uid: kofStr(o.uid), name: kofStr(o.name).trim().slice(0, 40) || 'Jemand', koffer: Math.max(0, Math.min(10, kofNr(o.koffer))) }; };
  const waren = l => juryListe(l).filter(x => x && kofDinge()[x.id]).slice(0, 12).map(x => ({ id: x.id, wert: kofNr(x.wert) }));
  const e = a.ergebnis && typeof a.ergebnis === 'object' ? a.ergebnis : null, ich = a.ich || {};
  return { ...a, art: kofStr(a.art), was: kofStr(a.was), zahl: Math.max(1, Math.min(12, kofNr(a.zahl) || 1)), angebot: waren(a.angebot), dinge: kofLagen(a.dinge), wem: mensch(a.wem), erklaerung: kofStr(a.erklaerung), vorgabe: kofStr(a.vorgabe),
    leute: juryListe(a.leute).map(mensch), verbote: juryListe(a.verbote).filter(v => v && typeof v === 'object').map(v => ({ id: kofStr(v.id), text: kofStr(v.text), trifft: juryListe(v.trifft).map(kofNr) })), koffer: juryListe(a.koffer).map(k => ({ dinge: kofLagen(k && k.dinge) })),
    raus: juryListe(a.raus).map(kofNr), mit: juryListe(a.mit).map(kofStr), frei: juryListe(a.frei).map(kofNr), ich: { koffer: Math.max(0, Math.min(9, kofNr(ich.koffer))), punkte: kofNr(ich.punkte), platz: kofNr(ich.platz), leute: kofNr(ich.leute) },
    ergebnis: e ? { gut: e.gut === true, plus: kofNr(e.plus), titel: kofStr(e.titel), text: kofStr(e.text), verboten: juryListe(e.verboten).map(kofNr), tipps: juryListe(e.tipps).filter(t => t && [t.x, t.y].every(Number.isFinite)) } : null };
}

/* ── Zeit und Schreiben an den Host ── */
/** Restsekunden, -1 ohne Uhr. */
function kofRest(){
  const z = kofDran() && kofK.zeit;
  if (!z || !(Number(z.start) > 0) || !(Number(z.dauer) > 0)) return -1;
  return Math.max(0, Math.min(Number(z.dauer), Math.ceil((Number(z.start) + z.dauer * 1000 - Date.now() - juryVersatz) / 1000)));
}
function kofUhr(){
  const el = kofEl('kof-zeit');
  if (!el || !kofDran()) return;
  const rest = kofRest(), t = kofK.steht ? 'Pause' : rest < 0 ? '' : Math.floor(rest / 60) + ':' + String(rest % 60).padStart(2, '0');
  if (el.textContent !== t) el.textContent = t;
  el.classList.toggle('knapp', rest >= 0 && rest <= 5);
  // Bei null geht der letzte Stand sofort raus, der Host sammelt kurz danach ein.
  if (rest === 0 && kofZeitRaus !== kofK.zeit.start){ kofZeitRaus = kofK.zeit.start; if (!kofS.fertig && kofHatWas()) kofSchreiben(); }
}
setInterval(kofUhr, 250);
function kofGeaendert(){
  kofS.raus = false;
  kofSichern();
  if (!kofTakt) kofTakt = setTimeout(() => { kofTakt = null; if (kofDran()) kofSchreiben(); }, 600);
}
function kofSchreiben(){
  clearTimeout(kofTakt); kofTakt = null;
  const r = kofRunde, a = kofAuftrag(), art = a ? a.art : '';
  if (!r || !kofKonto || !art || kofZu()) return;
  const lage = l => ({ id: l.id, x: l.x, y: l.y, dreh: l.dreh, ebene: l.ebene }), e = { runde: r, fertig: kofS.fertig };
  if (art === 'packen') { e.dinge = [...kofS.dinge].sort((p, q) => p.ebene - q.ebene).map(lage); if (kofS.text.trim()) e.erklaerung = kofS.text; }
  if (art === 'unter' && kofS.ding) e.ding = lage(kofS.ding);
  if (art === 'roentgen' && kofS.tipp) e.tipp = kofS.tipp;
  if (art === 'wer' && kofS.wer) e.wer = kofS.wer;
  if (art === 'debatte' && kofS.stimme) e.stimme = kofS.stimme;
  if (art === 'griff' && kofS.griff >= 0) e.griff = kofS.griff;
  const stand = kofSchreiben.zuletzt = JSON.stringify(e);
  ref.child('kof/answers/' + kofKonto).set(e).then(() => { if (kofRunde === r && kofSchreiben.zuletzt === stand && !kofTakt) { kofS.raus = true; kofSichern(); } })
    .catch(() => { if (kofRunde !== r) return; kofS.fertig = false; kofMelden('Kam nicht an. Drück noch einmal.'); kofSichern(); refreshRoot(); });
}
function kofSofort(){ if (kofTakt && kofDran()) kofSchreiben(); }
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') kofSofort(); });
window.addEventListener('pagehide', kofSofort);
/** Fertig oder doch nicht. */
function kofAbgeben(ja){
  kofS.fertig = ja; kofS.raus = false; kofSichern(); kofSchreiben();
  if (ja && navigator.vibrate) navigator.vibrate(35);
  kofGebaut = ''; refreshRoot();
}

/* ── Bausteine ── */
const kofEsc = juryEsc;
const KOF_BILD = {
  links: '<path d="M8 4 3 9l5 5"/><path d="M4 9h9a7 7 0 1 1-6.4 9.8"/>', rechts: '<path d="m16 4 5 5-5 5"/><path d="M20 9h-9a7 7 0 1 0 6.4 9.8"/>',
  vorn: '<rect x="3" y="3" width="12" height="12" fill="currentColor"/><path d="M19 9v12H9" />', hinten: '<rect x="9" y="9" width="12" height="12"/><path d="M15 5V3H3v12h2" /><rect x="3" y="3" width="8" height="8" fill="currentColor" stroke="none" opacity=".35"/>',
  raus: '<path d="M4 13v7h16v-7"/><path d="M12 15V3m-5 5 5-5 5 5"/>', auge: '<circle cx="12" cy="12" r="2.4" fill="currentColor" stroke="none"/><path d="M12 8.4 8.6 2.6A10.8 10.8 0 0 1 15.4 2.6zM8.9 13.8 2.2 13.8A10.8 10.8 0 0 0 5.6 19.6zM15.1 13.8l6.7 0a10.8 10.8 0 0 1-3.4 5.8z" fill="currentColor" stroke="none"/>',
  zurueck: '<path d="m15 4-8 8 8 8"/>', vor: '<path d="m9 4 8 8-8 8"/>', lupe: '<circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6M7 10h6M10 7v6"/>',
};
const kofIkone = n => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${KOF_BILD[n]}</svg>`;
const kofOrte = () => window.KOFFER_ORTE || { koffer: [] };
/** Ein stehender Koffer mit Namensschild, so breit wie sein Kasten. */
function kofKoffer(art, name){
  const k = kofOrte().koffer[art];
  if (!k) return `<div class="kof-steht"><b>${kofEsc(name)}</b></div>`;
  const a = k.anhaenger, hoch = k.h / k.b * 100, schrift = a ? Math.min(a.h * hoch * .62, a.b * 162 / Math.max(3, name.length)) : 0;
  return `<div class="kof-steht" style="aspect-ratio:${k.b}/${k.h};--v:${(k.b / k.h).toFixed(3)}"><img src="../vendor/koffer/halle/${kofEsc(k.datei)}" alt="" draggable="false">${a && name ? `<b style="left:${a.x * 100}%;top:${a.y * 100}%;width:${a.b * 100}%;height:${a.h * 100}%;rotate:${a.dreh}deg;color:${a.farbe};font:${schrift.toFixed(1)}cqw/1 '${a.schrift}',cursive">${kofEsc(name)}</b>` : ''}</div>`;
}
/** Das gelbe Schild oben: was gilt, wie lange noch. */
const kofSchild = (klein, gross) => `<div class="kof-schild"><div>${klein ? `<span>${kofEsc(klein)}</span>` : ''}<h2>${kofEsc(gross)}</h2></div><time id="kof-zeit" role="timer" aria-label="Restzeit"></time></div>`;
const kofVerbot = () => kofK && kofK.vorschrift ? kofStr(kofK.vorschrift.text) : '';
/** Ein Koffer von oben, gezeichnet in einen Canvas. Umrisse und Abdruecke liegen als SVG darueber. */
const kofFlaeche = (extra = '') => `<div class="kof-flaeche" id="kof-flaeche"><div id="kof-blatt"><canvas id="kof-canvas"></canvas><svg id="kof-marken" viewBox="-8 -9 117 82" aria-hidden="true"></svg><div id="kof-finger"></div></div>${extra}</div>`;
const kofMini = (i, klasse = '') => `<canvas class="kof-mini ${klasse}" data-mini="${i}" width="234" height="164"></canvas>`;
const kofPolygon = (l, klasse) => `<polygon class="${klasse}" points="${kofUmriss(l).map(p => p.map(z => z.toFixed(1)).join()).join(' ')}"/>`;
const kofVorzeichen = n => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n);
function kofMelden(t){ const el = kofEl('kof-meldung'); kofMeldungBis = Date.now() + 2600; if (el) { el.textContent = t; replay(el, 'neu'); } setTimeout(() => { if (Date.now() >= kofMeldungBis) kofStand(); }, 2700); }

/* ── Welcher Bildschirm? ── */
function kofWelche(a){
  if (!a) return 'warten';
  if (a.art === 'packen') return kofS.fertig ? 'zu' : kofS.schritt && a.erklaeren ? 'zettel' : 'packen';
  if (a.art === 'unter') return kofS.fertig ? 'schau' : 'unter';
  if (a.art === 'roentgen') return a.ergebnis ? 'ergebnis' : a.rolle === 'besitzer' ? 'besitzer' : 'roentgen';
  if (a.art === 'wer') return a.ergebnis ? 'schau' : a.leute.length ? 'wer' : 'schau';
  return ['debatte', 'griff'].includes(a.art) ? a.art : 'schau';
}
function showKof(){
  if (!screenActive('screen-kof')){ showScreen('screen-kof'); kofGebaut = ''; }
  kofHoeren();
  const a = kofAuftrag(), sicht = kofWelche(a);
  /* Neu gebaut wird nur, wenn sich wirklich etwas aendert: refreshRoot kommt bei jeder Presence-Meldung, und ein Neubau
     risse einem das Ding aus der Hand. */
  const sig = JSON.stringify([kofRunde, sicht, a, kofVerbot(), kofK.steht]);
  if (sig !== kofGebaut){
    if (kofSicht !== sicht || !kofGebaut) kofBildAb = sicht === 'ergebnis' ? Date.now() : 0;
    kofGebaut = sig; kofSicht = sicht;
    const s = kofEl('screen-kof');
    s.className = 'screen active s-' + sicht + (sicht === 'schau' || sicht === 'zu' || sicht === 'warten' ? ' halle' : ' tisch') + (a && a.was ? ' w-' + a.was : '');
    const text = document.activeElement && document.activeElement.id === 'kof-text';
    s.innerHTML = kofHtml(a, sicht);
    if (text && kofEl('kof-text')) kofEl('kof-text').focus();
    kofMinis(a);
    kofBildFrei++;
  }
  kofStand(a); kofUhr(); kofZeichnen();
}
/** Kleine Kofferbilder zeichnen, sobald ihre Dinge geladen sind. */
function kofMinis(a){
  document.querySelectorAll('#screen-kof [data-mini]').forEach(c => {
    const i = Number(c.dataset.mini), dinge = i < 0 ? a.dinge : a.koffer[i].dinge, modus = c.dataset.modus || 'roentgen', los = () => { if (c.isConnected) KofRoentgen.zeichne(c, dinge, { klein: true, modus }); };
    KofRoentgen.laden(dinge.map(d => d.id), { klein: true, nur: modus === 'echt' ? 'f' : 'd' }).then(los);
  });
}

const KOF_AUSREDEN = ['Sag: „Das ist der Griff vom Föhn.“', 'Sag: „Mein Arzt weiß Bescheid.“', 'Zeig auf irgendwas Rundes und werde nervös.', 'Sag: „Das? Das ist ein Schuhlöffel.“', 'Gähn. Schau auf die Uhr. Gähn noch mal.', 'Sag: „Den hab ich so gekauft.“', 'Beschuldige jemanden, der gerade trinkt.', 'Sag: „Das bewegt sich nur wegen der Straße.“'];

function kofHtml(a, sicht){
  const v = kofVerbot();
  if (sicht === 'warten') return kofSchild('', 'Bitte warten') + '<div class="kof-mitte"><p class="kof-gross">Gleich geht es weiter.</p></div>';
  if (sicht === 'packen' || sicht === 'unter'){
    const unter = sicht === 'unter', n = a.angebot.length;
    return (unter ? kofSchild('Verboten: ' + v, 'Koffer von ' + a.wem.name) : v ? kofSchild('Heute verboten', v) : kofSchild('Finale', `Pack ${a.zahl} Dinge`))
      + kofFlaeche() + `<div class="kof-tasten" role="toolbar" aria-label="Ausgewähltes Ding">
        <button data-tun="links" aria-label="Nach links drehen">${kofIkone('links')}</button><button data-tun="rechts" aria-label="Nach rechts drehen">${kofIkone('rechts')}</button>
        ${unter ? '' : `<button data-tun="ebene" aria-label="Nach vorn oder hinten">${kofIkone('vorn')}</button>`}<button data-tun="raus" aria-label="Wieder herausnehmen">${kofIkone('raus')}</button>
        <button class="kof-strahl" id="kof-strahl" aria-label="Röntgenbild, gedrückt halten">${kofIkone('auge')}<span>Röntgen</span></button></div>
      <div class="kof-meldung" id="kof-meldung" aria-live="polite"></div>
      <div class="kof-wanne" style="--n:${n > 10 ? 6 : 5}">${a.angebot.map(x => `<button data-ding="${x.id}" aria-label="${kofEsc(kofDinge()[x.id].name)}${x.wert ? ', verboten, bringt bis ' + x.wert : ''}"><img src="${KofRoentgen.adresse(x.id, 'f', true)}" alt="" draggable="false" style="--v:${(kofDinge()[x.id].b / kofDinge()[x.id].h).toFixed(3)}">${x.wert ? `<i>${x.wert}</i>` : ''}</button>`).join('')}</div>
      <button class="kof-hebel" id="kof-knopf"></button>`;
  }
  if (sicht === 'zettel') return kofSchild('', 'Zollerklärung') + `<div class="kof-anhaenger"><label for="kof-text">Inhalt laut ${kofEsc(acc.name)}</label><textarea id="kof-text" rows="2" maxlength="60" enterkeyhint="done" autocomplete="off" placeholder="${kofEsc(a.vorgabe)}">${kofEsc(kofS.text)}</textarea><small>Schreib, was du willst. Lass es leer, dann steht da das Graue.</small></div>
      <button class="kof-hebel" id="kof-knopf">Koffer aufs Band</button><button class="kof-neben" data-tun="oeffnen">Noch mal aufmachen</button><div class="kof-mitte klein">${kofKoffer(a.ich.koffer, acc.name)}</div>`;
  if (sicht === 'zu') return kofSchild(v ? 'Heute verboten: ' + v : 'Finale', 'Dein Koffer ist zu') + `<div class="kof-mitte">${kofKoffer(a.ich.koffer, acc.name)}<p>${a.erklaeren ? `„${kofEsc(kofS.text.trim() || a.vorgabe)}“` : 'Merk dir gut, was drin ist.'}</p></div><button class="kof-neben" data-tun="oeffnen">Doch noch mal aufmachen</button>`;
  if (sicht === 'roentgen' || sicht === 'besitzer'){
    const mein = sicht === 'besitzer';
    return kofSchild(mein ? 'Verboten: ' + v : 'Was ist hier verboten?', mein ? 'Dein Koffer!' : v) + kofFlaeche(`<button class="kof-lupe" data-tun="lupe" aria-label="Vergrößern">${kofIkone('lupe')}</button>`)
      + `<div class="kof-zeile"><b>${mein ? 'Du sagst:' : kofEsc(a.wem.name) + ':'}</b> „${kofEsc(a.erklaerung)}“</div>`
      + (mein ? `<div class="kof-anhaenger rat"><h3>Red dich raus!</h3><p>${kofK.art === 2 ? 'Eins davon hast du nicht gepackt. Lass dir nichts anmerken: Du verdienst an jedem, der sich irrt.' : kofEsc(KOF_AUSREDEN[kofRunde % KOF_AUSREDEN.length])}</p></div>`
        : `<div class="kof-wahl"><button class="durch" data-tun="durch"><b>Durchwinken</b><span>alles harmlos</span></button><button class="alarm" data-tun="alarm"><b>Alarm!</b><span id="kof-alarm"></span></button></div><p class="kof-klein" id="kof-klein"></p>`);
  }
  if (sicht === 'ergebnis'){
    const e = a.ergebnis;
    return kofSchild('Koffer von ' + a.wem.name, e.verboten.length ? kofDinge()[a.dinge[e.verboten[0]].id].name + ', verboten' : 'Alles erlaubt') + kofFlaeche() + kofUrteil(e) + `<div class="kof-mitte klein">${kofKoffer(a.wem.koffer, a.wem.name)}</div>`;
  }
  if (sicht === 'wer') return kofSchild(kofDinge()[(a.dinge[a.fremd] || {}).id] ? kofDinge()[a.dinge[a.fremd].id].name + ', nicht von dir' : '', 'Wer war das?') + `<div class="kof-leute">${a.leute.map(p => `<button data-wer="${kofEsc(p.uid)}">${kofKoffer(p.koffer, '')}<b>${kofEsc(p.name)}</b></button>`).join('')}</div>`;
  if (sicht === 'debatte') return kofSchild(`Verbot ${kofNr(a.runde)} von 3`, 'Was fliegt raus?') + kofFlaeche() + `<div class="kof-verbote">${a.verbote.map(x => `<button data-stimme="${kofEsc(x.id)}"><b>${kofEsc(x.text)}</b><span>${x.trifft.length ? `kostet dich ${x.trifft.length}` : 'dir egal'}</span></button>`).join('')}</div><p class="kof-klein" id="kof-klein"></p>`;
  if (sicht === 'griff') return kofSchild('Alle sehen gleich aus', 'Greif zu!') + `<div class="kof-gross-bild" id="kof-vorschau"></div><div class="kof-ausgabe">${a.koffer.map((k, i) => `<button data-griff="${i}" aria-label="Koffer ${i + 1}, ${k.dinge.length} Dinge">${kofMini(i)}<b>${i + 1}</b></button>`).join('')}</div><button class="kof-hebel" id="kof-knopf"></button>`;
  return kofSchauHtml(a);
}
const kofUrteil = e => `<div class="kof-urteil ${e.gut ? 'gut' : 'schlecht'}"><strong>${kofEsc(e.titel)}</strong>${e.plus ? `<b>${kofVorzeichen(e.plus)}</b>` : ''}<p>${kofEsc(e.text)}</p></div>`;
/** Nichts zu tun: ein Stueck Flughafen in der Hand. */
function kofSchauHtml(a){
  const ich = kofKoffer(a.ich.koffer, acc.name), punkte = `<p class="kof-punkte"><b>${a.ich.punkte}</b> Punkte${a.ich.platz ? `, Platz ${a.ich.platz} von ${a.ich.leute}` : ''}</p>`;
  if (a.was === 'anhaenger') return kofSchild('Willkommen am Flughafen', 'Such dir einen Koffer aus') + `<div class="kof-mitte">${ich}</div><div class="kof-blaettern"><button data-koffer="-1" aria-label="Voriger Koffer">${kofIkone('zurueck')}</button><span>${a.frei.length ? 'Tauschen' : 'Alle vergeben'}</span><button data-koffer="1" aria-label="Nächster Koffer">${kofIkone('vor')}</button></div>`;
  if (a.was === 'vorschrift') return kofSchild('Ab sofort verboten', kofVerbot()) + `<div class="kof-mitte">${ich}<p>${kofK.art === 2 ? 'Pack harmlos. Den Rest erledigen deine Freunde.' : 'Einpacken geht trotzdem. Je größer, desto mehr Punkte.'}</p></div>`;
  if (a.art === 'unter') return kofSchild('Verboten: ' + kofVerbot(), 'Drin ist drin') + `<div class="kof-mitte">${kofKoffer(a.wem.koffer, a.wem.name)}<p>${kofEsc(a.wem.name)} weiß von nichts. Pokerface.</p></div><button class="kof-neben" data-tun="oeffnen">Doch etwas anderes</button>`;
  if (a.was === 'rollt') return kofSchild(`Koffer ${kofNr(a.nr)} von ${kofNr(a.von)}`, a.rolle === 'besitzer' ? 'Dein Koffer kommt!' : 'Koffer von ' + a.wem.name) + `<div class="kof-mitte">${kofKoffer(a.wem.koffer, a.wem.name)}<p>„${kofEsc(a.erklaerung)}“</p></div>`;
  if (a.art === 'wer') return kofSchild('Koffer von ' + a.wem.name, a.ergebnis ? 'Die Auflösung' : 'Wer war das?') + (a.ergebnis ? kofUrteil(a.ergebnis) : '') + `<div class="kof-mitte${a.ergebnis ? ' klein' : ''}">${kofKoffer(a.wem.koffer, a.wem.name)}${a.ergebnis ? '' : `<p>${kofEsc(a.wem.name)} überlegt. ${a.rolle === 'unter' ? 'Schau unschuldig.' : 'Schau verdächtig, das hilft niemandem.'}</p>`}</div>`;
  if (a.was === 'stand') return kofSchild('Punktestand', a.ich.platz === 1 ? 'Du liegst vorn' : `Platz ${a.ich.platz}`) + `<div class="kof-mitte">${ich}<p class="kof-punkte"><b>${a.ich.punkte}</b> Punkte${kofNr(a.plus) ? `, ${kofVorzeichen(kofNr(a.plus))} in dieser Runde` : ''}</p></div>`;
  if (a.was === 'erklaerung') return kofSchild('Letzter Aufruf', 'Das Finale') + `<div class="kof-anhaenger lang"><p>Pack <b>sechs Dinge</b>. Jedes, das ankommt, bringt <b>150</b>.</p><p>Dreimal stimmt ihr ab, was verboten wird. Es fliegt aus <b>allen</b> Koffern.</p><p>Redet miteinander. Oder lügt.</p></div><div class="kof-mitte klein">${ich}</div>`;
  if (a.was === 'schredder' || a.was === 'letzte'){
    const n = a.dinge.length - a.raus.length, letzte = a.was === 'letzte';
    return kofSchild(letzte ? 'Die letzte Vorschrift' : 'Ab sofort verboten', kofStr(a.verbot)) + kofFlaeche() + `<div class="kof-urteil ${letzte ? (kofNr(a.plus) ? 'gut' : 'schlecht') : a.raus.length ? 'schlecht' : 'gut'}"><strong>${a.raus.length ? `${a.raus.length} ${a.raus.length === 1 ? 'Ding' : 'Dinge'} weg` : 'Nichts verloren'}</strong>${letzte ? `<b>${kofVorzeichen(kofNr(a.plus)) || '0'}</b>` : ''}<p>${letzte ? `${n} ${n === 1 ? 'Ding ist' : 'Dinge sind'} angekommen${a.mit.length ? `, geteilt mit ${kofEsc(a.mit.join(' und '))}` : ''}.` : `${n} ${n === 1 ? 'ist' : 'sind'} noch drin.`}</p></div>`;
  }
  if (a.was === 'griffauf') return kofSchild('Gepäckausgabe', a.eigen ? 'Dein eigener!' : 'Koffer von ' + a.wem.name) + `<div class="kof-mitte">${kofKoffer(a.wem.koffer, a.wem.name)}<p>${a.mit.length ? `${kofEsc(a.mit.join(' und '))} ${a.mit.length > 1 ? 'haben' : 'hat'} auch zugegriffen. Er reißt auf, ihr teilt.` : a.eigen ? 'Wenigstens weißt du, was drin ist.' : 'Den hat sonst keiner gewollt.'}</p></div>`;
  if (a.was === 'ende') return kofSchild('Der Flughafen schließt', a.ich.platz === 1 ? 'Du hast gewonnen!' : `Platz ${a.ich.platz} von ${a.ich.leute}`) + `<div class="kof-mitte">${ich}${punkte}</div>`;
  return kofSchild('', 'Schau nach vorn') + `<div class="kof-mitte">${ich}${punkte}</div>`;
}

/* ── Zeichnen ── */
/** Was liegt gerade in dem Koffer, den ich sehe? Beim Unterschieben kommt das eigene Ding obendrauf. */
function kofInhalt(a){ return kofSicht === 'packen' ? kofS.dinge : kofSicht === 'unter' ? a.dinge.concat(kofS.ding ? [{ ...kofS.ding, ebene: 99 }] : []) : a.dinge; }
let kofBildLaeuft = 0;
function kofZeichnen(){ if (!kofBildLaeuft) kofBildLaeuft = requestAnimationFrame(kofBildJetzt); }
function kofBildJetzt(){
  kofBildLaeuft = 0;
  const c = kofEl('kof-canvas'), a = kofAuftrag();
  if (!c || !a || !screenActive('screen-kof')) return;
  const b = c.clientWidth * Math.min(2, window.devicePixelRatio || 1) * (kofZoom.m > 1 ? 1.5 : 1), w = Math.round(b), h = Math.round(b * 82 / 117), dinge = kofInhalt(a), ids = dinge.map(d => d.id);
  if (!w) { setTimeout(kofZeichnen, 60); return; }
  if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  /** @type {any} */ let o = { klein: true, modus: kofRoentgenAn || ['roentgen', 'besitzer', 'debatte'].includes(kofSicht) || (kofSicht === 'schau') ? 'roentgen' : 'echt' };
  if (kofSicht === 'ergebnis') { const k = Math.min(1, Math.max(0, (Date.now() - kofBildAb - 250) / 1100)); o = { klein: true, modus: k >= 1 ? 'echt' : 'kante', kante: k * k * (3 - 2 * k) }; if (k < 1) kofZeichnen(); }
  if (!KofRoentgen.bereit(ids, { klein: true })) KofRoentgen.laden(ids, { klein: true }).then(ok => { if (ok) kofZeichnen(); });
  KofRoentgen.zeichne(c, dinge, o);
  // Marken: Auswahl, Verbotenes, fremde und eigene Abdruecke
  const m = kofEl('kof-marken'), f = kofEl('kof-finger'), e = a.ergebnis; let svg = '', finger = '';
  const druck = (t, klasse, name) => `<div class="kof-finger ${klasse}" style="left:${((t.x + 8) / 1.17).toFixed(2)}%;top:${((t.y + 9) / .82).toFixed(2)}%">${kofAbdruckSvg()}${name ? `<b>${kofEsc(name)}</b>` : ''}</div>`;
  if ((kofSicht === 'packen' || kofSicht === 'unter') && kofWahl){ const l = dinge.find(d => d.id === kofWahl); if (l) svg += kofPolygon(l, 'wahl'); }
  if (kofSicht === 'debatte'){ const v = a.verbote.find(x => x.id === kofS.stimme); if (v) v.trifft.forEach(i => { if (a.dinge[i]) svg += kofPolygon(a.dinge[i], 'boese'); }); }
  if (kofSicht === 'schau') a.raus.forEach(i => { if (a.dinge[i]) svg += kofPolygon(a.dinge[i], 'boese'); });
  if (e){ e.verboten.forEach(i => { if (a.dinge[i]) svg += kofPolygon(a.dinge[i], 'boese spaet'); }); finger += e.tipps.map(t => druck(t, 'fremd', kofStr(t.name))).join(''); }
  if ((kofSicht === 'roentgen' || e) && kofS.tipp && !kofS.tipp.durch) finger += druck(kofS.tipp, 'eigen', '');
  if (m.innerHTML !== svg) m.innerHTML = svg;
  if (f.dataset.s !== finger) { f.dataset.s = finger; f.innerHTML = finger; }
  const blatt = kofEl('kof-blatt'), z = kofZoom.m > 1 ? `translate(${kofZoom.x}px,${kofZoom.y}px) scale(${kofZoom.m})` : '';
  if (blatt.style.transform !== z) { blatt.style.transform = z; blatt.style.setProperty('--gegen', String(1 / kofZoom.m)); }
}
/** Knoepfe, Zaehler und Auswahl, ohne etwas neu zu bauen. */
function kofStand(a){
  a = a || kofAuftrag();
  if (!a || !screenActive('screen-kof')) return;
  const knopf = kofEl('kof-knopf'), meldung = kofEl('kof-meldung'), da = kofS.dinge.length, setz = (t, an) => { if (!knopf) return; if (knopf.textContent !== t) knopf.textContent = t; knopf.disabled = !an; };
  if (kofSicht === 'packen' || kofSicht === 'unter'){
    const drin = kofSicht === 'unter' ? (kofS.ding ? [kofS.ding] : []) : kofS.dinge, ware = kofWahl && a.angebot.find(x => x.id === kofWahl), boese = a.angebot.find(x => x.wert && drin.some(d => d.id === x.id));
    document.querySelectorAll('#screen-kof [data-ding]').forEach(b => { b.classList.toggle('drin', drin.some(d => d.id === b.dataset.ding) || !!(kofZug && kofZug.id === b.dataset.ding)); });
    document.querySelectorAll('#screen-kof .kof-tasten [data-tun]').forEach(b => { b.disabled = !kofWahl || !drin.some(d => d.id === kofWahl); });
    if (kofSicht === 'unter') setz(kofS.ding ? 'Zuklappen und weg' : 'Zieh ein Ding hinein', !!kofS.ding);
    else setz(da < a.zahl ? `Noch ${a.zahl - da} ${a.zahl - da === 1 ? 'Ding' : 'Dinge'}` : 'Koffer schließen', da === a.zahl);
    if (meldung && Date.now() >= kofMeldungBis){
      const name = ware ? kofDinge()[ware.id].name : '', t = boese ? `${kofDinge()[boese.id].name} an Bord: bringt bis zu ${boese.wert}` : ware ? name : kofSicht === 'unter' ? 'Rot ist verboten und bringt Punkte.' : kofK.art === 1 && kofVerbot() ? 'Rot ist verboten. Eins darfst du riskieren.' : 'Zieh die Dinge in den Koffer.';
      if (meldung.textContent !== t) meldung.textContent = t;
      meldung.classList.toggle('boese', !!boese);
    }
  }
  if (kofSicht === 'roentgen'){
    const t = kofS.tipp, ort = t && !t.durch;
    document.querySelectorAll('#screen-kof .kof-wahl button').forEach(b => { const an = b.dataset.tun === 'durch' ? !!(t && t.durch) : !!(ort && kofS.fertig); b.setAttribute('aria-pressed', String(an)); b.disabled = kofZu() || (b.dataset.tun === 'alarm' && !ort); });
    kofEl('kof-alarm').textContent = ort ? 'genau da!' : 'erst aufs Bild tippen';
    const k = kofZu() ? 'Der Koffer geht auf.' : a.rolle === 'unter' ? 'Von dir. Dein Tipp zählt nicht, tu nur so.' : kofS.fertig ? 'Steht. Ändern geht, solange die Uhr läuft.' : 'Treffer +50, zu Recht durchgewunken +25, Fehlalarm −15';
    if (kofEl('kof-klein').textContent !== k) kofEl('kof-klein').textContent = k;
  }
  if (kofSicht === 'wer') document.querySelectorAll('#screen-kof [data-wer]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.wer === kofS.wer)));
  if (kofSicht === 'debatte'){
    document.querySelectorAll('#screen-kof [data-stimme]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.stimme === kofS.stimme)));
    kofEl('kof-klein').textContent = kofS.stimme ? 'Deine Stimme ist geheim. Ändern geht bis zum Schluss.' : 'Rede mit den anderen. Rot umrandet ist, was du verlierst.';
  }
  if (kofSicht === 'griff'){
    document.querySelectorAll('#screen-kof [data-griff]').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.griff) === kofWahlGriff())));
    const i = kofWahlGriff(), v = kofEl('kof-vorschau');
    if (v.dataset.i !== String(i)) { v.dataset.i = String(i); v.innerHTML = i >= 0 ? `<canvas id="kof-gross" width="702" height="492"></canvas><b>${a.koffer[i].dinge.length} ${a.koffer[i].dinge.length === 1 ? 'Ding' : 'Dinge'}</b>` : '<p>Tipp einen an und schau hinein. Welcher ist deiner?</p>'; if (i >= 0) KofRoentgen.laden(a.koffer[i].dinge.map(d => d.id), { klein: true, nur: 'd' }).then(() => { const c = kofEl('kof-gross'); if (c && v.dataset.i === String(i)) KofRoentgen.zeichne(c, a.koffer[i].dinge, { klein: true }); }); }
    setz(i < 0 ? 'Such dir einen aus' : kofS.fertig ? `Nummer ${i + 1} ist deiner` : `Nummer ${i + 1} nehmen`, i >= 0 && !kofS.fertig);
  }
}
let kofGriffWahl = -1;
function kofWahlGriff(){ return kofS.griff >= 0 ? kofS.griff : kofGriffWahl; }

/* ── Bedienung ── */
/** Bildschirmpunkt → Koffereinheiten. */
function kofPunkt(e){ const r = kofEl('kof-canvas').getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * 117 - 8, y: (e.clientY - r.top) / r.height * 82 - 9, m: r.width / 117 }; }
/** Das Ding am Finger, solange es nicht im Koffer liegt. */
function kofGeist(z, e){
  let g = kofEl('kof-geist');
  if (!z) { if (g) g.remove(); return; }
  const d = kofDinge()[z.id], m = z.m || 3;
  if (!g){ g = document.createElement('img'); g.id = 'kof-geist'; g.alt = ''; g.src = KofRoentgen.adresse(z.id, 'f', true); document.body.appendChild(g); }
  g.style.width = d.b * m + 'px'; g.style.height = d.h * m + 'px';
  g.style.transform = `translate(${e.clientX - d.b * m / 2 - z.dx * m}px,${e.clientY - d.h * m / 2 - z.dy * m}px) rotate(${z.dreh}deg)`;
}
/** Die eigene Ware im Koffer: beim Packen alle, beim Unterschieben eine. */
function kofWare(){ return kofSicht === 'unter' ? (kofS.ding ? [kofS.ding] : []) : kofS.dinge; }
function kofWareSetzen(l){ if (kofSicht === 'unter') kofS.ding = l.length ? l[l.length - 1] : null; else kofS.dinge = l; }
function kofOben(){ return 1 + Math.max(0, ...kofWare().map(l => l.ebene)); }
/** Darf das noch hinein? Sagt sonst, warum nicht. */
function kofPasst(a, id){
  if (kofSicht === 'unter') return true;
  if (kofS.dinge.length >= a.zahl) { kofMelden('Voll. Nimm erst etwas heraus.'); return false; }
  const w = a.angebot.find(x => x.id === id);
  if (w && w.wert && kofS.dinge.some(d => (a.angebot.find(x => x.id === d.id) || {}).wert)) { kofMelden('Nur ein Schmuggelstück pro Koffer.'); return false; }
  return true;
}
const kofSchirm = () => kofEl('screen-kof');
function kofRunter(e){
  const a = kofAuftrag();
  if (!a || !kofDran() || kofZug || (e.button && e.pointerType === 'mouse')) { if (kofZug && kofZug.art === 'bild') kofZweiter(e); return; }
  const strahl = e.target.closest('#kof-strahl'), ware = e.target.closest('[data-ding]'), flaeche = e.target.closest('#kof-flaeche');
  if (strahl){ e.preventDefault(); kofRoentgenAn = true; strahl.classList.add('an'); kofFang(e, strahl); kofZeichnen(); return; }
  if (kofSicht === 'packen' || kofSicht === 'unter'){
    if (ware && !ware.classList.contains('drin')){
      e.preventDefault();
      if (!kofPasst(a, ware.dataset.ding)) return;
      kofZug = { art: 'ding', id: ware.dataset.ding, dreh: 0, dx: 0, dy: 0, m: kofPunkt(e).m, sx: e.clientX, sy: e.clientY, zeit: Date.now(), neu: true, bewegt: false, zeiger: e.pointerId };
      kofFang(e, kofSchirm());
      kofStand(a);
    } else if (flaeche){
      e.preventDefault();
      const p = kofPunkt(e), l = kofWare(), i = kofWelches(l, p.x, p.y, 7);
      if (i < 0) { kofWahl = ''; kofStand(a); kofZeichnen(); return; }
      const d = l[i];
      kofZug = { art: 'ding', id: d.id, dreh: d.dreh, dx: p.x - d.x, dy: p.y - d.y, m: p.m, sx: e.clientX, sy: e.clientY, zeit: Date.now(), neu: false, bewegt: false, zeiger: e.pointerId, ebene: d.ebene };
      kofWahl = d.id;
      kofFang(e, kofSchirm());
      kofStand(a); kofZeichnen();
    }
  } else if (kofSicht === 'roentgen' && flaeche && !e.target.closest('button')){
    e.preventDefault();
    kofZug = { art: 'bild', sx: e.clientX, sy: e.clientY, zeit: Date.now(), bewegt: false, zeiger: e.pointerId, zx: kofZoom.x, zy: kofZoom.y, finger: new Map([[e.pointerId, [e.clientX, e.clientY]]]) };
    // Auf dem eigenen Abdruck angefasst: schieben. Sonst setzt ein Tipp ihn neu, und ein Zug bewegt die Lupe.
    const p = kofPunkt(e), t = kofS.tipp;
    kofZug.schiebt = !!(t && !t.durch && Math.hypot(t.x - p.x, t.y - p.y) < 9 / kofZoom.m + 3) || kofZoom.m <= 1;
    if (kofZug.schiebt) kofTippen(p);
    kofFang(e, kofSchirm());
  } else if (kofSicht === 'besitzer' && flaeche && !e.target.closest('button')) { kofZug = { art: 'bild', sx: e.clientX, sy: e.clientY, zeiger: e.pointerId, zx: kofZoom.x, zy: kofZoom.y, finger: new Map([[e.pointerId, [e.clientX, e.clientY]]]) }; kofFang(e, kofSchirm()); }
}
function kofFang(e, el){ try { el.setPointerCapture(e.pointerId); } catch { /* Zeiger schon weg */ } }
/** Zweiter Finger auf dem Bild: aufziehen. */
function kofZweiter(e){
  const z = kofZug;
  if (!z.finger || z.finger.size !== 1 || !e.target.closest('#kof-flaeche')) return;
  e.preventDefault();
  z.finger.set(e.pointerId, [e.clientX, e.clientY]);
  const [p, q] = [...z.finger.values()];
  z.abstand = Math.hypot(p[0] - q[0], p[1] - q[1]); z.zoom = { ...kofZoom }; z.mitte = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; z.schiebt = false; z.bewegt = true;
  if (z.vorher !== undefined) { kofS.tipp = z.vorher; kofGeaendert(); }   // der erste Finger wollte nur aufziehen
  kofFang(e, kofSchirm());
}
function kofBewegt(e){
  const z = kofZug, a = kofAuftrag();
  if (!z || !a) return;
  if (z.art === 'bild'){
    if (!z.finger.has(e.pointerId)) return;
    e.preventDefault();
    z.finger.set(e.pointerId, [e.clientX, e.clientY]);
    if (z.finger.size > 1){
      const [p, q] = [...z.finger.values()], r = kofEl('kof-flaeche').getBoundingClientRect(), m = Math.max(1, Math.min(3.5, z.zoom.m * Math.hypot(p[0] - q[0], p[1] - q[1]) / z.abstand)), mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
      const ux = (z.mitte[0] - r.left - z.zoom.x) / z.zoom.m, uy = (z.mitte[1] - r.top - z.zoom.y) / z.zoom.m;
      kofLupe(m, mx - r.left - ux * m, my - r.top - uy * m);
      return;
    }
    const weit = Math.hypot(e.clientX - z.sx, e.clientY - z.sy) > 7;
    if (weit) z.bewegt = true;
    if (z.schiebt) kofTippen(kofPunkt(e)); else if (kofZoom.m > 1 && z.bewegt) kofLupe(kofZoom.m, z.zx + e.clientX - z.sx, z.zy + e.clientY - z.sy);
    return;
  }
  if (e.pointerId !== z.zeiger) return;
  e.preventDefault();
  if (!z.bewegt && Math.hypot(e.clientX - z.sx, e.clientY - z.sy) < 7) return;
  if (!z.bewegt){ z.bewegt = true; kofWahl = z.id; if (z.neu && a.art === 'unter') kofS.ding = null; }
  const p = kofPunkt(e), l = kofWare().filter(d => d.id !== z.id), x = p.x - z.dx, y = p.y - z.dy;
  // Etwas Rand: erst wer deutlich hinausfaehrt, nimmt das Ding aus dem Koffer.
  if (p.x > -9 && p.x < 109 && p.y > -9 && p.y < 71){
    kofGeist(null);
    kofWareSetzen(l.concat(kofKlemme({ id: z.id, x, y, dreh: z.dreh, ebene: z.ebene || (z.ebene = kofOben()) })));
    z.drin = true;
  } else { kofWareSetzen(l); kofGeist(z, e); z.drin = false; }
  kofStand(a); kofZeichnen();
}
function kofHoch(e){
  const strahl = kofEl('kof-strahl');
  if (kofRoentgenAn && strahl && (e.target === strahl || strahl.contains(e.target) || !kofZug)) { kofRoentgenAn = false; strahl.classList.remove('an'); kofZeichnen(); if (!kofZug || e.pointerId !== kofZug.zeiger) return; }
  const z = kofZug, a = kofAuftrag();
  if (!z) return;
  if (z.art === 'bild'){
    z.finger.delete(e.pointerId);
    if (z.finger.size) { const [p] = [...z.finger.values()]; Object.assign(z, { sx: p[0], sy: p[1], zx: kofZoom.x, zy: kofZoom.y, schiebt: false }); return; }
    if (kofSicht === 'roentgen' && !z.schiebt && !z.bewegt && e.type === 'pointerup') kofTippen(kofPunkt(e));
    kofZug = null;
    return;
  }
  if (e.pointerId !== z.zeiger) return;
  kofZug = null; kofGeist(null);
  if (!a) return;
  if (!z.bewegt){
    if (z.neu && e.type === 'pointerup'){ const l = kofPlatz(z.id, kofInhalt(a).filter(d => a.art !== 'unter' || a.dinge.includes(d))); l.ebene = kofOben(); kofWareSetzen(kofSicht === 'unter' ? [l] : kofS.dinge.concat(l)); kofWahl = z.id; }
    else if (!z.neu){ const jetzt = Date.now(); if (kofLetzterTipp && kofLetzterTipp.id === z.id && jetzt - kofLetzterTipp.zeit < 380) { kofDrehen(45); kofLetzterTipp = null; } else kofLetzterTipp = { id: z.id, zeit: jetzt }; }
  } else if (z.drin && navigator.vibrate) navigator.vibrate(12);
  if (z.bewegt && !z.drin) kofWahl = '';
  kofGeaendert(); kofStand(a); kofZeichnen();
}
/** Abdruck setzen oder schieben. Wer sich umentscheidet, muss Alarm noch einmal druecken. */
function kofTippen(p){
  if (kofZu()) return;
  if (kofZug && kofZug.vorher === undefined) kofZug.vorher = kofS.tipp;
  kofS.tipp = { x: Math.round(Math.max(0, Math.min(KOF_B, p.x)) * 10) / 10, y: Math.round(Math.max(0, Math.min(KOF_H, p.y)) * 10) / 10 };
  kofS.fertig = false;
  kofGeaendert(); kofStand(); kofZeichnen();
}
function kofLupe(m, x, y){
  const r = kofEl('kof-flaeche').getBoundingClientRect();
  kofZoom = m <= 1.02 ? { m: 1, x: 0, y: 0 } : { m, x: Math.max(r.width * (1 - m), Math.min(0, x)), y: Math.max(r.height * (1 - m), Math.min(0, y)) };
  kofZeichnen();
}
function kofDrehen(grad){
  const l = kofWare().map(d => d.id === kofWahl ? kofKlemme({ ...d, dreh: (d.dreh + grad + 360) % 360 }) : d);
  kofWareSetzen(l); kofGeaendert(); kofZeichnen();
}
function kofKlick(e){
  const b = e.target.closest('button'), a = kofAuftrag();
  if (!b || b.disabled || !a || !kofDran()) return;
  const tun = b.dataset.tun;
  if (tun === 'links') kofDrehen(-45);
  if (tun === 'rechts') kofDrehen(45);
  if (tun === 'ebene' && kofWahl){   // ganz nach vorn; wer schon vorn liegt, geht ganz nach hinten
    const l = kofS.dinge, d = l.find(x => x.id === kofWahl), vorn = l.every(x => x === d || x.ebene < d.ebene);
    kofS.dinge = l.map(x => x === d ? { ...x, ebene: vorn ? 0 : kofOben() } : x).sort((p, q) => p.ebene - q.ebene).map((x, i) => ({ ...x, ebene: i + 1 }));
    kofGeaendert(); kofZeichnen();
  }
  if (tun === 'raus') { kofWareSetzen(kofWare().filter(d => d.id !== kofWahl)); kofWahl = ''; kofGeaendert(); kofStand(a); kofZeichnen(); }
  if (tun === 'oeffnen') { kofS.schritt = 0; kofAbgeben(false); }
  if (tun === 'lupe') { const r = kofEl('kof-flaeche').getBoundingClientRect(), t = kofS.tipp, zx = t && !t.durch ? (t.x + 8) / 117 : .5, zy = t && !t.durch ? (t.y + 9) / 82 : .5; if (kofZoom.m > 1) kofLupe(1); else kofLupe(2, r.width * (.5 - zx * 2), r.height * (.5 - zy * 2)); }
  if (tun === 'durch' && !kofZu()) { kofS.tipp = { durch: true }; kofAbgeben(true); }
  if (tun === 'alarm' && !kofZu() && kofS.tipp && !kofS.tipp.durch) kofAbgeben(true);
  if (b.dataset.wer) { kofS.wer = b.dataset.wer; kofAbgeben(true); }
  if (b.dataset.stimme) { kofS.stimme = b.dataset.stimme; kofAbgeben(true); }
  if (b.dataset.griff && !kofS.fertig) { kofGriffWahl = Number(b.dataset.griff); kofStand(a); }
  if (b.dataset.koffer && a.frei.length){
    const l = a.frei.concat(a.ich.koffer).sort((p, q) => p - q), n = l[(l.indexOf(a.ich.koffer) + Number(b.dataset.koffer) + l.length) % l.length];
    ref.child('kof/answers/' + kofKonto).set({ runde: kofRunde, koffer: n }).catch(() => {});
  }
  if (b.id === 'kof-knopf'){
    if (kofSicht === 'packen' && kofS.dinge.length === a.zahl) { if (a.erklaeren) { kofS.schritt = 1; kofSichern(); kofSofort(); kofGebaut = ''; showKof(); } else kofAbgeben(true); }
    else if (kofSicht === 'zettel' || (kofSicht === 'unter' && kofS.ding)) kofAbgeben(true);
    else if (kofSicht === 'griff' && kofGriffWahl >= 0) { kofS.griff = kofGriffWahl; kofGriffWahl = -1; kofAbgeben(true); }
  }
}
(() => {
  const s = kofSchirm();
  s.addEventListener('pointerdown', kofRunter);
  s.addEventListener('pointermove', kofBewegt);
  s.addEventListener('pointerup', kofHoch);
  s.addEventListener('pointercancel', kofHoch);
  s.addEventListener('click', kofKlick);
  s.addEventListener('contextmenu', e => { if (!e.target.closest('textarea')) e.preventDefault(); });   // langes Druecken auf „Durchleuchten"
  s.addEventListener('input', e => { if (e.target.id === 'kof-text') { kofS.text = e.target.value.replace(/[\r\n]+/g, ' '); kofGeaendert(); } });
  s.addEventListener('keydown', e => { if (e.target.id === 'kof-text' && e.key === 'Enter') { e.preventDefault(); e.target.blur(); } });
  // Safari scrollt und zoomt trotz touch-action, solange niemand die Beruehrung abfaengt.
  s.addEventListener('touchmove', e => { if (kofZug || kofRoentgenAn) e.preventDefault(); }, { passive: false });
  s.addEventListener('gesturestart', e => e.preventDefault());
  const mass = () => { const v = window.visualViewport; s.style.setProperty('--kof-h', Math.round(v ? v.height : innerHeight) + 'px'); s.style.setProperty('--kof-t', Math.round(v ? v.offsetTop : 0) + 'px'); kofZeichnen(); };
  if (window.visualViewport) ['resize', 'scroll'].forEach(n => window.visualViewport.addEventListener(n, mass));
  window.addEventListener('resize', mass); mass();
  // Das Hauptscript hat vielleicht schon entschieden, bevor diese Datei da war.
  refreshRoot();
})();
