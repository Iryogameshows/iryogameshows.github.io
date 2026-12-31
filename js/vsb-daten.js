// @ts-check
/* ═══ VERSCHLIMMBESSERT!: AUFTRAEGE ═════════════════════════════════════════
   Ein Malauftrag ist jemand in einer Lage: „Ein Vampir beim Zahnarzt“. 72 mal 72 sind 5184 Auftraege, gespielte merkt sich
   der Browser (vsbGespielt). Die falschen Titel des Computers kommen aus demselben Topf und teilen mit dem echten manchmal
   die Figur oder die Lage, sonst waeren sie zu leicht zu erkennen.
   Der zweite Auftrag geht an den Freund, der das Bild versaut.
   ════════════════════════════════════════════════════════════════════════ */
const VSB_WER = ['Ein Vampir', 'Eine Kuh', 'Oma', 'Der Papst', 'Ein Klempner', 'Ein Pinguin', 'Die Zahnfee', 'Ein Regenwurm', 'Ein Einhorn', 'Ein Türsteher', 'Ein Goldfisch', 'Der Weihnachtsmann', 'Eine Giraffe', 'Ein Wikinger', 'Ein Roboter', 'Ein Zombie', 'Die Freiheitsstatue', 'Ein Hipster', 'Ein Faultier',
  'Eine Nonne', 'Ein Dinosaurier', 'Der Osterhase', 'Ein Pirat', 'Ein Kaktus', 'Ein Schneemann', 'Eine Schnecke', 'Ein Astronaut', 'Ein Gartenzwerg', 'Die Mona Lisa', 'Ein Einbrecher', 'Ein Baby', 'Ein Krake', 'Ein Ritter', 'Eine Hexe', 'Ein Hausmeister', 'Ein Bodybuilder', 'Eine Taube', 'Ein Gespenst', 'Ein Cowboy',
  'Eine Meerjungfrau', 'Ein Werwolf', 'Ein Pferd', 'Ein Clown', 'Der Sensenmann', 'Eine Ameise', 'Ein Lehrer', 'Ein Hai', 'Ein Toastbrot', 'Ein Döner', 'Ein Mops', 'Eine Biene', 'Ein Sumoringer', 'Ein Lama', 'Eine Kartoffel', 'Ein Polizist', 'Ein Frosch', 'Ein König', 'Ein Alien', 'Eine Mumie', 'Ein Elefant', 'Ein Schiedsrichter',
  'Ein Eisbär', 'Eine Ballerina', 'Ein Neandertaler', 'Eine Spinne', 'Ein Zauberer', 'Ein Hamster', 'Ein Skelett', 'Ein Truckfahrer', 'Ein Maulwurf', 'Ein Engel', 'Ein Teufel'];
const VSB_LAGE = ['beim Zahnarzt', 'in der Achterbahn', 'auf dem ersten Date', 'an der Supermarktkasse', 'in der Sauna', 'beim Elternabend', 'im Stau', 'beim Friseur', 'in der Badewanne', 'auf der Flucht', 'beim Speed-Dating', 'im Fitnessstudio', 'beim Yoga', 'auf dem Klo', 'im Fahrstuhl', 'beim Umzug', 'in der Prüfung', 'im Flugzeug',
  'beim Camping', 'auf der Hochzeit', 'im Gefängnis', 'beim Kindergeburtstag', 'am Grill', 'im Freibad', 'beim Karaoke', 'in der U-Bahn', 'mit Liebeskummer', 'mit Kater', 'beim Bewerbungsgespräch', 'im Zoo', 'beim Skifahren', 'mit Höhenangst', 'im Weltall', 'beim Rasenmähen', 'in der Schule', 'auf Tinder', 'beim Angeln',
  'im Wartezimmer', 'beim Tanzkurs', 'auf dem Surfbrett', 'im Kreisverkehr', 'beim Einparken', 'in der Waschanlage', 'mit Sonnenbrand', 'beim Zoll', 'im Museum', 'beim Poker', 'auf dem Einrad', 'mit Durchfall', 'im Baumarkt', 'auf Diät', 'beim Tätowierer', 'im Fußballtor', 'beim Fallschirmspringen', 'auf der Autobahn',
  'im Whirlpool', 'beim Blutspenden', 'im Nachtclub', 'auf dem Oktoberfest', 'beim Bügeln', 'mit Zahnspange', 'im Kletterpark', 'beim Schachspielen', 'auf dem Trampolin', 'im Callcenter', 'auf der Kegelbahn', 'beim Pizzabacken', 'im Hochbett', 'beim Bungee-Jumping', 'auf Klassenfahrt', 'im Regen', 'auf der Beerdigung'];
