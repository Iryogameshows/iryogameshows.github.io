// @ts-check
/* Spielwelten: jede Show hat VOR dem Start ihr eigenes Aussehen - Einrichtung und Editor beim Host, Lobby am
   Beamer, Lobby und Pause auf den Handys. Auftrag David, 2026-12-25: "ein extra Theme fuer die Spiele, sowohl
   aufm Hostscreen, als auch auf den Handys bevor das Spiel losgeht".

   Waehrend des Spiels gilt weiter die gewaehlte Design-Richtung (js/theme.js). Die 33 Richtungen gestalten auch
   die Einrichtung, mit Regeln der Form :root[data-theme="K"] .team-card. Statt dagegen anzuschreiben, nimmt eine
   Welt die Richtung am <html> des Hostfensters herunter (applyThemeToDoc(document, '')) und setzt data-welt; beim
   Verlassen kommt die Richtung zurueck. Eine Welt muss so nur gegen das Studio-Blau bestehen.

   Wo was steht:
     WELTEN        diese Datei: Schrift, Grund, Titel, Texte. Laden Host UND Handy (buzzer/index.html).
     Host, Beamer  styles.css, letzter Abschnitt "Spielwelten"
     Handy         buzzer/index.html, Abschnitt "Spielwelten"
     Bilder        vendor/welten/<show>-quer|hoch|vorn.webp (tools/kulissen)
     Stoffe        assets/welten/*.webp (tools/welten/stoffe.py)

   Fehlt ein Bild, steht WELTEN[show].grund dahinter - die Welt bleibt erkennbar.

   Der Beamer fuehrt keinen App-Code aus (BAUPLAN 4.8). Seine Lobby ist #welt-lobby im <body>, im Hauptfenster
   immer unsichtbar; der Spiegel traegt sie hinueber, bewegt wird sie nur mit CSS. Am <html> haengt data-welt mit
   Absicht: das <html> wird nicht gespiegelt, die Farben der Einrichtung faerben also nichts am Beamer um. */

const WELT_BASIS = new URL('../', (document.currentScript instanceof HTMLScriptElement && document.currentScript.src) || location.href).href;
/** @param {string} name */
const weltStoff = name => `${WELT_BASIS}assets/welten/${name}.webp`;
/** @param {string} show @param {'quer'|'hoch'|'vorn'} art */
const weltBild = (show, art) => `${WELT_BASIS}vendor/welten/${show}-${art}.webp?v=1`;

/** @typedef {{ name: string, schrift: string[], grund: string, handy: string, beamer: string, leer: string, rein: string,
 *    titel: (o?: { name?: string }) => string }} Welt */

/* Titel: gezeichnet auf 640 px Breite, weltTitelHtml rechnet px in cqw um (wie DESIGN_LOGOS in js/theme.js). Nur
   Inline-Stile, weil dasselbe Markup beim Host, am Beamer und auf dem Handy steht und das Handy styles.css nicht laedt. */
