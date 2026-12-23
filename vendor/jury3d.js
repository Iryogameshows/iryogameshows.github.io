/* Gebaut von tools/jury3d/baue.mjs - nicht von Hand aendern. Enthaelt three.js 0.188.0 (MIT). */
(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Uh=0,Yl=1,zh=2;var Zl=0,Lr=1,Bh=2,Os=3,Pi=0,en=1,kt=2,Ki=0,ks=1,Dr=2,Jl=3,$l=4,ao=5;var Qi=100,Oh=101,kh=102,Hh=103,Gh=104,Vh=200,ji=201,Wh=202,Xh=203,Kl=204,Ql=205,qh=206,Yh=207,Zh=208,Jh=209,$h=210,Kh=211,Qh=212,jh=213,eu=214,Aa=0,Ra=1,Ca=2,bs=3,Pa=4,Ia=5,La=6,Da=7,jl=0,tu=1,nu=2,si=0,ec=1,tc=2,nc=3,ic=4,sc=5,Nr=6,rc=7;var ac=300,xi=301,Ii=302,Fr=303,Ur=304,Es=1e3,ei=1001,Na=1002,zt=1003,oo=1004;var oc=1005;var gn=1006,iu=1007;var es=1008;var bn=1009,lc=1010,cc=1011,Hs=1012,lo=1013,Pn=1014,tn=1015,In=1016,co=1017,ho=1018,ts=1020,hc=35902,uc=35899,dc=1021,fc=1022,$n=1023,ti=1026,ri=1027,uo=1028,fo=1029,Li=1030,po=1031;var mo=1033,zr=33776,Br=33777,Or=33778,kr=33779,go=35840,xo=35841,_o=35842,yo=35843,vo=36196,Mo=37492,So=37496,bo=37488,Eo=37489,Hr=37490,To=37491,wo=37808,Ao=37809,Ro=37810,Co=37811,Po=37812,Io=37813,Lo=37814,Do=37815,No=37816,Fo=37817,Uo=37818,zo=37819,Bo=37820,Oo=37821,ko=36492,Ho=36494,Go=36495,Vo=36283,Wo=36284,Gr=36285,Xo=36286;var or=2300,Fa=2301,Ta=2302,Fl=2303,Ul=2400,zl=2401,Bl=2402;var su=3200;var qo=0,ru=1,_i="",fn="srgb",lr="srgb-linear",cr="linear",bt="srgb";var wa=7680;var au=519,ou=512,lu=513,cu=514,pc=515,hu=516,uu=517,mc=518,gc=519,du=35044;var xc="300 es",Nn=2e3,Ts=2001;function md(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var gd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gd.Float16Array=Float16Array);function xd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fu(){let i=hr("canvas");return i.style.display="block",i}var eh={},ws=null;function _c(...i){let e="THREE."+i.shift();ws?ws("log",e,...i):console.log(e,...i)}function pu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Je(...i){i=pu(i);let e="THREE."+i.shift();if(ws)ws("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ye(...i){i=pu(i);let e="THREE."+i.shift();if(ws)ws("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Fn(...i){let e=i.join(" ");e in eh||(eh[e]=!0,Je(...i))}function mu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var gu={[Aa]:Aa,[Ca]:La,[Pa]:Pa,[bs]:Ia,[Ra]:Ra,[La]:Ca,[Da]:Da,[Ia]:bs},ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ll=Math.PI/180,ur=180/Math.PI;function Gs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function _d(i,e){return(i%e+e)%e}function cl(i,e,t){return(1-t)*i+t*e}function Yo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function yc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function vd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var fe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let o=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],p=r[a+1],u=r[a+2],x=r[a+3];if(f!==x||o!==d||c!==p||h!==u){let g=o*d+c*p+h*u+f*x;g<0&&(d=-d,p=-p,u=-u,x=-x,g=-g);let m=1-l;if(g<.9995){let S=Math.acos(g),M=Math.sin(S);m=Math.sin(m*S)/M,l=Math.sin(l*S)/M,o=o*m+d*l,c=c*m+p*l,h=h*m+u*l,f=f*m+x*l}else{o=o*m+d*l,c=c*m+p*l,h=h*m+u*l,f=f*m+x*l;let S=1/Math.sqrt(o*o+c*c+h*h+f*f);o*=S,c*=S,h*=S,f*=S}}e[t]=o,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],p=r[a+2],u=r[a+3];return e[t]=l*u+h*f+o*p-c*d,e[t+1]=o*u+h*d+c*f-l*p,e[t+2]=c*u+h*p+l*d-o*f,e[t+3]=h*u-l*f-o*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(s/2),f=l(r/2),d=o(n/2),p=o(s/2),u=o(r/2);switch(a){case"XYZ":this._x=d*h*f+c*p*u,this._y=c*p*f-d*h*u,this._z=c*h*u+d*p*f,this._w=c*h*f-d*p*u;break;case"YXZ":this._x=d*h*f+c*p*u,this._y=c*p*f-d*h*u,this._z=c*h*u-d*p*f,this._w=c*h*f+d*p*u;break;case"ZXY":this._x=d*h*f-c*p*u,this._y=c*p*f+d*h*u,this._z=c*h*u+d*p*f,this._w=c*h*f-d*p*u;break;case"ZYX":this._x=d*h*f-c*p*u,this._y=c*p*f+d*h*u,this._z=c*h*u-d*p*f,this._w=c*h*f+d*p*u;break;case"YZX":this._x=d*h*f+c*p*u,this._y=c*p*f+d*h*u,this._z=c*h*u-d*p*f,this._w=c*h*f-d*p*u;break;case"XZY":this._x=d*h*f-c*p*u,this._y=c*p*f-d*h*u,this._z=c*h*u+d*p*f,this._w=c*h*f+d*p*u;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],h=t[6],f=t[10],d=n+l+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-o)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>l&&n>f){let p=2*Math.sqrt(1+n-l-f);this._w=(h-o)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(l>f){let p=2*Math.sqrt(1+l-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(o+h)/p}else{let p=2*Math.sqrt(1+f-n-l);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(o+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,h=t._w;return this._x=n*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-s*l,this._w=a*h-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,t=Math.sin(t*c)/h,this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(th.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(th.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*s-l*n),h=2*(l*t-r*s),f=2*(r*n-a*t);return this.x=t+o*c+a*f-l*h,this.y=n+o*h+l*c-r*f,this.z=s+o*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hl.copy(this).projectOnVector(e),this.sub(hl)}reflect(e){return this.sub(hl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hl=new G,th=new xn,it=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c)}set(e,t,n,s,r,a,l,o,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=l,h[3]=t,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],f=n[7],d=n[2],p=n[5],u=n[8],x=s[0],g=s[3],m=s[6],S=s[1],M=s[4],b=s[7],v=s[2],E=s[5],_=s[8];return r[0]=a*x+l*S+o*v,r[3]=a*g+l*M+o*E,r[6]=a*m+l*b+o*_,r[1]=c*x+h*S+f*v,r[4]=c*g+h*M+f*E,r[7]=c*m+h*b+f*_,r[2]=d*x+p*S+u*v,r[5]=d*g+p*M+u*E,r[8]=d*m+p*b+u*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8];return t*a*h-t*l*c-n*r*h+n*l*o+s*r*c-s*a*o}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],f=h*a-l*c,d=l*o-h*r,p=c*r-a*o,u=t*f+n*d+s*p;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/u;return e[0]=f*x,e[1]=(s*c-h*n)*x,e[2]=(l*n-s*a)*x,e[3]=d*x,e[4]=(h*t-s*o)*x,e[5]=(s*r-l*t)*x,e[6]=p*x,e[7]=(n*o-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+e,-s*c,s*o,-s*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return Fn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ul.makeScale(e,t)),this}rotate(e){return Fn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ul.makeRotation(-e)),this}translate(e,t){return Fn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ul.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ul=new it,nh=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ih=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Md(){let i={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===bt&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[lr]:{primaries:e,whitePoint:n,transfer:cr,toXYZ:nh,fromXYZ:ih,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:nh,fromXYZ:ih,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),i}var yt=Md();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ls,Ua=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ls===void 0&&(ls=hr("canvas")),ls.width=e.width,ls.height=e.height;let s=ls.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ls}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=hr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fi(t[n]/255)*255):t[n]=fi(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sd=0,As=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Gs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(dl(s[a].image)):r.push(dl(s[a]))}else r=dl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function dl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ua.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var bd=0,fl=new G,_n=class i extends ni{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ei,s=ei,r=gn,a=es,l=$n,o=bn,c=i.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Gs(),this.name="",this.source=new As(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fl).x}get height(){return this.source.getSize(fl).y}get depth(){return this.source.getSize(fl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ac)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Es:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case Na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Es:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case Na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=ac;_n.DEFAULT_ANISOTROPY=1;var Et=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,o=e.elements,c=o[0],h=o[4],f=o[8],d=o[1],p=o[5],u=o[9],x=o[2],g=o[6],m=o[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(u-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(u+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,b=(p+1)/2,v=(m+1)/2,E=(h+d)/4,_=(f+x)/4,y=(u+g)/4;return M>b&&M>v?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=_/n):b>v?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=E/s,r=y/s):v<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),n=_/r,s=y/r),this.set(n,s,r,t),this}let S=Math.sqrt((g-u)*(g-u)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(g-u)/S,this.y=(f-x)/S,this.z=(d-h)/S,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},za=class extends ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new As(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends za{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},dr=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ba=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ut=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,l,o,c,h,f,d,p,u,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c,h,f,d,p,u,x,g)}set(e,t,n,s,r,a,l,o,c,h,f,d,p,u,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=l,m[13]=o,m[2]=c,m[6]=h,m[10]=f,m[14]=d,m[3]=p,m[7]=u,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/cs.setFromMatrixColumn(e,0).length(),r=1/cs.setFromMatrixColumn(e,1).length(),a=1/cs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*f,u=l*h,x=l*f;t[0]=o*h,t[4]=-o*f,t[8]=c,t[1]=p+u*c,t[5]=d-x*c,t[9]=-l*o,t[2]=x-d*c,t[6]=u+p*c,t[10]=a*o}else if(e.order==="YXZ"){let d=o*h,p=o*f,u=c*h,x=c*f;t[0]=d+x*l,t[4]=u*l-p,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-l,t[2]=p*l-u,t[6]=x+d*l,t[10]=a*o}else if(e.order==="ZXY"){let d=o*h,p=o*f,u=c*h,x=c*f;t[0]=d-x*l,t[4]=-a*f,t[8]=u+p*l,t[1]=p+u*l,t[5]=a*h,t[9]=x-d*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let d=a*h,p=a*f,u=l*h,x=l*f;t[0]=o*h,t[4]=u*c-p,t[8]=d*c+x,t[1]=o*f,t[5]=x*c+d,t[9]=p*c-u,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let d=a*o,p=a*c,u=l*o,x=l*c;t[0]=o*h,t[4]=x-d*f,t[8]=u*f+p,t[1]=f,t[5]=a*h,t[9]=-l*h,t[2]=-c*h,t[6]=p*f+u,t[10]=d-x*f}else if(e.order==="XZY"){let d=a*o,p=a*c,u=l*o,x=l*c;t[0]=o*h,t[4]=-f,t[8]=c*h,t[1]=d*f+x,t[5]=a*h,t[9]=p*f-u,t[2]=u*f-p,t[6]=l*h,t[10]=x*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ed,e,Td)}lookAt(e,t,n){let s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),vi.crossVectors(n,wn),vi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),vi.crossVectors(n,wn)),vi.normalize(),Jr.crossVectors(wn,vi),s[0]=vi.x,s[4]=Jr.x,s[8]=wn.x,s[1]=vi.y,s[5]=Jr.y,s[9]=wn.y,s[2]=vi.z,s[6]=Jr.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],f=n[5],d=n[9],p=n[13],u=n[2],x=n[6],g=n[10],m=n[14],S=n[3],M=n[7],b=n[11],v=n[15],E=s[0],_=s[4],y=s[8],A=s[12],T=s[1],C=s[5],L=s[9],D=s[13],B=s[2],V=s[6],K=s[10],Y=s[14],ae=s[3],ee=s[7],le=s[11],xe=s[15];return r[0]=a*E+l*T+o*B+c*ae,r[4]=a*_+l*C+o*V+c*ee,r[8]=a*y+l*L+o*K+c*le,r[12]=a*A+l*D+o*Y+c*xe,r[1]=h*E+f*T+d*B+p*ae,r[5]=h*_+f*C+d*V+p*ee,r[9]=h*y+f*L+d*K+p*le,r[13]=h*A+f*D+d*Y+p*xe,r[2]=u*E+x*T+g*B+m*ae,r[6]=u*_+x*C+g*V+m*ee,r[10]=u*y+x*L+g*K+m*le,r[14]=u*A+x*D+g*Y+m*xe,r[3]=S*E+M*T+b*B+v*ae,r[7]=S*_+M*C+b*V+v*ee,r[11]=S*y+M*L+b*K+v*le,r[15]=S*A+M*D+b*Y+v*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],h=e[2],f=e[6],d=e[10],p=e[14],u=e[3],x=e[7],g=e[11],m=e[15],S=o*p-c*d,M=l*p-c*f,b=l*d-o*f,v=a*p-c*h,E=a*d-o*h,_=a*f-l*h;return t*(x*S-g*M+m*b)-n*(u*S-g*v+m*E)+s*(u*M-x*v+m*_)-r*(u*b-x*E+g*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],h=e[10];return t*(a*h-l*c)-n*(r*h-l*o)+s*(r*c-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],f=e[9],d=e[10],p=e[11],u=e[12],x=e[13],g=e[14],m=e[15],S=t*l-n*a,M=t*o-s*a,b=t*c-r*a,v=n*o-s*l,E=n*c-r*l,_=s*c-r*o,y=h*x-f*u,A=h*g-d*u,T=h*m-p*u,C=f*g-d*x,L=f*m-p*x,D=d*m-p*g,B=S*D-M*L+b*C+v*T-E*A+_*y;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/B;return e[0]=(l*D-o*L+c*C)*V,e[1]=(s*L-n*D-r*C)*V,e[2]=(x*_-g*E+m*v)*V,e[3]=(d*E-f*_-p*v)*V,e[4]=(o*T-a*D-c*A)*V,e[5]=(t*D-s*T+r*A)*V,e[6]=(g*b-u*_-m*M)*V,e[7]=(h*_-d*b+p*M)*V,e[8]=(a*L-l*T+c*y)*V,e[9]=(n*T-t*L-r*y)*V,e[10]=(u*E-x*b+m*S)*V,e[11]=(f*b-h*E-p*S)*V,e[12]=(l*A-a*C-o*y)*V,e[13]=(t*C-n*A+s*y)*V,e[14]=(x*M-u*v-g*S)*V,e[15]=(h*v-f*M+d*S)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,o=e.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+n,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,h=a+a,f=l+l,d=r*c,p=r*h,u=r*f,x=a*h,g=a*f,m=l*f,S=o*c,M=o*h,b=o*f,v=n.x,E=n.y,_=n.z;return s[0]=(1-(x+m))*v,s[1]=(p+b)*v,s[2]=(u-M)*v,s[3]=0,s[4]=(p-b)*E,s[5]=(1-(d+m))*E,s[6]=(g+S)*E,s[7]=0,s[8]=(u+M)*_,s[9]=(g-S)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=cs.set(s[0],s[1],s[2]).length(),l=cs.set(s[4],s[5],s[6]).length(),o=cs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Hn.copy(this);let c=1/a,h=1/l,f=1/o;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=f,Hn.elements[9]*=f,Hn.elements[10]*=f,t.setFromRotationMatrix(Hn),n.x=a,n.y=l,n.z=o,this}makePerspective(e,t,n,s,r,a,l=Nn,o=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),u,x;if(o)u=r/(a-r),x=a*r/(a-r);else if(l===Nn)u=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(l===Ts)u=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=Nn,o=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),u,x;if(o)u=1/(a-r),x=a/(a-r);else if(l===Nn)u=-2/(a-r),x=-(a+r)/(a-r);else if(l===Ts)u=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=u,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cs=new G,Hn=new ut,Ed=new G(0,0,0),Td=new G(1,1,1),vi=new G,Jr=new G,wn=new G,sh=new ut,rh=new xn,Xn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return sh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rh.setFromEuler(this),this.setFromQuaternion(rh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wd=0,ah=new G,hs=new xn,li=new ut,$r=new G,Qs=new G,Ad=new G,Rd=new xn,oh=new G(1,0,0),lh=new G(0,1,0),ch=new G(0,0,1),hh={type:"added"},Cd={type:"removed"},us={type:"childadded",child:null},pl={type:"childremoved",child:null},ml=!0,gl=!0,vn=class i extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new Xn,n=new xn,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new it}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=ml,this.matrixWorldAutoUpdate=gl,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.multiply(hs),this}rotateOnWorldAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.premultiply(hs),this}rotateX(e){return this.rotateOnAxis(oh,e)}rotateY(e){return this.rotateOnAxis(lh,e)}rotateZ(e){return this.rotateOnAxis(ch,e)}translateOnAxis(e,t){return ah.copy(e).applyQuaternion(this.quaternion),this.position.add(ah.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oh,e)}translateY(e){return this.translateOnAxis(lh,e)}translateZ(e){return this.translateOnAxis(ch,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$r.copy(e):$r.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(Qs,$r,this.up):li.lookAt($r,Qs,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(li),this.quaternion.premultiply(hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hh),us.child=e,this.dispatchEvent(us),us.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cd),pl.child=e,this.dispatchEvent(pl),pl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hh),us.child=e,this.dispatchEvent(us),us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,e,Ad),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,Rd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let f=o[c];r(e.shapes,f)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),p=a(e.animations),u=a(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),u.length>0&&(n.nodes=u)}return n.object=s,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ml}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ml=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gl=e}};vn.DEFAULT_UP=new G(0,1,0);var Be=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pd={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,u=.005;c.inputState.pinching&&d>p+u?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-u&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Pd)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Be;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},zi={h:0,s:0,l:0};function xl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=yt.workingColorSpace){if(e=_d(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=xl(a,r,e+1/3),this.g=xl(a,r,e),this.b=xl(a,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=fn){function n(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fn){let n=xu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}copyLinearToSRGB(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return yt.workingToColorSpace(ln.copy(this),e),Math.round(ct(ln.r*255,0,255))*65536+Math.round(ct(ln.g*255,0,255))*256+Math.round(ct(ln.b*255,0,255))}getHexString(e=fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(ln.copy(this),t);let n=ln.r,s=ln.g,r=ln.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let f=a-l;switch(c=h<=.5?f/(a+l):f/(2-a-l),a){case n:o=(s-r)/f+(s<r?6:0);break;case s:o=(r-n)/f+2;break;case r:o=(n-s)/f+4;break}o/=6}return e.h=o,e.s=c,e.l=h,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=fn){yt.workingToColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,s=ln.b;return e!==fn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Gn),this.setHSL(Gn.h+e,Gn.s+t,Gn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gn),e.getHSL(zi),Gn.s===0&&(Gn.h=zi.h),zi.s===0&&(zi.h=Gn.h);let n=cl(Gn.h,zi.h,t),s=cl(Gn.s,zi.s,t),r=cl(Gn.l,zi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Ve;Ve.NAMES=xu;var Vi=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vn=new G,ci=new G,_l=new G,hi=new G,ds=new G,fs=new G,uh=new G,yl=new G,vl=new G,Ml=new G,Sl=new Et,bl=new Et,El=new Et,pr=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Vn.subVectors(e,t),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Vn.subVectors(s,t),ci.subVectors(n,t),_l.subVectors(e,t);let a=Vn.dot(Vn),l=Vn.dot(ci),o=Vn.dot(_l),c=ci.dot(ci),h=ci.dot(_l),f=a*c-l*l;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(c*o-l*h)*d,u=(a*h-l*o)*d;return r.set(1-p-u,u,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,s,r,a,l,o){return this.getBarycoord(e,t,n,s,hi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,hi.x),o.addScaledVector(a,hi.y),o.addScaledVector(l,hi.z),o)}static getInterpolatedAttribute(e,t,n,s,r,a){return Sl.setScalar(0),bl.setScalar(0),El.setScalar(0),Sl.fromBufferAttribute(e,t),bl.fromBufferAttribute(e,n),El.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Sl,r.x),a.addScaledVector(bl,r.y),a.addScaledVector(El,r.z),a}static isFrontFacing(e,t,n,s){return Vn.subVectors(n,t),ci.subVectors(e,t),Vn.cross(ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Vn.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;ds.subVectors(s,n),fs.subVectors(r,n),yl.subVectors(e,n);let o=ds.dot(yl),c=fs.dot(yl);if(o<=0&&c<=0)return t.copy(n);vl.subVectors(e,s);let h=ds.dot(vl),f=fs.dot(vl);if(h>=0&&f<=h)return t.copy(s);let d=o*f-h*c;if(d<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),t.copy(n).addScaledVector(ds,a);Ml.subVectors(e,r);let p=ds.dot(Ml),u=fs.dot(Ml);if(u>=0&&p<=u)return t.copy(r);let x=p*c-o*u;if(x<=0&&c>=0&&u<=0)return l=c/(c-u),t.copy(n).addScaledVector(fs,l);let g=h*u-p*f;if(g<=0&&f-h>=0&&p-u>=0)return uh.subVectors(r,s),l=(f-h)/(f-h+(p-u)),t.copy(s).addScaledVector(uh,l);let m=1/(g+x+d);return a=x*m,l=d*m,t.copy(n).addScaledVector(ds,a).addScaledVector(fs,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ii=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Kr.copy(n.boundingBox)),Kr.applyMatrix4(e.matrixWorld),this.union(Kr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(js),Qr.subVectors(this.max,js),ps.subVectors(e.a,js),ms.subVectors(e.b,js),gs.subVectors(e.c,js),!Tl(Id,ps,ms,gs,Qr)))return!1;Mi.subVectors(ms,ps),Si.subVectors(gs,ms),Bi.subVectors(ps,gs);let t=[0,-Mi.z,Mi.y,0,-Si.z,Si.y,0,-Bi.z,Bi.y,Mi.z,0,-Mi.x,Si.z,0,-Si.x,Bi.z,0,-Bi.x,-Mi.y,Mi.x,0,-Si.y,Si.x,0,-Bi.y,Bi.x,0];return Tl(t,ps,ms,gs,Qr)?(jr.crossVectors(Mi,Si),t=[jr.x,jr.y,jr.z],Tl(t,ps,ms,gs,Qr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ui=[new G,new G,new G,new G,new G,new G,new G,new G],Wn=new G,Kr=new ii,ps=new G,ms=new G,gs=new G,Mi=new G,Si=new G,Bi=new G,js=new G,Qr=new G,jr=new G,Oi=new G,Id=[1,0,0,0,1,0,0,0,1];function Tl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Oi.fromArray(i,r);let l=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),o=e.dot(Oi),c=t.dot(Oi),h=n.dot(Oi);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var Vt=new G,ea=new fe,Ld=0,mn=class extends ni{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ld++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=du,this.updateRanges=[],this.gpuType=tn,this.version=0,this._normalizationScale=e!==void 0?yc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ea.fromBufferAttribute(this,t),ea.applyMatrix3(e),this.setXY(t,ea.x,ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):vd(e,this.array)}};var Cs=class extends mn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ps=class extends mn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Qe=class extends mn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dd=new ii,er=new G,wl=new G,pi=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;er.subVectors(e,this.center);let t=er.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(er,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(er.copy(e.center).add(wl)),this.expandByPoint(er.copy(e.center).sub(wl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Nd=0,Dn=new ut,Al=new vn,xs=new G,An=new ii,tr=new ii,Qn=new G,ta=new G,na=new G,Ct=class i extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(md(e)?Ps:Cs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,n){return Dn.makeTranslation(e,t,n),this.applyMatrix4(Dn),this}scale(e,t,n){return Dn.makeScale(e,t,n),this.applyMatrix4(Dn),this}lookAt(e){return Al.lookAt(e),Al.updateMatrix(),this.applyMatrix4(Al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(ta.addVectors(this.boundingBox.min,An.min),na.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(ta),this.boundingBox.expandByPoint(na)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];tr.setFromBufferAttribute(l),this.morphTargetsRelative?(ta.addVectors(An.min,tr.min),na.addVectors(An.max,tr.max),An.expandByPoint(ta),An.expandByPoint(na)):(An.expandByPoint(tr.min),An.expandByPoint(tr.max))}An.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Qn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Qn));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Qn.fromBufferAttribute(l,c),o&&(xs.fromBufferAttribute(e,c),Qn.add(xs)),s=Math.max(s,n.distanceToSquared(Qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)l[A]=new G,o[A]=new G;let h=new G,f=new G,d=new G,p=new fe,u=new fe,x=new fe,g=new G,m=new G;function S(A,T,C){c[A]=c[T]=c[C]=1,h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,T),d.fromBufferAttribute(n,C),p.fromBufferAttribute(r,A),u.fromBufferAttribute(r,T),x.fromBufferAttribute(r,C),f.sub(h),d.sub(h),u.sub(p),x.sub(p);let L=1/(u.x*x.y-x.x*u.y);isFinite(L)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(d,-u.y).multiplyScalar(L),m.copy(d).multiplyScalar(u.x).addScaledVector(f,-x.x).multiplyScalar(L),l[A].add(g),l[T].add(g),l[C].add(g),o[A].add(m),o[T].add(m),o[C].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let A=0,T=M.length;A<T;++A){let C=M[A],L=C.start,D=C.count;for(let B=L,V=Math.min(e.count,L+D);B<V;B+=3)S(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let b=new G,v=new G,E=new G,_=new G;function y(A){E.fromBufferAttribute(s,A),_.copy(E);let T=l[A];b.copy(T),b.sub(E.multiplyScalar(E.dot(T))).normalize(),b.lengthSq()===0&&(Math.abs(_.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(_,b).normalize()),v.crossVectors(_,T);let L=v.dot(o[A])<0?-1:1;a.setXYZW(A,b.x,b.y,b.z,L)}for(let A=0,T=n.count;A<T;++A)c[A]&&y(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new G,r=new G,a=new G,l=new G,o=new G,c=new G,h=new G,f=new G;if(e)for(let d=0,p=e.count;d<p;d+=3){let u=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,u),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),l.fromBufferAttribute(n,u),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.add(h),o.add(h),c.add(h),n.setXYZ(u,l.x,l.y,l.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qn.fromBufferAttribute(e,t),Qn.normalize(),e.setXYZ(t,Qn.x,Qn.y,Qn.z)}toNonIndexed(){function e(l,o){let c=l.array,h=l.itemSize,f=l.normalized,d=new c.constructor(o.length*h),p=0,u=0;for(let x=0,g=o.length;x<g;x++){l.isInterleavedBufferAttribute?p=o[x]*l.data.stride+l.offset:p=o[x]*h;for(let m=0;m<h;m++)d[u++]=c[p++]}return new mn(d,h,f)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=e(o,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,f=c.length;h<f;h++){let d=c[h],p=e(d,n);o.push(p)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(s[o]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Rl=new G,Fd=new G,Ud=new it,pn=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Rl.subVectors(n,t).cross(Fd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Rl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ud.getNormalMatrix(e),s=this.coplanarPoint(Rl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},zd=0,qn=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=ks,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kl,this.blendDst=Ql,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=au,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wa,this.stencilZFail=wa,this.stencilZPass=wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new pn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new fe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var di=new G,Cl=new G,ia=new G,sa=new G,mr=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Cl.copy(e).add(t).multiplyScalar(.5),ia.copy(t).sub(e).normalize(),sa.copy(this.origin).sub(Cl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ia),l=sa.dot(this.direction),o=-sa.dot(ia),c=sa.lengthSq(),h=Math.abs(1-a*a),f,d,p,u;if(h>0)if(f=a*o-l,d=a*l-o,u=r*h,f>=0)if(d>=-u)if(d<=u){let x=1/h;f*=x,d*=x,p=f*(f+a*d+2*l)+d*(a*f+d+2*o)+c}else d=r,f=Math.max(0,-(a*d+l)),p=-f*f+d*(d+2*o)+c;else d=-r,f=Math.max(0,-(a*d+l)),p=-f*f+d*(d+2*o)+c;else d<=-u?(f=Math.max(0,-(-a*r+l)),d=f>0?-r:Math.min(Math.max(-r,-o),r),p=-f*f+d*(d+2*o)+c):d<=u?(f=0,d=Math.min(Math.max(-r,-o),r),p=d*(d+2*o)+c):(f=Math.max(0,-(a*r+l)),d=f>0?r:Math.min(Math.max(-r,-o),r),p=-f*f+d*(d+2*o)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+l)),p=-f*f+d*(d+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Cl).addScaledVector(ia,d),p}intersectSphere(e,t){if(e.radius<0)return null;di.subVectors(e.center,this.origin);let n=di.dot(this.direction),s=di.dot(di)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(l=(e.min.z-d.z)*f,o=(e.max.z-d.z)*f):(l=(e.max.z-d.z)*f,o=(e.min.z-d.z)*f),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,f=e.x-a.x,d=e.y-a.y,p=e.z-a.z,u=t.x-a.x,x=t.y-a.y,g=t.z-a.z,m=n.x-a.x,S=n.y-a.y,M=n.z-a.z,b=Math.abs(o),v=Math.abs(c),E=Math.abs(h),_,y,A,T,C,L,D,B,V,K,Y,ae;if(b>=v&&b>=E?(A=o,L=f,V=u,ae=m,o>=0?(_=c,y=h,T=d,C=p,D=x,B=g,K=S,Y=M):(_=h,y=c,T=p,C=d,D=g,B=x,K=M,Y=S)):v>=E?(A=c,L=d,V=x,ae=S,c>=0?(_=h,y=o,T=p,C=f,D=g,B=u,K=M,Y=m):(_=o,y=h,T=f,C=p,D=u,B=g,K=m,Y=M)):(A=h,L=p,V=g,ae=M,h>=0?(_=o,y=c,T=f,C=d,D=u,B=x,K=m,Y=S):(_=c,y=o,T=d,C=f,D=x,B=u,K=S,Y=m)),A===0)return null;let ee=_/A,le=y/A,xe=1/A,Re=T-ee*L,We=C-le*L,te=D-ee*V,Me=B-le*V,De=K-ee*ae,He=Y-le*ae,_e=De*Me-He*te,P=Re*He-We*De,N=te*We-Me*Re;if(s){if(_e<0||P<0||N<0)return null}else if((_e<0||P<0||N<0)&&(_e>0||P>0||N>0))return null;let U=_e+P+N;if(U===0)return null;let O=xe*(_e*L+P*V+N*ae);return(U>0?O<0:O>0)?null:this.at(O/U,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yn=class extends qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},dh=new ut,ki=new mr,ra=new pi,fh=new G,aa=new G,oa=new G,la=new G,ph=new G,mh=new G,gh=new G,ca=new fe,ha=new fe,ua=new fe,Pl=new Et,da=new Et,xh=new G,fa=new G,Wt=class extends vn{constructor(e=new Ct,t=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){da.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=o[c];f!==0&&(Pl.fromBufferAttribute(a[c],t),l?da.addScaledVector(Pl,f):da.addScaledVector(Pl.sub(n),f))}n.add(da)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(r),ki.copy(e.ray).recast(e.near),!(ra.containsPoint(ki.origin)===!1&&(ki.intersectSphere(ra,fh)===null||ki.origin.distanceToSquared(fh)>(e.far-e.near)**2))&&(dh.copy(r).invert(),ki.copy(e.ray).applyMatrix4(dh),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(a))for(let u=0,x=d.length;u<x;u++){let g=d[u],m=a[g.materialIndex],S=Math.max(g.start,p.start),M=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let b=S,v=M;b<v;b+=3){let E=l.getX(b),_=l.getX(b+1),y=l.getX(b+2);s=pa(this,m,e,n,c,h,f,E,_,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let u=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=u,m=x;g<m;g+=3){let S=l.getX(g),M=l.getX(g+1),b=l.getX(g+2);s=pa(this,a,e,n,c,h,f,S,M,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let u=0,x=d.length;u<x;u++){let g=d[u],m=a[g.materialIndex],S=Math.max(g.start,p.start),M=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let b=S,v=M;b<v;b+=3){let E=b,_=b+1,y=b+2;s=pa(this,m,e,n,c,h,f,E,_,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let u=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=u,m=x;g<m;g+=3){let S=g,M=g+1,b=g+2;s=pa(this,a,e,n,c,h,f,S,M,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Bd(i,e,t,n,s,r,a,l){let o;if(e.side===en?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,e.side===Pi,l),o===null)return null;fa.copy(l),fa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(fa);return c<t.near||c>t.far?null:{distance:c,point:fa.clone(),object:i}}function pa(i,e,t,n,s,r,a,l,o,c){i.getVertexAttribute("position",l,aa),i.getVertexAttribute("position",o,oa),i.getVertexAttribute("position",c,la);let h=Bd(i,e,t,n,aa,oa,la,xh);if(h){let f=new G;pr.getBarycoord(xh,aa,oa,la,f),s&&(i.getVertexAttribute("uv",l,ca),i.getVertexAttribute("uv",o,ha),i.getVertexAttribute("uv",c,ua),h.uv=new fe().addScaledVector(ca,f.x).addScaledVector(ha,f.y).addScaledVector(ua,f.z)),r&&(i.getVertexAttribute("uv1",l,ca),i.getVertexAttribute("uv1",o,ha),i.getVertexAttribute("uv1",c,ua),h.uv1=new fe().addScaledVector(ca,f.x).addScaledVector(ha,f.y).addScaledVector(ua,f.z)),a&&(i.getVertexAttribute("normal",l,ph),i.getVertexAttribute("normal",o,mh),i.getVertexAttribute("normal",c,gh),h.normal=new G().addScaledVector(ph,f.x).addScaledVector(mh,f.y).addScaledVector(gh,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:o,c,normal:new G,materialIndex:0};pr.getNormal(aa,oa,la,d.normal),h.face=d,h.barycoord=f}return h}var gr=class extends _n{constructor(e=null,t=1,n=1,s,r,a,l,o,c=zt,h=zt,f,d){super(null,a,l,o,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Is=class extends mn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_s=new ut,_h=new ut,ma=[],yh=new ii,Od=new ut,nr=new Wt,ir=new pi,mi=class extends Wt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Is(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Od)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),yh.copy(e.boundingBox).applyMatrix4(_s),this.boundingBox.union(yh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),ir.copy(e.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(n),e.ray.intersectsSphere(ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_s),_h.multiplyMatrices(n,_s),nr.matrixWorld=_h,nr.raycast(e,ma);for(let a=0,l=ma.length;a<l;a++){let o=ma[a];o.instanceId=r,o.object=this,t.push(o)}ma.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new gr(new Float32Array(s*this.count),s,this.count,uo,tn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*e;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Hi=new pi,kd=new fe(.5,.5),ga=new G,Ei=class{constructor(e=new pn,t=new pn,n=new pn,s=new pn,r=new pn,a=new pn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],f=r[5],d=r[6],p=r[7],u=r[8],x=r[9],g=r[10],m=r[11],S=r[12],M=r[13],b=r[14],v=r[15];if(s[0].setComponents(c-a,p-h,m-u,v-S).normalize(),s[1].setComponents(c+a,p+h,m+u,v+S).normalize(),s[2].setComponents(c+l,p+f,m+x,v+M).normalize(),s[3].setComponents(c-l,p-f,m-x,v-M).normalize(),n)s[4].setComponents(o,d,g,b).normalize(),s[5].setComponents(c-o,p-d,m-g,v-b).normalize();else if(s[4].setComponents(c-o,p-d,m-g,v-b).normalize(),t===Nn)s[5].setComponents(c+o,p+d,m+g,v+b).normalize();else if(t===Ts)s[5].setComponents(o,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(e){Hi.center.set(0,0,0);let t=kd.distanceTo(e.center);return Hi.radius=.7071067811865476+t,Hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ga.x=s.normal.x>0?e.max.x:e.min.x,ga.y=s.normal.y>0?e.max.y:e.min.y,ga.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ga)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vh=new ut,Oa=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];vh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ei),n[s].setFromProjectionMatrix(vh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ei),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ka=class extends qn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mh=new ut,Ol=new mr,xa=new pi,_a=new G,xr=class extends vn{constructor(e=new Ct,t=new ka){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(s),xa.radius+=r,e.ray.intersectsSphere(xa)===!1)return;Mh.copy(s).invert(),Ol.copy(e.ray).applyMatrix4(Mh);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let u=d,x=p;u<x;u++){let g=c.getX(u);_a.fromBufferAttribute(f,g),Sh(_a,g,o,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let u=d,x=p;u<x;u++)_a.fromBufferAttribute(f,u),Sh(_a,u,o,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Sh(i,e,t,n,s,r,a){let l=Ol.distanceSqToPoint(i);if(l<t){let o=new G;Ol.closestPointToPoint(i,o),o.applyMatrix4(n);let c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var _r=class extends _n{constructor(e=[],t=xi,n,s,r,a,l,o,c,h){super(e,t,n,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yr=class extends _n{constructor(e,t,n,s,r,a,l,o,c){super(e,t,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zn=class extends _n{constructor(e,t,n=Pn,s,r,a,l=zt,o=zt,c,h=ti,f=1){if(h!==ti&&h!==ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new As(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},vr=class extends Zn{constructor(e,t=Pn,n=xi,s,r,a=zt,l=zt,o,c=ti){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,l,o,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Mr=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},cn=class i extends Ct{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],f=[],d=0,p=0;u("z","y","x",-1,-1,n,t,e,a,r,0),u("z","y","x",1,-1,n,t,-e,a,r,1),u("x","z","y",1,1,e,n,t,s,a,2),u("x","z","y",1,-1,e,n,-t,s,a,3),u("x","y","z",1,-1,e,t,n,s,r,4),u("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(f,2));function u(x,g,m,S,M,b,v,E,_,y,A){let T=b/_,C=v/y,L=b/2,D=v/2,B=E/2,V=_+1,K=y+1,Y=0,ae=0,ee=new G;for(let le=0;le<K;le++){let xe=le*C-D;for(let Re=0;Re<V;Re++){let We=Re*T-L;ee[x]=We*S,ee[g]=xe*M,ee[m]=B,c.push(ee.x,ee.y,ee.z),ee[x]=0,ee[g]=0,ee[m]=E>0?1:-1,h.push(ee.x,ee.y,ee.z),f.push(Re/_),f.push(1-le/y),Y+=1}}for(let le=0;le<y;le++)for(let xe=0;xe<_;xe++){let Re=d+xe+V*le,We=d+xe+V*(le+1),te=d+(xe+1)+V*(le+1),Me=d+(xe+1)+V*le;o.push(Re,We,Me),o.push(We,te,Me),ae+=6}l.addGroup(p,ae,A),p+=ae,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Sn=class i extends Ct{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],l=[],o=[],c=[],h=t/2,f=Math.PI/2*e,d=t,p=2*f+d,u=n*2+r,x=s+1,g=new G,m=new G;for(let S=0;S<=u;S++){let M=0,b=0,v=0,E=0;if(S<=n){let A=S/n,T=A*Math.PI/2;b=-h-e*Math.cos(T),v=e*Math.sin(T),E=-e*Math.cos(T),M=A*f}else if(S<=n+r){let A=(S-n)/r;b=-h+A*t,v=e,E=0,M=f+A*d}else{let A=(S-n-r)/n,T=A*Math.PI/2;b=h+e*Math.sin(T),v=e*Math.cos(T),E=e*Math.sin(T),M=f+d+A*f}let _=Math.max(0,Math.min(1,M/p)),y=0;S===0?y=-.5/s:S===u&&(y=.5/s);for(let A=0;A<=s;A++){let T=A/s,C=T*Math.PI*2,L=Math.sin(C),D=Math.cos(C);m.x=-v*D,m.y=b,m.z=v*L,l.push(m.x,m.y,m.z),g.set(-v*D,E,v*L),g.normalize(),o.push(g.x,g.y,g.z),c.push(T+y,_)}if(S>0){let A=(S-1)*x;for(let T=0;T<s;T++){let C=A+T,L=A+T+1,D=S*x+T,B=S*x+T+1;a.push(C,L,D),a.push(L,B,D)}}}this.setIndex(a),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(o,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},gi=class i extends Ct{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],l=[],o=[],c=new G,h=new fe;a.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let p=n+f/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,o.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},tt=class i extends Ct{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],p=[],u=0,x=[],g=n/2,m=0;S(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Qe(f,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(p,2));function S(){let b=new G,v=new G,E=0,_=(t-e)/n;for(let y=0;y<=r;y++){let A=[],T=y/r,C=T*(t-e)+e;for(let L=0;L<=s;L++){let D=L/s,B=D*o+l,V=Math.sin(B),K=Math.cos(B);v.x=C*V,v.y=-T*n+g,v.z=C*K,f.push(v.x,v.y,v.z),b.set(V,_,K).normalize(),d.push(b.x,b.y,b.z),p.push(D,1-T),A.push(u++)}x.push(A)}for(let y=0;y<s;y++)for(let A=0;A<r;A++){let T=x[A][y],C=x[A+1][y],L=x[A+1][y+1],D=x[A][y+1];(e>0||A!==0)&&(h.push(T,C,D),E+=3),(t>0||A!==r-1)&&(h.push(C,L,D),E+=3)}c.addGroup(m,E,0),m+=E}function M(b){let v=u,E=new fe,_=new G,y=0,A=b===!0?e:t,T=b===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,g*T,0),d.push(0,T,0),p.push(.5,.5),u++;let C=u;for(let L=0;L<=s;L++){let B=L/s*o+l,V=Math.cos(B),K=Math.sin(B);_.x=A*K,_.y=g*T,_.z=A*V,f.push(_.x,_.y,_.z),d.push(0,T,0),E.x=V*.5+.5,E.y=K*.5*T+.5,p.push(E.x,E.y),u++}for(let L=0;L<s;L++){let D=v+L,B=C+L;b===!0?h.push(B,B+1,D):h.push(B+1,B,D),y+=3}c.addGroup(m,y,b===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ls=class i extends tt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,e,t,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=n[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=t||(a.isVector2?new fe:new G);return o.copy(l).sub(a).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,s=[],r=[],a=[],l=new G,o=new ut;for(let p=0;p<=e;p++){let u=p/e;s[p]=this.getTangentAt(u,new G)}r[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),l.crossVectors(s[p-1],s[p]),l.length()>Number.EPSILON){l.normalize();let u=Math.acos(ct(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(o.makeRotationAxis(l,u))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(ct(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(p=-p);for(let u=1;u<=e;u++)r[u].applyMatrix4(o.makeRotationAxis(s[u],p*u)),a[u].crossVectors(s[u],r[u])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ds=class extends Rn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(e,t=new fe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=o-this.aX,p=c-this.aY;o=d*h-p*f+this.aX,c=d*f+p*h+this.aY}return n.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ha=class extends Ds{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vc(){let i=0,e=0,t=0,n=0;function s(r,a,l,o){i=r,e=l,t=-3*r+3*a-2*l-o,n=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,h,f){let d=(a-r)/c-(l-r)/(c+h)+(l-a)/h,p=(l-a)/h-(o-a)/(h+f)+(o-l)/f;d*=h,p*=h,s(a,l,d,p)},calc:function(r){let a=r*r,l=a*r;return i+e*r+t*a+n*l}}}var bh=new G,Eh=new G,Il=new vc,Ll=new vc,Dl=new vc,Wi=class extends Rn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(Eh.subVectors(s[0],s[1]).add(s[0]),c=Eh);let f=s[l%r],d=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(bh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=bh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,u=Math.pow(c.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),u<1e-4&&(u=x),g<1e-4&&(g=x),Il.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,u,x,g),Ll.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,u,x,g),Dl.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,u,x,g)}else this.curveType==="catmullrom"&&(Il.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Ll.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Dl.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Il.calc(o),Ll.calc(o),Dl.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Th(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,l=i*i,o=i*l;return(2*t-2*n+r+a)*o+(-3*t+3*n-2*r-a)*l+r*i+t}function Hd(i,e){let t=1-i;return t*t*e}function Gd(i,e){return 2*(1-i)*i*e}function Vd(i,e){return i*i*e}function rr(i,e,t,n){return Hd(i,e)+Gd(i,t)+Vd(i,n)}function Wd(i,e){let t=1-i;return t*t*t*e}function Xd(i,e){let t=1-i;return 3*t*t*i*e}function qd(i,e){return 3*(1-i)*i*i*e}function Yd(i,e){return i*i*i*e}function ar(i,e,t,n,s){return Wd(i,e)+Xd(i,t)+qd(i,n)+Yd(i,s)}var Sr=class extends Rn{constructor(e=new fe,t=new fe,n=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new fe){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(ar(e,s.x,r.x,a.x,l.x),ar(e,s.y,r.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ga=class extends Rn{constructor(e=new G,t=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(ar(e,s.x,r.x,a.x,l.x),ar(e,s.y,r.y,a.y,l.y),ar(e,s.z,r.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},br=class extends Rn{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Va=class extends Rn{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Er=class extends Rn{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(rr(e,s.x,r.x,a.x),rr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xi=class extends Rn{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(rr(e,s.x,r.x,a.x),rr(e,s.y,r.y,a.y),rr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ti=class extends Rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Th(l,o.x,c.x,h.x,f.x),Th(l,o.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new fe().fromArray(s))}return this}},Wa=Object.freeze({__proto__:null,ArcCurve:Ha,CatmullRomCurve3:Wi,CubicBezierCurve:Sr,CubicBezierCurve3:Ga,EllipseCurve:Ds,LineCurve:br,LineCurve3:Va,QuadraticBezierCurve:Er,QuadraticBezierCurve3:Xi,SplineCurve:Ti}),Xa=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],o=l.getLength(),c=o===0?0:1-a/o;return l.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,o=a.getPoints(l);for(let c=0;c<o.length;c++){let h=o[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Wa[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},wi=class extends Xa{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new br(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Er(this.currentPoint.clone(),new fe(e,t),new fe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let l=new Sr(this.currentPoint.clone(),new fe(e,t),new fe(n,s),new fe(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ti(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+l,t+o,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,l,o){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,l,o),this}absellipse(e,t,n,s,r,a,l,o){let c=new Ds(e,t,n,s,r,a,l,o);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Un=class extends wi{constructor(e){super(e),this.uuid=Gs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new wi().fromJSON(s))}return this}};function Zd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=_u(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let l,o,c;if(n&&(r=jd(i,e,r,t)),i.length>80*t){l=i[0],o=i[1];let h=l,f=o;for(let d=t;d<s;d+=t){let p=i[d],u=i[d+1];p<l&&(l=p),u<o&&(o=u),p>h&&(h=p),u>f&&(f=u)}c=Math.max(h-l,f-o),c=c!==0?32767/c:0}return Tr(r,a,t,l,o,c,0),a}function _u(i,e,t,n,s){let r;if(s===uf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=wh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=wh(a/n|0,i[a],i[a+1],r);return r&&Ns(r,r.next)&&(Ar(r),r=r.next),r}function qi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ns(t,t.next)||Ut(t.prev,t,t.next)===0)){if(Ar(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Tr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&rf(i,n,s,r);let l=i;for(;i.prev!==i.next;){let o=i.prev,c=i.next;if(r?$d(i,n,s,r):Jd(i)){e.push(o.i,i.i,c.i),Ar(i),i=c.next,l=c.next;continue}if(i=c,i===l){a?a===1?(i=Kd(qi(i),e),Tr(i,e,t,n,s,r,2)):a===2&&Qd(i,e,t,n,s,r):Tr(qi(i),e,t,n,s,r,1);break}}}function Jd(i){let e=i.prev,t=i,n=i.next;if(Ut(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,l=e.y,o=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(l,o,c),d=Math.max(s,r,a),p=Math.max(l,o,c),u=n.next;for(;u!==e;){if(u.x>=h&&u.x<=d&&u.y>=f&&u.y<=p&&sr(s,l,r,o,a,c,u.x,u.y)&&Ut(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function $d(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ut(s,r,a)>=0)return!1;let l=s.x,o=r.x,c=a.x,h=s.y,f=r.y,d=a.y,p=Math.min(l,o,c),u=Math.min(h,f,d),x=Math.max(l,o,c),g=Math.max(h,f,d),m=kl(p,u,e,t,n),S=kl(x,g,e,t,n),M=i.prevZ,b=i.nextZ;for(;M&&M.z>=m&&b&&b.z<=S;){if(M.x>=p&&M.x<=x&&M.y>=u&&M.y<=g&&M!==s&&M!==a&&sr(l,h,o,f,c,d,M.x,M.y)&&Ut(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=p&&b.x<=x&&b.y>=u&&b.y<=g&&b!==s&&b!==a&&sr(l,h,o,f,c,d,b.x,b.y)&&Ut(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=m;){if(M.x>=p&&M.x<=x&&M.y>=u&&M.y<=g&&M!==s&&M!==a&&sr(l,h,o,f,c,d,M.x,M.y)&&Ut(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=S;){if(b.x>=p&&b.x<=x&&b.y>=u&&b.y<=g&&b!==s&&b!==a&&sr(l,h,o,f,c,d,b.x,b.y)&&Ut(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Kd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ns(n,s)&&vu(n,t,t.next,s)&&wr(n,s)&&wr(s,n)&&(e.push(n.i,t.i,s.i),Ar(t),Ar(t.next),t=i=s),t=t.next}while(t!==i);return qi(t)}function Qd(i,e,t,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&lf(a,l)){let o=Mu(a,l);a=qi(a,a.next),o=qi(o,o.next),Tr(a,e,t,n,s,r,0),Tr(o,e,t,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function jd(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let l=e[r]*n,o=r<a-1?e[r+1]*n:i.length,c=_u(i,l,o,n,!1);c===c.next&&(c.steiner=!0),s.push(of(c))}s.sort(ef);for(let r=0;r<s.length;r++)t=tf(s[r],t);return t}function ef(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function tf(i,e){let t=nf(i,e);if(!t)return e;let n=Mu(t,i);return qi(n,n.next),qi(t,t.next)}function nf(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ns(i,t))return t;do{if(Ns(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,o=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=o&&n!==t.x&&yu(s<c?n:r,s,o,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);wr(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&sf(a,t)))&&(a=t,h=f)}t=t.next}while(t!==l);return a}function sf(i,e){return Ut(i.prev,i,e.prev)<0&&Ut(e.next,i,i.next)<0}function rf(i,e,t,n){let s=i;do s.z===0&&(s.z=kl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,af(s)}function af(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,l=0;for(let c=0;c<t&&(l++,a=a.nextZ,!!a);c++);let o=t;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function kl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function of(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function yu(i,e,t,n,s,r,a,l){return(s-a)*(e-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(t-a)*(e-l)&&(t-a)*(r-l)>=(s-a)*(n-l)}function sr(i,e,t,n,s,r,a,l){return!(i===a&&e===l)&&yu(i,e,t,n,s,r,a,l)}function lf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!cf(i,e)&&(wr(i,e)&&wr(e,i)&&hf(i,e)&&(Ut(i.prev,i,e.prev)||Ut(i,e.prev,e))||Ns(i,e)&&Ut(i.prev,i,i.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ns(i,e){return i.x===e.x&&i.y===e.y}function vu(i,e,t,n){let s=va(Ut(i,e,t)),r=va(Ut(i,e,n)),a=va(Ut(t,n,i)),l=va(Ut(t,n,e));return!!(s!==r&&a!==l||s===0&&ya(i,t,e)||r===0&&ya(i,n,e)||a===0&&ya(t,i,n)||l===0&&ya(t,e,n))}function ya(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function va(i){return i>0?1:i<0?-1:0}function cf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&vu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function wr(i,e){return Ut(i.prev,i,i.next)<0?Ut(i,e,i.next)>=0&&Ut(i,i.prev,e)>=0:Ut(i,e,i.prev)<0||Ut(i,i.next,e)<0}function hf(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Mu(i,e){let t=Hl(i.i,i.x,i.y),n=Hl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function wh(i,e,t,n){let s=Hl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ar(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Hl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function uf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Gl=class{static triangulate(e,t,n=2){return Zd(e,t,n)}},Gi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Ah(e),Rh(n,e);let a=e.length;t.forEach(Ah);for(let o=0;o<t.length;o++)s.push(a),a+=t[o].length,Rh(n,t[o]);let l=Gl.triangulate(n,s);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}};function Ah(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Rh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Jn=class i extends Ct{constructor(e=new Un([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let l=0,o=e.length;l<o;l++){let c=e[l];a(c)}this.setAttribute("position",new Qe(s,3)),this.setAttribute("uv",new Qe(r,2)),this.computeVertexNormals();function a(l){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,u=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:df,M,b=!1,v,E,_,y;if(m){M=m.getSpacedPoints(h),b=!0,d=!1;let F=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(h,F),E=new G,_=new G,y=new G}d||(g=0,p=0,u=0,x=0);let A=l.extractPoints(c),T=A.shape,C=A.holes;!Gi.isClockWise(T)&&(T=T.reverse());for(let F=0,X=C.length;F<X;F++){let se=C[F];Gi.isClockWise(se)&&(C[F]=se.reverse())}function D(F){let se=10000000000000001e-36,pe=F[0];for(let me=1;me<=F.length;me++){let Xe=me%F.length,ze=F[Xe],at=ze.x-pe.x,xt=ze.y-pe.y,Mt=at*at+xt*xt,H=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(pe.x),Math.abs(pe.y)),Ht=se*H*H;if(Mt<=Ht){F.splice(Xe,1),me--;continue}pe=ze}}D(T),C.forEach(D);let B=C.length,V=T;for(let F=0;F<B;F++){let X=C[F];T=T.concat(X)}function K(F,X,se){return X||Ye("ExtrudeGeometry: vec does not exist"),F.clone().addScaledVector(X,se)}let Y=T.length;function ae(F,X,se){let pe,me,Xe,ze=F.x-X.x,at=F.y-X.y,xt=se.x-F.x,Mt=se.y-F.y,H=ze*ze+at*at,Ht=ze*Mt-at*xt;if(Math.abs(Ht)>Number.EPSILON){let ft=Math.sqrt(H),At=Math.sqrt(xt*xt+Mt*Mt),ye=X.x-at/ft,Bt=X.y+ze/ft,qe=se.x-Mt/At,et=se.y+xt/At,I=((qe-ye)*Mt-(et-Bt)*xt)/(ze*Mt-at*xt);pe=ye+ze*I-F.x,me=Bt+at*I-F.y;let w=pe*pe+me*me;if(w<=2)return new fe(pe,me);Xe=Math.sqrt(w/2)}else{let ft=!1;ze>Number.EPSILON?xt>Number.EPSILON&&(ft=!0):ze<-Number.EPSILON?xt<-Number.EPSILON&&(ft=!0):Math.sign(at)===Math.sign(Mt)&&(ft=!0),ft?(pe=-at,me=ze,Xe=Math.sqrt(H)):(pe=ze,me=at,Xe=Math.sqrt(H/2))}return new fe(pe/Xe,me/Xe)}let ee=[];for(let F=0,X=V.length,se=X-1,pe=F+1;F<X;F++,se++,pe++)se===X&&(se=0),pe===X&&(pe=0),ee[F]=ae(V[F],V[se],V[pe]);let le=[],xe,Re=ee.concat();for(let F=0,X=B;F<X;F++){let se=C[F];xe=[];for(let pe=0,me=se.length,Xe=me-1,ze=pe+1;pe<me;pe++,Xe++,ze++)Xe===me&&(Xe=0),ze===me&&(ze=0),xe[pe]=ae(se[pe],se[Xe],se[ze]);le.push(xe),Re=Re.concat(xe)}let We;if(g===0)We=Gi.triangulateShape(V,C);else{let F=[],X=[];for(let se=0;se<g;se++){let pe=se/g,me=p*Math.cos(pe*Math.PI/2),Xe=u*Math.sin(pe*Math.PI/2)+x;for(let ze=0,at=V.length;ze<at;ze++){let xt=K(V[ze],ee[ze],Xe);P(xt.x,xt.y,-me),pe===0&&F.push(xt)}for(let ze=0,at=B;ze<at;ze++){let xt=C[ze];xe=le[ze];let Mt=[];for(let H=0,Ht=xt.length;H<Ht;H++){let ft=K(xt[H],xe[H],Xe);P(ft.x,ft.y,-me),pe===0&&Mt.push(ft)}pe===0&&X.push(Mt)}}We=Gi.triangulateShape(F,X)}let te=We.length,Me=u+x;for(let F=0;F<Y;F++){let X=d?K(T[F],Re[F],Me):T[F];b?(_.copy(v.normals[0]).multiplyScalar(X.x),E.copy(v.binormals[0]).multiplyScalar(X.y),y.copy(M[0]).add(_).add(E),P(y.x,y.y,y.z)):P(X.x,X.y,0)}for(let F=1;F<=h;F++)for(let X=0;X<Y;X++){let se=d?K(T[X],Re[X],Me):T[X];b?(_.copy(v.normals[F]).multiplyScalar(se.x),E.copy(v.binormals[F]).multiplyScalar(se.y),y.copy(M[F]).add(_).add(E),P(y.x,y.y,y.z)):P(se.x,se.y,f/h*F)}for(let F=g-1;F>=0;F--){let X=F/g,se=p*Math.cos(X*Math.PI/2),pe=u*Math.sin(X*Math.PI/2)+x;for(let me=0,Xe=V.length;me<Xe;me++){let ze=K(V[me],ee[me],pe);P(ze.x,ze.y,f+se)}for(let me=0,Xe=C.length;me<Xe;me++){let ze=C[me];xe=le[me];for(let at=0,xt=ze.length;at<xt;at++){let Mt=K(ze[at],xe[at],pe);b?P(Mt.x,Mt.y+M[h-1].y,M[h-1].x+se):P(Mt.x,Mt.y,f+se)}}}De(),He();function De(){let F=s.length/3;if(d){let X=0,se=Y*X;for(let pe=0;pe<te;pe++){let me=We[pe];N(me[2]+se,me[1]+se,me[0]+se)}X=h+g*2,se=Y*X;for(let pe=0;pe<te;pe++){let me=We[pe];N(me[0]+se,me[1]+se,me[2]+se)}}else{for(let X=0;X<te;X++){let se=We[X];N(se[2],se[1],se[0])}for(let X=0;X<te;X++){let se=We[X];N(se[0]+Y*h,se[1]+Y*h,se[2]+Y*h)}}n.addGroup(F,s.length/3-F,0)}function He(){let F=s.length/3,X=0;_e(V,X),X+=V.length;for(let se=0,pe=C.length;se<pe;se++){let me=C[se];_e(me,X),X+=me.length}n.addGroup(F,s.length/3-F,1)}function _e(F,X){let se=F.length;for(;--se>=0;){let pe=se,me=se-1;me<0&&(me=F.length-1);for(let Xe=0,ze=h+g*2;Xe<ze;Xe++){let at=Y*Xe,xt=Y*(Xe+1),Mt=X+pe+at,H=X+me+at,Ht=X+me+xt,ft=X+pe+xt;U(Mt,H,Ht,ft)}}}function P(F,X,se){o.push(F),o.push(X),o.push(se)}function N(F,X,se){O(F),O(X),O(se);let pe=s.length/3,me=S.generateTopUV(n,s,pe-3,pe-2,pe-1);q(me[0]),q(me[1]),q(me[2])}function U(F,X,se,pe){O(F),O(X),O(pe),O(X),O(se),O(pe);let me=s.length/3,Xe=S.generateSideWallUV(n,s,me-6,me-3,me-2,me-1);q(Xe[0]),q(Xe[1]),q(Xe[3]),q(Xe[1]),q(Xe[2]),q(Xe[3])}function O(F){s.push(o[F*3+0]),s.push(o[F*3+1]),s.push(o[F*3+2])}function q(F){r.push(F.x),r.push(F.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ff(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let l=t[e.shapes[r]];n.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Wa[s.type]().fromJSON(s)),new i(n,e.options)}},df={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],l=e[n*3],o=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new fe(r,a),new fe(l,o),new fe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],l=e[t*3+1],o=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],d=e[s*3],p=e[s*3+1],u=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(l-h)<Math.abs(a-c)?[new fe(a,1-o),new fe(c,1-f),new fe(d,1-u),new fe(x,1-m)]:[new fe(l,1-o),new fe(h,1-f),new fe(p,1-u),new fe(g,1-m)]}};function ff(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Yi=class i extends Ct{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ct(s,0,Math.PI*2);let r=[],a=[],l=[],o=[],c=[],h=1/t,f=new G,d=new fe,p=new G,u=new G,x=new G,g=0,m=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:g=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,p.x=m*1,p.y=-g,p.z=m*0,x.copy(p),p.normalize(),o.push(p.x,p.y,p.z);break;case e.length-1:x.normalize(),o.push(x.x,x.y,x.z);break;default:g=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,p.x=m*1,p.y=-g,p.z=m*0,u.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),o.push(p.x,p.y,p.z),x.copy(u)}for(let S=0;S<=t;S++){let M=n+S*h*s,b=Math.sin(M),v=Math.cos(M);for(let E=0;E<=e.length-1;E++){f.x=e[E].x*b,f.y=e[E].y,f.z=e[E].x*v,a.push(f.x,f.y,f.z),d.x=S/t,d.y=E/(e.length-1),l.push(d.x,d.y);let _=o[3*E+0]*b,y=o[3*E+1],A=o[3*E+0]*v;c.push(_,y,A)}}for(let S=0;S<t;S++)for(let M=0;M<e.length-1;M++){let b=M+S*e.length,v=b,E=b+e.length,_=b+e.length+1,y=b+1;r.push(v,E,y),r.push(_,y,E)}this.setIndex(r),this.setAttribute("position",new Qe(a,3)),this.setAttribute("uv",new Qe(l,2)),this.setAttribute("normal",new Qe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var qt=class i extends Ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),o=Math.floor(s),c=l+1,h=o+1,f=e/l,d=t/o,p=[],u=[],x=[],g=[];for(let m=0;m<h;m++){let S=m*d-a;for(let M=0;M<c;M++){let b=M*f-r;u.push(b,-S,0),x.push(0,0,1),g.push(M/l),g.push(1-m/o)}}for(let m=0;m<o;m++)for(let S=0;S<l;S++){let M=S+c*m,b=S+c*(m+1),v=S+1+c*(m+1),E=S+1+c*m;p.push(M,b,E),p.push(b,v,E)}this.setIndex(p),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Zi=class i extends Ct{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let l=[],o=[],c=[],h=[],f=e,d=(t-e)/s,p=new G,u=new fe;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*a;p.x=f*Math.cos(m),p.y=f*Math.sin(m),o.push(p.x,p.y,p.z),c.push(0,0,1),u.x=(p.x/t+1)/2,u.y=(p.y/t+1)/2,h.push(u.x,u.y)}f+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let S=m+g,M=S,b=S+n+1,v=S+n+2,E=S+1;l.push(M,b,E),l.push(b,v,E)}}this.setIndex(l),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var je=class i extends Ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,h=[],f=new G,d=new G,p=[],u=[],x=[],g=[];for(let m=0;m<=n;m++){let S=[],M=m/n,b=a+M*l,v=e*Math.cos(b),E=Math.sqrt(e*e-v*v),_=0;m===0&&a===0?_=.5/t:m===n&&o===Math.PI&&(_=-.5/t);for(let y=0;y<=t;y++){let A=y/t,T=s+A*r;f.x=-E*Math.cos(T),f.y=v,f.z=E*Math.sin(T),u.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),g.push(A+_,1-M),S.push(c++)}h.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){let M=h[m][S+1],b=h[m][S],v=h[m+1][S],E=h[m+1][S+1];(m!==0||a>0)&&p.push(M,b,E),(m!==n-1||o<Math.PI)&&p.push(b,v,E)}this.setIndex(p),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Yt=class i extends Ct{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let o=[],c=[],h=[],f=[],d=new G,p=new G,u=new G;for(let x=0;x<=n;x++){let g=a+x/n*l;for(let m=0;m<=s;m++){let S=m/s*r;p.x=(e+t*Math.cos(g))*Math.cos(S),p.y=(e+t*Math.cos(g))*Math.sin(S),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),d.x=e*Math.cos(S),d.y=e*Math.sin(S),u.subVectors(p,d).normalize(),h.push(u.x,u.y,u.z),f.push(m/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,S=(s+1)*(x-1)+g-1,M=(s+1)*(x-1)+g,b=(s+1)*x+g;o.push(m,S,b),o.push(S,M,b)}this.setIndex(o),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ji=class i extends Ct{constructor(e=new Xi(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new G,o=new G,c=new fe,h=new G,f=[],d=[],p=[],u=[];x(),this.setIndex(u),this.setAttribute("position",new Qe(f,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(p,2));function x(){for(let M=0;M<t;M++)g(M);g(r===!1?t:0),S(),m()}function g(M){h=e.getPointAt(M/t,h);let b=a.normals[M],v=a.binormals[M];for(let E=0;E<=s;E++){let _=E/s*Math.PI*2,y=Math.sin(_),A=-Math.cos(_);o.x=A*b.x+y*v.x,o.y=A*b.y+y*v.y,o.z=A*b.z+y*v.z,o.normalize(),d.push(o.x,o.y,o.z),l.x=h.x+n*o.x,l.y=h.y+n*o.y,l.z=h.z+n*o.z,f.push(l.x,l.y,l.z)}}function m(){for(let M=1;M<=t;M++)for(let b=1;b<=s;b++){let v=(s+1)*(M-1)+(b-1),E=(s+1)*M+(b-1),_=(s+1)*M+b,y=(s+1)*(M-1)+b;u.push(v,E,y),u.push(E,_,y)}}function S(){for(let M=0;M<=t;M++)for(let b=0;b<=s;b++)c.x=M/t,c.y=b/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Wa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ns(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ch(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ch(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function hn(i){let e={};for(let t=0;t<i.length;t++){let n=ns(i[t]);for(let s in n)e[s]=n[s]}return e}function Ch(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function pf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Mc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var Su={clone:ns,merge:hn},mf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mf,this.fragmentShader=gf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ns(e.uniforms),this.uniformsGroups=pf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new fe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Et().fromArray(s.value);break;case"m3":this.uniforms[n].value=new it().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ut().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},qa=class extends Mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Nt=class extends qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},st=class extends Nt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ya=class extends qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=su,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Za=class extends qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ys(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ma(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ai=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ja=class extends Ai{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ul,endingEnd:Ul}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case zl:r=e,l=2*t-n;break;case Bl:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case zl:a=e,o=2*n-t;break;case Bl:a=1,o=n+s[1]-s[0];break;default:a=e-1,o=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,u=(n-t)/(s-t),x=u*u,g=x*u,m=-d*g+2*d*x-d*u,S=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*u+1,M=(-1-p)*g+(1.5+p)*x+.5*u,b=p*g-p*x;for(let v=0;v!==l;++v)r[v]=m*a[h+v]+S*a[c+v]+M*a[o+v]+b*a[f+v];return r}},$a=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==l;++d)r[d]=a[c+d]*f+a[o+d]*h;return r}},Ka=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qa=class extends Ai{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this.inTangents,f=this.outTangents;if(!h||!f){let u=(n-t)/(s-t),x=1-u;for(let g=0;g!==l;++g)r[g]=a[c+g]*x+a[o+g]*u;return r}let d=l*2,p=e-1;for(let u=0;u!==l;++u){let x=a[c+u],g=a[o+u],m=p*d+u*2,S=f[m],M=f[m+1],b=e*d+u*2,v=h[b],E=h[b+1],_=_f(n,t,S,v,s);r[u]=bu(_,x,M,E,g)}return r}};function bu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function xf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function _f(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=bu(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let o=xf(r,e,t,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ys(t,this.TimeBufferType),this.values=ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ys(e.times,Array),values:ys(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ma(e.settings)&&(n.settings={inTangents:ys(e.settings.inTangents,Array),outTangents:ys(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Qa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case or:t=this.InterpolantFactoryMethodDiscrete;break;case Fa:t=this.InterpolantFactoryMethodLinear;break;case Ta:t=this.InterpolantFactoryMethodSmooth;break;case Fl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return or;case this.InterpolantFactoryMethodLinear:return Fa;case this.InterpolantFactoryMethodSmooth:return Ta;case this.InterpolantFactoryMethodBezier:return Fl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ma(this.settings)&&(Ph(this.settings.inTangents,e),Ph(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ma(this.settings)&&(Ih(this.settings.inTangents,e),Ih(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){Ye("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){Ye("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(s!==void 0&&xd(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){Ye("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ta,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],h=e[l+1];if(c!==h&&(l!==1||c!==e[0]))if(s)o=!0;else{let f=l*n,d=f-n,p=f+n;for(let u=0;u!==n;++u){let x=t[f+u];if(x!==t[d+u]||x!==t[p+u]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let f=l*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[f+p]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ma(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ph(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ih(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Fa;var Ri=class extends Cn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=or;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};ja.prototype.ValueTypeName="color";var eo=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};eo.prototype.ValueTypeName="number";var to=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-t)/(s-t),c=e*l;for(let h=c+l;c!==h;c+=4)xn.slerpFlat(r,0,a,c-l,a,c,o);return r}},Rr=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new to(this.times,this.values,this.getValueSize(),e)}};Rr.prototype.ValueTypeName="quaternion";Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends Cn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=or;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};no.prototype.ValueTypeName="vector";var io=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],u=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Eu=new io,so=class{constructor(e){this.manager=e!==void 0?e:Eu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};so.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fs=class extends vn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Cr=class extends Fs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Nl=new ut,Lh=new G,Dh=new G,Pr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Lh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lh),Dh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Dh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Nl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Nl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ts||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(Nl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sa=new G,ba=new xn,jn=new G,Ir=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sa,ba,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,ba,jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Sa,ba,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,ba,jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},bi=new G,Nh=new fe,Fh=new fe,jt=class extends Ir{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ll*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,Nh,Fh),t.subVectors(Fh,Nh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ll*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vl=class extends Pr{constructor(){super(new jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ur*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},$i=class extends Fs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Vl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Wl=class extends Pr{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0}},Us=class extends Fs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Wl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},zs=class extends Ir{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var vs=-90,Ms=1,Bs=class extends vn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jt(vs,Ms,e,t);s.layers=this.layers,this.add(s);let r=new jt(vs,Ms,e,t);r.layers=this.layers,this.add(r);let a=new jt(vs,Ms,e,t);a.layers=this.layers,this.add(a);let l=new jt(vs,Ms,e,t);l.layers=this.layers,this.add(l);let o=new jt(vs,Ms,e,t);o.layers=this.layers,this.add(o);let c=new jt(vs,Ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,o]=t;for(let c of t)this.remove(c);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),u=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,d,p),e.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},ro=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Sc="\\[\\]\\.:\\/",yf=new RegExp("["+Sc+"]","g"),bc="[^"+Sc+"]",vf="[^"+Sc.replace("\\.","")+"]",Mf=/((?:WC+[\/:])*)/.source.replace("WC",bc),Sf=/(WCOD+)?/.source.replace("WCOD",vf),bf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bc),Ef=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bc),Tf=new RegExp("^"+Mf+Sf+bf+Ef+"$"),wf=["material","materials","bones","map"],Ea=["__proto__","constructor","prototype"],Xl=class{constructor(e,t,n){let s=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yf,"")}static parseTrackName(e){let t=Tf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=n(l.children);if(o)return o}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ea.includes(n)||Ea.includes(t.objectIndex)||Ea.includes(s)||Ea.includes(r)){Ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=Xl;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xx=new Float32Array(1);var ql=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Ec(i,e,t,n){let s=Af(n);switch(t){case dc:return i*e;case uo:return i*e/s.components*s.byteLength;case fo:return i*e/s.components*s.byteLength;case Li:return i*e*2/s.components*s.byteLength;case po:return i*e*2/s.components*s.byteLength;case fc:return i*e*3/s.components*s.byteLength;case $n:return i*e*4/s.components*s.byteLength;case mo:return i*e*4/s.components*s.byteLength;case zr:case Br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Or:case kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xo:case yo:return Math.max(i,16)*Math.max(e,8)/4;case go:case _o:return Math.max(i,8)*Math.max(e,8)/2;case vo:case Mo:case bo:case Eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case So:case Hr:case To:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ao:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Co:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Po:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Io:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Do:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case No:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Oo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ko:case Ho:case Go:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Vo:case Wo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Gr:case Xo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Af(i){switch(i){case bn:case lc:return{byteLength:1,components:1};case Hs:case cc:case In:return{byteLength:2,components:1};case co:case ho:return{byteLength:2,components:4};case Pn:case lo:case tn:return{byteLength:4,components:1};case hc:case uc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function qu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ff(i){let e=new WeakMap;function t(o,c){let h=o.array,f=o.usage,d=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,f),o.onUploadCallback();let u;if(h instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)u=i.HALF_FLOAT;else if(h instanceof Uint16Array)u=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=i.SHORT;else if(h instanceof Uint32Array)u=i.UNSIGNED_INT;else if(h instanceof Int32Array)u=i.INT;else if(h instanceof Int8Array)u=i.BYTE;else if(h instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,h){let f=c.array,d=c.updateRanges;if(i.bindBuffer(h,o),d.length===0)i.bufferSubData(h,0,f);else{d.sort(s);let p=0;for(let u=1;u<d.length;u++){let x=d[p],g=d[u];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++p,d[p]=g)}d.length=p+1;for(let u=0,x=d.length;u<x;u++){let g=d[u];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var Uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zf=`#ifdef USE_ALPHAHASH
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
#endif`,Bf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Of=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gf=`#ifdef USE_AOMAP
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
#endif`,Vf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wf=`#ifdef USE_BATCHING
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
#endif`,Xf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jf=`#ifdef USE_IRIDESCENCE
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
#endif`,$f=`#ifdef USE_BUMPMAP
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
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rp=`#define PI 3.141592653589793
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
} // validated`,ap=`vec3 transformedNormal = objectNormal;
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
#endif`,op=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,up="gl_FragColor = linearToOutputTexel( gl_FragColor );",dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sp=`#ifdef USE_GRADIENTMAP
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
}`,bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ap=`#ifdef USE_ANISOTROPY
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
#endif`,Rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lp=`PhysicalMaterial material;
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
#endif`,Dp=`uniform sampler2D dfgLUT;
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
}`,Np=`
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
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Up=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xp=`#if defined( USE_POINTS_UV )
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
#endif`,qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jp=`#if defined( USE_MORPHCOLORS )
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
#endif`,$p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kp=`#ifdef USE_MORPHTARGETS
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
#endif`,Qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,em=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sm=`#ifdef USE_NORMALMAP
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
#endif`,rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,om=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ym=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vm=`float getShadowMask() {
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
}`,Mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sm=`#ifdef USE_SKINNING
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
#endif`,bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,Tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cm=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Um=`uniform sampler2D t2D;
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`uniform float backgroundBlurriness;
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`#include <common>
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
}`,Gm=`#if DEPTH_PACKING == 3200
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
}`,Vm=`#define DISTANCE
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
}`,Wm=`#define DISTANCE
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`uniform float scale;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,$m=`uniform vec3 diffuse;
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
}`,Km=`#define LAMBERT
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
}`,Qm=`#define LAMBERT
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
}`,jm=`#define MATCAP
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
}`,e0=`#define MATCAP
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
}`,t0=`#define NORMAL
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
}`,n0=`#define NORMAL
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
}`,i0=`#define PHONG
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
}`,s0=`#define PHONG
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
}`,r0=`#define STANDARD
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
}`,a0=`#define STANDARD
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
}`,o0=`#define TOON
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
}`,l0=`#define TOON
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
}`,c0=`uniform float size;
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
}`,h0=`uniform vec3 diffuse;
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
}`,u0=`#include <common>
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
}`,d0=`uniform vec3 color;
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
}`,f0=`uniform float rotation;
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
}`,p0=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:Uf,alphahash_pars_fragment:zf,alphamap_fragment:Bf,alphamap_pars_fragment:Of,alphatest_fragment:kf,alphatest_pars_fragment:Hf,aomap_fragment:Gf,aomap_pars_fragment:Vf,batching_pars_vertex:Wf,batching_vertex:Xf,begin_vertex:qf,beginnormal_vertex:Yf,bsdfs:Zf,iridescence_fragment:Jf,bumpmap_pars_fragment:$f,clipping_planes_fragment:Kf,clipping_planes_pars_fragment:Qf,clipping_planes_pars_vertex:jf,clipping_planes_vertex:ep,color_fragment:tp,color_pars_fragment:np,color_pars_vertex:ip,color_vertex:sp,common:rp,defaultnormal_vertex:ap,displacementmap_pars_vertex:op,displacementmap_vertex:lp,emissivemap_fragment:cp,emissivemap_pars_fragment:hp,colorspace_fragment:up,colorspace_pars_fragment:dp,envmap_fragment:fp,envmap_common_pars_fragment:pp,envmap_pars_fragment:mp,envmap_pars_vertex:gp,envmap_physical_pars_fragment:Ap,envmap_vertex:xp,fog_vertex:_p,fog_pars_vertex:yp,fog_fragment:vp,fog_pars_fragment:Mp,gradientmap_pars_fragment:Sp,lightmap_pars_fragment:bp,lights_lambert_fragment:Ep,lights_lambert_pars_fragment:Tp,lights_pars_begin:wp,lights_toon_fragment:Rp,lights_toon_pars_fragment:Cp,lights_phong_fragment:Pp,lights_phong_pars_fragment:Ip,lights_physical_fragment:Lp,lights_physical_pars_fragment:Dp,lights_fragment_begin:Np,lights_fragment_maps:Fp,lights_fragment_end:Up,lightprobes_pars_fragment:zp,logdepthbuf_fragment:Bp,logdepthbuf_pars_fragment:Op,logdepthbuf_pars_vertex:kp,logdepthbuf_vertex:Hp,map_fragment:Gp,map_pars_fragment:Vp,map_particle_fragment:Wp,map_particle_pars_fragment:Xp,metalnessmap_fragment:qp,metalnessmap_pars_fragment:Yp,morphinstance_vertex:Zp,morphcolor_vertex:Jp,morphnormal_vertex:$p,morphtarget_pars_vertex:Kp,morphtarget_vertex:Qp,normal_fragment_begin:jp,normal_fragment_maps:em,normal_pars_fragment:tm,normal_pars_vertex:nm,normal_vertex:im,normalmap_pars_fragment:sm,clearcoat_normal_fragment_begin:rm,clearcoat_normal_fragment_maps:am,clearcoat_pars_fragment:om,iridescence_pars_fragment:lm,opaque_fragment:cm,packing:hm,premultiplied_alpha_fragment:um,project_vertex:dm,dithering_fragment:fm,dithering_pars_fragment:pm,roughnessmap_fragment:mm,roughnessmap_pars_fragment:gm,shadowmap_pars_fragment:xm,shadowmap_pars_vertex:_m,shadowmap_vertex:ym,shadowmask_pars_fragment:vm,skinbase_vertex:Mm,skinning_pars_vertex:Sm,skinning_vertex:bm,skinnormal_vertex:Em,specularmap_fragment:Tm,specularmap_pars_fragment:wm,tonemapping_fragment:Am,tonemapping_pars_fragment:Rm,transmission_fragment:Cm,transmission_pars_fragment:Pm,uv_pars_fragment:Im,uv_pars_vertex:Lm,uv_vertex:Dm,worldpos_vertex:Nm,background_vert:Fm,background_frag:Um,backgroundCube_vert:zm,backgroundCube_frag:Bm,cube_vert:Om,cube_frag:km,depth_vert:Hm,depth_frag:Gm,distance_vert:Vm,distance_frag:Wm,equirect_vert:Xm,equirect_frag:qm,linedashed_vert:Ym,linedashed_frag:Zm,meshbasic_vert:Jm,meshbasic_frag:$m,meshlambert_vert:Km,meshlambert_frag:Qm,meshmatcap_vert:jm,meshmatcap_frag:e0,meshnormal_vert:t0,meshnormal_frag:n0,meshphong_vert:i0,meshphong_frag:s0,meshphysical_vert:r0,meshphysical_frag:a0,meshtoon_vert:o0,meshtoon_frag:l0,points_vert:c0,points_frag:h0,shadow_vert:u0,shadow_frag:d0,sprite_vert:f0,sprite_frag:p0},Xr=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new _r(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Ki});r.uniforms.tEquirect.value=t;let a=new Wt(s,r),l=t.minFilter;return t.minFilter===es&&(t.minFilter=gn),new Bs(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},$o=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Bs(1,10,null),this._boxMesh=new Wt(new cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===xi||e.mapping===Ii?(this._cubemapMaterial===null&&(this._cubemapMaterial=wu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ko(i,e,t){return new Xr(i,{minFilter:es,generateMipmaps:e,type:In,colorSpace:lr,depthBuffer:t})}function Xs(i,e,t){return new Mn({name:i,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:en,blending:Ki,depthTest:!1,depthWrite:!1})}function Tu(i){return Xs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wu(i){return Xs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var m0=256,Au=256,g0=512,Ac=class{constructor(e){this._cubeMapGenerator=new $o(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Yo(6/r),16),m0),l=Math.min(2*a,Au),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ko(a,!1,!1),n.texture.minFilter=gn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=x0());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/l),d.sourceSize.value=l,d.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===xi||e.mapping===Ii?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Yo(s),Au),g0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ko(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function x0(){return Xs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ie={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},oi={basic:{uniforms:hn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:hn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:hn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:hn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:hn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Ve(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:hn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:hn([Ie.points,Ie.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:hn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:hn([Ie.common,Ie.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:hn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:hn([Ie.sprite,Ie.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:hn([Ie.common,Ie.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:hn([Ie.lights,Ie.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};oi.physical={uniforms:hn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var Zo={r:0,b:0,g:0},_0=new ut,Yu=new it;Yu.set(-1,0,0,0,1,0,0,0,1);function y0(i,e,t,n,s,r){let a=new Ve(0),l=s===!0?0:1,o,c,h=null,f=0,d=null,p=new WeakMap,u=null;function x(v){let E=v.isScene===!0?v.background:null;if(E&&E.isTexture){let _=E.mapping;(_===xi||_===Ii||_===Fr||_===Ur)&&v.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=g(v):E=e.get(E)}return E}function g(v){let E=v.background,_=p.get(v);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(v,_));let y=v.backgroundBlurriness;if(_.texture!==E||_.version!==E.pmremVersion||_.blurriness!==y){let A=E.image;if(!(A&&(E.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;u===null&&(u=new Ac(i)),_.renderTarget=u.fromTexture(E,y,_.renderTarget),_.texture!==E&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),E.addEventListener("dispose",_.onTextureDispose),_.texture=E),_.version=E.pmremVersion,_.blurriness=y}return _.renderTarget.texture}function m(v){let E=!1,_=x(v);_===null?M(a,l):_&&_.isColor&&(M(_,1),E=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(v,E){let _=x(E);_&&_.isCubeTexture?(c===void 0&&(c=new Wt(new cn(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:ns(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_0.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yu),c.material.toneMapped=yt.getTransfer(_.colorSpace)!==bt,(h!==_||f!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(o===void 0&&(o=new Wt(new qt(2,2),new Mn({name:"BackgroundMaterial",uniforms:ns(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=_,o.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,o.material.toneMapped=yt.getTransfer(_.colorSpace)!==bt,_.matrixAutoUpdate===!0&&_.updateMatrix(),o.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||d!==i.toneMapping)&&(o.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),o.layers.enableAll(),v.unshift(o,o.geometry,o.material,0,0,null))}function M(v,E){v.getRGB(Zo,Mc(i)),t.buffers.color.setClear(Zo.r,Zo.g,Zo.b,E,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),p=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return a},setClearColor:function(v,E=1){a.set(v),l=E,M(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,M(a,l)},render:m,addToRenderList:S,dispose:b}}function v0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function l(C,L,D,B,V){let K=!1,Y=f(C,B,D,L);r!==Y&&(r=Y,c(r.object)),K=p(C,B,D,V),K&&u(C,B,D,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,b(C,L,D,B),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function o(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function f(C,L,D,B){let V=B.wireframe===!0,K=n[L.id];K===void 0&&(K={},n[L.id]=K);let Y=C.isInstancedMesh===!0?C.id:0,ae=K[Y];ae===void 0&&(ae={},K[Y]=ae);let ee=ae[D.id];ee===void 0&&(ee={},ae[D.id]=ee);let le=ee[V];return le===void 0&&(le=d(o()),ee[V]=le),le}function d(C){let L=[],D=[],B=[];for(let V=0;V<t;V++)L[V]=0,D[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:B,object:C,attributes:{},index:null}}function p(C,L,D,B){let V=r.attributes,K=L.attributes,Y=0,ae=D.getAttributes();for(let ee in ae)if(ae[ee].location>=0){let xe=V[ee],Re=K[ee];if(Re===void 0&&(ee==="instanceMatrix"&&C.instanceMatrix&&(Re=C.instanceMatrix),ee==="instanceColor"&&C.instanceColor&&(Re=C.instanceColor)),xe===void 0||xe.attribute!==Re||Re&&xe.data!==Re.data)return!0;Y++}return r.attributesNum!==Y||r.index!==B}function u(C,L,D,B){let V={},K=L.attributes,Y=0,ae=D.getAttributes();for(let ee in ae)if(ae[ee].location>=0){let xe=K[ee];xe===void 0&&(ee==="instanceMatrix"&&C.instanceMatrix&&(xe=C.instanceMatrix),ee==="instanceColor"&&C.instanceColor&&(xe=C.instanceColor));let Re={};Re.attribute=xe,xe&&xe.data&&(Re.data=xe.data),V[ee]=Re,Y++}r.attributes=V,r.attributesNum=Y,r.index=B}function x(){let C=r.newAttributes;for(let L=0,D=C.length;L<D;L++)C[L]=0}function g(C){m(C,0)}function m(C,L){let D=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;D[C]=1,B[C]===0&&(i.enableVertexAttribArray(C),B[C]=1),V[C]!==L&&(i.vertexAttribDivisor(C,L),V[C]=L)}function S(){let C=r.newAttributes,L=r.enabledAttributes;for(let D=0,B=L.length;D<B;D++)L[D]!==C[D]&&(i.disableVertexAttribArray(D),L[D]=0)}function M(C,L,D,B,V,K,Y){Y===!0?i.vertexAttribIPointer(C,L,D,V,K):i.vertexAttribPointer(C,L,D,B,V,K)}function b(C,L,D,B){x();let V=B.attributes,K=D.getAttributes(),Y=L.defaultAttributeValues;for(let ae in K){let ee=K[ae];if(ee.location>=0){let le=V[ae];if(le===void 0&&(ae==="instanceMatrix"&&C.instanceMatrix&&(le=C.instanceMatrix),ae==="instanceColor"&&C.instanceColor&&(le=C.instanceColor)),le!==void 0){let xe=le.normalized,Re=le.itemSize,We=e.get(le);if(We===void 0)continue;let te=We.buffer,Me=We.type,De=We.bytesPerElement,He=Me===i.INT||Me===i.UNSIGNED_INT||le.gpuType===lo;if(le.isInterleavedBufferAttribute){let _e=le.data,P=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,N=le.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let U=0;U<ee.locationSize;U++)m(ee.location+U,_e.meshPerAttribute);C.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let U=0;U<ee.locationSize;U++)g(ee.location+U);i.bindBuffer(i.ARRAY_BUFFER,te);for(let U=0;U<ee.locationSize;U++)M(ee.location+U,Re/ee.locationSize,Me,xe,P*De,(N+Re/ee.locationSize*U)*De,He)}else{if(le.isInstancedBufferAttribute){for(let _e=0;_e<ee.locationSize;_e++)m(ee.location+_e,le.meshPerAttribute);C.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let _e=0;_e<ee.locationSize;_e++)g(ee.location+_e);i.bindBuffer(i.ARRAY_BUFFER,te);for(let _e=0;_e<ee.locationSize;_e++)M(ee.location+_e,Re/ee.locationSize,Me,xe,Re*De,Re/ee.locationSize*_e*De,He)}}else if(Y!==void 0){let xe=Y[ae];if(xe!==void 0)switch(xe.length){case 2:i.vertexAttrib2fv(ee.location,xe);break;case 3:i.vertexAttrib3fv(ee.location,xe);break;case 4:i.vertexAttrib4fv(ee.location,xe);break;default:i.vertexAttrib1fv(ee.location,xe)}}}}S()}function v(){A();for(let C in n){let L=n[C];for(let D in L){let B=L[D];for(let V in B){let K=B[V];for(let Y in K)h(K[Y].object),delete K[Y];delete B[V]}}delete n[C]}}function E(C){if(n[C.id]===void 0)return;let L=n[C.id];for(let D in L){let B=L[D];for(let V in B){let K=B[V];for(let Y in K)h(K[Y].object),delete K[Y];delete B[V]}}delete n[C.id]}function _(C){for(let L in n){let D=n[L];for(let B in D){let V=D[B];if(V[C.id]===void 0)continue;let K=V[C.id];for(let Y in K)h(K[Y].object),delete K[Y];delete V[C.id]}}}function y(C){for(let L in n){let D=n[L],B=C.isInstancedMesh===!0?C.id:0,V=D[B];if(V!==void 0){for(let K in V){let Y=V[K];for(let ae in Y)h(Y[ae].object),delete Y[ae];delete V[K]}delete D[B],Object.keys(D).length===0&&delete n[L]}}}function A(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:A,resetDefaultState:T,dispose:v,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:S}}function M0(i,e,t){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),t.update(c,n,1)}function a(o,c,h){h!==0&&(i.drawArraysInstanced(n,o,c,h),t.update(c,n,h))}function l(o,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function S0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==$n&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(_){let y=_===In&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==bn&&_!==tn&&!y&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=o(c);h!==c&&(Je("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:u,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:b,maxSamples:v,samples:E}}function b0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new pn,l=new it,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,p){let u=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||u===null||u.length===0||r&&!g)r?h(null):c();else{let S=r?0:n,M=S*4,b=m.clippingState||null;o.value=b,b=h(u,d,M,p);for(let v=0;v!==M;++v)b[v]=t[v];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,p,u){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=o.value,u!==!0||g===null){let m=p+x*4,S=d.matrixWorldInverse;l.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,b=p;M!==x;++M,b+=4)a.copy(f[M]).applyMatrix4(S,l),a.normal.toArray(g,b),g[b+3]=a.constant}o.value=g,o.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Ru=256,E0=3,T0=20,Zu=256,Ju=16,w0=3,A0=new G,R0=new Ve,Ws=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new $o(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=A0}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=o.autoClear,d=o.autoClearColor,p=o.autoClearDepth,u=o.autoClearStencil,x=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null&&(e.background=o.getClearColor(R0));let g=new Bs(n,s,h);return g.position.copy(l),g.update(o,e),o.autoClear=f,o.autoClearColor=d,o.autoClearDepth=p,o.autoClearStencil=u,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ru,Yo(e))}_fromTexture(e,t){e.mapping===xi||e.mapping===Ii?this._setSize(e.image.length===0?Ru:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ko(e,!1,!1),n=Math.log2(e)-E0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ko(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=C0(),this._integrationMaterial=P0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ju);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-w0)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(Zu*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=I0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function C0(){return Xs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zu}u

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
	`)}function P0(){return Xs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ju}},`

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
	`)}function I0(){return Xs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${T0}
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
	`)}function L0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Fr||p===Ur)if(e.has(d)){let u=e.get(d).texture;return l(u,d.mapping)}else{let u=d.image;if(u&&u.height>0){let x=new Xr(u.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),l(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,u=p===Fr||p===Ur,x=p===xi||p===Ii;if(u||x){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Ws(i)),g=u?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let S=d.image;return u&&S&&S.height>0||x&&S&&o(S)?(n===null&&(n=new Ws(i)),g=u?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function l(d,p){return p===Fr?d.mapping=xi:p===Ur&&(d.mapping=Ii),d}function o(d){let p=0,u=6;for(let x=0;x<u;x++)d[x]!==void 0&&p++;return p===u}function c(d){let p=d.target;p.removeEventListener("dispose",c);let u=e.get(p);u!==void 0&&(e.delete(p),u.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let u=t.get(p);u!==void 0&&(t.delete(p),u.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function D0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Fn("WebGLRenderer: "+n+" extension not supported."),s}}}function N0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(u=>delete s[u]);function l(u){o(u.target)}function o(u){u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",l),delete s[u.id],a.unregister(u);let x=r.get(u);x&&(e.remove(x),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function c(u,x){return s[x.id]!==void 0||(x.addEventListener("dispose",l),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(u){let x=u.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function f(u){let x=u.index,g=u.attributes.position,m=0;if(g===void 0)return;let S=x!==null?x.count:g.count-1,M=g.count>=65535?Ps:Cs,b=new M(Math.ceil(S/3)*6,1),v=b.array;if(x!==null){let _=x.array;m=x.version;for(let y=0,A=0;y<S;y+=3){let T=_[y+0],C=_[y+1],L=_[y+2];v[A++]=T,v[A++]=C,v[A++]=C,v[A++]=L,v[A++]=L,v[A++]=T}}else{m=g.version;for(let _=0,y=0;_<S;_+=3){let A=_+0,T=_+1,C=_+2;v[y++]=A,v[y++]=T,v[y++]=T,v[y++]=C,v[y++]=C,v[y++]=A}}b.version=m;let E=r.get(u);E&&e.remove(E),r.set(u,b)}function d(u){let x=r.get(u);if(x){let g=u.index;g!==null&&x.version<g.version&&f(u)}else f(u);return r.get(u)}function p(){for(let u in s){let x=s[u].deref();x!==void 0&&o(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function F0(i,e,t){let n;function s(f){n=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function o(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*a,p),t.update(d,n,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let x=0;for(let g=0;g<p;g++)x+=d[g];t.update(x,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function U0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:Ye("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function z0(i,e,t){let n=new WeakMap,s=new Et;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(l);if(d===void 0||d.count!==f){let A=function(){_.dispose(),n.delete(l),l.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let p=l.morphAttributes.position!==void 0,u=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],S=l.morphAttributes.color||[],M=0;p===!0&&(M=1),u===!0&&(M=2),x===!0&&(M=3);let b=l.attributes.position.count*M,v=1;b>e.maxTextureSize&&(v=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let E=new Float32Array(b*v*4*f),_=new dr(E,b,v,f);_.type=tn,_.needsUpdate=!0;let y=M*4;for(let T=0;T<f;T++){let C=g[T],L=m[T],D=S[T],B=b*v*4*T;for(let V=0;V<C.count;V++){let K=V*y;p===!0&&(s.fromBufferAttribute(C,V),E[B+K+0]=s.x,E[B+K+1]=s.y,E[B+K+2]=s.z,E[B+K+3]=0),u===!0&&(s.fromBufferAttribute(L,V),E[B+K+4]=s.x,E[B+K+5]=s.y,E[B+K+6]=s.z,E[B+K+7]=0),x===!0&&(s.fromBufferAttribute(D,V),E[B+K+8]=s.x,E[B+K+9]=s.y,E[B+K+10]=s.z,E[B+K+11]=D.itemSize===4?s.w:1)}}d={count:f,texture:_,size:new fe(b,v)},n.set(l,d),l.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let u=l.morphTargetsRelative?1:1-p;o.getUniforms().setValue(i,"morphTargetBaseInfluence",u),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function B0(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:l}}var O0={[ec]:"LINEAR_TONE_MAPPING",[tc]:"REINHARD_TONE_MAPPING",[nc]:"CINEON_TONE_MAPPING",[ic]:"ACES_FILMIC_TONE_MAPPING",[Nr]:"AGX_TONE_MAPPING",[rc]:"NEUTRAL_TONE_MAPPING",[sc]:"CUSTOM_TONE_MAPPING"};function k0(i,e,t,n,s,r){let a=new yn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new Ct;h.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qe([0,2,0,0,2,0],2));let f=new qa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Wt(h,f),p=new zs(-1,1,1,-1,0,1),u=null,x=null,g=!1,m,S=null,M=[],b=!1,v=performance.now();this.setSize=function(E,_){a.setSize(E,_),l!==null&&l.setSize(E,_),o!==null&&o.setSize(E,_);for(let y=0;y<M.length;y++){let A=M[y];A.setSize&&A.setSize(E,_)}},this.setEffects=function(E){M=E,b=M.length>0&&M[0].isRenderPass===!0;let _=a.width,y=a.height;M.length>0&&l===null&&(l=new yn(_,y,{type:In,depthBuffer:!1,stencilBuffer:!1}),o=new yn(_,y,{type:In,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&M.some(T=>T.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new Zn(_,y),r===!0&&(c.format=ri,c.type=ts)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let T=0;T<M.length;T++){let C=M[T];C.setSize&&C.setSize(_,y),A&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,_){if(g||E.toneMapping===si&&M.length===0)return!1;if(S=_,_!==null){let y=_.width,A=_.height;(a.width!==y||a.height!==A)&&this.setSize(y,A)}return b===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=si,!0},this.hasRenderPass=function(){return b},this.end=function(E){E.toneMapping=m,g=!0;let _=performance.now(),y=(_-v)/1e3;v=_;let A=a,T=l;for(let C=0;C<M.length;C++){let L=M[C];L.enabled!==!1&&(L.render(E,T,A,y),L.needsSwap!==!1&&(A=T,T=T===l?o:l))}if(u!==E.outputColorSpace||x!==E.toneMapping){u=E.outputColorSpace,x=E.toneMapping,f.defines={},yt.getTransfer(u)===bt&&(f.defines.SRGB_TRANSFER="");let C=O0[x];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=A.texture,E.setRenderTarget(S),E.render(d,p),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var $u=new _n,Ku=new Zn(1,1),Qu=new vr(1),ju=new dr,ed=new Ba,td=new _r,Cu=[],Pu=[],Iu=new Float32Array(16),Lu=new Float32Array(9),Du=new Float32Array(4);function qs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Cu[s];if(r===void 0&&(r=new Float32Array(s),Cu[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function jo(i,e){let t=Pu[e];t===void 0&&(t=new Int32Array(e),Pu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function H0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function G0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function V0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function W0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function X0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;Du.set(n),i.uniformMatrix2fv(this.addr,!1,Du),Jt(t,n)}}function q0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;Lu.set(n),i.uniformMatrix3fv(this.addr,!1,Lu),Jt(t,n)}}function Y0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;Iu.set(n),i.uniformMatrix4fv(this.addr,!1,Iu),Jt(t,n)}}function Z0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function J0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function $0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function K0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function Q0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function j0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function el(i){return i.version===0&&(i.compareFunction=gc,i.needsUpdate=!0),i}function ng(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=el(Ku):r=$u,t.setTexture2D(e||r,s)}function ig(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ed,s)}function sg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=el(Qu):r=td,t.setTextureCube(e||r,s)}function rg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ju,s)}function ag(i){switch(i){case 5126:return H0;case 35664:return G0;case 35665:return V0;case 35666:return W0;case 35674:return X0;case 35675:return q0;case 35676:return Y0;case 5124:case 35670:return Z0;case 35667:case 35671:return J0;case 35668:case 35672:return $0;case 35669:case 35673:return K0;case 5125:return Q0;case 36294:return j0;case 36295:return eg;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return rg}}function og(i,e){i.uniform1fv(this.addr,e)}function lg(i,e){let t=qs(e,this.size,2);i.uniform2fv(this.addr,t)}function cg(i,e){let t=qs(e,this.size,3);i.uniform3fv(this.addr,t)}function hg(i,e){let t=qs(e,this.size,4);i.uniform4fv(this.addr,t)}function ug(i,e){let t=qs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function dg(i,e){let t=qs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function fg(i,e){let t=qs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function pg(i,e){i.uniform1iv(this.addr,e)}function mg(i,e){i.uniform2iv(this.addr,e)}function gg(i,e){i.uniform3iv(this.addr,e)}function xg(i,e){i.uniform4iv(this.addr,e)}function _g(i,e){i.uniform1uiv(this.addr,e)}function yg(i,e){i.uniform2uiv(this.addr,e)}function vg(i,e){i.uniform3uiv(this.addr,e)}function Mg(i,e){i.uniform4uiv(this.addr,e)}function Sg(i,e,t){let n=this.cache,s=e.length,r=jo(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=el(Ku):a=$u;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function bg(i,e,t){let n=this.cache,s=e.length,r=jo(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ed,r[a])}function Eg(i,e,t){let n=this.cache,s=e.length,r=jo(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=el(Qu):a=td;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function Tg(i,e,t){let n=this.cache,s=e.length,r=jo(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ju,r[a])}function wg(i){switch(i){case 5126:return og;case 35664:return lg;case 35665:return cg;case 35666:return hg;case 35674:return ug;case 35675:return dg;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return xg;case 5125:return _g;case 36294:return yg;case 36295:return vg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Tg}}var Rc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ag(t.type)}},Cc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wg(t.type)}},Pc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},Tc=/(\w+)(\])?(\[|\.)?/g;function Nu(i,e){i.seq.push(e),i.map[e.id]=e}function Ag(i,e,t){let n=i.name,s=n.length;for(Tc.lastIndex=0;;){let r=Tc.exec(n),a=Tc.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Nu(t,c===void 0?new Rc(l,i,e):new Cc(l,i,e));break}else{let f=t.map[l];f===void 0&&(f=new Pc(l),Nu(t,f)),t=f}}}var Vs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);Ag(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Fu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Rg=37297,Cg=0;function Pg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var Uu=new it;function Ig(i){yt._getMatrix(Uu,yt.workingColorSpace,i);let e=`mat3( ${Uu.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(i)){case cr:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Pg(i.getShaderSource(e),l)}else return r}function Lg(i,e){let t=Ig(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Dg={[ec]:"Linear",[tc]:"Reinhard",[nc]:"Cineon",[ic]:"ACESFilmic",[Nr]:"AgX",[rc]:"Neutral",[sc]:"Custom"};function Ng(i,e){let t=Dg[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jo=new G;function Fg(){yt.getLuminanceCoefficients(Jo);let i=Jo.x.toFixed(4),e=Jo.y.toFixed(4),t=Jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ug(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function zg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Bg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function Wr(i){return i!==""}function Bu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ou(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Og=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ic(i){return i.replace(Og,kg)}function kg(i,e){let t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ic(t)}var Hg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ku(i){return i.replace(Hg,Gg)}function Gg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hu(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Vg={[Lr]:"SHADOWMAP_TYPE_PCF",[Os]:"SHADOWMAP_TYPE_VSM"};function Wg(i){return Vg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xg={[Ii]:"ENVMAP_MODE_REFRACTION"};function qg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Xg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Yg={[jl]:"ENVMAP_BLENDING_MULTIPLY",[tu]:"ENVMAP_BLENDING_MIX",[nu]:"ENVMAP_BLENDING_ADD"};function Zg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Yg[i.combine]||"ENVMAP_BLENDING_NONE"}function Jg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=Wg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=qg(t),f=Zg(t),d=Ug(t),p=zg(r),u=s.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Wr).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Wr).join(`
`),g.length>0&&(g+=`
`)):(x=[Hu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),g=[Hu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?ht.tonemapping_pars_fragment:"",t.toneMapping!==si?Ng("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,Lg("linearToOutputTexel",t.outputColorSpace),Fg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wr).join(`
`)),a=Ic(a),a=Bu(a,t),a=Ou(a,t),l=Ic(l),l=Bu(l,t),l=Ou(l,t),a=ku(a),l=ku(l),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=m+x+a,M=m+g+l,b=Fu(s,s.VERTEX_SHADER,S),v=Fu(s,s.FRAGMENT_SHADER,M);s.attachShader(u,b),s.attachShader(u,v),t.index0AttributeName!==void 0?s.bindAttribLocation(u,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function E(T){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(u)||"",L=s.getShaderInfoLog(b)||"",D=s.getShaderInfoLog(v)||"",B=C.trim(),V=L.trim(),K=D.trim(),Y=!0,ae=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,u,b,v);else{let ee=zu(s,b,"vertex"),le=zu(s,v,"fragment");Ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+B+`
`+ee+`
`+le)}else B!==""?Je("WebGLProgram: Program Info Log:",B):(V===""||K==="")&&(ae=!1);ae&&(T.diagnostics={runnable:Y,programLog:B,vertexShader:{log:V,prefix:x},fragmentShader:{log:K,prefix:g}})}s.deleteShader(b),s.deleteShader(v),_=new Vs(s,u),y=Bg(s,u)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(u,Rg)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cg++,this.cacheKey=e,this.usedTimes=1,this.program=u,this.vertexShader=b,this.fragmentShader=v,this}var $g=0,Lc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Dc(e),t.set(e,n)),n}},Dc=class{constructor(e){this.id=$g++,this.code=e,this.usedTimes=0}};function Kg(i){return i===Li||i===Hr||i===Gr}function Qg(i,e,t,n,s,r){let a=new fr,l=new Lc,o=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return o.add(_),_===0?"uv":`uv${_}`}function u(_,y,A,T,C,L){let D=T.fog,B=C.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Y=e.get(_.envMap||V,K),ae=d[_.type],ee=n.precision;_.precision!==null&&(ee=n.getMaxPrecision(_.precision),ee!==_.precision&&Je("WebGLProgram.getParameters:",_.precision,"not supported, using",ee,"instead."));let le=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,xe=le!==void 0?le.length:0,Re=0;B.morphAttributes.position!==void 0&&(Re=1),B.morphAttributes.normal!==void 0&&(Re=2),B.morphAttributes.color!==void 0&&(Re=3);let We,te,Me,De;if(ae){let Pe=oi[ae];We=Pe.vertexShader,te=Pe.fragmentShader}else{We=_.vertexShader,te=_.fragmentShader;let Pe=l.getVertexShaderStage(_),lt=l.getFragmentShaderStage(_);l.update(_,Pe,lt),Me=Pe.id,De=lt.id}let He=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),P=C.isInstancedMesh===!0,N=C.isBatchedMesh===!0,U=!!_.map,O=!!_.matcap,q=!!Y,F=q&&Y.isPMREMTexture===!0,X=!!_.aoMap,se=!!_.lightMap,pe=!!_.bumpMap&&_.wireframe===!1,me=!!_.normalMap,Xe=!!_.displacementMap,ze=!!_.emissiveMap,at=!!_.metalnessMap,xt=!!_.roughnessMap,Mt=_.anisotropy>0,H=_.clearcoat>0,Ht=_.diffuseRoughness>0,ft=_.dispersion>0,At=_.retroreflectivity>0,ye=_.iridescence>0,Bt=_.sheen>0,qe=_.transmission>0,et=Mt&&!!_.anisotropyMap,I=H&&!!_.clearcoatMap,w=H&&!!_.clearcoatNormalMap,J=H&&!!_.clearcoatRoughnessMap,he=Ht&&!!_.diffuseRoughnessMap,oe=ye&&!!_.iridescenceMap,ve=ye&&!!_.iridescenceThicknessMap,be=Bt&&!!_.sheenColorMap,ie=Bt&&!!_.sheenRoughnessMap,re=!!_.specularMap,Se=!!_.specularColorMap,Ne=!!_.specularIntensityMap,z=qe&&!!_.transmissionMap,ne=qe&&!!_.thicknessMap,ue=!!_.gradientMap,ge=!!_.alphaMap,Ae=_.alphaTest>0,Ce=!!_.alphaHash,Ze=!!_.extensions,de=si;_.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(de=i.toneMapping);let ot=F?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,ke={shaderID:ae,shaderType:_.type,shaderName:_.name,vertexShader:We,fragmentShader:te,defines:_.defines,customVertexShaderID:Me,customFragmentShaderID:De,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:ee,batching:N,batchingColor:N&&C._colorsTexture!==null,instancing:P,instancingColor:P&&C.instanceColor!==null,instancingMorph:P&&C.morphTexture!==null,outputColorSpace:He===null?i.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:U,matcap:O,envMap:q,envMapMode:q&&Y.mapping,envMapPMREM:F,envMapMaxLod:F?ot.length-1:null,envMapSize:F?ot[0].width:null,aoMap:X,lightMap:se,bumpMap:pe,normalMap:me,displacementMap:Xe,emissiveMap:ze,normalMapObjectSpace:me&&_.normalMapType===ru,normalMapTangentSpace:me&&_.normalMapType===qo,packedNormalMap:me&&_.normalMapType===qo&&Kg(_.normalMap.format),metalnessMap:at,roughnessMap:xt,anisotropy:Mt,anisotropyMap:et,clearcoat:H,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:J,diffuseRoughness:Ht,diffuseRoughnessMap:he,dispersion:ft,retroreflection:At,iridescence:ye,iridescenceMap:oe,iridescenceThicknessMap:ve,sheen:Bt,sheenColorMap:be,sheenRoughnessMap:ie,specularMap:re,specularColorMap:Se,specularIntensityMap:Ne,transmission:qe,transmissionMap:z,thicknessMap:ne,gradientMap:ue,opaque:_.transparent===!1&&_.blending===ks&&_.alphaToCoverage===!1,alphaMap:ge,alphaTest:Ae,alphaHash:Ce,combine:_.combine,mapUv:U&&p(_.map.channel),aoMapUv:X&&p(_.aoMap.channel),lightMapUv:se&&p(_.lightMap.channel),bumpMapUv:pe&&p(_.bumpMap.channel),normalMapUv:me&&p(_.normalMap.channel),displacementMapUv:Xe&&p(_.displacementMap.channel),emissiveMapUv:ze&&p(_.emissiveMap.channel),metalnessMapUv:at&&p(_.metalnessMap.channel),roughnessMapUv:xt&&p(_.roughnessMap.channel),anisotropyMapUv:et&&p(_.anisotropyMap.channel),clearcoatMapUv:I&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:ie&&p(_.sheenRoughnessMap.channel),specularMapUv:re&&p(_.specularMap.channel),specularColorMapUv:Se&&p(_.specularColorMap.channel),specularIntensityMapUv:Ne&&p(_.specularIntensityMap.channel),transmissionMapUv:z&&p(_.transmissionMap.channel),thicknessMapUv:ne&&p(_.thicknessMap.channel),alphaMapUv:ge&&p(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(me||Mt),vertexNormals:!!B.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!B.attributes.uv&&(U||ge),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||B.attributes.normal===void 0&&me===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_e,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:Re,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:U&&_.map.isVideoTexture===!0&&yt.getTransfer(_.map.colorSpace)===bt,decodeVideoTextureEmissive:ze&&_.emissiveMap.isVideoTexture===!0&&yt.getTransfer(_.emissiveMap.colorSpace)===bt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===kt,flipSided:_.side===en,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ze&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&_.extensions.multiDraw===!0||N)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ke.vertexUv1s=o.has(1),ke.vertexUv2s=o.has(2),ke.vertexUv3s=o.has(3),o.clear(),ke}function x(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)y.push(A),y.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(g(y,_),m(y,_)),y.push(_.customProgramCacheKey),y.join()}function g(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapPMREM),_.push(y.envMapMaxLod),_.push(y.envMapSize),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.diffuseRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.numSunLights),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numSunLightShadows),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbeGrids),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function m(_,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function S(_){let y=d[_.type],A;if(y){let T=oi[y];A=Su.clone(T.uniforms)}else A=_.uniforms;return A}function M(_,y){let A=h.get(y);return A!==void 0?++A.usedTimes:(A=new Jg(i,y,_,s),c.push(A),h.set(y,A)),A}function b(_){if(--_.usedTimes===0){let y=c.indexOf(_);c[y]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function v(_){l.remove(_)}function E(){l.dispose()}return{getParameters:u,getProgramCacheKey:x,getUniforms:S,acquireProgram:M,releaseProgram:b,releaseShaderCache:v,programs:c,dispose:E}}function jg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ex(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Gu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function l(d,p,u,x,g,m){let S=i[e];return S===void 0?(S={id:d.id,object:d,geometry:p,material:u,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},i[e]=S):(S.id=d.id,S.object=d,S.geometry=p,S.material=u,S.materialVariant=a(d),S.groupOrder=x,S.renderOrder=d.renderOrder,S.z=g,S.group=m),e++,S}function o(d,p,u,x,g,m,S){S.reversedDepth===!0&&(g=-g);let M=l(d,p,u,x,g,m);u.transmission>0?n.push(M):u.transparent===!0?s.push(M):t.push(M)}function c(d,p,u,x,g,m){let S=l(d,p,u,x,g,m);u.transmission>0?n.unshift(S):u.transparent===!0?s.unshift(S):t.unshift(S)}function h(d,p){t.length>1&&t.sort(d||ex),n.length>1&&n.sort(p||Gu),s.length>1&&s.sort(p||Gu)}function f(){for(let d=e,p=i.length;d<p;d++){let u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:f,sort:h}}function tx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Vu,i.set(n,[a])):s>=r.length?(a=new Vu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function nx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Ve};break;case"SpotLight":t={position:new G,direction:new G,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function ix(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var sx=0;function rx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ax(i){let e=new nx,t=ix(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new ut,a=new ut;function l(c){let h=0,f=0,d=0,p=0,u=0,x=0,g=0,m=0,S=0,M=0,b=0,v=0,E=0,_=0,y=0,A=0;c.sort(rx);for(let C=0,L=c.length;C<L;C++){let D=c[C],B=D.color,V=D.intensity,K=D.distance,Y=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Li?Y=D.shadow.map.texture:Y=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=B.r*V,f+=B.g*V,d+=B.b*V;else if(D.isSunLight){let ae=e.get(D);if(ae.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ee=D.shadow,le=t.get(D);le.shadowIntensity=ee.intensity,le.shadowBias=ee.bias,le.shadowNormalBias=ee.normalBias,le.shadowRadius=ee.radius,le.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),n.sunShadow[u]=le,n.sunShadowMap[u]=Y;let xe=ee.getViewportCount();for(let Re=0;Re<xe;Re++)n.sunShadowMatrix[x+Re]=ee.getMatrix(Re),n.sunShadowCascade[x+Re]=ee._cascadeData[Re];x+=xe,u++}n.sun[p]=ae,p++}else if(D.isDirectionalLight){let ae=e.get(D);if(ae.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ee=D.shadow,le=t.get(D);le.shadowIntensity=ee.intensity,le.shadowBias=ee.bias,le.shadowNormalBias=ee.normalBias,le.shadowRadius=ee.radius,le.shadowMapSize=ee.mapSize,n.directionalShadow[g]=le,n.directionalShadowMap[g]=Y,n.directionalShadowMatrix[g]=D.shadow.matrix,v++}n.directional[g]=ae,g++}else if(D.isSpotLight){let ae=e.get(D);ae.position.setFromMatrixPosition(D.matrixWorld),ae.color.copy(B).multiplyScalar(V),ae.distance=K,ae.coneCos=Math.cos(D.angle),ae.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ae.decay=D.decay,n.spot[S]=ae;let ee=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,ee.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[S]=ee.matrix,D.castShadow){let le=t.get(D);le.shadowIntensity=ee.intensity,le.shadowBias=ee.bias,le.shadowNormalBias=ee.normalBias,le.shadowRadius=ee.radius,le.shadowMapSize=ee.mapSize,n.spotShadow[S]=le,n.spotShadowMap[S]=Y,_++}S++}else if(D.isRectAreaLight){let ae=e.get(D);ae.color.copy(B).multiplyScalar(V),ae.halfWidth.set(D.width*.5,0,0),ae.halfHeight.set(0,D.height*.5,0),n.rectArea[M]=ae,M++}else if(D.isPointLight){let ae=e.get(D);if(ae.color.copy(D.color).multiplyScalar(D.intensity),ae.distance=D.distance,ae.decay=D.decay,D.castShadow){let ee=D.shadow,le=t.get(D);le.shadowIntensity=ee.intensity,le.shadowBias=ee.bias,le.shadowNormalBias=ee.normalBias,le.shadowRadius=ee.radius,le.shadowMapSize=ee.mapSize,le.shadowCameraNear=ee.camera.near,le.shadowCameraFar=ee.camera.far,n.pointShadow[m]=le,n.pointShadowMap[m]=Y,n.pointShadowMatrix[m]=D.shadow.matrix,E++}n.point[m]=ae,m++}else if(D.isHemisphereLight){let ae=e.get(D);ae.skyColor.copy(D.color).multiplyScalar(V),ae.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[b]=ae,b++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let T=n.hash;(T.sunLength!==p||T.directionalLength!==g||T.pointLength!==m||T.spotLength!==S||T.rectAreaLength!==M||T.hemiLength!==b||T.numSunShadows!==u||T.numDirectionalShadows!==v||T.numPointShadows!==E||T.numSpotShadows!==_||T.numSpotMaps!==y)&&(n.sun.length=p,n.directional.length=g,n.spot.length=S,n.rectArea.length=M,n.point.length=m,n.hemi.length=b,n.sunShadow.length=u,n.sunShadowMap.length=u,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+y-A,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=A,T.sunLength=p,T.directionalLength=g,T.pointLength=m,T.spotLength=S,T.rectAreaLength=M,T.hemiLength=b,T.numSunShadows=u,T.numDirectionalShadows=v,T.numPointShadows=E,T.numSpotShadows=_,T.numSpotMaps=y,n.version=sx++)}function o(c,h){let f=0,d=0,p=0,u=0,x=0,g=0,m=h.matrixWorldInverse;for(let S=0,M=c.length;S<M;S++){let b=c[S];if(b.isSunLight){let v=n.sun[f];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),f++}else if(b.isDirectionalLight){let v=n.directional[d];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(b.isSpotLight){let v=n.spot[u];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(b.isRectAreaLight){let v=n.rectArea[x];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let v=n.point[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),p++}else if(b.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:l,setupView:o,state:n}}function Wu(i){let e=new ax(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function l(f){n.push(f)}function o(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function ox(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new Wu(i),e.set(s,[l])):r>=a.length?(l=new Wu(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var lx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cx=`uniform sampler2D shadow_pass;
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
}`,hx=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],ux=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Xu=new ut,Vr=new G,wc=new G;function dx(i,e,t){let n=new Ei,s=new fe,r=new fe,a=new Et,l=new Ya,o=new Za,c={},h=t.maxTextureSize,f={[Pi]:en,[en]:Pi,[kt]:kt},d=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:lx,fragmentShader:cx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let u=new Ct;u.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Wt(u,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lr;let m=this.type;this.render=function(E,_,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Bh&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lr);let A=i.getRenderTarget(),T=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ki),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=m!==this.type;D&&_.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(V=>V.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,V=E.length;B<V;B++){let K=E[B],Y=K.shadow;if(Y===void 0){Je("WebGLShadowMap:",K,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let ae=Y.getFrameExtents();s.multiply(ae),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ae.x),s.x=r.x*ae.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ae.y),s.y=r.y*ae.y,Y.mapSize.y=r.y));let ee=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=ee,Y.map===null||D===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Os){if(K.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new yn(s.x,s.y,{format:Li,type:In,minFilter:gn,magFilter:gn,generateMipmaps:!1}),Y.map.texture.name=K.name+".shadowMap",Y.map.depthTexture=new Zn(s.x,s.y,tn),Y.map.depthTexture.name=K.name+".shadowMapDepth",Y.map.depthTexture.format=ti,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=zt,Y.map.depthTexture.magFilter=zt}else K.isPointLight?(Y.map=new Xr(s.x),Y.map.depthTexture=new vr(s.x,Pn)):(Y.map=new yn(s.x,s.y),Y.map.depthTexture=new Zn(s.x,s.y,Pn)),Y.map.depthTexture.name=K.name+".shadowMap",Y.map.depthTexture.format=ti,this.type===Lr?(Y.map.depthTexture.compareFunction=ee?mc:pc,Y.map.depthTexture.minFilter=gn,Y.map.depthTexture.magFilter=gn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=zt,Y.map.depthTexture.magFilter=zt);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let le=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();K.isPointLight!==!0&&Y.updateMatrices(K,y);let xe=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:y.layers;for(let Re=0;Re<le;Re++){let We=Y.getCamera(Re);if(K.isPointLight){let te=Y.camera,Me=Y.matrix,De=K.distance||te.far;De!==te.far&&(te.far=De,te.updateProjectionMatrix()),Vr.setFromMatrixPosition(K.matrixWorld),te.position.copy(Vr),wc.copy(te.position),wc.add(hx[Re]),te.up.copy(ux[Re]),te.lookAt(wc),te.updateMatrixWorld(),Me.makeTranslation(-Vr.x,-Vr.y,-Vr.z),Xu.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Xu,te.coordinateSystem,te.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,Re),i.clear();else{Re===0&&(i.setRenderTarget(Y.map),i.clear());let te=Y.getViewport(Re);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),L.viewport(a)}n=Y.getFrustum(Re),b(_,y,We,K,xe,this.type)}Y.isPointLightShadow!==!0&&this.type===Os&&S(Y,y),Y.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(A,T,C)};function S(E,_){let y=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new yn(s.x,s.y,{format:Li,type:In}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,y,d,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,y,p,x,null)}function M(E,_,y,A){let T=null,C=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)T=C;else if(T=y.isPointLight===!0?o:l,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=T.uuid,D=_.uuid,B=c[L];B===void 0&&(B={},c[L]=B);let V=B[D];V===void 0&&(V=T.clone(),B[D]=V,_.addEventListener("dispose",v)),T=V}if(T.visible=_.visible,T.wireframe=_.wireframe,A===Os?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:f[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,y.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let L=i.properties.get(T);L.light=y}return T}function b(E,_,y,A,T,C){if(E.visible===!1)return;if(E.layers.test(T)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===Os)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);let B=e.update(E),V=E.material;if(Array.isArray(V)){let K=B.groups;for(let Y=0,ae=K.length;Y<ae;Y++){let ee=K[Y],le=V[ee.materialIndex];if(le&&le.visible){let xe=M(E,le,A,C);E.onBeforeShadow(i,E,_,y,B,xe,ee),i.renderBufferDirect(y,null,B,xe,E,ee),E.onAfterShadow(i,E,_,y,B,xe,ee)}}}else if(V.visible){let K=M(E,V,A,C);E.onBeforeShadow(i,E,_,y,B,K,null),i.renderBufferDirect(y,null,B,K,E,null),E.onAfterShadow(i,E,_,y,B,K,null)}}let D=E.children;for(let B=0,V=D.length;B<V;B++)b(D[B],_,y,A,T,C)}function v(E){E.target.removeEventListener("dispose",v);for(let y in c){let A=c[y],T=E.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}function fx(i,e){function t(){let z=!1,ne=new Et,ue=null,ge=new Et(0,0,0,0);return{setMask:function(Ae){ue!==Ae&&!z&&(i.colorMask(Ae,Ae,Ae,Ae),ue=Ae)},setLocked:function(Ae){z=Ae},setClear:function(Ae,Ce,Ze,de,ot){ot===!0&&(Ae*=de,Ce*=de,Ze*=de),ne.set(Ae,Ce,Ze,de),ge.equals(ne)===!1&&(i.clearColor(Ae,Ce,Ze,de),ge.copy(ne))},reset:function(){z=!1,ue=null,ge.set(-1,0,0,0)}}}function n(){let z=!1,ne=!1,ue=null,ge=null,Ae=null;return{setReversed:function(Ce){if(ne!==Ce){let Ze=e.get("EXT_clip_control");Ce?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),ne=Ce;let de=Ae;Ae=null,this.setClear(de)}},getReversed:function(){return ne},setTest:function(Ce){Ce?_e(i.DEPTH_TEST):P(i.DEPTH_TEST)},setMask:function(Ce){ue!==Ce&&!z&&(i.depthMask(Ce),ue=Ce)},setFunc:function(Ce){if(ne&&(Ce=gu[Ce]),ge!==Ce){switch(Ce){case Aa:i.depthFunc(i.NEVER);break;case Ra:i.depthFunc(i.ALWAYS);break;case Ca:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case Pa:i.depthFunc(i.EQUAL);break;case Ia:i.depthFunc(i.GEQUAL);break;case La:i.depthFunc(i.GREATER);break;case Da:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=Ce}},setLocked:function(Ce){z=Ce},setClear:function(Ce){Ae!==Ce&&(Ae=Ce,ne&&(Ce=1-Ce),i.clearDepth(Ce))},reset:function(){z=!1,ue=null,ge=null,Ae=null,ne=!1}}}function s(){let z=!1,ne=null,ue=null,ge=null,Ae=null,Ce=null,Ze=null,de=null,ot=null;return{setTest:function(ke){z||(ke?_e(i.STENCIL_TEST):P(i.STENCIL_TEST))},setMask:function(ke){ne!==ke&&!z&&(i.stencilMask(ke),ne=ke)},setFunc:function(ke,Pe,lt){(ue!==ke||ge!==Pe||Ae!==lt)&&(i.stencilFunc(ke,Pe,lt),ue=ke,ge=Pe,Ae=lt)},setOp:function(ke,Pe,lt){(Ce!==ke||Ze!==Pe||de!==lt)&&(i.stencilOp(ke,Pe,lt),Ce=ke,Ze=Pe,de=lt)},setLocked:function(ke){z=ke},setClear:function(ke){ot!==ke&&(i.clearStencil(ke),ot=ke)},reset:function(){z=!1,ne=null,ue=null,ge=null,Ae=null,Ce=null,Ze=null,de=null,ot=null}}}let r=new t,a=new n,l=new s,o={},c=new WeakMap,h={},f={},d={},p=new WeakMap,u=[],x=null,g=!1,m=null,S=null,M=null,b=null,v=null,E=null,_=null,y=new Ve(0,0,0),A=0,T=!1,C=null,L=null,D=null,B=null,V=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ae=0,ee=i.getParameter(i.VERSION);ee.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(ee)[1]),Y=ae>=1):ee.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),Y=ae>=2);let le=null,xe={},Re=i.getParameter(i.SCISSOR_BOX),We=i.getParameter(i.VIEWPORT),te=new Et().fromArray(Re),Me=new Et().fromArray(We);function De(z,ne,ue,ge){let Ae=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(z,Ce),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<ue;Ze++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(ne+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return Ce}let He={};He[i.TEXTURE_2D]=De(i.TEXTURE_2D,i.TEXTURE_2D,1),He[i.TEXTURE_CUBE_MAP]=De(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[i.TEXTURE_2D_ARRAY]=De(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),He[i.TEXTURE_3D]=De(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),_e(i.DEPTH_TEST),a.setFunc(bs),me(!1),Xe(Yl),_e(i.CULL_FACE),se(Ki);function _e(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function P(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function N(z,ne){return z===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===ne&&d[i.READ_FRAMEBUFFER]===ne?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ne),d[i.DRAW_FRAMEBUFFER]=ne,d[i.READ_FRAMEBUFFER]=ne,!0):d[z]===ne?!1:(i.bindFramebuffer(z,ne),d[z]=ne,!0)}function U(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),d[z]||null}function O(z,ne){let ue=u,ge=!1;if(z){ue=p.get(ne),ue===void 0&&(ue=[],p.set(ne,ue));let Ae=z.textures;if(ue.length!==Ae.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,Ze=Ae.length;Ce<Ze;Ce++)ue[Ce]=i.COLOR_ATTACHMENT0+Ce;ue.length=Ae.length,ge=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,ge=!0);ge&&i.drawBuffers(ue)}function q(z){return x!==z?(i.useProgram(z),x=z,!0):!1}let F={[Qi]:i.FUNC_ADD,[Oh]:i.FUNC_SUBTRACT,[kh]:i.FUNC_REVERSE_SUBTRACT};F[Hh]=i.MIN,F[Gh]=i.MAX;let X={[Vh]:i.ZERO,[ji]:i.ONE,[Wh]:i.SRC_COLOR,[Kl]:i.SRC_ALPHA,[$h]:i.SRC_ALPHA_SATURATE,[Zh]:i.DST_COLOR,[qh]:i.DST_ALPHA,[Xh]:i.ONE_MINUS_SRC_COLOR,[Ql]:i.ONE_MINUS_SRC_ALPHA,[Jh]:i.ONE_MINUS_DST_COLOR,[Yh]:i.ONE_MINUS_DST_ALPHA,[Kh]:i.CONSTANT_COLOR,[Qh]:i.ONE_MINUS_CONSTANT_COLOR,[jh]:i.CONSTANT_ALPHA,[eu]:i.ONE_MINUS_CONSTANT_ALPHA};function se(z,ne,ue,ge,Ae,Ce,Ze,de,ot,ke){if(z===Ki){g===!0&&(P(i.BLEND),g=!1);return}if(g===!1&&(_e(i.BLEND),g=!0),z!==ao){if(z!==m||ke!==T){if((S!==Qi||v!==Qi)&&(i.blendEquation(i.FUNC_ADD),S=Qi,v=Qi),ke)switch(z){case ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dr:i.blendFunc(i.ONE,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $l:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ye("WebGLState: Invalid blending: ",z);break}else switch(z){case ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jl:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $l:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",z);break}M=null,b=null,E=null,_=null,y.set(0,0,0),A=0,m=z,T=ke}return}Ae=Ae||ne,Ce=Ce||ue,Ze=Ze||ge,(ne!==S||Ae!==v)&&(i.blendEquationSeparate(F[ne],F[Ae]),S=ne,v=Ae),(ue!==M||ge!==b||Ce!==E||Ze!==_)&&(i.blendFuncSeparate(X[ue],X[ge],X[Ce],X[Ze]),M=ue,b=ge,E=Ce,_=Ze),(de.equals(y)===!1||ot!==A)&&(i.blendColor(de.r,de.g,de.b,ot),y.copy(de),A=ot),m=z,T=!1}function pe(z,ne){z.side===kt?P(i.CULL_FACE):_e(i.CULL_FACE);let ue=z.side===en;ne&&(ue=!ue),me(ue),z.blending===ks&&z.transparent===!1?se(Ki):se(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let ge=z.stencilWrite;l.setTest(ge),ge&&(l.setMask(z.stencilWriteMask),l.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),l.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),at(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):P(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(z){C!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),C=z)}function Xe(z){z!==Uh?(_e(i.CULL_FACE),z!==L&&(z===Yl?i.cullFace(i.BACK):z===zh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):P(i.CULL_FACE),L=z}function ze(z){z!==D&&(Y&&i.lineWidth(z),D=z)}function at(z,ne,ue){z?(_e(i.POLYGON_OFFSET_FILL),(B!==ne||V!==ue)&&(B=ne,V=ue,a.getReversed()&&(ne=-ne,ue=-ue),i.polygonOffset(ne,ue))):P(i.POLYGON_OFFSET_FILL)}function xt(z){z?_e(i.SCISSOR_TEST):P(i.SCISSOR_TEST)}function Mt(z){z===void 0&&(z=i.TEXTURE0+K-1),le!==z&&(i.activeTexture(z),le=z)}function H(z,ne,ue){ue===void 0&&(le===null?ue=i.TEXTURE0+K-1:ue=le);let ge=xe[ue];ge===void 0&&(ge={type:void 0,texture:void 0},xe[ue]=ge),(ge.type!==z||ge.texture!==ne)&&(le!==ue&&(i.activeTexture(ue),le=ue),i.bindTexture(z,ne||He[z]),ge.type=z,ge.texture=ne)}function Ht(){let z=xe[le];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ft(){try{i.compressedTexImage2D(...arguments)}catch(z){Ye("WebGLState:",z)}}function At(){try{i.compressedTexImage3D(...arguments)}catch(z){Ye("WebGLState:",z)}}function ye(){try{i.texSubImage2D(...arguments)}catch(z){Ye("WebGLState:",z)}}function Bt(){try{i.texSubImage3D(...arguments)}catch(z){Ye("WebGLState:",z)}}function qe(){try{i.compressedTexSubImage2D(...arguments)}catch(z){Ye("WebGLState:",z)}}function et(){try{i.compressedTexSubImage3D(...arguments)}catch(z){Ye("WebGLState:",z)}}function I(){try{i.texStorage2D(...arguments)}catch(z){Ye("WebGLState:",z)}}function w(){try{i.texStorage3D(...arguments)}catch(z){Ye("WebGLState:",z)}}function J(){try{i.texImage2D(...arguments)}catch(z){Ye("WebGLState:",z)}}function he(){try{i.texImage3D(...arguments)}catch(z){Ye("WebGLState:",z)}}function oe(z){return f[z]!==void 0?f[z]:i.getParameter(z)}function ve(z,ne){f[z]!==ne&&(i.pixelStorei(z,ne),f[z]=ne)}function be(z){te.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),te.copy(z))}function ie(z){Me.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Me.copy(z))}function re(z,ne){let ue=c.get(ne);ue===void 0&&(ue=new WeakMap,c.set(ne,ue));let ge=ue.get(z);ge===void 0&&(ge=i.getUniformBlockIndex(ne,z.name),i.uniformBlockBinding(ne,ge,ge),ue.set(z,ge))}function Se(z,ne,ue){let Ae=c.get(ne).get(z);o[Ae]!==ue&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ae,ue),o[Ae]=ue)}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},le=null,xe={},d={},o={},p=new WeakMap,u=[],x=null,g=!1,m=null,S=null,M=null,b=null,v=null,E=null,_=null,y=new Ve(0,0,0),A=0,T=!1,C=null,L=null,D=null,B=null,V=null,te.set(0,0,i.canvas.width,i.canvas.height),Me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:_e,disable:P,bindFramebuffer:N,getBoundFramebuffer:U,drawBuffers:O,useProgram:q,setBlending:se,setMaterial:pe,setFlipSided:me,setCullFace:Xe,setLineWidth:ze,setPolygonOffset:at,setScissorTest:xt,activeTexture:Mt,bindTexture:H,unbindTexture:Ht,compressedTexImage2D:ft,compressedTexImage3D:At,texImage2D:J,texImage3D:he,pixelStorei:ve,getParameter:oe,updateUBOMapping:re,uniformBlockBinding:Se,texStorage2D:I,texStorage3D:w,texSubImage2D:ye,texSubImage3D:Bt,compressedTexSubImage2D:qe,compressedTexSubImage3D:et,scissor:be,viewport:ie,reset:Ne}}function px(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,h=new WeakMap,f=new Set,d,p=new WeakMap,u=new Set,x=new FinalizationRegistry(I=>u.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,w){return g?new OffscreenCanvas(I,w):hr("canvas")}function S(I,w,J){let he=1,oe=et(I);if((oe.width>J||oe.height>J)&&(he=J/Math.max(oe.width,oe.height)),he<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ve=Math.floor(he*oe.width),be=Math.floor(he*oe.height);d===void 0&&(d=m(ve,be));let ie=w?m(ve,be):d;return ie.width=ve,ie.height=be,ie.getContext("2d").drawImage(I,0,0,ve,be),Je("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ve+"x"+be+")."),ie}else return"data"in I&&Je("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),I;return I}function M(I){return I.type===tn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function b(I){i.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(I,w,J,he,oe,ve=!1){if(I!==null){if(i[I]!==void 0)return i[I];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let be;he&&(be=e.get("EXT_texture_norm16"),be||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=w;if(w===i.RED&&(J===i.FLOAT&&(ie=i.R32F),J===i.HALF_FLOAT&&(ie=i.R16F),J===i.UNSIGNED_BYTE&&(ie=i.R8),J===i.UNSIGNED_SHORT&&be&&(ie=be.R16_EXT),J===i.SHORT&&be&&(ie=be.R16_SNORM_EXT)),w===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ie=i.R8UI),J===i.UNSIGNED_SHORT&&(ie=i.R16UI),J===i.UNSIGNED_INT&&(ie=i.R32UI),J===i.BYTE&&(ie=i.R8I),J===i.SHORT&&(ie=i.R16I),J===i.INT&&(ie=i.R32I)),w===i.RG&&(J===i.FLOAT&&(ie=i.RG32F),J===i.HALF_FLOAT&&(ie=i.RG16F),J===i.UNSIGNED_BYTE&&(ie=i.RG8),J===i.UNSIGNED_SHORT&&be&&(ie=be.RG16_EXT),J===i.SHORT&&be&&(ie=be.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ie=i.RG8UI),J===i.UNSIGNED_SHORT&&(ie=i.RG16UI),J===i.UNSIGNED_INT&&(ie=i.RG32UI),J===i.BYTE&&(ie=i.RG8I),J===i.SHORT&&(ie=i.RG16I),J===i.INT&&(ie=i.RG32I)),w===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),J===i.UNSIGNED_INT&&(ie=i.RGB32UI),J===i.BYTE&&(ie=i.RGB8I),J===i.SHORT&&(ie=i.RGB16I),J===i.INT&&(ie=i.RGB32I)),w===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),J===i.UNSIGNED_INT&&(ie=i.RGBA32UI),J===i.BYTE&&(ie=i.RGBA8I),J===i.SHORT&&(ie=i.RGBA16I),J===i.INT&&(ie=i.RGBA32I)),w===i.RGB&&(J===i.UNSIGNED_SHORT&&be&&(ie=be.RGB16_EXT),J===i.SHORT&&be&&(ie=be.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),w===i.RGBA){let re=ve?cr:yt.getTransfer(oe);J===i.FLOAT&&(ie=i.RGBA32F),J===i.HALF_FLOAT&&(ie=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ie=re===bt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&be&&(ie=be.RGBA16_EXT),J===i.SHORT&&be&&(ie=be.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function _(I,w){let J;return I?w===null||w===Pn||w===ts?J=i.DEPTH24_STENCIL8:w===tn?J=i.DEPTH32F_STENCIL8:w===Hs&&(J=i.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Pn||w===ts?J=i.DEPTH_COMPONENT24:w===tn?J=i.DEPTH_COMPONENT32F:w===Hs&&(J=i.DEPTH_COMPONENT16),J}function y(I,w){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==zt&&I.minFilter!==gn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function A(I){let w=new WeakRef(I);n.get(I).__ref=w,u.add(w),x.register(I,w,w)}function T(I){let w=n.get(I).__ref;w!==void 0&&(u.delete(w),x.unregister(w))}function C(I){D(I.target)}function L(I){B(I.target)}function D(I){I.removeEventListener("dispose",C),T(I),K(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function B(I){I.removeEventListener("dispose",L),T(I),ae(I)}function V(){for(let I of u){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?B(w):D(w))}u.clear(),f.clear()}function K(I){let w=n.get(I);if(w.__webglInit===void 0)return;let J=I.source,he=p.get(J);if(he){let oe=he[w.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&Y(I),Object.keys(he).length===0&&p.delete(J)}n.remove(I)}function Y(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let J=I.source,he=p.get(J);delete he[w.__cacheKey],a.memory.textures--}function ae(I){let w=n.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let J=I.depthTexture;if(J&&J.renderTarget===I&&D(J),I.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(w.__webglFramebuffer[oe]))for(let ve=0;ve<w.__webglFramebuffer[oe].length;ve++)i.deleteFramebuffer(w.__webglFramebuffer[oe][ve]);else i.deleteFramebuffer(w.__webglFramebuffer[oe]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[oe])}else{if(Array.isArray(w.__webglFramebuffer))for(let oe=0;oe<w.__webglFramebuffer.length;oe++)i.deleteFramebuffer(w.__webglFramebuffer[oe]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let oe=0;oe<w.__webglColorRenderbuffer.length;oe++)w.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[oe]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let he=I.textures;for(let oe=0,ve=he.length;oe<ve;oe++){let be=n.get(he[oe]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),a.memory.textures--),n.remove(he[oe])}n.remove(I)}let ee=0;function le(){ee=0}function xe(){return ee}function Re(I){ee=I}function We(){let I=ee;return I>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),ee+=1,I}function te(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function Me(I,w){let J=n.get(I);if(I.isVideoTexture&&Bt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&J.__version!==I.version){let he=I.image;if(he===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{se(J,I,w);return}}else I.isExternalTexture&&(J.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+w)}function De(I,w){let J=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){se(J,I,w);return}else I.isExternalTexture&&(J.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+w)}function He(I,w){let J=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){se(J,I,w);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+w)}function _e(I,w){let J=n.get(I);if(I.version>0&&J.__version!==I.version){pe(J,I,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+w)}let P={[Es]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[Na]:i.MIRRORED_REPEAT},N={[zt]:i.NEAREST,[oo]:i.NEAREST_MIPMAP_NEAREST,[oc]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[iu]:i.LINEAR_MIPMAP_NEAREST,[es]:i.LINEAR_MIPMAP_LINEAR},U={[ou]:i.NEVER,[gc]:i.ALWAYS,[lu]:i.LESS,[pc]:i.LEQUAL,[cu]:i.EQUAL,[mc]:i.GEQUAL,[hu]:i.GREATER,[uu]:i.NOTEQUAL};function O(I,w){let J=w.magFilter,he=w.minFilter;if(w.type===tn&&w.format!==ti&&w.format!==ri&&e.has("OES_texture_float_linear")===!1&&((J!==zt||he!==zt&&he!==oo)&&Fn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=zt,he=he!==zt&&he!==gn&&w.mipmaps.length>0?oo:zt),i.texParameteri(I,i.TEXTURE_WRAP_S,P[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,P[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,P[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,N[J]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,N[he]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,U[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===zt||w.minFilter!==oc&&w.minFilter!==es||w.type===tn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function q(I,w){let J=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",C),A(w));let he=w.source,oe=p.get(he);oe===void 0&&(oe={},p.set(he,oe));let ve=te(w);if(ve!==I.__cacheKey){oe[ve]===void 0&&(oe[ve]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),oe[ve].usedTimes++;let be=oe[I.__cacheKey];be!==void 0&&(oe[I.__cacheKey].usedTimes--,be.usedTimes===0&&Y(w)),I.__cacheKey=ve,I.__webglTexture=oe[ve].texture}return J}function F(I,w,J){return Math.floor(Math.floor(I/J)/w)}function X(I,w,J,he){let ve=I.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,J,he,w.data);else{ve.sort((Ne,z)=>Ne.start-z.start);let be=0;for(let Ne=1;Ne<ve.length;Ne++){let z=ve[be],ne=ve[Ne],ue=z.start+z.count,ge=F(ne.start,w.width,4),Ae=F(z.start,w.width,4);ne.start<=ue+1&&ge===Ae&&F(ne.start+ne.count-1,w.width,4)===ge?z.count=Math.max(z.count,ne.start+ne.count-z.start):(++be,ve[be]=ne)}ve.length=be+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),Se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Ne=0,z=ve.length;Ne<z;Ne++){let ne=ve[Ne],ue=Math.floor(ne.start/4),ge=Math.ceil(ne.count/4),Ae=ue%w.width,Ce=Math.floor(ue/w.width),Ze=ge,de=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(i.TEXTURE_2D,0,Ae,Ce,Ze,de,J,he,w.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function se(I,w,J){let he=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(he=i.TEXTURE_3D);let oe=q(I,w),ve=w.source;t.bindTexture(he,I.__webglTexture,i.TEXTURE0+J);let be=n.get(ve);if(ve.version!==be.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let de=yt.getPrimaries(yt.workingColorSpace),ot=w.colorSpace===_i?null:yt.getPrimaries(w.colorSpace),ke=w.colorSpace===_i||de===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let re=S(w.image,!1,s.maxTextureSize);re=qe(w,re);let Se=r.convert(w.format,w.colorSpace),Ne=r.convert(w.type),z=E(w.internalFormat,Se,Ne,w.normalized,w.colorSpace,w.isVideoTexture);O(he,w);let ne,ue=w.mipmaps,ge=w.isVideoTexture!==!0,Ae=be.__version===void 0||oe===!0,Ce=ve.dataReady,Ze=y(w,re);if(w.isDepthTexture)z=_(w.format===ri,w.type),Ae&&(ge?t.texStorage2D(i.TEXTURE_2D,1,z,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,z,re.width,re.height,0,Se,Ne,null));else if(w.isDataTexture)if(ue.length>0){ge&&Ae&&t.texStorage2D(i.TEXTURE_2D,Ze,z,ue[0].width,ue[0].height);for(let de=0,ot=ue.length;de<ot;de++)ne=ue[de],ge?Ce&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ne.width,ne.height,Se,Ne,ne.data):t.texImage2D(i.TEXTURE_2D,de,z,ne.width,ne.height,0,Se,Ne,ne.data);w.generateMipmaps=!1}else ge?(Ae&&t.texStorage2D(i.TEXTURE_2D,Ze,z,re.width,re.height),Ce&&X(w,re,Se,Ne)):t.texImage2D(i.TEXTURE_2D,0,z,re.width,re.height,0,Se,Ne,re.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ge&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,z,ue[0].width,ue[0].height,re.depth);for(let de=0,ot=ue.length;de<ot;de++)if(ne=ue[de],w.format!==$n)if(Se!==null)if(ge){if(Ce)if(w.layerUpdates.size>0){let ke=Ec(ne.width,ne.height,w.format,w.type);for(let Pe of w.layerUpdates){let lt=ne.data.subarray(Pe*ke/ne.data.BYTES_PER_ELEMENT,(Pe+1)*ke/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Pe,ne.width,ne.height,1,Se,lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,ne.width,ne.height,re.depth,Se,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,z,ne.width,ne.height,re.depth,0,ne.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,ne.width,ne.height,re.depth,Se,Ne,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,z,ne.width,ne.height,re.depth,0,Se,Ne,ne.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ge&&Ae&&t.texStorage2D(i.TEXTURE_2D,Ze,z,ue[0].width,ue[0].height);for(let de=0,ot=ue.length;de<ot;de++)ne=ue[de],w.format!==$n?Se!==null?ge?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,ne.width,ne.height,Se,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,de,z,ne.width,ne.height,0,ne.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Ce&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ne.width,ne.height,Se,Ne,ne.data):t.texImage2D(i.TEXTURE_2D,de,z,ne.width,ne.height,0,Se,Ne,ne.data)}else if(w.isDataArrayTexture)if(ge){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,z,re.width,re.height,re.depth),Ce)if(w.layerUpdates.size>0){let de=Ec(re.width,re.height,w.format,w.type);for(let ot of w.layerUpdates){let ke=re.data.subarray(ot*de/re.data.BYTES_PER_ELEMENT,(ot+1)*de/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,re.width,re.height,1,Se,Ne,ke)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Se,Ne,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,z,re.width,re.height,re.depth,0,Se,Ne,re.data);else if(w.isData3DTexture)ge?(Ae&&t.texStorage3D(i.TEXTURE_3D,Ze,z,re.width,re.height,re.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Se,Ne,re.data)):t.texImage3D(i.TEXTURE_3D,0,z,re.width,re.height,re.depth,0,Se,Ne,re.data);else if(w.isFramebufferTexture){if(Ae)if(ge)t.texStorage2D(i.TEXTURE_2D,Ze,z,re.width,re.height);else{let de=re.width,ot=re.height;for(let ke=0;ke<Ze;ke++)t.texImage2D(i.TEXTURE_2D,ke,z,de,ot,0,Se,Ne,null),de>>=1,ot>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let de=i.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==de){de.appendChild(re),f.add(w),de.onpaint=lt=>{let Gt=lt.changedElements;for(let On of f)Gt.includes(On.image)&&(On.needsUpdate=!0)},de.requestPaint();return}let ot;try{ot=de.getElementImageDefaultSize(re)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;de.requestPaint();return}let ke=Math.ceil(ot.width),Pe=Math.ceil(ot.height);if(ke===0||Pe===0)return;(Ae||I.__width!==ke||I.__height!==Pe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ke,Pe,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=ke,I.__height=Pe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,re,{width:ke,height:Pe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ge&&Ae){let de=et(ue[0]);t.texStorage2D(i.TEXTURE_2D,Ze,z,de.width,de.height)}for(let de=0,ot=ue.length;de<ot;de++)ne=ue[de],ge?Ce&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Se,Ne,ne):t.texImage2D(i.TEXTURE_2D,de,z,Se,Ne,ne);w.generateMipmaps=!1}else if(ge){if(Ae){let de=et(re);t.texStorage2D(i.TEXTURE_2D,Ze,z,de.width,de.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,Ne,re)}else t.texImage2D(i.TEXTURE_2D,0,z,Se,Ne,re);M(w)&&w.mipmapsAutoUpdate===!0&&b(he),be.__version=ve.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function pe(I,w,J){if(w.image.length!==6)return;let he=q(I,w),oe=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+J);let ve=n.get(oe);if(oe.version!==ve.__version||he===!0){t.activeTexture(i.TEXTURE0+J);let be=yt.getPrimaries(yt.workingColorSpace),ie=w.colorSpace===_i?null:yt.getPrimaries(w.colorSpace),re=w.colorSpace===_i||be===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Se=w.isCompressedTexture||w.image[0].isCompressedTexture,Ne=w.image[0]&&w.image[0].isDataTexture,z=[];for(let Pe=0;Pe<6;Pe++)!Se&&!Ne?z[Pe]=S(w.image[Pe],!0,s.maxCubemapSize):z[Pe]=Ne?w.image[Pe].image:w.image[Pe],z[Pe]=qe(w,z[Pe]);let ne=z[0],ue=r.convert(w.format,w.colorSpace),ge=r.convert(w.type),Ae=E(w.internalFormat,ue,ge,w.normalized,w.colorSpace),Ce=w.isVideoTexture!==!0,Ze=ve.__version===void 0||he===!0,de=oe.dataReady,ot=y(w,ne);O(i.TEXTURE_CUBE_MAP,w);let ke;if(w.isDepthTexture){if(Ae=_(w.format===ri,w.type),Ze)if(Ce)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,ne.width,ne.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ae,ne.width,ne.height,0,ue,ge,null)}else if(Se){Ce&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Ae,ne.width,ne.height);for(let Pe=0;Pe<6;Pe++){ke=z[Pe].mipmaps;for(let lt=0;lt<ke.length;lt++){let Gt=ke[lt];w.format!==$n?ue!==null?Ce?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt,0,0,Gt.width,Gt.height,ue,Gt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt,Ae,Gt.width,Gt.height,0,Gt.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt,0,0,Gt.width,Gt.height,ue,ge,Gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt,Ae,Gt.width,Gt.height,0,ue,ge,Gt.data)}}}else{if(ke=w.mipmaps,Ce&&Ze){ke.length>0&&ot++;let Pe=et(z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Ae,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(Ne){Ce?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,z[Pe].width,z[Pe].height,ue,ge,z[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ae,z[Pe].width,z[Pe].height,0,ue,ge,z[Pe].data);for(let lt=0;lt<ke.length;lt++){let On=ke[lt].image[Pe].image;Ce?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt+1,0,0,On.width,On.height,ue,ge,On.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt+1,Ae,On.width,On.height,0,ue,ge,On.data)}}else{Ce?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,ue,ge,z[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ae,ue,ge,z[Pe]);for(let lt=0;lt<ke.length;lt++){let Gt=ke[lt];Ce?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt+1,0,0,ue,ge,Gt.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt+1,Ae,ue,ge,Gt.image[Pe])}}}M(w)&&w.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ve.__version=oe.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function me(I,w,J,he,oe,ve){let be=r.convert(J.format,J.colorSpace),ie=r.convert(J.type),re=E(J.internalFormat,be,ie,J.normalized,J.colorSpace),Se=n.get(w),Ne=n.get(J);if(Ne.__renderTarget=w,!Se.__hasExternalTextures){let z=Math.max(1,w.width>>ve),ne=Math.max(1,w.height>>ve);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,ve,re,z,ne,w.depth,0,be,ie,null):t.texImage2D(oe,ve,re,z,ne,0,be,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),ye(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,oe,Ne.__webglTexture,0,At(w)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,oe,Ne.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(I,w,J){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let he=w.depthTexture,oe=he&&he.isDepthTexture?he.type:null,ve=_(w.stencilBuffer,oe),be=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ye(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(w),ve,w.width,w.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(w),ve,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ve,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,I)}else{let he=w.textures;for(let oe=0;oe<he.length;oe++){let ve=he[oe],be=r.convert(ve.format,ve.colorSpace),ie=r.convert(ve.type),re=E(ve.internalFormat,be,ie,ve.normalized,ve.colorSpace);ye(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(w),re,w.width,w.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(w),re,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,re,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(I,w,J){let he=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=n.get(w.depthTexture);oe.__renderTarget=w;let ve=he?w.depthTexture.image[0]:w.depthTexture.image;(!oe.__webglTexture||ve.width!==w.width||ve.height!==w.height)&&(ve.width=w.width,ve.height=w.height,w.depthTexture.needsUpdate=!0),he?_e(w.depthTexture,0):Me(w.depthTexture,0);let be=oe.__webglTexture,ie=At(w),re=he?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Se=w.depthTexture.format===ri?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ti)ye(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,re,be,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Se,re,be,0);else if(w.depthTexture.format===ri)ye(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,re,be,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Se,re,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function at(I){let w=n.get(I),J=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let he=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),he){let oe=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,he.removeEventListener("dispose",oe)};he.addEventListener("dispose",oe),w.__depthDisposeCallback=oe}w.__boundDepthTexture=he}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(J)for(let he=0;he<6;he++)ze(w.__webglFramebuffer[he],I,he);else I.texture.mipmaps.length>0?ze(w.__webglFramebuffer[0],I,0):ze(w.__webglFramebuffer,I,0);else if(J){w.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[he]),w.__webglDepthbuffer[he]===void 0)w.__webglDepthbuffer[he]=i.createRenderbuffer(),Xe(w.__webglDepthbuffer[he],I,!1);else{let oe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=w.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ve)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Xe(w.__webglDepthbuffer,I,!1);else{let oe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(I,w,J){let he=n.get(I);w!==void 0&&me(he.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&at(I)}function Mt(I){let w=I.texture,J=n.get(I),he=n.get(w);I.addEventListener("dispose",L),A(I);let oe=I.textures,ve=I.isWebGLCubeRenderTarget===!0,be=oe.length>1;if(be||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=w.version,a.memory.textures++),ve){J.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(w.mipmaps.length>0){J.__webglFramebuffer[ie]=[];for(let re=0;re<w.mipmaps.length;re++)J.__webglFramebuffer[ie][re]=i.createFramebuffer()}else J.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(w.mipmaps.length>0){J.__webglFramebuffer=[];for(let ie=0;ie<w.mipmaps.length;ie++)J.__webglFramebuffer[ie]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(be)for(let ie=0,re=oe.length;ie<re;ie++){let Se=n.get(oe[ie]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&ye(I)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ie=0;ie<oe.length;ie++){let re=oe[ie];J.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[ie]);let Se=r.convert(re.format,re.colorSpace),Ne=r.convert(re.type),z=E(re.internalFormat,Se,Ne,re.normalized,re.colorSpace,I.isXRRenderTarget===!0),ne=At(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,z,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,J.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),Xe(J.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),O(i.TEXTURE_CUBE_MAP,w);for(let ie=0;ie<6;ie++)if(w.mipmaps.length>0)for(let re=0;re<w.mipmaps.length;re++)me(J.__webglFramebuffer[ie][re],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,re);else me(J.__webglFramebuffer[ie],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);M(w)?b(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(be){for(let ie=0,re=oe.length;ie<re;ie++){let Se=oe[ie],Ne=n.get(Se),z=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(z=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(z,Ne.__webglTexture),O(z,Se),me(J.__webglFramebuffer,I,Se,i.COLOR_ATTACHMENT0+ie,z,0),M(Se)&&b(z)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ie=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,he.__webglTexture),O(ie,w),w.mipmaps.length>0)for(let re=0;re<w.mipmaps.length;re++)me(J.__webglFramebuffer[re],I,w,i.COLOR_ATTACHMENT0,ie,re);else me(J.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,ie,0);M(w)?b(ie):w.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&at(I)}function H(I){let w=I.textures;for(let J=0,he=w.length;J<he;J++){let oe=w[J];if(M(oe)&&oe.mipmapsAutoUpdate===!0){let ve=v(I),be=n.get(oe).__webglTexture;t.bindTexture(ve,be),b(ve),t.unbindTexture()}}}let Ht=[];function ft(I){if(I.samples>0){if(ye(I)===!1){let w=I.textures,J=I.width,he=I.height,oe=i.COLOR_BUFFER_BIT,ve=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(I),ie=w.length>1;if(ie)for(let Se=0;Se<w.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Se=0;Se<w.length;Se++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[Se]);let Ne=n.get(w[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ne,0)}i.blitFramebuffer(0,0,J,he,0,0,J,he,oe,i.NEAREST),o===!0&&(Ht.length=0,Ht.push(i.COLOR_ATTACHMENT0+Se),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ht.push(ve),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ht))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let Se=0;Se<w.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,be.__webglColorRenderbuffer[Se]);let Ne=n.get(w[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,Ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&o){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function At(I){return Math.min(s.maxSamples,I.samples)}function ye(I){let w=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Bt(I){let w=a.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function qe(I,w){let J=I.colorSpace,he=I.format,oe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||J!==lr&&J!==_i&&(yt.getTransfer(J)===bt?(he!==$n||oe!==bn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",J)),w}function et(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=We,this.resetTextureUnits=le,this.getTextureUnits=xe,this.setTextureUnits=Re,this.setTexture2D=Me,this.setTexture2DArray=De,this.setTexture3D=He,this.setTextureCube=_e,this.rebindTextures=xt,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ye,this.dispose=V}function mx(i,e){function t(n,s=_i){let r,a=yt.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===co)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ho)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===lc)return i.BYTE;if(n===cc)return i.SHORT;if(n===Hs)return i.UNSIGNED_SHORT;if(n===lo)return i.INT;if(n===Pn)return i.UNSIGNED_INT;if(n===tn)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===dc)return i.ALPHA;if(n===fc)return i.RGB;if(n===$n)return i.RGBA;if(n===ti)return i.DEPTH_COMPONENT;if(n===ri)return i.DEPTH_STENCIL;if(n===uo)return i.RED;if(n===fo)return i.RED_INTEGER;if(n===Li)return i.RG;if(n===po)return i.RG_INTEGER;if(n===mo)return i.RGBA_INTEGER;if(n===zr||n===Br||n===Or||n===kr)if(a===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===go||n===xo||n===_o||n===yo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vo||n===Mo||n===So||n===bo||n===Eo||n===Hr||n===To)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vo||n===Mo)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===So)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bo)return r.COMPRESSED_R11_EAC;if(n===Eo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Hr)return r.COMPRESSED_RG11_EAC;if(n===To)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wo||n===Ao||n===Ro||n===Co||n===Po||n===Io||n===Lo||n===Do||n===No||n===Fo||n===Uo||n===zo||n===Bo||n===Oo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ao)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ro)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Co)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Po)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Io)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Do)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===No)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ko||n===Ho||n===Go)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ko)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ho)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Go)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vo||n===Wo||n===Gr||n===Xo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var gx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xx=`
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

}`,Nc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Mr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mn({vertexShader:gx,fragmentShader:xx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Wt(new qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fc=class extends ni{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,f=null,d=null,p=null,u=null,x=typeof XRWebGLBinding<"u",g=new Nc,m={},S=t.getContextAttributes(),M=null,b=null,v=[],E=[],_=new fe,y=null,A=null,T=new jt;T.viewport=new Et;let C=new jt;C.viewport=new Et;let L=[T,C],D=new ro,B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let Me=v[te];return Me===void 0&&(Me=new Rs,v[te]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(te){let Me=v[te];return Me===void 0&&(Me=new Rs,v[te]=Me),Me.getGripSpace()},this.getHand=function(te){let Me=v[te];return Me===void 0&&(Me=new Rs,v[te]=Me),Me.getHandSpace()};function K(te){let Me=E.indexOf(te.inputSource);if(Me===-1)return;let De=v[Me];De!==void 0&&(De.update(te.inputSource,te.frame,c||a),De.dispatchEvent({type:te.type,data:te.inputSource}))}function Y(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",ae);for(let te=0;te<v.length;te++){let Me=E[te];Me!==null&&(E[te]=null,v[te].disconnect(Me))}B=null,V=null,g.reset();for(let te in m)delete m[te];if(e.setRenderTarget(M),p=null,d=null,f=null,s=null,b=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(_.width,_.height,!1),A!==null){let te=A.camera;te.fov=A.fov,te.zoom=A.zoom,te.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){l=te,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",ae),S.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,He=null,_e=null;S.depth&&(_e=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=S.stencil?ri:ti,He=S.stencil?ts:Pn);let P={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(P),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new yn(d.textureWidth,d.textureHeight,{format:$n,type:bn,depthTexture:new Zn(d.textureWidth,d.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let De={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,De),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new yn(p.framebufferWidth,p.framebufferHeight,{format:$n,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),We.setContext(s),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ae(te){for(let Me=0;Me<te.removed.length;Me++){let De=te.removed[Me],He=E.indexOf(De);He>=0&&(E[He]=null,v[He].disconnect(De))}for(let Me=0;Me<te.added.length;Me++){let De=te.added[Me],He=E.indexOf(De);if(He===-1){for(let P=0;P<v.length;P++)if(P>=E.length){E.push(De),He=P;break}else if(E[P]===null){E[P]=De,He=P;break}if(He===-1)break}let _e=v[He];_e&&_e.connect(De)}}function ee(te,Me){Me===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(Me.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let Me=te.near,De=te.far;g.texture!==null&&(g.depthNear>0&&(Me=g.depthNear),g.depthFar>0&&(De=g.depthFar)),D.near=C.near=T.near=Me,D.far=C.far=T.far=De,(B!==D.near||V!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,V=D.far),D.layers.mask=te.layers.mask|6,T.layers.mask=D.layers.mask&-5,C.layers.mask=D.layers.mask&-3;let He=te.parent,_e=D.cameras;ee(D,He);for(let P=0;P<_e.length;P++)ee(_e[P],He);D.projectionMatrix.copy(T.projectionMatrix),D.projectionMatrixInverse.copy(T.projectionMatrixInverse),A===null&&te.isPerspectiveCamera&&(A={camera:te,fov:te.fov,zoom:te.zoom}),le(te,D,He)};function le(te,Me,De){De===null?te.matrix.copy(Me.matrixWorld):(te.matrix.copy(De.matrixWorld),te.matrix.invert(),te.matrix.multiply(Me.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(Me.projectionMatrix),te.projectionMatrixInverse.copy(Me.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=ur*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return o},this.setFoveation=function(te){o=te,d!==null&&(d.fixedFoveation=te),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=te)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(te){return m[te]};let xe=null;function Re(te,Me){if(h=Me.getViewerPose(c||a),u=Me,h!==null){let De=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let He=!1;De.length!==D.cameras.length&&(D.cameras.length=0,He=!0);for(let U=0;U<De.length;U++){let O=De[U],q=null;if(p!==null)q=p.getViewport(O);else{let X=f.getViewSubImage(d,O);q=X.viewport,U===0&&(e.setRenderTargetTextures(b,X.colorTexture,X.depthStencilTexture),e.setRenderTarget(b))}let F=L[U];F===void 0&&(F=new jt,F.layers.enable(U),F.viewport=new Et,L[U]=F),F.matrix.fromArray(O.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(O.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(q.x,q.y,q.width,q.height),U===0&&(D.matrix.copy(F.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),He===!0&&D.cameras.push(F)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let U=f.getDepthInformation(De[0]);U&&U.isValid&&U.texture&&g.init(U,s.renderState)}if(_e&&_e.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let U=0;U<De.length;U++){let O=De[U].camera;if(O){let q=m[O];q||(q=new Mr,m[O]=q);let F=f.getCameraImage(O);q.sourceTexture=F}}}}for(let De=0;De<v.length;De++){let He=E[De],_e=v[De];He!==null&&_e!==void 0&&_e.update(He,Me,c||a)}xe&&xe(te,Me),Me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Me}),u=null}let We=new qu;We.setAnimationLoop(Re),this.setAnimationLoop=function(te){xe=te},this.dispose=function(){}}},_x=new ut,nd=new it;nd.set(-1,0,0,0,1,0,0,0,1);function yx(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Mc(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,S,M,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),u(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&l(g,m)):m.isPointsMaterial?o(g,m,S,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===en&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===en&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let S=e.get(m),M=S.envMap,b=S.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(_x.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(nd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function l(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function o(g,m,S,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=M*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,S){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===en&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function u(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let S=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vx(i,e,t,n){let s={},r={};function a(S,M){let b=M.program;n.uniformBlockBinding(S,b,s[S.id])}function l(S,M){let b=s[S.id];b===void 0&&(u(S),b=o(S),s[S.id]=b,S.addEventListener("dispose",g));let v=M.program;n.updateUBOMapping(S,v);let E=e.render.frame;r[S.id]!==E&&(c(S),r[S.id]=E)}function o(S){let M=i.createBuffer(),b=S.__size,v=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,b,v),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(S){let M=s[S.id],b=S.uniforms,v=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,_=b.length;E<_;E++){let y=b[E];if(Array.isArray(y))for(let A=0,T=y.length;A<T;A++)h(y[A],E,A,v);else h(y,E,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,M,b,v){if(d(S,M,b,v)===!0){let E=S.__offset,_=S.value;if(Array.isArray(_)){let y=0;for(let A=0;A<_.length;A++){let T=_[A],C=x(T,!0);f(T,S.__data,y),y+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,S.__data)}}function f(S,M,b){typeof S=="number"||typeof S=="boolean"?M[b]=S:S.isMatrix3?(M[b]=S.elements[0],M[b+1]=S.elements[1],M[b+2]=S.elements[2],M[b+3]=0,M[b+4]=S.elements[3],M[b+5]=S.elements[4],M[b+6]=S.elements[5],M[b+7]=0,M[b+8]=S.elements[6],M[b+9]=S.elements[7],M[b+10]=S.elements[8],M[b+11]=0):ArrayBuffer.isView(S)?M.set(S.subarray(0,M.length-b),b):S.toArray(M,b)}function d(S,M,b,v){let E=S.value,_=M+"_"+b;if(Array.isArray(E)){v[_]===void 0&&(v[_]=[]);let y=v[_],A=!1;for(let T=0;T<E.length;T++)p(E[T],y,T)===!0&&(A=!0);return A}return p(E,v,_)}function p(S,M,b){if(M[b]===void 0)return typeof S=="number"||typeof S=="boolean"?M[b]=S:ArrayBuffer.isView(S)?M[b]=S.slice():M[b]=S.clone(),!0;{let v=M[b];if(typeof S=="number"||typeof S=="boolean"){if(v!==S)return M[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(v.equals(S)===!1)return v.copy(S),!0}}return!1}function u(S){let M=S.uniforms,b=0,v=16;for(let _=0,y=M.length;_<y;_++){let A=Array.isArray(M[_])?M[_]:[M[_]];for(let T=0,C=A.length;T<C;T++){let L=A[T],D=Array.isArray(L.value)?L.value:[L.value],B=Array.isArray(M[_])||Array.isArray(L.value),V=b;for(let Y=0,ae=D.length;Y<ae;Y++){let ee=D[Y],le=x(ee,B),xe=b%v,Re=xe%le.boundary,We=xe+Re;b+=Re,We!==0&&v-We<le.storage&&(b+=v-We),Y===0&&(V=b),b+=le.storage}let K=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new K((b-V)/Float32Array.BYTES_PER_ELEMENT),L.__offset=V}}let E=b%v;return E>0&&(b+=v-E),S.__size=b,S.__cache={},this}function x(S,M){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",S),M===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(S){let M=S.target;M.removeEventListener("dispose",g),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:l,dispose:m}}var Mx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ai=null;function Sx(){return ai===null&&(ai=new gr(Mx,16,16,Li,In),ai.name="DFG_LUT",ai.minFilter=gn,ai.magFilter=gn,ai.wrapS=ei,ai.wrapT=ei,ai.generateMipmaps=!1,ai.needsUpdate=!0),ai}var Qo=class{constructor(e={}){let{canvas:t=fu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=bn}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let x=p,g=new Set([mo,po,fo]),m=new Set([bn,Pn,Hs,ts,co,ho]),S=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},v=null,E=null,_=[],y=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,L=null,D=null,B=null,V=null;this._outputColorSpace=fn;let K=0,Y=0,ae=null,ee=-1,le=null,xe=new Et,Re=new Et,We=null,te=new Ve(0),Me=0,De=t.width,He=t.height,_e=1,P=null,N=null,U=new Et(0,0,De,He),O=new Et(0,0,De,He),q=!1,F=new Ei,X=new Oa,se=!1,pe=!1,me=new ut,Xe=new G,ze=new Et,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function Mt(){return ae===null?_e:1}let H=n;function Ht(R,k){return t.getContext(R,k)}let ft,At,ye,Bt,qe,et,I,w,J,he,oe,ve,be,ie,re,Se,Ne,z,ne,ue,ge,Ae,Ce;try{let R={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),H===null){let k="webgl2";if(H=Ht(k,R),H===null)throw Ht(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(R){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),Ye("WebGLRenderer: "+R.message),R}function Ze(){ft=new D0(H),ft.init(),ge=new mx(H,ft),At=new S0(H,ft,e,ge),ye=new fx(H,ft),At.reversedDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),D=H.createFramebuffer(),B=H.createFramebuffer(),V=H.createFramebuffer(),Bt=new U0(H),qe=new jg,et=new px(H,ft,ye,qe,At,ge,Bt),I=new L0(T),w=new Ff(H),Ae=new v0(H,w),J=new N0(H,w,Bt,Ae),he=new B0(H,J,w,Ae,Bt),z=new z0(H,At,et),re=new b0(qe),oe=new Qg(T,I,ft,At,Ae,re),ve=new yx(T,qe),be=new tx,ie=new ox(ft),Ne=new y0(T,I,ye,he,u,o),Se=new dx(T,he,At),Ce=new vx(H,Bt,At,ye),ne=new M0(H,ft,Bt),ue=new F0(H,ft,Bt),Bt.programs=oe.programs,T.capabilities=At,T.extensions=ft,T.properties=qe,T.renderLists=be,T.shadowMap=Se,T.state=ye,T.info=Bt}x!==bn&&(A=new k0(x,t.width,t.height,l,s,r));let de=new Fc(T,H);this.xr=de,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=ft.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ft.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(R){R===void 0||R===_e||(_e=R,this.setSize(De,He,!1))},this.getSize=function(R){return R.set(De,He)},this.setSize=function(R,k,j=!0){if(de.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}De=R,He=k,t.width=Math.floor(R*_e),t.height=Math.floor(k*_e),j===!0&&(t.style.width=R+"px",t.style.height=k+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(De*_e,He*_e).floor()},this.setDrawingBufferSize=function(R,k,j){De=R,He=k,_e=j,t.width=Math.floor(R*j),t.height=Math.floor(k*j),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,R,k)},this.setEffects=function(R){if(x===bn){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let k=0;k<R.length;k++)if(R[k].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(xe)},this.getViewport=function(R){return R.copy(U)},this.setViewport=function(R,k,j,$){R.isVector4?U.set(R.x,R.y,R.z,R.w):U.set(R,k,j,$),ye.viewport(xe.copy(U).multiplyScalar(Mt()).round())},this.getScissor=function(R){return R.copy(O)},this.setScissor=function(R,k,j,$){R.isVector4?O.set(R.x,R.y,R.z,R.w):O.set(R,k,j,$),ye.scissor(Re.copy(O).multiplyScalar(Mt()).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(R){ye.setScissorTest(q=R)},this.setOpaqueSort=function(R){P=R},this.setTransparentSort=function(R){N=R},this.getClearColor=function(R){return R.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,j=!0){let $=0;if(R){let Q=!1;if(ae!==null){let Ee=ae.texture.format;Q=g.has(Ee)}if(Q){let Ee=ae.texture.type,Fe=m.has(Ee),Te=Ne.getClearColor(),Le=Ne.getClearAlpha(),Ge=Te.r,Ke=Te.g,_t=Te.b;Fe?(S[0]=Ge,S[1]=Ke,S[2]=_t,S[3]=Le,H.clearBufferuiv(H.COLOR,0,S)):(M[0]=Ge,M[1]=Ke,M[2]=_t,M[3]=Le,H.clearBufferiv(H.COLOR,0,M))}else $|=H.COLOR_BUFFER_BIT}k&&($|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&($|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&H.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),L=R},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),A!==null&&A.dispose(),Ne.dispose(),be.dispose(),ie.dispose(),et.dispose(),qe.dispose(),I.dispose(),he.dispose(),J.dispose(),Ae.dispose(),Ce.dispose(),oe.dispose(),de.dispose(),de.removeEventListener("sessionstart",Wc),de.removeEventListener("sessionend",Xc),Ni.stop()};function ot(R){R.preventDefault(),_c("WebGLRenderer: Context Lost."),C=!0}function ke(){_c("WebGLRenderer: Context Restored."),C=!1;let R=Bt.autoReset,k=Se.enabled,j=Se.autoUpdate,$=Se.needsUpdate,Q=Se.type;Ze(),Bt.autoReset=R,Se.enabled=k,Se.autoUpdate=j,Se.needsUpdate=$,Se.type=Q}function Pe(R){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function lt(R){let k=R.target;k.removeEventListener("dispose",lt),Gt(k)}function Gt(R){On(R),qe.remove(R)}function On(R){let k=qe.get(R).programs;k!==void 0&&(k.forEach(function(j){oe.releaseProgram(j)}),(R.isShaderMaterial||R.isNodeMaterial)&&oe.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,j,$,Q,Ee){k===null&&(k=at);let Fe=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Te=dd(R,k,j,$,Q);ye.setMaterial($,Fe);let Le=j.index,Ge=1;if($.wireframe===!0){if(Le=J.getWireframeAttribute(j),Le===void 0)return;Ge=2}let Ke=j.drawRange,_t=j.attributes.position,Oe=Ke.start*Ge,pt=(Ke.start+Ke.count)*Ge;Ee!==null&&(Oe=Math.max(Oe,Ee.start*Ge),pt=Math.min(pt,(Ee.start+Ee.count)*Ge)),Le!==null?(Oe=Math.max(Oe,0),pt=Math.min(pt,Le.count)):_t!=null&&(Oe=Math.max(Oe,0),pt=Math.min(pt,_t.count));let Ot=pt-Oe;if(Ot<0||Ot===1/0)return;Ae.setup(Q,$,Te,j,Le);let It,Rt=ne;if(Le!==null&&(It=w.get(Le),Rt=ue,Rt.setIndex(It)),Q.isMesh)$.wireframe===!0?(ye.setLineWidth($.wireframeLinewidth*Mt()),Rt.setMode(H.LINES)):Rt.setMode(H.TRIANGLES);else if(Q.isLine){let rn=$.linewidth;rn===void 0&&(rn=1),ye.setLineWidth(rn*Mt()),Q.isLineSegments?Rt.setMode(H.LINES):Q.isLineLoop?Rt.setMode(H.LINE_LOOP):Rt.setMode(H.LINE_STRIP)}else Q.isPoints?Rt.setMode(H.POINTS):Q.isSprite&&Rt.setMode(H.TRIANGLES);if(Q.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))Rt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let rn=Q._multiDrawStarts,Ue=Q._multiDrawCounts,dn=Q._multiDrawCount,St=Le?w.get(Le).bytesPerElement:1,Fi=qe.get($).currentProgram.getUniforms();for(let an=0;an<dn;an++)Fi.setValue(H,"_gl_DrawID",an),Rt.render(rn[an]/St,Ue[an])}else if(Q.isInstancedMesh)Rt.renderInstances(Oe,Ot,Q.count);else if(j.isInstancedBufferGeometry){let rn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ue=Math.min(j.instanceCount,rn);Rt.renderInstances(Oe,Ot,Ue)}else Rt.render(Oe,Ot)};function Vc(R,k,j,$){L!==null&&R.isNodeMaterial&&L.setObject($,R),se===!0&&re.setState(R,j,!1),R.transparent===!0&&R.side===kt&&R.forceSinglePass===!1?(R.side=en,R.needsUpdate=!0,Ks(R,k,$),R.side=Pi,R.needsUpdate=!0,Ks(R,k,$),R.side=kt):Ks(R,k,$)}this.compile=function(R,k,j=null){j===null&&(j=R),L!==null&&L.renderStart(R,k,j),E=ie.get(j),E.init(k),y.push(E),j.traverseVisible(function(Q){Q.isLight&&Q.layers.test(k.layers)&&(E.pushLight(Q),Q.castShadow&&E.pushShadow(Q))}),R!==j&&R.traverseVisible(function(Q){Q.isLight&&Q.layers.test(k.layers)&&(E.pushLight(Q),Q.castShadow&&E.pushShadow(Q))}),E.setupLights(),L!==null&&L.updateLights(E.state.lightsArray),pe=this.localClippingEnabled,se=re.init(this.clippingPlanes,pe),se===!0&&re.setGlobalState(this.clippingPlanes,k),L!==null&&Se.render(E.state.shadowsArray,j,k);let $=new Set;return R.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Ee=Q.material;if(Ee)if(Array.isArray(Ee))for(let Fe=0;Fe<Ee.length;Fe++){let Te=Ee[Fe];Vc(Te,j,k,Q),$.add(Te)}else Vc(Ee,j,k,Q),$.add(Ee)}),E=y.pop(),L!==null&&L.renderEnd(),$},this.compileAsync=function(R,k,j=null){let $=this.compile(R,k,j);return new Promise(Q=>{function Ee(){if($.forEach(function(Fe){let Le=qe.get(Fe).currentProgram;(Le===void 0||Le.isReady())&&$.delete(Fe)}),$.size===0){Q(R);return}setTimeout(Ee,10)}ft.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let al=null;function hd(R){al&&al(R)}function Wc(){Ni.stop()}function Xc(){Ni.start()}let Ni=new qu;Ni.setAnimationLoop(hd),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(R){al=R,de.setAnimationLoop(R),R===null?Ni.stop():Ni.start()},de.addEventListener("sessionstart",Wc),de.addEventListener("sessionend",Xc),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(R,k);let j=de.enabled===!0&&de.isPresenting===!0,$=A!==null&&(ae===null||j)&&A.begin(T,ae);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(k),k=de.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,k,ae),E=ie.get(R,y.length),E.init(k),E.state.textureUnits=et.getTextureUnits(),y.push(E),me.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?X.setFromArrayCamera(k):F.setFromProjectionMatrix(me,Nn,k.reversedDepth),pe=this.localClippingEnabled,se=re.init(this.clippingPlanes,pe),v=be.get(R,_.length),v.init(),_.push(v),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Fe=T.xr.getDepthSensingMesh();Fe!==null&&ol(Fe,k,-1/0,T.sortObjects)}ol(R,k,0,T.sortObjects),v.finish(),L!==null&&L.updateLights(E.state.lightsArray),T.sortObjects===!0&&v.sort(P,N),xt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,xt&&Ne.addToRenderList(v,R),this.info.autoReset===!0&&this.info.reset(),se===!0&&re.beginShadows();let Q=E.state.shadowsArray;if(Se.render(Q,R,k),se===!0&&re.endShadows(),($&&A.hasRenderPass())===!1){let Fe=v.opaque,Te=v.transmissive;if(E.setupLights(),k.isArrayCamera){let Le=k.cameras;if(Te.length>0)for(let Ge=0,Ke=Le.length;Ge<Ke;Ge++){let _t=Le[Ge];Yc(Fe,Te,R,_t)}xt&&Ne.render(R);for(let Ge=0,Ke=Le.length;Ge<Ke;Ge++){let _t=Le[Ge];qc(v,R,_t,_t.viewport)}}else Te.length>0&&Yc(Fe,Te,R,k),xt&&Ne.render(R),qc(v,R,k)}ae!==null&&Y===0&&(et.updateMultisampleRenderTarget(ae),et.updateRenderTargetMipmap(ae)),$&&A.end(T),R.isScene===!0&&R.onAfterRender(T,R,k),Ae.resetDefaultState(),ee=-1,le=null,y.pop(),y.length>0?(E=y[y.length-1],et.setTextureUnits(E.state.textureUnits),se===!0&&re.setGlobalState(T.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?v=_[_.length-1]:v=null,L!==null&&L.renderEnd()};function ol(R,k,j,$){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)E.pushLight(R),R.castShadow&&E.pushShadow(R);else if(R.isSprite){let Fe=k.isArrayCamera?X:F;if(!R.frustumCulled||R.intersectsFrustum(Fe)){$&&ze.setFromMatrixPosition(R.matrixWorld).applyMatrix4(me);let Te=he.update(R),Le=R.material;Le.visible&&v.push(R,Te,Le,j,ze.z,null,k)}}else if(R.isMesh||R.isLine||R.isPoints){let Fe=k.isArrayCamera?X:F;if(!R.frustumCulled||R.intersectsFrustum(Fe)){let Te=he.update(R),Le=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ze.copy(R.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),ze.copy(Te.boundingSphere.center)),ze.applyMatrix4(R.matrixWorld).applyMatrix4(me)),Array.isArray(Le)){let Ge=Te.groups;for(let Ke=0,_t=Ge.length;Ke<_t;Ke++){let Oe=Ge[Ke],pt=Le[Oe.materialIndex];pt&&pt.visible&&v.push(R,Te,pt,j,ze.z,Oe,k)}}else Le.visible&&v.push(R,Te,Le,j,ze.z,null,k)}}}let Ee=R.children;for(let Fe=0,Te=Ee.length;Fe<Te;Fe++)ol(Ee[Fe],k,j,$)}function qc(R,k,j,$){let{opaque:Q,transmissive:Ee,transparent:Fe}=R;E.setupLightsView(j),se===!0&&re.setGlobalState(T.clippingPlanes,j),$&&ye.viewport(xe.copy($)),Q.length>0&&Yr(Q,k,j),Ee.length>0&&Yr(Ee,k,j),Fe.length>0&&Yr(Fe,k,j),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Yc(R,k,j,$){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[$.id]===void 0){let Oe=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[$.id]=new yn(1,1,{generateMipmaps:!0,type:Oe?In:bn,minFilter:es,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let Ee=E.state.transmissionRenderTarget[$.id],Fe=$.viewport||xe;Ee.setSize(Fe.z*T.transmissionResolutionScale,Fe.w*T.transmissionResolutionScale);let Te=T.getRenderTarget(),Le=T.getActiveCubeFace(),Ge=T.getActiveMipmapLevel();T.setRenderTarget(Ee),T.getClearColor(te),Me=T.getClearAlpha(),Me<1&&T.setClearColor(16777215,.5),T.clear(),xt&&Ne.render(j);let Ke=T.toneMapping;T.toneMapping=si;let _t=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),E.setupLightsView($),se===!0&&re.setGlobalState(T.clippingPlanes,$),Yr(R,j,$),et.updateMultisampleRenderTarget(Ee),et.updateRenderTargetMipmap(Ee),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let pt=0,Ot=k.length;pt<Ot;pt++){let It=k[pt],{object:Rt,geometry:rn,material:Ue,group:dn}=It;if(Ue.side===kt&&Rt.layers.test($.layers)){let St=Ue.side;Ue.side=en,Ue.needsUpdate=!0,Zc(Rt,j,$,rn,Ue,dn),Ue.side=St,Ue.needsUpdate=!0,Oe=!0}}Oe===!0&&(et.updateMultisampleRenderTarget(Ee),et.updateRenderTargetMipmap(Ee))}T.setRenderTarget(Te,Le,Ge),T.setClearColor(te,Me),_t!==void 0&&($.viewport=_t),T.toneMapping=Ke}function Yr(R,k,j){let $=k.isScene===!0?k.overrideMaterial:null;for(let Q=0,Ee=R.length;Q<Ee;Q++){let Fe=R[Q],{object:Te,geometry:Le,group:Ge}=Fe,Ke=Fe.material;Ke.allowOverride===!0&&$!==null&&(Ke=$),Te.layers.test(j.layers)&&Zc(Te,k,j,Le,Ke,Ge)}}function Zc(R,k,j,$,Q,Ee){L!==null&&Q.isNodeMaterial&&L.setObject(R,Q),R.onBeforeRender(T,k,j,$,Q,Ee),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Q.onBeforeRender(T,k,j,$,R,Ee),Q.transparent===!0&&Q.side===kt&&Q.forceSinglePass===!1?(Q.side=en,Q.needsUpdate=!0,T.renderBufferDirect(j,k,$,Q,R,Ee),Q.side=Pi,Q.needsUpdate=!0,T.renderBufferDirect(j,k,$,Q,R,Ee),Q.side=kt):T.renderBufferDirect(j,k,$,Q,R,Ee),R.onAfterRender(T,k,j,$,Q,Ee)}function Jc(R){let k=0;for(let j of R)j.texture!==null&&k++;return k}function Ks(R,k,j){k.isScene!==!0&&(k=at);let $=qe.get(R),Q=E.state.lights,Ee=E.state.shadowsArray,Fe=Q.state.version,Te=oe.getParameters(R,Q.state,Ee,k,j,E.state.lightProbeGridArray),Le=oe.getProgramCacheKey(Te),Ge=$.programs;$.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?k.environment:null,$.fog=k.fog;let Ke=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;$.envMap=I.get(R.envMap||$.environment,Ke),$.envMapRotation=$.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,Ge===void 0&&(R.addEventListener("dispose",lt),Ge=new Map,$.programs=Ge,$.programVariants=new Map);let _t=Ge.get(Le);if(_t!==void 0){if($.currentProgram===_t&&$.lightsStateVersion===Fe)return Kc(R,Te),_t}else Te.uniforms=oe.getUniforms(R),L!==null&&R.isNodeMaterial&&L.build(R,j,Te),R.onBeforeCompile(Te,T),_t=oe.acquireProgram(Te,Le),Ge.set(Le,_t),$.uniforms=Te.uniforms;let Oe=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Oe.clippingPlanes=re.uniform),Kc(R,Te),$.needsLights=pd(R),$.lightsStateVersion=Fe,$.needsLights&&(Oe.ambientLightColor.value=Q.state.ambient,Oe.sunLights.value=Q.state.sun,Oe.sunLightShadows.value=Q.state.sunShadow,Oe.directionalLights.value=Q.state.directional,Oe.directionalLightShadows.value=Q.state.directionalShadow,Oe.spotLights.value=Q.state.spot,Oe.spotLightShadows.value=Q.state.spotShadow,Oe.rectAreaLights.value=Q.state.rectArea,Oe.ltc_1.value=Q.state.rectAreaLTC1,Oe.ltc_2.value=Q.state.rectAreaLTC2,Oe.pointLights.value=Q.state.point,Oe.pointLightShadows.value=Q.state.pointShadow,Oe.hemisphereLights.value=Q.state.hemi,Oe.sunShadowMatrix.value=Q.state.sunShadowMatrix,Oe.sunShadowCascade.value=Q.state.sunShadowCascade,Oe.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Oe.spotLightMatrix.value=Q.state.spotLightMatrix,Oe.spotLightMap.value=Q.state.spotLightMap,Oe.pointShadowMatrix.value=Q.state.pointShadowMatrix),$.numLightProbeGrids=Jc(E.state.lightProbeGridArray),$.currentProgram=_t,$.uniformsList=null,_t}function ud(R,k,j,$,Q){let Ee=qe.get(R),Fe=Ee.currentProgram.id+","+$+","+Q,Te=Ee.programVariants.get(Fe);return Te===void 0?(Te=Ks(R,k,j),Ee.programVariants.set(Fe,Te)):(Ee.currentProgram=Te,Ee.uniformsList=null,Ee.outputColorSpace=$,Ee.toneMapping=Q),Te}function $c(R){if(R.uniformsList===null){let k=R.currentProgram.getUniforms();R.uniformsList=Vs.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function Kc(R,k){let j=qe.get(R);j.outputColorSpace=k.outputColorSpace,j.batching=k.batching,j.batchingColor=k.batchingColor,j.instancing=k.instancing,j.instancingColor=k.instancingColor,j.instancingMorph=k.instancingMorph,j.skinning=k.skinning,j.morphTargets=k.morphTargets,j.morphNormals=k.morphNormals,j.morphColors=k.morphColors,j.morphTargetsCount=k.morphTargetsCount,j.numClippingPlanes=k.numClippingPlanes,j.numIntersection=k.numClipIntersection,j.vertexAlphas=k.vertexAlphas,j.vertexTangents=k.vertexTangents,j.toneMapping=k.toneMapping}function dd(R,k,j,$,Q){k.isScene!==!0&&(k=at),et.resetTextureUnits();let Ee=k.fog,Fe=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?k.environment:null,Te=ae===null?T.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:yt.workingColorSpace,Le=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Ge=I.get($.envMap||Fe,Le),Ke=$.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,_t=!!j.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Oe=!!j.morphAttributes.position,pt=!!j.morphAttributes.normal,Ot=!!j.morphAttributes.color,It=si;$.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(It=T.toneMapping);let Rt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,rn=Rt!==void 0?Rt.length:0,Ue=qe.get($),dn=E.state.lights;if(se===!0&&(pe===!0||R!==le)){let Lt=R===le&&$.id===ee;re.setState($,R,Lt)}let St=!1,Fi=!1;$.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==dn.state.version||Q.isBatchedMesh&&Ue.batching===!1||!Q.isBatchedMesh&&Ue.batching===!0||Q.isBatchedMesh&&Ue.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ue.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ue.instancing===!1||!Q.isInstancedMesh&&Ue.instancing===!0||Q.isSkinnedMesh&&Ue.skinning===!1||!Q.isSkinnedMesh&&Ue.skinning===!0||Q.isInstancedMesh&&Ue.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ue.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ue.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ue.instancingMorph===!1&&Q.morphTexture!==null||Ue.envMap!==Ge||$.fog===!0&&Ue.fog!==Ee||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==re.numPlanes||Ue.numIntersection!==re.numIntersection)||Ue.vertexAlphas!==Ke||Ue.vertexTangents!==_t||Ue.morphTargets!==Oe||Ue.morphNormals!==pt||Ue.morphColors!==Ot||Ue.morphTargetsCount!==rn||Ue.numLightProbeGrids!==Jc(E.state.lightProbeGridArray)?St=!0:(Ue.outputColorSpace!==Te||Ue.toneMapping!==It)&&(Fi=!0):(St=!0,Ue.__version=$.version);let an=Ue.currentProgram;(St===!0||Fi===!0)&&(an=Fi===!0?ud($,k,Q,Te,It):Ks($,k,Q),L&&$.isNodeMaterial&&L.onUpdateProgram($,an,Ue));let Zr=!1,yi=!1,Ui=!1,vt=an.getUniforms(),Qt=Ue.uniforms;if(ye.useProgram(an.program)&&(Zr=!0,yi=!0,Ui=!0),$.id!==ee&&(ee=$.id,yi=!0),Zr||le!==R){ye.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),vt.setValue(H,"projectionMatrix",R.projectionMatrix),vt.setValue(H,"viewMatrix",R.matrixWorldInverse);let Xt=vt.map.cameraPosition;Xt!==void 0&&Xt.setValue(H,Xe.setFromMatrixPosition(R.matrixWorld)),At.logarithmicDepthBuffer&&vt.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&vt.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),le!==R&&(le=R,yi=!0,Ui=!0)}if(Ue.needsLights&&(dn.state.sunShadowMap.length>0&&vt.setValue(H,"sunShadowMap",dn.state.sunShadowMap,et),dn.state.directionalShadowMap.length>0&&vt.setValue(H,"directionalShadowMap",dn.state.directionalShadowMap,et),dn.state.spotShadowMap.length>0&&vt.setValue(H,"spotShadowMap",dn.state.spotShadowMap,et),dn.state.pointShadowMap.length>0&&vt.setValue(H,"pointShadowMap",dn.state.pointShadowMap,et)),Q.isSkinnedMesh){vt.setOptional(H,Q,"bindMatrix"),vt.setOptional(H,Q,"bindMatrixInverse");let Lt=Q.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),vt.setValue(H,"boneTexture",Lt.boneTexture,et))}Q.isBatchedMesh&&(vt.setOptional(H,Q,"batchingTexture"),vt.setValue(H,"batchingTexture",Q._matricesTexture,et),vt.setOptional(H,Q,"batchingIdTexture"),vt.setValue(H,"batchingIdTexture",Q._indirectTexture,et),vt.setOptional(H,Q,"batchingColorTexture"),Q._colorsTexture!==null&&vt.setValue(H,"batchingColorTexture",Q._colorsTexture,et));let kn=j.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&z.update(Q,j,an),(yi||Ue.receiveShadow!==Q.receiveShadow)&&(Ue.receiveShadow=Q.receiveShadow,vt.setValue(H,"receiveShadow",Q.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&k.environment!==null&&(Qt.envMapIntensity.value=k.environmentIntensity),Qt.dfgLUT!==void 0&&(Qt.dfgLUT.value=Sx()),yi){if(vt.setValue(H,"toneMappingExposure",T.toneMappingExposure),Ue.needsLights&&fd(Qt,Ui),Ee&&$.fog===!0&&ve.refreshFogUniforms(Qt,Ee),ve.refreshMaterialUniforms(Qt,$,_e,He,E.state.transmissionRenderTarget[R.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let Lt=b,Xt=0;for(let Kn of E.state.lightProbeGridArray)Kn.texture!==null&&(Lt.textures[Xt]=Kn.texture,Lt.min[Xt]=Kn.boundingBox.min,Lt.max[Xt]=Kn.boundingBox.max,Lt.resolution[Xt]=Kn.resolution,Lt.intensity[Xt]=Kn.intensity,Xt++);for(let Kn in Lt)Lt[Kn].length=Xt;Qt.probesSH.value=Lt.textures,Qt.probesMin.value=Lt.min,Qt.probesMax.value=Lt.max,Qt.probesResolution.value=Lt.resolution,Qt.probesIntensity.value=Lt.intensity}Vs.upload(H,$c(Ue),Qt,et)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Vs.upload(H,$c(Ue),Qt,et),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&vt.setValue(H,"center",Q.center),vt.setValue(H,"modelViewMatrix",Q.modelViewMatrix),vt.setValue(H,"normalMatrix",Q.normalMatrix),vt.setValue(H,"modelMatrix",Q.matrixWorld),$.uniformsGroups!==void 0){let Lt=$.uniformsGroups;for(let Xt=0,Kn=Lt.length;Xt<Kn;Xt++){let jc=Lt[Xt];Ce.update(jc,an),Ce.bind(jc,an)}}return an}function fd(R,k){R.ambientLightColor.needsUpdate=k,R.sunLights.needsUpdate=k,R.sunLightShadows.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function pd(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(R,k,j){let $=qe.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),qe.get(R.texture).__webglTexture=k,qe.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:j,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){let j=qe.get(R);j.__webglFramebuffer=k,j.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(R,k=0,j=0){ae=R,K=k,Y=j;let $=null,Q=!1,Ee=!1;if(R){let Te=qe.get(R);if(Te.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(H.FRAMEBUFFER,Te.__webglFramebuffer),xe.copy(R.viewport),Re.copy(R.scissor),We=R.scissorTest,ye.viewport(xe),ye.scissor(Re),ye.setScissorTest(We),ee=-1;return}else if(Te.__webglFramebuffer===void 0)et.setupRenderTarget(R);else if(Te.__hasExternalTextures)et.rebindTextures(R,qe.get(R.texture).__webglTexture,qe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ke=R.depthTexture;if(Te.__boundDepthTexture!==Ke){if(Ke!==null&&qe.has(Ke)&&(R.width!==Ke.image.width||R.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(R)}}let Le=R.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Ee=!0);let Ge=qe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ge[k])?$=Ge[k][j]:$=Ge[k],Q=!0):R.samples>0&&et.useMultisampledRTT(R)===!1?$=qe.get(R).__webglMultisampledFramebuffer:Array.isArray(Ge)?$=Ge[j]:$=Ge,xe.copy(R.viewport),Re.copy(R.scissor),We=R.scissorTest}else xe.copy(U).multiplyScalar(_e).round(),Re.copy(O).multiplyScalar(_e).round(),We=q;if(j!==0&&($=D),ye.bindFramebuffer(H.FRAMEBUFFER,$)&&ye.drawBuffers(R,$),ye.viewport(xe),ye.scissor(Re),ye.setScissorTest(We),Q){let Te=qe.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+k,Te.__webglTexture,j)}else if(Ee){let Te=k;for(let Le=0;Le<R.textures.length;Le++){let Ge=qe.get(R.textures[Le]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Le,Ge.__webglTexture,j,Te)}}else if(R!==null&&j!==0){let Te=qe.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Te.__webglTexture,j)}ee=-1};function Qc(R){let k=qe.get(R);return(k.__readFormat!==R.format||k.__readType!==R.type)&&(k.__readFormat=R.format,k.__readType=R.type,k.__formatReadable=At.textureFormatReadable(R.format),k.__typeReadable=At.textureTypeReadable(R.type)),k}this.readRenderTargetPixels=function(R,k,j,$,Q,Ee,Fe,Te=0){if(!(R&&R.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=qe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Fe!==void 0&&(Le=Le[Fe]),Array.isArray(Le)&&(Le=Le[0]),Le){let Ge=ye.getBoundFramebuffer(H.READ_FRAMEBUFFER);ye.bindFramebuffer(H.READ_FRAMEBUFFER,Le);try{let Ke=R.textures[Te],_t=Ke.format,Oe=Ke.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Te);let pt=Qc(Ke);if(pt.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pt.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-$&&j>=0&&j<=R.height-Q&&H.readPixels(k,j,$,Q,ge.convert(_t),ge.convert(Oe),Ee)}finally{ye.bindFramebuffer(H.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(R,k,j,$,Q,Ee,Fe,Te=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=qe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Fe!==void 0&&(Le=Le[Fe]),Array.isArray(Le)&&(Le=Le[0]),Le)if(k>=0&&k<=R.width-$&&j>=0&&j<=R.height-Q){let Ge=ye.getBoundFramebuffer(H.READ_FRAMEBUFFER);ye.bindFramebuffer(H.READ_FRAMEBUFFER,Le);let Ke=R.textures[Te],_t=Ke.format,Oe=Ke.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Te);let pt=Qc(Ke);if(pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ot=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Ot),H.bufferData(H.PIXEL_PACK_BUFFER,Ee.byteLength,H.STREAM_READ),H.readPixels(k,j,$,Q,ge.convert(_t),ge.convert(Oe),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),ye.bindFramebuffer(H.READ_FRAMEBUFFER,Ge);let It=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await mu(H,It,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Ot),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ee),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Ot),H.deleteSync(It),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,j=0){let $=Math.pow(2,-j),Q=Math.floor(R.image.width*$),Ee=Math.floor(R.image.height*$),Fe=k!==null?k.x:0,Te=k!==null?k.y:0;et.setTexture2D(R,0),ye.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,j,0,0,Fe,Te,Q,Ee),ye.unbindTexture()},this.copyTextureToTexture=function(R,k,j=null,$=null,Q=0,Ee=0){let Fe,Te,Le,Ge,Ke,_t,Oe,pt,Ot,It=R.isCompressedTexture?R.mipmaps[Ee]:R.image;if(j!==null)Fe=j.max.x-j.min.x,Te=j.max.y-j.min.y,Le=j.isBox3?j.max.z-j.min.z:1,Ge=j.min.x,Ke=j.min.y,_t=j.isBox3?j.min.z:0;else{let vt=Math.pow(2,-Q);Fe=Math.floor(R.width*vt),Te=Math.floor(R.height*vt),R.isDataArrayTexture?Le=It.depth:R.isData3DTexture?Le=Math.floor(It.depth*vt):Le=1,Ge=0,Ke=0,_t=0}$!==null?(Oe=$.x,pt=$.y,Ot=$.z):(Oe=0,pt=0,Ot=0);let Rt=ge.convert(k.format),rn=ge.convert(k.type),Ue;k.isData3DTexture?(et.setTexture3D(k,0),Ue=H.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(et.setTexture2DArray(k,0),Ue=H.TEXTURE_2D_ARRAY):(et.setTexture2D(k,0),Ue=H.TEXTURE_2D),ye.activeTexture(H.TEXTURE0),ye.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,k.flipY),ye.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ye.pixelStorei(H.UNPACK_ALIGNMENT,k.unpackAlignment);let dn=ye.getParameter(H.UNPACK_ROW_LENGTH),St=ye.getParameter(H.UNPACK_IMAGE_HEIGHT),Fi=ye.getParameter(H.UNPACK_SKIP_PIXELS),an=ye.getParameter(H.UNPACK_SKIP_ROWS),Zr=ye.getParameter(H.UNPACK_SKIP_IMAGES);ye.pixelStorei(H.UNPACK_ROW_LENGTH,It.width),ye.pixelStorei(H.UNPACK_IMAGE_HEIGHT,It.height),ye.pixelStorei(H.UNPACK_SKIP_PIXELS,Ge),ye.pixelStorei(H.UNPACK_SKIP_ROWS,Ke),ye.pixelStorei(H.UNPACK_SKIP_IMAGES,_t);let yi=R.isDataArrayTexture||R.isData3DTexture,Ui=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){let vt=qe.get(R),Qt=qe.get(k),kn=qe.get(vt.__renderTarget),Lt=qe.get(Qt.__renderTarget);ye.bindFramebuffer(H.READ_FRAMEBUFFER,kn.__webglFramebuffer),ye.bindFramebuffer(H.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Xt=0;Xt<Le;Xt++)yi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qe.get(R).__webglTexture,Q,_t+Xt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qe.get(k).__webglTexture,Ee,Ot+Xt)),H.blitFramebuffer(Ge,Ke,Ge+Fe,Ke+Te,Oe,pt,Oe+Fe,pt+Te,H.DEPTH_BUFFER_BIT,H.NEAREST);ye.bindFramebuffer(H.READ_FRAMEBUFFER,null),ye.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Q!==0||R.isRenderTargetTexture||qe.has(R)){let vt=qe.get(R),Qt=qe.get(k);ye.bindFramebuffer(H.READ_FRAMEBUFFER,B),ye.bindFramebuffer(H.DRAW_FRAMEBUFFER,V);for(let kn=0;kn<Le;kn++)yi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,vt.__webglTexture,Q,_t+kn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,vt.__webglTexture,Q),Ui?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Qt.__webglTexture,Ee,Ot+kn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Qt.__webglTexture,Ee),Q!==0?H.blitFramebuffer(Ge,Ke,Ge+Fe,Ke+Te,Oe,pt,Oe+Fe,pt+Te,H.COLOR_BUFFER_BIT,H.NEAREST):Ui?H.copyTexSubImage3D(Ue,Ee,Oe,pt,Ot+kn,Ge,Ke,Fe,Te):H.copyTexSubImage2D(Ue,Ee,Oe,pt,Ge,Ke,Fe,Te);ye.bindFramebuffer(H.READ_FRAMEBUFFER,null),ye.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ui?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(Ue,Ee,Oe,pt,Ot,Fe,Te,Le,Rt,rn,It.data):k.isCompressedArrayTexture?H.compressedTexSubImage3D(Ue,Ee,Oe,pt,Ot,It.width,It.height,Le,Rt,It.data):H.texSubImage3D(Ue,Ee,Oe,pt,Ot,Fe,Te,Le,Rt,rn,It):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ee,Oe,pt,Fe,Te,Rt,rn,It.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ee,Oe,pt,It.width,It.height,Rt,It.data):H.texSubImage2D(H.TEXTURE_2D,Ee,Oe,pt,Fe,Te,Rt,rn,It);ye.pixelStorei(H.UNPACK_ROW_LENGTH,dn),ye.pixelStorei(H.UNPACK_IMAGE_HEIGHT,St),ye.pixelStorei(H.UNPACK_SKIP_PIXELS,Fi),ye.pixelStorei(H.UNPACK_SKIP_ROWS,an),ye.pixelStorei(H.UNPACK_SKIP_IMAGES,Zr),Ee===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&H.generateMipmap(Ue),ye.unbindTexture()},this.initRenderTarget=function(R){qe.get(R).__webglFramebuffer===void 0&&et.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?et.setTextureCube(R,0):R.isData3DTexture?et.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?et.setTexture2DArray(R,0):et.setTexture2D(R,0),ye.unbindTexture()},this.resetState=function(){K=0,Y=0,ae=null,ye.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var qr=new G;function zn(i,e,t,n,s,r){let a=2*Math.PI*s/4,l=Math.max(r-2*s,0),o=Math.PI/4;qr.copy(e),qr[n]=0,qr.normalize();let c=.5*a/(a+l),h=1-qr.angleTo(i)/o;return Math.sign(qr[t])===1?h*c:l/(a+l)+c+c*(1-h)}var En=class i extends cn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let o=new G,c=new G,h=new G(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,u=f.length/6,x=new G,g=.5/a;for(let m=0,S=0;m<f.length;m+=3,S+=2)switch(o.fromArray(f,m),c.copy(o),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[m+0]=h.x*Math.sign(o.x)+c.x*r,f[m+1]=h.y*Math.sign(o.y)+c.y*r,f[m+2]=h.z*Math.sign(o.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/u)){case 0:x.set(1,0,0),p[S+0]=zn(x,c,"z","y",r,n),p[S+1]=1-zn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),p[S+0]=1-zn(x,c,"z","y",r,n),p[S+1]=1-zn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),p[S+0]=1-zn(x,c,"x","z",r,e),p[S+1]=zn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),p[S+0]=1-zn(x,c,"x","z",r,e),p[S+1]=1-zn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),p[S+0]=1-zn(x,c,"x","y",r,e),p[S+1]=1-zn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),p[S+0]=zn(x,c,"x","y",r,e),p[S+1]=1-zn(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Ys(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,o=new Ct;o.morphTargetsRelative=l;let c=0;for(let h=0;h<i.length;++h){let f=i[h],d=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[u].length!==i[0].morphAttributes[u].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+u+'" morph attribute.'),null;a[u]===void 0&&(a[u]=[]),a[u].push(f.morphAttributes[u]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let u;if(t)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,u,h),c+=u}}if(t){let h=0,f=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let u=0;u<p.count;++u)f.push(p.getX(u)+h);h+=i[d].attributes.position.count}o.setIndex(f)}for(let h in r){let f=sd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;o.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[h]=[];for(let d=0;d<f;++d){let p=[];for(let x=0;x<a[h].length;++x)p.push(a[h][x][d]);let u=sd(p);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;o.morphAttributes[h].push(u)}}}return o}function sd(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?tn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),l=new mn(a,t,n),o=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=o/t;for(let d=0,p=h.count;d<p;d++)for(let u=0;u<t;u++){let x=h.getComponent(d,u);l.setComponent(d+f,u,x)}}else a.set(h.array,o);o+=h.count*t}return s!==void 0&&(l.gpuType=s),l}var bx=new Float64Array(1),Zy=new Int32Array(bx.buffer);var Z=(i,e,t)=>new G(i,e,t),we=Math.PI,dt=we*2,nt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),is=i=>(i=nt(i),i*i*i*(i*(i*6-15)+10)),wt=(i,e,t)=>i+(e-i)*t,tl=7,Ft=()=>(tl=tl*16807%2147483647,(tl-1)/2147483646),mt=(i,e)=>i+(e-i)*Ft(),ce=i=>{let e=Math.sin(i*127.1+3.7)*43758.5453;return e-Math.floor(e)};function rt(i,e=0){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),l=r*r*(3-2*r),o=(c,h)=>ce(c+h*57.3);return wt(wt(o(t,n),o(t+1,n),a),wt(o(t,n+1),o(t+1,n+1),a),l)}var sn=(i,e)=>rt(i,e)*.53+rt(i*2.1+9,e*2.1)*.27+rt(i*4.3,e*4.3+5)*.14+rt(i*9,e*9)*.06,Di=i=>rt(i.x*1+i.z*.7+11,i.y+i.z*.6+5)+rt(i.z*1.1-i.x*.4+31,i.y*.9+17)-1,Bn={uSaat:{value:0},uTaps:{value:new fe(10,20)},uKopf:{value:[Z(0,0,0),Z(0,0,0),Z(0,0,0)]},uKopfF:{value:["#4F7A2C","#B5764F","#A8503F"].map(i=>new Ve(i))},uStrom:{value:1},uHimmel:{value:1},uBirne:{value:Z(-3,6,7)}},Ex=`uniform float uSaat,uStrom,uHimmel,uStaub,uDraussen; uniform vec2 uTaps; uniform vec3 uKopf[3],uKopfF[3],uBirne,uDurch;
float rh(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float rn(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(rh(i),rh(i+vec3(1,0,0)),f.x),mix(rh(i+vec3(0,1,0)),rh(i+vec3(1,1,0)),f.x),f.y),mix(mix(rh(i+vec3(0,0,1)),rh(i+vec3(1,0,1)),f.x),mix(rh(i+vec3(0,1,1)),rh(i+vec3(1,1,1)),f.x),f.y),f.z); }
`,Tx=`#include <shadowmap_pars_fragment>
#ifdef USE_SHADOWMAP
float weichSchatten(sampler2D m,vec2 g,float st,float bias,float rad,vec4 c){ c.xyz/=c.w; c.z+=bias; if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z>1.) return 1.; float zr=80./(20.-c.z*16.),a0=fract(52.9829189*fract(dot(gl_FragCoord.xy+5.588238*uSaat,vec2(.06711056,.00583715))))*6.283,zb=0.,n=0.; for(int i=0;i<16;i++){ if(float(i)>=uTaps.x) break; float r=sqrt((float(i)+.5)/uTaps.x),a=a0+float(i)*2.39996; float d=texture2D(m,c.xy+vec2(cos(a),sin(a))*r*.016).r; if(d<c.z){ zb+=80./(20.-d*16.); n+=1.; } } if(n<.5) return 1.; zb/=n; float w=clamp(.42*(zr-zb)/zb/(1.25*zr),.0009,.022),s=0.; for(int i=0;i<24;i++){ if(float(i)>=uTaps.y) break; float r=sqrt((float(i)+.5)/uTaps.y),a=a0+float(i)*2.39996; s+=step(c.z-w*.06,texture2D(m,c.xy+vec2(cos(a),sin(a))*r*w).r); } return mix(1.,s/uTaps.y,st); }
#define getShadow weichSchatten
#endif`;function wx(i,{durch:e=null,staub:t=0,draussen:n=0}={}){if(!i.isMeshStandardMaterial||i.userData.raum)return i;i.userData.raum=!0;let s=i.onBeforeCompile,r=i.customProgramCacheKey===qn.prototype.customProgramCacheKey?"":i.customProgramCacheKey(),a={uDurch:{value:new Ve(e||"#000")},uStaub:{value:t},uDraussen:{value:n}};return i.onBeforeCompile=(l,o)=>{s.call(i,l,o),Object.assign(l.uniforms,Bn,a),l.fragmentShader=Ex+l.fragmentShader.replace("#include <shadowmap_pars_fragment>",Tx).replace("#include <lights_physical_fragment>",`vec3 nW=normalize((vec4(normal,0.)*viewMatrix).xyz),pW=cameraPosition+(vec4(-vViewPosition,0.)*viewMatrix).xyz;
      if(uStaub>0.){ float st=uStaub*smoothstep(.45,.95,nW.y)*(.25+.75*rn(pW*vec3(3.,3.,5.)))*(.8+.4*rn(pW*31.)); if(pW.z>.5) for(int i=0;i<3;i++) st*=1.-.9*exp(-(pW.x-uKopf[i].x)*(pW.x-uKopf[i].x)/.64); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.33,.29),st); roughnessFactor=mix(roughnessFactor,1.,st); }
      #include <lights_physical_fragment>`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      { vec3 gi=vec3(0.),vW=normalize(cameraPosition-pW),wL=normalize(vec3(6.8,7.2,-3.6)-pW),kL=normalize(uBirne-pW); float drin=smoothstep(-1.4,-.9,pW.z);
        gi+=vec3(.95,.46,.17)*uStrom*smoothstep(-.02,.05,pW.y)*exp(-max(0.,pW.y)/.62)*drin*(.5-.5*nW.y)*.62;
        for(int i=0;i<3;i++){ vec3 q=uKopf[i]-pW; float d=length(q); gi+=uKopfF[i]*uStrom*max(0.,dot(nW,q/d)*.75+.25)*smoothstep(.66,.84,d)*.42/(d*d)*drin; }
        gi+=vec3(.16,.27,.46)*uHimmel*.34*max(0.,dot(nW,vec3(.72,.42,-.55))*.7+.3)*drin;
        if(uDraussen>0.) gi+=uDraussen*(vec3(.55,.68,.85)*(.55+.45*nW.y)*.75+vec3(1.3,1.12,.85)*max(0.,dot(nW,normalize(vec3(.55,.7,.6))))*1.15);
        if(uDurch.r+uDurch.g>0.){ float s=pow(max(0.,dot(vW,-normalize(wL+nW*.4))),2.)*1.1+pow(1.-abs(dot(nW,vW)),2.5)*(.35+.65*max(0.,.3-dot(wL,vW))); gi+=uDurch*(vec3(.62,.82,1.)*uHimmel*s*.7*(1.-uDraussen)+vec3(1.,.7,.42)*uStrom*(max(0.,(dot(nW,kL)+.5)/1.5)-max(0.,dot(nW,kL)))*.4+vec3(1.,.9,.7)*uDraussen*pow(1.-abs(dot(nW,vW)),2.)*1.3); }
        if(pW.z>1.&&pW.y<-.02) reflectedLight.directDiffuse*=1.-.9*smoothstep(.15,.6,nW.x); // die Tuer steht sich selbst im Fensterlicht
        reflectedLight.indirectDiffuse+=gi*diffuseColor.rgb*(1.-metalnessFactor); }`)},i.customProgramCacheKey=()=>"raum"+r,i}function Ax(){let i=new Vi,e=(t,n,s,r,a,l,o)=>{let c=new Wt(new qt(s,r),new Yn({color:new Ve(t).multiplyScalar(n),side:kt}));c.position.set(a,l,o),c.lookAt(0,0,0),i.add(c)};return i.add(new Wt(new je(20,24,16),new Yn({color:"#17120F",side:en}))),e("#FFC98C",26,1.8,1.8,-4.5,5,5),e("#A9CDEB",11,3.4,1.8,6,4.5,-5),e("#B4652C",.9,5,9,-8,1,2),e("#B4652C",.7,5,9,8,1,2),e("#8A5A33",.8,12,5,0,-5,1),i}var Pt=class{constructor(e=0,t=170,n=15){this.x=this.z=e,this.v=0,this.k=t,this.d=n}schritt(e){this.v+=((this.z-this.x)*this.k-this.v*this.d)*e,this.x+=this.v*e}};function Kt(i,e,t){let n=document.createElement("canvas");return n.width=i,n.height=e,t&&t(n.getContext("2d"),i,e),n}function gt(i,e=!0,t=1,n=1){let s=new yr(i);return e&&(s.colorSpace=fn),s.wrapS=s.wrapT=Es,s.repeat.set(t,n),s.anisotropy=8,s}var Ln=(i,e,t)=>Kt(i,e,n=>{let s=n.createImageData(i,e);for(let r=0,a=0;r<e;r++)for(let l=0;l<i;l++,a+=4){let o=t(l/i,r/e,l,r);typeof o=="number"?s.data[a]=s.data[a+1]=s.data[a+2]=o*255:(s.data[a]=o[0],s.data[a+1]=o[1],s.data[a+2]=o[2]),s.data[a+3]=255}n.putImageData(s,0,0)}),un=i=>[parseInt(i.slice(1,3),16),parseInt(i.slice(3,5),16),parseInt(i.slice(5,7),16)],ss=(i,e,t)=>[wt(i[0],e[0],t),wt(i[1],e[1],t),wt(i[2],e[2],t)];function Rx(i,e=14){let n=896/e,s=n*.82,r=Math.round(896/s),a=Kt(896,896),l=Kt(896,896),o=a.getContext("2d"),c=l.getContext("2d"),h=un(i);o.fillStyle="#141414",o.fillRect(0,0,896,896),c.fillStyle=`rgb(${h.map(f=>f*.28)})`,c.fillRect(0,0,896,896);for(let f=-1;f<=r;f++)for(let d=0;d<e;d++)for(let p of[-1,1]){let u=(d+.5)*n+(ce(d+f*31)-.5)*n*.07,x=(f+.5)*896/r,g=.84+ce(d*7+f*13+p)*.24;for(let m of[o,c]){m.save(),m.translate(u+p*n*.235,x),m.rotate(p*.42+(ce(d+f*9)-.5)*.06);let S=s*.98,M=n*.255,b=m.createRadialGradient(-M*.2,0,0,0,0,S*.78);m===o?(b.addColorStop(0,"#fff"),b.addColorStop(.55,"#b8b8b8"),b.addColorStop(1,"#3a3a3a")):(b.addColorStop(0,`rgb(${h.map(v=>Math.min(255,v*g*1.08))})`),b.addColorStop(1,`rgb(${h.map(v=>v*g*.62)})`)),m.fillStyle=b,m.beginPath(),m.ellipse(0,0,M,S*.72,0,0,dt),m.fill(),m.lineWidth=1.3;for(let v=0;v<5;v++)m.strokeStyle=m===o?`rgba(0,0,0,${.12+ce(v+d)*.16})`:`rgba(${v%2?"255,255,255":"0,0,0"},.09)`,m.beginPath(),m.moveTo(-M*.9,-S*.5+v*S*.24),m.quadraticCurveTo(0,-S*.42+v*S*.24,M*.9,-S*.66+v*S*.26),m.stroke();m.restore()}}return[l,a]}var Cx=()=>Kt(1024,1024,(i,e)=>{i.fillStyle="#C9803A",i.fillRect(0,0,e,e);let t=(s,r,a,l)=>{for(let o of[-e,0,e])for(let c of[-e,0,e]){i.save(),i.translate(s+o,r+c),i.rotate(l);let h=[["#6B3A1E",1.16],["#E9D9B4",1],["#B4532A",.66]];for(let[f,d]of h){i.fillStyle=f;for(let p=0;p<8;p++)i.rotate(dt/8),i.beginPath(),i.ellipse(0,-a*.56*d,a*.27*d,a*.47*d,0,0,dt),i.fill()}i.fillStyle="#D9A441",i.beginPath(),i.arc(0,0,a*.25,0,dt),i.fill(),i.restore()}};t(210,230,190,.1),t(720,160,150,.5),t(520,560,205,.3),t(910,640,165,.9),t(150,760,160,.2),t(660,930,130,.7);let n=i.getImageData(0,0,e,e);for(let s=0;s<n.data.length;s+=4){let r=s/4,a=r%e,l=r/e|0,o=(ce(r%7919)-.5)*14+((a+l)%4<2?4:-4)+(sn(a/160,l/160)-.5)*26;for(let c=0;c<3;c++)n.data[s+c]=(wt(n.data[s+c],168,.2)+o)*.86}i.putImageData(n,0,0)}),Px=()=>Kt(512,512,(i,e)=>{i.fillStyle="#E6E1D3",i.fillRect(0,0,e,e);for(let t=0;t<4;t++){let n=t*128+30;i.fillStyle="rgba(38,74,120,.55)",i.fillRect(n,0,34,e),i.fillRect(0,n,e,34),i.fillStyle="rgba(178,52,44,.75)",i.fillRect(n+52,0,7,e),i.fillRect(0,n+52,e,7)}i.globalAlpha=.13;for(let t=0;t<e;t+=3)i.fillStyle=t%2?"#fff":"#000",i.fillRect(t,0,1,e),i.fillRect(0,t,e,1)}),Ix=(i,e,t=1)=>{let n=un(i),s=un(e);return Ln(1024,256,(r,a)=>{let l=r*4,o=a*5*t,c=sn(l*.5,o*1.7)*4+o,h=.5+.5*Math.sin(c*8);return h=h*.4+rt(l*2,o*11)*.35+rt(l*24,o*5)*.25,ss(s,n,h)})};function Lx(i,e,t){let n=un("#7C9486"),s=un("#D8CDB0"),r=un("#8A6238"),a=[];return[Ln(i,e,(o,c,h,f)=>{let d=o*i/130,p=c*e/130,u=9;for(let[M,b,v,E]of t)u=Math.min(u,Math.max(Math.abs(o-(M+v)/2)-(v-M)/2,(Math.abs(c-(b+E)/2)-(E-b)/2)*e/i)**2*900);let x=sn(d*1.3,p*1.3)+.1*Math.exp(-u*5)+.16*nt((c-.82)*5)+.1*nt((.05-c)*20),g=(rt(d*9,p*.6)-.5)*9,m=1-.34*sn(d*.6+40,p*.6)*nt(c*1.5),S=x>.69?ss(r,un("#5B3C1E"),rt(d*1,p*14)):x>.655?s:n;return a.push(x>.69?.3:x>.655?.45:.62+(rt(d*9,p*.6)-.5)*.06),S.map(M=>(M+g)*m)}),Ln(i,e,(o,c,h,f)=>a[f*i+h])]}function Dx(){let t=new Float32Array(1048576);return[Ln(1024,1024,(s,r,a,l)=>{let o=Math.floor(r*12),c=r*12-o,h=s*6+o%2*.5,f=Math.floor(h),d=h-f,p=sn(s*22,r*22),u=Math.min(d*2.6,(1-d)*2.6,c*1.15,(1-c)*1.15)-.07-(p-.5)*.12,x=nt(u*9);t[l*1024+a]=x*.7+p*.3;let g=ss(un("#8E4B36"),un("#6A3527"),ce(f%6+o*17)),m=un("#C9C3B4"),M=sn(s*7+3,r*7)+(ce(f%6+o*31)-.5)*.16>.62?g:ss(m,un("#A59F90"),sn(s*13,r*13));return M=ss(un("#7F7A70"),M,.6+.4*x),M=ss(un("#94897B"),M,.34),M.map(b=>b*(.72+p*.42)*(1-.35*nt(r*1.6-.8)))}),Ln(1024,1024,(s,r,a,l)=>t[l*1024+a])]}function Zs(i,e){return Kt(i,e,t=>{let n=Ln(i,e,(s,r,a)=>{let l=sn(s*i/90,r*e/90),o=Math.sin(a*.62)*3.5,c=(ce((a*13+r*e*7)%9973)-.5)*12,h=Math.exp(-(((s-.31)*i+(r-.5)*90)**2)/40)*-26+Math.exp(-(((s-.31)*i+(r-.5)*90-11)**2)/50)*15,f=Math.exp(-Math.min(s*i,(1-s)*i,r*e,(1-r)*e)/22)*-30*sn(s*40,r*14),d=nt(sn(s*5+3,r*2.5+8)-.6)*-120,p=o*1.7+c+h+f+d;return[168+(l-.5)*46+p,128+(l-.5)*40+p,84+(l-.5)*30+p*.9]});t.drawImage(n,0,0)})}var W=(i,e,t=0,n=0,s=0)=>{let r=new Wt(i,e);return r.position.set(t,n,s),r.castShadow=r.receiveShadow=!0,r};function $e(i,e){let t=i.attributes.position,n=Z(0,0,0);for(let s=0;s<t.count;s++)n.fromBufferAttribute(t,s),e(n,s),t.setXYZ(s,n.x,n.y,n.z);return i.computeVertexNormals(),i}function ad(i,e){let t=i.attributes.normal,n=t.count/e;for(let s=0;s<n;s++){let r=s*e,a=r+e-1,l=Z(t.getX(r)+t.getX(a),t.getY(r)+t.getY(a),t.getZ(r)+t.getZ(a)).normalize();t.setXYZ(r,l.x,l.y,l.z),t.setXYZ(a,l.x,l.y,l.z)}return i}var Tt=(i,e,t=24,n=7)=>new Ji(new Wi(i),t,e,n);function $t(i,e,{laenge:t=.05,schalen:n=10,dichte:s=34,haengen:r=.2,spitze:a=1.15,dick:l=.5,wirr:o=.25,grund:c=!0}={}){let h=new Be,f=new Ve(e);c&&h.add(W(i,new Nt({color:f.clone().multiplyScalar(.6),roughness:1})));let d=new Nt({color:f,roughness:1});d.onBeforeCompile=x=>{Object.assign(x.uniforms,{uL:{value:t},uN:{value:n},uD:{value:s},uH:{value:r},uS:{value:a},uB:{value:l},uW:{value:o}}),x.vertexShader=`uniform float uL,uN,uH,uW; varying float vS; varying vec3 vP;
`+x.vertexShader.replace("#include <begin_vertex>","float s0=(float(gl_InstanceID)+1.)/uN; vS=s0; vP=position; vec3 kaemm=vec3(sin(position.y*9.+position.x*5.),-.7+sin(position.z*7.),cos(position.x*8.+position.z*6.))*uW; vec3 transformed=position+(normal+kaemm*s0+vec3(0.,-uH*s0*s0,0.))*uL*s0;"),x.fragmentShader=`uniform float uD,uS,uB; varying float vS; varying vec3 vP; float hz(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
`+x.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec3 q=vP*uD; q+=.35*sin(q.yzx*1.7); vec3 ze=floor(q); float hh=hz(ze),hg=hz(floor(vP*uD*.11)+7.); vec3 mi=fract(q)-.5-(vec3(hz(ze+3.),hz(ze+5.),hz(ze+9.))-.5)*.5; float ho=.4+.6*hh; if(vS>ho||length(mi)>uB*(1.-.8*vS/ho)+.04) discard; diffuseColor.rgb*=mix(.6,uS,vS)*(.86+.24*hh)*(.93+.14*hg);`)},d.userData.r={durch:f.clone().multiplyScalar(1.15)},d.customProgramCacheKey=()=>"fell2";let p=new mi(i,d,n),u=new ut;for(let x=0;x<n;x++)p.setMatrixAt(x,u);return p.receiveShadow=!0,p.frustumCulled=!1,h.add(p),h}var Tn=null;function rs(){if(Tn)return Tn;let i=l=>new st(l),e=kt,t=Ln(256,256,(l,o,c,h)=>.5+.28*Math.sin(c*we/4)*Math.sin(h*we/4+(c>>3&1)*we)+(ce(c+h*256)-.5)*.3),n=(l,o,c,h)=>{let[f,d]=Rx(l,h);return i({map:gt(f,!0,o,c),bumpMap:gt(d,!1,o,c),bumpScale:4.5,roughness:.95,sheen:.5,sheenRoughness:.6,sheenColor:new Ve(l),side:e})},s=(l,o,c=1,h=1,f=.7)=>{let d=Ix(l,o);return i({map:gt(d,!0,c,h),bumpMap:gt(d,!1,c,h),bumpScale:1.2,roughness:f})},r=Ln(512,512,(l,o)=>{let c=1-Math.abs(sn(l*9,o*9)*2-1),h=1-Math.abs(sn(l*21+4,o*21)*2-1);return nt(c*c*c*.75+h*h*.3)}),a=(l,o)=>(l.userData.r=o,l);return Tn={wolle:n,hz:s,gewebe:t,laken:i({map:gt(Cx(),!0,1,1),bumpMap:gt(t,!1,22,22),bumpScale:.5,roughness:.95,side:e,emissive:"#7A4A22",emissiveIntensity:.02}),tuch:i({map:gt(Px(),!0,5,3),bumpMap:gt(t,!1,24,16),bumpScale:1.2,roughness:.95,side:e}),beutel:i({color:"#0B0C0E",roughness:.4,bumpMap:gt(r,!1,1.1,.8),bumpScale:3.2,clearcoat:.3,clearcoatRoughness:.4,side:e}),filz:l=>i({color:l,roughness:1,bumpMap:gt(t,!1,9,9),bumpScale:.4,sheen:.4,sheenColor:new Ve(l),side:e}),ball:i({color:"#EDE8DA",roughness:.42,clearcoat:.15}),stift:i({color:"#14110F",roughness:.55}),strumpf:(()=>{let o=new Float32Array(1048576),c=Ln(1024,1024,(h,f,d,p)=>{let u=wt(sn(h*9,f*9),sn((h-1)*9,f*9),is((h-.75)*4)),x=.5+.5*Math.sin(d*we/4+(p>>3)*we),g=.5+.5*Math.cos(p*we/4),m=.35+.65*x*g,S=Math.abs(h-.335-.004*Math.sin(f*40)),M=S<.009&&f>.36&&f<.74?1:0,b=M?.35+.65*(p%11<3?1:0):1;o[p*1024+d]=m*.8*b;let v=ss(un("#A9674A"),un("#D09A78"),nt(u*1.5-.2));return(M?un("#E2C4AC"):v).map(_=>_*(.74+.3*m)*(M&&b<.5?1.08:1))});return i({map:gt(c,!0,1,1),bumpMap:gt(Ln(1024,1024,(h,f,d,p)=>o[p*1024+d]),!1),bumpScale:1.6,roughness:.78,sheen:.8,sheenRoughness:.5,sheenColor:new Ve("#D9A98C")})})(),garn:l=>i({color:l,roughness:1,bumpMap:gt(Ln(64,64,(o,c)=>.5+.5*Math.sin((o*2+c*3)*dt)),!1,26,1),bumpScale:1.1}),draht:i({color:"#8C5A3A",metalness:1,roughness:.38}),blech:i({color:"#A9A79F",metalness:1,roughness:.36}),messing:i({color:"#A8813F",metalness:1,roughness:.46}),leiste:s("#C39A62","#8A6334",1.4,.5),brett:s("#A97F4C","#6B4824",1.6,.8,.62),loeffel:s("#D2AE79","#A67E4C",.5,1),papier:i({color:"#EFEADF",roughness:.9,side:e,sheen:.2}),rost:i({color:"#5A3D2C",roughness:.8,metalness:.4})},a(Tn.laken,{durch:"#A8602C"}),a(Tn.tuch,{durch:"#77777C"}),a(Tn.strumpf,{durch:"#D07A55"}),a(Tn.ball,{durch:"#C9BFA2"}),a(Tn.papier,{durch:"#CFC8B4"}),a(Tn.brett,{staub:.55}),a(Tn.leiste,{staub:.75}),a(Tn.messing,{staub:.4}),a(Tn.blech,{staub:.35}),a(Tn.rost,{staub:.8}),Tn}var nn="'Permanent Marker', 'Comic Sans MS', cursive",zc=class{constructor(e,t){let n=rs();this.key=e,this.x0=t,this.wurzel=new Be;let s=(c,h,f)=>new Pt(c,h,f);this.p={y:s(-2.7,150,13),x:s(0,90,13),z:s(0,90,13),neig:s(0,130,11),dreh:s(0,150,15),nick:s(0,170,14),roll:s(0,140,12),maul:s(.02,520,27),braue:s(0,300,21),braueH:s(0,300,21),quetsch:s(0,260,13),lx:s(-.6,130,12),ly:s(.06,130,12),lz:s(.46,130,12),rx:s(.6,130,12),ry:s(.06,130,12),rz:s(.46,130,12),haar:s(0,70,5),lose:s(0,230,9),kh:s(0,105,11.5),kw:s(0,190,6.5),px:s(0,120,3.4),py:s(-1,120,3.4)},this.leib=new Be,this.wurzel.add(this.leib),this.kopf=new Be,this.kopf.position.set(0,.6,0),this.leib.add(this.kopf),this.schale=new Be,this.schale.position.y=.5,this.kopf.add(this.schale),this.brauen=[],this.wackel=[],this.matten=[],this.lose=[],this.vy=this.vh=0,this[e](n),this.kelle=new Be,this.kelle.add(W($e(new tt(.034,.03,1.02,14,10),c=>{c.x+=Math.sin(c.y*2.4)*.012}),n.loeffel,0,.3,0)),this.kelleC=Kt(512,512),this.kelleT=gt(this.kelleC);let r=new Nt({color:"#C9BC9C",roughness:1}),a=new st({map:this.kelleT,roughness:.93}),l=$e(new tt(.37,.365,.045,72,1),()=>{}),o=W(l,[r,a,a],0,1.06,.045);o.rotation.set(we/2,we/2,0),this.kelle.add(o);{let c=W(new qt(.13,.5),new Nt({color:"#B9B4A4",roughness:.6}),0,.7,.036);this.kelle.add(c)}this.kelle.visible=!1,this.arme[1].hand.add(this.kelle),this.kelle.position.set(.02,.04,.1),this.kelleR=(ce(t+2)-.5)*.16}zeigeNote(e){let t=this.kelleC.getContext("2d");t.fillStyle="#E9E2CE",t.fillRect(0,0,512,512);for(let n=0;n<1500;n++)t.fillStyle=`rgba(90,70,40,${ce(n)*.07})`,t.fillRect(ce(n*3.1)*512,ce(n*7.7)*512,2,2);t.strokeStyle="#5B7A62",t.lineWidth=13,t.beginPath(),t.arc(256,256,226,0,dt),t.stroke(),t.lineWidth=3,t.beginPath(),t.arc(256,256,208,0,dt),t.stroke();{let n=t.createRadialGradient(256,256,120,256,256,260);n.addColorStop(0,"rgba(110,80,40,0)"),n.addColorStop(1,"rgba(110,80,40,.34)"),t.fillStyle=n,t.fillRect(0,0,512,512)}t.strokeStyle="rgba(120,82,40,.34)",t.lineWidth=11,t.beginPath(),t.arc(300,330,150,.4,5.3),t.stroke(),as(t,512,512,7,this.x0+5),t.fillStyle="#070504",t.font=`400 390px ${nn}`,t.textAlign="center",t.textBaseline="middle",t.save(),t.translate(250,270),t.rotate(-.07+ce(e+this.x0)*.12),t.fillText(String(e),0,0),t.restore(),this.kelleT.needsUpdate=!0,this.kelle.visible=!0,this.p.kh.x=-2,this.p.kh.v=3,this.p.kh.z=0}maul(e,t,n,s,r,a){let l=rs(),o=.62,c=97,h=(m,S)=>{let M=new je(o,c-1,56,0,dt,m,S),b=M.attributes.uv;for(let v=0;v<b.count;v++)b.setXY(v,b.getX(v)*s[0],(1-(m+(1-b.getY(v))*S)/we)*s[1]);return ad($e(M,e),c)},f=Math.cos(t)*o,d=l.filz("#8E2B2A"),p=m=>{let S=o*Math.sin(t)*.97,M=new Zi(0,S,72,12);return M.rotateX(-we/2),M.translate(0,f,0),$e(M,e),$e(M,b=>{let v=nt((1-(b.x/S)**2)*(1-nt(Math.abs(b.z)/S)**2));b.y+=m*Math.sqrt(v)*is((b.z-r)/.5)})},u=(m,S)=>{S.add(W(m,n)),a&&S.add(a(m))};u(h(0,t),this.schale),this.schale.add(W(p(.17),d)),this.kiefer=new Be,this.kiefer.position.set(0,f,r),this.schale.add(this.kiefer);let x=this.unten=new Be;x.position.set(0,-f,-r),this.kiefer.add(x),u(h(t,we-t),x),x.add(W(p(-.13),d)),this.R=o,this.yS=f,this.form=e;{let M=new Ct,b=[],v=[];[-1,1].forEach((y,A)=>{for(let T=0;T<=14;T++){let C=wt(-.62,1.02,T/14),L=Z(y*Math.cos(C)*o*Math.sin(t),f,Math.sin(C)*o*Math.sin(t));e(L),v.push(Z(L.x*.9,L.y,Math.max(0,L.z-r)*.97))}for(let T=0;T<14;T++)for(let C=0;C<7;C++){let L=A*15*8+T*8+C;b.push(L,L+1,L+7+1,L+7+1,L+1,L+7+2)}}),M.setAttribute("position",new mn(new Float32Array(v.length*8*3),3)),M.setIndex(b);let E=W(M,l.filz("#6E2422"));E.frustumCulled=!1,this.schale.add(E);let _=-1;this.backen=y=>{if(Math.abs(y-_)<.002)return;_=y;let A=M.attributes.position;v.forEach((T,C)=>{let L=C%15/14;for(let D=0;D<=7;D++){let B=D/7,V=y*B,K=T.z*(1-.34*L*Math.sin(we*B));A.setXYZ(C*8+D,T.x*(1-.1*Math.sin(we*B)),f-Math.sin(V)*K+(D?0:.012),r+Math.cos(V)*K)}}),A.needsUpdate=!0,M.computeVertexNormals()}}if(this.key!=="kroko"){let m=M=>{let b=[];for(let v=0;v<=28;v++){let E=wt(-.35,we+.35,v/28),_=Z(Math.cos(E)*o*Math.sin(t)*.985,f+M,Math.sin(E)*o*Math.sin(t)*.985);e(_),b.push(_)}return Tt(b,.017,90,8)},S=this.key==="oma"?l.strumpf:l.filz("#B0685D");this.schale.add(W(m(.012),S)),x.add(W(m(-.012),S))}let g=$e(new je(.2,32,16),m=>{m.y*=.36*(1-.35*Math.exp(-((m.x/.035)**2))),m.z*=1.5,m.x*=1.05+m.z*.5,m.y+=.05*Math.sin((m.z+.3)*4)});x.add(W(g,l.filz("#C96A66"),.02,f-.035,r+.68))}auf(e,t=this.form){let n=(h,f)=>{let d=Z(-Math.cos(f)*Math.sin(h),Math.cos(h),Math.sin(f)*Math.sin(h)).multiplyScalar(this.R);return t(d),d},s=h=>e.reduce((f,d,p)=>f+(d===null?0:(h.getComponent(p)-d)**2),0),r=[1,1.57],a=1.5,l=1e9;for(let h=0;h<14;h++,a*=.5){let f=[...r];for(let d=-6;d<=6;d++)for(let p=-6;p<=6;p++){let u=nt(f[0]+d/6*a,.02,3.1),x=nt(f[1]+p/6*a,.05,we-.05),g=s(n(u,x));g<l&&(l=g,r=[u,x])}}let o=n(...r),c=n(r[0]+.02,r[1]).sub(o).cross(n(r[0],r[1]+.02).sub(o)).normalize();return c.dot(o)<0&&c.negate(),{p:o,n:c,q:new xn().setFromUnitVectors(Z(0,0,1),c)}}arm(e,t){this.armMat=e,this.arme=[-1,1].map(n=>{let s=W(new Ct,e);this.leib.add(s);let r=new Be;this.leib.add(r),t(r,n);let a=W(new tt(.011,.011,2.4,8).translate(0,-1.2,0),rs().rost,0,-.05,-.02);return r.add(a),{arm:s,hand:r,sx:n,st:a}})}rumpf(e,t,n){let s=new Yi(new Ti(t.map(r=>new fe(...r))).getPoints(70),128);this.leib.add(W(rd($e(s,n),71,129),e))}haken(e,t,n,s,r=.008){let a=Tt([Z(-t/2,0,0),Z(0,.006,.012),Z(t/2,0,0)],r,6,5),l=W(a,s);return l.position.copy(e),l.rotation.z=n,l}kroko(e){let t=l=>{let o=Di(l.clone().multiplyScalar(3.1)),c=nt((l.z+.08)/.66);l.z+=c*c*.74,l.x*=1-c*.13+.05*o,l.y>0?l.y*=1-c*.5:l.y*=.92-c*.3,l.y+=o*.028,l.x+=.02*Math.sin(l.y*5)},n=e.wolle("#5E7F35",3.1,2.3,13);this.maul(t,1.72,n,[1,1],-.42,l=>$t(l,"#8FAE5C",{grund:!1,laenge:.045,schalen:5,dichte:66,dick:.17,haengen:0,wirr:.9}));let s=(l,o)=>{let h=[],f=[],d=x=>{let g=wt(-1.42,1.42,x)+we/2,m=Z(Math.cos(g)*this.R*.95,this.yS,Math.sin(g)*this.R*.95);return t(m),m};for(let x=0;x<=26;x++){let g=x/26,m=d(g),S=x%2?.13+ce(x+(l?0:9))*.07:.012;if(h.push(m.x,m.y+(l?.03:-.03),m.z,m.x*.985,m.y+(l?-S:S),m.z*.99+(x%2?.02:0)),x<26){let M=x*2;f.push(M,M+1,M+2,M+2,M+1,M+3)}}let u=new Ct;u.setAttribute("position",new Qe(h,3)),u.setAttribute("uv",new Qe(h.filter((x,g)=>g%3<2),2)),u.setIndex(f),u.computeVertexNormals(),o.add(W(u,e.filz("#E9E2CF")))};s(!0,this.schale),s(!1,this.unten),[[-1,.215,.02,-.05],[1,.192,-.035,.05]].forEach(([l,o,c,h])=>{let f=new Be;f.position.set(l*.255,.47+(l>0?.02:0),.2),this.schale.add(f),f.add(W(new je(o,48,32),e.ball));let d=W($e(new je(o*1.012,48,20,0,dt,0,.54),g=>{let m=Math.atan2(g.z,g.x),S=1+.035*Math.sin(m*3+l)+.015*Math.sin(m*7);g.x*=S,g.z*=S}),e.stift);d.rotation.set(we/2-h*3,0,0);let p=new Be;p.add(d),p.rotation.y=c*4-l*.1,f.add(p),f.add(W(new Yt(o*1.002,.003,6,60).rotateY(.7*l),new Nt({color:"#C8C2B2"})));for(let g=0;g<5;g++){let m=-2.6+g*.55,S=Tt([Z(Math.cos(m)*o*.86,Math.sin(m)*o*.86,.06),Z(Math.cos(m)*o*1.03,Math.sin(m)*o*1.03,.04),Z(Math.cos(m)*o*1.3,Math.sin(m)*o*1.3,-.02)],.009,8,5);f.add(W(S,e.garn("#A33327")))}let u=new Be;u.position.set(0,o*.78,o*.72),u.rotation.x=-.72;let x=new Be;x.position.copy(f.position),x.add(u),u.add(W($e(new cn(.34,.075,.012,12,2,1),g=>{g.z-=g.x*g.x*2.1,g.y+=(ce(Math.round(g.x*40))-.5)*.006}),new st({color:"#17171A",roughness:.38}))),this.schale.add(x),this.brauen.push({g:u,sx:l,y0:u.position.y,um:x})}),[-1,1].forEach(l=>{let o=this.auf([l*.13,.35,1.2]),c=W(new Yt(.043,.017,8,20),e.garn("#2E4218"));c.position.copy(o.p).addScaledVector(o.n,.006),c.quaternion.copy(o.q),this.schale.add(c);let h=W(new gi(.036,18),e.stift);h.position.copy(o.p).addScaledVector(o.n,.008),h.quaternion.copy(o.q),this.schale.add(h)});let r=e.garn("#CFC7B2");[-1,1].forEach(l=>{let o=[];for(let f=0;f<46;f++){let d=Ft(),p=wt(.12,-.56,d),u=Ft(),x=mt(.7,1.12),g=Z(l*mt(0,.05),.66-Math.abs(p+.2)*.3+u*.06,p),m=Z(l*(.4+u*.07),.54+u*.05-Math.abs(p)*.2,p+mt(-.05,.05)),S=Z(l*(.66+u*.1),.18,p+mt(-.08,.08)),M=Z(l*(.68+u*.13+mt(-.05,.05)),.54-x,p+mt(-.14,.14));o.push(Tt([g,m,S,Z((S.x+M.x)/2+mt(-.04,.04),(S.y+M.y)/2,(S.z+M.z)/2+mt(-.05,.05)),M],mt(.026,.037),26,7))}let c=new Be;c.position.set(0,.62,0);let h=W(Ys(o),r);h.position.y=-.62,c.add(h),this.schale.add(c),this.matten.push({m:c,sx:l})}),this.schale.add(W(new En(.13,.06,.86,4,.02).translate(0,.7,-.22),new st({color:"#A7413A",roughness:.45}))),this.rumpf(e.beutel,[[.74,-1.8],[.7,-1.1],[.6,-.45],[.55,0],[.44,.34],[.26,.54],[.23,.64],[.3,.72]],l=>{let o=Math.atan2(l.z,l.x),c=nt((.62-l.y)/1.2),h=1-Math.abs(rt(o*3.2+9,l.y*3)*2-1),f=1+(Math.sin(o*11+l.y*3)*.05+(h-.5)*.16)*c;l.x*=f,l.z*=f*.82,l.y+=(rt(o*5,3)-.5)*.06});let a=$e(new Zi(.05,.3,96,8),l=>{let o=Math.hypot(l.x,l.y),c=Math.atan2(l.y,l.x);l.z=Math.sin(c*22)*.032*(o-.04)/.26+(o-.05)*.5});[0,1].forEach(l=>{let o=W(a,e.papier,.01,.4-l*.16,.43+l*.05);o.rotation.set(-.35+l*.2,0,l*.4),o.scale.setScalar(1-l*.12),this.leib.add(o)}),this.arm(e.beutel,(l,o)=>{l.add(W($e(new je(.15,32,24),h=>{h.y*=1.15,h.z*=.66}),e.wolle("#5E7F35",1,.8,7))),l.add(W(new Sn(.047,.1,6,14).rotateZ(o*.7).translate(-o*.13,.05,.02),e.wolle("#5E7F35",.5,.4,6)));let c=W(new Yt(.105,.016,8,24).rotateX(we/2),e.garn("#A33327"),0,-.13,0);c.scale.z=.75,l.add(c)})}oma(e){let t=o=>{let c=Di(o.clone().multiplyScalar(3.6)),h=Di(o.clone().multiplyScalar(8)),f=nt(-o.y/.62),d=nt(o.z/.62);o.x*=1+f*.13+c*.055,o.y=o.y*1.02+c*.03,o.z*=.93+f*.06+c*.04;let p=Math.hypot(Math.abs(o.x)-.33,o.y+.13);o.z+=d*.075*Math.exp(-p*p*26),o.multiplyScalar(1+h*.012)};this.maul(t,1.92,e.strumpf,[1,1],-.4,o=>$t(o,"#D8AE90",{grund:!1,laenge:.028,schalen:4,dichte:74,dick:.13,haengen:0,wirr:1}));{let o=W($e(new je(.13,36,28),h=>{h.y*=1.12,h.z*=1.1,h.y<0&&(h.x*=1.14);let f=Di(h.clone().multiplyScalar(14));h.multiplyScalar(1+f*.05)}),e.strumpf,.015,-0,.68);this.schale.add(o);let c=e.garn("#7E4B35");for(let h=0;h<7;h++){let f=-.3+h/6*(we+.6)+we;this.schale.add(this.haken(Z(.015+Math.cos(f)*.135,-.01+Math.sin(f)*.145,.635),.05,f,c,.006))}[[-.44,.06,.53,.5],[-.47,-.02,.53,.1],[-.45,-.1,.53,-.35],[.45,.06,.52,-.5],[.48,-.02,.52,-.1],[.45,-.1,.52,.35],[-.07,.38,.55,.05],[.1,.4,.545,-.08],[0,.45,.52,0]].forEach(([h,f,d,p])=>this.schale.add(this.haken(Z(h,f,d),.12,p,c,.0065)))}[[-1,.118,"#4A2E1E",0],[1,.1,"#2F5B4E",.5]].forEach(([o,c,h,f])=>{let d=new Be;d.position.set(o*.215,.15,.565),d.rotation.set(-.08,o*.3,f);let p=new wi,u=new Un().absarc(0,0,c,0,dt);[0,1,2,3].forEach(b=>{let v=b*we/2+.785,E=new wi;E.absarc(Math.cos(v)*c*.33,Math.sin(v)*c*.33,c*.12,0,dt,!0),u.holes.push(E)}),d.add(W(new Jn(u,{depth:.022,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:3,curveSegments:40}),new st({color:h,roughness:.5,clearcoat:.35,clearcoatRoughness:.42}))),d.add(W(new Yt(c*.84,c*.11,10,48),new st({color:h,roughness:.5,clearcoat:.35,clearcoatRoughness:.42}),0,0,.03));let x=e.garn("#D9D2C0");[.785,-.785].forEach(b=>{let v=this.haken(Z(0,0,.04),c*.72,b,x,.009);d.add(v)}),this.schale.add(d);let g=[];for(let b=0;b<=26;b++){let v=b/26*dt*1.04,E=.2+.012*Math.sin(v*3+o)+.007*Math.sin(v*7);g.push(Z(o*.225+Math.cos(v)*E,.12+Math.sin(v)*E*.95,.74+.012*Math.sin(v*2+o)))}this.schale.add(W(Tt(g,.0125,90,7),e.draht)),this.schale.add(W(Tt([Z(o*.425,.14,.74),Z(o*.56,.15,.5),Z(o*.64,.13,.05),Z(o*.63,.02,-.12)],.0125,24,7),e.draht));let m=W(new je(.5,32,12,0,dt,0,.39).rotateX(we/2).translate(o*.225,.12,.285),new st({color:"#fff",transparent:!0,opacity:.035,roughness:.04,clearcoat:1,clearcoatRoughness:.02}));m.castShadow=!1,this.schale.add(m);let S=new Be;S.position.set(o*.215,.345,.575);let M=[];for(let b=0;b<14;b++)M.push(Tt([Z(-.13+mt(-.02,.02),mt(-.02,.01),0),Z(0,.035+mt(-.012,.012),.025),Z(.12+mt(-.02,.02),mt(-.02,.01),-.01)],.0155,10,6));S.add(W(Ys(M),e.garn("#A9A6A4"))),this.schale.add(S),this.brauen.push({g:S,sx:o,y0:S.position.y})}),this.schale.add(W(Tt([Z(-.035,.16,.74),Z(0,.19,.76),Z(.03,.16,.74)],.0125,12,7),e.draht));let n=[e.garn("#8F8D8E"),e.garn("#B4B1AF")],s=[[],[]];for(let o=0;o<74;o++){let c=wt(-1.75,1.75,o/73)+mt(-.02,.02),h=Z(Math.sin(c)*.57,.32+Math.cos(c)*.17-Math.abs(c)*.13,.46*Math.cos(c*.82)+.06),f=Z(Math.sin(c)*.47,.55+.1*Math.cos(c)-Math.max(0,Math.abs(c)-1)*.3,.12),d=Z(Math.sin(c)*.1,.66,-.24),p=h.clone().multiplyScalar(1.05),u=p.clone().lerp(f,.5).multiplyScalar(1.09);s[o%2].push(Tt([h,u,f.multiplyScalar(1.05),d],mt(.02,.027),20,6))}for(let o=0;o<66;o++){let c=wt(1.5,dt-1.5,o/65)+(ce(o)-.5)*.03,h=1.68+.1*ce(o+7),f=[h,1.2,.78,.42].map(d=>{let p=Z(Math.sin(c)*Math.sin(d),Math.cos(d),Math.cos(c)*Math.sin(d)).multiplyScalar(.62);return t(p),p.multiplyScalar(1.045)});s[o%2].push(Tt([...f,Z(Math.sin(c)*.1,.68,-.22)],.025+.006*ce(o+3),24,6))}let r=[[],[]];for(let o=0;o<44;o++){let c=Z(mt(-1,1),mt(-1,1),mt(-1,1)).normalize(),h=Z(c.y,-c.x,.01).normalize(),f=c.clone().cross(h),d=mt(.225,.265),p=mt(-.1,.1),u=[];for(let x=0;x<=22;x++){let g=x/22*dt*mt(.9,1);u.push(h.clone().multiplyScalar(Math.cos(g)*d).add(f.clone().multiplyScalar(Math.sin(g)*d)).add(c.clone().multiplyScalar(p)).add(Z(.01,.79,-.2)))}r[o%2].push(Tt(u,mt(.018,.024),44,6))}let a=new Be,l=new Be;l.position.y=.6,a.position.y=-.6,l.add(a),this.schale.add(l),this.lose.push({g:l,y0:.6,rz:0,hub:.4,kipp:.5}),[0,1].forEach(o=>{this.schale.add(W(Ys(s[o]),n[o])),a.add(W(Ys(r[o]),n[o]))}),a.add(W(new je(.215,24,18),n[0],.01,.79,-.2));{let o=$e(new je(.585,48,28,0,dt,0,1.45),c=>{c.applyAxisAngle(Z(1,0,0),-.5),c.y+=.03});this.schale.add(W(o,n[0]))}[[1.02,"#B23A2E"],[-.86,"#7F8C93"]].forEach(([o,c])=>{let h=new Be;h.position.set(.01,.8,-.16),h.rotation.set(.12,o*.1,o),h.add(W(new tt(.013,.013,1,10),new st({color:c,metalness:c[1]==="7"?.9:0,roughness:.35}))),h.add(W(new je(.036,18,14),new st({color:c,roughness:.3}),0,.51,0)),a.add(h)}),this.rumpf(e.tuch,[[.7,-1.8],[.68,-1.1],[.63,-.5],[.58,-.05],[.48,.28],[.3,.5],[.22,.6]],o=>{let c=Math.atan2(o.z,o.x),h=nt((.6-o.y)/1.4),f=1+(Math.sin(c*6+o.y*2+Math.sin(o.y*4))*.07+Math.sin(c*13+2)*.025+(rt(c*3+5,o.y*2)-.5)*.12)*h;o.x*=f,o.z*=f*.84});{let o=$e(new Yt(.27,.1,16,160).rotateX(we/2),h=>{let f=Math.atan2(h.z,h.x);h.y+=Math.sin(f*19)*.03+.47;let d=1+.06*Math.sin(f*19+1);h.x*=d,h.z*=d*.95});this.leib.add(W(o,e.wolle("#DDD5C2",9,1.2,9)));let c=new Be;c.position.set(.05,.33,.5),c.rotation.z=-.5,c.add(W(Tt([Z(-.14,0,0),Z(.13,-.01,.015),Z(.17,.025,.01),Z(.13,.05,0),Z(-.12,.045,.01)],.009,40,6),e.blech)),c.add(W(new Sn(.024,.05,6,12).rotateZ(we/2),e.blech,-.13,.022,.006)),this.leib.add(c)}this.arm(e.tuch,(o,c)=>{o.add(W($e(new je(.145,32,24),h=>{h.y*=1.12,h.z*=.7,h.multiplyScalar(1+Di(h.clone().multiplyScalar(11))*.05)}),e.strumpf)),[0,1,2].forEach(h=>o.add(this.haken(Z((h-1)*.05,.06,.1),.09,we/2+(h-1)*.15,e.garn("#7E4B35"),.006))),o.add(W(new Sn(.045,.09,6,14).rotateZ(c*.7).translate(-c*.13,.04,.02),e.strumpf)),o.add(W(new Yt(.1,.03,10,24).rotateX(we/2),e.tuch,0,-.13,0))})}koenig(e){let t=v=>{let E=Di(v.clone().multiplyScalar(2.9));v.y*=1.15,v.x*=.94+nt(-v.y/.7)*.1+E*.05,v.z=v.z*.92+E*.03,v.y+=.03*Math.sin(v.x*3+1)},n="#C4766A",s={laenge:.04,dichte:78,schalen:11,dick:.56,haengen:0,spitze:1.1,wirr:.5};this.maul(t,1.86,new Nt({color:"#9A574D",roughness:1}),[1,1],-.4,v=>$t(v,n,{...s,grund:!1}));{let v=new Be;v.position.set(.02,.02,.57),v.rotation.set(we/2-.1,0,.06);let E=Ln(256,256,(y,A)=>{let T=sn(y*14,A*14);return rt(y*34,A*34)>.74?[96,62,36]:[178+T*40,134+T*34,84+T*26]}),_=new st({map:gt(E),bumpMap:gt(E,!1),bumpScale:2,roughness:.95});v.add(W($e(new je(.135,40,24,0,dt,0,we/2),y=>{y.y*=.72}),_,0,.17,0)),v.add(W(new tt(.135,.11,.1,40),_,0,.12,0)),v.add(W(new tt(.095,.115,.16,36),_,0,0,0)),this.schale.add(v)}[[-1,.185],[1,.15]].forEach(([v,E])=>{let _=new Be;_.position.set(v*.23,.26,.5),_.rotation.set(-.12,v*.24,0),_.add(W(new tt(E,E,.03,48).rotateX(we/2),new st({color:"#EFECE4",roughness:.5})));let y=W(new tt(E*.52,E*.52,.012,36).rotateX(we/2),e.stift,0,0,.03);_.add(y);let A=W($e(new je(E,44,20,0,dt,0,we/2).rotateX(we/2),D=>{D.z*=.5}),new st({color:"#fff",transparent:!0,opacity:.04,roughness:.05,clearcoat:1,clearcoatRoughness:.03}),0,0,.012);A.castShadow=!1,_.add(A),_.add(W(new Yt(E,.012,8,48),new st({color:"#D8D5CC",roughness:.3}))),this.schale.add(_),this.wackel.push({pu:y,r:E*.42});let T=this.auf([v*.235,.5,null]),C=new Be,L=new Be;C.position.copy(T.p).addScaledVector(T.n,.02),C.quaternion.copy(T.q),C.add(L),L.add(W($e(new En(.33,.07,.05,6,.022),D=>{D.z-=D.x*D.x*.9}),new st({color:v<0?"#3E78A6":"#C7C24B",roughness:.25,clearcoat:.5}))),this.borsten(L,170,()=>{let D=(Math.floor(Ft()*9)/8-.5)*.28,B=(Math.floor(Ft()*3)-1)*.018;return[Z(D+mt(-.008,.008),B,.02-D*D*.9),Z(mt(-.12,.12),mt(-.12,.06),1),mt(.1,.125)]},["#EEEBE0","#EEEBE0",v<0?"#8FB7D4":"#E4B7A0"],.0042),this.schale.add(C),this.brauen.push({g:L,sx:v,y0:L.position.y})});let r=["#A3743A","#B98A4B","#8A5D2C","#C49A5C"],a=new Be,l=new Be;a.position.set(0,.2,-.1),l.position.set(0,-.2,.1),l.add(a),this.unten.add(l),this.weh=l,this.borsten(a,1500,()=>{let v=mt(-1.75,1.75),E=mt(1.98,2.75),_=Z(Math.sin(v)*Math.sin(E)*.62,Math.cos(E)*.62,Math.cos(v)*Math.sin(E)*.62),y=_.clone().normalize();return t(_),[_,Z(y.x*.55+mt(-.12,.12),-1+mt(-.12,.1),y.z*.75+.12+mt(-.12,.12)),mt(.42,.66)*(1-Math.abs(v)*.16)]},r,.0075),this.borsten(this.schale,420,()=>{let v=Ft()<.5?-1:1,E=Ft();return[Z(v*(.03+E*.17),-.1-E*.02,.625-E*.05),Z(v*(1+mt(-.1,.2)),-.42+mt(-.16,.12)+E*.2,.3+mt(-.1,.1)),mt(.24,.4)]},r,.0075),this.schale.add(W(Tt([Z(-.1,-.09,.63),Z(0,-.075,.66),Z(.1,-.09,.63)],.03,12,8),e.draht));let o=new Be;o.position.set(.05,.7,-.07),o.rotation.set(-.12,.2,-.13),o.scale.setScalar(.88),this.schale.add(o),this.krone=o,this.lose.push({g:o,y0:.7,rz:-.13,hub:.8,kipp:.3});let c=Zs(512,128),h=new Nt({map:gt(c,!0,3,1),roughness:1,side:kt}),f=$e(new tt(.46,.435,.38,160,6,!0),v=>{let E=Math.atan2(v.z,v.x),_=Math.abs((E/dt*8%1+1)%1-.5)*2;v.y>0&&(v.y=v.y/.19*(.03+_*.27+.03*ce(Math.floor(E/dt*8+9))));let y=1+.025*Math.sin(E*3)+.01*Math.sin(E*16);v.x*=y,v.z*=y});o.add(W(f,h));let d=W(f,h);d.scale.set(.975,.99,.975),o.add(d);let p=$e(new tt(.094,.118,.05,168,3,!0),v=>{let E=Math.atan2(v.z,v.x),_=(.025-v.y)/.05,y=1+.075*Math.cos(E*21)*_;v.x*=y,v.z*=y}),u=$e(new je(.3,36,8,0,dt,0,.32),v=>{v.y=(v.y-.285)*.8+.025}),x=["#B12A22","#D9B23C","#23517E","#E7E2D2","#2F6B45","#B12A22","#CFCac0".toUpperCase(),"#C96B22"];for(let v=0;v<8;v++){let E=v/8*dt+.02,_=Kt(128,128,L=>{if(L.fillStyle=x[v],L.fillRect(0,0,128,128),L.fillStyle=v%3?"rgba(255,255,255,.85)":"rgba(20,20,20,.75)",L.translate(64,64),v%2){L.beginPath();for(let D=0;D<10;D++){let B=D%2?15:34;L.lineTo(Math.sin(D*.628)*B,-Math.cos(D*.628)*B)}L.fill()}else L.lineWidth=7,L.strokeStyle=L.fillStyle,L.beginPath(),L.arc(0,0,32,0,dt),L.stroke(),L.fillRect(-20,-7,40,14)}),y=u.attributes.uv,A=u.clone();for(let L=0;L<y.count;L++)A.attributes.uv.setXY(L,u.attributes.position.getX(L)/.19+.5,.5-u.attributes.position.getZ(L)/.19);let T=new st({color:x[v],metalness:.55,roughness:.3,clearcoat:.5,side:kt}),C=new Be;C.add(W(p,T)),C.add(W(A,new st({map:gt(_),roughness:.3,clearcoat:.7,metalness:.2}))),C.position.set(Math.cos(E)*.475,.01+(ce(v)-.5)*.05,Math.sin(E)*.475),C.rotation.set(we/2,0,-E+we/2+0,"YXZ"),C.lookAt((o.localToWorld,Z(0,0,0))),C.rotation.set(0,0,0),C.quaternion.setFromUnitVectors(Z(0,1,0),Z(Math.cos(E),.05,Math.sin(E)).normalize()),C.rotateY(ce(v+3)*6),o.add(C)}let g={laenge:.036,dichte:70,schalen:9,dick:.56,haengen:0,wirr:.5,spitze:1.12},m="#2C5470";{let v=new Yi(new Ti([[.74,-1.8],[.7,-1.1],[.64,-.5],[.6,0],[.5,.3],[.32,.5],[.26,.58]].map(E=>new fe(...E))).getPoints(60),110);$e(v,E=>{let _=Math.atan2(E.z,E.x),y=nt((.6-E.y)/1.4),A=1+(Math.sin(_*5+E.y*2)*.06+(rt(_*3,E.y*2)-.5)*.1)*y;E.x*=A,E.z*=A*.86}),this.leib.add($t(rd(v,61,111),m,g))}let S={laenge:.085,dichte:24,schalen:11,dick:.75,haengen:.15,wirr:.9,spitze:1.06},M="#DAD5C8",b=$e(new Yt(.37,.12,20,90).rotateX(we/2),v=>{let E=Math.atan2(v.z,v.x);v.y=v.y*.85+.38+(rt(E*4+9)-.5)*.06;let _=1+(rt(E*5)-.5)*.12;v.x*=_,v.z*=_*.95});this.leib.add($t(b,M,S)),[-.09,.1].forEach((v,E)=>this.leib.add($t(new Sn(.075,1.5,6,20).translate(v,-.5,.53),M,{...S,laenge:.06,schalen:9})));for(let v=0;v<9;v++){let E=wt(.35,we-.35,v/8);this.leib.add(W(new je(.03,12,10).scale(.7,1.5,.8),e.stift,Math.cos(E)*.5,.38+v%2*.07-.03,Math.sin(E)*.49))}this.arm(new Nt({color:m,roughness:1,bumpMap:gt(e.gewebe,!1,8,5),bumpScale:5}),(v,E)=>{v.add($t($e(new je(.145,28,22),_=>{_.y*=1.12,_.z*=.7}),n,{...s,schalen:5,laenge:.025})),v.add($t(new Sn(.045,.09,6,14).rotateZ(E*.7).translate(-E*.13,.04,.02),n,{...s,schalen:5,laenge:.02})),v.add($t(new Yt(.105,.045,12,28).rotateX(we/2).translate(0,-.13,0),M,{...S,laenge:.04,schalen:7}))})}borsten(e,t,n,s,r){let a=new tt(r*.55,r,1,5,4).translate(0,.5,0);$e(a,d=>{d.x+=d.y*d.y*.06});let l=new mi(a,new st({roughness:.55,sheen:.3}),t),o=new xn,c=new ut,h=s.map(d=>new Ve(d)),f=new xn;for(let d=0;d<t;d++){let[p,u,x]=n();o.setFromUnitVectors(Z(0,1,0),u.normalize()),f.setFromAxisAngle(Z(0,1,0),Ft()*dt),o.multiply(f),c.compose(p,o,Z(1,x,1)),l.setMatrixAt(d,c),l.setColorAt(d,h[d%h.length].clone().multiplyScalar(mt(.75,1.15)))}l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,e.add(l)}z(e){for(let t in e)this.p[t].z=e[t];return this}stoss(e){for(let t in e)this.p[t].v+=e[t];return this}schritt(e){let t=this.p;t.haar.v+=(-t.roll.v*.9-t.dreh.v*.35)*e*9,t.px.v+=(-t.dreh.v*5-t.roll.v*5-t.neig.v*6)*e*9,t.py.v+=(-t.y.v*3.4+t.nick.v*4)*e*9;for(let s in t)t[s].schritt(e);t.lose.v-=(t.y.v-this.vy)*.34,this.vy=t.y.v;let n=t.rx.v+t.x.v+t.neig.v*.6-t.kh.v*.16;t.kw.v+=(n-this.vh)*1.1,this.vh=n}stelle(e){let t=this.p,n=this.x0*3.1,s=(l,o)=>(rt(e*l+o+n,4)-.5)*2;this.wurzel.position.set(this.x0+t.x.x+s(.7,3)*.012,t.y.x+s(.9,8)*.018,t.z.x);let r=nt(t.y.v*.012+t.quetsch.x,-.1,.13);this.leib.scale.set(1-r*.4,1+r,1-r*.4),this.leib.rotation.set(-t.neig.v*.003,0,t.neig.x+s(.5,1)*.02),this.kopf.rotation.set(t.nick.x+s(.8,5)*.035,t.dreh.x+s(.6,6)*.05,t.roll.x-t.neig.v*.022+s(.55,9)*.03);let a=Math.max(0,t.maul.x);this.kiefer.rotation.x=a*.52,this.backen(a*.52),this.schale.rotation.x=-a*.2,this.brauen.forEach(l=>{l.g.rotation.z=l.sx*t.braue.x+(l.sx>0?.06:-.02);let o=t.braueH.x*.07-Math.max(0,-t.braue.x)*.04;l.um?l.um.rotation.x=-o*3.2:l.g.position.y=l.y0+o}),this.weh&&(this.weh.rotation.z=t.haar.x*.32,this.weh.rotation.x=nt(t.lose.x*.7,-.12,.3)),this.lose.forEach(l=>{let o=nt(t.lose.x,-.3,.5);l.g.position.y=l.y0+Math.max(0,o)*l.hub,l.g.rotation.z=l.rz+t.haar.x*l.kipp+Math.max(0,o)*l.kipp}),this.kelle.position.y=.04+t.kh.x,this.kelle.rotation.z=this.kelleR+t.kw.x*.5,this.matten.forEach(l=>{l.m.rotation.z=t.haar.x*.5+Math.abs(t.haar.x)*l.sx*.15}),this.wackel.forEach((l,o)=>{let c=t.px.x*(.9+o*.25),h=t.py.x,f=Math.hypot(c,h);f>1&&(c/=f,h/=f),l.pu.position.x=c*l.r,l.pu.position.y=h*l.r}),this.arme.forEach((l,o)=>{let c=o?[t.rx,t.ry,t.rz]:[t.lx,t.ly,t.lz],h=Z(c[0].x+s(.8,11+o)*.012,c[1].x+s(.9,14+o)*.015,c[2].x),f=Z(l.sx*.38,.24,.1),d=f.clone().lerp(h,.5).add(Z(l.sx*.15,-.17,.05));l.arm.geometry.dispose();let p=new Ji(new Xi(f,d,h),26,.15,22);l.arm.geometry=$e(p,(x,g)=>{let m=Math.floor(g/23),S=g%23,M=(ce(S*3.3%22+m*.7)-.5)*.012+Math.sin(m*.9+S*.57)*.012;x.x+=M,x.y+=M*.6}),l.hand.position.copy(h);let u=h.clone().sub(d);l.hand.rotation.set(nt(u.z*.9,-.6,.9)+c[2].v*.02,0,-Math.atan2(u.x,Math.max(.12,u.y+.25))*.55-c[0].v*.03),l.st.rotation.set(-l.hand.rotation.x,0,-l.hand.rotation.z)})}};function rd(i,e,t){let n=i.attributes.normal;for(let s=0;s<e;s++){let r=s,a=(t-1)*e+s,l=Z(n.getX(r)+n.getX(a),n.getY(r)+n.getY(a),n.getZ(r)+n.getZ(a)).normalize();n.setXYZ(r,l.x,l.y,l.z),n.setXYZ(a,l.x,l.y,l.z)}return i}function Nx(i){let e=new Be,t={laenge:.02,dichte:210,schalen:14,dick:.5,haengen:.5,wirr:.35,spitze:1.25},n="#7A4826",s="#B07A44",r=(M,b,v,E=e)=>{let _=new Be;return _.position.set(M,b,v),E.add(_),_},a=(M,b,v)=>{let E=nt(.5+.5*(M-b)/v);return wt(b,M,E)+v*E*(1-E)},l=r(0,.36,0);{let v=new tt(1,1,1,120,170,!0),E=[];$e(v,y=>{let A=(y.y+.5)*1.36-.66,T=y.x,C=-y.z,L=A-.02,D=.32,B=.05,V=Math.sqrt(nt(1-(L/.681)**2)),K=(.15+.025*nt(-A*2))*Math.min(1,V*1.5),Y=1;if(Math.abs(L)<D){let ae=Math.sqrt(D*D-L*L),ee=(T/ae)**2+(C/.22)**2,le=T*B/(ae*ae),xe=(B/ae)**2-1,Re=le*le-ee*xe;if(Re>0){let We=(le+Math.sqrt(Re))/ee;if(We>0){let te=T*We-B,Me=Math.hypot(L,te),De=Math.atan2(L,te),He=(P,N,U)=>{let O=nt((L*P+te*N)/U)*U;return Math.exp(-((Math.hypot(L-P*O,te-N*O)/.017)**4))},_e=Math.max(Math.exp(-(((Me-.255)/.014)**4)),He(0,1,.17),He(.8,-.6,.12),Me>.185&&Me<.235&&Math.abs(Math.sin(De*6))<.28?.8:0)*nt(Math.abs(C)*3-.4);Y=wt(Me<.25?wt(1,3.1,is(nt(Math.abs(C)*1.8))):1,.16,_e),We+=.02*_e,K=a(K,We,.03)}}}for(let ae of[-.17,.17])K+=.12*Math.sqrt(nt(1-((L-ae)/.095)**2))*is((T-.8)/.14);K+=.07*Math.sqrt(nt(1-(L/.028)**2))*is((T-.85)/.12);for(let ae of[-.2,.2])K+=.06*Math.exp(-(((L-ae)/.03)**2))*is((-T-.7)/.25);E.push(Y,Y,Y),y.set(A,T*K,C*K)}),v.setAttribute("color",new Qe(E,3));let _=$t(ad(v,121),n,t);_.traverse(y=>{y.isMesh&&(y.material.vertexColors=!0)}),l.add(_)}let o=r(-.52,.42,0);o.add($t(new Sn(.115,.2,8,24).rotateZ(.75).translate(-.03,.07,0),n,t)),o.add(W(new Yt(.128,.02,10,36).rotateY(we/2).rotateZ(-.8),i.garn("#A33327"),-.045,.085,0)),o.add(W(new tt(.034,.034,.008,20).rotateX(we/2),i.messing,-.13,-.02,.06));let c=r(-.13,.2,0,o);c.add($t($e(new je(.15,56,40),M=>{let b=nt(-M.x/.15),v=1-b*.46;M.x-=b*b*.2,M.z*=v*.95,M.y=M.y*v-b*.03}),n,t)),c.add($t($e(new je(.088,32,24),M=>{M.x*=1.75,M.y*=.62}).translate(-.23,-.062,0),s,{...t,laenge:.014})),c.add(W($e(new je(.042,24,18),M=>{M.y*=.85}),new st({color:"#15110F",roughness:.3,clearcoat:.6}),-.365,-.012,0));let h=[];[-1,1].forEach(M=>{c.add(W(new je(.027,20,16),new st({color:"#0E0B0A",roughness:.12,clearcoat:1}),-.128,.058,M*.082)),c.add($t(new je(.022,14,10).translate(-.112,.105,M*.062),s,{...t,laenge:.013}));let b=r(.03,.08,M*.118,c);b.add($t($e(new je(.1,32,24),v=>{v.y*=1.55,v.z*=.28,v.x*=.8+.35*nt(-v.y*5)}).translate(0,-.125,M*.012),"#54301A",t)),h.push({o:b,d:M})});let f=[[-.4,.085],[-.34,-.085],[.4,.085],[.47,-.085]].map(([M,b])=>{let v=r(M,.27,b);return v.add($t(new Sn(.05,.13,6,20).translate(0,-.11,0),n,t)),v.add($t(new je(.058,24,18).scale(1.3,.75,1).translate(-.02,-.225,0),s,{...t,laenge:.013})),v}),d=r(.62,.42,0);d.add($t($e(new Sn(.05,.34,8,20).rotateZ(we/2).translate(.17,0,0),M=>{let b=1-nt(M.x/.4)*.6;M.y=M.y*b+M.x*M.x*.35,M.z*=b}),n,t)),e.traverse(M=>{if(M.isMesh){M.userData.draussen=!0;let b=M.material=M.material.isMeshPhysicalMaterial?M.material.clone():M.material;b.userData={r:{draussen:.62,durch:b.color.clone().multiplyScalar(.5)}}}});let p=(M,b,v=0)=>new Pt(v,M,b),u={weg:p(30,11,1.75),dreh:p(70,11),nick:p(80,10),hals:p(60,10),hub:p(260,11),zit:p(420,34),ohr:p(75,5),schw:p(60,7,.7),duck:p(150,11)},x=0,g=1.75,m=[[.05,()=>{u.weg.z=0}],[1.02,()=>{u.dreh.z=.9,u.hals.z=.2}],[1.22,()=>{u.zit.z=1,u.hub.v=1.5,u.dreh.z=1.15,u.ohr.v=14,u.schw.z=1.45,u.duck.v=-1.2}],[1.92,()=>{u.zit.z=0,u.schw.z=.3,u.ohr.v=-5}],[2.1,()=>{u.dreh.z=2.15,u.hals.z=.6,u.nick.z=.3}],[2.62,()=>{u.zit.z=1,u.hub.v=1.7,u.dreh.z=1.1,u.hals.z=.2,u.nick.z=-.05,u.ohr.v=14,u.schw.z=1.45}],[3.3,()=>{u.zit.z=0,u.schw.z=.5}],[4.1,()=>{u.zit.z=.8,u.hub.v=1.1,u.ohr.v=9}],[4.6,()=>{u.zit.z=0,u.dreh.z=.5}]],S={g:e,weg:1.75,hub:0,stelle(M,b){for(;m.length&&m[0][0]<=M;)m.shift()[1]();u.ohr.v+=u.zit.x*Math.sin(M*58)*60*b,u.hub.v+=u.zit.x*Math.sin(M*53)*14*b;for(let C in u)u[C].schritt(b);let v=Math.abs(u.weg.v),E=nt(v/.8),_=u.zit.x;x+=v*b/.13,S.weg=u.weg.x,S.hub=Math.max(0,u.hub.x)+Math.abs(Math.sin(x))*.025*E+_*.012*Math.abs(Math.sin(M*61));let y=Math.sin(M*57),A=Math.sin(M*41+1),T=Math.sin(M*73+2);f.forEach((C,L)=>{C.rotation.z=Math.sin(x+(L%3?we:0))*.65*E+_*.22*Math.sin(M*50+L*2),C.rotation.x=(L%2?-1:1)*-.16*_}),l.position.set(_*.02*A,.36+_*.022*y+u.duck.x*.03,0),l.rotation.z=_*.06*T+Math.sin(x*2)*.015*E,l.scale.set(1-_*.03*y,1+_*.075*y,1+_*.05*A),c.rotation.set(u.hub.x*.5,u.dreh.x,u.nick.x+_*.09*T-.05*E+Math.sin(x*2)*.03*E),o.rotation.y=u.hals.x,o.rotation.z=_*.06*A-u.hub.x*.8,h.forEach(({o:C,d:L})=>{C.rotation.x=-L*Math.max(-.12,.1+u.ohr.x*.75+_*.55),C.rotation.z=u.ohr.x*.25+_*.25*A-u.weg.v*.12}),d.rotation.z=u.schw.x+_*.25*y,d.rotation.y=.35*Math.sin(M*12)*(1-_)+_*.25*A}};return S}function Fx(i,e,t,n){let s=[],a=(x,g,m)=>{for(let S=0;S<=5;S++){let M=m+S/5*we/2;s.push([x+Math.cos(M)*.028,g+Math.sin(M)*.028])}};a(t/2-.028,-e/2+.028,-we/2),a(t/2-.028,e/2-.028,0),a(-t/2+.028,e/2-.028,we/2),a(-t/2+.028,-e/2+.028,we),s.push(s[0]);let l=420,o=s.length,c=[],h=[],f=[],d=0,p=s.map((x,g)=>(g&&(d+=Math.hypot(x[0]-s[g-1][0],x[1]-s[g-1][1])),d));for(let x=0;x<=l;x++){let g=(x/l-.5)*i,m=Math.max(0,rt(g*5.3+n*9,2)-.66)*.16+Math.max(0,rt(g*17+n*5,7)-.74)*.09,S=(rt(g*1.4,n*3)-.5)*.018;for(let M=0;M<o;M++){let[b,v]=s[M],E=nt((b-t/2+.06)/.06),_=nt((v-e/2+.06)/.06);if(v-=m*E*_,b-=m*.8*E*_,v+=S*_+.012*Math.sin(g*1.3+n*4),c.push(g,v,b),h.push(x/l,p[M]/d*1.6),x<l&&M<o-1){let y=x*o+M;f.push(y,y+o,y+1,y+o,y+o+1,y+1)}}}let u=new Ct;return u.setAttribute("position",new Qe(c,3)),u.setAttribute("uv",new Qe(h,2)),u.setIndex(f),u.computeVertexNormals(),u}function Ux(i,e){let t=(o,c={})=>new st({color:o,roughness:.7,...c}),n=(o,c,h,f=i)=>{let d=new Be;return d.position.set(o,c,h),f.add(d),d},s=[],r={leer:1e9,jubel:new Pt(0,6,5),schreck:-99},a=(o,c,h,f=.03)=>new En(o,c,h,4,f),l=(o,c)=>new Sn(o,c,6,16);{let o=n(4.25,3.5,-4.5),c=2.7,h=1.45,f=Kt(1024,550,(y,A,T)=>{let C=y.createLinearGradient(0,0,0,T);C.addColorStop(0,"#DDE6EA"),C.addColorStop(1,"#C9CFCB"),y.fillStyle=C,y.fillRect(0,0,A,T),y.filter="blur(9px)",[[-20,330,"#B9A48C"],[300,270,"#A8AFA9"],[560,300,"#C2AE93"],[850,230,"#9FA4A6"]].forEach(([L,D,B],V)=>{y.fillStyle=B,y.fillRect(L,40+ce(V)*40,D,T),y.fillStyle="rgba(60,66,72,.55)";for(let K=0;K<3;K++)for(let Y=0;Y<2;Y++)y.fillRect(L+32+K*D*.3,110+Y*130,D*.15,74)}),y.fillStyle="#5F7355";for(let L=0;L<40;L++)y.beginPath(),y.arc(L*27,392+ce(L)*18,34+ce(L+3)*16,0,dt),y.fill();y.fillStyle="#77865F";for(let L=0;L<60;L++)y.beginPath(),y.arc(ce(L)*A,372+ce(L+9)*40,10,0,dt),y.fill();y.filter="blur(4px)",y.fillStyle="#A29D92",y.fillRect(-20,428,A+40,26),y.filter="blur(1.6px)";for(let L=0;L<8;L++){let D=128+ce(L)*22;y.fillStyle=`rgb(${D},${D-5},${D-13})`,y.fillRect(L*142-30,452,139,100)}y.filter="none";for(let L=0;L<2600;L++)y.fillStyle=`rgba(${L%2?"255,255,255":"40,36,30"},${ce(L)*.12})`,y.fillRect(ce(L*1.7)*A,452+ce(L*2.3)*98,2,2)}),d=gt(f),p=new Mn({uniforms:{m:{value:d},k:r.fensterLicht={value:1.5}},vertexShader:"varying vec2 u; void main(){u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u; uniform sampler2D m; uniform float k; void main(){ gl_FragColor=vec4(texture2D(m,u).rgb*k,1.); }"});o.add(new Wt(new qt(c,h),p));let u=e.hz("#D0CAB8","#9C9582",1,.3),x=(y,A,T,C)=>o.add(W(a(y,A,.2,.025),u,T,C,.16));x(c+.22,.15,0,h/2),x(c+.3,.17,0,-h/2),x(.15,h,-c/2,0),x(.15,h,c/2,0),x(.08,h,0,0),[-1,-.52,1].forEach(y=>o.add(W(new tt(.026,.026,h,14),e.rost,y,0,.13))),[1].forEach(y=>{let A=W(new tt(.026,.026,.1+.04*y,14),e.rost,.52,y*(h/2-.09),.13);A.rotation.z=.05*y,o.add(A)});let g=-h/2+.13,m=y=>{let A=new Nt({color:y,roughness:1});return A.userData.r={draussen:.8},A},S=[],M=(y,A,T)=>{let C=n(0,0,.05,o),L=[0,1].map(D=>{let B=n(0,1.35,D*-.02,C),V=W(T?l(.06,.5).translate(0,-.32,0):new tt(.15,.1,.68,18).translate(0,-.3,0),m(T?"#C99478":y)),K=n(0,-.64,0,B);B.add(V),K.add(W(T?l(.052,.44).translate(0,-.29,0):Ys([new je(.1,16,12),new tt(.1,.115,.56,18).translate(0,-.29,0)]),m(T?"#C99478":y)));let Y=W(l(.062,.15).rotateZ(we/2).translate(.07,-.64,0),m(A));return K.add(Y),{h:B,kn:K}});return T&&C.add(W(new Ls(.42,.9,24,1,!0).translate(0,1.25,0),m(T))),{g:C,hb:L,schritt:1.05,gang(D,B){L.forEach((V,K)=>{let Y=D+K*we;V.h.rotation.z=Math.sin(Y)*.48*B,V.kn.rotation.z=-Math.max(0,Math.cos(Y))*.8*B}),C.position.y=g+.03+Math.abs(Math.cos(D))*.035,C.scale.x=B,L.forEach(V=>{V.h.rotation.z*=B,V.kn.rotation.z*=B})}}},b=()=>{let y=n(0,0,.07,o),A=m("#6E4022"),T=m("#3A2316");y.add(W(l(.105,.56).rotateZ(we/2).translate(0,.24,0),A)),y.add(W(l(.08,.1).rotateZ(-.7).translate(.38,.36,0),A)),y.add(W(l(.065,.15).rotateZ(we/2-.12).translate(.53,.42,0),A)),y.add(W(new je(.03,10,8).translate(.67,.43,0),T)),y.add(W(new je(.075,14,10).scale(.7,1.45,.5).translate(.42,.36,.07),T));let C=n(-.36,.3,0,y);C.add(W(l(.022,.24).translate(0,.14,0),A));let L=[-.26,-.2,.22,.28].map((D,B)=>{let V=n(D,.18,B%2?.04:-.04,y);return V.add(W(l(.032,.08).translate(0,-.08,0),A)),V});return y.scale.setScalar(1.12),{g:y,schritt:.3,gang(D,B){L.forEach((V,K)=>{V.rotation.z=Math.sin(D+(K%3?we:0))*.6}),C.rotation.z=.5+Math.sin(D*1.5)*.35,y.position.y=g+.01+Math.abs(Math.sin(D))*.015,y.scale.x=1.12*B}}},v=()=>{let y=n(0,0,.04,o),A=m("#2B2B2E"),T=[-.52,.52].map(L=>{let D=n(L,.43,0,y);D.add(W(new Yt(.4,.025,8,40),A));for(let B=0;B<5;B++)D.add(W(new tt(.006,.006,.78,5).rotateZ(B/5*we),A));return D});y.add(W(Tt([Z(-.52,.43,0),Z(-.1,.4,0),Z(.38,.95,0),Z(.52,.43,0)],.022,30,8),m("#9C3A2C")));let C=M("#3A4A5E","#222",0);return C.g.position.set(-.1,0,.02),y.add(C.g),{g:y,schritt:2.5,gang(L,D){T.forEach(B=>{B.rotation.z=-L}),C.hb.forEach((B,V)=>{B.h.rotation.z=.55+Math.sin(L*.8+V*we)*.4,B.kn.rotation.z=-.9-Math.sin(L*.8+V*we+.6)*.4}),C.g.position.y=.25,y.position.y=g,y.scale.x=D}}},E=[[M("#39475C","#2A1E17"),1.05,.2,1],[b(),1.02,1.05,1],[M("#7A6A50","#EDEAE0"),-.85,2.6,-1],[v(),2.5,6.3,1],[M("","#8E2A25","#46624F"),.8,7.6,1],[M("#54505A","#1C1C1E"),-1.25,10.2,-1],[b(),-1.9,12.6,-1]],_=16.5;s.push(y=>E.forEach(([A,T,C,L])=>{let D=((y-C)%_+_)%_,B=-L*2.2+T*D;A.g.visible=Math.abs(B)<2.3&&!(y-D>r.leer),A.g.position.x=B,A.gang(D*Math.abs(T)/A.schritt*we*1.15,L)}));{let y=Nx(e),A=g+.02;y.g.position.set(.33,A,.03),y.g.scale.z=.42,y.g.visible=!1,o.add(y.g),s.push((T,C)=>{y.g.visible=!!r.gast,r.gast&&(y.stelle(T-r.gast,C),y.g.position.x=.42+y.weg,y.g.position.y=A+y.hub)})}o.traverse(y=>{if(y.isMesh&&((y.material.userData.r||{}).draussen||y.userData.draussen)){let A=[new pn(Z(1,0,0),-(4.25-c/2)),new pn(Z(-1,0,0),4.25+c/2),new pn(Z(0,-1,0),3.5+h/2)];y.material.clippingPlanes=A,y.castShadow=y.receiveShadow=!1}})}{i.add(W(a(13,.1,.78,.02),e.leiste,0,1.06-.1,-3.75)),[-3.6,-.9,2.9].forEach(v=>{let E=W(a(.09,.5,.6,.02),e.rost,v,.68,-3.85);i.add(E)}),[-.11,.11].forEach(v=>{let E=W(new cn(13,.026,.026),e.blech,0,1.04,-3.75+v);E.rotation.x=we/4,i.add(E)});{let E=new mi(new cn(.06,.02,.34),e.brett,78),_=new ut;for(let y=0;y<78;y++)_.makeTranslation(-6.4+y*.166,1.06-.042,-3.75),E.setMatrixAt(y,_);E.receiveShadow=!0,i.add(E)}let h=n(0,1.06+0,-3.75),f=t("#8E2F26",{roughness:.4,clearcoat:.3}),d=t("#1D1E20",{roughness:.45}),p=[],u=[],x=(v,E,_)=>E.forEach(y=>[-1,1].forEach(A=>{let T=W(new tt(_,_,.03,22).rotateX(we/2),f,y,_,A*.125),C=n(y,_,A*.125,v);T.position.set(0,0,0),C.add(T),C.add(W(new cn(_*1.5,.014,.034),e.blech)),p.push([C,_])}));h.add(W(a(1,.08,.26,.02),f,0,.16,0)),h.add(W(new tt(.135,.135,.62,30).rotateZ(we/2),d,.14,.33,0)),h.add(W(new tt(.045,.07,.2,18),d,.34,.53,0)),h.add(W(new je(.06,16,12),e.messing,.08,.48,0)),h.add(W(a(.34,.42,.28,.02),d,-.33,.4,0)),h.add(W(a(.42,.035,.34,.015),f,-.33,.63,0)),h.add(W(new tt(.04,.04,.03,16).rotateZ(we/2),new Yn({color:new Ve("#FFE0A8").multiplyScalar(2)}),.47,.36,0)),x(h,[-.3,-.05,.2],.1),x(h,[.4],.06),[["#3E5A48",0],["#B98B3A",1],["#3C5877",2],["#7D3A32",0]].forEach(([v,E],_)=>{let y=n(0,1.06,-3.75);y.add(W(a(.8,.07,.27,.02),d,0,.15,0)),x(y,[-.25,.25],.07);let A=t(v,{roughness:.5});if(E===0){y.add(W(a(.76,.26,.27,.015),A,0,.3,0));for(let T=0;T<9;T++)y.add(W(new je(.07,14,10),_?t("#C9A24B"):t("#4E6B2C",{roughness:.35}),-.27+T*.068,.44+ce(T+_)*.04,(ce(T)-.5)*.13))}E===1&&(y.add(W(new tt(.14,.14,.7,26).rotateZ(we/2),A,0,.33,0)),y.add(W(new tt(.04,.04,.06,14),e.blech,0,.49,0))),E===2&&(y.add(W(a(.74,.36,.29,.02),A,0,.36,0)),y.add(W(a(.8,.04,.34,.02),d,0,.55,0)),[-.22,0,.22].forEach(T=>y.add(W(new qt(.13,.14),new Yn({color:"#F0CE8C"}),T,.39,.147)))),u.push(y)});let m=new mi(new je(.08,14,10),new Nt({color:"#D8D4CA",roughness:1,transparent:!0,opacity:.32,depthWrite:!1}),26);m.frustumCulled=!1,i.add(m);let S=new ut;r.weg=3.2;let M=15.5,b=v=>-7.6+(v%M+M)%M;s.push((v,E)=>{r.weg+=E*(1.05+2.1*nt(r.jubel.x,0,1.2));let _=r.weg;h.position.x=b(_),h.position.y=1.06+.004*Math.sin(_*31),u.forEach((y,A)=>{y.position.x=b(_-1-A*.88),y.position.y=1.06+.004*Math.sin(_*29+A*2),y.rotation.z=.006*Math.sin(_*13+A)}),p.forEach(([y,A])=>{y.rotation.z=-_/A});for(let y=0;y<26;y++){let A=(v*1.6+y/26)%1,T=_-A*(.9+r.jubel.x),C=.5+A*2.3;S.makeScale(C,C,C),S.setPosition(b(T)+.34,1.06+.68+A*.75+Math.sin(y*5+v)*.03,-3.75+Math.sin(y*2.7)*.05*A),A>.93&&S.makeScale(0,0,0),m.setMatrixAt(y,S)}m.instanceMatrix.needsUpdate=!0})}{let o=n(1.66,-.12,-3.05),c=t("#D9D7CE",{roughness:.32,clearcoat:.5});o.add(W(a(1.5,1.95,1,.06),c)),o.add(W(a(1.4,.26,.03,.01),t("#B9BDBB",{roughness:.5}),0,.8,.5)),o.add(W(new tt(.085,.085,.07,28).rotateX(we/2),t("#33373A"),.48,.8,.54)),[0,1,2].forEach(m=>o.add(W(a(.09,.06,.03,.01),t(["#A83A2E","#E3DFD2","#E3DFD2"][m]),-.05+m*.14,.8,.52)));let h=new Yn({color:"#E8A33A"});o.add(W(new je(.022,10,8),h,-.3,.8,.52)),o.add(W(a(.42,.15,.03,.01),c,-.46,.8,.515)),o.add(W(new Yt(.47,.075,16,60),t("#A9ADAC",{metalness:.8,roughness:.3}),0,.1,.51)),o.add(W(new gi(.45,48),t("#16181A",{roughness:.5}),0,.1,.505));let f=n(0,.1,.53,o),d=["#8E4A3C","#B5A272","","#D8D2C2","#5F7046","#96707A","#4C6A80"].map((m,S)=>{let M=S/7*dt,b=W($e(new je(.2,40,30),v=>{let E=v.clone().multiplyScalar(8).addScalar(S*3),_=Math.abs(Di(E))+.5*Math.abs(Di(E.multiplyScalar(2.2)));v.multiplyScalar(1.12-.62*_)}),m?e.filz(m):e.tuch);return b.scale.set(1.15,.85+ce(S)*.3,.6),f.add(b),{o:b,a:M,r:.2+ce(S)*.06}}),p=W(new je(.62,36,12,0,dt,0,.8).rotateX(we/2).scale(1,1,.5).translate(0,.1,.37),t("#DCE6E8",{transparent:!0,opacity:.13,roughness:.05,clearcoat:1}));p.castShadow=!1,o.add(p),o.add(W(a(.09,.24,.07,.02),t("#33373A"),.54,.1,.56));let u=0,x=o.position.y,g=o.position.x;s.push((m,S)=>{let M=nt(r.jubel.x,0,1.3),b=2.6+17*M;u+=b*S,d.forEach((E,_)=>{let y=E.a-u,A=1-M,T=E.r+.07*M,C=Math.sin(y);E.o.position.set(Math.cos(y)*T,Math.sin(y)*T-.06*A*Math.max(0,C)*Math.abs(Math.sin(u*1.3+_)),0),E.o.rotation.z=y*1.4});let v=.006+.032*M;o.position.set(g+Math.sin(m*47)*v,x+Math.abs(Math.sin(m*39))*v,o.position.z),o.rotation.z=Math.sin(m*43)*v*.5,h.color.set(m%1<.5?"#E8A33A":"#4A3416")})}{let o=n(-1.88,.1,-3);o.rotation.y=.16;let c=e.hz("#8A5A33","#54321A",.8,.8,.4);o.add(W(a(1.45,1.05,.8,.05),c));let h=Kt(192,144),f=gt(h),d=h.getContext("2d");o.add(W(a(1.02,.82,.04,.08),t("#23201C",{roughness:.5}),-.15,.02,.4));let p=new Wt($e(new qt(.9,.7,20,16),x=>{x.z=.07*(1-(x.x/.5)**2*.6-(x.y/.4)**2*.6)}),new Yn({map:f,color:new Ve("#fff").multiplyScalar(1.15)}));p.position.set(-.15,.02,.41),o.add(p),[.26,.06].forEach(x=>o.add(W(new tt(.06,.065,.06,20).rotateX(we/2),t("#C9BFA6"),.54,x,.42)));for(let x=0;x<5;x++)o.add(W(new cn(.18,.014,.02),t("#2A211A"),.54,-.14-x*.05,.405));[-1,1].forEach(x=>{let g=W(new tt(.008,.012,.95,8).translate(0,.47,0),e.blech,-.1,.52,0);g.rotation.z=x*.55-.1,o.add(g)});let u=new Us("#9FC7B0",1.6,3.2,1.8);u.position.set(-.1,.1,.9),o.add(u),r.malen=(x=>{d.fillStyle="#3F7A3E",d.fillRect(0,0,192,144);for(let M=0;M<8;M++)d.fillStyle=M%2?"#488746":"#3F7A3E",d.fillRect(((M*40-x*14)%320+320)%320-40,0,40,144);d.strokeStyle="#DDE8D6",d.lineWidth=2;let g=150-x*14%320;d.beginPath(),d.moveTo(g,0),d.lineTo(g,144),d.stroke(),d.beginPath(),d.arc(g,72,26,0,dt),d.stroke();let m=96+58*(rt(x*.7,2)-.5)*2,S=72+40*(rt(x*.8,5)-.5)*2;for(let M=0;M<12;M++){let b=18+M%6*32,v=wt(b,m,.25+.5*ce(M))+9*(rt(x*1.3,M)-.5),E=wt(20+ce(M+7)*105,S,.3)+9*(rt(x*1.2,M+20)-.5);d.fillStyle=M%2?"#C7382C":"#F1EFE2",d.fillRect(v-3,E-5,6,8),d.fillStyle="#1b1b1b",d.fillRect(v-3+2*Math.sin(x*9+M),E+3,3,4)}d.fillStyle="#fff",d.fillRect(m,S,4,4),d.fillStyle="rgba(0,0,0,.16)";for(let M=0;M<144;M+=4)d.fillRect(0,M,192,1.6);d.fillStyle="rgba(255,255,255,.09)",d.fillRect(0,x*45%190-30,192,22),ce(Math.floor(x*12))>.93&&(d.fillStyle="rgba(230,240,230,.45)",d.fillRect(0,ce(Math.floor(x*30))*140,192,12)),f.needsUpdate=!0,u.intensity=1.4+rt(x*7)*.6})}{let c=d=>4.02-.1*Math.cos((d+3.6)/2.4*we/2)+.1,h=[];for(let d=0;d<=16;d++){let p=-6.4+d*.36;h.push(Z(p,c(p),-3))}i.add(W(Tt(h,.014,60,6),e.garn("#B9A57C")));let f=(d,p,u)=>{let x=n(d,c(d),-3),g=40,m=[Z(0,0,0),Z(0,-.3,0),Z(.01,-.62,0),Z(.09,-.8,0),Z(.27,-.87,0),Z(.4,-.88,0)],S=W($e(new Ji(new Wi(m),g,.125,18),b=>{b.z*=.32,b.x+=.012*Math.sin(b.y*14)}),p);x.add(S),x.add(W(new je(.125,18,12).scale(1,1,.32),p,.4,-.88,0));let M=W(a(.05,.24,.06,.01),e.leiste,0,.02,.02);return x.add(M),s.push(b=>{let v=rt(b*.55,u)-.4,E=r.jubel.x;x.rotation.x=v*.4,x.rotation.z=.1*Math.sin(b*1.4+u*2)*(.6+v)+.12*E*Math.sin(b*9+u),x.rotation.y=.25*Math.sin(b*.8+u)}),x};f(-4.5,e.wolle("#5E7F35",1,3,7),1),f(-3.75,e.wolle("#B0A894",1,3,9),2),f(-3.05,e.wolle("#A9453A",1,3,7),3),f(-2.3,e.wolle("#44617C",1,3,9),4)}{let o=n(3.55,-.6,-4.1);o.rotation.z=-.1,o.add(W(new tt(.035,.035,3,12).translate(0,1.2,0),e.loeffel)),o.add(W(a(.95,.13,.2,.03),e.leiste,0,2.75,0));for(let f=0;f<26;f++)o.add(W(new gi(.014,8),e.stift,-.42+f%13*.07,2.72+Math.floor(f/13)*.055,.102));let c=Kt(256,360,f=>{f.fillStyle="#E9E4D4",f.fillRect(0,0,256,360),f.fillStyle="#2A2522",f.font=`400 34px ${nn}`,f.textAlign="center",f.fillText("Hausordnung",128,54);for(let d=0;d<11;d++)f.fillRect(28,88+d*22,130+ce(d)*70,6)}),h=W($e(new qt(.75,1.05,10,14),f=>{f.z=.03*f.y*f.y+.03*Math.max(0,-f.y-.3)}),t("#fff",{map:gt(c),side:kt,roughness:.95}),-3.35,3,-4.5);h.rotation.z=-.04,i.add(h)}{let o=n(0,4.5,-4.02),c=t("#8B7E74",{roughness:1}),h=n(0,0,0,o);h.add($t($e(new je(.17,28,20),x=>{x.x*=1.5,x.y*=.95,x.x>.1&&(x.y*=1-(x.x-.1)*1.2,x.z*=1-(x.x-.1)*1.3)}).translate(0,.15,0),"#8B7E74",{laenge:.035,schalen:6,dichte:60,dick:.55})),[-1,1].forEach(x=>{h.add(W(new je(.09,18,12).scale(.4,1,1),t("#C99A8C"),.1,.33,x*.1)),h.add(W(new je(.02,10,8),e.stift,.22,.2,x*.06))}),h.add(W(new je(.022,10,8),t("#B9766C"),.275,.14,0));let f=W(Tt([Z(-.22,.1,0),Z(-.42,.06,.04),Z(-.62,.14,-.03),Z(-.8,.08,.02)],.013,24,6),t("#B98E82"));h.add(f);let d=[-.12,.1].map(x=>{let g=n(x,.05,0,o);return g.add(W(l(.02,.05),c)),g}),p=-5.2,u=1;s.push((x,g)=>{let m=x-r.schreck,S=m>0&&m<1.6,M=rt(x*.55,31),b=S?5.2:M>.47?1.5:0;p>5.6&&(u=-1),p<-5.6&&(u=1),p+=u*b*g;let v=x*(S?60:32);o.position.x=p,o.scale.x=u,o.position.y=4.49+(b?Math.abs(Math.sin(v))*.03:0),h.rotation.z=b?.04*Math.sin(v):.42+.05*Math.sin(x*7),d.forEach((E,_)=>{E.rotation.z=b?Math.sin(v+_*we)*.8:0}),f.rotation.y=.3*Math.sin(x*3)})}return r.schritt=(o,c)=>{r.jubel.schritt(o),r.jubel.z=Math.max(0,r.jubel.z-o*.42),s.forEach(h=>h(c,o))},r}var Uc=(i,e)=>{let n=(1-Math.exp(-e*8))/8,s=nt(e*2-.3);return Z(i.p.x+i.v.x*n+Math.sin(e*3.1+i.r)*.16*s,i.p.y+i.v.y*n-i.g*Math.max(0,e-n)/8+Math.sin(e*6.2+i.r*2)*.03*s,i.p.z+i.v.z*n)};function zx(i,e,t,n,s){if(e!=="5"){i.font=`400 ${s*1.5}px ${nn}`,i.fillText(e,t,n+s*.08);return}let r=i.fillStyle,a=l=>{for(let o=0;o<3;o++)i.lineWidth=s*(.17-o*.02),i.beginPath(),l.forEach(([c,h,f,d,p,u],x)=>{let g=o*s*.008;x?p===void 0?i.lineTo(t+c*s+g,n+h*s-g):i.bezierCurveTo(t+c*s,n+h*s,t+f*s,n+d*s,t+p*s+g,n+u*s-g):i.moveTo(t+c*s+g,n+h*s-g)}),i.stroke()};i.strokeStyle=r,i.lineCap="square",i.lineJoin="miter",a([[-.2,-.47],[.29,-.5]]),a([[-.2,-.47],[-.23,-.06]]),i.lineCap="round",a([[-.23,-.05],[-.05,-.17,.33,-.16,.32,.17],[.31,.5,-.1,.55,-.3,.37]])}function as(i,e,t,n,s){for(let r=0;r<n;r++){let a=ce(r+s)*e,l=ce(r+s+50)*t,o=13+ce(r+3)*9;i.save(),i.translate(a,l),i.rotate(ce(r+8)*3),i.strokeStyle=`rgba(70,45,25,${.07+ce(r+2)*.09})`,i.lineWidth=1.6;for(let c=1;c<7;c++)i.beginPath(),i.ellipse(0,0,o*c/7,o*1.4*c/7,0,.3,5.9),i.stroke();i.restore()}for(let r=0;r<n/2;r++){let a=ce(r+s+90)*e,l=ce(r+s+70)*t,o=30+ce(r)*90,c=i.createRadialGradient(a,l,0,a,l,o);c.addColorStop(0,"rgba(84,54,28,.13)"),c.addColorStop(.8,"rgba(84,54,28,.10)"),c.addColorStop(1,"rgba(84,54,28,0)"),i.fillStyle=c,i.fillRect(a-o,l-o,2*o,2*o)}}var nl=class{constructor(e,t,n){tl=7;let s=rs();this.t=0,this.plan=[],this.kam=[],this.wackel=new Pt(0,420,15),this.strom=new Pt(1,700,34),this.himmel=new Pt(1,9,5);let r=this.r=new Qo({canvas:e,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});r.setSize(t,n,!1),r.localClippingEnabled=!0,r.shadowMap.enabled=!0,r.shadowMap.type=Zl,r.toneMapping=Nr,r.toneMappingExposure=1.02;let a=this.sz=new Vi;a.background=new Ve("#0B0A09"),a.environment=new Ws(r).fromScene(Ax(),.03).texture,a.environmentIntensity=.55,this.k=new jt(20,t/n,1,60),this.birneOrt=Z(-4.3,5.6,6.1);{let u=this.birneLicht=new $i("#FFD9B2",215,0,.56,.85,1.6);u.position.copy(this.birneOrt),u.target.position.set(.1,1.1,0),u.castShadow=!0,u.shadow.mapSize.set(2048,2048),u.shadow.bias=-6e-4,u.shadow.normalBias=.02,u.shadow.camera.near=4,u.shadow.camera.far=20,a.add(u,u.target)}{let u=new $i("#A9CDF0",520,0,.8,.9,1.5);u.position.set(6.8,7.2,-3.6),u.target.position.set(-.5,1,.4),u.userData.himmel=!0,a.add(u,u.target);{let x=new $i("#FFD9AE",46,0,.75,1,1.4);x.position.set(-1.5,6.4,.4),x.target.position.set(.4,1,-4.4),a.add(x,x.target)}a.add(new Cr("#7488A6","#5A4030",.34))}{let[u,x]=Dx(),g=new st({map:gt(u,!0,4.6,2.9),bumpMap:gt(x,!1,4.6,2.9),bumpScale:1.7,color:"#A9A296",roughness:.97});a.add(W(new qt(22,11),g,0,2.4,-4.6));let m=new st({color:"#8E8A80",roughness:.6}),S=W(Tt([Z(-11,4.35,-4.1),Z(-1,4.3,-4.1),Z(4,4.36,-4.1),Z(11,4.3,-4.1)],.15,60,20),m);a.add(S),[-5.2,-.6,3.1].forEach(v=>{a.add(W(new Yt(.17,.03,10,30).rotateY(we/2),s.rost,v,4.32,-4.1))}),a.add(W(Tt([Z(-3.9,7,-4.2),Z(-3.85,2,-4.2),Z(-3.9,-4,-4.2)],.09,30,16),s.rost));let M=new Be;M.position.set(-1.1,2.62,-4.1),a.add(M),M.add(W(new En(4.6,.1,.7,3,.02),s.leiste));let b=v=>new st({color:v,roughness:.12,clearcoat:1});["#8E2F1E","#C98A2B","#5E6B2A","#7A2638","#D0A24A","#4C5A2B"].forEach((v,E)=>{let _=-1.95+E*.62+(ce(E)-.5)*.12,y=.52+ce(E+5)*.24;M.add(W($e(new tt(.2,.2,y,36,8),A=>{A.y>y*.3&&(A.x*=.88,A.z*=.88)}),b(v),_,.05+y/2,0)),M.add(W(new tt(.19,.19,.08,30),E%2?s.blech:new st({color:"#A8342B",roughness:.4}),_,.09+y,0)),M.add(W(new tt(.203,.203,y*.4,36,1,!0,-.6,1.2),s.papier,_,.05+y*.42,0))}),M.add(W(new En(.62,.5,.5,3,.02),new Nt({map:gt(Zs(256,256)),roughness:1}),1.95,.3,0))}this.hinten=Ux(a,s);{let u=this.waage=new Be;u.position.set(.55,4.1,-2.6),a.add(u);let x=s.blech;u.add(W(Tt([Z(0,.1,0),Z(.09,.2,0),Z(.02,.32,0),Z(-.08,.24,0)],.014,24,8),x)),u.add(W(Tt([Z(0,.1,0),Z(0,-.02,0),Z(.5,-.2,0),Z(1.12,-.44,0),Z(1.16,-.52,0),Z(1,-.53,0),Z(0,-.51,0),Z(-1,-.53,0),Z(-1.16,-.52,0),Z(-1.12,-.44,0),Z(-.5,-.2,0),Z(0,-.02,0)],.014,120,8),x)),this.dosen=[-1,1].map(g=>{let m=new Be;m.position.set(g*1.05,-.52,0),u.add(m),[-1,1].forEach(b=>m.add(W(Tt([Z(0,0,0),Z(b*.1,-.3,0),Z(b*.19,-.62,0)],.009,10,5),s.garn("#B9A57C"))));let S=$e(new tt(.2,.2,.42,48,24,!0),b=>{let v=Math.abs(b.y)<.13?1+.025*Math.sin(b.y*95):1;b.x*=v,b.z*=v}),M=s.blech.clone();return M.side=kt,m.add(W(S,M,0,-.83,0)),m.add(W(new tt(.203,.203,.24,48,1,!0),new st({color:g<0?"#A93A2C":"#C8B27C",roughness:.75}),0,-.83,0)),m})}{let u=this.bank=new Be;a.add(u);let x=[[.045,.1,.3,.9],[.355,.1,.645,.9],[.7,.1,.955,.9]],[g,m]=Lx(1536,448,x),S=new st({map:gt(g),bumpMap:gt(m,!1),bumpScale:3,roughness:.42,clearcoat:.22,clearcoatRoughness:.5}),M=9,b=2.62,v=new qt(M,b,360,110),E=(A,T)=>{let C=0;for(let[L,D,B,V]of x){let K=Math.min((A-L)*M,(B-A)*M,(T-D)*b,(V-T)*b);K>0&&(C=Math.max(C,nt(K/.05)*.09-nt((K-.14)/.1)*.045))}return-C};$e(v,A=>{A.z=E(A.x/M+.5,.5-A.y/b)});let _=W(v,S,.05,-1.4,1.24);_.rotation.z=-.006,u.add(_),u.add(W(new cn(M,b,.1),s.brett,.05,-1.4,1.1)),[[0,.03,.87,.56,.004],[.1,.035,1.32,.3,-.006]].forEach(([A,T,C,L,D])=>{let B=W(Fx(9.55,.13,L,C),s.brett,A,T-.08,C);B.rotation.z=D,u.add(B)});for(let A of[-4.4,-4.15,4.2,4.5])u.add(W(new tt(.035,.035,.02,14),s.rost,A,0,1.32));let y=new Be;y.position.set(4.2,-1.32,1.3),y.rotation.z=we/2+.02,u.add(y),y.add(W(new En(.24,.95,.035,4,.015),s.messing)),y.add(W(new tt(.045,.045,.2,20).rotateX(we/2),s.messing,0,.2,.1)),y.add(W(Tt([Z(0,.2,.2),Z(-.2,.2,.22),Z(-.45,.17,.2),Z(-.52,.13,.17)],.042,24,12),s.messing)),y.add(W(new Sn(.024,.07,4,10),s.stift,0,-.22,.012)),[-.42,.42].forEach(A=>y.add(W(new je(.024,10,8),s.rost,0,A,.02))),this.schilder=[-2.72,.02,2.62].map((A,T)=>{let C=Kt(1024,220),L=gt(C),D=$e(new qt(1.95,.42,60,8),V=>{Math.abs(V.x)>.97&&(V.x+=(ce(Math.round(V.y*40)+T*9)-.5)*.06),V.z=.008*Math.sin(V.x*9+T)+.006*Math.sin(V.y*20+V.x*5)}),B=W(D,new st({map:L,roughness:.72,side:kt}),A+.05,-.52+ce(T)*.05,1.26);return B.rotation.z=(ce(T+4)-.5)*.09,a.add(B),{c:C,t:L}})}this.leine=u=>4.62-.16*Math.cos(u/6*1.5)+.16;{let u=[];for(let x=0;x<=24;x++){let g=-7+x*14/24;u.push(Z(g,this.leine(g),2.05))}a.add(W(Tt(u,.022,90,8),s.garn("#C9BFA0")))}this.auf=new Pt(0,16,6.2);let l=[new En(.055,.36,.045,3,.012).rotateX(.09).translate(0,0,.032),new En(.055,.36,.045,3,.012).rotateX(-.09).translate(0,0,-.032)],o=new Yt(.034,.011,8,18).rotateY(we/2);this.vor=[-1,1].map(u=>{let x=W(new qt(1,1,220,70),s.laken);x.userData.u=x.geometry.attributes.uv.array.slice(),a.add(x);let g=[];for(let m=0;m<8;m++){let S=new Be;l.forEach(M=>S.add(W(M,s.leiste))),S.add(W(o,s.blech)),S.rotation.z=(ce(m+u)-.5)*.3,a.add(S),g.push(S)}return{sx:u,o:x,kl:g}}),this.vorhang();{let u=new Be;u.position.set(0,-3.2,0),this.lampe=new Be,this.lampe.position.set(-3.45,7.3,1.1),this.lampe.add(u),a.add(this.lampe),this.pendel=new Pt(0,8.5,.75),u.add(W(new tt(.014,.014,3,8),s.stift,0,1.75,0)),u.add(W(new tt(.075,.09,.22,20),s.stift,0,.2,0));let x=new Wt($e(new je(.175,48,32),m=>{if(m.y>0){m.y*=1.35;let S=1-m.y*1.6;m.x*=S,m.z*=S}}),new Mn({uniforms:{st:Bn.uStrom},vertexShader:"varying vec3 p,n; void main(){ p=position; n=normalize(normalMatrix*normal); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 p,n; uniform float st; void main(){ float f=abs(normalize(n).z),d=length(vec2(max(abs(p.x)-.055,0.),p.y-.015-.02*cos(p.x*28.))); vec3 c=vec3(1.,.50,.17)*(.30+.55*f)+vec3(1.,.66,.33)*1.9*exp(-d/.045)+vec3(1.,.84,.6)*13.*exp(-pow(d/.017,2.)); gl_FragColor=vec4(c*st*st,1.); }"}));u.add(x),this.motten=[0,1,2].map(()=>{let m=new Be;return[-1,1].forEach(S=>{let M=W(new gi(.05,10).scale(1,.7,1).translate(S*.045,0,0),new Nt({color:"#B8A88E",side:kt,roughness:1}));m.add(M)}),u.add(m),m});let g=new Us("#FFB566",15,9,1.8);u.add(g)}this.tafel=new Be,this.tafel.scale.setScalar(.93),a.add(this.tafel),this.tf={y:new Pt(4.4,62,12.2),rz:new Pt(0,26,2.1),rx:new Pt(0,30,2.4)},this.tafelC=Kt(2048,700),this.tafelT=gt(this.tafelC),this.brettP=Zs(2048,700);let c=new Nt({map:gt(Ln(256,32,(u,x)=>{let g=Math.abs(u*32%1-.5)*2;return x<.14||x>.86||Math.abs(x-.14-g*.72)<.13?[176,138,95]:[62,44,28]}),!0,3,1),roughness:1}),h=5.6,f=1.86;{let u=new cn(h,f,.075,60,20,1);$e(u,x=>{x.z+=.035*Math.sin(x.x*1.1+.6)+.02*Math.sin(x.y*2)-.05*Math.max(0,x.x-2.35)*Math.max(0,x.y-.4),x.x<-2.6&&x.y<-.8&&(x.z+=.06)}),this.brett=W(u,[c,c,c,c,new st({map:this.tafelT,roughness:.96}),new Nt({color:"#A67F54",roughness:1})],0,-1.42,0),this.tafel.add(this.brett)}[-2.2,2.32].forEach((u,x)=>{this.tafel.add(W(Tt([Z(u+.03,3,0),Z(u,0,0),Z(u,-.42,0)],.016,16,7),s.garn("#B9A57C")));let g=new Be;l.forEach(m=>g.add(W(m,s.leiste))),g.add(W(o,s.blech)),g.position.set(u,-.5,.04),g.rotation.z=x?.12:-.07,g.scale.setScalar(1.25),this.tafel.add(g)}),this.flecken=new Be,this.brett.add(this.flecken);{let u=this.deckel=new Be;this.dk={x:new Pt(5.5,34,5.2),h:new Pt(-1.02,26,8),dr:new Pt(0,24,1.9)},a.add(u);let x=new st({color:"#D8D2C0",roughness:.3,clearcoat:.7,clearcoatRoughness:.15}),g=[[0,.1],[.2,.1],[.42,.075],[.56,.03],[.6,0],[.64,0],[.645,-.02],[.6,-.025]].map(M=>new fe(...M)),m=new Yi(g,80).rotateX(we/2);x.side=kt,u.add(W(m,x,0,-.75,0)),u.add(W(new Yt(.635,.022,12,90),new st({color:"#24406A",roughness:.3,clearcoat:.6}),0,-.75,-.01)),this.dkC=Kt(512,512),this.dkT=gt(this.dkC);let S=W($e(new Zi(0,.555,72,14),M=>{let b=Math.hypot(M.x,M.y);M.z=.106-.025*(b/.42)**2-.034*nt((b-.42)/.14)**1.5}),new st({map:this.dkT,roughness:.8}),0,-.75,0);S.castShadow=!1,u.add(S),u.add(W(Tt([Z(0,5,0),Z(0,.5,0),Z(0,-.12,.02)],.015,12,6),s.garn("#B9A57C"))),u.scale.setScalar(1.06),u.visible=!1}this.saft=new st({color:"#7A1006",roughness:.22,clearcoat:.8,clearcoatRoughness:.12}),this.tomate=new Be,this.tomate.add(W($e(new je(.16,40,28),u=>{let x=Math.atan2(u.z,u.x),g=1+.05*Math.cos(x*5)+.02*Math.cos(x*3+1);u.x*=g,u.z*=g,u.y*=.82}),new st({color:"#B32814",roughness:.3,clearcoat:.6})));for(let u=0;u<5;u++){let x=u*1.257,g=W(new Ls(.022,.13,5),s.filz("#4A6B2A"),Math.cos(x)*.05,.135,Math.sin(x)*.05);g.rotation.set(Math.sin(x)*1.35,0,-Math.cos(x)*1.35),this.tomate.add(g)}this.tomate.visible=!1,this.tomate.scale.setScalar(1.2),a.add(this.tomate);let d=(u,x,g)=>{let m=new mi(u,x,g);return m.frustumCulled=!1,m.castShadow=!0,m.count=0,a.add(m),{m,n:g,teile:[]}};this.tropfen=d(new je(.036,12,10),this.saft,60),this.konf=d($e(new gi(.05,14),u=>{u.z=u.x*u.x*3}),new Nt({roughness:.95,side:kt}),380),this.konf.m.castShadow=!1;let p=["#EDE8DA","#EDE8DA","#D8CFB8","#C8584A","#7FA0B0","#D9B65A","#EDE8DA","#8FA37A"].map(u=>new Ve(u));for(let u=0;u<380;u++)this.konf.m.setColorAt(u,p[u%8]);this.puppen=[],this.blasen=[],this.staub(a),this.tonliste=[],this.lampen=[],a.traverse(u=>{u.isLight&&(u.userData.i=u.intensity,this.lampen.push(u))}),this.verraumen(),this.nach(t,n)}verraumen(){this.sz.traverse(e=>{e.isMesh&&[].concat(e.material).forEach(t=>wx(t,t.userData.r))})}staub(e){let n=[],s=[];for(let l=0;l<260;l++){let o=.4+ce(l)*5.2;n.push(4.25-.6/.505*o*.505+(ce(l+40)-.5)*2.5,3.5-.62*o+(ce(l+80)-.5)*1.35,-4.4+.505*o),s.push(ce(l+7),ce(l+9))}let r=new Ct;r.setAttribute("position",new Qe(n,3)),r.setAttribute("q",new Qe(s,2)),this.staubU={t:{value:0},h:{value:720},hi:Bn.uHimmel};let a=new xr(r,new Mn({uniforms:this.staubU,transparent:!0,depthWrite:!1,blending:Dr,vertexShader:"attribute vec2 q; uniform float t,h; varying float a; void main(){ vec3 p=position+vec3(sin(t*.23+q.x*40.)*.16,mod(q.y-t*.02,1.)*.3-.15,cos(t*.19+q.y*40.)*.12); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); float s=(.006+.012*q.x*q.x)*projectionMatrix[1][1]*h/gl_Position.w*.5; a=min(1.,s*s/4.)*(.35+.65*pow(.5+.5*sin(t*(.6+q.x)+q.y*60.),3.)); gl_PointSize=max(2.,s); }",fragmentShader:"varying float a; uniform float hi; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(vec3(.7,.86,1.)*hi*1.5,a*smoothstep(.5,.1,d)); }"}));a.frustumCulled=!1,e.add(a)}guete(e,t,n){let s={hoch:1,mittel:.8,spar:.66,film:1}[e];this.stufe=e,t=Math.round(t*s),n=Math.round(n*s),this.r.setSize(t,n,!1),this.k.aspect=t/n,this.nach(t,n,e),this.istWarm=!1}nach(e,t,n="hoch"){let s=n==="film",r={hoch:64,mittel:36,spar:14,film:22}[n],a={hoch:16,mittel:12,spar:8,film:10}[n],l={hoch:10,mittel:8,spar:5,film:6}[n];this.proben={hoch:12,mittel:8,spar:0,film:4}[n],this.ruhig=n==="hoch"||n==="mittel",Bn.uTaps.value.set(...{hoch:[10,20],mittel:[8,14],spar:[5,8],film:[6,8]}[n]);let o=(D,B,V=1,K=In)=>{let Y=new yn(Math.max(2,Math.round(e*V)),Math.max(2,Math.round(t*V)),{type:K,samples:D,depthBuffer:!!B});return B&&(Y.depthTexture=new Zn(e,t,Pn)),Y};this.ziele&&this.ziele.forEach(D=>D.dispose()),this.A=o(s?0:n==="spar"?2:4,!0),this.B=o(0),this.C=o(0),this.O=o(0,!1,.5),this.H=this.ruhig?[o(0),o(0)]:[],this.E=[.25,.25,.0625,.0625].map(D=>o(0,!1,D)),this.S=s?o(0,!1,1,tn):null,this.ziele=[this.A,this.B,this.C,this.O,...this.H,...this.E,this.S].filter(Boolean),this.vorher=null;let c="varying vec2 u; void main(){u=uv; gl_Position=vec4(position.xy,0.,1.);}",h=(D,B,V={})=>new Mn({uniforms:D,vertexShader:c,fragmentShader:B,depthTest:!1,depthWrite:!1,toneMapped:!1,...V}),f=D=>({value:D&&D.texture}),d=D=>({value:D}),p=d(new fe(1/e,1/t)),u=this.nf=d(new fe(1,60)),x={value:this.A.depthTexture},g=Bn.uSaat,m=d(new ut),S=d(new ut),M=d(Z(0,0,0)),b=d(.17),v={D:x,px:p,nf:u,sa:g,zur:m,vor:S},E=`varying vec2 u; uniform vec2 px,nf; uniform sampler2D D,F; uniform float sa; uniform mat4 zur,vor; float zz(vec2 p){float d=texture2D(D,p).x*2.-1.; return 2.*nf.x*nf.y/(nf.y+nf.x-d*(nf.y-nf.x));} float ig(vec2 p){return fract(52.9829189*fract(dot(p+5.588238*sa,vec2(.06711056,.00583715))));} vec3 welt(vec2 p,float d){vec4 a=zur*vec4(vec3(p,d)*2.-1.,1.); return a.xyz/a.w;}
`;this.pAO=h({...v,tf:b},E+`uniform float tf; void main(){ float z=zz(u); vec2 r0=vec2(px.x/px.y,1.); float rad=min(.42/(z*tf*2.),.22); vec2 dx=vec2(px.x*1.5,0.),dy=vec2(0.,px.y*1.5); float zx=abs(zz(u+dx)-z)<abs(z-zz(u-dx))?zz(u+dx)-z:z-zz(u-dx); float zy=abs(zz(u+dy)-z)<abs(z-zz(u-dy))?zz(u+dy)-z:z-zz(u-dy); vec2 g=mod(floor(gl_FragCoord.xy),4.); float a0=(mod(g.x*5.+g.y*11.,16.)+fract(sa*.618))/16.*6.283,o=0.; for(int i=0;i<${a};i++){ float f=(float(i)+.5)/${a}.,a=a0+float(i)*2.39996; vec2 e=vec2(cos(a),sin(a))*r0*rad*f*f; float q=z+dot(e,vec2(zx/dx.x,zy/dy.y))-zz(u+e); o+=smoothstep(.012,.09,q)*smoothstep(.75,.2,q); } gl_FragColor=vec4(clamp(1.-1.2*o/${a}.,.1,1.),z,0.,1.); }`),this.pRaum=h({F:f(this.A),O:f(this.O),...v,fo:d(14),bl:d(1),auge:M,lp:d(Z(0,0,0)),st:Bn.uStrom,hi:Bn.uHimmel},E+`uniform sampler2D O; uniform float fo,bl,st,hi; uniform vec3 auge,lp;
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
        gl_FragColor=vec4(c,clamp((z-fo)/z*bl,-1.,1.)); }`),this.pDOF=h({F:f(this.B),...v,mx:d(t*.017)},E+`uniform float mx; void main(){ vec4 m=texture2D(F,u); float r0=abs(m.a)*mx; vec3 s=m.rgb; float g=1.,uh=0.,a0=ig(gl_FragCoord.xy)*6.283,rj=fract(ig(gl_FragCoord.yx+7.)+sa*.618); for(int i=0;i<${r};i++){ float f=sqrt((float(i)+rj)/${r}.),a=a0+float(i)*2.39996,r=f*mx; vec4 c=texture2D(F,u+vec2(cos(a),sin(a))*r*px); float rc=abs(c.a)*mx,k=smoothstep(r-1.2,r+.6,c.a>m.a?min(rc,r0):rc)*(1.+.4*min(3.,max(0.,dot(c.rgb,vec3(.33))-.7))); s+=c.rgb*k; g+=k; if(c.a<0.) uh=max(uh,rc*step(r,rc)); } gl_FragColor=vec4(s/g,clamp(max(r0,uh)*.45-.4,0.,1.)); }`);let _=this.NB=12,y=d([...Array(_)].map(()=>new Et(0,0,0,0))),A=d([...Array(_)].map(()=>new ut)),T=d(0);this.beU={kugel:y,delta:A,anz:T,zur:m,vor:S,auge:M,tf:b};let C=`uniform vec4 kugel[${_}]; uniform mat4 delta[${_}]; uniform int anz; vec2 weg(vec2 p,out float d){ d=texture2D(D,p).x; vec3 w=welt(p,d); float b=1e9; vec4 q=vec4(w,1.); for(int i=0;i<${_};i++){ if(i>=anz) break; vec4 k=kugel[i]; float e; if(k.w<0.){ if(abs(w.z-k.z)>.22||abs(w.y-k.y)>1.1) continue; e=.99*length(w-k.xyz)/-k.w; } else e=length(w-k.xyz)/k.w; if(e<1.&&e<b){ b=e; q=delta[i]*vec4(w,1.); } } q=vor*q; return q.w<=0.?vec2(0.):p-(q.xy/q.w*.5+.5); }
`;this.pRuhe=this.ruhig&&h({F:f(this.C),V0:d(null),...v,kugel:y,delta:A,anz:T,frisch:d(1)},E+C+"uniform sampler2D V0; uniform float frisch; vec3 ein(vec3 c){return c/(1.+max(c.r,max(c.g,c.b)));} void main(){ vec4 m=texture2D(F,u); if(frisch>.5){gl_FragColor=m;return;} vec3 s=vec3(0.),s2=vec3(0.); float dm=2.; vec2 pm=u; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 q=u+vec2(x,y)*px; vec3 c=ein(texture2D(F,q).rgb); s+=c; s2+=c*c; float e=texture2D(D,q).x; if(e<dm){dm=e;pm=q;} } s/=9.; vec3 si=sqrt(max(vec3(0.),s2/9.-s*s)); float e; vec2 v=weg(pm,e),p=u-v; vec3 h=clamp(ein(texture2D(V0,p).rgb),s-1.4*si-.002,s+1.4*si+.002),c=ein(m.rgb); float g=(p.x<0.||p.y<0.||p.x>1.||p.y>1.)?1.:mix(.1,.35,clamp(length(v/px)/30.,0.,1.)); c=mix(h,c,g); gl_FragColor=vec4(c/max(.02,1.-max(c.r,max(c.g,c.b))),m.a); }");let L=Math.max(1,this.proben);this.pBew=this.proben&&h({F:f(this.C),...v,kugel:y,delta:A,anz:T,vz:d(.42)},E+C+`uniform float vz; void main(){ float d; vec2 v=weg(u,d); vec4 m=texture2D(F,u); for(int i=0;i<8;i++){ float a=float(i)*.7854+.3,e,r=i<4?12.:34.; vec2 q=weg(u+vec2(cos(a),sin(a))*r*px,e); if(e<d+2e-5&&dot(q,q)>dot(v,v)*1.2) v=q; } v*=vz; float l=length(v/px); if(l<1.2){gl_FragColor=m;return;} v*=min(1.,.1/px.x/l); float j=ig(gl_FragCoord.xy+3.)-.5; vec3 s=vec3(0.); for(int i=0;i<${L};i++) s+=texture2D(F,u+v*((float(i)+.5+j)/${L}.-.5)).rgb; gl_FragColor=vec4(s/${L}.,max(m.a,clamp(l*.1-.2,0.,1.))); }`),this.pHell=h({F:f(this.C),px:p},"varying vec2 u; uniform sampler2D F; uniform vec2 px; void main(){ vec3 s=vec3(0.); for(int y=0;y<4;y++) for(int x=0;x<4;x++){ vec3 c=texture2D(F,u+(vec2(x,y)-1.5)*px).rgb; s+=c*smoothstep(1.1,2.8,max(c.r,max(c.g,c.b))); } gl_FragColor=vec4(min(s/16.,vec3(8.)),1.); }"),this.pWeit=h({F:f(null),ri:d(new fe)},"varying vec2 u; uniform sampler2D F; uniform vec2 ri; void main(){ vec3 s=vec3(0.); float g=0.; for(int i=-8;i<=8;i++){ float k=exp(-float(i*i)/22.); s+=texture2D(F,u+ri*float(i)).rgb*k; g+=k; } gl_FragColor=vec4(s/g,1.); }"),this.pPlus=h({F:f(this.C),k:d(1)},"varying vec2 u; uniform sampler2D F; uniform float k; void main(){ gl_FragColor=texture2D(F,u)*k; }",{transparent:!0,blending:ao,blendSrc:ji,blendDst:ji,blendSrcAlpha:ji,blendDstAlpha:ji}),this.pBild=h({F:f(this.C),E1:f(this.E[0]),E2:f(this.E[2]),t:d(0),px:p,glatt:d(s?0:1)},`varying vec2 u; uniform sampler2D F,E1,E2; uniform float t,glatt; uniform vec2 px; float hs(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);} void main(){ vec4 mm=texture2D(F,u); vec3 c=mm.rgb; float a=mm.a*glatt; /* Restkorn der Unschaerfe glaetten, nur wo unscharf */ if(a>.01){ vec3 q=vec3(0.); float g=0.; for(int y=-2;y<=2;y++) for(int x=-2;x<=2;x++){ vec4 k=texture2D(F,u+vec2(x,y)*px); float w=k.a+.02; q+=k.rgb*w; g+=w; } c=mix(c,q/g,a); }
      c+=texture2D(E1,u).rgb*.07+texture2D(E2,u).rgb*.09; vec2 d=u-.5; c*=1.-dot(d,d)*.8; gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      vec3 q=gl_FragColor.rgb; q=mix(q,q*q*(3.-2.*q),.42); float l=dot(q,vec3(.3,.59,.11)); q=max(vec3(0.),mix(vec3(l),q,1.16)); vec2 k=gl_FragCoord.xy+t*vec2(131.,71.); q+=((hs(k)+hs(k+vec2(1.,0.))+hs(k+vec2(0.,1.))+hs(k+1.))*.25-.5)*.02; gl_FragColor=vec4(q,1.); }`,{toneMapped:!0}),this.flaeche=new Wt(new qt(2,2),this.pAO),this.flaeche.frustumCulled=!1,this.fs=new Vi,this.fs.add(this.flaeche),this.fk=new zs(-1,1,1,-1,0,1)}warm(){this.r.setRenderTarget(this.A),this.r.compile(this.sz,this.k),this.istWarm=!0}zug(e,t){this.flaeche.material=e,this.r.setRenderTarget(t),this.r.render(this.fs,this.fk)}zeichne(e){let t=this.r;t.setRenderTarget(this.A),t.render(this.sz,this.k),this.zug(this.pAO,this.O),this.zug(this.pRaum,this.B),this.zug(this.pDOF,this.C);let n=this.C,s=o=>{o.F.value=n.texture,this.zug(this.pBew,this.B),n=this.B};if(e){if(this.bewegt&&s(this.pBew.uniforms),this.pPlus.uniforms.F.value=n.texture,this.pPlus.uniforms.k.value=1/e.n,t.setRenderTarget(this.S),t.autoClear=!1,e.i||(t.setClearColor(0,0),t.clear()),this.zug(this.pPlus,this.S),t.autoClear=!0,e.i<e.n-1)return;n=this.S}this.ruhig&&(this.H.reverse(),this.pRuhe.uniforms.V0.value=this.H[1].texture,this.zug(this.pRuhe,this.H[0]),n=this.H[0]),this.proben&&this.bewegt&&!e&&s(this.pBew.uniforms);let r=this.E,a=this.pWeit.uniforms,l=(o,c,h=1.15)=>{a.F.value=o.texture,a.ri.value.set(h/o.width,0),this.zug(this.pWeit,c),a.F.value=c.texture,a.ri.value.set(0,h/o.height),this.zug(this.pWeit,o)};this.pHell.uniforms.F.value=n.texture,this.zug(this.pHell,r[0]),l(r[0],r[1]),a.F.value=r[0].texture,a.ri.value.set(.3/r[0].width,0),this.zug(this.pWeit,r[2]),l(r[2],r[3]),this.pBild.uniforms.F.value=n.texture,this.zug(this.pBild,null)}filmbild(e,t,n=!0,s=16){let r=.42/t,a=e/t-r/2,l=this.kam.reduce((o,c,h)=>c.t<=e/t?h:o,0);for(;this.t<a-1e-7;)this.schritt(Math.min(1/240,a-this.t));for(let o=0;o<s;o++)this.schritt(r/s),n&&this.bild({i:o,n:s,e:l})}vorhang(){let e=this.auf.x,t=this.auf.v;this.vor.forEach(({sx:n,o:s,kl:r})=>{let a=s.geometry.attributes.position,l=s.geometry.attributes.uv,o=s.userData.u,c=7,h=wt(5.2,1.15,e);for(let f=0;f<a.count;f++){let d=o[f*2],p=1-o[f*2+1],u=d*c,x=Math.abs(Math.sin(u*we)),g=n*(5.35-d*h-p*.12*e*Math.sin(d*we)+t*.22*p*p*d),m=wt(.13,.3,e)*(.35+.65*x)*Math.sin(u*we)*(1-p*.25)+Math.sin(d*23+p*2.2)*wt(.03,.05,e)*p+(sn(d*5+n*3,p*3)-.5)*.16*p;a.setXYZ(f,g,this.leine(g)-.06-x*x*wt(.05,.12,e)*(1-p)-p*6.9-.05*Math.sin(d*9+n)*p,2.05+m+t*.06*Math.sin(p*3+d*4)*p),l.setXY(f,n*d*1.75+(n>0?.37:0),-p*2.3+(n>0?.4:0))}a.needsUpdate=l.needsUpdate=!0,s.geometry.computeVertexNormals(),r.forEach((f,d)=>{let p=n*(5.35-Math.min(1,d/c+.006)*h);f.position.set(p,this.leine(p)+.02,2.05)})})}besetze(e){this.puppen=e.map(([t,n],s)=>{let r=new zc(t,[-2.72,.06,2.66][s]);this.sz.add(r.wurzel);let{c:a,t:l}=this.schilder[s],o=a.getContext("2d");o.fillStyle="#D9C48E",o.fillRect(0,0,1024,220);for(let c=0;c<260;c++)o.fillStyle=`rgba(${c%2?"255,245,210":"120,95,50"},${ce(c+s)*.11})`,o.fillRect(ce(c*3.3+s)*1024,0,1+ce(c)*5,220);return o.fillStyle="#1B1613",o.font=`400 128px ${nn}`,o.textAlign="center",o.textBaseline="middle",o.fillText(n,512,116,930),l.needsUpdate=!0,r}),this.blasen=this.puppen.map((t,n)=>this.blaseBauen(t,n)),this.verraumen()}blaseBauen(e,t){let n=[];for(let g=0;g<46;g++){let m=-.32+g/46*dt,S=3.2,M=Math.cos(m),b=Math.sin(m),v=1+(ce(g*3+t*31)-.5)*.045;n.push([Math.sign(M)*Math.abs(M)**(2/S)*.56*v,Math.sign(b)*Math.abs(b)**(2/S)*.33*v])}let l=new Un(n.map(([g,m])=>new fe(g,m))),o=new Un([[.3,-.2],[.5,-.14],[.79,-.5-ce(t)*.06]].map(g=>new fe(...g))),c=Kt(768,512),h=gt(c);h.repeat.set(1/1.26,1/.84),h.offset.set(.5,.5);let f=new st({map:h,roughness:.95}),d=new Nt({color:"#8A6A45",roughness:1}),p={depth:.03,bevelEnabled:!1,curveSegments:4},u=new Be,x=new Be;return u.add(x),x.add(W(new Jn(l,p),[f,d])),x.add(W(new Jn(o,p),[new Nt({color:"#D9CDAF",roughness:.95}),d],0,0,-.004)),u.add(W(Tt([Z(-.06,-.2,-.02),Z(-.05,-1.2,-.02),Z(-.09,-3.2,-.02)],.014,16,6),rs().rost)),u.visible=!1,this.sz.add(u),{g:u,c,t:h,y:new Pt(-3,120,12),w:new Pt(0,60,4),ab:0,x:e.x0+[-1.12,-.97,-1.04][t],h:[1.72,2.06,2.28][t]}}blase(e,t,n=1.2,s=0){let r=this.blasen[this.puppen.indexOf(e)],a=r.c.getContext("2d"),l=768,o=512;a.fillStyle="#E6DBBE",a.fillRect(0,0,l,o);for(let p=0;p<700;p++)a.fillStyle=`rgba(110,82,44,${ce(p+3)*.09})`,a.fillRect(ce(p*1.7)*l,ce(p*3.3)*o,3+ce(p)*12,2);a.fillStyle="#0A0705";let c=t.split(" "),h=[];for(let p=0;p<2**(c.length-1)&&c.length<7;p++)h.push(c.reduce((u,x,g)=>(g&&p>>g-1&1?u.push(x):u[u.length-1]+=(g?" ":"")+x,u),[""]));h.length||h.push([t]);let f={q:0,z:[t]};h.forEach(p=>{a.font=`400 100px ${nn}`;let u=Math.min(334,54e3/Math.max(...p.map(x=>a.measureText(x).width)),370/p.length/1.02);u>f.q&&(f={q:u,z:p})});let d=f.q;a.font=`400 ${d}px ${nn}`,a.textAlign="center",a.textBaseline="middle",a.save(),a.translate(l/2,o/2+d*.05),a.rotate(-.045+ce(t.length)*.07),f.z.forEach((p,u)=>a.fillText(p,0,(u-(f.z.length-1)/2)*d*1)),a.restore(),r.t.needsUpdate=!0,r.ab=this.t+n,r.dx=s,r.y.z=0,r.w.v+=(ce(t.length+5)>.5?1:-1)*2.2,r.g.visible=!0}schreibe(e,t){let n=this.tafelC.getContext("2d"),s=2048,r=700;n.drawImage(this.brettP,0,0),as(n,s,r,26,3),n.save(),n.translate(s-190,r-120),n.rotate(we),n.globalAlpha=.33,n.strokeStyle=n.fillStyle="#4A2F1C",n.lineWidth=11,[0,92].forEach(h=>{n.beginPath(),n.moveTo(h,60),n.lineTo(h,-30),n.moveTo(h-27,0),n.lineTo(h,-34),n.lineTo(h+27,0),n.stroke()}),n.fillRect(-40,76,175,9),n.restore(),n.fillStyle="rgba(80,50,25,.2)",n.fillRect(0,446,s,4),n.fillStyle="rgba(255,230,190,.16)",n.fillRect(0,451,s,3),n.save(),n.translate(150,610),n.rotate(-.5),n.fillStyle="rgba(196,164,108,.85)",n.fillRect(-190,-48,400,96),n.fillStyle="rgba(255,240,200,.13)",n.fillRect(-190,-30,400,9),n.restore(),n.fillStyle="#080604",n.textAlign="left",n.textBaseline="middle";let a=215,l;do a-=6,n.font=`400 ${a}px ${nn}`,l=[""],e.split(" ").forEach(h=>{let f=l[l.length-1],d=f?f+" "+h:h;n.measureText(d).width>s-250?l.push(h):l[l.length-1]=d});while(a>40&&(l.length*a*1.12>r-(t?175:110)||l.some(h=>n.measureText(h).width>s-200)));let o=(t?80:(r-l.length*a*1.1)/2)+a*.5,c=0;l.forEach((h,f)=>{let d=(s-n.measureText(h).width)/2-20+(ce(f+e.length)-.5)*60;for(let p of h)c++,n.save(),n.translate(d,o+f*a*1.1+(ce(c)-.5)*a*.045+Math.sin(d*.0016)*9),n.rotate((ce(c+50)-.5)*.045),n.fillText(p,0,0),n.restore(),d+=n.measureText(p).width}),n.font=`400 84px ${nn}`,n.fillStyle="#6E140C",n.save(),n.translate(s*.53,r-82),n.rotate(-.025),t&&n.fillText("\u2013 "+t,0,0,s*.43),n.restore(),this.tafelT.needsUpdate=!0}summe(e){let t=this.dkC.getContext("2d");t.fillStyle="#FBF7EC",t.fillRect(0,0,512,512);for(let n=0;n<240;n++){t.fillStyle=`rgba(110,85,45,${ce(n+2)*.12})`;let s=ce(n)*dt,r=90+ce(n+3)*170;t.fillRect(256+Math.cos(s)*r,256+Math.sin(s)*r,1+ce(n+5)*5,1+ce(n+6)*3)}[[52,330,17],[420,62,12],[404,442,19]].forEach(([n,s,r],a)=>{t.fillStyle="#23262B",t.beginPath();for(let l=0;l<14;l++){let o=l/14*dt,c=r*(.65+ce(l+a*7)*.6);t.lineTo(n+Math.cos(o)*c,s+Math.sin(o)*c)}t.fill()}),t.fillStyle="#3A0403",t.font=`400 ${e>9?340:490}px ${nn}`,t.textAlign="center",t.textBaseline="middle",[...String(e)].forEach((n,s,r)=>zx(t,n,256+(s-(r.length-1)/2)*190,262,r.length>1?210:290)),this.dkT.needsUpdate=!0,this.deckel.visible=!0,this.dk.x.z=0,this.dk.x.v=-9,this.dk.h.z=-1.02}deckelHoch(){this.dk.h.z=0}greif(e){this.halt=e}inHand(e){e.stelle(this.t);let t=e.arme[1].hand;return t.updateWorldMatrix(!0,!1),t.localToWorld(Z(-.02,.2,.12))}wirf(e,t){this.flug={t0:this.t,d:.38,von:this.halt===e?this.inHand(e):e.wurzel.position.clone().add(Z(.82,1.5,1.3)),ziel:t},this.halt=null}platsch(){let e=this.flug.ziel;this.tomate.visible=!1,this.flug=null;let t=new Be;t.position.set(e.x,e.y,.05);let n=(d,p,u,x=1)=>{if(Math.abs(e.x+d)>2.76||Math.abs(e.y+p)>.9)return null;let g=W(new je(u,20,14),this.saft,d,p,0);return g.scale.set(1,x,.3),t.add(g),g},s=170,r=16,a=[],l=[],o=d=>{let p=.22+.05*Math.sin(d*2+1)+.03*Math.sin(d*5);for(let u=0;u<19;u++){let x=ce(u*3.1)*dt,g=Math.abs((d-x+9.425)%dt-we);p+=(.02+ce(u+4)**3*.2)*Math.exp(-g*g*(60+ce(u+2)*190))}return p};for(let d=0;d<=r;d++)for(let p=0;p<s;p++){let u=p/s*dt,x=d/r,g=o(u)*x,m=Math.cos(u)*g,S=Math.sin(u)*g;a.push(m,S,.006+.03*Math.sqrt(1-x**6)*(.3+1.3*sn(m*11+9,S*11+9)))}for(let d=0;d<r;d++)for(let p=0;p<s;p++){let u=(p+1)%s,x=d*s+p,g=d*s+u;l.push(x,x+s,g,g,x+s,g+s)}let c=new Ct;c.setAttribute("position",new Qe(a,3)),c.setIndex(l),c.computeVertexNormals(),t.add(W(c,this.saft));for(let d=0;d<34;d++){let p=ce(d+40)*dt,u=.3+ce(d+7)**1.6*.62;n(Math.cos(p)*u,Math.sin(p)*u,.008+ce(d+8)**2*.035)}let h=new st({color:"#C99A4A",roughness:.4});for(let d=0;d<12;d++){let p=ce(d+60)*dt,u=ce(d+3)*.22,x=W(new je(.013,9,7),h,Math.cos(p)*u,Math.sin(p)*u,.035);x.scale.set(1,1.7,.6),x.rotation.z=p,t.add(x)}this.nasen=[0,1,2].map(d=>{let p=n(-.12+d*.11,-.1,.026);return p.userData={v:.07+ce(d+2)*.16,y:-.1},p}),this.flecken.add(t),this.fleck={g:t,t0:this.t},this.tf.rx.v-=1.5,this.tf.rz.v+=(e.x>0?-1:1)*.5,this.wackel.v+=5,this.pendel.v+=.12,this.hinten.schreck=this.t;let f=this.brett.localToWorld(Z(e.x,e.y,.1));for(let d=0;d<60;d++){let p=Ft()*dt,u=1+Ft()*3;this.tropfen.teile.push({t:this.t,p:f.clone(),v:Z(Math.cos(p)*u,Math.sin(p)*u+1.2,.8+Ft()*2.4),s:.25+Ft()**2*1.3,w:0,r:0})}}knall(e,t,n,s,r=e){this.hinten.jubel.z=1.5;for(let a=0;a<s;a++){let l=a%4===0,o=Ft()+Ft()-1,c=15+13*Math.pow(Ft(),.8),h=l?r+(Ft()-.5)*3:e+o*2.1,f=l?.72+Ft()*.6:n-.1+(Ft()-.5)*.7,d={t:this.t+Ft()*Ft()*.12,p:Z(e+o*.2,t,n),v:Z((h-e)*8,c*(l?.85:1),(f-n)*8),s:.75+Ft()*.5,g:15+Ft()*11,w:4+Ft()*9,konf:!0,r:Ft()*dt},p=.3,u=14;for(let g=0;g<24;g++){let m=(p+u)/2;Uc(d,m).y>.03?p=m:u=m}let x=Uc(d,u);x.z>.62&&x.z<1.42&&Math.abs(x.x)<4.6&&(d.liegt=u),this.konf.teile.push(d)}}blick(e,t){let n=this.kam[t],s={p:Z(...n.p),z:Z(...n.z),s:Z(...n.scharf||n.z),f:n.f,b:n.blende||2.6};if(n.zu&&s.p.lerp(s.z,Math.min(.2,Math.max(0,e-n.t)*n.zu)),n.schnitt||!t)return s;let r=this.blick(e,t-1),a=is((e-n.t)/n.d);return s.p.lerpVectors(r.p,s.p.clone(),a),s.z.lerpVectors(r.z,s.z.clone(),a),s.s.lerpVectors(r.s,s.s.clone(),a),s.f=wt(r.f,s.f,a),s.b=wt(r.b,s.b,a),s}kamera(e,t){let n=this.blick(e,t),s=this.wackel.x,r=(l,o)=>rt(e*l,o)-.5,a=this.k;return a.fov=n.f,a.position.copy(n.p).add(Z(r(.45,2)*.16,r(.5,5)*.1+s*.05,0)),a.lookAt(n.z.clone().add(Z(r(.7,8)*.05,r(.8,11)*.04-s*.03,0))),a.rotateZ(r(.4,14)*.008+s*.004),a.updateProjectionMatrix(),a.updateMatrixWorld(),n}licht(e,t){let n=Math.max(0,this.strom.x)*(1+.03*(rt(e*9,3)-.5)),s=Math.max(0,this.himmel.x);Bn.uStrom.value=n,Bn.uHimmel.value=s,this.lampen.forEach(m=>{m.intensity=m.userData.i*(m.userData.himmel?s:n)});let r=this.birneLicht.position.copy(this.birneOrt);if(r.x+=this.pendel.x*7,t){let m=t.i*2.39996,S=Math.sqrt((t.i+.5)/t.n)*.3;r.x+=Math.cos(m)*S,r.y+=Math.sin(m)*S}Bn.uBirne.value.copy(r),this.birneLicht.target.position.x=.1+this.pendel.x*3,Bn.uSaat.value=t?t.i+Math.round(e*24)%8*t.n:this.ruhig?this.zaehl=((this.zaehl||0)+1)%64:0,this.puppen.forEach((m,S)=>{m.kopf.updateWorldMatrix(!0,!1),m.kopf.localToWorld(Bn.uKopf.value[S].set(0,.5,.1))}),this.hinten.fensterLicht.value=1.55*s;let a=t?t.e:this.kam.reduce((m,S,M)=>S.t<=e?M:m,0),l=this.vorher,o=l?e-l.t:0,c=l&&l.i===a&&o>1e-5&&o<.1,h=this.beU,f=this.k,d=m=>m.copy(f.projectionMatrix).multiply(f.matrixWorldInverse),p=.42/24/(t?t.n:1);c?h.vor.value.copy(l.vp):(this.kamera(e-p,a),d(h.vor.value));let u=this.kamera(e,a),x=d(new ut);if(h.zur.value.copy(x).invert(),h.auge.value.copy(f.position),this.lampe.children[0].getWorldPosition(this.pRaum.uniforms.lp.value),this.ruhig||this.proben){let m=[];this.puppen.forEach(b=>{m.push(b.key==="kroko"?[b.kopf,Z(0,.5,.4),1.5]:[b.kopf,Z(0,.55,.15),1.1],[b.arme[0].hand,Z(0,0,0),.32],[b.arme[1].hand,Z(0,0,0),.32]),b.kelle.visible&&m.push([b.kelle,Z(0,1.06,.04),.47])}),this.tomate.visible&&m.push([this.tomate,Z(0,0,0),.28]),this.deckel.visible&&m.push([this.deckel,Z(0,-.75,0),.76]),m.push([this.brett,Z(0,0,0),-2.9]);let S=new Map,M=[];m.forEach(([b,v,E])=>{b.updateWorldMatrix(!0,!1);let _=b.matrixWorld.clone();S.set(b,_);let y=c&&l.m.get(b);if(!y)return;let A=Z(Math.abs(E)*.7,0,0).add(v),T=v.clone().applyMatrix4(_),C=T.distanceTo(v.clone().applyMatrix4(y))+A.clone().applyMatrix4(_).distanceTo(A.clone().applyMatrix4(y));C>.0015&&M.push({w:T,q:E,wv:C,d:y.clone().multiply(_.clone().invert())})}),M.sort((b,v)=>v.wv-b.wv).slice(0,this.NB).forEach((b,v)=>{h.kugel.value[v].set(b.w.x,b.w.y,b.w.z,b.q),h.delta.value[v].copy(b.d)}),h.anz.value=Math.min(M.length,this.NB),this.bewegt=M.length>0||x.elements.some((b,v)=>Math.abs(b-h.vor.value.elements[v])>2e-4*(1+Math.abs(b))),this.vorher={t:e,i:a,vp:x.clone(),m:S},this.pBew&&(this.pBew.uniforms.vz.value=c?p/o:1),this.pRuhe&&(this.pRuhe.uniforms.frisch.value=c?0:1)}if(t||this.ruhig){let m=t?t.i:this.zaehl%8,S=(v,E)=>{let _=1,y=0;for(v++;v>0;v=Math.floor(v/E))_/=E,y+=_*(v%E);return y-.5},M=this.A,b=t?3.3:2;f.projectionMatrix.elements[8]+=S(m,2)*b/M.width,f.projectionMatrix.elements[9]+=S(m,3)*b/M.height}let g=this.pRaum.uniforms;g.fo.value=Math.max(2,-u.s.clone().applyMatrix4(f.matrixWorldInverse).z-.35),g.bl.value=u.b,h.tf.value=Math.tan(f.fov*we/360),this.pBild.uniforms.t.value=Math.floor(e*24)%97,this.istWarm||this.warm()}ton(e,t,n,s={}){this.tonliste.push({t:e,art:t,ort:n,...s})}bei(e,t){this.plan.push({t:e,f:t}),this.plan.sort((n,s)=>n.t-s.t)}schritt(e){for(this.t+=e;this.plan.length&&this.plan[0].t<=this.t;)this.plan.shift().f(this);this.auf.schritt(e),this.wackel.schritt(e),this.pendel.schritt(e),this.strom.schritt(e),this.himmel.schritt(e);for(let t in this.tf)this.tf[t].schritt(e);this.deckel.visible&&(this.dk.dr.v-=this.dk.x.v*e*1.4,this.dk.x.schritt(e),this.dk.h.schritt(e),this.dk.dr.schritt(e)),this.puppen.forEach(t=>t.schritt(e)),this.hinten.schritt(e,this.t),this.mehr&&this.mehr.schritt(e),this.blasen.forEach(t=>{t.g.visible&&(this.t>t.ab&&(t.y.z=-3),t.y.schritt(e),t.w.v+=t.y.v*e*.5,t.w.schritt(e),this.t>t.ab&&t.y.x<-2.7&&(t.g.visible=!1))}),this.flug&&this.t>=this.flug.t0+this.flug.d&&this.platsch()}bild(e){let t=this.t;this.staubU.t.value=t,this.staubU.h.value=this.A.height,(!e||!e.i)&&this.hinten.malen(t),(Math.abs(this.auf.v)>.0015||this.auf.z!==this.vz)&&(this.vorhang(),Math.abs(this.auf.v)<=.0015&&(this.vz=this.auf.z)),this.puppen.forEach(l=>l.stelle(t)),this.tafel.position.set(-.43,4.81+this.tf.y.x,.5),this.tafel.rotation.set(this.tf.rx.x,0,.012+this.tf.rz.x+(rt(t*.4)-.5)*.012);let n=.035+(rt(t*.35,7)-.5)*.06+this.tf.rz.x*.2;if(this.waage.rotation.z=n,this.dosen.forEach((l,o)=>{l.rotation.z=-n+(rt(t*.5,o+3)-.5)*.05}),this.lampe.rotation.z=(rt(t*.3,9)-.5)*.02+this.pendel.x,this.motten.forEach((l,o)=>{let c=t*(3.1+o*.9)+o*2,h=.32+.2*rt(t*.9,o+40);l.position.set(Math.cos(c)*h,Math.sin(c*1.27+o)*h*.8-.05,Math.sin(c)*h),l.rotation.set(.6,c,.4*Math.sin(c)),l.children.forEach((f,d)=>{f.rotation.y=(d?1:-1)*1.1*Math.sin(t*70+o)})}),this.blasen.forEach((l,o)=>{l.g.position.set(l.x+(l.dx||0),l.h+l.y.x+(rt(t*.8,o+50)-.5)*.03,.3),l.g.rotation.z=[.05,-.04,.06][o]+l.w.x*.16}),this.deckel.position.set(-3.62-this.dk.x.x,3.86+this.dk.h.x,1.3),this.deckel.rotation.set(-.1,-this.dk.x.x*.25,-this.dk.dr.x*.28),this.halt&&(this.tomate.visible=!0,this.tomate.position.copy(this.inHand(this.halt)),this.tomate.rotation.set(.3,.4,-.2)),this.flug){let l=nt((t-this.flug.t0)/this.flug.d),o=this.brett.localToWorld(Z(this.flug.ziel.x,this.flug.ziel.y,.15));this.tomate.visible=!0,this.tomate.position.lerpVectors(this.flug.von,o,l),this.tomate.position.y+=Math.sin(l*we)*.4,this.tomate.position.z+=Math.sin(l*we)*.5,this.tomate.rotation.set(t*17,t*9,0)}if(this.fleck){let l=t-this.fleck.t0,o=1+.3*Math.exp(-l*13)*Math.cos(l*34)-Math.exp(-l*70);this.fleck.g.scale.set(o,o,1),this.nasen.forEach(c=>{let h=.23*(1-Math.exp(-c.userData.v*2*l));c.position.y=c.userData.y-h/2,c.scale.y=1+h*15})}let s=new ut,r=new xn,a=new Xn;[this.tropfen,this.konf].forEach(l=>{l.m.count=Math.min(l.n,l.teile.length),l.teile.slice(-l.n).forEach((o,c)=>{let h=Math.max(0,t-o.t),f=.5,d=(1-Math.exp(-h*f))/f,u=o.konf?Uc(o,o.liegt?Math.min(h,o.liegt):h):Z(o.p.x+o.v.x*d,o.p.y+o.v.y*d-8*h*h/2,o.p.z+o.v.z*d);o.liegt&&h>=o.liegt?a.set(-we/2+.25*Math.sin(o.r*5),0,o.r):a.set(h*o.w+o.r,h*o.w*.7,o.r),r.setFromEuler(a);let x=t<o.t?0:o.s;s.compose(u,r,Z(x,x,x)),l.m.setMatrixAt(c,s)}),l.m.instanceMatrix.needsUpdate=!0}),this.mehr&&this.mehr.stelle(t),this.licht(t,e),this.zeichne(e)}};var jy=Math.PI*2,il=i=>440*2**((i-69)/12),Bc=(i,e,t)=>Math.min(t,Math.max(e,i));function od(i,e,{start:t=i.currentTime,blick:n=null,laut:s=1,ziel:r=i.destination,dauer:a=30}={}){let l=11,o=()=>(l=l*16807%2147483647)/2147483647,c=(P,N)=>P+(N-P)*o(),h=i.sampleRate,f=(P,N)=>{let U=i.createBuffer(1,Math.ceil(P*h),h),O=U.getChannelData(0);for(let q=0;q<O.length;q++)O[q]=N(q/h,q);return U},d=f(2.5,()=>o()*2-1),p=0,u=f(4,()=>(p=(p+(o()*2-1)*.06)*.985)*2.6),x=i.createGain(),g=i.createDynamicsCompressor(),m=i.createGain(),S=i.createConvolver(),M=i.createGain();g.threshold.value=-9,g.ratio.value=12,g.knee.value=6,g.attack.value=.002,g.release.value=.12,m.gain.value=.9*s;{let P=Math.ceil(.9*h),N=i.createBuffer(2,P,h);for(let U=0;U<2;U++){let O=N.getChannelData(U),q=0;for(let F=0;F<P;F++){let X=F/h;q+=(o()*2-1-q)*(.5-.36*X),O[F]=q*Math.exp(-X*7.5)*(X<.008?X/.008:1)}}S.buffer=N}M.gain.value=.3,x.connect(g),M.connect(S),S.connect(g),g.connect(m),m.connect(r);let b=(P,N)=>{if(!n||!P)return{pan:0,g:1};let U=n(N),O=typeof P=="function"?P(N):P,q=U.z.x-U.p.x,F=U.z.z-U.p.z,X=Math.hypot(q,F)||1,se=[-F/X,q/X],pe=[O[0]-U.p.x,O[1]-U.p.y,O[2]-U.p.z],me=Math.hypot(...pe);return{pan:Bc((pe[0]*se[0]+pe[2]*se[1])/me*2.6,-.85,.85),g:14/(6+me)}},v=(P,N,U=1,O=.5)=>{let q=i.createGain(),F=i.createStereoPanner(),X=i.createGain(),se=b(N,P);return q.gain.value=U*se.g,F.pan.value=se.pan,X.gain.value=O,q.connect(F),F.connect(x),F.connect(X),X.connect(M),q},E=(P,N,U,O)=>{let q=i.createGain(),F=i.createStereoPanner(),X=i.createGain();return q.gain.value=U,F.pan.value=b(N,P).pan,X.gain.value=O,q.connect(F),F.connect(g),F.connect(X),X.connect(M),q},_=(P,N,U,O,q)=>{let F=i.createOscillator();return F.type=P,F.frequency.setValueAtTime(N,U),F.connect(q),F.start(U),F.stop(U+O),F},y=(P,N,U,O,q=1)=>{let F=i.createGain();return F.gain.setValueAtTime(0,N),F.gain.linearRampToValueAtTime(q,N+U),F.gain.exponentialRampToValueAtTime(8e-4*Math.max(.05,q),N+U+O),F.gain.setValueAtTime(0,N+U+O+.001),F.connect(P),F},A=(P,N,U,O=.8)=>{let q=i.createBiquadFilter();return q.type=N,q.frequency.value=U,q.Q.value=O,q.connect(P),q},T=(P,N,U,O=d,q=1)=>{let F=i.createBufferSource();return F.buffer=O,F.loop=!0,F.playbackRate.value=q,F.connect(P),F.start(N,c(0,1.5)),F.stop(N+U),F},C=(P,N)=>{let U=i.createGain();return U.gain.value=N,U.connect(P),U},L=(P,N,U,O=.9,q=.2)=>{[[1,1],[2.004,.45],[3.013,.22],[4.03,.1],[5.06,.05]].forEach(([F,X])=>[-1,1].forEach(se=>_("sine",il(U)*F*2**(se*(5+U*7%9)/1200),N,O*1.4/F**.4+.05,y(P,N,.003,O*1.3/F**.5,q*X*.6)))),T(A(y(P,N,.001,.03,q*.7),"bandpass",1900,1.2),N,.05)},D=(P,N,U,O=.3,q=.1,F=6)=>{let X=i.createGain();X.gain.setValueAtTime(0,N),X.gain.linearRampToValueAtTime(q,N+.025),X.gain.setValueAtTime(q*.85,N+O*.7),X.gain.linearRampToValueAtTime(0,N+O),X.connect(P);let se=A(X,"bandpass",1150,1.6),pe=A(X,"bandpass",2600,2.2);[0,9].forEach(me=>{let Xe=_("sawtooth",il(U)*2**(me/1200),N,O+.02,se);Xe.connect(pe);let ze=i.createOscillator(),at=i.createGain();ze.frequency.value=F,at.gain.value=il(U)*.012,ze.connect(at),at.connect(Xe.frequency),ze.start(N),ze.stop(N+O+.02)}),T(A(C(X,.06),"bandpass",3800,.7),N,O)},B=(P,N,U=520,O=.16,q=.22)=>{[1,1.52,2.27,3.41,4.6].forEach((F,X)=>_(X?"sine":"triangle",U*F*c(.99,1.01),N,q+.05,y(P,N,.001,q/(1+X*.45),O/(1+X*.8)))),T(A(y(P,N,.001,.035,O),"highpass",2500),N,.06)},V=(P,N,U=85,O=.5,q=.2)=>{_("sine",U*1.9,N,q+.05,y(P,N,.002,q,O)).frequency.exponentialRampToValueAtTime(U,N+.05),T(A(y(P,N,.001,.05,O*.5),"lowpass",700),N,.08)},K=(P,N,U,O,q,F=.2)=>{let X=i.createGain();X.gain.setValueAtTime(0,N),X.gain.linearRampToValueAtTime(F,N+U*.55),X.gain.linearRampToValueAtTime(0,N+U),X.connect(P);let se=A(X,"bandpass",O,1.1);se.frequency.setValueAtTime(O,N),se.frequency.exponentialRampToValueAtTime(q,N+U*.6),se.frequency.exponentialRampToValueAtTime(O,N+U),T(se,N,U+.02)},Y=(P,N,U=1,O=1)=>{[[168,.16,.75],[415,.075,.5],[903,.04,.32],[1730,.022,.2]].forEach(([q,F,X])=>{_("sine",q*U*1.12,N,F+.06,y(P,N,8e-4,F,X*O)).frequency.exponentialRampToValueAtTime(q*U,N+.02)}),T(A(y(P,N,5e-4,.014,.9*O),"bandpass",2300,.8),N,.03)},ae=(P,N,U=1)=>{T(A(y(P,N-.045,5e-4,.016,.5),"bandpass",3900,3),N-.045,.03);let O=_("sine",250*U,N,.16,y(P,N,.002,.1,1.1));O.frequency.exponentialRampToValueAtTime(720*U,N+.045),O.frequency.exponentialRampToValueAtTime(480*U,N+.11),T(A(y(P,N,8e-4,.03,.8),"bandpass",1300*U,1.4),N,.05),T(A(y(P,N+.02,.015,.32,.16),"highpass",5200),N+.02,.4)},ee=(P,N,U,O=.3,q=.2)=>{let F=il(U),X=i.createGain();X.gain.setValueAtTime(0,N),X.gain.linearRampToValueAtTime(q,N+.045),X.gain.setValueAtTime(q*.85,N+O*.75),X.gain.linearRampToValueAtTime(0,N+O),X.connect(P),_("sine",F*.97,N,O+.02,X).frequency.linearRampToValueAtTime(F,N+.06),_("sine",F*3.02,N,O+.02,C(X,.05)),T(A(C(X,2.4),"bandpass",F,9),N,O),T(A(C(X,.22),"bandpass",2600,.6),N,O)},le={ruhe:[[0,.12,2,3],[.17,.34,5,-2]],zwei:[[0,.2,5,3],[.3,.34,1,-4]],fuenf:[[0,.1,2],[.15,.1,4],[.3,.1,5],[.45,.1,4],[.6,.34,2,-5]],schreck:[[0,.24,8,15]],boah:[[0,.4,3,12]],tja:[[0,.12,2,1],[.2,.42,0,-6]],murmel:[[0,.1,0],[.16,.1,2],[.32,.1,0],[.48,.16,1,-2]],lies:[[0,.09,2],[.14,.09,4],[.28,.09,3],[.42,.16,5,2]],null:[[0,.5,2,-9]],null2:[[0,.13,4,1]],na:[[0,.24,0,7]],zack:[[0,.22,2,12]],hallo:[[0,.13,0,2],[.18,.13,4,5],[.36,.4,7,12]],huch:[[0,.2,7,15]],oh:[[0,.32,5,0]],ohoh:[[0,.18,5,5],[.28,.34,1,-1]],drei1:[[0,.24,5,7]],drei2:[[0,.28,7,10]],drei3:[[0,.16,9,9],[.2,.16,9,9],[.4,.55,12,14]],hicks:[[0,.09,6,19]]},xe=(P,N,U,O,q,F)=>{P.frequency.setValueAtTime(N*2**(U/12),q),P.frequency.exponentialRampToValueAtTime(N*2**(O/12),q+F)},Re=(P,N,U,O,q=.018)=>{let F=i.createGain();return F.gain.setValueAtTime(0,N),F.gain.linearRampToValueAtTime(O,N+q),F.gain.setValueAtTime(O*.8,N+U*.7),F.gain.linearRampToValueAtTime(0,N+U),F.connect(P),F},We=(P,N,U,O,q)=>{P.frequency.setValueAtTime(O,N),P.frequency.exponentialRampToValueAtTime(q,N+U*.4),P.frequency.exponentialRampToValueAtTime(O,N+U)},te={kroko:(P,N,U,O,q)=>{let F=Re(P,N,U,.9,.03),X=A(F,"lowpass",300,5),se=A(C(F,.5),"peaking",1100,2);We(X,N,U,230,1250),se.gain.value=8;let pe=_("sawtooth",73,N,U+.02,X),me=_("sawtooth",73,N,U+.02,X);pe.connect(se),xe(pe,73.4,O,q,N,U),xe(me,73.9,O,q,N,U),T(A(C(F,.05),"bandpass",700,1),N,U)},oma:(P,N,U,O,q)=>{let F=Re(P,N,U,.5,.012),X=A(F,"bandpass",2300,2.2),se=A(F,"bandpass",1150,3),pe=_("square",600,N,U+.02,X);pe.connect(se);let me=560;pe.frequency.setValueAtTime(me*.7,N),pe.frequency.exponentialRampToValueAtTime(me*2**(O/12)*1.12,N+U*.3),pe.frequency.exponentialRampToValueAtTime(me*2**(q/12),N+U);let Xe=_("sine",31,N,U+.02,C(pe.frequency,26));T(A(C(F,.3),"highpass",3e3),N,U),T(A(y(P,N+U,.01,.1,.1),"bandpass",2600,1),N+U,.12)},koenig:(P,N,U,O,q)=>{let F=Re(P,N,U,.5,.008),X=A(F,"bandpass",1050,1.4),se=A(F,"bandpass",2700,2),pe=_("sawtooth",220,N,U+.02,X);pe.connect(se),xe(pe,196,O,q,N,U);let me=_("square",42,N,U+.02,C(pe.frequency,11));T(A(C(F,.12),"bandpass",3600,.8),N,U),T(A(y(P,N,.001,.02,.3),"bandpass",1500,1),N,.03)}},De={keller:(P,N)=>{let U=v(P,null,.05,0),O=He(U,P,N.d);T(A(O,"lowpass",240),P,N.d,u)},brumm:(P,N)=>{let U=_e(P,N,.012),O=i.createGain();O.connect(U),[100,200,300,500,700].forEach((q,F)=>_(F>1?"square":"sine",q,P,N.d,(()=>{let X=i.createGain();return X.gain.value=[1,.55,.12,.05,.03][F],X.connect(O),X})())),(N.verlauf||[]).forEach(([q,F])=>O.gain.setTargetAtTime(F,t+q,.012))},bahn:(P,N)=>{let U=_e(P,N,.05);for(let O=0;O<N.d;O+=.34)[0,.075].forEach(q=>{B(U,P+O+q,900+130*(q>0),.05,.05),T(A(y(U,P+O+q,.002,.05,.12),"bandpass",420,2),P+O+q,.07)})},fussball:(P,N)=>{let U=_e(P,N,.012);T(A(A(U,"bandpass",900,.7),"highpass",400),P,N.d,u,2.4)},waesche:(P,N)=>{let U=_e(P,N,.06);for(let O=0;O<N.d;O+=1.2)T(A(y(U,P+O,.2,.5,.5),"lowpass",500),P+O,.8,u),V(U,P+O+.5,60,.25,.15)},strasse:(P,N)=>{let U=_e(P,N,.07);T(A(U,"bandpass",520,.5),P,N.d,u,1.5);for(let O=0;O<6;O++){let q=P+c(.1,N.d-.3),F=c(3100,4300);for(let X=0;X<3;X++)_("sine",F,q+X*.09,.07,y(U,q+X*.09,.01,.05,.22)).frequency.linearRampToValueAtTime(F*1.18,q+X*.09+.05)}},laken:(P,N)=>{let U=v(P,N.ort,.5);K(U,P,.85,500,1700,.3);for(let O=0;O<9;O++)B(U,P+.05+O*.075+c(0,.03),c(1900,2700),.025,.05)},plopp:(P,N)=>{let U=v(P,N.ort,.5);_("sine",170,P,.2,y(U,P,.004,.13,.5)).frequency.exponentialRampToValueAtTime(N.ab?90:430,P+.11),K(U,P,.18,700,1500,.12)},pappe:(P,N)=>{let U=v(P,N.ort,1.1,.8);V(U,P,72,.85,.22),T(A(y(U,P,.001,.11,.8),"bandpass",950,.7),P,.16),T(A(y(U,P+.012,.002,.22,.25),"bandpass",380,1.4),P,.3),[.16,.31,.43].forEach((O,q)=>T(A(y(U,P+O,.002,.05,.16/(q+1)),"bandpass",700,1),P+O,.07))},seil:(P,N)=>{let U=v(P,N.ort,.3);for(let O=0;O<12;O++)T(A(y(U,P+O*.027,.001,.018,.3),"bandpass",1500+O*60,5),P+O*.027,.03)},kelle:(P,N)=>{let U=v(P,N.ort,.5);K(U,P+.02,.2,500,2300,.35),B(U,P+.24,300,.07,.07),T(A(y(U,P+.24,.001,.05,.45),"bandpass",1300,2),P+.24,.07)},flacker:(P,N)=>{let U=v(P,N.ort,.15);for(let O=0;O<5;O++)T(A(y(U,P+c(0,.07),5e-4,.012,c(.2,.6)),"highpass",2600),P,.1);B(U,P,3100,.03,.05)},kram:(P,N)=>{let U=v(P,N.ort,.4);for(let O=0;O<6;O++){let q=P+O*.04+c(0,.02);T(A(y(U,q,.002,.04,.3),"bandpass",c(500,1400),2),q,.05)}},matsch:(P,N)=>{let U=v(P,N.ort,.4);for(let O=0;O<3;O++){let q=P+O*.05;_("sine",c(260,420),q,.06,y(U,q,.004,.045,.3)).frequency.exponentialRampToValueAtTime(130,q+.05)}},wurf:(P,N)=>K(v(P,N.ort,.7),P,.34,450,2600,.5),platsch:(P,N)=>{let U=v(P,N.ort,1.1,.7);V(U,P,95,.7,.13),T(A(y(U,P,.001,.12,.8),"lowpass",1800),P,.16);for(let O=0;O<16;O++){let q=P+.02+c(0,.3)*o(),F=c(300,1300);_("sine",F,q,.05,y(U,q,.002,.035,.16)).frequency.exponentialRampToValueAtTime(F*1.7,q+.035)}for(let O=0;O<4;O++){let q=P+.55+O*.33+c(0,.1);_("sine",900,q,.05,y(U,q,.001,.04,.05)).frequency.exponentialRampToValueAtTime(1500,q+.04)}},beben:(P,N)=>{let U=v(P,N.ort,.5);for(let O=0;O<N.d/.032;O++){let q=O*.032/N.d;B(U,P+O*.032+c(0,.006),380+q*190,.025+.09*q*q,.05)}},knall:(P,N)=>{let U=v(P,N.ort,1.1,.9);V(U,P,110,.9,.16),T(A(y(U,P,6e-4,.07,1),"highpass",900),P,.1),T(A(y(U,P+.05,.1,1.1,.12),"bandpass",5200,.8),P+.05,1.4)},deckel:(P,N)=>{let U=v(P,N.ort,.5);K(U,P,.7,300,1100,.4);for(let O=0;O<3;O++)_("triangle",1250,P+.1+O*.2,.16,y(U,P+.1+O*.2,.03,.11,.05)).frequency.linearRampToValueAtTime(1540,P+.24+O*.2)},scheppern:(P,N)=>{let U=v(P,N.ort,.9,1);[311,498,742,1130,1617,2240,3105].forEach((O,q)=>[0,1.7].forEach(F=>_("sine",O+F*(1+q*.3),P,2.2/(1+q*.35),y(U,P,.001,1.9/(1+q*.4),.2/(1+q*.45))))),T(A(y(U,P,.001,.04,.6),"bandpass",2400,1),P,.06)},klopf:(P,N)=>{let U=v(P,N.ort,.7);V(U,P,130,.6,.09),T(A(y(U,P,.001,.04,.5),"bandpass",620,2),P,.06)},pfoten:(P,N)=>{let U=v(P,N.ort,.5);for(let O=0,q=0;O<N.d;O+=.068+.05*(O/N.d)**2,q++)T(A(y(U,P+O,.001,.018,.3+.1*(q%2)),"bandpass",2300+500*(q%3),3),P+O,.03),V(U,P+O,190,.09,.03)},wecker:(P,N)=>{let U=v(P,N.ort,N.fern?1.3:2.2,.7),O=A(U,"lowpass",N.fern?2300:3400,.6),q=A(O,"peaking",420,1);q.gain.value=7;for(let F=0,X=0;F<N.d;F+=.0545,X++)[1,2.41,3.88,5.3].forEach((se,pe)=>_("sine",(X%2?1180:1310)*se,P+F,.2,y(q,P+F,.001,.16/(1+pe*.5),.17/(1+pe*.9))));T(A(y(q,P,.02,N.d,.12),"bandpass",160,1.4),P,N.d)},wuff:(P,N)=>{let U=v(P,N.ort,.6),O=y(U,P,.012,.13,.5),q=A(O,"bandpass",900,1.2),F=_("sawtooth",300,P,.16,q);F.frequency.linearRampToValueAtTime(620,P+.05),F.frequency.exponentialRampToValueAtTime(330,P+.15)},stimme:(P,N)=>{let U=v(P,N.ort,(N.g||.8)*.85,.4);le[N.wort].forEach(([O,q,F,X=F-2])=>te[N.wer](U,P+O,q,F,X))},punkte:(P,N)=>{let U=N.takt||.3;if(!N.n){let F=x.gain;F.setValueAtTime(1,P),F.linearRampToValueAtTime(1e-4,P+.05),F.setValueAtTime(1e-4,P+.62),F.linearRampToValueAtTime(1,P+.95);let X=E(P,[1.5,3,-3],.34,1.6);_("sine",780,P+.3,.09,y(X,P+.3,.001,.07,.7)).frequency.exponentialRampToValueAtTime(1650,P+.355);return}let O=v(P,N.ort,N.wer==="koenig"?.75:1.15,.8);for(let F=0;F<N.n;F++){let X=P+F*U;N.wer==="koenig"?ae(O,X,1+F*.16):N.wer==="oma"?[2350,5230,8100].forEach((se,pe)=>_("sine",se*(1+F*.06),X,.9,y(O,X,8e-4,.7/(1+pe),.22/(1+pe*1.4)))):Y(O,X,1-F*.06,.9+F*.15)}let q=P+N.n*U;if(N.wer==="kroko")for(let F=0;F<5;F++)B(O,q-U+.05+F*.034,1500+F*90,.05/(F+1),.03);if(N.wer==="koenig")for(let F=0;F<N.n;F++)[0,.19,.3,.36,.395].forEach((X,se)=>B(O,q+.1+F*.17+X,3300+F*280,.07/(1+se*.6),.06))},auslauf:(P,N)=>{let U=v(P,N.ort,.5,.8),O=0,q=.15;for(let F=0;O<1.25;F++)B(U,P+O,640+F%2*85+F*5,.085*(1-O/1.9),.055),T(A(y(U,P+O,.001,.025,.12),"bandpass",2100,1.5),P+O,.04),O+=q,q=Math.max(.021,q*.9)},flaschen:(P,N)=>{let U=v(P,[2.4,1,-1],(N.g||.7)*1.6,.7),O=60/(N.bpm||150);N.noten.forEach(([q,F,X=.5])=>[].concat(F).forEach(se=>ee(U,P+q*O+c(0,.012),se,X*O,.16)))},noten:(P,N)=>{let U=v(P,[-1,2,-5],(N.g||.75)*2.1,.7),O=60/(N.bpm||132);(N.klavier||[]).forEach(([q,F,X=.8])=>[].concat(F).forEach(se=>L(U,P+q*O+c(0,.012),se,X,.2))),(N.kamm||[]).forEach(([q,F,X=.5])=>D(U,P+q*O,F,X*O,.13)),(N.dose||[]).forEach(([q,F=520,X=.12])=>B(U,P+q*O+c(0,.008),F,X,.14)),(N.trommel||[]).forEach(q=>V(U,P+q*O,78,.4,.16))}},He=(P,N,U)=>{let O=i.createGain();return O.gain.setValueAtTime(0,N),O.gain.linearRampToValueAtTime(1,N+.25),O.gain.setValueAtTime(1,Math.max(N+.25,N+U-.35)),O.gain.linearRampToValueAtTime(0,N+U),O.connect(P),O},_e=(P,N,U)=>{let O=i.createGain(),q=i.createStereoPanner();O.connect(q),q.connect(x);let F=Math.max(2,Math.ceil(N.d*24)),X=new Float32Array(F),se=new Float32Array(F);for(let pe=0;pe<F;pe++){let me=pe/(F-1)*N.d,Xe=b(N.ort,N.t+me);X[pe]=U*(N.g||1)*Xe.g*Bc(me/.3,0,1)*Bc((N.d-me)/.3,0,1),se[pe]=Xe.pan}return O.gain.setValueCurveAtTime(X,P,N.d),q.pan.setValueCurveAtTime(se,P,N.d),O};return e.filter(P=>P.t<a).forEach(P=>{if(!De[P.art])throw new Error("Unbekanntes Tonereignis: "+P.art);De[P.art](Math.max(i.currentTime,t+P.t),P.d&&P.t+P.d>a?{...P,d:a-P.t}:P)}),m}var Oc=[[1,2.4,"Willkommen im Keller."],[2.8,4.1,"Also \u2026 im Gericht."],[5,6.2,"Das ist eure Jury."],[6.7,7.8,"Richter Kroko."],[8.2,9.2,"Oma Gerda."],[9.7,10.8,"Und K\xF6nig Kurt."],[11.8,13.4,"Alle drei haben Geschmack."],[14,15.3,"Nur leider keinen guten."],[16.2,18.8,"Jeder von euch schreibt einen Satz ins Handy."],[19.8,22.4,"Die Jury gibt daf\xFCr null bis drei Punkte."],[23,23.8,"Und warum?"],[25.2,26.4,"Sagt sie euch nicht."],[27.2,30.6,"Denn jede Puppe hat eine geheime, v\xF6llig bescheuerte Regel."],[31.2,33.2,"Vielleicht liebt Kroko den Buchstaben K."],[33.9,35.8,"Vielleicht hasst Oma Satzzeichen."],[36.5,37.4,"Und K\xF6nig Kurt \u2026"],[38,39.6,"will einfach nur angeschrien werden."],[41.6,44.4,"Findet ihre Regeln heraus, bevor die anderen es tun."],[45,48,"Und seid lustig! Denn den besten Satz w\xE4hlt ihr selbst."],[48.8,49.9,"Also: Handys raus."],[50.4,51.2,"Gehirn aus."],[52.6,54.2,"Das ist: Die Jury \u2026"],[55,55.9,"spinnt!"]];var Js="K\xE4sekuchen klaut keiner.",Bx=[["D",-3.35,3.72,.62,.78,"#D9C48E","#1B1613"],["I",-2.78,3.66,.44,.8,"#E9E2CE","#7A160C"],["E",-2.2,3.74,.6,.76,"#5B7A62","#F2EBD6"],["J",-1.05,3.62,.92,1.14,"#A8281C","#F6EDD6"],["U",-.02,3.7,.96,1.1,"#E9E2CE","#1B1613"],["R",1.02,3.6,.94,1.16,"#D7A93C","#1B1613"],["Y",2.06,3.68,.98,1.12,"#2C4A5E","#F2EBD6"],["S",-2.95,2.3,1.1,1.4,"#E9E2CE","#A8281C"],["P",-1.78,2.22,1.06,1.44,"#5B7A62","#F6EDD6"],["I",-.8,2.32,.72,1.4,"#D7A93C","#1B1613"],["N",.2,2.2,1.12,1.42,"#A8281C","#F6EDD6"],["N",1.4,2.3,1.1,1.38,"#D9C48E","#2C4A5E"],["T",2.55,2.24,1.08,1.44,"#23262B","#E9C868"]],kc=class{constructor(e){let t=rs(),n=e.sz;this.b=e;let s=new Nt({color:"#8A6A45",roughness:1});this.schilder=Bx.map(([r,a,l,o,c,h,f],d)=>{let p=new Be,u=(v,E,_)=>new fe(v*o/2+(ce(_+d*9)-.5)*.09,E*c/2+(ce(_+d*9+4)-.5)*.09),x=new Un([u(-1,-1,1),u(1,-1,2),u(1,1,3),u(-1,1,4)]),g=320,m=Math.round(320*c/o),S=Kt(g,m,v=>{v.fillStyle=h,v.fillRect(0,0,g,m);for(let _=0;_<420;_++)v.fillStyle=`rgba(${_%2?"255,245,215":"60,40,18"},${ce(_+d*3)*.1})`,v.fillRect(ce(_*1.7+d)*g,ce(_*3.1+d)*m,2+ce(_)*16,1.6);as(v,g,m,5,d*7),v.strokeStyle="rgba(30,18,8,.35)",v.lineWidth=7,v.strokeRect(5,5,g-10,m-10),v.save(),v.translate(g/2,m/2),v.rotate((ce(d+60)-.5)*.12),v.fillStyle=f,v.textAlign="center",v.textBaseline="middle";let E=Math.min(m*.98,g*1.2);v.font=`400 ${E}px ${nn}`,v.fillText(r,0,m*.04,g*.86),v.globalAlpha=.55,v.fillText(r,2.5,m*.04+1.5,g*.86),v.restore()}),M=gt(S);M.repeat.set(1/o,1/c),M.offset.set(.5,.5);let b=new st({map:M,roughness:d%3===2?.45:.9,clearcoat:d%3===2?.3:0});return p.add(W(new Jn(x,{depth:.045,bevelEnabled:!1}),[b,s])),[-.3,.3].forEach((v,E)=>p.add(W(Tt([Z(v*o,c*.42,.03),Z(v*o*.9,2,.02),Z(v*o*.8+(E?.02:-.02),6,0)],.011,10,5),t.garn("#B9A57C")))),p.visible=!1,n.add(p),{g:p,x:a,y0:l,z:2.35+d%2*.09,y:new Pt(6,95,8.5),rz:new Pt(0,34,2.3),ry:new Pt(0,26,3.2)}});{let r=this.handy=new Be,a=Zs(512,1024),l=a.getContext("2d");l.strokeStyle="#17120D",l.lineWidth=26,l.strokeRect(20,20,472,984),as(l,512,1024,9,71),r.add(W(new En(1.52,2.9,.2,5,.09),new st({color:"#2B2622",roughness:.8}),0,0,-.02)),r.add(W(new En(1.44,2.82,.06,4,.03),new st({map:gt(a),roughness:.95}),0,0,.085)),this.schirmC=Kt(640,1080),this.schirmT=gt(this.schirmC),r.add(W($e(new qt(1.2,2.02,24,30),o=>{o.z=.012*Math.sin(o.x*5+o.y*3)+.008*Math.sin(o.y*9)}),new st({map:this.schirmT,roughness:.75,emissive:"#FFFFFF",emissiveMap:this.schirmT,emissiveIntensity:.16}),0,.16,.135)),[-.38,0,.38].forEach((o,c)=>{let h=W($e(new tt(.13,.15,.05,42),f=>{let d=Math.atan2(f.z,f.x),p=1+(f.y<0?.05*Math.cos(d*21):0);f.x*=p,f.z*=p}).rotateX(we/2),c===1?new st({color:"#A8281C",roughness:.35,clearcoat:.5}):t.blech,o,-1.16,.14);h.rotation.z=c,r.add(h)}),r.add(W(new tt(.055,.055,5,16),t.loeffel,.1,-3.8,-.08)),r.add(W(Tt([Z(.55,1.4,0),Z(.6,1.75,.02),Z(.52,2.05,0)],.03,14,8),t.draht)),r.visible=!1,n.add(r),this.hy=new Pt(-5.2,70,10),this.hrz=new Pt(0,40,3),this.tippe("")}this.karten=[["Richter Kroko","hat immer recht, meistens Hunger","#5B7A62",-1.5],["Oma Gerda","h\xF6rt nur, was sie h\xF6ren will","#A8281C",1.18],["K\xF6nig Kurt","hat die Krone selbst gebastelt","#2C4A5E",1.5]].map(([r,a,l,o],c)=>{let h=new Be,f=1024,d=384,p=2.05,u=.77,x=Kt(f,d,S=>{S.drawImage(Zs(f,d),0,0),as(S,f,d,10,90+c*5),S.fillStyle=l,S.save(),S.translate(f/2,128),S.rotate(-.012),S.fillRect(-470,-92,940,176),S.fillStyle="#F6EDD6",S.textAlign="center",S.textBaseline="middle",S.font=`400 136px ${nn}`,S.fillText(r,0,4,880),S.restore(),S.fillStyle="#120E0A",S.textAlign="center",S.textBaseline="middle",S.font=`400 76px ${nn}`,S.fillText(a,f/2,296,f-60)}),g=(S,M,b)=>new fe(S*p/2+(ce(b+c*7)-.5)*.06,M*u/2+(ce(b+c*7+3)-.5)*.06),m=gt(x);return m.repeat.set(1/p,1/u),m.offset.set(.5,.5),h.add(W(new Jn(new Un([g(-1,-1,1),g(1,-1,2),g(1,1,3),g(-1,1,4)]),{depth:.04,bevelEnabled:!1}),[new st({map:m,roughness:.93}),s])),h.add(W(new tt(.03,.03,2.4,10),t.loeffel,.1,-1.4,-.02)),h.visible=!1,n.add(h),{g:h,x:o,y:new Pt(-2.4,110,10),rz:new Pt(0,60,4)}});{let r=new Un;r.moveTo(0,-.36),r.bezierCurveTo(-.62,.06,-.42,.5,0,.2),r.bezierCurveTo(.42,.5,.62,.06,0,-.36);let a=new Jn(r,{depth:.06,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:14});this.herzen=[-3.25,-2.2,-1.15,-.05,1,2.1,3.2].map((l,o)=>{let c=new Be;return c.add(W(a,t.filz(["#D8402F","#E46A54","#C22F3A","#E46A54","#D8402F","#CE4A55","#E46A54"][o]))),c.add(W(new tt(.028,.028,3.4,10),t.loeffel,0,-1.9,.02)),c.scale.setScalar(.82+ce(o)*.3),c.visible=!1,n.add(c),{g:c,x:l,i:o,y:new Pt(-3.4,90,9),auf:.28+ce(o+3)*.42}})}}karte(e,t=!0){let n=this.karten[e];t?(n.g.visible=!0,n.y.x=-2.2,n.y.z=0,n.rz.v=e%2?-7:7):n.y.z=-2.4}tippe(e,t=!1){let n=this.schirmC.getContext("2d"),s=640,r=1080;n.fillStyle="#EFE7D2",n.fillRect(0,0,s,r);for(let l=0;l<300;l++)n.fillStyle=`rgba(120,92,50,${ce(l+2)*.07})`,n.fillRect(ce(l*1.9)*s,ce(l*3.7)*r,6+ce(l)*40,2);n.fillStyle="#7A160C",n.textAlign="center",n.textBaseline="middle",n.font=`400 66px ${nn}`,n.fillText("Was ist passiert?",s/2,92,s-60),n.strokeStyle="#1B1613",n.lineWidth=8,n.strokeRect(44,170,s-88,560),n.fillStyle="#12100E",n.textAlign="left",n.font=`400 104px ${nn}`;let a=[""];e.split(" ").forEach(l=>{let o=a[a.length-1],c=o?o+" "+l:l;n.measureText(c).width>s-150?a.push(l):a[a.length-1]=c}),a.forEach((l,o)=>n.fillText(l,76,262+o*122,s-140)),t||n.fillRect(84+Math.min(s-160,n.measureText(a[a.length-1]).width),214+(a.length-1)*122,9,96),n.fillStyle=t?"#5B7A62":"#1B1613",n.fillRect(90,810,s-180,150),n.fillStyle="#F6EDD6",n.textAlign="center",n.font=`400 72px ${nn}`,n.fillText(t?"Abgeschickt!":"Abschicken",s/2,890,s-210),this.schirmT.needsUpdate=!0}handyHer(e=1.42){this.handy.visible=!0,this.hy.z=e,this.hrz.v=1.4}handyWeg(){this.hy.z=-5.2}herzenHoch(e){this.herzen.forEach(t=>{e&&(t.g.visible=!0),t.y.z=e?t.auf:-3.4})}schild(e,t=0){let n=this.schilder[e];n.g.visible=!0,n.y.x=5.4,n.y.v=-9,n.y.z=0,n.rz.v=(ce(e+20)-.5)*5,n.ry.x=t}titel(){this.schilder.forEach(e=>{e.g.visible=!0,e.y.x=e.y.z=e.y.v=0})}raeume(){this.karten.forEach((e,t)=>this.karte(t,!1)),this.schilder.forEach(e=>{e.y.z=6}),this.handyWeg(),this.herzenHoch(!1)}schritt(e){this.hy.schritt(e),this.hrz.schritt(e),this.hy.z<-5&&this.hy.x<-5&&(this.handy.visible=!1),this.karten.forEach(t=>{t.g.visible&&(t.y.schritt(e),t.rz.schritt(e),t.y.z<-2&&t.y.x<-2&&(t.g.visible=!1))}),this.schilder.forEach(t=>{t.g.visible&&(t.y.schritt(e),t.rz.v+=t.y.v*e*.25*(t.x<0?1:-1),t.rz.schritt(e),t.ry.schritt(e),t.y.z>5&&t.y.x>5.5&&(t.g.visible=!1))}),this.herzen.forEach(t=>{t.g.visible&&(t.y.schritt(e),t.y.z<-3&&t.y.x<-3.2&&(t.g.visible=!1))})}stelle(e){this.handy.position.set(.12,this.hy.x+(rt(e*.8,2)-.5)*.05,2.75),this.handy.rotation.set(-.04,.05+(rt(e*.5,6)-.5)*.06,-.03+this.hrz.x*.1),this.schilder.forEach((t,n)=>{t.g.visible&&(t.g.position.set(t.x,t.y0+t.y.x,t.z),t.g.rotation.set(0,t.ry.x+(rt(e*.4,n)-.5)*.1,(ce(n+40)-.5)*.07+t.rz.x*.12+(rt(e*.3,n+9)-.5)*.02))}),this.karten.forEach((t,n)=>{t.g.visible&&(t.g.position.set(t.x,.36+t.y.x,1.72),t.g.rotation.set(-.05,0,[.035,-.03,.025][n]+t.rz.x*.05+(rt(e*.6,n+30)-.5)*.02))}),this.herzen.forEach(({g:t,x:n,i:s,y:r})=>{if(!t.visible)return;let a=e*(6.2+ce(s)*1.6)+s*1.9;t.position.set(n*1.12+Math.sin(a*.5)*.05,r.x+Math.abs(Math.sin(a*.5))*.2-.1,2.1+s%2*.2),t.rotation.set(0,Math.sin(a*.25+s)*.3,Math.sin(a*.5+s)*.16)})}},Ox={d:[38,33,[57,62,65]],g:[43,38,[58,62,67]],a:[45,40,[57,61,67]],b:[46,41,[58,62,65]]},kx={d:[[0,74,.5],[.5,77,.5],[1,81,.9],[2,80,.5],[2.5,81,.5],[3,77,.9]],g:[[0,79,.5],[.5,82,.5],[1,79,.4],[1.5,77,.4],[2,74,1.4]],a:[[0,76,.5],[.5,79,.5],[1,82,.9],[2,81,.4],[2.5,79,.4],[3,76,.4],[3.5,73,.4]],b:[[0,74,.5],[1,77,.4],[1.5,77,.4],[2,82,.9],[3,81,.8]],e:[[0,74,.5],[1,73,.5],[2,74,1.2]]};function $s(i,e,t,{lied:n=!0,leise:s=!1,g:r=.5}={}){[...t].forEach((a,l)=>{let[o,c,h]=Ox[a==="e"?"d":a],f=s?[[0,o,.5],[1.5,o+12,.3],[2,c,.5],[3,o+11,.3],[3.5,o+12,.3]]:[[0,o,.5],[1,h,.22],[2,c,.5],[3,h,.22]];i.L(e+l*2,"noten",null,{bpm:120,g:r,klavier:f,dose:s?[[1,1500,.05],[3,1500,.05]]:[[1,760,.07],[3,760,.07],[3.5,980,.05]],kamm:n?kx[a]:[]})})}function cd(i,{TOTALE:e,NAH:t,RUHE:n,HALTEN:s}){let r={p:[.35,1.95,17.4],z:[-.05,2.18,0],scharf:[-.2,2.8,2.3],f:20.6,blende:2.6},a={p:[.4,1.5,13.2],z:[.05,1.72,0],f:19.5,blende:2.2};i.prototype.intro=!0,i.INTRO={TEXT:Oc,DAUER:60},i.prototype.introBauen=function(){let l=this.b;this.req=new kc(l),l.mehr={schritt:o=>this.req.schritt(o),stelle:o=>this.req.stelle(o)},l.verraumen()},i.prototype.introEnde=function(){let l=this.b;l.auf.x=l.auf.z=1,l.kam=[{t:l.t,...r}],this.ruhe(),l.puppen.forEach(o=>{o.p.y.x=0}),this.tafelHoch(),this.req.titel(),this.los(.5)},i.prototype.p_intro=function(l){if(l.start&&Date.now()-l.start>4e3)return this.introEnde();let o=this.b,c=this.req,[h,f,d]=o.puppen,p=o.puppen;this.tafelHoch(),this.kellenWeg(),o.deckel.visible=!1,o.auf.x=o.auf.z=0,p.forEach(u=>{u.p.y.x=-2.7,u.z({...n,y:-2.7})}),Oc.forEach(([u,x,g])=>{this.T(u,()=>this.untertitel&&this.untertitel(g)),this.T(x+.35,()=>this.untertitel&&this.untertitel("",g))}),o.kam=[{t:o.t,p:[.2,1.9,13.4],z:[-.5,2.2,0],f:20,blende:2}],this.fahrt(.4,3.8,{p:[.45,1.65,15],z:[.1,1.9,0],f:20.5,blende:2.4}),o.strom.x=o.strom.z=.03,o.himmel.x=o.himmel.z=.25,[[.45,.7],[.52,.1],[.66,.85],[.74,.3],[.9,1]].forEach(([u,x])=>this.T(u,()=>{o.strom.z=x})),this.T(1.1,()=>{o.himmel.z=1,o.pendel.v+=.35}),this.L(.45,"flacker",[-3.45,4.1,1.1]),this.L(.66,"flacker",[-3.45,4.1,1.1]),this.L(2.45,"klopf",[2.4,.5,0]),this.L(2.6,"kram",1),this.T(2.3,()=>{h.p.x.x=h.p.x.z=2.72,h.z({y:.3,nick:.05})}),this.T(2.45,()=>{o.auf.v+=.5}),this.reihe(h,[3,{dreh:.5}],[3.35,{dreh:-.45}],[3.7,{dreh:.1,braueH:1.4}],[3.95,{y:-2.7}]),this.L(3.95,"plopp",1,{ab:!0}),this.T(4.6,()=>{h.p.x.x=h.p.x.z=0}),this.T(4.3,()=>{o.auf.z=1}),this.L(4.3,"laken",[0,.1,1]),this.fahrt(4.3,1.6,a),$s(this,4.5,"dga",{g:.42}),$s(this,10.5,"dg",{g:.4}),this.schnitt(6.5,t[0]),this.T(6.55,()=>h.z({y:0,maul:.9,nick:-.12,braueH:.7}).stoss({y:5,neig:1.6})),this.L(6.55,"plopp",0),this.reihe(h,[6.8,{maul:.05}],[7.05,{nick:.06,dreh:.28,braue:.3}],[7.5,{dreh:0,braueH:1}]),this.schnitt(8,t[1]),this.T(8.05,()=>f.z({y:0,dreh:-1.1}).stoss({y:4.4,neig:-1})),this.L(8.05,"plopp",1),this.reihe(f,[8.55,{dreh:-.7,nick:-.1}],[8.95,{dreh:.05,braueH:.9,maul:.25}],[9.25,{maul:.02,braueH:.2}]),this.schnitt(9.5,t[2]),this.T(9.55,()=>d.z({y:.22,maul:.5,nick:-.2,braueH:1}).stoss({y:5.6,roll:2})),this.L(9.55,"plopp",2),this.reihe(d,[9.8,{y:0,maul:.02}],[10.2,{lx:-.92,ly:1.05,roll:-.12}],[10.45,{lx:-.74}],[10.65,{lx:-1}],[10.95,{lx:-.6,ly:.06,roll:0}]),this.sagt(10.85,2,"Hallo!","hallo",.8,.55),[6.95,8.4,9.95].forEach((u,x)=>{this.T(u,()=>c.karte(x)),this.L(u+.05,"kelle",x)}),[8,9.5,11.45].forEach((u,x)=>this.T(u,()=>{c.karten[x].y.x=-2.4,c.karte(x,!1)})),this.fahrt(11.4,.1,a),this.schnitt(11.45,a),[h,f,d].forEach((u,x)=>{this.reihe(u,[11.9+x*.16,{nick:-.24,braueH:.5,dreh:[.35,0,-.35][x]}],[12.4+x*.16,{nick:.08}],[12.75+x*.16,{nick:-.16}],[13.3+x*.1,{nick:0}]),this.reihe(u,[14.75+x*.14,{dreh:[.12,0,-.12][x],nick:.12,braue:.55,braueH:-.7,maul:.02}])}),this.fahrt(14.6,1.3,{p:[.2,1.3,11.4],z:[.02,1.35,0],f:18.5,blende:2}),this.L(15.45,"stimme",0,{wer:"kroko",wort:"tja",g:.5}),$s(this,16,"dba",{g:.34}),this.T(15.75,()=>{c.tippe(""),c.handyHer(),p.forEach(u=>u.z({...n}))}),this.schnitt(16,{p:[.75,1.72,10.4],z:[.12,1.52,2.75],scharf:[.12,1.5,2.9],f:23.5,zu:.012,blende:1.5}),this.L(15.8,"plopp",[.1,0,2.5]),[...Js].forEach((u,x)=>{let g=16.5+x*.083+(Js[x-1]===" "?.05:0);this.T(g,()=>{c.tippe(Js.slice(0,x+1)),c.hrz.v+=x%2?.1:-.1}),this.L(g,"noten",null,{bpm:60,g:.22,dose:[[0,2100+ce(x)*900,.06]]})}),this.T(18.95,()=>{c.tippe(Js,!0),c.hrz.v+=.9}),this.L(18.95,"klopf",[.1,1,2.5]),this.T(19.2,()=>c.handyWeg()),this.schnitt(19.45,e),this.T(19,()=>{o.schreibe(Js,""),o.tf.y.x=4.4}),this.T(19.55,()=>{o.tf.y.z=0,o.tf.rz.v=.5}),this.T(19.9,()=>{o.wackel.v+=2.4,o.tf.rx.v=1.2,o.pendel.v+=.3}),this.L(19.55,"seil",[-.4,3.3,.5]),this.L(19.92,"pappe",[-.4,3.3,.5]),p.forEach((u,x)=>this.reihe(u,[19.95,{nick:-.24,dreh:[.45,0,-.4][x],braueH:.5}],[20.6,{nick:0}])),[[20.9,0,3],[21.45,1,0],[22,2,2]].forEach(([u,x,g])=>{this.kelle(u,x,g,{dreh:0,nick:g?-.06:.1,maul:g>1?.7:.1,braueH:g?.8:-.5}),this.T(u+.4,()=>p[x].z({maul:.02}))}),this.L(23.75,"punkte",[0,1,0],{wer:"oma",n:0}),this.fahrt(23.7,2.2,{p:[.15,1.35,11.6],z:[0,1.42,0],f:19,blende:2}),p.forEach((u,x)=>this.reihe(u,[23.6,{dreh:[.05,0,-.05][x],nick:.02,maul:.02,braueH:0,braue:0}])),this.reihe(d,[24.4,{dreh:-.75}],[24.95,{dreh:-.05}]),this.reihe(f,[26.55,{nick:.1,braueH:.6}],[26.8,{nick:0,braueH:0}]),this.T(26.6,()=>{this.kellenWeg(),p.forEach(u=>u.z({...n}))}),this.tafelHochBei(26.6),$s(this,27.5,"dgad",{lied:!1,leise:!0,g:.5}),this.fahrt(26.7,.9,e),this.T(27.35,()=>{this.zensiert(),o.tf.y.x=4.4,o.tf.y.z=0,o.tf.rz.v=-.6}),this.L(27.35,"seil",[-.4,3.3,.5]),this.T(27.7,()=>{o.wackel.v+=2.4,o.pendel.v+=.3}),this.L(27.72,"pappe",[-.4,3.3,.5]),p.forEach((u,x)=>this.reihe(u,[28,{nick:-.2,dreh:[.5,0,-.45][x]}],[29.2+x*.15,{dreh:[-.5,.5,.5][x],nick:.08,braueH:.8,y:-.12}],[30.2,{dreh:0,y:0,nick:0,braueH:0}])),this.T(31.03,()=>{this.tafelHoch(),o.tf.y.x=4.4}),this.schnitt(31.05,t[0]),this.reihe(h,[31.1,{nick:.05,braueH:.3}],[32.3,{maul:.8,nick:-.2,braueH:1.3,lx:-.92,ly:.95,rx:.92,ry:.95}],[32.55,{maul:.1}],[32.75,{maul:.85}],[33,{maul:.1}],[33.2,{maul:.8}],[33.45,{maul:.02,lx:-.6,ly:.06,rx:.6,ry:.06,nick:0}]),this.T(32.3,()=>o.blase(h,"K! K! K!",1.25)),this.L(33.3,"stimme",0,{wer:"kroko",wort:"boah",g:.55}),this.schnitt(33.75,t[1]),this.reihe(f,[33.8,{dreh:0,nick:.04}],[35,{dreh:-.45,braue:.5,braueH:-.6}],[35.25,{dreh:.45}],[35.5,{dreh:-.4}],[35.75,{dreh:.35}],[36,{dreh:0,nick:.1}]),this.T(34.7,()=>o.blase(f,"?!.,;",1.3)),this.L(35.95,"stimme",1,{wer:"oma",wort:"null2",g:.55}),this.schnitt(36.35,t[2]),this.reihe(d,[36.4,{dreh:.3,nick:-.05}],[37.5,{dreh:0,nick:.06,roll:.1}],[38.6,{roll:0,nick:0,braueH:.4}]),this.schnitt(39.95,{p:[.5,1.5,14.8],z:[-.35,1.6,0],f:19.6,blende:2.3}),this.reihe(h,[39.95,{dreh:1,maul:1,nick:-.1,x:.12}],[40.7,{maul:.02,x:0,dreh:.3}]),this.reihe(f,[39.95,{dreh:1,maul:1,nick:-.1,x:.1}],[40.7,{maul:.02,x:0,dreh:.3}]),this.T(39.98,()=>{o.blase(h,"HEY!",.85),o.blase(f,"HALLO?!",.85)}),this.L(39.98,"stimme",0,{wer:"kroko",wort:"schreck",g:1}),this.L(40,"stimme",1,{wer:"oma",wort:"zack",g:1}),this.L(40.02,"beben",1,{d:.5}),this.T(40,()=>{d.z({y:-.5,x:.22,nick:-.35,maul:.7,braueH:1.5,neig:-.2}).stoss({x:2.4,neig:-3}),o.wackel.v+=3.5,o.pendel.v+=.6,o.strom.z=1.25}),this.T(40.5,()=>{o.strom.z=1}),this.reihe(d,[40.85,{y:.1,x:0,neig:0,nick:-.1,maul:.8,lx:-.95,ly:1.05,rx:.95,ry:1.05,braueH:1.2}],[41.35,{y:0,maul:.05,lx:-.6,ly:.06,rx:.6,ry:.06}]),this.L(40.85,"stimme",2,{wer:"koenig",wort:"drei3",g:.7}),this.schnitt(41.5,{p:[-.6,1.25,12.6],z:[.05,1.4,0],f:18.5,blende:2}),this.fahrt(41.55,3.2,{p:[1.3,1.3,11.8],z:[.05,1.36,0],f:18.5,blende:2}),$s(this,41.5,"da",{lied:!1,leise:!0,g:.55}),this.T(41.5,()=>{o.pendel.v+=1.1,o.himmel.z=.3,this.tafelHoch(),p.forEach(u=>u.z({...n,y:-.2,braue:.2}))}),this.reihe(h,[41.9,{dreh:.8}],[43,{dreh:-.5}],[43.9,{dreh:.9,nick:.1}]),this.reihe(f,[42.2,{dreh:-.8}],[42.9,{dreh:.8}],[43.7,{dreh:-.7}]),this.reihe(d,[42,{dreh:-.9}],[43.2,{dreh:.3,y:-.75}],[44,{dreh:-.6,y:-.1}]),this.fahrt(44.75,.8,e),$s(this,45.5,"dgad".slice(0,2),{g:.42}),this.T(44.8,()=>{o.himmel.z=1,p.forEach(u=>u.z({...n,braue:0}))}),this.T(46,()=>c.herzenHoch(!0));for(let u=0;u<7;u++)this.L(46+u*.06,"plopp",[-3+u,0,4]);p.forEach((u,x)=>this.reihe(u,[46.4+x*.12,{maul:.7,braueH:1.2,nick:-.12,lx:-.95,ly:1,rx:.95,ry:1,y:.1}],[47+x*.12,{maul:.15,y:0}],[47.5+x*.12,{y:.1,maul:.5}],[48.1,{...n}])),this.T(48.3,()=>c.herzenHoch(!1)),this.T(48.6,()=>{c.tippe(Js,!0),c.handyHer(1.2)}),this.schnitt(48.7,{p:[.5,1.6,13.4],z:[.06,1.5,0],scharf:[.12,1.4,2.8],f:20,blende:1.8}),this.L(48.65,"plopp",[.1,0,2.5]),p.forEach((u,x)=>this.reihe(u,[48.8+x*.08,{dreh:[.6,0,-.6][x],nick:-.1,braueH:.9}])),this.T(50.1,()=>c.handyWeg()),p.forEach((u,x)=>this.reihe(u,[50.5+x*.16,{nick:.5,maul:.25,dreh:0,braueH:-.4,y:-.12}])),this.L(51.05,"klopf",[0,.5,1]),this.T(51.35,()=>{o.strom.z=0,o.strom.v=-8,o.himmel.z=.05}),this.L(51.35,"flacker",[-3.45,4.1,1.1]),this.schnitt(52,{...r,p:[.35,1.9,16.2]}),this.fahrt(55.6,3.6,r),this.T(52,()=>{p.forEach(u=>{u.z({...n,y:-1})})}),this.T(52.5,()=>{o.strom.z=.55,o.himmel.z=.5}),this.L(52.5,"flacker",[-3.45,4.1,1.1]),[0,1,2].forEach(u=>{this.T(53.2+u*.06,()=>c.schild(u))}),this.L(53.32,"pappe",[-2.7,3.6,2.3]),[3,4,5,6].forEach((u,x)=>{this.T(53.62+x*.09,()=>{c.schild(u),x||(o.wackel.v+=1.4)})}),this.L(53.76,"pappe",[.5,3.6,2.3]),p.forEach((u,x)=>this.reihe(u,[53.7,{y:-.55,nick:-.35,dreh:[.35,0,-.3][x],maul:.4,braueH:1}])),[7,8,9,10,11,12].forEach((u,x)=>{let g=55+x*.085;this.T(g,()=>{c.schild(u,(x%2?-1:1)*9.4),o.wackel.v+=.7}),this.L(g+.13,"kelle",[-3+x*1.1,2.3,2.3])}),this.T(55.72,()=>{o.strom.z=1.3,o.strom.v+=6,o.himmel.z=1,o.wackel.v+=4,o.pendel.v+=.6,o.knall(-2.7,-.35,-.3,150,-1.5),o.knall(2.6,-.35,-.3,150,1.5),this.rums(0,2)}),this.T(57.2,()=>{o.strom.z=1}),this.L(55.72,"knall",1),this.L(55.75,"scheppern",[1,3,2]),this.L(55.75,"flaschen",null,{bpm:150,g:.6,noten:[[0,38,.7],[.5,[57,62,65],.35],[1,33,.7],[1.5,[57,61,64],.35],[2,38,.7],[2.5,[57,62,66],.35],[3,[50,62,66,69],1.4]]}),this.L(55.75,"noten",null,{bpm:150,g:.6,klavier:[[0,38,.6],[.5,[62,65,69],.3],[1,45,.6],[1.5,[61,64,69],.3],[2,38,.6],[2.5,[62,66,69],.3],[3,[50,62,66,69,74],1.6]],kamm:[[0,74,.45],[.5,77,.45],[1,81,.9],[2,80,.45],[2.5,81,.45],[3,86,1.6]],dose:[[.5,760,.1],[1.5,760,.1],[2.5,760,.1],[3,980,.12]]});for(let u=0;u<11;u++)this.T(55.8+u*.2,()=>p.forEach((x,g)=>{let m=(u+g)%2;x.z({y:m?.02:-.22,lx:m?-.78:-1.05,ly:.95,rx:m?1.05:.78,ry:.95,roll:m?.12:-.12,maul:m?.9:.3,dreh:0,nick:-.08,braueH:1.2})}));this.T(58.1,()=>p.forEach(u=>u.z({...n,y:-.1}))),this.T(58.6,()=>{c.schilder[8].rz.z=-3.1,c.schilder[8].rz.v=-4}),this.L(58.62,"seil",[-1.8,2.3,2.3]),this.reihe(h,[58.75,{nick:-.4,dreh:.2,braueH:1}],[59.4,{nick:0,dreh:0,braueH:0}]),this.los(60)},i.prototype.tafelHochBei=function(l){this.T(l,()=>this.tafelHoch())},i.prototype.zensiert=function(){let l=this.b,o=l.tafelC.getContext("2d");l.schreibe("Geheime Regel:"," "),o.drawImage(l.brettP,0,0),as(o,2048,700,26,3),o.fillStyle="#6E140C",o.textAlign="center",o.textBaseline="middle",o.font=`400 170px ${nn}`,o.fillText("Geheime Regel:",1010,150),o.fillStyle="#0B0806",[[190,300,620],[860,292,960],[260,480,980],[1290,474,440]].forEach(([c,h,f],d)=>{o.save(),o.translate(c,h),o.rotate((ce(d+5)-.5)*.03),o.beginPath(),o.moveTo(0,8);for(let p=0;p<=12;p++)o.lineTo(f*p/12,(ce(p+d*5)-.5)*14);for(let p=12;p>=0;p--)o.lineTo(f*p/12+4,118+(ce(p+d*5+40)-.5)*14);o.fill(),o.restore()}),l.tafelT.needsUpdate=!0}}var os={p:[.55,1.6,15.8],z:[.12,1.85,0],f:20.5,blende:2.4},Hc=[{p:[-2,1.25,10.8],z:[-2.3,1.09,0],scharf:[-2.7,1.2,.8],f:15.2,zu:.018,blende:1.7},{p:[.7,1.1,10.2],z:[.18,1.32,0],scharf:[.06,1.2,.6],f:17.8,zu:.024,blende:1.7},{p:[1.6,1.2,11.2],z:[2.12,1.24,0],scharf:[2.66,1.3,.6],f:16.1,zu:.015,blende:1.7}],Gc={y:0,x:0,z:0,neig:0,dreh:0,nick:0,roll:0,maul:.02,braue:0,braueH:0,quetsch:0,lx:-.6,ly:.06,lz:.46,rx:.6,ry:.06,rz:.46},Hx=["Null.","Eins.","Zwei.","Drei.","Vier.","F\xFCnf.","Sechs!","Sieben!","Acht!!","Neun!!!"],Gx={kroko:[[["Pfui!","Abf\xFChren!","Raus!"],"ruhe"],[["Hm.","Geht so.","Na ja."],"tja"],[["Zwo.","Nicht \xFCbel.","Oho."],"zwei"],[["Drei!","Freispruch!","Genial!"],"boah"]],oma:[[["N\xF6.","Schlimm.","Fr\xFCher: nein."],"null"],[["Na ja.","Setz dich.","Mitleid."],"lies"],[["Brav.","Nett.","Iss was!"],"na"],[["Zack!","Mein Schatz!","Herrlich!"],"zack"]],koenig:[[["Igitt!","Kerker!","Frechheit!"],"huch"],[["Oh je.","M\xFCde.","G\xE4hn."],"ohoh"],[["Oh!","H\xFCbsch.","F\xFCrstlich."],"oh"],[["Drei!!","Jaaa!","Ritterschlag!"],"drei3"]]},Vx={kroko:["Ruhe!","ruhe"],oma:["Na?","na"],koenig:["Hallo!","hallo"]},rl=class{constructor(e,t,n,s){this.b=new nl(e,t,n),this.quelle=s||(()=>null),this.alt=null,this.nr=0,this.b.kam=[{t:0,...os}],this.b.tf.y.x=this.b.tf.y.z=4.4,this.introBauen()}T(e,t){this.b.bei(this.t0+e,t)}reihe(e,...t){t.forEach(([n,s])=>this.T(n,()=>e.z(s)))}L(e,t,n,s){let r=typeof n=="number"?[[-2.7,.06,2.7][n],1.2,.3]:n;this.ton.push({t:e,art:t,ort:r,...s})}sagt(e,t,n,s,r=1,a=1){let l=this.b.puppen[t];this.T(e,()=>this.b.blase(l,n,r)),this.L(e,"stimme",t,{wer:l.key,wort:s,g:a})}rums(e,t){this.b.puppen.forEach(n=>{n.p.y.z>-1&&n.stoss({y:t/(1+Math.abs(n.x0-e)*.45),roll:(n.x0-e)*-.12*t})})}schnitt(e,t){this.b.kam.push({t:this.t0+e,schnitt:!0,...t})}fahrt(e,t,n){this.b.kam.push({t:this.t0+e,d:t,...n})}beginne(){let e=this.b,t=e.kam.reduce((r,a,l)=>a.t<=e.t?l:r,0),n=e.blick(e.t,t),s=r=>[r.x,r.y,r.z];if(e.plan=[],this.req&&this.req.raeume(),this.untertitel&&this.untertitel(""),e.halt=null,e.flug=null,e.tomate.visible=!1,this.t0=e.t,this.ton=[],this.istTotale=n.p.z>15,e.kam=[{t:e.t,p:s(n.p),z:s(n.z),scharf:s(n.s),f:n.f,blende:n.b}],e.strom.z=e.himmel.z=1,e.konf.teile=e.konf.teile.slice(-380),e.tropfen.teile=e.tropfen.teile.slice(-60),e.blasen.forEach(r=>{r.ab=Math.min(r.ab,e.t)}),this.klang){let{aus:r,ctx:a}=this.klang;try{r.gain.cancelScheduledValues(a.currentTime),r.gain.setTargetAtTime(0,a.currentTime,.05),setTimeout(()=>r.disconnect(),400)}catch{}this.klang=null}e.puppen.forEach(r=>{r.p.dreh.k=150,r.p.dreh.d=15,r.p.y.k=150,r.p.y.d=13})}los(e){this.bis=this.t0+e,this.uhr0=performance.now()+30;let t=this.s&&this.s.phase==="intro"&&this.stimme?this.stimme():null,n=this.stumm?null:this.quelle();if(!n||n.state!=="running")return;let s=this.b,r=this.t0,a=s.kam;this.L(0,"keller",null,{d:e+.4});try{if(this.klang={ctx:n,aus:od(n,this.ton,{start:n.currentTime+.03,laut:t?.5:.8,dauer:e+.5,blick:l=>s.blick(r+Math.max(0,l),a.reduce((o,c,h)=>c.t<=r+l?h:o,0))})},t){let l=n.createBufferSource(),o=n.createGain();l.buffer=t,o.gain.value=1,l.connect(o),o.connect(n.destination),l.start(n.currentTime+.03);let c=this.klang.aus;this.klang.aus={gain:{cancelScheduledValues:h=>{c.gain.cancelScheduledValues(h),o.gain.cancelScheduledValues(h)},setTargetAtTime:(...h)=>{c.gain.setTargetAtTime(...h),o.gain.setTargetAtTime(...h)}},disconnect:()=>{c.disconnect(),o.disconnect()}}}}catch(l){console.warn("Jury-Ton",l)}}da(e){return!this.s||this.s.phase!=="entlarvung"||e>=this.s.weg}ruhe(e={}){this.b.puppen.forEach((t,n)=>t.z({...Gc,...e,y:this.da(n)?e.y||0:-2.7}))}kellenWeg(){this.b.puppen.forEach(e=>{e.p.kh.z=-2.6}),this.T(.6,()=>this.b.puppen.forEach(e=>{e.kelle.visible=!1}))}summeWeg(){let e=this.b;e.dk.x.z=6.5,this.T(1.1,()=>{e.deckel.visible=!1})}fleckenWeg(){let e=this.b.flecken;e.traverse(t=>{t.geometry&&t.geometry.dispose()}),e.clear(),this.b.fleck=null}tafelHoch(){this.b.tf.y.z=4.4,this.b.tf.rz.z=0}tafel(e,t,n){let s=this.b,r=s.tf.y.x>3;r||this.tafelHoch();let a=e+(r?0:.62);return this.T(a-.05,()=>{this.fleckenWeg(),s.schreibe(t,n),s.tf.rz.z=0}),this.T(a,()=>{s.tf.y.z=0,s.tf.rz.v=.5}),this.T(a+.35,()=>{s.wackel.v+=3,s.tf.rx.v=1.2,s.pendel.v+=.42}),this.L(a,"seil",[-.4,3.3,.5]),this.L(a+.36,"pappe",[-.4,3.3,.5]),a}setze(e){let t=this.b,n=this.alt;(!t.puppen.length||e.figuren.join()!==(n&&n.figuren.join()))&&(t.puppen.forEach(a=>{t.sz.remove(a.wurzel),a.wurzel.traverse(l=>{l.geometry&&l.geometry.dispose()})}),(t.blasen||[]).forEach(a=>t.sz.remove(a.g)),t.besetze(e.figuren.map((a,l)=>[a,e.namen[l]]))),this.alt=e,this.s=e,this.nr++,this.beginne();let r=this["p_"+e.phase]||this.p_stand;if(!n&&e.phase!=="jury"&&e.phase!=="intro")return this.stelle(e);r.call(this,e,n)}stelle(e){let t=this.b;t.auf.x=t.auf.z=1,this.ruhe(),t.puppen.forEach(s=>{s.p.y.x=s.p.y.z}),t.kam=[{t:t.t,...os}];let n=e.phase==="text"?e.text:e.phase==="thema"||e.phase==="schreiben"?e.thema:"";n&&(t.schreibe(n,e.phase==="text"?e.autor:""),t.tf.y.x=t.tf.y.z=0),e.noten&&(e.noten.forEach((s,r)=>{let a=t.puppen[r];a.zeigeNote(s),a.p.kh.x=0,a.z(sl)}),t.summe(e.noten.reduce((s,r)=>s+r,0)),t.dk.x.x=t.dk.x.v=0,t.dk.h.x=t.dk.h.z=0),this.los(.5)}p_jury(){let e=this.b;this.tafelHoch(),this.kellenWeg(),this.summeWeg(),e.auf.z=0,e.puppen.forEach(l=>l.z({...Gc,y:-2.7}));let t=e.auf.x>.2?1.1:.1,[n,s,r]=e.puppen;this.fahrt(0,1,os),this.T(t,()=>{this.fleckenWeg(),e.auf.z=1}),this.L(t,"laken",[0,.1,1]),[n,s,r].forEach((l,o)=>{let c=t+.75+o*.85;this.T(c,()=>l.z({y:0,maul:.3}).stoss({y:4,neig:1.4-o,roll:o*1.4})),this.L(c,"plopp",o),this.sagt(c+.3,o,...Vx[l.key],1.15,.85),this.reihe(l,[c+.3,{maul:.8,nick:-.15,rx:.95,ry:.95}],[c+.55,{maul:.15}],[c+.7,{maul:.6}],[c+.95,{maul:.02,nick:0,rx:.6,ry:.06,dreh:o<1?.5:o>1?-.5:0}])}),this.L(t,"noten",null,{bpm:132,g:.5,trommel:[0,2,4,6],dose:[[1,700],[3,700],[5,700],[5.5,900],[6.5,700]],kamm:[[2,65,.45],[2.5,67,.45],[3,68,.9],[4,65,.45],[4.5,63,.45],[5,60,.9]]});let a=this.tafel(t+4.1,Wx,"");this.schreck(a+.3),this.los(t+6.6)}schreck(e){this.b.puppen.forEach((t,n)=>{if(t.key==="oma")return this.reihe(t,[e+.4,{dreh:-.3}],[e+.85,{dreh:.1,nick:-.3,braueH:.8}],[e+1.6,{nick:-.12,braueH:.2}]);this.T(e,()=>t.z({braueH:1.3,nick:-.2,maul:.8}).stoss({y:t.key==="koenig"?3:0,quetsch:-1.4,neig:2})),this.L(e+.03,"stimme",n,{wer:t.key,wort:t.key==="koenig"?"huch":"schreck",g:.6}),t.key==="koenig"?this.reihe(t,[e+.2,{y:-1,maul:0}],[e+.8,{y:-.6,dreh:-.5,braueH:.9}],[e+1.3,{y:0,nick:-.2,dreh:-.4,braueH:.3}]):this.reihe(t,[e+.25,{maul:.02}],[e+.5,{dreh:.3,nick:-.12,braueH:.3}])})}p_thema(e){this.b.auf.z=1,this.ruhe(),this.kellenWeg(),this.summeWeg(),this.totale();let t=this.tafel(.1,e.thema,"");this.schreck(t+.3),this.los(t+2.6)}totale(){this.istTotale?this.fahrt(0,.8,os):this.schnitt(0,os)}p_schreiben(e,t){this.ruhe({y:e.runde?-.62:0}),this.kellenWeg(),this.summeWeg(),this.totale(),t.phase!=="thema"&&this.tafel(.1,e.thema,""),[0,1,2].forEach(n=>this.L(.05+n*.09,"plopp",n,{ab:!0})),this.gast=this.b.t+24,this.los(1.4)}p_stimmen(){this.liste()}p_stand(){this.liste()}liste(){this.ruhe({y:-.35}),this.kellenWeg(),this.summeWeg(),this.totale(),this.tafelHoch(),this.L(0,"seil",[-.4,3.3,.5]),this.T(.8,()=>this.fleckenWeg()),this.los(1.4)}p_text(e){if(e.noten)return this.urteil(e);this.ruhe(),this.kellenWeg(),this.summeWeg(),this.totale();let t=this.tafel(.1,e.text,e.autor);this.b.puppen.forEach((n,s)=>{this.reihe(n,[t+.45,{nick:-.24,dreh:[.5,0,-.45][s],braueH:.5}],[t+1.1+s*.2,{dreh:[.3,-.25,-.2][s],maul:.2}],[t+1.3+s*.2,{maul:.02}],[t+1.8+s*.2,{dreh:[.6,.25,-.6][s],maul:.18}],[t+2+s*.2,{maul:.02}]),s<2&&this.L(t+1.1+s*.5,"stimme",s,{wer:n.key,wort:n.key==="koenig"?"oh":n.key==="oma"?"lies":"murmel",g:.35})}),this.los(t+2.8)}urteil(e){let t=this.b,n=a=>Math.floor(Math.random()*a);this.ruhe(),t.puppen.forEach(a=>{a.kelle.visible=!1,a.p.kh.x=a.p.kh.z=-2.6});let s=.15,r=!1;e.noten.forEach((a,l)=>{let o=t.puppen[l],c=t.puppen.filter(x=>x!==o),[h,f]=Gx[o.key][a],d=h[n(h.length)],p=x=>x.x0<o.x0?.7:-.7;c.forEach(x=>this.T(s+.15+n(3)*.1,()=>x.z({dreh:p(x),nick:0,maul:.02})));let u=a===0&&!r&&n(3)>0;u?(r=!0,s=this.wurf(s,l)):this.schnitt(s,Hc[l]),s=this["n"+a](s,l,o,d,f,u)}),this.summe(s,e.noten.reduce((a,l)=>a+l,0))}kelle(e,t,n,s){let r=this.b.puppen[t];this.T(e,()=>{r.zeigeNote(n),r.z({...sl,...s})}),this.L(e,"kelle",t)}wurf(e,t){let n=this.b,s=n.puppen[t],r=t===2?2.42:-2.48,a=-.6;this.schnitt(e,Hc[t]),this.reihe(s,[e,{nick:.2,braue:.5,braueH:-.6}],[e+.5,{rx:.7,ry:-.75,neig:-.08}]),this.L(e+.5,"kram",t),this.T(e+.76,()=>{n.greif(s),s.z({rx:.92,ry:.62,rz:.62,neig:.02,dreh:.4,nick:.1})}),this.L(e+.8,"matsch",t);let l=e+1.25;return this.schnitt(l,{p:[.3,1.45,14.6],z:[-.3,2.2,0],f:19.4,blende:2.2}),this.reihe(s,[l+.05,{dreh:.3,neig:-.3,rx:1.12,ry:1,rz:-.2,nick:-.1,y:-.08}]),this.T(l+.42,()=>s.z({dreh:-.35,neig:.3,rx:.84,ry:1.18,rz:1.1,maul:.72,y:.1}).stoss({rx:-1.5,rz:5,neig:1.2})),this.T(l+.5,()=>n.wirf(s,{x:r,y:a})),this.L(l+.46,"wurf",t),this.L(l+.88,"platsch",[-.4,3.3,.5]),this.L(l+.9,"pappe",[-.4,3.3,.5]),this.reihe(s,[l+.65,{rx:.74,ry:.3,neig:.2,y:0}],[l+.85,{rx:.7,ry:-.55,rz:.5,neig:0,maul:.1,nick:-.2,dreh:0}]),n.puppen.forEach(o=>{o!==s&&(this.T(l+.92,()=>o.z({nick:-.3,maul:.75,braueH:1.2,y:-.25}).stoss({y:-3})),this.reihe(o,[l+1.2,{maul:.04,y:0,nick:0,braueH:.3}]))}),l+1.15}n0(e,t,n,s,r,a){let l=e+(a?.05:.7);if(!a){this.reihe(n,[e,{nick:.22,braue:.5,braueH:-.6}]);for(let c=0;c<4;c++)this.T(e+.2+c*.13,()=>n.z({dreh:c%2?.28:-.28}));let o=this.b.strom;[[.3,.5],[.38,.95],[.46,.55],[.6,1]].forEach(([c,h])=>this.T(e+c,()=>{o.z=h})),this.L(e+.3,"flacker",[-3.45,4.1,1.1]),this.L(e+.46,"flacker",[-3.45,4.1,1.1])}return this.kelle(l,t,0,{dreh:0,nick:.08,maul:.5,braue:.3,braueH:-.3}),this.T(l+.28,()=>n.z({maul:0})),this.sagt(l+.08,t,s,r,1.05),this.L(l+.55,"punkte",t,{wer:n.key,n:0}),l+1.6}n1(e,t,n,s,r){this.reihe(n,[e,{roll:.22,nick:.05}],[e+.45,{roll:-.2,braueH:.5}]);let a=e+.85;return this.kelle(a,t,1,{roll:.12,neig:.06,maul:.4,braueH:.5,ry:.34,lx:-.8,ly:.4}),this.reihe(n,[a+.25,{maul:.05}],[a+.45,{lx:-.6,ly:.06,roll:0}]),this.sagt(a+.08,t,s,r,1),this.L(a+.62,"punkte",t,{wer:n.key,n:1}),a+1.4}n2(e,t,n,s,r){this.reihe(n,[e,{roll:.16,nick:.1}],[e+.4,{roll:-.12,dreh:.1}],[e+.7,{roll:0,nick:.3,y:-.5,rx:.78,ry:-.1,maul:0}]);let a=e+1.05;return this.kelle(a,t,2,{y:.06,nick:-.12,dreh:-.1,maul:.85,braueH:.9}),this.reihe(n,[a+.27,{maul:.12,y:0}],[a+.42,{maul:.6}],[a+.62,{maul:.02,nick:0}],[a+.8,{nick:.16}],[a+.95,{nick:-.05}]),this.sagt(a+.06,t,s,r,1.1),this.L(a+.7,"punkte",t,{wer:n.key,n:2,takt:.27}),a+1.6}n3(e,t,n,s,r){let a=this.b;for(let o=0;o<6;o++)this.T(e+.1+o*.07,()=>n.z({x:o%2?.025:-.025}));this.T(e+.55,()=>n.z({y:-.8,x:0,nick:.25,rx:.85,ry:-.2})),this.L(e+.15,"beben",t,{d:.4}),this.L(e+.57,"plopp",t,{ab:!0});let l=e+.9;this.kelle(l,t,3,{y:.16,nick:-.12,maul:1,braueH:1.4,lx:-.92,ly:1.05,ry:.66}),this.T(l,()=>{n.stoss({y:4.5}),a.wackel.v+=3,a.pendel.v+=.5,a.strom.z=1.32,a.strom.v+=6,a.knall(n.x0-.04,-.35,-.3,170,n.x0-1.1*Math.sign(n.x0||1)),this.rums(n.x0,1.8)}),this.T(l+1.2,()=>{a.strom.z=1}),this.L(l,"knall",t);for(let o=0;o<6;o++)this.T(l+.34+o*.2,()=>n.z({y:o%2?.16:-.04,lx:o%2?-.78:-1.05,roll:o%2?.12:-.12,maul:o%2?.95:.3}));return this.T(l+1.6,()=>n.z({y:0,roll:0,maul:.1,lx:-.6,ly:.06})),this.sagt(l+.1,t,s,r,1.35),this.L(l+.08,"punkte",t,{wer:n.key,n:3,takt:.3}),l+1.85}summe(e,t){let n=this.b,s=n.puppen[0];this.fahrt(e,.9,os),this.T(e+.5,()=>{n.dk.x.x=5.5,n.dk.h.x=-1.02,n.summe(t),n.puppen.forEach(o=>o.z({dreh:o.x0<0?-.6:-.65,nick:-.15,braueH:.9,roll:0}))}),this.L(e+.53,"deckel",[-3.6,3,1.3]),this.T(e+.79,()=>s.z({y:-1.05,nick:.1,maul:0}).stoss({y:-5})),this.L(e+.79,"plopp",0,{ab:!0}),this.T(e+1.17,()=>n.deckelHoch()),this.T(e+1.35,()=>{n.tf.rz.v-=.35,n.wackel.v+=3,n.pendel.v+=.2}),this.L(e+1.17,"seil",[-3.6,3,1.3]),this.L(e+1.5,"scheppern",[-3.6,3,1.3]),this.L(e+1.57,"auslauf",[-3.6,3,1.3]),this.reihe(s,[e+1.45,{y:0,dreh:-.4,nick:-.25,maul:.4}],[e+1.75,{maul:.05,dreh:.15,nick:0,braueH:.2}]);let r=e+1.8,a=Math.random()<.5?0:2,l=n.puppen[a];if(t>=8){this.T(r,()=>{n.knall(-2.7,-.35,-.3,120,-1.5),n.knall(2.6,-.35,-.3,120,1.5),n.strom.z=1.3}),this.L(r,"knall",1),this.L(r+.1,"flaschen",null,{bpm:150,g:.6,noten:[[0,41,.7],[.5,[60,65],.35],[1,36,.7],[1.5,[60,64],.35],[2,41,.7],[2.5,[60,65,69],.35],[3,[48,60,65,69],1.1]]}),this.L(r+.1,"noten",null,{bpm:150,g:.7,trommel:[0,1,2,3],dose:[[.5,760],[1.5,760],[2.5,760],[3,900]]});for(let o=0;o<12;o++)this.T(r+o*.2,()=>n.puppen.forEach((c,h)=>{let f=(o+h)%2;c.z({y:f?.16:-.04,lx:f?-.78:-1.05,ly:1.05,roll:f?.12:-.12,maul:f?.9:.3,dreh:0,braueH:1.2})}));this.T(r+2.4,()=>{n.strom.z=1,n.puppen.forEach(o=>o.z({...sl,y:0,roll:0,maul:.05,lx:-.6,ly:.06}))})}else t<=1?(this.T(r,()=>{n.tf.rz.z=-.16,n.tf.rz.v-=1.4,n.wackel.v+=4}),this.L(r,"pappe",[-.4,3.3,.5]),this.L(r+.02,"seil",[2,3.3,.5]),[[.1,.4],[.18,.9],[.26,.3],[.4,.8]].forEach(([o,c])=>this.T(r+o,()=>{n.strom.z=c})),this.L(r+.1,"flacker",[-3.45,4.1,1.1]),this.L(r+.26,"flacker",[-3.45,4.1,1.1]),n.puppen.forEach((o,c)=>{this.reihe(o,[r+.1,{nick:-.3,maul:.5,braueH:1.2,dreh:[.4,0,-.4][c]}],[r+.5,{maul:.02}],[r+1.1,{nick:.22,dreh:0,braueH:-.3}])}),this.T(r+2,()=>{n.strom.z=1})):n.puppen.forEach((o,c)=>this.reihe(o,[r+.2+c*.1,{dreh:[.1,0,-.1][c],nick:.04,braueH:.1}]));this.sagt(r+.35,a,Hx[t],t>=8?"drei2":l.key==="oma"?"na":l.key==="koenig"?"ohoh":t>4?"fuenf":"tja",1.3,.8),this.T(r+.35,()=>l.z({maul:.7})),this.T(r+.6,()=>l.z({maul:.05})),this.los(r+2.9)}p_entlarvung(e){let t=this.b,n=e.weg-1;if(this.ruhe(),this.kellenWeg(),this.summeWeg(),this.totale(),this.tafelHoch(),n<0)return t.puppen.forEach((r,a)=>this.T(.3+a*.15,()=>r.z({maul:.5,braueH:1.3,dreh:[.6,0,-.6][a]}).stoss({y:2}))),this.L(.3,"stimme",2,{wer:t.puppen[2].key,wort:"ohoh",g:.8}),this.reihe(t.puppen[0],[.8,{maul:.02}]),this.reihe(t.puppen[1],[.8,{maul:.02}]),this.reihe(t.puppen[2],[.9,{maul:.02}]),this.los(2);let s=t.puppen[n];s.z({y:0});for(let r=0;r<8;r++)this.T(.1+r*.1,()=>s.z({x:r%2?.05:-.05,lx:-.92,ly:r%2?1.1:.8,rx:.92,ry:r%2?.8:1.1,maul:.8,braueH:1.5}));this.L(.1,"stimme",n,{wer:s.key,wort:s.key==="oma"?"zack":s.key==="koenig"?"huch":"schreck",g:1}),this.L(.15,"beben",n,{d:.7}),this.T(.95,()=>s.z({y:.3})),this.T(1.12,()=>{s.p.y.k=260,s.z({y:-2.7,ly:1.4,ry:1.4}),this.rums(s.x0,1.5),t.wackel.v+=2}),this.L(1.12,"plopp",n,{ab:!0}),this.L(1.2,"kram",n),this.L(1.35,"matsch",n),t.puppen.forEach((r,a)=>{a!==n&&this.da(a)&&this.reihe(r,[.2,{dreh:r.x0<s.x0?.7:-.7,braueH:1}],[1.3,{nick:.25,maul:.5}],[1.7,{maul:.02,nick:.1}],[2.4,{dreh:0,nick:0,y:-.3}])}),this.los(2.8)}p_done(){let e=this.b;this.ruhe(),this.kellenWeg(),this.summeWeg(),this.totale(),this.tafelHoch(),this.T(.2,()=>{e.knall(-2.7,-.35,-.3,130,-1.5),e.knall(2.6,-.35,-.3,130,1.5)}),this.L(.2,"knall",1);for(let t=0;t<14;t++)this.T(.2+t*.22,()=>e.puppen.forEach((n,s)=>{let r=(t+s)%2;n.z({y:r?.1:-.1,lx:r?-.78:-1.05,ly:1.05,rx:r?1.05:.78,ry:1.05,maul:r?.8:.2})}));this.T(3.4,()=>this.ruhe()),this.los(3.6)}leben(){let e=this.b;if(!this.s||e.t<Math.max(this.bis||0,this.naechst||0))return;this.naechst=e.t+.9+Math.random()*2.2;let t=Math.floor(Math.random()*3),n=e.puppen[t];if(!this.da(t))return;let s=Math.random();n.z({dreh:(Math.random()-.5)*1.1,nick:(Math.random()-.5)*.2,braueH:s>.7?.7:0,roll:s<.2?.12:0}),s>.8&&(n.z({maul:.35}),e.bei(e.t+.18,()=>n.z({maul:.02}))),this.s.phase==="schreiben"&&e.t>this.gast&&(this.gast=e.t+40,e.hinten.gast=e.t)}bild(e){this.leben();let t=this.b,n=Math.min(14,Math.max(1,Math.round(e*120)));if(this.uhr0&&this.s&&this.s.phase==="intro"){let s=(performance.now()-this.uhr0)/1e3-(t.t-this.t0);n=Math.min(240,Math.max(0,Math.round(s*120)))}for(;n--;)t.schritt(1/120);t.bild()}},sl={rx:1.02,ry:.5,rz:.3},Wx="Jede Puppe hat eine geheime Regel.";cd(rl,{TOTALE:os,NAH:Hc,RUHE:Gc,HALTEN:sl});window.JuryBuehne=rl;})();
