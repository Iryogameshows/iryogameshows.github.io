// @ts-check
/* ═══ NICHT MEIN KOFFER: DER ZUSAMMENSETZER ═════════════════════════════════
   Aus den vorgerechneten Bildern je Ding wird ein Koffer, als Roentgenbild oder echt.
     KofRoentgen.zeichne(canvas, dinge, { modus:'roentgen'|'echt'|'kante', kante:0..1, klein, feld, kipp, t })
     KofRoentgen.leinwand(breite, hoehe, dinge, o)  dasselbe ohne Umweg ueber einen eigenen Canvas (Beamer);
                                                    null ohne WebGL. Gilt bis zum naechsten Aufruf.
     KofRoentgen.laden(ids, { klein, nur }) → Promise, danach zeichnet zeichne() ohne Loecher
     KofRoentgen.vorwaermen(ids, { klein })  schiebt geladene Bilder auf die Grafikkarte, je Aufruf eines
   dinge = [{ id, x, y, dreh, ebene, alpha? }] in Koffereinheiten; feld = [x, y, Breite, Hoehe], der
   gezeigte Ausschnitt, eingepasst in den Canvas. kante: 0 = alles Roentgen, 1 = alles echt, die
   Lichtkante laeuft von rechts nach links. kipp = [x, y] Neigung im Bogenmass: Kofferboden, Deckel
   und Dinge liegen verschieden hoch und verschieben sich gegeneinander, wie wenn jemand am Koffer ruckelt.

   Warum so:
   - Dichten werden malgenommen (Bildwert = exp(-k * Dichte)), danach kommt EINE Farbkurve ueber
     alles. Ueberlappungen werden dadurch von selbst dunkler, genau wie im echten Geraet.
   - Ein einziger verborgener WebGL-Canvas rechnet fuer alle: an der Gepaeckausgabe stehen zehn
     Bilder nebeneinander, und Browser geben nur wenige Grafikkontexte her.
   - Beide Bilder (Roentgen und echt) bleiben als Texturen liegen, solange sich am Koffer nichts
     aendert. Die Lichtkante mischt nur noch und kostet fast nichts.
   - Das weiche Licht in den Farbbildern darf sich mitdrehen. Die Lampe von oben links kommt hier
     dazu, aus dem Lichtbild -l.webp: sonst laege ein gedrehtes Ding im Licht eines anderen Zimmers.
     Das Handy laesst Lampe und grosse Weichzeichner weg (klein), dort sind die Bilder daumengross.
   - Ohne WebGL rechnet die Kurve in 2D. Sie zerfaellt in ein Produkt je Kanal, deshalb reichen neun
     Tabellen und sie ist auch auf dem Handy schnell genug zum Ziehen. Kippen und Lampe fehlen dort.
   ════════════════════════════════════════════════════════════════════════ */
