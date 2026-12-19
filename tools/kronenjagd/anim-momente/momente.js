/* KRONENJAGD - Markup der grossen Momente.

   Laeuft im HAUPTFENSTER (Host). kjMomentHtml() liefert eine fertige
   Zeichenkette; die kommt per setHtml in einen Halter, der Spiegel traegt
   sie auf den Beamer, dort spielt momente.css den Moment ab. Hier wird nichts
   animiert und kein Timer gesetzt - ausser den Zeitwerten (--d, --start ...),
   die als CSS-Variablen im Markup stehen.

   Beim Einbau: kjEsc durch escapeHtml aus js/core.js ersetzen. */

/** Acht feste Spielerfarben (c) mit lesbarer Schrift darauf (f) =
 *  KJ_SPIELERFARBEN (brett/brett-daten.js: hex -> c, ink -> f). */
const KJ_FARBEN = [
  { c: '#E8453C', f: '#FFFFFF' },  // rot
  { c: '#3B82F6', f: '#FFFFFF' },  // blau
  { c: '#22C55E', f: '#06210F' },  // gruen
  { c: '#FACC15', f: '#2A2000' },  // gelb
  { c: '#A855F7', f: '#FFFFFF' },  // violett
  { c: '#F97316', f: '#2A1100' },  // orange
  { c: '#EC4899', f: '#FFFFFF' },  // pink
  { c: '#06B6D4', f: '#002A33' },  // tuerkis
];

/** @typedef {{name:string, nr:number}} KjSpieler  nr = Platz in KJ_FARBEN */

/** @param {any} s */
function kjEsc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

/** Farbvariablen fuer ein style-Attribut. @param {KjSpieler} p */
function kjFarbe(p) {
  const f = KJ_FARBEN[((p.nr % 8) + 8) % 8];
  return `--kj-c:${f.c};--kj-cf:${f.f}`;
}

/** Spielstein. @param {KjSpieler} p  @param {string} [extra] */
function kjFigur(p, extra) {
  const ini = Array.from(String(p.name || '?').trim())[0] || '?';
  return `<span class="kj-figur ${extra || ''}" style="${kjFarbe(p)}">${kjEsc(ini.toUpperCase())}</span>`;
}

/** Zaehler von a nach b. @param {number} a @param {number} b @param {number} d Start in s @param {string} [cls] */
function kjZahl(a, b, d, cls) {
  return `<span class="kj-zahl kj-zaehlt ${cls || ''}" style="--von:${a | 0};--bis:${b | 0};--d:${d}"></span>`;
}

/** Halter fuer jeden Moment. Ein neuer Moment bekommt eine neue Nummer
 *  (data-n): nur so ersetzt morphMirror das Element, statt es zu patchen,
 *  und die Animation laeuft von vorn. */
let kjMomentNr = 0;
/** @param {string} art @param {string} innen @param {string} [stil] */
function kjHuelle(art, innen, stil) {
  kjMomentNr++;
  return `<div class="kj-mo" data-mo="${art}" data-n="${kjMomentNr}" id="kj-mo-${kjMomentNr}" style="${stil || ''}" role="status" aria-live="polite">`
    + `<div class="kj-mo-grund"></div>${innen}</div>`;
}

/** Wie viele Muenzen (Kronen) zeigen? Leere Werte als 0. @param {any} n */
const kjN = n => Math.max(0, Number(n) || 0);

