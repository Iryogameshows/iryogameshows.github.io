// @ts-check
/* ═══ GEMEINSAMER UNTERBAU FUER „ZUM ERSTEN, ZUM DUEMMSTEN!“ UND „VERSCHLIMMBESSERT!“ ═══
   Beide Spiele laufen gleich: feste Schritte mit eigener Uhr, die Handys tippen, die Leinwand zeigt. Was sich
   unterscheidet (Regeln, Buehne, Auftraege), steht in js/zed.js und js/vsb.js; Uhr, Handy-Kanal, Anhalten,
   Neuladen, Pause und Steuerfenster stehen einmal hier.

   Warum so:
   - Jeder Schritt laeuft von selbst ab. Nur die Runde der Ankommenden („intro") wartet auf den Host. Verworfen: Knopf
     je Schritt wie in den Quizshows, denn hier spielt der Host mit (js/mitspielen.js).
   - Kein Undo: ein Gebot oder ein Bild laesst sich nicht ehrlich zuruecknehmen, wenn es alle gesehen haben.
   - Die Leinwand ist gewoehnlicher DOM, gespiegelt wie bei den Quizshows, bewegt nur mit CSS (BAUPLAN 4.8).
     Masse in Punkten einer 1920er Buehne: calc(var(--u) * n), siehe partiePx.
   ════════════════════════════════════════════════════════════════════════ */

/** @typedef {{uid:string,key:string,label:string,name:string,avatar:any,color:any,score:number}} PartieSpieler */
/** @typedef {{id:string,name:string,kurz:string,min:number,max:number,neu:() => any,start:(s:any) => void,weiter:(s:any) => void,kopf?:(s:any) => any,auftrag:(s:any,p:PartieSpieler) => any,
 *   eingabe:(s:any,p:PartieSpieler,e:any) => any,neuEingabe?:(s:any) => void,offen:(s:any) => boolean,fertig:(s:any,p:PartieSpieler) => boolean,buehne:(s:any) => string,schritt:(s:any) => string,geheim:(s:any) => string,
 *   ansage?:(s:any) => string,anleitung:() => string[],musik:any,schrift:string[],jetzt?:string[],klang?:(s:any) => void,pausen?:(s:any) => boolean}} PartieSpiel */

const PARTIE_SPERRE = 700;     // ms nach einem Wechsel zaehlt kein Knopfdruck, er meinte noch das Bild davor
const PARTIE_NACHLAUF = 600;   // ms nach Ablauf, damit das langsamste Handy noch ankommt
/** @type {Record<string,any>} */
const PARTIEN = {};

/** Laenge in Buehnenpunkten. @param {number} n */
function partiePx(n){ return `calc(var(--u)*${Math.round(n * 10) / 10})`; }
/** Davids Ansagen, die es schon gibt: vendor/stimme/<spiel>-<key>.mp3. Texte dazu: Documents/coding/gameshows/Neuvertonung.
 *  Fehlt eine, bleibt es still. @type {Record<string,string[]>} */
const PARTIE_STIMMEN = { zed: 'willkommen runde1 runde finale markt1 markt2 markt_finale auktion stand1 stand2 ehrung hl_verpasst hl_dumm hl_luegner hl_schnapp ende'.split(' '),
  vsb: 'willkommen runde1 runde finale versauen1 versauen2 titel1 titel2 bild stand1 stand2 wahl ehrung ende'.split(' ') };
/** @type {HTMLAudioElement|null} */ let partieStimme = null;
function partieStimmeAus(){ if (partieStimme) partieStimme.pause(); partieStimme = null; }
function partieSpricht(){ return !!partieStimme && !partieStimme.paused && !partieStimme.ended; }
/** @param {string} id @param {string} key */
function partieSagen(id, key){
  partieStimmeAus();
  if (!key || !SFX.enabled || !PARTIE_STIMMEN[id].includes(key)) return;
  partieStimme = new Audio(`vendor/stimme/${id}-${key}.mp3?v=1`);
  partieStimme.play().catch(() => {});   // gesperrter Ton oder fehlende Datei: das Spiel geht ohne weiter
}
/** Zufaellige Reihenfolge, ohne die Vorlage zu aendern. @template T @param {T[]} l @returns {T[]} */
function partieMischen(l){ const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
/** Getippter Text: eine Zeile, begrenzt. @param {any} t @param {number} max */
function partieText(t, max){ return typeof t === 'string' ? t.replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max) : ''; }
/** Zwei Texte, die alle fuer denselben halten wuerden. @param {string} a @param {string} b */
function partieGleich(a, b){ const g = (/** @type {string} */ t) => t.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, ''); return g(a) === g(b); }

