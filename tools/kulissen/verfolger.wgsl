// Pfadverfolger fuer die Kulissen: BVH ueber Dreiecke, prozedurale Stoffe, weiche Lichter, Dunst, Tiefenunschaerfe.
struct U { pos: vec4f, re: vec4f, ho: vec4f, vo: vec4f, himmel: vec4f, dunst: vec4f, dunst2: vec4f, w: u32, h: u32, x0: u32, y0: u32, probe: u32, lichter: u32, tiefe: u32, klemme: f32, blende: f32, fokus: f32, saat: u32, nackt: u32, blatt: f32, l1: f32, l2: f32, l3: f32 };
struct Knoten { mn: vec3f, a: u32, mx: vec3f, n: u32 };
struct Obj { i0: vec4f, i1: vec4f, i2: vec4f, halb: vec4f, mitte: vec4f };            // inverse Lage (Zeilen), halbe Groesse|Stoff, Mitte|Zufall
struct Mat { farbe: vec3f, rau: f32, farbe2: vec3f, metall: f32, art: u32, massstab: f32, relief: f32, brech: f32, glut: vec3f, bild: f32, fleck: f32, staub: f32, kante: f32, streu: f32, p: vec4f, gesampelt: f32, durch: f32, samt: f32, uvraum: f32 };
struct Licht { p: vec3f, art: f32, farbe: vec3f, r: f32, u: vec3f, kc: f32, v: vec3f, kw: f32 };  // art 0 Kugel, 1 Rechteck; kc/kw: Kegel cos innen/aussen (kc<-1: keiner)
@group(0) @binding(0) var<uniform> u: U;
@group(0) @binding(1) var<storage, read> knoten: array<Knoten>;
@group(0) @binding(2) var<storage, read> tri: array<vec4f>;
@group(0) @binding(3) var<storage, read> att: array<u32>;
@group(0) @binding(4) var<storage, read> obj: array<Obj>;
@group(0) @binding(5) var<storage, read> mats: array<Mat>;
@group(0) @binding(6) var<storage, read> licht: array<Licht>;
@group(0) @binding(7) var<storage, read_write> film: array<vec4f>;
@group(0) @binding(8) var bilder: texture_2d_array<f32>;
@group(0) @binding(9) var sam: sampler;
const PI = 3.14159265;
var<private> rs: u32;
fn zz() -> f32 { rs = rs * 747796405u + 2891336453u; var w = ((rs >> ((rs >> 28u) + 4u)) ^ rs) * 277803737u; w = (w >> 22u) ^ w; return f32(w >> 8u) / 16777216.0; }
fn zz2() -> vec2f { return vec2f(zz(), zz()); }

// ---------- Rauschen
fn hk(p: vec3i) -> f32 { var v = vec3u(p) * vec3u(1664525u, 2239421u, 3182521u) + vec3u(1013904223u, 77u, 5179u); v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; v ^= v >> vec3u(16u); v.x += v.y * v.z; return f32(v.x >> 8u) / 16777216.0; }
fn hk3(p: vec3i) -> vec3f { var v = vec3u(p) * 1664525u + 1013904223u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; v ^= v >> vec3u(16u); v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; return vec3f(v >> vec3u(8u)) / 16777216.0; }
fn ra(p: vec3f) -> f32 { let i = vec3i(floor(p)); let f = fract(p); let w = f * f * f * (f * (f * 6. - 15.) + 10.);
  let a = mix(mix(mix(hk(i), hk(i + vec3i(1,0,0)), w.x), mix(hk(i + vec3i(0,1,0)), hk(i + vec3i(1,1,0)), w.x), w.y), mix(mix(hk(i + vec3i(0,0,1)), hk(i + vec3i(1,0,1)), w.x), mix(hk(i + vec3i(0,1,1)), hk(i + vec3i(1,1,1)), w.x), w.y), w.z); return a; }
fn fbm(p0: vec3f, n: i32) -> f32 { var p = p0; var a = .5; var s = 0.; var g = 0.; for (var i = 0; i < n; i++) { s += a * ra(p); g += a; a *= .5; p = p.yzx * 2.03 + vec3f(17.1, 3.7, 9.2); } return s / g; }
fn zelle(p: vec2f) -> vec2f { let i = vec2i(floor(p)); let f = fract(p); var a = 9.; var b = 9.; for (var y = -1; y < 2; y++) { for (var x = -1; x < 2; x++) { let c = vec2i(x, y); let r = hk3(vec3i(i + c, 7)).xy; let d = length(vec2f(c) + r - f); if (d < a) { b = a; a = d; } else if (d < b) { b = d; } } } return vec2f(a, b); }

