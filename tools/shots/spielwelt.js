/* Spielwelten (js/spielwelt.js): jede Show vor dem Start, beim Host, am Beamer und auf dem Handy.
     node spielwelt.js                    alles, rund 4 Minuten ohne Grafikkarte
     GPU=1 node spielwelt.js host         Einrichtung, 1440x900, 1920x1080 und schmal
     GPU=1 node spielwelt.js beamer       Lobby im echten Beamerfenster mit 0, 1, 7 und 16 Leuten
     GPU=1 node spielwelt.js handy        Lobby und Pause, 390x844, 320x568 und quer
     GPU=1 node spielwelt.js ruhe         mit „Bewegung reduzieren“ steht alles still
     GPU=1 node spielwelt.js wechsel      Ablauf: Menue, Wechsel, Start, F5, Schalter, altes Handy
     ... --shows jury,idt                 nur diese Shows
   Bilder nach out/welt-*.png, dazu je Teil ein Bogen out/welt-bogen-<teil>.png. Gemeldet werden JS-Fehler,
   Ueberlauf, abgeschnittene Bedienung und Kontrast unter 4,5 (ab 24 px 3) gegen die echten Bildpunkte dahinter
   (Verfahren aus kontrast.js, hier mit dem Sollwert selbst statt zwei Dritteln davon). */
'use strict';
const { start, host, beamer } = require('./basis.js'), fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, 'out'), arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const ALLE = ['feud', 'jeopardy', 'wwm', 'wwds', 'ddf', 'pih', 'tp', 'jury', 'idt', 'kof', 'kam', 'zed', 'vsb'], SHOWS = arg('shows', ALLE.join(',')).split(',');
const SETUP = s => s === 'feud' ? 'setup-screen' : s + '-setup-screen', EDIT = s => s === 'feud' ? 'edit-screen' : s + '-edit-screen';
const TEILE = process.argv.slice(2).filter((a, i, l) => !a.startsWith('--') && !(l[i - 1] || '').startsWith('--')), will = t => !TEILE.length || TEILE.includes(t);
const LEUTE = ['Anna', 'Bert', 'Carla', 'Dieter', 'Eva', 'Frank', 'Gina', 'Hugo', 'Hannelore-Friederike', 'Ida', 'Jo', 'Karl-Heinz', 'Lotte', 'Max', 'Nina', 'Otto'];
const TIERE = ['🦊', '🐼', '🐸', '🐵', '🦁', '🐯', '🐨', '🐷'], FARBEN = ['#E8453C', '#F97316', '#FFD23F', '#22C55E', '#3B82F6', '#8B5CF6', '#EC4899', '#14B8A6'];
const befunde = [], fehler = [];
let anzahl = 0;
const melde = t => { befunde.push(t); console.log('  ! ' + t); };

/** Leute in die Ersatz-Datenbank der Hostseite. Laeuft in der Seite. */
const EINLASS = ([namen, tiere, farben]) => {
  const pr = {}, pl = {};
  namen.forEach((n, i) => { const k = n.toLowerCase(), team = i % 3 === 2 ? null : i % 2; pr[k] = { name: n, account: k, avatar: tiere[i % 8], color: farben[i % 8], team, ts: 1000 + i }; pl[k] = { name: n, avatar: tiere[i % 8], color: farben[i % 8], team, seen: Date.now() }; });
  __fbSet('buzzer/presence', pr); __fbSet('buzzer/players', pl);
};
const einlass = (p, n) => p.evaluate(EINLASS, [LEUTE.slice(0, n), TIERE, FARBEN]);