/** @param {PartieSpiel} o */
function partie(o){
  const id = o.id, basis = () => ({ active: false, /** @type {PartieSpieler[]} */ players: [], phase: 'intro', start: 0, bis: 0, haltRest: -1, round: 0, /** @type {Record<string,any>} */ eingaben: {}, /** @type {Record<string,boolean>} */ pause: {}, bericht: '' });
  let s = /** @type {any} */ (Object.assign(basis(), o.neu())), wecker = 0, uhr = 0, letzteHtml = '', altRest = -1;
  const ende = () => s.phase === 'done', schrift = o.schrift.map(x => `<link rel="stylesheet" href="${FONT_BASE}${x}">`).join('');
  const kanal = makeRoundChannel('buzzer/' + id, 'answers', roh => {
    if (!s.active || !o.offen(s)) return;
    let neu = false;
    s.players.forEach((/** @type {PartieSpieler} */ p) => {
      const e = roh && roh[p.key];
      if (!e || typeof e !== 'object' || e.runde !== s.round || s.pause[p.uid]) return;
      const v = o.eingabe(s, p, e);
      if (v === null || v === undefined || JSON.stringify(v) === JSON.stringify(s.eingaben[p.key])) return;
      s.eingaben[p.key] = v; neu = true;
    });
    if (!neu) return;
    if (o.neuEingabe) o.neuEingabe(s);
    zeichne(); alleFertig();
  });
  const dabei = () => s.players.filter((/** @type {PartieSpieler} */ p) => !s.pause[p.uid]);

  /* ── Uhr ── */
  function weckerWeg(){ clearTimeout(wecker); clearInterval(uhr); wecker = uhr = 0; }
  function uhrAn(){
    weckerWeg();
    if (!s.active || !s.bis || s.haltRest >= 0 || !screenActive(id + '-screen')) { uhrZeigen(); return; }
    const alt = s, start = s.start;
    wecker = window.setTimeout(() => { if (s === alt && s.start === start && s.haltRest < 0) o.weiter(s); }, Math.max(0, s.bis - Date.now()) + (o.offen(s) ? PARTIE_NACHLAUF : 0));
    uhr = window.setInterval(uhrZeigen, 200);
    uhrZeigen();
  }
  function rest(){ return s.bis && s.haltRest < 0 ? Math.max(0, Math.ceil((s.bis - Date.now()) / 1000)) : -1; }
  function uhrZeigen(){
    const r = o.offen(s) ? rest() : -1, el = document.getElementById(id + '-uhr');
    if (el) { const t = s.haltRest >= 0 ? 'angehalten' : r < 0 ? '' : String(r); if (el.textContent !== t) el.textContent = t; el.classList.toggle('knapp', r >= 0 && r <= 5); el.classList.toggle('halt', s.haltRest >= 0); }
    if (r !== altRest) { if (altRest > 0 && r > 0 && r <= 3) SFX.tick(); altRest = r; }
  }
  /** Sind alle fertig, laeuft nur noch ein kurzer Rest. */
  function alleFertig(){
    const l = dabei();
    if (!s.bis || !o.offen(s) || !l.length || !l.every((/** @type {PartieSpieler} */ p) => o.fertig(s, p)) || s.bis - Date.now() < 2500) return;
    s.bis = Date.now() + 2000;
    kopfNeu(); uhrAn();
  }
  /** Naechster Schritt. @param {string} phase @param {number} dauer Sekunden, 0 = wartet @param {boolean} [neueRunde] die Handys fangen leer an */
  function schritt(phase, dauer, neueRunde = true){
    s.phase = phase; s.start = Math.max(Date.now(), (s.start || 0) + 1); s.haltRest = -1; s.bis = dauer ? s.start + dauer * 1000 : 0;
    if (neueRunde) { s.round = nextRoundId(s.round); s.eingaben = {}; }
    altRest = -1;
    senden(neueRunde);
    zeichne();
    if (o.klang) o.klang(s);
    partieSagen(id, o.ansage ? o.ansage(s) : '');
    uhrAn();
  }
  /** Mitten im Schritt laenger oder kuerzer. @param {number} sek ab jetzt */
  function nochSekunden(sek){ s.bis = Date.now() + sek * 1000; kopfNeu(); uhrAn(); }

  /* ── Handys ── buzzer/<id>/kopf fuer alle, ohne Geheimnis; auftrag/<key> nur fuer dieses Handy; answers/<key> schreibt es selbst.
     Kopf und Auftrag tragen beide nr (Beginn des Schritts), das Handy zeigt erst, wenn beide zusammenpassen. */
  function kopf(){
    const r = (s.bis - Date.now()) / 1000;
    return { active: !ende(), nr: s.start, round: s.round, phase: s.phase, halt: s.haltRest >= 0, zeit: o.offen(s) && s.haltRest < 0 && r > 0 ? { start: firebase.database.ServerValue.TIMESTAMP, dauer: Math.round(r * 10) / 10 } : null, wer: s.players.map((/** @type {PartieSpieler} */ p) => p.key), ...(o.kopf ? o.kopf(s) : {}) };
  }
  function auftraege(){ return Object.fromEntries(s.players.map((/** @type {PartieSpieler} */ p) => [p.key, { nr: s.start, punkte: p.score, ...(s.pause[p.uid] ? { sicht: 'pause' } : o.auftrag(s, p)) }])); }
  /** @param {boolean} leer Eingaben der vorigen Runde loeschen */
  function senden(leer){
    const ref = kanal.open();
    if (!ref) return;
    const alt = s, start = s.start;
    ref.update({ kopf: kopf(), auftrag: auftraege(), ...(leer ? { answers: null } : {}) }).then(() => { if (s === alt && s.start === start && o.offen(s)) kanal.attach(); }).catch(() => {});
  }
  function kopfNeu(){ if (kanal.ref && s.active) kanal.ref.child('kopf').set(kopf()).catch(() => {}); }
  /** @param {boolean} ganz */
  function kanalZu(ganz){
    kanal.detach();
    if (!kanal.ref) return;
    kanal.ref.child('kopf').update({ active: false, zeit: null }).catch(() => {});
    if (ganz) kanal.ref.update({ auftrag: null, answers: null }).catch(() => {});
  }

  /* ── Anzeige ── */
  function zeichne(){
    o.musik.anwerfen();
    const html = `${schrift}<div class="pt-innen" data-phase="${s.phase}">${o.buehne(s)}</div>`;
    if (html !== letzteHtml) { letzteHtml = html; setHtml(id + '-buehne', html); }
    uhrZeigen();
    updateGamemaster();
    hostMitSchalterZeigen();
  }

  /* ── Start und Ende ── */
  function starten(){
    const leute = rosterContestants(id).filter(p => p.key);
    if (leute.length < o.min) { alert(`Ab ${o.min} Leuten geht es los, jeder mit Handy und Account.`); return; }
    if (leute.length > o.max) { alert(`Höchstens ${o.max}.`); return; }
    openBoardPopout();
    weckerWeg();
    const alt = s.round || 0;
    s = Object.assign(basis(), o.neu(), { active: true, round: alt, start: Date.now(), players: leute.map((p, i) => ({ uid: p.key, key: p.key, label: rosterLabelFor(leute, i), name: p.name, avatar: p.avatar, color: p.color, score: 0 })) });
    G.s = s; letzteHtml = '';
    o.start(s);
    storeSetJson(id + 'Settings', { tourMode: fieldVal(id + '-tour-mode'), runden: fieldVal(id + '-rounds') });
    document.querySelectorAll('.screen').forEach(x => x.classList.remove('active'));
    const old = document.querySelector('.black-backdrop');
    if (old) old.remove();
    addBlackBackdrop();
    openGamemaster();
    runIntroThen(() => {
      const ov = document.createElement('div');
      ov.className = 'intro-overlay';
      ov.innerHTML = `<div class="game-intro-sign">${gameCardIcon(id)}</div>`;
      document.body.appendChild(ov);
      ov.addEventListener('click', () => closeOverlay(ov, () => runTutorial(anleitung(), los)));
    });
  }
  function anleitung(){ return o.anleitung().map(x => schrift + x); }
  function los(){
    if (!s.active) return;
    showScreen(id + '-screen');
    schritt('intro', 0);
    fadeOutBackdrop(document.querySelector('.black-backdrop'));
  }
  function beenden(){ weckerWeg(); partieStimmeAus(); kanalZu(true); s.active = false; showScreen('menu-screen'); }
  /** Siegerehrung ist vorbei: melden, Kanal zu. */
  function schluss(){
    s.phase = 'done'; s.start = Math.max(Date.now(), s.start + 1); s.bis = 0; s.haltRest = -1; s.active = false;
    weckerWeg(); kanalZu(true); zeichne(); SFX.fanfare(false); partieSagen(id, 'ende');
    window.setTimeout(updateGamemaster, PARTIE_SPERRE + 50);
  }
  function melden(){ s.bericht = tournamentReportTeamless(o.name, s.players, (/** @type {any} */ p) => p.score, fieldVal(id + '-tour-mode')); }
  /** Nach dem Neuladen (js/resume.js): derselbe Schritt, mit etwas Zeit, damit die Handys wieder da sind. @param {any} stand */
  function fortsetzen(stand){
    weckerWeg();
    s = Object.assign(basis(), o.neu(), stand, { active: true }); G.s = s; letzteHtml = '';
    ensurePlayersConnected();
    if (s.bis && s.haltRest < 0) s.bis = Math.max(s.bis, Date.now() + (o.offen(s) ? 10000 : 2500));
    showScreen(id + '-screen');
    const ref = kanal.open(), alt = s;
    if (ref) ref.child('answers').once('value').then(() => { if (s === alt) senden(false); }).catch(() => {});
    zeichne(); uhrAn();
  }

  /* ── Knoepfe ── */
  /** @param {number} [start] */
  function veraltet(start){ return start !== undefined && (start !== s.start || Date.now() - s.start < PARTIE_SPERRE); }
  /** @param {number} [start] */
  function weiter(start){ if (!s.active || veraltet(start)) return; s.haltRest = -1; weckerWeg(); o.weiter(s); }
  function halt(){
    if (!s.active || (!s.bis && s.haltRest < 0)) return;
    if (s.haltRest >= 0) { s.bis = Date.now() + s.haltRest; s.haltRest = -1; } else { s.haltRest = Math.max(3000, s.bis - Date.now()); s.bis = 0; }
    kopfNeu(); zeichne(); uhrAn();
  }
  /** @param {string} uid */
  function pause(uid){
    if (!s.players.some((/** @type {PartieSpieler} */ p) => p.uid === uid) || ende()) return;
    if (s.pause[uid]) delete s.pause[uid];
    else { if (dabei().length <= o.min) { alert(`Mindestens ${o.min} müssen mitspielen.`); return; } s.pause[uid] = true; }
    senden(false); zeichne(); alleFertig();
  }

  /* ── Steuerfenster ── */
  /** @param {string} pfx */
  function knoepfe(pfx){
    const t = s.start, gold = (/** @type {string} */ fn, /** @type {string} */ x) => `<button class="gm-btn gm-gold" onclick="${pfx}${fn}">${x}</button>`, grau = (/** @type {string} */ fn, /** @type {string} */ x) => `<button class="gm-btn gm-gray" onclick="${pfx}${fn}">${x}</button>`;
    if (ende()) { const html = tournamentEndButtonHtml(pfx) + gold(`gmShowScreen('${id}-setup-screen')`, 'Nochmal') + grau(`gmShowScreen('menu-screen')`, 'Zum Menü'); return Date.now() - s.start < PARTIE_SPERRE ? html.replace(/<button /g, '<button disabled ') : html; }
    return gold(`partieWeiter('${id}',${t})`, s.phase === 'intro' ? 'Runde 1 beginnt' : 'Weiter') + (s.bis || s.haltRest >= 0 ? grau(`partieHalt('${id}')`, s.haltRest >= 0 ? '▶ Weiterlaufen lassen' : '⏸ Anhalten') : '') + grau(`partieMusik('${id}')`, '🎵 Musik ' + (o.musik.an ? 'aus' : 'an'));
  }
  function gm(){
    const offen = s.active && o.offen(s), l = dabei(), da = l.filter((/** @type {PartieSpieler} */ p) => o.fertig(s, p)).length;
    commitGamemasterHtml(`<!DOCTYPE html>
<html><head><meta charset="UTF-8">
<meta name="color-scheme" content="dark">
<link href="${FONT_BASE}inter_bebas-neue-015060.css" rel="stylesheet">
<style>${GM_SHARED_CSS}
  .question small{display:block;font-size:.8rem;font-weight:600;opacity:.75;} .answer .text b{display:block;font-size:.78rem;opacity:.8;} .answer{margin-bottom:6px;}
  .money{display:flex;align-items:center;gap:10px;font-size:.88rem;margin-bottom:5px;} .money span{flex:1;} .money strong{color:#FFD23F;} .money.aus span{opacity:.6;} .money .gm-btn{padding:8px 12px;min-height:36px;font-size:.78rem;}
</style></head><body>
  ${gmHeaderHtml('Gamemaster', `${o.name} · ${escapeHtml(o.schritt(s))}`)}
  <div class="gm-body">
  <div class="gm-main">${hostMit() && !ende() ? hostMitHaupt(id) : `<div class="question">${escapeHtml(o.schritt(s))}</div>${s.haltRest >= 0 ? '<div class="hint-line"><b>Angehalten.</b></div>' : ''}${offen ? `<div class="hint-line">${da} von ${l.length} fertig</div>` : ''}${o.geheim(s)}${s.bericht ? `<div class="hint-line">${escapeHtml(s.bericht)}</div>` : ''}`}</div>
  <div class="gm-side"><div class="panel"><div class="panel-head"><span>🏆 Wertung</span></div>
    ${[...s.players].sort((a, b) => b.score - a.score).map(p => `<div class="money${s.pause[p.uid] ? ' aus' : ''}"><span>${escapeHtml(p.label)}</span><strong>${p.score}</strong>${ende() ? '' : `<button class="gm-btn gm-gray" onclick="opener.partiePause('${id}',${escJsArg(p.uid)})">${s.pause[p.uid] ? 'Wieder dabei' : 'Pause'}</button>`}</div>`).join('')}
  </div>${gmNotesPanelHtml()}</div>
  </div>
  <div class="gm-actions">${knoepfe('opener.')}</div>
</body></html>`);
  }
  function einstellungen(){ const e = storeGetJson(id + 'Settings'); if (!e) return; if (e.tourMode === 'team' || e.tourMode === 'einzel') fieldSet(id + '-tour-mode', e.tourMode); if (e.runden) fieldSet(id + '-rounds', e.runden); }
  /** Unter der Teilnehmerliste. */
  function anzahl(){ const n = rosterContestants(id).filter(p => p.key).length; setText(id + '-anzahl', n < o.min ? `Noch ${o.min - n} ${o.min - n === 1 ? 'Person fehlt' : 'Leute fehlen'}: es braucht mindestens ${o.min} mit Handy.` : n > o.max ? `${n} sind zu viele, bei ${o.max} ist Schluss.` : `${n} sind dabei.`); }

  const G = { id, name: o.name, s, spiel: o, schritt, nochSekunden, zeichne, senden, kopfNeu, starten, beenden, fortsetzen, weiter, halt, pause, knoepfe, gm, schluss, melden, anleitung, einstellungen, anzahl, dabei, rest,
    /** @param {string} uid */ name_: (uid) => { const p = s.players.find((/** @type {PartieSpieler} */ x) => x.uid === uid); return p ? p.label : '?'; } };
  PARTIEN[id] = G;
  /* Der Host spielt mit: nur die Runde der Ankommenden wartet, alles andere laeuft ohnehin. */
  HOST_MIT[id] = { name: o.name, an: () => s.active, gehalten: () => s.haltRest >= 0, schritt: () => [s.phase, s.start], plan: () => s.phase === 'intro' && s.haltRest < 0 ? [15, () => o.weiter(s)] : null,
    fertig: () => { if (!o.offen(s)) return ''; const l = dabei(); return `${l.filter((/** @type {PartieSpieler} */ p) => o.fertig(s, p)).length} von ${l.length} fertig`; } };
  hostMitSchalterEinbauen(id);
  return G;
}