const KJ_MOMENTE = {

  /** @param {{spieler:KjSpieler, kronen:number}} d */
  krone(d) {
    const k = kjN(d.kronen);
    return kjHuelle('krone', `
      <div class="kj-strahlen"></div>
      <div class="kj-mitte">
        <div class="kj-sockel"><span class="kj-kr"></span>${kjFigur(d.spieler)}<span class="kj-ring"></span></div>
        <div class="kj-name kj-auf" style="--d:1.3">${kjEsc(d.spieler.name)}</div>
        <div class="kj-stand kj-auf" style="--d:1.5"><span class="kj-kr"></span>${kjZahl(k - 1, k, 1.7)}</div>
      </div>
      <div class="kj-blitz" style="--d:1.1"></div>`);
  },

  /** @param {{von:KjSpieler&{muenzen:number}, nach:KjSpieler&{muenzen:number}, anzahl:number}} d */
  dieb(d) {
    const n = Math.min(kjN(d.anzahl), kjN(d.von.muenzen)); // nie mehr, als da war (muenzen = Stand VOR dem Diebstahl)
    const start = 1.0, flug = Math.min(n, 10);
    const ende = start + (flug - 1) * .13 + .9;
    let muenzen = '';
    for (let i = 0; i < flug; i++) muenzen += `<div class="kj-flug" style="--i:${i}"><span class="kj-mz"></span></div>`;
    const a = kjN(d.von.muenzen), b = kjN(d.nach.muenzen);
    return kjHuelle('dieb', `
      <div class="kj-mitte">
        <div class="kj-kopf">
          <div class="kj-zeile kj-auf" style="--d:.1">Diebstahl</div>
          <div class="kj-unter kj-fade" style="--d:.4"><b>${kjEsc(d.nach.name)}</b> nimmt ${kjEsc(d.von.name)} ${n} ${n === 1 ? 'Münze' : 'Münzen'} ab</div>
        </div>
        <div class="kj-dieb-seite kj-a">${kjFigur(d.von)}<div class="kj-name">${kjEsc(d.von.name)}</div>
          <div class="kj-konto"><span class="kj-mz"></span>${kjZahl(a, a - n, start, '')}</div></div>
        <div class="kj-dieb-seite kj-b">${kjFigur(d.nach)}<div class="kj-name">${kjEsc(d.nach.name)}</div>
          <div class="kj-konto"><span class="kj-mz"></span>${kjZahl(b, b + n, start + .6, '')}</div></div>
        <div class="kj-pfeil"></div>
        ${muenzen}
      </div>`, `--start:${start};--ende:${ende.toFixed(2)};--zt:${(ende - start).toFixed(2)}s`);
  },

  /** @param {{spieler:KjSpieler, was:string}} d */
  verrat(d) {
    return kjHuelle('verrat', `
      <div class="kj-mitte">
        <div class="kj-karte-ein"><div class="kj-wende">
          <div class="kj-rueck">?</div>
          <div class="kj-vorn">${kjFigur(d.spieler)}<div class="kj-name">${kjEsc(d.spieler.name)}</div><div class="kj-was">${kjEsc(d.was)}</div></div>
        </div></div>
        <div class="kj-stempel">Verrat</div>
      </div>
      <div class="kj-blitz"></div>`);
  },

  /** @param {{a:KjSpieler, b:KjSpieler, worum:string}} d */
  duell(d) {
    return kjHuelle('duell', `
      <div class="kj-haelfte kj-l" style="${kjFarbe(d.a)}">${kjFigur(d.a)}<div class="kj-name">${kjEsc(d.a.name)}</div></div>
      <div class="kj-haelfte kj-r" style="${kjFarbe(d.b)}">${kjFigur(d.b)}<div class="kj-name">${kjEsc(d.b.name)}</div></div>
      <div class="kj-gegen">gegen</div>
      <div class="kj-duell-fuss"><div class="kj-unter kj-auf" style="--d:1.1">${kjEsc(d.worum)}</div></div>
      <div class="kj-blitz"></div>`);
  },

  /** @param {{nr:number, von:number, titel:string, regel:string, handy:string, sekunden:number}} d */
  minispiel(d) {
    return kjHuelle('minispiel', `
      <div class="kj-titelkarte">
        <div class="kj-nr">Minispiel ${kjN(d.nr)} von ${kjN(d.von)}</div>
        <div class="kj-titel">${kjEsc(d.titel)}</div>
        <div class="kj-regel kj-fade" style="--d:.8">${kjEsc(d.regel)}</div>
        <div class="kj-handy kj-fade" style="--d:1.1">${kjEsc(d.handy)}</div>
        ${d.sekunden ? `<div class="kj-uhr">${kjN(d.sekunden)} s</div>` : ''}
      </div>`);
  },

  /** Platzierungen, von hinten nach vorn aufgedeckt.
   *  @param {{titel:string, plaetze:{spieler:KjSpieler, wert:string, lohn:number}[]}} d */
  ergebnis(d) {
    const p = d.plaetze || [], n = p.length;
    const zeilen = p.map((z, i) => {
      const d0 = .5 + (n - 1 - i) * .38 + (i === 0 ? .5 : 0);   // Platz 1 mit Atempause
      return `<div class="kj-platz ${i === 0 ? 'kj-erster' : ''}" style="--d:${d0.toFixed(2)}">
        <span class="kj-rang">${i + 1}.</span>${kjFigur(z.spieler)}<span>${kjEsc(z.spieler.name)}</span>
        <span class="kj-wert">${kjEsc(z.wert)}</span>
        <span class="kj-lohn ${kjN(z.lohn) ? '' : 'kj-null'}">${kjN(z.lohn) ? '+' + kjN(z.lohn) : '0'}<span class="kj-mz"></span></span></div>`;
    });
    return kjHuelle('ergebnis', `<div class="kj-ergebnis">
      <div class="kj-zeile kj-auf">${kjEsc(d.titel)}</div>
      <div class="kj-liste">${zeilen.join('')}</div></div>`);
  },

  /** Stimmen fallen einzeln, reihum, dann faerbt sich die Saeule mit den
   *  meisten. Gleichstand: alle hoechsten werden markiert.
   *  @param {{frage:string, kandidaten:{spieler:KjSpieler, stimmen:number}[], folge:string}} d */
  wahl(d) {
    const k = d.kandidaten || [];
    const max = Math.max(0, ...k.map(x => kjN(x.stimmen)));
    let t = .8; const schritt = .22;
    const stapel = k.map(() => /** @type {string[]} */ ([]));
    const gesamt = Math.max(0, ...k.map(x => kjN(x.stimmen)));
    for (let r = 0; r < gesamt; r++) k.forEach((x, i) => {
      if (kjN(x.stimmen) > r) { stapel[i].push(`<span class="kj-stimme" style="--d:${t.toFixed(2)}"></span>`); t += schritt; }
    });
    const urteil = t + .5;
    const sieger = k.filter(x => max > 0 && kjN(x.stimmen) === max);
    const saeulen = k.map((x, i) => `<div class="kj-saeule ${max > 0 && kjN(x.stimmen) === max ? 'kj-trifft' : ''}">
        <div class="kj-stapel">${stapel[i].join('')}</div>
        <span class="kj-anz kj-fade" style="--d:${urteil.toFixed(2)}">${kjN(x.stimmen)}</span>
        ${kjFigur(x.spieler)}<span class="kj-name">${kjEsc(x.spieler.name)}</span></div>`).join('');
    const satz = sieger.length === 1 ? `<b>${kjEsc(sieger[0].spieler.name)}</b> ${kjEsc(d.folge)}`
      : sieger.length > 1 ? `Gleichstand: ${sieger.map(x => `<b>${kjEsc(x.spieler.name)}</b>`).join(' und ')}` : 'Keine Stimmen abgegeben';
    return kjHuelle('wahl', `<div class="kj-wahl">
      <div class="kj-zeile kj-auf">${kjEsc(d.frage)}</div>
      <div class="kj-saeulen">${saeulen}</div>
      <div class="kj-unter kj-urteil">${satz}</div></div>`, `--urteil:${urteil.toFixed(2)}`);
  },

  /** @param {{runden:number[], regel:string}} d */
  finale(d) {
    const wort = Array.from('Finale').map((ch, i) => `<span style="--i:${i}">${ch}</span>`).join('');
    const runden = (d.runden || []).map((r, i) => `<span class="kj-runde" style="--i:${i}">${kjN(r)}</span>`).join('');
    return kjHuelle('finale', `<div class="kj-finale">
      <div class="kj-wort">${wort}</div>
      <div class="kj-runden">${runden}</div>
      <div class="kj-unter">${kjEsc(d.regel)}</div></div>`);
  },

  /** @param {{runde:number, von:number, stand:{spieler:KjSpieler, kronen:number, muenzen:number}[]}} d */
  pause(d) {
    const z = kjStandZeilen(d.stand, .3, 5);
    return kjHuelle('pause', `<div class="kj-pause">
      <div class="kj-pause-links kj-fade">
        <div class="kj-pause-wort">Pause</div>
        <div class="kj-unter">Runde ${kjN(d.runde)} von ${kjN(d.von)}. Gleich geht es weiter.</div>
        <div class="kj-atem"><i style="--i:0"></i><i style="--i:1"></i><i style="--i:2"></i></div>
      </div>
      <div class="kj-stand">${z}</div></div>`);
  },

  /** Endstand, bereits sortiert (Kronen, dann Muenzen). Podest 3, Rest daneben.
   *  @param {{stand:{spieler:KjSpieler, kronen:number, muenzen:number}[]}} d */
  sieg(d) {
    const s = d.stand || [];
    const hoehe = ['40cqh', '28cqh', '20cqh'];
    const dl = [2.2, 1.2, .3];      // 3. zuerst, 1. zuletzt
    const sieg = dl[0] + 1.6;
    const stufe = i => s[i] ? `<div class="kj-stufe kj-p${i + 1}" style="--d:${dl[i]};--h:${hoehe[i]}">
        ${i === 0 ? '<span class="kj-kr"></span>' : ''}${kjFigur(s[i].spieler)}
        <div class="kj-name">${kjEsc(s[i].spieler.name)}</div>
        <div class="kj-zahlpaar"><span class="kj-kr"></span>${kjN(s[i].kronen)}<span class="kj-mz"></span>${kjN(s[i].muenzen)}</div>
        <div class="kj-block">${i + 1}</div></div>` : '<div></div>';
    const rest = s.slice(3).map((x, j) => `<div class="kj-stand-zeile" style="--d:${(sieg + .6 + j * .15).toFixed(2)}">
        <span class="kj-rang">${j + 4}.</span>${kjFigur(x.spieler)}<span>${kjEsc(x.spieler.name)}</span>
        <span class="kj-zahlpaar"><span class="kj-kr"></span>${kjN(x.kronen)}<span class="kj-mz"></span>${kjN(x.muenzen)}</span></div>`).join('');
    let konfetti = '';
    for (let i = 0; i < 36; i++) {
      const r = (a) => { const x = Math.sin(i * 12.9898 + a * 78.233) * 43758.5453; return x - Math.floor(x); };
      konfetti += `<i style="${kjFarbe({ name: '', nr: i })};--x:${(r(1) * 100).toFixed(1)};--w:${((r(2) - .5) * 20).toFixed(1)};--r:${(r(3) * 3 - 1.5).toFixed(2)};--t:${(2.6 + r(4) * 2).toFixed(2)};--v:${(r(5) * 2.5).toFixed(2)}"></i>`;
    }
    return kjHuelle('sieg', `<div class="kj-strahlen"></div><div class="kj-konfetti">${konfetti}</div>
      <div class="kj-ehrung">
        <div class="kj-podest">${stufe(1)}${stufe(0)}${stufe(2)}</div>
        <div class="kj-rest">${rest}</div>
      </div>
      <div class="kj-blitz"></div>`, `--sieg:${sieg}`);
  },
};

