// @ts-check
/* ── Design-Richtung fuer die ganze Seite ─────────────────────────────────

   Die 18 Richtungen aus designs/ als Satz von CSS-Variablen. styles.css
   liest Schriften, Hintergrund, Flaechen, Linien, Text und die Akzentfarbe
   (--gold-*) aus diesen Variablen; hier wird nur umgestellt, welche Werte
   gelten. Ohne Auswahl bleibt alles beim Studio-Blau aus styles.css.

   Was eine Richtung NICHT mitbringt: ihr eigenes Mobiliar - die Sprechblasen
   aus F, die Rasterkreise aus Q, die ASCII-Rahmen aus O. Die stehen in den
   Entwuerfen als gezeichnete Einzelstuecke und haben in der Show keine
   Entsprechung. Umgestellt wird, was alle Screens gemeinsam haben.

   Team-Rot und Team-Blau bleiben in jeder Richtung gleich (BAUPLAN 4.4).

   Diese Datei laedt im <head>, nicht mit den anderen am Ende des <body>:
   so stehen die Variablen, bevor die Seite zum ersten Mal gezeichnet wird,
   und es blitzt nicht erst das Studio-Blau auf. Beim Laden greift sie
   deshalb auf nichts aus core.js zu - nur auf document und localStorage.
   Was core.js braucht (setHtml, escapeHtml, showScreen), laeuft erst auf
   Klick. */

/* Schriften liegen seit 2026-10-23 in vendor/fonts/ statt bei Google
   (Datenschutz, und die Show muss ohne Netz laufen; tools/fonts/hol.js).
   Absolute Adresse aus dem Ort dieser Datei: sie stimmt in index.html,
   buzzer/, gamepad/, im Beamer-, GM- und Popup-Fenster und bei file://. */
const FONT_BASE = new URL('../vendor/fonts/', (document.currentScript instanceof HTMLScriptElement && document.currentScript.src) || location.href).href;

/** @typedef {{key:string, name:string, hell:boolean, fonts:string, vars:Object<string,string>, gm?:string, foto?:boolean}} DesignTheme */