/* Knoepfe in Markup und Steuerfenster rufen mit der Kennung des Spiels */
/** @param {string} id */
function partieStart(id){ PARTIEN[id].starten(); }
/** @param {string} id @param {number} [start] */
function partieWeiter(id, start){ if (PARTIEN[id]) PARTIEN[id].weiter(start); }
/** @param {string} id */
function partieHalt(id){ if (PARTIEN[id]) PARTIEN[id].halt(); }
/** @param {string} id @param {string} uid */
function partiePause(id, uid){ if (PARTIEN[id]) PARTIEN[id].pause(uid); }
/** @param {string} id */
function partieMusik(id){ if (PARTIEN[id]) PARTIEN[id].spiel.musik.umschalten(); }
/** @param {string} id */
function partieAnleitung(id){ runTutorial(PARTIEN[id].anleitung()); }
/** Welches der beiden laeuft oder steht am Ende auf dem Schirm? @param {boolean} [auchEnde] */
function partieLaeuft(auchEnde){ return Object.values(PARTIEN).find(g => g.s.active || (auchEnde && screenActive(g.id + '-screen'))) || null; }
/** Name, wie er im Spiel steht, mit Farbe des Kontos. @param {any} p */
function partieFarbe(p){ return /^#[0-9a-f]{3,8}$/i.test(p && p.color) ? p.color : '#888888'; }
/** Podium und Endstand: Platz, Punkte, Leute. @param {any} s */
function partieRang(s){ const l = [...s.players].sort((a, b) => b.score - a.score); return l.map(p => ({ p, platz: 1 + l.filter(q => q.score > p.score).length })); }
