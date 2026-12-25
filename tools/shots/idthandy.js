/* Handyseite von „Identitäter" (screen-idt in buzzer/index.html). Der Host ist hier eine leere Seite, die kopf und
   auftrag direkt in die Ersatz-Datenbank schreibt (fbshared.js; fuer Netzabriss und Safari relay.js/fbrelay.js) -
   geprueft wird also nur das Handy, die Live-Datenbank wird nie beruehrt.
     GPU=1 node tools/shots/idthandy.js            alles, rund 3 min
     GPU=1 node tools/shots/idthandy.js ablauf     nur ein Teil: ablauf, ring, masse, pokerface, designs, netz
   Bilder: out/idthandy-*.png */
'use strict';
const path = require('path'), fs = require('fs'), http = require('http'), B = require('./basis.js'), relay = require('./relay')();
const { webkit, chromium } = require('playwright-core'), { chromiumPfad } = require('./browser.js');
const REPO = path.resolve(__dirname, '../..'), OUT = path.join(__dirname, 'out'), DB = fs.readFileSync(path.join(__dirname, 'fbshared.js'), 'utf8'), RDB = fs.readFileSync(path.join(__dirname, 'fbrelay.js'), 'utf8');
const NUR = process.argv.slice(2).filter(x => !x.startsWith('-')), dran = n => !NUR.length || NUR.includes(n);
let ok = 0, fehl = 0; const fehler = [];
const check = (n, c, i) => { c ? ok++ : fehl++; console.log((c ? 'OK   ' : 'FEHL ') + n + (i === undefined || (c && !process.env.LANG_AUS) ? '' : '  ' + JSON.stringify(i))); };
const warte = ms => new Promise(r => setTimeout(r, ms));
const bis = async (fn, ms = 4000) => { const ende = Date.now() + ms; for (;;) { try { const v = await fn(); if (v) return v; } catch {} if (Date.now() > ende) return false; await warte(60); } };

// ── Beispieldaten nach Vorgabe ──
const M = { anna: { name: 'Anna', avatar: '🦊', color: '#22C55E' }, kai: { name: 'Kai', avatar: '🐸', color: '#3B82F6' }, bert: { name: 'Bert', avatar: '🐻', color: '#F97316' }, cleo: { name: 'Cleo', avatar: '🦄', color: '#EC4899' }, lang: { name: 'Maximiliane-Alexandra III', avatar: '🐙', color: '#8B5CF6' } };
const VOR = ['Was isst du heimlich nachts vor dem Kühlschrank?', 'Welche Ausrede benutzt du am häufigsten, wenn du zu spät kommst?', 'Was würdest du als Erstes tun, wenn du einen Tag unsichtbar wärst?'];
const F = { kurz: 'Was isst du heimlich nachts?', lang: 'Du findest auf dem Heimweg einen Koffer voller Geld, einen Hamster und einen Brief an dich: Was machst du zuerst, ehrlich?' };
const T = { kurz: 'Käse. Direkt aus der Packung.', lang: 'Ich würde erst den Hamster retten, dann den Brief lesen und danach so tun, als hätte ich den Koffer nie gesehen, bis meine Mutter anruft und alles herausfindet, wie immer' };
const auf = (id, rolle, ziel, frager, frage, wort = '') => ({ id, rolle, ziel: M[ziel], frager: M[frager], frage, wort });
const A = {
  fragen: (z = 'kai') => ({ art: 'fragen', ziel: M[z], vorschlaege: VOR, max: 120 }),
  zwei: (wort = '') => ({ art: 'antworten', max: 160, aufgaben: [auf('f1', 'echt', 'anna', 'bert', F.kurz, wort), auf('f2', 'falsch', 'kai', 'cleo', 'Worüber regst du dich im Straßenverkehr am meisten auf?', wort)] }),
  eine: () => ({ art: 'antworten', max: 160, aufgaben: [auf('f1', 'falsch', 'kai', 'cleo', F.kurz)] }),
  drei: () => ({ art: 'antworten', max: 160, aufgaben: [auf('f1', 'falsch', 'kai', 'cleo', F.kurz), auf('f2', 'echt', 'anna', 'bert', F.lang), auf('f3', 'falsch', 'lang', 'bert', F.lang)] }),
  tippen: (rolle, o = {}) => ({ art: 'tippen', rolle, ziel: M.kai, frager: rolle === 'zeuge' ? M.anna : M.cleo, frage: F.kurz, antworten: [T.kurz, 'Nichts. Ich schlafe wie ein normaler Mensch.'], beide: false, wort: '', ...o }),
  // Ringtausch. Ich bin Anna (Name 0) und habe die Karte 2 geschrieben.
  ausweis: (z = 'kai') => ({ art: 'ringausweis', ziel: M[z], selbst: z === 'anna' }),
  ringtext: (z = 'kai') => ({ art: 'antworten', max: 160, aufgaben: [{ id: 'ring', rolle: z === 'anna' ? 'echt' : 'falsch', ziel: M[z], frager: { name: 'Alle' }, frage: F.lang, wort: '', ring: true }] }),
  pause: () => ({ art: 'ringpause', ziel: M.kai, selbst: false }),
  zuordnen: (n = 10) => { const l = RING.slice(0, n); return { art: 'ringzuordnen', frage: F.lang, eigen: [2, 0], namen: l, karten: l.map((_, i) => ({ als: l[(i * 3 + 1) % n] === undefined ? l[i] : l[n % 3 ? (i * 3 + 1) % n : (i + 1) % n], text: [T.lang, 'Nö.', T.kurz, 'Ich war das nicht. Und wenn, dann war es Notwehr, das kann mein Hund bezeugen.'][i % 4] })) }; },
  kette: (n, fertig) => ({ art: 'ringkette', ergebnis: { von: 4, richtig: Math.min(2, n), plus: [0, 3, 3, 9, 12, 12][n], fertig: !!fertig, schritte: [
    { als: M.kai, war: M.bert, selbst: false, eigen: false, richtig: true, tipp: '', glaubt: 0, plus: 3 }, { als: M.bert, war: M.lang, selbst: false, eigen: false, richtig: false, tipp: 'Cleo', glaubt: 0, plus: 0 }, { als: M.lang, war: M.anna, selbst: false, eigen: true, richtig: false, tipp: '', glaubt: 2, plus: 6 },
    { als: M.anna, war: M.kai, selbst: false, eigen: false, richtig: true, tipp: '', glaubt: 0, plus: 3 }, { als: M.cleo, war: M.cleo, selbst: true, eigen: false, richtig: false, tipp: '', glaubt: 0, plus: 0 }].slice(0, n) } }),
};
const RING = [M.anna, M.kai, M.bert, M.cleo, M.lang, ...[['Dieter', '🐼'], ['Eva', '🐯'], ['Frank', '🐷'], ['Gina', '🐵'], ['Hugo', '🐔']].map(x => ({ name: x[0], avatar: x[1], color: '#0EA5E9' }))];
const KONTO = { key: 'anna', ...M.anna }, WER = ['anna', 'kai', 'bert', 'cleo'];

/** Spielleitung ueber eine Schreibfunktion: erst Auftrag, dann Kopf, wie der Host. */
function leitung(setze) {
  let r = Date.now();
  const L = {
    get r() { return r; }, setze,
    async los(a, dauer = 60, o = {}) {
      r = Math.max(Date.now(), r + 1);
      const auftrag = a && { round: r, ...a }, kopf = { active: true, round: r, phase: (a || {}).art || o.phase || 'fragen', zeit: dauer ? { start: Date.now() - (o.schon || 0) * 1000, dauer } : null, runde: 1, runden: 3, art: 'normal', wer: o.wer || WER };
      L.kopf = kopf; L.auftrag = auftrag;
      if (o.kopfZuerst) { await setze('buzzer/idt/kopf', kopf); await warte(150); await setze('buzzer/idt/auftrag/anna', auftrag); }
      else { await setze('buzzer/idt/auftrag/anna', auftrag); await setze('buzzer/idt/kopf', kopf); }
      return r;
    },
    ergebnis: e => { L.auftrag = { ...L.auftrag, ergebnis: e }; return setze('buzzer/idt/auftrag/anna', L.auftrag); },
    ende: () => setze('buzzer/idt/kopf', { ...L.kopf, active: false }),
  };
  return L;
}
const HOSTSEITE = '<!doctype html><title>Host-Ersatz</title><script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js"></script><script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-database-compat.js"></script>';
/* Tastatur: Playwright hat keine. Ein eigenes visualViewport spielt sie nach - so wie iOS und Android sie melden:
   das Fenster bleibt gleich hoch, nur der sichtbare Ausschnitt schrumpft (und rutscht bei iOS nach unten). */