/** @type {DesignTheme[]} */
const DESIGN_THEMES = [
  /* Studio, neu 2026-10-14 ("Primetime-Studio"): Graphit unter zwei
     Scheinwerferkegeln, warmes Champagner-Fuehrungslicht (Akzent) und kuehles
     blaues Kantenlicht (Linien). Anybody weit gezogen - die Breite setzt
     styles.css (font-stretch), Hanken Grotesk hat keine Breitenachse und
     bleibt davon unberuehrt. Material im Block "A · Studio" in styles.css. */
  { key: "A", name: "Studio", hell: false,
    fonts: FONT_BASE + 'anybody_hanken-grotesk-09f029.css',
    vars: {
      "--font-display": "'Anybody', sans-serif",
      "--font-body": "'Hanken Grotesk', sans-serif",
      "--font-logo": "'Anybody', sans-serif",
      "--bg": "#07080D",
      "--bg-img": "conic-gradient(from 160deg at 16% -12%, transparent 0deg, rgba(255,236,204,.085) 9deg, rgba(255,236,204,.03) 17deg, transparent 24deg), conic-gradient(from 176deg at 84% -12%, transparent 0deg, rgba(255,236,204,.03) 7deg, rgba(255,236,204,.085) 15deg, transparent 24deg), radial-gradient(ellipse 70% 32% at 50% 104%, rgba(90,169,255,.16) 0%, transparent 70%), radial-gradient(ellipse 60% 40% at 50% -6%, rgba(232,194,122,.12) 0%, transparent 70%)",
      "--bg-size": "auto",
      "--panel": "#12141D",
      "--panel-hi": "#1A1D29",
      "--line": "#2B2F40",
      "--fg": "#FFF6E5",
      "--fg-rgb": "255,246,229",
      "--fg-strong": "#FFFFFF",
      "--muted": "#A3A6B6",
      "--pill-fg": "#D6D7E0",
      "--accent-line": "#5AA9FF",
      "--gold-rgb": "232,194,122",
      "--gold-deep": "#C9993E",
      "--gold-dark": "#6B4A12",
      "--gold-pale": "#F6DFAE",
      "--ink": "#1B1306"
    } },
  /* Arcade, Rework 2026-10-14: zurueck zur Identitaet des Entwurfs
     (designs/s/B-*.html) - Gelb und Cyan auf Fast-Schwarz, Press Start fuer
     alles Grosse, Space Grotesk fuer Fliesstext, Zeilen wie auf der Roehre.
     Die Fassung "Automat 1987" (Magenta-Verlaeufe, 0f4e9e9) ist ersetzt.
     Material im Block "B · Arcade" in styles.css. */
  { key: "B", name: "Arcade", hell: false,
    fonts: FONT_BASE + 'press-start-2p_space-grotesk-40cd21.css',
    vars: {
      "--font-display": "'Press Start 2P', monospace",
      "--font-body": "'Space Grotesk', sans-serif",
      "--font-logo": "'Press Start 2P', monospace",
      "--bg": "#0B0A12",
      "--bg-img": "repeating-linear-gradient(0deg, rgba(255,255,255,.025) 0px, rgba(255,255,255,.025) 1px, transparent 1px, transparent 4px)",
      "--bg-size": "auto",
      "--panel": "#14121F",
      "--panel-hi": "#1E1A2E",
      "--line": "#2B2740",
      "--fg": "#EEEAFE",
      "--fg-rgb": "238,234,254",
      "--fg-strong": "#EEEAFE",
      "--muted": "#9C96B8",
      "--pill-fg": "#C9C3E6",
      "--accent-line": "#FFE14D",
      "--gold-rgb": "255,225,77",
      "--gold-deep": "#D9BC1F",
      "--gold-dark": "#8A7400",
      "--gold-pale": "#FFF0A0",
      "--ink": "#0B0A12"
    },
    /* GM-Fenster und Gamepad: eckig, harte Rahmen, Pixelschrift fuer Zahlen. */
    gm: ".chip,.round-label,.score-card,.qnote,.answer,.panel,.badge,.pr-team-btn,.buzz-row,.info-card,.gm-btn,.tag,.gm-tab,.order-item,.notes-panel textarea,.score-row,.sr-val{border-radius:0;}"
      + ".gm-title,.score-val,.sr-val{font-family:'Press Start 2P',monospace;font-size:.85rem;line-height:1.6;}"
      + ".gm-btn.gold,.gm-btn.gm-gold{background:#FFE14D;color:#0B0A12;box-shadow:3px 3px 0 #8A7400;}"
      + ".panel,.answer,.score-card{border-width:2px;}.score-card.active{border-color:#FFE14D;}" },
  { key: "C", name: "Pop", hell: true,
    fonts: FONT_BASE + 'archivo-black_archivo-94b373.css',
    vars: {
      "--font-display": "'Archivo Black', sans-serif",
      "--font-body": "'Archivo', sans-serif",
      "--font-logo": "'Archivo Black', sans-serif",
      "--bg": "#FBF8F2",
      "--bg-img": "none",
      "--bg-size": "auto",
      "--panel": "#FFFFFF",
      "--panel-hi": "#FFF6D6",
      "--line": "#121212",
      "--fg": "#121212",
      "--fg-rgb": "18,18,18",
      "--fg-strong": "#121212",
      "--muted": "#5A5A5A",
      "--pill-fg": "#121212",
      "--accent-line": "#121212",
      "--gold-rgb": "255,210,63",
      "--gold-deep": "#E0A100",
      "--gold-dark": "#8A6400",
      "--gold-pale": "#FFE9A0",
      "--ink": "#121212",
      "--accent-text": "#8A6400",
      "--accent-text-rgb": "138,100,0"
    } },
  /* Late Night, Rework 2026-10-14: Identitaet des Entwurfs (Haarlinien,
     grosse Ziffern, Orange) auf allen Flaechen. Hintergrund: Filmkorn ueber
     einem warmen Studiolicht oben links, beides aus designs/s/D-*.html. Das
     Korn ist schwach deckend statt per Blend-Mode gemischt - so sieht es im
     GM-Fenster und auf dem Handy genauso aus (die haben eigene <body>-Stile). */
  { key: "D", name: "Late Night", hell: false,
    fonts: FONT_BASE + 'big-shoulders-display_instrument-sans-2be926.css',
    vars: {
      "--font-display": "'Big Shoulders Display', sans-serif",
      "--font-body": "'Instrument Sans', sans-serif",
      "--font-logo": "'Big Shoulders Display', sans-serif",
      "--bg": "#0E0E0E",
      "--bg-img": "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' seed='11' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .06 0'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)'/%3E%3C/svg%3E\"), radial-gradient(ellipse 75% 60% at 12% -8%, rgba(255,91,31,.11) 0%, rgba(255,91,31,0) 62%)",
      "--bg-size": "220px 220px, auto",
      "--panel": "#161616",
      "--panel-hi": "#1E1E1E",
      "--line": "#2A2A2A",
      "--fg": "#F2F2F2",
      "--fg-rgb": "242,242,242",
      "--fg-strong": "#F2F2F2",
      "--muted": "#9A9A9A",
      "--pill-fg": "#C8C8C8",
      "--accent-line": "#FF5B1F",
      "--gold-rgb": "255,91,31",
      "--gold-deep": "#D13F0C",
      "--gold-dark": "#8A2A08",
      "--gold-pale": "#FF9A70",
      "--ink": "#0E0E0E"
    },
    /* GM-Fenster und Gamepad: eckig, flach, Haarlinien wie auf der Leinwand. */
    gm: ".chip,.round-label,.score-card,.qnote,.answer,.panel,.badge,.pr-team-btn,.buzz-row,.info-card,.gm-btn,.tag,.gm-tab,.order-item,.notes-panel textarea,.score-row,.sr-val{border-radius:0;}"
      + ".gm-title,.score-val,.sr-val{font-family:'Big Shoulders Display',sans-serif;font-weight:900;}"
      + ".gm-btn{letter-spacing:2px;box-shadow:none;}.gm-btn.gold,.gm-btn.gm-gold{background:#FF5B1F;color:#0E0E0E;}"
      + ".score-card.active{box-shadow:inset 0 -3px 0 #FF5B1F;}" },
  /* 70er, Rework 2026-10-14: flache Flaechen statt Leuchten - die
     Sonnenstrahlen zeichnet styles.css (body::before), --bg-img bleibt leer. */
  { key: "E", name: "70er", hell: false,
    fonts: FONT_BASE + 'shrikhand_dm-sans-4f0c71.css',
    vars: {
      "--font-display": "'Shrikhand', serif",
      "--font-body": "'DM Sans', sans-serif",
      "--font-logo": "'Shrikhand', serif",
      "--bg": "#2B1810",
      "--bg-img": "none",
      "--bg-size": "auto",
      "--panel": "#3D2417",
      "--panel-hi": "#4A2C1B",
      "--line": "#5A3622",
      "--fg": "#F6E7CB",
      "--fg-rgb": "246,231,203",
      "--fg-strong": "#F6E7CB",
      "--muted": "#CDB898",
      "--pill-fg": "#CDB898",
      "--accent-line": "#F2B33D",
      "--gold-rgb": "242,179,61",
      "--gold-deep": "#E8622C",
      "--gold-dark": "#8C3A1A",
      "--gold-pale": "#F8D58A",
      "--ink": "#2B1810"
    },
    /* GM-Fenster und Gamepad: runde Knoepfe, Shrikhand fuer Zahlen. */
    gm: ".gm-btn,.chip,.badge,.tag,.round-label,.gm-tab{border-radius:999px;}.panel,.answer,.score-card,.score-row,.order-item,.info-card{border-radius:18px;}"
      + ".gm-title,.score-val,.sr-val{font-family:'Shrikhand',serif;font-weight:400;}"
      + ".gm-btn.gold,.gm-btn.gm-gold{background:#F2B33D;color:#2B1810;box-shadow:0 3px 0 #8C3A1A;}" },
  { key: "F", name: "Comic", hell: true,
    fonts: FONT_BASE + 'bangers_nunito-87465a.css',
    vars: {
      "--font-display": "'Bangers', cursive",
      "--font-body": "'Nunito', sans-serif",
      "--font-logo": "'Bangers', cursive",
      "--bg": "#FFFFFF",
      "--bg-img": "radial-gradient(#D6E4FF 2.2px, transparent 2.4px)",
      "--bg-size": "14px 14px",
      "--panel": "#FFFFFF",
      "--panel-hi": "#FFF8CC",
      "--line": "#111111",
      "--fg": "#111111",
      "--fg-rgb": "17,17,17",
      "--fg-strong": "#111111",
      "--muted": "#4A4A4A",
      "--pill-fg": "#111111",
      "--accent-line": "#111111",
      "--gold-rgb": "255,230,0",
      "--gold-deep": "#E8C400",
      "--gold-dark": "#8A7500",
      "--gold-pale": "#FFF27A",
      "--ink": "#111111",
      "--accent-text": "#B42318",
      "--accent-text-rgb": "180,35,24"
    } },
  { key: "H", name: "Bauhaus", hell: true,
    fonts: FONT_BASE + 'bricolage-grotesque-ef63b2.css',
    vars: {
      "--font-display": "'Bricolage Grotesque', sans-serif",
      "--font-body": "'Bricolage Grotesque', sans-serif",
      "--font-logo": "'Bricolage Grotesque', sans-serif",
      "--bg": "#ECEAE4",
      "--bg-img": "none",
      "--bg-size": "auto",
      "--panel": "#FFFFFF",
      "--panel-hi": "#FFFFFF",
      "--line": "#141414",
      "--fg": "#141414",
      "--fg-rgb": "20,20,20",
      "--fg-strong": "#141414",
      "--muted": "#4A4A4A",
      "--pill-fg": "#141414",
      "--accent-line": "#141414",
      "--gold-rgb": "242,194,48",
      "--gold-deep": "#D7372B",
      "--gold-dark": "#8A6A10",
      "--gold-pale": "#F8DC85",
      "--ink": "#141414",
      "--accent-text": "#D7372B",
      "--accent-text-rgb": "215,55,43"
    } },
  /* Salon, Rework 2026-10-14: Filz bekommt ein feines Korn (wie Tuch),
     das Licht ueber dem Tisch bleibt wie im Entwurf. */
  { key: "I", name: "Salon", hell: false,
    fonts: FONT_BASE + 'cormorant-garamond_jost-844d88.css',
    vars: {
      "--font-display": "'Cormorant Garamond', serif",
      "--font-body": "'Jost', sans-serif",
      "--font-logo": "'Cormorant Garamond', serif",
      "--bg": "#0C2A20",
      "--bg-img": "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='f'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.1' numOctaves='2' seed='4' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .8 0 0 0 0 1 0 0 0 0 .85 0 0 0 .06 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23f)'/%3E%3C/svg%3E\"), radial-gradient(ellipse 80% 70% at 50% 35%, #13392C 0%, #0C2A20 55%, #06170F 100%)",
      "--bg-size": "160px 160px, auto",
      "--panel": "#13392C",
      "--panel-hi": "#174535",
      "--line": "#2F5547",
      "--fg": "#F4EEDF",
      "--fg-rgb": "244,238,223",
      "--fg-strong": "#F4EEDF",
      "--muted": "#B8AE95",
      "--pill-fg": "#E6CF8B",
      "--accent-line": "#C9A54C",
      "--gold-rgb": "201,165,76",
      "--gold-deep": "#A8853F",
      "--gold-dark": "#6E5520",
      "--gold-pale": "#E6CF8B",
      "--ink": "#1B1A17"
    },
    /* GM-Fenster und Gamepad: Jeton-runde Knoepfe, Kursiv fuer Zahlen. */
    gm: ".gm-btn,.chip,.badge,.tag,.round-label,.gm-tab{border-radius:999px;}.panel,.answer,.score-card,.score-row,.order-item,.info-card{border-radius:14px;}"
      + ".gm-title,.score-val,.sr-val{font-family:'Cormorant Garamond',serif;font-style:italic;font-weight:700;}"
      + ".gm-btn.gold,.gm-btn.gm-gold{background:#C9A54C;color:#1B1A17;box-shadow:inset 0 0 0 2px #C9A54C,inset 0 0 0 3px #F6F0E1;}" },
  { key: "J", name: "Kreide", hell: false,
    fonts: FONT_BASE + 'permanent-marker_patrick-hand-ace58c.css',
    vars: {
      "--font-display": "'Permanent Marker', cursive",
      "--font-body": "'Patrick Hand', cursive",
      "--font-logo": "'Permanent Marker', cursive",
      "--bg": "#26332E",
      "--bg-img": "radial-gradient(ellipse 80% 70% at 50% 40%, rgba(255,255,255,.05) 0%, transparent 70%)",
      "--bg-size": "auto",
      "--panel": "#2E3C37",
      "--panel-hi": "#37463F",
      "--line": "#5A6A62",
      "--fg": "#EDEDE6",
      "--fg-rgb": "237,237,230",
      "--fg-strong": "#EDEDE6",
      "--muted": "#C9D3CC",
      "--pill-fg": "#C9D3CC",
      "--accent-line": "#F4E58A",
      "--gold-rgb": "244,229,138",
      "--gold-deep": "#D9C55C",
      "--gold-dark": "#8A7A2A",
      "--gold-pale": "#FAF2C2",
      "--ink": "#26332E"
    } },
  { key: "K", name: "Neon-Bar", hell: false,
    fonts: FONT_BASE + 'yellowtail_sora-56c45b.css',
    vars: {
      "--font-display": "'Sora', sans-serif",
      "--font-body": "'Sora', sans-serif",
      "--font-logo": "'Yellowtail', cursive",
      "--bg": "#2A191D",
      "--bg-img": "radial-gradient(ellipse 70% 60% at 50% 30%, rgba(42,25,29,0) 0%, rgba(10,6,8,.85) 100%), linear-gradient(#170D10 3px, transparent 3px), linear-gradient(90deg, #170D10 3px, transparent 3px)",
      "--bg-size": "100% 100%, 100% 44px, 96px 44px",
      "--panel": "#170D10",
      "--panel-hi": "#22121A",
      "--line": "#4A2A33",
      "--fg": "#FFF3E0",
      "--fg-rgb": "255,243,224",
      "--fg-strong": "#FFF3E0",
      "--muted": "#CDBBC1",
      "--pill-fg": "#CDBBC1",
      "--accent-line": "#45F0FF",
      "--gold-rgb": "255,79,163",
      "--gold-deep": "#D62E80",
      "--gold-dark": "#8A1A50",
      "--gold-pale": "#FF9FCB",
      "--ink": "#170D10"
    },
    /* GM-Fenster und Gamepad: Roehrenkonturen statt Flaechen. */
    gm: ".gm-btn,.chip,.badge,.tag,.round-label,.gm-tab{border-radius:999px;}.panel,.answer,.score-card,.score-row,.order-item,.info-card{border-radius:14px;}"
      + ".gm-title{font-family:'Yellowtail',cursive;font-size:1.6rem;letter-spacing:0;text-shadow:0 0 6px #FF4FA3,0 0 14px #FF4FA3;color:#FFF8F0;}"
      + ".gm-btn.gold,.gm-btn.gm-gold{background:transparent;color:#FFF8F0;box-shadow:0 0 0 2px #FF4FA3,0 0 12px #FF4FA3,inset 0 0 10px rgba(255,79,163,.4);}" },
  /* New York, Rework 2026-10-14: Zeitungspapier statt mittelbraunem Grund
     mit Vignette - der Entwurf ist durchgehend Papier. Korn als dunkle
     Papierfasern; den Falz zeichnet styles.css (body::before). */
  { key: "L", name: "New York", hell: true,
    fonts: FONT_BASE + 'unifrakturmaguntia_old-standard-tt_playfair-display-342c38.css',
    vars: {
      "--font-display": "'Playfair Display', serif",
      "--font-body": "'Old Standard TT', serif",
      "--font-logo": "'UnifrakturMaguntia', serif",
      "--bg": "#E6DECA",
      "--bg-img": "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' seed='7' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .1 0 0 0 0 .08 0 0 0 0 .05 0 0 0 .09 0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23p)'/%3E%3C/svg%3E\")",
      "--bg-size": "200px 200px",
      "--panel": "#EFE8D6",
      "--panel-hi": "#F6F1E4",
      "--line": "#1A1712",
      "--fg": "#1A1712",
      "--fg-rgb": "0,0,0",
      "--fg-strong": "#1A1712",
      "--muted": "#4A443A",
      "--pill-fg": "#1A1712",
      "--accent-line": "#1A1712",
      "--gold-rgb": "26,23,18",
      "--gold-deep": "#000000",
      "--gold-dark": "#000000",
      "--gold-pale": "#4A443A",
      "--ink": "#E8E0CC",
      "--accent-text": "#1A1712",
      "--accent-text-rgb": "26,23,18",
      "--on-accent": "#E8E0CC"
    },
    /* GM-Fenster und Gamepad: Satz statt Flaechen - eckig, Linien, Schwarz. */
    gm: ".chip,.round-label,.score-card,.qnote,.answer,.panel,.badge,.pr-team-btn,.buzz-row,.info-card,.gm-btn,.tag,.gm-tab,.order-item,.notes-panel textarea,.score-row,.sr-val{border-radius:0;}"
      + ".gm-title,.score-val,.sr-val{font-family:'Playfair Display',serif;font-weight:900;}"
      + ".gm-btn.gold,.gm-btn.gm-gold{background:#1A1712;color:#EFE8D6;box-shadow:none;}" },
  { key: "M", name: "Aurora", hell: false,
    fonts: FONT_BASE + 'plus-jakarta-sans-bc02d7.css',
    vars: {
      "--font-display": "'Plus Jakarta Sans', sans-serif",
      "--font-body": "'Plus Jakarta Sans', sans-serif",
      "--font-logo": "'Plus Jakarta Sans', sans-serif",
      "--bg": "#070A1A",
      "--bg-img": "radial-gradient(ellipse 60% 50% at 20% 10%, rgba(183,166,255,.25) 0%, transparent 70%), radial-gradient(ellipse 60% 50% at 85% 30%, rgba(255,159,203,.18) 0%, transparent 70%), radial-gradient(ellipse 70% 50% at 50% 100%, rgba(143,182,255,.18) 0%, transparent 70%)",
      "--bg-size": "auto",
      "--panel": "#11152E",
      "--panel-hi": "#181D3C",
      "--line": "#2A3160",
      "--fg": "#F5F7FF",
      "--fg-rgb": "245,247,255",
      "--fg-strong": "#F5F7FF",
      "--muted": "#BFC5E6",
      "--pill-fg": "#E3E7FF",
      "--accent-line": "#B7A6FF",
      "--gold-rgb": "183,166,255",
      "--gold-deep": "#8F7BFF",
      "--gold-dark": "#4E3FB0",
      "--gold-pale": "#DCD3FF",
      "--ink": "#070A1A"
    } },
  { key: "N", name: "Papier", hell: true,
    fonts: FONT_BASE + 'fraunces_karla-99747d.css',
    vars: {
      "--font-display": "'Fraunces', serif",
      "--font-body": "'Karla', sans-serif",
      "--font-logo": "'Fraunces', serif",
      "--bg": "#BFE0D8",
      "--bg-img": "none",
      "--bg-size": "auto",
      "--panel": "#FBF5E8",
      "--panel-hi": "#FFFFFF",
      "--line": "#4D6764",
      "--fg": "#163936",
      "--fg-rgb": "22,57,54",
      "--fg-strong": "#163936",
      "--muted": "#4D6764",
      "--pill-fg": "#163936",
      "--accent-line": "#F06A4E",
      "--gold-rgb": "242,193,78",
      "--gold-deep": "#F06A4E",
      "--gold-dark": "#8A6418",
      "--gold-pale": "#F8DD9C",
      "--ink": "#163936",
      "--accent-text": "#A8432C",
      "--accent-text-rgb": "168,67,44"
    } },
  { key: "O", name: "Terminal", hell: false,
    fonts: FONT_BASE + 'vt323_ibm-plex-mono-ca729e.css',
    vars: {
      "--font-display": "'VT323', monospace",
      "--font-body": "'IBM Plex Mono', monospace",
      "--font-logo": "'VT323', monospace",
      "--bg": "#05140B",
      "--bg-img": "repeating-linear-gradient(0deg, rgba(124,255,160,.03) 0px, rgba(124,255,160,.03) 1px, transparent 1px, transparent 3px)",
      "--bg-size": "auto",
      "--panel": "#031008",
      "--panel-hi": "#09200F",
      "--line": "#2E7D4A",
      "--fg": "#D6FFE2",
      "--fg-rgb": "214,255,226",
      "--fg-strong": "#D6FFE2",
      "--muted": "#4FB874",
      "--pill-fg": "#9EE8B4",
      "--accent-line": "#7CFFA0",
      "--gold-rgb": "124,255,160",
      "--gold-deep": "#4FB874",
      "--gold-dark": "#2E7D4A",
      "--gold-pale": "#D6FFE2",
      "--ink": "#05140B"
    },
    /* GM-Fenster und Gamepad: eckig, Rahmen statt Flaechen, Statuszeile invertiert. */
    gm: ".chip,.round-label,.score-card,.qnote,.answer,.panel,.badge,.pr-team-btn,.buzz-row,.info-card,.gm-btn,.tag,.gm-tab,.order-item,.notes-panel textarea,.score-row,.sr-val{border-radius:0;}"
      + ".gm-title,.score-val,.sr-val{font-family:'VT323',monospace;font-size:1.5rem;}"
      + ".gm-header{background:#7CFFA0;}.gm-header .gm-title,.gm-header .gm-title small{color:#031008;}"
      + ".gm-btn.gold,.gm-btn.gm-gold{background:#7CFFA0;color:#031008;box-shadow:none;}" },
  { key: "P", name: "Memphis", hell: true,
    fonts: FONT_BASE + 'lilita-one_rubik-32e94c.css',
    vars: {
      "--font-display": "'Lilita One', sans-serif",
      "--font-body": "'Rubik', sans-serif",
      "--font-logo": "'Lilita One', sans-serif",
      "--bg": "#F4F1FF",
      "--bg-img": "radial-gradient(#141414 1.4px, transparent 1.6px)",
      "--bg-size": "26px 26px",
      "--panel": "#FFFFFF",
      "--panel-hi": "#FFFFFF",
      "--line": "#141414",
      "--fg": "#141414",
      "--fg-rgb": "20,20,20",
      "--fg-strong": "#141414",
      "--muted": "#3A3A3A",
      "--pill-fg": "#141414",
      "--accent-line": "#7B5CFF",
      "--gold-rgb": "255,210,63",
      "--gold-deep": "#FF6FA8",
      "--gold-dark": "#8A6400",
      "--gold-pale": "#FFE9A0",
      "--ink": "#141414",
      "--accent-text": "#6A4CF0",
      "--accent-text-rgb": "106,76,240"
    } },
  { key: "Q", name: "Riso", hell: true,
    fonts: FONT_BASE + 'bowlby-one_familjen-grotesk-3ed7f5.css',
    vars: {
      "--font-display": "'Bowlby One', sans-serif",
      "--font-body": "'Familjen Grotesk', sans-serif",
      "--font-logo": "'Bowlby One', sans-serif",
      "--bg": "#F2EEE4",
      "--bg-img": "none",
      "--bg-size": "auto",
      "--panel": "#FFFFFF",
      "--panel-hi": "#FFF5FA",
      "--line": "#3255A4",
      "--fg": "#3255A4",
      "--fg-rgb": "16,30,76",
      "--fg-strong": "#3255A4",
      "--muted": "#4C608C",
      "--pill-fg": "#3255A4",
      "--accent-line": "#FF48B0",
      "--gold-rgb": "255,72,176",
      "--gold-deep": "#D62E8E",
      "--gold-dark": "#8A1A5C",
      "--gold-pale": "#FFB0DC",
      "--ink": "#1E2F66",
      "--accent-text": "#B01F75",
      "--accent-text-rgb": "176,31,117"
    } },
  { key: "R", name: "Jazzplatte", hell: false,
    fonts: FONT_BASE + 'antonio_libre-franklin-5da7ea.css',
    vars: {
      "--font-display": "'Antonio', sans-serif",
      "--font-body": "'Libre Franklin', sans-serif",
      "--font-logo": "'Antonio', sans-serif",
      "--bg": "#111111",
      "--bg-img": "none",
      "--bg-size": "auto",
      "--panel": "#1A1A1A",
      "--panel-hi": "#222222",
      "--line": "#333333",
      "--fg": "#F4F1EA",
      "--fg-rgb": "244,241,234",
      "--fg-strong": "#F4F1EA",
      "--muted": "#8A8780",
      "--pill-fg": "#C8C5BD",
      "--accent-line": "#F2A900",
      "--gold-rgb": "242,169,0",
      "--gold-deep": "#E4572E",
      "--gold-dark": "#8A6000",
      "--gold-pale": "#F8D27A",
      "--ink": "#111111"
    } },
  { key: "S", name: "Art déco", hell: false,
    fonts: FONT_BASE + 'poiret-one_bodoni-moda_josefin-sans-206320.css',
    vars: {
      "--font-display": "'Bodoni Moda', serif",
      "--font-body": "'Josefin Sans', sans-serif",
      "--font-logo": "'Poiret One', sans-serif",
      "--bg": "#0B0A08",
      "--bg-img": "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(217,182,107,.14) 0%, transparent 70%)",
      "--bg-size": "auto",
      "--panel": "#100E0A",
      "--panel-hi": "#171309",
      "--line": "#A8853F",
      "--fg": "#EFE6D2",
      "--fg-rgb": "239,230,210",
      "--fg-strong": "#EFE6D2",
      "--muted": "#BFA676",
      "--pill-fg": "#E3C47F",
      "--accent-line": "#D9B66B",
      "--gold-rgb": "217,182,107",
      "--gold-deep": "#A8853F",
      "--gold-dark": "#6E5520",
      "--gold-pale": "#F6E2AE",
      "--ink": "#0B0A08"
    } },
  /* Geisterbahn statt Gruselklischee (David 2026-10-30: "Halloween Design").
     Vorbild ist das Fahrgeschaeft vom Jahrmarkt: schwarzer Lack auf Sperrholz,
     handgemalte Knochenschrift, eine Kette nackter Gluehbirnen aussen - und
     das giftgruene Licht, das von INNEN aus der Einfahrt kommt. Orange traegt
     die Zahlen, Gruen ist nur Licht, nie Schrift. */
  { key: "U", name: "Geisterbahn", hell: false,
    fonts: FONT_BASE + 'rye_nosifer_alegreya-sans-d808cc.css',
    vars: {
      "--font-display": "'Rye', serif",
      "--font-body": "'Alegreya Sans', sans-serif",
      "--font-logo": "'Nosifer', cursive",
      "--bg": "#0B0712",
      "--bg-img": "radial-gradient(ellipse 60% 45% at 50% 108%, rgba(124,255,61,.16) 0%, transparent 70%), radial-gradient(ellipse 40% 30% at 8% -8%, rgba(255,122,24,.16) 0%, transparent 70%), radial-gradient(ellipse 40% 30% at 92% -8%, rgba(255,122,24,.16) 0%, transparent 70%)",
      "--bg-size": "auto",
      "--panel": "#150D1E",
      "--panel-hi": "#1E1329",
      "--line": "#4A2A12",
      "--fg": "#F3E7CF",
      "--fg-rgb": "243,231,207",
      "--fg-strong": "#FFF7E6",
      "--muted": "#9B86A6",
      "--pill-fg": "#D8B98C",
      "--accent-line": "#FF7A18",
      "--gold-rgb": "255,122,24",
      "--gold-deep": "#D8550A",
      "--gold-dark": "#8A3400",
      "--gold-pale": "#FFD08A",
      "--ink": "#0B0712"
    } },
  /* Drachenwelt (David 2026-11-24: Jeopardy zum Geburtstag von Jonas, im Stil der Drachen-Plattformer der 90er). Eigene Gestaltung, kein Logo/keine Figur aus dem Spiel. Gold traegt die Zahlen, Lila ist Material, Edelsteinfarben nur als Licht und Akzent, nie als Fliesstext. */
  { key: "V", name: "Drachenwelt", hell: false,
    fonts: FONT_BASE + 'titan-one_luckiest-guy_nunito-27d0e3.css',
    vars: {
      "--font-display": "'Luckiest Guy', cursive",
      "--font-body": "'Nunito', sans-serif",
      "--font-logo": "'Luckiest Guy', cursive",
      "--bg": "#150A30",
      "--bg-img": "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 1600 900%22 preserveAspectRatio=%22xMidYMax slice%22%3E%3Ccircle cx=%22663%22 cy=%22154%22 r=%221.8%22 fill=%22%23FFF6E0%22 opacity=%220.25%22/%3E%3Ccircle cx=%22148%22 cy=%2296%22 r=%221.4%22 fill=%22%23FFF6E0%22 opacity=%220.25%22/%3E%3Ccircle cx=%221039%22 cy=%22219%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.25%22/%3E%3Ccircle cx=%22888%22 cy=%22428%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.4%22/%3E%3Ccircle cx=%22185%22 cy=%22434%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.25%22/%3E%3Ccircle cx=%22457%22 cy=%2263%22 r=%222.2%22 fill=%22%23FFF6E0%22 opacity=%220.75%22/%3E%3Ccircle cx=%22101%22 cy=%22226%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.4%22/%3E%3Ccircle cx=%22593%22 cy=%22429%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.25%22/%3E%3Ccircle cx=%221169%22 cy=%22315%22 r=%222.2%22 fill=%22%23FFF6E0%22 opacity=%220.4%22/%3E%3Ccircle cx=%22211%22 cy=%22192%22 r=%221.4%22 fill=%22%23FFF6E0%22 opacity=%220.25%22/%3E%3Ccircle cx=%221121%22 cy=%2264%22 r=%222.2%22 fill=%22%23FFF6E0%22 opacity=%220.25%22/%3E%3Ccircle cx=%221267%22 cy=%22210%22 r=%221.8%22 fill=%22%23FFF6E0%22 opacity=%220.75%22/%3E%3Ccircle cx=%221591%22 cy=%22321%22 r=%221.8%22 fill=%22%23FFF6E0%22 opacity=%220.75%22/%3E%3Ccircle cx=%22740%22 cy=%22306%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.4%22/%3E%3Ccircle cx=%221431%22 cy=%22249%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.55%22/%3E%3Ccircle cx=%221075%22 cy=%22506%22 r=%221.4%22 fill=%22%23FFF6E0%22 opacity=%220.75%22/%3E%3Ccircle cx=%22589%22 cy=%2274%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.75%22/%3E%3Ccircle cx=%22337%22 cy=%22350%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.75%22/%3E%3Ccircle cx=%22863%22 cy=%2240%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.55%22/%3E%3Ccircle cx=%22696%22 cy=%22358%22 r=%222.2%22 fill=%22%23FFF6E0%22 opacity=%220.75%22/%3E%3Ccircle cx=%221187%22 cy=%22467%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.25%22/%3E%3Ccircle cx=%22552%22 cy=%22485%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.25%22/%3E%3Ccircle cx=%221497%22 cy=%22317%22 r=%222.2%22 fill=%22%23FFF6E0%22 opacity=%220.75%22/%3E%3Ccircle cx=%22582%22 cy=%22395%22 r=%221.4%22 fill=%22%23FFF6E0%22 opacity=%220.25%22/%3E%3Ccircle cx=%22945%22 cy=%22363%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.25%22/%3E%3Ccircle cx=%221011%22 cy=%2260%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.55%22/%3E%3Ccircle cx=%22264%22 cy=%22253%22 r=%221.8%22 fill=%22%23FFF6E0%22 opacity=%220.75%22/%3E%3Ccircle cx=%221016%22 cy=%2282%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.75%22/%3E%3Ccircle cx=%22822%22 cy=%22284%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.75%22/%3E%3Ccircle cx=%221126%22 cy=%22285%22 r=%221.8%22 fill=%22%23FFF6E0%22 opacity=%220.55%22/%3E%3Ccircle cx=%221398%22 cy=%22389%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.4%22/%3E%3Ccircle cx=%22169%22 cy=%22180%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.4%22/%3E%3Ccircle cx=%221348%22 cy=%22238%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.75%22/%3E%3Ccircle cx=%221206%22 cy=%22186%22 r=%221.4%22 fill=%22%23FFF6E0%22 opacity=%220.55%22/%3E%3Ccircle cx=%228%22 cy=%22149%22 r=%221.8%22 fill=%22%23FFF6E0%22 opacity=%220.55%22/%3E%3Ccircle cx=%221248%22 cy=%22326%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.25%22/%3E%3Ccircle cx=%22935%22 cy=%22401%22 r=%221.8%22 fill=%22%23FFF6E0%22 opacity=%220.75%22/%3E%3Ccircle cx=%22807%22 cy=%22106%22 r=%221.8%22 fill=%22%23FFF6E0%22 opacity=%220.75%22/%3E%3Ccircle cx=%22127%22 cy=%22195%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.4%22/%3E%3Ccircle cx=%22902%22 cy=%22166%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.55%22/%3E%3Ccircle cx=%221230%22 cy=%2253%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.25%22/%3E%3Ccircle cx=%221160%22 cy=%22154%22 r=%222.2%22 fill=%22%23FFF6E0%22 opacity=%220.25%22/%3E%3Ccircle cx=%22744%22 cy=%2226%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.4%22/%3E%3Ccircle cx=%221257%22 cy=%22385%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.55%22/%3E%3Ccircle cx=%22711%22 cy=%22372%22 r=%221.8%22 fill=%22%23FFF6E0%22 opacity=%220.25%22/%3E%3Ccircle cx=%22236%22 cy=%22499%22 r=%221.8%22 fill=%22%23FFF6E0%22 opacity=%220.75%22/%3E%3Ccircle cx=%22990%22 cy=%22319%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.4%22/%3E%3Ccircle cx=%22209%22 cy=%22350%22 r=%221.4%22 fill=%22%23FFF6E0%22 opacity=%220.75%22/%3E%3Ccircle cx=%221417%22 cy=%22165%22 r=%222.2%22 fill=%22%23FFF6E0%22 opacity=%220.25%22/%3E%3Ccircle cx=%22420%22 cy=%22370%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.25%22/%3E%3Ccircle cx=%221552%22 cy=%22305%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.55%22/%3E%3Ccircle cx=%221061%22 cy=%22375%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.55%22/%3E%3Ccircle cx=%221580%22 cy=%22228%22 r=%222.2%22 fill=%22%23FFF6E0%22 opacity=%220.55%22/%3E%3Ccircle cx=%221303%22 cy=%22228%22 r=%222.2%22 fill=%22%23FFF6E0%22 opacity=%220.4%22/%3E%3Ccircle cx=%22490%22 cy=%22410%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.4%22/%3E%3Ccircle cx=%221060%22 cy=%22504%22 r=%221.4%22 fill=%22%23FFF6E0%22 opacity=%220.25%22/%3E%3Ccircle cx=%2257%22 cy=%22286%22 r=%221.8%22 fill=%22%23FFF6E0%22 opacity=%220.55%22/%3E%3Ccircle cx=%22396%22 cy=%22352%22 r=%221.8%22 fill=%22%23FFF6E0%22 opacity=%220.55%22/%3E%3Ccircle cx=%22746%22 cy=%2282%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.25%22/%3E%3Ccircle cx=%22464%22 cy=%22481%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.55%22/%3E%3Ccircle cx=%22418%22 cy=%22494%22 r=%222.2%22 fill=%22%23FFF6E0%22 opacity=%220.25%22/%3E%3Ccircle cx=%22981%22 cy=%22352%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.25%22/%3E%3Ccircle cx=%22795%22 cy=%22204%22 r=%221.8%22 fill=%22%23FFF6E0%22 opacity=%220.4%22/%3E%3Ccircle cx=%22888%22 cy=%22340%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.75%22/%3E%3Ccircle cx=%22948%22 cy=%22411%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.4%22/%3E%3Ccircle cx=%22348%22 cy=%22130%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.4%22/%3E%3Ccircle cx=%221209%22 cy=%22476%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.75%22/%3E%3Ccircle cx=%221346%22 cy=%22358%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.4%22/%3E%3Ccircle cx=%2243%22 cy=%2214%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.4%22/%3E%3Ccircle cx=%22888%22 cy=%22199%22 r=%221%22 fill=%22%23FFF6E0%22 opacity=%220.25%22/%3E%3Cpath d=%22M0 640 L120 560 L210 610 L330 500 L450 600 L560 540 L700 630 L820 520 L960 610 L1080 548 L1210 625 L1330 512 L1450 590 L1600 540 L1600 900 L0 900Z%22 fill=%22%23241046%22/%3E%3Cg transform=%22translate(230 420) scale(0.9)%22%3E%3Cpath d=%22M-90 0 Q0 -22 90 0 L60 18 L20 70 L0 120 L-25 64 L-62 20Z%22 fill=%22%2322104A%22/%3E%3Cpath d=%22M-92 0 Q0 -24 92 0 Q0 -10 -92 0Z%22 fill=%22%233B2276%22/%3E%3Cpath d=%22M-40 -6 l6 -14 6 14zM30 -8 l5 -11 5 11z%22 fill=%22%233B2276%22/%3E%3C/g%3E%3Cg transform=%22translate(1370 360) scale(1.1)%22%3E%3Cpath d=%22M-90 0 Q0 -22 90 0 L60 18 L20 70 L0 120 L-25 64 L-62 20Z%22 fill=%22%2322104A%22/%3E%3Cpath d=%22M-92 0 Q0 -24 92 0 Q0 -10 -92 0Z%22 fill=%22%233B2276%22/%3E%3Cpath d=%22M-40 -6 l6 -14 6 14zM30 -8 l5 -11 5 11z%22 fill=%22%233B2276%22/%3E%3C/g%3E%3Cg transform=%22translate(1010 500) scale(0.55)%22%3E%3Cpath d=%22M-90 0 Q0 -22 90 0 L60 18 L20 70 L0 120 L-25 64 L-62 20Z%22 fill=%22%2322104A%22/%3E%3Cpath d=%22M-92 0 Q0 -24 92 0 Q0 -10 -92 0Z%22 fill=%22%233B2276%22/%3E%3Cpath d=%22M-40 -6 l6 -14 6 14zM30 -8 l5 -11 5 11z%22 fill=%22%233B2276%22/%3E%3C/g%3E%3Cpath d=%22M0 790 Q200 730 420 772 Q640 812 860 760 Q1080 716 1300 770 Q1460 806 1600 770 L1600 900 L0 900Z%22 fill=%22%23170932%22/%3E%3C/svg%3E'), radial-gradient(ellipse 70% 40% at 50% -10%, rgba(255,200,90,.14) 0%, transparent 70%)",
      "--bg-size": "cover, auto",
      "--panel": "#221147", "--panel-hi": "#2E1A5C", "--line": "#4B2C86",
      "--fg": "#FFF6E0", "--fg-rgb": "255,246,224", "--fg-strong": "#FFFFFF",
      "--muted": "#B9A6DA", "--pill-fg": "#F5D58A", "--accent-line": "#C46BFF",
      "--gold-rgb": "255,200,59", "--gold-deep": "#E09A22", "--gold-dark": "#8A5200",
      "--gold-pale": "#FFE9A8", "--ink": "#1A0840"
    } },
  /* Vier Welten mit 3D-Koerpern (David 2026-12-22: "danach kannst du gern noch extra themes
     machen, mit so coolen 3d dingern"). Die Szene rechnet der Beamer (mainscreen/stoffe3d.js);
     --bg-img hier ist die ruhige Fassung fuer Hostseite, Handys und Rechner ohne WebGL. */
  { key: "W", name: "Tiefsee", hell: false, foto: true,
    fonts: FONT_BASE + 'unbounded_inter-578efb.css',
    vars: {
      "--font-display": "'Unbounded', sans-serif",
      "--font-body": "'Inter', sans-serif",
      "--font-logo": "'Unbounded', sans-serif",
      "--bg": "#021B24",
      "--bg-img": "radial-gradient(ellipse 60% 70% at 42% -12%, rgba(95,240,216,.26) 0%, transparent 70%), linear-gradient(180deg, #06414A 0%, #032833 45%, #01141D 100%)",
      "--bg-size": "auto",
      "--panel": "#06323C",
      "--panel-hi": "#0A4450",
      "--line": "#17606A",
      "--fg": "#E8FBF7",
      "--fg-rgb": "232,251,247",
      "--fg-strong": "#FFFFFF",
      "--muted": "#8FBDBE",
      "--pill-fg": "#C4EBE6",
      "--accent-line": "#5FF0D8",
      "--gold-rgb": "255,171,145",
      "--gold-deep": "#F0765A",
      "--gold-dark": "#8C2F1E",
      "--gold-pale": "#FFD9CC",
      "--ink": "#2A0B05"
    } },
  { key: "G", name: "Weltraum", hell: false, foto: true,
    fonts: FONT_BASE + 'antonio_libre-franklin-5da7ea.css',
    vars: {
      "--font-display": "'Antonio', sans-serif",
      "--font-body": "'Libre Franklin', sans-serif",
      "--font-logo": "'Antonio', sans-serif",
      "--bg": "#05070B",
      "--bg-img": "radial-gradient(circle at 104% 112%, #2C5B66 0%, #143038 24%, rgba(90,190,220,.22) 31%, transparent 33%), radial-gradient(1.5px 1.5px at 22% 31%, #DCE8FF, transparent), radial-gradient(1.5px 1.5px at 71% 18%, #FFE3C4, transparent), radial-gradient(1px 1px at 46% 64%, #DCE8FF, transparent), radial-gradient(1px 1px at 9% 78%, #DCE8FF, transparent)",
      "--bg-size": "auto",
      "--panel": "#12161D",
      "--panel-hi": "#1B212B",
      "--line": "#36404E",
      "--fg": "#F1F3EF",
      "--fg-rgb": "241,243,239",
      "--fg-strong": "#FFFFFF",
      "--muted": "#98A2AE",
      "--pill-fg": "#CDD4DA",
      "--accent-line": "#7FC4DC",
      "--gold-rgb": "226,250,102",
      "--gold-deep": "#B7D335",
      "--gold-dark": "#55660F",
      "--gold-pale": "#F3FFC0",
      "--ink": "#14180A"
    } },
  { key: "Y", name: "Zuckerladen", hell: true, foto: true,
    fonts: FONT_BASE + 'lilita-one_rubik-32e94c.css',
    vars: {
      "--font-display": "'Lilita One', cursive",
      "--font-body": "'Rubik', sans-serif",
      "--font-logo": "'Lilita One', cursive",
      "--bg": "#FFF0EA",
      "--bg-img": "repeating-linear-gradient(90deg, rgba(255,255,255,.7) 0 66px, transparent 66px 132px), linear-gradient(180deg, #FFEEE7 0%, #FACFD0 100%)",
      "--bg-size": "auto",
      "--panel": "#FFFFFF",
      "--panel-hi": "#FFE6E6",
      "--line": "#F2A9B8",
      "--fg": "#4A1230",
      "--fg-rgb": "74,18,48",
      "--fg-strong": "#360A22",
      "--muted": "#8A5A70",
      "--pill-fg": "#4A1230",
      "--accent-line": "#1FA98C",
      "--gold-rgb": "255,200,74",
      "--gold-deep": "#D81B60",
      "--gold-dark": "#8E0F3E",
      "--gold-pale": "#FFE3A3",
      "--ink": "#4A1230",
      "--accent-text": "#C2154F",
      "--accent-text-rgb": "194,21,79"
    } },
  { key: "Z", name: "Lava", hell: false, foto: true,
    fonts: FONT_BASE + 'bowlby-one_zilla-slab-6e7f4c.css',
    vars: {
      "--font-display": "'Bowlby One', sans-serif",
      "--font-body": "'Zilla Slab', serif",
      "--font-logo": "'Bowlby One', sans-serif",
      "--bg": "#0D0807",
      "--bg-img": "radial-gradient(ellipse 90% 42% at 50% 108%, rgba(255,98,20,.55) 0%, rgba(160,34,4,.28) 45%, transparent 72%), linear-gradient(180deg, #120B09 0%, #1C0E09 100%)",
      "--bg-size": "auto",
      "--panel": "#1D1512",
      "--panel-hi": "#2A1E19",
      "--line": "#4A352B",
      "--fg": "#FFF0E2",
      "--fg-rgb": "255,240,226",
      "--fg-strong": "#FFFFFF",
      "--muted": "#D6BFAE",
      "--pill-fg": "#E6CDB9",
      "--accent-line": "#FF6A1A",
      "--gold-rgb": "255,176,58",
      "--gold-deep": "#F0781A",
      "--gold-dark": "#7E3206",
      "--gold-pale": "#FFDFA6",
      "--ink": "#1C0A03"
    } },
  /* Orte (David 2026-12-23: "so wie dus vorhin gemacht hast mit sporthalle", "in dem stil", "10 stück"):
     am Beamer ein echter Raum, in dem das Spiel als Ding haengt (mainscreen/orte.js, tools/orte/).
     Hier die Farben fuer Hostseite, Handys und Rechner ohne WebGL. */
  { key: "T", name: "Bahnhof", hell: false, foto: true,
    fonts: FONT_BASE + 'inter_bebas-neue-015060.css',
    vars: {
      "--font-display": "'Bebas Neue', sans-serif",
      "--font-body": "'Inter', sans-serif",
      "--font-logo": "'Bebas Neue', sans-serif",
      "--bg": "#17120E",
      "--bg-img": "radial-gradient(ellipse 60% 55% at 50% 0%, rgba(255,190,110,.24) 0%, transparent 70%), linear-gradient(180deg, #241B14 0%, #120E0B 100%)",
      "--bg-size": "auto",
      "--panel": "#22302B",
      "--panel-hi": "#2D3E37",
      "--line": "#4B5F56",
      "--fg": "#F6EEDC",
      "--fg-rgb": "246,238,220",
      "--fg-strong": "#FFFFFF",
      "--muted": "#B7AC96",
      "--pill-fg": "#E3D9C2",
      "--accent-line": "#FFC53D",
      "--gold-rgb": "255,197,61",
      "--gold-deep": "#E09A1E",
      "--gold-dark": "#7C5208",
      "--gold-pale": "#FFE5A6",
      "--ink": "#1A1206"
    } },
  { key: "JM", name: "Jahrmarkt", hell: false, foto: true,
    fonts: FONT_BASE + 'rye_nosifer_alegreya-sans-d808cc.css',
    vars: {
      "--font-display": "'Rye', sans-serif", "--font-body": "'Alegreya Sans', sans-serif", "--font-logo": "'Rye', sans-serif",
      "--bg": "#120E26", "--bg-img": "radial-gradient(ellipse 70% 40% at 50% 104%, rgba(232,120,90,.38) 0%, transparent 70%), radial-gradient(1.5px 1.5px at 18% 22%, #FFF3D8, transparent), radial-gradient(1.5px 1.5px at 64% 12%, #FFF3D8, transparent), radial-gradient(1px 1px at 83% 34%, #FFF3D8, transparent), linear-gradient(180deg, #14102C 0%, #2A1838 100%)", "--bg-size": "auto",
      "--panel": "#2B1430", "--panel-hi": "#3A1B3C", "--line": "#6E3A46",
      "--fg": "#FFF1D2", "--fg-rgb": "255,241,210", "--fg-strong": "#FFFFFF",
      "--muted": "#D3B7B4", "--pill-fg": "#F0D9BE", "--accent-line": "#F0C14A",
      "--gold-rgb": "255,199,102", "--gold-deep": "#E09A2C", "--gold-dark": "#7A4708", "--gold-pale": "#FFE9B8", "--ink": "#2A0A0C"
    } },
  { key: "SM", name: "Supermarkt", hell: false, foto: true,
    fonts: FONT_BASE + 'anton_inter-42d6fe.css',
    vars: {
      "--font-display": "'Anton', sans-serif", "--font-body": "'Inter', sans-serif", "--font-logo": "'Anton', sans-serif",
      "--bg": "#0F1C1B", "--bg-img": "linear-gradient(180deg, rgba(222,244,255,.16) 0%, transparent 34%), linear-gradient(180deg, #14302C 0%, #0C1716 100%)", "--bg-size": "auto",
      "--panel": "#17302D", "--panel-hi": "#20403C", "--line": "#3F6660",
      "--fg": "#F2FAF7", "--fg-rgb": "242,250,247", "--fg-strong": "#FFFFFF",
      "--muted": "#A9C4BE", "--pill-fg": "#D3E6E1", "--accent-line": "#FF5A62",
      "--gold-rgb": "255,210,31", "--gold-deep": "#E0B000", "--gold-dark": "#6B5200", "--gold-pale": "#FFF0A8", "--ink": "#1C1A10"
    } },
  { key: "EL", name: "Elektroladen", hell: false, foto: true,
    fonts: FONT_BASE + 'unbounded_inter-578efb.css',
    vars: {
      "--font-display": "'Unbounded', sans-serif", "--font-body": "'Inter', sans-serif", "--font-logo": "'Unbounded', sans-serif",
      "--bg": "#0E0B12", "--bg-img": "radial-gradient(ellipse 50% 50% at 12% 8%, rgba(255,79,166,.26) 0%, transparent 70%), radial-gradient(ellipse 50% 50% at 88% 10%, rgba(63,230,255,.2) 0%, transparent 70%), linear-gradient(180deg, #17111C 0%, #0A080D 100%)", "--bg-size": "auto",
      "--panel": "#1C1720", "--panel-hi": "#28212E", "--line": "#4B3F55",
      "--fg": "#F4F0FA", "--fg-rgb": "244,240,250", "--fg-strong": "#FFFFFF",
      "--muted": "#B4AAC0", "--pill-fg": "#DCD3E6", "--accent-line": "#3FE6FF",
      "--gold-rgb": "255,192,106", "--gold-deep": "#E88F2C", "--gold-dark": "#6E3F08", "--gold-pale": "#FFE2B8", "--ink": "#1E1206"
    } },
  { key: "KO", name: "Konditorei", hell: true, foto: true,
    fonts: FONT_BASE + 'shrikhand_dm-sans-4f0c71.css',
    vars: {
      "--font-display": "'Shrikhand', sans-serif", "--font-body": "'DM Sans', sans-serif", "--font-logo": "'Shrikhand', sans-serif",
      "--bg": "#FBE3DE", "--bg-img": "repeating-linear-gradient(90deg, rgba(255,255,255,.55) 0 60px, transparent 60px 120px), linear-gradient(180deg, #FCEAE4 0%, #F3BFC2 100%)", "--bg-size": "auto",
      "--panel": "#FFF6EE", "--panel-hi": "#FBE0DC", "--line": "#DE93A2",
      "--fg": "#47200F", "--fg-rgb": "71,32,15", "--fg-strong": "#2F1207",
      "--muted": "#7C4B45", "--pill-fg": "#47200F", "--accent-line": "#2F8F78",
      "--gold-rgb": "222,96,122", "--gold-deep": "#B53754", "--gold-dark": "#7A1B34", "--gold-pale": "#FFD9DE", "--ink": "#FFFFFF",
      "--accent-text": "#A12442", "--accent-text-rgb": "161,36,66"
    } },
  { key: "MU", name: "Museumslager", hell: false, foto: true,
    fonts: FONT_BASE + 'unifrakturmaguntia_old-standard-tt_playfair-display-342c38.css',
    vars: {
      "--font-display": "'Playfair Display', serif", "--font-body": "'Old Standard TT', serif", "--font-logo": "'Playfair Display', serif",
      "--bg": "#15110D", "--bg-img": "radial-gradient(ellipse 50% 60% at 50% 0%, rgba(255,214,150,.24) 0%, transparent 72%), linear-gradient(180deg, #201912 0%, #100C09 100%)", "--bg-size": "auto",
      "--panel": "#2A1F15", "--panel-hi": "#38291B", "--line": "#6B5233",
      "--fg": "#F6EAD0", "--fg-rgb": "246,234,208", "--fg-strong": "#FFFFFF",
      "--muted": "#C2AE8C", "--pill-fg": "#E2D2B0", "--accent-line": "#D8B468",
      "--gold-rgb": "226,186,104", "--gold-deep": "#C08A34", "--gold-dark": "#6A4610", "--gold-pale": "#F8E2B0", "--ink": "#22180A"
    } },
  { key: "TH", name: "Turnhalle", hell: false, foto: true,
    fonts: FONT_BASE + 'oswald_inter-ab9425.css',
    vars: {
      "--font-display": "'Oswald', sans-serif", "--font-body": "'Inter', sans-serif", "--font-logo": "'Oswald', sans-serif",
      "--bg": "#16241D", "--bg-img": "linear-gradient(180deg, transparent 62%, rgba(214,160,98,.34) 62%, rgba(172,114,62,.26) 100%), linear-gradient(180deg, #22382D 0%, #14201A 100%)", "--bg-size": "auto",
      "--panel": "#22382E", "--panel-hi": "#2D4A3C", "--line": "#4C7060",
      "--fg": "#F6F3E6", "--fg-rgb": "246,243,230", "--fg-strong": "#FFFFFF",
      "--muted": "#B4C6BA", "--pill-fg": "#DDE6DC", "--accent-line": "#FFD23A",
      "--gold-rgb": "255,210,58", "--gold-deep": "#DDA81C", "--gold-dark": "#6A4E04", "--gold-pale": "#FFEFA8", "--ink": "#1C1D1F"
    } },
  { key: "WS", name: "Waschsalon", hell: false, foto: true,
    fonts: FONT_BASE + 'lilita-one_rubik-32e94c.css',
    vars: {
      "--font-display": "'Lilita One', sans-serif", "--font-body": "'Rubik', sans-serif", "--font-logo": "'Lilita One', sans-serif",
      "--bg": "#131A28", "--bg-img": "radial-gradient(ellipse 60% 40% at 20% 0%, rgba(255,95,180,.26) 0%, transparent 70%), radial-gradient(ellipse 60% 40% at 80% 0%, rgba(79,232,240,.22) 0%, transparent 70%), linear-gradient(180deg, #1A2436 0%, #0F1520 100%)", "--bg-size": "auto",
      "--panel": "#1C2A3C", "--panel-hi": "#26384E", "--line": "#48698A",
      "--fg": "#F2F8FC", "--fg-rgb": "242,248,252", "--fg-strong": "#FFFFFF",
      "--muted": "#A8BED0", "--pill-fg": "#D4E2EC", "--accent-line": "#4FE8F0",
      "--gold-rgb": "255,143,192", "--gold-deep": "#E05C96", "--gold-dark": "#7A1A46", "--gold-pale": "#FFD3E6", "--ink": "#2C0A18"
    } },
  { key: "HB", name: "Hallenbad", hell: false, foto: true,
    fonts: FONT_BASE + 'cormorant-garamond_jost-844d88.css',
    vars: {
      "--font-display": "'Jost', sans-serif", "--font-body": "'Jost', sans-serif", "--font-logo": "'Jost', sans-serif",
      "--bg": "#0A2A44", "--bg-img": "repeating-linear-gradient(90deg, rgba(255,255,255,.05) 0 2px, transparent 2px 64px), repeating-linear-gradient(0deg, rgba(255,255,255,.05) 0 2px, transparent 2px 64px), linear-gradient(180deg, #0E3A5C 0%, #0B5A74 100%)", "--bg-size": "auto",
      "--panel": "#0F3A5C", "--panel-hi": "#164C74", "--line": "#3E86AE",
      "--fg": "#F2FAFE", "--fg-rgb": "242,250,254", "--fg-strong": "#FFFFFF",
      "--muted": "#B2D0E0", "--pill-fg": "#D8EAF4", "--accent-line": "#7FE3F2",
      "--gold-rgb": "255,216,74", "--gold-deep": "#E6B010", "--gold-dark": "#6A5000", "--gold-pale": "#FFF0AE", "--ink": "#12283C"
    } },
  { key: "GH", name: "Gewächshaus", hell: false, foto: true,
    fonts: FONT_BASE + 'bowlby-one_zilla-slab-6e7f4c.css',
    vars: {
      "--font-display": "'Zilla Slab', serif", "--font-body": "'Zilla Slab', serif", "--font-logo": "'Zilla Slab', serif",
      "--bg": "#12251B", "--bg-img": "radial-gradient(ellipse 70% 60% at 50% 0%, rgba(226,246,200,.24) 0%, transparent 72%), linear-gradient(180deg, #1D3A2A 0%, #0F1E16 100%)", "--bg-size": "auto",
      "--panel": "#1D3A2B", "--panel-hi": "#284C39", "--line": "#4F7C5E",
      "--fg": "#F6F4E2", "--fg-rgb": "246,244,226", "--fg-strong": "#FFFFFF",
      "--muted": "#B6CBB2", "--pill-fg": "#DDE8D2", "--accent-line": "#E09A64",
      "--gold-rgb": "255,224,138", "--gold-deep": "#D9A23C", "--gold-dark": "#6A4A0C", "--gold-pale": "#FFF0C0", "--ink": "#241206"
    } },
];

