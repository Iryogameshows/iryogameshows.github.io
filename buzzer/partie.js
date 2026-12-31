/* ═══ HANDY FUER „ZUM ERSTEN, ZUM DUEMMSTEN!“ UND „VERSCHLIMMBESSERT!“ ═══════
   Beide hoeren auf buzzer/<spiel>/kopf (fuer alle) und auftrag/<ich> (nur fuer mich) und schreiben answers/<ich>, wie js/partie.js
   es beschreibt. Gezeichnet wird erst, wenn Kopf und Auftrag denselben Schritt meinen (nr). Neu gebaut wird nur bei einem neuen
   Schritt: sonst waere beim Tippen die Tastatur weg und beim Malen das Bild.

   Von ../js/vsb-daten.js: Farben, Breiten, vsbStriche, vsbSvg, vsbPfad. Vom Hauptskript: acc, juryVersatz, juryListe, refreshRoot, markActive, screenActive, showScreen. */
'use strict';
const PARTIE_IDS = ['zed', 'vsb'];
const PH = { ref: null, kopf: {}, auftrag: null, id: '', konto: '', aRef: null, nr: 0, gebaut: '', luege: -1, text: '', titel: [], wahl: -1, raus: false, gebot: 0, fehler: false };
const phText = v => (typeof v === 'string' || typeof v === 'number') ? String(v).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';') : '';
const phZahl = v => Number(v) || 0;
const phGeld = n => (n < 0 ? '−' : '') + Math.abs(n).toLocaleString('de-DE') + ' €';
const phEl = x => document.getElementById(x);

/** Welches der beiden laeuft, und spiele ich mit? */
function phSpiel(){ return acc ? PARTIE_IDS.find(i => { const k = PH.kopf[i]; return k && k.active === true && juryListe(k.wer).includes(acc.key); }) || '' : ''; }
function partieDran(){ return !!phSpiel(); }
function partieHStart(ref){
  PH.ref = ref;
  PARTIE_IDS.forEach(i => ref.child(i + '/kopf').on('value', s => { const k = s.val(); PH.kopf[i] = k && typeof k === 'object' ? k : null; if (k && k.active) markActive(); phHoeren(); refreshRoot(); }));
  setInterval(phUhr, 150);
}
function phHoeren(){
  const id = phSpiel(), key = id ? id + '/' + acc.key : '';
  if (key === PH.konto) return;
  if (PH.aRef) PH.aRef.off();
  Object.assign(PH, { aRef: null, auftrag: null, id, konto: key, nr: 0, gebaut: '' });
  if (!key) return;
  PH.aRef = PH.ref.child(id + '/auftrag/' + acc.key);
  PH.aRef.on('value', s => { if (PH.konto !== key) return; PH.auftrag = s.val(); refreshRoot(); });
}
function phRest(){ const z = PH.id && PH.kopf[PH.id] && PH.kopf[PH.id].zeit; if (!z || !(Number(z.start) > 0) || !(Number(z.dauer) > 0)) return -1; return Math.max(0, Math.min(Number(z.dauer), (Number(z.start) + z.dauer * 1000 - Date.now() - juryVersatz) / 1000)); }
/** Senden; was zuletzt rausging, zaehlt. */
function phSenden(e){
  const k = PH.kopf[PH.id]; if (!k) return;
  const n = phSenden.nr = (phSenden.nr || 0) + 1;
  PH.ref.child(PH.konto.replace('/', '/answers/')).set({ runde: phZahl(k.round), ...e }).then(() => { if (n === phSenden.nr) phFehler(false); }).catch(() => { if (n === phSenden.nr) phFehler(true); });
}
function phFehler(an){ PH.fehler = an; const f = phEl('ph-fehler'); if (f) f.textContent = an ? 'Nicht angekommen. Tippe noch einmal.' : ''; }
function phTick(ms){ if (navigator.vibrate) navigator.vibrate(ms || 15); }

