/* Gebaut von tools/koffer/dinge/baue.cjs - nicht von Hand aendern (Vorlage: tools/koffer/dinge/dinge-kopf.js, Namen und Merkmale: katalog.mjs).

   Bilder je Ding:   vendor/koffer/<id>-d.webp  Dichte (verlustfrei, ohne Transparenz, leer = weiss)
                     vendor/koffer/<id>-f.webp  echte Farbe (Transparenz, weiches Licht von oben, KEIN Schatten)
                     vendor/koffer/<id>-l.webp  Lichtbild, halbe Aufloesung: R,G = Neigung (x nach rechts, y nach unten, .5 = flach), B = Hoehe / 2.5 (in 10 cm)
                     vendor/koffer/klein/<id>-d.webp und -f.webp fuers Handy, je hoechstens 40 KB
   Jedes Bild deckt genau b x h Koffereinheiten ab, Mitte = Drehpunkt. Koffer innen: 0..100 x 0..64, x nach rechts, y nach UNTEN.
   dreh in Grad, im Uhrzeigersinn (wie CSS und Canvas). umriss: Vieleck, Anteile von b und h, -.5 bis .5, y nach unten.

   Kodierung der Dichte: Bildwert = exp(-k * Dichte), je Kanal R organisch, G gemischt, B Metall.
   Bilder MALNEHMEN = Dichten zusammenzaehlen: WebGL blendFunc(DST_COLOR, ZERO), Canvas 2D globalCompositeOperation 'multiply', Grund weiss.
   Danach EINMAL die Farbkurve ueber das Ergebnis (glsl unten oder farbe()). */
(function (w) {
  var k = .5, S = [8, 8, 6], O = [.20, .66, 1.95], M = [1.12, .34, .86], E = [1.62, .80, .27];
  w.KOFFER_DINGE = {
    ordner: 'vendor/koffer/', innen: { b: 100, h: 64 }, k: k, version: 1,
    /* feld = [x, y, Breite, Hoehe] des Bilds in Koffereinheiten. gross: 16:9 samt Tisch; klein: nur der Koffer, -f freigestellt.
       bodenD * deckelD = d: getrennt, damit sich die Schalen beim Kippen gegeneinander verschieben koennen. */
    koffer: { gross: { feld: /*FELD*/, d: 'koffer-d.webp', bodenD: 'koffer-boden-d.webp', deckelD: 'koffer-deckel-d.webp', f: 'koffer-f.webp' }, klein: { feld: /*ENG*/, d: 'klein/koffer-d.webp', f: 'klein/koffer-f.webp' } },
    dinge: {/*DINGE*/},
    /* fast gleicher Umriss: beim Anbieten gern zusammen */
    paare: /*PAARE*/,
    /** Farbkurve fuer den Canvas-Weg: drei Bildwerte 0..255 (nach dem Malnehmen) -> [r, g, b] 0..255 auf hellem Grund */
    farbe: function (r, g, b) { var d = [r, g, b].map(function (v, i) { return S[i] * (1 - Math.exp(-(-Math.log(Math.max(v, 1) / 255) / k) / S[i])); }); return [0, 1, 2].map(function (c) { return Math.round(255 * Math.pow(Math.min(1, Math.exp(-(O[c] * d[0] + M[c] * d[1] + E[c] * d[2]))), 1 / 2.2)); }); },
    /** dasselbe als GLSL: dichte(Bildwert) und durch(Dichte) = Durchlass in linearem Licht */
    glsl: 'vec3 dichte(vec3 v){return -log(max(v,vec3(.004)))/.5;}vec3 durch(vec3 t){t=vec3(8.,8.,6.)*(1.-exp(-max(t,0.)/vec3(8.,8.,6.)));return exp(-(vec3(.20,.66,1.95)*t.r+vec3(1.12,.34,.86)*t.g+vec3(1.62,.80,.27)*t.b));}'
  };
})(typeof window !== 'undefined' ? window : globalThis);
