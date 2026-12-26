function Vd(i,t){for(var e=0;e<t.length;e++){const n=t[e];if(typeof n!="string"&&!Array.isArray(n)){for(const s in n)if(s!=="default"&&!(s in i)){const r=Object.getOwnPropertyDescriptor(n,s);r&&Object.defineProperty(i,s,r.get?r:{enumerable:!0,get:()=>n[s]})}}}return Object.freeze(Object.defineProperty(i,Symbol.toStringTag,{value:"Module"}))}(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ac="169",Wd=0,ul=1,$d=2,Yh=1,Jh=2,Gn=3,qn=0,Ke=1,Te=2,$n=0,Ri=1,oi=2,dl=3,fl=4,Xd=5,Ti=100,jd=101,qd=102,Kd=103,Yd=104,Jd=200,Zd=201,Qd=202,tf=203,wo=204,Co=205,ef=206,nf=207,sf=208,rf=209,af=210,of=211,cf=212,lf=213,hf=214,Ao=0,Po=1,Ro=2,ds=3,ko=4,Lo=5,Io=6,Do=7,Zh=0,uf=1,df=2,Xn=0,ff=1,pf=2,mf=3,gf=4,vf=5,_f=6,xf=7,Qh=300,fs=301,ps=302,Uo=303,No=304,fa=306,Jr=1e3,Ci=1001,Oo=1002,en=1003,yf=1004,ir=1005,wn=1006,Pa=1007,Ai=1008,Kn=1009,tu=1010,eu=1011,Xs=1012,Pc=1013,Li=1014,kn=1015,Ln=1016,Rc=1017,kc=1018,ms=1020,nu=35902,iu=1021,su=1022,An=1023,ru=1024,au=1025,cs=1026,gs=1027,Lc=1028,Ic=1029,ou=1030,Dc=1031,Uc=1033,Nr=33776,Or=33777,Br=33778,Fr=33779,Bo=35840,Fo=35841,zo=35842,Go=35843,Ho=36196,Vo=37492,Wo=37496,$o=37808,Xo=37809,jo=37810,qo=37811,Ko=37812,Yo=37813,Jo=37814,Zo=37815,Qo=37816,tc=37817,ec=37818,nc=37819,ic=37820,sc=37821,zr=36492,rc=36494,ac=36495,cu=36283,oc=36284,cc=36285,lc=36286,bf=3200,Sf=3201,lu=0,Mf=1,Vn="",Be="srgb",Jn="srgb-linear",Nc="display-p3",pa="display-p3-linear",Zr="linear",fe="srgb",Qr="rec709",ta="p3",zi=7680,pl=519,Tf=512,Ef=513,wf=514,hu=515,Cf=516,Af=517,Pf=518,Rf=519,hc=35044,ml="300 es",Wn=2e3,ea=2001;class bs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let gl=1234567;const Hs=Math.PI/180,vs=180/Math.PI;function jn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function Re(i,t,e){return Math.max(t,Math.min(e,i))}function Oc(i,t){return(i%t+t)%t}function kf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Lf(i,t,e){return i!==t?(e-i)/(t-i):0}function Vs(i,t,e){return(1-e)*i+e*t}function If(i,t,e,n){return Vs(i,t,1-Math.exp(-e*n))}function Df(i,t=1){return t-Math.abs(Oc(i,t*2)-t)}function Uf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Nf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Of(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Bf(i,t){return i+Math.random()*(t-i)}function Ff(i){return i*(.5-Math.random())}function zf(i){i!==void 0&&(gl=i);let t=gl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gf(i){return i*Hs}function Hf(i){return i*vs}function Vf(i){return(i&i-1)===0&&i!==0}function Wf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $f(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xf(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function oe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Pn={DEG2RAD:Hs,RAD2DEG:vs,generateUUID:jn,clamp:Re,euclideanModulo:Oc,mapLinear:kf,inverseLerp:Lf,lerp:Vs,damp:If,pingpong:Df,smoothstep:Uf,smootherstep:Nf,randInt:Of,randFloat:Bf,randFloatSpread:Ff,seededRandom:zf,degToRad:Gf,radToDeg:Hf,isPowerOfTwo:Vf,ceilPowerOfTwo:Wf,floorPowerOfTwo:$f,setQuaternionFromProperEuler:Xf,normalize:oe,denormalize:Cn};class rt{constructor(t=0,e=0){rt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vt{constructor(t,e,n,s,r,a,o,c,l){Vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],_=s[1],x=s[4],b=s[7],C=s[2],T=s[5],E=s[8];return r[0]=a*v+o*_+c*C,r[3]=a*m+o*x+c*T,r[6]=a*p+o*b+c*E,r[1]=l*v+h*_+u*C,r[4]=l*m+h*x+u*T,r[7]=l*p+h*b+u*E,r[2]=f*v+d*_+g*C,r[5]=f*m+d*x+g*T,r[8]=f*p+d*b+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*l-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ra.makeScale(t,e)),this}rotate(t){return this.premultiply(Ra.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ra.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ra=new Vt;function uu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function na(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jf(){const i=na("canvas");return i.style.display="block",i}const vl={};function Gr(i){i in vl||(vl[i]=!0,console.warn(i))}function qf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Kf(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Yf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const _l=new Vt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),xl=new Vt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Es={[Jn]:{transfer:Zr,primaries:Qr,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Be]:{transfer:fe,primaries:Qr,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[pa]:{transfer:Zr,primaries:ta,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(xl),fromReference:i=>i.applyMatrix3(_l)},[Nc]:{transfer:fe,primaries:ta,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(xl),fromReference:i=>i.applyMatrix3(_l).convertLinearToSRGB()}},Jf=new Set([Jn,pa]),se={enabled:!0,_workingColorSpace:Jn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Jf.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=Es[t].toReference,s=Es[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Es[i].primaries},getTransfer:function(i){return i===Vn?Zr:Es[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(Es[t].luminanceCoefficients)}};function ls(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ka(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Gi;class Zf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Gi===void 0&&(Gi=na("canvas")),Gi.width=t.width,Gi.height=t.height;const n=Gi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Gi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=na("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ls(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ls(e[n]/255)*255):e[n]=ls(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Qf=0;class du{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=jn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(La(s[a].image)):r.push(La(s[a]))}else r=La(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function La(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let tp=0;class ze extends bs{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,n=Ci,s=Ci,r=wn,a=Ai,o=An,c=Kn,l=ze.DEFAULT_ANISOTROPY,h=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=jn(),this.name="",this.source=new du(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jr:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case Oo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jr:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case Oo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=Qh;ze.DEFAULT_ANISOTROPY=1;class ce{constructor(t=0,e=0,n=0,s=1){ce.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,b=(d+1)/2,C=(p+1)/2,T=(h+f)/4,E=(u+v)/4,L=(g+m)/4;return x>b&&x>C?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=T/n,r=E/n):b>C?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=L/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=E/r,s=L/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ep extends bs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new ze(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new du(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class un extends ep{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class fu extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class np extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==f||l!==d||h!==g){let m=1-o;const p=c*f+l*d+h*g+u*v,_=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const C=Math.sqrt(x),T=Math.atan2(C,p*_);m=Math.sin(m*T)/C,o=Math.sin(o*T)/C}const b=o*_;if(c=c*m+f*b,l=l*m+d*b,h=h*m+g*b,u=u*m+v*b,m===1-o){const C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-o*d,t[e+2]=l*g+h*d+o*f-c*u,t[e+3]=h*g-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(t=0,e=0,n=0){A.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ia.copy(this).projectOnVector(t),this.sub(Ia)}reflect(t){return this.sub(Ia.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ia=new A,yl=new Yn;class li{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Mn):Mn.fromBufferAttribute(r,a),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sr.copy(n.boundingBox)),sr.applyMatrix4(t.matrixWorld),this.union(sr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ws),rr.subVectors(this.max,ws),Hi.subVectors(t.a,ws),Vi.subVectors(t.b,ws),Wi.subVectors(t.c,ws),Qn.subVectors(Vi,Hi),ti.subVectors(Wi,Vi),pi.subVectors(Hi,Wi);let e=[0,-Qn.z,Qn.y,0,-ti.z,ti.y,0,-pi.z,pi.y,Qn.z,0,-Qn.x,ti.z,0,-ti.x,pi.z,0,-pi.x,-Qn.y,Qn.x,0,-ti.y,ti.x,0,-pi.y,pi.x,0];return!Da(e,Hi,Vi,Wi,rr)||(e=[1,0,0,0,1,0,0,0,1],!Da(e,Hi,Vi,Wi,rr))?!1:(ar.crossVectors(Qn,ti),e=[ar.x,ar.y,ar.z],Da(e,Hi,Vi,Wi,rr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Un=[new A,new A,new A,new A,new A,new A,new A,new A],Mn=new A,sr=new li,Hi=new A,Vi=new A,Wi=new A,Qn=new A,ti=new A,pi=new A,ws=new A,rr=new A,ar=new A,mi=new A;function Da(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){mi.fromArray(i,r);const o=s.x*Math.abs(mi.x)+s.y*Math.abs(mi.y)+s.z*Math.abs(mi.z),c=t.dot(mi),l=e.dot(mi),h=n.dot(mi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const ip=new li,Cs=new A,Ua=new A;class Ui{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ip.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cs.subVectors(t,this.center);const e=Cs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Cs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ua.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cs.copy(t.center).add(Ua)),this.expandByPoint(Cs.copy(t.center).sub(Ua))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Nn=new A,Na=new A,or=new A,ei=new A,Oa=new A,cr=new A,Ba=new A;class Bc{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Na.copy(t).add(e).multiplyScalar(.5),or.copy(e).sub(t).normalize(),ei.copy(this.origin).sub(Na);const r=t.distanceTo(e)*.5,a=-this.direction.dot(or),o=ei.dot(this.direction),c=-ei.dot(or),l=ei.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Na).addScaledVector(or,f),d}intersectSphere(t,e){Nn.subVectors(t.center,this.origin);const n=Nn.dot(this.direction),s=Nn.dot(Nn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,n,s,r){Oa.subVectors(e,t),cr.subVectors(n,t),Ba.crossVectors(Oa,cr);let a=this.direction.dot(Ba),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ei.subVectors(this.origin,t);const c=o*this.direction.dot(cr.crossVectors(ei,cr));if(c<0)return null;const l=o*this.direction.dot(Oa.cross(ei));if(l<0||c+l>a)return null;const h=-o*ei.dot(Ba);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Zt{constructor(t,e,n,s,r,a,o,c,l,h,u,f,d,g,v,m){Zt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,d,g,v,m)}set(t,e,n,s,r,a,o,c,l,h,u,f,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/$i.setFromMatrixColumn(t,0).length(),r=1/$i.setFromMatrixColumn(t,1).length(),a=1/$i.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,g=o*h,v=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-v*l,e[9]=-o*c,e[2]=v-f*l,e[6]=g+d*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,v=l*u;e[0]=f+v*o,e[4]=g*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=v+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,v=l*u;e[0]=f-v*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*h,d=a*u,g=o*h,v=o*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+v,e[1]=c*u,e[5]=v*l+f,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,d=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=a*c,d=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sp,t,rp)}lookAt(t,e,n){const s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),ni.crossVectors(n,cn),ni.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),ni.crossVectors(n,cn)),ni.normalize(),lr.crossVectors(cn,ni),s[0]=ni.x,s[4]=lr.x,s[8]=cn.x,s[1]=ni.y,s[5]=lr.y,s[9]=cn.y,s[2]=ni.z,s[6]=lr.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],x=n[7],b=n[11],C=n[15],T=s[0],E=s[4],L=s[8],R=s[12],y=s[1],S=s[5],I=s[9],P=s[13],U=s[2],G=s[6],B=s[10],j=s[14],N=s[3],J=s[7],nt=s[11],st=s[15];return r[0]=a*T+o*y+c*U+l*N,r[4]=a*E+o*S+c*G+l*J,r[8]=a*L+o*I+c*B+l*nt,r[12]=a*R+o*P+c*j+l*st,r[1]=h*T+u*y+f*U+d*N,r[5]=h*E+u*S+f*G+d*J,r[9]=h*L+u*I+f*B+d*nt,r[13]=h*R+u*P+f*j+d*st,r[2]=g*T+v*y+m*U+p*N,r[6]=g*E+v*S+m*G+p*J,r[10]=g*L+v*I+m*B+p*nt,r[14]=g*R+v*P+m*j+p*st,r[3]=_*T+x*y+b*U+C*N,r[7]=_*E+x*S+b*G+C*J,r[11]=_*L+x*I+b*B+C*nt,r[15]=_*R+x*P+b*j+C*st,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*d-n*c*d)+v*(+e*c*d-e*l*f+r*a*f-s*a*d+s*l*h-r*c*h)+m*(+e*l*u-e*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+p*(-s*o*h-e*c*u+e*o*f+s*a*u-n*a*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],_=u*m*l-v*f*l+v*c*d-o*m*d-u*c*p+o*f*p,x=g*f*l-h*m*l-g*c*d+a*m*d+h*c*p-a*f*p,b=h*v*l-g*u*l+g*o*d-a*v*d-h*o*p+a*u*p,C=g*u*c-h*v*c-g*o*f+a*v*f+h*o*m-a*u*m,T=e*_+n*x+s*b+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/T;return t[0]=_*E,t[1]=(v*f*r-u*m*r-v*s*d+n*m*d+u*s*p-n*f*p)*E,t[2]=(o*m*r-v*c*r+v*s*l-n*m*l-o*s*p+n*c*p)*E,t[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*d-n*c*d)*E,t[4]=x*E,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*E,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*p-e*c*p)*E,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*d+e*c*d)*E,t[8]=b*E,t[9]=(g*u*r-h*v*r-g*n*d+e*v*d+h*n*p-e*u*p)*E,t[10]=(a*v*r-g*o*r+g*n*l-e*v*l-a*n*p+e*o*p)*E,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*d-e*o*d)*E,t[12]=C*E,t[13]=(h*v*s-g*u*s+g*n*f-e*v*f-h*n*m+e*u*m)*E,t[14]=(g*o*s-a*v*s-g*n*c+e*v*c+a*n*m-e*o*m)*E,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*f+e*o*f)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,g=r*u,v=a*h,m=a*u,p=o*u,_=c*l,x=c*h,b=c*u,C=n.x,T=n.y,E=n.z;return s[0]=(1-(v+p))*C,s[1]=(d+b)*C,s[2]=(g-x)*C,s[3]=0,s[4]=(d-b)*T,s[5]=(1-(f+p))*T,s[6]=(m+_)*T,s[7]=0,s[8]=(g+x)*E,s[9]=(m-_)*E,s[10]=(1-(f+v))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=$i.set(s[0],s[1],s[2]).length();const a=$i.set(s[4],s[5],s[6]).length(),o=$i.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Tn.copy(this);const l=1/r,h=1/a,u=1/o;return Tn.elements[0]*=l,Tn.elements[1]*=l,Tn.elements[2]*=l,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=u,Tn.elements[9]*=u,Tn.elements[10]*=u,e.setFromRotationMatrix(Tn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Wn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let d,g;if(o===Wn)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ea)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Wn){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*l,d=(n+s)*h;let g,v;if(o===Wn)g=(a+r)*u,v=-2*u;else if(o===ea)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const $i=new A,Tn=new Zt,sp=new A(0,0,0),rp=new A(1,1,1),ni=new A,lr=new A,cn=new A,bl=new Zt,Sl=new Yn;class yn{constructor(t=0,e=0,n=0,s=yn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sl.setFromEuler(this),this.setFromQuaternion(Sl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yn.DEFAULT_ORDER="XYZ";class pu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ap=0;const Ml=new A,Xi=new Yn,On=new Zt,hr=new A,As=new A,op=new A,cp=new Yn,Tl=new A(1,0,0),El=new A(0,1,0),wl=new A(0,0,1),Cl={type:"added"},lp={type:"removed"},ji={type:"childadded",child:null},Fa={type:"childremoved",child:null};class ge extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ge.DEFAULT_UP.clone();const t=new A,e=new yn,n=new Yn,s=new A(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Zt},normalMatrix:{value:new Vt}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=ge.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.premultiply(Xi),this}rotateX(t){return this.rotateOnAxis(Tl,t)}rotateY(t){return this.rotateOnAxis(El,t)}rotateZ(t){return this.rotateOnAxis(wl,t)}translateOnAxis(t,e){return Ml.copy(t).applyQuaternion(this.quaternion),this.position.add(Ml.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tl,t)}translateY(t){return this.translateOnAxis(El,t)}translateZ(t){return this.translateOnAxis(wl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hr.copy(t):hr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(As,hr,this.up):On.lookAt(hr,As,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),Xi.setFromRotationMatrix(On),this.quaternion.premultiply(Xi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cl),ji.child=t,this.dispatchEvent(ji),ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lp),Fa.child=t,this.dispatchEvent(Fa),Fa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cl),ji.child=t,this.dispatchEvent(ji),ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,t,op),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,cp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ge.DEFAULT_UP=new A(0,1,0);ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const En=new A,Bn=new A,za=new A,Fn=new A,qi=new A,Ki=new A,Al=new A,Ga=new A,Ha=new A,Va=new A,Wa=new ce,$a=new ce,Xa=new ce;class _n{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),En.subVectors(t,e),s.cross(En);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){En.subVectors(s,e),Bn.subVectors(n,e),za.subVectors(t,e);const a=En.dot(En),o=En.dot(Bn),c=En.dot(za),l=Bn.dot(Bn),h=Bn.dot(za),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fn.x),c.addScaledVector(a,Fn.y),c.addScaledVector(o,Fn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Wa.setScalar(0),$a.setScalar(0),Xa.setScalar(0),Wa.fromBufferAttribute(t,e),$a.fromBufferAttribute(t,n),Xa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Wa,r.x),a.addScaledVector($a,r.y),a.addScaledVector(Xa,r.z),a}static isFrontFacing(t,e,n,s){return En.subVectors(n,e),Bn.subVectors(t,e),En.cross(Bn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),En.cross(Bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return _n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return _n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return _n.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return _n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return _n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;qi.subVectors(s,n),Ki.subVectors(r,n),Ga.subVectors(t,n);const c=qi.dot(Ga),l=Ki.dot(Ga);if(c<=0&&l<=0)return e.copy(n);Ha.subVectors(t,s);const h=qi.dot(Ha),u=Ki.dot(Ha);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(qi,a);Va.subVectors(t,r);const d=qi.dot(Va),g=Ki.dot(Va);if(g>=0&&d<=g)return e.copy(r);const v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Ki,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Al.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Al,o);const p=1/(m+v+f);return a=v*p,o=f*p,e.copy(n).addScaledVector(qi,a).addScaledVector(Ki,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},ur={h:0,s:0,l:0};function ja(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Tt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=Oc(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ja(a,r,t+1/3),this.g=ja(a,r,t),this.b=ja(a,r,t-1/3)}return se.toWorkingColorSpace(this,s),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){const n=mu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}copyLinearToSRGB(t){return this.r=ka(t.r),this.g=ka(t.g),this.b=ka(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return se.fromWorkingColorSpace(Oe.copy(this),t),Math.round(Re(Oe.r*255,0,255))*65536+Math.round(Re(Oe.g*255,0,255))*256+Math.round(Re(Oe.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(Oe.copy(this),e);const n=Oe.r,s=Oe.g,r=Oe.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=Be){se.fromWorkingColorSpace(Oe.copy(this),t);const e=Oe.r,n=Oe.g,s=Oe.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(ur);const n=Vs(ii.h,ur.h,e),s=Vs(ii.s,ur.s,e),r=Vs(ii.l,ur.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new Tt;Tt.NAMES=mu;let hp=0;class hi extends bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=jn(),this.name="",this.type="Material",this.blending=Ri,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wo,this.blendDst=Co,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zi,this.stencilZFail=zi,this.stencilZPass=zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==wo&&(n.blendSrc=this.blendSrc),this.blendDst!==Co&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ma extends hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Se=new A,dr=new rt;class Ge{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hc,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)dr.fromBufferAttribute(this,e),dr.applyMatrix3(t),this.setXY(e,dr.x,dr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Cn(e,this.array)),e}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Cn(e,this.array)),e}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Cn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Cn(e,this.array)),e}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array),r=oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hc&&(t.usage=this.usage),t}}class gu extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class vu extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Wt extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}}let up=0;const mn=new Zt,qa=new ge,Yi=new A,ln=new li,Ps=new li,Ae=new A;class me extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uu(t)?vu:gu)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mn.makeRotationFromQuaternion(t),this.applyMatrix4(mn),this}rotateX(t){return mn.makeRotationX(t),this.applyMatrix4(mn),this}rotateY(t){return mn.makeRotationY(t),this.applyMatrix4(mn),this}rotateZ(t){return mn.makeRotationZ(t),this.applyMatrix4(mn),this}translate(t,e,n){return mn.makeTranslation(t,e,n),this.applyMatrix4(mn),this}scale(t,e,n){return mn.makeScale(t,e,n),this.applyMatrix4(mn),this}lookAt(t){return qa.lookAt(t),qa.updateMatrix(),this.applyMatrix4(qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Wt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Ps.setFromBufferAttribute(o),this.morphTargetsRelative?(Ae.addVectors(ln.min,Ps.min),ln.expandByPoint(Ae),Ae.addVectors(ln.max,Ps.max),ln.expandByPoint(Ae)):(ln.expandByPoint(Ps.min),ln.expandByPoint(Ps.max))}ln.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ae.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ae));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ae.fromBufferAttribute(o,l),c&&(Yi.fromBufferAttribute(t,l),Ae.add(Yi)),s=Math.max(s,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let L=0;L<n.count;L++)o[L]=new A,c[L]=new A;const l=new A,h=new A,u=new A,f=new rt,d=new rt,g=new rt,v=new A,m=new A;function p(L,R,y){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,R),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const S=1/(d.x*g.y-g.x*d.y);isFinite(S)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(S),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(S),o[L].add(v),o[R].add(v),o[y].add(v),c[L].add(m),c[R].add(m),c[y].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let L=0,R=_.length;L<R;++L){const y=_[L],S=y.start,I=y.count;for(let P=S,U=S+I;P<U;P+=3)p(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const x=new A,b=new A,C=new A,T=new A;function E(L){C.fromBufferAttribute(s,L),T.copy(C);const R=o[L];x.copy(R),x.sub(C.multiplyScalar(C.dot(R))).normalize(),b.crossVectors(T,R);const S=b.dot(c[L])<0?-1:1;a.setXYZW(L,x.x,x.y,x.z,S)}for(let L=0,R=_.length;L<R;++L){const y=_[L],S=y.start,I=y.count;for(let P=S,U=S+I;P<U;P+=3)E(t.getX(P+0)),E(t.getX(P+1)),E(t.getX(P+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new A,r=new A,a=new A,o=new A,c=new A,l=new A,h=new A,u=new A;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Ge(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new me,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Pl=new Zt,gi=new Bc,fr=new Ui,Rl=new A,pr=new A,mr=new A,gr=new A,Ka=new A,vr=new A,kl=new A,_r=new A;class Rt extends ge{constructor(t=new me,e=new ma){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){vr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(Ka.fromBufferAttribute(u,t),a?vr.addScaledVector(Ka,h):vr.addScaledVector(Ka.sub(e),h))}e.add(vr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fr.copy(n.boundingSphere),fr.applyMatrix4(r),gi.copy(t.ray).recast(t.near),!(fr.containsPoint(gi.origin)===!1&&(gi.intersectSphere(fr,Rl)===null||gi.origin.distanceToSquared(Rl)>(t.far-t.near)**2))&&(Pl.copy(r).invert(),gi.copy(t.ray).applyMatrix4(Pl),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),x=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let b=_,C=x;b<C;b+=3){const T=o.getX(b),E=o.getX(b+1),L=o.getX(b+2);s=xr(this,p,t,n,l,h,u,T,E,L),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const _=o.getX(m),x=o.getX(m+1),b=o.getX(m+2);s=xr(this,a,t,n,l,h,u,_,x,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let b=_,C=x;b<C;b+=3){const T=b,E=b+1,L=b+2;s=xr(this,p,t,n,l,h,u,T,E,L),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const _=m,x=m+1,b=m+2;s=xr(this,a,t,n,l,h,u,_,x,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function dp(i,t,e,n,s,r,a,o){let c;if(t.side===Ke?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===qn,o),c===null)return null;_r.copy(o),_r.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(_r);return l<e.near||l>e.far?null:{distance:l,point:_r.clone(),object:i}}function xr(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,pr),i.getVertexPosition(c,mr),i.getVertexPosition(l,gr);const h=dp(i,t,e,n,pr,mr,gr,kl);if(h){const u=new A;_n.getBarycoord(kl,pr,mr,gr,u),s&&(h.uv=_n.getInterpolatedAttribute(s,o,c,l,u,new rt)),r&&(h.uv1=_n.getInterpolatedAttribute(r,o,c,l,u,new rt)),a&&(h.normal=_n.getInterpolatedAttribute(a,o,c,l,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new A,materialIndex:0};_n.getNormal(pr,mr,gr,f.normal),h.face=f,h.barycoord=u}return h}class rn extends me{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2));function g(v,m,p,_,x,b,C,T,E,L,R){const y=b/E,S=C/L,I=b/2,P=C/2,U=T/2,G=E+1,B=L+1;let j=0,N=0;const J=new A;for(let nt=0;nt<B;nt++){const st=nt*S-P;for(let Pt=0;Pt<G;Pt++){const At=Pt*y-I;J[v]=At*_,J[m]=st*x,J[p]=U,l.push(J.x,J.y,J.z),J[v]=0,J[m]=0,J[p]=T>0?1:-1,h.push(J.x,J.y,J.z),u.push(Pt/E),u.push(1-nt/L),j+=1}}for(let nt=0;nt<L;nt++)for(let st=0;st<E;st++){const Pt=f+st+G*nt,At=f+st+G*(nt+1),D=f+(st+1)+G*(nt+1),W=f+(st+1)+G*nt;c.push(Pt,At,W),c.push(At,D,W),N+=6}o.addGroup(d,N,R),d+=N,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function _s(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Xe(i){const t={};for(let e=0;e<i.length;e++){const n=_s(i[e]);for(const s in n)t[s]=n[s]}return t}function fp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function _u(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const ia={clone:_s,merge:Xe};var pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xe extends hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pp,this.fragmentShader=mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=fp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class xu extends ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=Wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const si=new A,Ll=new rt,Il=new rt;class je extends xu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Hs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(Hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(si.x,si.y).multiplyScalar(-t/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-t/si.z)}getViewSize(t,e){return this.getViewBounds(t,Ll,Il),e.subVectors(Il,Ll)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Hs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ji=-90,Zi=1;class gp extends ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new je(Ji,Zi,t,e);s.layers=this.layers,this.add(s);const r=new je(Ji,Zi,t,e);r.layers=this.layers,this.add(r);const a=new je(Ji,Zi,t,e);a.layers=this.layers,this.add(a);const o=new je(Ji,Zi,t,e);o.layers=this.layers,this.add(o);const c=new je(Ji,Zi,t,e);c.layers=this.layers,this.add(c);const l=new je(Ji,Zi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ea)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class yu extends ze{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:fs,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class vp extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new yu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:wn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rn(5,5,5),r=new xe({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:$n});r.uniforms.tEquirect.value=e;const a=new Rt(s,r),o=e.minFilter;return e.minFilter===Ai&&(e.minFilter=wn),new gp(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const Ya=new A,_p=new A,xp=new Vt;class Si{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ya.subVectors(n,e).cross(_p.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ya),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||xp.getNormalMatrix(t),s=this.coplanarPoint(Ya).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const vi=new Ui,yr=new A;class Fc{constructor(t=new Si,e=new Si,n=new Si,s=new Si,r=new Si,a=new Si){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],v=s[10],m=s[11],p=s[12],_=s[13],x=s[14],b=s[15];if(n[0].setComponents(c-r,f-l,m-d,b-p).normalize(),n[1].setComponents(c+r,f+l,m+d,b+p).normalize(),n[2].setComponents(c+a,f+h,m+g,b+_).normalize(),n[3].setComponents(c-a,f-h,m-g,b-_).normalize(),n[4].setComponents(c-o,f-u,m-v,b-x).normalize(),e===Wn)n[5].setComponents(c+o,f+u,m+v,b+x).normalize();else if(e===ea)n[5].setComponents(o,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(t){return vi.center.set(0,0,0),vi.radius=.7071067811865476,vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(yr.x=s.normal.x>0?t.max.x:t.min.x,yr.y=s.normal.y>0?t.max.y:t.min.y,yr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function bu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function yp(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}class sn extends me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const _=p*f-a;for(let x=0;x<l;x++){const b=x*u-r;g.push(b,-_,0),v.push(0,0,1),m.push(x/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){const x=_+l*p,b=_+l*(p+1),C=_+1+l*(p+1),T=_+1+l*p;d.push(x,b,T),d.push(b,C,T)}this.setIndex(d),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(v,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.width,t.height,t.widthSegments,t.heightSegments)}}var bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sp=`#ifdef USE_ALPHAHASH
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
#endif`,Mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ep=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pp=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dp=`#ifdef USE_IRIDESCENCE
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
#endif`,Up=`#ifdef USE_BUMPMAP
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
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Wp=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,$p=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Xp=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,jp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zp=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,e0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,s0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,l0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,f0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,p0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,x0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,y0=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,b0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,S0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R0=`#if defined( USE_POINTS_UV )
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
#endif`,k0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,U0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`#ifdef USE_MORPHTARGETS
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
#endif`,O0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,F0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,V0=`#ifdef USE_NORMALMAP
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
#endif`,W0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,K0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,em=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,im=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,sm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,rm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,am=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,cm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lm=`#ifdef USE_SKINNING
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
#endif`,hm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,um=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pm=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,mm=`#ifdef USE_TRANSMISSION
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ym=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bm=`uniform sampler2D t2D;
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Em=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`#include <common>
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
}`,Cm=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Am=`#define DISTANCE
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
}`,Pm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,km=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lm=`uniform float scale;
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
}`,Im=`uniform vec3 diffuse;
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
}`,Dm=`#include <common>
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
}`,Um=`uniform vec3 diffuse;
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
}`,Nm=`#define LAMBERT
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
}`,Om=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Bm=`#define MATCAP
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
}`,Fm=`#define MATCAP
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
}`,zm=`#define NORMAL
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
}`,Gm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Hm=`#define PHONG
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
}`,Vm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Wm=`#define STANDARD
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
}`,$m=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Xm=`#define TOON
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
}`,jm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,qm=`uniform float size;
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
}`,Km=`uniform vec3 diffuse;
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
}`,Ym=`#include <common>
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
}`,Jm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Zm=`uniform float rotation;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:bp,alphahash_pars_fragment:Sp,alphamap_fragment:Mp,alphamap_pars_fragment:Tp,alphatest_fragment:Ep,alphatest_pars_fragment:wp,aomap_fragment:Cp,aomap_pars_fragment:Ap,batching_pars_vertex:Pp,batching_vertex:Rp,begin_vertex:kp,beginnormal_vertex:Lp,bsdfs:Ip,iridescence_fragment:Dp,bumpmap_pars_fragment:Up,clipping_planes_fragment:Np,clipping_planes_pars_fragment:Op,clipping_planes_pars_vertex:Bp,clipping_planes_vertex:Fp,color_fragment:zp,color_pars_fragment:Gp,color_pars_vertex:Hp,color_vertex:Vp,common:Wp,cube_uv_reflection_fragment:$p,defaultnormal_vertex:Xp,displacementmap_pars_vertex:jp,displacementmap_vertex:qp,emissivemap_fragment:Kp,emissivemap_pars_fragment:Yp,colorspace_fragment:Jp,colorspace_pars_fragment:Zp,envmap_fragment:Qp,envmap_common_pars_fragment:t0,envmap_pars_fragment:e0,envmap_pars_vertex:n0,envmap_physical_pars_fragment:f0,envmap_vertex:i0,fog_vertex:s0,fog_pars_vertex:r0,fog_fragment:a0,fog_pars_fragment:o0,gradientmap_pars_fragment:c0,lightmap_pars_fragment:l0,lights_lambert_fragment:h0,lights_lambert_pars_fragment:u0,lights_pars_begin:d0,lights_toon_fragment:p0,lights_toon_pars_fragment:m0,lights_phong_fragment:g0,lights_phong_pars_fragment:v0,lights_physical_fragment:_0,lights_physical_pars_fragment:x0,lights_fragment_begin:y0,lights_fragment_maps:b0,lights_fragment_end:S0,logdepthbuf_fragment:M0,logdepthbuf_pars_fragment:T0,logdepthbuf_pars_vertex:E0,logdepthbuf_vertex:w0,map_fragment:C0,map_pars_fragment:A0,map_particle_fragment:P0,map_particle_pars_fragment:R0,metalnessmap_fragment:k0,metalnessmap_pars_fragment:L0,morphinstance_vertex:I0,morphcolor_vertex:D0,morphnormal_vertex:U0,morphtarget_pars_vertex:N0,morphtarget_vertex:O0,normal_fragment_begin:B0,normal_fragment_maps:F0,normal_pars_fragment:z0,normal_pars_vertex:G0,normal_vertex:H0,normalmap_pars_fragment:V0,clearcoat_normal_fragment_begin:W0,clearcoat_normal_fragment_maps:$0,clearcoat_pars_fragment:X0,iridescence_pars_fragment:j0,opaque_fragment:q0,packing:K0,premultiplied_alpha_fragment:Y0,project_vertex:J0,dithering_fragment:Z0,dithering_pars_fragment:Q0,roughnessmap_fragment:tm,roughnessmap_pars_fragment:em,shadowmap_pars_fragment:nm,shadowmap_pars_vertex:im,shadowmap_vertex:sm,shadowmask_pars_fragment:rm,skinbase_vertex:am,skinning_pars_vertex:om,skinning_vertex:cm,skinnormal_vertex:lm,specularmap_fragment:hm,specularmap_pars_fragment:um,tonemapping_fragment:dm,tonemapping_pars_fragment:fm,transmission_fragment:pm,transmission_pars_fragment:mm,uv_pars_fragment:gm,uv_pars_vertex:vm,uv_vertex:_m,worldpos_vertex:xm,background_vert:ym,background_frag:bm,backgroundCube_vert:Sm,backgroundCube_frag:Mm,cube_vert:Tm,cube_frag:Em,depth_vert:wm,depth_frag:Cm,distanceRGBA_vert:Am,distanceRGBA_frag:Pm,equirect_vert:Rm,equirect_frag:km,linedashed_vert:Lm,linedashed_frag:Im,meshbasic_vert:Dm,meshbasic_frag:Um,meshlambert_vert:Nm,meshlambert_frag:Om,meshmatcap_vert:Bm,meshmatcap_frag:Fm,meshnormal_vert:zm,meshnormal_frag:Gm,meshphong_vert:Hm,meshphong_frag:Vm,meshphysical_vert:Wm,meshphysical_frag:$m,meshtoon_vert:Xm,meshtoon_frag:jm,points_vert:qm,points_frag:Km,shadow_vert:Ym,shadow_frag:Jm,sprite_vert:Zm,sprite_frag:Qm},lt={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Rn={basic:{uniforms:Xe([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Xe([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Xe([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Xe([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Xe([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Xe([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Xe([lt.points,lt.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Xe([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Xe([lt.common,lt.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Xe([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Xe([lt.sprite,lt.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:Xe([lt.common,lt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:Xe([lt.lights,lt.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};Rn.physical={uniforms:Xe([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};const br={r:0,b:0,g:0},_i=new yn,tg=new Zt;function eg(i,t,e,n,s,r,a){const o=new Tt(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?e:t).get(x)),x}function v(_){let x=!1;const b=g(_);b===null?p(o,c):b&&b.isColor&&(p(b,1),x=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,x){const b=g(x);b&&(b.isCubeTexture||b.mapping===fa)?(h===void 0&&(h=new Rt(new rn(1,1,1),new xe({name:"BackgroundCubeMaterial",uniforms:_s(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),_i.copy(x.backgroundRotation),_i.x*=-1,_i.y*=-1,_i.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(tg.makeRotationFromEuler(_i)),h.material.toneMapped=se.getTransfer(b.colorSpace)!==fe,(u!==b||f!==b.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Rt(new sn(2,2),new xe({name:"BackgroundMaterial",uniforms:_s(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=se.getTransfer(b.colorSpace)!==fe,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,x){_.getRGB(br,_u(i)),n.buffers.color.setClear(br.r,br.g,br.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(_,x=1){o.set(_),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(o,c)},render:v,addToRenderList:m}}function ng(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(y,S,I,P,U){let G=!1;const B=u(P,I,S);r!==B&&(r=B,l(r.object)),G=d(y,P,I,U),G&&g(y,P,I,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,b(y,S,I,P),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,S,I){const P=I.wireframe===!0;let U=n[y.id];U===void 0&&(U={},n[y.id]=U);let G=U[S.id];G===void 0&&(G={},U[S.id]=G);let B=G[P];return B===void 0&&(B=f(c()),G[P]=B),B}function f(y){const S=[],I=[],P=[];for(let U=0;U<e;U++)S[U]=0,I[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:I,attributeDivisors:P,object:y,attributes:{},index:null}}function d(y,S,I,P){const U=r.attributes,G=S.attributes;let B=0;const j=I.getAttributes();for(const N in j)if(j[N].location>=0){const nt=U[N];let st=G[N];if(st===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(st=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(st=y.instanceColor)),nt===void 0||nt.attribute!==st||st&&nt.data!==st.data)return!0;B++}return r.attributesNum!==B||r.index!==P}function g(y,S,I,P){const U={},G=S.attributes;let B=0;const j=I.getAttributes();for(const N in j)if(j[N].location>=0){let nt=G[N];nt===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor));const st={};st.attribute=nt,nt&&nt.data&&(st.data=nt.data),U[N]=st,B++}r.attributes=U,r.attributesNum=B,r.index=P}function v(){const y=r.newAttributes;for(let S=0,I=y.length;S<I;S++)y[S]=0}function m(y){p(y,0)}function p(y,S){const I=r.newAttributes,P=r.enabledAttributes,U=r.attributeDivisors;I[y]=1,P[y]===0&&(i.enableVertexAttribArray(y),P[y]=1),U[y]!==S&&(i.vertexAttribDivisor(y,S),U[y]=S)}function _(){const y=r.newAttributes,S=r.enabledAttributes;for(let I=0,P=S.length;I<P;I++)S[I]!==y[I]&&(i.disableVertexAttribArray(I),S[I]=0)}function x(y,S,I,P,U,G,B){B===!0?i.vertexAttribIPointer(y,S,I,U,G):i.vertexAttribPointer(y,S,I,P,U,G)}function b(y,S,I,P){v();const U=P.attributes,G=I.getAttributes(),B=S.defaultAttributeValues;for(const j in G){const N=G[j];if(N.location>=0){let J=U[j];if(J===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(J=y.instanceColor)),J!==void 0){const nt=J.normalized,st=J.itemSize,Pt=t.get(J);if(Pt===void 0)continue;const At=Pt.buffer,D=Pt.type,W=Pt.bytesPerElement,Y=D===i.INT||D===i.UNSIGNED_INT||J.gpuType===Pc;if(J.isInterleavedBufferAttribute){const tt=J.data,yt=tt.stride,ht=J.offset;if(tt.isInstancedInterleavedBuffer){for(let Ft=0;Ft<N.locationSize;Ft++)p(N.location+Ft,tt.meshPerAttribute);y.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Ft=0;Ft<N.locationSize;Ft++)m(N.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,At);for(let Ft=0;Ft<N.locationSize;Ft++)x(N.location+Ft,st/N.locationSize,D,nt,yt*W,(ht+st/N.locationSize*Ft)*W,Y)}else{if(J.isInstancedBufferAttribute){for(let tt=0;tt<N.locationSize;tt++)p(N.location+tt,J.meshPerAttribute);y.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let tt=0;tt<N.locationSize;tt++)m(N.location+tt);i.bindBuffer(i.ARRAY_BUFFER,At);for(let tt=0;tt<N.locationSize;tt++)x(N.location+tt,st/N.locationSize,D,nt,st*W,st/N.locationSize*tt*W,Y)}}else if(B!==void 0){const nt=B[j];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(N.location,nt);break;case 3:i.vertexAttrib3fv(N.location,nt);break;case 4:i.vertexAttrib4fv(N.location,nt);break;default:i.vertexAttrib1fv(N.location,nt)}}}}_()}function C(){L();for(const y in n){const S=n[y];for(const I in S){const P=S[I];for(const U in P)h(P[U].object),delete P[U];delete S[I]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;const S=n[y.id];for(const I in S){const P=S[I];for(const U in P)h(P[U].object),delete P[U];delete S[I]}delete n[y.id]}function E(y){for(const S in n){const I=n[S];if(I[y.id]===void 0)continue;const P=I[y.id];for(const U in P)h(P[U].object),delete P[U];delete I[y.id]}}function L(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function ig(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v];for(let v=0;v<f.length;v++)e.update(g,n,f[v])}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function sg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==An&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const L=E===Ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Kn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==kn&&!L)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(f===!0){const E=t.get("EXT_clip_control");E.clipControlEXT(E.LOWER_LEFT_EXT,E.ZERO_TO_ONE_EXT)}const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:b,vertexTextures:C,maxSamples:T}}function rg(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Si,o=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const _=r?0:n,x=_*4;let b=p.clippingState||null;c.value=b,b=h(g,f,x,d);for(let C=0;C!==x;++C)b[C]=e[C];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,b=d;x!==v;++x,b+=4)a.copy(u[x]).applyMatrix4(_,o),a.normal.toArray(m,b),m[b+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function ag(i){let t=new WeakMap;function e(a,o){return o===Uo?a.mapping=fs:o===No&&(a.mapping=ps),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Uo||o===No)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new vp(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class ga extends xu{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const os=4,Dl=[.125,.215,.35,.446,.526,.582],Ei=20,Ja=new ga,Ul=new Tt;let Za=null,Qa=0,to=0,eo=!1;const Mi=(1+Math.sqrt(5))/2,Qi=1/Mi,Nl=[new A(-Mi,Qi,0),new A(Mi,Qi,0),new A(-Qi,0,Mi),new A(Qi,0,Mi),new A(0,Mi,-Qi),new A(0,Mi,Qi),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];class uc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Za=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),to=this._renderer.getActiveMipmapLevel(),eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Za,Qa,to),this._renderer.xr.enabled=eo,t.scissorTest=!1,Sr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fs||t.mapping===ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Za=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),to=this._renderer.getActiveMipmapLevel(),eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:Ln,format:An,colorSpace:Jn,depthBuffer:!1},s=Ol(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ol(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=og(r)),this._blurMaterial=cg(r,t,e)}return s}_compileMaterial(t){const e=new Rt(this._lodPlanes[0],t);this._renderer.compile(e,Ja)}_sceneToCubeUV(t,e,n,s){const o=new je(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Ul),h.toneMapping=Xn,h.autoClear=!1;const d=new ma({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),g=new Rt(new rn,d);let v=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,v=!0):(d.color.copy(Ul),v=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):_===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const x=this._cubeSize;Sr(s,_*x,p>2?x:0,x,x),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===fs||t.mapping===ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Rt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Sr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Ja)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Nl[(s-r-1)%Nl.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Rt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ei-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Ei;m>Ei&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ei}`);const p=[];let _=0;for(let E=0;E<Ei;++E){const L=E/v,R=Math.exp(-L*L/2);p.push(R),E===0?_+=R:E<m&&(_+=2*R)}for(let E=0;E<p.length;E++)p[E]=p[E]/_;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;const b=this._sizeLods[s],C=3*b*(s>x-os?s-x+os:0),T=4*(this._cubeSize-b);Sr(e,C,T,3*b,2*b),c.setRenderTarget(e),c.render(u,Ja)}}function og(i){const t=[],e=[],n=[];let s=i;const r=i-os+1+Dl.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-os?c=Dl[a-i+os-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*d),x=new Float32Array(m*g*d),b=new Float32Array(p*g*d);for(let T=0;T<d;T++){const E=T%3*2/3-1,L=T>2?0:-1,R=[E,L,0,E+2/3,L,0,E+2/3,L+1,0,E,L,0,E+2/3,L+1,0,E,L+1,0];_.set(R,v*g*T),x.set(f,m*g*T);const y=[T,T,T,T,T,T];b.set(y,p*g*T)}const C=new me;C.setAttribute("position",new Ge(_,v)),C.setAttribute("uv",new Ge(x,m)),C.setAttribute("faceIndex",new Ge(b,p)),t.push(C),s>os&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ol(i,t,e){const n=new un(i,t,e);return n.texture.mapping=fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function cg(i,t,e){const n=new Float32Array(Ei),s=new A(0,1,0);return new xe({name:"SphericalGaussianBlur",defines:{n:Ei,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Bl(){return new xe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Fl(){return new xe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function zc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function lg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Uo||c===No,h=c===fs||c===ps;if(l||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new uc(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new uc(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function hg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Gr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ug(i,t,e,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const v=f.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const g in f)t.update(f[g],i.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const v=d[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const _=d.array;v=d.version;for(let x=0,b=_.length;x<b;x+=3){const C=_[x+0],T=_[x+1],E=_[x+2];f.push(C,T,T,E,E,C)}}else if(g!==void 0){const _=g.array;v=g.version;for(let x=0,b=_.length/3-1;x<b;x+=3){const C=x+0,T=x+1,E=x+2;f.push(C,T,T,E,E,C)}}else return;const m=new(uu(f)?vu:gu)(f,1);m.version=v;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function dg(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_];for(let _=0;_<v.length;_++)e.update(p,n,v[_])}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function fg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function pg(i,t,e){const n=new WeakMap,s=new ce;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let y=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let b=0;g===!0&&(b=1),v===!0&&(b=2),m===!0&&(b=3);let C=o.attributes.position.count*b,T=1;C>t.maxTextureSize&&(T=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const E=new Float32Array(C*T*4*u),L=new fu(E,C,T,u);L.type=kn,L.needsUpdate=!0;const R=b*4;for(let S=0;S<u;S++){const I=p[S],P=_[S],U=x[S],G=C*T*4*S;for(let B=0;B<I.count;B++){const j=B*R;g===!0&&(s.fromBufferAttribute(I,B),E[G+j+0]=s.x,E[G+j+1]=s.y,E[G+j+2]=s.z,E[G+j+3]=0),v===!0&&(s.fromBufferAttribute(P,B),E[G+j+4]=s.x,E[G+j+5]=s.y,E[G+j+6]=s.z,E[G+j+7]=0),m===!0&&(s.fromBufferAttribute(U,B),E[G+j+8]=s.x,E[G+j+9]=s.y,E[G+j+10]=s.z,E[G+j+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:L,size:new rt(C,T)},n.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function mg(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}class Su extends ze{constructor(t,e,n,s,r,a,o,c,l,h=cs){if(h!==cs&&h!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===cs&&(n=Li),n===void 0&&h===gs&&(n=ms),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:en,this.minFilter=c!==void 0?c:en,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Mu=new ze,zl=new Su(1,1),Tu=new fu,Eu=new np,wu=new yu,Gl=[],Hl=[],Vl=new Float32Array(16),Wl=new Float32Array(9),$l=new Float32Array(4);function Ss(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Gl[s];if(r===void 0&&(r=new Float32Array(s),Gl[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function we(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function va(i,t){let e=Hl[t];e===void 0&&(e=new Int32Array(t),Hl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function gg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function _g(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function xg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function yg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(we(e,n))return;$l.set(n),i.uniformMatrix2fv(this.addr,!1,$l),Ce(e,n)}}function bg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(we(e,n))return;Wl.set(n),i.uniformMatrix3fv(this.addr,!1,Wl),Ce(e,n)}}function Sg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(we(e,n))return;Vl.set(n),i.uniformMatrix4fv(this.addr,!1,Vl),Ce(e,n)}}function Mg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function Eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function Cg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function Pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function Rg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function kg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(zl.compareFunction=hu,r=zl):r=Mu,e.setTexture2D(t||r,s)}function Lg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Eu,s)}function Ig(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||wu,s)}function Dg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Tu,s)}function Ug(i){switch(i){case 5126:return gg;case 35664:return vg;case 35665:return _g;case 35666:return xg;case 35674:return yg;case 35675:return bg;case 35676:return Sg;case 5124:case 35670:return Mg;case 35667:case 35671:return Tg;case 35668:case 35672:return Eg;case 35669:case 35673:return wg;case 5125:return Cg;case 36294:return Ag;case 36295:return Pg;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Dg}}function Ng(i,t){i.uniform1fv(this.addr,t)}function Og(i,t){const e=Ss(t,this.size,2);i.uniform2fv(this.addr,e)}function Bg(i,t){const e=Ss(t,this.size,3);i.uniform3fv(this.addr,e)}function Fg(i,t){const e=Ss(t,this.size,4);i.uniform4fv(this.addr,e)}function zg(i,t){const e=Ss(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Gg(i,t){const e=Ss(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Hg(i,t){const e=Ss(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Vg(i,t){i.uniform1iv(this.addr,t)}function Wg(i,t){i.uniform2iv(this.addr,t)}function $g(i,t){i.uniform3iv(this.addr,t)}function Xg(i,t){i.uniform4iv(this.addr,t)}function jg(i,t){i.uniform1uiv(this.addr,t)}function qg(i,t){i.uniform2uiv(this.addr,t)}function Kg(i,t){i.uniform3uiv(this.addr,t)}function Yg(i,t){i.uniform4uiv(this.addr,t)}function Jg(i,t,e){const n=this.cache,s=t.length,r=va(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Mu,r[a])}function Zg(i,t,e){const n=this.cache,s=t.length,r=va(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Eu,r[a])}function Qg(i,t,e){const n=this.cache,s=t.length,r=va(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||wu,r[a])}function t1(i,t,e){const n=this.cache,s=t.length,r=va(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Tu,r[a])}function e1(i){switch(i){case 5126:return Ng;case 35664:return Og;case 35665:return Bg;case 35666:return Fg;case 35674:return zg;case 35675:return Gg;case 35676:return Hg;case 5124:case 35670:return Vg;case 35667:case 35671:return Wg;case 35668:case 35672:return $g;case 35669:case 35673:return Xg;case 5125:return jg;case 36294:return qg;case 36295:return Kg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Jg;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return t1}}class n1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ug(e.type)}}class i1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=e1(e.type)}}class s1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const no=/(\w+)(\])?(\[|\.)?/g;function Xl(i,t){i.seq.push(t),i.map[t.id]=t}function r1(i,t,e){const n=i.name,s=n.length;for(no.lastIndex=0;;){const r=no.exec(n),a=no.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Xl(e,l===void 0?new n1(o,i,t):new i1(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new s1(o),Xl(e,u)),e=u}}}class Hr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);r1(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function jl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const a1=37297;let o1=0;function c1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function l1(i){const t=se.getPrimaries(se.workingColorSpace),e=se.getPrimaries(i);let n;switch(t===e?n="":t===ta&&e===Qr?n="LinearDisplayP3ToLinearSRGB":t===Qr&&e===ta&&(n="LinearSRGBToLinearDisplayP3"),i){case Jn:case pa:return[n,"LinearTransferOETF"];case Be:case Nc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function ql(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+c1(i.getShaderSource(t),a)}else return s}function h1(i,t){const e=l1(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function u1(i,t){let e;switch(t){case ff:e="Linear";break;case pf:e="Reinhard";break;case mf:e="Cineon";break;case gf:e="ACESFilmic";break;case _f:e="AgX";break;case xf:e="Neutral";break;case vf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Mr=new A;function d1(){se.getLuminanceCoefficients(Mr);const i=Mr.x.toFixed(4),t=Mr.y.toFixed(4),e=Mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zs).join(`
`)}function p1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function m1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function zs(i){return i!==""}function Kl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const g1=/^[ \t]*#include +<([\w\d./]+)>/gm;function dc(i){return i.replace(g1,_1)}const v1=new Map;function _1(i,t){let e=Ht[t];if(e===void 0){const n=v1.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return dc(e)}const x1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jl(i){return i.replace(x1,y1)}function y1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function b1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Yh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Jh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function S1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case fs:case ps:t="ENVMAP_TYPE_CUBE";break;case fa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function M1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ps:t="ENVMAP_MODE_REFRACTION";break}return t}function T1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Zh:t="ENVMAP_BLENDING_MULTIPLY";break;case uf:t="ENVMAP_BLENDING_MIX";break;case df:t="ENVMAP_BLENDING_ADD";break}return t}function E1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function w1(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=b1(e),l=S1(e),h=M1(e),u=T1(e),f=E1(e),d=f1(e),g=p1(r),v=s.createProgram();let m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(zs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(zs).join(`
`),p.length>0&&(p+=`
`)):(m=[Zl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zs).join(`
`),p=[Zl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xn?"#define TONE_MAPPING":"",e.toneMapping!==Xn?Ht.tonemapping_pars_fragment:"",e.toneMapping!==Xn?u1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,h1("linearToOutputTexel",e.outputColorSpace),d1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zs).join(`
`)),a=dc(a),a=Kl(a,e),a=Yl(a,e),o=dc(o),o=Kl(o,e),o=Yl(o,e),a=Jl(a),o=Jl(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ml?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ml?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=_+m+a,b=_+p+o,C=jl(s,s.VERTEX_SHADER,x),T=jl(s,s.FRAGMENT_SHADER,b);s.attachShader(v,C),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(S){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(v).trim(),P=s.getShaderInfoLog(C).trim(),U=s.getShaderInfoLog(T).trim();let G=!0,B=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,C,T);else{const j=ql(s,C,"vertex"),N=ql(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+I+`
`+j+`
`+N)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(P===""||U==="")&&(B=!1);B&&(S.diagnostics={runnable:G,programLog:I,vertexShader:{log:P,prefix:m},fragmentShader:{log:U,prefix:p}})}s.deleteShader(C),s.deleteShader(T),L=new Hr(s,v),R=m1(s,v)}let L;this.getUniforms=function(){return L===void 0&&E(this),L};let R;this.getAttributes=function(){return R===void 0&&E(this),R};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,a1)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=o1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=T,this}let C1=0;class A1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new P1(t),e.set(t,n)),n}}class P1{constructor(t){this.id=C1++,this.code=t,this.usedTimes=0}}function R1(i,t,e,n,s,r,a){const o=new pu,c=new A1,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.reverseDepthBuffer,d=s.vertexTextures;let g=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,S,I,P,U){const G=P.fog,B=U.geometry,j=y.isMeshStandardMaterial?P.environment:null,N=(y.isMeshStandardMaterial?e:t).get(y.envMap||j),J=N&&N.mapping===fa?N.image.height:null,nt=v[y.type];y.precision!==null&&(g=s.getMaxPrecision(y.precision),g!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",g,"instead."));const st=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Pt=st!==void 0?st.length:0;let At=0;B.morphAttributes.position!==void 0&&(At=1),B.morphAttributes.normal!==void 0&&(At=2),B.morphAttributes.color!==void 0&&(At=3);let D,W,Y,tt;if(nt){const Qe=Rn[nt];D=Qe.vertexShader,W=Qe.fragmentShader}else D=y.vertexShader,W=y.fragmentShader,c.update(y),Y=c.getVertexShaderID(y),tt=c.getFragmentShaderID(y);const yt=i.getRenderTarget(),ht=U.isInstancedMesh===!0,Ft=U.isBatchedMesh===!0,$t=!!y.map,Gt=!!y.matcap,O=!!N,Ve=!!y.aoMap,qt=!!y.lightMap,Qt=!!y.bumpMap,Dt=!!y.normalMap,ue=!!y.displacementMap,Bt=!!y.emissiveMap,k=!!y.metalnessMap,M=!!y.roughnessMap,V=y.anisotropy>0,Q=y.clearcoat>0,it=y.dispersion>0,Z=y.iridescence>0,Et=y.sheen>0,ut=y.transmission>0,gt=V&&!!y.anisotropyMap,te=Q&&!!y.clearcoatMap,at=Q&&!!y.clearcoatNormalMap,vt=Q&&!!y.clearcoatRoughnessMap,Ut=Z&&!!y.iridescenceMap,Nt=Z&&!!y.iridescenceThicknessMap,_t=Et&&!!y.sheenColorMap,Kt=Et&&!!y.sheenRoughnessMap,zt=!!y.specularMap,le=!!y.specularColorMap,F=!!y.specularIntensityMap,pt=ut&&!!y.transmissionMap,q=ut&&!!y.thicknessMap,et=!!y.gradientMap,dt=!!y.alphaMap,mt=y.alphaTest>0,Yt=!!y.alphaHash,be=!!y.extensions;let Ze=Xn;y.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(Ze=i.toneMapping);const ee={shaderID:nt,shaderType:y.type,shaderName:y.name,vertexShader:D,fragmentShader:W,defines:y.defines,customVertexShaderID:Y,customFragmentShaderID:tt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:g,batching:Ft,batchingColor:Ft&&U._colorsTexture!==null,instancing:ht,instancingColor:ht&&U.instanceColor!==null,instancingMorph:ht&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:yt===null?i.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:Jn,alphaToCoverage:!!y.alphaToCoverage,map:$t,matcap:Gt,envMap:O,envMapMode:O&&N.mapping,envMapCubeUVHeight:J,aoMap:Ve,lightMap:qt,bumpMap:Qt,normalMap:Dt,displacementMap:d&&ue,emissiveMap:Bt,normalMapObjectSpace:Dt&&y.normalMapType===Mf,normalMapTangentSpace:Dt&&y.normalMapType===lu,metalnessMap:k,roughnessMap:M,anisotropy:V,anisotropyMap:gt,clearcoat:Q,clearcoatMap:te,clearcoatNormalMap:at,clearcoatRoughnessMap:vt,dispersion:it,iridescence:Z,iridescenceMap:Ut,iridescenceThicknessMap:Nt,sheen:Et,sheenColorMap:_t,sheenRoughnessMap:Kt,specularMap:zt,specularColorMap:le,specularIntensityMap:F,transmission:ut,transmissionMap:pt,thicknessMap:q,gradientMap:et,opaque:y.transparent===!1&&y.blending===Ri&&y.alphaToCoverage===!1,alphaMap:dt,alphaTest:mt,alphaHash:Yt,combine:y.combine,mapUv:$t&&m(y.map.channel),aoMapUv:Ve&&m(y.aoMap.channel),lightMapUv:qt&&m(y.lightMap.channel),bumpMapUv:Qt&&m(y.bumpMap.channel),normalMapUv:Dt&&m(y.normalMap.channel),displacementMapUv:ue&&m(y.displacementMap.channel),emissiveMapUv:Bt&&m(y.emissiveMap.channel),metalnessMapUv:k&&m(y.metalnessMap.channel),roughnessMapUv:M&&m(y.roughnessMap.channel),anisotropyMapUv:gt&&m(y.anisotropyMap.channel),clearcoatMapUv:te&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:at&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&m(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&m(y.sheenRoughnessMap.channel),specularMapUv:zt&&m(y.specularMap.channel),specularColorMapUv:le&&m(y.specularColorMap.channel),specularIntensityMapUv:F&&m(y.specularIntensityMap.channel),transmissionMapUv:pt&&m(y.transmissionMap.channel),thicknessMapUv:q&&m(y.thicknessMap.channel),alphaMapUv:dt&&m(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Dt||V),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&($t||dt),fog:!!G,useFog:y.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:f,skinning:U.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Pt,morphTextureStride:At,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ze,decodeVideoTexture:$t&&y.map.isVideoTexture===!0&&se.getTransfer(y.map.colorSpace)===fe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Te,flipSided:y.side===Ke,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:be&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&y.extensions.multiDraw===!0||Ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ee.vertexUv1s=l.has(1),ee.vertexUv2s=l.has(2),ee.vertexUv3s=l.has(3),l.clear(),ee}function _(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const I in y.defines)S.push(I),S.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(x(S,y),b(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function x(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function b(y,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.alphaToCoverage&&o.enable(20),y.push(o.mask)}function C(y){const S=v[y.type];let I;if(S){const P=Rn[S];I=ia.clone(P.uniforms)}else I=y.uniforms;return I}function T(y,S){let I;for(let P=0,U=h.length;P<U;P++){const G=h[P];if(G.cacheKey===S){I=G,++I.usedTimes;break}}return I===void 0&&(I=new w1(i,S,y,r),h.push(I)),I}function E(y){if(--y.usedTimes===0){const S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),y.destroy()}}function L(y){c.remove(y)}function R(){c.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:C,acquireProgram:T,releaseProgram:E,releaseShaderCache:L,programs:h,dispose:R}}function k1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function L1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ql(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function th(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,f,d,g,v,m){const p=a(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,v,m){const p=a(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||L1),n.length>1&&n.sort(f||Ql),s.length>1&&s.sort(f||Ql)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function I1(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new th,i.set(n,[a])):s>=r.length?(a=new th,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function D1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new Tt};break;case"SpotLight":e={position:new A,direction:new A,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new A,halfWidth:new A,halfHeight:new A};break}return i[t.id]=e,e}}}function U1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let N1=0;function O1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function B1(i){const t=new D1,e=U1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new A);const s=new A,r=new Zt,a=new Zt;function o(l){let h=0,u=0,f=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,_=0,x=0,b=0,C=0,T=0,E=0;l.sort(O1);for(let R=0,y=l.length;R<y;R++){const S=l[R],I=S.color,P=S.intensity,U=S.distance,G=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=I.r*P,u+=I.g*P,f+=I.b*P;else if(S.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(S.sh.coefficients[B],P);E++}else if(S.isDirectionalLight){const B=t.get(S);if(B.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const j=S.shadow,N=e.get(S);N.shadowIntensity=j.intensity,N.shadowBias=j.bias,N.shadowNormalBias=j.normalBias,N.shadowRadius=j.radius,N.shadowMapSize=j.mapSize,n.directionalShadow[d]=N,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=S.shadow.matrix,_++}n.directional[d]=B,d++}else if(S.isSpotLight){const B=t.get(S);B.position.setFromMatrixPosition(S.matrixWorld),B.color.copy(I).multiplyScalar(P),B.distance=U,B.coneCos=Math.cos(S.angle),B.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),B.decay=S.decay,n.spot[v]=B;const j=S.shadow;if(S.map&&(n.spotLightMap[C]=S.map,C++,j.updateMatrices(S),S.castShadow&&T++),n.spotLightMatrix[v]=j.matrix,S.castShadow){const N=e.get(S);N.shadowIntensity=j.intensity,N.shadowBias=j.bias,N.shadowNormalBias=j.normalBias,N.shadowRadius=j.radius,N.shadowMapSize=j.mapSize,n.spotShadow[v]=N,n.spotShadowMap[v]=G,b++}v++}else if(S.isRectAreaLight){const B=t.get(S);B.color.copy(I).multiplyScalar(P),B.halfWidth.set(S.width*.5,0,0),B.halfHeight.set(0,S.height*.5,0),n.rectArea[m]=B,m++}else if(S.isPointLight){const B=t.get(S);if(B.color.copy(S.color).multiplyScalar(S.intensity),B.distance=S.distance,B.decay=S.decay,S.castShadow){const j=S.shadow,N=e.get(S);N.shadowIntensity=j.intensity,N.shadowBias=j.bias,N.shadowNormalBias=j.normalBias,N.shadowRadius=j.radius,N.shadowMapSize=j.mapSize,N.shadowCameraNear=j.camera.near,N.shadowCameraFar=j.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=S.shadow.matrix,x++}n.point[g]=B,g++}else if(S.isHemisphereLight){const B=t.get(S);B.skyColor.copy(S.color).multiplyScalar(P),B.groundColor.copy(S.groundColor).multiplyScalar(P),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==d||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==_||L.numPointShadows!==x||L.numSpotShadows!==b||L.numSpotMaps!==C||L.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=b+C-T,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,L.directionalLength=d,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=_,L.numPointShadows=x,L.numSpotShadows=b,L.numSpotMaps=C,L.numLightProbes=E,n.version=N1++)}function c(l,h){let u=0,f=0,d=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){const x=l[p];if(x.isDirectionalLight){const b=n.directional[u];b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(x.isSpotLight){const b=n.spot[d];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(x.isRectAreaLight){const b=n.rectArea[g];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const b=n.point[f];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const b=n.hemi[v];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function eh(i){const t=new B1(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function F1(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new eh(i),t.set(s,[o])):r>=a.length?(o=new eh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class z1 extends hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class G1 extends hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const H1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function W1(i,t,e){let n=new Fc;const s=new rt,r=new rt,a=new ce,o=new z1({depthPacking:Sf}),c=new G1,l={},h=e.maxTextureSize,u={[qn]:Ke,[Ke]:qn,[Te]:Te},f=new xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:H1,fragmentShader:V1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new me;g.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Rt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yh;let p=this.type;this.render=function(T,E,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const R=i.getRenderTarget(),y=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),I=i.state;I.setBlending($n),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const P=p!==Gn&&this.type===Gn,U=p===Gn&&this.type!==Gn;for(let G=0,B=T.length;G<B;G++){const j=T[G],N=j.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);const J=N.getFrameExtents();if(s.multiply(J),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,N.mapSize.y=r.y)),N.map===null||P===!0||U===!0){const st=this.type!==Gn?{minFilter:en,magFilter:en}:{};N.map!==null&&N.map.dispose(),N.map=new un(s.x,s.y,st),N.map.texture.name=j.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();const nt=N.getViewportCount();for(let st=0;st<nt;st++){const Pt=N.getViewport(st);a.set(r.x*Pt.x,r.y*Pt.y,r.x*Pt.z,r.y*Pt.w),I.viewport(a),N.updateMatrices(j,st),n=N.getFrustum(),b(E,L,N.camera,j,this.type)}N.isPointLightShadow!==!0&&this.type===Gn&&_(N,L),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(R,y,S)};function _(T,E){const L=t.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new un(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(E,null,L,f,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(E,null,L,d,v,null)}function x(T,E,L,R){let y=null;const S=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(S!==void 0)y=S;else if(y=L.isPointLight===!0?c:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const I=y.uuid,P=E.uuid;let U=l[I];U===void 0&&(U={},l[I]=U);let G=U[P];G===void 0&&(G=y.clone(),U[P]=G,E.addEventListener("dispose",C)),y=G}if(y.visible=E.visible,y.wireframe=E.wireframe,R===Gn?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:u[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const I=i.properties.get(y);I.light=L}return y}function b(T,E,L,R,y){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Gn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);const P=t.update(T),U=T.material;if(Array.isArray(U)){const G=P.groups;for(let B=0,j=G.length;B<j;B++){const N=G[B],J=U[N.materialIndex];if(J&&J.visible){const nt=x(T,J,R,y);T.onBeforeShadow(i,T,E,L,P,nt,N),i.renderBufferDirect(L,null,P,nt,T,N),T.onAfterShadow(i,T,E,L,P,nt,N)}}}else if(U.visible){const G=x(T,U,R,y);T.onBeforeShadow(i,T,E,L,P,G,null),i.renderBufferDirect(L,null,P,G,T,null),T.onAfterShadow(i,T,E,L,P,G,null)}}const I=T.children;for(let P=0,U=I.length;P<U;P++)b(I[P],E,L,R,y)}function C(T){T.target.removeEventListener("dispose",C);for(const L in l){const R=l[L],y=T.target.uuid;y in R&&(R[y].dispose(),delete R[y])}}}const $1={[Ao]:Po,[Ro]:Io,[ko]:Do,[ds]:Lo,[Po]:Ao,[Io]:Ro,[Do]:ko,[Lo]:ds};function X1(i){function t(){let F=!1;const pt=new ce;let q=null;const et=new ce(0,0,0,0);return{setMask:function(dt){q!==dt&&!F&&(i.colorMask(dt,dt,dt,dt),q=dt)},setLocked:function(dt){F=dt},setClear:function(dt,mt,Yt,be,Ze){Ze===!0&&(dt*=be,mt*=be,Yt*=be),pt.set(dt,mt,Yt,be),et.equals(pt)===!1&&(i.clearColor(dt,mt,Yt,be),et.copy(pt))},reset:function(){F=!1,q=null,et.set(-1,0,0,0)}}}function e(){let F=!1,pt=!1,q=null,et=null,dt=null;return{setReversed:function(mt){pt=mt},setTest:function(mt){mt?Y(i.DEPTH_TEST):tt(i.DEPTH_TEST)},setMask:function(mt){q!==mt&&!F&&(i.depthMask(mt),q=mt)},setFunc:function(mt){if(pt&&(mt=$1[mt]),et!==mt){switch(mt){case Ao:i.depthFunc(i.NEVER);break;case Po:i.depthFunc(i.ALWAYS);break;case Ro:i.depthFunc(i.LESS);break;case ds:i.depthFunc(i.LEQUAL);break;case ko:i.depthFunc(i.EQUAL);break;case Lo:i.depthFunc(i.GEQUAL);break;case Io:i.depthFunc(i.GREATER);break;case Do:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=mt}},setLocked:function(mt){F=mt},setClear:function(mt){dt!==mt&&(i.clearDepth(mt),dt=mt)},reset:function(){F=!1,q=null,et=null,dt=null}}}function n(){let F=!1,pt=null,q=null,et=null,dt=null,mt=null,Yt=null,be=null,Ze=null;return{setTest:function(ee){F||(ee?Y(i.STENCIL_TEST):tt(i.STENCIL_TEST))},setMask:function(ee){pt!==ee&&!F&&(i.stencilMask(ee),pt=ee)},setFunc:function(ee,Qe,Dn){(q!==ee||et!==Qe||dt!==Dn)&&(i.stencilFunc(ee,Qe,Dn),q=ee,et=Qe,dt=Dn)},setOp:function(ee,Qe,Dn){(mt!==ee||Yt!==Qe||be!==Dn)&&(i.stencilOp(ee,Qe,Dn),mt=ee,Yt=Qe,be=Dn)},setLocked:function(ee){F=ee},setClear:function(ee){Ze!==ee&&(i.clearStencil(ee),Ze=ee)},reset:function(){F=!1,pt=null,q=null,et=null,dt=null,mt=null,Yt=null,be=null,Ze=null}}}const s=new t,r=new e,a=new n,o=new WeakMap,c=new WeakMap;let l={},h={},u=new WeakMap,f=[],d=null,g=!1,v=null,m=null,p=null,_=null,x=null,b=null,C=null,T=new Tt(0,0,0),E=0,L=!1,R=null,y=null,S=null,I=null,P=null;const U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,B=0;const j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(j)[1]),G=B>=1):j.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),G=B>=2);let N=null,J={};const nt=i.getParameter(i.SCISSOR_BOX),st=i.getParameter(i.VIEWPORT),Pt=new ce().fromArray(nt),At=new ce().fromArray(st);function D(F,pt,q,et){const dt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(F,mt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<q;Yt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(pt+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return mt}const W={};W[i.TEXTURE_2D]=D(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=D(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=D(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=D(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Y(i.DEPTH_TEST),r.setFunc(ds),qt(!1),Qt(ul),Y(i.CULL_FACE),O($n);function Y(F){l[F]!==!0&&(i.enable(F),l[F]=!0)}function tt(F){l[F]!==!1&&(i.disable(F),l[F]=!1)}function yt(F,pt){return h[F]!==pt?(i.bindFramebuffer(F,pt),h[F]=pt,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=pt),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function ht(F,pt){let q=f,et=!1;if(F){q=u.get(pt),q===void 0&&(q=[],u.set(pt,q));const dt=F.textures;if(q.length!==dt.length||q[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Yt=dt.length;mt<Yt;mt++)q[mt]=i.COLOR_ATTACHMENT0+mt;q.length=dt.length,et=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,et=!0);et&&i.drawBuffers(q)}function Ft(F){return d!==F?(i.useProgram(F),d=F,!0):!1}const $t={[Ti]:i.FUNC_ADD,[jd]:i.FUNC_SUBTRACT,[qd]:i.FUNC_REVERSE_SUBTRACT};$t[Kd]=i.MIN,$t[Yd]=i.MAX;const Gt={[Jd]:i.ZERO,[Zd]:i.ONE,[Qd]:i.SRC_COLOR,[wo]:i.SRC_ALPHA,[af]:i.SRC_ALPHA_SATURATE,[sf]:i.DST_COLOR,[ef]:i.DST_ALPHA,[tf]:i.ONE_MINUS_SRC_COLOR,[Co]:i.ONE_MINUS_SRC_ALPHA,[rf]:i.ONE_MINUS_DST_COLOR,[nf]:i.ONE_MINUS_DST_ALPHA,[of]:i.CONSTANT_COLOR,[cf]:i.ONE_MINUS_CONSTANT_COLOR,[lf]:i.CONSTANT_ALPHA,[hf]:i.ONE_MINUS_CONSTANT_ALPHA};function O(F,pt,q,et,dt,mt,Yt,be,Ze,ee){if(F===$n){g===!0&&(tt(i.BLEND),g=!1);return}if(g===!1&&(Y(i.BLEND),g=!0),F!==Xd){if(F!==v||ee!==L){if((m!==Ti||x!==Ti)&&(i.blendEquation(i.FUNC_ADD),m=Ti,x=Ti),ee)switch(F){case Ri:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oi:i.blendFunc(i.ONE,i.ONE);break;case dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}p=null,_=null,b=null,C=null,T.set(0,0,0),E=0,v=F,L=ee}return}dt=dt||pt,mt=mt||q,Yt=Yt||et,(pt!==m||dt!==x)&&(i.blendEquationSeparate($t[pt],$t[dt]),m=pt,x=dt),(q!==p||et!==_||mt!==b||Yt!==C)&&(i.blendFuncSeparate(Gt[q],Gt[et],Gt[mt],Gt[Yt]),p=q,_=et,b=mt,C=Yt),(be.equals(T)===!1||Ze!==E)&&(i.blendColor(be.r,be.g,be.b,Ze),T.copy(be),E=Ze),v=F,L=!1}function Ve(F,pt){F.side===Te?tt(i.CULL_FACE):Y(i.CULL_FACE);let q=F.side===Ke;pt&&(q=!q),qt(q),F.blending===Ri&&F.transparent===!1?O($n):O(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),s.setMask(F.colorWrite);const et=F.stencilWrite;a.setTest(et),et&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ue(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function qt(F){R!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),R=F)}function Qt(F){F!==Wd?(Y(i.CULL_FACE),F!==y&&(F===ul?i.cullFace(i.BACK):F===$d?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):tt(i.CULL_FACE),y=F}function Dt(F){F!==S&&(G&&i.lineWidth(F),S=F)}function ue(F,pt,q){F?(Y(i.POLYGON_OFFSET_FILL),(I!==pt||P!==q)&&(i.polygonOffset(pt,q),I=pt,P=q)):tt(i.POLYGON_OFFSET_FILL)}function Bt(F){F?Y(i.SCISSOR_TEST):tt(i.SCISSOR_TEST)}function k(F){F===void 0&&(F=i.TEXTURE0+U-1),N!==F&&(i.activeTexture(F),N=F)}function M(F,pt,q){q===void 0&&(N===null?q=i.TEXTURE0+U-1:q=N);let et=J[q];et===void 0&&(et={type:void 0,texture:void 0},J[q]=et),(et.type!==F||et.texture!==pt)&&(N!==q&&(i.activeTexture(q),N=q),i.bindTexture(F,pt||W[F]),et.type=F,et.texture=pt)}function V(){const F=J[N];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function gt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function te(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ut(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Nt(F){Pt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Pt.copy(F))}function _t(F){At.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),At.copy(F))}function Kt(F,pt){let q=c.get(pt);q===void 0&&(q=new WeakMap,c.set(pt,q));let et=q.get(F);et===void 0&&(et=i.getUniformBlockIndex(pt,F.name),q.set(F,et))}function zt(F,pt){const et=c.get(pt).get(F);o.get(pt)!==et&&(i.uniformBlockBinding(pt,et,F.__bindingPointIndex),o.set(pt,et))}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},N=null,J={},h={},u=new WeakMap,f=[],d=null,g=!1,v=null,m=null,p=null,_=null,x=null,b=null,C=null,T=new Tt(0,0,0),E=0,L=!1,R=null,y=null,S=null,I=null,P=null,Pt.set(0,0,i.canvas.width,i.canvas.height),At.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:Y,disable:tt,bindFramebuffer:yt,drawBuffers:ht,useProgram:Ft,setBlending:O,setMaterial:Ve,setFlipSided:qt,setCullFace:Qt,setLineWidth:Dt,setPolygonOffset:ue,setScissorTest:Bt,activeTexture:k,bindTexture:M,unbindTexture:V,compressedTexImage2D:Q,compressedTexImage3D:it,texImage2D:vt,texImage3D:Ut,updateUBOMapping:Kt,uniformBlockBinding:zt,texStorage2D:te,texStorage3D:at,texSubImage2D:Z,texSubImage3D:Et,compressedTexSubImage2D:ut,compressedTexSubImage3D:gt,scissor:Nt,viewport:_t,reset:le}}function nh(i,t,e,n){const s=j1(n);switch(e){case iu:return i*t;case ru:return i*t;case au:return i*t*2;case Lc:return i*t/s.components*s.byteLength;case Ic:return i*t/s.components*s.byteLength;case ou:return i*t*2/s.components*s.byteLength;case Dc:return i*t*2/s.components*s.byteLength;case su:return i*t*3/s.components*s.byteLength;case An:return i*t*4/s.components*s.byteLength;case Uc:return i*t*4/s.components*s.byteLength;case Nr:case Or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Br:case Fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fo:case Go:return Math.max(i,16)*Math.max(t,8)/4;case Bo:case zo:return Math.max(i,8)*Math.max(t,8)/2;case Ho:case Vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case jo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case qo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Zo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ic:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zr:case rc:case ac:return Math.ceil(i/4)*Math.ceil(t/4)*16;case cu:case oc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case cc:case lc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function j1(i){switch(i){case Kn:case tu:return{byteLength:1,components:1};case Xs:case eu:case Ln:return{byteLength:2,components:1};case Rc:case kc:return{byteLength:2,components:4};case Li:case Pc:case kn:return{byteLength:4,components:1};case nu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function q1(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new rt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(k,M){return d?new OffscreenCanvas(k,M):na("canvas")}function v(k,M,V){let Q=1;const it=Bt(k);if((it.width>V||it.height>V)&&(Q=V/Math.max(it.width,it.height)),Q<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const Z=Math.floor(Q*it.width),Et=Math.floor(Q*it.height);u===void 0&&(u=g(Z,Et));const ut=M?g(Z,Et):u;return ut.width=Z,ut.height=Et,ut.getContext("2d").drawImage(k,0,0,Z,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Z+"x"+Et+")."),ut}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),k;return k}function m(k){return k.generateMipmaps&&k.minFilter!==en&&k.minFilter!==wn}function p(k){i.generateMipmap(k)}function _(k,M,V,Q,it=!1){if(k!==null){if(i[k]!==void 0)return i[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Z=M;if(M===i.RED&&(V===i.FLOAT&&(Z=i.R32F),V===i.HALF_FLOAT&&(Z=i.R16F),V===i.UNSIGNED_BYTE&&(Z=i.R8)),M===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.R8UI),V===i.UNSIGNED_SHORT&&(Z=i.R16UI),V===i.UNSIGNED_INT&&(Z=i.R32UI),V===i.BYTE&&(Z=i.R8I),V===i.SHORT&&(Z=i.R16I),V===i.INT&&(Z=i.R32I)),M===i.RG&&(V===i.FLOAT&&(Z=i.RG32F),V===i.HALF_FLOAT&&(Z=i.RG16F),V===i.UNSIGNED_BYTE&&(Z=i.RG8)),M===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RG8UI),V===i.UNSIGNED_SHORT&&(Z=i.RG16UI),V===i.UNSIGNED_INT&&(Z=i.RG32UI),V===i.BYTE&&(Z=i.RG8I),V===i.SHORT&&(Z=i.RG16I),V===i.INT&&(Z=i.RG32I)),M===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),V===i.UNSIGNED_INT&&(Z=i.RGB32UI),V===i.BYTE&&(Z=i.RGB8I),V===i.SHORT&&(Z=i.RGB16I),V===i.INT&&(Z=i.RGB32I)),M===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),V===i.UNSIGNED_INT&&(Z=i.RGBA32UI),V===i.BYTE&&(Z=i.RGBA8I),V===i.SHORT&&(Z=i.RGBA16I),V===i.INT&&(Z=i.RGBA32I)),M===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),M===i.RGBA){const Et=it?Zr:se.getTransfer(Q);V===i.FLOAT&&(Z=i.RGBA32F),V===i.HALF_FLOAT&&(Z=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Z=Et===fe?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(k,M){let V;return k?M===null||M===Li||M===ms?V=i.DEPTH24_STENCIL8:M===kn?V=i.DEPTH32F_STENCIL8:M===Xs&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Li||M===ms?V=i.DEPTH_COMPONENT24:M===kn?V=i.DEPTH_COMPONENT32F:M===Xs&&(V=i.DEPTH_COMPONENT16),V}function b(k,M){return m(k)===!0||k.isFramebufferTexture&&k.minFilter!==en&&k.minFilter!==wn?Math.log2(Math.max(M.width,M.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?M.mipmaps.length:1}function C(k){const M=k.target;M.removeEventListener("dispose",C),E(M),M.isVideoTexture&&h.delete(M)}function T(k){const M=k.target;M.removeEventListener("dispose",T),R(M)}function E(k){const M=n.get(k);if(M.__webglInit===void 0)return;const V=k.source,Q=f.get(V);if(Q){const it=Q[M.__cacheKey];it.usedTimes--,it.usedTimes===0&&L(k),Object.keys(Q).length===0&&f.delete(V)}n.remove(k)}function L(k){const M=n.get(k);i.deleteTexture(M.__webglTexture);const V=k.source,Q=f.get(V);delete Q[M.__cacheKey],a.memory.textures--}function R(k){const M=n.get(k);if(k.depthTexture&&k.depthTexture.dispose(),k.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let it=0;it<M.__webglFramebuffer[Q].length;it++)i.deleteFramebuffer(M.__webglFramebuffer[Q][it]);else i.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)i.deleteFramebuffer(M.__webglFramebuffer[Q]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const V=k.textures;for(let Q=0,it=V.length;Q<it;Q++){const Z=n.get(V[Q]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(V[Q])}n.remove(k)}let y=0;function S(){y=0}function I(){const k=y;return k>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),y+=1,k}function P(k){const M=[];return M.push(k.wrapS),M.push(k.wrapT),M.push(k.wrapR||0),M.push(k.magFilter),M.push(k.minFilter),M.push(k.anisotropy),M.push(k.internalFormat),M.push(k.format),M.push(k.type),M.push(k.generateMipmaps),M.push(k.premultiplyAlpha),M.push(k.flipY),M.push(k.unpackAlignment),M.push(k.colorSpace),M.join()}function U(k,M){const V=n.get(k);if(k.isVideoTexture&&Dt(k),k.isRenderTargetTexture===!1&&k.version>0&&V.__version!==k.version){const Q=k.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{At(V,k,M);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+M)}function G(k,M){const V=n.get(k);if(k.version>0&&V.__version!==k.version){At(V,k,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+M)}function B(k,M){const V=n.get(k);if(k.version>0&&V.__version!==k.version){At(V,k,M);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+M)}function j(k,M){const V=n.get(k);if(k.version>0&&V.__version!==k.version){D(V,k,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+M)}const N={[Jr]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[Oo]:i.MIRRORED_REPEAT},J={[en]:i.NEAREST,[yf]:i.NEAREST_MIPMAP_NEAREST,[ir]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[Pa]:i.LINEAR_MIPMAP_NEAREST,[Ai]:i.LINEAR_MIPMAP_LINEAR},nt={[Tf]:i.NEVER,[Rf]:i.ALWAYS,[Ef]:i.LESS,[hu]:i.LEQUAL,[wf]:i.EQUAL,[Pf]:i.GEQUAL,[Cf]:i.GREATER,[Af]:i.NOTEQUAL};function st(k,M){if(M.type===kn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===wn||M.magFilter===Pa||M.magFilter===ir||M.magFilter===Ai||M.minFilter===wn||M.minFilter===Pa||M.minFilter===ir||M.minFilter===Ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,N[M.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,N[M.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,N[M.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,J[M.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,J[M.minFilter]),M.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,nt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===en||M.minFilter!==ir&&M.minFilter!==Ai||M.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(k,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Pt(k,M){let V=!1;k.__webglInit===void 0&&(k.__webglInit=!0,M.addEventListener("dispose",C));const Q=M.source;let it=f.get(Q);it===void 0&&(it={},f.set(Q,it));const Z=P(M);if(Z!==k.__cacheKey){it[Z]===void 0&&(it[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),it[Z].usedTimes++;const Et=it[k.__cacheKey];Et!==void 0&&(it[k.__cacheKey].usedTimes--,Et.usedTimes===0&&L(M)),k.__cacheKey=Z,k.__webglTexture=it[Z].texture}return V}function At(k,M,V){let Q=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Q=i.TEXTURE_3D);const it=Pt(k,M),Z=M.source;e.bindTexture(Q,k.__webglTexture,i.TEXTURE0+V);const Et=n.get(Z);if(Z.version!==Et.__version||it===!0){e.activeTexture(i.TEXTURE0+V);const ut=se.getPrimaries(se.workingColorSpace),gt=M.colorSpace===Vn?null:se.getPrimaries(M.colorSpace),te=M.colorSpace===Vn||ut===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let at=v(M.image,!1,s.maxTextureSize);at=ue(M,at);const vt=r.convert(M.format,M.colorSpace),Ut=r.convert(M.type);let Nt=_(M.internalFormat,vt,Ut,M.colorSpace,M.isVideoTexture);st(Q,M);let _t;const Kt=M.mipmaps,zt=M.isVideoTexture!==!0,le=Et.__version===void 0||it===!0,F=Z.dataReady,pt=b(M,at);if(M.isDepthTexture)Nt=x(M.format===gs,M.type),le&&(zt?e.texStorage2D(i.TEXTURE_2D,1,Nt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Nt,at.width,at.height,0,vt,Ut,null));else if(M.isDataTexture)if(Kt.length>0){zt&&le&&e.texStorage2D(i.TEXTURE_2D,pt,Nt,Kt[0].width,Kt[0].height);for(let q=0,et=Kt.length;q<et;q++)_t=Kt[q],zt?F&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,_t.width,_t.height,vt,Ut,_t.data):e.texImage2D(i.TEXTURE_2D,q,Nt,_t.width,_t.height,0,vt,Ut,_t.data);M.generateMipmaps=!1}else zt?(le&&e.texStorage2D(i.TEXTURE_2D,pt,Nt,at.width,at.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,vt,Ut,at.data)):e.texImage2D(i.TEXTURE_2D,0,Nt,at.width,at.height,0,vt,Ut,at.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){zt&&le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Nt,Kt[0].width,Kt[0].height,at.depth);for(let q=0,et=Kt.length;q<et;q++)if(_t=Kt[q],M.format!==An)if(vt!==null)if(zt){if(F)if(M.layerUpdates.size>0){const dt=nh(_t.width,_t.height,M.format,M.type);for(const mt of M.layerUpdates){const Yt=_t.data.subarray(mt*dt/_t.data.BYTES_PER_ELEMENT,(mt+1)*dt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,mt,_t.width,_t.height,1,vt,Yt,0,0)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,_t.width,_t.height,at.depth,vt,_t.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Nt,_t.width,_t.height,at.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,_t.width,_t.height,at.depth,vt,Ut,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,Nt,_t.width,_t.height,at.depth,0,vt,Ut,_t.data)}else{zt&&le&&e.texStorage2D(i.TEXTURE_2D,pt,Nt,Kt[0].width,Kt[0].height);for(let q=0,et=Kt.length;q<et;q++)_t=Kt[q],M.format!==An?vt!==null?zt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,_t.width,_t.height,vt,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,q,Nt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?F&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,_t.width,_t.height,vt,Ut,_t.data):e.texImage2D(i.TEXTURE_2D,q,Nt,_t.width,_t.height,0,vt,Ut,_t.data)}else if(M.isDataArrayTexture)if(zt){if(le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Nt,at.width,at.height,at.depth),F)if(M.layerUpdates.size>0){const q=nh(at.width,at.height,M.format,M.type);for(const et of M.layerUpdates){const dt=at.data.subarray(et*q/at.data.BYTES_PER_ELEMENT,(et+1)*q/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,at.width,at.height,1,vt,Ut,dt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,vt,Ut,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,at.width,at.height,at.depth,0,vt,Ut,at.data);else if(M.isData3DTexture)zt?(le&&e.texStorage3D(i.TEXTURE_3D,pt,Nt,at.width,at.height,at.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,vt,Ut,at.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,at.width,at.height,at.depth,0,vt,Ut,at.data);else if(M.isFramebufferTexture){if(le)if(zt)e.texStorage2D(i.TEXTURE_2D,pt,Nt,at.width,at.height);else{let q=at.width,et=at.height;for(let dt=0;dt<pt;dt++)e.texImage2D(i.TEXTURE_2D,dt,Nt,q,et,0,vt,Ut,null),q>>=1,et>>=1}}else if(Kt.length>0){if(zt&&le){const q=Bt(Kt[0]);e.texStorage2D(i.TEXTURE_2D,pt,Nt,q.width,q.height)}for(let q=0,et=Kt.length;q<et;q++)_t=Kt[q],zt?F&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,vt,Ut,_t):e.texImage2D(i.TEXTURE_2D,q,Nt,vt,Ut,_t);M.generateMipmaps=!1}else if(zt){if(le){const q=Bt(at);e.texStorage2D(i.TEXTURE_2D,pt,Nt,q.width,q.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Ut,at)}else e.texImage2D(i.TEXTURE_2D,0,Nt,vt,Ut,at);m(M)&&p(Q),Et.__version=Z.version,M.onUpdate&&M.onUpdate(M)}k.__version=M.version}function D(k,M,V){if(M.image.length!==6)return;const Q=Pt(k,M),it=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+V);const Z=n.get(it);if(it.version!==Z.__version||Q===!0){e.activeTexture(i.TEXTURE0+V);const Et=se.getPrimaries(se.workingColorSpace),ut=M.colorSpace===Vn?null:se.getPrimaries(M.colorSpace),gt=M.colorSpace===Vn||Et===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const te=M.isCompressedTexture||M.image[0].isCompressedTexture,at=M.image[0]&&M.image[0].isDataTexture,vt=[];for(let et=0;et<6;et++)!te&&!at?vt[et]=v(M.image[et],!0,s.maxCubemapSize):vt[et]=at?M.image[et].image:M.image[et],vt[et]=ue(M,vt[et]);const Ut=vt[0],Nt=r.convert(M.format,M.colorSpace),_t=r.convert(M.type),Kt=_(M.internalFormat,Nt,_t,M.colorSpace),zt=M.isVideoTexture!==!0,le=Z.__version===void 0||Q===!0,F=it.dataReady;let pt=b(M,Ut);st(i.TEXTURE_CUBE_MAP,M);let q;if(te){zt&&le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Kt,Ut.width,Ut.height);for(let et=0;et<6;et++){q=vt[et].mipmaps;for(let dt=0;dt<q.length;dt++){const mt=q[dt];M.format!==An?Nt!==null?zt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt,0,0,mt.width,mt.height,Nt,mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt,Kt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt,0,0,mt.width,mt.height,Nt,_t,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt,Kt,mt.width,mt.height,0,Nt,_t,mt.data)}}}else{if(q=M.mipmaps,zt&&le){q.length>0&&pt++;const et=Bt(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Kt,et.width,et.height)}for(let et=0;et<6;et++)if(at){zt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,vt[et].width,vt[et].height,Nt,_t,vt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Kt,vt[et].width,vt[et].height,0,Nt,_t,vt[et].data);for(let dt=0;dt<q.length;dt++){const Yt=q[dt].image[et].image;zt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt+1,0,0,Yt.width,Yt.height,Nt,_t,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt+1,Kt,Yt.width,Yt.height,0,Nt,_t,Yt.data)}}else{zt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Nt,_t,vt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Kt,Nt,_t,vt[et]);for(let dt=0;dt<q.length;dt++){const mt=q[dt];zt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt+1,0,0,Nt,_t,mt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt+1,Kt,Nt,_t,mt.image[et])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),Z.__version=it.version,M.onUpdate&&M.onUpdate(M)}k.__version=M.version}function W(k,M,V,Q,it,Z){const Et=r.convert(V.format,V.colorSpace),ut=r.convert(V.type),gt=_(V.internalFormat,Et,ut,V.colorSpace);if(!n.get(M).__hasExternalTextures){const at=Math.max(1,M.width>>Z),vt=Math.max(1,M.height>>Z);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,Z,gt,at,vt,M.depth,0,Et,ut,null):e.texImage2D(it,Z,gt,at,vt,0,Et,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,k),Qt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,it,n.get(V).__webglTexture,0,qt(M)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,it,n.get(V).__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(k,M,V){if(i.bindRenderbuffer(i.RENDERBUFFER,k),M.depthBuffer){const Q=M.depthTexture,it=Q&&Q.isDepthTexture?Q.type:null,Z=x(M.stencilBuffer,it),Et=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=qt(M);Qt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,Z,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,Z,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Z,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,k)}else{const Q=M.textures;for(let it=0;it<Q.length;it++){const Z=Q[it],Et=r.convert(Z.format,Z.colorSpace),ut=r.convert(Z.type),gt=_(Z.internalFormat,Et,ut,Z.colorSpace),te=qt(M);V&&Qt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,gt,M.width,M.height):Qt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,gt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,gt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function tt(k,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,k),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),U(M.depthTexture,0);const Q=n.get(M.depthTexture).__webglTexture,it=qt(M);if(M.depthTexture.format===cs)Qt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(M.depthTexture.format===gs)Qt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function yt(k){const M=n.get(k),V=k.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==k.depthTexture){const Q=k.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Q){const it=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Q.removeEventListener("dispose",it)};Q.addEventListener("dispose",it),M.__depthDisposeCallback=it}M.__boundDepthTexture=Q}if(k.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");tt(M.__webglFramebuffer,k)}else if(V){M.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Q]),M.__webglDepthbuffer[Q]===void 0)M.__webglDepthbuffer[Q]=i.createRenderbuffer(),Y(M.__webglDepthbuffer[Q],k,!1);else{const it=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Y(M.__webglDepthbuffer,k,!1);else{const Q=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(k,M,V){const Q=n.get(k);M!==void 0&&W(Q.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&yt(k)}function Ft(k){const M=k.texture,V=n.get(k),Q=n.get(M);k.addEventListener("dispose",T);const it=k.textures,Z=k.isWebGLCubeRenderTarget===!0,Et=it.length>1;if(Et||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=M.version,a.memory.textures++),Z){V.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[ut]=[];for(let gt=0;gt<M.mipmaps.length;gt++)V.__webglFramebuffer[ut][gt]=i.createFramebuffer()}else V.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let ut=0;ut<M.mipmaps.length;ut++)V.__webglFramebuffer[ut]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Et)for(let ut=0,gt=it.length;ut<gt;ut++){const te=n.get(it[ut]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),a.memory.textures++)}if(k.samples>0&&Qt(k)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ut=0;ut<it.length;ut++){const gt=it[ut];V.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ut]);const te=r.convert(gt.format,gt.colorSpace),at=r.convert(gt.type),vt=_(gt.internalFormat,te,at,gt.colorSpace,k.isXRRenderTarget===!0),Ut=qt(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,vt,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,V.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Y(V.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),st(i.TEXTURE_CUBE_MAP,M);for(let ut=0;ut<6;ut++)if(M.mipmaps&&M.mipmaps.length>0)for(let gt=0;gt<M.mipmaps.length;gt++)W(V.__webglFramebuffer[ut][gt],k,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,gt);else W(V.__webglFramebuffer[ut],k,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(M)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let ut=0,gt=it.length;ut<gt;ut++){const te=it[ut],at=n.get(te);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),st(i.TEXTURE_2D,te),W(V.__webglFramebuffer,k,te,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),m(te)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ut=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,Q.__webglTexture),st(ut,M),M.mipmaps&&M.mipmaps.length>0)for(let gt=0;gt<M.mipmaps.length;gt++)W(V.__webglFramebuffer[gt],k,M,i.COLOR_ATTACHMENT0,ut,gt);else W(V.__webglFramebuffer,k,M,i.COLOR_ATTACHMENT0,ut,0);m(M)&&p(ut),e.unbindTexture()}k.depthBuffer&&yt(k)}function $t(k){const M=k.textures;for(let V=0,Q=M.length;V<Q;V++){const it=M[V];if(m(it)){const Z=k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Et=n.get(it).__webglTexture;e.bindTexture(Z,Et),p(Z),e.unbindTexture()}}}const Gt=[],O=[];function Ve(k){if(k.samples>0){if(Qt(k)===!1){const M=k.textures,V=k.width,Q=k.height;let it=i.COLOR_BUFFER_BIT;const Z=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(k),ut=M.length>1;if(ut)for(let gt=0;gt<M.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let gt=0;gt<M.length;gt++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[gt]);const te=n.get(M[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,V,Q,0,0,V,Q,it,i.NEAREST),c===!0&&(Gt.length=0,O.length=0,Gt.push(i.COLOR_ATTACHMENT0+gt),k.depthBuffer&&k.resolveDepthBuffer===!1&&(Gt.push(Z),O.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let gt=0;gt<M.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[gt]);const te=n.get(M[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,te,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&c){const M=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function qt(k){return Math.min(s.maxSamples,k.samples)}function Qt(k){const M=n.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Dt(k){const M=a.render.frame;h.get(k)!==M&&(h.set(k,M),k.update())}function ue(k,M){const V=k.colorSpace,Q=k.format,it=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||V!==Jn&&V!==Vn&&(se.getTransfer(V)===fe?(Q!==An||it!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),M}function Bt(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(l.width=k.naturalWidth||k.width,l.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(l.width=k.displayWidth,l.height=k.displayHeight):(l.width=k.width,l.height=k.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=S,this.setTexture2D=U,this.setTexture2DArray=G,this.setTexture3D=B,this.setTextureCube=j,this.rebindTextures=ht,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=W,this.useMultisampledRTT=Qt}function K1(i,t){function e(n,s=Vn){let r;const a=se.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===Rc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===kc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tu)return i.BYTE;if(n===eu)return i.SHORT;if(n===Xs)return i.UNSIGNED_SHORT;if(n===Pc)return i.INT;if(n===Li)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===Ln)return i.HALF_FLOAT;if(n===iu)return i.ALPHA;if(n===su)return i.RGB;if(n===An)return i.RGBA;if(n===ru)return i.LUMINANCE;if(n===au)return i.LUMINANCE_ALPHA;if(n===cs)return i.DEPTH_COMPONENT;if(n===gs)return i.DEPTH_STENCIL;if(n===Lc)return i.RED;if(n===Ic)return i.RED_INTEGER;if(n===ou)return i.RG;if(n===Dc)return i.RG_INTEGER;if(n===Uc)return i.RGBA_INTEGER;if(n===Nr||n===Or||n===Br||n===Fr)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bo||n===Fo||n===zo||n===Go)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ho||n===Vo||n===Wo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ho||n===Vo)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$o||n===Xo||n===jo||n===qo||n===Ko||n===Yo||n===Jo||n===Zo||n===Qo||n===tc||n===ec||n===nc||n===ic||n===sc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$o)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ko)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ec)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ic)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zr||n===rc||n===ac)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zr)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cu||n===oc||n===cc||n===lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Y1 extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class re extends ge{constructor(){super(),this.isGroup=!0,this.type="Group"}}const J1={type:"move"};class io{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(J1)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Z1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q1=`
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

}`;class tv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new ze,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new xe({vertexShader:Z1,fragmentShader:Q1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Rt(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ev extends bs{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const v=new tv,m=e.getContextAttributes();let p=null,_=null;const x=[],b=[],C=new rt;let T=null;const E=new je;E.layers.enable(1),E.viewport=new ce;const L=new je;L.layers.enable(2),L.viewport=new ce;const R=[E,L],y=new Y1;y.layers.enable(1),y.layers.enable(2);let S=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let W=x[D];return W===void 0&&(W=new io,x[D]=W),W.getTargetRaySpace()},this.getControllerGrip=function(D){let W=x[D];return W===void 0&&(W=new io,x[D]=W),W.getGripSpace()},this.getHand=function(D){let W=x[D];return W===void 0&&(W=new io,x[D]=W),W.getHandSpace()};function P(D){const W=b.indexOf(D.inputSource);if(W===-1)return;const Y=x[W];Y!==void 0&&(Y.update(D.inputSource,D.frame,l||a),Y.dispatchEvent({type:D.type,data:D.inputSource}))}function U(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",G);for(let D=0;D<x.length;D++){const W=b[D];W!==null&&(b[D]=null,x[D].disconnect(W))}S=null,I=null,v.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,_=null,At.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){o=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(D){l=D},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",U),s.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){const W={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,W),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new un(d.framebufferWidth,d.framebufferHeight,{format:An,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let W=null,Y=null,tt=null;m.depth&&(tt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,W=m.stencil?gs:cs,Y=m.stencil?ms:Li);const yt={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(yt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new un(f.textureWidth,f.textureHeight,{format:An,type:Kn,depthTexture:new Su(f.textureWidth,f.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),At.setContext(s),At.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(D){for(let W=0;W<D.removed.length;W++){const Y=D.removed[W],tt=b.indexOf(Y);tt>=0&&(b[tt]=null,x[tt].disconnect(Y))}for(let W=0;W<D.added.length;W++){const Y=D.added[W];let tt=b.indexOf(Y);if(tt===-1){for(let ht=0;ht<x.length;ht++)if(ht>=b.length){b.push(Y),tt=ht;break}else if(b[ht]===null){b[ht]=Y,tt=ht;break}if(tt===-1)break}const yt=x[tt];yt&&yt.connect(Y)}}const B=new A,j=new A;function N(D,W,Y){B.setFromMatrixPosition(W.matrixWorld),j.setFromMatrixPosition(Y.matrixWorld);const tt=B.distanceTo(j),yt=W.projectionMatrix.elements,ht=Y.projectionMatrix.elements,Ft=yt[14]/(yt[10]-1),$t=yt[14]/(yt[10]+1),Gt=(yt[9]+1)/yt[5],O=(yt[9]-1)/yt[5],Ve=(yt[8]-1)/yt[0],qt=(ht[8]+1)/ht[0],Qt=Ft*Ve,Dt=Ft*qt,ue=tt/(-Ve+qt),Bt=ue*-Ve;if(W.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(Bt),D.translateZ(ue),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),yt[10]===-1)D.projectionMatrix.copy(W.projectionMatrix),D.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const k=Ft+ue,M=$t+ue,V=Qt-Bt,Q=Dt+(tt-Bt),it=Gt*$t/M*k,Z=O*$t/M*k;D.projectionMatrix.makePerspective(V,Q,it,Z,k,M),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function J(D,W){W===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(W.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let W=D.near,Y=D.far;v.texture!==null&&(v.depthNear>0&&(W=v.depthNear),v.depthFar>0&&(Y=v.depthFar)),y.near=L.near=E.near=W,y.far=L.far=E.far=Y,(S!==y.near||I!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),S=y.near,I=y.far);const tt=D.parent,yt=y.cameras;J(y,tt);for(let ht=0;ht<yt.length;ht++)J(yt[ht],tt);yt.length===2?N(y,E,L):y.projectionMatrix.copy(E.projectionMatrix),nt(D,y,tt)};function nt(D,W,Y){Y===null?D.matrix.copy(W.matrixWorld):(D.matrix.copy(Y.matrixWorld),D.matrix.invert(),D.matrix.multiply(W.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(W.projectionMatrix),D.projectionMatrixInverse.copy(W.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=vs*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(D){c=D,f!==null&&(f.fixedFoveation=D),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=D)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let st=null;function Pt(D,W){if(h=W.getViewerPose(l||a),g=W,h!==null){const Y=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let tt=!1;Y.length!==y.cameras.length&&(y.cameras.length=0,tt=!0);for(let ht=0;ht<Y.length;ht++){const Ft=Y[ht];let $t=null;if(d!==null)$t=d.getViewport(Ft);else{const O=u.getViewSubImage(f,Ft);$t=O.viewport,ht===0&&(t.setRenderTargetTextures(_,O.colorTexture,f.ignoreDepthValues?void 0:O.depthStencilTexture),t.setRenderTarget(_))}let Gt=R[ht];Gt===void 0&&(Gt=new je,Gt.layers.enable(ht),Gt.viewport=new ce,R[ht]=Gt),Gt.matrix.fromArray(Ft.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Ft.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set($t.x,$t.y,$t.width,$t.height),ht===0&&(y.matrix.copy(Gt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),tt===!0&&y.cameras.push(Gt)}const yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")){const ht=u.getDepthInformation(Y[0]);ht&&ht.isValid&&ht.texture&&v.init(t,ht,s.renderState)}}for(let Y=0;Y<x.length;Y++){const tt=b[Y],yt=x[Y];tt!==null&&yt!==void 0&&yt.update(tt,W,l||a)}st&&st(D,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),g=null}const At=new bu;At.setAnimationLoop(Pt),this.setAnimationLoop=function(D){st=D},this.dispose=function(){}}}const xi=new yn,nv=new Zt;function iv(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,_u(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,x,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,_,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=t.get(p),x=_.envMap,b=_.envMapRotation;x&&(m.envMap.value=x,xi.copy(b),xi.x*=-1,xi.y*=-1,xi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),m.envMapRotation.value.setFromMatrix4(nv.makeRotationFromEuler(xi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sv(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,x){const b=x.program;n.uniformBlockBinding(_,b)}function l(_,x){let b=s[_.id];b===void 0&&(g(_),b=h(_),s[_.id]=b,_.addEventListener("dispose",m));const C=x.program;n.updateUBOMapping(_,C);const T=t.render.frame;r[_.id]!==T&&(f(_),r[_.id]=T)}function h(_){const x=u();_.__bindingPointIndex=x;const b=i.createBuffer(),C=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,C,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,b),b}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const x=s[_.id],b=_.uniforms,C=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let T=0,E=b.length;T<E;T++){const L=Array.isArray(b[T])?b[T]:[b[T]];for(let R=0,y=L.length;R<y;R++){const S=L[R];if(d(S,T,R,C)===!0){const I=S.__offset,P=Array.isArray(S.value)?S.value:[S.value];let U=0;for(let G=0;G<P.length;G++){const B=P[G],j=v(B);typeof B=="number"||typeof B=="boolean"?(S.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,I+U,S.__data)):B.isMatrix3?(S.__data[0]=B.elements[0],S.__data[1]=B.elements[1],S.__data[2]=B.elements[2],S.__data[3]=0,S.__data[4]=B.elements[3],S.__data[5]=B.elements[4],S.__data[6]=B.elements[5],S.__data[7]=0,S.__data[8]=B.elements[6],S.__data[9]=B.elements[7],S.__data[10]=B.elements[8],S.__data[11]=0):(B.toArray(S.__data,U),U+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,x,b,C){const T=_.value,E=x+"_"+b;if(C[E]===void 0)return typeof T=="number"||typeof T=="boolean"?C[E]=T:C[E]=T.clone(),!0;{const L=C[E];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return C[E]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function g(_){const x=_.uniforms;let b=0;const C=16;for(let E=0,L=x.length;E<L;E++){const R=Array.isArray(x[E])?x[E]:[x[E]];for(let y=0,S=R.length;y<S;y++){const I=R[y],P=Array.isArray(I.value)?I.value:[I.value];for(let U=0,G=P.length;U<G;U++){const B=P[U],j=v(B),N=b%C,J=N%j.boundary,nt=N+J;b+=J,nt!==0&&C-nt<j.storage&&(b+=C-nt),I.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=b,b+=j.storage}}}const T=b%C;return T>0&&(b+=C-T),_.__size=b,_.__cache={},this}function v(_){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function m(_){const x=_.target;x.removeEventListener("dispose",m);const b=a.indexOf(x.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class rv{constructor(t={}){const{canvas:e=jf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const d=new Uint32Array(4),g=new Int32Array(4);let v=null,m=null;const p=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Be,this.toneMapping=Xn,this.toneMappingExposure=1;const x=this;let b=!1,C=0,T=0,E=null,L=-1,R=null;const y=new ce,S=new ce;let I=null;const P=new Tt(0);let U=0,G=e.width,B=e.height,j=1,N=null,J=null;const nt=new ce(0,0,G,B),st=new ce(0,0,G,B);let Pt=!1;const At=new Fc;let D=!1,W=!1;const Y=new Zt,tt=new Zt,yt=new A,ht=new ce,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $t=!1;function Gt(){return E===null?j:1}let O=n;function Ve(w,z){return e.getContext(w,z)}try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ac}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),O===null){const z="webgl2";if(O=Ve(z,w),O===null)throw Ve(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let qt,Qt,Dt,ue,Bt,k,M,V,Q,it,Z,Et,ut,gt,te,at,vt,Ut,Nt,_t,Kt,zt,le,F;function pt(){qt=new hg(O),qt.init(),zt=new K1(O,qt),Qt=new sg(O,qt,t,zt),Dt=new X1(O),Qt.reverseDepthBuffer&&Dt.buffers.depth.setReversed(!0),ue=new fg(O),Bt=new k1,k=new q1(O,qt,Dt,Bt,Qt,zt,ue),M=new ag(x),V=new lg(x),Q=new yp(O),le=new ng(O,Q),it=new ug(O,Q,ue,le),Z=new mg(O,it,Q,ue),Nt=new pg(O,Qt,k),at=new rg(Bt),Et=new R1(x,M,V,qt,Qt,le,at),ut=new iv(x,Bt),gt=new I1,te=new F1(qt),Ut=new eg(x,M,V,Dt,Z,f,c),vt=new W1(x,Z,Qt),F=new sv(O,ue,Qt,Dt),_t=new ig(O,qt,ue),Kt=new dg(O,qt,ue),ue.programs=Et.programs,x.capabilities=Qt,x.extensions=qt,x.properties=Bt,x.renderLists=gt,x.shadowMap=vt,x.state=Dt,x.info=ue}pt();const q=new ev(x,O);this.xr=q,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const w=qt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=qt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(w){w!==void 0&&(j=w,this.setSize(G,B,!1))},this.getSize=function(w){return w.set(G,B)},this.setSize=function(w,z,$=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=w,B=z,e.width=Math.floor(w*j),e.height=Math.floor(z*j),$===!0&&(e.style.width=w+"px",e.style.height=z+"px"),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(G*j,B*j).floor()},this.setDrawingBufferSize=function(w,z,$){G=w,B=z,j=$,e.width=Math.floor(w*$),e.height=Math.floor(z*$),this.setViewport(0,0,w,z)},this.getCurrentViewport=function(w){return w.copy(y)},this.getViewport=function(w){return w.copy(nt)},this.setViewport=function(w,z,$,X){w.isVector4?nt.set(w.x,w.y,w.z,w.w):nt.set(w,z,$,X),Dt.viewport(y.copy(nt).multiplyScalar(j).round())},this.getScissor=function(w){return w.copy(st)},this.setScissor=function(w,z,$,X){w.isVector4?st.set(w.x,w.y,w.z,w.w):st.set(w,z,$,X),Dt.scissor(S.copy(st).multiplyScalar(j).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(w){Dt.setScissorTest(Pt=w)},this.setOpaqueSort=function(w){N=w},this.setTransparentSort=function(w){J=w},this.getClearColor=function(w){return w.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor.apply(Ut,arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha.apply(Ut,arguments)},this.clear=function(w=!0,z=!0,$=!0){let X=0;if(w){let H=!1;if(E!==null){const ot=E.texture.format;H=ot===Uc||ot===Dc||ot===Ic}if(H){const ot=E.texture.type,ft=ot===Kn||ot===Li||ot===Xs||ot===ms||ot===Rc||ot===kc,bt=Ut.getClearColor(),Mt=Ut.getClearAlpha(),kt=bt.r,It=bt.g,wt=bt.b;ft?(d[0]=kt,d[1]=It,d[2]=wt,d[3]=Mt,O.clearBufferuiv(O.COLOR,0,d)):(g[0]=kt,g[1]=It,g[2]=wt,g[3]=Mt,O.clearBufferiv(O.COLOR,0,g))}else X|=O.COLOR_BUFFER_BIT}z&&(X|=O.DEPTH_BUFFER_BIT,O.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),$&&(X|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),gt.dispose(),te.dispose(),Bt.dispose(),M.dispose(),V.dispose(),Z.dispose(),le.dispose(),F.dispose(),Et.dispose(),q.dispose(),q.removeEventListener("sessionstart",il),q.removeEventListener("sessionend",sl),fi.stop()};function et(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const w=ue.autoReset,z=vt.enabled,$=vt.autoUpdate,X=vt.needsUpdate,H=vt.type;pt(),ue.autoReset=w,vt.enabled=z,vt.autoUpdate=$,vt.needsUpdate=X,vt.type=H}function mt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Yt(w){const z=w.target;z.removeEventListener("dispose",Yt),be(z)}function be(w){Ze(w),Bt.remove(w)}function Ze(w){const z=Bt.get(w).programs;z!==void 0&&(z.forEach(function($){Et.releaseProgram($)}),w.isShaderMaterial&&Et.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,$,X,H,ot){z===null&&(z=Ft);const ft=H.isMesh&&H.matrixWorld.determinant()<0,bt=Fd(w,z,$,X,H);Dt.setMaterial(X,ft);let Mt=$.index,kt=1;if(X.wireframe===!0){if(Mt=it.getWireframeAttribute($),Mt===void 0)return;kt=2}const It=$.drawRange,wt=$.attributes.position;let ae=It.start*kt,de=(It.start+It.count)*kt;ot!==null&&(ae=Math.max(ae,ot.start*kt),de=Math.min(de,(ot.start+ot.count)*kt)),Mt!==null?(ae=Math.max(ae,0),de=Math.min(de,Mt.count)):wt!=null&&(ae=Math.max(ae,0),de=Math.min(de,wt.count));const _e=de-ae;if(_e<0||_e===1/0)return;le.setup(H,X,bt,$,Mt);let an,ne=_t;if(Mt!==null&&(an=Q.get(Mt),ne=Kt,ne.setIndex(an)),H.isMesh)X.wireframe===!0?(Dt.setLineWidth(X.wireframeLinewidth*Gt()),ne.setMode(O.LINES)):ne.setMode(O.TRIANGLES);else if(H.isLine){let Ct=X.linewidth;Ct===void 0&&(Ct=1),Dt.setLineWidth(Ct*Gt()),H.isLineSegments?ne.setMode(O.LINES):H.isLineLoop?ne.setMode(O.LINE_LOOP):ne.setMode(O.LINE_STRIP)}else H.isPoints?ne.setMode(O.POINTS):H.isSprite&&ne.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ne.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(qt.get("WEBGL_multi_draw"))ne.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ct=H._multiDrawStarts,ke=H._multiDrawCounts,ie=H._multiDrawCount,Sn=Mt?Q.get(Mt).bytesPerElement:1,Fi=Bt.get(X).currentProgram.getUniforms();for(let on=0;on<ie;on++)Fi.setValue(O,"_gl_DrawID",on),ne.render(Ct[on]/Sn,ke[on])}else if(H.isInstancedMesh)ne.renderInstances(ae,_e,H.count);else if($.isInstancedBufferGeometry){const Ct=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,ke=Math.min($.instanceCount,Ct);ne.renderInstances(ae,_e,ke)}else ne.render(ae,_e)};function ee(w,z,$){w.transparent===!0&&w.side===Te&&w.forceSinglePass===!1?(w.side=Ke,w.needsUpdate=!0,nr(w,z,$),w.side=qn,w.needsUpdate=!0,nr(w,z,$),w.side=Te):nr(w,z,$)}this.compile=function(w,z,$=null){$===null&&($=w),m=te.get($),m.init(z),_.push(m),$.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),w!==$&&w.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();const X=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const ot=H.material;if(ot)if(Array.isArray(ot))for(let ft=0;ft<ot.length;ft++){const bt=ot[ft];ee(bt,$,H),X.add(bt)}else ee(ot,$,H),X.add(ot)}),_.pop(),m=null,X},this.compileAsync=function(w,z,$=null){const X=this.compile(w,z,$);return new Promise(H=>{function ot(){if(X.forEach(function(ft){Bt.get(ft).currentProgram.isReady()&&X.delete(ft)}),X.size===0){H(w);return}setTimeout(ot,10)}qt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Qe=null;function Dn(w){Qe&&Qe(w)}function il(){fi.stop()}function sl(){fi.start()}const fi=new bu;fi.setAnimationLoop(Dn),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(w){Qe=w,q.setAnimationLoop(w),w===null?fi.stop():fi.start()},q.addEventListener("sessionstart",il),q.addEventListener("sessionend",sl),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(z),z=q.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,z,E),m=te.get(w,_.length),m.init(z),_.push(m),tt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),At.setFromProjectionMatrix(tt),W=this.localClippingEnabled,D=at.init(this.clippingPlanes,W),v=gt.get(w,p.length),v.init(),p.push(v),q.enabled===!0&&q.isPresenting===!0){const ot=x.xr.getDepthSensingMesh();ot!==null&&Ea(ot,z,-1/0,x.sortObjects)}Ea(w,z,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(N,J),$t=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,$t&&Ut.addToRenderList(v,w),this.info.render.frame++,D===!0&&at.beginShadows();const $=m.state.shadowsArray;vt.render($,w,z),D===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=v.opaque,H=v.transmissive;if(m.setupLights(),z.isArrayCamera){const ot=z.cameras;if(H.length>0)for(let ft=0,bt=ot.length;ft<bt;ft++){const Mt=ot[ft];al(X,H,w,Mt)}$t&&Ut.render(w);for(let ft=0,bt=ot.length;ft<bt;ft++){const Mt=ot[ft];rl(v,w,Mt,Mt.viewport)}}else H.length>0&&al(X,H,w,z),$t&&Ut.render(w),rl(v,w,z);E!==null&&(k.updateMultisampleRenderTarget(E),k.updateRenderTargetMipmap(E)),w.isScene===!0&&w.onAfterRender(x,w,z),le.resetDefaultState(),L=-1,R=null,_.pop(),_.length>0?(m=_[_.length-1],D===!0&&at.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function Ea(w,z,$,X){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)$=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||At.intersectsSprite(w)){X&&ht.setFromMatrixPosition(w.matrixWorld).applyMatrix4(tt);const ft=Z.update(w),bt=w.material;bt.visible&&v.push(w,ft,bt,$,ht.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||At.intersectsObject(w))){const ft=Z.update(w),bt=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ht.copy(w.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),ht.copy(ft.boundingSphere.center)),ht.applyMatrix4(w.matrixWorld).applyMatrix4(tt)),Array.isArray(bt)){const Mt=ft.groups;for(let kt=0,It=Mt.length;kt<It;kt++){const wt=Mt[kt],ae=bt[wt.materialIndex];ae&&ae.visible&&v.push(w,ft,ae,$,ht.z,wt)}}else bt.visible&&v.push(w,ft,bt,$,ht.z,null)}}const ot=w.children;for(let ft=0,bt=ot.length;ft<bt;ft++)Ea(ot[ft],z,$,X)}function rl(w,z,$,X){const H=w.opaque,ot=w.transmissive,ft=w.transparent;m.setupLightsView($),D===!0&&at.setGlobalState(x.clippingPlanes,$),X&&Dt.viewport(y.copy(X)),H.length>0&&er(H,z,$),ot.length>0&&er(ot,z,$),ft.length>0&&er(ft,z,$),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function al(w,z,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new un(1,1,{generateMipmaps:!0,type:qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float")?Ln:Kn,minFilter:Ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const ot=m.state.transmissionRenderTarget[X.id],ft=X.viewport||y;ot.setSize(ft.z,ft.w);const bt=x.getRenderTarget();x.setRenderTarget(ot),x.getClearColor(P),U=x.getClearAlpha(),U<1&&x.setClearColor(16777215,.5),x.clear(),$t&&Ut.render($);const Mt=x.toneMapping;x.toneMapping=Xn;const kt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),D===!0&&at.setGlobalState(x.clippingPlanes,X),er(w,$,X),k.updateMultisampleRenderTarget(ot),k.updateRenderTargetMipmap(ot),qt.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let wt=0,ae=z.length;wt<ae;wt++){const de=z[wt],_e=de.object,an=de.geometry,ne=de.material,Ct=de.group;if(ne.side===Te&&_e.layers.test(X.layers)){const ke=ne.side;ne.side=Ke,ne.needsUpdate=!0,ol(_e,$,X,an,ne,Ct),ne.side=ke,ne.needsUpdate=!0,It=!0}}It===!0&&(k.updateMultisampleRenderTarget(ot),k.updateRenderTargetMipmap(ot))}x.setRenderTarget(bt),x.setClearColor(P,U),kt!==void 0&&(X.viewport=kt),x.toneMapping=Mt}function er(w,z,$){const X=z.isScene===!0?z.overrideMaterial:null;for(let H=0,ot=w.length;H<ot;H++){const ft=w[H],bt=ft.object,Mt=ft.geometry,kt=X===null?ft.material:X,It=ft.group;bt.layers.test($.layers)&&ol(bt,z,$,Mt,kt,It)}}function ol(w,z,$,X,H,ot){w.onBeforeRender(x,z,$,X,H,ot),w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(x,z,$,X,w,ot),H.transparent===!0&&H.side===Te&&H.forceSinglePass===!1?(H.side=Ke,H.needsUpdate=!0,x.renderBufferDirect($,z,X,H,w,ot),H.side=qn,H.needsUpdate=!0,x.renderBufferDirect($,z,X,H,w,ot),H.side=Te):x.renderBufferDirect($,z,X,H,w,ot),w.onAfterRender(x,z,$,X,H,ot)}function nr(w,z,$){z.isScene!==!0&&(z=Ft);const X=Bt.get(w),H=m.state.lights,ot=m.state.shadowsArray,ft=H.state.version,bt=Et.getParameters(w,H.state,ot,z,$),Mt=Et.getProgramCacheKey(bt);let kt=X.programs;X.environment=w.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(w.isMeshStandardMaterial?V:M).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,kt===void 0&&(w.addEventListener("dispose",Yt),kt=new Map,X.programs=kt);let It=kt.get(Mt);if(It!==void 0){if(X.currentProgram===It&&X.lightsStateVersion===ft)return ll(w,bt),It}else bt.uniforms=Et.getUniforms(w),w.onBeforeCompile(bt,x),It=Et.acquireProgram(bt,Mt),kt.set(Mt,It),X.uniforms=bt.uniforms;const wt=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(wt.clippingPlanes=at.uniform),ll(w,bt),X.needsLights=Gd(w),X.lightsStateVersion=ft,X.needsLights&&(wt.ambientLightColor.value=H.state.ambient,wt.lightProbe.value=H.state.probe,wt.directionalLights.value=H.state.directional,wt.directionalLightShadows.value=H.state.directionalShadow,wt.spotLights.value=H.state.spot,wt.spotLightShadows.value=H.state.spotShadow,wt.rectAreaLights.value=H.state.rectArea,wt.ltc_1.value=H.state.rectAreaLTC1,wt.ltc_2.value=H.state.rectAreaLTC2,wt.pointLights.value=H.state.point,wt.pointLightShadows.value=H.state.pointShadow,wt.hemisphereLights.value=H.state.hemi,wt.directionalShadowMap.value=H.state.directionalShadowMap,wt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,wt.spotShadowMap.value=H.state.spotShadowMap,wt.spotLightMatrix.value=H.state.spotLightMatrix,wt.spotLightMap.value=H.state.spotLightMap,wt.pointShadowMap.value=H.state.pointShadowMap,wt.pointShadowMatrix.value=H.state.pointShadowMatrix),X.currentProgram=It,X.uniformsList=null,It}function cl(w){if(w.uniformsList===null){const z=w.currentProgram.getUniforms();w.uniformsList=Hr.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function ll(w,z){const $=Bt.get(w);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function Fd(w,z,$,X,H){z.isScene!==!0&&(z=Ft),k.resetTextureUnits();const ot=z.fog,ft=X.isMeshStandardMaterial?z.environment:null,bt=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Jn,Mt=(X.isMeshStandardMaterial?V:M).get(X.envMap||ft),kt=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,It=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),wt=!!$.morphAttributes.position,ae=!!$.morphAttributes.normal,de=!!$.morphAttributes.color;let _e=Xn;X.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(_e=x.toneMapping);const an=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ne=an!==void 0?an.length:0,Ct=Bt.get(X),ke=m.state.lights;if(D===!0&&(W===!0||w!==R)){const pn=w===R&&X.id===L;at.setState(X,w,pn)}let ie=!1;X.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==ke.state.version||Ct.outputColorSpace!==bt||H.isBatchedMesh&&Ct.batching===!1||!H.isBatchedMesh&&Ct.batching===!0||H.isBatchedMesh&&Ct.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ct.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ct.instancing===!1||!H.isInstancedMesh&&Ct.instancing===!0||H.isSkinnedMesh&&Ct.skinning===!1||!H.isSkinnedMesh&&Ct.skinning===!0||H.isInstancedMesh&&Ct.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ct.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ct.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ct.instancingMorph===!1&&H.morphTexture!==null||Ct.envMap!==Mt||X.fog===!0&&Ct.fog!==ot||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==at.numPlanes||Ct.numIntersection!==at.numIntersection)||Ct.vertexAlphas!==kt||Ct.vertexTangents!==It||Ct.morphTargets!==wt||Ct.morphNormals!==ae||Ct.morphColors!==de||Ct.toneMapping!==_e||Ct.morphTargetsCount!==ne)&&(ie=!0):(ie=!0,Ct.__version=X.version);let Sn=Ct.currentProgram;ie===!0&&(Sn=nr(X,z,H));let Fi=!1,on=!1,wa=!1;const ye=Sn.getUniforms(),Zn=Ct.uniforms;if(Dt.useProgram(Sn.program)&&(Fi=!0,on=!0,wa=!0),X.id!==L&&(L=X.id,on=!0),Fi||R!==w){Qt.reverseDepthBuffer?(Y.copy(w.projectionMatrix),Kf(Y),Yf(Y),ye.setValue(O,"projectionMatrix",Y)):ye.setValue(O,"projectionMatrix",w.projectionMatrix),ye.setValue(O,"viewMatrix",w.matrixWorldInverse);const pn=ye.map.cameraPosition;pn!==void 0&&pn.setValue(O,yt.setFromMatrixPosition(w.matrixWorld)),Qt.logarithmicDepthBuffer&&ye.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ye.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),R!==w&&(R=w,on=!0,wa=!0)}if(H.isSkinnedMesh){ye.setOptional(O,H,"bindMatrix"),ye.setOptional(O,H,"bindMatrixInverse");const pn=H.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),ye.setValue(O,"boneTexture",pn.boneTexture,k))}H.isBatchedMesh&&(ye.setOptional(O,H,"batchingTexture"),ye.setValue(O,"batchingTexture",H._matricesTexture,k),ye.setOptional(O,H,"batchingIdTexture"),ye.setValue(O,"batchingIdTexture",H._indirectTexture,k),ye.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&ye.setValue(O,"batchingColorTexture",H._colorsTexture,k));const Ca=$.morphAttributes;if((Ca.position!==void 0||Ca.normal!==void 0||Ca.color!==void 0)&&Nt.update(H,$,Sn),(on||Ct.receiveShadow!==H.receiveShadow)&&(Ct.receiveShadow=H.receiveShadow,ye.setValue(O,"receiveShadow",H.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Zn.envMap.value=Mt,Zn.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(Zn.envMapIntensity.value=z.environmentIntensity),on&&(ye.setValue(O,"toneMappingExposure",x.toneMappingExposure),Ct.needsLights&&zd(Zn,wa),ot&&X.fog===!0&&ut.refreshFogUniforms(Zn,ot),ut.refreshMaterialUniforms(Zn,X,j,B,m.state.transmissionRenderTarget[w.id]),Hr.upload(O,cl(Ct),Zn,k)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Hr.upload(O,cl(Ct),Zn,k),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ye.setValue(O,"center",H.center),ye.setValue(O,"modelViewMatrix",H.modelViewMatrix),ye.setValue(O,"normalMatrix",H.normalMatrix),ye.setValue(O,"modelMatrix",H.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const pn=X.uniformsGroups;for(let Aa=0,Hd=pn.length;Aa<Hd;Aa++){const hl=pn[Aa];F.update(hl,Sn),F.bind(hl,Sn)}}return Sn}function zd(w,z){w.ambientLightColor.needsUpdate=z,w.lightProbe.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function Gd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(w,z,$){Bt.get(w.texture).__webglTexture=z,Bt.get(w.depthTexture).__webglTexture=$;const X=Bt.get(w);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=$===void 0,X.__autoAllocateDepthBuffer||qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,z){const $=Bt.get(w);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(w,z=0,$=0){E=w,C=z,T=$;let X=!0,H=null,ot=!1,ft=!1;if(w){const Mt=Bt.get(w);if(Mt.__useDefaultFramebuffer!==void 0)Dt.bindFramebuffer(O.FRAMEBUFFER,null),X=!1;else if(Mt.__webglFramebuffer===void 0)k.setupRenderTarget(w);else if(Mt.__hasExternalTextures)k.rebindTextures(w,Bt.get(w.texture).__webglTexture,Bt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const wt=w.depthTexture;if(Mt.__boundDepthTexture!==wt){if(wt!==null&&Bt.has(wt)&&(w.width!==wt.image.width||w.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(w)}}const kt=w.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(ft=!0);const It=Bt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(It[z])?H=It[z][$]:H=It[z],ot=!0):w.samples>0&&k.useMultisampledRTT(w)===!1?H=Bt.get(w).__webglMultisampledFramebuffer:Array.isArray(It)?H=It[$]:H=It,y.copy(w.viewport),S.copy(w.scissor),I=w.scissorTest}else y.copy(nt).multiplyScalar(j).floor(),S.copy(st).multiplyScalar(j).floor(),I=Pt;if(Dt.bindFramebuffer(O.FRAMEBUFFER,H)&&X&&Dt.drawBuffers(w,H),Dt.viewport(y),Dt.scissor(S),Dt.setScissorTest(I),ot){const Mt=Bt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+z,Mt.__webglTexture,$)}else if(ft){const Mt=Bt.get(w.texture),kt=z||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Mt.__webglTexture,$||0,kt)}L=-1},this.readRenderTargetPixels=function(w,z,$,X,H,ot,ft){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ft!==void 0&&(bt=bt[ft]),bt){Dt.bindFramebuffer(O.FRAMEBUFFER,bt);try{const Mt=w.texture,kt=Mt.format,It=Mt.type;if(!Qt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qt.textureTypeReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-X&&$>=0&&$<=w.height-H&&O.readPixels(z,$,X,H,zt.convert(kt),zt.convert(It),ot)}finally{const Mt=E!==null?Bt.get(E).__webglFramebuffer:null;Dt.bindFramebuffer(O.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(w,z,$,X,H,ot,ft){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ft!==void 0&&(bt=bt[ft]),bt){const Mt=w.texture,kt=Mt.format,It=Mt.type;if(!Qt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qt.textureTypeReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=w.width-X&&$>=0&&$<=w.height-H){Dt.bindFramebuffer(O.FRAMEBUFFER,bt);const wt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,wt),O.bufferData(O.PIXEL_PACK_BUFFER,ot.byteLength,O.STREAM_READ),O.readPixels(z,$,X,H,zt.convert(kt),zt.convert(It),0);const ae=E!==null?Bt.get(E).__webglFramebuffer:null;Dt.bindFramebuffer(O.FRAMEBUFFER,ae);const de=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await qf(O,de,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,wt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ot),O.deleteBuffer(wt),O.deleteSync(de),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,z=null,$=0){w.isTexture!==!0&&(Gr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,w=arguments[1]);const X=Math.pow(2,-$),H=Math.floor(w.image.width*X),ot=Math.floor(w.image.height*X),ft=z!==null?z.x:0,bt=z!==null?z.y:0;k.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,$,0,0,ft,bt,H,ot),Dt.unbindTexture()},this.copyTextureToTexture=function(w,z,$=null,X=null,H=0){w.isTexture!==!0&&(Gr("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,w=arguments[1],z=arguments[2],H=arguments[3]||0,$=null);let ot,ft,bt,Mt,kt,It;$!==null?(ot=$.max.x-$.min.x,ft=$.max.y-$.min.y,bt=$.min.x,Mt=$.min.y):(ot=w.image.width,ft=w.image.height,bt=0,Mt=0),X!==null?(kt=X.x,It=X.y):(kt=0,It=0);const wt=zt.convert(z.format),ae=zt.convert(z.type);k.setTexture2D(z,0),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,z.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,z.unpackAlignment);const de=O.getParameter(O.UNPACK_ROW_LENGTH),_e=O.getParameter(O.UNPACK_IMAGE_HEIGHT),an=O.getParameter(O.UNPACK_SKIP_PIXELS),ne=O.getParameter(O.UNPACK_SKIP_ROWS),Ct=O.getParameter(O.UNPACK_SKIP_IMAGES),ke=w.isCompressedTexture?w.mipmaps[H]:w.image;O.pixelStorei(O.UNPACK_ROW_LENGTH,ke.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ke.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,bt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Mt),w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,H,kt,It,ot,ft,wt,ae,ke.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,H,kt,It,ke.width,ke.height,wt,ke.data):O.texSubImage2D(O.TEXTURE_2D,H,kt,It,ot,ft,wt,ae,ke),O.pixelStorei(O.UNPACK_ROW_LENGTH,de),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,_e),O.pixelStorei(O.UNPACK_SKIP_PIXELS,an),O.pixelStorei(O.UNPACK_SKIP_ROWS,ne),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ct),H===0&&z.generateMipmaps&&O.generateMipmap(O.TEXTURE_2D),Dt.unbindTexture()},this.copyTextureToTexture3D=function(w,z,$=null,X=null,H=0){w.isTexture!==!0&&(Gr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,X=arguments[1]||null,w=arguments[2],z=arguments[3],H=arguments[4]||0);let ot,ft,bt,Mt,kt,It,wt,ae,de;const _e=w.isCompressedTexture?w.mipmaps[H]:w.image;$!==null?(ot=$.max.x-$.min.x,ft=$.max.y-$.min.y,bt=$.max.z-$.min.z,Mt=$.min.x,kt=$.min.y,It=$.min.z):(ot=_e.width,ft=_e.height,bt=_e.depth,Mt=0,kt=0,It=0),X!==null?(wt=X.x,ae=X.y,de=X.z):(wt=0,ae=0,de=0);const an=zt.convert(z.format),ne=zt.convert(z.type);let Ct;if(z.isData3DTexture)k.setTexture3D(z,0),Ct=O.TEXTURE_3D;else if(z.isDataArrayTexture||z.isCompressedArrayTexture)k.setTexture2DArray(z,0),Ct=O.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,z.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,z.unpackAlignment);const ke=O.getParameter(O.UNPACK_ROW_LENGTH),ie=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Sn=O.getParameter(O.UNPACK_SKIP_PIXELS),Fi=O.getParameter(O.UNPACK_SKIP_ROWS),on=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,_e.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,_e.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Mt),O.pixelStorei(O.UNPACK_SKIP_ROWS,kt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,It),w.isDataTexture||w.isData3DTexture?O.texSubImage3D(Ct,H,wt,ae,de,ot,ft,bt,an,ne,_e.data):z.isCompressedArrayTexture?O.compressedTexSubImage3D(Ct,H,wt,ae,de,ot,ft,bt,an,_e.data):O.texSubImage3D(Ct,H,wt,ae,de,ot,ft,bt,an,ne,_e),O.pixelStorei(O.UNPACK_ROW_LENGTH,ke),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ie),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Sn),O.pixelStorei(O.UNPACK_SKIP_ROWS,Fi),O.pixelStorei(O.UNPACK_SKIP_IMAGES,on),H===0&&z.generateMipmaps&&O.generateMipmap(Ct),Dt.unbindTexture()},this.initRenderTarget=function(w){Bt.get(w).__webglFramebuffer===void 0&&k.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?k.setTextureCube(w,0):w.isData3DTexture?k.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?k.setTexture2DArray(w,0):k.setTexture2D(w,0),Dt.unbindTexture()},this.resetState=function(){C=0,T=0,E=null,Dt.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Nc?"display-p3":"srgb",e.unpackColorSpace=se.workingColorSpace===pa?"display-p3":"srgb"}}class Gc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Tt(t),this.density=e}clone(){return new Gc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class js extends ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class av{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=hc,this.updateRanges=[],this.version=0,this.uuid=jn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const We=new A;class sa{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Cn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Cn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Cn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Cn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array),r=oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new sa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ra extends hi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ts;const Rs=new A,es=new A,ns=new A,is=new rt,ks=new rt,Cu=new Zt,Tr=new A,Ls=new A,Er=new A,ih=new rt,so=new rt,sh=new rt;class fc extends ge{constructor(t=new ra){if(super(),this.isSprite=!0,this.type="Sprite",ts===void 0){ts=new me;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new av(e,5);ts.setIndex([0,1,2,0,2,3]),ts.setAttribute("position",new sa(n,3,0,!1)),ts.setAttribute("uv",new sa(n,2,3,!1))}this.geometry=ts,this.material=t,this.center=new rt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),es.setFromMatrixScale(this.matrixWorld),Cu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ns.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&es.multiplyScalar(-ns.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;wr(Tr.set(-.5,-.5,0),ns,a,es,s,r),wr(Ls.set(.5,-.5,0),ns,a,es,s,r),wr(Er.set(.5,.5,0),ns,a,es,s,r),ih.set(0,0),so.set(1,0),sh.set(1,1);let o=t.ray.intersectTriangle(Tr,Ls,Er,!1,Rs);if(o===null&&(wr(Ls.set(-.5,.5,0),ns,a,es,s,r),so.set(0,1),o=t.ray.intersectTriangle(Tr,Er,Ls,!1,Rs),o===null))return;const c=t.ray.origin.distanceTo(Rs);c<t.near||c>t.far||e.push({distance:c,point:Rs.clone(),uv:_n.getInterpolation(Rs,Tr,Ls,Er,ih,so,sh,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function wr(i,t,e,n,s,r){is.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ks.x=r*is.x-s*is.y,ks.y=s*is.x+r*is.y):ks.copy(is),i.copy(t),i.x+=ks.x,i.y+=ks.y,i.applyMatrix4(Cu)}class ov extends ze{constructor(t=null,e=1,n=1,s,r,a,o,c,l=en,h=en,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class rh extends Ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ss=new Zt,ah=new Zt,Cr=[],oh=new li,cv=new Zt,Is=new Rt,Ds=new Ui;class pc extends Rt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new rh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cv)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),oh.copy(t.boundingBox).applyMatrix4(ss),this.boundingBox.union(oh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),Ds.copy(t.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(Ds)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Is.geometry=this.geometry,Is.material=this.material,Is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ds.copy(this.boundingSphere),Ds.applyMatrix4(n),t.ray.intersectsSphere(Ds)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ss),ah.multiplyMatrices(n,ss),Is.matrixWorld=ah,Is.raycast(t,Cr);for(let a=0,o=Cr.length;a<o;a++){const c=Cr[a];c.instanceId=r,c.object=this,e.push(c)}Cr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new rh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ov(new Float32Array(s*this.count),s,this.count,Lc,kn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class lv extends hi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const aa=new A,oa=new A,ch=new Zt,Us=new Bc,Ar=new Ui,ro=new A,lh=new A;class hv extends ge{constructor(t=new me,e=new lv){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)aa.fromBufferAttribute(e,s-1),oa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=aa.distanceTo(oa);t.setAttribute("lineDistance",new Wt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ar.copy(n.boundingSphere),Ar.applyMatrix4(s),Ar.radius+=r,t.ray.intersectsSphere(Ar)===!1)return;ch.copy(s).invert(),Us.copy(t.ray).applyMatrix4(ch);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=l){const p=h.getX(v),_=h.getX(v+1),x=Pr(this,t,Us,c,p,_);x&&e.push(x)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(d),p=Pr(this,t,Us,c,v,m);p&&e.push(p)}}else{const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=l){const p=Pr(this,t,Us,c,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=Pr(this,t,Us,c,g-1,d);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Pr(i,t,e,n,s,r){const a=i.geometry.attributes.position;if(aa.fromBufferAttribute(a,s),oa.fromBufferAttribute(a,r),e.distanceSqToSegment(aa,oa,ro,lh)>n)return;ro.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ro);if(!(c<t.near||c>t.far))return{distance:c,point:lh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}class uv extends hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const hh=new Zt,mc=new Bc,Rr=new Ui,kr=new A;class dv extends ge{constructor(t=new me,e=new uv){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(s),Rr.radius+=r,t.ray.intersectsSphere(Rr)===!1)return;hh.copy(s).invert(),mc.copy(t.ray).applyMatrix4(hh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=f,v=d;g<v;g++){const m=l.getX(g);kr.fromBufferAttribute(u,m),uh(kr,m,c,s,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,v=d;g<v;g++)kr.fromBufferAttribute(u,g),uh(kr,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function uh(i,t,e,n,s,r,a){const o=mc.distanceSqToPoint(i);if(o<e){const c=new A;mc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class ui extends ze{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class In{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new rt:new A);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new A,s=[],r=[],a=[],o=new A,c=new Zt;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new A)}r[0]=new A,a[0]=new A;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Re(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Re(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Hc extends In{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new rt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class fv extends Hc{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Vc(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Lr=new A,ao=new Vc,oo=new Vc,co=new Vc;class Wc extends In{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new A){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Lr.subVectors(s[0],s[1]).add(s[0]),l=Lr);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Lr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Lr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),ao.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,v,m),oo.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,v,m),co.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(ao.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),oo.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),co.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(ao.calc(c),oo.calc(c),co.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new A().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function dh(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function pv(i,t){const e=1-i;return e*e*t}function mv(i,t){return 2*(1-i)*i*t}function gv(i,t){return i*i*t}function Ws(i,t,e,n){return pv(i,t)+mv(i,e)+gv(i,n)}function vv(i,t){const e=1-i;return e*e*e*t}function _v(i,t){const e=1-i;return 3*e*e*i*t}function xv(i,t){return 3*(1-i)*i*i*t}function yv(i,t){return i*i*i*t}function $s(i,t,e,n,s){return vv(i,t)+_v(i,e)+xv(i,n)+yv(i,s)}class Au extends In{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set($s(t,s.x,r.x,a.x,o.x),$s(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class bv extends In{constructor(t=new A,e=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new A){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set($s(t,s.x,r.x,a.x,o.x),$s(t,s.y,r.y,a.y,o.y),$s(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Pu extends In{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sv extends In{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ru extends In{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ws(t,s.x,r.x,a.x),Ws(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ku extends In{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ws(t,s.x,r.x,a.x),Ws(t,s.y,r.y,a.y),Ws(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lu extends In{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(dh(o,c.x,l.x,h.x,u.x),dh(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new rt().fromArray(s))}return this}}var gc=Object.freeze({__proto__:null,ArcCurve:fv,CatmullRomCurve3:Wc,CubicBezierCurve:Au,CubicBezierCurve3:bv,EllipseCurve:Hc,LineCurve:Pu,LineCurve3:Sv,QuadraticBezierCurve:Ru,QuadraticBezierCurve3:ku,SplineCurve:Lu});class Mv extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new gc[s.type]().fromJSON(s))}return this}}class Tv extends Mv{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Pu(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Ru(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Au(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Lu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){const l=new Hc(t,e,n,s,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class _a extends me{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Re(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/e,u=new A,f=new rt,d=new A,g=new A,v=new A;let m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let _=0;_<=e;_++){const x=n+_*h*s,b=Math.sin(x),C=Math.cos(x);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*b,u.y=t[T].y,u.z=t[T].x*C,a.push(u.x,u.y,u.z),f.x=_/e,f.y=T/(t.length-1),o.push(f.x,f.y);const E=c[3*T+0]*b,L=c[3*T+1],R=c[3*T+0]*C;l.push(E,L,R)}}for(let _=0;_<e;_++)for(let x=0;x<t.length-1;x++){const b=x+_*t.length,C=b,T=b+t.length,E=b+t.length+1,L=b+1;r.push(C,T,L),r.push(E,L,T)}this.setIndex(r),this.setAttribute("position",new Wt(a,3)),this.setAttribute("uv",new Wt(o,2)),this.setAttribute("normal",new Wt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _a(t.points,t.segments,t.phiStart,t.phiLength)}}class xa extends _a{constructor(t=1,e=1,n=4,s=8){const r=new Tv;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new xa(t.radius,t.length,t.capSegments,t.radialSegments)}}class di extends me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new A,h=new rt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(o,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new di(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class nn extends me{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const v=[],m=n/2;let p=0;_(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(d,2));function _(){const b=new A,C=new A;let T=0;const E=(e-t)/n;for(let L=0;L<=r;L++){const R=[],y=L/r,S=y*(e-t)+t;for(let I=0;I<=s;I++){const P=I/s,U=P*c+o,G=Math.sin(U),B=Math.cos(U);C.x=S*G,C.y=-y*n+m,C.z=S*B,u.push(C.x,C.y,C.z),b.set(G,E,B).normalize(),f.push(b.x,b.y,b.z),d.push(P,1-y),R.push(g++)}v.push(R)}for(let L=0;L<s;L++)for(let R=0;R<r;R++){const y=v[R][L],S=v[R+1][L],I=v[R+1][L+1],P=v[R][L+1];t>0&&(h.push(y,S,P),T+=3),e>0&&(h.push(S,I,P),T+=3)}l.addGroup(p,T,0),p+=T}function x(b){const C=g,T=new rt,E=new A;let L=0;const R=b===!0?t:e,y=b===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;const S=g;for(let I=0;I<=s;I++){const U=I/s*c+o,G=Math.cos(U),B=Math.sin(U);E.x=R*B,E.y=m*y,E.z=R*G,u.push(E.x,E.y,E.z),f.push(0,y,0),T.x=G*.5+.5,T.y=B*.5*y+.5,d.push(T.x,T.y),g++}for(let I=0;I<s;I++){const P=C+I,U=S+I;b===!0?h.push(U,U+1,P):h.push(U+1,U,P),L+=3}l.addGroup(p,L,b===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class xn extends nn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new xn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ks extends me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const x=new A,b=new A,C=new A;for(let T=0;T<e.length;T+=3)d(e[T+0],x),d(e[T+1],b),d(e[T+2],C),c(x,b,C,_)}function c(_,x,b,C){const T=C+1,E=[];for(let L=0;L<=T;L++){E[L]=[];const R=_.clone().lerp(b,L/T),y=x.clone().lerp(b,L/T),S=T-L;for(let I=0;I<=S;I++)I===0&&L===T?E[L][I]=R:E[L][I]=R.clone().lerp(y,I/S)}for(let L=0;L<T;L++)for(let R=0;R<2*(T-L)-1;R++){const y=Math.floor(R/2);R%2===0?(f(E[L][y+1]),f(E[L+1][y]),f(E[L][y])):(f(E[L][y+1]),f(E[L+1][y+1]),f(E[L+1][y]))}}function l(_){const x=new A;for(let b=0;b<r.length;b+=3)x.x=r[b+0],x.y=r[b+1],x.z=r[b+2],x.normalize().multiplyScalar(_),r[b+0]=x.x,r[b+1]=x.y,r[b+2]=x.z}function h(){const _=new A;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];const b=m(_)/2/Math.PI+.5,C=p(_)/Math.PI+.5;a.push(b,1-C)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){const x=a[_+0],b=a[_+2],C=a[_+4],T=Math.max(x,b,C),E=Math.min(x,b,C);T>.9&&E<.1&&(x<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),C<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,x){const b=_*3;x.x=t[b+0],x.y=t[b+1],x.z=t[b+2]}function g(){const _=new A,x=new A,b=new A,C=new A,T=new rt,E=new rt,L=new rt;for(let R=0,y=0;R<r.length;R+=9,y+=6){_.set(r[R+0],r[R+1],r[R+2]),x.set(r[R+3],r[R+4],r[R+5]),b.set(r[R+6],r[R+7],r[R+8]),T.set(a[y+0],a[y+1]),E.set(a[y+2],a[y+3]),L.set(a[y+4],a[y+5]),C.copy(_).add(x).add(b).divideScalar(3);const S=m(C);v(T,y+0,_,S),v(E,y+2,x,S),v(L,y+4,b,S)}}function v(_,x,b,C){C<0&&_.x===1&&(a[x]=_.x-1),b.x===0&&b.z===0&&(a[x]=C/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ks(t.vertices,t.indices,t.radius,t.details)}}class fn extends Ks{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fn(t.radius,t.detail)}}class Ys extends Ks{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ys(t.radius,t.detail)}}class Ms extends Ks{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ms(t.radius,t.detail)}}class Js extends me{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let u=t;const f=(e-t)/s,d=new A,g=new rt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const p=r+m/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<s;v++){const m=v*(n+1);for(let p=0;p<n;p++){const _=p+m,x=_,b=_+n+1,C=_+n+2,T=_+1;o.push(x,b,T),o.push(b,C,T)}}this.setIndex(o),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Js(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ee extends me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new A,f=new A,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const _=[],x=p/n;let b=0;p===0&&a===0?b=.5/e:p===n&&c===Math.PI&&(b=-.5/e);for(let C=0;C<=e;C++){const T=C/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(T+b,1-x),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){const x=h[p][_+1],b=h[p][_],C=h[p+1][_],T=h[p+1][_+1];(p!==0||a>0)&&d.push(x,b,T),(p!==n-1||c<Math.PI)&&d.push(b,C,T)}this.setIndex(d),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(v,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class jt extends me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],c=[],l=[],h=new A,u=new A,f=new A;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const v=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const v=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,_=(s+1)*d+g;a.push(v,m,_),a.push(m,p,_)}this.setIndex(a),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jt(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ya extends me{constructor(t=new ku(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new A,c=new A,l=new rt;let h=new A;const u=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(d,2));function v(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),_(),p()}function m(x){h=t.getPointAt(x/e,h);const b=a.normals[x],C=a.binormals[x];for(let T=0;T<=s;T++){const E=T/s*Math.PI*2,L=Math.sin(E),R=-Math.cos(E);c.x=R*b.x+L*C.x,c.y=R*b.y+L*C.y,c.z=R*b.z+L*C.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let x=1;x<=e;x++)for(let b=1;b<=s;b++){const C=(s+1)*(x-1)+(b-1),T=(s+1)*x+(b-1),E=(s+1)*x+b,L=(s+1)*(x-1)+b;g.push(C,T,L),g.push(T,E,L)}}function _(){for(let x=0;x<=e;x++)for(let b=0;b<=s;b++)l.x=x/e,l.y=b/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ya(new gc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Iu extends hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lu,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ba extends ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Du extends ba{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const lo=new Zt,fh=new A,ph=new A;class $c{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fc,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;fh.setFromMatrixPosition(t.matrixWorld),e.position.copy(fh),ph.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ph),e.updateMatrixWorld(),lo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(lo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ev extends $c{constructor(){super(new je(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=vs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Uu extends ba{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ev}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const mh=new Zt,Ns=new A,ho=new A;class wv extends $c{constructor(){super(new je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ns.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ns),ho.copy(n.position),ho.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ho),n.updateMatrixWorld(),s.makeTranslation(-Ns.x,-Ns.y,-Ns.z),mh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mh)}}class ca extends ba{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wv}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Cv extends $c{constructor(){super(new ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class vc extends ba{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.shadow=new Cv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Av{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=gh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=gh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function gh(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ac}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ac);const vh=[277.18,293.66,329.63,415.3,440,554.37,587.33];class Pv{ctx=null;masterGain=null;noiseBuffer=null;ambientStarted=!1;gamelanTimer=null;volume=1;setVolume(t){this.volume=t,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(.55*t,this.ctx.currentTime,.05)}tone(t,e,n,s,r="sine",a=0){if(!this.ctx||!this.masterGain)return;const o=this.ctx.currentTime+a,c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type=r,c.frequency.setValueAtTime(t,o),c.frequency.exponentialRampToValueAtTime(Math.max(20,e),o+n),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(s,o+.012),l.gain.exponentialRampToValueAtTime(1e-4,o+n),c.connect(l),l.connect(this.masterGain),c.start(o),c.stop(o+n+.02)}hiss(t,e,n,s="bandpass",r=0){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const a=this.ctx.currentTime+r,o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer;const c=this.ctx.createBiquadFilter();c.type=s,c.frequency.value=t;const l=this.ctx.createGain();l.gain.setValueAtTime(n,a),l.gain.exponentialRampToValueAtTime(1e-4,a+e),o.connect(c),c.connect(l),l.connect(this.masterGain),o.start(a,Math.random()),o.stop(a+e)}playJump(){this.hiss(700,.14,.22)}playLand(t){this.tone(t?95:120,45,.16,t?.5:.28),this.hiss(420,.12,t?.5:.26,"lowpass")}playPickup(){this.tone(520,540,.09,.16,"triangle"),this.tone(780,800,.14,.16,"triangle",.07)}playSwap(){this.hiss(1900,.07,.12)}playThrow(){this.hiss(1100,.2,.3)}playDrink(){for(let t=0;t<3;t++)this.tone(190+t*12,330,.09,.22,"sine",.22+t*.19)}playApply(){this.hiss(2400,.16,.16,"bandpass",.15),this.hiss(1700,.18,.16,"bandpass",.42)}playHit(){this.tone(240,60,.2,.5,"square"),this.hiss(900,.14,.5)}playBang(){for(let t=0;t<9;t++)this.hiss(1600+Math.random()*900,.09,.75,"highpass",t*.075+Math.random()*.04),this.tone(150,50,.08,.4,"square",t*.075)}playIgnite(){this.hiss(3200,1.3,.3,"highpass")}playBlink(){this.tone(260,1500,.17,.24,"sawtooth"),this.hiss(2600,.22,.25)}playRewind(){for(let t=0;t<6;t++)this.tone(900-t*110,1300-t*110,.08,.17,"triangle",t*.06)}playShield(){this.tone(130,330,.5,.3,"triangle"),this.tone(196,495,.5,.2,"triangle",.05)}playCloak(){this.tone(700,160,.6,.18),this.hiss(800,.7,.22)}playZap(){this.tone(1900,180,.11,.2,"sawtooth"),this.hiss(3e3,.1,.3,"highpass")}init(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=.55*this.volume,this.masterGain.connect(this.ctx.destination),this.noiseBuffer=this.createNoiseBuffer(2)}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!this.ambientStarted&&this.ctx&&this.masterGain&&this.startAmbientSoundscape()}createNoiseBuffer(t){const e=this.ctx,n=Math.floor(e.sampleRate*t),s=e.createBuffer(1,n,e.sampleRate),r=s.getChannelData(0);let a=0,o=0,c=0;for(let l=0;l<n;l++){const h=Math.random()*2-1;a=.99765*a+h*.099046,o=.963*o+h*.2965164,c=.57*c+h*.5528,r[l]=(a+o+c+h*.1848)*.22}return s}startAmbientSoundscape(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;this.ambientStarted=!0;const t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer,t.loop=!0;const e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.value=185,e.Q.value=1.8;const n=this.ctx.createGain();n.gain.value=.18,t.connect(e),e.connect(n),n.connect(this.masterGain),t.start();const s=()=>{const r=6500+Math.random()*8500;this.gamelanTimer=window.setTimeout(()=>{this.playEerieGamelanPhrase(),s()},r)};s()}playEerieGamelanPhrase(){if(!this.ctx||!this.masterGain||this.ctx.state!=="running")return;const t=this.ctx.currentTime,e=2+Math.floor(Math.random()*3),n=this.ctx.createDelay(1);n.delayTime.value=.42;const s=this.ctx.createGain();s.gain.value=.36;const r=this.ctx.createGain();r.gain.value=.11,n.connect(s),s.connect(n),n.connect(r),r.connect(this.masterGain);for(let a=0;a<e;a++){const o=t+a*(.55+Math.random()*.4),l=vh[Math.floor(Math.random()*vh.length)]*(Math.random()<.3?.5:1)*(1+(Math.random()-.5)*.018),h=this.ctx.createOscillator(),u=this.ctx.createOscillator(),f=this.ctx.createGain(),d=this.ctx.createGain();h.type="sine",h.frequency.setValueAtTime(l,o),h.frequency.linearRampToValueAtTime(l*.991,o+2.4),u.type="triangle",u.frequency.setValueAtTime(l*2.41,o),f.gain.setValueAtTime(l*1.3,o),f.gain.exponentialRampToValueAtTime(1,o+.45),d.gain.setValueAtTime(1e-4,o),d.gain.linearRampToValueAtTime(.55,o+.02),d.gain.exponentialRampToValueAtTime(8e-4,o+2.5),u.connect(f),f.connect(h.frequency),h.connect(d),d.connect(r),d.connect(n),h.start(o),u.start(o),h.stop(o+2.55),u.stop(o+2.55)}}playFootstep(t="concrete",e=!1){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const n=this.ctx.currentTime,s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=t==="metal"?1350:t==="dirt"?380:720,r.Q.value=t==="metal"?4.2:1.6;const a=this.ctx.createGain(),o=e?.28:.12;a.gain.setValueAtTime(o,n),a.gain.exponentialRampToValueAtTime(.001,n+.085),s.connect(r),r.connect(a),a.connect(this.masterGain),s.start(n,Math.random()*1.2,.09)}playFlashlight(t){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="square",n.frequency.setValueAtTime(t?1500:1900,e),n.frequency.setValueAtTime(t?2100:1100,e+.018),s.gain.setValueAtTime(.12,e),s.gain.exponentialRampToValueAtTime(.001,e+.045),n.connect(s),s.connect(this.masterGain),n.start(e),n.stop(e+.05)}playScannerPulse(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(1650,t),e.frequency.exponentialRampToValueAtTime(380,t+.65),n.gain.setValueAtTime(.24,t),n.gain.exponentialRampToValueAtTime(.001,t+.68),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.7)}playEmpBlast(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(420,t),e.frequency.exponentialRampToValueAtTime(42,t+.55),n.gain.setValueAtTime(.38,t),n.gain.exponentialRampToValueAtTime(.001,t+.58),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.6)}playBioSpray(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="highpass",n.frequency.value=1800;const s=this.ctx.createGain();s.gain.setValueAtTime(.22,t),s.gain.exponentialRampToValueAtTime(.001,t+.5),e.connect(n),n.connect(s),s.connect(this.masterGain),e.start(t,0,.52)}playWelderSpark(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(220,t),e.frequency.linearRampToValueAtTime(880,t+.18),n.gain.setValueAtTime(.18,t),n.gain.exponentialRampToValueAtTime(.001,t+.22),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.24)}playStalkerFreezeThud(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(85,t),e.frequency.exponentialRampToValueAtTime(28,t+.28),n.gain.setValueAtTime(.45,t),n.gain.exponentialRampToValueAtTime(.001,t+.3),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.32)}playSirenShriek(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createOscillator(),s=this.ctx.createBiquadFilter(),r=this.ctx.createGain();e.type="sawtooth",n.type="sawtooth",e.frequency.setValueAtTime(540,t),e.frequency.linearRampToValueAtTime(1180,t+.35),e.frequency.linearRampToValueAtTime(430,t+1),n.frequency.setValueAtTime(559,t),n.frequency.linearRampToValueAtTime(1215,t+.35),n.frequency.linearRampToValueAtTime(412,t+1),s.type="bandpass",s.frequency.value=950,s.Q.value=5,r.gain.setValueAtTime(.001,t),r.gain.linearRampToValueAtTime(.32,t+.08),r.gain.exponentialRampToValueAtTime(.001,t+1.05),e.connect(s),n.connect(s),s.connect(r),r.connect(this.masterGain),e.start(t),n.start(t),e.stop(t+1.08),n.stop(t+1.08)}playChronoStormHorn(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createBiquadFilter(),s=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(95,t),e.frequency.linearRampToValueAtTime(165,t+2.2),e.frequency.linearRampToValueAtTime(80,t+3.6),n.type="lowpass",n.frequency.value=420,s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.34,t+.5),s.gain.exponentialRampToValueAtTime(.001,t+3.7),e.connect(n),n.connect(s),s.connect(this.masterGain),e.start(t),e.stop(t+3.75)}playDamageHit(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(150,t),e.frequency.exponentialRampToValueAtTime(36,t+.35),n.gain.setValueAtTime(.45,t),n.gain.exponentialRampToValueAtTime(.001,t+.38),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.4)}playPuzzleSuccess(){if(!this.ctx||!this.masterGain)return;const t=[440,554.37,659.25,880],e=this.ctx.currentTime;t.forEach((n,s)=>{const r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(n,e+s*.08),a.gain.setValueAtTime(.18,e+s*.08),a.gain.exponentialRampToValueAtTime(.001,e+s*.08+.25),r.connect(a),a.connect(this.masterGain),r.start(e+s*.08),r.stop(e+s*.08+.26)})}playPingBeep(t=!1){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(t?520:1180,e),n.frequency.setValueAtTime(t?390:1480,e+.07),s.gain.setValueAtTime(.16,e),s.gain.exponentialRampToValueAtTime(.001,e+.16),n.connect(s),s.connect(this.masterGain),n.start(e),n.stop(e+.17)}}const _h=["S-sini... aku nemu baterai cadangan di balik kabut...","Tolong ke posisiku sebentar, pintunya macet...","Matikan sentermu dan jalan kemari sendiri...","Kalian di mana? Sinyalku dingin sekali di sini..."];function Ue(i,t,e){const[n,s]=e[0]??[0,0];return{id:i,type:t,x:n,y:0,z:s,yaw:0,aiState:t==="echo"?"LOOPING":t==="stalker"?"UNOBSERVED_SPRINT":"PATROL",stunTimer:0,waypoints:e,wpIndex:0,exposureSec:0,attackCooldown:0,mimicCooldown:14+Math.random()*10,investigateTarget:null,investigateTimer:0}}function xh(i,t,e,n,s){const r=t.x-i.x,a=t.z-i.z,o=Math.hypot(r,a);if(o>.05&&(i.yaw=Math.atan2(-r,-a)),o<1.1)return;const c=s.resolveMove(i.x,i.z,i.x+r/o*e*n,i.z+a/o*e*n,i.y,.4);i.x=c.x,i.z=c.z}function Rv(i,t,e,n,s,r,a,o){const c=e.filter(h=>!h.downed&&h.cloak<=0),l=e.filter(h=>!h.downed);for(let h=t.length-1;h>=0;h--){const u=t[h];if(u.y=s.getGroundInfo(u.x,u.z).y,u.attackCooldown>0&&(u.attackCooldown-=i),u.stunTimer>0){u.stunTimer-=i,u.aiState="STUNNED";continue}let f=0,d=!1;for(const v of l){const m=u.x-v.x,p=u.y+1.2-(v.y+(v.crouching?1:1.6)),_=u.z-v.z,x=Math.hypot(m,p,_);if(x<.01||x>25.5)continue;const b=-Math.sin(v.yaw)*Math.cos(v.pitch),C=Math.sin(v.pitch),T=-Math.cos(v.yaw)*Math.cos(v.pitch),E=(m*b+p*C+_*T)/x;E>.71&&(v.flashlightOn||r)&&s.hasLineOfSight(v.x,v.y+(v.crouching?1:1.55),v.z,u.x,u.y+1.2,u.z)&&(d=!0,v.flashlightOn&&E>.86&&x<17&&f++)}for(const v of a){const m=Math.hypot(v.x-u.x,v.z-u.z);m<6.5&&(d=!0),m<5&&f++}const g=n.find(v=>v.kind==="holo"&&Math.hypot(v.x-u.x,v.z-u.z)<20);if(u.type==="echo"){const v=u.waypoints[u.wpIndex]??[u.x,u.z],m=v[0]-u.x,p=v[1]-u.z,_=Math.hypot(m,p);_<.6?u.wpIndex=(u.wpIndex+1)%Math.max(1,u.waypoints.length):(u.yaw=Math.atan2(-m,-p),u.x+=m/_*1.45*i,u.z+=p/_*1.45*i);let x=null;for(const b of c)if(Math.hypot(b.x-u.x,b.z-u.z)<1.45){x=b;break}if(f>0?u.exposureSec+=i:u.exposureSec=Math.max(0,u.exposureSec-i*.8),u.aiState=u.exposureSec>.7?"SHRIEK":"LOOPING",(x||u.exposureSec>1.75)&&u.attackCooldown<=0){u.attackCooldown=4.5,u.exposureSec=0,o.onFx("shriek",[u.x,u.y+1.4,u.z]);for(const b of c)Math.hypot(b.x-u.x,b.z-u.z)<7.5&&o.onDamagePlayer(b.id,18,12,24);for(const b of t)b.type==="siren"&&(b.investigateTarget=[u.x,u.z],b.investigateTimer=7)}continue}if(u.type==="siren"){if(u.mimicCooldown-=i,u.mimicCooldown<=0&&c.length>0){u.mimicCooldown=19+Math.random()*11;const C=e[Math.floor(Math.random()*e.length)],T=_h[Math.floor(Math.random()*_h.length)];o.onMimicRadio(C.name,T)}let v=null,m=null;if(n.length>0){const C=n[0];Math.hypot(C.x-u.x,C.z-u.z)<35&&(v=[C.x,C.z],u.aiState="INVESTIGATE")}if(!v){let C=1/0;for(const T of c){const E=Math.hypot(T.x-u.x,T.z-u.z);E<Math.max(2.1,T.noiseRadius)&&E<C&&(C=E,m=T)}m?(v=[m.x,m.z],u.investigateTarget=[m.x,m.z],u.investigateTimer=5.5,u.aiState="HUNT"):u.investigateTarget&&u.investigateTimer>0?(u.investigateTimer-=i,v=u.investigateTarget,u.aiState="INVESTIGATE"):(u.aiState="PATROL",v=u.waypoints[u.wpIndex]??[u.x,u.z])}const p=u.aiState==="HUNT"?4.65:u.aiState==="INVESTIGATE"?3.2:1.9,_=v[0]-u.x,x=v[1]-u.z,b=Math.hypot(_,x);if(b<.8&&u.aiState==="PATROL")u.wpIndex=(u.wpIndex+1)%Math.max(1,u.waypoints.length);else if(b>.2){u.yaw=Math.atan2(-_,-x);const C=s.resolveMove(u.x,u.z,u.x+_/b*p*i,u.z+x/b*p*i,u.y,.42);u.x=C.x,u.z=C.z}if(u.attackCooldown<=0){for(const C of c)if(Math.hypot(C.x-u.x,C.z-u.z)<1.55){u.attackCooldown=2.4,o.onDamagePlayer(C.id,38,0,20);break}}continue}if(u.type==="stalker"){if(d){u.aiState!=="QUANTUM_LOCKED"&&(u.aiState="QUANTUM_LOCKED",o.onFx("stalker_lock",[u.x,u.y+1.2,u.z]));continue}u.aiState="UNOBSERVED_SPRINT";let v=null,m=1/0;if(g){xh(u,g,6.8,i,s);continue}for(const p of c){const _=Math.hypot(p.x-u.x,p.z-u.z);_<m&&(m=_,v=p)}if(v&&m>.2){const p=v.x-u.x,_=v.z-u.z;u.yaw=Math.atan2(-p,-_);const x=6.8,b=s.resolveMove(u.x,u.z,u.x+p/m*x*i,u.z+_/m*x*i,u.y,.42);if(u.x=b.x,u.z=b.z,m<1.45&&u.attackCooldown<=0){u.attackCooldown=2.6,o.onDamagePlayer(v.id,48,8,28);const C=Math.random()*Math.PI*2,T=s.resolveMove(u.x,u.z,u.x+Math.cos(C)*9,u.z+Math.sin(C)*9,u.y,.42);u.x=T.x,u.z=T.z}}continue}if(u.type==="hound"){if(f>0&&(u.exposureSec+=i*f,u.exposureSec>=1.65)){t.splice(h,1);continue}u.aiState="HUNT";let v=null,m=1/0;if(g){xh(u,g,f>0?2.1:5.1,i,s);continue}for(const p of c){const _=Math.hypot(p.x-u.x,p.z-u.z);_<m&&(m=_,v=p)}if(v&&m>.2){const p=v.x-u.x,_=v.z-u.z;u.yaw=Math.atan2(-p,-_);const x=f>0?2.1:5.1,b=s.resolveMove(u.x,u.z,u.x+p/m*x*i,u.z+_/m*x*i,u.y,.35);u.x=b.x,u.z=b.z,m<1.35&&u.attackCooldown<=0&&(u.attackCooldown=1.9,o.onDamagePlayer(v.id,22,4,12))}}}}class kv{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(t){this.flush(),this._parts.push(t)}append(t){this._pieces.push(t)}flush(){if(this._pieces.length>0){const t=new Uint8Array(this._pieces);this._parts.push(t),this._pieces=[]}}toArrayBuffer(){const t=[];for(const e of this._parts)t.push(e);return Lv(t).buffer}}function Lv(i){let t=0;for(const s of i)t+=s.byteLength;const e=new Uint8Array(t);let n=0;for(const s of i){const r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);e.set(r,n),n+=s.byteLength}return e}function Nu(i){return new Iv(i).unpack()}function Ou(i){const t=new Dv,e=t.pack(i);return e instanceof Promise?e.then(()=>t.getBuffer()):t.getBuffer()}class Iv{constructor(t){this.index=0,this.dataBuffer=t,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){const t=this.unpack_uint8();if(t<128)return t;if((t^224)<32)return(t^224)-32;let e;if((e=t^160)<=15)return this.unpack_raw(e);if((e=t^176)<=15)return this.unpack_string(e);if((e=t^144)<=15)return this.unpack_array(e);if((e=t^128)<=15)return this.unpack_map(e);switch(t){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return e=this.unpack_uint16(),this.unpack_string(e);case 217:return e=this.unpack_uint32(),this.unpack_string(e);case 218:return e=this.unpack_uint16(),this.unpack_raw(e);case 219:return e=this.unpack_uint32(),this.unpack_raw(e);case 220:return e=this.unpack_uint16(),this.unpack_array(e);case 221:return e=this.unpack_uint32(),this.unpack_array(e);case 222:return e=this.unpack_uint16(),this.unpack_map(e);case 223:return e=this.unpack_uint32(),this.unpack_map(e)}}unpack_uint8(){const t=this.dataView[this.index]&255;return this.index++,t}unpack_uint16(){const t=this.read(2),e=(t[0]&255)*256+(t[1]&255);return this.index+=2,e}unpack_uint32(){const t=this.read(4),e=((t[0]*256+t[1])*256+t[2])*256+t[3];return this.index+=4,e}unpack_uint64(){const t=this.read(8),e=((((((t[0]*256+t[1])*256+t[2])*256+t[3])*256+t[4])*256+t[5])*256+t[6])*256+t[7];return this.index+=8,e}unpack_int8(){const t=this.unpack_uint8();return t<128?t:t-256}unpack_int16(){const t=this.unpack_uint16();return t<32768?t:t-65536}unpack_int32(){const t=this.unpack_uint32();return t<2**31?t:t-2**32}unpack_int64(){const t=this.unpack_uint64();return t<2**63?t:t-2**64}unpack_raw(t){if(this.length<this.index+t)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${t} ${this.length}`);const e=this.dataBuffer.slice(this.index,this.index+t);return this.index+=t,e}unpack_string(t){const e=this.read(t);let n=0,s="",r,a;for(;n<t;)r=e[n],r<160?(a=r,n++):(r^192)<32?(a=(r&31)<<6|e[n+1]&63,n+=2):(r^224)<16?(a=(r&15)<<12|(e[n+1]&63)<<6|e[n+2]&63,n+=3):(a=(r&7)<<18|(e[n+1]&63)<<12|(e[n+2]&63)<<6|e[n+3]&63,n+=4),s+=String.fromCodePoint(a);return this.index+=t,s}unpack_array(t){const e=new Array(t);for(let n=0;n<t;n++)e[n]=this.unpack();return e}unpack_map(t){const e={};for(let n=0;n<t;n++){const s=this.unpack();e[s]=this.unpack()}return e}unpack_float(){const t=this.unpack_uint32(),e=t>>31,n=(t>>23&255)-127,s=t&8388607|8388608;return(e===0?1:-1)*s*2**(n-23)}unpack_double(){const t=this.unpack_uint32(),e=this.unpack_uint32(),n=t>>31,s=(t>>20&2047)-1023,a=(t&1048575|1048576)*2**(s-20)+e*2**(s-52);return(n===0?1:-1)*a}read(t){const e=this.index;if(e+t<=this.length)return this.dataView.subarray(e,e+t);throw new Error("BinaryPackFailure: read index out of range")}}class Dv{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(t){if(typeof t=="string")this.pack_string(t);else if(typeof t=="number")Math.floor(t)===t?this.pack_integer(t):this.pack_double(t);else if(typeof t=="boolean")t===!0?this._bufferBuilder.append(195):t===!1&&this._bufferBuilder.append(194);else if(t===void 0)this._bufferBuilder.append(192);else if(typeof t=="object")if(t===null)this._bufferBuilder.append(192);else{const e=t.constructor;if(t instanceof Array){const n=this.pack_array(t);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(t instanceof ArrayBuffer)this.pack_bin(new Uint8Array(t));else if("BYTES_PER_ELEMENT"in t){const n=t;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(t instanceof Date)this.pack_string(t.toString());else{if(t instanceof Blob)return t.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(e==Object||e.toString().startsWith("class")){const n=this.pack_object(t);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${e.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof t}" not yet supported`);this._bufferBuilder.flush()}pack_bin(t){const e=t.length;if(e<=15)this.pack_uint8(160+e);else if(e<=65535)this._bufferBuilder.append(218),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(e);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_string(t){const e=this._textEncoder.encode(t),n=e.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_array(t){const e=t.length;if(e<=15)this.pack_uint8(144+e);else if(e<=65535)this._bufferBuilder.append(220),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(e);else throw new Error("Invalid length");const n=s=>{if(s<e){const r=this.pack(t[s]);return r instanceof Promise?r.then(()=>n(s+1)):n(s+1)}};return n(0)}pack_integer(t){if(t>=-32&&t<=127)this._bufferBuilder.append(t&255);else if(t>=0&&t<=255)this._bufferBuilder.append(204),this.pack_uint8(t);else if(t>=-128&&t<=127)this._bufferBuilder.append(208),this.pack_int8(t);else if(t>=0&&t<=65535)this._bufferBuilder.append(205),this.pack_uint16(t);else if(t>=-32768&&t<=32767)this._bufferBuilder.append(209),this.pack_int16(t);else if(t>=0&&t<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(t);else if(t>=-2147483648&&t<=2147483647)this._bufferBuilder.append(210),this.pack_int32(t);else if(t>=-9223372036854776e3&&t<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(t);else if(t>=0&&t<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(t);else throw new Error("Invalid integer")}pack_double(t){let e=0;t<0&&(e=1,t=-t);const n=Math.floor(Math.log(t)/Math.LN2),s=t/2**n-1,r=Math.floor(s*2**52),a=2**32,o=e<<31|n+1023<<20|r/a&1048575,c=r%a;this._bufferBuilder.append(203),this.pack_int32(o),this.pack_int32(c)}pack_object(t){const e=Object.keys(t),n=e.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");const s=r=>{if(r<e.length){const a=e[r];if(t.hasOwnProperty(a)){this.pack(a);const o=this.pack(t[a]);if(o instanceof Promise)return o.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(t){this._bufferBuilder.append(t)}pack_uint16(t){this._bufferBuilder.append(t>>8),this._bufferBuilder.append(t&255)}pack_uint32(t){const e=t&4294967295;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_uint64(t){const e=t/4294967296,n=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(t){this._bufferBuilder.append(t&255)}pack_int16(t){this._bufferBuilder.append((t&65280)>>8),this._bufferBuilder.append(t&255)}pack_int32(t){this._bufferBuilder.append(t>>>24&255),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_int64(t){const e=Math.floor(t/4294967296),n=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new kv,this._textEncoder=new TextEncoder}}let Bu=!0,Fu=!0;function Gs(i,t,e){const n=i.match(t);return n&&n.length>=e&&parseFloat(n[e],10)}function Ni(i,t,e){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Xc("Unable to polyfill events");return}const s=i.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(o,c){if(o!==t)return r.apply(this,arguments);const l=h=>{const u=e(h);u&&(c.handleEvent?c.handleEvent(u):c(u))};return this._eventMap=this._eventMap||{},this._eventMap[t]||(this._eventMap[t]=new Map),this._eventMap[t].set(c,l),r.apply(this,[o,l])};const a=s.removeEventListener;s.removeEventListener=function(o,c){if(o!==t||!this._eventMap||!this._eventMap[t])return a.apply(this,arguments);if(!this._eventMap[t].has(c))return a.apply(this,arguments);const l=this._eventMap[t].get(c);return this._eventMap[t].delete(c),this._eventMap[t].size===0&&delete this._eventMap[t],Object.keys(this._eventMap).length===0&&delete this._eventMap,a.apply(this,[o,l])},Object.defineProperty(s,"on"+t,{get(){return this["_on"+t]},set(o){this["_on"+t]&&(this.removeEventListener(t,this["_on"+t]),delete this["_on"+t]),o&&this.addEventListener(t,this["_on"+t]=o)},enumerable:!0,configurable:!0})}function Uv(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Bu=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function Nv(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Fu=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function Xc(){if(typeof window=="object"){if(Bu)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function jc(i,t){Fu&&console.warn(i+" is deprecated, please use "+t+" instead.")}function Ov(i){const t={browser:null,version:null};if(typeof i>"u"||!i.navigator||!i.navigator.userAgent)return t.browser="Not a browser.",t;const{navigator:e}=i;if(e.userAgentData&&e.userAgentData.brands){const n=e.userAgentData.brands.find(s=>s.brand==="Chromium");if(n){const s=parseInt(n.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(e.mozGetUserMedia)t.browser="firefox",t.version=parseInt(Gs(e.userAgent,/Firefox\/(\d+)\./,1));else if(e.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)t.browser="chrome",t.version=parseInt(Gs(e.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&e.userAgent.match(/AppleWebKit\/(\d+)\./))t.browser="safari",t.version=parseInt(Gs(e.userAgent,/AppleWebKit\/(\d+)\./,1)),t.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,t._safariVersion=Gs(e.userAgent,/Version\/(\d+(\.?\d+))/,1);else return t.browser="Not a supported browser.",t;return t}function yh(i){return Object.prototype.toString.call(i)==="[object Object]"}function zu(i){return yh(i)?Object.keys(i).reduce(function(t,e){const n=yh(i[e]),s=n?zu(i[e]):i[e],r=n&&!Object.keys(s).length;return s===void 0||r?t:Object.assign(t,{[e]:s})},{}):i}function _c(i,t,e){!t||e.has(t.id)||(e.set(t.id,t),Object.keys(t).forEach(n=>{n.endsWith("Id")?_c(i,i.get(t[n]),e):n.endsWith("Ids")&&t[n].forEach(s=>{_c(i,i.get(s),e)})}))}function bh(i,t,e){const n=e?"outbound-rtp":"inbound-rtp",s=new Map;if(t===null)return s;const r=[];return i.forEach(a=>{a.type==="track"&&a.trackIdentifier===t.id&&r.push(a)}),r.forEach(a=>{i.forEach(o=>{o.type===n&&o.trackId===a.id&&_c(i,o,s)})}),s}const Sh=Xc;function Gu(i,t){if(t.version>=64)return;const e=i&&i.navigator;if(!e.mediaDevices)return;const n=function(o){if(typeof o!="object"||o.mandatory||o.optional)return o;const c={};return Object.keys(o).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;const h=typeof o[l]=="object"?o[l]:{ideal:o[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);const u=function(f,d){return f?f+d.charAt(0).toUpperCase()+d.slice(1):d==="deviceId"?"sourceId":d};if(h.ideal!==void 0){c.optional=c.optional||[];let f={};typeof h.ideal=="number"?(f[u("min",l)]=h.ideal,c.optional.push(f),f={},f[u("max",l)]=h.ideal,c.optional.push(f)):(f[u("",l)]=h.ideal,c.optional.push(f))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[u("",l)]=h.exact):["min","max"].forEach(f=>{h[f]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[u(f,l)]=h[f])})}),o.advanced&&(c.optional=(c.optional||[]).concat(o.advanced)),c},s=function(o,c){if(t.version>=61)return c(o);if(o=JSON.parse(JSON.stringify(o)),o&&typeof o.audio=="object"){const l=function(h,u,f){u in h&&!(f in h)&&(h[f]=h[u],delete h[u])};o=JSON.parse(JSON.stringify(o)),l(o.audio,"autoGainControl","googAutoGainControl"),l(o.audio,"noiseSuppression","googNoiseSuppression"),o.audio=n(o.audio)}if(o&&typeof o.video=="object"){let l=o.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});const h=t.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(e.mediaDevices.getSupportedConstraints&&e.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete o.video.facingMode;let u;if(l.exact==="environment"||l.ideal==="environment"?u=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(u=["front"]),u)return e.mediaDevices.enumerateDevices().then(f=>{f=f.filter(g=>g.kind==="videoinput");let d=f.find(g=>u.some(v=>g.label.toLowerCase().includes(v)));return!d&&f.length&&u.includes("back")&&(d=f[f.length-1]),d&&(o.video.deviceId=l.exact?{exact:d.deviceId}:{ideal:d.deviceId}),o.video=n(o.video),Sh("chrome: "+JSON.stringify(o)),c(o)})}o.video=n(o.video)}return Sh("chrome: "+JSON.stringify(o)),c(o)},r=function(o){return t.version>=64?o:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[o.name]||o.name,message:o.message,constraint:o.constraint||o.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},a=function(o,c,l){s(o,h=>{e.webkitGetUserMedia(h,c,u=>{l&&l(r(u))})})};if(e.getUserMedia=a.bind(e),e.mediaDevices.getUserMedia){const o=e.mediaDevices.getUserMedia.bind(e.mediaDevices);e.mediaDevices.getUserMedia=function(c){return s(c,l=>o(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function Hu(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function Vu(i,t){if(!(t.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});const e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let a;i.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):a={track:r.track};const o=new Event("track");o.track=r.track,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)}),s.stream.getTracks().forEach(r=>{let a;i.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===r.id):a={track:r};const o=new Event("track");o.track=r,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)})},this.addEventListener("addstream",this._ontrackpoly)),e.apply(this,arguments)}}else Ni(i,"track",e=>(e.transceiver||Object.defineProperty(e,"transceiver",{value:{receiver:e.receiver}}),e))}function Wu(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){const t=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};const s=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,c){let l=s.apply(this,arguments);return l||(l=t(this,o),this._senders.push(l)),l};const r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){r.apply(this,arguments);const c=this._senders.indexOf(o);c!==-1&&this._senders.splice(c,1)}}const e=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],e.apply(this,[r]),r.getTracks().forEach(a=>{this._senders.push(t(this,a))})};const n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],n.apply(this,[r]),r.getTracks().forEach(a=>{const o=this._senders.find(c=>c.track===a);o&&this._senders.splice(this._senders.indexOf(o),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){const t=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){const n=t.apply(this,[]);return n.forEach(s=>s._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function $u(i,t){if(t.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){const n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){const a=n.apply(this,[]);return a.forEach(o=>o._pc=this),a});const s=i.RTCPeerConnection.prototype.addTrack;s&&(i.RTCPeerConnection.prototype.addTrack=function(){const a=s.apply(this,arguments);return a._pc=this,a}),i.RTCRtpSender.prototype.getStats=function(){const a=this;return this._pc.getStats().then(o=>bh(o,a.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){const n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){const r=n.apply(this,[]);return r.forEach(a=>a._pc=this),r}),Ni(i,"track",s=>(s.receiver._pc=s.srcElement,s)),i.RTCRtpReceiver.prototype.getStats=function(){const r=this;return this._pc.getStats().then(a=>bh(a,r.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;const e=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){const s=arguments[0];let r,a,o;return this.getSenders().forEach(c=>{c.track===s&&(r?o=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(a?o=!0:a=c),c.track===s)),o||r&&a?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():a?a.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return e.apply(this,arguments)}}function Xu(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(a=>this._shimmedLocalStreams[a][0])};const t=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,o){if(!o)return t.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};const c=t.apply(this,arguments);return this._shimmedLocalStreams[o.id]?this._shimmedLocalStreams[o.id].indexOf(c)===-1&&this._shimmedLocalStreams[o.id].push(c):this._shimmedLocalStreams[o.id]=[o,c],c};const e=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(a){this._shimmedLocalStreams=this._shimmedLocalStreams||{},a.getTracks().forEach(l=>{if(this.getSenders().find(u=>u.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});const o=this.getSenders();e.apply(this,arguments);const c=this.getSenders().filter(l=>o.indexOf(l)===-1);this._shimmedLocalStreams[a.id]=[a].concat(c)};const n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[a.id],n.apply(this,arguments)};const s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},a&&Object.keys(this._shimmedLocalStreams).forEach(o=>{const c=this._shimmedLocalStreams[o].indexOf(a);c!==-1&&this._shimmedLocalStreams[o].splice(c,1),this._shimmedLocalStreams[o].length===1&&delete this._shimmedLocalStreams[o]}),s.apply(this,arguments)}}function ju(i,t){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&t.version>=65)return Xu(i);const e=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){const h=e.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};const n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(d=>d.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){const u=new i.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}n.apply(this,[h])};const s=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},i.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");const f=[].slice.call(arguments,1);if(f.length!==1||!f[0].getTracks().find(v=>v===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(v=>v.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};const g=this._streams[u.id];if(g)g.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{const v=new i.MediaStream([h]);this._streams[u.id]=v,this._reverseStreams[v.id]=u,this.addStream(v)}return this.getSenders().find(v=>v.track===h)};function r(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{const d=l._reverseStreams[f],g=l._streams[d.id];u=u.replace(new RegExp(g.id,"g"),d.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function a(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{const d=l._reverseStreams[f],g=l._streams[d.id];u=u.replace(new RegExp(d.id,"g"),g.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(l){const h=i.RTCPeerConnection.prototype[l],u={[l](){const f=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[g=>{const v=r(this,g);f[0].apply(null,[v])},g=>{f[1]&&f[1].apply(null,g)},arguments[2]]):h.apply(this,arguments).then(g=>r(this,g))}};i.RTCPeerConnection.prototype[l]=u[l]});const o=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?o.apply(this,arguments):(arguments[0]=a(this,arguments[0]),o.apply(this,arguments))};const c=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){const l=c.get.apply(this);return l.type===""?l:r(this,l)}}),i.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let f;Object.keys(this._streams).forEach(d=>{this._streams[d].getTracks().find(v=>h.track===v)&&(f=this._streams[d])}),f&&(f.getTracks().length===1?this.removeStream(this._reverseStreams[f.id]):f.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function xc(i,t){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){const n=i.RTCPeerConnection.prototype[e],s={[e](){return arguments[0]=new(e==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[e]=s[e]})}function qu(i,t){t.version>102||Ni(i,"negotiationneeded",e=>{const n=e.target;if(!((t.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return e})}const Mh=Object.freeze(Object.defineProperty({__proto__:null,fixNegotiationNeeded:qu,shimAddTrackRemoveTrack:ju,shimAddTrackRemoveTrackWithNative:Xu,shimGetSendersWithDtmf:Wu,shimGetUserMedia:Gu,shimMediaStream:Hu,shimOnTrack:Vu,shimPeerConnection:xc,shimSenderReceiverGetStats:$u},Symbol.toStringTag,{value:"Module"}));function Ku(i,t){const e=i&&i.navigator;if(!e.mediaDevices)return;const n=i&&i.MediaStreamTrack;if(e.getUserMedia=function(s,r,a){jc("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),e.mediaDevices.getUserMedia(s).then(r,a)},!(t.version>55&&"autoGainControl"in e.mediaDevices.getSupportedConstraints())){const s=function(a,o,c){o in a&&!(c in a)&&(a[c]=a[o],delete a[o])},r=e.mediaDevices.getUserMedia.bind(e.mediaDevices);if(e.mediaDevices.getUserMedia=function(a){return typeof a=="object"&&typeof a.audio=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a.audio,"autoGainControl","mozAutoGainControl"),s(a.audio,"noiseSuppression","mozNoiseSuppression")),r(a)},n&&n.prototype.getSettings){const a=n.prototype.getSettings;n.prototype.getSettings=function(){const o=a.apply(this,arguments);return s(o,"mozAutoGainControl","autoGainControl"),s(o,"mozNoiseSuppression","noiseSuppression"),o}}if(n&&n.prototype.applyConstraints){const a=n.prototype.applyConstraints;n.prototype.applyConstraints=function(o){return this.kind==="audio"&&typeof o=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o,"autoGainControl","mozAutoGainControl"),s(o,"noiseSuppression","mozNoiseSuppression")),a.apply(this,[o])}}}}function Bv(i,t){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){const s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return n.video===!0?n.video={mediaSource:t}:n.video.mediaSource=t,i.navigator.mediaDevices.getUserMedia(n)}))}function Yu(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function yc(i,t){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){const n=i.RTCPeerConnection.prototype[e],s={[e](){return arguments[0]=new(e==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[e]=s[e]}))}function Ju(i,t){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||t.version>=151)return;const e={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){const[r,a,o]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[r||null]).then(c=>{if(t.version<53&&!a)try{c.forEach(l=>{l.type=e[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,u)=>{c.set(u,Object.assign({},h,{type:e[h.type]||h.type}))})}return c}).then(a,o)}}function Zu(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;const t=i.RTCPeerConnection.prototype.getSenders;t&&(i.RTCPeerConnection.prototype.getSenders=function(){const s=t.apply(this,[]);return s.forEach(r=>r._pc=this),s});const e=i.RTCPeerConnection.prototype.addTrack;e&&(i.RTCPeerConnection.prototype.addTrack=function(){const s=e.apply(this,arguments);return s._pc=this,s}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Qu(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;const t=i.RTCPeerConnection.prototype.getReceivers;t&&(i.RTCPeerConnection.prototype.getReceivers=function(){const n=t.apply(this,[]);return n.forEach(s=>s._pc=this),n}),Ni(i,"track",e=>(e.receiver._pc=e.srcElement,e)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function td(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(e){jc("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&e.getTracks().includes(n.track)&&this.removeTrack(n)})})}function ed(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function nd(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;const e=i.RTCPeerConnection.prototype.addTransceiver;e&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];const r=s.length>0;r&&s.forEach(o=>{if("rid"in o&&!/^[a-z0-9]{0,16}$/i.test(o.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in o&&!(parseFloat(o.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in o&&!(parseFloat(o.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});const a=e.apply(this,arguments);if(r){const{sender:o}=a,c=o.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,o.sendEncodings=s,this.setParametersPromises.push(o.setParameters(c).then(()=>{delete o.sendEncodings}).catch(()=>{delete o.sendEncodings})))}return a})}function id(i,t){if(!(typeof i=="object"&&i.RTCRtpSender)||t.version>=110)return;const e=i.RTCRtpSender.prototype.getParameters;e&&(i.RTCRtpSender.prototype.getParameters=function(){const s=e.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function sd(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;const e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}function rd(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;const e=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}const Th=Object.freeze(Object.defineProperty({__proto__:null,shimAddTransceiver:nd,shimCreateAnswer:rd,shimCreateOffer:sd,shimGetDisplayMedia:Bv,shimGetParameters:id,shimGetStats:Ju,shimGetUserMedia:Ku,shimOnTrack:Yu,shimPeerConnection:yc,shimRTCDataChannel:ed,shimReceiverGetStats:Qu,shimRemoveStream:td,shimSenderGetStats:Zu},Symbol.toStringTag,{value:"Module"}));function ad(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){const t=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(s=>t.call(this,s,n)),n.getVideoTracks().forEach(s=>t.call(this,s,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),t.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(e){this._localStreams||(this._localStreams=[]);const n=this._localStreams.indexOf(e);if(n===-1)return;this._localStreams.splice(n,1);const s=e.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function od(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(e){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=e),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);const r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});const t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){const n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(r)>=0)return;n._remoteStreams.push(r);const a=new Event("addstream");a.stream=r,n.dispatchEvent(a)})}),t.apply(n,arguments)}}}function cd(i){if(typeof i!="object"||!i.RTCPeerConnection)return;const t=i.RTCPeerConnection.prototype,e=t.createOffer,n=t.createAnswer,s=t.setLocalDescription,r=t.setRemoteDescription,a=t.addIceCandidate;t.createOffer=function(l,h){const u=arguments.length>=2?arguments[2]:arguments[0],f=e.apply(this,[u]);return h?(f.then(l,h),Promise.resolve()):f},t.createAnswer=function(l,h){const u=arguments.length>=2?arguments[2]:arguments[0],f=n.apply(this,[u]);return h?(f.then(l,h),Promise.resolve()):f};let o=function(c,l,h){const u=s.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u};t.setLocalDescription=o,o=function(c,l,h){const u=r.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},t.setRemoteDescription=o,o=function(c,l,h){const u=a.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},t.addIceCandidate=o}function ld(i){const t=i&&i.navigator;if(t.mediaDevices&&t.mediaDevices.getUserMedia){const e=t.mediaDevices,n=e.getUserMedia.bind(e);t.mediaDevices.getUserMedia=s=>n(hd(s))}!t.getUserMedia&&t.mediaDevices&&t.mediaDevices.getUserMedia&&(t.getUserMedia=function(n,s,r){t.mediaDevices.getUserMedia(n).then(s,r)}.bind(t))}function hd(i){return i&&i.video!==void 0?Object.assign({},i,{video:zu(i.video)}):i}function ud(i){if(!i.RTCPeerConnection)return;const t=i.RTCPeerConnection;i.RTCPeerConnection=function(n,s){if(n&&n.iceServers){const r=[];for(let a=0;a<n.iceServers.length;a++){let o=n.iceServers[a];o.urls===void 0&&o.url?(jc("RTCIceServer.url","RTCIceServer.urls"),o=JSON.parse(JSON.stringify(o)),o.urls=o.url,delete o.url,r.push(o)):r.push(n.iceServers[a])}n.iceServers=r}return new t(n,s)},i.RTCPeerConnection.prototype=t.prototype,"generateCertificate"in t&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return t.generateCertificate}})}function dd(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function fd(i){const t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);const s=this.getTransceivers().find(a=>a.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);const r=this.getTransceivers().find(a=>a.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return t.apply(this,arguments)}}function pd(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}const Eh=Object.freeze(Object.defineProperty({__proto__:null,shimAudioContext:pd,shimCallbacksAPI:cd,shimConstraints:hd,shimCreateOfferLegacy:fd,shimGetUserMedia:ld,shimLocalStreamsAPI:ad,shimRTCIceServerUrls:ud,shimRemoteStreamsAPI:od,shimTrackEventTransceiver:dd},Symbol.toStringTag,{value:"Module"}));function Fv(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var md={exports:{}};(function(i){const t={};t.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)},t.localCName=t.generateIdentifier(),t.splitLines=function(e){return e.trim().split(`
`).map(n=>n.trim())},t.splitSections=function(e){return e.split(`
m=`).map((s,r)=>(r>0?"m="+s:s).trim()+`\r
`)},t.getDescription=function(e){const n=t.splitSections(e);return n&&n[0]},t.getMediaSections=function(e){const n=t.splitSections(e);return n.shift(),n},t.matchPrefix=function(e,n){return t.splitLines(e).filter(s=>s.indexOf(n)===0)},t.parseCandidate=function(e){let n;e.indexOf("a=candidate:")===0?n=e.substring(12).split(" "):n=e.substring(10).split(" ");const s={foundation:n[0],component:{1:"rtp",2:"rtcp"}[n[1]]||n[1],protocol:n[2].toLowerCase(),priority:parseInt(n[3],10),ip:n[4],address:n[4],port:parseInt(n[5],10),type:n[7]};for(let r=8;r<n.length;r+=2)switch(n[r]){case"raddr":s.relatedAddress=n[r+1];break;case"rport":s.relatedPort=parseInt(n[r+1],10);break;case"tcptype":s.tcpType=n[r+1];break;case"ufrag":s.ufrag=n[r+1],s.usernameFragment=n[r+1];break;default:s[n[r]]===void 0&&(s[n[r]]=n[r+1]);break}return s},t.writeCandidate=function(e){const n=[];n.push(e.foundation);const s=e.component;s==="rtp"?n.push(1):s==="rtcp"?n.push(2):n.push(s),n.push(e.protocol.toUpperCase()),n.push(e.priority),n.push(e.address||e.ip),n.push(e.port);const r=e.type;return n.push("typ"),n.push(r),r!=="host"&&e.relatedAddress&&e.relatedPort!==void 0&&(n.push("raddr"),n.push(e.relatedAddress),n.push("rport"),n.push(e.relatedPort)),e.tcpType&&e.protocol.toLowerCase()==="tcp"&&(n.push("tcptype"),n.push(e.tcpType)),(e.usernameFragment||e.ufrag)&&(n.push("ufrag"),n.push(e.usernameFragment||e.ufrag)),"candidate:"+n.join(" ")},t.parseIceOptions=function(e){return e.substring(14).split(" ")},t.parseRtpMap=function(e){let n=e.substring(9).split(" ");const s={payloadType:parseInt(n.shift(),10)};return n=n[0].split("/"),s.name=n[0],s.clockRate=parseInt(n[1],10),s.channels=n.length===3?parseInt(n[2],10):1,s.numChannels=s.channels,s},t.writeRtpMap=function(e){let n=e.payloadType;e.preferredPayloadType!==void 0&&(n=e.preferredPayloadType);const s=e.channels||e.numChannels||1;return"a=rtpmap:"+n+" "+e.name+"/"+e.clockRate+(s!==1?"/"+s:"")+`\r
`},t.parseExtmap=function(e){const n=e.substring(9).split(" ");return{id:parseInt(n[0],10),direction:n[0].indexOf("/")>0?n[0].split("/")[1]:"sendrecv",uri:n[1],attributes:n.slice(2).join(" ")}},t.writeExtmap=function(e){return"a=extmap:"+(e.id||e.preferredId)+(e.direction&&e.direction!=="sendrecv"?"/"+e.direction:"")+" "+e.uri+(e.attributes?" "+e.attributes:"")+`\r
`},t.parseFmtp=function(e){const n={},s=e.substring(e.indexOf(" ")+1).split(";");for(let r=0;r<s.length;r++){const[a,...o]=s[r].trim().split("=");n[a.trim()]=o.length?o.join("="):void 0}return n},t.writeFmtp=function(e){let n="",s=e.payloadType;if(e.preferredPayloadType!==void 0&&(s=e.preferredPayloadType),e.parameters&&Object.keys(e.parameters).length){const r=[];Object.keys(e.parameters).forEach(a=>{e.parameters[a]!==void 0?r.push(a+"="+e.parameters[a]):r.push(a)}),n+="a=fmtp:"+s+" "+r.join(";")+`\r
`}return n},t.parseRtcpFb=function(e){const n=e.substring(e.indexOf(" ")+1).split(" ");return{type:n.shift(),parameter:n.join(" ")}},t.writeRtcpFb=function(e){let n="",s=e.payloadType;return e.preferredPayloadType!==void 0&&(s=e.preferredPayloadType),e.rtcpFeedback&&e.rtcpFeedback.length&&e.rtcpFeedback.forEach(r=>{n+="a=rtcp-fb:"+s+" "+r.type+(r.parameter&&r.parameter.length?" "+r.parameter:"")+`\r
`}),n},t.parseSsrcMedia=function(e){const n=e.indexOf(" "),s={ssrc:parseInt(e.substring(7,n),10)},r=e.indexOf(":",n);return r>-1?(s.attribute=e.substring(n+1,r),s.value=e.substring(r+1)):s.attribute=e.substring(n+1),s},t.parseSsrcGroup=function(e){const n=e.substring(13).split(" ");return{semantics:n.shift(),ssrcs:n.map(s=>parseInt(s,10))}},t.getMid=function(e){const n=t.matchPrefix(e,"a=mid:")[0];if(n)return n.substring(6)},t.parseFingerprint=function(e){const n=e.substring(14).split(" ");return{algorithm:n[0].toLowerCase(),value:n[1].toUpperCase()}},t.getDtlsParameters=function(e,n){return{role:"auto",fingerprints:t.matchPrefix(e+n,"a=fingerprint:").map(t.parseFingerprint)}},t.writeDtlsParameters=function(e,n){let s="a=setup:"+n+`\r
`;return e.fingerprints.forEach(r=>{s+="a=fingerprint:"+r.algorithm+" "+r.value+`\r
`}),s},t.parseCryptoLine=function(e){const n=e.substring(9).split(" ");return{tag:parseInt(n[0],10),cryptoSuite:n[1],keyParams:n[2],sessionParams:n.slice(3)}},t.writeCryptoLine=function(e){return"a=crypto:"+e.tag+" "+e.cryptoSuite+" "+(typeof e.keyParams=="object"?t.writeCryptoKeyParams(e.keyParams):e.keyParams)+(e.sessionParams?" "+e.sessionParams.join(" "):"")+`\r
`},t.parseCryptoKeyParams=function(e){if(e.indexOf("inline:")!==0)return null;const n=e.substring(7).split("|");return{keyMethod:"inline",keySalt:n[0],lifeTime:n[1],mkiValue:n[2]?n[2].split(":")[0]:void 0,mkiLength:n[2]?n[2].split(":")[1]:void 0}},t.writeCryptoKeyParams=function(e){return e.keyMethod+":"+e.keySalt+(e.lifeTime?"|"+e.lifeTime:"")+(e.mkiValue&&e.mkiLength?"|"+e.mkiValue+":"+e.mkiLength:"")},t.getCryptoParameters=function(e,n){return t.matchPrefix(e+n,"a=crypto:").map(t.parseCryptoLine)},t.getIceParameters=function(e,n){const s=t.matchPrefix(e+n,"a=ice-ufrag:")[0],r=t.matchPrefix(e+n,"a=ice-pwd:")[0];return s&&r?{usernameFragment:s.substring(12),password:r.substring(10)}:null},t.writeIceParameters=function(e){let n="a=ice-ufrag:"+e.usernameFragment+`\r
a=ice-pwd:`+e.password+`\r
`;return e.iceLite&&(n+=`a=ice-lite\r
`),n},t.parseRtpParameters=function(e){const n={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},r=t.splitLines(e)[0].split(" ");n.profile=r[2];for(let o=3;o<r.length;o++){const c=r[o],l=t.matchPrefix(e,"a=rtpmap:"+c+" ")[0];if(l){const h=t.parseRtpMap(l),u=t.matchPrefix(e,"a=fmtp:"+c+" ");switch(h.parameters=u.length?t.parseFmtp(u[0]):{},h.rtcpFeedback=t.matchPrefix(e,"a=rtcp-fb:"+c+" ").map(t.parseRtcpFb),n.codecs.push(h),h.name.toUpperCase()){case"RED":case"ULPFEC":n.fecMechanisms.push(h.name.toUpperCase());break}}}t.matchPrefix(e,"a=extmap:").forEach(o=>{n.headerExtensions.push(t.parseExtmap(o))});const a=t.matchPrefix(e,"a=rtcp-fb:* ").map(t.parseRtcpFb);return n.codecs.forEach(o=>{a.forEach(c=>{o.rtcpFeedback.find(h=>h.type===c.type&&h.parameter===c.parameter)||o.rtcpFeedback.push(c)})}),n},t.writeRtpDescription=function(e,n){let s="";s+="m="+e+" ",s+=n.codecs.length>0?"9":"0",s+=" "+(n.profile||"UDP/TLS/RTP/SAVPF")+" ",s+=n.codecs.map(a=>a.preferredPayloadType!==void 0?a.preferredPayloadType:a.payloadType).join(" ")+`\r
`,s+=`c=IN IP4 0.0.0.0\r
`,s+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,n.codecs.forEach(a=>{s+=t.writeRtpMap(a),s+=t.writeFmtp(a),s+=t.writeRtcpFb(a)});let r=0;return n.codecs.forEach(a=>{a.maxptime>r&&(r=a.maxptime)}),r>0&&(s+="a=maxptime:"+r+`\r
`),n.headerExtensions&&n.headerExtensions.forEach(a=>{s+=t.writeExtmap(a)}),s},t.parseRtpEncodingParameters=function(e){const n=[],s=t.parseRtpParameters(e),r=s.fecMechanisms.indexOf("RED")!==-1,a=s.fecMechanisms.indexOf("ULPFEC")!==-1,o=t.matchPrefix(e,"a=ssrc:").map(f=>t.parseSsrcMedia(f)).filter(f=>f.attribute==="cname"),c=o.length>0&&o[0].ssrc;let l;const h=t.matchPrefix(e,"a=ssrc-group:FID").map(f=>f.substring(17).split(" ").map(g=>parseInt(g,10)));h.length>0&&h[0].length>1&&h[0][0]===c&&(l=h[0][1]),s.codecs.forEach(f=>{if(f.name.toUpperCase()==="RTX"&&f.parameters.apt){let d={ssrc:c,codecPayloadType:parseInt(f.parameters.apt,10)};c&&l&&(d.rtx={ssrc:l}),n.push(d),r&&(d=JSON.parse(JSON.stringify(d)),d.fec={ssrc:c,mechanism:a?"red+ulpfec":"red"},n.push(d))}}),n.length===0&&c&&n.push({ssrc:c});let u=t.matchPrefix(e,"b=");return u.length&&(u[0].indexOf("b=TIAS:")===0?u=parseInt(u[0].substring(7),10):u[0].indexOf("b=AS:")===0?u=parseInt(u[0].substring(5),10)*1e3*.95-50*40*8:u=void 0,n.forEach(f=>{f.maxBitrate=u})),n},t.parseRtcpParameters=function(e){const n={},s=t.matchPrefix(e,"a=ssrc:").map(o=>t.parseSsrcMedia(o)).filter(o=>o.attribute==="cname")[0];s&&(n.cname=s.value,n.ssrc=s.ssrc);const r=t.matchPrefix(e,"a=rtcp-rsize");n.reducedSize=r.length>0,n.compound=r.length===0;const a=t.matchPrefix(e,"a=rtcp-mux");return n.mux=a.length>0,n},t.writeRtcpParameters=function(e){let n="";return e.reducedSize&&(n+=`a=rtcp-rsize\r
`),e.mux&&(n+=`a=rtcp-mux\r
`),e.ssrc!==void 0&&e.cname&&(n+="a=ssrc:"+e.ssrc+" cname:"+e.cname+`\r
`),n},t.parseMsid=function(e){let n;const s=t.matchPrefix(e,"a=msid:");if(s.length===1)return n=s[0].substring(7).split(" "),{stream:n[0],track:n[1]};const r=t.matchPrefix(e,"a=ssrc:").map(a=>t.parseSsrcMedia(a)).filter(a=>a.attribute==="msid");if(r.length>0)return n=r[0].value.split(" "),{stream:n[0],track:n[1]}},t.parseSctpDescription=function(e){const n=t.parseMLine(e),s=t.matchPrefix(e,"a=max-message-size:");let r;s.length>0&&(r=parseInt(s[0].substring(19),10)),isNaN(r)&&(r=65536);const a=t.matchPrefix(e,"a=sctp-port:");if(a.length>0)return{port:parseInt(a[0].substring(12),10),protocol:n.fmt,maxMessageSize:r};const o=t.matchPrefix(e,"a=sctpmap:");if(o.length>0){const c=o[0].substring(10).split(" ");return{port:parseInt(c[0],10),protocol:c[1],maxMessageSize:r}}},t.writeSctpDescription=function(e,n){let s=[];return e.protocol!=="DTLS/SCTP"?s=["m="+e.kind+" 9 "+e.protocol+" "+n.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+n.port+`\r
`]:s=["m="+e.kind+" 9 "+e.protocol+" "+n.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+n.port+" "+n.protocol+` 65535\r
`],n.maxMessageSize!==void 0&&s.push("a=max-message-size:"+n.maxMessageSize+`\r
`),s.join("")},t.generateSessionId=function(){return Math.random().toString().substr(2,22)},t.writeSessionBoilerplate=function(e,n,s){let r;const a=n!==void 0?n:2;return e?r=e:r=t.generateSessionId(),`v=0\r
o=`+(s||"thisisadapterortc")+" "+r+" "+a+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`},t.getDirection=function(e,n){const s=t.splitLines(e);for(let r=0;r<s.length;r++)switch(s[r]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return s[r].substring(2)}return n?t.getDirection(n):"sendrecv"},t.getKind=function(e){return t.splitLines(e)[0].split(" ")[0].substring(2)},t.isRejected=function(e){return e.split(" ",2)[1]==="0"},t.parseMLine=function(e){const s=t.splitLines(e)[0].substring(2).split(" ");return{kind:s[0],port:parseInt(s[1],10),protocol:s[2],fmt:s.slice(3).join(" ")}},t.parseOLine=function(e){const s=t.matchPrefix(e,"o=")[0].substring(2).split(" ");return{username:s[0],sessionId:s[1],sessionVersion:parseInt(s[2],10),netType:s[3],addressType:s[4],address:s[5]}},t.isValidSDP=function(e){if(typeof e!="string"||e.length===0)return!1;const n=t.splitLines(e);for(let s=0;s<n.length;s++)if(n[s].length<2||n[s].charAt(1)!=="=")return!1;return!0},i.exports=t})(md);var gd=md.exports;const hs=Fv(gd),zv=Vd({__proto__:null,default:hs},[gd]);function Vr(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;const t=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){const s=new t(n),r=hs.parseCandidate(n.candidate);for(const a in r)a in s||Object.defineProperty(s,a,{value:r[a]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new t(n)},i.RTCIceCandidate.prototype=t.prototype,Ni(i,"icecandidate",e=>(e.candidate&&Object.defineProperty(e,"candidate",{value:new i.RTCIceCandidate(e.candidate),writable:"false"}),e))}function bc(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||Ni(i,"icecandidate",t=>{if(t.candidate){const e=hs.parseCandidate(t.candidate.candidate);e.type==="relay"&&(t.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[e.priority>>24])}return t})}function Wr(i,t){if(!i.RTCPeerConnection||t.browser==="chrome"&&t.version>102||t.browser==="firefox"&&t.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});const e=function(o){if(!o||!o.sdp)return!1;const c=hs.splitSections(o.sdp);return c.shift(),c.some(l=>{const h=hs.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},n=function(o){const c=o.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;const l=parseInt(c[1],10);return l!==l?-1:l},s=function(o){let c=65536;return t.browser==="firefox"&&(t.version<57?o===-1?c=16384:c=2147483637:t.version<60?c=t.version===57?65535:65536:c=2147483637),c},r=function(o,c){let l=65536;t.browser==="firefox"&&t.version===57&&(l=65535);const h=hs.matchPrefix(o.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):t.browser==="firefox"&&c!==-1&&(l=2147483637),l},a=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,t.browser==="chrome"&&t.version>=76){const{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(e(arguments[0])){const c=n(arguments[0]),l=s(c),h=r(arguments[0],c);let u;l===0&&h===0?u=Number.POSITIVE_INFINITY:l===0||h===0?u=Math.max(l,h):u=Math.min(l,h);const f={};Object.defineProperty(f,"maxMessageSize",{get(){return u}}),this._sctp=f}return a.apply(this,arguments)}}function $r(i,t){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||t.browser==="chrome"&&t.version>=149||t.browser==="firefox"&&t.version>60)return;function e(s,r){const a=s.send;s.send=function(){const c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return a.apply(s,arguments)}}const n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){const r=n.apply(this,arguments);return e(r,this),r},Ni(i,"datachannel",s=>(e(s.channel,s.target),s))}function Sc(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;const t=i.RTCPeerConnection.prototype;Object.defineProperty(t,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(t,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(e){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),e&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=e)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(e=>{const n=t[e];t[e]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{const r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;const a=new Event("connectionstatechange",s);r.dispatchEvent(a)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function Mc(i,t){if(!i.RTCPeerConnection||t.browser==="chrome"&&t.version>=71||t.browser==="safari"&&t._safariVersion>=13.1)return;const e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){const r=s.sdp.split(`
`).filter(a=>a.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&s instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return e.apply(this,arguments)}}function Xr(i,t){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;const e=i.RTCPeerConnection.prototype.addIceCandidate;!e||e.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(t.browser==="chrome"&&t.version<78||t.browser==="firefox"&&t.version<68||t.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():e.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function jr(i,t){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;const e=i.RTCPeerConnection.prototype.setLocalDescription;!e||e.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return e.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?e.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(a=>e.apply(this,[a]))})}const Gv=Object.freeze(Object.defineProperty({__proto__:null,removeExtmapAllowMixed:Mc,shimAddIceCandidateNullOrEmpty:Xr,shimConnectionState:Sc,shimMaxMessageSize:Wr,shimParameterlessSetLocalDescription:jr,shimRTCIceCandidate:Vr,shimRTCIceCandidateRelayProtocol:bc,shimSendThrowTypeError:$r},Symbol.toStringTag,{value:"Module"}));function Hv({window:i}={},t={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){const e=Xc,n=Ov(i),s={browserDetails:n,commonShim:Gv,extractVersion:Gs,disableLog:Uv,disableWarnings:Nv,sdp:zv};switch(n.browser){case"chrome":if(!Mh||!xc||!t.shimChrome)return e("Chrome shim is not included in this adapter release."),s;if(n.version===null)return e("Chrome shim can not determine version, not shimming."),s;e("adapter.js shimming chrome."),s.browserShim=Mh,Xr(i,n),jr(i),Gu(i,n),Hu(i),xc(i,n),Vu(i,n),ju(i,n),Wu(i),$u(i,n),qu(i,n),Vr(i),bc(i),Sc(i),Wr(i,n),$r(i,n),Mc(i,n);break;case"firefox":if(!Th||!yc||!t.shimFirefox)return e("Firefox shim is not included in this adapter release."),s;e("adapter.js shimming firefox."),s.browserShim=Th,Xr(i,n),jr(i),Ku(i,n),yc(i,n),Ju(i,n),Yu(i),td(i),Zu(i),Qu(i),ed(i),nd(i,n),id(i,n),sd(i,n),rd(i,n),Vr(i),Sc(i),Wr(i,n),$r(i,n);break;case"safari":if(!Eh||!t.shimSafari)return e("Safari shim is not included in this adapter release."),s;e("adapter.js shimming safari."),s.browserShim=Eh,Xr(i,n),jr(i),ud(i),fd(i),cd(i),ad(i),od(i),dd(i),ld(i),pd(i),Vr(i),bc(i),Wr(i,n),$r(i,n),Mc(i,n);break;default:e("Unsupported browser!");break}return s}const wh=Hv({window:typeof window>"u"?void 0:window});function Oi(i,t,e,n){Object.defineProperty(i,t,{get:e,set:n,enumerable:!0,configurable:!0})}class vd{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=t=>{const e=[],n=t.byteLength,s=Math.ceil(n/this.chunkedMTU);let r=0,a=0;for(;a<n;){const o=Math.min(n,a+this.chunkedMTU),c=t.slice(a,o),l={__peerData:this._dataCount,n:r,data:c,total:s};e.push(l),a=o,r++}return this._dataCount++,e}}}function Vv(i){let t=0;for(const s of i)t+=s.byteLength;const e=new Uint8Array(t);let n=0;for(const s of i)e.set(s,n),n+=s.byteLength;return e}const uo=wh.default||wh,Os=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){const i=this.getBrowser(),t=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?t>=this.minChromeVersion:i==="firefox"?t>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&t>=this.minSafariVersion:!1:!1}getBrowser(){return uo.browserDetails.browser}getVersion(){return uo.browserDetails.version||0}isUnifiedPlanSupported(){const i=this.getBrowser(),t=uo.browserDetails.version||0;if(i==="chrome"&&t<this.minChromeVersion)return!1;if(i==="firefox"&&t>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let e,n=!1;try{e=new RTCPeerConnection,e.addTransceiver("audio"),n=!0}catch{}finally{e&&e.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},Wv=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),_d=()=>Math.random().toString(36).slice(2),Ch={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"};class $v extends vd{noop(){}blobToArrayBuffer(t,e){const n=new FileReader;return n.onload=function(s){s.target&&e(s.target.result)},n.readAsArrayBuffer(t),n}binaryStringToArrayBuffer(t){const e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n)&255;return e.buffer}isSecure(){return location.protocol==="https:"}constructor(...t){super(...t),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Ch,this.browser=Os.getBrowser(),this.browserVersion=Os.getVersion(),this.pack=Ou,this.unpack=Nu,this.supports=function(){const e={browser:Os.isBrowserSupported(),webRTC:Os.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!e.webRTC)return e;let n;try{n=new RTCPeerConnection(Ch),e.audioVideo=!0;let s;try{s=n.createDataChannel("_PEERJSTEST",{ordered:!0}),e.data=!0,e.reliable=!!s.ordered;try{s.binaryType="blob",e.binaryBlob=!Os.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{n&&n.close()}return e}(),this.validateId=Wv,this.randomToken=_d}}const tn=new $v,Xv="PeerJS: ";class jv{get logLevel(){return this._logLevel}set logLevel(t){this._logLevel=t}log(...t){this._logLevel>=3&&this._print(3,...t)}warn(...t){this._logLevel>=2&&this._print(2,...t)}error(...t){this._logLevel>=1&&this._print(1,...t)}setLogFunction(t){this._print=t}_print(t,...e){const n=[Xv,...e];for(const s in n)n[s]instanceof Error&&(n[s]="("+n[s].name+") "+n[s].message);t>=3?console.log(...n):t>=2?console.warn("WARNING",...n):t>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}}var xt=new jv,qc={},qv=Object.prototype.hasOwnProperty,Ye="~";function qs(){}Object.create&&(qs.prototype=Object.create(null),new qs().__proto__||(Ye=!1));function Kv(i,t,e){this.fn=i,this.context=t,this.once=e||!1}function xd(i,t,e,n,s){if(typeof e!="function")throw new TypeError("The listener must be a function");var r=new Kv(e,n||i,s),a=Ye?Ye+t:t;return i._events[a]?i._events[a].fn?i._events[a]=[i._events[a],r]:i._events[a].push(r):(i._events[a]=r,i._eventsCount++),i}function qr(i,t){--i._eventsCount===0?i._events=new qs:delete i._events[t]}function He(){this._events=new qs,this._eventsCount=0}He.prototype.eventNames=function(){var t=[],e,n;if(this._eventsCount===0)return t;for(n in e=this._events)qv.call(e,n)&&t.push(Ye?n.slice(1):n);return Object.getOwnPropertySymbols?t.concat(Object.getOwnPropertySymbols(e)):t};He.prototype.listeners=function(t){var e=Ye?Ye+t:t,n=this._events[e];if(!n)return[];if(n.fn)return[n.fn];for(var s=0,r=n.length,a=new Array(r);s<r;s++)a[s]=n[s].fn;return a};He.prototype.listenerCount=function(t){var e=Ye?Ye+t:t,n=this._events[e];return n?n.fn?1:n.length:0};He.prototype.emit=function(t,e,n,s,r,a){var o=Ye?Ye+t:t;if(!this._events[o])return!1;var c=this._events[o],l=arguments.length,h,u;if(c.fn){switch(c.once&&this.removeListener(t,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,e),!0;case 3:return c.fn.call(c.context,e,n),!0;case 4:return c.fn.call(c.context,e,n,s),!0;case 5:return c.fn.call(c.context,e,n,s,r),!0;case 6:return c.fn.call(c.context,e,n,s,r,a),!0}for(u=1,h=new Array(l-1);u<l;u++)h[u-1]=arguments[u];c.fn.apply(c.context,h)}else{var f=c.length,d;for(u=0;u<f;u++)switch(c[u].once&&this.removeListener(t,c[u].fn,void 0,!0),l){case 1:c[u].fn.call(c[u].context);break;case 2:c[u].fn.call(c[u].context,e);break;case 3:c[u].fn.call(c[u].context,e,n);break;case 4:c[u].fn.call(c[u].context,e,n,s);break;default:if(!h)for(d=1,h=new Array(l-1);d<l;d++)h[d-1]=arguments[d];c[u].fn.apply(c[u].context,h)}}return!0};He.prototype.on=function(t,e,n){return xd(this,t,e,n,!1)};He.prototype.once=function(t,e,n){return xd(this,t,e,n,!0)};He.prototype.removeListener=function(t,e,n,s){var r=Ye?Ye+t:t;if(!this._events[r])return this;if(!e)return qr(this,r),this;var a=this._events[r];if(a.fn)a.fn===e&&(!s||a.once)&&(!n||a.context===n)&&qr(this,r);else{for(var o=0,c=[],l=a.length;o<l;o++)(a[o].fn!==e||s&&!a[o].once||n&&a[o].context!==n)&&c.push(a[o]);c.length?this._events[r]=c.length===1?c[0]:c:qr(this,r)}return this};He.prototype.removeAllListeners=function(t){var e;return t?(e=Ye?Ye+t:t,this._events[e]&&qr(this,e)):(this._events=new qs,this._eventsCount=0),this};He.prototype.off=He.prototype.removeListener;He.prototype.addListener=He.prototype.on;He.prefixed=Ye;He.EventEmitter=He;qc=He;var Bi={};Oi(Bi,"ConnectionType",()=>ai);Oi(Bi,"PeerErrorType",()=>Me);Oi(Bi,"BaseConnectionErrorType",()=>Tc);Oi(Bi,"DataConnectionErrorType",()=>Kc);Oi(Bi,"SerializationType",()=>Sa);Oi(Bi,"SocketEventType",()=>ri);Oi(Bi,"ServerMessageType",()=>Fe);var ai=function(i){return i.Data="data",i.Media="media",i}({}),Me=function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i}({}),Tc=function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i}({}),Kc=function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i}({}),Sa=function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i}({}),ri=function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i}({}),Fe=function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i}({});const yd="1.5.5";class Yv extends qc.EventEmitter{constructor(t,e,n,s,r,a=5e3){super(),this.pingInterval=a,this._disconnected=!0,this._messagesQueue=[];const o=t?"wss://":"ws://";this._baseUrl=o+e+":"+n+s+"peerjs?key="+r}start(t,e){this._id=t;const n=`${this._baseUrl}&id=${t}&token=${e}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+yd),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),xt.log("Server message received:",r)}catch{xt.log("Invalid server message",s.data);return}this.emit(ri.Message,r)},this._socket.onclose=s=>{this._disconnected||(xt.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(ri.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),xt.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){xt.log("Cannot send heartbeat, because socket closed");return}const t=JSON.stringify({type:Fe.Heartbeat});this._socket.send(t),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){const t=[...this._messagesQueue];this._messagesQueue=[];for(const e of t)this.send(e)}send(t){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(t);return}if(!t.type){this.emit(ri.Error,"Invalid message");return}if(!this._wsOpen())return;const e=JSON.stringify(t);this._socket.send(e)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}}class bd{constructor(t){this.connection=t}startConnection(t){const e=this._startPeerConnection();if(this.connection.peerConnection=e,this.connection.type===ai.Media&&t._stream&&this._addTracksToConnection(t._stream,e),t.originator){const n=this.connection,s={ordered:!!t.reliable},r=e.createDataChannel(n.label,s);n._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",t.sdp)}_startPeerConnection(){xt.log("Creating RTCPeerConnection.");const t=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(t),t}_setupListeners(t){const e=this.connection.peer,n=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;xt.log("Listening for ICE candidates."),t.onicecandidate=a=>{!a.candidate||!a.candidate.candidate||(xt.log(`Received ICE candidates for ${e}:`,a.candidate),r.socket.send({type:Fe.Candidate,payload:{candidate:a.candidate,type:s,connectionId:n},dst:e}))},t.oniceconnectionstatechange=()=>{switch(t.iceConnectionState){case"failed":xt.log("iceConnectionState is failed, closing connections to "+e),this.connection.emitError(Tc.NegotiationFailed,"Negotiation of connection to "+e+" failed."),this.connection.close();break;case"closed":xt.log("iceConnectionState is closed, closing connections to "+e),this.connection.emitError(Tc.ConnectionClosed,"Connection to "+e+" closed."),this.connection.close();break;case"disconnected":xt.log("iceConnectionState changed to disconnected on the connection with "+e);break;case"completed":t.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",t.iceConnectionState)},xt.log("Listening for data channel"),t.ondatachannel=a=>{xt.log("Received data channel");const o=a.channel;r.getConnection(e,n)._initializeDataChannel(o)},xt.log("Listening for remote stream"),t.ontrack=a=>{xt.log("Received remote stream");const o=a.streams[0],c=r.getConnection(e,n);if(c.type===ai.Media){const l=c;this._addStreamToMediaConnection(o,l)}}}cleanup(){xt.log("Cleaning up PeerConnection to "+this.connection.peer);const t=this.connection.peerConnection;if(!t)return;this.connection.peerConnection=null,t.onicecandidate=t.oniceconnectionstatechange=t.ondatachannel=t.ontrack=()=>{};const e=t.signalingState!=="closed";let n=!1;const s=this.connection.dataChannel;s&&(n=!!s.readyState&&s.readyState!=="closed"),(e||n)&&t.close()}async _makeOffer(){const t=this.connection.peerConnection,e=this.connection.provider;try{const n=await t.createOffer(this.connection.options.constraints);xt.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await t.setLocalDescription(n),xt.log("Set localDescription:",n,`for:${this.connection.peer}`);let s={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===ai.Data){const r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}e.socket.send({type:Fe.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(e.emitError(Me.WebRTC,s),xt.log("Failed to setLocalDescription, ",s))}}catch(n){e.emitError(Me.WebRTC,n),xt.log("Failed to createOffer, ",n)}}async _makeAnswer(){const t=this.connection.peerConnection,e=this.connection.provider;try{const n=await t.createAnswer();xt.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await t.setLocalDescription(n),xt.log("Set localDescription:",n,`for:${this.connection.peer}`),e.socket.send({type:Fe.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){e.emitError(Me.WebRTC,s),xt.log("Failed to setLocalDescription, ",s)}}catch(n){e.emitError(Me.WebRTC,n),xt.log("Failed to create answer, ",n)}}async handleSDP(t,e){e=new RTCSessionDescription(e);const n=this.connection.peerConnection,s=this.connection.provider;xt.log("Setting remote description",e);const r=this;try{await n.setRemoteDescription(e),xt.log(`Set remoteDescription:${t} for:${this.connection.peer}`),t==="OFFER"&&await r._makeAnswer()}catch(a){s.emitError(Me.WebRTC,a),xt.log("Failed to setRemoteDescription, ",a)}}async handleCandidate(t){xt.log("handleCandidate:",t);try{await this.connection.peerConnection.addIceCandidate(t),xt.log(`Added ICE candidate for:${this.connection.peer}`)}catch(e){this.connection.provider.emitError(Me.WebRTC,e),xt.log("Failed to handleCandidate, ",e)}}_addTracksToConnection(t,e){if(xt.log(`add tracks from stream ${t.id} to peer connection`),!e.addTrack)return xt.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");t.getTracks().forEach(n=>{e.addTrack(n,t)})}_addStreamToMediaConnection(t,e){xt.log(`add stream ${t.id} to media connection ${e.connectionId}`),e.addStream(t)}}class Sd extends qc.EventEmitter{emitError(t,e){xt.error("Error:",e),this.emit("error",new Jv(`${t}`,e))}}class Jv extends Error{constructor(t,e){typeof e=="string"?super(e):(super(),Object.assign(this,e)),this.type=t}}class Md extends Sd{get open(){return this._open}constructor(t,e,n){super(),this.peer=t,this.provider=e,this.options=n,this._open=!1,this.metadata=n.metadata}}class la extends Md{static#t=this.ID_PREFIX="mc_";get type(){return ai.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(t,e,n){super(t,e,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||la.ID_PREFIX+tn.randomToken(),this._negotiator=new bd(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{xt.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{xt.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(t){xt.log("Receiving stream",t),this._remoteStream=t,super.emit("stream",t)}handleMessage(t){const e=t.type,n=t.payload;switch(t.type){case Fe.Answer:this._negotiator.handleSDP(e,n.sdp),this._open=!0;break;case Fe.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:xt.warn(`Unrecognized message type:${e} from peer:${this.peer}`);break}}answer(t,e={}){if(this._localStream){xt.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=t,e&&e.sdpTransform&&(this.options.sdpTransform=e.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:t});const n=this.provider._getMessages(this.connectionId);for(const s of n)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}}class Zv{constructor(t){this._options=t}_buildRequest(t){const e=this._options.secure?"https":"http",{host:n,port:s,path:r,key:a}=this._options,o=new URL(`${e}://${n}:${s}${r}${a}/${t}`);return o.searchParams.set("ts",`${Date.now()}${Math.random()}`),o.searchParams.set("version",yd),fetch(o.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{const t=await this._buildRequest("id");if(t.status!==200)throw new Error(`Error. Status:${t.status}`);return t.text()}catch(t){xt.error("Error retrieving ID",t);let e="";throw this._options.path==="/"&&this._options.host!==tn.CLOUD_HOST&&(e=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+e)}}async listAllPeers(){try{const t=await this._buildRequest("peers");if(t.status!==200){if(t.status===401){let e="";throw this._options.host===tn.CLOUD_HOST?e="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":e="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+e)}throw new Error(`Error. Status:${t.status}`)}return t.json()}catch(t){throw xt.error("Error retrieving list peers",t),new Error("Could not get list peers from the server."+t)}}}class ha extends Md{static#t=this.ID_PREFIX="dc_";static#e=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return ai.Data}constructor(t,e,n){super(t,e,n),this.connectionId=this.options.connectionId||ha.ID_PREFIX+_d(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new bd(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{xt.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=e=>{xt.log(`DC#${this.connectionId} dc onmessage:`,e.data)},this.dataChannel.onclose=()=>{xt.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(t){if(t?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(t,e=!1){if(!this.open){this.emitError(Kc.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(t,e)}async handleMessage(t){const e=t.payload;switch(t.type){case Fe.Answer:await this._negotiator.handleSDP(t.type,e.sdp);break;case Fe.Candidate:await this._negotiator.handleCandidate(e.candidate);break;default:xt.warn("Unrecognized message type:",t.type,"from peer:",this.peer);break}}}class Yc extends ha{get bufferSize(){return this._bufferSize}_initializeDataChannel(t){super._initializeDataChannel(t),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",e=>this._handleDataMessage(e))}_bufferedSend(t){(this._buffering||!this._trySend(t))&&(this._buffer.push(t),this._bufferSize=this._buffer.length)}_trySend(t){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>ha.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(t)}catch(e){return xt.error(`DC#:${this.connectionId} Error when sending:`,e),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;const t=this._buffer[0];this._trySend(t)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(t){if(t?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...t){super(...t),this._buffer=[],this._bufferSize=0,this._buffering=!1}}class fo extends Yc{close(t){super.close(t),this._chunkedData={}}constructor(t,e,n){super(t,e,n),this.chunker=new vd,this.serialization=Sa.Binary,this._chunkedData={}}_handleDataMessage({data:t}){const e=Nu(t),n=e.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(e);return}this.emit("data",e)}_handleChunk(t){const e=t.__peerData,n=this._chunkedData[e]||{data:[],count:0,total:t.total};if(n.data[t.n]=new Uint8Array(t.data),n.count++,this._chunkedData[e]=n,n.total===n.count){delete this._chunkedData[e];const s=Vv(n.data);this._handleDataMessage({data:s})}}_send(t,e){const n=Ou(t);if(n instanceof Promise)return this._send_blob(n);if(!e&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(t){const e=await t;if(e.byteLength>this.chunker.chunkedMTU){this._sendChunks(e);return}this._bufferedSend(e)}_sendChunks(t){const e=this.chunker.chunk(t);xt.log(`DC#${this.connectionId} Try to send ${e.length} chunks...`);for(const n of e)this.send(n,!0)}}class Qv extends Yc{_handleDataMessage({data:t}){super.emit("data",t)}_send(t,e){this._bufferedSend(t)}constructor(...t){super(...t),this.serialization=Sa.None}}class t_ extends Yc{_handleDataMessage({data:t}){const e=this.parse(this.decoder.decode(t)),n=e.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",e)}_send(t,e){const n=this.encoder.encode(this.stringify(t));if(n.byteLength>=tn.chunkedMTU){this.emitError(Kc.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...t){super(...t),this.serialization=Sa.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}}class Jc extends Sd{static#t=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){const t=Object.create(null);for(const[e,n]of this._connections)t[e]=n;return t}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(t,e){super(),this._serializers={raw:Qv,json:t_,binary:fo,"binary-utf8":fo,default:fo},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(t&&t.constructor==Object?e=t:t&&(n=t.toString()),e={debug:0,host:tn.CLOUD_HOST,port:tn.CLOUD_PORT,path:"/",key:Jc.DEFAULT_KEY,token:tn.randomToken(),config:tn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...e},this._options=e,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==tn.CLOUD_HOST?this._options.secure=tn.isSecure():this._options.host==tn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&xt.setLogFunction(this._options.logFunction),xt.logLevel=this._options.debug||0,this._api=new Zv(e),this._socket=this._createServerConnection(),!tn.supports.audioVideo&&!tn.supports.data){this._delayedAbort(Me.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!tn.validateId(n)){this._delayedAbort(Me.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(Me.ServerError,s))}_createServerConnection(){const t=new Yv(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return t.on(ri.Message,e=>{this._handleMessage(e)}),t.on(ri.Error,e=>{this._abort(Me.SocketError,e)}),t.on(ri.Disconnected,()=>{this.disconnected||(this.emitError(Me.Network,"Lost connection to server."),this.disconnect())}),t.on(ri.Close,()=>{this.disconnected||this._abort(Me.SocketClosed,"Underlying socket is already closed.")}),t}_initialize(t){this._id=t,this.socket.start(t,this._options.token)}_handleMessage(t){const e=t.type,n=t.payload,s=t.src;switch(e){case Fe.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case Fe.Error:this._abort(Me.ServerError,n.msg);break;case Fe.IdTaken:this._abort(Me.UnavailableID,`ID "${this.id}" is taken`);break;case Fe.InvalidKey:this._abort(Me.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case Fe.Leave:xt.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case Fe.Expire:this.emitError(Me.PeerUnavailable,`Could not connect to peer ${s}`);break;case Fe.Offer:{const r=n.connectionId;let a=this.getConnection(s,r);if(a&&(a.close(),xt.warn(`Offer received for existing Connection ID:${r}`)),n.type===ai.Media){const c=new la(s,this,{connectionId:r,_payload:n,metadata:n.metadata});a=c,this._addConnection(s,a),this.emit("call",c)}else if(n.type===ai.Data){const c=new this._serializers[n.serialization](s,this,{connectionId:r,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});a=c,this._addConnection(s,a),this.emit("connection",c)}else{xt.warn(`Received malformed connection type:${n.type}`);return}const o=this._getMessages(r);for(const c of o)a.handleMessage(c);break}default:{if(!n){xt.warn(`You received a malformed message from ${s} of type ${e}`);return}const r=n.connectionId,a=this.getConnection(s,r);a&&a.peerConnection?a.handleMessage(t):r?this._storeMessage(r,t):xt.warn("You received an unrecognized message:",t);break}}}_storeMessage(t,e){this._lostMessages.has(t)||this._lostMessages.set(t,[]),this._lostMessages.get(t).push(e)}_getMessages(t){const e=this._lostMessages.get(t);return e?(this._lostMessages.delete(t),e):[]}connect(t,e={}){if(e={serialization:"default",...e},this.disconnected){xt.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Me.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}const n=new this._serializers[e.serialization](t,this,e);return this._addConnection(t,n),n}call(t,e,n={}){if(this.disconnected){xt.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Me.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!e){xt.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}const s=new la(t,this,{...n,_stream:e});return this._addConnection(t,s),s}_addConnection(t,e){xt.log(`add connection ${e.type}:${e.connectionId} to peerId:${t}`),this._connections.has(t)||this._connections.set(t,[]),this._connections.get(t).push(e)}_removeConnection(t){const e=this._connections.get(t.peer);if(e){const n=e.indexOf(t);n!==-1&&e.splice(n,1)}this._lostMessages.delete(t.connectionId)}getConnection(t,e){const n=this._connections.get(t);if(!n)return null;for(const s of n)if(s.connectionId===e)return s;return null}_delayedAbort(t,e){setTimeout(()=>{this._abort(t,e)},0)}_abort(t,e){xt.error("Aborting!"),this.emitError(t,e),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(xt.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(const t of this._connections.keys())this._cleanupPeer(t),this._connections.delete(t);this.socket.removeAllListeners()}_cleanupPeer(t){const e=this._connections.get(t);if(e)for(const n of e)n.close()}disconnect(){if(this.disconnected)return;const t=this.id;xt.log(`Disconnect peer with ID:${t}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=t,this._id=null,this.emit("disconnected",t)}reconnect(){if(this.disconnected&&!this.destroyed)xt.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)xt.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(t=e=>{}){this._api.listAllPeers().then(e=>t(e)).catch(e=>this._abort(Me.ServerError,e))}}var Ah=Jc;const qe={physicist:{id:"physicist",codeName:"DR. ARIS",title:"Fisikawan Kuantum",colorHex:8373478,cssColor:"#7fc4e6",skills:[{id:"scan",name:"Chrono-Scanner",desc:"Gelombang 28 m yang menandai misi, arsip, dan monster menembus dinding.",batteryCost:8,cooldownSec:8},{id:"blink",name:"Langkah Fase",desc:"Melesat 8 m ke arah pandangan dalam sekejap.",batteryCost:10,cooldownSec:9}],passiveDesc:"Distorsi waktu berkurang 35%",startItems:["scanner","crystal"],maxBattery:100,maxStamina:100},engineer:{id:"engineer",codeName:"IR. MAYA",title:"Teknisi Lapangan",colorHex:15763786,cssColor:"#f0894a",skills:[{id:"overcharge",name:"Plasma Overcharge",desc:"Mengisi 28 baterai untukmu dan rekan dalam radius 7 m.",batteryCost:0,cooldownSec:24},{id:"tesla",name:"Menara Tesla",desc:"Memasang menara yang menyetrum monster di radius 7 m selama 15 detik.",batteryCost:22,cooldownSec:26}],passiveDesc:"Memperbaiki 2x lebih cepat, baterai 125",startItems:["crowbar","battery"],maxBattery:125,maxStamina:100},biochemist:{id:"biochemist",codeName:"DR. SARI",title:"Ahli Biokimia",colorHex:9423226,cssColor:"#8fc97a",skills:[{id:"medmist",name:"Kabut Medis",desc:"Memulihkan 38 nyawa tim, membersihkan spora, dan membangunkan yang tumbang.",batteryCost:14,cooldownSec:16},{id:"cloak",name:"Kamuflase Spora",desc:"Kamu dan rekan di dekatmu tak terdeteksi monster selama 7 detik.",batteryCost:16,cooldownSec:24}],passiveDesc:"Kebal spora, membangunkan rekan 2,5x lebih cepat",startItems:["medkit","jamu"],maxBattery:100,maxStamina:105},archivist:{id:"archivist",codeName:"RAKA",title:"Arsiparis",colorHex:15252564,cssColor:"#e8bc54",skills:[{id:"decoy",name:"Hologram Umpan",desc:"Memasang kembaran hologram yang memancing semua monster selama 10 detik.",batteryCost:10,cooldownSec:14},{id:"rewind",name:"Putar Balik",desc:"Kembali ke posisi dan nyawamu 4 detik yang lalu.",batteryCost:14,cooldownSec:18}],passiveDesc:"Meretas 2x lebih cepat, bisa membaca petunjuk puzzle",startItems:["petasan","flare"],maxBattery:100,maxStamina:100},security:{id:"security",codeName:"BIMA",title:"Pengawal Recon",colorHex:14836812,cssColor:"#e2644c",skills:[{id:"emp",name:"Ledakan EMP",desc:"Melumpuhkan monster 5 detik dalam radius 9 m dan mementalkan Stalker.",batteryCost:18,cooldownSec:15},{id:"shield",name:"Tameng Kinetik",desc:"Menahan semua serangan selama 5 detik. Monster yang menyentuhmu terpental.",batteryCost:16,cooldownSec:22}],passiveDesc:"Stamina 30% lebih besar",startItems:["emp","kopi"],maxBattery:100,maxStamina:130}},Zc=["physicist","engineer","biochemist","archivist","security"],Ph="zp-bulaksumur-2345-room-",Rh="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";class kh{mode="none";localId="local-host";roomCode="SOLO";peer=null;hostConn=null;clientConns=new Map;onMessage=null;onClientDisconnect=null;onHostDisconnected=null;randomCode(){let t="";for(let e=0;e<4;e++)t+=Rh[Math.floor(Math.random()*Rh.length)];return t}getIceConfig(){return{iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun1.l.google.com:19302"}]}}startSolo(){this.shutdown(),this.mode="solo",this.localId="solo-host",this.roomCode="SOLO"}async startHost(){return this.shutdown(),this.mode="host",new Promise((t,e)=>{let n=0;const s=()=>{n++;const r=this.randomCode(),a=Ph+r,o=new Ah(a,{debug:0,config:this.getIceConfig()});o.on("open",()=>{this.peer=o,this.localId="host",this.roomCode=`UGM-${r}`,this.bindHostEvents(o),t(this.roomCode)}),o.on("error",c=>{c.type==="unavailable-id"&&n<5?(o.destroy(),s()):this.peer||(o.destroy(),e(new Error(`Gagal membuka sinyal PeerJS: ${c.type}`)))})};s()})}bindHostEvents(t){t.on("connection",e=>{const n=e.peer;e.on("open",()=>{if(this.clientConns.size>=4){e.send({type:"JOIN_REJECT",reason:"Room ekspedisi penuh (Maksimal 5 Ilmuwan)."}),setTimeout(()=>e.close(),250);return}this.clientConns.set(n,e)}),e.on("data",s=>{s&&typeof s=="object"&&"type"in s&&this.onMessage?.(n,s)}),e.on("close",()=>{this.clientConns.has(n)&&(this.clientConns.delete(n),this.onClientDisconnect?.(n))}),e.on("error",()=>{this.clientConns.has(n)&&(this.clientConns.delete(n),this.onClientDisconnect?.(n))})})}async joinRoom(t,e,n){this.shutdown(),this.mode="client";const s=t.toUpperCase().replace(/[^A-Z0-9]/g,"").replace(/^UGM/,"");if(s.length!==4)throw new Error("Kode room harus 4 karakter (contoh: UGM-K7M9 atau K7M9).");const r=Ph+s;return this.roomCode=`UGM-${s}`,new Promise((a,o)=>{let c=!1;const l=new Ah({debug:0,config:this.getIceConfig()}),h=window.setTimeout(()=>{c||(c=!0,this.shutdown(),o(new Error("Waktu koneksi habis. Pastikan kode UGM-XXXX benar dan Host sedang membuka lobby.")))},1e4);l.on("open",u=>{this.peer=l,this.localId=u;const f=l.connect(r,{reliable:!0});f.on("open",()=>{this.hostConn=f,f.send({type:"JOIN_REQ",name:e,preferredRole:n})}),f.on("data",d=>{if(!d||typeof d!="object"||!("type"in d))return;const g=d;if(g.type==="JOIN_REJECT"){c||(c=!0,clearTimeout(h),this.shutdown(),o(new Error(g.reason)));return}g.type==="LOBBY_STATE"&&!c&&(c=!0,clearTimeout(h),a()),this.onMessage?.("host",g)}),f.on("close",()=>{this.mode==="client"&&this.onHostDisconnected?.("Sinyal Host terputus.")})}),l.on("error",u=>{c||(c=!0,clearTimeout(h),this.shutdown(),o(new Error(`Koneksi gagal (${u.type}). Cek kode room Host.`)))})})}sendToHost(t){this.mode==="host"||this.mode==="solo"?this.onMessage?.(this.localId,t):this.mode==="client"&&this.hostConn?.open&&this.hostConn.send(t)}broadcastFromHost(t){if(this.mode==="host")for(const e of this.clientConns.values())e.open&&e.send(t)}sendToClient(t,e){const n=this.clientConns.get(t);n?.open&&n.send(e)}static pickFreeRole(t,e){const n=new Set(t.map(s=>s.role));if(!n.has(e))return e;for(const s of Zc)if(!n.has(s))return s;return e}shutdown(){for(const t of this.clientConns.values())try{t.close()}catch{}if(this.clientConns.clear(),this.hostConn){try{this.hostConn.close()}catch{}this.hostConn=null}if(this.peer){try{this.peer.destroy()}catch{}this.peer=null}this.mode="none"}}function ua(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new me;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=Lh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][f]);const g=Lh(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Lh(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new Ge(a,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){const v=h.getComponent(f,g);o.setComponent(f+u,g,v)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const Bs=new A;function gn(i,t,e,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Bs.copy(t),Bs[n]=0,Bs.normalize();const l=.5*a/(a+o),h=1-Bs.angleTo(i)/c;return Math.sign(Bs[e])===1?h*l:o/(a+o)+l+l*(1-h)}class e_ extends rn{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const o=new A,c=new A,l=new A(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,g=new A,v=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(o.fromArray(h,m),c.copy(o),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),h[m+0]=l.x*Math.sign(o.x)+c.x*r,h[m+1]=l.y*Math.sign(o.y)+c.y*r,h[m+2]=l.z*Math.sign(o.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/d)){case 0:g.set(1,0,0),f[p+0]=gn(g,c,"z","y",r,n),f[p+1]=1-gn(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),f[p+0]=1-gn(g,c,"z","y",r,n),f[p+1]=1-gn(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),f[p+0]=1-gn(g,c,"x","z",r,t),f[p+1]=gn(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),f[p+0]=1-gn(g,c,"x","z",r,t),f[p+1]=1-gn(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),f[p+0]=1-gn(g,c,"x","y",r,t),f[p+1]=1-gn(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),f[p+0]=gn(g,c,"x","y",r,t),f[p+1]=1-gn(g,c,"y","x",r,e);break}}}const da={senja:{indoor:!1,zenith:2835560,mid:9075348,horizon:15769706,glow:16747068,glowStrength:1.5,sunDir:[-.86,.2,.34],sunColor:16754275,sunIntensity:4.6,sunDisc:1,hemiSky:9413580,hemiGround:7031866,hemiIntensity:.75,envIntensity:.6,fogColor:11569792,fogSun:16754278,fogDensity:.0088,fogHeight:.045,stars:.03,lava:.7,cloudCover:.5,merapiAzimuth:-.6,merapiHeight:.27,ash:.55,ashTint:10129288,exposure:.92,shadowTint:2375786,highlightTint:16767400,saturation:1.08,embers:0,godrays:.5},jamBiru:{indoor:!1,zenith:1321290,mid:4155015,horizon:13215118,glow:16750176,glowStrength:.8,sunDir:[-.8,.3,-.42],sunColor:11127026,sunIntensity:2.3,sunDisc:0,hemiSky:8366276,hemiGround:5925456,hemiIntensity:1.5,envIntensity:.8,fogColor:5929092,fogSun:12757912,fogDensity:.0165,fogHeight:.11,stars:.35,lava:.8,cloudCover:.42,merapiAzimuth:.35,merapiHeight:.26,ash:.22,ashTint:8359050,exposure:.98,shadowTint:1194572,highlightTint:15134940,saturation:1.05,embers:0,godrays:.25},basement:{indoor:!0,zenith:2106926,mid:2765114,horizon:3815992,glow:16756838,glowStrength:.2,sunDir:[.2,.9,.2],sunColor:16777215,sunIntensity:0,sunDisc:0,hemiSky:8098728,hemiGround:3879722,hemiIntensity:.85,envIntensity:.55,fogColor:1448736,fogSun:1448736,fogDensity:.017,fogHeight:0,stars:0,lava:0,cloudCover:0,merapiAzimuth:0,merapiHeight:0,ash:.12,ashTint:7301730,exposure:1.08,shadowTint:1388608,highlightTint:16769716,saturation:1,embers:0,godrays:0},malamTugu:{indoor:!1,zenith:1318206,mid:4998248,horizon:14715e3,glow:16743004,glowStrength:1,sunDir:[-.72,.42,.5],sunColor:12763364,sunIntensity:1.7,sunDisc:0,hemiSky:9212076,hemiGround:6048324,hemiIntensity:1,envIntensity:.35,fogColor:6048866,fogSun:11826798,fogDensity:.0085,fogHeight:.05,stars:1,lava:1.2,cloudCover:.4,merapiAzimuth:0,merapiHeight:.25,ash:.4,ashTint:9207952,exposure:1.02,shadowTint:1714764,highlightTint:16769216,saturation:1,embers:.15,godrays:0},erupsi:{indoor:!1,zenith:1708054,mid:4992560,horizon:13593148,glow:16734754,glowStrength:.95,sunDir:[-.5,.42,-.74],sunColor:16751202,sunIntensity:2.6,sunDisc:0,hemiSky:9998478,hemiGround:5126708,hemiIntensity:.85,envIntensity:.3,fogColor:6044726,fogSun:11558972,fogDensity:.0105,fogHeight:.04,stars:0,lava:3,cloudCover:.72,merapiAzimuth:-.62,merapiHeight:.33,ash:.7,ashTint:7299678,exposure:1,shadowTint:1977408,highlightTint:16763024,saturation:.98,embers:1,godrays:0}},Ec={1:"senja",2:"jamBiru",3:"basement",4:"malamTugu",5:"erupsi"},Ie={uSunDir:{value:new A(0,1,0)},uFogSun:{value:new Tt},uFogHeight:{value:0},uAsh:{value:0},uAshTint:{value:new Tt},uTime:{value:0}},n_=`
  varying vec3 vDir;
  uniform vec3 uZenith, uMid, uHorizon, uGlow, uSun, uFog;
  uniform vec3 uSunDir;
  uniform float uGlowStrength, uSunDisc, uStars, uLava, uCover, uTime, uMerapiAz, uMerapiH, uIndoor;

  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float a = 0.5, s = 0.0;
    for (int i = 0; i < 5; i++) { s += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= 0.5; }
    return s;
  }
  float ridge(float az, float seed) { return fbm(vec2(az * 9.0 + seed, seed)) - 0.5; }

  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    vec3 col = mix(uHorizon, uMid, smoothstep(-0.02, 0.26, h));
    col = mix(col, uZenith, smoothstep(0.14, 0.75, h));
    if (uIndoor > 0.5) { gl_FragColor = vec4(mix(col, uGlow, 0.25 * smoothstep(0.7, 1.0, h)), 1.0); return; }

    vec2 sunFlat = normalize(uSunDir.xz);
    float toSun = max(dot(normalize(d.xz + 1e-5), sunFlat), 0.0);
    float sunAmt = max(dot(d, normalize(uSunDir)), 0.0);
    col += uGlow * uGlowStrength * (pow(toSun, 3.0) * exp(-max(h, 0.0) * 5.5) * 0.55 + pow(sunAmt, 14.0) * 0.4);

    // Stars sit behind everything else.
    vec2 sp = d.xz / (1.0 + abs(d.y)) * 190.0;
    float st = hash(floor(sp));
    float tw = 0.7 + 0.3 * sin(uTime * 2.0 + st * 90.0);
    col += vec3(0.9, 0.93, 1.0) * step(0.9935, st) * smoothstep(0.45, 0.0, length(fract(sp) - 0.5)) * tw * uStars * smoothstep(0.08, 0.4, h);

    // Sun disc
    float disc = smoothstep(0.9988, 0.9994, sunAmt);
    col += uSun * disc * 14.0 * uSunDisc + uSun * pow(sunAmt, 220.0) * 1.6 * uSunDisc;

    // Long, wind-combed ash clouds
    if (h > 0.0) {
      vec2 cp = d.xz / (h + 0.16);
      cp = mat2(0.92, 0.39, -0.39, 0.92) * cp;
      cp.x *= 0.42;
      float c = fbm(cp * 1.7 + vec2(uTime * 0.006, 0.0));
      c = smoothstep(1.0 - uCover - 0.16, 1.0 - uCover + 0.3, c + 0.1 * fbm(cp * 6.0));
      float lit = fbm(cp * 1.7 + sunFlat * 0.16 + vec2(uTime * 0.006, 0.0));
      vec3 cloudShade = mix(uMid * 0.55, uZenith * 0.8, 0.45);
      vec3 cloudLit = mix(uHorizon, uGlow, 0.45) * (0.6 + 0.9 * toSun * uGlowStrength);
      vec3 cc = mix(cloudLit, cloudShade, smoothstep(0.32, 0.68, lit));
      col = mix(col, cc, c * smoothstep(0.015, 0.16, h) * 0.85);
    }

    // ---- Gunung Merapi -------------------------------------------------
    float az = atan(d.x, -d.z) - uMerapiAz;
    az = mod(az + 3.14159265, 6.2831853) - 3.14159265;
    float a = abs(az + 0.012);
    float cone = uMerapiH * (0.86 * exp(-a * 4.1) + 0.2 * exp(-a * 1.3));
    cone = min(cone, uMerapiH * (0.965 + 0.12 * az)) + ridge(az, 3.0) * 0.022 * smoothstep(0.0, 0.25, a);
    // Merbabu, lower and hazier behind the western flank
    float b = abs(az + 0.62);
    float hills = uMerapiH * 0.42 * exp(-b * b * 7.0) + 0.022 + ridge(az, 11.0) * 0.045;

    // Plume: rises from the summit and is pushed east
    float ph = h - uMerapiH * 0.93;
    if (ph > -0.01) {
      float lean = 0.02 + ph * 0.55 + ph * ph * 1.6;
      float wide = 0.022 + ph * 0.42;
      vec2 pp = vec2((az - lean) / wide, ph);
      float body = 1.0 - smoothstep(0.35, 1.25, abs(pp.x) + (fbm(vec2(az * 13.0, h * 13.0 - uTime * 0.02)) - 0.5) * 1.3);
      float puff = fbm(vec2(az * 22.0 - uTime * 0.012, h * 22.0 - uTime * 0.035));
      body *= smoothstep(0.62, 0.05, ph) * smoothstep(-0.01, 0.01, ph);
      vec3 plume = mix(uMid * 0.42, mix(uMid, uHorizon, 0.62) * 0.92, smoothstep(0.25, 0.75, puff - pp.x * 0.22 * sign(-uSunDir.x + 0.001)));
      plume += vec3(1.0, 0.28, 0.06) * uLava * exp(-ph * 16.0) * puff * 1.3;
      col = mix(col, plume, clamp(body, 0.0, 1.0) * 0.92);
    }

    if (h < hills) col = mix(uMid * 0.75, uFog, 0.45 + 0.5 * exp(-max(h, 0.0) * 22.0));
    if (h < cone) {
      float g = fbm(vec2(az * 26.0 + h * 9.0 * sign(az), h * 5.0 + 4.0));
      float side = smoothstep(0.1, -0.12, az * sign(-uSunDir.x));
      vec3 rock = mix(uZenith * 0.55, uMid * 0.5, g);
      rock += uGlow * uGlowStrength * 0.32 * side * smoothstep(0.4, 0.75, g);
      float down = (uMerapiH - h) / uMerapiH;
      // Glowing gullies near the summit
      float gully = abs(az + 0.02 + (fbm(vec2(h * 30.0, 2.0)) - 0.5) * 0.07 * (0.3 + down) - down * 0.06);
      float flow = smoothstep(0.0045, 0.0, gully) * smoothstep(0.62, 0.05, down);
      float flow2 = smoothstep(0.0035, 0.0, abs(gully - 0.035 * (0.4 + down))) * smoothstep(0.4, 0.05, down);
      rock += vec3(1.0, 0.17, 0.025) * (flow + 0.6 * flow2 + 0.25 * exp(-down * 12.0)) * uLava * 1.7;
      col = mix(rock, uFog, 0.18 + 0.82 * exp(-max(h, 0.0) * 13.0));
    }
    col = mix(col, uFog, smoothstep(0.035, -0.03, h));
    gl_FragColor = vec4(col, 1.0);
  }
`,i_=`
  attribute float aSeed;
  uniform float uTime, uPx, uFall, uSize;
  uniform vec3 uBox;
  varying float vA;
  void main() {
    vec3 p = position * uBox;
    p.y -= uTime * uFall * (0.6 + aSeed * 0.8);
    p.x += sin(uTime * 0.35 + aSeed * 40.0) * 1.2 + uTime * 0.5;
    p.z += cos(uTime * 0.28 + aSeed * 70.0) * 1.2;
    p = mod(p - cameraPosition + uBox * 0.5, uBox) - uBox * 0.5 + cameraPosition;
    vec4 mv = viewMatrix * vec4(p, 1.0);
    float dist = -mv.z;
    vA = smoothstep(uBox.x * 0.5, uBox.x * 0.25, dist) * smoothstep(0.4, 1.6, dist);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(uSize * (0.5 + aSeed) * uPx / max(dist, 0.1), 1.0, uPx * 0.012);
  }
`,s_=`
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vA;
  void main() {
    float r = length(gl_PointCoord - 0.5);
    gl_FragColor = vec4(uColor, smoothstep(0.5, 0.1, r) * vA * uOpacity);
  }
`;function po(i,t,e,n,s,r,a){const o=new Float32Array(i*3),c=new Float32Array(i);for(let u=0;u<i;u++)o[u*3]=Math.random(),o[u*3+1]=Math.random(),o[u*3+2]=Math.random(),c[u]=Math.random();const l=new me;l.setAttribute("position",new Ge(o,3)),l.setAttribute("aSeed",new Ge(c,1));const h=new dv(l,new xe({uniforms:{uTime:Ie.uTime,uPx:{value:720},uFall:{value:s},uSize:{value:n},uBox:{value:t},uColor:{value:e},uOpacity:{value:r}},vertexShader:i_,fragmentShader:s_,transparent:!0,depthWrite:!1,blending:a?oi:Ri}));return h.frustumCulled=!1,h.onBeforeRender=u=>{const f=u.getDrawingBufferSize(new rt);h.material.uniforms.uPx.value=f.y},h}const mo=new Map,go=46;class Td{mood;hemi;sun;sky;skyUniforms;constructor(t,e,n,s={}){const r={...da[e],...s};this.mood=r;const a=new A(...r.sunDir).normalize(),o=l=>({value:new Tt(l)});if(this.skyUniforms={uZenith:o(r.zenith),uMid:o(r.mid),uHorizon:o(r.horizon),uGlow:o(r.glow),uSun:o(r.sunColor),uFog:o(r.fogColor),uSunDir:{value:a},uGlowStrength:{value:r.glowStrength},uSunDisc:{value:r.sunDisc},uStars:{value:r.stars},uLava:{value:r.lava},uCover:{value:r.cloudCover},uMerapiAz:{value:r.merapiAzimuth},uMerapiH:{value:r.merapiHeight},uIndoor:{value:r.indoor?1:0},uTime:Ie.uTime},this.sky=new Rt(new Ee(1,48,32),new xe({uniforms:this.skyUniforms,vertexShader:`varying vec3 vDir;
          void main() {
            vDir = position;
            vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
            gl_Position = p.xyww;
          }`,fragmentShader:n_,side:Ke,depthWrite:!1})),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,!mo.has(e)){const l=new js;l.add(this.sky);const h=new uc(n);mo.set(e,h.fromScene(l,.02).texture),h.dispose()}t.environment=mo.get(e),t.environmentIntensity=r.envIntensity,t.add(this.sky),this.sky.visible=!r.indoor,t.fog=new Gc(r.fogColor,r.fogDensity),Ie.uSunDir.value.copy(a),Ie.uFogSun.value.setHex(r.fogSun),Ie.uFogHeight.value=r.fogHeight,Ie.uAsh.value=r.ash,Ie.uAshTint.value.setHex(r.ashTint),this.hemi=new Du(r.hemiSky,r.hemiGround,r.hemiIntensity),this.sun=new vc(r.sunColor,r.sunIntensity),this.sun.visible=r.sunIntensity>0,this.sun.castShadow=r.sunIntensity>0,this.sun.shadow.mapSize.set(2048,2048);const c=this.sun.shadow.camera;c.left=c.bottom=-go,c.right=c.top=go,c.near=1,c.far=220,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.06,t.add(this.hemi,this.sun,this.sun.target),r.indoor?t.add(po(260,new A(18,5,18),new Tt(.5,.48,.42),.018,.05,.35,!1)):t.add(po(700,new A(46,22,46),new Tt(r.ashTint).multiplyScalar(1.15),.05,.55,.55,!1)),r.embers>0&&t.add(po(Math.round(420*r.embers),new A(50,24,50),new Tt(6,1.9,.45),.045,-.7,.95,!0)),this.follow(new A)}follow(t){const e=go*2/2048,n=Ie.uSunDir.value,s=new A().crossVectors(new A(0,1,0),n).normalize(),r=new A().crossVectors(n,s),a=Math.round(t.dot(s)/e)*e,o=Math.round(t.dot(r)/e)*e,c=s.multiplyScalar(a).addScaledVector(r,o).addScaledVector(n,t.dot(n));this.sun.target.position.copy(c),this.sun.position.copy(c).addScaledVector(n,110)}}const pe=512,Ih=new Map;function Jt(i,t,e){let n=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,1274126177);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function r_(i,t,e,n,s){const r=Math.floor(i),a=Math.floor(t),o=i-r,c=t-a,l=o*o*(3-2*o),h=c*c*(3-2*c),u=(r%e+e)%e,f=(u+1)%e,d=(a%n+n)%n,g=(d+1)%n,v=Jt(u,d,s),m=Jt(f,d,s),p=Jt(u,g,s),_=Jt(f,g,s);return v+(m-v)*l+(p-v)*h+(v-m-p+_)*l*h}const Dh=new Map;function rs(i,t,e,n){const s=`${i}:${t}:${e}:${n}`,r=Dh.get(s);if(r)return r;const a=new Float32Array(pe*pe);let o=.5,c=0;for(let l=0;l<e;l++){const h=i<<l,u=t<<l;for(let f=0;f<pe;f++)for(let d=0;d<pe;d++)a[f*pe+d]+=o*r_(d/pe*h,f/pe*u,h,u,n+l*17);c+=o,o*=.5}for(let l=0;l<a.length;l++)a[l]/=c;return Dh.set(s,a),a}const Ed=i=>i<0?0:i>1?1:i,Xt=(i,t,e)=>{const n=Ed((e-i)/(t-i));return n*n*(3-2*n)},Hn=(i,t,e)=>i+(t-i)*e,Lt=(i,t,e)=>[Hn(i[0],t[0],e),Hn(i[1],t[1],e),Hn(i[2],t[2],e)];function zn(i,t,e,n,s=0){const r=Math.floor(t/n),a=(i+r%2*s*e)%pe,o=Math.floor(a/e),c=a-o*e,l=t-r*n;return{ix:o,iy:r,edge:Math.min(c,e-c,l,n-l),u:c/e,v:l/n}}function a_(i){const t=rs(4,4,5,3),e=rs(3,3,5,91),n=rs(48,48,3,21),s=rs(40,3,4,55),r=(a,o=.012)=>{const c=Math.abs(e[a]-.5);return(1-Xt(0,o,c))*Xt(.5,.62,t[a])};switch(i){case"concrete":return{bump:2.2,paint:(a,o,c)=>{const l=zn(a,o,256,256),h=1-Xt(1.5,4,l.edge),u=[32,224].some(m=>Math.hypot(a%256-m,o%256-128)<6)?1:0,f=r(c),d=Xt(.5,.75,s[c])*.55;let g=Lt([142,137,130],[176,170,160],t[c]*1.3-.2);g=Lt(g,[84,78,74],d*.6),g=Lt(g,[52,47,44],Math.max(h*.6,f*.85,u*.6));const v=.92+n[c]*.16;return{c:[g[0]*v,g[1]*v,g[2]*v],h:.6+n[c]*.12+t[c]*.15-h*.35-f*.4-u*.4,r:.82+n[c]*.14}}};case"plaster":return{bump:2,paint:(a,o,c)=>{const l=Xt(.7,.722,e[c]*.7+n[c]*.12+t[c]*.24),h=zn(a,o,64,25.6,.5),u=1-Xt(1,2.6,h.edge),f=Jt(h.ix,h.iy,7),d=Lt(Lt([146,100,78],[168,124,98],f),[158,146,130],u);let g=Lt([224,214,196],[202,188,166],t[c]);g=Lt(g,[128,112,96],Xt(.52,.8,s[c])*.5),g=Lt(g,d,l);const v=r(c,.007)*(1-l);return g=Lt(g,[92,80,70],v*.8),{c:g,h:Hn(.75+n[c]*.05,.45-u*.15,l)-v*.25,r:.86+l*.08}}};case"stone":return{bump:2.4,paint:(a,o,c)=>{const l=zn(a,o,256,128,.5),h=1-Xt(1,4,l.edge),u=Jt(l.ix,l.iy,13);let f=Lt([196,188,174],[222,214,198],u*.7+t[c]*.3);return f=Lt(f,[140,128,112],Xt(.5,.8,s[c])*.45),f=Lt(f,[96,88,78],h*.75),{c:f,h:.65+u*.06+n[c]*.08-h*.4,r:.7+n[c]*.2}}};case"paving":return{bump:3,paint:(a,o,c)=>{const l=zn(a,o,64,64,.5),h=1-Xt(1.5,5,l.edge+n[c]*3-1.5),u=Jt(l.ix,l.iy,29),f=u>.93?1:0;let d=Lt([132,122,114],[168,154,140],u);d=Lt(d,[104,78,62],Jt(l.ix,l.iy,5)>.8?.45:0),d=Lt(d,[74,72,52],Math.max(h,f*.8));const g=.86+t[c]*.28;return{c:[d[0]*g,d[1]*g,d[2]*g],h:.6+u*.12-h*.4-f*.3+n[c]*.08,r:.8+n[c]*.16}}};case"genteng":return{bump:5,paint:(a,o,c)=>{const u=Math.floor(o/64),f=(a+u%2*(64/2))%pe,d=Math.floor(f/64),g=f%64/64,v=o%64/64,m=Jt(d,u,41),p=Math.sin(g*Math.PI);let _=Lt([142,70,48],[186,102,68],m*.75+t[c]*.25);_=Lt(_,[70,54,48],Xt(.52,.76,e[c])*.65);const x=(.5+.5*Xt(0,.22,v))*(.62+.38*Xt(0,.3,p));return{c:[_[0]*x,_[1]*x,_[2]*x],h:p*.45+v*.45,r:.78+n[c]*.18}}};case"metal":return{bump:1.6,paint:(a,o,c)=>{const l=zn(a,o,256,256),h=1-Xt(1.5,4,l.edge),u=Math.min(l.u,1-l.u)*256,f=Math.min(l.v,1-l.v)*256,d=Math.hypot(u-16,f%56-16)<5||Math.hypot(f-16,u%56-16)<5?1:0,g=Xt(.54,.64,t[c]*.75+n[c]*.16+h*.12+s[c]*.12);let v=Lt([150,152,150],[172,172,166],e[c]);return v=Lt(v,Lt([108,58,34],[150,88,48],n[c]),g*.9),v=Lt(v,[36,34,34],h*.8),{c:v,h:.55+d*.3-h*.4+g*n[c]*.16,r:Hn(.42+n[c]*.12,.92,g)}}};case"forestFloor":return{bump:3,paint:(a,o,c)=>{const l=zn(a,o,16,16),h=Jt(l.ix,l.iy,77),u=h*6.28,f=(l.u-.5)*Math.cos(u)+(l.v-.5)*Math.sin(u),d=-(l.u-.5)*Math.sin(u)+(l.v-.5)*Math.cos(u),g=h>.45&&Math.abs(f)/.44+Math.abs(d)/.2<1?1:0,v=Xt(.46,.6,t[c]+(n[c]-.5)*.25);let m=Lt([104,86,66],[134,114,86],e[c]);return m=Lt(m,Lt([84,106,60],[126,146,84],n[c]),v),m=Lt(m,Lt([164,122,72],[128,108,66],Jt(l.ix,l.iy,8)),g*(1-v*.6)),{c:m,h:.4+g*.09+v*.18+n[c]*.3,r:.94}}};case"ashGround":return{bump:2.6,paint:(a,o,c)=>{const l=zn(a,o,32,32),h=Jt(l.ix,l.iy,61),u=.3+.4*Jt(l.ix,l.iy,62),f=.3+.4*Jt(l.ix,l.iy,63),d=.08+h*.16,g=h>.74?1-Xt(d*.6,d,Math.hypot(l.u-u,l.v-f)):0,v=Xt(.5,.66,t[c]+(n[c]-.5)*.3);let m=Lt([126,114,102],[152,140,126],e[c]);m=Lt(m,Lt([112,104,62],[142,126,76],n[c]),v*.8),m=Lt(m,[150,144,138],g*.7);const p=.88+n[c]*.24;return{c:[m[0]*p,m[1]*p,m[2]*p],h:.35+n[c]*.3+g*.22+t[c]*.15,r:.95}}};case"asphalt":return{bump:1.8,paint:(a,o,c)=>{const l=r(c,.01),h=Xt(.6,.615,e[c]);let u=Lt([78,77,80],[102,100,100],n[c]*.8+t[c]*.2);return u=Lt(u,[58,57,60],h*.7),u=Lt(u,[30,28,28],l*.9),{c:u,h:.5+n[c]*.35-l*.6+h*.08,r:Hn(.86,.5,h*.6)}}};case"labTile":return{bump:1.4,paint:(a,o,c)=>{const l=zn(a,o,128,128),h=1-Xt(1,3,l.edge),u=Jt(l.ix,l.iy,19),f=u>.93?Xt(.5,.52,n[c]*.4+e[c]*.6):0;let d=Lt([176,182,176],[198,202,192],u);return d=Lt(d,[112,104,88],Xt(.5,.72,t[c])*.55),d=Lt(d,[70,66,60],Math.max(h*.85,f*.8)),{c:d,h:.7-h*.4-f*.35,r:Hn(.24+Xt(.45,.72,t[c])*.5,.9,Math.max(h,f))}}};case"wood":{const a=rs(4,64,4,71);return{bump:2,paint:(o,c,l)=>{const h=zn(o,c,512,85.34),u=1-Xt(1,4,Math.min(h.v,1-h.v)*85.34),f=Jt(0,h.iy,33);let d=Lt([112,82,56],[152,118,84],a[l]*.8+f*.35-.1);return d=Lt(d,[120,114,104],Xt(.45,.7,t[l])*.5),d=Lt(d,[26,20,16],u),{c:d,h:.55+a[l]*.3+f*.08-u*.6,r:.82+a[l]*.1}}}}case"hazard":return{bump:1.2,paint:(a,o,c)=>{const l=(a+o)%128/128,h=Xt(0,.015,l)*(1-Xt(.5,.515,l)),u=Xt(.55,.62,t[c]*.7+n[c]*.3);let f=Lt([46,44,44],[214,152,48],h);return f=Lt(f,Lt([104,74,54],[130,122,114],e[c]),u*.85),{c:f,h:.6-u*.14+n[c]*.05,r:Hn(.5,.86,u)}}};case"bark":{const a=rs(16,3,5,83);return{bump:4,paint:(o,c,l)=>{const h=Math.abs(a[l]-.5)*2,u=1-Xt(0,.22,h);let f=Lt([96,78,64],[134,114,94],n[l]*.5+h*.6);return f=Lt(f,[84,98,62],Xt(.52,.7,t[l])*.55),f=Lt(f,[40,31,26],u*.8),{c:f,h:.7-u*.55+n[l]*.1,r:.94}}}}case"batik":return{bump:1.6,paint:(a,o,c)=>{const h=a%128/128-.5,u=o%128/128-.5,f=(C,T,E)=>{const L=h-C,R=u-T,y=L*Math.cos(E)+R*Math.sin(E),S=-L*Math.sin(E)+R*Math.cos(E);return Math.hypot(y/.3,S/.155)},d=Math.PI/4,g=Math.min(f(-.25,-.25,d),f(.25,.25,d),f(.25,-.25,-d),f(-.25,.25,-d)),v=1-Xt(.86,.94,g),m=(1-Xt(.36,.44,g))*Xt(.1,.2,g),p=1-Xt(.03,.045,Math.hypot(h,u)),_=Math.max(v-m,p),x=Xt(.6,.72,t[c]);let b=Lt([74,44,30],[214,164,92],_);return b=Lt(b,[120,100,82],x*.6),{c:b,h:.4+_*.4,r:Hn(.78,.46,_*(1-x))}}}}}function vo(i,t){const e=new ui(i);return e.wrapS=e.wrapT=Jr,e.anisotropy=8,t&&(e.colorSpace=Be),e}function o_(i){const t=Ih.get(i);if(t)return t;const{paint:e,bump:n}=a_(i),s=()=>{const h=document.createElement("canvas");h.width=h.height=pe;const u=h.getContext("2d");return{c:h,ctx:u,img:u.createImageData(pe,pe)}},r=s(),a=s(),o=s(),c=new Float32Array(pe*pe);for(let h=0;h<pe;h++)for(let u=0;u<pe;u++){const f=h*pe+u,d=e(u,h,f);c[f]=d.h;const g=f*4;r.img.data[g]=d.c[0],r.img.data[g+1]=d.c[1],r.img.data[g+2]=d.c[2],r.img.data[g+3]=255;const v=Ed(d.r)*255;o.img.data[g]=255,o.img.data[g+1]=v,o.img.data[g+2]=0,o.img.data[g+3]=255}for(let h=0;h<pe;h++)for(let u=0;u<pe;u++){const f=(p,_)=>c[(h+_+pe)%pe*pe+(u+p+pe)%pe],d=(f(-1,0)-f(1,0))*n,g=(f(0,1)-f(0,-1))*n,v=1/Math.hypot(d,g,1),m=(h*pe+u)*4;a.img.data[m]=(d*v*.5+.5)*255,a.img.data[m+1]=(g*v*.5+.5)*255,a.img.data[m+2]=(v*.5+.5)*255,a.img.data[m+3]=255}for(const h of[r,a,o])h.ctx.putImageData(h.img,0,0);const l={map:vo(r.c,!0),normalMap:vo(a.c,!1),roughnessMap:vo(o.c,!1)};return Ih.set(i,l),l}let as=null;function c_(){if(as)return as;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="rgba(92,112,58,0)",t.fillRect(0,0,256,256);for(let e=0;e<95;e++){const n=Jt(e,1,5)*Math.PI*2,s=Math.sqrt(Jt(e,2,5))*100,r=128+Math.cos(n)*s,a=128+Math.sin(n)*s,o=15+Jt(e,3,5)*12,c=Jt(e,4,5);t.save(),t.translate(r,a),t.rotate(n+(Jt(e,6,5)-.5)*2),t.fillStyle=`rgb(${88+c*74},${108+c*58},${54+c*30})`,t.beginPath(),t.moveTo(-o,0),t.quadraticCurveTo(0,-o*.6,o,0),t.quadraticCurveTo(0,o*.6,-o,0),t.fill(),t.restore()}return as=new ui(i),as.colorSpace=Be,as.anisotropy=4,as}let Fs=null;function l_(){if(Fs)return Fs;const i=document.createElement("canvas");i.width=256,i.height=128;const t=i.getContext("2d");for(let e=0;e<46;e++){const n=18+Jt(e,1,9)*220,s=46+Jt(e,2,9)*76,r=(Jt(e,3,9)-.5)*56,a=2.4+Jt(e,4,9)*2.6,o=Jt(e,5,9);t.fillStyle=`rgb(${132+o*64},${124+o*46},${72+o*34})`,t.beginPath(),t.moveTo(n-a,128),t.quadraticCurveTo(n+r*.3,128-s*.6,n+r,128-s),t.quadraticCurveTo(n+r*.3+a,128-s*.6,n+a,128),t.fill()}return Fs=new ui(i),Fs.colorSpace=Be,Fs}const Uh=new Map;function h_(i,t="",e={}){const{bg:n="#1f3b4d",fg:s="#f6ecdc",accent:r="#f0b46c",aspect:a=4}=e,o=[i,t,n,s,r,a].join("|"),c=Uh.get(o);if(c)return c;const l=document.createElement("canvas");l.width=1024,l.height=Math.round(1024/a);const h=l.getContext("2d"),u=l.height,f=()=>{h.fillStyle=n,h.fillRect(0,0,1024,u),h.fillStyle=r,h.fillRect(0,u-u*.045,1024,u*.045),h.textBaseline="middle",h.textAlign="left";const g=(v,m,p)=>{let _=p;do h.font=`${m} ${_}px 'Archivo Variable', 'Helvetica Neue', Arial, sans-serif`,_-=2;while(h.measureText(v).width>920&&_>12)};h.fillStyle=s,g(i,700,u*.36),h.fillText(i,52,t?u*.38:u*.5),t&&(h.fillStyle=r,g(t,500,u*.2),h.fillText(t,52,u*.7));for(let v=0;v<260;v++){const m=Jt(v,1,3);h.fillStyle=m>.8?"rgba(120,72,44,0.5)":"rgba(30,24,20,0.10)";const p=Jt(v,2,3),_=m>.8?p>.5?1024-Math.pow(Jt(v,5,3),3)*90:Math.pow(Jt(v,5,3),3)*90:p*1024;h.beginPath(),h.ellipse(_,Jt(v,3,3)*u,2+Jt(v,4,3)*10,2+Jt(v,6,3)*6,m*6,0,7),h.fill()}};f();const d=new ui(l);return d.colorSpace=Be,d.anisotropy=8,document.fonts?.load("700 40px 'Archivo Variable'").then(()=>{f(),d.needsUpdate=!0}),Uh.set(o,d),d}const _o=new Map;function ct(i={}){const t=i.map?"":JSON.stringify(i);if(t&&_o.has(t))return _o.get(t);const e=new Iu({color:i.color??16777215,roughness:i.roughness??(i.texture?1:.8),metalness:i.metalness??0,side:i.side??qn,transparent:i.transparent??!1,opacity:i.opacity??1,alphaTest:i.alphaTest??0});if(i.emissive!==void 0&&(e.emissive.setHex(i.emissive),e.emissiveIntensity=i.emissiveIntensity??1),i.map&&(e.map=i.map),i.texture){const n=o_(i.texture);e.map=n.map,e.normalMap=n.normalMap,e.roughnessMap=n.roughnessMap;const s=i.bump??1;e.normalScale.set(s,s)}return e.userData.tile=i.tile??3,u_(e,i.weather??1,i.wind??0),t&&_o.set(t,e),e}function u_(i,t,e){i.onBeforeCompile=n=>{Object.assign(n.uniforms,Ie),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos;
varying vec3 vWNrm;
uniform float uTime;`).replace("#include <project_vertex>",`
        vec4 wp0 = vec4(transformed, 1.0);
        vec3 wn0 = objectNormal;
        #ifdef USE_INSTANCING
          wp0 = instanceMatrix * wp0;
          wn0 = mat3(instanceMatrix) * wn0;
        #endif
        wp0 = modelMatrix * wp0;
        ${e>0?`float sway = ${e.toFixed(3)} * uv.y;
        vec3 windOff = vec3(sin(uTime * 1.3 + wp0.x * 0.35 + wp0.z * 0.2) + 0.4 * sin(uTime * 3.1 + wp0.x * 1.7), 0.0, 0.5 * cos(uTime * 1.1 + wp0.z * 0.4)) * sway;
        wp0.xyz += windOff;`:""}
        vWPos = wp0.xyz;
        vWNrm = normalize(mat3(modelMatrix) * wn0);
        vec4 mvPosition = viewMatrix * wp0;
        gl_Position = projectionMatrix * mvPosition;
        `),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vWPos;
        varying vec3 vWNrm;
        uniform vec3 uSunDir, uFogSun, uAshTint;
        uniform float uFogHeight, uAsh;
        float gHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float gNoise(vec3 x) {
          vec3 i = floor(x), f = fract(x);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(gHash(i), gHash(i + vec3(1,0,0)), f.x), mix(gHash(i + vec3(0,1,0)), gHash(i + vec3(1,1,0)), f.x), f.y),
                     mix(mix(gHash(i + vec3(0,0,1)), gHash(i + vec3(1,0,1)), f.x), mix(gHash(i + vec3(0,1,1)), gHash(i + vec3(1,1,1)), f.x), f.y), f.z);
        }
        float gAshMask = 0.0;`).replace("#include <map_fragment>",`#include <map_fragment>
        ${t>0?`{
          float w = ${t.toFixed(3)};
          float big = gNoise(vWPos * 0.16);
          float med = gNoise(vWPos * 0.9 + 7.0);
          diffuseColor.rgb *= mix(1.0, 0.72 + 0.42 * big + 0.16 * med, w);
          // Rain-washed dirt creeping up from the ground
          float foot = (1.0 - smoothstep(0.0, 1.1 + 1.2 * big, vWPos.y)) * (1.0 - smoothstep(0.3, 0.8, abs(vWNrm.y)));
          diffuseColor.rgb *= 1.0 - 0.42 * foot * w * step(-0.2, vWPos.y);
          gAshMask = smoothstep(0.45, 0.95, vWNrm.y) * smoothstep(0.75 - uAsh, 1.05 - uAsh * 0.4, 0.55 * med + 0.6 * big + 0.12) * w;
          diffuseColor.rgb = mix(diffuseColor.rgb, uAshTint * (0.72 + 0.4 * med), gAshMask * 0.75);
        }`:""}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.96, gAshMask);`).replace("#include <fog_fragment>",`#ifdef USE_FOG
          vec3 fv = vWPos - cameraPosition;
          float fd = length(fv);
          vec3 fdir = fv / max(fd, 1e-3);
          float thin = exp(-max(mix(cameraPosition.y, vWPos.y, 0.6), 0.0) * uFogHeight);
          float fo = 1.0 - exp(-pow(fd * fogDensity, 1.35) * thin * 1.25);
          float toward = pow(max(dot(fdir, uSunDir), 0.0), 5.0);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, mix(fogColor, uFogSun, toward), fo);
        #endif`)},i.customProgramCacheKey=()=>`surface-${t}-${e}`}function Ot(i,t=2.6,e={}){const n=new ma({color:i,...e});return n.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight *= ${t.toFixed(2)};
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>`glow-${t}`,n}function Ma(i,t=2.2,e=.08){return new xe({uniforms:{uColor:{value:new Tt(i)},uTime:Ie.uTime,uPower:{value:t},uFill:{value:e}},vertexShader:`
      varying vec3 vN; varying vec3 vV; varying vec3 vW;
      uniform float uTime;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        float slip = step(0.93, fract(sin(floor(w.y * 7.0) + floor(uTime * 9.0)) * 43758.5));
        w.x += slip * 0.09;
        vW = w.xyz;
        vN = normalize(mat3(modelMatrix) * normal);
        vV = normalize(cameraPosition - w.xyz);
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:`
      uniform vec3 uColor; uniform float uTime, uPower, uFill;
      varying vec3 vN; varying vec3 vV; varying vec3 vW;
      void main() {
        float rim = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), uPower);
        float band = 0.7 + 0.3 * sin(vW.y * 42.0 - uTime * 5.0);
        float a = (rim * 1.5 + uFill) * band;
        gl_FragColor = vec4(uColor * 1.9 * a, a);
      }`,transparent:!0,depthWrite:!1,side:Te,blending:oi})}class St{parts=new Map;add(t,e,n=0,s=0,r=0,a={}){const o=a.s===void 0?[1,1,1]:typeof a.s=="number"?[a.s,a.s,a.s]:a.s,c=d_(t,e.userData.tile??1,o);c.applyMatrix4(new Zt().compose(new A(n,s,r),new Yn().setFromEuler(new yn(a.rx??0,a.ry??0,a.rz??0)),new A(o[0],o[1],o[2])));const l=this.parts.get(e);return l?l.push(c):this.parts.set(e,[c]),this}box(t,e,n,s,r=0,a=0,o=0,c){return this.add(new rn(t,e,n),s,r,a,o,c)}rbox(t,e,n,s,r,a=0,o=0,c=0,l){return this.add(new e_(t,e,n,2,Math.min(s,t/2.01,e/2.01,n/2.01)),r,a,o,c,l)}cyl(t,e,n,s,r=0,a=0,o=0,c,l=16){return this.add(new nn(t,e,n,l),s,r,a,o,c)}sphere(t,e,n=0,s=0,r=0,a,o=18){return this.add(new Ee(t,o,Math.round(o*.7)),e,n,s,r,a)}lathe(t,e,n=0,s=0,r=0,a,o=20){return this.add(new _a(t.map(([c,l])=>new rt(c,l)),o),e,n,s,r,a)}limb(t,e,n,s,r,a=10){const o=new A(...t),c=new A(...e),l=c.clone().sub(o),h=l.length(),u=new Yn().setFromUnitVectors(new A(0,1,0),l.normalize()),f=new yn().setFromQuaternion(u),d=o.add(c).multiplyScalar(.5);return this.add(new nn(s,n,h,a),r,d.x,d.y,d.z,{rx:f.x,ry:f.y,rz:f.z})}tube(t,e,n,s=24){const r=new Wc(t.map(a=>new A(...a)));return this.add(new ya(r,s,e,6),n)}hip(t,e,n,s,r,a,o=0,c=0,l=0,h){return this.add(f_(t,e,n,s,r),a,o,c,l,h)}build(t=!0){const e=new re;for(const[n,s]of this.parts){const r=new Rt(ua(s,!1),n);r.castShadow=t&&!n.isMeshBasicMaterial,r.receiveShadow=t,e.add(r);for(const a of s)a.dispose()}return this.parts.clear(),e}}function d_(i,t,e){const n=i.index?i.toNonIndexed():i.clone();for(const c of Object.keys(n.attributes))c!=="position"&&c!=="normal"&&c!=="uv"&&n.deleteAttribute(c);n.clearGroups?.();const s=n.attributes.position,r=n.attributes.normal,a=n.attributes.uv,o=i.type;if(i.userData.metricUV)for(let c=0;c<a.count;c++)a.setXY(c,a.getX(c)/t,a.getY(c)/t);else if(o==="CylinderGeometry"||o==="LatheGeometry"||o==="SphereGeometry"||o==="TubeGeometry"||o==="TorusGeometry"||o==="ConeGeometry"||o==="CapsuleGeometry"){i.computeBoundingBox();const c=i.boundingBox.getSize(new A);let l=Math.PI*Math.max(c.x,c.z)*e[0],h=Math.max(c.y*e[1],.2);if(o==="TubeGeometry"||o==="TorusGeometry"){const d=i.parameters;l=d.path?d.path.getLength():d.radius*Math.PI*2,h=Math.PI*2*(d.tube??d.radius)}const u=Math.max(1,Math.round(l/t)),f=h/t;for(let d=0;d<a.count;d++)a.setXY(d,a.getX(d)*u,a.getY(d)*f)}else for(let c=0;c<s.count;c++){const l=s.getX(c)*e[0],h=s.getY(c)*e[1],u=s.getZ(c)*e[2],f=Math.abs(r.getX(c)),d=Math.abs(r.getY(c)),g=Math.abs(r.getZ(c));d>=f&&d>=g?a.setXY(c,l/t,-u/t):f>=g?a.setXY(c,u/t,h/t):a.setXY(c,l/t,h/t)}return n}function f_(i,t,e,n,s){const r=[[-i/2,0,t/2],[i/2,0,t/2],[i/2,0,-t/2],[-i/2,0,-t/2]],a=[[-e/2,s,n/2],[e/2,s,n/2],[e/2,s,-n/2],[-e/2,s,-n/2]],o=[],c=[],l=(d,g,v,m,p,_,x)=>{o.push(...d,...g,...v,...d,...v,...m),c.push(-p/2,0,p/2,0,_/2,x,-p/2,0,_/2,x,-_/2,x)},h=Math.hypot(s,(t-n)/2),u=Math.hypot(s,(i-e)/2);l(r[0],r[1],a[1],a[0],i,e,h),l(r[1],r[2],a[2],a[1],t,n,u),l(r[2],r[3],a[3],a[2],i,e,h),l(r[3],r[0],a[0],a[3],t,n,u),o.push(...a[0],...a[1],...a[2],...a[0],...a[2],...a[3]),c.push(0,0,e,0,e,n,0,0,e,n,0,n),o.push(...r[0],...r[3],...r[2],...r[0],...r[2],...r[1]),c.push(0,0,0,t,i,t,0,0,i,t,i,0);const f=new me;return f.setAttribute("position",new Wt(o,3)),f.setAttribute("uv",new Wt(c,2)),f.computeVertexNormals(),f.userData.metricUV=!0,f}function Je(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function bn(i,t,e=1){const n=i.attributes.position;for(let s=0;s<n.count;s++){const r=n.getX(s),a=n.getY(s),o=n.getZ(s),l=1+(Math.sin(r*5.1+e)*Math.cos(a*4.7+e*2.3)+Math.sin(o*6.3+e*1.7)*.7)*t;n.setXYZ(s,r*l,a*l,o*l)}return i.computeVertexNormals(),i}const Nh=new Map;function p_(i,t){const e=`${i}:${t}`,n=Nh.get(e);if(n)return n;const s=Je(i*977+13),r=[],a=[],o=new A(0,1,0),c=(h,u,f,d,g)=>{const v=h.clone().addScaledVector(u,f*.5).add(new A((s()-.5)*f*.18,0,(s()-.5)*f*.18)),m=h.clone().addScaledVector(u,f),p=new Wc([h,v,m]),_=g===0?7:4,x=new ya(p,_,1,g===0?11:6),b=x.attributes.position,C=g===0?11:6;for(let R=0;R<=_;R++){const y=p.getPointAt(R/_),S=g===0?1+.9*Math.pow(1-R/_,7):1;for(let I=0;I<=C;I++){const P=R*(C+1)+I,U=g===0?1+.22*Math.sin(I*2.9+i)*Math.pow(1-R/_,3):1,G=d*(1-.42*(R/_))*S*U;b.setXYZ(P,y.x+(b.getX(P)-y.x)*G,y.y+(b.getY(P)-y.y)*G,y.z+(b.getZ(P)-y.z)*G)}}x.computeVertexNormals();const T=x.attributes.uv;for(let R=0;R<T.count;R++)T.setXY(R,T.getY(R)*Math.max(1,Math.round(d*6)),T.getX(R)*f/1.6);if(r.push(x.toNonIndexed()),g>=2){if(t>0){const R=Math.round(9*t);for(let y=0;y<R;y++){const S=1.25+s()*.95,I=new sn(S,S);I.rotateX((s()-.5)*2.2),I.rotateY(s()*Math.PI*2);const P=m.x+(s()-.5)*2.4,U=m.y+(s()-.35)*1.1,G=m.z+(s()-.5)*2.4;I.translate(P,U,G);const B=new A(P*.35,1.4+(U-5.6)*.5,G*.35).normalize(),j=I.attributes.normal;for(let N=0;N<j.count;N++)j.setXYZ(N,B.x,B.y,B.z);a.push(I.toNonIndexed())}}return}const E=g===0?5:3,L=s()*6.28;for(let R=0;R<E;R++){const y=L+R/E*Math.PI*2+(s()-.5)*.7,S=g===0?.95+s()*.35:.75+s()*.5,I=u.clone().multiplyScalar(.55).add(new A(Math.cos(y)*S,.45+s()*.3,Math.sin(y)*S)).normalize();c(m,I,f*(g===0?.66:.62)*(.85+s()*.3),d*(g===0?.46:.5),g+1)}};c(new A(0,-.15,0),o.clone().add(new A((s()-.5)*.16,0,(s()-.5)*.16)).normalize(),3.5,.34,0);const l={wood:ua(r),leaves:a.length?ua(a):new me};return Nh.set(e,l),l}const m_=()=>ct({texture:"bark",tile:1,color:14208192,weather:.5});let xo=null;function g_(i){xo??=new Map;let t=xo.get(i);return t||(t=ct({map:c_(),color:i,alphaTest:.42,side:Te,roughness:.85,weather:0,wind:.05}),xo.set(i,t)),t}function Ii(i,t={}){const{tint:e=16777215,foliage:n=1,seed:s=1,shadows:r=!0}=t,a=new re,o=3,c=Je(s*31+7);for(let l=0;l<o;l++){const h=i.filter((d,g)=>g%o===l);if(!h.length)continue;const u=p_(l+1,n),f=[new pc(u.wood,m_(),h.length)];n>0&&f.push(new pc(u.leaves,g_(e),h.length)),h.forEach((d,g)=>{const v=(d.scale??1)*(.9+c()*.25),m=new Zt().compose(new A(d.x,d.y??0,d.z),new Yn().setFromAxisAngle(new A(0,1,0),c()*Math.PI*2),new A(v,v*(.92+c()*.2),v));for(const p of f)p.setMatrixAt(g,m)});for(const d of f)d.castShadow=r,d.receiveShadow=!0,d.frustumCulled=!1,a.add(d)}return a}let yo=null;function Ta(i,t,e,n,s=16777215,r=.55){yo??=new Map;let a=yo.get(s);a||(a=ct({map:l_(),color:s,alphaTest:.35,side:Te,roughness:.95,weather:0,wind:.07}),yo.set(s,a));const o=[];for(let v=0;v<3;v++){const m=new sn(r*2,r);m.translate(0,r/2-.02,0),m.rotateY(v/3*Math.PI);const p=m.attributes.normal;for(let _=0;_<p.count;_++)p.setXYZ(_,0,1,0);o.push(m)}const c=ua(o),l=Je(i+Math.round(t*7)),h=new pc(c,a,i),u=new Zt,f=new Yn,d=new A(0,1,0);let g=0;for(let v=0;g<i&&v<i*6;v++){const m=(l()*2-1)*t,p=(l()*2-1)*e;if(Math.sin(m*.21)*Math.cos(p*.17)+Math.sin(m*.07+p*.11)<l()*1.4-.7||!n(m,p))continue;const x=.6+l()*.8;u.compose(new A(m,0,p),f.setFromAxisAngle(d,l()*6.28),new A(x,x*(.7+l()*.6),x)),h.setMatrixAt(g++,u)}return h.count=g,h.receiveShadow=!0,h.frustumCulled=!1,h}const K={plaster:()=>ct({texture:"plaster",tile:7}),plasterTint:i=>ct({texture:"plaster",tile:7,color:i}),stone:()=>ct({texture:"stone",tile:3}),concrete:()=>ct({texture:"concrete",tile:5}),darkConcrete:()=>ct({texture:"concrete",tile:5,color:9077888}),genteng:()=>ct({texture:"genteng",tile:2.2}),metal:()=>ct({texture:"metal",tile:2.2,metalness:.55,color:10133154}),darkMetal:()=>ct({texture:"metal",tile:1.6,metalness:.6,color:5001300}),iron:()=>ct({color:2894636,roughness:.62,metalness:.6,weather:.3}),wood:()=>ct({texture:"wood",tile:1.8}),darkWood:()=>ct({texture:"wood",tile:2.4,color:8018500}),gold:()=>ct({color:14262858,roughness:.34,metalness:.85,weather:.35}),batik:()=>ct({texture:"batik",tile:1.1,metalness:.15}),glass:()=>ct({color:1713196,roughness:.12,metalness:.4,weather:.25}),litWindow:()=>ct({color:3810838,roughness:.4,emissive:16747064,emissiveIntensity:.8,weather:0}),white:()=>ct({color:15985369,roughness:.72,weather:.8}),hazard:()=>ct({texture:"hazard",tile:1.2,metalness:.2})};function dn(i,t,e,n,s={},r=.42){const a=new re,o=h_(i,t,{aspect:e/n,...s}),c=new Iu({map:o,emissiveMap:o,emissive:16777215,emissiveIntensity:r,roughness:.45}),l=new Rt(new sn(e,n),c);return l.position.z=.055,l.receiveShadow=!0,a.add(l,new St().rbox(e+.14,n+.14,.1,.03,K.iron()).build()),a}function Qc(){const i=new St,t=K.plaster(),e=K.stone(),n=K.genteng(),s=K.darkWood(),r=K.glass(),a=K.litWindow(),o=K.batik(),c=K.gold(),l=Je(12);i.box(38.4,.5,22.4,e,0,.25,0),i.box(37.6,1.3,21.6,t,0,1.1,0),i.box(38.2,.26,22.2,e,0,1.87,0);for(let d=0;d<10;d++)i.box(14,.2*(d+1),.42,e,0,.1*(d+1),14.3-d*.4);for(const d of[-1,1])i.box(1.1,2.35,3.2,e,d*7.6,1.17,12.2),i.box(1.35,.2,3.45,e,d*7.6,2.42,12.2),i.box(1.1,1.1,1.3,e,d*7.6,.55,14.4),i.box(1.35,.18,1.55,e,d*7.6,1.18,14.4),i.lathe([[0,0],[.38,.02],[.3,.18],[.5,.55],[.56,.8],[.46,.84],[0,.8]],e,d*7.6,2.5,12.6);i.box(32,9.2,13,t,0,6.6,-2.5),i.box(32.5,.9,13.5,e,0,2.45,-2.5),i.box(32.4,1.1,13.4,o,0,9.7,-2.5),i.box(32.7,.22,13.7,e,0,10.35,-2.5),i.box(32.7,.18,13.7,e,0,9.05,-2.5);for(const d of[-12,-6,0,6,12]){const g=Math.abs(d)<7,v=g?5.6:4.4,m=g?2+v/2:3.5+v/2;i.box(3.7,v+.35,.34,e,d,m+.1,4.1),i.box(3.2,v,.2,d===-6||d===12?a:r,d,m,4.22);for(const p of[-1.6,-.55,.55,1.6])i.box(.14,v,.16,s,d+p,m,4.34);for(let p=0;p<=4;p++)i.box(3.3,.12,.16,s,d,m-v/2+p/4*v,4.34)}for(const d of[-1,1])for(const g of[-6.5,-2.5,1.5]){i.box(.3,4.6,2.5,e,d*16.05,5.6,g),i.box(.2,4.2,2.1,r,d*16.15,5.6,g);for(const v of[-.7,0,.7])i.box(.16,4.2,.12,s,d*16.24,5.6,g+v)}for(let d=-15;d<=15;d+=6){const g=d===15,v=g?3.7:8.1;i.box(1.7,.3,1.7,e,d,2.15,8.2),i.box(1.42,.45,1.42,e,d,2.5,8.2),i.rbox(1.02,v,1.02,.09,t,d,2.7+v/2,8.2,g?{rz:-.07}:{}),g?(i.add(bn(new fn(.62,1),.14,3),t,d+.05,2.7+v,8.2),i.rbox(1,1.7,1,.1,t,d+2.1,2.4,9.3,{rz:1.2,ry:.5})):(i.box(1.34,.26,1.34,o,d,10.45,8.2),i.box(1.66,.3,1.66,e,d,10.72,8.2))}i.box(32.6,1.15,1.5,t,-.6,11.4,8.2),i.box(33,.2,1.8,e,-.6,12,8.2),i.box(32,.35,5.6,s,-.4,11.75,5.4);const h=(d,g,v,m,p,_,x,b=0)=>{i.hip(d,g,v,m,p,n,x,_,-.6,{rz:b}),i.box(d-.1,.06,g-.1,s,x,_-.03,-.6,{rz:b}),i.box(d+.1,.34,.22,s,x,_+.02,-.6+g/2,{rz:b}),i.box(d+.1,.34,.22,s,x,_+.02,-.6-g/2,{rz:b}),i.box(.22,.34,g,s,x-d/2,_+.02-Math.sin(b)*(d/2),-.6),i.box(.22,.34,g,s,x+d/2,_+.02+Math.sin(b)*(d/2),-.6);for(const C of[-1,1])for(const T of[-1,1])i.limb([x+C*d/2,_+.06,-.6+T*g/2],[x+C*v/2,_+p+.05,-.6+T*m/2],.2,.17,n,6)};h(42,26,24,11,3.4,11.95,0),i.box(23.4,1.5,10.4,s,0,15.7,-.6);for(let d=-11;d<=11;d+=1.1)i.box(.5,.9,10.55,r,d,15.75,-.6);h(29,15.6,14.4,5.4,3.6,16.25,-.1),i.box(13.8,1.1,4.9,s,-.15,20.2,-.6),h(18.4,9.2,8.2,.4,4.4,20.6,-.3,.035),i.limb([-4.6,24.9,-.6],[4.1,25.2,-.6],.26,.26,n,8);for(const d of[-4.6,4.1])i.lathe([[0,0],[.4,.05],[.26,.3],[.48,.62],[.2,1],[.1,1.5],[0,1.9]],c,d,25,-.6);for(let d=0;d<46;d++){const g=(l()-.5)*38;Math.abs(g)<9||i.add(bn(new fn(.12+l()*.38,0),.2,d),l()>.5?n:t,g,.08,11.6+l()*3.4,{ry:l()*6})}const u=i.build(),f=dn("GRHA SABHA PRAMANA","Universitas Gadjah Mada",9.8,1.55,{bg:"#3a2417",fg:"#f7e6c8",accent:"#e8b25e"});return f.position.set(-.6,11.42,9.02),u.add(f),u}function v_(){const i=new St,t=K.stone(),e=K.plaster(),n=K.genteng(),s=K.darkWood(),r=K.glass(),a=K.litWindow(),o=K.batik(),c=ct({texture:"paving",tile:3.2});i.box(33,.08,32,c,0,.04,0),i.box(36,6.8,1.2,e,0,3.4,-16),i.box(36.4,.9,1.5,t,0,.45,-16),i.box(31,5.4,5,e,0,9.4,-17.6),i.box(31.5,.7,5.4,o,0,11.6,-17.6),i.box(36.6,.3,6.4,t,0,6.9,-16.4);for(let u=-3;u<=3;u++){const f=u*4.6;i.box(2.7,4.2,.3,t,f,2.1,-15.35),i.add(new nn(1.35,1.35,.3,24,1,!1,-Math.PI/2,Math.PI),t,f,4.2,-15.35,{rx:-Math.PI/2}),i.box(2.1,4.1,.2,s,f,2.05,-15.24),i.add(new nn(1.05,1.05,.2,24,1,!1,-Math.PI/2,Math.PI),u===0?a:r,f,4.15,-15.24,{rx:-Math.PI/2}),i.box(.1,4,.12,K.iron(),f,2,-15.1),i.box(1.9,2.7,.3,t,f,9.4,-15.1),i.box(1.5,2.3,.2,u===-2?a:s,f,9.4,-14.98);for(let d=0;d<8;d++)i.box(1.4,.08,.1,s,f,8.45+d*.27,-14.86,{rx:.5})}i.hip(38,11,26,1,4.2,n,0,12,-17.4),i.box(38.2,.3,.22,s,0,12.02,-11.9),i.box(34,1.5,1.4,e,0,7.6,-13.1),i.box(34.5,.25,2,t,0,8.45,-13.1),i.box(34.2,.35,1.5,o,0,7.02,-13.1);for(const u of[-1,1]){for(let f=-12;f<=12;f+=6){const d=u===1&&f===0,g=d?2.5:5.7;if(i.box(1.5,.45,1.5,t,u*13,.22,f),i.box(1.25,.3,1.25,t,u*13,.6,f),i.rbox(.92,g,.92,.1,e,u*13,.7+g/2,f),d){i.add(bn(new fn(.55,1),.15,9),e,13,.7+g,f),i.rbox(.9,3.1,.9,.1,e,10.4,.5,f+.9,{rz:Math.PI/2+.06,ry:.25});for(let v=0;v<9;v++)i.add(bn(new fn(.14+v%4*.09,0),.2,v),e,11.4+Math.sin(v*2.2)*1.4,.12,f+1+Math.cos(v*1.7)*1.5)}else i.box(1.2,.2,1.2,o,u*13,6.32,f),i.box(1.5,.24,1.5,t,u*13,6.5,f)}i.box(1.3,.7,28,e,u*13,6.95,0),i.hip(5.4,30,.6,25,1.9,n,u*13,7.25,0)}const l=i.build(),h=dn("BALAIRUNG UGM","Gedung Pusat, Bulaksumur",7.6,1.2,{bg:"#24404a",fg:"#f7ecd8",accent:"#e8b25e"});return h.position.set(0,7.68,-12.3),l.add(h),l}function wd(){const i=new re,t=K.metal(),e=K.darkMetal(),n=K.concrete(),s=new St;s.cyl(4.5,4.9,.24,n,0,.12,0,{},48),s.cyl(3.9,4.1,.2,e,0,.32,0,{},48),s.add(new jt(4,.1,8,64),K.hazard(),0,.36,0,{rx:Math.PI/2});for(const p of[-1,1])s.limb([p*3.5,.3,.9],[p*2.85,2.5,0],.24,.16,t,8),s.limb([p*3.5,.3,-.9],[p*2.85,2.5,0],.24,.16,t,8),s.rbox(.9,1,1,.08,e,p*2.9,1,0,{rz:p*.5}),s.tube([[p*3.5,.3,.6],[p*4.6,.35,1.6],[p*5.4,.08,.6],[p*7.2,.06,1.8]],.075,K.iron()),s.tube([[p*3.4,.4,-.5],[p*4.8,.3,-1.4],[p*6,.08,-2.4],[p*6.6,.05,-4.2]],.06,K.iron());const r=[],a=[];[-Math.PI/3,0,Math.PI/3].forEach(p=>{const _=Math.sin(p)*3.4,x=Math.cos(p)*3.4;s.lathe([[.42,0],[.42,.12],[.26,.24],[.22,.85],[.36,1],[.36,1.08],[0,1.08]],t,_,.36,x);const b=Ot(3817544,2.4),C=new Rt(new Ys(.2,0),b);C.position.set(_,1.72,x),i.add(C),r.push(b),a.push(C)}),i.add(s.build());const o=new St;o.add(new jt(3.1,.26,14,80),e),o.add(new jt(3.38,.07,8,80),t,0,0,.12),o.add(new jt(3.38,.07,8,80),t,0,0,-.12);for(let p=0;p<16;p++){const _=p/16*Math.PI*2,x=p%4===0;o.rbox(x?.95:.5,x?.85:.66,x?.86:.7,.06,t,Math.cos(_)*3.14,Math.sin(_)*3.14,0,{rz:_+Math.PI/2})}const c=o.build(),l=Ot(8378598,2.2);c.add(new Rt(new jt(2.8,.045,8,96),l)),c.position.y=3.72,c.rotation.z=.14,i.add(c);const h=new re;h.position.y=3.72;const u=new rn(.05,.22,.05);for(let p=0;p<36;p++){const _=p/36*Math.PI*2,x=new Rt(u,l);x.position.set(Math.cos(_)*2.58,Math.sin(_)*2.58,0),x.rotation.z=_+Math.PI/2,p%3===0&&(x.scale.y=1.7),h.add(x)}i.add(h);const f=new xe({uniforms:{uTime:Ie.uTime,uPower:{value:.2},uA:{value:new Tt(2789304)},uB:{value:new Tt(14220287)}},vertexShader:"varying vec2 vP; void main() { vP = position.xy / 2.75; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      varying vec2 vP; uniform float uTime, uPower; uniform vec3 uA, uB;
      float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
      void main() {
        float r = length(vP);
        if (r > 1.0) discard;
        float t = uTime * (0.25 + uPower);
        float a = log(r + 0.08) * 2.6 + t;
        mat2 m = mat2(cos(a), sin(a), -sin(a), cos(a));
        vec2 q = m * vP * 3.2;
        float n = noise(q * 1.6 + t) * 0.6 + noise(q * 4.3 - t) * 0.4;
        float veil = smoothstep(0.38, 0.9, n + (1.0 - r) * 0.18);
        float rim = smoothstep(0.7, 1.0, r);
        float core = exp(-r * r * 7.0) * uPower;
        vec3 c = mix(uA, uB, veil * 0.7 + core) * (0.35 + veil * 1.8 + rim * 1.2 + core * 4.0) * (0.35 + uPower * 1.5);
        gl_FragColor = vec4(c, clamp(0.14 + veil * 0.5 + rim * 0.35 + core, 0.0, 1.0) * (0.35 + 0.65 * uPower));
      }`,transparent:!0,depthWrite:!1,side:Te}),d=new Rt(new di(2.75,64),f);d.position.y=3.72,i.add(d);const g=new Tt(2789304),v=new Tt(14715434),m=[7332078,13214463,16762977];return{group:i,update(p,_,x){const b=x/100;h.rotation.z=p*(.25+_*.25+b*2.2),f.uniforms.uPower.value=.16+_*.13+b*.6,f.uniforms.uA.value.copy(x>=100?v:g),l.color.setHex(x>=100?16762977:_>0?8378598:3037539),r.forEach((C,T)=>{C.color.setHex(T<_?m[T]:2764598),a[T].rotation.y=p*1.4,a[T].position.y=1.72+Math.sin(p*1.6+T)*.04})}}}function Cd(i,t,e,n=16742960){const s=new St,r=Je(t),a=K.darkConcrete(),o=ct({texture:"concrete",tile:2,color:7234138}),c=90;for(let u=0;u<c;u++){const f=r()*Math.PI*2,d=i*(.72+r()*.5),g=Math.cos(f)*d,v=Math.sin(f)*d;e(g,v)&&(r()>.72?s.box(.9+r()*1.5,.16,.7+r()*1.1,a,g,.12+r()*.16,v,{ry:-f+r()*.6,rz:.18+r()*.4,rx:(r()-.5)*.3}):s.add(bn(new fn(.12+r()*r()*.6,1),.16,u),o,g,.05,v,{ry:r()*6,rx:r()*6}))}const l=s.build(),h=new Rt(new di(i*1.5,64),new xe({uniforms:{uGlow:{value:new Tt(n)},uTime:Ie.uTime},vertexShader:`varying vec2 vP; void main() { vP = position.xy / ${(i*1.5).toFixed(2)}; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
        varying vec2 vP; uniform vec3 uGlow; uniform float uTime;
        float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
        float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
          return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
        float fbm(vec2 p) { return noise(p) * 0.55 + noise(p * 2.1 + 3.0) * 0.28 + noise(p * 4.3 + 9.0) * 0.17; }
        void main() {
          float r = length(vP);
          float a = atan(vP.y, vP.x);
          float edge = r + (fbm(vP * 5.0) - 0.5) * 0.35;
          float burn = smoothstep(0.95, 0.3, edge);
          float crack = abs(fbm(vec2(a * 2.6, 0.0) + vP * 3.4) - 0.5);
          float line = smoothstep(0.009, 0.0, crack) * smoothstep(0.85, 0.4, edge) * smoothstep(0.2, 0.4, r) * smoothstep(0.42, 0.62, noise(vP * 7.0 + 20.0));
          float pulse = 0.65 + 0.35 * sin(uTime * 0.8 + r * 9.0);
          vec3 c = vec3(0.018, 0.014, 0.013) + uGlow * line * 2.6 * pulse;
          gl_FragColor = vec4(c, max(burn * 0.78, line));
        }`,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return h.rotation.x=-Math.PI/2,h.position.y=.015,l.add(h),l}function Ad(){const i=new St,t=K.white(),e=K.gold(),n=K.stone();i.box(5.6,.26,5.6,n,0,.13,0),i.box(4.9,.28,4.9,n,0,.4,0),i.box(4.2,.34,4.2,t,0,.71,0),i.box(3.5,.34,3.5,t,0,1.05,0);const s=(d,g,v)=>{i.box(d,g,d,t,0,v+g/2,0);for(let m=0;m<4;m++){const p=m*Math.PI/2,_=(E,L,R,y,S,I)=>i.box(E,L,S,I,Math.sin(p)*(d/2)+Math.cos(p)*R,v+y,Math.cos(p)*(d/2)-Math.sin(p)*R,{ry:p}),x=d*.68,b=g*.72;_(x,.07,0,g/2+b/2,.08,e),_(x,.07,0,g/2-b/2,.08,e),_(.07,b,x/2,g/2,.08,e),_(.07,b,-x/2,g/2,.08,e);const C=Math.sin(p)*(d/2+.03),T=Math.cos(p)*(d/2+.03);i.add(new nn(x*.2,x*.2,.08,8).rotateX(Math.PI/2),e,C,v+g/2,T,{ry:p})}},r=(d,g)=>{i.box(d+.5,.14,d+.5,t,0,g+.07,0),i.box(d+.74,.12,d+.74,e,0,g+.2,0),i.box(d+.4,.16,d+.4,t,0,g+.34,0)};s(2.7,2.1,1.22),r(2.7,3.32),s(2.2,2.6,3.74),r(2.2,6.34),s(1.75,1.7,6.76),r(1.75,8.46);for(const[d,g]of[[1,1],[1,-1],[-1,1],[-1,-1]])i.add(new xn(.2,.7,4),e,d*.95,9.2,g*.95,{ry:Math.PI/4}),i.add(new xn(.16,.5,4),e,d*1.2,7,g*1.2,{ry:Math.PI/4});i.cyl(.75,.95,.4,t,0,9.05,0,{},8),i.add(bn(new nn(.62,.74,.4,14,2),.09,4),t,0,9.4,0);const a=i.build(),o=new St,c=new nn(.16,.86,3,48,60),l=c.attributes.position;for(let d=0;d<l.count;d++){const g=l.getX(d),v=l.getZ(d),m=l.getY(d),p=Math.atan2(v,g),_=1+.13*Math.pow(Math.abs(Math.sin(p*2+m*2.8)),.7);l.setX(d,g*_),l.setZ(d,v*_)}c.computeVertexNormals(),o.add(c,t),o.cyl(1.02,.7,.28,e,0,-1.6,0,{},24),o.add(bn(new fn(.62,2),.12,6),t,0,-1.85,0,{s:[1,.55,1]}),o.cyl(.26,.2,.14,e,0,1.55,0),o.sphere(.27,e,0,1.82,0),o.cyl(.015,.06,.6,e,0,2.3,0);const h=o.build();h.position.y=12.8;const u=new Rt(new Ms(.42,0),Ot(16753980,3.4));u.scale.y=1.6,u.position.y=10.4;const f=dn("TUGU PAL PUTIH","Poros Sumbu Filosofis",1.7,.46,{bg:"#2d1d12",fg:"#f7e6c8",accent:"#e8b25e"});return f.position.set(0,1.62,1.42),a.add(h,u,f),{group:a,floatingSpire:h,crystal:u}}function Pd(i,t){const e=new St,n=K.plaster(),s=K.stone(),r=K.iron(),a=Je(5),o=(c,l,h)=>{const u=Math.round(c/6),f=c/u;for(let d=0;d<=u;d++){const[g,v]=l(-c/2+d*f);if(e.box(.8,2.5,.8,n,g,1.25,v,{ry:h}),e.box(1.05,.2,1.05,s,g,2.6,v,{ry:h}),d===u)break;const[m,p]=l(-c/2+(d+.5)*f);if(e.box(f-.8,.95,.42,n,m,.47,p,{ry:h}),e.box(f-.8,.12,.56,s,m,1,p,{ry:h}),a()>.86)continue;const _=a()>.85?.16:0;for(const x of[1.25,2.15])e.box(f-.8,.06,.05,r,m,x,p,{ry:h,rx:_});for(let x=1;x<16;x++){const[b,C]=l(-c/2+(d+x/16)*f);e.box(.035,1.35,.035,r,b,1.72,C,{ry:h})}}};return o(i*2,c=>[c,-t],0),o(i*2,c=>[c,t],0),o(t*2,c=>[-i,c],Math.PI/2),o(t*2,c=>[i,c],Math.PI/2),e.build()}function Rd(i,t,e=3){const n=new St,s=Je(e),r=K.plaster(),a=K.genteng(),o=K.glass(),c=K.litWindow(),l=(h,u,f)=>{const d=18+s()*18,g=10+s()*6,v=2+Math.floor(s()*3),m=v*3.8,p=Math.cos(f),_=Math.sin(f),x=(b,C)=>[h+b*p+C*_,u-b*_+C*p];n.box(d,m,g,r,h,m/2,u,{ry:f}),n.hip(d+3,g+3,d*.62,.6,4.4,a,h,m,u,{ry:f});for(let b=0;b<v;b++)for(let C=-d/2+2;C<d/2-1;C+=3){const[T,E]=x(C,g/2+.03);n.box(1.7,1.9,.1,s()>.94?c:o,T,b*3.8+2.1,E,{ry:f})}};for(let h=0;h<4;h++)l(-i-24-s()*22,-t+14+h*((t*2-10)/3),Math.PI/2);for(let h=0;h<4;h++)l(i+24+s()*22,-t+14+h*((t*2-10)/3),-Math.PI/2);for(const h of[-.8,.7])l(h*i,-t-30-s()*14,0);return n.build(!1)}function us(i,t,e,n,s=0){const r=ct({color:2376764,roughness:.5,metalness:.5,weather:.3}),a=K.gold(),o={rz:s};i.lathe([[.22,0],[.22,.16],[.12,.2],[.13,.7],[.16,.74],[.075,.9],[.07,4.1],[.12,4.2],[.05,4.35]],r,t,0,e,o,10);for(const c of[-1,1])i.tube([[t-s*4,4,e],[t-s*4+c*.45,4.42,e],[t-s*4+c*.85,4.15,e]],.035,r,10),i.lathe([[.05,.62],[.24,.5],[.2,.44]],a,t-s*4+c*.85,3.62,e,{},6),i.lathe([[.1,0],[.2,.44]],n?__:K.glass(),t-s*4+c*.85,3.62,e,{},6)}const __=Ot(16761466,3.2);function x_(i){const t=new St,e=Je(i*71),n=ct({texture:"metal",tile:3.4,color:6266762,metalness:.3}),s=ct({texture:"metal",tile:3,color:14921804,metalness:.3}),r=K.iron(),a=K.glass(),o=ct({color:1841947,roughness:.95}),c=3.1,l=8.6;t.rbox(c,1.25,l,.14,n,0,1.02,0),t.box(c+.03,.26,l-.3,s,0,1.34,0),t.rbox(c,.42,l,.18,n,0,3,0),t.box(c-.24,1.3,l-.24,a,0,2.2,0);for(let d=0;d<=6;d++){const g=-l/2+.16+d/6*(l-.32);for(const v of[-1,1])t.box(.12,1.3,.2,n,v*(c/2-.07),2.2,g)}for(const d of[-1,1]){t.box(.14,1.3,.16,n,d*(c/2-.1),2.2,l/2-.08);for(const g of[-2.7,2.5])t.cyl(.52,.52,.34,o,d*(c/2-.16),.5,g,{rz:Math.PI/2},20),t.cyl(.24,.24,.36,K.metal(),d*(c/2-.15),.5,g,{rz:Math.PI/2},12);t.cyl(.13,.13,.06,a,d*1.1,.95,l/2+.01,{rx:Math.PI/2})}t.box(c-.5,.24,.16,r,0,.52,l/2+.03),t.box(1.5,.1,2.4,n,.2,3.28,-1),t.box(.08,2.1,.9,r,c/2+.03,1.7,1.1,{ry:.25});for(let d=0;d<5;d++)t.box(.4+e()*.7,.05,.3+e()*.5,e()>.5?n:r,-c/2-.5-e()*.9,.05,(e()-.5)*l,{ry:e()*6,rz:e()*.15});const h=new re,u=t.build();u.rotation.z=(e()-.5)*.07,u.rotation.x=(e()-.5)*.03,h.add(u);const f=dn("TRANS JOGJA","Koridor Malioboro – Tugu",2,.34,{bg:"#141414",fg:"#ffb648",accent:"#ff9a3c"},.7);return f.position.set(0,3,l/2+.03),u.add(f),h}function Ir(i,t,e,n,s){const r=new St,a=Je(s),o=[16774368,13623508,15781304,15257496,12569302,15130064],c=K.stone(),l=K.genteng(),h=K.darkWood(),u=K.glass(),f=K.litWindow(),d=ct({texture:"metal",tile:2,color:9146256,metalness:.35}),g=[["BATIK SEKAR JAGAD","Grosir & Eceran"],["GUDEG BU MARNI","Buka 24 Jam"],["BAKPIA 2041","Oleh-oleh Khas Jogja"],["ANGKRINGAN LIK DAR","Kopi Joss"],["TOKO BUKU SUDIRMAN","Kitab & Alat Tulis"],["BENGKEL SEPEDA ONTHEL","Servis & Onderdil"],["FOTO KOPI CERIA","Jilid, Cetak, Laminasi"]],v=new re;let m=t,p=Math.floor(a()*g.length);for(;m<e-3;){const _=Math.min(5.5+a()*4,e-m),x=2+(a()>.55?1:0),b=.6+x*3.5,C=m+_/2,T=K.plasterTint(o[Math.floor(a()*o.length)]),E=8,L=U=>i+n*U;r.box(E,b,_-.06,T,L(-E/2),b/2,C),r.box(E+.2,.6,_,c,L(-E/2+.1),.3,C),r.box(.16,2.7,_-1.6,d,L(.02),1.95,C);for(let U=0;U<12;U++)r.box(.05,.05,_-1.7,h,L(.12),.75+U*.22,C);r.box(1.7,.12,_-.7,l,L(.75),3.62,C,{rz:-n*.24});for(const U of[-1,1])r.limb([L(.05),2.9,C+U*(_/2-.6)],[L(1.4),3.42,C+U*(_/2-.6)],.035,.035,h,6);const R=Math.max(2,Math.round(_/2.4));for(let U=1;U<x;U++){const G=.6+U*3.5+1.75;r.box(.24,.18,_,c,L(.06),G-1.7,C);for(let B=0;B<R;B++){const j=C+((B+.5)/R-.5)*(_-.6);r.box(.16,2,1.2,c,L(.02),G,j),r.box(.14,1.7,.92,a()>.86?f:u,L(.06),G,j);const N=a()>.4?.5:0;for(const J of[-1,1])r.box(.06,1.75,.46,h,L(.14+N*.2),G,j+J*(.24+N*.42),{ry:J*N*n})}}a()>.45?r.hip(E+1.4,_+.9,.5,Math.max(.6,_-5),2.4,l,L(-E/2+.2),b,C):(r.box(.4,1.1,_,T,L(-.2),b+.5,C),r.box(.6,.18,_+.1,c,L(-.2),b+1.1,C),r.box(.44,.9,_*.4,T,L(-.2),b+1.5,C));const[y,S]=g[p++%g.length],I=Math.min(_-1.4,4.6),P=dn(y,S,I,.95,{bg:["#6e2a20","#1f3b4d","#2f4a34","#4a2f52"][p%4]},.22);P.position.set(L(.2),4.35,C),P.rotation.y=n*Math.PI/2,v.add(P),m+=_}return v.add(r.build()),v}function y_(i,t){const e=new St,n=K.concrete(),s=K.iron();return t.forEach((r,a)=>{e.cyl(.12,.19,8.6,n,i,4.3,r,{rz:a%2?.02:-.03},10),e.box(1.9,.12,.12,s,i,7.9,r),e.box(1.4,.1,.1,s,i,7.3,r);const o=t[a+1];if(o!==void 0)for(const[c,l,h]of[[-.85,7.95,.9],[0,7.95,1.1],[.85,7.95,.8],[-.6,7.35,1.4],[.6,7.35,1.6]])e.tube([[i+c,l,r],[i+c,l-h,(r+o)/2],[i+c,l,o]],.022,s,14)}),e.build()}function b_(i,t){const e=new St,n=K.wood(),s=ct({color:9071690,roughness:.95,weather:.3}),r=Je(44);for(let a=-i;a<i;a+=.34)r()>.94||e.box(.27,.07,t-r()*.3,n,a+.16,-.035+(r()-.5)*.025,(r()-.5)*.14,{ry:(r()-.5)*.05,rx:(r()-.5)*.02});for(const a of[-1,1]){const o=a*t/2;e.limb([-i,-.12,o*.8],[i,-.12,o*.8],.07,.07,s,6);for(const c of[-i,i])e.cyl(.16,.2,2.6,n,c,1.2,o,{},10),e.cyl(.21,.21,.12,s,c,1.75,o,{},10),e.limb([c,2.2,o],[c+Math.sign(c)*2.6,0,o*1.25],.04,.04,s,6);for(const[c,l]of[[1.95,.85],[1.2,.55]]){const h=[];for(let u=0;u<=10;u++){const f=u/10;h.push([-i+f*i*2,c-l*4*f*(1-f),o])}e.tube(h,.04,s,40)}for(let c=1;c<14;c++){const l=c/14,h=-i+l*i*2;e.limb([h,-.1,o],[h,1.95-.85*4*l*(1-l),o],.018,.018,s,5)}}return e.build()}function S_(){const i=new St,t=ct({texture:"metal",tile:1.6,color:14673628,metalness:.35}),e=ct({color:12576470,roughness:.12,metalness:.1,transparent:!0,opacity:.2,side:Te,weather:0}),n=ct({color:5073466,roughness:.9,weather:.2}),s=Je(8),r=12,a=9.1,o=(g,v,m)=>[Math.cos(g)*v,m,Math.sin(g)*v],c=[[a,0],[a,3.2],[7.4,5.4],[4.2,7],[1.1,7.7]],l=[];for(let g=0;g<r;g++){const v=g/r*Math.PI*2,m=(g+1)/r*Math.PI*2;for(let p=0;p<c.length;p++){const[_,x]=c[p];if(p>0&&i.limb(o(v,_,x),o(m,_,x),.055,.055,t,6),p<c.length-1){const[b,C]=c[p+1];if(i.limb(o(v,_,x),o(v,b,C),.075,.075,t,6),p>0&&s()>.22){const T=[o(v,_,x),o(m,_,x),o(m,b,C),o(v,b,C)];l.push(...T[0],...T[1],...T[2],...T[0],...T[2],...T[3])}}}if(s()>.35){const p=[];for(let _=0;_<=8;_++)p.push(o(v+Math.sin(_*1.4+g)*.05,a+.05-Math.max(0,_-4)*.42,_*.78*(_>4?.94:.95)));i.tube(p,.045,n,26)}}i.lathe([[0,0],[1.2,0],[.9,.35],[.3,.6],[.08,1.4],[0,1.5]],t,0,7.65,0,{},12);const h=ct({texture:"labTile",tile:2.4,color:15133920});i.cyl(a+.25,a+.4,.12,h,0,0,0,{},r);const u=ct({texture:"forestFloor",tile:1.5});for(let g=0;g<6;g++){const v=(g+.5)/6*Math.PI*2;i.box(3,.55,.9,K.wood(),Math.cos(v)*6.9,.28,Math.sin(v)*6.9,{ry:-v+Math.PI/2}),i.box(2.8,.1,.72,u,Math.cos(v)*6.9,.56,Math.sin(v)*6.9,{ry:-v+Math.PI/2})}const f=i.build(),d=new me;return d.setAttribute("position",new Wt(l,3)),d.setAttribute("uv",new Wt(new Float32Array(l.length/3*2),2)),d.computeVertexNormals(),f.add(new Rt(d,e)),f}const he=(i,t=.55,e=0)=>ct({color:i,roughness:t,metalness:e,weather:0}),vn=(i,t,e=0,n=0,s=0)=>{const r=new Rt(i,t);return r.position.set(e,n,s),r};function Ts(i){const t=new St,e=he(11186356,.32,.85),n=he(2960432,.6,.3),s=[];switch(i){case"battery":t.cyl(.036,.036,.05,e,0,-.075,0,{},20),t.cyl(.036,.036,.03,e,0,.088,0,{},20),t.cyl(.014,.014,.02,e,0,.112,0,{},12);for(const a of[0,2.1,4.2])t.box(.01,.15,.01,n,Math.cos(a)*.036,0,Math.sin(a)*.036);s.push(vn(new nn(.031,.031,.135,20),Ot(10215530,1.8),0,.008,0));break;case"medkit":{const a=he(13187116),o=he(16051680);t.rbox(.25,.17,.085,.022,a,0,-.125,0),t.box(.252,.008,.087,n,0,-.095,0);for(const c of[-1,1])t.box(.034,.1,.003,o,0,-.135,c*.0435),t.box(.1,.034,.003,o,0,-.135,c*.0435),t.rbox(.03,.03,.012,.004,e,c*.075,-.095,.046);t.tube([[-.07,-.045,0],[-.06,0,0],[.06,0,0],[.07,-.045,0]],.012,n,16);break}case"jamu":{const a=ct({color:14715410,roughness:.12,metalness:.1,emissive:13134336,emissiveIntensity:.35,weather:0});t.lathe([[0,-.1],[.036,-.1],[.039,-.09],[.039,.02],[.034,.05],[.014,.085],[.014,.125],[0,.125]],a,0,0,0,{},22),t.cyl(.0165,.0165,.028,he(11108687,.9),0,.135,0,{},14),t.cyl(.0398,.0398,.062,he(15852742,.9),0,-.035,0,{},22),t.cyl(.0402,.0402,.014,he(5077562,.9),0,-.012,0,{},22);break}case"kopi":{const a=he(15262420,.4);t.lathe([[0,-.05],[.034,-.05],[.041,.05],[.037,.05],[.032,-.04],[0,-.04]],a,0,0,0,{},24);for(const o of[.034,-.03])t.add(new jt(o>0?.0402:.0355,.0022,6,28),he(4157327),0,o,0,{rx:Math.PI/2});t.add(new jt(.024,.006,8,20),a,.05,0,0),t.cyl(.0365,.0365,.003,he(2364428,.2),0,.034,0,{},22),s.push(vn(new fn(.013,0),Ot(16738852,3),.008,.04,.004));break}case"flare":t.cyl(.018,.018,.2,he(12728870,.7),0,0,0,{},16),t.cyl(.0195,.0195,.03,e,0,-.095,0,{},16),t.cyl(.0188,.0188,.05,he(15852742,.9),0,.02,0,{},16),t.cyl(.014,.0185,.03,n,0,.112,0,{},16),s.push(vn(new Ee(.009,10,8),Ot(16734768,4),0,.13,0));break;case"emp":t.sphere(.047,he(4150624,.4,.6),0,0,0,{s:[1,1.12,1]},22);for(const a of[-.028,.028])t.add(new jt(.043,.005,8,26),e,0,a,0,{rx:Math.PI/2});t.cyl(.018,.022,.035,e,0,.062,0,{},14),t.rbox(.014,.075,.01,.004,e,.03,.05,0,{rz:.35}),t.add(new jt(.015,.0025,6,18),e,-.03,.075,0),s.push(vn(new jt(.0485,.0045,8,30).rotateX(Math.PI/2),Ot(7259903,3)));break;case"petasan":{const a=[13777454,14722350,13185102];for(let o=0;o<7;o++){const c=o/6*Math.PI*2,l=o===6?0:.026;t.cyl(.0125,.0125,.105,he(a[o%3],.8),Math.cos(c)*l,0,Math.sin(c)*l,{},12)}t.cyl(.0405,.0405,.018,he(15852742,.9),0,0,0,{},20),t.tube([[0,.05,0],[.01,.075,.004],[-.008,.095,0],[.012,.118,0]],.0028,he(12034682,.9),12),s.push(vn(new Ee(.006,8,6),Ot(16756816,4),.012,.12,0));break}case"crystal":{const a=ct({color:10185704,roughness:.1,metalness:.2,emissive:8010976,emissiveIntensity:.9,weather:0}),o=(c,l,h,u,f,d)=>{t.add(new xn(l,c*.4,6),a,h-f*c*.55,c*.62,u+d*c*.55,{rz:f,rx:d}),t.cyl(l,l*.8,c*.5,a,h-f*c*.16,c*.18,u+d*c*.16,{rz:f,rx:d},6)};o(.2,.025,0,0,.04,0),o(.13,.018,.028,.005,-.4,.1),o(.11,.016,-.026,.008,.48,-.1),t.cyl(.032,.026,.05,n,0,-.045,0,{},12),s.push(vn(new jt(.031,.004,8,24).rotateX(Math.PI/2),Ot(13081599,3),0,-.02,0));break}case"scanner":{t.rbox(.085,.15,.03,.012,he(4016714,.5,.2),0,.03,0),t.rbox(.05,.08,.034,.012,n,0,-.07,0),t.cyl(.004,.005,.07,e,.032,.135,0,{},8);for(let l=0;l<3;l++)t.cyl(.0065,.0065,.006,he(14721082),-.022+l*.022,-.022,.017,{rx:Math.PI/2},12);const a=document.createElement("canvas");a.width=a.height=128;const o=a.getContext("2d");o.fillStyle="#0a2220",o.fillRect(0,0,128,128),o.strokeStyle="#8ff5e6",o.lineWidth=3;for(const l of[16,34,52])o.beginPath(),o.arc(64,64,l,0,7),o.stroke();o.fillStyle="#ffb45c";for(const[l,h]of[[84,40],[40,78],[92,88]])o.fillRect(l,h,9,9);const c=Ot(16777215,1.3,{map:new ui(a)});c.map.colorSpace=Be,s.push(vn(new sn(.068,.07),c,0,.055,.0158));break}case"crowbar":{const a=he(10107690,.45,.5);t.cyl(.0125,.0125,.44,a,0,.12,0,{},8),t.tube([[0,.33,0],[0,.375,0],[0,.405,-.025],[0,.4,-.07],[0,.375,-.098]],.0125,a,18);for(const o of[-1,1])t.box(.008,.008,.045,e,o*.007,.36,-.115,{rx:-.65,ry:o*.1});t.box(.026,.05,.007,e,0,-.12,0,{rx:.16}),t.cyl(.0165,.0165,.12,n,0,0,0,{},12);break}}const r=t.build(!1);for(const a of s)r.add(a);return r}function kd(){const i=new St,t=he(3356218,.45,.55);i.cyl(.02,.02,.17,t,0,0,0,{},18);for(let s=0;s<6;s++)i.add(new jt(.0202,.0018,6,22),he(2039842),0,-.06+s*.018,0,{rx:Math.PI/2});i.lathe([[.02,0],[.034,.04],[.036,.075],[.032,.078],[.03,.066]],t,0,.08,0,{},22),i.rbox(.01,.022,.012,.003,he(14712890),.02,.05,0);const e=i.build(!1),n=Ot(16770749,4);return e.add(vn(new di(.031,22).rotateX(-Math.PI/2),n,0,.15,0)),{group:e,lens:n}}function M_(i){const t=new St,e=he(11186356,.32,.85),n=[];if(i==="core")t.add(new jt(.1,.014,10,32),e,0,.12,0),t.add(new jt(.1,.011,10,32),K.darkMetal(),0,.12,0,{ry:Math.PI/2}),t.cyl(.03,.036,.04,e,0,0,0),n.push(vn(new Ys(.048,1),Ot(8381680,2.6),0,.12,0));else if(i==="coolant"){for(const r of[-.06,.13])t.cyl(.042,.042,.03,e,0,r,0,{},20);for(const r of[0,1.57,3.14,4.71])t.cyl(.004,.004,.17,e,Math.cos(r)*.036,.035,Math.sin(r)*.036,{},6);n.push(vn(new nn(.03,.03,.16,20),Ot(8376575,1.5),0,.035,0))}else if(i==="keycard")t.rbox(.09,.058,.005,.004,he(15854296,.4),0,.05,0),t.box(.09,.014,.006,he(3108751),0,.068,0),n.push(vn(new rn(.016,.012,.007),Ot(16761446,2.4),-.028,.045,0));else{const r=he(13138762,.28,.9);t.add(new jt(.085,.016,10,32),e,0,.1,0);for(let a=0;a<16;a++){const o=a/16*Math.PI*2;t.add(new jt(.02,.0035,6,12),r,Math.cos(o)*.085,.1+Math.sin(o)*.085,0,{rx:Math.PI/2,ry:o})}n.push(vn(new jt(.058,.004,8,32),Ot(13214463,3),0,.1,0))}const s=t.build(!1);for(const r of n)s.add(r);return s}function Ld(i,t){const e=new re,n=Ts(i);n.scale.setScalar(i==="crowbar"?1.5:2.3),n.rotation.z=i==="crowbar"?.9:.16,n.position.y=.52,n.traverse(a=>a.castShadow=!0);const s=new Tt(t),r=new Rt(new Js(.27,.3,40).rotateX(-Math.PI/2),Ot(s.getHex(),1.6,{transparent:!0,opacity:.75,side:Te,depthWrite:!1}));return r.position.y=.035,e.add(n,r),e.userData.item=n,e.userData.phase=Math.random()*6,e}function Id(i,t){const e=i.userData.item;e&&(e.rotation.y=t*.9+i.userData.phase,e.position.y=.52+Math.sin(t*1.8+i.userData.phase)*.05)}function ci(i,t,e,n){const s=new St;i(s);const r=s.build();return r.position.set(t,e,n),r}function tl(i){const t=new re,e=ct({color:14275268,roughness:.82,weather:.25}),n=ct({color:qe[i].colorHex,roughness:.6,weather:.25}),s=ct({color:3421242,roughness:.75,weather:.2}),r=ct({color:9409690,roughness:.4,metalness:.7,weather:.2}),a=ct({color:2759698,roughness:.08,metalness:.9,emissive:16752714,emissiveIntensity:.18,weather:0}),o=(R,y)=>new xa(R,y,5,12),c=R=>ci(y=>{y.add(o(.095,.24),e,0,-.18,0),y.rbox(.17,.12,.12,.04,n,0,-.38,-.05),y.add(o(.082,.22),e,0,-.55,.01),y.rbox(.17,.14,.29,.05,s,0,-.77,-.04)},R*.12,.84,0),l=R=>ci(y=>{y.sphere(.115,n,0,0,0),y.add(o(.072,.2),e,R*.03,-.16,0),y.add(o(.064,.2),e,R*.045,-.4,-.05,{rx:.25}),y.rbox(.13,.08,.13,.03,n,R*.05,-.49,-.08),y.sphere(.075,s,R*.05,-.58,-.1)},R*.29,1.3,0),h=c(-1),u=c(1),f=l(-1),d=l(1),g=new St;g.lathe([[0,0],[.19,.02],[.2,.12],[.17,.22],[.22,.42],[.225,.52],[.13,.62],[0,.64]],e,0,.78,0,{s:[1.05,1,.78]}),g.rbox(.4,.09,.3,.03,s,0,.9,0),g.rbox(.28,.2,.08,.03,n,0,1.18,-.16),g.rbox(.12,.08,.05,.02,r,.05,1.19,-.21),g.add(new jt(.15,.035,8,24),r,0,1.4,0,{rx:Math.PI/2}),g.rbox(.36,.5,.17,.05,s,0,1.12,.22);for(const R of[-1,1])g.add(o(.065,.3),r,R*.1,1.14,.33),g.tube([[R*.13,1.36,.28],[R*.24,1.45,.12],[R*.13,1.42,-.08]],.018,s,12),g.rbox(.05,.42,.02,.01,n,R*.12,1.2,-.185);t.add(g.build(),h,u,f,d);const v=new re;v.position.set(.05,-.58,-.12),v.rotation.x=-1.1,d.add(v);const m=Ot(9426580,2.4),p=new Rt(new rn(.05,.26,.02),m);p.position.set(0,1.14,.41),t.add(p);const _=new re;_.position.set(0,1.54,0);const x=new St;x.sphere(.195,e,0,.02,0,{s:[1,1.05,1.05]},24),x.sphere(.165,a,0,.02,-.062,{s:[1,.78,.98]},24),x.add(new jt(.15,.02,8,28),n,0,.02,-.115,{s:[1.06,.82,1]}),x.rbox(.07,.07,.15,.02,r,.19,.08,-.06),x.cyl(.006,.006,.22,r,-.17,.22,.05),_.add(x.build());const b=new Rt(new di(.028,12),Ot(16770749,5));b.position.set(.19,.08,-.137),b.rotation.y=Math.PI,_.add(b);const C=new Uu(16771528,18,27,Math.PI/6,.65,.9);C.position.set(.19,.08,-.15);const T=new ge;T.position.set(.16,.05,-10),_.add(C,T),C.target=T;const E=new xn(2.6,8,32,1,!0);E.rotateX(Math.PI/2),E.translate(.19,.08,-4.12);const L=new Rt(E,new xe({vertexShader:`varying float vD; varying float vF;
        void main() {
          vD = clamp(-position.z / 8.0, 0.0, 1.0);
          vec3 n = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vF = abs(dot(n, normalize(-mv.xyz)));
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`varying float vD; varying float vF;
        void main() { float a = pow(1.0 - vD, 2.2) * vF * vF * 0.2; gl_FragColor = vec4(vec3(1.0, 0.86, 0.66) * a, a); }`,transparent:!0,side:Te,depthWrite:!1,blending:oi}));return _.add(L),t.add(_),{root:t,headGroup:_,leftArm:f,rightArm:d,leftLeg:h,rightLeg:u,spotLight:C,spotTarget:T,beamCone:L,batteryMat:m,walkPhase:0,hand:v,heldId:null,bubble:null}}function el(i,t,e,n,s,r,a,o,c){i.root.rotation.y=r,i.headGroup.rotation.x=a,s?(i.root.rotation.z=1.35,i.spotLight.color.setHex(16734780),i.spotLight.intensity=5+4*Math.sin(performance.now()*.006),i.beamCone.visible=!1):(i.root.rotation.z=0,i.spotLight.color.setHex(16771528),i.spotLight.intensity=o?18:0,i.beamCone.visible=o),i.root.scale.y=n&&!s?.74:1,e&&!s?i.walkPhase+=t*9.5:i.walkPhase=0;const l=Math.sin(i.walkPhase)*.55;i.leftLeg.rotation.x=l,i.rightLeg.rotation.x=-l,i.leftArm.rotation.x=.12-l*.8,i.rightArm.rotation.x=.12+l*.8,i.batteryMat.color.setHex(c>55?9426580:c>25?16757575:16732216)}function T_(i,t){t!==i.heldId&&(i.heldId=t,i.hand.clear(),t&&i.hand.add(Ts(t))),t&&(i.rightArm.rotation.x=.95+i.rightArm.rotation.x*.25)}function E_(i,t,e,n){if(!e&&!n){i.bubble&&(i.bubble.visible=!1);return}i.bubble||(i.bubble=new Rt(new Ee(1,36,24),Ma(16777215,2.6,.03)),i.bubble.position.y=.95,i.root.add(i.bubble)),i.bubble.visible=!0,i.bubble.scale.set(.95,1.15,.95).multiplyScalar(1+Math.sin(t*5)*.02),i.bubble.material.uniforms.uColor.value.setHex(e?16747098:8378522)}function w_(i){const t=Ma(10475752,1.7,.1);i.ghostMat=t;const e=new St;e.lathe([[0,0],[.15,.02],[.17,.14],[.13,.28],[.19,.5],[.17,.58],[.06,.64],[.055,.7]],t,0,.86,0,{s:[1.1,1,.75]}),e.sphere(.115,t,0,1.68,-.02,{s:[.92,1.15,1]}),e.rbox(.28,.24,.1,.04,t,.2,.92,.1);const n=e.build(!1),s=c=>ci(l=>{l.limb([0,0,0],[0,-.42,-.03],.085,.065,t),l.limb([0,-.42,-.03],[0,-.84,.04],.062,.045,t)},c*.09,.88,0),r=c=>ci(l=>{l.limb([0,0,0],[c*.05,-.28,.02],.05,.042,t),l.limb([c*.05,-.28,.02],[c*.03,-.54,-.1],.04,.03,t)},c*.2,1.38,0),a=s(-1),o=s(1);i.leftLimb=r(-1),i.rightLimb=r(1),i.legs=[a,o],i.body.add(n,a,o,i.leftLimb,i.rightLimb)}function C_(i){const t=ct({texture:"bark",tile:.7,color:10259066,weather:.2}),e=ct({color:5905436,roughness:.5,weather:0}),n=ct({color:5904928,roughness:.5,side:Te,weather:0,emissive:2753542,emissiveIntensity:.8}),s=Ot(12724254,3);i.coreMat=s;const r=new St;r.limb([0,1.15,.05],[.03,1.55,.12],.13,.1,t),r.limb([.03,1.55,.12],[0,2.08,.02],.09,.1,t);for(let l=0;l<6;l++){const h=1.46+l*.1,u=.2+Math.sin(l/5*Math.PI)*.1;for(const f of[-1,1])r.tube([[0,h+.05,.13],[f*u,h+.03,.04],[f*u*.75,h-.05,-.17],[f*.05,h-.07,-.2]],.02,t,10)}r.sphere(.11,s,0,1.72,-.03,{s:[.8,1.3,.8]}),r.limb([-.4,2,0],[.4,2,0],.07,.07,t),r.limb([0,2.05,.02],[0,2.36,-.1],.07,.055,t);for(let l=0;l<6;l++){const h=l*1.1;r.tube([[Math.cos(h)*.05,2.1,Math.sin(h)*.05],[Math.cos(h)*.12,1.7,.12+Math.sin(h)*.08],[Math.cos(h)*.2,1.05,.12+Math.sin(h)*.14]],.014,t,12)}const a=[0,2.42,-.14];r.sphere(.1,e,...a),r.sphere(.065,s,0,2.42,-.22);for(const[l,h,u,f]of[[6,.44,.95,0],[6,.32,.5,.52]])for(let d=0;d<l;d++){const g=new Ee(1,10,8);g.scale(h*.24,h*.5,.022);const v=g.attributes.position;for(let m=0;m<v.count;m++){const p=v.getY(m)/h+.5;v.setX(m,v.getX(m)*(1.25-p*p*.95)),v.setZ(m,v.getZ(m)+p*p*h*.24)}g.computeVertexNormals(),g.translate(0,h*.5,0),g.rotateX(-Math.PI/2+u),g.rotateZ(d/l*Math.PI*2+f),r.add(g,n,...a)}const o=l=>ci(h=>{h.limb([0,0,0],[l*.14,-.66,.08],.062,.045,t),h.limb([l*.14,-.66,.08],[l*.06,-1.42,-.16],.045,.03,t);for(let u=-1;u<=1;u++)h.tube([[l*.06,-1.4,-.16],[l*.06+u*.06,-1.6,-.24],[l*.05+u*.09,-1.86,-.2]],.014,t,8)},l*.4,2.02,0),c=l=>ci(h=>{h.limb([0,0,0],[l*.08,-.58,-.16],.09,.055,t),h.limb([l*.08,-.58,-.16],[l*.05,-1.14,.06],.055,.04,t);for(let u=-1;u<=1;u++)h.limb([l*.05,-1.12,.06],[l*.05+u*.12,-1.19,-.16],.035,.012,t,6)},l*.13,1.2,.04);i.leftLimb=o(-1),i.rightLimb=o(1),i.legs=[c(-1),c(1)],i.body.add(r.build(),i.leftLimb,i.rightLimb,...i.legs)}function A_(i){const t=ct({texture:"concrete",tile:1.5,color:6580074,bump:1.8,weather:.6}),e=Ot(13660415,3.4);i.coreMat=e;const n=new St;n.lathe([[0,0],[.42,0],[.44,.08],[.36,.14],[.31,.5],[.34,.86],[.29,1.02],[0,1.04]],t,0,0,0,{s:[1.05,1,.85]},22);for(let r=0;r<9;r++)n.limb([-.2+r*.05,.98,-.27],[-.26+r*.065,.1,-.34],.022,.03,t,6);n.add(new jt(.3,.055,8,24),t,0,1,0,{rx:Math.PI/2,s:[1,.85,1]}),n.rbox(.18,.55,.08,.03,t,0,.75,-.31),n.add(bn(new Ee(.36,20,14),.02,2),t,0,1.36,0,{s:[1.05,1.05,.78]}),n.add(new jt(.21,.04,8,24),t,0,1.6,-.06,{rx:1.25});for(const r of[-1,1])n.sphere(.17,t,r*.42,1.58,0),n.add(new xn(.1,.24,8),t,r*.5,1.74,0,{rz:-r*.5});n.sphere(.21,t,0,1.9,-.02,{s:[1,1.08,.95]}),n.rbox(.3,.05,.1,.02,t,0,1.99,-.18),n.rbox(.09,.09,.09,.03,t,0,1.89,-.23),n.rbox(.2,.05,.08,.02,t,0,1.79,-.2);for(const r of[-1,1])n.sphere(.062,t,r*.082,1.93,-.185),n.sphere(.03,e,r*.082,1.93,-.235),n.add(new xn(.018,.08,6),t,r*.07,1.8,-.25,{rx:.1}),n.rbox(.06,.26,.1,.03,t,r*.23,1.86,.02);n.lathe([[.23,0],[.25,.05],[.21,.09],[.2,.16],[.22,.19],[.15,.23],[.14,.31],[.16,.34],[.09,.38],[.07,.5],[.03,.6],[0,.62]],t,0,2.03,0),n.tube([[.12,1.62,-.24],[.04,1.5,-.3],[.1,1.38,-.3],[-.03,1.26,-.29],[.02,1.14,-.27]],.012,e,20),n.tube([[.04,1.5,-.3],[-.12,1.44,-.27],[-.2,1.33,-.24]],.008,e,12);const s=r=>ci(a=>{a.limb([0,0,0],[r*.1,-.36,-.06],.13,.105,t,12),a.add(new jt(.12,.028,6,16),t,r*.06,-.2,-.03,{rx:Math.PI/2}),a.limb([r*.1,-.36,-.06],[r*.04,-.52,-.48],.1,.08,t,12),a.sphere(.1,t,r*.04,-.52,-.52);for(let o=-1;o<=2;o++)a.add(new xn(.03,.26,6),t,r*.04+(o-.5)*.055,-.5,-.7,{rx:-Math.PI/2-.15})},r*.45,1.55,0);i.leftLimb=s(-1),i.rightLimb=s(1),i.body.add(n.build(),i.leftLimb,i.rightLimb)}function P_(i){const t=ct({color:2826281,roughness:.55,weather:0}),e=ct({color:9075314,roughness:.7,weather:0}),n=Ot(16738890,3);i.coreMat=n;const s=new St;s.add(new Ee(.25,18,12),t,0,.74,-.24,{s:[.86,1.08,1.3]}),s.add(new Ee(.18,16,10),t,0,.76,.18,{s:[.75,.9,1.5]}),s.add(new Ee(.2,16,10),t,0,.76,.46,{s:[.85,1,1]});for(let a=0;a<5;a++)for(const o of[-1,1])s.tube([[0,.94,-.3+a*.12],[o*.21,.78,-.32+a*.12],[o*.1,.55,-.34+a*.1]],.012,e,8);s.limb([0,.86,-.44],[0,1,-.72],.14,.1,t),s.add(new Ee(.13,14,10),t,0,1.02,-.78,{s:[.95,.9,1.15]}),s.limb([0,1.01,-.84],[0,.95,-1.14],.085,.045,t),s.limb([0,.93,-.82],[0,.82,-1.06],.055,.03,t);for(const a of[-1,1]){s.add(new xn(.045,.2,5),t,a*.08,1.17,-.7,{rx:.4,rz:-a*.25}),s.sphere(.022,n,a*.062,1.05,-.89);for(let o=0;o<4;o++)s.add(new xn(.01,.055,5),e,a*.035,.91,-.94-o*.055,{rx:Math.PI})}for(let a=0;a<9;a++){const o=-.5+a*.13,c=.12+Math.sin(a/8*Math.PI)*.17;s.add(new xn(.026,c,4),a%2?n:t,0,.96+c*.35-Math.abs(a-3)*.012,o,{rx:.55})}s.tube([[0,.82,.62],[0,.78,.9],[0,.55,1.12],[0,.6,1.3]],.024,t,14);const r=(a,o,c)=>ci(l=>{const h=c?1:-1;l.limb([0,0,0],[0,-.28,-.06*h],.09,.05,t),l.limb([0,-.28,-.06*h],[0,-.5,.09*h],.046,.03,t),l.limb([0,-.5,.09*h],[0,-.7,0],.03,.03,t),l.rbox(.09,.05,.15,.02,t,0,-.7,-.04)},a,.73,o);i.legs=[r(-.15,-.34,!1),r(.15,-.34,!1),r(-.14,.46,!0),r(.14,.46,!0)],i.body.add(s.build(),...i.legs)}function R_(i){const t=new re,e=new re;t.add(e);const n={root:t,body:e,coreMat:null,ghostMat:null,legs:[],kind:i};return i==="echo"?w_(n):i==="siren"?C_(n):i==="stalker"?A_(n):P_(n),n}function k_(i,t,e,n){const s=a=>{i.coreMat?.color.setHex(a),i.ghostMat?.uniforms.uColor.value.setHex(a)};if(n){s(9422591),i.body.rotation.z=Math.sin(t*28)*.07;return}i.body.rotation.z=0;const r=(a,o)=>{const c=Math.sin(t*a)*o;return i.legs.forEach((l,h)=>l.rotation.x=h%2?-c:c),c};if(i.kind==="echo"){const a=e==="SHRIEK";s(a?16734792:10475752),i.body.position.y=.06+Math.sin(t*2)*.03;const o=r(4.5,.45);i.leftLimb&&i.rightLimb&&(i.leftLimb.rotation.x=a?2.6:-o,i.rightLimb.rotation.x=a?2.6:o)}else if(i.kind==="siren"){const a=e==="HUNT";s(a?16726562:10231832);const o=r(a?9:3,a?.6:.26);i.body.rotation.x=a?-.24:-.06,i.leftLimb&&i.rightLimb&&(i.leftLimb.rotation.x=(a?1.1:.1)-o,i.rightLimb.rotation.x=(a?1.1:.1)+o)}else if(i.kind==="stalker"){const a=e==="QUANTUM_LOCKED";s(a?3809862:13660415),a||(i.body.rotation.x=-.2,i.leftLimb&&i.rightLimb&&(i.leftLimb.rotation.x=.75+Math.sin(t*13)*.35,i.rightLimb.rotation.x=.75-Math.sin(t*13)*.35))}else{const a=Math.sin(t*13);i.legs.forEach((o,c)=>o.rotation.x=(c<2?a:-a)*.7+c%2*.18),i.body.position.y=Math.abs(a)*.06,i.body.rotation.x=a*.05}}const Dd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Zs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const L_=new ga(-1,1,1,-1,0,1);class I_ extends me{constructor(){super(),this.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Wt([0,2,0,0,2,0],2))}}const D_=new I_;class Ud{constructor(t){this._mesh=new Rt(D_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,L_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Nd extends Zs{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof xe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ia.clone(t.uniforms),this.material=new xe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ud(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Oh extends Zs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class U_ extends Zs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class N_{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new rt);this._width=n.width,this._height=n.height,e=new un(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ln}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Nd(Dd),this.copyPass.material.blending=$n,this.clock=new Av}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Oh!==void 0&&(a instanceof Oh?n=!0:a instanceof U_&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class O_ extends Zs{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Tt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const B_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Tt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class xs extends Zs{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new rt(t.x,t.y):new rt(256,256),this.clearColor=new Tt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new un(r,a,{type:Ln}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new un(r,a,{type:Ln});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new un(r,a,{type:Ln});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}const o=B_;this.highPassUniforms=ia.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xe({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new rt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Dd;this.copyUniforms=ia.clone(h.uniforms),this.blendMaterial=new xe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:oi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Tt,this.oldClearAlpha=1,this.basic=new ma,this.fsQuad=new Ud(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new rt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=xs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=xs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new xe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new xe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}xs.BlurDirectionX=new rt(1,0);xs.BlurDirectionY=new rt(0,1);const Bh=[1.5,1.25,1,.8,.62,.5],F_={uniforms:{tDiffuse:{value:null},uTime:{value:0},uInstability:{value:0},uDamage:{value:0},uScan:{value:0},uExposure:{value:1},uShadowTint:{value:new Tt},uHighlightTint:{value:new Tt},uSaturation:{value:1},uSunScreen:{value:new A(.5,.5,0)},uAspect:{value:16/9}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime, uInstability, uDamage, uScan, uExposure, uSaturation, uAspect;
    uniform vec3 uShadowTint, uHighlightTint, uSunScreen;
    varying vec2 vUv;

    float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
    vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }

    void main() {
      vec2 uv = vUv;
      vec2 c = uv - 0.5;

      // Time-slip: the picture breathes and smears instead of tearing into blocks
      if (uInstability > 0.01) {
        float r = length(c);
        uv += c * sin(r * 16.0 - uTime * 3.2) * 0.012 * uInstability;
        uv.x += sin(uv.y * 9.0 + uTime * 1.7) * 0.005 * uInstability;
      }

      float ca = (0.0006 + 0.006 * uInstability + 0.006 * uDamage) * dot(c, c) * 4.0;
      vec3 col;
      col.r = texture2D(tDiffuse, uv + c * ca).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - c * ca).b;

      // Light shafts from the low sun
      if (uSunScreen.z > 0.01) {
        vec2 stepv = (uSunScreen.xy - uv) / 18.0 * 0.72;
        vec2 p = uv + stepv * hash(gl_FragCoord.xy);
        float decay = 1.0;
        vec3 shaft = vec3(0.0);
        for (int i = 0; i < 18; i++) {
          p += stepv;
          vec3 s = texture2D(tDiffuse, clamp(p, 0.001, 0.999)).rgb;
          shaft += min(max(s - 1.15, 0.0), vec3(1.6)) * decay;
          decay *= 0.93;
        }
        col += shaft * 0.045 * uSunScreen.z;
      }

      if (uScan > 0.01) {
        float d = length(vec2(c.x * uAspect, c.y));
        float ring = abs(d - (1.0 - uScan) * 1.2);
        col += vec3(0.35, 0.75, 0.8) * smoothstep(0.09, 0.0, ring) * uScan * 0.55;
      }

      col *= uExposure;
      col = aces(col);

      // Split-tone grade
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(l), col, uSaturation);
      col += uShadowTint * 0.085 * (1.0 - smoothstep(0.0, 0.42, l));
      col *= mix(vec3(1.0), uHighlightTint * 1.06, smoothstep(0.35, 0.95, l) * 0.55);

      float v = length(c * vec2(1.0, 0.86));
      col *= 1.0 - 0.42 * smoothstep(0.38, 0.86, v);
      col = mix(col, vec3(0.5, 0.05, 0.04) * (0.4 + l), uDamage * smoothstep(0.12, 0.7, v) * 0.95);
      col = mix(col, vec3(l), uInstability * 0.45);

      col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));
      col += (hash(gl_FragCoord.xy + floor(fract(uTime) * 24.0) * 37.0) - 0.5) * 0.026;
      gl_FragColor = vec4(col, 1.0);
    }
  `};class z_{renderer;camera;composer;scenePass;bloom;final;atmosphere=null;quality="auto";autoStep=1;frameAvg=16;sampleTime=0;lastFrame=0;constructor(t){this.renderer=new rv({canvas:t,antialias:!1,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Jh,this.renderer.toneMapping=Xn,this.camera=new je(68,window.innerWidth/window.innerHeight,.08,420);const e=new un(4,4,{type:Ln,samples:4});this.composer=new N_(this.renderer,e),this.scenePass=new O_(new js,this.camera),this.bloom=new xs(new rt(4,4),.42,.72,1.05),this.final=new Nd(F_),this.composer.addPass(this.scenePass),this.composer.addPass(this.bloom),this.composer.addPass(this.final),window.addEventListener("resize",()=>this.applySize()),this.applySize()}setFov(t){this.camera.fov=t,this.camera.updateProjectionMatrix()}setQuality(t){this.quality=t,this.applySize()}setAtmosphere(t){this.atmosphere=t}renderScale(){const t=window.devicePixelRatio||1;return this.quality==="high"?Math.min(2,Math.max(1,t)):this.quality==="light"?.7:Math.min(Bh[this.autoStep],Math.max(1,t))}applySize(){const t=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight),n=this.renderScale();this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1),this.composer.setPixelRatio(n),this.composer.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}tuneAuto(t){const e=t-this.lastFrame;this.lastFrame=t,!(this.quality!=="auto"||e>400||e<=0)&&(this.frameAvg+=(e-this.frameAvg)*.05,this.sampleTime+=e,!(this.sampleTime<2500)&&(this.sampleTime=0,this.frameAvg>25&&this.autoStep<Bh.length-1&&(this.autoStep++,this.applySize())))}render(t,e,n,s,r){this.tuneAuto(performance.now());const a=this.atmosphere?.mood??da.senja,o=this.final.uniforms;o.uTime.value=e%1e3,o.uInstability.value=Pn.clamp(n,0,1),o.uDamage.value=Pn.clamp(s,0,1),o.uScan.value=Pn.clamp(r,0,1),o.uExposure.value=a.exposure,o.uSaturation.value=a.saturation,o.uShadowTint.value.setHex(a.shadowTint),o.uHighlightTint.value.setHex(a.highlightTint,Jn),o.uAspect.value=this.camera.aspect,this.camera.updateMatrixWorld();const c=o.uSunScreen.value;if(c.z=0,a.godrays>0&&this.quality!=="light"){const l=new A(...a.sunDir).normalize(),h=l.dot(this.camera.getWorldDirection(new A));if(h>.1){const u=l.multiplyScalar(100).add(this.camera.position).project(this.camera);c.set(u.x*.5+.5,u.y*.5+.5,a.godrays*Pn.smoothstep(h,.1,.6))}}this.scenePass.scene=t,this.composer.render()}projectToScreen(t){const e=t.clone().project(this.camera);return{x:(e.x*.5+.5)*window.innerWidth,y:(-e.y*.5+.5)*window.innerHeight,visible:e.z>=-1&&e.z<=1}}}function G_(i,t){const e=new Td(i,"senja",t,{sunDir:[-.5,.17,-.7],merapiAzimuth:-.17,merapiHeight:.36,sunIntensity:5,fogDensity:.0075,hemiIntensity:.95,godrays:.75}),n=new St().add(new sn(420,420).rotateX(-Math.PI/2),ct({texture:"ashGround",tile:5})).add(new sn(7,120).rotateX(-Math.PI/2),ct({texture:"paving",tile:3.2}),2.5,.02,-20).build();n.children.forEach(c=>c.castShadow=!1),i.add(n);const s=Qc();s.position.set(27,0,-38),s.rotation.y=-.42;const r=Ad();r.group.position.set(2.5,0,-14),i.add(s,r.group);const a=new St;us(a,-1.6,8,!1,.05),us(a,6.6,-2,!0),us(a,-1.6,-26,!0),i.add(a.build());for(const[c,l]of[[6.6,-2],[-1.6,-26]]){const h=new ca(16756839,20,14,1.6);h.position.set(c,4,l),i.add(h)}i.add(Ii([{x:-17,z:2,scale:1.5},{x:19,z:6,scale:1.5},{x:-28,z:-20,scale:1.5},{x:-38,z:-46,scale:1.3},{x:48,z:-12,scale:1.4},{x:-16,z:-64,scale:1.2},{x:8,z:-72,scale:1.1},{x:-52,z:-70,scale:1.4}],{tint:14727304,foliage:.8,seed:3}),Ta(2200,46,44,(c,l)=>Math.abs(c-2.5)>4&&!(c>6&&l<-24),15126428,.65));const o=[{role:"physicist",x:1,z:18.6,yaw:.12,torch:!0},{role:"engineer",x:2.6,z:17.2,yaw:-.2,torch:!0},{role:"archivist",x:4,z:19,yaw:.28,torch:!1}];for(const c of o){const l=tl(c.role);l.root.position.set(c.x,0,c.z),el(l,0,!1,!1,!1,c.yaw,.06,c.torch,100),i.add(l.root)}return e}const Pe={battery:{name:"Sel Baterai",desc:"Mengisi 38 baterai",verb:"Pasang",style:"apply",max:3,give:1,css:"#a6e07c"},medkit:{name:"Kotak P3K",desc:"Memulihkan 45 nyawa",verb:"Obati",style:"apply",max:2,give:1,css:"#ff7d68"},jamu:{name:"Jamu Kunir Asam",desc:"20 nyawa, 40 stabilitas, stamina penuh",verb:"Minum",style:"drink",max:2,give:1,css:"#ffc24d"},kopi:{name:"Kopi Joss",desc:"Lari tanpa lelah dan lebih cepat, 12 detik",verb:"Minum",style:"drink",max:2,give:1,css:"#e39a62"},flare:{name:"Suar",desc:"Cahaya 20 detik. Membekukan Stalker, membakar Hound",verb:"Lempar",style:"throw",max:3,give:1,css:"#ff6a4a"},emp:{name:"Granat EMP",desc:"Melumpuhkan monster 4 detik, radius 6,5 m",verb:"Lempar",style:"throw",max:3,give:1,css:"#7cc8f5"},petasan:{name:"Petasan",desc:"Suaranya memancing Siren selama 8 detik",verb:"Lempar",style:"throw",max:4,give:2,css:"#ff5c8a"},crystal:{name:"Kristal Takion",desc:"50 stabilitas dan semua skill langsung siap",verb:"Serap",style:"apply",max:2,give:1,css:"#c79bff"},scanner:{name:"Pemindai Saku",desc:"Menandai misi dan monster di sekitar",verb:"Pindai",style:"apply",max:3,give:2,css:"#6fe0d2"},crowbar:{name:"Linggis",desc:"Pukul monster di depanmu sampai terpental",verb:"Pukul",style:"swing",max:8,give:8,css:"#d9b48a"}},H_=Object.keys(Pe),Pi=4,V_=()=>Array.from({length:Pi},()=>null),bo=i=>i.map(t=>t?{...t}:null);function wc(i,t){return i.some(e=>!e||e.id===t&&e.n<Pe[t].max)}function So(i,t,e){const n=Pe[t].max;for(const s of i)if(s?.id===t&&e>0){const r=Math.min(e,n-s.n);s.n+=r,e-=r}for(let s=0;s<i.length&&e>0;s++)if(!i[s]){const r=Math.min(e,n);i[s]={id:t,n:r},e-=r}return e}function Fh(i,t,e=1){const n=i[t];return n?(n.n-=e,n.n<=0&&(i[t]=null),n.id):null}const W_={1:[["crowbar",5.6,31],["medkit",-6.5,37],["flare",3,38],["petasan",-24,12],["emp",30,9],["kopi",-4.5,-15.5],["scanner",-22,-30],["jamu",8.5,-44],["flare",-5,-60],["medkit",8,-66],["battery",37,18],["petasan",-30,-16],["crystal",20,44],["emp",22,-36]],2:[["flare",-40,-8],["petasan",-33,6],["petasan",-15,-5],["medkit",-22,20],["crowbar",-43,8],["kopi",-36,-26],["medkit",21,-12],["emp",34,10],["jamu",24,-20],["crystal",42,-10],["flare",14,7],["battery",40,30],["scanner",20,34],["petasan",13,-22]],3:[["flare",-4,28],["medkit",5,28],["crowbar",-6,24],["emp",-5.5,-4],["kopi",6,4],["flare",-30,10],["battery",-36,30],["jamu",-36,-16],["medkit",-22,-30],["scanner",36,14],["emp",36,-14],["crystal",24,-34],["petasan",4,-16],["flare",7,-31]],4:[["flare",-2,68],["emp",5,61],["kopi",-11,60],["medkit",10,56],["petasan",-12,38],["crowbar",3,46],["jamu",12,22],["battery",-11,20],["emp",-3,-10],["flare",11,-18],["medkit",-12,-30],["crystal",4,-42],["kopi",-7,-50],["battery",12,-62],["scanner",-12,-66]],5:[["emp",-8,20],["emp",8,20],["flare",-14,-7],["flare",14,-7],["medkit",-21,12],["medkit",21,12],["kopi",6,-13],["jamu",-6,-13],["crystal",-24,26],["crowbar",4,15],["petasan",24,26],["battery",-26,0],["scanner",26,0],["battery",4,34]]},zh=["medkit","medkit","flare","flare","emp","battery","battery","jamu","kopi","petasan","crystal"],$_=()=>zh[Math.floor(Math.random()*zh.length)];function X_(i){const e=new un(288,288,{samples:4,colorSpace:Vn}),n=new Uint8Array(288*288*4),s=document.createElement("canvas");s.width=s.height=288;const r=s.getContext("2d"),a=Ie.uAsh.value,o=i.getRenderTarget(),c=i.getClearAlpha();Ie.uAsh.value=0,i.setClearAlpha(0);const l=f=>{const d=new js;d.add(new Du(14674175,6965816,2.2));const g=new vc(16769725,3.4);g.position.set(-2,3,3);const v=new vc(16751189,3.2);v.position.set(3,1.4,-2.4),d.add(g,v);const m=f(d);i.setRenderTarget(e),i.clear(),i.render(d,m),i.readRenderTargetPixels(e,0,0,288,288,n);const p=r.createImageData(288,288);for(let _=0;_<288;_++)for(let x=0;x<288;x++){const b=((287-_)*288+x)*4,C=(_*288+x)*4,T=n[b+3]/255;for(let E=0;E<3;E++)p.data[C+E]=T>0?255*Math.pow(Math.min(1,n[b+E]/255/Math.max(T,.01)),1/2.2):0;p.data[C+3]=n[b+3]}return r.putImageData(p,0,0),d.traverse(_=>_.isMesh&&_.geometry.dispose()),s.toDataURL("image/png")},h={};for(const f of[...H_,"torch"])h[f]=l(d=>{const g=f==="torch"?kd().group:Ts(f),v=new re;v.add(g),g.rotation.set(.25,f==="crowbar"?1.1:-.45,f==="medkit"||f==="kopi"?-.08:-.55),d.add(v);const m=new li().setFromObject(v),p=m.getCenter(new A),_=m.getSize(new A),x=Math.max(_.x,_.y)*.54,b=new ga(-x,x,x,-x,.01,10);return b.position.set(p.x,p.y,p.z+2),b});const u={};for(const f of Zc)u[f]=l(d=>{const g=tl(f);el(g,0,!1,!1,!1,Math.PI-.5,0,!1,100),g.headGroup.rotation.y=.18,d.add(g.root);const v=new je(25,1,.1,20);return v.position.set(0,1.5,2.15),v.lookAt(0,1.38,0),v});return Ie.uAsh.value=a,i.setClearAlpha(c),i.setRenderTarget(o),e.dispose(),{items:h,portraits:u}}const j_={torch:{p:[.27,-.26,-.56],r:[2,.1,.3]},battery:{p:[.28,-.27,-.56],r:[-.25,.3,.1]},medkit:{p:[.28,-.19,-.6],r:[.1,-.35,.04]},jamu:{p:[.28,-.28,-.55],r:[-.12,.2,.08]},kopi:{p:[.28,-.27,-.54],r:[.08,-.5,.02]},flare:{p:[.29,-.28,-.56],r:[-.4,0,.25]},emp:{p:[.28,-.26,-.55],r:[-.2,.4,.1]},petasan:{p:[.28,-.27,-.55],r:[-.25,.3,.15]},crystal:{p:[.28,-.27,-.55],r:[-.15,0,.12]},scanner:{p:[.26,-.26,-.52],r:[-.42,-.28,.04]},crowbar:{p:[.32,-.32,-.56],r:[-.45,.2,.22]}},Cc={apply:{hit:.75,total:1},drink:{hit:.85,total:1.15},throw:{hit:.2,total:.55},swing:{hit:.17,total:.5}},Kr=new A(.05,-.036,.066),q_=new A(.46,-.78,-.12);function Gh(i,t){const e=new St,n=ct({color:10722448,roughness:.9,weather:0}),s=ct({color:qe[i].colorHex,roughness:.55,weather:0}),r=ct({color:4608608,roughness:.72,weather:0}),a=ct({color:6648447,roughness:.6,weather:0});e.rbox(.032,.088,.074,.014,r,t*.041,0,.016),e.rbox(.012,.066,.05,.005,a,t*.06,.004,.016);for(let f=0;f<4;f++){const d=.033-f*.0215,g=1-Math.abs(f-1.2)*.05;e.tube([[t*.044,d,-.014],[t*.028,d+.001,-.046*g],[-t*.012,d,-.05*g],[-t*.038,d-.001,-.026*g],[-t*.036,d-.002,0]],.0112,r,14),e.sphere(.0125,a,t*.034,d,-.041*g,{},10)}e.tube([[t*.034,.018,.04],[t*.008,.042,.047],[-t*.024,.05,.026],[-t*.033,.05,.002]],.0135,r,14);const o=e.build(!1);o.add(new Rt(new Ee(.034,16,12),r).translateX(t*Kr.x).translateY(Kr.y).translateZ(Kr.z));const c=new St;c.lathe([[.03,-.012],[.034,.03],[.037,.055]],r,0,0,0,{},20),c.lathe([[.038,.045],[.045,.05],[.047,.085],[.041,.092]],s,0,0,0,{},22),c.lathe([[.04,.088],[.044,.13],[.043,.17],[.05,.24],[.056,.34],[.06,.7]],n,0,0,0,{},22);for(const f of[.15,.21,.28])c.add(new jt(.0455+(f-.15)*.06,.0035,6,24),n,0,f,0,{rx:Math.PI/2});const l=c.build(!1),h=Ot(qe[i].colorHex,1.4),u=new Rt(new xa(.0065,.024,4,10),h);return u.position.set(-t*.012,.068,.046),l.add(u),{group:o,forearm:l,emitter:h}}const K_=new A(0,1,0),yi=i=>i*i*(3-2*i),Mo=i=>Math.sin(Math.min(1,Math.max(0,i))*Math.PI);class Y_{group=new re;right=new re;left=new re;rightItem=new re;leftItem=new re;arms=[];emitters=[];torchLens=null;roleColor;cache=new Map;shown="torch";wanted="torch";swap=1;carry=null;carryIn=0;use=null;skillT=1;phase=0;sway=new rt;drop=0;lastYaw=0;lastPitch=0;constructor(t){this.roleColor=new Tt(qe[t].colorHex);const e=Gh(t,1),n=Gh(t,-1);this.right.add(e.group,this.rightItem),this.left.add(n.group,this.leftItem),this.emitters.push(e.emitter,n.emitter),this.arms.push({hand:this.right,forearm:e.forearm,side:1},{hand:this.left,forearm:n.forearm,side:-1}),this.group.add(this.right,this.left,e.forearm,n.forearm),this.mountRight("torch")}model(t,e){let n=this.cache.get(t);return n||(n=e(),this.cache.set(t,n)),n}mountRight(t){this.shown=t,this.rightItem.clear(),this.rightItem.rotation.x=t==="torch"?Math.PI:0,this.rightItem.add(this.model(t,()=>{if(t!=="torch")return Ts(t);const e=kd();return this.torchLens=e.lens,e.group})),this.bindDepth()}bindDepth(){this.group.traverse(t=>{const e=t;!e.isMesh||e.userData.near||(e.userData.near=!0,e.castShadow=!1,e.frustumCulled=!1,e.onBeforeRender=n=>n.getContext().depthRange(0,.06),e.onAfterRender=n=>n.getContext().depthRange(0,1))})}setItem(t){this.wanted=t??"torch"}setCarry(t){t!==this.carry&&(this.carry=t,t&&(this.leftItem.clear(),this.leftItem.add(this.model(`carry:${t}`,()=>M_(t))),this.bindDepth()))}get busy(){return this.use!==null||this.swap<1}playUse(t){this.use={style:Pe[t].style,t:0}}playSkill(){this.skillT=0}land(t){this.drop=Math.min(.09,t)}update(t,e,n){if(this.group.visible=!n.hidden,this.group.position.copy(e.position),this.group.quaternion.copy(e.quaternion),this.wanted!==this.shown&&this.swap>=1&&!this.use&&(this.swap=0),this.swap<1){const x=this.swap;this.swap=Math.min(1,this.swap+t*4.2),x<.5&&this.swap>=.5&&this.mountRight(this.wanted)}const s=this.swap<1?Mo(this.swap):0,r=Math.min(1,t*9),a=Pn.clamp((n.yaw-this.lastYaw)/Math.max(t,.001)*.012,-.05,.05),o=Pn.clamp((n.pitch-this.lastPitch)/Math.max(t,.001)*.012,-.05,.05);this.lastYaw=n.yaw,this.lastPitch=n.pitch,this.sway.x+=(a-this.sway.x)*r,this.sway.y+=(o-this.sway.y)*r,this.phase+=t*(1.4+n.speed*1.9);const c=n.airborne?0:Math.min(1,n.speed/5),l=Math.cos(this.phase)*.011*c,h=-Math.abs(Math.sin(this.phase))*.014*c+Math.sin(performance.now()*.0016)*.0028;this.drop+=(0-this.drop)*Math.min(1,t*8);const u=n.airborne?.018:0,f=j_[this.shown],d=this.right.position.set(f.p[0],f.p[1],f.p[2]),g=new A(...f.r);if(this.use){this.use.t+=t;const x=Cc[this.use.style],b=Math.min(1,this.use.t/x.total);if(this.use.style==="swing"){const C=yi(Math.min(1,b/.25)),T=yi(Pn.clamp((b-.25)/.2,0,1)),E=yi(Pn.clamp((b-.5)/.5,0,1));g.x+=(.75*C-1.9*T)*(1-E),g.z+=(-.5*C+1.15*T)*(1-E),d.x+=(.05*C-.26*T)*(1-E),d.y+=(.15*C-.08*T)*(1-E),d.z+=-.12*T*(1-E)}else if(this.use.style==="throw"){const C=yi(Math.min(1,b/.25)),T=yi(Pn.clamp((b-.25)/.2,0,1));g.x+=.9*C-2*T,d.y+=.14*C-.12*T,d.z+=.12*C-.3*T,this.rightItem.visible=this.use.t<x.hit}else if(this.use.style==="drink"){const C=yi(Math.min(1,b/.35))*(1-yi(Pn.clamp((b-.78)/.22,0,1)));d.x+=(.05-f.p[0])*C,d.y+=.13*C,d.z+=.2*C,g.x+=1.25*C}else{const C=Mo(b);d.x-=.14*C,d.y+=.07*C,d.z+=.05*C,g.y+=.9*C,g.x-=.25*Math.sin(b*22)*C*.25}this.use.t>=x.total&&(this.use=null,this.rightItem.visible=!0,this.swap=.5)}this.skillT=Math.min(1,this.skillT+t*1.7);const v=this.skillT<1?Mo(Math.pow(this.skillT,.6)):0;for(const x of this.emitters)x.color.copy(this.roleColor).multiplyScalar(.5+v*3.2);const m=this.sway.x+l,p=h-this.sway.y*.6-this.drop-u;d.x+=m,d.y+=p-s*.34,g.x-=s*.5,this.right.rotation.set(g.x+this.sway.y,g.y+this.sway.x*1.6,g.z),this.carryIn+=((this.carry?1:0)-this.carryIn)*Math.min(1,t*7);const _=Math.max(this.carryIn,v);this.left.visible=_>.02,this.leftItem.visible=this.carryIn>.05,this.left.position.set(-.3+v*.1+m,-.31-(1-_)*.32+v*.1+p,-.58-v*.06),this.left.rotation.set(-.15-v*.7+this.sway.y,-.25+this.sway.x*1.6,-.12);for(const x of this.arms){const b=Kr.clone();b.x*=x.side,b.applyEuler(x.hand.rotation).add(x.hand.position);const C=q_.clone();C.x*=x.side,x.forearm.position.copy(b),x.forearm.quaternion.setFromUnitVectors(K_,C.sub(b).normalize()),x.forearm.visible=x.hand.visible}this.torchLens?.color.setHex(n.torchOn?16770749:3814960)}dispose(){this.group.traverse(t=>t.isMesh&&t.geometry.dispose());for(const t of this.cache.values())t.traverse(e=>e.isMesh&&e.geometry.dispose())}}function Hh(i){const t=new re;if(i==="tesla"){const e=new St,n=ct({color:13138762,roughness:.3,metalness:.85,weather:0});for(let c=0;c<3;c++){const l=c/3*Math.PI*2;e.limb([Math.cos(l)*.4,0,Math.sin(l)*.4],[Math.cos(l)*.08,.55,Math.sin(l)*.08],.035,.03,K.darkMetal(),8)}e.cyl(.1,.13,.16,K.metal(),0,.58,0),e.cyl(.05,.06,.6,K.darkMetal(),0,.92,0);for(let c=0;c<9;c++)e.add(new jt(.075,.012,6,22),n,0,.72+c*.05,0,{rx:Math.PI/2});t.add(e.build());const s=new Rt(new Ee(.12,20,14),Ot(10475775,2.6));s.position.y=1.32;const r=new Rt(new Js(6.94,7,96).rotateX(-Math.PI/2),Ot(16753226,1.2,{transparent:!0,opacity:.4,side:Te,depthWrite:!1}));r.position.y=.05;const a=Ot(12576511,4),o=Array.from({length:4},()=>new hv(new me().setAttribute("position",new Ge(new Float32Array(21),3)),a));o.forEach(c=>{c.position.y=1.32,c.frustumCulled=!1}),t.add(s,r,...o),t.userData.update=(c,l)=>{s.scale.setScalar(1+Math.sin(c*21)*.08),s.visible=l>2||Math.sin(c*18)>0;for(const h of o){const u=h.geometry.attributes.position,f=Math.random()*6.28,d=Math.random()*1.4-.5;for(let g=0;g<7;g++){const v=.1+g*.07,m=g?.05:0;u.setXYZ(g,Math.cos(f)*v+(Math.random()-.5)*m,d*v+(Math.random()-.5)*m,Math.sin(f)*v+(Math.random()-.5)*m)}u.needsUpdate=!0}}}else if(i==="flare"){const e=Ts("flare");e.rotation.z=Math.PI/2-.12,e.position.y=.03;const n=new Rt(new Ee(.05,12,10),Ot(16734772,9));n.position.set(-.14,.06,0);const s=new Rt(new di(6.5,64).rotateX(-Math.PI/2),new xe({vertexShader:"varying vec2 vP; void main() { vP = position.xz / 6.5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 vP; uniform float uK; void main() { float r = length(vP); float a = (pow(1.0 - r, 1.6) * 0.75 + smoothstep(0.97, 0.985, r) * 0.35) * uK; gl_FragColor = vec4(vec3(1.0, 0.2, 0.08) * a, a); }",uniforms:{uK:{value:1}},transparent:!0,depthWrite:!1,blending:oi}));s.position.y=.06;const r=Array.from({length:7},(a,o)=>{const c=new fc(new ra({color:16747114,transparent:!0,opacity:.16,depthWrite:!1,map:Vh()}));return c.userData.o=o/7,c});t.add(e,n,s,...r),t.userData.update=(a,o)=>{const c=Math.min(1,o/3)*(.82+.18*Math.sin(a*31)*Math.sin(a*17));n.scale.setScalar(.7+c*.6),s.material.uniforms.uK.value=c;for(const l of r){const h=(a*.32+l.userData.o)%1;l.position.set(-.14+h*.5,.15+h*2.4,Math.sin(h*6+l.userData.o*9)*.16),l.scale.setScalar(.25+h*1.3),l.material.opacity=.24*(1-h)*c}}}else if(i==="holo"){const e=Ma(16764778,1.4,.16),n=new St;n.sphere(.2,e,0,1.56,0),n.lathe([[0,0],[.19,.02],[.2,.12],[.17,.22],[.22,.42],[.225,.52],[.13,.62],[0,.64]],e,0,.78,0,{s:[1.05,1,.78]}),n.rbox(.36,.5,.17,.05,e,0,1.12,.22);for(const o of[-1,1])n.limb([o*.12,.84,0],[o*.13,.04,0],.1,.075,e),n.limb([o*.29,1.3,0],[o*.34,.76,-.12],.085,.06,e);const s=n.build(!1),r=new St().cyl(.26,.3,.06,K.darkMetal(),0,.03,0).build(),a=new Rt(new jt(.24,.012,8,40).rotateX(Math.PI/2),Ot(16762977,3));a.position.y=.065,t.add(s,r,a),t.userData.update=(o,c)=>{s.position.y=.05+Math.sin(o*2)*.02,s.rotation.y=Math.sin(o*.9)*.5,s.visible=c>1.5||Math.sin(o*30)>0}}else{const e=Array.from({length:10},()=>new Rt(new Ms(.035,0),Ot(16756816,6))),n=new fc(new ra({color:13287342,transparent:!0,opacity:.3,depthWrite:!1,map:Vh()}));n.position.y=.5,n.scale.setScalar(1.8),t.add(...e,n),t.userData.update=(s,r)=>{e.forEach((a,o)=>{const c=(s*3.1+o*.37)%1,l=o*2.4+Math.floor(s*3.1+o*.37);a.position.set(Math.cos(l)*c*.8,.05+c*(1-c)*2.2,Math.sin(l)*c*.8),a.scale.setScalar((1-c)*Math.min(1,r/2))}),n.material.opacity=.3*Math.min(1,r/5)}}return t}let Dr=null;function Vh(){if(Dr)return Dr;const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,1,32,32,31);return e.addColorStop(0,"rgba(255,255,255,0.8)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Dr=new ui(i),Dr}const Wh=[{id:1,stage:1,title:"Selebaran Darurat Rektorat",authorDate:"Rektorat UGM, 13 Nov 2041, 22:15 WIB",content:"Diberitahukan kepada seluruh mahasiswa yang masih berada di area GSP dan Perpustakaan: segera tinggalkan area kampus sebelum pukul 23:00 WIB. Getaran tremor dari arah utara bukan gempa tektonik biasa. Seluruh daya listrik gedung pusat dialihkan sementara ke fasilitas bawah tanah FMIPA."},{id:2,stage:1,title:"Catatan Saku Satpam Balairung",authorDate:"Pos Keamanan Bulaksumur, Jam Berhenti 23:45",content:"Jam tangan saya mati tepat pukul 23:45, tapi rasanya malam penuh abu ini sudah berlangsung berhari-hari. Tadi saya melihat siluet mahasiswa berlari di sela pilar Balairung. Waktu saya sorot senter terlalu lama, tubuhnya pecah seperti layar televisi rusak lalu menjerit memekakkan telinga. Jangan dekati bayangan itu!"},{id:3,stage:2,title:"Rekaman Suara Mahasiswi Biologi",authorDate:"Taman Kebijaksanaan Lembah UGM, Siklus Tak Dikenal",content:"Kalau ada yang menemukan alat perekam ini... jangan berlari di jembatan kayu Lembah! Sesuatu di bawah pohon-pohon itu tumbuh menyatu dengan spora radiasi. Dia tidak punya mata, cahaya senter tidak mempengaruhinya, tapi telinganya luar biasa tajam. Tadi dia memanggil namaku melalui radio dengan suara persis rekan satu timku..."},{id:4,stage:2,title:"Memo Sintesis Cryo-Flora",authorDate:"Lab Rumah Kaca Biologi, Dr. Ratna",content:"Eksperimen pendinginan isotop berhasil. Campuran berurutan ekstraksi [1: SIAN-LUMUT], [2: SULFUR-MERAPI], dan [3: ISOTOP-UNGU] mampu menyerap panas reaktor kuantum hingga mendekati nol mutlak. Saya simpan unit ekstraktornya di meja Kubah Utama Rumah Kaca. Nyalakan dulu kipas ventilasi luar agar sporanya menipis!"},{id:5,stage:3,title:"Transkrip Proyek Sumbu Nol",authorDate:"Arsip Rahasia Teknik-MIPA, Oktober 2040",content:"Garis imajiner Gunung Merapi – Tugu Pal Putih – Bulaksumur ternyata bukan sekadar simbol filosofis leluhur. Pengukuran interferometer kami membuktikan adanya jalur resonansi gravitasi mikro di sepanjang poros tersebut. Jika kita membuka jembatan Einstein-Rosen di titik ini, energi vakum yang dipanen tak terbatas—atau justru merobek waktu lokal."},{id:6,stage:3,title:"Protokol Pengamat Kuantum",authorDate:"Divisi Keamanan Bawah Tanah FMIPA, DARURAT",content:"PERINGATAN KERAS: Entitas padat di Sektor Fisika bersifat Observer-Locked (Terikat-Pengamat). Fungsi gelombangnya runtuh menjadi patung batu tak bergerak SELAMA foton cahaya senter dan mata manusia menatapnya secara langsung. Jangan berpaling bersama-sama, gunakan operator Ruang CCTV untuk menutup pintu sekat!"},{id:7,stage:3,title:"Cetak Biru Reaktor Cincin MK-I",authorDate:"Lab Fisika Kuantum, Prof. Wijaya (13 Nov 2041)",content:'Skema Kumparan Superkonduktor Ganda. Catatan Akhir: Reaktor bawah tanah kami gagal distabilkan malam ini. Desain ini saya enkripsi dengan penanda digital "NEO-2345" dan saya pancarkan lewat gelombang takion ke masa depan, berharap ilmuwan tiga abad mendatang datang kemari untuk memutus paradoks ini.'},{id:8,stage:4,title:"Kotak Hitam Helm Neo-Nusantara",authorDate:"Bunderan UGM, Stempel Waktu: 2345 (Korosi Berat)",content:"LOG AUDIO KRU 2345 — SIKLUS KE-4: Ini rekaman suara kalian sendiri! Dengarkan! Helm berkarat di Bunderan ini milik kita dari percobaan sebelumnya! Setiap kali kita hanya kabur pulang ke 2345 tanpa menyelaraskan kunci poros di Tugu Jogja, lingkaran waktu ini melempar kita kembali ke kawah GSP. Cari 5 digit Kode Harmonik di dasar Tugu!"},{id:9,stage:4,title:"Jurnal Badai Poros Tugu",authorDate:"Pos Pengamatan Jalan Jend. Sudirman",content:"Gelombang kejut Chrono-Wave memancar dari puncak Tugu tepat setiap 30 detik. Berlindunglah di balik bangkai bus atau tembok beton tebal saat sirene rendah berbunyi! Untuk menyeberangi jembatan sungai yang runtuh, putar kedua Katup Jangkar Tachyon agar jembatan memantul kembali ke wujud utuhnya di tahun 2041."},{id:10,stage:4,title:"Prasasti Harmonik Sumbu Filosofis",authorDate:"Pelataran Tugu Pal Putih Yogyakarta",content:"Lima angka penyatu ruang dan waktu yang terbelah: Dua sisi gunung dan samudra (2), Tiga poros kehidupan (3), Empat penjuru mata angin Tugu (4), Lima jiwa penjaga ilmu (5), kembali ke Titik Nol (0). Masukkan kode harmonik [ 2 3 4 5 0 ] pada terminal akhir portal di GSP untuk menyelamatkan kedua zaman!"}],bi={place:"Stasiun Riset Orbital Neo-Nusantara",time:"26 Desember 2345, pukul 23.44 WIB",lines:["Uji coba Portal Einstein-Rosen MK-IV berjalan sempurna sampai angka 99%.","Lalu sesuatu di seberang sana menjawab. Resonansi asing membajak koordinat dan menarik kalian ke sinyal tua di permukaan Bumi:","Cincin portal meledak. Kalian jatuh menembus lipatan waktu."],coords:"7°46′14″ LS, 110°22′40″ BT",zone:"Bulaksumur, Yogyakarta. Zona mati sejak 2041."},Yr={1:{name:"Kawah GSP & Balairung",subtitle:"Grha Sabha Pramana, kampus UGM yang membeku di senja abu",introRadio:"Visor aktif! Portal kita hancur di tengah lapangan GSP. Cari rangka inti di tangga gedung, nyalakan 3 kapasitor, dan sinkronkan radar!"},2:{name:"Hutan Spora Lembah",subtitle:"Jembatan Lembah UGM & Kompleks Rumah Kaca Bermutasi",introRadio:"Jangan lari di jembatan kayu! Ada Siren Lembah buta yang memburu suara—dan hati-hati kalau ada pesan radio aneh yang meniru nama kita."},3:{name:"Basement Teknik & FMIPA",subtitle:"Lorong Utilitas Bawah Tanah, Ruang CCTV & Lab Gravitasi Kuantum",introRadio:"Gelap gulita... Ingat protokol: patung Chrono-Stalker membeku HANYA saat disorot senter dan ditatap. Gunakan Ruang Kontrol CCTV untuk buka sekat!"},4:{name:"Bunderan UGM ke Tugu Jogja",subtitle:"Poros Sumbu Filosofis di Pusat Badai Gelombang Waktu",introRadio:"Puncak Tugu Jogja memancarkan gelombang kejut tiap 30 detik! Berlindung di balik bangkai bus saat sirene berbunyi, dan aktifkan katup waktu jembatan!"},5:{name:"Badai Merapi di GSP",subtitle:"Pertahanan Pilon Portal & Keputusan Akhir Paradoks 2345",introRadio:"Semua komponen siap! Pasang ke inti Portal GSP dan jaga ke-3 Pilon Penstabil dari serbuan anomali sampai daya mencapai 100%!"}},J_={A:{title:"Pulang ke Tahun 2345",subtitle:"Selamat dari Reruntuhan, Namun Lingkaran Waktu Tetap Terbuka",body:`Tim ilmuwan melompat menembus gerbang biru tepat sebelum gelombang kegelapan Merapi menelan Lapangan GSP.

Kalian terbangun di lantai metalik Laboratorium Orbital Neo-Nusantara tahun 2345. Kalian selamat.
Namun di luar jendela observasi Bumi, kawah gelap di pulau Jawa bagian selatan masih tercatat sebagai Zona Mati sejak abad ke-21.

Lebih mengerikan lagi... di indikator kotak hitam helm kalian, sebuah sinyal SOS baru saja masuk dari koordinat 7°46'14" LS — dengan tanda suara milik kalian sendiri. Lingkaran waktu belum sepenuhnya terputus.`},B:{title:"Penjaga Sumbu Abadi",subtitle:"Pengorbanan Heroik Menyegel Retakan Kuantum Yogyakarta",body:`Alih-alih melarikan diri ke tahun 2345, kalian membalikkan polaritas cincin portal di tengah kepungan makhluk anomali.

Cahaya putih menyilaukan menyapu dari Lapangan GSP, melewati Bunderan, hingga menyatukan kembali puncak Tugu Pal Putih. Badai abu berhenti. Monster dan distorsi waktu lenyap selamanya.

Saat fajar menyingsing pertama kalinya di atas atap Joglo GSP dan pilar Balairung, jalan pulang ke tahun 2345 telah tertutup. Kalian tertinggal di abad ke-21 sebagai pahlawan tanpa nama yang menyelamatkan Yogyakarta dari kehancuran abadi.`},C:{title:"Paradoks Terpecahkan",subtitle:"Harmoni Sumbu Filosofis — Dua Zaman Terselamatkan",body:`Kode Harmonik [ 2 - 3 - 4 - 5 - 0 ] dari prasasti Tugu Jogja dikunci ke konsol utama Portal GSP!

Nada resonansi gamelan murni menggema dari kawah Bulaksumur hingga puncak Gunung Merapi. Gelombang takion menyegel retakan reaktor bawah tanah tahun 2041 tanpa merusak jembatan ruang-waktu menuju masa depan.

Ketika tim kalian melangkah keluar dari cahaya portal di tahun 2345, alarm darurat stasiun telah tiada. Kalian menatap layar hologram Bumi tahun 2345: Yogyakarta masih berdiri utuh, hijau, dan hidup—dengan Gedung Balairung dan Tugu Pal Putih yang tetap abadi melintasi tiga abad sejarah.`}},hn=i=>`<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg>`,$h={scan:hn('<path d="M16 27a11 11 0 1 1 11-11"/><path d="M16 21.5a5.5 5.5 0 1 1 5.5-5.5"/><path d="M16 16 27 27"/>'),blink:hn('<path d="m13 7 9 9-9 9"/><path d="m21 7 9 9-9 9" /><path d="M3 11h6M2 16h9M3 21h6"/>'),overcharge:hn('<path d="M18 3 7 18h8l-1 11 11-15h-8z" fill="currentColor" stroke="none"/>'),tesla:hn('<path d="M11 29 16 14l5 15M13 23h6"/><circle cx="16" cy="9.5" r="3.4" fill="currentColor" stroke="none"/><path d="m24 4-2.5 4 4 1.5L23 14M8 4l2.5 4-4 1.5L9 14"/>'),medmist:hn('<path d="M16 8v16M8 16h16" stroke-width="5.5" stroke-linecap="butt"/><path d="M4 9a14 14 0 0 1 5-5M28 23a14 14 0 0 1-5 5"/>'),cloak:hn('<path d="M3 16s5-8 13-8 13 8 13 8-5 8-13 8S3 16 3 16Z"/><circle cx="16" cy="16" r="3.6"/><path d="M5 27 27 5"/>'),decoy:hn('<circle cx="12" cy="9" r="4"/><path d="M4 27c0-6 3-10 8-10s8 4 8 10"/><path d="M20 5.5a4 4 0 0 1 0 7M23 17c3.400 1.500 5 5 5 10" stroke-dasharray="2.500 4"/>'),rewind:hn('<path d="M6 7v7h7"/><path d="M6.800 14A11 11 0 1 1 5 18"/><path d="M16 11v6l4 3"/>'),emp:hn('<circle cx="16" cy="16" r="3.800" fill="currentColor" stroke="none"/><path d="M16 3v5M16 24v5M3 16h5M24 16h5M6.800 6.800l3.500 3.500M21.700 21.700l3.500 3.500M25.200 6.800l-3.500 3.500M10.300 21.700l-3.500 3.500"/>'),shield:hn('<path d="M16 3 27 7v8c0 7-4.500 11.500-11 14C9.500 26.500 5 22 5 15V7z"/><path d="m11 15.500 4 4 6.500-7.500"/>')},To={heart:hn('<path d="M16 27S4 19.500 4 11.500A6.500 6.500 0 0 1 16 8a6.500 6.500 0 0 1 12 3.500C28 19.500 16 27 16 27Z" fill="currentColor" stroke="none"/>'),battery:hn('<path d="M18 3 7 18h8l-1 11 11-15h-8z" fill="currentColor" stroke="none"/>'),lock:hn('<rect x="7" y="14" width="18" height="13" rx="2"/><path d="M11 14v-4a5 5 0 0 1 10 0v4"/>')};function Le(i){return i.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`)}const Z_={auto:"Otomatis",high:"Tinggi",light:"Ringan"},Xh={CYAN:"Sian-Lumut",SULFUR:"Sulfur-Merapi",VIOLET:"Isotop-Ungu"},ve=i=>`<kbd>${i}</kbd>`;function Q_(i){const t=i.replace(/\s*>>\s*$/,""),e=/^\[(Tahan )?E\]\s*(.*)$/.exec(t);if(e)return{cap:"E",hold:!!e[1],locked:!1,text:e[2]};const n=/^\[(?:Gerbang )?Terkunci(?:\s*—\s*([^\]]*))?\]\s*(.*)$/.exec(t);return n?{cap:"",hold:!1,locked:!0,text:(n[1]||n[2]||"").trim()}:{cap:"",hold:!1,locked:!1,text:t}}class tx{root;markersLayer;cracksOverlay;cb;activeScreen="menu";activeModal=null;chatOpen=!1;radioHistory=[];lastHtml={};latestFlags=null;art=null;pauseEl=null;pausedAt=0;lastInv=[];merapiDeg=0;merapiVisible=!0;hudEls={};cctvCanvas=null;constructor(t,e,n,s){this.root=t,this.markersLayer=e,this.cracksOverlay=n,this.cb=s,window.addEventListener("resize",()=>this.fitHud())}fitHud(){const t=document.getElementById("hud");if(!t)return;const e=Math.min(window.innerWidth/1280,window.innerHeight/720);t.style.setProperty("zoom",String(e<1?Math.max(.5,e):1+(e-1)*.5))}isModalOrChatOpen(){return this.activeScreen!=="hud"||this.activeModal!==null||this.chatOpen||this.pauseEl!==null}setArt(t){this.art=t}portrait(t){return this.art?`<img src="${this.art.portraits[t]}" alt="" draggable="false" />`:""}showMainMenu(t,e=""){this.hidePause(),this.activeScreen="menu",this.activeModal=null,this.chatOpen=!1,this.radioHistory=[],this.markersLayer.innerHTML="",this.cracksOverlay.classList.add("hidden"),this.root.innerHTML=`
      <main class="screen title-screen">
        <header>
          <h1 class="game-title">Lost<br />Scientist</h1>
          <p class="game-sub">Bulaksumur 2345</p>
        </header>

        ${e?`<p class="notice" role="alert">${Le(e)}</p>`:""}

        <nav class="title-menu" aria-label="Menu utama">
          <button id="btn-solo" class="plate primary"><b>Main sendiri</b></button>
          <button id="btn-host" class="plate"><b>Buat ekspedisi</b><small>2–5 pemain</small></button>
          <form id="join-form" class="plate join">
            <input id="inp-code" placeholder="Kode UGM-XXXX" maxlength="8" autocomplete="off" spellcheck="false" aria-label="Kode ruang" />
            <button id="btn-join" type="submit">Gabung</button>
          </form>
          <div class="plate-row">
            <button id="btn-settings" class="plate small"><b>Pengaturan</b></button>
            <button id="btn-controls" class="plate small"><b>Kontrol</b></button>
            <button id="btn-logs" class="plate small"><b>Arsip</b><small>${t.collectedLogs.length}/10</small></button>
          </div>
        </nav>

        <label class="callsign">
          <span>Nama</span>
          <input id="inp-name" maxlength="14" value="${Le(t.playerName)}" autocomplete="off" spellcheck="false" />
        </label>
      </main>
    `;const n=document.getElementById("inp-name");n.addEventListener("change",()=>this.cb.onNameChange(n.value)),document.getElementById("btn-host").addEventListener("click",()=>{this.cb.onNameChange(n.value),this.cb.onHostCreate()}),document.getElementById("join-form").addEventListener("submit",s=>{s.preventDefault(),this.cb.onNameChange(n.value);const r=document.getElementById("inp-code").value;this.cb.onClientJoin(r)}),document.getElementById("btn-solo").addEventListener("click",()=>{this.cb.onNameChange(n.value),this.cb.onStartSolo()}),document.getElementById("btn-logs").addEventListener("click",()=>{this.showMenuSheet(t,"Arsip UGM",`${t.collectedLogs.length} dari 10 dokumen ditemukan`,this.archiveList(t.collectedLogs))}),document.getElementById("btn-controls").addEventListener("click",()=>{this.showMenuSheet(t,"Kontrol","",this.controlsList())}),document.getElementById("btn-settings").addEventListener("click",()=>{this.showMenuSheet(t,"Pengaturan","",this.settingsForm(t)),this.bindSettings(document.querySelector(".sheet-body"),t)})}settingsForm(t){const e=(n,s,r,a,o,c)=>`
      <label class="setting">
        <span>${s}</span>
        <input type="range" data-set="${n}" min="${r}" max="${a}" step="${o}" value="${c}" />
        <output></output>
      </label>`;return`
      <div class="settings">
        ${e("sensitivity","Kecepatan mouse",.2,3,.05,t.sensitivity)}
        ${e("fov","Luas pandang",55,95,1,t.fov)}
        ${e("volume","Suara",0,1,.05,t.volume)}
        <div class="setting">
          <span>Grafik</span>
          <div class="segmented" role="group" aria-label="Kualitas grafik">
            ${["auto","high","light"].map(n=>`<button data-graphics="${n}" aria-pressed="${t.graphics===n}">${Z_[n]}</button>`).join("")}
          </div>
        </div>
        <div class="setting">
          <span>Layar penuh</span>
          <div class="segmented"><button data-fullscreen aria-pressed="${!!document.fullscreenElement}">${document.fullscreenElement?"Aktif":"Nyalakan"}</button></div>
        </div>
      </div>`}bindSettings(t,e){t.querySelectorAll("[data-set]").forEach(n=>{const s=n.dataset.set,r=()=>{const a=Number(n.value);n.style.setProperty("--fill",`${(a-Number(n.min))/(Number(n.max)-Number(n.min))*100}%`),n.nextElementSibling.textContent=s==="volume"?`${Math.round(a*100)}`:s==="fov"?`${a}°`:a.toFixed(2)};r(),n.addEventListener("input",()=>{r(),e[s]=Number(n.value),this.cb.onSettings({[s]:Number(n.value)})})}),t.querySelectorAll("[data-graphics]").forEach(n=>{n.addEventListener("click",()=>{const s=n.dataset.graphics;e.graphics=s,t.querySelectorAll("[data-graphics]").forEach(r=>r.setAttribute("aria-pressed",String(r===n))),this.cb.onSettings({graphics:s})})}),t.querySelector("[data-fullscreen]")?.addEventListener("click",async n=>{const s=n.currentTarget;try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}s.setAttribute("aria-pressed",String(!!document.fullscreenElement)),s.textContent=document.fullscreenElement?"Aktif":"Nyalakan"})}controlsList(){return`<dl class="controls">${[[["W","A","S","D"].map(ve).join(""),"Jalan"],[ve("Spasi"),"Loncat"],[ve("Shift"),"Lari. Berisik, dan memakai stamina"],[`${ve("Ctrl")}${ve("C")}`,"Mengendap, hampir tanpa suara"],[`${ve("Q")}${ve("R")}`,"Dua skill khas karaktermu"],[`${ve("1")}–${ve("5")}`,"Pilih item. Scroll mouse juga bisa"],[ve("Klik kiri"),"Pakai, lempar, atau pukul dengan item di tangan"],[ve("G"),"Jatuhkan item"],[ve("E"),"Ambil. Tahan untuk memperbaiki atau membangunkan rekan"],[ve("F"),"Senter"],[ve("X"),"Kembali ke item sebelumnya"],[ve("V"),"Tandai titik untuk tim"],[ve("T"),"Pesan radio"],[ve("Tab"),"Arsip"],[ve("Esc"),"Jeda"]].map(([e,n])=>`<div><dt>${e}</dt><dd>${n}</dd></div>`).join("")}</dl>`}archiveList(t){return`<ol class="archive">${Wh.map(e=>t.includes(e.id)?`<li><h3>${e.title}</h3><p class="meta">${e.authorDate}</p><p>${e.content}</p></li>`:`<li class="missing"><h3>Dokumen ${e.id} belum ditemukan</h3><p class="meta">Cari di stage ${e.stage}</p></li>`).join("")}</ol>`}showMenuSheet(t,e,n,s){this.root.innerHTML=`
      <main class="screen sheet-screen">
        <section class="sheet">
          <header class="sheet-head">
            <div><h2>${e}</h2>${n?`<p class="meta">${n}</p>`:""}</div>
            <button id="btn-back-menu" class="btn">Kembali</button>
          </header>
          <div class="sheet-body">${s}</div>
        </section>
      </main>
    `,document.getElementById("btn-back-menu").addEventListener("click",()=>this.showMainMenu(t))}showLobby(t,e,n,s,r,a){this.activeScreen="lobby";const o=a.find(v=>v.id===e)??a[0],c=new Set(a.filter(v=>v.id!==e).map(v=>v.role)),l=t==="SOLO",h=qe[o?.role??"physicist"],u=Zc.map(v=>{const m=qe[v],p=c.has(v);return`
        <button class="hero" data-role="${v}" style="--role:${m.cssColor}" aria-pressed="${o?.role===v}" ${p?"disabled":""}>
          ${this.portrait(v)}
          <span><b>${m.codeName}</b><small>${p?"Dipakai rekan":m.title}</small></span>
        </button>`}).join(""),f=v=>{const m=h.skills[v];return`
        <div class="skill-card">
          <div class="skill-icon">${$h[m.id]}</div>
          <div>
            <h3>${m.name} ${ve(v===0?"Q":"R")}</h3>
            <p>${m.desc}</p>
            <p class="cost">${m.batteryCost>0?`${m.batteryCost} baterai, `:""}jeda ${m.cooldownSec} detik</p>
          </div>
        </div>`},d=Array.from({length:l?0:5},(v,m)=>{const p=a[m];if(!p)return'<li class="empty"><span></span>Kosong</li>';const _=p.isHost?"Ketua":p.ready?"Siap":"Memilih";return`<li style="--role:${qe[p.role].cssColor}">${this.portrait(p.role)}<div><b>${Le(p.name)}</b><small class="${p.ready||p.isHost?"ok":""}">${_}</small></div></li>`}).join(""),g=Yr[s]??Yr[1];this.root.innerHTML=`
      <main class="screen lobby" style="--role:${h.cssColor}">
        <header class="lobby-top">
          <div class="mission">
            <span class="stage-no">${s}</span>
            <div><h2>${g.name}</h2><p>${g.subtitle}</p></div>
            ${n&&r>1?`<div class="stepper">
                    <button id="btn-prev-st" aria-label="Stage sebelumnya" ${s<=1?"disabled":""}>‹</button>
                    <button id="btn-next-st" aria-label="Stage berikutnya" ${s>=r?"disabled":""}>›</button>
                  </div>`:""}
          </div>
          ${l?"":`<div class="room"><small>Kode ruang</small><output>${Le(t)}</output><button id="btn-copy-code" class="btn">Salin</button></div>`}
        </header>

        <section class="hero-detail">
          <div class="hero-big">${this.portrait(h.id)}</div>
          <div class="hero-info">
            <p class="hero-title">${h.title}</p>
            <h1>${h.codeName}</h1>
            <div class="skills">${f(0)}${f(1)}</div>
            <p class="passive"><b>Pasif</b> ${h.passiveDesc}</p>
            <div class="loadout"><b>Bawaan</b>${h.startItems.map(v=>`<span>${this.art?`<img src="${this.art.items[v]}" alt="" />`:""}${Pe[v].name}</span>`).join("")}</div>
          </div>
        </section>
        ${l?"":`<ul class="crew">${d}</ul>`}

        <footer class="lobby-bottom">
          <button id="btn-leave-lobby" class="btn quiet">Keluar</button>
          <div class="heroes">${u}</div>
          ${n?'<button id="btn-launch" class="plate primary go"><b>Mulai</b></button>':`<button id="btn-ready" class="plate primary go"><b>${o?.ready?"Batal siap":"Siap"}</b></button>`}
        </footer>
      </main>
    `,document.getElementById("btn-copy-code")?.addEventListener("click",()=>{navigator.clipboard?.writeText(t).catch(()=>{}),document.getElementById("btn-copy-code").textContent="Tersalin"}),document.querySelectorAll(".hero").forEach(v=>{v.addEventListener("click",()=>{const m=v.dataset.role;!c.has(m)&&o&&this.cb.onSelectRole(m,o.ready)})}),document.getElementById("btn-leave-lobby").addEventListener("click",()=>this.cb.onLeaveLobby()),n?(document.getElementById("btn-prev-st")?.addEventListener("click",()=>this.cb.onHostChangeStage(s-1)),document.getElementById("btn-next-st")?.addEventListener("click",()=>this.cb.onHostChangeStage(s+1)),document.getElementById("btn-launch").addEventListener("click",()=>this.cb.onHostLaunch())):document.getElementById("btn-ready").addEventListener("click",()=>{o&&this.cb.onSelectRole(o.role,!o.ready)})}showPrologue(){this.hidePause(),this.activeScreen="cutscene",this.markersLayer.innerHTML="",this.root.innerHTML=`
      <main class="screen story-screen">
        <article class="story">
          <p class="meta">${bi.place}<br />${bi.time}</p>
          <p class="d1">${bi.lines[0]}</p>
          <p class="d2">${bi.lines[1]}</p>
          <p class="coords d3"><b>${bi.coords}</b>${bi.zone}</p>
          <p class="d4">${bi.lines[2]}</p>
          <button id="btn-prologue-go" class="btn primary">Buka visor</button>
        </article>
      </main>
    `,document.getElementById("btn-prologue-go").addEventListener("click",()=>this.cb.onPrologueContinue())}showEnding(t,e){this.hidePause(),this.activeScreen="cutscene",this.activeModal=null,this.markersLayer.innerHTML="",this.cracksOverlay.classList.add("hidden");const n=J_[t];this.root.innerHTML=`
      <main class="screen story-screen">
        <article class="story ending">
          <p class="meta">${t==="C"?"Ending sejati":`Ending ${t}`}</p>
          <h2>${n.title}</h2>
          <p class="lede">${n.subtitle}</p>
          ${n.body.split(/\n\s*\n/).map(s=>`<p>${s.replace(/\n/g," ")}</p>`).join("")}
          <p class="meta">${e} dari 10 dokumen UGM ditemukan</p>
          <button id="btn-end-menu" class="btn primary">Kembali ke menu</button>
        </article>
      </main>
    `,document.getElementById("btn-end-menu").addEventListener("click",()=>this.cb.onReturnMainMenu())}showStageWipe(t,e){this.hidePause(),this.activeScreen="wipe",this.activeModal=null,this.markersLayer.innerHTML="",this.root.innerHTML=`
      <main class="screen wipe-screen">
        <section class="wipe">
          <h2>Seluruh kru tumbang</h2>
          <p>Stage ${e} sudah tersimpan. Kalian bisa mencoba lagi dari awal stage ini.</p>
          <div class="field-row">
            ${t?'<button id="btn-retry-stage" class="btn primary">Ulangi stage</button>':'<span class="meta">Menunggu ketua tim mengulang stage</span>'}
            <button id="btn-wipe-menu" class="btn quiet">Keluar ke menu</button>
          </div>
        </section>
      </main>
    `,document.getElementById("btn-retry-stage")?.addEventListener("click",()=>this.cb.onRetryStage()),document.getElementById("btn-wipe-menu").addEventListener("click",()=>this.cb.onReturnMainMenu())}showPause(t,e){this.hidePause(),this.pausedAt=performance.now();const n=document.createElement("div");n.className="pause",n.innerHTML=`
      <nav class="pause-menu" aria-label="Menu jeda">
        <h2>Jeda</h2>
        ${e.solo?"":'<p class="meta">Rekanmu masih bermain. Monster tetap bergerak.</p>'}
        <button class="plate primary" data-act="resume"><b>Lanjutkan</b>${ve("Esc")}</button>
        <button class="plate" data-tab="settings"><b>Pengaturan</b></button>
        <button class="plate" data-tab="controls"><b>Kontrol</b></button>
        <button class="plate" data-tab="archive"><b>Arsip</b><small>${t.collectedLogs.length}/10</small></button>
        ${e.canRestart?`<button class="plate" data-act="restart"><b>Ulangi stage ${e.stage}</b></button>`:""}
        <button class="plate danger" data-act="quit"><b>Keluar ke menu</b></button>
      </nav>
      <section class="pause-panel"></section>
    `,this.root.append(n),this.pauseEl=n;const s=n.querySelector(".pause-panel"),r=a=>{n.querySelectorAll("[data-tab]").forEach(o=>o.setAttribute("aria-pressed",String(o.dataset.tab===a))),s.innerHTML=a==="settings"?`<h3>Pengaturan</h3>${this.settingsForm(t)}`:a==="controls"?`<h3>Kontrol</h3>${this.controlsList()}`:`<h3>Arsip UGM</h3>${this.archiveList(t.collectedLogs)}`,a==="settings"&&this.bindSettings(s,t),s.scrollTop=0};r("settings"),n.querySelectorAll("[data-tab]").forEach(a=>a.addEventListener("click",()=>r(a.dataset.tab))),n.querySelectorAll("[data-act]").forEach(a=>a.addEventListener("click",()=>{const o=a.dataset.act;if(o==="resume")return this.cb.onResume();if(!a.classList.contains("sure")){a.classList.add("sure"),a.querySelector("b").textContent=o==="quit"?"Yakin keluar?":"Yakin mengulang?";return}this.hidePause(),o==="quit"?this.cb.onReturnMainMenu():this.cb.onRetryStage()}))}hidePause(){this.pauseEl?.remove(),this.pauseEl=null}pauseAge(){return performance.now()-this.pausedAt}toast(t,e=""){const n=this.hudEls.toasts;if(!n||this.activeScreen!=="hud")return;const s=document.createElement("div");for(s.className="toast",s.innerHTML=`${e?`<img src="${e}" alt="" />`:""}<span>${Le(t)}</span>`,n.append(s);n.children.length>4;)n.firstElementChild.remove();window.setTimeout(()=>s.remove(),2600)}mountInGameHUD(t,e){this.hidePause(),this.activeScreen="hud",this.activeModal=null,this.chatOpen=!1,this.lastHtml={},this.lastInv=[];const n=Yr[t]?.name??`Stage ${t}`;this.merapiDeg=da[Ec[t]??"senja"].merapiAzimuth*180/Math.PI,this.merapiVisible=!da[Ec[t]??"senja"].indoor;const s=Array.from({length:Pi+1},(c,l)=>`<div class="slot" id="slot-${l}"><i class="num">${l+1}</i><div class="slot-body"></div></div>`).join("");this.root.innerHTML=`
      <div class="hud" id="hud">
        <section class="hud-mission panel">
          <header><span class="stage-no">${t}</span><b>${n}</b>${e==="SOLO"?"":`<small>${Le(e)}</small>`}</header>
          <p id="hud-obj" class="obj"></p>
          <p id="hud-sub" class="obj-sub"></p>
        </section>

        <canvas id="hud-compass" class="hud-compass" width="720" height="72" aria-hidden="true"></canvas>
        <div id="hud-alert" class="hud-alert hidden" role="alert"></div>
        <div id="hud-team" class="hud-team"></div>
        <div id="hud-toasts" class="toasts"></div>

        <div class="hud-center">
          <div class="reticle"></div>
          <svg class="hold-ring hidden" id="hud-hold-wrap" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" /><circle id="hud-hold-fill" cx="24" cy="24" r="20" pathLength="100" /></svg>
          <div id="hud-prompt" class="hud-prompt hidden"></div>
          <div id="hud-click" class="hud-click hidden">Klik untuk lanjut bermain</div>
        </div>

        <div class="hud-left">
          <div id="hud-radio" class="radio"></div>
          <div id="hud-chat-bar" class="chat-bar hidden">
            <input id="hud-chat-inp" class="field" maxlength="80" placeholder="Pesan radio" autocomplete="off" />
            <button id="hud-chat-send" class="btn">Kirim</button>
          </div>
          <div id="hud-status" class="status"></div>
          <section class="vitals" id="hud-vitals">
            <div class="face" id="hud-face"></div>
            <div class="bars">
              <div class="bar-row hp" id="vital-hp">${To.heart}<div class="bar"><i class="ghost" id="ghost-hp"></i><i id="bar-hp"></i></div><b id="txt-hp"></b></div>
              <div class="bar-row bat" id="vital-bat">${To.battery}<div class="bar"><i id="bar-bat"></i></div><b id="txt-bat"></b></div>
              <div class="thin-row">
                <div id="vital-stam"><span>Stamina</span><div class="thin stam"><i id="bar-stam"></i></div></div>
                <div id="vital-stab"><span>Stabilitas</span><div class="thin stab"><i id="bar-stab"></i></div></div>
              </div>
            </div>
          </section>
        </div>

        <div class="hotbar">
          <div id="hud-held" class="held"></div>
          <div class="slots">${s}</div>
        </div>

        <div class="hud-skills" id="hud-skills"></div>
      </div>
      <div id="modal-slot"></div>
    `;const r=c=>document.getElementById(c);this.hudEls={hud:r("hud"),obj:r("hud-obj"),sub:r("hud-sub"),compass:r("hud-compass"),alert:r("hud-alert"),toasts:r("hud-toasts"),prompt:r("hud-prompt"),click:r("hud-click"),holdWrap:r("hud-hold-wrap"),holdFill:r("hud-hold-fill"),radio:r("hud-radio"),status:r("hud-status"),face:r("hud-face"),barHp:r("bar-hp"),ghostHp:r("ghost-hp"),txtHp:r("txt-hp"),vitalHp:r("vital-hp"),barBat:r("bar-bat"),txtBat:r("txt-bat"),vitalBat:r("vital-bat"),barStab:r("bar-stab"),vitalStab:r("vital-stab"),barStam:r("bar-stam"),team:r("hud-team"),held:r("hud-held"),skills:r("hud-skills"),chatBar:r("hud-chat-bar"),modalSlot:r("modal-slot")},this.fitHud();const a=document.getElementById("hud-chat-inp"),o=()=>{const c=a.value.trim();c&&this.cb.onSendChat(c),a.value="",this.toggleChatInput(!1)};document.getElementById("hud-chat-send").addEventListener("click",o),a.addEventListener("keydown",c=>{c.key==="Enter"&&(c.stopPropagation(),o())}),this.renderRadioFeed()}toggleChatInput(t){if(this.activeScreen==="hud"&&(this.chatOpen=t,!!this.hudEls.chatBar))if(t){this.hudEls.chatBar.classList.remove("hidden");const e=document.getElementById("hud-chat-inp");setTimeout(()=>e?.focus(),20)}else this.hudEls.chatBar.classList.add("hidden")}pushRadioMessage(t,e,n=!1,s=!1){this.radioHistory.push({sender:t,text:e,isMimic:n,isSystem:s,at:performance.now()}),this.radioHistory.length>4&&this.radioHistory.shift(),this.renderRadioFeed()}renderRadioFeed(){this.hudEls.radio&&(this.hudEls.radio.innerHTML=this.radioHistory.map(t=>{const e=t.isMimic?"mimic":t.isSystem?"system":"",n=((performance.now()-t.at)/1e3).toFixed(1);return`<p class="${e}" style="animation-delay:-${n}s"><b>${Le(t.sender)}</b> ${Le(t.text)}</p>`}).join(""))}setHtml(t,e){this.lastHtml[t]!==e&&(this.lastHtml[t]=e,this.hudEls[t].innerHTML=e)}updateHUD(t){if(this.activeScreen!=="hud"||!this.hudEls.obj)return;const e=this.hudEls,{me:n,snapshot:s}=t,r=qe[n.role];this.setHtml("obj",Le(s.objectiveText.replace(/\s*>>\s*$/,""))),this.setHtml("sub",Le(s.subObjectiveText)),this.setHtml("alert",Le(s.alertBanner)),e.alert.classList.toggle("hidden",!s.alertBanner),this.drawCompass(e.compass,-n.yaw*180/Math.PI),e.hud.style.setProperty("--role",r.cssColor),this.setHtml("face",this.portrait(n.role));const a=Math.max(0,Math.round(n.hp)),o=Math.min(100,n.battery/n.maxBattery*100),c=Math.max(0,n.stability);e.barHp.style.width=`${a}%`,e.ghostHp.style.width=`${a}%`,e.barBat.style.width=`${o}%`,e.barStab.style.width=`${c}%`,e.barStam.style.width=`${Math.max(0,Math.min(100,t.staminaPct))}%`,this.setHtml("txtHp",n.downed?"0":`${a}`),this.setHtml("txtBat",`${Math.round(n.battery)}`),e.vitalHp.classList.toggle("low",a<38),e.vitalBat.classList.toggle("low",o<25),e.vitalStab.classList.toggle("low",c<40),this.cracksOverlay.classList.toggle("hidden",!(n.hp<38||n.downed)),e.hud.classList.toggle("cloaked",n.cloak>0),e.hud.classList.toggle("shielded",n.shield>0);const l=(h,u,f)=>h>0?`<span class="${f}">${u}<b>${Math.ceil(h)}</b></span>`:"";if(this.setHtml("status",l(n.shield,"Tameng","shield")+l(n.cloak,"Kamuflase","cloak")+l(n.haste,"Kopi Joss","haste")),t.promptText){const h=Q_(t.promptText);this.setHtml("prompt",`${h.cap?ve(h.cap):""}${h.locked?To.lock:""}<span>${h.hold?"<em>Tahan</em> ":""}${Le(h.text)}</span>`),e.prompt.classList.toggle("locked",h.locked)}e.prompt.classList.toggle("hidden",!t.promptText),e.click.classList.toggle("hidden",!t.needsClick),e.holdWrap.classList.toggle("hidden",t.holdPct<=.01),e.holdFill.style.strokeDashoffset=`${100-Math.min(100,t.holdPct*100)}`,this.setHtml("team",s.players.filter(h=>h.id!==n.id).map(h=>`
          <div class="mate panel ${h.downed?"down":""}" style="--role:${qe[h.role].cssColor}">
            <div class="face">${this.portrait(h.role)}</div>
            <div>
              <b>${Le(h.name)}</b>
              ${h.downed?`<small>Tumbang, ${Math.ceil(h.downedTimer)} dtk</small>`:`<div class="thin"><i style="width:${Math.round(h.hp)}%"></i></div><div class="thin bat"><i style="width:${Math.round(h.battery/h.maxBattery*100)}%"></i></div>`}
            </div>
          </div>`).join("")),this.setHtml("skills",r.skills.map((h,u)=>`<div class="skill"><div class="skill-icon">${$h[h.id]}<div class="sweep"></div><b class="cd"></b></div>${ve(u===0?"Q":"R")}<span>${h.name}</span></div>`).join("")),r.skills.forEach((h,u)=>{const f=t.skillCooldown[u],d=e.skills.children[u];d.style.setProperty("--cd",`${f/h.cooldownSec*360}deg`),d.classList.toggle("cooling",f>0),d.classList.toggle("poor",n.battery<h.batteryCost);const g=d.querySelector(".cd"),v=f>0?f<3?f.toFixed(1):`${Math.ceil(f)}`:"";g.textContent!==v&&(g.textContent=v)}),this.updateHotbar(t),this.activeModal?.kind==="cctv"&&this.cctvCanvas&&this.drawCCTVRadar(this.cctvCanvas,s)}updateHotbar(t){const{me:e}=t,n=e.inv.map(a=>a?`${a.id}:${a.n}`:""),s=a=>document.getElementById(`slot-${a}`);this.lastInv.length===0&&(s(0).querySelector(".slot-body").innerHTML=this.art?`<img src="${this.art.items.torch}" alt="Senter" />`:""),n.forEach((a,o)=>{if(this.lastInv[o]===a)return;const c=e.inv[o],l=s(o+1),[h,u]=(this.lastInv[o]??"").split(":");l.querySelector(".slot-body").innerHTML=c?`<img src="${this.art?.items[c.id]??""}" alt="${Pe[c.id].name}" />${c.id==="crowbar"?`<div class="wear"><i style="width:${c.n/Pe.crowbar.max*100}%"></i></div>`:c.n>1?`<b class="count">${c.n}</b>`:""}`:"",l.style.setProperty("--item",c?Pe[c.id].css:"transparent"),c&&this.lastInv.length>0&&(h!==c.id||c.n>Number(u))&&(this.toast(Pe[c.id].name,this.art?.items[c.id]),l.classList.remove("got"),l.offsetWidth,l.classList.add("got"))}),this.lastInv=n;for(let a=0;a<=Pi;a++)s(a).classList.toggle("on",a===t.selectedSlot);s(0).classList.toggle("lit",e.flashlightOn);const r=t.selectedSlot>0?e.inv[t.selectedSlot-1]:null;this.setHtml("held",r?`<b>${Pe[r.id].name}</b><p>${Pe[r.id].desc}</p>`:t.selectedSlot===0?`<b>Senter</b><p>${e.flashlightOn?"Menyala":"Mati"}</p>`:"")}drawCompass(t,e){const n=t.getContext("2d"),s=t.width,r=t.height;n.clearRect(0,0,s,r);const a=120,o=u=>{const f=(u-e+540)%360-180;return Math.abs(f)>a/2?null:s/2+f/a*s},c=u=>Math.min(1,(s/2-Math.abs(u-s/2))/110),l={0:"U",45:"TL",90:"T",135:"TG",180:"S",225:"BD",270:"B",315:"BL"};n.textAlign="center",n.fillStyle="#fbf1e2",n.shadowColor="rgba(20,12,8,0.7)",n.shadowBlur=8;for(let u=0;u<360;u+=15){const f=o(u);f!==null&&(n.globalAlpha=Math.max(0,c(f))*(l[u]?1:.55),l[u]?(n.font=`${u%90===0?700:500} ${u%90===0?28:22}px 'Archivo Variable', sans-serif`,n.fillText(l[u],f,52)):n.fillRect(f-1,34,2,14))}const h=this.merapiVisible?o((this.merapiDeg+360)%360):null;h!==null&&(n.globalAlpha=Math.max(0,c(h)),n.fillStyle="#ffb066",n.beginPath(),n.moveTo(h-20,24),n.quadraticCurveTo(h-6,20,h-3,6),n.lineTo(h+3,6),n.quadraticCurveTo(h+6,20,h+20,24),n.fill()),n.globalAlpha=1,n.fillStyle="#ffb066",n.fillRect(s/2-1.5,60,3,12)}openModal(t,e){if(this.activeScreen!=="hud"||!this.hudEls.modalSlot)return;this.activeModal={kind:t,targetId:e.targetId,logId:e.logId},this.cctvCanvas=null;const n=(s,r,a,o="")=>`
      <div class="modal">
        <section class="sheet ${o}" role="dialog" aria-label="${s}">
          <header class="sheet-head">
            <div><h2>${s}</h2>${r?`<p class="meta">${r}</p>`:""}</div>
            <button id="modal-close" class="btn">Tutup ${ve("Esc")}</button>
          </header>
          <div class="sheet-body">${a}</div>
        </section>
      </div>`;if(t==="single_log"&&e.logId){const s=Wh.find(r=>r.id===e.logId);this.hudEls.modalSlot.innerHTML=n(s.title,s.authorDate,`<p>${s.content}</p>`,"paper")}else if(t==="archive")this.hudEls.modalSlot.innerHTML=n("Arsip UGM",`${e.collectedLogs.length} dari 10 dokumen ditemukan`,this.archiveList(e.collectedLogs));else if(t==="reagent"){const s=e.me.role==="archivist";this.hudEls.modalSlot.innerHTML=n("Meja sintesis bio-coolant","Urutan tiga reagen tertulis di papan tulis dekat rumah kaca",`${s?'<p class="notice">Holo-Decoder membaca urutannya: Sian, Sulfur, Ungu.</p>':""}
        <ol id="reagent-seq" class="slots"><li></li><li></li><li></li></ol>
        <div class="reagents">
          ${Object.entries(Xh).map(([c,l])=>`<button class="reagent ${c.toLowerCase()}" data-rg="${c}"><i></i>${l}</button>`).join("")}
        </div>
        <div class="field-row end">
          <button id="rg-reset" class="btn quiet">Kosongkan</button>
          <button id="rg-submit" class="btn primary">Sintesis</button>
        </div>`,"narrow");const r=[],a=document.querySelectorAll("#reagent-seq li"),o=()=>a.forEach((c,l)=>{c.className=r[l]?r[l].toLowerCase():"",c.textContent=r[l]?Xh[r[l]]:""});this.hudEls.modalSlot.querySelectorAll("[data-rg]").forEach(c=>{c.addEventListener("click",()=>{r.length<3&&(r.push(c.dataset.rg),o())})}),document.getElementById("rg-reset").addEventListener("click",()=>{r.length=0,o()}),document.getElementById("rg-submit").addEventListener("click",()=>{this.cb.onModalSubmit(e.targetId,r.join("-")),this.closeModal()})}else if(t==="cctv"){const s=this.latestFlags??e.snapshot.flags,r=(a,o,c)=>{const l=!!s[`door${a}_open`];return`<button class="door ${l?"open":""}" data-door="TOGGLE_${a}" aria-pressed="${l}"><b>${o}</b><span>${c}</span><em>${l?"Terbuka":"Terkunci"}</em></button>`};this.hudEls.modalSlot.innerHTML=n("Ruang kontrol CCTV",'<span class="legend crew">Kru</span><span class="legend threat">Anomali</span>',`<div class="cctv">
          <canvas id="cctv-radar" width="560" height="480"></canvas>
          <div class="doors">${r("A","Sekat A","Sayap Teknik, barat")}${r("B","Sekat B","Lab Kuantum, timur")}${r("C","Sekat C","Jalan keluar, utara")}</div>
        </div>`,"wide"),this.cctvCanvas=document.getElementById("cctv-radar"),this.drawCCTVRadar(this.cctvCanvas,e.snapshot),this.hudEls.modalSlot.querySelectorAll("[data-door]").forEach(a=>{a.addEventListener("click",()=>{this.cb.onModalSubmit(e.targetId,a.dataset.door),setTimeout(()=>{this.activeModal?.kind==="cctv"&&this.openModal("cctv",e)},90)})})}else if(t==="ending"){const s=e.collectedLogs.length,r=s>=8||e.me.role==="archivist";this.hudEls.modalSlot.innerHTML=n("Daya portal penuh","Merapi di puncak letusan. Pilihan ini menentukan nasib kedua zaman.",`<div class="choices">
          <button id="end-a" class="choice"><b>Pulang ke 2345</b><span>Kunci koordinat dan evakuasi seluruh kru sekarang.</span></button>
          <button id="end-b" class="choice"><b>Segel retakan dari sini</b><span>Balikkan polaritas. Yogyakarta selamat, tetapi kalian tertinggal.</span></button>
          <form id="end-c-form" class="choice as-form">
            <b>Selaraskan sumbu filosofis</b>
            <span>${r?"Prasasti Tugu terbaca: 2, 3, 4, 5, lalu kembali ke 0.":"Butuh lima angka harmonik dari prasasti di dasar Tugu Jogja."} ${s} dari 10 dokumen ditemukan.</span>
            <div class="field-row">
              <input id="inp-harmonic" class="field code" maxlength="5" inputmode="numeric" placeholder="00000" aria-label="Kode harmonik lima angka" autocomplete="off" />
              <button id="end-c" class="btn" type="submit">Aktifkan</button>
            </div>
            <p id="end-c-err" class="error" role="alert"></p>
          </form>
        </div>`),document.getElementById("end-a").addEventListener("click",()=>{this.cb.onModalSubmit(e.targetId,"ENDING_A"),this.closeModal()}),document.getElementById("end-b").addEventListener("click",()=>{this.cb.onModalSubmit(e.targetId,"ENDING_B"),this.closeModal()}),document.getElementById("end-c-form").addEventListener("submit",a=>{a.preventDefault(),document.getElementById("inp-harmonic").value.trim()==="23450"?(this.cb.onModalSubmit(e.targetId,"23450"),this.closeModal()):document.getElementById("end-c-err").textContent="Kode tidak cocok. Baca lagi arsip Prasasti Harmonik."})}document.getElementById("modal-close")?.addEventListener("click",()=>this.closeModal())}closeModal(){this.activeModal=null,this.cctvCanvas=null,this.hudEls.modalSlot&&(this.hudEls.modalSlot.innerHTML=""),this.cb.onCloseModal()}drawCCTVRadar(t,e){this.latestFlags=e.flags;const n=t.getContext("2d"),s=t.width,r=t.height,a=h=>s/2+h/43*(s/2-14),o=h=>r/2+h/43*(r/2-14),c=(h,u,f,d)=>n.fillRect(a(h-f/2),o(u-d/2),a(h+f/2)-a(h-f/2),o(u+d/2)-o(u-d/2));n.fillStyle="#1b1613",n.fillRect(0,0,s,r),n.fillStyle="#2a221d",c(0,0,84,84),n.fillStyle="#8f7c68";for(const[h,u,f,d]of[[-9,0,1.4,16],[9,0,1.4,16],[0,-8,18,1.4],[-25,-8,18,1.4],[-18,14,1.4,22],[25,8,18,1.4],[18,-14,1.4,22]])c(h,u,f,d);n.font="600 17px 'Archivo Variable', sans-serif",n.textAlign="center";for(const[h,u,f,d]of[["A",-12.6,-8,7.2],["B",12.6,8,7.2],["C",0,-26,8.5]]){const g=!!e.flags[`door${h}_open`];n.fillStyle=g?"rgba(155,224,138,0.35)":"#e8a24a",c(u,f,d,1.6),n.fillStyle=g?"#9be08a":"#ffcf8f",n.fillText(h,a(u),o(f)-11)}n.fillStyle="rgba(243,230,212,0.62)",n.font="500 15px 'Archivo Variable', sans-serif",n.fillText("Keluar",a(0),o(-37)),n.fillText("Teknik",a(-30),o(-27)),n.fillText("Lab Kuantum",a(30),o(-27)),n.fillText("CCTV",a(0),o(1));for(const h of e.players)n.fillStyle=qe[h.role].cssColor,n.beginPath(),n.arc(a(h.x),o(h.z),7,0,Math.PI*2),n.fill();const l=.5+.5*Math.sin(performance.now()*.005);for(const h of e.monsters)n.fillStyle="#ff5a3c",n.beginPath(),n.arc(a(h.x),o(h.z),6,0,Math.PI*2),n.fill(),n.strokeStyle=`rgba(255,90,60,${.7*(1-l)})`,n.lineWidth=2,n.beginPath(),n.arc(a(h.x),o(h.z),8+l*14,0,Math.PI*2),n.stroke()}}function Di(i,t,e,n,s,r=0){const a=new Rt(i,t);return a.position.set(e,n,s),a.rotation.x=r,a}function ys(i=16756768){const t=new St,e=K.metal(),n=K.darkMetal();t.rbox(1,.16,.8,.03,K.concrete(),0,.08,0),t.rbox(.74,1.1,.5,.05,e,0,.7,0),t.rbox(.56,.62,.05,.02,n,0,.78,.26);for(const a of[-.2,0,.2]){t.cyl(.07,.07,.22,n,a,1.35,0,{},14);for(let o=0;o<3;o++)t.cyl(.095,.095,.025,K.stone(),a,1.29+o*.06,0,{},14)}t.rbox(.05,.24,.07,.015,K.hazard(),.17,.66,.31,{rx:.35}),t.tube([[.34,.4,0],[.62,.3,.1],[.7,.04,.3],[1.2,.03,.4]],.04,K.iron(),14);const s=t.build(),r=Ot(i,3);return s.add(Di(new Ee(.09,16,12),r,0,1.56,0),Di(new rn(.4,.06,.02),r,0,.98,.29)),{group:s,bulbMat:r}}function ki(i=3733736){const t=new St,e=K.metal(),n=K.darkMetal();t.rbox(1.15,.12,.85,.03,n,0,.06,0),t.rbox(.72,.8,.44,.05,e,0,.5,-.04),t.rbox(1.12,.1,.62,.03,e,0,.96,.08,{rx:.3}),t.rbox(1,.62,.09,.03,n,0,1.4,-.12,{rx:-.2});for(let c=0;c<3;c++)for(let l=0;l<9;l++)t.rbox(.07,.03,.07,.01,n,-.36+l*.09,1.01-c*.03,.02+c*.1,{rx:.3});for(const c of[-1,1])t.rbox(.05,.9,.3,.02,e,c*.53,1.18,-.1,{rx:-.2});const s=t.build(),r=Ot(i,.9),a=document.createElement("canvas");a.width=256,a.height=144;const o=a.getContext("2d");o.fillStyle="#2a2a2a",o.fillRect(0,0,256,144),o.strokeStyle="rgba(255,255,255,0.18)";for(let c=16;c<256;c+=24)o.strokeRect(c,14,.5,116);o.strokeStyle="#fff",o.lineWidth=3,o.beginPath();for(let c=12;c<170;c++)o.lineTo(c,84-Math.sin(c*.09)*26*Math.sin(c*.021)-Math.sin(c*.31)*6);return o.stroke(),o.fillStyle="#fff",[92,60,78,40,70].forEach((c,l)=>o.fillRect(184+l*12,128-c,7,c)),r.map=new ui(a),r.map.colorSpace=Be,s.add(Di(new sn(.88,.5),r,0,1.41,-.07,-.2)),{group:s,screenMat:r}}function ex(){const i=new St;i.lathe([[0,0],[.24,0],[.24,.05],[.07,.12],[.055,.78],[.12,.84],[0,.85]],K.darkMetal(),0,0,0,{},16),i.rbox(.46,.035,.34,.015,K.darkWood(),0,.92,0,{rx:.42});const t=ct({color:15917760,roughness:.9,emissive:16763008,emissiveIntensity:.35,weather:0});i.box(.34,.01,.25,t,0,.945,0,{rx:.42,ry:.06});const e=i.build(),n=Ot(16758620,2.6);return e.add(Di(new di(.028,16),n,.1,.925,.09,-Math.PI/2+.42)),e}function nx(){const i=new St,t=new St,e=ct({texture:"metal",tile:1.4,color:7305818,metalness:.3});i.rbox(1.3,.56,.8,.05,e,0,.32,0),i.box(1.16,.02,.66,K.iron(),0,.605,0),t.rbox(1.34,.18,.84,.05,e,0,.09,.4);for(const r of[-.45,.45])i.rbox(.12,.6,.87,.03,K.darkMetal(),r,.3,0),t.rbox(.12,.2,.87,.03,K.darkMetal(),r,.1,.4),t.rbox(.14,.13,.05,.02,K.metal(),r,0,.85);i.box(.66,.16,.02,K.hazard(),0,.32,.405);for(const r of[-1,1])i.tube([[r*.65,.5,-.16],[r*.76,.45,-.12],[r*.76,.45,.12],[r*.65,.5,.16]],.02,K.iron(),10);const n=i.build(),s=t.build();return s.position.set(0,.6,-.4),n.add(s,Di(new rn(.3,.025,.02),Ot(16758620,2.6),0,.5,.425)),n.userData.lid=s,n}function Od(){const i=new St,t=K.metal(),e=K.darkMetal();i.cyl(.85,.98,.22,K.concrete(),0,.11,0,{},8),i.cyl(.3,.42,2,e,0,1.2,0,{},12);for(let a=0;a<3;a++){const o=a/3*Math.PI*2+.3;i.limb([Math.cos(o)*.78,.2,Math.sin(o)*.78],[Math.cos(o)*.36,2.3,Math.sin(o)*.36],.09,.055,t,8),i.limb([Math.cos(o)*.36,2.3,Math.sin(o)*.36],[Math.cos(o)*.5,3.35,Math.sin(o)*.5],.055,.03,t,8)}for(const a of[.8,1.35,1.9])i.add(new jt(.4,.05,8,28),t,0,a,0,{rx:Math.PI/2});const n=i.build(),s=Ot(8378598,2.8),r=Di(new Ms(.26,0),s,0,2.9,0);return r.scale.y=1.7,n.add(r,Di(new nn(.31,.33,.05,24),s,0,1.62,0)),{group:n,coreMat:s}}function Qs(i,t,e){i.boundsHalfX=t-1.2,i.boundsHalfZ=e-1.2}function wi(i,t,e,n,s=0,r=0,a=0){const o=new St().add(new sn(e,n).rotateX(-Math.PI/2),t,s,r,a).build();o.children.forEach(c=>c.castShadow=!1),i.add(o)}function nl(i,t,e,n,s=5,r=16){const a=Je(n),o=[];for(let c=0;c<e;c++){const l=a()*2-1,h=s+a()*r,u=Math.floor(a()*4),f=u<2?l*(i+10):(u===2?-1:1)*(i+h),d=u<2?(u===0?-1:1)*(t+h):l*(t+10);o.push({x:f,z:d,scale:.9+a()*.6})}return o}function De(i,t,e,n,s,r,a){const o=new ca(t,e,n,1.6);return o.position.set(s,r,a),i.add(o),o}function Bd(i,t,e,n,s,r,a){const o=Ld(n,Pe[n].css);return o.position.set(s,r,a),i.add(o),t.push({id:e,x:s,y:r+.5,z:a,radius:2.3,kind:"instant",pickup:n,mesh:o,getPrompt:(c,l)=>c[e]?null:wc(l.inv,n)?`[E] Ambil ${Pe[n].name}`:"[Terkunci — Tas penuh, jatuhkan item dengan G]"}),o}function tr(i,t,e,n,s,r){const a=[];for(const c of n){const l=ex();l.position.set(c.x,c.y,c.z),i.add(l),e.push({id:`log_${c.id}`,x:c.x,y:c.y+.8,z:c.z,radius:2.3,kind:"instant",logId:c.id,mesh:l,getPrompt:h=>h[`log_${c.id}_read`]?"[E] Baca Ulang Arsip UGM":`[E] Ambil Dokumen Arsip #0${c.id}`})}for(const c of s)a.push({flag:c.key,mesh:Bd(i,e,c.key,"battery",c.x,c.y,c.z)});const o=nx();return o.position.set(r[0],r[1],r[2]),o.name="supply_crate",i.add(o),t.addBox(r[0],r[2],1.35,.85,.8),e.push({id:"supply_crate",x:r[0],y:r[1]+.5,z:r[2],radius:2.5,kind:"hold",holdSeconds:1.1,mesh:o,getPrompt:c=>c.supply_crate?null:"[Tahan E] Bongkar peti darurat"}),a.map(c=>(c.mesh.userData.hideFlag=c.flag,c.mesh))}function ix(i,t,e,n,s){e.clear();const r=i===1?sx(t,e,n):i===2?rx(t,e,n):i===3?ax(t,e,n,s):i===4?ox(t,e,n):cx(t,e);(W_[i]??[]).forEach(([l,h,u],f)=>{Bd(t,r.interactables,`item_s${i}_${f}`,l,h,e.getGroundInfo(h,u).y,u)});const a=r.interactables.filter(l=>l.pickup),o=t.getObjectByName("supply_crate")?.userData.lid,c=r.updateVisuals;return r.updateVisuals=(l,h,u,f)=>{c(l,h,u,f);for(const d of a)d.mesh.visible=!u[d.id],d.mesh.visible&&Id(d.mesh,l);o&&(o.rotation.x+=((u.supply_crate?-1.9:0)-o.rotation.x)*Math.min(1,h*6))},r}function sx(i,t,e){t.defaultSurface="dirt",Qs(t,52,74),wi(i,ct({texture:"ashGround",tile:5}),420,420);const n=ct({texture:"paving",tile:3.2});wi(i,n,9,62,0,.02,18.5),wi(i,n,40,7,23,.018,12),wi(i,n,7,50,-22.5,.018,-28),wi(i,n,38,7,-7,.022,-39.5),i.add(Pd(52,74),Rd(52,74)),i.add(Ii(nl(52,74,46,21),{tint:14727304,foliage:.7,seed:4,shadows:!1}));const s=(R,y)=>Math.abs(R)<5&&y>-13&&y<50||R>2&&Math.abs(y-12)<4||Math.hypot(R,y-22)<11||Math.abs(R)<20&&y<-11&&y>-74||Math.abs(R+22.5)<4;i.add(Ta(2600,51,73,(R,y)=>!s(R,y),15126428));const r=new St;for(const[R,y,S]of[[-6,4,1],[6,4,0],[-6,40,0],[6,40,1],[24,8,0],[38,8,1],[-18.6,-34,1]])us(r,R,y,S===1,S?0:.05);i.add(r.build()),De(i,16756839,14,13,-6,4,4),De(i,16756839,14,13,38,4,8);const a=wd();a.group.position.set(0,0,22),i.add(a.group),t.addBox(0,22,3.6,3.6,4);const o=Cd(7.2,17,(R,y)=>!(Math.abs(R)<5.4&&y>2)&&Math.hypot(R,y)>5.2&&!(R>2&&y>0));o.position.set(0,.025,22),i.add(o),De(i,7327974,22,16,0,3.4,22);const c=Qc();c.position.set(0,0,-24),i.add(c),t.addBox(0,-26.5,32,13,10),t.addFloor({minX:-7,maxX:7,minZ:-13.5,maxZ:-9.5,yStart:2,yEnd:0,rampAxis:"z",surface:"concrete"}),t.addFloor({minX:-19,maxX:19,minZ:-20,maxZ:-13.5,yStart:2,yEnd:2,surface:"concrete"}),t.addBox(0,-24,38,21,2);const l=v_();l.position.set(0,0,-56),i.add(l),t.addBox(0,-72,34,2,8),t.addBox(-13,-56,2.2,26,7),t.addBox(13,-56,2.2,26,7);const h=[[-28,10],[-32,-10],[28,24],[32,-18],[-26,42],[24,46]];i.add(Ii(h.map(([R,y])=>({x:R,z:y,scale:1.25})),{tint:15253644,foliage:.85,seed:2}));for(const[R,y]of h)t.addBox(R,y,1.2,1.2,5);De(i,16752718,26,18,-6,5,-17.2),De(i,16752718,30,20,0,4.6,-67);const u=new St;u.box(.5,4.2,7.2,K.darkMetal());for(let R=-3;R<=3;R++)u.box(.66,4.3,.16,K.metal(),0,0,R*1.1);for(const R of[-1.9,0,1.9])u.box(.7,.2,7.3,K.metal(),0,R,0);u.box(.72,.5,7.1,K.hazard(),0,-1.4,0);const f=u.build();f.position.set(46,2.25,12);const d=new St;for(const R of[7.6,16.4])d.box(1.5,6.4,1.3,K.plaster(),46,3.2,R),d.box(1.8,.6,1.6,K.stone(),46,.3,R),d.hip(2.4,2.2,.3,.2,1.3,K.genteng(),46,6.4,R);d.box(1.2,1.5,7.6,K.plaster(),46,5.35,12),d.box(1.4,.24,7.8,K.batik(),46,6.2,12);for(const R of[-1,1])for(let y=0;y<9;y++){const S=12+R*(7.8+y*1.05);d.box(.6,2.8,1.02,K.plaster(),46.2,1.4,S),d.box(.8,.16,1.06,K.stone(),46.2,2.85,S)}i.add(d.build());const g=dn("LEMBAH UGM","Jalur timur, zona hutan biologi",5.2,1.1);g.position.set(45.32,5.35,12),g.rotation.y=-Math.PI/2,i.add(f,g);const v=[],m=new St;m.add(new jt(.42,.06,10,32),K.metal()),m.add(new jt(.42,.045,10,32),K.darkMetal(),0,0,0,{ry:Math.PI/2});for(const R of[-.42,.42])m.cyl(.13,.13,.12,K.metal(),0,R,0);const p=m.build();p.add(new Rt(new Ys(.2,1),Ot(8381680,3))),p.position.set(0,1.3,-11.5),i.add(p),v.push({id:"core_pickup",x:0,y:1.3,z:-11.5,radius:2.6,kind:"instant",isObjectiveTarget:!0,mesh:p,getPrompt:R=>R.coreTaken?null:"[E] Ambil Rangka Inti Portal yang Terpental"});const _=ki(8373478);_.group.position.set(0,0,26.2),i.add(_.group),v.push({id:"portal_mount",x:0,y:1.1,z:26.2,radius:2.8,kind:"hold",holdSeconds:2.5,fastRole:"engineer",isObjectiveTarget:!0,mesh:_.group,getPrompt:R=>R.coreTaken?R.coreInstalled?null:"[Tahan E] Pasang Rangka Inti Portal":"[Terkunci] Cari Rangka Inti di Tangga GSP Dulu"});const x=[["cap_1","Kapasitor Serambi GSP",-11,2,-16],["cap_2","Kapasitor Pilar Balairung",-9.5,0,-56],["cap_3","Kapasitor Pos Jaga Timur",34,0,14]],b=[];for(const[R,y,S,I,P]of x){const U=ys(16732216);U.group.position.set(S,I,P),i.add(U.group),b.push({key:R,mat:U.bulbMat}),v.push({id:R,x:S,y:I+1,z:P,radius:2.6,kind:"hold",holdSeconds:2.8,fastRole:"engineer",isObjectiveTarget:!0,mesh:U.group,getPrompt:G=>G.coreInstalled?G[R]?null:`[Tahan E] Nyalakan ${y}`:null})}const C=ki(16757575);C.group.position.set(0,0,-64);const T=ki(16757575);T.group.position.set(4.2,0,24),i.add(C.group,T.group),v.push({id:"sync_a",x:0,y:1,z:-64,radius:2.6,kind:"instant",isObjectiveTarget:!0,mesh:C.group,getPrompt:R=>!(R.cap_1&&R.cap_2&&R.cap_3)||R.radarSynced?null:"[E] Kunci Sinyal Frekuensi Balairung (1/2)"},{id:"sync_b",x:4.2,y:1,z:24,radius:2.6,kind:"instant",isObjectiveTarget:!0,mesh:T.group,getPrompt:R=>!(R.cap_1&&R.cap_2&&R.cap_3)||R.radarSynced?null:"[E] Kunci Sinyal Frekuensi Kawah GSP (2/2)"}),v.push({id:"exit_stage_1",x:44.5,y:1.5,z:12,radius:3.4,kind:"instant",isObjectiveTarget:!0,mesh:f,getPrompt:R=>R.radarSynced?"[E] Masuk ke Hutan Lembah UGM (Stage 2) >>":"[Gerbang Terkunci — Sinkronkan Radar Portal]"});const E=tr(i,t,v,[{id:1,x:5.5,y:0,z:-8.5},{id:2,x:9.5,y:0,z:-50}],[{key:"bat_s1_1",x:12,y:2,z:-16},{key:"bat_s1_2",x:-20,y:0,z:26}],[-4.5,0,25]),L=[Ue("echo_1","echo",[[-6,-44],[-6,-62],[6,-62],[6,-44]]),Ue("echo_2","echo",[[16,4],[28,12],[18,22]]),Ue("echo_3","echo",[[-18,-4],[-8,-10],[-18,-18]])];return{stageIndex:1,ambientBright:()=>!1,spawnPoints:[[-2,0,32],[2,0,32],[-4,0,34],[4,0,34],[0,0,35]],interactables:v,initialMonsters:L,updateVisuals(R,y,S){p.visible=!S.coreTaken,p.rotation.y=R*2.2,a.update(R,S.coreInstalled?1:0,S.radarSynced?35:0);for(const I of b)I.mat.color.setHex(S[I.key]?10215562:16732216);f.position.y+=((S.radarSynced?6.9:2.25)-f.position.y)*Math.min(1,y*1.6);for(const I of E)I.visible=!S[I.userData.hideFlag]},updateHostLogic(R,y,S){typeof S.syncTimerA=="number"&&S.syncTimerA>0&&(S.syncTimerA=Math.max(0,S.syncTimerA-R)),typeof S.syncTimerB=="number"&&S.syncTimerB>0&&(S.syncTimerB=Math.max(0,S.syncTimerB-R));let I="Ambil Rangka Inti Portal di tangga depan Gedung GSP",P="Hati-hati dengan siluet Time-Echoes biru: jangan sentuh atau sorot terlalu lama!",U="";if(S.coreTaken&&!S.coreInstalled)I="Pasang Rangka Inti kembali ke mesin Portal di tengah Kawah GSP";else if(S.coreInstalled&&!(S.cap_1&&S.cap_2&&S.cap_3))I=`Nyalakan 3 Kapasitor Darurat Kampus (${(S.cap_1?1:0)+(S.cap_2?1:0)+(S.cap_3?1:0)}/3)`,P="Lokasi: Serambi Atas GSP, Lorong Pilar Balairung, dan Pos Jaga Timur.";else if(S.coreInstalled&&!S.radarSynced){I=`Sinkronkan Konsol Balairung & Konsol Kawah dalam selisih < ${e>=2?9:18} detik!`;const B=Number(S.syncTimerA||0),j=Number(S.syncTimerB||0);(B>0||j>0)&&(U=`Sinyal terkunci ${Math.max(B,j).toFixed(1)} dtk lagi. Tekan konsol kedua!`)}else S.radarSynced&&(I="Gerbang Timur Terbuka! Berkumpul & masuk ke Hutan Lembah UGM >>",P="Radar mendeteksi 3 komponen: Lembah Biologi, Basement MIPA, dan Tugu Jogja.");return{objective:I,subObjective:P,alertBanner:U,stormTimer:0,portalCharge:0}},onInteract(R,y,S,I,P,U){if(R.startsWith("log_")){const G=Number(R.replace("log_",""));I[`${R}_read`]=!0,U.collectLog(G);return}if(R==="core_pickup"&&!I.coreTaken)I.coreTaken=!0,I.carrier=y.id,U.emitFx("puzzle_ok",[0,1.3,-11.5]),U.broadcastRadio(y.name,"Rangka Inti ditemukan! Ayo kembali ke kawah GSP.");else if(R==="portal_mount"&&I.coreTaken&&!I.coreInstalled)I.coreInstalled=!0,U.emitFx("puzzle_ok",[0,1.5,22]),U.broadcastRadio("SISTEM","Inti terpasang. Daya kritis: aktifkan 3 Kapasitor Darurat!",!0);else if((R==="cap_1"||R==="cap_2"||R==="cap_3")&&I.coreInstalled&&!I[R]){I[R]=!0,U.emitFx("weld",[y.x,y.y+1,y.z]);const G=(I.cap_1?1:0)+(I.cap_2?1:0)+(I.cap_3?1:0);U.broadcastRadio(y.name,`Kapasitor menyala (${G}/3)!`)}else if(R==="sync_a"&&I.cap_1&&I.cap_2&&I.cap_3&&!I.radarSynced){const G=e>=2?9:18;I.syncTimerA=G,Number(I.syncTimerB||0)>0?(I.radarSynced=!0,U.emitFx("puzzle_ok",[0,2,0]),U.broadcastRadio("SISTEM","Sinkronisasi Radar Berhasil! Gerbang Timur Lembah terbuka.",!0)):U.broadcastRadio(y.name,`Konsol Balairung dikunci! Cepat tekan Konsol Kawah dalam ${G} detik!`)}else if(R==="sync_b"&&I.cap_1&&I.cap_2&&I.cap_3&&!I.radarSynced){const G=e>=2?9:18;I.syncTimerB=G,Number(I.syncTimerA||0)>0?(I.radarSynced=!0,U.emitFx("puzzle_ok",[0,2,22]),U.broadcastRadio("SISTEM","Sinkronisasi Radar Berhasil! Gerbang Timur Lembah terbuka.",!0)):U.broadcastRadio(y.name,`Konsol Kawah dikunci! Cepat tekan Konsol Balairung dalam ${G} detik!`)}else R==="exit_stage_1"&&I.radarSynced&&U.advanceToStage(2)}}}function rx(i,t,e){t.defaultSurface="dirt",Qs(t,54,54);const n=ct({texture:"forestFloor",tile:4}),s=ct({texture:"bark",tile:5,color:11049608}),r=new St,a=Je(77);for(const N of[-1,1]){r.box(150,1,260,n,N*84.2,-.5,0);for(let J=-70;J<70;J+=2.6){const nt=a();r.add(bn(new fn(1.9+nt*.9,1),.1,J),s,N*(10.7+nt*.5),-3.1-nt*.8,J,{ry:nt*6,s:[.75,1.15,1]}),a()>.5&&r.add(bn(new fn(.5+a()*.8,1),.14,J),s,N*(6.5+a()*2.5),-6,J+a()*2)}}i.add(r.build());const o=new Rt(new sn(22,160),ct({color:1455162,roughness:.08,metalness:.35,emissive:870986,emissiveIntensity:.5,weather:0}));o.rotation.x=-Math.PI/2,o.position.y=-6,i.add(o);for(const N of[-22,6,30])De(i,5227188,26,18,0,-3.6,N);t.addBox(0,-28,17.5,51,8,-4,{blocksSight:!1}),t.addBox(0,28,17.5,51,8,-4,{blocksSight:!1}),i.add(b_(9.4,3.8)),t.addFloor({minX:-9.8,maxX:9.8,minZ:-2.1,maxZ:2.1,yStart:0,yEnd:0,surface:"metal"});const c=new St;for(const N of[-5.4,-2.7])c.cyl(.07,.08,2.5,K.wood(),-10.6,1.25,N,{},8);i.add(c.build());const l=dn("JEMBATAN LEMBAH","Jangan berlari. Zona akustik.",3.2,.85,{bg:"#28402f"},.5);l.position.set(-10.68,2,-4.05),l.rotation.y=-Math.PI/2,i.add(l);const h=[[-38,-22],[-26,-30],[-18,-15],[-34,14],[-20,26],[-42,32],[16,24],[26,36],[42,22],[18,-32],[44,-28]];i.add(Ii(h.map(([N,J])=>({x:N,z:J,scale:1.45})),{tint:10469530,foliage:1.1,seed:6}));for(const[N,J]of h)t.addBox(N,J,1.3,1.3,5);i.add(Ii(nl(54,54,80,9,2,22).filter(N=>Math.abs(N.x)>14),{tint:8363914,foliage:.9,seed:8,shadows:!1}));const u=(N,J)=>Math.hypot(N-30,J+6)<10;i.add(Ta(3e3,53,53,(N,J)=>Math.abs(N)>11.5&&!u(N,J)&&!(Math.abs(J)<1.8&&N<0),10273930,.7));const f=Ot(6740420,1.7),d=ct({color:12108976,weather:0}),g=new St;for(const[N,J]of h)for(let nt=0;nt<7;nt++){const st=a()*Math.PI*2,Pt=.8+a()*1.1,At=.1+a()*.26,D=N+Math.cos(st)*Pt,W=J+Math.sin(st)*Pt;g.cyl(.018,.028,At,d,D,At/2,W,{},6),g.add(new Ee(.05+At*.3,12,6,0,Math.PI*2,0,Math.PI/2),f,D,At-.01,W,{s:[1,.7,1]})}i.add(g.build());const v=S_();v.position.set(30,0,-6),i.add(v),De(i,11071672,34,17,30,4.6,-6);for(let N=0;N<6;N++){const J=(N+.5)/6*Math.PI*2;t.addBox(30+Math.cos(J)*6.9,-6+Math.sin(J)*6.9,1.9,1.9,.6)}const m=new re,p=document.createElement("canvas");p.width=p.height=128;const _=p.getContext("2d"),x=_.createRadialGradient(64,64,4,64,64,62);x.addColorStop(0,"rgba(255,255,255,0.55)"),x.addColorStop(1,"rgba(255,255,255,0)"),_.fillStyle=x,_.fillRect(0,0,128,128);const b=new ra({map:new ui(p),color:9420618,transparent:!0,opacity:.34,depthWrite:!1});for(let N=0;N<30;N++){const J=a()*Math.PI*2,nt=Math.sqrt(a())*7.6,st=new fc(b);st.position.set(Math.cos(J)*nt,.6+a()*2.2,Math.sin(J)*nt),st.scale.setScalar(3.2+a()*2.6),st.userData.phase=a()*6.28,st.userData.y=st.position.y,m.add(st)}m.position.set(30,0,-6),i.add(m);const C=dn("FORMULA CRYO-COOLANT","1 Sian   →   2 Sulfur   →   3 Ungu",4.4,1.5,{bg:"#23342e",fg:"#eef2e4",accent:"#f0c879"},.55);C.position.set(24,1.95,14),C.rotation.y=Math.PI;const T=new St;for(const N of[22.1,25.9])T.box(.09,2.9,.09,K.wood(),N,1.42,14.1),T.limb([N,1.9,14.12],[N,0,15],.035,.035,K.wood(),6);i.add(C,T.build());const E=C.clone();E.rotation.y=0,E.position.z=14.12,i.add(E);const L=[],R=ys(16757575);R.group.position.set(28,0,-20),i.add(R.group),L.push({id:"vent_fan",x:28,y:1,z:-20,radius:2.7,kind:"hold",holdSeconds:3,fastRole:"engineer",isObjectiveTarget:!0,mesh:R.group,getPrompt:N=>N.ventOn?null:"[Tahan E] Nyalakan Kipas Ekstraktor Spora rumah kaca (berisik!)"});const y=ki(2278750);y.group.position.set(30,0,-6),i.add(y.group),L.push({id:"bio_synth",x:30,y:1.1,z:-6,radius:2.7,kind:"modal",modalType:"reagent",isObjectiveTarget:!0,mesh:y.group,getPrompt:N=>N.coolantReady?null:"[E] Meja Sintesis Isotop Cryo Bio-Coolant"});const S=new St,I=K.darkConcrete();for(const N of[-1,1])S.box(5,4.6,1.2,I,48.4,2.3,N*2.7);S.box(5.4,1.2,6.9,I,48.4,5,0),S.box(.4,.3,7.1,K.batik(),45.75,5.5,0);for(const N of[-1,1])S.box(6,2.2,5,I,48.8,1.1,N*5.7,{rx:N*.12});i.add(S.build());const P=new St;P.box(.5,4.2,4.2,K.metal(),0,.2,0),P.box(.6,.5,4.2,K.hazard(),0,-1.2,0),P.add(new jt(.42,.05,8,28),K.iron(),-.36,0,0,{ry:Math.PI/2});for(let N=0;N<3;N++)P.box(.06,.82,.06,K.iron(),-.36,0,0,{rx:N*Math.PI/3});const U=P.build();U.position.set(47,1.8,0),i.add(U);const G=dn("TEROWONGAN SEKIP","Menuju basement Teknik & FMIPA",4.6,.9);G.position.set(45.62,4.85,0),G.rotation.y=-Math.PI/2,i.add(G),De(i,16756839,16,12,44.4,4.2,0),L.push({id:"exit_stage_2",x:45,y:1.5,z:0,radius:3.2,kind:"instant",isObjectiveTarget:!0,mesh:U,getPrompt:N=>N.coolantReady?"[E] Turun ke Labirin Basement Teknik/MIPA (Stage 3) >>":"[Terkunci — Ambil Cryo Bio-Coolant Dulu]"});const B=tr(i,t,L,[{id:3,x:-14,y:0,z:4.5},{id:4,x:24,y:0,z:12.5}],[{key:"bat_s2_1",x:-24,y:0,z:-12},{key:"bat_s2_2",x:36,y:0,z:16}],[-42,0,4]),j=[Ue("siren_1","siren",[[18,-14],[16,12],[34,16],[38,-16]])];return e>=4&&j.push(Ue("siren_2","siren",[[-24,-22],[-18,18],[-34,16]])),{stageIndex:2,ambientBright:()=>!1,spawnPoints:[[-45,0,-2],[-45,0,2],[-47,0,0],[-43,0,-3],[-43,0,3]],interactables:L,initialMonsters:j,updateVisuals(N,J,nt){for(const Pt of m.children)Pt.position.y=Pt.userData.y+Math.sin(N*.5+Pt.userData.phase)*.35;const st=!!nt.ventOn||Number(nt.sporeNeutralTimer||0)>0;m.visible=!st,R.bulbMat.color.setHex(nt.ventOn?10215562:16757575);for(const Pt of B)Pt.visible=!nt[Pt.userData.hideFlag]},updateHostLogic(N,J,nt,st,Pt,At){if(Number(nt.sporeNeutralTimer||0)>0&&(nt.sporeNeutralTimer=Math.max(0,Number(nt.sporeNeutralTimer)-N)),!nt.ventOn&&Number(nt.sporeNeutralTimer||0)<=0&&(nt.sporeTick=Number(nt.sporeTick||0)+N,Number(nt.sporeTick)>=1)){nt.sporeTick=0;for(const tt of st)!tt.downed&&tt.role!=="biochemist"&&Math.hypot(tt.x-30,tt.z- -6)<8.3&&At.damagePlayer(tt.id,6,0,5)}let D="Seberangi Jembatan Lembah dengan mengendap (Ctrl/C) menuju Rumah Kaca Biologi",W="Siren Lembah buta terhadap senter, tetapi langsung mengejar suara lari & mesin!",Y="";return!nt.ventOn&&!nt.coolantReady?(D="Nyalakan Kipas Ekstraktor di luar Rumah Kaca, lalu racik Cryo Bio-Coolant",W="Petunjuk urutan warna reagen tertulis di papan tulis Kubah Selatan."):nt.coolantReady?(D="Cryo Bio-Coolant didapat! Masuk ke Pintu Terowongan Timur menuju MIPA >>",Y="Komponen 1 dari 3 aman: Bio-Coolant"):D="Kipas menyala! Racik Cryo Bio-Coolant di konsol tengah Rumah Kaca",{objective:D,subObjective:W,alertBanner:Y,stormTimer:0,portalCharge:0}},onInteract(N,J,nt,st,Pt,At){if(N.startsWith("log_")){st[`${N}_read`]=!0,At.collectLog(Number(N.replace("log_","")));return}if(N==="vent_fan"&&!st.ventOn){st.ventOn=!0,At.emitFx("weld",[28,1.2,-20]),At.broadcastRadio("SISTEM","Kipas Ekstraktor aktif! Spora Rumah Kaca bersih—AWAS suara kipas memancing Siren!",!0);for(const D of Pt)D.type==="siren"&&(D.investigateTarget=[28,-20],D.investigateTimer=8)}else N==="bio_synth"&&!st.coolantReady?nt==="CYAN-SULFUR-VIOLET"?(st.coolantReady=!0,st.carrier=J.id,At.emitFx("puzzle_ok",[30,1.4,-6]),At.broadcastRadio(J.name,"Sintesis Cryo Bio-Coolant berhasil! Ayo turun ke terowongan MIPA!")):(At.damagePlayer(J.id,10,5,10),At.broadcastRadio("SISTEM","Reaksi isotop gagal! Cek urutan warna di papan tulis Kubah Selatan.",!0)):N==="exit_stage_2"&&st.coolantReady&&At.advanceToStage(3)}}}function ax(i,t,e,n){const s=n.hemi,r=s.intensity;t.defaultSurface="concrete",Qs(t,42,42);const a=new St,o=ct({texture:"plaster",tile:5,color:14081231}),c=ct({texture:"labTile",tile:1.6,color:10467496}),l=K.darkConcrete(),h=K.iron(),u=K.metal();a.box(84,.2,84,ct({texture:"labTile",tile:3.2,color:14210760}),0,-.1,0),a.box(84,.2,84,l,0,4.2,0);for(const D of[-1,1])a.box(84,4.2,1.5,o,0,2.05,D*42),a.box(1.5,4.2,84,o,D*42,2.05,0),a.box(82,1.2,.1,c,0,.6,D*41.2),a.box(.1,1.2,82,c,D*41.2,.6,0);for(let D=-36;D<=36;D+=8)a.box(83,.42,.4,l,0,3.95,D),a.box(.3,.3,83,l,D,4,0);for(const[D,W]of[[-11.4,.2],[-11.95,.1],[11.5,.24],[12.1,.09]]){a.cyl(W,W,82,u,D,3.42,0,{rx:Math.PI/2},14);for(let Y=-38;Y<=38;Y+=6)a.cyl(W+.05,W+.05,.14,h,D,3.42,Y,{rx:Math.PI/2},14)}a.box(1.1,.55,40,u,-4.8,3.5,21),a.box(40,.55,1.1,u,22,3.5,-11);const f=[[-9,0,1.4,16],[9,0,1.4,16],[0,-8,18,1.4],[-25,-8,18,1.4],[-18,14,1.4,22],[25,8,18,1.4],[18,-14,1.4,22]];for(const[D,W,Y,tt]of f)a.box(Y,4.1,tt,o,D,2.05,W),a.box(Y+.08,1.2,tt+.08,c,D,.6,W),a.box(Y+.16,.08,tt+.16,K.darkWood(),D,1.24,W),t.addBox(D,W,Y,tt,4.1);const d=(D,W)=>{const Y=new St;Y.box(D,3.9,.5,K.metal());for(const yt of[-1,1]){Y.box(D,.5,.6,K.hazard(),0,yt*1.65,0);for(let ht=-2;ht<=2;ht++)Y.rbox(.22,2.7,.18,.04,K.darkMetal(),ht*D/5.4,0,yt*.3)}const tt=Y.build();for(const yt of[0,Math.PI]){const ht=dn(`SEKAT ${W}`,"",1.7,.6,{bg:"#d99a3a",fg:"#241a10",accent:"#241a10"},.35);ht.position.set(0,.7,yt===0?.42:-.42),ht.rotation.y=yt,tt.add(ht)}return tt},g=d(7.2,"A");g.position.set(-12.6,1.95,-8),t.addBox(-12.6,-8,7.2,.9,4,0,{id:"doorA",enabled:!0});const v=d(7.2,"B");v.position.set(12.6,1.95,8),t.addBox(12.6,8,7.2,.9,4,0,{id:"doorB",enabled:!0});const m=d(8.5,"C");m.position.set(0,1.95,-26),t.addBox(0,-26,8.5,.9,4,0,{id:"doorC",enabled:!0}),i.add(g,v,m);const p=[],_=Je(31),x=K.wood();for(let D=0;D<4;D++){const W=new St;W.rbox(2.2,.08,1.1,.03,x);for(const tt of[-1,1])for(const yt of[-1,1])W.box(.05,.75,.05,h,tt*1,-.41,yt*.48);W.rbox(.5,.36,.06,.02,K.darkMetal(),.3,.26,-.2,{rx:-.1});const Y=W.build();Y.position.set(25+D%2*5,1.4+D*.35,-18-D*3),Y.rotation.set(.45,D*.5,.32),Y.userData.y=Y.position.y,p.push(Y),i.add(Y)}const b=ct({texture:"metal",tile:1.8,color:8362648,metalness:.4}),C=(D,W,Y,tt)=>{for(let yt=0;yt<Y;yt++){const ht=(yt-(Y-1)/2)*.62,Ft=D+Math.cos(tt)*ht,$t=W-Math.sin(tt)*ht;a.rbox(.58,2.1,.5,.03,b,Ft,1.05,$t,{ry:tt});for(let Gt=0;Gt<4;Gt++)a.box(.34,.025,.52,h,Ft,1.62+Gt*.08,$t,{ry:tt})}};C(-40.8,26,9,Math.PI/2),C(-24,40.8,11,0),C(24,40.8,11,0),C(40.8,24,9,Math.PI/2);const T=Ot(16752714,2);for(let D=0;D<6;D++){a.rbox(1,2.5,2,.05,K.darkMetal(),-40.5,1.25,-14-D*2.4);for(let W=0;W<5;W++)a.box(.02,.05,.9,W%2?T:h,-39.98,.6+W*.36,-14-D*2.4);a.cyl(.52,.52,1.9,K.metal(),40.2,1.05,-13-D*2.6,{},20),a.sphere(.52,K.metal(),40.2,2,-13-D*2.6,{s:[1,.5,1]}),a.tube([[40.2,2.2,-13-D*2.6],[40.2,3,-13-D*2.6],[41,3.3,-13-D*2.6]],.05,h,10)}for(let D=0;D<60;D++){const W=(_()-.5)*80,Y=(_()-.5)*80;a.add(bn(new fn(.05+_()*.13,0),.2,D),l,W,.03,Y,{ry:_()*6}),D%3===0&&a.box(.3,.004,.21,ct({color:14273972,weather:.4}),W+1,.008,Y,{ry:_()*6})}const E=Ot(3356730,2.2),L=Ot(16753479,3),R=[];for(const[D,W]of[[0,2],[0,22],[-26,4],[26,2],[-26,-22],[26,-22],[0,-18],[0,-34]])a.box(2.6,.08,.5,h,D,3.7,W),a.box(2.4,.05,.08,E,D,3.64,W-.12),a.box(2.4,.05,.08,E,D,3.64,W+.12);for(const[D,W]of[[0,4],[-26,-2],[26,-6]])R.push(De(i,14217471,0,34,D,3.4,W));for(const[D,W,Y,tt]of[[-8.2,5,-7.2,5],[8.2,-3,7.2,-3],[0,41.1,0,39.5],[-41.1,-20,-39,-20],[-41.1,14,-39,14],[41.1,-20,39,-20],[41.1,14,39,14],[0,-8.85,0,-10]])a.sphere(.13,L,D,2.9,W),a.add(new jt(.19,.03,6,20),h,D,2.9,W,{ry:Math.abs(D)>5?Math.PI/2:0}),De(i,16751176,15,17,Y,2.8,tt);i.add(a.build());const y=dn("RUANG KONTROL CCTV","Kendali pintu sekat A, B, C",4.8,1.05);y.position.set(0,2.75,-7.2),i.add(y);const S=[],I=ki(10215562);I.group.position.set(0,0,-5.5),i.add(I.group),S.push({id:"cctv_terminal",x:0,y:1.1,z:-5.5,radius:2.8,kind:"modal",modalType:"cctv",isObjectiveTarget:!0,mesh:I.group,getPrompt:()=>"[E] Buka Monitor Radar CCTV & Saklar Sekat Pintu A/B/C"});const P=new St;P.rbox(.46,.3,.025,.02,ct({color:15854296,roughness:.4,weather:0})),P.box(.46,.07,.03,ct({color:3108751,weather:0}),0,.1,0);const U=P.build();U.add(new Rt(new rn(.09,.07,.035),Ot(16761446,2.6))),U.position.set(-30,1.1,-24),i.add(U),S.push({id:"dean_keycard",x:-30,y:1.1,z:-24,radius:2.6,kind:"instant",isObjectiveTarget:!0,mesh:U,getPrompt:D=>D.hasKeycard?null:"[E] Ambil Kartu Akses Kepala Lab Kuantum (Sayap Teknik)"});const G=ys(10215562);G.group.position.set(-28,0,18),i.add(G.group),S.push({id:"wall_charger",x:-28,y:1.1,z:18,radius:2.6,kind:"hold",holdSeconds:3.2,mesh:G.group,getPrompt:()=>"[Tahan E] Isi Daya Baterai Kostum (+50% — Berdengung)"});const B=new St,j=ct({color:13138762,roughness:.28,metalness:.9,weather:0});B.add(new jt(.55,.1,10,40),K.metal());for(let D=0;D<24;D++){const W=D/24*Math.PI*2;B.add(new jt(.13,.022,6,14),j,Math.cos(W)*.55,Math.sin(W)*.55,0,{rx:Math.PI/2,ry:W,rz:0})}const N=B.build();N.add(new Rt(new jt(.38,.018,8,40),Ot(13214463,3))),N.position.set(30,1.4,-24),i.add(N),S.push({id:"superconductor_coil",x:30,y:1.3,z:-24,radius:2.8,kind:"hold",holdSeconds:2.8,fastRole:"archivist",isObjectiveTarget:!0,mesh:N,getPrompt:D=>D.coilTaken?null:D.hasKeycard?"[Tahan E] Cabut Kumparan Superkonduktor (2/3)":"[Terkunci] Butuh Kartu Akses dari Sayap Teknik Barat"});const J=new St;J.box(3.6,3.5,.3,K.metal()),J.box(4.4,.35,.8,K.hazard(),0,1.85,0);for(const D of[-1,1])J.box(.35,3.8,.8,K.hazard(),D*2,0,0),J.rbox(1,.09,.09,.03,K.iron(),D*.8,-.1,.24),J.box(1.1,.8,.06,K.glass(),D*.85,.85,.16);J.box(.05,3.5,.34,K.iron());const nt=J.build(),st=dn("KELUAR","Bunderan UGM",1.9,.6,{bg:"#1f6a4a",fg:"#f4f6ea",accent:"#bfe6a8"},1.1);st.position.set(0,1.62,.46),nt.add(st),nt.position.set(0,1.9,-40.5),i.add(nt),S.push({id:"exit_stage_3",x:0,y:1.5,z:-39,radius:3.2,kind:"instant",isObjectiveTarget:!0,mesh:nt,getPrompt:D=>D.coilTaken?"[E] Naik Tangga Darurat ke Bunderan UGM (Stage 4) >>":"[Terkunci — Ambil Kumparan Superkonduktor Dulu]"});const Pt=tr(i,t,S,[{id:5,x:-6,y:0,z:18},{id:6,x:4.5,y:0,z:-4.5},{id:7,x:26,y:0,z:-26}],[{key:"bat_s3_1",x:6,y:0,z:22},{key:"bat_s3_2",x:28,y:0,z:18}],[0,0,26]),At=[Ue("stalker_1","stalker",[[-24,-18]])];return e>=3&&At.push(Ue("stalker_2","stalker",[[26,-10]])),e>=5&&At.push(Ue("stalker_3","stalker",[[0,-18]])),At.push(Ue("echo_mipa","echo",[[-14,4],[-14,24]])),{stageIndex:3,ambientBright:D=>D%14>12.2,spawnPoints:[[-2,0,32],[2,0,32],[-4,0,34],[4,0,34],[0,0,30]],interactables:S,initialMonsters:At,updateVisuals(D,W,Y){const yt=D%14>12.2?D%14<12.6?Math.sin(D*70)>0?1:.15:1:0;s.intensity=r+yt*.9,E.color.setHex(yt>.5?14479359:3356730);for(const O of R)O.intensity=yt*60;p.forEach((O,Ve)=>O.position.y=O.userData.y+Math.sin(D*.6+Ve*1.7)*.12);const ht=!!Y.doorA_open,Ft=!!Y.doorB_open,$t=!!Y.doorC_open,Gt=Math.min(1,W*3.5);g.position.y+=((ht?5.75:1.95)-g.position.y)*Gt,v.position.y+=((Ft?5.75:1.95)-v.position.y)*Gt,m.position.y+=(($t?5.75:1.95)-m.position.y)*Gt,t.setColliderEnabled("doorA",!ht),t.setColliderEnabled("doorB",!Ft),t.setColliderEnabled("doorC",!$t),U.visible=!Y.hasKeycard,U.rotation.y=D*2.5,N.visible=!Y.coilTaken,N.rotation.y=D*3;for(const O of Pt)O.visible=!Y[O.userData.hideFlag]},updateHostLogic(D,W,Y){t.setColliderEnabled("doorA",!Y.doorA_open),t.setColliderEnabled("doorB",!Y.doorB_open),t.setColliderEnabled("doorC",!Y.doorC_open);let tt="Gunakan Terminal Ruang CCTV (tengah) untuk membuka Sekat A menuju Sayap Teknik",yt="PENTING: Sorot & tatap Chrono-Stalker agar membeku menjadi batu!",ht="";return Y.doorA_open&&!Y.hasKeycard?tt="Ambil Kartu Akses Kepala Lab di ujung Sayap Teknik Barat":Y.hasKeycard&&!Y.coilTaken?tt="Buka Sekat B dari Ruang CCTV, lalu ambil Kumparan Superkonduktor di Lab Fisika Timur!":Y.coilTaken&&(tt="Buka Sekat C (Utara) dan mundur bersama menyorot Stalker menuju Tangga Keluar >>",ht="Semua sekat terbuka. Jangan lepas pandangan dari Stalker!"),{objective:tt,subObjective:yt,alertBanner:ht,stormTimer:0,portalCharge:0}},onInteract(D,W,Y,tt,yt,ht){if(D.startsWith("log_")){tt[`${D}_read`]=!0,ht.collectLog(Number(D.replace("log_","")));return}if(D==="wall_charger"){ht.giveBattery(W.id,50),ht.emitFx("weld",[-28,1.2,18]);return}if(D==="cctv_terminal"&&typeof Y=="string"){if(Y==="TOGGLE_A"||Y==="TOGGLE_B"||Y==="TOGGLE_C"){const Ft=Y==="TOGGLE_A"?"doorA_open":Y==="TOGGLE_B"?"doorB_open":"doorC_open";tt[Ft]=!tt[Ft];const $t=Y.replace("TOGGLE_","SEKAT ");ht.broadcastRadio(W.name,`${$t} ${tt[Ft]?"DIBUKA":"DIKUNCI"} dari Ruang CCTV!`)}}else D==="dean_keycard"&&!tt.hasKeycard?(tt.hasKeycard=!0,tt.carrier=W.id,ht.emitFx("puzzle_ok",[-30,1.2,-24]),ht.broadcastRadio(W.name,"Kartu Akses Kepala Lab didapat! Buka Sekat B ke Lab Kuantum Timur!")):D==="superconductor_coil"&&tt.hasKeycard&&!tt.coilTaken?(tt.coilTaken=!0,tt.carrier=W.id,tt.doorA_open=!0,tt.doorB_open=!0,tt.doorC_open=!0,ht.emitFx("puzzle_ok",[30,1.4,-24]),ht.broadcastRadio("SISTEM","Kumparan Superkonduktor dicabut! Pintu Darurat Sekat C Utara terbuka!",!0)):D==="exit_stage_3"&&tt.coilTaken&&ht.advanceToStage(4)}}}function ox(i,t,e){t.defaultSurface="concrete",Qs(t,26,86);const n=new St,s=ct({texture:"asphalt",tile:5}),r=ct({texture:"paving",tile:2.6}),a=K.stone(),o=ct({texture:"plaster",tile:2,color:15787728}),c=K.darkConcrete(),l=Je(404);for(const[P,U]of[[14,110],[-150,2]]){const G=U-P,B=(P+U)/2;n.box(30,3,G,s,0,-1.5,B);for(const j of[-1,1])n.box(60,3,G,r,j*45,-1.4,B),n.box(.3,.16,G,a,j*15,.06,B);for(let j=P+3;j<U-3;j+=5.5)if(!(l()>.88)){n.box(.2,.012,2.8,o,0,.005,j);for(const N of[-1,1])n.box(.14,.012,2.8,o,N*7.2,.005,j)}}for(let P=-12;P<=12;P+=1.4)n.box(.7,.012,3.2,o,P,.006,-47);for(let P=0;P<70;P++){const U=P%2===0,G=(l()-.5)*56,B=U?2.2+l()*.5:13.8-l()*.5;Math.abs(G)<3.6||(n.add(bn(new fn(.5+l()*.9,1),.14,P),c,G,-.75-l()*1.6,B),P%4===0&&n.limb([G,-.4,B],[G+l()-.5,-.1+l()*.4,B+(U?1.2:-1.2)],.02,.02,K.iron(),5))}i.add(n.build());const h=new Rt(new sn(120,12.6),ct({color:1709104,roughness:.06,metalness:.4,emissive:5909114,emissiveIntensity:.8,weather:0}));h.rotation.x=-Math.PI/2,h.position.set(0,-2.9,8),i.add(h);for(const P of[-14,0,14])De(i,11826943,26,15,P,-1.2,8);i.add(Ir(-26.2,15,86,1,5),Ir(-26.2,-100,1,1,9)),i.add(Ir(26.2,15,86,-1,14),Ir(26.2,-100,1,-1,23)),i.add(y_(-18.5,[80,60,40,18,-6,-26,-46]));const u=new St,f=[];for(let P=72;P>-84;P-=13)P>0&&P<16||f.push([-15.8,P,l()>.35],[15.8,P-6,l()>.35]);for(const[P,U,G]of f)us(u,P,U,G,l()>.85?.08:0);i.add(u.build()),f.filter(P=>P[2]).filter((P,U)=>U%2===0).slice(0,7).forEach(([P,U])=>De(i,16756839,22,16,P-Math.sign(P)*.6,3.9,U)),i.add(Ii([[-20.5,66],[20.5,48],[-20.5,28],[20.5,-8],[-20.5,-18],[20.5,-38],[-20.5,-70],[20.5,-72]].map(([P,U])=>({x:P,z:U,scale:.9})),{tint:12098224,foliage:.75,seed:12})),t.addBox(-15,8,22,12,8,-3,{blocksSight:!1}),t.addBox(15,8,22,12,8,-3,{blocksSight:!1}),t.addBox(0,8,8,12,8,-3,{id:"chasm_blocker",enabled:!0,blocksSight:!1});const d=new re,g=new St;g.box(7.2,.3,12.6,K.concrete());for(const P of[-1,1])g.box(.4,.9,12.6,K.stone(),P*3.5,.6,0),g.box(.6,.12,12.6,K.stone(),P*3.5,1.1,0);d.add(g.build());const v=Ot(9428208,2.4);for(const P of[-1,1]){const U=new Rt(new rn(.06,.06,12.6),v);U.position.set(P*3.24,.22,0),d.add(U)}d.position.set(0,-.14,8),i.add(d);const m=new St;for(let P=0;P<15;P++){if(P===10)continue;const U=(P+.5)/15*Math.PI;m.rbox(1.34,1.5,1.6,.06,K.stone(),Math.cos(U)*6.5,.2+Math.sin(U)*6.5,72,{rz:U+(P===9?.09:0)})}for(const P of[-1,1])m.box(2.4,.7,2.4,K.stone(),P*6.5,.35,72);m.rbox(1.3,1.4,1.5,.06,K.stone(),-3.9,.55,69.6,{rz:.4,ry:.7});for(const P of[-2.4,2.4])m.limb([P,4.5,72.1],[P,6,72.1],.02,.02,K.iron(),6);i.add(m.build());const p=dn("BUNDERAN UGM","Menuju poros Tugu Yogyakarta",5.6,1.15);p.position.set(0,4,72.1),i.add(p);const _=[[-7,52],[7,30],[-8,-14],[8,-34]],x=Ot(10215562,1.7,{transparent:!0,opacity:.85,side:Te});for(const[P,U]of _){const G=x_(P*3+U);G.position.set(P,0,U),i.add(G),t.addBox(P,U,3.6,8.2,3),t.addCover(P,U,8.8,12.2);const B=new Rt(new Js(4.95,5.12,96),x);B.scale.set(.84,1.16,1),B.rotation.x=-Math.PI/2,B.position.set(P,.05,U),i.add(B)}const b=Ad();b.group.position.set(0,0,-60),i.add(b.group),t.addBox(0,-60,4.2,4.2,9),t.addCover(0,-55,7,5),De(i,16756816,60,26,0,10.6,-57.5);for(const[P,U]of[[-4.5,-55.5],[4.5,-55.5]])De(i,16763274,26,14,P,.8,U);const C=[],T=ys(8378598);T.group.position.set(-6.5,0,16.5);const E=ys(8378598);E.group.position.set(6.5,0,16.5),i.add(T.group,E.group),C.push({id:"valve_w",x:-6.5,y:1,z:16.5,radius:2.7,kind:"hold",holdSeconds:2,fastRole:"engineer",isObjectiveTarget:!0,mesh:T.group,getPrompt:P=>P.valveW?null:"[Tahan E] Putar Katup Jangkar Waktu Barat (1/2)"},{id:"valve_e",x:6.5,y:1,z:16.5,radius:2.7,kind:"hold",holdSeconds:2,fastRole:"engineer",isObjectiveTarget:!0,mesh:E.group,getPrompt:P=>P.valveE?null:"[Tahan E] Putar Katup Jangkar Waktu Timur (2/2)"});const L=[["tugu_n","Poros Utara (Merapi)",0,-66.5],["tugu_s","Poros Selatan (Keraton)",0,-53.5],["tugu_e","Poros Timur",6.5,-60],["tugu_w","Poros Barat",-6.5,-60]],R=[];for(const[P,U,G,B]of L){const j=Od();j.group.scale.setScalar(.65),j.group.position.set(G,0,B),i.add(j.group),R.push({key:P,mat:j.coreMat}),C.push({id:P,x:G,y:1.2,z:B,radius:2.6,kind:"hold",holdSeconds:1.8,fastRole:"archivist",isObjectiveTarget:!0,mesh:j.group,getPrompt:N=>N[P]?null:`[Tahan E] Selaraskan Segel ${U}`})}const y=ki(16096779);y.group.position.set(0,0,-73),i.add(y.group),C.push({id:"take_crystal_and_rift",x:0,y:1.2,z:-73,radius:3.4,kind:"hold",holdSeconds:2.5,isObjectiveTarget:!0,mesh:y.group,getPrompt:P=>P.tugu_n&&P.tugu_s&&P.tugu_e&&P.tugu_w?"[Tahan E] Cabut Volcanic Crystal & Lompat ke Retakan GSP (Finale) >>":"[Terkunci — Selaraskan Ke-4 Segel Mata Angin Tugu Dulu]"});const S=tr(i,t,C,[{id:8,x:-3.5,y:0,z:68},{id:9,x:4,y:0,z:22},{id:10,x:3.8,y:0,z:-56}],[{key:"bat_s4_1",x:-6,y:0,z:46},{key:"bat_s4_2",x:7,y:0,z:-28}],[4.5,0,75]),I=[Ue("echo_tugu_1","echo",[[-4,40],[5,40]]),Ue("hound_1","hound",[[-10,-24]])];return e>=3&&I.push(Ue("hound_2","hound",[[10,-40]])),{stageIndex:4,ambientBright:()=>!1,spawnPoints:[[-2,0,78],[2,0,78],[-4,0,80],[4,0,80],[0,0,76]],interactables:C,initialMonsters:I,updateVisuals(P,U,G){const B=!!(G.valveW&&G.valveE);d.visible=B,t.setColliderEnabled("chasm_blocker",!B),b.floatingSpire.position.y=12.7+Math.sin(P*2.2)*.45,b.floatingSpire.rotation.y=P*.8,b.crystal.rotation.y=-P*2.5,b.crystal.rotation.x=P*1.4;for(const j of R)j.mat.color.setHex(G[j.key]?10215562:16096779);for(const j of S)j.visible=!G[j.userData.hideFlag]},updateHostLogic(P,U,G,B,j,N){const J=!!(G.valveW&&G.valveE);t.setColliderEnabled("chasm_blocker",!J);const nt=Number(G.stormClock??24);let st=nt-P;if(nt>5&&st<=5&&N.emitFx("storm_horn",[0,10,-60]),st<=0){st=26,N.emitFx("storm_hit",[0,4,0]);for(const Y of B)!Y.downed&&!t.isInCover(Y.x,Y.z)&&N.damagePlayer(Y.id,26,8,22);j.filter(Y=>Y.type==="hound").length<Math.min(3,e)&&j.push(Ue(`hound_${Date.now()}`,"hound",[[(Math.random()-.5)*20,-45]]))}G.stormClock=st;let Pt="";st<=5.5&&(Pt=`Badai waktu datang dalam ${st.toFixed(1)} dtk. Masuk ke lingkaran hijau di dekat bus!`);let At="Maju dari Bunderan UGM & putar 2 Katup Jangkar Waktu di bibir jembatan putus",D="Berlindung di lingkaran hijau dekat bangkai Bus TransJogja setiap kali sirene badai berbunyi!";if(J){const W=(G.tugu_n?1:0)+(G.tugu_s?1:0)+(G.tugu_e?1:0)+(G.tugu_w?1:0);W<4?(At=`Seberangi Jembatan Waktu 2041 & selaraskan 4 Segel Mata Angin Tugu Jogja (${W}/4)`,D="Sorotkan senter fokus bersama-sama untuk membakar Void Hound yang mengejar!"):At="Segel Tugu terbuka! Ambil Volcanic Crystal di konsol utara Tugu & kembali ke GSP >>"}return{objective:At,subObjective:D,alertBanner:Pt,stormTimer:st,portalCharge:0}},onInteract(P,U,G,B,j,N){if(P.startsWith("log_")){B[`${P}_read`]=!0,N.collectLog(Number(P.replace("log_","")));return}if((P==="valve_w"||P==="valve_e")&&!B[P]){const J=P==="valve_w"?"valveW":"valveE";B[J]=!0,N.emitFx("puzzle_ok",[U.x,1,U.z]),B.valveW&&B.valveE?N.broadcastRadio("SISTEM","Jembatan tahun 2041 termaterialisasi! Cepat seberangi ke arah Tugu Jogja!",!0):N.broadcastRadio(U.name,"Satu katup waktu terbuka! Putar katup di sisi satunya!")}else if(P.startsWith("tugu_")&&!B[P]){B[P]=!0,N.emitFx("puzzle_ok",[U.x,1.5,U.z]);const J=(B.tugu_n?1:0)+(B.tugu_s?1:0)+(B.tugu_e?1:0)+(B.tugu_w?1:0);N.broadcastRadio(U.name,`Segel Poros Tugu aktif (${J}/4)!`)}else P==="take_crystal_and_rift"&&B.tugu_n&&B.tugu_s&&B.tugu_e&&B.tugu_w&&N.advanceToStage(5)}}}function cx(i,t,e){t.defaultSurface="concrete",Qs(t,48,52),wi(i,ct({texture:"ashGround",tile:5,color:13154480}),420,420);const n=ct({texture:"paving",tile:3.2,color:14208198});wi(i,n,42,34,0,.02,6),i.add(Pd(48,52),Rd(48,52,8)),i.add(Ii(nl(48,52,40,33),{foliage:0,seed:5,shadows:!1})),i.add(Ta(900,47,51,(_,x)=>!(Math.abs(_)<22&&x>-22&&x<24),12098176));const s=Cd(8.6,91,(_,x)=>Math.abs(_)>3&&!(x>3&&Math.abs(_)<6),16734750);s.position.set(0,.03,4),i.add(s);const r=new St;for(const[_,x,b]of[[-20,-10,1],[20,-10,0],[-20,22,0],[20,22,1]])us(r,_,x,b===1,b?0:.07);i.add(r.build()),De(i,16756839,18,15,-19.4,4,-10),De(i,16756839,18,15,19.4,4,22);const a=De(i,7327974,24,22,0,4,4),o=Qc();o.position.set(0,0,-32),i.add(o),t.addBox(0,-34.5,32,13,10),t.addFloor({minX:-7,maxX:7,minZ:-21.5,maxZ:-17.5,yStart:2,yEnd:0,rampAxis:"z",surface:"concrete"}),t.addFloor({minX:-19,maxX:19,minZ:-28,maxZ:-21.5,yStart:2,yEnd:2,surface:"concrete"}),t.addBox(0,-32,38,21,2);const c=wd();c.group.position.set(0,0,4),i.add(c.group),t.addBox(0,4,3.6,3.6,4);const l=new xe({uniforms:{uOpacity:{value:0},uTime:Ie.uTime,uColor:{value:new Tt(9430260)}},vertexShader:`varying vec2 vUv; varying float vF;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vF = abs(dot(normalize(normalMatrix * normal), normalize(-mv.xyz)));
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`varying vec2 vUv; varying float vF; uniform float uOpacity, uTime; uniform vec3 uColor;
      void main() {
        float s = 0.75 + 0.25 * sin(vUv.y * 60.0 - uTime * 9.0 + sin(vUv.x * 25.0));
        float a = vF * vF * s * uOpacity * smoothstep(1.0, 0.55, vUv.y) * smoothstep(0.0, 0.05, vUv.y);
        gl_FragColor = vec4(uColor * 2.4 * a, a);
      }`,transparent:!0,depthWrite:!1,side:Te,blending:oi}),h=new Rt(new nn(3.2,1.7,90,32,1,!0),l);h.position.set(0,48,4),i.add(h);const u=[],f=ki(16436245);f.group.position.set(0,0,8.8),i.add(f.group),u.push({id:"install_all_3",x:0,y:1.1,z:8.8,radius:3,kind:"hold",holdSeconds:2.8,fastRole:"engineer",isObjectiveTarget:!0,mesh:f.group,getPrompt:_=>_.siegeStarted?null:"[Tahan E] Pasang Ke-3 Komponen & Mulai Pengisian Portal 2345!"},{id:"final_decision_console",x:0,y:1.1,z:8.8,radius:3.2,kind:"modal",modalType:"ending",isObjectiveTarget:!0,mesh:f.group,getPrompt:_=>Number(_.portalCharge||0)>=100?"[E] Tentukan keputusan akhir di terminal portal":null});const d=[["pylon_a","Pilon Alpha (Barat)",-17,4],["pylon_b","Pilon Beta (Timur)",17,4],["pylon_c","Pilon Gamma (Selatan)",0,24]],g=[];for(const[_,x,b,C]of d){const T=Od();T.group.position.set(b,0,C),i.add(T.group),t.addBox(b,C,1.3,1.3,3);const E=`${_}_fault`;g.push({faultKey:E,mat:T.coreMat}),u.push({id:_,x:b,y:1.4,z:C,radius:2.9,kind:"hold",holdSeconds:2.4,fastRole:"engineer",isObjectiveTarget:!0,mesh:T.group,getPrompt:L=>L[E]?`[Tahan E] Perbaiki Korsleting ${x}!`:null})}const v=ys(10215562);v.group.position.set(0,0,-17),i.add(v.group),u.push({id:"siege_charger",x:0,y:1.1,z:-17,radius:2.8,kind:"hold",holdSeconds:2.5,mesh:v.group,getPrompt:()=>"[Tahan E] Stasiun Pengisi Daya Darurat GSP (+60% Baterai)"});const m=tr(i,t,u,[],[{key:"bat_s5_1",x:-12,y:0,z:16},{key:"bat_s5_2",x:12,y:0,z:16}],[-4.5,0,11]),p=[Ue("stalker_fin","stalker",[[-28,-14]]),Ue("siren_fin","siren",[[28,-12],[26,24],[-26,24]])];return{stageIndex:5,ambientBright:(_,x)=>Number(x.portalCharge||0)>=100,spawnPoints:[[-2,0,14],[2,0,14],[-4,0,15],[4,0,15],[0,0,16]],interactables:u,initialMonsters:p,updateVisuals(_,x,b,C){const T=b.siegeStarted?3:0;c.update(_,T,C),l.uniforms.uOpacity.value=b.siegeStarted?.3+C/100*.7:0,a.intensity=24+C*.8;for(const E of g)E.mat.color.setHex(b[E.faultKey]?16732216:b.siegeStarted?10215562:6583435);for(const E of m)E.visible=!b[E.userData.hideFlag]},updateHostLogic(_,x,b,C,T,E){let L=Number(b.portalCharge||0),R="";if(b.siegeStarted&&L<100){const I=(b.pylon_a_fault?1:0)+(b.pylon_b_fault?1:0)+(b.pylon_c_fault?1:0),P=3-I;if(L=Math.min(100,L+P*.52*_),b.portalCharge=L,b.faultClock=Number(b.faultClock??14)-_,Number(b.faultClock)<=0&&L<96){b.faultClock=17;const U=["pylon_a_fault","pylon_b_fault","pylon_c_fault"].filter(G=>!b[G]);if(U.length>0){const G=U[Math.floor(Math.random()*U.length)];b[G]=!0,E.broadcastRadio("SISTEM","PERINGATAN: Salah satu Pilon Penstabil mengalami korsleting takion!",!0)}T.filter(G=>G.type==="hound").length<2&&T.push(Ue(`hound_fin_${Date.now()}`,"hound",[[0,38]]))}I>0&&(R=`${I} pilon korslet. Perbaiki yang menyala merah supaya pengisian tidak melambat!`)}else L>=100&&(R="Daya portal 100%. Buka konsol tengah dan tentukan nasib kalian!");const y=b.siegeStarted?L<100?`Pertahankan 3 Pilon Penstabil sampai Daya Portal 100% (${Math.floor(L)}%)`:"PORTAL SIAP (100%)! Buka Konsol Portal Tengah untuk Keputusan Akhir!":"Pasang ke-3 Komponen Inti ke Konsol Portal di tengah Lapangan GSP",S=b.siegeStarted?"Jaga satu orang menyorot Chrono-Stalker sementara rekan lain memperbaiki Pilon merah!":"Siapkan baterai penuh di Stasiun Charger utara sebelum memulai pengepungan!";return{objective:y,subObjective:S,alertBanner:R,stormTimer:0,portalCharge:L}},onInteract(_,x,b,C,T,E){if(_==="siege_charger"){E.giveBattery(x.id,60),E.emitFx("weld",[0,1.2,-17]);return}_==="install_all_3"&&!C.siegeStarted?(C.siegeStarted=!0,C.portalCharge=2,C.faultClock=12,E.emitFx("puzzle_ok",[0,2,4]),E.broadcastRadio("SISTEM","Ke-3 komponen aktif! Gemuruh portal memancing seluruh anomali kampus—BERTAHAN!",!0)):(_==="pylon_a"||_==="pylon_b"||_==="pylon_c")&&C[`${_}_fault`]?(C[`${_}_fault`]=!1,E.emitFx("weld",[x.x,1.5,x.z]),E.broadcastRadio(x.name,`${_.toUpperCase()} berhasil diperbaiki!`)):_==="final_decision_console"&&Number(C.portalCharge||0)>=100&&(b==="ENDING_A"?E.triggerEnding("A"):b==="ENDING_B"?E.triggerEnding("B"):b==="23450"&&E.triggerEnding("C"))}}}class lx{keys=new Set;justPressed=new Set;yaw=0;pitch=0;uiBlocking=!1;sensitivity=1;wheelSteps=0;onLockLost=null;canvas;releasing=!1;retryTimer=0;constructor(t){this.canvas=t,window.addEventListener("keydown",e=>{if(e.code==="Escape"){e.repeat||this.justPressed.add("Escape");return}this.uiBlocking||(this.keys.has(e.code)||this.justPressed.add(e.code),this.keys.add(e.code),(e.code==="Tab"||e.code==="Space")&&e.preventDefault())}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)}),window.addEventListener("blur",()=>this.keys.clear()),window.addEventListener("mousemove",e=>{if(this.uiBlocking||!this.locked)return;const n=.0022*this.sensitivity;this.yaw-=e.movementX*n,this.pitch=Math.max(-1.38,Math.min(1.38,this.pitch-e.movementY*n))}),window.addEventListener("mousedown",e=>{this.uiBlocking||(this.locked?e.button===0?this.justPressed.add("Mouse0"):e.button===1&&(e.preventDefault(),this.justPressed.add("KeyV")):this.requestPointerLock())}),window.addEventListener("wheel",e=>{!this.uiBlocking&&this.locked&&(this.wheelSteps+=Math.sign(e.deltaY))},{passive:!0}),document.addEventListener("pointerlockchange",()=>{if(this.locked)return;this.keys.clear();const e=this.releasing;this.releasing=!1,e||this.onLockLost?.()})}get locked(){return document.pointerLockElement===this.canvas}requestPointerLock(t=7){if(window.clearTimeout(this.retryTimer),this.uiBlocking||this.locked)return;const e=()=>{t>0&&(this.retryTimer=window.setTimeout(()=>this.requestPointerLock(t-1),260))};try{this.canvas.requestPointerLock?.()?.catch?.(e)}catch{e()}}releasePointerLock(){window.clearTimeout(this.retryTimer),this.locked&&(this.releasing=!0,document.exitPointerLock?.()),this.keys.clear()}isDown(t){return!this.uiBlocking&&this.keys.has(t)}consumePress(t){return this.justPressed.delete(t)}consumeWheel(){const t=this.wheelSteps;return this.wheelSteps=0,t}clearJustPressed(){this.justPressed.clear(),this.wheelSteps=0}}class hx{colliders=[];floors=[];covers=[];defaultSurface="dirt";boundsHalfX=58;boundsHalfZ=78;clear(){this.colliders=[],this.floors=[],this.covers=[]}addBox(t,e,n,s,r=5,a=0,o={}){const c={id:o.id,minX:t-n/2,maxX:t+n/2,minZ:e-s/2,maxZ:e+s/2,minY:a,maxY:a+r,enabled:o.enabled??!0,blocksSight:o.blocksSight??!0};return this.colliders.push(c),c}addFloor(t){const e={...t,enabled:t.enabled??!0};return this.floors.push(e),e}addCover(t,e,n,s){this.covers.push({minX:t-n/2,maxX:t+n/2,minZ:e-s/2,maxZ:e+s/2})}setColliderEnabled(t,e){for(const n of this.colliders)n.id===t&&(n.enabled=e)}setFloorEnabled(t,e){for(const n of this.floors)n.id===t&&(n.enabled=e)}getGroundInfo(t,e,n=1/0){let s=0,r=this.defaultSurface;for(const a of this.floors)if(a.enabled&&t>=a.minX&&t<=a.maxX&&e>=a.minZ&&e<=a.maxZ){let o=a.yStart;if(a.rampAxis==="z"){const c=(e-a.minZ)/Math.max(.01,a.maxZ-a.minZ);o=a.yStart+(a.yEnd-a.yStart)*c}else if(a.rampAxis==="x"){const c=(t-a.minX)/Math.max(.01,a.maxX-a.minX);o=a.yStart+(a.yEnd-a.yStart)*c}o>=s&&o<=n+.6&&(s=o,r=a.surface)}if(n!==1/0)for(const o of this.colliders)!o.enabled||o.maxY<=s||o.maxY>n+.36||t+.2>o.minX&&t-.2<o.maxX&&e+.2>o.minZ&&e-.2<o.maxZ&&(s=o.maxY,r="concrete");return{y:s,surface:r}}resolveMove(t,e,n,s,r,a=.38){let o=Math.max(-this.boundsHalfX,Math.min(this.boundsHalfX,n)),c=e;for(const l of this.colliders)l.enabled&&(r+1.5<=l.minY||r+.35>=l.maxY||c+a>l.minZ&&c-a<l.maxZ&&o+a>l.minX&&o-a<l.maxX&&(t<=l.minX?o=l.minX-a-.001:t>=l.maxX?o=l.maxX+a+.001:o=t));c=Math.max(-this.boundsHalfZ,Math.min(this.boundsHalfZ,s));for(const l of this.colliders)l.enabled&&(r+1.5<=l.minY||r+.35>=l.maxY||o+a>l.minX&&o-a<l.maxX&&c+a>l.minZ&&c-a<l.maxZ&&(e<=l.minZ?c=l.minZ-a-.001:e>=l.maxZ?c=l.maxZ+a+.001:c=e));return{x:o,z:c}}hasLineOfSight(t,e,n,s,r,a){const o=s-t,c=r-e,l=a-n;for(const h of this.colliders){if(!h.enabled||!h.blocksSight)continue;let u=0,f=1;const d=[[t,o,h.minX,h.maxX],[e,c,h.minY,h.maxY],[n,l,h.minZ,h.maxZ]];let g=!0;for(const[v,m,p,_]of d)if(Math.abs(m)<1e-6){if(v<p||v>_){g=!1;break}}else{let x=(p-v)/m,b=(_-v)/m;if(x>b){const C=x;x=b,b=C}if(u=Math.max(u,x),f=Math.min(f,b),u>f){g=!1;break}}if(g&&u<.98&&f>.02)return!1}return!0}isInCover(t,e){for(const n of this.covers)if(t>=n.minX&&t<=n.maxX&&e>=n.minZ&&e<=n.maxZ)return!0;return!1}}const Eo=(i,t,e,n)=>typeof i=="number"&&Number.isFinite(i)?Math.min(e,Math.max(t,i)):n,jh="zp_ugm_2345_save_v1",Ur=["DR. ARIS","IR. MAYA","DR. SARI","RAKA","BIMA"];class $e{static load(){try{const t=localStorage.getItem(jh);if(t){const e=JSON.parse(t);return{playerName:typeof e.playerName=="string"&&e.playerName.trim().length>0?e.playerName.trim().slice(0,14).toUpperCase():Ur[Math.floor(Math.random()*Ur.length)],highestStageUnlocked:Math.max(1,Math.min(5,Number(e.highestStageUnlocked)||1)),collectedLogs:Array.isArray(e.collectedLogs)?Array.from(new Set(e.collectedLogs.filter(n=>typeof n=="number"&&n>=1&&n<=10))):[],graphics:e.graphics==="high"||e.graphics==="light"?e.graphics:"auto",sensitivity:Eo(e.sensitivity,.2,3,1),volume:Eo(e.volume,0,1,.8),fov:Eo(e.fov,55,95,70)}}}catch{}return{playerName:Ur[Math.floor(Math.random()*Ur.length)],highestStageUnlocked:1,collectedLogs:[],graphics:"auto",sensitivity:1,volume:.8,fov:70}}static save(t){try{localStorage.setItem(jh,JSON.stringify(t))}catch{}}static setPlayerName(t){const e=this.load();return e.playerName=(t.trim()||"ILMUWAN").slice(0,14).toUpperCase(),this.save(e),e}static setSettings(t){const e={...this.load(),...t};return this.save(e),e}static unlockStage(t){const e=this.load();return t>e.highestStageUnlocked&&(e.highestStageUnlocked=Math.min(5,t),this.save(e)),e}static addCollectedLog(t){const e=this.load();return e.collectedLogs.includes(t)||(e.collectedLogs.push(t),e.collectedLogs.sort((n,s)=>n-s),this.save(e)),e}}const qh=21,Kh=new Ms(1,0),ux=Ot(16762977,2.4,{depthTest:!1,transparent:!0,opacity:.85}),dx=Ot(16732216,2.8,{depthTest:!1,transparent:!0,opacity:.85}),fx=15.5,px=5.5,mx=4;class gx{view;input;audio;peer;physics;ui;save;scene=new js;atmosphere=null;fxGroup=new re;localSpot;localSpotTarget;visorGlow;propLights=Array.from({length:3},()=>new ca(16777215,0,15,1.4));phase="menu_bg";lobbyPlayers=[];selectedStage=1;pendingStageAfterPrologue=1;activeStage=null;remoteAvatars=new Map;monsterAvatars=new Map;propMeshes=new Map;pingMarkers=[];hostTick=0;hostPlayers=new Map;hostMonsters=[];hostFlags={};hostDecoys=[];hostDeploys=[];hostProjectiles=[];hostDrops=[];stageStartInv=new Map;uid=0;hostSnapshotAccum=0;wipeTriggered=!1;latestSnapshot={tick:0,stageIndex:1,players:[],monsters:[],flags:{},objectiveText:"",subObjectiveText:"",alertBanner:"",stormTimer:0,portalCharge:0,decoys:[],deploys:[],projectiles:[],drops:[]};localPos=new A(0,0,30);localFlashlight=!0;localStamina=100;localMaxStamina=100;skillCooldown=[0,0];velY=0;grounded=!0;coyote=0;jumpBuffer=0;moveSpeed=0;viewModel=null;selectedSlot=0;lastSlot=0;pendingUse=null;useLock=0;history=[];invCount=0;paused=!1;stepAccum=0;holdProgress=0;holdTargetId=null;damageFlash=0;scanPulse=0;scannerHighlightTimer=0;scanBeaconGroup=new re;transientSpheres=[];lastFrameTime=performance.now();constructor(t,e,n,s){this.save=$e.load(),this.view=new z_(t),this.input=new lx(t),this.audio=new Pv,this.applySettings(),this.input.onLockLost=()=>{this.phase==="playing"&&!this.ui.isModalOrChatOpen()&&this.openPause()},window.addEventListener("beforeunload",r=>{this.phase==="playing"&&r.preventDefault()}),this.peer=new kh,this.physics=new hx,this.localSpot=new Uu(16771528,qh,34,Math.PI/5.6,.7,.8),this.localSpot.castShadow=!0,this.localSpot.shadow.mapSize.set(1024,1024),this.localSpot.shadow.camera.near=.3,this.localSpot.shadow.bias=-6e-4,this.localSpot.shadow.normalBias=.03,this.localSpotTarget=new ge,this.visorGlow=new ca(16767408,.5,3.2),this.ui=new tx(e,n,s,{onNameChange:r=>{this.save=$e.setPlayerName(r)},onSettings:r=>{this.save=$e.setSettings(r),this.applySettings()},onResume:()=>this.closePause(),onHostCreate:()=>this.handleCreateHost(),onClientJoin:r=>this.handleJoinClient(r),onStartSolo:()=>this.handleStartSolo(),onSelectRole:(r,a)=>this.handleSelectRole(r,a),onHostChangeStage:r=>this.handleHostChangeStage(r),onHostLaunch:()=>this.handleHostLaunch(),onLeaveLobby:()=>this.returnToMainMenu(),onPrologueContinue:()=>this.enterPlayingStage(this.pendingStageAfterPrologue),onModalSubmit:(r,a)=>{this.audio.playPingBeep(!1),this.peer.sendToHost({type:"INTERACT_ACTION",targetId:r,actionKind:"modal_submit",value:a})},onCloseModal:()=>{this.input.uiBlocking=!1,this.phase==="playing"&&this.input.requestPointerLock()},onSendChat:r=>{this.peer.sendToHost({type:"RADIO_CHAT",senderName:this.save.playerName,text:r}),this.input.uiBlocking=!1,this.phase==="playing"&&this.input.requestPointerLock()},onRetryStage:()=>{this.isHostAuthority()&&this.hostStartStage(this.selectedStage,!1,"retry")},onReturnMainMenu:()=>this.returnToMainMenu()}),this.bindNetworkHandlers(),this.enterMenuScene(),this.input.uiBlocking=!0,this.ui.setArt(X_(this.view.renderer)),this.ui.showMainMenu(this.save),window.addEventListener("click",()=>this.audio.init(),{once:!0}),requestAnimationFrame(r=>this.loop(r))}applySettings(){this.input.sensitivity=this.save.sensitivity,this.audio.setVolume(this.save.volume),this.view.setQuality(this.save.graphics),this.view.setFov(this.save.fov)}openPause(){this.paused||this.phase!=="playing"||(this.paused=!0,this.input.releasePointerLock(),this.input.uiBlocking=!0,this.input.clearJustPressed(),this.pendingUse=null,this.holdProgress=0,this.ui.showPause(this.save,{solo:this.peer.mode==="solo",canRestart:this.isHostAuthority(),stage:this.selectedStage}))}closePause(){this.paused&&(this.paused=!1,this.ui.hidePause(),this.input.uiBlocking=!1,this.input.clearJustPressed(),this.phase==="playing"&&this.input.requestPointerLock())}isHostAuthority(){return this.peer.mode==="host"||this.peer.mode==="solo"}enterMenuScene(){this.clearScene(),this.phase="menu_bg",this.activeStage=null,this.localSpot.intensity=0,this.visorGlow.intensity=0,this.atmosphere=G_(this.scene,this.view.renderer),this.view.setAtmosphere(this.atmosphere)}clearScene(){this.scene.remove(this.localSpot,this.localSpotTarget,this.visorGlow,...this.propLights);for(const t of this.propLights)t.intensity=0;this.scene.traverse(t=>{const e=t;(e.isMesh||t.isPoints)&&e.geometry.dispose(),t.isInstancedMesh&&t.dispose(),t.isLight&&t.dispose()}),this.scene=new js,this.fxGroup=new re,this.scanBeaconGroup=new re,this.scene.add(this.fxGroup,this.scanBeaconGroup),this.scene.add(this.localSpot,this.localSpotTarget,this.visorGlow,...this.propLights),this.localSpot.target=this.localSpotTarget,this.remoteAvatars.clear(),this.monsterAvatars.clear(),this.propMeshes.clear(),this.viewModel=null,this.transientSpheres=[]}async handleCreateHost(){this.audio.init();try{const t=await this.peer.startHost();this.selectedStage=1,this.lobbyPlayers=[{id:this.peer.localId,name:this.save.playerName,role:"physicist",ready:!0,isHost:!0}],this.syncLobbyUIAndBroadcast()}catch(t){this.ui.showMainMenu(this.save,t.message)}}async handleJoinClient(t){this.audio.init();try{await this.peer.joinRoom(t,this.save.playerName,"engineer")}catch(e){this.ui.showMainMenu(this.save,e.message)}}handleStartSolo(){this.audio.init(),this.peer.startSolo(),this.selectedStage=1,this.lobbyPlayers=[{id:this.peer.localId,name:this.save.playerName,role:"physicist",ready:!0,isHost:!0}],this.syncLobbyUIAndBroadcast()}handleSelectRole(t,e){if(this.audio.playPingBeep(!1),this.isHostAuthority()){const n=this.lobbyPlayers.find(r=>r.id===this.peer.localId),s=this.lobbyPlayers.some(r=>r.id!==this.peer.localId&&r.role===t);n&&!s&&(n.role=t,n.ready=!0,this.syncLobbyUIAndBroadcast())}else this.peer.sendToHost({type:"UPDATE_LOBBY_CHOICE",role:t,ready:e})}handleHostChangeStage(t){this.isHostAuthority()&&(this.selectedStage=Math.max(1,Math.min(this.save.highestStageUnlocked,t)),this.syncLobbyUIAndBroadcast())}handleHostLaunch(){this.isHostAuthority()&&this.hostStartStage(this.selectedStage,this.selectedStage===1)}syncLobbyUIAndBroadcast(){this.ui.showLobby(this.peer.roomCode,this.peer.localId,this.isHostAuthority(),this.selectedStage,this.save.highestStageUnlocked,this.lobbyPlayers),this.peer.mode==="host"&&this.peer.broadcastFromHost({type:"LOBBY_STATE",roomCode:this.peer.roomCode,stageIndex:this.selectedStage,highestStage:this.save.highestStageUnlocked,players:this.lobbyPlayers,collectedLogs:this.save.collectedLogs})}returnToMainMenu(t=""){this.paused=!1,this.peer.shutdown(),this.input.releasePointerLock(),this.input.uiBlocking=!0,this.enterMenuScene(),this.save=$e.load(),this.ui.showMainMenu(this.save,t)}bindNetworkHandlers(){this.peer.onClientDisconnect=t=>{this.lobbyPlayers=this.lobbyPlayers.filter(e=>e.id!==t),this.hostPlayers.delete(t),this.phase==="menu_bg"?this.syncLobbyUIAndBroadcast():this.hostBroadcastRadio("SISTEM","Sinyal seorang rekan ilmuwan terputus.",!0)},this.peer.onHostDisconnected=t=>{this.returnToMainMenu(t)},this.peer.onMessage=(t,e)=>{switch(e.type){case"JOIN_REQ":{if(!this.isHostAuthority())return;const n=kh.pickFreeRole(this.lobbyPlayers,e.preferredRole),s=(e.name.trim()||"KRU").slice(0,14).toUpperCase();if(this.lobbyPlayers.push({id:t,name:s,role:n,ready:!1,isHost:!1}),this.phase==="playing"&&this.activeStage){const r=this.activeStage.spawnPoints[this.hostPlayers.size%this.activeStage.spawnPoints.length];this.hostPlayers.set(t,this.makePlayer(t,s,n,r,this.starterInventory(n))),this.peer.sendToClient(t,{type:"STAGE_TRANSITION",stageIndex:this.selectedStage,collectedLogs:this.save.collectedLogs})}else this.syncLobbyUIAndBroadcast();break}case"LOBBY_STATE":{this.lobbyPlayers=e.players,this.selectedStage=e.stageIndex;for(const n of e.collectedLogs)$e.addCollectedLog(n);this.save=$e.load(),this.ui.showLobby(e.roomCode,this.peer.localId,!1,e.stageIndex,e.highestStage,e.players);break}case"UPDATE_LOBBY_CHOICE":{if(!this.isHostAuthority())return;const n=this.lobbyPlayers.find(r=>r.id===t),s=this.lobbyPlayers.some(r=>r.id!==t&&r.role===e.role);n&&(s||(n.role=e.role),n.ready=e.ready,this.syncLobbyUIAndBroadcast());break}case"LAUNCH_EXPEDITION":{for(const n of e.collectedLogs)$e.addCollectedLog(n);this.save=$e.load(),this.selectedStage=e.stageIndex,this.pendingStageAfterPrologue=e.stageIndex,this.phase="prologue",this.input.releasePointerLock(),this.input.uiBlocking=!0,this.ui.showPrologue();break}case"STAGE_TRANSITION":{for(const n of e.collectedLogs)$e.addCollectedLog(n);$e.unlockStage(e.stageIndex),this.save=$e.load(),this.selectedStage=e.stageIndex,this.enterPlayingStage(e.stageIndex);break}case"CLIENT_INPUT":{if(!this.isHostAuthority())return;const n=this.hostPlayers.get(t);n&&(n.x=e.x,n.y=e.y,n.z=e.z,n.yaw=e.yaw,n.pitch=e.pitch,n.flashlightOn=n.battery>0?e.flashlightOn:!1,n.crouching=e.crouching,n.sprinting=e.sprinting,n.noiseRadius=n.cloak>0?0:e.noiseRadius,n.held=e.held);break}case"WORLD_SNAPSHOT":{this.latestSnapshot=e.snapshot;break}case"INTERACT_ACTION":{if(!this.isHostAuthority()||!this.activeStage)return;const n=this.hostPlayers.get(t);if(!n||n.downed)return;const s=this.activeStage.interactables.find(r=>r.id===e.targetId);if(s?.pickup){this.hostTakePickup(n,s);return}if(e.targetId==="supply_crate"){this.hostOpenCrate(s);return}this.activeStage.onInteract(e.targetId,n,e.value,this.hostFlags,this.hostMonsters,this.makeHostHelpers());break}case"REVIVE_TICK":{if(!this.isHostAuthority())return;const n=this.hostPlayers.get(e.targetPlayerId);n&&n.downed&&(n.reviveProgress+=e.dt*(e.fastRevive?.9:.36),n.reviveProgress>=1&&(n.downed=!1,n.hp=48,n.downedTimer=45,n.reviveProgress=0,this.hostBroadcastRadio("SISTEM",`${n.name} berhasil dibangunkan kembali!`,!0)));break}case"SKILL_TRIGGER":{if(!this.isHostAuthority())return;const n=this.hostPlayers.get(t);n&&!n.downed&&this.hostExecuteSkill(n,e.slot,e.origin,e.yaw,e.value);break}case"USE_ITEM":{if(!this.isHostAuthority())return;const n=this.hostPlayers.get(t);n&&!n.downed&&this.hostUseItem(n,e.slot,e.origin,e.dir);break}case"DROP_ITEM":{if(!this.isHostAuthority())return;const n=this.hostPlayers.get(t),s=n?.inv[e.slot];if(n&&s){n.inv[e.slot]=null;const r=this.physics.resolveMove(n.x,n.z,n.x+e.dir[0]*1.3,n.z+e.dir[2]*1.3,n.y,.3);this.hostSpawnDrop(s.id,s.n,r.x,r.z,n.y)}break}case"TAKE_DROP":{if(!this.isHostAuthority())return;const n=this.hostPlayers.get(t),s=this.hostDrops.findIndex(r=>r.id===e.dropId);if(n&&!n.downed&&s>=0){const r=this.hostDrops[s],a=So(n.inv,r.item,r.n);a>0?r.n=a:this.hostDrops.splice(s,1)}break}case"PING_WORLD":{this.addPingMarker(e.senderName,e.x,e.y,e.z,e.label),this.peer.mode==="host"&&t!==this.peer.localId&&this.peer.broadcastFromHost(e);break}case"RADIO_CHAT":{this.ui.pushRadioMessage(e.senderName,e.text,e.isMimic,e.isSystem),e.isMimic?this.audio.playSirenShriek():this.audio.playPingBeep(!1),this.peer.mode==="host"&&t!==this.peer.localId&&this.peer.broadcastFromHost(e);break}case"FX_EVENT":{this.playLocalFxEvent(e.fx,e.pos);break}case"STAGE_WIPE":{this.phase="wipe",this.input.releasePointerLock(),this.input.uiBlocking=!0,this.ui.showStageWipe(this.isHostAuthority(),this.selectedStage);break}case"TRIGGER_ENDING":{this.phase="ending",this.input.releasePointerLock(),this.input.uiBlocking=!0,this.audio.playPuzzleSuccess(),this.ui.showEnding(e.endingId,this.save.collectedLogs.length);break}}}}starterInventory(t){const e=V_();for(const n of qe[t].startItems)So(e,n,Pe[n].give);return e}makePlayer(t,e,n,s,r){const a=qe[n];return{id:t,name:e,role:n,x:s[0],y:s[1],z:s[2],yaw:0,pitch:0,flashlightOn:!0,crouching:!1,sprinting:!1,noiseRadius:0,hp:100,battery:a.maxBattery,maxBattery:a.maxBattery,stability:100,downed:!1,downedTimer:45,reviveProgress:0,inv:r,held:null,cloak:0,shield:0,haste:0}}hostStartStage(t,e,n="fresh"){this.selectedStage=t,$e.unlockStage(t),this.save=$e.load(),this.hostFlags={},this.hostDecoys=[],this.hostDeploys=[],this.hostProjectiles=[],this.hostDrops=[],this.wipeTriggered=!1;const s=new Map(Array.from(this.hostPlayers.values(),r=>[r.id,r.inv]));this.hostPlayers.clear(),this.lobbyPlayers.forEach(r=>{const a=(n==="advance"?s.get(r.id):n==="retry"?this.stageStartInv.get(r.id):void 0)??this.starterInventory(r.role);this.stageStartInv.set(r.id,bo(a)),this.hostPlayers.set(r.id,this.makePlayer(r.id,r.name,r.role,[0,0,0],bo(a)))}),e?(this.pendingStageAfterPrologue=t,this.phase="prologue",this.input.releasePointerLock(),this.input.uiBlocking=!0,this.ui.showPrologue(),this.peer.broadcastFromHost({type:"LAUNCH_EXPEDITION",stageIndex:t,collectedLogs:this.save.collectedLogs})):(this.enterPlayingStage(t),this.peer.broadcastFromHost({type:"STAGE_TRANSITION",stageIndex:t,collectedLogs:this.save.collectedLogs}))}enterPlayingStage(t){this.clearScene(),this.atmosphere=new Td(this.scene,Ec[t]??"senja",this.view.renderer),this.view.setAtmosphere(this.atmosphere),this.visorGlow.intensity=.5;const e=Math.max(1,this.lobbyPlayers.length);this.activeStage=ix(t,this.scene,this.physics,e,this.atmosphere);const n=Math.max(0,this.lobbyPlayers.findIndex(o=>o.id===this.peer.localId)),s=this.activeStage.spawnPoints[n%this.activeStage.spawnPoints.length];this.localPos.set(s[0],s[1],s[2]),this.input.yaw=0,this.input.pitch=0,this.localFlashlight=!0;const r=this.lobbyPlayers[n]?.role??"physicist";if(this.localMaxStamina=qe[r].maxStamina,this.localStamina=this.localMaxStamina,this.skillCooldown=[0,0],this.velY=0,this.grounded=!0,this.selectedSlot=0,this.pendingUse=null,this.history=[],this.invCount=-1,this.paused=!1,this.viewModel=new Y_(r),this.scene.add(this.viewModel.group),this.isHostAuthority()){this.hostMonsters=this.activeStage.initialMonsters.map(c=>Ue(c.id,c.type,c.waypoints));let o=0;for(const c of this.hostPlayers.values()){const l=this.activeStage.spawnPoints[o%this.activeStage.spawnPoints.length];c.x=l[0],c.y=l[1],c.z=l[2],c.hp=100,c.battery=c.maxBattery,c.stability=100,c.downed=!1,c.downedTimer=45,c.reviveProgress=0,o++}}this.phase="playing",this.input.uiBlocking=!1,this.ui.mountInGameHUD(t,this.peer.roomCode);const a=Yr[t];a&&this.ui.pushRadioMessage("VISOR 2345",a.introRadio,!1,!0),this.input.requestPointerLock()}makeHostHelpers(){return{playerCount:Math.max(1,this.hostPlayers.size),broadcastRadio:(t,e,n)=>this.hostBroadcastRadio(t,e,n),emitFx:(t,e)=>this.emitFxAll(t,e),collectLog:t=>{this.save=$e.addCollectedLog(t)},advanceToStage:t=>{this.audio.playPuzzleSuccess(),this.hostStartStage(t,!1,"advance")},triggerEnding:t=>{this.peer.broadcastFromHost({type:"TRIGGER_ENDING",endingId:t}),this.peer.sendToHost({type:"TRIGGER_ENDING",endingId:t})},damagePlayer:(t,e,n,s)=>{const r=this.hostPlayers.get(t);if(!r||r.downed)return;if(r.shield>0){this.emitFxAll("hit",[r.x,r.y+1.2,r.z]);return}r.hp=Math.max(0,r.hp-e),r.battery=Math.max(0,r.battery-n);const a=r.role==="physicist"?.65:1;r.stability=Math.max(0,r.stability-s*a),r.hp<=0&&(r.downed=!0,r.downedTimer=45,r.reviveProgress=0,this.hostBroadcastRadio("DARURAT",`${r.name} TUMBANG! Dekati & tahan [E] untuk Revive!`,!0)),t===this.peer.localId&&(this.damageFlash=.85,this.audio.playDamageHit())},giveBattery:(t,e)=>{const n=this.hostPlayers.get(t);n&&(n.battery=Math.min(n.maxBattery,n.battery+e))}}}hostBroadcastRadio(t,e,n=!1,s=!1){const r={type:"RADIO_CHAT",senderName:t,text:e,isSystem:n,isMimic:s};this.ui.pushRadioMessage(t,e,s,n),s?this.audio.playSirenShriek():this.audio.playPingBeep(!1),this.peer.broadcastFromHost(r)}emitFxAll(t,e){this.playLocalFxEvent(t,e),this.peer.broadcastFromHost({type:"FX_EVENT",fx:t,pos:e})}stunAround(t,e,n,s,r=0){for(const a of this.hostMonsters)Math.hypot(a.x-t,a.z-e)>n||(a.stunTimer=Math.max(a.stunTimer,s),r>0&&a.type==="stalker"&&this.knockBack(a,t,e,r))}knockBack(t,e,n,s){const r=Math.max(.1,Math.hypot(t.x-e,t.z-n)),a=(t.x-e)/r,o=(t.z-n)/r;for(let c=s;c>0;c-=.4){const l=this.physics.resolveMove(t.x,t.z,t.x+a*.4,t.z+o*.4,t.y,.42);t.x=l.x,t.z=l.z}}hostExecuteSkill(t,e,n,s,r=0){const a=qe[t.role].skills[e];if(t.battery<a.batteryCost)return;t.battery=Math.max(0,t.battery-a.batteryCost);const o=u=>Array.from(this.hostPlayers.values()).filter(f=>Math.hypot(f.x-t.x,f.z-t.z)<u),[c,l,h]=n;switch(a.id){case"scan":this.emitFxAll("scan",n);break;case"blink":this.emitFxAll("blink",n);break;case"overcharge":this.emitFxAll("charge",n);for(const u of o(7))u.battery=Math.min(u.maxBattery,u.battery+28);break;case"tesla":{const u=this.physics.resolveMove(t.x,t.z,t.x-Math.sin(s)*1.5,t.z-Math.cos(s)*1.5,t.y,.3),f=this.physics.getGroundInfo(u.x,u.z,t.y).y;this.hostDeploys.push({id:`t${this.uid++}`,kind:"tesla",x:u.x,y:f,z:u.z,timer:15,tick:.5}),this.emitFxAll("weld",[u.x,f+1,u.z]);break}case"medmist":this.emitFxAll("spray",n),this.hostFlags.sporeNeutralTimer=12;for(const u of o(6.5))u.downed?(u.downed=!1,u.hp=45):u.hp=Math.min(100,u.hp+38);break;case"cloak":this.emitFxAll("cloak",n);for(const u of o(5))u.downed||(u.cloak=7);break;case"decoy":{const u=this.physics.resolveMove(t.x,t.z,t.x-Math.sin(s)*2,t.z-Math.cos(s)*2,t.y,.3);this.hostDecoys.push({kind:"holo",yaw:s,x:u.x,y:this.physics.getGroundInfo(u.x,u.z,t.y).y,z:u.z,timer:10}),this.emitFxAll("cloak",[u.x,l,u.z]);break}case"rewind":t.hp=Math.max(t.hp,Math.min(100,r)),this.emitFxAll("rewind",n);break;case"emp":this.emitFxAll("emp",n),this.stunAround(c,h,9.5,5,8);break;case"shield":t.shield=5,this.emitFxAll("shield",n);break}}hostSpawnDrop(t,e,n,s,r){this.hostDrops.push({id:`d${this.uid++}`,item:t,n:e,x:n,y:this.physics.getGroundInfo(n,s,r).y,z:s})}hostTakePickup(t,e){if(this.hostFlags[e.id]||!wc(t.inv,e.pickup))return;this.hostFlags[e.id]=!0;const n=So(t.inv,e.pickup,Pe[e.pickup].give);n>0&&this.hostSpawnDrop(e.pickup,n,e.x,e.z,t.y)}hostOpenCrate(t){if(this.hostFlags.supply_crate)return;this.hostFlags.supply_crate=!0,this.emitFxAll("puzzle_ok",[t.x,1,t.z]);const e=3+Math.min(3,this.hostPlayers.size);for(let n=0;n<e;n++){const s=n/e*Math.PI*2+.4,r=this.physics.resolveMove(t.x,t.z+1.2,t.x+Math.cos(s)*1.7,t.z+1.2+Math.sin(s)*1.1,0,.3),a=$_();this.hostSpawnDrop(a,1,r.x,r.z,.2)}}hostUseItem(t,e,n,s){const r=t.inv[e];if(!r)return;const a=r.id;if(a==="crowbar"){let o=!1;const c=Math.max(.2,Math.hypot(s[0],s[2]));for(const l of this.hostMonsters){const h=l.x-t.x,u=l.z-t.z,f=Math.hypot(h,u);f>2.7||(h*s[0]+u*s[2])/Math.max(.1,f*c)<.45||(o=!0,this.knockBack(l,t.x,t.z,l.type==="stalker"?1.6:3),l.stunTimer=Math.max(l.stunTimer,l.type==="stalker"?.7:2),this.emitFxAll("hit",[l.x,l.y+1.1,l.z]))}o&&Fh(t.inv,e);return}switch(Fh(t.inv,e),a){case"battery":t.battery=Math.min(t.maxBattery,t.battery+38);break;case"medkit":t.hp=Math.min(100,t.hp+45);break;case"jamu":t.hp=Math.min(100,t.hp+20),t.stability=Math.min(100,t.stability+40);break;case"kopi":t.haste=12;break;case"crystal":t.stability=Math.min(100,t.stability+50);break;case"scanner":this.emitFxAll("scan",n);break;default:this.hostProjectiles.push({id:`p${this.uid++}`,item:a,x:n[0]+s[0]*.5,y:n[1]+s[1]*.5,z:n[2]+s[2]*.5,vx:s[0]*12.5,vy:s[1]*12.5+2.6,vz:s[2]*12.5,age:0,yaw:t.yaw})}}updateHostWorldItems(t){for(let e=this.hostProjectiles.length-1;e>=0;e--){const n=this.hostProjectiles[e];n.age+=t,n.vy-=13*t;const s=n.x+n.vx*t,r=n.z+n.vz*t,a=n.y+n.vy*t,o=!this.physics.hasLineOfSight(n.x,n.y,n.z,s+n.vx*.02,a,r+n.vz*.02),c=Math.abs(s)>this.physics.boundsHalfX||Math.abs(r)>this.physics.boundsHalfZ;o||c?(n.vx*=-.25,n.vz*=-.25):(n.x=s,n.z=r),n.y=a;const l=this.physics.getGroundInfo(n.x,n.z,n.y+.3).y,h=this.hostMonsters.some(f=>Math.hypot(f.x-n.x,f.z-n.z)<.8&&n.y<f.y+2.4);if(n.y>l+.05&&!h&&n.age<4)continue;this.hostProjectiles.splice(e,1);const u=[n.x,l+.1,n.z];n.item==="emp"?(this.emitFxAll("emp",u),this.stunAround(n.x,n.z,6.5,4,3)):n.item==="flare"?(this.emitFxAll("ignite",u),this.hostDeploys.push({id:`f${this.uid++}`,kind:"flare",x:n.x,y:l,z:n.z,timer:20,tick:0})):n.item==="petasan"&&(this.emitFxAll("bang",u),this.hostDecoys.push({kind:"petasan",yaw:0,x:n.x,y:l,z:n.z,timer:8}))}for(let e=this.hostDeploys.length-1;e>=0;e--){const n=this.hostDeploys[e];if(n.timer-=t,n.timer<=0){this.hostDeploys.splice(e,1);continue}if(n.kind!=="tesla"||(n.tick-=t,n.tick>0))continue;let s=null,r=7;for(const a of this.hostMonsters){const o=Math.hypot(a.x-n.x,a.z-n.z);o<r&&a.stunTimer<.4&&(s=a,r=o)}s&&(n.tick=1.5,s.stunTimer=Math.max(s.stunTimer,1.7),this.emitFxAll("zap",[s.x,s.y+1.2,s.z]))}for(const e of this.hostPlayers.values())if(e.cloak=Math.max(0,e.cloak-t),e.haste=Math.max(0,e.haste-t),!(e.shield<=0)){e.shield=Math.max(0,e.shield-t);for(const n of this.hostMonsters)n.stunTimer<=0&&Math.hypot(n.x-e.x,n.z-e.z)<1.9&&(this.knockBack(n,e.x,e.z,4),n.stunTimer=1.4,this.emitFxAll("hit",[n.x,n.y+1.2,n.z]))}}playLocalFxEvent(t,e){switch(t){case"scan":this.audio.playScannerPulse(),this.scanPulse=1,this.scannerHighlightTimer=5,this.spawnExpandSphere(e,9430256,18,.8);break;case"emp":this.audio.playEmpBlast(),this.spawnExpandSphere(e,6333946,9.5,.55);break;case"spray":this.audio.playBioSpray(),this.spawnExpandSphere(e,10215562,5.5,.7);break;case"weld":this.audio.playWelderSpark();break;case"shriek":this.audio.playSirenShriek(),this.spawnExpandSphere(e,16732216,7.5,.5);break;case"stalker_lock":this.audio.playStalkerFreezeThud();break;case"storm_horn":this.audio.playChronoStormHorn();break;case"storm_hit":this.audio.playEmpBlast();break;case"puzzle_ok":this.audio.playPuzzleSuccess();break;case"blink":this.audio.playBlink(),this.spawnExpandSphere(e,8373478,2.4,.4);break;case"charge":this.audio.playWelderSpark(),this.spawnExpandSphere(e,16753226,7,.7);break;case"cloak":this.audio.playCloak(),this.spawnExpandSphere(e,10215592,5,.9);break;case"rewind":this.audio.playRewind(),this.spawnExpandSphere(e,16765040,3,.6);break;case"shield":this.audio.playShield(),this.spawnExpandSphere(e,16747114,2.6,.5);break;case"zap":this.audio.playZap(),this.spawnExpandSphere(e,10475775,1.5,.25);break;case"hit":this.audio.playHit(),this.spawnExpandSphere(e,16763274,1.3,.22);break;case"bang":this.audio.playBang(),this.spawnExpandSphere(e,16756816,2.6,.5);break;case"ignite":this.audio.playIgnite();break;case"pickup":this.audio.playPickup();break}}spawnExpandSphere(t,e,n,s){const r=new Rt(new Ee(1,48,32),Ma(e,3.2,.02));r.position.set(t[0],t[1],t[2]),r.userData.maxRadius=n,r.userData.color=new Tt(e),this.fxGroup.add(r),this.transientSpheres.push({mesh:r,life:s,maxLife:s})}addPingMarker(t,e,n,s,r){this.audio.playPingBeep(!1),this.pingMarkers.push({id:`${Date.now()}-${Math.random()}`,senderName:t,x:e,y:n,z:s,label:r,expiresAt:performance.now()+5500})}getMySnapshotPlayer(){return this.isHostAuthority()?this.hostPlayers.get(this.peer.localId):this.latestSnapshot.players.find(t=>t.id===this.peer.localId)}loop(t){requestAnimationFrame(o=>this.loop(o));const e=Math.min(.06,(t-this.lastFrameTime)/1e3);this.lastFrameTime=t;const n=t/1e3;if(Ie.uTime.value=n%3600,this.phase==="menu_bg"||this.phase==="prologue"||this.phase==="ending"){const o=this.view.camera;if(o.rotation.order="XYZ",this.phase==="ending"&&this.activeStage){const c=n*.05;o.position.set(Math.sin(c)*21,5.5,4+Math.cos(c)*21),o.lookAt(0,7,4)}else o.position.set(-1.4+Math.sin(n*.11)*.5,1.75+Math.sin(n*.17)*.08,27),o.lookAt(-1.2+Math.sin(n*.07)*.4,7,-30);this.atmosphere?.follow(new A(0,0,0)),this.view.render(this.scene,n,0,0,0);return}if(!this.activeStage)return;this.paused&&this.input.consumePress("Escape")&&this.ui.pauseAge()>250&&this.closePause();const s=this.paused&&this.peer.mode==="solo";this.phase==="playing"&&!s&&(this.updateLocalPlayerControls(e,n),this.isHostAuthority()&&this.updateHostSimulation(e,n),this.sync3DWorldFromSnapshot(e,n));const r=this.getMySnapshotPlayer(),a=r?Math.max(0,(62-r.stability)/62):0;this.damageFlash=Math.max(0,this.damageFlash-e*1.8),this.scanPulse=Math.max(0,this.scanPulse-e*1.3),this.atmosphere?.follow(this.localPos),this.view.render(this.scene,n,a,this.damageFlash,this.scanPulse)}updateLocalPlayerControls(t,e){const n=this.getMySnapshotPlayer();if(!n||!this.activeStage)return;if(!this.paused&&this.input.consumePress("Escape")){this.ui.isModalOrChatOpen()?(this.ui.toggleChatInput(!1),this.ui.closeModal()):this.openPause();return}if(this.input.uiBlocking=this.ui.isModalOrChatOpen(),!this.input.uiBlocking){if(this.input.consumePress("KeyF")&&!n.downed&&n.battery>.5&&(this.localFlashlight=!this.localFlashlight,this.audio.playFlashlight(this.localFlashlight)),this.input.consumePress("Tab")){this.input.releasePointerLock(),this.ui.openModal("archive",{me:n,snapshot:this.latestSnapshot,collectedLogs:this.save.collectedLogs});return}if(this.input.consumePress("KeyT")||this.input.consumePress("Enter")){this.input.releasePointerLock(),this.ui.toggleChatInput(!0);return}if(this.input.consumePress("KeyV")){const T=this.localPos.x-Math.sin(this.input.yaw)*6,E=this.localPos.z-Math.cos(this.input.yaw)*6,L=this.physics.getGroundInfo(T,E).y+1.3;this.peer.sendToHost({type:"PING_WORLD",senderName:this.save.playerName,x:T,y:L,z:E,label:"Cek titik ini"})}n.downed||(this.input.consumePress("KeyQ")&&this.castSkill(0,n),this.input.consumePress("KeyR")&&this.castSkill(1,n),this.updateHotbar(n))}this.updatePendingUse(t,n),this.skillCooldown[0]=Math.max(0,this.skillCooldown[0]-t),this.skillCooldown[1]=Math.max(0,this.skillCooldown[1]-t);let s=0,r=0;this.input.isDown("KeyW")&&(s+=1),this.input.isDown("KeyS")&&(s-=1),this.input.isDown("KeyD")&&(r+=1),this.input.isDown("KeyA")&&(r-=1);const a=!n.downed&&(this.input.isDown("ControlLeft")||this.input.isDown("KeyC")),c=!n.downed&&!a&&(this.input.isDown("ShiftLeft")||this.input.isDown("ShiftRight"))&&(s!==0||r!==0)&&this.localStamina>2;c&&n.haste<=0?this.localStamina=Math.max(0,this.localStamina-24*t):this.localStamina=Math.min(this.localMaxStamina,this.localStamina+17*t);const l=(n.downed?.55:c?5.65:a?1.65:3.35)*(n.haste>0&&!n.downed?1.18:1);let h=0,u=0;if(s!==0||r!==0){const T=Math.hypot(s,r),E=s/T,L=r/T,R=Math.sin(this.input.yaw),y=Math.cos(this.input.yaw),S=(-R*E+y*L)*l*t,I=(-y*E-R*L)*l*t,P=this.physics.resolveMove(this.localPos.x,this.localPos.z,this.localPos.x+S,this.localPos.z+I,this.localPos.y,.38);u=Math.hypot(P.x-this.localPos.x,P.z-this.localPos.z),this.localPos.x=P.x,this.localPos.z=P.z,h=c?15.5:a?1.5:6.2}const f=this.physics.getGroundInfo(this.localPos.x,this.localPos.z,this.localPos.y);f.surface==="metal"&&c&&this.grounded&&(h=24),this.coyote=this.grounded?.1:Math.max(0,this.coyote-t),this.jumpBuffer=Math.max(0,this.jumpBuffer-t),!this.input.uiBlocking&&this.input.consumePress("Space")&&(this.jumpBuffer=.12);const d=n.haste>0?0:9;if(this.jumpBuffer>0&&this.coyote>0&&!n.downed&&this.localStamina>=d&&(this.velY=px,this.grounded=!1,this.coyote=0,this.jumpBuffer=0,this.localStamina=Math.max(0,this.localStamina-d),this.audio.playJump()),this.grounded&&(this.localPos.y-f.y>.4?(this.grounded=!1,this.velY=0):this.localPos.y+=(f.y-this.localPos.y)*Math.min(1,t*14)),!this.grounded&&(this.velY-=fx*t,this.localPos.y+=this.velY*t,this.velY<=0&&this.localPos.y<=f.y)){const T=this.velY<-7;this.localPos.y=f.y,this.grounded=!0,this.viewModel?.land(-this.velY*.011),this.audio.playLand(T),h=Math.max(h,T?14:8),this.velY=0}for(this.moveSpeed+=((u>0?u/Math.max(t,.001):0)-this.moveSpeed)*Math.min(1,t*12),this.history.push({t:e,x:this.localPos.x,y:this.localPos.y,z:this.localPos.z,hp:n.hp});this.history.length>1&&e-this.history[1].t>mx;)this.history.shift();let g=0;if(u>.002&&!n.downed&&this.grounded){this.stepAccum+=u,g=Math.sin(this.stepAccum*3.4)*(c?.065:.035);const T=c?2.1:1.75;this.stepAccum>=T&&(this.stepAccum=0,this.audio.playFootstep(f.surface,c))}const v=n.downed?.62:a?1.08:1.72;this.view.camera.position.set(this.localPos.x,this.localPos.y+v+g,this.localPos.z),this.view.camera.rotation.order="YXZ",this.view.camera.rotation.y=this.input.yaw,this.view.camera.rotation.x=this.input.pitch,this.view.camera.rotation.z=n.downed?.25:0,n.battery<=.1&&(this.localFlashlight=!1);const m=this.localFlashlight&&n.battery>.1&&!n.downed,p=new A(0,0,-1).applyEuler(this.view.camera.rotation),_=new A(-.12,.12,0).applyEuler(this.view.camera.rotation);this.localSpot.position.copy(this.view.camera.position).add(_),this.localSpotTarget.position.copy(this.view.camera.position).addScaledVector(p,12),this.localSpot.intensity=m?qh:0,this.localSpot.shadow.autoUpdate=m,this.visorGlow.position.copy(this.view.camera.position),this.visorGlow.color.setHex(n.downed?16732216:16767408),this.viewModel?.setItem(this.heldItem(n)),this.viewModel?.setCarry(this.carriedPart(n)),this.viewModel?.update(t,this.view.camera,{yaw:this.input.yaw,pitch:this.input.pitch,speed:this.moveSpeed,airborne:!this.grounded,torchOn:m,hidden:n.downed});const{promptText:x,holdPct:b}=this.handleLocalInteraction(t,n,p);this.peer.sendToHost({type:"CLIENT_INPUT",x:this.localPos.x,y:this.localPos.y,z:this.localPos.z,yaw:this.input.yaw,pitch:this.input.pitch,flashlightOn:m,crouching:a,sprinting:c,noiseRadius:this.holdProgress>0?Math.max(h,9):h,held:this.heldItem(n)});const C=n.inv.reduce((T,E)=>T+(E?E.id==="crowbar"?1:E.n:0),0);this.invCount>=0&&C>this.invCount&&this.audio.playPickup(),this.invCount=C,this.ui.updateHUD({me:n,staminaPct:this.localStamina/this.localMaxStamina*100,skillCooldown:this.skillCooldown,selectedSlot:this.selectedSlot,snapshot:this.latestSnapshot,promptText:x,holdPct:b,needsClick:!this.input.locked&&!this.input.uiBlocking})}heldItem(t){return this.selectedSlot>0?t.inv[this.selectedSlot-1]?.id??null:null}carriedPart(t){const e=this.latestSnapshot.flags;return e.carrier!==t.id?null:e.coreTaken&&!e.coreInstalled?"core":e.coolantReady?"coolant":e.coilTaken?"coil":e.hasKeycard?"keycard":null}selectSlot(t){t===this.selectedSlot||this.pendingUse||(this.lastSlot=this.selectedSlot,this.selectedSlot=t,this.audio.playSwap())}updateHotbar(t){for(let s=0;s<=Pi;s++)this.input.consumePress(`Digit${s+1}`)&&this.selectSlot(s);const e=this.input.consumeWheel();if(e!==0){let s=this.selectedSlot;for(let r=0;r<=Pi&&(s=(s+Math.sign(e)+Pi+1)%(Pi+1),!(s===0||t.inv[s-1]));r++);this.selectSlot(s)}this.input.consumePress("KeyX")&&this.selectSlot(this.lastSlot);const n=this.heldItem(t);if(this.input.consumePress("KeyG")&&n&&!this.pendingUse){const s=this.aimDir();this.peer.sendToHost({type:"DROP_ITEM",slot:this.selectedSlot-1,dir:[s.x,s.y,s.z]}),this.audio.playThrow()}this.input.consumePress("Mouse0")&&(this.selectedSlot===0?t.battery>.5&&(this.localFlashlight=!this.localFlashlight,this.audio.playFlashlight(this.localFlashlight)):n&&!this.pendingUse&&this.useLock<=0&&!this.viewModel?.busy&&this.beginUse(n,t))}beginUse(t,e){if(t==="medkit"&&e.hp>=100||t==="battery"&&e.battery>=e.maxBattery-2){this.audio.playPingBeep(!0),this.ui.toast(t==="medkit"?"Nyawamu masih penuh":"Bateraimu masih penuh");return}const s=Pe[t].style;this.pendingUse={slot:this.selectedSlot-1,id:t,t:Cc[s].hit},this.useLock=Cc[s].total,this.viewModel?.playUse(t),s==="drink"?this.audio.playDrink():s==="apply"?this.audio.playApply():this.audio.playThrow()}aimDir(){return new A(0,0,-1).applyEuler(this.view.camera.rotation)}updatePendingUse(t,e){this.useLock=Math.max(0,this.useLock-t);const n=this.pendingUse;if(!n)return;if(e.downed||e.inv[n.slot]?.id!==n.id){this.pendingUse=null;return}if(n.t-=t,n.t>0)return;this.pendingUse=null;const s=this.view.camera.position,r=this.aimDir();this.peer.sendToHost({type:"USE_ITEM",slot:n.slot,origin:[s.x,s.y-.1,s.z],dir:[r.x,r.y,r.z]}),n.id==="crystal"&&(this.skillCooldown=[0,0]),(n.id==="jamu"||n.id==="kopi")&&(this.localStamina=this.localMaxStamina)}castSkill(t,e){const n=qe[e.role].skills[t];if(this.skillCooldown[t]>0)return;if(e.battery<n.batteryCost){this.audio.playPingBeep(!0),this.ui.toast("Baterai tidak cukup");return}this.skillCooldown[t]=n.cooldownSec,this.viewModel?.playSkill();const s=[this.localPos.x,this.localPos.y+1.2,this.localPos.z];let r;if(n.id==="blink"){const a=-Math.sin(this.input.yaw),o=-Math.cos(this.input.yaw);for(let c=0;c<20;c++){const l=this.physics.resolveMove(this.localPos.x,this.localPos.z,this.localPos.x+a*.4,this.localPos.z+o*.4,this.localPos.y,.38);this.localPos.x=l.x,this.localPos.z=l.z;const h=this.physics.getGroundInfo(l.x,l.z,this.localPos.y).y;h>this.localPos.y&&(this.localPos.y=h)}this.velY=Math.max(0,this.velY),this.scanPulse=Math.max(this.scanPulse,.55)}else if(n.id==="rewind"){const a=this.history[0];a&&(this.localPos.set(a.x,a.y,a.z),this.velY=0,r=a.hp,this.history=[]),this.scanPulse=Math.max(this.scanPulse,.7)}this.peer.sendToHost({type:"SKILL_TRIGGER",slot:t,origin:s,yaw:this.input.yaw,value:r})}handleLocalInteraction(t,e,n){if(e.downed||this.input.uiBlocking||!this.activeStage)return this.holdProgress=0,{promptText:e.downed?"TUMBANG! Tunggu rekan melakukan Revive...":null,holdPct:0};for(const h of this.latestSnapshot.players)if(h.id!==e.id&&h.downed&&Math.hypot(h.x-this.localPos.x,h.z-this.localPos.z)<2.6)return this.input.isDown("KeyE")&&this.peer.sendToHost({type:"REVIVE_TICK",targetPlayerId:h.id,dt:t,fastRevive:e.role==="biochemist"}),{promptText:`[Tahan E] Bangunkan ${h.name} (${Math.round(h.reviveProgress*100)}%)`,holdPct:h.reviveProgress};let s=null,r=.6;for(const h of this.latestSnapshot.drops){const u=new A(h.x,h.y+.4,h.z).sub(this.view.camera.position),f=u.length();if(f>2.6)continue;const d=u.dot(n)/Math.max(.01,f);d>r&&(r=d,s=h)}if(s){const h=Pe[s.item];return wc(e.inv,s.item)?(this.input.consumePress("KeyE")&&this.peer.sendToHost({type:"TAKE_DROP",dropId:s.id}),{promptText:`[E] Ambil ${h.name}${s.n>1&&s.item!=="crowbar"?` (${s.n})`:""}`,holdPct:0}):{promptText:"[Terkunci — Tas penuh, jatuhkan item dengan G]",holdPct:0}}let a=null,o=null,c=1/0;for(const h of this.activeStage.interactables){const u=h.x-this.view.camera.position.x,f=h.y-this.view.camera.position.y,d=h.z-this.view.camera.position.z,g=Math.hypot(u,f,d);if(g>h.radius)continue;const v=(u*n.x+f*n.y+d*n.z)/Math.max(.01,g);if(v<.48)continue;const m=h.getPrompt(this.latestSnapshot.flags,e);if(!m)continue;const p=g-v*1.2;p<c&&(c=p,a=h,o=m)}if(!a||!o)return this.holdProgress=0,this.holdTargetId=null,{promptText:null,holdPct:0};const l=o.startsWith("[Terkunci")||o.startsWith("[Gerbang Terkunci");if(a.kind==="instant"&&!l)return this.input.consumePress("KeyE")&&(this.peer.sendToHost({type:"INTERACT_ACTION",targetId:a.id,actionKind:"instant"}),a.logId&&(this.save=$e.addCollectedLog(a.logId),this.input.releasePointerLock(),this.ui.openModal("single_log",{logId:a.logId,me:e,snapshot:this.latestSnapshot,collectedLogs:this.save.collectedLogs}))),{promptText:o,holdPct:0};if(a.kind==="modal"&&!l)return this.input.consumePress("KeyE")&&a.modalType&&(this.input.releasePointerLock(),this.ui.openModal(a.modalType,{targetId:a.id,me:e,snapshot:this.latestSnapshot,collectedLogs:this.save.collectedLogs})),{promptText:o,holdPct:0};if(a.kind==="hold"&&!l){if(this.input.isDown("KeyE")){this.holdTargetId!==a.id&&(this.holdTargetId=a.id,this.holdProgress=0);const h=a.fastRole&&e.role===a.fastRole?2:1,u=a.holdSeconds??2.5;this.holdProgress+=t*h/u,this.holdProgress>=1&&(this.holdProgress=0,this.peer.sendToHost({type:"INTERACT_ACTION",targetId:a.id,actionKind:"complete_hold"}))}else this.holdProgress=0;return{promptText:o,holdPct:this.holdProgress}}return this.holdProgress=0,{promptText:o,holdPct:0}}updateHostSimulation(t,e){if(!this.activeStage)return;const n=Array.from(this.hostPlayers.values()),s=this.makeHostHelpers();for(const c of n){if(c.downed){c.flashlightOn=!1,c.downedTimer=Math.max(0,c.downedTimer-t);continue}c.flashlightOn&&(c.battery=Math.max(0,c.battery-.72*t),c.battery<=0&&(c.flashlightOn=!1));let l=n.length===1;for(const h of n)if(h.id!==c.id&&!h.downed&&Math.hypot(h.x-c.x,h.z-c.z)<18){l=!0;break}if(!l&&!c.flashlightOn){const h=c.role==="physicist"?.9:1.45;c.stability=Math.max(0,c.stability-h*t)}else l&&c.flashlightOn&&(c.stability=Math.min(100,c.stability+2.4*t))}for(let c=this.hostDecoys.length-1;c>=0;c--)this.hostDecoys[c].timer-=t,this.hostDecoys[c].timer<=0&&this.hostDecoys.splice(c,1);const r=this.activeStage.ambientBright(e,this.hostFlags);this.updateHostWorldItems(t);const a=this.hostDeploys.filter(c=>c.kind==="flare");Rv(t,this.hostMonsters,n,this.hostDecoys,this.physics,r,a,{onDamagePlayer:(c,l,h,u)=>s.damagePlayer(c,l,h,u),onFx:(c,l)=>s.emitFx(c,l),onMimicRadio:(c,l)=>this.hostBroadcastRadio(c,l,!1,!0)});const o=this.activeStage.updateHostLogic(t,e,this.hostFlags,n,this.hostMonsters,s);if(!this.wipeTriggered&&n.length>0&&n.every(c=>c.downed)&&(this.wipeTriggered=!0,this.peer.broadcastFromHost({type:"STAGE_WIPE"}),this.peer.sendToHost({type:"STAGE_WIPE"})),this.hostSnapshotAccum+=t,this.hostSnapshotAccum>=.05){this.hostSnapshotAccum=0,this.hostTick++;const c=this.hostMonsters.map(h=>({id:h.id,type:h.type,x:h.x,y:h.y,z:h.z,yaw:h.yaw,aiState:h.aiState,stunTimer:h.stunTimer})),l={tick:this.hostTick,stageIndex:this.selectedStage,players:n.map(h=>({...h,inv:bo(h.inv)})),monsters:c,flags:{...this.hostFlags},objectiveText:o.objective,subObjectiveText:o.subObjective,alertBanner:o.alertBanner,stormTimer:o.stormTimer,portalCharge:o.portalCharge,decoys:this.hostDecoys.map(h=>({...h})),deploys:this.hostDeploys.map(({id:h,kind:u,x:f,y:d,z:g,timer:v})=>({id:h,kind:u,x:f,y:d,z:g,timer:v})),projectiles:this.hostProjectiles.map(({id:h,item:u,x:f,y:d,z:g})=>({id:h,item:u,x:f,y:d,z:g})),drops:this.hostDrops.map(h=>({...h}))};this.latestSnapshot=l,this.peer.broadcastFromHost({type:"WORLD_SNAPSHOT",snapshot:l})}}sync3DWorldFromSnapshot(t,e){if(!this.activeStage)return;const n=this.latestSnapshot;this.activeStage.updateVisuals(e,t,n.flags,n.portalCharge);const s=new Set;for(const c of n.players){if(c.id===this.peer.localId)continue;s.add(c.id);let l=this.remoteAvatars.get(c.id);l||(l=tl(c.role),l.root.position.set(c.x,c.y,c.z),this.scene.add(l.root),this.remoteAvatars.set(c.id,l));const h=l.root.position.x,u=l.root.position.z;l.root.position.lerp(new A(c.x,c.y,c.z),Math.min(1,t*13));const f=Math.hypot(l.root.position.x-h,l.root.position.z-u)>.012;el(l,t,f,c.crouching,c.downed,c.yaw,c.pitch,c.flashlightOn,c.battery/c.maxBattery*100),T_(l,c.held),E_(l,e,c.shield>0,c.cloak>0)}for(const[c,l]of this.remoteAvatars.entries())s.has(c)||(this.scene.remove(l.root),this.remoteAvatars.delete(c));const r=new Set;for(const c of n.monsters){r.add(c.id);let l=this.monsterAvatars.get(c.id);l||(l=R_(c.type),l.root.position.set(c.x,c.y,c.z),this.scene.add(l.root),this.monsterAvatars.set(c.id,l)),l.root.position.lerp(new A(c.x,c.y,c.z),Math.min(1,t*15)),l.root.rotation.y=c.yaw,k_(l,e,c.aiState,c.stunTimer>0)}for(const[c,l]of this.monsterAvatars.entries())r.has(c)||(this.scene.remove(l.root),this.monsterAvatars.delete(c));const a=new Set,o=(c,l)=>{a.add(c);let h=this.propMeshes.get(c);return h||(h=l(),this.propMeshes.set(c,h),this.fxGroup.add(h)),h};for(const c of n.projectiles){const l=!this.propMeshes.has(c.id),h=o(c.id,()=>Ts(c.item));l&&h.position.set(c.x,c.y,c.z),h.position.lerp(new A(c.x,c.y,c.z),Math.min(1,t*18)),h.rotation.x+=t*13,h.rotation.z+=t*5}for(const c of n.drops){const l=o(c.id,()=>Ld(c.item,Pe[c.item].css));l.position.set(c.x,c.y,c.z),Id(l,e)}for(const c of n.deploys){const l=o(c.id,()=>Hh(c.kind));l.position.set(c.x,c.y,c.z),l.userData.update?.(e,c.timer)}this.propLights.forEach((c,l)=>{const h=n.deploys[l];if(!h){c.intensity=0;return}const u=h.kind==="flare";c.position.set(h.x,h.y+(u?.7:1.5),h.z),c.color.setHex(u?16730662:10473727),c.intensity=(u?46:14)*Math.min(1,h.timer/3)*(.86+.14*Math.sin(e*33+l))}),n.decoys.forEach(c=>{const l=o(`lure:${c.kind}:${c.x.toFixed(2)}:${c.z.toFixed(2)}`,()=>Hh(c.kind));l.position.set(c.x,c.y,c.z),l.rotation.y=c.yaw,l.userData.update?.(e,c.timer)});for(const[c,l]of this.propMeshes)a.has(c)||(this.fxGroup.remove(l),l.traverse(h=>h.isMesh&&h.geometry.dispose()),this.propMeshes.delete(c));for(let c=this.transientSpheres.length-1;c>=0;c--){const l=this.transientSpheres[c];if(l.life-=t,l.life<=0)this.fxGroup.remove(l.mesh),this.transientSpheres.splice(c,1);else{const h=1-l.life/l.maxLife,u=.4+h*l.mesh.userData.maxRadius;l.mesh.scale.setScalar(u);const f=l.mesh.userData.color;l.mesh.material.uniforms.uColor.value.copy(f).multiplyScalar((1-h)*(1-h))}}this.scannerHighlightTimer>0?(this.scannerHighlightTimer-=t,this.rebuildScannerBeacons(n,e)):this.scanBeaconGroup.children.length>0&&this.scanBeaconGroup.clear(),this.updateFloatingDOMMarkers(n)}rebuildScannerBeacons(t,e){if(this.scanBeaconGroup.clear(),!this.activeStage)return;const n=this.getMySnapshotPlayer();if(n){for(const s of this.activeStage.interactables){if(!s.isObjectiveTarget&&!s.logId||Math.hypot(s.x-this.localPos.x,s.z-this.localPos.z)>28||!s.getPrompt(t.flags,n))continue;const r=new Rt(Kh,ux);r.scale.set(.24,.36,.24),r.position.set(s.x,s.y+.8,s.z),r.rotation.y=e*3,this.scanBeaconGroup.add(r)}for(const s of t.monsters){if(Math.hypot(s.x-this.localPos.x,s.z-this.localPos.z)>30)continue;const r=new Rt(Kh,dx);r.scale.set(.32,.5,.32),r.position.set(s.x,s.y+1.4,s.z),r.rotation.y=-e*4,this.scanBeaconGroup.add(r)}}}updateFloatingDOMMarkers(t){const e=document.getElementById("markers-layer");if(!e)return;const n=performance.now();this.pingMarkers=this.pingMarkers.filter(r=>r.expiresAt>n);let s="";for(const r of t.players){if(r.id===this.peer.localId)continue;const a=Math.hypot(r.x-this.localPos.x,r.z-this.localPos.z);if(!r.downed&&a>20)continue;const o=this.view.projectToScreen(new A(r.x,r.y+(r.downed?1:2.05),r.z));if(!o.visible)continue;const c=`style="left:${o.x}px;top:${o.y}px;"`;r.downed?s+=`<div class="world-marker downed" ${c}><b>${Le(r.name)}</b><span>tumbang, ${Math.ceil(r.downedTimer)} dtk</span></div>`:s+=`<div class="world-marker" ${c}><b>${Le(r.name)}</b><span>${Math.round(a)} m</span></div>`}for(const r of this.pingMarkers){const a=Math.hypot(r.x-this.localPos.x,r.z-this.localPos.z),o=this.view.projectToScreen(new A(r.x,r.y,r.z));o.visible&&(s+=`<div class="world-marker ping" style="left:${o.x}px;top:${o.y}px;"><b>${Le(r.label)}</b><span>${Le(r.senderName)}, ${Math.round(a)} m</span></div>`)}e.innerHTML=s}}window.addEventListener("DOMContentLoaded",()=>{const i=document.getElementById("game-canvas"),t=document.getElementById("ui-root"),e=document.getElementById("markers-layer"),n=document.getElementById("visor-cracks");new gx(i,t,e,n)});