// ---------- Strahl gegen Szene
struct Hit { t: f32, u: f32, v: f32, i: u32 };
fn kiste(mn: vec3f, mx: vec3f, ro: vec3f, inv: vec3f, tm: f32) -> f32 { let a = (mn - ro) * inv; let b = (mx - ro) * inv; let lo = min(a, b); let hi = max(a, b); let t0 = max(max(lo.x, lo.y), max(lo.z, 0.)); let t1 = min(min(hi.x, hi.y), min(hi.z, tm)); return select(1e30, t0, t0 <= t1 * 1.0000004); }
fn dreieck(i: u32, ro: vec3f, rd: vec3f, tm: f32) -> vec3f { let e1 = tri[i * 3u + 1u].xyz; let e2 = tri[i * 3u + 2u].xyz; let p = cross(rd, e2); let det = dot(e1, p); if (abs(det) < 1e-14) { return vec3f(-1.); } let id = 1. / det; let s = ro - tri[i * 3u].xyz; let a = dot(s, p) * id; if (a < 0. || a > 1.) { return vec3f(-1.); } let q = cross(s, e1); let b = dot(rd, q) * id; if (b < 0. || a + b > 1.) { return vec3f(-1.); } let t = dot(e2, q) * id; if (t <= 0. || t >= tm) { return vec3f(-1.); } return vec3f(t, a, b); }
fn trace(ro: vec3f, rd: vec3f, tm: f32) -> Hit {
  var h = Hit(tm, 0., 0., 0xffffffffu); let inv = 1. / select(rd, vec3f(1e-12), abs(rd) < vec3f(1e-12)); var st: array<u32, 48>; var sp = 0; var k = 0u;
  loop { let n = knoten[k];
    if (n.n > 0u) { for (var j = n.a; j < n.a + n.n; j++) { let r = dreieck(j, ro, rd, h.t); if (r.x > 0.) { h = Hit(r.x, r.y, r.z, j); } } if (sp == 0) { break; } sp--; k = st[sp]; }
    else { let a = n.a; let b = a + 1u; let da = kiste(knoten[a].mn, knoten[a].mx, ro, inv, h.t); let db = kiste(knoten[b].mn, knoten[b].mx, ro, inv, h.t);
      if (da > 1e29 && db > 1e29) { if (sp == 0) { break; } sp--; k = st[sp]; } else if (da <= db) { k = a; if (db < 1e29) { st[sp] = b; sp++; } } else { k = b; if (da < 1e29) { st[sp] = a; sp++; } } } }
  return h; }
fn schatten(ro: vec3f, rd: vec3f, tm: f32) -> vec3f {
  var T = vec3f(1.); let inv = 1. / select(rd, vec3f(1e-12), abs(rd) < vec3f(1e-12)); var st: array<u32, 48>; var sp = 0; var k = 0u;
  loop { let n = knoten[k];
    if (n.n > 0u) { for (var j = n.a; j < n.a + n.n; j++) { let r = dreieck(j, ro, rd, tm); if (r.x > 0.) { let m = &mats[u32(obj[u32(tri[j * 3u].w)].halb.w)]; if ((*m).brech > 0.) { T *= mix(vec3f(.93), (*m).farbe * .96, .6); } else { return vec3f(0.); } } } if (sp == 0) { break; } sp--; k = st[sp]; }
    else { let a = n.a; let b = a + 1u; let da = kiste(knoten[a].mn, knoten[a].mx, ro, inv, tm); let db = kiste(knoten[b].mn, knoten[b].mx, ro, inv, tm);
      if (da > 1e29 && db > 1e29) { if (sp == 0) { break; } sp--; k = st[sp]; } else if (da <= db) { k = a; if (db < 1e29) { st[sp] = b; sp++; } } else { k = b; if (da < 1e29) { st[sp] = a; sp++; } } } }
  return T; }

