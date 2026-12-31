// @ts-check
/* Teilnehmer-Auswahl fuer die teamlosen Spiele (Der Duemmste fliegt, Der Preis
   ist heiss).

   Beide stellen ihre Teilnehmerliste auf dieselbe Weise zusammen: gewaehlte
   Spieler-Accounts plus Gaeste, die der Host von Hand eintraegt. Der Code stand
   zweimal fast wortgleich in ddf.js und pih.js - bis auf die Praefixe Zeile fuer
   Zeile identisch. Hier steht er einmal; welches Spiel gemeint ist, kommt als
   Kennung ('ddf' / 'pih') herein.

   Ein drittes teamloses Spiel braucht kuenftig nur einen Eintrag in ROSTERS. */

const ROSTERS = {
  ddf: { lobby: 'ddf-setup-lobby', inputs: 'ddf-player-inputs', screen: 'ddf-setup-screen' },
  pih: { lobby: 'pih-setup-lobby', inputs: 'pih-player-inputs', screen: 'pih-setup-screen' },
  jury: { lobby: 'jury-setup-lobby', inputs: 'jury-player-inputs', screen: 'jury-setup-screen' },
  // Ohne Gaeste: jeder schreibt am eigenen Handy, das Feld dafuer gibt es bewusst nicht.
  idt: { lobby: 'idt-setup-lobby', inputs: 'idt-player-inputs', screen: 'idt-setup-screen' },
  kof: { lobby: 'kof-setup-lobby', inputs: 'kof-player-inputs', screen: 'kof-setup-screen' },   // auch ohne Gaeste: gepackt wird am Handy
  kam: { lobby: 'kam-setup-lobby', inputs: 'kam-player-inputs', screen: 'kam-setup-screen' },   // ohne Gaeste wie idt
  zed: { lobby: 'zed-setup-lobby', inputs: 'zed-player-inputs', screen: 'zed-setup-screen' },
  vsb: { lobby: 'vsb-setup-lobby', inputs: 'vsb-player-inputs', screen: 'vsb-setup-screen' },
};

// Zustand pro Spiel, beim ersten Zugriff angelegt.
const rosterStates = {};
function roster(game) {
  return rosterStates[game] || (rosterStates[game] = { selected: new Set(), guests: [], seeded: false });
}

// Beim ersten Oeffnen sind die gerade verbundenen Accounts vorausgewaehlt,
// alles Weitere entscheidet der Host.
function rosterSeed(game) {
  const r = roster(game);
  if (r.seeded) return;
  const online = Object.keys(onlinePlayerKeys || {}).filter(k => onlinePlayerKeys[k]);
  // Die Accounts kommen vor der Presence an. Schon dann abzuhaken hiess: niemand vorausgewaehlt.
  if (!online.length) return;
  online.forEach(k => r.selected.add(k));
  r.seeded = true;
}

/* Wie die Teams heissen - dieselbe Quelle wie alle anderen Lobbys, siehe
   contextTeamNames() in buzzer.js. Hier stand vorher eine eigene Fassung mit
   fest zwei Teams; ein drittes Team war damit in dieser Auswahl unsichtbar.
   @param {string} game @returns {string[]} */
function rosterTeamNames(game) {
  return contextTeamNames(game);
}

/** Team-Index eines Accounts, oder null - gemessen an der Zahl der Teams, die
 *  es gerade wirklich gibt, nicht an einer festen Obergrenze.
 *  @param {any} p @param {number} anzahl @returns {number|null} */
function rosterTeamOf(p, anzahl) {
  const t = p ? p.team : null;
  if (t === undefined || t === null || t < 0) return null;
  return t < (anzahl === undefined ? 3 : anzahl) ? t : null;
}

