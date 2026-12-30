/* Musik der Partyspiele (js/spiel-musik.js): laeuft je Phase das richtige Stueck, wird es bei Ansagen leiser, macht es nach
   einem Zwischenspiel dort weiter, wo es war, und ist beim Verlassen Ruhe?   node musik.js [kof,idt,kam]   rund 40 s */
'use strict';
const { start, host, AUFBAU } = require('./basis.js'), warte = ms => new Promise(ok => setTimeout(ok, ms));
/** [Phase, Schritt, erwartetes Stueck] */
const PLAN = {
  kof: { M: 'KOF_MUSIK', z: 'kofState', quit: 'kofQuit', um: 'kofMusikUmschalten', schau: [['packen', '', 'kof-halle'], ['unterschieben', '', 'kof-heimlich'], ['koffer', 'roentgen', 'kof-halle'], ['done', '', 'kof-feier']] },
  idt: { M: 'IDT_MUSIK', z: 'idtState', quit: 'idtQuit', um: 'idtMusikUmschalten', schau: [['intro', '', 'idt-revier'], ['fragen', '', 'idt-verhoer'], ['intro', '', 'idt-revier'], ['done', '', 'idt-feier']] },
  kam: { M: 'KAM_MUSIK', z: 'kamState', quit: 'kamQuit', um: 'kamMusikUmschalten', schau: [['intro', '', 'kam-warten'], ['runde', 'stand', 'kam-spiel'], ['intro', '', 'kam-warten'], ['done', '', 'kam-feier']] },
};
(async () => {
  const s = await start(), fehler = []; let ok = 0, schlecht = 0; const check = (n, w, i = '') => { w ? ok++ : schlecht++; console.log((w ? 'OK    ' : 'FEHLT ') + n + (i === '' ? '' : '  ' + i)); };
  await Promise.all((process.argv[2] || 'kof,idt,kam').split(',').map(async k => {
    const P = PLAN[k], c = await s.ctx(), p = await host(c, s.base, '', fehler, k); await p.mouse.click(5, 5); await p.evaluate(AUFBAU[k]); await warte(600);
    const lage = () => p.evaluate(`${P.M}.lage`), an = async (ph, sch) => { await p.evaluate(`${P.z}.phase=${JSON.stringify(ph)};${P.z}.schritt=${JSON.stringify(sch)};${P.z}.zeitEnde=0;${P.M}.anwerfen()`); return bis(l => l.laeuft && l.stueck && l.stueck.includes(P.schau.find(x => x[0] === ph)[2]) && l.pegel > .5 && l.zeit > 1); };
    /** Wartet auf das Ergebnis statt auf die Uhr: nebenbei rechnet oft noch etwas. */
    const bis = async f => { let l; for (let i = 0; i < 75; i++) { await warte(200); if (f(l = await lage())) break; } return l; };
    let frueher = 0;
    for (const [i, [ph, sch, soll]] of P.schau.entries()) { const l = await an(ph, sch); check(`${k} ${ph}: ${soll}`, l.laeuft && l.stueck && l.stueck.includes(soll) && l.pegel > .5 && l.zeit > 1, `Pegel ${l.pegel.toFixed(2)}, ${l.zeit.toFixed(1)} s`); if (i === 0) { await warte(3000); frueher = (await lage()).zeit; } if (i === 2) check(`${k}: macht weiter, wo es war`, l.zeit > frueher + .3, `${frueher.toFixed(1)} → ${l.zeit.toFixed(1)} s`); }
    await an(...P.schau[1]); const laut = (await bis(l => l.pegel > .85)).pegel; await p.evaluate(`${k}StimmeLaeuft={q:{stop(){}},g:{gain:{setTargetAtTime(){}}},ctx:{currentTime:0}}`); const leise = (await bis(l => l.pegel < .69)).pegel; check(`${k}: leiser, wenn David spricht`, leise < laut - .12, `${laut.toFixed(2)} → ${leise.toFixed(2)}`); await p.evaluate(`${k}StimmeLaeuft=null`);
    await p.evaluate(`${P.um}()`); check(`${k}: Schalter aus`, !(await bis(l => !l.laeuft)).laeuft); await p.evaluate(`${P.um}()`); check(`${k}: Schalter an`, (await bis(l => l.laeuft && l.stueck)).laeuft);
    await p.evaluate(`${P.quit}()`); check(`${k}: im Menue still`, !(await bis(l => !l.laeuft)).laeuft); await c.close();
  }));
  await s.ende(); check('keine JS-Fehler', !fehler.length, [...new Set(fehler)].slice(0, 4).join(' | ')); console.log(ok + ' OK, ' + schlecht + ' fehlen'); process.exit(schlecht ? 1 : 0);
})();
