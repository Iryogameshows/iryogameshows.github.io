/* Stoffe fuers echte Bild: MeshPhysicalMaterial, Farbe/Rauheit/Relief aus kleinen Formeln in Objektkoordinaten.
   Und die Roentgenseite: [organisch, gemischt, Metall] je 10 cm Dicke. */
import { THREE } from './form.mjs';
const RAU = `
float h1(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
vec3 h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
float rn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
float wo(vec3 p){return rn(p)*.5+rn(p*2.1+7.)*.27+rn(p*4.3+3.)*.15+rn(p*9.1)*.08;}
vec2 zelle(vec3 p){vec3 i=floor(p),f=fract(p);float a=9.,b=9.;for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 g=vec3(x,y,z),o=h3(i+g)*.9+.05;float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return vec2(a,b);}
float st(float a,float b,float x){return smoothstep(a,b,x);}
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
`;
let nr = 0;
/** f: Rumpf von void S(vec3 p, vec3 n, vec2 u, inout vec3 c, inout float r, inout float m)  (c in sRGB-Farben)
    h: Rumpf von float H(vec3 p, vec2 u, vec3 n)  Hoehe in Einheiten (10 cm) */
export function stoff({ f = '', h = '', uni = {}, farbe = '#ffffff', extra = '', ...o } = {}) {
  const m = new THREE.MeshPhysicalMaterial({ color: farbe, roughness: .6, ...o }), k = 'stoff' + nr++;
  m.customProgramCacheKey = () => k; m.userData.uni = uni;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, uni); const U = Object.entries(uni).map(([a, b]) => `uniform ${b.value.isTexture ? 'sampler2D' : typeof b.value === 'number' ? 'float' : b.value.isVector2 ? 'vec2' : 'vec3'} ${a};`).join('');
    s.vertexShader = 'varying vec3 oP,oN;varying vec2 oU;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\noP=position;oN=normal;oU=uv;');
    s.fragmentShader = 'varying vec3 oP,oN;varying vec2 oU;uniform mat3 normalMatrix;\n' + U + RAU + extra + `void S(vec3 p,vec3 n,vec2 u,inout vec3 c,inout float r,inout float m){${f}}\nfloat H(vec3 p,vec2 u,vec3 n){${h || 'return 0.;'}}\n` + s.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>\nfloat sR=roughness,sM=metalness;{vec3 c=vec3(1.);S(oP,normalize(oN),oU,c,sR,sM);diffuseColor.rgb*=lin(clamp(c,0.,1.));}`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(sR,.04,1.);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=sM;')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + (h ? `{float hh=H(oP,oU,normalize(oN));vec3 sx=dFdx(vViewPosition),sy=dFdy(vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1)*faceDirection;vec3 gg=sign(dt)*(clamp(dFdx(hh),-.05,.05)*r1+clamp(dFdy(hh),-.05,.05)*r2);normal=normalize(abs(dt)*normal+gg);}` : ''))
      /* Umgebungskarte nur fuer Glanz: das weiche Licht kommt aus den Schattenlampen der Durchgaenge */
      .replace('#include <lights_fragment_maps>', THREE.ShaderChunk.lights_fragment_maps.replace(/iblIrradiance \+= getIBLIrradiance\([^;]*;/, 'iblIrradiance+=vec3(.0);'));
  };
  return m;
}
/** Fell oder Frottee aus duennen Schalen ueber der Haut. kamm: GLSL-Ausdruck fuer die Strichrichtung (Objektkoordinaten). */
export function fell(geo, { f, lang = .06, n = 18, zelle = 70, kamm = 'vec3(-1.,0.,0.)', liegt = .8, dicht = .9, kraus = 0, rauh = .62, wurzel = .3, kipp = .75, streck = 1, bunt = .4 }) {
  const g = new THREE.Group(), k = 'fell' + nr++; g.userData.fell = true; for (let i = 1; i <= n; i++) { const t = i / n, m = new THREE.MeshPhysicalMaterial({ roughness: rauh, specularIntensity: .55 }), uH = { value: t }; m.customProgramCacheKey = () => k;
    m.onBeforeCompile = s => { s.uniforms.uH = uH;
      const K = RAU + `vec3 kamm0(vec3 p){return ${kamm};}vec3 kamm(vec3 p,vec3 n){vec3 k=kamm0(p);k=k-n*dot(k,n);float l=length(k);return l>1e-4?k/l:vec3(0.);}\n`;
      s.vertexShader = 'varying vec3 oP,oN,oK;uniform float uH;\n' + K + s.vertexShader.replace('#include <begin_vertex>', `vec3 kk=kamm(position,normal);oK=kk;oP=position;oN=normal;float hh=uH*${lang.toFixed(4)};vec3 transformed=position+normal*hh*${Math.sqrt(1 - liegt * liegt * .8).toFixed(3)}+kk*hh*uH*${liegt.toFixed(3)};`);
      s.fragmentShader = `#define KR ${kraus ? '.5' : '.1'}\nvarying vec3 oP,oN,oK;uniform float uH;\n` + K + `void S(vec3 p,vec3 n,vec2 u,inout vec3 c,inout float r,inout float m){${f}}\n` + s.fragmentShader
        .replace('#include <color_fragment>', `#include <color_fragment>\nfloat sR=roughness;vec3 fz=oP*${zelle.toFixed(1)}${kraus ? `+(vec3(rn(oP*23.+uH*2.),rn(oP*23.+9.+uH*2.),rn(oP*23.+20.))-.5)*${kraus.toFixed(2)}*uH*3.` : ''};${streck > 1 ? `{vec3 K=normalize(kamm0(oP));vec3 A=normalize(cross(K,vec3(.13,.21,1.))),B=cross(K,A);vec3 w=oP+(vec3(rn(oP*5.),rn(oP*5.+7.),rn(oP*5.+13.))-.5)*.06;fz=vec3(dot(w,K)/${streck.toFixed(1)},dot(w,A),dot(w,B))*${zelle.toFixed(1)};fz.x+=h1(vec3(floor(fz.yz),3.))*7.;}` : ''}vec3 iz=floor(fz);vec3 zu=h3(iz);float hl=(.35+.65*zu.x)*mix(.6,1.,rn(oP*9.));if(uH>hl*${dicht.toFixed(2)}+.05)discard;float ab=length(fract(fz)-.5-(zu-.5)*.4-(zu.yzx-.5)*uH*KR);if(ab>.72*(1.-uH*.55)+.06)discard;{vec3 c=vec3(1.);float mm=0.;S(oP,normalize(oN),vec2(0.),c,sR,mm);c*=${(1 - bunt / 2).toFixed(2)}+${bunt.toFixed(2)}*zu.y;diffuseColor.rgb*=lin(clamp(c,0.,1.))*mix(${wurzel.toFixed(2)},1.12,uH*uH*.4+uH*.6);}`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=sR;').replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n normal=normalize(normal+(zu-.5)*${kipp.toFixed(2)});`)
        .replace('#include <lights_fragment_maps>', THREE.ShaderChunk.lights_fragment_maps.replace(/iblIrradiance \+= getIBLIrradiance\([^;]*;/, '')); };
    const q = new THREE.Mesh(geo, m); q.receiveShadow = true; q.castShadow = i === Math.round(n * .6); g.add(q); }
  return g;
}
/** Roentgen: Dicke = Rueckseite minus Vorderseite, dazu duenne Haut (steht sie schraeg, geht der Strahl laenger hindurch). */
export function strahlstoff(mu = [1, 0, 0], haut = [0, 0, 0], extra = '') {
  return new THREE.ShaderMaterial({ uniforms: { mu: { value: new THREE.Vector3(...mu) }, haut: { value: new THREE.Vector3(...haut) } }, side: THREE.DoubleSide, depthTest: false, depthWrite: false, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation,
    vertexShader: 'varying vec3 vp,vn,oP;varying float ref;void main(){vec4 q=modelViewMatrix*vec4(position,1.);vp=q.xyz;oP=position;vn=normalMatrix*normal;vec3 o=(modelViewMatrix*vec4(0.,0.,0.,1.)).xyz;ref=isOrthographic?-o.z:length(o);gl_Position=projectionMatrix*q;}',
    fragmentShader: `precision highp float;varying vec3 vp,vn,oP;varying float ref;uniform vec3 mu,haut;${RAU}void main(){float d=(isOrthographic?-vp.z:length(vp))-ref;float s=gl_FrontFacing?-1.:1.;vec3 M=mu,W=haut;${extra}float c=abs(dot(normalize(vn),isOrthographic?vec3(0.,0.,1.):normalize(vp)));gl_FragColor=vec4(M*d*s+W/max(c,.09),1.);}` });
}
export const MU = { fleisch: [1.05, 0, 0], fett: [.75, 0, 0], knochen: [.6, 3, 0], plastik: [1.5, .3, 0], gummi: [3.4, 1.6, 0], stahl: [0, 0, 34], eisen: [0, 0, 14], alu: [0, .6, 9], messing: [0, 0, 26], kupfer: [0, 0, 40], glas: [0, 3.2, 0], leder: [2.6, .2, 0], holz: [1.7, 0, 0], ton: [0, 3.0, 0], erde: [.8, .9, 0], stoff: [1.1, 0, 0] };
/** Ein Ding: echte Teile auf Ebene 0, Roentgenteile auf Ebene 1. */
export class Ding {
  constructor(name) { this.name = name; this.g = new THREE.Group(); this.g.name = name; }
  /** m = Stoff (fehlt: nur im Roentgen), x = Dichte, haut = duenne Wand */
  teil(geo, { m, x, haut, extra, schatten = true } = {}) { if (m) { const e = new THREE.Mesh(geo, m); e.castShadow = schatten; e.receiveShadow = true; this.g.add(e); this.letzt = e; } if (x || haut) { geo.computeBoundingSphere(); const c = geo.boundingSphere.center, r = new THREE.Mesh(geo, strahlstoff(x || [0, 0, 0], haut || [0, 0, 0], extra)); r.layers.set(1); r.frustumCulled = false; this.g.add(r); } return this; }
  dazu(o) { this.g.add(o); return this; }
}