/** @type {Record<string, Welt>} */
const WELTEN = {
  feud: {
    name: 'Family Feud', schrift: ['shrikhand_dm-sans-4f0c71.css'],
    grund: 'radial-gradient(ellipse 60% 60% at 50% 0%, rgba(255,190,96,.34), transparent 72%), linear-gradient(180deg, transparent 0 63%, #3A1710 63.4% 82%, #1C0A08 82.4%), linear-gradient(90deg, #6E1D18 0 50%, #232C5E 50.1%)',
    handy: 'Familie kann man sich nicht aussuchen. Das Team schon.',
    beamer: 'Zwei Familien, eine Umfrage. Wer denkt wie alle anderen?',
    leer: 'Noch hängen hier leere Rahmen. Wer kommt als Erstes zu Besuch?', rein: 'Scannen und reinkommen',
    titel: o => {
      const n = (o && o.name) || 'Family', g = Math.min(112, Math.round(690 / Math.max(6, n.length)));
      const tief = 'text-shadow:0 2px 0 #D88A2E,0 4px 0 #C97A24,0 6px 0 #A85D1B,0 8px 0 #7E4012,0 10px 0 #5A2B0C,0 20px 26px rgba(0,0,0,.6)';
      return `<div style="text-align:center;font-family:Shrikhand,serif;font-weight:400;color:#FFEBC8;line-height:.94;padding:6px 0 20px;${tief}"><span style="display:block;font-size:${g}px">${weltText(n)}</span><span style="display:block;font-size:178px;line-height:.86">Feud</span></div>`;
    },
  },
  jeopardy: {
    name: 'Jeopardy', schrift: ['anton_inter-42d6fe.css', 'archivo_inter-373af9.css'],
    grund: 'radial-gradient(ellipse 60% 50% at 50% 30%, rgba(74,120,255,.34), transparent 72%), repeating-linear-gradient(0deg, rgba(0,0,0,.55) 0 5px, transparent 5px 132px), repeating-linear-gradient(90deg, rgba(0,0,0,.55) 0 5px, transparent 5px 206px), linear-gradient(180deg, #0C1D6B 0%, #071043 70%, #03061C 100%)',
    handy: 'Wärm den Daumen auf. Wer zuerst drückt, muss es auch wissen.',
    beamer: 'Erst die Antwort, dann die Frage. Dazwischen entscheidet der Daumen.',
    leer: 'Alle Pulte frei. Wer sich zuerst anmeldet, hat schon mal einmal gewonnen.', rein: 'Scannen und ans Pult',
    titel: () => `<div style="padding:10px;background:linear-gradient(180deg,#2B3038,#0E1116 30%,#1C2027);border-radius:10px;box-shadow:0 18px 34px rgba(0,0,0,.6),inset 0 2px 0 rgba(255,255,255,.18)"><div style="display:flex;gap:6px">${
      'JEOPARDY'.split('').map(b => `<span style="flex:1;height:128px;display:flex;align-items:center;justify-content:center;font-family:Anton,sans-serif;font-size:88px;line-height:1;color:#fff;text-shadow:0 0 18px rgba(150,190,255,.75),3px 4px 0 rgba(3,8,50,.85);background:linear-gradient(160deg,rgba(255,255,255,.22) 0%,transparent 34%),radial-gradient(ellipse at 50% 42%,#2E57E8 0%,#1530A8 58%,#0A1A66 100%);border-radius:7px;box-shadow:inset 0 0 0 3px #05070F,inset 0 0 22px rgba(0,0,30,.7)">${b}</span>`).join('')}</div></div>`,
  },
  wwm: {
    name: 'Wer wird Millionär', schrift: ['poiret-one_bodoni-moda_josefin-sans-206320.css'],
    grund: 'radial-gradient(ellipse 34% 90% at 50% 0%, rgba(150,180,255,.24), transparent 72%), radial-gradient(ellipse 60% 26% at 50% 88%, rgba(212,170,84,.22), transparent 76%), linear-gradient(180deg, #0A0C1A 0%, #0E1126 60%, #05060C 100%)',
    handy: 'Lehn dich zurück. Heute schwitzt jemand anders.',
    beamer: 'Fünfzehn Fragen, ein Stuhl, keine Ausreden.',
    leer: 'Der Saal ist noch leer.', rein: 'Schon für die nächste Show anmelden',
    titel: () => { const gold = 'background:linear-gradient(178deg,#FFF6D8 8%,#EBCB7C 34%,#B4842F 52%,#F4DD9C 66%,#A87624 96%);-webkit-background-clip:text;background-clip:text;color:transparent';
      return `<div style="text-align:center;font-family:'Bodoni Moda',serif;font-variation-settings:'opsz' 11;line-height:1;filter:drop-shadow(0 8px 14px rgba(0,0,0,.6))"><div style="padding:2px;background:linear-gradient(180deg,#F4DD9C,#A87624 50%,#EBCB7C);clip-path:polygon(44px 0,596px 0,640px 50%,596px 100%,44px 100%,0 50%)"><div style="padding:20px 30px 12px;background:linear-gradient(180deg,#23264A,#0B0C1A 55%,#14162E);clip-path:polygon(43px 0,593px 0,636px 50%,593px 100%,43px 100%,0 50%)"><span style="display:block;font-size:60px;font-weight:600;font-style:italic;${gold}">Wer wird</span><span style="display:block;margin-top:-6px;font-size:112px;font-weight:700;letter-spacing:-2px;padding-bottom:12px;${gold}">Millionär</span></div></div></div>`; },
  },
  wwds: {
    name: 'Wer weiß denn sowas', schrift: ['bowlby-one_zilla-slab-6e7f4c.css', 'titan-one_caveat-cd0f39.css'],
    grund: 'radial-gradient(ellipse 60% 50% at 50% 30%, rgba(255,206,130,.26), transparent 72%), repeating-linear-gradient(0deg, rgba(0,0,0,.42) 0 4px, rgba(255,220,170,.05) 4px 7px, transparent 7px 96px), repeating-linear-gradient(90deg, rgba(0,0,0,.36) 0 4px, transparent 4px 172px), linear-gradient(180deg, #4C3320 0%, #35210F 60%, #1B0F06 100%)',
    handy: 'Klingt gelogen, ist aber Wissenschaft.',
    beamer: 'Drei Antworten, eine stimmt. Meistens die dümmste.',
    leer: 'Die Kartei ist noch leer. Wer wird als Erstes abgelegt?', rein: 'Scannen und einsortieren lassen',
    titel: () => { const niet = 'position:absolute;width:17px;height:17px;border-radius:50%;background:radial-gradient(circle at 34% 30%,#FFE9B8,#8E6526 70%);box-shadow:0 1px 2px rgba(0,0,0,.6)';
      return `<div style="position:relative;padding:34px 40px 38px;border-radius:16px;text-align:center;font-family:'Zilla Slab',serif;font-weight:700;color:#33200A;text-shadow:0 1px 0 rgba(255,240,200,.6);background:url('${weltStoff('messing')}') center/900px,#BA924A;box-shadow:inset 0 0 0 3px rgba(74,46,10,.55),inset 0 0 0 7px rgba(255,236,180,.35),inset 0 0 46px rgba(80,46,6,.45),0 16px 28px rgba(0,0,0,.55)"><i style="${niet};left:16px;top:16px"></i><i style="${niet};right:16px;top:16px"></i><i style="${niet};left:16px;bottom:16px"></i><i style="${niet};right:16px;bottom:16px"></i><span style="display:block;font-size:76px;line-height:1">Wer weiß</span><span style="display:block;font-size:88px;line-height:1">denn sowas?</span></div>`; },
  },
  ddf: {
    name: 'Der Dümmste fliegt', schrift: ['titan-one_caveat-cd0f39.css', 'shrikhand_dm-sans-4f0c71.css'],
    grund: 'radial-gradient(ellipse 64% 50% at 50% 36%, rgba(255,232,180,.16), transparent 74%), linear-gradient(180deg, #57543A 0%, #5E6038 66%, #4A331E 66.4%, #2A1C10 100%)',
    handy: 'Heft raus, Kaugummi weg. Einer von euch fliegt heute zuerst.',
    beamer: 'Alle kriegen dieselbe Frage. Danach stimmt die Klasse ab, wer geht.',
    leer: 'Die Klasse ist noch leer. Wer sitzt freiwillig vorne?', rein: 'Scannen und hinsetzen',
    /* Kreide: die Schrift wird aufgeraut und bekommt Luecken. Der Flieger zieht seine Bahn hinter "fliegt". */
    titel: () => `<svg viewBox="0 0 640 300" style="display:block;width:100%;overflow:visible" role="img" aria-label="Der Dümmste fliegt"><defs><filter id="wt-kreide" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="7" result="r"/><feDisplacementMap in="SourceGraphic" in2="r" scale="4" result="v"/><feColorMatrix in="r" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 3 -.7" result="k"/><feComposite in="v" in2="k" operator="in"/></filter></defs><g filter="url(#wt-kreide)" fill="#F6F4E8" font-family="Caveat,cursive" font-weight="700"><text x="24" y="112" font-size="112">Der Dümmste</text><text x="58" y="262" font-size="184" transform="rotate(-5 58 262)">fliegt</text><g fill="none" stroke="#F6F4E8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M392 226c40 22 82 8 92-22 9-28-26-44-42-20-18 28 22 60 72 26" stroke-dasharray="1 15" stroke-width="6" stroke="#F2C84B"/><path d="M528 176l92-62-44 100-14-30zM562 184l58-70M562 184l-6 36 20-6"/></g></g></svg>`,
  },
  pih: {
    name: 'Der Preis ist heiß', schrift: ['archivo-black_archivo-94b373.css', 'vt323_ibm-plex-mono-ca729e.css'],
    grund: 'radial-gradient(ellipse 80% 40% at 50% 0%, rgba(235,255,250,.36), transparent 74%), repeating-linear-gradient(0deg, rgba(10,24,24,.5) 0 10px, rgba(255,255,255,.08) 10px 13px, transparent 13px 150px), linear-gradient(180deg, #3F6456 0%, #24443A 60%, #101F1A 100%)',
    handy: 'Überschlag im Kopf schon mal, was so ein Wocheneinkauf kostet.',
    beamer: 'Ein Artikel, alle schätzen. Wer weiß noch, was Butter kostet?',
    leer: 'Noch keine Kundschaft. Kasse\u00a03 ist besetzt und langweilt sich.', rein: 'Scannen und einkaufen',
    titel: () => `<div style="padding:12px 16px 30px"><div style="position:relative;transform:rotate(-2.4deg);background:url('${weltStoff('papier')}') center/700px,#FFD91C;background-blend-mode:multiply;box-shadow:0 2px 0 rgba(255,255,255,.5) inset,0 18px 28px rgba(0,0,0,.5);font-family:'Archivo Black',sans-serif;color:#C4121C;text-align:center;overflow:hidden"><span style="display:block;background:#C4121C;color:#FFF6DC;font-size:54px;line-height:1;padding:17px 0 18px;letter-spacing:-1px">Der Preis ist</span><span style="display:block;font-size:196px;line-height:.92;letter-spacing:-11px;padding:6px 14px 18px 0">heiß</span></div></div>`,
  },
  tp: {
    name: 'Trivial Pursuit', schrift: ['abril-fatface_inter-e384dd.css', 'rye_nosifer_alegreya-sans-d808cc.css'],
    grund: 'radial-gradient(ellipse 60% 54% at 50% 38%, rgba(255,214,140,.30), transparent 74%), linear-gradient(180deg, #5E5238 0%, #41372A 82%, #5A231C 82.4%, #2C100D 100%)',
    handy: 'Sechs Fächer, sechs Stücke. Such dir schon mal deins aus.',
    beamer: 'Einmal alles wissen, bitte. Es gibt Torte.',
    leer: 'Das Brett liegt bereit, die Steine fehlen noch.', rein: 'Scannen und Stein nehmen',
    titel: () => { const stueck = ['#2F6E9E', '#C4527A', '#E0A92E', '#7B4B93', '#3F8A55', '#D9702B'].map((f, i) => `<path d="M100 100L${weltPunkt(i * 60 - 88, 80)}A80 80 0 0 1 ${weltPunkt(i * 60 - 32, 80)}Z" fill="${f}"/>`).join('');
      return `<div style="display:flex;align-items:center;gap:26px;padding:8px 0 14px"><svg viewBox="0 0 200 200" style="flex:none;width:216px;filter:drop-shadow(0 12px 14px rgba(0,0,0,.5))" aria-hidden="true"><defs><radialGradient id="wt-torte" cx=".36" cy=".28" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></radialGradient></defs><circle cx="100" cy="100" r="98" fill="#F1E6CB"/><circle cx="100" cy="100" r="88" fill="#D8C8A2"/>${stueck}<circle cx="100" cy="100" r="98" fill="url(#wt-torte)"/></svg><span style="font-family:'Abril Fatface',serif;font-weight:400;color:#FBEFD3;font-size:112px;line-height:.92;text-shadow:0 3px 0 rgba(60,28,8,.95),0 0 26px rgba(40,18,6,.85),0 10px 26px rgba(20,8,2,.8)">Trivial<br>Pursuit</span></div>`; },
  },
  jury: {
    name: 'Die Jury spinnt', schrift: ['permanent-marker_patrick-hand-ace58c.css'],
    grund: `radial-gradient(ellipse 46% 60% at 50% 18%, rgba(255,196,104,.42), transparent 74%), repeating-linear-gradient(0deg, rgba(20,8,4,.5) 0 4px, transparent 4px 46px), repeating-linear-gradient(90deg, rgba(20,8,4,.34) 0 4px, transparent 4px 118px), linear-gradient(180deg, #6A3A28 0%, #45241A 64%, #1C0E0A 100%)`,
    handy: 'Benimm dich. Die drei da unten merken sich alles.',
    beamer: 'Drei Puppen, geheime Regeln. Beschwerden nimmt die Waschmaschine entgegen.',
    leer: 'Im Keller ist noch keiner. Wer traut sich zuerst runter?', rein: 'Scannen und runterkommen',
    titel: () => { const band = 'position:absolute;width:104px;height:34px;background:linear-gradient(90deg,rgba(255,246,200,.5),rgba(255,240,180,.72) 30%,rgba(255,246,200,.5));box-shadow:0 2px 4px rgba(0,0,0,.25)';
      return `<div style="padding:22px 14px 18px"><div style="position:relative;transform:rotate(-1.8deg);filter:drop-shadow(0 14px 14px rgba(0,0,0,.55))"><div style="background:url('${weltStoff('karton')}') center/620px,#BE9464;clip-path:polygon(0 3%,9% 0,24% 2%,41% 0,58% 3%,77% 1%,92% 3%,100% 0,99% 22%,100% 47%,98% 71%,100% 98%,86% 97%,69% 100%,51% 97%,33% 100%,15% 98%,1% 100%,2% 74%,0 52%,1% 27%);padding:30px 20px 34px;text-align:center;font-family:'Permanent Marker',cursive;color:#1E120B"><span style="display:block;font-size:74px;line-height:1">Die Jury</span><span style="display:block;font-size:148px;line-height:.98;color:#8E1B12">spinnt</span></div><i style="${band};left:-22px;top:-8px;transform:rotate(-32deg)"></i><i style="${band};right:-22px;top:-6px;transform:rotate(29deg)"></i></div></div>`; },
  },
  idt: {
    name: 'Identitäter', schrift: ['ibm-plex-mono_big-shoulders-stencil-display-48cc39.css'],
    grund: 'radial-gradient(ellipse 60% 50% at 50% 22%, rgba(255,226,150,.38), transparent 74%), repeating-linear-gradient(168deg, rgba(0,0,0,.22) 0 26px, transparent 26px 62px), linear-gradient(180deg, #4D6B48 0%, #33523C 58%, #1A2A20 58.4%, #101A14 100%)',
    handy: 'Ab jetzt bist du verdächtig. Verhalt dich wie immer.',
    beamer: 'Einer von euch ist nicht, wer er sagt. Vermutlich mehrere.',
    leer: 'Keine Verdächtigen. Das ist verdächtig.', rein: 'Scannen und ausweisen',
    titel: () => `<div style="padding:14px 8px 20px"><div style="position:relative;transform:rotate(-2.2deg);background:url('${weltStoff('papier')}') center/760px,#EFE8D6;box-shadow:0 16px 26px rgba(0,0,0,.5);padding:34px 26px 36px"><div style="border:7px solid #A3201C;border-radius:8px;padding:8px 6px 12px;box-shadow:inset 0 0 0 4px #EFE8D6,inset 0 0 0 7px #A3201C;text-align:center;font-family:'Big Shoulders Stencil Display',sans-serif;font-weight:900;font-size:126px;line-height:.98;color:#A3201C;letter-spacing:1px;-webkit-mask:linear-gradient(97deg,#000 0 22%,rgba(0,0,0,.72) 30%,#000 41% 63%,rgba(0,0,0,.66) 74%,#000 84%);mask:linear-gradient(97deg,#000 0 22%,rgba(0,0,0,.72) 30%,#000 41% 63%,rgba(0,0,0,.66) 74%,#000 84%)">Identitäter</div></div></div>`,
  },
  kof: {
    name: 'Nicht mein Koffer!', schrift: ['oswald_inter-ab9425.css', 'archivo_inter-373af9.css', 'permanent-marker_patrick-hand-ace58c.css'],
    grund: 'radial-gradient(ellipse 60% 40% at 50% 12%, rgba(242,182,50,.2), transparent 74%), repeating-linear-gradient(90deg, rgba(0,0,0,.4) 0 4px, transparent 4px 190px), linear-gradient(180deg, #14191D 0%, #1C2226 72%, #3B4348 72.4% 76%, #0C0F11 76.4%)',
    handy: 'Haben Sie Ihren Koffer selbst gepackt? Bitte überlegen Sie gut.',
    beamer: 'Bitte lassen Sie Ihr Gepäck nie unbeaufsichtigt. Vor allem nicht bei Ihren Freunden.',
    leer: 'Noch kein Gepäck am Band. Das ist verdächtig ruhig.', rein: 'Scannen und einchecken',
    /* Klapptafel: jeder Buchstabe ein Plaettchen mit Naht in der Mitte */
    titel: () => { const platte = (/** @type {string} */ t, /** @type {string} */ f, /** @type {number} */ b, /** @type {number} */ h) => `<div style="display:flex;justify-content:center;gap:5px">${t.split('').map(z => z === ' ' ? `<span style="width:${Math.round(b * .45)}px"></span>` : `<span style="width:${b}px;height:${h}px;display:flex;align-items:center;justify-content:center;border-radius:5px;font:700 ${Math.round(h * .74)}px/1 Oswald,sans-serif;color:${f};background:linear-gradient(#2A2E30 0 49%,#0B0C0D 49% 51%,#1D2022 51%);box-shadow:0 2px 0 rgba(255,255,255,.1) inset,0 5px 9px rgba(0,0,0,.5)">${z}</span>`).join('')}</div>`;
      return `<div style="padding:6px 0 14px"><div style="display:grid;gap:9px;padding:20px 14px 22px;background:#101315;border-radius:10px;box-shadow:0 0 0 3px #3A4246,0 0 0 5px #0B0D0E,0 18px 30px rgba(0,0,0,.6)">${platte('NICHT MEIN', '#ECE7D8', 52, 82)}${platte('KOFFER!', '#F2B632', 76, 124)}</div></div>`; },
  },
  kam: {
    name: 'Kamera an!', schrift: ['archivo_inter-373af9.css', 'archivo-black_archivo-94b373.css', 'vt323_ibm-plex-mono-ca729e.css'],
    grund: 'radial-gradient(ellipse 50% 60% at 82% 40%, rgba(255,226,160,.4), transparent 72%), linear-gradient(180deg, #B08A54 0%, #8C6A3E 66%, #7A3320 66.4%, #4A1C12 100%)',
    handy: 'Räum kurz auf. Gleich will der Chef alle Kameras sehen.',
    beamer: 'Alle im Homeoffice, alle Bilder unscharf. Irgendwo steht eine Ziege.',
    leer: 'Noch niemand im Meeting. Der Chef wartet seit 20 Minuten allein.', rein: 'Scannen und dem Meeting beitreten',
    /* In das Gehaeuse gepraegt, daneben die Aufnahmelampe */
    titel: () => { const band = "font-family:'Archivo Black',sans-serif;color:#1E3A3E;letter-spacing:3px;text-shadow:0 2px 0 rgba(255,255,255,.6),0 -1px 0 rgba(0,0,0,.35);padding:0 6px";
      return `<div style="padding:8px 4px 18px"><div style="position:relative;padding:26px 26px 30px;border-radius:26px;background:linear-gradient(180deg,rgba(255,255,255,.55),transparent 7px),linear-gradient(168deg,#DAD3B8,#BDB596);box-shadow:0 18px 30px rgba(0,0,0,.5),inset 0 -7px 0 rgba(90,80,50,.35)"><div style="display:flex;align-items:center;gap:20px;justify-content:center"><span style="flex:none;width:44px;height:44px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#FFC9BC,#E5301F 46%,#8E1409);box-shadow:0 0 26px rgba(240,60,40,.75),0 0 0 6px #6C6650"></span><span style="${band};font-size:92px">KAMERA</span></div><div style="text-align:right;margin-top:4px"><span style="${band};display:inline-block;font-size:122px;transform:rotate(-2.6deg)">AN!</span></div></div></div>`; },
  },
  zed: {
    name: 'Zum Ersten, zum Dümmsten!', schrift: ['permanent-marker_patrick-hand-ace58c.css', 'ibm-plex-mono_big-shoulders-stencil-display-48cc39.css'],
    grund: 'radial-gradient(ellipse 50% 60% at 60% 46%, #6a6a6a, transparent 74%), linear-gradient(180deg, #1a1a1a, #060606)',
    handy: 'Bring Geld mit. Und glaub hier niemandem.',
    beamer: 'Verschlossene Kisten, gelbe Zettel. Auf jedem zweiten steht eine Lüge.',
    leer: 'Noch keine Bieter. Die Kisten haben Zeit.', rein: 'Scannen und mitbieten',
    /* Schablone auf Holz, darunter der Zettel, der das Gegenteil behauptet */
    titel: () => `<div style="position:relative;padding:14px 8px 34px;text-align:center;font-family:'Big Shoulders Stencil Display',sans-serif;font-weight:900;color:#F3F3EE;line-height:.92;text-shadow:0 5px 14px #000,0 0 34px #000"><span style="display:block;font-size:112px">ZUM ERSTEN,</span><span style="display:block;font-size:112px">ZUM</span><span style="display:inline-block;margin-top:4px;padding:16px 26px 20px;transform:rotate(-3.5deg);background:linear-gradient(176deg,#FFE24A,#FBD21C 55%,#E2B007);box-shadow:8px 14px 18px rgba(0,0,0,.6);color:#17130A;text-shadow:none;font-family:'Permanent Marker',cursive;font-weight:400;font-size:88px;line-height:1">Dümmsten!</span></div>`,
  },
  vsb: {
    name: 'Verschlimmbessert!', schrift: ['permanent-marker_patrick-hand-ace58c.css'],
    grund: 'radial-gradient(circle at 12% 20%, #1f8fd0 0 6%, transparent 6.4%), radial-gradient(circle at 88% 26%, #f06aa6 0 7%, transparent 7.4%), radial-gradient(circle at 84% 80%, #35a853 0 5%, transparent 5.4%), linear-gradient(180deg, #F1EEE7 0 82%, #B99C78 82.4%)',
    handy: 'Wer nicht malen kann, ist hier im Vorteil.',
    beamer: 'Du malst etwas Schönes. Dann kommt ein Freund.',
    leer: 'Die Farbe ist noch nass, die Künstler fehlen.', rein: 'Scannen und Pinsel nehmen',
    /* Zwei Haende: erst ordentlich, dann hat jemand etwas dazwischengequetscht */
    titel: () => `<div style="position:relative;padding:26px 0 30px;text-align:center;font-family:'Permanent Marker',cursive;color:#1B1510;line-height:1"><span style="display:block;font-size:96px;transform:rotate(-1.5deg)">Ver<span style="color:#E23B2E;display:inline-block;transform:rotate(-5deg) translateY(-8px)">schlimm</span></span><span style="display:block;font-size:118px;transform:rotate(1deg)">bessert!</span></div>`,
  },
};