/* ── Logo je Richtung ─────────────────────────────────────────────────────

   Die Wortmarke aus dem Menue-Entwurf (designs/s/<K>-Menu.html), verkleinert
   auf das, was ein Logo braucht. Angelegt auf 640 px Breite; themeLogoHtml
   rechnet jede px-Angabe in cqw um, so passt dasselbe Markup oben ins Menue
   (400 px) wie auf den Wartebildschirm am Beamer (60vw).

   Bewusst HTML statt Canvas: der Mainscreen spiegelt per cloneNode, und ein
   geklontes <canvas> kommt leer an (siehe renderIryoHubLogo in core.js).
   Ohne Richtung bleibt das gezeichnete Blau-Gold-Schild. */

/** @type {Object<string,string>} */
const DESIGN_LOGOS = {
  A: `<div style="display:flex;justify-content:center"><div style="border-radius:26px;padding:14px;background:radial-gradient(circle,#FFF3C4 0px,#FFD45A 2.6px,rgba(255,201,60,.35) 4px,rgba(255,201,60,0) 6.5px) 0 0/20px 20px,#2A2108;box-shadow:0 0 40px rgba(255,201,60,.25)"><div style="border-radius:18px;background:linear-gradient(180deg,#121540 0%,#0A0C26 100%);box-shadow:inset 0 0 0 1px rgba(255,201,60,.35);display:flex;flex-direction:column;align-items:center;padding:16px 64px 14px"><span style="font-family:'Bebas Neue',sans-serif;font-size:132px;line-height:.86;letter-spacing:10px;padding-left:10px;background:linear-gradient(180deg,#FFF6D0 0%,#FFD45A 38%,#E0A100 62%,#FFE48A 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 4px 0 #6E4A00)">IRYO</span><span style="font-family:'Bebas Neue',sans-serif;font-size:30px;letter-spacing:18px;padding-left:18px;color:#F4F1E8">GAMESHOW</span></div></div></div>`,
  B: `<div style="display:flex;flex-direction:column;align-items:center;gap:22px;padding:18px 0"><span style="font-family:'Press Start 2P',monospace;font-size:104px;line-height:1;color:#FFE14D;text-shadow:8px 8px 0 #8A7400">IRYO</span><span style="font-family:'Press Start 2P',monospace;font-size:24px;letter-spacing:4px;color:#45F0FF">GAMESHOW · 1P READY</span></div>`,
  C: `<div style="display:flex;justify-content:center;align-items:center;padding:10px 0"><span style="font-family:'Archivo Black',sans-serif;font-size:150px;line-height:.8;letter-spacing:-5px;color:#121212">IRYO</span><span style="width:160px;height:160px;margin-left:-26px;margin-top:-70px;background:#FFA3D1;clip-path:polygon(50% 0,61% 32%,98% 20%,72% 50%,98% 80%,61% 68%,50% 100%,39% 68%,2% 80%,28% 50%,2% 20%,39% 32%);display:flex;align-items:center;justify-content:center"><span style="font-family:'Archivo Black',sans-serif;font-size:28px;line-height:1;text-align:center;color:#121212;transform:rotate(-12deg)">GAME<br>SHOW!</span></span></div>`,
  D: `<div style="display:flex;flex-direction:column;align-items:center;font-family:'Big Shoulders Display',sans-serif;font-weight:900;font-size:136px;line-height:.82;text-transform:uppercase;color:#F2F2F2"><span>Iryo</span><span>Game<span style="color:#FF5B1F">Show</span></span><span style="margin-top:14px;font-family:'Instrument Sans',sans-serif;font-weight:500;font-size:18px;line-height:1;letter-spacing:6px;text-transform:uppercase;color:#9A9A9A">Live aus dem Keller</span></div>`,
  E: `<div style="position:relative;height:300px"><div style="position:absolute;left:110px;top:0;width:420px;height:210px;box-sizing:border-box;border:26px solid #F2B33D;border-bottom:0;border-radius:210px 210px 0 0"></div><div style="position:absolute;left:136px;top:26px;width:368px;height:184px;box-sizing:border-box;border:26px solid #E8622C;border-bottom:0;border-radius:184px 184px 0 0"></div><div style="position:absolute;left:162px;top:52px;width:316px;height:158px;box-sizing:border-box;border:26px solid #8C3A1A;border-bottom:0;border-radius:158px 158px 0 0"></div><div style="position:absolute;left:0;right:0;top:96px;text-align:center;font-family:'Shrikhand',serif;font-size:136px;line-height:1;color:#F6E7CB;text-shadow:6px 6px 0 #E8622C,12px 12px 0 #8C3A1A">Iryo</div><div style="position:absolute;left:0;right:0;top:256px;text-align:center;font-family:'DM Sans',sans-serif;font-weight:700;font-size:22px;letter-spacing:12px;color:#F2B33D">GAMESHOW</div></div>`,
  F: `<div style="display:flex;justify-content:center;padding:14px 0 20px"><div style="background:#FFE600;border:5px solid #111111;box-shadow:10px 10px 0 #111111;padding:6px 30px 10px;transform:rotate(-2deg)"><span style="font-family:'Bangers',cursive;text-transform:uppercase;letter-spacing:2px;font-size:74px;line-height:1;white-space:nowrap;color:#E8453C;-webkit-text-stroke:3px #111111;text-shadow:6px 6px 0 #111111">Iryo! Gameshow</span></div></div>`,
  H: `<div style="display:flex;flex-direction:column;align-items:center;gap:18px;font-family:'Bricolage Grotesque',sans-serif;color:#141414"><div style="position:relative;width:340px;height:300px"><span style="position:absolute;left:0;top:0;width:200px;height:200px;border-radius:50%;background:#F2C230"></span><span style="position:absolute;right:0;top:60px;width:160px;height:160px;background:#1F4FA3"></span><span style="position:absolute;left:80px;bottom:0;width:184px;height:92px;border-radius:92px 92px 0 0;background:#D7372B"></span><span style="position:absolute;left:0;bottom:96px;font-weight:800;font-size:112px;line-height:.85;letter-spacing:-4px;mix-blend-mode:multiply">iryo</span></div><span style="font-weight:800;font-size:30px;letter-spacing:10px;padding-left:10px">GAMESHOW</span></div>`,
  I: `<div style="display:flex;justify-content:center"><div style="width:560px;height:230px;box-sizing:border-box;border:2px solid rgba(201,165,76,.55);border-radius:280px/115px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px"><span style="font-family:'Cormorant Garamond',serif;font-style:italic;font-weight:600;font-size:124px;line-height:1;color:#F4EEDF">Iryo</span><span style="font-family:'Jost',sans-serif;font-size:18px;letter-spacing:6px;padding-left:6px;color:#C9A54C;text-transform:uppercase">Gameshow · Salon de jeu</span></div></div>`,
  J: `<div style="display:flex;flex-direction:column;align-items:center;padding:16px 0"><span style="font-family:'Permanent Marker',cursive;font-size:132px;line-height:1.05;color:#EDEDE6;transform:rotate(-6deg)">IRYO</span><svg viewBox="0 0 300 20" preserveAspectRatio="none" style="width:300px;height:20px;margin-top:-6px"><path d="M4 12 Q40 2 80 11 T160 10 T240 12 T296 8" fill="none" stroke="#F4E58A" stroke-width="5" stroke-linecap="round"/></svg><span style="font-family:'Patrick Hand',cursive;font-size:38px;line-height:1.2;color:#F2A7B5">~ Gameshow ~</span></div>`,
  K: `<div style="display:flex;justify-content:center;padding:20px 0"><div style="padding:0 40px 22px;border:4px solid #FF4FA3;border-radius:40px;box-shadow:0 0 14px #FF4FA3,inset 0 0 14px rgba(255,79,163,.4);text-align:center"><div style="font-family:'Yellowtail',cursive;font-size:150px;line-height:1.1;color:#FFF8F0;text-shadow:0 0 6px #FF4FA3,0 0 16px #FF4FA3,0 0 34px #FF4FA3">Iryo</div><div style="font-family:'Sora',sans-serif;font-weight:700;font-size:20px;letter-spacing:12px;padding-left:12px;color:#FFF8F0;text-shadow:0 0 6px #45F0FF,0 0 16px #45F0FF,0 0 34px #45F0FF">GAMESHOW · OPEN</div></div></div>`,
  L: `<div style="display:flex;flex-direction:column;align-items:stretch;color:#1A1712;padding:0 4px"><span style="font-family:'UnifrakturMaguntia',serif;font-size:74px;line-height:1.05;text-align:center;white-space:nowrap">The Iryo Gameshow</span><span style="margin-top:6px;border-top:1px solid #1A1712;border-bottom:4px double #1A1712;display:flex;justify-content:space-between;padding:4px 2px;font-family:'Old Standard TT',serif;font-size:14px;letter-spacing:1.5px"><span>VOL. VIII · NO. 8</span><span>LATE EDITION</span><span>EINTRITT FREI</span></span></div>`,
  M: `<div style="position:relative;height:280px"><div style="position:absolute;left:40px;top:70px;width:560px;height:140px;border-radius:50%;border:1px dashed rgba(255,255,255,.3)"></div><div style="position:absolute;left:198px;top:18px;width:244px;height:244px;box-sizing:border-box;border-radius:50%;background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.35),rgba(183,166,255,.25) 40%,rgba(143,182,255,.08) 70%);border:1px solid rgba(255,255,255,.3);box-shadow:0 0 80px rgba(183,166,255,.45);display:flex;flex-direction:column;align-items:center;justify-content:center"><span style="font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:74px;line-height:1.05;background:linear-gradient(90deg,#FF9FCB,#B7A6FF,#8FB6FF);-webkit-background-clip:text;background-clip:text;color:transparent">iryo</span><span style="font-family:'Plus Jakarta Sans',sans-serif;font-weight:700;font-size:15px;letter-spacing:6px;padding-left:6px;color:#BFC5E6">GAMESHOW</span></div><span style="position:absolute;left:66px;top:150px;width:22px;height:22px;border-radius:50%;background:#FF9FCB;box-shadow:0 0 18px #FF9FCB"></span><span style="position:absolute;left:560px;top:96px;width:14px;height:14px;border-radius:50%;background:#8FB6FF;box-shadow:0 0 14px #8FB6FF"></span></div>`,
  N: `<div style="display:flex;flex-direction:column;align-items:center;color:#163936"><span style="display:flex;align-items:baseline;gap:14px"><span style="font-family:'Fraunces',serif;font-weight:900;font-size:124px;line-height:1">Iryo</span><span style="font-family:'Karla',sans-serif;font-weight:700;font-size:38px;color:#F06A4E">Gameshow</span></span><svg viewBox="0 0 1280 80" preserveAspectRatio="none" style="width:600px;height:40px"><path d="M0 10 Q640 70 1280 10" stroke="#163936" stroke-width="6" fill="none"/></svg></div>`,
  O: `<div style="position:relative;margin:14px 0 0;border:2px solid #2E7D4A;padding:34px 28px 18px;color:#B8FFCD;text-shadow:0 0 8px rgba(124,255,160,.45)"><span style="position:absolute;left:18px;top:-13px;background:#05140B;padding:0 8px;font-family:'IBM Plex Mono',monospace;font-size:16px;font-weight:600;line-height:1.4;color:#7CFFA0">┤ IRYO GAMESHOW ├</span><div style="font-family:'VT323',monospace;font-size:190px;line-height:.8;letter-spacing:14px;text-align:center;color:#B8FFCD;text-shadow:0 0 10px rgba(124,255,160,.6),0 0 30px rgba(124,255,160,.3)">IRYO</div><div style="margin-top:12px;font-family:'VT323',monospace;font-size:30px;line-height:1;color:#7CFFA0">&gt; gameshow starten_</div></div>`,
  P: `<div style="position:relative;display:flex;flex-direction:column;align-items:center;padding:10px 0"><span style="position:absolute;left:56px;top:-4px;width:100px;height:100px;border-radius:50%;background:#FFD23F;border:5px solid #141414"></span><span style="position:absolute;right:96px;top:30px;width:0;height:0;border-left:44px solid transparent;border-right:44px solid transparent;border-bottom:76px solid #3FD0C9"></span><span style="position:relative;font-family:'Lilita One',sans-serif;font-size:150px;line-height:1;color:#141414;text-shadow:8px 8px 0 #FF6FA8">IRYO</span><span style="position:relative;display:flex;align-items:center;justify-content:center;gap:18px;width:440px"><svg viewBox="0 0 200 34" style="width:150px;height:26px"><path d="M0 26 L10 8 L20 26 L30 8 L40 26 L50 8 L60 26 L70 8 L80 26 L90 8 L100 26 L110 8 L120 26 L130 8 L140 26 L150 8 L160 26 L170 8 L180 26 L190 8 L200 26" fill="none" stroke="#FF6FA8" stroke-width="7" stroke-linejoin="round"/></svg><span style="font-family:'Lilita One',sans-serif;font-size:50px;line-height:1;color:#7B5CFF">Gameshow</span></span></div>`,
  Q: `<div style="display:flex;flex-direction:column;align-items:center;gap:8px"><span style="font-family:'Familjen Grotesk',sans-serif;font-weight:700;font-size:17px;letter-spacing:6px;padding-left:6px;color:#3255A4">IRYO GAMESHOW PRÄSENTIERT</span><span style="display:inline-grid"><span style="grid-area:1/1;transform:translate(7px,5px);font-family:'Bowlby One',sans-serif;font-size:150px;line-height:.92;color:#FF48B0;mix-blend-mode:multiply;white-space:nowrap">IRYO</span><span style="grid-area:1/1;font-family:'Bowlby One',sans-serif;font-size:150px;line-height:.92;color:#3255A4;mix-blend-mode:multiply;white-space:nowrap">IRYO</span></span><span style="font-family:'Familjen Grotesk',sans-serif;font-weight:700;font-size:17px;letter-spacing:6px;padding-left:6px;color:#FF48B0">AUSGABE 8 · IM KELLER</span></div>`,
  R: `<div style="display:flex;justify-content:center;align-items:center;gap:30px"><span style="position:relative;flex:none;width:200px;height:200px;border-radius:50%;background:repeating-radial-gradient(circle,#0A0A0A 0px,#0A0A0A 2px,#1B1B1B 2px,#1B1B1B 3px);box-shadow:0 14px 34px rgba(0,0,0,.6)"><span style="position:absolute;left:65px;top:65px;width:70px;height:70px;border-radius:50%;background:#F2A900;display:flex;align-items:center;justify-content:center"><span style="width:10px;height:10px;border-radius:50%;background:#111111"></span></span></span><span style="display:flex;flex-direction:column"><span style="font-family:'Antonio',sans-serif;font-weight:700;font-size:170px;line-height:.82;letter-spacing:-2px;text-transform:uppercase;color:#F4F1EA">Iryo</span><span style="margin-top:10px;font-family:'Antonio',sans-serif;font-weight:600;font-size:24px;letter-spacing:7px;color:#F2A900">GAMESHOW RECORDS</span></span></div>`,
  U: `<div style="display:flex;justify-content:center;padding:6px 0"><div style="position:relative;padding:40px 56px 44px;background:linear-gradient(180deg,#1C1026 0%,#0B0712 100%);border:7px solid #4A2A12;border-radius:18px;box-shadow:0 0 70px rgba(255,122,24,.22),inset 0 0 60px rgba(0,0,0,.85)"><span style="position:absolute;left:16px;right:16px;top:12px;height:16px;background:radial-gradient(circle at 8px 8px,#FFE2B8 0px,#FF7A18 4px,rgba(255,122,24,.25) 7px,rgba(255,122,24,0) 11px) 0 0/32px 16px"></span><span style="position:absolute;left:16px;right:16px;bottom:12px;height:16px;background:radial-gradient(circle at 8px 8px,#FFE2B8 0px,#FF7A18 4px,rgba(255,122,24,.25) 7px,rgba(255,122,24,0) 11px) 0 0/32px 16px"></span><span style="display:block;text-align:center;font-family:'Nosifer',cursive;font-size:104px;line-height:1.25;color:#FF7A18;text-shadow:0 0 30px rgba(255,122,24,.55),0 6px 0 #5A2400">IRYO</span><span style="display:block;margin-top:10px;text-align:center;font-family:'Rye',serif;font-size:30px;letter-spacing:9px;padding-left:9px;color:#F3E7CF;text-shadow:0 0 18px rgba(124,255,61,.45)">GEISTERBAHN</span></div></div>`,
  V: `<div style="display:flex;justify-content:center;padding:8px 0"><div style="padding:34px 60px 30px;background:linear-gradient(180deg,#3A1A78 0%,#1A0840 100%);border:6px solid #F5B83D;border-radius:40px 40px 90px 90px;box-shadow:0 0 0 6px #4A1A80,0 0 70px rgba(196,107,255,.35),inset 0 0 50px rgba(0,0,0,.6);text-align:center"><span style="display:block;font-family:'Luckiest Guy',cursive;font-size:120px;line-height:1;color:#FFC83B;text-shadow:0 6px 0 #7B35C2,0 12px 0 #4A1A80,0 0 40px rgba(255,200,59,.45)">IRYO</span><span style="display:block;margin-top:8px;font-family:'Nunito',sans-serif;font-weight:900;font-size:26px;letter-spacing:10px;padding-left:10px;color:#FFF6E0">DRACHENWELT</span><span style="display:flex;justify-content:center;gap:14px;margin-top:14px"><span style="width:20px;height:20px;background:#FF3B5C;clip-path:polygon(20% 35%,38% 10%,62% 10%,80% 35%,50% 95%)"></span><span style="width:20px;height:20px;background:#3BE07A;clip-path:polygon(20% 35%,38% 10%,62% 10%,80% 35%,50% 95%)"></span><span style="width:20px;height:20px;background:#3B9BFF;clip-path:polygon(20% 35%,38% 10%,62% 10%,80% 35%,50% 95%)"></span><span style="width:20px;height:20px;background:#FFC83B;clip-path:polygon(20% 35%,38% 10%,62% 10%,80% 35%,50% 95%)"></span><span style="width:20px;height:20px;background:#C46BFF;clip-path:polygon(20% 35%,38% 10%,62% 10%,80% 35%,50% 95%)"></span></span></div></div>`,
  JM: `<div style="display:flex;justify-content:center;padding:14px 0"><div style="padding:16px 54px 20px;background:#9A1E26;border-radius:18px;box-shadow:inset 0 0 0 7px #D8A444,0 14px 30px rgba(0,0,0,.4);text-align:center"><span style="display:block;font-family:'Rye',sans-serif;font-size:120px;line-height:1.1;letter-spacing:4px;color:#FFEEC4">IRYO</span><span style="display:block;font-family:'Rye',sans-serif;font-size:25px;line-height:1.2;letter-spacing:7px;padding-left:7px;color:#FFEEC4">GAMESHOW</span></div></div>`,
  SM: `<div style="display:flex;justify-content:center;padding:14px 0"><div style="padding:16px 54px 20px;background:#D8242F;border-radius:18px;box-shadow:inset 0 0 0 7px #FFD21F,0 14px 30px rgba(0,0,0,.4);text-align:center"><span style="display:block;font-family:'Anton',sans-serif;font-size:120px;line-height:1.1;letter-spacing:4px;color:#FFFFFF">IRYO</span><span style="display:block;font-family:'Anton',sans-serif;font-size:25px;line-height:1.2;letter-spacing:7px;padding-left:7px;color:#FFFFFF">GAMESHOW</span></div></div>`,
  EL: `<div style="display:flex;justify-content:center;padding:14px 0"><div style="padding:16px 54px 20px;background:#1A1C28;border-radius:18px;box-shadow:inset 0 0 0 7px #FF4FA6,0 14px 30px rgba(0,0,0,.4);text-align:center"><span style="display:block;font-family:'Unbounded',sans-serif;font-size:120px;line-height:1.1;letter-spacing:4px;color:#AEF4FF">IRYO</span><span style="display:block;font-family:'Unbounded',sans-serif;font-size:25px;line-height:1.2;letter-spacing:7px;padding-left:7px;color:#AEF4FF">GAMESHOW</span></div></div>`,
  KO: `<div style="display:flex;justify-content:center;padding:14px 0"><div style="padding:16px 54px 20px;background:#E88FA0;border-radius:18px;box-shadow:inset 0 0 0 7px #FFF6EE,0 14px 30px rgba(0,0,0,.4);text-align:center"><span style="display:block;font-family:'Shrikhand',sans-serif;font-size:120px;line-height:1.1;letter-spacing:4px;color:#6E3B28">IRYO</span><span style="display:block;font-family:'Shrikhand',sans-serif;font-size:25px;line-height:1.2;letter-spacing:7px;padding-left:7px;color:#6E3B28">GAMESHOW</span></div></div>`,
  MU: `<div style="display:flex;justify-content:center;padding:14px 0"><div style="padding:16px 54px 20px;background:#4E3019;border-radius:18px;box-shadow:inset 0 0 0 7px #C79C4C,0 14px 30px rgba(0,0,0,.4);text-align:center"><span style="display:block;font-family:'Playfair Display',sans-serif;font-size:120px;line-height:1.1;letter-spacing:4px;color:#F6EAD0">IRYO</span><span style="display:block;font-family:'Playfair Display',sans-serif;font-size:25px;line-height:1.2;letter-spacing:7px;padding-left:7px;color:#F6EAD0">GAMESHOW</span></div></div>`,
  TH: `<div style="display:flex;justify-content:center;padding:14px 0"><div style="padding:16px 54px 20px;background:#2D5A48;border-radius:18px;box-shadow:inset 0 0 0 7px #FFD23A,0 14px 30px rgba(0,0,0,.4);text-align:center"><span style="display:block;font-family:'Oswald',sans-serif;font-size:120px;line-height:1.1;letter-spacing:4px;color:#FBF6E6">IRYO</span><span style="display:block;font-family:'Oswald',sans-serif;font-size:25px;line-height:1.2;letter-spacing:7px;padding-left:7px;color:#FBF6E6">GAMESHOW</span></div></div>`,
  WS: `<div style="display:flex;justify-content:center;padding:14px 0"><div style="padding:16px 54px 20px;background:#1F6F74;border-radius:18px;box-shadow:inset 0 0 0 7px #F2F0E8,0 14px 30px rgba(0,0,0,.4);text-align:center"><span style="display:block;font-family:'Lilita One',sans-serif;font-size:120px;line-height:1.1;letter-spacing:4px;color:#FFFFFF">IRYO</span><span style="display:block;font-family:'Lilita One',sans-serif;font-size:25px;line-height:1.2;letter-spacing:7px;padding-left:7px;color:#FFFFFF">GAMESHOW</span></div></div>`,
  HB: `<div style="display:flex;justify-content:center;padding:14px 0"><div style="padding:16px 54px 20px;background:#1F5C9C;border-radius:18px;box-shadow:inset 0 0 0 7px #FFFFFF,0 14px 30px rgba(0,0,0,.4);text-align:center"><span style="display:block;font-family:'Jost',sans-serif;font-size:120px;line-height:1.1;letter-spacing:4px;color:#FFFFFF">IRYO</span><span style="display:block;font-family:'Jost',sans-serif;font-size:25px;line-height:1.2;letter-spacing:7px;padding-left:7px;color:#FFFFFF">GAMESHOW</span></div></div>`,
  GH: `<div style="display:flex;justify-content:center;padding:14px 0"><div style="padding:16px 54px 20px;background:#2F5A44;border-radius:18px;box-shadow:inset 0 0 0 7px #C47A4A,0 14px 30px rgba(0,0,0,.4);text-align:center"><span style="display:block;font-family:'Zilla Slab',sans-serif;font-size:120px;line-height:1.1;letter-spacing:4px;color:#FBF6E2">IRYO</span><span style="display:block;font-family:'Zilla Slab',sans-serif;font-size:25px;line-height:1.2;letter-spacing:7px;padding-left:7px;color:#FBF6E2">GAMESHOW</span></div></div>`,
  T: `<div style="display:flex;justify-content:center;padding:14px 0"><div style="padding:18px;background:#2C3E37;border-radius:16px;box-shadow:inset 0 0 0 5px #4B5F56,0 16px 34px rgba(0,0,0,.5)"><div style="display:flex;gap:7px">${'IRYO'.split('').map(b => `<span style="width:92px;height:140px;border-radius:7px;background:linear-gradient(180deg,#2E2F31 0 49%,#0C0C0D 49% 51%,#242527 51%);font-family:'Bebas Neue',sans-serif;font-size:142px;line-height:150px;text-align:center;color:#F3EEDF">${b}</span>`).join('')}</div><span style="display:block;margin-top:12px;text-align:center;font-family:'Bebas Neue',sans-serif;font-size:40px;line-height:1;letter-spacing:15px;padding-left:15px;color:#FFC53D">GAMESHOW</span></div></div>`,
  W: `<div style="display:flex;flex-direction:column;align-items:center;padding:14px 0"><span style="position:relative;display:inline-block;font-family:'Unbounded',sans-serif;font-weight:800;font-size:128px;line-height:1;letter-spacing:-4px;color:#E8FBF7;text-shadow:0 0 34px rgba(95,240,216,.55)">IRYO</span><svg viewBox="0 0 420 34" style="width:420px;height:34px;margin-top:10px" fill="none" stroke="#5FF0D8" stroke-width="5" stroke-linecap="round"><path d="M5 17 q17 -22 34 0 t34 0 t34 0 t34 0 t34 0 t34 0 t34 0 t34 0 t34 0 t34 0 t34 0 t34 0"/></svg><span style="margin-top:12px;font-family:'Unbounded',sans-serif;font-weight:500;font-size:24px;letter-spacing:12px;padding-left:12px;color:#FFAB91">GAMESHOW</span></div>`,
  G: `<div style="display:flex;justify-content:center;padding:10px 0"><div style="position:relative;width:520px;height:270px"><span style="position:absolute;left:135px;top:10px;width:250px;height:250px;border-radius:50%;background:radial-gradient(circle at 32% 28%,#9FD0D2 0%,#3E7F8C 38%,#12313C 72%,#071016 100%)"></span><span style="position:absolute;left:0;top:96px;width:520px;height:78px;box-sizing:border-box;border:9px solid #D9CDB6;border-radius:50%;transform:rotate(-12deg);clip-path:polygon(0 46%,100% 46%,100% 100%,0 100%)"></span><span style="position:absolute;left:0;right:0;top:46px;text-align:center;font-family:'Antonio',sans-serif;font-weight:700;font-size:138px;line-height:1;letter-spacing:14px;padding-left:14px;color:#FFFFFF;text-shadow:0 4px 22px rgba(5,7,11,.8)">IRYO</span><span style="position:absolute;left:0;right:0;top:206px;text-align:center;font-family:'Antonio',sans-serif;font-weight:700;font-size:26px;letter-spacing:16px;padding-left:16px;color:#E2FA66;text-shadow:0 2px 10px #05070B">GAMESHOW</span></div></div>`,
  Y: `<div style="display:flex;justify-content:center;padding:12px 0"><div style="position:relative;padding:26px 58px 30px;border-radius:90px;background:linear-gradient(180deg,#FF7FA6 0%,#E0286A 100%);box-shadow:0 14px 0 #A5104A,0 26px 34px rgba(142,15,62,.3),inset 0 8px 0 rgba(255,255,255,.45);text-align:center"><span style="display:block;font-family:'Lilita One',cursive;font-size:132px;line-height:1;letter-spacing:4px;color:#FFFFFF;text-shadow:0 7px 0 #A5104A">IRYO</span><span style="display:block;margin-top:4px;font-family:'Lilita One',cursive;font-size:32px;letter-spacing:9px;padding-left:9px;color:#FFE3A3">GAMESHOW</span></div></div>`,
  Z: `<div style="display:flex;flex-direction:column;align-items:center;padding:12px 0"><span style="font-family:'Bowlby One',sans-serif;font-size:136px;line-height:1;background:linear-gradient(180deg,#5A4A42 0%,#2B211C 46%,#FF6A1A 72%,#FFD36A 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 20px rgba(255,98,20,.65))">IRYO</span><span style="margin-top:8px;font-family:'Bowlby One',sans-serif;font-size:27px;letter-spacing:10px;padding-left:10px;color:#FFB03A">GAMESHOW</span></div>`,
  S: `<div style="position:relative;display:flex;flex-direction:column;align-items:center;gap:14px;padding:10px 0"><span style="position:absolute;left:200px;top:-10px;width:240px;height:240px;border-radius:50%;background:repeating-conic-gradient(from 0deg,#D9B66B 0deg 2deg,transparent 2deg 15deg);-webkit-mask:radial-gradient(circle,transparent 70px,#000 71px,#000 118px,transparent 119px);mask:radial-gradient(circle,transparent 70px,#000 71px,#000 118px,transparent 119px);opacity:.16"></span><span style="position:relative;display:inline-flex;align-items:center;gap:10px"><span style="width:9px;height:9px;background:#D9B66B;transform:rotate(45deg)"></span><span style="width:60px;height:5px;border-top:1px solid #D9B66B;border-bottom:1px solid #D9B66B"></span><span style="width:9px;height:9px;background:#D9B66B;transform:rotate(45deg)"></span></span><span style="position:relative;font-family:'Poiret One',sans-serif;font-size:120px;line-height:1;background:linear-gradient(180deg,#FBEBC0 0%,#E3C47F 40%,#9C7A3A 52%,#E9CF8F 70%,#FBEBC0 100%);-webkit-background-clip:text;background-clip:text;color:transparent;letter-spacing:20px;padding-left:20px">IRYO</span><span style="position:relative;font-family:'Josefin Sans',sans-serif;font-weight:600;font-size:18px;letter-spacing:6px;padding-left:6px;text-transform:uppercase;color:#EFE6D2">Gameshow</span></div>`
};

