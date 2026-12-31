// @ts-check
/* ═══ DER HOST SPIELT MIT ═══════════════════════════════════════════════════
   Schalter „Ich spiele mit" in der Einrichtung von Jury, Identitaeter, Koffer und Kamera. Wer am Laptop sitzt, spielt
   dann ganz normal am eigenen Handy: Das Steuerfenster zeigt nichts Geheimes mehr, und Schritte, die sonst auf
   einen Knopfdruck warten, kommen von selbst.

   Warum so:
   - Das Spiel aendert sich nicht. Die Uhr hier drueckt nach einer Lesezeit denselben Knopf, den sonst der Host drueckt;
     die Knoepfe bleiben da, wer schneller will, drueckt selbst.
   - Schritte mit eigener Uhr (Schreiben, Packen, Gong) laufen weiter wie immer, darum fehlen sie im Plan.
   - Gezeigt wird nur, was auch auf der Leinwand steht. Namen von Leuten, die noch fehlen, nur dort, wo sie nichts
     verraten: bei Identitaeter waere „tippt nicht" schon die Loesung.
   - Aussortieren geht dann nicht: wer mitspielt, darf die Texte nicht vorher lesen.
   - Die Quizshows haben den Schalter nicht. Dort liest der Host die Antworten vor.
   ════════════════════════════════════════════════════════════════════════ */

let hostMitAn = storeGetJson('hostSpieltMit', false) === true;
/** Angehalten von Hand; gilt bis zum naechsten Druck. */
let hostMitHalt = false;
const hostMitUhr = { schritt: '', seit: 0 };

function hostMit(){ return hostMitAn; }
/** @param {boolean} an */
function hostMitSetzen(an){
  hostMitAn = !!an; hostMitHalt = false; hostMitUhr.schritt = '';
  storeSetJson('hostSpieltMit', hostMitAn);
  hostMitSchalterZeigen();
  updateGamemaster();
}
/** Aus dem Steuerfenster: danach weiss er alles, also vorher fragen. */
function hostMitAufdecken(){ if (confirm('Dann siehst du alle Geheimnisse dieser Runde und kannst nicht mehr fair mitspielen. Trotzdem zeigen?')) hostMitSetzen(false); }
function hostMitAnhalten(){ hostMitHalt = !hostMitHalt; hostMitUhr.seit = Date.now(); updateGamemaster(); }
function hostMitSchalterZeigen(){ document.querySelectorAll('.host-mit input').forEach(e => { /** @type {HTMLInputElement} */ (e).checked = hostMitAn; }); }

/** Lesezeit in Sekunden. @param {string} t @param {number} [dazu] */
function hostMitLesen(t, dazu = 4){ return dazu + String(t || '').length / 17; }
/** Mindestens so lange, wie David noch spricht. @param {{ansage?:{dauer:number}|null}} s @param {number} sek */
function hostMitNachAnsage(s, sek){ return Math.max(sek, s.ansage ? s.ansage.dauer + 1 : 0); }

/** Je Spiel: woran man einen neuen Schritt erkennt, was nach wie vielen Sekunden passiert (null = laeuft von selbst) und wie viele fertig sind.
 *  @type {Record<string,{name:string,an:() => boolean,schritt:() => any[],plan:() => [number,() => void]|null,fertig:() => string,gehalten?:() => boolean}>} */
