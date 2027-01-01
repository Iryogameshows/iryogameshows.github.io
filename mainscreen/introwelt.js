/* Raeumliche Kulissen hinter den Intros, vom Beamerfenster SELBST gerechnet (BAUPLAN 4.8).

   Das Hauptfenster schreibt an #kg-overlay, welches Intro laeuft und nach welchem Takt
   (data-film, data-takt, js/intro.js). Der Spiegel bringt es her, hier kommt eine Leinwand
   HINTER Texte und Titel in dieselbe Kamera (.pt-cam) - Wackler und Zooms gelten fuer beides.
   Die Kulissen stehen in introkulissen.js.

   Uebersetzt wird im Hintergrund und moeglichst vorher (data-intro am body: die Auswahl auf dem
   Einrichtungsbild). Ist die Kulisse beim Start noch nicht fertig, laeuft das Intro mit der
   flachen Kulisse los und die raeumliche blendet ein. Ohne WebGL2, mit „Bewegung reduzieren"
   oder bei einem Fehler bleibt es bei der flachen. */
(function () {
  'use strict';
  var K = window.INTRO_KULISSEN || {}, html = document.documentElement;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var KOPF = '#version 300 es\nprecision highp float;\nuniform vec2 uZ;uniform float uT,A;out vec4 aus;' +
    'float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float g01(float x){return clamp(x,0.,1.);}' +
    'float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}' +
    'float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n2(p);p=p*2.03+7.1;a*=.5;}return s*1.06;}';
  var VS = '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  var UEBER = 1.12;   // die Leinwand steht rundum 6 % ueber, sonst zeigt ein Kamerawackler ihren Rand

  function takte(json) { var t = {}, s = ''; try { t = JSON.parse(json || '{}'); } catch (e) {} Object.keys(t).forEach(function (k) { [].concat(t[k]).forEach(function (v, i) { if (typeof v === 'number') s += 'const float T_' + k + (Array.isArray(t[k]) ? i : '') + '=' + v.toFixed(3) + ';'; }); }); return s; }
  function Leinwand(davor) {
    var c = document.createElement('canvas'), gl = c.getContext('webgl2', { alpha: davor, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance' }); if (!gl) throw new Error('kein WebGL2');
    c.setAttribute('data-nur-beamer', ''); c.className = 'introwelt' + (davor ? ' davor' : ''); var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    this.c = c; this.gl = gl; this.par = gl.getExtension('KHR_parallel_shader_compile'); this.prog = {}; c.addEventListener('webglcontextlost', function () { aufgeben('Grafikkontext verloren'); });
  }
  Leinwand.prototype.uebersetze = function (key, fs) { if (this.prog[key]) return this.prog[key]; var gl = this.gl, p = gl.createProgram(), sh = [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]].map(function (x) { var s = gl.createShader(x[0]); gl.shaderSource(s, x[1]); gl.compileShader(s); gl.attachShader(p, s); return s; }); gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p); return this.prog[key] = { p: p, sh: sh, fertig: false }; };
  Leinwand.prototype.bereit = function (q) { var gl = this.gl; if (q.fertig) return true; if (this.par && !gl.getProgramParameter(q.p, this.par.COMPLETION_STATUS_KHR)) return false; if (!gl.getProgramParameter(q.p, gl.LINK_STATUS)) throw new Error(q.sh.map(function (s) { return gl.getShaderInfoLog(s) || ''; }).join('') + gl.getProgramInfoLog(q.p)); q.u = {}; ['uZ', 'uT', 'A'].forEach(function (n) { q.u[n] = gl.getUniformLocation(q.p, n); }); return q.fertig = true; };
  Leinwand.prototype.male = function (q, w, h, t, a) { var gl = this.gl, c = this.c; if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } gl.viewport(0, 0, w, h); gl.useProgram(q.p); gl.uniform2f(q.u.uZ, w, h); gl.uniform1f(q.u.uT, t); gl.uniform1f(q.u.A, a); gl.drawArrays(gl.TRIANGLES, 0, 3); };

  var hinten = null, vorn = null, tot = false, akt = null, faktor = .8, lauf = false;
  function quelle(k, takt) { return KOPF + takt + k.glsl + 'void main(){vec2 u=(gl_FragCoord.xy/uZ*2.-1.)*vec2(A,1.)*' + UEBER.toFixed(2) + ';vec3 c=max(szene(u,uT),0.);c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));c+=(h1(gl_FragCoord.xy+fract(uT)*91.)-.5)*.012;aus=vec4(c,1.);}'; }
  function schicht(k, takt) { return KOPF + takt + k.davor + 'void main(){vec2 u=(gl_FragCoord.xy/uZ*2.-1.)*vec2(A,1.);aus=clamp(davor(u,uT),0.,1.);}'; }
  function aufgeben(g) { console.warn('Introwelt aus:', String(g).slice(0, 900)); tot = true; if (akt) ende(); }
  function hole(film, takt) { var k = K[film], s = film + takt; if (!k) return null; hinten = hinten || new Leinwand(false); var r = { k: k, h: hinten.uebersetze(s, quelle(k, takt)), v: null }; if (k.davor) { vorn = vorn || new Leinwand(true); r.v = vorn.uebersetze(s, schicht(k, takt)); } return r; }

  function ende() { html.classList.remove('introwelt-an'); html.removeAttribute('data-kulisse'); [hinten, vorn].forEach(function (l) { if (l) l.c.remove(); }); akt = null; }
  function zeit() { return typeof window.__introZeit === 'number' ? window.__introZeit : (performance.now() - akt.t0) / 1000; }
  function male() { if (!akt || !akt.an) return; var px = Math.min(window.devicePixelRatio || 1, 1.5), f = window.__weltFest ? 1 : faktor * px, w = Math.min(1920, /* nie unter 1280 Punkten, sonst zerfaellt das Bild */ Math.max(Math.min(1280, innerWidth), Math.round(innerWidth * f))), h = Math.round(w * innerHeight / innerWidth), a = innerWidth / innerHeight, t = zeit(); hinten.male(akt.q.h, w, h, t, a); if (akt.q.v) vorn.male(akt.q.v, Math.round(innerWidth * Math.min(px, 1)), Math.round(innerHeight * Math.min(px, 1)), t, a); }
  var letzt = 0, lang = 16;
  function bild(n) {
    if (!akt) { lauf = false; return; } requestAnimationFrame(bild);
    try {
      if (!akt.an) { if (!hinten.bereit(akt.q.h) || (akt.q.v && !vorn.bereit(akt.q.v))) return; akt.an = true; einhaengen(); }
      male();
    } catch (e) { return aufgeben(e && e.message); }
    var d = n - letzt; letzt = n; if (d < 500 && !window.__weltFest) { lang = lang * .92 + d * .08; if (lang > 26 && faktor > .3) { faktor *= .82; lang = 16; } }   // zu langsam: groeber rechnen
  }
  function einhaengen() {
    var ov = akt.ov, wurzel = ov.firstElementChild, k = akt.q.k, wo = wurzel.querySelector(':scope > .pt-cam') || wurzel; wo.insertBefore(hinten.c, wo.firstChild); if (akt.q.v) wurzel.appendChild(vorn.c);
    hinten.c.style.animation = zeit() > .25 ? 'introweltAn .5s ease-out both' : ''; html.setAttribute('data-kulisse', akt.film); html.classList.add('introwelt-an');
    if (k.css) { var t = {}; try { t = JSON.parse(ov.dataset.takt); } catch (e) {} extra.textContent = k.css(t, 'html.introwelt-an #kg-overlay '); }
    /* Arcade: der flache Bildschirm waechst genau mit dem Automaten in der Kulisse mit. */
    if (k.skala) { var el = wurzel.querySelector(k.skala.el), kf = []; for (var i = 0; i <= 40; i++) kf.push({ transform: 'scale(' + k.skala.f(i / 40 * k.skala.dauer).toFixed(4) + ')' }); if (el) { var an = el.animate(kf, { duration: k.skala.dauer * 1000, fill: 'both', easing: 'linear' }); an.currentTime = zeit() * 1000; } }
  }
  function schau() {
    if (tot) return; var ov = document.getElementById('kg-overlay'), film = ov && ov.dataset.film;
    try {
      if (akt && akt.ov !== ov) ende();
      if (ov && film && K[film] && !akt && !ov.classList.contains('leaving')) { akt = { ov: ov, film: film, t0: performance.now(), an: false, q: hole(film, takte(ov.dataset.takt)) }; if (!lauf) { lauf = true; letzt = performance.now(); requestAnimationFrame(bild); } }
      var vorab = document.body.dataset.intro; if (!ov && vorab && K[vorab] && window.INTRO_TAKTE_VORAB !== vorab) { window.INTRO_TAKTE_VORAB = vorab; var tk = document.body.dataset.introTakt; if (tk) hole(vorab, takte(tk)); }
    } catch (e) { aufgeben(e && e.message); }
  }
  /* Regeln, welche flachen Teile weichen: aus den Kulissen erzeugt, damit sie nur dort stehen. */
  var css = '@keyframes introweltAn{from{opacity:0}}canvas.introwelt{position:absolute;left:-6%;top:-6%;width:112%;height:112%;pointer-events:none;z-index:0}canvas.introwelt.davor{left:0;top:0;width:100%;height:100%;z-index:40}';
  Object.keys(K).forEach(function (k) { var v = 'html.introwelt-an[data-kulisse="' + k + '"] #kg-overlay '; if (K[k].weg) css += v + ':is(' + K[k].weg + '){display:none!important}'; if (K[k].leer) css += v + ':is(' + K[k].leer + '){background:none!important}'; });
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st); var extra = document.createElement('style'); document.head.appendChild(extra);
  window.__introwelt = { male: male };
  function an() { new MutationObserver(schau).observe(document.body, { childList: true, attributes: true, attributeFilter: ['data-intro', 'data-intro-takt'] }); schau(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', an); else an();
})();
