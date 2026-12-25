// @ts-check
/* ═══ NICHT MEIN KOFFER: DER ZUSAMMENSETZER ═════════════════════════════════
   Aus den vorgerechneten Bildern je Ding wird ein Koffer, als Roentgenbild oder echt.
     KofRoentgen.zeichne(canvas, dinge, { modus:'roentgen'|'echt'|'kante', kante:0..1, klein, feld })
     KofRoentgen.laden(ids, { klein, nur }) → Promise, danach zeichnet zeichne() ohne Loecher
   dinge = [{ id, x, y, dreh, ebene }] in Koffereinheiten; feld = [x, y, Breite, Hoehe], der gezeigte
   Ausschnitt, eingepasst in den Canvas.

   Warum so:
   - Dichten werden malgenommen (Bildwert = exp(-k * Dichte)), danach kommt EINE Farbkurve ueber
     alles. Ueberlappungen werden dadurch von selbst dunkler, genau wie im echten Geraet.
   - Ein einziger verborgener WebGL-Canvas rechnet fuer alle: an der Gepaeckausgabe stehen zehn
     Bilder nebeneinander, und Browser geben nur wenige Grafikkontexte her.
   - Ohne WebGL rechnet die Kurve in 2D. Sie zerfaellt in ein Produkt je Kanal, deshalb reichen neun
     Tabellen und sie ist auch auf dem Handy schnell genug zum Ziehen.
   ════════════════════════════════════════════════════════════════════════ */