/** Texte, deren Kontrast nicht reicht. Alles innerhalb des Fensters, was wirklich obenauf liegt. */
async function kontrast(p, wo, wurzel) {
  await ruhig(p);
  const L = await p.evaluate(wurzel => {
    const out = [], w = document.createTreeWalker(document.querySelector(wurzel) || document.body, 4); let x;
    while ((x = w.nextNode())) {
      const e = x.parentElement; if (!/[\p{L}\p{N}]/u.test(x.data) || !e || e.closest('svg, .welt-titel') || /SCRIPT|STYLE|OPTION|TEXTAREA/.test(e.tagName) || !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
      const r = document.createRange(); r.selectNodeContents(x); const q = r.getBoundingClientRect();
      if (q.width < 4 || q.height < 4 || q.top < 0 || q.bottom > innerHeight || q.left < 0 || q.right > innerWidth) continue;
      let zu = false; for (let a = e; a && a !== document.body; a = a.parentElement) if (getComputedStyle(a).overflowY !== 'visible') { const z = a.getBoundingClientRect(); if (q.top < z.top - 1 || q.bottom > z.bottom + 1) zu = true; } if (zu) continue;   // im Rollkasten weggeschnitten
      if (getComputedStyle(document.body).pointerEvents !== 'none' && [[.5, .5], [.1, .1], [.9, .95]].some(([x, y]) => { const m = document.elementFromPoint(q.left + q.width * x, q.top + q.height * y); return m && !(m === e || e.contains(m) || m.contains(e)); })) continue;   // ganz oder halb von der Leiste verdeckt
      const st = getComputedStyle(e); let o = 1; for (let a = e; a; a = a.parentElement) o *= Number(getComputedStyle(a).opacity);
      out.push({ t: x.data.trim().slice(0, 30), f: st.color, o, px: parseFloat(st.fontSize), b: Number(st.fontWeight), k: (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/)[0] : e.tagName.toLowerCase()) + ' < ' + (e.parentElement.id || String(e.parentElement.className).split(' ')[0]), r: [q.left, q.top, q.width, q.height] });
    }
    // Eingabefelder und Auswahllisten haben keinen Textknoten
    (document.querySelector(wurzel) || document).querySelectorAll('input:not([type=checkbox]):not([type=color]):not([type=file]):not([type=radio]), select').forEach(e => { const q = e.getBoundingClientRect(), st = getComputedStyle(e); if (!e.checkVisibility({ visibilityProperty: true }) || q.top < 0 || q.bottom > innerHeight || q.width < 10) return; const m = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); if (m !== e) return; const l = parseFloat(st.paddingLeft) + 8; out.push({ t: 'Feld ' + (e.value || e.placeholder).slice(0, 20), f: st.color, o: 1, px: parseFloat(st.fontSize), b: Number(st.fontWeight), k: '#' + e.id, r: [q.left + l, q.top + q.height * .3, Math.min(90, q.width - l - 8), q.height * .4] }); });
    return out;
  }, wurzel);
  const h = await p.addStyleTag({ content: '*,*::before,*::after{transition:none!important;animation-play-state:paused!important} body *{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important}' });
  const b = (await p.screenshot()).toString('base64');
  await h.evaluate(e => e.remove());
  const erg = await p.evaluate(async ([b, L, dpr]) => {
    const i = new Image(); i.src = 'data:image/png;base64,' + b; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0);
    const lin = v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4, lum = q => .2126 * lin(q[0]) + .7152 * lin(q[1]) + .0722 * lin(q[2]), f = i.width / innerWidth;
    return L.map(l => { const m = (l.f.match(/[\d.]+/g) || []).map(Number); let a = (m[3] ?? 1) * l.o; if (l.f.startsWith('color(')) { m.splice(0, m.length, ...m.map(v => v * 255)); a = l.o; } const [x, y, w, h] = l.r.map(v => Math.round(v * f)), d = g.getImageData(x, y, Math.max(1, w), Math.max(1, h)).data, K = [];
      for (let j = 0; j < d.length; j += 4 * Math.max(1, Math.floor(d.length / 4 / 500))) { const bg = [d[j], d[j + 1], d[j + 2]], fg = bg.map((v, n) => v * (1 - a) + m[n] * a), A = lum(fg), B = lum(bg); K.push((Math.max(A, B) + .05) / (Math.min(A, B) + .05)); } K.sort((p, q) => p - q); return { ...l, med: K[K.length >> 1], p10: K[Math.floor(K.length * .1)] }; });
  }, [b, L]);
  let min = 99;
  for (const e of erg) { const soll = e.px >= 24 || (e.px >= 18.6 && e.b >= 700) ? 3 : 4.5; min = Math.min(min, e.med); if (e.med < soll || e.p10 < soll * .72) melde(`${wo}: Kontrast ${e.med.toFixed(1)} (schwaechste Stellen ${e.p10.toFixed(1)}, noetig ${soll}) "${e.t}" ${e.k}`); }
  return [erg.length, min];
}
/** Steht etwas neben dem Fenster, ist Text abgeschnitten, liegt ein Knopf unter einem anderen? */
async function masse(p, wo, wurzel, hoch) {
  const l = await p.evaluate(([w, hoch]) => { const r = [], d = document.documentElement, b = document.querySelector(w); if (d.scrollWidth > innerWidth + 1) r.push(`${d.scrollWidth - innerWidth} px zu breit`); if (hoch && b) { let u = 0, o = 0; b.querySelectorAll('*').forEach(e => { if (!e.checkVisibility({ visibilityProperty: true }) || e.closest('svg')) return; const q = e.getBoundingClientRect(); if (!q.width) return; u = Math.max(u, q.bottom - innerHeight); o = Math.max(o, -q.top); }); if (u > 1) r.push(`${Math.round(u)} px unter dem Rand`); if (o > 1) r.push(`${Math.round(o)} px ueber dem Rand`); }
    if (b) b.querySelectorAll('button, input, select, label, b, span').forEach(e => { if (!e.checkVisibility() || e.closest('svg, .welt-titel') || !/BUTTON|LABEL/.test(e.tagName)) return; if (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).textOverflow !== 'ellipsis' && e.clientWidth) r.push(`"${e.textContent.trim().slice(0, 24)}" abgeschnitten`); }); return r; }, [wurzel, hoch]);
  l.forEach(t => melde(wo + ': ' + t));
}
async function bogen(ctx, teil, bilder, spalten, breit) {
  if (!bilder.length) return; const p = await ctx.newPage(); await p.setViewportSize({ width: breit, height: 900 });
  await p.setContent(`<style>body{margin:0;background:#666;display:grid;grid-template-columns:repeat(${spalten},1fr);gap:6px}img{width:100%;display:block}</style>` + bilder.map(f => `<img src="data:image/png;base64,${fs.readFileSync(f).toString('base64')}">`).join('')); await p.screenshot({ path: path.join(OUT, `welt-bogen-${teil}.png`), fullPage: true }); await p.close();
}
const bild = async (p, name) => { await ruhig(p); const f = path.join(OUT, `welt-${name}.png`); await p.screenshot({ path: f }); anzahl++; return f; };

