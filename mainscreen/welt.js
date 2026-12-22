/* Echtes Material hinter den Design-Richtungen, vom Beamerfenster SELBST gerechnet (BAUPLAN 4.8).

   David 2026-12-22: „du sollst nicht einfach etwas was da is mit was ersetzen, du sollst die
   vorhandenen themes aufwerten". Aufbau, Schrift und Farben einer Richtung bleiben also, wie
   sie sind; dahinter steht statt eines Farbverlaufs eine Wand aus echtem Material, und die
   leuchtenden Teile der Show beleuchten sie.

   So kommt das Licht zustande: abgetastet() liest aus dem gespiegelten DOM, was leuchtet
   (farbiger Rand oder Text MIT Schein, box-shadow/text-shadow). Keine Liste je Show - was
   eine Show neu anzuendet, zuendet hier mit, samt Flackern beim Start.

   Rechnung, billig genug fuer schwache Rechner:
   1. Material (Farbe, Relief) wird einmal je Fenstergroesse gebacken.
   2. Licht aller Quellen in Viertelaufloesung: Helligkeit und mittlere Richtung.
   3. Voll aufgeloest nur noch: Material x Licht, Dunst.
   4. Eigene Ebene UEBER der Seite, rein additiv (Deckkraft 0): Roehre mit weissem Kern.

   Ohne WebGL2 oder mit „Bewegung reduzieren" bleibt der bisherige Hintergrund. */
