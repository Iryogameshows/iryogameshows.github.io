/* Gebaut von tools/jury3d/baue.mjs - nicht von Hand aendern. Enthaelt three.js 0.188.0 (MIT). */
(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ch=0,Hl=1,Ph=2;var Gl=0,Ar=1,Ih=2,Fs=3,Ci=0,je=1,ze=2,Ki=0,Bs=1,Rr=2,Vl=3,Wl=4,no=5;var Qi=100,Lh=101,Dh=102,Nh=103,Uh=104,Fh=200,ji=201,Bh=202,Oh=203,ql=204,Xl=205,zh=206,kh=207,Hh=208,Gh=209,Vh=210,Wh=211,qh=212,Xh=213,Yh=214,ba=0,Ea=1,Ta=2,vs=3,wa=4,Aa=5,Ra=6,Ca=7,Yl=0,Zh=1,Jh=2,ei=0,Zl=1,Jl=2,$l=3,Kl=4,Ql=5,Cr=6,jl=7;var tc=300,pi=301,Pi=302,Pr=303,Ir=304,Ms=1e3,Kn=1001,Pa=1002,Ue=1003,io=1004;var ec=1005;var pn=1006,$h=1007;var ts=1008;var Sn=1009,nc=1010,ic=1011,Os=1012,so=1013,Rn=1014,tn=1015,Cn=1016,ro=1017,ao=1018,es=1020,sc=35902,rc=35899,ac=1021,oc=1022,Xn=1023,Qn=1026,ni=1027,oo=1028,lo=1029,Ii=1030,co=1031;var ho=1033,Lr=33776,Dr=33777,Nr=33778,Ur=33779,uo=35840,fo=35841,po=35842,mo=35843,go=36196,xo=37492,_o=37496,yo=37488,vo=37489,Fr=37490,Mo=37491,So=37808,bo=37809,Eo=37810,To=37811,wo=37812,Ao=37813,Ro=37814,Co=37815,Po=37816,Io=37817,Lo=37818,Do=37819,No=37820,Uo=37821,Fo=36492,Bo=36494,Oo=36495,zo=36283,ko=36284,Br=36285,Ho=36286;var nr=2300,Ia=2301,Ma=2302,Cl=2303,Pl=2400,Il=2401,Ll=2402;var Kh=3200;var Go=0,Qh=1,mi="",un="srgb",ir="srgb-linear",sr="linear",be="srgb";var Sa=7680;var jh=519,tu=512,eu=513,nu=514,lc=515,iu=516,su=517,cc=518,hc=519,ru=35044;var uc="300 es",Ln=2e3,Ss=2001;function ld(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var cd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(cd.Float16Array=Float16Array);function hd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function au(){let i=rr("canvas");return i.style.display="block",i}var Yc={},bs=null;function dc(...i){let t="THREE."+i.shift();bs?bs("log",t,...i):console.log(t,...i)}function ou(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=ou(i);let t="THREE."+i.shift();if(bs)bs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Yt(...i){i=ou(i);let t="THREE."+i.shift();if(bs)bs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Dn(...i){let t=i.join(" ");t in Yc||(Yc[t]=!0,Jt(...i))}function lu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var cu={[ba]:ba,[Ta]:Ra,[wa]:wa,[vs]:Aa,[Ea]:Ea,[Ra]:Ta,[Ca]:Ca,[Aa]:vs},jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nl=Math.PI/180,ar=180/Math.PI;function zs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function ud(i,t){return(i%t+t)%t}function il(i,t,e){return(1-e)*i+e*t}function Vo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function fc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function dd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=fc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function fd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=fc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var dt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let o=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],p=r[a+1],d=r[a+2],_=r[a+3];if(f!==_||o!==u||c!==p||h!==d){let g=o*u+c*p+h*d+f*_;g<0&&(u=-u,p=-p,d=-d,_=-_,g=-g);let m=1-l;if(g<.9995){let b=Math.acos(g),M=Math.sin(b);m=Math.sin(m*b)/M,l=Math.sin(l*b)/M,o=o*m+u*l,c=c*m+p*l,h=h*m+d*l,f=f*m+_*l}else{o=o*m+u*l,c=c*m+p*l,h=h*m+d*l,f=f*m+_*l;let b=1/Math.sqrt(o*o+c*c+h*h+f*f);o*=b,c*=b,h*=b,f*=b}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],p=r[a+2],d=r[a+3];return t[e]=l*d+h*f+o*p-c*u,t[e+1]=o*d+h*u+c*f-l*p,t[e+2]=c*d+h*p+l*u-o*f,t[e+3]=h*d-l*f-o*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(s/2),f=l(r/2),u=o(n/2),p=o(s/2),d=o(r/2);switch(a){case"XYZ":this._x=u*h*f+c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f-u*p*d;break;case"YXZ":this._x=u*h*f+c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f+u*p*d;break;case"ZXY":this._x=u*h*f-c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f-u*p*d;break;case"ZYX":this._x=u*h*f-c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f+u*p*d;break;case"YZX":this._x=u*h*f+c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f-u*p*d;break;case"XZY":this._x=u*h*f-c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f+u*p*d;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],h=e[6],f=e[10],u=n+l+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-o)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>l&&n>f){let p=2*Math.sqrt(1+n-l-f);this._w=(h-o)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(l>f){let p=2*Math.sqrt(1+l-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(o+h)/p}else{let p=2*Math.sqrt(1+f-n-l);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(o+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=n*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-s*l,this._w=a*h-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*s-l*n),h=2*(l*e-r*s),f=2*(r*n-a*e);return this.x=e+o*c+a*f-l*h,this.y=n+o*h+l*c-r*f,this.z=s+o*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return sl.copy(this).projectOnVector(t),this.sub(sl)}reflect(t){return this.sub(sl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sl=new G,Zc=new mn,te=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c)}set(t,e,n,s,r,a,l,o,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],d=n[8],_=s[0],g=s[3],m=s[6],b=s[1],M=s[4],S=s[7],v=s[2],E=s[5],x=s[8];return r[0]=a*_+l*b+o*v,r[3]=a*g+l*M+o*E,r[6]=a*m+l*S+o*x,r[1]=c*_+h*b+f*v,r[4]=c*g+h*M+f*E,r[7]=c*m+h*S+f*x,r[2]=u*_+p*b+d*v,r[5]=u*g+p*M+d*E,r[8]=u*m+p*S+d*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*a*h-e*l*c-n*r*h+n*l*o+s*r*c-s*a*o}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],f=h*a-l*c,u=l*o-h*r,p=c*r-a*o,d=e*f+n*u+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(l*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*o)*_,t[5]=(s*r-l*e)*_,t[6]=p*_,t[7]=(n*o-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+t,-s*c,s*o,-s*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return Dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rl.makeScale(t,e)),this}rotate(t){return Dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rl.makeRotation(-t)),this}translate(t,e){return Dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},rl=new te,Jc=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$c=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pd(){let i={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===be&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===be&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mi?sr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ir]:{primaries:t,whitePoint:n,transfer:sr,toXYZ:Jc,fromXYZ:$c,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:t,whitePoint:n,transfer:be,toXYZ:Jc,fromXYZ:$c,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}var _e=pd();function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rs,La=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{rs===void 0&&(rs=rr("canvas")),rs.width=t.width,rs.height=t.height;let s=rs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=rs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=rr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hi(e[n]/255)*255):e[n]=hi(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},md=0,Es=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(al(s[a].image)):r.push(al(s[a]))}else r=al(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?La.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var gd=0,ol=new G,gn=class i extends jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=pn,a=ts,l=Xn,o=Sn,c=i.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=zs(),this.name="",this.source=new Es(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ol).x}get height(){return this.source.getSize(ol).y}get depth(){return this.source.getSize(ol).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ms:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case Pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ms:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case Pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=tc;gn.DEFAULT_ANISOTROPY=1;var Ee=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=oe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,o=t.elements,c=o[0],h=o[4],f=o[8],u=o[1],p=o[5],d=o[9],_=o[2],g=o[6],m=o[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(d+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,S=(p+1)/2,v=(m+1)/2,E=(h+u)/4,x=(f+_)/4,y=(d+g)/4;return M>S&&M>v?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=x/n):S>v?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=y/s):v<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),n=x/r,s=y/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-d)*(g-d)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-d)/b,this.y=(f-_)/b,this.z=(u-h)/b,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Da=class extends jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Es(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Da{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},or=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Na=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ce=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,o,c,h,f,u,p,d,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c,h,f,u,p,d,_,g)}set(t,e,n,s,r,a,l,o,c,h,f,u,p,d,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=l,m[13]=o,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=p,m[7]=d,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/as.setFromMatrixColumn(t,0).length(),r=1/as.setFromMatrixColumn(t,1).length(),a=1/as.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*f,d=l*h,_=l*f;e[0]=o*h,e[4]=-o*f,e[8]=c,e[1]=p+d*c,e[5]=u-_*c,e[9]=-l*o,e[2]=_-u*c,e[6]=d+p*c,e[10]=a*o}else if(t.order==="YXZ"){let u=o*h,p=o*f,d=c*h,_=c*f;e[0]=u+_*l,e[4]=d*l-p,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-l,e[2]=p*l-d,e[6]=_+u*l,e[10]=a*o}else if(t.order==="ZXY"){let u=o*h,p=o*f,d=c*h,_=c*f;e[0]=u-_*l,e[4]=-a*f,e[8]=d+p*l,e[1]=p+d*l,e[5]=a*h,e[9]=_-u*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let u=a*h,p=a*f,d=l*h,_=l*f;e[0]=o*h,e[4]=d*c-p,e[8]=u*c+_,e[1]=o*f,e[5]=_*c+u,e[9]=p*c-d,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let u=a*o,p=a*c,d=l*o,_=l*c;e[0]=o*h,e[4]=_-u*f,e[8]=d*f+p,e[1]=f,e[5]=a*h,e[9]=-l*h,e[2]=-c*h,e[6]=p*f+d,e[10]=u-_*f}else if(t.order==="XZY"){let u=a*o,p=a*c,d=l*o,_=l*c;e[0]=o*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=a*h,e[9]=p*f-d,e[2]=d*f-p,e[6]=l*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xd,t,_d)}lookAt(t,e,n){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),_i.crossVectors(n,En),_i.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),_i.crossVectors(n,En)),_i.normalize(),qr.crossVectors(En,_i),s[0]=_i.x,s[4]=qr.x,s[8]=En.x,s[1]=_i.y,s[5]=qr.y,s[9]=En.y,s[2]=_i.z,s[6]=qr.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],d=n[2],_=n[6],g=n[10],m=n[14],b=n[3],M=n[7],S=n[11],v=n[15],E=s[0],x=s[4],y=s[8],A=s[12],T=s[1],C=s[5],L=s[9],D=s[13],O=s[2],V=s[6],$=s[10],Y=s[14],at=s[3],tt=s[7],lt=s[11],xt=s[15];return r[0]=a*E+l*T+o*O+c*at,r[4]=a*x+l*C+o*V+c*tt,r[8]=a*y+l*L+o*$+c*lt,r[12]=a*A+l*D+o*Y+c*xt,r[1]=h*E+f*T+u*O+p*at,r[5]=h*x+f*C+u*V+p*tt,r[9]=h*y+f*L+u*$+p*lt,r[13]=h*A+f*D+u*Y+p*xt,r[2]=d*E+_*T+g*O+m*at,r[6]=d*x+_*C+g*V+m*tt,r[10]=d*y+_*L+g*$+m*lt,r[14]=d*A+_*D+g*Y+m*xt,r[3]=b*E+M*T+S*O+v*at,r[7]=b*x+M*C+S*V+v*tt,r[11]=b*y+M*L+S*$+v*lt,r[15]=b*A+M*D+S*Y+v*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],d=t[3],_=t[7],g=t[11],m=t[15],b=o*p-c*u,M=l*p-c*f,S=l*u-o*f,v=a*p-c*h,E=a*u-o*h,x=a*f-l*h;return e*(_*b-g*M+m*S)-n*(d*b-g*v+m*E)+s*(d*M-_*v+m*x)-r*(d*S-_*E+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],h=t[10];return e*(a*h-l*c)-n*(r*h-l*o)+s*(r*c-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],d=t[12],_=t[13],g=t[14],m=t[15],b=e*l-n*a,M=e*o-s*a,S=e*c-r*a,v=n*o-s*l,E=n*c-r*l,x=s*c-r*o,y=h*_-f*d,A=h*g-u*d,T=h*m-p*d,C=f*g-u*_,L=f*m-p*_,D=u*m-p*g,O=b*D-M*L+S*C+v*T-E*A+x*y;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/O;return t[0]=(l*D-o*L+c*C)*V,t[1]=(s*L-n*D-r*C)*V,t[2]=(_*x-g*E+m*v)*V,t[3]=(u*E-f*x-p*v)*V,t[4]=(o*T-a*D-c*A)*V,t[5]=(e*D-s*T+r*A)*V,t[6]=(g*S-d*x-m*M)*V,t[7]=(h*x-u*S+p*M)*V,t[8]=(a*L-l*T+c*y)*V,t[9]=(n*T-e*L-r*y)*V,t[10]=(d*E-_*S+m*b)*V,t[11]=(f*S-h*E-p*b)*V,t[12]=(l*A-a*C-o*y)*V,t[13]=(e*C-n*A+s*y)*V,t[14]=(_*M-d*v-g*b)*V,t[15]=(h*v-f*M+u*b)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,o=t.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+n,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,h=a+a,f=l+l,u=r*c,p=r*h,d=r*f,_=a*h,g=a*f,m=l*f,b=o*c,M=o*h,S=o*f,v=n.x,E=n.y,x=n.z;return s[0]=(1-(_+m))*v,s[1]=(p+S)*v,s[2]=(d-M)*v,s[3]=0,s[4]=(p-S)*E,s[5]=(1-(u+m))*E,s[6]=(g+b)*E,s[7]=0,s[8]=(d+M)*x,s[9]=(g-b)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=as.set(s[0],s[1],s[2]).length(),l=as.set(s[4],s[5],s[6]).length(),o=as.set(s[8],s[9],s[10]).length();r<0&&(a=-a),On.copy(this);let c=1/a,h=1/l,f=1/o;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=f,On.elements[9]*=f,On.elements[10]*=f,e.setFromRotationMatrix(On),n.x=a,n.y=l,n.z=o,this}makePerspective(t,e,n,s,r,a,l=Ln,o=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),d,_;if(o)d=r/(a-r),_=a*r/(a-r);else if(l===Ln)d=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(l===Ss)d=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=Ln,o=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),d,_;if(o)d=1/(a-r),_=a/(a-r);else if(l===Ln)d=-2/(a-r),_=-(a+r)/(a-r);else if(l===Ss)d=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},as=new G,On=new ce,xd=new G(0,0,0),_d=new G(1,1,1),_i=new G,qr=new G,En=new G,Kc=new ce,Qc=new mn,Gn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-oe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Kc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qc.setFromEuler(this),this.setFromQuaternion(Qc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yd=0,jc=new G,os=new mn,ri=new ce,Xr=new G,Ys=new G,vd=new G,Md=new mn,th=new G(1,0,0),eh=new G(0,1,0),nh=new G(0,0,1),ih={type:"added"},Sd={type:"removed"},ls={type:"childadded",child:null},ll={type:"childremoved",child:null},cl=!0,hl=!0,_n=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new Gn,n=new mn,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new te}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=cl,this.matrixWorldAutoUpdate=hl,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.multiply(os),this}rotateOnWorldAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.premultiply(os),this}rotateX(t){return this.rotateOnAxis(th,t)}rotateY(t){return this.rotateOnAxis(eh,t)}rotateZ(t){return this.rotateOnAxis(nh,t)}translateOnAxis(t,e){return jc.copy(t).applyQuaternion(this.quaternion),this.position.add(jc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(th,t)}translateY(t){return this.translateOnAxis(eh,t)}translateZ(t){return this.translateOnAxis(nh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xr.copy(t):Xr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(Ys,Xr,this.up):ri.lookAt(Xr,Ys,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),os.setFromRotationMatrix(ri),this.quaternion.premultiply(os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ih),ls.child=t,this.dispatchEvent(ls),ls.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sd),ll.child=t,this.dispatchEvent(ll),ll.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ih),ls.child=t,this.dispatchEvent(ls),ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,t,vd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,Md,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let f=o[c];r(t.shapes,f)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),d=a(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hl=t}};_n.DEFAULT_UP=new G(0,1,0);var Ht=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},bd={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,d=.005;c.inputState.pinching&&u>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(bd)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},Fi={h:0,s:0,l:0};function ul(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=_e.workingColorSpace){if(t=ud(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ul(a,r,t+1/3),this.g=ul(a,r,t),this.b=ul(a,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=un){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){let n=hu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return _e.workingToColorSpace(an.copy(this),t),Math.round(oe(an.r*255,0,255))*65536+Math.round(oe(an.g*255,0,255))*256+Math.round(oe(an.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(an.copy(this),e);let n=an.r,s=an.g,r=an.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let f=a-l;switch(c=h<=.5?f/(a+l):f/(2-a-l),a){case n:o=(s-r)/f+(s<r?6:0);break;case s:o=(r-n)/f+2;break;case r:o=(n-s)/f+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=un){_e.workingToColorSpace(an.copy(this),t);let e=an.r,n=an.g,s=an.b;return t!==un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zn),this.setHSL(zn.h+t,zn.s+e,zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zn),t.getHSL(Fi),zn.s===0&&(zn.h=Fi.h),Fi.s===0&&(Fi.h=zn.h);let n=il(zn.h,Fi.h,e),s=il(zn.s,Fi.s,e),r=il(zn.l,Fi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Vt;Vt.NAMES=hu;var Gi=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},kn=new G,ai=new G,dl=new G,oi=new G,cs=new G,hs=new G,sh=new G,fl=new G,pl=new G,ml=new G,gl=new Ee,xl=new Ee,_l=new Ee,cr=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),kn.subVectors(t,e),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){kn.subVectors(s,e),ai.subVectors(n,e),dl.subVectors(t,e);let a=kn.dot(kn),l=kn.dot(ai),o=kn.dot(dl),c=ai.dot(ai),h=ai.dot(dl),f=a*c-l*l;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*o-l*h)*u,d=(a*h-l*o)*u;return r.set(1-p-d,d,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,s,r,a,l,o){return this.getBarycoord(t,e,n,s,oi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,oi.x),o.addScaledVector(a,oi.y),o.addScaledVector(l,oi.z),o)}static getInterpolatedAttribute(t,e,n,s,r,a){return gl.setScalar(0),xl.setScalar(0),_l.setScalar(0),gl.fromBufferAttribute(t,e),xl.fromBufferAttribute(t,n),_l.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(gl,r.x),a.addScaledVector(xl,r.y),a.addScaledVector(_l,r.z),a}static isFrontFacing(t,e,n,s){return kn.subVectors(n,e),ai.subVectors(t,e),kn.cross(ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),kn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;cs.subVectors(s,n),hs.subVectors(r,n),fl.subVectors(t,n);let o=cs.dot(fl),c=hs.dot(fl);if(o<=0&&c<=0)return e.copy(n);pl.subVectors(t,s);let h=cs.dot(pl),f=hs.dot(pl);if(h>=0&&f<=h)return e.copy(s);let u=o*f-h*c;if(u<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),e.copy(n).addScaledVector(cs,a);ml.subVectors(t,r);let p=cs.dot(ml),d=hs.dot(ml);if(d>=0&&p<=d)return e.copy(r);let _=p*c-o*d;if(_<=0&&c>=0&&d<=0)return l=c/(c-d),e.copy(n).addScaledVector(hs,l);let g=h*d-p*f;if(g<=0&&f-h>=0&&p-d>=0)return sh.subVectors(r,s),l=(f-h)/(f-h+(p-d)),e.copy(s).addScaledVector(sh,l);let m=1/(g+_+u);return a=_*m,l=u*m,e.copy(n).addScaledVector(cs,a).addScaledVector(hs,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ti=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yr.copy(n.boundingBox)),Yr.applyMatrix4(t.matrixWorld),this.union(Yr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Zs),Zr.subVectors(this.max,Zs),us.subVectors(t.a,Zs),ds.subVectors(t.b,Zs),fs.subVectors(t.c,Zs),!yl(Ed,us,ds,fs,Zr)))return!1;yi.subVectors(ds,us),vi.subVectors(fs,ds),Bi.subVectors(us,fs);let e=[0,-yi.z,yi.y,0,-vi.z,vi.y,0,-Bi.z,Bi.y,yi.z,0,-yi.x,vi.z,0,-vi.x,Bi.z,0,-Bi.x,-yi.y,yi.x,0,-vi.y,vi.x,0,-Bi.y,Bi.x,0];return yl(e,us,ds,fs,Zr)?(Jr.crossVectors(yi,vi),e=[Jr.x,Jr.y,Jr.z],yl(e,us,ds,fs,Zr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},li=[new G,new G,new G,new G,new G,new G,new G,new G],Hn=new G,Yr=new ti,us=new G,ds=new G,fs=new G,yi=new G,vi=new G,Bi=new G,Zs=new G,Zr=new G,Jr=new G,Oi=new G,Ed=[1,0,0,0,1,0,0,0,1];function yl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Oi.fromArray(i,r);let l=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),o=t.dot(Oi),c=e.dot(Oi),h=n.dot(Oi);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var Ge=new G,$r=new dt,Td=0,fn=class extends jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Td++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ru,this.updateRanges=[],this.gpuType=tn,this.version=0,this._normalizationScale=t!==void 0?fc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$r.fromBufferAttribute(this,e),$r.applyMatrix3(t),this.setXY(e,$r.x,$r.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):dd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):fd(t,this.array)}};var ws=class extends fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var As=class extends fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends fn{constructor(t,e,n){super(new Float32Array(t),e,n)}},wd=new ti,Js=new G,vl=new G,ui=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Js.subVectors(t,this.center);let e=Js.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Js,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Js.copy(t.center).add(vl)),this.expandByPoint(Js.copy(t.center).sub(vl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ad=0,In=new ce,Ml=new _n,ps=new G,Tn=new ti,$s=new ti,Jn=new G,Kr=new G,Qr=new G,Ae=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ld(t)?As:ws)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return Ml.lookAt(t),Ml.updateMatrix(),this.applyMatrix4(Ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kr.addVectors(this.boundingBox.min,Tn.min),Qr.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Kr),this.boundingBox.expandByPoint(Qr)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];$s.setFromBufferAttribute(l),this.morphTargetsRelative?(Kr.addVectors(Tn.min,$s.min),Qr.addVectors(Tn.max,$s.max),Tn.expandByPoint(Kr),Tn.expandByPoint(Qr)):(Tn.expandByPoint($s.min),Tn.expandByPoint($s.max))}Tn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Jn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Jn));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Jn.fromBufferAttribute(l,c),o&&(ps.fromBufferAttribute(t,c),Jn.add(ps)),s=Math.max(s,n.distanceToSquared(Jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new fn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)l[A]=new G,o[A]=new G;let h=new G,f=new G,u=new G,p=new dt,d=new dt,_=new dt,g=new G,m=new G;function b(A,T,C){c[A]=c[T]=c[C]=1,h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,T),u.fromBufferAttribute(n,C),p.fromBufferAttribute(r,A),d.fromBufferAttribute(r,T),_.fromBufferAttribute(r,C),f.sub(h),u.sub(h),d.sub(p),_.sub(p);let L=1/(d.x*_.y-_.x*d.y);isFinite(L)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(u,-d.y).multiplyScalar(L),m.copy(u).multiplyScalar(d.x).addScaledVector(f,-_.x).multiplyScalar(L),l[A].add(g),l[T].add(g),l[C].add(g),o[A].add(m),o[T].add(m),o[C].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,T=M.length;A<T;++A){let C=M[A],L=C.start,D=C.count;for(let O=L,V=Math.min(t.count,L+D);O<V;O+=3)b(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let S=new G,v=new G,E=new G,x=new G;function y(A){E.fromBufferAttribute(s,A),x.copy(E);let T=l[A];S.copy(T),S.sub(E.multiplyScalar(E.dot(T))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),v.crossVectors(x,T);let L=v.dot(o[A])<0?-1:1;a.setXYZW(A,S.x,S.y,S.z,L)}for(let A=0,T=n.count;A<T;++A)c[A]&&y(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new G,r=new G,a=new G,l=new G,o=new G,c=new G,h=new G,f=new G;if(t)for(let u=0,p=t.count;u<p;u+=3){let d=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),l.fromBufferAttribute(n,d),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),l.add(h),o.add(h),c.add(h),n.setXYZ(d,l.x,l.y,l.z),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Jn.fromBufferAttribute(t,e),Jn.normalize(),t.setXYZ(e,Jn.x,Jn.y,Jn.z)}toNonIndexed(){function t(l,o){let c=l.array,h=l.itemSize,f=l.normalized,u=new c.constructor(o.length*h),p=0,d=0;for(let _=0,g=o.length;_<g;_++){l.isInterleavedBufferAttribute?p=o[_]*l.data.stride+l.offset:p=o[_]*h;for(let m=0;m<h;m++)u[d++]=c[p++]}return new fn(u,h,f)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=t(o,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);o.push(p)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let o in n){let c=n[o];t.data.attributes[o]=c.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[o]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Sl=new G,Rd=new G,Cd=new te,dn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Sl.subVectors(n,e).cross(Rd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Sl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Cd.getNormalMatrix(t),s=this.coplanarPoint(Sl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Pd=0,Vn=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=zs(),this.name="",this.type="Material",this.blending=Bs,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ql,this.blendDst=Xl,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sa,this.stencilZFail=Sa,this.stencilZPass=Sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new dn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ci=new G,bl=new G,jr=new G,ta=new G,hr=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){bl.copy(t).add(e).multiplyScalar(.5),jr.copy(e).sub(t).normalize(),ta.copy(this.origin).sub(bl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(jr),l=ta.dot(this.direction),o=-ta.dot(jr),c=ta.lengthSq(),h=Math.abs(1-a*a),f,u,p,d;if(h>0)if(f=a*o-l,u=a*l-o,d=r*h,f>=0)if(u>=-d)if(u<=d){let _=1/h;f*=_,u*=_,p=f*(f+a*u+2*l)+u*(a*f+u+2*o)+c}else u=r,f=Math.max(0,-(a*u+l)),p=-f*f+u*(u+2*o)+c;else u=-r,f=Math.max(0,-(a*u+l)),p=-f*f+u*(u+2*o)+c;else u<=-d?(f=Math.max(0,-(-a*r+l)),u=f>0?-r:Math.min(Math.max(-r,-o),r),p=-f*f+u*(u+2*o)+c):u<=d?(f=0,u=Math.min(Math.max(-r,-o),r),p=u*(u+2*o)+c):(f=Math.max(0,-(a*r+l)),u=f>0?r:Math.min(Math.max(-r,-o),r),p=-f*f+u*(u+2*o)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+l)),p=-f*f+u*(u+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(bl).addScaledVector(jr,u),p}intersectSphere(t,e){if(t.radius<0)return null;ci.subVectors(t.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(l=(t.min.z-u.z)*f,o=(t.max.z-u.z)*f):(l=(t.max.z-u.z)*f,o=(t.min.z-u.z)*f),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,f=t.x-a.x,u=t.y-a.y,p=t.z-a.z,d=e.x-a.x,_=e.y-a.y,g=e.z-a.z,m=n.x-a.x,b=n.y-a.y,M=n.z-a.z,S=Math.abs(o),v=Math.abs(c),E=Math.abs(h),x,y,A,T,C,L,D,O,V,$,Y,at;if(S>=v&&S>=E?(A=o,L=f,V=d,at=m,o>=0?(x=c,y=h,T=u,C=p,D=_,O=g,$=b,Y=M):(x=h,y=c,T=p,C=u,D=g,O=_,$=M,Y=b)):v>=E?(A=c,L=u,V=_,at=b,c>=0?(x=h,y=o,T=p,C=f,D=g,O=d,$=M,Y=m):(x=o,y=h,T=f,C=p,D=d,O=g,$=m,Y=M)):(A=h,L=p,V=g,at=M,h>=0?(x=o,y=c,T=f,C=u,D=d,O=_,$=m,Y=b):(x=c,y=o,T=u,C=f,D=_,O=d,$=b,Y=m)),A===0)return null;let tt=x/A,lt=y/A,xt=1/A,Rt=T-tt*L,Wt=C-lt*L,et=D-tt*V,Mt=O-lt*V,Dt=$-tt*at,kt=Y-lt*at,_t=Dt*Mt-kt*et,P=Rt*kt-Wt*Dt,N=et*Wt-Mt*Rt;if(s){if(_t<0||P<0||N<0)return null}else if((_t<0||P<0||N<0)&&(_t>0||P>0||N>0))return null;let F=_t+P+N;if(F===0)return null;let z=xt*(_t*L+P*V+N*at);return(F>0?z<0:z>0)?null:this.at(z/F,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wn=class extends Vn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},rh=new ce,zi=new hr,ea=new ui,ah=new G,na=new G,ia=new G,sa=new G,oh=new G,lh=new G,ch=new G,ra=new dt,aa=new dt,oa=new dt,El=new Ee,la=new Ee,hh=new G,ca=new G,Ve=class extends _n{constructor(t=new Ae,e=new Wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){la.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=o[c];f!==0&&(El.fromBufferAttribute(a[c],e),l?la.addScaledVector(El,f):la.addScaledVector(El.sub(n),f))}n.add(la)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),zi.copy(t.ray).recast(t.near),!(ea.containsPoint(zi.origin)===!1&&(zi.intersectSphere(ea,ah)===null||zi.origin.distanceToSquared(ah)>(t.far-t.near)**2))&&(rh.copy(r).invert(),zi.copy(t.ray).applyMatrix4(rh),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(a))for(let d=0,_=u.length;d<_;d++){let g=u[d],m=a[g.materialIndex],b=Math.max(g.start,p.start),M=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let S=b,v=M;S<v;S+=3){let E=l.getX(S),x=l.getX(S+1),y=l.getX(S+2);s=ha(this,m,t,n,c,h,f,E,x,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=d,m=_;g<m;g+=3){let b=l.getX(g),M=l.getX(g+1),S=l.getX(g+2);s=ha(this,a,t,n,c,h,f,b,M,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let d=0,_=u.length;d<_;d++){let g=u[d],m=a[g.materialIndex],b=Math.max(g.start,p.start),M=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let S=b,v=M;S<v;S+=3){let E=S,x=S+1,y=S+2;s=ha(this,m,t,n,c,h,f,E,x,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let g=d,m=_;g<m;g+=3){let b=g,M=g+1,S=g+2;s=ha(this,a,t,n,c,h,f,b,M,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Id(i,t,e,n,s,r,a,l){let o;if(t.side===je?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,t.side===Ci,l),o===null)return null;ca.copy(l),ca.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ca);return c<e.near||c>e.far?null:{distance:c,point:ca.clone(),object:i}}function ha(i,t,e,n,s,r,a,l,o,c){i.getVertexAttribute("position",l,na),i.getVertexAttribute("position",o,ia),i.getVertexAttribute("position",c,sa);let h=Id(i,t,e,n,na,ia,sa,hh);if(h){let f=new G;cr.getBarycoord(hh,na,ia,sa,f),s&&(i.getVertexAttribute("uv",l,ra),i.getVertexAttribute("uv",o,aa),i.getVertexAttribute("uv",c,oa),h.uv=new dt().addScaledVector(ra,f.x).addScaledVector(aa,f.y).addScaledVector(oa,f.z)),r&&(i.getVertexAttribute("uv1",l,ra),i.getVertexAttribute("uv1",o,aa),i.getVertexAttribute("uv1",c,oa),h.uv1=new dt().addScaledVector(ra,f.x).addScaledVector(aa,f.y).addScaledVector(oa,f.z)),a&&(i.getVertexAttribute("normal",l,oh),i.getVertexAttribute("normal",o,lh),i.getVertexAttribute("normal",c,ch),h.normal=new G().addScaledVector(oh,f.x).addScaledVector(lh,f.y).addScaledVector(ch,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:o,c,normal:new G,materialIndex:0};cr.getNormal(na,ia,sa,u.normal),h.face=u,h.barycoord=f}return h}var ur=class extends gn{constructor(t=null,e=1,n=1,s,r,a,l,o,c=Ue,h=Ue,f,u){super(null,a,l,o,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rs=class extends fn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ms=new ce,uh=new ce,ua=[],dh=new ti,Ld=new ce,Ks=new Ve,Qs=new ui,di=class extends Ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ld)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),dh.copy(t.boundingBox).applyMatrix4(ms),this.boundingBox.union(dh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),Qs.copy(t.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(Qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ks.geometry=this.geometry,Ks.material=this.material,Ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qs.copy(this.boundingSphere),Qs.applyMatrix4(n),t.ray.intersectsSphere(Qs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ms),uh.multiplyMatrices(n,ms),Ks.matrixWorld=uh,Ks.raycast(t,ua);for(let a=0,l=ua.length;a<l;a++){let o=ua[a];o.instanceId=r,o.object=this,e.push(o)}ua.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ur(new Float32Array(s*this.count),s,this.count,oo,tn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*t;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ki=new ui,Dd=new dt(.5,.5),da=new G,Si=class{constructor(t=new dn,e=new dn,n=new dn,s=new dn,r=new dn,a=new dn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],d=r[8],_=r[9],g=r[10],m=r[11],b=r[12],M=r[13],S=r[14],v=r[15];if(s[0].setComponents(c-a,p-h,m-d,v-b).normalize(),s[1].setComponents(c+a,p+h,m+d,v+b).normalize(),s[2].setComponents(c+l,p+f,m+_,v+M).normalize(),s[3].setComponents(c-l,p-f,m-_,v-M).normalize(),n)s[4].setComponents(o,u,g,S).normalize(),s[5].setComponents(c-o,p-u,m-g,v-S).normalize();else if(s[4].setComponents(c-o,p-u,m-g,v-S).normalize(),e===Ln)s[5].setComponents(c+o,p+u,m+g,v+S).normalize();else if(e===Ss)s[5].setComponents(o,u,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(t){ki.center.set(0,0,0);let e=Dd.distanceTo(t.center);return ki.radius=.7071067811865476+e,ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(da.x=s.normal.x>0?t.max.x:t.min.x,da.y=s.normal.y>0?t.max.y:t.min.y,da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fh=new ce,Ua=class i{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];fh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Si),n[s].setFromProjectionMatrix(fh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Si),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Fa=class extends Vn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ph=new ce,Dl=new hr,fa=new ui,pa=new G,dr=class extends _n{constructor(t=new Ae,e=new Fa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(s),fa.radius+=r,t.ray.intersectsSphere(fa)===!1)return;ph.copy(s).invert(),Dl.copy(t.ray).applyMatrix4(ph);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let d=u,_=p;d<_;d++){let g=c.getX(d);pa.fromBufferAttribute(f,g),mh(pa,g,o,s,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let d=u,_=p;d<_;d++)pa.fromBufferAttribute(f,d),mh(pa,d,o,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function mh(i,t,e,n,s,r,a){let l=Dl.distanceSqToPoint(i);if(l<e){let o=new G;Dl.closestPointToPoint(i,o),o.applyMatrix4(n);let c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var fr=class extends gn{constructor(t=[],e=pi,n,s,r,a,l,o,c,h){super(t,e,n,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pr=class extends gn{constructor(t,e,n,s,r,a,l,o,c){super(t,e,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qn=class extends gn{constructor(t,e,n=Rn,s,r,a,l=Ue,o=Ue,c,h=Qn,f=1){if(h!==Qn&&h!==ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Es(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},mr=class extends qn{constructor(t,e=Rn,n=pi,s,r,a=Ue,l=Ue,o,c=Qn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,l,o,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},gr=class extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},on=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],f=[],u=0,p=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,s,a,2),d("x","z","y",1,-1,t,n,-e,s,a,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(f,2));function d(_,g,m,b,M,S,v,E,x,y,A){let T=S/x,C=v/y,L=S/2,D=v/2,O=E/2,V=x+1,$=y+1,Y=0,at=0,tt=new G;for(let lt=0;lt<$;lt++){let xt=lt*C-D;for(let Rt=0;Rt<V;Rt++){let Wt=Rt*T-L;tt[_]=Wt*b,tt[g]=xt*M,tt[m]=O,c.push(tt.x,tt.y,tt.z),tt[_]=0,tt[g]=0,tt[m]=E>0?1:-1,h.push(tt.x,tt.y,tt.z),f.push(Rt/x),f.push(1-lt/y),Y+=1}}for(let lt=0;lt<y;lt++)for(let xt=0;xt<x;xt++){let Rt=u+xt+V*lt,Wt=u+xt+V*(lt+1),et=u+(xt+1)+V*(lt+1),Mt=u+(xt+1)+V*lt;o.push(Rt,Wt,Mt),o.push(Wt,et,Mt),at+=6}l.addGroup(p,at,A),p+=at,u+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Mn=class i extends Ae{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],l=[],o=[],c=[],h=e/2,f=Math.PI/2*t,u=e,p=2*f+u,d=n*2+r,_=s+1,g=new G,m=new G;for(let b=0;b<=d;b++){let M=0,S=0,v=0,E=0;if(b<=n){let A=b/n,T=A*Math.PI/2;S=-h-t*Math.cos(T),v=t*Math.sin(T),E=-t*Math.cos(T),M=A*f}else if(b<=n+r){let A=(b-n)/r;S=-h+A*e,v=t,E=0,M=f+A*u}else{let A=(b-n-r)/n,T=A*Math.PI/2;S=h+t*Math.sin(T),v=t*Math.cos(T),E=t*Math.sin(T),M=f+u+A*f}let x=Math.max(0,Math.min(1,M/p)),y=0;b===0?y=-.5/s:b===d&&(y=.5/s);for(let A=0;A<=s;A++){let T=A/s,C=T*Math.PI*2,L=Math.sin(C),D=Math.cos(C);m.x=-v*D,m.y=S,m.z=v*L,l.push(m.x,m.y,m.z),g.set(-v*D,E,v*L),g.normalize(),o.push(g.x,g.y,g.z),c.push(T+y,x)}if(b>0){let A=(b-1)*_;for(let T=0;T<s;T++){let C=A+T,L=A+T+1,D=b*_+T,O=b*_+T+1;a.push(C,L,D),a.push(L,O,D)}}}this.setIndex(a),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(o,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},fi=class i extends Ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],l=[],o=[],c=new G,h=new dt;a.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let p=n+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,o.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},se=class i extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],d=0,_=[],g=n/2,m=0;b(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(p,2));function b(){let S=new G,v=new G,E=0,x=(e-t)/n;for(let y=0;y<=r;y++){let A=[],T=y/r,C=T*(e-t)+t;for(let L=0;L<=s;L++){let D=L/s,O=D*o+l,V=Math.sin(O),$=Math.cos(O);v.x=C*V,v.y=-T*n+g,v.z=C*$,f.push(v.x,v.y,v.z),S.set(V,x,$).normalize(),u.push(S.x,S.y,S.z),p.push(D,1-T),A.push(d++)}_.push(A)}for(let y=0;y<s;y++)for(let A=0;A<r;A++){let T=_[A][y],C=_[A+1][y],L=_[A+1][y+1],D=_[A][y+1];(t>0||A!==0)&&(h.push(T,C,D),E+=3),(e>0||A!==r-1)&&(h.push(C,L,D),E+=3)}c.addGroup(m,E,0),m+=E}function M(S){let v=d,E=new dt,x=new G,y=0,A=S===!0?t:e,T=S===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,g*T,0),u.push(0,T,0),p.push(.5,.5),d++;let C=d;for(let L=0;L<=s;L++){let O=L/s*o+l,V=Math.cos(O),$=Math.sin(O);x.x=A*$,x.y=g*T,x.z=A*V,f.push(x.x,x.y,x.z),u.push(0,T,0),E.x=V*.5+.5,E.y=$*.5*T+.5,p.push(E.x,E.y),d++}for(let L=0;L<s;L++){let D=v+L,O=C+L;S===!0?h.push(O,O+1,D):h.push(O+1,O,D),y+=3}c.addGroup(m,y,S===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cs=class i extends se{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=n[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=e||(a.isVector2?new dt:new G);return o.copy(l).sub(a).normalize(),o}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new G,s=[],r=[],a=[],l=new G,o=new ce;for(let p=0;p<=t;p++){let d=p/t;s[p]=this.getTangentAt(d,new G)}r[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),l.crossVectors(s[p-1],s[p]),l.length()>Number.EPSILON){l.normalize();let d=Math.acos(oe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(o.makeRotationAxis(l,d))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(oe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(o.makeRotationAxis(s[d],p*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ps=class extends wn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=o-this.aX,p=c-this.aY;o=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return n.set(o,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ba=class extends Ps{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function pc(){let i=0,t=0,e=0,n=0;function s(r,a,l,o){i=r,t=l,e=-3*r+3*a-2*l-o,n=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,h,f){let u=(a-r)/c-(l-r)/(c+h)+(l-a)/h,p=(l-a)/h-(o-a)/(h+f)+(o-l)/f;u*=h,p*=h,s(a,l,u,p)},calc:function(r){let a=r*r,l=a*r;return i+t*r+e*a+n*l}}}var gh=new G,xh=new G,Tl=new pc,wl=new pc,Al=new pc,Vi=class extends wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new G){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(xh.subVectors(s[0],s[1]).add(s[0]),c=xh);let f=s[l%r],u=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(gh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=gh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(h),p);_<1e-4&&(_=1),d<1e-4&&(d=_),g<1e-4&&(g=_),Tl.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,d,_,g),wl.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,d,_,g),Al.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,d,_,g)}else this.curveType==="catmullrom"&&(Tl.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),wl.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Al.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Tl.calc(o),wl.calc(o),Al.calc(o)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function _h(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,l=i*i,o=i*l;return(2*e-2*n+r+a)*o+(-3*e+3*n-2*r-a)*l+r*i+e}function Nd(i,t){let e=1-i;return e*e*t}function Ud(i,t){return 2*(1-i)*i*t}function Fd(i,t){return i*i*t}function tr(i,t,e,n){return Nd(i,t)+Ud(i,e)+Fd(i,n)}function Bd(i,t){let e=1-i;return e*e*e*t}function Od(i,t){let e=1-i;return 3*e*e*i*t}function zd(i,t){return 3*(1-i)*i*i*t}function kd(i,t){return i*i*i*t}function er(i,t,e,n,s){return Bd(i,t)+Od(i,e)+zd(i,n)+kd(i,s)}var xr=class extends wn{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(er(t,s.x,r.x,a.x,l.x),er(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Oa=class extends wn{constructor(t=new G,e=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(er(t,s.x,r.x,a.x,l.x),er(t,s.y,r.y,a.y,l.y),er(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_r=class extends wn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends wn{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yr=class extends wn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(tr(t,s.x,r.x,a.x),tr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wi=class extends wn{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(tr(t,s.x,r.x,a.x),tr(t,s.y,r.y,a.y),tr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bi=class extends wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(_h(l,o.x,c.x,h.x,f.x),_h(l,o.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},ka=Object.freeze({__proto__:null,ArcCurve:Ba,CatmullRomCurve3:Vi,CubicBezierCurve:xr,CubicBezierCurve3:Oa,EllipseCurve:Ps,LineCurve:_r,LineCurve3:za,QuadraticBezierCurve:yr,QuadraticBezierCurve3:Wi,SplineCurve:bi}),Ha=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ka[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],o=l.getLength(),c=o===0?0:1-a/o;return l.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,o=a.getPoints(l);for(let c=0;c<o.length;c++){let h=o[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ka[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ei=class extends Ha{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new _r(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new yr(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let l=new xr(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new bi(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+l,e+o,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,l,o){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,l,o),this}absellipse(t,e,n,s,r,a,l,o){let c=new Ps(t,e,n,s,r,a,l,o);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ti=class extends Ei{constructor(t){super(t),this.uuid=zs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ei().fromJSON(s))}return this}};function Hd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=uu(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let l,o,c;if(n&&(r=Xd(i,t,r,e)),i.length>80*e){l=i[0],o=i[1];let h=l,f=o;for(let u=e;u<s;u+=e){let p=i[u],d=i[u+1];p<l&&(l=p),d<o&&(o=d),p>h&&(h=p),d>f&&(f=d)}c=Math.max(h-l,f-o),c=c!==0?32767/c:0}return vr(r,a,e,l,o,c,0),a}function uu(i,t,e,n,s){let r;if(s===sf(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=yh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=yh(a/n|0,i[a],i[a+1],r);return r&&Is(r,r.next)&&(Sr(r),r=r.next),r}function qi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Is(e,e.next)||Ne(e.prev,e,e.next)===0)){if(Sr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function vr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Kd(i,n,s,r);let l=i;for(;i.prev!==i.next;){let o=i.prev,c=i.next;if(r?Vd(i,n,s,r):Gd(i)){t.push(o.i,i.i,c.i),Sr(i),i=c.next,l=c.next;continue}if(i=c,i===l){a?a===1?(i=Wd(qi(i),t),vr(i,t,e,n,s,r,2)):a===2&&qd(i,t,e,n,s,r):vr(qi(i),t,e,n,s,r,1);break}}}function Gd(i){let t=i.prev,e=i,n=i.next;if(Ne(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,l=t.y,o=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(l,o,c),u=Math.max(s,r,a),p=Math.max(l,o,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=u&&d.y>=f&&d.y<=p&&js(s,l,r,o,a,c,d.x,d.y)&&Ne(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Vd(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ne(s,r,a)>=0)return!1;let l=s.x,o=r.x,c=a.x,h=s.y,f=r.y,u=a.y,p=Math.min(l,o,c),d=Math.min(h,f,u),_=Math.max(l,o,c),g=Math.max(h,f,u),m=Nl(p,d,t,e,n),b=Nl(_,g,t,e,n),M=i.prevZ,S=i.nextZ;for(;M&&M.z>=m&&S&&S.z<=b;){if(M.x>=p&&M.x<=_&&M.y>=d&&M.y<=g&&M!==s&&M!==a&&js(l,h,o,f,c,u,M.x,M.y)&&Ne(M.prev,M,M.next)>=0||(M=M.prevZ,S.x>=p&&S.x<=_&&S.y>=d&&S.y<=g&&S!==s&&S!==a&&js(l,h,o,f,c,u,S.x,S.y)&&Ne(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;M&&M.z>=m;){if(M.x>=p&&M.x<=_&&M.y>=d&&M.y<=g&&M!==s&&M!==a&&js(l,h,o,f,c,u,M.x,M.y)&&Ne(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;S&&S.z<=b;){if(S.x>=p&&S.x<=_&&S.y>=d&&S.y<=g&&S!==s&&S!==a&&js(l,h,o,f,c,u,S.x,S.y)&&Ne(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Wd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Is(n,s)&&fu(n,e,e.next,s)&&Mr(n,s)&&Mr(s,n)&&(t.push(n.i,e.i,s.i),Sr(e),Sr(e.next),e=i=s),e=e.next}while(e!==i);return qi(e)}function qd(i,t,e,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&tf(a,l)){let o=pu(a,l);a=qi(a,a.next),o=qi(o,o.next),vr(a,t,e,n,s,r,0),vr(o,t,e,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function Xd(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let l=t[r]*n,o=r<a-1?t[r+1]*n:i.length,c=uu(i,l,o,n,!1);c===c.next&&(c.steiner=!0),s.push(jd(c))}s.sort(Yd);for(let r=0;r<s.length;r++)e=Zd(s[r],e);return e}function Yd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Zd(i,t){let e=Jd(i,t);if(!e)return t;let n=pu(e,i);return qi(n,n.next),qi(e,e.next)}function Jd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Is(i,e))return e;do{if(Is(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let l=a,o=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=o&&n!==e.x&&du(s<c?n:r,s,o,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Mr(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&$d(a,e)))&&(a=e,h=f)}e=e.next}while(e!==l);return a}function $d(i,t){return Ne(i.prev,i,t.prev)<0&&Ne(t.next,i,i.next)<0}function Kd(i,t,e,n){let s=i;do s.z===0&&(s.z=Nl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Qd(s)}function Qd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,l=0;for(let c=0;c<e&&(l++,a=a.nextZ,!!a);c++);let o=e;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Nl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function jd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function du(i,t,e,n,s,r,a,l){return(s-a)*(t-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(e-a)*(t-l)&&(e-a)*(r-l)>=(s-a)*(n-l)}function js(i,t,e,n,s,r,a,l){return!(i===a&&t===l)&&du(i,t,e,n,s,r,a,l)}function tf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ef(i,t)&&(Mr(i,t)&&Mr(t,i)&&nf(i,t)&&(Ne(i.prev,i,t.prev)||Ne(i,t.prev,t))||Is(i,t)&&Ne(i.prev,i,i.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Is(i,t){return i.x===t.x&&i.y===t.y}function fu(i,t,e,n){let s=ga(Ne(i,t,e)),r=ga(Ne(i,t,n)),a=ga(Ne(e,n,i)),l=ga(Ne(e,n,t));return!!(s!==r&&a!==l||s===0&&ma(i,e,t)||r===0&&ma(i,n,t)||a===0&&ma(e,i,n)||l===0&&ma(e,t,n))}function ma(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ga(i){return i>0?1:i<0?-1:0}function ef(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&fu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Mr(i,t){return Ne(i.prev,i,i.next)<0?Ne(i,t,i.next)>=0&&Ne(i,i.prev,t)>=0:Ne(i,t,i.prev)<0||Ne(i,i.next,t)<0}function nf(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function pu(i,t){let e=Ul(i.i,i.x,i.y),n=Ul(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function yh(i,t,e,n){let s=Ul(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Sr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ul(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sf(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Fl=class{static triangulate(t,e,n=2){return Hd(t,e,n)}},Hi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];vh(t),Mh(n,t);let a=t.length;e.forEach(vh);for(let o=0;o<e.length;o++)s.push(a),a+=e[o].length,Mh(n,e[o]);let l=Fl.triangulate(n,s);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}};function vh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Mh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Xi=class i extends Ae{constructor(t=new Ti([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let l=0,o=t.length;l<o;l++){let c=t[l];a(c)}this.setAttribute("position",new Kt(s,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function a(l){let o=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:rf,M,S=!1,v,E,x,y;if(m){M=m.getSpacedPoints(h),S=!0,u=!1;let U=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(h,U),E=new G,x=new G,y=new G}u||(g=0,p=0,d=0,_=0);let A=l.extractPoints(c),T=A.shape,C=A.holes;!Hi.isClockWise(T)&&(T=T.reverse());for(let U=0,q=C.length;U<q;U++){let st=C[U];Hi.isClockWise(st)&&(C[U]=st.reverse())}function D(U){let st=10000000000000001e-36,ft=U[0];for(let pt=1;pt<=U.length;pt++){let qt=pt%U.length,Bt=U[qt],ie=Bt.x-ft.x,ge=Bt.y-ft.y,ve=ie*ie+ge*ge,H=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(ft.x),Math.abs(ft.y)),ke=st*H*H;if(ve<=ke){U.splice(qt,1),pt--;continue}ft=Bt}}D(T),C.forEach(D);let O=C.length,V=T;for(let U=0;U<O;U++){let q=C[U];T=T.concat(q)}function $(U,q,st){return q||Yt("ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector(q,st)}let Y=T.length;function at(U,q,st){let ft,pt,qt,Bt=U.x-q.x,ie=U.y-q.y,ge=st.x-U.x,ve=st.y-U.y,H=Bt*Bt+ie*ie,ke=Bt*ve-ie*ge;if(Math.abs(ke)>Number.EPSILON){let de=Math.sqrt(H),Te=Math.sqrt(ge*ge+ve*ve),yt=q.x-ie/de,Fe=q.y+Bt/de,Xt=st.x-ve/Te,jt=st.y+ge/Te,I=((Xt-yt)*ve-(jt-Fe)*ge)/(Bt*ve-ie*ge);ft=yt+Bt*I-U.x,pt=Fe+ie*I-U.y;let w=ft*ft+pt*pt;if(w<=2)return new dt(ft,pt);qt=Math.sqrt(w/2)}else{let de=!1;Bt>Number.EPSILON?ge>Number.EPSILON&&(de=!0):Bt<-Number.EPSILON?ge<-Number.EPSILON&&(de=!0):Math.sign(ie)===Math.sign(ve)&&(de=!0),de?(ft=-ie,pt=Bt,qt=Math.sqrt(H)):(ft=Bt,pt=ie,qt=Math.sqrt(H/2))}return new dt(ft/qt,pt/qt)}let tt=[];for(let U=0,q=V.length,st=q-1,ft=U+1;U<q;U++,st++,ft++)st===q&&(st=0),ft===q&&(ft=0),tt[U]=at(V[U],V[st],V[ft]);let lt=[],xt,Rt=tt.concat();for(let U=0,q=O;U<q;U++){let st=C[U];xt=[];for(let ft=0,pt=st.length,qt=pt-1,Bt=ft+1;ft<pt;ft++,qt++,Bt++)qt===pt&&(qt=0),Bt===pt&&(Bt=0),xt[ft]=at(st[ft],st[qt],st[Bt]);lt.push(xt),Rt=Rt.concat(xt)}let Wt;if(g===0)Wt=Hi.triangulateShape(V,C);else{let U=[],q=[];for(let st=0;st<g;st++){let ft=st/g,pt=p*Math.cos(ft*Math.PI/2),qt=d*Math.sin(ft*Math.PI/2)+_;for(let Bt=0,ie=V.length;Bt<ie;Bt++){let ge=$(V[Bt],tt[Bt],qt);P(ge.x,ge.y,-pt),ft===0&&U.push(ge)}for(let Bt=0,ie=O;Bt<ie;Bt++){let ge=C[Bt];xt=lt[Bt];let ve=[];for(let H=0,ke=ge.length;H<ke;H++){let de=$(ge[H],xt[H],qt);P(de.x,de.y,-pt),ft===0&&ve.push(de)}ft===0&&q.push(ve)}}Wt=Hi.triangulateShape(U,q)}let et=Wt.length,Mt=d+_;for(let U=0;U<Y;U++){let q=u?$(T[U],Rt[U],Mt):T[U];S?(x.copy(v.normals[0]).multiplyScalar(q.x),E.copy(v.binormals[0]).multiplyScalar(q.y),y.copy(M[0]).add(x).add(E),P(y.x,y.y,y.z)):P(q.x,q.y,0)}for(let U=1;U<=h;U++)for(let q=0;q<Y;q++){let st=u?$(T[q],Rt[q],Mt):T[q];S?(x.copy(v.normals[U]).multiplyScalar(st.x),E.copy(v.binormals[U]).multiplyScalar(st.y),y.copy(M[U]).add(x).add(E),P(y.x,y.y,y.z)):P(st.x,st.y,f/h*U)}for(let U=g-1;U>=0;U--){let q=U/g,st=p*Math.cos(q*Math.PI/2),ft=d*Math.sin(q*Math.PI/2)+_;for(let pt=0,qt=V.length;pt<qt;pt++){let Bt=$(V[pt],tt[pt],ft);P(Bt.x,Bt.y,f+st)}for(let pt=0,qt=C.length;pt<qt;pt++){let Bt=C[pt];xt=lt[pt];for(let ie=0,ge=Bt.length;ie<ge;ie++){let ve=$(Bt[ie],xt[ie],ft);S?P(ve.x,ve.y+M[h-1].y,M[h-1].x+st):P(ve.x,ve.y,f+st)}}}Dt(),kt();function Dt(){let U=s.length/3;if(u){let q=0,st=Y*q;for(let ft=0;ft<et;ft++){let pt=Wt[ft];N(pt[2]+st,pt[1]+st,pt[0]+st)}q=h+g*2,st=Y*q;for(let ft=0;ft<et;ft++){let pt=Wt[ft];N(pt[0]+st,pt[1]+st,pt[2]+st)}}else{for(let q=0;q<et;q++){let st=Wt[q];N(st[2],st[1],st[0])}for(let q=0;q<et;q++){let st=Wt[q];N(st[0]+Y*h,st[1]+Y*h,st[2]+Y*h)}}n.addGroup(U,s.length/3-U,0)}function kt(){let U=s.length/3,q=0;_t(V,q),q+=V.length;for(let st=0,ft=C.length;st<ft;st++){let pt=C[st];_t(pt,q),q+=pt.length}n.addGroup(U,s.length/3-U,1)}function _t(U,q){let st=U.length;for(;--st>=0;){let ft=st,pt=st-1;pt<0&&(pt=U.length-1);for(let qt=0,Bt=h+g*2;qt<Bt;qt++){let ie=Y*qt,ge=Y*(qt+1),ve=q+ft+ie,H=q+pt+ie,ke=q+pt+ge,de=q+ft+ge;F(ve,H,ke,de)}}}function P(U,q,st){o.push(U),o.push(q),o.push(st)}function N(U,q,st){z(U),z(q),z(st);let ft=s.length/3,pt=b.generateTopUV(n,s,ft-3,ft-2,ft-1);X(pt[0]),X(pt[1]),X(pt[2])}function F(U,q,st,ft){z(U),z(q),z(ft),z(q),z(st),z(ft);let pt=s.length/3,qt=b.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);X(qt[0]),X(qt[1]),X(qt[3]),X(qt[1]),X(qt[2]),X(qt[3])}function z(U){s.push(o[U*3+0]),s.push(o[U*3+1]),s.push(o[U*3+2])}function X(U){r.push(U.x),r.push(U.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return af(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let l=e[t.shapes[r]];n.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ka[s.type]().fromJSON(s)),new i(n,t.options)}},rf={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],l=t[n*3],o=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new dt(r,a),new dt(l,o),new dt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],l=t[e*3+1],o=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],p=t[s*3+1],d=t[s*3+2],_=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(l-h)<Math.abs(a-c)?[new dt(a,1-o),new dt(c,1-f),new dt(u,1-d),new dt(_,1-m)]:[new dt(l,1-o),new dt(h,1-f),new dt(p,1-d),new dt(g,1-m)]}};function af(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Yi=class i extends Ae{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=oe(s,0,Math.PI*2);let r=[],a=[],l=[],o=[],c=[],h=1/e,f=new G,u=new dt,p=new G,d=new G,_=new G,g=0,m=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:g=t[b+1].x-t[b].x,m=t[b+1].y-t[b].y,p.x=m*1,p.y=-g,p.z=m*0,_.copy(p),p.normalize(),o.push(p.x,p.y,p.z);break;case t.length-1:_.normalize(),o.push(_.x,_.y,_.z);break;default:g=t[b+1].x-t[b].x,m=t[b+1].y-t[b].y,p.x=m*1,p.y=-g,p.z=m*0,d.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),o.push(p.x,p.y,p.z),_.copy(d)}for(let b=0;b<=e;b++){let M=n+b*h*s,S=Math.sin(M),v=Math.cos(M);for(let E=0;E<=t.length-1;E++){f.x=t[E].x*S,f.y=t[E].y,f.z=t[E].x*v,a.push(f.x,f.y,f.z),u.x=b/e,u.y=E/(t.length-1),l.push(u.x,u.y);let x=o[3*E+0]*S,y=o[3*E+1],A=o[3*E+0]*v;c.push(x,y,A)}}for(let b=0;b<e;b++)for(let M=0;M<t.length-1;M++){let S=M+b*t.length,v=S,E=S+t.length,x=S+t.length+1,y=S+1;r.push(v,E,y),r.push(x,y,E)}this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("uv",new Kt(l,2)),this.setAttribute("normal",new Kt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Qe=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),o=Math.floor(s),c=l+1,h=o+1,f=t/l,u=e/o,p=[],d=[],_=[],g=[];for(let m=0;m<h;m++){let b=m*u-a;for(let M=0;M<c;M++){let S=M*f-r;d.push(S,-b,0),_.push(0,0,1),g.push(M/l),g.push(1-m/o)}}for(let m=0;m<o;m++)for(let b=0;b<l;b++){let M=b+c*m,S=b+c*(m+1),v=b+1+c*(m+1),E=b+1+c*m;p.push(M,S,E),p.push(S,v,E)}this.setIndex(p),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Zi=class i extends Ae{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let l=[],o=[],c=[],h=[],f=t,u=(e-t)/s,p=new G,d=new dt;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let m=r+g/n*a;p.x=f*Math.cos(m),p.y=f*Math.sin(m),o.push(p.x,p.y,p.z),c.push(0,0,1),d.x=(p.x/e+1)/2,d.y=(p.y/e+1)/2,h.push(d.x,d.y)}f+=u}for(let _=0;_<s;_++){let g=_*(n+1);for(let m=0;m<n;m++){let b=m+g,M=b,S=b+n+1,v=b+n+2,E=b+1;l.push(M,S,E),l.push(S,v,E)}}this.setIndex(l),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Qt=class i extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,h=[],f=new G,u=new G,p=[],d=[],_=[],g=[];for(let m=0;m<=n;m++){let b=[],M=m/n,S=a+M*l,v=t*Math.cos(S),E=Math.sqrt(t*t-v*v),x=0;m===0&&a===0?x=.5/e:m===n&&o===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){let A=y/e,T=s+A*r;f.x=-E*Math.cos(T),f.y=v,f.z=E*Math.sin(T),d.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),g.push(A+x,1-M),b.push(c++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<e;b++){let M=h[m][b+1],S=h[m][b],v=h[m+1][b],E=h[m+1][b+1];(m!==0||a>0)&&p.push(M,S,E),(m!==n-1||o<Math.PI)&&p.push(S,v,E)}this.setIndex(p),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var qe=class i extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let o=[],c=[],h=[],f=[],u=new G,p=new G,d=new G;for(let _=0;_<=n;_++){let g=a+_/n*l;for(let m=0;m<=s;m++){let b=m/s*r;p.x=(t+e*Math.cos(g))*Math.cos(b),p.y=(t+e*Math.cos(g))*Math.sin(b),p.z=e*Math.sin(g),c.push(p.x,p.y,p.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),d.subVectors(p,u).normalize(),h.push(d.x,d.y,d.z),f.push(m/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let m=(s+1)*_+g-1,b=(s+1)*(_-1)+g-1,M=(s+1)*(_-1)+g,S=(s+1)*_+g;o.push(m,b,S),o.push(b,M,S)}this.setIndex(o),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ji=class i extends Ae{constructor(t=new Wi(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new G,o=new G,c=new dt,h=new G,f=[],u=[],p=[],d=[];_(),this.setIndex(d),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(p,2));function _(){for(let M=0;M<e;M++)g(M);g(r===!1?e:0),b(),m()}function g(M){h=t.getPointAt(M/e,h);let S=a.normals[M],v=a.binormals[M];for(let E=0;E<=s;E++){let x=E/s*Math.PI*2,y=Math.sin(x),A=-Math.cos(x);o.x=A*S.x+y*v.x,o.y=A*S.y+y*v.y,o.z=A*S.z+y*v.z,o.normalize(),u.push(o.x,o.y,o.z),l.x=h.x+n*o.x,l.y=h.y+n*o.y,l.z=h.z+n*o.z,f.push(l.x,l.y,l.z)}}function m(){for(let M=1;M<=e;M++)for(let S=1;S<=s;S++){let v=(s+1)*(M-1)+(S-1),E=(s+1)*M+(S-1),x=(s+1)*M+S,y=(s+1)*(M-1)+S;d.push(v,E,y),d.push(E,x,y)}}function b(){for(let M=0;M<=e;M++)for(let S=0;S<=s;S++)c.x=M/e,c.y=S/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ka[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ns(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Sh(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Sh(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ln(i){let t={};for(let e=0;e<i.length;e++){let n=ns(i[e]);for(let s in n)t[s]=n[s]}return t}function Sh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function of(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function mc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var mu={clone:ns,merge:ln},lf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends Vn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lf,this.fragmentShader=cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=of(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ga=class extends yn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Oe=class extends Vn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Go,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},he=class extends Oe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return oe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Va=class extends Vn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wa=class extends Vn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function xa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var wi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qa=class extends wi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pl,endingEnd:Pl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Il:r=t,l=2*e-n;break;case Ll:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Il:a=t,o=2*n-e;break;case Ll:a=1,o=n+s[1]-s[0];break;default:a=t-1,o=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,d=(n-e)/(s-e),_=d*d,g=_*d,m=-u*g+2*u*_-u*d,b=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*d+1,M=(-1-p)*g+(1.5+p)*_+.5*d,S=p*g-p*_;for(let v=0;v!==l;++v)r[v]=m*a[h+v]+b*a[c+v]+M*a[o+v]+S*a[f+v];return r}},Xa=class extends wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==l;++u)r[u]=a[c+u]*f+a[o+u]*h;return r}},Ya=class extends wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Za=class extends wi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(n-e)/(s-e),_=1-d;for(let g=0;g!==l;++g)r[g]=a[c+g]*_+a[o+g]*d;return r}let u=l*2,p=t-1;for(let d=0;d!==l;++d){let _=a[c+d],g=a[o+d],m=p*u+d*2,b=f[m],M=f[m+1],S=t*u+d*2,v=h[S],E=h[S+1],x=uf(n,e,b,v,s);r[d]=gu(x,_,M,E,g)}return r}};function gu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function hf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function uf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=gu(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let o=hf(r,t,e,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var An=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gs(e,this.TimeBufferType),this.values=gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:gs(t.times,Array),values:gs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),xa(t.settings)&&(n.settings={inTangents:gs(t.settings.inTangents,Array),outTangents:gs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Za(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case nr:e=this.InterpolantFactoryMethodDiscrete;break;case Ia:e=this.InterpolantFactoryMethodLinear;break;case Ma:e=this.InterpolantFactoryMethodSmooth;break;case Cl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nr;case this.InterpolantFactoryMethodLinear:return Ia;case this.InterpolantFactoryMethodSmooth:return Ma;case this.InterpolantFactoryMethodBezier:return Cl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;xa(this.settings)&&(bh(this.settings.inTangents,t),bh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;xa(this.settings)&&(Eh(this.settings.inTangents,t),Eh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){Yt("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){Yt("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(s!==void 0&&hd(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ma,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)o=!0;else{let f=l*n,u=f-n,p=f+n;for(let d=0;d!==n;++d){let _=e[f+d];if(_!==e[u+d]||_!==e[p+d]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let f=l*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)e[o+c]=e[l+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,xa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Eh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Ia;var Ai=class extends An{constructor(t,e,n){super(t,e,n)}};Ai.prototype.ValueTypeName="bool";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=nr;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Ja.prototype.ValueTypeName="color";var $a=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};$a.prototype.ValueTypeName="number";var Ka=class extends wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)mn.slerpFlat(r,0,a,c-l,a,c,o);return r}},br=class extends An{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ka(this.times,this.values,this.getValueSize(),t)}};br.prototype.ValueTypeName="quaternion";br.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends An{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=nr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Qa.prototype.ValueTypeName="vector";var ja=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],d=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xu=new ja,to=class{constructor(t){this.manager=t!==void 0?t:xu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};to.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ls=class extends _n{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Er=class extends Ls{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Rl=new ce,Th=new G,wh=new G,Tr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Si,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Th.setFromMatrixPosition(t.matrixWorld),e.position.copy(Th),wh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Rl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Rl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ss||t.reversedDepth?e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(Rl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},_a=new G,ya=new mn,$n=new G,wr=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_a,ya,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_a,ya,$n.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(_a,ya,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_a,ya,$n.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Mi=new G,Ah=new dt,Rh=new dt,Ke=class extends wr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(nl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,Ah,Rh),e.subVectors(Rh,Ah)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Bl=class extends Tr{constructor(){super(new Ke(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=ar*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},$i=class extends Ls{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Bl}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Ol=class extends Tr{constructor(){super(new Ke(90,1,.5,500)),this.isPointLightShadow=!0}},Ds=class extends Ls{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ol}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ns=class extends wr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var xs=-90,_s=1,Us=class extends _n{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(xs,_s,t,e);s.layers=this.layers,this.add(s);let r=new Ke(xs,_s,t,e);r.layers=this.layers,this.add(r);let a=new Ke(xs,_s,t,e);a.layers=this.layers,this.add(a);let l=new Ke(xs,_s,t,e);l.layers=this.layers,this.add(l);let o=new Ke(xs,_s,t,e);o.layers=this.layers,this.add(o);let c=new Ke(xs,_s,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,o]=e;for(let c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===Ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},eo=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var gc="\\[\\]\\.:\\/",df=new RegExp("["+gc+"]","g"),xc="[^"+gc+"]",ff="[^"+gc.replace("\\.","")+"]",pf=/((?:WC+[\/:])*)/.source.replace("WC",xc),mf=/(WCOD+)?/.source.replace("WCOD",ff),gf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xc),xf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xc),_f=new RegExp("^"+pf+mf+gf+xf+"$"),yf=["material","materials","bones","map"],va=["__proto__","constructor","prototype"],zl=class{constructor(t,e,n){let s=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(df,"")}static parseTrackName(t){let e=_f.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);yf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=n(l.children);if(o)return o}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(va.includes(n)||va.includes(e.objectIndex)||va.includes(s)||va.includes(r)){Yt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Yt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=zl;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fx=new Float32Array(1);var kl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function _c(i,t,e,n){let s=vf(n);switch(e){case ac:return i*t;case oo:return i*t/s.components*s.byteLength;case lo:return i*t/s.components*s.byteLength;case Ii:return i*t*2/s.components*s.byteLength;case co:return i*t*2/s.components*s.byteLength;case oc:return i*t*3/s.components*s.byteLength;case Xn:return i*t*4/s.components*s.byteLength;case ho:return i*t*4/s.components*s.byteLength;case Lr:case Dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Nr:case Ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fo:case mo:return Math.max(i,16)*Math.max(t,8)/4;case uo:case po:return Math.max(i,8)*Math.max(t,8)/2;case go:case xo:case yo:case vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _o:case Fr:case Mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case To:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case wo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ao:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Co:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Po:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Io:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Do:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case No:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Uo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Fo:case Bo:case Oo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case zo:case ko:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Br:case Ho:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vf(i){switch(i){case Sn:case nc:return{byteLength:1,components:1};case Os:case ic:case Cn:return{byteLength:2,components:1};case ro:case ao:return{byteLength:2,components:4};case Rn:case so:case tn:return{byteLength:4,components:1};case sc:case rc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Rf(i){let t=new WeakMap;function e(o,c){let h=o.array,f=o.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,f),o.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,o),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let p=0;for(let d=1;d<u.length;d++){let _=u[p],g=u[d];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++p,u[p]=g)}u.length=p+1;for(let d=0,_=u.length;d<_;d++){let g=u[d];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var Cf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,If=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Df=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Ff=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Of=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Gf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Vf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Qf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,jf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,np=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ip=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sp="gl_FragColor = linearToOutputTexel( gl_FragColor );",rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ap=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,op=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,up=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,gp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,vp=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,wp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Ap=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Rp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Cp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Up=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Op=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,em=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,im=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,sm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,um=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,dm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,fm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,pm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,_m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,bm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Im=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Um=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Fm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Bm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Hm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Gm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Vm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ym=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Jm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,$m=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Km=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,jm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,e0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,n0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,i0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,s0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,r0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,a0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,o0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,le={alphahash_fragment:Cf,alphahash_pars_fragment:Pf,alphamap_fragment:If,alphamap_pars_fragment:Lf,alphatest_fragment:Df,alphatest_pars_fragment:Nf,aomap_fragment:Uf,aomap_pars_fragment:Ff,batching_pars_vertex:Bf,batching_vertex:Of,begin_vertex:zf,beginnormal_vertex:kf,bsdfs:Hf,iridescence_fragment:Gf,bumpmap_pars_fragment:Vf,clipping_planes_fragment:Wf,clipping_planes_pars_fragment:qf,clipping_planes_pars_vertex:Xf,clipping_planes_vertex:Yf,color_fragment:Zf,color_pars_fragment:Jf,color_pars_vertex:$f,color_vertex:Kf,common:Qf,defaultnormal_vertex:jf,displacementmap_pars_vertex:tp,displacementmap_vertex:ep,emissivemap_fragment:np,emissivemap_pars_fragment:ip,colorspace_fragment:sp,colorspace_pars_fragment:rp,envmap_fragment:ap,envmap_common_pars_fragment:op,envmap_pars_fragment:lp,envmap_pars_vertex:cp,envmap_physical_pars_fragment:vp,envmap_vertex:hp,fog_vertex:up,fog_pars_vertex:dp,fog_fragment:fp,fog_pars_fragment:pp,gradientmap_pars_fragment:mp,lightmap_pars_fragment:gp,lights_lambert_fragment:xp,lights_lambert_pars_fragment:_p,lights_pars_begin:yp,lights_toon_fragment:Mp,lights_toon_pars_fragment:Sp,lights_phong_fragment:bp,lights_phong_pars_fragment:Ep,lights_physical_fragment:Tp,lights_physical_pars_fragment:wp,lights_fragment_begin:Ap,lights_fragment_maps:Rp,lights_fragment_end:Cp,lightprobes_pars_fragment:Pp,logdepthbuf_fragment:Ip,logdepthbuf_pars_fragment:Lp,logdepthbuf_pars_vertex:Dp,logdepthbuf_vertex:Np,map_fragment:Up,map_pars_fragment:Fp,map_particle_fragment:Bp,map_particle_pars_fragment:Op,metalnessmap_fragment:zp,metalnessmap_pars_fragment:kp,morphinstance_vertex:Hp,morphcolor_vertex:Gp,morphnormal_vertex:Vp,morphtarget_pars_vertex:Wp,morphtarget_vertex:qp,normal_fragment_begin:Xp,normal_fragment_maps:Yp,normal_pars_fragment:Zp,normal_pars_vertex:Jp,normal_vertex:$p,normalmap_pars_fragment:Kp,clearcoat_normal_fragment_begin:Qp,clearcoat_normal_fragment_maps:jp,clearcoat_pars_fragment:tm,iridescence_pars_fragment:em,opaque_fragment:nm,packing:im,premultiplied_alpha_fragment:sm,project_vertex:rm,dithering_fragment:am,dithering_pars_fragment:om,roughnessmap_fragment:lm,roughnessmap_pars_fragment:cm,shadowmap_pars_fragment:hm,shadowmap_pars_vertex:um,shadowmap_vertex:dm,shadowmask_pars_fragment:fm,skinbase_vertex:pm,skinning_pars_vertex:mm,skinning_vertex:gm,skinnormal_vertex:xm,specularmap_fragment:_m,specularmap_pars_fragment:ym,tonemapping_fragment:vm,tonemapping_pars_fragment:Mm,transmission_fragment:Sm,transmission_pars_fragment:bm,uv_pars_fragment:Em,uv_pars_vertex:Tm,uv_vertex:wm,worldpos_vertex:Am,background_vert:Rm,background_frag:Cm,backgroundCube_vert:Pm,backgroundCube_frag:Im,cube_vert:Lm,cube_frag:Dm,depth_vert:Nm,depth_frag:Um,distance_vert:Fm,distance_frag:Bm,equirect_vert:Om,equirect_frag:zm,linedashed_vert:km,linedashed_frag:Hm,meshbasic_vert:Gm,meshbasic_frag:Vm,meshlambert_vert:Wm,meshlambert_frag:qm,meshmatcap_vert:Xm,meshmatcap_frag:Ym,meshnormal_vert:Zm,meshnormal_frag:Jm,meshphong_vert:$m,meshphong_frag:Km,meshphysical_vert:Qm,meshphysical_frag:jm,meshtoon_vert:t0,meshtoon_frag:e0,points_vert:n0,points_frag:i0,shadow_vert:s0,shadow_frag:r0,sprite_vert:a0,sprite_frag:o0},kr=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new fr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new on(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:Ki});r.uniforms.tEquirect.value=e;let a=new Ve(s,r),l=e.minFilter;return e.minFilter===ts&&(e.minFilter=pn),new Us(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Xo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Us(1,10,null),this._boxMesh=new Ve(new on(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===pi||t.mapping===Pi?(this._cubemapMaterial===null&&(this._cubemapMaterial=yu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_u(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_u(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Yo(i,t,e){return new kr(i,{minFilter:ts,generateMipmaps:t,type:Cn,colorSpace:ir,depthBuffer:e})}function Gs(i,t,e){return new yn({name:i,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:je,blending:Ki,depthTest:!1,depthWrite:!1})}function _u(i){return Gs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function yu(i){return Gs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var l0=256,vu=256,c0=512,Mc=class{constructor(t){this._cubeMapGenerator=new Xo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Vo(6/r),16),l0),l=Math.min(2*a,vu),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Yo(a,!1,!1),n.texture.minFilter=pn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=h0());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===pi||t.mapping===Pi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Vo(s),vu),c0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Yo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function h0(){return Gs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var It={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},si={basic:{uniforms:ln([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:ln([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:ln([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:ln([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:ln([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Vt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:ln([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:ln([It.points,It.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:ln([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:ln([It.common,It.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:ln([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:ln([It.sprite,It.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:ln([It.common,It.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:ln([It.lights,It.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};si.physical={uniforms:ln([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Wo={r:0,b:0,g:0},u0=new ce,ku=new te;ku.set(-1,0,0,0,1,0,0,0,1);function d0(i,t,e,n,s,r){let a=new Vt(0),l=s===!0?0:1,o,c,h=null,f=0,u=null,p=new WeakMap,d=null;function _(v){let E=v.isScene===!0?v.background:null;if(E&&E.isTexture){let x=E.mapping;(x===pi||x===Pi||x===Pr||x===Ir)&&v.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=g(v):E=t.get(E)}return E}function g(v){let E=v.background,x=p.get(v);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(v,x));let y=v.backgroundBlurriness;if(x.texture!==E||x.version!==E.pmremVersion||x.blurriness!==y){let A=E.image;if(!(A&&(E.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;d===null&&(d=new Mc(i)),x.renderTarget=d.fromTexture(E,y,x.renderTarget),x.texture!==E&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),E.addEventListener("dispose",x.onTextureDispose),x.texture=E),x.version=E.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function m(v){let E=!1,x=_(v);x===null?M(a,l):x&&x.isColor&&(M(x,1),E=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(v,E){let x=_(E);x&&x.isCubeTexture?(c===void 0&&(c=new Ve(new on(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:ns(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(u0.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ku),c.material.toneMapped=_e.getTransfer(x.colorSpace)!==be,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(o===void 0&&(o=new Ve(new Qe(2,2),new yn({name:"BackgroundMaterial",uniforms:ns(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=x,o.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,o.material.toneMapped=_e.getTransfer(x.colorSpace)!==be,x.matrixAutoUpdate===!0&&x.updateMatrix(),o.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(o.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),o.layers.enableAll(),v.unshift(o,o.geometry,o.material,0,0,null))}function M(v,E){v.getRGB(Wo,mc(i)),e.buffers.color.setClear(Wo.r,Wo.g,Wo.b,E,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(v,E=1){a.set(v),l=E,M(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,M(a,l)},render:m,addToRenderList:b,dispose:S}}function f0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function l(C,L,D,O,V){let $=!1,Y=f(C,O,D,L);r!==Y&&(r=Y,c(r.object)),$=p(C,O,D,V),$&&d(C,O,D,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,S(C,L,D,O),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function o(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function f(C,L,D,O){let V=O.wireframe===!0,$=n[L.id];$===void 0&&($={},n[L.id]=$);let Y=C.isInstancedMesh===!0?C.id:0,at=$[Y];at===void 0&&(at={},$[Y]=at);let tt=at[D.id];tt===void 0&&(tt={},at[D.id]=tt);let lt=tt[V];return lt===void 0&&(lt=u(o()),tt[V]=lt),lt}function u(C){let L=[],D=[],O=[];for(let V=0;V<e;V++)L[V]=0,D[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:O,object:C,attributes:{},index:null}}function p(C,L,D,O){let V=r.attributes,$=L.attributes,Y=0,at=D.getAttributes();for(let tt in at)if(at[tt].location>=0){let xt=V[tt],Rt=$[tt];if(Rt===void 0&&(tt==="instanceMatrix"&&C.instanceMatrix&&(Rt=C.instanceMatrix),tt==="instanceColor"&&C.instanceColor&&(Rt=C.instanceColor)),xt===void 0||xt.attribute!==Rt||Rt&&xt.data!==Rt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==O}function d(C,L,D,O){let V={},$=L.attributes,Y=0,at=D.getAttributes();for(let tt in at)if(at[tt].location>=0){let xt=$[tt];xt===void 0&&(tt==="instanceMatrix"&&C.instanceMatrix&&(xt=C.instanceMatrix),tt==="instanceColor"&&C.instanceColor&&(xt=C.instanceColor));let Rt={};Rt.attribute=xt,xt&&xt.data&&(Rt.data=xt.data),V[tt]=Rt,Y++}r.attributes=V,r.attributesNum=Y,r.index=O}function _(){let C=r.newAttributes;for(let L=0,D=C.length;L<D;L++)C[L]=0}function g(C){m(C,0)}function m(C,L){let D=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;D[C]=1,O[C]===0&&(i.enableVertexAttribArray(C),O[C]=1),V[C]!==L&&(i.vertexAttribDivisor(C,L),V[C]=L)}function b(){let C=r.newAttributes,L=r.enabledAttributes;for(let D=0,O=L.length;D<O;D++)L[D]!==C[D]&&(i.disableVertexAttribArray(D),L[D]=0)}function M(C,L,D,O,V,$,Y){Y===!0?i.vertexAttribIPointer(C,L,D,V,$):i.vertexAttribPointer(C,L,D,O,V,$)}function S(C,L,D,O){_();let V=O.attributes,$=D.getAttributes(),Y=L.defaultAttributeValues;for(let at in $){let tt=$[at];if(tt.location>=0){let lt=V[at];if(lt===void 0&&(at==="instanceMatrix"&&C.instanceMatrix&&(lt=C.instanceMatrix),at==="instanceColor"&&C.instanceColor&&(lt=C.instanceColor)),lt!==void 0){let xt=lt.normalized,Rt=lt.itemSize,Wt=t.get(lt);if(Wt===void 0)continue;let et=Wt.buffer,Mt=Wt.type,Dt=Wt.bytesPerElement,kt=Mt===i.INT||Mt===i.UNSIGNED_INT||lt.gpuType===so;if(lt.isInterleavedBufferAttribute){let _t=lt.data,P=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,N=lt.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let F=0;F<tt.locationSize;F++)m(tt.location+F,_t.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let F=0;F<tt.locationSize;F++)g(tt.location+F);i.bindBuffer(i.ARRAY_BUFFER,et);for(let F=0;F<tt.locationSize;F++)M(tt.location+F,Rt/tt.locationSize,Mt,xt,P*Dt,(N+Rt/tt.locationSize*F)*Dt,kt)}else{if(lt.isInstancedBufferAttribute){for(let _t=0;_t<tt.locationSize;_t++)m(tt.location+_t,lt.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let _t=0;_t<tt.locationSize;_t++)g(tt.location+_t);i.bindBuffer(i.ARRAY_BUFFER,et);for(let _t=0;_t<tt.locationSize;_t++)M(tt.location+_t,Rt/tt.locationSize,Mt,xt,Rt*Dt,Rt/tt.locationSize*_t*Dt,kt)}}else if(Y!==void 0){let xt=Y[at];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv(tt.location,xt);break;case 3:i.vertexAttrib3fv(tt.location,xt);break;case 4:i.vertexAttrib4fv(tt.location,xt);break;default:i.vertexAttrib1fv(tt.location,xt)}}}}b()}function v(){A();for(let C in n){let L=n[C];for(let D in L){let O=L[D];for(let V in O){let $=O[V];for(let Y in $)h($[Y].object),delete $[Y];delete O[V]}}delete n[C]}}function E(C){if(n[C.id]===void 0)return;let L=n[C.id];for(let D in L){let O=L[D];for(let V in O){let $=O[V];for(let Y in $)h($[Y].object),delete $[Y];delete O[V]}}delete n[C.id]}function x(C){for(let L in n){let D=n[L];for(let O in D){let V=D[O];if(V[C.id]===void 0)continue;let $=V[C.id];for(let Y in $)h($[Y].object),delete $[Y];delete V[C.id]}}}function y(C){for(let L in n){let D=n[L],O=C.isInstancedMesh===!0?C.id:0,V=D[O];if(V!==void 0){for(let $ in V){let Y=V[$];for(let at in Y)h(Y[at].object),delete Y[at];delete V[$]}delete D[O],Object.keys(D).length===0&&delete n[L]}}}function A(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:A,resetDefaultState:T,dispose:v,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:b}}function p0(i,t,e){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),e.update(c,n,1)}function a(o,c,h){h!==0&&(i.drawArraysInstanced(n,o,c,h),e.update(c,n,h))}function l(o,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function m0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Xn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let y=x===Cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Sn&&x!==tn&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=o(c);h!==c&&(Jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:d,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:S,maxSamples:v,samples:E}}function g0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new dn,l=new te,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let d=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||d===null||d.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,M=b*4,S=m.clippingState||null;o.value=S,S=h(d,u,M,p);for(let v=0;v!==M;++v)S[v]=e[v];m.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,d){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=o.value,d!==!0||g===null){let m=p+_*4,b=u.matrixWorldInverse;l.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,S=p;M!==_;++M,S+=4)a.copy(f[M]).applyMatrix4(b,l),a.normal.toArray(g,S),g[S+3]=a.constant}o.value=g,o.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Mu=256,x0=3,_0=20,Hu=256,Gu=16,y0=3,v0=new G,M0=new Vt,Hs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=v0}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=o.autoClear,u=o.autoClearColor,p=o.autoClearDepth,d=o.autoClearStencil,_=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null&&(t.background=o.getClearColor(M0));let g=new Us(n,s,h);return g.position.copy(l),g.update(o,t),o.autoClear=f,o.autoClearColor=u,o.autoClearDepth=p,o.autoClearStencil=d,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Mu,Vo(t))}_fromTexture(t,e){t.mapping===pi||t.mapping===Pi?this._setSize(t.image.length===0?Mu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Yo(t,!1,!1),n=Math.log2(t)-x0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=S0(),this._integrationMaterial=b0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Gu);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-y0)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(Hu*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=E0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function S0(){return Gs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function b0(){return Gs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function E0(){return Gs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function T0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Pr||p===Ir)if(t.has(u)){let d=t.get(u).texture;return l(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let _=new kr(d.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),l(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,d=p===Pr||p===Ir,_=p===pi||p===Pi;if(d||_){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Hs(i)),g=d?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let b=u.image;return d&&b&&b.height>0||_&&b&&o(b)?(n===null&&(n=new Hs(i)),g=d?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function l(u,p){return p===Pr?u.mapping=pi:p===Ir&&(u.mapping=Pi),u}function o(u){let p=0,d=6;for(let _=0;_<d;_++)u[_]!==void 0&&p++;return p===d}function c(u){let p=u.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function w0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Dn("WebGLRenderer: "+n+" extension not supported."),s}}}function A0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function l(d){o(d.target)}function o(d){d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",l),delete s[d.id],a.unregister(d);let _=r.get(d);_&&(t.remove(_),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(d){let _=d.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function f(d){let _=d.index,g=d.attributes.position,m=0;if(g===void 0)return;let b=_!==null?_.count:g.count-1,M=g.count>=65535?As:ws,S=new M(Math.ceil(b/3)*6,1),v=S.array;if(_!==null){let x=_.array;m=_.version;for(let y=0,A=0;y<b;y+=3){let T=x[y+0],C=x[y+1],L=x[y+2];v[A++]=T,v[A++]=C,v[A++]=C,v[A++]=L,v[A++]=L,v[A++]=T}}else{m=g.version;for(let x=0,y=0;x<b;x+=3){let A=x+0,T=x+1,C=x+2;v[y++]=A,v[y++]=T,v[y++]=T,v[y++]=C,v[y++]=C,v[y++]=A}}S.version=m;let E=r.get(d);E&&t.remove(E),r.set(d,S)}function u(d){let _=r.get(d);if(_){let g=d.index;g!==null&&_.version<g.version&&f(d)}else f(d);return r.get(d)}function p(){for(let d in s){let _=s[d].deref();_!==void 0&&o(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function R0(i,t,e){let n;function s(f){n=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function o(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*a,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let _=0;for(let g=0;g<p;g++)_+=u[g];e.update(_,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function C0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Yt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function P0(i,t,e){let n=new WeakMap,s=new Ee;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(l);if(u===void 0||u.count!==f){let A=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let p=l.morphAttributes.position!==void 0,d=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],b=l.morphAttributes.color||[],M=0;p===!0&&(M=1),d===!0&&(M=2),_===!0&&(M=3);let S=l.attributes.position.count*M,v=1;S>t.maxTextureSize&&(v=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let E=new Float32Array(S*v*4*f),x=new or(E,S,v,f);x.type=tn,x.needsUpdate=!0;let y=M*4;for(let T=0;T<f;T++){let C=g[T],L=m[T],D=b[T],O=S*v*4*T;for(let V=0;V<C.count;V++){let $=V*y;p===!0&&(s.fromBufferAttribute(C,V),E[O+$+0]=s.x,E[O+$+1]=s.y,E[O+$+2]=s.z,E[O+$+3]=0),d===!0&&(s.fromBufferAttribute(L,V),E[O+$+4]=s.x,E[O+$+5]=s.y,E[O+$+6]=s.z,E[O+$+7]=0),_===!0&&(s.fromBufferAttribute(D,V),E[O+$+8]=s.x,E[O+$+9]=s.y,E[O+$+10]=s.z,E[O+$+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new dt(S,v)},n.set(l,u),l.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let d=l.morphTargetsRelative?1:1-p;o.getUniforms().setValue(i,"morphTargetBaseInfluence",d),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function I0(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var L0={[Zl]:"LINEAR_TONE_MAPPING",[Jl]:"REINHARD_TONE_MAPPING",[$l]:"CINEON_TONE_MAPPING",[Kl]:"ACES_FILMIC_TONE_MAPPING",[Cr]:"AGX_TONE_MAPPING",[jl]:"NEUTRAL_TONE_MAPPING",[Ql]:"CUSTOM_TONE_MAPPING"};function D0(i,t,e,n,s,r){let a=new xn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new Ae;h.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let f=new Ga({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Ve(h,f),p=new Ns(-1,1,1,-1,0,1),d=null,_=null,g=!1,m,b=null,M=[],S=!1,v=performance.now();this.setSize=function(E,x){a.setSize(E,x),l!==null&&l.setSize(E,x),o!==null&&o.setSize(E,x);for(let y=0;y<M.length;y++){let A=M[y];A.setSize&&A.setSize(E,x)}},this.setEffects=function(E){M=E,S=M.length>0&&M[0].isRenderPass===!0;let x=a.width,y=a.height;M.length>0&&l===null&&(l=new xn(x,y,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),o=new xn(x,y,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&M.some(T=>T.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new qn(x,y),r===!0&&(c.format=ni,c.type=es)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let T=0;T<M.length;T++){let C=M[T];C.setSize&&C.setSize(x,y),A&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,x){if(g||E.toneMapping===ei&&M.length===0)return!1;if(b=x,x!==null){let y=x.width,A=x.height;(a.width!==y||a.height!==A)&&this.setSize(y,A)}return S===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=ei,!0},this.hasRenderPass=function(){return S},this.end=function(E){E.toneMapping=m,g=!0;let x=performance.now(),y=(x-v)/1e3;v=x;let A=a,T=l;for(let C=0;C<M.length;C++){let L=M[C];L.enabled!==!1&&(L.render(E,T,A,y),L.needsSwap!==!1&&(A=T,T=T===l?o:l))}if(d!==E.outputColorSpace||_!==E.toneMapping){d=E.outputColorSpace,_=E.toneMapping,f.defines={},_e.getTransfer(d)===be&&(f.defines.SRGB_TRANSFER="");let C=L0[_];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=A.texture,E.setRenderTarget(b),E.render(u,p),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Vu=new gn,Wu=new qn(1,1),qu=new mr(1),Xu=new or,Yu=new Na,Zu=new fr,Su=[],bu=[],Eu=new Float32Array(16),Tu=new Float32Array(9),wu=new Float32Array(4);function Vs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Su[s];if(r===void 0&&(r=new Float32Array(s),Su[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Jo(i,t){let e=bu[t];e===void 0&&(e=new Int32Array(t),bu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function N0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function U0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function F0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function B0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function O0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;wu.set(n),i.uniformMatrix2fv(this.addr,!1,wu),Ye(e,n)}}function z0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;Tu.set(n),i.uniformMatrix3fv(this.addr,!1,Tu),Ye(e,n)}}function k0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;Eu.set(n),i.uniformMatrix4fv(this.addr,!1,Eu),Ye(e,n)}}function H0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function G0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function V0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function W0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function q0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function X0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function Y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function Z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function $o(i){return i.version===0&&(i.compareFunction=hc,i.needsUpdate=!0),i}function J0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$o(Wu):r=Vu,e.setTexture2D(t||r,s)}function $0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Yu,s)}function K0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$o(qu):r=Zu,e.setTextureCube(t||r,s)}function Q0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Xu,s)}function j0(i){switch(i){case 5126:return N0;case 35664:return U0;case 35665:return F0;case 35666:return B0;case 35674:return O0;case 35675:return z0;case 35676:return k0;case 5124:case 35670:return H0;case 35667:case 35671:return G0;case 35668:case 35672:return V0;case 35669:case 35673:return W0;case 5125:return q0;case 36294:return X0;case 36295:return Y0;case 36296:return Z0;case 35678:case 36198:case 36298:case 36306:case 35682:return J0;case 35679:case 36299:case 36307:return $0;case 35680:case 36300:case 36308:case 36293:return K0;case 36289:case 36303:case 36311:case 36292:return Q0}}function tg(i,t){i.uniform1fv(this.addr,t)}function eg(i,t){let e=Vs(t,this.size,2);i.uniform2fv(this.addr,e)}function ng(i,t){let e=Vs(t,this.size,3);i.uniform3fv(this.addr,e)}function ig(i,t){let e=Vs(t,this.size,4);i.uniform4fv(this.addr,e)}function sg(i,t){let e=Vs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function rg(i,t){let e=Vs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ag(i,t){let e=Vs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function og(i,t){i.uniform1iv(this.addr,t)}function lg(i,t){i.uniform2iv(this.addr,t)}function cg(i,t){i.uniform3iv(this.addr,t)}function hg(i,t){i.uniform4iv(this.addr,t)}function ug(i,t){i.uniform1uiv(this.addr,t)}function dg(i,t){i.uniform2uiv(this.addr,t)}function fg(i,t){i.uniform3uiv(this.addr,t)}function pg(i,t){i.uniform4uiv(this.addr,t)}function mg(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=$o(Wu):a=Vu;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function gg(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Yu,r[a])}function xg(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=$o(qu):a=Zu;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function _g(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Xu,r[a])}function yg(i){switch(i){case 5126:return tg;case 35664:return eg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return rg;case 35676:return ag;case 5124:case 35670:return og;case 35667:case 35671:return lg;case 35668:case 35672:return cg;case 35669:case 35673:return hg;case 5125:return ug;case 36294:return dg;case 36295:return fg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return xg;case 36289:case 36303:case 36311:case 36292:return _g}}var Sc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=j0(e.type)}},bc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yg(e.type)}},Ec=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},yc=/(\w+)(\])?(\[|\.)?/g;function Au(i,t){i.seq.push(t),i.map[t.id]=t}function vg(i,t,e){let n=i.name,s=n.length;for(yc.lastIndex=0;;){let r=yc.exec(n),a=yc.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Au(e,c===void 0?new Sc(l,i,t):new bc(l,i,t));break}else{let f=e.map[l];f===void 0&&(f=new Ec(l),Au(e,f)),e=f}}}var ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);vg(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ru(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Mg=37297,Sg=0;function bg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var Cu=new te;function Eg(i){_e._getMatrix(Cu,_e.workingColorSpace,i);let t=`mat3( ${Cu.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case sr:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Pu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+bg(i.getShaderSource(t),l)}else return r}function Tg(i,t){let e=Eg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wg={[Zl]:"Linear",[Jl]:"Reinhard",[$l]:"Cineon",[Kl]:"ACESFilmic",[Cr]:"AgX",[jl]:"Neutral",[Ql]:"Custom"};function Ag(i,t){let e=wg[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qo=new G;function Rg(){_e.getLuminanceCoefficients(qo);let i=qo.x.toFixed(4),t=qo.y.toFixed(4),e=qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function Pg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ig(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function zr(i){return i!==""}function Iu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Lu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tc(i){return i.replace(Lg,Dg)}function Dg(i,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Tc(e)}var Ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Du(i){return i.replace(Ng,Ug)}function Ug(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Fg={[Ar]:"SHADOWMAP_TYPE_PCF",[Fs]:"SHADOWMAP_TYPE_VSM"};function Bg(i){return Fg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Og={[Pi]:"ENVMAP_MODE_REFRACTION"};function zg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Og[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var kg={[Yl]:"ENVMAP_BLENDING_MULTIPLY",[Zh]:"ENVMAP_BLENDING_MIX",[Jh]:"ENVMAP_BLENDING_ADD"};function Hg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":kg[i.combine]||"ENVMAP_BLENDING_NONE"}function Gg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=Bg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=zg(e),f=Hg(e),u=Cg(e),p=Pg(r),d=s.createProgram(),_,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(zr).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(zr).join(`
`),g.length>0&&(g+=`
`)):(_=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),g=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?le.tonemapping_pars_fragment:"",e.toneMapping!==ei?Ag("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,Tg("linearToOutputTexel",e.outputColorSpace),Rg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zr).join(`
`)),a=Tc(a),a=Iu(a,e),a=Lu(a,e),l=Tc(l),l=Iu(l,e),l=Lu(l,e),a=Du(a),l=Du(l),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=m+_+a,M=m+g+l,S=Ru(s,s.VERTEX_SHADER,b),v=Ru(s,s.FRAGMENT_SHADER,M);s.attachShader(d,S),s.attachShader(d,v),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function E(T){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(d)||"",L=s.getShaderInfoLog(S)||"",D=s.getShaderInfoLog(v)||"",O=C.trim(),V=L.trim(),$=D.trim(),Y=!0,at=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,S,v);else{let tt=Pu(s,S,"vertex"),lt=Pu(s,v,"fragment");Yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+O+`
`+tt+`
`+lt)}else O!==""?Jt("WebGLProgram: Program Info Log:",O):(V===""||$==="")&&(at=!1);at&&(T.diagnostics={runnable:Y,programLog:O,vertexShader:{log:V,prefix:_},fragmentShader:{log:$,prefix:g}})}s.deleteShader(S),s.deleteShader(v),x=new ks(s,d),y=Ig(s,d)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(d,Mg)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sg++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=S,this.fragmentShader=v,this}var Vg=0,wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ac(t),e.set(t,n)),n}},Ac=class{constructor(t){this.id=Vg++,this.code=t,this.usedTimes=0}};function Wg(i){return i===Ii||i===Fr||i===Br}function qg(i,t,e,n,s,r){let a=new lr,l=new wc,o=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return o.add(x),x===0?"uv":`uv${x}`}function d(x,y,A,T,C,L){let D=T.fog,O=C.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Y=t.get(x.envMap||V,$),at=u[x.type],tt=n.precision;x.precision!==null&&(tt=n.getMaxPrecision(x.precision),tt!==x.precision&&Jt("WebGLProgram.getParameters:",x.precision,"not supported, using",tt,"instead."));let lt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,xt=lt!==void 0?lt.length:0,Rt=0;O.morphAttributes.position!==void 0&&(Rt=1),O.morphAttributes.normal!==void 0&&(Rt=2),O.morphAttributes.color!==void 0&&(Rt=3);let Wt,et,Mt,Dt;if(at){let Pt=si[at];Wt=Pt.vertexShader,et=Pt.fragmentShader}else{Wt=x.vertexShader,et=x.fragmentShader;let Pt=l.getVertexShaderStage(x),ae=l.getFragmentShaderStage(x);l.update(x,Pt,ae),Mt=Pt.id,Dt=ae.id}let kt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),P=C.isInstancedMesh===!0,N=C.isBatchedMesh===!0,F=!!x.map,z=!!x.matcap,X=!!Y,U=X&&Y.isPMREMTexture===!0,q=!!x.aoMap,st=!!x.lightMap,ft=!!x.bumpMap&&x.wireframe===!1,pt=!!x.normalMap,qt=!!x.displacementMap,Bt=!!x.emissiveMap,ie=!!x.metalnessMap,ge=!!x.roughnessMap,ve=x.anisotropy>0,H=x.clearcoat>0,ke=x.diffuseRoughness>0,de=x.dispersion>0,Te=x.retroreflectivity>0,yt=x.iridescence>0,Fe=x.sheen>0,Xt=x.transmission>0,jt=ve&&!!x.anisotropyMap,I=H&&!!x.clearcoatMap,w=H&&!!x.clearcoatNormalMap,Z=H&&!!x.clearcoatRoughnessMap,ct=ke&&!!x.diffuseRoughnessMap,ot=yt&&!!x.iridescenceMap,vt=yt&&!!x.iridescenceThicknessMap,bt=Fe&&!!x.sheenColorMap,it=Fe&&!!x.sheenRoughnessMap,rt=!!x.specularMap,St=!!x.specularColorMap,Nt=!!x.specularIntensityMap,B=Xt&&!!x.transmissionMap,nt=Xt&&!!x.thicknessMap,ht=!!x.gradientMap,gt=!!x.alphaMap,wt=x.alphaTest>0,Ct=!!x.alphaHash,Zt=!!x.extensions,ut=ei;x.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(ut=i.toneMapping);let re=U?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,zt={shaderID:at,shaderType:x.type,shaderName:x.name,vertexShader:Wt,fragmentShader:et,defines:x.defines,customVertexShaderID:Mt,customFragmentShaderID:Dt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:tt,batching:N,batchingColor:N&&C._colorsTexture!==null,instancing:P,instancingColor:P&&C.instanceColor!==null,instancingMorph:P&&C.morphTexture!==null,outputColorSpace:kt===null?i.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:F,matcap:z,envMap:X,envMapMode:X&&Y.mapping,envMapPMREM:U,envMapMaxLod:U?re.length-1:null,envMapSize:U?re[0].width:null,aoMap:q,lightMap:st,bumpMap:ft,normalMap:pt,displacementMap:qt,emissiveMap:Bt,normalMapObjectSpace:pt&&x.normalMapType===Qh,normalMapTangentSpace:pt&&x.normalMapType===Go,packedNormalMap:pt&&x.normalMapType===Go&&Wg(x.normalMap.format),metalnessMap:ie,roughnessMap:ge,anisotropy:ve,anisotropyMap:jt,clearcoat:H,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:Z,diffuseRoughness:ke,diffuseRoughnessMap:ct,dispersion:de,retroreflection:Te,iridescence:yt,iridescenceMap:ot,iridescenceThicknessMap:vt,sheen:Fe,sheenColorMap:bt,sheenRoughnessMap:it,specularMap:rt,specularColorMap:St,specularIntensityMap:Nt,transmission:Xt,transmissionMap:B,thicknessMap:nt,gradientMap:ht,opaque:x.transparent===!1&&x.blending===Bs&&x.alphaToCoverage===!1,alphaMap:gt,alphaTest:wt,alphaHash:Ct,combine:x.combine,mapUv:F&&p(x.map.channel),aoMapUv:q&&p(x.aoMap.channel),lightMapUv:st&&p(x.lightMap.channel),bumpMapUv:ft&&p(x.bumpMap.channel),normalMapUv:pt&&p(x.normalMap.channel),displacementMapUv:qt&&p(x.displacementMap.channel),emissiveMapUv:Bt&&p(x.emissiveMap.channel),metalnessMapUv:ie&&p(x.metalnessMap.channel),roughnessMapUv:ge&&p(x.roughnessMap.channel),anisotropyMapUv:jt&&p(x.anisotropyMap.channel),clearcoatMapUv:I&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:it&&p(x.sheenRoughnessMap.channel),specularMapUv:rt&&p(x.specularMap.channel),specularColorMapUv:St&&p(x.specularColorMap.channel),specularIntensityMapUv:Nt&&p(x.specularIntensityMap.channel),transmissionMapUv:B&&p(x.transmissionMap.channel),thicknessMapUv:nt&&p(x.thicknessMap.channel),alphaMapUv:gt&&p(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(pt||ve),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!O.attributes.uv&&(F||gt),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&pt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_t,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Rt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:F&&x.map.isVideoTexture===!0&&_e.getTransfer(x.map.colorSpace)===be,decodeVideoTextureEmissive:Bt&&x.emissiveMap.isVideoTexture===!0&&_e.getTransfer(x.emissiveMap.colorSpace)===be,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ze,flipSided:x.side===je,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Zt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&x.extensions.multiDraw===!0||N)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return zt.vertexUv1s=o.has(1),zt.vertexUv2s=o.has(2),zt.vertexUv3s=o.has(3),o.clear(),zt}function _(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)y.push(A),y.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(g(y,x),m(y,x)),y.push(x.customProgramCacheKey),y.join()}function g(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function m(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function b(x){let y=u[x.type],A;if(y){let T=si[y];A=mu.clone(T.uniforms)}else A=x.uniforms;return A}function M(x,y){let A=h.get(y);return A!==void 0?++A.usedTimes:(A=new Gg(i,y,x,s),c.push(A),h.set(y,A)),A}function S(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function v(x){l.remove(x)}function E(){l.dispose()}return{getParameters:d,getProgramCacheKey:_,getUniforms:b,acquireProgram:M,releaseProgram:S,releaseShaderCache:v,programs:c,dispose:E}}function Xg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Yg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Uu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Fu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function l(u,p,d,_,g,m){let b=i[t];return b===void 0?(b={id:u.id,object:u,geometry:p,material:d,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:m},i[t]=b):(b.id=u.id,b.object=u,b.geometry=p,b.material=d,b.materialVariant=a(u),b.groupOrder=_,b.renderOrder=u.renderOrder,b.z=g,b.group=m),t++,b}function o(u,p,d,_,g,m,b){b.reversedDepth===!0&&(g=-g);let M=l(u,p,d,_,g,m);d.transmission>0?n.push(M):d.transparent===!0?s.push(M):e.push(M)}function c(u,p,d,_,g,m){let b=l(u,p,d,_,g,m);d.transmission>0?n.unshift(b):d.transparent===!0?s.unshift(b):e.unshift(b)}function h(u,p){e.length>1&&e.sort(u||Yg),n.length>1&&n.sort(p||Uu),s.length>1&&s.sort(p||Uu)}function f(){for(let u=t,p=i.length;u<p;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:f,sort:h}}function Zg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Fu,i.set(n,[a])):s>=r.length?(a=new Fu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Jg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Vt};break;case"SpotLight":e={position:new G,direction:new G,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function $g(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Kg=0;function Qg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function jg(i){let t=new Jg,e=$g(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new ce,a=new ce;function l(c){let h=0,f=0,u=0,p=0,d=0,_=0,g=0,m=0,b=0,M=0,S=0,v=0,E=0,x=0,y=0,A=0;c.sort(Qg);for(let C=0,L=c.length;C<L;C++){let D=c[C],O=D.color,V=D.intensity,$=D.distance,Y=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ii?Y=D.shadow.map.texture:Y=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=O.r*V,f+=O.g*V,u+=O.b*V;else if(D.isSunLight){let at=t.get(D);if(at.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let tt=D.shadow,lt=e.get(D);lt.shadowIntensity=tt.intensity,lt.shadowBias=tt.bias,lt.shadowNormalBias=tt.normalBias,lt.shadowRadius=tt.radius,lt.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),n.sunShadow[d]=lt,n.sunShadowMap[d]=Y;let xt=tt.getViewportCount();for(let Rt=0;Rt<xt;Rt++)n.sunShadowMatrix[_+Rt]=tt.getMatrix(Rt),n.sunShadowCascade[_+Rt]=tt._cascadeData[Rt];_+=xt,d++}n.sun[p]=at,p++}else if(D.isDirectionalLight){let at=t.get(D);if(at.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let tt=D.shadow,lt=e.get(D);lt.shadowIntensity=tt.intensity,lt.shadowBias=tt.bias,lt.shadowNormalBias=tt.normalBias,lt.shadowRadius=tt.radius,lt.shadowMapSize=tt.mapSize,n.directionalShadow[g]=lt,n.directionalShadowMap[g]=Y,n.directionalShadowMatrix[g]=D.shadow.matrix,v++}n.directional[g]=at,g++}else if(D.isSpotLight){let at=t.get(D);at.position.setFromMatrixPosition(D.matrixWorld),at.color.copy(O).multiplyScalar(V),at.distance=$,at.coneCos=Math.cos(D.angle),at.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),at.decay=D.decay,n.spot[b]=at;let tt=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,tt.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[b]=tt.matrix,D.castShadow){let lt=e.get(D);lt.shadowIntensity=tt.intensity,lt.shadowBias=tt.bias,lt.shadowNormalBias=tt.normalBias,lt.shadowRadius=tt.radius,lt.shadowMapSize=tt.mapSize,n.spotShadow[b]=lt,n.spotShadowMap[b]=Y,x++}b++}else if(D.isRectAreaLight){let at=t.get(D);at.color.copy(O).multiplyScalar(V),at.halfWidth.set(D.width*.5,0,0),at.halfHeight.set(0,D.height*.5,0),n.rectArea[M]=at,M++}else if(D.isPointLight){let at=t.get(D);if(at.color.copy(D.color).multiplyScalar(D.intensity),at.distance=D.distance,at.decay=D.decay,D.castShadow){let tt=D.shadow,lt=e.get(D);lt.shadowIntensity=tt.intensity,lt.shadowBias=tt.bias,lt.shadowNormalBias=tt.normalBias,lt.shadowRadius=tt.radius,lt.shadowMapSize=tt.mapSize,lt.shadowCameraNear=tt.camera.near,lt.shadowCameraFar=tt.camera.far,n.pointShadow[m]=lt,n.pointShadowMap[m]=Y,n.pointShadowMatrix[m]=D.shadow.matrix,E++}n.point[m]=at,m++}else if(D.isHemisphereLight){let at=t.get(D);at.skyColor.copy(D.color).multiplyScalar(V),at.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[S]=at,S++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let T=n.hash;(T.sunLength!==p||T.directionalLength!==g||T.pointLength!==m||T.spotLength!==b||T.rectAreaLength!==M||T.hemiLength!==S||T.numSunShadows!==d||T.numDirectionalShadows!==v||T.numPointShadows!==E||T.numSpotShadows!==x||T.numSpotMaps!==y)&&(n.sun.length=p,n.directional.length=g,n.spot.length=b,n.rectArea.length=M,n.point.length=m,n.hemi.length=S,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-A,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=A,T.sunLength=p,T.directionalLength=g,T.pointLength=m,T.spotLength=b,T.rectAreaLength=M,T.hemiLength=S,T.numSunShadows=d,T.numDirectionalShadows=v,T.numPointShadows=E,T.numSpotShadows=x,T.numSpotMaps=y,n.version=Kg++)}function o(c,h){let f=0,u=0,p=0,d=0,_=0,g=0,m=h.matrixWorldInverse;for(let b=0,M=c.length;b<M;b++){let S=c[b];if(S.isSunLight){let v=n.sun[f];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),f++}else if(S.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(S.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(S.isRectAreaLight){let v=n.rectArea[_];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let v=n.point[p];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),p++}else if(S.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:l,setupView:o,state:n}}function Bu(i){let t=new jg(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function l(f){n.push(f)}function o(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function tx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new Bu(i),t.set(s,[l])):r>=a.length?(l=new Bu(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var ex=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ix=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],sx=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Ou=new ce,Or=new G,vc=new G;function rx(i,t,e){let n=new Si,s=new dt,r=new dt,a=new Ee,l=new Va,o=new Wa,c={},h=e.maxTextureSize,f={[Ci]:je,[je]:Ci,[ze]:ze},u=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:ex,fragmentShader:nx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let d=new Ae;d.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ve(d,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ar;let m=this.type;this.render=function(E,x,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Ih&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ar);let A=i.getRenderTarget(),T=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ki),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=m!==this.type;D&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(V=>V.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,V=E.length;O<V;O++){let $=E[O],Y=$.shadow;if(Y===void 0){Jt("WebGLShadowMap:",$,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let at=Y.getFrameExtents();s.multiply(at),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,Y.mapSize.y=r.y));let tt=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=tt,Y.map===null||D===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Fs){if($.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new xn(s.x,s.y,{format:Ii,type:Cn,minFilter:pn,magFilter:pn,generateMipmaps:!1}),Y.map.texture.name=$.name+".shadowMap",Y.map.depthTexture=new qn(s.x,s.y,tn),Y.map.depthTexture.name=$.name+".shadowMapDepth",Y.map.depthTexture.format=Qn,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Ue,Y.map.depthTexture.magFilter=Ue}else $.isPointLight?(Y.map=new kr(s.x),Y.map.depthTexture=new mr(s.x,Rn)):(Y.map=new xn(s.x,s.y),Y.map.depthTexture=new qn(s.x,s.y,Rn)),Y.map.depthTexture.name=$.name+".shadowMap",Y.map.depthTexture.format=Qn,this.type===Ar?(Y.map.depthTexture.compareFunction=tt?cc:lc,Y.map.depthTexture.minFilter=pn,Y.map.depthTexture.magFilter=pn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Ue,Y.map.depthTexture.magFilter=Ue);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let lt=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();$.isPointLight!==!0&&Y.updateMatrices($,y);let xt=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:y.layers;for(let Rt=0;Rt<lt;Rt++){let Wt=Y.getCamera(Rt);if($.isPointLight){let et=Y.camera,Mt=Y.matrix,Dt=$.distance||et.far;Dt!==et.far&&(et.far=Dt,et.updateProjectionMatrix()),Or.setFromMatrixPosition($.matrixWorld),et.position.copy(Or),vc.copy(et.position),vc.add(ix[Rt]),et.up.copy(sx[Rt]),et.lookAt(vc),et.updateMatrixWorld(),Mt.makeTranslation(-Or.x,-Or.y,-Or.z),Ou.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Ou,et.coordinateSystem,et.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,Rt),i.clear();else{Rt===0&&(i.setRenderTarget(Y.map),i.clear());let et=Y.getViewport(Rt);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),L.viewport(a)}n=Y.getFrustum(Rt),S(x,y,Wt,$,xt,this.type)}Y.isPointLightShadow!==!0&&this.type===Fs&&b(Y,y),Y.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(A,T,C)};function b(E,x){let y=t.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new xn(s.x,s.y,{format:Ii,type:Cn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,y,u,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,y,p,_,null)}function M(E,x,y,A){let T=null,C=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)T=C;else if(T=y.isPointLight===!0?o:l,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=T.uuid,D=x.uuid,O=c[L];O===void 0&&(O={},c[L]=O);let V=O[D];V===void 0&&(V=T.clone(),O[D]=V,x.addEventListener("dispose",v)),T=V}if(T.visible=x.visible,T.wireframe=x.wireframe,A===Fs?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:f[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,y.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let L=i.properties.get(T);L.light=y}return T}function S(E,x,y,A,T,C){if(E.visible===!1)return;if(E.layers.test(T)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===Fs)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);let O=t.update(E),V=E.material;if(Array.isArray(V)){let $=O.groups;for(let Y=0,at=$.length;Y<at;Y++){let tt=$[Y],lt=V[tt.materialIndex];if(lt&&lt.visible){let xt=M(E,lt,A,C);E.onBeforeShadow(i,E,x,y,O,xt,tt),i.renderBufferDirect(y,null,O,xt,E,tt),E.onAfterShadow(i,E,x,y,O,xt,tt)}}}else if(V.visible){let $=M(E,V,A,C);E.onBeforeShadow(i,E,x,y,O,$,null),i.renderBufferDirect(y,null,O,$,E,null),E.onAfterShadow(i,E,x,y,O,$,null)}}let D=E.children;for(let O=0,V=D.length;O<V;O++)S(D[O],x,y,A,T,C)}function v(E){E.target.removeEventListener("dispose",v);for(let y in c){let A=c[y],T=E.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}function ax(i,t){function e(){let B=!1,nt=new Ee,ht=null,gt=new Ee(0,0,0,0);return{setMask:function(wt){ht!==wt&&!B&&(i.colorMask(wt,wt,wt,wt),ht=wt)},setLocked:function(wt){B=wt},setClear:function(wt,Ct,Zt,ut,re){re===!0&&(wt*=ut,Ct*=ut,Zt*=ut),nt.set(wt,Ct,Zt,ut),gt.equals(nt)===!1&&(i.clearColor(wt,Ct,Zt,ut),gt.copy(nt))},reset:function(){B=!1,ht=null,gt.set(-1,0,0,0)}}}function n(){let B=!1,nt=!1,ht=null,gt=null,wt=null;return{setReversed:function(Ct){if(nt!==Ct){let Zt=t.get("EXT_clip_control");Ct?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),nt=Ct;let ut=wt;wt=null,this.setClear(ut)}},getReversed:function(){return nt},setTest:function(Ct){Ct?_t(i.DEPTH_TEST):P(i.DEPTH_TEST)},setMask:function(Ct){ht!==Ct&&!B&&(i.depthMask(Ct),ht=Ct)},setFunc:function(Ct){if(nt&&(Ct=cu[Ct]),gt!==Ct){switch(Ct){case ba:i.depthFunc(i.NEVER);break;case Ea:i.depthFunc(i.ALWAYS);break;case Ta:i.depthFunc(i.LESS);break;case vs:i.depthFunc(i.LEQUAL);break;case wa:i.depthFunc(i.EQUAL);break;case Aa:i.depthFunc(i.GEQUAL);break;case Ra:i.depthFunc(i.GREATER);break;case Ca:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=Ct}},setLocked:function(Ct){B=Ct},setClear:function(Ct){wt!==Ct&&(wt=Ct,nt&&(Ct=1-Ct),i.clearDepth(Ct))},reset:function(){B=!1,ht=null,gt=null,wt=null,nt=!1}}}function s(){let B=!1,nt=null,ht=null,gt=null,wt=null,Ct=null,Zt=null,ut=null,re=null;return{setTest:function(zt){B||(zt?_t(i.STENCIL_TEST):P(i.STENCIL_TEST))},setMask:function(zt){nt!==zt&&!B&&(i.stencilMask(zt),nt=zt)},setFunc:function(zt,Pt,ae){(ht!==zt||gt!==Pt||wt!==ae)&&(i.stencilFunc(zt,Pt,ae),ht=zt,gt=Pt,wt=ae)},setOp:function(zt,Pt,ae){(Ct!==zt||Zt!==Pt||ut!==ae)&&(i.stencilOp(zt,Pt,ae),Ct=zt,Zt=Pt,ut=ae)},setLocked:function(zt){B=zt},setClear:function(zt){re!==zt&&(i.clearStencil(zt),re=zt)},reset:function(){B=!1,nt=null,ht=null,gt=null,wt=null,Ct=null,Zt=null,ut=null,re=null}}}let r=new e,a=new n,l=new s,o={},c=new WeakMap,h={},f={},u={},p=new WeakMap,d=[],_=null,g=!1,m=null,b=null,M=null,S=null,v=null,E=null,x=null,y=new Vt(0,0,0),A=0,T=!1,C=null,L=null,D=null,O=null,V=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,at=0,tt=i.getParameter(i.VERSION);tt.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(tt)[1]),Y=at>=1):tt.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),Y=at>=2);let lt=null,xt={},Rt=i.getParameter(i.SCISSOR_BOX),Wt=i.getParameter(i.VIEWPORT),et=new Ee().fromArray(Rt),Mt=new Ee().fromArray(Wt);function Dt(B,nt,ht,gt){let wt=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(B,Ct),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<ht;Zt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(nt+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Ct}let kt={};kt[i.TEXTURE_2D]=Dt(i.TEXTURE_2D,i.TEXTURE_2D,1),kt[i.TEXTURE_CUBE_MAP]=Dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[i.TEXTURE_2D_ARRAY]=Dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),kt[i.TEXTURE_3D]=Dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),_t(i.DEPTH_TEST),a.setFunc(vs),pt(!1),qt(Hl),_t(i.CULL_FACE),st(Ki);function _t(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function P(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function N(B,nt){return B===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===nt&&u[i.READ_FRAMEBUFFER]===nt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,nt),u[i.DRAW_FRAMEBUFFER]=nt,u[i.READ_FRAMEBUFFER]=nt,!0):u[B]===nt?!1:(i.bindFramebuffer(B,nt),u[B]=nt,!0)}function F(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),u[B]||null}function z(B,nt){let ht=d,gt=!1;if(B){ht=p.get(nt),ht===void 0&&(ht=[],p.set(nt,ht));let wt=B.textures;if(ht.length!==wt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,Zt=wt.length;Ct<Zt;Ct++)ht[Ct]=i.COLOR_ATTACHMENT0+Ct;ht.length=wt.length,gt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,gt=!0);gt&&i.drawBuffers(ht)}function X(B){return _!==B?(i.useProgram(B),_=B,!0):!1}let U={[Qi]:i.FUNC_ADD,[Lh]:i.FUNC_SUBTRACT,[Dh]:i.FUNC_REVERSE_SUBTRACT};U[Nh]=i.MIN,U[Uh]=i.MAX;let q={[Fh]:i.ZERO,[ji]:i.ONE,[Bh]:i.SRC_COLOR,[ql]:i.SRC_ALPHA,[Vh]:i.SRC_ALPHA_SATURATE,[Hh]:i.DST_COLOR,[zh]:i.DST_ALPHA,[Oh]:i.ONE_MINUS_SRC_COLOR,[Xl]:i.ONE_MINUS_SRC_ALPHA,[Gh]:i.ONE_MINUS_DST_COLOR,[kh]:i.ONE_MINUS_DST_ALPHA,[Wh]:i.CONSTANT_COLOR,[qh]:i.ONE_MINUS_CONSTANT_COLOR,[Xh]:i.CONSTANT_ALPHA,[Yh]:i.ONE_MINUS_CONSTANT_ALPHA};function st(B,nt,ht,gt,wt,Ct,Zt,ut,re,zt){if(B===Ki){g===!0&&(P(i.BLEND),g=!1);return}if(g===!1&&(_t(i.BLEND),g=!0),B!==no){if(B!==m||zt!==T){if((b!==Qi||v!==Qi)&&(i.blendEquation(i.FUNC_ADD),b=Qi,v=Qi),zt)switch(B){case Bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rr:i.blendFunc(i.ONE,i.ONE);break;case Vl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Yt("WebGLState: Invalid blending: ",B);break}else switch(B){case Bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vl:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wl:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",B);break}M=null,S=null,E=null,x=null,y.set(0,0,0),A=0,m=B,T=zt}return}wt=wt||nt,Ct=Ct||ht,Zt=Zt||gt,(nt!==b||wt!==v)&&(i.blendEquationSeparate(U[nt],U[wt]),b=nt,v=wt),(ht!==M||gt!==S||Ct!==E||Zt!==x)&&(i.blendFuncSeparate(q[ht],q[gt],q[Ct],q[Zt]),M=ht,S=gt,E=Ct,x=Zt),(ut.equals(y)===!1||re!==A)&&(i.blendColor(ut.r,ut.g,ut.b,re),y.copy(ut),A=re),m=B,T=!1}function ft(B,nt){B.side===ze?P(i.CULL_FACE):_t(i.CULL_FACE);let ht=B.side===je;nt&&(ht=!ht),pt(ht),B.blending===Bs&&B.transparent===!1?st(Ki):st(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let gt=B.stencilWrite;l.setTest(gt),gt&&(l.setMask(B.stencilWriteMask),l.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),l.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ie(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):P(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(B){C!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),C=B)}function qt(B){B!==Ch?(_t(i.CULL_FACE),B!==L&&(B===Hl?i.cullFace(i.BACK):B===Ph?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):P(i.CULL_FACE),L=B}function Bt(B){B!==D&&(Y&&i.lineWidth(B),D=B)}function ie(B,nt,ht){B?(_t(i.POLYGON_OFFSET_FILL),(O!==nt||V!==ht)&&(O=nt,V=ht,a.getReversed()&&(nt=-nt,ht=-ht),i.polygonOffset(nt,ht))):P(i.POLYGON_OFFSET_FILL)}function ge(B){B?_t(i.SCISSOR_TEST):P(i.SCISSOR_TEST)}function ve(B){B===void 0&&(B=i.TEXTURE0+$-1),lt!==B&&(i.activeTexture(B),lt=B)}function H(B,nt,ht){ht===void 0&&(lt===null?ht=i.TEXTURE0+$-1:ht=lt);let gt=xt[ht];gt===void 0&&(gt={type:void 0,texture:void 0},xt[ht]=gt),(gt.type!==B||gt.texture!==nt)&&(lt!==ht&&(i.activeTexture(ht),lt=ht),i.bindTexture(B,nt||kt[B]),gt.type=B,gt.texture=nt)}function ke(){let B=xt[lt];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function de(){try{i.compressedTexImage2D(...arguments)}catch(B){Yt("WebGLState:",B)}}function Te(){try{i.compressedTexImage3D(...arguments)}catch(B){Yt("WebGLState:",B)}}function yt(){try{i.texSubImage2D(...arguments)}catch(B){Yt("WebGLState:",B)}}function Fe(){try{i.texSubImage3D(...arguments)}catch(B){Yt("WebGLState:",B)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Yt("WebGLState:",B)}}function jt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Yt("WebGLState:",B)}}function I(){try{i.texStorage2D(...arguments)}catch(B){Yt("WebGLState:",B)}}function w(){try{i.texStorage3D(...arguments)}catch(B){Yt("WebGLState:",B)}}function Z(){try{i.texImage2D(...arguments)}catch(B){Yt("WebGLState:",B)}}function ct(){try{i.texImage3D(...arguments)}catch(B){Yt("WebGLState:",B)}}function ot(B){return f[B]!==void 0?f[B]:i.getParameter(B)}function vt(B,nt){f[B]!==nt&&(i.pixelStorei(B,nt),f[B]=nt)}function bt(B){et.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),et.copy(B))}function it(B){Mt.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Mt.copy(B))}function rt(B,nt){let ht=c.get(nt);ht===void 0&&(ht=new WeakMap,c.set(nt,ht));let gt=ht.get(B);gt===void 0&&(gt=i.getUniformBlockIndex(nt,B.name),i.uniformBlockBinding(nt,gt,gt),ht.set(B,gt))}function St(B,nt,ht){let wt=c.get(nt).get(B);o[wt]!==ht&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,ht),o[wt]=ht)}function Nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},lt=null,xt={},u={},o={},p=new WeakMap,d=[],_=null,g=!1,m=null,b=null,M=null,S=null,v=null,E=null,x=null,y=new Vt(0,0,0),A=0,T=!1,C=null,L=null,D=null,O=null,V=null,et.set(0,0,i.canvas.width,i.canvas.height),Mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:_t,disable:P,bindFramebuffer:N,getBoundFramebuffer:F,drawBuffers:z,useProgram:X,setBlending:st,setMaterial:ft,setFlipSided:pt,setCullFace:qt,setLineWidth:Bt,setPolygonOffset:ie,setScissorTest:ge,activeTexture:ve,bindTexture:H,unbindTexture:ke,compressedTexImage2D:de,compressedTexImage3D:Te,texImage2D:Z,texImage3D:ct,pixelStorei:vt,getParameter:ot,updateUBOMapping:rt,uniformBlockBinding:St,texStorage2D:I,texStorage3D:w,texSubImage2D:yt,texSubImage3D:Fe,compressedTexSubImage2D:Xt,compressedTexSubImage3D:jt,scissor:bt,viewport:it,reset:Nt}}function ox(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,f=new Set,u,p=new WeakMap,d=new Set,_=new FinalizationRegistry(I=>d.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,w){return g?new OffscreenCanvas(I,w):rr("canvas")}function b(I,w,Z){let ct=1,ot=jt(I);if((ot.width>Z||ot.height>Z)&&(ct=Z/Math.max(ot.width,ot.height)),ct<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let vt=Math.floor(ct*ot.width),bt=Math.floor(ct*ot.height);u===void 0&&(u=m(vt,bt));let it=w?m(vt,bt):u;return it.width=vt,it.height=bt,it.getContext("2d").drawImage(I,0,0,vt,bt),Jt("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+vt+"x"+bt+")."),it}else return"data"in I&&Jt("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),I;return I}function M(I){return I.type===tn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function S(I){i.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(I,w,Z,ct,ot,vt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let bt;ct&&(bt=t.get("EXT_texture_norm16"),bt||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=w;if(w===i.RED&&(Z===i.FLOAT&&(it=i.R32F),Z===i.HALF_FLOAT&&(it=i.R16F),Z===i.UNSIGNED_BYTE&&(it=i.R8),Z===i.UNSIGNED_SHORT&&bt&&(it=bt.R16_EXT),Z===i.SHORT&&bt&&(it=bt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(it=i.R8UI),Z===i.UNSIGNED_SHORT&&(it=i.R16UI),Z===i.UNSIGNED_INT&&(it=i.R32UI),Z===i.BYTE&&(it=i.R8I),Z===i.SHORT&&(it=i.R16I),Z===i.INT&&(it=i.R32I)),w===i.RG&&(Z===i.FLOAT&&(it=i.RG32F),Z===i.HALF_FLOAT&&(it=i.RG16F),Z===i.UNSIGNED_BYTE&&(it=i.RG8),Z===i.UNSIGNED_SHORT&&bt&&(it=bt.RG16_EXT),Z===i.SHORT&&bt&&(it=bt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(it=i.RG8UI),Z===i.UNSIGNED_SHORT&&(it=i.RG16UI),Z===i.UNSIGNED_INT&&(it=i.RG32UI),Z===i.BYTE&&(it=i.RG8I),Z===i.SHORT&&(it=i.RG16I),Z===i.INT&&(it=i.RG32I)),w===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(it=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(it=i.RGB16UI),Z===i.UNSIGNED_INT&&(it=i.RGB32UI),Z===i.BYTE&&(it=i.RGB8I),Z===i.SHORT&&(it=i.RGB16I),Z===i.INT&&(it=i.RGB32I)),w===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),Z===i.UNSIGNED_INT&&(it=i.RGBA32UI),Z===i.BYTE&&(it=i.RGBA8I),Z===i.SHORT&&(it=i.RGBA16I),Z===i.INT&&(it=i.RGBA32I)),w===i.RGB&&(Z===i.UNSIGNED_SHORT&&bt&&(it=bt.RGB16_EXT),Z===i.SHORT&&bt&&(it=bt.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),w===i.RGBA){let rt=vt?sr:_e.getTransfer(ot);Z===i.FLOAT&&(it=i.RGBA32F),Z===i.HALF_FLOAT&&(it=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(it=rt===be?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&bt&&(it=bt.RGBA16_EXT),Z===i.SHORT&&bt&&(it=bt.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function x(I,w){let Z;return I?w===null||w===Rn||w===es?Z=i.DEPTH24_STENCIL8:w===tn?Z=i.DEPTH32F_STENCIL8:w===Os&&(Z=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Rn||w===es?Z=i.DEPTH_COMPONENT24:w===tn?Z=i.DEPTH_COMPONENT32F:w===Os&&(Z=i.DEPTH_COMPONENT16),Z}function y(I,w){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ue&&I.minFilter!==pn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function A(I){let w=new WeakRef(I);n.get(I).__ref=w,d.add(w),_.register(I,w,w)}function T(I){let w=n.get(I).__ref;w!==void 0&&(d.delete(w),_.unregister(w))}function C(I){D(I.target)}function L(I){O(I.target)}function D(I){I.removeEventListener("dispose",C),T(I),$(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function O(I){I.removeEventListener("dispose",L),T(I),at(I)}function V(){for(let I of d){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?O(w):D(w))}d.clear(),f.clear()}function $(I){let w=n.get(I);if(w.__webglInit===void 0)return;let Z=I.source,ct=p.get(Z);if(ct){let ot=ct[w.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&Y(I),Object.keys(ct).length===0&&p.delete(Z)}n.remove(I)}function Y(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let Z=I.source,ct=p.get(Z);delete ct[w.__cacheKey],a.memory.textures--}function at(I){let w=n.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Z=I.depthTexture;if(Z&&Z.renderTarget===I&&D(Z),I.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(w.__webglFramebuffer[ot]))for(let vt=0;vt<w.__webglFramebuffer[ot].length;vt++)i.deleteFramebuffer(w.__webglFramebuffer[ot][vt]);else i.deleteFramebuffer(w.__webglFramebuffer[ot]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ot])}else{if(Array.isArray(w.__webglFramebuffer))for(let ot=0;ot<w.__webglFramebuffer.length;ot++)i.deleteFramebuffer(w.__webglFramebuffer[ot]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ot=0;ot<w.__webglColorRenderbuffer.length;ot++)w.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ot]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ct=I.textures;for(let ot=0,vt=ct.length;ot<vt;ot++){let bt=n.get(ct[ot]);bt.__webglTexture&&(i.deleteTexture(bt.__webglTexture),a.memory.textures--),n.remove(ct[ot])}n.remove(I)}let tt=0;function lt(){tt=0}function xt(){return tt}function Rt(I){tt=I}function Wt(){let I=tt;return I>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),tt+=1,I}function et(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function Mt(I,w){let Z=n.get(I);if(I.isVideoTexture&&Fe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Z.__version!==I.version){let ct=I.image;if(ct===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{st(Z,I,w);return}}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+w)}function Dt(I,w){let Z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){st(Z,I,w);return}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+w)}function kt(I,w){let Z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){st(Z,I,w);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+w)}function _t(I,w){let Z=n.get(I);if(I.version>0&&Z.__version!==I.version){ft(Z,I,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+w)}let P={[Ms]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[Pa]:i.MIRRORED_REPEAT},N={[Ue]:i.NEAREST,[io]:i.NEAREST_MIPMAP_NEAREST,[ec]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[$h]:i.LINEAR_MIPMAP_NEAREST,[ts]:i.LINEAR_MIPMAP_LINEAR},F={[tu]:i.NEVER,[hc]:i.ALWAYS,[eu]:i.LESS,[lc]:i.LEQUAL,[nu]:i.EQUAL,[cc]:i.GEQUAL,[iu]:i.GREATER,[su]:i.NOTEQUAL};function z(I,w){let Z=w.magFilter,ct=w.minFilter;if(w.type===tn&&w.format!==Qn&&w.format!==ni&&t.has("OES_texture_float_linear")===!1&&((Z!==Ue||ct!==Ue&&ct!==io)&&Dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Ue,ct=ct!==Ue&&ct!==pn&&w.mipmaps.length>0?io:Ue),i.texParameteri(I,i.TEXTURE_WRAP_S,P[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,P[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,P[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,N[Z]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,N[ct]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,F[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ue||w.minFilter!==ec&&w.minFilter!==ts||w.type===tn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function X(I,w){let Z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",C),A(w));let ct=w.source,ot=p.get(ct);ot===void 0&&(ot={},p.set(ct,ot));let vt=et(w);if(vt!==I.__cacheKey){ot[vt]===void 0&&(ot[vt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),ot[vt].usedTimes++;let bt=ot[I.__cacheKey];bt!==void 0&&(ot[I.__cacheKey].usedTimes--,bt.usedTimes===0&&Y(w)),I.__cacheKey=vt,I.__webglTexture=ot[vt].texture}return Z}function U(I,w,Z){return Math.floor(Math.floor(I/Z)/w)}function q(I,w,Z,ct){let vt=I.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Z,ct,w.data);else{vt.sort((Nt,B)=>Nt.start-B.start);let bt=0;for(let Nt=1;Nt<vt.length;Nt++){let B=vt[bt],nt=vt[Nt],ht=B.start+B.count,gt=U(nt.start,w.width,4),wt=U(B.start,w.width,4);nt.start<=ht+1&&gt===wt&&U(nt.start+nt.count-1,w.width,4)===gt?B.count=Math.max(B.count,nt.start+nt.count-B.start):(++bt,vt[bt]=nt)}vt.length=bt+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),rt=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Nt=0,B=vt.length;Nt<B;Nt++){let nt=vt[Nt],ht=Math.floor(nt.start/4),gt=Math.ceil(nt.count/4),wt=ht%w.width,Ct=Math.floor(ht/w.width),Zt=gt,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(i.TEXTURE_2D,0,wt,Ct,Zt,ut,Z,ct,w.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function st(I,w,Z){let ct=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ct=i.TEXTURE_3D);let ot=X(I,w),vt=w.source;e.bindTexture(ct,I.__webglTexture,i.TEXTURE0+Z);let bt=n.get(vt);if(vt.version!==bt.__version||ot===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ut=_e.getPrimaries(_e.workingColorSpace),re=w.colorSpace===mi?null:_e.getPrimaries(w.colorSpace),zt=w.colorSpace===mi||ut===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let rt=b(w.image,!1,s.maxTextureSize);rt=Xt(w,rt);let St=r.convert(w.format,w.colorSpace),Nt=r.convert(w.type),B=E(w.internalFormat,St,Nt,w.normalized,w.colorSpace,w.isVideoTexture);z(ct,w);let nt,ht=w.mipmaps,gt=w.isVideoTexture!==!0,wt=bt.__version===void 0||ot===!0,Ct=vt.dataReady,Zt=y(w,rt);if(w.isDepthTexture)B=x(w.format===ni,w.type),wt&&(gt?e.texStorage2D(i.TEXTURE_2D,1,B,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,B,rt.width,rt.height,0,St,Nt,null));else if(w.isDataTexture)if(ht.length>0){gt&&wt&&e.texStorage2D(i.TEXTURE_2D,Zt,B,ht[0].width,ht[0].height);for(let ut=0,re=ht.length;ut<re;ut++)nt=ht[ut],gt?Ct&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,nt.width,nt.height,St,Nt,nt.data):e.texImage2D(i.TEXTURE_2D,ut,B,nt.width,nt.height,0,St,Nt,nt.data);w.generateMipmaps=!1}else gt?(wt&&e.texStorage2D(i.TEXTURE_2D,Zt,B,rt.width,rt.height),Ct&&q(w,rt,St,Nt)):e.texImage2D(i.TEXTURE_2D,0,B,rt.width,rt.height,0,St,Nt,rt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){gt&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,B,ht[0].width,ht[0].height,rt.depth);for(let ut=0,re=ht.length;ut<re;ut++)if(nt=ht[ut],w.format!==Xn)if(St!==null)if(gt){if(Ct)if(w.layerUpdates.size>0){let zt=_c(nt.width,nt.height,w.format,w.type);for(let Pt of w.layerUpdates){let ae=nt.data.subarray(Pt*zt/nt.data.BYTES_PER_ELEMENT,(Pt+1)*zt/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Pt,nt.width,nt.height,1,St,ae)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,nt.width,nt.height,rt.depth,St,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,B,nt.width,nt.height,rt.depth,0,nt.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,nt.width,nt.height,rt.depth,St,Nt,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,B,nt.width,nt.height,rt.depth,0,St,Nt,nt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{gt&&wt&&e.texStorage2D(i.TEXTURE_2D,Zt,B,ht[0].width,ht[0].height);for(let ut=0,re=ht.length;ut<re;ut++)nt=ht[ut],w.format!==Xn?St!==null?gt?Ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,nt.width,nt.height,St,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,B,nt.width,nt.height,0,nt.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Ct&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,nt.width,nt.height,St,Nt,nt.data):e.texImage2D(i.TEXTURE_2D,ut,B,nt.width,nt.height,0,St,Nt,nt.data)}else if(w.isDataArrayTexture)if(gt){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,B,rt.width,rt.height,rt.depth),Ct)if(w.layerUpdates.size>0){let ut=_c(rt.width,rt.height,w.format,w.type);for(let re of w.layerUpdates){let zt=rt.data.subarray(re*ut/rt.data.BYTES_PER_ELEMENT,(re+1)*ut/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,rt.width,rt.height,1,St,Nt,zt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,St,Nt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,B,rt.width,rt.height,rt.depth,0,St,Nt,rt.data);else if(w.isData3DTexture)gt?(wt&&e.texStorage3D(i.TEXTURE_3D,Zt,B,rt.width,rt.height,rt.depth),Ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,St,Nt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,B,rt.width,rt.height,rt.depth,0,St,Nt,rt.data);else if(w.isFramebufferTexture){if(wt)if(gt)e.texStorage2D(i.TEXTURE_2D,Zt,B,rt.width,rt.height);else{let ut=rt.width,re=rt.height;for(let zt=0;zt<Zt;zt++)e.texImage2D(i.TEXTURE_2D,zt,B,ut,re,0,St,Nt,null),ut>>=1,re>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ut=i.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),rt.hasAttribute("drawable")||rt.setAttribute("drawable",""),rt.parentNode!==ut){ut.appendChild(rt),f.add(w),ut.onpaint=ae=>{let He=ae.changedElements;for(let Fn of f)He.includes(Fn.image)&&(Fn.needsUpdate=!0)},ut.requestPaint();return}let re;try{re=ut.getElementImageDefaultSize(rt)}catch(ae){if(ae.name!=="InvalidStateError")throw ae;ut.requestPaint();return}let zt=Math.ceil(re.width),Pt=Math.ceil(re.height);if(zt===0||Pt===0)return;(wt||I.__width!==zt||I.__height!==Pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,zt,Pt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=zt,I.__height=Pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,rt,{width:zt,height:Pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ht.length>0){if(gt&&wt){let ut=jt(ht[0]);e.texStorage2D(i.TEXTURE_2D,Zt,B,ut.width,ut.height)}for(let ut=0,re=ht.length;ut<re;ut++)nt=ht[ut],gt?Ct&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,St,Nt,nt):e.texImage2D(i.TEXTURE_2D,ut,B,St,Nt,nt);w.generateMipmaps=!1}else if(gt){if(wt){let ut=jt(rt);e.texStorage2D(i.TEXTURE_2D,Zt,B,ut.width,ut.height)}Ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Nt,rt)}else e.texImage2D(i.TEXTURE_2D,0,B,St,Nt,rt);M(w)&&w.mipmapsAutoUpdate===!0&&S(ct),bt.__version=vt.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ft(I,w,Z){if(w.image.length!==6)return;let ct=X(I,w),ot=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Z);let vt=n.get(ot);if(ot.version!==vt.__version||ct===!0){e.activeTexture(i.TEXTURE0+Z);let bt=_e.getPrimaries(_e.workingColorSpace),it=w.colorSpace===mi?null:_e.getPrimaries(w.colorSpace),rt=w.colorSpace===mi||bt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let St=w.isCompressedTexture||w.image[0].isCompressedTexture,Nt=w.image[0]&&w.image[0].isDataTexture,B=[];for(let Pt=0;Pt<6;Pt++)!St&&!Nt?B[Pt]=b(w.image[Pt],!0,s.maxCubemapSize):B[Pt]=Nt?w.image[Pt].image:w.image[Pt],B[Pt]=Xt(w,B[Pt]);let nt=B[0],ht=r.convert(w.format,w.colorSpace),gt=r.convert(w.type),wt=E(w.internalFormat,ht,gt,w.normalized,w.colorSpace),Ct=w.isVideoTexture!==!0,Zt=vt.__version===void 0||ct===!0,ut=ot.dataReady,re=y(w,nt);z(i.TEXTURE_CUBE_MAP,w);let zt;if(w.isDepthTexture){if(wt=x(w.format===ni,w.type),Zt)if(Ct)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,nt.width,nt.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,wt,nt.width,nt.height,0,ht,gt,null)}else if(St){Ct&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,re,wt,nt.width,nt.height);for(let Pt=0;Pt<6;Pt++){zt=B[Pt].mipmaps;for(let ae=0;ae<zt.length;ae++){let He=zt[ae];w.format!==Xn?ht!==null?Ct?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ae,0,0,He.width,He.height,ht,He.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ae,wt,He.width,He.height,0,He.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ae,0,0,He.width,He.height,ht,gt,He.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ae,wt,He.width,He.height,0,ht,gt,He.data)}}}else{if(zt=w.mipmaps,Ct&&Zt){zt.length>0&&re++;let Pt=jt(B[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,re,wt,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(Nt){Ct?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,B[Pt].width,B[Pt].height,ht,gt,B[Pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,wt,B[Pt].width,B[Pt].height,0,ht,gt,B[Pt].data);for(let ae=0;ae<zt.length;ae++){let Fn=zt[ae].image[Pt].image;Ct?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ae+1,0,0,Fn.width,Fn.height,ht,gt,Fn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ae+1,wt,Fn.width,Fn.height,0,ht,gt,Fn.data)}}else{Ct?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,ht,gt,B[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,wt,ht,gt,B[Pt]);for(let ae=0;ae<zt.length;ae++){let He=zt[ae];Ct?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ae+1,0,0,ht,gt,He.image[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ae+1,wt,ht,gt,He.image[Pt])}}}M(w)&&w.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),vt.__version=ot.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function pt(I,w,Z,ct,ot,vt){let bt=r.convert(Z.format,Z.colorSpace),it=r.convert(Z.type),rt=E(Z.internalFormat,bt,it,Z.normalized,Z.colorSpace),St=n.get(w),Nt=n.get(Z);if(Nt.__renderTarget=w,!St.__hasExternalTextures){let B=Math.max(1,w.width>>vt),nt=Math.max(1,w.height>>vt);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,vt,rt,B,nt,w.depth,0,bt,it,null):e.texImage2D(ot,vt,rt,B,nt,0,bt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),yt(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,ot,Nt.__webglTexture,0,Te(w)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,ot,Nt.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(I,w,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let ct=w.depthTexture,ot=ct&&ct.isDepthTexture?ct.type:null,vt=x(w.stencilBuffer,ot),bt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;yt(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(w),vt,w.width,w.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(w),vt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,vt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,I)}else{let ct=w.textures;for(let ot=0;ot<ct.length;ot++){let vt=ct[ot],bt=r.convert(vt.format,vt.colorSpace),it=r.convert(vt.type),rt=E(vt.internalFormat,bt,it,vt.normalized,vt.colorSpace);yt(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(w),rt,w.width,w.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(w),rt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,rt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(I,w,Z){let ct=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=n.get(w.depthTexture);ot.__renderTarget=w;let vt=ct?w.depthTexture.image[0]:w.depthTexture.image;(!ot.__webglTexture||vt.width!==w.width||vt.height!==w.height)&&(vt.width=w.width,vt.height=w.height,w.depthTexture.needsUpdate=!0),ct?_t(w.depthTexture,0):Mt(w.depthTexture,0);let bt=ot.__webglTexture,it=Te(w),rt=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,St=w.depthTexture.format===ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Qn)yt(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,rt,bt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,St,rt,bt,0);else if(w.depthTexture.format===ni)yt(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,rt,bt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,St,rt,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(I){let w=n.get(I),Z=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let ct=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ct){let ot=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ct.removeEventListener("dispose",ot)};ct.addEventListener("dispose",ot),w.__depthDisposeCallback=ot}w.__boundDepthTexture=ct}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(Z)for(let ct=0;ct<6;ct++)Bt(w.__webglFramebuffer[ct],I,ct);else I.texture.mipmaps.length>0?Bt(w.__webglFramebuffer[0],I,0):Bt(w.__webglFramebuffer,I,0);else if(Z){w.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ct]),w.__webglDepthbuffer[ct]===void 0)w.__webglDepthbuffer[ct]=i.createRenderbuffer(),qt(w.__webglDepthbuffer[ct],I,!1);else{let ot=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=w.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,vt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),qt(w.__webglDepthbuffer,I,!1);else{let ot=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(I,w,Z){let ct=n.get(I);w!==void 0&&pt(ct.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&ie(I)}function ve(I){let w=I.texture,Z=n.get(I),ct=n.get(w);I.addEventListener("dispose",L),A(I);let ot=I.textures,vt=I.isWebGLCubeRenderTarget===!0,bt=ot.length>1;if(bt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=w.version,a.memory.textures++),vt){Z.__webglFramebuffer=[];for(let it=0;it<6;it++)if(w.mipmaps.length>0){Z.__webglFramebuffer[it]=[];for(let rt=0;rt<w.mipmaps.length;rt++)Z.__webglFramebuffer[it][rt]=i.createFramebuffer()}else Z.__webglFramebuffer[it]=i.createFramebuffer()}else{if(w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let it=0;it<w.mipmaps.length;it++)Z.__webglFramebuffer[it]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(bt)for(let it=0,rt=ot.length;it<rt;it++){let St=n.get(ot[it]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&yt(I)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let it=0;it<ot.length;it++){let rt=ot[it];Z.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[it]);let St=r.convert(rt.format,rt.colorSpace),Nt=r.convert(rt.type),B=E(rt.internalFormat,St,Nt,rt.normalized,rt.colorSpace,I.isXRRenderTarget===!0),nt=Te(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,B,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,Z.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),qt(Z.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),z(i.TEXTURE_CUBE_MAP,w);for(let it=0;it<6;it++)if(w.mipmaps.length>0)for(let rt=0;rt<w.mipmaps.length;rt++)pt(Z.__webglFramebuffer[it][rt],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,rt);else pt(Z.__webglFramebuffer[it],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);M(w)?S(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let it=0,rt=ot.length;it<rt;it++){let St=ot[it],Nt=n.get(St),B=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(B=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(B,Nt.__webglTexture),z(B,St),pt(Z.__webglFramebuffer,I,St,i.COLOR_ATTACHMENT0+it,B,0),M(St)&&S(B)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(it=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,ct.__webglTexture),z(it,w),w.mipmaps.length>0)for(let rt=0;rt<w.mipmaps.length;rt++)pt(Z.__webglFramebuffer[rt],I,w,i.COLOR_ATTACHMENT0,it,rt);else pt(Z.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,it,0);M(w)?S(it):w.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&ie(I)}function H(I){let w=I.textures;for(let Z=0,ct=w.length;Z<ct;Z++){let ot=w[Z];if(M(ot)&&ot.mipmapsAutoUpdate===!0){let vt=v(I),bt=n.get(ot).__webglTexture;e.bindTexture(vt,bt),S(vt),e.unbindTexture()}}}let ke=[];function de(I){if(I.samples>0){if(yt(I)===!1){let w=I.textures,Z=I.width,ct=I.height,ot=i.COLOR_BUFFER_BIT,vt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(I),it=w.length>1;if(it)for(let St=0;St<w.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let St=0;St<w.length;St++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[St]);let Nt=n.get(w[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Nt,0)}i.blitFramebuffer(0,0,Z,ct,0,0,Z,ct,ot,i.NEAREST),o===!0&&(ke.length=0,ke.push(i.COLOR_ATTACHMENT0+St),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&ke.push(vt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ke))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let St=0;St<w.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,bt.__webglColorRenderbuffer[St]);let Nt=n.get(w[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,Nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&o){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Te(I){return Math.min(s.maxSamples,I.samples)}function yt(I){let w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Fe(I){let w=a.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function Xt(I,w){let Z=I.colorSpace,ct=I.format,ot=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Z!==ir&&Z!==mi&&(_e.getTransfer(Z)===be?(ct!==Xn||ot!==Sn)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",Z)),w}function jt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Wt,this.resetTextureUnits=lt,this.getTextureUnits=xt,this.setTextureUnits=Rt,this.setTexture2D=Mt,this.setTexture2DArray=Dt,this.setTexture3D=kt,this.setTextureCube=_t,this.rebindTextures=ge,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=yt,this.dispose=V}function lx(i,t){function e(n,s=mi){let r,a=_e.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===ro)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ao)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nc)return i.BYTE;if(n===ic)return i.SHORT;if(n===Os)return i.UNSIGNED_SHORT;if(n===so)return i.INT;if(n===Rn)return i.UNSIGNED_INT;if(n===tn)return i.FLOAT;if(n===Cn)return i.HALF_FLOAT;if(n===ac)return i.ALPHA;if(n===oc)return i.RGB;if(n===Xn)return i.RGBA;if(n===Qn)return i.DEPTH_COMPONENT;if(n===ni)return i.DEPTH_STENCIL;if(n===oo)return i.RED;if(n===lo)return i.RED_INTEGER;if(n===Ii)return i.RG;if(n===co)return i.RG_INTEGER;if(n===ho)return i.RGBA_INTEGER;if(n===Lr||n===Dr||n===Nr||n===Ur)if(a===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uo||n===fo||n===po||n===mo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===uo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===go||n===xo||n===_o||n===yo||n===vo||n===Fr||n===Mo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===go||n===xo)return a===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_o)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yo)return r.COMPRESSED_R11_EAC;if(n===vo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fr)return r.COMPRESSED_RG11_EAC;if(n===Mo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===So||n===bo||n===Eo||n===To||n===wo||n===Ao||n===Ro||n===Co||n===Po||n===Io||n===Lo||n===Do||n===No||n===Uo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===So)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Eo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===To)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ao)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ro)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Co)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Po)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Io)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Do)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===No)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fo||n===Bo||n===Oo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Fo)return a===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zo||n===ko||n===Br||n===Ho)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Br)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ho)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var cx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new gr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new yn({vertexShader:cx,fragmentShader:hx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ve(new Qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cc=class extends jn{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,f=null,u=null,p=null,d=null,_=typeof XRWebGLBinding<"u",g=new Rc,m={},b=e.getContextAttributes(),M=null,S=null,v=[],E=[],x=new dt,y=null,A=null,T=new Ke;T.viewport=new Ee;let C=new Ke;C.viewport=new Ee;let L=[T,C],D=new eo,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let Mt=v[et];return Mt===void 0&&(Mt=new Ts,v[et]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(et){let Mt=v[et];return Mt===void 0&&(Mt=new Ts,v[et]=Mt),Mt.getGripSpace()},this.getHand=function(et){let Mt=v[et];return Mt===void 0&&(Mt=new Ts,v[et]=Mt),Mt.getHandSpace()};function $(et){let Mt=E.indexOf(et.inputSource);if(Mt===-1)return;let Dt=v[Mt];Dt!==void 0&&(Dt.update(et.inputSource,et.frame,c||a),Dt.dispatchEvent({type:et.type,data:et.inputSource}))}function Y(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",at);for(let et=0;et<v.length;et++){let Mt=E[et];Mt!==null&&(E[et]=null,v[et].disconnect(Mt))}O=null,V=null,g.reset();for(let et in m)delete m[et];if(t.setRenderTarget(M),p=null,u=null,f=null,s=null,S=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),A!==null){let et=A.camera;et.fov=A.fov,et.zoom=A.zoom,et.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){l=et,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",at),b.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Dt=null,kt=null,_t=null;b.depth&&(_t=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=b.stencil?ni:Qn,kt=b.stencil?es:Rn);let P={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(P),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new xn(u.textureWidth,u.textureHeight,{format:Xn,type:Sn,depthTexture:new qn(u.textureWidth,u.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Dt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Dt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new xn(p.framebufferWidth,p.framebufferHeight,{format:Xn,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function at(et){for(let Mt=0;Mt<et.removed.length;Mt++){let Dt=et.removed[Mt],kt=E.indexOf(Dt);kt>=0&&(E[kt]=null,v[kt].disconnect(Dt))}for(let Mt=0;Mt<et.added.length;Mt++){let Dt=et.added[Mt],kt=E.indexOf(Dt);if(kt===-1){for(let P=0;P<v.length;P++)if(P>=E.length){E.push(Dt),kt=P;break}else if(E[P]===null){E[P]=Dt,kt=P;break}if(kt===-1)break}let _t=v[kt];_t&&_t.connect(Dt)}}function tt(et,Mt){Mt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(Mt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let Mt=et.near,Dt=et.far;g.texture!==null&&(g.depthNear>0&&(Mt=g.depthNear),g.depthFar>0&&(Dt=g.depthFar)),D.near=C.near=T.near=Mt,D.far=C.far=T.far=Dt,(O!==D.near||V!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,V=D.far),D.layers.mask=et.layers.mask|6,T.layers.mask=D.layers.mask&-5,C.layers.mask=D.layers.mask&-3;let kt=et.parent,_t=D.cameras;tt(D,kt);for(let P=0;P<_t.length;P++)tt(_t[P],kt);D.projectionMatrix.copy(T.projectionMatrix),D.projectionMatrixInverse.copy(T.projectionMatrixInverse),A===null&&et.isPerspectiveCamera&&(A={camera:et,fov:et.fov,zoom:et.zoom}),lt(et,D,kt)};function lt(et,Mt,Dt){Dt===null?et.matrix.copy(Mt.matrixWorld):(et.matrix.copy(Dt.matrixWorld),et.matrix.invert(),et.matrix.multiply(Mt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(Mt.projectionMatrix),et.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=ar*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&p===null))return o},this.setFoveation=function(et){o=et,u!==null&&(u.fixedFoveation=et),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=et)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(et){return m[et]};let xt=null;function Rt(et,Mt){if(h=Mt.getViewerPose(c||a),d=Mt,h!==null){let Dt=h.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let kt=!1;Dt.length!==D.cameras.length&&(D.cameras.length=0,kt=!0);for(let F=0;F<Dt.length;F++){let z=Dt[F],X=null;if(p!==null)X=p.getViewport(z);else{let q=f.getViewSubImage(u,z);X=q.viewport,F===0&&(t.setRenderTargetTextures(S,q.colorTexture,q.depthStencilTexture),t.setRenderTarget(S))}let U=L[F];U===void 0&&(U=new Ke,U.layers.enable(F),U.viewport=new Ee,L[F]=U),U.matrix.fromArray(z.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(z.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(X.x,X.y,X.width,X.height),F===0&&(D.matrix.copy(U.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),kt===!0&&D.cameras.push(U)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let F=f.getDepthInformation(Dt[0]);F&&F.isValid&&F.texture&&g.init(F,s.renderState)}if(_t&&_t.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let F=0;F<Dt.length;F++){let z=Dt[F].camera;if(z){let X=m[z];X||(X=new gr,m[z]=X);let U=f.getCameraImage(z);X.sourceTexture=U}}}}for(let Dt=0;Dt<v.length;Dt++){let kt=E[Dt],_t=v[Dt];kt!==null&&_t!==void 0&&_t.update(kt,Mt,c||a)}xt&&xt(et,Mt),Mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Mt}),d=null}let Wt=new zu;Wt.setAnimationLoop(Rt),this.setAnimationLoop=function(et){xt=et},this.dispose=function(){}}},ux=new ce,Ju=new te;Ju.set(-1,0,0,0,1,0,0,0,1);function dx(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,mc(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,M,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&p(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),d(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&l(g,m)):m.isPointsMaterial?o(g,m,b,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===je&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===je&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=t.get(m),M=b.envMap,S=b.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(ux.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ju),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function l(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function o(g,m,b,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,b){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===je&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let b=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function fx(i,t,e,n){let s={},r={};function a(b,M){let S=M.program;n.uniformBlockBinding(b,S,s[b.id])}function l(b,M){let S=s[b.id];S===void 0&&(d(b),S=o(b),s[b.id]=S,b.addEventListener("dispose",g));let v=M.program;n.updateUBOMapping(b,v);let E=t.render.frame;r[b.id]!==E&&(c(b),r[b.id]=E)}function o(b){let M=i.createBuffer(),S=b.__size,v=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,S,v),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(b){let M=s[b.id],S=b.uniforms,v=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,x=S.length;E<x;E++){let y=S[E];if(Array.isArray(y))for(let A=0,T=y.length;A<T;A++)h(y[A],E,A,v);else h(y,E,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,M,S,v){if(u(b,M,S,v)===!0){let E=b.__offset,x=b.value;if(Array.isArray(x)){let y=0;for(let A=0;A<x.length;A++){let T=x[A],C=_(T,!0);f(T,b.__data,y),y+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,b.__data)}}function f(b,M,S){typeof b=="number"||typeof b=="boolean"?M[S]=b:b.isMatrix3?(M[S]=b.elements[0],M[S+1]=b.elements[1],M[S+2]=b.elements[2],M[S+3]=0,M[S+4]=b.elements[3],M[S+5]=b.elements[4],M[S+6]=b.elements[5],M[S+7]=0,M[S+8]=b.elements[6],M[S+9]=b.elements[7],M[S+10]=b.elements[8],M[S+11]=0):ArrayBuffer.isView(b)?M.set(b.subarray(0,M.length-S),S):b.toArray(M,S)}function u(b,M,S,v){let E=b.value,x=M+"_"+S;if(Array.isArray(E)){v[x]===void 0&&(v[x]=[]);let y=v[x],A=!1;for(let T=0;T<E.length;T++)p(E[T],y,T)===!0&&(A=!0);return A}return p(E,v,x)}function p(b,M,S){if(M[S]===void 0)return typeof b=="number"||typeof b=="boolean"?M[S]=b:ArrayBuffer.isView(b)?M[S]=b.slice():M[S]=b.clone(),!0;{let v=M[S];if(typeof b=="number"||typeof b=="boolean"){if(v!==b)return M[S]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(v.equals(b)===!1)return v.copy(b),!0}}return!1}function d(b){let M=b.uniforms,S=0,v=16;for(let x=0,y=M.length;x<y;x++){let A=Array.isArray(M[x])?M[x]:[M[x]];for(let T=0,C=A.length;T<C;T++){let L=A[T],D=Array.isArray(L.value)?L.value:[L.value],O=Array.isArray(M[x])||Array.isArray(L.value),V=S;for(let Y=0,at=D.length;Y<at;Y++){let tt=D[Y],lt=_(tt,O),xt=S%v,Rt=xt%lt.boundary,Wt=xt+Rt;S+=Rt,Wt!==0&&v-Wt<lt.storage&&(S+=v-Wt),Y===0&&(V=S),S+=lt.storage}let $=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new $((S-V)/Float32Array.BYTES_PER_ELEMENT),L.__offset=V}}let E=S%v;return E>0&&(S+=v-E),b.__size=S,b.__cache={},this}function _(b,M){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=16,S.storage=48):b.isMatrix4?(S.boundary=16,S.storage=64):b.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",b),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(b){let M=b.target;M.removeEventListener("dispose",g),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:l,dispose:m}}var px=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function mx(){return ii===null&&(ii=new ur(px,16,16,Ii,Cn),ii.name="DFG_LUT",ii.minFilter=pn,ii.magFilter=pn,ii.wrapS=Kn,ii.wrapT=Kn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var Zo=class{constructor(t={}){let{canvas:e=au(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Sn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let _=p,g=new Set([ho,co,lo]),m=new Set([Sn,Rn,Os,es,ro,ao]),b=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},v=null,E=null,x=[],y=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,L=null,D=null,O=null,V=null;this._outputColorSpace=un;let $=0,Y=0,at=null,tt=-1,lt=null,xt=new Ee,Rt=new Ee,Wt=null,et=new Vt(0),Mt=0,Dt=e.width,kt=e.height,_t=1,P=null,N=null,F=new Ee(0,0,Dt,kt),z=new Ee(0,0,Dt,kt),X=!1,U=new Si,q=new Ua,st=!1,ft=!1,pt=new ce,qt=new G,Bt=new Ee,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function ve(){return at===null?_t:1}let H=n;function ke(R,k){return e.getContext(R,k)}let de,Te,yt,Fe,Xt,jt,I,w,Z,ct,ot,vt,bt,it,rt,St,Nt,B,nt,ht,gt,wt,Ct;try{let R={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",re,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),H===null){let k="webgl2";if(H=ke(k,R),H===null)throw ke(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(R){throw e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),Yt("WebGLRenderer: "+R.message),R}function Zt(){de=new w0(H),de.init(),gt=new lx(H,de),Te=new m0(H,de,t,gt),yt=new ax(H,de),Te.reversedDepthBuffer&&u&&yt.buffers.depth.setReversed(!0),D=H.createFramebuffer(),O=H.createFramebuffer(),V=H.createFramebuffer(),Fe=new C0(H),Xt=new Xg,jt=new ox(H,de,yt,Xt,Te,gt,Fe),I=new T0(T),w=new Rf(H),wt=new f0(H,w),Z=new A0(H,w,Fe,wt),ct=new I0(H,Z,w,wt,Fe),B=new P0(H,Te,jt),rt=new g0(Xt),ot=new qg(T,I,de,Te,wt,rt),vt=new dx(T,Xt),bt=new Zg,it=new tx(de),Nt=new d0(T,I,yt,ct,d,o),St=new rx(T,ct,Te),Ct=new fx(H,Fe,Te,yt),nt=new p0(H,de,Fe),ht=new R0(H,de,Fe),Fe.programs=ot.programs,T.capabilities=Te,T.extensions=de,T.properties=Xt,T.renderLists=bt,T.shadowMap=St,T.state=yt,T.info=Fe}_!==Sn&&(A=new D0(_,e.width,e.height,l,s,r));let ut=new Cc(T,H);this.xr=ut,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=de.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=de.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(R){R===void 0||R===_t||(_t=R,this.setSize(Dt,kt,!1))},this.getSize=function(R){return R.set(Dt,kt)},this.setSize=function(R,k,j=!0){if(ut.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Dt=R,kt=k,e.width=Math.floor(R*_t),e.height=Math.floor(k*_t),j===!0&&(e.style.width=R+"px",e.style.height=k+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(Dt*_t,kt*_t).floor()},this.setDrawingBufferSize=function(R,k,j){Dt=R,kt=k,_t=j,e.width=Math.floor(R*j),e.height=Math.floor(k*j),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,R,k)},this.setEffects=function(R){if(_===Sn){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let k=0;k<R.length;k++)if(R[k].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(xt)},this.getViewport=function(R){return R.copy(F)},this.setViewport=function(R,k,j,J){R.isVector4?F.set(R.x,R.y,R.z,R.w):F.set(R,k,j,J),yt.viewport(xt.copy(F).multiplyScalar(ve()).round())},this.getScissor=function(R){return R.copy(z)},this.setScissor=function(R,k,j,J){R.isVector4?z.set(R.x,R.y,R.z,R.w):z.set(R,k,j,J),yt.scissor(Rt.copy(z).multiplyScalar(ve()).round())},this.getScissorTest=function(){return X},this.setScissorTest=function(R){yt.setScissorTest(X=R)},this.setOpaqueSort=function(R){P=R},this.setTransparentSort=function(R){N=R},this.getClearColor=function(R){return R.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,j=!0){let J=0;if(R){let K=!1;if(at!==null){let Et=at.texture.format;K=g.has(Et)}if(K){let Et=at.texture.type,Ut=m.has(Et),Tt=Nt.getClearColor(),Lt=Nt.getClearAlpha(),Gt=Tt.r,$t=Tt.g,xe=Tt.b;Ut?(b[0]=Gt,b[1]=$t,b[2]=xe,b[3]=Lt,H.clearBufferuiv(H.COLOR,0,b)):(M[0]=Gt,M[1]=$t,M[2]=xe,M[3]=Lt,H.clearBufferiv(H.COLOR,0,M))}else J|=H.COLOR_BUFFER_BIT}k&&(J|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(J|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&H.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),L=R},this.dispose=function(){e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),A!==null&&A.dispose(),Nt.dispose(),bt.dispose(),it.dispose(),jt.dispose(),Xt.dispose(),I.dispose(),ct.dispose(),Z.dispose(),wt.dispose(),Ct.dispose(),ot.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Bc),ut.removeEventListener("sessionend",Oc),Di.stop()};function re(R){R.preventDefault(),dc("WebGLRenderer: Context Lost."),C=!0}function zt(){dc("WebGLRenderer: Context Restored."),C=!1;let R=Fe.autoReset,k=St.enabled,j=St.autoUpdate,J=St.needsUpdate,K=St.type;Zt(),Fe.autoReset=R,St.enabled=k,St.autoUpdate=j,St.needsUpdate=J,St.type=K}function Pt(R){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ae(R){let k=R.target;k.removeEventListener("dispose",ae),He(k)}function He(R){Fn(R),Xt.remove(R)}function Fn(R){let k=Xt.get(R).programs;k!==void 0&&(k.forEach(function(j){ot.releaseProgram(j)}),(R.isShaderMaterial||R.isNodeMaterial)&&ot.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,j,J,K,Et){k===null&&(k=ie);let Ut=K.isMesh&&K.matrixWorld.determinantAffine()<0,Tt=rd(R,k,j,J,K);yt.setMaterial(J,Ut);let Lt=j.index,Gt=1;if(J.wireframe===!0){if(Lt=Z.getWireframeAttribute(j),Lt===void 0)return;Gt=2}let $t=j.drawRange,xe=j.attributes.position,Ot=$t.start*Gt,fe=($t.start+$t.count)*Gt;Et!==null&&(Ot=Math.max(Ot,Et.start*Gt),fe=Math.min(fe,(Et.start+Et.count)*Gt)),Lt!==null?(Ot=Math.max(Ot,0),fe=Math.min(fe,Lt.count)):xe!=null&&(Ot=Math.max(Ot,0),fe=Math.min(fe,xe.count));let Be=fe-Ot;if(Be<0||Be===1/0)return;wt.setup(K,J,Tt,j,Lt);let Re,we=nt;if(Lt!==null&&(Re=w.get(Lt),we=ht,we.setIndex(Re)),K.isMesh)J.wireframe===!0?(yt.setLineWidth(J.wireframeLinewidth*ve()),we.setMode(H.LINES)):we.setMode(H.TRIANGLES);else if(K.isLine){let nn=J.linewidth;nn===void 0&&(nn=1),yt.setLineWidth(nn*ve()),K.isLineSegments?we.setMode(H.LINES):K.isLineLoop?we.setMode(H.LINE_LOOP):we.setMode(H.LINE_STRIP)}else K.isPoints?we.setMode(H.POINTS):K.isSprite&&we.setMode(H.TRIANGLES);if(K.isBatchedMesh)if(de.get("WEBGL_multi_draw"))we.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let nn=K._multiDrawStarts,Ft=K._multiDrawCounts,hn=K._multiDrawCount,Se=Lt?w.get(Lt).bytesPerElement:1,Ni=Xt.get(J).currentProgram.getUniforms();for(let sn=0;sn<hn;sn++)Ni.setValue(H,"_gl_DrawID",sn),we.render(nn[sn]/Se,Ft[sn])}else if(K.isInstancedMesh)we.renderInstances(Ot,Be,K.count);else if(j.isInstancedBufferGeometry){let nn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ft=Math.min(j.instanceCount,nn);we.renderInstances(Ot,Be,Ft)}else we.render(Ot,Be)};function Fc(R,k,j,J){L!==null&&R.isNodeMaterial&&L.setObject(J,R),st===!0&&rt.setState(R,j,!1),R.transparent===!0&&R.side===ze&&R.forceSinglePass===!1?(R.side=je,R.needsUpdate=!0,Xs(R,k,J),R.side=Ci,R.needsUpdate=!0,Xs(R,k,J),R.side=ze):Xs(R,k,J)}this.compile=function(R,k,j=null){j===null&&(j=R),L!==null&&L.renderStart(R,k,j),E=it.get(j),E.init(k),y.push(E),j.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(E.pushLight(K),K.castShadow&&E.pushShadow(K))}),R!==j&&R.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(E.pushLight(K),K.castShadow&&E.pushShadow(K))}),E.setupLights(),L!==null&&L.updateLights(E.state.lightsArray),ft=this.localClippingEnabled,st=rt.init(this.clippingPlanes,ft),st===!0&&rt.setGlobalState(this.clippingPlanes,k),L!==null&&St.render(E.state.shadowsArray,j,k);let J=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Et=K.material;if(Et)if(Array.isArray(Et))for(let Ut=0;Ut<Et.length;Ut++){let Tt=Et[Ut];Fc(Tt,j,k,K),J.add(Tt)}else Fc(Et,j,k,K),J.add(Et)}),E=y.pop(),L!==null&&L.renderEnd(),J},this.compileAsync=function(R,k,j=null){let J=this.compile(R,k,j);return new Promise(K=>{function Et(){if(J.forEach(function(Ut){let Lt=Xt.get(Ut).currentProgram;(Lt===void 0||Lt.isReady())&&J.delete(Ut)}),J.size===0){K(R);return}setTimeout(Et,10)}de.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let tl=null;function id(R){tl&&tl(R)}function Bc(){Di.stop()}function Oc(){Di.start()}let Di=new zu;Di.setAnimationLoop(id),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(R){tl=R,ut.setAnimationLoop(R),R===null?Di.stop():Di.start()},ut.addEventListener("sessionstart",Bc),ut.addEventListener("sessionend",Oc),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(R,k);let j=ut.enabled===!0&&ut.isPresenting===!0,J=A!==null&&(at===null||j)&&A.begin(T,at);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(k),k=ut.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,k,at),E=it.get(R,y.length),E.init(k),E.state.textureUnits=jt.getTextureUnits(),y.push(E),pt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?q.setFromArrayCamera(k):U.setFromProjectionMatrix(pt,Ln,k.reversedDepth),ft=this.localClippingEnabled,st=rt.init(this.clippingPlanes,ft),v=bt.get(R,x.length),v.init(),x.push(v),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Ut=T.xr.getDepthSensingMesh();Ut!==null&&el(Ut,k,-1/0,T.sortObjects)}el(R,k,0,T.sortObjects),v.finish(),L!==null&&L.updateLights(E.state.lightsArray),T.sortObjects===!0&&v.sort(P,N),ge=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,ge&&Nt.addToRenderList(v,R),this.info.autoReset===!0&&this.info.reset(),st===!0&&rt.beginShadows();let K=E.state.shadowsArray;if(St.render(K,R,k),st===!0&&rt.endShadows(),(J&&A.hasRenderPass())===!1){let Ut=v.opaque,Tt=v.transmissive;if(E.setupLights(),k.isArrayCamera){let Lt=k.cameras;if(Tt.length>0)for(let Gt=0,$t=Lt.length;Gt<$t;Gt++){let xe=Lt[Gt];kc(Ut,Tt,R,xe)}ge&&Nt.render(R);for(let Gt=0,$t=Lt.length;Gt<$t;Gt++){let xe=Lt[Gt];zc(v,R,xe,xe.viewport)}}else Tt.length>0&&kc(Ut,Tt,R,k),ge&&Nt.render(R),zc(v,R,k)}at!==null&&Y===0&&(jt.updateMultisampleRenderTarget(at),jt.updateRenderTargetMipmap(at)),J&&A.end(T),R.isScene===!0&&R.onAfterRender(T,R,k),wt.resetDefaultState(),tt=-1,lt=null,y.pop(),y.length>0?(E=y[y.length-1],jt.setTextureUnits(E.state.textureUnits),st===!0&&rt.setGlobalState(T.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?v=x[x.length-1]:v=null,L!==null&&L.renderEnd()};function el(R,k,j,J){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)E.pushLight(R),R.castShadow&&E.pushShadow(R);else if(R.isSprite){let Ut=k.isArrayCamera?q:U;if(!R.frustumCulled||R.intersectsFrustum(Ut)){J&&Bt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(pt);let Tt=ct.update(R),Lt=R.material;Lt.visible&&v.push(R,Tt,Lt,j,Bt.z,null,k)}}else if(R.isMesh||R.isLine||R.isPoints){let Ut=k.isArrayCamera?q:U;if(!R.frustumCulled||R.intersectsFrustum(Ut)){let Tt=ct.update(R),Lt=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Bt.copy(R.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Bt.copy(Tt.boundingSphere.center)),Bt.applyMatrix4(R.matrixWorld).applyMatrix4(pt)),Array.isArray(Lt)){let Gt=Tt.groups;for(let $t=0,xe=Gt.length;$t<xe;$t++){let Ot=Gt[$t],fe=Lt[Ot.materialIndex];fe&&fe.visible&&v.push(R,Tt,fe,j,Bt.z,Ot,k)}}else Lt.visible&&v.push(R,Tt,Lt,j,Bt.z,null,k)}}}let Et=R.children;for(let Ut=0,Tt=Et.length;Ut<Tt;Ut++)el(Et[Ut],k,j,J)}function zc(R,k,j,J){let{opaque:K,transmissive:Et,transparent:Ut}=R;E.setupLightsView(j),st===!0&&rt.setGlobalState(T.clippingPlanes,j),J&&yt.viewport(xt.copy(J)),K.length>0&&Vr(K,k,j),Et.length>0&&Vr(Et,k,j),Ut.length>0&&Vr(Ut,k,j),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function kc(R,k,j,J){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[J.id]===void 0){let Ot=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[J.id]=new xn(1,1,{generateMipmaps:!0,type:Ot?Cn:Sn,minFilter:ts,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let Et=E.state.transmissionRenderTarget[J.id],Ut=J.viewport||xt;Et.setSize(Ut.z*T.transmissionResolutionScale,Ut.w*T.transmissionResolutionScale);let Tt=T.getRenderTarget(),Lt=T.getActiveCubeFace(),Gt=T.getActiveMipmapLevel();T.setRenderTarget(Et),T.getClearColor(et),Mt=T.getClearAlpha(),Mt<1&&T.setClearColor(16777215,.5),T.clear(),ge&&Nt.render(j);let $t=T.toneMapping;T.toneMapping=ei;let xe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),E.setupLightsView(J),st===!0&&rt.setGlobalState(T.clippingPlanes,J),Vr(R,j,J),jt.updateMultisampleRenderTarget(Et),jt.updateRenderTargetMipmap(Et),de.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let fe=0,Be=k.length;fe<Be;fe++){let Re=k[fe],{object:we,geometry:nn,material:Ft,group:hn}=Re;if(Ft.side===ze&&we.layers.test(J.layers)){let Se=Ft.side;Ft.side=je,Ft.needsUpdate=!0,Hc(we,j,J,nn,Ft,hn),Ft.side=Se,Ft.needsUpdate=!0,Ot=!0}}Ot===!0&&(jt.updateMultisampleRenderTarget(Et),jt.updateRenderTargetMipmap(Et))}T.setRenderTarget(Tt,Lt,Gt),T.setClearColor(et,Mt),xe!==void 0&&(J.viewport=xe),T.toneMapping=$t}function Vr(R,k,j){let J=k.isScene===!0?k.overrideMaterial:null;for(let K=0,Et=R.length;K<Et;K++){let Ut=R[K],{object:Tt,geometry:Lt,group:Gt}=Ut,$t=Ut.material;$t.allowOverride===!0&&J!==null&&($t=J),Tt.layers.test(j.layers)&&Hc(Tt,k,j,Lt,$t,Gt)}}function Hc(R,k,j,J,K,Et){L!==null&&K.isNodeMaterial&&L.setObject(R,K),R.onBeforeRender(T,k,j,J,K,Et),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(T,k,j,J,R,Et),K.transparent===!0&&K.side===ze&&K.forceSinglePass===!1?(K.side=je,K.needsUpdate=!0,T.renderBufferDirect(j,k,J,K,R,Et),K.side=Ci,K.needsUpdate=!0,T.renderBufferDirect(j,k,J,K,R,Et),K.side=ze):T.renderBufferDirect(j,k,J,K,R,Et),R.onAfterRender(T,k,j,J,K,Et)}function Gc(R){let k=0;for(let j of R)j.texture!==null&&k++;return k}function Xs(R,k,j){k.isScene!==!0&&(k=ie);let J=Xt.get(R),K=E.state.lights,Et=E.state.shadowsArray,Ut=K.state.version,Tt=ot.getParameters(R,K.state,Et,k,j,E.state.lightProbeGridArray),Lt=ot.getProgramCacheKey(Tt),Gt=J.programs;J.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?k.environment:null,J.fog=k.fog;let $t=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;J.envMap=I.get(R.envMap||J.environment,$t),J.envMapRotation=J.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,Gt===void 0&&(R.addEventListener("dispose",ae),Gt=new Map,J.programs=Gt,J.programVariants=new Map);let xe=Gt.get(Lt);if(xe!==void 0){if(J.currentProgram===xe&&J.lightsStateVersion===Ut)return Wc(R,Tt),xe}else Tt.uniforms=ot.getUniforms(R),L!==null&&R.isNodeMaterial&&L.build(R,j,Tt),R.onBeforeCompile(Tt,T),xe=ot.acquireProgram(Tt,Lt),Gt.set(Lt,xe),J.uniforms=Tt.uniforms;let Ot=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ot.clippingPlanes=rt.uniform),Wc(R,Tt),J.needsLights=od(R),J.lightsStateVersion=Ut,J.needsLights&&(Ot.ambientLightColor.value=K.state.ambient,Ot.sunLights.value=K.state.sun,Ot.sunLightShadows.value=K.state.sunShadow,Ot.directionalLights.value=K.state.directional,Ot.directionalLightShadows.value=K.state.directionalShadow,Ot.spotLights.value=K.state.spot,Ot.spotLightShadows.value=K.state.spotShadow,Ot.rectAreaLights.value=K.state.rectArea,Ot.ltc_1.value=K.state.rectAreaLTC1,Ot.ltc_2.value=K.state.rectAreaLTC2,Ot.pointLights.value=K.state.point,Ot.pointLightShadows.value=K.state.pointShadow,Ot.hemisphereLights.value=K.state.hemi,Ot.sunShadowMatrix.value=K.state.sunShadowMatrix,Ot.sunShadowCascade.value=K.state.sunShadowCascade,Ot.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ot.spotLightMatrix.value=K.state.spotLightMatrix,Ot.spotLightMap.value=K.state.spotLightMap,Ot.pointShadowMatrix.value=K.state.pointShadowMatrix),J.numLightProbeGrids=Gc(E.state.lightProbeGridArray),J.currentProgram=xe,J.uniformsList=null,xe}function sd(R,k,j,J,K){let Et=Xt.get(R),Ut=Et.currentProgram.id+","+J+","+K,Tt=Et.programVariants.get(Ut);return Tt===void 0?(Tt=Xs(R,k,j),Et.programVariants.set(Ut,Tt)):(Et.currentProgram=Tt,Et.uniformsList=null,Et.outputColorSpace=J,Et.toneMapping=K),Tt}function Vc(R){if(R.uniformsList===null){let k=R.currentProgram.getUniforms();R.uniformsList=ks.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function Wc(R,k){let j=Xt.get(R);j.outputColorSpace=k.outputColorSpace,j.batching=k.batching,j.batchingColor=k.batchingColor,j.instancing=k.instancing,j.instancingColor=k.instancingColor,j.instancingMorph=k.instancingMorph,j.skinning=k.skinning,j.morphTargets=k.morphTargets,j.morphNormals=k.morphNormals,j.morphColors=k.morphColors,j.morphTargetsCount=k.morphTargetsCount,j.numClippingPlanes=k.numClippingPlanes,j.numIntersection=k.numClipIntersection,j.vertexAlphas=k.vertexAlphas,j.vertexTangents=k.vertexTangents,j.toneMapping=k.toneMapping}function rd(R,k,j,J,K){k.isScene!==!0&&(k=ie),jt.resetTextureUnits();let Et=k.fog,Ut=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?k.environment:null,Tt=at===null?T.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:_e.workingColorSpace,Lt=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Gt=I.get(J.envMap||Ut,Lt),$t=J.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,xe=!!j.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ot=!!j.morphAttributes.position,fe=!!j.morphAttributes.normal,Be=!!j.morphAttributes.color,Re=ei;J.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Re=T.toneMapping);let we=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,nn=we!==void 0?we.length:0,Ft=Xt.get(J),hn=E.state.lights;if(st===!0&&(ft===!0||R!==lt)){let Ie=R===lt&&J.id===tt;rt.setState(J,R,Ie)}let Se=!1,Ni=!1;J.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==hn.state.version||K.isBatchedMesh&&Ft.batching===!1||!K.isBatchedMesh&&Ft.batching===!0||K.isBatchedMesh&&Ft.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ft.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ft.instancing===!1||!K.isInstancedMesh&&Ft.instancing===!0||K.isSkinnedMesh&&Ft.skinning===!1||!K.isSkinnedMesh&&Ft.skinning===!0||K.isInstancedMesh&&Ft.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ft.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ft.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ft.instancingMorph===!1&&K.morphTexture!==null||Ft.envMap!==Gt||J.fog===!0&&Ft.fog!==Et||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==rt.numPlanes||Ft.numIntersection!==rt.numIntersection)||Ft.vertexAlphas!==$t||Ft.vertexTangents!==xe||Ft.morphTargets!==Ot||Ft.morphNormals!==fe||Ft.morphColors!==Be||Ft.morphTargetsCount!==nn||Ft.numLightProbeGrids!==Gc(E.state.lightProbeGridArray)?Se=!0:(Ft.outputColorSpace!==Tt||Ft.toneMapping!==Re)&&(Ni=!0):(Se=!0,Ft.__version=J.version);let sn=Ft.currentProgram;(Se===!0||Ni===!0)&&(sn=Ni===!0?sd(J,k,K,Tt,Re):Xs(J,k,K),L&&J.isNodeMaterial&&L.onUpdateProgram(J,sn,Ft));let Wr=!1,xi=!1,Ui=!1,ye=sn.getUniforms(),Je=Ft.uniforms;if(yt.useProgram(sn.program)&&(Wr=!0,xi=!0,Ui=!0),J.id!==tt&&(tt=J.id,xi=!0),Wr||lt!==R){yt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ye.setValue(H,"projectionMatrix",R.projectionMatrix),ye.setValue(H,"viewMatrix",R.matrixWorldInverse);let We=ye.map.cameraPosition;We!==void 0&&We.setValue(H,qt.setFromMatrixPosition(R.matrixWorld)),Te.logarithmicDepthBuffer&&ye.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ye.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),lt!==R&&(lt=R,xi=!0,Ui=!0)}if(Ft.needsLights&&(hn.state.sunShadowMap.length>0&&ye.setValue(H,"sunShadowMap",hn.state.sunShadowMap,jt),hn.state.directionalShadowMap.length>0&&ye.setValue(H,"directionalShadowMap",hn.state.directionalShadowMap,jt),hn.state.spotShadowMap.length>0&&ye.setValue(H,"spotShadowMap",hn.state.spotShadowMap,jt),hn.state.pointShadowMap.length>0&&ye.setValue(H,"pointShadowMap",hn.state.pointShadowMap,jt)),K.isSkinnedMesh){ye.setOptional(H,K,"bindMatrix"),ye.setOptional(H,K,"bindMatrixInverse");let Ie=K.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),ye.setValue(H,"boneTexture",Ie.boneTexture,jt))}K.isBatchedMesh&&(ye.setOptional(H,K,"batchingTexture"),ye.setValue(H,"batchingTexture",K._matricesTexture,jt),ye.setOptional(H,K,"batchingIdTexture"),ye.setValue(H,"batchingIdTexture",K._indirectTexture,jt),ye.setOptional(H,K,"batchingColorTexture"),K._colorsTexture!==null&&ye.setValue(H,"batchingColorTexture",K._colorsTexture,jt));let Bn=j.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&B.update(K,j,sn),(xi||Ft.receiveShadow!==K.receiveShadow)&&(Ft.receiveShadow=K.receiveShadow,ye.setValue(H,"receiveShadow",K.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&k.environment!==null&&(Je.envMapIntensity.value=k.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=mx()),xi){if(ye.setValue(H,"toneMappingExposure",T.toneMappingExposure),Ft.needsLights&&ad(Je,Ui),Et&&J.fog===!0&&vt.refreshFogUniforms(Je,Et),vt.refreshMaterialUniforms(Je,J,_t,kt,E.state.transmissionRenderTarget[R.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let Ie=S,We=0;for(let Zn of E.state.lightProbeGridArray)Zn.texture!==null&&(Ie.textures[We]=Zn.texture,Ie.min[We]=Zn.boundingBox.min,Ie.max[We]=Zn.boundingBox.max,Ie.resolution[We]=Zn.resolution,Ie.intensity[We]=Zn.intensity,We++);for(let Zn in Ie)Ie[Zn].length=We;Je.probesSH.value=Ie.textures,Je.probesMin.value=Ie.min,Je.probesMax.value=Ie.max,Je.probesResolution.value=Ie.resolution,Je.probesIntensity.value=Ie.intensity}ks.upload(H,Vc(Ft),Je,jt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ks.upload(H,Vc(Ft),Je,jt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ye.setValue(H,"center",K.center),ye.setValue(H,"modelViewMatrix",K.modelViewMatrix),ye.setValue(H,"normalMatrix",K.normalMatrix),ye.setValue(H,"modelMatrix",K.matrixWorld),J.uniformsGroups!==void 0){let Ie=J.uniformsGroups;for(let We=0,Zn=Ie.length;We<Zn;We++){let Xc=Ie[We];Ct.update(Xc,sn),Ct.bind(Xc,sn)}}return sn}function ad(R,k){R.ambientLightColor.needsUpdate=k,R.sunLights.needsUpdate=k,R.sunLightShadows.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function od(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(R,k,j){let J=Xt.get(R);J.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Xt.get(R.texture).__webglTexture=k,Xt.get(R.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:j,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){let j=Xt.get(R);j.__webglFramebuffer=k,j.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(R,k=0,j=0){at=R,$=k,Y=j;let J=null,K=!1,Et=!1;if(R){let Tt=Xt.get(R);if(Tt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(H.FRAMEBUFFER,Tt.__webglFramebuffer),xt.copy(R.viewport),Rt.copy(R.scissor),Wt=R.scissorTest,yt.viewport(xt),yt.scissor(Rt),yt.setScissorTest(Wt),tt=-1;return}else if(Tt.__webglFramebuffer===void 0)jt.setupRenderTarget(R);else if(Tt.__hasExternalTextures)jt.rebindTextures(R,Xt.get(R.texture).__webglTexture,Xt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let $t=R.depthTexture;if(Tt.__boundDepthTexture!==$t){if($t!==null&&Xt.has($t)&&(R.width!==$t.image.width||R.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(R)}}let Lt=R.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Et=!0);let Gt=Xt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Gt[k])?J=Gt[k][j]:J=Gt[k],K=!0):R.samples>0&&jt.useMultisampledRTT(R)===!1?J=Xt.get(R).__webglMultisampledFramebuffer:Array.isArray(Gt)?J=Gt[j]:J=Gt,xt.copy(R.viewport),Rt.copy(R.scissor),Wt=R.scissorTest}else xt.copy(F).multiplyScalar(_t).round(),Rt.copy(z).multiplyScalar(_t).round(),Wt=X;if(j!==0&&(J=D),yt.bindFramebuffer(H.FRAMEBUFFER,J)&&yt.drawBuffers(R,J),yt.viewport(xt),yt.scissor(Rt),yt.setScissorTest(Wt),K){let Tt=Xt.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+k,Tt.__webglTexture,j)}else if(Et){let Tt=k;for(let Lt=0;Lt<R.textures.length;Lt++){let Gt=Xt.get(R.textures[Lt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Lt,Gt.__webglTexture,j,Tt)}}else if(R!==null&&j!==0){let Tt=Xt.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Tt.__webglTexture,j)}tt=-1};function qc(R){let k=Xt.get(R);return(k.__readFormat!==R.format||k.__readType!==R.type)&&(k.__readFormat=R.format,k.__readType=R.type,k.__formatReadable=Te.textureFormatReadable(R.format),k.__typeReadable=Te.textureTypeReadable(R.type)),k}this.readRenderTargetPixels=function(R,k,j,J,K,Et,Ut,Tt=0){if(!(R&&R.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Xt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ut!==void 0&&(Lt=Lt[Ut]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let Gt=yt.getBoundFramebuffer(H.READ_FRAMEBUFFER);yt.bindFramebuffer(H.READ_FRAMEBUFFER,Lt);try{let $t=R.textures[Tt],xe=$t.format,Ot=$t.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Tt);let fe=qc($t);if(fe.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-J&&j>=0&&j<=R.height-K&&H.readPixels(k,j,J,K,gt.convert(xe),gt.convert(Ot),Et)}finally{yt.bindFramebuffer(H.READ_FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(R,k,j,J,K,Et,Ut,Tt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Xt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ut!==void 0&&(Lt=Lt[Ut]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(k>=0&&k<=R.width-J&&j>=0&&j<=R.height-K){let Gt=yt.getBoundFramebuffer(H.READ_FRAMEBUFFER);yt.bindFramebuffer(H.READ_FRAMEBUFFER,Lt);let $t=R.textures[Tt],xe=$t.format,Ot=$t.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Tt);let fe=qc($t);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Be),H.bufferData(H.PIXEL_PACK_BUFFER,Et.byteLength,H.STREAM_READ),H.readPixels(k,j,J,K,gt.convert(xe),gt.convert(Ot),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),yt.bindFramebuffer(H.READ_FRAMEBUFFER,Gt);let Re=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await lu(H,Re,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Be),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Et),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Be),H.deleteSync(Re),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,j=0){let J=Math.pow(2,-j),K=Math.floor(R.image.width*J),Et=Math.floor(R.image.height*J),Ut=k!==null?k.x:0,Tt=k!==null?k.y:0;jt.setTexture2D(R,0),yt.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,j,0,0,Ut,Tt,K,Et),yt.unbindTexture()},this.copyTextureToTexture=function(R,k,j=null,J=null,K=0,Et=0){let Ut,Tt,Lt,Gt,$t,xe,Ot,fe,Be,Re=R.isCompressedTexture?R.mipmaps[Et]:R.image;if(j!==null)Ut=j.max.x-j.min.x,Tt=j.max.y-j.min.y,Lt=j.isBox3?j.max.z-j.min.z:1,Gt=j.min.x,$t=j.min.y,xe=j.isBox3?j.min.z:0;else{let ye=Math.pow(2,-K);Ut=Math.floor(R.width*ye),Tt=Math.floor(R.height*ye),R.isDataArrayTexture?Lt=Re.depth:R.isData3DTexture?Lt=Math.floor(Re.depth*ye):Lt=1,Gt=0,$t=0,xe=0}J!==null?(Ot=J.x,fe=J.y,Be=J.z):(Ot=0,fe=0,Be=0);let we=gt.convert(k.format),nn=gt.convert(k.type),Ft;k.isData3DTexture?(jt.setTexture3D(k,0),Ft=H.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(jt.setTexture2DArray(k,0),Ft=H.TEXTURE_2D_ARRAY):(jt.setTexture2D(k,0),Ft=H.TEXTURE_2D),yt.activeTexture(H.TEXTURE0),yt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,k.flipY),yt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),yt.pixelStorei(H.UNPACK_ALIGNMENT,k.unpackAlignment);let hn=yt.getParameter(H.UNPACK_ROW_LENGTH),Se=yt.getParameter(H.UNPACK_IMAGE_HEIGHT),Ni=yt.getParameter(H.UNPACK_SKIP_PIXELS),sn=yt.getParameter(H.UNPACK_SKIP_ROWS),Wr=yt.getParameter(H.UNPACK_SKIP_IMAGES);yt.pixelStorei(H.UNPACK_ROW_LENGTH,Re.width),yt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Re.height),yt.pixelStorei(H.UNPACK_SKIP_PIXELS,Gt),yt.pixelStorei(H.UNPACK_SKIP_ROWS,$t),yt.pixelStorei(H.UNPACK_SKIP_IMAGES,xe);let xi=R.isDataArrayTexture||R.isData3DTexture,Ui=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){let ye=Xt.get(R),Je=Xt.get(k),Bn=Xt.get(ye.__renderTarget),Ie=Xt.get(Je.__renderTarget);yt.bindFramebuffer(H.READ_FRAMEBUFFER,Bn.__webglFramebuffer),yt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let We=0;We<Lt;We++)xi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xt.get(R).__webglTexture,K,xe+We),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xt.get(k).__webglTexture,Et,Be+We)),H.blitFramebuffer(Gt,$t,Gt+Ut,$t+Tt,Ot,fe,Ot+Ut,fe+Tt,H.DEPTH_BUFFER_BIT,H.NEAREST);yt.bindFramebuffer(H.READ_FRAMEBUFFER,null),yt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||Xt.has(R)){let ye=Xt.get(R),Je=Xt.get(k);yt.bindFramebuffer(H.READ_FRAMEBUFFER,O),yt.bindFramebuffer(H.DRAW_FRAMEBUFFER,V);for(let Bn=0;Bn<Lt;Bn++)xi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ye.__webglTexture,K,xe+Bn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ye.__webglTexture,K),Ui?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Je.__webglTexture,Et,Be+Bn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Je.__webglTexture,Et),K!==0?H.blitFramebuffer(Gt,$t,Gt+Ut,$t+Tt,Ot,fe,Ot+Ut,fe+Tt,H.COLOR_BUFFER_BIT,H.NEAREST):Ui?H.copyTexSubImage3D(Ft,Et,Ot,fe,Be+Bn,Gt,$t,Ut,Tt):H.copyTexSubImage2D(Ft,Et,Ot,fe,Gt,$t,Ut,Tt);yt.bindFramebuffer(H.READ_FRAMEBUFFER,null),yt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ui?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(Ft,Et,Ot,fe,Be,Ut,Tt,Lt,we,nn,Re.data):k.isCompressedArrayTexture?H.compressedTexSubImage3D(Ft,Et,Ot,fe,Be,Re.width,Re.height,Lt,we,Re.data):H.texSubImage3D(Ft,Et,Ot,fe,Be,Ut,Tt,Lt,we,nn,Re):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Et,Ot,fe,Ut,Tt,we,nn,Re.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Et,Ot,fe,Re.width,Re.height,we,Re.data):H.texSubImage2D(H.TEXTURE_2D,Et,Ot,fe,Ut,Tt,we,nn,Re);yt.pixelStorei(H.UNPACK_ROW_LENGTH,hn),yt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Se),yt.pixelStorei(H.UNPACK_SKIP_PIXELS,Ni),yt.pixelStorei(H.UNPACK_SKIP_ROWS,sn),yt.pixelStorei(H.UNPACK_SKIP_IMAGES,Wr),Et===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&H.generateMipmap(Ft),yt.unbindTexture()},this.initRenderTarget=function(R){Xt.get(R).__webglFramebuffer===void 0&&jt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?jt.setTextureCube(R,0):R.isData3DTexture?jt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?jt.setTexture2DArray(R,0):jt.setTexture2D(R,0),yt.unbindTexture()},this.resetState=function(){$=0,Y=0,at=null,yt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var Hr=new G;function Nn(i,t,e,n,s,r){let a=2*Math.PI*s/4,l=Math.max(r-2*s,0),o=Math.PI/4;Hr.copy(t),Hr[n]=0,Hr.normalize();let c=.5*a/(a+l),h=1-Hr.angleTo(i)/o;return Math.sign(Hr[e])===1?h*c:l/(a+l)+c+c*(1-h)}var Yn=class i extends on{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let o=new G,c=new G,h=new G(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,d=f.length/6,_=new G,g=.5/a;for(let m=0,b=0;m<f.length;m+=3,b+=2)switch(o.fromArray(f,m),c.copy(o),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[m+0]=h.x*Math.sign(o.x)+c.x*r,f[m+1]=h.y*Math.sign(o.y)+c.y*r,f[m+2]=h.z*Math.sign(o.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/d)){case 0:_.set(1,0,0),p[b+0]=Nn(_,c,"z","y",r,n),p[b+1]=1-Nn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),p[b+0]=1-Nn(_,c,"z","y",r,n),p[b+1]=1-Nn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),p[b+0]=1-Nn(_,c,"x","z",r,t),p[b+1]=Nn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),p[b+0]=1-Nn(_,c,"x","z",r,t),p[b+1]=1-Nn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),p[b+0]=1-Nn(_,c,"x","y",r,t),p[b+1]=1-Nn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),p[b+0]=Nn(_,c,"x","y",r,t),p[b+1]=1-Nn(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Ws(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,o=new Ae;o.morphTargetsRelative=l;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let d=0;d<p.count;++d)f.push(p.getX(d)+h);h+=i[u].attributes.position.count}o.setIndex(f)}for(let h in r){let f=$u(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;o.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let _=0;_<a[h].length;++_)p.push(a[h][_][u]);let d=$u(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;o.morphAttributes[h].push(d)}}}return o}function $u(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?tn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),l=new fn(a,e,n),o=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=o/e;for(let u=0,p=h.count;u<p;u++)for(let d=0;d<e;d++){let _=h.getComponent(u,d);l.setComponent(u+f,d,_)}}else a.set(h.array,o);o+=h.count*e}return s!==void 0&&(l.gpuType=s),l}var xx=new Float64Array(1),z1=new Int32Array(xx.buffer);var Q=(i,t,e)=>new G(i,t,e),At=Math.PI,ue=At*2,ne=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),is=i=>(i=ne(i),i*i*i*(i*(i*6-15)+10)),Pe=(i,t,e)=>i+(t-i)*e,Ko=7,De=()=>(Ko=Ko*16807%2147483647,(Ko-1)/2147483646),pe=(i,t)=>i+(t-i)*De(),mt=i=>{let t=Math.sin(i*127.1+3.7)*43758.5453;return t-Math.floor(t)};function me(i,t=0){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),l=r*r*(3-2*r),o=(c,h)=>mt(c+h*57.3);return Pe(Pe(o(e,n),o(e+1,n),a),Pe(o(e,n+1),o(e+1,n+1),a),l)}var en=(i,t)=>me(i,t)*.53+me(i*2.1+9,t*2.1)*.27+me(i*4.3,t*4.3+5)*.14+me(i*9,t*9)*.06,Li=i=>me(i.x*1+i.z*.7+11,i.y+i.z*.6+5)+me(i.z*1.1-i.x*.4+31,i.y*.9+17)-1,Un={uSaat:{value:0},uTaps:{value:new dt(10,20)},uKopf:{value:[Q(0,0,0),Q(0,0,0),Q(0,0,0)]},uKopfF:{value:["#4F7A2C","#B5764F","#A8503F"].map(i=>new Vt(i))},uStrom:{value:1},uHimmel:{value:1},uBirne:{value:Q(-3,6,7)}},_x=`uniform float uSaat,uStrom,uHimmel,uStaub,uDraussen; uniform vec2 uTaps; uniform vec3 uKopf[3],uKopfF[3],uBirne,uDurch;
float rh(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float rn(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(rh(i),rh(i+vec3(1,0,0)),f.x),mix(rh(i+vec3(0,1,0)),rh(i+vec3(1,1,0)),f.x),f.y),mix(mix(rh(i+vec3(0,0,1)),rh(i+vec3(1,0,1)),f.x),mix(rh(i+vec3(0,1,1)),rh(i+vec3(1,1,1)),f.x),f.y),f.z); }
`,yx=`#include <shadowmap_pars_fragment>
#ifdef USE_SHADOWMAP
float weichSchatten(sampler2D m,vec2 g,float st,float bias,float rad,vec4 c){ c.xyz/=c.w; c.z+=bias; if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z>1.) return 1.; float zr=80./(20.-c.z*16.),a0=fract(52.9829189*fract(dot(gl_FragCoord.xy+5.588238*uSaat,vec2(.06711056,.00583715))))*6.283,zb=0.,n=0.; for(int i=0;i<16;i++){ if(float(i)>=uTaps.x) break; float r=sqrt((float(i)+.5)/uTaps.x),a=a0+float(i)*2.39996; float d=texture2D(m,c.xy+vec2(cos(a),sin(a))*r*.016).r; if(d<c.z){ zb+=80./(20.-d*16.); n+=1.; } } if(n<.5) return 1.; zb/=n; float w=clamp(.42*(zr-zb)/zb/(1.25*zr),.0009,.022),s=0.; for(int i=0;i<24;i++){ if(float(i)>=uTaps.y) break; float r=sqrt((float(i)+.5)/uTaps.y),a=a0+float(i)*2.39996; s+=step(c.z-w*.06,texture2D(m,c.xy+vec2(cos(a),sin(a))*r*w).r); } return mix(1.,s/uTaps.y,st); }
#define getShadow weichSchatten
#endif`;function vx(i,{durch:t=null,staub:e=0,draussen:n=0}={}){if(!i.isMeshStandardMaterial||i.userData.raum)return i;i.userData.raum=!0;let s=i.onBeforeCompile,r=i.customProgramCacheKey===Vn.prototype.customProgramCacheKey?"":i.customProgramCacheKey(),a={uDurch:{value:new Vt(t||"#000")},uStaub:{value:e},uDraussen:{value:n}};return i.onBeforeCompile=(l,o)=>{s.call(i,l,o),Object.assign(l.uniforms,Un,a),l.fragmentShader=_x+l.fragmentShader.replace("#include <shadowmap_pars_fragment>",yx).replace("#include <lights_physical_fragment>",`vec3 nW=normalize((vec4(normal,0.)*viewMatrix).xyz),pW=cameraPosition+(vec4(-vViewPosition,0.)*viewMatrix).xyz;
      if(uStaub>0.){ float st=uStaub*smoothstep(.45,.95,nW.y)*(.25+.75*rn(pW*vec3(3.,3.,5.)))*(.8+.4*rn(pW*31.)); if(pW.z>.5) for(int i=0;i<3;i++) st*=1.-.9*exp(-(pW.x-uKopf[i].x)*(pW.x-uKopf[i].x)/.64); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.33,.29),st); roughnessFactor=mix(roughnessFactor,1.,st); }
      #include <lights_physical_fragment>`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      { vec3 gi=vec3(0.),vW=normalize(cameraPosition-pW),wL=normalize(vec3(6.8,7.2,-3.6)-pW),kL=normalize(uBirne-pW); float drin=smoothstep(-1.4,-.9,pW.z);
        gi+=vec3(.95,.46,.17)*uStrom*smoothstep(-.02,.05,pW.y)*exp(-max(0.,pW.y)/.62)*drin*(.5-.5*nW.y)*.62;
        for(int i=0;i<3;i++){ vec3 q=uKopf[i]-pW; float d=length(q); gi+=uKopfF[i]*uStrom*max(0.,dot(nW,q/d)*.75+.25)*smoothstep(.66,.84,d)*.42/(d*d)*drin; }
        gi+=vec3(.16,.27,.46)*uHimmel*.34*max(0.,dot(nW,vec3(.72,.42,-.55))*.7+.3)*drin;
        if(uDraussen>0.) gi+=uDraussen*(vec3(.55,.68,.85)*(.55+.45*nW.y)*.75+vec3(1.3,1.12,.85)*max(0.,dot(nW,normalize(vec3(.55,.7,.6))))*1.15);
        if(uDurch.r+uDurch.g>0.){ float s=pow(max(0.,dot(vW,-normalize(wL+nW*.4))),2.)*1.1+pow(1.-abs(dot(nW,vW)),2.5)*(.35+.65*max(0.,.3-dot(wL,vW))); gi+=uDurch*(vec3(.62,.82,1.)*uHimmel*s*.7*(1.-uDraussen)+vec3(1.,.7,.42)*uStrom*(max(0.,(dot(nW,kL)+.5)/1.5)-max(0.,dot(nW,kL)))*.4+vec3(1.,.9,.7)*uDraussen*pow(1.-abs(dot(nW,vW)),2.)*1.3); }
        if(pW.z>1.&&pW.y<-.02) reflectedLight.directDiffuse*=1.-.9*smoothstep(.15,.6,nW.x); // die Tuer steht sich selbst im Fensterlicht
        reflectedLight.indirectDiffuse+=gi*diffuseColor.rgb*(1.-metalnessFactor); }`)},i.customProgramCacheKey=()=>"raum"+r,i}function Mx(){let i=new Gi,t=(e,n,s,r,a,l,o)=>{let c=new Ve(new Qe(s,r),new Wn({color:new Vt(e).multiplyScalar(n),side:ze}));c.position.set(a,l,o),c.lookAt(0,0,0),i.add(c)};return i.add(new Ve(new Qt(20,24,16),new Wn({color:"#17120F",side:je}))),t("#FFC98C",26,1.8,1.8,-4.5,5,5),t("#A9CDEB",11,3.4,1.8,6,4.5,-5),t("#B4652C",.9,5,9,-8,1,2),t("#B4652C",.7,5,9,8,1,2),t("#8A5A33",.8,12,5,0,-5,1),i}var $e=class{constructor(t=0,e=170,n=15){this.x=this.z=t,this.v=0,this.k=e,this.d=n}schritt(t){this.v+=((this.z-this.x)*this.k-this.v*this.d)*t,this.x+=this.v*t}};function vn(i,t,e){let n=document.createElement("canvas");return n.width=i,n.height=t,e&&e(n.getContext("2d"),i,t),n}function Me(i,t=!0,e=1,n=1){let s=new pr(i);return t&&(s.colorSpace=un),s.wrapS=s.wrapT=Ms,s.repeat.set(e,n),s.anisotropy=8,s}var Pn=(i,t,e)=>vn(i,t,n=>{let s=n.createImageData(i,t);for(let r=0,a=0;r<t;r++)for(let l=0;l<i;l++,a+=4){let o=e(l/i,r/t,l,r);typeof o=="number"?s.data[a]=s.data[a+1]=s.data[a+2]=o*255:(s.data[a]=o[0],s.data[a+1]=o[1],s.data[a+2]=o[2]),s.data[a+3]=255}n.putImageData(s,0,0)}),cn=i=>[parseInt(i.slice(1,3),16),parseInt(i.slice(3,5),16),parseInt(i.slice(5,7),16)],ss=(i,t,e)=>[Pe(i[0],t[0],e),Pe(i[1],t[1],e),Pe(i[2],t[2],e)];function Sx(i,t=14){let n=896/t,s=n*.82,r=Math.round(896/s),a=vn(896,896),l=vn(896,896),o=a.getContext("2d"),c=l.getContext("2d"),h=cn(i);o.fillStyle="#141414",o.fillRect(0,0,896,896),c.fillStyle=`rgb(${h.map(f=>f*.28)})`,c.fillRect(0,0,896,896);for(let f=-1;f<=r;f++)for(let u=0;u<t;u++)for(let p of[-1,1]){let d=(u+.5)*n+(mt(u+f*31)-.5)*n*.07,_=(f+.5)*896/r,g=.84+mt(u*7+f*13+p)*.24;for(let m of[o,c]){m.save(),m.translate(d+p*n*.235,_),m.rotate(p*.42+(mt(u+f*9)-.5)*.06);let b=s*.98,M=n*.255,S=m.createRadialGradient(-M*.2,0,0,0,0,b*.78);m===o?(S.addColorStop(0,"#fff"),S.addColorStop(.55,"#b8b8b8"),S.addColorStop(1,"#3a3a3a")):(S.addColorStop(0,`rgb(${h.map(v=>Math.min(255,v*g*1.08))})`),S.addColorStop(1,`rgb(${h.map(v=>v*g*.62)})`)),m.fillStyle=S,m.beginPath(),m.ellipse(0,0,M,b*.72,0,0,ue),m.fill(),m.lineWidth=1.3;for(let v=0;v<5;v++)m.strokeStyle=m===o?`rgba(0,0,0,${.12+mt(v+u)*.16})`:`rgba(${v%2?"255,255,255":"0,0,0"},.09)`,m.beginPath(),m.moveTo(-M*.9,-b*.5+v*b*.24),m.quadraticCurveTo(0,-b*.42+v*b*.24,M*.9,-b*.66+v*b*.26),m.stroke();m.restore()}}return[l,a]}var bx=()=>vn(1024,1024,(i,t)=>{i.fillStyle="#C9803A",i.fillRect(0,0,t,t);let e=(s,r,a,l)=>{for(let o of[-t,0,t])for(let c of[-t,0,t]){i.save(),i.translate(s+o,r+c),i.rotate(l);let h=[["#6B3A1E",1.16],["#E9D9B4",1],["#B4532A",.66]];for(let[f,u]of h){i.fillStyle=f;for(let p=0;p<8;p++)i.rotate(ue/8),i.beginPath(),i.ellipse(0,-a*.56*u,a*.27*u,a*.47*u,0,0,ue),i.fill()}i.fillStyle="#D9A441",i.beginPath(),i.arc(0,0,a*.25,0,ue),i.fill(),i.restore()}};e(210,230,190,.1),e(720,160,150,.5),e(520,560,205,.3),e(910,640,165,.9),e(150,760,160,.2),e(660,930,130,.7);let n=i.getImageData(0,0,t,t);for(let s=0;s<n.data.length;s+=4){let r=s/4,a=r%t,l=r/t|0,o=(mt(r%7919)-.5)*14+((a+l)%4<2?4:-4)+(en(a/160,l/160)-.5)*26;for(let c=0;c<3;c++)n.data[s+c]=(Pe(n.data[s+c],168,.2)+o)*.86}i.putImageData(n,0,0)}),Ex=()=>vn(512,512,(i,t)=>{i.fillStyle="#E6E1D3",i.fillRect(0,0,t,t);for(let e=0;e<4;e++){let n=e*128+30;i.fillStyle="rgba(38,74,120,.55)",i.fillRect(n,0,34,t),i.fillRect(0,n,t,34),i.fillStyle="rgba(178,52,44,.75)",i.fillRect(n+52,0,7,t),i.fillRect(0,n+52,t,7)}i.globalAlpha=.13;for(let e=0;e<t;e+=3)i.fillStyle=e%2?"#fff":"#000",i.fillRect(e,0,1,t),i.fillRect(0,e,t,1)}),Tx=(i,t,e=1)=>{let n=cn(i),s=cn(t);return Pn(1024,256,(r,a)=>{let l=r*4,o=a*5*e,c=en(l*.5,o*1.7)*4+o,h=.5+.5*Math.sin(c*8);return h=h*.4+me(l*2,o*11)*.35+me(l*24,o*5)*.25,ss(s,n,h)})};function wx(i,t,e){let n=cn("#7C9486"),s=cn("#D8CDB0"),r=cn("#8A6238"),a=[];return[Pn(i,t,(o,c,h,f)=>{let u=o*i/130,p=c*t/130,d=9;for(let[M,S,v,E]of e)d=Math.min(d,Math.max(Math.abs(o-(M+v)/2)-(v-M)/2,(Math.abs(c-(S+E)/2)-(E-S)/2)*t/i)**2*900);let _=en(u*1.3,p*1.3)+.1*Math.exp(-d*5)+.16*ne((c-.82)*5)+.1*ne((.05-c)*20),g=(me(u*9,p*.6)-.5)*9,m=1-.34*en(u*.6+40,p*.6)*ne(c*1.5),b=_>.69?ss(r,cn("#5B3C1E"),me(u*1,p*14)):_>.655?s:n;return a.push(_>.69?.3:_>.655?.45:.62+(me(u*9,p*.6)-.5)*.06),b.map(M=>(M+g)*m)}),Pn(i,t,(o,c,h,f)=>a[f*i+h])]}function Ax(){let e=new Float32Array(1048576);return[Pn(1024,1024,(s,r,a,l)=>{let o=Math.floor(r*12),c=r*12-o,h=s*6+o%2*.5,f=Math.floor(h),u=h-f,p=en(s*22,r*22),d=Math.min(u*2.6,(1-u)*2.6,c*1.15,(1-c)*1.15)-.07-(p-.5)*.12,_=ne(d*9);e[l*1024+a]=_*.7+p*.3;let g=ss(cn("#8E4B36"),cn("#6A3527"),mt(f%6+o*17)),m=cn("#C9C3B4"),M=en(s*7+3,r*7)+(mt(f%6+o*31)-.5)*.16>.62?g:ss(m,cn("#A59F90"),en(s*13,r*13));return M=ss(cn("#7F7A70"),M,.6+.4*_),M=ss(cn("#94897B"),M,.34),M.map(S=>S*(.72+p*.42)*(1-.35*ne(r*1.6-.8)))}),Pn(1024,1024,(s,r,a,l)=>e[l*1024+a])]}function Ic(i,t){return vn(i,t,e=>{let n=Pn(i,t,(s,r,a)=>{let l=en(s*i/90,r*t/90),o=Math.sin(a*.62)*3.5,c=(mt((a*13+r*t*7)%9973)-.5)*12,h=Math.exp(-(((s-.31)*i+(r-.5)*90)**2)/40)*-26+Math.exp(-(((s-.31)*i+(r-.5)*90-11)**2)/50)*15,f=Math.exp(-Math.min(s*i,(1-s)*i,r*t,(1-r)*t)/22)*-30*en(s*40,r*14),u=ne(en(s*5+3,r*2.5+8)-.6)*-120,p=o*1.7+c+h+f+u;return[168+(l-.5)*46+p,128+(l-.5)*40+p,84+(l-.5)*30+p*.9]});e.drawImage(n,0,0)})}var W=(i,t,e=0,n=0,s=0)=>{let r=new Ve(i,t);return r.position.set(e,n,s),r.castShadow=r.receiveShadow=!0,r};function ee(i,t){let e=i.attributes.position,n=Q(0,0,0);for(let s=0;s<e.count;s++)n.fromBufferAttribute(e,s),t(n,s),e.setXYZ(s,n.x,n.y,n.z);return i.computeVertexNormals(),i}function Qu(i,t){let e=i.attributes.normal,n=e.count/t;for(let s=0;s<n;s++){let r=s*t,a=r+t-1,l=Q(e.getX(r)+e.getX(a),e.getY(r)+e.getY(a),e.getZ(r)+e.getZ(a)).normalize();e.setXYZ(r,l.x,l.y,l.z),e.setXYZ(a,l.x,l.y,l.z)}return i}var Ce=(i,t,e=24,n=7)=>new Ji(new Vi(i),e,t,n);function Ze(i,t,{laenge:e=.05,schalen:n=10,dichte:s=34,haengen:r=.2,spitze:a=1.15,dick:l=.5,wirr:o=.25,grund:c=!0}={}){let h=new Ht,f=new Vt(t);c&&h.add(W(i,new Oe({color:f.clone().multiplyScalar(.6),roughness:1})));let u=new Oe({color:f,roughness:1});u.onBeforeCompile=_=>{Object.assign(_.uniforms,{uL:{value:e},uN:{value:n},uD:{value:s},uH:{value:r},uS:{value:a},uB:{value:l},uW:{value:o}}),_.vertexShader=`uniform float uL,uN,uH,uW; varying float vS; varying vec3 vP;
`+_.vertexShader.replace("#include <begin_vertex>","float s0=(float(gl_InstanceID)+1.)/uN; vS=s0; vP=position; vec3 kaemm=vec3(sin(position.y*9.+position.x*5.),-.7+sin(position.z*7.),cos(position.x*8.+position.z*6.))*uW; vec3 transformed=position+(normal+kaemm*s0+vec3(0.,-uH*s0*s0,0.))*uL*s0;"),_.fragmentShader=`uniform float uD,uS,uB; varying float vS; varying vec3 vP; float hz(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
`+_.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec3 q=vP*uD; q+=.35*sin(q.yzx*1.7); vec3 ze=floor(q); float hh=hz(ze),hg=hz(floor(vP*uD*.11)+7.); vec3 mi=fract(q)-.5-(vec3(hz(ze+3.),hz(ze+5.),hz(ze+9.))-.5)*.5; float ho=.4+.6*hh; if(vS>ho||length(mi)>uB*(1.-.8*vS/ho)+.04) discard; diffuseColor.rgb*=mix(.6,uS,vS)*(.86+.24*hh)*(.93+.14*hg);`)},u.userData.r={durch:f.clone().multiplyScalar(1.15)},u.customProgramCacheKey=()=>"fell2";let p=new di(i,u,n),d=new ce;for(let _=0;_<n;_++)p.setMatrixAt(_,d);return p.receiveShadow=!0,p.frustumCulled=!1,h.add(p),h}var bn=null;function Gr(){if(bn)return bn;let i=l=>new he(l),t=ze,e=Pn(256,256,(l,o,c,h)=>.5+.28*Math.sin(c*At/4)*Math.sin(h*At/4+(c>>3&1)*At)+(mt(c+h*256)-.5)*.3),n=(l,o,c,h)=>{let[f,u]=Sx(l,h);return i({map:Me(f,!0,o,c),bumpMap:Me(u,!1,o,c),bumpScale:4.5,roughness:.95,sheen:.5,sheenRoughness:.6,sheenColor:new Vt(l),side:t})},s=(l,o,c=1,h=1,f=.7)=>{let u=Tx(l,o);return i({map:Me(u,!0,c,h),bumpMap:Me(u,!1,c,h),bumpScale:1.2,roughness:f})},r=Pn(512,512,(l,o)=>{let c=1-Math.abs(en(l*9,o*9)*2-1),h=1-Math.abs(en(l*21+4,o*21)*2-1);return ne(c*c*c*.75+h*h*.3)}),a=(l,o)=>(l.userData.r=o,l);return bn={wolle:n,hz:s,gewebe:e,laken:i({map:Me(bx(),!0,1,1),bumpMap:Me(e,!1,22,22),bumpScale:.5,roughness:.95,side:t,emissive:"#7A4A22",emissiveIntensity:.02}),tuch:i({map:Me(Ex(),!0,5,3),bumpMap:Me(e,!1,24,16),bumpScale:1.2,roughness:.95,side:t}),beutel:i({color:"#0B0C0E",roughness:.4,bumpMap:Me(r,!1,1.1,.8),bumpScale:3.2,clearcoat:.3,clearcoatRoughness:.4,side:t}),filz:l=>i({color:l,roughness:1,bumpMap:Me(e,!1,9,9),bumpScale:.4,sheen:.4,sheenColor:new Vt(l),side:t}),ball:i({color:"#EDE8DA",roughness:.42,clearcoat:.15}),stift:i({color:"#14110F",roughness:.55}),strumpf:(()=>{let o=new Float32Array(1048576),c=Pn(1024,1024,(h,f,u,p)=>{let d=Pe(en(h*9,f*9),en((h-1)*9,f*9),is((h-.75)*4)),_=.5+.5*Math.sin(u*At/4+(p>>3)*At),g=.5+.5*Math.cos(p*At/4),m=.35+.65*_*g,b=Math.abs(h-.335-.004*Math.sin(f*40)),M=b<.009&&f>.36&&f<.74?1:0,S=M?.35+.65*(p%11<3?1:0):1;o[p*1024+u]=m*.8*S;let v=ss(cn("#A9674A"),cn("#D09A78"),ne(d*1.5-.2));return(M?cn("#E2C4AC"):v).map(x=>x*(.74+.3*m)*(M&&S<.5?1.08:1))});return i({map:Me(c,!0,1,1),bumpMap:Me(Pn(1024,1024,(h,f,u,p)=>o[p*1024+u]),!1),bumpScale:1.6,roughness:.78,sheen:.8,sheenRoughness:.5,sheenColor:new Vt("#D9A98C")})})(),garn:l=>i({color:l,roughness:1,bumpMap:Me(Pn(64,64,(o,c)=>.5+.5*Math.sin((o*2+c*3)*ue)),!1,26,1),bumpScale:1.1}),draht:i({color:"#8C5A3A",metalness:1,roughness:.38}),blech:i({color:"#A9A79F",metalness:1,roughness:.36}),messing:i({color:"#A8813F",metalness:1,roughness:.46}),leiste:s("#C39A62","#8A6334",1.4,.5),brett:s("#A97F4C","#6B4824",1.6,.8,.62),loeffel:s("#D2AE79","#A67E4C",.5,1),papier:i({color:"#EFEADF",roughness:.9,side:t,sheen:.2}),rost:i({color:"#5A3D2C",roughness:.8,metalness:.4})},a(bn.laken,{durch:"#A8602C"}),a(bn.tuch,{durch:"#77777C"}),a(bn.strumpf,{durch:"#D07A55"}),a(bn.ball,{durch:"#C9BFA2"}),a(bn.papier,{durch:"#CFC8B4"}),a(bn.brett,{staub:.55}),a(bn.leiste,{staub:.75}),a(bn.messing,{staub:.4}),a(bn.blech,{staub:.35}),a(bn.rost,{staub:.8}),bn}var gi="'Permanent Marker', 'Comic Sans MS', cursive",Lc=class{constructor(t,e){let n=Gr();this.key=t,this.x0=e,this.wurzel=new Ht;let s=(c,h,f)=>new $e(c,h,f);this.p={y:s(-2.7,150,13),x:s(0,90,13),z:s(0,90,13),neig:s(0,130,11),dreh:s(0,150,15),nick:s(0,170,14),roll:s(0,140,12),maul:s(.02,520,27),braue:s(0,300,21),braueH:s(0,300,21),quetsch:s(0,260,13),lx:s(-.6,130,12),ly:s(.06,130,12),lz:s(.46,130,12),rx:s(.6,130,12),ry:s(.06,130,12),rz:s(.46,130,12),haar:s(0,70,5),lose:s(0,230,9),kh:s(0,105,11.5),kw:s(0,190,6.5),px:s(0,120,3.4),py:s(-1,120,3.4)},this.leib=new Ht,this.wurzel.add(this.leib),this.kopf=new Ht,this.kopf.position.set(0,.6,0),this.leib.add(this.kopf),this.schale=new Ht,this.schale.position.y=.5,this.kopf.add(this.schale),this.brauen=[],this.wackel=[],this.matten=[],this.lose=[],this.vy=this.vh=0,this[t](n),this.kelle=new Ht,this.kelle.add(W(ee(new se(.034,.03,1.02,14,10),c=>{c.x+=Math.sin(c.y*2.4)*.012}),n.loeffel,0,.3,0)),this.kelleC=vn(512,512),this.kelleT=Me(this.kelleC);let r=new Oe({color:"#C9BC9C",roughness:1}),a=new he({map:this.kelleT,roughness:.93}),l=ee(new se(.37,.365,.045,72,1),()=>{}),o=W(l,[r,a,a],0,1.06,.045);o.rotation.set(At/2,At/2,0),this.kelle.add(o);{let c=W(new Qe(.13,.5),new Oe({color:"#B9B4A4",roughness:.6}),0,.7,.036);this.kelle.add(c)}this.kelle.visible=!1,this.arme[1].hand.add(this.kelle),this.kelle.position.set(.02,.04,.1),this.kelleR=(mt(e+2)-.5)*.16}zeigeNote(t){let e=this.kelleC.getContext("2d");e.fillStyle="#E9E2CE",e.fillRect(0,0,512,512);for(let n=0;n<1500;n++)e.fillStyle=`rgba(90,70,40,${mt(n)*.07})`,e.fillRect(mt(n*3.1)*512,mt(n*7.7)*512,2,2);e.strokeStyle="#5B7A62",e.lineWidth=13,e.beginPath(),e.arc(256,256,226,0,ue),e.stroke(),e.lineWidth=3,e.beginPath(),e.arc(256,256,208,0,ue),e.stroke();{let n=e.createRadialGradient(256,256,120,256,256,260);n.addColorStop(0,"rgba(110,80,40,0)"),n.addColorStop(1,"rgba(110,80,40,.34)"),e.fillStyle=n,e.fillRect(0,0,512,512)}e.strokeStyle="rgba(120,82,40,.34)",e.lineWidth=11,e.beginPath(),e.arc(300,330,150,.4,5.3),e.stroke(),ju(e,512,512,7,this.x0+5),e.fillStyle="#070504",e.font=`400 390px ${gi}`,e.textAlign="center",e.textBaseline="middle",e.save(),e.translate(250,270),e.rotate(-.07+mt(t+this.x0)*.12),e.fillText(String(t),0,0),e.restore(),this.kelleT.needsUpdate=!0,this.kelle.visible=!0,this.p.kh.x=-2,this.p.kh.v=3,this.p.kh.z=0}maul(t,e,n,s,r,a){let l=Gr(),o=.62,c=97,h=(m,b)=>{let M=new Qt(o,c-1,56,0,ue,m,b),S=M.attributes.uv;for(let v=0;v<S.count;v++)S.setXY(v,S.getX(v)*s[0],(1-(m+(1-S.getY(v))*b)/At)*s[1]);return Qu(ee(M,t),c)},f=Math.cos(e)*o,u=l.filz("#8E2B2A"),p=m=>{let b=o*Math.sin(e)*.97,M=new Zi(0,b,72,12);return M.rotateX(-At/2),M.translate(0,f,0),ee(M,t),ee(M,S=>{let v=ne((1-(S.x/b)**2)*(1-ne(Math.abs(S.z)/b)**2));S.y+=m*Math.sqrt(v)*is((S.z-r)/.5)})},d=(m,b)=>{b.add(W(m,n)),a&&b.add(a(m))};d(h(0,e),this.schale),this.schale.add(W(p(.17),u)),this.kiefer=new Ht,this.kiefer.position.set(0,f,r),this.schale.add(this.kiefer);let _=this.unten=new Ht;_.position.set(0,-f,-r),this.kiefer.add(_),d(h(e,At-e),_),_.add(W(p(-.13),u)),this.R=o,this.yS=f,this.form=t;{let M=new Ae,S=[],v=[];[-1,1].forEach((y,A)=>{for(let T=0;T<=14;T++){let C=Pe(-.62,1.02,T/14),L=Q(y*Math.cos(C)*o*Math.sin(e),f,Math.sin(C)*o*Math.sin(e));t(L),v.push(Q(L.x*.9,L.y,Math.max(0,L.z-r)*.97))}for(let T=0;T<14;T++)for(let C=0;C<7;C++){let L=A*15*8+T*8+C;S.push(L,L+1,L+7+1,L+7+1,L+1,L+7+2)}}),M.setAttribute("position",new fn(new Float32Array(v.length*8*3),3)),M.setIndex(S);let E=W(M,l.filz("#6E2422"));E.frustumCulled=!1,this.schale.add(E);let x=-1;this.backen=y=>{if(Math.abs(y-x)<.002)return;x=y;let A=M.attributes.position;v.forEach((T,C)=>{let L=C%15/14;for(let D=0;D<=7;D++){let O=D/7,V=y*O,$=T.z*(1-.34*L*Math.sin(At*O));A.setXYZ(C*8+D,T.x*(1-.1*Math.sin(At*O)),f-Math.sin(V)*$+(D?0:.012),r+Math.cos(V)*$)}}),A.needsUpdate=!0,M.computeVertexNormals()}}if(this.key!=="kroko"){let m=M=>{let S=[];for(let v=0;v<=28;v++){let E=Pe(-.35,At+.35,v/28),x=Q(Math.cos(E)*o*Math.sin(e)*.985,f+M,Math.sin(E)*o*Math.sin(e)*.985);t(x),S.push(x)}return Ce(S,.017,90,8)},b=this.key==="oma"?l.strumpf:l.filz("#B0685D");this.schale.add(W(m(.012),b)),_.add(W(m(-.012),b))}let g=ee(new Qt(.2,32,16),m=>{m.y*=.36*(1-.35*Math.exp(-((m.x/.035)**2))),m.z*=1.5,m.x*=1.05+m.z*.5,m.y+=.05*Math.sin((m.z+.3)*4)});_.add(W(g,l.filz("#C96A66"),.02,f-.035,r+.68))}auf(t,e=this.form){let n=(h,f)=>{let u=Q(-Math.cos(f)*Math.sin(h),Math.cos(h),Math.sin(f)*Math.sin(h)).multiplyScalar(this.R);return e(u),u},s=h=>t.reduce((f,u,p)=>f+(u===null?0:(h.getComponent(p)-u)**2),0),r=[1,1.57],a=1.5,l=1e9;for(let h=0;h<14;h++,a*=.5){let f=[...r];for(let u=-6;u<=6;u++)for(let p=-6;p<=6;p++){let d=ne(f[0]+u/6*a,.02,3.1),_=ne(f[1]+p/6*a,.05,At-.05),g=s(n(d,_));g<l&&(l=g,r=[d,_])}}let o=n(...r),c=n(r[0]+.02,r[1]).sub(o).cross(n(r[0],r[1]+.02).sub(o)).normalize();return c.dot(o)<0&&c.negate(),{p:o,n:c,q:new mn().setFromUnitVectors(Q(0,0,1),c)}}arm(t,e){this.armMat=t,this.arme=[-1,1].map(n=>{let s=W(new Ae,t);this.leib.add(s);let r=new Ht;this.leib.add(r),e(r,n);let a=W(new se(.011,.011,2.4,8).translate(0,-1.2,0),Gr().rost,0,-.05,-.02);return r.add(a),{arm:s,hand:r,sx:n,st:a}})}rumpf(t,e,n){let s=new Yi(new bi(e.map(r=>new dt(...r))).getPoints(70),128);this.leib.add(W(Ku(ee(s,n),71,129),t))}haken(t,e,n,s,r=.008){let a=Ce([Q(-e/2,0,0),Q(0,.006,.012),Q(e/2,0,0)],r,6,5),l=W(a,s);return l.position.copy(t),l.rotation.z=n,l}kroko(t){let e=l=>{let o=Li(l.clone().multiplyScalar(3.1)),c=ne((l.z+.08)/.66);l.z+=c*c*.74,l.x*=1-c*.13+.05*o,l.y>0?l.y*=1-c*.5:l.y*=.92-c*.3,l.y+=o*.028,l.x+=.02*Math.sin(l.y*5)},n=t.wolle("#5E7F35",3.1,2.3,13);this.maul(e,1.72,n,[1,1],-.42,l=>Ze(l,"#8FAE5C",{grund:!1,laenge:.045,schalen:5,dichte:66,dick:.17,haengen:0,wirr:.9}));let s=(l,o)=>{let h=[],f=[],u=_=>{let g=Pe(-1.42,1.42,_)+At/2,m=Q(Math.cos(g)*this.R*.95,this.yS,Math.sin(g)*this.R*.95);return e(m),m};for(let _=0;_<=26;_++){let g=_/26,m=u(g),b=_%2?.13+mt(_+(l?0:9))*.07:.012;if(h.push(m.x,m.y+(l?.03:-.03),m.z,m.x*.985,m.y+(l?-b:b),m.z*.99+(_%2?.02:0)),_<26){let M=_*2;f.push(M,M+1,M+2,M+2,M+1,M+3)}}let d=new Ae;d.setAttribute("position",new Kt(h,3)),d.setAttribute("uv",new Kt(h.filter((_,g)=>g%3<2),2)),d.setIndex(f),d.computeVertexNormals(),o.add(W(d,t.filz("#E9E2CF")))};s(!0,this.schale),s(!1,this.unten),[[-1,.215,.02,-.05],[1,.192,-.035,.05]].forEach(([l,o,c,h])=>{let f=new Ht;f.position.set(l*.255,.47+(l>0?.02:0),.2),this.schale.add(f),f.add(W(new Qt(o,48,32),t.ball));let u=W(ee(new Qt(o*1.012,48,20,0,ue,0,.54),g=>{let m=Math.atan2(g.z,g.x),b=1+.035*Math.sin(m*3+l)+.015*Math.sin(m*7);g.x*=b,g.z*=b}),t.stift);u.rotation.set(At/2-h*3,0,0);let p=new Ht;p.add(u),p.rotation.y=c*4-l*.1,f.add(p),f.add(W(new qe(o*1.002,.003,6,60).rotateY(.7*l),new Oe({color:"#C8C2B2"})));for(let g=0;g<5;g++){let m=-2.6+g*.55,b=Ce([Q(Math.cos(m)*o*.86,Math.sin(m)*o*.86,.06),Q(Math.cos(m)*o*1.03,Math.sin(m)*o*1.03,.04),Q(Math.cos(m)*o*1.3,Math.sin(m)*o*1.3,-.02)],.009,8,5);f.add(W(b,t.garn("#A33327")))}let d=new Ht;d.position.set(0,o*.78,o*.72),d.rotation.x=-.72;let _=new Ht;_.position.copy(f.position),_.add(d),d.add(W(ee(new on(.34,.075,.012,12,2,1),g=>{g.z-=g.x*g.x*2.1,g.y+=(mt(Math.round(g.x*40))-.5)*.006}),new he({color:"#17171A",roughness:.38}))),this.schale.add(_),this.brauen.push({g:d,sx:l,y0:d.position.y,um:_})}),[-1,1].forEach(l=>{let o=this.auf([l*.13,.35,1.2]),c=W(new qe(.043,.017,8,20),t.garn("#2E4218"));c.position.copy(o.p).addScaledVector(o.n,.006),c.quaternion.copy(o.q),this.schale.add(c);let h=W(new fi(.036,18),t.stift);h.position.copy(o.p).addScaledVector(o.n,.008),h.quaternion.copy(o.q),this.schale.add(h)});let r=t.garn("#CFC7B2");[-1,1].forEach(l=>{let o=[];for(let f=0;f<46;f++){let u=De(),p=Pe(.12,-.56,u),d=De(),_=pe(.7,1.12),g=Q(l*pe(0,.05),.66-Math.abs(p+.2)*.3+d*.06,p),m=Q(l*(.4+d*.07),.54+d*.05-Math.abs(p)*.2,p+pe(-.05,.05)),b=Q(l*(.66+d*.1),.18,p+pe(-.08,.08)),M=Q(l*(.68+d*.13+pe(-.05,.05)),.54-_,p+pe(-.14,.14));o.push(Ce([g,m,b,Q((b.x+M.x)/2+pe(-.04,.04),(b.y+M.y)/2,(b.z+M.z)/2+pe(-.05,.05)),M],pe(.026,.037),26,7))}let c=new Ht;c.position.set(0,.62,0);let h=W(Ws(o),r);h.position.y=-.62,c.add(h),this.schale.add(c),this.matten.push({m:c,sx:l})}),this.schale.add(W(new Yn(.13,.06,.86,4,.02).translate(0,.7,-.22),new he({color:"#A7413A",roughness:.45}))),this.rumpf(t.beutel,[[.74,-1.8],[.7,-1.1],[.6,-.45],[.55,0],[.44,.34],[.26,.54],[.23,.64],[.3,.72]],l=>{let o=Math.atan2(l.z,l.x),c=ne((.62-l.y)/1.2),h=1-Math.abs(me(o*3.2+9,l.y*3)*2-1),f=1+(Math.sin(o*11+l.y*3)*.05+(h-.5)*.16)*c;l.x*=f,l.z*=f*.82,l.y+=(me(o*5,3)-.5)*.06});let a=ee(new Zi(.05,.3,96,8),l=>{let o=Math.hypot(l.x,l.y),c=Math.atan2(l.y,l.x);l.z=Math.sin(c*22)*.032*(o-.04)/.26+(o-.05)*.5});[0,1].forEach(l=>{let o=W(a,t.papier,.01,.4-l*.16,.43+l*.05);o.rotation.set(-.35+l*.2,0,l*.4),o.scale.setScalar(1-l*.12),this.leib.add(o)}),this.arm(t.beutel,(l,o)=>{l.add(W(ee(new Qt(.15,32,24),h=>{h.y*=1.15,h.z*=.66}),t.wolle("#5E7F35",1,.8,7))),l.add(W(new Mn(.047,.1,6,14).rotateZ(o*.7).translate(-o*.13,.05,.02),t.wolle("#5E7F35",.5,.4,6)));let c=W(new qe(.105,.016,8,24).rotateX(At/2),t.garn("#A33327"),0,-.13,0);c.scale.z=.75,l.add(c)})}oma(t){let e=o=>{let c=Li(o.clone().multiplyScalar(3.6)),h=Li(o.clone().multiplyScalar(8)),f=ne(-o.y/.62),u=ne(o.z/.62);o.x*=1+f*.13+c*.055,o.y=o.y*1.02+c*.03,o.z*=.93+f*.06+c*.04;let p=Math.hypot(Math.abs(o.x)-.33,o.y+.13);o.z+=u*.075*Math.exp(-p*p*26),o.multiplyScalar(1+h*.012)};this.maul(e,1.92,t.strumpf,[1,1],-.4,o=>Ze(o,"#D8AE90",{grund:!1,laenge:.028,schalen:4,dichte:74,dick:.13,haengen:0,wirr:1}));{let o=W(ee(new Qt(.13,36,28),h=>{h.y*=1.12,h.z*=1.1,h.y<0&&(h.x*=1.14);let f=Li(h.clone().multiplyScalar(14));h.multiplyScalar(1+f*.05)}),t.strumpf,.015,-0,.68);this.schale.add(o);let c=t.garn("#7E4B35");for(let h=0;h<7;h++){let f=-.3+h/6*(At+.6)+At;this.schale.add(this.haken(Q(.015+Math.cos(f)*.135,-.01+Math.sin(f)*.145,.635),.05,f,c,.006))}[[-.44,.06,.53,.5],[-.47,-.02,.53,.1],[-.45,-.1,.53,-.35],[.45,.06,.52,-.5],[.48,-.02,.52,-.1],[.45,-.1,.52,.35],[-.07,.38,.55,.05],[.1,.4,.545,-.08],[0,.45,.52,0]].forEach(([h,f,u,p])=>this.schale.add(this.haken(Q(h,f,u),.12,p,c,.0065)))}[[-1,.118,"#4A2E1E",0],[1,.1,"#2F5B4E",.5]].forEach(([o,c,h,f])=>{let u=new Ht;u.position.set(o*.215,.15,.565),u.rotation.set(-.08,o*.3,f);let p=new Ei,d=new Ti().absarc(0,0,c,0,ue);[0,1,2,3].forEach(S=>{let v=S*At/2+.785,E=new Ei;E.absarc(Math.cos(v)*c*.33,Math.sin(v)*c*.33,c*.12,0,ue,!0),d.holes.push(E)}),u.add(W(new Xi(d,{depth:.022,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:3,curveSegments:40}),new he({color:h,roughness:.5,clearcoat:.35,clearcoatRoughness:.42}))),u.add(W(new qe(c*.84,c*.11,10,48),new he({color:h,roughness:.5,clearcoat:.35,clearcoatRoughness:.42}),0,0,.03));let _=t.garn("#D9D2C0");[.785,-.785].forEach(S=>{let v=this.haken(Q(0,0,.04),c*.72,S,_,.009);u.add(v)}),this.schale.add(u);let g=[];for(let S=0;S<=26;S++){let v=S/26*ue*1.04,E=.2+.012*Math.sin(v*3+o)+.007*Math.sin(v*7);g.push(Q(o*.225+Math.cos(v)*E,.12+Math.sin(v)*E*.95,.74+.012*Math.sin(v*2+o)))}this.schale.add(W(Ce(g,.0125,90,7),t.draht)),this.schale.add(W(Ce([Q(o*.425,.14,.74),Q(o*.56,.15,.5),Q(o*.64,.13,.05),Q(o*.63,.02,-.12)],.0125,24,7),t.draht));let m=W(new Qt(.5,32,12,0,ue,0,.39).rotateX(At/2).translate(o*.225,.12,.285),new he({color:"#fff",transparent:!0,opacity:.035,roughness:.04,clearcoat:1,clearcoatRoughness:.02}));m.castShadow=!1,this.schale.add(m);let b=new Ht;b.position.set(o*.215,.345,.575);let M=[];for(let S=0;S<14;S++)M.push(Ce([Q(-.13+pe(-.02,.02),pe(-.02,.01),0),Q(0,.035+pe(-.012,.012),.025),Q(.12+pe(-.02,.02),pe(-.02,.01),-.01)],.0155,10,6));b.add(W(Ws(M),t.garn("#A9A6A4"))),this.schale.add(b),this.brauen.push({g:b,sx:o,y0:b.position.y})}),this.schale.add(W(Ce([Q(-.035,.16,.74),Q(0,.19,.76),Q(.03,.16,.74)],.0125,12,7),t.draht));let n=[t.garn("#8F8D8E"),t.garn("#B4B1AF")],s=[[],[]];for(let o=0;o<74;o++){let c=Pe(-1.75,1.75,o/73)+pe(-.02,.02),h=Q(Math.sin(c)*.57,.32+Math.cos(c)*.17-Math.abs(c)*.13,.46*Math.cos(c*.82)+.06),f=Q(Math.sin(c)*.47,.55+.1*Math.cos(c)-Math.max(0,Math.abs(c)-1)*.3,.12),u=Q(Math.sin(c)*.1,.66,-.24),p=h.clone().multiplyScalar(1.05),d=p.clone().lerp(f,.5).multiplyScalar(1.09);s[o%2].push(Ce([h,d,f.multiplyScalar(1.05),u],pe(.02,.027),20,6))}for(let o=0;o<66;o++){let c=Pe(1.5,ue-1.5,o/65)+(mt(o)-.5)*.03,h=1.68+.1*mt(o+7),f=[h,1.2,.78,.42].map(u=>{let p=Q(Math.sin(c)*Math.sin(u),Math.cos(u),Math.cos(c)*Math.sin(u)).multiplyScalar(.62);return e(p),p.multiplyScalar(1.045)});s[o%2].push(Ce([...f,Q(Math.sin(c)*.1,.68,-.22)],.025+.006*mt(o+3),24,6))}let r=[[],[]];for(let o=0;o<44;o++){let c=Q(pe(-1,1),pe(-1,1),pe(-1,1)).normalize(),h=Q(c.y,-c.x,.01).normalize(),f=c.clone().cross(h),u=pe(.225,.265),p=pe(-.1,.1),d=[];for(let _=0;_<=22;_++){let g=_/22*ue*pe(.9,1);d.push(h.clone().multiplyScalar(Math.cos(g)*u).add(f.clone().multiplyScalar(Math.sin(g)*u)).add(c.clone().multiplyScalar(p)).add(Q(.01,.79,-.2)))}r[o%2].push(Ce(d,pe(.018,.024),44,6))}let a=new Ht,l=new Ht;l.position.y=.6,a.position.y=-.6,l.add(a),this.schale.add(l),this.lose.push({g:l,y0:.6,rz:0,hub:.4,kipp:.5}),[0,1].forEach(o=>{this.schale.add(W(Ws(s[o]),n[o])),a.add(W(Ws(r[o]),n[o]))}),a.add(W(new Qt(.215,24,18),n[0],.01,.79,-.2));{let o=ee(new Qt(.585,48,28,0,ue,0,1.45),c=>{c.applyAxisAngle(Q(1,0,0),-.5),c.y+=.03});this.schale.add(W(o,n[0]))}[[1.02,"#B23A2E"],[-.86,"#7F8C93"]].forEach(([o,c])=>{let h=new Ht;h.position.set(.01,.8,-.16),h.rotation.set(.12,o*.1,o),h.add(W(new se(.013,.013,1,10),new he({color:c,metalness:c[1]==="7"?.9:0,roughness:.35}))),h.add(W(new Qt(.036,18,14),new he({color:c,roughness:.3}),0,.51,0)),a.add(h)}),this.rumpf(t.tuch,[[.7,-1.8],[.68,-1.1],[.63,-.5],[.58,-.05],[.48,.28],[.3,.5],[.22,.6]],o=>{let c=Math.atan2(o.z,o.x),h=ne((.6-o.y)/1.4),f=1+(Math.sin(c*6+o.y*2+Math.sin(o.y*4))*.07+Math.sin(c*13+2)*.025+(me(c*3+5,o.y*2)-.5)*.12)*h;o.x*=f,o.z*=f*.84});{let o=ee(new qe(.27,.1,16,160).rotateX(At/2),h=>{let f=Math.atan2(h.z,h.x);h.y+=Math.sin(f*19)*.03+.47;let u=1+.06*Math.sin(f*19+1);h.x*=u,h.z*=u*.95});this.leib.add(W(o,t.wolle("#DDD5C2",9,1.2,9)));let c=new Ht;c.position.set(.05,.33,.5),c.rotation.z=-.5,c.add(W(Ce([Q(-.14,0,0),Q(.13,-.01,.015),Q(.17,.025,.01),Q(.13,.05,0),Q(-.12,.045,.01)],.009,40,6),t.blech)),c.add(W(new Mn(.024,.05,6,12).rotateZ(At/2),t.blech,-.13,.022,.006)),this.leib.add(c)}this.arm(t.tuch,(o,c)=>{o.add(W(ee(new Qt(.145,32,24),h=>{h.y*=1.12,h.z*=.7,h.multiplyScalar(1+Li(h.clone().multiplyScalar(11))*.05)}),t.strumpf)),[0,1,2].forEach(h=>o.add(this.haken(Q((h-1)*.05,.06,.1),.09,At/2+(h-1)*.15,t.garn("#7E4B35"),.006))),o.add(W(new Mn(.045,.09,6,14).rotateZ(c*.7).translate(-c*.13,.04,.02),t.strumpf)),o.add(W(new qe(.1,.03,10,24).rotateX(At/2),t.tuch,0,-.13,0))})}koenig(t){let e=v=>{let E=Li(v.clone().multiplyScalar(2.9));v.y*=1.15,v.x*=.94+ne(-v.y/.7)*.1+E*.05,v.z=v.z*.92+E*.03,v.y+=.03*Math.sin(v.x*3+1)},n="#C4766A",s={laenge:.04,dichte:78,schalen:11,dick:.56,haengen:0,spitze:1.1,wirr:.5};this.maul(e,1.86,new Oe({color:"#9A574D",roughness:1}),[1,1],-.4,v=>Ze(v,n,{...s,grund:!1}));{let v=new Ht;v.position.set(.02,.02,.57),v.rotation.set(At/2-.1,0,.06);let E=Pn(256,256,(y,A)=>{let T=en(y*14,A*14);return me(y*34,A*34)>.74?[96,62,36]:[178+T*40,134+T*34,84+T*26]}),x=new he({map:Me(E),bumpMap:Me(E,!1),bumpScale:2,roughness:.95});v.add(W(ee(new Qt(.135,40,24,0,ue,0,At/2),y=>{y.y*=.72}),x,0,.17,0)),v.add(W(new se(.135,.11,.1,40),x,0,.12,0)),v.add(W(new se(.095,.115,.16,36),x,0,0,0)),this.schale.add(v)}[[-1,.185],[1,.15]].forEach(([v,E])=>{let x=new Ht;x.position.set(v*.23,.26,.5),x.rotation.set(-.12,v*.24,0),x.add(W(new se(E,E,.03,48).rotateX(At/2),new he({color:"#EFECE4",roughness:.5})));let y=W(new se(E*.52,E*.52,.012,36).rotateX(At/2),t.stift,0,0,.03);x.add(y);let A=W(ee(new Qt(E,44,20,0,ue,0,At/2).rotateX(At/2),D=>{D.z*=.5}),new he({color:"#fff",transparent:!0,opacity:.04,roughness:.05,clearcoat:1,clearcoatRoughness:.03}),0,0,.012);A.castShadow=!1,x.add(A),x.add(W(new qe(E,.012,8,48),new he({color:"#D8D5CC",roughness:.3}))),this.schale.add(x),this.wackel.push({pu:y,r:E*.42});let T=this.auf([v*.235,.5,null]),C=new Ht,L=new Ht;C.position.copy(T.p).addScaledVector(T.n,.02),C.quaternion.copy(T.q),C.add(L),L.add(W(ee(new Yn(.33,.07,.05,6,.022),D=>{D.z-=D.x*D.x*.9}),new he({color:v<0?"#3E78A6":"#C7C24B",roughness:.25,clearcoat:.5}))),this.borsten(L,170,()=>{let D=(Math.floor(De()*9)/8-.5)*.28,O=(Math.floor(De()*3)-1)*.018;return[Q(D+pe(-.008,.008),O,.02-D*D*.9),Q(pe(-.12,.12),pe(-.12,.06),1),pe(.1,.125)]},["#EEEBE0","#EEEBE0",v<0?"#8FB7D4":"#E4B7A0"],.0042),this.schale.add(C),this.brauen.push({g:L,sx:v,y0:L.position.y})});let r=["#A3743A","#B98A4B","#8A5D2C","#C49A5C"],a=new Ht,l=new Ht;a.position.set(0,.2,-.1),l.position.set(0,-.2,.1),l.add(a),this.unten.add(l),this.weh=l,this.borsten(a,1500,()=>{let v=pe(-1.75,1.75),E=pe(1.98,2.75),x=Q(Math.sin(v)*Math.sin(E)*.62,Math.cos(E)*.62,Math.cos(v)*Math.sin(E)*.62),y=x.clone().normalize();return e(x),[x,Q(y.x*.55+pe(-.12,.12),-1+pe(-.12,.1),y.z*.75+.12+pe(-.12,.12)),pe(.42,.66)*(1-Math.abs(v)*.16)]},r,.0075),this.borsten(this.schale,420,()=>{let v=De()<.5?-1:1,E=De();return[Q(v*(.03+E*.17),-.1-E*.02,.625-E*.05),Q(v*(1+pe(-.1,.2)),-.42+pe(-.16,.12)+E*.2,.3+pe(-.1,.1)),pe(.24,.4)]},r,.0075),this.schale.add(W(Ce([Q(-.1,-.09,.63),Q(0,-.075,.66),Q(.1,-.09,.63)],.03,12,8),t.draht));let o=new Ht;o.position.set(.05,.7,-.07),o.rotation.set(-.12,.2,-.13),o.scale.setScalar(.88),this.schale.add(o),this.krone=o,this.lose.push({g:o,y0:.7,rz:-.13,hub:.8,kipp:.3});let c=Ic(512,128),h=new Oe({map:Me(c,!0,3,1),roughness:1,side:ze}),f=ee(new se(.46,.435,.38,160,6,!0),v=>{let E=Math.atan2(v.z,v.x),x=Math.abs((E/ue*8%1+1)%1-.5)*2;v.y>0&&(v.y=v.y/.19*(.03+x*.27+.03*mt(Math.floor(E/ue*8+9))));let y=1+.025*Math.sin(E*3)+.01*Math.sin(E*16);v.x*=y,v.z*=y});o.add(W(f,h));let u=W(f,h);u.scale.set(.975,.99,.975),o.add(u);let p=ee(new se(.094,.118,.05,168,3,!0),v=>{let E=Math.atan2(v.z,v.x),x=(.025-v.y)/.05,y=1+.075*Math.cos(E*21)*x;v.x*=y,v.z*=y}),d=ee(new Qt(.3,36,8,0,ue,0,.32),v=>{v.y=(v.y-.285)*.8+.025}),_=["#B12A22","#D9B23C","#23517E","#E7E2D2","#2F6B45","#B12A22","#CFCac0".toUpperCase(),"#C96B22"];for(let v=0;v<8;v++){let E=v/8*ue+.02,x=vn(128,128,L=>{if(L.fillStyle=_[v],L.fillRect(0,0,128,128),L.fillStyle=v%3?"rgba(255,255,255,.85)":"rgba(20,20,20,.75)",L.translate(64,64),v%2){L.beginPath();for(let D=0;D<10;D++){let O=D%2?15:34;L.lineTo(Math.sin(D*.628)*O,-Math.cos(D*.628)*O)}L.fill()}else L.lineWidth=7,L.strokeStyle=L.fillStyle,L.beginPath(),L.arc(0,0,32,0,ue),L.stroke(),L.fillRect(-20,-7,40,14)}),y=d.attributes.uv,A=d.clone();for(let L=0;L<y.count;L++)A.attributes.uv.setXY(L,d.attributes.position.getX(L)/.19+.5,.5-d.attributes.position.getZ(L)/.19);let T=new he({color:_[v],metalness:.55,roughness:.3,clearcoat:.5,side:ze}),C=new Ht;C.add(W(p,T)),C.add(W(A,new he({map:Me(x),roughness:.3,clearcoat:.7,metalness:.2}))),C.position.set(Math.cos(E)*.475,.01+(mt(v)-.5)*.05,Math.sin(E)*.475),C.rotation.set(At/2,0,-E+At/2+0,"YXZ"),C.lookAt((o.localToWorld,Q(0,0,0))),C.rotation.set(0,0,0),C.quaternion.setFromUnitVectors(Q(0,1,0),Q(Math.cos(E),.05,Math.sin(E)).normalize()),C.rotateY(mt(v+3)*6),o.add(C)}let g={laenge:.036,dichte:70,schalen:9,dick:.56,haengen:0,wirr:.5,spitze:1.12},m="#2C5470";{let v=new Yi(new bi([[.74,-1.8],[.7,-1.1],[.64,-.5],[.6,0],[.5,.3],[.32,.5],[.26,.58]].map(E=>new dt(...E))).getPoints(60),110);ee(v,E=>{let x=Math.atan2(E.z,E.x),y=ne((.6-E.y)/1.4),A=1+(Math.sin(x*5+E.y*2)*.06+(me(x*3,E.y*2)-.5)*.1)*y;E.x*=A,E.z*=A*.86}),this.leib.add(Ze(Ku(v,61,111),m,g))}let b={laenge:.085,dichte:24,schalen:11,dick:.75,haengen:.15,wirr:.9,spitze:1.06},M="#DAD5C8",S=ee(new qe(.37,.12,20,90).rotateX(At/2),v=>{let E=Math.atan2(v.z,v.x);v.y=v.y*.85+.38+(me(E*4+9)-.5)*.06;let x=1+(me(E*5)-.5)*.12;v.x*=x,v.z*=x*.95});this.leib.add(Ze(S,M,b)),[-.09,.1].forEach((v,E)=>this.leib.add(Ze(new Mn(.075,1.5,6,20).translate(v,-.5,.53),M,{...b,laenge:.06,schalen:9})));for(let v=0;v<9;v++){let E=Pe(.35,At-.35,v/8);this.leib.add(W(new Qt(.03,12,10).scale(.7,1.5,.8),t.stift,Math.cos(E)*.5,.38+v%2*.07-.03,Math.sin(E)*.49))}this.arm(new Oe({color:m,roughness:1,bumpMap:Me(t.gewebe,!1,8,5),bumpScale:5}),(v,E)=>{v.add(Ze(ee(new Qt(.145,28,22),x=>{x.y*=1.12,x.z*=.7}),n,{...s,schalen:5,laenge:.025})),v.add(Ze(new Mn(.045,.09,6,14).rotateZ(E*.7).translate(-E*.13,.04,.02),n,{...s,schalen:5,laenge:.02})),v.add(Ze(new qe(.105,.045,12,28).rotateX(At/2).translate(0,-.13,0),M,{...b,laenge:.04,schalen:7}))})}borsten(t,e,n,s,r){let a=new se(r*.55,r,1,5,4).translate(0,.5,0);ee(a,u=>{u.x+=u.y*u.y*.06});let l=new di(a,new he({roughness:.55,sheen:.3}),e),o=new mn,c=new ce,h=s.map(u=>new Vt(u)),f=new mn;for(let u=0;u<e;u++){let[p,d,_]=n();o.setFromUnitVectors(Q(0,1,0),d.normalize()),f.setFromAxisAngle(Q(0,1,0),De()*ue),o.multiply(f),c.compose(p,o,Q(1,_,1)),l.setMatrixAt(u,c),l.setColorAt(u,h[u%h.length].clone().multiplyScalar(pe(.75,1.15)))}l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,t.add(l)}z(t){for(let e in t)this.p[e].z=t[e];return this}stoss(t){for(let e in t)this.p[e].v+=t[e];return this}schritt(t){let e=this.p;e.haar.v+=(-e.roll.v*.9-e.dreh.v*.35)*t*9,e.px.v+=(-e.dreh.v*5-e.roll.v*5-e.neig.v*6)*t*9,e.py.v+=(-e.y.v*3.4+e.nick.v*4)*t*9;for(let s in e)e[s].schritt(t);e.lose.v-=(e.y.v-this.vy)*.34,this.vy=e.y.v;let n=e.rx.v+e.x.v+e.neig.v*.6-e.kh.v*.16;e.kw.v+=(n-this.vh)*1.1,this.vh=n}stelle(t){let e=this.p,n=this.x0*3.1,s=(l,o)=>(me(t*l+o+n,4)-.5)*2;this.wurzel.position.set(this.x0+e.x.x+s(.7,3)*.012,e.y.x+s(.9,8)*.018,e.z.x);let r=ne(e.y.v*.012+e.quetsch.x,-.1,.13);this.leib.scale.set(1-r*.4,1+r,1-r*.4),this.leib.rotation.set(-e.neig.v*.003,0,e.neig.x+s(.5,1)*.02),this.kopf.rotation.set(e.nick.x+s(.8,5)*.035,e.dreh.x+s(.6,6)*.05,e.roll.x-e.neig.v*.022+s(.55,9)*.03);let a=Math.max(0,e.maul.x);this.kiefer.rotation.x=a*.52,this.backen(a*.52),this.schale.rotation.x=-a*.2,this.brauen.forEach(l=>{l.g.rotation.z=l.sx*e.braue.x+(l.sx>0?.06:-.02);let o=e.braueH.x*.07-Math.max(0,-e.braue.x)*.04;l.um?l.um.rotation.x=-o*3.2:l.g.position.y=l.y0+o}),this.weh&&(this.weh.rotation.z=e.haar.x*.32,this.weh.rotation.x=ne(e.lose.x*.7,-.12,.3)),this.lose.forEach(l=>{let o=ne(e.lose.x,-.3,.5);l.g.position.y=l.y0+Math.max(0,o)*l.hub,l.g.rotation.z=l.rz+e.haar.x*l.kipp+Math.max(0,o)*l.kipp}),this.kelle.position.y=.04+e.kh.x,this.kelle.rotation.z=this.kelleR+e.kw.x*.5,this.matten.forEach(l=>{l.m.rotation.z=e.haar.x*.5+Math.abs(e.haar.x)*l.sx*.15}),this.wackel.forEach((l,o)=>{let c=e.px.x*(.9+o*.25),h=e.py.x,f=Math.hypot(c,h);f>1&&(c/=f,h/=f),l.pu.position.x=c*l.r,l.pu.position.y=h*l.r}),this.arme.forEach((l,o)=>{let c=o?[e.rx,e.ry,e.rz]:[e.lx,e.ly,e.lz],h=Q(c[0].x+s(.8,11+o)*.012,c[1].x+s(.9,14+o)*.015,c[2].x),f=Q(l.sx*.38,.24,.1),u=f.clone().lerp(h,.5).add(Q(l.sx*.15,-.17,.05));l.arm.geometry.dispose();let p=new Ji(new Wi(f,u,h),26,.15,22);l.arm.geometry=ee(p,(_,g)=>{let m=Math.floor(g/23),b=g%23,M=(mt(b*3.3%22+m*.7)-.5)*.012+Math.sin(m*.9+b*.57)*.012;_.x+=M,_.y+=M*.6}),l.hand.position.copy(h);let d=h.clone().sub(u);l.hand.rotation.set(ne(d.z*.9,-.6,.9)+c[2].v*.02,0,-Math.atan2(d.x,Math.max(.12,d.y+.25))*.55-c[0].v*.03),l.st.rotation.set(-l.hand.rotation.x,0,-l.hand.rotation.z)})}};function Ku(i,t,e){let n=i.attributes.normal;for(let s=0;s<t;s++){let r=s,a=(e-1)*t+s,l=Q(n.getX(r)+n.getX(a),n.getY(r)+n.getY(a),n.getZ(r)+n.getZ(a)).normalize();n.setXYZ(r,l.x,l.y,l.z),n.setXYZ(a,l.x,l.y,l.z)}return i}function Rx(i){let t=new Ht,e={laenge:.02,dichte:210,schalen:14,dick:.5,haengen:.5,wirr:.35,spitze:1.25},n="#7A4826",s="#B07A44",r=(M,S,v,E=t)=>{let x=new Ht;return x.position.set(M,S,v),E.add(x),x},a=(M,S,v)=>{let E=ne(.5+.5*(M-S)/v);return Pe(S,M,E)+v*E*(1-E)},l=r(0,.36,0);{let v=new se(1,1,1,120,170,!0),E=[];ee(v,y=>{let A=(y.y+.5)*1.36-.66,T=y.x,C=-y.z,L=A-.02,D=.32,O=.05,V=Math.sqrt(ne(1-(L/.681)**2)),$=(.15+.025*ne(-A*2))*Math.min(1,V*1.5),Y=1;if(Math.abs(L)<D){let at=Math.sqrt(D*D-L*L),tt=(T/at)**2+(C/.22)**2,lt=T*O/(at*at),xt=(O/at)**2-1,Rt=lt*lt-tt*xt;if(Rt>0){let Wt=(lt+Math.sqrt(Rt))/tt;if(Wt>0){let et=T*Wt-O,Mt=Math.hypot(L,et),Dt=Math.atan2(L,et),kt=(P,N,F)=>{let z=ne((L*P+et*N)/F)*F;return Math.exp(-((Math.hypot(L-P*z,et-N*z)/.017)**4))},_t=Math.max(Math.exp(-(((Mt-.255)/.014)**4)),kt(0,1,.17),kt(.8,-.6,.12),Mt>.185&&Mt<.235&&Math.abs(Math.sin(Dt*6))<.28?.8:0)*ne(Math.abs(C)*3-.4);Y=Pe(Mt<.25?Pe(1,3.1,is(ne(Math.abs(C)*1.8))):1,.16,_t),Wt+=.02*_t,$=a($,Wt,.03)}}}for(let at of[-.17,.17])$+=.12*Math.sqrt(ne(1-((L-at)/.095)**2))*is((T-.8)/.14);$+=.07*Math.sqrt(ne(1-(L/.028)**2))*is((T-.85)/.12);for(let at of[-.2,.2])$+=.06*Math.exp(-(((L-at)/.03)**2))*is((-T-.7)/.25);E.push(Y,Y,Y),y.set(A,T*$,C*$)}),v.setAttribute("color",new Kt(E,3));let x=Ze(Qu(v,121),n,e);x.traverse(y=>{y.isMesh&&(y.material.vertexColors=!0)}),l.add(x)}let o=r(-.52,.42,0);o.add(Ze(new Mn(.115,.2,8,24).rotateZ(.75).translate(-.03,.07,0),n,e)),o.add(W(new qe(.128,.02,10,36).rotateY(At/2).rotateZ(-.8),i.garn("#A33327"),-.045,.085,0)),o.add(W(new se(.034,.034,.008,20).rotateX(At/2),i.messing,-.13,-.02,.06));let c=r(-.13,.2,0,o);c.add(Ze(ee(new Qt(.15,56,40),M=>{let S=ne(-M.x/.15),v=1-S*.46;M.x-=S*S*.2,M.z*=v*.95,M.y=M.y*v-S*.03}),n,e)),c.add(Ze(ee(new Qt(.088,32,24),M=>{M.x*=1.75,M.y*=.62}).translate(-.23,-.062,0),s,{...e,laenge:.014})),c.add(W(ee(new Qt(.042,24,18),M=>{M.y*=.85}),new he({color:"#15110F",roughness:.3,clearcoat:.6}),-.365,-.012,0));let h=[];[-1,1].forEach(M=>{c.add(W(new Qt(.027,20,16),new he({color:"#0E0B0A",roughness:.12,clearcoat:1}),-.128,.058,M*.082)),c.add(Ze(new Qt(.022,14,10).translate(-.112,.105,M*.062),s,{...e,laenge:.013}));let S=r(.03,.08,M*.118,c);S.add(Ze(ee(new Qt(.1,32,24),v=>{v.y*=1.55,v.z*=.28,v.x*=.8+.35*ne(-v.y*5)}).translate(0,-.125,M*.012),"#54301A",e)),h.push({o:S,d:M})});let f=[[-.4,.085],[-.34,-.085],[.4,.085],[.47,-.085]].map(([M,S])=>{let v=r(M,.27,S);return v.add(Ze(new Mn(.05,.13,6,20).translate(0,-.11,0),n,e)),v.add(Ze(new Qt(.058,24,18).scale(1.3,.75,1).translate(-.02,-.225,0),s,{...e,laenge:.013})),v}),u=r(.62,.42,0);u.add(Ze(ee(new Mn(.05,.34,8,20).rotateZ(At/2).translate(.17,0,0),M=>{let S=1-ne(M.x/.4)*.6;M.y=M.y*S+M.x*M.x*.35,M.z*=S}),n,e)),t.traverse(M=>{if(M.isMesh){M.userData.draussen=!0;let S=M.material=M.material.isMeshPhysicalMaterial?M.material.clone():M.material;S.userData={r:{draussen:.62,durch:S.color.clone().multiplyScalar(.5)}}}});let p=(M,S,v=0)=>new $e(v,M,S),d={weg:p(30,11,1.75),dreh:p(70,11),nick:p(80,10),hals:p(60,10),hub:p(260,11),zit:p(420,34),ohr:p(75,5),schw:p(60,7,.7),duck:p(150,11)},_=0,g=1.75,m=[[.05,()=>{d.weg.z=0}],[1.02,()=>{d.dreh.z=.9,d.hals.z=.2}],[1.22,()=>{d.zit.z=1,d.hub.v=1.5,d.dreh.z=1.15,d.ohr.v=14,d.schw.z=1.45,d.duck.v=-1.2}],[1.92,()=>{d.zit.z=0,d.schw.z=.3,d.ohr.v=-5}],[2.1,()=>{d.dreh.z=2.15,d.hals.z=.6,d.nick.z=.3}],[2.62,()=>{d.zit.z=1,d.hub.v=1.7,d.dreh.z=1.1,d.hals.z=.2,d.nick.z=-.05,d.ohr.v=14,d.schw.z=1.45}],[3.3,()=>{d.zit.z=0,d.schw.z=.5}],[4.1,()=>{d.zit.z=.8,d.hub.v=1.1,d.ohr.v=9}],[4.6,()=>{d.zit.z=0,d.dreh.z=.5}]],b={g:t,weg:1.75,hub:0,stelle(M,S){for(;m.length&&m[0][0]<=M;)m.shift()[1]();d.ohr.v+=d.zit.x*Math.sin(M*58)*60*S,d.hub.v+=d.zit.x*Math.sin(M*53)*14*S;for(let C in d)d[C].schritt(S);let v=Math.abs(d.weg.v),E=ne(v/.8),x=d.zit.x;_+=v*S/.13,b.weg=d.weg.x,b.hub=Math.max(0,d.hub.x)+Math.abs(Math.sin(_))*.025*E+x*.012*Math.abs(Math.sin(M*61));let y=Math.sin(M*57),A=Math.sin(M*41+1),T=Math.sin(M*73+2);f.forEach((C,L)=>{C.rotation.z=Math.sin(_+(L%3?At:0))*.65*E+x*.22*Math.sin(M*50+L*2),C.rotation.x=(L%2?-1:1)*-.16*x}),l.position.set(x*.02*A,.36+x*.022*y+d.duck.x*.03,0),l.rotation.z=x*.06*T+Math.sin(_*2)*.015*E,l.scale.set(1-x*.03*y,1+x*.075*y,1+x*.05*A),c.rotation.set(d.hub.x*.5,d.dreh.x,d.nick.x+x*.09*T-.05*E+Math.sin(_*2)*.03*E),o.rotation.y=d.hals.x,o.rotation.z=x*.06*A-d.hub.x*.8,h.forEach(({o:C,d:L})=>{C.rotation.x=-L*Math.max(-.12,.1+d.ohr.x*.75+x*.55),C.rotation.z=d.ohr.x*.25+x*.25*A-d.weg.v*.12}),u.rotation.z=d.schw.x+x*.25*y,u.rotation.y=.35*Math.sin(M*12)*(1-x)+x*.25*A}};return b}function Cx(i,t,e,n){let s=[],a=(_,g,m)=>{for(let b=0;b<=5;b++){let M=m+b/5*At/2;s.push([_+Math.cos(M)*.028,g+Math.sin(M)*.028])}};a(e/2-.028,-t/2+.028,-At/2),a(e/2-.028,t/2-.028,0),a(-e/2+.028,t/2-.028,At/2),a(-e/2+.028,-t/2+.028,At),s.push(s[0]);let l=420,o=s.length,c=[],h=[],f=[],u=0,p=s.map((_,g)=>(g&&(u+=Math.hypot(_[0]-s[g-1][0],_[1]-s[g-1][1])),u));for(let _=0;_<=l;_++){let g=(_/l-.5)*i,m=Math.max(0,me(g*5.3+n*9,2)-.66)*.16+Math.max(0,me(g*17+n*5,7)-.74)*.09,b=(me(g*1.4,n*3)-.5)*.018;for(let M=0;M<o;M++){let[S,v]=s[M],E=ne((S-e/2+.06)/.06),x=ne((v-t/2+.06)/.06);if(v-=m*E*x,S-=m*.8*E*x,v+=b*x+.012*Math.sin(g*1.3+n*4),c.push(g,v,S),h.push(_/l,p[M]/u*1.6),_<l&&M<o-1){let y=_*o+M;f.push(y,y+o,y+1,y+o,y+o+1,y+1)}}}let d=new Ae;return d.setAttribute("position",new Kt(c,3)),d.setAttribute("uv",new Kt(h,2)),d.setIndex(f),d.computeVertexNormals(),d}function Px(i,t){let e=(o,c={})=>new he({color:o,roughness:.7,...c}),n=(o,c,h,f=i)=>{let u=new Ht;return u.position.set(o,c,h),f.add(u),u},s=[],r={leer:1e9,jubel:new $e(0,6,5),schreck:-99},a=(o,c,h,f=.03)=>new Yn(o,c,h,4,f),l=(o,c)=>new Mn(o,c,6,16);{let o=n(4.25,3.5,-4.5),c=2.7,h=1.45,f=vn(1024,550,(y,A,T)=>{let C=y.createLinearGradient(0,0,0,T);C.addColorStop(0,"#DDE6EA"),C.addColorStop(1,"#C9CFCB"),y.fillStyle=C,y.fillRect(0,0,A,T),y.filter="blur(9px)",[[-20,330,"#B9A48C"],[300,270,"#A8AFA9"],[560,300,"#C2AE93"],[850,230,"#9FA4A6"]].forEach(([L,D,O],V)=>{y.fillStyle=O,y.fillRect(L,40+mt(V)*40,D,T),y.fillStyle="rgba(60,66,72,.55)";for(let $=0;$<3;$++)for(let Y=0;Y<2;Y++)y.fillRect(L+32+$*D*.3,110+Y*130,D*.15,74)}),y.fillStyle="#5F7355";for(let L=0;L<40;L++)y.beginPath(),y.arc(L*27,392+mt(L)*18,34+mt(L+3)*16,0,ue),y.fill();y.fillStyle="#77865F";for(let L=0;L<60;L++)y.beginPath(),y.arc(mt(L)*A,372+mt(L+9)*40,10,0,ue),y.fill();y.filter="blur(4px)",y.fillStyle="#A29D92",y.fillRect(-20,428,A+40,26),y.filter="blur(1.6px)";for(let L=0;L<8;L++){let D=128+mt(L)*22;y.fillStyle=`rgb(${D},${D-5},${D-13})`,y.fillRect(L*142-30,452,139,100)}y.filter="none";for(let L=0;L<2600;L++)y.fillStyle=`rgba(${L%2?"255,255,255":"40,36,30"},${mt(L)*.12})`,y.fillRect(mt(L*1.7)*A,452+mt(L*2.3)*98,2,2)}),u=Me(f),p=new yn({uniforms:{m:{value:u},k:r.fensterLicht={value:1.5}},vertexShader:"varying vec2 u; void main(){u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u; uniform sampler2D m; uniform float k; void main(){ gl_FragColor=vec4(texture2D(m,u).rgb*k,1.); }"});o.add(new Ve(new Qe(c,h),p));let d=t.hz("#D0CAB8","#9C9582",1,.3),_=(y,A,T,C)=>o.add(W(a(y,A,.2,.025),d,T,C,.16));_(c+.22,.15,0,h/2),_(c+.3,.17,0,-h/2),_(.15,h,-c/2,0),_(.15,h,c/2,0),_(.08,h,0,0),[-1,-.52,1].forEach(y=>o.add(W(new se(.026,.026,h,14),t.rost,y,0,.13))),[1].forEach(y=>{let A=W(new se(.026,.026,.1+.04*y,14),t.rost,.52,y*(h/2-.09),.13);A.rotation.z=.05*y,o.add(A)});let g=-h/2+.13,m=y=>{let A=new Oe({color:y,roughness:1});return A.userData.r={draussen:.8},A},b=[],M=(y,A,T)=>{let C=n(0,0,.05,o),L=[0,1].map(D=>{let O=n(0,1.35,D*-.02,C),V=W(T?l(.06,.5).translate(0,-.32,0):new se(.15,.1,.68,18).translate(0,-.3,0),m(T?"#C99478":y)),$=n(0,-.64,0,O);O.add(V),$.add(W(T?l(.052,.44).translate(0,-.29,0):Ws([new Qt(.1,16,12),new se(.1,.115,.56,18).translate(0,-.29,0)]),m(T?"#C99478":y)));let Y=W(l(.062,.15).rotateZ(At/2).translate(.07,-.64,0),m(A));return $.add(Y),{h:O,kn:$}});return T&&C.add(W(new Cs(.42,.9,24,1,!0).translate(0,1.25,0),m(T))),{g:C,hb:L,schritt:1.05,gang(D,O){L.forEach((V,$)=>{let Y=D+$*At;V.h.rotation.z=Math.sin(Y)*.48*O,V.kn.rotation.z=-Math.max(0,Math.cos(Y))*.8*O}),C.position.y=g+.03+Math.abs(Math.cos(D))*.035,C.scale.x=O,L.forEach(V=>{V.h.rotation.z*=O,V.kn.rotation.z*=O})}}},S=()=>{let y=n(0,0,.07,o),A=m("#6E4022"),T=m("#3A2316");y.add(W(l(.105,.56).rotateZ(At/2).translate(0,.24,0),A)),y.add(W(l(.08,.1).rotateZ(-.7).translate(.38,.36,0),A)),y.add(W(l(.065,.15).rotateZ(At/2-.12).translate(.53,.42,0),A)),y.add(W(new Qt(.03,10,8).translate(.67,.43,0),T)),y.add(W(new Qt(.075,14,10).scale(.7,1.45,.5).translate(.42,.36,.07),T));let C=n(-.36,.3,0,y);C.add(W(l(.022,.24).translate(0,.14,0),A));let L=[-.26,-.2,.22,.28].map((D,O)=>{let V=n(D,.18,O%2?.04:-.04,y);return V.add(W(l(.032,.08).translate(0,-.08,0),A)),V});return y.scale.setScalar(1.12),{g:y,schritt:.3,gang(D,O){L.forEach((V,$)=>{V.rotation.z=Math.sin(D+($%3?At:0))*.6}),C.rotation.z=.5+Math.sin(D*1.5)*.35,y.position.y=g+.01+Math.abs(Math.sin(D))*.015,y.scale.x=1.12*O}}},v=()=>{let y=n(0,0,.04,o),A=m("#2B2B2E"),T=[-.52,.52].map(L=>{let D=n(L,.43,0,y);D.add(W(new qe(.4,.025,8,40),A));for(let O=0;O<5;O++)D.add(W(new se(.006,.006,.78,5).rotateZ(O/5*At),A));return D});y.add(W(Ce([Q(-.52,.43,0),Q(-.1,.4,0),Q(.38,.95,0),Q(.52,.43,0)],.022,30,8),m("#9C3A2C")));let C=M("#3A4A5E","#222",0);return C.g.position.set(-.1,0,.02),y.add(C.g),{g:y,schritt:2.5,gang(L,D){T.forEach(O=>{O.rotation.z=-L}),C.hb.forEach((O,V)=>{O.h.rotation.z=.55+Math.sin(L*.8+V*At)*.4,O.kn.rotation.z=-.9-Math.sin(L*.8+V*At+.6)*.4}),C.g.position.y=.25,y.position.y=g,y.scale.x=D}}},E=[[M("#39475C","#2A1E17"),1.05,.2,1],[S(),1.02,1.05,1],[M("#7A6A50","#EDEAE0"),-.85,2.6,-1],[v(),2.5,6.3,1],[M("","#8E2A25","#46624F"),.8,7.6,1],[M("#54505A","#1C1C1E"),-1.25,10.2,-1],[S(),-1.9,12.6,-1]],x=16.5;s.push(y=>E.forEach(([A,T,C,L])=>{let D=((y-C)%x+x)%x,O=-L*2.2+T*D;A.g.visible=Math.abs(O)<2.3&&!(y-D>r.leer),A.g.position.x=O,A.gang(D*Math.abs(T)/A.schritt*At*1.15,L)}));{let y=Rx(t),A=g+.02;y.g.position.set(.33,A,.03),y.g.scale.z=.42,y.g.visible=!1,o.add(y.g),s.push((T,C)=>{y.g.visible=!!r.gast,r.gast&&(y.stelle(T-r.gast,C),y.g.position.x=.42+y.weg,y.g.position.y=A+y.hub)})}o.traverse(y=>{if(y.isMesh&&((y.material.userData.r||{}).draussen||y.userData.draussen)){let A=[new dn(Q(1,0,0),-(4.25-c/2)),new dn(Q(-1,0,0),4.25+c/2),new dn(Q(0,-1,0),3.5+h/2)];y.material.clippingPlanes=A,y.castShadow=y.receiveShadow=!1}})}{i.add(W(a(13,.1,.78,.02),t.leiste,0,1.06-.1,-3.75)),[-3.6,-.9,2.9].forEach(v=>{let E=W(a(.09,.5,.6,.02),t.rost,v,.68,-3.85);i.add(E)}),[-.11,.11].forEach(v=>{let E=W(new on(13,.026,.026),t.blech,0,1.04,-3.75+v);E.rotation.x=At/4,i.add(E)});{let E=new di(new on(.06,.02,.34),t.brett,78),x=new ce;for(let y=0;y<78;y++)x.makeTranslation(-6.4+y*.166,1.06-.042,-3.75),E.setMatrixAt(y,x);E.receiveShadow=!0,i.add(E)}let h=n(0,1.06+0,-3.75),f=e("#8E2F26",{roughness:.4,clearcoat:.3}),u=e("#1D1E20",{roughness:.45}),p=[],d=[],_=(v,E,x)=>E.forEach(y=>[-1,1].forEach(A=>{let T=W(new se(x,x,.03,22).rotateX(At/2),f,y,x,A*.125),C=n(y,x,A*.125,v);T.position.set(0,0,0),C.add(T),C.add(W(new on(x*1.5,.014,.034),t.blech)),p.push([C,x])}));h.add(W(a(1,.08,.26,.02),f,0,.16,0)),h.add(W(new se(.135,.135,.62,30).rotateZ(At/2),u,.14,.33,0)),h.add(W(new se(.045,.07,.2,18),u,.34,.53,0)),h.add(W(new Qt(.06,16,12),t.messing,.08,.48,0)),h.add(W(a(.34,.42,.28,.02),u,-.33,.4,0)),h.add(W(a(.42,.035,.34,.015),f,-.33,.63,0)),h.add(W(new se(.04,.04,.03,16).rotateZ(At/2),new Wn({color:new Vt("#FFE0A8").multiplyScalar(2)}),.47,.36,0)),_(h,[-.3,-.05,.2],.1),_(h,[.4],.06),[["#3E5A48",0],["#B98B3A",1],["#3C5877",2],["#7D3A32",0]].forEach(([v,E],x)=>{let y=n(0,1.06,-3.75);y.add(W(a(.8,.07,.27,.02),u,0,.15,0)),_(y,[-.25,.25],.07);let A=e(v,{roughness:.5});if(E===0){y.add(W(a(.76,.26,.27,.015),A,0,.3,0));for(let T=0;T<9;T++)y.add(W(new Qt(.07,14,10),x?e("#C9A24B"):e("#4E6B2C",{roughness:.35}),-.27+T*.068,.44+mt(T+x)*.04,(mt(T)-.5)*.13))}E===1&&(y.add(W(new se(.14,.14,.7,26).rotateZ(At/2),A,0,.33,0)),y.add(W(new se(.04,.04,.06,14),t.blech,0,.49,0))),E===2&&(y.add(W(a(.74,.36,.29,.02),A,0,.36,0)),y.add(W(a(.8,.04,.34,.02),u,0,.55,0)),[-.22,0,.22].forEach(T=>y.add(W(new Qe(.13,.14),new Wn({color:"#F0CE8C"}),T,.39,.147)))),d.push(y)});let m=new di(new Qt(.08,14,10),new Oe({color:"#D8D4CA",roughness:1,transparent:!0,opacity:.32,depthWrite:!1}),26);m.frustumCulled=!1,i.add(m);let b=new ce;r.weg=3.2;let M=15.5,S=v=>-7.6+(v%M+M)%M;s.push((v,E)=>{r.weg+=E*(1.05+2.1*ne(r.jubel.x,0,1.2));let x=r.weg;h.position.x=S(x),h.position.y=1.06+.004*Math.sin(x*31),d.forEach((y,A)=>{y.position.x=S(x-1-A*.88),y.position.y=1.06+.004*Math.sin(x*29+A*2),y.rotation.z=.006*Math.sin(x*13+A)}),p.forEach(([y,A])=>{y.rotation.z=-x/A});for(let y=0;y<26;y++){let A=(v*1.6+y/26)%1,T=x-A*(.9+r.jubel.x),C=.5+A*2.3;b.makeScale(C,C,C),b.setPosition(S(T)+.34,1.06+.68+A*.75+Math.sin(y*5+v)*.03,-3.75+Math.sin(y*2.7)*.05*A),A>.93&&b.makeScale(0,0,0),m.setMatrixAt(y,b)}m.instanceMatrix.needsUpdate=!0})}{let o=n(1.66,-.12,-3.05),c=e("#D9D7CE",{roughness:.32,clearcoat:.5});o.add(W(a(1.5,1.95,1,.06),c)),o.add(W(a(1.4,.26,.03,.01),e("#B9BDBB",{roughness:.5}),0,.8,.5)),o.add(W(new se(.085,.085,.07,28).rotateX(At/2),e("#33373A"),.48,.8,.54)),[0,1,2].forEach(m=>o.add(W(a(.09,.06,.03,.01),e(["#A83A2E","#E3DFD2","#E3DFD2"][m]),-.05+m*.14,.8,.52)));let h=new Wn({color:"#E8A33A"});o.add(W(new Qt(.022,10,8),h,-.3,.8,.52)),o.add(W(a(.42,.15,.03,.01),c,-.46,.8,.515)),o.add(W(new qe(.47,.075,16,60),e("#A9ADAC",{metalness:.8,roughness:.3}),0,.1,.51)),o.add(W(new fi(.45,48),e("#16181A",{roughness:.5}),0,.1,.505));let f=n(0,.1,.53,o),u=["#8E4A3C","#B5A272","","#D8D2C2","#5F7046","#96707A","#4C6A80"].map((m,b)=>{let M=b/7*ue,S=W(ee(new Qt(.2,40,30),v=>{let E=v.clone().multiplyScalar(8).addScalar(b*3),x=Math.abs(Li(E))+.5*Math.abs(Li(E.multiplyScalar(2.2)));v.multiplyScalar(1.12-.62*x)}),m?t.filz(m):t.tuch);return S.scale.set(1.15,.85+mt(b)*.3,.6),f.add(S),{o:S,a:M,r:.2+mt(b)*.06}}),p=W(new Qt(.62,36,12,0,ue,0,.8).rotateX(At/2).scale(1,1,.5).translate(0,.1,.37),e("#DCE6E8",{transparent:!0,opacity:.13,roughness:.05,clearcoat:1}));p.castShadow=!1,o.add(p),o.add(W(a(.09,.24,.07,.02),e("#33373A"),.54,.1,.56));let d=0,_=o.position.y,g=o.position.x;s.push((m,b)=>{let M=ne(r.jubel.x,0,1.3),S=2.6+17*M;d+=S*b,u.forEach((E,x)=>{let y=E.a-d,A=1-M,T=E.r+.07*M,C=Math.sin(y);E.o.position.set(Math.cos(y)*T,Math.sin(y)*T-.06*A*Math.max(0,C)*Math.abs(Math.sin(d*1.3+x)),0),E.o.rotation.z=y*1.4});let v=.006+.032*M;o.position.set(g+Math.sin(m*47)*v,_+Math.abs(Math.sin(m*39))*v,o.position.z),o.rotation.z=Math.sin(m*43)*v*.5,h.color.set(m%1<.5?"#E8A33A":"#4A3416")})}{let o=n(-1.88,.1,-3);o.rotation.y=.16;let c=t.hz("#8A5A33","#54321A",.8,.8,.4);o.add(W(a(1.45,1.05,.8,.05),c));let h=vn(192,144),f=Me(h),u=h.getContext("2d");o.add(W(a(1.02,.82,.04,.08),e("#23201C",{roughness:.5}),-.15,.02,.4));let p=new Ve(ee(new Qe(.9,.7,20,16),_=>{_.z=.07*(1-(_.x/.5)**2*.6-(_.y/.4)**2*.6)}),new Wn({map:f,color:new Vt("#fff").multiplyScalar(1.15)}));p.position.set(-.15,.02,.41),o.add(p),[.26,.06].forEach(_=>o.add(W(new se(.06,.065,.06,20).rotateX(At/2),e("#C9BFA6"),.54,_,.42)));for(let _=0;_<5;_++)o.add(W(new on(.18,.014,.02),e("#2A211A"),.54,-.14-_*.05,.405));[-1,1].forEach(_=>{let g=W(new se(.008,.012,.95,8).translate(0,.47,0),t.blech,-.1,.52,0);g.rotation.z=_*.55-.1,o.add(g)});let d=new Ds("#9FC7B0",1.6,3.2,1.8);d.position.set(-.1,.1,.9),o.add(d),r.malen=(_=>{u.fillStyle="#3F7A3E",u.fillRect(0,0,192,144);for(let M=0;M<8;M++)u.fillStyle=M%2?"#488746":"#3F7A3E",u.fillRect(((M*40-_*14)%320+320)%320-40,0,40,144);u.strokeStyle="#DDE8D6",u.lineWidth=2;let g=150-_*14%320;u.beginPath(),u.moveTo(g,0),u.lineTo(g,144),u.stroke(),u.beginPath(),u.arc(g,72,26,0,ue),u.stroke();let m=96+58*(me(_*.7,2)-.5)*2,b=72+40*(me(_*.8,5)-.5)*2;for(let M=0;M<12;M++){let S=18+M%6*32,v=Pe(S,m,.25+.5*mt(M))+9*(me(_*1.3,M)-.5),E=Pe(20+mt(M+7)*105,b,.3)+9*(me(_*1.2,M+20)-.5);u.fillStyle=M%2?"#C7382C":"#F1EFE2",u.fillRect(v-3,E-5,6,8),u.fillStyle="#1b1b1b",u.fillRect(v-3+2*Math.sin(_*9+M),E+3,3,4)}u.fillStyle="#fff",u.fillRect(m,b,4,4),u.fillStyle="rgba(0,0,0,.16)";for(let M=0;M<144;M+=4)u.fillRect(0,M,192,1.6);u.fillStyle="rgba(255,255,255,.09)",u.fillRect(0,_*45%190-30,192,22),mt(Math.floor(_*12))>.93&&(u.fillStyle="rgba(230,240,230,.45)",u.fillRect(0,mt(Math.floor(_*30))*140,192,12)),f.needsUpdate=!0,d.intensity=1.4+me(_*7)*.6})}{let c=u=>4.02-.1*Math.cos((u+3.6)/2.4*At/2)+.1,h=[];for(let u=0;u<=16;u++){let p=-6.4+u*.36;h.push(Q(p,c(p),-3))}i.add(W(Ce(h,.014,60,6),t.garn("#B9A57C")));let f=(u,p,d)=>{let _=n(u,c(u),-3),g=40,m=[Q(0,0,0),Q(0,-.3,0),Q(.01,-.62,0),Q(.09,-.8,0),Q(.27,-.87,0),Q(.4,-.88,0)],b=W(ee(new Ji(new Vi(m),g,.125,18),S=>{S.z*=.32,S.x+=.012*Math.sin(S.y*14)}),p);_.add(b),_.add(W(new Qt(.125,18,12).scale(1,1,.32),p,.4,-.88,0));let M=W(a(.05,.24,.06,.01),t.leiste,0,.02,.02);return _.add(M),s.push(S=>{let v=me(S*.55,d)-.4,E=r.jubel.x;_.rotation.x=v*.4,_.rotation.z=.1*Math.sin(S*1.4+d*2)*(.6+v)+.12*E*Math.sin(S*9+d),_.rotation.y=.25*Math.sin(S*.8+d)}),_};f(-4.5,t.wolle("#5E7F35",1,3,7),1),f(-3.75,t.wolle("#B0A894",1,3,9),2),f(-3.05,t.wolle("#A9453A",1,3,7),3),f(-2.3,t.wolle("#44617C",1,3,9),4)}{let o=n(3.55,-.6,-4.1);o.rotation.z=-.1,o.add(W(new se(.035,.035,3,12).translate(0,1.2,0),t.loeffel)),o.add(W(a(.95,.13,.2,.03),t.leiste,0,2.75,0));for(let f=0;f<26;f++)o.add(W(new fi(.014,8),t.stift,-.42+f%13*.07,2.72+Math.floor(f/13)*.055,.102));let c=vn(256,360,f=>{f.fillStyle="#E9E4D4",f.fillRect(0,0,256,360),f.fillStyle="#2A2522",f.font=`400 34px ${gi}`,f.textAlign="center",f.fillText("Hausordnung",128,54);for(let u=0;u<11;u++)f.fillRect(28,88+u*22,130+mt(u)*70,6)}),h=W(ee(new Qe(.75,1.05,10,14),f=>{f.z=.03*f.y*f.y+.03*Math.max(0,-f.y-.3)}),e("#fff",{map:Me(c),side:ze,roughness:.95}),-3.35,3,-4.5);h.rotation.z=-.04,i.add(h)}{let o=n(0,4.5,-4.02),c=e("#8B7E74",{roughness:1}),h=n(0,0,0,o);h.add(Ze(ee(new Qt(.17,28,20),_=>{_.x*=1.5,_.y*=.95,_.x>.1&&(_.y*=1-(_.x-.1)*1.2,_.z*=1-(_.x-.1)*1.3)}).translate(0,.15,0),"#8B7E74",{laenge:.035,schalen:6,dichte:60,dick:.55})),[-1,1].forEach(_=>{h.add(W(new Qt(.09,18,12).scale(.4,1,1),e("#C99A8C"),.1,.33,_*.1)),h.add(W(new Qt(.02,10,8),t.stift,.22,.2,_*.06))}),h.add(W(new Qt(.022,10,8),e("#B9766C"),.275,.14,0));let f=W(Ce([Q(-.22,.1,0),Q(-.42,.06,.04),Q(-.62,.14,-.03),Q(-.8,.08,.02)],.013,24,6),e("#B98E82"));h.add(f);let u=[-.12,.1].map(_=>{let g=n(_,.05,0,o);return g.add(W(l(.02,.05),c)),g}),p=-5.2,d=1;s.push((_,g)=>{let m=_-r.schreck,b=m>0&&m<1.6,M=me(_*.55,31),S=b?5.2:M>.47?1.5:0;p>5.6&&(d=-1),p<-5.6&&(d=1),p+=d*S*g;let v=_*(b?60:32);o.position.x=p,o.scale.x=d,o.position.y=4.49+(S?Math.abs(Math.sin(v))*.03:0),h.rotation.z=S?.04*Math.sin(v):.42+.05*Math.sin(_*7),u.forEach((E,x)=>{E.rotation.z=S?Math.sin(v+x*At)*.8:0}),f.rotation.y=.3*Math.sin(_*3)})}return r.schritt=(o,c)=>{r.jubel.schritt(o),r.jubel.z=Math.max(0,r.jubel.z-o*.42),s.forEach(h=>h(c,o))},r}var Pc=(i,t)=>{let n=(1-Math.exp(-t*8))/8,s=ne(t*2-.3);return Q(i.p.x+i.v.x*n+Math.sin(t*3.1+i.r)*.16*s,i.p.y+i.v.y*n-i.g*Math.max(0,t-n)/8+Math.sin(t*6.2+i.r*2)*.03*s,i.p.z+i.v.z*n)};function Ix(i,t,e,n,s){if(t!=="5"){i.font=`400 ${s*1.5}px ${gi}`,i.fillText(t,e,n+s*.08);return}let r=i.fillStyle,a=l=>{for(let o=0;o<3;o++)i.lineWidth=s*(.17-o*.02),i.beginPath(),l.forEach(([c,h,f,u,p,d],_)=>{let g=o*s*.008;_?p===void 0?i.lineTo(e+c*s+g,n+h*s-g):i.bezierCurveTo(e+c*s,n+h*s,e+f*s,n+u*s,e+p*s+g,n+d*s-g):i.moveTo(e+c*s+g,n+h*s-g)}),i.stroke()};i.strokeStyle=r,i.lineCap="square",i.lineJoin="miter",a([[-.2,-.47],[.29,-.5]]),a([[-.2,-.47],[-.23,-.06]]),i.lineCap="round",a([[-.23,-.05],[-.05,-.17,.33,-.16,.32,.17],[.31,.5,-.1,.55,-.3,.37]])}function ju(i,t,e,n,s){for(let r=0;r<n;r++){let a=mt(r+s)*t,l=mt(r+s+50)*e,o=13+mt(r+3)*9;i.save(),i.translate(a,l),i.rotate(mt(r+8)*3),i.strokeStyle=`rgba(70,45,25,${.07+mt(r+2)*.09})`,i.lineWidth=1.6;for(let c=1;c<7;c++)i.beginPath(),i.ellipse(0,0,o*c/7,o*1.4*c/7,0,.3,5.9),i.stroke();i.restore()}for(let r=0;r<n/2;r++){let a=mt(r+s+90)*t,l=mt(r+s+70)*e,o=30+mt(r)*90,c=i.createRadialGradient(a,l,0,a,l,o);c.addColorStop(0,"rgba(84,54,28,.13)"),c.addColorStop(.8,"rgba(84,54,28,.10)"),c.addColorStop(1,"rgba(84,54,28,0)"),i.fillStyle=c,i.fillRect(a-o,l-o,2*o,2*o)}}var Qo=class{constructor(t,e,n){Ko=7;let s=Gr();this.t=0,this.plan=[],this.kam=[],this.wackel=new $e(0,420,15),this.strom=new $e(1,700,34),this.himmel=new $e(1,9,5);let r=this.r=new Zo({canvas:t,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});r.setSize(e,n,!1),r.localClippingEnabled=!0,r.shadowMap.enabled=!0,r.shadowMap.type=Gl,r.toneMapping=Cr,r.toneMappingExposure=1.02;let a=this.sz=new Gi;a.background=new Vt("#0B0A09"),a.environment=new Hs(r).fromScene(Mx(),.03).texture,a.environmentIntensity=.55,this.k=new Ke(20,e/n,1,60),this.birneOrt=Q(-4.3,5.6,6.1);{let d=this.birneLicht=new $i("#FFD9B2",215,0,.56,.85,1.6);d.position.copy(this.birneOrt),d.target.position.set(.1,1.1,0),d.castShadow=!0,d.shadow.mapSize.set(2048,2048),d.shadow.bias=-6e-4,d.shadow.normalBias=.02,d.shadow.camera.near=4,d.shadow.camera.far=20,a.add(d,d.target)}{let d=new $i("#A9CDF0",520,0,.8,.9,1.5);d.position.set(6.8,7.2,-3.6),d.target.position.set(-.5,1,.4),d.userData.himmel=!0,a.add(d,d.target);{let _=new $i("#FFD9AE",46,0,.75,1,1.4);_.position.set(-1.5,6.4,.4),_.target.position.set(.4,1,-4.4),a.add(_,_.target)}a.add(new Er("#7488A6","#5A4030",.34))}{let[d,_]=Ax(),g=new he({map:Me(d,!0,4.6,2.9),bumpMap:Me(_,!1,4.6,2.9),bumpScale:1.7,color:"#A9A296",roughness:.97});a.add(W(new Qe(22,11),g,0,2.4,-4.6));let m=new he({color:"#8E8A80",roughness:.6}),b=W(Ce([Q(-11,4.35,-4.1),Q(-1,4.3,-4.1),Q(4,4.36,-4.1),Q(11,4.3,-4.1)],.15,60,20),m);a.add(b),[-5.2,-.6,3.1].forEach(v=>{a.add(W(new qe(.17,.03,10,30).rotateY(At/2),s.rost,v,4.32,-4.1))}),a.add(W(Ce([Q(-3.9,7,-4.2),Q(-3.85,2,-4.2),Q(-3.9,-4,-4.2)],.09,30,16),s.rost));let M=new Ht;M.position.set(-1.1,2.62,-4.1),a.add(M),M.add(W(new Yn(4.6,.1,.7,3,.02),s.leiste));let S=v=>new he({color:v,roughness:.12,clearcoat:1});["#8E2F1E","#C98A2B","#5E6B2A","#7A2638","#D0A24A","#4C5A2B"].forEach((v,E)=>{let x=-1.95+E*.62+(mt(E)-.5)*.12,y=.52+mt(E+5)*.24;M.add(W(ee(new se(.2,.2,y,36,8),A=>{A.y>y*.3&&(A.x*=.88,A.z*=.88)}),S(v),x,.05+y/2,0)),M.add(W(new se(.19,.19,.08,30),E%2?s.blech:new he({color:"#A8342B",roughness:.4}),x,.09+y,0)),M.add(W(new se(.203,.203,y*.4,36,1,!0,-.6,1.2),s.papier,x,.05+y*.42,0))}),M.add(W(new Yn(.62,.5,.5,3,.02),new Oe({map:Me(Ic(256,256)),roughness:1}),1.95,.3,0))}this.hinten=Px(a,s);{let d=this.waage=new Ht;d.position.set(.55,4.1,-2.6),a.add(d);let _=s.blech;d.add(W(Ce([Q(0,.1,0),Q(.09,.2,0),Q(.02,.32,0),Q(-.08,.24,0)],.014,24,8),_)),d.add(W(Ce([Q(0,.1,0),Q(0,-.02,0),Q(.5,-.2,0),Q(1.12,-.44,0),Q(1.16,-.52,0),Q(1,-.53,0),Q(0,-.51,0),Q(-1,-.53,0),Q(-1.16,-.52,0),Q(-1.12,-.44,0),Q(-.5,-.2,0),Q(0,-.02,0)],.014,120,8),_)),this.dosen=[-1,1].map(g=>{let m=new Ht;m.position.set(g*1.05,-.52,0),d.add(m),[-1,1].forEach(S=>m.add(W(Ce([Q(0,0,0),Q(S*.1,-.3,0),Q(S*.19,-.62,0)],.009,10,5),s.garn("#B9A57C"))));let b=ee(new se(.2,.2,.42,48,24,!0),S=>{let v=Math.abs(S.y)<.13?1+.025*Math.sin(S.y*95):1;S.x*=v,S.z*=v}),M=s.blech.clone();return M.side=ze,m.add(W(b,M,0,-.83,0)),m.add(W(new se(.203,.203,.24,48,1,!0),new he({color:g<0?"#A93A2C":"#C8B27C",roughness:.75}),0,-.83,0)),m})}{let d=this.bank=new Ht;a.add(d);let _=[[.045,.1,.3,.9],[.355,.1,.645,.9],[.7,.1,.955,.9]],[g,m]=wx(1536,448,_),b=new he({map:Me(g),bumpMap:Me(m,!1),bumpScale:3,roughness:.42,clearcoat:.22,clearcoatRoughness:.5}),M=9,S=2.62,v=new Qe(M,S,360,110),E=(A,T)=>{let C=0;for(let[L,D,O,V]of _){let $=Math.min((A-L)*M,(O-A)*M,(T-D)*S,(V-T)*S);$>0&&(C=Math.max(C,ne($/.05)*.09-ne(($-.14)/.1)*.045))}return-C};ee(v,A=>{A.z=E(A.x/M+.5,.5-A.y/S)});let x=W(v,b,.05,-1.4,1.24);x.rotation.z=-.006,d.add(x),d.add(W(new on(M,S,.1),s.brett,.05,-1.4,1.1)),[[0,.03,.87,.56,.004],[.1,.035,1.32,.3,-.006]].forEach(([A,T,C,L,D])=>{let O=W(Cx(9.55,.13,L,C),s.brett,A,T-.08,C);O.rotation.z=D,d.add(O)});for(let A of[-4.4,-4.15,4.2,4.5])d.add(W(new se(.035,.035,.02,14),s.rost,A,0,1.32));let y=new Ht;y.position.set(4.2,-1.32,1.3),y.rotation.z=At/2+.02,d.add(y),y.add(W(new Yn(.24,.95,.035,4,.015),s.messing)),y.add(W(new se(.045,.045,.2,20).rotateX(At/2),s.messing,0,.2,.1)),y.add(W(Ce([Q(0,.2,.2),Q(-.2,.2,.22),Q(-.45,.17,.2),Q(-.52,.13,.17)],.042,24,12),s.messing)),y.add(W(new Mn(.024,.07,4,10),s.stift,0,-.22,.012)),[-.42,.42].forEach(A=>y.add(W(new Qt(.024,10,8),s.rost,0,A,.02))),this.schilder=[-2.72,.02,2.62].map((A,T)=>{let C=vn(1024,220),L=Me(C),D=ee(new Qe(1.95,.42,60,8),V=>{Math.abs(V.x)>.97&&(V.x+=(mt(Math.round(V.y*40)+T*9)-.5)*.06),V.z=.008*Math.sin(V.x*9+T)+.006*Math.sin(V.y*20+V.x*5)}),O=W(D,new he({map:L,roughness:.72,side:ze}),A+.05,-.52+mt(T)*.05,1.26);return O.rotation.z=(mt(T+4)-.5)*.09,a.add(O),{c:C,t:L}})}this.leine=d=>4.62-.16*Math.cos(d/6*1.5)+.16;{let d=[];for(let _=0;_<=24;_++){let g=-7+_*14/24;d.push(Q(g,this.leine(g),2.05))}a.add(W(Ce(d,.022,90,8),s.garn("#C9BFA0")))}this.auf=new $e(0,16,6.2);let l=[new Yn(.055,.36,.045,3,.012).rotateX(.09).translate(0,0,.032),new Yn(.055,.36,.045,3,.012).rotateX(-.09).translate(0,0,-.032)],o=new qe(.034,.011,8,18).rotateY(At/2);this.vor=[-1,1].map(d=>{let _=W(new Qe(1,1,220,70),s.laken);_.userData.u=_.geometry.attributes.uv.array.slice(),a.add(_);let g=[];for(let m=0;m<8;m++){let b=new Ht;l.forEach(M=>b.add(W(M,s.leiste))),b.add(W(o,s.blech)),b.rotation.z=(mt(m+d)-.5)*.3,a.add(b),g.push(b)}return{sx:d,o:_,kl:g}}),this.vorhang();{let d=new Ht;d.position.set(0,-3.2,0),this.lampe=new Ht,this.lampe.position.set(-3.45,7.3,1.1),this.lampe.add(d),a.add(this.lampe),this.pendel=new $e(0,8.5,.75),d.add(W(new se(.014,.014,3,8),s.stift,0,1.75,0)),d.add(W(new se(.075,.09,.22,20),s.stift,0,.2,0));let _=new Ve(ee(new Qt(.175,48,32),m=>{if(m.y>0){m.y*=1.35;let b=1-m.y*1.6;m.x*=b,m.z*=b}}),new yn({uniforms:{st:Un.uStrom},vertexShader:"varying vec3 p,n; void main(){ p=position; n=normalize(normalMatrix*normal); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 p,n; uniform float st; void main(){ float f=abs(normalize(n).z),d=length(vec2(max(abs(p.x)-.055,0.),p.y-.015-.02*cos(p.x*28.))); vec3 c=vec3(1.,.50,.17)*(.30+.55*f)+vec3(1.,.66,.33)*1.9*exp(-d/.045)+vec3(1.,.84,.6)*13.*exp(-pow(d/.017,2.)); gl_FragColor=vec4(c*st*st,1.); }"}));d.add(_),this.motten=[0,1,2].map(()=>{let m=new Ht;return[-1,1].forEach(b=>{let M=W(new fi(.05,10).scale(1,.7,1).translate(b*.045,0,0),new Oe({color:"#B8A88E",side:ze,roughness:1}));m.add(M)}),d.add(m),m});let g=new Ds("#FFB566",15,9,1.8);d.add(g)}this.tafel=new Ht,this.tafel.scale.setScalar(.93),a.add(this.tafel),this.tf={y:new $e(4.4,62,12.2),rz:new $e(0,26,2.1),rx:new $e(0,30,2.4)},this.tafelC=vn(2048,700),this.tafelT=Me(this.tafelC),this.brettP=Ic(2048,700);let c=new Oe({map:Me(Pn(256,32,(d,_)=>{let g=Math.abs(d*32%1-.5)*2;return _<.14||_>.86||Math.abs(_-.14-g*.72)<.13?[176,138,95]:[62,44,28]}),!0,3,1),roughness:1}),h=5.6,f=1.86;{let d=new on(h,f,.075,60,20,1);ee(d,_=>{_.z+=.035*Math.sin(_.x*1.1+.6)+.02*Math.sin(_.y*2)-.05*Math.max(0,_.x-2.35)*Math.max(0,_.y-.4),_.x<-2.6&&_.y<-.8&&(_.z+=.06)}),this.brett=W(d,[c,c,c,c,new he({map:this.tafelT,roughness:.96}),new Oe({color:"#A67F54",roughness:1})],0,-1.42,0),this.tafel.add(this.brett)}[-2.2,2.32].forEach((d,_)=>{this.tafel.add(W(Ce([Q(d+.03,3,0),Q(d,0,0),Q(d,-.42,0)],.016,16,7),s.garn("#B9A57C")));let g=new Ht;l.forEach(m=>g.add(W(m,s.leiste))),g.add(W(o,s.blech)),g.position.set(d,-.5,.04),g.rotation.z=_?.12:-.07,g.scale.setScalar(1.25),this.tafel.add(g)}),this.flecken=new Ht,this.brett.add(this.flecken);{let d=this.deckel=new Ht;this.dk={x:new $e(5.5,34,5.2),h:new $e(-1.02,26,8),dr:new $e(0,24,1.9)},a.add(d);let _=new he({color:"#D8D2C0",roughness:.3,clearcoat:.7,clearcoatRoughness:.15}),g=[[0,.1],[.2,.1],[.42,.075],[.56,.03],[.6,0],[.64,0],[.645,-.02],[.6,-.025]].map(M=>new dt(...M)),m=new Yi(g,80).rotateX(At/2);_.side=ze,d.add(W(m,_,0,-.75,0)),d.add(W(new qe(.635,.022,12,90),new he({color:"#24406A",roughness:.3,clearcoat:.6}),0,-.75,-.01)),this.dkC=vn(512,512),this.dkT=Me(this.dkC);let b=W(ee(new Zi(0,.555,72,14),M=>{let S=Math.hypot(M.x,M.y);M.z=.106-.025*(S/.42)**2-.034*ne((S-.42)/.14)**1.5}),new he({map:this.dkT,roughness:.8}),0,-.75,0);b.castShadow=!1,d.add(b),d.add(W(Ce([Q(0,5,0),Q(0,.5,0),Q(0,-.12,.02)],.015,12,6),s.garn("#B9A57C"))),d.scale.setScalar(1.06),d.visible=!1}this.saft=new he({color:"#7A1006",roughness:.22,clearcoat:.8,clearcoatRoughness:.12}),this.tomate=new Ht,this.tomate.add(W(ee(new Qt(.16,40,28),d=>{let _=Math.atan2(d.z,d.x),g=1+.05*Math.cos(_*5)+.02*Math.cos(_*3+1);d.x*=g,d.z*=g,d.y*=.82}),new he({color:"#B32814",roughness:.3,clearcoat:.6})));for(let d=0;d<5;d++){let _=d*1.257,g=W(new Cs(.022,.13,5),s.filz("#4A6B2A"),Math.cos(_)*.05,.135,Math.sin(_)*.05);g.rotation.set(Math.sin(_)*1.35,0,-Math.cos(_)*1.35),this.tomate.add(g)}this.tomate.visible=!1,this.tomate.scale.setScalar(1.2),a.add(this.tomate);let u=(d,_,g)=>{let m=new di(d,_,g);return m.frustumCulled=!1,m.castShadow=!0,m.count=0,a.add(m),{m,n:g,teile:[]}};this.tropfen=u(new Qt(.036,12,10),this.saft,60),this.konf=u(ee(new fi(.05,14),d=>{d.z=d.x*d.x*3}),new Oe({roughness:.95,side:ze}),380),this.konf.m.castShadow=!1;let p=["#EDE8DA","#EDE8DA","#D8CFB8","#C8584A","#7FA0B0","#D9B65A","#EDE8DA","#8FA37A"].map(d=>new Vt(d));for(let d=0;d<380;d++)this.konf.m.setColorAt(d,p[d%8]);this.puppen=[],this.blasen=[],this.staub(a),this.tonliste=[],this.lampen=[],a.traverse(d=>{d.isLight&&(d.userData.i=d.intensity,this.lampen.push(d))}),this.verraumen(),this.nach(e,n)}verraumen(){this.sz.traverse(t=>{t.isMesh&&[].concat(t.material).forEach(e=>vx(e,e.userData.r))})}staub(t){let n=[],s=[];for(let l=0;l<260;l++){let o=.4+mt(l)*5.2;n.push(4.25-.6/.505*o*.505+(mt(l+40)-.5)*2.5,3.5-.62*o+(mt(l+80)-.5)*1.35,-4.4+.505*o),s.push(mt(l+7),mt(l+9))}let r=new Ae;r.setAttribute("position",new Kt(n,3)),r.setAttribute("q",new Kt(s,2)),this.staubU={t:{value:0},h:{value:720},hi:Un.uHimmel};let a=new dr(r,new yn({uniforms:this.staubU,transparent:!0,depthWrite:!1,blending:Rr,vertexShader:"attribute vec2 q; uniform float t,h; varying float a; void main(){ vec3 p=position+vec3(sin(t*.23+q.x*40.)*.16,mod(q.y-t*.02,1.)*.3-.15,cos(t*.19+q.y*40.)*.12); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); float s=(.006+.012*q.x*q.x)*projectionMatrix[1][1]*h/gl_Position.w*.5; a=min(1.,s*s/4.)*(.35+.65*pow(.5+.5*sin(t*(.6+q.x)+q.y*60.),3.)); gl_PointSize=max(2.,s); }",fragmentShader:"varying float a; uniform float hi; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(vec3(.7,.86,1.)*hi*1.5,a*smoothstep(.5,.1,d)); }"}));a.frustumCulled=!1,t.add(a)}guete(t,e,n){let s={hoch:1,mittel:.8,spar:.66,film:1}[t];this.stufe=t,e=Math.round(e*s),n=Math.round(n*s),this.r.setSize(e,n,!1),this.k.aspect=e/n,this.nach(e,n,t),this.istWarm=!1}nach(t,e,n="hoch"){let s=n==="film",r={hoch:64,mittel:36,spar:14,film:22}[n],a={hoch:16,mittel:12,spar:8,film:10}[n],l={hoch:10,mittel:8,spar:5,film:6}[n];this.proben={hoch:12,mittel:8,spar:0,film:4}[n],this.ruhig=n==="hoch"||n==="mittel",Un.uTaps.value.set(...{hoch:[10,20],mittel:[8,14],spar:[5,8],film:[6,8]}[n]);let o=(D,O,V=1,$=Cn)=>{let Y=new xn(Math.max(2,Math.round(t*V)),Math.max(2,Math.round(e*V)),{type:$,samples:D,depthBuffer:!!O});return O&&(Y.depthTexture=new qn(t,e,Rn)),Y};this.ziele&&this.ziele.forEach(D=>D.dispose()),this.A=o(s?0:n==="spar"?2:4,!0),this.B=o(0),this.C=o(0),this.O=o(0,!1,.5),this.H=this.ruhig?[o(0),o(0)]:[],this.E=[.25,.25,.0625,.0625].map(D=>o(0,!1,D)),this.S=s?o(0,!1,1,tn):null,this.ziele=[this.A,this.B,this.C,this.O,...this.H,...this.E,this.S].filter(Boolean),this.vorher=null;let c="varying vec2 u; void main(){u=uv; gl_Position=vec4(position.xy,0.,1.);}",h=(D,O,V={})=>new yn({uniforms:D,vertexShader:c,fragmentShader:O,depthTest:!1,depthWrite:!1,toneMapped:!1,...V}),f=D=>({value:D&&D.texture}),u=D=>({value:D}),p=u(new dt(1/t,1/e)),d=this.nf=u(new dt(1,60)),_={value:this.A.depthTexture},g=Un.uSaat,m=u(new ce),b=u(new ce),M=u(Q(0,0,0)),S=u(.17),v={D:_,px:p,nf:d,sa:g,zur:m,vor:b},E=`varying vec2 u; uniform vec2 px,nf; uniform sampler2D D,F; uniform float sa; uniform mat4 zur,vor; float zz(vec2 p){float d=texture2D(D,p).x*2.-1.; return 2.*nf.x*nf.y/(nf.y+nf.x-d*(nf.y-nf.x));} float ig(vec2 p){return fract(52.9829189*fract(dot(p+5.588238*sa,vec2(.06711056,.00583715))));} vec3 welt(vec2 p,float d){vec4 a=zur*vec4(vec3(p,d)*2.-1.,1.); return a.xyz/a.w;}
`;this.pAO=h({...v,tf:S},E+`uniform float tf; void main(){ float z=zz(u); vec2 r0=vec2(px.x/px.y,1.); float rad=min(.42/(z*tf*2.),.22); vec2 dx=vec2(px.x*1.5,0.),dy=vec2(0.,px.y*1.5); float zx=abs(zz(u+dx)-z)<abs(z-zz(u-dx))?zz(u+dx)-z:z-zz(u-dx); float zy=abs(zz(u+dy)-z)<abs(z-zz(u-dy))?zz(u+dy)-z:z-zz(u-dy); vec2 g=mod(floor(gl_FragCoord.xy),4.); float a0=(mod(g.x*5.+g.y*11.,16.)+fract(sa*.618))/16.*6.283,o=0.; for(int i=0;i<${a};i++){ float f=(float(i)+.5)/${a}.,a=a0+float(i)*2.39996; vec2 e=vec2(cos(a),sin(a))*r0*rad*f*f; float q=z+dot(e,vec2(zx/dx.x,zy/dy.y))-zz(u+e); o+=smoothstep(.012,.09,q)*smoothstep(.75,.2,q); } gl_FragColor=vec4(clamp(1.-1.2*o/${a}.,.1,1.),z,0.,1.); }`),this.pRaum=h({F:f(this.A),O:f(this.O),...v,fo:u(14),bl:u(1),auge:M,lp:u(Q(0,0,0)),st:Un.uStrom,hi:Un.uHimmel},E+`uniform sampler2D O; uniform float fo,bl,st,hi; uniform vec3 auge,lp;
      const vec3 FM=vec3(4.25,3.5,-4.42),SR=vec3(-.60,-.62,.505);
      float qd(float x){return x*x;} float strahl(vec3 p){ float l=(p.z-FM.z)/SR.z; if(l<0.) return 0.; vec2 q=p.xy-FM.xy-SR.xy*l; float w=.05+l*.045; vec2 e=smoothstep(vec2(1.3,.68)+w,vec2(1.3,.68)-w,abs(q)); float b=1.-.75*exp(-qd(q.x/(.05+w*.5)))-.5*exp(-qd((q.x+.52)/(.035+w*.5)))-.5*exp(-qd((q.x-1.)/(.035+w*.5))); return e.x*e.y*b*(.75+.25*sin(p.x*2.3+p.y*3.1+sin(p.z*2.+p.x)*1.3))*exp(-l*.17); }
      void main(){ float d=texture2D(D,u).x,z=zz(u),ao=0.,g=0.; vec2 hp=px*2.; vec2 b0=(floor(u/hp-.5)-1.)*hp+hp*.5; for(int y=0;y<4;y++) for(int x=0;x<4;x++){ vec4 k=texture2D(O,b0+vec2(x,y)*hp); float w=exp(-abs(k.y-z)/(z*.012))+1e-4; ao+=k.x*w; g+=w; } ao/=g;
        vec3 c=texture2D(F,u).rgb; c*=mix(vec3(ao),vec3(1.),clamp(dot(c,vec3(.3))-.75,0.,1.))*mix(vec3(1.),vec3(1.02,.98,1.02),1.-ao);
        vec3 p=welt(u,d); float hb=smoothstep(-1.4,-2.5,p.z); vec2 q=p.xy-vec2(lp.x+.5,lp.y-.75); float ho=exp(-dot(q*vec2(.8,1.),q)/2.6); vec2 fe=abs(p.xy-FM.xy),fr=max(fe-vec2(1.3,.7),0.); float im=p.z<-4.?smoothstep(1.36,1.3,fe.x)*smoothstep(.75,.7,fe.y):0.,fn=exp(-dot(fr,fr)*1.6),tv=exp(-dot(p.xy-vec2(-1.95,.1),p.xy-vec2(-1.95,.1))*1.7);
        float lu=dot(c,vec3(.25,.65,.1)); c=mix(c,mix(vec3(lu),c,.52),hb*(1.-im*.6));
        vec3 fa=st*vec3(1.2,.96,.70)*(.115+1.9*ho)+hi*vec3(.55,.78,1.12)*(.16+.42*fn)+vec3(.5,.8,.62)*tv*.42; fa=mix(fa,vec3(hi),im); c*=mix(vec3(1.),fa,hb);
        float vo=smoothstep(.95,1.2,p.z)*(1.-smoothstep(1.6,1.85,p.z)); c*=mix(1.,mix(.3,1.,smoothstep(-1.45,-.6,p.y)),vo)*mix(1.,.5,smoothstep(1.75,1.95,p.z)); c=min(c,vec3(9.));
        vec3 rd=p-auge; float L=length(rd); rd/=L; float b=dot(lp-auge,rd),hh=sqrt(max(.03,dot(lp-auge,lp-auge)-b*b)); c+=vec3(1.,.66,.36)*st*.011*(atan((L-b)/hh)+atan(b/hh))/hh;
        float sa1=(FM.z-auge.z)/rd.z,sb=(.3-auge.z)/rd.z,lo=max(0.,min(sa1,sb)),hi2=min(L,max(sa1,sb)); if(hi2>lo&&auge.z>FM.z+3.){ float su=0.,j=ig(gl_FragCoord.xy+17.); for(int i=0;i<${l};i++) su+=strahl(auge+rd*mix(lo,hi2,(float(i)+j)/${l}.)); c+=vec3(.60,.80,1.)*hi*su*(hi2-lo)/${l}.*.062*(1.-im); }
        gl_FragColor=vec4(c,clamp((z-fo)/z*bl,-1.,1.)); }`),this.pDOF=h({F:f(this.B),...v,mx:u(e*.017)},E+`uniform float mx; void main(){ vec4 m=texture2D(F,u); float r0=abs(m.a)*mx; vec3 s=m.rgb; float g=1.,uh=0.,a0=ig(gl_FragCoord.xy)*6.283,rj=fract(ig(gl_FragCoord.yx+7.)+sa*.618); for(int i=0;i<${r};i++){ float f=sqrt((float(i)+rj)/${r}.),a=a0+float(i)*2.39996,r=f*mx; vec4 c=texture2D(F,u+vec2(cos(a),sin(a))*r*px); float rc=abs(c.a)*mx,k=smoothstep(r-1.2,r+.6,c.a>m.a?min(rc,r0):rc)*(1.+.4*min(3.,max(0.,dot(c.rgb,vec3(.33))-.7))); s+=c.rgb*k; g+=k; if(c.a<0.) uh=max(uh,rc*step(r,rc)); } gl_FragColor=vec4(s/g,clamp(max(r0,uh)*.45-.4,0.,1.)); }`);let x=this.NB=12,y=u([...Array(x)].map(()=>new Ee(0,0,0,0))),A=u([...Array(x)].map(()=>new ce)),T=u(0);this.beU={kugel:y,delta:A,anz:T,zur:m,vor:b,auge:M,tf:S};let C=`uniform vec4 kugel[${x}]; uniform mat4 delta[${x}]; uniform int anz; vec2 weg(vec2 p,out float d){ d=texture2D(D,p).x; vec3 w=welt(p,d); float b=1e9; vec4 q=vec4(w,1.); for(int i=0;i<${x};i++){ if(i>=anz) break; vec4 k=kugel[i]; float e; if(k.w<0.){ if(abs(w.z-k.z)>.22||abs(w.y-k.y)>1.1) continue; e=.99*length(w-k.xyz)/-k.w; } else e=length(w-k.xyz)/k.w; if(e<1.&&e<b){ b=e; q=delta[i]*vec4(w,1.); } } q=vor*q; return q.w<=0.?vec2(0.):p-(q.xy/q.w*.5+.5); }
`;this.pRuhe=this.ruhig&&h({F:f(this.C),V0:u(null),...v,kugel:y,delta:A,anz:T,frisch:u(1)},E+C+"uniform sampler2D V0; uniform float frisch; vec3 ein(vec3 c){return c/(1.+max(c.r,max(c.g,c.b)));} void main(){ vec4 m=texture2D(F,u); if(frisch>.5){gl_FragColor=m;return;} vec3 s=vec3(0.),s2=vec3(0.); float dm=2.; vec2 pm=u; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 q=u+vec2(x,y)*px; vec3 c=ein(texture2D(F,q).rgb); s+=c; s2+=c*c; float e=texture2D(D,q).x; if(e<dm){dm=e;pm=q;} } s/=9.; vec3 si=sqrt(max(vec3(0.),s2/9.-s*s)); float e; vec2 v=weg(pm,e),p=u-v; vec3 h=clamp(ein(texture2D(V0,p).rgb),s-1.4*si-.002,s+1.4*si+.002),c=ein(m.rgb); float g=(p.x<0.||p.y<0.||p.x>1.||p.y>1.)?1.:mix(.1,.35,clamp(length(v/px)/30.,0.,1.)); c=mix(h,c,g); gl_FragColor=vec4(c/max(.02,1.-max(c.r,max(c.g,c.b))),m.a); }");let L=Math.max(1,this.proben);this.pBew=this.proben&&h({F:f(this.C),...v,kugel:y,delta:A,anz:T,vz:u(.42)},E+C+`uniform float vz; void main(){ float d; vec2 v=weg(u,d); vec4 m=texture2D(F,u); for(int i=0;i<8;i++){ float a=float(i)*.7854+.3,e,r=i<4?12.:34.; vec2 q=weg(u+vec2(cos(a),sin(a))*r*px,e); if(e<d+2e-5&&dot(q,q)>dot(v,v)*1.2) v=q; } v*=vz; float l=length(v/px); if(l<1.2){gl_FragColor=m;return;} v*=min(1.,.1/px.x/l); float j=ig(gl_FragCoord.xy+3.)-.5; vec3 s=vec3(0.); for(int i=0;i<${L};i++) s+=texture2D(F,u+v*((float(i)+.5+j)/${L}.-.5)).rgb; gl_FragColor=vec4(s/${L}.,max(m.a,clamp(l*.1-.2,0.,1.))); }`),this.pHell=h({F:f(this.C),px:p},"varying vec2 u; uniform sampler2D F; uniform vec2 px; void main(){ vec3 s=vec3(0.); for(int y=0;y<4;y++) for(int x=0;x<4;x++){ vec3 c=texture2D(F,u+(vec2(x,y)-1.5)*px).rgb; s+=c*smoothstep(1.1,2.8,max(c.r,max(c.g,c.b))); } gl_FragColor=vec4(min(s/16.,vec3(8.)),1.); }"),this.pWeit=h({F:f(null),ri:u(new dt)},"varying vec2 u; uniform sampler2D F; uniform vec2 ri; void main(){ vec3 s=vec3(0.); float g=0.; for(int i=-8;i<=8;i++){ float k=exp(-float(i*i)/22.); s+=texture2D(F,u+ri*float(i)).rgb*k; g+=k; } gl_FragColor=vec4(s/g,1.); }"),this.pPlus=h({F:f(this.C),k:u(1)},"varying vec2 u; uniform sampler2D F; uniform float k; void main(){ gl_FragColor=texture2D(F,u)*k; }",{transparent:!0,blending:no,blendSrc:ji,blendDst:ji,blendSrcAlpha:ji,blendDstAlpha:ji}),this.pBild=h({F:f(this.C),E1:f(this.E[0]),E2:f(this.E[2]),t:u(0),px:p,glatt:u(s?0:1)},`varying vec2 u; uniform sampler2D F,E1,E2; uniform float t,glatt; uniform vec2 px; float hs(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);} void main(){ vec4 mm=texture2D(F,u); vec3 c=mm.rgb; float a=mm.a*glatt; /* Restkorn der Unschaerfe glaetten, nur wo unscharf */ if(a>.01){ vec3 q=vec3(0.); float g=0.; for(int y=-2;y<=2;y++) for(int x=-2;x<=2;x++){ vec4 k=texture2D(F,u+vec2(x,y)*px); float w=k.a+.02; q+=k.rgb*w; g+=w; } c=mix(c,q/g,a); }
      c+=texture2D(E1,u).rgb*.07+texture2D(E2,u).rgb*.09; vec2 d=u-.5; c*=1.-dot(d,d)*.8; gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      vec3 q=gl_FragColor.rgb; q=mix(q,q*q*(3.-2.*q),.42); float l=dot(q,vec3(.3,.59,.11)); q=max(vec3(0.),mix(vec3(l),q,1.16)); vec2 k=gl_FragCoord.xy+t*vec2(131.,71.); q+=((hs(k)+hs(k+vec2(1.,0.))+hs(k+vec2(0.,1.))+hs(k+1.))*.25-.5)*.02; gl_FragColor=vec4(q,1.); }`,{toneMapped:!0}),this.flaeche=new Ve(new Qe(2,2),this.pAO),this.flaeche.frustumCulled=!1,this.fs=new Gi,this.fs.add(this.flaeche),this.fk=new Ns(-1,1,1,-1,0,1)}warm(){this.r.setRenderTarget(this.A),this.r.compile(this.sz,this.k),this.istWarm=!0}zug(t,e){this.flaeche.material=t,this.r.setRenderTarget(e),this.r.render(this.fs,this.fk)}zeichne(t){let e=this.r;e.setRenderTarget(this.A),e.render(this.sz,this.k),this.zug(this.pAO,this.O),this.zug(this.pRaum,this.B),this.zug(this.pDOF,this.C);let n=this.C,s=o=>{o.F.value=n.texture,this.zug(this.pBew,this.B),n=this.B};if(t){if(this.bewegt&&s(this.pBew.uniforms),this.pPlus.uniforms.F.value=n.texture,this.pPlus.uniforms.k.value=1/t.n,e.setRenderTarget(this.S),e.autoClear=!1,t.i||(e.setClearColor(0,0),e.clear()),this.zug(this.pPlus,this.S),e.autoClear=!0,t.i<t.n-1)return;n=this.S}this.ruhig&&(this.H.reverse(),this.pRuhe.uniforms.V0.value=this.H[1].texture,this.zug(this.pRuhe,this.H[0]),n=this.H[0]),this.proben&&this.bewegt&&!t&&s(this.pBew.uniforms);let r=this.E,a=this.pWeit.uniforms,l=(o,c,h=1.15)=>{a.F.value=o.texture,a.ri.value.set(h/o.width,0),this.zug(this.pWeit,c),a.F.value=c.texture,a.ri.value.set(0,h/o.height),this.zug(this.pWeit,o)};this.pHell.uniforms.F.value=n.texture,this.zug(this.pHell,r[0]),l(r[0],r[1]),a.F.value=r[0].texture,a.ri.value.set(.3/r[0].width,0),this.zug(this.pWeit,r[2]),l(r[2],r[3]),this.pBild.uniforms.F.value=n.texture,this.zug(this.pBild,null)}filmbild(t,e,n=!0,s=16){let r=.42/e,a=t/e-r/2,l=this.kam.reduce((o,c,h)=>c.t<=t/e?h:o,0);for(;this.t<a-1e-7;)this.schritt(Math.min(1/240,a-this.t));for(let o=0;o<s;o++)this.schritt(r/s),n&&this.bild({i:o,n:s,e:l})}vorhang(){let t=this.auf.x,e=this.auf.v;this.vor.forEach(({sx:n,o:s,kl:r})=>{let a=s.geometry.attributes.position,l=s.geometry.attributes.uv,o=s.userData.u,c=7,h=Pe(5.2,1.15,t);for(let f=0;f<a.count;f++){let u=o[f*2],p=1-o[f*2+1],d=u*c,_=Math.abs(Math.sin(d*At)),g=n*(5.35-u*h-p*.12*t*Math.sin(u*At)+e*.22*p*p*u),m=Pe(.13,.3,t)*(.35+.65*_)*Math.sin(d*At)*(1-p*.25)+Math.sin(u*23+p*2.2)*Pe(.03,.05,t)*p+(en(u*5+n*3,p*3)-.5)*.16*p;a.setXYZ(f,g,this.leine(g)-.06-_*_*Pe(.05,.12,t)*(1-p)-p*6.9-.05*Math.sin(u*9+n)*p,2.05+m+e*.06*Math.sin(p*3+u*4)*p),l.setXY(f,n*u*1.75+(n>0?.37:0),-p*2.3+(n>0?.4:0))}a.needsUpdate=l.needsUpdate=!0,s.geometry.computeVertexNormals(),r.forEach((f,u)=>{let p=n*(5.35-Math.min(1,u/c+.006)*h);f.position.set(p,this.leine(p)+.02,2.05)})})}besetze(t){this.puppen=t.map(([e,n],s)=>{let r=new Lc(e,[-2.72,.06,2.66][s]);this.sz.add(r.wurzel);let{c:a,t:l}=this.schilder[s],o=a.getContext("2d");o.fillStyle="#D9C48E",o.fillRect(0,0,1024,220);for(let c=0;c<260;c++)o.fillStyle=`rgba(${c%2?"255,245,210":"120,95,50"},${mt(c+s)*.11})`,o.fillRect(mt(c*3.3+s)*1024,0,1+mt(c)*5,220);return o.fillStyle="#1B1613",o.font=`400 128px ${gi}`,o.textAlign="center",o.textBaseline="middle",o.fillText(n,512,116,930),l.needsUpdate=!0,r}),this.blasen=this.puppen.map((e,n)=>this.blaseBauen(e,n)),this.verraumen()}blaseBauen(t,e){let n=[];for(let g=0;g<46;g++){let m=-.32+g/46*ue,b=3.2,M=Math.cos(m),S=Math.sin(m),v=1+(mt(g*3+e*31)-.5)*.045;n.push([Math.sign(M)*Math.abs(M)**(2/b)*.56*v,Math.sign(S)*Math.abs(S)**(2/b)*.33*v])}let l=new Ti(n.map(([g,m])=>new dt(g,m))),o=new Ti([[.3,-.2],[.5,-.14],[.79,-.5-mt(e)*.06]].map(g=>new dt(...g))),c=vn(768,512),h=Me(c);h.repeat.set(1/1.26,1/.84),h.offset.set(.5,.5);let f=new he({map:h,roughness:.95}),u=new Oe({color:"#8A6A45",roughness:1}),p={depth:.03,bevelEnabled:!1,curveSegments:4},d=new Ht,_=new Ht;return d.add(_),_.add(W(new Xi(l,p),[f,u])),_.add(W(new Xi(o,p),[new Oe({color:"#D9CDAF",roughness:.95}),u],0,0,-.004)),d.add(W(Ce([Q(-.06,-.2,-.02),Q(-.05,-1.2,-.02),Q(-.09,-3.2,-.02)],.014,16,6),Gr().rost)),d.visible=!1,this.sz.add(d),{g:d,c,t:h,y:new $e(-3,120,12),w:new $e(0,60,4),ab:0,x:t.x0+[-1.12,-.97,-1.04][e],h:[1.72,2.06,2.28][e]}}blase(t,e,n=1.2,s=0){let r=this.blasen[this.puppen.indexOf(t)],a=r.c.getContext("2d"),l=768,o=512;a.fillStyle="#E6DBBE",a.fillRect(0,0,l,o);for(let p=0;p<700;p++)a.fillStyle=`rgba(110,82,44,${mt(p+3)*.09})`,a.fillRect(mt(p*1.7)*l,mt(p*3.3)*o,3+mt(p)*12,2);a.fillStyle="#0A0705";let c=e.split(" "),h=[];for(let p=0;p<2**(c.length-1)&&c.length<7;p++)h.push(c.reduce((d,_,g)=>(g&&p>>g-1&1?d.push(_):d[d.length-1]+=(g?" ":"")+_,d),[""]));h.length||h.push([e]);let f={q:0,z:[e]};h.forEach(p=>{a.font=`400 100px ${gi}`;let d=Math.min(334,54e3/Math.max(...p.map(_=>a.measureText(_).width)),370/p.length/1.02);d>f.q&&(f={q:d,z:p})});let u=f.q;a.font=`400 ${u}px ${gi}`,a.textAlign="center",a.textBaseline="middle",a.save(),a.translate(l/2,o/2+u*.05),a.rotate(-.045+mt(e.length)*.07),f.z.forEach((p,d)=>a.fillText(p,0,(d-(f.z.length-1)/2)*u*1)),a.restore(),r.t.needsUpdate=!0,r.ab=this.t+n,r.dx=s,r.y.z=0,r.w.v+=(mt(e.length+5)>.5?1:-1)*2.2,r.g.visible=!0}schreibe(t,e){let n=this.tafelC.getContext("2d"),s=2048,r=700;n.drawImage(this.brettP,0,0),ju(n,s,r,26,3),n.save(),n.translate(s-190,r-120),n.rotate(At),n.globalAlpha=.33,n.strokeStyle=n.fillStyle="#4A2F1C",n.lineWidth=11,[0,92].forEach(h=>{n.beginPath(),n.moveTo(h,60),n.lineTo(h,-30),n.moveTo(h-27,0),n.lineTo(h,-34),n.lineTo(h+27,0),n.stroke()}),n.fillRect(-40,76,175,9),n.restore(),n.fillStyle="rgba(80,50,25,.2)",n.fillRect(0,446,s,4),n.fillStyle="rgba(255,230,190,.16)",n.fillRect(0,451,s,3),n.save(),n.translate(150,610),n.rotate(-.5),n.fillStyle="rgba(196,164,108,.85)",n.fillRect(-190,-48,400,96),n.fillStyle="rgba(255,240,200,.13)",n.fillRect(-190,-30,400,9),n.restore(),n.fillStyle="#080604",n.textAlign="left",n.textBaseline="middle";let a=215,l;do a-=6,n.font=`400 ${a}px ${gi}`,l=[""],t.split(" ").forEach(h=>{let f=l[l.length-1],u=f?f+" "+h:h;n.measureText(u).width>s-250?l.push(h):l[l.length-1]=u});while(a>40&&(l.length*a*1.12>r-(e?175:110)||l.some(h=>n.measureText(h).width>s-200)));let o=(e?80:(r-l.length*a*1.1)/2)+a*.5,c=0;l.forEach((h,f)=>{let u=(s-n.measureText(h).width)/2-20+(mt(f+t.length)-.5)*60;for(let p of h)c++,n.save(),n.translate(u,o+f*a*1.1+(mt(c)-.5)*a*.045+Math.sin(u*.0016)*9),n.rotate((mt(c+50)-.5)*.045),n.fillText(p,0,0),n.restore(),u+=n.measureText(p).width}),n.font=`400 84px ${gi}`,n.fillStyle="#6E140C",n.save(),n.translate(s*.53,r-82),n.rotate(-.025),e&&n.fillText("\u2013 "+e,0,0,s*.43),n.restore(),this.tafelT.needsUpdate=!0}summe(t){let e=this.dkC.getContext("2d");e.fillStyle="#FBF7EC",e.fillRect(0,0,512,512);for(let n=0;n<240;n++){e.fillStyle=`rgba(110,85,45,${mt(n+2)*.12})`;let s=mt(n)*ue,r=90+mt(n+3)*170;e.fillRect(256+Math.cos(s)*r,256+Math.sin(s)*r,1+mt(n+5)*5,1+mt(n+6)*3)}[[52,330,17],[420,62,12],[404,442,19]].forEach(([n,s,r],a)=>{e.fillStyle="#23262B",e.beginPath();for(let l=0;l<14;l++){let o=l/14*ue,c=r*(.65+mt(l+a*7)*.6);e.lineTo(n+Math.cos(o)*c,s+Math.sin(o)*c)}e.fill()}),e.fillStyle="#3A0403",e.font=`400 ${t>9?340:490}px ${gi}`,e.textAlign="center",e.textBaseline="middle",[...String(t)].forEach((n,s,r)=>Ix(e,n,256+(s-(r.length-1)/2)*190,262,r.length>1?210:290)),this.dkT.needsUpdate=!0,this.deckel.visible=!0,this.dk.x.z=0,this.dk.x.v=-9,this.dk.h.z=-1.02}deckelHoch(){this.dk.h.z=0}greif(t){this.halt=t}inHand(t){t.stelle(this.t);let e=t.arme[1].hand;return e.updateWorldMatrix(!0,!1),e.localToWorld(Q(-.02,.2,.12))}wirf(t,e){this.flug={t0:this.t,d:.38,von:this.halt===t?this.inHand(t):t.wurzel.position.clone().add(Q(.82,1.5,1.3)),ziel:e},this.halt=null}platsch(){let t=this.flug.ziel;this.tomate.visible=!1,this.flug=null;let e=new Ht;e.position.set(t.x,t.y,.05);let n=(u,p,d,_=1)=>{if(Math.abs(t.x+u)>2.76||Math.abs(t.y+p)>.9)return null;let g=W(new Qt(d,20,14),this.saft,u,p,0);return g.scale.set(1,_,.3),e.add(g),g},s=170,r=16,a=[],l=[],o=u=>{let p=.22+.05*Math.sin(u*2+1)+.03*Math.sin(u*5);for(let d=0;d<19;d++){let _=mt(d*3.1)*ue,g=Math.abs((u-_+9.425)%ue-At);p+=(.02+mt(d+4)**3*.2)*Math.exp(-g*g*(60+mt(d+2)*190))}return p};for(let u=0;u<=r;u++)for(let p=0;p<s;p++){let d=p/s*ue,_=u/r,g=o(d)*_,m=Math.cos(d)*g,b=Math.sin(d)*g;a.push(m,b,.006+.03*Math.sqrt(1-_**6)*(.3+1.3*en(m*11+9,b*11+9)))}for(let u=0;u<r;u++)for(let p=0;p<s;p++){let d=(p+1)%s,_=u*s+p,g=u*s+d;l.push(_,_+s,g,g,_+s,g+s)}let c=new Ae;c.setAttribute("position",new Kt(a,3)),c.setIndex(l),c.computeVertexNormals(),e.add(W(c,this.saft));for(let u=0;u<34;u++){let p=mt(u+40)*ue,d=.3+mt(u+7)**1.6*.62;n(Math.cos(p)*d,Math.sin(p)*d,.008+mt(u+8)**2*.035)}let h=new he({color:"#C99A4A",roughness:.4});for(let u=0;u<12;u++){let p=mt(u+60)*ue,d=mt(u+3)*.22,_=W(new Qt(.013,9,7),h,Math.cos(p)*d,Math.sin(p)*d,.035);_.scale.set(1,1.7,.6),_.rotation.z=p,e.add(_)}this.nasen=[0,1,2].map(u=>{let p=n(-.12+u*.11,-.1,.026);return p.userData={v:.07+mt(u+2)*.16,y:-.1},p}),this.flecken.add(e),this.fleck={g:e,t0:this.t},this.tf.rx.v-=1.5,this.tf.rz.v+=(t.x>0?-1:1)*.5,this.wackel.v+=5,this.pendel.v+=.12,this.hinten.schreck=this.t;let f=this.brett.localToWorld(Q(t.x,t.y,.1));for(let u=0;u<60;u++){let p=De()*ue,d=1+De()*3;this.tropfen.teile.push({t:this.t,p:f.clone(),v:Q(Math.cos(p)*d,Math.sin(p)*d+1.2,.8+De()*2.4),s:.25+De()**2*1.3,w:0,r:0})}}knall(t,e,n,s,r=t){this.hinten.jubel.z=1.5;for(let a=0;a<s;a++){let l=a%4===0,o=De()+De()-1,c=15+13*Math.pow(De(),.8),h=l?r+(De()-.5)*3:t+o*2.1,f=l?.72+De()*.6:n-.1+(De()-.5)*.7,u={t:this.t+De()*De()*.12,p:Q(t+o*.2,e,n),v:Q((h-t)*8,c*(l?.85:1),(f-n)*8),s:.75+De()*.5,g:15+De()*11,w:4+De()*9,konf:!0,r:De()*ue},p=.3,d=14;for(let g=0;g<24;g++){let m=(p+d)/2;Pc(u,m).y>.03?p=m:d=m}let _=Pc(u,d);_.z>.62&&_.z<1.42&&Math.abs(_.x)<4.6&&(u.liegt=d),this.konf.teile.push(u)}}blick(t,e){let n=this.kam[e],s={p:Q(...n.p),z:Q(...n.z),s:Q(...n.scharf||n.z),f:n.f,b:n.blende||2.6};if(n.zu&&s.p.lerp(s.z,Math.min(.2,Math.max(0,t-n.t)*n.zu)),n.schnitt||!e)return s;let r=this.blick(t,e-1),a=is((t-n.t)/n.d);return s.p.lerpVectors(r.p,s.p.clone(),a),s.z.lerpVectors(r.z,s.z.clone(),a),s.s.lerpVectors(r.s,s.s.clone(),a),s.f=Pe(r.f,s.f,a),s.b=Pe(r.b,s.b,a),s}kamera(t,e){let n=this.blick(t,e),s=this.wackel.x,r=(l,o)=>me(t*l,o)-.5,a=this.k;return a.fov=n.f,a.position.copy(n.p).add(Q(r(.45,2)*.16,r(.5,5)*.1+s*.05,0)),a.lookAt(n.z.clone().add(Q(r(.7,8)*.05,r(.8,11)*.04-s*.03,0))),a.rotateZ(r(.4,14)*.008+s*.004),a.updateProjectionMatrix(),a.updateMatrixWorld(),n}licht(t,e){let n=Math.max(0,this.strom.x)*(1+.03*(me(t*9,3)-.5)),s=Math.max(0,this.himmel.x);Un.uStrom.value=n,Un.uHimmel.value=s,this.lampen.forEach(m=>{m.intensity=m.userData.i*(m.userData.himmel?s:n)});let r=this.birneLicht.position.copy(this.birneOrt);if(r.x+=this.pendel.x*7,e){let m=e.i*2.39996,b=Math.sqrt((e.i+.5)/e.n)*.3;r.x+=Math.cos(m)*b,r.y+=Math.sin(m)*b}Un.uBirne.value.copy(r),this.birneLicht.target.position.x=.1+this.pendel.x*3,Un.uSaat.value=e?e.i+Math.round(t*24)%8*e.n:this.ruhig?this.zaehl=((this.zaehl||0)+1)%64:0,this.puppen.forEach((m,b)=>{m.kopf.updateWorldMatrix(!0,!1),m.kopf.localToWorld(Un.uKopf.value[b].set(0,.5,.1))}),this.hinten.fensterLicht.value=1.55*s;let a=e?e.e:this.kam.reduce((m,b,M)=>b.t<=t?M:m,0),l=this.vorher,o=l?t-l.t:0,c=l&&l.i===a&&o>1e-5&&o<.1,h=this.beU,f=this.k,u=m=>m.copy(f.projectionMatrix).multiply(f.matrixWorldInverse),p=.42/24/(e?e.n:1);c?h.vor.value.copy(l.vp):(this.kamera(t-p,a),u(h.vor.value));let d=this.kamera(t,a),_=u(new ce);if(h.zur.value.copy(_).invert(),h.auge.value.copy(f.position),this.lampe.children[0].getWorldPosition(this.pRaum.uniforms.lp.value),this.ruhig||this.proben){let m=[];this.puppen.forEach(S=>{m.push(S.key==="kroko"?[S.kopf,Q(0,.5,.4),1.5]:[S.kopf,Q(0,.55,.15),1.1],[S.arme[0].hand,Q(0,0,0),.32],[S.arme[1].hand,Q(0,0,0),.32]),S.kelle.visible&&m.push([S.kelle,Q(0,1.06,.04),.47])}),this.tomate.visible&&m.push([this.tomate,Q(0,0,0),.28]),this.deckel.visible&&m.push([this.deckel,Q(0,-.75,0),.76]),m.push([this.brett,Q(0,0,0),-2.9]);let b=new Map,M=[];m.forEach(([S,v,E])=>{S.updateWorldMatrix(!0,!1);let x=S.matrixWorld.clone();b.set(S,x);let y=c&&l.m.get(S);if(!y)return;let A=Q(Math.abs(E)*.7,0,0).add(v),T=v.clone().applyMatrix4(x),C=T.distanceTo(v.clone().applyMatrix4(y))+A.clone().applyMatrix4(x).distanceTo(A.clone().applyMatrix4(y));C>.0015&&M.push({w:T,q:E,wv:C,d:y.clone().multiply(x.clone().invert())})}),M.sort((S,v)=>v.wv-S.wv).slice(0,this.NB).forEach((S,v)=>{h.kugel.value[v].set(S.w.x,S.w.y,S.w.z,S.q),h.delta.value[v].copy(S.d)}),h.anz.value=Math.min(M.length,this.NB),this.bewegt=M.length>0||_.elements.some((S,v)=>Math.abs(S-h.vor.value.elements[v])>2e-4*(1+Math.abs(S))),this.vorher={t,i:a,vp:_.clone(),m:b},this.pBew&&(this.pBew.uniforms.vz.value=c?p/o:1),this.pRuhe&&(this.pRuhe.uniforms.frisch.value=c?0:1)}if(e||this.ruhig){let m=e?e.i:this.zaehl%8,b=(v,E)=>{let x=1,y=0;for(v++;v>0;v=Math.floor(v/E))x/=E,y+=x*(v%E);return y-.5},M=this.A,S=e?3.3:2;f.projectionMatrix.elements[8]+=b(m,2)*S/M.width,f.projectionMatrix.elements[9]+=b(m,3)*S/M.height}let g=this.pRaum.uniforms;g.fo.value=Math.max(2,-d.s.clone().applyMatrix4(f.matrixWorldInverse).z-.35),g.bl.value=d.b,h.tf.value=Math.tan(f.fov*At/360),this.pBild.uniforms.t.value=Math.floor(t*24)%97,this.istWarm||this.warm()}ton(t,e,n,s={}){this.tonliste.push({t,art:e,ort:n,...s})}bei(t,e){this.plan.push({t,f:e}),this.plan.sort((n,s)=>n.t-s.t)}schritt(t){for(this.t+=t;this.plan.length&&this.plan[0].t<=this.t;)this.plan.shift().f(this);this.auf.schritt(t),this.wackel.schritt(t),this.pendel.schritt(t),this.strom.schritt(t),this.himmel.schritt(t);for(let e in this.tf)this.tf[e].schritt(t);this.deckel.visible&&(this.dk.dr.v-=this.dk.x.v*t*1.4,this.dk.x.schritt(t),this.dk.h.schritt(t),this.dk.dr.schritt(t)),this.puppen.forEach(e=>e.schritt(t)),this.hinten.schritt(t,this.t),this.blasen.forEach(e=>{e.g.visible&&(this.t>e.ab&&(e.y.z=-3),e.y.schritt(t),e.w.v+=e.y.v*t*.5,e.w.schritt(t),this.t>e.ab&&e.y.x<-2.7&&(e.g.visible=!1))}),this.flug&&this.t>=this.flug.t0+this.flug.d&&this.platsch()}bild(t){let e=this.t;this.staubU.t.value=e,this.staubU.h.value=this.A.height,(!t||!t.i)&&this.hinten.malen(e),(Math.abs(this.auf.v)>.0015||this.auf.z!==this.vz)&&(this.vorhang(),Math.abs(this.auf.v)<=.0015&&(this.vz=this.auf.z)),this.puppen.forEach(l=>l.stelle(e)),this.tafel.position.set(-.43,4.81+this.tf.y.x,.5),this.tafel.rotation.set(this.tf.rx.x,0,.012+this.tf.rz.x+(me(e*.4)-.5)*.012);let n=.035+(me(e*.35,7)-.5)*.06+this.tf.rz.x*.2;if(this.waage.rotation.z=n,this.dosen.forEach((l,o)=>{l.rotation.z=-n+(me(e*.5,o+3)-.5)*.05}),this.lampe.rotation.z=(me(e*.3,9)-.5)*.02+this.pendel.x,this.motten.forEach((l,o)=>{let c=e*(3.1+o*.9)+o*2,h=.32+.2*me(e*.9,o+40);l.position.set(Math.cos(c)*h,Math.sin(c*1.27+o)*h*.8-.05,Math.sin(c)*h),l.rotation.set(.6,c,.4*Math.sin(c)),l.children.forEach((f,u)=>{f.rotation.y=(u?1:-1)*1.1*Math.sin(e*70+o)})}),this.blasen.forEach((l,o)=>{l.g.position.set(l.x+(l.dx||0),l.h+l.y.x+(me(e*.8,o+50)-.5)*.03,.3),l.g.rotation.z=[.05,-.04,.06][o]+l.w.x*.16}),this.deckel.position.set(-3.62-this.dk.x.x,3.86+this.dk.h.x,1.3),this.deckel.rotation.set(-.1,-this.dk.x.x*.25,-this.dk.dr.x*.28),this.halt&&(this.tomate.visible=!0,this.tomate.position.copy(this.inHand(this.halt)),this.tomate.rotation.set(.3,.4,-.2)),this.flug){let l=ne((e-this.flug.t0)/this.flug.d),o=this.brett.localToWorld(Q(this.flug.ziel.x,this.flug.ziel.y,.15));this.tomate.visible=!0,this.tomate.position.lerpVectors(this.flug.von,o,l),this.tomate.position.y+=Math.sin(l*At)*.4,this.tomate.position.z+=Math.sin(l*At)*.5,this.tomate.rotation.set(e*17,e*9,0)}if(this.fleck){let l=e-this.fleck.t0,o=1+.3*Math.exp(-l*13)*Math.cos(l*34)-Math.exp(-l*70);this.fleck.g.scale.set(o,o,1),this.nasen.forEach(c=>{let h=.23*(1-Math.exp(-c.userData.v*2*l));c.position.y=c.userData.y-h/2,c.scale.y=1+h*15})}let s=new ce,r=new mn,a=new Gn;[this.tropfen,this.konf].forEach(l=>{l.m.count=Math.min(l.n,l.teile.length),l.teile.slice(-l.n).forEach((o,c)=>{let h=Math.max(0,e-o.t),f=.5,u=(1-Math.exp(-h*f))/f,d=o.konf?Pc(o,o.liegt?Math.min(h,o.liegt):h):Q(o.p.x+o.v.x*u,o.p.y+o.v.y*u-8*h*h/2,o.p.z+o.v.z*u);o.liegt&&h>=o.liegt?a.set(-At/2+.25*Math.sin(o.r*5),0,o.r):a.set(h*o.w+o.r,h*o.w*.7,o.r),r.setFromEuler(a);let _=e<o.t?0:o.s;s.compose(d,r,Q(_,_,_)),l.m.setMatrixAt(c,s)}),l.m.instanceMatrix.needsUpdate=!0}),this.licht(e,t),this.zeichne(t)}};var W1=Math.PI*2,jo=i=>440*2**((i-69)/12),Dc=(i,t,e)=>Math.min(e,Math.max(t,i));function td(i,t,{start:e=i.currentTime,blick:n=null,laut:s=1,ziel:r=i.destination,dauer:a=30}={}){let l=11,o=()=>(l=l*16807%2147483647)/2147483647,c=(P,N)=>P+(N-P)*o(),h=i.sampleRate,f=(P,N)=>{let F=i.createBuffer(1,Math.ceil(P*h),h),z=F.getChannelData(0);for(let X=0;X<z.length;X++)z[X]=N(X/h,X);return F},u=f(2.5,()=>o()*2-1),p=0,d=f(4,()=>(p=(p+(o()*2-1)*.06)*.985)*2.6),_=i.createGain(),g=i.createDynamicsCompressor(),m=i.createGain(),b=i.createConvolver(),M=i.createGain();g.threshold.value=-9,g.ratio.value=12,g.knee.value=6,g.attack.value=.002,g.release.value=.12,m.gain.value=.9*s;{let P=Math.ceil(.9*h),N=i.createBuffer(2,P,h);for(let F=0;F<2;F++){let z=N.getChannelData(F),X=0;for(let U=0;U<P;U++){let q=U/h;X+=(o()*2-1-X)*(.5-.36*q),z[U]=X*Math.exp(-q*7.5)*(q<.008?q/.008:1)}}b.buffer=N}M.gain.value=.3,_.connect(g),M.connect(b),b.connect(g),g.connect(m),m.connect(r);let S=(P,N)=>{if(!n||!P)return{pan:0,g:1};let F=n(N),z=typeof P=="function"?P(N):P,X=F.z.x-F.p.x,U=F.z.z-F.p.z,q=Math.hypot(X,U)||1,st=[-U/q,X/q],ft=[z[0]-F.p.x,z[1]-F.p.y,z[2]-F.p.z],pt=Math.hypot(...ft);return{pan:Dc((ft[0]*st[0]+ft[2]*st[1])/pt*2.6,-.85,.85),g:14/(6+pt)}},v=(P,N,F=1,z=.5)=>{let X=i.createGain(),U=i.createStereoPanner(),q=i.createGain(),st=S(N,P);return X.gain.value=F*st.g,U.pan.value=st.pan,q.gain.value=z,X.connect(U),U.connect(_),U.connect(q),q.connect(M),X},E=(P,N,F,z)=>{let X=i.createGain(),U=i.createStereoPanner(),q=i.createGain();return X.gain.value=F,U.pan.value=S(N,P).pan,q.gain.value=z,X.connect(U),U.connect(g),U.connect(q),q.connect(M),X},x=(P,N,F,z,X)=>{let U=i.createOscillator();return U.type=P,U.frequency.setValueAtTime(N,F),U.connect(X),U.start(F),U.stop(F+z),U},y=(P,N,F,z,X=1)=>{let U=i.createGain();return U.gain.setValueAtTime(0,N),U.gain.linearRampToValueAtTime(X,N+F),U.gain.exponentialRampToValueAtTime(8e-4*Math.max(.05,X),N+F+z),U.gain.setValueAtTime(0,N+F+z+.001),U.connect(P),U},A=(P,N,F,z=.8)=>{let X=i.createBiquadFilter();return X.type=N,X.frequency.value=F,X.Q.value=z,X.connect(P),X},T=(P,N,F,z=u,X=1)=>{let U=i.createBufferSource();return U.buffer=z,U.loop=!0,U.playbackRate.value=X,U.connect(P),U.start(N,c(0,1.5)),U.stop(N+F),U},C=(P,N)=>{let F=i.createGain();return F.gain.value=N,F.connect(P),F},L=(P,N,F,z=.9,X=.2)=>{[[1,1],[2.004,.45],[3.013,.22],[4.03,.1],[5.06,.05]].forEach(([U,q])=>[-1,1].forEach(st=>x("sine",jo(F)*U*2**(st*(5+F*7%9)/1200),N,z*1.4/U**.4+.05,y(P,N,.003,z*1.3/U**.5,X*q*.6)))),T(A(y(P,N,.001,.03,X*.7),"bandpass",1900,1.2),N,.05)},D=(P,N,F,z=.3,X=.1,U=6)=>{let q=i.createGain();q.gain.setValueAtTime(0,N),q.gain.linearRampToValueAtTime(X,N+.025),q.gain.setValueAtTime(X*.85,N+z*.7),q.gain.linearRampToValueAtTime(0,N+z),q.connect(P);let st=A(q,"bandpass",1150,1.6),ft=A(q,"bandpass",2600,2.2);[0,9].forEach(pt=>{let qt=x("sawtooth",jo(F)*2**(pt/1200),N,z+.02,st);qt.connect(ft);let Bt=i.createOscillator(),ie=i.createGain();Bt.frequency.value=U,ie.gain.value=jo(F)*.012,Bt.connect(ie),ie.connect(qt.frequency),Bt.start(N),Bt.stop(N+z+.02)}),T(A(C(q,.06),"bandpass",3800,.7),N,z)},O=(P,N,F=520,z=.16,X=.22)=>{[1,1.52,2.27,3.41,4.6].forEach((U,q)=>x(q?"sine":"triangle",F*U*c(.99,1.01),N,X+.05,y(P,N,.001,X/(1+q*.45),z/(1+q*.8)))),T(A(y(P,N,.001,.035,z),"highpass",2500),N,.06)},V=(P,N,F=85,z=.5,X=.2)=>{x("sine",F*1.9,N,X+.05,y(P,N,.002,X,z)).frequency.exponentialRampToValueAtTime(F,N+.05),T(A(y(P,N,.001,.05,z*.5),"lowpass",700),N,.08)},$=(P,N,F,z,X,U=.2)=>{let q=i.createGain();q.gain.setValueAtTime(0,N),q.gain.linearRampToValueAtTime(U,N+F*.55),q.gain.linearRampToValueAtTime(0,N+F),q.connect(P);let st=A(q,"bandpass",z,1.1);st.frequency.setValueAtTime(z,N),st.frequency.exponentialRampToValueAtTime(X,N+F*.6),st.frequency.exponentialRampToValueAtTime(z,N+F),T(st,N,F+.02)},Y=(P,N,F=1,z=1)=>{[[168,.16,.75],[415,.075,.5],[903,.04,.32],[1730,.022,.2]].forEach(([X,U,q])=>{x("sine",X*F*1.12,N,U+.06,y(P,N,8e-4,U,q*z)).frequency.exponentialRampToValueAtTime(X*F,N+.02)}),T(A(y(P,N,5e-4,.014,.9*z),"bandpass",2300,.8),N,.03)},at=(P,N,F=1)=>{T(A(y(P,N-.045,5e-4,.016,.5),"bandpass",3900,3),N-.045,.03);let z=x("sine",250*F,N,.16,y(P,N,.002,.1,1.1));z.frequency.exponentialRampToValueAtTime(720*F,N+.045),z.frequency.exponentialRampToValueAtTime(480*F,N+.11),T(A(y(P,N,8e-4,.03,.8),"bandpass",1300*F,1.4),N,.05),T(A(y(P,N+.02,.015,.32,.16),"highpass",5200),N+.02,.4)},tt=(P,N,F,z=.3,X=.2)=>{let U=jo(F),q=i.createGain();q.gain.setValueAtTime(0,N),q.gain.linearRampToValueAtTime(X,N+.045),q.gain.setValueAtTime(X*.85,N+z*.75),q.gain.linearRampToValueAtTime(0,N+z),q.connect(P),x("sine",U*.97,N,z+.02,q).frequency.linearRampToValueAtTime(U,N+.06),x("sine",U*3.02,N,z+.02,C(q,.05)),T(A(C(q,2.4),"bandpass",U,9),N,z),T(A(C(q,.22),"bandpass",2600,.6),N,z)},lt={ruhe:[[0,.12,2,3],[.17,.34,5,-2]],zwei:[[0,.2,5,3],[.3,.34,1,-4]],fuenf:[[0,.1,2],[.15,.1,4],[.3,.1,5],[.45,.1,4],[.6,.34,2,-5]],schreck:[[0,.24,8,15]],boah:[[0,.4,3,12]],tja:[[0,.12,2,1],[.2,.42,0,-6]],murmel:[[0,.1,0],[.16,.1,2],[.32,.1,0],[.48,.16,1,-2]],lies:[[0,.09,2],[.14,.09,4],[.28,.09,3],[.42,.16,5,2]],null:[[0,.5,2,-9]],null2:[[0,.13,4,1]],na:[[0,.24,0,7]],zack:[[0,.22,2,12]],hallo:[[0,.13,0,2],[.18,.13,4,5],[.36,.4,7,12]],huch:[[0,.2,7,15]],oh:[[0,.32,5,0]],ohoh:[[0,.18,5,5],[.28,.34,1,-1]],drei1:[[0,.24,5,7]],drei2:[[0,.28,7,10]],drei3:[[0,.16,9,9],[.2,.16,9,9],[.4,.55,12,14]],hicks:[[0,.09,6,19]]},xt=(P,N,F,z,X,U)=>{P.frequency.setValueAtTime(N*2**(F/12),X),P.frequency.exponentialRampToValueAtTime(N*2**(z/12),X+U)},Rt=(P,N,F,z,X=.018)=>{let U=i.createGain();return U.gain.setValueAtTime(0,N),U.gain.linearRampToValueAtTime(z,N+X),U.gain.setValueAtTime(z*.8,N+F*.7),U.gain.linearRampToValueAtTime(0,N+F),U.connect(P),U},Wt=(P,N,F,z,X)=>{P.frequency.setValueAtTime(z,N),P.frequency.exponentialRampToValueAtTime(X,N+F*.4),P.frequency.exponentialRampToValueAtTime(z,N+F)},et={kroko:(P,N,F,z,X)=>{let U=Rt(P,N,F,.9,.03),q=A(U,"lowpass",300,5),st=A(C(U,.5),"peaking",1100,2);Wt(q,N,F,230,1250),st.gain.value=8;let ft=x("sawtooth",73,N,F+.02,q),pt=x("sawtooth",73,N,F+.02,q);ft.connect(st),xt(ft,73.4,z,X,N,F),xt(pt,73.9,z,X,N,F),T(A(C(U,.05),"bandpass",700,1),N,F)},oma:(P,N,F,z,X)=>{let U=Rt(P,N,F,.5,.012),q=A(U,"bandpass",2300,2.2),st=A(U,"bandpass",1150,3),ft=x("square",600,N,F+.02,q);ft.connect(st);let pt=560;ft.frequency.setValueAtTime(pt*.7,N),ft.frequency.exponentialRampToValueAtTime(pt*2**(z/12)*1.12,N+F*.3),ft.frequency.exponentialRampToValueAtTime(pt*2**(X/12),N+F);let qt=x("sine",31,N,F+.02,C(ft.frequency,26));T(A(C(U,.3),"highpass",3e3),N,F),T(A(y(P,N+F,.01,.1,.1),"bandpass",2600,1),N+F,.12)},koenig:(P,N,F,z,X)=>{let U=Rt(P,N,F,.5,.008),q=A(U,"bandpass",1050,1.4),st=A(U,"bandpass",2700,2),ft=x("sawtooth",220,N,F+.02,q);ft.connect(st),xt(ft,196,z,X,N,F);let pt=x("square",42,N,F+.02,C(ft.frequency,11));T(A(C(U,.12),"bandpass",3600,.8),N,F),T(A(y(P,N,.001,.02,.3),"bandpass",1500,1),N,.03)}},Dt={keller:(P,N)=>{let F=v(P,null,.05,0),z=kt(F,P,N.d);T(A(z,"lowpass",240),P,N.d,d)},brumm:(P,N)=>{let F=_t(P,N,.012),z=i.createGain();z.connect(F),[100,200,300,500,700].forEach((X,U)=>x(U>1?"square":"sine",X,P,N.d,(()=>{let q=i.createGain();return q.gain.value=[1,.55,.12,.05,.03][U],q.connect(z),q})())),(N.verlauf||[]).forEach(([X,U])=>z.gain.setTargetAtTime(U,e+X,.012))},bahn:(P,N)=>{let F=_t(P,N,.05);for(let z=0;z<N.d;z+=.34)[0,.075].forEach(X=>{O(F,P+z+X,900+130*(X>0),.05,.05),T(A(y(F,P+z+X,.002,.05,.12),"bandpass",420,2),P+z+X,.07)})},fussball:(P,N)=>{let F=_t(P,N,.012);T(A(A(F,"bandpass",900,.7),"highpass",400),P,N.d,d,2.4)},waesche:(P,N)=>{let F=_t(P,N,.06);for(let z=0;z<N.d;z+=1.2)T(A(y(F,P+z,.2,.5,.5),"lowpass",500),P+z,.8,d),V(F,P+z+.5,60,.25,.15)},strasse:(P,N)=>{let F=_t(P,N,.07);T(A(F,"bandpass",520,.5),P,N.d,d,1.5);for(let z=0;z<6;z++){let X=P+c(.1,N.d-.3),U=c(3100,4300);for(let q=0;q<3;q++)x("sine",U,X+q*.09,.07,y(F,X+q*.09,.01,.05,.22)).frequency.linearRampToValueAtTime(U*1.18,X+q*.09+.05)}},laken:(P,N)=>{let F=v(P,N.ort,.5);$(F,P,.85,500,1700,.3);for(let z=0;z<9;z++)O(F,P+.05+z*.075+c(0,.03),c(1900,2700),.025,.05)},plopp:(P,N)=>{let F=v(P,N.ort,.5);x("sine",170,P,.2,y(F,P,.004,.13,.5)).frequency.exponentialRampToValueAtTime(N.ab?90:430,P+.11),$(F,P,.18,700,1500,.12)},pappe:(P,N)=>{let F=v(P,N.ort,1.1,.8);V(F,P,72,.85,.22),T(A(y(F,P,.001,.11,.8),"bandpass",950,.7),P,.16),T(A(y(F,P+.012,.002,.22,.25),"bandpass",380,1.4),P,.3),[.16,.31,.43].forEach((z,X)=>T(A(y(F,P+z,.002,.05,.16/(X+1)),"bandpass",700,1),P+z,.07))},seil:(P,N)=>{let F=v(P,N.ort,.3);for(let z=0;z<12;z++)T(A(y(F,P+z*.027,.001,.018,.3),"bandpass",1500+z*60,5),P+z*.027,.03)},kelle:(P,N)=>{let F=v(P,N.ort,.5);$(F,P+.02,.2,500,2300,.35),O(F,P+.24,300,.07,.07),T(A(y(F,P+.24,.001,.05,.45),"bandpass",1300,2),P+.24,.07)},flacker:(P,N)=>{let F=v(P,N.ort,.15);for(let z=0;z<5;z++)T(A(y(F,P+c(0,.07),5e-4,.012,c(.2,.6)),"highpass",2600),P,.1);O(F,P,3100,.03,.05)},kram:(P,N)=>{let F=v(P,N.ort,.4);for(let z=0;z<6;z++){let X=P+z*.04+c(0,.02);T(A(y(F,X,.002,.04,.3),"bandpass",c(500,1400),2),X,.05)}},matsch:(P,N)=>{let F=v(P,N.ort,.4);for(let z=0;z<3;z++){let X=P+z*.05;x("sine",c(260,420),X,.06,y(F,X,.004,.045,.3)).frequency.exponentialRampToValueAtTime(130,X+.05)}},wurf:(P,N)=>$(v(P,N.ort,.7),P,.34,450,2600,.5),platsch:(P,N)=>{let F=v(P,N.ort,1.1,.7);V(F,P,95,.7,.13),T(A(y(F,P,.001,.12,.8),"lowpass",1800),P,.16);for(let z=0;z<16;z++){let X=P+.02+c(0,.3)*o(),U=c(300,1300);x("sine",U,X,.05,y(F,X,.002,.035,.16)).frequency.exponentialRampToValueAtTime(U*1.7,X+.035)}for(let z=0;z<4;z++){let X=P+.55+z*.33+c(0,.1);x("sine",900,X,.05,y(F,X,.001,.04,.05)).frequency.exponentialRampToValueAtTime(1500,X+.04)}},beben:(P,N)=>{let F=v(P,N.ort,.5);for(let z=0;z<N.d/.032;z++){let X=z*.032/N.d;O(F,P+z*.032+c(0,.006),380+X*190,.025+.09*X*X,.05)}},knall:(P,N)=>{let F=v(P,N.ort,1.1,.9);V(F,P,110,.9,.16),T(A(y(F,P,6e-4,.07,1),"highpass",900),P,.1),T(A(y(F,P+.05,.1,1.1,.12),"bandpass",5200,.8),P+.05,1.4)},deckel:(P,N)=>{let F=v(P,N.ort,.5);$(F,P,.7,300,1100,.4);for(let z=0;z<3;z++)x("triangle",1250,P+.1+z*.2,.16,y(F,P+.1+z*.2,.03,.11,.05)).frequency.linearRampToValueAtTime(1540,P+.24+z*.2)},scheppern:(P,N)=>{let F=v(P,N.ort,.9,1);[311,498,742,1130,1617,2240,3105].forEach((z,X)=>[0,1.7].forEach(U=>x("sine",z+U*(1+X*.3),P,2.2/(1+X*.35),y(F,P,.001,1.9/(1+X*.4),.2/(1+X*.45))))),T(A(y(F,P,.001,.04,.6),"bandpass",2400,1),P,.06)},klopf:(P,N)=>{let F=v(P,N.ort,.7);V(F,P,130,.6,.09),T(A(y(F,P,.001,.04,.5),"bandpass",620,2),P,.06)},pfoten:(P,N)=>{let F=v(P,N.ort,.5);for(let z=0,X=0;z<N.d;z+=.068+.05*(z/N.d)**2,X++)T(A(y(F,P+z,.001,.018,.3+.1*(X%2)),"bandpass",2300+500*(X%3),3),P+z,.03),V(F,P+z,190,.09,.03)},wecker:(P,N)=>{let F=v(P,N.ort,N.fern?1.3:2.2,.7),z=A(F,"lowpass",N.fern?2300:3400,.6),X=A(z,"peaking",420,1);X.gain.value=7;for(let U=0,q=0;U<N.d;U+=.0545,q++)[1,2.41,3.88,5.3].forEach((st,ft)=>x("sine",(q%2?1180:1310)*st,P+U,.2,y(X,P+U,.001,.16/(1+ft*.5),.17/(1+ft*.9))));T(A(y(X,P,.02,N.d,.12),"bandpass",160,1.4),P,N.d)},wuff:(P,N)=>{let F=v(P,N.ort,.6),z=y(F,P,.012,.13,.5),X=A(z,"bandpass",900,1.2),U=x("sawtooth",300,P,.16,X);U.frequency.linearRampToValueAtTime(620,P+.05),U.frequency.exponentialRampToValueAtTime(330,P+.15)},stimme:(P,N)=>{let F=v(P,N.ort,(N.g||.8)*.85,.4);lt[N.wort].forEach(([z,X,U,q=U-2])=>et[N.wer](F,P+z,X,U,q))},punkte:(P,N)=>{let F=N.takt||.3;if(!N.n){let U=_.gain;U.setValueAtTime(1,P),U.linearRampToValueAtTime(1e-4,P+.05),U.setValueAtTime(1e-4,P+.62),U.linearRampToValueAtTime(1,P+.95);let q=E(P,[1.5,3,-3],.34,1.6);x("sine",780,P+.3,.09,y(q,P+.3,.001,.07,.7)).frequency.exponentialRampToValueAtTime(1650,P+.355);return}let z=v(P,N.ort,N.wer==="koenig"?.75:1.15,.8);for(let U=0;U<N.n;U++){let q=P+U*F;N.wer==="koenig"?at(z,q,1+U*.16):N.wer==="oma"?[2350,5230,8100].forEach((st,ft)=>x("sine",st*(1+U*.06),q,.9,y(z,q,8e-4,.7/(1+ft),.22/(1+ft*1.4)))):Y(z,q,1-U*.06,.9+U*.15)}let X=P+N.n*F;if(N.wer==="kroko")for(let U=0;U<5;U++)O(z,X-F+.05+U*.034,1500+U*90,.05/(U+1),.03);if(N.wer==="koenig")for(let U=0;U<N.n;U++)[0,.19,.3,.36,.395].forEach((q,st)=>O(z,X+.1+U*.17+q,3300+U*280,.07/(1+st*.6),.06))},auslauf:(P,N)=>{let F=v(P,N.ort,.5,.8),z=0,X=.15;for(let U=0;z<1.25;U++)O(F,P+z,640+U%2*85+U*5,.085*(1-z/1.9),.055),T(A(y(F,P+z,.001,.025,.12),"bandpass",2100,1.5),P+z,.04),z+=X,X=Math.max(.021,X*.9)},flaschen:(P,N)=>{let F=v(P,[2.4,1,-1],(N.g||.7)*1.6,.7),z=60/(N.bpm||150);N.noten.forEach(([X,U,q=.5])=>[].concat(U).forEach(st=>tt(F,P+X*z+c(0,.012),st,q*z,.16)))},noten:(P,N)=>{let F=v(P,[-1,2,-5],(N.g||.75)*2.1,.7),z=60/(N.bpm||132);(N.klavier||[]).forEach(([X,U,q=.8])=>[].concat(U).forEach(st=>L(F,P+X*z+c(0,.012),st,q,.2))),(N.kamm||[]).forEach(([X,U,q=.5])=>D(F,P+X*z,U,q*z,.13)),(N.dose||[]).forEach(([X,U=520,q=.12])=>O(F,P+X*z+c(0,.008),U,q,.14)),(N.trommel||[]).forEach(X=>V(F,P+X*z,78,.4,.16))}},kt=(P,N,F)=>{let z=i.createGain();return z.gain.setValueAtTime(0,N),z.gain.linearRampToValueAtTime(1,N+.25),z.gain.setValueAtTime(1,Math.max(N+.25,N+F-.35)),z.gain.linearRampToValueAtTime(0,N+F),z.connect(P),z},_t=(P,N,F)=>{let z=i.createGain(),X=i.createStereoPanner();z.connect(X),X.connect(_);let U=Math.max(2,Math.ceil(N.d*24)),q=new Float32Array(U),st=new Float32Array(U);for(let ft=0;ft<U;ft++){let pt=ft/(U-1)*N.d,qt=S(N.ort,N.t+pt);q[ft]=F*(N.g||1)*qt.g*Dc(pt/.3,0,1)*Dc((N.d-pt)/.3,0,1),st[ft]=qt.pan}return z.gain.setValueCurveAtTime(q,P,N.d),X.pan.setValueCurveAtTime(st,P,N.d),z};return t.filter(P=>P.t<a).forEach(P=>{if(!Dt[P.art])throw new Error("Unbekanntes Tonereignis: "+P.art);Dt[P.art](Math.max(i.currentTime,e+P.t),P.d&&P.t+P.d>a?{...P,d:a-P.t}:P)}),m}var qs={p:[.55,1.6,15.8],z:[.12,1.85,0],f:20.5,blende:2.4},ed=[{p:[-2,1.25,10.8],z:[-2.3,1.09,0],scharf:[-2.7,1.2,.8],f:15.2,zu:.018,blende:1.7},{p:[.7,1.1,10.2],z:[.18,1.32,0],scharf:[.06,1.2,.6],f:17.8,zu:.024,blende:1.7},{p:[1.6,1.2,11.2],z:[2.12,1.24,0],scharf:[2.66,1.3,.6],f:16.1,zu:.015,blende:1.7}],nd={y:0,x:0,z:0,neig:0,dreh:0,nick:0,roll:0,maul:.02,braue:0,braueH:0,quetsch:0,lx:-.6,ly:.06,lz:.46,rx:.6,ry:.06,rz:.46},Lx=["Null.","Eins.","Zwei.","Drei.","Vier.","F\xFCnf.","Sechs!","Sieben!","Acht!!","Neun!!!"],Dx={kroko:[[["Pfui!","Abf\xFChren!","Raus!"],"ruhe"],[["Hm.","Geht so.","Na ja."],"tja"],[["Zwo.","Nicht \xFCbel.","Oho."],"zwei"],[["Drei!","Freispruch!","Genial!"],"boah"]],oma:[[["N\xF6.","Schlimm.","Fr\xFCher: nein."],"null"],[["Na ja.","Setz dich.","Mitleid."],"lies"],[["Brav.","Nett.","Iss was!"],"na"],[["Zack!","Mein Schatz!","Herrlich!"],"zack"]],koenig:[[["Igitt!","Kerker!","Frechheit!"],"huch"],[["Oh je.","M\xFCde.","G\xE4hn."],"ohoh"],[["Oh!","H\xFCbsch.","F\xFCrstlich."],"oh"],[["Drei!!","Jaaa!","Ritterschlag!"],"drei3"]]},Nx={kroko:["Ruhe!","ruhe"],oma:["Na?","na"],koenig:["Hallo!","hallo"]},Uc=class{constructor(t,e,n,s){this.b=new Qo(t,e,n),this.quelle=s||(()=>null),this.alt=null,this.nr=0,this.b.kam=[{t:0,...qs}],this.b.tf.y.x=this.b.tf.y.z=4.4}T(t,e){this.b.bei(this.t0+t,e)}reihe(t,...e){e.forEach(([n,s])=>this.T(n,()=>t.z(s)))}L(t,e,n,s){let r=typeof n=="number"?[[-2.7,.06,2.7][n],1.2,.3]:n;this.ton.push({t,art:e,ort:r,...s})}sagt(t,e,n,s,r=1,a=1){let l=this.b.puppen[e];this.T(t,()=>this.b.blase(l,n,r)),this.L(t,"stimme",e,{wer:l.key,wort:s,g:a})}rums(t,e){this.b.puppen.forEach(n=>{n.p.y.z>-1&&n.stoss({y:e/(1+Math.abs(n.x0-t)*.45),roll:(n.x0-t)*-.12*e})})}schnitt(t,e){this.b.kam.push({t:this.t0+t,schnitt:!0,...e})}fahrt(t,e,n){this.b.kam.push({t:this.t0+t,d:e,...n})}beginne(){let t=this.b,e=t.kam.reduce((r,a,l)=>a.t<=t.t?l:r,0),n=t.blick(t.t,e),s=r=>[r.x,r.y,r.z];if(t.plan=[],t.halt=null,t.flug=null,t.tomate.visible=!1,this.t0=t.t,this.ton=[],this.istTotale=n.p.z>15,t.kam=[{t:t.t,p:s(n.p),z:s(n.z),scharf:s(n.s),f:n.f,blende:n.b}],t.strom.z=t.himmel.z=1,t.konf.teile=t.konf.teile.slice(-380),t.tropfen.teile=t.tropfen.teile.slice(-60),t.blasen.forEach(r=>{r.ab=Math.min(r.ab,t.t)}),this.klang){let{aus:r,ctx:a}=this.klang;try{r.gain.cancelScheduledValues(a.currentTime),r.gain.setTargetAtTime(0,a.currentTime,.05),setTimeout(()=>r.disconnect(),400)}catch{}this.klang=null}t.puppen.forEach(r=>{r.p.dreh.k=150,r.p.dreh.d=15,r.p.y.k=150,r.p.y.d=13})}los(t){this.bis=this.t0+t;let e=this.stumm?null:this.quelle();if(!e||e.state!=="running")return;let n=this.b,s=this.t0,r=n.kam;this.L(0,"keller",null,{d:t+.4});try{this.klang={ctx:e,aus:td(e,this.ton,{start:e.currentTime+.03,laut:.8,dauer:t+.5,blick:a=>n.blick(s+Math.max(0,a),r.reduce((l,o,c)=>o.t<=s+a?c:l,0))})}}catch(a){console.warn("Jury-Ton",a)}}da(t){return!this.s||this.s.phase!=="entlarvung"||t>=this.s.weg}ruhe(t={}){this.b.puppen.forEach((e,n)=>e.z({...nd,...t,y:this.da(n)?t.y||0:-2.7}))}kellenWeg(){this.b.puppen.forEach(t=>{t.p.kh.z=-2.6}),this.T(.6,()=>this.b.puppen.forEach(t=>{t.kelle.visible=!1}))}summeWeg(){let t=this.b;t.dk.x.z=6.5,this.T(1.1,()=>{t.deckel.visible=!1})}fleckenWeg(){let t=this.b.flecken;t.traverse(e=>{e.geometry&&e.geometry.dispose()}),t.clear(),this.b.fleck=null}tafelHoch(){this.b.tf.y.z=4.4,this.b.tf.rz.z=0}tafel(t,e,n){let s=this.b,r=s.tf.y.x>3;r||this.tafelHoch();let a=t+(r?0:.62);return this.T(a-.05,()=>{this.fleckenWeg(),s.schreibe(e,n),s.tf.rz.z=0}),this.T(a,()=>{s.tf.y.z=0,s.tf.rz.v=.5}),this.T(a+.35,()=>{s.wackel.v+=3,s.tf.rx.v=1.2,s.pendel.v+=.42}),this.L(a,"seil",[-.4,3.3,.5]),this.L(a+.36,"pappe",[-.4,3.3,.5]),a}setze(t){let e=this.b,n=this.alt;(!e.puppen.length||t.figuren.join()!==(n&&n.figuren.join()))&&(e.puppen.forEach(a=>{e.sz.remove(a.wurzel),a.wurzel.traverse(l=>{l.geometry&&l.geometry.dispose()})}),(e.blasen||[]).forEach(a=>e.sz.remove(a.g)),e.besetze(t.figuren.map((a,l)=>[a,t.namen[l]]))),this.alt=t,this.s=t,this.nr++,this.beginne();let r=this["p_"+t.phase]||this.p_stand;if(!n&&t.phase!=="jury")return this.stelle(t);r.call(this,t,n)}stelle(t){let e=this.b;e.auf.x=e.auf.z=1,this.ruhe(),e.puppen.forEach(s=>{s.p.y.x=s.p.y.z}),e.kam=[{t:e.t,...qs}];let n=t.phase==="text"?t.text:t.phase==="thema"||t.phase==="schreiben"?t.thema:"";n&&(e.schreibe(n,t.phase==="text"?t.autor:""),e.tf.y.x=e.tf.y.z=0),t.noten&&(t.noten.forEach((s,r)=>{let a=e.puppen[r];a.zeigeNote(s),a.p.kh.x=0,a.z(Nc)}),e.summe(t.noten.reduce((s,r)=>s+r,0)),e.dk.x.x=e.dk.x.v=0,e.dk.h.x=e.dk.h.z=0),this.los(.5)}p_jury(){let t=this.b;this.tafelHoch(),this.kellenWeg(),this.summeWeg(),t.auf.z=0,t.puppen.forEach(l=>l.z({...nd,y:-2.7}));let e=t.auf.x>.2?1.1:.1,[n,s,r]=t.puppen;this.fahrt(0,1,qs),this.T(e,()=>{this.fleckenWeg(),t.auf.z=1}),this.L(e,"laken",[0,.1,1]),[n,s,r].forEach((l,o)=>{let c=e+.75+o*.85;this.T(c,()=>l.z({y:0,maul:.3}).stoss({y:4,neig:1.4-o,roll:o*1.4})),this.L(c,"plopp",o),this.sagt(c+.3,o,...Nx[l.key],1.15,.85),this.reihe(l,[c+.3,{maul:.8,nick:-.15,rx:.95,ry:.95}],[c+.55,{maul:.15}],[c+.7,{maul:.6}],[c+.95,{maul:.02,nick:0,rx:.6,ry:.06,dreh:o<1?.5:o>1?-.5:0}])}),this.L(e,"noten",null,{bpm:132,g:.5,trommel:[0,2,4,6],dose:[[1,700],[3,700],[5,700],[5.5,900],[6.5,700]],kamm:[[2,65,.45],[2.5,67,.45],[3,68,.9],[4,65,.45],[4.5,63,.45],[5,60,.9]]});let a=this.tafel(e+4.1,Ux,"");this.schreck(a+.3),this.los(e+6.6)}schreck(t){this.b.puppen.forEach((e,n)=>{if(e.key==="oma")return this.reihe(e,[t+.4,{dreh:-.3}],[t+.85,{dreh:.1,nick:-.3,braueH:.8}],[t+1.6,{nick:-.12,braueH:.2}]);this.T(t,()=>e.z({braueH:1.3,nick:-.2,maul:.8}).stoss({y:e.key==="koenig"?3:0,quetsch:-1.4,neig:2})),this.L(t+.03,"stimme",n,{wer:e.key,wort:e.key==="koenig"?"huch":"schreck",g:.6}),e.key==="koenig"?this.reihe(e,[t+.2,{y:-1,maul:0}],[t+.8,{y:-.6,dreh:-.5,braueH:.9}],[t+1.3,{y:0,nick:-.2,dreh:-.4,braueH:.3}]):this.reihe(e,[t+.25,{maul:.02}],[t+.5,{dreh:.3,nick:-.12,braueH:.3}])})}p_thema(t){this.ruhe(),this.kellenWeg(),this.summeWeg(),this.totale();let e=this.tafel(.1,t.thema,"");this.schreck(e+.3),this.los(e+2.6)}totale(){this.istTotale?this.fahrt(0,.8,qs):this.schnitt(0,qs)}p_schreiben(t,e){this.ruhe({y:t.runde?-.62:0}),this.kellenWeg(),this.summeWeg(),this.totale(),e.phase!=="thema"&&this.tafel(.1,t.thema,""),[0,1,2].forEach(n=>this.L(.05+n*.09,"plopp",n,{ab:!0})),this.gast=this.b.t+24,this.los(1.4)}p_stimmen(){this.liste()}p_stand(){this.liste()}liste(){this.ruhe({y:-.35}),this.kellenWeg(),this.summeWeg(),this.totale(),this.tafelHoch(),this.L(0,"seil",[-.4,3.3,.5]),this.T(.8,()=>this.fleckenWeg()),this.los(1.4)}p_text(t){if(t.noten)return this.urteil(t);this.ruhe(),this.kellenWeg(),this.summeWeg(),this.totale();let e=this.tafel(.1,t.text,t.autor);this.b.puppen.forEach((n,s)=>{this.reihe(n,[e+.45,{nick:-.24,dreh:[.5,0,-.45][s],braueH:.5}],[e+1.1+s*.2,{dreh:[.3,-.25,-.2][s],maul:.2}],[e+1.3+s*.2,{maul:.02}],[e+1.8+s*.2,{dreh:[.6,.25,-.6][s],maul:.18}],[e+2+s*.2,{maul:.02}]),s<2&&this.L(e+1.1+s*.5,"stimme",s,{wer:n.key,wort:n.key==="koenig"?"oh":n.key==="oma"?"lies":"murmel",g:.35})}),this.los(e+2.8)}urteil(t){let e=this.b,n=a=>Math.floor(Math.random()*a);this.ruhe(),e.puppen.forEach(a=>{a.kelle.visible=!1,a.p.kh.x=a.p.kh.z=-2.6});let s=.15,r=!1;t.noten.forEach((a,l)=>{let o=e.puppen[l],c=e.puppen.filter(_=>_!==o),[h,f]=Dx[o.key][a],u=h[n(h.length)],p=_=>_.x0<o.x0?.7:-.7;c.forEach(_=>this.T(s+.15+n(3)*.1,()=>_.z({dreh:p(_),nick:0,maul:.02})));let d=a===0&&!r&&n(3)>0;d?(r=!0,s=this.wurf(s,l)):this.schnitt(s,ed[l]),s=this["n"+a](s,l,o,u,f,d)}),this.summe(s,t.noten.reduce((a,l)=>a+l,0))}kelle(t,e,n,s){let r=this.b.puppen[e];this.T(t,()=>{r.zeigeNote(n),r.z({...Nc,...s})}),this.L(t,"kelle",e)}wurf(t,e){let n=this.b,s=n.puppen[e],r=e===2?2.42:-2.48,a=-.6;this.schnitt(t,ed[e]),this.reihe(s,[t,{nick:.2,braue:.5,braueH:-.6}],[t+.5,{rx:.7,ry:-.75,neig:-.08}]),this.L(t+.5,"kram",e),this.T(t+.76,()=>{n.greif(s),s.z({rx:.92,ry:.62,rz:.62,neig:.02,dreh:.4,nick:.1})}),this.L(t+.8,"matsch",e);let l=t+1.25;return this.schnitt(l,{p:[.3,1.45,14.6],z:[-.3,2.2,0],f:19.4,blende:2.2}),this.reihe(s,[l+.05,{dreh:.3,neig:-.3,rx:1.12,ry:1,rz:-.2,nick:-.1,y:-.08}]),this.T(l+.42,()=>s.z({dreh:-.35,neig:.3,rx:.84,ry:1.18,rz:1.1,maul:.72,y:.1}).stoss({rx:-1.5,rz:5,neig:1.2})),this.T(l+.5,()=>n.wirf(s,{x:r,y:a})),this.L(l+.46,"wurf",e),this.L(l+.88,"platsch",[-.4,3.3,.5]),this.L(l+.9,"pappe",[-.4,3.3,.5]),this.reihe(s,[l+.65,{rx:.74,ry:.3,neig:.2,y:0}],[l+.85,{rx:.7,ry:-.55,rz:.5,neig:0,maul:.1,nick:-.2,dreh:0}]),n.puppen.forEach(o=>{o!==s&&(this.T(l+.92,()=>o.z({nick:-.3,maul:.75,braueH:1.2,y:-.25}).stoss({y:-3})),this.reihe(o,[l+1.2,{maul:.04,y:0,nick:0,braueH:.3}]))}),l+1.15}n0(t,e,n,s,r,a){let l=t+(a?.05:.7);if(!a){this.reihe(n,[t,{nick:.22,braue:.5,braueH:-.6}]);for(let c=0;c<4;c++)this.T(t+.2+c*.13,()=>n.z({dreh:c%2?.28:-.28}));let o=this.b.strom;[[.3,.5],[.38,.95],[.46,.55],[.6,1]].forEach(([c,h])=>this.T(t+c,()=>{o.z=h})),this.L(t+.3,"flacker",[-3.45,4.1,1.1]),this.L(t+.46,"flacker",[-3.45,4.1,1.1])}return this.kelle(l,e,0,{dreh:0,nick:.08,maul:.5,braue:.3,braueH:-.3}),this.T(l+.28,()=>n.z({maul:0})),this.sagt(l+.08,e,s,r,1.05),this.L(l+.55,"punkte",e,{wer:n.key,n:0}),l+1.6}n1(t,e,n,s,r){this.reihe(n,[t,{roll:.22,nick:.05}],[t+.45,{roll:-.2,braueH:.5}]);let a=t+.85;return this.kelle(a,e,1,{roll:.12,neig:.06,maul:.4,braueH:.5,ry:.34,lx:-.8,ly:.4}),this.reihe(n,[a+.25,{maul:.05}],[a+.45,{lx:-.6,ly:.06,roll:0}]),this.sagt(a+.08,e,s,r,1),this.L(a+.62,"punkte",e,{wer:n.key,n:1}),a+1.4}n2(t,e,n,s,r){this.reihe(n,[t,{roll:.16,nick:.1}],[t+.4,{roll:-.12,dreh:.1}],[t+.7,{roll:0,nick:.3,y:-.5,rx:.78,ry:-.1,maul:0}]);let a=t+1.05;return this.kelle(a,e,2,{y:.06,nick:-.12,dreh:-.1,maul:.85,braueH:.9}),this.reihe(n,[a+.27,{maul:.12,y:0}],[a+.42,{maul:.6}],[a+.62,{maul:.02,nick:0}],[a+.8,{nick:.16}],[a+.95,{nick:-.05}]),this.sagt(a+.06,e,s,r,1.1),this.L(a+.7,"punkte",e,{wer:n.key,n:2,takt:.27}),a+1.6}n3(t,e,n,s,r){let a=this.b;for(let o=0;o<6;o++)this.T(t+.1+o*.07,()=>n.z({x:o%2?.025:-.025}));this.T(t+.55,()=>n.z({y:-.8,x:0,nick:.25,rx:.85,ry:-.2})),this.L(t+.15,"beben",e,{d:.4}),this.L(t+.57,"plopp",e,{ab:!0});let l=t+.9;this.kelle(l,e,3,{y:.16,nick:-.12,maul:1,braueH:1.4,lx:-.92,ly:1.05,ry:.66}),this.T(l,()=>{n.stoss({y:4.5}),a.wackel.v+=3,a.pendel.v+=.5,a.strom.z=1.32,a.strom.v+=6,a.knall(n.x0-.04,-.35,-.3,170,n.x0-1.1*Math.sign(n.x0||1)),this.rums(n.x0,1.8)}),this.T(l+1.2,()=>{a.strom.z=1}),this.L(l,"knall",e);for(let o=0;o<6;o++)this.T(l+.34+o*.2,()=>n.z({y:o%2?.16:-.04,lx:o%2?-.78:-1.05,roll:o%2?.12:-.12,maul:o%2?.95:.3}));return this.T(l+1.6,()=>n.z({y:0,roll:0,maul:.1,lx:-.6,ly:.06})),this.sagt(l+.1,e,s,r,1.35),this.L(l+.08,"punkte",e,{wer:n.key,n:3,takt:.3}),l+1.85}summe(t,e){let n=this.b,s=n.puppen[0];this.fahrt(t,.9,qs),this.T(t+.5,()=>{n.dk.x.x=5.5,n.dk.h.x=-1.02,n.summe(e),n.puppen.forEach(o=>o.z({dreh:o.x0<0?-.6:-.65,nick:-.15,braueH:.9,roll:0}))}),this.L(t+.53,"deckel",[-3.6,3,1.3]),this.T(t+.79,()=>s.z({y:-1.05,nick:.1,maul:0}).stoss({y:-5})),this.L(t+.79,"plopp",0,{ab:!0}),this.T(t+1.17,()=>n.deckelHoch()),this.T(t+1.35,()=>{n.tf.rz.v-=.35,n.wackel.v+=3,n.pendel.v+=.2}),this.L(t+1.17,"seil",[-3.6,3,1.3]),this.L(t+1.5,"scheppern",[-3.6,3,1.3]),this.L(t+1.57,"auslauf",[-3.6,3,1.3]),this.reihe(s,[t+1.45,{y:0,dreh:-.4,nick:-.25,maul:.4}],[t+1.75,{maul:.05,dreh:.15,nick:0,braueH:.2}]);let r=t+1.8,a=Math.random()<.5?0:2,l=n.puppen[a];if(e>=8){this.T(r,()=>{n.knall(-2.7,-.35,-.3,120,-1.5),n.knall(2.6,-.35,-.3,120,1.5),n.strom.z=1.3}),this.L(r,"knall",1),this.L(r+.1,"flaschen",null,{bpm:150,g:.6,noten:[[0,41,.7],[.5,[60,65],.35],[1,36,.7],[1.5,[60,64],.35],[2,41,.7],[2.5,[60,65,69],.35],[3,[48,60,65,69],1.1]]}),this.L(r+.1,"noten",null,{bpm:150,g:.7,trommel:[0,1,2,3],dose:[[.5,760],[1.5,760],[2.5,760],[3,900]]});for(let o=0;o<12;o++)this.T(r+o*.2,()=>n.puppen.forEach((c,h)=>{let f=(o+h)%2;c.z({y:f?.16:-.04,lx:f?-.78:-1.05,ly:1.05,roll:f?.12:-.12,maul:f?.9:.3,dreh:0,braueH:1.2})}));this.T(r+2.4,()=>{n.strom.z=1,n.puppen.forEach(o=>o.z({...Nc,y:0,roll:0,maul:.05,lx:-.6,ly:.06}))})}else e<=1?(this.T(r,()=>{n.tf.rz.z=-.16,n.tf.rz.v-=1.4,n.wackel.v+=4}),this.L(r,"pappe",[-.4,3.3,.5]),this.L(r+.02,"seil",[2,3.3,.5]),[[.1,.4],[.18,.9],[.26,.3],[.4,.8]].forEach(([o,c])=>this.T(r+o,()=>{n.strom.z=c})),this.L(r+.1,"flacker",[-3.45,4.1,1.1]),this.L(r+.26,"flacker",[-3.45,4.1,1.1]),n.puppen.forEach((o,c)=>{this.reihe(o,[r+.1,{nick:-.3,maul:.5,braueH:1.2,dreh:[.4,0,-.4][c]}],[r+.5,{maul:.02}],[r+1.1,{nick:.22,dreh:0,braueH:-.3}])}),this.T(r+2,()=>{n.strom.z=1})):n.puppen.forEach((o,c)=>this.reihe(o,[r+.2+c*.1,{dreh:[.1,0,-.1][c],nick:.04,braueH:.1}]));this.sagt(r+.35,a,Lx[e],e>=8?"drei2":l.key==="oma"?"na":l.key==="koenig"?"ohoh":e>4?"fuenf":"tja",1.3,.8),this.T(r+.35,()=>l.z({maul:.7})),this.T(r+.6,()=>l.z({maul:.05})),this.los(r+2.9)}p_entlarvung(t){let e=this.b,n=t.weg-1;if(this.ruhe(),this.kellenWeg(),this.summeWeg(),this.totale(),this.tafelHoch(),n<0)return e.puppen.forEach((r,a)=>this.T(.3+a*.15,()=>r.z({maul:.5,braueH:1.3,dreh:[.6,0,-.6][a]}).stoss({y:2}))),this.L(.3,"stimme",2,{wer:e.puppen[2].key,wort:"ohoh",g:.8}),this.reihe(e.puppen[0],[.8,{maul:.02}]),this.reihe(e.puppen[1],[.8,{maul:.02}]),this.reihe(e.puppen[2],[.9,{maul:.02}]),this.los(2);let s=e.puppen[n];s.z({y:0});for(let r=0;r<8;r++)this.T(.1+r*.1,()=>s.z({x:r%2?.05:-.05,lx:-.92,ly:r%2?1.1:.8,rx:.92,ry:r%2?.8:1.1,maul:.8,braueH:1.5}));this.L(.1,"stimme",n,{wer:s.key,wort:s.key==="oma"?"zack":s.key==="koenig"?"huch":"schreck",g:1}),this.L(.15,"beben",n,{d:.7}),this.T(.95,()=>s.z({y:.3})),this.T(1.12,()=>{s.p.y.k=260,s.z({y:-2.7,ly:1.4,ry:1.4}),this.rums(s.x0,1.5),e.wackel.v+=2}),this.L(1.12,"plopp",n,{ab:!0}),this.L(1.2,"kram",n),this.L(1.35,"matsch",n),e.puppen.forEach((r,a)=>{a!==n&&this.da(a)&&this.reihe(r,[.2,{dreh:r.x0<s.x0?.7:-.7,braueH:1}],[1.3,{nick:.25,maul:.5}],[1.7,{maul:.02,nick:.1}],[2.4,{dreh:0,nick:0,y:-.3}])}),this.los(2.8)}p_done(){let t=this.b;this.ruhe(),this.kellenWeg(),this.summeWeg(),this.totale(),this.tafelHoch(),this.T(.2,()=>{t.knall(-2.7,-.35,-.3,130,-1.5),t.knall(2.6,-.35,-.3,130,1.5)}),this.L(.2,"knall",1);for(let e=0;e<14;e++)this.T(.2+e*.22,()=>t.puppen.forEach((n,s)=>{let r=(e+s)%2;n.z({y:r?.1:-.1,lx:r?-.78:-1.05,ly:1.05,rx:r?1.05:.78,ry:1.05,maul:r?.8:.2})}));this.T(3.4,()=>this.ruhe()),this.los(3.6)}leben(){let t=this.b;if(!this.s||t.t<Math.max(this.bis||0,this.naechst||0))return;this.naechst=t.t+.9+Math.random()*2.2;let e=Math.floor(Math.random()*3),n=t.puppen[e];if(!this.da(e))return;let s=Math.random();n.z({dreh:(Math.random()-.5)*1.1,nick:(Math.random()-.5)*.2,braueH:s>.7?.7:0,roll:s<.2?.12:0}),s>.8&&(n.z({maul:.35}),t.bei(t.t+.18,()=>n.z({maul:.02}))),this.s.phase==="schreiben"&&t.t>this.gast&&(this.gast=t.t+40,t.hinten.gast=t.t)}bild(t){this.leben();let e=this.b,n=Math.min(14,Math.max(1,Math.round(t*120)));for(;n--;)e.schritt(1/120);e.bild()}},Nc={rx:1.02,ry:.5,rz:.3},Ux="Jede Puppe hat eine geheime Regel.";window.JuryBuehne=Uc;})();
