/* Prueft „Ich spiele mit" (js/mitspielen.js): node mitspielen.js [jury|idt|kof|kam ...]
   Spielt je Spiel einen ganzen Abend, in dem niemand am Laptop etwas drueckt. Die Lesezeiten werden uebersprungen, die
   Uhren fuers Schreiben und Packen von Hand ausgeloest. Nach jedem Schritt darf im Steuerfenster nichts Geheimes stehen. */
'use strict';
const B = require('./basis.js');
const SPIELE = process.argv.slice(2).filter(a => /^(jury|idt|kof|kam)$/.test(a));
(async () => {
  const s = await B.start(), fehler = [], c = await s.ctx({}); let schlecht = 0;
  const h = await B.host(c, s.base, '', fehler, 'H');
  for (const g of SPIELE.length ? SPIELE : ['jury', 'idt', 'kof', 'kam']) {
    await h.evaluate(g => { hostMitSetzen(true); showScreen(g + '-setup-screen'); }, g); await h.waitForTimeout(500);
    const r = await h.evaluate(async g => {
      const Z = () => ({ jury: juryState, idt: idtState, kof: kofState, kam: kamState })[g], N = { jury: 'Jury', idt: 'Idt', kof: 'Kof', kam: 'Kam' }[g], F = [], wege = [], verrat = [];
      const box = document.querySelector(`#${g}-setup-screen .host-mit input`); if (!box || !box.checked) F.push('Schalter fehlt oder steht falsch');
      allPlayers = ['Anna', 'Bert', 'Carla', 'Dieter', 'Eva'].map((n, i) => ({ key: n.toLowerCase(), name: n, avatar: '🦊', color: '#22C55E', team: i % 2 }));
      Object.assign(roster(g), { selected: new Set(allPlayers.map(p => p.key)), guests: [], seeded: true });
      const alt = [window.runIntroThen, window.openBoardPopout, window.commitGamemasterHtml, window.alert]; let html = '';
      window.runIntroThen = () => {}; window.openBoardPopout = () => {}; window.commitGamemasterHtml = x => { html = x; }; window.alert = t => F.push('alert: ' + t);
      window['start' + N](); document.querySelectorAll('.black-backdrop,.intro-overlay').forEach(x => x.remove()); showScreen(g + '-screen');
      const geheim = { jury: () => juryState.phase === 'entlarvung' || ['ehrung', 'highlight', 'done'].includes(juryState.phase) ? [] : juryState.jury.map(j => juryRegel(j.regel).kurz).concat(juryState.phase === 'schreiben' ? Object.values(juryState.hostTexte) : []),
        idt: () => ['ehrung', 'highlight', 'done'].includes(idtState.phase) ? [] : idtState.faelle.flatMap(f => f.texte.filter(t => t && t !== IDT_SCHWEIGEN)).concat(['ECHT', 'falsch, von', 'als Anna:']),
        kof: () => ['ehrung', 'schau', 'done'].includes(kofState.phase) ? [] : kofState.koffer.flatMap(k => k.dinge.map(l => kofDingName(l.id))).concat(['schmuggelt', 'hat hineingelegt']),
        kam: () => ['ehrung', 'schau', 'done'].includes(kamState.phase) ? [] : Object.values(kamState.raeume || {}).flatMap(x => x.filter(Boolean).map(d => kamDing(d.id).name)).concat(['Der Chef kommt nach Gong', 'nach diesem Gong']) }[g];
      const enden = { jury: ['ehrung'], idt: ['ehrung'], kof: ['ehrung'], kam: ['ehrung'] }[g]; let t = 0, haengt = 0, letzt = '';
      for (; t < 900; t++) {
        const z = Z(), wo = z.phase + (z.schritt ? '/' + z.schritt : ''); if (wege[wege.length - 1] !== wo) wege.push(wo); if (enden.includes(z.phase)) break;
        if (g === 'jury' && z.phase === 'schreiben') z.players.forEach((p, i) => juryHostText(p.uid, `Satz ${i} von ${p.label} mit Banane!`));
        if (g === 'idt' && z.phase === 'antworten') idtAufgabenJetzt().forEach((a, i) => idtHostText(a.uid, a.id, 'Geheimtext ' + i));
        html = ''; window['updateGamemaster' + N](); const text = html.replace(/<style[\s\S]*?<\/style>/g, ''); for (const x of geheim()) if (x && text.includes(x)) verrat.push(wo + ': ' + x);
        hostMitTick(); const p = HOST_MIT[g].plan();
        if (p) { if (!(p[0] > .2 && p[0] < 130)) F.push(`${wo}: Wartezeit ${p[0]}`); hostMitUhr.seit = Date.now() - 200000; hostMitTick(); }
        else if (g === 'idt') { if (idtEingabeArt()) idtEinsammeln(); else if (idtRingIn('aufloesung')) idtRingSchritt(idtState.ring.jetzt + 1); }
        else if (g === 'kof') kofWeiter(kofState.start); else if (g === 'kam') kamWeiter(); else if (g === 'jury') F.push(wo + ': kein Plan');
        const jetzt = HOST_MIT[g].schritt().join('|'); haengt = jetzt === letzt ? haengt + 1 : 0; letzt = jetzt; if (haengt > 12) { F.push('haengt bei ' + wo); break; }
        await new Promise(r => setTimeout(r, 4));
      }
      /* Anhalten haelt wirklich an, Aufdecken zeigt wieder alles */
      if (Z().phase !== enden[0]) F.push('Ende nicht erreicht, steht bei ' + Z().phase);
      window.gmQuitShow(); [window.runIntroThen, window.openBoardPopout, window.commitGamemasterHtml, window.alert] = alt; return { schritte: t, wege: [...new Set(wege)].join(' '), verrat: [...new Set(verrat)].slice(0, 5), F: [...new Set(F)] };
    }, g);
    const ok = !r.F.length && !r.verrat.length; if (!ok) schlecht++;
    console.log(`${ok ? 'OK  ' : 'FEHL'} ${g}: ${r.schritte} Schritte ohne Hand am Laptop\n     ${r.wege}`); if (!ok) console.log('    ', JSON.stringify({ F: r.F, verrat: r.verrat }));
  }
  if (!SPIELE.length || SPIELE.includes('jury')) {   // braucht die Spieler aus dem Jury-Durchlauf
  const halt = await h.evaluate(() => { startJury(); document.querySelectorAll('.black-backdrop,.intro-overlay').forEach(x => x.remove()); showScreen('jury-screen'); juryPhase('thema'); hostMitTick(); hostMitAnhalten(); hostMitUhr.seit = 0; hostMitTick(); const steht = juryState.phase; hostMitAnhalten(); hostMitUhr.seit = 0; hostMitTick(); const lief = juryState.phase; hostMitSetzen(false); juryPhase('thema'); hostMitUhr.seit = 0; hostMitTick(); return [steht, lief, juryState.phase, storeGetJson('hostSpieltMit')]; }).catch(e => [e.message]);
  const hOk = halt.join() === 'thema,schreiben,thema,false'; if (!hOk) schlecht++; console.log(`${hOk ? 'OK  ' : 'FEHL'} Anhalten, weiterlaufen, ausschalten`, hOk ? '' : halt);
  }
  if (fehler.length) { schlecht++; console.log('Seitenfehler', fehler.slice(0, 4)); }
  console.log(schlecht ? schlecht + ' Befunde' : 'alles in Ordnung'); await s.ende(); process.exit(schlecht ? 1 : 0);
})().catch(e => { console.log(e.message.slice(0, 600)); process.exit(1); });