const T = {
  async host(s) {
    for (const [w, h, n] of [[1440, 900, 7], [1920, 1080, 16], [760, 900, 3]]) {
      const c = await s.ctx({ viewport: { width: w, height: h } }), p = await host(c, s.base, '', fehler, 'host'), l = [];
      await einlass(p, n);
      for (const show of SHOWS) {
        await p.evaluate(id => { showScreen('menu-screen'); showScreen(id); }, SETUP(show)); await p.waitForTimeout(250); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(700);
        const wo = `host ${show} ${w}x${h}`; l.push(await bild(p, `host-${show}-${w}`));
        const [k, min] = await kontrast(p, wo, '.screen.active'); await masse(p, wo, '.screen.active');
        const st = await p.evaluate(() => { const b = document.querySelector('.screen.active .setup-actions .btn-primary').getBoundingClientRect(); return b.top >= 0 && b.bottom <= innerHeight; }); if (!st) melde(wo + ': "Spiel starten" nicht im Bild');
        // unteres Ende der Einrichtung
        const unten = await p.evaluate(() => { const d = document.documentElement, r = d.scrollHeight - innerHeight; scrollTo(0, r); return r; }); if (unten > 4) { await p.waitForTimeout(80); await bild(p, `host-${show}-${w}-unten`); await kontrast(p, wo + ' unten', '.screen.active'); }
        console.log(`${wo}: ${k} Texte, schwaechster ${min.toFixed(1)}, ${unten} px zu scrollen`);
      }
      if (w === 1440) for (const show of SHOWS.filter(s => s !== 'zed' && s !== 'vsb')) {   /* die beiden haben keinen Editor */ await p.evaluate(id => showScreen(id), EDIT(show)); await p.waitForTimeout(500); await bild(p, `editor-${show}`); await kontrast(p, `editor ${show}`, '.screen.active'); }
      if (w > 1000) await bogen(c, 'host-' + w, l, 3, 2400); await c.close();
    }
  },
  async beamer(s) {
    const c = await s.ctx(), p = await host(c, s.base, '', fehler, 'host'), b = await beamer(c, p, fehler, 'welt'), l = []; await p.evaluate(() => { window.jeopardyJoinUrl = () => 'https://iryo.party/buzzer'; });
    for (const show of SHOWS) for (const n of [0, 1, 7, 16]) {
      await einlass(p, n); await p.evaluate(id => { showScreen('menu-screen'); showScreen(id); }, SETUP(show)); await b.waitForFunction(n => document.body.classList.contains('welt-lobby-an') && document.querySelectorAll('.wl-p').length === n, n, { timeout: 5000 }).catch(() => melde(`beamer ${show} ${n}: Leute kommen nicht an`));
      await b.evaluate(() => document.fonts.ready); await b.waitForTimeout(1100);
      const wo = `beamer ${show} ${n} Leute`, f = await bild(b, `beamer-${show}-${n}`); if (n === 7) l.push(f);
      const [k, min] = await kontrast(b, wo, '#welt-lobby'); await masse(b, wo, '#welt-lobby .wl-inhalt', true);
      const g = await b.evaluate(() => { const q = document.querySelector('.wl-qr svg').getBoundingClientRect(), a = document.querySelector('.wl-adresse b'), r = (x, y) => !(x.right <= y.left + 1 || y.right <= x.left + 1 || x.bottom <= y.top + 1 || y.bottom <= x.top + 1), P = [...document.querySelectorAll('.wl-p')].map(e => e.getBoundingClientRect()), F = ['.wl-titel', '.wl-satz span', '.wl-mit'].map(x => [x, document.querySelector(x).getBoundingClientRect()]); return { qr: Math.round(q.width), a: parseFloat(getComputedStyle(a).fontSize), name: Math.min(99, ...[...document.querySelectorAll('.wl-p .wl-name b')].map(e => parseFloat(getComputedStyle(e).fontSize))), u: F.flatMap(([x, y], i) => [...F.slice(i + 1).filter(z => r(y, z[1])).map(z => x + ' ueber ' + z[0]), ...(P.some(z => r(y, z)) ? [x + ' ueber den Leuten'] : [])]) }; });
      g.u.forEach(t => melde(wo + ': ' + t)); if (g.qr < 180) melde(`${wo}: QR nur ${g.qr} px`);
      console.log(`${wo}: ${k} Texte, schwaechster ${min.toFixed(1)}, QR ${g.qr} px, Adresse ${Math.round(g.a)} px, Namen ${Math.round(g.name)} px`);
    }
    await bogen(c, 'beamer', l, 3, 2400); await c.close();
  },
  /* Host und Handy im selben Browser ueber fbshared.js: das Feld buzzer/welt laeuft also den echten Weg. */
  async handy(s) {
    for (const [w, h, name] of [[390, 844, 'Anna'], [320, 568, 'Hannelore-Friederike W.'], [844, 390, 'Anna'], [667, 375, 'Hannelore-Friederike W.']]) {
      const { c, p, m } = await paar(s, w, h, name), l = [], hoch = h > w;
      for (const show of SHOWS) {
        await p.evaluate(id => { showScreen('menu-screen'); showScreen(id); }, SETUP(show)); await m.waitForFunction(x => document.documentElement.dataset.welt === x, show, { timeout: 5000 }).catch(() => melde(`handy ${show}: Welt kommt nicht an`));
        await m.evaluate(() => document.fonts.ready); await m.waitForTimeout(1500);
        const wo = `handy ${show} ${w}x${h}`; l.push(await bild(m, `handy-${show}-${w}`)); const [k, min] = await kontrast(m, wo, '.screen.active'); await masse(m, wo, '.screen.active', true); await ueberlappt(m, wo);
        await m.evaluate(() => { everActive = true; refreshRoot(); }); await m.waitForTimeout(700); if (hoch) await bild(m, `handy-${show}-${w}-pause`); const [k2, min2] = await kontrast(m, wo + ' Pause', '.screen.active'); await masse(m, wo + ' Pause', '.screen.active', true); await ueberlappt(m, wo + ' Pause');
        await m.evaluate(() => { everActive = false; refreshRoot(); }); console.log(`${wo}: ${k}+${k2} Texte, schwaechster ${Math.min(min, min2).toFixed(1)}`);
      }
      await bogen(c, `handy-${w}`, l, hoch ? 9 : 3, hoch ? 2700 : 2000); await c.close();
    }
  },
  /* "Bewegung reduzieren": in keiner Welt darf etwas laufen. */
  async ruhe(s) {
    const c = await s.ctx({ reducedMotion: 'reduce' }), p = await host(c, s.base, '', fehler, 'host'), b = await beamer(c, p, fehler, 'ruhe'), m = await c.newPage(); await m.goto(s.base + '/buzzer/'); await einlass(p, 5);
    const laeuft = x => x.evaluate(() => document.getAnimations().filter(a => a.playState === 'running' && (a.effect.getComputedTiming().iterations === Infinity || a.effect.getComputedTiming().duration > 50)).map(a => (a.effect.target.id || a.effect.target.className) + ' ' + (a.animationName || a.transitionProperty)));
    for (const show of SHOWS) { await p.evaluate(id => { showScreen('menu-screen'); showScreen(id); }, SETUP(show)); await m.evaluate(x => { document.querySelectorAll('.screen').forEach(e => e.classList.toggle('active', e.id === 'screen-wait')); __fbSet('buzzer/welt', x); }, show); await b.waitForTimeout(700);
      for (const [n, x] of [['Host', p], ['Beamer', b], ['Handy', m]]) { const l = (await laeuft(x)).filter(t => !/^(screenIn|pr-dot|setup)/.test(t)); if (l.length) melde(`ruhe ${show} ${n}: laeuft trotzdem - ${[...new Set(l)].slice(0, 4).join(', ')}`); } }
    console.log('Bewegung reduzieren: ' + SHOWS.length + ' Welten geprueft'); await c.close();
  },
  async wechsel(s) {
    let gut = 0; const pruefe = (t, ok, ist) => { if (ok) { gut++; console.log('  ok ' + t); } else melde(`${t} (${JSON.stringify(ist)})`); };
    const { c, p, m } = await paar(s, 390, 844, 'Anna'), b = await beamer(c, p, fehler, 'wechsel');
    const da = async (x, f, t, a) => x.waitForFunction(f, a, { timeout: t || 5000 }).then(() => true, () => false), feld = () => p.evaluate(() => __fbGet('buzzer/welt'));
    const lobby = () => b.evaluate(() => { const e = document.getElementById('welt-lobby'); return !!e && getComputedStyle(e).visibility === 'visible' && Number(getComputedStyle(e).opacity) > .98; });
    /* Die Blende haengt an der Bildrate des verdeckten Fensters: warten statt fester 1,5 s, die Dauer steht in der Ausgabe. */
    const bald = async soll => { const t0 = Date.now(); while (Date.now() - t0 < 6000) { if (await lobby() === soll) { console.log('     Blende ' + (Date.now() - t0) + ' ms'); return true; } await b.waitForTimeout(100); } return false; };
    pruefe('Menue: keine Welt, Handy in der alten Lobby', !(await p.evaluate(() => document.documentElement.dataset.welt)) && !(await m.evaluate(() => document.documentElement.dataset.welt)) && await m.evaluate(() => screenActive('screen-lobby')));
    pruefe('Menue: am Beamer das Logo', !(await lobby()) && await b.evaluate(() => document.querySelector('#board-idle').checkVisibility()));
    await p.evaluate(() => applyTheme('K')); await p.evaluate(() => showScreen('jury-setup-screen'));
    pruefe('Einrichtung: Host in der Welt, Richtung K ruht', await p.evaluate(() => document.documentElement.dataset.welt === 'jury' && !document.documentElement.dataset.theme));
    pruefe('Beamer behaelt die Richtung K', await b.evaluate(() => document.documentElement.dataset.theme) === 'K');
    pruefe('Handy folgt ohne Neuladen', await da(m, () => document.documentElement.dataset.welt === 'jury'), await feld());
    pruefe('Beamer zeigt die Lobby mit Anna', await bald(true) && await da(b, () => document.querySelector('.wl-leute').textContent.includes('Anna')) && (await b.evaluate(() => document.querySelector('.wl-leute').textContent)).includes('Anna'), [await lobby(), await b.evaluate(() => document.querySelector('.wl-leute').textContent)]);
    await p.evaluate(() => firebase.database().ref('buzzer/presence/bert').set({ name: 'Bert', account: 'bert', avatar: '🐼', color: '#22C55E', team: 1, ts: Date.now() })); pruefe('Bert erscheint live am Beamer', await da(b, () => document.querySelectorAll('.wl-p').length === 2));
    await p.evaluate(() => firebase.database().ref('buzzer/presence/anna/ts').set(Date.now() + 9e5)); await b.waitForTimeout(400); pruefe('Anna behaelt ihren Platz, wenn ihr Zeitstempel neu ist', await b.evaluate(() => document.querySelector('.wl-p b').textContent) === 'Anna');
    await p.evaluate(() => showScreen('jury-edit-screen')); await b.waitForTimeout(300); pruefe('Editor: Welt bleibt beim Host und am Beamer', await p.evaluate(() => document.documentElement.dataset.welt) === 'jury' && await lobby());
    await p.evaluate(() => { showScreen('jury-setup-screen'); openPlayersScreen('jury-setup-screen'); }); pruefe('Accounts verwalten: Welt bleibt', await p.evaluate(() => document.documentElement.dataset.welt) === 'jury' && await feld() === 'jury'); await p.evaluate(() => closePlayersScreen());
    await p.evaluate(() => { showScreen('menu-screen'); showScreen('idt-setup-screen'); }); pruefe('Wechsel zu Identitaeter: Handy und Beamer folgen', await da(m, () => document.documentElement.dataset.welt === 'idt') && await da(b, () => !!document.querySelector('.wl[data-welt=idt] .wl-av svg.idf')));
    const eben = await m.evaluate(() => [...document.querySelectorAll('#welt-hg div')].filter(e => e.classList.contains('an')).length); await m.waitForTimeout(1300); pruefe('Handy: danach genau eine Kulissenebene', await m.evaluate(() => [...document.querySelectorAll('#welt-hg div')].filter(e => e.classList.contains('an')).length) === 1, eben);
    await p.evaluate(() => showScreen('menu-screen')); pruefe('Zurueck im Menue: alles wieder wie vorher', await p.evaluate(() => !document.documentElement.dataset.welt && document.documentElement.dataset.theme === 'K') && await da(m, () => !document.documentElement.dataset.welt && document.documentElement.dataset.theme === 'K') && (await feld()) == null, await feld());
    pruefe('Beamer zeigt wieder das Logo', await bald(false));
    // Start: Vorhang deckt, Welt faellt, Handy bleibt bis zur ersten Frage in der Lobby der Show
    await p.evaluate(() => { showScreen('setup-screen'); startGame(); }); await b.waitForTimeout(900);
    pruefe('Start: Host traegt wieder die Richtung, Beamer ohne Lobby', await p.evaluate(() => !document.documentElement.dataset.welt && document.documentElement.dataset.theme === 'K') && !(await lobby()) && await b.evaluate(() => !!document.querySelector('.intro-overlay')));
    pruefe('Start: Handy wartet weiter in der Welt', await m.evaluate(() => document.documentElement.dataset.welt) === 'feud');
    await p.evaluate(() => { document.querySelectorAll('.intro-overlay,.black-backdrop,.welcome-overlay,.tut-overlay').forEach(e => e.remove()); showScreen('game-screen'); loadRound(); }); pruefe('Erste Frage: Handy zeigt den Buzzer in der Richtung', await da(m, () => screenActive('screen-buzz') && !document.documentElement.dataset.welt && document.documentElement.dataset.theme === 'K'));
    await p.evaluate(() => feudBuzzEndRound()); pruefe('Pause: Handy wieder in der Welt der Show', await da(m, () => screenActive('screen-wait') && document.documentElement.dataset.welt === 'feud'));
    await p.evaluate(() => gmQuitShow()); pruefe('Beenden: Handy in der alten Lobby', await da(m, () => screenActive('screen-lobby') && !document.documentElement.dataset.welt));
    // F5 in der Einrichtung
    await p.evaluate(() => showScreen('tp-setup-screen')); await da(m, () => document.documentElement.dataset.welt === 'tp'); await p.reload({ waitUntil: 'load' }); await p.evaluate(() => { const g = document.getElementById('host-gate'); if (g) g.style.display = 'none'; });
    pruefe('F5 beim Host: Menue ohne Welt, Feld nach 1,5 s leer', !(await p.evaluate(() => document.documentElement.dataset.welt)) && await da(p, () => __fbGet('buzzer/welt') == null, 6000)); pruefe('F5 beim Host: Beamer haengt wieder am Logo', await da(b, () => !document.body.classList.contains('welt-lobby-an'), 6000));
    await p.evaluate(() => showScreen('wwds-setup-screen')); await da(m, () => document.documentElement.dataset.welt === 'wwds'); await m.reload(); pruefe('F5 am Handy: Welt ist gleich wieder da', await da(m, () => document.documentElement.dataset.welt === 'wwds' && screenActive('screen-lobby')));
    // Schalter
    await p.evaluate(() => { showScreen('menu-screen'); openDesigns(); weltenUmschalten(); showScreen('pih-setup-screen'); }); await m.waitForTimeout(500); pruefe('Schalter aus: Host, Handy und Beamer wie frueher', await p.evaluate(() => !document.documentElement.dataset.welt && document.documentElement.dataset.theme === 'K') && !(await m.evaluate(() => document.documentElement.dataset.welt)) && !(await lobby()));
    await p.evaluate(() => { showScreen('menu-screen'); openDesigns(); weltenUmschalten(); showScreen('pih-setup-screen'); }); pruefe('Schalter an: Welt wieder da', await da(m, () => document.documentElement.dataset.welt === 'pih'));
    // Unfug im Feld
    await p.evaluate(() => firebase.database().ref('buzzer/welt').set('__proto__')); pruefe('Unbekannter Wert im Feld: alte Lobby', await da(m, () => !document.documentElement.dataset.welt));
    console.log(`${gut} Punkte in Ordnung`); await c.close();
  },
};
/** Hostseite und angemeldetes Handy mit gemeinsamer Ersatz-Datenbank. */
async function paar(s, w, h, name) {
  const c = await s.ctx(), key = name.toLowerCase().replace(/[.#$/\[\]]/g, '_'); await c.route('**/firebase-database-compat.js', r => r.fulfill({ contentType: 'application/javascript', body: fs.readFileSync(path.join(__dirname, 'fbshared.js'), 'utf8') }));
  await c.addInitScript(([key, name]) => { if (location.pathname.includes('buzzer')) localStorage.setItem('buzzAccount', JSON.stringify({ key, name, avatar: '🦊', color: '#22C55E', pin: '12345' })); }, [key, name]);
  const p = await host(c, s.base, '', fehler, 'host'); await p.evaluate(([key, name]) => { firebase.database().ref('buzzer/players/' + key).set({ name, avatar: '🦊', color: '#22C55E', team: 1, seen: Date.now() }); firebase.database().ref('buzzer/teamNames').set(['Team Rot', 'Team Blau']); }, [key, name]);
  const m = await c.newPage(); m.on('pageerror', e => fehler.push('handy: ' + e.message)); await m.setViewportSize({ width: w, height: h }); await m.goto(s.base + '/buzzer/'); await m.waitForFunction(() => screenActive('screen-lobby')); await m.waitForTimeout(600); return { c, p, m };
}
/** Stehen in der Lobby zwei Teile uebereinander? Der Rahmen darf mit seinem Klebeband ueberstehen, die Kaesten nicht. */
async function ueberlappt(m, wo) {
  const l = await m.evaluate(() => { const E = [...document.querySelectorAll('.screen.active > *, .topbar')].filter(e => e.checkVisibility()).map(e => [e.id || e.className.split(' ')[0], e.getBoundingClientRect()]), r = []; E.forEach(([n, a], i) => E.slice(i + 1).forEach(([k, b]) => { const x = Math.min(a.right, b.right) - Math.max(a.left, b.left), y = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); if (x > 3 && y > 3) r.push(`${n} ueber ${k} (${Math.round(x)}x${Math.round(y)})`); })); return r; }); l.forEach(t => melde(wo + ': ' + t));
}
/** Endliche Animationen abwarten - mitten im Einblenden misst man halb durchsichtige Schrift. */
const ruhig = p => p.waitForFunction(() => document.getAnimations().every(a => a.playState !== 'running' || a.effect.getComputedTiming().endTime === Infinity) && [...document.querySelectorAll('.screen.active')].every(e => Number(getComputedStyle(e).opacity) > .98), null, { timeout: 8000 }).catch(() => {});
(async () => {
  fs.mkdirSync(OUT, { recursive: true }); const s = await start();
  for (const t of Object.keys(T)) if (will(t)) { try { await T[t](s); } catch (e) { fehler.push(t + ': ' + e.message.split('\n').slice(0, 3).join(' ')); } }
  await s.ende(); console.log(`\n${anzahl} Bilder, ${befunde.length} Befunde, ${fehler.length} Fehler`); [...new Set(fehler)].forEach(f => console.log('  Fehler ' + f)); [...new Set(befunde)].forEach(f => console.log('  - ' + f));
  process.exit(befunde.length || fehler.length ? 1 : 0);
})();