// ---------- Stoffe. lp: Ort im Gegenstand (m), q: Ebene (m) oder UV
fn faser(lp: vec3f, hb: vec3f) -> vec3f { if (hb.x >= hb.y && hb.x >= hb.z) { return lp; } if (hb.y >= hb.z) { return lp.yxz; } return lp.zxy; }
fn kanten(lp: vec3f, o: Obj) -> f32 { let d = o.halb.xyz - abs(lp - o.mitte.xyz); let a = min(d.x, min(d.y, d.z)); let c = max(d.x, max(d.y, d.z)); let b = d.x + d.y + d.z - a - c; return b; }   // Abstand zur naechsten Kante
struct W { f: vec3f, rau: f32, me: f32 };
fn blatt(m: Mat, lp: vec3f, o: Obj) -> f32 { let s = o.mitte.w * 31.; let k = kanten(lp, o); let r = fbm(lp * m.massstab + s, 5); let e = m.kante * (1. - smoothstep(0., .012 + .03 * r, k)); return smoothstep(.0, .035, r + e * .42 - (1. - m.fleck * .55)); }
fn risse(p: vec3f) -> f32 { let a = abs(fbm(p, 5) - .5); return (1. - smoothstep(.0, .0035, a)) * smoothstep(.52, .6, ra(p * .8 + 31.)); }
fn hoehe(m: Mat, lp: vec3f, q: vec2f, o: Obj) -> f32 {
  let s = o.mitte.w * 37.;
  switch (m.art) {
    case 1u: { let g = faser(lp, o.halb.xyz) + s; let po = smoothstep(.56, .8, ra(vec3f(g.x * 22., g.y * 620., g.z * 620.))); return -po * 1.6e-4 + ra(vec3f(g.x * 5., g.yz * 130.)) * 1.2e-4 + fbm(g * 9., 3) * 5e-4; }
    case 2u: { let g = faser(lp, o.halb.xyz) + s; return ra(vec3f(g.x * 5., g.yz * 1500.)) * 1.6e-5 + fbm(lp * 14. + s, 3) * 2.5e-4; }
    case 3u: { return -blatt(m, lp, o) * 5e-4 + ra(lp * 240. + s) * 2.2e-5 + fbm(lp * 18. + s, 3) * 3e-4; }
    case 4u: { let x = q * m.massstab; let i = floor(x); let f = fract(x) * 2. - 1.; let c = (i32(i.x) + i32(i.y)) & 1; let a = sqrt(max(0., 1. - f.x * f.x)) * select(.55, 1., c == 0); let b = sqrt(max(0., 1. - f.y * f.y)) * select(1., .55, c == 0); return max(a, b) * .45 / m.massstab + ra(vec3f(q * 90., s)) * 1e-4; }
    case 5u: { return fbm(vec3f(q * 420., s), 3) * 6e-5 + fbm(vec3f(q * 22., s), 3) * 5e-4; }
    case 6u: { return fbm(lp * 70. + s, 4) * 2.6e-3 + ra(lp * 420. + s) * 5e-4 - smoothstep(.62, .75, ra(lp * 130. + s)) * 9e-4; }
    case 7u: { let x = q * m.massstab; let f = min(fract(x), 1. - fract(x)); let e = min(f.x, f.y) / m.massstab; let i = floor(x); return smoothstep(.0008, .0035, e) * 1.4e-3 + (hk(vec3i(vec2i(i), 3)) - .5) * dot(fract(x) - .5, vec2f(hk(vec3i(vec2i(i), 5)) - .5, hk(vec3i(vec2i(i), 6)) - .5)) * 4e-3 + ra(vec3f(q * 60., s)) * 1.2e-4; }
    case 8u: { let b = smoothstep(.0, .012, fbm(lp * m.massstab + s, 5) - (1. - m.fleck * .52)); return -b * 1.8e-3 + fbm(lp * 26. + s, 5) * 1.8e-3 - risse(lp * 1.7 + s) * 2e-3 * m.p.x + ra(lp * 330.) * 1.3e-4; }
    case 9u: { let c = zelle(q * m.massstab); return smoothstep(0., .28, c.y - c.x) * .22 / m.massstab + fbm(vec3f(q * 14., s), 3) * 1.2e-3; }
    case 10u: { let ph = q.x * m.p.x + q.y * m.p.y; return abs(sin(PI * ph)) * m.p.z + ra(vec3f(ph * 14., q.y * 500., q.x * 5.)) * m.p.z * .35; }
    case 11u: { return fbm(lp * 34. + s, 4) * 1.6e-3 + ra(lp * 260. + s) * 3e-4; }
    case 13u: { return ra(vec3f(q * 700., s)) * 2.2e-4 + ra(vec3f(q * 240., s)) * 3e-4 + fbm(vec3f(q * 9., s), 2) * 6e-4; }
    default: { return (fbm(lp * 11. + s, 3)) * 1.5e-4 + ra(lp * 300. + s) * 6e-6 * m.massstab; }
  } }
