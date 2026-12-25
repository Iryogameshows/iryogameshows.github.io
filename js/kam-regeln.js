// @ts-check
/* ═══ KAMERA AN!: DIE REGELN ALS REINE RECHNUNG ═════════════════════════════
   Austeilen, ein Gong, die Wertung, der Praktikant. Kein DOM, kein Spielstand, der Zufall kommt als
   Funktion herein: tools/shots/kam.js prueft genau diese Funktionen zehntausendfach (Teil regeln)
   und spielt mit ihnen ganze Abende (Teil zahlen).

   Ein Gong, die ganze Regel in drei Saetzen:
     1. Erst gehen die Tueren zu, dann wird geschoben, dann wird geklaut.
     2. Was nicht durchkommt (Tuer zu, Zimmer voll), bleibt bei dem, der geschoben hat.
     3. Wollen zwei dasselbe klauen, bekommt es, wer weniger Punkte hat.
   Daraus folgt alles andere:
   - Zwei beschieben sich gegenseitig: beide Dinge kommen an, die Haende gehen aneinander vorbei.
   - Ein Ding wird geschoben und im selben Gong geklaut: weg ist weg, der Dieb greift ins Leere. Prallt es
     aber an einer Tuer ab, steht es wieder da, und der Dieb bekommt es.
   - Klauen kann man nur, was vor dem Gong zu sehen war.
   - Volles Zimmer: was geht, macht zuerst Platz. Reicht der Platz nicht fuer alle, kommt durch, wer weniger
     Punkte hat. Der Rest prallt ab, ohne Punkte fuer den Vollen, denn er hat nichts dafuer getan. Der Dieb mit dem
     vollen Zimmer greift ins Leere.
   Verworfen: „zerren zwei daran, bleibt es stehen" - dann schuetzt jeder zweite Dieb das Opfer, und je beliebter
   ein Ding ist, desto sicherer steht es. Und Auslosen: das kann keiner nachvollziehen, der es verliert.
   ════════════════════════════════════════════════════════════════════════ */

/** @typedef {{nr:number,id:string}} KamDing nr: je Runde eindeutig, daran haengt die Bewegung am Beamer */
/** @typedef {(KamDing|null)[]} KamRaum acht Plaetze */
/** @typedef {{art:'schieben'|'klauen'|'tuer'|'nichts'|'ruf',platz?:number,richtung?:string,selbst?:boolean}} KamZug
 *  platz: beim Schieben im eigenen, beim Klauen im fremden Zimmer. selbst: die Tuer fiel von selbst zu. */
/** @typedef {{von:string,nach:string,art:'schieben'|'klauen'|'tuer',id:string,nr:number,ergebnis:'ok'|'prall'|'finger'|'leer',grund:string,richtung:string,vonPlatz:number,nachPlatz:number}} KamWeg */