/** Zwischenstand-Zeilen (Pause, Rangliste).
 *  @param {{spieler:KjSpieler, kronen:number, muenzen:number}[]} stand
 *  @param {number} d0 @param {number} schritt  Zeiten in s; Schritt in 1/100 s */
function kjStandZeilen(stand, d0, schritt) {
  return (stand || []).map((x, i) => `<div class="kj-stand-zeile ${i === 0 ? 'kj-vorn' : ''}" style="--d:${(d0 + i * schritt / 100).toFixed(2)}">
      <span class="kj-rang">${i + 1}.</span>${kjFigur(x.spieler)}<span>${kjEsc(x.spieler.name)}</span>
      <span class="kj-zahlpaar ${kjN(x.kronen) ? '' : 'kj-null'}"><span class="kj-kr"></span>${kjN(x.kronen)}</span>
      <span class="kj-zahlpaar"><span class="kj-mz"></span>${kjN(x.muenzen)}</span></div>`).join('');
}

/** @param {keyof typeof KJ_MOMENTE} art @param {any} daten @returns {string} */
function kjMomentHtml(art, daten) {
  const f = KJ_MOMENTE[art];
  return f ? f(daten) : '';
}

/** Ungefaehre Dauer bis das Endbild steht (s) - fuer den Host, wann er
 *  weiterschalten darf. Die Pause steht, bis sie aufgehoben wird. */
const KJ_DAUER = { krone: 2.8, dieb: 3.6, verrat: 3.4, duell: 2.0, minispiel: 2.0, ergebnis: 4.5, wahl: 5, finale: 2.8, pause: 1.2, sieg: 6 };
