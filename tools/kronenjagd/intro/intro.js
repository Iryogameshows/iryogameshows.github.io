/* ═══ KRONENJAGD — Film-Intro „Brettspiel" ════════════════════════════════
   Gebaut nach dem Muster der Film-Intros in js/intro.js (Arcade, Primetime):
   alles steht beim Einfügen im Dokument, jede Einstellung in einem .ifw mit
   --a (an) und --b (aus), alle Bewegungen sind CSS-Animationen mit festen
   Verzögerungen ab dem Einfügen. Kein JavaScript führt die Zeit, deshalb
   läuft es im gespiegelten Beamer im Gleichtakt (BAUPLAN 4.8). Zufall
   (Münzregen, Funken) wird einmal beim Bauen gewürfelt und steht dann als
   Zahl im style-Attribut - der Beamer bekommt dieselben Zahlen.

   Dramaturgie wie im Intro-Labor: Anlauf, Logo als Höhepunkt mit Schlag,
   stehende Titelkarte.

     0,0  Wurf        schwarz, ein Würfel rollt ins Bild, bleibt auf der 6
                      liegen; „Heute Abend" (vorab)
     3,4  Brett       der Rundkurs von oben, Lauflicht über die Felder,
                      acht Figuren hüpfen nacheinander aufs Brett;
                      Schlagzeile Teil 1
     6,8  Münzen      zehn Münzen stapeln sich, Zähler läuft auf 10,
                      der Stapel schießt nach oben weg; Teil 2
     9,6  Kronenfeld  das goldene Feld in der Mitte, die Figuren rücken von
                      allen Seiten heran, Bild zoomt, Wirbel; Teil 3
    12,35 Blitz       weiß
    12,5  Krone       das Showzeichen fällt von oben und schlägt auf:
                      Druckwelle, Funken, Münzen fliegen
    13,0  Titel       jeder Buchstabe ein Spielfeld, die Felder fallen
                      einzeln aufs Brett
    14,2  Zeile/Preis, ab 16,5 Hinweis; Musik bis 22 s, dann Ruhe. Die
                      Titelkarte bleibt stehen, bis der Host klickt.

   Der Name der Show steckt nur in den Texten (IntroTexte: titel1, titel2,
   titelKlein, titelZeile, vorab, preis). Wer die Show umbenennt, ändert
   nur dort etwas - hier kommt „Kronenjagd" nicht vor.

   Abhängig von (gibt es in der Show schon, im Prototyp aus shim.js):
   introF, introZufall, introNote, escapeHtml, INTRO_TON; dazu
   kronenjagdZeichen() aus zeichen.js (in der Show: logoIconMarkup('kj')).
   ════════════════════════════════════════════════════════════════════════ */

/* Eine Tabelle für Bild und Ton - beide lesen dieselben Zeiten. */
const KJ_ZEIT = {
  wurf: .3, landen: 1.46, vorab: 1.7,
  brett: 3.4, hupf: 3.8, hupfAbstand: .32, schlag1: 4.3,
  muenzen: 6.8, schlag2: 6.9, muenze: 7.0, muenzAbstand: .14, weg: 9.15,
  feld: 9.6, schlag3: 9.8, wirbel: 10.4, anstieg: 10.9,
  blitz: 12.35, krone: 12.5, aufschlag: 12.75,
  titel: 13.0, titelAbstand: .07, zeile: 14.2, preis: 14.7, hinweis: 16.5,
  musik: 13.9, ende: 21.9,
};

/* Spielerfarben = KJ_SPIELERFARBEN aus brett/brett-daten.js (BRIEF,
   Entscheidung 3). Reihenfolge im Intro so umgestellt, dass Nachbarn sich
   deutlich unterscheiden: rot, blau, gelb, gruen, pink, tuerkis, orange, lila.
   Rueckfall auf dieselben Werte, falls die Datei nicht geladen ist. */
const KJ_FARBEN = (typeof KJ_SPIELERFARBEN !== 'undefined')
  ? [0, 1, 3, 2, 6, 7, 5, 4].map(i => KJ_SPIELERFARBEN[i].hex)
  : ['#E8453C', '#3B82F6', '#FACC15', '#22C55E', '#EC4899', '#06B6D4', '#F97316', '#A855F7'];

/* Feldtypen des Rundkurses: Farbe der Oberseite. Nur Andeutung - das echte
   Brett baut der Brett-Bereich. */
