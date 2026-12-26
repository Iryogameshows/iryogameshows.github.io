/* Stoffe: jede Oberflaeche wird einmal auf der Grafikkarte gebacken (Hoehe -> Farbe, Normalen, Rauheit).
   uv ist immer in METERN, die Kachelgroesse steht im Stoff. */
import { THREE } from './studio.mjs';
const RAU = `
precision highp float;
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h2(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
/* periodisches Rauschen: p in Zellen, per = Zellen je Kachel */
float vn(vec2 p,vec2 per){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
  #define Q(a) h1(mod(i+a,per)+17.)
  return mix(mix(Q(vec2(0,0)),Q(vec2(1,0)),f.x),mix(Q(vec2(0,1)),Q(vec2(1,1)),f.x),f.y);}
float fbm(vec2 p,vec2 per){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*vn(p,per);p=p*2.+7.;p=p;per*=2.;a*=.5;}return s;}
/* Zellen: x = Abstand zum naechsten, y = zum zweiten, z = Kennzahl */
vec4 zellen(vec2 p,vec2 per,float un){vec2 i=floor(p),f=fract(p);float a=9.,b=9.,id=0.;vec2 wo=vec2(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),z=mod(i+g,per),o=h2(z+3.)*un+.5*(1.-un);vec2 r=g+o-f;float w=.75+.5*h1(z+91.);float d=length(r)/w;if(d<a){b=a;a=d;id=h1(z+41.);wo=r;}else if(d<b)b=d;}return vec4(a,b,id,wo.x);}
float ss(float a,float b,float x){return smoothstep(a,b,x);}
`;
let R, sz, km, q;
export function baecker(r) { R = r; sz = new THREE.Scene(); km = new THREE.Camera(); q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); q.frustumCulled = false; sz.add(q); }
const vs = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
/** @param b { px:[w,h], m:[breite,hoehe in m], tiefe (m), glsl: 'void stoff(vec2 u,out float h,out vec3 c,out float r,out float me)', bilder:{}, wrap } */
export function backe({ px = [2048, 2048], m = [1, 1], tiefe = .002, glsl, bilder = {}, wrap = THREE.RepeatWrapping }) {
  const T = (srgb, half) => { const t = new THREE.WebGLRenderTarget(px[0], px[1], { depthBuffer: false, type: half ? THREE.HalfFloatType : THREE.UnsignedByteType, generateMipmaps: !half, minFilter: half ? THREE.LinearFilter : THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, wrapS: wrap, wrapT: wrap, anisotropy: half ? 1 : 16 }); if (srgb) t.texture.colorSpace = THREE.SRGBColorSpace; return t; };
  const uni = { ...Object.fromEntries(Object.entries(bilder).map(([k, v]) => [k, { value: v }])) }, kopf = RAU + Object.keys(bilder).map(k => `uniform sampler2D ${k};`).join('') + 'varying vec2 u;' + glsl, alt = R.getRenderTarget();
  const lauf = (aus, ziel, extra = {}) => { const ma = new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: kopf + (extra.u || '') + `void main(){float h,r,me=0.;vec3 c;${extra.vor || 'stoff(u,h,c,r,me);'}gl_FragColor=${aus};}`, uniforms: { ...uni, ...(extra.uni || {}) }, depthTest: false }); q.material = ma; R.setRenderTarget(ziel); R.render(sz, km); ma.dispose(); };
  const H = T(false, true), C = T(true), N = T(false), O = T(false); lauf('vec4(h,0.,0.,1.)', H); lauf('vec4(max(c,0.),1.)', C); lauf('vec4(1.,clamp(r,0.,1.),clamp(me,0.,1.),1.)', O);
  lauf('vec4(n*.5+.5,1.)', N, { u: 'uniform sampler2D H;uniform vec2 dx,gr;uniform float tf;', uni: { H: { value: H.texture }, dx: { value: new THREE.Vector2(1 / px[0], 1 / px[1]) }, gr: { value: new THREE.Vector2(m[0] / px[0], m[1] / px[1]) }, tf: { value: tiefe } }, vor: 'float a=texture2D(H,u-vec2(dx.x,0.)).r,b=texture2D(H,u+vec2(dx.x,0.)).r,d=texture2D(H,u-vec2(0.,dx.y)).r,e=texture2D(H,u+vec2(0.,dx.y)).r;vec3 n=normalize(vec3((a-b)*tf/(2.*gr.x),(d-e)*tf/(2.*gr.y),1.));' });
  /* mittlere Farbe fuer die Rueckstrahlung */
  const k = new THREE.WebGLRenderTarget(1, 1, { depthBuffer: false, type: THREE.FloatType }), ma = new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: 'varying vec2 u;uniform sampler2D a;void main(){vec3 s=vec3(0.);for(int i=0;i<16;i++)for(int j=0;j<16;j++)s+=textureLod(a,(vec2(i,j)+.5)/16.,5.).rgb;gl_FragColor=vec4(s/256.,1.);}', uniforms: { a: { value: C.texture } } }); q.material = ma; R.setRenderTarget(k); R.render(sz, km); const f = new Float32Array(4); R.readRenderTargetPixels(k, 0, 0, 1, 1, f); k.dispose(); ma.dispose(); H.dispose(); R.setRenderTarget(alt);
  for (const t of [C, N, O]) t.texture.repeat.set(1 / m[0], 1 / m[1]); return { map: C.texture, normalMap: N.texture, roughnessMap: O.texture, metalnessMap: O.texture, mittel: new THREE.Color(f[0], f[1], f[2]) };
}
const HAUPT = 'vec3 hw(vec3 p){return fract(sin(vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6))))*43758.5453);}float wr(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=mix(mix(mix(hw(i).x,hw(i+vec3(1,0,0)).x,f.x),mix(hw(i+vec3(0,1,0)).x,hw(i+vec3(1,1,0)).x,f.x),f.y),mix(mix(hw(i+vec3(0,0,1)).x,hw(i+vec3(1,0,1)).x,f.x),mix(hw(i+vec3(0,1,1)).x,hw(i+vec3(1,1,1)).x,f.x),f.y),f.z);return a;}';
/** Material aus gebackenen Bildern. schmutz: Flecken im Raum, damit sich keine Kachel wiederholt. extra: weitere Shaderzeilen nach der Farbe. */
export function stoff(b, o = {}) {
  const { schmutz = .25, schmutzGr = 3, umg = 1, extra = '', extraKopf = '', uni = {}, bump = 1, unten = 0, drei = 0, ...rest } = o, m = new THREE.MeshPhysicalMaterial({ map: b.map, normalMap: b.normalMap, roughnessMap: b.roughnessMap, ...(b.metalnessMap ? { metalnessMap: b.metalnessMap } : {}), roughness: 1, metalness: drei ? 0 : 1, envMapIntensity: umg, ...rest });
  m.normalScale.set(bump, bump); m.userData.mittel = b.mittel.clone().multiply(new THREE.Color(rest.color ?? '#fff')); eingriff(m, { schmutz, schmutzGr, extra, extraKopf, uni, unten, drei }); return m;
}
/* Normalenmatrix im Fragmentteil: three setzt sie dort nicht, also je Netz nachreichen */
const drehung = m => { const u = { value: new THREE.Matrix3() }; m.userData.nm3 = u; return u; };
export const dreiseitig = o => { o.onBeforeRender = (r, s, k, g, m) => { if (m.userData.nm3) { m.userData.nm3.value.getNormalMatrix(o.modelViewMatrix); m.uniformsNeedUpdate = true; } }; return o; };
export function eingriff(m, { schmutz = .25, schmutzGr = 3, extra = '', extraKopf = '', uni = {}, unten = 0, drei = 0 }) {
  m.onBeforeCompile = s => { Object.assign(s.uniforms, uni); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWeltP;varying vec3 vOrtP;varying vec3 vOrtN;').replace('#include <project_vertex>', '#include <project_vertex>\nvOrtN=normal;vec4 wq=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nwq=instanceMatrix*wq;\n#endif\nvWeltP=(modelMatrix*wq).xyz;vOrtP=transformed;');
    if (drei) s.uniforms.normalMatrix3 = drehung(m);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWeltP;varying vec3 vOrtP;varying vec3 vOrtN;' + HAUPT + extraKopf).replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
      {float sa=wr(vWeltP*${schmutzGr.toFixed(2)}+3.)*.6+wr(vWeltP*${(schmutzGr * 3.7).toFixed(2)})*.4;diffuseColor.rgb*=1.-${schmutz.toFixed(3)}*smoothstep(.35,.8,sa);roughnessFactor=clamp(roughnessFactor+(sa-.5)*.12,.03,1.);
      ${unten ? `diffuseColor.rgb*=mix(1.-${unten.toFixed(2)},1.,smoothstep(0.,.35,vWeltP.y+(sa-.5)*.3));` : ''}}
      ${extra}`); if (drei) s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', `vec3 tw=pow(abs(normalize(vOrtN)),vec3(4.));tw/=tw.x+tw.y+tw.z;vec3 tp=vOrtP*${drei.toFixed(3)};diffuseColor*=texture2D(map,tp.zy)*tw.x+texture2D(map,tp.xz)*tw.y+texture2D(map,tp.xy)*tw.z;`).replace('#include <roughnessmap_fragment>', 'float roughnessFactor=roughness*(texture2D(roughnessMap,tp.zy).g*tw.x+texture2D(roughnessMap,tp.xz).g*tw.y+texture2D(roughnessMap,tp.xy).g*tw.z);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=metalness;').replace('#include <normal_fragment_maps>', `{vec3 a=texture2D(normalMap,tp.zy).xyz*2.-1.,b=texture2D(normalMap,tp.xz).xyz*2.-1.,c=texture2D(normalMap,tp.xy).xyz*2.-1.;vec3 n0=normalize(vOrtN);vec3 d=vec3(0.,a.y,a.x)*tw.x+vec3(b.x,0.,b.y)*tw.y+vec3(c.x,c.y,0.)*tw.z;d*=normalScale.x*(gl_FrontFacing?1.:-1.);normal=normalize(normal+normalize(normalMatrix3*(n0+d))-normalize(normalMatrix3*n0));}`).replace('void main() {', 'uniform mat3 normalMatrix3;\nvoid main() {'); };
  m.customProgramCacheKey = () => [schmutz, schmutzGr, extra, extraKopf, unten, drei].join('|');
}
export const lw = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
export const btex = (c, srgb = true) => { const t = new THREE.CanvasTexture(c); t.anisotropy = 16; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };

/* ── Rezepte ── */
export const REZ = {
  /* Breitcord: Rippen 7 mm entlang v, Flor mit Strichrichtung, abgewetzte Kuppen */
  cord: (f1 = 'vec3(.40,.175,.048)', f2 = 'vec3(.60,.30,.10)') => ({ px: [2048, 2048], m: [.42, .42], tiefe: .0030, glsl: `void stoff(vec2 u,out float h,out vec3 c,out float r,out float me){
    float n=60.;float wo=(fbm(u*vec2(6.,9.),vec2(6.,9.))-.5)*.35;float x=u.x*n+wo;float k=fract(x)-.5,id=mod(floor(x),n);
    float dick=.40+.05*h1(vec2(id,3.));float ri=sqrt(max(0.,1.-pow(abs(k)/dick,2.)));ri=pow(ri,.75);
    float fl=vn(vec2(u.x*n*5.,u.y*420.),vec2(n*5.,420.)),fl2=vn(vec2(u.x*n*9.,u.y*900.),vec2(n*9.,900.));
    float quer=vn(vec2(id*3.,u.y*90.),vec2(n*3.,90.));
    h=ri*(.80+.20*quer)+ri*(fl-.5)*.22+(fl2-.5)*.12;
    float strich=.5+.45*(fbm(u*vec2(16.,3.)+3.,vec2(16.,3.))-.5);float ab=ss(.52,.72,fbm(u*vec2(5.,7.)+11.,vec2(5.,7.)))*ri;
    c=mix(${f1},${f2},ss(.3,.7,strich)*.6+fl*.35);c*=mix(.16,1.,pow(ri,.8));c*=.78+.44*fl2;c=mix(c,c*1.25+vec3(.03,.022,.012),ab*.55);r=.95;me=0.;}` }),
  /* Eiche rustikal: gefladert, dunkel gebeizt, Poren als kurze dunkle Striche, Lack */
  eiche: (hell = 0, F3 = null, brettb = .2, fug = 1) => ({ px: [4096, 1024], m: [2.4, .6], tiefe: .0009, wrap: THREE.MirroredRepeatWrapping, glsl: `void stoff(vec2 u,out float h,out vec3 c,out float r,out float me){
    vec2 p=u*vec2(2.4,.6);float brett=floor(p.y/${brettb.toFixed(3)});float y=fract(p.y/${brettb.toFixed(3)})-.5;float s=h1(vec2(brett,7.));
    float wx=p.x*1.15+s*9.;float mitte=(vn(vec2(wx,brett*5.),vec2(999.))-.5)*.5;
    float tief=.10+.34*vn(vec2(wx*.8+4.,brett*3.+2.),vec2(999.));
    vec2 v=vec2((y-mitte)*1.0,tief);float rad=length(v)+.030*(fbm(vec2(p.x*5.,y*9.+brett*7.),vec2(999.))-.5)+.006*(vn(vec2(p.x*24.,y*70.),vec2(999.))-.5);
    float j=rad*(78.+30.*s);float ji=fract(j),jid=floor(j);float frueh=1.-ss(.0,.42,ji);frueh*=.6+.4*h1(vec2(jid,brett));
    float po=0.;for(int i=0;i<3;i++){float q=float(i);vec2 g=vec2(p.x*(58.+q*32.),y*(230.+q*120.));g.x+=h1(vec2(floor(g.y),brett+q*3.))*77.;vec2 z=floor(g);float a=h1(z+q*37.+brett*11.);vec2 f=fract(g)-.5;po=max(po,step(.55-frueh*.38,a)*ss(.5,.1,abs(f.y))*ss(.5,.32,abs(f.x)));}
    float faser=.6*vn(vec2(p.x*13.+y*1311.,y*420.),vec2(9999.))+.4*vn(vec2(p.x*31.-y*2711.,y*760.),vec2(9999.)),fein=.6*vn(vec2(p.x*3.+y*71.,y*46.),vec2(9999.))+.4*vn(vec2(p.x*6.-y*171.,y*110.),vec2(9999.));
    float spiegel=ss(.80,.95,vn(vec2(p.x*26.+y*30.,y*34.),vec2(9999.)))*ss(.4,.1,frueh);
    h=.6-po*(.35+.65*frueh)-frueh*.18+faser*.12;
    vec3 d=vec3(.050,.0185,.0062),m=vec3(.135,.058,.0195),l=vec3(.225,.108,.038);
    ${hell ? 'd=vec3(.15,.075,.03);m=vec3(.42,.24,.10);l=vec3(.58,.36,.17);' : ''}${F3 ? `d=vec3(${F3[0]});m=vec3(${F3[1]});l=vec3(${F3[2]});` : ''}
    c=mix(m,l,fein*.9*(.6+.4*s));c=mix(c,d*1.5,frueh*.74);c=mix(c,d*.55,po*.85);c*=.80+.40*faser;c=mix(c,l*1.15,spiegel*.28);
    float fuge=ss(.488,.5,abs(y))*${fug.toFixed(2)};c*=1.-fuge*.85;h-=fuge*1.6;r=.40+.18*po+.10*fein;me=0.;}` }),
  /* Waschbeton: Rheinkies in drei Groessen, Zementschlaemme dazwischen */
  waschbeton: () => ({ px: [2048, 2048], m: [.6, .6], tiefe: .0075, glsl: `
    vec3 kies(float i,vec2 p){vec3 a=vec3(.40,.33,.25),b=vec3(.20,.165,.135),c=vec3(.62,.57,.49),d=vec3(.33,.185,.105),e=vec3(.13,.135,.145);float t=fract(i*7.13);vec3 f=t<.3?a:t<.5?b:t<.72?c:t<.87?d:e;return f*(.75+.5*fract(i*31.7));}
    void stoff(vec2 u,out float h,out vec3 c,out float r,out float me){
    vec2 w=u+(vec2(fbm(u*8.,vec2(8.)),fbm(u*8.+31.,vec2(8.)))-.5)*.028;
    h=-.12+.10*fbm(u*60.,vec2(60.));c=vec3(.25,.235,.205)*(.65+.6*fbm(u*24.,vec2(24.)))*.8;r=.92;me=0.;
    float n=28.;for(int i=0;i<3;i++){float q=float(i);vec4 z=zellen(w*n+q*13.,vec2(n),.92);float d=z.x/(.50+.12*z.z);float ho=sqrt(max(0.,1.-d*d))*(i==0?.95:i==1?.62:.36);
      if(d<1.&&ho>h){float ad=vn(w*n*vec2(5.,14.)+z.z*40.,vec2(n*5.,n*14.));h=ho;c=kies(z.z+q*.31,u)*(.82+.36*ad)*(.80+.28*fbm(u*180.,vec2(180.)));c*=mix(.40,1.,ss(0.,.45,1.-d));r=.50+.22*z.z;}n*=1.72;}
    float al=ss(.55,.8,fbm(u*5.+3.,vec2(5.)));c=mix(c,c*vec3(.50,.55,.42),al*.6*(1.-ss(.2,.7,h)));}` }),
  /* Glasierte Kachel 10 cm mit Braunverlauf und Craquele, Fuge; Bild m = Muster einzelner Kacheln */
  kachel: (m, nx, ny) => ({ px: [4096, Math.round(4096 * ny / nx / 256) * 256], m: [nx * .1, ny * .1], tiefe: .0022, bilder: { mu: m }, wrap: THREE.ClampToEdgeWrapping, glsl: `void stoff(vec2 u,out float h,out vec3 c,out float r,out float me){
    vec2 g=u*vec2(${nx}.,${ny}.),i=floor(g),f=fract(g)-.5;float z=h1(i+5.);vec2 k=abs(f);float d=length(max(k-.40,0.))-.065;float fl=ss(.004,-.022,d);float fuge=1.-ss(.012,-.006,d);
    float ran=ss(-.16,-.01,d);float w=fbm(g*3.+z*30.,vec2(9999.));
    vec3 a=vec3(.52,.375,.205),b=vec3(.215,.085,.026);c=mix(a,b,clamp(ran*1.15+(w-.5)*.75+(z-.5)*.25,0.,1.));c*=.86+.28*z;
    vec4 mm=texture2D(mu,u);c=mix(c,mm.rgb*(.75+.5*w),mm.a);
    float sp=ss(.72,.78,vn(g*42.,vec2(9999.)))*.5;c=mix(c,vec3(.10,.045,.016),sp*.55);
    vec4 cr=zellen(g*9.+w*.7,vec2(9999.),.95);float ri=1.-ss(.0,.035,cr.y-cr.x);c*=1.-ri*.10*step(.45,z);
    vec3 fg=vec3(.225,.20,.165)*(.35+.9*fbm(g*7.,vec2(9999.)));c=mix(c,fg,fuge);
    h=fl*(1.+.12*(vn(g*2.3+z*9.,vec2(9999.))-.5)+.05*fbm(g*9.,vec2(9999.)))+(z-.5)*.10*fl-fuge*.05*vn(g*90.,vec2(9999.));r=mix(.09+.05*w,.9,fuge);me=0.;}` }),
  /* Asphalt: Splitt in Bitumen, nass. Kanal me = wie tief (Wasser sammelt sich dort) */
  asphalt: () => ({ px: [4096, 4096], m: [1.6, 1.6], tiefe: .0042, glsl: `void stoff(vec2 u,out float h,out vec3 c,out float r,out float me){
    vec2 w=u+(vec2(fbm(u*40.,vec2(40.)),fbm(u*40.+9.,vec2(40.)))-.5)*.006;h=.05*fbm(u*300.,vec2(300.));c=vec3(.0125,.0122,.0125);r=.6;
    float n=130.;for(int i=0;i<3;i++){float q=float(i);vec4 z=zellen(w*n+q*7.,vec2(n),.95);float d=z.x/(.40+.24*z.z);float ho=pow(max(0.,1.-d*d),.35)*(.55+.45*fract(z.z*17.))*(1.-.18*q);
      if(d<1.&&ho>h){h=ho;float t=fract(z.z*53.);c=mix(vec3(.030,.029,.029),t<.72?vec3(.075,.072,.069):t<.9?vec3(.16,.15,.135):vec3(.15,.105,.08),.35+.65*fract(z.z*91.))*(.8+.4*vn(u*900.,vec2(900.)));c*=mix(.35,1.,ss(0.,.3,1.-d));r=.42;}n*=1.6;}
    me=1.-h;}` }),
  /* lackiertes Blech, Orangenhaut, Ablaeufer, Rost an den Kanten kommt im Material */
  blech: (f = 'vec3(.16,.21,.155)') => ({ px: [2048, 2048], m: [1.3, 1.3], tiefe: .0006, glsl: `void stoff(vec2 u,out float h,out vec3 c,out float r,out float me){
    float o=fbm(u*180.,vec2(180.)),g=fbm(u*5.,vec2(5.)),st=vn(vec2(u.x*70.,u.y*3.),vec2(70.,3.));
    c=${f}*(.86+.26*g);float la=ss(.62,.95,st)*ss(.35,.75,fbm(u*vec2(22.,3.)+5.,vec2(22.,3.)));c=mix(c,c*vec3(.50,.45,.36),la*.60);
    float kr=0.;for(int i=0;i<2;i++){float q=float(i);vec2 z=u*vec2(5.+q*4.,8.+q*5.);vec2 id=floor(z),e=fract(z)-.5;float a=h1(id+q*19.)*6.283;vec2 d=vec2(cos(a),sin(a));float l=dot(e,d),b=abs(dot(e,vec2(-d.y,d.x))+.05*sin(l*7.+a));kr=max(kr,step(.86,h1(id+q*7.+2.))*ss(.012,.0,b)*ss(.38,.2,abs(l)));}
    c=mix(c,vec3(.40,.40,.37),kr*.55);vec4 z=zellen(u*46.,vec2(46.),1.);float ab=step(.975,z.z)*ss(.30,.18,z.x/(.35+.9*fract(z.z*413.))+.35*(o-.5));vec3 ro=mix(vec3(.17,.055,.016),vec3(.32,.13,.04),o);c=mix(c,ro,ab);
    h=o*.45+vn(u*14.,vec2(14.))*2.-kr*.8-ab*.8;r=mix(.36+.16*g,.92,max(ab,la*.4));me=0.;}` }),
  /* Kratzputz */
  putz: (f = 'vec3(.42,.38,.31)') => ({ px: [2048, 2048], m: [.9, .9], tiefe: .0035, glsl: `void stoff(vec2 u,out float h,out vec3 c,out float r,out float me){
    vec4 z=zellen(u*150.,vec2(150.),1.),y=zellen(u*90.,vec2(90.),1.);h=.55*(1.-ss(.1,.6,z.x))+.6*(1.-ss(.05,.65,y.x))*step(.35,y.z)+.3*fbm(u*200.,vec2(200.));float g=fbm(u*4.,vec2(4.));c=${f}*(.60+.42*h)*(.78+.40*g);r=.95;me=0.;}` }),
  /* Frottee: Schlingen; Bild m = Streifen */
  frottee: (m, gr) => ({ px: [2048, Math.min(4096, Math.round(2048 * gr[1] / gr[0] / 256) * 256)], m: gr, tiefe: .0032, wrap: THREE.ClampToEdgeWrapping, bilder: { mu: m }, glsl: `void stoff(vec2 u,out float h,out vec3 c,out float r,out float me){
    vec2 p=u*vec2(${gr[0].toFixed(3)},${gr[1].toFixed(3)});vec2 w=p+(vec2(vn(p*70.,vec2(9999.)),vn(p*70.+9.,vec2(9999.)))-.5)*.004;vec4 a=zellen(w*vec2(420.,330.),vec2(99999.),.95),b=zellen(w*vec2(300.,260.)+9.,vec2(99999.),.95);
    float s=max(1.-ss(.05,.62,a.x),.85*(1.-ss(.1,.7,b.x)));float g=vn(p*16.,vec2(9999.)),bu=vn(p*vec2(55.,48.),vec2(9999.));vec4 mm=texture2D(mu,u+(vec2(vn(p*220.,vec2(9999.)),vn(p*220.+7.,vec2(9999.)))-.5)*vec2(.003,.0016));
    float gl=mm.a<.6?1.:0.;h=mix(s*.8+bu*.55+g*.3,.12+.18*vn(p*vec2(900.,260.),vec2(99999.)),gl);c=mm.rgb*mix(.42+.62*s+.14*bu,.80,gl);c*=.86+.25*g;r=.97;me=0.;}` }),
  /* Pappe mit durchscheinenden Wellen; Bild m = Aufdruck (rgb deckend) */
  pappe: (m, gr, px = [2048, 2048], kraft = 1) => ({ px, m: gr, tiefe: .0007, wrap: THREE.ClampToEdgeWrapping, bilder: { mu: m }, glsl: `void stoff(vec2 u,out float h,out vec3 c,out float r,out float me){
    vec2 p=u*vec2(${gr[0].toFixed(3)},${gr[1].toFixed(3)});float we=.5+.5*sin(p.x*6.2832/.0068+vn(p*30.,vec2(9999.))*.6);float fa=vn(p*vec2(1400.,420.),vec2(99999.)),fb=vn(p*vec2(260.,900.)+4.,vec2(99999.)),g=fbm(p*9.,vec2(9999.));
    vec4 mm=texture2D(mu,u);h=we*.32*${kraft.toFixed(2)}+fa*.2+g*1.1+fb*.12;c=mm.rgb*(.88+.16*fa)*(.93+.12*we)*(.88+.22*g);c=mix(c,c*vec3(.55,.40,.26),step(.86,fb)*.22);r=.86;me=0.;}` }),
  beton: () => ({ px: [2048, 2048], m: [1.8, 1.8], tiefe: .0022, glsl: `void stoff(vec2 u,out float h,out vec3 c,out float r,out float me){float g=fbm(u*5.,vec2(5.)),f=fbm(u*60.,vec2(60.));vec4 z=zellen(u*70.,vec2(70.),1.);float lo=step(.90,z.z)*ss(.20,.08,z.x)*.6;float na=ss(.004,.0,abs(fract(u.y*3.)-.5)*.6);h=.6*g+.25*f-lo*1.6+na*.6;c=vec3(.31,.295,.265)*(.55+.62*g)*(.86+.28*f)*(1.-lo*.6);r=.93;me=0.;}` }),
  /* Parkett im Fischgraet oder Dielen kommen aus eiche(); hier: Teppich, Wolle, Leder, Kunststoff, Putz, Fliesen */
  teppich: (f = 'vec3(.30,.10,.07)', f2 = 'vec3(.42,.17,.10)') => ({ px: [2048, 2048], m: [.8, .8], tiefe: .004, glsl: `void stoff(vec2 u,out float h,out vec3 c,out float r,out float me){vec4 a=zellen(u*170.,vec2(170.),1.),b=zellen(u*110.+5.,vec2(110.),1.);float s=max(1.-ss(.05,.65,a.x),.8*(1.-ss(.1,.7,b.x)));h=s+.4*fbm(u*24.,vec2(24.));c=mix(${f},${f2},fbm(u*vec2(30.,30.),vec2(30.)))*(.45+.7*s);r=.97;me=0.;}` }),
  strick: (f = 'vec3(.15,.20,.10)', n = 34) => ({ px: [2048, 2048], m: [.24, .24], tiefe: .0042, glsl: `void stoff(vec2 u,out float h,out vec3 c,out float r,out float me){float n=${n.toFixed(1)};vec2 p=u*vec2(n,n*1.35);float sp=floor(p.x),x=fract(p.x)-.5;float s=sign(x),ax=abs(x);float y=p.y-ax*1.05;float ry=fract(y)-.5,id=floor(y);float bu=1.-pow(abs(ry)*2.,2.2);float br=1.-pow(abs(ax-.25)*3.7,2.4);h=max(0.,bu)*.55+max(0.,br)*.75;float fa=vn(vec2(u.x*n*14.+ry*9.*s,u.y*n*30.),vec2(9999.));h+=.16*fa;c=${f}*(.30+.62*clamp(h,0.,1.2))*(.78+.4*fa)*(.86+.28*h1(vec2(sp,id)));r=.96;me=0.;}` }),
  rippe: (f = 'vec3(.15,.20,.10)') => ({ px: [1024, 1024], m: [.12, .12], tiefe: .005, glsl: `void stoff(vec2 u,out float h,out vec3 c,out float r,out float me){float x=u.x*14.;float k=fract(x)-.5;float ri=sqrt(max(0.,1.-pow(abs(k)*2.1,2.)));float ma=.5+.5*sin(u.y*260.+abs(k)*9.);float fa=vn(u*vec2(300.,500.),vec2(300.,500.));h=ri*(.8+.2*ma)+.1*fa;c=${f}*(.25+.75*ri)*(.75+.25*ma)*(.8+.35*fa);r=.96;me=0.;}` }),
  leder: (f = 'vec3(.20,.08,.035)', n = 60) => ({ px: [2048, 2048], m: [.4, .4], tiefe: .0016, glsl: `void stoff(vec2 u,out float h,out vec3 c,out float r,out float me){float n=${n.toFixed(1)};vec4 a=zellen(u*n+fbm(u*20.,vec2(20.))*.8,vec2(n),1.),b=zellen(u*n*2.3,vec2(n*2.3),1.);float k=ss(.0,.22,a.y-a.x)*.7+ss(0.,.25,b.y-b.x)*.3;float g=fbm(u*6.,vec2(6.)),z=fbm(u*vec2(14.,60.),vec2(14.,60.));h=k+.5*z;c=${f}*(.55+.45*k)*(.7+.6*g);r=.42+.25*(1.-k)+.1*g;me=0.;}` }),
  gewebe: (f = 'vec3(.40,.38,.34)', n = 700, fl = 1) => ({ px: [2048, 2048], m: [.6, .6], tiefe: .0009, glsl: `void stoff(vec2 u,out float h,out vec3 c,out float r,out float me){float n=${n.toFixed(1)};vec2 g=u*n+vec2(vn(u*vec2(40.,8.),vec2(40.,8.)),vn(u*vec2(8.,40.),vec2(8.,40.)))*1.5;float a=sin(g.x*3.1416),b=sin(g.y*3.1416);float w=step(0.,sin(g.x*1.5708)*sin(g.y*1.5708));float fx=vn(vec2(floor(g.x),u.y*30.),vec2(9999.)),fy=vn(vec2(floor(g.y),u.x*30.)+7.,vec2(9999.));h=mix(a*a,b*b,w);c=${f}*(.62+.38*h)*(.82+.32*mix(fx,fy,w))*mix(1.,.80+.34*fbm(u*7.,vec2(7.)),${fl.toFixed(2)});r=.93;me=0.;}` }),
  rau: (f = 'vec3(.62,.58,.50)', st = 1) => ({ px: [2048, 2048], m: [1.2, 1.2], tiefe: .0022, glsl: `void stoff(vec2 u,out float h,out vec3 c,out float r,out float me){vec4 a=zellen(u*150.,vec2(150.),1.),b=zellen(u*vec2(60.,90.)+3.,vec2(60.,90.),1.);h=(1.-ss(.05,.7,a.x))*.35*${st.toFixed(2)}+step(.62,b.z)*(1.-ss(.1,.42,b.x))*.9*${st.toFixed(2)}+.4*fbm(u*30.,vec2(30.));float g=fbm(u*3.,vec2(3.));c=${f}*(.86+.20*g)*(.95+.08*h);r=.93;me=0.;}` }),
  /* genarbter Kunststoff */
  plaste: (f = 'vec3(.06,.20,.09)', na = 1) => ({ px: [1024, 1024], m: [.4, .4], tiefe: .0005, glsl: `void stoff(vec2 u,out float h,out vec3 c,out float r,out float me){float a=fbm(u*150.,vec2(150.)),g=fbm(u*5.,vec2(5.));float kr=0.;for(int i=0;i<3;i++){float q=float(i);vec2 z=u*vec2(7.+q*4.,9.+q*5.);vec2 id=floor(z),e=fract(z)-.5;float w=h1(id+q*19.)*6.283;vec2 d=vec2(cos(w),sin(w));kr=max(kr,step(.6,h1(id+q*7.+2.))*ss(.012,.0,abs(dot(e,vec2(-d.y,d.x))))*ss(.4,.1,abs(dot(e,d))));}h=a*${na.toFixed(2)}-kr*.5;c=${f}*(.86+.26*g)*(1.+.35*kr);r=.36+.22*a+.2*kr;me=0.;}` }),
  /* gebuerstetes oder angelaufenes Metall; me=1 */
  metall: (f = 'vec3(.78,.55,.20)', r0 = .18, fleck = .5) => ({ px: [1024, 1024], m: [.4, .4], tiefe: .0003, glsl: `void stoff(vec2 u,out float h,out vec3 c,out float r,out float me){float g=fbm(u*9.,vec2(9.)),a=vn(u*vec2(40.,900.),vec2(40.,900.)),d=ss(.45,.75,fbm(u*20.+4.,vec2(20.)));h=a*.3+g;c=${f}*(1.-${fleck.toFixed(2)}*.6*d*g);r=${r0.toFixed(2)}+.10*a+.22*d*${fleck.toFixed(2)};me=1.;}` }),
  ziegel: (f = 'vec3(.30,.105,.06)') => ({ px: [2048, 2048], m: [1.0, 1.0], tiefe: .011, glsl: `void stoff(vec2 u,out float h,out vec3 c,out float r,out float me){vec2 g=u*vec2(4.,14.);float z=floor(g.y);g.x+=.5*mod(z,2.);vec2 i=vec2(mod(floor(g.x),4.),z),f=fract(g);f+=(vec2(fbm(u*30.,vec2(30.)),fbm(u*30.+9.,vec2(30.)))-.5)*vec2(.05,.13);vec2 k=min(f,1.-f)*vec2(.25,.0714);float d=min(k.x,k.y);float s=ss(.0035,.0075,d);float n=fbm(u*50.,vec2(50.)),e=h1(i+3.);h=s*(.8+.25*n+.12*e);vec3 b=${f}*(.55+.9*e)*(.7+.6*n);b=mix(b,vec3(.07,.05,.045),step(.86,e)*.6);vec3 m=vec3(.30,.27,.23)*(.6+.6*fbm(u*90.,vec2(90.)));c=mix(m,b,s);r=.92;me=0.;}` }),
  tapete: (m, gr, r0 = .8) => ({ px: [2048, 2048], m: gr, tiefe: .0004, bilder: { mu: m }, glsl: `void stoff(vec2 u,out float h,out vec3 c,out float r,out float me){float a=fbm(u*200.,vec2(200.)),g=fbm(u*4.,vec2(4.));vec4 q=texture2D(mu,u);h=a+.4*q.g;c=q.rgb*(.86+.22*g)*(.95+.08*a);r=${r0.toFixed(2)};me=0.;}` }),
};
/* Boden mit Spiegelung: glanz 0..1, rau = Streuung des Spiegelbilds */
export function bodenStoff(b, st, { glanz = .5, rau = .06, schmutz = .2, ...o } = {}) { const m = stoff(b, { schmutz, schmutzGr: 1.4, umg: 0, uni: { spB: st.boden.sp, spM: st.boden.tm, zu: st.boden.zu, spAn: st.boden.an }, extraKopf: 'uniform sampler2D spB;uniform mat4 spM;uniform vec2 zu;uniform float spAn;', ...o }), alt = m.onBeforeCompile;
  m.onBeforeCompile = s => { alt(s); s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `if(spAn>.5){vec3 bn=texture2D(normalMap,vNormalMapUv).xyz*2.-1.;vec3 V0=normalize(cameraPosition-vWeltP);float co=clamp(V0.y,0.,1.);float Fr=.04+.96*pow(1.-co,5.);vec3 hz=fract(vec3(hw(vec3(gl_FragCoord.xy,1.)).xy+zu,0.));float rg=${rau.toFixed(3)}*(.5+roughnessFactor);vec2 jit=vec2(cos(hz.x*6.2832),sin(hz.x*6.2832))*sqrt(-log(max(hz.y,1e-3)))*rg;vec4 q=spM*vec4(vWeltP+vec3(bn.x*.25+jit.x*.35,0.,bn.y*-.25+jit.y),1.);vec2 su=clamp(q.xy/q.w,vec2(.002),vec2(.998));outgoingLight+=min(texture2D(spB,su).rgb,vec3(8.))*Fr*${glanz.toFixed(2)};}
  #include <opaque_fragment>`); }; const k = m.customProgramCacheKey; m.customProgramCacheKey = () => k() + 'boden' + glanz + rau; return m; }
