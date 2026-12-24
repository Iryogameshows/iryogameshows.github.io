/* Gebaut von tools/jury3d/baue.mjs - nicht von Hand aendern. Enthaelt three.js 0.188.0 (MIT). */
(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Qh=0,oc=1,jh=2;var lc=0,Br=1,eu=2,Xs=3,Oi=0,sn=1,Pt=2,as=0,qs=1,Or=2,cc=3,hc=4,_o=5;var os=100,tu=101,nu=102,iu=103,su=104,ru=200,ls=201,au=202,ou=203,uc=204,dc=205,lu=206,cu=207,hu=208,uu=209,du=210,fu=211,pu=212,mu=213,gu=214,Ba=0,Oa=1,Ha=2,Cs=3,Ga=4,Va=5,Wa=6,Xa=7,fc=0,xu=1,yu=2,li=0,pc=1,mc=2,gc=3,xc=4,yc=5,Hr=6,_c=7;var vc=300,Ei=301,Hi=302,Gr=303,Vr=304,Ps=1e3,ii=1001,qa=1002,Ht=1003,vo=1004;var Mc=1005;var xn=1006,_u=1007;var cs=1008;var wn=1009,bc=1010,Sc=1011,Ys=1012,Mo=1013,Dn=1014,rn=1015,zn=1016,bo=1017,So=1018,hs=1020,Ec=35902,Tc=35899,wc=1021,Ac=1022,Qn=1023,ri=1026,ci=1027,Eo=1028,To=1029,Gi=1030,wo=1031;var Ao=1033,Wr=33776,Xr=33777,qr=33778,Yr=33779,Ro=35840,Co=35841,Po=35842,Io=35843,Lo=36196,Do=37492,zo=37496,No=37488,Fo=37489,Zr=37490,Uo=37491,ko=37808,Bo=37809,Oo=37810,Ho=37811,Go=37812,Vo=37813,Wo=37814,Xo=37815,qo=37816,Yo=37817,Zo=37818,$o=37819,Jo=37820,Ko=37821,Qo=36492,jo=36494,el=36495,tl=36283,nl=36284,$r=36285,il=36286;var fr=2300,Ya=2301,Ua=2302,$l=2303,Jl=2400,Kl=2401,Ql=2402;var vu=3200;var sl=0,Mu=1,Ti="",mn="srgb",pr="srgb-linear",mr="linear",wt="srgb";var ka=7680;var bu=519,Su=512,Eu=513,Tu=514,Rc=515,wu=516,Au=517,Cc=518,Pc=519,Ru=35044;var Ic="300 es",Un=2e3,Is=2001;function Nd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var Fd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Fd.Float16Array=Float16Array);function Ud(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function gr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Cu(){let s=gr("canvas");return s.style.display="block",s}var gh={},Ls=null;function Lc(...s){let e="THREE."+s.shift();Ls?Ls("log",e,...s):console.log(e,...s)}function Pu(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function nt(...s){s=Pu(s);let e="THREE."+s.shift();if(Ls)Ls("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function et(...s){s=Pu(s);let e="THREE."+s.shift();if(Ls)Ls("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function kn(...s){let e=s.join(" ");e in gh||(gh[e]=!0,nt(...s))}function Iu(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Lu={[Ba]:Ba,[Ha]:Wa,[Ga]:Ga,[Cs]:Va,[Oa]:Oa,[Wa]:Ha,[Xa]:Xa,[Va]:Cs},ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bl=Math.PI/180,xr=180/Math.PI;function Zs(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[s&255]+cn[s>>8&255]+cn[s>>16&255]+cn[s>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function ft(s,e,t){return Math.max(e,Math.min(t,s))}function kd(s,e){return(s%e+e)%e}function Sl(s,e,t){return(1-t)*s+t*e}function rl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Dc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bd(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Od(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var he=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,l){let o=n[i+0],c=n[i+1],h=n[i+2],g=n[i+3],u=r[a+0],p=r[a+1],f=r[a+2],x=r[a+3];if(g!==x||o!==u||c!==p||h!==f){let d=o*u+c*p+h*f+g*x;d<0&&(u=-u,p=-p,f=-f,x=-x,d=-d);let m=1-l;if(d<.9995){let v=Math.acos(d),y=Math.sin(v);m=Math.sin(m*v)/y,l=Math.sin(l*v)/y,o=o*m+u*l,c=c*m+p*l,h=h*m+f*l,g=g*m+x*l}else{o=o*m+u*l,c=c*m+p*l,h=h*m+f*l,g=g*m+x*l;let v=1/Math.sqrt(o*o+c*c+h*h+g*g);o*=v,c*=v,h*=v,g*=v}}e[t]=o,e[t+1]=c,e[t+2]=h,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,i,r,a){let l=n[i],o=n[i+1],c=n[i+2],h=n[i+3],g=r[a],u=r[a+1],p=r[a+2],f=r[a+3];return e[t]=l*f+h*g+o*p-c*u,e[t+1]=o*f+h*u+c*g-l*p,e[t+2]=c*f+h*p+l*u-o*g,e[t+3]=h*f-l*g-o*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(i/2),g=l(r/2),u=o(n/2),p=o(i/2),f=o(r/2);switch(a){case"XYZ":this._x=u*h*g+c*p*f,this._y=c*p*g-u*h*f,this._z=c*h*f+u*p*g,this._w=c*h*g-u*p*f;break;case"YXZ":this._x=u*h*g+c*p*f,this._y=c*p*g-u*h*f,this._z=c*h*f-u*p*g,this._w=c*h*g+u*p*f;break;case"ZXY":this._x=u*h*g-c*p*f,this._y=c*p*g+u*h*f,this._z=c*h*f+u*p*g,this._w=c*h*g-u*p*f;break;case"ZYX":this._x=u*h*g-c*p*f,this._y=c*p*g+u*h*f,this._z=c*h*f-u*p*g,this._w=c*h*g+u*p*f;break;case"YZX":this._x=u*h*g+c*p*f,this._y=c*p*g+u*h*f,this._z=c*h*f-u*p*g,this._w=c*h*g-u*p*f;break;case"XZY":this._x=u*h*g-c*p*f,this._y=c*p*g-u*h*f,this._z=c*h*f+u*p*g,this._w=c*h*g+u*p*f;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],h=t[6],g=t[10],u=n+l+g;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-o)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>l&&n>g){let p=2*Math.sqrt(1+n-l-g);this._w=(h-o)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(l>g){let p=2*Math.sqrt(1+l-n-g);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(o+h)/p}else{let p=2*Math.sqrt(1+g-n-l);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(o+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,h=t._w;return this._x=n*h+a*l+i*c-r*o,this._y=i*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-i*l,this._w=a*h-n*l-i*o-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,i=-i,r=-r,a=-a,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,t=Math.sin(t*c)/h,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*i-l*n),h=2*(l*t-r*i),g=2*(r*n-a*t);return this.x=t+o*c+a*g-l*h,this.y=n+o*h+l*c-r*g,this.z=i+o*g+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=i*o-r*l,this.y=r*a-n*o,this.z=n*l-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return El.copy(this).projectOnVector(e),this.sub(El)}reflect(e){return this.sub(El.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},El=new X,xh=new yn,ot=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,l,o,c)}set(e,t,n,i,r,a,l,o,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=l,h[3]=t,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],g=n[7],u=n[2],p=n[5],f=n[8],x=i[0],d=i[3],m=i[6],v=i[1],y=i[4],b=i[7],S=i[2],E=i[5],_=i[8];return r[0]=a*x+l*v+o*S,r[3]=a*d+l*y+o*E,r[6]=a*m+l*b+o*_,r[1]=c*x+h*v+g*S,r[4]=c*d+h*y+g*E,r[7]=c*m+h*b+g*_,r[2]=u*x+p*v+f*S,r[5]=u*d+p*y+f*E,r[8]=u*m+p*b+f*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8];return t*a*h-t*l*c-n*r*h+n*l*o+i*r*c-i*a*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],g=h*a-l*c,u=l*o-h*r,p=c*r-a*o,f=t*g+n*u+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return e[0]=g*x,e[1]=(i*c-h*n)*x,e[2]=(l*n-i*a)*x,e[3]=u*x,e[4]=(h*t-i*o)*x,e[5]=(i*r-l*t)*x,e[6]=p*x,e[7]=(n*o-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+e,-i*c,i*o,-i*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tl.makeScale(e,t)),this}rotate(e){return kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tl.makeRotation(-e)),this}translate(e,t){return kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Tl=new ot,yh=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_h=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hd(){let s={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===wt&&(i.r=yi(i.r),i.g=yi(i.g),i.b=yi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(i.r=Rs(i.r),i.g=Rs(i.g),i.b=Rs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ti?mr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[pr]:{primaries:e,whitePoint:n,transfer:mr,toXYZ:yh,fromXYZ:_h,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:yh,fromXYZ:_h,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),s}var Mt=Hd();function yi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Rs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ps,Za=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ps===void 0&&(ps=gr("canvas")),ps.width=e.width,ps.height=e.height;let i=ps.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ps}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=gr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=yi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(yi(t[n]/255)*255):t[n]=yi(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gd=0,Ds=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Zs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,l=i.length;a<l;a++)i[a].isDataTexture?r.push(wl(i[a].image)):r.push(wl(i[a]))}else r=wl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function wl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Za.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var Vd=0,Al=new X,_n=class s extends ai{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=ii,i=ii,r=xn,a=cs,l=Qn,o=wn,c=s.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Zs(),this.name="",this.source=new Ds(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Al).x}get height(){return this.source.getSize(Al).y}get depth(){return this.source.getSize(Al).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ps:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ps:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=vc;_n.DEFAULT_ANISOTROPY=1;var At=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ft(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,o=e.elements,c=o[0],h=o[4],g=o[8],u=o[1],p=o[5],f=o[9],x=o[2],d=o[6],m=o[10];if(Math.abs(h-u)<.01&&Math.abs(g-x)<.01&&Math.abs(f-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(g+x)<.1&&Math.abs(f+d)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,b=(p+1)/2,S=(m+1)/2,E=(h+u)/4,_=(g+x)/4,M=(f+d)/4;return y>b&&y>S?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=E/n,r=_/n):b>S?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=E/i,r=M/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=_/r,i=M/r),this.set(n,i,r,t),this}let v=Math.sqrt((d-f)*(d-f)+(g-x)*(g-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(d-f)/v,this.y=(g-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$a=class extends ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new _n({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ds(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends $a{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},yr=class extends _n{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ja=class extends _n{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var mt=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,l,o,c,h,g,u,p,f,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,l,o,c,h,g,u,p,f,x,d)}set(e,t,n,i,r,a,l,o,c,h,g,u,p,f,x,d){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=l,m[13]=o,m[2]=c,m[6]=h,m[10]=g,m[14]=u,m[3]=p,m[7]=f,m[11]=x,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/ms.setFromMatrixColumn(e,0).length(),r=1/ms.setFromMatrixColumn(e,1).length(),a=1/ms.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(i),c=Math.sin(i),h=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*g,f=l*h,x=l*g;t[0]=o*h,t[4]=-o*g,t[8]=c,t[1]=p+f*c,t[5]=u-x*c,t[9]=-l*o,t[2]=x-u*c,t[6]=f+p*c,t[10]=a*o}else if(e.order==="YXZ"){let u=o*h,p=o*g,f=c*h,x=c*g;t[0]=u+x*l,t[4]=f*l-p,t[8]=a*c,t[1]=a*g,t[5]=a*h,t[9]=-l,t[2]=p*l-f,t[6]=x+u*l,t[10]=a*o}else if(e.order==="ZXY"){let u=o*h,p=o*g,f=c*h,x=c*g;t[0]=u-x*l,t[4]=-a*g,t[8]=f+p*l,t[1]=p+f*l,t[5]=a*h,t[9]=x-u*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let u=a*h,p=a*g,f=l*h,x=l*g;t[0]=o*h,t[4]=f*c-p,t[8]=u*c+x,t[1]=o*g,t[5]=x*c+u,t[9]=p*c-f,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let u=a*o,p=a*c,f=l*o,x=l*c;t[0]=o*h,t[4]=x-u*g,t[8]=f*g+p,t[1]=g,t[5]=a*h,t[9]=-l*h,t[2]=-c*h,t[6]=p*g+f,t[10]=u-x*g}else if(e.order==="XZY"){let u=a*o,p=a*c,f=l*o,x=l*c;t[0]=o*h,t[4]=-g,t[8]=c*h,t[1]=u*g+x,t[5]=a*h,t[9]=p*g-f,t[2]=f*g-p,t[6]=l*h,t[10]=x*g+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wd,e,Xd)}lookAt(e,t,n){let i=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Ii.crossVectors(n,Rn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Ii.crossVectors(n,Rn)),Ii.normalize(),oa.crossVectors(Rn,Ii),i[0]=Ii.x,i[4]=oa.x,i[8]=Rn.x,i[1]=Ii.y,i[5]=oa.y,i[9]=Rn.y,i[2]=Ii.z,i[6]=oa.z,i[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],g=n[5],u=n[9],p=n[13],f=n[2],x=n[6],d=n[10],m=n[14],v=n[3],y=n[7],b=n[11],S=n[15],E=i[0],_=i[4],M=i[8],T=i[12],w=i[1],C=i[5],P=i[9],I=i[13],F=i[2],V=i[6],Z=i[10],$=i[14],oe=i[3],ee=i[7],ce=i[11],ye=i[15];return r[0]=a*E+l*w+o*F+c*oe,r[4]=a*_+l*C+o*V+c*ee,r[8]=a*M+l*P+o*Z+c*ce,r[12]=a*T+l*I+o*$+c*ye,r[1]=h*E+g*w+u*F+p*oe,r[5]=h*_+g*C+u*V+p*ee,r[9]=h*M+g*P+u*Z+p*ce,r[13]=h*T+g*I+u*$+p*ye,r[2]=f*E+x*w+d*F+m*oe,r[6]=f*_+x*C+d*V+m*ee,r[10]=f*M+x*P+d*Z+m*ce,r[14]=f*T+x*I+d*$+m*ye,r[3]=v*E+y*w+b*F+S*oe,r[7]=v*_+y*C+b*V+S*ee,r[11]=v*M+y*P+b*Z+S*ce,r[15]=v*T+y*I+b*$+S*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],h=e[2],g=e[6],u=e[10],p=e[14],f=e[3],x=e[7],d=e[11],m=e[15],v=o*p-c*u,y=l*p-c*g,b=l*u-o*g,S=a*p-c*h,E=a*u-o*h,_=a*g-l*h;return t*(x*v-d*y+m*b)-n*(f*v-d*S+m*E)+i*(f*y-x*S+m*_)-r*(f*b-x*E+d*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],h=e[10];return t*(a*h-l*c)-n*(r*h-l*o)+i*(r*c-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],g=e[9],u=e[10],p=e[11],f=e[12],x=e[13],d=e[14],m=e[15],v=t*l-n*a,y=t*o-i*a,b=t*c-r*a,S=n*o-i*l,E=n*c-r*l,_=i*c-r*o,M=h*x-g*f,T=h*d-u*f,w=h*m-p*f,C=g*d-u*x,P=g*m-p*x,I=u*m-p*d,F=v*I-y*P+b*C+S*w-E*T+_*M;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/F;return e[0]=(l*I-o*P+c*C)*V,e[1]=(i*P-n*I-r*C)*V,e[2]=(x*_-d*E+m*S)*V,e[3]=(u*E-g*_-p*S)*V,e[4]=(o*w-a*I-c*T)*V,e[5]=(t*I-i*w+r*T)*V,e[6]=(d*b-f*_-m*y)*V,e[7]=(h*_-u*b+p*y)*V,e[8]=(a*P-l*w+c*M)*V,e[9]=(n*w-t*P-r*M)*V,e[10]=(f*E-x*b+m*v)*V,e[11]=(g*b-h*E-p*v)*V,e[12]=(l*T-a*C-o*M)*V,e[13]=(t*C-n*T+i*M)*V,e[14]=(x*y-f*S-d*v)*V,e[15]=(h*S-g*y+u*v)*V,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,l=e.y,o=e.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-i*o,c*o+i*l,0,c*l+i*o,h*l+n,h*o-i*a,0,c*o-i*l,h*o+i*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,h=a+a,g=l+l,u=r*c,p=r*h,f=r*g,x=a*h,d=a*g,m=l*g,v=o*c,y=o*h,b=o*g,S=n.x,E=n.y,_=n.z;return i[0]=(1-(x+m))*S,i[1]=(p+b)*S,i[2]=(f-y)*S,i[3]=0,i[4]=(p-b)*E,i[5]=(1-(u+m))*E,i[6]=(d+v)*E,i[7]=0,i[8]=(f+y)*_,i[9]=(d-v)*_,i[10]=(1-(u+x))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ms.set(i[0],i[1],i[2]).length(),l=ms.set(i[4],i[5],i[6]).length(),o=ms.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Xn.copy(this);let c=1/a,h=1/l,g=1/o;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=g,Xn.elements[9]*=g,Xn.elements[10]*=g,t.setFromRotationMatrix(Xn),n.x=a,n.y=l,n.z=o,this}makePerspective(e,t,n,i,r,a,l=Un,o=!1){let c=this.elements,h=2*r/(t-e),g=2*r/(n-i),u=(t+e)/(t-e),p=(n+i)/(n-i),f,x;if(o)f=r/(a-r),x=a*r/(a-r);else if(l===Un)f=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(l===Is)f=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=g,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,l=Un,o=!1){let c=this.elements,h=2/(t-e),g=2/(n-i),u=-(t+e)/(t-e),p=-(n+i)/(n-i),f,x;if(o)f=1/(a-r),x=a/(a-r);else if(l===Un)f=-2/(a-r),x=-(a+r)/(a-r);else if(l===Is)f=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=g,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ms=new X,Xn=new mt,Wd=new X(0,0,0),Xd=new X(1,1,1),Ii=new X,oa=new X,Rn=new X,vh=new mt,Mh=new yn,$n=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],l=i[8],o=i[1],c=i[5],h=i[9],g=i[2],u=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-g,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-ft(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mh.setFromEuler(this),this.setFromQuaternion(Mh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qd=0,bh=new X,gs=new yn,fi=new mt,la=new X,sr=new X,Yd=new X,Zd=new yn,Sh=new X(1,0,0),Eh=new X(0,1,0),Th=new X(0,0,1),wh={type:"added"},$d={type:"removed"},xs={type:"childadded",child:null},Rl={type:"childremoved",child:null},Cl=!0,Pl=!0,Mn=class s extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new X,t=new $n,n=new yn,i=new X(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new mt},normalMatrix:{value:new ot}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=Cl,this.matrixWorldAutoUpdate=Pl,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.multiply(gs),this}rotateOnWorldAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.premultiply(gs),this}rotateX(e){return this.rotateOnAxis(Sh,e)}rotateY(e){return this.rotateOnAxis(Eh,e)}rotateZ(e){return this.rotateOnAxis(Th,e)}translateOnAxis(e,t){return bh.copy(e).applyQuaternion(this.quaternion),this.position.add(bh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sh,e)}translateY(e){return this.translateOnAxis(Eh,e)}translateZ(e){return this.translateOnAxis(Th,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?la.copy(e):la.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(sr,la,this.up):fi.lookAt(la,sr,this.up),this.quaternion.setFromRotationMatrix(fi),i&&(fi.extractRotation(i.matrixWorld),gs.setFromRotationMatrix(fi),this.quaternion.premultiply(gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wh),xs.child=e,this.dispatchEvent(xs),xs.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($d),Rl.child=e,this.dispatchEvent(Rl),Rl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wh),xs.child=e,this.dispatchEvent(xs),xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,e,Yd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,Zd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(l=>({...l})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let g=o[c];r(e.shapes,g)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));i.material=l}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];i.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),h=a(e.images),g=a(e.shapes),u=a(e.skeletons),p=a(e.animations),f=a(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),g.length>0&&(n.shapes=g),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pl=e}};Mn.DEFAULT_UP=new X(0,1,0);var De=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jd={type:"move"},zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let d=t.getJointPose(x,n),m=this._getHandJoint(c,x);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let h=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],u=h.position.distanceTo(g.position),p=.02,f=.005;c.inputState.pinching&&u>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Jd)))}return l!==null&&(l.visible=i!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new De;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},$i={h:0,s:0,l:0};function Il(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Mt.workingColorSpace){if(e=kd(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Il(a,r,e+1/3),this.g=Il(a,r,e),this.b=Il(a,r,e-1/3)}return Mt.colorSpaceToWorking(this,i),this}setStyle(e,t=mn){function n(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],l=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){let n=Du[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return Mt.workingToColorSpace(hn.copy(this),e),Math.round(ft(hn.r*255,0,255))*65536+Math.round(ft(hn.g*255,0,255))*256+Math.round(ft(hn.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(hn.copy(this),t);let n=hn.r,i=hn.g,r=hn.b,a=Math.max(n,i,r),l=Math.min(n,i,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let g=a-l;switch(c=h<=.5?g/(a+l):g/(2-a-l),a){case n:o=(i-r)/g+(i<r?6:0);break;case i:o=(r-n)/g+2;break;case r:o=(n-i)/g+4;break}o/=6}return e.h=o,e.s=c,e.l=h,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=mn){Mt.workingToColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,i=hn.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(qn),this.setHSL(qn.h+e,qn.s+t,qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qn),e.getHSL($i),qn.s===0&&(qn.h=$i.h),$i.s===0&&($i.h=qn.h);let n=Sl(qn.h,$i.h,t),i=Sl(qn.s,$i.s,t),r=Sl(qn.l,$i.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new We;We.NAMES=Du;var es=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yn=new X,pi=new X,Ll=new X,mi=new X,ys=new X,_s=new X,Ah=new X,Dl=new X,zl=new X,Nl=new X,Fl=new At,Ul=new At,kl=new At,vr=class s{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Yn.subVectors(e,t),i.cross(Yn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Yn.subVectors(i,t),pi.subVectors(n,t),Ll.subVectors(e,t);let a=Yn.dot(Yn),l=Yn.dot(pi),o=Yn.dot(Ll),c=pi.dot(pi),h=pi.dot(Ll),g=a*c-l*l;if(g===0)return r.set(0,0,0),null;let u=1/g,p=(c*o-l*h)*u,f=(a*h-l*o)*u;return r.set(1-p-f,f,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,i,r,a,l,o){return this.getBarycoord(e,t,n,i,mi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,mi.x),o.addScaledVector(a,mi.y),o.addScaledVector(l,mi.z),o)}static getInterpolatedAttribute(e,t,n,i,r,a){return Fl.setScalar(0),Ul.setScalar(0),kl.setScalar(0),Fl.fromBufferAttribute(e,t),Ul.fromBufferAttribute(e,n),kl.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Fl,r.x),a.addScaledVector(Ul,r.y),a.addScaledVector(kl,r.z),a}static isFrontFacing(e,t,n,i){return Yn.subVectors(n,t),pi.subVectors(e,t),Yn.cross(pi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Yn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,l;ys.subVectors(i,n),_s.subVectors(r,n),Dl.subVectors(e,n);let o=ys.dot(Dl),c=_s.dot(Dl);if(o<=0&&c<=0)return t.copy(n);zl.subVectors(e,i);let h=ys.dot(zl),g=_s.dot(zl);if(h>=0&&g<=h)return t.copy(i);let u=o*g-h*c;if(u<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),t.copy(n).addScaledVector(ys,a);Nl.subVectors(e,r);let p=ys.dot(Nl),f=_s.dot(Nl);if(f>=0&&p<=f)return t.copy(r);let x=p*c-o*f;if(x<=0&&c>=0&&f<=0)return l=c/(c-f),t.copy(n).addScaledVector(_s,l);let d=h*f-p*g;if(d<=0&&g-h>=0&&p-f>=0)return Ah.subVectors(r,i),l=(g-h)/(g-h+(p-f)),t.copy(i).addScaledVector(Ah,l);let m=1/(d+x+u);return a=x*m,l=u*m,t.copy(n).addScaledVector(ys,a).addScaledVector(_s,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oi=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(rr),ha.subVectors(this.max,rr),vs.subVectors(e.a,rr),Ms.subVectors(e.b,rr),bs.subVectors(e.c,rr),!Bl(Kd,vs,Ms,bs,ha)))return!1;Li.subVectors(Ms,vs),Di.subVectors(bs,Ms),Ji.subVectors(vs,bs);let t=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-Ji.z,Ji.y,Li.z,0,-Li.x,Di.z,0,-Di.x,Ji.z,0,-Ji.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-Ji.y,Ji.x,0];return Bl(t,vs,Ms,bs,ha)?(ua.crossVectors(Li,Di),t=[ua.x,ua.y,ua.z],Bl(t,vs,Ms,bs,ha)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gi=[new X,new X,new X,new X,new X,new X,new X,new X],Zn=new X,ca=new oi,vs=new X,Ms=new X,bs=new X,Li=new X,Di=new X,Ji=new X,rr=new X,ha=new X,ua=new X,Ki=new X,Kd=[1,0,0,0,1,0,0,0,1];function Bl(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ki.fromArray(s,r);let l=i.x*Math.abs(Ki.x)+i.y*Math.abs(Ki.y)+i.z*Math.abs(Ki.z),o=e.dot(Ki),c=t.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var Zt=new X,da=new he,Qd=0,un=class extends ai{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ru,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=e!==void 0?Dc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)da.fromBufferAttribute(this,t),da.applyMatrix3(e),this.setXY(t,da.x,da.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Od(e,this.array)}};var Ns=class extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fs=class extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var je=class extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}},jd=new oi,ar=new X,Ol=new X,_i=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):jd.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ar.subVectors(e,this.center);let t=ar.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ar,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ol.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ar.copy(e.center).add(Ol)),this.expandByPoint(ar.copy(e.center).sub(Ol))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ef=0,Fn=new mt,Hl=new Mn,Ss=new X,Cn=new oi,or=new oi,ti=new X,fa=new X,pa=new X,Rt=class s extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nd(e)?Fs:Ns)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return Hl.lookAt(e),Hl.updateMatrix(),this.applyMatrix4(Hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new je(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(fa.addVectors(this.boundingBox.min,Cn.min),pa.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(fa),this.boundingBox.expandByPoint(pa)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];or.setFromBufferAttribute(l),this.morphTargetsRelative?(fa.addVectors(Cn.min,or.min),pa.addVectors(Cn.max,or.max),Cn.expandByPoint(fa),Cn.expandByPoint(pa)):(Cn.expandByPoint(or.min),Cn.expandByPoint(or.max))}Cn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)ti.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(ti));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)ti.fromBufferAttribute(l,c),o&&(Ss.fromBufferAttribute(e,c),ti.add(Ss)),i=Math.max(i,n.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new un(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)l[T]=new X,o[T]=new X;let h=new X,g=new X,u=new X,p=new he,f=new he,x=new he,d=new X,m=new X;function v(T,w,C){c[T]=c[w]=c[C]=1,h.fromBufferAttribute(n,T),g.fromBufferAttribute(n,w),u.fromBufferAttribute(n,C),p.fromBufferAttribute(r,T),f.fromBufferAttribute(r,w),x.fromBufferAttribute(r,C),g.sub(h),u.sub(h),f.sub(p),x.sub(p);let P=1/(f.x*x.y-x.x*f.y);isFinite(P)&&(d.copy(g).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(g,-x.x).multiplyScalar(P),l[T].add(d),l[w].add(d),l[C].add(d),o[T].add(m),o[w].add(m),o[C].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let T=0,w=y.length;T<w;++T){let C=y[T],P=C.start,I=C.count;for(let F=P,V=Math.min(e.count,P+I);F<V;F+=3)v(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let b=new X,S=new X,E=new X,_=new X;function M(T){E.fromBufferAttribute(i,T),_.copy(E);let w=l[T];b.copy(w),b.sub(E.multiplyScalar(E.dot(w))).normalize(),b.lengthSq()===0&&(Math.abs(_.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(_,b).normalize()),S.crossVectors(_,w);let P=S.dot(o[T])<0?-1:1;a.setXYZW(T,b.x,b.y,b.z,P)}for(let T=0,w=n.count;T<w;++T)c[T]&&M(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let i=new X,r=new X,a=new X,l=new X,o=new X,c=new X,h=new X,g=new X;if(e)for(let u=0,p=e.count;u<p;u+=3){let f=e.getX(u+0),x=e.getX(u+1),d=e.getX(u+2);i.fromBufferAttribute(t,f),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,d),h.subVectors(a,r),g.subVectors(i,r),h.cross(g),l.fromBufferAttribute(n,f),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,d),l.add(h),o.add(h),c.add(h),n.setXYZ(f,l.x,l.y,l.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),g.subVectors(i,r),h.cross(g),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ti.fromBufferAttribute(e,t),ti.normalize(),e.setXYZ(t,ti.x,ti.y,ti.z)}toNonIndexed(){function e(l,o){let c=l.array,h=l.itemSize,g=l.normalized,u=new c.constructor(o.length*h),p=0,f=0;for(let x=0,d=o.length;x<d;x++){l.isInterleavedBufferAttribute?p=o[x]*l.data.stride+l.offset:p=o[x]*h;for(let m=0;m<h;m++)u[f++]=c[p++]}return new un(u,h,g)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let l in i){let o=i[l],c=e(o,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,g=c.length;h<g;h++){let u=c[h],p=e(u,n);o.push(p)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let i={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let g=0,u=c.length;g<u;g++){let p=c[g];h.push(p.toJSON(e.data))}h.length>0&&(i[o]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],g=r[c];for(let u=0,p=g.length;u<p;u++)h.push(g[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let g=a[c];this.addGroup(g.start,g.count,g.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gl=new X,tf=new X,nf=new ot,gn=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Gl.subVectors(n,t).cross(tf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Gl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||nf.getNormalMatrix(e),i=this.coplanarPoint(Gl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},sf=0,Jn=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=qs,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uc,this.blendDst=dc,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ka,this.stencilZFail=ka,this.stencilZPass=ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new gn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new he().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var xi=new X,Vl=new X,ma=new X,ga=new X,Mr=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Vl.copy(e).add(t).multiplyScalar(.5),ma.copy(t).sub(e).normalize(),ga.copy(this.origin).sub(Vl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ma),l=ga.dot(this.direction),o=-ga.dot(ma),c=ga.lengthSq(),h=Math.abs(1-a*a),g,u,p,f;if(h>0)if(g=a*o-l,u=a*l-o,f=r*h,g>=0)if(u>=-f)if(u<=f){let x=1/h;g*=x,u*=x,p=g*(g+a*u+2*l)+u*(a*g+u+2*o)+c}else u=r,g=Math.max(0,-(a*u+l)),p=-g*g+u*(u+2*o)+c;else u=-r,g=Math.max(0,-(a*u+l)),p=-g*g+u*(u+2*o)+c;else u<=-f?(g=Math.max(0,-(-a*r+l)),u=g>0?-r:Math.min(Math.max(-r,-o),r),p=-g*g+u*(u+2*o)+c):u<=f?(g=0,u=Math.min(Math.max(-r,-o),r),p=u*(u+2*o)+c):(g=Math.max(0,-(a*r+l)),u=g>0?r:Math.min(Math.max(-r,-o),r),p=-g*g+u*(u+2*o)+c);else u=a>0?-r:r,g=Math.max(0,-(a*u+l)),p=-g*g+u*(u+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),i&&i.copy(Vl).addScaledVector(ma,u),p}intersectSphere(e,t){if(e.radius<0)return null;xi.subVectors(e.center,this.origin);let n=xi.dot(this.direction),i=xi.dot(xi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,g=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),g>=0?(l=(e.min.z-u.z)*g,o=(e.max.z-u.z)*g):(l=(e.max.z-u.z)*g,o=(e.min.z-u.z)*g),n>o||l>i)||((l>n||n!==n)&&(n=l),(o<i||i!==i)&&(i=o),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,g=e.x-a.x,u=e.y-a.y,p=e.z-a.z,f=t.x-a.x,x=t.y-a.y,d=t.z-a.z,m=n.x-a.x,v=n.y-a.y,y=n.z-a.z,b=Math.abs(o),S=Math.abs(c),E=Math.abs(h),_,M,T,w,C,P,I,F,V,Z,$,oe;if(b>=S&&b>=E?(T=o,P=g,V=f,oe=m,o>=0?(_=c,M=h,w=u,C=p,I=x,F=d,Z=v,$=y):(_=h,M=c,w=p,C=u,I=d,F=x,Z=y,$=v)):S>=E?(T=c,P=u,V=x,oe=v,c>=0?(_=h,M=o,w=p,C=g,I=d,F=f,Z=y,$=m):(_=o,M=h,w=g,C=p,I=f,F=d,Z=m,$=y)):(T=h,P=p,V=d,oe=y,h>=0?(_=o,M=c,w=g,C=u,I=f,F=x,Z=m,$=v):(_=c,M=o,w=u,C=g,I=x,F=f,Z=v,$=m)),T===0)return null;let ee=_/T,ce=M/T,ye=1/T,Re=w-ee*P,Je=C-ce*P,te=I-ee*V,be=F-ce*V,ze=Z-ee*oe,Xe=$-ce*oe,_e=ze*be-Xe*te,L=Re*Xe-Je*ze,z=te*Je-be*Re;if(i){if(_e<0||L<0||z<0)return null}else if((_e<0||L<0||z<0)&&(_e>0||L>0||z>0))return null;let k=_e+L+z;if(k===0)return null;let O=ye*(_e*P+L*V+z*oe);return(k>0?O<0:O>0)?null:this.at(O/k,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bn=class extends Jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Rh=new mt,Qi=new Mr,xa=new _i,Ch=new X,ya=new X,_a=new X,va=new X,Ph=new X,Ih=new X,Lh=new X,Ma=new he,ba=new he,Sa=new he,Wl=new At,Ea=new At,Dh=new X,Ta=new X,$t=class extends Mn{constructor(e=new Rt,t=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],l=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){Ea.setScalar(0);for(let c=0,h=a.length;c<h;c++){let g=o[c];g!==0&&(Wl.fromBufferAttribute(a[c],t),l?Ea.addScaledVector(Wl,g):Ea.addScaledVector(Wl.sub(n),g))}n.add(Ea)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(r),Qi.copy(e.ray).recast(e.near),!(xa.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(xa,Ch)===null||Qi.origin.distanceToSquared(Ch)>(e.far-e.near)**2))&&(Rh.copy(r).invert(),Qi.copy(e.ray).applyMatrix4(Rh),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,g=r.attributes.normal,u=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(a))for(let f=0,x=u.length;f<x;f++){let d=u[f],m=a[d.materialIndex],v=Math.max(d.start,p.start),y=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let b=v,S=y;b<S;b+=3){let E=l.getX(b),_=l.getX(b+1),M=l.getX(b+2);i=wa(this,m,e,n,c,h,g,E,_,M),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=d.materialIndex,t.push(i))}}else{let f=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let d=f,m=x;d<m;d+=3){let v=l.getX(d),y=l.getX(d+1),b=l.getX(d+2);i=wa(this,a,e,n,c,h,g,v,y,b),i&&(i.faceIndex=Math.floor(d/3),t.push(i))}}else if(o!==void 0)if(Array.isArray(a))for(let f=0,x=u.length;f<x;f++){let d=u[f],m=a[d.materialIndex],v=Math.max(d.start,p.start),y=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let b=v,S=y;b<S;b+=3){let E=b,_=b+1,M=b+2;i=wa(this,m,e,n,c,h,g,E,_,M),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=d.materialIndex,t.push(i))}}else{let f=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let d=f,m=x;d<m;d+=3){let v=d,y=d+1,b=d+2;i=wa(this,a,e,n,c,h,g,v,y,b),i&&(i.faceIndex=Math.floor(d/3),t.push(i))}}}};function rf(s,e,t,n,i,r,a,l){let o;if(e.side===sn?o=n.intersectTriangle(a,r,i,!0,l):o=n.intersectTriangle(i,r,a,e.side===Oi,l),o===null)return null;Ta.copy(l),Ta.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Ta);return c<t.near||c>t.far?null:{distance:c,point:Ta.clone(),object:s}}function wa(s,e,t,n,i,r,a,l,o,c){s.getVertexAttribute("position",l,ya),s.getVertexAttribute("position",o,_a),s.getVertexAttribute("position",c,va);let h=rf(s,e,t,n,ya,_a,va,Dh);if(h){let g=new X;vr.getBarycoord(Dh,ya,_a,va,g),i&&(s.getVertexAttribute("uv",l,Ma),s.getVertexAttribute("uv",o,ba),s.getVertexAttribute("uv",c,Sa),h.uv=new he().addScaledVector(Ma,g.x).addScaledVector(ba,g.y).addScaledVector(Sa,g.z)),r&&(s.getVertexAttribute("uv1",l,Ma),s.getVertexAttribute("uv1",o,ba),s.getVertexAttribute("uv1",c,Sa),h.uv1=new he().addScaledVector(Ma,g.x).addScaledVector(ba,g.y).addScaledVector(Sa,g.z)),a&&(s.getVertexAttribute("normal",l,Ph),s.getVertexAttribute("normal",o,Ih),s.getVertexAttribute("normal",c,Lh),h.normal=new X().addScaledVector(Ph,g.x).addScaledVector(Ih,g.y).addScaledVector(Lh,g.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:o,c,normal:new X,materialIndex:0};vr.getNormal(ya,_a,va,u.normal),h.face=u,h.barycoord=g}return h}var br=class extends _n{constructor(e=null,t=1,n=1,i,r,a,l,o,c=Ht,h=Ht,g,u){super(null,a,l,o,c,h,i,r,g,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Us=class extends un{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Es=new mt,zh=new mt,Aa=[],Nh=new oi,af=new mt,lr=new $t,cr=new _i,vi=class extends $t{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Us(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,af)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Es),Nh.copy(e.boundingBox).applyMatrix4(Es),this.boundingBox.union(Nh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Es),cr.copy(e.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(cr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=i[a+l]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cr.copy(this.boundingSphere),cr.applyMatrix4(n),e.ray.intersectsSphere(cr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Es),zh.multiplyMatrices(n,Es),lr.matrixWorld=zh,lr.raycast(e,Aa);for(let a=0,l=Aa.length;a<l;a++){let o=Aa[a];o.instanceId=r,o.object=this,t.push(o)}Aa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new br(new Float32Array(i*this.count),i,this.count,Eo,rn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=i*e;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ji=new _i,of=new he(.5,.5),Ra=new X,Ni=class{constructor(e=new gn,t=new gn,n=new gn,i=new gn,r=new gn,a=new gn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(i),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Un,n=!1){let i=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],g=r[5],u=r[6],p=r[7],f=r[8],x=r[9],d=r[10],m=r[11],v=r[12],y=r[13],b=r[14],S=r[15];if(i[0].setComponents(c-a,p-h,m-f,S-v).normalize(),i[1].setComponents(c+a,p+h,m+f,S+v).normalize(),i[2].setComponents(c+l,p+g,m+x,S+y).normalize(),i[3].setComponents(c-l,p-g,m-x,S-y).normalize(),n)i[4].setComponents(o,u,d,b).normalize(),i[5].setComponents(c-o,p-u,m-d,S-b).normalize();else if(i[4].setComponents(c-o,p-u,m-d,S-b).normalize(),t===Un)i[5].setComponents(c+o,p+u,m+d,S+b).normalize();else if(t===Is)i[5].setComponents(o,u,d,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){ji.center.set(0,0,0);let t=of.distanceTo(e.center);return ji.radius=.7071067811865476+t,ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ra.x=i.normal.x>0?e.max.x:e.min.x,Ra.y=i.normal.y>0?e.max.y:e.min.y,Ra.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fh=new mt,Ka=class s{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Fh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ni),n[i].setFromProjectionMatrix(Fh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Ni),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Qa=class extends Jn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Uh=new mt,jl=new Mr,Ca=new _i,Pa=new X,Sr=class extends Mn{constructor(e=new Rt,t=new Qa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(i),Ca.radius+=r,e.ray.intersectsSphere(Ca)===!1)return;Uh.copy(i).invert(),jl.copy(e.ray).applyMatrix4(Uh);let l=r/i.getMaxScaleOnAxis(),o=l*l,c=n.index,g=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let f=u,x=p;f<x;f++){let d=c.getX(f);Pa.fromBufferAttribute(g,d),kh(Pa,d,o,i,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(g.count,a.start+a.count);for(let f=u,x=p;f<x;f++)Pa.fromBufferAttribute(g,f),kh(Pa,f,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function kh(s,e,t,n,i,r,a){let l=jl.distanceSqToPoint(s);if(l<t){let o=new X;jl.closestPointToPoint(s,o),o.applyMatrix4(n);let c=i.ray.origin.distanceTo(o);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Er=class extends _n{constructor(e=[],t=Ei,n,i,r,a,l,o,c,h){super(e,t,n,i,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tr=class extends _n{constructor(e,t,n,i,r,a,l,o,c){super(e,t,n,i,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Kn=class extends _n{constructor(e,t,n=Dn,i,r,a,l=Ht,o=Ht,c,h=ri,g=1){if(h!==ri&&h!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:g};super(u,i,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ds(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wr=class extends Kn{constructor(e,t=Dn,n=Ei,i,r,a=Ht,l=Ht,o,c=ri){let h={width:e,height:e,depth:1},g=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,l,o,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ar=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},en=class s extends Rt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let l=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],g=[],u=0,p=0;f("z","y","x",-1,-1,n,t,e,a,r,0),f("z","y","x",1,-1,n,t,-e,a,r,1),f("x","z","y",1,1,e,n,t,i,a,2),f("x","z","y",1,-1,e,n,-t,i,a,3),f("x","y","z",1,-1,e,t,n,i,r,4),f("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(o),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(g,2));function f(x,d,m,v,y,b,S,E,_,M,T){let w=b/_,C=S/M,P=b/2,I=S/2,F=E/2,V=_+1,Z=M+1,$=0,oe=0,ee=new X;for(let ce=0;ce<Z;ce++){let ye=ce*C-I;for(let Re=0;Re<V;Re++){let Je=Re*w-P;ee[x]=Je*v,ee[d]=ye*y,ee[m]=F,c.push(ee.x,ee.y,ee.z),ee[x]=0,ee[d]=0,ee[m]=E>0?1:-1,h.push(ee.x,ee.y,ee.z),g.push(Re/_),g.push(1-ce/M),$+=1}}for(let ce=0;ce<M;ce++)for(let ye=0;ye<_;ye++){let Re=u+ye+V*ce,Je=u+ye+V*(ce+1),te=u+(ye+1)+V*(ce+1),be=u+(ye+1)+V*ce;o.push(Re,Je,be),o.push(Je,te,be),oe+=6}l.addGroup(p,oe,T),p+=oe,u+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},bn=class s extends Rt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],l=[],o=[],c=[],h=t/2,g=Math.PI/2*e,u=t,p=2*g+u,f=n*2+r,x=i+1,d=new X,m=new X;for(let v=0;v<=f;v++){let y=0,b=0,S=0,E=0;if(v<=n){let T=v/n,w=T*Math.PI/2;b=-h-e*Math.cos(w),S=e*Math.sin(w),E=-e*Math.cos(w),y=T*g}else if(v<=n+r){let T=(v-n)/r;b=-h+T*t,S=e,E=0,y=g+T*u}else{let T=(v-n-r)/n,w=T*Math.PI/2;b=h+e*Math.sin(w),S=e*Math.cos(w),E=e*Math.sin(w),y=g+u+T*g}let _=Math.max(0,Math.min(1,y/p)),M=0;v===0?M=-.5/i:v===f&&(M=.5/i);for(let T=0;T<=i;T++){let w=T/i,C=w*Math.PI*2,P=Math.sin(C),I=Math.cos(C);m.x=-S*I,m.y=b,m.z=S*P,l.push(m.x,m.y,m.z),d.set(-S*I,E,S*P),d.normalize(),o.push(d.x,d.y,d.z),c.push(w+M,_)}if(v>0){let T=(v-1)*x;for(let w=0;w<i;w++){let C=T+w,P=T+w+1,I=v*x+w,F=v*x+w+1;a.push(C,P,I),a.push(P,F,I)}}}this.setIndex(a),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(o,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Mi=class s extends Rt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],l=[],o=[],c=new X,h=new he;a.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let g=0,u=3;g<=t;g++,u+=3){let p=n+g/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,o.push(h.x,h.y)}for(let g=1;g<=t;g++)r.push(g,g+1,0);this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ye=class s extends Rt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],g=[],u=[],p=[],f=0,x=[],d=n/2,m=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(p,2));function v(){let b=new X,S=new X,E=0,_=(t-e)/n;for(let M=0;M<=r;M++){let T=[],w=M/r,C=w*(t-e)+e;for(let P=0;P<=i;P++){let I=P/i,F=I*o+l,V=Math.sin(F),Z=Math.cos(F);S.x=C*V,S.y=-w*n+d,S.z=C*Z,g.push(S.x,S.y,S.z),b.set(V,_,Z).normalize(),u.push(b.x,b.y,b.z),p.push(I,1-w),T.push(f++)}x.push(T)}for(let M=0;M<i;M++)for(let T=0;T<r;T++){let w=x[T][M],C=x[T+1][M],P=x[T+1][M+1],I=x[T][M+1];(e>0||T!==0)&&(h.push(w,C,I),E+=3),(t>0||T!==r-1)&&(h.push(C,P,I),E+=3)}c.addGroup(m,E,0),m+=E}function y(b){let S=f,E=new he,_=new X,M=0,T=b===!0?e:t,w=b===!0?1:-1;for(let P=1;P<=i;P++)g.push(0,d*w,0),u.push(0,w,0),p.push(.5,.5),f++;let C=f;for(let P=0;P<=i;P++){let F=P/i*o+l,V=Math.cos(F),Z=Math.sin(F);_.x=T*Z,_.y=d*w,_.z=T*V,g.push(_.x,_.y,_.z),u.push(0,w,0),E.x=V*.5+.5,E.y=Z*.5*w+.5,p.push(E.x,E.y),f++}for(let P=0;P<i;P++){let I=S+P,F=C+P;b===!0?h.push(F,F+1,I):h.push(F+1,F,I),M+=3}c.addGroup(m,M,b===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ks=class s extends Ye{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,l=Math.PI*2){super(0,e,t,n,i,r,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let l=0,o=r-1,c;for(;l<=o;)if(i=Math.floor(l+(o-l)/2),c=n[i]-a,c<0)l=i+1;else if(c>0)o=i-1;else{o=i;break}if(i=o,n[i]===a)return i/(r-1);let h=n[i],u=n[i+1]-h,p=(a-h)/u;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),l=this.getPoint(r),o=t||(a.isVector2?new he:new X);return o.copy(l).sub(a).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new X,i=[],r=[],a=[],l=new X,o=new mt;for(let p=0;p<=e;p++){let f=p/e;i[p]=this.getTangentAt(f,new X)}r[0]=new X,a[0]=new X;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),g=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),g<=c&&(c=g,n.set(0,1,0)),u<=c&&n.set(0,0,1),l.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],l),a[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),l.crossVectors(i[p-1],i[p]),l.length()>Number.EPSILON){l.normalize();let f=Math.acos(ft(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(o.makeRotationAxis(l,f))}a[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(ft(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(l.crossVectors(r[0],r[e]))>0&&(p=-p);for(let f=1;f<=e;f++)r[f].applyMatrix4(o.makeRotationAxis(i[f],p*f)),a[f].crossVectors(i[f],r[f])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Bs=class extends Pn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(e,t=new he){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let l=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),g=Math.sin(this.aRotation),u=o-this.aX,p=c-this.aY;o=u*h-p*g+this.aX,c=u*g+p*h+this.aY}return n.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ja=class extends Bs{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function zc(){let s=0,e=0,t=0,n=0;function i(r,a,l,o){s=r,e=l,t=-3*r+3*a-2*l-o,n=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){i(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,h,g){let u=(a-r)/c-(l-r)/(c+h)+(l-a)/h,p=(l-a)/h-(o-a)/(h+g)+(o-l)/g;u*=h,p*=h,i(a,l,u,p)},calc:function(r){let a=r*r,l=a*r;return s+e*r+t*a+n*l}}}var Bh=new X,Oh=new X,Xl=new zc,ql=new zc,Yl=new zc,Fi=class extends Pn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new X){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,h;this.closed||l>0?c=i[(l-1)%r]:(Oh.subVectors(i[0],i[1]).add(i[0]),c=Oh);let g=i[l%r],u=i[(l+1)%r];if(this.closed||l+2<r?h=i[(l+2)%r]:(Bh.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Bh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(g),p),x=Math.pow(g.distanceToSquared(u),p),d=Math.pow(u.distanceToSquared(h),p);x<1e-4&&(x=1),f<1e-4&&(f=x),d<1e-4&&(d=x),Xl.initNonuniformCatmullRom(c.x,g.x,u.x,h.x,f,x,d),ql.initNonuniformCatmullRom(c.y,g.y,u.y,h.y,f,x,d),Yl.initNonuniformCatmullRom(c.z,g.z,u.z,h.z,f,x,d)}else this.curveType==="catmullrom"&&(Xl.initCatmullRom(c.x,g.x,u.x,h.x,this.tension),ql.initCatmullRom(c.y,g.y,u.y,h.y,this.tension),Yl.initCatmullRom(c.z,g.z,u.z,h.z,this.tension));return n.set(Xl.calc(o),ql.calc(o),Yl.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new X().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Hh(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,l=s*s,o=s*l;return(2*t-2*n+r+a)*o+(-3*t+3*n-2*r-a)*l+r*s+t}function lf(s,e){let t=1-s;return t*t*e}function cf(s,e){return 2*(1-s)*s*e}function hf(s,e){return s*s*e}function ur(s,e,t,n){return lf(s,e)+cf(s,t)+hf(s,n)}function uf(s,e){let t=1-s;return t*t*t*e}function df(s,e){let t=1-s;return 3*t*t*s*e}function ff(s,e){return 3*(1-s)*s*s*e}function pf(s,e){return s*s*s*e}function dr(s,e,t,n,i){return uf(s,e)+df(s,t)+ff(s,n)+pf(s,i)}var Rr=class extends Pn{constructor(e=new he,t=new he,n=new he,i=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new he){let n=t,i=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(dr(e,i.x,r.x,a.x,l.x),dr(e,i.y,r.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},eo=class extends Pn{constructor(e=new X,t=new X,n=new X,i=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new X){let n=t,i=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(dr(e,i.x,r.x,a.x,l.x),dr(e,i.y,r.y,a.y,l.y),dr(e,i.z,r.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cr=class extends Pn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends Pn{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pr=class extends Pn{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ur(e,i.x,r.x,a.x),ur(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ts=class extends Pn{constructor(e=new X,t=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ur(e,i.x,r.x,a.x),ur(e,i.y,r.y,a.y),ur(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},In=class extends Pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),l=r-a,o=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],g=i[a>i.length-3?i.length-1:a+2];return n.set(Hh(l,o.x,c.x,h.x,g.x),Hh(l,o.y,c.y,h.y,g.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new he().fromArray(i))}return this}},no=Object.freeze({__proto__:null,ArcCurve:ja,CatmullRomCurve3:Fi,CubicBezierCurve:Rr,CubicBezierCurve3:eo,EllipseCurve:Bs,LineCurve:Cr,LineCurve3:to,QuadraticBezierCurve:Pr,QuadraticBezierCurve3:ts,SplineCurve:In}),io=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new no[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,l=this.curves[r],o=l.getLength(),c=o===0?0:1-a/o;return l.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],l=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,o=a.getPoints(l);for(let c=0;c<o.length;c++){let h=o[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new no[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},bi=class extends io{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Cr(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Pr(this.currentPoint.clone(),new he(e,t),new he(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let l=new Rr(this.currentPoint.clone(),new he(e,t),new he(n,i),new he(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new In(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+l,t+o,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,l,o){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,l,o),this}absellipse(e,t,n,i,r,a,l,o){let c=new Bs(e,t,n,i,r,a,l,o);if(this.curves.length>0){let g=c.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},tn=class extends bi{constructor(e){super(e),this.uuid=Zs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new bi().fromJSON(i))}return this}};function mf(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=zu(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let l,o,c;if(n&&(r=vf(s,e,r,t)),s.length>80*t){l=s[0],o=s[1];let h=l,g=o;for(let u=t;u<i;u+=t){let p=s[u],f=s[u+1];p<l&&(l=p),f<o&&(o=f),p>h&&(h=p),f>g&&(g=f)}c=Math.max(h-l,g-o),c=c!==0?32767/c:0}return Ir(r,a,t,l,o,c,0),a}function zu(s,e,t,n,i){let r;if(i===If(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=Gh(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Gh(a/n|0,s[a],s[a+1],r);return r&&Os(r,r.next)&&(Dr(r),r=r.next),r}function ns(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Os(t,t.next)||Ot(t.prev,t,t.next)===0)){if(Dr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ir(s,e,t,n,i,r,a){if(!s)return;!a&&r&&Tf(s,n,i,r);let l=s;for(;s.prev!==s.next;){let o=s.prev,c=s.next;if(r?xf(s,n,i,r):gf(s)){e.push(o.i,s.i,c.i),Dr(s),s=c.next,l=c.next;continue}if(s=c,s===l){a?a===1?(s=yf(ns(s),e),Ir(s,e,t,n,i,r,2)):a===2&&_f(s,e,t,n,i,r):Ir(ns(s),e,t,n,i,r,1);break}}}function gf(s){let e=s.prev,t=s,n=s.next;if(Ot(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,l=e.y,o=t.y,c=n.y,h=Math.min(i,r,a),g=Math.min(l,o,c),u=Math.max(i,r,a),p=Math.max(l,o,c),f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=u&&f.y>=g&&f.y<=p&&hr(i,l,r,o,a,c,f.x,f.y)&&Ot(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function xf(s,e,t,n){let i=s.prev,r=s,a=s.next;if(Ot(i,r,a)>=0)return!1;let l=i.x,o=r.x,c=a.x,h=i.y,g=r.y,u=a.y,p=Math.min(l,o,c),f=Math.min(h,g,u),x=Math.max(l,o,c),d=Math.max(h,g,u),m=ec(p,f,e,t,n),v=ec(x,d,e,t,n),y=s.prevZ,b=s.nextZ;for(;y&&y.z>=m&&b&&b.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=f&&y.y<=d&&y!==i&&y!==a&&hr(l,h,o,g,c,u,y.x,y.y)&&Ot(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=x&&b.y>=f&&b.y<=d&&b!==i&&b!==a&&hr(l,h,o,g,c,u,b.x,b.y)&&Ot(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=m;){if(y.x>=p&&y.x<=x&&y.y>=f&&y.y<=d&&y!==i&&y!==a&&hr(l,h,o,g,c,u,y.x,y.y)&&Ot(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=x&&b.y>=f&&b.y<=d&&b!==i&&b!==a&&hr(l,h,o,g,c,u,b.x,b.y)&&Ot(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function yf(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Os(n,i)&&Fu(n,t,t.next,i)&&Lr(n,i)&&Lr(i,n)&&(e.push(n.i,t.i,i.i),Dr(t),Dr(t.next),t=s=i),t=t.next}while(t!==s);return ns(t)}function _f(s,e,t,n,i,r){let a=s;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&Rf(a,l)){let o=Uu(a,l);a=ns(a,a.next),o=ns(o,o.next),Ir(a,e,t,n,i,r,0),Ir(o,e,t,n,i,r,0);return}l=l.next}a=a.next}while(a!==s)}function vf(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let l=e[r]*n,o=r<a-1?e[r+1]*n:s.length,c=zu(s,l,o,n,!1);c===c.next&&(c.steiner=!0),i.push(Af(c))}i.sort(Mf);for(let r=0;r<i.length;r++)t=bf(i[r],t);return t}function Mf(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function bf(s,e){let t=Sf(s,e);if(!t)return e;let n=Uu(t,s);return ns(n,n.next),ns(t,t.next)}function Sf(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(Os(s,t))return t;do{if(Os(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let g=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(g<=n&&g>r&&(r=g,a=t.x<t.next.x?t:t.next,g===n))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,o=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=o&&n!==t.x&&Nu(i<c?n:r,i,o,c,i<c?r:n,i,t.x,t.y)){let g=Math.abs(i-t.y)/(n-t.x);Lr(t,s)&&(g<h||g===h&&(t.x>a.x||t.x===a.x&&Ef(a,t)))&&(a=t,h=g)}t=t.next}while(t!==l);return a}function Ef(s,e){return Ot(s.prev,s,e.prev)<0&&Ot(e.next,s,s.next)<0}function Tf(s,e,t,n){let i=s;do i.z===0&&(i.z=ec(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,wf(i)}function wf(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,l=0;for(let c=0;c<t&&(l++,a=a.nextZ,!!a);c++);let o=t;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,l--):(i=a,a=a.nextZ,o--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function ec(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Af(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Nu(s,e,t,n,i,r,a,l){return(i-a)*(e-l)>=(s-a)*(r-l)&&(s-a)*(n-l)>=(t-a)*(e-l)&&(t-a)*(r-l)>=(i-a)*(n-l)}function hr(s,e,t,n,i,r,a,l){return!(s===a&&e===l)&&Nu(s,e,t,n,i,r,a,l)}function Rf(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Cf(s,e)&&(Lr(s,e)&&Lr(e,s)&&Pf(s,e)&&(Ot(s.prev,s,e.prev)||Ot(s,e.prev,e))||Os(s,e)&&Ot(s.prev,s,s.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Os(s,e){return s.x===e.x&&s.y===e.y}function Fu(s,e,t,n){let i=La(Ot(s,e,t)),r=La(Ot(s,e,n)),a=La(Ot(t,n,s)),l=La(Ot(t,n,e));return!!(i!==r&&a!==l||i===0&&Ia(s,t,e)||r===0&&Ia(s,n,e)||a===0&&Ia(t,s,n)||l===0&&Ia(t,e,n))}function Ia(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function La(s){return s>0?1:s<0?-1:0}function Cf(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Fu(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Lr(s,e){return Ot(s.prev,s,s.next)<0?Ot(s,e,s.next)>=0&&Ot(s,s.prev,e)>=0:Ot(s,e,s.prev)<0||Ot(s,s.next,e)<0}function Pf(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Uu(s,e){let t=tc(s.i,s.x,s.y),n=tc(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Gh(s,e,t,n){let i=tc(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Dr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function tc(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function If(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var nc=class{static triangulate(e,t,n=2){return mf(e,t,n)}},si=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Vh(e),Wh(n,e);let a=e.length;t.forEach(Vh);for(let o=0;o<t.length;o++)i.push(a),a+=t[o].length,Wh(n,t[o]);let l=nc.triangulate(n,i);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}};function Vh(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Wh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Sn=class s extends Rt{constructor(e=new tn([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let l=0,o=e.length;l<o;l++){let c=e[l];a(c)}this.setAttribute("position",new je(i,3)),this.setAttribute("uv",new je(r,2)),this.computeVertexNormals();function a(l){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,g=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,d=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Lf,y,b=!1,S,E,_,M;if(m){y=m.getSpacedPoints(h),b=!0,u=!1;let N=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,N),E=new X,_=new X,M=new X}u||(d=0,p=0,f=0,x=0);let T=l.extractPoints(c),w=T.shape,C=T.holes;!si.isClockWise(w)&&(w=w.reverse());for(let N=0,q=C.length;N<q;N++){let re=C[N];si.isClockWise(re)&&(C[N]=re.reverse())}function I(N){let re=10000000000000001e-36,pe=N[0];for(let me=1;me<=N.length;me++){let Ke=me%N.length,Be=N[Ke],ct=Be.x-pe.x,_t=Be.y-pe.y,Et=ct*ct+_t*_t,W=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(pe.x),Math.abs(pe.y)),qt=re*W*W;if(Et<=qt){N.splice(Ke,1),me--;continue}pe=Be}}I(w),C.forEach(I);let F=C.length,V=w;for(let N=0;N<F;N++){let q=C[N];w=w.concat(q)}function Z(N,q,re){return q||et("ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(q,re)}let $=w.length;function oe(N,q,re){let pe,me,Ke,Be=N.x-q.x,ct=N.y-q.y,_t=re.x-N.x,Et=re.y-N.y,W=Be*Be+ct*ct,qt=Be*Et-ct*_t;if(Math.abs(qt)>Number.EPSILON){let xt=Math.sqrt(W),Lt=Math.sqrt(_t*_t+Et*Et),ve=q.x-ct/xt,Vt=q.y+Be/xt,Qe=re.x-Et/Lt,at=re.y+_t/Lt,D=((Qe-ve)*Et-(at-Vt)*_t)/(Be*Et-ct*_t);pe=ve+Be*D-N.x,me=Vt+ct*D-N.y;let A=pe*pe+me*me;if(A<=2)return new he(pe,me);Ke=Math.sqrt(A/2)}else{let xt=!1;Be>Number.EPSILON?_t>Number.EPSILON&&(xt=!0):Be<-Number.EPSILON?_t<-Number.EPSILON&&(xt=!0):Math.sign(ct)===Math.sign(Et)&&(xt=!0),xt?(pe=-ct,me=Be,Ke=Math.sqrt(W)):(pe=Be,me=ct,Ke=Math.sqrt(W/2))}return new he(pe/Ke,me/Ke)}let ee=[];for(let N=0,q=V.length,re=q-1,pe=N+1;N<q;N++,re++,pe++)re===q&&(re=0),pe===q&&(pe=0),ee[N]=oe(V[N],V[re],V[pe]);let ce=[],ye,Re=ee.concat();for(let N=0,q=F;N<q;N++){let re=C[N];ye=[];for(let pe=0,me=re.length,Ke=me-1,Be=pe+1;pe<me;pe++,Ke++,Be++)Ke===me&&(Ke=0),Be===me&&(Be=0),ye[pe]=oe(re[pe],re[Ke],re[Be]);ce.push(ye),Re=Re.concat(ye)}let Je;if(d===0)Je=si.triangulateShape(V,C);else{let N=[],q=[];for(let re=0;re<d;re++){let pe=re/d,me=p*Math.cos(pe*Math.PI/2),Ke=f*Math.sin(pe*Math.PI/2)+x;for(let Be=0,ct=V.length;Be<ct;Be++){let _t=Z(V[Be],ee[Be],Ke);L(_t.x,_t.y,-me),pe===0&&N.push(_t)}for(let Be=0,ct=F;Be<ct;Be++){let _t=C[Be];ye=ce[Be];let Et=[];for(let W=0,qt=_t.length;W<qt;W++){let xt=Z(_t[W],ye[W],Ke);L(xt.x,xt.y,-me),pe===0&&Et.push(xt)}pe===0&&q.push(Et)}}Je=si.triangulateShape(N,q)}let te=Je.length,be=f+x;for(let N=0;N<$;N++){let q=u?Z(w[N],Re[N],be):w[N];b?(_.copy(S.normals[0]).multiplyScalar(q.x),E.copy(S.binormals[0]).multiplyScalar(q.y),M.copy(y[0]).add(_).add(E),L(M.x,M.y,M.z)):L(q.x,q.y,0)}for(let N=1;N<=h;N++)for(let q=0;q<$;q++){let re=u?Z(w[q],Re[q],be):w[q];b?(_.copy(S.normals[N]).multiplyScalar(re.x),E.copy(S.binormals[N]).multiplyScalar(re.y),M.copy(y[N]).add(_).add(E),L(M.x,M.y,M.z)):L(re.x,re.y,g/h*N)}for(let N=d-1;N>=0;N--){let q=N/d,re=p*Math.cos(q*Math.PI/2),pe=f*Math.sin(q*Math.PI/2)+x;for(let me=0,Ke=V.length;me<Ke;me++){let Be=Z(V[me],ee[me],pe);L(Be.x,Be.y,g+re)}for(let me=0,Ke=C.length;me<Ke;me++){let Be=C[me];ye=ce[me];for(let ct=0,_t=Be.length;ct<_t;ct++){let Et=Z(Be[ct],ye[ct],pe);b?L(Et.x,Et.y+y[h-1].y,y[h-1].x+re):L(Et.x,Et.y,g+re)}}}ze(),Xe();function ze(){let N=i.length/3;if(u){let q=0,re=$*q;for(let pe=0;pe<te;pe++){let me=Je[pe];z(me[2]+re,me[1]+re,me[0]+re)}q=h+d*2,re=$*q;for(let pe=0;pe<te;pe++){let me=Je[pe];z(me[0]+re,me[1]+re,me[2]+re)}}else{for(let q=0;q<te;q++){let re=Je[q];z(re[2],re[1],re[0])}for(let q=0;q<te;q++){let re=Je[q];z(re[0]+$*h,re[1]+$*h,re[2]+$*h)}}n.addGroup(N,i.length/3-N,0)}function Xe(){let N=i.length/3,q=0;_e(V,q),q+=V.length;for(let re=0,pe=C.length;re<pe;re++){let me=C[re];_e(me,q),q+=me.length}n.addGroup(N,i.length/3-N,1)}function _e(N,q){let re=N.length;for(;--re>=0;){let pe=re,me=re-1;me<0&&(me=N.length-1);for(let Ke=0,Be=h+d*2;Ke<Be;Ke++){let ct=$*Ke,_t=$*(Ke+1),Et=q+pe+ct,W=q+me+ct,qt=q+me+_t,xt=q+pe+_t;k(Et,W,qt,xt)}}}function L(N,q,re){o.push(N),o.push(q),o.push(re)}function z(N,q,re){O(N),O(q),O(re);let pe=i.length/3,me=v.generateTopUV(n,i,pe-3,pe-2,pe-1);Y(me[0]),Y(me[1]),Y(me[2])}function k(N,q,re,pe){O(N),O(q),O(pe),O(q),O(re),O(pe);let me=i.length/3,Ke=v.generateSideWallUV(n,i,me-6,me-3,me-2,me-1);Y(Ke[0]),Y(Ke[1]),Y(Ke[3]),Y(Ke[1]),Y(Ke[2]),Y(Ke[3])}function O(N){i.push(o[N*3+0]),i.push(o[N*3+1]),i.push(o[N*3+2])}function Y(N){r.push(N.x),r.push(N.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Df(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let l=t[e.shapes[r]];n.push(l)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new no[i.type]().fromJSON(i)),new s(n,e.options)}},Lf={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],l=e[n*3],o=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new he(r,a),new he(l,o),new he(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],l=e[t*3+1],o=e[t*3+2],c=e[n*3],h=e[n*3+1],g=e[n*3+2],u=e[i*3],p=e[i*3+1],f=e[i*3+2],x=e[r*3],d=e[r*3+1],m=e[r*3+2];return Math.abs(l-h)<Math.abs(a-c)?[new he(a,1-o),new he(c,1-g),new he(u,1-f),new he(x,1-m)]:[new he(l,1-o),new he(h,1-g),new he(p,1-f),new he(d,1-m)]}};function Df(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Si=class s extends Rt{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ft(i,0,Math.PI*2);let r=[],a=[],l=[],o=[],c=[],h=1/t,g=new X,u=new he,p=new X,f=new X,x=new X,d=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:d=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,p.x=m*1,p.y=-d,p.z=m*0,x.copy(p),p.normalize(),o.push(p.x,p.y,p.z);break;case e.length-1:x.normalize(),o.push(x.x,x.y,x.z);break;default:d=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,p.x=m*1,p.y=-d,p.z=m*0,f.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),o.push(p.x,p.y,p.z),x.copy(f)}for(let v=0;v<=t;v++){let y=n+v*h*i,b=Math.sin(y),S=Math.cos(y);for(let E=0;E<=e.length-1;E++){g.x=e[E].x*b,g.y=e[E].y,g.z=e[E].x*S,a.push(g.x,g.y,g.z),u.x=v/t,u.y=E/(e.length-1),l.push(u.x,u.y);let _=o[3*E+0]*b,M=o[3*E+1],T=o[3*E+0]*S;c.push(_,M,T)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let b=y+v*e.length,S=b,E=b+e.length,_=b+e.length+1,M=b+1;r.push(S,E,M),r.push(_,M,E)}this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("uv",new je(l,2)),this.setAttribute("normal",new je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var kt=class s extends Rt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,l=Math.floor(n),o=Math.floor(i),c=l+1,h=o+1,g=e/l,u=t/o,p=[],f=[],x=[],d=[];for(let m=0;m<h;m++){let v=m*u-a;for(let y=0;y<c;y++){let b=y*g-r;f.push(b,-v,0),x.push(0,0,1),d.push(y/l),d.push(1-m/o)}}for(let m=0;m<o;m++)for(let v=0;v<l;v++){let y=v+c*m,b=v+c*(m+1),S=v+1+c*(m+1),E=v+1+c*m;p.push(y,b,E),p.push(b,S,E)}this.setIndex(p),this.setAttribute("position",new je(f,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},is=class s extends Rt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let l=[],o=[],c=[],h=[],g=e,u=(t-e)/i,p=new X,f=new he;for(let x=0;x<=i;x++){for(let d=0;d<=n;d++){let m=r+d/n*a;p.x=g*Math.cos(m),p.y=g*Math.sin(m),o.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}g+=u}for(let x=0;x<i;x++){let d=x*(n+1);for(let m=0;m<n;m++){let v=m+d,y=v,b=v+n+1,S=v+n+2,E=v+1;l.push(y,b,E),l.push(b,S,E)}}this.setIndex(l),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},zr=class s extends Rt{constructor(e=new tn([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],l=0,o=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(l,o,h),l+=o,o=0;this.setIndex(n),this.setAttribute("position",new je(i,3)),this.setAttribute("normal",new je(r,3)),this.setAttribute("uv",new je(a,2));function c(h){let g=i.length/3,u=h.extractPoints(t),p=u.shape,f=u.holes;si.isClockWise(p)===!1&&(p=p.reverse());for(let d=0,m=f.length;d<m;d++){let v=f[d];si.isClockWise(v)===!0&&(f[d]=v.reverse())}let x=si.triangulateShape(p,f);for(let d=0,m=f.length;d<m;d++){let v=f[d];p=p.concat(v)}for(let d=0,m=p.length;d<m;d++){let v=p[d];i.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let d=0,m=x.length;d<m;d++){let v=x[d],y=v[0]+g,b=v[1]+g,S=v[2]+g;n.push(y,b,S),o+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return zf(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function zf(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var qe=class s extends Rt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,h=[],g=new X,u=new X,p=[],f=[],x=[],d=[];for(let m=0;m<=n;m++){let v=[],y=m/n,b=a+y*l,S=e*Math.cos(b),E=Math.sqrt(e*e-S*S),_=0;m===0&&a===0?_=.5/t:m===n&&o===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let T=M/t,w=i+T*r;g.x=-E*Math.cos(w),g.y=S,g.z=E*Math.sin(w),f.push(g.x,g.y,g.z),u.copy(g).normalize(),x.push(u.x,u.y,u.z),d.push(T+_,1-y),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let y=h[m][v+1],b=h[m][v],S=h[m+1][v],E=h[m+1][v+1];(m!==0||a>0)&&p.push(y,b,E),(m!==n-1||o<Math.PI)&&p.push(b,S,E)}this.setIndex(p),this.setAttribute("position",new je(f,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xt=class s extends Rt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),i=Math.floor(i);let o=[],c=[],h=[],g=[],u=new X,p=new X,f=new X;for(let x=0;x<=n;x++){let d=a+x/n*l;for(let m=0;m<=i;m++){let v=m/i*r;p.x=(e+t*Math.cos(d))*Math.cos(v),p.y=(e+t*Math.cos(d))*Math.sin(v),p.z=t*Math.sin(d),c.push(p.x,p.y,p.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),f.subVectors(p,u).normalize(),h.push(f.x,f.y,f.z),g.push(m/i),g.push(x/n)}}for(let x=1;x<=n;x++)for(let d=1;d<=i;d++){let m=(i+1)*x+d-1,v=(i+1)*(x-1)+d-1,y=(i+1)*(x-1)+d,b=(i+1)*x+d;o.push(m,v,b),o.push(v,y,b)}this.setIndex(o),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ss=class s extends Rt{constructor(e=new ts(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new X,o=new X,c=new he,h=new X,g=[],u=[],p=[],f=[];x(),this.setIndex(f),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(p,2));function x(){for(let y=0;y<t;y++)d(y);d(r===!1?t:0),v(),m()}function d(y){h=e.getPointAt(y/t,h);let b=a.normals[y],S=a.binormals[y];for(let E=0;E<=i;E++){let _=E/i*Math.PI*2,M=Math.sin(_),T=-Math.cos(_);o.x=T*b.x+M*S.x,o.y=T*b.y+M*S.y,o.z=T*b.z+M*S.z,o.normalize(),u.push(o.x,o.y,o.z),l.x=h.x+n*o.x,l.y=h.y+n*o.y,l.z=h.z+n*o.z,g.push(l.x,l.y,l.z)}}function m(){for(let y=1;y<=t;y++)for(let b=1;b<=i;b++){let S=(i+1)*(y-1)+(b-1),E=(i+1)*y+(b-1),_=(i+1)*y+b,M=(i+1)*(y-1)+b;f.push(S,E,M),f.push(E,_,M)}}function v(){for(let y=0;y<=t;y++)for(let b=0;b<=i;b++)c.x=y/t,c.y=b/i,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new no[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function us(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Xh(i))i.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Xh(i[0])){let r=[];for(let a=0,l=i.length;a<l;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function dn(s){let e={};for(let t=0;t<s.length;t++){let n=us(s[t]);for(let i in n)e[i]=n[i]}return e}function Xh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Nf(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Nc(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var ku={clone:us,merge:dn},Ff=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends Jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ff,this.fragmentShader=Uf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=Nf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new We().setHex(i.value);break;case"v2":this.uniforms[n].value=new he().fromArray(i.value);break;case"v3":this.uniforms[n].value=new X().fromArray(i.value);break;case"v4":this.uniforms[n].value=new At().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ot().fromArray(i.value);break;case"m4":this.uniforms[n].value=new mt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},so=class extends En{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ct=class extends Jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Oe=class extends Ct{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ro=class extends Jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ao=class extends Jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ts(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Da(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Ui=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let l=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oo=class extends Ui{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jl,endingEnd:Jl}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,l=i[r],o=i[a];if(l===void 0)switch(this.getSettings_().endingStart){case Kl:r=e,l=2*t-n;break;case Ql:r=i.length-2,l=t+i[r]-i[r+1];break;default:r=e,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Kl:a=e,o=2*n-t;break;case Ql:a=1,o=n+i[1]-i[0];break;default:a=e-1,o=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this._offsetPrev,g=this._offsetNext,u=this._weightPrev,p=this._weightNext,f=(n-t)/(i-t),x=f*f,d=x*f,m=-u*d+2*u*x-u*f,v=(1+u)*d+(-1.5-2*u)*x+(-.5+u)*f+1,y=(-1-p)*d+(1.5+p)*x+.5*f,b=p*d-p*x;for(let S=0;S!==l;++S)r[S]=m*a[h+S]+v*a[c+S]+y*a[o+S]+b*a[g+S];return r}},lo=class extends Ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=(n-t)/(i-t),g=1-h;for(let u=0;u!==l;++u)r[u]=a[c+u]*g+a[o+u]*h;return r}},co=class extends Ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ho=class extends Ui{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this.inTangents,g=this.outTangents;if(!h||!g){let f=(n-t)/(i-t),x=1-f;for(let d=0;d!==l;++d)r[d]=a[c+d]*x+a[o+d]*f;return r}let u=l*2,p=e-1;for(let f=0;f!==l;++f){let x=a[c+f],d=a[o+f],m=p*u+f*2,v=g[m],y=g[m+1],b=e*u+f*2,S=h[b],E=h[b+1],_=Bf(n,t,v,S,i);r[f]=Bu(_,x,y,E,d)}return r}};function Bu(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function kf(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function Bf(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let l=Bu(r,e,t,n,i)-s;if(Math.abs(l)<1e-10)break;let o=kf(r,e,t,n,i);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Ln=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ts(t,this.TimeBufferType),this.values=Ts(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ts(e.times,Array),values:Ts(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Da(e.settings)&&(n.settings={inTangents:Ts(e.settings.inTangents,Array),outTangents:Ts(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ho(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fr:t=this.InterpolantFactoryMethodDiscrete;break;case Ya:t=this.InterpolantFactoryMethodLinear;break;case Ua:t=this.InterpolantFactoryMethodSmooth;break;case $l:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return Ya;case this.InterpolantFactoryMethodSmooth:return Ua;case this.InterpolantFactoryMethodBezier:return $l}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Da(this.settings)&&(qh(this.settings.inTangents,e),qh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Da(this.settings)&&(Yh(this.settings.inTangents,e),Yh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){et("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){et("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(i!==void 0&&Ud(i))for(let l=0,o=i.length;l!==o;++l){let c=i[l];if(isNaN(c)){et("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ua,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],h=e[l+1];if(c!==h&&(l!==1||c!==e[0]))if(i)o=!0;else{let g=l*n,u=g-n,p=g+n;for(let f=0;f!==n;++f){let x=t[g+f];if(x!==t[u+f]||x!==t[p+f]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let g=l*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[g+p]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Da(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function qh(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Yh(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Ya;var ki=class extends Ln{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=fr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends Ln{constructor(e,t,n,i){super(e,t,n,i)}};uo.prototype.ValueTypeName="color";var fo=class extends Ln{constructor(e,t,n,i){super(e,t,n,i)}};fo.prototype.ValueTypeName="number";var po=class extends Ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-t)/(i-t),c=e*l;for(let h=c+l;c!==h;c+=4)yn.slerpFlat(r,0,a,c-l,a,c,o);return r}},Nr=class extends Ln{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new po(this.times,this.values,this.getValueSize(),e)}};Nr.prototype.ValueTypeName="quaternion";Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends Ln{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=fr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends Ln{constructor(e,t,n,i){super(e,t,n,i)}};mo.prototype.ValueTypeName="vector";var go=class{constructor(e,t,n){let i=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,l),a===l&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,g){return c.push(h,g),this},this.removeHandler=function(h){let g=c.indexOf(h);return g!==-1&&c.splice(g,2),this},this.getHandler=function(h){for(let g=0,u=c.length;g<u;g+=2){let p=c[g],f=c[g+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ou=new go,xo=class{constructor(e){this.manager=e!==void 0?e:Ou,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hs=class extends Mn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Fr=class extends Hs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Zl=new mt,Zh=new X,$h=new X,Ur=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ni,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Zh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zh),$h.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($h),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Zl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,l=i?i.w/r.y:1,o=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Is||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(Zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},za=new X,Na=new yn,ni=new X,kr=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(za,Na,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Na,ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(za,Na,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Na,ni.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},zi=new X,Jh=new he,Kh=new he,nn=class extends kr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,Jh,Kh),t.subVectors(Kh,Jh)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bl*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/o,t-=a.offsetY*n/c,i*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ic=class extends Ur{constructor(){super(new nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=xr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},rs=class extends Hs{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ic}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},sc=class extends Ur{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0}},Gs=class extends Hs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new sc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Vs=class extends kr{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,l=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ws=-90,As=1,Ws=class extends Mn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new nn(ws,As,e,t);i.layers=this.layers,this.add(i);let r=new nn(ws,As,e,t);r.layers=this.layers,this.add(r);let a=new nn(ws,As,e,t);a.layers=this.layers,this.add(a);let l=new nn(ws,As,e,t);l.layers=this.layers,this.add(l);let o=new nn(ws,As,e,t);o.layers=this.layers,this.add(o);let c=new nn(ws,As,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,l,o]=t;for(let c of t)this.remove(c);if(e===Un)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Is)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,g=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,i),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,i),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(g,u,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},yo=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Fc="\\[\\]\\.:\\/",Of=new RegExp("["+Fc+"]","g"),Uc="[^"+Fc+"]",Hf="[^"+Fc.replace("\\.","")+"]",Gf=/((?:WC+[\/:])*)/.source.replace("WC",Uc),Vf=/(WCOD+)?/.source.replace("WCOD",Hf),Wf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uc),Xf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uc),qf=new RegExp("^"+Gf+Vf+Wf+Xf+"$"),Yf=["material","materials","bones","map"],Fa=["__proto__","constructor","prototype"],rc=class{constructor(e,t,n){let i=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Of,"")}static parseTrackName(e){let t=qf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Yf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=n(l.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Fa.includes(n)||Fa.includes(t.objectIndex)||Fa.includes(i)||Fa.includes(r)){et("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;et("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){et("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=rc;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var px=new Float32Array(1);var ac=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function kc(s,e,t,n){let i=Zf(n);switch(t){case wc:return s*e;case Eo:return s*e/i.components*i.byteLength;case To:return s*e/i.components*i.byteLength;case Gi:return s*e*2/i.components*i.byteLength;case wo:return s*e*2/i.components*i.byteLength;case Ac:return s*e*3/i.components*i.byteLength;case Qn:return s*e*4/i.components*i.byteLength;case Ao:return s*e*4/i.components*i.byteLength;case Wr:case Xr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case qr:case Yr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Co:case Io:return Math.max(s,16)*Math.max(e,8)/4;case Ro:case Po:return Math.max(s,8)*Math.max(e,8)/2;case Lo:case Do:case No:case Fo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case zo:case Zr:case Uo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ko:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Bo:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Go:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Vo:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Xo:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case qo:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Zo:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case $o:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Jo:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ko:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Qo:case jo:case el:return Math.ceil(s/4)*Math.ceil(e/4)*16;case tl:case nl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case $r:case il:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zf(s){switch(s){case wn:case bc:return{byteLength:1,components:1};case Ys:case Sc:case zn:return{byteLength:2,components:1};case bo:case So:return{byteLength:2,components:4};case Dn:case Mo:case rn:return{byteLength:4,components:1};case Ec:case Tc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ld(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function np(s){let e=new WeakMap;function t(o,c){let h=o.array,g=o.usage,u=h.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,h,g),o.onUploadCallback();let f;if(h instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=s.HALF_FLOAT;else if(h instanceof Uint16Array)f=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=s.SHORT;else if(h instanceof Uint32Array)f=s.UNSIGNED_INT;else if(h instanceof Int32Array)f=s.INT;else if(h instanceof Int8Array)f=s.BYTE;else if(h instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,h){let g=c.array,u=c.updateRanges;if(s.bindBuffer(h,o),u.length===0)s.bufferSubData(h,0,g);else{u.sort(i);let p=0;for(let f=1;f<u.length;f++){let x=u[p],d=u[f];d.start<=x.start+x.count+1?x.count=Math.max(x.count,d.start+d.count-x.start):(++p,u[p]=d)}u.length=p+1;for(let f=0,x=u.length;f<x;f++){let d=u[f];s.bufferSubData(h,d.start*g.BYTES_PER_ELEMENT,g,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let g=e.get(o);(!g||g.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sp=`#ifdef USE_ALPHAHASH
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
#endif`,rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cp=`#ifdef USE_AOMAP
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
#endif`,hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,up=`#ifdef USE_BATCHING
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
#endif`,dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gp=`#ifdef USE_IRIDESCENCE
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
#endif`,xp=`#ifdef USE_BUMPMAP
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wp=`#define PI 3.141592653589793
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
} // validated`,Ap=`vec3 transformedNormal = objectNormal;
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
#endif`,Rp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ip=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zp=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Op=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vp=`#ifdef USE_GRADIENTMAP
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
}`,Wp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zp=`#ifdef USE_ANISOTROPY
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
#endif`,$p=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jp=`PhysicalMaterial material;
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
#endif`,em=`uniform sampler2D dfgLUT;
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
}`,tm=`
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
#endif`,nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,im=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dm=`#if defined( USE_POINTS_UV )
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
#endif`,fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gm=`#if defined( USE_MORPHCOLORS )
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
#endif`,xm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`#ifdef USE_MORPHTARGETS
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
#endif`,_m=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tm=`#ifdef USE_NORMALMAP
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
#endif`,wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Im=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hm=`float getShadowMask() {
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
}`,Gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vm=`#ifdef USE_SKINNING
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
#endif`,Wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,qm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$m=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jm=`#ifdef USE_TRANSMISSION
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
#endif`,Km=`#ifdef USE_TRANSMISSION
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,n0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i0=`uniform sampler2D t2D;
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r0=`uniform float backgroundBlurriness;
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
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l0=`#include <common>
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
}`,c0=`#if DEPTH_PACKING == 3200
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
}`,h0=`#define DISTANCE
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
}`,u0=`#define DISTANCE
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
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p0=`uniform float scale;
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#include <common>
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
}`,x0=`uniform vec3 diffuse;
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
}`,y0=`#define LAMBERT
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
}`,_0=`#define LAMBERT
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
}`,v0=`#define MATCAP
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
}`,M0=`#define MATCAP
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
}`,b0=`#define NORMAL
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
}`,S0=`#define NORMAL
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
}`,E0=`#define PHONG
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
}`,T0=`#define PHONG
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
}`,w0=`#define STANDARD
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
}`,A0=`#define STANDARD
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
}`,R0=`#define TOON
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
}`,C0=`#define TOON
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
}`,P0=`uniform float size;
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
}`,I0=`uniform vec3 diffuse;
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
}`,L0=`#include <common>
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
}`,D0=`uniform vec3 color;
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
}`,z0=`uniform float rotation;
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
}`,N0=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:ip,alphahash_pars_fragment:sp,alphamap_fragment:rp,alphamap_pars_fragment:ap,alphatest_fragment:op,alphatest_pars_fragment:lp,aomap_fragment:cp,aomap_pars_fragment:hp,batching_pars_vertex:up,batching_vertex:dp,begin_vertex:fp,beginnormal_vertex:pp,bsdfs:mp,iridescence_fragment:gp,bumpmap_pars_fragment:xp,clipping_planes_fragment:yp,clipping_planes_pars_fragment:_p,clipping_planes_pars_vertex:vp,clipping_planes_vertex:Mp,color_fragment:bp,color_pars_fragment:Sp,color_pars_vertex:Ep,color_vertex:Tp,common:wp,defaultnormal_vertex:Ap,displacementmap_pars_vertex:Rp,displacementmap_vertex:Cp,emissivemap_fragment:Pp,emissivemap_pars_fragment:Ip,colorspace_fragment:Lp,colorspace_pars_fragment:Dp,envmap_fragment:zp,envmap_common_pars_fragment:Np,envmap_pars_fragment:Fp,envmap_pars_vertex:Up,envmap_physical_pars_fragment:Zp,envmap_vertex:kp,fog_vertex:Bp,fog_pars_vertex:Op,fog_fragment:Hp,fog_pars_fragment:Gp,gradientmap_pars_fragment:Vp,lightmap_pars_fragment:Wp,lights_lambert_fragment:Xp,lights_lambert_pars_fragment:qp,lights_pars_begin:Yp,lights_toon_fragment:$p,lights_toon_pars_fragment:Jp,lights_phong_fragment:Kp,lights_phong_pars_fragment:Qp,lights_physical_fragment:jp,lights_physical_pars_fragment:em,lights_fragment_begin:tm,lights_fragment_maps:nm,lights_fragment_end:im,lightprobes_pars_fragment:sm,logdepthbuf_fragment:rm,logdepthbuf_pars_fragment:am,logdepthbuf_pars_vertex:om,logdepthbuf_vertex:lm,map_fragment:cm,map_pars_fragment:hm,map_particle_fragment:um,map_particle_pars_fragment:dm,metalnessmap_fragment:fm,metalnessmap_pars_fragment:pm,morphinstance_vertex:mm,morphcolor_vertex:gm,morphnormal_vertex:xm,morphtarget_pars_vertex:ym,morphtarget_vertex:_m,normal_fragment_begin:vm,normal_fragment_maps:Mm,normal_pars_fragment:bm,normal_pars_vertex:Sm,normal_vertex:Em,normalmap_pars_fragment:Tm,clearcoat_normal_fragment_begin:wm,clearcoat_normal_fragment_maps:Am,clearcoat_pars_fragment:Rm,iridescence_pars_fragment:Cm,opaque_fragment:Pm,packing:Im,premultiplied_alpha_fragment:Lm,project_vertex:Dm,dithering_fragment:zm,dithering_pars_fragment:Nm,roughnessmap_fragment:Fm,roughnessmap_pars_fragment:Um,shadowmap_pars_fragment:km,shadowmap_pars_vertex:Bm,shadowmap_vertex:Om,shadowmask_pars_fragment:Hm,skinbase_vertex:Gm,skinning_pars_vertex:Vm,skinning_vertex:Wm,skinnormal_vertex:Xm,specularmap_fragment:qm,specularmap_pars_fragment:Ym,tonemapping_fragment:Zm,tonemapping_pars_fragment:$m,transmission_fragment:Jm,transmission_pars_fragment:Km,uv_pars_fragment:Qm,uv_pars_vertex:jm,uv_vertex:e0,worldpos_vertex:t0,background_vert:n0,background_frag:i0,backgroundCube_vert:s0,backgroundCube_frag:r0,cube_vert:a0,cube_frag:o0,depth_vert:l0,depth_frag:c0,distance_vert:h0,distance_frag:u0,equirect_vert:d0,equirect_frag:f0,linedashed_vert:p0,linedashed_frag:m0,meshbasic_vert:g0,meshbasic_frag:x0,meshlambert_vert:y0,meshlambert_frag:_0,meshmatcap_vert:v0,meshmatcap_frag:M0,meshnormal_vert:b0,meshnormal_frag:S0,meshphong_vert:E0,meshphong_frag:T0,meshphysical_vert:w0,meshphysical_frag:A0,meshtoon_vert:R0,meshtoon_frag:C0,points_vert:P0,points_frag:I0,shadow_vert:L0,shadow_frag:D0,sprite_vert:z0,sprite_frag:N0},Qr=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Er(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new en(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:as});r.uniforms.tEquirect.value=t;let a=new $t(i,r),l=t.minFilter;return t.minFilter===cs&&(t.minFilter=xn),new Ws(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},ll=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ws(1,10,null),this._boxMesh=new $t(new en(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ei||e.mapping===Hi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function cl(s,e,t){return new Qr(s,{minFilter:cs,generateMipmaps:e,type:zn,colorSpace:pr,depthBuffer:t})}function Ks(s,e,t){return new En({name:s,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:sn,blending:as,depthTest:!1,depthWrite:!1})}function Hu(s){return Ks(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gu(s){return Ks(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var F0=256,Vu=256,U0=512,Hc=class{constructor(e){this._cubeMapGenerator=new ll(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(rl(6/r),16),F0),l=Math.min(2*a,Vu),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=cl(a,!1,!1),n.texture.minFilter=xn);let g=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=k0());let u=this._blurMaterial.uniforms;return u.envMap.value=g.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(g.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Ei||e.mapping===Hi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(rl(i),Vu),U0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=cl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function k0(){return Ks("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ie={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},ui={basic:{uniforms:dn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:dn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:dn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:dn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:dn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new We(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:dn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:dn([Ie.points,Ie.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:dn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:dn([Ie.common,Ie.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:dn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:dn([Ie.sprite,Ie.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:dn([Ie.common,Ie.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:dn([Ie.lights,Ie.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};ui.physical={uniforms:dn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var al={r:0,b:0,g:0},B0=new mt,cd=new ot;cd.set(-1,0,0,0,1,0,0,0,1);function O0(s,e,t,n,i,r){let a=new We(0),l=i===!0?0:1,o,c,h=null,g=0,u=null,p=new WeakMap,f=null;function x(S){let E=S.isScene===!0?S.background:null;if(E&&E.isTexture){let _=E.mapping;(_===Ei||_===Hi||_===Gr||_===Vr)&&S.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=d(S):E=e.get(E)}return E}function d(S){let E=S.background,_=p.get(S);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(S,_));let M=S.backgroundBlurriness;if(_.texture!==E||_.version!==E.pmremVersion||_.blurriness!==M){let T=E.image;if(!(T&&(E.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;f===null&&(f=new Hc(s)),_.renderTarget=f.fromTexture(E,M,_.renderTarget),_.texture!==E&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),E.addEventListener("dispose",_.onTextureDispose),_.texture=E),_.version=E.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function m(S){let E=!1,_=x(S);_===null?y(a,l):_&&_.isColor&&(y(_,1),E=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(S,E){let _=x(E);_&&_.isCubeTexture?(c===void 0&&(c=new $t(new en(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:us(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(B0.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cd),c.material.toneMapped=Mt.getTransfer(_.colorSpace)!==wt,(h!==_||g!==_.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,g=_.version,u=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(o===void 0&&(o=new $t(new kt(2,2),new En({name:"BackgroundMaterial",uniforms:us(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=_,o.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,o.material.toneMapped=Mt.getTransfer(_.colorSpace)!==wt,_.matrixAutoUpdate===!0&&_.updateMatrix(),o.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||g!==_.version||u!==s.toneMapping)&&(o.material.needsUpdate=!0,h=_,g=_.version,u=s.toneMapping),o.layers.enableAll(),S.unshift(o,o.geometry,o.material,0,0,null))}function y(S,E){S.getRGB(al,Nc(s)),t.buffers.color.setClear(al.r,al.g,al.b,E,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),p=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(S,E=1){a.set(S),l=E,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,y(a,l)},render:m,addToRenderList:v,dispose:b}}function H0(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function l(C,P,I,F,V){let Z=!1,$=g(C,F,I,P);r!==$&&(r=$,c(r.object)),Z=p(C,F,I,V),Z&&f(C,F,I,V),V!==null&&e.update(V,s.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,b(C,P,I,F),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function o(){return s.createVertexArray()}function c(C){return s.bindVertexArray(C)}function h(C){return s.deleteVertexArray(C)}function g(C,P,I,F){let V=F.wireframe===!0,Z=n[P.id];Z===void 0&&(Z={},n[P.id]=Z);let $=C.isInstancedMesh===!0?C.id:0,oe=Z[$];oe===void 0&&(oe={},Z[$]=oe);let ee=oe[I.id];ee===void 0&&(ee={},oe[I.id]=ee);let ce=ee[V];return ce===void 0&&(ce=u(o()),ee[V]=ce),ce}function u(C){let P=[],I=[],F=[];for(let V=0;V<t;V++)P[V]=0,I[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:F,object:C,attributes:{},index:null}}function p(C,P,I,F){let V=r.attributes,Z=P.attributes,$=0,oe=I.getAttributes();for(let ee in oe)if(oe[ee].location>=0){let ye=V[ee],Re=Z[ee];if(Re===void 0&&(ee==="instanceMatrix"&&C.instanceMatrix&&(Re=C.instanceMatrix),ee==="instanceColor"&&C.instanceColor&&(Re=C.instanceColor)),ye===void 0||ye.attribute!==Re||Re&&ye.data!==Re.data)return!0;$++}return r.attributesNum!==$||r.index!==F}function f(C,P,I,F){let V={},Z=P.attributes,$=0,oe=I.getAttributes();for(let ee in oe)if(oe[ee].location>=0){let ye=Z[ee];ye===void 0&&(ee==="instanceMatrix"&&C.instanceMatrix&&(ye=C.instanceMatrix),ee==="instanceColor"&&C.instanceColor&&(ye=C.instanceColor));let Re={};Re.attribute=ye,ye&&ye.data&&(Re.data=ye.data),V[ee]=Re,$++}r.attributes=V,r.attributesNum=$,r.index=F}function x(){let C=r.newAttributes;for(let P=0,I=C.length;P<I;P++)C[P]=0}function d(C){m(C,0)}function m(C,P){let I=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;I[C]=1,F[C]===0&&(s.enableVertexAttribArray(C),F[C]=1),V[C]!==P&&(s.vertexAttribDivisor(C,P),V[C]=P)}function v(){let C=r.newAttributes,P=r.enabledAttributes;for(let I=0,F=P.length;I<F;I++)P[I]!==C[I]&&(s.disableVertexAttribArray(I),P[I]=0)}function y(C,P,I,F,V,Z,$){$===!0?s.vertexAttribIPointer(C,P,I,V,Z):s.vertexAttribPointer(C,P,I,F,V,Z)}function b(C,P,I,F){x();let V=F.attributes,Z=I.getAttributes(),$=P.defaultAttributeValues;for(let oe in Z){let ee=Z[oe];if(ee.location>=0){let ce=V[oe];if(ce===void 0&&(oe==="instanceMatrix"&&C.instanceMatrix&&(ce=C.instanceMatrix),oe==="instanceColor"&&C.instanceColor&&(ce=C.instanceColor)),ce!==void 0){let ye=ce.normalized,Re=ce.itemSize,Je=e.get(ce);if(Je===void 0)continue;let te=Je.buffer,be=Je.type,ze=Je.bytesPerElement,Xe=be===s.INT||be===s.UNSIGNED_INT||ce.gpuType===Mo;if(ce.isInterleavedBufferAttribute){let _e=ce.data,L=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,z=ce.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let k=0;k<ee.locationSize;k++)m(ee.location+k,_e.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let k=0;k<ee.locationSize;k++)d(ee.location+k);s.bindBuffer(s.ARRAY_BUFFER,te);for(let k=0;k<ee.locationSize;k++)y(ee.location+k,Re/ee.locationSize,be,ye,L*ze,(z+Re/ee.locationSize*k)*ze,Xe)}else{if(ce.isInstancedBufferAttribute){for(let _e=0;_e<ee.locationSize;_e++)m(ee.location+_e,ce.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let _e=0;_e<ee.locationSize;_e++)d(ee.location+_e);s.bindBuffer(s.ARRAY_BUFFER,te);for(let _e=0;_e<ee.locationSize;_e++)y(ee.location+_e,Re/ee.locationSize,be,ye,Re*ze,Re/ee.locationSize*_e*ze,Xe)}}else if($!==void 0){let ye=$[oe];if(ye!==void 0)switch(ye.length){case 2:s.vertexAttrib2fv(ee.location,ye);break;case 3:s.vertexAttrib3fv(ee.location,ye);break;case 4:s.vertexAttrib4fv(ee.location,ye);break;default:s.vertexAttrib1fv(ee.location,ye)}}}}v()}function S(){T();for(let C in n){let P=n[C];for(let I in P){let F=P[I];for(let V in F){let Z=F[V];for(let $ in Z)h(Z[$].object),delete Z[$];delete F[V]}}delete n[C]}}function E(C){if(n[C.id]===void 0)return;let P=n[C.id];for(let I in P){let F=P[I];for(let V in F){let Z=F[V];for(let $ in Z)h(Z[$].object),delete Z[$];delete F[V]}}delete n[C.id]}function _(C){for(let P in n){let I=n[P];for(let F in I){let V=I[F];if(V[C.id]===void 0)continue;let Z=V[C.id];for(let $ in Z)h(Z[$].object),delete Z[$];delete V[C.id]}}}function M(C){for(let P in n){let I=n[P],F=C.isInstancedMesh===!0?C.id:0,V=I[F];if(V!==void 0){for(let Z in V){let $=V[Z];for(let oe in $)h($[oe].object),delete $[oe];delete V[Z]}delete I[F],Object.keys(I).length===0&&delete n[P]}}}function T(){w(),a=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:l,reset:T,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:d,disableUnusedAttributes:v}}function G0(s,e,t){let n;function i(o){n=o}function r(o,c){s.drawArrays(n,o,c),t.update(c,n,1)}function a(o,c,h){h!==0&&(s.drawArraysInstanced(n,o,c,h),t.update(c,n,h))}function l(o,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function V0(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==Qn&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(_){let M=_===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==wn&&_!==rn&&!M&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function o(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=o(c);h!==c&&(nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),d=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:g,maxTextures:p,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:S,samples:E}}function W0(s){let e=this,t=null,n=0,i=!1,r=!1,a=new gn,l=new ot,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(g,u){let p=g.length!==0||u||n!==0||i;return i=u,n=g.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,u){t=h(g,u,0)},this.setState=function(g,u,p){let f=g.clippingPlanes,x=g.clipIntersection,d=g.clipShadows,m=s.get(g);if(!i||f===null||f.length===0||r&&!d)r?h(null):c();else{let v=r?0:n,y=v*4,b=m.clippingState||null;o.value=b,b=h(f,u,y,p);for(let S=0;S!==y;++S)b[S]=t[S];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(g,u,p,f){let x=g!==null?g.length:0,d=null;if(x!==0){if(d=o.value,f!==!0||d===null){let m=p+x*4,v=u.matrixWorldInverse;l.getNormalMatrix(v),(d===null||d.length<m)&&(d=new Float32Array(m));for(let y=0,b=p;y!==x;++y,b+=4)a.copy(g[y]).applyMatrix4(v,l),a.normal.toArray(d,b),d[b+3]=a.constant}o.value=d,o.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,d}}var Wu=256,X0=3,q0=20,hd=256,ud=16,Y0=3,Z0=new X,$0=new We,Js=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ll(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:l=Z0}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let g=o.autoClear,u=o.autoClearColor,p=o.autoClearDepth,f=o.autoClearStencil,x=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null&&(e.background=o.getClearColor($0));let d=new Ws(n,i,h);return d.position.copy(l),d.update(o,e),o.autoClear=g,o.autoClearColor=u,o.autoClearDepth=p,o.autoClearStencil=f,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Wu,rl(e))}_fromTexture(e,t){e.mapping===Ei||e.mapping===Hi?this._setSize(e.image.length===0?Wu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=cl(e,!1,!1),n=Math.log2(e)-X0;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=J0(),this._integrationMaterial=K0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ud);for(let a=0;a<=n;a++){let l=s.lodToRoughness(a,n);if(a>n-Y0)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(hd*Math.pow(l,4)))+.5:0;i.roughness.value=l,i.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Q0());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function J0(){return Ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hd}u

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
	`)}function K0(){return Ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ud}},`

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
	`)}function Q0(){return Ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${q0}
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
	`)}function j0(s){let e=new WeakMap,t=new WeakMap,n=null;function i(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Gr||p===Vr)if(e.has(u)){let f=e.get(u).texture;return l(f,u.mapping)}else{let f=u.image;if(f&&f.height>0){let x=new Qr(f.height);return x.fromEquirectangularTexture(s,u),e.set(u,x),u.addEventListener("dispose",c),l(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,f=p===Gr||p===Vr,x=p===Ei||p===Hi;if(f||x){let d=t.get(u),m=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Js(s)),d=f?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),d.texture;if(d!==void 0)return d.texture;{let v=u.image;return f&&v&&v.height>0||x&&v&&o(v)?(n===null&&(n=new Js(s)),d=f?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function l(u,p){return p===Gr?u.mapping=Ei:p===Vr&&(u.mapping=Hi),u}function o(u){let p=0,f=6;for(let x=0;x<f;x++)u[x]!==void 0&&p++;return p===f}function c(u){let p=u.target;p.removeEventListener("dispose",c);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function g(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:g}}function eg(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&kn("WebGLRenderer: "+n+" extension not supported."),i}}}function tg(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(f=>delete i[f]);function l(f){o(f.target)}function o(f){f.index!==null&&e.remove(f.index);for(let d in f.attributes)e.remove(f.attributes[d]);f.removeEventListener("dispose",l),delete i[f.id],a.unregister(f);let x=r.get(f);x&&(e.remove(x),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function c(f,x){return i[x.id]!==void 0||(x.addEventListener("dispose",l),i[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(f){let x=f.attributes;for(let d in x)e.update(x[d],s.ARRAY_BUFFER)}function g(f){let x=f.index,d=f.attributes.position,m=0;if(d===void 0)return;let v=x!==null?x.count:d.count-1,y=d.count>=65535?Fs:Ns,b=new y(Math.ceil(v/3)*6,1),S=b.array;if(x!==null){let _=x.array;m=x.version;for(let M=0,T=0;M<v;M+=3){let w=_[M+0],C=_[M+1],P=_[M+2];S[T++]=w,S[T++]=C,S[T++]=C,S[T++]=P,S[T++]=P,S[T++]=w}}else{m=d.version;for(let _=0,M=0;_<v;_+=3){let T=_+0,w=_+1,C=_+2;S[M++]=T,S[M++]=w,S[M++]=w,S[M++]=C,S[M++]=C,S[M++]=T}}b.version=m;let E=r.get(f);E&&e.remove(E),r.set(f,b)}function u(f){let x=r.get(f);if(x){let d=f.index;d!==null&&x.version<d.version&&g(f)}else g(f);return r.get(f)}function p(){for(let f in i){let x=i[f].deref();x!==void 0&&o(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function ng(s,e,t){let n;function i(g){n=g}let r,a;function l(g){r=g.type,a=g.bytesPerElement}function o(g,u){s.drawElements(n,u,r,g*a),t.update(u,n,1)}function c(g,u,p){p!==0&&(s.drawElementsInstanced(n,u,r,g*a,p),t.update(u,n,p))}function h(g,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,g,0,p);let x=0;for(let d=0;d<p;d++)x+=u[d];t.update(x,n,1)}this.setMode=i,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function ig(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=l*(r/3);break;case s.LINES:t.lines+=l*(r/2);break;case s.LINE_STRIP:t.lines+=l*(r-1);break;case s.LINE_LOOP:t.lines+=l*r;break;case s.POINTS:t.points+=l*r;break;default:et("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function sg(s,e,t){let n=new WeakMap,i=new At;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,g=h!==void 0?h.length:0,u=n.get(l);if(u===void 0||u.count!==g){let T=function(){_.dispose(),n.delete(l),l.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let p=l.morphAttributes.position!==void 0,f=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,d=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],y=0;p===!0&&(y=1),f===!0&&(y=2),x===!0&&(y=3);let b=l.attributes.position.count*y,S=1;b>e.maxTextureSize&&(S=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let E=new Float32Array(b*S*4*g),_=new yr(E,b,S,g);_.type=rn,_.needsUpdate=!0;let M=y*4;for(let w=0;w<g;w++){let C=d[w],P=m[w],I=v[w],F=b*S*4*w;for(let V=0;V<C.count;V++){let Z=V*M;p===!0&&(i.fromBufferAttribute(C,V),E[F+Z+0]=i.x,E[F+Z+1]=i.y,E[F+Z+2]=i.z,E[F+Z+3]=0),f===!0&&(i.fromBufferAttribute(P,V),E[F+Z+4]=i.x,E[F+Z+5]=i.y,E[F+Z+6]=i.z,E[F+Z+7]=0),x===!0&&(i.fromBufferAttribute(I,V),E[F+Z+8]=i.x,E[F+Z+9]=i.y,E[F+Z+10]=i.z,E[F+Z+11]=I.itemSize===4?i.w:1)}}u={count:g,texture:_,size:new he(b,S)},n.set(l,u),l.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let f=l.morphTargetsRelative?1:1-p;o.getUniforms().setValue(s,"morphTargetBaseInfluence",f),o.getUniforms().setValue(s,"morphTargetInfluences",c)}o.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function rg(s,e,t,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,g=c.geometry,u=e.get(c,g);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:l}}var ag={[pc]:"LINEAR_TONE_MAPPING",[mc]:"REINHARD_TONE_MAPPING",[gc]:"CINEON_TONE_MAPPING",[xc]:"ACES_FILMIC_TONE_MAPPING",[Hr]:"AGX_TONE_MAPPING",[_c]:"NEUTRAL_TONE_MAPPING",[yc]:"CUSTOM_TONE_MAPPING"};function og(s,e,t,n,i,r){let a=new vn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new Rt;h.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new je([0,2,0,0,2,0],2));let g=new so({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new $t(h,g),p=new Vs(-1,1,1,-1,0,1),f=null,x=null,d=!1,m,v=null,y=[],b=!1,S=performance.now();this.setSize=function(E,_){a.setSize(E,_),l!==null&&l.setSize(E,_),o!==null&&o.setSize(E,_);for(let M=0;M<y.length;M++){let T=y[M];T.setSize&&T.setSize(E,_)}},this.setEffects=function(E){y=E,b=y.length>0&&y[0].isRenderPass===!0;let _=a.width,M=a.height;y.length>0&&l===null&&(l=new vn(_,M,{type:zn,depthBuffer:!1,stencilBuffer:!1}),o=new vn(_,M,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let T=i===!0&&y.some(w=>w.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new Kn(_,M),r===!0&&(c.format=ci,c.type=hs)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let w=0;w<y.length;w++){let C=y[w];C.setSize&&C.setSize(_,M),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,_){if(d||E.toneMapping===li&&y.length===0)return!1;if(v=_,_!==null){let M=_.width,T=_.height;(a.width!==M||a.height!==T)&&this.setSize(M,T)}return b===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=li,!0},this.hasRenderPass=function(){return b},this.end=function(E){E.toneMapping=m,d=!0;let _=performance.now(),M=(_-S)/1e3;S=_;let T=a,w=l;for(let C=0;C<y.length;C++){let P=y[C];P.enabled!==!1&&(P.render(E,w,T,M),P.needsSwap!==!1&&(T=w,w=w===l?o:l))}if(f!==E.outputColorSpace||x!==E.toneMapping){f=E.outputColorSpace,x=E.toneMapping,g.defines={},Mt.getTransfer(f)===wt&&(g.defines.SRGB_TRANSFER="");let C=ag[x];C&&(g.defines[C]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=T.texture,E.setRenderTarget(v),E.render(u,p),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),g.dispose()}}var dd=new _n,fd=new Kn(1,1),pd=new wr(1),md=new yr,gd=new Ja,xd=new Er,Xu=[],qu=[],Yu=new Float32Array(16),Zu=new Float32Array(9),$u=new Float32Array(4);function Qs(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Xu[i];if(r===void 0&&(r=new Float32Array(i),Xu[i]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,s[a].toArray(r,l)}return r}function Kt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Qt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ul(s,e){let t=qu[e];t===void 0&&(t=new Int32Array(e),qu[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function lg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function cg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2fv(this.addr,e),Qt(t,e)}}function hg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;s.uniform3fv(this.addr,e),Qt(t,e)}}function ug(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4fv(this.addr,e),Qt(t,e)}}function dg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,n))return;$u.set(n),s.uniformMatrix2fv(this.addr,!1,$u),Qt(t,n)}}function fg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,n))return;Zu.set(n),s.uniformMatrix3fv(this.addr,!1,Zu),Qt(t,n)}}function pg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,n))return;Yu.set(n),s.uniformMatrix4fv(this.addr,!1,Yu),Qt(t,n)}}function mg(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function gg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2iv(this.addr,e),Qt(t,e)}}function xg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;s.uniform3iv(this.addr,e),Qt(t,e)}}function yg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4iv(this.addr,e),Qt(t,e)}}function _g(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function vg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2uiv(this.addr,e),Qt(t,e)}}function Mg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;s.uniform3uiv(this.addr,e),Qt(t,e)}}function bg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4uiv(this.addr,e),Qt(t,e)}}function dl(s){return s.version===0&&(s.compareFunction=Pc,s.needsUpdate=!0),s}function Sg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=dl(fd):r=dd,t.setTexture2D(e||r,i)}function Eg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||gd,i)}function Tg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=dl(pd):r=xd,t.setTextureCube(e||r,i)}function wg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||md,i)}function Ag(s){switch(s){case 5126:return lg;case 35664:return cg;case 35665:return hg;case 35666:return ug;case 35674:return dg;case 35675:return fg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return xg;case 35669:case 35673:return yg;case 5125:return _g;case 36294:return vg;case 36295:return Mg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return wg}}function Rg(s,e){s.uniform1fv(this.addr,e)}function Cg(s,e){let t=Qs(e,this.size,2);s.uniform2fv(this.addr,t)}function Pg(s,e){let t=Qs(e,this.size,3);s.uniform3fv(this.addr,t)}function Ig(s,e){let t=Qs(e,this.size,4);s.uniform4fv(this.addr,t)}function Lg(s,e){let t=Qs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Dg(s,e){let t=Qs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function zg(s,e){let t=Qs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Ng(s,e){s.uniform1iv(this.addr,e)}function Fg(s,e){s.uniform2iv(this.addr,e)}function Ug(s,e){s.uniform3iv(this.addr,e)}function kg(s,e){s.uniform4iv(this.addr,e)}function Bg(s,e){s.uniform1uiv(this.addr,e)}function Og(s,e){s.uniform2uiv(this.addr,e)}function Hg(s,e){s.uniform3uiv(this.addr,e)}function Gg(s,e){s.uniform4uiv(this.addr,e)}function Vg(s,e,t){let n=this.cache,i=e.length,r=ul(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Qt(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=dl(fd):a=dd;for(let l=0;l!==i;++l)t.setTexture2D(e[l]||a,r[l])}function Wg(s,e,t){let n=this.cache,i=e.length,r=ul(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Qt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||gd,r[a])}function Xg(s,e,t){let n=this.cache,i=e.length,r=ul(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Qt(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=dl(pd):a=xd;for(let l=0;l!==i;++l)t.setTextureCube(e[l]||a,r[l])}function qg(s,e,t){let n=this.cache,i=e.length,r=ul(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Qt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||md,r[a])}function Yg(s){switch(s){case 5126:return Rg;case 35664:return Cg;case 35665:return Pg;case 35666:return Ig;case 35674:return Lg;case 35675:return Dg;case 35676:return zg;case 5124:case 35670:return Ng;case 35667:case 35671:return Fg;case 35668:case 35672:return Ug;case 35669:case 35673:return kg;case 5125:return Bg;case 36294:return Og;case 36295:return Hg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Vg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return qg}}var Gc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ag(t.type)}},Vc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yg(t.type)}},Wc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let l=i[r];l.setValue(e,t[l.id],n)}}},Bc=/(\w+)(\])?(\[|\.)?/g;function Ju(s,e){s.seq.push(e),s.map[e.id]=e}function Zg(s,e,t){let n=s.name,i=n.length;for(Bc.lastIndex=0;;){let r=Bc.exec(n),a=Bc.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===i){Ju(t,c===void 0?new Gc(l,s,e):new Vc(l,s,e));break}else{let g=t.map[l];g===void 0&&(g=new Wc(l),Ju(t,g)),t=g}}}var $s=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);Zg(l,o,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Ku(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var $g=37297,Jg=0;function Kg(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var Qu=new ot;function Qg(s){Mt._getMatrix(Qu,Mt.workingColorSpace,s);let e=`mat3( ${Qu.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(s)){case mr:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function ju(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Kg(s.getShaderSource(e),l)}else return r}function jg(s,e){let t=Qg(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var e1={[pc]:"Linear",[mc]:"Reinhard",[gc]:"Cineon",[xc]:"ACESFilmic",[Hr]:"AgX",[_c]:"Neutral",[yc]:"Custom"};function t1(s,e){let t=e1[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ol=new X;function n1(){Mt.getLuminanceCoefficients(ol);let s=ol.x.toFixed(4),e=ol.y.toFixed(4),t=ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kr).join(`
`)}function s1(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function r1(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,l=1;r.type===s.FLOAT_MAT2&&(l=2),r.type===s.FLOAT_MAT3&&(l=3),r.type===s.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:l}}return t}function Kr(s){return s!==""}function ed(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function td(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var a1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(s){return s.replace(a1,o1)}function o1(s,e){let t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xc(t)}var l1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nd(s){return s.replace(l1,c1)}function c1(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function id(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var h1={[Br]:"SHADOWMAP_TYPE_PCF",[Xs]:"SHADOWMAP_TYPE_VSM"};function u1(s){return h1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var d1={[Hi]:"ENVMAP_MODE_REFRACTION"};function f1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":d1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var p1={[fc]:"ENVMAP_BLENDING_MULTIPLY",[xu]:"ENVMAP_BLENDING_MIX",[yu]:"ENVMAP_BLENDING_ADD"};function m1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":p1[s.combine]||"ENVMAP_BLENDING_NONE"}function g1(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=u1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=f1(t),g=m1(t),u=i1(t),p=s1(r),f=i.createProgram(),x,d,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Kr).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Kr).join(`
`),d.length>0&&(d+=`
`)):(x=[id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),d=[id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?pt.tonemapping_pars_fragment:"",t.toneMapping!==li?t1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,jg("linearToOutputTexel",t.outputColorSpace),n1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Kr).join(`
`)),a=Xc(a),a=ed(a,t),a=td(a,t),l=Xc(l),l=ed(l,t),l=td(l,t),a=nd(a),l=nd(l),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",t.glslVersion===Ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=m+x+a,y=m+d+l,b=Ku(i,i.VERTEX_SHADER,v),S=Ku(i,i.FRAGMENT_SHADER,y);i.attachShader(f,b),i.attachShader(f,S),t.index0AttributeName!==void 0?i.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(f,0,"position"),i.linkProgram(f);function E(w){if(s.debug.checkShaderErrors){let C=i.getProgramInfoLog(f)||"",P=i.getShaderInfoLog(b)||"",I=i.getShaderInfoLog(S)||"",F=C.trim(),V=P.trim(),Z=I.trim(),$=!0,oe=!0;if(i.getProgramParameter(f,i.LINK_STATUS)===!1)if($=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,f,b,S);else{let ee=ju(i,b,"vertex"),ce=ju(i,S,"fragment");et("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(f,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+F+`
`+ee+`
`+ce)}else F!==""?nt("WebGLProgram: Program Info Log:",F):(V===""||Z==="")&&(oe=!1);oe&&(w.diagnostics={runnable:$,programLog:F,vertexShader:{log:V,prefix:x},fragmentShader:{log:Z,prefix:d}})}i.deleteShader(b),i.deleteShader(S),_=new $s(i,f),M=r1(i,f)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(f,$g)),T},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jg++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=b,this.fragmentShader=S,this}var x1=0,qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yc(e),t.set(e,n)),n}},Yc=class{constructor(e){this.id=x1++,this.code=e,this.usedTimes=0}};function y1(s){return s===Gi||s===Zr||s===$r}function _1(s,e,t,n,i,r){let a=new _r,l=new qc,o=new Set,c=[],h=new Map,g=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return o.add(_),_===0?"uv":`uv${_}`}function f(_,M,T,w,C,P){let I=w.fog,F=C.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?w.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,$=e.get(_.envMap||V,Z),oe=u[_.type],ee=n.precision;_.precision!==null&&(ee=n.getMaxPrecision(_.precision),ee!==_.precision&&nt("WebGLProgram.getParameters:",_.precision,"not supported, using",ee,"instead."));let ce=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ye=ce!==void 0?ce.length:0,Re=0;F.morphAttributes.position!==void 0&&(Re=1),F.morphAttributes.normal!==void 0&&(Re=2),F.morphAttributes.color!==void 0&&(Re=3);let Je,te,be,ze;if(oe){let Pe=ui[oe];Je=Pe.vertexShader,te=Pe.fragmentShader}else{Je=_.vertexShader,te=_.fragmentShader;let Pe=l.getVertexShaderStage(_),dt=l.getFragmentShaderStage(_);l.update(_,Pe,dt),be=Pe.id,ze=dt.id}let Xe=s.getRenderTarget(),_e=s.state.buffers.depth.getReversed(),L=C.isInstancedMesh===!0,z=C.isBatchedMesh===!0,k=!!_.map,O=!!_.matcap,Y=!!$,N=Y&&$.isPMREMTexture===!0,q=!!_.aoMap,re=!!_.lightMap,pe=!!_.bumpMap&&_.wireframe===!1,me=!!_.normalMap,Ke=!!_.displacementMap,Be=!!_.emissiveMap,ct=!!_.metalnessMap,_t=!!_.roughnessMap,Et=_.anisotropy>0,W=_.clearcoat>0,qt=_.diffuseRoughness>0,xt=_.dispersion>0,Lt=_.retroreflectivity>0,ve=_.iridescence>0,Vt=_.sheen>0,Qe=_.transmission>0,at=Et&&!!_.anisotropyMap,D=W&&!!_.clearcoatMap,A=W&&!!_.clearcoatNormalMap,J=W&&!!_.clearcoatRoughnessMap,ue=qt&&!!_.diffuseRoughnessMap,le=ve&&!!_.iridescenceMap,Me=ve&&!!_.iridescenceThicknessMap,Ee=Vt&&!!_.sheenColorMap,se=Vt&&!!_.sheenRoughnessMap,ae=!!_.specularMap,Se=!!_.specularColorMap,Fe=!!_.specularIntensityMap,B=Qe&&!!_.transmissionMap,ne=Qe&&!!_.thicknessMap,de=!!_.gradientMap,xe=!!_.alphaMap,Ae=_.alphaTest>0,Ce=!!_.alphaHash,tt=!!_.extensions,fe=li;_.toneMapped&&(Xe===null||Xe.isXRRenderTarget===!0)&&(fe=s.toneMapping);let ut=N?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Ve={shaderID:oe,shaderType:_.type,shaderName:_.name,vertexShader:Je,fragmentShader:te,defines:_.defines,customVertexShaderID:be,customFragmentShaderID:ze,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:ee,batching:z,batchingColor:z&&C._colorsTexture!==null,instancing:L,instancingColor:L&&C.instanceColor!==null,instancingMorph:L&&C.morphTexture!==null,outputColorSpace:Xe===null?s.outputColorSpace:Xe.isXRRenderTarget===!0?Xe.texture.colorSpace:Mt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:k,matcap:O,envMap:Y,envMapMode:Y&&$.mapping,envMapPMREM:N,envMapMaxLod:N?ut.length-1:null,envMapSize:N?ut[0].width:null,aoMap:q,lightMap:re,bumpMap:pe,normalMap:me,displacementMap:Ke,emissiveMap:Be,normalMapObjectSpace:me&&_.normalMapType===Mu,normalMapTangentSpace:me&&_.normalMapType===sl,packedNormalMap:me&&_.normalMapType===sl&&y1(_.normalMap.format),metalnessMap:ct,roughnessMap:_t,anisotropy:Et,anisotropyMap:at,clearcoat:W,clearcoatMap:D,clearcoatNormalMap:A,clearcoatRoughnessMap:J,diffuseRoughness:qt,diffuseRoughnessMap:ue,dispersion:xt,retroreflection:Lt,iridescence:ve,iridescenceMap:le,iridescenceThicknessMap:Me,sheen:Vt,sheenColorMap:Ee,sheenRoughnessMap:se,specularMap:ae,specularColorMap:Se,specularIntensityMap:Fe,transmission:Qe,transmissionMap:B,thicknessMap:ne,gradientMap:de,opaque:_.transparent===!1&&_.blending===qs&&_.alphaToCoverage===!1,alphaMap:xe,alphaTest:Ae,alphaHash:Ce,combine:_.combine,mapUv:k&&p(_.map.channel),aoMapUv:q&&p(_.aoMap.channel),lightMapUv:re&&p(_.lightMap.channel),bumpMapUv:pe&&p(_.bumpMap.channel),normalMapUv:me&&p(_.normalMap.channel),displacementMapUv:Ke&&p(_.displacementMap.channel),emissiveMapUv:Be&&p(_.emissiveMap.channel),metalnessMapUv:ct&&p(_.metalnessMap.channel),roughnessMapUv:_t&&p(_.roughnessMap.channel),anisotropyMapUv:at&&p(_.anisotropyMap.channel),clearcoatMapUv:D&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:le&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:se&&p(_.sheenRoughnessMap.channel),specularMapUv:ae&&p(_.specularMap.channel),specularColorMapUv:Se&&p(_.specularColorMap.channel),specularIntensityMapUv:Fe&&p(_.specularIntensityMap.channel),transmissionMapUv:B&&p(_.transmissionMap.channel),thicknessMapUv:ne&&p(_.thicknessMap.channel),alphaMapUv:xe&&p(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(me||Et),vertexNormals:!!F.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!F.attributes.uv&&(k||xe),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||F.attributes.normal===void 0&&me===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:_e,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Re,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&T.length>0,shadowMapType:s.shadowMap.type,toneMapping:fe,decodeVideoTexture:k&&_.map.isVideoTexture===!0&&Mt.getTransfer(_.map.colorSpace)===wt,decodeVideoTextureEmissive:Be&&_.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(_.emissiveMap.colorSpace)===wt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Pt,flipSided:_.side===sn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:tt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&_.extensions.multiDraw===!0||z)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ve.vertexUv1s=o.has(1),Ve.vertexUv2s=o.has(2),Ve.vertexUv3s=o.has(3),o.clear(),Ve}function x(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let T in _.defines)M.push(T),M.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(d(M,_),m(M,_)),M.push(_.customProgramCacheKey),M.join()}function d(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function m(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let M=u[_.type],T;if(M){let w=ui[M];T=ku.clone(w.uniforms)}else T=_.uniforms;return T}function y(_,M){let T=h.get(M);return T!==void 0?++T.usedTimes:(T=new g1(s,M,_,i),c.push(T),h.set(M,T)),T}function b(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){l.remove(_)}function E(){l.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:E}}function v1(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let l=s.get(a);return l===void 0&&(l={},s.set(a,l)),l}function n(a){s.delete(a)}function i(a,l,o){s.get(a)[l]=o}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function M1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function sd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function rd(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function l(u,p,f,x,d,m){let v=s[e];return v===void 0?(v={id:u.id,object:u,geometry:p,material:f,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:d,group:m},s[e]=v):(v.id=u.id,v.object=u,v.geometry=p,v.material=f,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=d,v.group=m),e++,v}function o(u,p,f,x,d,m,v){v.reversedDepth===!0&&(d=-d);let y=l(u,p,f,x,d,m);f.transmission>0?n.push(y):f.transparent===!0?i.push(y):t.push(y)}function c(u,p,f,x,d,m){let v=l(u,p,f,x,d,m);f.transmission>0?n.unshift(v):f.transparent===!0?i.unshift(v):t.unshift(v)}function h(u,p){t.length>1&&t.sort(u||M1),n.length>1&&n.sort(p||sd),i.length>1&&i.sort(p||sd)}function g(){for(let u=e,p=s.length;u<p;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:g,sort:h}}function b1(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new rd,s.set(n,[a])):i>=r.length?(a=new rd,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function S1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new We};break;case"SpotLight":t={position:new X,direction:new X,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new X,halfWidth:new X,halfHeight:new X};break}return s[e.id]=t,t}}}function E1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var T1=0;function w1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function A1(s){let e=new S1,t=E1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new X,r=new mt,a=new mt;function l(c){let h=0,g=0,u=0,p=0,f=0,x=0,d=0,m=0,v=0,y=0,b=0,S=0,E=0,_=0,M=0,T=0;c.sort(w1);for(let C=0,P=c.length;C<P;C++){let I=c[C],F=I.color,V=I.intensity,Z=I.distance,$=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Gi?$=I.shadow.map.texture:$=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=F.r*V,g+=F.g*V,u+=F.b*V;else if(I.isSunLight){let oe=e.get(I);if(oe.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ee=I.shadow,ce=t.get(I);ce.shadowIntensity=ee.intensity,ce.shadowBias=ee.bias,ce.shadowNormalBias=ee.normalBias,ce.shadowRadius=ee.radius,ce.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),n.sunShadow[f]=ce,n.sunShadowMap[f]=$;let ye=ee.getViewportCount();for(let Re=0;Re<ye;Re++)n.sunShadowMatrix[x+Re]=ee.getMatrix(Re),n.sunShadowCascade[x+Re]=ee._cascadeData[Re];x+=ye,f++}n.sun[p]=oe,p++}else if(I.isDirectionalLight){let oe=e.get(I);if(oe.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ee=I.shadow,ce=t.get(I);ce.shadowIntensity=ee.intensity,ce.shadowBias=ee.bias,ce.shadowNormalBias=ee.normalBias,ce.shadowRadius=ee.radius,ce.shadowMapSize=ee.mapSize,n.directionalShadow[d]=ce,n.directionalShadowMap[d]=$,n.directionalShadowMatrix[d]=I.shadow.matrix,S++}n.directional[d]=oe,d++}else if(I.isSpotLight){let oe=e.get(I);oe.position.setFromMatrixPosition(I.matrixWorld),oe.color.copy(F).multiplyScalar(V),oe.distance=Z,oe.coneCos=Math.cos(I.angle),oe.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),oe.decay=I.decay,n.spot[v]=oe;let ee=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,ee.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[v]=ee.matrix,I.castShadow){let ce=t.get(I);ce.shadowIntensity=ee.intensity,ce.shadowBias=ee.bias,ce.shadowNormalBias=ee.normalBias,ce.shadowRadius=ee.radius,ce.shadowMapSize=ee.mapSize,n.spotShadow[v]=ce,n.spotShadowMap[v]=$,_++}v++}else if(I.isRectAreaLight){let oe=e.get(I);oe.color.copy(F).multiplyScalar(V),oe.halfWidth.set(I.width*.5,0,0),oe.halfHeight.set(0,I.height*.5,0),n.rectArea[y]=oe,y++}else if(I.isPointLight){let oe=e.get(I);if(oe.color.copy(I.color).multiplyScalar(I.intensity),oe.distance=I.distance,oe.decay=I.decay,I.castShadow){let ee=I.shadow,ce=t.get(I);ce.shadowIntensity=ee.intensity,ce.shadowBias=ee.bias,ce.shadowNormalBias=ee.normalBias,ce.shadowRadius=ee.radius,ce.shadowMapSize=ee.mapSize,ce.shadowCameraNear=ee.camera.near,ce.shadowCameraFar=ee.camera.far,n.pointShadow[m]=ce,n.pointShadowMap[m]=$,n.pointShadowMatrix[m]=I.shadow.matrix,E++}n.point[m]=oe,m++}else if(I.isHemisphereLight){let oe=e.get(I);oe.skyColor.copy(I.color).multiplyScalar(V),oe.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[b]=oe,b++}}y>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=g,n.ambient[2]=u;let w=n.hash;(w.sunLength!==p||w.directionalLength!==d||w.pointLength!==m||w.spotLength!==v||w.rectAreaLength!==y||w.hemiLength!==b||w.numSunShadows!==f||w.numDirectionalShadows!==S||w.numPointShadows!==E||w.numSpotShadows!==_||w.numSpotMaps!==M)&&(n.sun.length=p,n.directional.length=d,n.spot.length=v,n.rectArea.length=y,n.point.length=m,n.hemi.length=b,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-T,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=T,w.sunLength=p,w.directionalLength=d,w.pointLength=m,w.spotLength=v,w.rectAreaLength=y,w.hemiLength=b,w.numSunShadows=f,w.numDirectionalShadows=S,w.numPointShadows=E,w.numSpotShadows=_,w.numSpotMaps=M,n.version=T1++)}function o(c,h){let g=0,u=0,p=0,f=0,x=0,d=0,m=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let b=c[v];if(b.isSunLight){let S=n.sun[g];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),g++}else if(b.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),u++}else if(b.isSpotLight){let S=n.spot[f];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),f++}else if(b.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),p++}else if(b.isHemisphereLight){let S=n.hemi[d];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),d++}}}return{setup:l,setupView:o,state:n}}function ad(s){let e=new A1(s),t=[],n=[],i=[];function r(g){h.camera=g,t.length=0,n.length=0,i.length=0}function a(g){g.isLightProbeGrid?i.push(g):t.push(g)}function l(g){n.push(g)}function o(){e.setup(t),i.sort((g,u)=>g.priority-u.priority||g.id-u.id)}function c(g){e.setupView(t,g)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function R1(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),l;return a===void 0?(l=new ad(s),e.set(i,[l])):r>=a.length?(l=new ad(s),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var C1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P1=`uniform sampler2D shadow_pass;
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
}`,I1=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],L1=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],od=new mt,Jr=new X,Oc=new X;function D1(s,e,t){let n=new Ni,i=new he,r=new he,a=new At,l=new ro,o=new ao,c={},h=t.maxTextureSize,g={[Oi]:sn,[sn]:Oi,[Pt]:Pt},u=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:C1,fragmentShader:P1}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new Rt;f.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $t(f,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Br;let m=this.type;this.render=function(E,_,M){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||E.length===0)return;this.type===eu&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Br);let T=s.getRenderTarget(),w=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),P=s.state;P.setBlending(as),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let I=m!==this.type;I&&_.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(V=>V.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,V=E.length;F<V;F++){let Z=E[F],$=Z.shadow;if($===void 0){nt("WebGLShadowMap:",Z,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;i.copy($.mapSize);let oe=$.getFrameExtents();i.multiply(oe),r.copy($.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/oe.x),i.x=r.x*oe.x,$.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/oe.y),i.y=r.y*oe.y,$.mapSize.y=r.y));let ee=s.state.buffers.depth.getReversed();if($.camera._reversedDepth=ee,$.map===null||I===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Xs){if(Z.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new vn(i.x,i.y,{format:Gi,type:zn,minFilter:xn,magFilter:xn,generateMipmaps:!1}),$.map.texture.name=Z.name+".shadowMap",$.map.depthTexture=new Kn(i.x,i.y,rn),$.map.depthTexture.name=Z.name+".shadowMapDepth",$.map.depthTexture.format=ri,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Ht,$.map.depthTexture.magFilter=Ht}else Z.isPointLight?($.map=new Qr(i.x),$.map.depthTexture=new wr(i.x,Dn)):($.map=new vn(i.x,i.y),$.map.depthTexture=new Kn(i.x,i.y,Dn)),$.map.depthTexture.name=Z.name+".shadowMap",$.map.depthTexture.format=ri,this.type===Br?($.map.depthTexture.compareFunction=ee?Cc:Rc,$.map.depthTexture.minFilter=xn,$.map.depthTexture.magFilter=xn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Ht,$.map.depthTexture.magFilter=Ht);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==i.x||$.map.height!==i.y)&&$.map.setSize(i.x,i.y);let ce=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();Z.isPointLight!==!0&&$.updateMatrices(Z,M);let ye=($.camera.layers.mask&4294967294)!==0?$.camera.layers:M.layers;for(let Re=0;Re<ce;Re++){let Je=$.getCamera(Re);if(Z.isPointLight){let te=$.camera,be=$.matrix,ze=Z.distance||te.far;ze!==te.far&&(te.far=ze,te.updateProjectionMatrix()),Jr.setFromMatrixPosition(Z.matrixWorld),te.position.copy(Jr),Oc.copy(te.position),Oc.add(I1[Re]),te.up.copy(L1[Re]),te.lookAt(Oc),te.updateMatrixWorld(),be.makeTranslation(-Jr.x,-Jr.y,-Jr.z),od.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),$._frustum.setFromProjectionMatrix(od,te.coordinateSystem,te.reversedDepth)}if($.map.isWebGLCubeRenderTarget)s.setRenderTarget($.map,Re),s.clear();else{Re===0&&(s.setRenderTarget($.map),s.clear());let te=$.getViewport(Re);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),P.viewport(a)}n=$.getFrustum(Re),b(_,M,Je,Z,ye,this.type)}$.isPointLightShadow!==!0&&this.type===Xs&&v($,M),$.needsUpdate=!1}m=this.type,d.needsUpdate=!1,s.setRenderTarget(T,w,C)};function v(E,_){let M=e.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new vn(i.x,i.y,{format:Gi,type:zn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(_,null,M,u,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(_,null,M,p,x,null)}function y(E,_,M,T){let w=null,C=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)w=C;else if(w=M.isPointLight===!0?o:l,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let P=w.uuid,I=_.uuid,F=c[P];F===void 0&&(F={},c[P]=F);let V=F[I];V===void 0&&(V=w.clone(),F[I]=V,_.addEventListener("dispose",S)),w=V}if(w.visible=_.visible,w.wireframe=_.wireframe,T===Xs?w.side=_.shadowSide!==null?_.shadowSide:_.side:w.side=_.shadowSide!==null?_.shadowSide:g[_.side],w.alphaMap=_.alphaMap,w.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,w.map=_.map,w.clipShadows=_.clipShadows,w.clippingPlanes=_.clippingPlanes,w.clipIntersection=_.clipIntersection,w.displacementMap=_.displacementMap,w.displacementScale=_.displacementScale,w.displacementBias=_.displacementBias,w.wireframeLinewidth=_.wireframeLinewidth,w.linewidth=_.linewidth,M.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let P=s.properties.get(w);P.light=M}return w}function b(E,_,M,T,w,C){if(E.visible===!1)return;if(E.layers.test(w)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===Xs)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let F=e.update(E),V=E.material;if(Array.isArray(V)){let Z=F.groups;for(let $=0,oe=Z.length;$<oe;$++){let ee=Z[$],ce=V[ee.materialIndex];if(ce&&ce.visible){let ye=y(E,ce,T,C);E.onBeforeShadow(s,E,_,M,F,ye,ee),s.renderBufferDirect(M,null,F,ye,E,ee),E.onAfterShadow(s,E,_,M,F,ye,ee)}}}else if(V.visible){let Z=y(E,V,T,C);E.onBeforeShadow(s,E,_,M,F,Z,null),s.renderBufferDirect(M,null,F,Z,E,null),E.onAfterShadow(s,E,_,M,F,Z,null)}}let I=E.children;for(let F=0,V=I.length;F<V;F++)b(I[F],_,M,T,w,C)}function S(E){E.target.removeEventListener("dispose",S);for(let M in c){let T=c[M],w=E.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}function z1(s,e){function t(){let B=!1,ne=new At,de=null,xe=new At(0,0,0,0);return{setMask:function(Ae){de!==Ae&&!B&&(s.colorMask(Ae,Ae,Ae,Ae),de=Ae)},setLocked:function(Ae){B=Ae},setClear:function(Ae,Ce,tt,fe,ut){ut===!0&&(Ae*=fe,Ce*=fe,tt*=fe),ne.set(Ae,Ce,tt,fe),xe.equals(ne)===!1&&(s.clearColor(Ae,Ce,tt,fe),xe.copy(ne))},reset:function(){B=!1,de=null,xe.set(-1,0,0,0)}}}function n(){let B=!1,ne=!1,de=null,xe=null,Ae=null;return{setReversed:function(Ce){if(ne!==Ce){let tt=e.get("EXT_clip_control");Ce?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),ne=Ce;let fe=Ae;Ae=null,this.setClear(fe)}},getReversed:function(){return ne},setTest:function(Ce){Ce?_e(s.DEPTH_TEST):L(s.DEPTH_TEST)},setMask:function(Ce){de!==Ce&&!B&&(s.depthMask(Ce),de=Ce)},setFunc:function(Ce){if(ne&&(Ce=Lu[Ce]),xe!==Ce){switch(Ce){case Ba:s.depthFunc(s.NEVER);break;case Oa:s.depthFunc(s.ALWAYS);break;case Ha:s.depthFunc(s.LESS);break;case Cs:s.depthFunc(s.LEQUAL);break;case Ga:s.depthFunc(s.EQUAL);break;case Va:s.depthFunc(s.GEQUAL);break;case Wa:s.depthFunc(s.GREATER);break;case Xa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}xe=Ce}},setLocked:function(Ce){B=Ce},setClear:function(Ce){Ae!==Ce&&(Ae=Ce,ne&&(Ce=1-Ce),s.clearDepth(Ce))},reset:function(){B=!1,de=null,xe=null,Ae=null,ne=!1}}}function i(){let B=!1,ne=null,de=null,xe=null,Ae=null,Ce=null,tt=null,fe=null,ut=null;return{setTest:function(Ve){B||(Ve?_e(s.STENCIL_TEST):L(s.STENCIL_TEST))},setMask:function(Ve){ne!==Ve&&!B&&(s.stencilMask(Ve),ne=Ve)},setFunc:function(Ve,Pe,dt){(de!==Ve||xe!==Pe||Ae!==dt)&&(s.stencilFunc(Ve,Pe,dt),de=Ve,xe=Pe,Ae=dt)},setOp:function(Ve,Pe,dt){(Ce!==Ve||tt!==Pe||fe!==dt)&&(s.stencilOp(Ve,Pe,dt),Ce=Ve,tt=Pe,fe=dt)},setLocked:function(Ve){B=Ve},setClear:function(Ve){ut!==Ve&&(s.clearStencil(Ve),ut=Ve)},reset:function(){B=!1,ne=null,de=null,xe=null,Ae=null,Ce=null,tt=null,fe=null,ut=null}}}let r=new t,a=new n,l=new i,o={},c=new WeakMap,h={},g={},u={},p=new WeakMap,f=[],x=null,d=!1,m=null,v=null,y=null,b=null,S=null,E=null,_=null,M=new We(0,0,0),T=0,w=!1,C=null,P=null,I=null,F=null,V=null,Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,oe=0,ee=s.getParameter(s.VERSION);ee.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(ee)[1]),$=oe>=1):ee.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),$=oe>=2);let ce=null,ye={},Re=s.getParameter(s.SCISSOR_BOX),Je=s.getParameter(s.VIEWPORT),te=new At().fromArray(Re),be=new At().fromArray(Je);function ze(B,ne,de,xe){let Ae=new Uint8Array(4),Ce=s.createTexture();s.bindTexture(B,Ce),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let tt=0;tt<de;tt++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(ne,0,s.RGBA,1,1,xe,0,s.RGBA,s.UNSIGNED_BYTE,Ae):s.texImage2D(ne+tt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ae);return Ce}let Xe={};Xe[s.TEXTURE_2D]=ze(s.TEXTURE_2D,s.TEXTURE_2D,1),Xe[s.TEXTURE_CUBE_MAP]=ze(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xe[s.TEXTURE_2D_ARRAY]=ze(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Xe[s.TEXTURE_3D]=ze(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),_e(s.DEPTH_TEST),a.setFunc(Cs),me(!1),Ke(oc),_e(s.CULL_FACE),re(as);function _e(B){h[B]!==!0&&(s.enable(B),h[B]=!0)}function L(B){h[B]!==!1&&(s.disable(B),h[B]=!1)}function z(B,ne){return B===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===ne&&u[s.READ_FRAMEBUFFER]===ne?!1:(s.bindFramebuffer(s.FRAMEBUFFER,ne),u[s.DRAW_FRAMEBUFFER]=ne,u[s.READ_FRAMEBUFFER]=ne,!0):u[B]===ne?!1:(s.bindFramebuffer(B,ne),u[B]=ne,!0)}function k(B){return B===s.FRAMEBUFFER&&(B=s.DRAW_FRAMEBUFFER),u[B]||null}function O(B,ne){let de=f,xe=!1;if(B){de=p.get(ne),de===void 0&&(de=[],p.set(ne,de));let Ae=B.textures;if(de.length!==Ae.length||de[0]!==s.COLOR_ATTACHMENT0){for(let Ce=0,tt=Ae.length;Ce<tt;Ce++)de[Ce]=s.COLOR_ATTACHMENT0+Ce;de.length=Ae.length,xe=!0}}else de[0]!==s.BACK&&(de[0]=s.BACK,xe=!0);xe&&s.drawBuffers(de)}function Y(B){return x!==B?(s.useProgram(B),x=B,!0):!1}let N={[os]:s.FUNC_ADD,[tu]:s.FUNC_SUBTRACT,[nu]:s.FUNC_REVERSE_SUBTRACT};N[iu]=s.MIN,N[su]=s.MAX;let q={[ru]:s.ZERO,[ls]:s.ONE,[au]:s.SRC_COLOR,[uc]:s.SRC_ALPHA,[du]:s.SRC_ALPHA_SATURATE,[hu]:s.DST_COLOR,[lu]:s.DST_ALPHA,[ou]:s.ONE_MINUS_SRC_COLOR,[dc]:s.ONE_MINUS_SRC_ALPHA,[uu]:s.ONE_MINUS_DST_COLOR,[cu]:s.ONE_MINUS_DST_ALPHA,[fu]:s.CONSTANT_COLOR,[pu]:s.ONE_MINUS_CONSTANT_COLOR,[mu]:s.CONSTANT_ALPHA,[gu]:s.ONE_MINUS_CONSTANT_ALPHA};function re(B,ne,de,xe,Ae,Ce,tt,fe,ut,Ve){if(B===as){d===!0&&(L(s.BLEND),d=!1);return}if(d===!1&&(_e(s.BLEND),d=!0),B!==_o){if(B!==m||Ve!==w){if((v!==os||S!==os)&&(s.blendEquation(s.FUNC_ADD),v=os,S=os),Ve)switch(B){case qs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Or:s.blendFunc(s.ONE,s.ONE);break;case cc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:et("WebGLState: Invalid blending: ",B);break}else switch(B){case qs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Or:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case cc:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hc:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",B);break}y=null,b=null,E=null,_=null,M.set(0,0,0),T=0,m=B,w=Ve}return}Ae=Ae||ne,Ce=Ce||de,tt=tt||xe,(ne!==v||Ae!==S)&&(s.blendEquationSeparate(N[ne],N[Ae]),v=ne,S=Ae),(de!==y||xe!==b||Ce!==E||tt!==_)&&(s.blendFuncSeparate(q[de],q[xe],q[Ce],q[tt]),y=de,b=xe,E=Ce,_=tt),(fe.equals(M)===!1||ut!==T)&&(s.blendColor(fe.r,fe.g,fe.b,ut),M.copy(fe),T=ut),m=B,w=!1}function pe(B,ne){B.side===Pt?L(s.CULL_FACE):_e(s.CULL_FACE);let de=B.side===sn;ne&&(de=!de),me(de),B.blending===qs&&B.transparent===!1?re(as):re(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let xe=B.stencilWrite;l.setTest(xe),xe&&(l.setMask(B.stencilWriteMask),l.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),l.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ct(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?_e(s.SAMPLE_ALPHA_TO_COVERAGE):L(s.SAMPLE_ALPHA_TO_COVERAGE)}function me(B){C!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),C=B)}function Ke(B){B!==Qh?(_e(s.CULL_FACE),B!==P&&(B===oc?s.cullFace(s.BACK):B===jh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):L(s.CULL_FACE),P=B}function Be(B){B!==I&&($&&s.lineWidth(B),I=B)}function ct(B,ne,de){B?(_e(s.POLYGON_OFFSET_FILL),(F!==ne||V!==de)&&(F=ne,V=de,a.getReversed()&&(ne=-ne,de=-de),s.polygonOffset(ne,de))):L(s.POLYGON_OFFSET_FILL)}function _t(B){B?_e(s.SCISSOR_TEST):L(s.SCISSOR_TEST)}function Et(B){B===void 0&&(B=s.TEXTURE0+Z-1),ce!==B&&(s.activeTexture(B),ce=B)}function W(B,ne,de){de===void 0&&(ce===null?de=s.TEXTURE0+Z-1:de=ce);let xe=ye[de];xe===void 0&&(xe={type:void 0,texture:void 0},ye[de]=xe),(xe.type!==B||xe.texture!==ne)&&(ce!==de&&(s.activeTexture(de),ce=de),s.bindTexture(B,ne||Xe[B]),xe.type=B,xe.texture=ne)}function qt(){let B=ye[ce];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function xt(){try{s.compressedTexImage2D(...arguments)}catch(B){et("WebGLState:",B)}}function Lt(){try{s.compressedTexImage3D(...arguments)}catch(B){et("WebGLState:",B)}}function ve(){try{s.texSubImage2D(...arguments)}catch(B){et("WebGLState:",B)}}function Vt(){try{s.texSubImage3D(...arguments)}catch(B){et("WebGLState:",B)}}function Qe(){try{s.compressedTexSubImage2D(...arguments)}catch(B){et("WebGLState:",B)}}function at(){try{s.compressedTexSubImage3D(...arguments)}catch(B){et("WebGLState:",B)}}function D(){try{s.texStorage2D(...arguments)}catch(B){et("WebGLState:",B)}}function A(){try{s.texStorage3D(...arguments)}catch(B){et("WebGLState:",B)}}function J(){try{s.texImage2D(...arguments)}catch(B){et("WebGLState:",B)}}function ue(){try{s.texImage3D(...arguments)}catch(B){et("WebGLState:",B)}}function le(B){return g[B]!==void 0?g[B]:s.getParameter(B)}function Me(B,ne){g[B]!==ne&&(s.pixelStorei(B,ne),g[B]=ne)}function Ee(B){te.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),te.copy(B))}function se(B){be.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),be.copy(B))}function ae(B,ne){let de=c.get(ne);de===void 0&&(de=new WeakMap,c.set(ne,de));let xe=de.get(B);xe===void 0&&(xe=s.getUniformBlockIndex(ne,B.name),s.uniformBlockBinding(ne,xe,xe),de.set(B,xe))}function Se(B,ne,de){let Ae=c.get(ne).get(B);o[Ae]!==de&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ae,de),o[Ae]=de)}function Fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},g={},ce=null,ye={},u={},o={},p=new WeakMap,f=[],x=null,d=!1,m=null,v=null,y=null,b=null,S=null,E=null,_=null,M=new We(0,0,0),T=0,w=!1,C=null,P=null,I=null,F=null,V=null,te.set(0,0,s.canvas.width,s.canvas.height),be.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:_e,disable:L,bindFramebuffer:z,getBoundFramebuffer:k,drawBuffers:O,useProgram:Y,setBlending:re,setMaterial:pe,setFlipSided:me,setCullFace:Ke,setLineWidth:Be,setPolygonOffset:ct,setScissorTest:_t,activeTexture:Et,bindTexture:W,unbindTexture:qt,compressedTexImage2D:xt,compressedTexImage3D:Lt,texImage2D:J,texImage3D:ue,pixelStorei:Me,getParameter:le,updateUBOMapping:ae,uniformBlockBinding:Se,texStorage2D:D,texStorage3D:A,texSubImage2D:ve,texSubImage3D:Vt,compressedTexSubImage2D:Qe,compressedTexSubImage3D:at,scissor:Ee,viewport:se,reset:Fe}}function N1(s,e,t,n,i,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap,g=new Set,u,p=new WeakMap,f=new Set,x=new FinalizationRegistry(D=>f.delete(D)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,A){return d?new OffscreenCanvas(D,A):gr("canvas")}function v(D,A,J){let ue=1,le=at(D);if((le.width>J||le.height>J)&&(ue=J/Math.max(le.width,le.height)),ue<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Me=Math.floor(ue*le.width),Ee=Math.floor(ue*le.height);u===void 0&&(u=m(Me,Ee));let se=A?m(Me,Ee):u;return se.width=Me,se.height=Ee,se.getContext("2d").drawImage(D,0,0,Me,Ee),nt("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Me+"x"+Ee+")."),se}else return"data"in D&&nt("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),D;return D}function y(D){return D.type===rn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function b(D){s.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(D,A,J,ue,le,Me=!1){if(D!==null){if(s[D]!==void 0)return s[D];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Ee;ue&&(Ee=e.get("EXT_texture_norm16"),Ee||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=A;if(A===s.RED&&(J===s.FLOAT&&(se=s.R32F),J===s.HALF_FLOAT&&(se=s.R16F),J===s.UNSIGNED_BYTE&&(se=s.R8),J===s.UNSIGNED_SHORT&&Ee&&(se=Ee.R16_EXT),J===s.SHORT&&Ee&&(se=Ee.R16_SNORM_EXT)),A===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(se=s.R8UI),J===s.UNSIGNED_SHORT&&(se=s.R16UI),J===s.UNSIGNED_INT&&(se=s.R32UI),J===s.BYTE&&(se=s.R8I),J===s.SHORT&&(se=s.R16I),J===s.INT&&(se=s.R32I)),A===s.RG&&(J===s.FLOAT&&(se=s.RG32F),J===s.HALF_FLOAT&&(se=s.RG16F),J===s.UNSIGNED_BYTE&&(se=s.RG8),J===s.UNSIGNED_SHORT&&Ee&&(se=Ee.RG16_EXT),J===s.SHORT&&Ee&&(se=Ee.RG16_SNORM_EXT)),A===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(se=s.RG8UI),J===s.UNSIGNED_SHORT&&(se=s.RG16UI),J===s.UNSIGNED_INT&&(se=s.RG32UI),J===s.BYTE&&(se=s.RG8I),J===s.SHORT&&(se=s.RG16I),J===s.INT&&(se=s.RG32I)),A===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(se=s.RGB8UI),J===s.UNSIGNED_SHORT&&(se=s.RGB16UI),J===s.UNSIGNED_INT&&(se=s.RGB32UI),J===s.BYTE&&(se=s.RGB8I),J===s.SHORT&&(se=s.RGB16I),J===s.INT&&(se=s.RGB32I)),A===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(se=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(se=s.RGBA16UI),J===s.UNSIGNED_INT&&(se=s.RGBA32UI),J===s.BYTE&&(se=s.RGBA8I),J===s.SHORT&&(se=s.RGBA16I),J===s.INT&&(se=s.RGBA32I)),A===s.RGB&&(J===s.UNSIGNED_SHORT&&Ee&&(se=Ee.RGB16_EXT),J===s.SHORT&&Ee&&(se=Ee.RGB16_SNORM_EXT),J===s.UNSIGNED_INT_5_9_9_9_REV&&(se=s.RGB9_E5),J===s.UNSIGNED_INT_10F_11F_11F_REV&&(se=s.R11F_G11F_B10F)),A===s.RGBA){let ae=Me?mr:Mt.getTransfer(le);J===s.FLOAT&&(se=s.RGBA32F),J===s.HALF_FLOAT&&(se=s.RGBA16F),J===s.UNSIGNED_BYTE&&(se=ae===wt?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT&&Ee&&(se=Ee.RGBA16_EXT),J===s.SHORT&&Ee&&(se=Ee.RGBA16_SNORM_EXT),J===s.UNSIGNED_SHORT_4_4_4_4&&(se=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(se=s.RGB5_A1)}return(se===s.R16F||se===s.R32F||se===s.RG16F||se===s.RG32F||se===s.RGBA16F||se===s.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function _(D,A){let J;return D?A===null||A===Dn||A===hs?J=s.DEPTH24_STENCIL8:A===rn?J=s.DEPTH32F_STENCIL8:A===Ys&&(J=s.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Dn||A===hs?J=s.DEPTH_COMPONENT24:A===rn?J=s.DEPTH_COMPONENT32F:A===Ys&&(J=s.DEPTH_COMPONENT16),J}function M(D,A){return y(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ht&&D.minFilter!==xn?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function T(D){let A=new WeakRef(D);n.get(D).__ref=A,f.add(A),x.register(D,A,A)}function w(D){let A=n.get(D).__ref;A!==void 0&&(f.delete(A),x.unregister(A))}function C(D){I(D.target)}function P(D){F(D.target)}function I(D){D.removeEventListener("dispose",C),w(D),Z(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&g.delete(D)}function F(D){D.removeEventListener("dispose",P),w(D),oe(D)}function V(){for(let D of f){let A=D.deref();A!==void 0&&(A.isRenderTarget===!0?F(A):I(A))}f.clear(),g.clear()}function Z(D){let A=n.get(D);if(A.__webglInit===void 0)return;let J=D.source,ue=p.get(J);if(ue){let le=ue[A.__cacheKey];le.usedTimes--,le.usedTimes===0&&$(D),Object.keys(ue).length===0&&p.delete(J)}n.remove(D)}function $(D){let A=n.get(D);s.deleteTexture(A.__webglTexture);let J=D.source,ue=p.get(J);delete ue[A.__cacheKey],a.memory.textures--}function oe(D){let A=n.get(D);A.__depthDisposeCallback&&A.__depthDisposeCallback();let J=D.depthTexture;if(J&&J.renderTarget===D&&I(J),D.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(A.__webglFramebuffer[le]))for(let Me=0;Me<A.__webglFramebuffer[le].length;Me++)s.deleteFramebuffer(A.__webglFramebuffer[le][Me]);else s.deleteFramebuffer(A.__webglFramebuffer[le]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[le])}else{if(Array.isArray(A.__webglFramebuffer))for(let le=0;le<A.__webglFramebuffer.length;le++)s.deleteFramebuffer(A.__webglFramebuffer[le]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let le=0;le<A.__webglColorRenderbuffer.length;le++)A.__webglColorRenderbuffer[le]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[le]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ue=D.textures;for(let le=0,Me=ue.length;le<Me;le++){let Ee=n.get(ue[le]);Ee.__webglTexture&&(s.deleteTexture(Ee.__webglTexture),a.memory.textures--),n.remove(ue[le])}n.remove(D)}let ee=0;function ce(){ee=0}function ye(){return ee}function Re(D){ee=D}function Je(){let D=ee;return D>=i.maxTextures&&nt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+i.maxTextures),ee+=1,D}function te(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.mipmapsAutoUpdate),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function be(D,A){let J=n.get(D);if(D.isVideoTexture&&Vt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&J.__version!==D.version){let ue=D.image;if(ue===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{re(J,D,A);return}}else D.isExternalTexture&&(J.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+A)}function ze(D,A){let J=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){re(J,D,A);return}else D.isExternalTexture&&(J.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+A)}function Xe(D,A){let J=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){re(J,D,A);return}t.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+A)}function _e(D,A){let J=n.get(D);if(D.version>0&&J.__version!==D.version){pe(J,D,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+A)}let L={[Ps]:s.REPEAT,[ii]:s.CLAMP_TO_EDGE,[qa]:s.MIRRORED_REPEAT},z={[Ht]:s.NEAREST,[vo]:s.NEAREST_MIPMAP_NEAREST,[Mc]:s.NEAREST_MIPMAP_LINEAR,[xn]:s.LINEAR,[_u]:s.LINEAR_MIPMAP_NEAREST,[cs]:s.LINEAR_MIPMAP_LINEAR},k={[Su]:s.NEVER,[Pc]:s.ALWAYS,[Eu]:s.LESS,[Rc]:s.LEQUAL,[Tu]:s.EQUAL,[Cc]:s.GEQUAL,[wu]:s.GREATER,[Au]:s.NOTEQUAL};function O(D,A){let J=A.magFilter,ue=A.minFilter;if(A.type===rn&&A.format!==ri&&A.format!==ci&&e.has("OES_texture_float_linear")===!1&&((J!==Ht||ue!==Ht&&ue!==vo)&&kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Ht,ue=ue!==Ht&&ue!==xn&&A.mipmaps.length>0?vo:Ht),s.texParameteri(D,s.TEXTURE_WRAP_S,L[A.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,L[A.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,L[A.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,z[J]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,z[ue]),A.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,k[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ht||A.minFilter!==Mc&&A.minFilter!==cs||A.type===rn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let le=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Y(D,A){let J=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",C),T(A));let ue=A.source,le=p.get(ue);le===void 0&&(le={},p.set(ue,le));let Me=te(A);if(Me!==D.__cacheKey){le[Me]===void 0&&(le[Me]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,J=!0),le[Me].usedTimes++;let Ee=le[D.__cacheKey];Ee!==void 0&&(le[D.__cacheKey].usedTimes--,Ee.usedTimes===0&&$(A)),D.__cacheKey=Me,D.__webglTexture=le[Me].texture}return J}function N(D,A,J){return Math.floor(Math.floor(D/J)/A)}function q(D,A,J,ue){let Me=D.updateRanges;if(Me.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,J,ue,A.data);else{Me.sort((Fe,B)=>Fe.start-B.start);let Ee=0;for(let Fe=1;Fe<Me.length;Fe++){let B=Me[Ee],ne=Me[Fe],de=B.start+B.count,xe=N(ne.start,A.width,4),Ae=N(B.start,A.width,4);ne.start<=de+1&&xe===Ae&&N(ne.start+ne.count-1,A.width,4)===xe?B.count=Math.max(B.count,ne.start+ne.count-B.start):(++Ee,Me[Ee]=ne)}Me.length=Ee+1;let se=t.getParameter(s.UNPACK_ROW_LENGTH),ae=t.getParameter(s.UNPACK_SKIP_PIXELS),Se=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let Fe=0,B=Me.length;Fe<B;Fe++){let ne=Me[Fe],de=Math.floor(ne.start/4),xe=Math.ceil(ne.count/4),Ae=de%A.width,Ce=Math.floor(de/A.width),tt=xe,fe=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(s.TEXTURE_2D,0,Ae,Ce,tt,fe,J,ue,A.data)}D.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,se),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(s.UNPACK_SKIP_ROWS,Se)}}function re(D,A,J){let ue=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ue=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ue=s.TEXTURE_3D);let le=Y(D,A),Me=A.source;t.bindTexture(ue,D.__webglTexture,s.TEXTURE0+J);let Ee=n.get(Me);if(Me.version!==Ee.__version||le===!0){if(t.activeTexture(s.TEXTURE0+J),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let fe=Mt.getPrimaries(Mt.workingColorSpace),ut=A.colorSpace===Ti?null:Mt.getPrimaries(A.colorSpace),Ve=A.colorSpace===Ti||fe===ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment);let ae=v(A.image,!1,i.maxTextureSize);ae=Qe(A,ae);let Se=r.convert(A.format,A.colorSpace),Fe=r.convert(A.type),B=E(A.internalFormat,Se,Fe,A.normalized,A.colorSpace,A.isVideoTexture);O(ue,A);let ne,de=A.mipmaps,xe=A.isVideoTexture!==!0,Ae=Ee.__version===void 0||le===!0,Ce=Me.dataReady,tt=M(A,ae);if(A.isDepthTexture)B=_(A.format===ci,A.type),Ae&&(xe?t.texStorage2D(s.TEXTURE_2D,1,B,ae.width,ae.height):t.texImage2D(s.TEXTURE_2D,0,B,ae.width,ae.height,0,Se,Fe,null));else if(A.isDataTexture)if(de.length>0){xe&&Ae&&t.texStorage2D(s.TEXTURE_2D,tt,B,de[0].width,de[0].height);for(let fe=0,ut=de.length;fe<ut;fe++)ne=de[fe],xe?Ce&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,ne.width,ne.height,Se,Fe,ne.data):t.texImage2D(s.TEXTURE_2D,fe,B,ne.width,ne.height,0,Se,Fe,ne.data);A.generateMipmaps=!1}else xe?(Ae&&t.texStorage2D(s.TEXTURE_2D,tt,B,ae.width,ae.height),Ce&&q(A,ae,Se,Fe)):t.texImage2D(s.TEXTURE_2D,0,B,ae.width,ae.height,0,Se,Fe,ae.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){xe&&Ae&&t.texStorage3D(s.TEXTURE_2D_ARRAY,tt,B,de[0].width,de[0].height,ae.depth);for(let fe=0,ut=de.length;fe<ut;fe++)if(ne=de[fe],A.format!==Qn)if(Se!==null)if(xe){if(Ce)if(A.layerUpdates.size>0){let Ve=kc(ne.width,ne.height,A.format,A.type);for(let Pe of A.layerUpdates){let dt=ne.data.subarray(Pe*Ve/ne.data.BYTES_PER_ELEMENT,(Pe+1)*Ve/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,Pe,ne.width,ne.height,1,Se,dt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,ne.width,ne.height,ae.depth,Se,ne.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,fe,B,ne.width,ne.height,ae.depth,0,ne.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Ce&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,ne.width,ne.height,ae.depth,Se,Fe,ne.data):t.texImage3D(s.TEXTURE_2D_ARRAY,fe,B,ne.width,ne.height,ae.depth,0,Se,Fe,ne.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{xe&&Ae&&t.texStorage2D(s.TEXTURE_2D,tt,B,de[0].width,de[0].height);for(let fe=0,ut=de.length;fe<ut;fe++)ne=de[fe],A.format!==Qn?Se!==null?xe?Ce&&t.compressedTexSubImage2D(s.TEXTURE_2D,fe,0,0,ne.width,ne.height,Se,ne.data):t.compressedTexImage2D(s.TEXTURE_2D,fe,B,ne.width,ne.height,0,ne.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Ce&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,ne.width,ne.height,Se,Fe,ne.data):t.texImage2D(s.TEXTURE_2D,fe,B,ne.width,ne.height,0,Se,Fe,ne.data)}else if(A.isDataArrayTexture)if(xe){if(Ae&&t.texStorage3D(s.TEXTURE_2D_ARRAY,tt,B,ae.width,ae.height,ae.depth),Ce)if(A.layerUpdates.size>0){let fe=kc(ae.width,ae.height,A.format,A.type);for(let ut of A.layerUpdates){let Ve=ae.data.subarray(ut*fe/ae.data.BYTES_PER_ELEMENT,(ut+1)*fe/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ut,ae.width,ae.height,1,Se,Fe,Ve)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Se,Fe,ae.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,B,ae.width,ae.height,ae.depth,0,Se,Fe,ae.data);else if(A.isData3DTexture)xe?(Ae&&t.texStorage3D(s.TEXTURE_3D,tt,B,ae.width,ae.height,ae.depth),Ce&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Se,Fe,ae.data)):t.texImage3D(s.TEXTURE_3D,0,B,ae.width,ae.height,ae.depth,0,Se,Fe,ae.data);else if(A.isFramebufferTexture){if(Ae)if(xe)t.texStorage2D(s.TEXTURE_2D,tt,B,ae.width,ae.height);else{let fe=ae.width,ut=ae.height;for(let Ve=0;Ve<tt;Ve++)t.texImage2D(s.TEXTURE_2D,Ve,B,fe,ut,0,Se,Fe,null),fe>>=1,ut>>=1}}else if(A.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let fe=s.canvas;if(fe.getAttribute("content")!=="drawable"&&fe.setAttribute("content","drawable"),ae.hasAttribute("drawable")||ae.setAttribute("drawable",""),ae.parentNode!==fe){fe.appendChild(ae),g.add(A),fe.onpaint=dt=>{let Yt=dt.changedElements;for(let Vn of g)Yt.includes(Vn.image)&&(Vn.needsUpdate=!0)},fe.requestPaint();return}let ut;try{ut=fe.getElementImageDefaultSize(ae)}catch(dt){if(dt.name!=="InvalidStateError")throw dt;fe.requestPaint();return}let Ve=Math.ceil(ut.width),Pe=Math.ceil(ut.height);if(Ve===0||Pe===0)return;(Ae||D.__width!==Ve||D.__height!==Pe)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ve,Pe,0,s.RGBA,s.UNSIGNED_BYTE,null),D.__width=Ve,D.__height=Pe),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ae,{width:Ve,height:Pe}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(de.length>0){if(xe&&Ae){let fe=at(de[0]);t.texStorage2D(s.TEXTURE_2D,tt,B,fe.width,fe.height)}for(let fe=0,ut=de.length;fe<ut;fe++)ne=de[fe],xe?Ce&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,Se,Fe,ne):t.texImage2D(s.TEXTURE_2D,fe,B,Se,Fe,ne);A.generateMipmaps=!1}else if(xe){if(Ae){let fe=at(ae);t.texStorage2D(s.TEXTURE_2D,tt,B,fe.width,fe.height)}Ce&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Se,Fe,ae)}else t.texImage2D(s.TEXTURE_2D,0,B,Se,Fe,ae);y(A)&&A.mipmapsAutoUpdate===!0&&b(ue),Ee.__version=Me.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function pe(D,A,J){if(A.image.length!==6)return;let ue=Y(D,A),le=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+J);let Me=n.get(le);if(le.version!==Me.__version||ue===!0){t.activeTexture(s.TEXTURE0+J);let Ee=Mt.getPrimaries(Mt.workingColorSpace),se=A.colorSpace===Ti?null:Mt.getPrimaries(A.colorSpace),ae=A.colorSpace===Ti||Ee===se?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Se=A.isCompressedTexture||A.image[0].isCompressedTexture,Fe=A.image[0]&&A.image[0].isDataTexture,B=[];for(let Pe=0;Pe<6;Pe++)!Se&&!Fe?B[Pe]=v(A.image[Pe],!0,i.maxCubemapSize):B[Pe]=Fe?A.image[Pe].image:A.image[Pe],B[Pe]=Qe(A,B[Pe]);let ne=B[0],de=r.convert(A.format,A.colorSpace),xe=r.convert(A.type),Ae=E(A.internalFormat,de,xe,A.normalized,A.colorSpace),Ce=A.isVideoTexture!==!0,tt=Me.__version===void 0||ue===!0,fe=le.dataReady,ut=M(A,ne);O(s.TEXTURE_CUBE_MAP,A);let Ve;if(A.isDepthTexture){if(Ae=_(A.format===ci,A.type),tt)if(Ce)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ae,ne.width,ne.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ae,ne.width,ne.height,0,de,xe,null)}else if(Se){Ce&&tt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ut,Ae,ne.width,ne.height);for(let Pe=0;Pe<6;Pe++){Ve=B[Pe].mipmaps;for(let dt=0;dt<Ve.length;dt++){let Yt=Ve[dt];A.format!==Qn?de!==null?Ce?fe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,dt,0,0,Yt.width,Yt.height,de,Yt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,dt,Ae,Yt.width,Yt.height,0,Yt.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,dt,0,0,Yt.width,Yt.height,de,xe,Yt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,dt,Ae,Yt.width,Yt.height,0,de,xe,Yt.data)}}}else{if(Ve=A.mipmaps,Ce&&tt){Ve.length>0&&ut++;let Pe=at(B[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ut,Ae,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(Fe){Ce?fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,B[Pe].width,B[Pe].height,de,xe,B[Pe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ae,B[Pe].width,B[Pe].height,0,de,xe,B[Pe].data);for(let dt=0;dt<Ve.length;dt++){let Vn=Ve[dt].image[Pe].image;Ce?fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,dt+1,0,0,Vn.width,Vn.height,de,xe,Vn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,dt+1,Ae,Vn.width,Vn.height,0,de,xe,Vn.data)}}else{Ce?fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,de,xe,B[Pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ae,de,xe,B[Pe]);for(let dt=0;dt<Ve.length;dt++){let Yt=Ve[dt];Ce?fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,dt+1,0,0,de,xe,Yt.image[Pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,dt+1,Ae,de,xe,Yt.image[Pe])}}}y(A)&&A.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),Me.__version=le.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function me(D,A,J,ue,le,Me){let Ee=r.convert(J.format,J.colorSpace),se=r.convert(J.type),ae=E(J.internalFormat,Ee,se,J.normalized,J.colorSpace),Se=n.get(A),Fe=n.get(J);if(Fe.__renderTarget=A,!Se.__hasExternalTextures){let B=Math.max(1,A.width>>Me),ne=Math.max(1,A.height>>Me);le===s.TEXTURE_3D||le===s.TEXTURE_2D_ARRAY?t.texImage3D(le,Me,ae,B,ne,A.depth,0,Ee,se,null):t.texImage2D(le,Me,ae,B,ne,0,Ee,se,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),ve(A)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ue,le,Fe.__webglTexture,0,Lt(A)):(le===s.TEXTURE_2D||le>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ue,le,Fe.__webglTexture,Me),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ke(D,A,J){if(s.bindRenderbuffer(s.RENDERBUFFER,D),A.depthBuffer){let ue=A.depthTexture,le=ue&&ue.isDepthTexture?ue.type:null,Me=_(A.stencilBuffer,le),Ee=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ve(A)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Lt(A),Me,A.width,A.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,Lt(A),Me,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Me,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ee,s.RENDERBUFFER,D)}else{let ue=A.textures;for(let le=0;le<ue.length;le++){let Me=ue[le],Ee=r.convert(Me.format,Me.colorSpace),se=r.convert(Me.type),ae=E(Me.internalFormat,Ee,se,Me.normalized,Me.colorSpace);ve(A)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Lt(A),ae,A.width,A.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,Lt(A),ae,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,ae,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Be(D,A,J){let ue=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(A.depthTexture);le.__renderTarget=A;let Me=ue?A.depthTexture.image[0]:A.depthTexture.image;(!le.__webglTexture||Me.width!==A.width||Me.height!==A.height)&&(Me.width=A.width,Me.height=A.height,A.depthTexture.needsUpdate=!0),ue?_e(A.depthTexture,0):be(A.depthTexture,0);let Ee=le.__webglTexture,se=Lt(A),ae=ue?s.TEXTURE_CUBE_MAP_POSITIVE_X+J:s.TEXTURE_2D,Se=A.depthTexture.format===ci?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(A.depthTexture.format===ri)ve(A)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Se,ae,Ee,0,se):s.framebufferTexture2D(s.FRAMEBUFFER,Se,ae,Ee,0);else if(A.depthTexture.format===ci)ve(A)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Se,ae,Ee,0,se):s.framebufferTexture2D(s.FRAMEBUFFER,Se,ae,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ct(D){let A=n.get(D),J=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let ue=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ue){let le=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ue.removeEventListener("dispose",le)};ue.addEventListener("dispose",le),A.__depthDisposeCallback=le}A.__boundDepthTexture=ue}if(D.depthTexture&&!A.__autoAllocateDepthBuffer)if(J)for(let ue=0;ue<6;ue++)Be(A.__webglFramebuffer[ue],D,ue);else D.texture.mipmaps.length>0?Be(A.__webglFramebuffer[0],D,0):Be(A.__webglFramebuffer,D,0);else if(J){A.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[ue]),A.__webglDepthbuffer[ue]===void 0)A.__webglDepthbuffer[ue]=s.createRenderbuffer(),Ke(A.__webglDepthbuffer[ue],D,!1);else{let le=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=A.__webglDepthbuffer[ue];s.bindRenderbuffer(s.RENDERBUFFER,Me),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,Me)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),Ke(A.__webglDepthbuffer,D,!1);else{let le=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Me),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,Me)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function _t(D,A,J){let ue=n.get(D);A!==void 0&&me(ue.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&ct(D)}function Et(D){let A=D.texture,J=n.get(D),ue=n.get(A);D.addEventListener("dispose",P),T(D);let le=D.textures,Me=D.isWebGLCubeRenderTarget===!0,Ee=le.length>1;if(Ee||(ue.__webglTexture===void 0&&(ue.__webglTexture=s.createTexture()),ue.__version=A.version,a.memory.textures++),Me){J.__webglFramebuffer=[];for(let se=0;se<6;se++)if(A.mipmaps.length>0){J.__webglFramebuffer[se]=[];for(let ae=0;ae<A.mipmaps.length;ae++)J.__webglFramebuffer[se][ae]=s.createFramebuffer()}else J.__webglFramebuffer[se]=s.createFramebuffer()}else{if(A.mipmaps.length>0){J.__webglFramebuffer=[];for(let se=0;se<A.mipmaps.length;se++)J.__webglFramebuffer[se]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(Ee)for(let se=0,ae=le.length;se<ae;se++){let Se=n.get(le[se]);Se.__webglTexture===void 0&&(Se.__webglTexture=s.createTexture(),a.memory.textures++)}if(D.samples>0&&ve(D)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let se=0;se<le.length;se++){let ae=le[se];J.__webglColorRenderbuffer[se]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[se]);let Se=r.convert(ae.format,ae.colorSpace),Fe=r.convert(ae.type),B=E(ae.internalFormat,Se,Fe,ae.normalized,ae.colorSpace,D.isXRRenderTarget===!0),ne=Lt(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,B,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.RENDERBUFFER,J.__webglColorRenderbuffer[se])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),Ke(J.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Me){t.bindTexture(s.TEXTURE_CUBE_MAP,ue.__webglTexture),O(s.TEXTURE_CUBE_MAP,A);for(let se=0;se<6;se++)if(A.mipmaps.length>0)for(let ae=0;ae<A.mipmaps.length;ae++)me(J.__webglFramebuffer[se][ae],D,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,ae);else me(J.__webglFramebuffer[se],D,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);y(A)?b(s.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let se=0,ae=le.length;se<ae;se++){let Se=le[se],Fe=n.get(Se),B=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(B=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(B,Fe.__webglTexture),O(B,Se),me(J.__webglFramebuffer,D,Se,s.COLOR_ATTACHMENT0+se,B,0),y(Se)&&b(B)}t.unbindTexture()}else{let se=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(se=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(se,ue.__webglTexture),O(se,A),A.mipmaps.length>0)for(let ae=0;ae<A.mipmaps.length;ae++)me(J.__webglFramebuffer[ae],D,A,s.COLOR_ATTACHMENT0,se,ae);else me(J.__webglFramebuffer,D,A,s.COLOR_ATTACHMENT0,se,0);y(A)?b(se):A.mipmaps.length>0&&s.texParameteri(se,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&ct(D)}function W(D){let A=D.textures;for(let J=0,ue=A.length;J<ue;J++){let le=A[J];if(y(le)&&le.mipmapsAutoUpdate===!0){let Me=S(D),Ee=n.get(le).__webglTexture;t.bindTexture(Me,Ee),b(Me),t.unbindTexture()}}}let qt=[];function xt(D){if(D.samples>0){if(ve(D)===!1){let A=D.textures,J=D.width,ue=D.height,le=s.COLOR_BUFFER_BIT,Me=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ee=n.get(D),se=A.length>1;if(se)for(let Se=0;Se<A.length;Se++)t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Se=0;Se<A.length;Se++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(le|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(le|=s.STENCIL_BUFFER_BIT)),se){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ee.__webglColorRenderbuffer[Se]);let Fe=n.get(A[Se]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Fe,0)}s.blitFramebuffer(0,0,J,ue,0,0,J,ue,le,s.NEAREST),o===!0&&(qt.length=0,qt.push(s.COLOR_ATTACHMENT0+Se),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&qt.push(Me),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,qt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),se)for(let Se=0;Se<A.length;Se++){t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.RENDERBUFFER,Ee.__webglColorRenderbuffer[Se]);let Fe=n.get(A[Se]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.TEXTURE_2D,Fe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&o){let A=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function Lt(D){return Math.min(i.maxSamples,D.samples)}function ve(D){let A=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Vt(D){let A=a.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function Qe(D,A){let J=D.colorSpace,ue=D.format,le=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||J!==pr&&J!==Ti&&(Mt.getTransfer(J)===wt?(ue!==Qn||le!==wn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",J)),A}function at(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Je,this.resetTextureUnits=ce,this.getTextureUnits=ye,this.setTextureUnits=Re,this.setTexture2D=be,this.setTexture2DArray=ze,this.setTexture3D=Xe,this.setTextureCube=_e,this.rebindTextures=_t,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ve,this.dispose=V}function F1(s,e){function t(n,i=Ti){let r,a=Mt.getTransfer(i);if(n===wn)return s.UNSIGNED_BYTE;if(n===bo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===So)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ec)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Tc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===bc)return s.BYTE;if(n===Sc)return s.SHORT;if(n===Ys)return s.UNSIGNED_SHORT;if(n===Mo)return s.INT;if(n===Dn)return s.UNSIGNED_INT;if(n===rn)return s.FLOAT;if(n===zn)return s.HALF_FLOAT;if(n===wc)return s.ALPHA;if(n===Ac)return s.RGB;if(n===Qn)return s.RGBA;if(n===ri)return s.DEPTH_COMPONENT;if(n===ci)return s.DEPTH_STENCIL;if(n===Eo)return s.RED;if(n===To)return s.RED_INTEGER;if(n===Gi)return s.RG;if(n===wo)return s.RG_INTEGER;if(n===Ao)return s.RGBA_INTEGER;if(n===Wr||n===Xr||n===qr||n===Yr)if(a===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ro||n===Co||n===Po||n===Io)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lo||n===Do||n===zo||n===No||n===Fo||n===Zr||n===Uo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lo||n===Do)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zo)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===No)return r.COMPRESSED_R11_EAC;if(n===Fo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Zr)return r.COMPRESSED_RG11_EAC;if(n===Uo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ko||n===Bo||n===Oo||n===Ho||n===Go||n===Vo||n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===$o||n===Jo||n===Ko)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ko)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bo)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oo)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ho)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Go)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vo)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wo)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xo)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qo)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yo)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zo)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$o)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jo)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ko)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qo||n===jo||n===el)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Qo)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tl||n===nl||n===$r||n===il)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===tl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$r)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var U1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k1=`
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

}`,Zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ar(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new En({vertexShader:U1,fragmentShader:k1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $t(new kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$c=class extends ai{constructor(e,t){super();let n=this,i=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,g=null,u=null,p=null,f=null,x=typeof XRWebGLBinding<"u",d=new Zc,m={},v=t.getContextAttributes(),y=null,b=null,S=[],E=[],_=new he,M=null,T=null,w=new nn;w.viewport=new At;let C=new nn;C.viewport=new At;let P=[w,C],I=new yo,F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let be=S[te];return be===void 0&&(be=new zs,S[te]=be),be.getTargetRaySpace()},this.getControllerGrip=function(te){let be=S[te];return be===void 0&&(be=new zs,S[te]=be),be.getGripSpace()},this.getHand=function(te){let be=S[te];return be===void 0&&(be=new zs,S[te]=be),be.getHandSpace()};function Z(te){let be=E.indexOf(te.inputSource);if(be===-1)return;let ze=S[be];ze!==void 0&&(ze.update(te.inputSource,te.frame,c||a),ze.dispatchEvent({type:te.type,data:te.inputSource}))}function $(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",$),i.removeEventListener("inputsourceschange",oe);for(let te=0;te<S.length;te++){let be=E[te];be!==null&&(E[te]=null,S[te].disconnect(be))}F=null,V=null,d.reset();for(let te in m)delete m[te];if(e.setRenderTarget(y),p=null,u=null,g=null,i=null,b=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),T!==null){let te=T.camera;te.fov=T.fov,te.zoom=T.zoom,te.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){l=te,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return g===null&&x&&(g=new XRWebGLBinding(i,t)),g},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(te){if(i=te,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",$),i.addEventListener("inputsourceschange",oe),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ze=null,Xe=null,_e=null;v.depth&&(_e=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ze=v.stencil?ci:ri,Xe=v.stencil?hs:Dn);let L={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};g=this.getBinding(),u=g.createProjectionLayer(L),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new vn(u.textureWidth,u.textureHeight,{format:Qn,type:wn,depthTexture:new Kn(u.textureWidth,u.textureHeight,Xe,void 0,void 0,void 0,void 0,void 0,void 0,ze),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ze={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,ze),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new vn(p.framebufferWidth,p.framebufferHeight,{format:Qn,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await i.requestReferenceSpace(l),Je.setContext(i),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function oe(te){for(let be=0;be<te.removed.length;be++){let ze=te.removed[be],Xe=E.indexOf(ze);Xe>=0&&(E[Xe]=null,S[Xe].disconnect(ze))}for(let be=0;be<te.added.length;be++){let ze=te.added[be],Xe=E.indexOf(ze);if(Xe===-1){for(let L=0;L<S.length;L++)if(L>=E.length){E.push(ze),Xe=L;break}else if(E[L]===null){E[L]=ze,Xe=L;break}if(Xe===-1)break}let _e=S[Xe];_e&&_e.connect(ze)}}function ee(te,be){be===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(be.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(i===null)return;let be=te.near,ze=te.far;d.texture!==null&&(d.depthNear>0&&(be=d.depthNear),d.depthFar>0&&(ze=d.depthFar)),I.near=C.near=w.near=be,I.far=C.far=w.far=ze,(F!==I.near||V!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,V=I.far),I.layers.mask=te.layers.mask|6,w.layers.mask=I.layers.mask&-5,C.layers.mask=I.layers.mask&-3;let Xe=te.parent,_e=I.cameras;ee(I,Xe);for(let L=0;L<_e.length;L++)ee(_e[L],Xe);I.projectionMatrix.copy(w.projectionMatrix),I.projectionMatrixInverse.copy(w.projectionMatrixInverse),T===null&&te.isPerspectiveCamera&&(T={camera:te,fov:te.fov,zoom:te.zoom}),ce(te,I,Xe)};function ce(te,be,ze){ze===null?te.matrix.copy(be.matrixWorld):(te.matrix.copy(ze.matrixWorld),te.matrix.invert(),te.matrix.multiply(be.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(be.projectionMatrix),te.projectionMatrixInverse.copy(be.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=xr*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&p===null))return o},this.setFoveation=function(te){o=te,u!==null&&(u.fixedFoveation=te),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=te)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(I)},this.getCameraTexture=function(te){return m[te]};let ye=null;function Re(te,be){if(h=be.getViewerPose(c||a),f=be,h!==null){let ze=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let Xe=!1;ze.length!==I.cameras.length&&(I.cameras.length=0,Xe=!0);for(let k=0;k<ze.length;k++){let O=ze[k],Y=null;if(p!==null)Y=p.getViewport(O);else{let q=g.getViewSubImage(u,O);Y=q.viewport,k===0&&(e.setRenderTargetTextures(b,q.colorTexture,q.depthStencilTexture),e.setRenderTarget(b))}let N=P[k];N===void 0&&(N=new nn,N.layers.enable(k),N.viewport=new At,P[k]=N),N.matrix.fromArray(O.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(O.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(Y.x,Y.y,Y.width,Y.height),k===0&&(I.matrix.copy(N.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Xe===!0&&I.cameras.push(N)}let _e=i.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){g=n.getBinding();let k=g.getDepthInformation(ze[0]);k&&k.isValid&&k.texture&&d.init(k,i.renderState)}if(_e&&_e.includes("camera-access")&&x){e.state.unbindTexture(),g=n.getBinding();for(let k=0;k<ze.length;k++){let O=ze[k].camera;if(O){let Y=m[O];Y||(Y=new Ar,m[O]=Y);let N=g.getCameraImage(O);Y.sourceTexture=N}}}}for(let ze=0;ze<S.length;ze++){let Xe=E[ze],_e=S[ze];Xe!==null&&_e!==void 0&&_e.update(Xe,be,c||a)}ye&&ye(te,be),be.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:be}),f=null}let Je=new ld;Je.setAnimationLoop(Re),this.setAnimationLoop=function(te){ye=te},this.dispose=function(){}}},B1=new mt,yd=new ot;yd.set(-1,0,0,0,1,0,0,0,1);function O1(s,e){function t(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,Nc(s)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function i(d,m,v,y,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),g(d,m)):m.isMeshPhongMaterial?(r(d,m),h(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),u(d,m),m.isMeshPhysicalMaterial&&p(d,m,b)):m.isMeshMatcapMaterial?(r(d,m),f(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),x(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(a(d,m),m.isLineDashedMaterial&&l(d,m)):m.isPointsMaterial?o(d,m,v,y):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,t(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===sn&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,t(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===sn&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,t(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,t(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let v=e.get(m),y=v.envMap,b=v.envMapRotation;y&&(d.envMap.value=y,d.envMapRotation.value.setFromMatrix4(B1.makeRotationFromEuler(b)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(yd),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,d.aoMapTransform))}function a(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform))}function l(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function o(d,m,v,y){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*v,d.scale.value=y*.5,m.map&&(d.map.value=m.map,t(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function g(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function u(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,v){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===sn&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,d.specularIntensityMapTransform))}function f(d,m){m.matcap&&(d.matcap.value=m.matcap)}function x(d,m){let v=e.get(m).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function H1(s,e,t,n){let i={},r={};function a(v,y){let b=y.program;n.uniformBlockBinding(v,b,i[v.id])}function l(v,y){let b=i[v.id];b===void 0&&(f(v),b=o(v),i[v.id]=b,v.addEventListener("dispose",d));let S=y.program;n.updateUBOMapping(v,S);let E=e.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function o(v){let y=s.createBuffer(),b=v.__size,S=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,b,S),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function c(v){let y=i[v.id],b=v.uniforms,S=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let E=0,_=b.length;E<_;E++){let M=b[E];if(Array.isArray(M))for(let T=0,w=M.length;T<w;T++)h(M[T],E,T,S);else h(M,E,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,y,b,S){if(u(v,y,b,S)===!0){let E=v.__offset,_=v.value;if(Array.isArray(_)){let M=0;for(let T=0;T<_.length;T++){let w=_[T],C=x(w,!0);g(w,v.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else g(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,v.__data)}}function g(v,y,b){typeof v=="number"||typeof v=="boolean"?y[b]=v:v.isMatrix3?(y[b]=v.elements[0],y[b+1]=v.elements[1],y[b+2]=v.elements[2],y[b+3]=0,y[b+4]=v.elements[3],y[b+5]=v.elements[4],y[b+6]=v.elements[5],y[b+7]=0,y[b+8]=v.elements[6],y[b+9]=v.elements[7],y[b+10]=v.elements[8],y[b+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-b),b):v.toArray(y,b)}function u(v,y,b,S){let E=v.value,_=y+"_"+b;if(Array.isArray(E)){S[_]===void 0&&(S[_]=[]);let M=S[_],T=!1;for(let w=0;w<E.length;w++)p(E[w],M,w)===!0&&(T=!0);return T}return p(E,S,_)}function p(v,y,b){if(y[b]===void 0)return typeof v=="number"||typeof v=="boolean"?y[b]=v:ArrayBuffer.isView(v)?y[b]=v.slice():y[b]=v.clone(),!0;{let S=y[b];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return y[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function f(v){let y=v.uniforms,b=0,S=16;for(let _=0,M=y.length;_<M;_++){let T=Array.isArray(y[_])?y[_]:[y[_]];for(let w=0,C=T.length;w<C;w++){let P=T[w],I=Array.isArray(P.value)?P.value:[P.value],F=Array.isArray(y[_])||Array.isArray(P.value),V=b;for(let $=0,oe=I.length;$<oe;$++){let ee=I[$],ce=x(ee,F),ye=b%S,Re=ye%ce.boundary,Je=ye+Re;b+=Re,Je!==0&&S-Je<ce.storage&&(b+=S-Je),$===0&&(V=b),b+=ce.storage}let Z=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new Z((b-V)/Float32Array.BYTES_PER_ELEMENT),P.__offset=V}}let E=b%S;return E>0&&(b+=S-E),v.__size=b,v.__cache={},this}function x(v,y){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function d(v){let y=v.target;y.removeEventListener("dispose",d),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function m(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:l,dispose:m}}var G1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function V1(){return hi===null&&(hi=new br(G1,16,16,Gi,zn),hi.name="DFG_LUT",hi.minFilter=xn,hi.magFilter=xn,hi.wrapS=ii,hi.wrapT=ii,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var hl=class{constructor(e={}){let{canvas:t=Cu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:u=!1,outputBufferType:p=wn}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let x=p,d=new Set([Ao,wo,To]),m=new Set([wn,Dn,Ys,hs,bo,So]),v=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,E=null,_=[],M=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,C=!1,P=null,I=null,F=null,V=null;this._outputColorSpace=mn;let Z=0,$=0,oe=null,ee=-1,ce=null,ye=new At,Re=new At,Je=null,te=new We(0),be=0,ze=t.width,Xe=t.height,_e=1,L=null,z=null,k=new At(0,0,ze,Xe),O=new At(0,0,ze,Xe),Y=!1,N=new Ni,q=new Ka,re=!1,pe=!1,me=new mt,Ke=new X,Be=new At,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function Et(){return oe===null?_e:1}let W=n;function qt(R,G){return t.getContext(R,G)}let xt,Lt,ve,Vt,Qe,at,D,A,J,ue,le,Me,Ee,se,ae,Se,Fe,B,ne,de,xe,Ae,Ce;try{let R={alpha:!0,depth:i,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ut,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),W===null){let G="webgl2";if(W=qt(G,R),W===null)throw qt(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(R){throw t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),et("WebGLRenderer: "+R.message),R}function tt(){xt=new eg(W),xt.init(),xe=new F1(W,xt),Lt=new V0(W,xt,e,xe),ve=new z1(W,xt),Lt.reversedDepthBuffer&&u&&ve.buffers.depth.setReversed(!0),I=W.createFramebuffer(),F=W.createFramebuffer(),V=W.createFramebuffer(),Vt=new ig(W),Qe=new v1,at=new N1(W,xt,ve,Qe,Lt,xe,Vt),D=new j0(w),A=new np(W),Ae=new H0(W,A),J=new tg(W,A,Vt,Ae),ue=new rg(W,J,A,Ae,Vt),B=new sg(W,Lt,at),ae=new W0(Qe),le=new _1(w,D,xt,Lt,Ae,ae),Me=new O1(w,Qe),Ee=new b1,se=new R1(xt),Fe=new O0(w,D,ve,ue,f,o),Se=new D1(w,ue,Lt),Ce=new H1(W,Vt,Lt,ve),ne=new G0(W,xt,Vt),de=new ng(W,xt,Vt),Vt.programs=le.programs,w.capabilities=Lt,w.extensions=xt,w.properties=Qe,w.renderLists=Ee,w.shadowMap=Se,w.state=ve,w.info=Vt}x!==wn&&(T=new og(x,t.width,t.height,l,i,r));let fe=new $c(w,W);this.xr=fe,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let R=xt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=xt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(R){R===void 0||R===_e||(_e=R,this.setSize(ze,Xe,!1))},this.getSize=function(R){return R.set(ze,Xe)},this.setSize=function(R,G,j=!0){if(fe.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}ze=R,Xe=G,t.width=Math.floor(R*_e),t.height=Math.floor(G*_e),j===!0&&(t.style.width=R+"px",t.style.height=G+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(ze*_e,Xe*_e).floor()},this.setDrawingBufferSize=function(R,G,j){ze=R,Xe=G,_e=j,t.width=Math.floor(R*j),t.height=Math.floor(G*j),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,G)},this.setEffects=function(R){if(x===wn){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let G=0;G<R.length;G++)if(R[G].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ye)},this.getViewport=function(R){return R.copy(k)},this.setViewport=function(R,G,j,K){R.isVector4?k.set(R.x,R.y,R.z,R.w):k.set(R,G,j,K),ve.viewport(ye.copy(k).multiplyScalar(Et()).round())},this.getScissor=function(R){return R.copy(O)},this.setScissor=function(R,G,j,K){R.isVector4?O.set(R.x,R.y,R.z,R.w):O.set(R,G,j,K),ve.scissor(Re.copy(O).multiplyScalar(Et()).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(R){ve.setScissorTest(Y=R)},this.setOpaqueSort=function(R){L=R},this.setTransparentSort=function(R){z=R},this.getClearColor=function(R){return R.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,j=!0){let K=0;if(R){let Q=!1;if(oe!==null){let Te=oe.texture.format;Q=d.has(Te)}if(Q){let Te=oe.texture.type,Ue=m.has(Te),we=Fe.getClearColor(),Le=Fe.getClearAlpha(),$e=we.r,it=we.g,vt=we.b;Ue?(v[0]=$e,v[1]=it,v[2]=vt,v[3]=Le,W.clearBufferuiv(W.COLOR,0,v)):(y[0]=$e,y[1]=it,y[2]=vt,y[3]=Le,W.clearBufferiv(W.COLOR,0,y))}else K|=W.COLOR_BUFFER_BIT}G&&(K|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(K|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&W.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),P=R},this.dispose=function(){t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),T!==null&&T.dispose(),Fe.dispose(),Ee.dispose(),se.dispose(),at.dispose(),Qe.dispose(),D.dispose(),ue.dispose(),J.dispose(),Ae.dispose(),Ce.dispose(),le.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",ah),fe.removeEventListener("sessionend",oh),qi.stop()};function ut(R){R.preventDefault(),Lc("WebGLRenderer: Context Lost."),C=!0}function Ve(){Lc("WebGLRenderer: Context Restored."),C=!1;let R=Vt.autoReset,G=Se.enabled,j=Se.autoUpdate,K=Se.needsUpdate,Q=Se.type;tt(),Vt.autoReset=R,Se.enabled=G,Se.autoUpdate=j,Se.needsUpdate=K,Se.type=Q}function Pe(R){et("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function dt(R){let G=R.target;G.removeEventListener("dispose",dt),Yt(G)}function Yt(R){Vn(R),Qe.remove(R)}function Vn(R){let G=Qe.get(R).programs;G!==void 0&&(G.forEach(function(j){le.releaseProgram(j)}),(R.isShaderMaterial||R.isNodeMaterial)&&le.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,j,K,Q,Te){G===null&&(G=ct);let Ue=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,we=Ld(R,G,j,K,Q);ve.setMaterial(K,Ue);let Le=j.index,$e=1;if(K.wireframe===!0){if(Le=J.getWireframeAttribute(j),Le===void 0)return;$e=2}let it=j.drawRange,vt=j.attributes.position,Ge=it.start*$e,yt=(it.start+it.count)*$e;Te!==null&&(Ge=Math.max(Ge,Te.start*$e),yt=Math.min(yt,(Te.start+Te.count)*$e)),Le!==null?(Ge=Math.max(Ge,0),yt=Math.min(yt,Le.count)):vt!=null&&(Ge=Math.max(Ge,0),yt=Math.min(yt,vt.count));let Wt=yt-Ge;if(Wt<0||Wt===1/0)return;Ae.setup(Q,K,we,j,Le);let Nt,Dt=ne;if(Le!==null&&(Nt=A.get(Le),Dt=de,Dt.setIndex(Nt)),Q.isMesh)K.wireframe===!0?(ve.setLineWidth(K.wireframeLinewidth*Et()),Dt.setMode(W.LINES)):Dt.setMode(W.TRIANGLES);else if(Q.isLine){let on=K.linewidth;on===void 0&&(on=1),ve.setLineWidth(on*Et()),Q.isLineSegments?Dt.setMode(W.LINES):Q.isLineLoop?Dt.setMode(W.LINE_LOOP):Dt.setMode(W.LINE_STRIP)}else Q.isPoints?Dt.setMode(W.POINTS):Q.isSprite&&Dt.setMode(W.TRIANGLES);if(Q.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))Dt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let on=Q._multiDrawStarts,ke=Q._multiDrawCounts,pn=Q._multiDrawCount,Tt=Le?A.get(Le).bytesPerElement:1,Yi=Qe.get(K).currentProgram.getUniforms();for(let ln=0;ln<pn;ln++)Yi.setValue(W,"_gl_DrawID",ln),Dt.render(on[ln]/Tt,ke[ln])}else if(Q.isInstancedMesh)Dt.renderInstances(Ge,Wt,Q.count);else if(j.isInstancedBufferGeometry){let on=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,ke=Math.min(j.instanceCount,on);Dt.renderInstances(Ge,Wt,ke)}else Dt.render(Ge,Wt)};function rh(R,G,j,K){P!==null&&R.isNodeMaterial&&P.setObject(K,R),re===!0&&ae.setState(R,j,!1),R.transparent===!0&&R.side===Pt&&R.forceSinglePass===!1?(R.side=sn,R.needsUpdate=!0,ir(R,G,K),R.side=Oi,R.needsUpdate=!0,ir(R,G,K),R.side=Pt):ir(R,G,K)}this.compile=function(R,G,j=null){j===null&&(j=R),P!==null&&P.renderStart(R,G,j),E=se.get(j),E.init(G),M.push(E),j.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(E.pushLight(Q),Q.castShadow&&E.pushShadow(Q))}),R!==j&&R.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(E.pushLight(Q),Q.castShadow&&E.pushShadow(Q))}),E.setupLights(),P!==null&&P.updateLights(E.state.lightsArray),pe=this.localClippingEnabled,re=ae.init(this.clippingPlanes,pe),re===!0&&ae.setGlobalState(this.clippingPlanes,G),P!==null&&Se.render(E.state.shadowsArray,j,G);let K=new Set;return R.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Te=Q.material;if(Te)if(Array.isArray(Te))for(let Ue=0;Ue<Te.length;Ue++){let we=Te[Ue];rh(we,j,G,Q),K.add(we)}else rh(Te,j,G,Q),K.add(Te)}),E=M.pop(),P!==null&&P.renderEnd(),K},this.compileAsync=function(R,G,j=null){let K=this.compile(R,G,j);return new Promise(Q=>{function Te(){if(K.forEach(function(Ue){let Le=Qe.get(Ue).currentProgram;(Le===void 0||Le.isReady())&&K.delete(Ue)}),K.size===0){Q(R);return}setTimeout(Te,10)}xt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let vl=null;function Pd(R){vl&&vl(R)}function ah(){qi.stop()}function oh(){qi.start()}let qi=new ld;qi.setAnimationLoop(Pd),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(R){vl=R,fe.setAnimationLoop(R),R===null?qi.stop():qi.start()},fe.addEventListener("sessionstart",ah),fe.addEventListener("sessionend",oh),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;P!==null&&P.renderStart(R,G);let j=fe.enabled===!0&&fe.isPresenting===!0,K=T!==null&&(oe===null||j)&&T.begin(w,oe);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(G),G=fe.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,G,oe),E=se.get(R,M.length),E.init(G),E.state.textureUnits=at.getTextureUnits(),M.push(E),me.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?q.setFromArrayCamera(G):N.setFromProjectionMatrix(me,Un,G.reversedDepth),pe=this.localClippingEnabled,re=ae.init(this.clippingPlanes,pe),S=Ee.get(R,_.length),S.init(),_.push(S),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let Ue=w.xr.getDepthSensingMesh();Ue!==null&&Ml(Ue,G,-1/0,w.sortObjects)}Ml(R,G,0,w.sortObjects),S.finish(),P!==null&&P.updateLights(E.state.lightsArray),w.sortObjects===!0&&S.sort(L,z),_t=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,_t&&Fe.addToRenderList(S,R),this.info.autoReset===!0&&this.info.reset(),re===!0&&ae.beginShadows();let Q=E.state.shadowsArray;if(Se.render(Q,R,G),re===!0&&ae.endShadows(),(K&&T.hasRenderPass())===!1){let Ue=S.opaque,we=S.transmissive;if(E.setupLights(),G.isArrayCamera){let Le=G.cameras;if(we.length>0)for(let $e=0,it=Le.length;$e<it;$e++){let vt=Le[$e];ch(Ue,we,R,vt)}_t&&Fe.render(R);for(let $e=0,it=Le.length;$e<it;$e++){let vt=Le[$e];lh(S,R,vt,vt.viewport)}}else we.length>0&&ch(Ue,we,R,G),_t&&Fe.render(R),lh(S,R,G)}oe!==null&&$===0&&(at.updateMultisampleRenderTarget(oe),at.updateRenderTargetMipmap(oe)),K&&T.end(w),R.isScene===!0&&R.onAfterRender(w,R,G),Ae.resetDefaultState(),ee=-1,ce=null,M.pop(),M.length>0?(E=M[M.length-1],at.setTextureUnits(E.state.textureUnits),re===!0&&ae.setGlobalState(w.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,P!==null&&P.renderEnd()};function Ml(R,G,j,K){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)E.pushLight(R),R.castShadow&&E.pushShadow(R);else if(R.isSprite){let Ue=G.isArrayCamera?q:N;if(!R.frustumCulled||R.intersectsFrustum(Ue)){K&&Be.setFromMatrixPosition(R.matrixWorld).applyMatrix4(me);let we=ue.update(R),Le=R.material;Le.visible&&S.push(R,we,Le,j,Be.z,null,G)}}else if(R.isMesh||R.isLine||R.isPoints){let Ue=G.isArrayCamera?q:N;if(!R.frustumCulled||R.intersectsFrustum(Ue)){let we=ue.update(R),Le=R.material;if(K&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Be.copy(R.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Be.copy(we.boundingSphere.center)),Be.applyMatrix4(R.matrixWorld).applyMatrix4(me)),Array.isArray(Le)){let $e=we.groups;for(let it=0,vt=$e.length;it<vt;it++){let Ge=$e[it],yt=Le[Ge.materialIndex];yt&&yt.visible&&S.push(R,we,yt,j,Be.z,Ge,G)}}else Le.visible&&S.push(R,we,Le,j,Be.z,null,G)}}}let Te=R.children;for(let Ue=0,we=Te.length;Ue<we;Ue++)Ml(Te[Ue],G,j,K)}function lh(R,G,j,K){let{opaque:Q,transmissive:Te,transparent:Ue}=R;E.setupLightsView(j),re===!0&&ae.setGlobalState(w.clippingPlanes,j),K&&ve.viewport(ye.copy(K)),Q.length>0&&ra(Q,G,j),Te.length>0&&ra(Te,G,j),Ue.length>0&&ra(Ue,G,j),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function ch(R,G,j,K){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[K.id]===void 0){let Ge=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[K.id]=new vn(1,1,{generateMipmaps:!0,type:Ge?zn:wn,minFilter:cs,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}let Te=E.state.transmissionRenderTarget[K.id],Ue=K.viewport||ye;Te.setSize(Ue.z*w.transmissionResolutionScale,Ue.w*w.transmissionResolutionScale);let we=w.getRenderTarget(),Le=w.getActiveCubeFace(),$e=w.getActiveMipmapLevel();w.setRenderTarget(Te),w.getClearColor(te),be=w.getClearAlpha(),be<1&&w.setClearColor(16777215,.5),w.clear(),_t&&Fe.render(j);let it=w.toneMapping;w.toneMapping=li;let vt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),E.setupLightsView(K),re===!0&&ae.setGlobalState(w.clippingPlanes,K),ra(R,j,K),at.updateMultisampleRenderTarget(Te),at.updateRenderTargetMipmap(Te),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let yt=0,Wt=G.length;yt<Wt;yt++){let Nt=G[yt],{object:Dt,geometry:on,material:ke,group:pn}=Nt;if(ke.side===Pt&&Dt.layers.test(K.layers)){let Tt=ke.side;ke.side=sn,ke.needsUpdate=!0,hh(Dt,j,K,on,ke,pn),ke.side=Tt,ke.needsUpdate=!0,Ge=!0}}Ge===!0&&(at.updateMultisampleRenderTarget(Te),at.updateRenderTargetMipmap(Te))}w.setRenderTarget(we,Le,$e),w.setClearColor(te,be),vt!==void 0&&(K.viewport=vt),w.toneMapping=it}function ra(R,G,j){let K=G.isScene===!0?G.overrideMaterial:null;for(let Q=0,Te=R.length;Q<Te;Q++){let Ue=R[Q],{object:we,geometry:Le,group:$e}=Ue,it=Ue.material;it.allowOverride===!0&&K!==null&&(it=K),we.layers.test(j.layers)&&hh(we,G,j,Le,it,$e)}}function hh(R,G,j,K,Q,Te){P!==null&&Q.isNodeMaterial&&P.setObject(R,Q),R.onBeforeRender(w,G,j,K,Q,Te),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Q.onBeforeRender(w,G,j,K,R,Te),Q.transparent===!0&&Q.side===Pt&&Q.forceSinglePass===!1?(Q.side=sn,Q.needsUpdate=!0,w.renderBufferDirect(j,G,K,Q,R,Te),Q.side=Oi,Q.needsUpdate=!0,w.renderBufferDirect(j,G,K,Q,R,Te),Q.side=Pt):w.renderBufferDirect(j,G,K,Q,R,Te),R.onAfterRender(w,G,j,K,Q,Te)}function uh(R){let G=0;for(let j of R)j.texture!==null&&G++;return G}function ir(R,G,j){G.isScene!==!0&&(G=ct);let K=Qe.get(R),Q=E.state.lights,Te=E.state.shadowsArray,Ue=Q.state.version,we=le.getParameters(R,Q.state,Te,G,j,E.state.lightProbeGridArray),Le=le.getProgramCacheKey(we),$e=K.programs;K.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?G.environment:null,K.fog=G.fog;let it=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;K.envMap=D.get(R.envMap||K.environment,it),K.envMapRotation=K.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,$e===void 0&&(R.addEventListener("dispose",dt),$e=new Map,K.programs=$e,K.programVariants=new Map);let vt=$e.get(Le);if(vt!==void 0){if(K.currentProgram===vt&&K.lightsStateVersion===Ue)return fh(R,we),vt}else we.uniforms=le.getUniforms(R),P!==null&&R.isNodeMaterial&&P.build(R,j,we),R.onBeforeCompile(we,w),vt=le.acquireProgram(we,Le),$e.set(Le,vt),K.uniforms=we.uniforms;let Ge=K.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ge.clippingPlanes=ae.uniform),fh(R,we),K.needsLights=zd(R),K.lightsStateVersion=Ue,K.needsLights&&(Ge.ambientLightColor.value=Q.state.ambient,Ge.sunLights.value=Q.state.sun,Ge.sunLightShadows.value=Q.state.sunShadow,Ge.directionalLights.value=Q.state.directional,Ge.directionalLightShadows.value=Q.state.directionalShadow,Ge.spotLights.value=Q.state.spot,Ge.spotLightShadows.value=Q.state.spotShadow,Ge.rectAreaLights.value=Q.state.rectArea,Ge.ltc_1.value=Q.state.rectAreaLTC1,Ge.ltc_2.value=Q.state.rectAreaLTC2,Ge.pointLights.value=Q.state.point,Ge.pointLightShadows.value=Q.state.pointShadow,Ge.hemisphereLights.value=Q.state.hemi,Ge.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ge.sunShadowCascade.value=Q.state.sunShadowCascade,Ge.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ge.spotLightMatrix.value=Q.state.spotLightMatrix,Ge.spotLightMap.value=Q.state.spotLightMap,Ge.pointShadowMatrix.value=Q.state.pointShadowMatrix),K.numLightProbeGrids=uh(E.state.lightProbeGridArray),K.currentProgram=vt,K.uniformsList=null,vt}function Id(R,G,j,K,Q){let Te=Qe.get(R),Ue=Te.currentProgram.id+","+K+","+Q,we=Te.programVariants.get(Ue);return we===void 0?(we=ir(R,G,j),Te.programVariants.set(Ue,we)):(Te.currentProgram=we,Te.uniformsList=null,Te.outputColorSpace=K,Te.toneMapping=Q),we}function dh(R){if(R.uniformsList===null){let G=R.currentProgram.getUniforms();R.uniformsList=$s.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function fh(R,G){let j=Qe.get(R);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function Ld(R,G,j,K,Q){G.isScene!==!0&&(G=ct),at.resetTextureUnits();let Te=G.fog,Ue=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?G.environment:null,we=oe===null?w.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Mt.workingColorSpace,Le=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,$e=D.get(K.envMap||Ue,Le),it=K.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,vt=!!j.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ge=!!j.morphAttributes.position,yt=!!j.morphAttributes.normal,Wt=!!j.morphAttributes.color,Nt=li;K.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Nt=w.toneMapping);let Dt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,on=Dt!==void 0?Dt.length:0,ke=Qe.get(K),pn=E.state.lights;if(re===!0&&(pe===!0||R!==ce)){let Ft=R===ce&&K.id===ee;ae.setState(K,R,Ft)}let Tt=!1,Yi=!1;K.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==pn.state.version||Q.isBatchedMesh&&ke.batching===!1||!Q.isBatchedMesh&&ke.batching===!0||Q.isBatchedMesh&&ke.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&ke.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&ke.instancing===!1||!Q.isInstancedMesh&&ke.instancing===!0||Q.isSkinnedMesh&&ke.skinning===!1||!Q.isSkinnedMesh&&ke.skinning===!0||Q.isInstancedMesh&&ke.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&ke.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&ke.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&ke.instancingMorph===!1&&Q.morphTexture!==null||ke.envMap!==$e||K.fog===!0&&ke.fog!==Te||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ae.numPlanes||ke.numIntersection!==ae.numIntersection)||ke.vertexAlphas!==it||ke.vertexTangents!==vt||ke.morphTargets!==Ge||ke.morphNormals!==yt||ke.morphColors!==Wt||ke.morphTargetsCount!==on||ke.numLightProbeGrids!==uh(E.state.lightProbeGridArray)?Tt=!0:(ke.outputColorSpace!==we||ke.toneMapping!==Nt)&&(Yi=!0):(Tt=!0,ke.__version=K.version);let ln=ke.currentProgram;(Tt===!0||Yi===!0)&&(ln=Yi===!0?Id(K,G,Q,we,Nt):ir(K,G,Q),P&&K.isNodeMaterial&&P.onUpdateProgram(K,ln,ke));let aa=!1,Pi=!1,Zi=!1,St=ln.getUniforms(),jt=ke.uniforms;if(ve.useProgram(ln.program)&&(aa=!0,Pi=!0,Zi=!0),K.id!==ee&&(ee=K.id,Pi=!0),aa||ce!==R){ve.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),St.setValue(W,"projectionMatrix",R.projectionMatrix),St.setValue(W,"viewMatrix",R.matrixWorldInverse);let Jt=St.map.cameraPosition;Jt!==void 0&&Jt.setValue(W,Ke.setFromMatrixPosition(R.matrixWorld)),Lt.logarithmicDepthBuffer&&St.setValue(W,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&St.setValue(W,"isOrthographic",R.isOrthographicCamera===!0),ce!==R&&(ce=R,Pi=!0,Zi=!0)}if(ke.needsLights&&(pn.state.sunShadowMap.length>0&&St.setValue(W,"sunShadowMap",pn.state.sunShadowMap,at),pn.state.directionalShadowMap.length>0&&St.setValue(W,"directionalShadowMap",pn.state.directionalShadowMap,at),pn.state.spotShadowMap.length>0&&St.setValue(W,"spotShadowMap",pn.state.spotShadowMap,at),pn.state.pointShadowMap.length>0&&St.setValue(W,"pointShadowMap",pn.state.pointShadowMap,at)),Q.isSkinnedMesh){St.setOptional(W,Q,"bindMatrix"),St.setOptional(W,Q,"bindMatrixInverse");let Ft=Q.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),St.setValue(W,"boneTexture",Ft.boneTexture,at))}Q.isBatchedMesh&&(St.setOptional(W,Q,"batchingTexture"),St.setValue(W,"batchingTexture",Q._matricesTexture,at),St.setOptional(W,Q,"batchingIdTexture"),St.setValue(W,"batchingIdTexture",Q._indirectTexture,at),St.setOptional(W,Q,"batchingColorTexture"),Q._colorsTexture!==null&&St.setValue(W,"batchingColorTexture",Q._colorsTexture,at));let Wn=j.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&B.update(Q,j,ln),(Pi||ke.receiveShadow!==Q.receiveShadow)&&(ke.receiveShadow=Q.receiveShadow,St.setValue(W,"receiveShadow",Q.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&G.environment!==null&&(jt.envMapIntensity.value=G.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=V1()),Pi){if(St.setValue(W,"toneMappingExposure",w.toneMappingExposure),ke.needsLights&&Dd(jt,Zi),Te&&K.fog===!0&&Me.refreshFogUniforms(jt,Te),Me.refreshMaterialUniforms(jt,K,_e,Xe,E.state.transmissionRenderTarget[R.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Ft=b,Jt=0;for(let ei of E.state.lightProbeGridArray)ei.texture!==null&&(Ft.textures[Jt]=ei.texture,Ft.min[Jt]=ei.boundingBox.min,Ft.max[Jt]=ei.boundingBox.max,Ft.resolution[Jt]=ei.resolution,Ft.intensity[Jt]=ei.intensity,Jt++);for(let ei in Ft)Ft[ei].length=Jt;jt.probesSH.value=Ft.textures,jt.probesMin.value=Ft.min,jt.probesMax.value=Ft.max,jt.probesResolution.value=Ft.resolution,jt.probesIntensity.value=Ft.intensity}$s.upload(W,dh(ke),jt,at)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&($s.upload(W,dh(ke),jt,at),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&St.setValue(W,"center",Q.center),St.setValue(W,"modelViewMatrix",Q.modelViewMatrix),St.setValue(W,"normalMatrix",Q.normalMatrix),St.setValue(W,"modelMatrix",Q.matrixWorld),K.uniformsGroups!==void 0){let Ft=K.uniformsGroups;for(let Jt=0,ei=Ft.length;Jt<ei;Jt++){let mh=Ft[Jt];Ce.update(mh,ln),Ce.bind(mh,ln)}}return ln}function Dd(R,G){R.ambientLightColor.needsUpdate=G,R.sunLights.needsUpdate=G,R.sunLightShadows.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function zd(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(R,G,j){let K=Qe.get(R);K.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Qe.get(R.texture).__webglTexture=G,Qe.get(R.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:j,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){let j=Qe.get(R);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,j=0){oe=R,Z=G,$=j;let K=null,Q=!1,Te=!1;if(R){let we=Qe.get(R);if(we.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(W.FRAMEBUFFER,we.__webglFramebuffer),ye.copy(R.viewport),Re.copy(R.scissor),Je=R.scissorTest,ve.viewport(ye),ve.scissor(Re),ve.setScissorTest(Je),ee=-1;return}else if(we.__webglFramebuffer===void 0)at.setupRenderTarget(R);else if(we.__hasExternalTextures)at.rebindTextures(R,Qe.get(R.texture).__webglTexture,Qe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let it=R.depthTexture;if(we.__boundDepthTexture!==it){if(it!==null&&Qe.has(it)&&(R.width!==it.image.width||R.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(R)}}let Le=R.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Te=!0);let $e=Qe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray($e[G])?K=$e[G][j]:K=$e[G],Q=!0):R.samples>0&&at.useMultisampledRTT(R)===!1?K=Qe.get(R).__webglMultisampledFramebuffer:Array.isArray($e)?K=$e[j]:K=$e,ye.copy(R.viewport),Re.copy(R.scissor),Je=R.scissorTest}else ye.copy(k).multiplyScalar(_e).round(),Re.copy(O).multiplyScalar(_e).round(),Je=Y;if(j!==0&&(K=I),ve.bindFramebuffer(W.FRAMEBUFFER,K)&&ve.drawBuffers(R,K),ve.viewport(ye),ve.scissor(Re),ve.setScissorTest(Je),Q){let we=Qe.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+G,we.__webglTexture,j)}else if(Te){let we=G;for(let Le=0;Le<R.textures.length;Le++){let $e=Qe.get(R.textures[Le]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Le,$e.__webglTexture,j,we)}}else if(R!==null&&j!==0){let we=Qe.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,we.__webglTexture,j)}ee=-1};function ph(R){let G=Qe.get(R);return(G.__readFormat!==R.format||G.__readType!==R.type)&&(G.__readFormat=R.format,G.__readType=R.type,G.__formatReadable=Lt.textureFormatReadable(R.format),G.__typeReadable=Lt.textureTypeReadable(R.type)),G}this.readRenderTargetPixels=function(R,G,j,K,Q,Te,Ue,we=0){if(!(R&&R.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Qe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ue!==void 0&&(Le=Le[Ue]),Array.isArray(Le)&&(Le=Le[0]),Le){let $e=ve.getBoundFramebuffer(W.READ_FRAMEBUFFER);ve.bindFramebuffer(W.READ_FRAMEBUFFER,Le);try{let it=R.textures[we],vt=it.format,Ge=it.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+we);let yt=ph(it);if(yt.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(yt.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-K&&j>=0&&j<=R.height-Q&&W.readPixels(G,j,K,Q,xe.convert(vt),xe.convert(Ge),Te)}finally{ve.bindFramebuffer(W.READ_FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(R,G,j,K,Q,Te,Ue,we=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Qe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ue!==void 0&&(Le=Le[Ue]),Array.isArray(Le)&&(Le=Le[0]),Le)if(G>=0&&G<=R.width-K&&j>=0&&j<=R.height-Q){let $e=ve.getBoundFramebuffer(W.READ_FRAMEBUFFER);ve.bindFramebuffer(W.READ_FRAMEBUFFER,Le);let it=R.textures[we],vt=it.format,Ge=it.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+we);let yt=ph(it);if(yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Wt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Wt),W.bufferData(W.PIXEL_PACK_BUFFER,Te.byteLength,W.STREAM_READ),W.readPixels(G,j,K,Q,xe.convert(vt),xe.convert(Ge),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(W.READ_FRAMEBUFFER,$e);let Nt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Iu(W,Nt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Wt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Te),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Wt),W.deleteSync(Nt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,j=0){let K=Math.pow(2,-j),Q=Math.floor(R.image.width*K),Te=Math.floor(R.image.height*K),Ue=G!==null?G.x:0,we=G!==null?G.y:0;at.setTexture2D(R,0),ve.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,j,0,0,Ue,we,Q,Te),ve.unbindTexture()},this.copyTextureToTexture=function(R,G,j=null,K=null,Q=0,Te=0){let Ue,we,Le,$e,it,vt,Ge,yt,Wt,Nt=R.isCompressedTexture?R.mipmaps[Te]:R.image;if(j!==null)Ue=j.max.x-j.min.x,we=j.max.y-j.min.y,Le=j.isBox3?j.max.z-j.min.z:1,$e=j.min.x,it=j.min.y,vt=j.isBox3?j.min.z:0;else{let St=Math.pow(2,-Q);Ue=Math.floor(R.width*St),we=Math.floor(R.height*St),R.isDataArrayTexture?Le=Nt.depth:R.isData3DTexture?Le=Math.floor(Nt.depth*St):Le=1,$e=0,it=0,vt=0}K!==null?(Ge=K.x,yt=K.y,Wt=K.z):(Ge=0,yt=0,Wt=0);let Dt=xe.convert(G.format),on=xe.convert(G.type),ke;G.isData3DTexture?(at.setTexture3D(G,0),ke=W.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(at.setTexture2DArray(G,0),ke=W.TEXTURE_2D_ARRAY):(at.setTexture2D(G,0),ke=W.TEXTURE_2D),ve.activeTexture(W.TEXTURE0),ve.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,G.flipY),ve.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ve.pixelStorei(W.UNPACK_ALIGNMENT,G.unpackAlignment);let pn=ve.getParameter(W.UNPACK_ROW_LENGTH),Tt=ve.getParameter(W.UNPACK_IMAGE_HEIGHT),Yi=ve.getParameter(W.UNPACK_SKIP_PIXELS),ln=ve.getParameter(W.UNPACK_SKIP_ROWS),aa=ve.getParameter(W.UNPACK_SKIP_IMAGES);ve.pixelStorei(W.UNPACK_ROW_LENGTH,Nt.width),ve.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Nt.height),ve.pixelStorei(W.UNPACK_SKIP_PIXELS,$e),ve.pixelStorei(W.UNPACK_SKIP_ROWS,it),ve.pixelStorei(W.UNPACK_SKIP_IMAGES,vt);let Pi=R.isDataArrayTexture||R.isData3DTexture,Zi=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){let St=Qe.get(R),jt=Qe.get(G),Wn=Qe.get(St.__renderTarget),Ft=Qe.get(jt.__renderTarget);ve.bindFramebuffer(W.READ_FRAMEBUFFER,Wn.__webglFramebuffer),ve.bindFramebuffer(W.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Jt=0;Jt<Le;Jt++)Pi&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Qe.get(R).__webglTexture,Q,vt+Jt),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Qe.get(G).__webglTexture,Te,Wt+Jt)),W.blitFramebuffer($e,it,$e+Ue,it+we,Ge,yt,Ge+Ue,yt+we,W.DEPTH_BUFFER_BIT,W.NEAREST);ve.bindFramebuffer(W.READ_FRAMEBUFFER,null),ve.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(Q!==0||R.isRenderTargetTexture||Qe.has(R)){let St=Qe.get(R),jt=Qe.get(G);ve.bindFramebuffer(W.READ_FRAMEBUFFER,F),ve.bindFramebuffer(W.DRAW_FRAMEBUFFER,V);for(let Wn=0;Wn<Le;Wn++)Pi?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,St.__webglTexture,Q,vt+Wn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,St.__webglTexture,Q),Zi?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,jt.__webglTexture,Te,Wt+Wn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,jt.__webglTexture,Te),Q!==0?W.blitFramebuffer($e,it,$e+Ue,it+we,Ge,yt,Ge+Ue,yt+we,W.COLOR_BUFFER_BIT,W.NEAREST):Zi?W.copyTexSubImage3D(ke,Te,Ge,yt,Wt+Wn,$e,it,Ue,we):W.copyTexSubImage2D(ke,Te,Ge,yt,$e,it,Ue,we);ve.bindFramebuffer(W.READ_FRAMEBUFFER,null),ve.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Zi?R.isDataTexture||R.isData3DTexture?W.texSubImage3D(ke,Te,Ge,yt,Wt,Ue,we,Le,Dt,on,Nt.data):G.isCompressedArrayTexture?W.compressedTexSubImage3D(ke,Te,Ge,yt,Wt,Nt.width,Nt.height,Le,Dt,Nt.data):W.texSubImage3D(ke,Te,Ge,yt,Wt,Ue,we,Le,Dt,on,Nt):R.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Te,Ge,yt,Ue,we,Dt,on,Nt.data):R.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Te,Ge,yt,Nt.width,Nt.height,Dt,Nt.data):W.texSubImage2D(W.TEXTURE_2D,Te,Ge,yt,Ue,we,Dt,on,Nt);ve.pixelStorei(W.UNPACK_ROW_LENGTH,pn),ve.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Tt),ve.pixelStorei(W.UNPACK_SKIP_PIXELS,Yi),ve.pixelStorei(W.UNPACK_SKIP_ROWS,ln),ve.pixelStorei(W.UNPACK_SKIP_IMAGES,aa),Te===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&W.generateMipmap(ke),ve.unbindTexture()},this.initRenderTarget=function(R){Qe.get(R).__webglFramebuffer===void 0&&at.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?at.setTextureCube(R,0):R.isData3DTexture?at.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?at.setTexture2DArray(R,0):at.setTexture2D(R,0),ve.unbindTexture()},this.resetState=function(){Z=0,$=0,oe=null,ve.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};var jr=new X;function On(s,e,t,n,i,r){let a=2*Math.PI*i/4,l=Math.max(r-2*i,0),o=Math.PI/4;jr.copy(e),jr[n]=0,jr.normalize();let c=.5*a/(a+l),h=1-jr.angleTo(s)/o;return Math.sign(jr[t])===1?h*c:l/(a+l)+c+c*(1-h)}var Tn=class s extends en{constructor(e=1,t=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},a===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let o=new X,c=new X,h=new X(e,t,n).divideScalar(2).subScalar(r),g=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,f=g.length/6,x=new X,d=.5/a;for(let m=0,v=0;m<g.length;m+=3,v+=2)switch(o.fromArray(g,m),c.copy(o),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),g[m+0]=h.x*Math.sign(o.x)+c.x*r,g[m+1]=h.y*Math.sign(o.y)+c.y*r,g[m+2]=h.z*Math.sign(o.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/f)){case 0:x.set(1,0,0),p[v+0]=On(x,c,"z","y",r,n),p[v+1]=1-On(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),p[v+0]=1-On(x,c,"z","y",r,n),p[v+1]=1-On(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),p[v+0]=1-On(x,c,"x","z",r,e),p[v+1]=On(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),p[v+0]=1-On(x,c,"x","z",r,e),p[v+1]=1-On(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),p[v+0]=1-On(x,c,"x","y",r,e),p[v+1]=1-On(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),p[v+0]=On(x,c,"x","y",r,e),p[v+1]=1-On(x,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};function jn(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},l=s[0].morphTargetsRelative,o=new Rt;o.morphTargetsRelative=l;let c=0;for(let h=0;h<s.length;++h){let g=s[h],u=0,p=0;if(t!==(g.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in g.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(g.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==g.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in g.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(g.morphAttributes[f].length!==s[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(g.morphAttributes[f]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let f;if(t)f=g.index.count;else if(g.attributes.position!==void 0)f=g.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,f,h),c+=f}}if(t){let h=0,g=[];for(let u=0;u<s.length;++u){let p=s[u].index;for(let f=0;f<p.count;++f)g.push(p.getX(f)+h);h+=s[u].attributes.position.count}o.setIndex(g)}for(let h in r){let g=_d(r[h]);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;o.setAttribute(h,g)}for(let h in a){let g=a[h][0].length;if(g!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[h]=[];for(let u=0;u<g;++u){let p=[];for(let x=0;x<a[h].length;++x)p.push(a[h][x][u]);let f=_d(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;o.morphAttributes[h].push(f)}}}return o}function _d(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let g=h.isInterleavedBufferAttribute?rn:h.gpuType;if(i===-1&&(i=g),i!==g)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),l=new un(a,t,n),o=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let g=o/t;for(let u=0,p=h.count;u<p;u++)for(let f=0;f<t;f++){let x=h.getComponent(u,f);l.setComponent(u+g,f,x)}}else a.set(h.array,o);o+=h.count*t}return i!==void 0&&(l.gpuType=i),l}var W1=new Float64Array(1),gv=new Int32Array(W1.buffer);var H=(s,e,t)=>new X(s,e,t),ge=Math.PI,lt=ge*2,Ze=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),ds=s=>(s=Ze(s),s*s*s*(s*(s*6-15)+10)),bt=(s,e,t)=>s+(e-s)*t,fl=7,It=()=>(fl=fl*16807%2147483647,(fl-1)/2147483646),Ne=(s,e)=>s+(e-s)*It(),ie=s=>{let e=Math.sin(s*127.1+3.7)*43758.5453;return e-Math.floor(e)},ml=16384,vd=new Float64Array(ml).fill(NaN),Md=new Float64Array(ml),Vi=new Float64Array(ml*4);function rt(s,e=0){let t=Math.floor(s),n=Math.floor(e),i=s-t,r=e-n,a=i*i*(3-2*i),l=r*r*(3-2*r),o=(Math.imul(t,73856093)^Math.imul(n,19349663))&ml-1,c=o*4;return(vd[o]!==t||Md[o]!==n)&&(vd[o]=t,Md[o]=n,Vi[c]=ie(t+n*57.3),Vi[c+1]=ie(t+1+n*57.3),Vi[c+2]=ie(t+(n+1)*57.3),Vi[c+3]=ie(t+1+(n+1)*57.3)),bt(bt(Vi[c],Vi[c+1],a),bt(Vi[c+2],Vi[c+3],a),l)}var an=(s,e)=>rt(s,e)*.53+rt(s*2.1+9,e*2.1)*.27+rt(s*4.3,e*4.3+5)*.14+rt(s*9,e*9)*.06,wi=s=>rt(s.x*1+s.z*.7+11,s.y+s.z*.6+5)+rt(s.z*1.1-s.x*.4+31,s.y*.9+17)-1,Hn={uSaat:{value:0},uTaps:{value:new he(10,20)},uKopf:{value:[H(0,0,0),H(0,0,0),H(0,0,0)]},uKopfF:{value:["#4F7A2C","#B5764F","#A8503F"].map(s=>new We(s))},uStrom:{value:1},uHimmel:{value:1},uBirne:{value:H(-3,6,7)}},X1=`uniform float uSaat,uStrom,uHimmel,uStaub,uDraussen; uniform vec2 uTaps; uniform vec3 uKopf[3],uKopfF[3],uBirne,uDurch;
float rh(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float rn(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(rh(i),rh(i+vec3(1,0,0)),f.x),mix(rh(i+vec3(0,1,0)),rh(i+vec3(1,1,0)),f.x),f.y),mix(mix(rh(i+vec3(0,0,1)),rh(i+vec3(1,0,1)),f.x),mix(rh(i+vec3(0,1,1)),rh(i+vec3(1,1,1)),f.x),f.y),f.z); }
`,q1=`#include <shadowmap_pars_fragment>
#ifdef USE_SHADOWMAP
float weichSchatten(sampler2D m,vec2 g,float st,float bias,float rad,vec4 c){ c.xyz/=c.w; c.z+=bias; if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z>1.) return 1.; float zr=80./(20.-c.z*16.),a0=fract(52.9829189*fract(dot(gl_FragCoord.xy+5.588238*uSaat,vec2(.06711056,.00583715))))*6.283,zb=0.,n=0.; for(int i=0;i<16;i++){ if(float(i)>=uTaps.x) break; float r=sqrt((float(i)+.5)/uTaps.x),a=a0+float(i)*2.39996; float d=texture2D(m,c.xy+vec2(cos(a),sin(a))*r*.016).r; if(d<c.z){ zb+=80./(20.-d*16.); n+=1.; } } if(n<.5) return 1.; zb/=n; float w=clamp(.42*(zr-zb)/zb/(1.25*zr),.0009,.022),s=0.; for(int i=0;i<24;i++){ if(float(i)>=uTaps.y) break; float r=sqrt((float(i)+.5)/uTaps.y),a=a0+float(i)*2.39996; s+=step(c.z-w*.06,texture2D(m,c.xy+vec2(cos(a),sin(a))*r*w).r); } return mix(1.,s/uTaps.y,st); }
#define getShadow weichSchatten
#endif`;function Y1(s,{durch:e=null,staub:t=0,draussen:n=0}={}){if(!s.isMeshStandardMaterial||s.userData.raum)return s;s.userData.raum=!0;let i=s.onBeforeCompile,r=s.customProgramCacheKey===Jn.prototype.customProgramCacheKey?"":s.customProgramCacheKey(),a={uDurch:{value:new We(e||"#000")},uStaub:{value:t},uDraussen:{value:n}};return s.onBeforeCompile=(l,o)=>{i.call(s,l,o),Object.assign(l.uniforms,Hn,a),l.fragmentShader=X1+l.fragmentShader.replace("#include <shadowmap_pars_fragment>",q1).replace("#include <lights_physical_fragment>",`vec3 nW=normalize((vec4(normal,0.)*viewMatrix).xyz),pW=cameraPosition+(vec4(-vViewPosition,0.)*viewMatrix).xyz;
      if(uStaub>0.){ float st=uStaub*smoothstep(.45,.95,nW.y)*(.25+.75*rn(pW*vec3(3.,3.,5.)))*(.8+.4*rn(pW*31.)); if(pW.z>.5) for(int i=0;i<3;i++) st*=1.-.9*exp(-(pW.x-uKopf[i].x)*(pW.x-uKopf[i].x)/.64); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.33,.29),st); roughnessFactor=mix(roughnessFactor,1.,st); }
      #include <lights_physical_fragment>`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      { vec3 gi=vec3(0.),vW=normalize(cameraPosition-pW),wL=normalize(vec3(6.8,7.2,-3.6)-pW),kL=normalize(uBirne-pW); float drin=smoothstep(-1.4,-.9,pW.z);
        gi+=vec3(.95,.46,.17)*uStrom*smoothstep(-.02,.05,pW.y)*exp(-max(0.,pW.y)/.62)*drin*(.5-.5*nW.y)*.62;
        for(int i=0;i<3;i++){ vec3 q=uKopf[i]-pW; float d=length(q); gi+=uKopfF[i]*uStrom*max(0.,dot(nW,q/d)*.75+.25)*smoothstep(.66,.84,d)*.42/(d*d)*drin; }
        gi+=vec3(.16,.27,.46)*uHimmel*.34*max(0.,dot(nW,vec3(.72,.42,-.55))*.7+.3)*drin;
        if(uDraussen>0.) gi+=uDraussen*(vec3(.55,.68,.85)*(.55+.45*nW.y)*.75+vec3(1.3,1.12,.85)*max(0.,dot(nW,normalize(vec3(.55,.7,.6))))*1.15);
        if(uDurch.r+uDurch.g>0.){ float s=pow(max(0.,dot(vW,-normalize(wL+nW*.4))),2.)*1.1+pow(1.-abs(dot(nW,vW)),2.5)*(.35+.65*max(0.,.3-dot(wL,vW))); gi+=uDurch*(vec3(.62,.82,1.)*uHimmel*s*.7*(1.-uDraussen)+vec3(1.,.7,.42)*uStrom*(max(0.,(dot(nW,kL)+.5)/1.5)-max(0.,dot(nW,kL)))*.4+vec3(1.,.9,.7)*uDraussen*pow(1.-abs(dot(nW,vW)),2.)*1.3); }
        if(pW.z>1.&&pW.y<-.02) reflectedLight.directDiffuse*=1.-.9*smoothstep(.15,.6,nW.x); // die Tuer steht sich selbst im Fensterlicht
        reflectedLight.indirectDiffuse+=gi*diffuseColor.rgb*(1.-metalnessFactor); }`)},s.customProgramCacheKey=()=>"raum"+r,s}function Z1(){let s=new es,e=(t,n,i,r,a,l,o)=>{let c=new $t(new kt(i,r),new Bn({color:new We(t).multiplyScalar(n),side:Pt}));c.position.set(a,l,o),c.lookAt(0,0,0),s.add(c)};return s.add(new $t(new qe(20,24,16),new Bn({color:"#17120F",side:sn}))),e("#FFC98C",26,1.8,1.8,-4.5,5,5),e("#A9CDEB",11,3.4,1.8,6,4.5,-5),e("#B4652C",.9,5,9,-8,1,2),e("#B4652C",.7,5,9,8,1,2),e("#8A5A33",.8,12,5,0,-5,1),s}var gt=class{constructor(e=0,t=170,n=15){this.x=this.z=e,this.v=0,this.k=t,this.d=n}schritt(e){this.v+=((this.z-this.x)*this.k-this.v*this.d)*e,this.x+=this.v*e}};function zt(s,e,t){let n=document.createElement("canvas");return n.width=s,n.height=e,t&&t(n.getContext("2d"),s,e),n}function st(s,e=!0,t=1,n=1){let i=new Tr(s);return e&&(i.colorSpace=mn),i.wrapS=i.wrapT=Ps,i.repeat.set(t,n),i.anisotropy=8,i}var Nn=(s,e,t)=>zt(s,e,n=>{let i=n.createImageData(s,e);for(let r=0,a=0;r<e;r++)for(let l=0;l<s;l++,a+=4){let o=t(l/s,r/e,l,r);typeof o=="number"?i.data[a]=i.data[a+1]=i.data[a+2]=o*255:(i.data[a]=o[0],i.data[a+1]=o[1],i.data[a+2]=o[2]),i.data[a+3]=255}n.putImageData(i,0,0)}),fn=s=>[parseInt(s.slice(1,3),16),parseInt(s.slice(3,5),16),parseInt(s.slice(5,7),16)],fs=(s,e,t)=>[bt(s[0],e[0],t),bt(s[1],e[1],t),bt(s[2],e[2],t)];function $1(s,e=14){let n=896/e,i=n*.82,r=Math.round(896/i),a=zt(896,896),l=zt(896,896),o=a.getContext("2d"),c=l.getContext("2d"),h=fn(s);o.fillStyle="#141414",o.fillRect(0,0,896,896),c.fillStyle=`rgb(${h.map(g=>g*.28)})`,c.fillRect(0,0,896,896);for(let g=-1;g<=r;g++)for(let u=0;u<e;u++)for(let p of[-1,1]){let f=(u+.5)*n+(ie(u+g*31)-.5)*n*.07,x=(g+.5)*896/r,d=.84+ie(u*7+g*13+p)*.24;for(let m of[o,c]){m.save(),m.translate(f+p*n*.235,x),m.rotate(p*.42+(ie(u+g*9)-.5)*.06);let v=i*.98,y=n*.255,b=m.createRadialGradient(-y*.2,0,0,0,0,v*.78);m===o?(b.addColorStop(0,"#fff"),b.addColorStop(.55,"#b8b8b8"),b.addColorStop(1,"#3a3a3a")):(b.addColorStop(0,`rgb(${h.map(S=>Math.min(255,S*d*1.08))})`),b.addColorStop(1,`rgb(${h.map(S=>S*d*.62)})`)),m.fillStyle=b,m.beginPath(),m.ellipse(0,0,y,v*.72,0,0,lt),m.fill(),m.lineWidth=1.3;for(let S=0;S<5;S++)m.strokeStyle=m===o?`rgba(0,0,0,${.12+ie(S+u)*.16})`:`rgba(${S%2?"255,255,255":"0,0,0"},.09)`,m.beginPath(),m.moveTo(-y*.9,-v*.5+S*v*.24),m.quadraticCurveTo(0,-v*.42+S*v*.24,y*.9,-v*.66+S*v*.26),m.stroke();m.restore()}}return[l,a]}var J1=()=>zt(1024,1024,(s,e)=>{s.fillStyle="#C9803A",s.fillRect(0,0,e,e);let t=(i,r,a,l)=>{for(let o of[-e,0,e])for(let c of[-e,0,e]){s.save(),s.translate(i+o,r+c),s.rotate(l);let h=[["#6B3A1E",1.16],["#E9D9B4",1],["#B4532A",.66]];for(let[g,u]of h){s.fillStyle=g;for(let p=0;p<8;p++)s.rotate(lt/8),s.beginPath(),s.ellipse(0,-a*.56*u,a*.27*u,a*.47*u,0,0,lt),s.fill()}s.fillStyle="#D9A441",s.beginPath(),s.arc(0,0,a*.25,0,lt),s.fill(),s.restore()}};t(210,230,190,.1),t(720,160,150,.5),t(520,560,205,.3),t(910,640,165,.9),t(150,760,160,.2),t(660,930,130,.7);let n=s.getImageData(0,0,e,e);for(let i=0;i<n.data.length;i+=4){let r=i/4,a=r%e,l=r/e|0,o=(ie(r%7919)-.5)*14+((a+l)%4<2?4:-4)+(an(a/160,l/160)-.5)*26;for(let c=0;c<3;c++)n.data[i+c]=(bt(n.data[i+c],168,.2)+o)*.86}s.putImageData(n,0,0)}),K1=()=>zt(512,512,(s,e)=>{s.fillStyle="#E6E1D3",s.fillRect(0,0,e,e);for(let t=0;t<4;t++){let n=t*128+30;s.fillStyle="rgba(38,74,120,.55)",s.fillRect(n,0,34,e),s.fillRect(0,n,e,34),s.fillStyle="rgba(178,52,44,.75)",s.fillRect(n+52,0,7,e),s.fillRect(0,n+52,e,7)}s.globalAlpha=.13;for(let t=0;t<e;t+=3)s.fillStyle=t%2?"#fff":"#000",s.fillRect(t,0,1,e),s.fillRect(0,t,e,1)}),Q1=(s,e,t=1)=>{let n=fn(s),i=fn(e);return Nn(1024,256,(r,a)=>{let l=r*4,o=a*5*t,c=an(l*.5,o*1.7)*4+o,h=.5+.5*Math.sin(c*8);return h=h*.4+rt(l*2,o*11)*.35+rt(l*24,o*5)*.25,fs(i,n,h)})};function j1(s,e,t){let n=fn("#7C9486"),i=fn("#D8CDB0"),r=fn("#8A6238"),a=[];return[Nn(s,e,(o,c,h,g)=>{let u=o*s/130,p=c*e/130,f=9;for(let[y,b,S,E]of t)f=Math.min(f,Math.max(Math.abs(o-(y+S)/2)-(S-y)/2,(Math.abs(c-(b+E)/2)-(E-b)/2)*e/s)**2*900);let x=an(u*1.3,p*1.3)+.1*Math.exp(-f*5)+.16*Ze((c-.82)*5)+.1*Ze((.05-c)*20),d=(rt(u*9,p*.6)-.5)*9,m=1-.34*an(u*.6+40,p*.6)*Ze(c*1.5),v=x>.69?fs(r,fn("#5B3C1E"),rt(u*1,p*14)):x>.655?i:n;return a.push(x>.69?.3:x>.655?.45:.62+(rt(u*9,p*.6)-.5)*.06),v.map(y=>(y+d)*m)}),Nn(s,e,(o,c,h,g)=>a[g*s+h])]}function ex(){let t=new Float32Array(1048576);return[Nn(1024,1024,(i,r,a,l)=>{let o=Math.floor(r*12),c=r*12-o,h=i*6+o%2*.5,g=Math.floor(h),u=h-g,p=an(i*22,r*22),f=Math.min(u*2.6,(1-u)*2.6,c*1.15,(1-c)*1.15)-.07-(p-.5)*.12,x=Ze(f*9);t[l*1024+a]=x*.7+p*.3;let d=fs(fn("#8E4B36"),fn("#6A3527"),ie(g%6+o*17)),m=fn("#C9C3B4"),y=an(i*7+3,r*7)+(ie(g%6+o*31)-.5)*.16>.62?d:fs(m,fn("#A59F90"),an(i*13,r*13));return y=fs(fn("#7F7A70"),y,.6+.4*x),y=fs(fn("#94897B"),y,.34),y.map(b=>b*(.72+p*.42)*(1-.35*Ze(r*1.6-.8)))}),Nn(1024,1024,(i,r,a,l)=>t[l*1024+a])]}function Wi(s,e){return zt(s,e,t=>{let n=Nn(s,e,(i,r,a)=>{let l=an(i*s/90,r*e/90),o=Math.sin(a*.62)*3.5,c=(ie((a*13+r*e*7)%9973)-.5)*12,h=Math.exp(-(((i-.31)*s+(r-.5)*90)**2)/40)*-26+Math.exp(-(((i-.31)*s+(r-.5)*90-11)**2)/50)*15,g=Math.exp(-Math.min(i*s,(1-i)*s,r*e,(1-r)*e)/22)*-30*an(i*40,r*14),u=Ze(an(i*5+3,r*2.5+8)-.6)*-120,p=o*1.7+c+h+g+u;return[168+(l-.5)*46+p,128+(l-.5)*40+p,84+(l-.5)*30+p*.9]});t.drawImage(n,0,0)})}var U=(s,e,t=0,n=0,i=0)=>{let r=new $t(s,e);return r.position.set(t,n,i),r.castShadow=r.receiveShadow=!0,r};function He(s,e){let t=s.attributes.position,n=H(0,0,0);for(let i=0;i<t.count;i++)n.fromBufferAttribute(t,i),e(n,i),t.setXYZ(i,n.x,n.y,n.z);return s.computeVertexNormals(),s}function Sd(s,e){let t=s.attributes.normal,n=t.count/e;for(let i=0;i<n;i++){let r=i*e,a=r+e-1,l=H(t.getX(r)+t.getX(a),t.getY(r)+t.getY(a),t.getZ(r)+t.getZ(a)).normalize();t.setXYZ(r,l.x,l.y,l.z),t.setXYZ(a,l.x,l.y,l.z)}return s}var ht=(s,e,t=24,n=7)=>new ss(new Fi(s),t,e,n);function Bt(s,e,{laenge:t=.05,schalen:n=10,dichte:i=34,haengen:r=.2,spitze:a=1.15,dick:l=.5,wirr:o=.25,grund:c=!0}={}){let h=new De,g=new We(e);c&&h.add(U(s,new Ct({color:g.clone().multiplyScalar(.6),roughness:1})));let u=new Ct({color:g,roughness:1});u.onBeforeCompile=x=>{Object.assign(x.uniforms,{uL:{value:t},uN:{value:n},uD:{value:i},uH:{value:r},uS:{value:a},uB:{value:l},uW:{value:o}}),x.vertexShader=`uniform float uL,uN,uH,uW; varying float vS; varying vec3 vP;
`+x.vertexShader.replace("#include <begin_vertex>","float s0=(float(gl_InstanceID)+1.)/uN; vS=s0; vP=position; vec3 kaemm=vec3(sin(position.y*9.+position.x*5.),-.7+sin(position.z*7.),cos(position.x*8.+position.z*6.))*uW; vec3 transformed=position+(normal+kaemm*s0+vec3(0.,-uH*s0*s0,0.))*uL*s0;"),x.fragmentShader=`uniform float uD,uS,uB; varying float vS; varying vec3 vP; float hz(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
`+x.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec3 q=vP*uD; q+=.35*sin(q.yzx*1.7); vec3 ze=floor(q); float hh=hz(ze),hg=hz(floor(vP*uD*.11)+7.); vec3 mi=fract(q)-.5-(vec3(hz(ze+3.),hz(ze+5.),hz(ze+9.))-.5)*.5; float ho=.4+.6*hh; if(vS>ho||length(mi)>uB*(1.-.8*vS/ho)+.04) discard; diffuseColor.rgb*=mix(.6,uS,vS)*(.86+.24*hh)*(.93+.14*hg);`)},u.userData.r={durch:g.clone().multiplyScalar(1.15)},u.customProgramCacheKey=()=>"fell2";let p=new vi(s,u,n),f=new mt;for(let x=0;x<n;x++)p.setMatrixAt(x,f);return p.receiveShadow=!0,p.frustumCulled=!1,h.add(p),h}var An=null;function di(){if(An)return An;let s=l=>new Oe(l),e=Pt,t=Nn(256,256,(l,o,c,h)=>.5+.28*Math.sin(c*ge/4)*Math.sin(h*ge/4+(c>>3&1)*ge)+(ie(c+h*256)-.5)*.3),n=(l,o,c,h)=>{let[g,u]=$1(l,h);return s({map:st(g,!0,o,c),bumpMap:st(u,!1,o,c),bumpScale:4.5,roughness:.95,sheen:.5,sheenRoughness:.6,sheenColor:new We(l),side:e})},i=(l,o,c=1,h=1,g=.7)=>{let u=Q1(l,o);return s({map:st(u,!0,c,h),bumpMap:st(u,!1,c,h),bumpScale:1.2,roughness:g})},r=Nn(512,512,(l,o)=>{let c=1-Math.abs(an(l*9,o*9)*2-1),h=1-Math.abs(an(l*21+4,o*21)*2-1);return Ze(c*c*c*.75+h*h*.3)}),a=(l,o)=>(l.userData.r=o,l);return An={wolle:n,hz:i,gewebe:t,laken:s({map:st(J1(),!0,1,1),bumpMap:st(t,!1,22,22),bumpScale:.5,roughness:.95,side:e,emissive:"#7A4A22",emissiveIntensity:.02}),tuch:s({map:st(K1(),!0,5,3),bumpMap:st(t,!1,24,16),bumpScale:1.2,roughness:.95,side:e}),beutel:s({color:"#0B0C0E",roughness:.4,bumpMap:st(r,!1,1.1,.8),bumpScale:3.2,clearcoat:.3,clearcoatRoughness:.4,side:e}),filz:l=>s({color:l,roughness:1,bumpMap:st(t,!1,9,9),bumpScale:.4,sheen:.4,sheenColor:new We(l),side:e}),ball:s({color:"#EDE8DA",roughness:.42,clearcoat:.15}),stift:s({color:"#14110F",roughness:.55}),strumpf:(()=>{let o=new Float32Array(1048576),c=Nn(1024,1024,(h,g,u,p)=>{let f=bt(an(h*9,g*9),an((h-1)*9,g*9),ds((h-.75)*4)),x=.5+.5*Math.sin(u*ge/4+(p>>3)*ge),d=.5+.5*Math.cos(p*ge/4),m=.35+.65*x*d,v=Math.abs(h-.335-.004*Math.sin(g*40)),y=v<.009&&g>.36&&g<.74?1:0,b=y?.35+.65*(p%11<3?1:0):1;o[p*1024+u]=m*.8*b;let S=fs(fn("#A9674A"),fn("#D09A78"),Ze(f*1.5-.2));return(y?fn("#E2C4AC"):S).map(_=>_*(.74+.3*m)*(y&&b<.5?1.08:1))});return s({map:st(c,!0,1,1),bumpMap:st(Nn(1024,1024,(h,g,u,p)=>o[p*1024+u]),!1),bumpScale:1.6,roughness:.78,sheen:.8,sheenRoughness:.5,sheenColor:new We("#D9A98C")})})(),garn:l=>s({color:l,roughness:1,bumpMap:st(Nn(64,64,(o,c)=>.5+.5*Math.sin((o*2+c*3)*lt)),!1,26,1),bumpScale:1.1}),draht:s({color:"#8C5A3A",metalness:1,roughness:.38}),blech:s({color:"#A9A79F",metalness:1,roughness:.36}),messing:s({color:"#A8813F",metalness:1,roughness:.46}),leiste:i("#C39A62","#8A6334",1.4,.5),brett:i("#A97F4C","#6B4824",1.6,.8,.62),loeffel:i("#D2AE79","#A67E4C",.5,1),papier:s({color:"#EFEADF",roughness:.9,side:e,sheen:.2}),rost:s({color:"#5A3D2C",roughness:.8,metalness:.4})},a(An.laken,{durch:"#A8602C"}),a(An.tuch,{durch:"#77777C"}),a(An.strumpf,{durch:"#D07A55"}),a(An.ball,{durch:"#C9BFA2"}),a(An.papier,{durch:"#CFC8B4"}),a(An.brett,{staub:.55}),a(An.leiste,{staub:.75}),a(An.messing,{staub:.4}),a(An.blech,{staub:.35}),a(An.rost,{staub:.8}),An}var Gt="'Permanent Marker', 'Comic Sans MS', cursive",ea=class{constructor(e,t){let n=di();this.key=e,this.x0=t,this.wurzel=new De;let i=(c,h,g)=>new gt(c,h,g);this.p={y:i(-2.7,150,13),x:i(0,90,13),z:i(0,90,13),neig:i(0,130,11),dreh:i(0,150,15),nick:i(0,170,14),roll:i(0,140,12),maul:i(.02,520,27),braue:i(0,300,21),braueH:i(0,300,21),quetsch:i(0,260,13),lx:i(-.6,130,12),ly:i(.06,130,12),lz:i(.46,130,12),rx:i(.6,130,12),ry:i(.06,130,12),rz:i(.46,130,12),haar:i(0,70,5),lose:i(0,230,9),kh:i(0,105,11.5),kw:i(0,190,6.5),px:i(0,120,3.4),py:i(-1,120,3.4),beug:i(0,95,13)},this.leib=new De,this.wurzel.add(this.leib),this.kopf=new De,this.kopf.position.set(0,.6,0),this.leib.add(this.kopf),this.schale=new De,this.schale.position.y=.5,this.kopf.add(this.schale),this.brauen=[],this.wackel=[],this.matten=[],this.lose=[],this.vy=this.vh=0,this[e](n),this.kelle=new De,this.kelle.add(U(He(new Ye(.034,.03,1.02,14,10),c=>{c.x+=Math.sin(c.y*2.4)*.012}),n.loeffel,0,.3,0)),this.kelleC=zt(512,512),this.kelleT=st(this.kelleC);let r=new Ct({color:"#C9BC9C",roughness:1}),a=new Oe({map:this.kelleT,roughness:.93}),l=He(new Ye(.37,.365,.045,72,1),()=>{}),o=U(l,[r,a,a],0,1.06,.045);o.rotation.set(ge/2,ge/2,0),this.kelle.add(o);{let c=U(new kt(.13,.5),new Ct({color:"#B9B4A4",roughness:.6}),0,.7,.036);this.kelle.add(c)}this.kelle.visible=!1,this.arme[1].hand.add(this.kelle),this.kelle.position.set(.02,.04,.1),this.kelleR=(ie(t+2)-.5)*.16}zeigeNote(e){let t=this.kelleC.getContext("2d");t.fillStyle="#E9E2CE",t.fillRect(0,0,512,512);for(let n=0;n<1500;n++)t.fillStyle=`rgba(90,70,40,${ie(n)*.07})`,t.fillRect(ie(n*3.1)*512,ie(n*7.7)*512,2,2);t.strokeStyle="#5B7A62",t.lineWidth=13,t.beginPath(),t.arc(256,256,226,0,lt),t.stroke(),t.lineWidth=3,t.beginPath(),t.arc(256,256,208,0,lt),t.stroke();{let n=t.createRadialGradient(256,256,120,256,256,260);n.addColorStop(0,"rgba(110,80,40,0)"),n.addColorStop(1,"rgba(110,80,40,.34)"),t.fillStyle=n,t.fillRect(0,0,512,512)}t.strokeStyle="rgba(120,82,40,.34)",t.lineWidth=11,t.beginPath(),t.arc(300,330,150,.4,5.3),t.stroke(),Ai(t,512,512,7,this.x0+5),t.fillStyle="#070504",t.font=`400 390px ${Gt}`,t.textAlign="center",t.textBaseline="middle",t.save(),t.translate(250,270),t.rotate(-.07+ie(e+this.x0)*.12),t.fillText(String(e),0,0),t.restore(),this.kelleT.needsUpdate=!0,this.kelle.visible=!0,this.p.kh.x=-2,this.p.kh.v=3,this.p.kh.z=0}maul(e,t,n,i,r,a){let l=di(),o=.62,c=97,h=(m,v)=>{let y=new qe(o,c-1,56,0,lt,m,v),b=y.attributes.uv;for(let S=0;S<b.count;S++)b.setXY(S,b.getX(S)*i[0],(1-(m+(1-b.getY(S))*v)/ge)*i[1]);return Sd(He(y,e),c)},g=Math.cos(t)*o,u=l.filz("#8E2B2A"),p=m=>{let v=o*Math.sin(t)*.97,y=new is(0,v,72,12);return y.rotateX(-ge/2),y.translate(0,g,0),He(y,e),He(y,b=>{let S=Ze((1-(b.x/v)**2)*(1-Ze(Math.abs(b.z)/v)**2));b.y+=m*Math.sqrt(S)*ds((b.z-r)/.5)})},f=(m,v)=>{v.add(U(m,n)),a&&v.add(a(m))};f(h(0,t),this.schale),this.schale.add(U(p(.17),u)),this.kiefer=new De,this.kiefer.position.set(0,g,r),this.schale.add(this.kiefer);let x=this.unten=new De;x.position.set(0,-g,-r),this.kiefer.add(x),f(h(t,ge-t),x),x.add(U(p(-.13),u)),this.R=o,this.yS=g,this.form=e;{let y=new Rt,b=[],S=[];[-1,1].forEach((M,T)=>{for(let w=0;w<=14;w++){let C=bt(-.62,1.02,w/14),P=H(M*Math.cos(C)*o*Math.sin(t),g,Math.sin(C)*o*Math.sin(t));e(P),S.push(H(P.x*.9,P.y,Math.max(0,P.z-r)*.97))}for(let w=0;w<14;w++)for(let C=0;C<7;C++){let P=T*15*8+w*8+C;b.push(P,P+1,P+7+1,P+7+1,P+1,P+7+2)}}),y.setAttribute("position",new un(new Float32Array(S.length*8*3),3)),y.setIndex(b);let E=U(y,l.filz("#6E2422"));E.frustumCulled=!1,this.schale.add(E);let _=-1;this.backen=M=>{if(Math.abs(M-_)<.002)return;_=M;let T=y.attributes.position;S.forEach((w,C)=>{let P=C%15/14;for(let I=0;I<=7;I++){let F=I/7,V=M*F,Z=w.z*(1-.34*P*Math.sin(ge*F));T.setXYZ(C*8+I,w.x*(1-.1*Math.sin(ge*F)),g-Math.sin(V)*Z+(I?0:.012),r+Math.cos(V)*Z)}}),T.needsUpdate=!0,y.computeVertexNormals()}}if(this.key!=="kroko"){let m=this.key==="david"?.62:-.35,v=b=>{let S=[];for(let E=0;E<=28;E++){let _=bt(m,ge-m,E/28),M=H(Math.cos(_)*o*Math.sin(t)*.985,g+b,Math.sin(_)*o*Math.sin(t)*.985);e(M),S.push(M)}return m>0?He(ht(S,.034,90,10),E=>{let _=Ze((.44-Math.abs(E.x))/.3);E.y=g+b+(E.y-g-b)*(.35+.65*_)}):ht(S,.017,90,8)},y=this.key==="oma"?l.strumpf:l.filz(this.key==="david"?"#C98476":"#B0685D");this.schale.add(U(v(.012),y)),x.add(U(v(-.012),y))}let d=He(new qe(.2,32,16),m=>{m.y*=.36*(1-.35*Math.exp(-((m.x/.035)**2))),m.z*=1.5,m.x*=1.05+m.z*.5,m.y+=.05*Math.sin((m.z+.3)*4)});x.add(U(d,l.filz("#C96A66"),.02,g-.035,r+.68))}auf(e,t=this.form){let n=(h,g)=>{let u=H(-Math.cos(g)*Math.sin(h),Math.cos(h),Math.sin(g)*Math.sin(h)).multiplyScalar(this.R);return t(u),u},i=h=>e.reduce((g,u,p)=>g+(u===null?0:(h.getComponent(p)-u)**2),0),r=[1,1.57],a=1.5,l=1e9;for(let h=0;h<14;h++,a*=.5){let g=[...r];for(let u=-6;u<=6;u++)for(let p=-6;p<=6;p++){let f=Ze(g[0]+u/6*a,.02,3.1),x=Ze(g[1]+p/6*a,.05,ge-.05),d=i(n(f,x));d<l&&(l=d,r=[f,x])}}let o=n(...r),c=n(r[0]+.02,r[1]).sub(o).cross(n(r[0],r[1]+.02).sub(o)).normalize();return c.dot(o)<0&&c.negate(),{p:o,n:c,q:new yn().setFromUnitVectors(H(0,0,1),c)}}arm(e,t){this.armMat=e,this.arme=[-1,1].map(n=>{let i=U(new Rt,e);this.leib.add(i);let r=new De;this.leib.add(r),t(r,n);let a=U(new Ye(.011,.011,2.4,8).translate(0,-1.2,0),di().rost,0,-.05,-.02);return r.add(a),{arm:i,hand:r,sx:n,st:a}})}rumpf(e,t,n){let i=new Si(new In(t.map(r=>new he(...r))).getPoints(70),128);this.leib.add(U(bd(He(i,n),71,129),e))}haken(e,t,n,i,r=.008){let a=ht([H(-t/2,0,0),H(0,.006,.012),H(t/2,0,0)],r,6,5),l=U(a,i);return l.position.copy(e),l.rotation.z=n,l}kroko(e){let t=l=>{let o=wi(l.clone().multiplyScalar(3.1)),c=Ze((l.z+.08)/.66);l.z+=c*c*.74,l.x*=1-c*.13+.05*o,l.y>0?l.y*=1-c*.5:l.y*=.92-c*.3,l.y+=o*.028,l.x+=.02*Math.sin(l.y*5)},n=e.wolle("#5E7F35",3.1,2.3,13);this.maul(t,1.72,n,[1,1],-.42,l=>Bt(l,"#8FAE5C",{grund:!1,laenge:.045,schalen:5,dichte:66,dick:.17,haengen:0,wirr:.9}));let i=(l,o)=>{let h=[],g=[],u=x=>{let d=bt(-1.42,1.42,x)+ge/2,m=H(Math.cos(d)*this.R*.95,this.yS,Math.sin(d)*this.R*.95);return t(m),m};for(let x=0;x<=26;x++){let d=x/26,m=u(d),v=x%2?.13+ie(x+(l?0:9))*.07:.012;if(h.push(m.x,m.y+(l?.03:-.03),m.z,m.x*.985,m.y+(l?-v:v),m.z*.99+(x%2?.02:0)),x<26){let y=x*2;g.push(y,y+1,y+2,y+2,y+1,y+3)}}let f=new Rt;f.setAttribute("position",new je(h,3)),f.setAttribute("uv",new je(h.filter((x,d)=>d%3<2),2)),f.setIndex(g),f.computeVertexNormals(),o.add(U(f,e.filz("#E9E2CF")))};i(!0,this.schale),i(!1,this.unten),[[-1,.215,.02,-.05],[1,.192,-.035,.05]].forEach(([l,o,c,h])=>{let g=new De;g.position.set(l*.255,.47+(l>0?.02:0),.2),this.schale.add(g),g.add(U(new qe(o,48,32),e.ball));let u=U(He(new qe(o*1.012,48,20,0,lt,0,.54),d=>{let m=Math.atan2(d.z,d.x),v=1+.035*Math.sin(m*3+l)+.015*Math.sin(m*7);d.x*=v,d.z*=v}),e.stift);u.rotation.set(ge/2-h*3,0,0);let p=new De;p.add(u),p.rotation.y=c*4-l*.1,g.add(p),g.add(U(new Xt(o*1.002,.003,6,60).rotateY(.7*l),new Ct({color:"#C8C2B2"})));for(let d=0;d<5;d++){let m=-2.6+d*.55,v=ht([H(Math.cos(m)*o*.86,Math.sin(m)*o*.86,.06),H(Math.cos(m)*o*1.03,Math.sin(m)*o*1.03,.04),H(Math.cos(m)*o*1.3,Math.sin(m)*o*1.3,-.02)],.009,8,5);g.add(U(v,e.garn("#A33327")))}let f=new De;f.position.set(0,o*.78,o*.72),f.rotation.x=-.72;let x=new De;x.position.copy(g.position),x.add(f),f.add(U(He(new en(.34,.075,.012,12,2,1),d=>{d.z-=d.x*d.x*2.1,d.y+=(ie(Math.round(d.x*40))-.5)*.006}),new Oe({color:"#17171A",roughness:.38}))),this.schale.add(x),this.brauen.push({g:f,sx:l,y0:f.position.y,um:x})}),[-1,1].forEach(l=>{let o=this.auf([l*.13,.35,1.2]),c=U(new Xt(.043,.017,8,20),e.garn("#2E4218"));c.position.copy(o.p).addScaledVector(o.n,.006),c.quaternion.copy(o.q),this.schale.add(c);let h=U(new Mi(.036,18),e.stift);h.position.copy(o.p).addScaledVector(o.n,.008),h.quaternion.copy(o.q),this.schale.add(h)});let r=e.garn("#CFC7B2");[-1,1].forEach(l=>{let o=[];for(let g=0;g<46;g++){let u=It(),p=bt(.12,-.56,u),f=It(),x=Ne(.7,1.12),d=H(l*Ne(0,.05),.66-Math.abs(p+.2)*.3+f*.06,p),m=H(l*(.4+f*.07),.54+f*.05-Math.abs(p)*.2,p+Ne(-.05,.05)),v=H(l*(.66+f*.1),.18,p+Ne(-.08,.08)),y=H(l*(.68+f*.13+Ne(-.05,.05)),.54-x,p+Ne(-.14,.14));o.push(ht([d,m,v,H((v.x+y.x)/2+Ne(-.04,.04),(v.y+y.y)/2,(v.z+y.z)/2+Ne(-.05,.05)),y],Ne(.026,.037),26,7))}let c=new De;c.position.set(0,.62,0);let h=U(jn(o),r);h.position.y=-.62,c.add(h),this.schale.add(c),this.matten.push({m:c,sx:l})}),this.schale.add(U(new Tn(.13,.06,.86,4,.02).translate(0,.7,-.22),new Oe({color:"#A7413A",roughness:.45}))),this.rumpf(e.beutel,[[.74,-1.8],[.7,-1.1],[.6,-.45],[.55,0],[.44,.34],[.26,.54],[.23,.64],[.3,.72]],l=>{let o=Math.atan2(l.z,l.x),c=Ze((.62-l.y)/1.2),h=1-Math.abs(rt(o*3.2+9,l.y*3)*2-1),g=1+(Math.sin(o*11+l.y*3)*.05+(h-.5)*.16)*c;l.x*=g,l.z*=g*.82,l.y+=(rt(o*5,3)-.5)*.06});let a=He(new is(.05,.3,96,8),l=>{let o=Math.hypot(l.x,l.y),c=Math.atan2(l.y,l.x);l.z=Math.sin(c*22)*.032*(o-.04)/.26+(o-.05)*.5});[0,1].forEach(l=>{let o=U(a,e.papier,.01,.4-l*.16,.43+l*.05);o.rotation.set(-.35+l*.2,0,l*.4),o.scale.setScalar(1-l*.12),this.leib.add(o)}),this.arm(e.beutel,(l,o)=>{l.add(U(He(new qe(.15,32,24),h=>{h.y*=1.15,h.z*=.66}),e.wolle("#5E7F35",1,.8,7))),l.add(U(new bn(.047,.1,6,14).rotateZ(o*.7).translate(-o*.13,.05,.02),e.wolle("#5E7F35",.5,.4,6)));let c=U(new Xt(.105,.016,8,24).rotateX(ge/2),e.garn("#A33327"),0,-.13,0);c.scale.z=.75,l.add(c)})}oma(e){let t=o=>{let c=wi(o.clone().multiplyScalar(3.6)),h=wi(o.clone().multiplyScalar(8)),g=Ze(-o.y/.62),u=Ze(o.z/.62);o.x*=1+g*.13+c*.055,o.y=o.y*1.02+c*.03,o.z*=.93+g*.06+c*.04;let p=Math.hypot(Math.abs(o.x)-.33,o.y+.13);o.z+=u*.075*Math.exp(-p*p*26),o.multiplyScalar(1+h*.012)};this.maul(t,1.92,e.strumpf,[1,1],-.4,o=>Bt(o,"#D8AE90",{grund:!1,laenge:.028,schalen:4,dichte:74,dick:.13,haengen:0,wirr:1}));{let o=U(He(new qe(.13,36,28),h=>{h.y*=1.12,h.z*=1.1,h.y<0&&(h.x*=1.14);let g=wi(h.clone().multiplyScalar(14));h.multiplyScalar(1+g*.05)}),e.strumpf,.015,-0,.68);this.schale.add(o);let c=e.garn("#7E4B35");for(let h=0;h<7;h++){let g=-.3+h/6*(ge+.6)+ge;this.schale.add(this.haken(H(.015+Math.cos(g)*.135,-.01+Math.sin(g)*.145,.635),.05,g,c,.006))}[[-.44,.06,.53,.5],[-.47,-.02,.53,.1],[-.45,-.1,.53,-.35],[.45,.06,.52,-.5],[.48,-.02,.52,-.1],[.45,-.1,.52,.35],[-.07,.38,.55,.05],[.1,.4,.545,-.08],[0,.45,.52,0]].forEach(([h,g,u,p])=>this.schale.add(this.haken(H(h,g,u),.12,p,c,.0065)))}[[-1,.118,"#4A2E1E",0],[1,.1,"#2F5B4E",.5]].forEach(([o,c,h,g])=>{let u=new De;u.position.set(o*.215,.15,.565),u.rotation.set(-.08,o*.3,g);let p=new bi,f=new tn().absarc(0,0,c,0,lt);[0,1,2,3].forEach(b=>{let S=b*ge/2+.785,E=new bi;E.absarc(Math.cos(S)*c*.33,Math.sin(S)*c*.33,c*.12,0,lt,!0),f.holes.push(E)}),u.add(U(new Sn(f,{depth:.022,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:3,curveSegments:40}),new Oe({color:h,roughness:.5,clearcoat:.35,clearcoatRoughness:.42}))),u.add(U(new Xt(c*.84,c*.11,10,48),new Oe({color:h,roughness:.5,clearcoat:.35,clearcoatRoughness:.42}),0,0,.03));let x=e.garn("#D9D2C0");[.785,-.785].forEach(b=>{let S=this.haken(H(0,0,.04),c*.72,b,x,.009);u.add(S)}),this.schale.add(u);let d=[];for(let b=0;b<=26;b++){let S=b/26*lt*1.04,E=.2+.012*Math.sin(S*3+o)+.007*Math.sin(S*7);d.push(H(o*.225+Math.cos(S)*E,.12+Math.sin(S)*E*.95,.74+.012*Math.sin(S*2+o)))}this.schale.add(U(ht(d,.0125,90,7),e.draht)),this.schale.add(U(ht([H(o*.425,.14,.74),H(o*.56,.15,.5),H(o*.64,.13,.05),H(o*.63,.02,-.12)],.0125,24,7),e.draht));let m=U(new qe(.5,32,12,0,lt,0,.39).rotateX(ge/2).translate(o*.225,.12,.285),new Oe({color:"#fff",transparent:!0,opacity:.035,roughness:.04,clearcoat:1,clearcoatRoughness:.02}));m.castShadow=!1,this.schale.add(m);let v=new De;v.position.set(o*.215,.345,.575);let y=[];for(let b=0;b<14;b++)y.push(ht([H(-.13+Ne(-.02,.02),Ne(-.02,.01),0),H(0,.035+Ne(-.012,.012),.025),H(.12+Ne(-.02,.02),Ne(-.02,.01),-.01)],.0155,10,6));v.add(U(jn(y),e.garn("#A9A6A4"))),this.schale.add(v),this.brauen.push({g:v,sx:o,y0:v.position.y})}),this.schale.add(U(ht([H(-.035,.16,.74),H(0,.19,.76),H(.03,.16,.74)],.0125,12,7),e.draht));let n=[e.garn("#8F8D8E"),e.garn("#B4B1AF")],i=[[],[]];for(let o=0;o<74;o++){let c=bt(-1.75,1.75,o/73)+Ne(-.02,.02),h=H(Math.sin(c)*.57,.32+Math.cos(c)*.17-Math.abs(c)*.13,.46*Math.cos(c*.82)+.06),g=H(Math.sin(c)*.47,.55+.1*Math.cos(c)-Math.max(0,Math.abs(c)-1)*.3,.12),u=H(Math.sin(c)*.1,.66,-.24),p=h.clone().multiplyScalar(1.05),f=p.clone().lerp(g,.5).multiplyScalar(1.09);i[o%2].push(ht([h,f,g.multiplyScalar(1.05),u],Ne(.02,.027),20,6))}for(let o=0;o<66;o++){let c=bt(1.5,lt-1.5,o/65)+(ie(o)-.5)*.03,h=1.68+.1*ie(o+7),g=[h,1.2,.78,.42].map(u=>{let p=H(Math.sin(c)*Math.sin(u),Math.cos(u),Math.cos(c)*Math.sin(u)).multiplyScalar(.62);return t(p),p.multiplyScalar(1.045)});i[o%2].push(ht([...g,H(Math.sin(c)*.1,.68,-.22)],.025+.006*ie(o+3),24,6))}let r=[[],[]];for(let o=0;o<44;o++){let c=H(Ne(-1,1),Ne(-1,1),Ne(-1,1)).normalize(),h=H(c.y,-c.x,.01).normalize(),g=c.clone().cross(h),u=Ne(.225,.265),p=Ne(-.1,.1),f=[];for(let x=0;x<=22;x++){let d=x/22*lt*Ne(.9,1);f.push(h.clone().multiplyScalar(Math.cos(d)*u).add(g.clone().multiplyScalar(Math.sin(d)*u)).add(c.clone().multiplyScalar(p)).add(H(.01,.79,-.2)))}r[o%2].push(ht(f,Ne(.018,.024),44,6))}let a=new De,l=new De;l.position.y=.6,a.position.y=-.6,l.add(a),this.schale.add(l),this.lose.push({g:l,y0:.6,rz:0,hub:.4,kipp:.5}),[0,1].forEach(o=>{this.schale.add(U(jn(i[o]),n[o])),a.add(U(jn(r[o]),n[o]))}),a.add(U(new qe(.215,24,18),n[0],.01,.79,-.2));{let o=He(new qe(.585,48,28,0,lt,0,1.45),c=>{c.applyAxisAngle(H(1,0,0),-.5),c.y+=.03});this.schale.add(U(o,n[0]))}[[1.02,"#B23A2E"],[-.86,"#7F8C93"]].forEach(([o,c])=>{let h=new De;h.position.set(.01,.8,-.16),h.rotation.set(.12,o*.1,o),h.add(U(new Ye(.013,.013,1,10),new Oe({color:c,metalness:c[1]==="7"?.9:0,roughness:.35}))),h.add(U(new qe(.036,18,14),new Oe({color:c,roughness:.3}),0,.51,0)),a.add(h)}),this.rumpf(e.tuch,[[.7,-1.8],[.68,-1.1],[.63,-.5],[.58,-.05],[.48,.28],[.3,.5],[.22,.6]],o=>{let c=Math.atan2(o.z,o.x),h=Ze((.6-o.y)/1.4),g=1+(Math.sin(c*6+o.y*2+Math.sin(o.y*4))*.07+Math.sin(c*13+2)*.025+(rt(c*3+5,o.y*2)-.5)*.12)*h;o.x*=g,o.z*=g*.84});{let o=He(new Xt(.27,.1,16,160).rotateX(ge/2),h=>{let g=Math.atan2(h.z,h.x);h.y+=Math.sin(g*19)*.03+.47;let u=1+.06*Math.sin(g*19+1);h.x*=u,h.z*=u*.95});this.leib.add(U(o,e.wolle("#DDD5C2",9,1.2,9)));let c=new De;c.position.set(.05,.33,.5),c.rotation.z=-.5,c.add(U(ht([H(-.14,0,0),H(.13,-.01,.015),H(.17,.025,.01),H(.13,.05,0),H(-.12,.045,.01)],.009,40,6),e.blech)),c.add(U(new bn(.024,.05,6,12).rotateZ(ge/2),e.blech,-.13,.022,.006)),this.leib.add(c)}this.arm(e.tuch,(o,c)=>{o.add(U(He(new qe(.145,32,24),h=>{h.y*=1.12,h.z*=.7,h.multiplyScalar(1+wi(h.clone().multiplyScalar(11))*.05)}),e.strumpf)),[0,1,2].forEach(h=>o.add(this.haken(H((h-1)*.05,.06,.1),.09,ge/2+(h-1)*.15,e.garn("#7E4B35"),.006))),o.add(U(new bn(.045,.09,6,14).rotateZ(c*.7).translate(-c*.13,.04,.02),e.strumpf)),o.add(U(new Xt(.1,.03,10,24).rotateX(ge/2),e.tuch,0,-.13,0))})}koenig(e){let t=S=>{let E=wi(S.clone().multiplyScalar(2.9));S.y*=1.15,S.x*=.94+Ze(-S.y/.7)*.1+E*.05,S.z=S.z*.92+E*.03,S.y+=.03*Math.sin(S.x*3+1)},n="#C4766A",i={laenge:.04,dichte:78,schalen:11,dick:.56,haengen:0,spitze:1.1,wirr:.5};this.maul(t,1.86,new Ct({color:"#9A574D",roughness:1}),[1,1],-.4,S=>Bt(S,n,{...i,grund:!1}));{let S=new De;S.position.set(.02,.02,.57),S.rotation.set(ge/2-.1,0,.06);let E=Nn(256,256,(M,T)=>{let w=an(M*14,T*14);return rt(M*34,T*34)>.74?[96,62,36]:[178+w*40,134+w*34,84+w*26]}),_=new Oe({map:st(E),bumpMap:st(E,!1),bumpScale:2,roughness:.95});S.add(U(He(new qe(.135,40,24,0,lt,0,ge/2),M=>{M.y*=.72}),_,0,.17,0)),S.add(U(new Ye(.135,.11,.1,40),_,0,.12,0)),S.add(U(new Ye(.095,.115,.16,36),_,0,0,0)),this.schale.add(S)}[[-1,.185],[1,.15]].forEach(([S,E])=>{let _=new De;_.position.set(S*.23,.26,.5),_.rotation.set(-.12,S*.24,0),_.add(U(new Ye(E,E,.03,48).rotateX(ge/2),new Oe({color:"#EFECE4",roughness:.5})));let M=U(new Ye(E*.52,E*.52,.012,36).rotateX(ge/2),e.stift,0,0,.03);_.add(M);let T=U(He(new qe(E,44,20,0,lt,0,ge/2).rotateX(ge/2),I=>{I.z*=.5}),new Oe({color:"#fff",transparent:!0,opacity:.04,roughness:.05,clearcoat:1,clearcoatRoughness:.03}),0,0,.012);T.castShadow=!1,_.add(T),_.add(U(new Xt(E,.012,8,48),new Oe({color:"#D8D5CC",roughness:.3}))),this.schale.add(_),this.wackel.push({pu:M,r:E*.42});let w=this.auf([S*.235,.5,null]),C=new De,P=new De;C.position.copy(w.p).addScaledVector(w.n,.02),C.quaternion.copy(w.q),C.add(P),P.add(U(He(new Tn(.33,.07,.05,6,.022),I=>{I.z-=I.x*I.x*.9}),new Oe({color:S<0?"#3E78A6":"#C7C24B",roughness:.25,clearcoat:.5}))),this.borsten(P,170,()=>{let I=(Math.floor(It()*9)/8-.5)*.28,F=(Math.floor(It()*3)-1)*.018;return[H(I+Ne(-.008,.008),F,.02-I*I*.9),H(Ne(-.12,.12),Ne(-.12,.06),1),Ne(.1,.125)]},["#EEEBE0","#EEEBE0",S<0?"#8FB7D4":"#E4B7A0"],.0042),this.schale.add(C),this.brauen.push({g:P,sx:S,y0:P.position.y})});let r=["#A3743A","#B98A4B","#8A5D2C","#C49A5C"],a=new De,l=new De;a.position.set(0,.2,-.1),l.position.set(0,-.2,.1),l.add(a),this.unten.add(l),this.weh=l,this.borsten(a,1500,()=>{let S=Ne(-1.75,1.75),E=Ne(1.98,2.75),_=H(Math.sin(S)*Math.sin(E)*.62,Math.cos(E)*.62,Math.cos(S)*Math.sin(E)*.62),M=_.clone().normalize();return t(_),[_,H(M.x*.55+Ne(-.12,.12),-1+Ne(-.12,.1),M.z*.75+.12+Ne(-.12,.12)),Ne(.42,.66)*(1-Math.abs(S)*.16)]},r,.0075),this.borsten(this.schale,420,()=>{let S=It()<.5?-1:1,E=It();return[H(S*(.03+E*.17),-.1-E*.02,.625-E*.05),H(S*(1+Ne(-.1,.2)),-.42+Ne(-.16,.12)+E*.2,.3+Ne(-.1,.1)),Ne(.24,.4)]},r,.0075),this.schale.add(U(ht([H(-.1,-.09,.63),H(0,-.075,.66),H(.1,-.09,.63)],.03,12,8),e.draht));let o=new De;o.position.set(.05,.7,-.07),o.rotation.set(-.12,.2,-.13),o.scale.setScalar(.88),this.schale.add(o),this.krone=o,this.lose.push({g:o,y0:.7,rz:-.13,hub:.8,kipp:.3});let c=Wi(512,128),h=new Ct({map:st(c,!0,3,1),roughness:1,side:Pt}),g=He(new Ye(.46,.435,.38,160,6,!0),S=>{let E=Math.atan2(S.z,S.x),_=Math.abs((E/lt*8%1+1)%1-.5)*2;S.y>0&&(S.y=S.y/.19*(.03+_*.27+.03*ie(Math.floor(E/lt*8+9))));let M=1+.025*Math.sin(E*3)+.01*Math.sin(E*16);S.x*=M,S.z*=M});o.add(U(g,h));let u=U(g,h);u.scale.set(.975,.99,.975),o.add(u);let p=He(new Ye(.094,.118,.05,168,3,!0),S=>{let E=Math.atan2(S.z,S.x),_=(.025-S.y)/.05,M=1+.075*Math.cos(E*21)*_;S.x*=M,S.z*=M}),f=He(new qe(.3,36,8,0,lt,0,.32),S=>{S.y=(S.y-.285)*.8+.025}),x=["#B12A22","#D9B23C","#23517E","#E7E2D2","#2F6B45","#B12A22","#CFCac0".toUpperCase(),"#C96B22"];for(let S=0;S<8;S++){let E=S/8*lt+.02,_=zt(128,128,P=>{if(P.fillStyle=x[S],P.fillRect(0,0,128,128),P.fillStyle=S%3?"rgba(255,255,255,.85)":"rgba(20,20,20,.75)",P.translate(64,64),S%2){P.beginPath();for(let I=0;I<10;I++){let F=I%2?15:34;P.lineTo(Math.sin(I*.628)*F,-Math.cos(I*.628)*F)}P.fill()}else P.lineWidth=7,P.strokeStyle=P.fillStyle,P.beginPath(),P.arc(0,0,32,0,lt),P.stroke(),P.fillRect(-20,-7,40,14)}),M=f.attributes.uv,T=f.clone();for(let P=0;P<M.count;P++)T.attributes.uv.setXY(P,f.attributes.position.getX(P)/.19+.5,.5-f.attributes.position.getZ(P)/.19);let w=new Oe({color:x[S],metalness:.55,roughness:.3,clearcoat:.5,side:Pt}),C=new De;C.add(U(p,w)),C.add(U(T,new Oe({map:st(_),roughness:.3,clearcoat:.7,metalness:.2}))),C.position.set(Math.cos(E)*.475,.01+(ie(S)-.5)*.05,Math.sin(E)*.475),C.rotation.set(ge/2,0,-E+ge/2+0,"YXZ"),C.lookAt((o.localToWorld,H(0,0,0))),C.rotation.set(0,0,0),C.quaternion.setFromUnitVectors(H(0,1,0),H(Math.cos(E),.05,Math.sin(E)).normalize()),C.rotateY(ie(S+3)*6),o.add(C)}let d={laenge:.036,dichte:70,schalen:9,dick:.56,haengen:0,wirr:.5,spitze:1.12},m="#2C5470";{let S=new Si(new In([[.74,-1.8],[.7,-1.1],[.64,-.5],[.6,0],[.5,.3],[.32,.5],[.26,.58]].map(E=>new he(...E))).getPoints(60),110);He(S,E=>{let _=Math.atan2(E.z,E.x),M=Ze((.6-E.y)/1.4),T=1+(Math.sin(_*5+E.y*2)*.06+(rt(_*3,E.y*2)-.5)*.1)*M;E.x*=T,E.z*=T*.86}),this.leib.add(Bt(bd(S,61,111),m,d))}let v={laenge:.085,dichte:24,schalen:11,dick:.75,haengen:.15,wirr:.9,spitze:1.06},y="#DAD5C8",b=He(new Xt(.37,.12,20,90).rotateX(ge/2),S=>{let E=Math.atan2(S.z,S.x);S.y=S.y*.85+.38+(rt(E*4+9)-.5)*.06;let _=1+(rt(E*5)-.5)*.12;S.x*=_,S.z*=_*.95});this.leib.add(Bt(b,y,v)),[-.09,.1].forEach((S,E)=>this.leib.add(Bt(new bn(.075,1.5,6,20).translate(S,-.5,.53),y,{...v,laenge:.06,schalen:9})));for(let S=0;S<9;S++){let E=bt(.35,ge-.35,S/8);this.leib.add(U(new qe(.03,12,10).scale(.7,1.5,.8),e.stift,Math.cos(E)*.5,.38+S%2*.07-.03,Math.sin(E)*.49))}this.arm(new Ct({color:m,roughness:1,bumpMap:st(e.gewebe,!1,8,5),bumpScale:5}),(S,E)=>{S.add(Bt(He(new qe(.145,28,22),_=>{_.y*=1.12,_.z*=.7}),n,{...i,schalen:5,laenge:.025})),S.add(Bt(new bn(.045,.09,6,14).rotateZ(E*.7).translate(-E*.13,.04,.02),n,{...i,schalen:5,laenge:.02})),S.add(Bt(new Xt(.105,.045,12,28).rotateX(ge/2).translate(0,-.13,0),y,{...v,laenge:.04,schalen:7}))})}david(e){let t=u=>{let p=wi(u.clone().multiplyScalar(2.7)),f=Ze(-u.y/.62),x=Ze(u.z/.62),d=Math.hypot(Math.abs(u.x)-.34,u.y+.1);u.x*=1+f*.15+p*.025,u.y=u.y*1.1+p*.016,u.z=u.z*.95+x*.07*Math.exp(-d*d*20)+p*.018},n="#E2B49E",i=new Oe({color:n,roughness:.92,bumpMap:st(e.gewebe,!1,7,7),bumpScale:.5,sheen:.5,sheenColor:new We("#F4D2C0"),side:Pt}),r=["#3A2D22","#4F3E2D","#66523B","#8C7752"].map(u=>new Oe({color:u,roughness:.72,sheen:.7,sheenRoughness:.4,sheenColor:new We(u).multiplyScalar(1.7)})),a="#5E4A36";this.maul(t,1.93,i,[1,1],-.4,u=>Bt(u,"#ECC2AC",{grund:!1,laenge:.02,schalen:4,dichte:88,dick:.15,haengen:0,wirr:1})),this.schale.add(U(He(new qe(.125,36,28),u=>{u.y*=1.18,u.y<.02&&(u.x*=1.22),u.z*=.95}),i,0,0,.65)),[-1,1].forEach(u=>{let p=new De;p.position.set(u*.215,.165,.6),p.rotation.set(-.06,u*.22,0),p.add(U(He(new qe(.115,36,20),d=>{d.z*=.42,d.x*=1.1}),e.filz("#EFE9DD")));let f=.062;p.add(U(new Ye(f,f,.016,36).rotateX(ge/2),new Oe({color:"#6F8CA0",roughness:.35,clearcoat:.6}),0,-.006,.05)),p.add(U(new Ye(f*.5,f*.5,.012,28).rotateX(ge/2),e.stift,0,-.006,.06)),p.add(U(new qe(.012,10,8),new Bn({color:"#FFFFFF"}),-.02,.018,.067));let x=U(He(new qe(.123,36,18,0,lt,0,1.12),d=>{d.z*=.5,d.x*=1.1}),i);x.rotation.x=.18,p.add(x),this.schale.add(p)});{let u=d=>{let m=d.attributes.position,v=new Float32Array(m.count*3),y=new We("#39474D"),b=new We("#7E6330");for(let S=0;S<m.count;S++){let E=y.clone().lerp(b,Ze((.2-m.getY(S))/.42));v.set([E.r,E.g,E.b],S*3)}return d.setAttribute("color",new un(v,3)),d},p=new Oe({color:"#fff",vertexColors:!0,roughness:.16,clearcoat:1,clearcoatRoughness:.08,transparent:!0,opacity:.93}),f=(d,m)=>{let v=[[-.205-m,.165+m],[0,.185+m],[.225+m,.165+m],[.25+m,.06],[.225+m,-.1],[.12,-.205-m],[-.02,-.21-m],[-.13-m*.7,-.14-m*.5],[-.185-m,0]].map(([y,b])=>new he(y*d,b));return d<0?v.reverse():v},x=this.brille=new De;x.position.set(0,.135,.755),this.schale.add(x),[-1,1].forEach(d=>{let m=new tn(new In([...f(d,.034),f(d,.034)[0]]).getPoints(70)),v=new bi(new In([...f(d,0),f(d,0)[0]]).getPoints(70).reverse());m.holes.push(v);let y=new De;y.position.set(d*.245,0,0),y.rotation.y=d*.13,x.add(y),y.add(U(u(new Sn(m,{depth:.035,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:2,curveSegments:8})),p));let b=U(new zr(new tn(new In([...f(d,0),f(d,0)[0]]).getPoints(50))),new Oe({color:"#CBD6E6",transparent:!0,opacity:.07,roughness:.03,clearcoat:1,side:Pt}),0,0,.02);b.castShadow=!1,y.add(b),x.add(U(u(ht([H(d*.51,.13,-.03),H(d*.62,.14,-.2),H(d*.67,.13,-.62),H(d*.63,.02,-.86)],.022,26,8)),p))}),x.add(U(u(new Tn(.2,.05,.04,3,.016)),p,0,.158,.018)),x.add(U(u(ht([H(-.085,.02,.02),H(0,.075,.035),H(.085,.02,.02)],.017,14,8)),p)),x.traverse(d=>{d.castShadow=!1})}[-1,1].forEach(u=>{let p=new De;p.position.set(u*.235,.395,.585),p.rotation.y=u*.25;let f=[];for(let x=0;x<18;x++)f.push(ht([H(-u*.15+Ne(-.02,.02),Ne(-.03,0),0),H(0,.025+Ne(-.018,.018),.03),H(u*.16+Ne(-.02,.02),Ne(-.03,0),-.02)],.013,10,5));p.add(U(jn(f),r[0])),this.schale.add(p),this.brauen.push({g:p,sx:u,y0:p.position.y})});{let u=(f,x,d,m,v=1.012)=>He(new qe(.62*v,70,22,f,x,d,m),t),p={laenge:.085,dichte:62,schalen:14,dick:.82,haengen:.3,wirr:.8,spitze:1.3,grund:!1};this.unten.add(U(u(-.3,ge+.6,2.3,.62,1.006),e.filz("#4A3A2B"))),this.unten.add(Bt(u(-.36,ge+.72,2.22,.7),a,p)),[[-.5,.82],[ge-.32,.82]].forEach(([f,x])=>{this.unten.add(U(u(f,x,1.96,.42,1.005),e.filz("#55432F"))),this.unten.add(Bt(u(f,x,1.95,.44),a,{...p,laenge:.06}))}),[[-.45,.5],[ge-.05,.5]].forEach(([f,x])=>this.schale.add(Bt(u(f,x,1.55,.38),a,{...p,laenge:.055}))),this.schale.add(Bt(u(ge/2-.5,1,1.69,.15),"#8A6648",{...p,laenge:.03,dick:.26,dichte:70}))}let l=(u,p,f,x,d)=>{let m=new Fi(u),v=60,y=It()*lt,b=S=>{let E=[];for(let _=0;_<=v;_++){let M=_/v,T=m.getPoint(M),w=m.getTangent(M),C=H(w.z,.2,-w.x).normalize(),P=w.clone().cross(C).normalize(),I=bt(p,f,Math.min(1,M*1.5)),F=y+S+M*x*lt,V=1+S*.16;E.push(T.addScaledVector(C,Math.cos(F)*I*V).addScaledVector(P,Math.sin(F)*I*V))}return ht(E,d,72,4)};return jn([b(0),b(.42),b(-.38)])};[-1,1].forEach(u=>{let p=[[],[],[],[]];for(let x=0;x<82;x++){let d=(x+It())/82,m=bt(.4,-.6,d),v=Ze((m+.05)/.45),y=It(),b=u*.02+Ne(-.03,.05),S=.69-Math.abs(m+.08)**2*.55+y*.1-v*.05,E=.6+y*.24+(1-v)*.08,_=Ne(.55,1.02)-v*.16,M=H(b,S,m),T=H(u*(.3+y*.1),S+.06+y*.06,m+Ne(-.05,.05)+v*.03),w=H(u*E,.34+y*.14,m*.92+Ne(-.08,.08)-v*.1),C=H(u*(E+.06+Ne(-.05,.1)),0+Ne(-.08,.08),m*.85+Ne(-.1,.1)-v*.14),P=H(u*(E-.02+Ne(-.1,.14)),.5-_,m*.8+Ne(-.1,.12)-v*.16);p[y>.72?3:x%3].push(l([M,T,w,C,P],.012,Ne(.05,.105),Ne(2.6,4.8),Ne(.009,.013)))}let f=new De;f.position.set(0,.62,0),p.forEach((x,d)=>{if(!x.length)return;let m=U(jn(x),r[d]);m.position.y=-.62,f.add(m)}),this.schale.add(f),this.matten.push({m:f,sx:u})});{let u=[[],[],[],[]];for(let f=0;f<56;f++){let x=bt(-2,2,It()),d=Math.sin(x)*.6,m=-Math.cos(x)*.52-.04;u[f%4].push(l([H(d*.3,.7,-.12),H(d*.8,.56,m*.8),H(d*1.12,.2,m*1.12),H(d*1.12+Ne(-.06,.06),-.12,m*1.15),H(d*1.02+Ne(-.08,.08),-.42+Ne(-.12,.1),m*1.08)],.016,Ne(.05,.1),Ne(2.6,4.6),Ne(.01,.014)))}u.forEach((f,x)=>this.schale.add(U(jn(f),r[x]))),this.schale.add(U(He(new qe(.64,48,28,0,lt,0,1.5),f=>{f.applyAxisAngle(H(1,0,0),-.98),f.y=f.y*1.06+.05,f.z-=.035}),r[0]));let p=[];for(let f=0;f<26;f++){let x=Ne(-1.4,1.4),d=Ne(.18,.34);p.push(ht([H(Math.sin(x)*.4,.66,Ne(-.2,.2)),H(Math.sin(x)*.62,.8+Ne(-.05,.05),Ne(-.2,.2)),H(Math.sin(x)*(.68+d*.6),.76+d*Ne(-.2,.8),Ne(-.25,.25))],.0065,14,5))}this.schale.add(U(jn(p),r[3]))}let o=[[.84,-2.4],[.84,-1.1],[.8,-.5],[.75,-.05],[.62,.26],[.38,.46],[.27,.56]],c=new Oe({color:"#17181B",roughness:.96,bumpMap:st(e.gewebe,!1,16,12),bumpScale:1,sheen:.35,sheenColor:new We("#55585E"),side:Pt}),h=u=>{for(let p=1;p<o.length;p++)if(u<=o[p][1])return bt(o[p-1][0],o[p][0],(u-o[p-1][1])/(o[p][1]-o[p-1][1]));return .27};this.rumpf(c,o,u=>{let p=Math.atan2(u.z,u.x),f=Ze((.4-u.y)/1.4),x=1+(Math.sin(p*5+u.y*3)*.03+(rt(p*3,u.y*2)-.5)*.09)*f;u.x*=x,u.z*=x*.82});{let u=U(new Ye(.24,.29,.2,40),i,0,.43,-.02);this.leib.add(u);let p=(v,y)=>Math.sqrt(Math.max(.01,h(y)**2-v*v))*.82+.02,f=new kt(1,1,24,24);He(f,v=>{let y=.5-v.y,b=.54-y*.46,S=v.x*.52*(1-y);v.set(S,b,p(S,b))}),this.leib.add(U(f,i));let x=[];for(let v=0;v<=24;v++){let y=Math.abs(v/12-1),b=.54-(1-y)*.47,S=(v<12?-1:1)*.27*y;x.push(H(S,b,p(S,b)+.008))}this.leib.add(U(ht(x,.021,70,8),c));let d=zt(512,340,(v,y,b)=>{v.fillStyle="#A8281C",v.fillRect(0,0,y,b),v.fillStyle="#F4EEDF",v.fillRect(18,116,y-36,b-138),v.textAlign="center",v.textBaseline="middle",v.fillStyle="#F4EEDF",v.font=`400 76px ${Gt}`,v.fillText("Hallo, ich bin",y/2,62,y-40),v.fillStyle="#14110F",v.font=`400 170px ${Gt}`,v.fillText("David",y/2,222,y-60)}),m=new kt(.44,.29,14,10);He(m,v=>{let y=v.x-.33,b=v.y-.13;v.set(y,b,p(y,b)+.018)}),this.leib.add(U(m,new Oe({map:st(d),roughness:.6})))}let g=new Oe({map:st(zt(256,16,(u,p,f)=>{u.fillStyle=n,u.fillRect(0,0,p,f),u.fillStyle="#17181B",u.fillRect(0,0,p*.5,f),u.fillStyle="#08090A",u.fillRect(p*.48,0,p*.03,f)})),roughness:.95,bumpMap:st(e.gewebe,!1,6,3),bumpScale:.6});this.arm(g,(u,p)=>{u.add(U(He(new qe(.15,32,24),f=>{f.y*=1.12,f.z*=.74}),i)),u.add(U(new bn(.047,.1,6,14).rotateZ(p*.7).translate(-p*.13,.05,.03),i))});{let u=this.mik=new De,p=zt(256,128,(d,m,v)=>{d.fillStyle="#000",d.fillRect(0,0,m,v),d.strokeStyle="#fff",d.lineWidth=2.6;for(let y=-v;y<m+v;y+=11)d.beginPath(),d.moveTo(y,0),d.lineTo(y+v,v),d.stroke(),d.beginPath(),d.moveTo(y,0),d.lineTo(y-v,v),d.stroke()}),f=new Oe({color:"#C9C8C2",metalness:1,roughness:.3,alphaMap:st(p,!1),alphaTest:.4,side:Pt}),x=new Oe({color:"#121315",roughness:.45,clearcoat:.3});u.add(U(new Ye(.056,.043,.5,28),x,0,.02,0)),[-.16,-.06,.05,.15].forEach(d=>u.add(U(new Xt(.05+d*.012,.0035,6,32).rotateX(ge/2).rotateZ(.12),e.stift,0,d,0))),u.add(U(new Ye(.092,.06,.07,32),e.blech,0,.3,0)),u.add(U(new qe(.118,28,20),new Ct({color:"#1B1A19",roughness:1}),0,.4,0)),u.add(U(new qe(.137,40,28),f,0,.4,0)),u.add(U(new Xt(.138,.012,8,48).rotateX(ge/2),e.blech,0,.4,0)),u.add(U(ht([H(0,-.22,0),H(.02,-.4,.02),H(.12,-.8,.05),H(.05,-1.5,0),H(.15,-3,0)],.018,40,7),x)),u.position.set(0,.13,.1),this.arme[1].hand.add(u)}}borsten(e,t,n,i,r){let a=new Ye(r*.55,r,1,5,4).translate(0,.5,0);He(a,u=>{u.x+=u.y*u.y*.06});let l=new vi(a,new Oe({roughness:.55,sheen:.3}),t),o=new yn,c=new mt,h=i.map(u=>new We(u)),g=new yn;for(let u=0;u<t;u++){let[p,f,x]=n();o.setFromUnitVectors(H(0,1,0),f.normalize()),g.setFromAxisAngle(H(0,1,0),It()*lt),o.multiply(g),c.compose(p,o,H(1,x,1)),l.setMatrixAt(u,c),l.setColorAt(u,h[u%h.length].clone().multiplyScalar(Ne(.75,1.15)))}l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,e.add(l)}z(e){for(let t in e)this.p[t].z=e[t];return this}stoss(e){for(let t in e)this.p[t].v+=e[t];return this}schritt(e){let t=this.p;t.haar.v+=(-t.roll.v*.9-t.dreh.v*.35)*e*9,t.px.v+=(-t.dreh.v*5-t.roll.v*5-t.neig.v*6)*e*9,t.py.v+=(-t.y.v*3.4+t.nick.v*4)*e*9;for(let i in t)t[i].schritt(e);t.lose.v-=(t.y.v-this.vy)*.34,this.vy=t.y.v;let n=t.rx.v+t.x.v+t.neig.v*.6-t.kh.v*.16;t.kw.v+=(n-this.vh)*1.1,this.vh=n}stelle(e){let t=this.p,n=this.x0*3.1,i=(l,o)=>(rt(e*l+o+n,4)-.5)*2;this.wurzel.position.set(this.x0+t.x.x+i(.7,3)*.012,t.y.x+i(.9,8)*.018,t.z.x);let r=Ze(t.y.v*.012+t.quetsch.x,-.1,.13);this.leib.scale.set(1-r*.4,1+r,1-r*.4),this.leib.rotation.set(t.beug.x-t.neig.v*.003,0,t.neig.x+i(.5,1)*.02),this.kopf.rotation.set(t.nick.x+i(.8,5)*.035,t.dreh.x+i(.6,6)*.05,t.roll.x-t.neig.v*.022+i(.55,9)*.03);let a=Math.max(0,t.maul.x);this.kiefer.rotation.x=a*.52,this.backen(a*.52),this.schale.rotation.x=-a*.2,this.brauen.forEach(l=>{l.g.rotation.z=l.sx*t.braue.x+(l.sx>0?.06:-.02);let o=t.braueH.x*.07-Math.max(0,-t.braue.x)*.04;l.um?l.um.rotation.x=-o*3.2:l.g.position.y=l.y0+o}),this.weh&&(this.weh.rotation.z=t.haar.x*.32,this.weh.rotation.x=Ze(t.lose.x*.7,-.12,.3)),this.lose.forEach(l=>{let o=Ze(t.lose.x,-.3,.5);l.g.position.y=l.y0+Math.max(0,o)*l.hub,l.g.rotation.z=l.rz+t.haar.x*l.kipp+Math.max(0,o)*l.kipp}),this.kelle.position.y=.04+t.kh.x,this.kelle.rotation.z=this.kelleR+t.kw.x*.5,this.matten.forEach(l=>{l.m.rotation.z=t.haar.x*.5+Math.abs(t.haar.x)*l.sx*.15}),this.wackel.forEach((l,o)=>{let c=t.px.x*(.9+o*.25),h=t.py.x,g=Math.hypot(c,h);g>1&&(c/=g,h/=g),l.pu.position.x=c*l.r,l.pu.position.y=h*l.r}),this.arme.forEach((l,o)=>{let c=o?[t.rx,t.ry,t.rz]:[t.lx,t.ly,t.lz],h=H(c[0].x+i(.8,11+o)*.012,c[1].x+i(.9,14+o)*.015,c[2].x),g=H(l.sx*.38,.24,.1),u=g.clone().lerp(h,.5).add(H(l.sx*.15,-.17,.05));l.arm.geometry.dispose();let p=new ss(new ts(g,u,h),26,.15,22);l.arm.geometry=He(p,(x,d)=>{let m=Math.floor(d/23),v=d%23,y=(ie(v*3.3%22+m*.7)-.5)*.012+Math.sin(m*.9+v*.57)*.012;x.x+=y,x.y+=y*.6}),l.hand.position.copy(h);let f=h.clone().sub(u);l.hand.rotation.set(Ze(f.z*.9,-.6,.9)+c[2].v*.02,0,-Math.atan2(f.x,Math.max(.12,f.y+.25))*.55-c[0].v*.03),l.st.rotation.set(-l.hand.rotation.x,0,-l.hand.rotation.z)})}};function bd(s,e,t){let n=s.attributes.normal;for(let i=0;i<e;i++){let r=i,a=(t-1)*e+i,l=H(n.getX(r)+n.getX(a),n.getY(r)+n.getY(a),n.getZ(r)+n.getZ(a)).normalize();n.setXYZ(r,l.x,l.y,l.z),n.setXYZ(a,l.x,l.y,l.z)}return s}function tx(s){let e=new De,t={laenge:.02,dichte:210,schalen:14,dick:.5,haengen:.5,wirr:.35,spitze:1.25},n="#7A4826",i="#B07A44",r=(y,b,S,E=e)=>{let _=new De;return _.position.set(y,b,S),E.add(_),_},a=(y,b,S)=>{let E=Ze(.5+.5*(y-b)/S);return bt(b,y,E)+S*E*(1-E)},l=r(0,.36,0);{let S=new Ye(1,1,1,120,170,!0),E=[];He(S,M=>{let T=(M.y+.5)*1.36-.66,w=M.x,C=-M.z,P=T-.02,I=.32,F=.05,V=Math.sqrt(Ze(1-(P/.681)**2)),Z=(.15+.025*Ze(-T*2))*Math.min(1,V*1.5),$=1;if(Math.abs(P)<I){let oe=Math.sqrt(I*I-P*P),ee=(w/oe)**2+(C/.22)**2,ce=w*F/(oe*oe),ye=(F/oe)**2-1,Re=ce*ce-ee*ye;if(Re>0){let Je=(ce+Math.sqrt(Re))/ee;if(Je>0){let te=w*Je-F,be=Math.hypot(P,te),ze=Math.atan2(P,te),Xe=(L,z,k)=>{let O=Ze((P*L+te*z)/k)*k;return Math.exp(-((Math.hypot(P-L*O,te-z*O)/.017)**4))},_e=Math.max(Math.exp(-(((be-.255)/.014)**4)),Xe(0,1,.17),Xe(.8,-.6,.12),be>.185&&be<.235&&Math.abs(Math.sin(ze*6))<.28?.8:0)*Ze(Math.abs(C)*3-.4);$=bt(be<.25?bt(1,3.1,ds(Ze(Math.abs(C)*1.8))):1,.16,_e),Je+=.02*_e,Z=a(Z,Je,.03)}}}for(let oe of[-.17,.17])Z+=.12*Math.sqrt(Ze(1-((P-oe)/.095)**2))*ds((w-.8)/.14);Z+=.07*Math.sqrt(Ze(1-(P/.028)**2))*ds((w-.85)/.12);for(let oe of[-.2,.2])Z+=.06*Math.exp(-(((P-oe)/.03)**2))*ds((-w-.7)/.25);E.push($,$,$),M.set(T,w*Z,C*Z)}),S.setAttribute("color",new je(E,3));let _=Bt(Sd(S,121),n,t);_.traverse(M=>{M.isMesh&&(M.material.vertexColors=!0)}),l.add(_)}let o=r(-.52,.42,0);o.add(Bt(new bn(.115,.2,8,24).rotateZ(.75).translate(-.03,.07,0),n,t)),o.add(U(new Xt(.128,.02,10,36).rotateY(ge/2).rotateZ(-.8),s.garn("#A33327"),-.045,.085,0)),o.add(U(new Ye(.034,.034,.008,20).rotateX(ge/2),s.messing,-.13,-.02,.06));let c=r(-.13,.2,0,o);c.add(Bt(He(new qe(.15,56,40),y=>{let b=Ze(-y.x/.15),S=1-b*.46;y.x-=b*b*.2,y.z*=S*.95,y.y=y.y*S-b*.03}),n,t)),c.add(Bt(He(new qe(.088,32,24),y=>{y.x*=1.75,y.y*=.62}).translate(-.23,-.062,0),i,{...t,laenge:.014})),c.add(U(He(new qe(.042,24,18),y=>{y.y*=.85}),new Oe({color:"#15110F",roughness:.3,clearcoat:.6}),-.365,-.012,0));let h=[];[-1,1].forEach(y=>{c.add(U(new qe(.027,20,16),new Oe({color:"#0E0B0A",roughness:.12,clearcoat:1}),-.128,.058,y*.082)),c.add(Bt(new qe(.022,14,10).translate(-.112,.105,y*.062),i,{...t,laenge:.013}));let b=r(.03,.08,y*.118,c);b.add(Bt(He(new qe(.1,32,24),S=>{S.y*=1.55,S.z*=.28,S.x*=.8+.35*Ze(-S.y*5)}).translate(0,-.125,y*.012),"#54301A",t)),h.push({o:b,d:y})});let g=[[-.4,.085],[-.34,-.085],[.4,.085],[.47,-.085]].map(([y,b])=>{let S=r(y,.27,b);return S.add(Bt(new bn(.05,.13,6,20).translate(0,-.11,0),n,t)),S.add(Bt(new qe(.058,24,18).scale(1.3,.75,1).translate(-.02,-.225,0),i,{...t,laenge:.013})),S}),u=r(.62,.42,0);u.add(Bt(He(new bn(.05,.34,8,20).rotateZ(ge/2).translate(.17,0,0),y=>{let b=1-Ze(y.x/.4)*.6;y.y=y.y*b+y.x*y.x*.35,y.z*=b}),n,t)),e.traverse(y=>{if(y.isMesh){y.userData.draussen=!0;let b=y.material=y.material.isMeshPhysicalMaterial?y.material.clone():y.material;b.userData={r:{draussen:.62,durch:b.color.clone().multiplyScalar(.5)}}}});let p=(y,b,S=0)=>new gt(S,y,b),f={weg:p(30,11,1.75),dreh:p(70,11),nick:p(80,10),hals:p(60,10),hub:p(260,11),zit:p(420,34),ohr:p(75,5),schw:p(60,7,.7),duck:p(150,11)},x=0,d=1.75,m=[[.05,()=>{f.weg.z=0}],[1.02,()=>{f.dreh.z=.9,f.hals.z=.2}],[1.22,()=>{f.zit.z=1,f.hub.v=1.5,f.dreh.z=1.15,f.ohr.v=14,f.schw.z=1.45,f.duck.v=-1.2}],[1.92,()=>{f.zit.z=0,f.schw.z=.3,f.ohr.v=-5}],[2.1,()=>{f.dreh.z=2.15,f.hals.z=.6,f.nick.z=.3}],[2.62,()=>{f.zit.z=1,f.hub.v=1.7,f.dreh.z=1.1,f.hals.z=.2,f.nick.z=-.05,f.ohr.v=14,f.schw.z=1.45}],[3.3,()=>{f.zit.z=0,f.schw.z=.5}],[4.1,()=>{f.zit.z=.8,f.hub.v=1.1,f.ohr.v=9}],[4.6,()=>{f.zit.z=0,f.dreh.z=.5}]],v={g:e,weg:1.75,hub:0,stelle(y,b){for(;m.length&&m[0][0]<=y;)m.shift()[1]();f.ohr.v+=f.zit.x*Math.sin(y*58)*60*b,f.hub.v+=f.zit.x*Math.sin(y*53)*14*b;for(let C in f)f[C].schritt(b);let S=Math.abs(f.weg.v),E=Ze(S/.8),_=f.zit.x;x+=S*b/.13,v.weg=f.weg.x,v.hub=Math.max(0,f.hub.x)+Math.abs(Math.sin(x))*.025*E+_*.012*Math.abs(Math.sin(y*61));let M=Math.sin(y*57),T=Math.sin(y*41+1),w=Math.sin(y*73+2);g.forEach((C,P)=>{C.rotation.z=Math.sin(x+(P%3?ge:0))*.65*E+_*.22*Math.sin(y*50+P*2),C.rotation.x=(P%2?-1:1)*-.16*_}),l.position.set(_*.02*T,.36+_*.022*M+f.duck.x*.03,0),l.rotation.z=_*.06*w+Math.sin(x*2)*.015*E,l.scale.set(1-_*.03*M,1+_*.075*M,1+_*.05*T),c.rotation.set(f.hub.x*.5,f.dreh.x,f.nick.x+_*.09*w-.05*E+Math.sin(x*2)*.03*E),o.rotation.y=f.hals.x,o.rotation.z=_*.06*T-f.hub.x*.8,h.forEach(({o:C,d:P})=>{C.rotation.x=-P*Math.max(-.12,.1+f.ohr.x*.75+_*.55),C.rotation.z=f.ohr.x*.25+_*.25*T-f.weg.v*.12}),u.rotation.z=f.schw.x+_*.25*M,u.rotation.y=.35*Math.sin(y*12)*(1-_)+_*.25*T}};return v}function nx(s,e,t,n){let i=[],a=(x,d,m)=>{for(let v=0;v<=5;v++){let y=m+v/5*ge/2;i.push([x+Math.cos(y)*.028,d+Math.sin(y)*.028])}};a(t/2-.028,-e/2+.028,-ge/2),a(t/2-.028,e/2-.028,0),a(-t/2+.028,e/2-.028,ge/2),a(-t/2+.028,-e/2+.028,ge),i.push(i[0]);let l=420,o=i.length,c=[],h=[],g=[],u=0,p=i.map((x,d)=>(d&&(u+=Math.hypot(x[0]-i[d-1][0],x[1]-i[d-1][1])),u));for(let x=0;x<=l;x++){let d=(x/l-.5)*s,m=Math.max(0,rt(d*5.3+n*9,2)-.66)*.16+Math.max(0,rt(d*17+n*5,7)-.74)*.09,v=(rt(d*1.4,n*3)-.5)*.018;for(let y=0;y<o;y++){let[b,S]=i[y],E=Ze((b-t/2+.06)/.06),_=Ze((S-e/2+.06)/.06);if(S-=m*E*_,b-=m*.8*E*_,S+=v*_+.012*Math.sin(d*1.3+n*4),c.push(d,S,b),h.push(x/l,p[y]/u*1.6),x<l&&y<o-1){let M=x*o+y;g.push(M,M+o,M+1,M+o,M+o+1,M+1)}}}let f=new Rt;return f.setAttribute("position",new je(c,3)),f.setAttribute("uv",new je(h,2)),f.setIndex(g),f.computeVertexNormals(),f}function ix(s,e){let t=(o,c={})=>new Oe({color:o,roughness:.7,...c}),n=(o,c,h,g=s)=>{let u=new De;return u.position.set(o,c,h),g.add(u),u},i=[],r={leer:1e9,jubel:new gt(0,6,5),schreck:-99},a=(o,c,h,g=.03)=>new Tn(o,c,h,4,g),l=(o,c)=>new bn(o,c,6,16);{let o=n(4.25,3.5,-4.5),c=2.7,h=1.45,g=zt(1024,550,(M,T,w)=>{let C=M.createLinearGradient(0,0,0,w);C.addColorStop(0,"#DDE6EA"),C.addColorStop(1,"#C9CFCB"),M.fillStyle=C,M.fillRect(0,0,T,w),M.filter="blur(9px)",[[-20,330,"#B9A48C"],[300,270,"#A8AFA9"],[560,300,"#C2AE93"],[850,230,"#9FA4A6"]].forEach(([P,I,F],V)=>{M.fillStyle=F,M.fillRect(P,40+ie(V)*40,I,w),M.fillStyle="rgba(60,66,72,.55)";for(let Z=0;Z<3;Z++)for(let $=0;$<2;$++)M.fillRect(P+32+Z*I*.3,110+$*130,I*.15,74)}),M.fillStyle="#5F7355";for(let P=0;P<40;P++)M.beginPath(),M.arc(P*27,392+ie(P)*18,34+ie(P+3)*16,0,lt),M.fill();M.fillStyle="#77865F";for(let P=0;P<60;P++)M.beginPath(),M.arc(ie(P)*T,372+ie(P+9)*40,10,0,lt),M.fill();M.filter="blur(4px)",M.fillStyle="#A29D92",M.fillRect(-20,428,T+40,26),M.filter="blur(1.6px)";for(let P=0;P<8;P++){let I=128+ie(P)*22;M.fillStyle=`rgb(${I},${I-5},${I-13})`,M.fillRect(P*142-30,452,139,100)}M.filter="none";for(let P=0;P<2600;P++)M.fillStyle=`rgba(${P%2?"255,255,255":"40,36,30"},${ie(P)*.12})`,M.fillRect(ie(P*1.7)*T,452+ie(P*2.3)*98,2,2)}),u=st(g),p=new En({uniforms:{m:{value:u},k:r.fensterLicht={value:1.5}},vertexShader:"varying vec2 u; void main(){u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u; uniform sampler2D m; uniform float k; void main(){ gl_FragColor=vec4(texture2D(m,u).rgb*k,1.); }"});o.add(new $t(new kt(c,h),p));let f=e.hz("#D0CAB8","#9C9582",1,.3),x=(M,T,w,C)=>o.add(U(a(M,T,.2,.025),f,w,C,.16));x(c+.22,.15,0,h/2),x(c+.3,.17,0,-h/2),x(.15,h,-c/2,0),x(.15,h,c/2,0),x(.08,h,0,0),[-1,-.52,1].forEach(M=>o.add(U(new Ye(.026,.026,h,14),e.rost,M,0,.13))),[1].forEach(M=>{let T=U(new Ye(.026,.026,.1+.04*M,14),e.rost,.52,M*(h/2-.09),.13);T.rotation.z=.05*M,o.add(T)});let d=-h/2+.13,m=M=>{let T=new Ct({color:M,roughness:1});return T.userData.r={draussen:.8},T},v=[],y=(M,T,w)=>{let C=n(0,0,.05,o),P=[0,1].map(I=>{let F=n(0,1.35,I*-.02,C),V=U(w?l(.06,.5).translate(0,-.32,0):new Ye(.15,.1,.68,18).translate(0,-.3,0),m(w?"#C99478":M)),Z=n(0,-.64,0,F);F.add(V),Z.add(U(w?l(.052,.44).translate(0,-.29,0):jn([new qe(.1,16,12),new Ye(.1,.115,.56,18).translate(0,-.29,0)]),m(w?"#C99478":M)));let $=U(l(.062,.15).rotateZ(ge/2).translate(.07,-.64,0),m(T));return Z.add($),{h:F,kn:Z}});return w&&C.add(U(new ks(.42,.9,24,1,!0).translate(0,1.25,0),m(w))),{g:C,hb:P,schritt:1.05,gang(I,F){P.forEach((V,Z)=>{let $=I+Z*ge;V.h.rotation.z=Math.sin($)*.48*F,V.kn.rotation.z=-Math.max(0,Math.cos($))*.8*F}),C.position.y=d+.03+Math.abs(Math.cos(I))*.035,C.scale.x=F,P.forEach(V=>{V.h.rotation.z*=F,V.kn.rotation.z*=F})}}},b=()=>{let M=n(0,0,.07,o),T=m("#6E4022"),w=m("#3A2316");M.add(U(l(.105,.56).rotateZ(ge/2).translate(0,.24,0),T)),M.add(U(l(.08,.1).rotateZ(-.7).translate(.38,.36,0),T)),M.add(U(l(.065,.15).rotateZ(ge/2-.12).translate(.53,.42,0),T)),M.add(U(new qe(.03,10,8).translate(.67,.43,0),w)),M.add(U(new qe(.075,14,10).scale(.7,1.45,.5).translate(.42,.36,.07),w));let C=n(-.36,.3,0,M);C.add(U(l(.022,.24).translate(0,.14,0),T));let P=[-.26,-.2,.22,.28].map((I,F)=>{let V=n(I,.18,F%2?.04:-.04,M);return V.add(U(l(.032,.08).translate(0,-.08,0),T)),V});return M.scale.setScalar(1.12),{g:M,schritt:.3,gang(I,F){P.forEach((V,Z)=>{V.rotation.z=Math.sin(I+(Z%3?ge:0))*.6}),C.rotation.z=.5+Math.sin(I*1.5)*.35,M.position.y=d+.01+Math.abs(Math.sin(I))*.015,M.scale.x=1.12*F}}},S=()=>{let M=n(0,0,.04,o),T=m("#2B2B2E"),w=[-.52,.52].map(P=>{let I=n(P,.43,0,M);I.add(U(new Xt(.4,.025,8,40),T));for(let F=0;F<5;F++)I.add(U(new Ye(.006,.006,.78,5).rotateZ(F/5*ge),T));return I});M.add(U(ht([H(-.52,.43,0),H(-.1,.4,0),H(.38,.95,0),H(.52,.43,0)],.022,30,8),m("#9C3A2C")));let C=y("#3A4A5E","#222",0);return C.g.position.set(-.1,0,.02),M.add(C.g),{g:M,schritt:2.5,gang(P,I){w.forEach(F=>{F.rotation.z=-P}),C.hb.forEach((F,V)=>{F.h.rotation.z=.55+Math.sin(P*.8+V*ge)*.4,F.kn.rotation.z=-.9-Math.sin(P*.8+V*ge+.6)*.4}),C.g.position.y=.25,M.position.y=d,M.scale.x=I}}},E=[[y("#39475C","#2A1E17"),1.05,.2,1],[b(),1.02,1.05,1],[y("#7A6A50","#EDEAE0"),-.85,2.6,-1],[S(),2.5,6.3,1],[y("","#8E2A25","#46624F"),.8,7.6,1],[y("#54505A","#1C1C1E"),-1.25,10.2,-1],[b(),-1.9,12.6,-1]],_=16.5;i.push(M=>E.forEach(([T,w,C,P])=>{let I=((M-C)%_+_)%_,F=-P*2.2+w*I;T.g.visible=Math.abs(F)<2.3&&!(M-I>r.leer),T.g.position.x=F,T.gang(I*Math.abs(w)/T.schritt*ge*1.15,P)}));{let M=tx(e),T=d+.02;M.g.position.set(.33,T,.03),M.g.scale.z=.42,M.g.visible=!1,o.add(M.g),i.push((w,C)=>{M.g.visible=!!r.gast,r.gast&&(M.stelle(w-r.gast,C),M.g.position.x=.42+M.weg,M.g.position.y=T+M.hub)})}o.traverse(M=>{if(M.isMesh&&((M.material.userData.r||{}).draussen||M.userData.draussen)){let T=[new gn(H(1,0,0),-(4.25-c/2)),new gn(H(-1,0,0),4.25+c/2),new gn(H(0,-1,0),3.5+h/2)];M.material.clippingPlanes=T,M.castShadow=M.receiveShadow=!1}})}{s.add(U(a(13,.1,.78,.02),e.leiste,0,1.06-.1,-3.75)),[-3.6,-.9,2.9].forEach(S=>{let E=U(a(.09,.5,.6,.02),e.rost,S,.68,-3.85);s.add(E)}),[-.11,.11].forEach(S=>{let E=U(new en(13,.026,.026),e.blech,0,1.04,-3.75+S);E.rotation.x=ge/4,s.add(E)});{let E=new vi(new en(.06,.02,.34),e.brett,78),_=new mt;for(let M=0;M<78;M++)_.makeTranslation(-6.4+M*.166,1.06-.042,-3.75),E.setMatrixAt(M,_);E.receiveShadow=!0,s.add(E)}let h=n(0,1.06+0,-3.75),g=t("#8E2F26",{roughness:.4,clearcoat:.3}),u=t("#1D1E20",{roughness:.45}),p=[],f=[],x=(S,E,_)=>E.forEach(M=>[-1,1].forEach(T=>{let w=U(new Ye(_,_,.03,22).rotateX(ge/2),g,M,_,T*.125),C=n(M,_,T*.125,S);w.position.set(0,0,0),C.add(w),C.add(U(new en(_*1.5,.014,.034),e.blech)),p.push([C,_])}));h.add(U(a(1,.08,.26,.02),g,0,.16,0)),h.add(U(new Ye(.135,.135,.62,30).rotateZ(ge/2),u,.14,.33,0)),h.add(U(new Ye(.045,.07,.2,18),u,.34,.53,0)),h.add(U(new qe(.06,16,12),e.messing,.08,.48,0)),h.add(U(a(.34,.42,.28,.02),u,-.33,.4,0)),h.add(U(a(.42,.035,.34,.015),g,-.33,.63,0)),h.add(U(new Ye(.04,.04,.03,16).rotateZ(ge/2),new Bn({color:new We("#FFE0A8").multiplyScalar(2)}),.47,.36,0)),x(h,[-.3,-.05,.2],.1),x(h,[.4],.06),[["#3E5A48",0],["#B98B3A",1],["#3C5877",2],["#7D3A32",0]].forEach(([S,E],_)=>{let M=n(0,1.06,-3.75);M.add(U(a(.8,.07,.27,.02),u,0,.15,0)),x(M,[-.25,.25],.07);let T=t(S,{roughness:.5});if(E===0){M.add(U(a(.76,.26,.27,.015),T,0,.3,0));for(let w=0;w<9;w++)M.add(U(new qe(.07,14,10),_?t("#C9A24B"):t("#4E6B2C",{roughness:.35}),-.27+w*.068,.44+ie(w+_)*.04,(ie(w)-.5)*.13))}E===1&&(M.add(U(new Ye(.14,.14,.7,26).rotateZ(ge/2),T,0,.33,0)),M.add(U(new Ye(.04,.04,.06,14),e.blech,0,.49,0))),E===2&&(M.add(U(a(.74,.36,.29,.02),T,0,.36,0)),M.add(U(a(.8,.04,.34,.02),u,0,.55,0)),[-.22,0,.22].forEach(w=>M.add(U(new kt(.13,.14),new Bn({color:"#F0CE8C"}),w,.39,.147)))),f.push(M)});let m=new vi(new qe(.08,14,10),new Ct({color:"#D8D4CA",roughness:1,transparent:!0,opacity:.32,depthWrite:!1}),26);m.frustumCulled=!1,s.add(m);let v=new mt;r.weg=3.2;let y=15.5,b=S=>-7.6+(S%y+y)%y;i.push((S,E)=>{r.weg+=E*(1.05+2.1*Ze(r.jubel.x,0,1.2));let _=r.weg;h.position.x=b(_),h.position.y=1.06+.004*Math.sin(_*31),f.forEach((M,T)=>{M.position.x=b(_-1-T*.88),M.position.y=1.06+.004*Math.sin(_*29+T*2),M.rotation.z=.006*Math.sin(_*13+T)}),p.forEach(([M,T])=>{M.rotation.z=-_/T});for(let M=0;M<26;M++){let T=(S*1.6+M/26)%1,w=_-T*(.9+r.jubel.x),C=.5+T*2.3;v.makeScale(C,C,C),v.setPosition(b(w)+.34,1.06+.68+T*.75+Math.sin(M*5+S)*.03,-3.75+Math.sin(M*2.7)*.05*T),T>.93&&v.makeScale(0,0,0),m.setMatrixAt(M,v)}m.instanceMatrix.needsUpdate=!0})}{let o=n(1.66,-.12,-3.05),c=t("#D9D7CE",{roughness:.32,clearcoat:.5});o.add(U(a(1.5,1.95,1,.06),c)),o.add(U(a(1.4,.26,.03,.01),t("#B9BDBB",{roughness:.5}),0,.8,.5)),o.add(U(new Ye(.085,.085,.07,28).rotateX(ge/2),t("#33373A"),.48,.8,.54)),[0,1,2].forEach(m=>o.add(U(a(.09,.06,.03,.01),t(["#A83A2E","#E3DFD2","#E3DFD2"][m]),-.05+m*.14,.8,.52)));let h=new Bn({color:"#E8A33A"});o.add(U(new qe(.022,10,8),h,-.3,.8,.52)),o.add(U(a(.42,.15,.03,.01),c,-.46,.8,.515)),o.add(U(new Xt(.47,.075,16,60),t("#A9ADAC",{metalness:.8,roughness:.3}),0,.1,.51)),o.add(U(new Mi(.45,48),t("#16181A",{roughness:.5}),0,.1,.505));let g=n(0,.1,.53,o),u=["#8E4A3C","#B5A272","","#D8D2C2","#5F7046","#96707A","#4C6A80"].map((m,v)=>{let y=v/7*lt,b=U(He(new qe(.2,40,30),S=>{let E=S.clone().multiplyScalar(8).addScalar(v*3),_=Math.abs(wi(E))+.5*Math.abs(wi(E.multiplyScalar(2.2)));S.multiplyScalar(1.12-.62*_)}),m?e.filz(m):e.tuch);return b.scale.set(1.15,.85+ie(v)*.3,.6),g.add(b),{o:b,a:y,r:.2+ie(v)*.06}}),p=U(new qe(.62,36,12,0,lt,0,.8).rotateX(ge/2).scale(1,1,.5).translate(0,.1,.37),t("#DCE6E8",{transparent:!0,opacity:.13,roughness:.05,clearcoat:1}));p.castShadow=!1,o.add(p),o.add(U(a(.09,.24,.07,.02),t("#33373A"),.54,.1,.56));let f=0,x=o.position.y,d=o.position.x;i.push((m,v)=>{let y=Ze(r.jubel.x,0,1.3),b=2.6+17*y;f+=b*v,u.forEach((E,_)=>{let M=E.a-f,T=1-y,w=E.r+.07*y,C=Math.sin(M);E.o.position.set(Math.cos(M)*w,Math.sin(M)*w-.06*T*Math.max(0,C)*Math.abs(Math.sin(f*1.3+_)),0),E.o.rotation.z=M*1.4});let S=.006+.032*y;o.position.set(d+Math.sin(m*47)*S,x+Math.abs(Math.sin(m*39))*S,o.position.z),o.rotation.z=Math.sin(m*43)*S*.5,h.color.set(m%1<.5?"#E8A33A":"#4A3416")})}{let o=n(-1.88,.1,-3);o.rotation.y=.16;let c=e.hz("#8A5A33","#54321A",.8,.8,.4);o.add(U(a(1.45,1.05,.8,.05),c));let h=zt(192,144),g=st(h),u=h.getContext("2d");o.add(U(a(1.02,.82,.04,.08),t("#23201C",{roughness:.5}),-.15,.02,.4));let p=new $t(He(new kt(.9,.7,20,16),x=>{x.z=.07*(1-(x.x/.5)**2*.6-(x.y/.4)**2*.6)}),new Bn({map:g,color:new We("#fff").multiplyScalar(1.15)}));p.position.set(-.15,.02,.41),o.add(p),[.26,.06].forEach(x=>o.add(U(new Ye(.06,.065,.06,20).rotateX(ge/2),t("#C9BFA6"),.54,x,.42)));for(let x=0;x<5;x++)o.add(U(new en(.18,.014,.02),t("#2A211A"),.54,-.14-x*.05,.405));[-1,1].forEach(x=>{let d=U(new Ye(.008,.012,.95,8).translate(0,.47,0),e.blech,-.1,.52,0);d.rotation.z=x*.55-.1,o.add(d)});let f=new Gs("#9FC7B0",1.6,3.2,1.8);f.position.set(-.1,.1,.9),o.add(f),r.malen=(x=>{u.fillStyle="#3F7A3E",u.fillRect(0,0,192,144);for(let y=0;y<8;y++)u.fillStyle=y%2?"#488746":"#3F7A3E",u.fillRect(((y*40-x*14)%320+320)%320-40,0,40,144);u.strokeStyle="#DDE8D6",u.lineWidth=2;let d=150-x*14%320;u.beginPath(),u.moveTo(d,0),u.lineTo(d,144),u.stroke(),u.beginPath(),u.arc(d,72,26,0,lt),u.stroke();let m=96+58*(rt(x*.7,2)-.5)*2,v=72+40*(rt(x*.8,5)-.5)*2;for(let y=0;y<12;y++){let b=18+y%6*32,S=bt(b,m,.25+.5*ie(y))+9*(rt(x*1.3,y)-.5),E=bt(20+ie(y+7)*105,v,.3)+9*(rt(x*1.2,y+20)-.5);u.fillStyle=y%2?"#C7382C":"#F1EFE2",u.fillRect(S-3,E-5,6,8),u.fillStyle="#1b1b1b",u.fillRect(S-3+2*Math.sin(x*9+y),E+3,3,4)}u.fillStyle="#fff",u.fillRect(m,v,4,4),u.fillStyle="rgba(0,0,0,.16)";for(let y=0;y<144;y+=4)u.fillRect(0,y,192,1.6);u.fillStyle="rgba(255,255,255,.09)",u.fillRect(0,x*45%190-30,192,22),ie(Math.floor(x*12))>.93&&(u.fillStyle="rgba(230,240,230,.45)",u.fillRect(0,ie(Math.floor(x*30))*140,192,12)),g.needsUpdate=!0,f.intensity=1.4+rt(x*7)*.6})}{let c=u=>4.02-.1*Math.cos((u+3.6)/2.4*ge/2)+.1,h=[];for(let u=0;u<=16;u++){let p=-6.4+u*.36;h.push(H(p,c(p),-3))}s.add(U(ht(h,.014,60,6),e.garn("#B9A57C")));let g=(u,p,f)=>{let x=n(u,c(u),-3),d=40,m=[H(0,0,0),H(0,-.3,0),H(.01,-.62,0),H(.09,-.8,0),H(.27,-.87,0),H(.4,-.88,0)],v=U(He(new ss(new Fi(m),d,.125,18),b=>{b.z*=.32,b.x+=.012*Math.sin(b.y*14)}),p);x.add(v),x.add(U(new qe(.125,18,12).scale(1,1,.32),p,.4,-.88,0));let y=U(a(.05,.24,.06,.01),e.leiste,0,.02,.02);return x.add(y),i.push(b=>{let S=rt(b*.55,f)-.4,E=r.jubel.x;x.rotation.x=S*.4,x.rotation.z=.1*Math.sin(b*1.4+f*2)*(.6+S)+.12*E*Math.sin(b*9+f),x.rotation.y=.25*Math.sin(b*.8+f)}),x};g(-4.5,e.wolle("#5E7F35",1,3,7),1),g(-3.75,e.wolle("#B0A894",1,3,9),2),g(-3.05,e.wolle("#A9453A",1,3,7),3),g(-2.3,e.wolle("#44617C",1,3,9),4)}{let o=n(3.55,-.6,-4.1);o.rotation.z=-.1,o.add(U(new Ye(.035,.035,3,12).translate(0,1.2,0),e.loeffel)),o.add(U(a(.95,.13,.2,.03),e.leiste,0,2.75,0));for(let g=0;g<26;g++)o.add(U(new Mi(.014,8),e.stift,-.42+g%13*.07,2.72+Math.floor(g/13)*.055,.102));let c=zt(256,360,g=>{g.fillStyle="#E9E4D4",g.fillRect(0,0,256,360),g.fillStyle="#2A2522",g.font=`400 34px ${Gt}`,g.textAlign="center",g.fillText("Hausordnung",128,54);for(let u=0;u<11;u++)g.fillRect(28,88+u*22,130+ie(u)*70,6)}),h=U(He(new kt(.75,1.05,10,14),g=>{g.z=.03*g.y*g.y+.03*Math.max(0,-g.y-.3)}),t("#fff",{map:st(c),side:Pt,roughness:.95}),-3.35,3,-4.5);h.rotation.z=-.04,s.add(h)}{let o=n(0,4.5,-4.02),c=t("#8B7E74",{roughness:1}),h=n(0,0,0,o);h.add(Bt(He(new qe(.17,28,20),x=>{x.x*=1.5,x.y*=.95,x.x>.1&&(x.y*=1-(x.x-.1)*1.2,x.z*=1-(x.x-.1)*1.3)}).translate(0,.15,0),"#8B7E74",{laenge:.035,schalen:6,dichte:60,dick:.55})),[-1,1].forEach(x=>{h.add(U(new qe(.09,18,12).scale(.4,1,1),t("#C99A8C"),.1,.33,x*.1)),h.add(U(new qe(.02,10,8),e.stift,.22,.2,x*.06))}),h.add(U(new qe(.022,10,8),t("#B9766C"),.275,.14,0));let g=U(ht([H(-.22,.1,0),H(-.42,.06,.04),H(-.62,.14,-.03),H(-.8,.08,.02)],.013,24,6),t("#B98E82"));h.add(g);let u=[-.12,.1].map(x=>{let d=n(x,.05,0,o);return d.add(U(l(.02,.05),c)),d}),p=-5.2,f=1;i.push((x,d)=>{let m=x-r.schreck,v=m>0&&m<1.6,y=rt(x*.55,31),b=v?5.2:y>.47?1.5:0;p>5.6&&(f=-1),p<-5.6&&(f=1),p+=f*b*d;let S=x*(v?60:32);o.position.x=p,o.scale.x=f,o.position.y=4.49+(b?Math.abs(Math.sin(S))*.03:0),h.rotation.z=b?.04*Math.sin(S):.42+.05*Math.sin(x*7),u.forEach((E,_)=>{E.rotation.z=b?Math.sin(S+_*ge)*.8:0}),g.rotation.y=.3*Math.sin(x*3)})}return r.schritt=(o,c)=>{r.jubel.schritt(o),r.jubel.z=Math.max(0,r.jubel.z-o*.42),i.forEach(h=>h(c,o))},r}var Kc=(s,e)=>{let n=(1-Math.exp(-e*8))/8,i=Ze(e*2-.3);return H(s.p.x+s.v.x*n+Math.sin(e*3.1+s.r)*.16*i,s.p.y+s.v.y*n-s.g*Math.max(0,e-n)/8+Math.sin(e*6.2+s.r*2)*.03*i,s.p.z+s.v.z*n)};function sx(s,e,t,n,i){if(e!=="5"){s.font=`400 ${i*1.5}px ${Gt}`,s.fillText(e,t,n+i*.08);return}let r=s.fillStyle,a=l=>{for(let o=0;o<3;o++)s.lineWidth=i*(.17-o*.02),s.beginPath(),l.forEach(([c,h,g,u,p,f],x)=>{let d=o*i*.008;x?p===void 0?s.lineTo(t+c*i+d,n+h*i-d):s.bezierCurveTo(t+c*i,n+h*i,t+g*i,n+u*i,t+p*i+d,n+f*i-d):s.moveTo(t+c*i+d,n+h*i-d)}),s.stroke()};s.strokeStyle=r,s.lineCap="square",s.lineJoin="miter",a([[-.2,-.47],[.29,-.5]]),a([[-.2,-.47],[-.23,-.06]]),s.lineCap="round",a([[-.23,-.05],[-.05,-.17,.33,-.16,.32,.17],[.31,.5,-.1,.55,-.3,.37]])}function Ai(s,e,t,n,i){for(let r=0;r<n;r++){let a=ie(r+i)*e,l=ie(r+i+50)*t,o=13+ie(r+3)*9;s.save(),s.translate(a,l),s.rotate(ie(r+8)*3),s.strokeStyle=`rgba(70,45,25,${.07+ie(r+2)*.09})`,s.lineWidth=1.6;for(let c=1;c<7;c++)s.beginPath(),s.ellipse(0,0,o*c/7,o*1.4*c/7,0,.3,5.9),s.stroke();s.restore()}for(let r=0;r<n/2;r++){let a=ie(r+i+90)*e,l=ie(r+i+70)*t,o=30+ie(r)*90,c=s.createRadialGradient(a,l,0,a,l,o);c.addColorStop(0,"rgba(84,54,28,.13)"),c.addColorStop(.8,"rgba(84,54,28,.10)"),c.addColorStop(1,"rgba(84,54,28,0)"),s.fillStyle=c,s.fillRect(a-o,l-o,2*o,2*o)}}var pl=class{constructor(e,t,n){fl=7;let i=di();this.t=0,this.plan=[],this.kam=[],this.wackel=new gt(0,420,15),this.strom=new gt(1,700,34),this.himmel=new gt(1,9,5),this.kegel=new gt(0,26,9),this.weit=new gt(0,12,7),this.kegelOrt={x:new gt(.1,14,7),y:new gt(1.1,14,7)};let r=this.r=new hl({canvas:e,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});r.setSize(t,n,!1),r.localClippingEnabled=!0,r.shadowMap.enabled=!0,r.shadowMap.type=lc,r.toneMapping=Hr,r.toneMappingExposure=1.02;let a=this.sz=new es;a.background=new We("#0B0A09"),a.environment=new Js(r).fromScene(Z1(),.03).texture,a.environmentIntensity=.55,this.k=new nn(20,t/n,1,60),this.birneOrt=H(-4.3,5.6,6.1);{let f=this.birneLicht=new rs("#FFD9B2",215,0,.56,.85,1.6);f.position.copy(this.birneOrt),f.target.position.set(.1,1.1,0),f.castShadow=!0,f.shadow.mapSize.set(2048,2048),f.shadow.bias=-6e-4,f.shadow.normalBias=.02,f.shadow.camera.near=4,f.shadow.camera.far=20,a.add(f,f.target)}{let f=new rs("#A9CDF0",520,0,.8,.9,1.5);f.position.set(6.8,7.2,-3.6),f.target.position.set(-.5,1,.4),f.userData.himmel=!0,a.add(f,f.target);{let x=new rs("#FFD9AE",46,0,.75,1,1.4);x.position.set(-1.5,6.4,.4),x.target.position.set(.4,1,-4.4),a.add(x,x.target)}a.add(new Fr("#7488A6","#5A4030",.34))}{let[f,x]=ex(),d=new Oe({map:st(f,!0,4.6,2.9),bumpMap:st(x,!1,4.6,2.9),bumpScale:1.7,color:"#A9A296",roughness:.97});a.add(U(new kt(22,11),d,0,2.4,-4.6));let m=new Oe({color:"#8E8A80",roughness:.6}),v=U(ht([H(-11,4.35,-4.1),H(-1,4.3,-4.1),H(4,4.36,-4.1),H(11,4.3,-4.1)],.15,60,20),m);a.add(v),[-5.2,-.6,3.1].forEach(S=>{a.add(U(new Xt(.17,.03,10,30).rotateY(ge/2),i.rost,S,4.32,-4.1))}),a.add(U(ht([H(-3.9,7,-4.2),H(-3.85,2,-4.2),H(-3.9,-4,-4.2)],.09,30,16),i.rost));let y=new De;y.position.set(-1.1,2.62,-4.1),a.add(y),y.add(U(new Tn(4.6,.1,.7,3,.02),i.leiste));let b=S=>new Oe({color:S,roughness:.12,clearcoat:1});["#8E2F1E","#C98A2B","#5E6B2A","#7A2638","#D0A24A","#4C5A2B"].forEach((S,E)=>{let _=-1.95+E*.62+(ie(E)-.5)*.12,M=.52+ie(E+5)*.24;y.add(U(He(new Ye(.2,.2,M,36,8),T=>{T.y>M*.3&&(T.x*=.88,T.z*=.88)}),b(S),_,.05+M/2,0)),y.add(U(new Ye(.19,.19,.08,30),E%2?i.blech:new Oe({color:"#A8342B",roughness:.4}),_,.09+M,0)),y.add(U(new Ye(.203,.203,M*.4,36,1,!0,-.6,1.2),i.papier,_,.05+M*.42,0))}),y.add(U(new Tn(.62,.5,.5,3,.02),new Ct({map:st(Wi(256,256)),roughness:1}),1.95,.3,0))}this.hinten=ix(a,i);{let f=this.waage=new De;f.position.set(.55,4.1,-2.6),a.add(f);let x=i.blech;f.add(U(ht([H(0,.1,0),H(.09,.2,0),H(.02,.32,0),H(-.08,.24,0)],.014,24,8),x)),f.add(U(ht([H(0,.1,0),H(0,-.02,0),H(.5,-.2,0),H(1.12,-.44,0),H(1.16,-.52,0),H(1,-.53,0),H(0,-.51,0),H(-1,-.53,0),H(-1.16,-.52,0),H(-1.12,-.44,0),H(-.5,-.2,0),H(0,-.02,0)],.014,120,8),x)),this.dosen=[-1,1].map(d=>{let m=new De;m.position.set(d*1.05,-.52,0),f.add(m),[-1,1].forEach(b=>m.add(U(ht([H(0,0,0),H(b*.1,-.3,0),H(b*.19,-.62,0)],.009,10,5),i.garn("#B9A57C"))));let v=He(new Ye(.2,.2,.42,48,24,!0),b=>{let S=Math.abs(b.y)<.13?1+.025*Math.sin(b.y*95):1;b.x*=S,b.z*=S}),y=i.blech.clone();return y.side=Pt,m.add(U(v,y,0,-.83,0)),m.add(U(new Ye(.203,.203,.24,48,1,!0),new Oe({color:d<0?"#A93A2C":"#C8B27C",roughness:.75}),0,-.83,0)),m})}{let f=this.bank=new De;a.add(f);let x=[[.045,.1,.3,.9],[.355,.1,.645,.9],[.7,.1,.955,.9]],[d,m]=j1(1536,448,x),v=new Oe({map:st(d),bumpMap:st(m,!1),bumpScale:3,roughness:.42,clearcoat:.22,clearcoatRoughness:.5}),y=9,b=2.62,S=new kt(y,b,360,110),E=(T,w)=>{let C=0;for(let[P,I,F,V]of x){let Z=Math.min((T-P)*y,(F-T)*y,(w-I)*b,(V-w)*b);Z>0&&(C=Math.max(C,Ze(Z/.05)*.09-Ze((Z-.14)/.1)*.045))}return-C};He(S,T=>{T.z=E(T.x/y+.5,.5-T.y/b)});let _=U(S,v,.05,-1.4,1.24);_.rotation.z=-.006,f.add(_),f.add(U(new en(y,b,.1),i.brett,.05,-1.4,1.1)),[[0,.03,.87,.56,.004],[.1,.035,1.32,.3,-.006]].forEach(([T,w,C,P,I])=>{let F=U(nx(9.55,.13,P,C),i.brett,T,w-.08,C);F.rotation.z=I,f.add(F)});for(let T of[-4.4,-4.15,4.2,4.5])f.add(U(new Ye(.035,.035,.02,14),i.rost,T,0,1.32));let M=new De;M.position.set(4.2,-1.32,1.3),M.rotation.z=ge/2+.02,f.add(M),M.add(U(new Tn(.24,.95,.035,4,.015),i.messing)),M.add(U(new Ye(.045,.045,.2,20).rotateX(ge/2),i.messing,0,.2,.1)),M.add(U(ht([H(0,.2,.2),H(-.2,.2,.22),H(-.45,.17,.2),H(-.52,.13,.17)],.042,24,12),i.messing)),M.add(U(new bn(.024,.07,4,10),i.stift,0,-.22,.012)),[-.42,.42].forEach(T=>M.add(U(new qe(.024,10,8),i.rost,0,T,.02))),this.schilder=[-2.72,.02,2.62].map((T,w)=>{let C=zt(1024,220),P=st(C),I=He(new kt(1.95,.42,60,8),V=>{Math.abs(V.x)>.97&&(V.x+=(ie(Math.round(V.y*40)+w*9)-.5)*.06),V.z=.008*Math.sin(V.x*9+w)+.006*Math.sin(V.y*20+V.x*5)}),F=U(I,new Oe({map:P,roughness:.72,side:Pt}),T+.05,-.52+ie(w)*.05,1.26);return F.rotation.z=(ie(w+4)-.5)*.09,a.add(F),{c:C,t:P}})}this.leine=f=>4.62-.16*Math.cos(f/6*1.5)+.16;{let f=[];for(let x=0;x<=24;x++){let d=-7+x*14/24;f.push(H(d,this.leine(d),2.05))}a.add(U(ht(f,.022,90,8),i.garn("#C9BFA0")))}this.auf=new gt(0,16,6.2);let l=[new Tn(.055,.36,.045,3,.012).rotateX(.09).translate(0,0,.032),new Tn(.055,.36,.045,3,.012).rotateX(-.09).translate(0,0,-.032)],o=new Xt(.034,.011,8,18).rotateY(ge/2);this.vor=[-1,1].map(f=>{let x=U(new kt(1,1,220,70),i.laken);x.userData.u=x.geometry.attributes.uv.array.slice(),a.add(x);let d=[];for(let m=0;m<8;m++){let v=new De;l.forEach(y=>v.add(U(y,i.leiste))),v.add(U(o,i.blech)),v.rotation.z=(ie(m+f)-.5)*.3,a.add(v),d.push(v)}return{sx:f,o:x,kl:d}}),this.vorhang();{let f=new De;f.position.set(0,-3.2,0),this.lampe=new De,this.lampe.position.set(-3.45,7.3,1.1),this.lampe.add(f),a.add(this.lampe),this.pendel=new gt(0,8.5,.75),f.add(U(new Ye(.014,.014,3,8),i.stift,0,1.75,0)),f.add(U(new Ye(.075,.09,.22,20),i.stift,0,.2,0));let x=new $t(He(new qe(.175,48,32),m=>{if(m.y>0){m.y*=1.35;let v=1-m.y*1.6;m.x*=v,m.z*=v}}),new En({uniforms:{st:Hn.uStrom},vertexShader:"varying vec3 p,n; void main(){ p=position; n=normalize(normalMatrix*normal); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 p,n; uniform float st; void main(){ float f=abs(normalize(n).z),d=length(vec2(max(abs(p.x)-.055,0.),p.y-.015-.02*cos(p.x*28.))); vec3 c=vec3(1.,.50,.17)*(.30+.55*f)+vec3(1.,.66,.33)*1.9*exp(-d/.045)+vec3(1.,.84,.6)*13.*exp(-pow(d/.017,2.)); gl_FragColor=vec4(c*st*st,1.); }"}));f.add(x),this.motten=[0,1,2].map(()=>{let m=new De;return[-1,1].forEach(v=>{let y=U(new Mi(.05,10).scale(1,.7,1).translate(v*.045,0,0),new Ct({color:"#B8A88E",side:Pt,roughness:1}));m.add(y)}),f.add(m),m});let d=new Gs("#FFB566",15,9,1.8);f.add(d)}this.tafel=new De,this.tafel.scale.setScalar(.93),a.add(this.tafel),this.tf={y:new gt(4.4,62,12.2),rz:new gt(0,26,2.1),rx:new gt(0,30,2.4)},this.tafelC=zt(2048,700),this.tafelT=st(this.tafelC),this.brettP=Wi(2048,700);let c=new Ct({map:st(Nn(256,32,(f,x)=>{let d=Math.abs(f*32%1-.5)*2;return x<.14||x>.86||Math.abs(x-.14-d*.72)<.13?[176,138,95]:[62,44,28]}),!0,3,1),roughness:1}),h=5.6,g=1.86;{let f=new en(h,g,.075,60,20,1);He(f,x=>{x.z+=.035*Math.sin(x.x*1.1+.6)+.02*Math.sin(x.y*2)-.05*Math.max(0,x.x-2.35)*Math.max(0,x.y-.4),x.x<-2.6&&x.y<-.8&&(x.z+=.06)}),this.brett=U(f,[c,c,c,c,new Oe({map:this.tafelT,roughness:.96}),new Ct({color:"#A67F54",roughness:1})],0,-1.42,0),this.tafel.add(this.brett)}[-2.2,2.32].forEach((f,x)=>{this.tafel.add(U(ht([H(f+.03,3,0),H(f,0,0),H(f,-.42,0)],.016,16,7),i.garn("#B9A57C")));let d=new De;l.forEach(m=>d.add(U(m,i.leiste))),d.add(U(o,i.blech)),d.position.set(f,-.5,.04),d.rotation.z=x?.12:-.07,d.scale.setScalar(1.25),this.tafel.add(d)}),this.flecken=new De,this.brett.add(this.flecken);{let f=this.deckel=new De;this.dk={x:new gt(5.5,34,5.2),h:new gt(-1.02,26,8),dr:new gt(0,24,1.9)},a.add(f);let x=new Oe({color:"#D8D2C0",roughness:.3,clearcoat:.7,clearcoatRoughness:.15}),d=[[0,.1],[.2,.1],[.42,.075],[.56,.03],[.6,0],[.64,0],[.645,-.02],[.6,-.025]].map(y=>new he(...y)),m=new Si(d,80).rotateX(ge/2);x.side=Pt,f.add(U(m,x,0,-.75,0)),f.add(U(new Xt(.635,.022,12,90),new Oe({color:"#24406A",roughness:.3,clearcoat:.6}),0,-.75,-.01)),this.dkC=zt(512,512),this.dkT=st(this.dkC);let v=U(He(new is(0,.555,72,14),y=>{let b=Math.hypot(y.x,y.y);y.z=.106-.025*(b/.42)**2-.034*Ze((b-.42)/.14)**1.5}),new Oe({map:this.dkT,roughness:.8}),0,-.75,0);v.castShadow=!1,f.add(v),f.add(U(ht([H(0,5,0),H(0,.5,0),H(0,-.12,.02)],.015,12,6),i.garn("#B9A57C"))),f.scale.setScalar(1.06),f.visible=!1}this.saft=new Oe({color:"#7A1006",roughness:.22,clearcoat:.8,clearcoatRoughness:.12}),this.tomate=new De,this.tomate.add(U(He(new qe(.16,40,28),f=>{let x=Math.atan2(f.z,f.x),d=1+.05*Math.cos(x*5)+.02*Math.cos(x*3+1);f.x*=d,f.z*=d,f.y*=.82}),new Oe({color:"#B32814",roughness:.3,clearcoat:.6})));for(let f=0;f<5;f++){let x=f*1.257,d=U(new ks(.022,.13,5),i.filz("#4A6B2A"),Math.cos(x)*.05,.135,Math.sin(x)*.05);d.rotation.set(Math.sin(x)*1.35,0,-Math.cos(x)*1.35),this.tomate.add(d)}this.tomate.visible=!1,this.tomate.scale.setScalar(1.2),a.add(this.tomate);let u=(f,x,d)=>{let m=new vi(f,x,d);return m.frustumCulled=!1,m.castShadow=!0,m.count=0,a.add(m),{m,n:d,teile:[]}};this.tropfen=u(new qe(.036,12,10),this.saft,60),this.konf=u(He(new Mi(.05,14),f=>{f.z=f.x*f.x*3}),new Ct({roughness:.95,side:Pt}),380),this.konf.m.castShadow=!1;let p=["#EDE8DA","#EDE8DA","#D8CFB8","#C8584A","#7FA0B0","#D9B65A","#EDE8DA","#8FA37A"].map(f=>new We(f));for(let f=0;f<380;f++)this.konf.m.setColorAt(f,p[f%8]);this.puppen=[],this.blasen=[],this.staub(a),this.tonliste=[],this.lampen=[],a.traverse(f=>{f.isLight&&(f.userData.i=f.intensity,this.lampen.push(f))}),this.verraumen(),this.nach(t,n)}verraumen(){this.sz.traverse(e=>{e.isMesh&&[].concat(e.material).forEach(t=>Y1(t,t.userData.r))})}staub(e){let n=[],i=[];for(let l=0;l<260;l++){let o=.4+ie(l)*5.2;n.push(4.25-.6/.505*o*.505+(ie(l+40)-.5)*2.5,3.5-.62*o+(ie(l+80)-.5)*1.35,-4.4+.505*o),i.push(ie(l+7),ie(l+9))}let r=new Rt;r.setAttribute("position",new je(n,3)),r.setAttribute("q",new je(i,2)),this.staubU={t:{value:0},h:{value:720},hi:Hn.uHimmel};let a=new Sr(r,new En({uniforms:this.staubU,transparent:!0,depthWrite:!1,blending:Or,vertexShader:"attribute vec2 q; uniform float t,h; varying float a; void main(){ vec3 p=position+vec3(sin(t*.23+q.x*40.)*.16,mod(q.y-t*.02,1.)*.3-.15,cos(t*.19+q.y*40.)*.12); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); float s=(.006+.012*q.x*q.x)*projectionMatrix[1][1]*h/gl_Position.w*.5; a=min(1.,s*s/4.)*(.35+.65*pow(.5+.5*sin(t*(.6+q.x)+q.y*60.),3.)); gl_PointSize=max(2.,s); }",fragmentShader:"varying float a; uniform float hi; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(vec3(.7,.86,1.)*hi*1.5,a*smoothstep(.5,.1,d)); }"}));a.frustumCulled=!1,e.add(a)}guete(e,t,n){let i={hoch:1,mittel:.8,spar:.66,film:1}[e];this.stufe=e,t=Math.round(t*i),n=Math.round(n*i),this.r.setSize(t,n,!1),this.k.aspect=t/n,this.nach(t,n,e),this.istWarm=!1}nach(e,t,n="hoch"){let i=n==="film",r={hoch:64,mittel:36,spar:14,film:22}[n],a={hoch:16,mittel:12,spar:8,film:10}[n],l={hoch:10,mittel:8,spar:5,film:6}[n];this.proben={hoch:12,mittel:8,spar:0,film:4}[n],this.ruhig=n==="hoch"||n==="mittel",Hn.uTaps.value.set(...{hoch:[10,20],mittel:[8,14],spar:[5,8],film:[6,8]}[n]);let o=(I,F,V=1,Z=zn)=>{let $=new vn(Math.max(2,Math.round(e*V)),Math.max(2,Math.round(t*V)),{type:Z,samples:I,depthBuffer:!!F});return F&&($.depthTexture=new Kn(e,t,Dn)),$};this.ziele&&this.ziele.forEach(I=>I.dispose()),this.A=o(i?0:n==="spar"?2:4,!0),this.B=o(0),this.C=o(0),this.O=o(0,!1,.5),this.H=this.ruhig?[o(0),o(0)]:[],this.E=[.25,.25,.0625,.0625].map(I=>o(0,!1,I)),this.S=i?o(0,!1,1,rn):null,this.ziele=[this.A,this.B,this.C,this.O,...this.H,...this.E,this.S].filter(Boolean),this.vorher=null;let c="varying vec2 u; void main(){u=uv; gl_Position=vec4(position.xy,0.,1.);}",h=(I,F,V={})=>new En({uniforms:I,vertexShader:c,fragmentShader:F,depthTest:!1,depthWrite:!1,toneMapped:!1,...V}),g=I=>({value:I&&I.texture}),u=I=>({value:I}),p=u(new he(1/e,1/t)),f=this.nf=u(new he(1,60)),x={value:this.A.depthTexture},d=Hn.uSaat,m=u(new mt),v=u(new mt),y=u(H(0,0,0)),b=u(.17),S={D:x,px:p,nf:f,sa:d,zur:m,vor:v},E=`varying vec2 u; uniform vec2 px,nf; uniform sampler2D D,F; uniform float sa; uniform mat4 zur,vor; float zz(vec2 p){float d=texture2D(D,p).x*2.-1.; return 2.*nf.x*nf.y/(nf.y+nf.x-d*(nf.y-nf.x));} float ig(vec2 p){return fract(52.9829189*fract(dot(p+5.588238*sa,vec2(.06711056,.00583715))));} vec3 welt(vec2 p,float d){vec4 a=zur*vec4(vec3(p,d)*2.-1.,1.); return a.xyz/a.w;}
`;this.pAO=h({...S,tf:b},E+`uniform float tf; void main(){ float z=zz(u); vec2 r0=vec2(px.x/px.y,1.); float rad=min(.42/(z*tf*2.),.22); vec2 dx=vec2(px.x*1.5,0.),dy=vec2(0.,px.y*1.5); float zx=abs(zz(u+dx)-z)<abs(z-zz(u-dx))?zz(u+dx)-z:z-zz(u-dx); float zy=abs(zz(u+dy)-z)<abs(z-zz(u-dy))?zz(u+dy)-z:z-zz(u-dy); vec2 g=mod(floor(gl_FragCoord.xy),4.); float a0=(mod(g.x*5.+g.y*11.,16.)+fract(sa*.618))/16.*6.283,o=0.; for(int i=0;i<${a};i++){ float f=(float(i)+.5)/${a}.,a=a0+float(i)*2.39996; vec2 e=vec2(cos(a),sin(a))*r0*rad*f*f; float q=z+dot(e,vec2(zx/dx.x,zy/dy.y))-zz(u+e); o+=smoothstep(.012,.09,q)*smoothstep(.75,.2,q); } gl_FragColor=vec4(clamp(1.-1.2*o/${a}.,.1,1.),z,0.,1.); }`),this.pRaum=h({F:g(this.A),O:g(this.O),...S,fo:u(14),bl:u(1),auge:y,lp:u(H(0,0,0)),st:Hn.uStrom,hi:Hn.uHimmel},E+`uniform sampler2D O; uniform float fo,bl,st,hi; uniform vec3 auge,lp;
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
        gl_FragColor=vec4(c,clamp((z-fo)/z*bl,-1.,1.)); }`),this.pDOF=h({F:g(this.B),...S,mx:u(t*.017)},E+`uniform float mx; void main(){ vec4 m=texture2D(F,u); float r0=abs(m.a)*mx; vec3 s=m.rgb; float g=1.,uh=0.,a0=ig(gl_FragCoord.xy)*6.283,rj=fract(ig(gl_FragCoord.yx+7.)+sa*.618); for(int i=0;i<${r};i++){ float f=sqrt((float(i)+rj)/${r}.),a=a0+float(i)*2.39996,r=f*mx; vec4 c=texture2D(F,u+vec2(cos(a),sin(a))*r*px); float rc=abs(c.a)*mx,k=smoothstep(r-1.2,r+.6,c.a>m.a?min(rc,r0):rc)*(1.+.4*min(3.,max(0.,dot(c.rgb,vec3(.33))-.7))); s+=c.rgb*k; g+=k; if(c.a<0.) uh=max(uh,rc*step(r,rc)); } gl_FragColor=vec4(s/g,clamp(max(r0,uh)*.45-.4,0.,1.)); }`);let _=this.NB=12,M=u([...Array(_)].map(()=>new At(0,0,0,0))),T=u([...Array(_)].map(()=>new mt)),w=u(0);this.beU={kugel:M,delta:T,anz:w,zur:m,vor:v,auge:y,tf:b};let C=`uniform vec4 kugel[${_}]; uniform mat4 delta[${_}]; uniform int anz; vec2 weg(vec2 p,out float d){ d=texture2D(D,p).x; vec3 w=welt(p,d); float b=1e9; vec4 q=vec4(w,1.); for(int i=0;i<${_};i++){ if(i>=anz) break; vec4 k=kugel[i]; float e; if(k.w<0.){ if(abs(w.z-k.z)>.22||abs(w.y-k.y)>1.1) continue; e=.99*length(w-k.xyz)/-k.w; } else e=length(w-k.xyz)/k.w; if(e<1.&&e<b){ b=e; q=delta[i]*vec4(w,1.); } } q=vor*q; return q.w<=0.?vec2(0.):p-(q.xy/q.w*.5+.5); }
`;this.pRuhe=this.ruhig&&h({F:g(this.C),V0:u(null),...S,kugel:M,delta:T,anz:w,frisch:u(1)},E+C+"uniform sampler2D V0; uniform float frisch; vec3 ein(vec3 c){return c/(1.+max(c.r,max(c.g,c.b)));} void main(){ vec4 m=texture2D(F,u); if(frisch>.5){gl_FragColor=m;return;} vec3 s=vec3(0.),s2=vec3(0.); float dm=2.; vec2 pm=u; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 q=u+vec2(x,y)*px; vec3 c=ein(texture2D(F,q).rgb); s+=c; s2+=c*c; float e=texture2D(D,q).x; if(e<dm){dm=e;pm=q;} } s/=9.; vec3 si=sqrt(max(vec3(0.),s2/9.-s*s)); float e; vec2 v=weg(pm,e),p=u-v; vec3 h=clamp(ein(texture2D(V0,p).rgb),s-1.4*si-.002,s+1.4*si+.002),c=ein(m.rgb); float g=(p.x<0.||p.y<0.||p.x>1.||p.y>1.)?1.:mix(.1,.35,clamp(length(v/px)/30.,0.,1.)); c=mix(h,c,g); gl_FragColor=vec4(c/max(.02,1.-max(c.r,max(c.g,c.b))),m.a); }");let P=Math.max(1,this.proben);this.pBew=this.proben&&h({F:g(this.C),...S,kugel:M,delta:T,anz:w,vz:u(.42)},E+C+`uniform float vz; void main(){ float d; vec2 v=weg(u,d); vec4 m=texture2D(F,u); for(int i=0;i<8;i++){ float a=float(i)*.7854+.3,e,r=i<4?12.:34.; vec2 q=weg(u+vec2(cos(a),sin(a))*r*px,e); if(e<d+2e-5&&dot(q,q)>dot(v,v)*1.2) v=q; } v*=vz; float l=length(v/px); if(l<1.2){gl_FragColor=m;return;} v*=min(1.,.1/px.x/l); float j=ig(gl_FragCoord.xy+3.)-.5; vec3 s=vec3(0.); for(int i=0;i<${P};i++) s+=texture2D(F,u+v*((float(i)+.5+j)/${P}.-.5)).rgb; gl_FragColor=vec4(s/${P}.,max(m.a,clamp(l*.1-.2,0.,1.))); }`),this.pHell=h({F:g(this.C),px:p},"varying vec2 u; uniform sampler2D F; uniform vec2 px; void main(){ vec3 s=vec3(0.); for(int y=0;y<4;y++) for(int x=0;x<4;x++){ vec3 c=texture2D(F,u+(vec2(x,y)-1.5)*px).rgb; s+=c*smoothstep(1.1,2.8,max(c.r,max(c.g,c.b))); } gl_FragColor=vec4(min(s/16.,vec3(8.)),1.); }"),this.pWeit=h({F:g(null),ri:u(new he)},"varying vec2 u; uniform sampler2D F; uniform vec2 ri; void main(){ vec3 s=vec3(0.); float g=0.; for(int i=-8;i<=8;i++){ float k=exp(-float(i*i)/22.); s+=texture2D(F,u+ri*float(i)).rgb*k; g+=k; } gl_FragColor=vec4(s/g,1.); }"),this.pPlus=h({F:g(this.C),k:u(1)},"varying vec2 u; uniform sampler2D F; uniform float k; void main(){ gl_FragColor=texture2D(F,u)*k; }",{transparent:!0,blending:_o,blendSrc:ls,blendDst:ls,blendSrcAlpha:ls,blendDstAlpha:ls}),this.pBild=h({F:g(this.C),E1:g(this.E[0]),E2:g(this.E[2]),t:u(0),px:p,glatt:u(i?0:1)},`varying vec2 u; uniform sampler2D F,E1,E2; uniform float t,glatt; uniform vec2 px; float hs(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);} void main(){ vec4 mm=texture2D(F,u); vec3 c=mm.rgb; float a=mm.a*glatt; /* Restkorn der Unschaerfe glaetten, nur wo unscharf */ if(a>.01){ vec3 q=vec3(0.); float g=0.; for(int y=-2;y<=2;y++) for(int x=-2;x<=2;x++){ vec4 k=texture2D(F,u+vec2(x,y)*px); float w=k.a+.02; q+=k.rgb*w; g+=w; } c=mix(c,q/g,a); }
      c+=texture2D(E1,u).rgb*.07+texture2D(E2,u).rgb*.09; vec2 d=u-.5; c*=1.-dot(d,d)*.8; gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      vec3 q=gl_FragColor.rgb; q=mix(q,q*q*(3.-2.*q),.42); float l=dot(q,vec3(.3,.59,.11)); q=max(vec3(0.),mix(vec3(l),q,1.16)); vec2 k=gl_FragCoord.xy+t*vec2(131.,71.); q+=((hs(k)+hs(k+vec2(1.,0.))+hs(k+vec2(0.,1.))+hs(k+1.))*.25-.5)*.02; gl_FragColor=vec4(q,1.); }`,{toneMapped:!0}),this.flaeche=new $t(new kt(2,2),this.pAO),this.flaeche.frustumCulled=!1,this.fs=new es,this.fs.add(this.flaeche),this.fk=new Vs(-1,1,1,-1,0,1)}warm(){this.r.setRenderTarget(this.A),this.r.compile(this.sz,this.k),this.istWarm=!0}zug(e,t){this.flaeche.material=e,this.r.setRenderTarget(t),this.r.render(this.fs,this.fk)}zeichne(e){let t=this.r;t.setRenderTarget(this.A),t.render(this.sz,this.k),this.zug(this.pAO,this.O),this.zug(this.pRaum,this.B),this.zug(this.pDOF,this.C);let n=this.C,i=o=>{o.F.value=n.texture,this.zug(this.pBew,this.B),n=this.B};if(e){if(this.bewegt&&i(this.pBew.uniforms),this.pPlus.uniforms.F.value=n.texture,this.pPlus.uniforms.k.value=1/e.n,t.setRenderTarget(this.S),t.autoClear=!1,e.i||(t.setClearColor(0,0),t.clear()),this.zug(this.pPlus,this.S),t.autoClear=!0,e.i<e.n-1)return;n=this.S}this.ruhig&&(this.H.reverse(),this.pRuhe.uniforms.V0.value=this.H[1].texture,this.zug(this.pRuhe,this.H[0]),n=this.H[0]),this.proben&&this.bewegt&&!e&&i(this.pBew.uniforms);let r=this.E,a=this.pWeit.uniforms,l=(o,c,h=1.15)=>{a.F.value=o.texture,a.ri.value.set(h/o.width,0),this.zug(this.pWeit,c),a.F.value=c.texture,a.ri.value.set(0,h/o.height),this.zug(this.pWeit,o)};this.pHell.uniforms.F.value=n.texture,this.zug(this.pHell,r[0]),l(r[0],r[1]),a.F.value=r[0].texture,a.ri.value.set(.3/r[0].width,0),this.zug(this.pWeit,r[2]),l(r[2],r[3]),this.pBild.uniforms.F.value=n.texture,this.zug(this.pBild,null)}filmbild(e,t,n=!0,i=16){let r=.42/t,a=e/t-r/2,l=this.kam.reduce((o,c,h)=>c.t<=e/t?h:o,0);for(;this.t<a-1e-7;)this.schritt(Math.min(1/240,a-this.t));for(let o=0;o<i;o++)this.schritt(r/i),n&&this.bild({i:o,n:i,e:l})}vorhang(){let e=this.auf.x,t=this.auf.v;this.vor.forEach(({sx:n,o:i,kl:r})=>{let a=i.geometry.attributes.position,l=i.geometry.attributes.uv,o=i.userData.u,c=7,h=bt(5.2,1.15,e);for(let g=0;g<a.count;g++){let u=o[g*2],p=1-o[g*2+1],f=u*c,x=Math.abs(Math.sin(f*ge)),d=n*(5.35-u*h-p*.12*e*Math.sin(u*ge)+t*.22*p*p*u),m=bt(.13,.3,e)*(.35+.65*x)*Math.sin(f*ge)*(1-p*.25)+Math.sin(u*23+p*2.2)*bt(.03,.05,e)*p+(an(u*5+n*3,p*3)-.5)*.16*p;a.setXYZ(g,d,this.leine(d)-.06-x*x*bt(.05,.12,e)*(1-p)-p*6.9-.05*Math.sin(u*9+n)*p,2.05+m+t*.06*Math.sin(p*3+u*4)*p),l.setXY(g,n*u*1.75+(n>0?.37:0),-p*2.3+(n>0?.4:0))}a.needsUpdate=l.needsUpdate=!0,i.geometry.computeVertexNormals(),r.forEach((g,u)=>{let p=n*(5.35-Math.min(1,u/c+.006)*h);g.position.set(p,this.leine(p)+.02,2.05)})})}besetze(e){this.puppen=e.map(([t,n],i)=>{let r=new ea(t,[-2.72,.06,2.66][i]);this.sz.add(r.wurzel);let{c:a,t:l}=this.schilder[i],o=a.getContext("2d");o.fillStyle="#D9C48E",o.fillRect(0,0,1024,220);for(let c=0;c<260;c++)o.fillStyle=`rgba(${c%2?"255,245,210":"120,95,50"},${ie(c+i)*.11})`,o.fillRect(ie(c*3.3+i)*1024,0,1+ie(c)*5,220);return o.fillStyle="#1B1613",o.font=`400 128px ${Gt}`,o.textAlign="center",o.textBaseline="middle",o.fillText(n,512,116,930),l.needsUpdate=!0,r}),this.blasen=this.puppen.map((t,n)=>this.blaseBauen(t,n)),this.verraumen()}blaseBauen(e,t){let n=[];for(let d=0;d<46;d++){let m=-.32+d/46*lt,v=3.2,y=Math.cos(m),b=Math.sin(m),S=1+(ie(d*3+t*31)-.5)*.045;n.push([Math.sign(y)*Math.abs(y)**(2/v)*.56*S,Math.sign(b)*Math.abs(b)**(2/v)*.33*S])}let l=new tn(n.map(([d,m])=>new he(d,m))),o=new tn([[.3,-.2],[.5,-.14],[.79,-.5-ie(t)*.06]].map(d=>new he(...d))),c=zt(768,512),h=st(c);h.repeat.set(1/1.26,1/.84),h.offset.set(.5,.5);let g=new Oe({map:h,roughness:.95}),u=new Ct({color:"#8A6A45",roughness:1}),p={depth:.03,bevelEnabled:!1,curveSegments:4},f=new De,x=new De;return f.add(x),x.add(U(new Sn(l,p),[g,u])),x.add(U(new Sn(o,p),[new Ct({color:"#D9CDAF",roughness:.95}),u],0,0,-.004)),f.add(U(ht([H(-.06,-.2,-.02),H(-.05,-1.2,-.02),H(-.09,-3.2,-.02)],.014,16,6),di().rost)),f.visible=!1,this.sz.add(f),{g:f,c,t:h,y:new gt(-3,120,12),w:new gt(0,60,4),ab:0,x:e.x0+[-1.12,-.97,-1.04][t],h:[1.72,2.06,2.28][t]}}blase(e,t,n=1.2,i=0){let r=this.blasen[this.puppen.indexOf(e)],a=r.c.getContext("2d"),l=768,o=512;a.fillStyle="#E6DBBE",a.fillRect(0,0,l,o);for(let p=0;p<700;p++)a.fillStyle=`rgba(110,82,44,${ie(p+3)*.09})`,a.fillRect(ie(p*1.7)*l,ie(p*3.3)*o,3+ie(p)*12,2);a.fillStyle="#0A0705";let c=t.split(" "),h=[];for(let p=0;p<2**(c.length-1)&&c.length<7;p++)h.push(c.reduce((f,x,d)=>(d&&p>>d-1&1?f.push(x):f[f.length-1]+=(d?" ":"")+x,f),[""]));h.length||h.push([t]);let g={q:0,z:[t]};h.forEach(p=>{a.font=`400 100px ${Gt}`;let f=Math.min(334,54e3/Math.max(...p.map(x=>a.measureText(x).width)),370/p.length/1.02);f>g.q&&(g={q:f,z:p})});let u=g.q;a.font=`400 ${u}px ${Gt}`,a.textAlign="center",a.textBaseline="middle",a.save(),a.translate(l/2,o/2+u*.05),a.rotate(-.045+ie(t.length)*.07),g.z.forEach((p,f)=>a.fillText(p,0,(f-(g.z.length-1)/2)*u*1)),a.restore(),r.t.needsUpdate=!0,r.ab=this.t+n,r.dx=i,r.y.z=0,r.w.v+=(ie(t.length+5)>.5?1:-1)*2.2,r.g.visible=!0}schreibe(e,t){let n=this.tafelC.getContext("2d"),i=2048,r=700;n.drawImage(this.brettP,0,0),Ai(n,i,r,26,3),n.save(),n.translate(i-190,r-120),n.rotate(ge),n.globalAlpha=.33,n.strokeStyle=n.fillStyle="#4A2F1C",n.lineWidth=11,[0,92].forEach(h=>{n.beginPath(),n.moveTo(h,60),n.lineTo(h,-30),n.moveTo(h-27,0),n.lineTo(h,-34),n.lineTo(h+27,0),n.stroke()}),n.fillRect(-40,76,175,9),n.restore(),n.fillStyle="rgba(80,50,25,.2)",n.fillRect(0,446,i,4),n.fillStyle="rgba(255,230,190,.16)",n.fillRect(0,451,i,3),n.save(),n.translate(150,610),n.rotate(-.5),n.fillStyle="rgba(196,164,108,.85)",n.fillRect(-190,-48,400,96),n.fillStyle="rgba(255,240,200,.13)",n.fillRect(-190,-30,400,9),n.restore(),n.fillStyle="#080604",n.textAlign="left",n.textBaseline="middle";let a=215,l;do a-=6,n.font=`400 ${a}px ${Gt}`,l=[""],e.split(" ").forEach(h=>{let g=l[l.length-1],u=g?g+" "+h:h;n.measureText(u).width>i-250?l.push(h):l[l.length-1]=u});while(a>40&&(l.length*a*1.12>r-(t?175:110)||l.some(h=>n.measureText(h).width>i-200)));let o=(t?80:(r-l.length*a*1.1)/2)+a*.5,c=0;l.forEach((h,g)=>{let u=(i-n.measureText(h).width)/2-20+(ie(g+e.length)-.5)*60;for(let p of h)c++,n.save(),n.translate(u,o+g*a*1.1+(ie(c)-.5)*a*.045+Math.sin(u*.0016)*9),n.rotate((ie(c+50)-.5)*.045),n.fillText(p,0,0),n.restore(),u+=n.measureText(p).width}),n.font=`400 84px ${Gt}`,n.fillStyle="#6E140C",n.save(),n.translate(i*.53,r-82),n.rotate(-.025),t&&n.fillText("\u2013 "+t,0,0,i*.43),n.restore(),this.tafelT.needsUpdate=!0}summe(e){let t=this.dkC.getContext("2d");t.fillStyle="#FBF7EC",t.fillRect(0,0,512,512);for(let n=0;n<240;n++){t.fillStyle=`rgba(110,85,45,${ie(n+2)*.12})`;let i=ie(n)*lt,r=90+ie(n+3)*170;t.fillRect(256+Math.cos(i)*r,256+Math.sin(i)*r,1+ie(n+5)*5,1+ie(n+6)*3)}[[52,330,17],[420,62,12],[404,442,19]].forEach(([n,i,r],a)=>{t.fillStyle="#23262B",t.beginPath();for(let l=0;l<14;l++){let o=l/14*lt,c=r*(.65+ie(l+a*7)*.6);t.lineTo(n+Math.cos(o)*c,i+Math.sin(o)*c)}t.fill()}),t.fillStyle="#3A0403",t.font=`400 ${e>9?340:490}px ${Gt}`,t.textAlign="center",t.textBaseline="middle",[...String(e)].forEach((n,i,r)=>sx(t,n,256+(i-(r.length-1)/2)*190,262,r.length>1?210:290)),this.dkT.needsUpdate=!0,this.deckel.visible=!0,this.dk.x.z=0,this.dk.x.v=-9,this.dk.h.z=-1.02}deckelHoch(){this.dk.h.z=0}greif(e){this.halt=e}inHand(e){e.stelle(this.t);let t=e.arme[1].hand;return t.updateWorldMatrix(!0,!1),t.localToWorld(H(-.02,.2,.12))}wirf(e,t){this.flug={t0:this.t,d:.38,von:this.halt===e?this.inHand(e):e.wurzel.position.clone().add(H(.82,1.5,1.3)),ziel:t},this.halt=null}platsch(){let e=this.flug.ziel;this.tomate.visible=!1,this.flug=null;let t=new De;t.position.set(e.x,e.y,.05);let n=(u,p,f,x=1)=>{if(Math.abs(e.x+u)>2.76||Math.abs(e.y+p)>.9)return null;let d=U(new qe(f,20,14),this.saft,u,p,0);return d.scale.set(1,x,.3),t.add(d),d},i=170,r=16,a=[],l=[],o=u=>{let p=.22+.05*Math.sin(u*2+1)+.03*Math.sin(u*5);for(let f=0;f<19;f++){let x=ie(f*3.1)*lt,d=Math.abs((u-x+9.425)%lt-ge);p+=(.02+ie(f+4)**3*.2)*Math.exp(-d*d*(60+ie(f+2)*190))}return p};for(let u=0;u<=r;u++)for(let p=0;p<i;p++){let f=p/i*lt,x=u/r,d=o(f)*x,m=Math.cos(f)*d,v=Math.sin(f)*d;a.push(m,v,.006+.03*Math.sqrt(1-x**6)*(.3+1.3*an(m*11+9,v*11+9)))}for(let u=0;u<r;u++)for(let p=0;p<i;p++){let f=(p+1)%i,x=u*i+p,d=u*i+f;l.push(x,x+i,d,d,x+i,d+i)}let c=new Rt;c.setAttribute("position",new je(a,3)),c.setIndex(l),c.computeVertexNormals(),t.add(U(c,this.saft));for(let u=0;u<34;u++){let p=ie(u+40)*lt,f=.3+ie(u+7)**1.6*.62;n(Math.cos(p)*f,Math.sin(p)*f,.008+ie(u+8)**2*.035)}let h=new Oe({color:"#C99A4A",roughness:.4});for(let u=0;u<12;u++){let p=ie(u+60)*lt,f=ie(u+3)*.22,x=U(new qe(.013,9,7),h,Math.cos(p)*f,Math.sin(p)*f,.035);x.scale.set(1,1.7,.6),x.rotation.z=p,t.add(x)}this.nasen=[0,1,2].map(u=>{let p=n(-.12+u*.11,-.1,.026);return p.userData={v:.07+ie(u+2)*.16,y:-.1},p}),this.flecken.add(t),this.fleck={g:t,t0:this.t},this.tf.rx.v-=1.5,this.tf.rz.v+=(e.x>0?-1:1)*.5,this.wackel.v+=5,this.pendel.v+=.12,this.hinten.schreck=this.t;let g=this.brett.localToWorld(H(e.x,e.y,.1));for(let u=0;u<60;u++){let p=It()*lt,f=1+It()*3;this.tropfen.teile.push({t:this.t,p:g.clone(),v:H(Math.cos(p)*f,Math.sin(p)*f+1.2,.8+It()*2.4),s:.25+It()**2*1.3,w:0,r:0})}}knall(e,t,n,i,r=e){this.hinten.jubel.z=1.5;for(let a=0;a<i;a++){let l=a%4===0,o=It()+It()-1,c=15+13*Math.pow(It(),.8),h=l?r+(It()-.5)*3:e+o*2.1,g=l?.72+It()*.6:n-.1+(It()-.5)*.7,u={t:this.t+It()*It()*.12,p:H(e+o*.2,t,n),v:H((h-e)*8,c*(l?.85:1),(g-n)*8),s:.75+It()*.5,g:15+It()*11,w:4+It()*9,konf:!0,r:It()*lt},p=.3,f=14;for(let d=0;d<24;d++){let m=(p+f)/2;Kc(u,m).y>.03?p=m:f=m}let x=Kc(u,f);x.z>.62&&x.z<1.42&&Math.abs(x.x)<4.6&&(u.liegt=f),this.konf.teile.push(u)}}blick(e,t){let n=this.kam[t],i={p:H(...n.p),z:H(...n.z),s:H(...n.scharf||n.z),f:n.f,b:n.blende||2.6};if(n.zu&&i.p.lerp(i.z,Math.min(.2,Math.max(0,e-n.t)*n.zu)),n.schnitt||!t)return i;let r=this.blick(e,t-1),a=ds((e-n.t)/n.d);return i.p.lerpVectors(r.p,i.p.clone(),a),i.z.lerpVectors(r.z,i.z.clone(),a),i.s.lerpVectors(r.s,i.s.clone(),a),i.f=bt(r.f,i.f,a),i.b=bt(r.b,i.b,a),i}kamera(e,t){let n=this.blick(e,t),i=this.wackel.x,r=(l,o)=>rt(e*l,o)-.5,a=this.k;return a.fov=n.f,a.position.copy(n.p).add(H(r(.45,2)*.16,r(.5,5)*.1+i*.05,0)),a.lookAt(n.z.clone().add(H(r(.7,8)*.05,r(.8,11)*.04-i*.03,0))),a.rotateZ(r(.4,14)*.008+i*.004),a.updateProjectionMatrix(),a.updateMatrixWorld(),n}licht(e,t){let n=Math.max(0,this.strom.x)*(1+.03*(rt(e*9,3)-.5)),i=Math.max(0,this.himmel.x);Hn.uStrom.value=n,Hn.uHimmel.value=i,this.lampen.forEach(y=>{y.intensity=y.userData.i*(y.userData.himmel?i:n)});let r=Ze(this.kegel.x),a=this.kegelOrt;r>.002&&this.lampen.forEach(y=>{y.intensity*=y===this.birneLicht?1+r*.5:1-r*.8}),this.birneLicht.angle=bt(bt(.56,.78,Ze(this.weit.x)),.15,r);let l=this.birneLicht.position.copy(this.birneOrt);if(l.x+=this.pendel.x*7,t){let y=t.i*2.39996,b=Math.sqrt((t.i+.5)/t.n)*.3;l.x+=Math.cos(y)*b,l.y+=Math.sin(y)*b}Hn.uBirne.value.copy(l),this.birneLicht.target.position.set(bt(.1,a.x.x,r)+this.pendel.x*3,bt(1.1,a.y.x,r),0),Hn.uSaat.value=t?t.i+Math.round(e*24)%8*t.n:this.ruhig?this.zaehl=((this.zaehl||0)+1)%64:0,this.puppen.forEach((y,b)=>{y.kopf.updateWorldMatrix(!0,!1),y.kopf.localToWorld(Hn.uKopf.value[b].set(0,.5,.1))}),this.hinten.fensterLicht.value=1.55*i;let o=t?t.e:this.kam.reduce((y,b,S)=>b.t<=e?S:y,0),c=this.vorher,h=c?e-c.t:0,g=c&&c.i===o&&h>1e-5&&h<.1,u=this.beU,p=this.k,f=y=>y.copy(p.projectionMatrix).multiply(p.matrixWorldInverse),x=.42/24/(t?t.n:1);g?u.vor.value.copy(c.vp):(this.kamera(e-x,o),f(u.vor.value));let d=this.kamera(e,o),m=f(new mt);if(u.zur.value.copy(m).invert(),u.auge.value.copy(p.position),this.lampe.children[0].getWorldPosition(this.pRaum.uniforms.lp.value),this.ruhig||this.proben){let y=[];this.puppen.forEach(E=>{y.push(E.key==="kroko"?[E.kopf,H(0,.5,.4),1.5]:[E.kopf,H(0,.55,.15),1.1],[E.arme[0].hand,H(0,0,0),.32],[E.arme[1].hand,H(0,0,0),.32]),E.kelle.visible&&y.push([E.kelle,H(0,1.06,.04),.47])}),this.tomate.visible&&y.push([this.tomate,H(0,0,0),.28]),this.deckel.visible&&y.push([this.deckel,H(0,-.75,0),.76]),y.push([this.brett,H(0,0,0),-2.9]);let b=new Map,S=[];y.forEach(([E,_,M])=>{E.updateWorldMatrix(!0,!1);let T=E.matrixWorld.clone();b.set(E,T);let w=g&&c.m.get(E);if(!w)return;let C=H(Math.abs(M)*.7,0,0).add(_),P=_.clone().applyMatrix4(T),I=P.distanceTo(_.clone().applyMatrix4(w))+C.clone().applyMatrix4(T).distanceTo(C.clone().applyMatrix4(w));I>.0015&&S.push({w:P,q:M,wv:I,d:w.clone().multiply(T.clone().invert())})}),S.sort((E,_)=>_.wv-E.wv).slice(0,this.NB).forEach((E,_)=>{u.kugel.value[_].set(E.w.x,E.w.y,E.w.z,E.q),u.delta.value[_].copy(E.d)}),u.anz.value=Math.min(S.length,this.NB),this.bewegt=S.length>0||m.elements.some((E,_)=>Math.abs(E-u.vor.value.elements[_])>2e-4*(1+Math.abs(E))),this.vorher={t:e,i:o,vp:m.clone(),m:b},this.pBew&&(this.pBew.uniforms.vz.value=g?x/h:1),this.pRuhe&&(this.pRuhe.uniforms.frisch.value=g?0:1)}if(t||this.ruhig){let y=t?t.i:this.zaehl%8,b=(_,M)=>{let T=1,w=0;for(_++;_>0;_=Math.floor(_/M))T/=M,w+=T*(_%M);return w-.5},S=this.A,E=t?3.3:2;p.projectionMatrix.elements[8]+=b(y,2)*E/S.width,p.projectionMatrix.elements[9]+=b(y,3)*E/S.height}let v=this.pRaum.uniforms;v.fo.value=Math.max(2,-d.s.clone().applyMatrix4(p.matrixWorldInverse).z-.35),v.bl.value=d.b,u.tf.value=Math.tan(p.fov*ge/360),this.pBild.uniforms.t.value=Math.floor(e*24)%97,this.istWarm||this.warm()}ton(e,t,n,i={}){this.tonliste.push({t:e,art:t,ort:n,...i})}bei(e,t){this.plan.push({t:e,f:t}),this.plan.sort((n,i)=>n.t-i.t)}schritt(e){for(this.t+=e;this.plan.length&&this.plan[0].t<=this.t;)this.plan.shift().f(this);this.auf.schritt(e),this.wackel.schritt(e),this.pendel.schritt(e),this.strom.schritt(e),this.himmel.schritt(e),this.kegel.schritt(e),this.weit.schritt(e),this.kegelOrt.x.schritt(e),this.kegelOrt.y.schritt(e);for(let t in this.tf)this.tf[t].schritt(e);this.deckel.visible&&(this.dk.dr.v-=this.dk.x.v*e*1.4,this.dk.x.schritt(e),this.dk.h.schritt(e),this.dk.dr.schritt(e)),this.puppen.forEach(t=>t.schritt(e)),this.hinten.schritt(e,this.t),this.mehr&&this.mehr.schritt(e),this.blasen.forEach(t=>{t.g.visible&&(this.t>t.ab&&(t.y.z=-3),t.y.schritt(e),t.w.v+=t.y.v*e*.5,t.w.schritt(e),this.t>t.ab&&t.y.x<-2.7&&(t.g.visible=!1))}),this.flug&&this.t>=this.flug.t0+this.flug.d&&this.platsch()}bild(e){let t=this.t;this.staubU.t.value=t,this.staubU.h.value=this.A.height,(!e||!e.i)&&this.hinten.malen(t),(Math.abs(this.auf.v)>.0015||this.auf.z!==this.vz)&&(this.vorhang(),Math.abs(this.auf.v)<=.0015&&(this.vz=this.auf.z)),this.puppen.forEach(l=>l.stelle(t)),this.tafel.position.set(-.43,4.81+this.tf.y.x,.5),this.tafel.rotation.set(this.tf.rx.x,0,.012+this.tf.rz.x+(rt(t*.4)-.5)*.012);let n=.035+(rt(t*.35,7)-.5)*.06+this.tf.rz.x*.2;if(this.waage.rotation.z=n,this.dosen.forEach((l,o)=>{l.rotation.z=-n+(rt(t*.5,o+3)-.5)*.05}),this.lampe.rotation.z=(rt(t*.3,9)-.5)*.02+this.pendel.x,this.motten.forEach((l,o)=>{let c=t*(3.1+o*.9)+o*2,h=.32+.2*rt(t*.9,o+40);l.position.set(Math.cos(c)*h,Math.sin(c*1.27+o)*h*.8-.05,Math.sin(c)*h),l.rotation.set(.6,c,.4*Math.sin(c)),l.children.forEach((g,u)=>{g.rotation.y=(u?1:-1)*1.1*Math.sin(t*70+o)})}),this.blasen.forEach((l,o)=>{l.g.position.set(l.x+(l.dx||0),l.h+l.y.x+(rt(t*.8,o+50)-.5)*.03,.3),l.g.rotation.z=[.05,-.04,.06][o]+l.w.x*.16}),this.deckel.position.set(-3.62-this.dk.x.x,3.86+this.dk.h.x,1.3),this.deckel.rotation.set(-.1,-this.dk.x.x*.25,-this.dk.dr.x*.28),this.halt&&(this.tomate.visible=!0,this.tomate.position.copy(this.inHand(this.halt)),this.tomate.rotation.set(.3,.4,-.2)),this.flug){let l=Ze((t-this.flug.t0)/this.flug.d),o=this.brett.localToWorld(H(this.flug.ziel.x,this.flug.ziel.y,.15));this.tomate.visible=!0,this.tomate.position.lerpVectors(this.flug.von,o,l),this.tomate.position.y+=Math.sin(l*ge)*.4,this.tomate.position.z+=Math.sin(l*ge)*.5,this.tomate.rotation.set(t*17,t*9,0)}if(this.fleck){let l=t-this.fleck.t0,o=1+.3*Math.exp(-l*13)*Math.cos(l*34)-Math.exp(-l*70);this.fleck.g.scale.set(o,o,1),this.nasen.forEach(c=>{let h=.23*(1-Math.exp(-c.userData.v*2*l));c.position.y=c.userData.y-h/2,c.scale.y=1+h*15})}let i=new mt,r=new yn,a=new $n;[this.tropfen,this.konf].forEach(l=>{l.m.count=Math.min(l.n,l.teile.length),l.teile.slice(-l.n).forEach((o,c)=>{let h=Math.max(0,t-o.t),g=.5,u=(1-Math.exp(-h*g))/g,f=o.konf?Kc(o,o.liegt?Math.min(h,o.liegt):h):H(o.p.x+o.v.x*u,o.p.y+o.v.y*u-8*h*h/2,o.p.z+o.v.z*u);o.liegt&&h>=o.liegt?a.set(-ge/2+.25*Math.sin(o.r*5),0,o.r):a.set(h*o.w+o.r,h*o.w*.7,o.r),r.setFromEuler(a);let x=t<o.t?0:o.s;i.compose(f,r,H(x,x,x)),l.m.setMatrixAt(c,i)}),l.m.instanceMatrix.needsUpdate=!0}),this.mehr&&this.mehr.stelle(t),this.licht(t,e),this.zeichne(e)}};var Mv=Math.PI*2,gl=s=>440*2**((s-69)/12),Qc=(s,e,t)=>Math.min(t,Math.max(e,s));function Ed(s,e,{start:t=s.currentTime,blick:n=null,laut:i=1,ziel:r=s.destination,dauer:a=30}={}){let l=11,o=()=>(l=l*16807%2147483647)/2147483647,c=(L,z)=>L+(z-L)*o(),h=s.sampleRate,g=(L,z)=>{let k=s.createBuffer(1,Math.ceil(L*h),h),O=k.getChannelData(0);for(let Y=0;Y<O.length;Y++)O[Y]=z(Y/h,Y);return k},u=g(2.5,()=>o()*2-1),p=0,f=g(4,()=>(p=(p+(o()*2-1)*.06)*.985)*2.6),x=s.createGain(),d=s.createDynamicsCompressor(),m=s.createGain(),v=s.createConvolver(),y=s.createGain();d.threshold.value=-9,d.ratio.value=12,d.knee.value=6,d.attack.value=.002,d.release.value=.12,m.gain.value=.9*i;{let L=Math.ceil(.9*h),z=s.createBuffer(2,L,h);for(let k=0;k<2;k++){let O=z.getChannelData(k),Y=0;for(let N=0;N<L;N++){let q=N/h;Y+=(o()*2-1-Y)*(.5-.36*q),O[N]=Y*Math.exp(-q*7.5)*(q<.008?q/.008:1)}}v.buffer=z}y.gain.value=.3,x.connect(d),y.connect(v),v.connect(d),d.connect(m),m.connect(r);let b=(L,z)=>{if(!n||!L)return{pan:0,g:1};let k=n(z),O=typeof L=="function"?L(z):L,Y=k.z.x-k.p.x,N=k.z.z-k.p.z,q=Math.hypot(Y,N)||1,re=[-N/q,Y/q],pe=[O[0]-k.p.x,O[1]-k.p.y,O[2]-k.p.z],me=Math.hypot(...pe);return{pan:Qc((pe[0]*re[0]+pe[2]*re[1])/me*2.6,-.85,.85),g:14/(6+me)}},S=(L,z,k=1,O=.5)=>{let Y=s.createGain(),N=s.createStereoPanner(),q=s.createGain(),re=b(z,L);return Y.gain.value=k*re.g,N.pan.value=re.pan,q.gain.value=O,Y.connect(N),N.connect(x),N.connect(q),q.connect(y),Y},E=(L,z,k,O)=>{let Y=s.createGain(),N=s.createStereoPanner(),q=s.createGain();return Y.gain.value=k,N.pan.value=b(z,L).pan,q.gain.value=O,Y.connect(N),N.connect(d),N.connect(q),q.connect(y),Y},_=(L,z,k,O,Y)=>{let N=s.createOscillator();return N.type=L,N.frequency.setValueAtTime(z,k),N.connect(Y),N.start(k),N.stop(k+O),N},M=(L,z,k,O,Y=1)=>{let N=s.createGain();return N.gain.setValueAtTime(0,z),N.gain.linearRampToValueAtTime(Y,z+k),N.gain.exponentialRampToValueAtTime(8e-4*Math.max(.05,Y),z+k+O),N.gain.setValueAtTime(0,z+k+O+.001),N.connect(L),N},T=(L,z,k,O=.8)=>{let Y=s.createBiquadFilter();return Y.type=z,Y.frequency.value=k,Y.Q.value=O,Y.connect(L),Y},w=(L,z,k,O=u,Y=1)=>{let N=s.createBufferSource();return N.buffer=O,N.loop=!0,N.playbackRate.value=Y,N.connect(L),N.start(z,c(0,1.5)),N.stop(z+k),N},C=(L,z)=>{let k=s.createGain();return k.gain.value=z,k.connect(L),k},P=(L,z,k,O=.9,Y=.2)=>{[[1,1],[2.004,.45],[3.013,.22],[4.03,.1],[5.06,.05]].forEach(([N,q])=>[-1,1].forEach(re=>_("sine",gl(k)*N*2**(re*(5+k*7%9)/1200),z,O*1.4/N**.4+.05,M(L,z,.003,O*1.3/N**.5,Y*q*.6)))),w(T(M(L,z,.001,.03,Y*.7),"bandpass",1900,1.2),z,.05)},I=(L,z,k,O=.3,Y=.1,N=6)=>{let q=s.createGain();q.gain.setValueAtTime(0,z),q.gain.linearRampToValueAtTime(Y,z+.025),q.gain.setValueAtTime(Y*.85,z+O*.7),q.gain.linearRampToValueAtTime(0,z+O),q.connect(L);let re=T(q,"bandpass",1150,1.6),pe=T(q,"bandpass",2600,2.2);[0,9].forEach(me=>{let Ke=_("sawtooth",gl(k)*2**(me/1200),z,O+.02,re);Ke.connect(pe);let Be=s.createOscillator(),ct=s.createGain();Be.frequency.value=N,ct.gain.value=gl(k)*.012,Be.connect(ct),ct.connect(Ke.frequency),Be.start(z),Be.stop(z+O+.02)}),w(T(C(q,.06),"bandpass",3800,.7),z,O)},F=(L,z,k=520,O=.16,Y=.22)=>{[1,1.52,2.27,3.41,4.6].forEach((N,q)=>_(q?"sine":"triangle",k*N*c(.99,1.01),z,Y+.05,M(L,z,.001,Y/(1+q*.45),O/(1+q*.8)))),w(T(M(L,z,.001,.035,O),"highpass",2500),z,.06)},V=(L,z,k=85,O=.5,Y=.2)=>{_("sine",k*1.9,z,Y+.05,M(L,z,.002,Y,O)).frequency.exponentialRampToValueAtTime(k,z+.05),w(T(M(L,z,.001,.05,O*.5),"lowpass",700),z,.08)},Z=(L,z,k,O,Y,N=.2)=>{let q=s.createGain();q.gain.setValueAtTime(0,z),q.gain.linearRampToValueAtTime(N,z+k*.55),q.gain.linearRampToValueAtTime(0,z+k),q.connect(L);let re=T(q,"bandpass",O,1.1);re.frequency.setValueAtTime(O,z),re.frequency.exponentialRampToValueAtTime(Y,z+k*.6),re.frequency.exponentialRampToValueAtTime(O,z+k),w(re,z,k+.02)},$=(L,z,k=1,O=1)=>{[[168,.16,.75],[415,.075,.5],[903,.04,.32],[1730,.022,.2]].forEach(([Y,N,q])=>{_("sine",Y*k*1.12,z,N+.06,M(L,z,8e-4,N,q*O)).frequency.exponentialRampToValueAtTime(Y*k,z+.02)}),w(T(M(L,z,5e-4,.014,.9*O),"bandpass",2300,.8),z,.03)},oe=(L,z,k=1)=>{w(T(M(L,z-.045,5e-4,.016,.5),"bandpass",3900,3),z-.045,.03);let O=_("sine",250*k,z,.16,M(L,z,.002,.1,1.1));O.frequency.exponentialRampToValueAtTime(720*k,z+.045),O.frequency.exponentialRampToValueAtTime(480*k,z+.11),w(T(M(L,z,8e-4,.03,.8),"bandpass",1300*k,1.4),z,.05),w(T(M(L,z+.02,.015,.32,.16),"highpass",5200),z+.02,.4)},ee=(L,z,k,O=.3,Y=.2)=>{let N=gl(k),q=s.createGain();q.gain.setValueAtTime(0,z),q.gain.linearRampToValueAtTime(Y,z+.045),q.gain.setValueAtTime(Y*.85,z+O*.75),q.gain.linearRampToValueAtTime(0,z+O),q.connect(L),_("sine",N*.97,z,O+.02,q).frequency.linearRampToValueAtTime(N,z+.06),_("sine",N*3.02,z,O+.02,C(q,.05)),w(T(C(q,2.4),"bandpass",N,9),z,O),w(T(C(q,.22),"bandpass",2600,.6),z,O)},ce={ruhe:[[0,.12,2,3],[.17,.34,5,-2]],zwei:[[0,.2,5,3],[.3,.34,1,-4]],fuenf:[[0,.1,2],[.15,.1,4],[.3,.1,5],[.45,.1,4],[.6,.34,2,-5]],schreck:[[0,.24,8,15]],boah:[[0,.4,3,12]],tja:[[0,.12,2,1],[.2,.42,0,-6]],murmel:[[0,.1,0],[.16,.1,2],[.32,.1,0],[.48,.16,1,-2]],lies:[[0,.09,2],[.14,.09,4],[.28,.09,3],[.42,.16,5,2]],null:[[0,.5,2,-9]],null2:[[0,.13,4,1]],na:[[0,.24,0,7]],zack:[[0,.22,2,12]],hallo:[[0,.13,0,2],[.18,.13,4,5],[.36,.4,7,12]],huch:[[0,.2,7,15]],oh:[[0,.32,5,0]],ohoh:[[0,.18,5,5],[.28,.34,1,-1]],drei1:[[0,.24,5,7]],drei2:[[0,.28,7,10]],drei3:[[0,.16,9,9],[.2,.16,9,9],[.4,.55,12,14]],hicks:[[0,.09,6,19]]},ye=(L,z,k,O,Y,N)=>{L.frequency.setValueAtTime(z*2**(k/12),Y),L.frequency.exponentialRampToValueAtTime(z*2**(O/12),Y+N)},Re=(L,z,k,O,Y=.018)=>{let N=s.createGain();return N.gain.setValueAtTime(0,z),N.gain.linearRampToValueAtTime(O,z+Y),N.gain.setValueAtTime(O*.8,z+k*.7),N.gain.linearRampToValueAtTime(0,z+k),N.connect(L),N},Je=(L,z,k,O,Y)=>{L.frequency.setValueAtTime(O,z),L.frequency.exponentialRampToValueAtTime(Y,z+k*.4),L.frequency.exponentialRampToValueAtTime(O,z+k)},te={kroko:(L,z,k,O,Y)=>{let N=Re(L,z,k,.9,.03),q=T(N,"lowpass",300,5),re=T(C(N,.5),"peaking",1100,2);Je(q,z,k,230,1250),re.gain.value=8;let pe=_("sawtooth",73,z,k+.02,q),me=_("sawtooth",73,z,k+.02,q);pe.connect(re),ye(pe,73.4,O,Y,z,k),ye(me,73.9,O,Y,z,k),w(T(C(N,.05),"bandpass",700,1),z,k)},oma:(L,z,k,O,Y)=>{let N=Re(L,z,k,.5,.012),q=T(N,"bandpass",2300,2.2),re=T(N,"bandpass",1150,3),pe=_("square",600,z,k+.02,q);pe.connect(re);let me=560;pe.frequency.setValueAtTime(me*.7,z),pe.frequency.exponentialRampToValueAtTime(me*2**(O/12)*1.12,z+k*.3),pe.frequency.exponentialRampToValueAtTime(me*2**(Y/12),z+k);let Ke=_("sine",31,z,k+.02,C(pe.frequency,26));w(T(C(N,.3),"highpass",3e3),z,k),w(T(M(L,z+k,.01,.1,.1),"bandpass",2600,1),z+k,.12)},koenig:(L,z,k,O,Y)=>{let N=Re(L,z,k,.5,.008),q=T(N,"bandpass",1050,1.4),re=T(N,"bandpass",2700,2),pe=_("sawtooth",220,z,k+.02,q);pe.connect(re),ye(pe,196,O,Y,z,k);let me=_("square",42,z,k+.02,C(pe.frequency,11));w(T(C(N,.12),"bandpass",3600,.8),z,k),w(T(M(L,z,.001,.02,.3),"bandpass",1500,1),z,.03)}},ze={keller:(L,z)=>{let k=S(L,null,.05,0),O=Xe(k,L,z.d);w(T(O,"lowpass",240),L,z.d,f)},brumm:(L,z)=>{let k=_e(L,z,.012),O=s.createGain();O.connect(k),[100,200,300,500,700].forEach((Y,N)=>_(N>1?"square":"sine",Y,L,z.d,(()=>{let q=s.createGain();return q.gain.value=[1,.55,.12,.05,.03][N],q.connect(O),q})())),(z.verlauf||[]).forEach(([Y,N])=>O.gain.setTargetAtTime(N,t+Y,.012))},bahn:(L,z)=>{let k=_e(L,z,.05);for(let O=0;O<z.d;O+=.34)[0,.075].forEach(Y=>{F(k,L+O+Y,900+130*(Y>0),.05,.05),w(T(M(k,L+O+Y,.002,.05,.12),"bandpass",420,2),L+O+Y,.07)})},fussball:(L,z)=>{let k=_e(L,z,.012);w(T(T(k,"bandpass",900,.7),"highpass",400),L,z.d,f,2.4)},waesche:(L,z)=>{let k=_e(L,z,.06);for(let O=0;O<z.d;O+=1.2)w(T(M(k,L+O,.2,.5,.5),"lowpass",500),L+O,.8,f),V(k,L+O+.5,60,.25,.15)},strasse:(L,z)=>{let k=_e(L,z,.07);w(T(k,"bandpass",520,.5),L,z.d,f,1.5);for(let O=0;O<6;O++){let Y=L+c(.1,z.d-.3),N=c(3100,4300);for(let q=0;q<3;q++)_("sine",N,Y+q*.09,.07,M(k,Y+q*.09,.01,.05,.22)).frequency.linearRampToValueAtTime(N*1.18,Y+q*.09+.05)}},laken:(L,z)=>{let k=S(L,z.ort,.5);Z(k,L,.85,500,1700,.3);for(let O=0;O<9;O++)F(k,L+.05+O*.075+c(0,.03),c(1900,2700),.025,.05)},plopp:(L,z)=>{let k=S(L,z.ort,.5);_("sine",170,L,.2,M(k,L,.004,.13,.5)).frequency.exponentialRampToValueAtTime(z.ab?90:430,L+.11),Z(k,L,.18,700,1500,.12)},pappe:(L,z)=>{let k=S(L,z.ort,1.1,.8);V(k,L,72,.85,.22),w(T(M(k,L,.001,.11,.8),"bandpass",950,.7),L,.16),w(T(M(k,L+.012,.002,.22,.25),"bandpass",380,1.4),L,.3),[.16,.31,.43].forEach((O,Y)=>w(T(M(k,L+O,.002,.05,.16/(Y+1)),"bandpass",700,1),L+O,.07))},seil:(L,z)=>{let k=S(L,z.ort,.3);for(let O=0;O<12;O++)w(T(M(k,L+O*.027,.001,.018,.3),"bandpass",1500+O*60,5),L+O*.027,.03)},kelle:(L,z)=>{let k=S(L,z.ort,.5);Z(k,L+.02,.2,500,2300,.35),F(k,L+.24,300,.07,.07),w(T(M(k,L+.24,.001,.05,.45),"bandpass",1300,2),L+.24,.07)},flacker:(L,z)=>{let k=S(L,z.ort,.15);for(let O=0;O<5;O++)w(T(M(k,L+c(0,.07),5e-4,.012,c(.2,.6)),"highpass",2600),L,.1);F(k,L,3100,.03,.05)},kram:(L,z)=>{let k=S(L,z.ort,.4);for(let O=0;O<6;O++){let Y=L+O*.04+c(0,.02);w(T(M(k,Y,.002,.04,.3),"bandpass",c(500,1400),2),Y,.05)}},matsch:(L,z)=>{let k=S(L,z.ort,.4);for(let O=0;O<3;O++){let Y=L+O*.05;_("sine",c(260,420),Y,.06,M(k,Y,.004,.045,.3)).frequency.exponentialRampToValueAtTime(130,Y+.05)}},wurf:(L,z)=>Z(S(L,z.ort,.7),L,.34,450,2600,.5),platsch:(L,z)=>{let k=S(L,z.ort,1.1,.7);V(k,L,95,.7,.13),w(T(M(k,L,.001,.12,.8),"lowpass",1800),L,.16);for(let O=0;O<16;O++){let Y=L+.02+c(0,.3)*o(),N=c(300,1300);_("sine",N,Y,.05,M(k,Y,.002,.035,.16)).frequency.exponentialRampToValueAtTime(N*1.7,Y+.035)}for(let O=0;O<4;O++){let Y=L+.55+O*.33+c(0,.1);_("sine",900,Y,.05,M(k,Y,.001,.04,.05)).frequency.exponentialRampToValueAtTime(1500,Y+.04)}},beben:(L,z)=>{let k=S(L,z.ort,.5);for(let O=0;O<z.d/.032;O++){let Y=O*.032/z.d;F(k,L+O*.032+c(0,.006),380+Y*190,.025+.09*Y*Y,.05)}},knall:(L,z)=>{let k=S(L,z.ort,1.1,.9);V(k,L,110,.9,.16),w(T(M(k,L,6e-4,.07,1),"highpass",900),L,.1),w(T(M(k,L+.05,.1,1.1,.12),"bandpass",5200,.8),L+.05,1.4)},deckel:(L,z)=>{let k=S(L,z.ort,.5);Z(k,L,.7,300,1100,.4);for(let O=0;O<3;O++)_("triangle",1250,L+.1+O*.2,.16,M(k,L+.1+O*.2,.03,.11,.05)).frequency.linearRampToValueAtTime(1540,L+.24+O*.2)},scheppern:(L,z)=>{let k=S(L,z.ort,.9,1);[311,498,742,1130,1617,2240,3105].forEach((O,Y)=>[0,1.7].forEach(N=>_("sine",O+N*(1+Y*.3),L,2.2/(1+Y*.35),M(k,L,.001,1.9/(1+Y*.4),.2/(1+Y*.45))))),w(T(M(k,L,.001,.04,.6),"bandpass",2400,1),L,.06)},klopf:(L,z)=>{let k=S(L,z.ort,.7);V(k,L,130,.6,.09),w(T(M(k,L,.001,.04,.5),"bandpass",620,2),L,.06)},pfoten:(L,z)=>{let k=S(L,z.ort,.5);for(let O=0,Y=0;O<z.d;O+=.068+.05*(O/z.d)**2,Y++)w(T(M(k,L+O,.001,.018,.3+.1*(Y%2)),"bandpass",2300+500*(Y%3),3),L+O,.03),V(k,L+O,190,.09,.03)},wecker:(L,z)=>{let k=S(L,z.ort,z.fern?1.3:2.2,.7),O=T(k,"lowpass",z.fern?2300:3400,.6),Y=T(O,"peaking",420,1);Y.gain.value=7;for(let N=0,q=0;N<z.d;N+=.0545,q++)[1,2.41,3.88,5.3].forEach((re,pe)=>_("sine",(q%2?1180:1310)*re,L+N,.2,M(Y,L+N,.001,.16/(1+pe*.5),.17/(1+pe*.9))));w(T(M(Y,L,.02,z.d,.12),"bandpass",160,1.4),L,z.d)},wuff:(L,z)=>{let k=S(L,z.ort,.6),O=M(k,L,.012,.13,.5),Y=T(O,"bandpass",900,1.2),N=_("sawtooth",300,L,.16,Y);N.frequency.linearRampToValueAtTime(620,L+.05),N.frequency.exponentialRampToValueAtTime(330,L+.15)},stimme:(L,z)=>{let k=S(L,z.ort,(z.g||.8)*.85,.4);ce[z.wort].forEach(([O,Y,N,q=N-2])=>te[z.wer](k,L+O,Y,N,q))},punkte:(L,z)=>{let k=z.takt||.3;if(!z.n){let N=x.gain;N.setValueAtTime(1,L),N.linearRampToValueAtTime(1e-4,L+.05),N.setValueAtTime(1e-4,L+.62),N.linearRampToValueAtTime(1,L+.95);let q=E(L,[1.5,3,-3],.34,1.6);_("sine",780,L+.3,.09,M(q,L+.3,.001,.07,.7)).frequency.exponentialRampToValueAtTime(1650,L+.355);return}let O=S(L,z.ort,z.wer==="koenig"?.75:1.15,.8);for(let N=0;N<z.n;N++){let q=L+N*k;z.wer==="koenig"?oe(O,q,1+N*.16):z.wer==="oma"?[2350,5230,8100].forEach((re,pe)=>_("sine",re*(1+N*.06),q,.9,M(O,q,8e-4,.7/(1+pe),.22/(1+pe*1.4)))):$(O,q,1-N*.06,.9+N*.15)}let Y=L+z.n*k;if(z.wer==="kroko")for(let N=0;N<5;N++)F(O,Y-k+.05+N*.034,1500+N*90,.05/(N+1),.03);if(z.wer==="koenig")for(let N=0;N<z.n;N++)[0,.19,.3,.36,.395].forEach((q,re)=>F(O,Y+.1+N*.17+q,3300+N*280,.07/(1+re*.6),.06))},auslauf:(L,z)=>{let k=S(L,z.ort,.5,.8),O=0,Y=.15;for(let N=0;O<1.25;N++)F(k,L+O,640+N%2*85+N*5,.085*(1-O/1.9),.055),w(T(M(k,L+O,.001,.025,.12),"bandpass",2100,1.5),L+O,.04),O+=Y,Y=Math.max(.021,Y*.9)},flaschen:(L,z)=>{let k=S(L,[2.4,1,-1],(z.g||.7)*1.6,.7),O=60/(z.bpm||150);z.noten.forEach(([Y,N,q=.5])=>[].concat(N).forEach(re=>ee(k,L+Y*O+c(0,.012),re,q*O,.16)))},noten:(L,z)=>{let k=S(L,[-1,2,-5],(z.g||.75)*2.1,.7),O=60/(z.bpm||132);(z.klavier||[]).forEach(([Y,N,q=.8])=>[].concat(N).forEach(re=>P(k,L+Y*O+c(0,.012),re,q,.2))),(z.kamm||[]).forEach(([Y,N,q=.5])=>I(k,L+Y*O,N,q*O,.13)),(z.dose||[]).forEach(([Y,N=520,q=.12])=>F(k,L+Y*O+c(0,.008),N,q,.14)),(z.trommel||[]).forEach(Y=>V(k,L+Y*O,78,.4,.16))}},Xe=(L,z,k)=>{let O=s.createGain();return O.gain.setValueAtTime(0,z),O.gain.linearRampToValueAtTime(1,z+.25),O.gain.setValueAtTime(1,Math.max(z+.25,z+k-.35)),O.gain.linearRampToValueAtTime(0,z+k),O.connect(L),O},_e=(L,z,k)=>{let O=s.createGain(),Y=s.createStereoPanner();O.connect(Y),Y.connect(x);let N=Math.max(2,Math.ceil(z.d*24)),q=new Float32Array(N),re=new Float32Array(N);for(let pe=0;pe<N;pe++){let me=pe/(N-1)*z.d,Ke=b(z.ort,z.t+me);q[pe]=k*(z.g||1)*Ke.g*Qc(me/.3,0,1)*Qc((z.d-me)/.3,0,1),re[pe]=Ke.pan}return O.gain.setValueCurveAtTime(q,L,z.d),Y.pan.setValueCurveAtTime(re,L,z.d),O};return e.filter(L=>L.t<a).forEach(L=>{if(!ze[L.art])throw new Error("Unbekanntes Tonereignis: "+L.art);ze[L.art](Math.max(s.currentTime,t+L.t),L.d&&L.t+L.d>a?{...L,d:a-L.t}:L)}),m}var jc=[[1,2.4,"Willkommen im Keller."],[2.8,4.1,"Also \u2026 im Gericht."],[5,6.2,"Das ist eure Jury."],[6.7,7.8,"Richter Kroko."],[8.2,9.2,"Oma Gerda."],[9.7,10.8,"Und K\xF6nig Kurt."],[11.8,13.4,"Alle drei haben Geschmack."],[14,15.3,"Nur leider keinen guten."],[16.2,18.8,"Jeder von euch schreibt einen Satz ins Handy."],[19.8,22.4,"Die Jury gibt daf\xFCr null bis drei Punkte."],[23,23.8,"Und warum?"],[25.2,26.4,"Sagt sie euch nicht."],[27.2,30.6,"Denn jede Puppe hat eine geheime, v\xF6llig bescheuerte Regel."],[31.2,33.2,"Vielleicht liebt Kroko den Buchstaben K."],[33.9,35.8,"Vielleicht hasst Oma Satzzeichen."],[36.5,37.4,"Und K\xF6nig Kurt \u2026"],[38,39.6,"will einfach nur angeschrien werden."],[41.6,44.4,"Findet ihre Regeln heraus, bevor die anderen es tun."],[45,48,"Und seid lustig! Denn den besten Satz w\xE4hlt ihr selbst."],[48.8,49.9,"Also: Handys raus."],[50.4,51.2,"Gehirn aus."],[52.6,54.2,"Das ist: Die Jury \u2026"],[55,55.9,"spinnt!"]];var js="K\xE4sekuchen klaut keiner.",rx=[["D",-3.35,3.72,.62,.78,"#D9C48E","#1B1613"],["I",-2.78,3.66,.44,.8,"#E9E2CE","#7A160C"],["E",-2.2,3.74,.6,.76,"#5B7A62","#F2EBD6"],["J",-1.05,3.62,.92,1.14,"#A8281C","#F6EDD6"],["U",-.02,3.7,.96,1.1,"#E9E2CE","#1B1613"],["R",1.02,3.6,.94,1.16,"#D7A93C","#1B1613"],["Y",2.06,3.68,.98,1.12,"#2C4A5E","#F2EBD6"],["S",-2.95,2.3,1.1,1.4,"#E9E2CE","#A8281C"],["P",-1.78,2.22,1.06,1.44,"#5B7A62","#F6EDD6"],["I",-.8,2.32,.72,1.4,"#D7A93C","#1B1613"],["N",.2,2.2,1.12,1.42,"#A8281C","#F6EDD6"],["N",1.4,2.3,1.1,1.38,"#D9C48E","#2C4A5E"],["T",2.55,2.24,1.08,1.44,"#23262B","#E9C868"]],eh=class{constructor(e){let t=di(),n=e.sz;this.b=e;let i=new Ct({color:"#8A6A45",roughness:1});this.schilder=rx.map(([r,a,l,o,c,h,g],u)=>{let p=new De,f=(S,E,_)=>new he(S*o/2+(ie(_+u*9)-.5)*.09,E*c/2+(ie(_+u*9+4)-.5)*.09),x=new tn([f(-1,-1,1),f(1,-1,2),f(1,1,3),f(-1,1,4)]),d=320,m=Math.round(320*c/o),v=zt(d,m,S=>{S.fillStyle=h,S.fillRect(0,0,d,m);for(let _=0;_<420;_++)S.fillStyle=`rgba(${_%2?"255,245,215":"60,40,18"},${ie(_+u*3)*.1})`,S.fillRect(ie(_*1.7+u)*d,ie(_*3.1+u)*m,2+ie(_)*16,1.6);Ai(S,d,m,5,u*7),S.strokeStyle="rgba(30,18,8,.35)",S.lineWidth=7,S.strokeRect(5,5,d-10,m-10),S.save(),S.translate(d/2,m/2),S.rotate((ie(u+60)-.5)*.12),S.fillStyle=g,S.textAlign="center",S.textBaseline="middle";let E=Math.min(m*.98,d*1.2);S.font=`400 ${E}px ${Gt}`,S.fillText(r,0,m*.04,d*.86),S.globalAlpha=.55,S.fillText(r,2.5,m*.04+1.5,d*.86),S.restore()}),y=st(v);y.repeat.set(1/o,1/c),y.offset.set(.5,.5);let b=new Oe({map:y,roughness:u%3===2?.45:.9,clearcoat:u%3===2?.3:0});return p.add(U(new Sn(x,{depth:.045,bevelEnabled:!1}),[b,i])),[-.3,.3].forEach((S,E)=>p.add(U(ht([H(S*o,c*.42,.03),H(S*o*.9,2,.02),H(S*o*.8+(E?.02:-.02),6,0)],.011,10,5),t.garn("#B9A57C")))),p.visible=!1,n.add(p),{g:p,x:a,y0:l,z:2.35+u%2*.09,y:new gt(6,95,8.5),rz:new gt(0,34,2.3),ry:new gt(0,26,3.2)}});{let r=this.handy=new De,a=Wi(512,1024),l=a.getContext("2d");l.strokeStyle="#17120D",l.lineWidth=26,l.strokeRect(20,20,472,984),Ai(l,512,1024,9,71),r.add(U(new Tn(1.52,2.9,.2,5,.09),new Oe({color:"#2B2622",roughness:.8}),0,0,-.02)),r.add(U(new Tn(1.44,2.82,.06,4,.03),new Oe({map:st(a),roughness:.95}),0,0,.085)),this.schirmC=zt(640,1080),this.schirmT=st(this.schirmC),r.add(U(He(new kt(1.2,2.02,24,30),o=>{o.z=.012*Math.sin(o.x*5+o.y*3)+.008*Math.sin(o.y*9)}),new Oe({map:this.schirmT,roughness:.75,emissive:"#FFFFFF",emissiveMap:this.schirmT,emissiveIntensity:.16}),0,.16,.135)),[-.38,0,.38].forEach((o,c)=>{let h=U(He(new Ye(.13,.15,.05,42),g=>{let u=Math.atan2(g.z,g.x),p=1+(g.y<0?.05*Math.cos(u*21):0);g.x*=p,g.z*=p}).rotateX(ge/2),c===1?new Oe({color:"#A8281C",roughness:.35,clearcoat:.5}):t.blech,o,-1.16,.14);h.rotation.z=c,r.add(h)}),r.add(U(new Ye(.055,.055,5,16),t.loeffel,.1,-3.8,-.08)),r.add(U(ht([H(.55,1.4,0),H(.6,1.75,.02),H(.52,2.05,0)],.03,14,8),t.draht)),r.visible=!1,n.add(r),this.hy=new gt(-5.2,70,10),this.hrz=new gt(0,40,3),this.tippe("")}this.karten=[["Richter Kroko","hat immer recht, meistens Hunger","#5B7A62",-1.5],["Oma Gerda","h\xF6rt nur, was sie h\xF6ren will","#A8281C",1.18],["K\xF6nig Kurt","hat die Krone selbst gebastelt","#2C4A5E",1.5]].map(([r,a,l,o],c)=>{let h=new De,g=1024,u=384,p=2.05,f=.77,x=zt(g,u,v=>{v.drawImage(Wi(g,u),0,0),Ai(v,g,u,10,90+c*5),v.fillStyle=l,v.save(),v.translate(g/2,128),v.rotate(-.012),v.fillRect(-470,-92,940,176),v.fillStyle="#F6EDD6",v.textAlign="center",v.textBaseline="middle",v.font=`400 136px ${Gt}`,v.fillText(r,0,4,880),v.restore(),v.fillStyle="#120E0A",v.textAlign="center",v.textBaseline="middle",v.font=`400 76px ${Gt}`,v.fillText(a,g/2,296,g-60)}),d=(v,y,b)=>new he(v*p/2+(ie(b+c*7)-.5)*.06,y*f/2+(ie(b+c*7+3)-.5)*.06),m=st(x);return m.repeat.set(1/p,1/f),m.offset.set(.5,.5),h.add(U(new Sn(new tn([d(-1,-1,1),d(1,-1,2),d(1,1,3),d(-1,1,4)]),{depth:.04,bevelEnabled:!1}),[new Oe({map:m,roughness:.93}),i])),h.add(U(new Ye(.03,.03,2.4,10),t.loeffel,.1,-1.4,-.02)),h.visible=!1,n.add(h),{g:h,x:o,y:new gt(-2.4,110,10),rz:new gt(0,60,4)}});{let r=new tn;r.moveTo(0,-.36),r.bezierCurveTo(-.62,.06,-.42,.5,0,.2),r.bezierCurveTo(.42,.5,.62,.06,0,-.36);let a=new Sn(r,{depth:.06,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:14});this.herzen=[-3.25,-2.2,-1.15,-.05,1,2.1,3.2].map((l,o)=>{let c=new De;return c.add(U(a,t.filz(["#D8402F","#E46A54","#C22F3A","#E46A54","#D8402F","#CE4A55","#E46A54"][o]))),c.add(U(new Ye(.028,.028,3.4,10),t.loeffel,0,-1.9,.02)),c.scale.setScalar(.82+ie(o)*.3),c.visible=!1,n.add(c),{g:c,x:l,i:o,y:new gt(-3.4,90,9),auf:.28+ie(o+3)*.42}})}}karte(e,t=!0){let n=this.karten[e];t?(n.g.visible=!0,n.y.x=-2.2,n.y.z=0,n.rz.v=e%2?-7:7):n.y.z=-2.4}tippe(e,t=!1){let n=this.schirmC.getContext("2d"),i=640,r=1080;n.fillStyle="#EFE7D2",n.fillRect(0,0,i,r);for(let l=0;l<300;l++)n.fillStyle=`rgba(120,92,50,${ie(l+2)*.07})`,n.fillRect(ie(l*1.9)*i,ie(l*3.7)*r,6+ie(l)*40,2);n.fillStyle="#7A160C",n.textAlign="center",n.textBaseline="middle",n.font=`400 66px ${Gt}`,n.fillText("Was ist passiert?",i/2,92,i-60),n.strokeStyle="#1B1613",n.lineWidth=8,n.strokeRect(44,170,i-88,560),n.fillStyle="#12100E",n.textAlign="left",n.font=`400 104px ${Gt}`;let a=[""];e.split(" ").forEach(l=>{let o=a[a.length-1],c=o?o+" "+l:l;n.measureText(c).width>i-150?a.push(l):a[a.length-1]=c}),a.forEach((l,o)=>n.fillText(l,76,262+o*122,i-140)),t||n.fillRect(84+Math.min(i-160,n.measureText(a[a.length-1]).width),214+(a.length-1)*122,9,96),n.fillStyle=t?"#5B7A62":"#1B1613",n.fillRect(90,810,i-180,150),n.fillStyle="#F6EDD6",n.textAlign="center",n.font=`400 72px ${Gt}`,n.fillText(t?"Abgeschickt!":"Abschicken",i/2,890,i-210),this.schirmT.needsUpdate=!0}handyHer(e=1.42){this.handy.visible=!0,this.hy.z=e,this.hrz.v=1.4}handyWeg(){this.hy.z=-5.2}herzenHoch(e){this.herzen.forEach(t=>{e&&(t.g.visible=!0),t.y.z=e?t.auf:-3.4})}schild(e,t=0){let n=this.schilder[e];n.g.visible=!0,n.y.x=5.4,n.y.v=-9,n.y.z=0,n.rz.v=(ie(e+20)-.5)*5,n.ry.x=t}titel(){this.schilder.forEach(e=>{e.g.visible=!0,e.y.x=e.y.z=e.y.v=0})}raeume(){this.karten.forEach((e,t)=>this.karte(t,!1)),this.schilder.forEach(e=>{e.y.z=6}),this.handyWeg(),this.herzenHoch(!1)}schritt(e){this.hy.schritt(e),this.hrz.schritt(e),this.hy.z<-5&&this.hy.x<-5&&(this.handy.visible=!1),this.karten.forEach(t=>{t.g.visible&&(t.y.schritt(e),t.rz.schritt(e),t.y.z<-2&&t.y.x<-2&&(t.g.visible=!1))}),this.schilder.forEach(t=>{t.g.visible&&(t.y.schritt(e),t.rz.v+=t.y.v*e*.25*(t.x<0?1:-1),t.rz.schritt(e),t.ry.schritt(e),t.y.z>5&&t.y.x>5.5&&(t.g.visible=!1))}),this.herzen.forEach(t=>{t.g.visible&&(t.y.schritt(e),t.y.z<-3&&t.y.x<-3.2&&(t.g.visible=!1))})}stelle(e){this.handy.position.set(.12,this.hy.x+(rt(e*.8,2)-.5)*.05,2.75),this.handy.rotation.set(-.04,.05+(rt(e*.5,6)-.5)*.06,-.03+this.hrz.x*.1),this.schilder.forEach((t,n)=>{t.g.visible&&(t.g.position.set(t.x,t.y0+t.y.x,t.z),t.g.rotation.set(0,t.ry.x+(rt(e*.4,n)-.5)*.1,(ie(n+40)-.5)*.07+t.rz.x*.12+(rt(e*.3,n+9)-.5)*.02))}),this.karten.forEach((t,n)=>{t.g.visible&&(t.g.position.set(t.x,.36+t.y.x,1.72),t.g.rotation.set(-.05,0,[.035,-.03,.025][n]+t.rz.x*.05+(rt(e*.6,n+30)-.5)*.02))}),this.herzen.forEach(({g:t,x:n,i,y:r})=>{if(!t.visible)return;let a=e*(6.2+ie(i)*1.6)+i*1.9;t.position.set(n*1.12+Math.sin(a*.5)*.05,r.x+Math.abs(Math.sin(a*.5))*.2-.1,2.1+i%2*.2),t.rotation.set(0,Math.sin(a*.25+i)*.3,Math.sin(a*.5+i)*.16)})}},ax={d:[38,33,[57,62,65]],g:[43,38,[58,62,67]],a:[45,40,[57,61,67]],b:[46,41,[58,62,65]]},ox={d:[[0,74,.5],[.5,77,.5],[1,81,.9],[2,80,.5],[2.5,81,.5],[3,77,.9]],g:[[0,79,.5],[.5,82,.5],[1,79,.4],[1.5,77,.4],[2,74,1.4]],a:[[0,76,.5],[.5,79,.5],[1,82,.9],[2,81,.4],[2.5,79,.4],[3,76,.4],[3.5,73,.4]],b:[[0,74,.5],[1,77,.4],[1.5,77,.4],[2,82,.9],[3,81,.8]],e:[[0,74,.5],[1,73,.5],[2,74,1.2]]};function er(s,e,t,{lied:n=!0,leise:i=!1,g:r=.5}={}){[...t].forEach((a,l)=>{let[o,c,h]=ax[a==="e"?"d":a],g=i?[[0,o,.5],[1.5,o+12,.3],[2,c,.5],[3,o+11,.3],[3.5,o+12,.3]]:[[0,o,.5],[1,h,.22],[2,c,.5],[3,h,.22]];s.L(e+l*2,"noten",null,{bpm:120,g:r,klavier:g,dose:i?[[1,1500,.05],[3,1500,.05]]:[[1,760,.07],[3,760,.07],[3.5,980,.05]],kamm:n?ox[a]:[]})})}function wd(s,{TOTALE:e,NAH:t,RUHE:n,HALTEN:i}){let r={p:[.35,1.95,17.4],z:[-.05,2.18,0],scharf:[-.2,2.8,2.3],f:20.6,blende:2.6},a={p:[.4,1.5,13.2],z:[.05,1.72,0],f:19.5,blende:2.2};s.prototype.intro=!0,s.INTRO={TEXT:jc,DAUER:60},s.prototype.introBauen=function(){let l=this.b;this.req=new eh(l),l.mehr={schritt:o=>this.req.schritt(o),stelle:o=>this.req.stelle(o)},l.verraumen()},s.prototype.introEnde=function(){let l=this.b;l.auf.x=l.auf.z=1,l.kam=[{t:l.t,...r}],this.ruhe(),l.puppen.forEach(o=>{o.p.y.x=0}),this.tafelHoch(),this.req.titel(),this.los(.5)},s.prototype.p_intro=function(l){if(l.start&&Date.now()-l.start>4e3)return this.introEnde();let o=this.b,c=this.req,[h,g,u]=o.puppen,p=o.puppen;this.tafelHoch(),this.kellenWeg(),o.deckel.visible=!1,o.auf.x=o.auf.z=0,p.forEach(x=>{x.p.y.x=-2.7,x.z({...n,y:-2.7})}),jc.forEach(([x,d,m])=>{this.T(x,()=>this.untertitel&&this.untertitel(m)),this.T(d+.35,()=>this.untertitel&&this.untertitel("",m))});let f=[-1.5,1,2.45];o.kam=[{t:o.t,p:[.2,1.9,13.4],z:[-.5,2,0],scharf:f,f:20,blende:2}],this.fahrt(.4,3.8,{p:[.45,1.65,15],z:[.1,1.9,0],scharf:f,f:20.5,blende:2.4}),o.strom.x=o.strom.z=.03,o.himmel.x=o.himmel.z=.25,[[.45,.7],[.52,.1],[.66,.85],[.74,.3],[.9,1]].forEach(([x,d])=>this.T(x,()=>{o.strom.z=d})),this.T(1.1,()=>{o.himmel.z=1,o.pendel.v+=.35}),this.L(.45,"flacker",[-3.45,4.1,1.1]),this.L(.66,"flacker",[-3.45,4.1,1.1]),this.L(2.45,"klopf",[2.4,.5,0]),this.L(2.6,"kram",1),this.T(2.3,()=>{h.p.x.x=h.p.x.z=2.72,h.z({y:.3,nick:.05})}),this.T(2.45,()=>{o.auf.v+=.5}),this.reihe(h,[3,{dreh:.5}],[3.35,{dreh:-.45}],[3.7,{dreh:.1,braueH:1.4}],[3.95,{y:-2.7}]),this.L(3.95,"plopp",1,{ab:!0}),this.T(4.6,()=>{h.p.x.x=h.p.x.z=0}),this.modStimme("intro")&&(this.modHer(.12,-1.5,{y:-.12}),this.K(.15,"mikro",1.3),this.modTut([.2,{lx:.2,ly:.85,lz:.95,dreh:.1,nick:.12}],[.35,{lx:.28,ly:.92}],[.5,{lx:.18,ly:.84}],[.65,{lx:.27,ly:.92}],[.85,{lx:-.62,ly:.02,lz:.5,nick:0,dreh:0,braueH:.6}],[2.55,{nick:.12,roll:.08,braueH:.1}],[3.15,{dreh:.75,roll:0}],[3.75,{dreh:0,nick:.04}],[4.6,{dreh:.55,lx:-.1,ly:.7,lz:.9}],[5.6,{dreh:.3,ly:.8}],[6.2,{dreh:0,ly:.02,lx:-.62}]),this.modWeg(6.3),this.modHer(13.55,1.36,{y:-.3,dreh:-.1,roll:-.1}),this.modTut([14,{lx:-.34,ly:.78,lz:.92,nick:.05}],[15.2,{lx:-.62,ly:.02,lz:.5}]),this.modWeg(15.45),this.modHer(48.45,-1.75,{y:-.1}),this.modTut([49,{lx:-.2,ly:.8,lz:.9,dreh:.4}],[50.3,{dreh:0,lx:-.5,ly:.95,lz:.3}],[51,{ly:.02,lx:-.62,nick:.3}]),this.modWeg(51.4),this.modHer(56.65,0,{y:-.32,braue:.25,braueH:-.2}),this.modTut([57,{nick:.12}],[57.85,{nick:-.12,braue:0,braueH:1.2}]),this.modWeg(58.5)),this.T(4.3,()=>{o.auf.z=1}),this.L(4.3,"laken",[0,.1,1]),this.fahrt(4.3,1.6,{...a,scharf:f}),er(this,4.5,"dga",{g:.42}),er(this,10.5,"dg",{g:.4}),this.schnitt(6.5,t[0]),this.T(6.55,()=>h.z({y:0,maul:.9,nick:-.12,braueH:.7}).stoss({y:5,neig:1.6})),this.L(6.55,"plopp",0),this.reihe(h,[6.8,{maul:.05}],[7.05,{nick:.06,dreh:.28,braue:.3}],[7.5,{dreh:0,braueH:1}]),this.schnitt(8,t[1]),this.T(8.05,()=>g.z({y:0,dreh:-1.1}).stoss({y:4.4,neig:-1})),this.L(8.05,"plopp",1),this.reihe(g,[8.55,{dreh:-.7,nick:-.1}],[8.95,{dreh:.05,braueH:.9,maul:.25}],[9.25,{maul:.02,braueH:.2}]),this.schnitt(9.5,t[2]),this.T(9.55,()=>u.z({y:.22,maul:.5,nick:-.2,braueH:1}).stoss({y:5.6,roll:2})),this.L(9.55,"plopp",2),this.reihe(u,[9.8,{y:0,maul:.02}],[10.2,{lx:-.92,ly:1.05,roll:-.12}],[10.45,{lx:-.74}],[10.65,{lx:-1}],[10.95,{lx:-.6,ly:.06,roll:0}]),this.sagt(10.85,2,"Hallo!","hallo",.8,.55),[6.95,8.4,9.95].forEach((x,d)=>{this.T(x,()=>c.karte(d)),this.L(x+.05,"kelle",d)}),[8,9.5,11.45].forEach((x,d)=>this.T(x,()=>{c.karten[d].y.x=-2.4,c.karte(d,!1)})),this.fahrt(11.4,.1,a),this.schnitt(11.45,a),[h,g,u].forEach((x,d)=>{this.reihe(x,[11.9+d*.16,{nick:-.24,braueH:.5,dreh:[.35,0,-.35][d]}],[12.4+d*.16,{nick:.08}],[12.75+d*.16,{nick:-.16}],[13.3+d*.1,{nick:0}]),this.reihe(x,[14.75+d*.14,{dreh:[.12,0,-.12][d],nick:.12,braue:.55,braueH:-.7,maul:.02}])}),this.fahrt(13.5,.4,{...a,scharf:[1,1.2,1.6]}),this.fahrt(14.6,1.3,{p:[.2,1.3,11.4],z:[.02,1.35,0],scharf:[1,1.2,1.5],f:18.5,blende:2}),this.L(15.45,"stimme",0,{wer:"kroko",wort:"tja",g:.5}),er(this,16,"dba",{g:.34}),this.T(15.75,()=>{c.tippe(""),c.handyHer(),p.forEach(x=>x.z({...n}))}),this.schnitt(16,{p:[.75,1.72,10.4],z:[.12,1.52,2.75],scharf:[.12,1.5,2.9],f:23.5,zu:.012,blende:1.5}),this.L(15.8,"plopp",[.1,0,2.5]),[...js].forEach((x,d)=>{let m=16.5+d*.083+(js[d-1]===" "?.05:0);this.T(m,()=>{c.tippe(js.slice(0,d+1)),c.hrz.v+=d%2?.1:-.1}),this.L(m,"noten",null,{bpm:60,g:.22,dose:[[0,2100+ie(d)*900,.06]]})}),this.T(18.95,()=>{c.tippe(js,!0),c.hrz.v+=.9}),this.L(18.95,"klopf",[.1,1,2.5]),this.T(19.2,()=>c.handyWeg()),this.schnitt(19.45,e),this.T(19,()=>{o.schreibe(js,""),o.tf.y.x=4.4}),this.T(19.55,()=>{o.tf.y.z=0,o.tf.rz.v=.5}),this.T(19.9,()=>{o.wackel.v+=2.4,o.tf.rx.v=1.2,o.pendel.v+=.3}),this.L(19.55,"seil",[-.4,3.3,.5]),this.L(19.92,"pappe",[-.4,3.3,.5]),p.forEach((x,d)=>this.reihe(x,[19.95,{nick:-.24,dreh:[.45,0,-.4][d],braueH:.5}],[20.6,{nick:0}])),[[20.9,0,3],[21.45,1,0],[22,2,2]].forEach(([x,d,m])=>{this.kelle(x,d,m,{dreh:0,nick:m?-.06:.1,maul:m>1?.7:.1,braueH:m?.8:-.5}),this.T(x+.4,()=>p[d].z({maul:.02}))}),this.L(23.75,"punkte",[0,1,0],{wer:"oma",n:0}),this.fahrt(23.7,2.2,{p:[.15,1.35,11.6],z:[0,1.42,0],f:19,blende:2}),p.forEach((x,d)=>this.reihe(x,[23.6,{dreh:[.05,0,-.05][d],nick:.02,maul:.02,braueH:0,braue:0}])),this.reihe(u,[24.4,{dreh:-.75}],[24.95,{dreh:-.05}]),this.reihe(g,[26.55,{nick:.1,braueH:.6}],[26.8,{nick:0,braueH:0}]),this.T(26.6,()=>{this.kellenWeg(),p.forEach(x=>x.z({...n}))}),this.tafelHochBei(26.6),er(this,27.5,"dgad",{lied:!1,leise:!0,g:.5}),this.fahrt(26.7,.9,e),this.T(27.35,()=>{this.zensiert(),o.tf.y.x=4.4,o.tf.y.z=0,o.tf.rz.v=-.6}),this.L(27.35,"seil",[-.4,3.3,.5]),this.T(27.7,()=>{o.wackel.v+=2.4,o.pendel.v+=.3}),this.L(27.72,"pappe",[-.4,3.3,.5]),p.forEach((x,d)=>this.reihe(x,[28,{nick:-.2,dreh:[.5,0,-.45][d]}],[29.2+d*.15,{dreh:[-.5,.5,.5][d],nick:.08,braueH:.8,y:-.12}],[30.2,{dreh:0,y:0,nick:0,braueH:0}])),this.T(31.03,()=>{this.tafelHoch(),o.tf.y.x=4.4}),this.schnitt(31.05,t[0]),this.reihe(h,[31.1,{nick:.05,braueH:.3}],[32.3,{maul:.8,nick:-.2,braueH:1.3,lx:-.92,ly:.95,rx:.92,ry:.95}],[32.55,{maul:.1}],[32.75,{maul:.85}],[33,{maul:.1}],[33.2,{maul:.8}],[33.45,{maul:.02,lx:-.6,ly:.06,rx:.6,ry:.06,nick:0}]),this.T(32.3,()=>o.blase(h,"K! K! K!",1.25)),this.L(33.3,"stimme",0,{wer:"kroko",wort:"boah",g:.55}),this.schnitt(33.75,t[1]),this.reihe(g,[33.8,{dreh:0,nick:.04}],[35,{dreh:-.45,braue:.5,braueH:-.6}],[35.25,{dreh:.45}],[35.5,{dreh:-.4}],[35.75,{dreh:.35}],[36,{dreh:0,nick:.1}]),this.T(34.7,()=>o.blase(g,"?!.,;",1.3)),this.L(35.95,"stimme",1,{wer:"oma",wort:"null2",g:.55}),this.schnitt(36.35,t[2]),this.reihe(u,[36.4,{dreh:.3,nick:-.05}],[37.5,{dreh:0,nick:.06,roll:.1}],[38.6,{roll:0,nick:0,braueH:.4}]),this.schnitt(39.95,{p:[.5,1.5,14.8],z:[-.35,1.6,0],f:19.6,blende:2.3}),this.reihe(h,[39.95,{dreh:1,maul:1,nick:-.1,x:.12}],[40.7,{maul:.02,x:0,dreh:.3}]),this.reihe(g,[39.95,{dreh:1,maul:1,nick:-.1,x:.1}],[40.7,{maul:.02,x:0,dreh:.3}]),this.T(39.98,()=>{o.blase(h,"HEY!",.85),o.blase(g,"HALLO?!",.85)}),this.L(39.98,"stimme",0,{wer:"kroko",wort:"schreck",g:1}),this.L(40,"stimme",1,{wer:"oma",wort:"zack",g:1}),this.L(40.02,"beben",1,{d:.5}),this.T(40,()=>{u.z({y:-.5,x:.22,nick:-.35,maul:.7,braueH:1.5,neig:-.2}).stoss({x:2.4,neig:-3}),o.wackel.v+=3.5,o.pendel.v+=.6,o.strom.z=1.25}),this.T(40.5,()=>{o.strom.z=1}),this.reihe(u,[40.85,{y:.1,x:0,neig:0,nick:-.1,maul:.8,lx:-.95,ly:1.05,rx:.95,ry:1.05,braueH:1.2}],[41.35,{y:0,maul:.05,lx:-.6,ly:.06,rx:.6,ry:.06}]),this.L(40.85,"stimme",2,{wer:"koenig",wort:"drei3",g:.7}),this.schnitt(41.5,{p:[-.6,1.25,12.6],z:[.05,1.4,0],f:18.5,blende:2}),this.fahrt(41.55,3.2,{p:[1.3,1.3,11.8],z:[.05,1.36,0],f:18.5,blende:2}),er(this,41.5,"da",{lied:!1,leise:!0,g:.55}),this.T(41.5,()=>{o.pendel.v+=1.1,o.himmel.z=.3,this.tafelHoch(),p.forEach(x=>x.z({...n,y:-.2,braue:.2}))}),this.reihe(h,[41.9,{dreh:.8}],[43,{dreh:-.5}],[43.9,{dreh:.9,nick:.1}]),this.reihe(g,[42.2,{dreh:-.8}],[42.9,{dreh:.8}],[43.7,{dreh:-.7}]),this.reihe(u,[42,{dreh:-.9}],[43.2,{dreh:.3,y:-.75}],[44,{dreh:-.6,y:-.1}]),this.fahrt(44.75,.8,e),er(this,45.5,"dgad".slice(0,2),{g:.42}),this.T(44.8,()=>{o.himmel.z=1,p.forEach(x=>x.z({...n,braue:0}))}),this.T(46,()=>c.herzenHoch(!0));for(let x=0;x<7;x++)this.L(46+x*.06,"plopp",[-3+x,0,4]);p.forEach((x,d)=>this.reihe(x,[46.4+d*.12,{maul:.7,braueH:1.2,nick:-.12,lx:-.95,ly:1,rx:.95,ry:1,y:.1}],[47+d*.12,{maul:.15,y:0}],[47.5+d*.12,{y:.1,maul:.5}],[48.1,{...n}])),this.T(48.3,()=>c.herzenHoch(!1)),this.T(48.6,()=>{c.tippe(js,!0),c.handyHer(1.2)}),this.schnitt(48.7,{p:[.5,1.6,13.4],z:[.06,1.5,0],scharf:[.12,1.4,2.8],f:20,blende:1.8}),this.L(48.65,"plopp",[.1,0,2.5]),p.forEach((x,d)=>this.reihe(x,[48.8+d*.08,{dreh:[.6,0,-.6][d],nick:-.1,braueH:.9}])),this.T(50.1,()=>c.handyWeg()),p.forEach((x,d)=>this.reihe(x,[50.5+d*.16,{nick:.5,maul:.25,dreh:0,braueH:-.4,y:-.12}])),this.L(51.05,"klopf",[0,.5,1]),this.T(51.35,()=>{o.strom.z=0,o.strom.v=-8,o.himmel.z=.05}),this.L(51.35,"flacker",[-3.45,4.1,1.1]),this.schnitt(52,{...r,p:[.35,1.9,16.2]}),this.fahrt(55.6,3.6,r),this.T(52,()=>{p.forEach(x=>{x.z({...n,y:-1})})}),this.T(52.5,()=>{o.strom.z=.55,o.himmel.z=.5}),this.L(52.5,"flacker",[-3.45,4.1,1.1]),[0,1,2].forEach(x=>{this.T(53.2+x*.06,()=>c.schild(x))}),this.L(53.32,"pappe",[-2.7,3.6,2.3]),[3,4,5,6].forEach((x,d)=>{this.T(53.62+d*.09,()=>{c.schild(x),d||(o.wackel.v+=1.4)})}),this.L(53.76,"pappe",[.5,3.6,2.3]),p.forEach((x,d)=>this.reihe(x,[53.7,{y:-.55,nick:-.35,dreh:[.35,0,-.3][d],maul:.4,braueH:1}])),[7,8,9,10,11,12].forEach((x,d)=>{let m=55+d*.085;this.T(m,()=>{c.schild(x,(d%2?-1:1)*9.4),o.wackel.v+=.7}),this.L(m+.13,"kelle",[-3+d*1.1,2.3,2.3])}),this.T(55.72,()=>{o.strom.z=1.3,o.strom.v+=6,o.himmel.z=1,o.wackel.v+=4,o.pendel.v+=.6,o.knall(-2.7,-.35,-.3,150,-1.5),o.knall(2.6,-.35,-.3,150,1.5),this.rums(0,2)}),this.T(57.2,()=>{o.strom.z=1}),this.L(55.72,"knall",1),this.L(55.75,"scheppern",[1,3,2]),this.L(55.75,"flaschen",null,{bpm:150,g:.6,noten:[[0,38,.7],[.5,[57,62,65],.35],[1,33,.7],[1.5,[57,61,64],.35],[2,38,.7],[2.5,[57,62,66],.35],[3,[50,62,66,69],1.4]]}),this.L(55.75,"noten",null,{bpm:150,g:.6,klavier:[[0,38,.6],[.5,[62,65,69],.3],[1,45,.6],[1.5,[61,64,69],.3],[2,38,.6],[2.5,[62,66,69],.3],[3,[50,62,66,69,74],1.6]],kamm:[[0,74,.45],[.5,77,.45],[1,81,.9],[2,80,.45],[2.5,81,.45],[3,86,1.6]],dose:[[.5,760,.1],[1.5,760,.1],[2.5,760,.1],[3,980,.12]]});for(let x=0;x<11;x++)this.T(55.8+x*.2,()=>p.forEach((d,m)=>{let v=(x+m)%2;d.z({y:v?.02:-.22,lx:v?-.78:-1.05,ly:.95,rx:v?1.05:.78,ry:.95,roll:v?.12:-.12,maul:v?.9:.3,dreh:0,nick:-.08,braueH:1.2})}));this.T(58.1,()=>p.forEach(x=>x.z({...n,y:-.1}))),this.T(58.6,()=>{c.schilder[8].rz.z=-3.1,c.schilder[8].rz.v=-4}),this.L(58.62,"seil",[-1.8,2.3,2.3]),this.reihe(h,[58.75,{nick:-.4,dreh:.2,braueH:1}],[59.4,{nick:0,dreh:0,braueH:0}]),this.los(60)},s.prototype.tafelHochBei=function(l){this.T(l,()=>this.tafelHoch())},s.prototype.zensiert=function(){let l=this.b,o=l.tafelC.getContext("2d");l.schreibe("Geheime Regel:"," "),o.drawImage(l.brettP,0,0),Ai(o,2048,700,26,3),o.fillStyle="#6E140C",o.textAlign="center",o.textBaseline="middle",o.font=`400 170px ${Gt}`,o.fillText("Geheime Regel:",1010,150),o.fillStyle="#0B0806",[[190,300,620],[860,292,960],[260,480,980],[1290,474,440]].forEach(([c,h,g],u)=>{o.save(),o.translate(c,h),o.rotate((ie(u+5)-.5)*.03),o.beginPath(),o.moveTo(0,8);for(let p=0;p<=12;p++)o.lineTo(g*p/12,(ie(p+u*5)-.5)*14);for(let p=12;p>=0;p--)o.lineTo(g*p/12+4,118+(ie(p+u*5+40)-.5)*14);o.fill(),o.restore()}),l.tafelT.needsUpdate=!0}}var Ad=[[1,2.9,"Runde vier, das Finale."],[3.7,5.7,"Ihr kennt jetzt alle drei Regeln."],[6.4,7.4,"Ist sch\xF6n f\xFCr euch."],[8.2,10.4,"Die Jury hat sie n\xE4mlich gerade ge\xE4ndert."],[11.4,13,"Nur ein kleines bisschen, aber es ist passiert."],[13.8,17.2,"Auf dem Handy seht ihr je vier M\xF6glichkeiten. Eine davon stimmt."],[18,20.8,"Ihr habt zwei S\xE4tze. Der erste ist zum Tasten."],[21.5,23,"Der zweite z\xE4hlt doppelt."],[24.2,26.4,"Und viel Gl\xFCck, ihr werdet es brauchen."]];var cx='"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif',Xi="#F6EDD6",xl="#120E0A",Ri="#A8281C",nh=s=>s.key==="kroko"?{beug:.36,nick:.2,z:-.8}:{beug:.54,nick:.36,z:-.6},tr=class{constructor(e,t,{w:n,h:i,x:r,y:a,z:l,px:o=512}){let c=di(),h=o,g=Math.round(o*i/n),u=this.g=new De,p=(f,x,d)=>new he(f*n/2+(ie(d+t*9)-.5)*.08,x*i/2+(ie(d+t*9+4)-.5)*.08);this.W=h,this.H=g,this.x=r,this.y0=a,this.i=t,this.z=l,this.c=zt(h,g),this.t=st(this.c),this.t.repeat.set(1/n,1/i),this.t.offset.set(.5,.5),u.add(U(new Sn(new tn([p(-1,-1,1),p(1,-1,2),p(1,1,3),p(-1,1,4)]),{depth:.05,bevelEnabled:!1}),[new Oe({map:this.t,roughness:.92}),new Ct({color:"#8A6A45",roughness:1})])),[-.36,.36].forEach((f,x)=>u.add(U(ht([H(f*n,i*.43,.03),H(f*n*.97,2.2,.02),H(f*n*.92+(x?.02:-.02),6.5,0)],.012,10,5),c.garn("#B9A57C")))),u.visible=!1,e.add(u),this.y=new gt(6.5,88,8.6),this.rz=new gt(0,34,2.4),this.ry=new gt(0,26,3.2)}male(e){let t=this.c.getContext("2d");return t.textAlign="center",t.textBaseline="middle",t.globalAlpha=1,e(t,this.W,this.H),this.t.needsUpdate=!0,this}runter(e=0){this.g.visible=!0,this.y.x=5.6,this.y.v=-9,this.y.z=0,this.rz.v=(ie(this.i+20)-.5)*5,this.ry.x=e}sofort(){this.g.visible=!0,this.y.x=this.y.z=this.y.v=0,this.rz.v=0,this.ry.x=0}hoch(){this.y.z=6.5}schritt(e){this.g.visible&&(this.y.schritt(e),this.rz.v+=this.y.v*e*.22*(this.i%2?1:-1),this.rz.schritt(e),this.ry.schritt(e),this.y.z>6&&this.y.x>5.8&&(this.g.visible=!1))}stelle(e){this.g.visible&&(this.g.position.set(this.x,this.y0+this.y.x,this.z),this.g.rotation.set(0,this.ry.x+(rt(e*.4,this.i)-.5)*.09,(ie(this.i+40)-.5)*.05+this.rz.x*.1+(rt(e*.3,this.i+9)-.5)*.018))}};function Gn(s,e,t,n,i,r,a){s.fillStyle=a,s.font=`400 ${i}px ${Gt}`;let l=s.measureText(e).width;l>r&&(s.font=`400 ${i*r/l}px ${Gt}`),s.fillText(e,t,n)}function ta(s,e,t,n,i){if(n){s.fillStyle=n,s.fillRect(0,0,e,t);for(let r=0;r<500;r++)s.fillStyle=`rgba(${r%2?"255,245,215":"60,40,18"},${ie(r+i*3)*.1})`,s.fillRect(ie(r*1.7+i)*e,ie(r*3.1+i)*t,2+ie(r)*18,1.8)}else s.drawImage(Wi(e,t),0,0);Ai(s,e,t,8,i*7+3),s.strokeStyle="rgba(30,18,8,.35)",s.lineWidth=8,s.strokeRect(6,6,e-12,t-12)}var th=class{constructor(e){let t=di(),n=e.sz;this.runde=new tr(n,3,{w:3.9,h:1.7,x:-.1,y:2.95,z:2.3,px:1024}),this.finale=[..."FINALE"].map((i,r)=>new tr(n,11+r,{w:1.02,h:1.28+ie(r)*.1,x:-2.92+r*1.16,y:3.2+r%2*.1,z:2.35+r%2*.08,px:320}).male((a,l,o)=>{ta(a,l,o,[Ri,"#E9E2CE","#D7A93C","#2C4A5E","#E9E2CE","#5B7A62"][r],60+r),a.save(),a.translate(l/2,o*.53),a.rotate((ie(r+3)-.5)*.13),Gn(a,i,0,0,o*.96,l*.84,[Xi,Ri,"#1B1613",Xi,"#1B1613",Xi][r]),a.restore()})),this.platz=[{w:2.55,h:2.2,x:-.05,y:2.92,z:2.3},{w:1.95,h:1.85,x:-2.72,y:2.62,z:2.2},{w:1.95,h:1.85,x:2.62,y:2.5,z:2.25}].map((i,r)=>new tr(n,31+r,{...i,px:768})),this.leiste=new tr(n,41,{w:4.7,h:.66,x:-.42,y:1.98,z:.4,px:1408}),this.karten=[-2.42,.06,2.36].map((i,r)=>{let a=new De,l=zt(1024,400),o=st(l),c=2.2,h=.86;a.scale.setScalar(.92),o.repeat.set(1/c,1/h),o.offset.set(.5,.5);let g=(u,p,f)=>new he(u*c/2+(ie(f+r*7)-.5)*.06,p*h/2+(ie(f+r*7+3)-.5)*.06);return a.add(U(new Sn(new tn([g(-1,-1,1),g(1,-1,2),g(1,1,3),g(-1,1,4)]),{depth:.04,bevelEnabled:!1}),[new Oe({map:o,roughness:.93}),new Ct({color:"#8A6A45",roughness:1})])),a.add(U(new Ye(.03,.03,2.4,10),t.loeffel,.1,-1.4,-.02)),a.visible=!1,n.add(a),{g:a,c:l,t:o,x:i,y:new gt(-2.6,110,10),rz:new gt(0,60,4)}});{let i=this.pokal=new De,r=new Oe({color:"#C08A32",metalness:1,roughness:.3,side:Pt}),a=[[0,.42],[.1,.42],[.09,.5],[.07,.62],[.1,.7],[.26,.78],[.37,.95],[.42,1.18],[.44,1.4],[.47,1.42],[.45,1.38],[.4,1.18],[.33,.98],[0,.84]].map(o=>new he(...o));i.add(U(He(new Si(new In(a).getPoints(90),96),o=>{let c=Math.atan2(o.z,o.x),h=1+.012*Math.sin(c*5+o.y*7)+.008*Math.sin(c*11);o.x*=h,o.z*=h}),r)),[-1,1].forEach(o=>i.add(U(ht([H(o*.4,1.28,0),H(o*.66,1.3,.02),H(o*.72,1.08,0),H(o*.52,.92,-.01),H(o*.33,.92,0)],.032,40,10),t.messing))),i.add(U(new Ye(.2,.24,.1,40),r,0,.4,0)),i.add(U(new en(.72,.34,.5),t.brett,0,.18,0));let l=zt(384,144,(o,c,h)=>{o.fillStyle="#E9E2CE",o.fillRect(0,0,c,h),o.textAlign="center",o.textBaseline="middle",Gn(o,"Oberspinner",c/2,h/2+4,88,c-24,Ri)});i.add(U(new kt(.62,.23),new Oe({map:st(l),roughness:.85}),0,.18,.256)),i.add(U(ht([H(-.45,1.4,0),H(-.3,2.6,0),H(-.05,8,0)],.011,10,5),t.garn("#B9A57C"))),i.add(U(ht([H(.45,1.4,0),H(.3,2.6,0),H(-.05,8,0)],.011,10,5),t.garn("#B9A57C"))),i.visible=!1,n.add(i),this.py=new gt(6,60,8),this.pr=new gt(0,40,2.6)}{let i=this.tuch=U(He(new kt(1,1,28,28),r=>{let a=Math.max(Math.abs(r.x),Math.abs(r.y))*2,l=Math.atan2(r.y,r.x),o=.05+a*.2*(1+.32*Math.cos(l*4+Math.PI)+.16*Math.sin(l*7+1));r.set(Math.cos(l)*o,.07-a*(.4+.09*Math.abs(Math.sin(l*2))),Math.sin(l)*o*.7)}),new Oe({map:st(zt(256,256,(r,a)=>{r.fillStyle="#FFFDF6",r.fillRect(0,0,a,a),r.strokeStyle="#7C97B5",r.lineWidth=7,r.strokeRect(16,16,a-32,a-32),r.lineWidth=3,r.strokeRect(30,30,a-60,a-60)})),roughness:.95,sheen:.4,emissive:"#8C8a84",emissiveIntensity:.22,side:Pt}));i.visible=!1,n.add(i)}this.alle=[this.runde,...this.finale,...this.platz,this.leiste]}altKarte(e,t,n,i){let r=this.karten[e],a=r.c.getContext("2d"),l=1024;if(ta(a,l,400,"",80+e),a.textAlign="center",a.textBaseline="middle",a.fillStyle=["#5B7A62",Ri,"#2C4A5E"][e],a.fillRect(28,26,l-56,128),Gn(a,t,l/2,94,104,l-110,Xi),Gn(a,n,l/2,262,104,l-90,xl),i){a.strokeStyle=Ri,a.lineCap="round",a.lineWidth=24,a.beginPath(),a.moveTo(50,286);for(let c=1;c<=12*i;c++)a.lineTo(50+(l-100)*c/12,286-c*4+(ie(c+e*5)-.5)*22);a.stroke()}i>=1&&Gn(a,"gilt nicht mehr",l/2,356,62,l-200,Ri),r.t.needsUpdate=!0}karte(e,t=!0){let n=this.karten[e];t?(n.g.visible||(n.y.x=-2.8),n.g.visible=!0,n.y.z=0):n.y.z=-3.1}platzMalen(e,t){this.platz[e].male((n,i,r)=>{ta(n,i,r,e?"":"#E3C46A",90+e);let a=e?["","#2C4A5E","#5B7A62"][e]:Ri;n.fillStyle=a,n.fillRect(26,24,i-52,r*.2),Gn(n,e?t.platz+". Platz":"Oberspinner des Abends",i/2,24+r*.105,r*.17,i-110,Xi);let l=t.avatare.filter(Boolean).slice(0,3),o=Math.max(1,l.length),c=r*(o>1?.13:.175);(l.length?l:["\u2605"]).forEach((h,g)=>{let u=i/2+(g-(o-1)/2)*c*2.25,p=r*.43;n.beginPath(),n.arc(u,p,c,0,ge*2),n.fillStyle=l.length&&t.farbe?t.farbe:"#1B1613",n.fill(),n.lineWidth=9,n.strokeStyle="rgba(20,12,6,.75)",n.stroke(),n.font=`${c*1.25}px ${l.length?cx:Gt}`,n.fillStyle=Xi,n.fillText(h,u,p+c*.08)}),Gn(n,t.namen.length>3?t.namen.slice(0,2).join(", ")+` und ${t.namen.length-2} mehr`:t.namen.join(" & "),i/2,r*.73,r*.19,i-80,xl),Gn(n,`${t.punkte} Punkte`,i/2,r*.895,r*.105,i-160,a)})}leisteMalen(e,t){this.leiste.male((n,i,r)=>{ta(n,i,r,Ri,50);let a=t?.6:.92;Gn(n,e,i*(t?.32:.5),r*.54,r*.7,i*a-40,Xi),t&&(n.fillStyle="#E9E2CE",n.fillRect(i*.645,22,i*.335,r-44),Gn(n,t,i*.8125,r*.54,r*.5,i*.335-36,xl))})}pokalHer(){this.pokal.visible=!0,this.py.x=5.4,this.py.v=-2,this.py.z=0,this.pr.v=3}tuchAn(e,t){this.tuch.visible=!!e,e&&(e.arme[t].hand.add(this.tuch),this.tuch.position.set(0,.02,.16),this.tuch.scale.setScalar(1.35))}raeume(){this.tuchAn(null),this.alle.forEach(e=>e.hoch()),this.karten.forEach((e,t)=>this.karte(t,!1)),this.py.z=6}schritt(e){this.alle.forEach(t=>t.schritt(e)),this.karten.forEach(t=>{t.g.visible&&(t.y.schritt(e),t.rz.schritt(e),t.y.z<-2&&t.y.x<-2.8&&(t.g.visible=!1))}),this.pokal.visible&&(this.py.schritt(e),this.pr.schritt(e),this.py.x<0&&this.py.v<0&&(this.py.x=0,this.py.v*=-.22),this.py.z>5&&this.py.x>5.5&&(this.pokal.visible=!1))}stelle(e){this.alle.forEach(t=>t.stelle(e)),this.karten.forEach((t,n)=>{t.g.visible&&(t.g.position.set(t.x,.5+t.y.x,1.7),t.g.rotation.set(-.05,0,[.03,-.02,.025][n]+t.rz.x*.06+(rt(e*.6,n+50)-.5)*.02))}),this.pokal.visible&&(this.pokal.position.set(.02,.1+this.py.x,1.3),this.pokal.rotation.set(0,.35+this.pr.x*.3,0))}};function Rd(s,{TOTALE:e,NAH:t,RUHE:n,HALTEN:i}){let r={p:[.35,1.85,17.2],z:[-.05,2.02,0],scharf:[-.1,2.4,2.2],f:20.4,blende:2.4};s.prototype.festBauen=function(){let a=this.b,l=a.mehr,o=this.fest=new th(a);a.mehr={schritt:c=>{l.schritt(c),o.schritt(c)},stelle:c=>{l.stelle(c),o.stelle(c)}},a.verraumen()},s.prototype.altKarten=function(a,l=!0){!a.finale||a.runde||!a.alt||a.alt.forEach((o,c)=>{l&&this.fest.altKarte(c,a.namen[c],o,1),this.fest.karte(c)})},s.prototype.rundenschild=function(a){let l=this.b,o=this.fest.runde;return o.male((c,h,g)=>{ta(c,h,g,"#E9E2CE",21+a.nr),c.fillStyle=Ri,c.fillRect(30,g-128,h-60,98),Gn(c,a.titel,h/2,(g-118)/2+12,262,h-90,xl),Gn(c,a.unter,h/2,g-76,84,h-120,Xi)}),this.T(.25,()=>{o.runter(a.nr%2?.9:-.9),l.wackel.v+=1.6}),this.L(.3,"seil",[0,3,2.3]),this.L(.46,"pappe",[0,3,2.3]),this.T(.5,()=>{l.wackel.v+=2.4,l.pendel.v+=.3}),l.puppen.forEach((c,h)=>this.reihe(c,[.5,{nick:-.32,braueH:1,dreh:[.4,0,-.4][h],y:-.2}],[1.2+h*.15,{nick:-.15,braueH:.3}],[a.dauer,{nick:0,dreh:0,y:0,braueH:0}])),this.modStimme(a.key)&&(this.modHer(.15,0),this.modTut([.45,{nick:-.28}],[.95,{nick:0,ly:.85,lx:-.98,braueH:.9}],[1.7,{ly:.02,lx:-.62,dreh:-.12}],[a.dauer*.55,{dreh:.14,roll:.05}],[a.dauer*.8,{dreh:0,roll:0,nick:.06}]),this.modWeg(a.dauer-.1),this.fahrt(.1,.7,{...e,scharf:[0,1.5,2.4],blende:2.6}),this.fahrt(a.dauer,.7,e)),a.text&&(this.T(.4,()=>this.ansagetext&&this.ansagetext(a.text)),this.T(a.dauer,()=>this.ansagetext&&this.ansagetext(""))),this.T(a.dauer,()=>o.hoch()),this.L(a.dauer,"seil",[0,3,2.3]),a.dauer+.35},s.prototype.p_finale=function(a){let l=this.b,o=this.fest,c=l.puppen,[h,g,u]=c;this.tafelHoch(),this.kellenWeg(),this.summeWeg(),this.totale(),c.forEach(f=>{f.z({...n,y:-2.7})}),a.stimme||Ad.forEach(([f,x,d])=>{this.T(f,()=>this.ansagetext&&this.ansagetext(d)),this.T(x+.3,()=>this.ansagetext&&this.ansagetext(""))}),this.T(.15,()=>{l.strom.z=.12,l.himmel.z=.3,l.pendel.v+=.4}),this.L(.15,"flacker",[-3.45,4.1,1.1]),this.fahrt(.3,1.6,{...r,scharf:[0,2,2.4]}),o.finale.forEach((f,x)=>{this.T(1.35+x*.17,()=>{f.runter((x%2?-1:1)*2.6),l.wackel.v+=.9}),this.L(1.48+x*.17,"pappe",[f.x,3,2.3])}),this.T(2.5,()=>{l.strom.z=1.2,l.strom.v+=5,l.himmel.z=1}),this.T(3.2,()=>{l.strom.z=1}),this.T(3.5,()=>o.finale.forEach(f=>f.hoch()));let p=this.modStimme("finale");p&&(this.modHer(.7,0),this.modTut([1.5,{nick:-.3,dreh:.15}],[2,{nick:0,dreh:0,ly:.7,lx:-.95,braueH:1}],[2.7,{ly:.02,lx:-.62}]),this.modWeg(3.25)),this.fahrt(3.4,1,e),c.forEach((f,x)=>{this.T(3.7+x*.22,()=>{f.z({y:0,maul:.5,braueH:.8}).stoss({y:4.6}),o.altKarte(x,a.namen[x],a.alt[x],0),o.karte(x),o.karten[x].rz.v=x%2?-6:6}),this.L(3.7+x*.22,"plopp",x),this.L(3.8+x*.22,"kelle",x),this.reihe(f,[4.3+x*.2,{maul:.02,braueH:0,nick:.1}],[5.4+x*.1,{nick:0}])}),c.forEach((f,x)=>this.reihe(f,[6.3+x*.1,{dreh:[.5,0,-.5][x],braue:.3,braueH:-.3}],[7.5+x*.1,{dreh:[-.2,.4,.3][x],braue:0,braueH:.6}])),[[8.7,0],[9.2,1],[9.7,2]].forEach(([f,x])=>{for(let d=1;d<=6;d++)this.T(f+d*.06,()=>{o.altKarte(x,a.namen[x],a.alt[x],d/6),o.karten[x].rz.v+=d%2?2.4:-2.4});this.L(f+.05,"kram",x),this.L(f+.4,"klopf",x),this.reihe(c[x],[f,{rx:.8,ry:.5,rz:.9,neig:.08,maul:.5,braueH:1,dreh:0}],[f+.22,{rx:.4}],[f+.4,{rx:.6,ry:.06,rz:.46,neig:0,maul:.02,braueH:.2}])}),this.L(10.6,"stimme",0,{wer:"kroko",wort:"tja",g:.55}),this.schnitt(11.1,t[2]),this.reihe(u,[11.2,{lx:-.34,ly:.74,lz:.8,rx:.34,ry:.74,rz:.8,braueH:1,nick:.05}],[11.8,{lx:-.2,rx:.2}],[12.4,{lx:-.13,rx:.13,maul:.25}],[13,{...n}]),this.schnitt(13.35,e),[14.1,14.7,15.3,15.9].forEach((f,x)=>{let d=[0,1,2,1][x];this.reihe(c[d],[f,{y:.2,maul:.4,ly:1,lx:-.9}],[f+.3,{y:0,maul:.02}],[f+.8,{ly:.06,lx:-.6}]),this.L(f,"punkte",d,{wer:c[d].key,n:1})}),c.forEach((f,x)=>this.reihe(f,[16.6,{dreh:[-.4,.5,.4][x],nick:.08}],[17.6,{dreh:0,nick:0}])),p&&(this.fahrt(17.7,.5,{...e,scharf:[-.6,1,1.7],blende:2.8}),this.modHer(17.75,-1.32,{dreh:.1,y:-.22}),this.modTut([18.5,{dreh:.75,lx:-.2,ly:.55,lz:.9}],[19.6,{dreh:0,lx:-.62,ly:.02,lz:.5}],[21.4,{dreh:.7,braueH:1.1}],[22.3,{dreh:0,nick:-.08}]),this.modWeg(23.35)),this.T(17.5,()=>c.forEach((f,x)=>o.karte(x,!1))),this.reihe(g,[18.4,{nick:-.1,braueH:.5}]),this.reihe(h,[18.6,{dreh:.5}]),this.reihe(u,[18.7,{dreh:-.5}]),this.kelle(18.6,1,1,{dreh:0,maul:.3}),this.T(20.9,()=>{g.p.kh.z=-2.6}),this.kelle(21.6,1,2,{y:.18,maul:.9,braueH:1.3}),this.T(21.62,()=>{l.wackel.v+=3,l.pendel.v+=.5,this.rums(.06,2),l.knall(.06,-.35,-.3,70,-1)}),this.L(21.62,"knall",1),this.reihe(g,[22.1,{y:0,maul:.05}]),this.T(23.6,()=>{this.kellenWeg(),l.himmel.z=.3,l.strom.z=.8}),this.fahrt(23.6,3.6,{p:[.2,1.25,11.8],z:[.02,1.36,0],f:18.6,blende:2}),c.forEach((f,x)=>this.reihe(f,[23.8+x*.12,{...n,neig:.14,nick:.1,braue:.45,braueH:-.5}],[26.5,{maul:.75,nick:-.2,braue:0,braueH:.8,neig:0}],[26.75,{maul:.2}],[26.95,{maul:.7}],[27.3,{...n}])),this.L(26.5,"stimme",0,{wer:"kroko",wort:"boah",g:.7}),this.L(26.6,"stimme",2,{wer:"koenig",wort:"drei3",g:.7}),this.T(27.2,()=>{l.himmel.z=l.strom.z=1}),this.fahrt(27.2,.9,e),this.los(28)},s.prototype.p_ehrung=function(a){let l=this.b,o=this.fest,c=l.puppen,h=a.zeiten,g=a.podium.length,[u,p,f]=c,x=h[0],d=x-(g>1?1.9:1.6);this.tafelHoch(),this.kellenWeg(),this.summeWeg(),this.ruhe({y:-.45}),this.totale(),this.fahrt(.1,1.3,r),a.podium.forEach((y,b)=>o.platzMalen(b,y)),this.T(.9,()=>this.fleckenWeg());for(let y=g-1;y>0;y--){let b=h[y],S=y===1?-1:1;this.T(b,()=>{o.platz[y].runter(S*2.4),l.wackel.v+=1.4}),this.L(b+.02,"seil",[S*2.6,3,2.2]),this.L(b+.2,"pappe",[S*2.6,3,2.2]),this.T(b+.24,()=>{l.pendel.v+=.3,l.wackel.v+=1.6,l.knall(S*2.7,-.35,-.3,45,S*1.5)}),c.forEach((_,M)=>this.reihe(_,[b+.2,{dreh:S*(M===(S<0?0:2)?.1:.6),nick:-.3,braueH:.9,maul:.5}],[b+.6+M*.1,{maul:.05}]));for(let _=0;_<7;_++)this.T(b+.7+_*.17,()=>c.forEach(M=>M.z({lx:_%2?-.12:-.42,rx:_%2?.12:.42,ly:.55,ry:.55,lz:.8,rz:.8})));this.T(b+2,()=>c.forEach(_=>_.z({...n,y:-.45})));let E=y===1?2:0;this.sagt(b+1.15,E,y===1?"Knapp!":"Immerhin!",y===1?"oh":"zwei",1.1,.7)}if(a.ansage&&a.ansage.key){let y=a.ansage.dauer;this.modStimme(a.ansage.key)&&(this.modHer(.3,0),this.modTut([.9,{ly:.8,lx:-.95,braueH:1}],[1.7,{ly:.02,lx:-.62,dreh:.2}],[y-.7,{dreh:0,nick:.1,braue:.2}]),this.modWeg(y-.1)),a.ansage.text&&(this.T(.5,()=>this.ansagetext&&this.ansagetext(a.ansage.text)),this.T(y-.1,()=>this.ansagetext&&this.ansagetext("")))}this.T(d,()=>{l.strom.z=.16,l.himmel.z=.1,l.pendel.v+=1.3,c.forEach((y,b)=>y.z({...n,y:-.45,neig:.1,dreh:[.6,0,-.6][b],braueH:.8}))}),this.L(d,"flacker",[-3.45,4.1,1.1]),this.reihe(u,[d+.7,{dreh:-.5}],[d+1.3,{dreh:.5}]),this.reihe(f,[d+.5,{dreh:.5}],[d+1.2,{dreh:-.5}]),this.reihe(p,[d+1,{nick:-.2}]),this.T(x,()=>{o.platz[0].runter(4.6)}),this.L(x+.02,"seil",[0,3,2.3]),this.L(x+.2,"pappe",[0,3,2.3]),this.T(x+.2,()=>{l.strom.z=1.32,l.strom.v+=7,l.himmel.z=1,l.wackel.v+=4,l.pendel.v+=.6,l.knall(-2.7,-.35,-.3,150,-1.5),l.knall(2.6,-.35,-.3,150,1.5),this.rums(0,2)}),this.L(x+.22,"knall",1),this.T(x+2.2,()=>{l.strom.z=1}),this.T(x+1,()=>o.pokalHer()),this.L(x+1,"seil",[0,3,1.3]),this.L(x+1.62,"scheppern",[0,0,1.3]),this.T(x+1.62,()=>{l.wackel.v+=2,p.z({nick:.2}).stoss({y:2})}),this.T(x+2.6,()=>l.knall(0,-.35,-.3,90,-1.8));for(let y=0;y<20;y++)this.T(x+.35+y*.21,()=>c.forEach((b,S)=>{let E=(y+S)%2;b.z({y:E?-.28:-.55,lx:E?-.78:-1.05,ly:1,rx:E?1.05:.78,ry:1,roll:E?.12:-.12,maul:E?.85:.25,dreh:0,neig:0,nick:-.12,braueH:1.2})}));this.T(x+4.7,()=>c.forEach(y=>y.z({...n,y:-.45})));let m=a.hlStart,v=m&&this.stimmhuelle?this.stimmhuelle("hl_start"):null;if(v){let y=this.modSaetze(v,m.dauer),b=m.ab;this.anUhr=!0,this.T(b-.15,()=>{this.huelle={...v,t0:this.t0+b},l.weit.z=1}),this.modHer(b-.12,this.PLATZ),this.fahrt(b-.15,1,{...s.SCHAU,z:[.55,2.1,0]}),this.modRede(b+y.satz[0],b+y.ende,y.satz.map(S=>S+b),"publikum"),this.horchen(b+.3,b+y.ende+.4,-.45),this.reihe(this.mod,[b+y.ende+.4,{dreh:-.6,nick:-.2}])}this.los(v?m.ab+m.dauer+.6:x+5.2)},s.prototype.p_highlight=function(a){let l=this.b,o=this.fest,c=l.puppen,h=a.hl,[g,u,p]=c;if(!h)return this.los(.5);this.ruhe({y:-.6}),l.blasen.forEach((_,M)=>{_.h=[.95,1.2,1.35][M]}),this.kellenWeg(),this.summeWeg();let f=this.redeAuf(a,s.SCHAU);f||this.totale(),l.himmel.z=1;let x=this.tafel(.15,h.text,h.name),d=x+1.5,m=Math.max(13,f?f.weg+2:0);f&&(this.modRede(Math.max(f.satz[0],x+.55),f.ende,f.satz,"tafel"),this.reihe(this.mod,[f.ende+.45,{dreh:-.6,nick:-.18}],[f.ende+1.6,{dreh:-.75,nick:.04}])),this.T(x+.75,()=>{o.leisteMalen(h.titel,h.zusatz),o.leiste.runter(0),l.wackel.v+=1.2}),this.L(x+.8,"seil",[-.4,2,.9]),this.L(x+.98,"pappe",[-.4,2,.9]),c.forEach((_,M)=>this.reihe(_,[x+.5,{nick:-.26,dreh:[.45,0,-.4][M],braueH:.5}]));let v=(_,M=-.6)=>{for(let T=0;T<_;T++)this.T(d+.1+T*.2,()=>c.forEach((w,C)=>{let P=(T+C)%2;w.z({y:M+(P?.16:-.06),lx:P?-.78:-1.05,ly:.95,rx:P?1.05:.78,ry:.95,maul:P?.8:.2,dreh:0,nick:-.06,braueH:1.1})}));this.T(d+.2+_*.2,()=>c.forEach(T=>T.z({...n,y:M})))};({pfui:()=>{[[0,.4],[.08,.95],[.16,.3],[.3,1]].forEach(([_,M])=>this.T(d+_,()=>{l.strom.z=M})),this.L(d,"flacker",[-3.45,4.1,1.1]),c.forEach((_,M)=>{for(let T=0;T<5;T++)this.T(d+.3+M*.08+T*.16,()=>_.z({dreh:T%2?.35:-.35,nick:.12,braue:.4,braueH:-.5}));this.reihe(_,[d+1.4,{...n,y:-.6,nick:.2}])}),this.sagt(d+.5,1,"Au weia.","null2",1.4,.8)},holz:()=>{for(let _=0;_<9;_++)this.T(d+_*.14,()=>c.forEach((M,T)=>M.z({y:-.6+((_+T)%2?.12:-.08),maul:(_+T)%2?.75:.2,nick:-.16,dreh:[.3,0,-.3][T],braueH:.8})));this.T(d+1.4,()=>c.forEach(_=>_.z({...n,y:-.6}))),this.L(d,"stimme",0,{wer:"kroko",wort:"boah",g:.6}),this.sagt(d+.2,2,"Hihihi!","drei3",1.2,.8)},roman:()=>{c.forEach((_,M)=>this.reihe(_,[d+M*.25,{nick:.15,braueH:-.3}],[d+.6+M*.25,{nick:-.05}],[d+1.1+M*.3,{nick:.5,neig:.1,roll:[.16,0,-.16][M],maul:.2,y:-.75,braueH:-.6}],[d+2+M*.3,{maul:.4}],[d+2.5+M*.3,{maul:.12}],[d+3.3,{...n,y:-.6}])),this.sagt(d+1.7,0,"Chrrr \u2026","murmel",1.4,.8)},nase:()=>{c.forEach((_,M)=>this.reihe(_,[d+M*.1,{y:-1.45,z:-.75,nick:.2,lz:-.05,rz:-.05}],[d+1.1+M*.3,{y:-.95,z:-.5,dreh:[.7,-.6,-.7][M],braueH:1}],[d+2.2+M*.1,{...n,y:-.6}])),[0,1,2].forEach(_=>this.L(d+_*.1,"plopp",_,{ab:!0})),this.sagt(d+1.8,1,"Frechheit!","zack",1.2,.8)},jury:()=>{c.forEach((_,M)=>{this.kelle(d+M*.22,M,3,{y:-.45,dreh:0,maul:.8,braueH:1.1,nick:-.05,x:f&&M===2?-.62:0}),this.reihe(_,[d+.5+M*.22,{maul:.05}])}),this.T(d+.5,()=>l.knall(0,-.35,-.3,80,-1.6)),this.L(d+.5,"knall",1)},herz:()=>{this.T(d-.1,()=>{this.req&&this.req.herzenHoch(!0),l.strom.z=1.2,l.knall(-2.7,-.35,-.3,100,-1.5),l.knall(2.6,-.35,-.3,100,1.5)});for(let _=0;_<7;_++)this.L(d-.1+_*.06,"plopp",[-3+_,0,4]);this.L(d,"knall",1),v(13),this.T(d+2.4,()=>{l.strom.z=1})},schluss:()=>{let _=this.wer("kroko",0),M=this.wer("oma",1),T=this.wer("koenig",2),w={...n,y:-.42};this.T(x+.4,()=>{l.kegelOrt.x.z=-.75,l.kegelOrt.y.z=1,l.kegel.z=f?.46:.85,l.himmel.z=f?.65:.4,l.strom.z=1.12}),this.L(x+.4,"flacker",[-3.45,4.1,1.1]),c.forEach(C=>this.T(d-.5,()=>C.z({...w,nick:-.2}))),this.reihe(_,[d-.1,{x:.62,nick:.3,dreh:.1,braue:-.35,braueH:.7,y:-.5}]);for(let C=0;C<5;C++)this.reihe(_,[d+.3+C*.42,{nick:.38,maul:.22,y:-.56}],[d+.48+C*.42,{nick:.26,maul:.04,y:-.46}]);this.L(d+.35,"stimme",0,{wer:_.key,wort:"murmel",g:.3}),this.reihe(M,[d+.35,{dreh:-.75,braue:-.25,braueH:.6}],[d+.75,{x:-.72,neig:.06}]);for(let C=0;C<9;C++)this.T(d+1.15+C*.27,()=>M.z({lx:-1.06,ly:C%2?1:1.26,lz:1,nick:.06+C%2*.05}));this.reihe(T,[d+.5,{dreh:-.8,braue:-.2,braueH:.8}],[d+1,{y:-1.35,nick:.15,x:-.35}],[d+1.75,{y:-.38,x:-.95,dreh:-.75,nick:0,lx:-1,ly:1.12,lz:.84}]),this.T(d+1.6,()=>o.tuchAn(T,0)),this.L(d+1.05,"plopp",2,{ab:!0}),this.L(d+1.75,"plopp",2),this.reihe(M,[d+3.6,{lx:-.62,ly:.1,dreh:.6,rx:1.12,ry:1.12,rz:.84,neig:-.03}],[d+4.35,{dreh:-.5,rx:.2,ry:.92,rz:1.12,neig:.06}],[d+4.75,{rx:-.5,ry:1.02,rz:1.12}],[d+5.35,{rx:.6,ry:.06,rz:.46,lx:-1.06,ly:1.1,lz:1}]),this.T(d+4.15,()=>o.tuchAn(M,1)),this.reihe(T,[d+4.4,{lx:-.6,ly:.06,lz:.46,nick:.1}],[d+4.9,{nick:-.04}]),this.reihe(_,[d+4.3,{nick:0,dreh:.55,rx:1,ry:.98,rz:1,maul:.1}],[d+5.3,{dreh:-.12,nick:.14,rx:.46,ry:1.36,rz:1.02}],[d+5.65,{rx:.3,ry:1.26}],[d+6,{rx:.46,ry:1.38}],[d+6.35,{rx:.16,ry:.98,rz:1.3,nick:.26,dreh:0}],[d+6.75,{nick:.12,y:-.36,maul:.3}],[d+7,{nick:0,rx:.6,ry:.3,rz:.7,maul:.06,braue:-.1}]),this.T(d+5.05,()=>o.tuchAn(_,1)),this.L(d+6.7,"stimme",0,{wer:_.key,wort:"null2",g:.3}),this.T(d+6.6,()=>{l.himmel.z=.7,l.kegel.z=.4,l.kegelOrt.x.z=-.4}),this.reihe(T,[d+6.4,{x:-1.42,neig:.1,dreh:-.3,lx:-.95,ly:.5}]),this.reihe(M,[d+6.9,{rx:1.1,ry:.62,rz:.5,lx:-1.12,ly:.66,dreh:0,braue:0}]),this.reihe(_,[d+7.2,{neig:-.1,dreh:.1}]);for(let C=d+7.6,P=0;C<m;C+=.8,P++)this.T(C,()=>[_,M,T].forEach((I,F)=>I.z({roll:P%2?.13:-.13,neig:[-.08,0,.08][F]+(P%2?.05:-.05),nick:P%6>3?-.2:-.03,dreh:P%6>3?0:[.35,0,-.35][F],braueH:.7,maul:.08})))},spitze:()=>{this.T(x+.1,()=>{l.himmel.z=.15,l.kegelOrt.x.x=l.kegelOrt.x.z=-2.7,l.kegelOrt.y.x=l.kegelOrt.y.z=.9,l.kegel.z=1}),[[.55,2.5,.9],[1,-1.2,1.2],[1.3,.1,1.3]].forEach(([C,P,I])=>this.T(x+C,()=>{l.kegelOrt.x.z=P,l.kegelOrt.y.z=I})),this.L(x+.1,"flacker",[-3.45,4.1,1.1]);let _=(C,P)=>{this.T(C,()=>{l.knall(-2.7,-.35,-.3,P,-1.5),l.knall(2.6,-.35,-.3,P,1.5)}),this.L(C,"knall",1,f?{g:.4}:{})},M=-.42,T=(C,P)=>P.forEach((I,F)=>this.reihe(I,[C-.35,{y:M+.16,nick:-.16,lx:-1,ly:.9,rx:1,ry:.9,dreh:0,roll:0,maul:.3,braueH:1.2}],[C+F*.06,{...nh(I),y:M+.12,lx:-1.12,ly:.1,rx:1.12,ry:.1,maul:.02}],[C+1.15+F*.06,{beug:0,z:0,nick:-.12,y:M}]));this.T(d,()=>{l.kegel.z=0,l.himmel.z=1,l.strom.z=1.34,l.strom.v+=7,l.wackel.v+=3,l.pendel.v+=.5,this.rums(0,1.6)}),_(d,150),this.T(d+2.2,()=>{l.strom.z=1.08});let w=(C,P)=>{for(let I=0;I<P;I++)this.T(C+I*.2,()=>c.forEach((F,V)=>{let Z=(I+V)%2;F.z({y:M+(Z?.16:-.06),lx:Z?-.78:-1.05,ly:1,rx:Z?1.05:.78,ry:1,maul:Z?.85:.25,dreh:0,nick:-.08,braueH:1.2,roll:Z?.08:-.08})}))};w(d+.1,5),T(d+1.6,c),w(d+3.1,6),_(d+3.2,80),[2,1,0].forEach((C,P)=>{let I=d+4.9+P*1.25;T(I,[c[C]]),c.forEach((F,V)=>{if(V!==C)for(let Z=0;Z<6;Z++)this.T(I-.3+Z*.19,()=>F.z({lx:Z%2?-.12:-.42,rx:Z%2?.12:.42,ly:.62,ry:.62,lz:.82,rz:.82,dreh:F.x0<c[C].x0?.6:-.6,nick:0,y:M,maul:.15}))})}),T(d+9.3,c),_(d+10.3,100),w(d+10.5,7),this.T(d+12,()=>c.forEach(C=>C.z({...n,y:M}))),m>d+12.5&&this.publikum(d+12.2,m,"heiter",M)}}[h.art]||(()=>v(6)))();let y=d+3.7,b=_=>this.T(_,()=>c.forEach(M=>M.z({...n,y:-.6}))),S={pfui:()=>{this.reihe(c[0],[y,{lx:-.2,ly:.92,lz:.92,rx:.2,ry:.92,rz:.92,nick:.1,dreh:0}],[y+1,{lx:-.5,dreh:.15}],[y+1.5,{lx:-.2,dreh:0}],[y+2.4,{rx:.52,dreh:-.15}],[y+2.9,{rx:.2,dreh:0}],[y+3.8,{...n,y:-.6}]),this.reihe(c[2],[y+.4,{nick:-.3,roll:.2,maul:.4,rx:.2,ry:1,rz:.8}],[y+.9,{roll:-.2}],[y+1.35,{neig:-.35,roll:-.35,y:-2.2}],[y+2.9,{y:-1,neig:0,roll:.25,nick:.1,braueH:.9,rx:.6,ry:.06,rz:.46,maul:.05}],[y+3.4,{roll:-.2,y:-.75}],[y+3.9,{...n,y:-.6}]),this.L(y+1.4,"plopp",2,{ab:!0}),this.L(y+2.9,"plopp",2),this.reihe(c[1],[y+1.5,{dreh:.7,braueH:1.2,nick:0}],[y+2.2,{nick:.15}],[y+3.2,{dreh:0,nick:.1,braueH:-.2}]);for(let _=0;_<4;_++)this.T(y+3.4+_*.22,()=>c[1].z({dreh:_%2?.3:-.3}));return[y+4.6,"streng"]},holz:()=>(this.reihe(c[0],[y,{dreh:.8,rx:1.15,ry:.72,rz:.6}],[y+1,{dreh:-.8,rx:.6,ry:.06,lx:-1.15,ly:.72}]),this.reihe(c[1],[y+.2,{dreh:-.7,lx:-1.1,ly:.95}],[y+1.2,{dreh:.7,lx:-.6,ly:.06,rx:1.1,ry:.95}]),this.reihe(c[2],[y+.4,{dreh:-.8,lx:-1.15,ly:.72}],[y+1.4,{dreh:.3,lx:-.6,ly:.06,rx:.95,ry:1.15,nick:-.2}]),c.forEach((_,M)=>this.reihe(_,[y+2.4,{dreh:[.7,.6,-.7][M],nick:0}],[y+2.9,{dreh:0,lx:-1.02,ly:.64,rx:1.02,ry:.64,roll:[.18,-.16,.18][M],braueH:1.2,y:-.48}],[y+3.7,{...n,y:-.6}])),[y+4.2,"heiter"]),roman:()=>(this.reihe(c[0],[y+.3,{x:.95,neig:-.12,roll:-.3,nick:.3}],[y+1.4,{maul:.35,nick:.36}],[y+2,{maul:.08}],[y+2.6,{maul:.35}]),this.reihe(c[1],[y+.3,{x:-.3,dreh:0}],[y+1.5,{dreh:-.7,braueH:-.4,nick:.1}],[y+3,{lx:-1.05,ly:.6}]),this.T(y+3.25,()=>{c[1].stoss({x:-2}),c[0].z({...n,y:-.6,braueH:1.4,maul:.5}).stoss({y:2.4,x:-3})}),this.reihe(c[0],[y+3.6,{dreh:.6,maul:.04}],[y+4.2,{dreh:0,braueH:.2}]),this.reihe(c[1],[y+3.6,{...n,y:-.6}]),this.reihe(c[2],[y+1,{nick:-.22,dreh:-.3}],[y+1.6,{dreh:-.7,nick:0}]),this.L(y+3.3,"stimme",0,{wer:c[0].key,wort:"schreck",g:f?.25:.5}),[y+4.6,"leise"]),nase:()=>(c.forEach((_,M)=>{let T=[-.8,.7,.8][M];this.reihe(_,[y+M*.15,{dreh:T,nick:-.14,lx:.16,ly:.3,lz:.84,rx:-.16,ry:.42,rz:.9,braue:.35,braueH:-.3}],[y+1.7+M*.4,{dreh:T*.1,braueH:.8}],[y+2.3+M*.4,{dreh:T}],[y+4.3,{...n,y:-.6}])}),this.L(y+.1,"stimme",0,{wer:c[0].key,wort:"tja",g:f?.2:.4}),[y+4.7,"streng"]),jury:()=>{for(let _=0;_<10;_++)this.T(y-.3+_*.3,()=>c.forEach((M,T)=>M.z({ry:(_+T)%2?.72:.42,roll:(_+T)%2?.1:-.1,y:-.45+(_%2?.06:-.03),maul:_%4<2?.45:.1})));return this.T(y+2.9,()=>this.kellenWegIn()),b(y+3.1),[y+3.6,"heiter"]},herz:()=>{for(let _=y,M=0;_<m;_+=.62,M++)this.T(_,()=>c.forEach((T,w)=>T.z({roll:M%2?.15:-.15,neig:M%2?.07:-.07,x:M%2?-.08:.08,y:-.5,lx:-.5,ly:.52,lz:.82,rx:.5,ry:.52,rz:.82,dreh:M%8>5?[.6,.3,-.6][w]:0,nick:M%8>3?-.16:0,maul:(M+w)%4?.08:.4,braueH:.8})));return[y+2.4,y+6].forEach(_=>{_<m-1&&this.T(_,()=>l.knall(_<y+4?-2.7:2.6,-.35,-.3,50,_<y+4?-1.5:1.5))}),null},schluss:()=>null,spitze:()=>null}[h.art],E=S?S():[y,"heiter"];E&&this.publikum(E[0],m,E[1],-.6),this.los(m)},s.prototype.wer=function(a,l){return this.b.puppen.find(o=>o.key===a)||this.b.puppen[l]},s.prototype.kellenWegIn=function(){let a=this.b;a.puppen.forEach(l=>{l.p.kh.z=-2.6}),a.bei(a.t+.6,()=>a.puppen.forEach(l=>{l.kelle.visible=!1}))},s.prototype.publikum=function(a,l,o,c){let h=this.b.puppen,g={...n,y:c},u=this.mod.wurzel.visible||!!this.huelle,p={tafel:m=>(h.forEach((v,y)=>this.reihe(v,[m+y*.16,{nick:-.28,dreh:[.4,0,-.4][y],braueH:.7}],[m+1.3+y*.12,{nick:.02,dreh:0,braueH:.1}])),1.9),tuscheln:m=>{let[v,y]=Math.random()<.5?[0,1]:[2,1],b=h[v],S=h[y],E=b.x0<S.x0?1:-1,_=h[3-v-y];this.reihe(b,[m,{x:E*.42,neig:-E*.1,dreh:E*.85,rx:E>0?.5:.6,ry:E>0?.8:.06,rz:E>0?.8:.46,lx:E>0?-.6:-.5,ly:E>0?.06:.8,lz:E>0?.46:.8}]);for(let M=0;M<7;M++)this.T(m+.45+M*.17,()=>b.z({maul:M%2?.1:.42}));return this.reihe(S,[m+.2,{x:-E*.22,neig:E*.08,dreh:-E*.35}],[m+1.1,{braueH:1.3,maul:.35,dreh:0}],[m+1.5,{maul:.04,nick:.16}],[m+1.75,{nick:0}]),this.reihe(_,[m+.6,{dreh:_.x0<b.x0?.85:-.85,nick:-.05,braueH:.8}]),this.T(m+2.2,()=>h.forEach(M=>M.z(g))),2.6},gast:m=>(h.forEach((v,y)=>this.reihe(v,[m+y*.2,{dreh:[.75,.7,.6][y],nick:0,braueH:.4}],[m+.7+y*.2,{nick:.2}],[m+.95+y*.2,{nick:-.03}],[m+1.6+y*.15,{dreh:0}])),2.1),kichern:m=>(h.forEach((v,y)=>{for(let b=0;b<6;b++)this.T(m+y*.1+b*.15,()=>v.z({y:c+(b%2?.07:-.03),maul:b%2?.5:.15,nick:-.1,roll:[.1,-.08,-.1][y],braueH:.8}));this.T(m+1.15+y*.1,()=>v.z(g))}),1.6),klatschen:m=>(h.forEach((v,y)=>{let b=[.18,.22,.16][y];for(let S=0;S*b<1.4;S++)this.T(m+S*b,()=>v.z({lx:S%2?-.12:-.42,rx:S%2?.12:.42,ly:.6,ry:.6,lz:.82,rz:.82,y:c+.1,nick:-.06}));this.T(m+1.55,()=>v.z(g))}),2),nicken:m=>(h.forEach((v,y)=>{for(let b=0;b<4;b++)this.T(m+y*.14+b*.3,()=>v.z({nick:b%2?-.06:.24,dreh:0}));this.T(m+1.5,()=>v.z({nick:0}))}),1.9),schuetteln:m=>{let v=Math.floor(Math.random()*3);for(let y=0;y<6;y++)this.T(m+y*.25,()=>h[v].z({dreh:y%2?.4:-.4,nick:.1,braue:.2}));return h.forEach((y,b)=>{b!==v&&this.reihe(y,[m+.3,{dreh:y.x0<h[v].x0?.7:-.7,braueH:.6}],[m+1.6,{dreh:0,nick:.12}])}),this.T(m+1.7,()=>h.forEach(y=>y.z(g))),2.1},recken:m=>{let v=Math.floor(Math.random()*3);return this.reihe(h[v],[m,{y:c+.42,dreh:-.6,nick:-.1,braueH:1}],[m+.7,{dreh:.6}],[m+1.4,{...g}]),h.forEach((y,b)=>{b!==v&&this.reihe(y,[m+.35,{dreh:y.x0<h[v].x0?.6:-.6,nick:-.08}],[m+1.5,{dreh:0,nick:0}])}),1.9}},f={heiter:["kichern","tafel","klatschen","tuscheln","gast","recken"],leise:["tafel","tuscheln","nicken","gast","recken"],streng:["schuetteln","tuscheln","tafel","gast","nicken"]}[o].filter(m=>u||m!=="gast"),x=[],d="";for(let m=a;m<l-.8;){x.length||(x=f.map(y=>[Math.random(),y]).sort((y,b)=>y[0]-b[0]).map(y=>y[1]));let v=x.pop();v===d&&(v=x.pop()||f[0]),d=v,m+=p[v](m)+Math.random()*.3}},s.prototype.stelleFest=function(a){let l=this.fest;return a.phase==="finale"?(this.b.schreibe("Alle Regeln sind verrutscht. Zwei S\xE4tze, der letzte z\xE4hlt doppelt.",""),this.b.tf.y.x=this.b.tf.y.z=0,this.altKarten(a),!0):a.phase==="ehrung"?(this.b.kam=[{t:this.b.t,...r}],this.b.puppen.forEach(o=>{o.p.y.x=o.p.y.z=-.45}),a.podium.forEach((o,c)=>{l.platzMalen(c,o),l.platz[c].sofort()}),l.pokalHer(),l.py.x=l.py.v=0,!0):a.phase==="highlight"&&a.hl?(this.b.puppen.forEach(o=>{o.p.y.x=o.p.y.z=-.6}),this.b.schreibe(a.hl.text,a.hl.name),this.b.tf.y.x=this.b.tf.y.z=0,l.leisteMalen(a.hl.titel,a.hl.zusatz),l.leiste.sofort(),!0):((a.phase==="thema"||a.phase==="schreiben")&&this.altKarten(a),!1)}}var na=-3.9,ih={rx:.33,ry:.4,rz:.86},sh={lx:-.62,ly:.02,lz:.5},yl=4.15;function Cd(s,{TOTALE:e,RUHE:t}){let n={p:[.62,2.5,17.6],z:[.46,2.5,0],scharf:[1,1.2,1.7],f:21.4,blende:2},i={p:[.62,2.9,18.2],z:[.46,2.9,0],scharf:[1,1.2,1.7],f:21.8,blende:2};s.SCHAU={p:[.95,1.75,16.9],z:[.55,1.98,0],scharf:[1,1.2,1.7],f:21.3,blende:1.9};let r=s.prototype;r.modBauen=function(){let a=this.b,l=a.mehr,o=this.mod=new ea("david",0);a.sz.add(o.wurzel),o.wurzel.visible=!1,o.p.y.x=o.p.y.z=na,o.p.z.x=o.p.z.z=2.55,o.p.maul.k=1500,o.p.maul.d=62,o.z({...ih,...sh}),["rx","ry","rz","lx","ly","lz"].forEach(c=>{o.p[c].x=o.p[c].z}),a.verraumen(),a.mehr={schritt:c=>{l.schritt(c),o.wurzel.visible&&(this.modMund(),o.schritt(c),o.p.y.z<=na&&o.p.y.x<na+.15&&(o.wurzel.visible=!1))},stelle:c=>{l.stelle(c),o.wurzel.visible&&o.stelle(c)}}},r.modRaeumen=function(){this.huelle=null,this.mod&&this.mod.z({y:na,maul:0,beug:0})},r.modMund=function(){let a=this.huelle;if(!a)return;let l=Math.round((this.b.t-a.t0)*a.rate),o=a.werte[l]||0;this.mod.p.maul.z=o<.08?.01:Math.min(1,.12+o*.8),o>.55&&Math.random()<.03&&(this.mod.p.nick.v+=.5)},r.modHer=function(a,l=0,o={}){let c=this.mod;this.T(a,()=>{c.wurzel.visible||(c.p.y.x=-2.9,c.p.x.x=c.p.x.v=0,c.x0=l),c.wurzel.visible=!0,c.p.x.z=l-c.x0,c.z({y:-.08,neig:0,beug:0,dreh:0,nick:0,roll:0,braue:0,braueH:.3,...ih,...sh,...o}).stoss({y:3.6,neig:l>0?-.8:.8})}),this.L(a,"plopp",[l,0,2.5])},r.modWeg=function(a){this.T(a,()=>{this.mod.z({y:na,maul:0,nick:.1})}),this.L(a,"plopp",[this.mod.x0,0,2.5],{ab:!0})},r.modTut=function(...a){a.forEach(([l,o])=>this.T(l,()=>this.mod.z(o)))},r.modStimme=function(a){let l=this.stimmhuelle?this.stimmhuelle(a):null;return this.huelle=l?{...l,t0:this.t0}:null,l&&(this.anUhr=!0),!!l},r.modSaetze=function(a,l){let o=[],c=1,h=0;return a.werte.forEach((g,u)=>{if(g<.08){c+=1/a.rate;return}c>=.3&&o.push(u/a.rate),c=0,h=u/a.rate}),{satz:o.length?o:[.2],ende:h||Math.max(.6,l-.6)}},r.PLATZ=yl,r.modPlatz=function(a,l={}){let o=this.mod;return o.wurzel.visible&&o.p.y.x>-1.2&&Math.abs(o.x0+o.p.x.x-yl)<.5?(o.p.x.z=yl-o.x0,o.z({y:-.08,neig:0,beug:0,roll:0,braue:0,...ih,...sh,...l}),!0):(this.modHer(a,yl,l),!1)},r.modRede=function(a,l,o,c){let h={lx:-.62,ly:.02,lz:.5,roll:0,neig:0,nick:0,y:-.08,braueH:.3},g={tafel:[[0,{dreh:-.6,nick:-.24,lx:-1,ly:1.02,lz:.62,braueH:.9}],[.55,{ly:.86}],[.8,{ly:1.04}],[1.25,{...h,dreh:.02}]],publikum:[[0,{dreh:.06,nick:.04,lx:-.46,ly:.5,lz:1.05,neig:-.04}],[.5,{lx:-.72,ly:.56}],[1.2,{...h,dreh:-.1}]],achsel:[[0,{dreh:-.12,lx:-1,ly:.6,lz:.66,roll:.17,braueH:1.2,y:0}],[.75,{roll:-.1}],[1.15,{...h}]],jury:[[0,{dreh:-.85,nick:.02,lx:-1.02,ly:.4,lz:.5}],[.6,{ly:.54}],[1.3,{...h,dreh:0}]],brust:[[0,{dreh:.12,lx:-.1,ly:.3,lz:.84,roll:-.1,nick:.06}],[1.25,{...h}]],finger:[[0,{dreh:-.05,lx:-.6,ly:1.02,lz:.7,nick:-.1,braueH:1}],[.3,{ly:.84}],[.5,{ly:1.04}],[.7,{ly:.86}],[1.25,{...h}]],vertraut:[[0,{neig:.09,nick:.16,braue:.25,dreh:.1,lx:-.34,ly:.72,lz:.92,y:-.16}],[1.4,{...h,braue:0}]]},u=Object.keys(g),p=a,f="",x=[];for(let d=0;p<l-.5&&d<40;d++){x.length||(x=u.map(b=>[Math.random(),b]).sort((b,S)=>b[0]-S[0]).map(b=>b[1]));let m=d||!c?x.pop():c;m===f&&(m=u[(u.indexOf(m)+1)%u.length]),f=m;let v=o.find(b=>b>p+1.1),y=v&&v-p<3.2?v:p+2.1+Math.random()*.6;g[m].forEach(([b,S])=>{p+b<y-.05&&this.T(p+b,()=>this.mod.z(S))}),d%2&&this.T(p+.1,()=>this.mod.stoss({y:.9})),p=y}this.T(l,()=>this.mod.z({...h,dreh:0}))},r.horchen=function(a,l,o){let c=this.b.puppen;for(let h=a,g=0;h<l-.3;h+=.55+Math.random()*.5,g++){let u=[0,2,1][g%3],p=Math.random(),f=g<3||p<.5?{dreh:[.75,.7,.6][u],nick:-.02,braueH:.35}:p<.75?{dreh:[.35,.1,-.35][u],nick:-.26,braueH:.6}:{dreh:[.6,g%2?-.65:.65,-.65][u],nick:.05,braueH:.1};this.T(h,()=>c[u].z({...f,y:o+(p-.5)*.08,roll:(p-.5)*.16}))}},r.redeAuf=function(a,l,o={}){let c=a.ansage;if(!c||!this.modStimme(c.key))return null;this.anUhr=!0,this.b.weit.z=1;let h=this.modSaetze(this.huelle,c.dauer),g=this.modPlatz(.05,o);if(l){let u=l;this.istTotale?this.fahrt(0,1.1,u):this.schnitt(0,u)}return{...h,steht:g,letzt:h.satz.length>1?h.satz[h.satz.length-1]:Math.max(.8,h.ende*.5),weg:Math.min(h.ende+.7,Math.max(1.6,c.dauer+.4))}},r.standRede=function(a){let l=this.redeAuf(a,n);if(!l)return!1;let o=this.b,c=o.puppen,h=-.3,g={...t,y:h},u=+a.ansage.key.slice(5)||1;this.ruhe({y:h}),this.kellenWeg(),this.summeWeg(),this.tafelHoch(),this.L(0,"seil",[-.4,3.3,.5]),this.T(.8,()=>this.fleckenWeg()),this.modRede(l.satz[0],l.ende,l.satz,"tafel");let p=[0,l.ende-.5,l.letzt+.3,l.letzt+.5,l.letzt+.3,l.ende-.1][u];this.horchen(.7,p,h),this.T(p-.02,()=>c.forEach(d=>d.z(g)));let f={1:()=>{let d=(m,v,y)=>this.reihe(c[v],[m,{y:h+.14,lx:-1.04,ly:.66,lz:.66,rx:1.04,ry:.66,rz:.66,roll:[.2,-.18,.2][v],braueH:1.3,dreh:y,nick:-.06,maul:.14}],[m+.34,{roll:[-.14,.14,-.14][v]}],[m+.8,{...g,dreh:y}]);return[0,2,1].forEach((m,v)=>{d(p+v*.42,m,[.45,0,-.45][m]),v<2&&this.L(p+v*.42+.1,"stimme",m,{wer:c[m].key,wort:m?"oh":"tja",g:.3})}),[0,1,2].forEach(m=>d(p+2+m*.06,m,0)),3.2},2:()=>(c.forEach((d,m)=>{let v=[8,6,9][m],y=[.27,.36,.23][m];for(let b=0;b<v;b++)this.T(p+m*.16+b*y,()=>d.z({dreh:(b%2?-.5:.5)*(1-b/v*.45),nick:.08,braue:-.12,braueH:1.1,maul:b<3?.3:.04}));this.reihe(d,[p+m*.16+v*y,{dreh:0,nick:.3,braueH:-.4,y:h-.1}],[p+3.5+m*.1,{...g}])}),this.reihe(c[1],[p+.3,{rx:.22,ry:1.02,rz:.84}],[p+2.7,{rx:.6,ry:.06,rz:.46}]),this.L(l.ende+.3,"stimme",0,{wer:c[0].key,wort:"murmel",g:.35}),3.8),3:()=>(c.forEach((d,m)=>{this.T(p+m*.05,()=>d.z({dreh:0,nick:-.12,maul:.5,braueH:1.6}).stoss({y:2.6})),this.reihe(d,[p+.75,{maul:.02}],[p+1+m*.12,{dreh:[.85,-.75,-.85][m],nick:0,braueH:1.2}],[p+1.75+m*.1,{dreh:[.3,.75,-.3][m]}],[p+2.4+m*.08,{dreh:0,braueH:1.4}]);for(let v=0;v<6;v++)this.T(p+2.5+v*.16,()=>d.z({y:h-.09*(v+1)}));this.reihe(d,[p+3.9+m*.2,{y:h-.12,nick:-.42,dreh:[-.5,.3,.5][m],maul:.22,braueH:.8}],[p+4.5+m*.2,{roll:.12}],[p+5+m*.2,{roll:-.12,dreh:[-.3,-.3,.3][m]}],[p+5.8+m*.1,{...g}])}),this.L(p+.05,"stimme",2,{wer:c[2].key,wort:"huch",g:.3}),6.2),4:()=>(c.forEach((d,m)=>{let v=[.3,.4,.25][m];for(let y=0;y*v<2.2;y++)this.T(p+m*.12+y*v,()=>d.z({nick:y%2?-.12:.34,dreh:0,braueH:y%2?.6:.1,y:h+(y%2?.03:-.03)}));this.reihe(d,[p+2.5,{dreh:[.7,.65,-.7][m],nick:0}],[p+2.8+m*.1,{nick:.28}],[p+3.1+m*.1,{nick:-.04}],[p+3.7,{...g}])}),3.9),5:()=>(c.forEach((d,m)=>{let v=[.17,.21,.15][m];for(let y=0;y*v<3;y++)this.T(p+m*.1+y*v,()=>d.z({lx:y%2?-.1:-.44,rx:y%2?.1:.44,ly:.62,ry:.62,lz:.84,rz:.84,y:h+.16+(y%4<2?.05:-.05),roll:y%8<4?.1:-.1,dreh:y*v<1.4?0:[.4,.2,.3][m],nick:-.1,maul:y%6<3?.5:.15,braueH:1}));this.T(p+3.15+m*.1,()=>d.z(g))}),this.T(p+.3,()=>{o.knall(-2.7,-.35,-.3,60,-1.5),o.knall(2.4,-.35,-.3,60,1.2)}),3.4)}[u],x=f?f():0;return this.reihe(this.mod,[l.weg-.35,{dreh:-.5,nick:0}]),this.modWeg(l.weg+.15),this.los(Math.max(l.weg+.8,p+x)),!0},r.vorEntlarvung=function(a){let l=this.redeAuf(a,null);if(!l)return!1;let o=this.b,c=o.puppen;this.fahrt(.05,1.2,s.SCHAU),this.T(.5,()=>{o.himmel.z=.5}),this.modRede(l.satz[0],l.ende,l.satz,"jury"),c.forEach((d,m)=>{this.T(.35+m*.12,()=>d.z({dreh:.6,braueH:1.4,maul:.4}).stoss({y:1.6})),this.T(.8+m*.12,()=>d.z({maul:.03}))});let h=a.finale?l.letzt+.2:1.3;a.finale&&(this.horchen(1.2,h,0),this.reihe(c[0],[h,{dreh:.85,rx:1.12,ry:.7,rz:.7,braueH:.9}],[h+1.5,{rx:.6,ry:.06,rz:.46}]),this.reihe(c[1],[h+.35,{dreh:.8,rx:1.12,ry:.7,rz:.7,braueH:.9}],[h+1.6,{rx:.6,ry:.06,rz:.46}]),this.reihe(c[2],[h+.7,{dreh:-.85,lx:-1.12,ly:.7,lz:.7,braueH:.9}],[h+1.7,{lx:-.6,ly:.06,lz:.46}]));let g=a.finale?h+1.6:h,u=[-1.12,-.95,-1.2],p=Math.max(g+2.6,l.ende+.4),f=9;c.forEach((d,m)=>{for(let v=0;v<f;v++)this.T(g+m*.13+(p-g)*v/f,()=>d.z({y:u[m]*(v+1)/f,dreh:[[.7,-.6,-.7],[0,.1,0],[.5,.65,-.5]][v%3][m],nick:v%3===1?-.1:.06,braueH:.8+.5*(v%2),lx:-.42,ly:.3+.25*v/f,lz:.72,rx:.42,ry:.3+.25*v/f,rz:.72}))});let x=(d,m,v)=>{for(let y=d,b=0;y<m;y+=.065,b++)this.T(y,()=>c.forEach((S,E)=>S.z({x:(b+E)%2?v:-v})))};x(g+.4,p,.016),x(p,p+1.2,.026),this.L(g+.8,"stimme",2,{wer:c[2].key,wort:"ohoh",g:.28}),this.L(p+.2,"beben",1,{d:.8}),this.T(p+1.25,()=>c.forEach(d=>d.z({x:0})));for(let d=0;d<14;d++){let m=[0,2,1,2,0,1][d%6],v=p+1.7+d*1.9;this.reihe(c[m],[v,{y:u[m]+.5,dreh:-.5,nick:-.05,braueH:1.3}],[v+.55,{dreh:.55}],[v+1.1,{y:u[m],dreh:0,nick:.06}])}return this.reihe(this.mod,[l.weg-.3,{dreh:-.7}]),this.modWeg(l.weg+.2),this.los(p+28),!0},r.abschied=function(a){let l=this.redeAuf(a,i);if(!l)return!1;let o=this.b,c=o.puppen,h=c.find(y=>y.key==="oma")||c[1],g=-.42,u={...t,y:g},p=this.mod;this.ruhe({y:g}),this.kellenWeg(),this.summeWeg(),this.tafelHoch(),this.T(.2,()=>{o.knall(-2.7,-.35,-.3,70,-1.5),o.knall(2.6,-.35,-.3,70,1.5)}),this.modRede(l.satz[0],l.ende,l.satz.filter(y=>y<l.letzt+.1),"publikum"),this.horchen(.6,l.letzt+.5,g);let f=l.letzt+.55;c.forEach((y,b)=>{y!==h&&this.reihe(y,[f+b*.1,{dreh:y.x0<h.x0?.8:-.8,nick:.02,braueH:.9,maul:.25}],[f+.7+b*.1,{maul:.03}])}),this.reihe(h,[f+.15,{dreh:0,braueH:1.5,maul:.5,nick:-.12}],[f+.6,{dreh:-.5,maul:.04}],[f+1.05,{dreh:.5}]);let x=Math.max(l.ende+.35,f+1.4),d=y=>{[...c,p].forEach((b,S)=>{let E=b===p?-.08:g;this.reihe(b,[y-.4,{dreh:0,nick:-.12,roll:0,neig:0,maul:.04,braueH:.5,y:E+.1,...b===p?{lx:-.95,ly:.5}:{lx:-.95,ly:.45,rx:.95,ry:.45}}],[y+S*.05,{...b===p?{beug:.62,nick:.42}:nh(b),y:b===p?E-.02:E+.12,...b===p?{lx:-.3,ly:.28,lz:.8}:{lx:-.95,ly:.02,rx:.95,ry:.02}}],[y+1+S*.05,{beug:0,nick:-.08,y:E,braueH:.8,...b===p?{}:{z:0}}])})};d(x);let m=x+1.5,v=Math.max(x+1.1,a.ansage.dauer);this.T(v,()=>{o.knall(-2.7,-.35,-.3,130,-1.5),o.knall(2.6,-.35,-.3,130,1.5),o.strom.z=1.2}),this.L(v,"knall",1),this.T(v+1.4,()=>{o.strom.z=1});for(let y=0;y<15;y++)this.T(m+y*.19,()=>{c.forEach((b,S)=>{let E=(y+S)%2;b.z({y:g+.06,rx:E?1.14:.78,ry:1.12,rz:.6,roll:E?.08:-.08,maul:y%5<2?.5:.1,dreh:0,nick:-.06,braueH:1})}),y<11&&p.z({lx:y%2?-1.12:-.72,ly:1.12,lz:.66,dreh:y<6?0:-.5,roll:y%2?.06:-.06,braueH:.9})});return this.modWeg(m+2.4),this.T(m+3,()=>c.forEach(y=>y.z(u))),d(m+3.9),this.T(m+5.3,()=>c.forEach(y=>y.z(u))),this.los(m+5.6),!0}}var Ci={p:[.55,1.6,15.8],z:[.12,1.85,0],f:20.5,blende:2.4},_l=[{p:[-2,1.25,10.8],z:[-2.3,1.09,0],scharf:[-2.7,1.2,.8],f:15.2,zu:.018,blende:1.7},{p:[.7,1.1,10.2],z:[.18,1.32,0],scharf:[.06,1.2,.6],f:17.8,zu:.024,blende:1.7},{p:[1.6,1.2,11.2],z:[2.12,1.24,0],scharf:[2.66,1.3,.6],f:16.1,zu:.015,blende:1.7}],sa={y:0,x:0,z:0,neig:0,beug:0,dreh:0,nick:0,roll:0,maul:.02,braue:0,braueH:0,quetsch:0,lx:-.6,ly:.06,lz:.46,rx:.6,ry:.06,rz:.46},hx=["Null.","Eins.","Zwei.","Drei.","Vier.","F\xFCnf.","Sechs!","Sieben!","Acht!!","Neun!!!"],ux={kroko:[[["Pfui!","Abf\xFChren!","Raus!"],"ruhe"],[["Hm.","Geht so.","Na ja."],"tja"],[["Zwo.","Nicht \xFCbel.","Oho."],"zwei"],[["Drei!","Freispruch!","Genial!"],"boah"]],oma:[[["N\xF6.","Schlimm.","Fr\xFCher: nein."],"null"],[["Na ja.","Setz dich.","Mitleid."],"lies"],[["Brav.","Nett.","Iss was!"],"na"],[["Zack!","Mein Schatz!","Herrlich!"],"zack"]],koenig:[[["Igitt!","Kerker!","Frechheit!"],"huch"],[["Oh je.","M\xFCde.","G\xE4hn."],"ohoh"],[["Oh!","H\xFCbsch.","F\xFCrstlich."],"oh"],[["Drei!!","Jaaa!","Ritterschlag!"],"drei3"]]},dx={kroko:["Ruhe!","ruhe"],oma:["Na?","na"],koenig:["Hallo!","hallo"]},nr=class{constructor(e,t,n,i){this.b=new pl(e,t,n),this.quelle=i||(()=>null),this.alt=null,this.nr=0,this.b.kam=[{t:0,...Ci}],this.b.tf.y.x=this.b.tf.y.z=4.4,this.introBauen(),this.festBauen(),this.modBauen()}T(e,t){this.b.bei(this.t0+e,t)}reihe(e,...t){t.forEach(([n,i])=>this.T(n,()=>e.z(i)))}L(e,t,n,i){let r=typeof n=="number"?[[-2.7,.06,2.7][n],1.2,.3]:n;this.ton.push({t:e,art:t,ort:r,...i})}sagt(e,t,n,i,r=1,a=1){let l=this.b.puppen[t];this.T(e,()=>this.b.blase(l,n,r)),this.L(e,"stimme",t,{wer:l.key,wort:i,g:a})}K(e,t,n=1){this.dateien.push({t:e,key:t,g:n})}rums(e,t){this.b.puppen.forEach(n=>{n.p.y.z>-1&&n.stoss({y:t/(1+Math.abs(n.x0-e)*.45),roll:(n.x0-e)*-.12*t})})}schnitt(e,t){this.b.kam.push({t:this.t0+e,schnitt:!0,...t})}fahrt(e,t,n){this.b.kam.push({t:this.t0+e,d:t,...n})}beginne(){let e=this.b,t=e.kam.reduce((r,a,l)=>a.t<=e.t?l:r,0),n=e.blick(e.t,t),i=r=>[r.x,r.y,r.z];if(e.plan=[],this.req&&this.req.raeume(),this.fest&&this.fest.raeume(),this.modRaeumen(),this.untertitel&&this.untertitel(""),this.anUhr=!1,e.kegel.z=0,e.weit.z=0,e.halt=null,e.himmel.z=1,e.flug=null,e.tomate.visible=!1,this.t0=e.t,this.ton=[],this.dateien=[],this.istTotale=n.p.z>15,e.kam=[{t:e.t,p:i(n.p),z:i(n.z),scharf:i(n.s),f:n.f,blende:n.b}],e.strom.z=e.himmel.z=1,e.konf.teile=e.konf.teile.slice(-380),e.tropfen.teile=e.tropfen.teile.slice(-60),e.blasen.forEach((r,a)=>{r.ab=Math.min(r.ab,e.t),r.h=[1.72,2.06,2.28][a]}),this.klang){let{aus:r,ctx:a}=this.klang;try{r.gain.cancelScheduledValues(a.currentTime),r.gain.setTargetAtTime(0,a.currentTime,.05),setTimeout(()=>r.disconnect(),400)}catch{}this.klang=null}e.puppen.forEach(r=>{r.p.dreh.k=150,r.p.dreh.d=15,r.p.y.k=150,r.p.y.d=13})}los(e){this.bis=this.t0+e,this.uhr0=performance.now()+30;let t=this.s&&this.s.phase==="intro"&&this.stimme?this.stimme():null,n=this.stumm?null:this.quelle();if(!n||n.state!=="running")return;let i=this.b,r=this.t0,a=i.kam;this.L(0,"keller",null,{d:e+.4});try{if(this.klang={ctx:n,aus:Ed(n,this.ton,{start:n.currentTime+.03,laut:t?.5:.8,dauer:e+.5,blick:l=>i.blick(r+Math.max(0,l),a.reduce((o,c,h)=>c.t<=r+l?h:o,0))})},this.dateien.forEach(({t:l,key:o,g:c})=>{let h=this.klangdatei&&this.klangdatei(o);if(!h)return;let g=n.createBufferSource(),u=n.createGain();g.buffer=h,u.gain.value=c,g.connect(u),u.connect(this.klang.aus),g.start(n.currentTime+.03+l)}),t){let l=n.createBufferSource(),o=n.createGain();l.buffer=t,o.gain.value=1,l.connect(o),o.connect(n.destination),l.start(n.currentTime+.03);let c=this.klang.aus;this.klang.aus={gain:{cancelScheduledValues:h=>{c.gain.cancelScheduledValues(h),o.gain.cancelScheduledValues(h)},setTargetAtTime:(...h)=>{c.gain.setTargetAtTime(...h),o.gain.setTargetAtTime(...h)}},disconnect:()=>{c.disconnect(),o.disconnect()}}}}catch(l){console.warn("Jury-Ton",l)}}da(e){return!this.s||this.s.phase!=="entlarvung"||e>=this.s.weg}ruhe(e={}){this.b.puppen.forEach((t,n)=>t.z({...sa,...e,y:this.da(n)?e.y||0:-2.7}))}kellenWeg(){this.b.puppen.forEach(e=>{e.p.kh.z=-2.6}),this.T(.6,()=>this.b.puppen.forEach(e=>{e.kelle.visible=!1}))}summeWeg(){let e=this.b;e.dk.x.z=6.5,this.T(1.1,()=>{e.deckel.visible=!1})}fleckenWeg(){let e=this.b.flecken;e.traverse(t=>{t.geometry&&t.geometry.dispose()}),e.clear(),this.b.fleck=null}tafelHoch(){this.b.tf.y.z=4.4,this.b.tf.rz.z=0}tafel(e,t,n){let i=this.b,r=i.tf.y.x>3;r||this.tafelHoch();let a=e+(r?0:.62);return this.T(a-.05,()=>{this.fleckenWeg(),i.schreibe(t,n),i.tf.rz.z=0}),this.T(a,()=>{i.tf.y.z=0,i.tf.rz.v=.5}),this.T(a+.35,()=>{i.wackel.v+=3,i.tf.rx.v=1.2,i.pendel.v+=.42}),this.L(a,"seil",[-.4,3.3,.5]),this.L(a+.36,"pappe",[-.4,3.3,.5]),a}setze(e){let t=this.b,n=this.alt;e.figuren.join()!==t.puppen.map(a=>a.key).join()&&(t.puppen.forEach(a=>{t.sz.remove(a.wurzel),a.wurzel.traverse(l=>{l.geometry&&l.geometry.dispose()}),[a.kelleT].forEach(l=>l.dispose())}),(t.blasen||[]).forEach(a=>t.sz.remove(a.g)),t.besetze(e.figuren.map((a,l)=>[a,e.namen[l]]))),this.alt=e,this.s=e,this.nr++,this.beginne();let r=this["p_"+e.phase]||this.p_stand;if(!n&&e.phase!=="jury"&&e.phase!=="intro")return this.stelle(e);r.call(this,e,n)}stelle(e){let t=this.b;t.auf.x=t.auf.z=1,this.ruhe(),t.puppen.forEach(i=>{i.p.y.x=i.p.y.z}),t.kam=[{t:t.t,...Ci}];let n=e.phase==="text"?e.text:e.phase==="thema"||e.phase==="schreiben"?e.thema:"";n&&(t.schreibe(n,e.phase==="text"?e.autor:""),t.tf.y.x=t.tf.y.z=0),e.noten&&(e.noten.forEach((i,r)=>{let a=t.puppen[r];a.zeigeNote(i),a.p.kh.x=0,a.z(ia)}),t.summe(e.noten.reduce((i,r)=>i+r,0)*(e.faktor||1)),t.dk.x.x=t.dk.x.v=0,t.dk.h.x=t.dk.h.z=0),this.stelleFest(e),this.los(.5)}p_jury(){let e=this.b;this.tafelHoch(),this.kellenWeg(),this.summeWeg(),e.auf.z=0,e.puppen.forEach(l=>l.z({...sa,y:-2.7}));let t=e.auf.x>.2?1.1:.1,[n,i,r]=e.puppen;this.fahrt(0,1,Ci),this.T(t,()=>{this.fleckenWeg(),e.auf.z=1}),this.L(t,"laken",[0,.1,1]),[n,i,r].forEach((l,o)=>{let c=t+.75+o*.85;this.T(c,()=>l.z({y:0,maul:.3}).stoss({y:4,neig:1.4-o,roll:o*1.4})),this.L(c,"plopp",o),this.sagt(c+.3,o,...dx[l.key],1.15,.85),this.reihe(l,[c+.3,{maul:.8,nick:-.15,rx:.95,ry:.95}],[c+.55,{maul:.15}],[c+.7,{maul:.6}],[c+.95,{maul:.02,nick:0,rx:.6,ry:.06,dreh:o<1?.5:o>1?-.5:0}])}),this.L(t,"noten",null,{bpm:132,g:.5,trommel:[0,2,4,6],dose:[[1,700],[3,700],[5,700],[5.5,900],[6.5,700]],kamm:[[2,65,.45],[2.5,67,.45],[3,68,.9],[4,65,.45],[4.5,63,.45],[5,60,.9]]});let a=this.tafel(t+4.1,fx,"");this.schreck(a+.3),this.los(t+6.6)}schreck(e){this.b.puppen.forEach((t,n)=>{if(t.key==="oma")return this.reihe(t,[e+.4,{dreh:-.3}],[e+.85,{dreh:.1,nick:-.3,braueH:.8}],[e+1.6,{nick:-.12,braueH:.2}]);this.T(e,()=>t.z({braueH:1.3,nick:-.2,maul:.8}).stoss({y:t.key==="koenig"?3:0,quetsch:-1.4,neig:2})),this.L(e+.03,"stimme",n,{wer:t.key,wort:t.key==="koenig"?"huch":"schreck",g:.6}),t.key==="koenig"?this.reihe(t,[e+.2,{y:-1,maul:0}],[e+.8,{y:-.6,dreh:-.5,braueH:.9}],[e+1.3,{y:0,nick:-.2,dreh:-.4,braueH:.3}]):this.reihe(t,[e+.25,{maul:.02}],[e+.5,{dreh:.3,nick:-.12,braueH:.3}])})}p_thema(e,t){this.b.auf.z=1,this.ruhe(),this.kellenWeg(),this.summeWeg(),this.totale();let n=e.ansage&&!(t&&t.phase==="thema")?this.rundenschild(e.ansage):.1;n>1&&this.tafelHoch();let i=this.tafel(n,e.thema,"");n>1&&this.T(n-.1,()=>{this.b.tf.y.x=4.4}),this.schreck(i+.3),this.altKarten(e),this.los(i+2.6)}totale(){this.istTotale?this.fahrt(0,.8,Ci):this.schnitt(0,Ci)}p_schreiben(e,t){this.ruhe({y:e.runde?-.62:0}),this.kellenWeg(),this.summeWeg(),this.totale(),t.phase!=="thema"&&this.tafel(.1,e.thema,""),[0,1,2].forEach(n=>this.L(.05+n*.09,"plopp",n,{ab:!0})),this.altKarten(e,t.phase!=="thema"),this.gast=this.b.t+24,this.los(1.4)}p_stimmen(){this.liste()}p_stand(e){this.standRede(e)||this.liste()}liste(){this.ruhe({y:-.35}),this.kellenWeg(),this.summeWeg(),this.totale(),this.tafelHoch(),this.L(0,"seil",[-.4,3.3,.5]),this.T(.8,()=>this.fleckenWeg()),this.los(1.4)}p_text(e){if(e.noten)return this.urteil(e);this.ruhe(),this.kellenWeg(),this.summeWeg(),this.totale();let t=this.tafel(.1,e.text,e.autor);this.b.puppen.forEach((n,i)=>{this.reihe(n,[t+.45,{nick:-.24,dreh:[.5,0,-.45][i],braueH:.5}],[t+1.1+i*.2,{dreh:[.3,-.25,-.2][i],maul:.2}],[t+1.3+i*.2,{maul:.02}],[t+1.8+i*.2,{dreh:[.6,.25,-.6][i],maul:.18}],[t+2+i*.2,{maul:.02}]),i<2&&this.L(t+1.1+i*.5,"stimme",i,{wer:n.key,wort:n.key==="koenig"?"oh":n.key==="oma"?"lies":"murmel",g:.35})}),this.los(t+2.8)}urteil(e){let t=this.b,n=a=>Math.floor(Math.random()*a);this.ruhe(),t.puppen.forEach(a=>{a.kelle.visible=!1,a.p.kh.x=a.p.kh.z=-2.6});let i=.15,r=!1;e.noten.forEach((a,l)=>{let o=t.puppen[l],c=t.puppen.filter(x=>x!==o),[h,g]=ux[o.key][a],u=h[n(h.length)],p=x=>x.x0<o.x0?.7:-.7;c.forEach(x=>this.T(i+.15+n(3)*.1,()=>x.z({dreh:p(x),nick:0,maul:.02})));let f=a===0&&!r&&n(3)>0;f?(r=!0,i=this.wurf(i,l)):this.schnitt(i,_l[l]),i=this["n"+a](i,l,o,u,g,f)}),this.summe(i,e.noten.reduce((a,l)=>a+l,0))}kelle(e,t,n,i){let r=this.b.puppen[t];this.T(e,()=>{r.zeigeNote(n),r.z({...ia,...i})}),this.L(e,"kelle",t)}wurf(e,t){let n=this.b,i=n.puppen[t],r=t===2?2.42:-2.48,a=-.6;this.schnitt(e,_l[t]),this.reihe(i,[e,{nick:.2,braue:.5,braueH:-.6}],[e+.5,{rx:.7,ry:-.75,neig:-.08}]),this.L(e+.5,"kram",t),this.T(e+.76,()=>{n.greif(i),i.z({rx:.92,ry:.62,rz:.62,neig:.02,dreh:.4,nick:.1})}),this.L(e+.8,"matsch",t);let l=e+1.25;return this.schnitt(l,{p:[.3,1.45,14.6],z:[-.3,2.2,0],f:19.4,blende:2.2}),this.reihe(i,[l+.05,{dreh:.3,neig:-.3,rx:1.12,ry:1,rz:-.2,nick:-.1,y:-.08}]),this.T(l+.42,()=>i.z({dreh:-.35,neig:.3,rx:.84,ry:1.18,rz:1.1,maul:.72,y:.1}).stoss({rx:-1.5,rz:5,neig:1.2})),this.T(l+.5,()=>n.wirf(i,{x:r,y:a})),this.L(l+.46,"wurf",t),this.L(l+.88,"platsch",[-.4,3.3,.5]),this.L(l+.9,"pappe",[-.4,3.3,.5]),this.reihe(i,[l+.65,{rx:.74,ry:.3,neig:.2,y:0}],[l+.85,{rx:.7,ry:-.55,rz:.5,neig:0,maul:.1,nick:-.2,dreh:0}]),n.puppen.forEach(o=>{o!==i&&(this.T(l+.92,()=>o.z({nick:-.3,maul:.75,braueH:1.2,y:-.25}).stoss({y:-3})),this.reihe(o,[l+1.2,{maul:.04,y:0,nick:0,braueH:.3}]))}),l+1.15}n0(e,t,n,i,r,a){let l=e+(a?.05:.7);if(!a){this.reihe(n,[e,{nick:.22,braue:.5,braueH:-.6}]);for(let c=0;c<4;c++)this.T(e+.2+c*.13,()=>n.z({dreh:c%2?.28:-.28}));let o=this.b.strom;[[.3,.5],[.38,.95],[.46,.55],[.6,1]].forEach(([c,h])=>this.T(e+c,()=>{o.z=h})),this.L(e+.3,"flacker",[-3.45,4.1,1.1]),this.L(e+.46,"flacker",[-3.45,4.1,1.1])}return this.kelle(l,t,0,{dreh:0,nick:.08,maul:.5,braue:.3,braueH:-.3}),this.T(l+.28,()=>n.z({maul:0})),this.sagt(l+.08,t,i,r,1.05),this.L(l+.55,"punkte",t,{wer:n.key,n:0}),l+1.6}n1(e,t,n,i,r){this.reihe(n,[e,{roll:.22,nick:.05}],[e+.45,{roll:-.2,braueH:.5}]);let a=e+.85;return this.kelle(a,t,1,{roll:.12,neig:.06,maul:.4,braueH:.5,ry:.34,lx:-.8,ly:.4}),this.reihe(n,[a+.25,{maul:.05}],[a+.45,{lx:-.6,ly:.06,roll:0}]),this.sagt(a+.08,t,i,r,1),this.L(a+.62,"punkte",t,{wer:n.key,n:1}),a+1.4}n2(e,t,n,i,r){this.reihe(n,[e,{roll:.16,nick:.1}],[e+.4,{roll:-.12,dreh:.1}],[e+.7,{roll:0,nick:.3,y:-.5,rx:.78,ry:-.1,maul:0}]);let a=e+1.05;return this.kelle(a,t,2,{y:.06,nick:-.12,dreh:-.1,maul:.85,braueH:.9}),this.reihe(n,[a+.27,{maul:.12,y:0}],[a+.42,{maul:.6}],[a+.62,{maul:.02,nick:0}],[a+.8,{nick:.16}],[a+.95,{nick:-.05}]),this.sagt(a+.06,t,i,r,1.1),this.L(a+.7,"punkte",t,{wer:n.key,n:2,takt:.27}),a+1.6}n3(e,t,n,i,r){let a=this.b;for(let o=0;o<6;o++)this.T(e+.1+o*.07,()=>n.z({x:o%2?.025:-.025}));this.T(e+.55,()=>n.z({y:-.8,x:0,nick:.25,rx:.85,ry:-.2})),this.L(e+.15,"beben",t,{d:.4}),this.L(e+.57,"plopp",t,{ab:!0});let l=e+.9;this.kelle(l,t,3,{y:.16,nick:-.12,maul:1,braueH:1.4,lx:-.92,ly:1.05,ry:.66}),this.T(l,()=>{n.stoss({y:4.5}),a.wackel.v+=3,a.pendel.v+=.5,a.strom.z=1.32,a.strom.v+=6,a.knall(n.x0-.04,-.35,-.3,170,n.x0-1.1*Math.sign(n.x0||1)),this.rums(n.x0,1.8)}),this.T(l+1.2,()=>{a.strom.z=1}),this.L(l,"knall",t);for(let o=0;o<6;o++)this.T(l+.34+o*.2,()=>n.z({y:o%2?.16:-.04,lx:o%2?-.78:-1.05,roll:o%2?.12:-.12,maul:o%2?.95:.3}));return this.T(l+1.6,()=>n.z({y:0,roll:0,maul:.1,lx:-.6,ly:.06})),this.sagt(l+.1,t,i,r,1.35),this.L(l+.08,"punkte",t,{wer:n.key,n:3,takt:.3}),l+1.85}summe(e,t){let n=this.b,i=n.puppen[0],r=this.s.faktor||1;this.fahrt(e,.9,Ci),this.T(e+.5,()=>{n.dk.x.x=5.5,n.dk.h.x=-1.02,n.summe(t*r),n.puppen.forEach(c=>c.z({dreh:c.x0<0?-.6:-.65,nick:-.15,braueH:.9,roll:0}))}),this.L(e+.53,"deckel",[-3.6,3,1.3]),this.T(e+.79,()=>i.z({y:-1.05,nick:.1,maul:0}).stoss({y:-5})),this.L(e+.79,"plopp",0,{ab:!0}),this.T(e+1.17,()=>n.deckelHoch()),this.T(e+1.35,()=>{n.tf.rz.v-=.35,n.wackel.v+=3,n.pendel.v+=.2}),this.L(e+1.17,"seil",[-3.6,3,1.3]),this.L(e+1.5,"scheppern",[-3.6,3,1.3]),this.L(e+1.57,"auslauf",[-3.6,3,1.3]),this.reihe(i,[e+1.45,{y:0,dreh:-.4,nick:-.25,maul:.4}],[e+1.75,{maul:.05,dreh:.15,nick:0,braueH:.2}]);let a=e+1.8,l=Math.random()<.5?0:2,o=n.puppen[l];if(t>=8){this.T(a,()=>{n.knall(-2.7,-.35,-.3,120,-1.5),n.knall(2.6,-.35,-.3,120,1.5),n.strom.z=1.3}),this.L(a,"knall",1),this.L(a+.1,"flaschen",null,{bpm:150,g:.6,noten:[[0,41,.7],[.5,[60,65],.35],[1,36,.7],[1.5,[60,64],.35],[2,41,.7],[2.5,[60,65,69],.35],[3,[48,60,65,69],1.1]]}),this.L(a+.1,"noten",null,{bpm:150,g:.7,trommel:[0,1,2,3],dose:[[.5,760],[1.5,760],[2.5,760],[3,900]]});for(let c=0;c<12;c++)this.T(a+c*.2,()=>n.puppen.forEach((h,g)=>{let u=(c+g)%2;h.z({y:u?.16:-.04,lx:u?-.78:-1.05,ly:1.05,roll:u?.12:-.12,maul:u?.9:.3,dreh:0,braueH:1.2})}));this.T(a+2.4,()=>{n.strom.z=1,n.puppen.forEach(c=>c.z({...ia,y:0,roll:0,maul:.05,lx:-.6,ly:.06}))})}else t<=1?(this.T(a,()=>{n.tf.rz.z=-.16,n.tf.rz.v-=1.4,n.wackel.v+=4}),this.L(a,"pappe",[-.4,3.3,.5]),this.L(a+.02,"seil",[2,3.3,.5]),[[.1,.4],[.18,.9],[.26,.3],[.4,.8]].forEach(([c,h])=>this.T(a+c,()=>{n.strom.z=h})),this.L(a+.1,"flacker",[-3.45,4.1,1.1]),this.L(a+.26,"flacker",[-3.45,4.1,1.1]),n.puppen.forEach((c,h)=>{this.reihe(c,[a+.1,{nick:-.3,maul:.5,braueH:1.2,dreh:[.4,0,-.4][h]}],[a+.5,{maul:.02}],[a+1.1,{nick:.22,dreh:0,braueH:-.3}])}),this.T(a+2,()=>{n.strom.z=1})):n.puppen.forEach((c,h)=>this.reihe(c,[a+.2+h*.1,{dreh:[.1,0,-.1][h],nick:.04,braueH:.1}]));this.sagt(a+.35,l,r>1?"Doppelt: "+t*r+(t>5?"!":"."):hx[t],t>=8?"drei2":o.key==="oma"?"na":o.key==="koenig"?"ohoh":t>4?"fuenf":"tja",1.3,.8),this.T(a+.35,()=>o.z({maul:.7})),this.T(a+.6,()=>o.z({maul:.05})),this.los(a+2.9)}p_entlarvung(e){let t=this.b,n=e.weg-1;if(this.ruhe(),this.kellenWeg(),this.summeWeg(),this.totale(),this.tafelHoch(),n<0&&this.vorEntlarvung(e))return;if(n<0)return t.puppen.forEach((r,a)=>this.T(.3+a*.15,()=>r.z({maul:.5,braueH:1.3,dreh:[.6,0,-.6][a]}).stoss({y:2}))),this.L(.3,"stimme",2,{wer:t.puppen[2].key,wort:"ohoh",g:.8}),this.reihe(t.puppen[0],[.8,{maul:.02}]),this.reihe(t.puppen[1],[.8,{maul:.02}]),this.reihe(t.puppen[2],[.9,{maul:.02}]),this.los(2);let i=t.puppen[n];i.z({y:0});for(let r=0;r<8;r++)this.T(.1+r*.1,()=>i.z({x:r%2?.05:-.05,lx:-.92,ly:r%2?1.1:.8,rx:.92,ry:r%2?.8:1.1,maul:.8,braueH:1.5}));this.L(.1,"stimme",n,{wer:i.key,wort:i.key==="oma"?"zack":i.key==="koenig"?"huch":"schreck",g:1}),this.L(.15,"beben",n,{d:.7}),this.T(.95,()=>i.z({y:.3})),this.T(1.12,()=>{i.p.y.k=260,i.z({y:-2.7,ly:1.4,ry:1.4}),this.rums(i.x0,1.5),t.wackel.v+=2}),this.L(1.12,"plopp",n,{ab:!0}),this.L(1.2,"kram",n),this.L(1.35,"matsch",n),t.puppen.forEach((r,a)=>{a!==n&&this.da(a)&&this.reihe(r,[.2,{dreh:r.x0<i.x0?.7:-.7,braueH:1}],[1.3,{nick:.25,maul:.5}],[1.7,{maul:.02,nick:.1}],[2.4,{dreh:0,nick:0,y:-.3}])}),this.los(2.8)}p_done(e){if(this.abschied(e))return;let t=this.b;this.ruhe(),this.kellenWeg(),this.summeWeg(),this.totale(),this.tafelHoch(),this.T(.2,()=>{t.knall(-2.7,-.35,-.3,130,-1.5),t.knall(2.6,-.35,-.3,130,1.5)}),this.L(.2,"knall",1);for(let n=0;n<14;n++)this.T(.2+n*.22,()=>t.puppen.forEach((i,r)=>{let a=(n+r)%2;i.z({y:a?.1:-.1,lx:a?-.78:-1.05,ly:1.05,rx:a?1.05:.78,ry:1.05,maul:a?.8:.2})}));this.T(3.4,()=>this.ruhe()),this.los(3.6)}leben(){let e=this.b;if(!this.s||e.t<Math.max(this.bis||0,this.naechst||0))return;this.naechst=e.t+.9+Math.random()*2.2;let t=Math.floor(Math.random()*3),n=e.puppen[t];if(!this.da(t))return;let i=Math.random();n.z({dreh:(Math.random()-.5)*1.1,nick:(Math.random()-.5)*.2,braueH:i>.7?.7:0,roll:i<.2?.12:0}),i>.8&&(n.z({maul:.35}),e.bei(e.t+.18,()=>n.z({maul:.02}))),this.s.phase==="schreiben"&&e.t>this.gast&&(this.gast=e.t+40,e.hinten.gast=e.t)}bild(e){this.leben();let t=this.b,n=Math.min(14,Math.max(1,Math.round(e*120)));if(this.uhr0&&this.s&&(this.s.phase==="intro"||this.anUhr)){let i=(performance.now()-this.uhr0)/1e3-(t.t-this.t0);n=Math.min(240,Math.max(0,Math.round(i*120)))}for(;n--;)t.schritt(1/120);t.bild()}},ia={rx:1.02,ry:.5,rz:.3},fx="Jede Puppe hat eine geheime Regel.";wd(nr,{TOTALE:Ci,NAH:_l,RUHE:sa,HALTEN:ia});Rd(nr,{TOTALE:Ci,NAH:_l,RUHE:sa,HALTEN:ia});Cd(nr,{TOTALE:Ci,RUHE:sa});window.JuryBuehne=nr;})();