const KJ_FELDER = {
  m: '#E9B53A', // Münzen +
  p: '#D9413A', // Pech
  e: '#8B5CF6', // Ereignis
  d: '#3B82F6', // Duell
  l: '#14B8A6', // Laden
  a: '#EC4899', // Abstimmung
  k: '#FFE27A', // Kronenfeld
};
const KJ_KURS = 'mpmedmlamkmpmedmlamm';

let kjGradSeq = 0;

/** Der Rundkurs als Ellipse, schräg von oben: Felder weiter hinten kleiner
 *  und tiefer im Stapel. Optional mit Figuren auf jedem zweiten Feld.
 *  @param {{ cls: string, t: number, figuren?: number }} o
 *  @returns {string} */
function kjKurs(o){
  const F = introF, n = KJ_KURS.length;
  let html = '';
  /** @type {{x:number,y:number,s:number}[]} */
  const pos = [];
  for (let i = 0; i < n; i++){
    const w = Math.PI / 2 + i / n * Math.PI * 2;      // Feld 0 vorne mittig
    const x = 50 + Math.cos(w) * 40, y = 52 + Math.sin(w) * 30;
    const s = .62 + .38 * (Math.sin(w) + 1) / 2;       // vorne gross, hinten klein
    pos.push({ x, y, s });
    const typ = KJ_KURS[i];
    html += `<i class="kj-f${typ === 'k' ? ' kj-fk' : ''}" style="left:${F(x)}%;top:${F(y)}%;--s:${F(s)};--c:${KJ_FELDER[typ]};--i:${i};z-index:${Math.round(y)}"></i>`;
  }
  const fig = o.figuren || 0;
  for (let k = 0; k < fig; k++){
    const p = pos[(k * 2 + 1) % n];
    html += `<b class="kj-fig kj-hupf" style="left:${F(p.x)}%;top:${F(p.y)}%;--s:${F(p.s)};--c:${KJ_FARBEN[k]};--d:${F(KJ_ZEIT.hupf + k * KJ_ZEIT.hupfAbstand)}s;z-index:${Math.round(p.y) + 1}"><u></u></b>`;
  }
  return `<div class="kj-kurs ${o.cls}" style="--t:${o.t}s">${html}</div>`;
}

/** Würfel: sechs Seiten, Augen als radial-gradient-Punkte.
 *  @returns {string} */
function kjWuerfel(){
  /* Augen je Seite als Positionen im 3×3-Raster (1..9). */
  const augen = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
  const seite = (/** @type {number} */ z, /** @type {string} */ cls) =>
    `<div class="kj-ws ${cls}">${augen[z].map(p => `<i style="--px:${(p - 1) % 3};--py:${Math.floor((p - 1) / 3)}"></i>`).join('')}</div>`;
  /* Die 6 liegt vorne - dort bleibt der Würfel am Ende stehen. */
  return `<div class="kj-wurf"><div class="kj-roll"><div class="kj-w">
      ${seite(6, 'v')}${seite(1, 'h')}${seite(3, 'r')}${seite(4, 'l')}${seite(2, 'o')}${seite(5, 'u')}
    </div></div><div class="kj-wschatten"></div></div>`;
}

/** Schlagzeile in bis zu drei Teile (wie Primetime).
 *  @param {string} zeile
 *  @returns {string[]} */
function kjSchlaege(zeile){
  return String(zeile || '').split(/[·•|\/]/).map(s => s.trim()).filter(Boolean).slice(0, 3);
}

/** Eine Titelzeile: jeder Buchstabe ein Spielfeld, das einzeln aufs Brett
 *  fällt. --n = Länge, damit lange Namen kleiner gesetzt werden.
 *  @param {string} text @param {string} cls @param {{ i: number }} zaehler
 *  @returns {string} */
function kjTitelZeile(text, cls, zaehler){
  const z = Array.from(String(text || '').toUpperCase());
  if (!z.length) return '';
  const F = introF, R = introZufall;
  const html = z.map(c => {
    if (c === ' ') return '<span class="kj-luft"></span>';
    const k = zaehler.i++;
    return `<span class="kj-bs" style="--i:${k};--c:${KJ_FARBEN[k % KJ_FARBEN.length]};--r:${F(R(-24, 24))}deg"><b>${escapeHtml(c)}</b></span>`;
  }).join('');
  return `<div class="kj-tz ${cls}" style="--n:${Math.max(5, z.length)}">${html}</div>`;
}