const HOST_MIT = {
  jury: {
    name: 'Die Jury spinnt', an: () => juryState.active,
    schritt: () => { const s = juryState; return [s.phase, s.juryNr, s.finale, s.runde, s.textIdx, s.urteil, s.enthuellt, s.phase === 'schreiben' || s.phase === 'stimmen' ? juryFortschritt().done : 0]; },
    plan: () => {
      const s = juryState, f = s.phase === 'schreiben' || s.phase === 'stimmen' ? juryFortschritt() : { done: 0, total: 1 }, alle = f.done >= f.total;
      switch (s.phase){
        case 'intro': return [(s.introStart - hostMitUhr.seit) / 1000 + (juryStimmeDa ? juryStimmeDa.duration : 60) + 3, juryIntroWeiter];
        case 'jury': case 'finale': return [hostMitNachAnsage(s, 9), juryZeigeThema];
        case 'thema': return [hostMitNachAnsage(s, hostMitLesen(juryThema(), 5)), juryOeffnen];
        case 'schreiben': return alle ? [2, juryEinsammeln] : s.timeUp && f.done ? [12, juryEinsammeln] : null;
        case 'text': return !s.urteil ? [hostMitLesen((s.texte[s.textIdx] || {}).text, 5), juryUrteil] : [9.5, s.textIdx + 1 < s.texte.length ? juryNaechsterText : juryStimmenAuf];
        case 'stimmen': return [alle ? 2 : 60, juryStandZeigen];
        case 'stand': return [hostMitNachAnsage(s, 9), juryNaechsteRunde];
        case 'entlarvung': return s.enthuellt < s.jury.length ? [s.enthuellt ? 8 : hostMitNachAnsage(s, 5), () => juryEntlarven(s.enthuellt)] : [9, juryNaechsteJury];
      }
      return null;
    },
    fertig: () => { const s = juryState; if (s.phase !== 'schreiben' && s.phase !== 'stimmen') return ''; const f = juryFortschritt(); return `${f.done} von ${f.total} fertig`; },
  },
  idt: {
    name: 'Identitäter', an: () => idtState.active,
    schritt: () => { const s = idtState, r = s.ring || {}; return [s.phase, s.schritt, s.runde, s.nr, s.start, r.nr, r.jetzt, r.fertig, s.timeUp]; },
    plan: () => {
      const s = idtState, r = s.ring, f = idtFallJetzt();
      if (idtEingabeArt()) return s.timeUp ? [15, idtEinsammeln] : null;   // sonst sammelt die eigene Uhr ein
      switch (s.phase){
        case 'intro': return [15, idtRegelZeigen];
        case 'regel': return [hostMitNachAnsage(s, hostMitLesen(IDT_REGELN[idtArt()].text, 5)), idtFragenAuf];
        case 'fall': return !f ? null : s.schritt === 'frage' ? [hostMitLesen(f.frage, 3.5), idtTippenAuf] : s.schritt === 'aufloesung' ? [IDT_TAFEL.punkte + 7.5, () => idtNaechsterFall(s.nr)] : null;
        case 'stand': return [hostMitNachAnsage(s, 9), idtRingFolgt() ? () => idtRingAuf() : idtNaechsteRunde];
        case 'ring':
          if (s.schritt === 'erklaerung') return [hostMitNachAnsage(s, 16), () => idtRingSchreiben()];
          if (s.schritt === 'sichtung') return [2.5, () => idtRingVorlesen(0)];
          if (s.schritt === 'tafel'){ const k = r.karten[r.nr]; return k ? [hostMitLesen(idtRingText(k), 5), () => idtRingKarte(r.nr + 1 < r.karten.length ? r.nr + 1 : -1)] : [9, () => idtRingZuordnen()]; }
          return s.schritt === 'aufloesung' && r.fertig ? [9, () => idtRingEhrung()] : null;
      }
      return null;
    },
    fertig: () => { const art = idtEingabeArt(); if (!art) return ''; const f = art === 'tippen' ? idtTippStand() : idtFortschritt(); return `${f.done} von ${f.total} fertig`; },
  },
  kof: {
    name: 'Nicht mein Koffer!', an: () => kofState.active, gehalten: () => !!kofState.steht,
    schritt: () => { const s = kofState; return [s.phase, s.schritt, s.start, s.runde, s.nr]; },
    plan: () => { const s = kofState; return s.phase === 'done' || s.steht || s.zeitEnde || kofDauer() ? null : [s.phase === 'intro' ? 20 : 14, () => kofWeiter(s.start)]; },
    fertig: () => { if (!kofEingabeArt()) return ''; const f = kofFortschritt(); return `${f.done} von ${f.total} fertig`; },
  },
  kam: {
    name: 'Kamera an!', an: () => kamState.active, gehalten: () => kamState.haltRest >= 0,
    schritt: () => { const s = kamState; return [s.phase, s.schritt, s.start]; },
    plan: () => {
      const s = kamState;
      if (s.haltRest >= 0) return null;
      if (s.phase === 'intro') return [25, () => kamRundeAuf()];
      if (s.schritt !== 'stand' || !kamImCall()) return null;
      return [hostMitNachAnsage(s, 11), () => { if (s.runde + 1 < s.runden) kamRundeAuf(); else if (s.mitFinale) kamFinaleAuf(); else kamOhneFinale(); }];
    },
    fertig: () => { const s = kamState; if (s.schritt !== 'zug') return ''; const l = kamDabei().filter(p => !p.computer); return `${l.filter(p => kamFertig(p)).length} von ${l.length} fertig`; },
  },
};
/** Welches der Spiele steht gerade auf dem Schirm? */
function hostMitSpiel(){ return Object.keys(HOST_MIT).find(g => screenActive(g + '-screen') && HOST_MIT[g].an()) || ''; }