function showPartie(){
  if (!screenActive('screen-partie')) showScreen('screen-partie');
  const k = PH.kopf[PH.id], a = PH.auftrag, el = phEl('screen-partie');
  if (!k || !a || phZahl(a.nr) !== phZahl(k.nr)) { if (!PH.gebaut) { el.className = 'screen active ' + PH.id; phBauen(phRuhe('Gleich geht es los', 'Schau auf die Leinwand.')); } return; }
  const stand = JSON.stringify(a);
  if (stand === PH.gebaut) { if (a.sicht === 'auktion') phAuktion(); return; }
  if (phZahl(a.nr) !== PH.nr) Object.assign(PH, { nr: phZahl(a.nr), luege: -1, text: '', titel: [], wahl: -1, raus: false, gebot: 0, fehler: false });
  PH.gebaut = stand;
  phSchriften();
  el.className = 'screen active ' + PH.id + (a.sicht === 'malen' || a.sicht === 'versauen' ? ' malt' : '');
  (PH.id === 'zed' ? pzZeigen : pvZeigen)(a, k);
  el.scrollTop = 0; phUhr();
}
function phSchriften(){ ['permanent-marker_patrick-hand-ace58c.css', ...(PH.id === 'zed' ? ['ibm-plex-mono_big-shoulders-stencil-display-48cc39.css'] : [])].forEach(s => { if (document.head.querySelector(`link[data-ph="${s}"]`)) return; const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = '../vendor/fonts/' + s; l.setAttribute('data-ph', s); document.head.appendChild(l); }); }
function phBauen(html){ phEl('screen-partie').innerHTML = `<div class="ph">${html}</div>`; }
function phOben(links){ return `<div class="ph-oben"><span>${links}</span><span class="ph-uhr" id="ph-uhr" role="timer"></span></div>`; }
function phRuhe(titel, text){ return `<div class="ph-mitte"><h2>${titel}</h2><p>${text}</p></div>`; }
const phPunkte = () => PH.id === 'zed' ? phGeld(phZahl(PH.auftrag && PH.auftrag.punkte)) : phZahl(PH.auftrag && PH.auftrag.punkte) + ' Punkte';
function phUhr(){
  const el = phEl('ph-uhr'), k = PH.kopf[PH.id], r = phRest();
  if (el) { const t = k && k.halt ? 'Pause' : r < 0 ? '' : String(Math.ceil(r)); if (el.textContent !== t) el.textContent = t; el.classList.toggle('knapp', r >= 0 && r <= 5); }
  if (MAL.an) malTakt(r);
}