function renderRosterLobby(game) {
  const cfg = ROSTERS[game];
  const box = cfg && document.getElementById(cfg.lobby);
  if (!box) return;
  rosterSeed(game);
  const r = roster(game);

  const accounts = [...(allPlayers || [])].sort((a, b) => {
    const aOn = !!onlinePlayerKeys[a.key], bOn = !!onlinePlayerKeys[b.key];
    if (aOn !== bOn) return aOn ? -1 : 1;
    return a.name.localeCompare(b.name, 'de');
  });

  /* Team-Knoepfe je Zeile - jetzt dieselbe Funktion wie in allen anderen
     Lobbys und in der Spielerübersicht (playerTeamButtonsHtml in buzzer.js).
     Hier stand eine eigene, fast gleiche Fassung; sie kannte nur zwei Teams
     und markierte deshalb ein drittes gar nicht erst. */
  const namen = rosterTeamNames(game);
  const teamBtns = p => `<span class="roster-teams">${playerTeamButtonsHtml(p, namen, '')}</span>`;

  const rows = accounts.length
    ? accounts.map(p => {
        const on = r.selected.has(p.key);
        const online = !!onlinePlayerKeys[p.key];
        /* Die Zeile hat zwei Stockwerke: oben wer, unten in welchem Team.
           Vorher lag alles in einer Reihe - Punkt, Avatar, Name mit `flex:1`,
           der Mitspielen-Knopf und bis zu vier Team-Knoepfe. In einem Kasten
           von 520px ging das nicht auf: der Name drueckte alles nach rechts,
           die Team-Knoepfe rutschten darunter und schoben sich dabei ueber
           den Knopf daneben. Jetzt steht das Wer mittig in einer Zeile und
           die Team-Knoepfe mittig darunter (siehe .roster-teams). */
        /* Die Team-Knoepfe stehen jetzt bei JEDEM, nicht erst nachdem
           jemand ausgewaehlt wurde. Vorher waren es zwei Schritte: erst
           "dazu", dann erschienen die Knoepfe, dann das Team - und bis zum
           ersten Klick sah die Liste aus, als koenne man nur an- und
           abwaehlen. Ein Klick auf ein Team nimmt den Spieler zugleich in die
           Runde (siehe rosterNoteAssigned), denn wer ein Team hat, spielt mit. */
        return `<div class="pr-row${on ? ' mit' : ''}">
          <span class="online-dot${online ? '' : ' offline'}" title="${online ? 'Online' : 'Offline'}"></span>
          ${playerAvatarHtml(p)}
          <span class="pr-name">${escAttr(p.name)}</span>
          <button class="btn ${on ? 'btn-primary' : 'btn-secondary'} roster-pick"
                  onclick="rosterToggle('${game}', ${escJsArg(p.key)})">${on ? '✓ spielt mit' : 'dazu'}</button>
          ${teamBtns(p)}
        </div>`;
      }).join('')
    : `<div class="pr-empty">Noch keine Spieler-Accounts angelegt — QR-Code scannen${['idt', 'kof', 'kam', 'zed', 'vsb'].includes(game) ? '' : ' oder Gäste eintragen'}</div>`;

  /* Die Aufstellung als eine Zeile. Untereinander stand bisher nur, WER
     mitspielt - wer in welchem Team ist, musste man sich aus den Knoepfen
     zusammensuchen. */
  const mit = accounts.filter(p => r.selected.has(p.key));
  const proTeam = namen.map((n, i) => {
    const drin = mit.filter(p => rosterTeamOf(p, namen.length) === i).map(p => escAttr(p.name));
    return `<span class="roster-team-sum t${i}"><b>${escAttr(n)}</b> ${drin.length ? drin.join(', ') : '—'}</span>`;
  }).join('');
  const ohne = mit.filter(p => rosterTeamOf(p, namen.length) === null).map(p => escAttr(p.name))
    .concat(r.guests.map(g => (g || '').trim()).filter(Boolean).map(g => escAttr(g) + ' (Gast)'));
  const aufstellung = `<div class="roster-lineup">${proTeam}${
    ohne.length ? `<span class="roster-team-sum ohne"><b>ohne Team</b> ${ohne.join(', ')}</span>` : ''}</div>`;

  box.innerHTML = `
    <div class="panel-head"><span>👥 Teilnehmer</span><span class="badge">${rosterContestants(game).length}</span></div>
    <div class="pr-list">${rows}</div>
    ${aufstellung}
    <div class="panel-row">
      <button class="btn btn-secondary" onclick="rosterSelectAll('${game}', true)">Alle</button>
      <button class="btn btn-secondary" onclick="rosterSelectAll('${game}', false)">Keinen</button>
      <button class="btn btn-secondary" onclick="toggleJeopardyQR()">${document.getElementById('qr-overlay') ? '✕ QR schließen' : '📱 QR-Code'}</button>
      <button class="btn btn-secondary" onclick="openPlayersScreen('${cfg.screen}')">👥 Accounts verwalten</button>
      ${r.selected.size ? zufallsTeamsKnopf(game) : ''}
    </div>`;
  if (game === 'kam' && typeof renderKamAnzahl === 'function') renderKamAnzahl();
  if (game === 'zed' || game === 'vsb') PARTIEN[game].anzahl();
  if (game === 'idt' && typeof renderIdtFiguren === 'function') renderIdtFiguren();   // die Figuren darunter folgen der Auswahl
  if (game === 'kof' && typeof kofAnzahlZeigen === 'function') kofAnzahlZeigen();
}