/** Logo der Richtung als HTML in der gewuenschten Breite, '' ohne Richtung.
 *  @param {string} key
 *  @param {string} breite  CSS-Breite, z. B. 'min(400px,88vw)' */
function themeLogoHtml(key, breite) {
  const src = DESIGN_LOGOS[key];
  if (!src) return '';
  /* 640 px Entwurfsbreite = 100cqw der Logo-Box. */
  const skaliert = src.replace(/(-?\d*\.?\d+)px/g, (_, n) => (parseFloat(n) / 6.4).toFixed(3) + 'cqw');
  return `<div class="theme-logo" style="width:${breite};container-type:inline-size;margin:0 auto;text-align:left">${skaliert}</div>`;
}

const THEME_STORE_KEY = 'designTheme';

/** Gewaehlte Richtung, '' fuer das Studio-Blau. */
function themeKey() {
  try { return localStorage.getItem(THEME_STORE_KEY) || ''; } catch { return ''; }
}

/** @param {string} key
 *  @returns {DesignTheme|null} */
function themeByKey(key) {
  return DESIGN_THEMES.find(t => t.key === key) || null;
}

/* Alle Variablen, die irgendeine Richtung setzt. Beim Wechsel wird erst
   alles davon entfernt - sonst bliebe aus der vorigen Richtung stehen, was
   die neue nicht ueberschreibt. */