/* ── Zum Ersten, zum Duemmsten! ────────────────────────────────────────── */
const pzBild = id => /^[a-z]+$/.test(id) ? `<img src="../vendor/zed/${id}.webp?v=1" alt="">` : '';
const pzZettel = (l, namen) => l.map(z => `<div class="pz-zettel"><span>${phText(z.text)}</span>${namen && z.von ? `<small>${phText(z.von)}</small>` : ''}</div>`).join('');
function pzMein(a){ return `<div class="pz-kisten">${juryListe(a.mein).map(m => `<div class="pz-kiste">${pzBild(m.id)}<b>Kiste ${phZahl(m.kiste)}</b><span>${phText(m.text)}</span><em class="${m.wert < 0 ? '' : 'pz-gut'}">${phGeld(phZahl(m.wert))}</em></div>`).join('')}</div>`; }
function pzZeigen(a, k){
  const oben = phOben(phPunkte()), mein = juryListe(a.mein);
  if (a.sicht === 'kleben'){
    phBauen(`${oben}<h2>Nur du siehst, was hier drin ist</h2>${pzMein(a)}<p>Auf welche Kiste kommt die Lüge? Auf die andere kommt von selbst die Wahrheit.</p>
      <div class="pz-kisten">${mein.map((m, i) => `<button class="pz-luege" data-luege="${i}" aria-pressed="false">Lüge auf ${phZahl(m.kiste)}</button>`).join('')}</div>
      <div class="pz-schreiben" id="pz-schreiben" hidden><input id="pz-text" maxlength="44" autocomplete="off" autocapitalize="sentences" enterkeyhint="done" placeholder="Was soll drin sein?" aria-label="Deine Lüge"><button data-idee="1">Vorschlag würfeln</button></div>
      <button class="haupt" id="pz-los" disabled>Zettel ankleben</button><p id="ph-fehler" role="status"></p>`);
    phEl('pz-text').addEventListener('input', e => { PH.text = e.target.value; phEl('pz-los').disabled = PH.luege < 0 || !PH.text.trim(); phEl('pz-los').textContent = 'Zettel ankleben'; });
    return;
  }
  if (a.sicht === 'markt'){
    const l = juryListe(a.zettel), kisten = [...new Set(l.map(z => phZahl(z.kiste)))].sort((x, y) => x - y);
    phBauen(`${oben}<h2>Redet miteinander</h2><p>${k.finale ? 'Keine Namen mehr. Einer der zwei Zettel von jedem ist gelogen.' : 'Von zwei Zetteln, die einer geschrieben hat, ist genau einer gelogen.'}</p>
      <div class="pz-wand">${kisten.map(n => { const m = mein.find(x => phZahl(x.kiste) === n); return `<h3>Kiste ${n}${m ? `<span class="pz-gut">: ${phText(m.text)}, ${phGeld(phZahl(m.wert))}</span>` : ''}</h3>${pzZettel(l.filter(z => phZahl(z.kiste) === n), true)}`; }).join('')}</div>`);
    return;
  }
  if (a.sicht === 'auktion'){
    const m = mein.find(x => phZahl(x.kiste) === phZahl(k.kiste));
    phBauen(`${phOben('Du hast ' + phPunkte())}<h2>Kiste ${phZahl(k.kiste)}</h2><div><div class="pz-preis" id="pz-preis"></div><p id="pz-wer"></p></div><div class="pz-gebote" id="pz-gebote"></div>
      <button class="leise" id="pz-raus">Diese Kiste will ich nicht</button><p id="ph-fehler" role="status"></p>${m ? `<p class="pz-gut">Du weißt, was drin ist: ${phText(m.text)}, ${phGeld(phZahl(m.wert))}</p>` : ''}<div class="pz-wand">${pzZettel(juryListe(a.zettel), true)}</div>`);
    phAuktion(); return;
  }
  if (a.sicht === 'auf' || a.sicht === 'stand'){
    const e = a.ergebnis;
    phBauen(`${oben}<div class="ph-mitte">${e ? `<h2 class="${e.ton === 'gut' ? 'pz-gut' : ''}" id="pz-erg" hidden>${phText(e.titel)}</h2><p id="pz-erg2" hidden>${phText(e.text)}</p><h2 id="pz-warte">Die Kiste geht auf …</h2>` : `<h2>Platz ${phZahl(a.platz)}</h2><p>${phPunkte()}</p>`}</div>`);
    if (e) { const nr = PH.nr; setTimeout(() => { if (PH.nr !== nr || !phEl('pz-erg')) return; phEl('pz-erg').hidden = phEl('pz-erg2').hidden = false; phEl('pz-warte').hidden = true; if (e.ton) phTick(e.ton === 'gut' ? 30 : 90); }, 3000); }   // nicht vor der Leinwand
    return;
  }
  phBauen(a.sicht === 'ende' ? phRuhe('Schau auf die Leinwand', 'Gleich steht fest, wer das meiste Geld hat.') : a.sicht === 'pause' ? phRuhe('Du machst Pause', 'Sag dem Host Bescheid, wenn du wieder mitspielst.') : phRuhe('Gleich geht es los', 'Du darfst heimlich in zwei Kisten schauen.'));
}
/** Gebote, laufend neu. */
function phAuktion(){
  const k = PH.kopf.zed, a = PH.auftrag, g = k && k.gebot, geld = phZahl(a.punkte), jetzt = g ? phZahl(g.wert) : 0, ich = !!g && g.key === acc.key, s = 50, L = [s, 100, 300].map(x => jetzt + x).filter((x, i, l) => x <= geld && l.indexOf(x) === i);
  if (jetzt >= PH.gebot && PH.gebot) PH.gebot = 0;
  const stand = JSON.stringify([jetzt, ich, PH.raus, PH.gebot, g && g.name]);
  if (phAuktion.stand === stand + PH.nr && phEl('pz-gebote').children.length + phEl('pz-gebote').textContent.length) return;
  phAuktion.stand = stand + PH.nr;
  phEl('pz-preis').textContent = phGeld(jetzt); phEl('pz-wer').textContent = ich ? 'Du bietest am meisten.' : g ? `${g.name} bietet am meisten.` : 'Noch kein Gebot.';
  phEl('pz-raus').hidden = PH.raus || ich;
  phEl('pz-gebote').innerHTML = PH.raus ? '<p style="grid-column:1/-1">Du bist bei dieser Kiste raus.</p>' : ich ? '' : L.length ? L.map(x => `<button data-gebot="${x}">${phGeld(x)}<small>+${x - jetzt}</small></button>`).join('') : '<p style="grid-column:1/-1">Dafür reicht dein Geld nicht mehr.</p>';
}

