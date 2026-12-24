/* Werkstoffe: bemaltes Holz für die Figuren, Putz, Boden und Papier für den Raum.
   Alles wird im Raum des Gegenstands gerechnet (Rauschwürfel aus bild.mjs), nicht über Bilder:
   die Maserung läuft durch das Holz hindurch, und nichts wächst im Speicher. */
import * as THREE from 'three';
import { V, RAUSCH, rauschen } from './bild.mjs';
export { THREE };
export const lein = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
export const bildtex = (c, srgb = true) => { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
let sa = 5; export const zu = () => (sa = sa * 16807 % 2147483647) / 2147483647, um = (a, b) => a + (b - a) * zu(), wuerfle = n => { sa = n; };

const RELIEF = 'vec3 relief(vec3 n,vec3 vp,float h,float hx,float hy,float k){vec3 sx=dFdx(-vp),sy=dFdy(-vp),r1=cross(sy,n),r2=cross(n,sx);float d=dot(sx,r1);vec3 g=sign(d)*((hx-h)*r1+(hy-h)*r2)*k;return normalize(abs(d)*n-g);}\n';
/* Massives Holz mit Jahresringen, darauf dünne Farbe, an Kanten abgegriffen. H() = Höhe für das Relief */
const HOLZ = `varying vec3 oP,vA;varying vec4 vF;varying float vPh;uniform vec3 uVer;uniform float uAb;uniform vec4 uFu;float rau_=.6;
float ringe(vec3 p){vec3 q=p;q.x+=.10*fb(vec3(p.x*1.2,p.y*.7,p.z*1.2));q.z+=.10*fb(vec3(p.z,p.y*.6,p.x)+9.);float r=length((q.xz-floor(p.xz*.2)*0.-uVer.xz+vec2(.55,.35))*vec2(1.,1.25)),j=fract(r*13.+fb(p*vec3(2.,.5,2.))*1.2);return smoothstep(0.,.75,j)*(1.-smoothstep(.86,1.,j));}
float faser(vec3 p){return ns(p*vec3(96.,3.2,96.))*.6+nf(p*vec3(210.,8.,210.))*.4;}
/* Webmuster in der Fläche, die zur Kamera zeigt; verschwindet in der Ferne von selbst */
float webe(vec3 p){float a=sin((p.x+p.z*.7)*620.)*.5+.5,b=sin(p.y*520.+3.14*step(.5,a))*.5+.5;return a*.6+b*.4;}
float H(vec3 p,float deck){float rg=ringe(p),fa=faser(p),po=smoothstep(.62,.78,n2(p*vec3(130.,9.,130.)))*smoothstep(.2,.8,rg);return(-.0022*rg-.0026*po+.0030*(fa-.5))*(1.-.6*deck)+.0036*(fb(p*6.)-.5)+deck*.0014*(ns(p*vec3(34.,2.6,34.)+40.)-.5);}
`;
/* Aufhellung nur für Figuren: weiches warmes Licht von vorn, damit Gesichter unter der Deckenlampe
   lesbar bleiben, ohne dass der Raum seine Dunkelheit verliert. w = Stärke */
export const FUELL = { value: new THREE.Vector4(0, -.10, 1, .24) };
export function holz({ ver = [3, 3, 3], ab = 0, rau = 1, spec = 1 } = {}) {
  const U = { uVer: { value: V(...ver) }, uAb: { value: ab }, uFu: FUELL, uN3: { value: rauschen() } }, m = new THREE.MeshStandardMaterial({ color: '#fff', roughness: .6, metalness: 0, envMapIntensity: .8 * spec }); m.userData.U = U; m.shadowSide = THREE.DoubleSide;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    s.vertexShader = 'attribute vec4 aux,farb;attribute float ph;varying vec3 oP,vA;varying vec4 vF;varying float vPh;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n{float id=floor(aux.w*127.+.5);oP=position+vec3(id*1.37,id*.71,id*2.13);vA=aux.xyz;vF=farb;vPh=ph;}');
    s.fragmentShader = RAUSCH + RELIEF + HOLZ + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      vec3 hP=oP+uVer;float deck_=0.,tuch_=0.;{vec3 p=hP;float tu=smoothstep(-.10,-.18,vA.z)*smoothstep(-.50,-.40,vA.z);float cu=vA.x,ao=vA.y,gl=clamp(vA.z,0.,1.),roh=smoothstep(-.35,-.65,vA.z);float rg=ringe(p),fas=faser(p),po=smoothstep(.62,.78,n2(p*vec3(130.,9.,130.)))*smoothstep(.2,.8,rg);
      vec3 hz=mix(vec3(.52,.31,.13),vec3(.21,.095,.032),clamp(rg*.62+(fas-.5)*.9+(fb(p*2.)-.5)*.6,0.,1.));hz*=1.-.45*po;
      float ri=vPh<-5.?0.:.5+.5*vPh;float n1=fb(p*vec3(9.,4.,9.)+20.),nn=ns(p*vec3(42.,11.,42.)+5.);
      float weg=(vF.a+uAb)*.55+max(cu,0.)*.62+(n1-.5)*.50+(nn-.5)*.26+(rg-.5)*.08-.04+ri*.05;float d=1.-smoothstep(.43,.50,weg);d=mix(d,1.,smoothstep(.75,.35,ao)*.8);d*=1.-roh;d=mix(d,1.,tu);deck_=d;tuch_=tu;
      float rand=d*(1.-d)*4.,str=ns(p*vec3(34.,2.6,34.)+40.);vec3 fa=pow(vF.rgb,vec3(2.2));fa*=.90+.14*fb(p*3.+50.)+.16*(str-.5);float me=smoothstep(.5,.9,gl);fa=mix(fa,fa*hz*3.4,(.24+.08*po)*(1.-tu)*(1.-me));fa*=1.-.08*po*(1.-me)*(1.-tu);fa*=mix(1.,.90+.16*webe(p)+.12*(fb(p*7.)-.5),tu);
      vec3 co=mix(mix(hz,fa*1.08+hz*.25,.5*(1.-roh)),fa,d);co*=1.-.16*rand;float ke=smoothstep(.08,.72,ao+(n1-.5)*.10);co*=mix(vec3(.20,.115,.07),vec3(1.),ke);co*=.96+.08*n1;co*=vPh<-5.?1.:.50+.70*ri;diffuseColor.rgb*=co;rau_=tu>.5?1.35:(mix(.74,.50+.16*n1,d)+.10*(1.-ke)+.1*(fas-.5))*mix(1.,.42,gl);}`)
      .replace('#include <opaque_fragment>', '{vec3 fn=normalize((viewMatrix*vec4(normalize(uFu.xyz),0.)).xyz);float fw=max(0.,dot(normal,fn)*.75+.25);outgoingLight+=diffuseColor.rgb*vec3(1.,.80,.60)*fw*uFu.w*(.35+.65*smoothstep(.2,.9,vA.y));}\n#include <opaque_fragment>')
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\nroughnessFactor=clamp(rau_*${rau.toFixed(2)},.1,1.);`)
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n{vec3 dx=dFdx(hP),dy=dFdy(hP);float h0=tuch_>.5?.0013*webe(hP)+.010*(fb(hP*5.)-.5):H(hP,deck_),px=vPh<-5.?0.:.0065*dFdx(vPh),py=vPh<-5.?0.:.0065*dFdy(vPh);float fern=clamp(1.6-length(dx)*90.,0.,1.);normal=relief(normal,vViewPosition,h0,(tuch_>.5?.0013*webe(hP+dx)+.010*(fb((hP+dx)*5.)-.5):H(hP+dx,deck_))+px,(tuch_>.5?.0013*webe(hP+dy)+.010*(fb((hP+dy)*5.)-.5):H(hP+dy,deck_))+py,1.15*fern);}');
  };
  m.customProgramCacheKey = () => 'idt-holz' + rau; return m;
}
/** Netz aus dem Schnitzer -> BufferGeometry */
export function geometrie(n, haut = true) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(n.pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(n.nor, 4, true)); g.setAttribute('aux', new THREE.BufferAttribute(n.aux, 4, true)); g.setAttribute('farb', new THREE.BufferAttribute(n.farb, 4, true)); g.setAttribute('ph', new THREE.BufferAttribute(n.ph, 1)); if (haut) { g.setAttribute('skinIndex', new THREE.BufferAttribute(n.kn, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(n.ge, 4, true)); } g.setIndex(new THREE.BufferAttribute(n.pos.length / 3 < 65536 ? Uint16Array.from(n.idx) : n.idx, 1)); return g;
}
/** Beliebigen three.js-Körper als Holz verwendbar machen (Kisten, Bretter, Rahmen). */
export function alsHolz(g, farbe = '#6b4527', { ab = .3, glanz = 0, teil = 0 } = {}) {
  const n = g.attributes.position.count, c = new THREE.Color(farbe).getRGB({}, THREE.SRGBColorSpace), a = new Int8Array(n * 4), f = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { a[i * 4 + 1] = 127; a[i * 4 + 2] = glanz * 127; a[i * 4 + 3] = teil; f[i * 4] = c.r * 255; f[i * 4 + 1] = c.g * 255; f[i * 4 + 2] = c.b * 255; f[i * 4 + 3] = ab * 255; } g.setAttribute('aux', new THREE.BufferAttribute(a, 4, true)); g.setAttribute('farb', new THREE.BufferAttribute(f, 4, true)); g.setAttribute('ph', new THREE.BufferAttribute(new Float32Array(n).fill(-9), 1)); return g;
}