const THEME_VAR_NAMES = [...new Set(DESIGN_THEMES.flatMap(t => Object.keys(t.vars)))];

/** Richtung auf ein Dokument anwenden: dieses Fenster oder den Mainscreen.
 *  @param {Document} doc
 *  @param {string} key */
function applyThemeToDoc(doc, key) {
  const root = doc.documentElement;
  THEME_VAR_NAMES.forEach(n => root.style.removeProperty(n));
  const t = themeByKey(key);
  if (t) {
    Object.entries(t.vars).forEach(([n, v]) => root.style.setProperty(n, v));
    root.setAttribute('data-theme', t.key);
    root.style.colorScheme = t.hell ? 'light' : 'dark';
    if (t.hell) root.setAttribute('data-theme-hell', ''); else root.removeAttribute('data-theme-hell');
  } else {
    root.removeAttribute('data-theme');
    root.removeAttribute('data-theme-hell');
    root.style.removeProperty('color-scheme');
  }
  /* Eigener <link> neben dem festen aus index.html: der feste bleibt fuer
     das Studio-Blau und die Logos stehen, dieser kommt fuer die Richtung
     dazu. Ohne Richtung wird er entfernt. */
  const alt = doc.getElementById('theme-fonts');
  if (alt) alt.remove();
  if (t) {
    const l = doc.createElement('link');
    l.id = 'theme-fonts';
    l.rel = 'stylesheet';
    l.href = t.fonts;
    doc.head.appendChild(l);
  }
}