fn wert(m: Mat, lp: vec3f, q: vec2f, o: Obj) -> W {
  let s = o.mitte.w * 37.; var w = W(m.farbe, m.rau, m.metall); let z = o.mitte.w; let grob = fbm(lp * 6. + s, 4);
  switch (m.art) {
    case 1u: { let g = faser(lp, o.halb.xyz) + s * .13; let v = (fbm(vec3f(g.x * 1.6, g.y * 9., g.z * 9.), 3) - .5) * .05; let d = length(vec2f(g.y + v + .09 * fract(z * 7.), g.z * 1.3 + v * .7 + .05)); var r = fract(d * m.massstab + ra(vec3f(g.x * 3., g.yz * 20.)) * .35); r = smoothstep(0., .75, r) * (1. - smoothstep(.86, 1., r));
      let st = ra(vec3f(g.x * 7., g.yz * 260.)); let po = smoothstep(.56, .8, ra(vec3f((g.x + s * .87) * 22., (g.y + s * .87) * 620., (g.z + s * .87) * 620.))); w.f = mix(m.farbe, m.farbe2, clamp(r * .72 + st * .4 - .1, 0., 1.)) * (1. - .3 * po); w.rau += (st - .5) * .16 + po * .15;
      let e = m.kante * (1. - smoothstep(0., .004 + .012 * grob, kanten(lp, o))) * smoothstep(.35, .6, fbm(lp * 40. + s, 3)); w.f = mix(w.f, mix(m.farbe, vec3f(.62, .45, .28), .55), e); w.rau = mix(w.rau, .75, e); let k = smoothstep(.5, .72, fbm(lp * m.p.x + s + 5., 4)) * m.fleck; w.f *= 1. - .6 * k; w.rau += .2 * k; }
    case 2u: { let g = faser(lp, o.halb.xyz) + s; let st = ra(vec3f(g.x * 5., g.yz * 1500.)); let sch = fbm(lp * 32. + s, 4); let k = smoothstep(.5, .75, fbm(lp * m.massstab + s, 5)) * m.fleck; w.f = mix(m.farbe * (.88 + .2 * st), m.farbe2, k); w.rau = clamp(m.rau + (st - .5) * .12 + (sch - .5) * .3 + k * .35, .04, 1.); w.me = m.metall * (1. - .55 * k); let e = m.kante * (1. - smoothstep(0., .003, kanten(lp, o))); w.f = mix(w.f, m.farbe * 1.25, e * .6); }
    case 3u: { let b = blatt(m, lp, o); let ro = smoothstep(.35, .62, fbm(lp * 55. + s, 4)); w.f = mix(m.farbe * (.86 + .28 * grob), mix(m.farbe2, vec3f(.23, .1, .045), ro * m.p.x), b); w.rau = mix(m.rau + (grob - .5) * .22, .62 + .3 * ro, b); w.me = mix(m.metall, m.p.y * (1. - ro), b); let ru = smoothstep(.52, .72, fbm(vec3f(lp.x * 22., lp.y * 2.6, lp.z * 22.) + s, 4)) * m.p.z; w.f *= mix(vec3f(1.), vec3f(.52, .4, .3), ru * .8); }
    case 4u: { let x = q * m.massstab; let i = floor(x); let c = (i32(i.x) + i32(i.y)) & 1; let k = fract(q * m.p.y); let kx = step(.5, k.x); let ky = step(.5, k.y); var t = m.farbe; if (m.p.x > .5 && m.p.x < 1.5) { t = mix(m.farbe, m.farbe2, select(kx, ky, c == 0)); } else if (m.p.x > 1.5 && m.p.x < 2.5) { t = mix(m.farbe, m.farbe2, kx * step(.18, fract(k.x * 2.))); } else if (m.p.x > 2.5) { let r = vec2f(abs(k.x - .5), abs(k.y - .5)); t = mix(m.farbe, m.farbe2, f32(max(r.x, r.y) > .462 || (max(r.x, r.y) > .415 && max(r.x, r.y) < .43))); } w.f = t * (.72 + .5 * hk(vec3i(i32(select(i.x, i.y, c == 0)), 0, 9)) * .6 + .1) * (.9 + .2 * grob); let k2 = smoothstep(.52, .7, fbm(vec3f(q * 7., s), 4)) * m.fleck; w.f *= mix(vec3f(1.), vec3f(.6, .48, .36), k2); }
    case 5u: { let fa = ra(vec3f(q * vec2f(300., 1200.), s)); let e = 1. - smoothstep(0., .03 + .03 * grob, kanten(lp, o)); w.f = m.farbe * (.93 + .1 * fa) * mix(vec3f(1.), vec3f(.78, .6, .4), clamp(e * m.kante + smoothstep(.45, .75, grob) * m.fleck, 0., 1.)); }
    case 6u: { let g2 = fbm(lp * 38. + s, 3); w.f = mix(m.farbe, m.farbe2, fract(z * 13.7) * .75 + (g2 - .5) * .5) * (.68 + .6 * fract(z * 91.3)) * (.75 + .5 * g2); let ka = smoothstep(.55, .72, fbm(lp * 13. + s * 3., 4)) * m.fleck; w.f = mix(w.f, vec3f(.5, .46, .4), ka * .55); w.f *= 1. - .5 * smoothstep(.6, .8, fbm(lp * 21. + s * 5., 3)); }
    case 7u: { let x = q * m.massstab; let i = floor(x); let f = min(fract(x), 1. - fract(x)); let e = min(f.x, f.y) / m.massstab; let c = (i32(i.x) + i32(i.y)) & 1; let r = hk(vec3i(vec2i(i), 1)); let ma = fbm(vec3f(q * 9., r * 40.), 5); w.f = select(m.farbe, m.farbe2, c == 1) * (.8 + .35 * r) * (.72 + .56 * ma); let fu = 1. - smoothstep(.0006, .0022, e); w.f = mix(w.f, vec3f(.055, .045, .035), fu); let tr = fbm(vec3f(q * 2.3, 3.), 4); w.rau = clamp(mix(m.rau + (ma - .5) * .22 + (tr - .45) * m.fleck, .9, fu), .05, 1.); w.f *= 1. - m.fleck * .4 * smoothstep(.4, .7, tr); }
    case 8u: { let b = smoothstep(.0, .012, fbm(lp * m.massstab + s, 5) - (1. - m.fleck * .52)); let g3 = fbm(lp * 1.3 + s + 3., 5); w.f = mix(m.farbe * (.7 + .6 * g3), m.farbe2 * (.8 + .4 * grob), b); let ru = smoothstep(.5, .72, fbm(vec3f(lp.x * 9., lp.y * .9, lp.z * 9.) + s, 5)); w.f *= 1. - .45 * ru * m.p.y; w.f *= 1. - .75 * risse(lp * 1.7 + s) * m.p.x; }
    case 9u: { let c = zelle(q * m.massstab); let f = smoothstep(0., .2, c.y - c.x); w.f = mix(m.farbe2, m.farbe, .35 + .65 * f) * (.75 + .5 * grob); w.rau += (1. - f) * .2 + (grob - .5) * .25; let e = m.kante * smoothstep(.45, .65, fbm(lp * 9. + s, 4)); w.f = mix(w.f, m.farbe * 1.7 + .02, e * .6); w.rau += e * .2; }
    case 10u: { let ph = fract(q.x * m.p.x + q.y * m.p.y); w.f = mix(m.farbe * .55, m.farbe, sin(PI * ph)) * (.8 + .4 * ra(vec3f(ph * 14., q.y * 500., 1.))); w.f = mix(w.f, m.farbe2, m.p.w * smoothstep(.5, .6, ra(vec3f(q.y * 9., s, 2.)))); }
    case 11u: { let r = fbm(lp * 24. + s, 5); w.f = mix(m.farbe, m.farbe2, smoothstep(.35, .65, r)); }
    case 13u: { w.f = m.farbe * (.75 + .5 * ra(vec3f(q * 520., 2.))) * (.86 + .28 * grob); let ab = smoothstep(.5, .75, fbm(vec3f(q * 5., s), 4)) * m.fleck; w.f = mix(w.f, m.farbe2, ab * .5); }
    default: { let sch = fbm(lp * 27. + s, 4); w.rau = clamp(m.rau + (sch - .5) * .3 * m.fleck, .02, 1.); w.f = m.farbe * (1. + (grob - .5) * .3 * m.fleck); if (m.kante > 0.) { let e = m.kante * (1. - smoothstep(0., .002 + .005 * grob, kanten(lp, o))); w.f = mix(w.f, m.farbe2, e); } }
  }
  let j = hk3(vec3i(i32(z * 65536.), 3, 11)) - .5; w.f *= 1. + m.streu * (j.x * 1.2 + j * .35); return w; }