/** Punkt auf dem Kreis um 100/100, fuer die Tortenstuecke. @param {number} grad @param {number} r */
function weltPunkt(grad, r) { const w = grad * Math.PI / 180; return (100 + r * Math.cos(w)).toFixed(1) + ' ' + (100 + r * Math.sin(w)).toFixed(1); }
/** Escapen ohne core.js, das Handy laedt es nicht. @param {string} s */
function weltText(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }

/** @param {any} show @returns {Welt|null} */
function weltZu(show) { return typeof show === 'string' && Object.prototype.hasOwnProperty.call(WELTEN, show) ? WELTEN[show] : null; }

/** Titel in beliebiger Breite: der umgebende Kasten gibt sie vor. @param {string} show @param {{name?: string}} [o] */
function weltTitelHtml(show, o) {
  const w = weltZu(show);
  if (!w) return '';
  return `<div class="welt-titel" style="container-type:inline-size">${w.titel(o).replace(/(-?\d*\.?\d+)px/g, (_, n) => (parseFloat(n) / 6.4).toFixed(3) + 'cqw')}</div>`;
}

/** Schriften einer Welt als <link>. Gilt auch im <body> - so nimmt der Spiegel sie an den Beamer mit. @param {string} show */
function weltSchriftHtml(show) {
  const w = weltZu(show);
  return w ? w.schrift.map(s => `<link rel="stylesheet" href="${FONT_BASE}${s}">`).join('') : '';
}
/** Schriften in den Kopf eines Dokuments, die der vorigen Welt bleiben (sie sind schon geladen). @param {string} show */
function weltSchriftLaden(show) {
  const w = weltZu(show);
  if (w) w.schrift.forEach(s => {
    if (document.head.querySelector(`link[data-welt-schrift="${s}"]`)) return;
    const l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = FONT_BASE + s; l.setAttribute('data-welt-schrift', s);
    document.head.appendChild(l);
  });
}

