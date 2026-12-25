// @ts-check
/* ═══ KAMERA AN!: WER SITZT DA? ═════════════════════════════════════════════
   Jeder Spieler bekommt eine gefilzte Figur, die in seinem Zimmer auf dem Buerostuhl sitzt.

   Warum so:
   - Zehn erfundene Figuren liegen im Repo (vendor/kamera/figur-01..10). Figuren, die echte Leute zeigen, gehoeren
     NICHT ins oeffentliche Repo: der Host liest sie aus einer Datei ein, sie bleiben in der IndexedDB dieses Browsers
     (localStorage fasst die gut 2 MB nicht). Sie gehen weder in die Firebase noch auf die Handys.
   - Der Beamer ist dasselbe Geraet und holt die Bilder ueber window.opener (kamFigurBilder).
   - Zugeordnet wird ueber den Namen des Accounts oder von Hand in der Einrichtung.
   ════════════════════════════════════════════════════════════════════════ */

/** @typedef {{id:string, name:string, namen:string[], bilder:Record<string,string>, chef?:boolean}} KamFigur */
const KAM_POSEN = ['sitzt', 'sitzt-zu', 'schreck', 'jubel', 'schiebt', 'kopf'];
/** @type {KamFigur[]} */
let kamFiguren = [];
/** Von Hand vergeben: Schluessel des Accounts -> id der Figur. @type {Record<string,string>} */
let kamFigurHand = storeGetJson('kamFigurHand', {}) || {};

/** @template T @param {'readonly'|'readwrite'} art @param {(s:IDBObjectStore) => IDBRequest<T>} tun @returns {Promise<T>} */
function kamFigurDb(art, tun){
  return new Promise((ok, no) => {
    const o = indexedDB.open('iryo-kamera', 1);
    o.onupgradeneeded = () => { o.result.createObjectStore('figuren'); };
    o.onerror = () => no(o.error);
    o.onsuccess = () => {
      const db = o.result, t = db.transaction('figuren', art), r = tun(t.objectStore('figuren'));
      t.oncomplete = () => { db.close(); ok(r.result); };
      t.onabort = t.onerror = () => { db.close(); no(t.error); };
    };
  });
}
/** Nur, was wirklich ein Bild ist: die Datei kommt von aussen. @param {any} d @returns {KamFigur[]} */
function kamFigurenAus(d){
  const l = Array.isArray(d) ? d : d && d.figuren;
  return (Array.isArray(l) ? l : []).slice(0, 30).flatMap((x, i) => {
    if (!x || typeof x.name !== 'string' || !x.name.trim() || !x.bilder) return [];
    const bilder = Object.fromEntries(KAM_POSEN.filter(p => /^data:image\/(webp|png);base64,[A-Za-z0-9+/=]+$/.test(x.bilder[p])).map(p => [p, x.bilder[p]]));
    if (!bilder.sitzt) return [];
    return [{ id: 'p' + i, name: x.name.trim().slice(0, 40), namen: (Array.isArray(x.namen) ? x.namen : []).filter((/** @type {any} */ n) => typeof n === 'string').slice(0, 10), bilder, chef: !!x.chef }];
  });
}
async function kamFigurenLaden(){
  try { kamFiguren = kamFigurenAus(await kamFigurDb('readonly', s => s.get('liste'))); } catch (e) { console.warn('Figuren (Kamera an!):', e); }
  renderKamFiguren();
}
/** Datei { figuren:[{ name, namen, chef, bilder:{ sitzt:'data:…' } }] }. @param {any} e */
function importKamFiguren(e){
  readJsonFile(e, (/** @type {any} */ d) => {
    const l = kamFigurenAus(d);
    if (!l.length) throw new Error('Datei braucht eine Liste "figuren" mit name und bilder');
    kamFiguren = l;
    kamFigurDb('readwrite', s => s.put(l, 'liste')).catch(() => alert('Die Figuren konnten nicht gespeichert werden. Nach dem Neuladen sind sie weg.'));
    renderKamFiguren();
  });
}
/** Wer bekommt welche Figur? Fest vergeben schlaegt Namen, der Rest bekommt eine erfundene, solange es geht jede nur einmal.
 *  @param {{key:string|null,name:string}[]} leute @returns {string[]} 'p3' aus der Datei oder '01' bis '10' */