(function () {
  'use strict';
  var html = document.documentElement, MAX = 72;
  var KOPF = '#version 300 es\nprecision highp float;\n';
  var RAUSCH = 'float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}' +
    'float ra(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}' +
    'float wo(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*ra(p);p=p*2.03+7.1;a*=.5;}return s;}';

  /* Je Richtung ein Stoff. hoehe(p) in Pixeln eines 720er Bilds, farbe(p,h) dazu.
     grund = Licht ohne Quelle, glanz = wie speckig, dunst = Rauch in der Luft. */
  var STOFFE = {
    /* Neon-Bar: russige Ziegel, Putzreste, Leitungsrohre an den Raendern. */
    K: { grund: [.013, .009, .013], glanz: .5, dunst: .05, kraft: .62, aus: '.strike-pip:not(.lit), .tile:not(.open), .jeopardy-cell:not(.used), .wwm-rung',
      glsl: 'vec4 st(vec2 p){p+=vec2(ra(p*.06)-.5,ra(p*.06+40.)-.5)*3.;float z=floor(p.y/27.);p.x+=mod(z,2.)*39.+h1(vec2(z,3.))*7.;vec2 n=vec2(floor(p.x/78.),z),q=vec2(p.x-n.x*78.,p.y-z*27.);vec2 d=min(q,vec2(78.,27.)-q);return vec4(n,min(d.x,d.y)-1.8-1.6*wo(p*.16),q.x);}' +
        'float putz(vec2 p){float r=min(p.x,uG.x-p.x)/uG.x;return smoothstep(.0,.035,wo(p*.0085+3.)+.30*wo(p*.05)-.66-r*.34);}' +
        'float rohr(vec2 p,float x,float r){float d=abs(p.x-x);return d<r?sqrt(1.-d*d/(r*r))*r:0.;}' +
        'float muffe(vec2 p,float x,float r){float y=abs(mod(p.y+90.,238.)-119.);return y<9.?rohr(p,x,r+3.5):0.;}' +
        'float rohre(vec2 p){return max(max(rohr(p,16.,8.),muffe(p,16.,8.)),max(rohr(p,uG.x-13.,5.),muffe(p,uG.x-13.,5.)));}' +
        'float hoehe(vec2 p){float o=rohre(p);if(o>0.)return o*1.5+10.;vec4 s=st(p);float k=h1(s.xy),b=smoothstep(0.,3.6,s.z)*(5.+2.4*k)+(wo(p*.22)-.5)*3.4*smoothstep(0.,2.,s.z)+(h1(s.xy+9.)-.5)*(s.w-39.)*.035;b-=smoothstep(.70,.78,ra(p*.11+k*9.))*2.2;b+=(ra(p*1.1)-.5)*.8;float u=putz(p);return mix(b,8.6+wo(p*.05)*2.+ra(p*.5)*.5,u);}' +
        'vec3 farbe(vec2 p,float h){if(rohre(p)>0.){float r=wo(p*vec2(.3,.07));return mix(vec3(.30,.28,.27),vec3(.24,.10,.05),smoothstep(.5,.66,r));}vec4 s=st(p);float k=h1(s.xy+2.),r=wo(p*.09+k*30.);vec3 z=mix(vec3(.36,.145,.105),vec3(.23,.10,.085),k);z=mix(z,vec3(.44,.24,.16),step(.86,h1(s.xy+5.))*.6);z*=.62+.75*r;vec3 f=vec3(.30,.27,.245)*(.7+.5*wo(p*.3));vec3 c=mix(f,z,smoothstep(-.4,1.4,s.z));c*=mix(1.,.42,smoothstep(.42,.72,wo(p*vec2(.012,.005)+20.)));return mix(c,vec3(.34,.31,.285)*(.72+.5*wo(p*.04)),putz(p));}' }
  };

  var VS = KOPF + 'in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  function backe(s) { return KOPF + 'uniform vec2 uG;uniform float uM;layout(location=0)out vec4 f0;layout(location=1)out vec4 f1;' + RAUSCH + s.glsl +
    'void main(){vec2 p=vec2(gl_FragCoord.x,uG.y*uM-gl_FragCoord.y)/uM;float e=.55,h=hoehe(p);vec2 d=vec2(hoehe(p+vec2(e,0.))-h,hoehe(p+vec2(0.,e))-h)/e;float t=0.;for(int i=0;i<10;i++){float w=float(i)*2.4;vec2 o=vec2(cos(w),sin(w))*(2.+float(i)*.9);t+=max(0.,hoehe(p+o)-h-.6)/length(o);}vec3 n=normalize(vec3(-d*.85,1.));f0=vec4(farbe(p,h),clamp(1.-t*.085,.18,1.));f1=vec4(n.xy*.5+.5,clamp(h/26.,0.,1.),1.);}'; }
  /* uR: Mitte, halbe Breite/Hoehe. uF: Farbe x Staerke, Eckradius (<0: gefuellte Flaeche, Text). */
  var LICHT = KOPF + 'uniform vec2 uG;uniform vec2 uZ;uniform int uN;uniform vec4 uR[' + MAX + '];uniform vec4 uF[' + MAX + '];layout(location=0)out vec4 f0;layout(location=1)out vec4 f1;' +
    'void main(){vec2 p=vec2(gl_FragCoord.x,uZ.y-gl_FragCoord.y)/uZ*uG;vec3 e=vec3(0.);vec2 r=vec2(0.);float s=0.;for(int i=0;i<uN;i++){vec4 b=uR[i];float ro=max(uF[i].w,0.);vec2 q=p-b.xy,a=abs(q)-b.zw+ro;float d=length(max(a,0.))+min(max(a.x,a.y),0.)-ro;vec2 g=a.x>0.&&a.y>0.?normalize(a):(a.x>a.y?vec2(1.,0.):vec2(0.,1.));g*=sign(q);' +
    'if(uF[i].w<0.){d=max(d,0.);}float z=uF[i].w<0.?26.:13.,w=(d*d+z*z),l=z/w*8.+.075*exp(-abs(d)/120.);vec2 ri=-g*d/sqrt(w);float m=max(uF[i].r,max(uF[i].g,uF[i].b))*l;e+=uF[i].rgb*l;r+=ri*m;s+=m;}f0=vec4(e,1.);f1=vec4(r/max(s,1e-4),s,1.);}';
  var WAND = KOPF + 'uniform vec2 uG,uZ;uniform float uT,uGlanz,uDunst;uniform vec3 uGrund;uniform sampler2D tA,tN,tE,tR;out vec4 o;' + RAUSCH +
    'void main(){vec2 uv=gl_FragCoord.xy/uZ,p=vec2(uv.x,1.-uv.y)*uG;vec4 a=texture(tA,uv),b=texture(tN,uv);vec3 e=texture(tE,uv).rgb;vec2 r=texture(tR,uv).xy;vec2 xy=b.xy*2.-1.;vec3 n=vec3(xy,sqrt(max(0.,1.-dot(xy,xy))));vec3 l=normalize(vec3(r,max(.16,sqrt(max(0.,1.-dot(r,r))))));' +
    'float di=max(0.,dot(n,l)),sp=pow(max(0.,dot(n,normalize(l+vec3(0.,0.,1.)))),26.)*uGlanz;vec2 k=(uv-.5)*vec2(1.1,1.);vec3 c=a.rgb*(e*(di*1.5+.10)+uGrund*(.6+.4*n.y*-1.+.4)*2.6)*a.a+e*sp*.16*a.a;' +
    'float f=wo(p*.0042+vec2(uT*.018,uT*-.011)+wo(p*.007-uT*.01)*1.3);c+=(e+uGrund*.8)*uDunst*smoothstep(.28,.85,f);c*=1.-.55*pow(length(k)*1.32,3.2);c=1.-exp(-c*1.2);c*=c*.35+.75;c=pow(c,vec3(1./2.2));c+=(h1(gl_FragCoord.xy+fract(uT)*91.)-.5)*.014;o=vec4(c,1.);}';
  /* Roehre: weisser Kern, farbige Glut, Glasreflex oben links, Halter aus Draht. */
  var ROHR = KOPF + 'uniform vec2 uG,uZ;uniform vec4 uB,uC;out vec4 o;void main(){vec2 p=vec2(gl_FragCoord.x,uZ.y-gl_FragCoord.y)/uZ*uG;if(uC.w<0.)discard;vec2 q=p-uB.xy,a=abs(q)-uB.zw+uC.w;float d=length(max(a,0.))+min(max(a.x,a.y),0.)-uC.w+1.2,m=max(uC.r,max(uC.g,uC.b))*1.6;if(m<.001){/* Roehre ohne Strom: graues Glas */float g=smoothstep(2.6,1.4,abs(d));o=vec4(vec3(.085,.09,.10)*g+vec3(.20)*smoothstep(1.,.2,abs(d+.9))*.6*g,0.);return;}vec3 f=uC.rgb/max(m/1.6,.001);float i=min(m,2.6);' +
    'float k=smoothstep(2.1,.5,abs(d)),g=smoothstep(4.2,1.8,abs(d)),s=exp(-abs(d)/7.)*.42+exp(-abs(d)/26.)*.13;vec3 c=mix(f,vec3(1.),.72)*k*min(i,1.)+f*g*.55*i+f*s*i;c+=vec3(.5)*smoothstep(.9,.2,abs(d+1.9))*.22*min(i,1.);o=vec4(c,0.);}';

  function programm(gl, fs) { var p = gl.createProgram(); [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]].forEach(function (x) { var s = gl.createShader(x[0]); gl.shaderSource(s, x[1]); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); }); gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p); var u = {}; for (var i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { var a = gl.getActiveUniform(p, i).name.replace('[0]', ''); u[a] = gl.getUniformLocation(p, a); } return { p: p, u: u }; }
  function ziele(gl, w, h, fein, n) { var f = gl.createFramebuffer(), t = []; gl.bindFramebuffer(gl.FRAMEBUFFER, f); for (var i = 0; i < n; i++) { t[i] = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t[i]); gl.texStorage2D(gl.TEXTURE_2D, 1, fein ? gl.RGBA16F : gl.RGBA8, w, h); [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(function (k) { gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR); }); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, t[i], 0); } gl.drawBuffers(t.map(function (_, i) { return gl.COLOR_ATTACHMENT0 + i; })); return { f: f, t: t, w: w, h: h, weg: function () { t.forEach(function (x) { gl.deleteTexture(x); }); gl.deleteFramebuffer(f); } }; }
  function leinwand(id, z, alpha) { var c = document.createElement('canvas'); c.id = id; c.setAttribute('data-nur-beamer', ''); c.style.cssText = 'position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:' + z; var gl = c.getContext('webgl2', { alpha: alpha, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance' }); if (!gl) throw new Error('kein WebGL2'); var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); return { c: c, gl: gl }; }

  var welt = null, tot = false, quellen = [], bekannt = new WeakMap(), nr = 0, schmutzig = true, erster = true;

  function rgb(s) { var m = /rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)(?:[,/ ]+([\d.]+))?/.exec(s || ''); if (m) return m[4] === '0' || Number(m[4]) < .25 ? null : [m[1] / 255, m[2] / 255, m[3] / 255]; m = /color\(srgb ([\d.]+) ([\d.]+) ([\d.]+)(?: \/ ([\d.]+))?/.exec(s || ''); return m && !(Number(m[4]) < .25) ? [+m[1], +m[2], +m[3]] : null; }
  function satt(c) { var a = Math.max.apply(0, c), b = Math.min.apply(0, c); return a > .35 && (a - b) / a > .22; }
  function linear(c) { return c.map(function (x) { return Math.pow(x, 2.2); }); }
  function schein(s) { return s && s !== 'none' && !/inset/.test(s.split(/,(?![^(]*\))/)[0]) ? rgb(s) : null; }

  /** Alles, was im sichtbaren Bild leuchtet. */
  function abtasten() {
    var l = [], H = innerHeight, m = 720 / H, jetzt = performance.now() / 1000;
    function dazu(el, art, x, y, w, h, c, ro, st) { if (w < 3 || h < 1 || y > H || y + h < 0 || x > innerWidth || x + w < 0) return; var k = bekannt.get(el); if (!k) bekannt.set(el, k = {}); var e = k[art], f = c.map(function (q) { return Math.round(q * 9); }).join(); if (!e || e.f !== f || jetzt - e.da > .6) e = k[art] = { t: erster ? jetzt - 9 : jetzt + Math.random() * .06, f: f, nr: nr++ }; e.da = jetzt; l.push({ e: e, r: [(x + w / 2) * m, (y + h / 2) * m, w / 2 * m, h / 2 * m], c: linear(c), ro: ro < 0 ? -1 : Math.min(ro * m, w / 2 * m, h / 2 * m), st: st, gross: w * h }); }
    document.querySelectorAll('.screen.active, .iryo-logo, #logo, header, .jeopardy-overlay, #jeopardy-clue-ov, .welcome-overlay, .tut-overlay').forEach(function (wz) {
      if (!wz.getClientRects().length) return; var alle = [wz].concat(Array.prototype.slice.call(wz.querySelectorAll('*')));
      for (var i = 0; i < alle.length && i < 900; i++) { var el = alle[i], r = el.getBoundingClientRect(); if (!r.width || !r.height) continue; var s = getComputedStyle(el); if (s.visibility === 'hidden' || Number(s.opacity) < .3) continue; var op = Number(s.opacity), b = schein(s.boxShadow), rc = rgb(s.borderTopColor), c;
        if (b && r.width > 14) { c = rc && parseFloat(s.borderTopWidth) > 0 && satt(rc) ? rc : satt(b) ? b : null; var nurUnten = c && !(parseFloat(s.borderTopWidth) > 0) && parseFloat(s.borderBottomWidth) > 0 && satt(rgb(s.borderBottomColor) || c); if (nurUnten) dazu(el, 'r', r.left, r.bottom - 3, r.width, 3, b, 1.5, .8 * op); else if (c) dazu(el, 'r', r.left, r.top, r.width, r.height, satt(b) && !satt(c) ? b : c, r.height < 7 ? 0 : parseFloat(s.borderTopLeftRadius) * (/%/.test(s.borderTopLeftRadius) ? r.height / 100 : 1) || 0, .95 * op); }
        ['::before', '::after'].forEach(function (q) { var a = getComputedStyle(el, q); if (a.content === 'none' || a.position !== 'absolute') return; var d = schein(a.boxShadow); if (d && satt(d)) { var w = parseFloat(a.width), h = parseFloat(a.height); if (w > 20 && h > 0) dazu(el, q, r.left + (parseFloat(a.left) || 0), r.top + (parseFloat(a.top) || 0), w, h, d, Math.min(h / 2, parseFloat(a.borderTopLeftRadius) || 0), .9); } });
        var t = schein(s.textShadow) || (/drop-shadow/.test(s.filter) && rgb(s.filter)); if (t && satt(t)) { var kn = null; for (var n = el.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && n.nodeValue.trim()) { kn = n; break; } if (kn) { var g = document.createRange(); g.selectNodeContents(el); var q = g.getBoundingClientRect(); dazu(el, 't', q.left, q.top + q.height * .25, q.width, q.height * .5, t, -1, Math.min(1.5, .55 + q.height / 90) * op); } else if (el.tagName === 'IMG' || el.tagName === 'svg') dazu(el, 't', r.left, r.top, r.width, r.height, t, -1, .8); }
      }
    });
    /* Roehren ohne Strom: verdeckte Felder sieht man, sie leuchten nur nicht. */
    var s0 = welt && STOFFE[welt.key].aus; if (s0) document.querySelectorAll('.screen.active :is(' + s0 + ')').forEach(function (el) { var r = el.getBoundingClientRect(); if (r.width > 20 && r.height > 8 && !l.some(function (q) { return q.ro >= 0 && Math.abs(q.r[0] - (r.left + r.width / 2) * m) < 3 && Math.abs(q.r[1] - (r.top + r.height / 2) * m) < 3; })) l.push({ e: { t: 0, nr: 0 }, r: [(r.left + r.width / 2) * m, (r.top + r.height / 2) * m, r.width / 2 * m - 1, r.height / 2 * m - 1], c: [0, 0, 0], ro: Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) * m || 6, r.height / 2 * m), st: 0, gross: 0 }); });
    if (l.length > MAX) l.sort(function (a, b) { return b.gross * b.st - a.gross * a.st; }).length = MAX; quellen = l; erster = false;
  }
  /** Anspringen einer Roehre: zweimal zucken, zu hell werden, sich beruhigen. */
  function zuendung(a) { if (a < 0) return 0; if (a < .05) return 1.5; if (a < .11) return .05; if (a < .17) return .9; if (a < .27) return .08; return 1 + 3.4 * Math.exp(-(a - .27) * 2.8); }

  function Welt(key) {
    var s = STOFFE[key], u = leinwand('welt-unten', -1, false), o = leinwand('welt-oben', 90, true), gl = u.gl, go = o.gl; if (!gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) throw new Error('keine Gleitkomma-Ziele');
    var pB = programm(gl, backe(s)), pL = programm(gl, LICHT), pW = programm(gl, WAND), pR = programm(go, ROHR), M = null, L = null, G = [1280, 720], t0 = performance.now(), aus = false, faktor = 1, zeit = 0, last = 0, lang = 0;
    document.body.insertBefore(u.c, document.body.firstChild); document.body.appendChild(o.c); go.enable(go.BLEND); go.blendFunc(go.ONE, go.ONE);
    function groesse() { var px = Math.min(window.devicePixelRatio || 1, 2) * faktor, w = Math.min(1920, Math.round(innerWidth * px)), h = Math.round(w * innerHeight / innerWidth); u.c.width = o.c.width = w; u.c.height = o.c.height = h; G = [innerWidth / innerHeight * 720, 720]; if (M) { M.weg(); L.weg(); } M = ziele(gl, w, h, false, 2); gl.viewport(0, 0, w, h); gl.useProgram(pB.p); gl.uniform2f(pB.u.uG, G[0], G[1]); gl.uniform1f(pB.u.uM, h / 720); gl.drawArrays(gl.TRIANGLES, 0, 3); L = ziele(gl, Math.ceil(w / 4), Math.ceil(h / 4), true, 2); schmutzig = true; }
    function bild(n) {
      if (aus) return; requestAnimationFrame(bild); if (n - last < 30) return; var dt = n - last; last = n; if (schmutzig) { schmutzig = false; abtasten(); }
      /* Zu langsam: Aufloesung senken, das sieht man einer Wand kaum an. */
      if (n - t0 > 3000 && dt < 1000) { lang = lang * .97 + dt * .03; if (lang > 48 && faktor > .5) { faktor *= .75; lang = 30; groesse(); } }
      male((n - t0) / 1000, n / 1000);
    }
    function male(t, jetzt) {
      var R = new Float32Array(MAX * 4), F = new Float32Array(MAX * 4), N = quellen.length; quellen.forEach(function (q, i) { var a = jetzt - q.e.t, w = q.st * s.kraft * zuendung(a) * (1 + .025 * Math.sin(jetzt * 61 + q.e.nr * 2.1)); /* ab und zu hat eine Roehre einen Wackler */ var z = Math.floor(jetzt / 1.7), x = Math.sin((z + q.e.nr * 37) * 78.233) * 43758.5; if (x - Math.floor(x) > .985 && jetzt / 1.7 - z < .16) w *= Math.sin(jetzt * 90) > 0 ? .25 : 1; R.set(q.r, i * 4); F.set([q.c[0] * w, q.c[1] * w, q.c[2] * w, q.ro], i * 4); });
      gl.bindFramebuffer(gl.FRAMEBUFFER, L.f); gl.viewport(0, 0, L.w, L.h); gl.useProgram(pL.p); gl.uniform2f(pL.u.uG, G[0], G[1]); gl.uniform2f(pL.u.uZ, L.w, L.h); gl.uniform1i(pL.u.uN, N); gl.uniform4fv(pL.u.uR, R); gl.uniform4fv(pL.u.uF, F); gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, u.c.width, u.c.height); gl.useProgram(pW.p); [M.t[0], M.t[1], L.t[0], L.t[1]].forEach(function (x, i) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x); }); gl.uniform1i(pW.u.tA, 0); gl.uniform1i(pW.u.tN, 1); gl.uniform1i(pW.u.tE, 2); gl.uniform1i(pW.u.tR, 3); gl.uniform2f(pW.u.uG, G[0], G[1]); gl.uniform2f(pW.u.uZ, u.c.width, u.c.height); gl.uniform1f(pW.u.uT, t); gl.uniform1f(pW.u.uGlanz, s.glanz); gl.uniform1f(pW.u.uDunst, s.dunst); gl.uniform3fv(pW.u.uGrund, s.grund); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.activeTexture(gl.TEXTURE0);
      go.viewport(0, 0, o.c.width, o.c.height); go.disable(go.SCISSOR_TEST); go.clearColor(0, 0, 0, 0); go.clear(go.COLOR_BUFFER_BIT); go.enable(go.SCISSOR_TEST); go.useProgram(pR.p); go.uniform2f(pR.u.uG, G[0], G[1]); go.uniform2f(pR.u.uZ, o.c.width, o.c.height); var f = o.c.height / 720; for (var i = 0; i < N; i++) { if (F[i * 4 + 3] < 0) continue; var x = R[i * 4], y = R[i * 4 + 1], w = R[i * 4 + 2] + 60, h = R[i * 4 + 3] + 60; go.scissor(Math.floor((x - w) * f), Math.floor((720 - y - h) * f), Math.ceil(2 * w * f), Math.ceil(2 * h * f)); go.uniform4fv(pR.u.uB, R.subarray(i * 4, i * 4 + 4)); go.uniform4fv(pR.u.uC, F.subarray(i * 4, i * 4 + 4)); go.drawArrays(go.TRIANGLES, 0, 3); }
    }
    this.key = key; this.abtasten = abtasten; this.groesse = groesse; this.male = male; this.weg = function () { aus = true; [u, o].forEach(function (x) { x.c.remove(); var e = x.gl.getExtension('WEBGL_lose_context'); if (e) e.loseContext(); }); html.classList.remove('welt-an'); };
    u.c.addEventListener('webglcontextlost', function () { if (!aus) aufgeben('Grafikkontext verloren'); }); groesse(); html.classList.add('welt-an'); requestAnimationFrame(bild); void zeit;
  }
  function aufgeben(g) { console.warn('Welt aus:', g); tot = true; if (welt) { welt.weg(); welt = null; } html.classList.remove('welt-an'); }
  function pruefen() {
    if (tot) return; var k = html.getAttribute('data-theme') || '', soll = STOFFE[k] && document.querySelector('.screen.active') && !html.classList.contains('jury3d') ? k : '';
    if ((welt ? welt.key : '') === soll) return; if (welt) { welt.weg(); welt = null; } if (soll) { erster = true; try { welt = new Welt(soll); window.__welt = welt; } catch (e) { document.querySelectorAll('#welt-unten,#welt-oben').forEach(function (c) { c.remove(); }); aufgeben(e && e.message); } }
  }
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  new MutationObserver(pruefen).observe(html, { attributes: true, attributeFilter: ['data-theme', 'class'] });
  function an() { pruefen(); new MutationObserver(function () { schmutzig = true; if (!welt) pruefen(); }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'style'], characterData: true }); setInterval(function () { schmutzig = true; }, 400); /* CSS-Uebergaenge melden sich nicht */ }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', an); else an();
  var gr; addEventListener('resize', function () { clearTimeout(gr); gr = setTimeout(function () { if (welt) welt.groesse(); }, 200); });
})();