/* ── Ab hier nur Host ─────────────────────────────────────────────────────── */

const WELT_STORE_KEY = 'spielwelten';
let weltHostShow = '';                      // Welt, die das Hostfenster gerade traegt
/** @type {string|null} */
let weltKanalStand = null;                  // zuletzt an die Handys gemeldet, null = noch nichts
/** Verbundene Handys in der Reihenfolge ihres Erscheinens. @type {any[]} */
let weltLeute = [];
let weltHoertZu = false;
/** @type {number|null} */
let weltLobbyTimer = null;
/** @type {number|null} */
let weltAbbauTimer = null;

function weltenAn() { return storeGet(WELT_STORE_KEY) !== 'aus'; }

/** Schalter auf der Design-Seite. */
function weltenUmschalten() {
  if (weltenAn()) storeSet(WELT_STORE_KEY, 'aus'); else storeRemove(WELT_STORE_KEY);
  weltSchalterZeichnen();
}
function weltSchalterZeichnen() {
  const an = weltenAn();
  setHtml('welt-schalter', `<div><b>Spielwelten</b><span>Jede Show sieht vor dem Start nach sich selbst aus: Einrichtung, Beamer-Lobby und Handys. Sobald das Spiel läuft, gilt das Design darunter.</span></div>
    <button class="btn ${an ? 'btn-primary' : 'btn-secondary'}" role="switch" aria-checked="${an}" onclick="weltenUmschalten()">Spielwelten ${an ? 'an' : 'aus'}</button>`);
}