const TASTATUR = () => {
  const v = new EventTarget(); let h = 0, t = 0;
  Object.defineProperties(v, { height: { get: () => h || innerHeight }, width: { get: () => innerWidth }, offsetTop: { get: () => t }, offsetLeft: { get: () => 0 }, pageTop: { get: () => t }, scale: { get: () => 1 } });
  Object.defineProperty(window, 'visualViewport', { value: v, configurable: true });
  window.__tastatur = (hoehe, oben) => { h = hoehe ? innerHeight - hoehe : 0; t = oben || 0; v.dispatchEvent(new Event('resize')); };
};
/** Was liegt wo? Knopf und Pflichtteile im sichtbaren Ausschnitt, nichts laeuft seitlich ueber, Flaechen gross genug. */
const MESSEN = () => {
  const s = document.getElementById('screen-idt'), v = window.visualViewport, oben = v.offsetTop, unten = v.offsetTop + v.height, da = e => e && e.getClientRects().length > 0, r = e => e.getBoundingClientRect();
  const bef = [], drin = (n, e) => { if (da(e)) { const q = r(e); if (q.top < oben - 1 || q.bottom > unten + 1 || q.left < -1 || q.right > innerWidth + 1) bef.push(n + ' ragt raus ' + [q.top, q.bottom, q.left, q.right].map(Math.round) + ' von ' + [oben, unten, innerWidth].map(Math.round)); } };
  drin('Knopf', document.getElementById('idt-knopf')); drin('Beide falsch', document.getElementById('idt-beide')); drin('Uhr', document.getElementById('idt-uhr'));
  if (s.scrollWidth > s.clientWidth + 1 || document.documentElement.scrollWidth > innerWidth) bef.push('seitlicher Ueberlauf');
  const mitte = document.getElementById('idt-mitte'); if (mitte.scrollWidth > mitte.clientWidth + 1) bef.push('Mitte laeuft seitlich ueber');
  s.querySelectorAll('button').forEach(b => { if (da(b) && (r(b).height < 43.5 || r(b).width < 43.5)) bef.push('zu klein: ' + b.textContent.slice(0, 20) + ' ' + Math.round(r(b).height)); });
  s.querySelectorAll('.idt-blatt,.idt-platz .txt,.idt-titel,.idt-urteil,button').forEach(e => { if (da(e) && (e.scrollWidth > e.clientWidth + 2) && !e.classList.contains('idt-reiter')) bef.push('Text breiter als ' + (e.className || e.id)); });
  s.querySelectorAll('*').forEach(e => { if (da(e) && !e.closest('svg') && [...e.childNodes].some(n => n.nodeType === 3 && n.data.trim()) && parseFloat(getComputedStyle(e).fontSize) < 12) bef.push('Schrift unter 12: ' + e.textContent.slice(0, 20)); });
  const f = document.getElementById('idt-text'); if (da(f) && parseFloat(getComputedStyle(f).fontSize) < 16) bef.push('Feldschrift unter 16');
  const eng = s.classList.contains('eng'); if (da(f) && eng) { drin('Feld', f); }
  const fr = document.querySelector('#idt-frage p'); if (da(fr) && eng) drin('Frage', fr);
  const bar = document.getElementById('topbar'), u = document.getElementById('idt-schritt'); if (da(bar) && da(u) && u.textContent && r(u).right > r(bar).left) bef.push('Kopfzeile unter den Knoepfen oben');
  if (da(bar)) { const q = r(bar); [...s.querySelectorAll('button,.idt-blatt')].forEach(b => { const p = r(b), m = b.closest('.idt-mitte'), oben = m ? Math.max(p.top, r(m).top) : p.top; /* weggerollt ist nicht darunter */ if (p.right > q.left && oben < q.bottom && p.bottom > q.top) bef.push('unter der Knopfleiste: ' + (b.id || b.className)); }); }
  return { bef, scrollt: mitte.scrollHeight - mitte.clientHeight };
};

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const s = await B.start();
  const kontext = async (o = {}, tastatur) => {
    const c = await s.ctx({ viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2, ...o });
    await c.route('**/firebase-database-compat.js', r => r.fulfill({ contentType: 'application/javascript', body: DB }));
    await c.route('**/hostersatz.html', r => r.fulfill({ contentType: 'text/html', body: HOSTSEITE }));
    if (tastatur) await c.addInitScript(TASTATUR);
    await c.addInitScript(k => { if (!localStorage.getItem('buzzAccount')) localStorage.setItem('buzzAccount', JSON.stringify(k)); }, KONTO);
    const h = await c.newPage(); await h.goto(s.base + '/hostersatz.html');
    const setze = (p, w) => h.evaluate(([p, w]) => firebase.database().ref(p).set(w), [p, w]);
    await setze('buzzer/players', Object.fromEntries(Object.entries(M).map(([k, m]) => [k, { ...m, seen: Date.now() }])));
    const p = await c.newPage(); p.on('pageerror', e => fehler.push(e.message));
    await p.goto(s.base + '/buzzer/', { waitUntil: 'domcontentloaded' }); await p.waitForFunction(() => document.querySelector('#screen-lobby.active'));
    return { c, h, p, L: leitung(setze), lies: x => h.evaluate(x => window.__fbGet(x), x) };
  };
  const bild = (p, n) => p.screenshot({ path: path.join(OUT, 'idthandy-' + n + '.png') });
  const screen = p => p.evaluate(() => (document.querySelector('.screen.active') || {}).id);
  const knopf = p => p.evaluate(() => { const b = document.getElementById('idt-knopf'); return b.hidden ? '' : (b.disabled ? '-' : '+') + b.textContent; });
  const titel = p => p.evaluate(() => [...document.querySelectorAll('#screen-idt .idt-titel')].filter(e => e.getClientRects().length).map(e => e.textContent).join('|'));
  const neu = async p => { await p.reload({ waitUntil: 'domcontentloaded' }); await bis(() => p.evaluate(() => !!document.querySelector('.screen.active:not(#screen-lobby)'))); await warte(250); };
  const drueck = p => p.click('#idt-knopf');

  if (dran('ablauf')) {
    console.log('\n── Ablauf ──');
    const { c, p, L, lies, h } = await kontext(); const ant = () => lies('buzzer/idt/answers/anna');
    // FRAGEN
    let r = await L.los(A.fragen(), 60, { kopfZuerst: true });
    check('Fragen: Ziel gross, drei Vorschlaege, Knopf zu', await bis(async () => await titel(p) === 'Deine Frage an Kai') && await p.locator('.idt-vor[data-vor]').count() === 3 && (await knopf(p))[0] === '-', [await titel(p), await knopf(p)]);
    await warte(500); await bild(p, 'fragen');
    await p.click('.idt-vor >> nth=1'); check('Vorschlag steht im Feld und bleibt aenderbar', await p.inputValue('#idt-text') === VOR[1] && await knopf(p) === '+Frage stellen');
    await p.fill('#idt-text', 'Meine <b>eigene</b> & freche Frage?'); await p.click('.idt-vor >> nth=0'); check('eigener Text laesst sich zurueckholen', await p.isVisible('#idt-eigen')); await p.click('#idt-eigen'); check('eigener Text ist wieder da', await p.inputValue('#idt-text') === 'Meine <b>eigene</b> & freche Frage?');
    check('Zaehler stimmt', (await p.textContent('#idt-rest')).includes(String(120 - 35)), await p.textContent('#idt-rest'));
    check('Entwurf nach 700 ms beim Host, nicht fertig', await bis(async () => { const a = await ant(); return a && a.runde === r && a.fertig === false && a.text.startsWith('Meine <b>'); }), await ant());
    await p.fill('#idt-text', 'Letzte Fassung vor F5'); await neu(p); check('F5 vor der Drossel: Text ist noch da', await p.inputValue('#idt-text') === 'Letzte Fassung vor F5', await p.inputValue('#idt-text'));
    check('und wird nachgereicht', await bis(async () => (await ant()).text === 'Letzte Fassung vor F5'));
    await p.evaluate(() => sessionStorage.removeItem('idtEntwurf')); await neu(p); check('F5 ohne eigenen Speicher: Text kommt aus der Datenbank', await bis(async () => await p.inputValue('#idt-text') === 'Letzte Fassung vor F5'));
    await p.focus('#idt-text'); await p.keyboard.press('Enter'); check('Eingabetaste gibt nicht ab', (await ant()).fertig === false && await knopf(p) === '+Frage stellen');
    await drueck(p); check('Frage abgegeben', await bis(async () => { const a = await ant(); return a.fertig === true && a.text === 'Letzte Fassung vor F5' && a.runde === r; }) && await titel(p) === 'Deine Frage ist raus', await ant());
    await warte(400); await bild(p, 'abgegeben'); await neu(p); check('F5 nach der Abgabe: bleibt abgegeben', await titel(p) === 'Deine Frage ist raus', await titel(p));
    // ANTWORTEN, zwei Karten mit Pflichtwort
    r = await L.los(A.zwei('Gurkenwasser'), 120);
    check('Antworten: erste Karte als du selbst', await bis(async () => await titel(p) === 'Antworte als du selbst') && await p.textContent('#idt-schritt') === 'Antwort 1 von 2' && await p.inputValue('#idt-text') === '', [await titel(p), await p.textContent('#idt-schritt')]);
    const farbe1 = await p.evaluate(() => getComputedStyle(document.getElementById('idt-blatt')).backgroundColor);
    await p.click('#idt-text'); await p.type('#idt-text', 'Käse und '); check('Pflichtwort fehlt: Knopf sagt es', await knopf(p) === '-„Gurkenwasser“ fehlt noch' && /fehlt noch/.test(await p.textContent('#idt-wort')), await knopf(p));
    await warte(400); await bild(p, 'antworten-echt');
    for (const [t, soll] of [['etwas GURKENWASSER', true], ['Gurken-Wasser', true], ['des Gurkenwassers', true], ['Gurken und Wasser', false], ['Gurkenwasse', false]]) { await p.fill('#idt-text', t); check('Pflichtwort „' + t + '" -> ' + (soll ? 'drin' : 'fehlt'), await p.evaluate(() => document.getElementById('idt-wort').classList.contains('drin')) === soll); }
    await p.fill('#idt-text', 'Käse mit Gurkenwasser'); check('Knopf heisst Weiter', await knopf(p) === '+Weiter'); await p.focus('#idt-text'); await drueck(p);
    check('zweite Karte: faelschen, andere Farbe, Tastatur bleibt offen', await titel(p) === 'Fälsche Kai' && await p.evaluate(() => getComputedStyle(document.getElementById('idt-blatt')).backgroundColor) !== farbe1 && await p.evaluate(() => document.activeElement.id === 'idt-text') && await p.inputValue('#idt-text') === '');
    await warte(700); await bild(p, 'antworten-falsch');
    await p.fill('#idt-text', 'Radfahrer mit Gurkenwasser'); check('letzte Karte: Knopf gibt beide ab', await knopf(p) === '+Beide abgeben', await knopf(p));
    await p.click('[data-karte="0"]'); check('zurueckblaettern zeigt den ersten Text', await p.inputValue('#idt-text') === 'Käse mit Gurkenwasser' && await titel(p) === 'Antworte als du selbst');
    await p.fill('#idt-text', ''); check('leer geworden: wieder zu', (await knopf(p))[0] === '-'); await p.fill('#idt-text', 'Käse, Gurkenwasser, Schluss'); await p.click('[data-karte="1"]'); await neu(p);
    check('F5 auf Karte 2: Karte und beide Texte da', await titel(p) === 'Fälsche Kai' && await p.inputValue('#idt-text') === 'Radfahrer mit Gurkenwasser' && await knopf(p) === '+Beide abgeben', [await titel(p), await p.inputValue('#idt-text')]);
    await drueck(p); await drueck(p).catch(() => {}); check('beide abgegeben, Texte je Kennung', await bis(async () => { const a = await ant(); return a.fertig === true && a.runde === r && a.texte.f1 === 'Käse, Gurkenwasser, Schluss' && a.texte.f2 === 'Radfahrer mit Gurkenwasser'; }), await ant());
    // eine und drei Aufgaben
    await L.los(A.eine(), 120); check('eine Aufgabe: keine Reiter, kein Zaehler', await bis(async () => await titel(p) === 'Fälsche Kai') && !(await p.isVisible('#idt-reiter')) && await p.textContent('#idt-schritt') === ''); await p.fill('#idt-text', 'So eben'); check('eine Aufgabe: Antwort abgeben', await knopf(p) === '+Antwort abgeben');
    r = await L.los(A.drei(), 120); await bis(async () => await p.textContent('#idt-schritt') === 'Antwort 1 von 3'); check('drei Aufgaben: drei Reiter', await p.locator('.idt-reiter').count() === 3); await p.click('[data-karte="2"]'); await p.fill('#idt-text', 'drei'); check('uebersprungene Karten: Weiter statt Abgeben', await knopf(p) === '+Weiter'); await drueck(p); check('springt zur ersten offenen', await p.textContent('#idt-schritt') === 'Antwort 1 von 3'); await warte(500); await bild(p, 'antworten-drei');
    await p.fill('#idt-text', 'eins'); await drueck(p); await p.fill('#idt-text', 'zwei'); check('dann alle drei', await knopf(p) === '+Alle 3 abgeben'); await drueck(p); check('drei Texte beim Host', await bis(async () => { const a = await ant(); return a.fertig && a.texte.f1 === 'eins' && a.texte.f2 === 'zwei' && a.texte.f3 === 'drei'; }), await ant());
    // ZEITABLAUF
    r = await L.los(A.zwei(), 3); await bis(async () => await titel(p) === 'Antworte als du selbst'); await warte(1300); await p.fill('#idt-text', 'kurz vor'); await p.evaluate(() => { clearTimeout(idtTakt); idtTakt = 1; }); // die Drossel bleibt haengen: nur der Zeitablauf kann noch schicken
    check('Zeit um: Entwurf geht raus, Feld zu', await bis(async () => { const a = await ant(); return a.runde === r && a.fertig === false && a.texte.f1 === 'kurz vor'; }, 3500) && await knopf(p) === '-Zeit um, dein Text zählt' && await p.isDisabled('#idt-text') && await p.textContent('#idt-uhr') === 'Zeit um', [await ant(), await knopf(p)]); await bild(p, 'zeitum');
    await L.setze('buzzer/idt/kopf', { ...L.kopf, zeit: null }); check('Host nimmt die Zeit zurueck: weiterschreiben geht', await bis(async () => await knopf(p) === '+Weiter' && !(await p.isDisabled('#idt-text'))));
    // Bildschirm aus
    await p.fill('#idt-text', 'dann Bildschirm aus'); await p.evaluate(() => { Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }); check('Bildschirm aus: Rest geht sofort raus', (await bis(ant, 100)).texte.f1 === 'dann Bildschirm aus'); await p.evaluate(() => { delete document.visibilityState; });
    // TIPPEN
    r = await L.los(A.tippen('zeuge'), 30); check('Zeuge: Du entscheidest, zwei Plaetze, kein Beide falsch', await bis(async () => await titel(p) === 'Du entscheidest') && await p.locator('.idt-platz').count() === 2 && !(await p.isVisible('#idt-beide')) && (await knopf(p))[0] === '-'); await warte(400); await bild(p, 'tippen-zeuge');
    await p.click('[data-wahl="0"]'); check('erster Tipp ist nur markiert', await bis(async () => { const a = await ant(); return a.runde === r && a.wahl === 0 && a.fertig === false; }) && await knopf(p) === '+Ja, Platz 1 ist Kai' && await p.getAttribute('[data-wahl="0"]', 'aria-pressed') === 'true', [await ant(), await knopf(p)]); await p.click('[data-wahl="1"]'); await bild(p, 'tippen-gewaehlt'); await neu(p); check('F5: Markierung noch da', await knopf(p) === '+Ja, Platz 2 ist Kai', await knopf(p));
    await L.setze('buzzer/presence/x', { name: 'X' }); check('fremde Meldung wirft die Markierung nicht weg', await knopf(p) === '+Ja, Platz 2 ist Kai');
    await drueck(p); check('bestaetigt', await bis(async () => { const a = await ant(); return a.fertig && a.wahl === 1; }) && await titel(p) === 'Pokerface' && /Platz 2/.test(await p.textContent('#idt-klein'))); await neu(p); check('F5 nach dem Tipp: bleibt', await titel(p) === 'Pokerface' && /Platz 2/.test(await p.textContent('#idt-klein')));
    await L.ergebnis({ richtig: true, plus: 3, text: 'Platz 2 war Kai. Platz 1 kam von Bert.' }); check('Ergebnis Zeuge', await bis(async () => await titel(p) === 'Erkannt') && /\+3\s*Punkte/.test(await p.textContent('.idt-plus'))); await warte(400); await bild(p, 'ergebnis-gut'); await neu(p); check('F5 im Ergebnis', await titel(p) === 'Erkannt');
    await L.ende(); await warte(200); check('Kopf zu: Ergebnis bleibt stehen', await titel(p) === 'Erkannt' && await screen(p) === 'screen-idt'); await L.setze('buzzer/live', true); await bis(async () => await screen(p) === 'screen-buzz'); check('naechste Show hat Vorrang', await screen(p) === 'screen-buzz'); await L.setze('buzzer/live', false); await L.setze('buzzer/lobbyReset', Date.now()); check('Lobby nach dem Einrichten der naechsten Show', await bis(async () => await screen(p) === 'screen-lobby'), await screen(p));
    // Finale, Zuschauer
    r = await L.los(A.tippen('zuschauer', { beide: true, wort: 'Käse' }), 30); check('Zuschauer im Finale: dritte Wahl', await bis(async () => await titel(p) === 'Tipp mit') && await p.isVisible('#idt-beide')); await p.click('#idt-beide'); check('beide falsch', await knopf(p) === '+Ja, beide sind falsch'); check('Pflichtwort im Text unterstrichen', await p.textContent('.idt-platz mark') === 'Käse'); await warte(300); await bild(p, 'tippen-finale'); await drueck(p); check('Wahl 2 beim Host', await bis(async () => { const a = await ant(); return a.fertig && a.wahl === 2 && a.runde === r; }));
    await L.ergebnis({ richtig: false, plus: 0, text: 'Daneben. Nummer 1 war echt.' }); check('Ergebnis daneben, ohne doppeltes Wort', await bis(async () => await titel(p) === 'Daneben') && await p.textContent('.idt-urteil p') === 'Nummer 1 war echt.' && await p.textContent('.idt-plus') === 'Keine Punkte'); await warte(400); await bild(p, 'ergebnis-schlecht');
    r = await L.los(A.tippen('zuschauer', { beide: false }), 3, {}); await bis(async () => await titel(p) === 'Tipp mit'); await p.click('[data-wahl="1"]'); check('Zeit um beim Tippen: Markierung ist beim Host', await bis(async () => await p.textContent('#idt-uhr') === 'Zeit um', 4500) && (await ant()).wahl === 1 && (await ant()).runde === r, await ant()); await p.click('[data-wahl="0"]'); check('Gnadenfrist: umentscheiden geht sofort raus', (await bis(async () => { const a = await ant(); return a.wahl === 0; }, 300)) === true);
    await L.setze('buzzer/idt/kopf', { ...L.kopf, zeit: null, zu: true }); check('kopf.zu: nichts mehr waehlbar', await bis(async () => await knopf(p) === '-Zu spät, die Masken fallen') && await p.isDisabled('[data-wahl="1"]'));
    await L.ergebnis({ richtig: true, plus: 1, text: 'x' }); await bis(async () => await titel(p) === 'Richtig'); check('ein Punkt heisst Punkt', await p.textContent('.idt-plus') === '+1 Punkt', await p.textContent('.idt-plus')); await L.ende(); await warte(150); await p.evaluate(() => { idtNachBis = 0; refreshRoot(); }); check('Nachklang vorbei: Pause', await screen(p) === 'screen-wait');
    await L.los(A.tippen('zuschauer'), 1); await bis(async () => await p.textContent('#idt-uhr') === 'Zeit um', 3000); check('ohne Markierung nach Ablauf: noch waehlbar', await knopf(p) === '-Schnell, entscheide dich!' && !(await p.isDisabled('[data-wahl="0"]')), await knopf(p)); await L.ergebnis({ richtig: false, plus: 0, text: 'Kein Tipp.' }); check('ohne Tipp', await bis(async () => await titel(p) === 'Kein Tipp'));
    // Der Host schreibt den Auftrag mitten im Tippen neu (zensierte Frage)
    await L.los(A.zwei(), 60); await bis(async () => await titel(p) === 'Antworte als du selbst'); await p.fill('#idt-text', 'abcdef'); await p.evaluate(() => { const f = document.getElementById('idt-text'); f.focus(); f.setSelectionRange(3, 3); }); await L.setze('buzzer/idt/auftrag/anna/aufgaben/0/frage', 'Neue Frage?'); await bis(async () => (await p.textContent('#idt-frage p')) === 'Neue Frage?'); check('Auftrag neu geschrieben: Frage neu, Text und Cursor bleiben', await p.evaluate(() => { const f = document.getElementById('idt-text'); return f.value === 'abcdef' && f.selectionStart === 3 && document.activeElement === f; }));
    // Zwischen den Schritten, falsche Daten
    await L.los(null, 0); check('mitspielend ohne Auftrag: warten', await bis(async () => /Gleich geht/.test(await titel(p))) && await knopf(p) === ''); await warte(300); await bild(p, 'warten');
    r = await L.los(A.tippen('zeuge'), 30); await bis(async () => await titel(p) === 'Du entscheidest'); await L.setze('buzzer/idt/auftrag/anna', { ...L.auftrag, round: r - 5000 }); check('Auftrag einer fremden Runde: warten', await bis(async () => /Gleich geht/.test(await titel(p)))); await L.setze('buzzer/idt/auftrag/anna', L.auftrag); await bis(async () => await titel(p) === 'Du entscheidest'); await p.click('[data-wahl="0"]'); await L.setze('buzzer/idt/auftrag/anna', L.auftrag); await L.setze('buzzer/idt/kopf', L.kopf); check('doppelte Nachricht: Markierung bleibt', await knopf(p) === '+Ja, Platz 1 ist Kai');
    await L.setze('buzzer/idt/answers/anna', { runde: r - 1, fertig: true, wahl: 1 }); await warte(150); check('eigene Antwort aus alter Runde zaehlt nicht', await titel(p) === 'Du entscheidest' && await knopf(p) === '+Ja, Platz 1 ist Kai');
    const muell = [null, 'Text', 7, [], { round: 0 }, { art: 'tippen' }, { art: 'quatsch' }, { art: 'tippen', rolle: 'chef' }, { art: 'antworten' }, { art: 'antworten', aufgaben: [null, 3, { id: 'a.b/c' }, { rolle: 'echt' }] }, { art: 'tippen', rolle: 'zeuge' }, { art: 'fragen' }, { art: 'antworten', aufgaben: { 0: { id: 'x' }, 2: { id: 'y', rolle: 'falsch', ziel: 'Kai', frager: 5, frage: { a: 1 }, wort: null } } }, { art: 'tippen', rolle: 'zeuge', antworten: { 1: 'nur die zweite' }, ergebnis: null, ziel: { name: 9, color: 'red;}', avatar: '<i>' } }], vorher = fehler.length, sah = [];
    for (const m of muell) { r = await L.los({ art: 'fragen' }, 30); await L.setze('buzzer/idt/auftrag/anna', m && typeof m === 'object' && !Array.isArray(m) ? { round: r, ...m } : m); await warte(90); sah.push(await titel(p)); }
    check('kaputte Auftraege: kein Fehler, immer ein Bild', fehler.length === vorher && sah.every(Boolean), [sah, fehler.slice(vorher)]); check('Listen als Objekt: zwei Karten bzw. Platz 2 gefuellt', sah[12] === 'Antworte als du selbst' && await p.textContent('[data-wahl="1"] .txt') === 'nur die zweite' && await p.textContent('[data-wahl="0"] .txt') === '…', sah[12]);
    for (const k of ['x', 5, { active: true }, { active: true, wer: 'anna' }, { active: true, round: 'abc', wer: { 0: 'anna' } }, { active: true, round: 5, wer: { a: 'anna' }, zeit: 'morgen' }]) { await L.setze('buzzer/idt/kopf', k); await warte(60); } check('kaputter Kopf: kein Fehler', fehler.length === vorher, fehler.slice(vorher));
    // Einschleusen
    const X = '"><img src=x onerror="window.__xss=1"><b data-wahl=1>'; const boese = { name: X, avatar: X, color: 'red" onload="window.__xss=1' };
    await L.los({ art: 'fragen', ziel: boese, vorschlaege: [X, X + 1, X + 2], max: 120 }, 60); await warte(200); await p.click('.idt-vor >> nth=0'); await L.los({ art: 'antworten', aufgaben: [{ id: 'a"b', rolle: 'falsch', ziel: boese, frager: boese, frage: X, wort: X }, { id: 'c', rolle: 'echt', ziel: boese, frager: boese, frage: X, wort: X }] }, 60); await warte(200); await p.fill('#idt-text', X); await L.los(A.tippen('zeuge', { ziel: boese, frager: boese, frage: X, antworten: [X, 'a ' + X], wort: X, beide: true }), 60); await warte(200); await p.click('[data-wahl="1"]'); await L.ergebnis({ richtig: true, plus: X, text: X }); await warte(300);
    check('nichts eingeschleust', !(await p.evaluate(() => window.__xss)) && await p.evaluate(() => !document.querySelector('#screen-idt img')));
    // Nicht dabei
    await L.los(A.tippen('zeuge'), 30, { wer: ['kai', 'bert', 'cleo'] }); check('nicht dabei: normale Warteansicht', await bis(async () => await screen(p) === 'screen-wait'), await screen(p));
    // Worauf hoert das Handy? Alle on()-Aufrufe seit dem Laden mitschreiben.
    const p2 = await c.newPage(); await p2.addInitScript(() => { window.__hoert = []; let echt; Object.defineProperty(window, 'firebase', { configurable: true, get: () => echt, set(v) { echt = v; let dbf; Object.defineProperty(v, 'database', { configurable: true, get: () => dbf, set(f) { const huelle = r => new Proxy(r, { get: (t, k) => { const w = t[k]; if (k === 'on') return (e, cb) => { window.__hoert.push(t.__pfad); return w.call(t, e, cb); }; if (k === 'child') return x => { const n = w.call(t, x); return huelle(Object.assign({}, n, { __pfad: t.__pfad + '/' + x })); }; return w; } }); dbf = Object.assign(() => { const d = f(); return { ...d, ref: q => huelle(Object.assign({}, d.ref(q), { __pfad: q || '' })) }; }, { ServerValue: f.ServerValue }); } }); } }); });
    await L.los(A.zwei(), 60); await p2.goto(s.base + '/buzzer/', { waitUntil: 'domcontentloaded' }); await bis(async () => await titel(p2) === 'Antworte als du selbst'); const h2 = (await p2.evaluate(() => window.__hoert)).filter(x => /idt/.test(x) || x === 'buzzer' || x === 'buzzer/players');
    check('hoert nur auf Kopf, eigenen Auftrag, eigene Antwort', [...new Set(h2)].sort().join() === 'buzzer/idt/answers/anna,buzzer/idt/auftrag/anna,buzzer/idt/kopf', h2); await p2.close();
    // Profil offen, waehrend die Zeit laeuft; Anmelden mitten in der Phase
    r = await L.los(A.zwei(), 5); await bis(async () => await p.inputValue('#idt-text') === ''); await p.fill('#idt-text', 'vor dem Profil'); await p.evaluate(() => { clearTimeout(idtTakt); idtTakt = 1; openProfile(); }); check('Profil offen: Zeitablauf schickt trotzdem', await bis(async () => { const a = await ant(); return a.runde === r && a.texte.f1 === 'vor dem Profil'; }, 6500) && await screen(p) === 'screen-profile'); await p.evaluate(() => closeProfile()); check('Profil zu: Text steht noch da', await titel(p) === 'Antworte als du selbst' && await p.inputValue('#idt-text') === 'vor dem Profil');
    await L.los(A.zwei(), 60); await p.evaluate(() => { localStorage.setItem('buzzAccount', '{}'); }); await p.reload({ waitUntil: 'domcontentloaded' }); await warte(600); check('abgemeldet: Anmeldung', await screen(p) === 'screen-login'); await p.evaluate(k => loginAs(k, '12345'), KONTO); check('Anmelden mitten im Schreiben fuehrt sofort zur Karte', await bis(async () => await titel(p) === 'Antworte als du selbst'));
    // Spaetes Echo eines zweiten Handys
    await L.los(A.zwei(), 60); await bis(async () => await p.inputValue('#idt-text') === ''); await p.fill('#idt-text', 'mein Text'); await L.setze('buzzer/idt/answers/anna', { runde: L.r, fertig: false, texte: { f1: 'alter Stand' } }); await warte(150); check('altes Echo ueberschreibt nicht, was gerade getippt wird', await p.inputValue('#idt-text') === 'mein Text');
    await h.close(); await c.close();
  }

  if (dran('ring')) {
    console.log('\n── Ringtausch ──');
    const { c, p, L, lies } = await kontext({ viewport: { width: 360, height: 640 } }); const ant = () => lies('buzzer/idt/answers/anna'), paare = async () => ((await ant()) || {}).paare || {};
    const text = () => p.evaluate(() => document.getElementById('screen-idt').innerText), voll = () => p.evaluate(() => [...document.querySelectorAll('#idt-tafel .idt-steckt')].map(e => e.classList.contains('eigen') ? '-' : (e.querySelector('.drin b') || { textContent: '' }).textContent).join()), dran = () => p.evaluate(() => Number((document.querySelector('[aria-current][data-ringkarte]') || { dataset: { ringkarte: -1 } }).dataset.ringkarte));
    await L.los(A.ausweis(), 0); check('Ausweis: wer man jetzt ist', await bis(async () => await titel(p) === 'Kai') && /Du bist jetzt/.test(await text()) && (await knopf(p)) === ''); await warte(300); await bild(p, 'ring-ausweis');
    await L.los(A.ausweis('anna'), 0); check('eigener Ausweis', await bis(async () => /dein eigener/.test(await text())));
    // Wer sich selbst hat, darf am Handy nicht auffallen: gleiche Farbe, gleiches Bild, nur der Text ist anders
    const aussehen = () => p.evaluate(() => [getComputedStyle(document.getElementById('idt-blatt')).backgroundColor, !!document.querySelector('#idt-rolle .maske'), document.getElementById('idt-schreiben').dataset.rolle].join()), farben = [];
    for (const z of ['kai', 'anna']) { const r = await L.los(A.ringtext(z), 90); await bis(async () => await titel(p) === 'Du bist jetzt ' + M[z].name); farben.push(await aussehen()); if (z === 'kai') await bild(p, 'ring-schreiben'); await p.fill('#idt-text', 'Text als ' + z); check('Schreiben als ' + z + ': ein Knopf, kein Reiter', await knopf(p) === '+Antwort abgeben' && !(await p.isVisible('#idt-reiter'))); await neu(p); check('F5: Text da', await p.inputValue('#idt-text') === 'Text als ' + z); await drueck(p); check('abgegeben unter ring', await bis(async () => { const a = await ant(); return a.fertig && a.runde === r && a.texte.ring === 'Text als ' + z; }), await ant()); }
    check('Schreibkarte sieht mit eigenem Ausweis genauso aus', farben[0] === farben[1], farben);
    await L.los(A.pause(), 0); check('beim Vorlesen: Pokerface, kein Knopf', await bis(async () => await titel(p) === 'Pokerface') && (await knopf(p)) === '' && !/Kai/.test(await text())); await bild(p, 'ring-pause');
    // Zuordnen mit neun Karten auf 360 px
    let r = await L.los(A.zuordnen(10), 120); check('zehn Karten, neun Namen, eigene Karte zu', await bis(async () => await titel(p) === 'Wer steckt in wem?') && await p.locator('[data-ringkarte]').count() === 9 && await p.locator('[data-ringname]').count() === 9 && !(await p.isVisible('[data-ringname="0"]')) && /Das hast du geschrieben/.test(await text()) && await knopf(p) === '-Noch 9 offen', [await knopf(p)]);
    await warte(300); await bild(p, 'ring-zuordnen'); await p.click('[data-ringname="1"]'); check('Name haengt an der ersten Karte, die naechste ist dran', (await voll()).startsWith('Kai,') && await dran() === 1 && await knopf(p) === '-Noch 8 offen', [await voll(), await dran()]);
    await p.click('[data-ringname="4"]'); check('eigene Karte wird uebersprungen', await dran() === 3, await dran()); check('Entwurf beim Host, nicht fertig', await bis(async () => { const a = await ant(); return a && a.runde === r && a.fertig === false && a.paare.k0 === 1 && a.paare.k1 === 4; }), await ant());
    await p.click('[data-ringname="1"]'); check('vergebener Name auf leere Karte: wandert um', /^,Maximiliane-Alexandra III,-,Kai,/.test(await voll()), await voll()); await p.click('[data-ringkarte="1"]'); await p.click('[data-ringname="1"]'); check('auf volle Karte: die beiden tauschen', /^,Kai,-,Maximiliane-Alexandra III,/.test(await voll()), await voll());
    await p.click('[data-ringkarte="1"]'); await p.click('[data-ringname="1"]'); check('noch einmal antippen nimmt ihn weg', /^,,-,Maxi/.test(await voll()), await voll()); await neu(p); check('F5: Zuordnung bleibt', /^,,-,Maxi/.test(await voll()), await voll());
    await p.evaluate(() => sessionStorage.removeItem('idtEntwurf')); await neu(p); check('F5 ohne eigenen Speicher: Zuordnung kommt aus der Datenbank', await bis(async () => /^,,-,Maxi/.test(await voll())), await voll());
    for (const j of [1, 2, 3, 5, 6, 7]) { const n = p.locator(`[data-ringname="${j}"]:not(.weg):not([aria-pressed="true"])`); if (await n.count()) await n.click(); } await warte(500); await bild(p, 'ring-zuordnen-halb'); const f = p.locator('[data-ringname]:not(.weg):not([aria-pressed="true"])'); const vor = await f.count(); await f.first().click(); const v = (await voll()).split(',').filter(x => x !== '-');
    check('bleibt ein Name uebrig, haengt er sich selbst an', vor === 2 && v.every(Boolean) && new Set(v).size === 9 && await knopf(p) === '+Fertig, so abgeben', [vor, v, await knopf(p)]); await warte(400); await bild(p, 'ring-zuordnen-voll');
    const rollt = await p.evaluate(() => { const m = document.getElementById('idt-mitte'); m.scrollTop = 200; return m.scrollTop; }); await L.setze('buzzer/presence/y', { name: 'Y' }); await warte(200); check('fremde Meldung laesst Auswahl und Rollstand stehen', await p.evaluate(() => document.getElementById('idt-mitte').scrollTop) === rollt && (await voll()).split(',').filter(x => x !== '-').every(Boolean));
    await drueck(p); check('abgegeben, jeder Name einmal, nie der eigene', await bis(async () => { const a = await ant(), w = Object.values(a.paare || {}); return a.fertig && a.runde === r && w.length === 9 && new Set(w).size === 9 && !w.includes(0) && a.paare.k2 === undefined; }) && await titel(p) === 'Alles zugeordnet', await ant()); await neu(p); check('F5 danach: bleibt abgegeben', await titel(p) === 'Alles zugeordnet');
    r = await L.los(A.zuordnen(4), 3); await bis(async () => await titel(p) === 'Wer steckt in wem?'); check('neue Runde faengt leer an', await voll() === ',,-,', await voll()); await p.click('[data-ringname="1"]'); check('Zeit um: halbe Zuordnung zaehlt, alles zu', await bis(async () => { const a = await ant(); return a.runde === r && a.fertig === false && a.paare.k0 === 1; }, 5000) && await bis(async () => await knopf(p) === '-Zeit um, deine Namen zählen', 5000) && await p.isDisabled('[data-ringname="2"]'), [await ant(), await knopf(p)]);
    for (const k of [A.zuordnen(4)].flatMap(a => [{ ...a, namen: a.namen.slice(1) }, { ...a, eigen: [9, 0] }, { ...a, karten: null }])) { await L.los(k, 0); await warte(150); } check('kaputter Auftrag: Wartebild statt Absturz', /Gleich geht/.test(await titel(p)));
    // Kette: immer nur, was der Host schickt
    r = await L.los(A.kette(0), 0); check('Kette noch leer: Blick zur Leinwand', await bis(async () => await titel(p) === 'Schau zur Leinwand')); const zeig = async (n, fertig) => { await L.setze('buzzer/idt/auftrag/anna', { round: r, ...A.kette(n, fertig) }); await warte(200); return text(); };
    let q = await zeig(1); check('Schritt 1: enttarnt', /Enttarnt: 1 von 4/i.test(q) && /In Kai steckte Bert/.test(q) && /\+3/.test(q), q); q = await zeig(2); check('Schritt 2: daneben, mit eigenem Tipp', /Daneben/i.test(q) && /Du dachtest: Cleo/.test(q)); q = await zeig(3); check('Schritt 3: eigene Karte mit Hereingelegten', /Reingelegt/i.test(q) && /2 hielten/.test(q) && /\+6/.test(q), q); await bild(p, 'ring-kette'); q = await zeig(5, true); check('am Ende die Bilanz', /Dein Finale: \+12/i.test(q) && /Cleo war wirklich Cleo/.test(q), q); await bild(p, 'ring-bilanz');
    await c.close();
  }

  if (dran('masse')) {
    console.log('\n── Geraetegroessen (mit und ohne Tastatur) ──');
    // Breite, Hoehe des sichtbaren Bereichs im Browser, Hoehe der Tastatur
    const GERAETE = [['se1', 320, 568, 260], ['se1-safari', 320, 460, 216], ['android-klein', 360, 616, 270], ['iphone15', 393, 660, 300], ['pixel7', 412, 785, 310], ['promax', 430, 932, 336], ['tablet', 768, 954, 320], ['quer-se1', 568, 320, 190], ['quer-iphone', 734, 343, 200], ['quer-pixel', 863, 360, 210]];
    const { c, p, L } = await kontext({ deviceScaleFactor: 1 }, true);
    const lang = { frage: F.lang, antworten: [T.lang.slice(0, 160), T.lang.slice(0, 158)], beide: true, wort: 'Donaudampfschifffahrtsgesellschaft', ziel: M.lang };
    const LAGEN = [['fragen', () => A.fragen('lang')], ['antworten', () => A.drei()], ['antworten-wort', () => ({ ...A.zwei('Donaudampfschifffahrtsgesellschaft'), aufgaben: A.zwei('Donaudampfschifffahrtsgesellschaft').aufgaben.map(t => ({ ...t, ziel: M.lang, frage: F.lang })) })], ['tippen-kurz', () => A.tippen('zeuge')], ['tippen-lang', () => A.tippen('zeuge', lang)], ['poker', () => A.tippen('echt')], ['ausweis', () => A.ausweis('lang')], ['ringtext', () => A.ringtext('lang')], ['zuordnen', () => A.zuordnen(10)], ['zuordnen-drei', () => A.zuordnen(3)], ['kette', () => A.kette(3)], ['kette-ende', () => A.kette(5, true)], ['ergebnis', () => A.tippen('zeuge', { ergebnis: { richtig: false, plus: 0, text: 'Reingefallen auf Maximiliane-Alexandra III. Platz 1 war Kai, und der ganze Tisch hat es gewusst.' } })]];
    for (const [g, w, h, taste] of GERAETE) {
      await p.setViewportSize({ width: w, height: h }); let bef = [], rollt = {};
      for (const [n, a] of LAGEN) {
        await p.evaluate(() => __tastatur(0)); await L.los(a(), 90); await bis(() => p.evaluate(r => idtRunde === r && !!idtGebaut, L.r)); if (/tippen/.test(n)) { await bild(p, `masse-${g}-${n}`); await p.click('[data-wahl="0"]', { timeout: 3000 }); } if (n === 'antworten') await p.click('[data-karte="2"]'); await warte(380);
        const m = await p.evaluate(MESSEN); bef.push(...m.bef.map(x => n + ': ' + x)); if (m.scrollt > 2) rollt[n] = m.scrollt; await bild(p, `masse-${g}-${n}`);
        if (n === 'zuordnen') { const l = await p.evaluate(() => { const m = document.getElementById('idt-mitte').getBoundingClientRect(), k = document.getElementById('idt-namen').getBoundingClientRect(); return [Math.round(m.height), Math.round(k.height), document.querySelectorAll('[data-ringname]').length]; }); if (l[2] !== 9 || l[0] < 120) bef.push('zuordnen: nur ' + l[0] + ' px fuer die Aussagen, Namen ' + l[1]); }
        if (/fragen|antworten|ringtext/.test(n)) for (const oben of [0, 60]) { await p.evaluate(([t, o]) => { document.getElementById('idt-text').focus(); __tastatur(t, o); }, [taste, oben]); await warte(120); const k = await p.evaluate(MESSEN); bef.push(...k.bef.map(x => n + ' Tastatur ' + oben + ': ' + x)); if (!oben) await bild(p, `masse-${g}-${n}-tastatur`); }
      }
      check(`${g} ${w}x${h}`, !bef.length, bef); if (Object.keys(rollt).length) console.log('       scrollt in der Mitte (px): ' + JSON.stringify(rollt));
    }
    await c.close();
  }

  if (dran('pokerface')) {
    console.log('\n── Pokerface: Echter und Faelscher ──');
    const { c, p, L } = await kontext({ reducedMotion: 'reduce' }); const bilder = {}, html = {};
    await p.evaluate(() => { const n = Date.now(); window.__jetzt = Math.floor(n / 7000) * 7000 + 3000; Date.now = () => window.__jetzt; });
    for (const rolle of ['echt', 'faelscher', 'echt', 'faelscher']) { await L.los(A.tippen(rolle, { beide: true, wort: 'Gurkenwasser' }), 0); await bis(async () => await titel(p) === 'Pokerface'); await warte(300); (bilder[rolle] = bilder[rolle] || []).push((await p.screenshot()).toString('base64')); html[rolle] = await p.evaluate(() => document.getElementById('screen-idt').outerHTML); }
    check('Bild fuer Bild gleich (alle Bildpunkte)', new Set([...bilder.echt, ...bilder.faelscher]).size === 1); check('auch das Markup verraet nichts', html.echt === html.faelscher && !/echt|faelscher|fälscher/i.test(html.echt.replace(/<div id="idt-schreiben"[\s\S]*?<div id="idt-tafel"/, '')), html.echt.match(/.{20}(echt|fälscher).{20}/i));
    await bild(p, 'pokerface');
    await L.los(A.tippen('zuschauer'), 0); await bis(async () => await titel(p) === 'Tipp mit'); await p.click('[data-wahl="0"]'); await drueck(p); await warte(300);
    const anders = await p.evaluate(async ([a, b]) => { const lade = x => new Promise(ok => { const i = new Image(); i.onload = () => { const k = document.createElement('canvas'); k.width = i.width; k.height = i.height; const g = k.getContext('2d'); g.drawImage(i, 0, 0); ok(g.getImageData(0, 0, i.width, i.height)); }; i.src = 'data:image/png;base64,' + x; }); const [x, y] = await Promise.all([lade(a), lade(b)]); let n = 0; for (let i = 0; i < x.data.length; i += 4) if (Math.abs(x.data[i] - y.data[i]) + Math.abs(x.data[i + 1] - y.data[i + 1]) + Math.abs(x.data[i + 2] - y.data[i + 2]) > 40) n++; return n / (x.data.length / 4); }, [bilder.echt[0], (await p.screenshot()).toString('base64')]);
    check('wer getippt hat, sieht bis auf eine kleine Zeile dasselbe', anders < .01, +(anders * 100).toFixed(2) + ' %');
    const s1 = await p.textContent('#idt-spruch'); await p.evaluate(() => { window.__jetzt += 7000; }); check('Spruch wechselt', await bis(async () => await p.textContent('#idt-spruch') !== s1, 1500));
    for (const [rolle, plus] of [['echt', 2], ['faelscher', 0]]) { await L.los(A.tippen(rolle, { ergebnis: { richtig: true, plus, text: 'Cleo hat Kai erkannt.' } }), 0); await warte(250); check('Ergebnis ' + rolle, await titel(p) === (plus ? 'Punkte für dich' : 'Leer ausgegangen'), await titel(p)); }
    await c.close();
  }

  if (dran('designs')) {
    console.log('\n── Alle Richtungen: Masse und Schriftkontrast ──');
    const { c, p, L } = await kontext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 1, reducedMotion: 'reduce' }, true), keys = ['', ...await p.evaluate(() => DESIGN_THEMES.map(t => t.key))];
    const LAGEN = [['fragen', A.fragen()], ['falsch', A.drei()], ['wort', A.zwei('Gurkenwasser')], ['tippen', A.tippen('zeuge', { beide: true, wort: 'Käse' })], ['poker', A.tippen('echt')], ['ausweis', A.ausweis()], ['zuordnen', A.zuordnen(7)], ['kette', A.kette(3)], ['ergebnis', A.tippen('zeuge', { ergebnis: { richtig: true, plus: 3, text: 'Platz 2 war Kai.' } })]];
    /* Kontrast an den echten Bildpunkten: Element aufnehmen, Schrift ausblenden, noch einmal aufnehmen; der Grund ist das zweite
       Bild, die Schriftfarbe kommt aus dem Stil samt Deckkraft. Gemessen wird gegen den unguenstigsten von 5 % der Punkte. */
    const KONTRAST = async bild => {
      const i = new Image(); await new Promise(ok => { i.onload = ok; i.src = 'data:image/png;base64,' + bild; }); const k = document.createElement('canvas'); k.width = i.width; k.height = i.height; const g = k.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0);
      const lum = c => { const [r, gg, b] = c.map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * gg + .0722 * b; }, aus = [];
      document.querySelectorAll('#screen-idt *').forEach(e => {
        if (e.closest('svg,.nur-vorlesen,.idt-bild,mark,.idt-steckt .wer,.idt-namen i,.idt-pass i') || ![...e.childNodes].some(n => n.nodeType === 3 && n.data.trim()) && e.id !== 'idt-text') return; const bereich = document.createRange(); bereich.selectNodeContents([...e.childNodes].find(n => n.nodeType === 3 && n.data.trim()) || e); let q = (e.id === 'idt-text' ? e : bereich).getBoundingClientRect(); if (e.matches('.nr')) { const k = e.getBoundingClientRect(), o = Math.max(q.top, k.top), u = Math.min(q.bottom, k.bottom); q = new DOMRect(q.left, o, q.width, u - o); } if (e.matches('.idt-stempel')) q = new DOMRect(q.left + q.width * .2, q.top + q.height * .35, q.width * .6, q.height * .3); if (!q.width || q.top < 0 || q.bottom > innerHeight) return;
        const m = e.closest('.idt-mitte'), mq = m && m.getBoundingClientRect(); if (m && (q.bottom > mq.bottom + 1 || q.top < mq.top - 1)) return;
        const st = getComputedStyle(e), f = (st.color.match(/[\d.]+/g) || []).map(Number), a = f.length > 3 ? f[3] : 1, d = g.getImageData(Math.max(0, q.left + 1), q.top + 1, Math.max(1, Math.min(q.width - 2, innerWidth - q.left - 2)), Math.max(1, q.height - 2)).data, w = [];
        for (let j = 0; j < d.length; j += 28) { const b = [d[j], d[j + 1], d[j + 2]], v = b.map((x, n) => f[n] * a + x * (1 - a)), l1 = lum(v), l2 = lum(b); w.push((Math.max(l1, l2) + .05) / (Math.min(l1, l2) + .05)); }
        w.sort((x, y) => x - y); const wert = w[Math.floor(w.length * .05)] || 99, gross = parseFloat(st.fontSize) >= 24; if (wert < (gross ? 3 : 4.5)) aus.push((e.id || e.className || e.tagName) + ' ' + wert.toFixed(1));
      }); return [...new Set(aus)];
    };
    const reihen = []; await L.los(A.fragen(), 90); await warte(600); // einmal vorwaermen, sonst ist das erste Bild noch in der Einblendung
    for (const k of keys) {
      await L.setze('design', k || null); await warte(150); await p.evaluate(() => document.fonts.ready); const bef = []; const zeile = [];
      for (const [n, a] of LAGEN) {
        await L.los(a, 90); await bis(() => p.evaluate(r => idtRunde === r && !!idtGebaut, L.r)); if (n === 'tippen') await p.click('[data-wahl="1"]'); if (n === 'zuordnen') { for (const j of [1, 4]) await p.click(`[data-ringname="${j}"]`); } if (n === 'wort') { await p.click('[data-karte="1"]'); await p.fill('#idt-text', 'Text mit Gurkenwasser'); } await p.evaluate(() => document.fonts.ready); await warte(90);
        const m = await p.evaluate(MESSEN); bef.push(...m.bef.map(x => n + ': ' + x)); const voll = await p.screenshot(); zeile.push(voll.toString('base64'));
        const st = await p.addStyleTag({ content: '#screen-idt *{-webkit-text-fill-color:transparent !important;text-shadow:none !important;-webkit-text-stroke:0 !important;caret-color:transparent !important;transition:none !important}#screen-idt ::placeholder{color:transparent !important}' }); const ohne = (await p.screenshot()).toString('base64'); await st.evaluate(e => e.remove()); bef.push(...(await p.evaluate(KONTRAST, ohne)).map(x => n + ' Kontrast ' + x));
      }
      check('Richtung ' + (k || 'Studio-Blau'), !bef.length, bef); reihen.push([k || '–', zeile]);
    }
    const bogen = await c.newPage(); await bogen.setViewportSize({ width: 1920, height: 700 });
    for (let i = 0; i < reihen.length; i += 6) { await bogen.setContent('<body style="margin:0;background:#777;font:700 20px sans-serif">' + reihen.slice(i, i + 6).map(([k, z]) => '<div style="display:flex;gap:4px;margin:4px"><b style="width:30px">' + k + '</b>' + z.map(b => '<img width="205" src="data:image/png;base64,' + b + '">').join('') + '</div>').join('')); await warte(150); await bogen.screenshot({ path: path.join(OUT, `idthandy-designs-${i / 6 + 1}.png`), fullPage: true }); }
    await c.close();
  }

  if (dran('netz')) {
    console.log('\n── Netzabriss und Safari-Engine (relay.js) ──');
    const TYP = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.gif': 'image/gif' };
    const srv = http.createServer((q, r) => { if (relay.handle(q, r)) return; let x = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (x.endsWith('/')) x += 'index.html'; const f = path.join(REPO, x); if (!f.startsWith(REPO) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYP[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
    await new Promise(r => srv.listen(0, '127.0.0.1', r)); const base = 'http://127.0.0.1:' + srv.address().port, stub = RDB.split('__BASIS__').join(base);
    relay.set('buzzer/players', { anna: { ...M.anna, seen: Date.now() } });
    for (const [name, start] of [['Chromium', () => chromium.launch({ executablePath: chromiumPfad() })], ['WebKit', () => webkit.launch()]]) {
      let br; try { br = await start(); } catch (e) { console.log('     ' + name + ' nicht vorhanden, uebersprungen: ' + String(e.message).split('\n')[0]); continue; }
      const c = await br.newContext({ viewport: { width: 375, height: 667 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2, locale: 'de-DE' }); c.setDefaultTimeout(8000);
      await c.addInitScript(([k, n]) => { window.__geraet = n; if (!localStorage.getItem('buzzAccount')) localStorage.setItem('buzzAccount', JSON.stringify(k)); }, [KONTO, name]);
      await c.route('**/firebase-database-compat.js', r => r.fulfill({ contentType: 'application/javascript', body: stub })); await c.route('**/firebase-app-compat.js', r => r.fulfill({ contentType: 'application/javascript', body: 'window.firebase={apps:[],initializeApp(){return {}}};' }));
      const p = await c.newPage(); p.on('pageerror', e => fehler.push(name + ': ' + e.message)); const L = leitung(async (x, w) => relay.set(x, w)), ant = () => relay.get('buzzer/idt/answers/anna'); relay.set('buzzer/idt', null);
      const r = await L.los(A.zwei('Gurkenwasser'), 120); await p.goto(base + '/buzzer/', { waitUntil: 'domcontentloaded' }); await bis(async () => await titel(p) === 'Antworte als du selbst'); await warte(500); await bild(p, 'netz-' + name);
      await p.tap('#idt-text'); await p.fill('#idt-text', 'online Gurkenwasser'); await bis(() => (ant() || {}).texte); relay.offline(name, true); await bis(() => p.isVisible('#conn.show')); await p.fill('#idt-text', 'offline getippt, Gurkenwasser'); await p.tap('#idt-knopf'); await p.fill('#idt-text', 'als Kai offline Gurkenwasser'); await warte(900);
      check(name + ': offline kommt nichts an, Text bleibt', ant().texte.f1 === 'online Gurkenwasser' && await p.inputValue('#idt-text') === 'als Kai offline Gurkenwasser'); check(name + ': Hinweis passt zum Spiel', /dein Text bleibt da/.test(await p.textContent('#conn'))); await bild(p, 'offline-' + name);
      await p.tap('#idt-knopf'); await warte(200); check(name + ': offline abgegeben sagt, dass es noch wartet', /Keine Verbindung/.test(await p.textContent('#idt-klein')), await p.textContent('#idt-klein')); relay.offline(name, false);
      check(name + ': nach der Rueckkehr ist alles beim Host', await bis(() => { const a = ant(); return a && a.fertig && a.runde === r && a.texte.f1 === 'offline getippt, Gurkenwasser' && a.texte.f2 === 'als Kai offline Gurkenwasser'; }), ant()); check(name + ': Hinweis verschwindet', await bis(async () => /Leinwand/.test(await p.textContent('#idt-klein'))));
      // offline abgeben, dann laedt das Handy die Seite neu, bevor das Netz zurueck ist: der Schreibvorgang im Speicher ist weg
      const r2 = await L.los(A.fragen(), 120); await bis(async () => await titel(p) === 'Deine Frage an Kai'); relay.offline(name, true); await bis(() => p.isVisible('#conn.show')); await p.fill('#idt-text', 'Offline gestellt?'); await p.tap('#idt-knopf'); await warte(200); await p.reload({ waitUntil: 'domcontentloaded' }); await warte(500); relay.offline(name, false); check(name + ': offline abgegeben, F5, Netz zurueck: kommt an', await bis(() => { const a = ant(); return a && a.runde === r2 && a.fertig && a.text === 'Offline gestellt?'; }, 9000), ant()); check(name + ': und zeigt es als abgegeben', await bis(async () => await titel(p) === 'Deine Frage ist raus', 6000), await titel(p));
      await L.los(A.tippen('zeuge', { beide: true }), 30); await bis(async () => await titel(p) === 'Du entscheidest'); await p.tap('[data-wahl="1"]'); check(name + ': tippen per Finger', await knopf(p) === '+Ja, Platz 2 ist Kai'); await warte(300); await bild(p, 'tippen-' + name); relay.delay(name, 600); await p.tap('#idt-knopf'); check(name + ': langsame Leitung, Tipp kommt an', await bis(() => { const a = ant(); return a && a.fertig && a.wahl === 1; })); relay.delay(name, 0);
      await br.close();
    }
    srv.closeAllConnections(); srv.close();
  }

  check('keine JS-Fehler', !fehler.length, fehler.slice(0, 5)); console.log(`\n${ok} OK, ${fehl} FEHL`);
  await s.ende(); process.exit(fehl ? 1 : 0);
})().catch(e => { console.log('ABBRUCH', String(e.stack || e).slice(0, 900)); process.exit(1); });