function kamFigurenVerteilen(leute){
  /** @type {Set<string>} */ const weg = new Set();
  const frei = kamFiguren.filter(f => !f.chef);
  const erst = leute.map(p => {
    const hand = kamFigurHand[p.key || ''], f = frei.find(x => x.id === hand && !weg.has(x.id)) || (hand === 'keine' ? undefined : frei.find(x => !weg.has(x.id) && !Object.values(kamFigurHand).includes(x.id) && [x.name].concat(x.namen).some(n => idtNameGlatt(n) === idtNameGlatt(p.name))));
    if (f) weg.add(f.id);
    return f ? f.id : '';
  });
  return leute.map((p, i) => {
    if (erst[i]) return erst[i];
    let n = 0;
    for (const c of p.key || p.name) n = (n * 31 + (c.codePointAt(0) || 0)) % 9973;
    for (let k = 0; k < 10; k++) { const id = String((n + k) % 10 + 1).padStart(2, '0'); if (!weg.has(id)) { weg.add(id); return id; } }
    return String(n % 10 + 1).padStart(2, '0');
  });
}
/** Fuer den Beamer: Bilder einer eingelesenen Figur, null = gibt es nicht (dann nimmt er eine erfundene). @param {string} id */
function kamFigurBilder(id){ const f = id === 'chef' ? kamFiguren.find(x => x.chef) : kamFiguren.find(x => x.id === id); return f ? f.bilder : null; }
/** Adresse des Kopfbilds, fuer Lobby und Listen. Vollstaendig, denn der Beamer liegt einen Ordner tiefer. @param {string} id */
function kamFigurKopf(id){ const b = /^\d\d$/.test(id) ? null : kamFigurBilder(id); return b ? b.kopf || b.sitzt : new URL(`vendor/kamera/figur-${/^\d\d$/.test(id) ? id : '01'}-kopf.webp`, document.baseURI).href; }

/** @param {string} id @param {string} key */
function kamFigurGeben(id, key){
  Object.keys(kamFigurHand).forEach(k => { if (kamFigurHand[k] === id || k === key) delete kamFigurHand[k]; });
  if (key) kamFigurHand[key] = id;
  storeSetJson('kamFigurHand', kamFigurHand);
  renderKamFiguren();
}
/** Einrichtung: je eingelesener Figur ein Kopf und die Frage, zu welchem Account sie gehoert. */
function renderKamFiguren(){
  const l = kamFiguren.filter(f => !f.chef), leute = allPlayers || [];
  setHtml('kam-figuren', l.map(f => {
    const hand = Object.keys(kamFigurHand).find(k => kamFigurHand[k] === f.id) || '', von = leute.find(p => [f.name].concat(f.namen).some(n => idtNameGlatt(n) === idtNameGlatt(p.name)));
    return `<label class="kam-figur"><img src="${escAttr(kamFigurKopf(f.id))}" alt=""><span>${escapeHtml(f.name)}</span><select aria-label="Account zu ${escAttr(f.name)}" onchange="kamFigurGeben('${f.id}', this.value)"><option value="">${von && !hand ? 'erkannt: ' + escapeHtml(von.name) : 'nach Namen'}</option>${leute.map(p => `<option value="${escAttr(p.key)}"${p.key === hand ? ' selected' : ''}>${escapeHtml(p.name)}</option>`).join('')}</select></label>`;
  }).join(''));
  setText('kam-figuren-info', l.length ? 'Wer hier fehlt, bekommt eine erfundene Figur. Die Bilder bleiben auf diesem Rechner.' : 'Jeder bekommt eine erfundene Figur. Eigene Figuren kommen aus einer Datei und bleiben auf diesem Rechner.');
}
kamFigurenLaden();