struct Fl { p: vec3f, n: vec3f, ng: vec3f, f: vec3f, rau: f32, me: f32, glut: vec3f, m: Mat, innen: bool };
fn okt(e: u32) -> vec3f { let f = unpack2x16snorm(e); var n = vec3f(f, 1. - abs(f.x) - abs(f.y)); let t = max(-n.z, 0.); n.x += select(t, -t, n.x >= 0.); n.y += select(t, -t, n.y >= 0.); return normalize(n); }
fn flaeche(h: Hit, ro: vec3f, rd: vec3f, fein: bool) -> Fl {
  let i = h.i; let e1 = tri[i * 3u + 1u].xyz; let e2 = tri[i * 3u + 2u].xyz; let o = obj[u32(tri[i * 3u].w)]; let m = mats[u32(o.halb.w)]; let a = i * 9u; let w0 = 1. - h.u - h.v; var F: Fl; F.m = m; F.p = tri[i * 3u].xyz + e1 * h.u + e2 * h.v;
  var ng = normalize(cross(e1, e2)); var n = normalize(okt(att[a]) * w0 + okt(att[a + 1u]) * h.u + okt(att[a + 2u]) * h.v); if (dot(ng, n) < 0.) { ng = -ng; } F.innen = dot(ng, rd) > 0.; if (F.innen) { ng = -ng; n = -n; }
  let t0 = vec2f(bitcast<f32>(att[a + 3u]), bitcast<f32>(att[a + 4u])); let t1 = vec2f(bitcast<f32>(att[a + 5u]), bitcast<f32>(att[a + 6u])); let t2 = vec2f(bitcast<f32>(att[a + 7u]), bitcast<f32>(att[a + 8u])); let uv = t0 * w0 + t1 * h.u + t2 * h.v;
  let P = vec4f(F.p, 1.); let lp = vec3f(dot(o.i0, P), dot(o.i1, P), dot(o.i2, P)); let nl = abs(vec3f(dot(o.i0.xyz, n), dot(o.i1.xyz, n), dot(o.i2.xyz, n)));
  var q = uv; var ax = 0; if (m.uvraum < .5) { if (nl.y >= nl.x && nl.y >= nl.z) { q = lp.xz; ax = 1; } else if (nl.x >= nl.z) { q = lp.zy; ax = 2; } else { q = lp.xy; } }
  let W0 = wert(m, lp, q, o); F.f = W0.f; F.rau = W0.rau; F.me = W0.me; F.glut = m.glut;
  if (m.bild >= 0.) { let b = textureSampleLevel(bilder, sam, vec2f(uv.x, 1. - uv.y), i32(m.bild), 0.); if (m.gesampelt > 1.5) { F.glut = m.glut * b.rgb; F.f = mix(F.f, b.rgb, b.a * .3); } else { F.f = mix(F.f, b.rgb * mix(1., .7 + .6 * fbm(lp * 19., 4), .5), b.a); F.rau = mix(F.rau, clamp(m.rau, .3, 1.), b.a); F.me *= 1. - b.a; } }
  if (fein && m.relief > 0.) { let h0 = hoehe(m, lp, q, o); var g: vec3f; let ep = 2.5e-4;
    if (m.uvraum > .5) { let d1 = t1 - t0; let d2 = t2 - t0; let det = d1.x * d2.y - d1.y * d2.x; if (abs(det) > 1e-14) { let pu = (e1 * d2.y - e2 * d1.y) / det; let pv = (e2 * d1.x - e1 * d2.x) / det; let eu = ep / max(length(pu), 1e-5); let ev = ep / max(length(pv), 1e-5); g = normalize(pu) * (hoehe(m, lp, q + vec2f(eu, 0.), o) - h0) / ep + normalize(pv) * (hoehe(m, lp, q + vec2f(0., ev), o) - h0) / ep; } }
    else { var qx = q; var qy = q; var qz = q; if (ax == 1) { qx.x += ep; qz.y += ep; } else if (ax == 2) { qz.x += ep; qy.y += ep; } else { qx.x += ep; qy.y += ep; }
      let l = vec3f(hoehe(m, lp + vec3f(ep, 0., 0.), qx, o), hoehe(m, lp + vec3f(0., ep, 0.), qy, o), hoehe(m, lp + vec3f(0., 0., ep), qz, o)) - h0; g = (o.i0.xyz * l.x + o.i1.xyz * l.y + o.i2.xyz * l.z) / ep; }
    g *= m.relief; g = g - n * dot(g, n); let lg = length(g); if (lg > 1.6) { g *= 1.6 / lg; } n = normalize(n - g); }
  if (m.staub > 0.) { let d = clamp(m.staub * smoothstep(.35, .95, ng.y) * (.35 + 1.1 * fbm(F.p * 17., 4)) , 0., .92); F.f = mix(F.f, vec3f(.36, .325, .28), d * .75); F.rau = mix(F.rau, 1., d); F.me *= 1. - d; }
  if (dot(n, rd) > -.02) { n = normalize(n - rd * (dot(n, rd) + .03)); }
  F.f = clamp(F.f, vec3f(.002), vec3f(.97)); F.rau = clamp(F.rau, .03, 1.); F.n = n; F.ng = ng; return F; }