/** Zu welcher Show gehoert ein Screen? '' = zu keiner. @param {string} id */
function weltVonScreen(id) {
  if (['setup-screen', 'edit-screen', 'game-screen', 'finale-screen'].includes(id)) return 'feud';
  const m = /^(jeopardy|wwm|wwds|ddf|pih|tp|jury|idt|kof|kam|zed|vsb)-/.exec(id);
  return m ? m[1] : '';
}

/** Aus showScreen(), nach allem anderen dort. @param {string} id */
function weltScreen(id) {
  // Abstecher aus der Einrichtung heraus: die Welt bleibt stehen. Nach dem Ergebnis warten die Handys in ihrer Welt weiter.
  if (id === 'players-screen' || id === 'intro-edit-screen' || id === 'result-screen') { if (weltHostShow) weltLogo(); return; }
  const show = weltenAn() ? weltVonScreen(id) : '';
  weltHost(/(^|-)(setup|edit)-screen$/.test(id) ? show : '');
  weltKanal(show);
}

/** Welt im Hostfenster und in der Beamer-Lobby an oder aus. @param {string} show '' = aus */
function weltHost(show) {
  const w = weltZu(show), root = document.documentElement;
  if (show !== weltHostShow) {
    weltHostShow = show;
    if (w) {
      applyThemeToDoc(document, '');
      root.setAttribute('data-welt', show);
      root.style.setProperty('--welt-bild', `url("${weltBild(show, 'quer')}")`);
      root.style.setProperty('--welt-grund', w.grund);
      root.style.setProperty('--welt-satz', JSON.stringify(w.beamer));
      weltSchriftLaden(show);
      weltHorchen();
      weltLobbyBauen();
    } else {
      root.removeAttribute('data-welt');
      ['--welt-bild', '--welt-grund', '--welt-satz'].forEach(n => root.style.removeProperty(n));
      applyThemeToDoc(document, themeKey());
      if (weltAbbauTimer) clearTimeout(weltAbbauTimer);
      // Erst nach dem Ausblenden abraeumen (styles.css, .7s), sonst verschwindet das Bild schlagartig.
      weltAbbauTimer = window.setTimeout(() => { if (!weltHostShow) setHtml('welt-lobby', ''); }, 1500);
    }
    weltFamilien();
    document.body.classList.toggle('welt-lobby-an', !!w);
  }
  if (w) weltLogo();
}