/* ── Verschlimmbessert! ────────────────────────────────────────────────── */
function pvBild(roh){ return vsbSvg(vsbStriche(roh)); }
function pvZeigen(a){
  const oben = phOben(phPunkte());
  if (a.sicht === 'malen' || a.sicht === 'versauen') { malAuf(a); return; }
  MAL.an = false;
  if (a.sicht === 'titel'){
    const l = juryListe(a.bilder); PH.titel = l.map(() => '');
    phBauen(`${oben}<h2>Erfinde falsche Titel</h2><p>Die anderen sollen glauben, das wäre der echte.</p>${l.map((b, i) => `<div class="pv-titel"><div class="pv-blatt">${pvBild(b.bild)}</div><input data-titel="${i}" maxlength="46" autocomplete="off" autocapitalize="sentences" enterkeyhint="done" placeholder="Falscher Titel" aria-label="Falscher Titel für Bild ${i + 1}"></div>`).join('')}<button class="haupt" id="pv-titel-los" disabled>Abgeben</button><p id="ph-fehler" role="status"></p>`);
    document.querySelectorAll('#screen-partie [data-titel]').forEach(e => e.addEventListener('input', () => { PH.titel[+e.dataset.titel] = e.value; const b = phEl('pv-titel-los'); b.disabled = !PH.titel.every(t => t.trim()); b.textContent = 'Abgeben'; }));
    return;
  }
  if (a.sicht === 'raten') { phBauen(`${oben}<h2>Wie heißt das Bild wirklich?</h2><div class="pv-wahl">${juryListe(a.titel).map((t, i) => i === phZahl(a.eigen) && a.eigen >= 0 ? '' : `<button data-wahl="${i}" aria-pressed="false">${phText(t)}</button>`).join('')}</div><p id="ph-fehler" role="status"></p>`); return; }
  if (a.sicht === 'wahl') { phBauen(`${oben}<h2>Welches Bild ist das beste?</h2><div class="pv-bilder">${juryListe(a.bilder).map(b => b.eigen ? '' : `<button data-wahl="${phZahl(b.nr)}" aria-pressed="false">${pvBild(b.bild)}${phZahl(b.nr) + 1}. ${phText(b.titel)}</button>`).join('')}</div><p id="ph-fehler" role="status"></p>`); return; }
  if (a.sicht === 'ergebnis'){
    const nr = PH.nr; phBauen(`${oben}${phRuhe('Schau auf die Leinwand', '')}`);
    setTimeout(() => { if (PH.nr !== nr) return; phBauen(`${oben}${phRuhe(a.richtig === null ? (phZahl(a.plus) ? `+${phZahl(a.plus)} Punkte` : 'Das war dein Bild') : a.richtig ? 'Richtig!' : 'Reingefallen', `Es war: ${phText(a.echt)}${phZahl(a.plus) && a.richtig !== null ? `<br>+${phZahl(a.plus)} Punkte` : ''}`)}`); phTick(25); }, 4300);
    return;
  }
  const R = { leinwand: ['Schau auf die Leinwand', 'Gleich darfst du raten.'], maler: ['Das ist dein Bild', 'Nichts verraten. Du bekommst Punkte, wenn die anderen es erkennen.'], stand: [`Platz ${phZahl(a.platz)}`, phPunkte()], pause: ['Du machst Pause', 'Sag dem Host Bescheid, wenn du wieder mitspielst.'] }[a.sicht] || ['Gleich geht es los', 'Halt einen Finger bereit. Mehr brauchst du nicht.'];
  phBauen(`${oben}${phRuhe(...R)}`);
}