// ---------- Streuung
fn basis(n: vec3f) -> mat3x3f { let s = select(-1., 1., n.z >= 0.); let a = -1. / (s + n.z); let b = n.x * n.y * a; return mat3x3f(vec3f(1. + s * n.x * n.x * a, s * b, -s * n.x), vec3f(b, s + n.y * n.y * a, -n.y), n); }
fn kosinus(n: vec3f) -> vec3f { let r = zz2(); let a = 2. * PI * r.x; let s = sqrt(r.y); return basis(n) * vec3f(cos(a) * s, sin(a) * s, sqrt(1. - r.y)); }
fn fresnel(f0: vec3f, c: f32) -> vec3f { let k = 1. - clamp(c, 0., 1.); let k2 = k * k; return f0 + (1. - f0) * k2 * k2 * k; }
fn glanz(F: Fl, v: vec3f, l: vec3f, f0: vec3f) -> vec3f { let h = normalize(v + l); let nl = dot(F.n, l); let nv = max(dot(F.n, v), 1e-3); if (nl <= 0.) { return vec3f(0.); } let a = F.rau * F.rau; let a2 = a * a; let nh = dot(F.n, h); let d = nh * nh * (a2 - 1.) + 1.; let D = a2 / (PI * d * d); let V = .5 / (nl * sqrt(nv * nv * (1. - a2) + a2) + nv * sqrt(nl * nl * (1. - a2) + a2)); return fresnel(f0, dot(v, h)) * D * V; }
fn vndf(F: Fl, v: vec3f) -> vec3f { let B = basis(F.n); let vl = v * B; let a = F.rau * F.rau; let vh = normalize(vec3f(a * vl.xy, vl.z)); let r = zz2(); let ph = 2. * PI * r.x; let z = (1. - r.y) * (1. + vh.z) - vh.z; let s = sqrt(clamp(1. - z * z, 0., 1.)); let c = vec3f(s * cos(ph), s * sin(ph), z) + vh; return B * normalize(vec3f(a * c.xy, max(1e-5, c.z))); }
struct Pr { d: vec3f, t: f32, L: vec3f };
fn lichtprobe(i: u32, p: vec3f) -> Pr { let l = licht[i]; let r = zz2(); var o: Pr;
  if (l.art < .5) { let w = p - l.p; let dw = length(w); let B = basis(w / dw); let ph = 2. * PI * r.x; let s = sqrt(r.y); let q = l.p + (B[0] * cos(ph) + B[1] * sin(ph)) * s * l.r; let dv = q - p; let d2 = dot(dv, dv); let d = sqrt(d2); o.d = dv / d; o.t = max(d - l.r * 1.06 - 1e-3, 0.); o.L = l.farbe * PI * l.r * l.r / max(d2, l.r * l.r); if (l.kc > -1.) { o.L *= smoothstep(l.kw, l.kc, dot(-o.d, l.u)); } }
  else { let q = l.p + l.u * (r.x * 2. - 1.) + l.v * (r.y * 2. - 1.); let dv = q - p; let d2 = dot(dv, dv); let d = sqrt(d2); o.d = dv / d; o.t = d - 2e-3; let nn = cross(l.u, l.v); let A = length(nn); let c = dot(-o.d, nn / A); o.L = l.farbe * max(c, 0.) * 4. * A / max(d2, 1e-3); if (l.kc > -1.) { o.L *= smoothstep(l.kw, l.kc, c); } }
  return o; }