/** Titel der Welt statt des Studio-Logos ueber der Einrichtung. */
function weltLogo() {
  const el = document.getElementById('main-logo');
  if (!el || !weltHostShow) return;
  el.style.marginTop = '';   // showScreen rueckt manche Logos per Inline-Stil tiefer
  el.innerHTML = weltTitelHtml(weltHostShow, weltTitelAngaben());
}
/** Der Name im Intro ("Familie Meier Feud") steht auch hier. */
function weltTitelAngaben() { return weltHostShow === 'feud' ? { name: getFeudName() } : {}; }

/* Die Handys: ein Feld, buzzer/welt. Alte Handys kennen es nicht und bleiben bei ihrer Lobby, ein alter Host schreibt
   es nicht, dann zeigt das neue Handy die bisherige. */
/** @param {string} show */
function weltKanal(show) {
  if (weltKanalStand === show) return;
  weltKanalStand = show;
  try {
    if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
    firebase.database().ref('buzzer/welt').set(show || null).catch(() => {});
  } catch { /* ohne Netz bleibt die Lobby, wie sie war */ }
}
/* Nach dem Laden steht der Host im Menue, ohne dass showScreen lief. Ein Rest vom letzten Abend muss trotzdem weg.
   Nach F5 setzt resume.js ein laufendes Spiel fort und meldet dessen Welt selbst - deshalb erst warten. */