/** Richtung waehlen, merken und ueberall anwenden.
 *  @param {string} key */
function applyTheme(key) {
  try {
    if (key) localStorage.setItem(THEME_STORE_KEY, key);
    else localStorage.removeItem(THEME_STORE_KEY);
  } catch {}
  // In der Einrichtung einer Show gilt deren Welt, die Richtung kommt erst mit dem Spiel (js/spielwelt.js).
  if (typeof weltHostShow === 'undefined' || !weltHostShow) applyThemeToDoc(document, key);
  /* Der Mainscreen ist ein eigenes Dokument: der Spiegel traegt nur den
     <body> herueber, nicht die Variablen am <html>. */
  if (typeof boardWin !== 'undefined' && boardWin && !boardWin.closed) {
    try { applyThemeToDoc(boardWin.document, key); } catch {}
  }
  if (typeof renderDesignScreen === 'function' && document.getElementById('design-list')) renderDesignScreen();
  /* GM-Fenster neu zeichnen (themeGmHtml) und die Handys benachrichtigen. */
  if (typeof gamemasterWin !== 'undefined' && gamemasterWin && typeof updateGamemaster === 'function') {
    try { updateGamemaster(); } catch {}
  }
  if (typeof designPushToPhones === 'function') designPushToPhones();
  /* Logo oben und auf dem Wartebildschirm des Mainscreens neu setzen - beide
     haengen an der Richtung (DESIGN_LOGOS). Der Spiegel traegt #board-idle
     von selbst hinueber. */
  if (typeof renderIryoHubLogo === 'function') {
    if (screenActive('menu-screen') || screenActive('design-screen')) renderIryoHubLogo();
    if (typeof BOARD_IDLE_WIDTH !== 'undefined') renderIryoHubLogo('board-idle', BOARD_IDLE_WIDTH, 4);
  }
}