fn lum(c: vec3f) -> f32 { return dot(c, vec3f(.2126, .7152, .0722)); }
fn direkt(F: Fl, v: vec3f, f0: vec3f, kd: vec3f) -> vec3f {
  var su = 0.; var be: Pr; var bw = vec3f(0.); var bs = 0.;
  for (var i = 0u; i < u.lichter; i++) { let q = lichtprobe(i, F.p); if (q.L.x + q.L.y + q.L.z <= 0.) { continue; } let c = dot(F.n, q.d); let cg = dot(F.ng, q.d); var b = vec3f(0.);
    if (c > 0. && cg > 0.) { let sa = F.m.samt * pow(1. - max(dot(F.n, v), 0.), 3.); b = kd * (1. - F.m.durch) * (1. + sa * 2.) * c / PI; if (F.rau >= .16) { b += glanz(F, v, q.d, f0) * c; } } else if (F.m.durch > 0. && c < 0. && cg < 0.) { b = kd * F.m.durch * -c / PI; }
    b *= q.L; let w = lum(b) + 1e-9; su += w; if (zz() * su < w) { be = q; bw = b; bs = w; } }
  if (bs <= 1e-8) { return vec3f(0.); } let seite = select(-1., 1., dot(F.ng, be.d) > 0.); return bw * (su / bs) * schatten(F.p + F.ng * 2e-4 * seite, be.d, be.t); }
fn dicht(p: vec3f) -> f32 { let n = fbm(p * u.dunst.z + vec3f(3., 9., 1.), 5); let k = smoothstep(.3, .74, n); return u.dunst.x * mix(.35 + 1.3 * k, 2.4 * k * k, u.dunst.w); }
fn schleier(ro: vec3f, rd: vec3f, t: f32) -> vec3f { let tt = min(t, u.dunst.y); var s = zz() * tt;
  if (zz() < .5) { let c = licht[min(u32(zz() * f32(u.lichter)), u.lichter - 1u)].p - ro; let d = dot(c, rd); let D = max(sqrt(max(dot(c, c) - d * d, 0.)), .02); let a = atan2(-d, D); let b = atan2(tt - d, D); s = clamp(d + D * tan(mix(a, b, zz())), 0., tt); }
  let p = ro + rd * s; var dq = .5 / tt; for (var i = 0u; i < u.lichter; i++) { let c = licht[i].p - ro; let d = dot(c, rd); let D = max(sqrt(max(dot(c, c) - d * d, 0.)), .02); dq += .5 / f32(u.lichter) * D / ((atan2(tt - d, D) - atan2(-d, D)) * (D * D + (s - d) * (s - d))); } var su = 0.; var be: Pr; var bs = 0.;
  for (var i = 0u; i < u.lichter; i++) { let q = lichtprobe(i, p); let w = lum(q.L); su += w; if (w > 0. && zz() * su < w) { be = q; bs = w; } }
  if (bs <= 1e-9) { return vec3f(0.); } let g = .35; let ph = (1. - g * g) / (4. * PI * pow(1. + g * g - 2. * g * dot(rd, be.d), 1.5)); return be.L * (su / bs) * ph * dicht(p) / dq * schatten(p, be.d, be.t) * u.dunst2.rgb; }