window.addEventListener('load', () => setTimeout(() => { if (weltKanalStand === null && screenActive('menu-screen')) weltKanal(''); }, 1500));

/* ── Lobby am Beamer ── */

/* Eigener Zuhoerer statt der Listen aus buzzer.js: dort haengt sich je nach Show eine andere Verbindung an, bei
   Wer wird Millionaer gar keine. */
function weltHorchen() {
  if (weltHoertZu) return;
  try {
    if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
    firebase.database().ref('buzzer/presence').on('value', (/** @type {any} */ snap) => {
      const v = snap.val() || {};
      const da = Object.keys(v).filter(id => v[id] && v[id].name).map(id => cleanPresence(id, v[id]));
      /* Wer schon da steht, behaelt seinen Platz: ts erneuert sich alle 15 Minuten und bei jedem Netzwackler, danach
         sortiert spraengen die Leute am Beamer hin und her. */
      const alt = weltLeute.map(p => da.find(q => q.id === p.id)).filter(Boolean);
      weltLeute = alt.concat(da.filter(q => !weltLeute.some(p => p.id === q.id)).sort((a, b) => a.ts - b.ts));
      weltLobbyBald();
    });
    weltHoertZu = true;
  } catch { /* ohne Netz bleibt die Lobby leer */ }
}

/** Gebuendelt neu zeichnen: Tippen in einem Namensfeld loest je Zeichen aus. */
function weltLobbyBald() {
  if (!weltHostShow || weltLobbyTimer) return;
  weltLobbyTimer = window.setTimeout(() => { weltLobbyTimer = null; weltLobbyFuellen(); }, 120);
}
document.addEventListener('input', () => { if (weltHostShow) { weltLobbyBald(); if (weltHostShow === 'feud') weltLogo(); } });

/** QR-Code als SVG: scharf in jeder Groesse, und anders als ein <canvas> kommt er im Spiegel an. @param {string} url */
function weltQrSvg(url) {
  if (!url || !window.QRCode) return '';
  const q = /** @type {any} */ (new QRCode(document.createElement('div'), { text: url, width: 64, height: 64, correctLevel: QRCode.CorrectLevel.M }))._oQRCode;
  const n = q.getModuleCount();
  let d = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) { let b = 1; while (x + b < n && q.isDark(y, x + b)) b++; d += `M${x} ${y}h${b}v1h-${b}z`; x += b - 1; }
  return `<svg viewBox="-2 -2 ${n + 4} ${n + 4}" shape-rendering="crispEdges" role="img" aria-label="QR-Code zum Mitmachen"><path fill="#fff" d="M-2-2h${n + 4}v${n + 4}h-${n + 4}z"/><path fill="#0b0b10" d="${d}"/></svg>`;
}