/** @typedef {{modus?:'roentgen'|'echt'|'kante', kante?:number, klein?:boolean, feld?:number[], kipp?:number[], t?:number, ohneGl?:boolean}} KofBildWunsch */
const KofRoentgen = (() => {
  /** @type {Record<string,{img:HTMLImageElement, da:boolean, los:Promise<boolean>}>} */
  const bilder = {};
  let pfad = '';
  /** Lampe oben links, wie im gebackenen Kofferbild; Blick von oben, y nach unten. */
  const LAMPE = [-.42, -.50, .757], EINHEIT = 13.79;   // Koffereinheiten je 10 cm
  const D = () => /** @type {any} */ (window).KOFFER_DINGE;
  /** @param {string} datei */
  function bild(datei){
    if (!bilder[datei]){
      const img = new Image(), b = /** @type {{img:HTMLImageElement,da:boolean,los:Promise<boolean>}} */ ({ img, da: false, los: Promise.resolve(false) });
      bilder[datei] = b;
      b.los = /** @type {Promise<boolean>} */ (new Promise(ok => { img.onload = () => { b.da = true; ok(true); }; img.onerror = () => { delete bilder[datei]; ok(false); }; }));
      img.src = pfad + D().ordner + datei;
    }
    return bilder[datei];
  }
  /** @param {string} id @param {'d'|'f'|'l'} art @param {boolean} klein */
  const datei = (id, art, klein) => (klein ? 'klein/' : '') + id + '-' + art + '.webp';
  /** @param {boolean} klein */
  const schale = klein => D().koffer[klein ? 'klein' : 'gross'];
  /** Alle Dateien fuer diese Dinge. @param {string[]} ids @param {{klein?:boolean, nur?:'d'|'f'}} o */
  function dateien(ids, o){
    const k = !!o.klein, s = schale(k), l = [], da = ids.filter(id => D().dinge[id]);
    if (o.nur !== 'f') l.push(s.d, ...da.map(id => datei(id, 'd', k)));
    if (o.nur !== 'd') l.push(s.f, ...da.map(id => datei(id, 'f', k)));
    return l;
  }
  /** @param {string[]} ids @param {{klein?:boolean, nur?:'d'|'f'}} [o] */
  function laden(ids, o = {}){
    if (!D()) return Promise.resolve(false);
    // Lichtbilder und getrennte Schalen sind Zugabe: fehlen sie, sieht es flacher aus, mehr nicht.
    const zugabe = o.klein ? [] : [...(o.nur !== 'd' ? ids.filter(id => D().dinge[id]).map(id => datei(id, 'l', false)) : []), ...(o.nur !== 'f' && schale(false).bodenD ? [schale(false).bodenD, schale(false).deckelD] : [])];
    const extra = zugabe.map(f => bild(f).los);
    return Promise.all(dateien(ids, o).map(f => bild(f).los)).then(x => Promise.all(extra).then(() => x.every(Boolean)));
  }
  /** Ausschnitt → Bildpunkte. @param {number} W @param {number} H @param {number[]} f */
  function massstab(W, H, f){ const m = Math.min(W / f[2], H / f[3]); return { m, x: (W - f[2] * m) / 2 - f[0] * m, y: (H - f[3] * m) / 2 - f[1] * m }; }

  /* ── WebGL ── */
  /** @type {any} */ let gl = null;
  /** @type {any} */ let G = null;
  /** @type {HTMLCanvasElement|null} */ let glc = null;
  const RAND = 'attribute vec2 q;varying vec2 u;void main(){u=q+.5;gl_Position=vec4(q*2.,0.,1.);}';
  const LAGE = 'attribute vec2 q;uniform vec4 l;uniform vec2 w,g;uniform float weit;uniform vec3 k;varying vec2 u,kp;void main(){u=q*weit+.5;vec2 p=q*weit*l.zw;p=vec2(p.x*w.x-p.y*w.y,p.x*w.y+p.y*w.x)+l.xy;kp=(p-k.xy)/k.z;gl_Position=vec4(p/g*2.-1.,0.,1.);gl_Position.y*=-1.;}';
  const HASH = 'float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}';
  /* Leuchtflaeche: in der Mitte warm, am Rand dunkles Petrol. */
  const LEUCHTE = 'vec3 leuchte(vec2 u){vec2 z=(u-.5)*vec2(1.,.92);float v=dot(z,z);vec3 L=mix(vec3(1.10,1.035,.90),vec3(.62,.80,.86),smoothstep(.02,.20,v));return mix(L,vec3(.055,.17,.25),smoothstep(.12,.36,v));}vec3 aus(vec3 c){c=c/(1.+max(c-.82,0.)*.75);return pow(max(c,0.),vec3(1./2.2));}';
  function glStart(){
    if (G !== null) return !!G;
    G = false;
    try {
      const c = glc = document.createElement('canvas'), wunsch = { alpha: true, antialias: false, premultipliedAlpha: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' };
      // WebGL 2 nur fuer die Verkleinerungsstufen: ohne sie flimmern die Drahtwendeln in den kleinen Bildern.
      const zwei = !!(gl = c.getContext('webgl2', wunsch));
      if (!gl) gl = c.getContext('webgl', wunsch);
      if (!gl) return false;
      /** @param {string} v @param {string} f @param {string[]} n */
      const prog = (v, f, n) => {
        const p = gl.createProgram();
        [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, 'precision highp float;' + f]].forEach(([t, q]) => { const s = gl.createShader(t); gl.shaderSource(s, q); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); });
        gl.bindAttribLocation(p, 0, 'q'); gl.linkProgram(p);
        if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
        return { p, u: Object.fromEntries(n.map(x => [x, gl.getUniformLocation(p, x)])) };
      };
      const L = ['l', 'w', 'g', 'weit', 'k'];
      G = { zwei, tex: {}, ziele: {}, key: { x: '', e: '' },
        ding: prog(LAGE, 'varying vec2 u;uniform sampler2D b;uniform float a;void main(){gl_FragColor=vec4(mix(vec3(1.),texture2D(b,u).rgb,a),1.);}', [...L, 'b', 'a']),
        /* Weichzeichnen in Dichte, nicht im Durchlass */
        weich: prog(RAND, 'varying vec2 u;uniform sampler2D b;uniform vec2 d;void main(){vec3 s=vec3(0.);float n=0.;for(int i=-10;i<=10;i++){float f=float(i),k=exp(-f*f/34.);s+=log(max(texture2D(b,u+d*f).rgb,vec3(.004)))*k;n+=k;}gl_FragColor=vec4(exp(s/n),1.);}', ['b', 'd']),
        /* Die Farbkurve. Kanten schaerfer als Flaechen, so rechnen die Geraete; Zeilen- und Sensorrauschen. */
        kurve: prog(RAND, `varying vec2 u;uniform sampler2D b,w,w2;uniform vec2 px;uniform float r,gross;${D().glsl}${HASH}${LEUCHTE}
          void main(){vec3 d=dichte(texture2D(b,u).rgb),n,n2;if(gross>.5){n=dichte(texture2D(w,u).rgb);n2=dichte(texture2D(w2,u).rgb);}else{n=vec3(0.);for(int i=0;i<8;i++){float a=float(i)*.7854;n+=dichte(texture2D(b,u+vec2(cos(a),sin(a))*px*r).rgb);}n/=8.;n2=n;}
          vec3 e=d-n;d=max(d+.55*e/(1.+.55*abs(e))+.10*(d-n2)*gross,0.);vec2 z=gl_FragCoord.xy;float D=d.r+d.g+d.b,sp=(h(vec2(floor(z.x),3.))-.5)*.020+(h(vec2(floor(z.y/2.),7.))-.5)*.010;
          vec3 T=durch(d+vec3(.6,.25,.5)*sp*(.4+D*.25)+(h(z)-.5)*(.035+.045*sqrt(D))),L=leuchte(u);gl_FragColor=vec4(aus(L*T+L*durch(n2)*vec3(.050,.046,.040)),1.);}`, ['b', 'w', 'w2', 'px', 'r', 'gross']),
        bild: prog(LAGE, 'varying vec2 u;uniform sampler2D b;uniform float a;void main(){gl_FragColor=texture2D(b,u)*a;}', [...L, 'b', 'a']),
        schatten: prog(LAGE, 'varying vec2 u,kp;uniform sampler2D b;uniform vec2 wh;uniform float st;void main(){float s=0.;for(int i=0;i<PROBEN;i++){float f=float(i)+.5,r=sqrt(f/float(PROBEN))*3.1,w=f*2.39996;vec2 q=u+vec2(cos(w),sin(w))*r*wh;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.)s+=texture2D(b,q).a;}/* Schatten endet am Kofferrand */vec2 k=abs(kp-vec2(50.,32.))-vec2(40.,22.);float ra=length(max(k,0.))-9.;float a=s/float(PROBEN)*st*smoothstep(1.,-1.5,ra);gl_FragColor=vec4(vec3(.055,.035,.02)*a,a);}'.replace(/PROBEN/g, '16'), [...L, 'b', 'wh', 'st']),
        /* Farbbild mit Lampe: n = Neigung der Flaeche, mitgedreht */
        lampe: prog(LAGE, `varying vec2 u;uniform sampler2D b,n;uniform float a,hat;uniform vec2 w;void main(){vec4 c=texture2D(b,u);if(c.a<.003){gl_FragColor=vec4(0.);return;}vec3 f=c.rgb/c.a;if(hat>.5){vec2 m=(texture2D(n,u).rg-.5)*2.;m=vec2(w.x*m.x-w.y*m.y,w.y*m.x+w.x*m.y);float z=sqrt(max(0.,1.-dot(m,m)));const vec3 L=vec3(${LAMPE.join(',')});float i=max(0.,dot(vec3(m,z),L));vec3 q=pow(f,vec3(2.2))*(.42+1.02*i*vec3(1.05,1.,.90)+.10*z);q+=.055*pow(max(0.,dot(vec3(m,z),normalize(L+vec3(0.,0.,1.)))),24.);f=pow(clamp(q,0.,1.),vec3(1./2.2));}gl_FragColor=vec4(f*c.a,c.a)*a;}`, [...L, 'b', 'n', 'a', 'hat']),
        misch: prog(RAND, `varying vec2 u;uniform sampler2D x,e;uniform float k,s,t;${HASH}void main(){vec4 a=texture2D(x,u);if(k<=-2.){gl_FragColor=vec4(a.rgb+(h(gl_FragCoord.xy+fract(t)*vec2(131.,71.))-.5)*.016*step(.0001,t),1.);return;}vec4 b=texture2D(e,u);float q=-(u.x-.5)*s+(u.y-.5)*.16-k;
          float li=exp(-q*q*90.)*.55+exp(-abs(q)*4.)*.22;b.rgb=min(b.rgb*(1.+li),b.aaa);vec4 c=mix(a,b,smoothstep(.0012,-.0012,q));float g=clamp(exp(-q*q/.000009)+exp(-abs(q)/.018)*.55+exp(-abs(q)/.10)*.16,0.,1.);vec3 f=1.-(1.-clamp(c.rgb,0.,1.))*(1.-clamp(exp(-q*q/.000009)+(exp(-abs(q)/.018)*.55+exp(-abs(q)/.10)*.16)*vec3(1.,.93,.78),0.,1.));gl_FragColor=vec4(f,1.-(1.-c.a)*(1.-g));}`, ['x', 'e', 'k', 's', 't']) };
      const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-.5, -.5, .5, -.5, -.5, .5, .5, .5]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      c.addEventListener('webglcontextlost', e => { e.preventDefault(); G = false; });
      return true;
    } catch (e) { console.warn('Roentgen ohne WebGL:', e); G = false; return false; }
  }
  /** Bild als Textur, beim ersten Mal hochgeladen; null, solange es laedt. @param {string} name @param {number} platz */
  function textur(name, platz){
    const b = bild(name);
    if (!b.da) return null;
    gl.activeTexture(gl.TEXTURE0 + platz);
    if (G.tex[name]) { gl.bindTexture(gl.TEXTURE_2D, G.tex[name]); return G.tex[name]; }
    const t = G.tex[name] = gl.createTexture(), farbe = /-f\.webp$/.test(name);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, farbe);
    gl.texImage2D(gl.TEXTURE_2D, 0, farbe ? gl.RGBA : gl.RGB, farbe ? gl.RGBA : gl.RGB, gl.UNSIGNED_BYTE, b.img);
    regeln(G.zwei);
    if (G.zwei) gl.generateMipmap(gl.TEXTURE_2D);
    return t;
  }
  /** @param {boolean} stufen */
  function regeln(stufen){ [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, stufen ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(([a, b]) => gl.texParameteri(gl.TEXTURE_2D, a, b)); }
  /** Zwischenbild. Bei neuer Groesse neu, deshalb verfallen dann die gemerkten Bilder. @param {string} n @param {number} w @param {number} h */
  function ziel(n, w, h){
    w = Math.max(1, Math.round(w)); h = Math.max(1, Math.round(h));
    let z = G.ziele[n];
    if (!z) { z = G.ziele[n] = { t: gl.createTexture(), f: gl.createFramebuffer(), w: 0, h: 0 }; }
    if (z.w !== w || z.h !== h){
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, z.t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); regeln(false);
      gl.bindFramebuffer(gl.FRAMEBUFFER, z.f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, z.t, 0); z.w = w; z.h = h;
      if (n === 'x' || n === 'e') G.key[n] = '';
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, z.f); gl.viewport(0, 0, w, h);
    return z;
  }
  /** @param {any} p @param {Record<string,any>} t Texturen je Name */
  function an(p, t){ gl.useProgram(p.p); Object.keys(t).forEach((n, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t[n]); gl.uniform1i(p.u[n], i); }); }
  const malen = () => gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  /** Ein Bild an seinen Platz. s = Massstab. @param {any} p @param {{m:number,x:number,y:number}} s @param {number} W @param {number} H @param {number} x @param {number} y @param {number} b @param {number} h @param {number} dreh @param {number} [weit] */
  function platz(p, s, W, H, x, y, b, h, dreh, weit){ const w = dreh * Math.PI / 180, u = p.u; gl.uniform4f(u.l, s.x + x * s.m, s.y + y * s.m, b * s.m, h * s.m); gl.uniform2f(u.w, Math.cos(w), Math.sin(w)); gl.uniform2f(u.g, W, H); gl.uniform1f(u.weit, weit || 1); gl.uniform3f(u.k, s.x, s.y, s.m); malen(); }
  /** Hoehe eines Dings ueber der Mitte des Koffers, in Koffereinheiten. @param {number} i Platz im Stapel @param {number} n */
  const hoch = (i, n) => -11 + 15 * (n > 1 ? i / (n - 1) : .5);
  /** @param {number} W @param {number} H @param {KofLage[]} dinge @param {number[]} feld @param {boolean} klein @param {number[]} kipp */
  function roentgenGl(W, H, dinge, feld, klein, kipp){
    const s = massstab(W, H, feld), sch = schale(klein), F = sch.feld, l = [...dinge].sort((a, b) => a.ebene - b.ebene), kx = Math.sin(kipp[0]), ky = Math.sin(kipp[1]), gekippt = !!(kx || ky) && !klein && sch.bodenD && bild(sch.bodenD).da && bild(sch.deckelD).da;
    ziel('d', W, H); gl.clearColor(1, 1, 1, 1); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.DST_COLOR, gl.ZERO);
    an(G.ding, {}); gl.uniform1i(G.ding.u.b, 0); gl.uniform1f(G.ding.u.a, 1);
    /** @param {string} n @param {number} z */ const kasten = (n, z) => { if (textur(n, 0)) platz(G.ding, s, W, H, F[0] + F[2] / 2 + kx * z, F[1] + F[3] / 2 + ky * z, F[2], F[3], 0); };
    if (gekippt) { kasten(sch.bodenD, -16); kasten(sch.deckelD, 16); } else kasten(sch.d, 0);
    l.forEach((d, i) => { const q = D().dinge[d.id], z = hoch(i, l.length); if (!q || d.alpha === 0 || !textur(datei(d.id, 'd', klein), 0)) return; gl.uniform1f(G.ding.u.a, d.alpha === undefined ? 1 : d.alpha); platz(G.ding, s, W, H, d.x + kx * z, d.y + ky * z, q.b, q.h, d.dreh); });
    gl.disable(gl.BLEND);
    if (!klein){
      const d = G.ziele.d, a = ziel('w1', W / 2, H / 2); an(G.weich, { b: d.t }); gl.uniform2f(G.weich.u.d, .55 / a.w, 0); malen();
      ziel('w', W / 2, H / 2); an(G.weich, { b: a.t }); gl.uniform2f(G.weich.u.d, 0, .55 / a.h); malen();
      const c = ziel('v1', W / 8, H / 8); an(G.weich, { b: G.ziele.w.t }); gl.uniform2f(G.weich.u.d, 1.5 / c.w, 0); malen();
      ziel('v', W / 8, H / 8); an(G.weich, { b: c.t }); gl.uniform2f(G.weich.u.d, 0, 1.5 / c.h); malen();
    }
    ziel('x', W, H); an(G.kurve, klein ? { b: G.ziele.d.t, w: G.ziele.d.t, w2: G.ziele.d.t } : { b: G.ziele.d.t, w: G.ziele.w.t, w2: G.ziele.v.t });
    gl.uniform2f(G.kurve.u.px, 1 / W, 1 / H); gl.uniform1f(G.kurve.u.r, Math.max(1.5, s.m * .42)); gl.uniform1f(G.kurve.u.gross, klein ? 0 : 1); malen();
  }
  /** @param {number} W @param {number} H @param {KofLage[]} dinge @param {number[]} feld @param {boolean} klein */
  function echtGl(W, H, dinge, feld, klein){
    const s = massstab(W, H, feld), sch = schale(klein), F = sch.feld, l = [...dinge].sort((a, b) => a.ebene - b.ebene);
    ziel('e', W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    if (textur(sch.f, 0)) { an(G.bild, {}); gl.uniform1i(G.bild.u.b, 0); gl.uniform1f(G.bild.u.a, 1); platz(G.bild, s, W, H, F[0] + F[2] / 2, F[1] + F[3] / 2, F[2], F[3], 0, klein ? 1 : 1.3); /* der Tisch reicht ueber das Bild hinaus: seine Buerstenstriche laufen am Rand einfach weiter */ }
    l.forEach((d, i) => {
      const q = D().dinge[d.id], f = q && datei(d.id, 'f', klein), a = d.alpha === undefined ? 1 : d.alpha;
      if (!f || !a || !textur(f, 0)) return;
      const hh = (q.hoch || 10) * .62 + 1.5 + i * .9;
      an(G.schatten, {}); gl.uniform1i(G.schatten.u.b, 0);
      for (const [weit, wh, st] of klein ? [[.7, .05, .6]] : [[1, .028, .60], [.2, .06, .38]]) { gl.uniform2f(G.schatten.u.wh, wh * hh * 1.7 / q.b, wh * hh * 1.7 / q.h); gl.uniform1f(G.schatten.u.st, st * a); platz(G.schatten, s, W, H, d.x - LAMPE[0] / LAMPE[2] * hh * weit, d.y - LAMPE[1] / LAMPE[2] * hh * weit, q.b, q.h, d.dreh, 1.4); }
      an(G.lampe, {}); const n = !klein && textur(datei(d.id, 'l', false), 1);
      // Ohne Lichtbild muss Platz 1 trotzdem etwas anderes halten als das Bild, in das gemalt wird: sonst verwirft die Karte den Aufruf, und nur der Schatten bleibt.
      if (!n) textur(f, 1);
      textur(f, 0);
      gl.uniform1i(G.lampe.u.b, 0); gl.uniform1i(G.lampe.u.n, 1); gl.uniform1f(G.lampe.u.hat, n ? 1 : 0); gl.uniform1f(G.lampe.u.a, a);
      platz(G.lampe, s, W, H, d.x, d.y, q.b, q.h, d.dreh);
    });
    gl.disable(gl.BLEND);
  }
  /** @param {number} W @param {number} H @param {KofLage[]} dinge @param {KofBildWunsch} o @returns {HTMLCanvasElement|null} */
  function leinwand(W, H, dinge, o = {}){
    if (!D() || !glStart() || !glc) return null;
    const klein = !!o.klein, feld = o.feld || schale(klein).feld, kipp = o.kipp || [0, 0], k = o.modus === 'echt' ? 1 : o.modus === 'kante' ? Math.max(0, Math.min(1, o.kante || 0)) : 0;
    if (glc.width !== W || glc.height !== H) { glc.width = W; glc.height = H; G.key.x = G.key.e = ''; }
    // Was noch laedt, gehoert mit in den Schluessel: sonst bliebe ein Loch stehen, bis sich der Koffer aendert.
    const ids = dinge.map(d => d.id), key = JSON.stringify([W, H, klein, feld, dinge.map(d => [d.id, d.x, d.y, d.dreh, d.ebene, d.alpha])]);
    /** @param {string[]} l */ const stand = l => l.map(f => bild(f).da ? 1 : 0).join('');
    if (k < 1) { const kk = key + kipp + stand(dateien(ids, { klein, nur: 'd' })); ziel('x', W, H); if (G.key.x !== kk) { roentgenGl(W, H, dinge, feld, klein, kipp); G.key.x = kk; } }
    if (k > 0) { const kk = key + stand(dateien(ids, { klein, nur: 'f' }).concat(klein ? [] : ids.filter(id => D().dinge[id]).map(id => datei(id, 'l', false)))); ziel('e', W, H); if (G.key.e !== kk) { echtGl(W, H, dinge, feld, klein); G.key.e = kk; } }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.disable(gl.BLEND);
    const s = W / H, weit = s / 2 + .12;
    // Ohne Roentgenbild (alles echt) steht das echte Bild auch auf dem ersten Platz: leere Texturen warnen.
    an(G.misch, { x: G.ziele[k < 1 ? 'x' : 'e'].t, e: G.ziele[k > 0 ? 'e' : 'x'].t });
    gl.uniform1f(G.misch.u.k, k <= 0 ? -9 : k >= 1 ? 9 : (k * 2 - 1) * weit); gl.uniform1f(G.misch.u.s, s); gl.uniform1f(G.misch.u.t, o.t || 0); malen();
    return glc;
  }

  /* ── 2D ── */
  /** @type {Float32Array[]|null} */ let tafeln = null;
  /** @type {HTMLCanvasElement|null} */ let neben = null;
  /** @param {HTMLCanvasElement} c @param {KofLage[]} dinge @param {number[]} feld @param {boolean} klein */
  function roentgen2d(c, dinge, feld, klein){
    neben = neben || document.createElement('canvas');
    neben.width = c.width; neben.height = c.height;
    const x = /** @type {CanvasRenderingContext2D} */ (neben.getContext('2d', { willReadFrequently: true })), s = massstab(c.width, c.height, feld), F = schale(klein).feld;
    x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.globalCompositeOperation = 'multiply';
    /** @param {string} n @param {number} px @param {number} py @param {number} b @param {number} h @param {number} dreh */
    const leg = (n, px, py, b, h, dreh) => { const q = bild(n); if (!q.da) return; x.setTransform(s.m, 0, 0, s.m, s.x + px * s.m, s.y + py * s.m); x.rotate(dreh * Math.PI / 180); x.drawImage(q.img, -b / 2, -h / 2, b, h); };
    leg(schale(klein).d, F[0] + F[2] / 2, F[1] + F[3] / 2, F[2], F[3], 0);
    dinge.forEach(d => { const q = D().dinge[d.id]; if (!q) return; x.globalAlpha = d.alpha === undefined ? 1 : d.alpha; leg(datei(d.id, 'd', klein), d.x, d.y, q.b, q.h, d.dreh); });
    x.globalAlpha = 1; x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over';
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
  function echt2d(x, c, dinge, feld, klein){
    const s = massstab(c.width, c.height, feld), k = schale(klein), b = bild(k.f);
    if (b.da) { x.setTransform(s.m, 0, 0, s.m, s.x, s.y); x.drawImage(b.img, k.feld[0], k.feld[1], k.feld[2], k.feld[3]); }
    [...dinge].sort((p, q) => p.ebene - q.ebene).forEach(d => {
      const q = D().dinge[d.id], f = q && bild(datei(d.id, 'f', klein)), hh = (q && q.hoch) || 10;
      if (!f || !f.da) return;
      // Der Schatten haengt an der Lampe, nicht am Ding: Canvas dreht ihn nicht mit.
      x.shadowColor = 'rgba(12,8,4,.62)'; x.shadowBlur = s.m * (1.6 + hh * .1); x.shadowOffsetX = s.m * hh * .07; x.shadowOffsetY = s.m * hh * .11;
      x.globalAlpha = d.alpha === undefined ? 1 : d.alpha;
      x.setTransform(s.m, 0, 0, s.m, s.x + d.x * s.m, s.y + d.y * s.m); x.rotate(d.dreh * Math.PI / 180); x.drawImage(f.img, -q.b / 2, -q.h / 2, q.b, q.h);
    });
    x.globalAlpha = 1; x.shadowColor = 'transparent'; x.setTransform(1, 0, 0, 1, 0, 0);
  }

  return {
    get pfad(){ return pfad; }, set pfad(p){ pfad = p; },
    laden, leinwand,
    /** Rechnet die Grafikkarte? */
    get gl(){ return !!D() && glStart(); },
    /** Laedt je Aufruf hoechstens ein fertiges Bild auf die Grafikkarte. Falsch, wenn nichts mehr zu tun ist.
     *  @param {string[]} ids @param {{klein?:boolean}} [o] */
    vorwaermen(ids, o = {}){
      if (!D() || !glStart()) return false;
      const k = !!o.klein, l = dateien(ids, { klein: k }).concat(k ? [] : [schale(false).bodenD, schale(false).deckelD, ...ids.filter(id => D().dinge[id]).map(id => datei(id, 'l', false))]).filter(Boolean);
      const n = l.find(f => bilder[f] && bilder[f].da && !G.tex[f]);
      if (n) textur(n, 0);
      return !!n;
    },
    /** Sind alle Bilder da? @param {string[]} ids @param {{klein?:boolean, nur?:'d'|'f'}} [o] */
    bereit(ids, o = {}){ return !!D() && dateien(ids, o).every(f => bilder[f] && bilder[f].da); },
    /** Adresse eines einzelnen Bilds, fuer <img>. @param {string} id @param {'d'|'f'} art @param {boolean} [klein] */
    adresse(id, art, klein){ return pfad + D().ordner + datei(id, art, !!klein); },
    /** Das Farbbild selbst, fuer drawImage; null, solange es laedt. @param {string} id @param {boolean} [klein] */
    foto(id, klein){ const b = D() && D().dinge[id] ? bild(datei(id, 'f', !!klein)) : null; return b && b.da ? b.img : null; },
    /** Alles auf der Grafikkarte freigeben (Beamerfenster nach dem Spiel). */
    aufraeumen(){ if (G) { Object.values(G.tex).forEach(t => gl.deleteTexture(t)); Object.values(G.ziele).forEach((/** @type {any} */ z) => { gl.deleteTexture(z.t); gl.deleteFramebuffer(z.f); }); G.tex = {}; G.ziele = {}; G.key = { x: '', e: '' }; } },
    /** Zahl der Texturen, fuer die Pruefung. */
    get bericht(){ return G ? { texturen: Object.keys(G.tex).length, ziele: Object.keys(G.ziele).length } : null; },
    /** @param {HTMLCanvasElement} c @param {KofLage[]} dinge @param {KofBildWunsch} [o] */
    zeichne(c, dinge, o = {}){
      const x = c.getContext('2d'), modus = o.modus || 'roentgen', klein = !!o.klein;
      if (!x || !D() || !c.width || !c.height) return;
      const feld = o.feld || schale(klein).feld;
      x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
      const fertig = o.ohneGl ? null : leinwand(c.width, c.height, dinge, { ...o, feld });
      if (fertig) { x.clearRect(0, 0, c.width, c.height); x.drawImage(fertig, 0, 0); return; }
      const k = modus === 'echt' ? 1 : modus === 'kante' ? Math.max(0, Math.min(1, o.kante || 0)) : 0, schraeg = c.height * .16, w = (1 - k) * (c.width + schraeg);
      x.clearRect(0, 0, c.width, c.height);
      if (k < 1) x.drawImage(roentgen2d(c, dinge, feld, klein), 0, 0);
      if (k <= 0) return;
      x.save();
      if (k < 1) { x.beginPath(); x.moveTo(w, 0); x.lineTo(c.width + schraeg, 0); x.lineTo(c.width + schraeg, c.height); x.lineTo(w - schraeg, c.height); x.clip(); x.clearRect(0, 0, c.width, c.height); }
      echt2d(x, c, dinge, feld, klein);
      x.restore();
      if (k < 1) { x.save(); x.lineCap = 'round'; [[.05, 'rgba(255,240,205,.16)'], [.018, 'rgba(255,244,220,.5)'], [.005, '#fff']].forEach(([b, f]) => { x.strokeStyle = /** @type {string} */ (f); x.lineWidth = c.width * /** @type {number} */ (b); x.beginPath(); x.moveTo(w, 0); x.lineTo(w - schraeg, c.height); x.stroke(); }); x.restore(); }
    },
  };
})();