function hostMitTick(){
  const g = hostMitAn ? hostMitSpiel() : '';
  if (!g) { hostMitUhr.schritt = ''; return; }
  const m = HOST_MIT[g], k = g + '|' + m.schritt().join('|');
  if (k !== hostMitUhr.schritt) { hostMitUhr.schritt = k; hostMitUhr.seit = Date.now(); return; }
  if (hostMitHalt || document.querySelector('.modal-backdrop.show')) return;
  const p = m.plan();
  if (!p || Date.now() - hostMitUhr.seit < p[0] * 1000) return;
  hostMitUhr.seit = Date.now();   // greift der Knopf nicht, wird er nicht im Takt weitergedrueckt
  p[1]();
}
window.setInterval(hostMitTick, 400);

/** Mittelteil des Steuerfensters, solange der Host mitspielt. @param {string} g */
function hostMitHaupt(g){
  const m = HOST_MIT[g], f = m.fertig(), halt = hostMitHalt || !!(m.gehalten && m.gehalten());
  return `<div class="question"><small>${m.name}</small>Du spielst mit.</div>
    <div class="hint-line" style="margin-bottom:12px;">Alles Geheime ist hier ausgeblendet. Spiel an deinem Handy, das Spiel läuft von selbst weiter. Die Knöpfe unten gehen trotzdem.</div>
    ${f ? `<div class="question">${f}</div>` : ''}${halt ? '<div class="hint-line"><b>Angehalten.</b></div>' : ''}
    <button class="gm-btn gm-gray" onclick="opener.hostMitAufdecken()">Geheimes zeigen, ich spiele nicht mehr mit</button>`;
}
/** Zusaetzlicher Knopf; Koffer und Kamera haben ihren eigenen. @param {string} g @param {string} pfx */
function hostMitKnopf(g, pfx){ return hostMitAn && !HOST_MIT[g].gehalten ? `<button class="gm-btn ${hostMitHalt ? 'gm-green' : 'gm-gray'}" onclick="${pfx}hostMitAnhalten()">${hostMitHalt ? '▶ Von selbst weiterlaufen' : '⏸ Anhalten'}</button>` : ''; }

/* Schalter in die Einrichtungen, direkt unter die Teilnehmer; js/partie.js ruft ihn fuer seine Spiele selbst. @param {string} g */
function hostMitSchalterEinbauen(g){
  const l = document.getElementById(g + '-setup-lobby');
  if (l) l.insertAdjacentHTML('afterend', `<label class="host-mit"><input type="checkbox" onchange="hostMitSetzen(this.checked)"><span><b>Ich spiele mit</b>Dein Steuerfenster verrät dann nichts und alles läuft von selbst. Melde dich mit deinem Handy an wie alle anderen.</span></label>`);
  hostMitSchalterZeigen();
}
Object.keys(HOST_MIT).forEach(hostMitSchalterEinbauen);