/** Grundgeruest der Lobby, einmal je Show. */
function weltLobbyBauen() {
  const w = weltZu(weltHostShow), show = weltHostShow;
  if (!w) return;
  if (weltAbbauTimer) { clearTimeout(weltAbbauTimer); weltAbbauTimer = null; }
  const url = jeopardyJoinUrl();
  setHtml('welt-lobby', `<div class="wl" data-welt="${show}">${weltSchriftHtml(show)}
    <div class="wl-hinten" style="${escAttr(`background-image:url("${weltBild(show, 'quer')}"),${w.grund}`)}"></div><div class="wl-vorn" style="${escAttr(`background-image:url("${weltBild(show, 'vorn')}")`)}"></div><div class="wl-licht"></div>
    <div class="wl-inhalt">
      <div class="wl-titel" id="wl-titel"></div>
      <div class="wl-satz"><span>${escapeHtml(w.beamer)}</span></div>
      <div class="wl-mit"><div class="wl-qr">${weltQrSvg(url)}</div><div class="wl-adresse"><span>${escapeHtml(w.rein)}</span><b>${escapeHtml((url || SITE_URL + '/buzzer').replace(/^https?:\/\//, ''))}</b></div></div>
      <div class="wl-leute" id="wl-leute"></div>
    </div></div>`);
  weltLobbyFuellen();
}

const WELT_LEUTE_MAX = 16;
/** Titel, Kandidat und Leute - alles, was sich waehrend der Einrichtung aendert. */
function weltLobbyFuellen() {
  const w = weltZu(weltHostShow), box = document.getElementById('wl-leute');
  weltFamilien();
  if (!w || !box) return;
  const titel = weltTitelHtml(weltHostShow, weltTitelAngaben());
  const tEl = document.getElementById('wl-titel');
  if (tEl && tEl.innerHTML !== titel) tEl.innerHTML = titel;
  const zeigen = weltLeute.slice(0, WELT_LEUTE_MAX), mehr = weltLeute.length - zeigen.length;
  const teams = weltHostShow === 'wwm' ? [] : contextTeamNames(weltHostShow);
  box.dataset.n = String(zeigen.length <= 4 ? 4 : zeigen.length <= 8 ? 8 : zeigen.length <= 12 ? 12 : 16);
  const karten = zeigen.map((p, i) => {
    const t = p.team !== null && p.team < teams.length ? p.team : null;
    return `<div class="wl-p" style="--i:${i}"${t === null ? '' : ` data-team="${t}"`}><span class="wl-av"${weltHostShow === 'idt' ? '' : ` style="background:${escAttr(p.color)}"`}>${
      weltHostShow === 'idt' || weltHostShow === 'kam' ? weltFigur(p, i) : escapeHtml(p.avatar || '👤')}</span><span class="wl-name"><b>${escapeHtml(p.name)}</b>${t === null ? '' : `<small>${escapeHtml(teams[t])}</small>`}</span></div>`;
  }).join('') + (mehr > 0 ? `<div class="wl-p wl-mehr"><span class="wl-name"><b>und ${mehr} weitere</b></span></div>` : '');
  // Bei Millionaer steht der Kandidat auf dem Scheck, die Handys sitzen im Publikum.
  const scheck = weltHostShow === 'wwm' ? `<div class="wl-scheck"><small>Zahlen Sie gegen diesen Scheck an</small><b>1.000.000 Euro</b><i>${escapeHtml(fieldVal('wwm-name') || 'Kandidat')}</i></div>` : '';
  const html = scheck + (karten ? `<div class="wl-reihe">${karten}</div>` : `<p class="wl-leer">${escapeHtml(w.leer)}</p>`);
  if (box.innerHTML !== html) box.innerHTML = html;
}

/* Family Feud: in der Einrichtung haengt je Team ein Bilderrahmen, darin steht, wer schon zugeteilt ist. */
function weltFamilien() {
  ['red', 'blue', 'green'].forEach((farbe, t) => {
    const karte = document.querySelector('#team-setup .team-card.' + farbe);
    if (!karte) return;
    let box = karte.querySelector('.welt-familie');
    if (weltHostShow !== 'feud') { if (box) box.remove(); return; }
    if (!box) { box = document.createElement('div'); box.className = 'welt-familie'; karte.insertBefore(box, karte.querySelector('input')); }
    box.innerHTML = weltLeute.filter(p => p.team === t).slice(0, 8).map(p => `<span><i style="background:${escAttr(p.color)}">${escapeHtml(p.avatar || '👤')}</i><b>${escapeHtml(p.name)}</b></span>`).join('');
  });
}

/* Die Haekelfigur ist ein grosses SVG mit eigenen Filtern. Gezeichnet wird sie nur neu, wenn sie sich geaendert hat. */
/** @type {Record<string, string>} */
const weltFigurLager = {};
/** @param {any} p @param {number} i */
function weltFigur(p, i) {
  const f = idtFigurVon(p.id, p.name), k = i + JSON.stringify(f);
  return weltFigurLager[k] || (weltFigurLager[k] = idtFigurSvg(f, { nur: 'kopf', id: 'wl' + i }));
}
/* Haekelt der Host jemanden um, zeichnet js/idt.js #idt-figuren neu. */
{ const el = document.getElementById('idt-figuren'); if (el) new MutationObserver(weltLobbyBald).observe(el, { childList: true }); }