/** @param {number} n @param {() => number} rnd */
function kamWuerfel(n, rnd){ return Math.floor(rnd() * n); }
/** @template T @param {T[]} l @param {() => number} rnd @returns {T[]} */
function kamMischen(l, rnd){ const a = l.slice(); for (let i = a.length - 1; i > 0; i--){ const j = kamWuerfel(i + 1, rnd); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/** Was ein Ding in dieser Runde zaehlt. @param {string} id @param {string|null} meinung @param {Record<string,number>} [werte] */
function kamDingWert(id, meinung, werte){
  const w = werte && werte[id] !== undefined ? werte[id] : kamDing(id).wert;
  return meinung && kamDing(id).sorte === meinung ? -w : w;
}
/** @param {KamRaum} raum @param {{kombi:boolean,meinung:string|null,werte?:Record<string,number>}} regel */
function kamRaumWert(raum, regel){
  return kamWert(raum.filter(Boolean).map(d => ({ id: /** @type {KamDing} */ (d).id, w: kamDingWert(/** @type {KamDing} */ (d).id, regel.meinung, regel.werte) })), regel.kombi);
}

/** Startpaket: je drei Dinge, eins schoen, eins peinlich, das dritte abwechselnd. Danach wird getauscht, bis alle Zimmer
 *  fast gleich viel zaehlen. Ab Runde drei sind Ziegen und Heu sicher dabei, aber nie im selben Zimmer.
 *  @param {number} n @param {{kombi:boolean,meinung:string|null,werte?:Record<string,number>}} regel @param {() => number} rnd
 *  @returns {KamRaum[]} */
function kamAusteilen(n, regel, rnd){
  const alle = Object.keys(KAM_DINGE).filter(id => kamDingWert(id, null, regel.werte) !== 0), w = (/** @type {string} */ id) => kamDingWert(id, regel.meinung, regel.werte);
  const gut = alle.filter(id => w(id) > 0), mist = alle.filter(id => w(id) < 0);
  /** @param {string[]} aus @param {number} zahl @param {string[]} fest */
  const stapel = (aus, zahl, fest) => { const l = fest.slice(0, zahl); while (l.length < zahl && aus.length) l.push(...kamMischen(aus, rnd).filter(id => aus.length < zahl || !l.includes(id)).slice(0, zahl - l.length)); return kamMischen(l, rnd); };
  // Eine Ziege auf etwa vier Leute, dazu gleich viel Heu. Mit gedrehtem Vorzeichen liegen beide im anderen Stapel.
  const tiere = regel.kombi ? Array(Math.max(1, Math.round(n / 4))).fill('ziege').concat(Array(Math.max(1, Math.round(n / 4))).fill('heu')).filter(id => alle.includes(id)) : [];
  const dritte = kamMischen([...Array(n).keys()].map(i => i % 2 === 0), rnd), ng = n + dritte.filter(Boolean).length;
  const g = stapel(gut.length ? gut : mist, ng, tiere.filter(id => w(id) > 0)), m = stapel(mist.length ? mist : gut, n * 3 - ng, tiere.filter(id => w(id) < 0));
  /* Ziel ist fuer alle derselbe feste Wert: knapp unter null, den schaffen zwei schoene mit einem peinlichen Ding genauso wie
     umgekehrt. Ein Mittelwert der Haende zoege jede Runde woandershin. */
  const hand = dritte.map(schoen => [g.pop(), m.pop(), schoen ? g.pop() : m.pop()].map(x => /** @type {string} */ (x)));
  const zaehlt = (/** @type {string[]} */ h) => kamWert(h.map(id => ({ id, w: w(id) })), regel.kombi).wert + (h.includes('ziege') && h.includes('heu') ? 500 : 0) + (new Set(h).size < h.length ? 90 : 0);
  const mitte = -10, schief = (/** @type {number} */ i) => { const x = zaehlt(hand[i]) - mitte; return x * x; };
  for (let v = 0; v < 600; v++){
    const a = kamWuerfel(n, rnd), b = kamWuerfel(n, rnd), i = kamWuerfel(3, rnd), j = kamWuerfel(3, rnd);
    if (a === b){
      // Aus dem Lager gegen etwas Gleichartiges tauschen, das noch keiner hat. Ziege und Heu bleiben, die Runde braucht sie.
      const alt = hand[a][i], lager = (w(alt) > 0 ? gut : mist).filter(id => !hand.some(h => h.includes(id)));
      if (!lager.length || alt === 'ziege' || alt === 'heu') continue;
      const vor = schief(a);
      hand[a][i] = lager[kamWuerfel(lager.length, rnd)];
      if (schief(a) > vor) hand[a][i] = alt;
      continue;
    }
    const vorher = schief(a) + schief(b), tausch = () => { [hand[a][i], hand[b][j]] = [hand[b][j], hand[a][i]]; };
    tausch();
    // Jeder behaelt mindestens ein Schoenes und ein Peinliches: sonst hat einer nichts zu schieben und einer nichts zu verlieren.
    if (schief(a) + schief(b) > vorher || ![a, b].every(x => hand[x].some(id => w(id) > 0) && hand[x].some(id => w(id) < 0))) tausch();
  }
  let nr = 0;
  return hand.map(h => { /** @type {KamRaum} */ const r = Array(KAM_PLAETZE).fill(null); const p = kamMischen([...r.keys()], rnd); kamMischen(h, rnd).forEach((id, i) => { r[p[i]] = { nr: nr++, id }; }); return r; });
}

/** Der freie Platz, der am naechsten an der Seite liegt, durch die das Ding kommt. @param {KamRaum} raum @param {string} seite */
function kamFreierPlatz(raum, seite){
  const frei = raum.map((d, i) => d ? -1 : i).filter(i => i >= 0), s = KAM_STANDORTE;
  return frei.sort((a, b) => seite === 'links' ? s[a].x - s[b].x : seite === 'rechts' ? s[b].x - s[a].x : seite === 'oben' ? s[a].y - s[b].y || a - b : s[b].y - s[a].y || a - b)[0];
}

/** Ein Gong. Aendert nichts an dem, was hereinkommt.
 *  @param {Record<string,KamRaum>} raeume @param {Record<string,Record<string,string>>} nachbarn uid → Richtung → uid
 *  @param {Record<string,KamZug>} zuege @param {string[]} vorigeTuer wer eben zu hatte: seine Tuer bleibt jetzt offen
 *  @param {Record<string,number>} punkte bei Streit gewinnt der mit weniger @param {() => number} rnd nur bei gleichem Punktestand
 *  @returns {{raeume:Record<string,KamRaum>,wege:KamWeg[],tuer:string[],plus:Record<string,number>}} */
function kamGong(raeume, nachbarn, zuege, vorigeTuer, punkte, rnd){
  const uids = Object.keys(raeume), ziel = (/** @type {string} */ u) => (nachbarn[u] || {})[(zuege[u] || {}).richtung || ''];
  /** @type {Record<string,KamRaum>} */ const neu = {};
  /** @type {Record<string,number>} */ const plus = {};
  uids.forEach(u => { neu[u] = raeume[u].slice(); plus[u] = 0; });
  const tuer = uids.filter(u => (zuege[u] || {}).art === 'tuer' && !vorigeTuer.includes(u)), zu = new Set(tuer);
  const lohn = (/** @type {string} */ u) => { if (!(zuege[u] || {}).selbst) plus[u] += KAM_TUER; };   // von selbst zugefallen: schuetzt, verdient aber nichts
  // Vorrang bei Streit: wer weniger Punkte hat, bei Gleichstand das Los. Einmal fuer den ganzen Gong.
  const rang = kamMischen(uids, rnd).sort((a, b) => (punkte[a] || 0) - (punkte[b] || 0));
  const da = (/** @type {string} */ u, /** @type {number|undefined} */ p) => p !== undefined && Number.isInteger(p) && p >= 0 && p < KAM_PLAETZE ? raeume[u][p] : null;

  // 2 · Schieben. Wer an einer Tuer abprallt, steht fest; dann so lange nachzaehlen, bis kein Zimmer mehr ueberlaeuft.
  const schieber = rang.filter(u => (zuege[u] || {}).art === 'schieben' && ziel(u) && da(u, zuege[u].platz));
  /** @type {Map<string,string>} */ const prall = new Map();
  schieber.forEach(u => { if (zu.has(ziel(u))) prall.set(u, 'tuer'); });
  for (let wieder = true; wieder;){
    wieder = false;
    uids.forEach(z => {
      const geht = schieber.filter(u => u === z && !prall.has(u)).length, kommt = schieber.filter(u => ziel(u) === z && !prall.has(u));
      const frei = KAM_PLAETZE - raeume[z].filter(Boolean).length + geht;
      kommt.slice(Math.max(0, frei)).forEach(u => { prall.set(u, 'voll'); wieder = true; });
    });
  }
  /** @type {KamWeg[]} */ const wege = [];
  /** @param {string} u @param {'schieben'|'klauen'} art @param {string} von @param {string} nach @param {KamDing|null} d @param {KamWeg['ergebnis']} ergebnis @param {string} grund @param {number} nachPlatz */
  const weg = (u, art, von, nach, d, ergebnis, grund, nachPlatz) => { wege.push({ von, nach, art, id: d ? d.id : '', nr: d ? d.nr : -1, ergebnis, grund, richtung: zuege[u].richtung || '', vonPlatz: /** @type {number} */ (zuege[u].platz), nachPlatz }); };
  schieber.forEach(u => { if (!prall.has(u)) neu[u][/** @type {number} */ (zuege[u].platz)] = null; });
  schieber.forEach(u => {
    const z = ziel(u), p = /** @type {number} */ (zuege[u].platz), d = /** @type {KamDing} */ (raeume[u][p]), grund = prall.get(u);
    if (grund){ if (grund === 'tuer') lohn(z); weg(u, 'schieben', u, z, d, 'prall', grund, p); return; }
    const q = kamFreierPlatz(neu[z], KAM_GEGEN[/** @type {string} */ (zuege[u].richtung)]);
    neu[z][q] = d;
    weg(u, 'schieben', u, z, d, 'ok', '', q);
  });

  // 3 · Klauen. Das Zimmer des Diebs muss nach dem Schieben noch Platz haben.
  rang.filter(u => (zuege[u] || {}).art === 'klauen' && ziel(u) && da(ziel(u), zuege[u].platz)).forEach(u => {
    const z = ziel(u), p = /** @type {number} */ (zuege[u].platz), d = /** @type {KamDing} */ (raeume[z][p]), jetzt = neu[z].findIndex(x => !!x && x.nr === d.nr);
    if (zu.has(z)){ plus[u] += KAM_FINGER; lohn(z); weg(u, 'klauen', z, u, null, 'finger', 'tuer', -1); return; }
    if (jetzt < 0){ weg(u, 'klauen', z, u, null, 'leer', uids.some(x => x !== u && neu[x].some(y => !!y && y.nr === d.nr) && wege.some(w => w.art === 'klauen' && w.nr === d.nr && w.nach === x)) ? 'schneller' : 'weg', -1); return; }
    if (neu[u].every(Boolean)){ weg(u, 'klauen', z, u, null, 'leer', 'voll', -1); return; }
    const q = kamFreierPlatz(neu[u], /** @type {string} */ (zuege[u].richtung));
    neu[z][jetzt] = null; neu[u][q] = d;
    weg(u, 'klauen', z, u, d, 'ok', '', q);
  });
  tuer.forEach(u => wege.push({ von: u, nach: u, art: 'tuer', id: '', nr: -1, ergebnis: 'ok', grund: (zuege[u] || {}).selbst ? 'selbst' : '', richtung: '', vonPlatz: -1, nachPlatz: -1 }));
  return { raeume: neu, wege, tuer, plus };
}

/** Wer nichts tut, wird erst einmal zur Muellhalde. Beim zweiten Mal hintereinander faellt seine Tuer von selbst zu
 *  („Verbindung instabil"), danach steht sie wieder offen. @param {number} verpasst wie viele Gongs davor schon @param {boolean} geht @returns {KamZug} */
function kamOhneEingabe(verpasst, geht){ return verpasst > 0 && geht ? { art: 'tuer', selbst: true } : { art: 'nichts' }; }

/** Kamera an: was bringt die Runde? @param {Record<string,KamRaum>} raeume @param {{kombi:boolean,meinung:string|null,werte?:Record<string,number>}} regel
 *  @param {Record<string,number>} tuer Punkte aus Tuer und Fingern dieser Runde @param {string[]|null} rufer im Finale die, die gerufen haben; sonst null
 *  @returns {{uid:string,zimmer:number,tuer:number,best:number,ruf:number,gesamt:number}[]} */
function kamWertung(raeume, regel, tuer, rufer){
  const l = Object.keys(raeume).map(uid => ({ uid, zimmer: kamRaumWert(raeume[uid], regel).wert, tuer: tuer[uid] || 0, best: 0, ruf: 0, gesamt: 0 })), hoch = Math.max(...l.map(x => x.zimmer));
  l.forEach(x => {
    if (rufer){ if (rufer.includes(x.uid)) x.ruf = x.zimmer === hoch ? KAM_RUF_GUT : KAM_RUF_SCHLECHT; }
    else if (x.zimmer === hoch) x.best = KAM_BEST;
    x.gesamt = x.zimmer + x.tuer + x.best + x.ruf;
  });
  return l;
}

/** Der Praktikant: bemueht, aber nicht begabt. Er sieht nur, was auch ein Mensch an seiner Stelle saehe.
 *  @param {KamRaum} raum @param {Record<string,number[]>} flecken Richtung → belegte Plaetze beim Nachbarn
 *  @param {{klauen:boolean,tuer:boolean}} darf @param {(id:string) => number} wert @param {() => number} rnd @returns {KamZug} */
function kamPraktikant(raum, flecken, darf, wert, rnd){
  const eigen = raum.map((d, i) => d ? i : -1).filter(i => i >= 0), r = rnd(), nach = Object.keys(flecken), eine = (/** @type {any[]} */ l) => l[kamWuerfel(l.length, rnd)];
  const voll = nach.filter(k => flecken[k].length);
  if (r < .2 && darf.tuer) return { art: 'tuer' };
  if (r < .5 && darf.klauen && voll.length){ const k = eine(voll); return { art: 'klauen', richtung: k, platz: eine(flecken[k]) }; }
  if (!eigen.length) return { art: 'nichts' };
  // Meistens das Peinliche, jedes vierte Mal irgendwas: er haelt den Fluegel fuer Sperrmuell.
  const mist = eigen.filter(i => wert(/** @type {KamDing} */ (raum[i]).id) < 0);
  return { art: 'schieben', platz: rnd() < .25 || !mist.length ? eine(eigen) : eine(mist), richtung: eine(nach) };
}