fn pfad(ro0: vec3f, rd0: vec3f, aus: ptr<function, array<vec4f, 3>>) {
  var ro = ro0; var rd = rd0; var T = vec3f(1.); var L = vec3f(0.); var spiegel = true; var rau = false; var al = 1.; var merk = false; var tb = 0u; var b = 0u; var weg = 0.;
  loop { if (b > 24u || tb >= u.tiefe) { break; }
    let h = trace(ro, rd, 1e4);
    if (b == 0u && u.dunst.x > 0.) { L += schleier(ro, rd, h.t); T *= exp(-u.dunst.x * .9 * min(h.t, u.dunst.y)); }
    if (h.i == 0xffffffffu) { if (b == 0u) { al = select(1., 0., u.nackt == 1u); if (u.nackt == 0u) { L += T * u.himmel.rgb; } } else { let c = T * u.himmel.rgb * (.55 + .45 * rd.y); L += c; if (!merk) { al = select(1., .15, u.nackt == 1u && spiegel); } } break; }
    var F = flaeche(h, ro, rd, spiegel); let milch = F.m.brech > 0. && F.m.samt > 0. && zz() < F.m.samt; if (milch) { F.m.durch = .5; F.m.samt = 0.; F.rau = .3; } let v = -rd; if (!merk) { weg += h.t; }
    if (F.glut.x + F.glut.y + F.glut.z > 0. && ((spiegel && !rau) || F.m.gesampelt < .5 || F.m.gesampelt > 2.5)) { var c = T * F.glut; if (b > 0u) { c = min(c, vec3f(u.klemme * 3.)); } L += c; }
    if (F.m.brech > 0. && !milch) { // Glas, Folie; samt = Anteil milchig streuender Stellen
      let c = max(dot(F.n, v), 0.); let eta = select(1. / F.m.brech, F.m.brech, F.innen); let r0 = pow((1. - F.m.brech) / (1. + F.m.brech), 2.); var fr = r0 + (1. - r0) * pow(1. - c, 5.);
      if (F.m.durch > .5) { fr = 2. * fr / (1. + fr); if (zz() < fr) { rd = reflect(rd, F.n); ro = F.p + F.ng * 2e-4; } else { T *= F.m.farbe; ro = F.p - F.ng * 2e-4; } }
      else { var nn = F.n; if (F.rau > .05) { nn = vndf(F, v); } let rf = refract(rd, nn, eta); if (F.innen && dot(rf, rf) > .5) { let c2 = dot(-rf, F.n) * -1.; fr = r0 + (1. - r0) * pow(1. - abs(c2), 5.); } if (dot(rf, rf) < .5 || zz() < fr) { rd = reflect(rd, nn); if (dot(rd, F.ng) < 0.) { rd = reflect(rd, F.ng); } ro = F.p + F.ng * 2e-4; } else { rd = normalize(rf); ro = F.p - F.ng * 2e-4; if (F.innen) { T *= pow(F.m.farbe, vec3f(max(h.t * F.m.massstab, .1))); } } }
      spiegel = true; b++; continue; }
    if (!merk) { merk = true; (*aus)[1] = vec4f(F.f, weg); (*aus)[2] = vec4f(F.n, 0.); }
    let f0 = mix(vec3f(.045), F.f, F.me); let kd = F.f * (1. - F.me);
    var d = T * direkt(F, v, f0, kd * (1. - fresnel(vec3f(.04), dot(F.n, v)))); if (tb > 0u) { d = min(d, vec3f(u.klemme)); } L += d;
    let fv = fresnel(f0, max(dot(F.n, v), 0.)); let ls = lum(fv); let pS = clamp(ls / (ls + lum(kd) + 1e-5), .08, .97);
    if (zz() < pS) { let hh = vndf(F, v); rd = reflect(-v, hh); let nl = dot(F.n, rd); if (nl <= 0. || dot(F.ng, rd) <= 0.) { break; } let a = F.rau * F.rau; let a2 = a * a; let nv = max(dot(F.n, v), 1e-3); let g1 = 2. * nv / (nv + sqrt(a2 + (1. - a2) * nv * nv)); let g2 = 2. * nv * nl / (nl * sqrt(a2 + (1. - a2) * nv * nv) + nv * sqrt(a2 + (1. - a2) * nl * nl)); T *= fresnel(f0, max(dot(v, hh), 0.)) * (g2 / g1) / pS; spiegel = F.rau < .16; rau = rau || !spiegel; ro = F.p + F.ng * 2e-4; }
    else { T *= kd * (1. - fv) / (1. - pS); spiegel = false; rau = true; if (F.m.durch > 0. && zz() < F.m.durch) { rd = kosinus(-F.n); ro = F.p - F.ng * 2e-4; } else { rd = kosinus(F.n); if (dot(rd, F.ng) < 0.) { break; } ro = F.p + F.ng * 2e-4; } }
    tb++; b++; if (tb > 2u) { let p = clamp(max(T.x, max(T.y, T.z)), .05, .95); if (zz() > p) { break; } T /= p; } }
  if (!(L.x + L.y + L.z < 1e6)) { L = vec3f(0.); } (*aus)[0] = vec4f(L, al); }

fn linse() -> vec2f { let r = zz2(); if (u.blatt < 3.) { let a = 2. * PI * r.x; return vec2f(cos(a), sin(a)) * sqrt(r.y); } let k = floor(r.x * u.blatt); let f = fract(r.x * u.blatt); let s = 2. * PI / u.blatt; let a = vec2f(cos(k * s + .3), sin(k * s + .3)); let b = vec2f(cos((k + 1.) * s + .3), sin((k + 1.) * s + .3)); let q = sqrt(r.y); return (a * (1. - f) + b * f) * q; }
@compute @workgroup_size(8, 8) fn haupt(@builtin(global_invocation_id) g: vec3u) {
  let x = g.x + u.x0; let y = g.y + u.y0; if (x >= u.w || y >= u.h) { return; } let i = y * u.w + x; rs = (i * 1973u + u.probe * 9277u + u.saat * 26699u) | 1u; zz(); rs ^= u.probe * 2654435769u; zz();
  let j = zz2() + zz2() - .5; let s = (vec2f(f32(x), f32(y)) + j) / vec2f(f32(u.w), f32(u.h)) * 2. - 1.;
  let d = normalize(u.vo.xyz + u.re.xyz * (s.x * u.re.w + u.pos.w) + u.ho.xyz * (-s.y * u.ho.w + u.vo.w)); let ft = u.fokus / dot(d, u.vo.xyz); let zi = u.pos.xyz + d * ft; let l = linse() * u.blende; let ro = u.pos.xyz + u.re.xyz * l.x + u.ho.xyz * l.y;
  var aus: array<vec4f, 3>; pfad(ro, normalize(zi - ro), &aus); let c = aus[0]; let ml = max(c.x, max(c.y, c.z)); let kk = select(1., u.klemme * 12. / ml, ml > u.klemme * 12.);
  film[i * 3u] += vec4f(c.rgb * kk, c.a); film[i * 3u + 1u] += aus[1]; film[i * 3u + 2u] += vec4f(aus[2].xyz, ml * ml); }
