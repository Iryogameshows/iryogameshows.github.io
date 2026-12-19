/* ═══ KRONENJAGD — Showzeichen ════════════════════════════════════════════
   Gezeichnet wie die übrigen Zeichen in logoIconMarkup() (js/core.js):
   80×80-Box, gefüllt mit url(#goldGrad), Aussparungen in #0b0e2c.

   Motiv: eine Krone über drei Spielfeldern. Die Krone ist das Ziel der
   Show, die Felder sagen „Brettspiel". Das mittlere Feld ist gefüllt -
   das Kronenfeld, auf dem man die Krone kauft. Kein Stern, keine Balken:
   die gibt es schon beim Turnier-Zeichen (trophy).

   Beim Einbau: den Rückgabewert von kronenjagdZeichen() wörtlich als
   `case 'kj':` in logoIconMarkup() übernehmen (Schlüssel = Show-Schlüssel).
   gameCardIcon('kj') und renderLogo(…, 'kj') funktionieren dann ohne
   weitere Änderung, auch die eigene Verlaufs-ID je Kopie.

   Name der Show kommt hier nicht vor - das Zeichen bleibt, wenn der
   Arbeitstitel wechselt.
   ════════════════════════════════════════════════════════════════════════ */

/** Inneres Markup des Zeichens (ohne <svg>), Füllung url(#goldGrad).
 *  @returns {string} */
function kronenjagdZeichen(){
  return `<path d="M8,20 L23,36 L40,13 L57,36 L72,20 L66,51 L14,51 Z" fill="url(#goldGrad)"/>
        <circle cx="8" cy="17" r="5" fill="url(#goldGrad)"/>
        <circle cx="40" cy="9" r="5.5" fill="url(#goldGrad)"/>
        <circle cx="72" cy="17" r="5" fill="url(#goldGrad)"/>
        <path d="M40,29 L45.5,38 L40,47 L34.5,38 Z" fill="#0b0e2c"/>
        <circle cx="24" cy="43" r="3" fill="#0b0e2c"/>
        <circle cx="56" cy="43" r="3" fill="#0b0e2c"/>
        <rect x="14" y="54" width="52" height="6" rx="2" fill="url(#goldGrad)"/>
        <rect x="3.5" y="67.5" width="19" height="10" rx="3" fill="none" stroke="url(#goldGrad)" stroke-width="3"/>
        <rect x="29" y="66" width="22" height="13" rx="3" fill="url(#goldGrad)"/>
        <rect x="57.5" y="67.5" width="19" height="10" rx="3" fill="none" stroke="url(#goldGrad)" stroke-width="3"/>`;
}

/** Fertiges SVG mit eigenem Verlauf - nur für den Prototyp und das Intro.
 *  In der Show übernimmt das gameCardIcon() aus js/core.js.
 *  @param {string} gid  eindeutige Verlaufs-ID
 *  @param {string} [cls]
 *  @returns {string} */
function kronenjagdZeichenSvg(gid, cls){
  const grad = `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFF6E0"/><stop offset="9%" stop-color="#F5CD5E"/><stop offset="45%" stop-color="#DDA828"/><stop offset="100%" stop-color="#A97A10"/></linearGradient></defs>`;
  return `<svg class="${cls || 'show-icon'}" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">${grad}${kronenjagdZeichen().split('url(#goldGrad)').join('url(#' + gid + ')')}</svg>`;
}