/** Baustoff in Weltkoordinaten: code setzt c (Farbe, linear), r (Rauheit) und h (Höhe) aus p und n. */
export function baustoff(name, code, { un = {}, ...o } = {}) {
  const m = new THREE.MeshStandardMaterial({ color: '#fff', roughness: .9, ...o }), U = { uN3: { value: rauschen() }, ...un }; m.userData.U = U; m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U); s.vertexShader = 'varying vec3 wP,wN;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n{vec4 a=vec4(position,1.);vec3 b=normal;\n#ifdef USE_INSTANCING\na=instanceMatrix*a;b=mat3(instanceMatrix)*b;\n#endif\nwP=(modelMatrix*a).xyz;wN=mat3(modelMatrix)*b;}');
    s.fragmentShader = RAUSCH + RELIEF + 'varying vec3 wP,wN;' + Object.keys(un).map(k => `uniform ${un[k].typ || 'float'} ${k};`).join('') + `void werk(vec3 p,vec3 n,out vec3 c,out float r,out float h){c=vec3(.5);r=.9;h=0.;${code}}\n` + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\nvec3 kc;float kr,kh;werk(wP,normalize(wN),kc,kr,kh);diffuseColor.rgb*=kc;').replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=clamp(kr,.06,1.);').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n{vec3 a,b=normalize(wN);float q,hx,hy;werk(wP+dFdx(wP),b,a,q,hx);werk(wP+dFdy(wP),b,a,q,hy);normal=relief(normal,vViewPosition,kh,hx,hy,1.);}');
  }; m.customProgramCacheKey = () => 'idt-' + name; return m;
}
export const M = (g, m, p, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.castShadow = o.receiveShadow = true; if (p) p.add(o); return o; };
export const Gr = (p, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.set(rx, ry, rz); if (p) p.add(g); return g; };