/* ── Gamemaster-Fenster und Gamepad ───────────────────────────────────────

   Das GM-Fenster ist ein eigenes Dokument ohne styles.css: jedes Template
   bringt GM_SHARED_CSS (core.js) und eigene Inline-Farben mit, alles im
   Studio-Blau. Dasselbe HTML geht per Firebase ans Gamepad-Handy. Statt rund
   150 Stellen in neun Dateien umzuschreiben, laeuft hier jedes GM-HTML einmal
   durch, bevor es angezeigt und verschickt wird (commitGamemasterHtml):

   1. die Studio-Literale werden zu Variablen (Weiss -> --fg-rgb, Gold ->
      --gold-rgb/--accent-text, Grund -> --bg, Inter/Bebas -> Richtungsschrift),
   2. vor </head> kommen die Variablen der Richtung und ein paar Regeln fuer
      das, was sich nicht per Ersetzen sagen laesst (Kopfleiste, Knoepfe,
      Gruen/Rot auf hellem Grund).

   Ohne Richtung bleibt das HTML unveraendert - Byte fuer Byte. Rot, Gruen
   und Blau als Aussage (falsch, richtig, Team) bleiben stehen (BAUPLAN 4.4).
   Die Variablen stehen in einem <style> im <head> und nicht als Attribut am
   <html>: der Abgleich im GM-Fenster und am Gamepad (morphMirror) patcht nur
   <head> und <body>, ein Wechsel am <html> kaeme nie an. */