/** Fuer den, der versaut: ergaenzen, nicht ueberpinseln. */
const VSB_VERSAUEN = ['Es brennt. Sofort.', 'Mach daraus einen Tatort.', 'Lass es regnen, und zwar keinen Regen.', 'Mach Werbung für Käse daraus.', 'Hier fehlt ein Hai.', 'Jemand feiert Hochzeit.', 'Mach es unter Wasser.', 'Alle bekommen einen Schnurrbart.', 'Da explodiert etwas.', 'Mach es zum Filmplakat.', 'Es ist jetzt Weihnachten.', 'Setz eine Oma hinein.',
  'Alles hat plötzlich Beine.', 'Mach es romantisch.', 'Ein Ufo holt jemanden ab.', 'Hier ist ein Kindergeburtstag.', 'Irgendwo hat jemand zu viel getrunken.', 'Mach es zur Speisekarte.', 'Es spukt.', 'Alle tragen Unterhosen, sonst nichts.', 'Bau eine Autobahn hindurch.', 'Mach einen Boxkampf daraus.', 'Ein Hund hat das ruiniert.', 'Setz alles auf ein Boot.',
  'Gib ihm Muskeln.', 'Jetzt sind Bienen dabei.', 'Mach es zur Todesanzeige.', 'Alles ist aus Würstchen.', 'Da ist ein Banküberfall.', 'Es wird operiert.', 'Mach es zum Wahlplakat.', 'Eine Katze sitzt im Weg.', 'Es ist Mittelalter.', 'Hier wird gestreikt.', 'Zeichne den Schatten von etwas Schlimmem.', 'Gib allen Lockenwickler.', 'Mach ein Selfie daraus.', 'Alles schmilzt.',
  'Jemand schaut heimlich durchs Fenster.', 'Mach es zum Rennen.', 'Da wächst etwas aus dem Kopf.', 'Verkaufe es auf dem Flohmarkt.', 'Es ist jetzt eine Sportart.', 'Der Boden ist Lava.', 'Mach es zum Zirkus.', 'Alle weinen.', 'Setz den Sensenmann dazu.', 'Mach es zum Urlaubsfoto.', 'Es ist ein Verhör.', 'Alles wird von Tauben angegriffen.', 'Mach es teurer.',
  'Ein Riese isst das gerade.', 'Bau ein Klo ein.', 'Es ist jetzt ein Musikvideo.', 'Jemand hat gekündigt.', 'Mach es zum Horrorfilm.', 'Da läuft etwas aus.', 'Alle haben denselben Hut.', 'Mach ein Verkehrsschild daraus.', 'Es ist die Titelseite der Zeitung.'];
/** Mehr Farben hat das Handy nicht. Der, der versaut, bekommt dieselben. */
const VSB_FARBEN = ['#1b1510', '#e23b2e', '#ff7a1a', '#f4b81c', '#35a853', '#1f8fd0', '#7a3fb0', '#f06aa6', '#8a5a34', '#ffffff'];
const VSB_BREITEN = [8, 18, 42];
/** Papier in Bildpunkten der Zeichnung. */
const VSB_B = 1000, VSB_H = 750;
const VSB_MAX_PUNKTE = 9000;

/** Eine Zeichnung ist eine Liste von Strichen: [Farbe, Breite, x, y, x, y, …]. Nur, was hierdurch passt, kommt auf die Leinwand.
 *  @param {any} roh Text oder Liste @returns {number[][]} */
function vsbStriche(roh){
  let l = roh;
  if (typeof roh === 'string') { if (roh.length > 90000) return []; try { l = JSON.parse(roh); } catch { return []; } }
  if (!Array.isArray(l)) return [];
  let n = 0; /** @type {number[][]} */ const aus = [];
  for (const s of l){
    if (!Array.isArray(s) || s.length < 4 || !s.every(Number.isFinite) || !VSB_FARBEN[s[0]] || !VSB_BREITEN[s[1]]) continue;
    const p = s.slice(2, 2 + Math.floor((s.length - 2) / 2) * 2).map((v, i) => Math.round(Math.max(-20, Math.min((i % 2 ? VSB_H : VSB_B) + 20, v))));
    n += p.length / 2;
    if (n > VSB_MAX_PUNKTE) break;
    aus.push([s[0], s[1], ...p]);
  }
  return aus;
}
/** Weich durch die Mitten der Punkte. @param {number[]} s */
function vsbPfad(s){
  const p = s.slice(2);
  if (p.length === 2) return `M${p[0]} ${p[1]}l.1 0`;
  let d = `M${p[0]} ${p[1]}`;
  for (let i = 2; i < p.length - 2; i += 2) d += `Q${p[i]} ${p[i + 1]} ${(p[i] + p[i + 2]) / 2} ${(p[i + 1] + p[i + 3]) / 2}`;
  return d + `L${p[p.length - 2]} ${p[p.length - 1]}`;
}
/** Als SVG. ab: von diesem Strich an wird vor aller Augen gemalt, in dauer Sekunden. @param {number[][]} l @param {{ab?:number,start?:number,dauer?:number}} [o] */
function vsbSvg(l, o = {}){
  const ab = o.ab === undefined ? l.length : o.ab, neu = l.slice(ab), g = neu.reduce((n, s) => n + s.length + 12, 0) || 1; let t = o.start || 0;
  return `<svg viewBox="0 0 ${VSB_B} ${VSB_H}" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${l.map((s, i) => { let extra = ''; if (i >= ab) { const d = (o.dauer || 4) * (s.length + 12) / g; extra = ` pathLength="1" class="malt" style="--t:${t.toFixed(2)}s;--d:${d.toFixed(2)}s"`; t += d; } return `<path d="${vsbPfad(s)}" stroke="${VSB_FARBEN[s[0]]}" stroke-width="${VSB_BREITEN[s[1]]}"${extra}/>`; }).join('')}</svg>`;
}