/* Wer in einer offenen Teilnehmer-Auswahl ein Team bekommt, spielt mit.

   Gerufen aus assignPlayerTeam() in buzzer.js - also aus genau der Funktion,
   an der ALLE Team-Knoepfe haengen, egal in welcher Lobby. So bleibt es bei
   einer Fassung der Knoepfe (playerTeamButtonsHtml); die Alternative waere
   gewesen, im Roster eine zweite zu bauen, und zwei Fassungen derselben Sache
   waren schon einmal der Fehler.

   Nur wenn der Teilnehmer-Screen gerade offen ist: aus der Spielerübersicht
   heraus soll eine Zuteilung niemanden in eine Runde schieben, die der Host
   noch gar nicht zusammenstellt.
   @param {string} key @param {number|null} teamIdx */
function rosterNoteAssigned(key, teamIdx) {
  if (teamIdx === null || teamIdx === undefined) return;
  Object.keys(ROSTERS).forEach(game => {
    if (!screenActive(ROSTERS[game].screen)) return;
    const r = roster(game);
    if (r.selected.has(key)) return;
    r.selected.add(key);
    r.seeded = true;
  });
}

function rosterToggle(game, key) {
  const r = roster(game);
  if (r.selected.has(key)) r.selected.delete(key); else r.selected.add(key);
  r.seeded = true;
  renderRosterLobby(game);
}

function rosterSelectAll(game, on) {
  const r = roster(game);
  r.selected = on ? new Set((allPlayers || []).map(p => p.key)) : new Set();
  r.seeded = true;
  renderRosterLobby(game);
}

// Gebuzzert wird in diesen Spielen nicht, gebraucht wird nur die Account-Liste.
// Die QR-Verbindung bleibt trotzdem offen, damit sich spontan noch jemand einen
// Account anlegen kann.
function ensureRosterConnected(game) {
  activeBuzzerContext = game;
  ensurePlayersConnected();
  const isFresh = !feudBuzzer.fbRef;
  feudBuzzConnect();
  // Wie ensureLobbyConnected: alte Sperre und offene Runden der letzten Show weg.
  if (isFresh && feudBuzzer.fbRef) feudBuzzer.fbRef.update(lobbyFrisch()).catch(() => {});
  renderRosterLobby(game);
}

// Gewaehlte Accounts plus Gaeste ohne Account.
function rosterContestants(game) {
  const r = roster(game);
  const byKey = new Map((allPlayers || []).map(p => [p.key, p]));
  const chosen = [...r.selected]
    .map(k => byKey.get(k))
    .filter(Boolean)
    .map(p => ({ name: p.name, avatar: p.avatar, color: p.color, key: p.key }));
  const guests = r.guests
    .map(n => (n || '').trim()).filter(Boolean)
    .map(n => ({ name: n, avatar: null, color: null, key: null }));
  return chosen.concat(guests);
}

function renderRosterInputs(game) {
  const cfg = ROSTERS[game];
  const box = cfg && document.getElementById(cfg.inputs);
  if (!box) return;
  box.innerHTML = roster(game).guests.map((n, i) => `
    <div style="display:flex;gap:6px;margin-bottom:6px;">
      <input type="text" value="${escAttr(n)}" placeholder="Name..." style="flex:1;"
             oninput="rosterSetGuest('${game}', ${i}, this.value)">
      <button class="btn btn-danger" style="padding:6px 12px;" onclick="rosterRemoveGuest('${game}', ${i})">✕</button>
    </div>`).join('');
}

// Beim Tippen nur den Wert merken und die Zaehlung auffrischen - das Feld selbst
// darf nicht neu gebaut werden, sonst springt der Cursor ans Ende.
function rosterSetGuest(game, i, value) {
  roster(game).guests[i] = value;
  renderRosterLobby(game);
}
function rosterAddGuest(game) {
  roster(game).guests.push('');
  renderRosterInputs(game);
  renderRosterLobby(game);
}
function rosterRemoveGuest(game, i) {
  roster(game).guests.splice(i, 1);
  renderRosterInputs(game);
  renderRosterLobby(game);
}

// Nach einer Aenderung an den Accounts die gerade offene Auswahl auffrischen.
function refreshOpenRosterLobby() {
  Object.keys(ROSTERS).forEach(game => {
    if (screenActive(ROSTERS[game].screen)) renderRosterLobby(game);
  });
}

// Anzeigename. Kommt ein Name doppelt vor, wird durchnummeriert - sonst stehen
// auf den Handys zwei gleich beschriftete Knoepfe und in der Auswertung zwei
// identische Zeilen.
function rosterLabelFor(people, i) {
  const name = people[i].name;
  if (people.filter(p => p.name === name).length < 2) return name;
  const nth = people.slice(0, i + 1).filter(p => p.name === name).length;
  return `${name} (${nth})`;
}