/** Studio-Werte fuer Variablen, die nicht jede Richtung setzt. */
const THEME_GM_DEFAULTS = {
  '--accent-text': 'rgb(var(--gold-rgb))',
  '--accent-text-rgb': 'var(--gold-rgb)',
  '--on-accent': '#1a1200',
  '--bg-img': 'none',
  '--bg-size': 'auto',
};

/** @param {string} html  fertiges GM-Dokument
 *  @returns {string} */
function themeGmHtml(html) {
  const t = themeByKey(themeKey());
  if (!t) return html;
  let h = html
    .replace(/rgba\(255,\s*255,\s*255,/g, 'rgba(var(--fg-rgb),')
    .replace(/rgba\(255,\s*210,\s*63,/g, 'rgba(var(--gold-rgb),')
    .replace(/rgba\(255,\s*240,\s*200,/g, 'rgba(var(--fg-rgb),')
    .replace(/color:\s*#FFD23F/gi, 'color:var(--accent-text)')
    .replace(/#FFD23F/gi, 'rgb(var(--gold-rgb))')
    .replace(/#F0B800/gi, 'var(--gold-deep)')
    .replace(/#eef0fb/gi, 'var(--fg)')
    .replace(/color:\s*#fff(?![0-9a-f])/gi, 'color:var(--fg)')
    .replace(/#0b0e2c/gi, 'var(--bg)')
    .replace(/font-family:\s*'Inter',\s*sans-serif/g, 'font-family:var(--font-body)')
    .replace(/font-family:\s*'Bebas Neue',\s*sans-serif/g, 'font-family:var(--font-display)');
  if (t.hell) {
    /* Hellgruen, Hellrot und die Pastell-Tags sind fuer dunklen Grund
       gewaehlt - auf Creme lagen sie unter Kontrast 2. */
    h = h
      .replace(/color:\s*#(4ADE80|86EFAC|22C55E)/gi, 'color:#15803D')
      .replace(/color:\s*#FF8A80/gi, 'color:#B42318')
      .replace(/color:\s*#93C5FD/gi, 'color:#1D4ED8')
      .replace(/color:\s*#C4B5FD/gi, 'color:#6D28D9');
  }
  const vars = Object.entries({ ...THEME_GM_DEFAULTS, ...t.vars }).map(([n, v]) => `${n}:${v};`).join('');
  const css = `
:root{${vars}color-scheme:${t.hell ? 'light' : 'dark'};}
body{background:var(--bg);background-image:var(--bg-img);background-size:var(--bg-size);color:var(--fg);font-family:var(--font-body);}
.gm-header,.gm-actions{background:var(--panel);border-color:var(--line);}
.gm-title{color:var(--accent-text);}
.panel,.score-card,.score-row{background:var(--panel);border-color:var(--line);}
.score-row{border-left-color:var(--team);}
/* Deckend: Punkte, Streifen und Berge der Richtung liefen sonst durch die Antwortzeilen */
.answer.hidden{background:color-mix(in srgb,var(--fg) 7%,var(--panel));border-color:rgba(var(--fg-rgb),.18);}
.answer.shown{background:color-mix(in srgb,#22C55E 17%,var(--panel));}
details.panel{background:color-mix(in srgb,var(--fg) 3%,var(--panel));border-color:rgba(var(--fg-rgb),.12);}
.score-card.active{background:color-mix(in srgb,rgb(var(--gold-rgb)) 12%,var(--panel));}
.info-card{background:color-mix(in srgb,var(--accent-text) 9%,var(--panel));border-color:rgba(var(--accent-text-rgb),.3);color:var(--fg);}
.gm-btn.gold,.gm-btn.gm-gold{background:linear-gradient(180deg,rgb(var(--gold-rgb)),var(--gold-deep));color:var(--on-accent);}
.gm-btn.red,.gm-btn.gm-red,.gm-btn.blue,.gm-btn.gm-blue,.gm-btn.orange,.gm-btn.gm-orange,.gm-btn.purple{color:#fff;}
.notes-panel textarea{background:rgba(var(--fg-rgb),.05);color:var(--fg);}
${t.hell ? `.gm-btn{box-shadow:0 2px 0 rgba(var(--fg-rgb),.25);}
.chip-ok,.badge,.hint-ok,.answer.shown .text,.round-label.green{color:#15803D;}
.score-row .sr-val{color:var(--accent-text);}.jcat{color:#fff;}.jcell{color:#FFE9A0;}
.chip-bad,.excl-tag,.round-label.warn,.sr-btn.minus,.gm-btn.danger-outline{color:#B42318;}
.tag-blue{color:#1D4ED8;}.tag-green{color:#15803D;}.tag-purple{color:#6D28D9;}` : ''}
${t.gm || ''}`;
  const fonts = `<link id="gm-theme-fonts" href="${t.fonts}" rel="stylesheet">`;
  return h.replace('</head>', `${fonts}<style id="gm-theme">${css}</style></head>`);
}

/* Sofort beim Laden - der Grund, warum diese Datei im <head> steht. */
applyThemeToDoc(document, themeKey());

/* ── Auswahl-Screen ─────────────────────────────────────────────────────── */

/** Die Entwurfs-Galerie (designs/) in einem eigenen Tab, auf Wunsch gleich
 *  bei einer bestimmten Richtung. Sie bleibt ein eigenes Dokument ohne
 *  Zugriff auf js/ oder Firebase - deshalb kein Screen, sondern ein Tab.
 *  @param {string} [key] */
function openDesignGallery(key) {
  const i = key ? DESIGN_THEMES.findIndex(t => t.key === key) : -1;
  const ziel = new URL('designs/' + (i >= 0 ? '#' + (i + 1) + '/Menu' : ''), location.href).href;
  const w = window.open(ziel, 'iryo-designs');
  if (!w) alert('Der Browser hat den Tab blockiert.\n\nPop-ups für diese Seite erlauben und noch einmal klicken.');
}

/** Der Knopf im Hauptmenue: fuehrt in die Design-Auswahl. */
function openDesigns() {
  showScreen('design-screen');
  weltSchalterZeichnen();
  renderDesignScreen();
}

/** Fuenf Farbfelder, die eine Richtung auf einen Blick zeigen.
 *  @param {Object<string,string>} v */
function themeSwatchesHtml(v) {
  return [v['--bg'], v['--panel'], 'rgb(' + v['--gold-rgb'] + ')', v['--fg'], v['--accent-line']]
    .map(c => `<span class="design-swatch" style="background:${escAttr(c)}"></span>`).join('');
}

function renderDesignScreen() {
  const aktiv = themeKey();
  const karte = (/** @type {DesignTheme|null} */ t) => {
    const key = t ? t.key : '';
    const an = key === aktiv;
    /* Ohne gezeichneten Entwurf in designs/s/: ein echtes Bild vom Beamer (tools/shots/beamer.js, Feud). */
    const vorschau = t && t.foto ? `<img src="designs/foto/${escAttr(t.key)}.jpg" loading="lazy" alt="So sieht ${escAttr(t.name)} am Beamer aus">`
      : t
      ? `<iframe src="designs/s/${escAttr(t.key)}-Menu.html" loading="lazy" tabindex="-1" title="Vorschau ${escAttr(t.name)}"></iframe>`
      : `<div class="design-pv-classic"><span>IRYO</span><small>Studio-Blau</small></div>`;
    const swatches = t ? themeSwatchesHtml(t.vars)
      : themeSwatchesHtml({ '--bg': '#0b0e2c', '--panel': '#101538', '--gold-rgb': '255,210,63', '--fg': '#fff', '--accent-line': '#D9A62E' });
    const name = t ? `<b>${escapeHtml(t.key)}</b> ${escapeHtml(t.name)}` : '<b>&#9733;</b> Klassik';
    const ansehen = t && !t.foto ? `<button class="btn btn-secondary" onclick="openDesignGallery('${escAttr(t.key)}')">Alle Screens</button>` : '';
    return `<div class="design-card${an ? ' active' : ''}">
      <div class="design-pv">${vorschau}</div>
      <div class="design-meta"><span class="design-name">${name}</span><span class="design-swatches">${swatches}</span></div>
      <div class="design-actions">
        ${an ? '<span class="design-on">✓ Aktiv</span>'
             : `<button class="btn btn-primary" onclick="applyTheme('${escAttr(key)}')">Verwenden</button>`}
        ${ansehen}
      </div>
    </div>`;
  };
  setHtml('design-list', [karte(null), ...DESIGN_THEMES.map(karte)].join(''));
  designPreviewScale();
  const t = themeByKey(aktiv);
  setText('design-current', t ? t.key + ' · ' + t.name : 'Klassik (Studio-Blau)');
}

/* Die Vorschau zeigt den 1280 px breiten Entwurf auf Kartenbreite. Die
   Kartenbreite steht erst nach dem Layout fest und aendert sich mit dem
   Fenster - daher gemessen statt fest eingetragen. */
function designPreviewScale() {
  const list = document.getElementById('design-list');
  const pv = list && /** @type {HTMLElement|null} */ (list.querySelector('.design-pv'));
  if (!pv || !pv.offsetWidth) return;
  list.style.setProperty('--pv-scale', String(pv.offsetWidth / 1280));
}
/* screenActive kommt aus core.js - auf Buzzer und Gamepad, die diese Datei
   fuer die Variablen mitladen, gibt es das nicht. */
window.addEventListener('resize', () => { if (typeof screenActive === 'function' && screenActive('design-screen')) designPreviewScale(); });