const KofRoentgen = (() => {
  /** @type {Record<string,{img:HTMLImageElement, da:boolean, los:Promise<boolean>}>} */
  const bilder = {};
  let pfad = '';
  const D = () => /** @type {any} */ (window).KOFFER_DINGE;
  /** @param {string} datei */
  function bild(datei){
    if (!bilder[datei]){
      const img = new Image(), b = { img, da: false, los: /** @type {Promise<boolean>} */ (Promise.resolve(false)) };
      bilder[datei] = b;
      b.los = new Promise(ok => { img.onload = () => { b.da = true; ok(true); }; img.onerror = () => { delete bilder[datei]; ok(false); }; });
      img.src = pfad + D().ordner + datei;
    }
    return bilder[datei];
  }
  /** @param {string} id @param {'d'|'f'} art @param {boolean} klein */
  const datei = (id, art, klein) => (klein ? 'klein/' : '') + id + '-' + art + '.webp';
  /** @param {boolean} klein */
  const schale = klein => D().koffer[klein ? 'klein' : 'gross'];
  /** @param {string[]} ids @param {{klein?:boolean, nur?:'d'|'f'}} [o] */
  function laden(ids, o = {}){
    if (!D()) return Promise.resolve(false);
    const l = [], k = !!o.klein;
    for (const art of /** @type {('d'|'f')[]} */ (o.nur ? [o.nur] : ['d', 'f'])){ l.push(bild(schale(k)[art]).los); ids.forEach(id => { if (D().dinge[id]) l.push(bild(datei(id, art, k)).los); }); }
    return Promise.all(l).then(x => x.every(Boolean));
  }
  /** Ausschnitt → Bildpunkte. @param {HTMLCanvasElement} c @param {number[]} f */
  function massstab(c, f){ const m = Math.min(c.width / f[2], c.height / f[3]); return { m, x: (c.width - f[2] * m) / 2 - f[0] * m, y: (c.height - f[3] * m) / 2 - f[1] * m }; }

  /* ── WebGL ── */
  /** @type {any} */ let gl = null;
  /** @type {any} */ let G = null;
  /** @type {HTMLCanvasElement|null} */ let glc = null;
  function glStart(){
    if (G !== null) return !!G;
    G = false;
    try {
      glc = document.createElement('canvas');
      gl = glc.getContext('webgl', { alpha: false, antialias: false, premultipliedAlpha: false, preserveDrawingBuffer: true });
      if (!gl) return false;
      /** @param {string} v @param {string} f */
      const prog = (v, f) => {
        const p = gl.createProgram();
        [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(([t, q]) => { const s = gl.createShader(t); gl.shaderSource(s, q); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); });
        gl.bindAttribLocation(p, 0, 'q'); gl.linkProgram(p);
        if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
        return p;
      };
      const ding = prog('attribute vec2 q;uniform vec4 l;uniform vec2 w,g;varying vec2 u;void main(){u=q+.5;vec2 p=q*l.zw;p=vec2(p.x*w.x-p.y*w.y,p.x*w.y+p.y*w.x)+l.xy;gl_Position=vec4(p/g*2.-1.,0.,1.);gl_Position.y*=-1.;}',
        'precision mediump float;varying vec2 u;uniform sampler2D b;void main(){gl_FragColor=vec4(texture2D(b,u).rgb,1.);}');
      /* Kanten schaerfer als Flaechen (so rechnen die Geraete), Leuchtflaeche in der Mitte warm, am Rand kuehl. */
      const kurve = prog('attribute vec2 q;varying vec2 u;void main(){u=q+.5;gl_Position=vec4(q*2.,0.,1.);}',
        `precision highp float;varying vec2 u;uniform sampler2D b;uniform vec2 px;uniform float r;${D().glsl}
         float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
         void main(){vec3 d=dichte(texture2D(b,u).rgb),n=vec3(0.);for(int i=0;i<8;i++){float a=float(i)*.7854;n+=dichte(texture2D(b,u+vec2(cos(a),sin(a))*px*r).rgb);}
           vec3 e=d-n/8.;d=max(d+.55*e/(1.+.55*abs(e)),0.);d+=(h(gl_FragCoord.xy)-.5)*.05;
           vec2 z=(u-.5)*vec2(1.,.92);float v=dot(z,z);vec3 L=mix(vec3(1.06,1.03,.92),vec3(.62,.80,.86),smoothstep(.02,.22,v));L=mix(L,vec3(.10,.24,.33),smoothstep(.17,.5,v));
           vec3 c=L*durch(d)+L*durch(n/8.)*vec3(.03,.028,.024);c=c/(1.+max(c-.82,0.)*.75);gl_FragColor=vec4(pow(max(c,0.),vec3(1./2.2)),1.);}`);
      const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-.5, -.5, .5, -.5, -.5, .5, .5, .5]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      /** @param {any} p @param {string[]} n */ const orte = (p, n) => Object.fromEntries(n.map(x => [x, gl.getUniformLocation(p, x)]));
      G = { ding, kurve, uD: orte(ding, ['l', 'w', 'g']), uK: orte(kurve, ['px', 'r']), tex: {}, ziel: gl.createTexture(), fb: gl.createFramebuffer(), w: 0, h: 0 };
      glc.addEventListener('webglcontextlost', e => { e.preventDefault(); G = false; });
      return true;
    } catch (e) { console.warn('Roentgen ohne WebGL:', e); G = false; return false; }
  }
  /** @param {any} t @param {any} [quelle] @param {number} [w] @param {number} [h] */
  function textur(t, quelle, w, h){
    gl.bindTexture(gl.TEXTURE_2D, t);
    if (quelle) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, quelle); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(([a, b]) => gl.texParameteri(gl.TEXTURE_2D, a, b));
  }
  /** Alle Dichtebilder als Liste { datei, x, y, b, h, dreh } @param {KofLage[]} dinge @param {boolean} klein */
  function lagen(dinge, klein){
    const s = schale(klein), l = [{ datei: s.d, x: s.feld[0] + s.feld[2] / 2, y: s.feld[1] + s.feld[3] / 2, b: s.feld[2], h: s.feld[3], dreh: 0 }];
    dinge.forEach(d => { const q = D().dinge[d.id]; if (q) l.push({ datei: datei(d.id, 'd', klein), x: d.x, y: d.y, b: q.b, h: q.h, dreh: d.dreh }); });
    return l;
  }
  /** @param {HTMLCanvasElement} c @param {KofLage[]} dinge @param {number[]} feld @param {boolean} klein @returns {CanvasImageSource|null} */
  function roentgenGl(c, dinge, feld, klein){
    if (!glStart() || !glc) return null;
    const W = c.width, H = c.height, s = massstab(c, feld);
    if (glc.width !== W || glc.height !== H) { glc.width = W; glc.height = H; }
    if (G.w !== W || G.h !== H) { textur(G.ziel, null, W, H); G.w = W; G.h = H; gl.bindFramebuffer(gl.FRAMEBUFFER, G.fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, G.ziel, 0); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, G.fb); gl.viewport(0, 0, W, H); gl.clearColor(1, 1, 1, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(G.ding); gl.enable(gl.BLEND); gl.blendFunc(gl.DST_COLOR, gl.ZERO); gl.uniform2f(G.uD.g, W, H);
    lagen(dinge, klein).forEach(l => {
      const b = bild(l.datei);
      if (!b.da) return;
      if (!G.tex[l.datei]) { gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); textur(G.tex[l.datei] = gl.createTexture(), b.img); } else gl.bindTexture(gl.TEXTURE_2D, G.tex[l.datei]);
      const w = l.dreh * Math.PI / 180;
      gl.uniform4f(G.uD.l, s.x + l.x * s.m, s.y + l.y * s.m, l.b * s.m, l.h * s.m); gl.uniform2f(G.uD.w, Math.cos(w), Math.sin(w)); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    });
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.disable(gl.BLEND); gl.useProgram(G.kurve); gl.bindTexture(gl.TEXTURE_2D, G.ziel);
    gl.uniform2f(G.uK.px, 1 / W, 1 / H); gl.uniform1f(G.uK.r, Math.max(1.5, s.m * .42)); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    return glc;
  }

  /* ── 2D ── */
  /** @type {Float32Array[]|null} */ let tafeln = null;
  /** @type {HTMLCanvasElement|null} */ let neben = null;
  /** @param {HTMLCanvasElement} c @param {KofLage[]} dinge @param {number[]} feld @param {boolean} klein */
  function roentgen2d(c, dinge, feld, klein){
    neben = neben || document.createElement('canvas');
    neben.width = c.width; neben.height = c.height;
    const x = /** @type {CanvasRenderingContext2D} */ (neben.getContext('2d', { willReadFrequently: true })), s = massstab(c, feld);
    x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.globalCompositeOperation = 'multiply';
    lagen(dinge, klein).forEach(l => { const b = bild(l.datei); if (!b.da) return; x.setTransform(s.m, 0, 0, s.m, s.x + l.x * s.m, s.y + l.y * s.m); x.rotate(l.dreh * Math.PI / 180); x.drawImage(b.img, -l.b / 2, -l.h / 2, l.b, l.h); });
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over';
    if (!tafeln){
      const f = D().farbe; tafeln = [];
      for (let k = 0; k < 3; k++) for (let a = 0; a < 3; a++){ const t = new Float32Array(256); for (let i = 0; i < 256; i++){ const v = [255, 255, 255]; v[k] = i; t[i] = f(v[0], v[1], v[2])[a] / 255; } tafeln.push(t); }
    }
    const b = x.getImageData(0, 0, c.width, c.height), p = b.data, T = tafeln;
    for (let i = 0; i < p.length; i += 4){ const r = p[i], g = p[i + 1], m = p[i + 2]; p[i] = 245 * T[0][r] * T[3][g] * T[6][m]; p[i + 1] = 247 * T[1][r] * T[4][g] * T[7][m]; p[i + 2] = 240 * T[2][r] * T[5][g] * T[8][m]; }
    x.putImageData(b, 0, 0);
    return neben;
  }
  /** @param {CanvasRenderingContext2D} x @param {HTMLCanvasElement} c @param {KofLage[]} dinge @param {number[]} feld @param {boolean} klein */
  function echt(x, c, dinge, feld, klein){
    const s = massstab(c, feld), k = schale(klein), b = bild(k.f);
    if (b.da) { x.setTransform(s.m, 0, 0, s.m, s.x, s.y); x.drawImage(b.img, k.feld[0], k.feld[1], k.feld[2], k.feld[3]); }
    [...dinge].sort((p, q) => p.ebene - q.ebene).forEach(d => {
      const q = D().dinge[d.id], f = q && bild(datei(d.id, 'f', klein)), hoch = (q && q.hoch) || 10;
      if (!f || !f.da) return;
      // Der Schatten haengt an der Lampe, nicht am Ding: Canvas dreht ihn nicht mit.
      x.shadowColor = 'rgba(12,8,4,.62)'; x.shadowBlur = s.m * (1.6 + hoch * .1); x.shadowOffsetX = s.m * hoch * .07; x.shadowOffsetY = s.m * hoch * .11;
      x.setTransform(s.m, 0, 0, s.m, s.x + d.x * s.m, s.y + d.y * s.m); x.rotate(d.dreh * Math.PI / 180); x.drawImage(f.img, -q.b / 2, -q.h / 2, q.b, q.h);
    });
    x.shadowColor = 'transparent'; x.setTransform(1, 0, 0, 1, 0, 0);
  }

  return {
    get pfad(){ return pfad; }, set pfad(p){ pfad = p; },
    laden,
    /** Sind alle Bilder da? @param {string[]} ids @param {{klein?:boolean, nur?:'d'|'f'}} [o] */
    bereit(ids, o = {}){ const k = !!o.klein; return !!D() && (o.nur ? [o.nur] : ['d', 'f']).every(a => [schale(k)[a]].concat(ids.filter(id => D().dinge[id]).map(id => datei(id, /** @type {'d'|'f'} */ (a), k))).every(f => bilder[f] && bilder[f].da)); },
    /** Adresse eines einzelnen Bilds, fuer <img>. @param {string} id @param {'d'|'f'} art @param {boolean} [klein] */
    adresse(id, art, klein){ return pfad + D().ordner + datei(id, art, !!klein); },
    /** @param {HTMLCanvasElement} c @param {KofLage[]} dinge @param {{modus?:'roentgen'|'echt'|'kante', kante?:number, klein?:boolean, feld?:number[], ohneGl?:boolean}} [o] */
    zeichne(c, dinge, o = {}){
      const x = c.getContext('2d'), modus = o.modus || 'roentgen', klein = !!o.klein;
      if (!x || !D() || !c.width || !c.height) return;
      const feld = o.feld || schale(klein).feld;
      x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over';
      if (modus !== 'echt') x.drawImage((!o.ohneGl && roentgenGl(c, dinge, feld, klein)) || roentgen2d(c, dinge, feld, klein), 0, 0);
      if (modus === 'roentgen') return;
      const k = modus === 'echt' ? 1 : Math.max(0, Math.min(1, o.kante || 0)), schraeg = c.height * .16, w = k * (c.width + schraeg);
      if (k <= 0) return;
      x.save();
      if (k < 1) { x.beginPath(); x.moveTo(0, 0); x.lineTo(w, 0); x.lineTo(w - schraeg, c.height); x.lineTo(0, c.height); x.clip(); }
      x.clearRect(0, 0, c.width, c.height);
      echt(x, c, dinge, feld, klein);
      x.restore();
      if (k < 1) { x.save(); x.lineCap = 'round'; [[.05, 'rgba(255,240,205,.16)'], [.018, 'rgba(255,244,220,.5)'], [.005, '#fff']].forEach(([b, f]) => { x.strokeStyle = /** @type {string} */ (f); x.lineWidth = c.width * /** @type {number} */ (b); x.beginPath(); x.moveTo(w, 0); x.lineTo(w - schraeg, c.height); x.stroke(); }); x.restore(); }
    },
  };
})();