/** @param {{ vorab: string, titelKlein: string, titel1: string, titel2: string, titelZeile: string, preis: string }} tx  wie IntroTexte
 *  @returns {string} */
function introKronenjagdHtml(tx){
  const Z = KJ_ZEIT, R = introZufall, F = introF;
  const s = (/** @type {number} */ t) => `${t}s`;
  const schlag = kjSchlaege(tx.titelZeile);
  const teil = (/** @type {number} */ i) => schlag[i]
    ? `<div class="kj-schlag" style="--t:${s([Z.schlag1, Z.schlag2, Z.schlag3][i])}">${escapeHtml(schlag[i])}</div>` : '';

  // Münzstapel: zehn Münzen fallen nacheinander auf den Stapel.
  const stapel = Array.from({ length: 10 }, (_, i) =>
    `<i style="--i:${i};--d:${F(Z.muenze + i * Z.muenzAbstand)}s"></i>`).join('');
  // Zähler 0..10 als Streifen, der in Schritten mitläuft.
  const ziffern = Array.from({ length: 11 }, (_, i) => `<span>${i}</span>`).join('');
  // Münzregen im Hintergrund
  const regen = Array.from({ length: 28 }, () => {
    const u = R(1.6, 2.8);
    return `<i style="left:${F(R(2, 98))}%;--u:${F(u)}s;--d:${F(Z.muenzen + R(0, 1.6))}s;--s:${F(R(.5, 1.1))};--r:${Math.round(R(-200, 200))}deg"></i>`;
  }).join('');

  // Kronenfeld: acht Figuren rücken von allen Seiten an.
  const ring = KJ_FARBEN.map((c, k) => {
    const w = k / 8 * Math.PI * 2 + .2;
    return `<b class="kj-fig kj-ran" style="--x:${F(Math.cos(w) * 46)}vw;--y:${F(Math.sin(w) * 40)}vh;--c:${c};--s:1.25;--d:${F(Z.feld + .1 + k * .06)}s"><u style="--d:${F(Z.feld + k * .05)}s"></u></b>`;
  }).join('');

  // Schlag: Funken in Gold und Spielerfarben, Münzen fliegen nach außen.
  const funkenFarben = ['#FFE27A', '#FFD23F', '#FFF6E0'].concat(KJ_FARBEN);
  const funken = Array.from({ length: 46 }, () => {
    const w = R(0, Math.PI * 2), weit = R(.35, 1);
    return `<i style="--x:${F(Math.cos(w) * weit * 60)}vw;--y:${F(Math.sin(w) * weit * 44 - 8)}vh;--g:${F(R(16, 36))}vh;--d:${F(Z.aufschlag + R(0, .08))}s;--u:${F(R(1.1, 2))}s;--c:${funkenFarben[Math.floor(R(0, funkenFarben.length))]}"></i>`;
  }).join('');
  const flug = Array.from({ length: 14 }, () => {
    const w = R(Math.PI * 1.05, Math.PI * 1.95);   // nach oben weg, fallen dann
    return `<i style="--x:${F(Math.cos(w) * R(25, 55))}vw;--y:${F(Math.sin(w) * R(20, 42))}vh;--d:${F(Z.aufschlag + R(0, .1))}s;--r:${Math.round(R(-540, 540))}deg"></i>`;
  }).join('');

  const zaehler = { i: 0 };
  const t1 = tx.titel1 || tx.titel2 || 'Show';
  const t2 = tx.titel1 ? tx.titel2 : '';
  const titel = kjTitelZeile(t1, 'l1', zaehler) + kjTitelZeile(t2, 'l2', zaehler);
  const gid = 'kjg_' + (++kjGradSeq);
  const krone = `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFF6E0"/><stop offset="9%" stop-color="#F5CD5E"/><stop offset="45%" stop-color="#DDA828"/><stop offset="100%" stop-color="#A97A10"/></linearGradient></defs>${kronenjagdZeichen().split('url(#goldGrad)').join('url(#' + gid + ')')}</svg>`;

  return `<div id="kgk" style="--titel:${s(Z.titel)};--ta:${Z.titelAbstand}s">
    <div class="ifw" style="--a:0s;--b:${s(Z.brett)}">
      ${kjWuerfel()}
      ${tx.vorab ? `<div class="kj-vorab" style="--t:${s(Z.vorab)}">${escapeHtml(tx.vorab)}</div>` : ''}
    </div>

    <div class="ifw kj-tisch" style="--a:${s(Z.brett)};--b:${s(Z.muenzen)}">
      <div class="kj-brettkam" style="--t:${s(Z.brett)}">${kjKurs({ cls: 'kj-k1', t: Z.brett, figuren: 8 })}</div>
      ${teil(0)}
    </div>

    <div class="ifw kj-tisch" style="--a:${s(Z.muenzen)};--b:${s(Z.feld)}">
      <div class="kj-regen">${regen}</div>
      <div class="kj-muenzbild" style="--weg:${s(Z.weg)}">
        <div class="kj-stapel">${stapel}</div>
        <div class="kj-zaehler"><div class="kj-zif" style="--d:${s(Z.muenze)};--u:${F(Z.muenzAbstand * 10)}s">${ziffern}</div><small>Münzen</small></div>
      </div>
      ${teil(1)}
    </div>

    <div class="ifw kj-tisch kj-nacht" style="--a:${s(Z.feld)};--b:${s(Z.krone + .4)}">
      <div class="kj-zoom" style="--t:${s(Z.feld)};--u:${F(Z.blitz - Z.feld)}s">
        <div class="kj-goldfeld"><i></i><i></i><i></i></div>
        <div class="kj-umriss"><svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">${kronenjagdZeichen()}</svg></div>
        ${ring}
      </div>
      ${teil(2)}
    </div>

    <div class="ifw fin kj-titelkarte" style="--a:${s(Z.blitz)}">
      <div class="kj-strahlen" style="--t:${s(Z.aufschlag)}"></div>
      <div class="kj-boden" style="--t:${s(Z.aufschlag)}">${kjKurs({ cls: 'kj-k2', t: Z.aufschlag })}</div>
      <div class="kj-wackel" style="--t:${s(Z.aufschlag)}">
        <div class="kj-welle" style="--t:${s(Z.aufschlag)}"></div>
        <div class="kj-krone" style="--t:${s(Z.krone)};--u:${F(Z.aufschlag - Z.krone)}s">${krone}</div>
        <div class="kj-funken">${funken}</div>
        <div class="kj-flug">${flug}</div>
        <div class="kj-titel">
          ${tx.titelKlein ? `<div class="kj-klein" style="--t:${s(Z.titel - .1)}">${escapeHtml(tx.titelKlein)}</div>` : ''}
          ${titel}
          ${tx.titelZeile ? `<div class="kj-zeile" style="--t:${s(Z.zeile)}">${escapeHtml(schlag.join('  ·  ') || tx.titelZeile)}</div>` : ''}
          ${tx.preis ? `<div class="kj-preis" style="--t:${s(Z.preis)}"><small>Es geht um</small><span>${escapeHtml(tx.preis)}</span></div>` : ''}
        </div>
      </div>
      <div class="kj-hinweis" style="--t:${s(Z.hinweis)}">Klicken, um zu starten</div>
      <div class="kj-blitz" style="--t:${s(Z.blitz)}"></div>
    </div>
  </div>`;
}