/* Malen. Striche liegen als Zahlen da und gehen alle paar Sekunden raus: laeuft die Zeit ab, ist das Bild schon beim Host. */
const MAL = { an: false, striche: [], unten: [], farbe: 0, breite: 1, jetzt: null, ctx: null, gesendet: '', zuletzt: 0, fertig: false, finger: null };
function malAuf(a){
  const versaut = a.sicht === 'versauen'; Object.assign(MAL, { an: true, striche: [], unten: versaut ? vsbStriche(a.bild) : [], farbe: versaut ? 1 : 0, breite: 1, jetzt: null, gesendet: '', zuletzt: Date.now(), fertig: false, finger: null });
  const merk = malMerk(); try { const m = JSON.parse(sessionStorage.getItem('partieMalen') || 'null'); if (m && m.k === merk) MAL.striche = vsbStriche(m.l); } catch {}
  phBauen(`<div class="ph-oben"><div class="pv-auftrag" style="text-align:left">${versaut ? `<small>Bild von ${phText(a.von)}. Dein Auftrag:</small>` : '<small>Dein geheimer Auftrag:</small>'}${phText(a.auftrag)}</div><span class="ph-uhr" id="ph-uhr" role="timer"></span></div>
    <div class="pv-blatt" id="pv-blatt">${versaut ? vsbSvg(MAL.unten) : ''}<canvas width="${VSB_B}" height="${VSB_H}" aria-label="Zeichenfläche"></canvas></div>
    <div class="pv-farben">${VSB_FARBEN.map((f, i) => versaut && f === '#ffffff' ? '' : `<button data-farbe="${i}" style="--f:${f}" aria-label="Farbe ${i + 1}" aria-pressed="${i === MAL.farbe}"></button>`).join('')}</div>
    <div class="pv-werk">${VSB_BREITEN.map((b, i) => `<button data-breite="${i}" aria-label="Pinsel ${['dünn', 'mittel', 'dick'][i]}" aria-pressed="${i === MAL.breite}"><i style="width:${[6, 14, 28][i]}px;height:${[6, 14, 28][i]}px"></i></button>`).join('')}<button data-zurueck="1">Zurück</button></div>
    <button class="haupt" id="pv-fertig">Fertig</button><p id="ph-fehler" role="status"></p>`);
  const c = document.querySelector('#pv-blatt canvas'); MAL.ctx = c.getContext('2d'); malNeu();
  const wo = e => { const r = c.getBoundingClientRect(); return [Math.round((e.clientX - r.left) / r.width * VSB_B), Math.round((e.clientY - r.top) / r.height * VSB_H)]; };
  c.addEventListener('pointerdown', e => { if (MAL.finger !== null || phRest() === 0) return; e.preventDefault(); MAL.finger = e.pointerId; try { c.setPointerCapture(e.pointerId); } catch {} MAL.jetzt = [MAL.farbe, MAL.breite, ...wo(e)]; malStrich(MAL.jetzt); if (MAL.fertig) malFertig(false); });
  c.addEventListener('pointermove', e => { if (e.pointerId !== MAL.finger || !MAL.jetzt) return; e.preventDefault(); const s = MAL.jetzt; const l = e.getCoalescedEvents ? e.getCoalescedEvents() : []; (l.length ? l : [e]).forEach(q => { const [x, y] = wo(q), n = s.length; if (Math.hypot(x - s[n - 2], y - s[n - 1]) >= 5) s.push(x, y); }); malNeu(); });
  const hoch = e => { if (e.pointerId !== MAL.finger) return; MAL.finger = null; if (MAL.jetzt) { if (MAL.jetzt.length < 4) MAL.jetzt.push(MAL.jetzt[2], MAL.jetzt[3]); MAL.striche.push(MAL.jetzt); MAL.jetzt = null; malNeu(); try { sessionStorage.setItem('partieMalen', JSON.stringify({ k: malMerk(), l: MAL.striche })); } catch {} } };
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => c.addEventListener(t, hoch));
}
/** Woran ein gesichertes Bild erkannt wird, wenn das Handy neu laedt. */
function malMerk(){ return PH.konto + '|' + PH.nr; }
function malStrich(s){ const x = MAL.ctx; x.lineCap = x.lineJoin = 'round'; x.strokeStyle = VSB_FARBEN[s[0]]; x.lineWidth = VSB_BREITEN[s[1]]; x.stroke(new Path2D(vsbPfad(s))); }
function malNeu(){ if (!MAL.ctx) return; MAL.ctx.clearRect(0, 0, VSB_B, VSB_H); MAL.striche.forEach(malStrich); if (MAL.jetzt) malStrich(MAL.jetzt); }
function malSenden(){ const t = JSON.stringify([...MAL.striche, ...(MAL.jetzt ? [MAL.jetzt] : [])]), stand = t + MAL.fertig; MAL.zuletzt = Date.now(); if (stand === MAL.gesendet) return; MAL.gesendet = stand; phSenden({ bild: t, fertig: MAL.fertig }); }
function malTakt(r){ if (r >= 0 && r < .6 && MAL.an) { MAL.an = false; malSenden(); return; } if (Date.now() - MAL.zuletzt > 3500 && !MAL.fertig) malSenden(); }
function malFertig(an){ MAL.fertig = an; const b = phEl('pv-fertig'); if (b) b.textContent = an ? 'Abgegeben. Doch noch malen?' : 'Fertig'; malSenden(); }