/** Ton: wird beim Start einmal komplett eingeplant (wie introArcadeTon).
 *  @param {number} t0 @param {typeof INTRO_TON} A */
function introKronenjagdTon(t0, A){
  const n = introNote, Z = KJ_ZEIT;
  const T = (/** @type {number} */ t) => t0 + t;

  // ── Wurf: Holzwürfel klackert über den Tisch ──
  A.wisch(T(Z.wurf - .05), .5, .1, 600, 2400);
  [.55, .82, 1.05, 1.24, 1.37].forEach((t, i) => {
    A.klick(T(t), .55 - i * .06, 1900 + i * 120);
    A.klick(T(t + .012), .3, 700);
  });
  A.kick(T(Z.landen), .45); A.klick(T(Z.landen), .5, 1500);
  A.ping(T(Z.landen + .05), n(84), .1, 1.4);
  A.flaeche(T(Z.vorab), [n(48), n(55), n(60), n(64)], 1.9, .045, 900, 1);

  // ── Brett: Groove, jede Figur ein Ton höher ──
  A.wisch(T(Z.brett - .12), .4, .25, 500, 6500);
  for (let b = 0; b < 12; b++){                       // 12 Schläge à 0,5 s bis 9,4
    const t = Z.brett + b * .5;
    A.kick(T(t), b % 2 ? .45 : .6);
    A.hat(T(t + .25), .14);
    const grund = [36, 36, 41, 43][Math.floor(b / 2) % 4];
    A.bass(T(t), n(grund), .42, .17);
  }
  const leiter = [60, 62, 64, 67, 69, 72, 74, 76];
  leiter.forEach((m, i) => {
    const t = Z.hupf + i * Z.hupfAbstand + .38;       // Ton beim Aufsetzen
    A.piep(T(t), n(m), .12, .07, 'triangle');
    A.klick(T(t), .3, 2400);
  });
  A.stoss(T(Z.schlag1), [n(60), n(64), n(67)], .14, .35);

  // ── Münzen: jede Münze klingt beim Aufsetzen, Tonleiter aufwärts ──
  A.wisch(T(Z.muenzen - .12), .4, .25, 6500, 600);
  A.stoss(T(Z.schlag2), [n(62), n(65), n(69)], .14, .35);
  [0, 2, 4, 5, 7, 9, 11, 12, 14, 16].forEach((st, i) => {
    const t = Z.muenze + i * Z.muenzAbstand + .2;
    A.ping(T(t), n(84 + st), .06, .4);
    A.klick(T(t), .25, 5200);
  });
  A.ping(T(Z.muenze + 1.65), n(100), .08, 1.2);
  A.wisch(T(Z.weg), .5, .3, 400, 7000);

  // ── Kronenfeld: Spannung, Herzschlag, Wirbel, Anstieg ──
  A.stoss(T(Z.schlag3), [n(57), n(60), n(64)], .16, .5);
  A.flaeche(T(Z.feld), [n(36), n(43), n(48)], 3, .06, 520, .4);
  [0, .45, 1.0, 1.4].forEach(t => { A.kick(T(Z.feld + .1 + t), .5); A.kick(T(Z.feld + .28 + t), .3); });
  for (let k = 0; k < 10; k++) A.klick(T(Z.feld + .3 + k * .2), .18, 1600);
  A.wirbel(T(Z.wirbel), Z.blitz - Z.wirbel, .32);
  A.anstieg(T(Z.anstieg), Z.blitz - Z.anstieg + .08, .45);
  A.gleit(T(Z.krone), 1800, 300, Z.aufschlag - Z.krone, .12, 'triangle');  // Fallen

  // ── Schlag: die Krone schlägt auf ──
  const a = Z.aufschlag;
  A.aufprall(T(a), 1);
  A.kick(T(a), 1.1);
  A.becken(T(a), .45);
  A.stoss(T(a), [n(48), n(60), n(64), n(67), n(72)], .22, 1.4);
  for (let k = 0; k < 12; k++) A.ping(T(a + .05 + k * .045), n(96 + (k % 4) * 3), .03, .3);  // Münzgeklimper
  for (let k = 0; k < 12; k++){                       // Buchstaben-Felder setzen auf
    const t = Z.titel + k * Z.titelAbstand + .3;
    A.klick(T(t), .32, 1100); A.klick(T(t + .01), .2, 400);
  }

  // ── Titelmusik: vier Takte in C, 120 bpm, Achtel = 0,25 s ──
  const mel = [72, 0, 76, 79, 84, 0, 79, 0,   77, 0, 81, 84, 86, 0, 84, 0,
               79, 0, 83, 86, 88, 86, 84, 83, 84, 0, 0, 0, 79, 0, 84, 0];
  const akk = [36, 41, 43, 36];
  mel.forEach((m, k) => {
    const t = Z.musik + k * .25;
    if (m) { A.piep(T(t), n(m), .2, .06, 'triangle'); A.piep(T(t), n(m), .18, .025); }
    A.hat(T(t), k % 2 ? .08 : .12);
    if (k % 2 === 0) A.bass(T(t), n(akk[Math.floor(k / 8)]), .45, .16);
    if (k % 4 === 0) A.kick(T(t), .5);
    if (k % 8 === 4) A.snare(T(t), .3);
  });
  A.stoss(T(Z.ende), [n(48), n(60), n(64), n(67), n(72)], .16, 1.8);
  A.ping(T(Z.ende), n(84), .1, 2.5);
  A.becken(T(Z.ende), .2);
}