/* Alle Knoepfe */
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('#screen-partie button'); if (!b || b.disabled) return;
  const d = b.dataset;
  if (d.luege !== undefined) { PH.luege = +d.luege; document.querySelectorAll('.pz-luege').forEach(x => x.setAttribute('aria-pressed', x === b)); phEl('pz-schreiben').hidden = false; if (!PH.text) phEl('pz-text').focus(); phEl('pz-los').disabled = !PH.text.trim(); phEl('pz-los').textContent = 'Zettel ankleben'; }
  if (d.idee) { const l = juryListe(PH.auftrag.ideen); PH.idee = ((PH.idee || 0) + 1) % Math.max(1, l.length); PH.text = String(l[PH.idee] || ''); phEl('pz-text').value = PH.text; phEl('pz-los').disabled = PH.luege < 0 || !PH.text; phEl('pz-los').textContent = 'Zettel ankleben'; }
  if (b.id === 'pz-los') { const wahr = juryListe(PH.auftrag.mein)[PH.luege], glatt = t => String(t).toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, ''); if (glatt(PH.text) === glatt(wahr.text)) { phEl('ph-fehler').textContent = 'Das ist die Wahrheit. Schreib etwas anderes.'; return; } phSenden({ luege: PH.luege, text: PH.text.trim() }); b.textContent = 'Klebt. Noch ändern geht.'; phEl('pz-text').blur(); phTick(); }
  if (d.gebot) { PH.gebot = +d.gebot; phSenden({ gebot: PH.gebot }); phTick(20); b.parentNode.querySelectorAll('button').forEach(x => { x.disabled = true; }); setTimeout(() => { phAuktion.stand = ''; if (PH.auftrag && PH.auftrag.sicht === 'auktion' && phEl('pz-gebote')) phAuktion(); }, 900); }
  if (b.id === 'pz-raus') { PH.raus = true; phSenden({ raus: true }); phTick(); phAuktion(); }
  if (b.id === 'pv-titel-los') { phSenden({ titel: PH.titel.map(t => t.trim()) }); b.textContent = 'Abgegeben. Noch ändern geht.'; if (document.activeElement) document.activeElement.blur(); phTick(); }
  if (d.wahl !== undefined) { PH.wahl = +d.wahl; phSenden({ wahl: PH.wahl }); b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); phTick(); }
  if (d.farbe !== undefined) { MAL.farbe = +d.farbe; document.querySelectorAll('[data-farbe]').forEach(x => x.setAttribute('aria-pressed', x === b)); }
  if (d.breite !== undefined) { MAL.breite = +d.breite; document.querySelectorAll('[data-breite]').forEach(x => x.setAttribute('aria-pressed', x === b)); }
  if (d.zurueck) { MAL.striche.pop(); malNeu(); if (MAL.fertig) malFertig(false); }
  if (b.id === 'pv-fertig') { malFertig(!MAL.fertig); phTick(); }
});
